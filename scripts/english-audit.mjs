import { readFile, writeFile } from 'node:fs/promises';
import { compileEnglishBank, editorial, sourceDigest } from './english-editorial.mjs';

const bank = await compileEnglishBank();
const script = await readFile(new URL('../apps/english-practice/practice.js',import.meta.url), 'utf8');
const engine = new Function('document', script.split('const LS_KEYS=')[0] +
  '\nreturn {state, rowEligible, filteredPool, buildQuestions, isPracticeKind, qualityHold};'
)({ getElementById: () => ({ textContent: JSON.stringify(bank) }) });
const manifestURL = new URL('progress.json', editorial);
const old = await readFile(manifestURL,'utf8').then(JSON.parse).catch(error => {
  if (error.code !== 'ENOENT') throw error;
  return {};
});
const workstreams = old.workstreams ?? {
  editorialReconstruction:'in_progress', questionAuthoring:'in_progress', competitiveDistractors:'in_progress',
  explanationsAndRevision:'in_progress', bioSinsBranding:'in_progress', interface:'pending',
  interactionTesting:'in_progress', analytics:'pending', performance:'in_progress', deployment:'pending'
};
const manifest = {
  schema:1, sourceCommit:'a16e922dfc50810b188b2f241bce0b5b7549b91c', sourceDigest,
  totalSourceEntries:0, completedEntries:0, pendingEntries:0, correctedEntries:0, reconstructedQuestions:0,
  preservedEntries:0, repairedEntries:0, verifiedDistractors:0, reusedEntries:0, reusedDistractorMappings:0, authoredDistractors:0, failedValidationEntries:0, quarantinedEntries:0, legacyExcludedPendingReview:0,
  workstreams, sections:[], batches:[], lastCompletedCheckpoint:null, nextPendingBatch:null
};
const flags = {};
const canonical = value => value.normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ');
for (const leaf of engine.state.bank.leaves) {
  engine.state.selected = new Set([leaf.id]);
  const original = engine.isPracticeKind(leaf.kind);
  engine.state.mode = original ? 'original' : 'drills';
  engine.state.countMode = 'all';
  engine.state.order = 'source';
  const scope = engine.filteredPool(leaf, engine.state.mode);
  const result = engine.buildQuestions();
  if (result.questions.length !== result.total) throw new Error('Question count mismatch in '+leaf.id);
  const positions = new Set();
  for (const q of result.questions) {
    if (positions.has(q.pos) || !leaf.rows[q.pos-1] || q.leafId!==leaf.id) throw new Error('Scope mismatch in '+leaf.id);
    positions.add(q.pos);
    if (!q.prompt.trim() || !q.answerText.trim()) throw new Error('Empty question at '+leaf.id+':'+q.pos);
    if (q.type==='mcq' && (q.options.length!==4 || new Set(q.options.map(canonical)).size!==4 ||
        q.options[q.correctIndex]!==q.answerText)) throw new Error('Answer mapping at '+leaf.id+':'+q.pos);
  }
  const reviewed = bank.reviews[leaf.id] ?? {};
  flags[leaf.id] = [];
  for (const row of leaf.rows) {
    if (reviewed[row[0]]) continue;
    const text = original ? [row[5], ...row[6]].join(' ') : [row[6],row[7]].join(' ');
    const reasons=[];
    if (!engine.rowEligible(leaf,row)) reasons.push(original ? row[9]||'Source key or choices incomplete' : row[12]||'Legacy exclusion or editorial hold');
    if (/\b(?:ina|toa|abouta|Jand|loys)\b|\[(?:unreadable|unlocated)|\/\//i.test(text)) reasons.push('Check OCR or alternative senses');
    if (/\s\d+[;.,]?\s*$/.test(text)) reasons.push('Check trailing number in context');
    if (original && /[\u0900-\u097f]/.test(text)) reasons.push('Check language of displayed choices');
    if (reasons.length) flags[leaf.id].push([row[0],...reasons]);
  }
  const completed=Object.keys(reviewed).length;
  const quarantined=Object.values(reviewed).filter(review=>review.quarantine).length;
  const reused=Object.values(reviewed).filter(review=>review.reusedFrom).length;
  for (const review of Object.values(reviewed).filter(item => item.original)) {
    if (review.stem || review.options) manifest.repairedEntries++;
    else manifest.preservedEntries++;
  }
  manifest.quarantinedEntries+=quarantined;
  manifest.reusedEntries+=reused;
  const total=leaf.rows.length;
  manifest.totalSourceEntries+=total;
  manifest.completedEntries+=completed;
  manifest.legacyExcludedPendingReview+=total-scope.length-quarantined;
  manifest.sections.push({id:leaf.id,total,completed,quarantined,pending:total-completed,percentage:+(100*completed/total).toFixed(2),
    reused,eligibleSourceRows:scope.length,uniqueFullScopeQuestions:result.total,automatedFlags:flags[leaf.id].length});
  for(let start=1;start<=total;start+=100) {
    const end=Math.min(start+99,total);
    const id=leaf.id+'-'+String(start).padStart(4,'0')+'-'+String(end).padStart(4,'0');
    const count=Object.keys(reviewed).filter(pos=>+pos>=start && +pos<=end).length;
    const status=count===end-start+1?'validated':count?'partial':'pending';
    const previous=old.batches?.find(batch=>batch.id===id);
    const batch={id,from:start,to:end,status,completed:count,contentCommit:previous?.contentCommit??null};
    manifest.batches.push(batch);
    if(status!=='validated' && !manifest.nextPendingBatch) manifest.nextPendingBatch=id;
  }
}
manifest.pendingEntries=manifest.totalSourceEntries-manifest.completedEntries;
manifest.reconstructedQuestions=manifest.completedEntries-manifest.quarantinedEntries-manifest.preservedEntries-manifest.repairedEntries;
manifest.correctedEntries=manifest.reconstructedQuestions-manifest.reusedEntries; // Newly authored rows, not references.
manifest.authoredDistractors=manifest.correctedEntries*3;
manifest.correctedEntries+=manifest.repairedEntries;
manifest.reusedDistractorMappings=manifest.reusedEntries*3;
manifest.verifiedDistractors=manifest.authoredDistractors+manifest.reusedDistractorMappings+3*(manifest.preservedEntries+manifest.repairedEntries);
manifest.lastCompletedCheckpoint=manifest.batches.filter(b=>b.status==='validated').at(-1)?.id??null;
for(const [file,record] of [['progress.json',manifest],['source-flags.json',flags]]) {
  const output=JSON.stringify(record,null,2)+'\n';
  if(process.argv.includes('--check')){
    if(await readFile(new URL(file,editorial),'utf8')!==output) throw new Error('Update '+file+' with node scripts/english-audit.mjs');
  }else await writeFile(new URL(file,editorial),output);
}
console.log(JSON.stringify({source:manifest.totalSourceEntries,completed:manifest.completedEntries,
  eligible:manifest.sections.reduce((n,s)=>n+s.eligibleSourceRows,0),next:manifest.nextPendingBatch}));

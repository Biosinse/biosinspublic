import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';

export const editorial = new URL('../apps/english-practice/editorial/', import.meta.url);
export const sourceDigest = '9156c72340b909f283bc26631ea49f5908cf6b75b8b9417c064a477cba7f68b8';
const normalise = text => text.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();

// Reuse is an explicit editorial decision, never a word-only automatic match.
const senseNorm = text => normalise(text).replace(/[’‘]/g, "'").replace(/[.!?]+$/, '').trim();

export async function compileEnglishBank() {
  const raw = await readFile(new URL('source-bank.json', editorial));
  if (createHash('sha256').update(raw).digest('hex') !== sourceDigest) {
    throw new Error('Source changed. Reconcile source positions and existing reviews before building.');
  }
  const bank = JSON.parse(raw);
  const ids = new Set();
  for (const leaf of bank.leaves) {
    if (ids.has(leaf.id)) throw new Error('Duplicate subsection ' + leaf.id);
    ids.add(leaf.id);
    leaf.rows.forEach((row, index) => {
      if (row[0] !== index + 1) throw new Error('Unstable source position in ' + leaf.id);
    });
  }
  bank.reviews = {};
  const batches = new URL('batches/', editorial);
  const stems = new Set();
  for (const file of (await readdir(batches)).sort()) {
    const match = /^([\w-]+)-(\d{4})-(\d{4})\.tsv$/.exec(file);
    if (!match) throw new Error('Invalid batch filename ' + file);
    const [, id, start, end] = match;
    const leaf = bank.leaves.find(candidate => candidate.id === id);
    const lines = (await readFile(new URL(file, batches), 'utf8')).trimEnd().split(/\r?\n/);
    if (lines.shift() !== 'position\tanswer\tstem\tdistractor1\tdistractor2\tdistractor3\texplanation') throw new Error('Invalid columns ' + file);
    if (!leaf || lines.length !== +end - +start + 1) throw new Error('Incomplete batch ' + file);
    const reviewed = bank.reviews[id] ??= {};
    for (const [offset, line] of lines.entries()) {
      const fields = line.split('\t');
      const [pos, answer, stem, d1, d2, d3, explanation] = fields;
      const row = leaf.rows[Number(pos) - 1];
      const where = file + ' at ' + pos;
      if (!row || Number(pos) !== +start + offset || reviewed[pos]) throw new Error('Source coverage conflict: ' + where);
      if (answer === '@quarantine') {
        if (fields.length !== 3 || !stem.trim()) throw new Error('Missing quarantine explanation: ' + where);
        reviewed[pos] = { quarantine: stem };
        continue;
      }
      if (answer === '@original') {
        if (!(leaf.kind.startsWith('practice') || leaf.kind === 'delhi') || fields.length !== 4 || !d1?.trim())
          throw new Error('Invalid printed question review: ' + where);
        const patch = JSON.parse(stem);
        if (!patch || Object.keys(patch).some(key => !['stem','options'].includes(key)))
          throw new Error('Invalid printed question correction: ' + where);
        const question = patch.stem ?? row[5];
        const options = patch.options ?? row[6];
        if (typeof question !== 'string' || !question.trim() || !Array.isArray(options) ||
            options.length !== 4 || options.some(word => typeof word !== 'string' || !word.trim()) ||
            new Set(options.map(normalise)).size !== 4 || !Number.isInteger(row[7]) || !options[row[7]])
          throw new Error('Invalid restored printed choices: ' + where);
        reviewed[pos] = { original: true, ...patch, explanation: d1 };
        continue;
      }
      if (answer === '@reuse') {
        const ref = /^([\w-]+):(\d+)$/.exec(stem);
        const basis = d1;
        if (fields.length !== 4 || !ref || !['exact', 'sense-reviewed'].includes(basis)) throw new Error('Invalid reuse reference: ' + where);
        const [, refId, refPos] = ref;
        const refLeaf = bank.leaves.find(candidate => candidate.id === refId);
        const refRow = refLeaf?.rows[Number(refPos) - 1];
        const prior = bank.reviews[refId]?.[refPos];
        const ows = leaf.kind.startsWith('ows') && refLeaf?.kind.startsWith('ows');
        const idiom = leaf.kind.startsWith('idiom') && refLeaf?.kind.startsWith('idiom');
        if (!refRow || !prior || prior.quarantine || !(ows || idiom) ||
            (ows && (senseNorm(row[6]) !== senseNorm(refRow[6]) || senseNorm(row[6]) !== senseNorm(prior.answer))) ||
            (idiom && senseNorm(row[6]) !== senseNorm(prior.stem))) {
          throw new Error('Reuse must match the reviewed expression and task: ' + where);
        }
        if (basis === 'exact' && senseNorm(row[7]) !== senseNorm(refRow[7])) throw new Error('Exact reuse definition mismatch: ' + where);
        reviewed[pos] = { ...prior, reusedFrom: refId + ':' + refPos, reuseBasis: basis };
        continue;
      }
      if (fields.length !== 7 || fields.some(v => !v || v !== v.trim())) throw new Error('Incomplete field: ' + where);
      const options = [answer, d1, d2, d3];
      if (new Set(options.map(normalise)).size !== 4) throw new Error('Duplicate options: ' + where);
      if (/\b(?:ina|toa|abouta)\b|[\u0900-\u097f]|\/\/|\[(?:unreadable|unlocated)|PDF\s*\d|\s[;,:.]|[;:]$/.test(fields.slice(1).join('\n'))) throw new Error('Editorial artefact: ' + where);
      const key = normalise(stem);
      if (stems.has(key)) throw new Error('Duplicate reviewed stem: ' + where);
      stems.add(key);
      reviewed[pos] = { answer, stem, distractors: options.slice(1), explanation };
    }
  }
  return bank;
}

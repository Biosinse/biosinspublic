import {extractNativeFigures} from './papers/csir-2026/native-figures.mjs';
import {editorialOptions,editorialNotes} from './papers/csir-2026/editorial-solutions.mjs';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const base=new URL('./papers/csir-2026/',import.meta.url);
const encoded=Array.from({length:10},(_,i)=>readFileSync(new URL('chunk-'+String(i+1).padStart(2,'0')+'.txt',base),'utf8')).join('');
const bytes=Buffer.from(encoded,'base64');
if(createHash('sha256').update(bytes).digest('hex')!=='a11a76f0f827d9497698c1cb47364c3fc1c5f7b1314b5cb67f08e2e45daa7631')throw Error('CSIR 2026 source integrity mismatch');
const imported=JSON.parse(bytes.toString('utf8'));
const prefix='/assets/papers/csir-2026/';
// Require complete native text and standalone figures for this paper.
const nativeDraft=JSON.parse(readFileSync(new URL('native-transcription.json',base),'utf8'));
const {nativeFigures,optionFigures141}=extractNativeFigures(imported);
const nativeAssets=[];
const nativeQuestions=imported.map(({n,id,part,options})=>{
 const q=nativeDraft[n];
 if(!q||typeof q.stem!=='string'||!q.stem.trim()||!Array.isArray(q.optionText)||q.optionText.length!==4||q.optionText.some(o=>typeof o!=='string'||!o.trim()))throw Error('Invalid native question: '+n);
 const result={n,id,part,options,stem:q.stem,optionText:q.optionText};
 const figure=nativeFigures[n];
 const addAsset=(name,f)=>{
  if(!f||!Number.isInteger(f.width)||f.width<1||!Number.isInteger(f.height)||f.height<1||!Buffer.isBuffer(f.bytes)||!f.bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))throw Error('Invalid standalone figure: '+name);
  const path=prefix+name+'.png';nativeAssets.push({path,bytes:f.bytes});return {image:path,width:f.width,height:f.height};
 };
 if(Boolean(q.figureRequired)!==Boolean(figure))throw Error('Missing or unexpected standalone figure '+n);
 if(figure)Object.assign(result,addAsset('figure-'+n,figure),{figureAlt:q.figureAlt});
 if(n===141){
  if(optionFigures141.length!==4)throw Error('Missing graphical options');
  const descriptions=['Left lower extension: upper OH, lower P; right upper P, lower OH','Left upper extension: upper OH, lower P; right upper P, lower OH','Left upper extension: upper P, lower OH; right upper OH, lower P','Left lower extension: upper P, lower OH; right upper OH, lower P'];
  result.optionFigures=optionFigures141.map((f,i)=>({...addAsset('figure-141-option-'+(i+1),f),figureAlt:descriptions[i]}));
 }
 return result;
});
if(Object.keys(nativeDraft).length!==145||nativeQuestions.length!==145)throw Error('Incomplete native paper');
export const csir2026NativeProgress=Object.freeze({completed:nativeQuestions.length,total:imported.length,figures:nativeAssets.length});
export const csir2026={
 id:'csir-life-sciences-2026-june-shift-1',exam:'Joint CSIR–UGC NET',subject:'Life Sciences',year:2026,session:'June 2026',date:'17 July 2026',shift:'Shift 1 · 9 AM–12 PM',duration:180,maxMarks:200,
 source:'Original June 2026 response sheet supplied for BioSins; native transcription and standalone original figure crops, candidate data excluded.',
 keySource:'https://csirnet.nta.nic.in/candidate-activity-2026/',
 schemeSource:'https://csirhrdg.res.in/Home/Index/1/InPage/37/26',
 parts:[{id:'A',name:'General Aptitude',count:20,limit:15,positive:2,negative:0.5},{id:'B',name:'Life Sciences',count:50,limit:35,positive:2,negative:0.5},{id:'C',name:'Analytical Life Sciences',count:75,limit:25,positive:4,negative:1}],
 // Use a verified map of question ID → correct option ID(s), or "dropped", when supplied.
 answerKey:Object.fromEntries(imported.map(q=>{const choice=editorialOptions[q.n-1];if(choice===undefined)throw Error('Missing editorial answer '+q.n);return [q.id,choice===null?'excluded':(Array.isArray(choice)?choice:[choice]).map(n=>q.options[n-1])];})),
 answerKeyType:'biosins-independent',
 answerNotes:Object.fromEntries(imported.filter(q=>editorialNotes[q.n]).map(q=>[q.id,editorialNotes[q.n]])),
 questions:nativeQuestions
};
// Canonical lookup is keyed by exam, subject, cycle year, cycle and individual paper.
// The old year-only lookup remains compatible only when exactly one imported paper exists.
const paperRegistry=new Map([['csir-net/life-sciences/2026/june/shift-1',csir2026]]);
// Separate 2025 manifests. Missing files leave the corresponding paper unavailable.
export const csir2025Sources=Object.freeze([
 {cycle:'december',session:'December 2025',date:'18 December 2025',keySource:'https://csirnet.nta.nic.in/document/final-answer-key-for-joint-csir-ugc-net-dec-2025/'},
 {cycle:'june',session:'June 2025',date:'28 July 2025',keySource:'https://csirnet.nta.ac.in/images/FINAL_KEY_CSIR_JUNE_2025.pdf'}
]);
// Uploaded archive source catalog. These entries do not become playable without
// complete, integrity-checked image chunks and an explicit review approval.
export const historicalSourceSlots=Object.freeze([
 ...[1,2].map(shift=>({year:2024,cycle:'december',session:'December 2024',date:'1 March 2025',shift})),
 ...[1,2].map(shift=>({year:2024,cycle:'june',session:'June 2024',date:'26 July 2024',shift})),
 ...[1,2].map(shift=>({year:2023,cycle:'december',session:'December 2023',date:'26 December 2023',shift})),
 ...[1,2].map(shift=>({year:2023,cycle:'december-2022-june-2023',session:'December 2022 – June 2023 (merged cycle)',date:'6 June 2023',shift})),
 ...[1,2].map(shift=>({year:2022,cycle:'june',session:'June 2022',date:'17 September 2022',shift})),
 ...[1,2].map(shift=>({year:2021,cycle:'june',session:'June 2021',date:'17 February 2022',shift})),
 ...[1,2].map(shift=>({year:2020,cycle:'june',session:'June 2020',date:'21 November 2020',shift})),
 {year:2019,cycle:'december',session:'December 2019',date:'15 December 2019',shift:1,entry:'2019-12-15',folder:'csir-2019-december-main',shiftLabel:'Main examination · Shift 1'},
 {year:2019,cycle:'june',session:'June 2019',date:'16 June 2019',shift:1,entry:'set-a',folder:'csir-2019-june-set-a',shiftLabel:'Booklet A'},
 {year:2018,cycle:'december',session:'December 2018',date:'16 December 2018',shift:1,entry:'set-a',folder:'csir-2018-december-set-a',shiftLabel:'Booklet A'},
 {year:2018,cycle:'december',session:'December 2018',date:'16 December 2018',shift:1,entry:'set-b',folder:'csir-2018-december-set-b',shiftLabel:'Booklet B'},
 {year:2018,cycle:'december',session:'December 2018',date:'16 December 2018',shift:1,entry:'set-c',folder:'csir-2018-december-set-c',shiftLabel:'Booklet C'},
 {year:2018,cycle:'june',session:'June 2018',date:'17 June 2018',shift:1,entry:'set-a',folder:'csir-2018-june-set-a',shiftLabel:'Booklet A · bilingual edition'},
 {year:2018,cycle:'june',session:'June 2018',date:'17 June 2018',shift:1,entry:'set-b',folder:'csir-2018-june-set-b',shiftLabel:'Booklet B · bilingual edition'},
 {year:2018,cycle:'june',session:'June 2018',date:'17 June 2018',shift:1,entry:'set-c',folder:'csir-2018-june-set-c',shiftLabel:'Booklet C · bilingual edition'},
 {year:2017,cycle:'december',session:'December 2017',date:'17 December 2017',shift:1,entry:'set-a',folder:'csir-2017-december-set-a',shiftLabel:'Booklet A · bilingual edition'},
 {year:2017,cycle:'december',session:'December 2017',date:'17 December 2017',shift:1,entry:'set-b',folder:'csir-2017-december-set-b',shiftLabel:'Booklet B · bilingual edition'},
 {year:2017,cycle:'december',session:'December 2017',date:'17 December 2017',shift:1,entry:'set-c',folder:'csir-2017-december-set-c',shiftLabel:'Booklet C · bilingual edition'},
 {year:2017,cycle:'june',session:'June 2017',date:'18 June 2017',shift:1,entry:'set-a',folder:'csir-2017-june-set-a',shiftLabel:'Booklet A · bilingual edition'},
 {year:2017,cycle:'june',session:'June 2017',date:'18 June 2017',shift:1,entry:'set-b',folder:'csir-2017-june-set-b',shiftLabel:'Booklet B · bilingual edition'},
 {year:2017,cycle:'june',session:'June 2017',date:'18 June 2017',shift:1,entry:'set-c',folder:'csir-2017-june-set-c',shiftLabel:'Booklet C · bilingual edition'},
 {year:2016,cycle:'december',session:'December 2016',date:'18 December 2016',shift:1,entry:'set-a',folder:'csir-2016-december-set-a',shiftLabel:'Booklet A · bilingual edition'},
 {year:2016,cycle:'december',session:'December 2016',date:'18 December 2016',shift:1,entry:'set-b',folder:'csir-2016-december-set-b',shiftLabel:'Booklet B · bilingual edition'},
 {year:2016,cycle:'december',session:'December 2016',date:'18 December 2016',shift:1,entry:'set-c',folder:'csir-2016-december-set-c',shiftLabel:'Booklet C · bilingual edition'},
 {year:2016,cycle:'june',session:'June 2016',date:'19 June 2016',shift:1,entry:'set-a',folder:'csir-2016-june-set-a',shiftLabel:'Booklet A · bilingual edition'},
 {year:2016,cycle:'june',session:'June 2016',date:'19 June 2016',shift:1,entry:'set-b',folder:'csir-2016-june-set-b',shiftLabel:'Booklet B · bilingual edition'},
 {year:2016,cycle:'june',session:'June 2016',date:'19 June 2016',shift:1,entry:'set-c',folder:'csir-2016-june-set-c',shiftLabel:'Booklet C · bilingual edition'},
 {year:2015,cycle:'december',session:'December 2015',date:'20 December 2015',shift:1,entry:'set-a',folder:'csir-2015-december-set-a',shiftLabel:'Booklet A · bilingual edition'},
 {year:2015,cycle:'december',session:'December 2015',date:'20 December 2015',shift:1,entry:'set-b',folder:'csir-2015-december-set-b',shiftLabel:'Booklet B · bilingual edition'},
 {year:2015,cycle:'december',session:'December 2015',date:'20 December 2015',shift:1,entry:'set-c',folder:'csir-2015-december-set-c',shiftLabel:'Booklet C · bilingual edition'},
 {year:2015,cycle:'june',session:'June 2015',date:'21 June 2015',shift:1,entry:'set-a',folder:'csir-2015-june-set-a',shiftLabel:'Booklet A · bilingual edition'},
 {year:2015,cycle:'june',session:'June 2015',date:'21 June 2015',shift:1,entry:'set-b',folder:'csir-2015-june-set-b',shiftLabel:'Booklet B · bilingual edition'},
 {year:2015,cycle:'june',session:'June 2015',date:'21 June 2015',shift:1,entry:'set-c',folder:'csir-2015-june-set-c',shiftLabel:'Booklet C · bilingual edition'},
 {year:2014,cycle:'december',session:'December 2014',date:'21 December 2014',shift:1,entry:'set-a',folder:'csir-2014-december-set-a',shiftLabel:'Booklet A · bilingual edition'},
 {year:2014,cycle:'december',session:'December 2014',date:'21 December 2014',shift:1,entry:'set-b',folder:'csir-2014-december-set-b',shiftLabel:'Booklet B · bilingual edition'},
 {year:2014,cycle:'december',session:'December 2014',date:'21 December 2014',shift:1,entry:'set-c',folder:'csir-2014-december-set-c',shiftLabel:'Booklet C · bilingual edition'},
 {year:2013,cycle:'june',session:'June 2013',date:'23 June 2013',shift:1,entry:'set-a',folder:'csir-2013-june-set-a',shiftLabel:'Booklet A · bilingual edition'},
 {year:2013,cycle:'june',session:'June 2013',date:'23 June 2013',shift:1,entry:'set-b',folder:'csir-2013-june-set-b',shiftLabel:'Booklet B · bilingual edition'},
 {year:2013,cycle:'june',session:'June 2013',date:'23 June 2013',shift:1,entry:'set-c',folder:'csir-2013-june-set-c',shiftLabel:'Booklet C · bilingual edition'},
 {year:2012,cycle:'december',session:'December 2012',date:'23 December 2012',shift:1,entry:'set-a',folder:'csir-2012-december-set-a',shiftLabel:'Booklet A · bilingual edition'},
 {year:2012,cycle:'june',session:'June 2012',date:'17 June 2012',shift:1,entry:'set-a',folder:'csir-2012-june-set-a',shiftLabel:'Booklet A · bilingual edition'}
].map(m=>Object.freeze({...m,entry:m.entry??'shift-'+m.shift,folder:m.folder??'csir-'+m.year+'-'+m.cycle+'-shift-'+m.shift,keySource:'https://csirnet.nta.nic.in/'})));
const extraAssets=[];
for(const meta of [...csir2025Sources.map(m=>({...m,year:2025,shift:1,entry:'shift-1',folder:'csir-2025-'+m.cycle})),...historicalSourceSlots]){
 const folder=new URL('./papers/'+meta.folder+'/',import.meta.url);
 let manifest;
 try{manifest=JSON.parse(readFileSync(new URL('manifest.json',folder),'utf8'));}catch(err){if(err.code==='ENOENT')continue;throw err;}
 if(!['native-v1','native-v2'].includes(manifest.format)||manifest.reviewStatus!=='approved'||manifest.figurePolicy!=='original-crops-only')continue;
 if(typeof manifest.source!=='string'||!manifest.source.trim())throw Error('Missing original source: '+meta.folder);
 const gitBlobSha=bytes=>createHash('sha1').update('blob '+bytes.length).update(Buffer.from([0])).update(bytes).digest('hex');
 let data;
 if(manifest.format==='native-v2'){
  data=readFileSync(new URL('native-questions.json',folder));
  if(!/^[a-f0-9]{40}$/.test(manifest.nativeBlobSha)||gitBlobSha(data)!==manifest.nativeBlobSha)throw Error('Native question integrity mismatch: '+meta.folder);
 }else{
  if(!Number.isInteger(manifest.chunks)||manifest.chunks<1||manifest.chunks>1000||!/^[a-f0-9]{64}$/.test(manifest.sha256))throw Error('Invalid native chunk manifest: '+meta.folder);
  data=Buffer.from(Array.from({length:manifest.chunks},(_,i)=>readFileSync(new URL('chunk-'+String(i+1).padStart(2,'0')+'.txt',folder),'utf8')).join(''),'base64');
  if(createHash('sha256').update(data).digest('hex')!==manifest.sha256)throw Error('Source integrity mismatch: '+meta.folder);
 }
 const rows=JSON.parse(data.toString('utf8'));
 if(!Array.isArray(rows)||rows.length!==145)throw Error('Incomplete native paper: '+meta.folder);
 const assetPrefix='/assets/papers/'+meta.folder+'/';
 // Native-only imports: every stem and option is selectable. Only reviewed original figure crops are accepted.
 const pendingAssets=[];
 const ids=new Set();
 const questions=rows.map((row,index)=>{
  const {n,id,part,options,stem,optionText,explanation,figure,optionFigures}=row;
  const withheld=row.withheld===true, choiceCount=withheld?0:4;
  if(withheld&&(figure||optionFigures||explanation||manifest.answerKey?.[id]!=='excluded'))throw Error('Invalid withheld question: '+n);
  if(n!==index+1||typeof id!=='string'||!id.trim()||ids.has(id)||!Array.isArray(options)||options.length!==choiceCount||options.some(o=>typeof o!=='string'||!o.trim())||new Set(options).size!==choiceCount)throw Error('Invalid question IDs: '+meta.cycle+' '+n);
  if(typeof stem!=='string'||!stem.trim()||!Array.isArray(optionText)||optionText.length!==choiceCount||optionText.some(o=>typeof o!=='string'||!o.trim()))throw Error('Missing native text: '+meta.cycle+' '+n);
  if(row.image||row.screenshot)throw Error('Full question artwork prohibited: '+meta.cycle+' '+n);
  const expectedPart=n<=20?'A':n<=70?'B':'C';if(part!==expectedPart)throw Error('Unexpected part: '+n);
  ids.add(id);
  const crop=(f,suffix)=>{
   if(!f||typeof f.alt!=='string'||!f.alt.trim())throw Error('Missing figure alt: '+n+suffix);
   const dimensions=piece=>{
    if(!piece||!Number.isInteger(piece.page)||piece.page<1||!Array.isArray(piece.box)||piece.box.length!==4||piece.box.some(v=>!Number.isFinite(v)||v<0)||piece.box[2]<=piece.box[0]||piece.box[3]<=piece.box[1]||!Array.isArray(piece.sourceSize)||piece.sourceSize.length!==2||piece.sourceSize.some(v=>!Number.isFinite(v)||v<=0)||piece.box[2]>piece.sourceSize[0]||piece.box[3]>piece.sourceSize[1])throw Error('Missing reviewed source crop metadata: '+n+suffix);
    if(piece.box[0]===0&&piece.box[1]===0&&piece.box[2]===piece.sourceSize[0]&&piece.box[3]===piece.sourceSize[1])throw Error('Whole source image prohibited: '+n+suffix);
    return [piece.box[2]-piece.box[0],piece.box[3]-piece.box[1]];
   };
   let expected;
   if(f.kind==='original-crop') expected=dimensions(f);
   else if(f.kind==='original-crop-stacked'&&manifest.format==='native-v2'&&Array.isArray(f.pieces)&&f.pieces.length===2){
    const pieces=f.pieces.map(dimensions);
    const [above,below]=f.pieces;
    const sameColumn=below.box[0]===above.box[0]&&below.box[1]>=above.box[3];
    const nextColumn=below.box[0]>=above.box[2];
    const follows=below.page===above.page+1||below.page===above.page&&(sameColumn||nextColumn);
    if(!follows||pieces[0][0]!==pieces[1][0])throw Error('Mismatched ordered crops: '+n+suffix);
    expected=[pieces[0][0],pieces[0][1]+pieces[1][1]];
   }else throw Error('Unreviewed source crop kind: '+n+suffix);
   let bytes;
   if(manifest.format==='native-v2'){
    if(f.file!=='original-figures/figure-'+n+suffix+'.png'||!/^[a-f0-9]{40}$/.test(f.blobSha))throw Error('Unsafe figure file reference: '+n+suffix);
    bytes=readFileSync(new URL(f.file,folder));
    if(gitBlobSha(bytes)!==f.blobSha)throw Error('Original figure integrity mismatch: '+n+suffix);
   }else bytes=Buffer.from(f.png??'','base64');
   if(bytes.length<33||!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))||bytes.toString('ascii',12,16)!=='IHDR')throw Error('Invalid figure PNG: '+n+suffix);
   const width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20);
   if(!width||!height||width>10000||height>10000||width!==expected[0]||height!==expected[1])throw Error('Invalid figure dimensions: '+n+suffix);
   const image=assetPrefix+'figure-'+n+suffix+'.png';pendingAssets.push({path:image,bytes});return {image,width,height,figureAlt:f.alt};
  };
  const q={n,id,part,options,stem,optionText,...(withheld?{withheld:true}:{}),...(row.optionIdStatus?{optionIdStatus:row.optionIdStatus}:{}),...(typeof explanation==='string'&&explanation.trim()?{explanation}:{})};
  if(figure)Object.assign(q,crop(figure,''));
  if(stem.includes('[[figure]]')&&!figure)throw Error('Unresolved figure marker: '+n);
  if(optionFigures!=null){
   if(!Array.isArray(optionFigures)||optionFigures.length!==4||!optionFigures.some(Boolean))throw Error('Invalid graphical option set: '+n);
   q.optionFigures=optionFigures.map((f,i)=>f?crop(f,'-option-'+(i+1)):null);
  }
  return q;
 });
 const paper={id:'csir-life-sciences-'+meta.year+'-'+meta.cycle+'-'+meta.entry,exam:csir2026.exam,subject:csir2026.subject,year:meta.year,session:meta.session,date:meta.date,shift:meta.shiftLabel??(meta.shift===1?'Shift 1 · 9 AM–12 PM':'Shift 2 · 3 PM–6 PM'),duration:180,maxMarks:200,source:manifest.source,keySource:manifest.keySource??meta.keySource,schemeSource:csir2026.schemeSource,parts:csir2026.parts.map(x=>({...x})),answerKey:manifest.answerKey??null,answerKeyType:manifest.answerKeyType??null,answerNotes:manifest.answerNotes??{},questions};
 validatePaper(paper);
 extraAssets.push(...pendingAssets);
 paperRegistry.set('csir-net/life-sciences/'+meta.year+'/'+meta.cycle+'/'+meta.entry,paper);
}
export function originalPaper(exam,paper,year,cycle,entry){
 const prefix=exam+'/'+paper+'/'+year+'/';
 if(cycle!=null||entry!=null)return cycle&&entry?paperRegistry.get(prefix+cycle+'/'+entry)||null:null;
 const matches=[...paperRegistry].filter(([id])=>id.startsWith(prefix));
 return matches.length===1?matches[0][1]:null;
}
export function paperAssets(){return [...nativeAssets,...extraAssets];}
export function validatePaper(paper){
 if(paper.questions.length!==paper.parts.reduce((s,p)=>s+p.count,0))throw Error('Incorrect paper question total');
 const ids=new Set();
 for(let i=0;i<paper.questions.length;i++){
  const q=paper.questions[i];
  const choiceCount=q.withheld?0:4;
  if(q.withheld&&(!q.stem||q.optionText?.length!==0||q.image||q.optionFigures||paper.answerKey?.[q.id]!=='excluded'))throw Error('Invalid withheld question metadata: '+q.n);
  if(q.n!==i+1||ids.has(q.id)||q.options.length!==choiceCount||new Set(q.options).size!==choiceCount||!paper.parts.some(p=>p.id===q.part))throw Error('Invalid question metadata: '+q.n);
  ids.add(q.id);
 }
 for(const p of paper.parts){const qs=paper.questions.filter(q=>q.part===p.id);if(qs.length!==p.count)throw Error('Incorrect part count');if(qs.filter(q=>!q.withheld).length<p.limit)throw Error('Withheld items reduce the effective part maximum');}
 if(paper.parts.reduce((s,p)=>s+p.limit*p.positive,0)!==paper.maxMarks)throw Error('Incorrect maximum marks');
 if(paper.answerKey)for(const q of paper.questions){const key=paper.answerKey[q.id];if(key!=='dropped'&&key!=='excluded'&&(!Array.isArray(key)||!key.length||!key.every(x=>q.options.includes(x))))throw Error('Missing or invalid key: '+q.id);}
 return true;
}
validatePaper(csir2026);

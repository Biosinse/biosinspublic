import test from 'node:test';
import assert from 'node:assert/strict';
import {initContributor,fields,draftKey,writeDraft,readDraft,exportDraftBackup,parseDraft} from '../js/explore-contributor.js';

// A small event harness exercises the production controller without a browser or network.
function target(){
 const handlers=new Map();
 return {value:'',textContent:'',files:[],handlers,
  addEventListener(type,fn){if(!handlers.has(type))handlers.set(type,new Set());handlers.get(type).add(fn);},
  removeEventListener(type,fn){handlers.get(type)?.delete(fn);},
  async emit(type,event={}){for(const fn of [...(handlers.get(type)||[])])await fn(event);}
 };
}
async function withEditor(run){
 const nodes=new Map(),root=target(),win=target(),values=new Map();
 const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
 root.dataset={exploreDraft:'idea',editorialEmail:'editor@example.org'};root.hidden=true;
 root.querySelector=key=>{if(!nodes.has(key))nodes.set(key,target());return nodes.get(key);};
 const field=name=>root.querySelector('[data-draft-field="'+name+'"]');
 const control=name=>root.querySelector('[data-draft-'+name+']');
 for(const f of fields)field(f);
 win.localStorage=storage;win.confirm=()=>true;win.location={href:''};
 const previous=Object.getOwnPropertyDescriptor(globalThis,'window');
 Object.defineProperty(globalThis,'window',{configurable:true,writable:true,value:win});
 try{await run({root,win,storage,field,control});}
 finally{if(previous)Object.defineProperty(globalThis,'window',previous);else delete globalThis.window;}
}
test('editor saves and restores through real handlers; navigation protection follows dirty state',async()=>{
 await withEditor(async({root,win,storage,field,control})=>{
  initContributor(root);assert.equal(root.hidden,false);assert.equal(win.handlers.get('beforeunload')?.size||0,0);
  field('body').value='ಒಂದು ಪ್ರಶ್ನೆ <script>literal</script>';await root.emit('input');
  assert.match(control('state').textContent,/Unsaved changes/);assert.equal(win.handlers.get('beforeunload').size,1);
  assert.equal(control('preview').textContent,field('body').value);
  await control('save').emit('click');assert.equal(readDraft(storage,'idea').body,field('body').value);
  assert.equal(win.handlers.get('beforeunload').size,0);
  field('body').value='New unsaved words';await root.emit('input');
  win.confirm=()=>false;await control('restore').emit('click');assert.equal(field('body').value,'New unsaved words');
  win.confirm=()=>true;await control('restore').emit('click');assert.equal(field('body').value,readDraft(storage,'idea').body);
  assert.equal(win.handlers.get('beforeunload').size,0);
 });
});
test('editor prevents stale tab save or deletion and preserves the newer stored copy',async()=>{
 await withEditor(async({root,win,storage,field,control})=>{
  writeDraft(storage,'idea',{body:'Original'});initContributor(root);
  field('body').value='Unsaved';await root.emit('input');
  writeDraft(storage,'idea',{body:'Other tab'});await win.emit('storage',{key:draftKey('idea')});
  await control('save').emit('click');assert.equal(readDraft(storage,'idea').body,'Other tab');
  await control('clear').emit('click');assert.equal(readDraft(storage,'idea').body,'Other tab');
  assert.equal(field('body').value,'Unsaved');assert.match(control('state').textContent,/another tab/);
 });
});
test('a delayed import cannot overwrite a more recent import or an explicit clear',async()=>{
 await withEditor(async({root,storage,field,control})=>{
  initContributor(root);let resolve;
  const picker=control('import');
  picker.files=[{text:()=>new Promise(r=>{resolve=r;})}];const older=picker.emit('change');
  picker.files=[{text:async()=>exportDraftBackup('idea',{body:'Newer'})}];await picker.emit('change');
  resolve(exportDraftBackup('idea',{body:'Older'}));await older;
  assert.equal(field('body').value,'Newer');assert.equal(readDraft(storage,'idea'),null);
  picker.files=[{text:()=>new Promise(r=>{resolve=r;})}];const pending=picker.emit('change');
  await control('clear').emit('click');resolve(exportDraftBackup('idea',{body:'Old'}));await pending;
  assert.equal(field('body').value,'');assert.equal(readDraft(storage,'idea'),null);
 });
});
test('malformed saved values are rejected instead of normalized to empty drafts',()=>{
 for(const raw of ['null','[]','{}','{"body":123}','"not a draft"'])assert.throws(()=>parseDraft(raw));
 assert.equal(parseDraft(null),null);
});

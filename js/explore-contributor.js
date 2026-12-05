// Contributor drafts stay in this browser. This module never uploads or submits content.
export const draftKey=kind=>'biosins.explore.draft.v1.'+(kind==='article'?'article':'idea');
export const fields=['title','body','credit','references'];
export function normalizeDraft(value){
 const draft={};
 for(const field of fields)draft[field]=typeof value?.[field]==='string'?value[field]:'';
 return draft;
}
export function draftText(value){
 const d=normalizeDraft(value);
 return [d.title,d.body,d.credit?'Preferred public credit: '+d.credit:'',d.references?'References / image credits:\n'+d.references:''].filter(Boolean).join('\n\n');
}
// The conservative URL budget is a compatibility fallback, not a writing limit.
export function prepareContributionEmail(kind,value,recipient){
 if(!/^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(recipient))throw new Error('Invalid editorial address');
 const subject=kind==='article'?'BioSins Explore — Article submission':'BioSins Explore — Original idea';
 const base='mailto:'+recipient+'?subject='+encodeURIComponent(subject);
 const text=draftText(value);
 const fallback=base+'&body='+encodeURIComponent('I would like to share a contribution with BioSins Explore. My text is pasted below or attached.\n\n');
 let url;
 try{url=base+'&body='+encodeURIComponent(text.replace(/\r\n|\r|\n/g,'\r\n'));}catch{return {url:fallback,includesDraft:false};}
 return url.length<=1800?{url,includesDraft:true}:{url:fallback,includesDraft:false};
}
// Portable backups are plain JSON, never uploaded; reject unknown formats and fields.
export function exportDraftBackup(kind,value){
 if(!['idea','article'].includes(kind))throw new Error('Unknown contribution type');
 return JSON.stringify({format:'biosins-explore-draft',version:1,kind,draft:normalizeDraft(value)},null,2);
}
export function importDraftBackup(raw,kind){
 const data=JSON.parse(raw);
 if(!data||data.format!=='biosins-explore-draft'||data.version!==1||!['idea','article'].includes(kind)||data.kind!==kind)throw new Error('Incorrect backup format or contribution type');
 const d=data.draft;
 if(!d||typeof d!=='object'||Array.isArray(d)||Object.keys(d).length!==fields.length||fields.some(f=>!Object.prototype.hasOwnProperty.call(d,f)||typeof d[f]!=='string'))throw new Error('Invalid draft fields');
 return normalizeDraft(d);
}
export function parseDraft(raw){
 if(raw===null)return null;
 const value=JSON.parse(raw);
 if(!value||typeof value!=='object'||Array.isArray(value)||fields.some(f=>!Object.prototype.hasOwnProperty.call(value,f)||typeof value[f]!=='string'))throw new Error('Invalid saved draft');
 return normalizeDraft(value);
}
export function readDraft(storage,kind){return parseDraft(storage.getItem(draftKey(kind)));}
export function draftChanged(storage,kind,baseline){return storage.getItem(draftKey(kind))!==baseline;}
export function writeDraft(storage,kind,value){storage.setItem(draftKey(kind),JSON.stringify(normalizeDraft(value)));}
export function removeDraft(storage,kind){storage.removeItem(draftKey(kind));}
export function initContributor(root){
 const kind=root.dataset.exploreDraft,inputs=Object.fromEntries(fields.map(f=>[f,root.querySelector('[data-draft-field="'+f+'"]')]));
 if(fields.some(f=>!inputs[f]))return;
 const status=root.querySelector('[data-draft-status]'),state=root.querySelector('[data-draft-state]'),emailFeedback=root.querySelector('[data-draft-email-feedback]'),count=root.querySelector('[data-draft-count]'),preview=root.querySelector('[data-draft-preview]');
 const get=()=>normalizeDraft(Object.fromEntries(fields.map(f=>[f,inputs[f].value])));
 const fill=d=>{for(const f of fields)inputs[f].value=d[f];refresh();};
 const setText=(node,text)=>{if(node.textContent!==text)node.textContent=text;};
 const tell=message=>{setText(status,message);updateState();};
 const tellEmail=message=>{setText(emailFeedback,message);};
 const refresh=()=>{const text=inputs.body.value.trim();setText(count,(text?text.split(/\s+/u).length:0)+' words (approx.)');setText(preview,draftText(get())||'Your draft preview will appear here.');};
 let snapshot=JSON.stringify(get()),baseline,storageChanged=false,importRequest=0,unloadAttached=false;
 const storage=()=>window.localStorage;
 const restore=()=>{const raw=storage().getItem(draftKey(kind));const saved=parseDraft(raw);fill(saved??normalizeDraft({}));baseline=raw;storageChanged=false;snapshot=JSON.stringify(get());};
 const conflict=()=>baseline===undefined||(storageChanged=draftChanged(storage(),kind,baseline));
 const conflictMessage='The saved draft has changed or could not be read. Export your current writing, then restore the saved draft before saving again.';
 const dirty=()=>JSON.stringify(get())!==snapshot;
 const warnBeforeUnload=event=>{if(dirty()){event.preventDefault();event.returnValue='';}};
 const updateState=()=>{
  const changed=dirty();
  setText(state,storageChanged?'Saved copy changed in another tab — export or restore before saving.':changed?'Unsaved changes — save or export before leaving.':baseline===undefined?'Local storage unavailable or unreadable.':baseline===null?'No saved draft on this device.':'Draft matches the saved copy on this device.');
  if(changed&&!unloadAttached){window.addEventListener('beforeunload',warnBeforeUnload);unloadAttached=true;}
  else if(!changed&&unloadAttached){window.removeEventListener('beforeunload',warnBeforeUnload);unloadAttached=false;}
 };
 try{restore();if(baseline!==null)tell('Saved draft restored from this browser.');}catch{tell('Browser storage is unavailable or the saved draft could not be read. Export a copy to keep your work.');}
 root.addEventListener('input',()=>{refresh();updateState();});
 root.querySelector('[data-draft-save]').addEventListener('click',()=>{try{if(conflict()){tell(conflictMessage);return;}writeDraft(storage(),kind,get());baseline=JSON.stringify(get());snapshot=baseline;tell('Draft saved in this browser only. Nothing was submitted.');}catch{tell('Draft could not be saved. Export a copy to keep your work.');}});
 root.querySelector('[data-draft-restore]').addEventListener('click',()=>{if(dirty()&&!window.confirm('Replace unsaved writing with the saved draft? Export a copy first if needed.'))return;try{restore();++importRequest;tell(baseline===null?'No saved draft on this browser. Editor reset.':'Saved draft restored.');}catch{tell('The saved draft could not be read. Your writing has not been replaced.');}});
 window.addEventListener('storage',event=>{if(event.key===draftKey(kind)||event.key===null){storageChanged=true;tell(conflictMessage);}});
 root.querySelector('[data-draft-email]').addEventListener('click',()=>{
  try{
   const handoff=prepareContributionEmail(kind,get(),root.dataset.editorialEmail);
   if(!handoff.includesDraft){tellEmail('This draft is too long for a reliable email link or contains unsupported characters. Copy or export it, then paste or attach it in your email app.');return;}
   tellEmail('Opening an email draft. Review it in your email app and send it yourself. Nothing has been submitted.');
   window.location.href=handoff.url;
  }catch{tellEmail('Unable to prepare an email. Copy or export the draft and use the email link below.');}
 });
 root.querySelector('[data-draft-copy]').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(draftText(get()));tell('Draft copied. Paste it into your email or document.');}catch{tell('Clipboard unavailable. Select the text manually or export your draft.');}});
 root.querySelector('[data-draft-export]').addEventListener('click',()=>{let url;try{url=URL.createObjectURL(new Blob([draftText(get())],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='biosins-explore-'+kind+'.txt';document.body.append(a);a.click();a.remove();tell('Draft export requested.');}catch{tell('Export unavailable. Copy your draft instead.');}finally{if(url)setTimeout(()=>URL.revokeObjectURL(url),1000);}});
 root.querySelector('[data-draft-backup]').addEventListener('click',()=>{
  let url;try{url=URL.createObjectURL(new Blob([exportDraftBackup(kind,get())],{type:'application/json;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='biosins-explore-'+kind+'.json';document.body.append(link);link.click();link.remove();tell('Editable backup export requested. Keep this unencrypted file private.');}catch{tell('Backup export unavailable. Copy or export your text instead.');}finally{if(url)setTimeout(()=>URL.revokeObjectURL(url),1000);}
 });
 const fileInput=root.querySelector('[data-draft-import]');
 fileInput.addEventListener('change',async()=>{
  const file=fileInput.files?.[0];fileInput.value='';if(!file)return;
  const request=++importRequest;
  try{
   const raw=await file.text();if(request!==importRequest)return;
   const imported=importDraftBackup(raw,kind);
   if(fields.some(f=>get()[f]!=='' )&&!window.confirm('Replace the writing currently in this editor with the imported backup? Your saved browser draft will remain unchanged until you save.'))return;
   fill(imported);tell('Backup opened in the editor. Review and save it if desired. Nothing has been uploaded or submitted.');
  }catch{if(request===importRequest)tell('Could not open this backup. Choose a valid BioSins backup for this contribution type. Your writing has not been replaced.');}
 });
 root.querySelector('[data-draft-clear]').addEventListener('click',()=>{if(!window.confirm('Delete the saved draft and clear this editor? Export a copy first if needed.'))return;try{if(conflict()){tell(conflictMessage);return;}removeDraft(storage(),kind);++importRequest;baseline=null;storageChanged=false;fill(normalizeDraft({}));snapshot=JSON.stringify(get());tell('Draft cleared from this browser.');}catch{tell('Saved draft could not be deleted. Your editor has not been cleared.');}});
 refresh();updateState();root.hidden=false;
}
if(typeof document!=='undefined')for(const root of document.querySelectorAll('[data-explore-draft]'))initContributor(root);

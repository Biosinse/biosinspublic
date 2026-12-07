import test from 'node:test';
import assert from 'node:assert/strict';
import {draftKey,normalizeDraft,draftText,readDraft,writeDraft,removeDraft,draftChanged,parseDraft,prepareContributionEmail,exportDraftBackup,importDraftBackup} from '../js/explore-contributor.js';
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};};
test('idea and article drafts are separate and preserve Unicode and multiline text',()=>{
 const store=storage(),idea={body:'ಒಂದು ಪ್ರಶ್ನೆ\nWhy?',credit:'Anonymous'},article={title:'A discovery',body:'A longer story'};
 writeDraft(store,'idea',idea);writeDraft(store,'article',article);
 assert.notEqual(draftKey('idea'),draftKey('article'));
 assert.deepEqual(readDraft(store,'idea'),normalizeDraft(idea));
 assert.deepEqual(readDraft(store,'article'),normalizeDraft(article));
 removeDraft(store,'idea');assert.equal(readDraft(store,'idea'),null);assert.deepEqual(readDraft(store,'article'),normalizeDraft(article));
});
test('text export contains contributor text, not injected markup',()=>{
 assert.equal(draftText({title:'Idea',body:'<script>literal</script>',credit:'Anonymous',references:'DOI'}),'Idea\n\n<script>literal</script>\n\nPreferred public credit: Anonymous\n\nReferences / image credits:\nDOI');
 assert.deepEqual(normalizeDraft({title:2,body:null,extra:'ignored'}),{title:'',body:'',credit:'',references:''});
});
test('storage failures propagate so the interface can report them accurately',()=>{
 const blocked={getItem(){throw Error('blocked')},setItem(){throw Error('quota')},removeItem(){throw Error('blocked')}};
 assert.throws(()=>readDraft(blocked,'idea'));assert.throws(()=>writeDraft(blocked,'idea',{}));assert.throws(()=>removeDraft(blocked,'idea'));
});

test('stale tabs detect changed or deleted drafts before writing',()=>{
 const store=storage();const baseline=store.getItem(draftKey('idea'));
 assert.equal(draftChanged(store,'idea',baseline),false);
 writeDraft(store,'article',{body:'Separate article'});
 assert.equal(draftChanged(store,'idea',baseline),false);
 writeDraft(store,'idea',{body:'Saved in another tab'});
 assert.equal(draftChanged(store,'idea',baseline),true);
 const current=store.getItem(draftKey('idea'));
 assert.equal(draftChanged(store,'idea',current),false);
 removeDraft(store,'idea');assert.equal(draftChanged(store,'idea',current),true);
});
test('unreadable drafts are not silently treated as empty',()=>{
 assert.throws(()=>parseDraft('{broken json'));
 assert.equal(parseDraft(null),null);
});

test('email handoff encodes Unicode and header-like text inside the body only',()=>{
 const recipient='editor@example.org';
 const result=prepareContributionEmail('idea',{body:'ಒಂದು ಪ್ರಶ್ನೆ\n&bcc=other@example.org'},recipient);
 assert.equal(result.includesDraft,true);
 const url=new URL(result.url);
 assert.equal(url.pathname,recipient);assert.equal(url.searchParams.get('subject'),'BioSins Explore — Original idea');
 assert.equal(url.searchParams.get('body'),'ಒಂದು ಪ್ರಶ್ನೆ\r\n&bcc=other@example.org');assert.equal(url.searchParams.has('bcc'),false);
 assert.throws(()=>prepareContributionEmail('idea',{},'x@example.org?bcc=other@example.org'));
});
test('long drafts fall back without truncation or silently including partial text',()=>{
 const body='A'.repeat(4000),result=prepareContributionEmail('article',{body},'editor@example.org');
 assert.equal(result.includesDraft,false);assert.ok(result.url.length<1800);
 assert.ok(!new URL(result.url).searchParams.get('body').includes(body.slice(0,100)));
});
test('one-character ideas remain eligible for email preparation',()=>{
 assert.equal(prepareContributionEmail('idea',{body:'?'},'editor@example.org').includesDraft,true);
});

test('portable drafts preserve all fields, Unicode and arbitrary length',()=>{
 const draft={title:'ಒಂದು ಪ್ರಶ್ನೆ',body:'<script>literal</script>\n'+'a'.repeat(100000),credit:'Anonymous',references:'DOI: example'};
 assert.deepEqual(importDraftBackup(exportDraftBackup('article',draft),'article'),draft);
 assert.deepEqual(importDraftBackup(exportDraftBackup('idea',{body:'?'}),'idea'),normalizeDraft({body:'?'}));
});
test('invalid, cross-kind and unsupported backups are rejected before changing editor data',()=>{
 const raw=exportDraftBackup('article',{body:'Keep me'});
 assert.throws(()=>importDraftBackup(raw,'idea'));
 assert.throws(()=>importDraftBackup('{broken','article'));
 const data=JSON.parse(raw);
 for(const bad of [{...data,version:2},{...data,draft:null},{...data,draft:{...data.draft,body:123}},{...data,draft:{...data.draft,extra:'invalid'}}]){
  assert.throws(()=>importDraftBackup(JSON.stringify(bad),'article'));
 }
 assert.throws(()=>exportDraftBackup('other',{}));
});

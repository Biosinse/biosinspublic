import test from 'node:test';
import assert from 'node:assert/strict';
import {draftKey,normalizeDraft,draftText,readDraft,writeDraft,removeDraft,draftChanged,parseDraft} from '../js/explore-contributor.js';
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

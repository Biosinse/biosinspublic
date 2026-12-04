import test from 'node:test';
import assert from 'node:assert/strict';
import {decorateCards} from '../components/card-visuals.mjs';
import {cardSymbol,cardIllustration,scientificIcon} from '../components/scientific-icons.mjs';
test('card illustrations follow relevant subjects and preserve destinations',()=>{
 assert.equal(cardSymbol('General Kannada'), 'language');
 assert.equal(cardSymbol('Alphabet and spelling'), 'alphabet');
 assert.equal(cardSymbol('Computer Knowledge'), 'circuit');
 assert.equal(cardSymbol('DNA replication'), 'genome');
 const original='<a class="directory-card" href="/exams/example/">'+scientificIcon('genome')+'<h3>DNA replication</h3><p>Replication mechanisms</p><span class="text-link">Explore →</span></a>';
 const output=decorateCards(original);
 assert.match(output,/href="\/exams\/example\/"/);
 assert.match(output,/data-card-art="genome" aria-hidden="true"/);
 assert.doesNotMatch(output,/Explore →|class="text-link"/);
 assert.equal(decorateCards(output),output);
 const link='<a class="text-link" href="/saved/">Open learning history</a>';
 assert.equal(decorateCards(link),link);
 assert.match(cardIllustration('alphabet'),/data-card-art="alphabet"/);
});

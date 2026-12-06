import test from 'node:test';
import assert from 'node:assert/strict';
import {extraKannadaBanks} from '../data/kannada-mega-banks.mjs';

test('strict audit preserves reference-bank verb distinctions',()=>{
 const bank=extraKannadaBanks.find(b=>b.slug==='verb-roots');
 const rows=bank.groups.flatMap(g=>g.rows);
 assert.equal(rows.length,453);
 const byWord=new Map(rows.map(row=>[row[0],row]));
 assert.ok(byWord.get('ಕುದಿ')[1].includes('ಆವಿಯ ಗುಳ್ಳೆಗಳು'));
 assert.ok(byWord.get('ಕರಗು')[1].includes('ದ್ರಾವಕದಲ್ಲಿ ವಿಲೀನವಾಗು'));
 assert.ok(byWord.get('ಬೀಳು')[1].includes('ಆಧಾರ ತಪ್ಪಿ'));
});

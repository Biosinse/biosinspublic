import test from 'node:test';
import assert from 'node:assert/strict';
import {batch02Banks} from '../data/kannada-mega-batch02.mjs';

test('strict audit retains historical pairs while clarifying their meaning',()=>{
 const bank=batch02Banks.find(b=>b.slug==='tadbhava-tatsama');
 const rows=bank.groups.flatMap(g=>g.rows);
 // The reference bank expands independently; verify the audited minimum and named entries.
 assert.ok(rows.length>=74);
 const byWord=new Map(rows.map(row=>[row[0],row]));
 assert.equal(byWord.get('ಇಚ್ಛಾ')[1],'ಇಚ್ಚೆ');
 assert.ok(byWord.get('ಇಚ್ಛಾ')[3].includes('ಇಚ್ಛೆ'));
 assert.ok(byWord.get('ಚತುಷ್ಕ')[2].includes('ಲಂಬಕೋನ'));
 assert.ok(byWord.get('ಕಾಂಸ್ಯ')[2].includes('ತವರ'));
});

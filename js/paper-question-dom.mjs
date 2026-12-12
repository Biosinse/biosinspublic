// Render transcribed questions with textContent, never untrusted HTML.
export function appendOptionFigure(el,item,i){const f=item.optionFigures?.[i];if(!f)return;const img=document.createElement('img');img.src=f.image;img.width=f.width;img.height=f.height;img.alt=f.figureAlt;img.loading='lazy';img.className='paper-option-figure';el.append(img);}
export function nativeFigure(item){
 const figure=document.createElement('figure');figure.className='paper-question-art';
 const img=document.createElement('img');img.src=item.image;img.width=item.width;img.height=item.height;img.alt=item.figureAlt;img.loading='lazy';img.decoding='async';figure.append(img);return figure;
}
const isTable=block=>block.split('\n').length>1&&block.split('\n').every(line=>line.trim().startsWith('|')&&line.trim().endsWith('|'));
// Multiple printed cues are ordered within the question, after any section directions.
export function underlinedParts(text, cue) {
 const phrases=Array.isArray(cue)?cue:[cue];
 const parts=[];
 let emitted=0, search=Array.isArray(cue)?Math.max(0,text.lastIndexOf('\n\n')+2):0;
 if(Array.isArray(cue)&&!text.includes('\n\n'))search=0;
 for(const phrase of phrases){
  if(typeof phrase!=='string'||!phrase)continue;
  const at=text.indexOf(phrase,search);
  if(at<0)continue;
  if(at>emitted)parts.push([text.slice(emitted,at),false]);
  parts.push([phrase,true]);
  emitted=search=at+phrase.length;
 }
 if(emitted<text.length)parts.push([text.slice(emitted),false]);
 return parts;
}
export function questionTextCredit(paper,number){
 const a=paper.sourceAttribution;
 if(!a||!Number.isInteger(number)||!Number.isInteger(a.from)||!Number.isInteger(a.to)||number<a.from||number>a.to||![a.url,a.licenceUrl].every(url=>typeof url==='string'&&url.startsWith('https://')))return null;
 return a;
}
function appendUnderlinedText(element,text,cue){
 for(const [value,underline] of underlinedParts(text,cue)){
  if(!underline){element.append(value);continue;}
  const u=document.createElement('u');u.textContent=value;element.append(u);
 }
}
export function appendStem(root,item){
 const blocks=item.stem.split(/\n\s*\n/),embedded=blocks.includes('[[figure]]'),structured=embedded||blocks.some(isTable);
 const stem=document.createElement(structured?'div':'p');stem.className='paper-stem'+(structured?' paper-structured-stem':'');
 if(!structured)appendUnderlinedText(stem,item.stem,item.stemUnderline);
 else for(const block of blocks){
  if(block==='[[figure]]'){if(item.image)stem.append(nativeFigure(item));continue;}
  if(!isTable(block)){const p=document.createElement('p');appendUnderlinedText(p,block,item.stemUnderline);stem.append(p);continue;}
  const wrap=document.createElement('div');wrap.className='paper-table-scroll';wrap.tabIndex=0;const table=document.createElement('table');table.className='paper-data-table';const head=table.createTHead(),body=table.createTBody();
  block.split('\n').forEach((line,i)=>{const row=(i===0?head:body).insertRow();for(const value of line.trim().slice(1,-1).split('|')){const cell=document.createElement(i===0?'th':'td');if(i===0)cell.scope='col';cell.textContent=value.trim();row.append(cell);}});
  wrap.append(table);stem.append(wrap);
 }
 root.append(stem);if(item.image&&!embedded)root.append(nativeFigure(item));
}

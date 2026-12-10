// Shared chapter indexes use native lists rather than a card/list toggle.
export function studyIndex(items,label='Study contents'){
 return '<ol class="study-index" aria-label="'+label+'">'+items.map(item=>'<li>'+item.replace(/class="(?:directory-card|up-unit-card|ecology-section-card|article-card)[^"]*"/,'class="study-index-link"').replace(/<svg\b[\s\S]*?<\/svg>/g,'')+'</li>').join('')+'</ol>';
}
const plain=html=>html.replace(/<[^>]+>/g,'').replace(/^\s*\d+(?:\.\d+)*[.\s]+/,'').trim();
const assessment=heading=>/^(?:part\s*[bc]\b|examination practice\b|(?:original\s+)?(?:practice(?: questions| exercises| quiz)?|self-assessment|test yourself|quiz|check your understanding)\b|(?:conceptual|analytical|multiple.choice)\s+(?:practice|questions|mcqs)\b|answer key\b|answers and explanations\b|(?:exam(?:ination)?|common examination) traps\b)/i.test(heading);
// Existing question material remains in the source for separate question-bank review,
// but is not delivered in the study reader.
export function textbookOnly(html){
 html=html.replace(/<nav\b[^>]*aria-label="In this lesson"[^>]*>[\s\S]*?<\/nav>/gi,'');
 const end=html.lastIndexOf('</article>');
 if(end<0)return html;
 const body=html.slice(0,end);
 const headings=[...body.matchAll(/<h([2-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)];
 let out='',cursor=0;
 for(let i=0;i<headings.length;i++){
  const h=headings[i];if(!assessment(plain(h[2])))continue;
  let j=i+1;while(j<headings.length&&Number(headings[j][1])>Number(h[1]))j++;
  const stop=j<headings.length?headings[j].index:body.length;
  out+=body.slice(cursor,h.index);cursor=stop;i=j-1;
 }
 return (out+body.slice(cursor)+html.slice(end))
 .replace(/<p[^>]*>\s*(?:All questions are original|The questions below are original|These questions are original)[\s\S]*?<\/p>/gi,'');
}
export function unit13Introduction(){
 return `<article class="u13-lesson u13-introduction" aria-labelledby="u13-introduction-title">
 <h2 id="u13-introduction-title">Introduction to Biotechnology</h2>
 <p><strong>Biotechnology</strong> is the use of organisms, cells or biological molecules to develop products and processes. Traditional examples include fermentation of foods and the selection of desirable plant and animal traits. Modern biotechnology extends these methods by allowing genetic material, cellular processes and molecular interactions to be studied and modified directly.</p>
 <h3>Biological foundations</h3>
 <ul><li>DNA stores hereditary information. The order of its nucleotides determines the sequence of many functional RNAs and proteins.</li><li>Genes can be isolated, copied, introduced into suitable cells or altered. The consequences depend on gene regulation and the biological system in which the gene functions.</li><li>Enzymes act on specific molecular substrates. Restriction endonucleases cleave DNA, ligases join DNA fragments and polymerases synthesize nucleic acids.</li><li>Cells can be cultivated under controlled conditions to study biological processes or produce useful substances.</li></ul>
 <h3>Conventional and modern biotechnology</h3>
 <div class="u13-table"><table><thead><tr><th scope="col">Approach</th><th scope="col">Principle</th><th scope="col">Example</th></tr></thead><tbody><tr><th scope="row">Conventional</th><td>Use or select existing biological activities</td><td>Yeast fermentation</td></tr><tr><th scope="row">Recombinant DNA</th><td>Combine DNA sequences and maintain or express them in a host</td><td>Recombinant human insulin</td></tr><tr><th scope="row">Cell and tissue culture</th><td>Maintain cells or tissues outside the organism under suitable conditions</td><td>Plant micropropagation</td></tr><tr><th scope="row">Genome editing</th><td>Alter selected genomic regions</td><td>Targeted gene disruption</td></tr></tbody></table></div>
 <h3>Recombinant DNA technology</h3>
 <p>A recombinant DNA molecule contains DNA sequences joined in a new arrangement. The sequence of interest is called the insert; a DNA molecule that carries it is called a vector. Cloning and expression are distinct processes: cloning produces copies of a sequence, whereas expression produces RNA or protein from it.</p>
 <ol><li>Identify the DNA sequence of interest.</li><li>Prepare a suitable vector and insert using compatible molecular methods.</li><li>Introduce or assemble the DNA in a suitable biological system.</li><li>Identify and verify the desired construct.</li><li>Maintain the DNA or investigate its expression and function.</li></ol>
 <h3>Applications</h3>
 <ul><li>Medical biotechnology includes recombinant therapeutic proteins, molecular diagnosis and vaccines.</li><li>Animal biotechnology includes cell culture, genetic analysis and reproductive technologies.</li><li>Agricultural biotechnology includes tissue culture, molecular breeding and modification of crop traits.</li><li>Marine biotechnology studies biological resources from aquatic environments.</li><li>Environmental biotechnology includes biological treatment of wastes and bioremediation.</li></ul>
 <p>The molecular properties of DNA and the enzymes that act upon it form the basis of the first chapter. Later chapters examine vectors, gene transfer and the applications of these methods in biological systems.</p>
 </article>`;
}

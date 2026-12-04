import {escape,icon} from './ui.mjs';
const arrow=(direction='right')=>icon('arrow',direction==='left'?'hy-arrow-back':'');
export function revisionButton(href,label,{primary=false,symbol='arrow',back=false,external=false}={}){
 return '<a class="hy-btn'+(primary?' hy-btn-primary':'')+'" href="'+escape(href)+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+'>'+ (back?arrow('left'):symbol!=='arrow'?icon(symbol):'')+'<span>'+escape(label)+'</span>'+(!back&&symbol==='arrow'?arrow():'')+'</a>';
}
export function revisionNavigation({previous,section,next,position,total,top=false}){
 const progress=total?'<div class="hy-progress"><span>Table '+position+' of '+total+'</span><progress value="'+position+'" max="'+total+'" aria-label="Position in subsection"></progress></div>':'';
 return '<nav class="hy-nav hy-nav-'+(top?'top':'bottom')+'" aria-label="'+(top?'Top':'Bottom')+' table navigation">'+progress+'<div class="hy-nav-buttons">'+(previous?revisionButton(previous.href,previous.label,{back:true}):'')+revisionButton(section.href,section.label,{symbol:'book'})+(next?revisionButton(next.href,next.label,{primary:true}):'')+'</div></nav>';
}
export function revisionTable(title,headers,rows,{detailed=false}={}){
 headers=headers.map(h=>/^exam distinction$/i.test(h)?'Related principle':h);
 return '<section class="hy-table-panel" aria-label="Revision comparison"><div class="hy-panel-heading"><div class="hy-panel-icon">'+icon('book')+'</div><div><h2>Concept comparison</h2><p>'+rows.length+' comparison rows</p></div></div><div class="hy-view-controls" hidden><span>Reading layout</span><div class="hy-view-switch" role="group" aria-label="Table reading layout"><button type="button" data-hy-view="cards" aria-pressed="false">'+icon('book')+'<span>Cards</span></button><button type="button" data-hy-view="table" aria-pressed="false">'+icon('menu')+'<span>Table</span></button></div></div><p class="hy-scroll-hint">Swipe horizontally to compare columns.</p><div class="hy-table-wrap'+(detailed?' hy-detailed':'')+'" role="region" aria-label="'+escape(title)+'" tabindex="0"><table class="hy-table"><caption>'+escape(title)+'</caption><thead><tr>'+headers.map(h=>'<th scope="col">'+escape(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr><th scope="row">'+escape(row[0])+'</th>'+row.slice(1).map((c,i)=>'<td><span class="hy-cell-label" aria-hidden="true">'+escape(headers[i+1])+'</span><span class="hy-cell-text">'+escape(c)+'</span></td>').join('')+'</tr>').join('')+'</tbody></table></div></section>';
}
export function revisionHeading(title,symbol='spark'){return '<div class="hy-panel-heading"><div class="hy-panel-icon">'+icon(symbol)+'</div><h2>'+escape(title)+'</h2></div>';}

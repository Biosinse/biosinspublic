import {escape as e} from './ui.mjs';

// Render the full native table on the server. JavaScript only filters already accessible rows.
export function studyBank(bank) {
 if(!bank?.groups?.length)return '';
 const count=bank.groups.reduce((n,g)=>n+g.rows.length,0);
 const options=bank.groups.map((g,i)=>'<option value="'+i+'">'+e(g.title)+'</option>').join('');
 const groups=bank.groups.map((g,i)=>'<section data-kg-bank-block="'+i+'" aria-labelledby="kg-bank-group-'+i+'"><h3 id="kg-bank-group-'+i+'">'+e(g.title)+' <small>('+g.rows.length+')</small></h3>'+(g.english?'<p class="kg-english" lang="en" hidden>'+e(g.english)+'</p>':'')+'<div class="ge-table"><table><thead><tr>'+bank.headers.map(h=>'<th scope="col">'+e(h)+'</th>').join('')+'</tr></thead><tbody>'+g.rows.map(row=>'<tr data-kg-bank-row><th scope="row">'+e(row[0])+'</th>'+row.slice(1,bank.headers.length).map((value,j)=>'<td>'+e(value)+(j===bank.headers.length-2&&row[bank.headers.length]?'<span class="kg-english kg-bank-en" lang="en" hidden>'+e(row[bank.headers.length])+'</span>':'')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></section>').join('');
 return '<section class="ge-study-section kg-bank" id="study-bank" data-kg-bank><h2>'+e(bank.title)+'</h2><p>'+e(bank.description)+'</p><div class="kg-bank-controls"><label>ಪದ ಅಥವಾ ಅರ್ಥ ಹುಡುಕಿ <input disabled type="search" data-kg-bank-search autocomplete="off" aria-controls="kg-bank-results"></label><label>ವರ್ಗ <select disabled data-kg-bank-filter aria-controls="kg-bank-results"><option value="all">ಎಲ್ಲ ವರ್ಗಗಳು</option>'+options+'</select></label><button disabled type="button" data-kg-bank-reset>ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ</button></div><p data-kg-bank-count role="status" aria-live="polite">'+count+' / '+count+'</p><p data-kg-bank-empty hidden>ಹೊಂದುವ ಪದಗಳು ಸಿಕ್ಕಿಲ್ಲ. ಬೇರೆ ಪದದಿಂದ ಹುಡುಕಿ.</p><div id="kg-bank-results">'+groups+'</div></section>';
}

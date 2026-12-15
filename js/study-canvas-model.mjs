// Private annotation records: no network calls, account identifiers or HTML.
export const VERSION=1;
export const COLORS=['#202124','#2168bb','#bd3434','#19845e','#d19b00','#8155b5'];
export const TOOLS=['pen','marker','arrow','rectangle','ellipse'];
export const kinds=['note','highlight','underline','ink'];
export function fingerprint(text){let h=2166136261;for(const c of String(text)){h^=c.codePointAt(0);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
export function validPath(p){return typeof p==='string'&&p.length<=500&&/^\/(?:[a-z0-9_.~%-]+\/)*$/i.test(p)&&!p.includes('..')&&!p.includes('//');}
export function cleanRecord(r){
 if(!r||typeof r!=='object'||!validPath(r.path)||typeof r.id!=='string'||!(/^[a-z0-9-]{1,100}$/i.test(r.id))||!kinds.includes(r.kind)||!Number.isFinite(r.updated))return null;
 const out={id:r.id,path:r.path,kind:r.kind,title:String(r.title??'Study page').slice(0,200),updated:r.updated,anchor:typeof r.anchor==='string'?r.anchor.slice(0,250):'',color:COLORS.includes(r.color)?r.color:COLORS[0]};
 if(r.kind==='note'){if(typeof r.text!=='string'||!r.text.trim()||r.text.length>12000)return null;out.text=r.text;out.quote=String(r.quote??'').slice(0,500);}
 if(r.kind==='highlight'||r.kind==='underline'){if(!out.anchor||!Number.isInteger(r.start)||!Number.isInteger(r.end)||r.start<0||r.end<=r.start||r.end>200000||typeof r.quote!=='string'||r.quote.length!==r.end-r.start)return null;out.start=r.start;out.end=r.end;out.quote=r.quote;}
 if(r.kind==='ink'){if(!out.anchor||!TOOLS.includes(r.tool)||!Array.isArray(r.points)||r.points.length<1||r.points.length>5000||!Number.isFinite(r.ratio)||r.ratio<=0||!Number.isFinite(r.width)||r.width<1||r.width>30)return null;out.tool=r.tool;out.ratio=r.ratio;out.width=r.width;out.points=[];for(const p of r.points){if(!Array.isArray(p)||p.length!==3||!p.every(Number.isFinite)||p.some(v=>v<0||v>1))return null;out.points.push(p.slice());}}
 return out;
}
export function parseBackup(data){if(data?.format!=='biosins-study-canvas'||data.version!==VERSION||!Array.isArray(data.records)||data.records.length>20000)throw Error('Invalid or unsupported Study Canvas backup.');const records=data.records.map(cleanRecord);if(records.some(r=>!r))throw Error('Backup contains invalid annotations. Nothing was imported.');return records;}
export function mergeRecords(existing,incoming){const map=new Map(existing.map(r=>[r.id,r]));for(const r of incoming){if(!map.has(r.id)||map.get(r.id).updated<r.updated)map.set(r.id,r);}return [...map.values()];}
export function nearestStroke(points,x,y,w,h){let d=Infinity;for(let i=0;i<points.length;i++){const a=points[i],b=points[Math.min(i+1,points.length-1)],ax=a[0]*w,ay=a[1]*h,dx=(b[0]-a[0])*w,dy=(b[1]-a[1])*h;const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));d=Math.min(d,Math.hypot(x-ax-t*dx,y-ay-t*dy));}return d;}

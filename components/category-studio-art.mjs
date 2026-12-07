// Original miniature scenes for category pages; no people, external assets or scientific claims.
import {existsSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {homeExamDesk} from './home-studio-art.mjs';
const scene=(kind,objects)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 210" aria-hidden="true" focusable="false"><defs><linearGradient id="scene-'+kind+'-metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6f3db"/><stop offset=".5" stop-color="#a8bea6"/><stop offset="1" stop-color="#54785f"/></linearGradient><linearGradient id="scene-'+kind+'-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f0d89a"/><stop offset="1" stop-color="#a28147"/></linearGradient></defs><ellipse cx="166" cy="185" rx="119" ry="12" fill="#203d2e" opacity=".16"/>'+objects.replaceAll('METAL','url(#scene-'+kind+'-metal)').replaceAll('GOLD','url(#scene-'+kind+'-gold)')+'</svg>';
const cap='<g stroke-linejoin="round"><path d="M50 95 160 52 275 95 160 139Z" fill="#2a5640" stroke="#214632" stroke-width="2"/><path d="M50 95v9l110 43 115-43v-9l-115 44z" fill="#183c2e"/><path d="M94 120v37q66 37 134 0v-37l-68 27z" fill="#406d51" stroke="#2e5741"/><path d="M161 92 247 108v47" fill="none" stroke="#d6b96e" stroke-width="3"/><path d="M241 153h12v24h-12z" fill="GOLD"/><ellipse cx="160" cy="92" rx="10" ry="5" fill="GOLD"/></g>';
const plant='<g fill="#789c76" stroke="#486d4d" stroke-width="1.3"><path d="M154 145Q132 76 160 27" fill="none" stroke-width="4"/><path d="M151 111Q102 111 83 72q45-10 68 39z"/><path d="M148 83Q174 36 220 48q-14 39-72 35z"/><path d="M156 47Q131 9 156 4q29 21 0 43z"/><path d="M153 123q34-43 71-21-22 33-71 21z"/><path d="m112 138 15 44q32 13 64 0l15-44z" fill="#bca374" stroke="#927749"/><ellipse cx="159" cy="138" rx="47" ry="12" fill="#78694a" stroke="#aa936b"/><path d="M154 145q-5-34-6-62" fill="none" stroke="#a8bc8f" stroke-width="2"/></g>';
const certificate='<g transform="rotate(-8 164 105)" stroke-linejoin="round"><rect x="67" y="26" width="185" height="142" rx="5" fill="#d6c8a7" transform="translate(4 6)"/><rect x="63" y="22" width="185" height="142" rx="5" fill="#fff9e5" stroke="#c2b38b"/><rect x="75" y="34" width="161" height="118" fill="none" stroke="#b5a36d"/><path d="M107 57h95m-78 9h63M94 84h123M101 93h109m-103 10h98" stroke="#8a9b83" stroke-width="3" stroke-linecap="round"/><path d="M96 133q23-18 43-3" fill="none" stroke="#637a64" stroke-width="2"/><path d="M190 136l-6 43 16-10 12 10 6-43z" fill="#557d58"/><circle cx="204" cy="132" r="22" fill="GOLD" stroke="#95773f"/><circle cx="204" cy="132" r="15" fill="none" stroke="#f5e1a7"/><path d="m198 132 4 5 9-11" stroke="#5e754d" stroke-width="3" fill="none"/></g>';
const lab='<g stroke="#5d8a71" stroke-width="2"><path d="M121 24h35v10h-6v58l48 69q8 18-12 19H91q-17 0-9-19l45-69V34h-6z" fill="METAL" fill-opacity=".45"/><path d="M109 119q33 10 64 0l26 43q4 12-10 14H92q-10-1-5-14z" fill="#709f86" fill-opacity=".8"/><path d="M133 41v53l-42 67" fill="none" stroke="#e6f2dc" stroke-width="4"/><path d="M148 48h8m-8 13h8m-8 13h8m-6 13h11m-6 15h14" stroke="#e5eed5"/><circle cx="125" cy="152" r="5" fill="#c5d7ad" stroke="none"/><circle cx="158" cy="144" r="4" fill="#c5d7ad" stroke="none"/></g><g stroke="#6b8972" stroke-width="2"><rect x="211" y="39" width="38" height="132" rx="17" fill="#e7eee1" fill-opacity=".7"/><path d="M213 110h34v43q-17 27-34 0z" fill="#c7ad6d" opacity=".9"/><rect x="207" y="35" width="46" height="12" rx="4" fill="GOLD"/><path d="M218 55v93" stroke="#f7f9ef" stroke-width="3"/></g>';
const board='<g><path d="M90 165l-16 24m154-24 17 24" stroke="#967746" stroke-width="8" stroke-linecap="round"/><rect x="37" y="23" width="246" height="146" rx="6" fill="#9f8050"/><rect x="44" y="30" width="232" height="132" rx="3" fill="#244b38"/><path d="M60 45h200v99H60z" stroke="#688a67" stroke-width="1"/><g fill="none" stroke="#d7dfbc" stroke-width="2.5" stroke-linecap="round"><path d="M75 61h93m-93 12h67m-67 20h45m-45 12h61"/><path d="M194 111V65m0 46h55m-48-11 15-16 13 5 17-22"/><circle cx="245" cy="67" r="3" fill="#d7dfbc"/></g><rect x="46" y="162" width="228" height="10" rx="2" fill="GOLD"/><rect x="105" y="157" width="33" height="6" rx="2" fill="#f2eed8"/></g>';
const seed='<g transform="translate(-34 8) scale(.84)">'+plant+'</g><g transform="translate(130 8) scale(.85)">'+lab+'</g>';
const fernFile=new URL('../assets/biosins-explore-fern.png',import.meta.url);
const fernApproved=existsSync(fernFile)&&createHash('sha256').update(readFileSync(fernFile)).digest('hex')==='a6744e48061b33d7d537ece69e9e15866a4743960adbd4754abf69c768e27cca';
const design=(kind)=>({academics:()=>'<img class="studio-academics-artwork" src="https://media.biosins.com/media/v1/6355594f3a590c679d00f46dac18e256b548327e84c17173c17a2b7195fc2854/assets/biosins-academics-brain.png" alt="" width="548" height="421" decoding="async">',competitive:()=>'<img class="studio-competitive-artwork" src="https://media.biosins.com/media/v1/341be24850b85a4d38e62180d3a2ab032173dc164362af88d5f277c4ce99173c/assets/biosins-competitive-stopwatch.webp" alt="" width="1254" height="1254" decoding="async">',explore:()=>fernApproved?'<img class="studio-explore-artwork" src="/assets/biosins-explore-fern.png" alt="" width="1254" height="1254" decoding="async">':scene('explore',plant),ug:()=>'<img class="studio-ug-artwork" src="https://media.biosins.com/media/v1/e34e4d59af9750012b955e5a43883a79af3915eccdc36843cdfe92b90af4bd10/assets/biosins-undergraduate-entrance.png" alt="" width="1254" height="1254" decoding="async">',pg:()=> '<img class="studio-pg-artwork" src="https://media.biosins.com/media/v1/f153da2494fe184cd99d9b55337b4c63c316c474ea4803bc282c6717821f30ff/assets/biosins-postgraduate-entrance.webp" alt="" width="1224" height="940" decoding="async">',research:()=> '<img class="studio-research-artwork" src="https://media.biosins.com/media/v1/4128225c42d10de56848c9900e0840c917d92be5b0a9a489515c0cfae014394d/assets/biosins-research-phd.webp" alt="" width="1241" height="791" decoding="async">',teaching:()=>'<img class="studio-teaching-artwork" src="https://media.biosins.com/media/v1/6302f2e7b5c8a4fb172b2ff25f9a221c0814e1f878b624c57efa5550d2723a24/assets/biosins-teaching-artwork.webp" alt="" width="1254" height="1254" decoding="async">',applied:()=>'<img class="studio-applied-artwork" src="https://media.biosins.com/media/v1/e7aa4f3cef5e82b6f0a74fd2fb20d6be108f5df2551ea31b138c5bfaa674e4d5/assets/biosins-applied-artwork.webp" alt="" width="1254" height="1254" decoding="async">',recruitment:()=>'<img class="studio-recruitment-artwork" src="https://media.biosins.com/media/v1/3dcdf491d61cd9d2dc35b4ff19cfab5073dbab7c4699bc20b6fe642e7925b74b/assets/biosins-recruitment-artwork.webp" alt="" width="1254" height="1254" decoding="async">','entrance':()=> '<img class="studio-entrance-artwork" src="/assets/biosins-entrance-artwork.webp" alt="" width="1536" height="1024" decoding="async">','eligibility':()=> '<img class="studio-eligibility-artwork" src="/assets/biosins-eligibility-artwork.webp" alt="" width="1961" height="802" decoding="async">','general-studies':()=> '<img class="studio-general-studies-artwork" src="/assets/biosins-general-studies.webp" alt="" width="1312" height="1199" decoding="async">','previous-papers':()=> '<img class="studio-previous-papers-artwork" src="/assets/biosins-previous-papers-artwork.webp" alt="" width="1465" height="1073" decoding="async">'}[kind]);
const recruitmentStudioAssets={
 "/exams/general/central/ssc/": [
  "ssc",
  465,
  404
 ],
 "/exams/general/state/": [
  "state",
  484,
  418
 ],
 "/exams/general/central/banking/": [
  "banking-insurance",
  449,
  395
 ],
 "/exams/general/central/railways/": [
  "railways",
  468,
  366
 ],
 "/exams/general/central/upsc/": [
  "upsc-prelims",
  512,
  361
 ],
 "/exams/general/central/government-organisations/": [
  "central-recruitment",
  438,
  430
 ]
};
const academicLevelAssets=new Set(["life-and-nature","foundation","school","senior-secondary","undergraduate","postgraduate","advanced"]);
export function categoryStudioScene(href){
 const academic=href.match(/^\/academics\/([^/]+)\/$/)?.[1];
 if(academicLevelAssets.has(academic))return {kind:'academic-'+academic,svg:'<img class="studio-academic-level-artwork" src="/assets/biosins-academic-'+academic+'.webp" alt="" width="1000" height="1000" decoding="async">'};

 const asset=recruitmentStudioAssets[href];
 if(asset){const [kind,width,height]=asset;return {kind:'recruitment-'+kind,svg:'<img class="studio-recruitment-group-artwork" src="/assets/biosins-recruitment-'+kind+'.webp" alt="" width="'+width+'" height="'+height+'" decoding="async">'};}
 const kind=/\/previous-year-papers\/$/.test(href)?'previous-papers':({'/academics/':'academics','/exams/':'competitive','/explore/':'explore','/exams/general/study/':'general-studies','/exams/general/practice/previous-year-papers/':'previous-papers'})[href]||href.match(/^\/exams\/(?:category|general)\/(ug|pg|research|teaching|applied|recruitment|entrance|eligibility)\/$/)?.[1];
 const render=design(kind);return render?{kind,svg:render()}:null;
}

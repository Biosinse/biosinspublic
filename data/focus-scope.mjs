// Reversible public scope, 2026-12-08. Archived source is not deleted.
const roots=['/academics/','/','/biology/','/exams/','/exams/category/research/','/exams/csir-net-part-a/','/exams/static-gk/','/exams/english-practice/','/library/','/search/','/updates/','/contribute/','/privacy/','/about/','/support/','/terms/','/accessibility/','/404/','/saved/','/subjects/','/exams/general/','/exams/general/central/','/exams/general/recruitment/'];
const prefixes=['/academics/undergraduate/','/explore/','/exams/csir-net/','/exams/general/central/ssc/','/exams/general/state/','/exams/general/study/','/exams/general/subjects/','/exams/general/practice/','/subjects/general-kannada/','/subjects/state-gk/'];
const excluded=['/exams/general/subjects/specialised-subjects/','/exams/general/practice/previous-year-papers/'];
export function isFocusRoute(path){return !excluded.some(p=>path.startsWith(p))&&(roots.includes(path)||prefixes.some(p=>path.startsWith(p)));}
export const focusBiologyExam=e=>e.slug==='csir-net';
export const focusRecruitmentGroup=g=>g.slug==='central/ssc'||g.slug==='state';
export const focusRecruitmentExam=e=>e.route==='central/ssc'||e.route?.startsWith('state/');

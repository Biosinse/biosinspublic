export const ref=(chapter,label)=>['OpenStax Biology 2e: '+label,'https://openstax.org/books/biology-2e/pages/'+chapter];
export const table=(title,rows,takeaway,slug,caption,...reading)=>[{title,headers:['Concept or evidence','What it tells you','Exam distinction'],rows,takeaway,originalFigure:{src:'/assets/csir/unit09/original/'+slug+'-biosins.webp',caption,width:1800,height:1040},reading}];

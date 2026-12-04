/* Runs synchronously before styles to preserve appearance across full document navigation. */
(function(){
 const key='biosins.reading.v1',themeKey='biosins.theme.v2',cookieKey='biosins_theme_v2',valid=v=>v==='light'||v==='dark'||v==='system';
 function cookie(){try{const m=document.cookie.match(/(?:^|;\s*)biosins_theme_v2=(light|dark|system)(?:;|$)/);return m?m[1]:null;}catch{return null;}}
 function saved(){let mode=null;try{mode=localStorage.getItem(themeKey);}catch{}if(valid(mode))return mode;mode=cookie();if(valid(mode))return mode;try{const old=JSON.parse(localStorage.getItem(key)||'null');if(valid(old?.theme))return old.theme;if(typeof old?.dark==='boolean')return old.dark?'dark':'light';}catch{}return 'light';}
 function persist(mode){if(!valid(mode))return;try{localStorage.setItem(themeKey,mode);}catch{}try{const domain=/(^|\.)biosins\.com$/i.test(location.hostname)?'; Domain=biosins.com':'';document.cookie=cookieKey+'='+mode+'; Path=/; Max-Age=31536000; SameSite=Lax'+domain+(location.protocol==='https:'?'; Secure':'');}catch{}}
 function apply(mode){if(!valid(mode))mode=saved();const dark=mode==='dark'||(mode==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);const root=document.documentElement;root.dataset.readingTheme=mode;root.dataset.readingDark=String(dark);root.style.colorScheme=dark?'dark':'light';document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#14231d':'#faf9f5');return mode;}
 window.BioSinsTheme={read:saved,write:persist,apply};apply(saved());
})();

// Isi link Bitly dokumen pendukung setelah diterima dari pelanggan.
const BITLY_DOCUMENTS_URL = 'https://bit.ly/4AxyFJW';
const doc = document.getElementById('doc-link');
if (/^https:\/\/bit\.ly\/[\w-]+$/i.test(BITLY_DOCUMENTS_URL)) {
  doc.href=BITLY_DOCUMENTS_URL; doc.target='_blank';doc.rel='noopener noreferrer';
  doc.removeAttribute('aria-disabled');doc.removeAttribute('tabindex');
  document.querySelector('.doc-note').hidden=true;
}
const langID=document.getElementById('id-btn'),langEN=document.getElementById('en-btn');
function store(k,v){try{localStorage.setItem(k,v)}catch{}}
function read(k){try{return localStorage.getItem(k)}catch{return null}}
let lang=read('faizalLang')==='en'?'en':'id';
function switchLang(next){lang=next;document.documentElement.lang=next;document.querySelectorAll('[data-id][data-en]').forEach(el=>el.textContent=el.dataset[next]);langID.classList.toggle('active',next==='id');langEN.classList.toggle('active',next==='en');langID.setAttribute('aria-pressed',next==='id');langEN.setAttribute('aria-pressed',next==='en');store('faizalLang',next)}
langID.addEventListener('click',()=>switchLang('id'));langEN.addEventListener('click',()=>switchLang('en'));switchLang(lang);
const theme=document.getElementById('theme-btn'),moon=theme.innerHTML,sun='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9 7 7m10 10 2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>';
function setTheme(dark){document.body.classList.toggle('dark',dark);theme.setAttribute('aria-pressed',String(dark));theme.setAttribute('aria-label',dark?'Light mode':'Dark mode');theme.innerHTML=dark?sun:moon;store('faizalDark',dark?'1':'0')}
theme.addEventListener('click',()=>setTheme(!document.body.classList.contains('dark')));setTheme(read('faizalDark')==='1');
const menu=document.getElementById('mobile-menu'),links=document.getElementById('nav-links');
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
const navLinks=[...links.querySelectorAll('a')];navLinks.forEach(a=>a.addEventListener('click',()=>{closeMenu();navLinks.forEach(x=>x.classList.toggle('active',x===a))}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});window.addEventListener('resize',()=>{if(window.innerWidth>850)closeMenu()});
const back=document.getElementById('back-top');back.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
function updateScroll(){back.classList.toggle('show',scrollY>400);let current='beranda';for(const a of navLinks){const sec=document.querySelector(a.getAttribute('href'));if(sec&&sec.getBoundingClientRect().top<=130)current=sec.id}navLinks.forEach(a=>{const on=a.getAttribute('href')==='#'+current;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();

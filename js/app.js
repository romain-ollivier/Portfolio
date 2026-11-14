/* Application interactions: intro, navigation, translation, radar, case studies. */
(() => {
'use strict';
const T = window.PortfolioLocales;
if (!T?.en || !T?.fr) throw new Error('Translations not loaded');
let lang='en';try{lang=localStorage.getItem('ro-lang')||'en'}catch(e){}if(!T[lang])lang='en';
let introTimer=null, zoomTimer=null, revealTimer=null, done=false;const intro=document.getElementById('intro');
function translate(){document.documentElement.lang=lang;const t=T[lang];document.querySelectorAll('[data-t]').forEach(el=>{const k=el.dataset.t;if(t[k]!==undefined)el.textContent=t[k]});document.querySelectorAll('[data-t-html]').forEach(el=>{const k=el.dataset.tHtml;if(t[k]!==undefined)el.innerHTML=t[k]});document.getElementById('lang').innerHTML=lang==='en'?'<strong>EN</strong> / FR':'EN / <strong>FR</strong>';updateSystem();}
function showPage(p,scroll=true){if(!['home','journey','about'].includes(p))p='home';document.querySelectorAll('.view').forEach(el=>el.classList.toggle('active',el.id==='view-'+p));document.querySelectorAll('[data-page-link]').forEach(el=>el.classList.toggle('active',el.dataset.pageLink===p));if(scroll)window.scrollTo({top:0,behavior:'instant'});if(location.hash!=='#'+p)history.replaceState(null,'','#'+p)}
function enterIntro(){
  if(done)return;
  done=true;clearTimeout(introTimer);
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frame=document.getElementById('monitorWrap');
  const screen=frame.querySelector('.screen');
  const f=frame.getBoundingClientRect();
  const s=screen.getBoundingClientRect();
  const centerX=f.left+f.width/2,centerY=f.top+f.height/2;
  // Move the exact center of the photographed screen to the viewport center.
  const zoom=Math.max((innerWidth+40)/s.width,(innerHeight+40)/s.height)*1.04;
  frame.style.setProperty('--zoom-scale',zoom.toFixed(4));
  frame.style.setProperty('--zoom-x',((innerWidth/2-centerX)-zoom*(s.left+s.width/2-centerX)).toFixed(2)+'px');
  frame.style.setProperty('--zoom-y',((innerHeight/2-centerY)-zoom*(s.top+s.height/2-centerY)).toFixed(2)+'px');
  if(reduced){document.body.classList.add('entered');intro.classList.add('top-out');intro.setAttribute('aria-hidden','true');return}
  requestAnimationFrame(()=>requestAnimationFrame(()=>intro.classList.add('zooming')));
  // Allow the complete camera movement before fading out the intro.
  revealTimer=setTimeout(()=>document.body.classList.add('entered'),1170);
  zoomTimer=setTimeout(()=>{intro.classList.add('top-out');intro.setAttribute('aria-hidden','true')},1590);
}
function restartIntro(){
  intro.classList.add('resetting');
  clearTimeout(introTimer);clearTimeout(zoomTimer);clearTimeout(revealTimer);
  done=false;document.body.classList.remove('entered');intro.classList.remove('top-out','zooming');intro.removeAttribute('aria-hidden');
  document.getElementById('monitorWrap').style.removeProperty('--zoom-scale');
  document.getElementById('monitorWrap').style.removeProperty('--zoom-x');
  document.getElementById('monitorWrap').style.removeProperty('--zoom-y');
  setTimeout(()=>intro.classList.remove('resetting'),80);
  introTimer=setTimeout(enterIntro,4800);
}
document.getElementById('enter').addEventListener('click',enterIntro);document.getElementById('replay').addEventListener('click',restartIntro);
document.getElementById('lang').addEventListener('click',()=>{lang=lang==='en'?'fr':'en';try{localStorage.setItem('ro-lang',lang)}catch(e){}translate()});
document.querySelectorAll('[data-page-link]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();showPage(el.dataset.pageLink)}));
window.addEventListener('hashchange',()=>showPage(location.hash.slice(1)||'home'));
document.querySelectorAll('.chapter-toggle').forEach(btn=>btn.addEventListener('click',()=>{const chapter=btn.closest('.chapter'),isOpen=chapter.classList.contains('open');document.querySelectorAll('.chapter').forEach(c=>{c.classList.remove('open');c.querySelector('.chapter-toggle').setAttribute('aria-expanded','false')});if(!isOpen){chapter.classList.add('open');btn.setAttribute('aria-expanded','true')}}));

/* V13: quick access to professional experience (chapter 3) */
document.getElementById('jumpProfessional').addEventListener('click',event=>{
  event.preventDefault();
  showPage('journey',false);
  const chapter=document.getElementById('professional-experience');
  // Disable accordion transitions for this jump, so closing chapter 1
  // cannot move chapter 3 after the scroll has already started.
  const list=chapter.closest('.chapter-list');
  list.classList.add('instant-jump');
  document.querySelectorAll('.chapter').forEach(c=>{
    const open=c===chapter;
    c.classList.toggle('open',open);
    const btn=c.querySelector('.chapter-toggle');
    if(btn)btn.setAttribute('aria-expanded',String(open));
  });
  requestAnimationFrame(()=>{
    chapter.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
    requestAnimationFrame(()=>list.classList.remove('instant-jump'));
  });
});

const systemKeys={production:['systemSupportTitle','systemSupportDesc'],data:['systemDataTitle','systemDataDesc'],cloud:['systemCloudTitle','systemCloudDesc'],consulting:['systemConsultingTitle','systemConsultingDesc']};
let chosenSystem='production';
function updateSystem(){
  const keys=systemKeys[chosenSystem];
  document.getElementById('systemDetailTitle').textContent=T[lang][keys[0]];
  document.getElementById('systemDetailText').textContent=T[lang][keys[1]];
  document.querySelectorAll('.system-node').forEach(n=>{
    const selected=n.dataset.system===chosenSystem;
    n.classList.toggle('selected',selected);
    n.setAttribute('aria-pressed',String(selected));
  });
}
document.querySelectorAll('.system-node').forEach(btn=>btn.addEventListener('click',()=>{chosenSystem=btn.dataset.system;updateSystem()}));

// The entire visible experience card is clickable; summary remains keyboard-accessible.
document.querySelectorAll('.exp-card').forEach(card=>card.addEventListener('click',event=>{
 if(event.target.closest('.exp-case,a,button') || String(window.getSelection?.()||'').trim())return;
 const details=card.querySelector('.exp-case');if(details)details.open=!details.open;
}));

translate();showPage(location.hash.slice(1)||'home',false);const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;introTimer=setTimeout(enterIntro,reduced?500:4800);
})();


/* French Online visual v2 — decorative enhancement only; no data/logic changes */
(function(){
 const MAP={files:'lessons',videos:'videos',quizzes:'quizzes',assignments:'homework',links:'links',contact:'booking',games:'games',vocab:'vocabulary',grammar:'grammar',podcast:'podcast',delf:'delf',placement:'placement',dictee:'dictee',booking:'booking',live:'videos',lvl:'placement',live:'videos',placement:'placement',delf:'delf',podcast:'podcast',booking:'booking'};
 const WORDS=[['بودكاست','podcast'],['Podcast','podcast'],['DELF','delf'],['إملاء','dictee'],['Dictée','dictee'],['تحديد المستوى','placement'],['حجز','booking'],['Booking','booking'],['مفردات','vocabulary'],['قواعد','grammar'],['ألعاب','games'],['روابط','links'],['واجبات','homework'],['اختبارات','quizzes'],['فيديوهات','videos'],['دروس','lessons']];
 const icon=(key,cls='')=>{const img=document.createElement('img');img.className='sec-ico '+cls;img.src='assets/sections/icons/icon-'+key+'.svg';img.alt='';img.setAttribute('aria-hidden','true');img.loading='lazy';img.decoding='async';img.width=256;img.height=256;return img};
 function decorateButtons(root){root.querySelectorAll('#nav button[data-id],#bnav button[data-id],.moregrid button[data-id]').forEach(b=>{const key=MAP[b.dataset.id];if(!key||b.dataset.foVisual)return;b.dataset.foVisual='1';const svg=b.querySelector('svg');if(svg)svg.replaceWith(icon(key));else b.prepend(icon(key));});}
 function decorateTiles(root){root.querySelectorAll('.tile[data-id]').forEach(t=>{const key=MAP[t.dataset.id],box=t.querySelector('.ib');if(!key||!box||t.dataset.foVisual)return;t.dataset.foVisual='1';box.replaceChildren(icon(key));});}
 function keyFromText(t){const hit=WORDS.find(([w])=>t.includes(w));return hit&&hit[1]}
 function decorateHeadings(root){root.querySelectorAll('h2.st').forEach(h=>{if(h.dataset.foVisual)return;const key=keyFromText(h.textContent||'');if(!key)return;h.dataset.foVisual='1';const span=h.querySelector('span')||h;const svg=span.querySelector('svg');if(svg)svg.replaceWith(icon(key));else span.prepend(icon(key));});}
 function decorateEmpty(root){root.querySelectorAll('.empty').forEach(e=>{if(e.dataset.foVisual)return;const key=keyFromText(e.textContent||'');const box=e.querySelector('.eic');if(!key||!box)return;e.dataset.foVisual='1';box.replaceChildren(icon(key));});}
 function banner(){const view=document.getElementById('view');if(!view||view.querySelector(':scope > .sec-banner')||view.querySelector(':scope > .fo-hero'))return;const active=document.querySelector('#nav button.on[data-id],#bnav button.on[data-id]');const id=active&&active.dataset.id;if(!id||id==='home')return;const key=MAP[id];if(!key)return;const d=document.createElement('div');d.className='sec-banner';d.setAttribute('aria-hidden','true');const img=document.createElement('img');img.src='assets/sections/headers/header-'+key+'.svg';img.alt='';img.loading='lazy';img.decoding='async';img.width=960;img.height=540;d.appendChild(img);view.prepend(d);}

 function decorateLoading(root){root.querySelectorAll('.loading').forEach(el=>{if(el.dataset.foSkel)return;el.dataset.foSkel='1';const d=document.createElement('div');d.className='fo-skel';d.setAttribute('aria-hidden','true');d.innerHTML='<span></span><span></span><span></span>';el.appendChild(d);});}
 function sectionBar(){
  const view=document.getElementById('view');if(!view)return;
  const header=document.querySelector('header');
  if(header)document.documentElement.style.setProperty('--fo-header-h',header.offsetHeight+'px');
  let bar=document.querySelector('.fo-secbar');
  if(!bar){bar=document.createElement('div');bar.className='fo-secbar fo-secbar-hidden';bar.setAttribute('aria-hidden','true');view.parentNode.insertBefore(bar,view);}
  const active=document.querySelector('#nav button.on[data-id],#bnav button.on[data-id]');
  const id=active&&active.dataset.id;
  if(!id||id==='home'){bar.classList.add('fo-secbar-hidden');return;}
  const name=(active.textContent||'').trim().replace(/\s+/g,' ');
  const key=MAP[id]||keyFromText(name);
  const sig=id+'|'+name;
  if(bar.dataset.foSig!==sig){bar.dataset.foSig=sig;bar.replaceChildren();if(key)bar.appendChild(icon(key));const span=document.createElement('span');span.className='fo-secbar-name';span.textContent=name;bar.appendChild(span);}
  bar.classList.remove('fo-secbar-hidden');
 }
 function run(){decorateButtons(document);decorateTiles(document);decorateHeadings(document);decorateEmpty(document);decorateLoading(document);banner();sectionBar();}
 let queued=false;const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;run();});};
 new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
 window.addEventListener('resize',schedule,{passive:true});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

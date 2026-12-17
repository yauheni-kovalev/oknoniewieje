window.oknoFx=function(){
 if(window.__oknoFx)return;window.__oknoFx=1;
 var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 var g=document.querySelector('.pgal'),w=g&&g.closest('.pgwrap');
 var pv=document.querySelector('.pgprev');if(g&&pv&&!pv.__b){pv.__b=1;pv.addEventListener('click',function(){var c=g.querySelector('.pstep');g.scrollBy({left:-(c?c.offsetWidth+18:300),behavior:'smooth'});});}
 document.querySelectorAll('.howtog').forEach(function(t){if(t.__b)return;t.__b=1;t.addEventListener('click',function(){var p=t.closest('.howp');var o=!p.classList.contains('open');p.classList.toggle('open',o);t.setAttribute('aria-expanded',o);});});
 var fl=document.querySelector('.mfloat'),sp=document.querySelector('.mspacer'),hh=document.querySelector('.hhead');
 if(fl&&sp&&hh){var fit=function(){if(getComputedStyle(fl).display==='none'){sp.style.height='0px';return;}var last=[].slice.call(hh.querySelectorAll('.hlead,.hpts')).filter(function(e){return e.offsetParent!==null;}).pop();if(!last)return;var best=0,bd=1e9;for(var m=0;m<=240;m+=6){sp.style.height=m+'px';var d=Math.abs(last.getBoundingClientRect().bottom-fl.getBoundingClientRect().bottom);if(d<bd-1){bd=d;best=m;}}sp.style.height=best+'px';};
 if(fl.complete)fit();else fl.addEventListener('load',fit);var lw=window.innerWidth;window.addEventListener('resize',function(){if(window.innerWidth!==lw){lw=window.innerWidth;fit();}});window.addEventListener('orientationchange',function(){setTimeout(fit,300);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);setTimeout(fit,400);setTimeout(fit,1200);}
 if(g&&w){var u=function(){var over=g.scrollWidth-g.clientWidth>8;var end=over&&g.scrollLeft+g.clientWidth>=g.scrollWidth-8;w.classList.toggle('end',end);w.classList.toggle('moved',g.scrollLeft>8);};g.addEventListener('scroll',u,{passive:true});var lw2=window.innerWidth;window.addEventListener('resize',function(){if(window.innerWidth!==lw2){lw2=window.innerWidth;u();}});setTimeout(u,300);setTimeout(u,1500);u();}
 var rl=document.querySelector('.rlist'),rw=rl&&rl.closest('.rwrap');
 var rpv=document.querySelector('.rprev'),rnx=document.querySelector('.rnext');
 if(rl&&rw){
  var stepR=function(){var c=rl.querySelector('.rcard');return c?c.offsetWidth+18:320;};
  if(rpv&&!rpv.__b){rpv.__b=1;rpv.addEventListener('click',function(){rl.scrollBy({left:-stepR(),behavior:'smooth'});});}
  if(rnx&&!rnx.__b){rnx.__b=1;rnx.addEventListener('click',function(){rl.scrollBy({left:stepR(),behavior:'smooth'});});}
  var ur=function(){var over=rl.scrollWidth-rl.clientWidth>8;var end=over&&rl.scrollLeft+rl.clientWidth>=rl.scrollWidth-8;rw.classList.toggle('end',end);rw.classList.toggle('moved',rl.scrollLeft>8);};
  rl.addEventListener('scroll',ur,{passive:true});var lw3=window.innerWidth;window.addEventListener('resize',function(){if(window.innerWidth!==lw3){lw3=window.innerWidth;ur();}});setTimeout(ur,300);setTimeout(ur,1500);ur();
 }
};
(function(){
var data=[
      { label: 'Ciągnie zimnem po nogach', cause: 'Zimne powietrze wchodzi dołem skrzydła przez zużytą uszczelkę', fix: 'Wymieniamy uszczelkę i ustawiamy docisk na całym obwodzie', price: 'uszczelka od 29 zł za metr' },
      { label: 'Czuć chłód przy łóżku lub biurku', cause: 'Nieszczelny styk skrzydła z ramą', fix: 'Sprawdzamy uszczelki testem kartki i wymieniamy zużyte', price: 'uszczelka od 29 zł za metr' },
      { label: 'Firanka rusza się przy zamkniętym oknie', cause: 'Szczelina przy ramie, przez którą wieje', fix: 'Zakładamy nową uszczelkę i zwiększamy docisk skrzydła', price: 'uszczelka od 29 zł za metr' },
      { label: 'Uszczelka jest twarda lub popękana', cause: 'Uszczelka straciła sprężystość', fix: 'Zakładamy nową uszczelkę, dobraną do profilu okna', price: 'od 29 zł za metr' },
      { label: 'Słychać ulicę bardziej niż kiedyś', cause: 'Uszczelka nie przylega już do ramy na całej długości', fix: 'Wymieniamy uszczelkę i poprawiamy docisk', price: 'uszczelka od 29 zł za metr' },
      { label: 'Okno ciężko się zamyka lub ociera', cause: 'Rozregulowane skrzydło lub suche okucia', fix: 'Regulujemy skrzydło, czyścimy i smarujemy okucia', price: 'od 59 zł za skrzydło' }
    ];
var st={view:'before',sym:-1,modal:false,promo:false,promoDone:false,menu:false,dock:false};
function show(k,v){document.querySelectorAll('[data-if="'+k+'"]').forEach(function(e){e.hidden=!v;});}
function render(){
 show('before',st.view==='before');show('after',st.view==='after');
 document.querySelectorAll('[data-seg]').forEach(function(b){b.classList.toggle('on',b.dataset.seg===st.view);b.setAttribute('aria-pressed',b.dataset.seg===st.view);});
 show('menu',st.menu);show('menuClosed',!st.menu);
 var bg=document.getElementById('burg');if(bg)bg.setAttribute('aria-expanded',st.menu?'true':'false');
 show('modal',st.modal);show('promo',st.promo);show('promoBlur',st.promo&&!st.dock);
 document.querySelectorAll('.promo').forEach(function(p){p.classList.toggle('dock',!!st.dock);});
 show('hasRes',st.sym>=0);show('noRes',st.sym<0);
 var r=data[st.sym]||data[0];document.querySelectorAll('[data-res]').forEach(function(e){e.textContent=r[e.dataset.res];});
 document.querySelectorAll('.chips .chip').forEach(function(c,i){c.classList.toggle('on',i===st.sym);c.setAttribute('aria-pressed',i===st.sym);});
}
function set(p){for(var k in p)st[k]=p[k];render();}
var chips=document.querySelector('.chips');
if(chips)data.forEach(function(d,i){var b=document.createElement('button');b.type='button';b.className='chip';
 var q=document.createElement('span');q.className='ql';q.setAttribute('aria-hidden','true');q.textContent='ABCDEF'.charAt(i);var t=document.createElement('span');t.textContent=d.label;b.appendChild(q);b.appendChild(t);
 b.addEventListener('click',function(){var open=st.sym!==i;set({sym:open?i:-1});if(!open)return;var r=document.querySelector('.res');if(r){[r].concat([].slice.call(r.querySelectorAll('.qpick,.resg>div,.qcta'))).forEach(function(x){x.style.animation='none';x.offsetHeight;x.style.animation='';});setTimeout(function(){var hd=document.querySelector('.hdr');var off=(hd?hd.offsetHeight:0)+16;var bx=r.getBoundingClientRect();var bg=innerHeight-(innerWidth<=700?84:20);if(bx.top<off||bx.bottom>bg){var y=(bx.bottom>bg&&bx.height<bg-off)?bx.bottom-bg:bx.top-off;window.scrollBy({top:y,behavior:'smooth'});}},60);}});chips.appendChild(b);});
var acts={showBefore:function(){set({view:'before'});},showAfter:function(){set({view:'after'});},
 toggleMenu:function(){set({menu:!st.menu});},closeMenu:function(){set({menu:false});},
 openModal:function(){set({modal:true,promo:false,promoDone:true,menu:false,dock:false});},
 openPromo:function(){if(!st.modal&&!st.promoDone)set({promo:true,dock:false});},closeModal:function(){set({modal:false});},
 closePromo:function(){set({promo:false,promoDone:true,dock:false});},
 toggleDock:function(){var o=st.promo&&st.dock;set({promo:!o,dock:!o,promoDone:true});},
 nextStep:function(){var g=document.querySelector('.pgal');var c=g&&g.querySelector('.pstep');if(g&&c)g.scrollBy({left:c.offsetWidth+12,behavior:'smooth'});},stop:function(){}};
window.onwPromo=function(){acts.openPromo();};
document.addEventListener('click',function(e){var t=e.target.closest('[data-act]');if(t&&acts[t.dataset.act])acts[t.dataset.act]();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(st.modal)set({modal:false});else if(st.menu)set({menu:false});}});

var W3F_KEY='e99cd7e8-fc5a-4640-8383-4827ec2f04c8';
document.querySelectorAll('form.hform,form.bigform').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
 var m=f.querySelector('.fmsg');if(!m){m=document.createElement('p');m.className='fmsg';m.setAttribute('role','status');m.setAttribute('aria-live','polite');m.style.cssText='font-weight:700;margin-top:10px';f.appendChild(m);}
 var b=f.querySelector('button[type="submit"]'),bt=b?b.textContent:'';
 var fd=new FormData(f);
 fd.append('access_key',W3F_KEY);
 fd.append('subject',f.classList.contains('hform')?'Nowa prośba o oddzwonienie – OknoNieWieje':'Nowe zapytanie o wycenę – OknoNieWieje');
 fd.append('from_name','Strona OknoNieWieje');
 fd.append('strona',location.href);
 if(b){b.disabled=true;b.textContent='Wysyłanie…';}
 m.style.color='inherit';m.textContent='';
 fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Accept':'application/json'},body:fd})
  .then(function(r){return r.json();})
  .then(function(j){if(!j||!j.success)throw new Error(j&&j.message);
   f.reset();m.style.color='#1E8E4E';m.textContent='Dziękujemy! Zgłoszenie wysłane – oddzwonimy najszybciej, jak to możliwe.';if(window.onwConv)window.onwConv('form');})
  .catch(function(){m.style.color='#A83C07';m.textContent='Nie udało się wysłać formularza. Zadzwoń: +48 579 289 539';})
  .then(function(){if(b){b.disabled=false;b.textContent=bt;}});
});});
render();
if(window.oknoFx)window.oknoFx();
})();
(function(){
var bk=document.getElementById('book');if(!bk)return;var pin=bk.querySelector('input[name=problem]');
function pick(v){bk.querySelectorAll('.bchip').forEach(function(x){var on=x.dataset.v===v;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});pin.value=v||'';}
function op(svc){pick('');if(svc)pin.value=svc;bk.hidden=false;document.documentElement.classList.add('nos');setTimeout(function(){var i=bk.querySelector('input[name=telefon]');if(i&&window.innerWidth>760)i.focus({preventScroll:true});},60);}
function cl(){bk.hidden=true;document.documentElement.classList.remove('nos');}
document.addEventListener('click',function(e){var b=e.target.closest('[data-book]');if(b){e.preventDefault();op(b.dataset.svc||'');}});
bk.addEventListener('click',function(e){var x=e.target.closest('[data-bclose]');if(x&&(x.classList.contains('mx')||e.target===x))cl();var c=e.target.closest('.bchip');if(c)pick(c.classList.contains('on')?'':c.dataset.v);});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!bk.hidden)cl();});
bk.querySelector('form').addEventListener('submit',function(){setTimeout(cl,2800);});
})();
document.querySelectorAll('.ba').forEach(function(b){var r=b.querySelector('input');function u(){b.style.setProperty('--p',r.value+'%');}r.addEventListener('input',u);u();});
(function(){var bk=document.getElementById('book');if(!bk)return;
var lab=bk.querySelector('.bkchips').previousElementSibling,ch=bk.querySelector('.bkchips');
var tag=document.createElement('p');tag.className='bksel';tag.hidden=true;ch.after(tag);
document.addEventListener('click',function(e){var b=e.target.closest('[data-book]');if(!b)return;var v=b.dataset.svc||'';
setTimeout(function(){lab.hidden=!!v;ch.hidden=!!v;tag.hidden=!v;tag.textContent=v?'Usługa: '+v:'';if(v)bk.querySelector('input[name=problem]').value=v;},0);});
})();
(function(){var g=document.querySelector('.rgal');if(!g)return;
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var orig=[].slice.call(g.children);orig.forEach(function(li){var c=li.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('img').forEach(function(i){i.alt='';});g.appendChild(c);});
g.classList.add('auto');
var half=function(){return g.scrollWidth/2;},pos=g.scrollLeft,paused=false,t=null,last=0,speed=0.03;
function hold(){paused=true;clearTimeout(t);}
function rel(d){clearTimeout(t);t=setTimeout(function(){pos=g.scrollLeft;paused=false;},d||2500);}
g.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hold();});
g.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')rel(400);});
g.addEventListener('touchstart',hold,{passive:true});
g.addEventListener('touchend',function(){rel(3000);},{passive:true});
g.addEventListener('wheel',function(){hold();rel(2500);},{passive:true});
g.addEventListener('scroll',function(){if(paused){if(g.scrollLeft>=half())g.scrollLeft-=half();}});
var vis=true;if('IntersectionObserver' in window){new IntersectionObserver(function(e){vis=e[0].isIntersecting;}).observe(g);}
function step(ts){var dt=last?Math.min(ts-last,50):16;last=ts;
if(!paused&&vis){pos+=speed*dt;var h=half();if(pos>=h)pos-=h;g.scrollLeft=pos;}
requestAnimationFrame(step);}
requestAnimationFrame(step);
})();
/* rozwijane menu na komputerze (klik/dotyk + klawiatura) */
(function(){
 var dds=[].slice.call(document.querySelectorAll('.dd'));
 function close(x){dds.forEach(function(d){if(d!==x){d.classList.remove('open');var b=d.querySelector('.ddb');if(b)b.setAttribute('aria-expanded','false');}});}
 dds.forEach(function(d){var b=d.querySelector('.ddb');if(!b)return;b.addEventListener('click',function(e){e.stopPropagation();var o=!d.classList.contains('open');close(d);d.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');});});
 document.addEventListener('click',function(e){if(!e.target.closest('.dd'))close(null);});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')close(null);});
 document.querySelectorAll('.mpanel .msub a').forEach(function(a){a.addEventListener('click',function(){var bg=document.getElementById('burg');if(bg&&bg.getAttribute('aria-expanded')==='true')bg.click();});});
})();


/* popup: po czasie i przewinięciu, raz na sesję */
(function(){
 if(!document.querySelector('.promo'))return;
 var KEY='onwPromoSeen',t0=Date.now(),shown=false;
 function seen(){try{return sessionStorage.getItem(KEY)==='1';}catch(e){return false;}}
 function mark(){try{sessionStorage.setItem(KEY,'1');}catch(e){}}
 var oc=window.onwConv;window.onwConv=function(k){if(k==='form')mark();if(oc)return oc(k);};
 function busy(){var bk=document.getElementById('book');if(bk&&!bk.hidden)return true;var bg=document.getElementById('burg');if(bg&&bg.getAttribute('aria-expanded')==='true')return true;var a=document.activeElement;if(a&&a.closest&&a.closest('form'))return true;return false;}
 function tryShow(force){if(shown||seen())return;var el=document.documentElement;var sc=(window.scrollY+window.innerHeight)/Math.max(el.scrollHeight,1);var t=(Date.now()-t0)/1000;
  if(force||(t>=15&&sc>=0.4)){if(busy())return;shown=true;mark();if(window.onwPromo)window.onwPromo();}}
 window.addEventListener('scroll',function(){tryShow(false);},{passive:true});
 setInterval(function(){tryShow(Date.now()-t0>45000);},3000);
})();

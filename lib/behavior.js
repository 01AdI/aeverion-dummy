/* AEVERION: site behaviour (header, menu, bottom bar, interactive pictures, carousels, reveal).
 * A direct port of the approved assets/js/main.js. The only change: everything is wrapped in
 * initSite(), which returns a cleanup function, so it can be re-run after each page navigation
 * without piling up listeners, timers or observers. Called from components/SiteBehavior.tsx. */
export function initSite() {
'use strict';
var off=[];
function on(t,e,f,o){t.addEventListener(e,f,o);off.push(function(){t.removeEventListener(e,f,o)})}
function every(fn,ms){var id=setInterval(fn,ms);off.push(function(){clearInterval(id)});return id}
function observe(io,el){io.observe(el);off.push(function(){io.disconnect()});return io}
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- header: solid after the hero ---------- */
var hd=$('.hd');
function hdState(){if(hd&&!hd.hasAttribute('data-keep'))hd.classList.toggle('solid',window.scrollY>40)}
on(window,'scroll',hdState,{passive:true});hdState();

/* ---------- ivory drop-down menu ---------- */
var mp=$('#menu'),scrim=$('.scrim'),mt=$('.hd .mt'),lastFocus=null;
function openMenu(){if(!mp)return;lastFocus=document.activeElement;mp.classList.add('open');scrim.classList.add('on');mt.setAttribute('aria-expanded','true');mp.removeAttribute('inert');var f=$('.x',mp);f&&f.focus();document.body.style.overflow='hidden'}
function closeMenu(){if(!mp)return;mp.classList.remove('open');scrim.classList.remove('on');mt.setAttribute('aria-expanded','false');mp.setAttribute('inert','');document.body.style.overflow='';lastFocus&&lastFocus.focus&&lastFocus.focus()}
if(mp){mp.setAttribute('inert','');on(mt,'click',openMenu);on($('.x',mp),'click',closeMenu);on(scrim,'click',closeMenu);
 on(window,'keydown',function(e){if(e.key==='Escape'&&mp.classList.contains('open'))closeMenu()});
 $$('a',mp).forEach(function(a){on(a,'click',function(){mp.classList.remove('open');scrim.classList.remove('on');mt.setAttribute('aria-expanded','false');mp.setAttribute('inert','');document.body.style.overflow=''})});
 on(matchMedia('(min-width:900px)'),'change',function(m){if(m.matches)closeMenu()})}

/* ---------- bottom bar: Connect, then back to top ---------- */
var bb=$('.bb');
if(bb){
 var pc=$('.c',bb),pu=$('.u',bb),cta=$('[data-cta]'),hero=$('.hero,.ph-hero'),tucked=false,lastY=window.scrollY,tm=0;
 var upd=function(){
  var y=window.scrollY,H=window.innerHeight,hh=hero?hero.offsetHeight:H;
  var ctaIn=cta&&(cta.getBoundingClientRect().top<H-140);
  bb.classList.toggle('on',y>hh*.6&&!tucked);
  pc.classList.toggle('off',!!ctaIn);bb.classList.toggle('solo',!!ctaIn);
  pu.classList.toggle('off',!(y>H*1.5||ctaIn));
 };
 on(window,'scroll',function(){var y=window.scrollY,dy=y-lastY;lastY=y;
  if(dy>18)tucked=true;else if(dy<-4)tucked=false;
  clearTimeout(tm);tm=setTimeout(function(){tucked=false;upd()},650);upd()},{passive:true});
 off.push(function(){clearTimeout(tm)});
 on(window,'resize',upd);upd();
 on(pu,'click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
}

/* ---------- tap-to-reveal groups: stage circles, capability discs, ring ---------- */
$$('[data-group]').forEach(function(g){
 var items=$$('[data-i]',g),panels=$$('[data-p]',g),cur=0,stopped=false,timer=0,visible=false,hold=false,N=panels.length;
 var auto=g.hasAttribute('data-auto')&&!reduce&&'IntersectionObserver' in window;
 var ring=$('.ring',g),prog=ring&&$('.prog',ring),vis=ring||$('.cir',g)||$('.stl',g)||g;
 function restart(){
  if(!ring)return;
  ring.classList.remove('run','done');void ring.getBoundingClientRect();
  if(!auto||stopped)ring.classList.add('done');else if(visible)ring.classList.add('run');
 }
 function pick(i){
  cur=i;
  items.forEach(function(x){var on=+x.getAttribute('data-i')===i;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false')});
  panels.forEach(function(p){p.hidden=+p.getAttribute('data-p')!==i});
  restart();
 }
 function stop(){stopped=true;clearInterval(timer);if(ring){ring.classList.remove('run');ring.classList.add('done')}}
 off.push(function(){clearInterval(timer)});
 items.forEach(function(x){
  on(x,'click',function(){pick(+x.getAttribute('data-i'))});
  on(x,'keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(+x.getAttribute('data-i'))}});
 });
 if(ring&&!auto)ring.classList.add('done');
 if(auto){
  var setHold=function(v){hold=v;if(ring)ring.classList.toggle('hold',v)};
  /* pause only while a mouse is over the diagram or the white box; nowhere else */
  var zones=[vis,$('.det',g)].filter(Boolean);
  zones.forEach(function(z){
   on(z,'pointerenter',function(e){if(e.pointerType==='mouse')setHold(true)});
   on(z,'pointerleave',function(e){if(e.pointerType==='mouse')setHold(false)});
  });
  /* with the ring: when it finishes drawing, go to the next stage */
  if(prog)on(prog,'animationend',function(){if(!stopped)pick((cur+1)%N)});
  /* without the ring (circles): same rhythm on a timer */
  var tick=function(){clearInterval(timer);if(stopped||prog)return;timer=setInterval(function(){if(!hold&&visible)pick((cur+1)%N)},4500)};
  observe(new IntersectionObserver(function(es){visible=es[0].isIntersecting;
   if(visible){restart();tick()}else{clearInterval(timer);if(ring)ring.classList.remove('run')}},{threshold:.5}),vis);
 }
});

/* ---------- Perspectives pictures: tap to explore ---------- */
var GD='#C4923A',DG='#86621F',VB='viewBox="0 0 342 190" role="img"',BG='<rect width="342" height="190" style="fill:var(--card)"/>';
var VN=[21,4,3,6,6,4];
var VIZ=[
 function(s){var c='',r,k,i;for(r=0;r<3;r++)for(k=0;k<7;k++){i=r*7+k;c+='<rect data-v="'+i+'" x="'+(28+k*42)+'" y="'+(36+r*42)+'" width="34" height="34" fill="'+(i==s?GD:'none')+'" stroke="'+DG+'" stroke-opacity=".55"/>'}return '<svg '+VB+' aria-label="A parcel on a grid">'+BG+c+'</svg>'},
 function(s){var d=[44,30,18,6][s];return '<svg '+VB+' aria-label="Product and market overlapping">'+BG+'<circle cx="'+(171-d)+'" cy="95" r="54" fill="none" stroke="'+DG+'" stroke-opacity=".7"/><circle cx="'+(171+d)+'" cy="95" r="54" fill="'+GD+'" fill-opacity=".22" stroke="'+GD+'"/><text x="'+(171-d-26)+'" y="99" font-size="9" font-weight="600" letter-spacing="2" text-anchor="middle" fill="#0A1A1A">PRODUCT</text><text x="'+(171+d+26)+'" y="99" font-size="9" font-weight="600" letter-spacing="2" text-anchor="middle" fill="#0A1A1A">MARKET</text>'+(s==3?'<text x="171" y="99" font-size="9" font-weight="600" letter-spacing="2" text-anchor="middle" fill="'+DG+'">FIT</text>':'')+'</svg>'},
 function(s){var o='',i;for(i=0;i<3;i++)o='<g data-v="'+i+'"><path d="M171 '+(44+i*38)+' L276 '+(82+i*38)+' L171 '+(120+i*38)+' L66 '+(82+i*38)+'Z" fill="'+(i==s?GD:'none')+'" fill-opacity="'+(i==s?.85:1)+'" stroke="'+DG+'" stroke-opacity=".7"/></g>'+o;return '<svg '+VB+' aria-label="Three layers">'+BG+o+'</svg>'},
 function(s){var P=[[110,60],[126,84],[96,92],[140,70],[118,104],[150,96]],o='',i;for(i=0;i<6;i++)o+='<circle data-v="'+i+'" cx="'+(P[i][0]+(i==s?40:0))+'" cy="'+P[i][1]+'" r="'+(i==s?9:5)+'" fill="'+(i==s?GD:'#6f6a3c')+'" fill-opacity="'+(i==s?1:.8)+'"/>';return '<svg '+VB+' aria-label="Positioning on two axes">'+BG+'<path d="M60 95H282M171 24V166" stroke="'+DG+'" stroke-opacity=".6"/>'+o+'<text x="282" y="88" font-size="8" letter-spacing="2" text-anchor="end" fill="'+DG+'">BRAND</text><text x="178" y="34" font-size="8" letter-spacing="2" fill="'+DG+'">MARKET</text></svg>'},
 function(s){var o='',i;for(i=0;i<6;i++)o+='<rect data-v="'+i+'" x="'+(52+i*42)+'" y="'+(150-(26+i*16))+'" width="28" height="'+(26+i*16)+'" fill="'+(i==s?GD:'none')+'" stroke="'+(i==s?GD:DG)+'" stroke-opacity=".7"/>';return '<svg '+VB+' aria-label="Rising bars">'+BG+'<path d="M40 160H302" stroke="'+DG+'" stroke-opacity=".5"/>'+o+'</svg>'},
 function(s){var A=[-90,0,90,180],o='',i,a,x,y;for(i=0;i<4;i++){a=A[i]*Math.PI/180;x=171+58*Math.cos(a);y=95+58*Math.sin(a);o+='<circle data-v="'+i+'" cx="'+x+'" cy="'+y+'" r="'+(i==s?11:7)+'" fill="'+(i==s?GD:'var(--card)')+'" stroke="'+GD+'" stroke-width="1.5"/>'}return '<svg '+VB+' aria-label="A customer loop">'+BG+'<circle cx="171" cy="95" r="58" fill="none" stroke="'+DG+'" stroke-opacity=".5"/>'+o+'<text x="171" y="99" font-size="9" letter-spacing="2" font-weight="600" text-anchor="middle" fill="'+DG+'">'+['BOOK','STAY','RETURN','REFER'][s]+'</text></svg>'}
];

/* continuous versions (the motion itself lives in the stylesheet) */
var VIZA=[
 function(){var c='',r,k;for(r=0;r<3;r++)for(k=0;k<7;k++)c+='<rect class="pv-cell" style="animation-delay:'+((r+k)*.2).toFixed(2)+'s" x="'+(28+k*42)+'" y="'+(36+r*42)+'" width="34" height="34" fill="'+GD+'" fill-opacity="0" stroke="'+DG+'" stroke-opacity=".55"/>';return '<svg '+VB+' aria-label="A parcel on a grid">'+BG+c+'</svg>'},
 function(){return '<svg '+VB+' aria-label="Product and market overlapping">'+BG+'<g class="pv-l"><circle cx="127" cy="95" r="54" fill="none" stroke="'+DG+'" stroke-opacity=".7"/><text x="101" y="99" font-size="9" font-weight="600" letter-spacing="2" text-anchor="middle" fill="#0A1A1A">PRODUCT</text></g><g class="pv-r"><circle cx="215" cy="95" r="54" fill="'+GD+'" fill-opacity=".22" stroke="'+GD+'"/><text x="241" y="99" font-size="9" font-weight="600" letter-spacing="2" text-anchor="middle" fill="#0A1A1A">MARKET</text></g><text class="pv-fit" x="171" y="99" font-size="9" font-weight="600" letter-spacing="2" text-anchor="middle" fill="'+DG+'">FIT</text></svg>'},
 function(){var o='',i;for(i=0;i<3;i++)o='<path class="pv-layer" style="animation-delay:'+((2-i)*.9).toFixed(1)+'s" d="M171 '+(44+i*38)+' L276 '+(82+i*38)+' L171 '+(120+i*38)+' L66 '+(82+i*38)+'Z" fill="'+GD+'" fill-opacity="0" stroke="'+DG+'" stroke-opacity=".7"/>'+o;return '<svg '+VB+' aria-label="Three layers">'+BG+o+'</svg>'},
 function(){var P=[[110,60,8,-7,5.2],[126,84,-9,6,6.1],[96,92,7,8,4.6],[140,70,-8,-9,5.7],[118,104,10,-5,6.6],[150,96,-6,7,5.0]],o='',i;for(i=0;i<6;i++){var g=i==2;o+='<circle class="pv-dot" style="--dx:'+(g?'96px':P[i][2]+'px')+';--dy:'+(g?'-8px':P[i][3]+'px')+';animation-duration:'+(g?7:P[i][4])+'s;animation-delay:-'+(i*1.3).toFixed(1)+'s" cx="'+P[i][0]+'" cy="'+P[i][1]+'" r="'+(g?9:5)+'" fill="'+(g?GD:'#6f6a3c')+'" fill-opacity="'+(g?1:.8)+'"/>'}return '<svg '+VB+' aria-label="Positioning on two axes">'+BG+'<path d="M60 95H282M171 24V166" stroke="'+DG+'" stroke-opacity=".6"/>'+o+'<text x="282" y="88" font-size="8" letter-spacing="2" text-anchor="end" fill="'+DG+'">BRAND</text><text x="178" y="34" font-size="8" letter-spacing="2" fill="'+DG+'">MARKET</text></svg>'},
 function(){var o='',i,h;for(i=0;i<6;i++){h=26+i*16;o+='<rect class="pv-bar" style="animation-delay:'+(i*.45).toFixed(2)+'s" x="'+(52+i*42)+'" y="'+(150-h)+'" width="28" height="'+h+'" fill="'+GD+'" fill-opacity="0" stroke="'+DG+'" stroke-opacity=".7"/>'}return '<svg '+VB+' aria-label="Rising bars">'+BG+'<path d="M40 160H302" stroke="'+DG+'" stroke-opacity=".5"/>'+o+'</svg>'},
 function(){var A=[-90,0,90,180],L=['BOOK','STAY','RETURN','REFER'],o='',t='',i,a;for(i=0;i<4;i++){a=A[i]*Math.PI/180;o+='<circle class="pv-node" style="animation-delay:'+(i*2)+'s" cx="'+(171+58*Math.cos(a)).toFixed(1)+'" cy="'+(95+58*Math.sin(a)).toFixed(1)+'" r="7" fill="var(--card)" stroke="'+GD+'" stroke-width="1.5"/>';t+='<text class="pv-lab" style="animation-delay:'+(i*2)+'s" x="171" y="99" font-size="9" letter-spacing="2" font-weight="600" text-anchor="middle" fill="'+DG+'">'+L[i]+'</text>'}return '<svg '+VB+' aria-label="A customer loop">'+BG+'<circle cx="171" cy="95" r="58" fill="none" stroke="'+DG+'" stroke-opacity=".5"/>'+o+'<g class="pv-spin"><circle cx="171" cy="37" r="4.5" fill="'+GD+'"/></g>'+t+'</svg>'}
];
$$('.viz').forEach(function(v){
 var k=+v.getAttribute('data-k'),s=+v.getAttribute('data-s')||0;
 function draw(){v.setAttribute('data-s',s);v.innerHTML=VIZ[k](s)}
 /* Perspectives page: the pictures flow continuously on their own, nothing to tap */
 if(v.closest('.pcat')){
  v.classList.add('auto');v.setAttribute('role','img');
  v.innerHTML=VIZA[k]();
  if('IntersectionObserver' in window){
   observe(new IntersectionObserver(function(es){v.classList.toggle('on',es[0].isIntersecting)},{threshold:.15}),v);
  }else{v.classList.add('on')}
  return;
 }
 v.setAttribute('tabindex','0');v.setAttribute('role','button');v.setAttribute('aria-label','Tap to explore this picture');
 on(v,'click',function(e){var t=e.target.closest&&e.target.closest('[data-v]');s=t?+t.getAttribute('data-v'):(s+1)%VN[k];draw()});
 on(v,'keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();s=(s+1)%VN[k];draw()}});
 draw();
});

/* ---------- page visuals: capability deck, fader, sketch states ---------- */
$$('[data-deckw]').forEach(function(w){var cs=$$('.p-card',w),n=cs.length,cur=0,c=$('[data-c]',w);
 function paint(){cs.forEach(function(el,k){var q=(k-cur+n)%n;el.style.zIndex=20-q;el.style.transform='translateY('+(q*14)+'px) scale('+(1-q*.05)+')';el.style.opacity=q>2?0:1-q*.18});c.textContent=(cur+1)+' / '+n}
 function go(d){cur=(cur+d+n)%n;paint()}
 on($('[data-next]',w),'click',function(){go(1)});on($('[data-prev]',w),'click',function(){go(-1)});
 on($('.p-deck',w),'click',function(){go(1)});paint()});
$$('[data-fader]').forEach(function(f){var bs=$$('.lbls button',f),fill=$('.fill',f),knob=$('.knob',f),say=$('[data-say]',f),T=JSON.parse(say.getAttribute('data-t')),cur=0,t=0;
 function go(i){cur=i;bs.forEach(function(b,k){b.classList.toggle('on',k===i)});var p=i*50;fill.style.width=p+'%';knob.style.left=p+'%';say.innerHTML=T[i]}
 off.push(function(){clearInterval(t)});
 bs.forEach(function(b,i){on(b,'click',function(){clearInterval(t);go(i)})});
 if(!reduce)t=setInterval(function(){go((cur+1)%3)},3200);go(0)});
$$('[data-states]').forEach(function(g){var st=$$('.p-st',g),cp=$$('.p-cap li',g),cur=0;
 function go(i){cur=i;st.forEach(function(s,k){s.classList.toggle('on',k===i)});cp.forEach(function(s,k){s.classList.toggle('on',k===i)})}
 if(!reduce)every(function(){go((cur+1)%3)},2800);on(g,'click',function(){go((cur+1)%3)});go(0)});

/* ---------- home layers (mobile): auto-cycle, tap a line or layer to jump ---------- */
(function(){
 var sec=$('.s.gl .split3');if(!sec)return;
 var svg=$('.pv',sec),gs=svg?$$('g.p-ex',svg):[],lis=$$('.poss li',sec),st=$('p.strong',sec);
 if(gs.length!==8||lis.length!==7||!st)return;
 var items=lis.concat([st]),mq=matchMedia('(max-width:899px)'),vb0=svg.getAttribute('viewBox');
 var cur=-1,tm=null,rs=null,vis=false;
 function sel(i){cur=i;gs.forEach(function(g,k){g.classList.toggle('on',k===i)});items.forEach(function(e,k){e.classList.toggle('on',k===i)})}
 function stop(){clearInterval(tm);tm=null;clearTimeout(rs)}
 function run(){stop();if(mq.matches&&vis&&!reduce&&!document.hidden)tm=setInterval(function(){sel((cur+1)%8)},2800)}
 function pick(i){sel(i);stop();rs=setTimeout(run,6000)}
 off.push(stop);
 items.forEach(function(e,i){e.setAttribute('tabindex','0');e.setAttribute('role','button');
  on(e,'click',function(){if(mq.matches)pick(i)});
  on(e,'keydown',function(ev){if(mq.matches&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();pick(i)}})});
 gs.forEach(function(g,i){on(g,'click',function(){if(mq.matches)pick(i)})});
 function mode(){
  if(mq.matches){sec.classList.add('cyc');svg.setAttribute('viewBox','52 44 312 318');sel(cur<0?0:cur);run()}
  else{stop();sec.classList.remove('cyc');svg.setAttribute('viewBox',vb0);gs.concat(items).forEach(function(e){e.classList.remove('on')})}
 }
 if('IntersectionObserver' in window){observe(new IntersectionObserver(function(es){vis=es[0].isIntersecting;run()},{threshold:.35}),sec)}else{vis=true}
 on(document,'visibilitychange',run);
 on(mq,'change',mode);mode();
})();

/* ---------- home layers picture: replay the build-up every time it is about to scroll into view ---------- */
$$('svg.pv').forEach(function(svg){
 if(!svg.querySelector('.p-ex')||reduce||!('IntersectionObserver' in window))return;
 observe(new IntersectionObserver(function(es){
  if(es[0].isIntersecting){svg.classList.remove('run');void svg.getBoundingClientRect();svg.classList.add('run')}
  else svg.classList.remove('run');
 },{threshold:0,rootMargin:'0px 0px 12% 0px'}),svg); /* starts just before the picture reaches the screen */
});

/* ---------- one-by-one flow: blocks fade in 1, 2, 3... each time the group scrolls into view ---------- */
$$('.flow').forEach(function(f){
 if(reduce||!('IntersectionObserver' in window)){f.classList.add('go');return}
 observe(new IntersectionObserver(function(es){
  if(es[0].isIntersecting){f.classList.remove('go');void f.getBoundingClientRect();f.classList.add('go')}
  else f.classList.remove('go');
 },{threshold:.35}),f);
});

/* ---------- hero line: no shimmer or glint for reduced motion ---------- */
if(reduce){$$('svg.arc .arcg, svg.arc animate, svg.arc animateTransform').forEach(function(n){n.parentNode.removeChild(n)})}

/* ---------- mobile card carousels: buttons, dots, gentle auto-advance ---------- */
(function(){
 var mq=window.matchMedia&&matchMedia('(max-width:899px)');
 $$('[data-cards]').forEach(function(list){
  var cards=Array.prototype.slice.call(list.children),n=cards.length;if(n<2)return;
  var cur=0,timer=0,stopped=false,visible=false,ctl=document.createElement('div');
  ctl.className='cardctl';
  ctl.innerHTML='<button type="button" class="cbtn" aria-label="Previous">&larr;</button><div class="dots" aria-hidden="true">'+cards.map(function(){return '<i></i>'}).join('')+'</div><button type="button" class="cbtn" aria-label="Next">&rarr;</button>';
  list.parentNode.insertBefore(ctl,list.nextSibling);
  off.push(function(){clearInterval(timer);if(ctl.parentNode)ctl.parentNode.removeChild(ctl)});
  var dots=$$('.dots i',ctl),btns=$$('.cbtn',ctl);
  function step(){return cards.length>1?cards[1].offsetLeft-cards[0].offsetLeft:list.clientWidth}
  function mark(i){cur=i;dots.forEach(function(d,k){d.classList.toggle('on',k===i)})}
  function go(i){i=(i+n)%n;mark(i);list.scrollTo({left:i*step(),behavior:reduce?'auto':'smooth'})}
  function stop(){stopped=true;clearInterval(timer)}
  function start(){clearInterval(timer);if(stopped||reduce||!visible||!mq||!mq.matches)return;timer=setInterval(function(){go(cur+1)},3000)}
  on(btns[0],'click',function(){stop();go(cur-1)});
  on(btns[1],'click',function(){stop();go(cur+1)});
  on(list,'touchstart',stop,{passive:true});
  on(list,'pointerdown',function(e){if(e.pointerType!=='mouse')stop()});
  var st=0;on(list,'scroll',function(){clearTimeout(st);st=setTimeout(function(){var i=Math.round(list.scrollLeft/step());if(i!==cur)mark(Math.max(0,Math.min(n-1,i)))},60)},{passive:true});
  off.push(function(){clearTimeout(st)});
  mark(0);
  if('IntersectionObserver' in window){observe(new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)start();else clearInterval(timer)},{threshold:.6}),list)}
  if(mq&&mq.addEventListener)on(mq,'change',function(){list.scrollLeft=0;mark(0);start()});
 });
})();

/* ---------- gentle reveal ---------- */
if('IntersectionObserver' in window&&!reduce){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
 off.push(function(){io.disconnect()});
 $$('.rv').forEach(function(el){io.observe(el)});
}else{$$('.rv').forEach(function(el){el.classList.add('in')})}

return function cleanup(){off.forEach(function(f){f()});off=[]};
}

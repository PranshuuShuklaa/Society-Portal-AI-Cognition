(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var A=window.anime||{};
var hasA=typeof A.animate==='function';
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var body=document.body;
if(reduce) body.classList.add('rm');
function an(t,p){
  if(!hasA||reduce){ if(p&&p.onComplete) p.onComplete(); return null; }
  try{ return A.animate(t,p); }catch(e){ if(p&&p.onComplete) p.onComplete(); return null; }
}
var LOOP='M60 30C60 30 45 6 26 6 10 6 4 18 4 30s6 24 22 24c19 0 34-24 34-24s15-24 34-24c16 0 22 12 22 24s-6 24-22 24c-19 0-34-24-34-24z';
var LOGO=$('.ringb img').src; $('#introLogo').src=LOGO;

/* ---------- demo data (all placeholders) ---------- */
var CATS={all:'All',esports:'Esports',cyber:'Cyber',workshops:'Workshops',community:'Community'};
var EVENTS=[
 {t:'Showdown Series',c:'esports',d:'Jan 2026',w:'Seminar Hall',b:'A bracket-style gaming night. Sample copy.',feat:1,tag:'Squad'},
 {t:'Cyber Awareness Week',c:'cyber',d:'Oct 2026',w:'Online',b:'A week of quizzes, hunts and talks on staying safe online. Sample copy.',feat:1,tag:'Week-long'},
 {t:'Pixel Fest',c:'esports',d:'Feb 2026',w:'Auditorium',b:'A full day of games, music and prizes. Sample copy.',feat:1,tag:'Fest'},
 {t:'Prompt Lab',c:'workshops',d:'Mar 2026',w:'Online',b:'Hands-on session on getting useful work out of AI tools. Sample copy.',tag:'Workshop'},
 {t:'Design Sprint',c:'workshops',d:'Apr 2026',w:'Lab 2',b:'Poster and UI design in one afternoon. Sample copy.',tag:'Workshop'},
 {t:'Phishing 101',c:'cyber',d:'Oct 2026',w:'Online',b:'Guest talk on spotting scams and phishing. Sample copy.',tag:'Talk'},
 {t:'Recruitment Drive',c:'community',d:'Aug 2026',w:'Open to all',b:'The open call to join the society. Sample copy.',tag:'Open call'},
 {t:'Core Team Reveal',c:'community',d:'Sep 2026',w:'Campus',b:'Meet the new batch. Sample copy.',tag:'Reveal'}
];
var TEAM=['The President','Vice President','General Secretary','Joint Secretary','Advisory','Tech Head','Design Head','Events Head'];
var DEPTS=[['Tech','Builds the site, tools and demos.',4],['Design','Posters, reels and the visual identity.',3],['Events','Venues, schedules and run-of-show.',5],['Content','Captions, newsletters and write-ups.',3],['PR','Sponsors, outreach and partners.',2],['Esports','Brackets, casting and tournaments.',3]];
var YEAR=[['Aug','Recruitment drive','Open call, tests and interviews for the new batch.'],['Sep','Orientation','Meet the teams and pick a department.'],['Oct','Cyber week','Quizzes, hunts and a guest talk.'],['Jan','Gaming season','Brackets, finals and the fest.'],['Mar','Workshops','Prompt Lab, design sprint and more.'],['Apr','Farewell','Handover to the next core team.']];
var CHAPTERS=[['a','Play','Esports brackets and game nights.'],['b','Defend','Cyber weeks, quizzes and talks on staying safe.'],['c','Learn','Workshops and webinars with guest speakers.'],['d','Build','Group projects and design sprints.'],['e','Belong','A society that feels like a team.']];
var IG=[['t1','Recruitment open','Reel'],['t2','Game night','Post'],['t3','Quiz round','Post'],['t4','Cyber week','Carousel'],['t5','Core team','Post'],['t6','Workshop recap','Reel']];

function cardHTML(e,i){
  return '<article class="ev" data-cat="'+e.c+'" data-r><div class="poster tone-'+e.c+'"><div class="top"><span class="idx">'+(i<9?'0':'')+(i+1)+'</span><span class="vt">'+CATS[e.c]+'</span></div>'+
   '<svg class="mk" viewBox="0 0 120 60" aria-hidden="true"><path d="'+LOOP+'"/></svg><h3 class="pt">'+e.t.replace(' ','<br>')+'</h3>'+
   '<div class="stub"><span>'+e.d+'</span><span>'+e.w+'</span></div></div><p><b>'+e.tag+'.</b> '+e.b+'</p></article>';
}
$('#evGrid').innerHTML=EVENTS.map(cardHTML).join('');
$('#chips').innerHTML=Object.keys(CATS).map(function(k,i){
  var n=k==='all'?EVENTS.length:EVENTS.filter(function(e){return e.c===k}).length;
  return '<button class="tab" type="button" data-k="'+k+'" aria-pressed="'+(i===0)+'">'+CATS[k]+'<sup>'+n+'</sup></button>'}).join('');
$('#chips').addEventListener('click',function(ev){
  var b=ev.target.closest('.tab'); if(!b) return;
  $$('.tab').forEach(function(c){c.setAttribute('aria-pressed',String(c===b))});
  var k=b.dataset.k, shown=[];
  $$('#evGrid .ev').forEach(function(el){var ok=(k==='all'||el.dataset.cat===k); el.hidden=!ok; if(ok) shown.push(el)});
  an(shown,{opacity:[0,1],translateY:[34,0],rotate:[2,0],duration:750,ease:'outExpo',delay:function(el,i){return i*70}});
});
function tlHTML(rows){return rows.map(function(r){return '<div class="it"><div class="dt">'+r[0]+'</div><div class="tt">'+r[1]+'</div><div class="ds">'+r[2]+'</div></div>'}).join('')}
$('#tl1').insertAdjacentHTML('beforeend',tlHTML(EVENTS.slice(0,6).map(function(e){return [e.d,e.t,e.b]})));
$('#tl2').insertAdjacentHTML('beforeend',tlHTML(YEAR));
$('#depts').innerHTML=DEPTS.map(function(d,i){
  var m='';for(var k=0;k<6;k++)m+='<i'+(k<d[2]+1?' class="on"':'')+'></i>';
  return '<div class="dept" data-r><div class="top mono"><span>D'+(i+1)+'</span><span>'+d[2]+' members (demo)</span></div><h3>'+d[0]+'</h3><p>'+d[1]+'</p><div class="meter">'+m+'</div></div>'}).join('');
$('#crew').innerHTML=TEAM.map(function(role,i){
  var n=(i<9?'0':'')+(i+1);
  return '<div class="slot" data-r><div class="hang"><figure class="badge"><span class="clip"></span>'+
  '<div class="b-top"><small>'+role.replace(' ','<br>')+'</small><b>26</b></div>'+
  '<div class="b-photo"><em>Photo '+n+'</em><svg class="sil" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="50" cy="40" r="17" fill="#8a0e2c"/><path d="M10 100c2-26 18-38 40-38s38 12 40 38z" fill="#8a0e2c"/></svg>'+
  '<span class="stamp"><img src="'+LOGO+'" alt=""></span></div>'+
  '<div class="b-name"><span>Full</span><span class="r">Name '+n+'</span></div>'+
  '<div class="b-foot"><span class="bar"></span><span>Demo</span></div></figure></div></div>';
}).join('');
$('#igGrid').innerHTML=IG.map(function(p){
  return '<a class="tile '+p[0]+'" href="https://www.instagram.com/infinity.sggscc" target="_blank" rel="noopener" data-r><small>'+p[2]+'</small><span class="t">'+p[1]+'</span><svg viewBox="0 0 120 60" aria-hidden="true"><path d="'+LOOP+'"/></svg></a>'}).join('');
$('#track').innerHTML=CHAPTERS.map(function(c,i){
  return '<div class="pan '+c[0]+'"><svg class="bgm" viewBox="0 0 120 60" aria-hidden="true"><path d="'+LOOP+'"/></svg><span class="n">0'+(i+1)+' / 05</span><span class="w">'+c[1]+'</span><p>'+c[2]+'</p></div>'}).join('');
/* wordmarks */
function letters(el,str){el.innerHTML=str.split('').map(function(ch){return '<span class="m"><span class="c">'+ch+'</span></span>'}).join('')}
letters($('#hw'),'INFINITY');
$('#footBig').innerHTML='INFINITY'.split('').map(function(ch){return '<span>'+ch+'</span>'}).join('');
/* split headings into words (revealed on scroll) */
$$('.split').forEach(function(h){
  var kids=Array.prototype.slice.call(h.childNodes), out='';
  kids.forEach(function(n){
    if(n.nodeType===3){out+=n.textContent.split(/(\s+)/).map(function(w){return /^\s*$/.test(w)?w:'<span class="w"><i>'+w+'</i></span>'}).join('')}
    else{out+='<span class="w"><i>'+n.outerHTML+'</i></span>'}
  });
  h.innerHTML=out;
});

/* ---------- intro ---------- */
var introDone=true;
function finishIntro(cb){ if(introDone) return; introDone=true; body.classList.remove('intro-on'); if(cb) cb(); }
function runIntro(cb){
  introDone=false; heroRan=false; body.classList.add('intro-on'); window.scrollTo(0,0);
  var mark=$('#introMark'), move=$('#introMove'), path=$('#introPath'), sub=$('#introSub'), cnt=$('#introCount');
  var logo=$('#introLogo'), ls=$$('#introMark .l'), pt=$('#intro .pn.t'), pb=$('#intro .pn.b'), words=$$('#introMark .word');
  path.style.strokeDashoffset=1; sub.style.opacity=0; cnt.style.opacity=1; cnt.textContent='000'; logo.style.opacity=0;
  ls.forEach(function(l){l.style.opacity=0});
  [pt,pb,move,mark].forEach(function(e){e.style.transform=''});
  words.forEach(function(w){w.style.color=''});
  if(!hasA||reduce){ finishIntro(cb); return; }
  an(path,{strokeDashoffset:[1,0],duration:1100,ease:'inOutCubic'});
  an(logo,{opacity:[0,1],scale:[0,1],rotate:[-200,0],duration:1300,delay:200,ease:'outExpo'});
  an(ls,{opacity:[0,1],translateY:['70%','0%'],duration:850,ease:'outExpo',delay:function(el,i){return 600+i*70}});
  an(sub,{opacity:[0,1],duration:600,delay:1300,ease:'linear'});
  var o={v:0}; an(o,{v:100,duration:2300,ease:'inOutQuad',onUpdate:function(){cnt.textContent=('00'+Math.round(o.v)).slice(-3)}});
  setTimeout(function(){
    var m=mark.getBoundingClientRect(), t=$('#navLogo').getBoundingClientRect();
    var s=t.width/m.width;
    var dx=(t.left+t.width/2)-(m.left+m.width/2), dy=(t.top+t.height/2)-(m.top+m.height/2);
    an(move,{translateX:dx,translateY:dy,duration:1000,ease:'inOutExpo'});
    an(mark,{scale:s,duration:1000,ease:'inOutExpo'});
    an(words,{color:['#E4EAF0','#0A1230'],duration:900,ease:'linear'});
    an(logo,{opacity:[1,0],scale:[1,.2],duration:600,ease:'inExpo'});
    an(sub,{opacity:0,duration:300,ease:'linear'}); an(cnt,{opacity:0,duration:300,ease:'linear'});
    an(pt,{translateY:['0%','-100%'],duration:1000,ease:'inOutExpo'});
    an(pb,{translateY:['0%','100%'],duration:1000,ease:'inOutExpo',onComplete:function(){finishIntro(cb)}});
    setTimeout(function(){body.classList.remove('intro-on'); heroIn()},620);
  },2700);
  setTimeout(function(){finishIntro(cb)},7500);
}
var heroRan=false;
function heroIn(){
  if(heroRan) return; heroRan=true;
  var cs=$$('#hw .c');
  an(cs,{translateY:['108%','0%'],duration:1100,ease:'outExpo',delay:function(el,i){return i*60}});
  an($$('#home .hero [data-in]'),{opacity:[0,1],translateY:[26,0],duration:900,ease:'outExpo',delay:function(el,i){return 500+i*110}});
}

/* ---------- one page: circle-wipe jump to a section ---------- */
var VIEWS=['home','events','team','contact'], current='home', busy=false, origin=null;
function secTop(name){var el=document.getElementById(name);return el?el.getBoundingClientRect().top+window.scrollY:0}
function setActive(name){current=name;$$('#nav .links a').forEach(function(a){a.classList.toggle('on',a.dataset.v===name)})}
function go(name){
  if(busy) return;
  $('#nav').classList.remove('open');
  var y=name==='home'?0:secTop(name);
  if(!hasA||reduce){window.scrollTo(0,y);return}
  busy=true;
  var c=$('#curtain'), cp=$('#curPath');
  var ox=origin?origin.x:innerWidth/2, oy=origin?origin.y:innerHeight/2;
  var R=Math.hypot(Math.max(ox,innerWidth-ox),Math.max(oy,innerHeight-oy))+40;
  var o={r:0}; function paint(){c.style.clipPath='circle('+o.r+'px at '+ox+'px '+oy+'px)'}
  cp.style.strokeDashoffset=1;
  an(o,{r:[0,R],duration:640,ease:'inOutCubic',onUpdate:paint,onComplete:function(){
    window.scrollTo(0,y); scrollFrame();
    an(cp,{strokeDashoffset:[1,0],duration:500,ease:'inOutCubic'});
    var o2={r:R}; function paint2(){c.style.clipPath='circle('+o2.r+'px at '+innerWidth/2+'px '+innerHeight/2+'px)'}
    an(o2,{r:[R,0],duration:700,delay:380,ease:'inOutCubic',onUpdate:paint2,onComplete:function(){c.style.clipPath='circle(0px at 50% 50%)';busy=false}});
  }});
}
function jumpHash(){var h=location.hash.replace('#','');if(VIEWS.indexOf(h)>0) window.scrollTo(0,secTop(h))}
document.addEventListener('click',function(e){
  var a=e.target.closest('[data-nav]'); if(!a) return;
  e.preventDefault();
  var r=a.getBoundingClientRect(); origin={x:r.left+r.width/2,y:r.top+r.height/2};
  var n=a.getAttribute('href').replace('#','');
  try{history.replaceState(null,'','#'+n)}catch(err){}
  go(n);
});
$('#burger').addEventListener('click',function(){$('#nav').classList.toggle('open')});

/* ---------- reveals ---------- */
var io=('IntersectionObserver' in window)?new IntersectionObserver(onHit,{threshold:.12,rootMargin:'0px 0px -6% 0px'}):null;
function armReveals(root){
  if(!hasA||reduce||!io) return;
  $$('.split:not([data-armed])',root).forEach(function(h){h.dataset.armed='1';$$('.w>i',h).forEach(function(i){i.style.transform='translateY(110%)'});io.observe(h)});
  $$('[data-r]:not([data-armed])',root).forEach(function(el){el.dataset.armed='1';el.style.opacity=0;io.observe(el)});
}
function onHit(entries){
  var i=0;
  entries.forEach(function(en){
    if(!en.isIntersecting) return;
    var el=en.target, d=i++*80; io.unobserve(el);
    if(el.classList.contains('split')){
      an($$('.w>i',el),{translateY:['110%','0%'],duration:1000,ease:'outExpo',delay:function(x,k){return k*70}}); return;
    }
    var cn=$('[data-count]',el); if(cn) count(cn,d);
    an(el,{opacity:[0,1],translateY:[36,0],duration:950,delay:d,ease:'outExpo'});
  });
}
function count(el,d){
  var n=+el.dataset.count, o={v:0}; el.textContent='0';
  an(o,{v:n,duration:1600,delay:d+250,ease:'outExpo',onUpdate:function(){el.textContent=Math.round(o.v)},onComplete:function(){el.textContent=n}});
}
function sway(){
  $$('.hang').forEach(function(el,i){
    if(el.dataset.sw) return; el.dataset.sw='1';
    an(el,{rotate:[-2,2],duration:2600+i*260,delay:i*140,ease:'inOutSine',loop:true,alternate:true});
  });
}
/* hero ring spins on its own; scroll adds extra turn */
an($('#ringSpin'),{rotate:[0,360],duration:26000,ease:'linear',loop:true});

/* ---------- contact bits ---------- */
var toastT;
function toast(msg){
  var t=$('#toast'); t.textContent=msg; clearTimeout(toastT);
  if(hasA&&!reduce) an(t,{opacity:[0,1],translateY:[14,0],duration:380,ease:'outExpo'}); else t.style.opacity=1;
  toastT=setTimeout(function(){an(t,{opacity:0,duration:400,ease:'linear',onComplete:function(){t.style.opacity=0}})},2600);
}
$('#form').addEventListener('submit',function(e){e.preventDefault();toast('Demo form: nothing was sent.')});
$$('[data-copy]').forEach(function(b){
  b.addEventListener('click',function(){
    var v=b.dataset.copy, src=b.parentNode.firstElementChild;
    var fb=function(){var r=document.createRange();r.selectNodeContents(src);var s=getSelection();s.removeAllRanges();s.addRange(r);toast('Selected. Press Ctrl+C to copy.')};
    try{ navigator.clipboard.writeText(v).then(function(){toast('Copied '+v)},fb) }catch(err){ fb() }
  });
});

/* ---------- click ripple + bubbles ---------- */
var fx=$('#fx'), COLS=['#1F8499','#C2123E','#0A1230','#F2A9BC'];
function ripple(x,y){
  if(!hasA||reduce) return;
  [0,1].forEach(function(k){
    var r=document.createElement('span'); r.className='rip'+(k?' b':''); r.style.left=x+'px'; r.style.top=y+'px'; fx.appendChild(r);
    an(r,{scale:[.05,k?2.1:1.4],opacity:[.9,0],duration:k?1300:950,delay:k*140,ease:'outCubic',onComplete:function(){r.remove()}});
  });
  for(var i=0;i<12;i++){
    (function(i){
      var d=document.createElement('span'), sz=4+Math.random()*8; d.className='bub';
      d.style.cssText='left:'+x+'px;top:'+y+'px;width:'+sz+'px;height:'+sz+'px;background:'+COLS[i%4];
      fx.appendChild(d);
      var ang=(i/12)*6.283+Math.random()*.5, dist=60+Math.random()*90;
      an(d,{translateX:[0,Math.cos(ang)*dist],translateY:[0,Math.sin(ang)*dist-20],scale:[1,0],opacity:[1,0],duration:800+Math.random()*500,ease:'outExpo',onComplete:function(){d.remove()}});
    })(i);
  }
}
document.addEventListener('pointerdown',function(e){
  if(e.button!==0) return;
  if(e.target.closest('a,button,input,textarea,select,label,.badge')) return;
  ripple(e.clientX,e.clientY);
});

/* ---------- custom cursor ---------- */
var cur=$('#cur'), dot=$('#cur .dot'), ring=$('#cur .ring');
var mx=-200,my=-200,rx=-200,ry=-200,shown=false;
if(fine){
  body.classList.add('has-cursor');
  window.addEventListener('pointermove',function(e){
    mx=e.clientX;my=e.clientY;
    if(!shown){shown=true;rx=mx;ry=my;cur.style.opacity=1}
    var t=e.target.closest&&e.target.closest('a,button,input,select,textarea,label,.badge,.dept');
    cur.classList.toggle('link',!!t);
  },{passive:true});
  document.documentElement.addEventListener('mouseleave',function(){cur.style.opacity=0});
  document.documentElement.addEventListener('mouseenter',function(){if(shown)cur.style.opacity=1});
  window.addEventListener('pointerdown',function(){cur.classList.add('down')});
  window.addEventListener('pointerup',function(){cur.classList.remove('down')});
}

/* ---------- scroll: progress, pinned chapters, timelines, parallax ---------- */
var bar=$('#bar'), progPath=$('#progPath'), parEls=$$('[data-par]'), pin=$('#pin'), track=$('#track');
var pinLine=$('#pinLine'), pinCnt=$('#pinCnt'), pans=$$('.pan .w'), cards=$$('.pan'), ringSc=$('#ringSc');
var tickingS=false;
function clamp(v){return Math.min(1,Math.max(0,v))}
function scrollFrame(){
  tickingS=false;
  var y=window.scrollY, dh=document.documentElement.scrollHeight-innerHeight;
  var p=dh>0?clamp(y/dh):0;
  bar.style.transform='scaleX('+p+')'; progPath.style.strokeDashoffset=1-p;
  $('#nav').classList.toggle('scrolled',y>12);
  if(!reduce){
    parEls.forEach(function(el){el.style.transform='translate3d(0,'+(y*(+el.dataset.par))+'px,0)'});
    ringSc.style.transform='rotate('+(y*.25)+'deg)';
  }
  if(!reduce&&pin.offsetHeight){
    var r=pin.getBoundingClientRect(), span=pin.offsetHeight-innerHeight, q=clamp(-r.top/span);
    var dist=Math.max(0,track.scrollWidth-document.documentElement.clientWidth);
    track.style.transform='translate3d('+(-q*dist)+'px,0,0)';
    pinLine.style.transform='scaleX('+q+')';
    var idx=Math.min(4,Math.floor(q*5+.0001));
    pinCnt.textContent='0'+(idx+1)+' / 05';
    var vw=document.documentElement.clientWidth;
    cards.forEach(function(c,i){
      var cx2=c.offsetLeft+c.offsetWidth/2-q*dist, d=(cx2-vw/2)/vw, a=Math.min(1,Math.abs(d));
      c.style.transform='translate3d(0,'+(a*36)+'px,0) scale('+(1-a*.1)+') rotate('+(d*-3)+'deg)';
      c.style.opacity=(1-a*.5).toFixed(3);
      pans[i].style.transform='translate3d('+(d*-110)+'px,0,0)';
    });
  }
  var act='home';
  VIEWS.forEach(function(v){var e=document.getElementById(v); if(e&&e.getBoundingClientRect().top<=innerHeight*.35) act=v});
  if(act!==current) setActive(act);
  $$('.tl').forEach(function(tl){
    if(!tl.offsetParent) return;
    var r=tl.getBoundingClientRect(), q=clamp((innerHeight*.62-r.top)/r.height);
    $('.fill',tl).style.transform='scaleY('+q+')';
    $$('.it',tl).forEach(function(it){var ir=it.getBoundingClientRect();it.classList.toggle('lit',ir.top<innerHeight*.62)});
  });
}
window.addEventListener('scroll',function(){if(!tickingS){tickingS=true;requestAnimationFrame(scrollFrame)}},{passive:true});
window.addEventListener('resize',scrollFrame);

/* ---------- idle ---------- */
var idle=false, lastAct=performance.now(), forced=0;
function wake(){
  if(forced&&performance.now()-forced<800) return;
  forced=0; lastAct=performance.now();
  if(idle){idle=false;body.classList.remove('idle')}
}
['pointermove','pointerdown','keydown','wheel','touchstart','scroll'].forEach(function(n){window.addEventListener(n,wake,{passive:true})});
setInterval(function(){
  if(!idle&&!document.hidden&&!body.classList.contains('intro-on')&&performance.now()-lastAct>5000){idle=true;body.classList.add('idle')}
},300);
$('#btnIdle').addEventListener('click',function(){forced=performance.now();idle=true;body.classList.add('idle')});
$('#btnIntro').addEventListener('click',function(){ window.scrollTo(0,0); runIntro(heroIn); });

/* ---------- particle field: drifts, forms an infinity loop when idle ---------- */
var cv=$('#bg'), cx=cv.getContext('2d'), W=0,H=0,P=[],idleMix=0,pmx=-999,pmy=-999;
var PC=['#1F8499','#C2123E','#0A1230'];
function initP(){
  var dpr=Math.min(window.devicePixelRatio||1,2);
  W=innerWidth;H=innerHeight;
  cv.width=W*dpr;cv.height=H*dpr; cx.setTransform(dpr,0,0,dpr,0,0);
  cx.fillStyle='#E4EAF0';cx.fillRect(0,0,W,H);
  var n=reduce?120:(W<700?200:420); P=[];
  for(var i=0;i<n;i++){
    var sp=.1+Math.random()*.25, a=Math.random()*6.283;
    P.push({x:Math.random()*W,y:Math.random()*H,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:.8+Math.random()*1.6,
      c:(i%6===0)?2:(Math.random()<.5?0:1),t:(i/n)*6.283,ox:(Math.random()-.5)*14,oy:(Math.random()-.5)*14});
  }
}
var rT;window.addEventListener('resize',function(){clearTimeout(rT);rT=setTimeout(initP,150)});
window.addEventListener('pointermove',function(e){pmx=e.clientX;pmy=e.clientY},{passive:true});
function tick(t){
  idleMix+=((idle?1:0)-idleMix)*.045;
  cx.fillStyle='rgba(228,234,240,'+(.2+idleMix*.06)+')'; cx.fillRect(0,0,W,H);
  var a=Math.min(W*.4,470), ccx=W/2, ccy=H/2, i, p;
  for(i=0;i<P.length;i++){
    p=P[i]; p.x+=p.vx; p.y+=p.vy;
    if(p.x<-10)p.x=W+10; else if(p.x>W+10)p.x=-10;
    if(p.y<-10)p.y=H+10; else if(p.y>H+10)p.y=-10;
    var dx=p.x-pmx, dy=p.y-pmy, d2=dx*dx+dy*dy;
    if(d2<14000){var f=(1-d2/14000)*3/Math.sqrt(d2+1); p.x+=dx*f; p.y+=dy*f}
    var col=p.c;
    if(idleMix>.002){
      var tt=p.t+t*.00028, s=Math.sin(tt), c=Math.cos(tt), dn=1+s*s;
      p.x+=(ccx+a*c/dn+p.ox-p.x)*.05*idleMix; p.y+=(ccy+a*s*c/dn+p.oy-p.y)*.05*idleMix;
      if(idleMix>.5) col=c<0?0:1;
    }
    cx.globalAlpha=.38+idleMix*.5; cx.fillStyle=PC[col];
    cx.beginPath(); cx.arc(p.x,p.y,p.r*(1+idleMix*.5),0,6.283); cx.fill();
  }
  if(idleMix<.35&&!reduce){
    cx.lineWidth=.6;
    for(i=0;i<100&&i<P.length;i++){
      for(var j=i+1;j<100&&j<P.length;j++){
        var ddx=P[i].x-P[j].x, ddy=P[i].y-P[j].y, dd=ddx*ddx+ddy*ddy;
        if(dd<11000){cx.globalAlpha=(1-dd/11000)*.14*(1-idleMix*2.8);cx.strokeStyle='#0A1230';cx.beginPath();cx.moveTo(P[i].x,P[i].y);cx.lineTo(P[j].x,P[j].y);cx.stroke()}
      }
    }
  }
  cx.globalAlpha=1;
  if(fine&&shown){
    rx+=(mx-rx)*.17; ry+=(my-ry)*.17;
    dot.style.transform='translate3d('+mx+'px,'+my+'px,0)';
    ring.style.transform='translate3d('+rx+'px,'+ry+'px,0)';
  }
  requestAnimationFrame(tick);
}

/* ---------- boot ---------- */
initP(); requestAnimationFrame(tick);
armReveals(document); sway(); setActive('home');
if(!reduce&&hasA){ runIntro(function(){heroIn();jumpHash()}); } else { jumpHash(); }
scrollFrame();
})();

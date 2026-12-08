(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var ic={
home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
brief:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
about:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
book:'<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
pen:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'};
var items=[['/','Home','home','home'],['/experience.html','Experience','brief'],['/glossary.html','Glossary','book'],['/writing-index.html','Writing','pen'],['/questions.html','Questions','chat'],0,['mailto:suaytosyali@gmail.com','Email','mail']];
var path=location.pathname,isHome=/^\/(index\.html)?$/.test(path);
var nav=document.createElement('nav');nav.className='dock';nav.setAttribute('aria-label','Main');
nav.innerHTML=items.map(function(it){
  if(!it)return'<span class="sep"></span>';
  var on=it[3]==='home'?isHome:(it[0].charAt(0)==='/'&&it[0].indexOf('#')<0&&path.indexOf(it[0].replace('.html',''))===0)||(it[0]==='/writing-index.html'&&path.indexOf('/writings/')===0);
  return'<a href="'+it[0]+'"'+(it[3]?' data-s="'+it[3]+'"':'')+' aria-label="'+it[1]+'"'+(on?' class="on"':'')+'><svg viewBox="0 0 24 24">'+ic[it[2]]+'</svg></a>';
}).join('');
document.body.appendChild(nav);
if(isHome){var links=[].slice.call(nav.querySelectorAll('[data-s]'));
  new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.dataset.s==='home')})})},{rootMargin:'-45% 0px -45% 0px'});
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.dataset.s==='home')})})},{rootMargin:'-45% 0px -45% 0px'});
  ['home','about'].forEach(function(id){var s=document.getElementById(id);if(s)so.observe(s)});
}
/* clock */
var clock=$('#clock');
if(clock){var sun=$('#sun'),label=$('#daylight');
  var tick=function(){
    var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
    var h=+p[0].value,m=+p[2].value;
    clock.innerHTML=String(h).padStart(2,'0')+'<span class="c">:</span>'+String(m).padStart(2,'0');
    var t=(h+m/60-6)/12,day=t>=0&&t<=1,u=day?t:(t<0?0:1);
    label.textContent=day?'Daylight':'After dark';
    sun.setAttribute('cx',200*u);sun.setAttribute('cy',day?(1-u)*(1-u)*62+2*(1-u)*u*-14+u*u*62:68);
    sun.setAttribute('fill',day?'currentColor':'none');
  };tick();setInterval(tick,15000);}
/* count up */
if($$('[data-count]').length){var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;io.unobserve(e.target);
  var el=e.target,end=+el.dataset.count,t0=performance.now();
  if(reduce){el.textContent=end;return}
  (function f(now){var k=Math.min((now-t0)/1100,1);el.textContent=Math.round(end*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0);
})},{threshold:.6});$$('[data-count]').forEach(function(el){io.observe(el)});}
/* marquee loop */
var run=$('.run');if(run)run.innerHTML+=run.innerHTML;
/* cursor glow */
$$('.tile').forEach(function(t){t.addEventListener('pointermove',function(e){var r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px')})});
})();

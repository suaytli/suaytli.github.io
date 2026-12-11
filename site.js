(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var ic={
disc:'<circle cx="12" cy="12" r="10" /> <path d="M6 12c0-1.7.7-3.2 1.8-4.2" /> <circle cx="12" cy="12" r="2" /> <path d="M18 12c0 1.7-.7 3.2-1.8 4.2" />',
home:'<path d="M12 6v16"/><path d="m19 13 2-1a9 9 0 0 1-18 0l2 1"/><path d="M9 11h6"/><circle cx="12" cy="4" r="2"/>',
brief:'<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M16 22a4 4 0 0 0-8 0"/><circle cx="12" cy="15" r="3"/>',
about:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
book:'<path d="M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2"/><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
pen:'<path d="m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18"/><path d="M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z"/><path d="m3 3 6.586 6.586"/><circle cx="11" cy="11" r="2"/>',
chat:'<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"/><path d="M12 17h.01"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'};
var items=[['/','Home','home','home'],['/experience.html','Experience','brief'],['/glossary.html','Glossary','book'],['/writing-index.html','Writing','pen'],['/questions.html','Questions','chat'],['/music.html','Music','disc']];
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
/* clock: click the tile to switch Ankara / Taipei */
var clock=$('#clock');
if(clock){var sun=$('#sun'),label=$('#daylight'),cityEl=$('#city'),tile=$('#clk'),ci=0,C=[{n:'Ankara',z:'Europe/Istanbul'},{n:'Taipei',z:'Asia/Taipei'}];
  var tick=function(){
    var p=new Intl.DateTimeFormat('en-GB',{timeZone:C[ci].z,hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
    var h=+p[0].value%24,m=+p[2].value;
    clock.innerHTML=String(h).padStart(2,'0')+'<span class="c">:</span>'+String(m).padStart(2,'0');
    var t=(h+m/60-6)/12,day=t>=0&&t<=1,u=day?t:(t<0?0:1);
    label.textContent=day?'Daylight':'After dark';
    cityEl.textContent=C[ci].n+(ci?' · 5h ahead':'')+' \u21bb';
    sun.setAttribute('cx',200*u);sun.setAttribute('cy',day?(1-u)*(1-u)*62+2*(1-u)*u*-14+u*u*62:68);
    sun.setAttribute('fill',day?'currentColor':'none');
  };
  var swap=function(){ci=1-ci;clock.classList.remove('flip');void clock.offsetWidth;clock.classList.add('flip');tick()};
  tile.addEventListener('click',swap);
  tile.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();swap()}});
  tick();setInterval(tick,15000);}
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
/* ink page transition */
if(!reduce){
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    if((a.target&&a.target!=='_self')||a.hasAttribute('download'))return;
    var u=new URL(a.href,location.href);
    if(u.origin!==location.origin||(u.pathname===location.pathname&&u.search===location.search))return;
    e.preventDefault();
    var d=document.createElement('div');d.className='ink-out';
    d.style.setProperty('--x',(e.clientX||innerWidth/2)+'px');d.style.setProperty('--y',(e.clientY||innerHeight/2)+'px');
    document.body.appendChild(d);
    setTimeout(function(){location.href=a.href},650);
  });
  addEventListener('pageshow',function(e){if(e.persisted){var o=$('.ink-out');if(o)o.remove()}});
}
})();

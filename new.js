(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* live Ankara clock + daylight dot */
var clock=$('#clock'),sun=$('#sun'),label=$('#daylight');
function tick(){
  var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
  var h=+p[0].value,m=+p[2].value;
  clock.innerHTML=String(h).padStart(2,'0')+'<span class="c">:</span>'+String(m).padStart(2,'0');
  var t=(h+m/60-6)/12,day=t>=0&&t<=1;
  label.textContent=day?'Daylight':'After dark';
  var u=day?t:(t<0?0:1),x=200*u,y=day?(1-u)*(1-u)*62+2*(1-u)*u*-14+u*u*62:68;
  sun.setAttribute('cx',x);sun.setAttribute('cy',y);
  sun.setAttribute('fill',day?'currentColor':'none');
}
tick();setInterval(tick,15000);

/* count-up numbers */
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;io.unobserve(e.target);
  var el=e.target,end=+el.dataset.count,t0=performance.now();
  if(reduce){el.textContent=end;return}
  (function f(now){var k=Math.min((now-t0)/1100,1);el.textContent=Math.round(end*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0);
})},{threshold:.6});
$$('[data-count]').forEach(function(el){io.observe(el)});

/* marquee: duplicate the run for a seamless loop */
var run=$('.run');run.innerHTML+=run.innerHTML;

/* cursor glow on tiles */
$$('.tile').forEach(function(t){t.addEventListener('pointermove',function(e){
  var r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px');
})});

/* dock highlights the section in view */
var links=$$('.dock a[data-s]');
var so=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.dataset.s===e.target.id)});
})},{rootMargin:'-45% 0px -45% 0px'});
$$('#home,#about').forEach(function(s){so.observe(s)});
})();

(function(){
var $=function(s){return document.querySelector(s)};
var IC={"work": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />", "lead": "<path d=\"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762\" />", "edu": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />"};
var LBL={work:'Work',lead:'Volunteer & Leadership',edu:'Education'};
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var editing=/[?&]edit/.test(location.search),KEY='suay-career-draft';
var st=JSON.parse(JSON.stringify(window.CAREER||[]));
if(editing){try{var d=JSON.parse(localStorage.getItem(KEY));if(d)st=d}catch(e){}}
var track=$('#mtrack'),scroller=$('#mscroll'),detail=$('#mdetail'),sel=-1;
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function svg(t){return'<svg viewBox="0 0 24 24">'+(IC[t]||IC.work)+'</svg>'}
function render(){
  track.innerHTML=st.map(function(s,i){
    return'<div class="st'+(/present/i.test(s.dates||'')?' now':'')+'"><button class="dot" data-i="'+i+'" aria-label="'+esc(s.title)+'">'+svg(s.type)+'</button><div class="lab"><b>'+esc(s.title)+'</b><i>'+esc(s.dates)+'</i></div></div>';
  }).join('');
  if(!st.length){detail.innerHTML='<p class="mempty">No stations yet.</p>';return}
  pick(sel<0||sel>=st.length?st.length-1:sel,true);
}
function pick(i,instant){
  sel=i;var s=st[i],kids=track.children;
  for(var k=0;k<kids.length;k++)kids[k].classList.toggle('on',k===i);
  detail.innerHTML='<div class="dh"><span class="writing-date'+(/present/i.test(s.dates||'')?' live':'')+'">'+esc(s.dates)+'</span><span class="dt">'+svg(s.type)+(LBL[s.type]||'')+'</span></div><h3>'+esc(s.title)+'</h3><p class="xp-org">'+esc(s.org)+'</p>'+String(s.text||'').split('\n').filter(Boolean).map(function(p){return'<p>'+esc(p)+'</p>'}).join('');
  var el=kids[i];scroller.scrollTo({left:el.offsetLeft-scroller.clientWidth/2+el.offsetWidth/2,behavior:instant||reduce?'auto':'smooth'});
}
/* click + drag */
var dx=0,sl=0,drag=false,moved=false;
scroller.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;drag=true;moved=false;dx=e.clientX;sl=scroller.scrollLeft;scroller.classList.add('grab')});
addEventListener('pointermove',function(e){if(!drag)return;var d=e.clientX-dx;if(Math.abs(d)>5)moved=true;scroller.scrollLeft=sl-d});
addEventListener('pointerup',function(){drag=false;scroller.classList.remove('grab')});
track.addEventListener('click',function(e){
  var b=e.target.closest('.dot');if(!b)return;
  if(moved){moved=false;return}
  pick(+b.dataset.i);
});
$('#mprev').onclick=function(){if(sel>0)pick(sel-1)};
$('#mnext').onclick=function(){if(sel<st.length-1)pick(sel+1)};
render();
/* editor: experience.html?edit */
if(editing){
  var c=document.createElement('aside');c.id='cms';document.body.appendChild(c);var tm;
  var save=function(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
  var draw=function(){
    c.innerHTML='<div class="ch"><b>Career map CMS</b><button data-a="min">Hide</button></div><p class="hint">A draft that lives in your browser. When you like it, press <b>Copy data</b> and paste it over everything in <code>career-data.js</code> on GitHub. Oldest station first.</p><div class="cb"><button data-a="add">+ Add</button><button data-a="cp">Copy data</button><button data-a="rs">Reset</button><span id="msg"></span></div>'+
    st.map(function(s,i){var f=function(k,ph){return'<input class="ci" data-i="'+i+'" data-k="'+k+'" placeholder="'+ph+'" value="'+esc(s[k])+'">'};
      return'<div class="cm"><div class="cr"><span>#'+(i+1)+'</span><div><button data-a="u" data-i="'+i+'">↑</button><button data-a="d" data-i="'+i+'">↓</button><button data-a="x" data-i="'+i+'">Delete</button></div></div>'+f('title','Title (role)')+f('org','Organization')+f('dates','Dates, e.g. Jun 2026 – Present')+
      '<select class="ci" data-i="'+i+'" data-k="type"><option value="work"'+(s.type==='work'?' selected':'')+'>Work</option><option value="lead"'+(s.type==='lead'?' selected':'')+'>Volunteer &amp; Leadership</option><option value="edu"'+(s.type==='edu'?' selected':'')+'>Education</option></select>'+
      '<textarea class="ci" rows="5" data-i="'+i+'" data-k="text" placeholder="What did you do? A new line starts a new paragraph.">'+esc(s.text)+'</textarea></div>'}).join('');
  };
  var out=function(){return'window.CAREER = [\n'+st.map(function(s){return'  '+JSON.stringify({title:s.title||'',org:s.org||'',dates:s.dates||'',type:s.type||'work',text:s.text||''})}).join(',\n')+'\n];\n'};
  c.addEventListener('input',function(e){var t=e.target,i=t.dataset.i;if(i==null)return;st[i][t.dataset.k]=t.value;save();clearTimeout(tm);tm=setTimeout(render,350)});
  c.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;var a=b.dataset.a,i=+b.dataset.i;
    if(a==='min'){c.classList.toggle('min');b.textContent=c.classList.contains('min')?'Show':'Hide';return}
    if(a==='cp'){var t=out();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){$('#msg').textContent='Copied!'},function(){prompt('Copy this:',t)});return}
    if(a==='x')st.splice(i,1);
    else if(a==='u'&&i>0)st.splice(i-1,0,st.splice(i,1)[0]);
    else if(a==='d'&&i<st.length-1)st.splice(i+1,0,st.splice(i,1)[0]);
    else if(a==='add'){st.push({title:'',org:'',dates:'',type:'work',text:''});sel=st.length-1}
    else if(a==='rs'){try{localStorage.removeItem(KEY)}catch(x){}st=JSON.parse(JSON.stringify(window.CAREER||[]))}
    else return;
    save();draw();render();
  });
  draw();
}
})();

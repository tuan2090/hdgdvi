(function(){var r=document.documentElement,fb=document.getElementById('fontbtn'),m=document.getElementById('fontmenu');
function sys(){return window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var tb=m.querySelectorAll('[data-t]'),fo=m.querySelectorAll('[data-f]'),sz=m.querySelectorAll('[data-s]');
var mt=document.querySelector('meta[name=theme-color]');if(!mt){mt=document.createElement('meta');mt.name='theme-color';document.head.appendChild(mt)}
function applyT(c){var t=c;r.setAttribute('data-theme',t);try{mt.content=getComputedStyle(r).getPropertyValue('--bg').trim()}catch(e){}for(var i=0;i<tb.length;i++)tb[i].setAttribute('aria-checked',tb[i].getAttribute('data-t')===c)}
var choice=sys();
var FURL={inter:'Inter:wght@400..700',merriweather:'Merriweather:wght@400;700',jetbrains:'JetBrains+Mono:wght@400..700',retro:'VT323'},FDONE={retro:1};
function loadF(k){if(FDONE[k]||!FURL[k])return;FDONE[k]=1;var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+FURL[k]+'&display=swap';document.head.appendChild(l)}
function loadAll(){for(var k in FURL)loadF(k)}
function applyF(f){loadF(f);r.setAttribute('data-font',f);
for(var i=0;i<fo.length;i++){var on=fo[i].getAttribute('data-f')===f;fo[i].setAttribute('aria-checked',on);fo[i].lastChild.textContent=on?'✓':''}}
function applyS(v){r.setAttribute('data-size',v==='medium'?'':v);for(var i=0;i<sz.length;i++)sz[i].setAttribute('aria-checked',sz[i].getAttribute('data-s')===v)}
var st=get('gd-theme'),sf=get('gd-font'),ss=get('gd-size');
for(var q=0;q<tb.length;q++)if(tb[q].getAttribute('data-t')===st)choice=st;applyT(choice);
applyF(function(){var mp={gd:'retro',sans:'inter',roboto:'inter',opensans:'inter',serif:'merriweather',lora:'merriweather',notoserif:'merriweather',mono:'jetbrains',sourcecode:'jetbrains',robotomono:'jetbrains'};if(mp[sf])return mp[sf];for(var z=0;z<fo.length;z++)if(fo[z].getAttribute('data-f')===sf)return sf;return 'inter'}());
applyS(ss==='small'||ss==='large'?ss:'medium');
function close(){m.classList.remove('open');fb.setAttribute('aria-expanded','false')}
fb.addEventListener('click',function(e){e.stopPropagation();var o=m.classList.toggle('open');if(o)loadAll();fb.setAttribute('aria-expanded',o)});
for(var i=0;i<tb.length;i++)tb[i].addEventListener('click',function(){choice=this.getAttribute('data-t');applyT(choice);put('gd-theme',choice)});
for(var j=0;j<fo.length;j++)fo[j].addEventListener('click',function(){var f=this.getAttribute('data-f');applyF(f);put('gd-font',f)});
for(var x=0;x<sz.length;x++)sz[x].addEventListener('click',function(){var v=this.getAttribute('data-s');applyS(v);put('gd-size',v)});
document.addEventListener('click',function(e){if(!m.contains(e.target))close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();;

(function(){var l=document.getElementById('gdhead');if(!l)return;var nb=document.getElementById('gdnavbtn'),fb=document.getElementById('fontbtn');if(nb&&fb)nb.addEventListener('click',function(e){e.stopPropagation();fb.click()});var last=window.pageYOffset||0,tk=false;function sh(v){l.classList.toggle('hide',!v);document.documentElement.classList.toggle('hdr-on',v)}function u(){tk=false;var y=window.pageYOffset||document.documentElement.scrollTop||0;if(y<=8){sh(true);last=y;return}var d=y-last;if(d>6){sh(false);last=y}else if(d<-6){sh(true);last=y}}window.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(u)}},{passive:true});u()})();;

(function(){var b=document.getElementById('top'),p=document.getElementById('tocpop'),bd=document.getElementById('tocbody'),x=document.getElementById('tocclose');
if(!b||!p||!bd||!x)return;
function open(){var fm=document.getElementById('fontmenu');if(fm)fm.classList.remove('open');p.hidden=false;b.setAttribute('aria-expanded','true');p.focus({preventScroll:true})}
function close(){p.hidden=true;b.setAttribute('aria-expanded','false')}
b.addEventListener('click',function(){if(p.hidden)open();else close()});
x.addEventListener('click',close);
p.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(a)close()});
document.addEventListener('click',function(e){if(!p.hidden&&!p.contains(e.target)&&!b.contains(e.target))close()},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden){close();b.focus()}});
})();;

(function(){
function done(ul){ul.style.height='';ul.style.opacity='';ul.style.transition='';ul.style.overflow='';ul._busy=false}
function slide(d,open){var ul=d.querySelector(':scope > ul');if(!ul){d.open=open;return}
if(ul._busy)return;ul._busy=true;ul.style.overflow='hidden';
if(open){d.open=true;var h=ul.scrollHeight;ul.style.height='0px';ul.style.opacity='0';ul.getBoundingClientRect();
ul.style.transition='height .38s cubic-bezier(.4,0,.2,1),opacity .3s ease';ul.style.height=h+'px';ul.style.opacity='1';
var f=function(e){if(e.target!==ul||e.propertyName!=='height')return;ul.removeEventListener('transitionend',f);done(ul)};ul.addEventListener('transitionend',f);setTimeout(function(){if(ul._busy)done(ul)},600)}
else{var h2=ul.scrollHeight;ul.style.height=h2+'px';ul.getBoundingClientRect();
ul.style.transition='height .34s cubic-bezier(.4,0,.2,1),opacity .25s ease';ul.style.height='0px';ul.style.opacity='0';
var g=function(e){if(e.target!==ul||e.propertyName!=='height')return;ul.removeEventListener('transitionend',g);d.open=false;done(ul)};ul.addEventListener('transitionend',g);setTimeout(function(){if(ul._busy){d.open=false;done(ul)}},600)}}
document.addEventListener('click',function(e){var sm=e.target.closest&&e.target.closest('.toc summary');if(!sm||e.target.closest('a'))return;e.preventDefault();var d=sm.parentNode;slide(d,!d.open)},true);
})();;

(function(){
var root=document.documentElement,P={editor:document.getElementById('part-editor'),rating:document.getElementById('part-rating'),leaderboards:document.getElementById('part-leaderboards')},
L={editor:'Editor',rating:'Rating',leaderboards:'Leaderboards'},pop=document.getElementById('tocpop');
if(!P.editor||!P.rating||!P.leaderboards)return;
var bar=document.querySelector('main > .ptabs');

function setPart(n){if(!P[n])return;for(var k in P)P[k].hidden=(k!==n);root.setAttribute('data-part',n);
var bs=document.querySelectorAll('.ptabs button');for(var i=0;i<bs.length;i++)bs[i].setAttribute('aria-selected',bs[i].getAttribute('data-part')===n?'true':'false');
}
function partOf(el){var p=el.closest&&el.closest('.part');return p?p.id.replace('part-',''):null}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ptabs button');if(b){setPart(b.getAttribute('data-part'));window.scrollTo(0,0);return}
var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href').slice(1);if(!id)return;var el=document.getElementById(id);if(!el)return;var p=partOf(el);if(p&&P[p].hidden){e.preventDefault();setPart(p);el.scrollIntoView()}},true);
function fromHash(){var h=decodeURIComponent((location.hash||'').slice(1));if(!h)return;if(P[h]){setPart(h);window.scrollTo(0,0);return}var el=document.getElementById(h);if(!el)return;var p=partOf(el);if(p){setPart(p);el.scrollIntoView()}}
window.addEventListener('hashchange',fromHash);fromHash();
})();;

document.getElementById('totop').addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});

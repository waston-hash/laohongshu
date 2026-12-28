'use strict'
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)],notes=window.NOTES
if(location.hostname.endsWith('.ship.place'))document.documentElement.style.setProperty('--reserve','66px')
const mediaPath=name=>window.getMedia?window.getMedia(name):/^(fast\/card-|\d-\d)/.test(name)?name+'?v=lens3':name
const paths={
home:'<path d="M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2z"/>',
time:'<circle cx="12" cy="12" r="9.4"/><path d="M12 6v6l4 2"/>',
heart:'<path d="M12 21S2 14 2 8.3A5.45 5.45 0 0 1 12 5.4 5.45 5.45 0 0 1 22 8.3C22 14 12 21 12 21Z"/>',
star:'<path d="m12 2 3.2 6.5 7.1 1-5.15 5.05 1.25 7.1-6.4-3.37-6.4 3.37 1.25-7.1L1.7 9.5l7.1-1z"/>',
search:'<circle cx="10.7" cy="10.7" r="8.3"/><path d="m17 17 5 5"/>',
back:'<path d="m15.5 5-7 7 7 7"/>',
multi:'<rect x="3" y="7" width="14" height="14" rx="3"/><path d="M8 3h10q3 0 3 3v10"/>',
play:'<path fill="white" d="M6 4v16l13-8z"/>',
comment:'<path d="M20 3H4Q2 3 2 5v11q0 2 2 2h3v4l6-4h7q2 0 2-2V5q0-2-2-2Z"/>',
share:'<path d="M9 12h12m-6-6 6 6-6 6M9 3H4Q2 3 2 5v14q0 2 2 2h5"/>',
x:'<path d="M5 5l14 14M19 5 5 19"/>'
}
function icon(key){return '<svg aria-hidden="true" viewBox="0 0 24 24">'+paths[key]+'</svg>'}
all('[data-ico]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.ico)))
function el(tag,cls='',text=''){const e=document.createElement(tag);e.className=cls;e.textContent=text;return e}
const markers={'[大笑R]':'😆','[烟花R]':'🎆','[拔草R]':'🌱'}
function shown(t){
 return t.replace(/\[话题\]#/gu,'').replace(/\[(大笑|烟花|拔草)R\]/gu,s=>markers[s]).replace(/\n\t\n/g,'\n\n')
}
function caption(n){
 const p=el('div','original')
 const s=shown(n.text)
 for(const part of s.split(/(#[^#\s]+)/gu))if(part)p.append(part.startsWith('#')?el('span','tags',part):document.createTextNode(part))
 return p
}
function label(n){return n.title||shown(n.text)}
const pref='laohongshu.v1'
let state={like:[],star:[],follow:[],seen:[],comments:{}}
try{Object.assign(state,JSON.parse(localStorage.getItem(pref))||{})}catch{}
function save(){try{localStorage.setItem(pref,JSON.stringify(state))}catch{toast('该浏览器只在本次打开期间保留记录')}}
function toggle(key,x){const set=new Set(state[key]);set.has(x)?set.delete(x):set.add(x);state[key]=[...set];save()}
let timer
function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(timer);timer=setTimeout(()=>t.hidden=true,1900)}
const channel=$('#channels'),cats=$('#cats'),feed=$('#cards'),input=$('#searchbar input')
const names=['推荐','视频','穿搭','生活','运动']
let mode='首页',chan='发现',category='推荐',active=null,homeY=0,rendered=false
function avatar(n){
 if(n.author==='武汉坨姐')return el('span','avatar','坨')
 const im=el('img','avatar');im.alt='';im.src=mediaPath(n.id+'-av.jpg');return im
}
function selected(n,key){return state[key].includes(n.id)}
function number(n,key){const ix=['like','star','comment','share'].indexOf(key);let v=n.stats[ix]||0;if(key==='comment')v+=(state.comments[n.id]||[]).length;else if(['like','star'].includes(key)&&selected(n,key))v++;return v||({comment:'评论',share:'分享'})[key]||''}
function paint(b,n,key){b.innerHTML=icon(key==='like'?'heart':key);b.append(document.createTextNode(number(n,key)))
 if(key==='like'||key==='star'){b.classList.toggle('active',selected(n,key));b.setAttribute('aria-pressed',selected(n,key))}}
function visibleNotes(){
 let a=notes.slice()
 if(mode==='足迹')a=state.seen.map(id=>notes[id-1]).filter(Boolean)
 if(mode==='收藏')a=a.filter(n=>selected(n,'star'))
 if(mode==='喜欢')a=a.filter(n=>selected(n,'like'))
 if(chan==='关注')a=a.filter(n=>state.follow.includes(n.author))
 if(chan==='武汉')a=a.filter(n=>n.category==='武汉')
 if(category!=='推荐')a=a.filter(n=>category==='视频'?n.sec:n.category===category)
 const q=input.value.trim().toLowerCase()
 return a.filter(n=>[n.author,label(n),shown(n.text),n.source,n.category].join(' ').toLowerCase().includes(q))
}
function card(n){
 const c=el('article','card');c.dataset.id=n.id
 const a=el('a');a.href='#note-'+n.id
 const cover=el('div','cover'),img=el('img');img.alt=''
 img.loading=n.id<5?'eager':'lazy'
 img.fetchPriority=n.id<=2?'high':n.id>4?'low':'auto'
 img.onerror=()=>{img.onerror=null;img.src=mediaPath(n.cover)}
 img.src=mediaPath('fast/card-'+n.id+'.webp')
 cover.append(img)
 if(n.sec||n.count>1){const b=el('span',n.sec?'badge movie':'badge');b.innerHTML=icon(n.sec?'play':'multi')+(n.sec?'00:'+n.sec:n.count);cover.append(b)}
 a.append(cover,el('h2','',label(n)));const line=el('div','by'),auth=el('a','author');auth.href=a.href;auth.append(avatar(n),el('span','',n.author))
 const fav=el('button','fav');fav.setAttribute('aria-label','喜欢 '+label(n));paint(fav,n,'like')
 fav.onclick=()=>{toggle('like',n.id);if(mode==='喜欢')render();else paint(fav,n,'like')}
 line.append(auth,fav);c.append(a,line);return c
}
function masonry(){
 if(!$('#detail').hidden)return
 const gap=parseFloat(getComputedStyle(feed).gap)||6, heights=[gap,gap],items=[...feed.children]
 feed.style.position='relative';feed.style.display='block'
 items.forEach(c=>{c.style.position='absolute';c.style.width='calc(50% - '+(gap*1.5)+'px)'})
 const measured=items.map(c=>Math.ceil(c.getBoundingClientRect().height))
 items.forEach((c,i)=>{const k=i%2;c.style.left=k?'calc(50% + '+(gap/2)+'px)':gap+'px';c.style.top=heights[k]+'px';heights[k]+=measured[i]+gap})
 feed.style.height=Math.max(...heights)+'px'
}
function render(){
 all('#channels button').forEach(b=>b.classList.toggle('current',b.textContent===chan&&mode==='首页'))
 all('#cats button').forEach(b=>b.classList.toggle('current',b.textContent===category))
 all('[data-list]').forEach(b=>b.classList.toggle('on',b.dataset.list===mode))
 const items=visibleNotes();feed.replaceChildren(...items.map(card));masonry()
 $('#empty').hidden=items.length>0;$('.tail').hidden=!items.length
 $('#empty p').textContent=input.value?'没有找到相关笔记':mode!=='首页'?'这里还没有符合条件的笔记':chan==='关注'?'关注作者后，就能在这里看到他们的笔记':'暂无相关笔记'
 rendered=true
}
function showList(name='首页',tab='发现'){mode=name;chan=tab;category='推荐';input.value='';$('#searchbar').hidden=true;render();window.scrollTo(0,0)}
all('#channels button').forEach(b=>b.onclick=()=>showList('首页',b.textContent))
all('[data-list]').forEach(b=>b.onclick=()=>showList(b.dataset.list))
$('.brand').onclick=$('#empty button').onclick=()=>showList()
names.forEach(name=>{const b=el('button','',name);b.onclick=()=>{category=name;render();scrollTo(0,0)};cats.append(b)})
$('.search').onclick=()=>{if(!$('#searchbar').hidden){$('#searchbar button').click();return}showList();$('#searchbar').hidden=false;input.focus()}
$('#searchbar button').onclick=()=>{input.value='';$('#searchbar').hidden=true;render()}
input.oninput=()=>{render();scrollTo(0,0)}
input.onkeydown=e=>{if(e.key==='Enter')input.blur();if(e.key==='Escape')$('#searchbar button').click()}
function gallery(n){
 const g=el('div'),frame=el('div','gallery'),rail=el('div','rail'),dots=el('div','dots'),badge=el('span','counter')
 frame.append(rail);g.append(frame)
 for(let i=0;i<n.count;i++){
  const im=el('img');im.alt=label(n)+'，第 '+(i+1)+' 张';im.loading=i?'lazy':'eager';im.src=mediaPath(n.id+'-'+i+'.jpg');im.draggable=false;rail.append(im)
  const btn=el('button');btn.setAttribute('aria-label','查看第 '+(i+1)+' 张');btn.onclick=()=>rail.scrollTo({left:i*rail.clientWidth,behavior:'smooth'});dots.append(btn)
 }
 if(n.count>1){frame.append(badge);g.append(dots)
 function track(){const index=Math.max(0,Math.min(n.count-1,Math.round(rail.scrollLeft/(rail.clientWidth||1))));badge.textContent=(index+1)+' / '+n.count;[...dots.children].forEach((b,j)=>b.classList.toggle('on',j===index))}
 rail.onscroll=track;track()
 }
 return g
}
function player(n){
 const v=el('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.poster=mediaPath(n.cover);v.setAttribute('webkit-playsinline','');v.setAttribute('aria-label',label(n))
 v.onerror=()=>{if(!v.getAttribute('src'))return;const retry=el('button','','视频加载失败，点此重试');retry.onclick=()=>{retry.remove();v.load()};if(v.isConnected&&!v.nextElementSibling?.classList.contains('retry')){retry.className='retry';v.after(retry)}}
 v.src=mediaPath('v'+n.id+'.mp4');return v
}
function stop(){const v=$('video');if(v){v.pause();v.removeAttribute('src');v.load()}}
function detailActions(){
 const on=state.follow.includes(active.author);$('.follow').textContent=on?'已关注':'关注';$('.follow').classList.toggle('done',on)
 all('[data-action]').forEach(b=>paint(b,active,b.dataset.action))
}
function show(n){
 stop();active=n;state.seen=[n.id,...state.seen.filter(x=>x!==n.id)];save()
 $('#home').hidden=true;$('#detail').hidden=false;document.title=label(n)+' · 老红书'
 const who=el('div','info');who.append(el('b','',n.author),el('small','',n.source+' · '+(n.sec?'视频':'图文')))
 $('#owner').replaceChildren(avatar(n),who)
 const copy=el('div','copy')
 copy.append(caption(n),el('div','source',(n.date?n.date+'  ·  ':'')+n.source+' @'+n.author))
 const article=$('#detail article')
 article.replaceChildren()
 if(n.title)article.append(el('h1','',n.title))
 article.append(n.sec?player(n):gallery(n),copy)
 detailActions();scrollTo(0,0)
}
function backHome(){
 stop();active=null;$('#detail article').replaceChildren();$('#detail').hidden=true;$('#home').hidden=false;document.title='老红书 · 发现';render();scrollTo(0,homeY)
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
let reportFrame=null, beforeReport=0
function openReport(){
 if(reportFrame)return
 if(active)backHome()
 beforeReport=scrollY
 reportFrame=$('#reportFrame')||mountReport()
 document.title='退休之后，在屏幕前重新“入场” · 老红书'
 document.documentElement.classList.add('report-open')
 $('#home').inert=true
}
function closeReport(){
 if(!reportFrame)return
 reportFrame.remove();reportFrame=null;$('#entry')?.remove()
 document.documentElement.classList.remove('report-open')
 $('#home').inert=false;document.title='老红书 · 发现'
 if(!rendered)render();else masonry()
 scrollTo(0,beforeReport)
 $('#reportLink').focus({preventScroll:true})
}
function leaveReport(){
 if(history.state?.reportFromHome)history.back()
 else {history.replaceState(null,'',location.pathname+location.search);route()}
}
$('#reportLink').onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault();history.pushState({reportFromHome:true},'','#report');route()
}
addEventListener('message',e=>{
 if(reportFrame&&e.source===reportFrame.contentWindow&&e.data==='laohongshu:close-report')leaveReport()
})
function route(){
 if(location.hash==='#report'){openReport();return}
 closeReport()

 const m=location.hash.match(/^#note-([1-9])$/);if(m&&notes[Number(m[1])-1]){show(notes[Number(m[1])-1]);return}
 if(m)history.replaceState(null,'',location.pathname+location.search)
 if(!rendered||active)backHome()
}
feed.onclick=e=>{const a=e.target.closest('a');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();homeY=window.scrollY;history.pushState({viaFeed:true},'',a.hash);route()}
$('.back').onclick=()=>{if(history.state?.viaFeed){history.back()}else{history.replaceState(null,'',location.pathname+location.search);backHome()}}
addEventListener('popstate',route);addEventListener('hashchange',()=>{if(!active||location.hash!=='#note-'+active.id)route()})
addEventListener('resize',()=>requestAnimationFrame(masonry))
addEventListener('pagehide',()=>$('video')?.pause())
document.addEventListener('visibilitychange',()=>{if(document.hidden)$('video')?.pause()})
$('.follow').onclick=()=>{toggle('follow',active.author);detailActions();toast(state.follow.includes(active.author)?'已关注，保存在本机':'已取消关注')}
for(const key of ['like','star'])$('[data-action='+key+']').onclick=()=>{toggle(key,active.id);detailActions();if(key==='star')toast(selected(active,key)?'已加入本机收藏':'已取消收藏')}
const box=$('#commentBox')
function msgs(){const items=state.comments[active.id]||[];$('#messages').replaceChildren(...items.map(t=>el('p','',t)))}
$('.say').onclick=$('[data-action=comment]').onclick=()=>{msgs();$('textarea').value='';box.showModal();$('textarea').focus()}
$('#commentBox button').onclick=()=>box.close()
$('form').onsubmit=e=>{e.preventDefault();let val=$('textarea').value.trim();if(!val)return;const a=state.comments[active.id]||[];a.push(val);state.comments[active.id]=a;save();detailActions();box.close();toast('留言已保存在本机')}
$('[data-action=share]').onclick=async()=>{
 const url=location.href
 if(navigator.share)try{await navigator.share({title:document.title,url});return}catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(url);toast('已复制笔记链接')}catch{$('#copyBox input').value=url;$('#copyBox').showModal();$('#copyBox input').select()}
}
$('#copyBox button').onclick=()=>$('#copyBox').close()
addEventListener('keydown',e=>{if(e.key==='Escape'&&reportFrame){leaveReport();return}if(e.key==='Escape'&&active&&!$('dialog[open]'))$('.back').click()})
// A hash can change while the entry scripts download.
if(location.hash!=='#report'){
 $('#reportFrame')?.remove()
 document.documentElement.classList.remove('report-open')
 $('#entry')?.remove()
}
route()

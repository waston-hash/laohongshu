'use strict';

const $=s=>document.querySelector(s), B=window.BOOK, pages=B.pages, last=pages.length-1;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let page=0,mode='',sound=false,ctx,observer,turn=0;
function el(tag,cl,text){
 const e=document.createElement(tag);
 if(cl)e.className=cl;
 if(text!=null)e.textContent=text;
 return e;
}
function button(text,fn,primary=true){
 const b=el('button',primary?'primary':'',text);
 b.onclick=fn;
 if(primary)b.insertAdjacentHTML('beforeend','<svg><use href="#icon-right"/></svg>');
 return b;
}
function art(p){
 const f=el('figure','art'),img=el('img');
 if(p.collage){
  f.classList.add('mosaic');
  for(const person of pages.slice(0,4))f.append(art(person));
  return f;
 }
 img.alt=p.name;img.src=p.image;
 if(p.panel){
   f.classList.add('panel');
   f.style.setProperty('--offset',[-.45,-101.5,-202.45][p.panel-1]+'%');
 }
 if(p.pos)f.style.setProperty('--pos',p.pos);
 f.append(img);return f;
}
function label(p,i){
 return '第'+'一二三四五六七'[i]+'章　'+(i<4?p.name+' · ':'')+p.role;
}
function chime(){
 if(!sound||!ctx)return;
 const t=ctx.currentTime;
 const buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.32),ctx.sampleRate);
 const a=buffer.getChannelData(0);
 for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/a.length)*.1;
 const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();src.buffer=buffer;filter.type='bandpass';
 filter.frequency.setValueAtTime(500,t);filter.frequency.exponentialRampToValueAtTime(4100,t+.3);
 src.connect(filter).connect(ctx.destination);src.start();
}
$('#sound').onclick=async()=>{
 try{
  if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();
  await ctx.resume();sound=!sound;
  $('#sound').setAttribute('aria-pressed',String(sound));
  $('#sound').setAttribute('aria-label',sound?'关闭翻页声':'开启翻页声');chime();
 }catch(e){$('#sound').hidden=true}
};
function show(target){
 streetObserver?.disconnect();mode=target;
 if(target==='cover')document.documentElement.classList.remove('direct-chapter');
 if(target!=='story') $('#edition').hidden=true;
 document.querySelectorAll('video').forEach(v=>v.pause());
 $('#type').hidden=target!=='story';
 $('#sound').hidden=target==='story';
 $('#outline').hidden=target==='cover';
 document.querySelectorAll('main').forEach(m=>m.hidden=m.id!==target);
 document.body.classList.toggle('reading',target==='story');
 $('#home span').textContent=target==='cover'?'返回老红书':'返回封面';
 $('#home').setAttribute('aria-label',$('#home span').textContent);
 $('#home use').setAttribute('href',target==='cover'?'#icon-right':'#icon-home');
 $('#home svg').classList.toggle('reverse',target==='cover');
 $('#exitReader').hidden=target==='cover';
 window.scrollTo(0,0);
}
const colors=['#e7d4ab','#ecb494','#d8bfcb','#b7d2c1','#eac27f','#acc9cc'];
pages.forEach((p,i)=>{
 const b=button('',()=>openPage(i),false);
 b.style.setProperty('--tag',colors[i%colors.length]);
 b.append(el('span','',p.short||p.name));b.setAttribute('aria-label',p.name);
 $('#tags').append(b);
});
function openPage(i,animate=true){
 i=Math.min(last,Math.max(0,i));
 if(mode==='library'&&i===page&&animate)return;
 const oldPage=page,leaves=$('#leaves'),old=leaves.lastElementChild;
 const flip=animate&&mode==='library'&&old&&!reduce.matches;
 if(animate)chime();page=i;show('library');observer?.disconnect();
 const token=++turn;
 const p=pages[i],leaf=el('section','leaf'),copy=el('div','copy');
 copy.append(el('div','kicker',label(p,i)),el('h2','',p.title),el('p','',p.intro));

 copy.append(button('阅读本章',()=>read(i)));
 leaf.append(i===0?streetCover():i===1?art({name:p.name,image:'wang/cover.webp'}):i===2?art({name:p.name,image:'hong/cover.webp'}):i===3?art({name:p.name,image:'cony/reading.webp'}):art(p),copy);
 if(flip){
  old.getAnimations().forEach(a=>a.cancel());old.style.cssText='';
  leaves.replaceChildren(old,leaf);old.inert=true;
  const forward=i>oldPage,target=forward?old:leaf;
  target.style.zIndex='1';target.style.pointerEvents='none';
  const frames=[{transform:'rotateY(0)',boxShadow:'none'},{transform:'rotateY(-93deg)',boxShadow:'20px 10px 38px #422d1f63'}];
  const motion=target.animate(forward?frames:frames.reverse(),{duration:510,easing:'cubic-bezier(.24,.6,.28,1)',fill:'both'});
  motion.onfinish=()=>{if(turn===token){motion.cancel();old.remove();leaf.style.cssText=''}};
 }else leaves.replaceChildren(leaf);
 [...$('#tags').children].forEach((b,k)=>b.setAttribute('aria-current',String(k===i)));
 $('#counter').textContent=String(i+1).padStart(2,'0')+'  /  '+String(last+1).padStart(2,'0');
 $('#prev').disabled=i===0;
 $('#next').firstChild.nodeValue=i===last?'合卷':'下一页';
}
const contents=$('#contents'), zoom=$('#zoom');
for (const dialog of [contents,zoom]){
 dialog.querySelector('.dismiss').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const b=dialog.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
 });
}
const number=n=>String(n).padStart(2,'0');
pages.forEach((p,i)=>{
 const item=button('',()=>{contents.close();read(i)},false);
 item.append(el('em','',number(i+1)),el('b','',p.title),el('small','',i<4?p.name:p.role));
 contents.querySelector('nav').append(item);
});
$('#outline').onclick=()=>{
 [...contents.querySelectorAll('nav button')].forEach((b,i)=>b.setAttribute('aria-current',String(page===i)));
 contents.showModal();
};
$('#type').onclick=()=>{
 const big=document.body.classList.toggle('large');
 $('#type').setAttribute('aria-pressed',String(big));
 $('#type').setAttribute('aria-label',big?'恢复字号':'放大字号');
 $('#type').textContent=big?'小':'大';
 progress();
};
function enlarge(src,desc){
 const img=zoom.querySelector('img');
 img.src=src;img.alt=desc;zoom.showModal();
}
function original(n,label){
 const b=button(label,()=>enlarge('figure-'+n+'.png',label),false);
 b.className='source';return b;
}
function switcher(title,labels,draw){
 const fig=el('figure','data'), choices=el('div','choices'),plot=el('div','plot');
 fig.append(el('h3','',title),choices,plot);
 function select(i){
  [...choices.children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
  plot.replaceChildren();draw(plot,i);
 }
 labels.forEach((t,i)=>choices.append(button(t,()=>select(i),false)));
 select(0);return fig;
}
function bar(value,max,label,digits=2){
 const row=el('div','barRow'),track=el('div','track'),fill=el('span');
 fill.style.width=(value*100/max)+'%';
 track.append(fill);row.append(track,el('strong','',value.toFixed(digits)+label));
 return row;
}
function frequency(){
 const fig=switcher('受访老年人多久发布一次短视频？',['占比','人数'],(plot,unit)=>{
  const counts=[496,397,552,468,79],pct=[24.90,19.93,27.71,23.49,3.97];
  ['从不发','很少发','偶尔发','经常发','总是发'].forEach((name,k)=>{
   const label=el('div','cat',name);
   label.append(el('small','',['从未发布','约半年到一年一次','约三个月到半年一次','几乎每周','几乎每天'][k]));
   plot.append(label,unit?bar(counts[k],600,' 人',0):bar(pct[k],30,'%'));
  });
 });
 fig.append(el('figcaption','','来源　《老年人情感关怀与短视频使用价值研究报告》图 3'),original(1,'查看发布频率原图'));
 return fig;
}
function social(){
 const groups=[
  [['每天多次',31.76,31.94],['几乎每天一次',30.90,31.85],['每周三四次或更少',23.24,26.61]],
  [['120 分钟以上',37.68,38.66],['61–120 分钟',31.43,31.01],['31–60 分钟',29.73,30.71],['30 分钟以内',28.02,29.80]],
  [['3 年以上',45.78,46.23],['一年到三年',28.51,29.43],['一年以内',22.69,24.13]]
 ];
 const fig=switcher('认为结交新朋友的机会增加的预测比例',['使用频率','使用时长','使用年限'],(plot,i)=>{
  const key=el('div','key');
  key.append(el('span','','使用短视频'),el('span','','使用抖音'));
  plot.append(key);
  for(const [name,x,y] of groups[i]){
   const a=bar(x,50,'%'),b=bar(y,50,'%');
   a.setAttribute('aria-label','使用短视频 '+x+'%');b.setAttribute('aria-label','使用抖音 '+y+'%');
   b.classList.add('second');plot.append(el('div','cat',name),a,b);
  }
 });
 fig.append(el('figcaption','','来源　《从线上到线下：老年人短视频使用与线下社会参与》图 3.18。图中为预测比例，不能据此推断因果关系。'),
 original(2,'查看频率表'),original(3,'查看完整原图'));
 return fig;
}
function clip(id,person,desc){
 const figure=el('figure','clip'),v=el('video');
 v.controls=true;v.playsInline=true;v.preload='none';v.poster=id+'-0.webp?v=lens3';v.src='v'+id+'.mp4';
 v.setAttribute('aria-label',person+' · '+desc);
 v.onplay=()=>document.querySelectorAll('video').forEach(o=>{if(o!==v)o.pause()});
 figure.append(v);return figure;
}
function album(person,files,heading){
 const fig=el('figure','album'), strip=el('div','strip'),caption=el('figcaption'),index=el('span');
 for(const [i,file] of files.entries()){
  const img=el('img'),b=button('',()=>enlarge(img.src,img.alt),false);
  img.alt=person+'的笔记照片 '+(i+1);img.loading='lazy';img.src=file+'.jpg?v=lens3';
  b.append(img);strip.append(b);
 }
 const current=()=>Math.round(strip.scrollLeft/(strip.clientWidth||1));
 function move(n){strip.scrollTo({left:(current()+n)*strip.clientWidth,behavior:reduce.matches?'instant':'smooth'})}
 const prev=button('←',()=>move(-1),false),next=button('→',()=>move(1),false);
 prev.setAttribute('aria-label','上一张');next.setAttribute('aria-label','下一张');
 function update(){
  const i=current();prev.disabled=i<=0;next.disabled=i>=files.length-1;
  index.textContent=number(i+1)+' / '+number(files.length);
 }
 strip.onscroll=update;update();
 caption.append(prev,index,next);
 if(heading)fig.append(el('h3','album-hint',heading));
 fig.append(strip,caption);return fig;
}
const inserts={
 4:()=>clip(5,'武汉坨姐','江汉路夜游'),
 13:()=>clip(2,'武汉坨姐','江汉关大楼下'),
 19:()=>wangBakery(),
 25:()=>clip(4,'力量举王阿姨','变式训练'),
 28:()=>clip(8,'力量举王阿姨','转身摸脚'),
 43:()=>album('60后红姐',['1-0','1-1','1-2','6-0','6-1','6-2']),
 65:()=>album('Cony姐姐',['3-0','3-1','3-2','3-3','7-0'],'翻看 Cony 姐姐的笔记照片'),
 92:frequency,116:social
};
const quotes=[2,10,43,59,64,71,77,102,122];
const edition=button('文字版',()=>{
 illustrated[page]=!illustrated[page];
 read(page);
},false);
edition.id='edition';edition.hidden=true;
$('#outline').before(edition);
const scrollStories=[window.streetStory,window.wangStory,window.hongStory,window.conyStory];
const illustrated=scrollStories.map(Boolean);
function read(i){
 const p=pages[i];page=i;chime();show('story');
 const hasScroll=!!scrollStories[i];
 const walk=hasScroll&&illustrated[i];
 edition.hidden=!hasScroll;
 edition.textContent=walk?'文字版':'长卷版';
 $('.bar b').textContent=number(i+1)+' / 07';
 const article=$('article'),text=el('div','text');
 article.classList.toggle('walk',walk);
 article.classList.toggle('cony',walk&&i===3);
 article.classList.toggle('hong',walk&&i===2);
 if(!walk)text.append(el('div','kicker',label(p,i)),el('h2','',p.title));
 for(const [id,body] of Object.entries(p.body)){
  if(walk&&(i!==0||Number(id)<=14))continue;
  const n=Number(id),para=el('p','passage',i===0?body.split('\n\n').map(t=>t.replaceAll('\n','')).join('\n\n'):body);
  para.dataset.line=id;
  if(quotes.includes(n))para.classList.add('quote');
  if([105,106].includes(n))para.classList.add('comment');
  if([7,24,31,44,49,65,69,80,83,95,104,119].includes(n))para.classList.add('pause');
  if(n===86){
   const aside=el('aside','policy');
   aside.append(el('b','','政策摘记　/　乐享银龄'),para);text.append(aside);
  }else text.append(para);
  if(inserts[n])text.append(inserts[n]());
 }
 const end=el('div','ending');
 end.append(button(i===last?'合卷 · 回到封面':'下一章 · '+(pages[i+1].name),()=>i===last?home():read(i+1)),
 button('返回书页',back,false));
 text.append(end);
 const scene=walk?scrollStories[i](p):art(p);
 article.replaceChildren(scene,text);
 if(walk&&i===0) bindStreet(article);
 article.focus({preventScroll:true});window.scrollTo(0,0);progress();observer?.disconnect();
 if('IntersectionObserver' in window&&!reduce.matches){
  observer=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}
  }));
  article.querySelectorAll('.text figure,.text aside,.text .quote,.cony-reveal,.hong-reveal,.wang-reveal').forEach(e=>observer.observe(e));
 }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('video').forEach(v=>v.pause())});

function progress(){
 if(mode!=='story')return;
 const len=document.documentElement.scrollHeight-innerHeight;
 $('#progress').style.transform='scaleX('+Math.min(1,len>0?Math.max(0,scrollY/len):1)+')';
}
function back(){chime();openPage(page,false)}
function home(){observer?.disconnect();chime();show('cover')}
document.title=B.title+'｜'+B.series;
const compactCover=matchMedia('(max-width:600px)');
function chooseCover(){
 const src=compactCover.matches&&B.cover==='ill-cover.webp'?'fast/cover.webp':B.cover;
 $('.sky').style.setProperty('--hero','url("'+src+'")');
}
chooseCover();
compactCover.addEventListener?.('change',chooseCover);
$('h1').textContent=B.title;$('.eyebrow').textContent=B.subtitle;
$('.heading p').textContent='';
function exitReader(){if(parent===window){location.href='./index.html';return}parent.postMessage('laohongshu:close-report','*')}
$('#exitReader').onclick=exitReader;
$('#home').onclick=()=>mode==='cover'?exitReader():home();$('#back').onclick=back;
$('#start').onclick=()=>openPage(0);
$('#prev').onclick=()=>openPage(page-1);
$('#next').onclick=()=>page===last?home():openPage(page+1);
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);
addEventListener('keydown',e=>{
 if($('dialog[open]'))return;
 if(e.key==='Escape')mode==='story'?back():home();
 if(mode==='library'&&['ArrowLeft','ArrowRight'].includes(e.key))openPage(page+(e.key==='ArrowLeft'?-1:1));
});
let touch;
$('#shelf').addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
$('#shelf').addEventListener('touchend',e=>{
 if(!touch)return;
 const t=e.changedTouches[0],dx=t.clientX-touch.clientX,dy=t.clientY-touch.clientY;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)openPage(page+(dx<0?1:-1));
 touch=null;
},{passive:true});
if(location.hash==='#tuojie')read(0);
else if(location.hash==='#wang')read(1);
else if(location.hash==='#hong')read(2);
else if(location.hash==='#cony')read(3);
else show('cover');

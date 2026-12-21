'use strict';

function conyStory(person){
 const shell=el('div','walk-shell');
 const paper=el('section','cony-paper');
 paper.setAttribute('aria-label','Cony姐姐 · 退休写作');
 const art=(name,alt='')=>{
  const img=el('img',name==='book'?'c-binding':'c-'+name);
  img.alt=alt;
  img.decoding='async';
  if(name!=='title')img.loading='lazy';
  const small=(name==='camera'||name==='talk')&&matchMedia('(max-width:600px)').matches;
  img.src='cony/'+name+(small?'-sm':'')+'.webp';
  return img;
 };
 function group(cls,...items){
  const block=el('div',cls);
  block.append(...items);
  paper.append(block);
  return block;
 }
 function line(id,accent){
  const p=el('p');
  p.dataset.line=id;
  const text=person.body[id],at=accent?text.indexOf(accent):-1;
  if(at<0)p.textContent=text;
  else p.append(text.slice(0,at),el('strong','',accent),text.slice(at+accent.length));
  paper.append(p);
  return p;
 }
 function quote(id,breakAt,cls,...items){
  const q=el('blockquote');
  const str=person.body[id];
  q.append(str.slice(0,breakAt),el('br'),str.slice(breakAt));
  q.dataset.line=id;
  group('c-quote cony-reveal '+cls,...items,q);
 }
 const mast=el('h2');
 mast.append(art('title','真实 真诚'));
 paper.append(mast);
 line(57,'流量密码');
 line(58,'自己想到的东西');
 quote(59,6,'c-opener',art('novel'),art('phone'));
 group('c-steel',art('plant'));
 line(60,'自己的生活');
 const photos=group('c-photos cony-reveal');
 for(const [key,label] of [['diploma','毕业典礼'],['school','在大学任教'],['office','从事企业管理']]){
  const img=art(key,label);
  const b=button('',()=>enlarge(img.src,label),false);
  b.setAttribute('aria-label','放大插画 · '+label);
  b.append(img);photos.append(b);
 }
 line(61,'“我的想法就还是要练我的笔。”');
 line(62,'“网感”');
 group('c-desk',art('books'),art('think'));
 line(63,'“因为我清楚我想要什么”');
 line(64,'“真实、真诚。”');
 const spread=group('c-spread');
 spread.append(art('pen'),art('hello'),conyPages(art));
 group('c-writing',art('pencil'));
 line(65,'写作不能只有输出，还得不断从生活中获得新的感受。');
 const photo=group('c-filming',art('camera','丈夫举起手机，为坐在书桌旁的 Cony 姐姐拍摄'),art('clock'),art('family'));
 addShutter(photo,person.body[67]);
 line(67,'他们是配角，我是主角。');
 group('c-reply',art('chat'));
 line(68,'与评论区和谐共处');
 const voices=group('c-voices cony-reveal',art('talk','Cony 姐姐站在对话气泡中，手持纸笔'),art('people'),art('mobile'));
 addVoices(voices,person.body);
 line(69,'“我不想被捆绑，我就是想做一个自由人。”');
 line(70,'“主要是对得起自己良心。”');
 group('c-gift',art('bow'));
 quote(71,7,'c-alone');
 line(72,'网络为她搭起了新的桥梁，却没有取代原本的生活。');
 group('c-suitcase',art('trip'));
 const notes=el('details','c-notes');
 notes.append(el('summary','','翻看 Cony 姐姐的笔记照片'));
 notes.ontoggle=()=>{
  if(notes.open&&!notes.querySelector('figure'))notes.append(inserts[65]());
 };
 paper.append(notes);
 shell.append(paper);
 return shell;
}

function conyPages(art){
 const pages=[['reading','阅读'],['podcast','听播客'],['cinema','看电影'],['gallery','看展览'],['stage','看演出']];
 const fig=el('figure','c-book');
 fig.setAttribute('aria-label','Cony 姐姐的生活图册');
 let current=0,start=null,swiped=false;
 const surface=button('',()=>{if(!swiped)go(current+1)},false);
 surface.className='c-sheet';
 surface.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight');
 const frames=pages.map(([name,alt])=>{
  const page=el('span','c-leaf');
  page.append(art(name,alt));
  surface.append(page);
  return page;
 });
 const hint=el('figcaption','','点击画面翻页');
 const status=el('span');
 status.setAttribute('aria-live','polite');
 hint.append(status);
 fig.append(art('book'),surface,hint);
 function go(index){
  const forward=index>current;
  index=(index+pages.length)%pages.length;
  const old=current;
  current=index;
  const turning=frames[forward?old:index];
  frames.forEach((f,i)=>{
   f.getAnimations?.().forEach(a=>a.cancel());
   f.style.visibility=i===index?'visible':'hidden';
   f.setAttribute('aria-hidden',String(i!==index));
  });
  if(index!==old){
   chime();
   if(!reduce.matches&&turning.animate){
    const flip=[
     {transform:'rotateY(0deg)',filter:'brightness(1)'},
     {transform:'rotateY(-55deg)',filter:'brightness(.9)',offset:.62},
     {transform:'rotateY(-94deg)',filter:'brightness(.67)'}
    ];
    const timing={duration:450,easing:'ease-in-out'};
    turning.animate(flip.map(f=>({...f,zIndex:2,visibility:'visible'})),{...timing,direction:forward?'normal':'reverse'});
    if(!forward)frames[old].animate([{visibility:'visible'},{visibility:'visible'}],timing);
   }
  }
  surface.setAttribute('aria-label',pages[index][1]+'，'+(index===pages.length-1?'返回第一页':'翻到下一页'));
  status.textContent=number(index+1)+' / '+number(pages.length);
 }
 surface.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null;swiped=false};
 surface.ontouchcancel=()=>{start=null};
 surface.ontouchend=e=>{
  if(!start)return;
  const t=e.changedTouches[0],dx=t.clientX-start.clientX,dy=t.clientY-start.clientY;
  start=null;
  if(Math.abs(dx)>35&&Math.abs(dx)>1.4*Math.abs(dy)){
   swiped=true;
   go(current+(dx<0?1:-1));
  }
 };
 surface.onpointerdown=()=>{swiped=false};
 fig.onkeydown=e=>{
  swiped=false;
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();
   go(current+(e.key==='ArrowRight'?1:-1));
  }
 };
 go(0);
 return fig;
}

function addShutter(scene,paragraph){
 const trigger=button('点手机拍张照',()=>{
  const open=print.hidden;
  print.hidden=!open;
  trigger.setAttribute('aria-expanded',String(open));
  trigger.textContent=open?'收起照片':'点手机拍张照';
 },false);
 trigger.className='c-shutter';
 trigger.setAttribute('aria-expanded','false');
 const print=el('figure','c-print');
 print.hidden=true;
 const portrait=scene.querySelector('.c-camera').cloneNode();
 portrait.alt='镜头里的 Cony 姐姐';
 print.append(portrait,el('figcaption','',paragraph.match(/“[^”]+”/g).pop()));
 scene.append(trigger,print);
}

function addVoices(scene,body){
 const line=el('blockquote','c-answer');
 line.setAttribute('aria-live','polite');
 line.hidden=true;
 scene.append(el('small','c-question','点气泡读她的话'),line);
 const topics=[['写作',61],['自由',69],['广告',70],['朋友',71]];
 const bubbles=topics.map(([title,id])=>{
  const quotes=body[id].match(/“[^”]+”/g);
  const bubble=button(title,()=>{
   const open=bubble.getAttribute('aria-pressed')!=='true';
   bubbles.forEach(btn=>btn.setAttribute('aria-pressed',String(open&&bubble===btn)));
   line.hidden=!open;
   line.textContent=open?quotes[quotes.length-1]:'';
  },false);
  bubble.className='c-bubble';
  bubble.setAttribute('aria-pressed','false');
  scene.append(bubble);
  return bubble;
 });
}

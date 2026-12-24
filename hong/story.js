'use strict';

// Keep the long scroll and the text edition on the same manuscript.
function hongStory(person){
 const shell=el('div','walk-shell');
 const paper=el('section','silver-paper');
 paper.setAttribute('aria-label','红姐 · 第二人生');
 shell.append(paper);
 const sizes={"title":[1080,390],"road":[867,52],"phone":[123,185],"step":[73,171],"film":[82,166],"birth":[816,356],"shoot":[1080,2242],"ribbon":[853,350],"comb":[76,104],"portrait":[96,91],"mirror":[65,117],"daughter":[1080,2210],"silver":[204,486],"sad":[284,182],"chat":[123,92],"like":[84,85],"pen":[82,109],"how":[728,634],"family":[110,106],"pics":[157,124],"pair":[99,109],"bloom":[810,393],"ticket":[82,87],"work":[1080,440],"print":[139,137],"life":[1080,528],"bag":[91,78],"mother":[262,678],"girl":[266,675],"album":[83,101],"generations":[150,91]};
 function art(key,alt=''){
  const img=el('img','h-'+key);
  [img.width,img.height]=sizes[key];
  img.alt=alt;
  img.decoding='async';
  if(key!=='title')img.loading='lazy';
  const small=['daughter','shoot','work','life'].includes(key)&&matchMedia('(max-width:600px)').matches;
  img.src='hong/'+key+(small?'-sm':'')+'.webp';
  return img;
 }
 function add(cls,...nodes){
  const group=el('div',cls);
  group.append(...nodes);
  paper.append(group);
  return group;
 }
 function copy(id,block=0,...phrases){
  const p=el('p');
  p.dataset.copy=id+'.'+block;
  const str=person.body[id].split('\n\n')[block];
  let pos=0;
  for(const phrase of phrases){
   const at=str.indexOf(phrase,pos);
   if(at<0)continue;
   p.append(str.slice(pos,at),el('strong','',phrase));
   pos=at+phrase.length;
  }
  p.append(str.slice(pos));
  paper.append(p);
  return p;
 }
 function card(name,id,block,first,accent){
  const text=accent?copy(id,block,accent):copy(id,block);
  if(first){
   const a=text.firstChild;
   a.splitText(first).before(el('br'));
  }
  add('h-card frame-'+name+' hong-reveal',art(name),text);
 }
 const title=el('h2');
 title.append(art('title',person.title));paper.append(title);
 copy(39,0,'原来白发和老去也可以是一种力量','漂亮、自信、保持积极');
 add('h-intro hong-reveal',art('road'),art('film'),art('phone'),art('step'));
 copy(40,0,'出于对她的爱','不想留下遗憾');
 add('h-ends',art('album'),art('generations'));
 copy(41,0,'在爱中慢慢延续下来');
 card('birth',42,0,10);
 const shoot=add('h-camera',art('shoot','女儿在树影下举起手机，给一身黑衣的红姐拍照'));
 hongAlbum(shoot,shell);
 card('ribbon',43,0,7,'第二人生');
 add('h-left',art('comb'));
 copy(44,0,'不太愿意面对');
 copy(45);
 add('h-right',art('portrait'));
 copy(45,1,'生活没有标准答案，尽情地做自己吧。');
 add('h-conversation',art('daughter','女儿陪母亲坐着说话，银发从画面中流过'),art('mirror'),art('silver','红姐迈步走在银发上'),art('sad'));
 copy(46,0,'质疑','自洽');
 add('h-right',art('chat'));
 copy(46,1,'好评还是居多的');
 add('h-left',art('like'));
 copy(47);
 add('h-right',art('pen'));
 paper.append(hongWorkflow(art));
 add('h-left',art('family'));
 copy(47,1,'顺手');
 add('h-right',art('pics'));
 copy(48,0,'出镜和分享');
 copy(48,1,'乐于参与的日常');
 add('h-left',art('pair'));
 card('bloom',48,2);
 copy(49,0,'新的机会');
 add('h-left',art('ticket'));
 copy(49,1);
 add('h-band hong-reveal',art('work','女儿整理照片，红姐在摄影棚里尝试新造型'));
 copy(49,2,'母亲的兴趣','生活状态','新角色');
 add('h-right',art('print'));
 copy(50);
 copy(50,1,'打扮自己','积极地安排生活');
 add('h-band hong-reveal',art('life','母女各自享受在咖啡馆读书和休息的时光'));
 copy(51,0,'独立的生活和喜好');
 add('h-left',art('bag'));
 copy(52,0,'爱的见证','几代女性共同的印记');
 add('h-together hong-reveal',art('mother','红姐'),art('girl','挽着母亲同行的女儿'));
 return shell;
}

function hongAlbum(scene,shell){
 const dialog=el('dialog','h-album');
 dialog.setAttribute('aria-label','红姐的笔记照片');
 const close=button('关闭 ×',()=>dialog.close(),false);
 close.className='dismiss';
 const bar=el('div','dialogTop');
 bar.append(el('b','','女儿镜头里的红姐'),close);
 dialog.append(bar);
 const camera=button('',()=>{
  if(!dialog.querySelector('.album'))dialog.append(inserts[43]());
  dialog.showModal();
 },false);
 camera.className='h-shutter';
 camera.setAttribute('aria-haspopup','dialog');
 camera.append(el('span','','点手机看照片'));
 scene.append(camera);
 shell.append(dialog);
 dialog.onclick=e=>{
  if(e.target!==dialog)return;
  const rect=dialog.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
 };
 dialog.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();
   dialog.querySelectorAll('figcaption button')[e.key==='ArrowRight'?1:0].click();
  }
 };
}

function hongWorkflow(art){
 const flow=el('figure','h-workflow');
 const ring=el('div','h-ring');
 ring.append(art('how'));
 const info=el('figcaption');
 info.setAttribute('aria-live','polite');
 const steps=[
  ['选题','母女俩出门玩，遇到有意思的事，就有了新选题。'],
  ['拍摄','女儿给母亲拍照，红姐也会转过镜头为女儿留影。'],
  ['修图','女儿从拍好的照片中挑选、修图。'],
  ['剪辑','女儿负责剪辑。抖音上的照片常配着背景音乐。'],
  ['发布','女儿把作品发到社交平台，在小红书上多写些生活感受。']
 ];
 const center=el('div','h-center');
 center.append(el('span','','点击图标'),el('span','','查看分工'));
 ring.append(center);
 const keys=steps.map(([title,desc],i)=>{
  const key=button('',()=>{
   const active=key.getAttribute('aria-pressed')!=='true';
   keys.forEach(k=>k.setAttribute('aria-pressed',String(active&&k===key)));
   center.replaceChildren(el('span','',active?number(i+1)+' / 05':'点击图标'),el('span','',active?title:'查看分工'));
   info.textContent=active?desc:'';
  },false);
  key.setAttribute('aria-pressed','false');
  key.append(el('span','',title));
  ring.append(key);
  return key;
 });
 flow.append(ring,info);
 return flow;
}

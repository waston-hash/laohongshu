'use strict';

function hongStory(person){
 const shell=el('div','walk-shell');
 const paper=el('section','silver-paper');
 paper.setAttribute('aria-label','红姐 · '+person.title);
 shell.append(paper);
 const sizes={"title":[1080,390],"road":[860,52],"phone":[123,185],"step":[72,171],"film":[86,165],"print":[146,137],"ribbon":[849,347],"birth":[800,361],"silver":[204,486],"chat":[123,92],"sad":[282,180],"portrait":[96,91],"generations":[150,91],"how":[728,634],"comb":[65,117],"ticket":[91,87],"mother":[259,681],"girl":[265,673],"shoot":[1080,2289],"daughter":[1080,2387],"work":[1080,592],"life":[1080,645],"link":[1080,720]};
 function art(key,alt=''){
  const img=el('img','h-'+key);
  [img.width,img.height]=sizes[key];
  img.alt=alt;
  img.decoding='async';
  if(key!=='title')img.loading='lazy';
  const small=['daughter','shoot','work','life'].includes(key)&&matchMedia('(max-width:600px)').matches;
  img.src='hong/plates/'+key+(small?'-sm':'')+'.webp';
  return img;
 }
 function add(cls,...nodes){
  const group=el('div',cls);
  if(['h-left','h-right','h-ends'].includes(cls))group.classList.add('hong-reveal');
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
 copy(39,0,'原来白发和老去也可以是一种力量','自信、积极');
 add('h-intro hong-reveal',art('road'),art('film'),art('phone'),art('step'));
 copy(40,0,'不想留下遗憾');
 add('h-right',art('generations'));
 copy(41,0,'慢慢延续下来');
 card('birth',42,0,7);
 const shoot=add('h-camera',art('shoot','女儿在树影下举起手机，给一身黑衣的红姐拍照'));
 hongAlbum(shoot,shell);
 card('ribbon',43,0,7,'第二人生');
 add('h-left',art('comb'));
 copy(44,0,'不太愿意面对');
 copy(45,0,'我有点没有办法面对自己完全白头发的样子。');
 add('h-right',art('portrait'));
 copy(45,1,'解开了心结');
 add('h-conversation',art('daughter','女儿陪母亲坐着说话，银发间嵌着红姐年轻时的照片'),art('silver','红姐迈步走在银发上'),art('sad'));
 paper.querySelector('.h-silver').classList.add('hong-reveal');
 copy(46);
 copy(46,1,'群众的眼睛是雪亮的，好评还是居多的。');
 copy(47,0,'女儿操盘');
 add('h-right',art('chat'));
 paper.append(hongWorkflow(art));
 copy(49,0,'新的机会');
 add('h-left',art('ticket'));
 copy(49,1);
 add('h-band hong-reveal',art('work','女儿整理照片，红姐在摄影棚里尝试新造型'));
 copy(49,2);
 add('h-right',art('print'));
 copy(50,0,'看见、得到认可');
 copy(50,1,'感到开心');
 add('h-band hong-reveal',art('life','女儿给绿植浇水，红姐在一旁的画面里喝茶'));
 copy(51);
 copy(52,0,'爱的见证','爱与牵挂');
 add('h-together hong-reveal',art('link'),art('mother','红姐'),art('girl','和母亲并肩同行的女儿'));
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
 const focus=el('i','h-focus');
 focus.setAttribute('aria-hidden','true');
 const camera=button('',()=>{
  if(scene.classList.contains('capturing')||dialog.open)return;
  if(!dialog.querySelector('.album')){
   dialog.append(inserts[43]());
   dialog.querySelector('img').loading='eager';
  }
  const reveal=()=>{
   scene.classList.remove('capturing');
   if(!camera.isConnected||!camera.getClientRects().length||document.querySelector('dialog[open]'))return;
   dialog.showModal();
   dialog.querySelector('.strip').scrollLeft=0;
  };
  if(reduce.matches){reveal();return}
  scene.classList.add('capturing');
  setTimeout(reveal,620);
 },false);
 camera.className='h-shutter';
 camera.setAttribute('aria-haspopup','dialog');
 camera.append(el('span','','点击手机为红姐拍照'));
 scene.append(focus,camera);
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
 const flow=el('figure','h-ring hong-reveal');
 flow.setAttribute('aria-label','女儿的创作流程');
 const diagram=art('how');
 // Only hide the diagram before entry if the reader can trigger and animate it.
 if('IntersectionObserver' in window && !reduce.matches && window.CSS?.registerProperty &&
    CSS.supports('mask-image','conic-gradient(black, transparent)')){
  flow.classList.add('h-sweep');
  diagram.loading='eager';
 }
 flow.append(diagram);
 for(const step of ['选题','拍摄','修图','剪辑','发布']){
  flow.append(el('span','',step));
 }
 return flow;
}

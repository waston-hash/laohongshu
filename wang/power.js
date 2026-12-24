'use strict';

// The artwork uses the PSD's own coordinates. Text flows between scenes.
const wangLayers={"bread":[55,524,277,280],"loaf":[952,468,123,92],"rank":[220,1130,609,306],"record":[768,1280,169,159],"muscle":[-11,1442,89,91],"rack":[959,1844,116,91],"log":[1,2334,93,89],"gym":[117,2407,807,530],"dead":[254,2394,504,485],"bench":[218,2470,583,424],"squat":[250,2532,505,352],"play":[4,2969,64,83],"tripod":[889,3226,191,115],"cap":[-7,3502,111,73],"laptop":[977,3769,107,101],"wall":[170,3868,745,492],"produce":[213,3906,653,442],"share":[197,3868,712,472],"shoot":[259,3963,522,377],"wash":[977,4635,93,88],"house":[-28,5043,151,89],"chat":[998,5410,78,98],"strength":[145,5519,778,233],"bar":[-11,6182,119,72],"walk":[964,6392,108,112],"send":[31,6589,434,462],"one":[488,6881,236,133],"two":[289,7284,397,130],"three":[352,7813,211,132],"post":[755,6947,270,470],"view":[5,7450,525,295],"train":[639,7683,394,543],"talk":[3,8299,128,97],"fan":[695,8757,397,255],"bubble":[169,8766,507,228],"fans":[41,9363,245,224],"again":[291,9395,498,214],"seed":[968,9956,100,120],"finish":[237,10267,617,320],"shoe":[623,10501,267,99],"title":[0,0,1080,340],"river":[0,6170,1080,2950]};
function wangArt(key,alt=''){
 const img=el('img','w-'+key);
 const [, ,w,h]=wangLayers[key];
 img.width=w;img.height=h;img.alt=alt;
 img.decoding='async';
 if(key!=='title')img.loading='lazy';
 img.src='wang/'+key+'.webp';
 return img;
}
function wangPlace(parent,key,y0,height,alt=''){
 const [x,y,w]=wangLayers[key],img=wangArt(key,alt);
 Object.assign(img.style,{left:x/10.8+'%',top:100*(y-y0)/height+'%',width:w/10.8+'%'});
 parent.append(img);
 return img;
}
function wangDialog(trigger,baking){
 const modal=el('dialog','movie w-movie');
 const title=baking?'王阿姨做面包':'王阿姨的训练日常';
 modal.setAttribute('aria-label',title);
 const top=el('div','dialogTop'),dismiss=button('关闭 ×',()=>modal.close(),false);
 dismiss.className='dismiss';
 top.append(el('b','',title),dismiss);
 modal.append(top);
 const pane=el('div'),switches=[];
 let active=-1;
 function showFilm(i){
  if(i!==active){
   pane.querySelector('video')?.pause();
   if(baking){
    const clipBox=el('figure','clip'),video=el('video');
    video.setAttribute('aria-label',title);
    video.controls=true;video.playsInline=true;video.setAttribute('webkit-playsinline','');
    video.poster='wang/bake.jpg';video.src='wang/bread.mp4';
    clipBox.append(video);pane.replaceChildren(clipBox);
   }else pane.replaceChildren(inserts[i===0?25:28]());
   active=i;
   switches.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   const video=pane.querySelector('video');
   video.addEventListener('error',()=>{
    if(pane.contains(video)&&!pane.querySelector('a')){
     const link=el('a','','视频加载失败，点此单独打开');
     link.href=video.src;pane.append(link);
    }
   });
  }
  const video=pane.querySelector('video');
  if(video.error)video.load();
  if(video.ended)video.currentTime=0;
  video.play().catch(()=>{ /* Leave native controls available for tap-to-play browsers. */ });
 }
 if(!baking){
  const nav=el('div','w-clips');
  ['变式训练','转身摸脚'].forEach((name,i)=>{
   const b=button(name,()=>showFilm(i),false);
   switches.push(b);nav.append(b);
  });
  modal.append(nav);
 }
 modal.append(pane);
 trigger.setAttribute('aria-haspopup','dialog');
 trigger.onclick=()=>{
  if(!modal.isConnected)trigger.after(modal);
  modal.showModal();showFilm(Math.max(0,active));
 };
 modal.onclose=()=>pane.querySelector('video')?.pause();
 modal.onclick=e=>{if(e.target===modal)modal.close()};
}
function wangBakery(){
 const watch=el('button','w-bakery');
 const label=el('span');
 label.append(el('b','','点击观看王阿姨做面包'));
 watch.append(wangArt('bread'),label,el('i'));
 wangDialog(watch,true);
 return watch;
}

function wangFlip(training){
 const frames=training?[['squat','深蹲'],['bench','卧推'],['dead','硬拉']]:
  [['share','家庭群分享'],['shoot','王阿姨自己拍摄'],['produce','一家人协作']];
 const y=training?2340:3820,h=training?620:580;
 const wrap=el('figure','w-flip wang-reveal'),stage=el('button','w-stage');
 stage.style.aspectRatio='1080 / '+h;
 const group=training?'力量举三项':'家庭作坊';
 wangPlace(stage,training?'gym':'wall',y,h);
 const pages=frames.map(([key])=>wangPlace(stage,key,y,h));
 const info=el('figcaption'),now=el('b'),dots=el('span');
 now.setAttribute('aria-live','polite');dots.setAttribute('aria-hidden','true');
 frames.forEach(()=>dots.append(el('i')));
 if(training)stage.classList.add('w-lift');
 const animate=()=>training&&!reduce.matches&&typeof wangRep==='function';
 const hint=el('span');
 info.append(now,dots,hint);
 let current=0;
 function select(index){
  current=(index+frames.length)%frames.length;
  pages.forEach((img,i)=>{
   img.hidden=i!==current;
   dots.children[i].classList.toggle('active',i===current);
  });
  now.textContent=frames[current][1];
  hint.textContent=animate()?'点击做一次再切换':'点击画面切换';
  stage.setAttribute('aria-label',group+'，'+now.textContent+'，第'+(current+1)+'幅，共3幅。'+hint.textContent);
 }
 async function advance(direction){
  if(stage.hasAttribute('aria-busy'))return;
  if(animate()){
   stage.setAttribute('aria-busy','true');
   hint.textContent='动作演示中…';
   pages[(current+direction+frames.length)%frames.length].loading='eager';
   const key=frames[current][0],[x,top]=wangLayers[key];
   try{await wangRep(stage,pages[current],key,x,top-y,h)}
   catch(error){console.warn('训练动画加载失败',error)}
   finally{stage.removeAttribute('aria-busy')}
  }
  select(current+direction);
 }
 stage.onclick=()=>advance(1);
 info.onclick=()=>stage.click();
 stage.onkeydown=e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
  e.preventDefault();e.stopPropagation();advance(e.key==='ArrowRight'?1:-1);
 };
 select(0);wrap.append(stage,info);
 return wrap;
}
function wangFlow(){
 const scene=el('div','w-flow');
 wangPlace(scene,'river',6440,1840);
 const steps=[['send','王阿姨在镜头前硬拉'],['one'],['post','训练视频发到手机上'],['two'],['view','母女一起观看训练视频'],['three'],['train','两位女士一起练习哑铃']];
 steps.forEach(([key,alt])=>{
  const img=wangPlace(scene,key,6440,1840,alt);
  img.classList.add('wang-reveal');
 });
 const phone=el('button','w-watch');
 phone.append(el('span','','点击观看王阿姨训练日常'));
 scene.append(phone);
 wangDialog(phone,false);
 return scene;
}

function wangStory(person){
 const shell=el('div','walk-shell'),paper=el('section','w-paper');
 paper.setAttribute('aria-label','王阿姨 · Power');
 shell.append(paper);
 function group(cls,...items){
  const div=el('div',cls);
  div.append(...items);paper.append(div);return div;
 }
 function decor(key,right=false){
  group('w-edge wang-reveal'+(right?' w-end':''),wangArt(key));
 }
 function paragraph(id,part=0,...highlights){
  const t=person.body[id].split('\n\n')[part],p=el('p');
  p.dataset.copy=id+'.'+part;
  let offset=0;
  for(const phrase of highlights){
   const at=t.indexOf(phrase,offset);
   if(at<0)continue;
   p.append(t.slice(offset,at),el('strong','',phrase));
   offset=at+phrase.length;
  }
  p.append(t.slice(offset));paper.append(p);return p;
 }
 function card(key,text,extra){
  const box=group('w-card w-frame-'+key+' wang-reveal',wangArt(key),text);
  if(extra)box.append(wangArt(extra));
 }
 function comment(key,icon,id){
  const bubble=el('div','w-speech');
  const quote=person.body[id].match(/“[^”]+”/)[0].replace(id===31?'马路，':'吗？',m=>m+'\n');
  bubble.append(wangArt(key),el('span','',quote));
  const row=group('w-convo wang-reveal',bubble,wangArt(icon));
  row.setAttribute('aria-hidden','true');
 }
 const heading=el('h2');
 heading.append(wangArt('title',person.title));paper.append(heading);
 paragraph(19);
 group('w-kitchen wang-reveal',wangArt('loaf'),wangBakery());
 paragraph(20);
 card('rank',paragraph(20,1),'record');
 decor('muscle');
 paragraph(21,0,'中国最强老太太');
 paragraph(22,0,'儿子的带动');
 decor('rack',true);
 paragraph(23,0,'陆续参加了多场比赛，训练也逐渐成了日常');
 const gym=wangFlip(true);gym.append(wangArt('log'),wangArt('play'));paper.append(gym);
 paragraph(24,0,'家庭群','分享给更多人');
 decor('tripod',true);
 paragraph(25,0,'和谐的家庭作坊');
 decor('cap');
 paragraph(25,1,'一家人的训练日常，就这样登上了互联网');
 decor('laptop',true);
 paper.append(wangFlip(false));
 paragraph(27,0,'动作讲解和知识分享');
 decor('wash',true);
 paragraph(27,1,'王阿姨 Channel','交流');
 decor('house');
 paragraph(28,0,'能够回答的，我一定会回答。','亲身经历');
 decor('chat',true);
 card('strength',paragraph(29));
 paragraph(29,1,'年纪大了也可以练习力量，改善身体状态');
 decor('bar');
 paragraph(30,0,'从零到一，迈出第一步是很难的。');
 decor('walk',true);
 paper.append(wangFlow());
 decor('talk');
 paragraph(31,0,'深刻','乐趣');
 comment('bubble','fan',31);
 paragraph(32,0,'新的社交圈','变得年轻');
 comment('again','fans',32);
 paragraph(33,0,'不太在意','无需刻意包装','有意思','拍什么就发什么。');
 decor('seed',true);
 paragraph(34,0,'一代代传下去','女性力量崛起，Girls Power。');
 card('finish',paragraph(34,1),'shoe');
 return shell;
}

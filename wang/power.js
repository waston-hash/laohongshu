'use strict';

// The artwork uses the PSD's own coordinates. Text flows between scenes.
const wangLayers={"title":[0,0,1080,375],"loaf":[831,754,180,99],"chat":[951,6025,78,98],"bar":[19,6796,108,65],"walk":[947,7155,108,112],"send":[27,7287,467,487],"one":[488,7587,236,133],"two":[289,7991,397,129],"three":[352,8513,211,132],"post":[739,7639,288,477],"view":[14,8135,509,336],"train":[655,8397,385,559],"talk":[3,9029,127,97],"seed":[986,10781,86,104],"fans":[26,10222,261,241],"again":[294,10266,490,213],"strength":[155,6119,770,232],"wall":[170,4050,745,492],"produce":[208,4088,659,439],"share":[193,4061,697,466],"shoot":[270,4145,533,369],"gym":[150,2515,830,527],"dead":[311,2499,477,494],"bench":[262,2559,582,430],"squat":[294,2629,496,362],"tripod":[890,3361,190,115],"play":[4,3658,64,83],"muscle":[1000,1552,80,91],"rank":[172,1241,742,244],"record":[91,1344,169,159],"bread":[55,579,277,280],"fan":[704,9644,351,237],"bubble":[179,9640,496,223],"wash":[977,4817,93,88],"house":[0,5224,139,84],"river":[0,7126,1080,1990]};
function wangArt(key,alt=''){
 const img=el('img','w-'+key);
 const [, ,w,h]=wangLayers[key];
 img.width=w;img.height=h;img.alt=alt;
 img.decoding='async';
 if(key!=='title')img.loading='lazy';
 img.src='wang/plates/'+key+'.webp';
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
 const y=training?2456:3996,h=training?620:580;
 const wrap=el('figure','w-flip wang-reveal'),stage=el('button','w-stage');
 stage.style.aspectRatio='1080 / '+h;
 const group=training?'力量举三项':'家庭作坊';
 wangPlace(stage,training?'gym':'wall',y,h);
 const pages=frames.map(([key])=>wangPlace(stage,key,y,h));
 const info=el('figcaption'),now=el('b'),dots=el('span');
 now.setAttribute('aria-live','polite');dots.setAttribute('aria-hidden','true');
 frames.forEach(()=>dots.append(el('i')));
 info.append(now,dots,el('span','','点击画面切换'));
 let current=0;
 function select(index){
  current=(index+frames.length)%frames.length;
  pages.forEach((img,i)=>{
   img.hidden=i!==current;
   dots.children[i].classList.toggle('active',i===current);
  });
  now.textContent=frames[current][1];
  stage.setAttribute('aria-label',group+'，'+now.textContent+'，第'+(current+1)+'幅，共3幅。点击切换下一幅');
 }
 stage.onclick=()=>select(current+1);
 info.onclick=()=>stage.click();
 stage.onkeydown=e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
  e.preventDefault();e.stopPropagation();select(current+(e.key==='ArrowRight'?1:-1));
 };
 select(0);wrap.append(stage,info);
 return wrap;
}
function wangFlow(){
 const scene=el('div','w-flow');
 wangPlace(scene,'river',7126,1990);
 const steps=[['send','王阿姨在镜头前硬拉'],['one'],['post','训练视频发到手机上'],['two'],['view','母女一起观看训练视频'],['three'],['train','两位女士一起锻炼']];
 steps.forEach(([key,alt])=>{
  const img=wangPlace(scene,key,7126,1990,alt);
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
 paper.setAttribute('aria-label','王阿姨 · '+person.title);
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
 decor('muscle',true);
 paragraph(21,0,'中国最强老太太');
 paragraph(22,0,'试试看的心态');
 paragraph(23,0,'CPA','此后她陆续参赛，训练也成了日常');
 const gym=wangFlip(true);gym.append(wangArt('play'));paper.append(gym);
 paragraph(24,0,'训练过程');
 decor('tripod',true);
 paragraph(25);
 paragraph(25,1,'一家人的训练日常，就这样走上了网络');
 paper.append(wangFlip(false));
 paragraph(27,0,'训练是服务于生活的','热身、动作教学');
 paragraph(27,1,'做家务也是一种锻炼');
 decor('wash',true);
 paragraph(27,2,'王阿姨 Channel','交流');
 decor('house');
 paragraph(28,0,'能够回答的，我一定会回答。','愿意分享');
 decor('chat',true);
 card('strength',paragraph(29));
 paragraph(29,1,'年纪大了也可以练习力量，改善身体状态');
 decor('bar');
 paragraph(30,0,'从零到一，迈出第一步是很难的。');
 decor('walk',true);
 paper.append(wangFlow());
 decor('talk');
 paragraph(31);
 paragraph(31,1);
 comment('bubble','fan',31);
 paragraph(32,0,'变得年轻');
 comment('again','fans',32);
 paragraph(33,0,'“拍什么就发什么。”');
 decor('seed',true);
 paragraph(34);
 return shell;
}

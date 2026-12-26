'use strict';

function springStory(chapter){
 const shell=el('div','walk-shell'),paper=el('section','spring-paper');
 shell.append(paper);
 paper.setAttribute('aria-label',chapter.title);
 const sizes={"title":[900,166],"like":[112,80],"online":[748,371],"match":[198,62],"writer":[134,94],"friends":[115,98],"circle":[578,381],"classmates":[90,77],"call":[191,70],"quote":[697,280],"meet":[183,178],"talk":[127,76],"pair":[127,65],"book":[130,91],"reader":[600,639],"path":[148,105],"chat":[96,74],"phone":[669,461],"community":[1115,689]};
 function art(key,alt=''){
  const img=el('img','sp-'+key);
  [img.width,img.height]=sizes[key];
  img.alt=alt;
  if(key!=='title'&&key!=='online')img.loading='lazy';
  img.src='spring/'+key+'.webp';
  return img;
 }
 function copy(id,...phrases){
  const p=el('p','sp-copy'),text=chapter.body[id];
  p.dataset.copy=id;
  let start=0;
  for(const phrase of phrases){
   const i=text.indexOf(phrase,start);
   if(i<0)continue;
   p.append(text.slice(start,i),el('strong','',phrase));
   start=i+phrase.length;
  }
  p.append(text.slice(start));
  paper.append(p);
  return p;
 }
 function edge(p,key,side='right'){
  const img=art(key);
  img.classList.add('sp-edge','sp-'+side);
  p.prepend(img);
 }
 function scene(key,alt){
  const fig=el('figure','sp-scene sp-reveal');
  fig.append(art(key,alt));
  paper.append(fig);
 }
 const title=el('h2');
 title.append(art('title',chapter.title));paper.append(title);
 edge(copy(112,'相识的机会','新的连接'),'like');
 scene('online','爱好园艺的老人通过短视频分享种花的经验');
 edge(copy(113,'姐，你也来一次，我们碰个面。'),'match');
 edge(copy(114,'深入','朋友'),'writer','left');
 edge(copy(115),'friends');
 paper.append(springCircle(art('circle','三位老朋友隔着屏幕互相点赞、留言')));
 edge(copy(116,'短视频平台','同学、战友','和朋友互相点赞、评论'),'classmates','left');

 const research=el('details','sp-research');
 const summary=el('summary','','研究图表 · 结交新朋友的机会');
 research.append(summary);
 research.ontoggle=()=>{
  if(research.open&&!research.querySelector('figure'))research.append(social());
  progress();
 };
 paper.append(research);
 edge(copy(117,'新朋友','重新搭话'),'call');
 copy(118);
 const quote=el('blockquote','sp-saying sp-reveal');
 quote.append(art('quote'),copy(119),art('meet','坨姐和专程赶来见她的观众'));
 paper.append(quote);
 edge(copy(120,'社会再嵌入'),'talk');
 edge(copy(121,'生活圈子','交往需求','重新建立社会联系','回应与陪伴'),'pair','left');
 edge(copy(122,'被需要','有价值','重要原因','表达的乐趣','认同感和归属感'),'book');
 scene('reader','坐在扶手椅里的老人微笑着看手机，身旁环绕着书本、绿植和留言');
 edge(copy(123,'走出孤独','柴米油盐','家庭琐事','诗和远方'),'path');
 edge(copy(124,'强化','新的困扰'),'chat','left');
 copy(125,'有起有伏','重新排布生活');
 scene('phone','手机屏幕上有视频、数据和评论，屏幕外是一条通向日常生活的小路');
 copy(126,'现实条件','设备适老化和权益维护');
 scene('community','社区里，年轻人和老人一起学习用手机拍摄视频');
 return shell;
}

// Centers in the original 578 × 381 artwork, clockwise from the top.
function springCircle(image){
 const play=el('button','sp-circle-play sp-reveal');
 const frame=el('span','sp-network');
 frame.append(image);
 const thumbs=[[178,85],[334,241],[27,243]].map(([x,y])=>{
  const thumb=el('span','sp-thumb');
  thumb.style.backgroundImage='url("'+image.getAttribute('src')+'")';
  thumb.style.setProperty('--center',100*x/image.width+'% '+100*y/image.height+'%');
  thumb.setAttribute('aria-hidden','true');
  frame.append(thumb);
  return thumb;
 });
 play.append(frame,el('span','sp-hint','点一下，让赞传一圈'));
 play.onclick=()=>{
  const frames=reduce.matches
   ? [{filter:'brightness(1)'},{filter:'brightness(1.45)'},{filter:'brightness(1)'}]
   : [{transform:'scale(1)'},{transform:'scale(1.62)',offset:.45},{transform:'scale(1)'}];
  thumbs.forEach((thumb,i)=>{
   thumb.getAnimations().forEach(a=>a.cancel());
   thumb.animate(frames.map(frame=>({...frame,visibility:'visible'})),{
    duration:520,delay:i*530,easing:'ease-in-out'
   });
  });
 };
 return play;
}

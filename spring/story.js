'use strict';

function springStory(chapter){
 const shell=el('div','walk-shell'),paper=el('section','spring-paper');
 shell.append(paper);
 paper.setAttribute('aria-label',chapter.title);
 const sizes={"title":[1080,390],"match":[198,62],"online":[760,383],"writer":[134,94],"quote":[696,282],"meet":[181,180],"classmates":[89,77],"book":[127,76],"reader":[611,652],"pen":[111,57],"path":[148,105],"chat":[94,81],"phone":[665,462],"community":[1093,699]};
 function art(key,alt=''){
  const img=el('img','sp-'+key);
  [img.width,img.height]=sizes[key];
  img.alt=alt;
  if(key!=='title'&&key!=='online')img.loading='lazy';
  img.src='spring/plates/'+key+'.webp';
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
 copy(112,'相识的机会','新的认识');
 springCircle(art('online','四位花友在视频里交流种花经验，互相点赞'));
 copy(113,'线下见面');
 edge(copy(114,'知交'),'writer','left');
 copy(115,'专程');
 const quote=el('blockquote','sp-saying sp-reveal');
 quote.append(art('quote'),copy(116),art('meet','坨姐和专程赶来见她的观众'));
 paper.append(quote);
 edge(copy(117,'短视频平台','认识新朋友','重新熟络起来'),'classmates','left');
 edge(copy(118,'社会再嵌入','需求不会消失','回应与陪伴'),'book');
 copy(119,'动机','表达的乐趣','认同感和归属感');
 scene('reader','坐在扶手椅里的老人微笑着看手机，身旁环绕着书本、绿植和留言');
 edge(copy(120,'成就感','新的负担'),'chat','left');
 copy(121,'重新排布生活的入口');
 scene('phone','手机里的视频、数据与评论，连接着屏幕外的生活');
 edge(copy(122,'现实条件的支撑','设备适老化和权益维护'),'path');
 edge(copy(123),'pen','left');
 copy(124);
 scene('community','社区里，年轻人和老人一起学习用手机拍摄视频');
 return shell;

 // Centers of the three thumbs in the 760 × 383 gardening illustration.
 function springCircle(image){
  const figure=el('figure','sp-network sp-reveal');
  figure.append(image);
  edge(figure,'match');
  [[313,124],[514,207],[451,322]].forEach(([x,y],i)=>{
   const thumb=el('span','sp-thumb');
   thumb.style.backgroundImage='url("'+image.getAttribute('src')+'")';
   thumb.style.setProperty('--center',100*x/sizes.online[0]+'% '+100*y/sizes.online[1]+'%');
   thumb.style.animationDelay=(650+i*530)+'ms';
   thumb.setAttribute('aria-hidden','true');
   figure.append(thumb);
  });
  paper.append(figure);
 }
}

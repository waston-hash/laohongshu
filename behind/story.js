'use strict';

// The PSD illustrations keep their intrinsic aspect ratios while the copy reflows.
function behindStory(chapter){
 const shell=el('div','walk-shell'),paper=el('section','behind-paper');
 shell.append(paper);
 paper.setAttribute('aria-label',chapter.title);
 const sizes={"title":[1080,388],"camera":[93,110],"edit":[661,387],"prints":[108,92],"portrait":[551,421],"listen":[116,58],"tablet":[145,84],"hands":[590,175],"question":[57,86],"media":[92,91],"desk":[294,143],"contract":[695,396],"review":[651,308],"talk":[647,352],"phone":[622,354]};
 function picture(key,alt=''){
  const img=el('img','b-'+key);
  [img.width,img.height]=sizes[key];
  img.alt=alt;
  if(key!=='title')img.loading='lazy';
  img.src=key==='phone'?'behind/phone.webp':'behind/plates/'+key+'.webp';
  return img;
 }
 function paragraph(id,...emphasis){
  const p=el('p'),content=chapter.body[id];
  p.dataset.copy=id;
  let pos=0;
  for(const phrase of emphasis){
   const at=content.indexOf(phrase,pos);
   if(at<0)continue;
   p.append(content.slice(pos,at),el('strong','',phrase));
   pos=at+phrase.length;
  }
  p.append(content.slice(pos));paper.append(p);
  return p;
 }
 function scene(key,alt){
  const fig=el('figure','b-scene b-reveal');
  fig.append(picture(key,alt));paper.append(fig);
  return fig;
 }
 function edge(parent,key,right=false){
  const img=picture(key);
  img.classList.add('b-edge',right?'b-right':'b-left');
  parent.prepend(img);
 }
 const title=el('h2');
 title.append(picture('title',chapter.title));paper.append(title);
 paragraph(75,'家人的支持','技术的门槛');
 const sequence=el('figure','b-scene b-reveal');
 const frames=el('div','b-frames');
 const slides=[picture('edit','拍摄王阿姨的训练，剪辑后上传视频'),picture('phone','手机里的训练画面和剪辑片段')];
 // Both frames must be ready before fading out the first.
 const ready=()=>{
  if(slides.every(img=>img.naturalWidth))frames.classList.add('ready');
 };
 slides.forEach(img=>img.addEventListener('load',ready,{once:true}));
 frames.append(...slides);
 sequence.append(frames);paper.append(sequence);
 ready();
 edge(paragraph(76,'“他发他的，我发我的，没有什么分歧。”'),'camera',true);
 paragraph(77,'主题不够明确','聚焦');
 scene('review','王阿姨和儿子在电脑前一起看训练视频');
 edge(paragraph(78,'自然','亦师亦友'),'prints');
 paragraph(79,'漂亮、自信、愿意尝试新事物的一面');
 scene('portrait','女儿举起手机，为穿黑色长裙的红姐拍照');
 edge(paragraph(80,'超过半数','触网的引路人'),'listen',true);
 paragraph(81,'介入内容','代际互动模式');
 scene('talk','两代人坐在桌边商量创作分工');
 paragraph(82,'感兴趣','距离');
 scene('hands','两代人透过屏幕分享照片和视频');
 paragraph(83,'家庭之外');
 edge(paragraph(84,'绑住'),'tablet',true);
 edge(paragraph(85,'按时交付的工作'),'question');
 scene('contract','创作者面对合同、日程和视频更新计划');
 paragraph(86,'也需要一定的现实条件');
 edge(paragraph(87,'反复摸索和坚持下去的底气'),'media');
 paragraph(88,'自由支配的时间');
 paper.append(picture('desk'));
 return shell;
}

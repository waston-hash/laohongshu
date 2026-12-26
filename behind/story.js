'use strict';

// The PSD illustrations keep their intrinsic aspect ratios while the copy reflows.
function behindStory(chapter){
 const shell=el('div','walk-shell'),paper=el('section','behind-paper');
 shell.append(paper);
 paper.setAttribute('aria-label',chapter.title);
 const sizes={"title":[896,186],"camera":[93,110],"screens":[101,77],"edit":[665,368],"phone":[622,354],"landscape":[77,53],"compare":[120,82],"review":[609,285],"dress":[71,100],"prints":[108,92],"portrait":[597,427],"talk":[624,339],"listen":[104,52],"tablet":[145,84],"note":[786,211],"hands":[230,121],"care":[133,93],"media":[92,91],"question":[58,84],"contract":[670,380],"desk":[302,148]};
 function picture(key,alt=''){
  const img=el('img','b-'+key);
  [img.width,img.height]=sizes[key];
  img.alt=alt;
  if(key!=='title')img.loading='lazy';
  img.src='behind/'+key+'.webp';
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
 edge(paragraph(75,'未必是整条视频唯一的创作者'),'camera',true);
 paragraph(76);

 const sequence=el('figure','b-scene b-reveal');
 const frames=el('div','b-frames');
 const slides=[picture('edit','拍摄王阿姨的训练，剪辑后上传视频'),picture('phone','手机里的训练画面和剪辑片段')];
 // Both frames must be ready before fading out the first.
 const ready=()=>{
  if(slides.every(img=>img.naturalWidth))frames.classList.add('ready');
 };
 slides.forEach(img=>img.addEventListener('load',ready,{once:true}));
 frames.append(...slides);
 sequence.append(frames);edge(sequence,'screens');paper.append(sequence);
 ready();
 edge(paragraph(77),'landscape');
 paragraph(78,'亦师亦友');
 const review=scene('review','王阿姨和儿子在电脑前一起看训练视频');
 edge(review,'compare',true);edge(review,'dress');
 paragraph(79,'女儿的镜头');
 paragraph(80);

 const portrait=scene('portrait','女儿举起手机，为穿黑色长裙的红姐拍照');
 edge(portrait,'prints',true);
 paragraph(81,'子女往往是最适合求助的人','进入网络世界的引路人');
 edge(scene('talk','两代人坐在桌边商量创作分工'),'listen');
 paragraph(82,'影响作品的内容','分工','自己的判断');
 paragraph(83);
 const note=el('div','b-message b-reveal');
 paper.append(note);
 note.append(picture('note'),paragraph(84),picture('hands'));
 edge(note,'tablet',true);
 edge(paragraph(85,'新的交集','情感支持或经济回报'),'care',true);
 edge(paragraph(86,'约束','谨慎','合同','更新步伐'),'media');
 edge(paragraph(87,'不再完全由创作者决定','自主空间'),'question',true);
 scene('contract','创作者面对合同、日程和视频更新计划');
 paragraph(88,'现实门槛','奢侈的事');
 paper.append(picture('desk'));
 return shell;
}

'use strict';

// Both views use the figures quoted in the CSM paragraph. Only the age
// distribution uses the viewers of silver-age videos as its denominator.
function screenAudience(){
 const chart=el('figure','sc-chart sc-reveal');
 const title=el('h3','','谁在看银发类短视频？');
 const tabs=el('div','sc-tabs'),panel=el('div','sc-panel');
 tabs.setAttribute('role','group');
 tabs.setAttribute('aria-label','图表视图');
 panel.setAttribute('aria-live','polite');
 chart.append(title,tabs,panel,el('figcaption','sc-source','来源　CSM《第七次短视频用户年度调查报告（2024年）》'));

 const reach=58;
 const ages=[['30—49 岁',37.7],['50 岁及以上',32.8]];
 // The balance is not a separate estimate for viewers aged 20–29.
 const remainder=Number((100-ages[0][1]-ages[1][1]).toFixed(1));
 const groups=[...ages,['其余观众',remainder]];
 function overview(){
  const grid=el('div','sc-grid');
  grid.setAttribute('aria-hidden','true');
  for(let i=0;i<100;i++){
   const dot=el('i',i<reach?'lit':'');
   dot.style.setProperty('--order',i);
   grid.append(dot);
  }
  const copy=el('div','sc-ratio');
  copy.append(el('span','','过去半年'),el('b','',reach+'%'),el('span','','的短视频用户看过银发类短视频'));
  panel.append(grid,copy);
 }
 function distribution(){
  const ring=el('div','sc-ring'),center=el('strong'),list=el('div','sc-legend');
  ring.setAttribute('aria-hidden','true');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 100 100');
  ring.append(svg,center);
  const note=el('div','sc-explain');
  list.setAttribute('role','group');list.setAttribute('aria-label','选择年龄段查看占比');
  function highlight(index){
   center.textContent=groups[index][1]+'%';
   Array.from(list.children).forEach((b,i)=>{
    b.setAttribute('aria-pressed',String(i===index));
    svg.children[i].classList.toggle('picked',i===index);
   });
   note.hidden=index===2;
   note.textContent=note.hidden?'':
    '银发类短视频观众中，'+groups[index][0]+'占 '+groups[index][1]+'%。';
  }
  let start=0;
  groups.forEach(([name,value],i)=>{
   const arc=document.createElementNS(svg.namespaceURI,'circle');
   for(const [key,val] of Object.entries({cx:50,cy:50,r:38,pathLength:100,'stroke-dasharray':(value-.85)+' '+(100-value+.85),'stroke-dashoffset':-start})){
    arc.setAttribute(key,val);
   }
   start+=value;
   arc.onclick=()=>highlight(i);
   svg.append(arc);
   const choice=button('',()=>highlight(i),false);
   choice.append(el('span','',name),el('b','',value+'%'));
   list.append(choice);
  });
  panel.append(ring,list,note);highlight(0);
 }
 function select(index){
  Array.from(tabs.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  panel.replaceChildren();
  if(index===0)overview();else distribution();
 }
 tabs.append(button('观看比例',()=>select(0),false),button('观众年龄',()=>select(1),false));
 select(0);
 return chart;
}

function screenWordCloud(){
 const fig=el('figure','sc-cloud sc-reveal');
 const img=el('img');
 img.src='screen/words.svg?v=screen3';
 img.alt='词云中较大的词有可爱、生活、老师、女生、喜欢、学习、羡慕、退休等';
 img.width=1224;img.height=689;img.loading='lazy';
 const open=button('',()=>{
  const full=zoom.querySelector('img');
  full.classList.add('cloud-full');
  zoom.addEventListener('close',()=>full.classList.remove('cloud-full'),{once:true});
  enlarge(img.src,img.alt);
  zoom.scrollLeft=(zoom.scrollWidth-zoom.clientWidth)/2;
  zoom.scrollTop=(zoom.scrollHeight-zoom.clientHeight)/2;
 },false);
 open.setAttribute('aria-label','放大查看词云');
 open.setAttribute('aria-haspopup','dialog');
 open.append(img);
 fig.append(open,el('figcaption','sc-source','来源　词频爬取自小红书8条视频下的1146条评论'));
 return fig;
}

function screenStory(chapter){
 const shell=el('div','walk-shell'),paper=el('section','sc-paper');
 shell.append(paper);
 paper.setAttribute('aria-label',chapter.title);
 const sizes={"title":[1080,422],"likes":[85,66],"viewers":[734,379],"group":[139,90],"bed":[79,102],"frame":[676,283],"send":[142,95],"hearts":[80,56],"listen":[151,93],"writing":[1351,992],"shots":[144,94],"stories":[647,430],"cart":[105,67],"receipt":[90,63],"couple":[788,485],"first":[225,137],"second":[198,125],"end":[314,209],"photos":[167,70]};
 function art(key,alt=''){
  const img=el('img','sc-'+key);
  [img.width,img.height]=sizes[key];
  img.alt=alt;
  if(key!=='title')img.loading='lazy';
  img.src='screen/plates/'+key+'.webp';
  return img;
 }
 function copy(id,...phrases){
  const p=el('p'),text=chapter.body[id];
  p.dataset.copy=id;
  let from=0;
  for(const phrase of phrases){
   const at=text.indexOf(phrase,from);
   if(at<0)continue;
   p.append(text.slice(from,at),el('strong','',phrase));
   from=at+phrase.length;
  }
  p.append(text.slice(from));
  paper.append(p);return p;
 }
 function margin(node,key,right=false){
  const img=art(key);
  img.classList.add('sc-edge',right?'sc-right':'sc-left');
  node.prepend(img);
 }
 function scene(key,alt){
  const fig=el('figure','sc-scene sc-reveal');
  fig.append(art(key,alt));paper.append(fig);return fig;
 }
 function quote(id,key){
  const box=el('div','sc-quote sc-reveal sc-box-'+key);
  box.append(art(key),copy(id));
  paper.append(box);return box;
 }
 const heading=el('h2');
 heading.append(art('title',chapter.title));paper.append(heading);
 const scale=copy(89,'2024年底','3000万','1亿','记录生活');
 scale.className='sc-scale';
 margin(scale,'likes');
 margin(copy(90,'共鸣'),'photos',true);
 copy(91,'年轻人');
 scene('viewers','银发创作者的不同作品，吸引了各个年龄段的观众');
 margin(copy(92,'58%','30—49','37.7%','50岁及以上','32.8%','20—29','较高','不同年龄'),'group',true);
 paper.append(screenAudience());
 copy(93,'日常','“更真实”“更亲近”');
 margin(quote(94,'frame'),'bed');
 copy(95,'年轻人','年龄相近');
 margin(copy(96,'偶然遇见','代际反差'),'send',true);
 paper.append(screenWordCloud());
 copy(97,'年轻读者','年轻人别总把想做的事留到“以后”');
 const writing=scene('writing','Cony姐姐读到年轻读者的留言，把自己的想法写进笔记');
 margin(writing,'hearts');
 writing.classList.add('sc-letter');
 const words=el('div','sc-messages');
 words.setAttribute('aria-hidden','true');
 const quotes=Array.from(chapter.body[97].matchAll(/“([^”]+)”/g),m=>m[1]);
 // The final quoted word “以后” belongs only in the paragraph.
 for(const word of quotes.slice(0,3))words.append(el('span','',word));
 writing.append(words);
 margin(copy(98,'年轻人','温情和陪伴','反差','想象自己','对衰老的担忧','同龄人'),'listen',true);
 copy(99,'片段','愿意分享','接纳','广泛而真实','社会意义');
 scene('stories','屏幕上的银发创作者呈现出不同的晚年生活');
 margin(copy(100,'遥远','松缓'),'shots',true);
 margin(copy(101,'信任','货真价实'),'cart');
 margin(copy(102,'日用品或地方特产','帮衬','需要','夸大效果'),'receipt',true);
 const shoppers=scene('couple','王先生关心自己的需要，林雨萱留意产品质量');
 shoppers.classList.add('sc-shopping');
 for(const [key,label] of [['first','自己需要'],['second','产品质量']]){
  const tag=el('span','sc-thought sc-'+key+'-tag');
  tag.setAttribute('aria-hidden','true');
  tag.append(art(key),el('b','',label));shoppers.append(tag);
 }
 copy(103,'并不稳定','养老保障','补贴','情份');
 scene('end','');
 return shell;
}

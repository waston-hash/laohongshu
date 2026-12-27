'use strict';

function streetCover(){
 const frame=el('figure','art street-cover');
 frame.innerHTML='<img src="jianghan/street.webp" alt="江汉路步行街插画"><img class="cover-host" src="jianghan/host.webp" alt="正在直播的坨姐">';
 return frame;
}

// Blank lines separate the manuscript blocks interleaved with illustrations.
function streetStory(p){
 const shell=el('div','walk-shell');
 const photos={hi:'第一次面对镜头',dress:'夏天的半袖旗袍',rig:'整理直播设备'};
 const words=[['Hot dry noodles','热干面'],['Lotus root soup','藕汤'],['Yellow Crane Tower','黄鹤楼'],['East Lake','东湖']];
 const sizes={"mast":[1080,384],"hello":[640,332],"wave":[139,366],"quill":[163,104],"line":[279,15],"phone":[283,384],"dress":[172,198],"hi":[170,198],"branch":[223,206],"cloud":[205,53],"tag":[645,279],"rig":[196,210],"walker":[106,279],"down":[124,68],"gym":[123,89],"return":[106,279],"memo":[773,367],"final":[904,356],"tower":[161,129],"street":[1080,980],"live":[1080,1490],"food":[1080,1540],"study":[1080,1562],"tour":[1080,2656]};
 const compact=matchMedia('(max-width:600px)').matches;
 const source=name=>'jianghan/plates/'+name+(compact&&['street','food','tour','study','live'].includes(name)?'-sm':'')+'.webp';
 const art=(name,alt='',eager=false)=>`<img width="${sizes[name][0]}" height="${sizes[name][1]}" class="art-${name==='return'?'walker':name}" src="${source(name)}" alt="${alt}" ${eager?'':'loading="lazy" fetchpriority="low"'} decoding="async">`;
 const photo=name=>`<button class="snapshot snap-${name}" aria-label="放大插画 · ${photos[name]}">${art(name,photos[name])}</button>`;
 const movie=(id,title)=>`<button class="play-walk" data-film="${id}"><span aria-hidden="true">▶</span>${title}</button>`;
 shell.innerHTML=`
  <section class="scroll-paper" aria-label="坨姐 · 街头直播">
   <div id="arrive" class="walk-title">
    <h2>${art('mast',p.title,true)}</h2>
    <div class="hello">${art('hello','Welcome to Wuhan！',true)}</div>
   </div>
   <div class="opening"><p data-copy="3"></p><p data-copy="3.1"></p></div>
   <div class="avenue">
    ${art('street','傍晚的江汉路步行街，两侧商铺亮起灯光',true)}
    <span class="lights" aria-hidden="true"></span>
    <button class="wave" data-film="5" aria-label="看坨姐夜游江汉路">${art('wave','',true)}</button>
    ${movie(5,'看坨姐夜游江汉路')}
   </div>
   <div class="intro">
    <p data-copy="4"></p>
    <p data-copy="5"></p>
    <div id="broadcast" class="interlude">
     ${art('quill')+art('line')}
     <button class="phone" data-film="5" aria-label="播放江汉路夜游">${art('phone')}</button>
    </div>
    <p data-copy="6"></p>
    <p data-copy="6.1"></p>
   </div>
   <div class="broadcast">${art('live','江汉路上，主播站在三脚架旁，行人从身边走过')}</div>
   <div id="breakfast" class="breakfast">
    ${art('food','户部巷门楼下，食客坐在红凳上过早')+art('walker','坨姐走向户部巷')}
    <div class="steam" aria-hidden="true"><i></i><i></i><i></i></div>
   </div>
   <div class="scrapbook" id="outfit">
    <p data-copy="7"></p>
    <div class="keepsake">${art('cloud')+photo('hi')}</div>
    <p data-copy="8"></p>
    <div class="keepsake">${photo('dress')+art('branch')}</div>
    <p data-copy="9"></p>
    <div class="equipment">${photo('rig')}<p class="tag" data-copy="10"></p></div>
   </div>
   <div id="team" class="team">
    <p data-copy="11"></p>${art('down')}
    <p data-copy="12"></p><p data-copy="12.1"></p>${art('gym')}
   </div>
   <div id="english" class="english">
    <p data-copy="13"></p>
    <div class="lesson">
     ${art('study','坨姐手捧笔记本，向墙上的四张英文便签伸出手')}
     <div class="notes" role="group" aria-label="点便签看中文">
      ${words.map(([en,cn])=>`<button aria-label="${en}，${cn}" aria-pressed="false"><span>${cn}</span></button>`).join('')}
     </div>
     <div class="notepaper"><p data-copy="13.1"></p></div>
    </div>
    <div class="tour">${art('tour','坨姐在江汉路向两位外国游客介绍武汉')+art('return')}</div>
    <p data-copy="13.2"></p>
    ${art('tower')}
    ${movie(2,'看坨姐在江汉关大楼下直播')}
   </div>
   <div id="wish" class="wish">
    <p data-copy="14"></p>
    <p class="final-note" data-copy="14.1"></p>
   </div>
  </section>
  <dialog class="movie" aria-label="坨姐的街头直播">
   <div class="dialogTop"><b></b><button class="dismiss">关闭 ×</button></div>
  </dialog>`;
 const highlights=["“Wuhan City Girl”","色彩鲜艳的礼服","鸵鸟毛","“我非要试一回，看看直播是什么样子的。”","文旅主播","近两年","适应能力蛮强","“自己喜欢的东西”","自己完成","用英语向他们介绍武汉","“你敢说你就会记住，你不敢跟别人交流你就不会。”","“舍才能得，如果只想着赚钱，反而会失去人心。”"];
 shell.querySelectorAll('[data-copy]').forEach(node=>{
  const [line,group=0]=node.dataset.copy.split('.');
  const copy=p.body[line].split('\n\n')[group];
  let start=0;
  for(const phrase of highlights){
   const at=copy.indexOf(phrase,start);
   if(at<0)continue;
   node.append(copy.slice(start,at),el('strong','',phrase));
   start=at+phrase.length;
  }
  node.append(copy.slice(start));
 });
 return shell;
}

let streetObserver;
function bindStreet(root){
 const dialog=root.querySelector('.movie');
 const pause=()=>dialog.querySelector('video')?.pause();
 function close(){pause();dialog.close()}
 dialog.querySelector('.dismiss').onclick=close;
 dialog.onclose=pause;
 dialog.onclick=e=>{if(e.target===dialog)close()};
 root.querySelectorAll('[data-film]').forEach(trigger=>trigger.onclick=()=>{
  const id=Number(trigger.dataset.film);
  const desc=id===5?'江汉路夜游':'江汉关大楼下';
  if(dialog.dataset.active!==String(id)){
   dialog.querySelector('figure')?.remove();
   dialog.querySelector('b').textContent=desc;
   dialog.append(clip(id,'武汉坨姐',desc));
   dialog.dataset.active=String(id);
  }
  dialog.showModal();
  dialog.querySelector('video').play().catch(()=>{ /* Native controls stay available. */ });
 });
 root.querySelectorAll('.snapshot').forEach(trigger=>trigger.onclick=()=>{
  const img=trigger.querySelector('img');
  enlarge(img.src,img.alt);
 });
 const notes=[...root.querySelectorAll('.notes button')];
 const hint=readingHint('点便签看中文',()=>{
  const reveal=notes.some(note=>note.getAttribute('aria-pressed')==='false');
  notes.forEach(note=>note.setAttribute('aria-pressed',String(reveal)));
 });
 hint.setAttribute('aria-label','点便签看中文，切换全部便签');
 root.querySelector('.lesson').prepend(hint);
 notes.forEach(note=>note.onclick=()=>{
  note.setAttribute('aria-pressed',String(note.getAttribute('aria-pressed')!=='true'));
 });
 streetObserver?.disconnect();
 if('IntersectionObserver' in window&&!reduce.matches){
  streetObserver=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){
    e.target.classList.add('entered');
    streetObserver.unobserve(e.target);
   }
  },{rootMargin:'0px 0px -8% 0px'});
  root.querySelectorAll('.phone,.interlude,.wave,.art-walker,.snapshot,.notepaper,.final-note').forEach(n=>streetObserver.observe(n));
 }
}

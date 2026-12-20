'use strict';

function streetCover(){
 const frame=el('figure','art street-cover');
 frame.innerHTML='<img src="jianghan/street.webp" alt="江汉路步行街插画"><img class="cover-host" src="jianghan/host.webp" alt="正在直播的坨姐"><small>情境插画</small>';
 return frame;
}

// The PSD's manual line breaks are soft wraps. Blank lines separate illustrated scenes.
function streetStory(p){
 const shell=el('div','walk-shell');
 const stops={arrive:'遇见坨姐',broadcast:'街头开播',breakfast:'户部巷过早',outfit:'开播准备',team:'一个人的团队',english:'学说英语',wish:'家乡心愿'};
 const photos={hi:'第一次面对镜头',dress:'夏天的半袖旗袍',sew:'自己动手改衣服',rig:'整理直播设备'};
 const words=[['Hot dry noodles','热干面'],['Lotus root soup','藕汤'],['Yellow Crane Tower','黄鹤楼'],['East Lake','东湖']];
 const sizes={"bolt":[335,1419],"book":[159,123],"branch":[310,209],"cloud":[374,106],"down":[185,96],"dress":[248,267],"edit":[187,144],"editing":[578,943],"flower":[116,104],"food":[1080,2437],"gym":[114,109],"hello":[584,318],"hi":[232,272],"line":[279,15],"live":[1078,3250],"low":[609,1230],"mast":[935,254],"path":[976,623],"phone":[273,371],"quill":[164,104],"rig":[248,267],"road":[1080,634],"sew":[247,272],"street":[1080,1613],"study":[1080,2058],"thread":[144,118],"tour":[1080,2572],"tower":[161,129],"town":[191,130],"walker":[102,244],"wave":[121,286]};
 const compact=matchMedia('(max-width:600px)').matches;
 const source=name=>compact&&['street','food','tour','study','live'].includes(name)?'fast/':'jianghan/v5/';
 const art=(name,alt='',eager=false)=>`<img width="${sizes[name][0]}" height="${sizes[name][1]}" class="art-${name}" src="${source(name)}${name}.webp" alt="${alt}" ${eager?'':'loading="lazy" fetchpriority="low"'} decoding="async">`;
 const photo=name=>`<button class="snapshot snap-${name}" aria-label="放大插画 · ${photos[name]}">${art(name,photos[name])}</button>`;
 const movie=(id,title)=>`<button class="play-walk" data-film="${id}"><span aria-hidden="true">▶</span>${title}</button>`;
 shell.innerHTML=`
  <nav class="walk-map" aria-label="第一章阅读位置">
   <span>第一章</span>${Object.entries(stops).map(([id,label])=>`<button data-stop="${id}">${label}</button>`).join('')}
  </nav>
  <section class="scroll-paper" aria-label="坨姐 · 街头直播">
   <div id="arrive" class="walk-title">
    <h2>${art('mast','Wuhan city girl',true)}</h2>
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
    <div class="bio">
     <p data-copy="5"></p>
     <button class="phone" data-film="5" aria-label="播放江汉路夜游">${art('phone')}</button>
    </div>
    <p data-copy="5.1"></p>
    <div id="broadcast" class="interlude">${art('quill')+art('line')}</div>
    <p data-copy="6"></p>
   </div>
   <div class="broadcast">${art('live','江汉路上，主播站在三脚架旁，行人从身边走过')}</div>
   <div class="remember"><p data-copy="6.1"></p><p data-copy="6.2"></p></div>
   <div id="breakfast" class="breakfast">
    ${art('food','户部巷门楼下，食客坐在红凳上过早')+art('path')+art('walker','坨姐走向户部巷')}
    <div class="steam" aria-hidden="true"><i></i><i></i><i></i></div>
   </div>
   <div class="scrapbook" id="outfit">
    <p data-copy="7"></p>
    <div class="keepsake">${art('branch')+photo('hi')}</div>
    <p data-copy="8"></p>
    <div class="keepsake">${photo('dress')+art('cloud')}</div>
    <p data-copy="8.1"></p>
    <div class="keepsake">${art('thread')+photo('sew')}</div>
    <p data-copy="9"></p>
    <div class="equipment">${photo('rig')}<p class="tag" data-copy="10"></p></div>
   </div>
   <div id="team" class="team">
    ${art('edit')}<p data-copy="11"></p>${art('book')}
    <div class="split">
     ${art('editing','在家用手机剪辑视频')+art('low','直播间人数减少，坨姐在镜头前皱起眉头')+art('bolt')}
    </div>
    <p data-copy="12"></p>${art('down')}
    <p data-copy="12.1"></p>${art('gym')}
   </div>
   <div id="english" class="english">
    <p data-copy="13"></p>
    <div class="lesson">
     ${art('study','坨姐拿着笔记本，指着墙上的四张英文便签')}
     <div class="notes" role="group" aria-label="点便签看中文">
      ${words.map(([en,cn])=>`<button aria-label="${en}，${cn}" aria-pressed="false"><span>${cn}</span></button>`).join('')}
     </div>
     <small>点便签看中文</small>
    </div>
    <div class="notepaper"><p data-copy="13.1"></p></div>
    <div class="crossing">${art('road')+art('walker')}</div>
    <div class="tour">${art('tour','坨姐在江汉路向外国游客介绍武汉')+art('tower')}</div>
    <p data-copy="13.2"></p>
    ${art('town')}
    ${movie(2,'看坨姐在江汉关大楼下直播')}
   </div>
   <div id="wish" class="wish">
    <p data-copy="14"></p>${art('flower')}
    <p class="final-note" data-copy="14.1"></p>
   </div>
  </section>
  <dialog class="movie" aria-label="坨姐的街头直播">
   <div class="dialogTop"><b></b><button class="dismiss">关闭 ×</button></div>
  </dialog>`;
 shell.querySelectorAll('[data-copy]').forEach(node=>{
  const [line,group=0]=node.dataset.copy.split('.');
  const copy=p.body[line].split('\n\n')[group];
  node.textContent=copy;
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
 root.querySelectorAll('.notes button').forEach(note=>note.onclick=()=>{
  note.setAttribute('aria-pressed',String(note.getAttribute('aria-pressed')!=='true'));
 });
 root.querySelectorAll('[data-stop]').forEach(b=>{
  b.onclick=()=>root.querySelector('#'+b.dataset.stop).scrollIntoView({behavior:reduce.matches?'instant':'smooth'});
 });
 streetObserver?.disconnect();
 if('IntersectionObserver' in window&&!reduce.matches){
  streetObserver=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){
    e.target.classList.add('entered');
    streetObserver.unobserve(e.target);
   }
  },{rootMargin:'0px 0px -8% 0px'});
  root.querySelectorAll('.phone,.interlude,.wave,.art-walker,.snapshot,.split,.notepaper,.final-note').forEach(n=>streetObserver.observe(n));
 }
 refreshWalk();
}
function refreshWalk(){
 if(mode!=='story'||page!==0||!illustrated)return;
 const nav=$('.walk-map');
 if(!nav||!nav.offsetWidth)return;
 let active=nav.querySelector('button');
 for(const b of nav.querySelectorAll('button')){
  if($('#'+b.dataset.stop).getBoundingClientRect().top<innerHeight*.43)active=b;
 }
 if(active.getAttribute('aria-current')!=='true'){
  nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
  active.setAttribute('aria-current','true');
 }
}
addEventListener('scroll',refreshWalk,{passive:true});
addEventListener('resize',refreshWalk);

'use strict';
// Exported illustration layers from the first chapter. All paragraphs reflow at large type.
function streetCover(){
 const frame=el('figure','art street-cover');
 frame.innerHTML='<img src="jianghan/street.webp" alt="江汉路步行街插画"><img class="cover-host" src="jianghan/host.webp" alt="正在直播的坨姐"><small>情境插画</small>';
 return frame;
}
function streetStory(p){
 const shell=el('div','walk-shell');
 shell.innerHTML=`
 <nav class="walk-map" aria-label="第一章阅读位置">
  <span>第一章</span>
  <button data-stop="arrive">遇见坨姐</button>
  <button data-stop="broadcast">街头开播</button>
  <button data-stop="breakfast">户部巷过早</button>
  <button data-stop="continue">继续读采访</button>
 </nav>
 <section class="scroll-paper" aria-label="江汉路插画长卷">
  <div class="walk-title" id="arrive">
   <div class="kicker">第一章　坨姐 · 街头直播</div>
   <h2></h2>
  </div>
  <img class="hello" src="jianghan/hello.webp" width="643" height="318" alt="Welcome to Wuhan！">
  <div class="opening">
   <p></p><p></p>
  </div>
  <div class="avenue">
    <img class="landscape" src="jianghan/street.webp" width="1080" height="1221" alt="傍晚的江汉路步行街，灯光在夜空下亮起">
    <span class="lights" aria-hidden="true"></span>
    <button class="wave tap-clip" aria-label="播放坨姐的江汉路夜游视频">
     <img src="jianghan/wave.webp" alt="" width="121" height="286">
    </button>
    <button class="play-walk tap-clip"><span aria-hidden="true">▶</span> 看坨姐夜游江汉路</button>
  </div>
  <div class="introduction">
   <p>每天傍晚，江汉路上总能“未见其人先闻其声”。她就是坨姐，“Wuhan city girl”，一名在江汉路进行户外直播的武汉本地主播。</p>
  </div>
  <div class="bio">
   <p>作为网红，她的账号简介与许多文旅主播并无太大区别。<br>“爱武汉、逛景点、直播陪你看风景、推地道美食。”</p>
   <button class="phone tap-clip" aria-label="播放坨姐的江汉路夜游视频"><img src="jianghan/phone.webp" width="497" height="484" alt=""></button>
  </div>
  <p class="costume">但在江汉路上，坨姐有一套辨识度很高的行头，退休之后，她把原本闲下来的时间用在了直播上，用网络将武汉传播至大江南北。</p>
  <div class="interlude" id="broadcast" aria-hidden="true"><img src="jianghan/quill.webp" width="163" height="104" alt=""><img src="jianghan/line.webp" width="279" height="15" alt=""></div>
  <p>坨姐的直播从江汉路这个熟悉又有归属感的地方开始。她恰好住在附近，常常看见有人在街上直播、跳舞。退休后，时间一多，机会来了：<br>“我非要试一回，看看直播是什么样子的。”</p>
  <div class="broadcast">
    <img src="jianghan/live.webp" width="1080" height="3234" loading="lazy" alt="步行街上的直播者在三脚架前向镜头挥手，路人从身边走过">
  </div>
  <div class="remember">
   <p>这条路对她而言有不同的意义。<br>退休前，她在房地部门工作，曾参与江汉路风貌区的建设。</p>
   <img class="host" src="jianghan/host.webp" width="306" height="747" loading="lazy" alt="头戴红色羽毛的坨姐手持直播支架">
  </div>
  <div class="breakfast" id="breakfast">
   <div class="branch"><img src="jianghan/branch.webp" width="673" height="607" alt="" loading="lazy"></div>
   <p>如今重新走上这条街，她把自己定位为文旅主播，希望更多人来江汉路旅游，吃热干面、逛户部巷。</p>
   <div class="meal">
    <img src="jianghan/food.webp" width="1080" height="2386" loading="lazy" alt="户部巷门楼下，几位食客正坐在红凳上吃早餐">
    <div class="steam" aria-hidden="true"><i></i><i></i><i></i></div>
   </div>
  </div>
  <div id="continue" class="interview"><span>坨姐 · 直播间外</span></div>
 </section>
 <dialog class="movie" aria-label="江汉路夜游">
  <div class="dialogTop"><b>江汉路夜游</b><button class="dismiss">关闭 ×</button></div>
 </dialog>`;
 shell.querySelector('h2').textContent=p.title;
 const intro=p.body[3],cut=intro.indexOf('循声望去');
 const paragraphs=shell.querySelectorAll('.opening p');
 paragraphs[0].textContent=intro.slice(0,cut);
 paragraphs[1].textContent=intro.slice(cut);
 return shell;
}

let streetObserver;
function bindStreet(root){
 const movie=root.querySelector('.movie');
 const film=clip(5,'武汉坨姐','江汉路夜游'),video=film.querySelector('video');
 movie.append(film);
 const close=()=>{video.pause();movie.close()};
 movie.querySelector('button').onclick=close;
 movie.onclose=()=>video.pause();
 movie.onclick=e=>{if(e.target===movie)close()};
 root.querySelectorAll('.tap-clip').forEach(b=>b.onclick=()=>{
  movie.showModal();
  video.play().catch(()=>{}); // Controls remain available in restricted webviews.
 });
 root.querySelectorAll('[data-stop]').forEach(b=>{
  b.onclick=()=>root.querySelector('#'+b.dataset.stop).scrollIntoView({behavior:reduce.matches?'instant':'smooth'});
 });
 streetObserver?.disconnect();
 if('IntersectionObserver' in window){
  streetObserver=new IntersectionObserver(entries=>{
   for(const e of entries){
    if(e.isIntersecting){
     e.target.classList.add('entered');
     streetObserver.unobserve(e.target);
    }
   }
  },{rootMargin:'0px 0px -7% 0px'});
  root.querySelectorAll('.phone,.host,.branch,.interlude,.play-walk,.remember p,.wave,.meal').forEach(node=>streetObserver.observe(node));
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

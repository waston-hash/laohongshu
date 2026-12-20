'use strict';
(()=>{
 const modal=document.querySelector('#cinema');
 const player=document.querySelector('#cover-video');
 const error=document.querySelector('#film-error');
 const status=document.querySelector('#film-status');
 function close(){
  player.pause();
  modal.close();
 }
 document.querySelector('#watch').onclick=()=>{
  if(!player.poster)player.poster=document.querySelector('#watch img').src;
  modal.showModal();
  if(!player.hasAttribute('src')||player.error){
   error.hidden=true;
   player.src=player.dataset.src;
  }
  if(player.ended)player.currentTime=0;
  player.play().catch(()=>{
   if(!player.error&&modal.open)status.textContent='请点播放键';
  });
 };
 player.onplaying=()=>{status.textContent='初剪版'};
 player.onended=()=>{status.textContent='已播完'};
 player.onerror=()=>{error.hidden=false;status.textContent='暂时无法播放'};
 modal.addEventListener('close',()=>player.pause());
 modal.onclick=e=>{
  if(e.target!==modal)return;
  const r=modal.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
 };
 document.querySelector('#film-close').onclick=close;
 document.querySelector('#film-read').onclick=()=>{
  close();
  document.querySelector('#start').click();
 };
 window.addEventListener('pagehide',()=>player.pause());
})();

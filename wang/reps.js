'use strict';

// Work in the local pixel coordinates of each transparent PSD layer.
// Keep the platform in the DOM and pin the feet to it throughout the lift.
function wangPose(ctx,img,key,u){
 const blue=['#36597b','#294969','#183451'];
 const black=['#423d3b','#322e2e','#242328'];
 function part(path,dx=0,dy=0,angle=0,cx=0,cy=0){
  ctx.save();
  ctx.translate(dx+cx,dy+cy);ctx.rotate(angle);ctx.translate(-cx,-cy);
  ctx.clip(new Path2D(path));
  ctx.drawImage(img,0,0);
  ctx.restore();
 }
 function segment([x,y],[endX,endY],a,b,colors=blue){
  const length=Math.hypot(endX-x,endY-y);
  ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(endY-y,endX-x));
  const shade=ctx.createLinearGradient(0,a,0,-a);
  shade.addColorStop(0,colors[0]);shade.addColorStop(.58,colors[1]);shade.addColorStop(1,colors[2]);
  ctx.fillStyle=shade;ctx.beginPath();
  ctx.arc(0,0,a,Math.PI/2,Math.PI*1.5);
  ctx.arc(length,0,b,-Math.PI/2,Math.PI/2);
  ctx.closePath();ctx.fill();ctx.clip();
  // Muted facets echo the folds in the illustrated sleeves.
  ctx.fillStyle='#91b7d01a';ctx.beginPath();
  ctx.moveTo(-a,0);ctx.lineTo(length*.28,a);ctx.lineTo(length*.77,b*.7);
  ctx.lineTo(length*.45,0);ctx.lineTo(0,a*.28);ctx.fill();
  ctx.fillStyle='#061b3026';ctx.beginPath();
  ctx.moveTo(length+b,-b);ctx.lineTo(length*.54,-b*.7);
  ctx.lineTo(length*.86,b*.18);ctx.fill();
  ctx.restore();
 }
 function leg(hip,knee,ankle,wide){
  segment(knee,ankle,20,11);
  segment(hip,knee,wide,21);
  const [x,y]=knee;
  if(key==='squat'){
   part('M190 226Q188 196 220 195Q244 198 240 222L222 253Q199 262 185 242Z',x-214,y-219,(x-ankle[0])*.006-.23,214,219);
   return;
  }
  const dx=(ankle[0]-x)*.16;
  segment([x,y-4],[x+dx,y+12],21,19,black);
  ctx.save();ctx.translate(x,y);ctx.rotate(-dx*.05);
  ctx.fillStyle='#e3aa83';ctx.fillRect(7,-5,8,7);ctx.fillRect(16,-5,3,7);
  ctx.restore();
 }
 if(key==='squat'){
  // The original pose is the bottom of the squat. Stand, hold, descend.
  const rise=147*u;
  const left=[187+12*u,208-rise],right=[260+14*u,209-rise];
  leg(right,[334-45*u,211-48*u],[301,283],29);
  segment(left,right,33,30);
  segment([208+12*u,185-rise],[256+13*u,193-rise],27,22);
  leg(left,[215-24*u,220-49*u],[179,292],32);
  part('M0 0H505V157H292L267 186Q246 209 191 176L184 156H0Z',-8*u,-rise);
  part('M140 284H165L194 298H252L288 279L317 289H363V352H140Z');
 }else if(key==='bench'){
  const dx=19*u,dy=114*u;
  function arm(shoulder,elbow,wrist){
   segment(shoulder,elbow,20,16);
   segment(elbow,[wrist+dx,87+dy],16,11);
  }
  arm([262,219],[291+34*u,151+110*u],313);
  // The rack and back stay planted as the elbows fold to either side.
  part('M0 115H17V134H40V145H76V178H173V198L177 211L213 204L237 193L266 204L300 209L345 216V80H366L377 146H583V424H0Z');
  arm([196,252],[186-20*u,158+110*u],174);
  part('M0 0H583V145H392Q370 130 367 80H332L325 93L302 90L297 77H196L186 94H162L155 77H122V146H0Z',dx,dy);
 }else{
  // Hinge at the waist while the plates travel down to the platform.
  const dx=-48*u,dy=96*u,lean=.43*u;
  const left=[222+dx,229+dy],right=[268+dx,229+dy];
  leg(right,[277+36*u,349+7*u],[288,425],24);
  segment(left,right,25,24);
  leg(left,[215+31*u,349+6*u],[207,425],25);
  part('M159 421H346V485H159Z');
  const drop=119*u;
  segment([295-13*u,120+120*u],[316,276+drop],14,9);
  part('M174 0H325V106L293 117L286 179L291 227L246 252L203 231L212 177L214 126L179 105Z',dx,dy,lean,245,213);
  segment([202-6*u,120+85*u],[194,277+drop],16,10);
  part('M0 228H108V285H180L184 270H204L210 285H305L308 269H326L332 285H390V227H504V363H390V296H335L332 302H306V296H208V302H181V296H108V363H0Z',0,drop);
 }
}

async function wangRep(stage,img,key,x,y,height){
 if(!img.naturalWidth)await img.decode();
 if(!stage.isConnected)return;
 const canvas=document.createElement('canvas');
 canvas.width=1080;canvas.height=height;
 canvas.setAttribute('aria-hidden','true');
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 ctx.translate(x,y);
 stage.append(canvas);img.style.visibility='hidden';
 try{
  const start=performance.now();
  while(stage.isConnected&&!reduce.matches){
   const elapsed=(await new Promise(requestAnimationFrame))-start;
   if(elapsed>=1760)break;
   const phase=Math.min(1,elapsed/730,Math.max(0,(1610-elapsed)/730));
   const u=(1-Math.cos(Math.PI*phase))/2;
   ctx.clearRect(-x,-y,1080,height);
   if(u>0)wangPose(ctx,img,key,u);
   if(u<.015){
    ctx.globalAlpha=1-u/.015;
    ctx.drawImage(img,0,0);
    ctx.globalAlpha=1;
   }
  }
 }finally{
  canvas.remove();img.style.visibility='';
 }
}

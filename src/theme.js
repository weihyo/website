// The lake is drawn at a low resolution so every movement lands on a pixel.
const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');
const clock = document.querySelector('#clock');
const pause = document.querySelector('#pause');
const choices = [...document.querySelectorAll('[data-scene]')];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let stopped = motion.matches, selected = -1, frame = 0, scene, timer;
const palettes = [
  '7ca0c7 f4b6ab ffe4aa b392ac 817da1 505f80 263f56 88afbc fff7c9',
  '479cd2 98daec fdf2c6 88b5c7 5889a1 326577 163f44 56adbc fff9d5',
  '73659a fa917a ffd476 db7868 a45466 5f4460 28283f ca7570 fff8ae',
  '0b1434 283f79 b587a7 5e5581 393f6e 222d54 0d1931 293e66 fff4ca'
].map(row=>row.split(' ').map(hex=>'#'+hex));
function box(x,y,w,h,color){
  c.fillStyle=color;
  c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));
}
function render(){
  const W=canvas.width, night=scene===3;
  const [top,mid,low,far,hill,near,ink,water,light]=palettes[scene];
  let seed=47;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const t=frame, sin=Math.sin;
  const sunX=Math.floor(W*.68), sunY=[49,23,54,26][scene];
  const cabin=Math.floor(W*.26);
  const grad=c.createLinearGradient(0,0,0,82);
  grad.addColorStop(0,top);grad.addColorStop(.65,mid);grad.addColorStop(1,low);
  box(0,0,W,124,grad);
  for(let i=0;i<110;i++){
    const x=rand()*W,y=rand()*58;
    if(night)box(x,y,1,1,light+(sin(t/8+i)>.6?'ee':'66'));
  }
  function disc(x,y,r,color){
    for(let j=-r+1;j<r;j++){
      const k=Math.round(Math.sqrt(r*r-j*j));
      box(x-k,y+j,k*2,1,color);
    }
  }
  for(let r=40;r>12;r-=5)disc(sunX,sunY,r,light+'0c');
  disc(sunX,sunY,night?10:13,light);
  if(night) {
    box(sunX-6,sunY-3,4,3,'#eedcb3');
    box(sunX+2,sunY+4,3,2,'#eedcb3');
  }
  for(let i=0;i<12;i++){
    const x=(rand()*(W+90)+t/14)%(W+90)-60,y=9+rand()*49;
    for(let k=0;k<7;k++)box(x+rand()*35,y+rand()*4,rand()*32+3,1+rand()*2,night?'#8083c013':light+'40');
  }
  // Layered ridges, with the lowest saddle under the sun.
  for(let a=0;a<3;a++){
    for(let x=0;x<W;x++){
      const d=x-sunX;
      const y=61+8*a-Math.min(23,Math.abs(d)*.24)+sin(d/18+a)*6+sin(x/7+a)*3+sin(x/3)+rand()*1.6;
      box(x,y,1,84-y,[far,hill,near][a]);
      if(a===2)box(x,y-rand()*4,1,5,near);
    }
  }
  if(!night)for(let i=0;i<3;i++){
    const x=(t/4+i*10+W*.46)%(W+36)-18,y=31+i*3+sin(t/9+i)*2;
    box(x,y,1,1,ink);box(x-2,y-1,2,1,ink);box(x+1,y-1,2,1,ink);
  }
  box(0,81,W,43,water);
  for(let y=81;y<124;y++){
    let depth=y-81;
    box(0,y,W,1,ink+Math.round(15+depth*2).toString(16).padStart(2,'0'));
    box(0,y,W,1,low+(depth<4?'66':'12'));
    for(let i=0;i<14;i++){
      let x=rand()*W+sin(t/10+i+y)*3;
      box(x,y,rand()*11+1,1,i%2?ink+'37':light+'27');
    }
    for(let i=0;i<3;i++)box(sunX-4+(rand()-.5)*(17+depth)+sin(t/5+y+i)*3,y,rand()*10,1,light+(sin(t/6+i+y)>.15?'ce':'45'));
  }
  function pine(x,y,h,col){
    box(x-1,y-h,2,h,col);
    for(let j=0;j<h*.87;j++){
      let w=Math.floor(j*.21*(.65+(j%7)/19)+rand()*1.3);
      box(x-w,y-h+j,2*w+1,1,col);
    }
  }
  for(let i=0;i<25;i++)pine(W-rand()*W*.18,86,8+rand()*27,near);
  box(W*.81,85,W*.19,2,near);
  for(let i=0;i<28;i++)pine(rand()*(cabin+34),95,18+rand()*45,ink);
  for(let x=0;x<cabin+84;x++){
    const y=93+Math.floor(Math.max(0,x-cabin-49)*.8+(x-cabin)*.08+sin(x/14)*2+rand()*2);
    box(x,y,1,125-y,ink);
    box(x,y,1,2,scene===1?'#7b9d54':'#956153');
  }
  // Timber cabin and chimney.
  const x=cabin;
  box(x-23,68,48,27,ink);
  for(let j=0;j<10;j++)box(x-21,73+j*2,44,1,night?'#513b43':'#96513a');
  box(x-5,77,9,18,ink);box(x-4,78,7,16,'#774133');box(x+1,86,1,1,light);
  for(let w of [-18,9]){
    box(x+w-1,77,12,11,ink);box(x+w,78,10,9,night?'#ffad4e':'#ffcf78');
    box(x+w+1,79,8,3,light);box(x+w+4,78,1,9,ink);box(x+w,82,10,1,ink);
  }
  box(x-16,49,6,15,ink);box(x-17,48,8,3,'#884238');
  for(let j=0;j<20;j++){
    const w=11+j;
    box(x-w,53+j,w*2,1,ink);
    box(x-w+3,53+j,w*2-6,1,night?(j%4?'#713543':'#a74b43'):(j%4?'#bd492d':'#f4773e'));
    box(x-w+2,53+j,2,1,'#ffb163');
  }
  box(x-11,52,22,2,'#ff9652');
  for(let i=0;i<10;i++){
    const age=(t/4+i*4)%40;
    box(x-15+sin(age/5)*2+age*.22,46-age,3+age/6,3,'rgba(255,245,214,'+(.58-age/74)+')');
  }
  pine(x-36,99,63,ink);
  const dock=x+36;
  for(let j=0;j<4;j++)box(dock+5+j*19,101,3,9,ink);
  box(dock,99,69,4,ink);box(dock,98,69,2,'#c4865b');
  for(let j=0;j<8;j++)box(dock+j*9,98,1,2,ink);
  // Cat walks out, pauses, then turns back.
  let phase=t%360, dx=phase<100?phase/2:phase<210?50:phase<310?(310-phase)/2:0;
  c.save();c.translate(dock+5+Math.floor(dx),98);c.scale(phase<210?1:-1,1);
  let fur='#ee8d40',step=(phase<100||phase>=210&&phase<310)?Math.floor(t/3)%2:0;
  box(-6,-6,11,4,fur);box(-5+step,-2,2,2,fur);box(2-step,-2,2,2,fur);
  box(1,-9,6,6,fur);box(1,-11,2,2,fur);box(5,-11,2,2,fur);
  box(5,-7,1,1,ink);box(4,-5,3,2,light);box(-3,-6,1,2,'#9f4825');
  box(-8,-6,3,2,fur);box(-9,-9,2,4,fur);box(-10+sin(t/7),-10,3,2,light);c.restore();
  for(let u=0;u<42;u++)box(W-u,99+u*.54,2,26,ink);
  for(let i=0;i<10;i++){let u=rand()*30;pine(W-u,101+u*.54,23+rand()*53,ink);}
  for(let i=0;i<W;i++){
    const x=rand()*W,h=rand()*9;
    if(x<cabin+35||x>W-30){
      const y=124-h-13*Math.abs(x-W/2)/W; 
      box(x,y,2,22,ink);
      if(i%4===0)box(x,y-1,2,2,night?'#edbd6e':'#ffc266');
    }
  }
}
function sync(){
  const now=new Date(),h=now.getHours();
  scene=selected<0?(h<5||h>=20?3:h<9?0:h<16?1:2):selected;
  clock.textContent=now.toTimeString().slice(0,5)+' · '+['清晨','正午','黄昏','深夜'][scene];
  choices.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.scene===selected)));
  render();
}
choices.forEach(b=>b.onclick=()=>{selected=+b.dataset.scene;sync()});
function play(){
  clearInterval(timer);
  pause.textContent=stopped?'▶':'Ⅱ';
  pause.title=stopped?'播放动画':'暂停动画';
  pause.setAttribute('aria-label',pause.title);
  if(!stopped&&!document.hidden)timer=setInterval(()=>{frame++;render()},125);
}
pause.onclick=()=>{stopped=!stopped;play()};
motion.onchange=()=>{stopped=motion.matches;play()};
document.addEventListener('visibilitychange',()=>{sync();play()});
function resize(){
  canvas.width=Math.min(420,Math.max(248,Math.round(canvas.clientWidth/1.65)));
  sync();
}
window.addEventListener('resize',resize);
resize();play();setInterval(sync,30000);

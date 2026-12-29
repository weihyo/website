
function draw(n){
toggle.textContent=n?'☀':'☾'
if(!document.querySelector("canvas"))return;
let c=document.querySelector('canvas').getContext('2d'),s=17,r=()=> (s=s*16807%2147483647)/2147483647,
box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.floor(x),Math.floor(y),w,h)},light=n?'#ffefbe':'#fff4bf',pine=n?'#0c1928':'#193f40'
let g=c.createLinearGradient(0,0,0,70);g.addColorStop(0,n?'#101734':'#8bcacb');g.addColorStop(.7,n?'#605581':'#ffcd94');g.addColorStop(1,n?'#df8985':'#fd9464');box(0,0,360,100,g)
for(let i=0;i<95;i++)box(r()*360,r()*43,n?1:Math.floor(r()*28),1,n?'#fff9':'#fff3')
for(let j=-11;j<=11;j++){let k=Math.round(Math.sqrt(128-j*j));box(225-k,33+j,2*k,1,light)}
for(let a=0;a<3;a++)for(let x=0;x<360;x++){
let y=44+a*9+7*Math.sin(x/24+a)+4*Math.sin(x/9)+2*Math.cos(x/4)+r()*2+8*Math.cos((x-224)/48)
box(x,y,1,80,(n?['#514772','#323860','#1e2c48']:['#cf9080','#837780','#45656b'])[a])}
box(0,68,360,32,n?'#34466a':'#85b1ad')
for(let i=0;i<640;i++)box(r()*360,68+r()*32,Math.ceil(r()*14),1,i%2?'#fff3':'#18354833')
for(let i=0;i<67;i++)box(222+(r()-.5)*34,68+r()*31,Math.ceil(r()*12),1,light+'ae')
function tree(x,y,h){box(x,y-h,2,h,pine);for(let j=0;j<h-3;j++){let w=Math.floor(j*.21*(.65+r()*.5));box(x-w,y-h+j,w*2+1,1,pine)}}
for(let x=0;x<154;x++){let y=75+Math.floor(x*.12+2*Math.sin(x/9));box(x,y,1,100,pine)}
for(let i=0;i<24;i++)tree(r()*77,83,15+r()*53)
for(let i=0;i<17;i++)tree(300+r()*60,74,8+r()*30)
box(77,62,41,22,'#683f36');box(81,67,12,10,'#ffbf52');box(86,67,2,10,pine);box(101,68,9,16,pine);box(105,46,5,13,pine)
for(let j=0;j<17;j++)box(88-j,48+j,20+j*2,1,j<3?'#ffb25d':'#bd5137')
box(71,65,54,2,pine);tree(128,92,38);box(294,73,66,3,pine)
for(let i=0;i<8;i++)box(106+Math.sin(i)*3,43-i*3,4+i,2,'#fff6')
}
const toggle=document.querySelector('#theme');
function update(dark){
  document.body.classList.toggle('dark',dark);
  draw(dark);
}
update(localStorage.getItem('mode')==='dark');
toggle.onclick=()=>{
  update(!document.body.classList.contains('dark'));
  localStorage.setItem('mode',document.body.className);
};

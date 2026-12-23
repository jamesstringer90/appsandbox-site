import {createKeep} from './keep.js'
const el=id=>document.getElementById(id)
const hud=el('hud').getContext('2d'),chart=el('chart').getContext('2d')
hud.imageSmoothingEnabled=false
const buttons=[...document.querySelectorAll('button')]
let keyboard=false
buttons.forEach((b,i)=>b.onclick=()=>{keyboard=!!i;buttons.forEach(v=>v.setAttribute('aria-pressed',v===b))})
const numbers=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111']
function rect(x,y,w,h,c){hud.fillStyle=c;hud.fillRect(x,y,w,h)}
function digits(x,y,n){
 for(const ch of String(n).padStart(2,'0')){
  const bits=numbers[+ch]
  for(let d=1;d>=0;d--)for(let k=0;k<15;k++)if(+bits[k])rect(x+k%3*3+d,y+Math.floor(k/3)*3+d,3,3,d?'#200d13':k>8?'#ffbb55':'#fff1b4')
  x+=12
 }
}
function display(s,props){
 const {t,key,fire,ammo}=s
 hud.clearRect(0,0,480,270)
 const tint=hud.createRadialGradient(240,135,119,240,135,291)
 tint.addColorStop(0,'#13071c00');tint.addColorStop(1,'#0b0214b5')
 rect(0,0,480,270,tint)
 for(let x of [10,407]){
  rect(x,238,63,25,'#130d19e0');rect(x,237,63,1,'#d8934a');rect(x,263,63,1,'#502334')
 }
 rect(17,248,13,6,'#d22e38');rect(21,244,5,14,'#d22e38');rect(17,248,13,1,'#ff9a65');rect(21,244,5,1,'#ff9a65')
 digits(34,243,100)
 for(let i=0;i<3;i++){let x=414+i*6;rect(x,247,5,11,'#b05222');rect(x+1,244,3,12,'#ffa73c');rect(x+1,246,1,9,'#fff5b6')}
 digits(440,243,ammo)
 for(let a of [-1,1]){
  rect(239+a*6,135,3,1,'#fffce4');rect(240,134+a*6,1,3,'#fffce4')
 }
 if(key){
  let img=props
  hud.drawImage(img,0,0,80,80,12,11,31,31)
  if(t<8.38)rect(0,0,480,270,'#07efff25')
 }
 const stage=t<2.31?'Clear the courtyard':t<6.19?'Clear the bridge':t<8.24?'Collect the key':t<10.8?'Approach the gate':t<12.1?'Unlock the gate':t<13?'Cross the threshold':'Gate cleared'
 const turn=Math.abs(s.yaw)>.04
 const input=t>=10.8&&t<11.17?['A','E']:fire?['RT','Left click']:turn?['LS ↑   RS '+(s.yaw<0?'←':'→'),'W + Mouse']:['LS ↑','W']
 el('activity').textContent=stage
 el('command').textContent=input[+keyboard]
 el('clock').textContent=t.toFixed(2).padStart(5,'0')+' / 15.00'
}
const samples=new Float32Array(300),lastRun=samples.slice()
let prev=-1,history=[]
function measure(t,dt){
 let k=Math.floor(t*20)
 if(k<prev){lastRun.set(samples);samples.fill(0)}
 if(dt>0){if(k>prev+1)samples.fill(dt,prev+1,k);samples[k]=Math.max(samples[k],dt);history.push(dt);if(history.length>24)history.shift()}
 if(prev===k)return
 prev=k
 chart.clearRect(0,0,900,50)
 for(let i of [0,100,200]){chart.fillStyle='#ffffff12';chart.fillRect(i*3,0,298,50)}
 for(let i=0;i<300;i++){
  let ms=samples[i]||lastRun[i];if(!ms)continue
  chart.fillStyle=i>k?'#766989':ms>27?'#ffa16b':'#9bbaff'
  chart.fillRect(i*3,50,2,-Math.min(50,Math.sqrt(ms)*4.15))
 }
 chart.fillStyle='#fafafa';chart.fillRect(k*3,0,2,50)
 const sorted=history.slice().sort((a,b)=>a-b)
 if(sorted.length)el('reading').textContent=sorted[Math.floor(sorted.length*.5)].toFixed(1)+' ms'
 el('area').textContent=['Courtyard','Lava bridge','Gatehouse'][Math.floor(t/5)]
}
async function play(){
 const game=await createKeep(el('screen'))
 const prop=document.createElement('canvas');prop.width=prop.height=160
 const ctx=prop.getContext('2d');ctx.drawImage(game.props,0,0)
 const img=ctx.getImageData(0,0,160,160)
 for(let i=0;i<img.data.length;i+=4)if(img.data[i+1]>img.data[i]*1.4&&img.data[i+1]>img.data[i+2]*1.3)img.data[i+3]=0
 ctx.putImageData(img,0,0)
 el('status').hidden=true
 let last,elapsed=0
 document.addEventListener('visibilitychange',()=>{last=undefined;history=[]})
 function frame(now){
  const dt=last===undefined?0:now-last;last=now;elapsed+=dt/1000
  let s=game.render(elapsed)
  display(s,prop);measure(s.t,dt)
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
play().catch(e=>el('status').textContent=e.message)

'use strict';
// The prompt gets a continuous lead-in. Keep all subsequent camera and VM cues
// on their existing clock, including the first response before the pan.
const leadIn=4, duration=(42+leadIn)*24;
function shot(i){
 const clock=(i-leadIn*24)/24,edit=clock-19;
 let camera=clock<6.46?Math.min(i,66):Math.round(66+134*clamp((clock-6.46)/3.95));
 if(clock>=17.62)camera=528+Math.round(72*clamp((clock-17.62)/2.08));
 if(clock>=34.6)camera=601+Math.round(82*clamp((clock-34.6)*24/82));
 const raw=4.79+Math.max(0,edit)*1.55;
 const detail=Math.max(0,Math.min(9.75,raw-10.625));
 return {camera,clock,detail,edit,t:raw-detail}
}
// The desktop is unchanged between VM state changes, until the pointer arrives.
function listFrame(clock){
 return clock<8.54?0:clock<8.83?1:clock<9.03?2:clock<9.15?3:clock<9.63?4:clock<10.06?5:6
}
function launcher(ui,desktop){
 const c=surface(2880,1620);c.scale(3,3);
 const chrome=appChrome(c,ui.symbols);
 const {rect,text,dot}=drawTools(c);
 const W=878,H=W*408/1160+27,x=(960-W)/2,y=(540-H)/2;
 // Button centers measured in the app window at 1160 × 408 logical pixels.
 const button=(t,u,v)=>[t,x+u*W/1160,y+27+v*W/1160];
 const route=[[10.15,477,239],button(11.07,112,25),button(11.57,112,25),button(11.99,105,94),button(12.29,167,94),button(12.73,248,94),button(13.07,305,125),button(13.79,305,125)];
 const configure=[[14.11,374,201],[14.74,234,26],[15.22,200,8],[15.68,200,8],[16.43,324,8],[16.81,324,8],[17.09,320,8],[17.39,315,8],[17.57,315,8],[18.05,364,38]];
 return function(clock,work,models,pointers){
 const empty=ps=>({surface:c.canvas,models:[],pointers:ps});
 const cross=smooth(13.76,14.1,clock);
 if(cross<1){
 c.drawImage(desktop,0,0,960,540);
 c.save();c.shadowColor='#03071e9c';c.shadowBlur=48;c.shadowOffsetY=18;box(c,x,y,W,H,11,'#18191d');c.restore();
 c.save();c.beginPath();c.roundRect(x,y,W,H,11);c.clip();
 rect(x,y,W,27,'#28292f');
 ['#ff5e58','#fdbd38','#36c84f'].forEach((col,i)=>dot(x+16+i*15,y+14,4.7,col));
 text(439,y+18,'App Sandbox',12,'#f1f3fa',650);c.translate(x,y+27);c.scale(W/1160,W/1160);chrome.library(clock);c.restore();
 if(cross===0)return empty(clock<10.15?[]:[[...pathAt(clock,route),0,Math.abs(clock-11.21)<.08||Math.abs(clock-13.65)<.09]]);
 }
 const layout=clock<15.48?0:clock<16.97?1:clock<17.26?2:3;

 const split=[320,576,528,480][layout];
 c.save();c.globalAlpha=cross;chrome.swarm(split,layout===0);
 const coords=layout===0?[[0,26,320,514],[320,26,320,514],[640,26,320,514]]:
 [[0,26,split,514],[split,26,960-split,252],[split,289,960-split,251]];
 const bounds=[[30,44,437,455],[514,46,434,222],[494,304,451,204]];
 const keep=[];
 for(let j=0;j<3;j++){
 const [px,py,pw,ph]=coords[j],u=px+1,v=py+.5,w=pw-2,h=ph-1;
 c.save();c.beginPath();c.rect(u,v,w,h);c.clip();
 if(j===2)c.drawImage(ui.guests[layout],u,v,w,h);else ui.guest(c,j,u,v,w,h);
 const start=[17.91,18.18,18.42][j],q=smooth(start,start+.38,clock);
 if(q>=1){c.drawImage(work,3*u,3*v,3*w,3*h,u,v,w,h);keep.push(models[j])}
 else if(q>0){
 const [a,b,d,e]=bounds[j],z=.13+.87*q;c.globalAlpha=q;
 c.drawImage(work,3*a,3*b,3*d,3*e,mix(u+w/2,a,q),mix(v+h*.91,b,q),d*z,e*z)
 }
 c.restore()
 }
 c.restore();
 if(clock<17.91)return empty(cross<1?[]:[[...pathAt(clock,configure),0,Math.abs(clock-15.46)<.08||clock>=16.81&&clock<17.45]]);
 return {surface:c.canvas,models:keep,pointers:[]}
 }
}

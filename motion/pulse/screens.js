'use strict';
function surface(w,h){
 const el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d',{alpha:false});
}
function box(c,x,y,w,h,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
const smooth=(a,b,t)=>{let q=Math.min(1,Math.max(0,(t-a)/(b-a)));return q*q*(3-2*q)};
function gradient(g,...colors){colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function terminal(shell){
 const back=surface(shell.width,shell.height),ctx=surface(shell.width,shell.height);
 for(const layer of [back,ctx])layer.scale(shell.width/1600,shell.height/1034);
 const c=back;
 c.drawImage(shell,0,0,1600,1034);
 c.shadowBlur=45;c.shadowOffsetY=18;c.shadowColor='#05052099';box(c,149,125,1302,749,19,'#17171b');c.shadowColor='transparent';
 box(c,149,125,1302,749,19,gradient(c.createLinearGradient(0,125,0,174),'#46454a','#353438'));
 box(c,150,173,1300,700,[0,0,18,18],'#161619');
 c.lineWidth=1.5;c.strokeStyle='#dad8ff50';c.beginPath();c.roundRect(149,125,1302,749,19);c.stroke();
 ;['#ff6059','#ffbd44','#28c840'].forEach((v,j)=>box(c,168+j*28,141,17,17,9,v));
 c.font='600 21px -apple-system,"DejaVu Sans",sans-serif';c.fillStyle='#e8e8ed';c.textAlign='center';c.fillText('Pulse — codex',800,157);
 const ink='#f1f1f2',dim='#a4a4ad',cyan='#79ccee',green='#8fdaa9';
 function txt(ctx,x,y,str,col=ink,w=400,sz=30){
 ctx.font=w+' '+sz+'px Menlo,"DejaVu Sans Mono",monospace';ctx.fillStyle=col;ctx.textAlign='left';ctx.fillText(str,x,y)
 }
 const prompt='Use App Sandbox MCP to spin up 3 VMs in Swarm Manager and design a pair of headphones. I’ll need a CAD model, PCB layout, wiring diagram and a slick 15-second ad.';
 const sentAt=5.5,typingStart=.38,typingEnd=leadIn+sentAt-1.6;
 // Play short runs with a gradual change of pace across each phrase.
 // A thumb tap and the next letter share a beat, including at a line wrap.
 const fingers=['1qaz','2wsx','3edc','45rtfgvb','67yuhjnm','8ik','9ol','0p'];
 const finger=ch=>fingers.findIndex(group=>group.includes(ch));
 const rolls=new Set('us se an nd in de gn me so he ea ph on ne es wi ng ic ck up sp to er ad'.split(' '));
 const keys=[];
 let time=0,pace=1;
 for(let i=0;i<prompt.length;i++){
  const ch=prompt[i],prev=prompt[i-1],f=finger(ch),g=finger(prev);
  const target=/[0-9]/.test(ch)?1.13:ch===' '?1.04:rolls.has(prev+ch)?.86:f===g?1.1:.97;
  pace+=(target-pace)*.36;
  let gap;
  if(ch===' ')gap=36;
  else if(prev===' ')gap=56;
  else if(f===g)gap=ch===prev?78:84;
  else if(rolls.has(prev+ch))gap=49;
  else if((f<4)!==(g<4))gap=61;
  else gap=68+Math.abs(f-g)*2;
  keys.push(time+=gap*pace);
 }
 for(let i=0;i<keys.length;i++)keys[i]=typingStart+(typingEnd-typingStart)*keys[i]/time;
 // Pre-wrap whole words to avoid moving a word after it has appeared.
 ctx.font='30px Menlo,"DejaVu Sans Mono",monospace';
 const rows=[''];
 for(const word of prompt.split(' ')){
  const line=rows.at(-1),next=line?line+' '+word:word;
  if(ctx.measureText(next).width>1187)rows.push(word);
  else rows[rows.length-1]=next;
 }
 const log=[
 [5.67,"I'll launch the three desktops and split up the work."],
 [7.63,"Connected to App Sandbox via MCP."],
 [9.15,"Started Windows 11."],[9.63,"Started Ubuntu."],[10.06,"Started macOS."],
 [14.35,"All three desktops are visible in Swarm Manager."],
 [19.02,"I started three agents on your headphone design."],
 [20.13,"CAD · Fitted the headband and rails."],
 [21.55,"Blender · Modeled the headband and pads."],
 [22.03,"CAD · Assembled both earcups."],
 [23.18,"Final Cut · Placed the opening shots."],
 [24.76,"CAD · Fitted the voice coil and magnet."],
 [25.64,"Blender · Set the materials and studio lights."],
 [26.61,"CAD · Laid out the audio board."],
 [27.50,"CAD · Routed the speaker leads."],[28.09,"Final Cut · Added titles and the audio track."],
 [28.64,"Blender · Keyframed the turntable."],
 [29.67,"CAD · Seated the battery in the left cup."],
 [30.97,"Blender · Rendered 120 frames."],
 [31.84,"CAD · Saved the exploded assembly."],
 [32.64,"Final Cut · Checked the cut against the audio."],
 [33.84,"Final Cut · Exporting PULSE-Launch.mp4…"],
 [34.62,"Final Cut · Exported the 15-second film."],
 [35.54,"Saved PULSE.SLDASM and PULSE.blend."],
 [36.35,"Verified PULSE-Launch.mp4 · 15 seconds"]
 ];
 function drawTerminal(t){
 const c=ctx;c.drawImage(back.canvas,0,0,1600,1034);
 const sent=t>=sentAt,done=t>=37.46,elapsed=t+leadIn;
 let count=0;
 while(count<keys.length&&keys[count]<=elapsed)count++;
 const lines=[];
 let remaining=count;
 for(const row of rows){
  const trailingSpace=remaining===row.length+1;
  lines.push(row.slice(0,remaining)+(trailingSpace?' ':''));
  if(remaining<=row.length+1)break;
  remaining-=row.length+1;
 }
 const entries=log.filter(([when])=>when<=t);
 // Keep the input baseline pinned just above the footer. Once submitted,
 // stack the actual replies under it instead of reserving a blank reply.
 const baseline=757, lineHeight=39, replyLine=617;
 const shift=51*entries.length+(done?153:0);
 const start=(sent?replyLine:baseline)-lineHeight*(lines.length-1);
 c.save();c.beginPath();c.rect(152,179,1296,sent?461:661);c.clip();
 c.translate(0,-Math.max(0,shift-(start-465)));
 c.strokeStyle='#74747d';c.lineWidth=2;c.beginPath();c.roundRect(179,204,1000,188,13);c.stroke();
 txt(c,208,250,'>_',cyan,600);txt(c,267,250,'OpenAI Codex',ink,600);
 txt(c,210,313,'model:',dim);txt(c,424,313,'gpt-7 default',ink);txt(c,716,313,'/model to change',cyan,400,26);
 txt(c,210,359,'directory:',dim);txt(c,424,359,'~/Studio/Pulse');
 c.restore();
 c.save();c.beginPath();c.rect(152,179,1296,sent?461:661);c.clip();c.translate(0,-shift);
 box(c,166,start-44,1265,lines.length*lineHeight+(sent?27:36),2,sent?'#222227':'#2b2b30');
 txt(c,177,start,'›',sent?dim:ink,600);
 lines.forEach((line,k)=>txt(c,213,start+lineHeight*k,line));
 if(!sent&&(count<prompt.length||elapsed%1<.57))c.fillRect(214+c.measureText(lines.at(-1)).width,baseline-25,16,32);
 for(const [i,[when,msg]] of entries.entries()){
 const y=replyLine+51*(i+1);
 txt(c,179,y,'•',cyan);txt(c,213,y,msg.slice(0,Math.ceil((t-when)*127)),i===entries.length-1?ink:'#c2c4cb',400,28)
 }
 c.restore();
 if(sent){
 if(!done){
 const symbol=['◐','◓','◑','◒'][Math.floor(t*6)%4];
 txt(c,178,677,symbol,cyan);txt(c,213,677,'Working',ink,600,27);
 txt(c,352,677,'('+Math.floor(t-sentAt)+'s • esc to interrupt)',dim,400,26);
 }else{
 txt(c,180,516,'•',green);txt(c,213,516,'Done. Your headphone design and launch video are ready.',ink,600);
 txt(c,213,572,'exports/PULSE-Launch.mp4',cyan);
 txt(c,213,625,'PULSE.SLDASM     PULSE.blend',ink,400,28)
 }
 box(c,166,709,1265,75,2,'#2b2b30');txt(c,177,baseline,'›');txt(c,211,baseline,'Ask Codex to do anything','#939399');
 if(done&&t%1<.57){c.fillStyle=ink;c.fillRect(210,733,16,29)}
 }
 txt(c,209,836,'gpt-7 default · ~/Studio/Pulse',dim,400,26);
 return c.canvas
 }
 // Return the latest due key, or the frame clock when the cursor blinks.
 drawTerminal.sample=(seconds,frame)=>{
  if(frame/24>=leadIn+sentAt)return frame/24-leadIn;
  if(seconds>=typingEnd){
   // During the reading hold only the caret changes.
   const tick=Math.floor(seconds)+(seconds%1<.57?0:.57);
   return Math.max(typingEnd,tick)+1e-7-leadIn;
  }
  let i=0;
  while(i<keys.length&&keys[i]<=seconds)i++;
  return (i?keys[i-1]+1e-7:0)-leadIn
 };
 return drawTerminal;
}
function manager(assets,desktop,editorDesktop){
 const c=surface(2880,1620);c.scale(3,3);
 const logo=wordmark();let studio;
 const launch=launcher(assets,desktop);
 const drawFrame=function(t,clock,detail,edit){
 if(clock>=17.75){studio??=workspaceArt(assets,editorDesktop);c.drawImage(studio,0,0,960,540)}
 const models=[],pointers=[];
 if(clock>=17.75){
 models.push(cad(c,t,pointers,detail),blender(c,edit,pointers),editor(c,edit,false,pointers,logo,drawFrame.stills));
 }
 if(clock<19)return launch(clock,c.canvas,models,pointers);
 return {surface:c.canvas,models,pointers}
 };drawFrame.logo=logo;return drawFrame;
}
function pointer(id,hit,left,above){
 const el=document.createElement('canvas');el.width=264;el.height=112;
 const c=el.getContext('2d');c.scale(3,3);c.translate(left?65:8,above?17:8);
 if(hit){c.strokeStyle='#8fa6ff';c.lineWidth=1.7;c.beginPath();c.arc(0,0,7,0,Math.PI*2);c.stroke()}
 c.shadowColor='#000a';c.shadowBlur=6;c.shadowOffsetY=3;
 c.fillStyle=id?'white':'black';c.strokeStyle=id?'#6954df':'white';c.lineWidth=1.2;
 c.beginPath();c.moveTo(0,0);c.lineTo(.2,15);c.lineTo(4.1,11);c.lineTo(7,17);c.lineTo(10,15.7);c.lineTo(7,9.8);c.lineTo(13,9.5);c.closePath();c.fill();c.stroke();
 if(id){c.translate(left?-70:0,above?-23:0);box(c,12,10,49,15,3,'#19191de5');c.fillStyle='white';c.font='bold 9px "DejaVu Sans",sans-serif';c.fillText('Agent '+id,16,21)}
 return el;
}

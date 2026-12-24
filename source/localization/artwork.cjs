const fs=require('fs'),{execFileSync:run}=require('child_process')
const base='../dist/',labels=require('./labels.json')
const source=x=>('data:image/'+(x.endsWith('svg')?'svg+xml':'png')+';base64,'+fs.readFileSync(x).toString('base64'))
run('magick',[base+'motion/pulse/desk.webp','desk.png'])
const desk=source('desk.png'),logo=source('icon.png'),gpu=source(base+'media/gpu-sharing.png')
for(const [code,d] of Object.entries(labels)){
 const dest=base+code+'/media/'
 fs.mkdirSync(dest,{recursive:true})
 const font='Noto Sans CJK '+({'zh-cn':'SC','zh-tw':'TC',ja:'JP',ko:'KR'}[code])
 const svg=(w,h,body)=>'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+w+'" height="'+h+'">'+body+'</svg>'
 const text=(s,x,y,sz,c='#0a162d',anchor='start')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-family="'+font+'" font-weight="bold" font-size="'+sz+'" fill="'+c+'">'+s+'</text>'
 const image=(src,x,y,w,h)=>'<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" xlink:href="'+src+'"/>'
 const fontSize=code=='ja'?43:code=='ko'?48:52
 const social=svg(1200,630,image(desk,0,-8,1200,675)+'<defs><radialGradient id="light" cx="0" cy="0" r="1"><stop offset=".5" stop-color="white" stop-opacity=".98"/><stop offset=".82" stop-color="white" stop-opacity=".9"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient></defs><rect width="595" height="263" fill="url(#light)"/>'+image(logo,40,19,48,48)+text('App Sandbox',95,53,26)+text(d['@line1'],46,113,fontSize)+text(d['@line2'],46,171,fontSize,'#164feb')+text(d['@line3'],48,217,code=='ja'?27:31))
 const render=(s,name)=>{fs.writeFileSync('diagram.svg',s);run('inkscape',['diagram.svg','-o',name])}
 render(social,'card.png')
 run('magick',['card.png','-sampling-factor','4:4:4','-quality','92',dest+'app-sandbox-computer-use.jpg'])
 const block=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>'
 const row=(s,x,y)=>text(s,x,y+13,37,'#f4f6fb','middle')
 const t=code.startsWith('zh')?(code=='zh-cn'?' 虚拟机':' 虛擬機器'):' VM'
 const diagram=svg(2304,993,image(gpu,0,0,2304,993)+block(44,21,2220,96,'#151619')+row(d['@home'],402,74)+row('Windows 11'+t,1152,74)+row('Ubuntu'+t,1902,74)+[1152,1902].map(x=>block(x-245,580,490,72,'#292b30')+row(d['@vgpu'],x,616)).join('')+[750,887].map((y,i)=>block(662,y-35,980,70,'#292b30')+row(d[i?'@physical':'@driver'],1152,y)).join(''))
 render(diagram,dest+'gpu-sharing.png')
}

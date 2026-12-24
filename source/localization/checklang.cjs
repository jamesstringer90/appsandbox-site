const fs=require('fs'),vm=require('vm'),a=fs.readFileSync('language.js','utf-8')
const cases=[['zh-Hant-HK','zh-tw'],['zh-TW','zh-tw'],['zh-CN','zh-cn'],['zh-Hans','zh-cn'],['zh','zh-cn'],['ja-JP','ja'],['ko','ko'],['ko-KR','ko'],['en-US',''],['es',''],['ja','zh-cn','zh-cn'],['zh-CN','','en'],['ja','','ja','ko']]
for(const [lang,dest,saved,walk] of cases){
 const ctx={navigator:{languages:[lang]},URL,location:{href:'https://example.com/computer-use/?host=mac#skydive',replace:u=>{ctx.result=u}},localStorage:{getItem:()=>saved},document:{documentElement:{lang:walk||'en',dataset:{route:'/computer-use/'}}},window:{},addEventListener:()=>{}}
 vm.runInNewContext(a,ctx)
 if((ctx.result||'')!==(dest?'https://example.com/'+dest+'/computer-use/?host=mac#skydive':''))throw Error(lang)
}
console.log(cases.length+' language routing tests passed')

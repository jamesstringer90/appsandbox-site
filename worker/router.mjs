// The build places files and packages in module-local constants.
// All responses are public product data. Never forward client credentials.
const common = {
  "X-Content-Type-Options":"nosniff",
  "Referrer-Policy":"strict-origin-when-cross-origin",
  "Permissions-Policy":"geolocation=(), camera=(), microphone=()"
}
function binary(str) {
  const raw = atob(str), bytes = new Uint8Array(raw.length)
  for (let i=0; i<raw.length; ++i) bytes[i]=raw.charCodeAt(i)
  return bytes
}
function response(body,status,headers={}) {
  return new Response(body,{status,headers:{...common,...headers}})
}
function interval(range,size) {
  if (!range) return [0,size-1]
  const m=/^bytes=(\d*)-(\d*)$/.exec(range)
  if (!m || (!m[1] && !m[2])) return null
  const start=m[1]?Number(m[1]):Math.max(size-Number(m[2]),0)
  const end=m[1]&&m[2]?Math.min(Number(m[2]),size-1):size-1
  return start<=end&&start<size?[start,end]:null
}
const unavailable=()=>response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/design.css"><title>Download unavailable | App Sandbox</title><main class="wrap narrow shell"><h1>Download temporarily unavailable</h1><p>We couldn’t retrieve the release file. <a class="textlink" href="/download/">Try the download again</a> or open Releases in the <a class="textlink" href="https://github.com/jamesstringer90/appsandbox">App Sandbox repository</a>.</p></main></html>',503,{"Content-Type":"text/html; charset=utf-8","Retry-After":"60","Cache-Control":"no-store"})
async function download(request,key,asset){
  const filename=key.split('/').pop()
  const headers={"Content-Type":"application/zip","Content-Disposition":'attachment; filename="'+filename+'"',"Accept-Ranges":"bytes","Cache-Control":"private, no-store","ETag":'"'+asset.sha+'"'}
  const range=request.headers.get('Range')
  const bounds=interval(range,asset.size)
  if (!bounds) return response(null,416,{'Content-Range':'bytes */'+asset.size})
  const [first,last]=bounds
  const expected='bytes '+first+'-'+last+'/'+asset.size
  const upstreamHeaders={'Accept':'application/octet-stream','User-Agent':'App-Sandbox-Downloads','Accept-Encoding':'identity'}
  if (range) upstreamHeaders.Range='bytes='+first+'-'+last
  for (const origin of [asset.url,asset.api]) {
    try {
      let url=origin
      for(let redirect=0;redirect<4;redirect++){
        const result=await fetch(url,{method:request.method,headers:upstreamHeaders,redirect:'manual'})
        if ([301,302,303,307,308].includes(result.status)) {
          const loc=result.headers.get('Location')
          if(result.body)await result.body.cancel()
          if(!loc)break
          const next=new URL(loc,url)
          if(next.protocol!=='https:'||!['github.com','release-assets.githubusercontent.com','objects.githubusercontent.com','github-releases.githubusercontent.com'].includes(next.hostname))break
          url=next.href
          continue
        }
        const length=result.headers.get('Content-Length')
        if(result.status!==(range?206:200) || (range && result.headers.get('Content-Range')!==expected) ||
           (length!==null && Number(length)!==last-first+1) || /json|html|text\//i.test(result.headers.get('Content-Type')||'')){
          if(result.body)await result.body.cancel()
          break
        }
        headers['Content-Length']=String(last-first+1)
        if(range) headers['Content-Range']=expected
        return response(request.method==='HEAD'?null:result.body,result.status,headers)
      }
    } catch { /* The API is a second origin for the same pinned file. */ }
  }
  return unavailable()
}
export default {
 async fetch(request){
  const path=new URL(request.url).pathname
  if (!['GET','HEAD'].includes(request.method))return response(null,405,{Allow:'GET, HEAD'})
  if (Object.hasOwn(packages,path)) return download(request,path,packages[path])
  const redirect=to=>response(null,302,{Location:to})
  const retired=/^\/(releases|support|troubleshooting|trust|graphics-tests(?:\/(?:hlk|vkd3d))?)(?:\/(?:index\.html)?)?$/.exec(path)
  if(retired){
   const name=retired[1]
   const to=name==='releases'?'https://github.com/jamesstringer90/appsandbox/releases':
    name==='support'||name==='troubleshooting'?'https://github.com/jamesstringer90/appsandbox/issues':
    name==='trust'?'/download/':'/gaming/'
   return response(null,301,{Location:to})
  }
  if(/^\/game-testing(?:\/(?:index\.html)?)?$/.test(path))return response(null,301,{Location:'/gaming/'})
  if(path==='/demo.html')return redirect('/computer-use/#swarm')
  if(/^\/(?:swarm-manager|compare)(?:\/(?:index\.html)?)?$/.test(path))
   return response(null,301,{Location:'/computer-use/'})
  if(/^\/parallel-qa(?:\/(?:index\.html)?)?$/.test(path))return response(null,301,{Location:'/developers/'})
  if(/^\/(?:build-comparison|recompilation)(?:\/(?:index\.html)?)?$/.test(path))return response(null,301,{Location:'/developers/#verify'})
  if(!path.endsWith('/')&&Object.hasOwn(files,path+'/index.html'))return redirect(path+'/')
  const key=path.endsWith('/')?path+'index.html':path
  const exists=Object.hasOwn(files,key)
  const [type,payload,etag]=files[exists?key:'/404/index.html']
  const headers={'Content-Type':type,'Cache-Control':type.startsWith('text/html')||key==='/checksums.json'?'no-cache':'private, max-age=3600','ETag':etag}
  if(exists&&request.headers.get('If-None-Match')===etag)return response(null,304,headers)
  if(key.startsWith('/sdk/'))headers['Content-Disposition']='attachment; filename="'+key.split('/').pop()+'"'
  const data=binary(payload)
  headers['Content-Length']=String(data.length)
  const missing=!exists || key==='/404/index.html' || key==='/404.html'
  return response(request.method==='HEAD'?null:data,missing?404:200,headers)
 }
}

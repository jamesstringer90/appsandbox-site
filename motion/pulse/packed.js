'use strict';
// A gzip stream of byte planes. Decode directly into the interleaved WebGL layout.
async function unpack(url,layout){
 const response=await fetch(url);
 if(!response.ok)throw Error('Missing mesh '+url);
 const raw=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const data=new ArrayBuffer(raw.byteLength),bytes=new Uint8Array(raw);
 let cursor=0;
 function read(Type,n,stride){
  const output=new Type(data,cursor,n*stride),size=Type.BYTES_PER_ELEMENT;
  for(let i=0;i<stride;i++){
   let value=0;
   for(let j=0;j<n;j++){
    let delta=bytes[cursor+j]|bytes[cursor+j+n]<<8;
    if(size===4)delta|=bytes[cursor+j+2*n]<<16|bytes[cursor+j+3*n]<<24;
    output[j*stride+i]=value=(value+delta)|0;
   }
   cursor+=size*n
  }
 }
 if(layout){
  for(const [,n,count] of await layout){read(Uint16Array,n,10);read(Uint16Array,count,1)}
 }else{
  const n=new DataView(raw).getUint32(0,true);
  new DataView(data).setUint32(0,n,true);cursor=4;
  read(Uint16Array,n,9);
  const Type=url==='pulse.gz'?Uint16Array:Uint32Array;
  read(Type,(raw.byteLength-cursor)/Type.BYTES_PER_ELEMENT,1);
 }
 if(cursor!==raw.byteLength)throw Error('Incomplete mesh '+url);
 return data
}

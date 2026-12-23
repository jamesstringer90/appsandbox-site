import {readFileSync} from 'node:fs'

// Pull the dialog, client list, gesture handlers and client-specific steps from
// the same app document as the interactive desktop. No host bridge on the web.
export function clientGuide(){
 const markup=JSON.parse(readFileSync('motion/app-documents.js','utf8').split(' = ').slice(1).join(' = ').trim().replace(/;$/,'')).library
 function part(a,b){
  const i=markup.indexOf(a),j=markup.indexOf(b,i+1)
  if(i<0||j<0)throw Error('Missing App Sandbox UI fragment '+a)
  return markup.slice(i,j)
 }
 const css=part('<style>','</style>').slice(7).replace(':root {',':host {')
 const form=part('<div class="modal-overlay" id="mcp-overlay">','<div class="modal-overlay" id="log-overlay">')
  .replace('class="modal-overlay"','class="active"')
  .replace('role="dialog" aria-modal="true" aria-labelledby="mcp-title"','')
  .replace(/ on(?:click|change)="[^"]*"/g,'')
 const render=part('function renderMcpGuide()', 'function openMcpDetails()')
 const copy=part('async function copyMcpField','function updateHostInfo')
 return `export function mount(root){
 const document={getElementById:id=>root.getElementById(id),createElement:tag=>window.document.createElement(tag)}
 const hostBridge={isMac:/Mac/.test(navigator.userAgentData?.platform||navigator.platform)}
 root.innerHTML='<style>'+ ${JSON.stringify(css)} +`
 +JSON.stringify(`
 dialog{margin:auto;padding:0;border:0;background:transparent;width:min(96vw,612px);color:var(--text);color-scheme:dark;font:14px/1.4 -apple-system,system-ui,sans-serif;max-height:96dvh}
 dialog::backdrop{background:#08122880}
 #mcp-overlay .modal{width:100%;max-height:92dvh;border-radius:12px}
 #mcp-overlay p{color:#c1c5cb;line-height:1.45}
 #mcp-overlay select{height:34px}
 #mcp-overlay .mcp-field textarea{min-height:40px}
 #mcp-overlay :focus-visible{outline:2px solid var(--accent);outline-offset:1px}
 @media(max-width:520px){.mcp-field{flex-direction:column}.mcp-field textarea{width:100%;flex:none}#mcp-overlay .modal{padding:14px}}
 </style><dialog aria-labelledby="mcp-title">${form}</dialog>`)+`
 const dialog=root.querySelector('dialog'),client=root.getElementById('mcp-client')
 // Never present a sample endpoint or file location as the visitor's own.
 for(const [id,value] of [['mcp-url','<server URL>'],['mcp-file','<connection file>']]){
  const field=root.getElementById(id)
  field.value=value
  field.parentElement.hidden=true
  field.parentElement.style.display='none'
  root.querySelector('label[for="'+id+'"]').remove()
 }
 client.insertAdjacentHTML('afterend','<p>Open <b>MCP online</b> in App Sandbox on this computer. Use the server URL, connection file and commands shown there.</p>')
 ${render}
 ${copy}
 function update(){
  renderMcpGuide()
  let step=0
  for(const field of root.querySelectorAll('#mcp-steps .mcp-field')){
   const action=field.parentElement.firstChild
   const shell=hostBridge.isMac?'Terminal':'PowerShell'
   if(step++===0){
    if(client.value==='codex')action.textContent='In '+shell+', run the first command from MCP online once to register the server with Codex.'
    else if(client.value==='claude')action.textContent=action.textContent.replace('run this once','run the first command from MCP online once')
    else if(client.value==='copilot')action.textContent=action.textContent.replace('Merge the appsandbox entry','Copy the appsandbox entry from MCP online and merge it')
   }else action.textContent=action.textContent.replace('Run this','Run the launch command from MCP online').replace('run this','run the launch command from MCP online')
   field.remove()
  }
  for(const li of root.querySelectorAll('#mcp-steps li'))if(li.firstChild?.nodeType===3)li.firstChild.textContent=li.firstChild.textContent.replace('URL above','URL from MCP online').replace('connection file below','connection file listed in MCP online')
 }
 client.value="codex"
 client.onchange=update
 root.querySelector('.mcp-test button').onclick=e=>copyMcpField('mcp-prompt',e.currentTarget)
 root.getElementById('mcp-prompt').onclick=e=>e.target.select()
 root.querySelector('.primary').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 return value=>{
  client.value=value||client.value||'codex'
  update()
  dialog.showModal()
  client.focus()
 }
}`

}

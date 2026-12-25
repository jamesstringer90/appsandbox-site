(()=>{
 const all=sel=>Array.from(document.querySelectorAll(sel))
 const order=['win','linux','mac']
 function front(os) {
   const i=order.indexOf(os)
   all('[data-for]').forEach(el=>el.hidden=el.dataset.for!==os)
   all('.glass').forEach(el=>el.dataset.slot=(order.indexOf(el.dataset.os)-i+3)%3)
   all('.os-pick button').forEach(el=>el.setAttribute('aria-pressed',String(os===el.dataset.os)))
 }
 all('[data-os]').forEach(el=>el.onclick=()=>front(el.dataset.os))
 const hosts=all('[data-host]')
 hosts.forEach(el=>el.onclick=()=>{
   hosts.forEach(h=>{
     h.setAttribute('aria-pressed',String(h===el))
     document.getElementById(h.dataset.host).hidden=h!==el
   })
 })




// Localize labels when the shared artwork is built. Dynamic text uses the same catalogue.
const dictionary=window.vmDemoLabels||{}
const tr=(key,fallback=key)=>dictionary[String(key).trim().replace(/\s+/g,' ')]??fallback
const localized=!!window.vmDemoLabels

// Slot widths in each app's SVG coordinates. Only compress labels that would
// actually cross a control edge. Preserve font height and cursor coordinates.
const slots={
 'MCP online 127.0.0.1:51152':171,'Show Log':75,'New Sandbox':91,Running:47,Open:35,
 Activity:62,Calendar:61,Unread:64,Channels:76,Chats:58,'Pulse design':148,
 'Meet now':89,Chat:55,'New mail':66,'Quick steps':107,'Read / Unread':119,'Reply all':85,
 'High importance':127,'Pulse print approval':187,'Print quantities':187,'Retail photography':185,'Supplier lead times':184,
 'Save to OneDrive':177,'Open in Excel':177,'We need to confirm by 12:30…':270,
 'The printer sent over the new rates for the Pulse launch.':455,
 'I’ve confirmed the quantities for all four items.':370,'Thanks. Maya, can you send the updated costs?':386,
 'I emailed the quote. Can I book the print run?':499,'We need the 12:30 slot to make Friday’s launch.':499,
 'Thanks, Maya. Go ahead with the $8,250 order.':433,
 File:32,Home:54,Off:21,Share:48,AutoSave:66,Comments:69,Clipboard:108,Conditional:79,'Formatting ▾':78,
 'Format as':73,'Table ▾':72,'Styles ▾':65,'Add-ins':62,Cell:65,'Revit window':41,
 'Select ▾':47,Component:70,Ceiling:40,'Roof ▾':43,'Floor ▾':42,
 'Curtain System':73,'Curtain Grid':74,'Railing ▾':53,Ramp:53,'Model Group ▾':86,'Model Line':85,
 'Room Separator':84,'Tag Room ▾':83,'Tag Area ▾':80,'By Face':36,Shaft:39,'Ref Plane':54,
 Viewer:54,'Edit Type':50,Apply:42,'Graphic Display…':103,'Visibility/Graphics…':103,'Project Browser - Atrium':180,
 '1 HOUR':243,Subscribe:94,'82K subscribers':151,'14K':41,'Messages · now':154,
 'Can you check Teams? We’ll lose':377,'our print slot at 12:30.':377
}
function labels(root){
 if(!localized)return
 const fit=[]
 for(const e of root.querySelectorAll('text,title')){
  let key=e.textContent.trim().replace(/\s+/g,' ')
  if(key==='Window'&&e.closest('.revit'))key='Revit window'
  if(key==='Share'&&e.closest('.safari-window'))key='YouTube share'
  if(key==='Pulse_Print_Costs.xlsx - Excel'){
   e.textContent=tr('Pulse_Print_Costs.xlsx')+'  -  Excel'
   continue
  }
  if(!Object.hasOwn(dictionary,key))continue
  e.textContent=tr(key)
  if(e.localName!=='text')continue
  const x=Number(e.getAttribute('x'))
  if(key==='File'&&e.closest('.revit'))e.setAttribute('x',7)
  if(key==='File'&&e.closest('.excel'))e.setAttribute('x',8)
  if(key==='Subscribe'){e.setAttribute('x',311);e.setAttribute('text-anchor','middle')}
  if(key==='14K'){e.setAttribute('x',575);e.setAttribute('text-anchor','middle')}
  if(key==='1 HOUR')e.setAttribute('font-size','56')
  if(key==='FUNNY'||key==='CATS')e.setAttribute('letter-spacing','0')
  if(key.startsWith('One Hour of')){
   e.removeAttribute('textLength')
   fit.push([e,768])
  }
  let width=slots[key]
  if(key.startsWith('Structure Steel'))width=1050
  if(key.startsWith('Insert Draw'))width=855
  if(x===655)width=549
  if(x===325&&key.endsWith('…'))width=268
  if(x===194&&e.closest('.safari-window'))width=148
  if(x===34&&e.closest('.teams'))width=61
  if(width)fit.push([e,width])
 }
 const sizes=fit.map(([e])=>e.getComputedTextLength())
 fit.forEach(([el,width],i)=>{
  if(sizes[i]>width){
   el.setAttribute('lengthAdjust','spacingAndGlyphs')
   el.setAttribute('textLength',width)
  }
 })
}
function fileLabels(root){
 const it=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 for(let n=it.nextNode();n;n=it.nextNode()){
  const key=n.data.trim()
  if(key)n.data=n.data.replace(key,tr(key))
 }
 for(const input of root.querySelectorAll('[placeholder]'))input.placeholder=tr(input.placeholder)
}

// SVG definitions for the virtual machine presentations. Icons and wallpaper from motion/desktop-art.js.
const ubuntuWallpaper="<svg class=\"desktop-vector ubuntu-vector\" viewBox=\"0 0 1920 1080\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\"><defs><linearGradient id=\"ubg\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop stop-color=\"#5b2041\"/><stop offset=\".5\" stop-color=\"#70284f\"/><stop offset=\"1\" stop-color=\"#af4764\"/></linearGradient><radialGradient id=\"uc\" cx=\".47\" cy=\".54\" rx=\".75\" r=\".75\"><stop stop-color=\"#68274c\"/><stop offset=\".48\" stop-color=\"#65264a\"/><stop offset=\".75\" stop-color=\"#5b2141\"/><stop offset=\"1\" stop-color=\"#3c1428\"/></radialGradient></defs><path fill=\"url(#ubg)\" d=\"M0 0h1920v1080H0z\"/><path d=\"M500-30C815-220 1410-210 1645 32C1840 312 1815 630 1610 928C1500 1090 1210 1180 770 1120C400 1072 148 1020 146 658C146 323 304 35 500-30Z\" fill=\"url(#uc)\"/><g transform=\"translate(742 322) scale(.7785714)\" fill=\"#b38ea6\"><path fill-rule=\"evenodd\" d=\"M559.967,283.733c.019-1.242.033-2.486.033-3.733s-.013-2.491-.033-3.733h-140.018c-.047-1.782-.136-3.554-.249-5.319l46.552-4.893c-.073-1.245-.16-2.487-.253-3.727l92.671-9.74c-.12-1.24-.249-2.478-.385-3.713l-92.594,9.732c-.113-1.241-.232-2.48-.364-3.716l-46.782,4.917c-.165-1.144-.344-2.282-.537-3.417l46.276-9.836c-.177-1.236-.368-2.467-.564-3.697l90.598-19.257c-.25-1.22-.508-2.438-.774-3.652l-90.443,19.224c-.216-1.227-.439-2.453-.674-3.673l-46.731,9.933c-.284-1.12-.582-2.235-.894-3.344l45.862-14.902c-.282-1.218-.577-2.43-.877-3.64l87.147-28.316c-.377-1.187-.761-2.371-1.153-3.551l-86.925,28.244c-.32-1.205-.646-2.408-.985-3.605l-46.527,15.118c-.401-1.083-.815-2.16-1.241-3.231l45.262-20.152c-.386-1.191-.784-2.375-1.188-3.558l82.436-36.703c-.499-1.141-1.008-2.276-1.522-3.409l-82.154,36.578c-.423-1.174-.851-2.346-1.292-3.511l-46.106,20.528c-.512-1.035-1.037-2.062-1.573-3.082l44.403-25.636c-.488-1.155-.988-2.303-1.494-3.448l76.582-44.215c-.616-1.082-1.239-2.159-1.869-3.232l-76.257,44.027c-.523-1.135-1.052-2.266-1.593-3.391l-45.378,26.199c-.617-.975-1.246-1.941-1.886-2.899l43.184-31.375c-.588-1.11-1.188-2.213-1.793-3.312l69.77-50.69c-.726-1.011-1.458-2.017-2.197-3.019l-69.412,50.431c-.621-1.086-1.248-2.169-1.886-3.244l-44.254,32.152c-.715-.904-1.442-1.799-2.178-2.685l41.517-37.382c-.685-1.056-1.382-2.104-2.083-3.148l62.19-55.996c-.827-.93-1.661-1.854-2.5-2.773l-61.815,55.659c-.716-1.029-1.437-2.054-2.168-3.071l-42.64,38.393c-.805-.825-1.619-1.639-2.444-2.444l39.301-43.649c-.778-.992-1.576-1.969-2.369-2.948l54.048-60.027c-.919-.839-1.842-1.673-2.772-2.5l-53.676,59.613c-.807-.963-1.609-1.93-2.431-2.88l-40.419,44.889c-.886-.737-1.781-1.463-2.685-2.178l36.412-50.117c-.867-.92-1.752-1.822-2.633-2.727l45.56-62.708c-1.001-.739-2.007-1.471-3.018-2.197l-45.202,62.216c-.892-.888-1.781-1.779-2.687-2.652l-37.487,51.597c-.958-.64-1.925-1.269-2.899-1.886l32.759-56.741c-.95-.837-1.917-1.656-2.881-2.478l36.956-64.01c-1.073-.63-2.15-1.253-3.232-1.869l-36.628,63.442c-.972-.803-1.942-1.61-2.927-2.397l-33.744,58.446c-1.295-.681-2.599-1.347-3.918-1.989l28.298-63.558c-.772-.556-1.554-1.098-2.333-1.644l28.466-63.935c-1.133-.514-2.268-1.023-3.409-1.522l-28.183,63.3c-.784-.532-1.565-1.068-2.357-1.591l-29.008,65.153c-1.643-.667-3.299-1.309-4.972-1.915l22.799-70.168c-.823-.479-1.656-.944-2.485-1.413l20.319-62.536c-1.18-.392-2.364-.776-3.551-1.153l-20.094,61.843c-.833-.454-1.664-.913-2.503-1.357l-23.362,71.901c-1.703-.49-3.42-.944-5.149-1.371l16.27-76.542c-.867-.395-1.743-.775-2.616-1.159l12.738-59.926c-1.215-.265-2.432-.524-3.653-.774l-12.582,59.193c-.875-.369-1.748-.743-2.628-1.101l-16.658,78.371c-1.743-.308-3.499-.576-5.264-.819l8.669-82.477c-.903-.305-1.814-.593-2.722-.886l5.912-56.248c-1.235-.137-2.473-.265-3.714-.385l-5.832,55.492c-.909-.277-1.815-.56-2.729-.826l-8.867,84.363c-1.764-.124-3.537-.214-5.318-.273V52.336c-.93-.209-1.866-.401-2.8-.599V.012c-.622-.004-1.244-.012-1.867-.012s-1.244.008-1.867.012v50.967c-.933-.182-1.863-.369-2.8-.539v89.646c-1.781.058-3.554.148-5.318.273l-9.685-92.145c-.946-.109-1.897-.201-2.847-.298l-4.896-46.585c-1.24.12-2.478.249-3.713.385l4.818,45.841c-.946-.082-1.891-.169-2.841-.24l9.881,94.009c-1.764.243-3.521.511-5.263.819l-20.292-95.467c-.614-.005-1.228-.012-1.844-.012-.341,0-.679.007-1.02.009l-8.713-40.993c-1.22.25-2.438.508-3.652.774l8.559,40.268c-.95.02-1.9.04-2.847.071l20.679,97.288c-1.729.427-3.446.881-5.149,1.371l-31.707-97.584c-.95.096-1.894.21-2.841.319l-11.412-35.122c-1.187.377-2.371.761-3.551,1.153l11.188,34.432c-.941.123-1.884.241-2.822.375l32.268,99.31c-1.673.606-3.329,1.248-4.972,1.915l-43.753-98.271c-.931.202-1.856.421-2.782.635l-13.013-29.227c-1.141.499-2.276,1.008-3.409,1.522l12.728,28.588c-.92.228-1.842.451-2.758.689l44.461,99.86c-1.599.778-3.18,1.588-4.744,2.425l-56.195-97.333c-.899.307-1.791.631-2.686.949l-13.592-23.542c-1.082.616-2.159,1.239-3.232,1.869l13.263,22.972c-.886.332-1.775.658-2.656,1l57.02,98.762c-1.772,1.106-3.518,2.249-5.236,3.431l-68.855-94.771c-.569.275-1.132.559-1.698.838l-13.28-18.278c-1.011.726-2.017,1.458-3.018,2.197l12.92,17.783c-.56.288-1.122.571-1.68.864l69.575,95.761c-1.901,1.463-3.765,2.972-5.587,4.528l-81.272-90.261c-.531.339-1.056.687-1.584,1.031l-12.244-13.598c-.93.827-1.854,1.661-2.772,2.5l11.87,13.183c-.521.351-1.045.699-1.563,1.054l82.014,91.086c-1.738,1.652-3.434,3.347-5.085,5.085l-93.217-83.933c-.486.399-.965.806-1.447,1.209l-10.658-9.597c-.839.919-1.673,1.842-2.5,2.772l10.288,9.263c-.475.41-.953.816-1.424,1.23l93.965,84.607c-1.556,1.822-3.065,3.686-4.528,5.587l-104.403-75.853c-.433.454-.859.914-1.288,1.372l-8.717-6.333c-.739,1.001-1.471,2.007-2.197,3.018l8.363,6.076c-.421.463-.846.923-1.263,1.389l105.112,76.368c-1.358,1.974-2.668,3.983-3.925,6.028l-114.508-66.111c-.374.502-.74,1.01-1.11,1.515l-6.621-3.823c-.63,1.073-1.253,2.15-1.869,3.232l6.296,3.635c-.361.51-.727,1.017-1.084,1.53l115.151,66.482c-1.144,2.104-2.231,4.243-3.268,6.41l-123.251-54.875c-.309.543-.61,1.091-.915,1.636l-4.564-2.032c-.514,1.133-1.023,2.268-1.522,3.409l4.285,1.908c-.296.549-.596,1.096-.887,1.648l123.818,55.127c-.916,2.211-1.775,4.451-2.579,6.717L17.648,190.831c-.952,2.301-1.869,4.62-2.75,6.957l130.822,42.507c-.677,2.293-1.297,4.61-1.859,6.951L8.216,218.414c-.655,2.398-1.27,4.812-1.849,7.24l135.948,28.897c-.431,2.349-.805,4.718-1.118,7.106L2.309,247.06c-.347,2.458-.654,4.929-.924,7.411l139.036,14.613c-.183,2.378-.308,4.773-.371,7.183H.033C.013,277.509,0,278.753,0,280s.013,2.491.033,3.733h140.018c.047,1.782.136,3.554.249,5.319l-46.552,4.893c.073,1.245.16,2.487.253,3.727L1.33,307.412c.121,1.24.249,2.478.385,3.714l92.594-9.732c.113,1.241.232,2.48.364,3.716l46.782-4.917c.165,1.144.344,2.282.537,3.417l-46.276,9.836c.177,1.236.368,2.467.564,3.697l-90.598,19.257c.25,1.221.508,2.438.774,3.653l90.443-19.224c.216,1.227.439,2.452.674,3.673l46.731-9.933c.284,1.12.582,2.235.894,3.344l-45.862,14.902c.282,1.218.577,2.43.877,3.64l-87.147,28.316c.377,1.187.761,2.371,1.153,3.551l86.925-28.244c.32,1.205.646,2.408.985,3.605l46.527-15.118c.401,1.083.815,2.16,1.241,3.231l-45.262,20.152c.386,1.191.784,2.376,1.188,3.558l-82.436,36.703c.499,1.141,1.008,2.276,1.522,3.409l82.154-36.578c.423,1.174.851,2.346,1.292,3.511l46.106-20.528c.512,1.034,1.036,2.061,1.573,3.081l-44.403,25.636c.488,1.155.988,2.303,1.494,3.448l-76.582,44.215c.616,1.082,1.239,2.159,1.869,3.232l76.257-44.027c.523,1.135,1.052,2.266,1.593,3.391l45.378-26.199c.617.975,1.246,1.941,1.886,2.899l-43.184,31.375c.588,1.11,1.188,2.212,1.793,3.312l-69.77,50.69c.726,1.011,1.458,2.017,2.197,3.018l69.412-50.431c.621,1.086,1.248,2.169,1.886,3.244l44.254-32.152c.715.904,1.441,1.799,2.178,2.685l-41.517,37.382c.685,1.056,1.382,2.104,2.083,3.148l-62.19,55.996c.827.93,1.661,1.854,2.5,2.772l61.815-55.659c.716,1.029,1.437,2.054,2.169,3.071l42.64-38.393c.805.825,1.619,1.639,2.444,2.444l-39.301,43.649c.778.992,1.576,1.969,2.369,2.948l-54.048,60.027c.919.839,1.843,1.673,2.773,2.5l53.676-59.613c.806.963,1.609,1.93,2.431,2.879l40.419-44.889c.886.737,1.781,1.463,2.685,2.178l-36.412,50.117c.867.92,1.752,1.822,2.633,2.727l-45.56,62.708c1.001.739,2.007,1.472,3.019,2.197l45.202-62.216c.892.888,1.781,1.779,2.688,2.652l37.487-51.597c.958.64,1.925,1.269,2.899,1.886l-32.759,56.741c.95.837,1.917,1.656,2.88,2.478l-36.956,64.01c1.073.63,2.15,1.253,3.232,1.869l36.628-63.442c.972.803,1.942,1.609,2.927,2.397l33.744-58.446c1.295.682,2.6,1.347,3.918,1.989l-28.298,63.558c.772.556,1.554,1.098,2.333,1.644l-28.466,63.935c1.133.514,2.268,1.023,3.409,1.522l28.183-63.3c.784.532,1.565,1.068,2.357,1.591l29.008-65.153c1.643.667,3.299,1.309,4.972,1.915l-22.799,70.168c.823.479,1.656.944,2.485,1.413l-20.319,62.536c1.18.392,2.364.776,3.551,1.153l20.094-61.843c.833.454,1.664.913,2.503,1.357l23.362-71.901c1.703.49,3.42.944,5.149,1.371l-16.27,76.542c.867.395,1.743.775,2.616,1.159l-12.738,59.926c1.215.265,2.432.524,3.652.774l12.582-59.192c.875.369,1.748.743,2.628,1.101l16.658-78.371c1.743.308,3.499.576,5.264.819l-8.669,82.477c.903.305,1.814.593,2.722.886l-5.912,56.248c1.235.137,2.473.265,3.713.385l5.832-55.492c.909.277,1.815.56,2.729.826l8.867-84.363c1.764.124,3.537.214,5.318.273v87.75c.93.209,1.866.401,2.8.599v51.725c.622.004,1.244.012,1.867.012s1.244-.008,1.867-.012v-50.967c.933.182,1.863.369,2.8.539v-89.646c1.781-.058,3.554-.148,5.318-.273l9.685,92.146c.946.109,1.897.201,2.847.298l4.896,46.585c1.24-.12,2.478-.249,3.714-.385l-4.818-45.841c.946.082,1.891.169,2.84.239l-9.881-94.009c1.764-.243,3.521-.511,5.264-.819l20.292,95.467c.614.005,1.228.012,1.843.012.341,0,.679-.007,1.019-.009l8.713,40.993c1.221-.25,2.438-.508,3.653-.774l-8.559-40.268c.95-.02,1.9-.04,2.847-.071l-20.679-97.288c1.729-.427,3.446-.881,5.149-1.371l31.707,97.584c.95-.096,1.894-.21,2.84-.319l11.412,35.122c1.187-.377,2.371-.761,3.551-1.153l-11.188-34.432c.941-.123,1.884-.241,2.822-.375l-32.268-99.31c1.673-.606,3.329-1.248,4.972-1.915l43.753,98.27c.931-.202,1.856-.421,2.782-.635l13.013,29.227c1.141-.499,2.276-1.008,3.409-1.522l-12.728-28.588c.92-.228,1.842-.451,2.758-.689l-44.461-99.861c1.599-.778,3.18-1.588,4.744-2.425l56.195,97.333c.899-.307,1.791-.631,2.686-.949l13.592,23.542c1.082-.616,2.159-1.239,3.232-1.869l-13.263-22.972c.886-.332,1.775-.658,2.656-1l-57.02-98.762c1.772-1.106,3.518-2.249,5.236-3.431l68.855,94.772c.569-.275,1.132-.559,1.698-.838l13.28,18.278c1.011-.726,2.017-1.459,3.019-2.197l-12.92-17.783c.56-.288,1.122-.571,1.679-.863l-69.575-95.761c1.901-1.463,3.765-2.972,5.587-4.528l81.272,90.261c.531-.339,1.056-.687,1.584-1.031l12.244,13.598c.93-.827,1.854-1.661,2.773-2.5l-11.87-13.183c.521-.351,1.045-.699,1.563-1.054l-82.014-91.086c1.738-1.652,3.434-3.348,5.086-5.086l93.217,83.933c.486-.399.964-.806,1.447-1.209l10.658,9.597c.839-.919,1.673-1.843,2.5-2.773l-10.288-9.263c.475-.41.953-.816,1.424-1.23l-93.965-84.607c1.556-1.822,3.065-3.686,4.528-5.587l104.403,75.853c.433-.453.859-.914,1.288-1.371l8.717,6.333c.739-1.001,1.472-2.007,2.197-3.019l-8.363-6.076c.421-.463.846-.923,1.263-1.389l-105.112-76.368c1.358-1.974,2.668-3.983,3.926-6.028l114.508,66.111c.374-.502.74-1.01,1.11-1.514l6.621,3.823c.63-1.073,1.253-2.15,1.869-3.232l-6.296-3.635c.361-.51.727-1.017,1.084-1.53l-115.151-66.482c1.144-2.104,2.231-4.243,3.268-6.41l123.251,54.875c.309-.543.61-1.091.915-1.636l4.564,2.032c.514-1.133,1.023-2.268,1.522-3.409l-4.285-1.908c.296-.549.596-1.096.887-1.648l-123.818-55.127c.916-2.211,1.775-4.451,2.579-6.717l130.378,42.362c.952-2.301,1.87-4.62,2.75-6.957l-130.822-42.507c.677-2.293,1.297-4.61,1.859-6.951l135.646,28.833c.655-2.398,1.27-4.812,1.849-7.24l-135.948-28.897c.431-2.349.805-4.718,1.118-7.106l138.888,14.598c.347-2.458.654-4.929.924-7.411l-139.036-14.613c.183-2.378.308-4.773.371-7.183h140.018ZM420 280A140 140 0 1 0 140 280A140 140 0 1 0 420 280Z\"/><path fill-rule=\"evenodd\" d=\"M368.407,308.489c-7.558-30.934-30.93-55.664-61.061-65.144-4.505-1.418-9.247,1.38-10.173,6.011l-5.48,27.401c-.412,2.059.926,4.128,2.965,4.633,26.426,6.556,46.013,30.433,46.013,58.886-16.9,12.696-37.905,20.222-60.67,20.222s-43.77-7.527-60.67-20.222c0,0,0,0,0-.001,0-28.453,19.587-52.329,46.013-58.885,2.038-.506,3.377-2.574,2.965-4.633l-5.48-27.401c-.926-4.631-5.668-7.429-10.173-6.011-30.132,9.481-53.503,34.21-61.061,65.144-6.15-11.049-10.293-23.369-11.926-36.469,5.723-8.396,12.473-16.034,20.067-22.739,1.807-18.183,8.428-34.948,18.574-49.002.625-.866,1.84-1.037,2.682-.379,8.815,6.887,16.457,15.206,22.579,24.604,11.5-3.616,23.737-5.568,36.431-5.568s24.922,1.951,36.419,5.564c6.122-9.397,13.763-17.714,22.577-24.601.842-.658,2.057-.487,2.682.379,10.143,14.05,16.764,30.811,18.572,48.988,7.601,6.708,14.357,14.351,20.083,22.753-1.633,13.1-5.776,25.42-11.926,36.469ZM266.262,304.221c-1.126.264-1.737,1.501-1.272,2.566,3.247,7.432,7.937,14.081,13.711,19.592.728.695,1.871.695,2.598,0,5.774-5.511,10.463-12.16,13.71-19.592.465-1.064-.146-2.301-1.272-2.566-4.413-1.037-9.011-1.588-13.738-1.588s-9.325.551-13.738,1.588Z\"/><path d=\"M324.8,270.9c0,4.124-3.343,7.467-7.467,7.467s-7.467-3.343-7.467-7.467,3.343-7.467,7.467-7.467,7.467,3.343,7.467,7.467ZM235.2,270.9c0-4.124,3.343-7.467,7.467-7.467s7.467,3.343,7.467,7.467-3.343,7.467-7.467,7.467-7.467-3.343-7.467-7.467Z\"/></g></svg>"
const firefoxIcon="<svg width=\"44\" height=\"44\" viewBox=\"0 0 512 512\"><defs><radialGradient id=\"vm-firefoxIcong\" cx=\"210%\" cy=\"-100%\" r=\"290%\"><stop offset=\".1\" stop-color=\"#ffe226\"/><stop offset=\".79\" stop-color=\"#ff7139\"/></radialGradient><radialGradient id=\"vm-firefoxIconc\" cx=\"49%\" cy=\"40%\" r=\"128%\" gradientTransform=\"matrix(.82 0 0 1 .088 0)\"><stop offset=\".3\" stop-color=\"#960e18\"/><stop offset=\".35\" stop-color=\"#b11927\" stop-opacity=\".74\"/><stop offset=\".43\" stop-color=\"#db293d\" stop-opacity=\".34\"/><stop offset=\".5\" stop-color=\"#f5334b\" stop-opacity=\".09\"/><stop offset=\".53\" stop-color=\"#ff3750\" stop-opacity=\"0\"/></radialGradient><radialGradient id=\"vm-firefoxIcond\" cx=\"48%\" cy=\"-12%\" r=\"140%\"><stop offset=\".13\" stop-color=\"#fff44f\"/><stop offset=\".53\" stop-color=\"#ff980e\"/></radialGradient><radialGradient id=\"vm-firefoxIcone\" cx=\"22.76%\" cy=\"110.11%\" r=\"100%\"><stop offset=\".35\" stop-color=\"#3a8ee6\"/><stop offset=\".67\" stop-color=\"#9059ff\"/><stop offset=\"1\" stop-color=\"#c139e6\"/></radialGradient><radialGradient id=\"vm-firefoxIconf\" cx=\"52%\" cy=\"33%\" r=\"59%\" gradientTransform=\"scale(.9 1)\"><stop offset=\".21\" stop-color=\"#9059ff\" stop-opacity=\"0\"/><stop offset=\".97\" stop-color=\"#6e008b\" stop-opacity=\".6\"/></radialGradient><radialGradient id=\"vm-firefoxIconb\" cx=\"87.4%\" cy=\"-12.9%\" r=\"128%\" gradientTransform=\"matrix(.8 0 0 1 .178 .129)\"><stop offset=\".13\" stop-color=\"#ffbd4f\"/><stop offset=\".28\" stop-color=\"#ff980e\"/><stop offset=\".47\" stop-color=\"#ff3750\"/><stop offset=\".78\" stop-color=\"#eb0878\"/><stop offset=\".86\" stop-color=\"#e50080\"/></radialGradient><radialGradient id=\"vm-firefoxIconh\" cx=\"84%\" cy=\"-41%\" r=\"180%\"><stop offset=\".11\" stop-color=\"#fff44f\"/><stop offset=\".46\" stop-color=\"#ff980e\"/><stop offset=\".72\" stop-color=\"#ff3647\"/><stop offset=\".9\" stop-color=\"#e31587\"/></radialGradient><radialGradient id=\"vm-firefoxIconi\" cx=\"16.1%\" cy=\"-18.6%\" r=\"348.8%\" gradientTransform=\"scale(1 .47) rotate(84 .279 -.297)\"><stop offset=\"0\" stop-color=\"#fff44f\"/><stop offset=\".3\" stop-color=\"#ff980e\"/><stop offset=\".57\" stop-color=\"#ff3647\"/><stop offset=\".74\" stop-color=\"#e31587\"/></radialGradient><radialGradient id=\"vm-firefoxIconj\" cx=\"18.9%\" cy=\"-42.5%\" r=\"238.4%\"><stop offset=\".14\" stop-color=\"#fff44f\"/><stop offset=\".48\" stop-color=\"#ff980e\"/><stop offset=\".66\" stop-color=\"#ff3647\"/><stop offset=\".9\" stop-color=\"#e31587\"/></radialGradient><radialGradient id=\"vm-firefoxIconk\" cx=\"159.3%\" cy=\"-44.72%\" r=\"313.1%\"><stop offset=\".09\" stop-color=\"#fff44f\"/><stop offset=\".63\" stop-color=\"#ff980e\"/></radialGradient><linearGradient id=\"vm-firefoxIcona\" x1=\"87.25%\" y1=\"15.5%\" x2=\"9.4%\" y2=\"93.1%\"><stop offset=\".05\" stop-color=\"#fff44f\"/><stop offset=\".37\" stop-color=\"#ff980e\"/><stop offset=\".53\" stop-color=\"#ff3647\"/><stop offset=\".7\" stop-color=\"#e31587\"/></linearGradient><linearGradient id=\"vm-firefoxIconl\" x1=\"80%\" y1=\"14%\" x2=\"18%\" y2=\"84%\"><stop offset=\".17\" stop-color=\"#fff44f\" stop-opacity=\".8\"/><stop offset=\".6\" stop-color=\"#fff44f\" stop-opacity=\"0\"/></linearGradient></defs><path d=\"M478.711 166.353c-10.445-25.124-31.6-52.248-48.212-60.821 13.52 26.505 21.345 53.093 24.335 72.936 0 .039.015.136.047.4C427.706 111.135 381.627 83.823 344 24.355c-1.9-3.007-3.805-6.022-5.661-9.2a73.716 73.716 0 01-2.646-4.972A43.7 43.7 0 01332.1.677a.626.626 0 00-.546-.644.818.818 0 00-.451 0c-.034.012-.084.051-.12.065-.053.021-.12.069-.176.1.027-.036.083-.117.1-.136-60.37 35.356-80.85 100.761-82.732 133.484a120.249 120.249 0 00-66.142 25.488 71.355 71.355 0 00-6.225-4.7 111.338 111.338 0 01-.674-58.732c-24.688 11.241-43.89 29.01-57.85 44.7h-.111c-9.527-12.067-8.855-51.873-8.312-60.184-.114-.515-7.107 3.63-8.023 4.255a175.073 175.073 0 00-23.486 20.12 210.478 210.478 0 00-22.442 26.913c0 .012-.007.026-.011.038 0-.013.007-.026.011-.038a202.838 202.838 0 00-32.247 72.805c-.115.521-.212 1.061-.324 1.586-.452 2.116-2.08 12.7-2.365 15-.022.177-.032.347-.053.524a229.066 229.066 0 00-3.9 33.157c0 .41-.025.816-.025 1.227C16 388.418 123.6 496 256.324 496c118.865 0 217.56-86.288 236.882-199.63.407-3.076.733-6.168 1.092-9.271 4.777-41.21-.53-84.525-15.587-120.746zM201.716 354.447c1.124.537 2.18 1.124 3.334 1.639.048.033.114.07.163.1a126.191 126.191 0 01-3.497-1.739zm55.053-144.93zm198.131-30.59l-.032-.233c.012.085.027.174.04.259z\" fill=\"url(#vm-firefoxIcona)\"/><path d=\"M478.711 166.353c-10.445-25.124-31.6-52.248-48.212-60.821 13.52 26.505 21.345 53.093 24.335 72.936 0-.058.011.048.036.226.012.085.027.174.04.259 22.675 61.47 10.322 123.978-7.479 162.175-27.539 59.1-94.215 119.67-198.576 116.716C136.1 454.651 36.766 370.988 18.223 261.41c-3.379-17.28 0-26.054 1.7-40.084-2.071 10.816-2.86 13.94-3.9 33.157 0 .41-.025.816-.025 1.227C16 388.418 123.6 496 256.324 496c118.865 0 217.56-86.288 236.882-199.63.407-3.076.733-6.168 1.092-9.271 4.777-41.21-.53-84.525-15.587-120.746z\" fill=\"url(#vm-firefoxIconb)\"/><path d=\"M478.711 166.353c-10.445-25.124-31.6-52.248-48.212-60.821 13.52 26.505 21.345 53.093 24.335 72.936 0-.058.011.048.036.226.012.085.027.174.04.259 22.675 61.47 10.322 123.978-7.479 162.175-27.539 59.1-94.215 119.67-198.576 116.716C136.1 454.651 36.766 370.988 18.223 261.41c-3.379-17.28 0-26.054 1.7-40.084-2.071 10.816-2.86 13.94-3.9 33.157 0 .41-.025.816-.025 1.227C16 388.418 123.6 496 256.324 496c118.865 0 217.56-86.288 236.882-199.63.407-3.076.733-6.168 1.092-9.271 4.777-41.21-.53-84.525-15.587-120.746z\" fill=\"url(#vm-firefoxIconc)\"/><path d=\"M361.922 194.6c.524.368 1 .734 1.493 1.1a130.706 130.706 0 00-22.31-29.112C266.4 91.892 321.516 4.626 330.811.194c.027-.036.083-.117.1-.136-60.37 35.356-80.85 100.761-82.732 133.484 2.8-.194 5.592-.429 8.442-.429 45.051 0 84.289 24.77 105.301 61.487z\" fill=\"url(#vm-firefoxIcond)\"/><path d=\"M256.772 209.514c-.393 5.978-21.514 26.593-28.9 26.593-68.339 0-79.432 41.335-79.432 41.335 3.027 34.81 27.261 63.475 56.611 78.643 1.339.692 2.694 1.317 4.05 1.935a132.768 132.768 0 007.059 2.886 106.743 106.743 0 0031.271 6.031c119.78 5.618 142.986-143.194 56.545-186.408 22.137-3.85 45.115 5.053 57.947 14.067-21.012-36.714-60.25-61.484-105.3-61.484-2.85 0-5.641.235-8.442.429a120.249 120.249 0 00-66.142 25.488c3.664 3.1 7.8 7.244 16.514 15.828 16.302 16.067 58.13 32.705 58.219 34.657z\" fill=\"url(#vm-firefoxIcone)\"/><path d=\"M256.772 209.514c-.393 5.978-21.514 26.593-28.9 26.593-68.339 0-79.432 41.335-79.432 41.335 3.027 34.81 27.261 63.475 56.611 78.643 1.339.692 2.694 1.317 4.05 1.935a132.768 132.768 0 007.059 2.886 106.743 106.743 0 0031.271 6.031c119.78 5.618 142.986-143.194 56.545-186.408 22.137-3.85 45.115 5.053 57.947 14.067-21.012-36.714-60.25-61.484-105.3-61.484-2.85 0-5.641.235-8.442.429a120.249 120.249 0 00-66.142 25.488c3.664 3.1 7.8 7.244 16.514 15.828 16.302 16.067 58.13 32.705 58.219 34.657z\" fill=\"url(#vm-firefoxIconf)\"/><path d=\"M170.829 151.036a244.042 244.042 0 014.981 3.3 111.338 111.338 0 01-.674-58.732c-24.688 11.241-43.89 29.01-57.85 44.7 1.155-.033 36.014-.66 53.543 10.732z\" fill=\"url(#vm-firefoxIcong)\"/><path d=\"M18.223 261.41C36.766 370.988 136.1 454.651 248.855 457.844c104.361 2.954 171.037-57.62 198.576-116.716 17.8-38.2 30.154-100.7 7.479-162.175l-.008-.026-.032-.233c-.025-.178-.04-.284-.036-.226 0 .039.015.136.047.4 8.524 55.661-19.79 109.584-64.051 146.044l-.133.313c-86.245 70.223-168.774 42.368-185.484 30.966a144.108 144.108 0 01-3.5-1.743c-50.282-24.029-71.054-69.838-66.6-109.124-42.457 0-56.934-35.809-56.934-35.809s38.119-27.179 88.358-3.541c46.53 21.893 90.228 3.543 90.233 3.541-.089-1.952-41.917-18.59-58.223-34.656-8.713-8.584-12.85-12.723-16.514-15.828a71.355 71.355 0 00-6.225-4.7 282.929 282.929 0 00-4.981-3.3c-17.528-11.392-52.388-10.765-53.543-10.735h-.111c-9.527-12.067-8.855-51.873-8.312-60.184-.114-.515-7.107 3.63-8.023 4.255a175.073 175.073 0 00-23.486 20.12 210.478 210.478 0 00-22.442 26.919c0 .012-.007.026-.011.038 0-.013.007-.026.011-.038a202.838 202.838 0 00-32.247 72.805c-.115.521-8.65 37.842-4.44 57.199z\" fill=\"url(#vm-firefoxIconh)\"/><path d=\"M341.105 166.587a130.706 130.706 0 0122.31 29.112c1.323.994 2.559 1.985 3.608 2.952 54.482 50.2 25.936 121.2 23.807 126.26 44.261-36.46 72.575-90.383 64.051-146.044C427.706 111.135 381.627 83.823 344 24.355c-1.9-3.007-3.805-6.022-5.661-9.2a73.716 73.716 0 01-2.646-4.972A43.7 43.7 0 01332.1.677a.626.626 0 00-.546-.644.818.818 0 00-.451 0c-.034.012-.084.051-.12.065-.053.021-.12.069-.176.1-9.291 4.428-64.407 91.694 10.298 166.389z\" fill=\"url(#vm-firefoxIconi)\"/><path d=\"M367.023 198.651c-1.049-.967-2.285-1.958-3.608-2.952-.489-.368-.969-.734-1.493-1.1-12.832-9.014-35.81-17.917-57.947-14.067 86.441 43.214 63.235 192.026-56.545 186.408a106.743 106.743 0 01-31.271-6.031 134.51 134.51 0 01-7.059-2.886c-1.356-.618-2.711-1.243-4.05-1.935.048.033.114.07.163.1 16.71 11.4 99.239 39.257 185.484-30.966l.133-.313c2.129-5.054 30.675-76.057-23.807-126.258z\" fill=\"url(#vm-firefoxIconj)\"/><path d=\"M148.439 277.443s11.093-41.335 79.432-41.335c7.388 0 28.509-20.615 28.9-26.593s-43.7 18.352-90.233-3.541c-50.239-23.638-88.358 3.541-88.358 3.541s14.477 35.809 56.934 35.809c-4.453 39.286 16.319 85.1 66.6 109.124 1.124.537 2.18 1.124 3.334 1.639-29.348-15.169-53.582-43.834-56.609-78.644z\" fill=\"url(#vm-firefoxIconk)\"/><path d=\"M478.711 166.353c-10.445-25.124-31.6-52.248-48.212-60.821 13.52 26.505 21.345 53.093 24.335 72.936 0 .039.015.136.047.4C427.706 111.135 381.627 83.823 344 24.355c-1.9-3.007-3.805-6.022-5.661-9.2a73.716 73.716 0 01-2.646-4.972A43.7 43.7 0 01332.1.677a.626.626 0 00-.546-.644.818.818 0 00-.451 0c-.034.012-.084.051-.12.065-.053.021-.12.069-.176.1.027-.036.083-.117.1-.136-60.37 35.356-80.85 100.761-82.732 133.484 2.8-.194 5.592-.429 8.442-.429 45.053 0 84.291 24.77 105.3 61.484-12.832-9.014-35.81-17.917-57.947-14.067 86.441 43.214 63.235 192.026-56.545 186.408a106.743 106.743 0 01-31.271-6.031 134.51 134.51 0 01-7.059-2.886c-1.356-.618-2.711-1.243-4.05-1.935.048.033.114.07.163.1a144.108 144.108 0 01-3.5-1.743c1.124.537 2.18 1.124 3.334 1.639-29.35-15.168-53.584-43.833-56.611-78.643 0 0 11.093-41.335 79.432-41.335 7.388 0 28.509-20.615 28.9-26.593-.089-1.952-41.917-18.59-58.223-34.656-8.713-8.584-12.85-12.723-16.514-15.828a71.355 71.355 0 00-6.225-4.7 111.338 111.338 0 01-.674-58.732c-24.688 11.241-43.89 29.01-57.85 44.7h-.111c-9.527-12.067-8.855-51.873-8.312-60.184-.114-.515-7.107 3.63-8.023 4.255a175.073 175.073 0 00-23.486 20.12 210.478 210.478 0 00-22.435 26.916c0 .012-.007.026-.011.038 0-.013.007-.026.011-.038a202.838 202.838 0 00-32.247 72.805c-.115.521-.212 1.061-.324 1.586-.452 2.116-2.486 12.853-2.77 15.156-.022.177.021-.176 0 0a279.565 279.565 0 00-3.544 33.53c0 .41-.025.816-.025 1.227C16 388.418 123.6 496 256.324 496c118.865 0 217.56-86.288 236.882-199.63.407-3.076.733-6.168 1.092-9.271 4.777-41.21-.53-84.525-15.587-120.746zm-23.841 12.341c.012.085.027.174.04.259l-.008-.026-.032-.233z\" fill=\"url(#vm-firefoxIconl)\"/></svg>"
const storeIcon="<svg width=\"44\" height=\"44\" viewBox=\"24 28 256 256\"><title\n     id=\"vm-storeIcontitle3004\">Yaru Icon Theme Template</title><sodipodi:namedview\n     stroke=\"#ef2929\"\n     fill=\"#f57900\"\n     id=\"vm-storeIconbase\"\n     pagecolor=\"#ffffff\"\n     bordercolor=\"#000000\"\n     borderopacity=\"0.25490196\"\n     inkscape:pageopacity=\"0\"\n     inkscape:pageshadow=\"2\"\n     inkscape:zoom=\"1.4233665\"\n     inkscape:cx=\"331.95948\"\n     inkscape:cy=\"188.63729\"\n     inkscape:current-layer=\"layer8\"\n     showgrid=\"false\"\n     inkscape:grid-bbox=\"true\"\n     inkscape:document-units=\"px\"\n     inkscape:showpageshadow=\"false\"\n     inkscape:window-width=\"1850\"\n     inkscape:window-height=\"1011\"\n     inkscape:window-x=\"0\"\n     inkscape:window-y=\"0\"\n     width=\"400px\"\n     height=\"300px\"\n     inkscape:snap-nodes=\"true\"\n     inkscape:snap-bbox=\"true\"\n     gridtolerance=\"10000\"\n     inkscape:object-nodes=\"true\"\n     inkscape:snap-grids=\"true\"\n     showguides=\"false\"\n     inkscape:guide-bbox=\"true\"\n     inkscape:window-maximized=\"1\"\n     inkscape:bbox-paths=\"true\"\n     inkscape:snap-bbox-midpoints=\"true\"\n     inkscape:snap-global=\"true\"\n     inkscape:object-paths=\"true\"\n     inkscape:snap-intersection-paths=\"true\"\n     inkscape:snap-smooth-nodes=\"true\"\n     inkscape:pagecheckerboard=\"false\"\n     showborder=\"false\"\n     inkscape:document-rotation=\"0\"\n     inkscape:deskcolor=\"#d1d1d1\"><inkscape:grid\n       spacingy=\"1\"\n       spacingx=\"1\"\n       id=\"vm-storeIcongrid5883\"\n       type=\"xygrid\"\n       enabled=\"true\"\n       visible=\"false\"\n       empspacing=\"4\"\n       snapvisiblegridlinesonly=\"true\"\n       originx=\"0\"\n       originy=\"0\"\n       units=\"px\" /><inkscape:grid\n       type=\"xygrid\"\n       id=\"vm-storeIcongrid11592\"\n       empspacing=\"2\"\n       visible=\"false\"\n       enabled=\"false\"\n       spacingx=\"0.5\"\n       spacingy=\"0.5\"\n       color=\"#ff0000\"\n       opacity=\"0.1254902\"\n       empcolor=\"#ff0000\"\n       empopacity=\"0.25098039\"\n       snapvisiblegridlinesonly=\"true\"\n       originx=\"0\"\n       originy=\"0\"\n       units=\"px\" /></sodipodi:namedview><defs\n     id=\"vm-storeIcondefs3\"><linearGradient\n       id=\"vm-storeIconlinearGradient9\"\n       inkscape:collect=\"always\"><stop\n         style=\"stop-color:#d74612;stop-opacity:1;\"\n         offset=\"0\"\n         id=\"vm-storeIconstop9\" /><stop\n         style=\"stop-color:#d74612;stop-opacity:0;\"\n         offset=\"1\"\n         id=\"vm-storeIconstop10\" /></linearGradient><linearGradient\n       id=\"vm-storeIconlinearGradient5\"\n       inkscape:collect=\"always\"><stop\n         style=\"stop-color:#fbd3c1;stop-opacity:1;\"\n         offset=\"0\"\n         id=\"vm-storeIconstop5\" /><stop\n         style=\"stop-color:#f9b598;stop-opacity:0;\"\n         offset=\"1\"\n         id=\"vm-storeIconstop6\" /></linearGradient><linearGradient\n       inkscape:collect=\"always\"\n       id=\"vm-storeIconlinearGradient927\"><stop\n         style=\"stop-color:#ffffff;stop-opacity:1;\"\n         offset=\"0\"\n         id=\"vm-storeIconstop923\" /><stop\n         id=\"vm-storeIconstop933\"\n         offset=\"0.125\"\n         style=\"stop-color:#ffffff;stop-opacity:0.09803922\" /><stop\n         id=\"vm-storeIconstop931\"\n         offset=\"0.92500001\"\n         style=\"stop-color:#ffffff;stop-opacity:0.09803922\" /><stop\n         style=\"stop-color:#ffffff;stop-opacity:0.49803922\"\n         offset=\"1\"\n         id=\"vm-storeIconstop925\" /></linearGradient><clipPath\n       clipPathUnits=\"userSpaceOnUse\"\n       id=\"vm-storeIconclipPath994-1-2\"><path\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:#cdcdcd;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         d=\"m 335.73108,62 c -8.82418,0 -9.77365,0.90635 -9.7304,9.74838 V 84 96.25162 c -0.0433,8.84203 0.90622,9.74838 9.7304,9.74838 h 16.53919 c 8.82418,0 9.7304,-0.90625 9.7304,-9.74838 V 84 71.74838 C 362.00067,62.90625 361.09445,62 352.27027,62 Z\"\n         id=\"vm-storeIconpath996-8-2\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"scccssscsss\" /></clipPath><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient7537\"\n       id=\"vm-storeIconlinearGradient3257\"\n       x1=\"341\"\n       y1=\"162\"\n       x2=\"331\"\n       y2=\"134\"\n       gradientUnits=\"userSpaceOnUse\" /><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient7537\"\n       id=\"vm-storeIconlinearGradient920\"\n       gradientUnits=\"userSpaceOnUse\"\n       gradientTransform=\"matrix(0,-0.0386186,0.03904659,0,315.4715,253.54546)\"\n       x1=\"65.912537\"\n       y1=\"399.74194\"\n       x2=\"441.37955\"\n       y2=\"257.32336\" /><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient7537\"\n       id=\"vm-storeIconlinearGradient916\"\n       gradientUnits=\"userSpaceOnUse\"\n       gradientTransform=\"matrix(0,-0.05921519,0.05978336,0,313.2699,214.63635)\"\n       x1=\"61.409073\"\n       y1=\"360.9408\"\n       x2=\"432.93536\"\n       y2=\"254.69763\" /><linearGradient\n       gradientUnits=\"userSpaceOnUse\"\n       y2=\"368.66565\"\n       x2=\"489.93103\"\n       y1=\"223.83823\"\n       x1=\"4.4137931\"\n       id=\"vm-storeIconlinearGradient4226\"\n       xlink:href=\"#vm-storeIconlinearGradient7537\"\n       inkscape:collect=\"always\"\n       gradientTransform=\"matrix(0,-0.453125,-0.45311204,0,277.957,268)\" /><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient7537\"\n       id=\"vm-storeIconlinearGradient3194\"\n       x1=\"353.26953\"\n       y1=\"106\"\n       x2=\"336.92578\"\n       y2=\"63.09375\"\n       gradientUnits=\"userSpaceOnUse\" /><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient927\"\n       id=\"vm-storeIconlinearGradient916-2\"\n       gradientUnits=\"userSpaceOnUse\"\n       gradientTransform=\"matrix(0,-0.05921519,0.05978336,0,313.2699,214.63635)\"\n       x1=\"432.93536\"\n       y1=\"313.29956\"\n       x2=\"61.409073\"\n       y2=\"313.29956\" /><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient927\"\n       id=\"vm-storeIconlinearGradient2673\"\n       x1=\"344\"\n       y1=\"62\"\n       x2=\"344\"\n       y2=\"106\"\n       gradientUnits=\"userSpaceOnUse\" /><filter\n       inkscape:collect=\"always\"\n       style=\"color-interpolation-filters:sRGB\"\n       id=\"vm-storeIconfilter1\"\n       x=\"-0.01247707\"\n       y=\"-0.010732494\"\n       width=\"1.0249541\"\n       height=\"1.021465\"><feGaussianBlur\n         inkscape:collect=\"always\"\n         stdDeviation=\"1.0016994\"\n         id=\"vm-storeIconfeGaussianBlur1\" /></filter><filter\n       inkscape:collect=\"always\"\n       style=\"color-interpolation-filters:sRGB\"\n       id=\"vm-storeIconfilter2\"\n       x=\"-0.049908275\"\n       y=\"-0.042929971\"\n       width=\"1.0998165\"\n       height=\"1.0858599\"><feGaussianBlur\n         inkscape:collect=\"always\"\n         stdDeviation=\"4.0067974\"\n         id=\"vm-storeIconfeGaussianBlur2\" /></filter><linearGradient\n       id=\"vm-storeIconlinearGradient7537\"><stop\n         style=\"stop-color:#f37e40;stop-opacity:1\"\n         offset=\"0\"\n         id=\"vm-storeIconstop7539\" /><stop\n         style=\"stop-color:#f34f17;stop-opacity:1\"\n         offset=\"1\"\n         id=\"vm-storeIconstop7541\" /></linearGradient><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient5\"\n       id=\"vm-storeIconlinearGradient6\"\n       x1=\"103.41325\"\n       y1=\"120.5\"\n       x2=\"124.25939\"\n       y2=\"194.44687\"\n       gradientUnits=\"userSpaceOnUse\" /><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient7537\"\n       id=\"vm-storeIconlinearGradient7\"\n       gradientUnits=\"userSpaceOnUse\"\n       gradientTransform=\"matrix(0,-0.453125,-0.45311204,0,278.29973,268)\"\n       x1=\"4.4137931\"\n       y1=\"223.83823\"\n       x2=\"489.93103\"\n       y2=\"368.66565\" /><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient9\"\n       id=\"vm-storeIconlinearGradient10\"\n       x1=\"152\"\n       y1=\"112\"\n       x2=\"152.33887\"\n       y2=\"88\"\n       gradientUnits=\"userSpaceOnUse\" /><filter\n       inkscape:collect=\"always\"\n       style=\"color-interpolation-filters:sRGB\"\n       id=\"vm-storeIconfilter10\"\n       x=\"-0.047801699\"\n       y=\"-0.082702339\"\n       width=\"1.0956034\"\n       height=\"1.165404\"><feGaussianBlur\n         inkscape:collect=\"always\"\n         stdDeviation=\"1.5068715\"\n         id=\"vm-storeIconfeGaussianBlur10\" /></filter><filter\n       inkscape:collect=\"always\"\n       style=\"color-interpolation-filters:sRGB\"\n       id=\"vm-storeIconfilter1062-3\"\n       x=\"-0.012910164\"\n       width=\"1.0258203\"\n       y=\"-0.013017735\"\n       height=\"1.0260355\"><feGaussianBlur\n         inkscape:collect=\"always\"\n         stdDeviation=\"0.67258301\"\n         id=\"vm-storeIconfeGaussianBlur1064-6\" /></filter><filter\n       inkscape:collect=\"always\"\n       style=\"color-interpolation-filters:sRGB\"\n       id=\"vm-storeIconfilter1066\"\n       x=\"-0.0070588236\"\n       width=\"1.0141176\"\n       y=\"-0.040000001\"\n       height=\"1.08\"><feGaussianBlur\n         inkscape:collect=\"always\"\n         stdDeviation=\"0.4\"\n         id=\"vm-storeIconfeGaussianBlur1068\" /></filter><filter\n       inkscape:collect=\"always\"\n       style=\"color-interpolation-filters:sRGB\"\n       id=\"vm-storeIconfilter1062-3-0\"\n       x=\"-0.012910163\"\n       width=\"1.0258203\"\n       y=\"-0.013017735\"\n       height=\"1.0260355\"><feGaussianBlur\n         inkscape:collect=\"always\"\n         stdDeviation=\"0.67258301\"\n         id=\"vm-storeIconfeGaussianBlur1064-6-2\" /></filter><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient5\"\n       id=\"vm-storeIconlinearGradient15\"\n       x1=\"336\"\n       y1=\"76\"\n       x2=\"347\"\n       y2=\"106\"\n       gradientUnits=\"userSpaceOnUse\" /><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient7537\"\n       id=\"vm-storeIconlinearGradient16\"\n       gradientUnits=\"userSpaceOnUse\"\n       x1=\"353.26953\"\n       y1=\"106\"\n       x2=\"336.92578\"\n       y2=\"63.09375\" /><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient7537\"\n       id=\"vm-storeIconlinearGradient17\"\n       gradientUnits=\"userSpaceOnUse\"\n       x1=\"353.26953\"\n       y1=\"106\"\n       x2=\"336.92578\"\n       y2=\"63.09375\"\n       gradientTransform=\"translate(2.281185e-4)\" /><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient927\"\n       id=\"vm-storeIconlinearGradient2\"\n       gradientUnits=\"userSpaceOnUse\"\n       gradientTransform=\"matrix(-0.66664182,0,0,0.63636364,564.37566,94.545454)\"\n       x1=\"344\"\n       y1=\"62\"\n       x2=\"344\"\n       y2=\"106\" /><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient5\"\n       id=\"vm-storeIconlinearGradient3\"\n       gradientUnits=\"userSpaceOnUse\"\n       x1=\"340.56152\"\n       y1=\"76.449997\"\n       x2=\"348.56152\"\n       y2=\"91.449997\"\n       gradientTransform=\"translate(-8.56151,69.55)\" /><linearGradient\n       inkscape:collect=\"always\"\n       xlink:href=\"#vm-storeIconlinearGradient927\"\n       id=\"vm-storeIconlinearGradient4\"\n       gradientUnits=\"userSpaceOnUse\"\n       gradientTransform=\"matrix(0,-0.0386186,0.03904659,0,315.47111,253.54545)\"\n       x1=\"428.43216\"\n       y1=\"320.86746\"\n       x2=\"65.912537\"\n       y2=\"320.87027\" /></defs><metadata\n     id=\"vm-storeIconmetadata4\"><rdf:RDF><cc:Work\n         rdf:about=\"\"><dc:format>image/svg+xml</dc:format><dc:type\n           rdf:resource=\"http://purl.org/dc/dcmitype/StillImage\" /><dc:creator><cc:Agent><dc:title>Yaru Team, based on the Suru template by Sam Hewitt and original Suru designs by Matthieu James</dc:title></cc:Agent></dc:creator><dc:source /><cc:license\n           rdf:resource=\"http://creativecommons.org/licenses/by-sa/4.0/\" /><dc:title>Yaru Icon Theme Template</dc:title><dc:subject><rdf:Bag /></dc:subject><dc:date /><dc:rights><cc:Agent><dc:title /></cc:Agent></dc:rights><dc:publisher><cc:Agent><dc:title /></cc:Agent></dc:publisher><dc:identifier /><dc:relation /><dc:language /><dc:coverage /><dc:description /><dc:contributor><cc:Agent><dc:title /></cc:Agent></dc:contributor></cc:Work><cc:Work\n         rdf:about=\"\"><dc:format>image/svg+xml</dc:format><dc:type\n           rdf:resource=\"http://purl.org/dc/dcmitype/StillImage\" /></cc:Work><cc:License\n         rdf:about=\"http://creativecommons.org/licenses/by-sa/4.0/\"><cc:permits\n           rdf:resource=\"http://creativecommons.org/ns#Reproduction\" /><cc:permits\n           rdf:resource=\"http://creativecommons.org/ns#Distribution\" /><cc:requires\n           rdf:resource=\"http://creativecommons.org/ns#Notice\" /><cc:requires\n           rdf:resource=\"http://creativecommons.org/ns#Attribution\" /><cc:permits\n           rdf:resource=\"http://creativecommons.org/ns#DerivativeWorks\" /><cc:requires\n           rdf:resource=\"http://creativecommons.org/ns#ShareAlike\" /></cc:License></rdf:RDF></metadata><g\n     style=\"display:inline\"\n     inkscape:groupmode=\"layer\"\n     inkscape:label=\"Icon\"\n     id=\"vm-storeIconlayer1\"><g\n       style=\"display:none\"\n       inkscape:label=\"Baseplate\"\n       id=\"vm-storeIconlayer7\"\n       inkscape:groupmode=\"layer\"\n       sodipodi:insensitive=\"true\"><text\n         y=\"-8.2548828\"\n         xml:space=\"preserve\"\n         x=\"19.006836\"\n         style=\"font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;line-height:0%;font-family:'DejaVu Sans';-inkscape-font-specification:'DejaVu Sans';display:inline;fill:#000000;fill-opacity:1;stroke:none;enable-background:new\"\n         inkscape:label=\"context\"\n         id=\"vm-storeIconcontext\"><tspan\n           style=\"font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:18px;line-height:1.25;font-family:'DejaVu Sans';-inkscape-font-specification:'DejaVu Sans'\"\n           y=\"-8.2548828\"\n           x=\"19.006836\"\n           sodipodi:role=\"line\"\n           id=\"vm-storeIcontspan3933\">apps</tspan></text><text\n         y=\"-8.2548828\"\n         xml:space=\"preserve\"\n         x=\"146.48828\"\n         style=\"font-style:normal;font-variant:normal;font-weight:bold;font-stretch:normal;line-height:0%;font-family:'DejaVu Sans';-inkscape-font-specification:'DejaVu Sans Bold';text-align:start;writing-mode:lr-tb;text-anchor:start;display:inline;fill:#000000;fill-opacity:1;stroke:none;enable-background:new\"\n         inkscape:label=\"icon-name\"\n         id=\"vm-storeIconicon-name\"><tspan\n           style=\"font-style:normal;font-variant:normal;font-weight:bold;font-stretch:normal;font-size:18px;line-height:1.25;font-family:'DejaVu Sans';-inkscape-font-specification:'DejaVu Sans Bold'\"\n           y=\"-8.2548828\"\n           x=\"146.48828\"\n           sodipodi:role=\"line\"\n           id=\"vm-storeIcontspan3937\">app-center</tspan></text><rect\n         style=\"display:inline;overflow:visible;visibility:visible;fill:#cdcdcd;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;marker:none;enable-background:accumulate\"\n         id=\"vm-storeIconrect16x16\"\n         width=\"16\"\n         height=\"16\"\n         x=\"320\"\n         y=\"236\"\n         inkscape:label=\"16x16\" /><rect\n         style=\"display:inline;overflow:visible;visibility:visible;fill:#cdcdcd;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;marker:none;enable-background:accumulate\"\n         id=\"vm-storeIconrect24x24\"\n         width=\"24\"\n         height=\"24\"\n         x=\"320\"\n         y=\"188\"\n         inkscape:label=\"24x24\" /><rect\n         style=\"display:inline;overflow:visible;visibility:visible;fill:#cdcdcd;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;marker:none;enable-background:accumulate\"\n         id=\"vm-storeIconrect32x32\"\n         width=\"32\"\n         height=\"32\"\n         x=\"320\"\n         y=\"132\"\n         inkscape:label=\"32x32\" /><rect\n         inkscape:label=\"48x48\"\n         y=\"60\"\n         x=\"320\"\n         height=\"48\"\n         width=\"48\"\n         id=\"vm-storeIconrect48x48\"\n         style=\"display:inline;overflow:visible;visibility:visible;fill:#cdcdcd;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;marker:none;enable-background:accumulate\" /><rect\n         style=\"display:inline;overflow:visible;visibility:visible;fill:#cdcdcd;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;marker:none;enable-background:accumulate\"\n         id=\"vm-storeIconrect3951\"\n         width=\"256\"\n         height=\"256\"\n         x=\"24\"\n         y=\"28\"\n         inkscape:label=\"48x48\" /></g><g\n       inkscape:groupmode=\"layer\"\n       id=\"vm-storeIconlayer11\"\n       inkscape:label=\"Optional outline for white icons\"\n       style=\"display:none\"><path\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.2;fill:#000000;fill-opacity:1;fill-rule:nonzero;stroke:#000000;stroke-width:4;stroke-miterlimit:4;stroke-dasharray:none;marker:none;enable-background:accumulate\"\n         d=\"m 201.07298,44 c 35.29673,0 39.09461,3.625418 38.92162,38.99353 V 156 229.00647 C 240.16759,264.37459 236.36971,268 201.07298,268 H 102.91622 C 67.6195,268 63.9946,264.375 63.9946,229.00647 V 156 82.99353 C 63.9946,47.624997 67.6195,44 102.91622,44 Z\"\n         id=\"vm-storeIconrect4158-0\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"scccssscsss\" /></g><g\n       inkscape:groupmode=\"layer\"\n       id=\"vm-storeIconlayer8\"\n       inkscape:label=\"Backgrounds\"\n       style=\"display:inline\"><path\n         style=\"display:inline;opacity:1;fill:#ffffff;fill-opacity:1;stroke:none;stroke-width:1;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         id=\"vm-storeIconpath11042-5\"\n         r=\"112\"\n         cy=\"156\"\n         cx=\"152\"\n         d=\"\"\n         inkscape:connector-curvature=\"0\" /><path\n         id=\"vm-storeIconrect4158-2\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.2;fill:#1a1a1a;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;filter:url(#vm-storeIconfilter2);enable-background:accumulate\"\n         d=\"m 102.91016,46.000001 c -35.296658,0 -36.986955,3.67865 -38.921879,38.99414 l -8,146.011719 C 54.053357,266.32134 59.613502,270 94.91016,270 h 57.07812 0.006 57.07812 c 35.29666,0 40.8568,-3.67866 38.92188,-38.99414 L 239.99414,84.994141 c -1.93493,-35.31549 -3.62522,-38.99414 -38.92188,-38.99414 h -49.07812 -0.006 z\"\n         sodipodi:nodetypes=\"sccsccsccsccs\" /><path\n         id=\"vm-storeIconrect4158-2-7\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.1;fill:#1a1a1a;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;filter:url(#vm-storeIconfilter1);enable-background:accumulate\"\n         d=\"M 102.91016,46 C 67.6135,46 65.9232,49.678651 63.98828,84.994141 l -8,146.011719 C 54.05336,266.32134 59.6135,270 94.91016,270 h 57.07812 0.006 57.07812 c 35.29666,0 40.8568,-3.67866 38.92188,-38.99414 L 239.99414,84.994141 C 238.05921,49.678651 236.36892,46 201.07226,46 h -49.07812 -0.006 z\"\n         sodipodi:nodetypes=\"sccsccsccsccs\" /><path\n         id=\"vm-storeIconrect4158\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:url(#vm-storeIconlinearGradient4226);fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;enable-background:accumulate\"\n         d=\"M 102.91602,44 C 67.619362,44 65.929065,47.678645 63.994141,82.994141 l -8,146.011719 C 54.059217,264.32134 59.619362,268 94.91602,268 h 57.07812 0.006 57.07812 c 35.29666,0 40.8568,-3.67866 38.92188,-38.99414 L 240,82.994141 C 238.06506,47.678647 236.37478,44 201.07812,44 H 152 h -0.006 z\"\n         sodipodi:nodetypes=\"sccsccscssccs\" /><path\n         id=\"vm-storeIconrect4158-06\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:url(#vm-storeIconlinearGradient7);fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;enable-background:accumulate\"\n         d=\"M 103.25875,44 C 67.962093,44 66.271796,47.678645 64.336872,82.994141 l -8,146.011719 C 54.401948,264.32134 59.962093,268 95.25875,268 h 57.07812 0.006 57.07812 c 35.29666,0 40.8568,-3.67866 38.92188,-38.99414 L 240.34273,82.994141 C 238.40779,47.678647 236.71751,44 201.42085,44 h -49.07812 -0.006 z\"\n         sodipodi:nodetypes=\"sccsccscssccs\" /><path\n         style=\"color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:sans-serif;font-variant-ligatures:normal;font-variant-position:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-alternates:normal;font-feature-settings:normal;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;text-decoration-style:solid;text-decoration-color:#000000;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;text-orientation:mixed;dominant-baseline:auto;baseline-shift:baseline;text-anchor:start;white-space:normal;shape-padding:0;clip-rule:nonzero;display:inline;overflow:visible;visibility:visible;opacity:0.1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:#000000;solid-opacity:1;vector-effect:none;fill:#000000;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1;marker:none;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto;enable-background:accumulate\"\n         d=\"m 328.86561,189 c -1.12014,0 -2.01524,0.0241 -2.79101,0.1543 -0.77577,0.13022 -1.48014,0.38763 -2.00977,0.91601 -0.52962,0.52838 -0.79079,1.23687 -0.91992,2.01367 -0.12912,0.77681 -0.15002,1.67169 -0.14453,2.79493 L 322,206.1245 c -0.005,1.12104 0.0156,2.01529 0.14453,2.79102 0.12912,0.77681 0.39029,1.48529 0.91992,2.01367 0.52964,0.52838 1.234,0.78579 2.00977,0.91601 0.77577,0.13022 1.67087,0.1543 2.79101,0.1543 h 8.26954 c 1.12013,0 2.01264,-0.024 2.78711,-0.1543 0.77446,-0.13033 1.48001,-0.38927 2.00781,-0.91797 0.5278,-0.52869 0.78594,-1.23438 0.91601,-2.00976 0.13007,-0.77539 0.25371,-1.67503 0.1543,-2.79297 l -1.00039,-11.2495 c -0.0994,-1.11794 -0.0242,-2.01758 -0.15429,-2.79297 -0.13007,-0.77538 -0.38821,-1.48107 -0.91601,-2.00976 -0.5278,-0.5287 -1.23334,-0.78764 -2.00781,-0.91797 C 337.14701,189.02397 336.25452,189 335.13438,189 Z\"\n         id=\"vm-storeIconpath995\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"scccccccssscccsscccss\" /><path\n         style=\"color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:sans-serif;font-variant-ligatures:normal;font-variant-position:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-alternates:normal;font-feature-settings:normal;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;text-decoration-style:solid;text-decoration-color:#000000;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;text-orientation:mixed;dominant-baseline:auto;baseline-shift:baseline;text-anchor:start;white-space:normal;shape-padding:0;clip-rule:nonzero;display:inline;overflow:visible;visibility:visible;opacity:0.1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:#000000;solid-opacity:1;vector-effect:none;fill:#000000;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1;marker:none;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto;enable-background:accumulate\"\n         d=\"m 325.69607,237 c -0.71904,0 -1.30185,0.0139 -1.83593,0.10352 -0.53409,0.0897 -1.0683,0.27628 -1.47657,0.68359 -0.40826,0.4073 -0.59657,0.94323 -0.68554,1.47851 -0.089,0.53529 -0.10119,1.12048 -0.0977,1.8418 l -0.60037,6.79102 c -0.003,0.71816 0.009,1.30235 0.0977,1.83594 0.089,0.53528 0.27727,1.07121 0.68554,1.47851 0.40827,0.40731 0.94248,0.59394 1.47657,0.68359 0.53408,0.0897 1.11689,0.10352 1.83593,0.10352 h 5.80821 c 0.71904,0 1.30058,-0.0137 1.83398,-0.10352 0.53341,-0.0898 1.06768,-0.27792 1.47461,-0.68554 0.40693,-0.40762 0.59404,-0.94271 0.68359,-1.47656 0.16443,-0.98015 -0.43557,-9.48818 -0.6,-10.46876 -0.0895,-0.53385 -0.27666,-1.06894 -0.68359,-1.47656 -0.40693,-0.40762 -0.9412,-0.59578 -1.47461,-0.68554 C 331.60449,237.01375 331.02295,237 330.30391,237 Z\"\n         id=\"vm-storeIconpath997\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"scsccccccsscsccscss\" /><path\n         style=\"color:#000000;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:sans-serif;font-variant-ligatures:normal;font-variant-position:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-alternates:normal;font-feature-settings:normal;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;text-decoration-style:solid;text-decoration-color:#000000;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;text-orientation:mixed;dominant-baseline:auto;baseline-shift:baseline;text-anchor:start;white-space:normal;shape-padding:0;clip-rule:nonzero;display:inline;overflow:visible;visibility:visible;opacity:0.1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:#000000;solid-opacity:1;vector-effect:none;fill:#000000;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1;marker:none;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto;enable-background:accumulate\"\n         d=\"m 331.19291,134 c -1.42096,0 -2.54883,0.0308 -3.50586,0.19141 -0.95703,0.16064 -1.79145,0.4726 -2.41211,1.09179 -0.62065,0.61919 -0.93646,1.45612 -1.0957,2.41407 -0.15924,0.95795 -0.18666,2.08705 -0.17969,3.51171 L 323,156.79688 c -0.007,1.42131 0.0207,2.5495 0.17969,3.50585 0.15923,0.95796 0.47505,1.79488 1.0957,2.41407 0.62065,0.61919 1.45508,0.93115 2.41211,1.09179 0.95703,0.16065 2.0849,0.19141 3.50586,0.19141 h 11.61523 c 1.42097,0 2.54669,-0.0307 3.50196,-0.19141 0.95527,-0.16075 1.78779,-0.47425 2.40625,-1.09375 0.61845,-0.6195 0.93134,-1.45363 1.09179,-2.41015 C 348.96905,159.34816 349,158.22066 349,156.79688 l -0.99955,-15.59376 c 0,-1.42378 -0.031,-2.55128 -0.19142,-3.50781 -0.16045,-0.95653 -0.47334,-1.79065 -1.09179,-2.41015 -0.61846,-0.61951 -1.45098,-0.933 -2.40625,-1.09375 C 343.35572,134.03065 342.23,134 340.80903,134 Z\"\n         id=\"vm-storeIconpath999\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"scsccccscssccccccscss\" /><path\n         id=\"vm-storeIconpath958-2\"\n         style=\"display:inline;enable-background:new;color:#000000;opacity:0.1;fill:#000000;-inkscape-stroke:none\"\n         d=\"m 336.35352,62 c -2.06681,0 -3.68147,0.05518 -4.98438,0.291016 -1.30291,0.235837 -2.3153,0.666883 -3.06445,1.425781 -1.49832,1.517796 -1.83681,4.07085 -2.1836,8.492187 l -2,25.503906 c -0.17451,2.22498 -0.17145,3.97063 0.0781,5.36914 0.24964,1.39851 0.76516,2.46812 1.60742,3.22266 1.68452,1.50906 4.4113,1.69531 8.54492,1.69531 H 343 h 2.12109 8.65039 c 4.13364,0 6.85846,-0.18625 8.54297,-1.69531 0.84226,-0.75454 1.35779,-1.82415 1.60743,-3.22266 0.24964,-1.39851 0.2527,-3.14416 0.0781,-5.36914 l -2.00195,-25.503906 c -0.34678,-4.421301 -0.68383,-6.974327 -2.18164,-8.492187 -0.74892,-0.75893 -1.76172,-1.18994 -3.06446,-1.425781 C 355.44927,62.055172 353.83635,62 351.76953,62 H 345.12109 343 Z\" /><path\n         id=\"vm-storeIconpath964\"\n         clip-path=\"none\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:url(#vm-storeIconlinearGradient3194);fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;enable-background:accumulate\"\n         d=\"M 336.35156 61.5 C 328.12208 61.5 327.31249 62.433008 326.62109 71.248047 L 324.61914 96.751953 C 323.92773 105.56699 326.12013 106.5 334.34961 106.5 L 343 106.5 L 345.12109 106.5 L 353.77148 106.5 C 362.00097 106.5 364.19336 105.56699 363.50195 96.751953 L 361.5 71.248047 C 360.8086 62.433008 359.99901 61.5 351.76953 61.5 L 345.12109 61.5 L 343 61.5 L 336.35156 61.5 z \" /><path\n         id=\"vm-storeIconpath964-4\"\n         clip-path=\"none\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:url(#vm-storeIconlinearGradient16);fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;enable-background:accumulate\"\n         d=\"m 336.35156,61.5 c -8.22948,0 -9.03907,0.933008 -9.73047,9.748047 l -2.00195,25.503906 C 323.92773,105.56699 326.12013,106.5 334.34961,106.5 H 343 h 2.12109 8.65039 c 8.22949,0 10.42188,-0.93301 9.73047,-9.748047 L 361.5,71.248047 C 360.8086,62.433008 359.99901,61.5 351.76953,61.5 H 345.12109 343 Z\" /><path\n         id=\"vm-storeIconpath964-4-4\"\n         clip-path=\"none\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:url(#vm-storeIconlinearGradient17);fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;enable-background:accumulate\"\n         d=\"m 336.35179,61.5 c -8.22948,0 -9.03907,0.933008 -9.73047,9.748047 l -2.00195,25.503906 c -0.69141,8.815037 1.50099,9.748047 9.73047,9.748047 h 8.65039 2.12109 8.65039 c 8.22949,0 10.42188,-0.93301 9.73047,-9.748047 L 361.50023,71.248047 C 360.80883,62.433008 359.99924,61.5 351.76976,61.5 h -6.64844 -2.12109 z\" /><path\n         id=\"vm-storeIconrect14\"\n         style=\"display:inline;enable-background:new;opacity:0.15;fill:url(#vm-storeIconlinearGradient15);fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1\"\n         d=\"M 326.24805 76 L 324.62109 96.751953 C 323.92968 105.56698 326.12209 106.5 334.35156 106.5 L 343.00195 106.5 L 345.12109 106.5 L 353.77148 106.5 C 362.00097 106.5 364.19532 105.56698 363.50391 96.751953 L 361.875 76 L 326.24805 76 z \" /><path\n         sodipodi:nodetypes=\"sccssssss\"\n         inkscape:connector-curvature=\"0\"\n         id=\"vm-storeIconpath914\"\n         d=\"m 328.63649,188.49999 c -4.65703,0 -4.89201,0.50001 -5.1353,5.09575 l -1.00049,12.80851 c -0.0229,4.62196 0.47827,5.09574 5.1353,5.09574 h 8.72869 c 4.65703,0 5.49518,-0.48775 5.1353,-5.09574 l -1.00033,-12.80851 c -0.35989,-4.60799 -0.47828,-5.09575 -5.13531,-5.09575 z\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:url(#vm-storeIconlinearGradient916);fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;enable-background:accumulate\" /><path\n         sodipodi:nodetypes=\"ccccccccccccc\"\n         inkscape:connector-curvature=\"0\"\n         id=\"vm-storeIconpath967-7-7\"\n         d=\"m 331,199 -4,10 h 2 l 0.9377,-2.23505 L 334,206.70025 335,209 h 2 l -4,-10 z m 2.63853,6.61905 -3.30541,0.18721 1.66686,-4.4438 z\"\n         style=\"font-style:normal;font-variant:normal;font-weight:300;font-stretch:normal;font-size:196.248px;line-height:1000%;font-family:Ubuntu;-inkscape-font-specification:'Ubuntu Light';letter-spacing:0px;word-spacing:0px;display:inline;fill:#fff9f2;fill-opacity:1;stroke:none;stroke-width:0.649351px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;enable-background:new\" /><path\n         style=\"font-style:normal;font-variant:normal;font-weight:300;font-stretch:normal;font-size:196.248px;line-height:1000%;font-family:Ubuntu;-inkscape-font-specification:'Ubuntu Light';letter-spacing:0px;word-spacing:0px;display:inline;opacity:0.1;fill:#f34f17;fill-opacity:1;stroke:none;stroke-width:4.9062px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;enable-background:new\"\n         d=\"m 333,199 -1.00002,2.36246 L 335,209 h 2 z\"\n         id=\"vm-storeIconpath1693-0-9-8\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"ccccc\" /><rect\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:#f8f8f8;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:2, 2;stroke-dashoffset:0;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         id=\"vm-storeIconrect958-4\"\n         width=\"10.999999\"\n         height=\"2\"\n         x=\"326.5\"\n         y=\"205\"\n         ry=\"0.9437561\"\n         rx=\"1.2117187\" /><path\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.2;fill:#f34f17;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:2, 2;stroke-dashoffset:0;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         d=\"m 327.75249,205.6 c -0.27846,0 -0.50244,0.16732 -0.50244,0.37498 0,0.20787 0.22398,0.37502 0.50244,0.37502 h 1.39694 4.86281 2.23535 c 0.27847,0 0.50246,-0.16715 0.50246,-0.37502 0,-0.20766 -0.22399,-0.37498 -0.50246,-0.37498 h -2.23535 -4.86281 z\"\n         id=\"vm-storeIconrect962-5\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"sssccsssccs\" /><ellipse\n         style=\"display:inline;opacity:0.3;fill:#1a1a1a;fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         id=\"vm-storeIconpath13-3-3\"\n         cx=\"327.61221\"\n         cy=\"192.42599\"\n         rx=\"1.1122059\"\n         ry=\"1.0762321\" /><ellipse\n         style=\"display:inline;opacity:0.3;fill:#1a1a1a;fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         id=\"vm-storeIconpath13-9-7-1\"\n         cx=\"336.5098\"\n         cy=\"192.42599\"\n         rx=\"1.1122059\"\n         ry=\"1.0762321\" /><path\n         style=\"display:inline;opacity:0.15;fill:none;fill-opacity:1;stroke:#1a1a1a;stroke-width:0.999996;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         d=\"m 327.61216,192.42602 c 0,0 -0.55611,6.176 4.4488,6.176 5.00496,0 4.44878,-6.176 4.44878,-6.176\"\n         id=\"vm-storeIconpath14-3-5-9\"\n         sodipodi:nodetypes=\"csc\" /><path\n         style=\"display:inline;fill:none;fill-opacity:1;stroke:#f9f9f9;stroke-width:0.999997;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         d=\"m 327.61217,192.426 c 0,0 -0.55612,5.12997 4.4488,5.12997 5.00497,0 4.4488,-5.12997 4.4488,-5.12997\"\n         id=\"vm-storeIconpath14-9-4\"\n         sodipodi:nodetypes=\"csc\" /><path\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:url(#vm-storeIconlinearGradient920);fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;enable-background:accumulate\"\n         d=\"m 325.45487,236.50001 c -3.04166,0 -3.05636,0.49999 -3.35403,3.32331 l -0.60037,8.35337 c -0.0149,3.01433 0.31237,3.32332 3.35403,3.32332 h 6.29107 c 3.04167,0 3.57,-0.3167 3.35404,-3.32332 l -0.6,-8.35337 c -0.21232,-2.95599 -0.4326,-3.32331 -3.35404,-3.32331 z\"\n         id=\"vm-storeIconpath918\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"sccssssss\" /><ellipse\n         style=\"display:inline;opacity:0.3;fill:#1a1a1a;fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         id=\"vm-storeIconpath13-3-3-0\"\n         cx=\"325.43909\"\n         cy=\"239.44829\"\n         rx=\"0.63218063\"\n         ry=\"0.62429994\" /><ellipse\n         style=\"display:inline;opacity:0.3;fill:#1a1a1a;fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         id=\"vm-storeIconpath13-9-7-1-6\"\n         cx=\"330.49673\"\n         cy=\"239.44829\"\n         rx=\"0.63218063\"\n         ry=\"0.62429994\" /><path\n         style=\"display:inline;opacity:0.15;fill:none;fill-opacity:1;stroke:#1a1a1a;stroke-width:0.999999;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         d=\"m 325.43923,239.44834 c 0,0 -0.31611,3.98266 2.52866,3.98266 2.84486,0 2.52872,-3.98266 2.52872,-3.98266\"\n         id=\"vm-storeIconpath14-3-5-9-3\"\n         sodipodi:nodetypes=\"csc\" /><path\n         style=\"display:inline;fill:none;fill-opacity:1;stroke:#f9f9f9;stroke-width:1;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         d=\"m 325.43924,239.44835 c 0,0 -0.31612,2.9758 2.52866,2.9758 2.84486,0 2.52872,-2.9758 2.52872,-2.9758\"\n         id=\"vm-storeIconpath14-9-4-2\"\n         sodipodi:nodetypes=\"csc\" /><path\n         id=\"vm-storeIconpath964-7\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:url(#vm-storeIconlinearGradient3257);fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;enable-background:accumulate\"\n         d=\"M 330.125 133.5 C 324.56463 133.5 323.55078 134.08498 323.55078 139.7832 L 322.55078 156.2168 C 322.55078 161.91502 323.56464 162.5 329.125 162.5 L 335 162.5 L 336.05078 162.5 L 341.92578 162.5 C 347.48615 162.5 348.5 161.91502 348.5 156.2168 L 347.5 139.7832 C 347.5 134.08498 346.48616 133.5 340.92578 133.5 L 336.05078 133.5 L 335 133.5 L 330.125 133.5 z \" /><path\n         id=\"vm-storeIconrect14-8\"\n         style=\"display:inline;opacity:0.15;fill:url(#vm-storeIconlinearGradient3);fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         d=\"M 323.28033,145.15 322.5,156.2168 c 0,5.69821 1.01386,6.2832 6.57422,6.2832 h 5.875 1.05078 5.875 c 5.56036,0 6.57422,-0.58499 6.57422,-6.2832 L 347.76867,145.15 Z\"\n         sodipodi:nodetypes=\"ccsccsccc\" /><path\n         id=\"vm-storeIconpath958-1-0\"\n         style=\"color:#000000;display:inline;opacity:0.4;fill:#000000;-inkscape-stroke:none;enable-background:new\"\n         d=\"M 330.125 133 C 327.32731 133 325.55674 133.10075 324.41602 134.13281 C 323.84566 134.64889 323.50187 135.37442 323.30664 136.29297 C 323.11288 137.20451 323.0517 138.3282 323.05078 139.75195 L 322.05078 156.20312 L 322.05078 156.2168 C 322.05078 157.65619 322.11141 158.78843 322.30664 159.70703 C 322.50187 160.62558 322.84761 161.35111 323.41797 161.86719 C 324.55869 162.89934 326.32731 163 329.125 163 L 335 163 L 336.05078 163 L 341.92578 163 C 344.72347 163 346.49209 162.89934 347.63281 161.86719 C 348.20317 161.35111 348.54891 160.62558 348.74414 159.70703 C 348.93937 158.78845 349 157.65619 349 156.2168 L 349 156.20312 L 348 139.75195 C 347.99908 138.3282 347.93791 137.20451 347.74414 136.29297 C 347.54891 135.37442 347.20513 134.64889 346.63477 134.13281 C 345.49404 133.10073 343.72347 133 340.92578 133 L 336.05078 133 L 335 133 L 330.125 133 z M 330.125 134 L 335 134 L 336.05078 134 L 340.92578 134 C 343.68846 134 345.20647 134.19058 345.96289 134.875 C 346.3411 135.21721 346.59697 135.70642 346.76562 136.5 C 346.9343 137.29358 347 138.37348 347 139.7832 L 347 139.79688 L 347.99805 156.23047 C 347.9975 157.63153 347.93355 158.70974 347.76562 159.5 C 347.59697 160.29358 347.3411 160.78279 346.96289 161.125 C 346.20647 161.80942 344.68846 162 341.92578 162 L 336.05078 162 L 335 162 L 329.125 162 C 326.36232 162 324.84431 161.80942 324.08789 161.125 C 323.70968 160.78279 323.45382 160.29358 323.28516 159.5 C 323.11723 158.70974 323.05328 157.63153 323.05273 156.23047 L 324.05078 139.79688 L 324.05078 139.7832 C 324.05078 138.37348 324.11648 137.29358 324.28516 136.5 C 324.45382 135.70642 324.70968 135.21721 325.08789 134.875 C 325.84431 134.19058 327.36232 134 330.125 134 z \" /><path\n         id=\"vm-storeIconpath990-8-2\"\n         clip-path=\"none\"\n         mask=\"none\"\n         style=\"color:#000000;display:inline;opacity:0.7;fill:url(#vm-storeIconlinearGradient2);stroke-width:0.651327;-inkscape-stroke:none;enable-background:new\"\n         d=\"M 330.125 134 C 327.36231 134 325.84431 134.19058 325.08789 134.875 C 324.70969 135.21721 324.45381 135.70642 324.28516 136.5 C 324.11648 137.29358 324.13638 138.37608 324.05078 139.7832 L 323.05078 156.2168 C 322.96519 157.62392 323.11648 158.70642 323.28516 159.5 C 323.45381 160.29358 323.70968 160.78279 324.08789 161.125 C 324.84431 161.80942 326.36232 162 329.125 162 L 335 162 L 336.05078 162 L 341.92578 162 C 344.68846 162 346.20647 161.80942 346.96289 161.125 C 347.3411 160.78279 347.59698 160.29358 347.76562 159.5 C 347.9343 158.70642 348.08559 157.62392 348 156.2168 L 347 139.7832 C 346.9144 138.37608 346.9343 137.29358 346.76562 136.5 C 346.59698 135.70642 346.34109 135.21721 345.96289 134.875 C 345.20647 134.19058 343.68847 134 340.92578 134 L 336.05078 134 L 335 134 L 330.125 134 z M 330.53711 134.97656 L 335 134.97656 L 336.05078 134.97656 L 340.51367 134.97656 C 341.9668 134.97656 343.06817 135.01698 343.83789 135.14062 C 344.60759 135.26427 344.99512 135.44912 345.23828 135.68164 C 345.48147 135.91416 345.67523 136.28482 345.80469 137.02148 C 345.93415 137.75818 345.88768 138.81599 345.97656 140.20312 L 346.97656 155.79688 C 347.06546 157.18401 346.93416 158.24182 346.80469 158.97852 C 346.67523 159.71519 346.48146 160.08584 346.23828 160.31836 C 345.99511 160.55088 345.6076 160.73573 344.83789 160.85938 C 344.06818 160.98299 342.96679 161.02344 341.51367 161.02344 L 336.05078 161.02344 L 335 161.02344 L 329.53711 161.02344 C 328.08399 161.02344 326.9826 160.98299 326.21289 160.85938 C 325.44318 160.73573 325.05567 160.55088 324.8125 160.31836 C 324.56932 160.08584 324.37555 159.71519 324.24609 158.97852 C 324.11662 158.24182 323.98532 157.18401 324.07422 155.79688 L 325.07422 140.20312 C 325.16309 138.81599 325.11663 137.75818 325.24609 137.02148 C 325.37555 136.28482 325.56931 135.91416 325.8125 135.68164 C 326.05566 135.44912 326.44319 135.26427 327.21289 135.14062 C 327.98261 135.01697 329.08398 134.97656 330.53711 134.97656 z M 323.27148 136.50586 C 323.25818 136.57134 323.23826 136.63252 323.22656 136.69922 C 323.20846 136.80228 323.19869 136.91617 323.18359 137.02344 C 323.20709 136.84072 323.24028 136.67421 323.27148 136.50586 z M 323.18359 137.02344 C 323.0639 137.87615 323.1025 138.8655 323.0332 140.06836 L 323.05078 139.7832 C 323.11629 138.70565 323.08419 137.79688 323.18359 137.02344 z M 323.0332 140.06836 L 322.98633 140.84766 L 323.02734 140.20312 C 323.03034 140.15607 323.0302 140.11476 323.0332 140.06836 z M 322.98633 140.84766 L 322.02734 155.79688 C 321.94613 157.06387 322.0592 158.09092 322.18359 158.97656 C 322.08418 158.20312 321.98528 157.29435 322.05078 156.2168 L 322.98633 140.84766 z M 322.18359 158.97656 C 322.19869 159.08383 322.20846 159.19772 322.22656 159.30078 C 322.23826 159.36753 322.25818 159.42864 322.27148 159.49414 C 322.24028 159.32579 322.20709 159.15928 322.18359 158.97656 z M 347.7793 136.50586 C 347.8105 136.67421 347.84369 136.84072 347.86719 137.02344 C 347.85209 136.91617 347.84232 136.80228 347.82422 136.69922 C 347.81252 136.63252 347.7926 136.57134 347.7793 136.50586 z M 347.86719 137.02344 C 347.96659 137.79688 347.93448 138.70565 348 139.7832 L 348.01758 140.06836 C 347.94833 138.8655 347.98691 137.87615 347.86719 137.02344 z M 348.01758 140.06836 C 348.02025 140.1148 348.02042 140.15604 348.02344 140.20312 L 348.06445 140.84766 L 348.01758 140.06836 z M 348.06445 140.84766 L 349 156.2168 C 349.0655 157.29435 348.9666 158.20312 348.86719 158.97656 C 348.99158 158.09092 349.10465 157.06387 349.02344 155.79688 L 348.06445 140.84766 z M 348.86719 158.97656 C 348.84369 159.15928 348.8105 159.32579 348.7793 159.49414 C 348.7926 159.42864 348.81252 159.36753 348.82422 159.30078 C 348.84232 159.19772 348.85209 159.08383 348.86719 158.97656 z \" /><path\n         id=\"vm-storeIconrect5\"\n         style=\"display:inline;enable-background:new;opacity:0.1;fill:url(#vm-storeIconlinearGradient6);fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1\"\n         d=\"M 62.746094 112 L 56.335938 229.00586 C 54.401019 264.3213 59.961188 268 95.257812 268 L 152.33594 268 L 152.34375 268 L 209.42188 268 C 244.7185 268 250.27867 264.3213 248.34375 229.00586 L 241.93164 112 L 62.746094 112 z \" /><path\n         style=\"font-style:normal;font-variant:normal;font-weight:300;font-stretch:normal;font-size:196.248px;line-height:1000%;font-family:Ubuntu;-inkscape-font-specification:'Ubuntu Light';letter-spacing:0px;word-spacing:0px;display:inline;opacity:0.1;fill:#000000;fill-opacity:1;stroke:none;stroke-width:4.9062px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;filter:url(#vm-storeIconfilter1062-3);enable-background:new\"\n         d=\"m 140.4961,130 c -4.70996,9.81241 -9.22355,19.756 -13.54101,29.83008 -4.31746,9.94324 -8.7021,20.41049 -13.15039,31.40039 -1.66494,4.23801 -3.36668,8.65932 -5.07031,13.0918 -1.04969,2.39777 -2.22981,5.26835 -4.07813,10.23242 -3.0972,8.22972 -6.631802,17.55233 -10.087888,26.67969 -1.25915,3.18508 -2.64003,6.75373 -4.82617,12.76562 h 14.718748 11.10156 l 12.36328,-34.73633 24.33203,-1.05859 24.33399,1.05859 L 188.9551,254 h 11.10156 14.71875 c -2.18614,-6.01189 -3.56702,-9.58054 -4.82617,-12.76562 -3.45609,-9.12736 -6.99069,-18.44997 -10.08789,-26.67969 -1.84833,-4.96407 -3.02844,-7.83465 -4.07813,-10.23242 -1.70363,-4.43248 -3.40538,-8.85379 -5.07031,-13.0918 -4.44829,-10.9899 -8.83294,-21.45715 -13.1504,-31.40039 C 173.24505,149.75599 168.73145,139.81241 164.02149,130 h -0.39062 -11.11328 -0.51758 -11.11328 z m 11.76172,27.03711 c 0.0856,0.19974 0.17424,0.39587 0.25977,0.5957 v 0.15235 c 3.59305,7.98261 7.06728,16.24447 10.41015,24.81054 4.0558,10.59741 4.11217,9.58637 8.16797,20.96875 l -18.83789,0.67969 -18.83593,-0.67969 c 4.0558,-11.38238 4.11216,-10.37134 8.16796,-20.96875 3.34287,-8.56607 6.81711,-16.82793 10.41016,-24.81054 v -0.15235 c 0.0854,-0.19959 0.17233,-0.3962 0.25781,-0.5957 z\"\n         id=\"vm-storeIconpath1052-7\"\n         inkscape:connector-curvature=\"0\" /><path\n         style=\"font-style:normal;font-variant:normal;font-weight:300;font-stretch:normal;font-size:196.248px;line-height:1000%;font-family:Ubuntu;-inkscape-font-specification:'Ubuntu Light';letter-spacing:0px;word-spacing:0px;display:inline;opacity:0.1;fill:#000000;fill-opacity:1;stroke:none;stroke-width:4.9062px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;filter:url(#vm-storeIconfilter1062-3-0);enable-background:new\"\n         d=\"m 140.4961,130.0002 c -4.70996,9.81241 -9.22355,19.756 -13.54101,29.83008 -4.31746,9.94324 -8.7021,20.41049 -13.15039,31.40039 -1.66494,4.23801 -3.36668,8.65932 -5.07031,13.0918 -1.04969,2.39777 -2.22981,5.26835 -4.07813,10.23242 -3.0972,8.22972 -6.631805,17.55233 -10.087891,26.67969 -1.25915,3.18508 -2.64003,6.75373 -4.82617,12.76562 h 14.718751 11.10156 l 12.36328,-34.73633 24.33203,-1.05859 24.33399,1.05859 12.36329,34.73633 h 11.10156 14.71875 c -2.18614,-6.01189 -3.56702,-9.58054 -4.82617,-12.76562 -3.45609,-9.12736 -6.99069,-18.44997 -10.08789,-26.67969 -1.84833,-4.96407 -3.02844,-7.83465 -4.07813,-10.23242 -1.70363,-4.43248 -3.40538,-8.85379 -5.07031,-13.0918 -4.44829,-10.9899 -8.83294,-21.45715 -13.1504,-31.40039 -4.31746,-10.07409 -8.83106,-20.01767 -13.54102,-29.83008 h -0.39062 -11.11328 -0.51758 -11.11328 z m 11.76172,27.03711 c 0.0856,0.19974 0.17424,0.39587 0.25977,0.5957 v 0.15235 c 3.59305,7.98261 7.06728,16.24447 10.41015,24.81054 4.0558,10.59741 4.11217,9.58637 8.16797,20.96875 l -18.83789,0.67969 -18.83593,-0.67969 c 4.0558,-11.38238 4.11216,-10.37134 8.16796,-20.96875 3.34287,-8.56607 6.81711,-16.82793 10.41016,-24.81054 v -0.15235 c 0.0854,-0.19959 0.17233,-0.3962 0.25781,-0.5957 z\"\n         id=\"vm-storeIconpath1052-7-3\"\n         inkscape:connector-curvature=\"0\" /><path\n         style=\"font-style:normal;font-variant:normal;font-weight:300;font-stretch:normal;font-size:196.248px;line-height:1000%;font-family:Ubuntu;-inkscape-font-specification:'Ubuntu Light';letter-spacing:0px;word-spacing:0px;display:inline;fill:#fff9f2;fill-opacity:1;stroke:none;stroke-width:4.9062px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;enable-background:new\"\n         d=\"m 140.4961,128 c -4.70996,9.81241 -9.22355,19.756 -13.54101,29.83008 -4.31746,9.94324 -8.7021,20.4105 -13.15039,31.40039 -1.66494,4.23801 -3.36668,8.65932 -5.07031,13.0918 -1.04969,2.39777 -2.22981,5.26836 -4.07813,10.23242 -3.0972,8.22972 -6.631802,17.55233 -10.087888,26.67969 -1.25915,3.18508 -2.64003,6.75373 -4.82617,12.76562 h 14.718748 11.10156 l 12.36328,-34.73633 24.33203,-1.05859 24.33399,1.05859 L 188.9551,252 h 11.10156 14.71875 c -2.18614,-6.01189 -3.56702,-9.58054 -4.82617,-12.76562 -3.45609,-9.12736 -6.99069,-18.44997 -10.08789,-26.67969 -1.84833,-4.96406 -3.02844,-7.83465 -4.07813,-10.23242 -1.70363,-4.43248 -3.40538,-8.85379 -5.07031,-13.0918 -4.44829,-10.98989 -8.83294,-21.45715 -13.1504,-31.40039 C 173.24505,147.75599 168.73145,137.81241 164.02149,128 h -0.39062 -11.11328 -0.51758 -11.11328 z m 11.76172,27.03711 c 0.0856,0.19974 0.17424,0.39587 0.25977,0.5957 v 0.15235 c 3.59305,7.98261 7.06728,16.24447 10.41015,24.81054 4.0558,10.59741 4.11217,9.58635 8.16797,20.96875 l -18.83789,0.67969 -18.83593,-0.67969 c 4.0558,-11.3824 4.11216,-10.37134 8.16796,-20.96875 3.34287,-8.56607 6.81711,-16.82793 10.41016,-24.81054 v -0.15235 c 0.0854,-0.19959 0.17233,-0.3962 0.25781,-0.5957 z\"\n         id=\"vm-storeIcontext954-5\"\n         inkscape:connector-curvature=\"0\" /><rect\n         ry=\"12\"\n         y=\"202\"\n         x=\"84\"\n         height=\"24\"\n         width=\"136\"\n         id=\"vm-storeIconrect1040\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.1;fill:#000000;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:2, 2;stroke-dashoffset:0;stroke-opacity:1;marker:none;filter:url(#vm-storeIconfilter1066);enable-background:accumulate\"\n         rx=\"12\" /><path\n         style=\"font-style:normal;font-variant:normal;font-weight:300;font-stretch:normal;font-size:196.248px;line-height:1000%;font-family:Ubuntu;-inkscape-font-specification:'Ubuntu Light';letter-spacing:0px;word-spacing:0px;display:inline;opacity:0.1;fill:#f34f17;fill-opacity:1;stroke:none;stroke-width:4.9062px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;enable-background:new\"\n         d=\"m 163.75782,128.34961 -11.05078,27.86523 c 3.52502,7.85046 6.93726,15.96708 10.2207,24.38086 4.0558,10.59741 4.11217,9.58635 8.16797,20.96875 l -6.35351,0.22852 4.40625,15.14648 7.44336,0.32422 L 188.9551,252 h 11.10156 14.71875 c -2.18614,-6.01189 -3.56702,-9.58054 -4.82617,-12.76562 -3.45609,-9.12737 -6.99069,-18.44997 -10.08789,-26.67969 -1.84833,-4.96406 -3.02844,-7.83465 -4.07813,-10.23242 -1.70363,-4.43248 -3.40538,-8.85379 -5.07031,-13.0918 -4.44829,-10.98989 -8.83294,-21.45715 -13.1504,-31.40039 -3.113,-7.26369 -6.33141,-14.45625 -9.64844,-21.58399 z\"\n         id=\"vm-storeIconpath1693\"\n         inkscape:connector-curvature=\"0\" /><rect\n         rx=\"12\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:2, 2;stroke-dashoffset:0;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         id=\"vm-storeIconrect4270\"\n         width=\"136\"\n         height=\"24\"\n         x=\"84\"\n         y=\"200\"\n         ry=\"12\" /><path\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.2;fill:#f34f17;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:2, 2;stroke-dashoffset:0;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         d=\"m 96.000012,208 c -2.216,0 -4,1.784 -4,4 0,2.216 1.784,4 4,4 h 39.624998 32.375 40.37501 c 2.00825,0 3.625,-1.61675 3.625,-3.625 v -0.75 c 0,-2.00825 -1.61675,-3.625 -3.625,-3.625 h -40.37501 -32.375 z\"\n         id=\"vm-storeIconrect4272\"\n         inkscape:connector-curvature=\"0\" /><path\n         id=\"vm-storeIconrect9\"\n         style=\"opacity:0.3;fill:url(#vm-storeIconlinearGradient10);fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1\"\n         d=\"M 64.0625 88 L 62.746094 112 L 241.93164 112 L 240.61523 88 L 64.0625 88 z \" /><circle\n         style=\"opacity:0.3;fill:#1a1a1a;fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1\"\n         id=\"vm-storeIconpath13\"\n         cx=\"336\"\n         cy=\"66\"\n         r=\"2\" /><circle\n         style=\"display:inline;opacity:0.3;fill:#1a1a1a;fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         id=\"vm-storeIconpath13-9\"\n         cx=\"352\"\n         cy=\"66\"\n         r=\"2\" /><path\n         style=\"display:inline;fill:none;fill-opacity:1;stroke:#1a1a1a;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new;opacity:0.15\"\n         d=\"m 336,66 c 0,0 -1,11 8,11 9,0 8,-11 8,-11\"\n         id=\"vm-storeIconpath14-3\"\n         sodipodi:nodetypes=\"csc\" /><path\n         style=\"opacity:1;fill:none;fill-opacity:1;stroke:#f9f9f9;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1\"\n         d=\"m 336,66 c 0,0 -1,9 8,9 9,0 8,-9 8,-9\"\n         id=\"vm-storeIconpath14\"\n         sodipodi:nodetypes=\"csc\" /><circle\n         style=\"display:inline;opacity:0.3;fill:#1a1a1a;fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         id=\"vm-storeIconpath13-3\"\n         cx=\"329.5\"\n         cy=\"137.5\"\n         r=\"1.5000032\" /><circle\n         style=\"display:inline;opacity:0.3;fill:#1a1a1a;fill-opacity:1;stroke:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         id=\"vm-storeIconpath13-9-7\"\n         cx=\"341.50003\"\n         cy=\"137.5\"\n         r=\"1.5000032\" /><path\n         style=\"display:inline;opacity:0.15;fill:none;fill-opacity:1;stroke:#1a1a1a;stroke-width:1;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         d=\"m 329.50001,137.50001 c 0,0 -0.75001,8.04999 6.00001,8.04999 6.75002,0 6.00001,-8.04999 6.00001,-8.04999\"\n         id=\"vm-storeIconpath14-3-5\"\n         sodipodi:nodetypes=\"csc\" /><path\n         style=\"display:inline;fill:none;fill-opacity:1;stroke:#f9f9f9;stroke-width:1;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;enable-background:new\"\n         d=\"m 329.50001,137.50001 c 0,0 -0.75001,7.14999 6.00001,7.14999 6.75002,0 6.00001,-7.14999 6.00001,-7.14999\"\n         id=\"vm-storeIconpath14-9\"\n         sodipodi:nodetypes=\"csc\" /><path\n         style=\"font-style:normal;font-variant:normal;font-weight:300;font-stretch:normal;font-size:196.248px;line-height:1000%;font-family:Ubuntu;-inkscape-font-specification:'Ubuntu Light';letter-spacing:0px;word-spacing:0px;display:inline;opacity:0.2;fill:#000000;fill-opacity:1;stroke:none;stroke-width:4.9062px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;enable-background:new\"\n         d=\"m 341.37921,79.00067 c -0.9697,2.02021 -1.69901,3.46694 -2.58789,5.54102 -0.8889,2.04714 -1.79317,4.20222 -2.70899,6.46484 -0.34278,0.87253 -0.69223,1.78275 -1.04297,2.69531 -0.21612,0.49366 -0.45931,1.08541 -0.83984,2.10743 -0.63766,1.69435 -1.06579,2.71459 -1.77734,4.59375 -0.25924,0.65574 -0.54211,1.38921 -0.99219,2.62695 h 3.02929 2.28516 l 2.24609,-6.25195 5.00977,-0.2168 3.47656,0.15039 1.53321,0.0664 2.24609,6.25195 h 2.28516 3.02929 c -0.45008,-1.23774 -0.73294,-1.9712 -0.99219,-2.62695 -0.71154,-1.87916 -1.13967,-2.8994 -1.77734,-4.59375 -0.38054,-1.02201 -0.62373,-1.61376 -0.83984,-2.10742 -0.35075,-0.91257 -0.70019,-1.82278 -1.04297,-2.69531 -0.91582,-2.26263 -1.62087,-3.81615 -2.50977,-5.86328 -0.57813,-1.349 -1.1787,-2.68342 -1.79101,-4.00977 -0.0666,-0.14413 -0.12836,-0.29168 -0.19531,-0.43555 l -0.0762,-0.14453 c -0.24153,-0.51763 -0.47784,-1.03864 -0.72461,-1.55273 h -0.0801 -2.6875 -0.10743 -2.28711 z m 2.62109,4.9668 c 0.0176,0.0411 0.035,0.0819 0.0527,0.12305 v 0.0312 c 0.73973,1.64347 1.4563,3.34382 2.14454,5.10742 0.41751,1.09091 0.62818,1.58404 0.83984,2.09765 0.21165,0.51362 0.4243,1.04704 0.8418,2.21875 l -1.25,0.0469 -0.0586,0.002 -2.57031,0.0918 -3.87891,-0.13867 c 0.835,-2.34343 0.84662,-2.13654 1.68164,-4.31836 0.68824,-1.7636 1.40479,-3.46394 2.14454,-5.10742 v -0.0312 c 0.0176,-0.0411 0.0351,-0.082 0.0527,-0.12305 z\"\n         id=\"vm-storeIcontext954-5-2-6\"\n         inkscape:connector-curvature=\"0\" /><path\n         style=\"font-style:normal;font-variant:normal;font-weight:300;font-stretch:normal;font-size:196.248px;line-height:1000%;font-family:Ubuntu;-inkscape-font-specification:'Ubuntu Light';letter-spacing:0px;word-spacing:0px;display:inline;fill:#fff9f2;fill-opacity:1;stroke:none;stroke-width:4.9062px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;enable-background:new\"\n         d=\"m 341.37878,78.00076 c -0.9697,2.02021 -1.69918,3.46721 -2.58806,5.54128 -0.8889,2.04714 -1.79162,4.20217 -2.70744,6.46479 -0.34278,0.87253 -0.69314,1.7828 -1.04388,2.69537 -0.21612,0.49366 -0.45909,1.08466 -0.83962,2.10668 -0.63766,1.69435 -1.06528,2.71382 -1.77683,4.59298 -0.25924,0.65575 -0.54354,1.39048 -0.99362,2.62822 h 3.03033 2.28561 l 2.24529,-6.25171 5.00954,-0.21794 5.00994,0.21794 2.24529,6.25171 h 2.28562 3.03032 c -0.45008,-1.23774 -0.73438,-1.97247 -0.99362,-2.62822 -0.71155,-1.87916 -1.13916,-2.89863 -1.77683,-4.59298 -0.38054,-1.02202 -0.6235,-1.61302 -0.83961,-2.10668 -0.35075,-0.91257 -0.70111,-1.82284 -1.04389,-2.69537 -0.91582,-2.26262 -1.61899,-3.81776 -2.50789,-5.86489 C 348.52055,82.06786 347.59128,80.02021 346.62158,78 h -0.0804 l -2.68736,3.2e-4 h -0.10652 l -2.28803,8.6e-4 z m 2.62132,4.96626 c 0.0176,0.0411 0.0359,0.0815 0.0536,0.12264 v 0.0314 c 0.73973,1.64348 1.45502,3.34445 2.14326,5.10806 0.83502,2.18182 0.84662,1.97366 1.68164,4.31709 l -3.87838,0.13994 -3.87799,-0.13994 c 0.835,-2.34343 0.84661,-2.13527 1.68163,-4.31709 0.68824,-1.76361 1.40352,-3.46458 2.14327,-5.10806 v -0.0314 c 0.0176,-0.0411 0.0355,-0.0816 0.0531,-0.12264 z\"\n         id=\"vm-storeIcontext954-5-2\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"cccccccccccccccccccccccccccccccccccccc\" /><path\n         style=\"font-style:normal;font-variant:normal;font-weight:300;font-stretch:normal;font-size:196.248px;line-height:1000%;font-family:Ubuntu;-inkscape-font-specification:'Ubuntu Light';letter-spacing:0px;word-spacing:0px;display:inline;opacity:0.1;fill:#f34f17;fill-opacity:1;stroke:none;stroke-width:4.9062px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;enable-background:new\"\n         d=\"m 346.56729,78.07198 -2.56699,4.85799 c 0.72575,1.61627 1.52055,3.56687 2.19655,5.29911 0.83502,2.18182 0.84663,1.97366 1.68163,4.3171 l -1.30807,0.0471 0.90717,3.11839 1.53246,0.0667 2.24529,6.25172 h 2.28562 3.03032 c -0.45008,-1.23774 -0.73438,-1.97248 -0.99362,-2.62822 -0.71155,-1.87917 -1.13916,-2.89864 -1.77683,-4.59299 -0.38054,-1.02202 -0.6235,-1.61302 -0.83961,-2.10668 -0.35075,-0.91257 -0.70111,-1.82284 -1.04389,-2.69537 -0.91582,-2.26262 -1.61899,-3.81776 -2.50789,-5.86489 -0.64092,-1.49547 -1.30352,-2.97674 -1.98643,-4.44421 z\"\n         id=\"vm-storeIconpath1693-0\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"ccccccccccccccccc\" /><rect\n         rx=\"2.4705882\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.2;fill:#000000;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:2, 2;stroke-dashoffset:0;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         id=\"vm-storeIconrect4270-93-6\"\n         width=\"28\"\n         height=\"5\"\n         x=\"329.94699\"\n         y=\"92.92997\"\n         ry=\"2.5\" /><rect\n         rx=\"2.4705882\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:2, 2;stroke-dashoffset:0;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         id=\"vm-storeIconrect4270-93\"\n         width=\"28\"\n         height=\"5\"\n         x=\"329.94699\"\n         y=\"91.92997\"\n         ry=\"2.5\" /><path\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.2;fill:#f34f17;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:2, 2;stroke-dashoffset:0;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         d=\"m 332.80108,93.92997 c -0.4432,0 -0.80078,0.223 -0.80078,0.5 0,0.277 0.35758,0.5 0.80078,0.5 h 7.92383 6.47461 8.07617 c 0.40165,0 0.72461,-0.20209 0.72461,-0.45312 v -0.0937 c 0,-0.25103 -0.32296,-0.45313 -0.72461,-0.45313 h -8.07617 -6.47461 z\"\n         id=\"vm-storeIconrect4272-6\"\n         inkscape:connector-curvature=\"0\" /><path\n         sodipodi:nodetypes=\"cccccccccccccc\"\n         inkscape:connector-curvature=\"0\"\n         id=\"vm-storeIconpath967-7\"\n         d=\"M 334.3,146.05 329.94447,156.72736 328.5826,160 H 332 l 1.2502,-3.39698 5.65015,0.397 L 340,160 h 3.40337 L 337.338,146.05 Z m 4.11819,9.50842 -4.64065,-0.23369 L 336,149 Z\"\n         style=\"font-style:normal;font-variant:normal;font-weight:300;font-stretch:normal;font-size:196.248px;line-height:1000%;font-family:Ubuntu;-inkscape-font-specification:'Ubuntu Light';letter-spacing:0px;word-spacing:0px;display:inline;fill:#fff9f2;fill-opacity:1;stroke:none;stroke-width:0.649351px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;enable-background:new\" /><path\n         style=\"font-style:normal;font-variant:normal;font-weight:300;font-stretch:normal;font-size:196.248px;line-height:1000%;font-family:Ubuntu;-inkscape-font-specification:'Ubuntu Light';letter-spacing:0px;word-spacing:0px;display:inline;opacity:0.1;fill:#f34f17;fill-opacity:1;stroke:none;stroke-width:4.9062px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;enable-background:new\"\n         d=\"M 337.338,146.05 336,149 l 4,11 h 3.40337 z\"\n         id=\"vm-storeIconpath1693-0-9\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"ccccc\" /><rect\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:#f8f8f8;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:2, 2;stroke-dashoffset:0;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         id=\"vm-storeIconrect958\"\n         width=\"16\"\n         height=\"3\"\n         x=\"328\"\n         y=\"154\"\n         ry=\"1.3214183\"\n         rx=\"1.4687499\" /><path\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.2;fill:#f34f17;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:2, 2;stroke-dashoffset:0;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         d=\"m 329.5998,155.00002 c -0.3324,0 -0.5996,0.223 -0.5996,0.5 0,0.277 0.2672,0.5 0.5996,0.5 h 2.9998 5.80078 3.99981 c 0.3324,0 0.59961,-0.223 0.59961,-0.5 0,-0.277 -0.26721,-0.5 -0.59961,-0.5 h -3.99981 -5.80078 z\"\n         id=\"vm-storeIconrect962\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"sssccsssccs\" /><path\n         sodipodi:nodetypes=\"cccccccccccccccc\"\n         inkscape:connector-curvature=\"0\"\n         id=\"vm-storeIconpath967-7-1-7\"\n         d=\"m 327.39801,244.0001 -1.98694,4.77241 -0.50544,1.22717 L 326,250 l 0.46359,-1.27377 2.80042,-0.3489 0.55527,1.62235 h 1.2762 l -0.55268,-1.20764 -1.99659,-4.79194 h -0.57727 z m 1.753,4.3341 -2.48969,-0.087 1.35981,-3.21455 z\"\n         style=\"font-style:normal;font-variant:normal;font-weight:300;font-stretch:normal;font-size:196.248px;line-height:1000%;font-family:Ubuntu;-inkscape-font-specification:'Ubuntu Light';letter-spacing:0px;word-spacing:0px;display:inline;fill:#fff9f2;fill-opacity:1;stroke:none;stroke-width:0.649351px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;enable-background:new\" /><path\n         sodipodi:nodetypes=\"ccccccccccccccc\"\n         inkscape:connector-curvature=\"0\"\n         id=\"vm-storeIconpath969-5-8-9\"\n         d=\"m 328.54621,244.0001 -0.52508,1.03257 1.12988,3.30153 v 0 l 1.23192,0.0334 L 328.54621,244 Z m -0.2663,4.65996 0.98957,0.0676 0.54946,1.27234 h 1.27523 l -0.5632,-1.26914 -0.0101,-0.0273 -2.24076,-0.0432 z\"\n         style=\"font-style:normal;font-variant:normal;font-weight:300;font-stretch:normal;font-size:196.248px;line-height:1000%;font-family:Ubuntu;-inkscape-font-specification:'Ubuntu Light';letter-spacing:0px;word-spacing:0px;display:inline;opacity:0.1;fill:#f34f17;fill-opacity:1;stroke:none;stroke-width:0.649351px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;enable-background:new\" /><rect\n         rx=\"0.67499357\"\n         ry=\"0.625\"\n         y=\"247.875\"\n         x=\"324.5\"\n         height=\"1.25\"\n         width=\"7\"\n         id=\"vm-storeIconrect4270-9-8\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:#f8f8f8;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2.00001;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:2.00001, 2.00001;stroke-dashoffset:0;stroke-opacity:1;marker:none;enable-background:accumulate\" /></g><g\n       inkscape:groupmode=\"layer\"\n       id=\"vm-storeIconlayer6\"\n       inkscape:label=\"Pictograms and folds\"\n       style=\"display:inline\" /><g\n       inkscape:groupmode=\"layer\"\n       id=\"vm-storeIconlayer5\"\n       inkscape:label=\"Borders\"\n       style=\"display:inline\"><path\n         id=\"vm-storeIconpath958\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.4;fill:none;fill-opacity:1;fill-rule:nonzero;stroke:#000000;stroke-width:1;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         d=\"M 336.35352 61.5 C 328.12403 61.5 327.31249 62.433008 326.62109 71.248047 L 324.62109 96.751953 C 323.92968 105.56699 326.12208 106.5 334.35156 106.5 L 343 106.5 L 345.12109 106.5 L 353.77148 106.5 C 362.00097 106.5 364.19336 105.56699 363.50195 96.751953 L 361.5 71.248047 C 360.8086 62.433008 359.99901 61.5 351.76953 61.5 L 345.12109 61.5 L 343 61.5 L 336.35352 61.5 z \" /><path\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.4;fill:none;fill-opacity:1;fill-rule:nonzero;stroke:#000000;stroke-width:1;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         d=\"m 336.50293,211.5 c 4.22694,0 5.01881,-0.46324 4.9966,-4.98249 L 340.4992,193.48249 C 340.5214,188.96324 339.72954,188.5 335.5026,188.5 h -7.00551 c -4.22588,0 -4.65075,0.47644 -4.9966,4.98249 L 322.5,206.51751 c -0.34586,4.50605 0.77072,4.98249 4.9966,4.98249 z\"\n         id=\"vm-storeIconpath958-6\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"sccssssss\" /><path\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.4;fill:none;fill-opacity:1;fill-rule:nonzero;stroke:#000000;stroke-width:1;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         d=\"m 331.08055,251.5 c 2.89212,0 3.43393,-0.30212 3.41873,-3.24946 l -0.6,-8.50109 C 333.68514,237 333.37267,236.5 330.48055,236.5 h -4.96145 c -2.8914,0 -3.2111,0.30941 -3.41873,3.24945 L 321.5,248.25054 c -0.20763,2.94005 0.52733,3.24946 3.41873,3.24946 z\"\n         id=\"vm-storeIconpath958-6-0\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"sccssssss\" /><path\n         id=\"vm-storeIconpath931-8\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.2;fill:#000000;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;enable-background:accumulate\"\n         d=\"m 55.988281,227.00586 v 2 c 0,0.10567 0.0019,0.19182 0.002,0.29687 C 54.028054,263.01493 58.114007,268 94.92773,268 h 57.06641 0.006 57.06641 c 36.81372,0 40.89967,-4.98507 38.9375,-38.69727 7e-5,-0.10505 0.002,-0.1912 0.002,-0.29687 v -2 c 0,0.64028 -0.0146,1.18068 -0.0176,1.79883 v -1.79883 c 0.005,0.97709 -0.008,1.8403 -0.01,2.76953 -0.028,3.6471 -0.0967,7.01809 -0.26172,9.98047 v 0.50976 C 246.40657,263.27185 239.30762,266 209.06641,266 H 152 h -0.006 -57.06641 c -30.241217,0 -37.340158,-2.72815 -38.650386,-25.73438 v -0.50976 c -0.16501,-2.96238 -0.233723,-6.33337 -0.261719,-9.98047 -0.0019,-0.92923 -0.01454,-1.79244 -0.0098,-2.76953 v 1.79883 c -0.003,-0.61815 -0.01758,-1.15855 -0.01758,-1.79883 z m 0.03711,5.84961 c 0.0021,0.18571 0.0035,0.37882 0.0059,0.5625 -0.0026,-0.18203 -0.0036,-0.37845 -0.0059,-0.5625 z m 191.943359,0 c -0.002,0.18405 -0.003,0.38047 -0.006,0.5625 0.002,-0.18368 0.004,-0.37679 0.006,-0.5625 z\"\n         sodipodi:nodetypes=\"cscsccscsccccccsccscccccccccccc\" /><path\n         id=\"vm-storeIconpath931\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:0.3;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;enable-background:accumulate\"\n         d=\"M 102.92188,44 C 69.106029,44.064941 65.45646,46.438642 64,82.994141 v 2 C 65.109667,51.797887 68.50984,46 102.92188,46 h 23.23828 25.83398 0.006 25.83398 23.23829 c 34.41203,0 37.8122,5.797884 38.92187,38.994141 v -2 C 238.53768,46.438647 234.88811,44.0649 201.07227,44 H 177.83398 152 h -0.006 -25.83398 z\"\n         sodipodi:nodetypes=\"cccsccccscccccccc\" /></g><g\n       inkscape:groupmode=\"layer\"\n       id=\"vm-storeIconlayer10\"\n       inkscape:label=\"Highlights\"\n       style=\"opacity:0.7\"><path\n         id=\"vm-storeIconpath996-9\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:1;fill:url(#vm-storeIconlinearGradient2673);fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:2;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:1;marker:none;enable-background:accumulate\"\n         d=\"M 336.73047 62 C 327.90631 62 327.71942 62.935251 327 71.748047 L 325 96.251953 C 324.28057 105.06474 325.90631 106 334.73047 106 L 343 106 L 345 106 L 353.26953 106 C 362.09369 106 363.71943 105.06474 363 96.251953 L 361 71.748047 C 360.28058 62.935251 360.09369 62 351.26953 62 L 345 62 L 343 62 L 336.73047 62 z M 340.68359 63.083984 C 341.5058 63.092532 342.23975 63.090232 343 63.091797 L 343 63.099609 C 343.32867 63.099224 343.67429 63.095967 344 63.095703 C 344.32571 63.095969 344.67133 63.099216 345 63.099609 L 345 63.091797 C 345.76025 63.090229 346.4942 63.092529 347.31641 63.083984 C 348.90225 63.081984 349.48841 63.07935 351.07422 63.09375 C 353.31526 63.206398 355.69274 62.934313 357.84961 63.771484 C 359.46025 64.587375 359.74824 66.594307 359.82812 68.21875 C 359.97672 77.168705 361.88653 86.163095 361.89453 95.130859 C 361.78213 97.548444 362.12814 100.03214 361.38477 102.38281 C 361.03269 103.85206 359.51056 104.49404 358.16211 104.71875 C 353.8323 104.84874 348.87148 104.87508 343.96875 104.88086 C 339.08649 104.8749 334.14923 104.84819 329.83789 104.71875 C 328.48944 104.49404 326.96731 103.85206 326.61523 102.38281 C 325.87186 100.03214 326.21787 97.548444 326.10547 95.130859 C 326.11347 86.163095 328.02328 77.168705 328.17188 68.21875 C 328.25176 66.594307 328.53975 64.587375 330.15039 63.771484 C 332.30726 62.934313 334.68474 63.206398 336.92578 63.09375 C 338.51159 63.07935 339.09775 63.081984 340.68359 63.083984 z \" /><path\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;opacity:1;fill:url(#vm-storeIconlinearGradient916-2);fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;enable-background:accumulate\"\n         d=\"m 328.49658,189 c -2.09467,0 -3.10641,0.15795 -3.63827,0.66016 -0.26594,0.2511 -0.45601,0.61757 -0.58203,1.23632 -0.12598,0.61876 -0.19041,1.4736 -0.27579,2.58594 L 323,206.51758 c -0.0854,1.11234 0.0498,1.96718 0.17578,2.58594 0.12603,0.61875 0.3161,0.98522 0.58203,1.23632 0.53187,0.50221 1.64361,0.66016 3.73828,0.66016 h 9.00782 c 2.0952,0 3.21398,-0.15771 3.74804,-0.66016 0.26704,-0.25122 0.45522,-0.61827 0.58008,-1.23632 0.12487,-0.61806 0.17297,-1.46882 0.16797,-2.58399 l -1.00034,-13.03906 c 0.005,-1.11517 -0.0431,-1.96593 -0.16797,-2.58399 -0.12486,-0.61805 -0.31305,-0.9851 -0.58008,-1.23632 C 338.71756,189.15771 337.59878,189 335.50358,189 Z m 0.88086,1.06641 c 2.7315,-0.003 3.46308,0.008 6.19449,0.0273 0.85949,0.0532 1.76738,-0.08 2.61132,0.16602 0.5672,0.10141 0.62914,0.77213 0.68164,1.23242 0.102,5.12029 1.07474,10.26846 1.03554,15.38867 -0.072,0.88247 0.14254,1.86311 -0.33398,2.66016 -0.51616,0.37575 -1.22058,0.30982 -1.82618,0.39062 -3.78525,0.0784 -7.57376,0.066 -11.35937,0.01 -0.64061,-0.0672 -1.38357,-0.003 -1.92578,-0.4043 -0.50523,-0.79819 -0.31286,-1.80279 -0.37696,-2.69727 -0.0388,-5.06456 1.03058,-10.156 1.13178,-15.2207 0.0819,-0.47534 0.10337,-1.19594 0.67578,-1.34766 1.17623,-0.31105 2.29308,-0.15427 3.49179,-0.20507 z\"\n         id=\"vm-storeIconpath914-8\"\n         inkscape:connector-curvature=\"0\"\n         sodipodi:nodetypes=\"sssssssssssccsssscccccccccccccc\" /><path\n         id=\"vm-storeIconpath918-6\"\n         style=\"color:#000000;display:inline;overflow:visible;visibility:visible;fill:url(#vm-storeIconlinearGradient4);fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:1;marker:none;enable-background:accumulate\"\n         d=\"m 325.51817,237 c -0.71356,0 -1.24578,0.0222 -1.61719,0.0879 -0.37141,0.0657 -0.56054,0.16127 -0.69531,0.29492 -0.26954,0.2673 -0.50615,0.9639 -0.60938,2.42578 l -0.6002,8.5 c -0.0831,0.70643 -0.0858,1.23584 -0.0215,1.59766 0.0643,0.36182 0.17276,0.54092 0.3418,0.68164 0.33806,0.28144 1.17444,0.41211 2.60156,0.41211 h 6.16211 c 1.42865,0 2.1646,-0.12185 2.4668,-0.39258 0.15106,-0.13548 0.26139,-0.3297 0.34179,-0.70898 0.0793,-0.37387 0.11238,-0.9149 0.10938,-1.6211 l -0.5961,-8.47851 -0.002,-0.01 c -0.10579,-1.35829 -0.26473,-2.04453 -0.56055,-2.34179 C 332.54371,237.15022 331.89732,237 330.48008,237 Z m 0.43945,1.01758 c 1.28551,-2e-4 3.37173,0.005 4.65722,0.0117 0.49663,0.0226 1.02427,-0.0478 1.50586,0.13867 0.1073,0.21399 0.13223,0.46842 0.17383,0.70508 0.17891,1.605 0.26711,3.20857 0.45647,4.8125 0.17631,1.54962 0.0773,3.09234 0.22752,4.64062 0.0187,0.50739 0.024,1.02915 -0.11524,1.52149 -0.16542,0.0826 -0.37818,0.0861 -0.56445,0.11718 -2.49455,0.0358 -4.98961,0.0323 -7.48438,0.0273 -0.60842,-0.0124 -1.2369,0.0213 -1.82422,-0.16407 -0.0901,-0.33395 -0.0521,-0.69789 -0.0312,-1.04296 0.34563,-3.04353 0.30972,-6.08491 0.67052,-9.125 0.0675,-0.49655 0.11416,-0.96415 0.2539,-1.44336 0.001,-0.12108 0.12009,-0.12028 0.20899,-0.13868 0.61739,-0.0834 1.24386,-0.0477 1.86523,-0.0605 z\"\n         sodipodi:nodetypes=\"sssscsssscsccccsscccccccccccccccc\" /></g><circle\n       style=\"opacity:0.3;fill:#1a1a1a;stroke-width:0;stroke-linecap:round;stroke-linejoin:round\"\n       id=\"vm-storeIconpath2\"\n       cx=\"108\"\n       cy=\"60\"\n       r=\"8\" /><ellipse\n       style=\"opacity:0.3;fill:#1a1a1a;stroke-width:0;stroke-linecap:round;stroke-linejoin:round\"\n       id=\"vm-storeIconpath3\"\n       cx=\"196.21289\"\n       cy=\"60\"\n       rx=\"7.7871094\"\n       ry=\"8\" /><path\n       style=\"color:#000000;display:inline;opacity:0.15;fill:#1a1a1a;fill-opacity:1;stroke:#1a1a1a;stroke-width:1.86427;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1;filter:url(#vm-storeIconfilter10);enable-background:new\"\n       d=\"m 108.29102,64.511717 a 3.5,3.5 0 0 0 -3.7793,3.197265 c 0,0 -1.12452,12.719118 4.25781,25.636718 C 114.15187,106.26331 126.83336,119.5 152,119.5 c 25.16667,0 37.84814,-13.23669 43.23047,-26.1543 5.38233,-12.9176 4.25781,-25.636718 4.25781,-25.636718 a 3.5,3.5 0 0 0 -3.7793,-3.197265 3.5,3.5 0 0 0 -3.19726,3.779297 c 0,0 0.87546,11.280906 -3.74219,22.363276 C 184.15188,101.73667 174.83334,112.5 152,112.5 c -22.83331,0 -32.15188,-10.76333 -36.76953,-21.84571 -4.61766,-11.08237 -3.74219,-22.363276 -3.74219,-22.363276 a 3.5,3.5 0 0 0 -3.19726,-3.779297 z\"\n       id=\"vm-storeIconpath4-2\"\n       transform=\"matrix(1,0,0,1.1509,0,-17.732995)\" /><path\n       style=\"color:#000000;fill:#f5f4f3;fill-opacity:1;stroke:#e4d1c1;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1\"\n       d=\"m 108.29102,56.511719 a 3.5,3.5 0 0 0 -3.7793,3.197265 c 0,0 -1.12452,12.719117 4.25781,25.636719 C 114.15187,98.26331 126.83336,111.5 152,111.5 c 25.16667,0 37.84814,-13.23669 43.23047,-26.154297 5.38233,-12.917603 4.25781,-25.636719 4.25781,-25.636719 a 3.5,3.5 0 0 0 -3.7793,-3.197265 3.5,3.5 0 0 0 -3.19726,3.779297 c 0,0 0.87546,11.280908 -3.74219,22.363281 C 184.15188,93.73667 174.83334,104.5 152,104.5 c -22.83331,0 -32.15188,-10.76333 -36.76953,-21.845703 -4.61766,-11.082374 -3.74219,-22.363281 -3.74219,-22.363281 a 3.5,3.5 0 0 0 -3.19726,-3.779297 z\"\n       id=\"vm-storeIconpath4\" /></g></svg>\n"
// The physical frame and the desktop have the same perspective as the original laptop.
// Key positions come from row widths, in keyboard coordinates.
function notebook(){
 const rows=[
  'esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 ◉',
  '~ 1 2 3 4 5 6 7 8 9 0 − + delete',
  'tab Q W E R T Y U I O P [ ] \\',
  'caps A S D F G H J K L ; ’ return',
  'shift Z X C V B N M , . / shift',
  'fn ⌃ ⌥ ⌘ _ ⌘ ⌥ ◀ ↕ ▶'
 ]
 const widths=[[1.45,1],[1,1.6],[1.55,1],[1.91,1.9],[2.27,2.34]]
 const keys=rows.map((line,i)=>{
  const names=line.split(' ')
  const units=names.map((_,k)=>i===5?[1,1,1,1.25,5.4,1.25,1,1,1,1][k]:k===0?widths[i][0]:k===names.length-1?widths[i][1]:1)
  let x=0
  const dx=900/units.reduce((a,b)=>a+b,0)
  const scale=.455+i*.008
  return '<g transform="translate('+(350-scale*450)+' '+(380+7.75*i+.12*i*i)+') scale('+scale+' '+(.128+.004*i)+')">'+names.map((s,k)=>{
   const width=units[k]*dx-3
   const key='<g transform="translate('+x+' 0)"><rect width="'+width+'" height="57" rx="7" fill="#06060a"/><rect width="'+width+'" height="51" rx="6" fill="url(#keyTop)" stroke="#43434a" stroke-width="1.5"/><text x="'+width/2+'" y="31" font-size="'+(i===0||s.length>1?12:17)+'" text-anchor="middle" fill="#e9eaef">'+(s==='_'?'':s)+'</text></g>'
   x+=dx*units[k];return key
  }).join('')+'</g>'
 }).join('')
 return `<svg class="notebook-frame" viewBox="0 0 700 525" aria-hidden="true">
 <defs>
 <linearGradient id="lidMetal"><stop stop-color="#272831"/><stop offset=".01" stop-color="#8e8e98"/><stop offset=".035" stop-color="#313135"/><stop offset=".51" stop-color="#54545d"/><stop offset=".98" stop-color="#24242a"/><stop offset=".996" stop-color="#93959d"/><stop offset="1" stop-color="#20212a"/></linearGradient>
 <linearGradient id="deckAlloy" x2=".88" y2=".39"><stop stop-color="#2d2d35"/><stop offset=".48" stop-color="#44444c"/><stop offset=".78" stop-color="#5a5b65"/><stop offset="1" stop-color="#898b95"/></linearGradient>
 <linearGradient id="hingeShadow" x2="0" y2="1"><stop stop-color="#131419" stop-opacity=".81"/><stop offset="1" stop-color="#17181f" stop-opacity="0"/></linearGradient>
 <linearGradient id="keyTop" x2="0" y2="1"><stop stop-color="#32333a"/><stop offset="1" stop-color="#1a1b20"/></linearGradient>
 <linearGradient id="fingerWell"><stop stop-color="#21212a"/><stop offset=".25" stop-color="#4a4951"/><stop offset=".89" stop-color="#54535c"/><stop offset="1" stop-color="#23232b"/></linearGradient>
 <pattern id="speakerHoles" width="2" height="1.2" patternUnits="userSpaceOnUse"><circle cx=".5" cy=".3" r=".32" fill="#101117"/></pattern>
 </defs>
 <path fill="url(#lidMetal)" d="M89 371L96 41Q96 26 111 26H589Q604 26 604 41L611 371Z"/>
 <path fill="#111216" d="M92 370L98 42Q98 28 111 28H589Q602 28 602 42L608 370Z"/>
 <path fill="#1d1e22" d="M94 357H606V371H94Z"/>
 <path fill="#202127" stroke="#16171f" d="M30 482H670V497Q670 510 657 510H43Q30 510 30 497Z"/>
 <path fill="url(#deckAlloy)" d="M91 368H609L670 482Q673 491 657 491H43Q27 491 30 482Z"/>
 <path fill="url(#hingeShadow)" d="M91 368H609L653 451H47Z"/>
 <path fill="#101115" d="M146 368H554L552 371H148Z"/>
 <path fill="url(#speakerHoles)" d="M92 379H140L122 429H64ZM560 379H608L636 429H578Z"/>
 <path fill="#19191c" d="M143 379H557L576 431H124Z"/>
 ${keys}
 <path d="M220 433H480L493 486H207Z" fill="#3c3e4812" stroke="#1c1c26" stroke-width=".65"/>
 <path d="M30 487Q31 491 43 491H657Q668 491 670 487" fill="none" stroke="#ffffff39"/>
 <path fill="url(#fingerWell)" d="M300 490H400Q400 498 392 498H308Q300 498 300 490"/>
 </svg>`
}

// A single editable thumbnail illustration shared by the player and its recommendation cards.
function pipArt(){
 const whiskers=[-1,1].map(sign=>'<g transform="scale('+sign+' 1)">'+[0,1,2,3,4,5].map(i=>'<path d="M'+(32+i*3)+' '+(57+i*5)+' Q140 '+(32+i*6)+' 224 '+(62+i*16)+'" fill="none" stroke="white" stroke-opacity=".8" stroke-width="1.5"/>').join('')+'</g>').join('')
 const eye=[-1,1].map(sign=>`<g transform="translate(${sign*70} -4)"><ellipse rx="35" ry="37" fill="#0b0b14"/><circle r="30" fill="url(#pipGold)"/><ellipse rx="19" ry="26" fill="#05091b"/><ellipse cx="-9" cy="-13" rx="7" ry="9" fill="white"/><circle cx="11" cy="11" r="3.7" fill="#ace0ef"/></g>`).join('')
 return `<defs>
 <radialGradient id="pipBlue" cx="75%" cy="49%" r="72%"><stop stop-color="#58ffff"/><stop offset=".55" stop-color="#008df9"/><stop offset="1" stop-color="#003bf3"/></radialGradient>
 <radialGradient id="pipDark" cx="40%" cy="24%" r="78%"><stop stop-color="#444659"/><stop offset=".75" stop-color="#191a27"/><stop offset="1" stop-color="#080816"/></radialGradient>
 <linearGradient id="pipGold" x2=".1" y2="1"><stop stop-color="#9b6028"/><stop offset=".65" stop-color="#ffdb69"/><stop offset="1" stop-color="#fff6ad"/></linearGradient>
 <linearGradient id="pipBib" x2=".2" y2="1"><stop stop-color="white"/><stop offset=".73" stop-color="#fff8ef"/><stop offset="1" stop-color="#ced6ec"/></linearGradient>
 <g id="pipKitten">
 <path d="M-208 316Q-173 171 -116 96L-144 75L-132 74Q-174 5 -149 -51Q-173 -174 -141 -186Q-122 -196 -50 -120Q0 -135 53 -119Q119 -193 146 -181Q168 -163 140 -47Q173 9 128 77L145 75L119 100Q145 165 151 310Z" fill="url(#pipDark)" stroke="white" stroke-width="9" stroke-linejoin="round"/>
 <path d="M-136 -72Q-151 -183 -124 -155L-79 -111Z M137 -72Q151 -183 124 -155L79 -111Z" fill="#cd8591"/>
 <path d="M-139 -71L-122 -107L-128 -97L-117 -128L-107 -106L-86 -117L-94 -85ZM139 -71L122 -107L128 -97L117 -128L107 -106L86 -117L94 -85Z" fill="#444054"/>
 <path d="M-99 300Q-62 200 -100 113L-74 117Q-104 96 -102 64Q-15 47 -7 -78L2 -46L9 -69Q12 43 107 66Q106 94 73 120L91 113Q95 171 116 300Z" fill="url(#pipBib)"/>
 ${eye}
 <path d="M-30 81Q0 67 30 81Q0 128 -30 81" fill="#4a2231"/>
 <path d="M-20 91Q-18 128 0 127Q21 124 18 91Q0 85 -20 91" fill="#ff8299"/>
 <path d="M0 94V110" stroke="#d55973" stroke-width="3"/>
 <path d="M-69 60Q-64 95 -31 89Q-11 89 0 70Q24 99 48 85Q75 72 70 60Q51 33 0 45Q-48 33 -69 60" fill="#fffaf2"/>
 <path d="M-21 45C-25 34 24 33 21 45Q15 55 0 65Q-16 55 -21 45" fill="#ed8a92"/>
 <path d="M-12 43L1 42" stroke="#ffd4c2" stroke-width="4" stroke-linecap="round"/>
 ${whiskers}</g></defs>`
}
function pipCover(){
 return `<rect width="792" height="446" fill="url(#pipBlue)"/><g fill="#65ffff" opacity=".18">${Array.from({length:32},(_,i)=>'<path transform="rotate('+11.25*i+' 580 244)" d="M580 244L1550 193V294Z"/>').join('')}</g><use href="#pipKitten" transform="translate(600 218) rotate(-17) scale(1.08)"/>`
}
function pipCard(i){
 const bg=['#7073ff','#ffc03c','#04b5ac','#fc687e'][i]
 const pose=['translate(96 63) rotate(-14) scale(.34)','translate(94 81) rotate(10) scale(.39)','translate(57 53) rotate(27) scale(.30)','translate(106 71) rotate(8) scale(.48)'][i]
 return `<rect width="181" height="103" fill="${bg}"/><circle fill="#fff3" cx="83" cy="60" r="58"/><use href="#pipKitten" transform="${pose}"/>`+
 (i===1?'<path d="M21 49L40 31L77 36L70 99H17Z" fill="#cd8f50"/><path d="M21 49L50 42L43 98H17Z" fill="#f2c787"/>':'')
}

// Use the same Ubuntu vector wallpaper and Yaru icons as the other site demos.
function ubuntuPreview(){
 const glyphs=[
  firefoxIcon,
  '<circle cx="22" cy="22" r="21" fill="#1572bf"/><path fill="#d0f1ff" d="M5 14H39V36H5Z"/><path d="M5 14L22 27L39 14" fill="white" stroke="#69a9ec"/><path d="M4 31Q-2 1 31 3Q15 8 14 19Z" fill="#3c9fff"/>',
  '<path fill="#dd5e28" d="M1 6H17L22 11H43V40H1Z"/><rect x="1" y="13" width="42" height="28" rx="4" fill="#a69891"/><rect x="16" y="19" width="12" height="3" fill="white"/>',
  '<rect x="4" y="4" width="36" height="36" rx="6" fill="#e2dfdd"/><circle cx="22" cy="22" r="15" fill="#252428"/><circle cx="22" cy="22" r="7" stroke="#ffcc4a" stroke-width="4" fill="none"/>',
  '<path d="M5 2H28L40 14V42H5Z" fill="#349ada"/><path d="M11 8H25L34 17V37H11Z" fill="white"/><path d="M14 19H30M14 24H28M14 29H30" stroke="#3898d1" stroke-width="2"/>',
  storeIcon,
  '<circle cx="22" cy="22" r="21" fill="#2596e1"/><path d="M15 16C15 5 31 7 30 16C30 22 21 22 21 29M21 33V36" fill="none" stroke="white" stroke-width="4"/>',
  '<rect x="6" y="5" width="32" height="36" rx="4" fill="#ddd"/><path d="M7 12H37M6 5H38" stroke="#777" stroke-width="4"/><path d="M16 29L22 18L28 29Z" fill="none" stroke="#3da34a" stroke-width="3"/>'
 ]
 const stamp=tr('Nov 5 10:24')
 return ubuntuWallpaper+`<svg viewBox="0 0 1920 1080" class="ubuntu-chrome" fill="white">
 <path d="M0 0H1920V32H67V1080H0Z" fill="#121212"/>
 <rect x="15" y="12" width="27" height="8" rx="4"/><circle cx="52" cy="16" r="3" fill="#909090"/>
 <text x="990" y="22" font-size="14" font-weight="600" text-anchor="middle">${stamp}</text>
 <g transform="translate(1785 9)" stroke="white" fill="none" stroke-width="2"><path d="M-4 6L1 1L6 6M1 2V14M44 13V8H56V13M50 8V1"/><path d="M68 5H72L77 1V13L72 9H68Z" fill="white"/><path d="M80 3Q85 7 80 11M109 2A6 6 0 1 1 103 2M106 0V6"/></g>
 ${glyphs.map((g,i)=>'<svg x="11" y="'+(46+64*i+(i===7?7:0))+'" width="44" height="44" viewBox="0 0 44 44">'+g+'</svg>').join('')}
 <g transform="translate(34 1045)"><circle r="14" stroke="white" stroke-width="4" fill="none"/>${[0,120,240].map(a=>'<circle transform="rotate('+a+')" cx="-13" r="7" stroke="#121212" stroke-width="3"/>').join('')}</g>
 <g transform="translate(1824 975)"><path fill="#c9582b" d="M0 0H18L26 6H54V50H0Z"/><path d="M14 31L27 19L40 31H36V42H18V31Z" stroke="#632723" fill="none" stroke-width="2"/><text x="27" y="76" font-size="15" text-anchor="middle">${tr('Home folder','Home')}</text></g></svg>`
}

document.body.insertAdjacentHTML("afterbegin","<svg width=\"0\" height=\"0\" aria-hidden=\"true\" style=\"position:absolute;pointer-events:none\">\n<defs>\n<symbol id=\"vec-messages\" viewBox=\"0 0 48 48\">\n<defs>\n<linearGradient id=\"vec-messages-mi-7-tile\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n<stop stop-color=\"#5ee968\"/>\n<stop offset=\"1\" stop-color=\"#01bd36\"/>\n</linearGradient>\n<clipPath id=\"vec-messages-mi-7-tile-clip\">\n<path d=\"M16.2 4.7h15.6c8.4 0 11.5 3.1 11.5 11.5v15.6c0 8.4-3.1 11.5-11.5 11.5H16.2c-8.4 0-11.5-3.1-11.5-11.5V16.2c0-8.4 3.1-11.5 11.5-11.5Z\"/>\n</clipPath>\n<linearGradient id=\"vec-messages-mi-7-shine\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n<stop stop-color=\"#ffffff70\"/>\n<stop offset=\"1\" stop-color=\"#ffffff00\"/>\n</linearGradient>\n</defs>\n<g clip-path=\"url(#vec-messages-mi-7-tile-clip)\">\n<g fill=\"url(#vec-messages-mi-7-tile)\">\n<path d=\"M16.2 4.7h15.6c8.4 0 11.5 3.1 11.5 11.5v15.6c0 8.4-3.1 11.5-11.5 11.5H16.2c-8.4 0-11.5-3.1-11.5-11.5V16.2c0-8.4 3.1-11.5 11.5-11.5Z\"/>\n</g>\n<path d=\"M3 12c9-10 32-14 43 0v7c-10-5-29-3-43 4Z\" fill=\"url(#vec-messages-mi-7-shine)\" opacity=\".42\"/>\n<path d=\"M36.7 22.3c0 5.8-5.6 10.5-12.6 10.5-2 0-3.6-.35-5.1-.89-1.6 1.3-3.1 1.82-5.05 2.22.75-1.12 1.5-2.51 1.63-4.08-2.5-1.95-4.13-4.62-4.13-7.75 0-5.75 5.6-10.45 12.65-10.45s12.6 4.7 12.6 10.45Z\" fill=\"#fff\"/>\n</g>\n<g fill=\"none\" stroke=\"#fff\" stroke-opacity=\".42\" stroke-width=\".8\">\n<path d=\"M16.2 4.7h15.6c8.4 0 11.5 3.1 11.5 11.5v15.6c0 8.4-3.1 11.5-11.5 11.5H16.2c-8.4 0-11.5-3.1-11.5-11.5V16.2c0-8.4 3.1-11.5 11.5-11.5Z\"/>\n</g>\n</symbol>\n<symbol id=\"vec-log\" viewBox=\"0 0 24 24\">\n<g fill=\"none\" stroke=\"#f5f5ff\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/>\n<path d=\"M8 8h8m-8 4h8m-8 4h5\"/>\n</g>\n</symbol>\n<symbol id=\"vec-swarm\" viewBox=\"0 0 24 24\">\n<g fill=\"none\" stroke=\"#f5f5ff\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<defs>\n<g id=\"vec-swarm-i-agent\" stroke-width=\"1.55\">\n        <rect x=\"1.5\" y=\"3.8\" width=\"9\" height=\"6.9\" rx=\"2\"/>\n        <path d=\"M6 1.4v2M4.35 7.1v.35M7.65 7.1v.35\"/>\n    </g>\n</defs>\n        <use href=\"#vec-swarm-i-agent\"/>\n<use href=\"#vec-swarm-i-agent\" x=\"12\"/>\n        <use href=\"#vec-swarm-i-agent\" y=\"12\"/>\n<use href=\"#vec-swarm-i-agent\" x=\"12\" y=\"12\"/>\n    </g>\n</symbol>\n<symbol id=\"vec-add\" viewBox=\"0 0 24 24\">\n<g fill=\"none\" stroke=\"#f5f5ff\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12 4v16M4 12h16\"/>\n</g>\n</symbol>\n<symbol id=\"vec-chevron\" viewBox=\"0 0 24 24\">\n<g fill=\"none\" stroke=\"#f5f5ff\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m5 9 7 7 7-7\"/>\n</g>\n</symbol>\n<symbol id=\"vec-connect-idd\" viewBox=\"0 0 24 24\">\n<g fill=\"none\" stroke=\"#f5f5ff\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect x=\"2\" y=\"4\" width=\"20\" height=\"13\" rx=\"2\"/>\n<path d=\"M12 17v3m-4 0h8\"/>\n</g>\n</symbol>\n<symbol id=\"vec-ssh\" viewBox=\"0 0 24 24\">\n<g fill=\"none\" stroke=\"#f5f5ff\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m4 5 7 7-7 7m9 0h7\"/>\n</g>\n</symbol>\n<symbol id=\"vec-shutdown\" viewBox=\"0 0 24 24\">\n<g fill=\"none\" stroke=\"#f5f5ff\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12 3.5v8M7 6.25a8 8 0 1 0 10 0\"/>\n</g>\n</symbol>\n<symbol id=\"vec-stop\" viewBox=\"0 0 24 24\">\n<g fill=\"none\" stroke=\"#f5f5ff\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/>\n</g>\n</symbol>\n<symbol id=\"vec-edit\" viewBox=\"0 0 24 24\">\n<g fill=\"none\" stroke=\"#f5f5ff\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m4 15 12-12a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 2L9 19l-6 2zM14 5l5 5\"/>\n</g>\n</symbol>\n<symbol id=\"vec-delete\" viewBox=\"0 0 24 24\">\n<g fill=\"none\" stroke=\"#f5f5ff\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M3 6h18M9 6V3h6v3M5.5 6l1 13q0 2 2 2h7q2 0 2-2l1-13M10 10v7m4-7v7\"/>\n</g>\n</symbol>\n<symbol id=\"vec-windows11\" viewBox=\"0 0 32 32\">\n<g fill=\"#5caefa\">\n<path d=\"M1 1h14v14H1zM17 1h14v14H17zM1 17h14v14H1zM17 17h14v14H17z\"/>\n</g>\n</symbol>\n<symbol id=\"vecglyphSave\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\"/>\n<path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\"/>\n<path d=\"M7 3v4a1 1 0 0 0 1 1h7\"/>\n</symbol>\n<symbol id=\"vecglyphUndo2\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M9 14 4 9l5-5\"/>\n<path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/>\n</symbol>\n<symbol id=\"vecglyphRedo2\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m15 14 5-5-5-5\"/>\n<path d=\"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13\"/>\n</symbol>\n<symbol id=\"vecglyphChevronDown\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m6 9 6 6 6-6\"/>\n</symbol>\n<symbol id=\"vecglyphSearch\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m21 21-4.34-4.34\"/>\n<circle cx=\"11\" cy=\"11\" r=\"8\"/>\n</symbol>\n<symbol id=\"vecglyphMinus\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M5 12h14\"/>\n</symbol>\n<symbol id=\"vecglyphSquare\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>\n</symbol>\n<symbol id=\"vecglyphX\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M18 6 6 18\"/>\n<path d=\"m6 6 12 12\"/>\n</symbol>\n<symbol id=\"vecglyphMessageSquare\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\"/>\n</symbol>\n<symbol id=\"vecglyphShare\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12 2v13\"/>\n<path d=\"m16 6-4-4-4 4\"/>\n<path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\"/>\n</symbol>\n<symbol id=\"vecglyphClipboardPaste\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M11 14h10\"/>\n<path d=\"M16 4h2a2 2 0 0 1 2 2v1.344\"/>\n<path d=\"m17 18 4-4-4-4\"/>\n<path d=\"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113\"/>\n<rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\"/>\n</symbol>\n<symbol id=\"vecglyphScissors\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"6\" cy=\"6\" r=\"3\"/>\n<path d=\"M8.12 8.12 12 12\"/>\n<path d=\"M20 4 8.12 15.88\"/>\n<circle cx=\"6\" cy=\"18\" r=\"3\"/>\n<path d=\"M14.8 14.8 20 20\"/>\n</symbol>\n<symbol id=\"vecglyphCopy\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/>\n<path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>\n</symbol>\n<symbol id=\"vecglyphPaintbrush\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m14.622 17.897-10.68-2.913\"/>\n<path d=\"M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z\"/>\n<path d=\"M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15\"/>\n</symbol>\n<symbol id=\"vecglyphBold\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8\"/>\n</symbol>\n<symbol id=\"vecglyphItalic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<line x1=\"19\" x2=\"10\" y1=\"4\" y2=\"4\"/>\n<line x1=\"14\" x2=\"5\" y1=\"20\" y2=\"20\"/>\n<line x1=\"15\" x2=\"9\" y1=\"4\" y2=\"20\"/>\n</symbol>\n<symbol id=\"vecglyphUnderline\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M6 4v6a6 6 0 0 0 12 0V4\"/>\n<line x1=\"4\" x2=\"20\" y1=\"20\" y2=\"20\"/>\n</symbol>\n<symbol id=\"vecglyphGrid2X2\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12 3v18\"/>\n<path d=\"M3 12h18\"/>\n<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>\n</symbol>\n<symbol id=\"vecglyphPaintBucket\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M11 7 6 2\"/>\n<path d=\"M18.992 12H2.041\"/>\n<path d=\"M21.145 18.38A3.34 3.34 0 0 1 20 16.5a3.3 3.3 0 0 1-1.145 1.88c-.575.46-.855 1.02-.855 1.595A2 2 0 0 0 20 22a2 2 0 0 0 2-2.025c0-.58-.285-1.13-.855-1.595\"/>\n<path d=\"m8.5 4.5 2.148-2.148a1.205 1.205 0 0 1 1.704 0l7.296 7.296a1.205 1.205 0 0 1 0 1.704l-7.592 7.592a3.615 3.615 0 0 1-5.112 0l-3.888-3.888a3.615 3.615 0 0 1 0-5.112L5.67 7.33\"/>\n</symbol>\n<symbol id=\"vecglyphBaseline\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M4 20h16\"/>\n<path d=\"m6 16 6-12 6 12\"/>\n<path d=\"M8 12h8\"/>\n</symbol>\n<symbol id=\"vecglyphAlignStartHorizontal\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect width=\"6\" height=\"16\" x=\"4\" y=\"6\" rx=\"2\"/>\n<rect width=\"6\" height=\"9\" x=\"14\" y=\"6\" rx=\"2\"/>\n<path d=\"M22 2H2\"/>\n</symbol>\n<symbol id=\"vecglyphAlignCenterHorizontal\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M2 12h20\"/>\n<path d=\"M10 16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4\"/>\n<path d=\"M10 8V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4\"/>\n<path d=\"M20 16v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1\"/>\n<path d=\"M14 8V7c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2v1\"/>\n</symbol>\n<symbol id=\"vecglyphAlignEndHorizontal\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect width=\"6\" height=\"16\" x=\"4\" y=\"2\" rx=\"2\"/>\n<rect width=\"6\" height=\"9\" x=\"14\" y=\"9\" rx=\"2\"/>\n<path d=\"M22 22H2\"/>\n</symbol>\n<symbol id=\"vecglyphRotateCw\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\"/>\n<path d=\"M21 3v5h-5\"/>\n</symbol>\n<symbol id=\"vecglyphWrapText\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m16 16-3 3 3 3\"/>\n<path d=\"M3 12h14.5a1 1 0 0 1 0 7H13\"/>\n<path d=\"M3 19h6\"/>\n<path d=\"M3 5h18\"/>\n</symbol>\n<symbol id=\"vecglyphAlignLeft\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M21 5H3\"/>\n<path d=\"M15 12H3\"/>\n<path d=\"M17 19H3\"/>\n</symbol>\n<symbol id=\"vecglyphAlignCenter\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M21 5H3\"/>\n<path d=\"M17 12H7\"/>\n<path d=\"M19 19H5\"/>\n</symbol>\n<symbol id=\"vecglyphAlignRight\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M21 5H3\"/>\n<path d=\"M21 12H9\"/>\n<path d=\"M21 19H7\"/>\n</symbol>\n<symbol id=\"vecglyphIndentDecrease\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M21 5H11\"/>\n<path d=\"M21 12H11\"/>\n<path d=\"M21 19H11\"/>\n<path d=\"m7 8-4 4 4 4\"/>\n</symbol>\n<symbol id=\"vecglyphIndentIncrease\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M21 5H11\"/>\n<path d=\"M21 12H11\"/>\n<path d=\"M21 19H11\"/>\n<path d=\"m3 8 4 4-4 4\"/>\n</symbol>\n<symbol id=\"vecglyphTableCellsMerge\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12 21v-6\"/>\n<path d=\"M12 9V3\"/>\n<path d=\"M3 15h18\"/>\n<path d=\"M3 9h18\"/>\n<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>\n</symbol>\n<symbol id=\"vecglyphTableProperties\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M15 3v18\"/>\n<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>\n<path d=\"M21 9H3\"/>\n<path d=\"M21 15H3\"/>\n</symbol>\n<symbol id=\"vecglyphTable2\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18\"/>\n</symbol>\n<symbol id=\"vecglyphTableCellsSplit\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12 15V9\"/>\n<path d=\"M3 15h18\"/>\n<path d=\"M3 9h18\"/>\n<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>\n</symbol>\n<symbol id=\"vecglyphSigma\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2\"/>\n</symbol>\n<symbol id=\"vecglyphBlocks\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2\"/>\n<rect x=\"14\" y=\"2\" width=\"8\" height=\"8\" rx=\"1\"/>\n</symbol>\n<symbol id=\"vecglyphCheck\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M20 6 9 17l-5-5\"/>\n</symbol>\n<symbol id=\"vecglyphChevronUp\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m18 15-6-6-6 6\"/>\n</symbol>\n<symbol id=\"vecglyphChevronLeft\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m15 18-6-6 6-6\"/>\n</symbol>\n<symbol id=\"vecglyphChevronRight\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m9 18 6-6-6-6\"/>\n</symbol>\n<symbol id=\"vecglyphPlus\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M5 12h14\"/>\n<path d=\"M12 5v14\"/>\n</symbol>\n<symbol id=\"vecglyphAccessibility\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"16\" cy=\"4\" r=\"1\"/>\n<path d=\"m18 19 1-7-6 1\"/>\n<path d=\"m5 8 3-3 5.5 3-2.36 3.5\"/>\n<path d=\"M4.24 14.5a5 5 0 0 0 6.88 6\"/>\n<path d=\"M13.76 17.5a5 5 0 0 0-6.88-6\"/>\n</symbol>\n<symbol id=\"vecglyphGrid3X3\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>\n<path d=\"M3 9h18\"/>\n<path d=\"M3 15h18\"/>\n<path d=\"M9 3v18\"/>\n<path d=\"M15 3v18\"/>\n</symbol>\n<symbol id=\"vecglyphFile\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/>\n<path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/>\n</symbol>\n<symbol id=\"vecglyphPanelTop\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>\n<path d=\"M3 9h18\"/>\n</symbol>\n<linearGradient id=\"vecpaint0\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"0\" x2=\"1232\" y2=\"0\">\n<stop offset=\"0\" stop-color=\"#e3f0f5\"/>\n<stop offset=\"0.5\" stop-color=\"#e6f0fb\"/>\n<stop offset=\"1\" stop-color=\"#d7ecf1\"/>\n</linearGradient>\n<linearGradient id=\"vecpaint1\" gradientUnits=\"userSpaceOnUse\" x1=\"18\" y1=\"4\" x2=\"30\" y2=\"18\">\n<stop offset=\"0\" stop-color=\"#9294ff\"/>\n<stop offset=\"1\" stop-color=\"#696ad7\"/>\n</linearGradient>\n<linearGradient id=\"vecpaint2\" gradientUnits=\"userSpaceOnUse\" x1=\"13\" y1=\"21\" x2=\"15\" y2=\"35\">\n<stop offset=\"0\" stop-color=\"#a0a3ff\"/>\n<stop offset=\"1\" stop-color=\"#6568d8\"/>\n</linearGradient>\n<linearGradient id=\"vecpaint3\" gradientUnits=\"userSpaceOnUse\" x1=\"3\" y1=\"13\" x2=\"24\" y2=\"34\">\n<stop offset=\"0\" stop-color=\"#656be2\"/>\n<stop offset=\"1\" stop-color=\"#37328a\"/>\n</linearGradient>\n<symbol id=\"vecglyphEllipsis\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"12\" cy=\"12\" r=\"1\"/>\n<circle cx=\"19\" cy=\"12\" r=\"1\"/>\n<circle cx=\"5\" cy=\"12\" r=\"1\"/>\n</symbol>\n<linearGradient id=\"vecpaint4\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"50\" x2=\"0\" y2=\"646\">\n<stop offset=\"0\" stop-color=\"#dfecf4\"/>\n<stop offset=\"1\" stop-color=\"#e0f1f2\"/>\n</linearGradient>\n<symbol id=\"vecglyphBell\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/>\n<path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>\n</symbol>\n<symbol id=\"vecglyphMessageCircleMore\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>\n<path d=\"M8 12h.01\"/>\n<path d=\"M12 12h.01\"/>\n<path d=\"M16 12h.01\"/>\n</symbol>\n<symbol id=\"vecglyphCalendarDays\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M8 2v4\"/>\n<path d=\"M16 2v4\"/>\n<rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/>\n<path d=\"M3 10h18\"/>\n<path d=\"M8 14h.01\"/>\n<path d=\"M12 14h.01\"/>\n<path d=\"M16 14h.01\"/>\n<path d=\"M8 18h.01\"/>\n<path d=\"M12 18h.01\"/>\n<path d=\"M16 18h.01\"/>\n</symbol>\n<symbol id=\"vecglyphPhone\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"/>\n</symbol>\n<symbol id=\"vecglyphCloud\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"/>\n</symbol>\n<symbol id=\"vecglyphLayoutGrid\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/>\n<rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/>\n<rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/>\n<rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>\n</symbol>\n<symbol id=\"vecglyphSquarePen\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\"/>\n<path d=\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\"/>\n</symbol>\n<symbol id=\"vecglyphVideo\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\"/>\n<rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\"/>\n</symbol>\n<symbol id=\"vecglyphUsers\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/>\n<path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/>\n<path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/>\n<circle cx=\"9\" cy=\"7\" r=\"4\"/>\n</symbol>\n<symbol id=\"vecglyphAppWindow\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>\n<path d=\"M10 4v4\"/>\n<path d=\"M2 8h20\"/>\n<path d=\"M6 4v4\"/>\n</symbol>\n<symbol id=\"vecglyphType\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12 4v16\"/>\n<path d=\"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2\"/>\n<path d=\"M9 20h6\"/>\n</symbol>\n<symbol id=\"vecglyphSmile\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"12\" cy=\"12\" r=\"10\"/>\n<path d=\"M8 14s1.5 2 4 2 4-2 4-2\"/>\n<line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\"/>\n<line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\"/>\n</symbol>\n<symbol id=\"vecglyphPaperclip\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551\"/>\n</symbol>\n<symbol id=\"vecglyphSend\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"/>\n<path d=\"m21.854 2.147-10.94 10.939\"/>\n</symbol>\n<linearGradient id=\"vecpaint5\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"0\" x2=\"1232\" y2=\"30\">\n<stop offset=\"0\" stop-color=\"#e7edf6\"/>\n<stop offset=\"1\" stop-color=\"#f2f4f7\"/>\n</linearGradient>\n<linearGradient id=\"vecpaint6\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"12\" x2=\"21\" y2=\"37\">\n<stop offset=\"0\" stop-color=\"#017bd7\"/>\n<stop offset=\"1\" stop-color=\"#013979\"/>\n</linearGradient>\n<symbol id=\"vecglyphCalendarCheck\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M8 2v4\"/>\n<path d=\"M16 2v4\"/>\n<rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/>\n<path d=\"M3 10h18\"/>\n<path d=\"m9 16 2 2 4-4\"/>\n</symbol>\n<symbol id=\"vecglyphSettings\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/>\n<circle cx=\"12\" cy=\"12\" r=\"3\"/>\n</symbol>\n<symbol id=\"vecglyphMail\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/>\n<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>\n</symbol>\n<symbol id=\"vecglyphContact\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M16 2v2\"/>\n<path d=\"M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2\"/>\n<path d=\"M8 2v2\"/>\n<circle cx=\"12\" cy=\"11\" r=\"3\"/>\n<rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/>\n</symbol>\n<symbol id=\"vecglyphUsersRound\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M18 21a8 8 0 0 0-16 0\"/>\n<circle cx=\"10\" cy=\"8\" r=\"5\"/>\n<path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\"/>\n</symbol>\n<symbol id=\"vecglyphMenu\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M4 5h16\"/>\n<path d=\"M4 12h16\"/>\n<path d=\"M4 19h16\"/>\n</symbol>\n<symbol id=\"vecglyphTrash2\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M10 11v6\"/>\n<path d=\"M14 11v6\"/>\n<path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/>\n<path d=\"M3 6h18\"/>\n<path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>\n</symbol>\n<symbol id=\"vecglyphArchive\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\"/>\n<path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\"/>\n<path d=\"M10 12h4\"/>\n</symbol>\n<symbol id=\"vecglyphFolderInput\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1\"/>\n<path d=\"M2 13h10\"/>\n<path d=\"m9 16 3-3-3-3\"/>\n</symbol>\n<symbol id=\"vecglyphReply\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M20 18v-2a4 4 0 0 0-4-4H4\"/>\n<path d=\"m9 17-5-5 5-5\"/>\n</symbol>\n<symbol id=\"vecglyphReplyAll\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m12 17-5-5 5-5\"/>\n<path d=\"M22 18v-2a4 4 0 0 0-4-4H7\"/>\n<path d=\"m7 17-5-5 5-5\"/>\n</symbol>\n<symbol id=\"vecglyphForward\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m15 17 5-5-5-5\"/>\n<path d=\"M4 18v-2a4 4 0 0 1 4-4h12\"/>\n</symbol>\n<symbol id=\"vecglyphWand\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M15 4V2\"/>\n<path d=\"M15 16v-2\"/>\n<path d=\"M8 9h2\"/>\n<path d=\"M20 9h2\"/>\n<path d=\"M17.8 11.8 19 13\"/>\n<path d=\"M15 9h.01\"/>\n<path d=\"M17.8 6.2 19 5\"/>\n<path d=\"m3 21 9-9\"/>\n<path d=\"M12.2 6.2 11 5\"/>\n</symbol>\n<symbol id=\"vecglyphFlag\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\"/>\n</symbol>\n<symbol id=\"vecglyphClock\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"12\" cy=\"12\" r=\"10\"/>\n<path d=\"M12 6v6l4 2\"/>\n</symbol>\n<symbol id=\"vecglyphInbox\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\"/>\n<path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/>\n</symbol>\n<symbol id=\"vecglyphFolder\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\"/>\n</symbol>\n<symbol id=\"vecglyphFilePenLine\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z\"/>\n<path d=\"M14.487 7.858A1 1 0 0 1 14 7V2\"/>\n<path d=\"M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516\"/>\n<path d=\"M8 18h1\"/>\n</symbol>\n<symbol id=\"vecglyphListFilter\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M2 5h20\"/>\n<path d=\"M6 12h12\"/>\n<path d=\"M9 19h6\"/>\n</symbol>\n<symbol id=\"vecglyphArrowDownWideNarrow\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m3 16 4 4 4-4\"/>\n<path d=\"M7 20V4\"/>\n<path d=\"M11 4h10\"/>\n<path d=\"M11 8h7\"/>\n<path d=\"M11 12h4\"/>\n</symbol>\n<symbol id=\"vecglyphFileSpreadsheet\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/>\n<path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/>\n<path d=\"M8 13h2\"/>\n<path d=\"M14 13h2\"/>\n<path d=\"M8 17h2\"/>\n<path d=\"M14 17h2\"/>\n</symbol>\n<symbol id=\"vecglyphFileSearch\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/>\n<path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/>\n<circle cx=\"11.5\" cy=\"14.5\" r=\"2.5\"/>\n<path d=\"M13.3 16.3 15 18\"/>\n</symbol>\n<symbol id=\"vecglyphCloudUpload\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12 13v8\"/>\n<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/>\n<path d=\"m8 17 4-4 4 4\"/>\n</symbol>\n<symbol id=\"vecglyphArrowDownToLine\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12 17V3\"/>\n<path d=\"m6 11 6 6 6-6\"/>\n<path d=\"M19 21H5\"/>\n</symbol>\n<symbol id=\"vecglyphFileText\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/>\n<path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/>\n<path d=\"M10 9H8\"/>\n<path d=\"M16 13H8\"/>\n<path d=\"M16 17H8\"/>\n</symbol>\n<symbol id=\"vecglyphFolderOpen\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\"/>\n</symbol>\n<symbol id=\"vecglyphPrinter\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/>\n<path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\"/>\n<rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\"/>\n</symbol>\n<symbol id=\"vecglyphRuler\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\"/>\n<path d=\"m14.5 12.5 2-2\"/>\n<path d=\"m11.5 9.5 2-2\"/>\n<path d=\"m8.5 6.5 2-2\"/>\n<path d=\"m17.5 15.5 2-2\"/>\n</symbol>\n<symbol id=\"vecglyphMoveDiagonal\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M11 19H5v-6\"/>\n<path d=\"M13 5h6v6\"/>\n<path d=\"M19 5 5 19\"/>\n</symbol>\n<symbol id=\"vecglyphHouse\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/>\n<path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>\n</symbol>\n<symbol id=\"vecglyphLayers\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/>\n<path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/>\n<path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>\n</symbol>\n<symbol id=\"vecglyphBox\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\"/>\n<path d=\"m3.3 7 8.7 5 8.7-5\"/>\n<path d=\"M12 22V12\"/>\n</symbol>\n<symbol id=\"vecglyphBinoculars\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M10 10h4\"/>\n<path d=\"M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3\"/>\n<path d=\"M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z\"/>\n<path d=\"M 22 16 L 2 16\"/>\n<path d=\"M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z\"/>\n<path d=\"M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3\"/>\n</symbol>\n<symbol id=\"vecglyphUserRound\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"12\" cy=\"8\" r=\"5\"/>\n<path d=\"M20 21a8 8 0 0 0-16 0\"/>\n</symbol>\n<symbol id=\"vecglyphShoppingCart\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"8\" cy=\"21\" r=\"1\"/>\n<circle cx=\"19\" cy=\"21\" r=\"1\"/>\n<path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"/>\n</symbol>\n<symbol id=\"vecglyphCircleHelp\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"12\" cy=\"12\" r=\"10\"/>\n<path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/>\n<path d=\"M12 17h.01\"/>\n</symbol>\n<symbol id=\"vecglyphPanelsTopLeft\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>\n<path d=\"M3 9h18\"/>\n<path d=\"M9 21V9\"/>\n</symbol>\n<symbol id=\"vecglyphColumns3\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>\n<path d=\"M9 3v18\"/>\n<path d=\"M15 3v18\"/>\n</symbol>\n<symbol id=\"vecglyphFence\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z\"/>\n<path d=\"M6 8h4\"/>\n<path d=\"M6 18h4\"/>\n<path d=\"m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z\"/>\n<path d=\"M14 8h4\"/>\n<path d=\"M14 18h4\"/>\n<path d=\"m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z\"/>\n</symbol>\n<symbol id=\"vecglyphTriangleRight\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M22 18a2 2 0 0 1-2 2H3c-1.1 0-1.3-.6-.4-1.3L20.4 4.3c.9-.7 1.6-.4 1.6.7Z\"/>\n</symbol>\n<symbol id=\"vecglyphChartNoAxesColumnIncreasing\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M5 21v-6\"/>\n<path d=\"M12 21V9\"/>\n<path d=\"M19 21V3\"/>\n</symbol>\n<symbol id=\"vecglyphSpline\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"19\" cy=\"5\" r=\"2\"/>\n<circle cx=\"5\" cy=\"19\" r=\"2\"/>\n<path d=\"M5 17A12 12 0 0 1 17 5\"/>\n</symbol>\n<symbol id=\"vecglyphGroup\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M3 7V5c0-1.1.9-2 2-2h2\"/>\n<path d=\"M17 3h2c1.1 0 2 .9 2 2v2\"/>\n<path d=\"M21 17v2c0 1.1-.9 2-2 2h-2\"/>\n<path d=\"M7 21H5c-1.1 0-2-.9-2-2v-2\"/>\n<rect width=\"7\" height=\"5\" x=\"7\" y=\"7\" rx=\"1\"/>\n<rect width=\"7\" height=\"5\" x=\"10\" y=\"12\" rx=\"1\"/>\n</symbol>\n<symbol id=\"vecglyphSplit\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M16 3h5v5\"/>\n<path d=\"M8 3H3v5\"/>\n<path d=\"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3\"/>\n<path d=\"m15 9 6-6\"/>\n</symbol>\n<symbol id=\"vecglyphTag\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/>\n<circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>\n</symbol>\n<symbol id=\"vecglyphSquareDashed\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M5 3a2 2 0 0 0-2 2\"/>\n<path d=\"M19 3a2 2 0 0 1 2 2\"/>\n<path d=\"M21 19a2 2 0 0 1-2 2\"/>\n<path d=\"M5 21a2 2 0 0 1-2-2\"/>\n<path d=\"M9 3h1\"/>\n<path d=\"M9 21h1\"/>\n<path d=\"M14 3h1\"/>\n<path d=\"M14 21h1\"/>\n<path d=\"M3 9v1\"/>\n<path d=\"M21 9v1\"/>\n<path d=\"M3 14v1\"/>\n<path d=\"M21 14v1\"/>\n</symbol>\n<symbol id=\"vecglyphPenLine\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M13 21h8\"/>\n<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/>\n</symbol>\n<symbol id=\"vecglyphPickaxe\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999\"/>\n<path d=\"M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024\"/>\n<path d=\"M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069\"/>\n<path d=\"M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z\"/>\n</symbol>\n<symbol id=\"vecglyphPanelLeft\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>\n<path d=\"M9 3v18\"/>\n</symbol>\n<symbol id=\"vecglyphMoveVertical\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12 2v20\"/>\n<path d=\"m8 18 4 4 4-4\"/>\n<path d=\"m8 6 4-4 4 4\"/>\n</symbol>\n<symbol id=\"vecglyphDoorOpen\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M11 20H2\"/>\n<path d=\"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z\"/>\n<path d=\"M11 4H8a2 2 0 0 0-2 2v14\"/>\n<path d=\"M14 12h.01\"/>\n<path d=\"M22 20h-3\"/>\n</symbol>\n<symbol id=\"vecglyphAlignVerticalJustifyCenter\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect width=\"14\" height=\"6\" x=\"5\" y=\"16\" rx=\"2\"/>\n<rect width=\"10\" height=\"6\" x=\"7\" y=\"2\" rx=\"2\"/>\n<path d=\"M2 12h20\"/>\n</symbol>\n<symbol id=\"vecglyphDraftingCompass\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"m12.99 6.74 1.93 3.44\"/>\n<path d=\"M19.136 12a10 10 0 0 1-14.271 0\"/>\n<path d=\"m21 21-2.16-3.84\"/>\n<path d=\"m3 21 8.02-14.26\"/>\n<circle cx=\"12\" cy=\"5\" r=\"2\"/>\n</symbol>\n<symbol id=\"vecglyphTable\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12 3v18\"/>\n<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>\n<path d=\"M3 9h18\"/>\n<path d=\"M3 15h18\"/>\n</symbol>\n<symbol id=\"vecglyphBookOpen\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M12 7v14\"/>\n<path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>\n</symbol>\n<symbol id=\"vecglyphLink\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\"/>\n<path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\"/>\n</symbol>\n<symbol id=\"vecglyphHand\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2\"/>\n<path d=\"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2\"/>\n<path d=\"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8\"/>\n<path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\"/>\n</symbol>\n<symbol id=\"vecglyphZoomIn\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"11\" cy=\"11\" r=\"8\"/>\n<line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/>\n<line x1=\"11\" x2=\"11\" y1=\"8\" y2=\"14\"/>\n<line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>\n</symbol>\n<symbol id=\"vecglyphOrbit\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M20.341 6.484A10 10 0 0 1 10.266 21.85\"/>\n<path d=\"M3.659 17.516A10 10 0 0 1 13.74 2.152\"/>\n<circle cx=\"12\" cy=\"12\" r=\"3\"/>\n<circle cx=\"19\" cy=\"5\" r=\"2\"/>\n<circle cx=\"5\" cy=\"19\" r=\"2\"/>\n</symbol>\n<symbol id=\"vecglyphSun\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<circle cx=\"12\" cy=\"12\" r=\"4\"/>\n<path d=\"M12 2v2\"/>\n<path d=\"M12 20v2\"/>\n<path d=\"m4.93 4.93 1.41 1.41\"/>\n<path d=\"m17.66 17.66 1.41 1.41\"/>\n<path d=\"M2 12h2\"/>\n<path d=\"M20 12h2\"/>\n<path d=\"m6.34 17.66-1.41 1.41\"/>\n<path d=\"m19.07 4.93-1.41 1.41\"/>\n</symbol>\n<symbol id=\"vecglyphMaximize\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M8 3H5a2 2 0 0 0-2 2v3\"/>\n<path d=\"M21 8V5a2 2 0 0 0-2-2h-3\"/>\n<path d=\"M3 16v3a2 2 0 0 0 2 2h3\"/>\n<path d=\"M16 21h3a2 2 0 0 0 2-2v-3\"/>\n</symbol>\n<symbol id=\"vecglyphEye\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/>\n<circle cx=\"12\" cy=\"12\" r=\"3\"/>\n</symbol>\n<symbol id=\"vecglyphLock\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/>\n<path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>\n</symbol>\n<linearGradient id=\"vecpaint7\" gradientUnits=\"userSpaceOnUse\" x1=\"18\" y1=\"4\" x2=\"30\" y2=\"18\">\n<stop offset=\"0\" stop-color=\"#9294ff\"/>\n<stop offset=\"1\" stop-color=\"#696ad7\"/>\n</linearGradient>\n<linearGradient id=\"vecpaint8\" gradientUnits=\"userSpaceOnUse\" x1=\"13\" y1=\"21\" x2=\"15\" y2=\"35\">\n<stop offset=\"0\" stop-color=\"#a0a3ff\"/>\n<stop offset=\"1\" stop-color=\"#6568d8\"/>\n</linearGradient>\n<linearGradient id=\"vecpaint9\" gradientUnits=\"userSpaceOnUse\" x1=\"3\" y1=\"13\" x2=\"24\" y2=\"34\">\n<stop offset=\"0\" stop-color=\"#656be2\"/>\n<stop offset=\"1\" stop-color=\"#37328a\"/>\n</linearGradient>\n<linearGradient id=\"vecpaint10\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"12\" x2=\"21\" y2=\"37\">\n<stop offset=\"0\" stop-color=\"#017bd7\"/>\n<stop offset=\"1\" stop-color=\"#013979\"/>\n</linearGradient>\n</defs>\n</svg>\n")
document.querySelector('.glass.linux .os-art').innerHTML=ubuntuPreview()
const winDate=document.querySelector('.glass.win .tray span:last-child')
winDate.lastChild.nodeValue=tr('11/5/2026')

// Editable SVG layers
// The screen and all app windows are created only once, before playback starts.
const svgLayers = {
  manager: `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 720 168" font-family="Inter,Arial,sans-serif">
<rect x="0" y="0" width="720" height="168" fill="#505157" rx="13"/>
<rect x="1" y="1" width="718" height="166" fill="#151619" rx="12"/>
<rect x="1" y="1" width="718" height="32" fill="#2a292b" rx="0"/>
<circle cx="19" cy="17" r="6" fill="#ff5f57"/>
<circle cx="39" cy="17" r="6" fill="#febc2e"/>
<circle cx="59" cy="17" r="6" fill="#28c840"/>
<text x="360" y="21.104" xml:space="preserve" fill="#efefef" font-size="12" font-weight="700" text-anchor="middle">App Sandbox</text>
<rect x="1" y="34" width="718" height="48" fill="#1c1d20" rx="0"/>
<rect x="14" y="43" width="157" height="29" fill="#30333a" rx="6"/>
<use href="#vec-swarm" x="25" y="49" width="17" height="17"/>
<text x="48" y="62.104" xml:space="preserve" fill="#fff" font-size="12" font-weight="700" text-anchor="start">Swarm Manager</text>
<use href="#vec-chevron" x="147" y="51" width="13" height="13"/>
<circle cx="198" cy="57" r="3.5" fill="#60d7ac"/>
<text x="209" y="62.104" xml:space="preserve" fill="#adb3bd" font-size="12" font-weight="400" text-anchor="start">MCP online  127.0.0.1:51152</text>
<use href="#vec-chevron" x="385" y="51" width="13" height="13"/>
<use href="#vec-log" x="478" y="49" width="17" height="17"/>
<text x="500" y="62.104" xml:space="preserve" fill="#b2b6c0" font-size="12" font-weight="700" text-anchor="start">Show Log</text>
<rect x="580" y="43" width="126" height="29" fill="#306dd9" rx="6"/>
<use href="#vec-add" x="590" y="49" width="17" height="17"/>
<text x="615" y="62.104" xml:space="preserve" fill="#fff" font-size="12" font-weight="700" text-anchor="start">New Sandbox</text>
<text x="45" y="101.762" xml:space="preserve" fill="#a4a9b3" font-size="11" font-weight="700" text-anchor="start">Name</text>
<text x="309" y="101.762" xml:space="preserve" fill="#a4a9b3" font-size="11" font-weight="700" text-anchor="start">Status</text>
<rect x="14" y="109" width="692" height="1" fill="#2a2a2c" rx="0"/>
<use href="#vec-windows11" x="22" y="119" width="16" height="16"/>
<text x="45" y="131.446" xml:space="preserve" fill="#f7f8fa" font-size="13" font-weight="700" text-anchor="start">Work</text>
<circle cx="312" cy="127" r="3.5" fill="#61d7a7"/>
<text x="321" y="130.762" xml:space="preserve" fill="#61d7a7" font-size="11" font-weight="400" text-anchor="start">Running</text>
<text x="372" y="130.762" xml:space="preserve" fill="#a3a9b5" font-size="11" font-weight="400" text-anchor="start">v0.1.19</text>
<g data-part="open" >
<rect x="499" y="114" width="65" height="25" fill="#232427" rx="6"/>
<use href="#vec-connect-idd" x="505" y="120" width="15" height="15"/>
<text x="525" y="131.104" xml:space="preserve" fill="#f5f5fb" font-size="12" font-weight="700" text-anchor="start">Open</text>
</g>
<g opacity="0.8">
<use href="#vec-ssh" x="572" y="120" width="15" height="15"/>
</g>
<g opacity="0.8">
<use href="#vec-shutdown" x="599" y="120" width="15" height="15"/>
</g>
<g opacity="0.8">
<use href="#vec-stop" x="626" y="120" width="15" height="15"/>
</g>
<g opacity="0.23">
<use href="#vec-edit" x="653" y="120" width="15" height="15"/>
</g>
<g opacity="0.8">
<use href="#vec-delete" x="680" y="120" width="15" height="15"/>
</g>
<rect x="14" y="143" width="692" height="1" fill="#2a2a2c" rx="0"/>
</svg>`,
  teams: `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 1232 646" font-family="Inter,Arial,sans-serif">
<rect x="0" y="0" width="1232" height="646" fill="white" rx="0"/>
<rect x="0" y="0" width="1232" height="50" fill="url(#vecpaint0)" rx="0"/>
<g transform="translate(17 11) scale(0.5833333333333334)">
<circle cx="39" cy="12" r="6" fill="#5554ba"/>
<rect x="30" y="21" width="17" height="16" fill="#5054b1" rx="3"/>
<circle cx="39" cy="33" r="8" fill="#5054b1"/>
<circle cx="25" cy="10" r="8" fill="url(#vecpaint1)"/>
<circle cx="25" cy="32" r="12" fill="#6568d8"/>
<rect x="13" y="21" width="24" height="14" fill="url(#vecpaint2)" rx="4"/>
<rect x="1" y="13" width="24" height="24" fill="url(#vecpaint3)" rx="3"/>
<text x="13" y="31.156" xml:space="preserve" fill="white" font-size="18" font-weight="700" text-anchor="middle">T</text>
</g>
<use href="#vecglyphChevronLeft" stroke="#35363b" x="352" y="16" width="18" height="18"/>
<use href="#vecglyphChevronRight" stroke="#889097" x="388" y="16" width="18" height="18"/>
<rect x="429" y="8" width="395" height="34" fill="#00000017" rx="6"/>
<rect x="430" y="9" width="393" height="32" fill="#ffffff" rx="5"/>
<use href="#vecglyphSearch" stroke="#35363b" x="441.5" y="16.5" width="17" height="17"/>
<text x="471" y="30.13" xml:space="preserve" fill="#606169" font-size="15" font-weight="400" text-anchor="start">Search</text>
<use href="#vecglyphEllipsis" stroke="#35363b" x="998" y="15" width="20" height="20"/>
<circle cx="1060" cy="24" r="16" fill="#d9eaff"/>
<text x="1060" y="28.487" xml:space="preserve" fill="#17528b" font-size="13.12" font-weight="700" text-anchor="middle">AL</text>
<circle cx="1071.52" cy="35.519999999999996" r="5.76" fill="white"/>
<circle cx="1071.52" cy="35.519999999999996" r="4.64" fill="#169358"/>
<use href="#vecglyphCheck" stroke="#fff" x="1068" y="31.999999999999996" width="7.04" height="7.04"/>
<use href="#vecglyphMinus" stroke="#35363b" x="1113" y="17" width="16" height="16"/>
<rect x="1161" y="20" width="11" height="11" fill="none" stroke="#333"/>
<use href="#vecglyphX" stroke="#35363b" x="1202.5" y="16.5" width="17" height="17"/>
<rect x="0" y="50" width="68" height="596" fill="url(#vecpaint4)" rx="0"/>
<rect x="68" y="50" width="294" height="596" fill="#f1f4f9" rx="0"/>
<use href="#vecglyphBell" stroke="#51535b" x="22" y="67" width="24" height="24"/>
<text x="34" y="105.9672" xml:space="preserve" fill="#51535b" font-size="11.6" font-weight="400" text-anchor="middle">Activity</text>
<rect x="0" y="121" width="68" height="61" fill="#ffffff91" rx="0"/>
<rect x="3" y="125" width="3" height="53" fill="#5557ae" rx="2"/>
<use href="#vecglyphMessageCircleMore" stroke="#5557ae" x="22" y="133" width="24" height="24"/>
<text x="34" y="171.9672" xml:space="preserve" fill="#5557ae" font-size="11.6" font-weight="700" text-anchor="middle">Chat</text>
<use href="#vecglyphCalendarDays" stroke="#51535b" x="22" y="199" width="24" height="24"/>
<text x="34" y="237.9672" xml:space="preserve" fill="#51535b" font-size="11.6" font-weight="400" text-anchor="middle">Calendar</text>
<use href="#vecglyphPhone" stroke="#51535b" x="22" y="265" width="24" height="24"/>
<text x="34" y="303.9672" xml:space="preserve" fill="#51535b" font-size="11.6" font-weight="400" text-anchor="middle">Calls</text>
<use href="#vecglyphCloud" stroke="#51535b" x="22" y="331" width="24" height="24"/>
<text x="34" y="369.9672" xml:space="preserve" fill="#51535b" font-size="11.6" font-weight="400" text-anchor="middle">OneDrive</text>
<use href="#vecglyphEllipsis" stroke="#51535b" x="22" y="397" width="24" height="24"/>
<use href="#vecglyphLayoutGrid" stroke="#51535b" x="22" y="463" width="24" height="24"/>
<text x="34" y="501.9672" xml:space="preserve" fill="#51535b" font-size="11.6" font-weight="400" text-anchor="middle">Apps</text>
<text x="89" y="91.866" xml:space="preserve" fill="#252528" font-size="23" font-weight="700" text-anchor="start">Chat</text>
<use href="#vecglyphEllipsis" stroke="#35363b" x="227" y="74" width="20" height="20"/>
<use href="#vecglyphSearch" stroke="#35363b" x="265" y="75" width="18" height="18"/>
<use href="#vecglyphSquarePen" stroke="#35363b" x="305.5" y="74.5" width="19" height="19"/>
<use href="#vecglyphChevronDown" stroke="#35363b" x="334.5" y="76.5" width="15" height="15"/>
<rect x="87" y="122" width="74" height="29" fill="#c9cdd5" rx="16"/>
<rect x="88" y="123" width="72" height="27" fill="#fff" rx="15"/>
<text x="124" y="141.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="middle">Unread</text>
<rect x="169" y="122" width="88" height="29" fill="#c9cdd5" rx="16"/>
<rect x="170" y="123" width="86" height="27" fill="#fff" rx="15"/>
<text x="213" y="141.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="middle">Channels</text>
<rect x="265" y="122" width="65" height="29" fill="#c9cdd5" rx="16"/>
<rect x="266" y="123" width="63" height="27" fill="#fff" rx="15"/>
<text x="297.5" y="141.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="middle">Chats</text>
<text x="90" y="188.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="start">Favorites</text>
<rect x="79" y="202" width="270" height="44" fill="#ffffff" rx="6"/>
<circle cx="107" cy="224" r="15" fill="#534dc3"/>
<text x="107" y="228.2066" xml:space="preserve" fill="#ffffff" font-size="12.299999999999999" font-weight="700" text-anchor="middle">PD</text>
<text x="134" y="229.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Pulse design</text>
<circle cx="107" cy="270" r="15" fill="#f8d7e8"/>
<text x="107" y="274.2066" xml:space="preserve" fill="#8a3359" font-size="12.299999999999999" font-weight="700" text-anchor="middle">MC</text>
<circle cx="117.8" cy="280.8" r="5.3999999999999995" fill="white"/>
<circle cx="117.8" cy="280.8" r="4.35" fill="#169358"/>
<use href="#vecglyphCheck" stroke="#fff" x="114.5" y="277.5" width="6.6" height="6.6"/>
<text x="134" y="275.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Maya Chen</text>
<circle cx="107" cy="357" r="15" fill="#fce4bf"/>
<text x="107" y="361.2066" xml:space="preserve" fill="#8e4c1d" font-size="12.299999999999999" font-weight="700" text-anchor="middle">BR</text>
<circle cx="117.8" cy="367.8" r="5.3999999999999995" fill="white"/>
<circle cx="117.8" cy="367.8" r="4.35" fill="#169358"/>
<use href="#vecglyphCheck" stroke="#fff" x="114.5" y="364.5" width="6.6" height="6.6"/>
<text x="134" y="362.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Ben Ross</text>
<circle cx="107" cy="403" r="15" fill="#dbd9fd"/>
<text x="107" y="407.2066" xml:space="preserve" fill="#4a429b" font-size="12.299999999999999" font-weight="700" text-anchor="middle">PS</text>
<circle cx="117.8" cy="413.8" r="5.3999999999999995" fill="white"/>
<circle cx="117.8" cy="413.8" r="4.35" fill="#c82f43"/>
<text x="134" y="408.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="700" text-anchor="start">Priya Singh</text>
<circle cx="82" cy="403" r="2.6" fill="#252528"/>
<circle cx="107" cy="449" r="15" fill="#d9ecfd"/>
<text x="107" y="453.2066" xml:space="preserve" fill="#265493" font-size="12.299999999999999" font-weight="700" text-anchor="middle">LW</text>
<circle cx="117.8" cy="459.8" r="5.3999999999999995" fill="white"/>
<circle cx="117.8" cy="459.8" r="4.35" fill="#169358"/>
<use href="#vecglyphCheck" stroke="#fff" x="114.5" y="456.5" width="6.6" height="6.6"/>
<text x="134" y="454.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Leo Wang</text>
<circle cx="107" cy="495" r="15" fill="#fae2d7"/>
<text x="107" y="499.2066" xml:space="preserve" fill="#7c4439" font-size="12.299999999999999" font-weight="700" text-anchor="middle">DH</text>
<circle cx="117.8" cy="505.8" r="5.3999999999999995" fill="white"/>
<circle cx="117.8" cy="505.8" r="4.35" fill="#169358"/>
<use href="#vecglyphCheck" stroke="#fff" x="114.5" y="502.5" width="6.6" height="6.6"/>
<text x="134" y="500.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="700" text-anchor="start">Daniel Hart</text>
<circle cx="82" cy="495" r="2.6" fill="#252528"/>
<circle cx="107" cy="541" r="15" fill="#dad4f7"/>
<text x="107" y="545.2066" xml:space="preserve" fill="#4a367e" font-size="12.299999999999999" font-weight="700" text-anchor="middle">SR</text>
<circle cx="117.8" cy="551.8" r="5.3999999999999995" fill="white"/>
<circle cx="117.8" cy="551.8" r="4.35" fill="#169358"/>
<use href="#vecglyphCheck" stroke="#fff" x="114.5" y="548.5" width="6.6" height="6.6"/>
<text x="134" y="546.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Sam Reed</text>
<circle cx="107" cy="587" r="15" fill="#caede0"/>
<text x="107" y="591.2066" xml:space="preserve" fill="#175f48" font-size="12.299999999999999" font-weight="700" text-anchor="middle">ZB</text>
<circle cx="117.8" cy="597.8" r="5.3999999999999995" fill="white"/>
<circle cx="117.8" cy="597.8" r="4.35" fill="#169358"/>
<use href="#vecglyphCheck" stroke="#fff" x="114.5" y="594.5" width="6.6" height="6.6"/>
<text x="134" y="592.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Zoe Bell</text>
<text x="90" y="321.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="start">Chats</text>
<rect x="361" y="50" width="1" height="596" fill="#e5e6e9" rx="0"/>
<rect x="362" y="114" width="870" height="1" fill="#dfdfe4" rx="0"/>
<circle cx="402" cy="82" r="19" fill="#534dc3"/>
<text x="402" y="87.3284" xml:space="preserve" fill="#ffffff" font-size="15.579999999999998" font-weight="700" text-anchor="middle">PD</text>
<text x="434" y="89.498" xml:space="preserve" fill="#252528" font-size="19" font-weight="700" text-anchor="start">Pulse design</text>
<text x="594" y="88.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="700" text-anchor="start">Chat</text>
<rect x="592" y="111" width="41" height="3" fill="#5557ae" rx="2"/>
<text x="655" y="88.13" xml:space="preserve" fill="#606169" font-size="15" font-weight="400" text-anchor="start">Shared</text>
<use href="#vecglyphPlus" stroke="#35363b" x="730.5" y="72.5" width="19" height="19"/>
<use href="#vecglyphVideo" stroke="#35363b" x="930" y="73" width="20" height="20"/>
<text x="957" y="88.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Meet now</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="1034" y="75" width="16" height="16"/>
<use href="#vecglyphUsers" stroke="#35363b" x="1080" y="73" width="20" height="20"/>
<text x="1109" y="88.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">3</text>
<use href="#vecglyphEllipsis" stroke="#35363b" x="1150" y="73" width="20" height="20"/>
<rect x="1184" y="72" width="1" height="21" fill="#ddd" rx="0"/>
<use href="#vecglyphAppWindow" stroke="#35363b" x="1198.5" y="73.5" width="19" height="19"/>
<clipPath id="work-chat-scroll"><rect x="379" y="118" width="852" height="421"/></clipPath>
<g clip-path="url(#work-chat-scroll)"><g data-part="history">
<text x="795" y="145.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="middle">Today</text>
<circle cx="414" cy="193" r="17" fill="#f8d7e8"/>
<text x="414" y="197.7675" xml:space="preserve" fill="#8a3359" font-size="13.94" font-weight="700" text-anchor="middle">MC</text>
<circle cx="426.24" cy="205.24" r="6.12" fill="white"/>
<circle cx="426.24" cy="205.24" r="4.93" fill="#169358"/>
<use href="#vecglyphCheck" stroke="#fff" x="422.5" y="201.5" width="7.48" height="7.48"/>
<text x="445" y="170.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="700" text-anchor="start">Maya Chen</text>
<text x="551" y="170.446" xml:space="preserve" fill="#606169" font-size="13" font-weight="400" text-anchor="start">11:02 AM</text>
<rect x="443" y="182" width="482" height="43" fill="#f2f3f6" rx="7"/>
<text x="458" y="209.814" xml:space="preserve" fill="#252528" font-size="17" font-weight="400" text-anchor="start">The printer sent over the new rates for the Pulse launch.</text>
<circle cx="414" cy="283" r="17" fill="#fce4bf"/>
<text x="414" y="287.7675" xml:space="preserve" fill="#8e4c1d" font-size="13.94" font-weight="700" text-anchor="middle">BR</text>
<circle cx="426.24" cy="295.24" r="6.12" fill="white"/>
<circle cx="426.24" cy="295.24" r="4.93" fill="#169358"/>
<use href="#vecglyphCheck" stroke="#fff" x="422.5" y="291.5" width="7.48" height="7.48"/>
<text x="445" y="260.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="700" text-anchor="start">Ben Ross</text>
<text x="551" y="260.446" xml:space="preserve" fill="#606169" font-size="13" font-weight="400" text-anchor="start">11:04 AM</text>
<rect x="443" y="272" width="399" height="43" fill="#f2f3f6" rx="7"/>
<text x="458" y="299.814" xml:space="preserve" fill="#252528" font-size="17" font-weight="400" text-anchor="start">I’ve confirmed the quantities for all four items.</text>
<text x="1178" y="350.446" xml:space="preserve" fill="#606169" font-size="13" font-weight="400" text-anchor="end">11:06 AM</text>
<rect x="761" y="362" width="418" height="43" fill="#e8ebfa" rx="7"/>
<text x="776" y="389.814" xml:space="preserve" fill="#252528" font-size="17" font-weight="400" text-anchor="start">Thanks. Maya, can you send the updated costs?</text>
<g>
<circle cx="414" cy="463" r="17" fill="#f8d7e8"/>
<text x="414" y="467.7675" xml:space="preserve" fill="#8a3359" font-size="13.94" font-weight="700" text-anchor="middle">MC</text>
<circle cx="426.24" cy="475.24" r="6.12" fill="white"/>
<circle cx="426.24" cy="475.24" r="4.93" fill="#169358"/>
<use href="#vecglyphCheck" stroke="#fff" x="422.5" y="471.5" width="7.48" height="7.48"/>
<text x="445" y="440.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="700" text-anchor="start">Maya Chen</text>
<text x="551" y="440.446" xml:space="preserve" fill="#606169" font-size="13" font-weight="400" text-anchor="start">11:10 AM</text>
<rect x="443" y="452" width="532" height="68" fill="#f2f3f6" rx="7"/>
<text x="458" y="479.814" xml:space="preserve" fill="#252528" font-size="17" font-weight="400" text-anchor="start">I emailed the quote. Can I book the print run?</text>
<text x="458" y="504" font-size="17" fill="#252528">We need the 12:30 slot to make Friday’s launch.</text>
</g>
<g data-part="reply" opacity="0">
 <text x="1178" y="530" fill="#606169" font-size="13" text-anchor="end">12:10 PM</text>
 <rect x="714" y="542" width="465" height="47" fill="#e8ebfa" rx="8"/>
 <text data-part="approval" x="729" y="572" font-size="19" fill="#252528"></text>
 <circle cx="1194" cy="580" r="8" fill="none" stroke="#565897" stroke-width="1.5"/>
 <use href="#vecglyphCheck" stroke="#565897" x="1188" y="574" width="12" height="12"/>
</g></g></g>
<rect x="429" y="550" width="750" height="60" fill="#c9ccd4" rx="9"/>
<rect x="430" y="551" width="748" height="58" fill="white" rx="8"/>
<path data-part="focus" d="M436 609H1172" stroke="#5359b6" stroke-width="3"/>
<text data-part="draft" x="449" y="586" fill="#252528" font-size="18" xml:space="preserve"></text>
<rect data-part="caret" x="449" y="569" width="2" height="22" fill="#252528"/>
<text data-part="placeholder" x="449" y="585.472" xml:space="preserve" fill="#65666d" font-size="16" font-weight="400" text-anchor="start">Type a message</text>
<use href="#vecglyphType" stroke="#555862" x="948.5" y="569.5" width="21" height="21"/>
<use href="#vecglyphSmile" stroke="#555862" x="994.5" y="569.5" width="21" height="21"/>
<use href="#vecglyphPaperclip" stroke="#555862" x="1040.5" y="569.5" width="21" height="21"/>
<use href="#vecglyphPlus" stroke="#555862" x="1086.5" y="569.5" width="21" height="21"/>
<use data-part="send" href="#vecglyphSend" stroke="#555862" x="1138.5" y="569.5" width="21" height="21"/>
<rect x="1121" y="566" width="1" height="28" fill="#ddd" rx="0"/>
</svg>`,
  excel: `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 1232 646" font-family="Inter,Arial,sans-serif">
<rect x="0" y="0" width="1232" height="646" fill="#f3f6f8" rx="0"/>
<g transform="translate(11 9) scale(0.5)">
<rect x="11" y="3" width="35" height="42" fill="#185c37" rx="3"/>
<rect x="11" y="3" width="35" height="21" fill="#21a366" rx="3"/>
<rect x="11" y="13" width="35" height="11" fill="#107c41" rx="0"/>
<rect x="28" y="3" width="18" height="10" fill="#33c481" rx="2"/>
<rect x="28" y="13" width="18" height="11" fill="#21a366" rx="0"/>
<rect x="28" y="24" width="18" height="11" fill="#107c41" rx="0"/>
<rect x="1" y="12" width="25" height="25" fill="#105936" rx="2"/>
<text x="13.5" y="30.656" xml:space="preserve" fill="white" font-size="18" font-weight="700" text-anchor="middle">X</text>
</g>
<text x="48" y="26.446" xml:space="preserve" fill="#252528" font-size="13" font-weight="400" text-anchor="start">AutoSave</text>
<rect x="112" y="12" width="44" height="20" fill="#c5c9ce" rx="11"/>
<rect x="113" y="13" width="42" height="18" fill="#fff" rx="10"/>
<circle cx="123" cy="22" r="6" fill="#575c62"/>
<text x="132" y="25.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">Off</text>
<use href="#vecglyphSave" stroke="#73508b" x="169" y="14" width="16" height="16"/>
<use href="#vecglyphUndo2" stroke="#889098" x="197" y="14" width="16" height="16"/>
<use href="#vecglyphRedo2" stroke="#889098" x="225" y="14" width="16" height="16"/>
<use href="#vecglyphChevronDown" stroke="#889098" x="253" y="14" width="16" height="16"/>
<text x="285" y="26.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="700" text-anchor="start">Pulse_Print_Costs.xlsx  -  Excel</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="517" y="15" width="14" height="14"/>
<rect x="566" y="6" width="428" height="32" fill="#d6dfe7" rx="5"/>
<rect x="567" y="7" width="426" height="30" fill="#fff" rx="4"/>
<use href="#vecglyphSearch" stroke="#35363b" x="577" y="14" width="16" height="16"/>
<text x="603" y="26.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="start">Search</text>
<circle cx="1047" cy="22" r="14" fill="#d9e8f7"/>
<text x="1047" y="26.104" xml:space="preserve" fill="#0a4773" font-size="12" font-weight="700" text-anchor="middle">AL</text>
<use href="#vecglyphMinus" stroke="#35363b" x="1114" y="15" width="14" height="14"/>
<rect data-part="max-hover" x="1144" width="45" height="43" fill="#dce0e6"/>
<path data-part="restore" stroke="#35363b" fill="none" d="M1162 19v-3h10v10h-3m-10-7h10v10h-10z"/>
<use data-part="max-btn" href="#vecglyphSquare" stroke="#35363b" x="1159" y="15" width="14" height="14"/>
<use href="#vecglyphX" stroke="#35363b" x="1204" y="15" width="14" height="14"/>
<text x="15" y="65.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="start">File</text>
<text x="64" y="65.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="700" text-anchor="start">Home</text>
<rect x="62" y="75" width="44" height="3" fill="#107c41" rx="1"/>
<text x="126" y="65.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="start">Insert     Draw     Page Layout     Formulas     Data     Review     View     Automate     Help</text>
<rect x="1002" y="46" width="116" height="29" fill="#d4d8db" rx="5"/>
<rect x="1003" y="47" width="114" height="27" fill="white" rx="5"/>
<use href="#vecglyphMessageSquare" stroke="#35363b" x="1011.5" y="52.5" width="15" height="15"/>
<text x="1035" y="64.446" xml:space="preserve" fill="#252528" font-size="13" font-weight="400" text-anchor="start">Comments</text>
<rect x="1127" y="46" width="90" height="29" fill="#107c41" rx="5"/>
<use href="#vecglyphShare" stroke="white" x="1134.5" y="52.5" width="15" height="15"/>
<text x="1156" y="64.446" xml:space="preserve" fill="white" font-size="13" font-weight="700" text-anchor="start">Share</text>
<use href="#vecglyphChevronDown" stroke="white" x="1197.5" y="53.5" width="13" height="13"/>
<rect x="7" y="83" width="1218" height="98" fill="#dfe3e7" rx="9"/>
<rect x="8" y="84" width="1216" height="96" fill="white" rx="9"/>
<rect x="113" y="90" width="1" height="82" fill="#e4e6e9" rx="0"/>
<text x="61" y="170.762" xml:space="preserve" fill="#606169" font-size="11" font-weight="400" text-anchor="middle">Clipboard</text>
<use href="#vecglyphClipboardPaste" stroke="#c28736" x="22.5" y="96.5" width="29" height="29"/>
<text x="37" y="141.446" xml:space="preserve" fill="#252528" font-size="13" font-weight="400" text-anchor="middle">Paste</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="31" y="145" width="12" height="12"/>
<use href="#vecglyphScissors" stroke="#006bb9" x="72" y="92" width="16" height="16"/>
<use href="#vecglyphCopy" stroke="#006bb9" x="72" y="114" width="16" height="16"/>
<use href="#vecglyphPaintbrush" stroke="#e59638" x="72" y="136" width="16" height="16"/>
<rect x="363" y="90" width="1" height="82" fill="#e4e6e9" rx="0"/>
<text x="238" y="170.762" xml:space="preserve" fill="#606169" font-size="11" font-weight="400" text-anchor="middle">Font</text>
<rect x="122" y="92" width="130" height="24" fill="#ced3d8" rx="3"/>
<rect x="123" y="93" width="128" height="22" fill="#fff" rx="2"/>
<text x="128" y="108.446" xml:space="preserve" fill="#252528" font-size="13" font-weight="400" text-anchor="start">Aptos Narrow</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="234.5" y="97.5" width="13" height="13"/>
<rect x="256" y="92" width="48" height="24" fill="#ced3d8" rx="3"/>
<rect x="257" y="93" width="46" height="22" fill="#fff" rx="2"/>
<text x="262" y="108.446" xml:space="preserve" fill="#252528" font-size="13" font-weight="400" text-anchor="start">11</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="286.5" y="97.5" width="13" height="13"/>
<text x="311" y="107.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="start">A⁺  A⁻</text>
<use href="#vecglyphBold" stroke="#35363b" x="124" y="127" width="18" height="18"/>
<use href="#vecglyphItalic" stroke="#35363b" x="153" y="127" width="18" height="18"/>
<use href="#vecglyphUnderline" stroke="#35363b" x="181" y="127" width="18" height="18"/>
<use href="#vecglyphGrid2X2" stroke="#35363b" x="223" y="127" width="18" height="18"/>
<use href="#vecglyphPaintBucket" stroke="#35363b" x="274" y="127" width="18" height="18"/>
<use href="#vecglyphBaseline" stroke="#35363b" x="319" y="127" width="18" height="18"/>
<rect x="274" y="146" width="20" height="4" fill="#ffdf18" rx="0"/>
<rect x="318" y="146" width="20" height="4" fill="#eb4141" rx="0"/>
<rect x="602" y="90" width="1" height="82" fill="#e4e6e9" rx="0"/>
<text x="483" y="170.762" xml:space="preserve" fill="#606169" font-size="11" font-weight="400" text-anchor="middle">Alignment</text>
<use href="#vecglyphAlignStartHorizontal" stroke="#41464c" x="378" y="95" width="18" height="18"/>
<use href="#vecglyphAlignCenterHorizontal" stroke="#41464c" x="409" y="95" width="18" height="18"/>
<use href="#vecglyphAlignEndHorizontal" stroke="#41464c" x="440" y="95" width="18" height="18"/>
<use href="#vecglyphRotateCw" stroke="#41464c" x="480" y="95" width="18" height="18"/>
<use href="#vecglyphWrapText" stroke="#107c41" x="545" y="95" width="18" height="18"/>
<use href="#vecglyphAlignLeft" stroke="#41464c" x="378" y="127" width="18" height="18"/>
<use href="#vecglyphAlignCenter" stroke="#41464c" x="409" y="127" width="18" height="18"/>
<use href="#vecglyphAlignRight" stroke="#41464c" x="440" y="127" width="18" height="18"/>
<use href="#vecglyphIndentDecrease" stroke="#41464c" x="476" y="127" width="18" height="18"/>
<use href="#vecglyphIndentIncrease" stroke="#41464c" x="507" y="127" width="18" height="18"/>
<use href="#vecglyphTableCellsMerge" stroke="#107c41" x="552" y="127" width="18" height="18"/>
<rect x="775" y="90" width="1" height="82" fill="#e4e6e9" rx="0"/>
<text x="688.5" y="170.762" xml:space="preserve" fill="#606169" font-size="11" font-weight="400" text-anchor="middle">Number</text>
<rect x="613" y="92" width="150" height="24" fill="#ced3d8" rx="3"/>
<rect x="614" y="93" width="148" height="22" fill="#fff" rx="2"/>
<text x="619" y="108.446" xml:space="preserve" fill="#252528" font-size="13" font-weight="400" text-anchor="start">Currency</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="745.5" y="97.5" width="13" height="13"/>
<text x="617" y="141.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">$  ▾      %      ,      .0    .00</text>
<rect x="1014" y="90" width="1" height="82" fill="#e4e6e9" rx="0"/>
<text x="895" y="170.762" xml:space="preserve" fill="#606169" font-size="11" font-weight="400" text-anchor="middle">Styles</text>
<use href="#vecglyphTableProperties" stroke="#d55b47" x="810.5" y="95.5" width="27" height="27"/>
<text x="824" y="138.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="middle">Conditional</text>
<text x="824" y="152.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="middle">Formatting ▾</text>
<use href="#vecglyphTable2" stroke="#006bb9" x="896.5" y="95.5" width="27" height="27"/>
<text x="910" y="138.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="middle">Format as</text>
<text x="910" y="152.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="middle">Table ▾</text>
<use href="#vecglyphGrid2X2" stroke="#107c41" x="967.5" y="95.5" width="27" height="27"/>
<text x="981" y="138.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="middle">Cell</text>
<text x="981" y="152.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="middle">Styles ▾</text>
<use href="#vecglyphTableCellsSplit" stroke="#107c41" x="1037.5" y="95.5" width="27" height="27"/>
<text x="1051" y="138.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="middle">Cells</text>
<text x="1051" y="152.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="middle"> ▾</text>
<use href="#vecglyphSigma" stroke="#006bb9" x="1106.5" y="95.5" width="27" height="27"/>
<text x="1120" y="138.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="middle">Editing</text>
<text x="1120" y="152.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="middle"> ▾</text>
<use href="#vecglyphBlocks" stroke="#d6552d" x="1177.5" y="95.5" width="27" height="27"/>
<text x="1191" y="138.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="middle">Add-ins</text>
<text x="1191" y="152.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="middle"> ▾</text>
<rect x="1086" y="90" width="1" height="82" fill="#e4e6e9" rx="0"/>
<rect x="1154" y="90" width="1" height="82" fill="#e4e6e9" rx="0"/>
<rect x="7" y="187" width="127" height="28" fill="white" rx="4"/>
<rect x="143" y="187" width="132" height="28" fill="white" rx="4"/>
<rect x="282" y="187" width="942" height="28" fill="white" rx="4"/>
<use href="#vecglyphChevronDown" stroke="#35363b" x="113" y="194" width="14" height="14"/>
<use href="#vecglyphX" stroke="#606169" x="155.5" y="192.5" width="17" height="17"/>
<use href="#vecglyphCheck" stroke="#606169" x="191" y="192" width="18" height="18"/>
<text x="229" y="206.814" xml:space="preserve" fill="#252528" font-size="17" font-weight="400" text-anchor="start">ƒx</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="249.5" y="194.5" width="13" height="13"/>
<g data-part="name-box" >
</g>
<g data-part="formula-bar" >
</g>
<rect x="0" y="221" width="1214" height="360" fill="#fff" rx="0"/>
<g data-part="vendor-sheet"></g>
<g data-part="worksheet" >
</g>
<rect x="1214" y="221" width="18" height="366" fill="#f3f6f8" rx="0"/>
<rect x="1219" y="241" width="7" height="109" fill="#a5acb4" rx="4"/>
<use href="#vecglyphChevronUp" stroke="#35363b" x="1215.5" y="223.5" width="13" height="13"/>
<use href="#vecglyphChevronDown" stroke="#35363b" x="1215.5" y="561.5" width="13" height="13"/>
<g data-part="workbook-footer"><rect x="0" y="581" width="1232" height="37" fill="#f3f6f8" rx="0"/>
<use href="#vecglyphChevronLeft" stroke="#35363b" x="17" y="590" width="16" height="16"/>
<use href="#vecglyphChevronRight" stroke="#35363b" x="52" y="590" width="16" height="16"/>
<g data-part="vendor-tabs">
<text x="150" y="603" font-size="14" text-anchor="middle" fill="#252528">Print costs</text>
<rect x="215" y="581" width="104" height="33" fill="white" rx="4"/>
<text x="267" y="603" font-size="15" font-weight="700" text-anchor="middle" fill="#107c41">Suppliers</text>
<rect x="216" y="611" width="102" height="3" fill="#107c41"/></g>
<g data-part="cost-tabs">
<rect x="88" y="581" width="124" height="33" fill="white" rx="4"/>
<text x="150" y="603.13" xml:space="preserve" fill="#107c41" font-size="15" font-weight="700" text-anchor="middle">Print costs</text>
<rect x="89" y="611" width="122" height="3" fill="#107c41" rx="0"/>
<text x="235" y="602.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="start">Suppliers</text></g>
<use href="#vecglyphPlus" stroke="#35363b" x="335.5" y="589.5" width="17" height="17"/>
<rect x="693" y="596" width="324" height="6" fill="#a7adb4" rx="3"/>
<use href="#vecglyphChevronLeft" stroke="#35363b" x="670" y="592" width="14" height="14"/>
<use href="#vecglyphChevronRight" stroke="#35363b" x="1194" y="592" width="14" height="14"/>
<rect x="0" y="618" width="1232" height="1" fill="#dce1e3" rx="0"/>
<text x="12" y="636.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="start">Ready</text>
<use href="#vecglyphAccessibility" stroke="#35363b" x="84" y="625" width="14" height="14"/>
<text x="108" y="636.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="start">Accessibility: Good to go</text>
<use href="#vecglyphGrid3X3" stroke="#35363b" x="849.5" y="624.5" width="15" height="15"/>
<use href="#vecglyphFile" stroke="#35363b" x="887.5" y="624.5" width="15" height="15"/>
<use href="#vecglyphPanelTop" stroke="#35363b" x="927.5" y="624.5" width="15" height="15"/>
<use href="#vecglyphMinus" stroke="#35363b" x="975.5" y="624.5" width="15" height="15"/>
<use href="#vecglyphPlus" stroke="#35363b" x="1137.5" y="624.5" width="15" height="15"/>
<rect x="1004" y="632" width="118" height="1" fill="#515961" rx="0"/>
<rect x="1057" y="625" width="5" height="15" fill="#515961" rx="2"/>
<text x="1175" y="636.446" xml:space="preserve" fill="#252528" font-size="13" font-weight="400" text-anchor="start">100%</text></g>
</svg>`,
  excelicon: `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 48 48" font-family="Inter,Arial,sans-serif">
<g transform="translate(0 0) scale(1)">
<rect x="11" y="3" width="35" height="42" fill="#185c37" rx="3"/>
<rect x="11" y="3" width="35" height="21" fill="#21a366" rx="3"/>
<rect x="11" y="13" width="35" height="11" fill="#107c41" rx="0"/>
<rect x="28" y="3" width="18" height="10" fill="#33c481" rx="2"/>
<rect x="28" y="13" width="18" height="11" fill="#21a366" rx="0"/>
<rect x="28" y="24" width="18" height="11" fill="#107c41" rx="0"/>
<rect x="1" y="12" width="25" height="25" fill="#105936" rx="2"/>
<text x="13.5" y="30.656" xml:space="preserve" fill="white" font-size="18" font-weight="700" text-anchor="middle">X</text>
</g>
</svg>`,
  outlook: `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 1232 646" font-family="Inter,Arial,sans-serif">
<rect x="0" y="0" width="1232" height="646" fill="#f5f6f8" rx="0"/>
<rect x="0" y="0" width="1232" height="50" fill="url(#vecpaint5)" rx="0"/>
<g transform="translate(12 11) scale(0.6041666666666666)">
<rect x="12" y="3" width="31" height="39" fill="#106bc1" rx="4"/>
<rect x="12" y="5" width="30" height="7" fill="#164e99" rx="2"/>
<rect x="13" y="12" width="10" height="10" fill="#42caed" rx="0"/>
<rect x="23" y="12" width="10" height="10" fill="#2296e8" rx="0"/>
<rect x="33" y="12" width="10" height="10" fill="#166eb7" rx="0"/>
<rect x="13" y="22" width="10" height="10" fill="#25a6ed" rx="0"/>
<rect x="23" y="22" width="10" height="10" fill="#0270c5" rx="0"/>
<rect x="33" y="22" width="10" height="10" fill="#1057a3" rx="0"/>
<rect x="10" y="25" width="37" height="20" fill="#1580d8" rx="3"/>
<path d="M10 23L45 44H12Z" fill="#45b8eb"/>
<rect x="0" y="13" width="24" height="24" fill="url(#vecpaint6)" rx="3"/>
<text x="12" y="30.814" xml:space="preserve" fill="white" font-size="17" font-weight="700" text-anchor="middle">O</text>
</g>
<text x="53" y="31.472" xml:space="preserve" fill="#006bb9" font-size="16" font-weight="700" text-anchor="start">Outlook</text>
<rect x="271" y="8" width="388" height="34" fill="#00000017" rx="6"/>
<rect x="272" y="9" width="386" height="32" fill="#ffffff" rx="5"/>
<use href="#vecglyphSearch" stroke="#35363b" x="283.5" y="16.5" width="17" height="17"/>
<text x="313" y="30.13" xml:space="preserve" fill="#606169" font-size="15" font-weight="400" text-anchor="start">Search</text>
<use href="#vecglyphCalendarCheck" stroke="#35363b" x="906" y="15" width="20" height="20"/>
<use href="#vecglyphBell" stroke="#35363b" x="950" y="15" width="20" height="20"/>
<use href="#vecglyphSettings" stroke="#35363b" x="994" y="15" width="20" height="20"/>
<circle cx="1062" cy="25" r="16" fill="#d9eaff"/>
<text x="1062" y="29.487" xml:space="preserve" fill="#17528b" font-size="13.12" font-weight="700" text-anchor="middle">AL</text>
<circle cx="1073.52" cy="36.519999999999996" r="5.76" fill="white"/>
<circle cx="1073.52" cy="36.519999999999996" r="4.64" fill="#169358"/>
<use href="#vecglyphCheck" stroke="#fff" x="1070" y="32.99999999999999" width="7.04" height="7.04"/>
<use href="#vecglyphMinus" stroke="#35363b" x="1113" y="17" width="16" height="16"/>
<rect x="1161" y="20" width="11" height="11" fill="none" stroke="#333"/>
<use href="#vecglyphX" stroke="#35363b" x="1202.5" y="16.5" width="17" height="17"/>
<rect x="1" y="55" width="4" height="35" fill="#006bb9" rx="2"/>
<rect x="8" y="53" width="37" height="38" fill="#e4f1fe" rx="6"/>
<use href="#vecglyphMail" stroke="#006bb9" x="15.5" y="61.5" width="21" height="21"/>
<use href="#vecglyphCalendarDays" stroke="#006bb9" x="15.5" y="109.5" width="21" height="21"/>
<use href="#vecglyphUsers" stroke="#006bb9" x="15.5" y="157.5" width="21" height="21"/>
<use href="#vecglyphContact" stroke="#5359ad" x="15.5" y="205.5" width="21" height="21"/>
<use href="#vecglyphUsersRound" stroke="#006bb9" x="15.5" y="253.5" width="21" height="21"/>
<use href="#vecglyphCloud" stroke="#006bb9" x="15.5" y="301.5" width="21" height="21"/>
<use href="#vecglyphLayoutGrid" stroke="#006bb9" x="15.5" y="349.5" width="21" height="21"/>
<use href="#vecglyphMenu" stroke="#35363b" x="68.5" y="59.5" width="19" height="19"/>
<text x="108" y="74.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="700" text-anchor="start">Home</text>
<rect x="108" y="84" width="45" height="3" fill="#006bb9" rx="2"/>
<text x="177" y="74.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">View</text>
<text x="238" y="74.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Help</text>
<rect x="53" y="92" width="1170" height="48" fill="#dedfe3" rx="5"/>
<rect x="54" y="93" width="1168" height="46" fill="#fff" rx="5"/>
<rect x="60" y="99" width="132" height="34" fill="#086bc0" rx="4"/>
<use href="#vecglyphMail" stroke="white" x="68.5" y="107.5" width="17" height="17"/>
<text x="94" y="120.788" xml:space="preserve" fill="white" font-size="14" font-weight="700" text-anchor="start">New mail</text>
<rect x="163" y="99" width="1" height="34" fill="#ffffff70" rx="0"/>
<use href="#vecglyphChevronDown" stroke="white" x="171" y="109" width="14" height="14"/>
<use href="#vecglyphTrash2" stroke="#333" x="212.5" y="106.5" width="19" height="19"/>
<use href="#vecglyphArchive" stroke="#158349" x="256.5" y="106.5" width="19" height="19"/>
<use href="#vecglyphFolderInput" stroke="#006bb9" x="300.5" y="106.5" width="19" height="19"/>
<use href="#vecglyphReply" stroke="#984ab0" x="356.5" y="106.5" width="19" height="19"/>
<use href="#vecglyphReplyAll" stroke="#984ab0" x="400.5" y="106.5" width="19" height="19"/>
<use href="#vecglyphForward" stroke="#006bb9" x="444.5" y="106.5" width="19" height="19"/>
<rect x="331" y="104" width="1" height="24" fill="#ddd" rx="0"/>
<rect x="470" y="104" width="1" height="24" fill="#ddd" rx="0"/>
<rect x="666" y="104" width="1" height="24" fill="#ddd" rx="0"/>
<rect x="832" y="104" width="1" height="24" fill="#ddd" rx="0"/>
<rect x="1015" y="104" width="1" height="24" fill="#ddd" rx="0"/>
<use href="#vecglyphWand" stroke="#bc7d1b" x="489" y="107" width="18" height="18"/>
<text x="520" y="121.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Quick steps</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="631" y="109" width="14" height="14"/>
<use href="#vecglyphMail" stroke="#35363b" x="684" y="107" width="18" height="18"/>
<text x="712" y="120.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="start">Read / Unread</text>
<use href="#vecglyphFlag" stroke="#bc2a28" x="853.5" y="106.5" width="19" height="19"/>
<use href="#vecglyphClock" stroke="#006bb9" x="904" y="107" width="18" height="18"/>
<use href="#vecglyphUndo2" stroke="#35363b" x="961" y="107" width="18" height="18"/>
<use href="#vecglyphGrid2X2" stroke="#006bb9" x="1034" y="107" width="18" height="18"/>
<use href="#vecglyphEllipsis" stroke="#35363b" x="1087" y="106" width="20" height="20"/>
<g data-part="test-message" >
<use href="#vecglyphChevronDown" stroke="#35363b" x="62.5" y="165.5" width="15" height="15"/>
<text x="87" y="178.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="700" text-anchor="start">Favorites</text>
<use href="#vecglyphInbox" stroke="#35363b" x="78.5" y="205.5" width="17" height="17"/>
<text x="108" y="219.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Inbox</text>
<text x="243" y="218.788" xml:space="preserve" fill="#006bb9" font-size="14" font-weight="700" text-anchor="end">4</text>
<use href="#vecglyphFolder" stroke="#35363b" x="78.5" y="246.5" width="17" height="17"/>
<text x="108" y="260.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Pulse</text>
<use href="#vecglyphFolder" stroke="#35363b" x="78.5" y="287.5" width="17" height="17"/>
<text x="108" y="301.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Receipts</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="62.5" y="340.5" width="15" height="15"/>
<text x="86" y="353.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="700" text-anchor="start">alex@example.com</text>
<rect x="58" y="373" width="199" height="38" fill="#cfe6fc" rx="5"/>
<use href="#vecglyphInbox" stroke="#35363b" x="78.5" y="383.5" width="17" height="17"/>
<text x="108" y="397.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="700" text-anchor="start">Inbox</text>
<text x="243" y="396.788" xml:space="preserve" fill="#006bb9" font-size="14" font-weight="700" text-anchor="end">4</text>
<use href="#vecglyphFilePenLine" stroke="#35363b" x="78.5" y="424.5" width="17" height="17"/>
<text x="108" y="438.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Drafts</text>
<text x="243" y="437.788" xml:space="preserve" fill="#006bb9" font-size="14" font-weight="700" text-anchor="end">1</text>
<use href="#vecglyphSend" stroke="#35363b" x="78.5" y="465.5" width="17" height="17"/>
<text x="108" y="479.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Sent Items</text>
<use href="#vecglyphTrash2" stroke="#35363b" x="78.5" y="506.5" width="17" height="17"/>
<text x="108" y="520.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Deleted Items</text>
<use href="#vecglyphArchive" stroke="#35363b" x="78.5" y="547.5" width="17" height="17"/>
<text x="108" y="561.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Archive</text>
<use href="#vecglyphFolder" stroke="#35363b" x="78.5" y="588.5" width="17" height="17"/>
<text x="108" y="602.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Junk Email</text>
<rect x="269" y="146" width="345" height="500" fill="#fff" rx="6"/>
<text x="316" y="176.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="700" text-anchor="start">Focused</text>
<rect x="315" y="188" width="69" height="3" fill="#006bb9" rx="2"/>
<text x="403" y="176.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Other</text>
<use href="#vecglyphListFilter" stroke="#35363b" x="539" y="161" width="18" height="18"/>
<use href="#vecglyphArrowDownWideNarrow" stroke="#35363b" x="578" y="161" width="18" height="18"/>
<rect x="270" y="198" width="343" height="33" fill="#f2f3f5" rx="0"/>
<use href="#vecglyphChevronDown" stroke="#35363b" x="288.5" y="206.5" width="15" height="15"/>
<text x="315" y="218.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="700" text-anchor="start">Today</text>
<rect x="270" y="231" width="4" height="94" fill="#006bb9" rx="0"/>
<circle cx="298" cy="263" r="17" fill="#f8d7e8"/>
<text x="298" y="267.7675" xml:space="preserve" fill="#8a3359" font-size="13.94" font-weight="700" text-anchor="middle">MC</text>
<text x="325" y="257.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="700" text-anchor="start">Maya Chen</text>
<text x="325" y="282.13" xml:space="preserve" fill="#006bb9" font-size="15" font-weight="700" text-anchor="start">Pulse print approval</text>
<text x="600" y="281.275" xml:space="preserve" fill="#006bb9" font-size="12.5" font-weight="400" text-anchor="end">11:10 AM</text>
<text x="325" y="305.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="start">We need to confirm by 12:30…</text>
<g transform="translate(559 251)"><title>High importance</title><path fill="#c42b1c" d="M-2 -10h4l-.45 13h-3.1Z"/><circle cy="7.5" r="2.2" fill="#c42b1c"/></g>
<use href="#vecglyphPaperclip" stroke="#606169" x="575.5" y="243.5" width="15" height="15"/>
<rect x="325" y="324" width="287" height="1" fill="#e7e8eb" rx="0"/>
<rect x="270" y="325" width="343" height="94" fill="#cfe7ff" rx="0"/>
<circle cx="298" cy="357" r="17" fill="#fce4bf"/>
<text x="298" y="361.7675" xml:space="preserve" fill="#8e4c1d" font-size="13.94" font-weight="700" text-anchor="middle">BR</text>
<text x="325" y="351.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Ben Ross</text>
<text x="325" y="376.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Print quantities</text>
<text x="600" y="375.275" xml:space="preserve" fill="#606169" font-size="12.5" font-weight="400" text-anchor="end">11:04 AM</text>
<text x="325" y="399.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="start">I checked the quantities against…</text>
<rect x="325" y="418" width="287" height="1" fill="#e7e8eb" rx="0"/>
<rect x="270" y="419" width="4" height="94" fill="#006bb9" rx="0"/>
<circle cx="298" cy="451" r="17" fill="#dbd9fd"/>
<text x="298" y="455.7675" xml:space="preserve" fill="#4a429b" font-size="13.94" font-weight="700" text-anchor="middle">PS</text>
<text x="325" y="445.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="700" text-anchor="start">Priya Singh</text>
<text x="325" y="470.13" xml:space="preserve" fill="#006bb9" font-size="15" font-weight="700" text-anchor="start">Retail photography</text>
<text x="600" y="469.275" xml:space="preserve" fill="#006bb9" font-size="12.5" font-weight="400" text-anchor="end">9:41 AM</text>
<text x="325" y="493.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="start">The studio is booked for Friday.</text>
<rect x="325" y="512" width="287" height="1" fill="#e7e8eb" rx="0"/>
<rect x="270" y="513" width="343" height="33" fill="#f2f3f5" rx="0"/>
<use href="#vecglyphChevronDown" stroke="#35363b" x="288.5" y="521.5" width="15" height="15"/>
<text x="315" y="533.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="700" text-anchor="start">Yesterday</text>
<circle cx="298" cy="578" r="17" fill="#dad4f7"/>
<text x="298" y="582.7675" xml:space="preserve" fill="#4a367e" font-size="13.94" font-weight="700" text-anchor="middle">SR</text>
<text x="325" y="572.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Sam Reed</text>
<text x="325" y="597.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Supplier lead times</text>
<text x="600" y="596.275" xml:space="preserve" fill="#606169" font-size="12.5" font-weight="400" text-anchor="end">4:36 PM</text>
<text x="325" y="620.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="start">We can hold the January slot…</text>
<rect x="325" y="639" width="287" height="1" fill="#e7e8eb" rx="0"/>
<rect x="622" y="146" width="601" height="51" fill="#fff" rx="5"/>
<text x="643" y="178.498" xml:space="preserve" fill="#252528" font-size="19" font-weight="700" text-anchor="start">Print quantities</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="1190" y="163" width="18" height="18"/>
<rect x="622" y="204" width="601" height="322" fill="#fff" rx="6"/>
<circle cx="663" cy="244" r="21" fill="#fce4bf"/>
<text x="663" y="249.8892" xml:space="preserve" fill="#8e4c1d" font-size="17.22" font-weight="700" text-anchor="middle">BR</text>
<circle cx="678.12" cy="259.12" r="7.56" fill="white"/>
<circle cx="678.12" cy="259.12" r="6.09" fill="#169358"/>
<use href="#vecglyphCheck" stroke="#fff" x="673.5" y="254.5" width="9.24" height="9.24"/>
<text x="699" y="238.814" xml:space="preserve" fill="#252528" font-size="17" font-weight="700" text-anchor="start">Ben Ross</text>
<text x="699" y="264.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="start">To:   Alex Lee</text>
<text x="1201" y="265.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="end">Thu 11:04 AM</text>
<use href="#vecglyphSmile" stroke="#555" x="1036" y="221" width="18" height="18"/>
<use href="#vecglyphReply" stroke="#9a46af" x="1074" y="221" width="18" height="18"/>
<use href="#vecglyphReplyAll" stroke="#9a46af" x="1112" y="221" width="18" height="18"/>
<use href="#vecglyphForward" stroke="#006bb9" x="1150" y="221" width="18" height="18"/>
<use href="#vecglyphEllipsis" stroke="#444" x="1188" y="221" width="18" height="18"/>
<text x="655" y="312.6088" xml:space="preserve" fill="#252528" font-size="16.4" font-weight="400" text-anchor="start">Hi Alex,</text>
<text x="655" y="360.6088" xml:space="preserve" fill="#252528" font-size="16.4" font-weight="400" text-anchor="start">I checked the quantities against… I’d use the larger barcode</text>
<text x="655" y="384.6088" xml:space="preserve" fill="#252528" font-size="16.4" font-weight="400" text-anchor="start">All four items are ready for the new quote.</text>
<text x="655" y="432.6088" xml:space="preserve" fill="#252528" font-size="16.4" font-weight="400" text-anchor="start">Ben</text>
<rect x="654" y="470" width="98" height="31" fill="#dadce0" rx="5"/>
<rect x="655" y="471" width="96" height="29" fill="#fff" rx="4"/>
<use href="#vecglyphReply" stroke="#9341a6" x="663.5" y="476.5" width="17" height="17"/>
<text x="690" y="489.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="start">Reply</text>
<rect x="762" y="470" width="116" height="31" fill="#dadce0" rx="5"/>
<rect x="763" y="471" width="114" height="29" fill="#fff" rx="4"/>
<use href="#vecglyphReplyAll" stroke="#9341a6" x="771.5" y="476.5" width="17" height="17"/>
<text x="798" y="489.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="start">Reply all</text>
<rect x="888" y="470" width="123" height="31" fill="#dadce0" rx="5"/>
<rect x="889" y="471" width="121" height="29" fill="#fff" rx="4"/>
<use href="#vecglyphForward" stroke="#006bb9" x="897.5" y="476.5" width="17" height="17"/>
<text x="924" y="489.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="start">Forward</text>
</g>
<g data-part="proof" >
<use href="#vecglyphChevronDown" stroke="#35363b" x="62.5" y="165.5" width="15" height="15"/>
<text x="87" y="178.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="700" text-anchor="start">Favorites</text>
<use href="#vecglyphInbox" stroke="#35363b" x="78.5" y="205.5" width="17" height="17"/>
<text x="108" y="219.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Inbox</text>
<text x="243" y="218.788" xml:space="preserve" fill="#006bb9" font-size="14" font-weight="700" text-anchor="end">3</text>
<use href="#vecglyphFolder" stroke="#35363b" x="78.5" y="246.5" width="17" height="17"/>
<text x="108" y="260.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Pulse</text>
<use href="#vecglyphFolder" stroke="#35363b" x="78.5" y="287.5" width="17" height="17"/>
<text x="108" y="301.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Receipts</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="62.5" y="340.5" width="15" height="15"/>
<text x="86" y="353.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="700" text-anchor="start">alex@example.com</text>
<rect x="58" y="373" width="199" height="38" fill="#cfe6fc" rx="5"/>
<use href="#vecglyphInbox" stroke="#35363b" x="78.5" y="383.5" width="17" height="17"/>
<text x="108" y="397.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="700" text-anchor="start">Inbox</text>
<text x="243" y="396.788" xml:space="preserve" fill="#006bb9" font-size="14" font-weight="700" text-anchor="end">3</text>
<use href="#vecglyphFilePenLine" stroke="#35363b" x="78.5" y="424.5" width="17" height="17"/>
<text x="108" y="438.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Drafts</text>
<text x="243" y="437.788" xml:space="preserve" fill="#006bb9" font-size="14" font-weight="700" text-anchor="end">1</text>
<use href="#vecglyphSend" stroke="#35363b" x="78.5" y="465.5" width="17" height="17"/>
<text x="108" y="479.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Sent Items</text>
<use href="#vecglyphTrash2" stroke="#35363b" x="78.5" y="506.5" width="17" height="17"/>
<text x="108" y="520.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Deleted Items</text>
<use href="#vecglyphArchive" stroke="#35363b" x="78.5" y="547.5" width="17" height="17"/>
<text x="108" y="561.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Archive</text>
<use href="#vecglyphFolder" stroke="#35363b" x="78.5" y="588.5" width="17" height="17"/>
<text x="108" y="602.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Junk Email</text>
<rect x="269" y="146" width="345" height="500" fill="#fff" rx="6"/>
<text x="316" y="176.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="700" text-anchor="start">Focused</text>
<rect x="315" y="188" width="69" height="3" fill="#006bb9" rx="2"/>
<text x="403" y="176.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Other</text>
<use href="#vecglyphListFilter" stroke="#35363b" x="539" y="161" width="18" height="18"/>
<use href="#vecglyphArrowDownWideNarrow" stroke="#35363b" x="578" y="161" width="18" height="18"/>
<rect x="270" y="198" width="343" height="33" fill="#f2f3f5" rx="0"/>
<use href="#vecglyphChevronDown" stroke="#35363b" x="288.5" y="206.5" width="15" height="15"/>
<text x="315" y="218.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="700" text-anchor="start">Today</text>
<rect x="270" y="231" width="343" height="94" fill="#cfe7ff" rx="0"/>
<circle cx="298" cy="263" r="17" fill="#f8d7e8"/>
<text x="298" y="267.7675" xml:space="preserve" fill="#8a3359" font-size="13.94" font-weight="700" text-anchor="middle">MC</text>
<text x="325" y="257.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Maya Chen</text>
<text x="325" y="282.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Pulse print approval</text>
<text x="600" y="281.275" xml:space="preserve" fill="#606169" font-size="12.5" font-weight="400" text-anchor="end">11:10 AM</text>
<text x="325" y="305.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="start">We need to confirm by 12:30…</text>
<g transform="translate(559 251)"><title>High importance</title><path fill="#c42b1c" d="M-2 -10h4l-.45 13h-3.1Z"/><circle cy="7.5" r="2.2" fill="#c42b1c"/></g>
<use href="#vecglyphPaperclip" stroke="#606169" x="575.5" y="243.5" width="15" height="15"/>
<rect x="325" y="324" width="287" height="1" fill="#e7e8eb" rx="0"/>
<circle cx="298" cy="357" r="17" fill="#fce4bf"/>
<text x="298" y="361.7675" xml:space="preserve" fill="#8e4c1d" font-size="13.94" font-weight="700" text-anchor="middle">BR</text>
<text x="325" y="351.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Ben Ross</text>
<text x="325" y="376.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Print quantities</text>
<text x="600" y="375.275" xml:space="preserve" fill="#606169" font-size="12.5" font-weight="400" text-anchor="end">11:04 AM</text>
<text x="325" y="399.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="start">I checked the quantities against…</text>
<rect x="325" y="418" width="287" height="1" fill="#e7e8eb" rx="0"/>
<rect x="270" y="419" width="4" height="94" fill="#006bb9" rx="0"/>
<circle cx="298" cy="451" r="17" fill="#dbd9fd"/>
<text x="298" y="455.7675" xml:space="preserve" fill="#4a429b" font-size="13.94" font-weight="700" text-anchor="middle">PS</text>
<text x="325" y="445.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="700" text-anchor="start">Priya Singh</text>
<text x="325" y="470.13" xml:space="preserve" fill="#006bb9" font-size="15" font-weight="700" text-anchor="start">Retail photography</text>
<text x="600" y="469.275" xml:space="preserve" fill="#006bb9" font-size="12.5" font-weight="400" text-anchor="end">9:41 AM</text>
<text x="325" y="493.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="start">The studio is booked for Friday.</text>
<rect x="325" y="512" width="287" height="1" fill="#e7e8eb" rx="0"/>
<rect x="270" y="513" width="343" height="33" fill="#f2f3f5" rx="0"/>
<use href="#vecglyphChevronDown" stroke="#35363b" x="288.5" y="521.5" width="15" height="15"/>
<text x="315" y="533.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="700" text-anchor="start">Yesterday</text>
<circle cx="298" cy="578" r="17" fill="#dad4f7"/>
<text x="298" y="582.7675" xml:space="preserve" fill="#4a367e" font-size="13.94" font-weight="700" text-anchor="middle">SR</text>
<text x="325" y="572.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Sam Reed</text>
<text x="325" y="597.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Supplier lead times</text>
<text x="600" y="596.275" xml:space="preserve" fill="#606169" font-size="12.5" font-weight="400" text-anchor="end">4:36 PM</text>
<text x="325" y="620.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="start">We can hold the January slot…</text>
<rect x="325" y="639" width="287" height="1" fill="#e7e8eb" rx="0"/>
<rect x="622" y="146" width="601" height="51" fill="#fff" rx="5"/>
<text x="643" y="178.498" xml:space="preserve" fill="#252528" font-size="19" font-weight="700" text-anchor="start">Pulse print approval</text>
<g transform="translate(1017 172)"><path fill="#c42b1c" d="M-2 -10h4l-.45 13h-3.1Z"/><circle cy="7.5" r="2.2" fill="#c42b1c"/><text x="14" y="5.5" font-weight="600" font-size="16" fill="#b42318">High importance</text></g>
<use href="#vecglyphChevronDown" stroke="#35363b" x="1190" y="163" width="18" height="18"/>
<rect x="622" y="204" width="601" height="419" fill="#fff" rx="6"/>
<circle cx="663" cy="244" r="21" fill="#f8d7e8"/>
<text x="663" y="249.8892" xml:space="preserve" fill="#8a3359" font-size="17.22" font-weight="700" text-anchor="middle">MC</text>
<circle cx="678.12" cy="259.12" r="7.56" fill="white"/>
<circle cx="678.12" cy="259.12" r="6.09" fill="#169358"/>
<use href="#vecglyphCheck" stroke="#fff" x="673.5" y="254.5" width="9.24" height="9.24"/>
<text x="699" y="238.814" xml:space="preserve" fill="#252528" font-size="17" font-weight="700" text-anchor="start">Maya Chen</text>
<text x="699" y="264.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="start">To:   Alex Lee</text>
<text x="1201" y="265.788" xml:space="preserve" fill="#606169" font-size="14" font-weight="400" text-anchor="end">Thu 11:10 AM</text>
<use href="#vecglyphSmile" stroke="#555" x="1036" y="221" width="18" height="18"/>
<use href="#vecglyphReply" stroke="#9a46af" x="1074" y="221" width="18" height="18"/>
<use href="#vecglyphReplyAll" stroke="#9a46af" x="1112" y="221" width="18" height="18"/>
<use href="#vecglyphForward" stroke="#006bb9" x="1150" y="221" width="18" height="18"/>
<use href="#vecglyphEllipsis" stroke="#444" x="1188" y="221" width="18" height="18"/>
<rect x="699" y="286" width="307" height="61" fill="#dddfe3" rx="6"/>
<rect x="700" y="287" width="305" height="59" fill="#fdfefe" rx="5"/>
<use href="#vecglyphFileSpreadsheet" stroke="#717f87" x="715" y="299" width="32" height="32"/>
<g transform="translate(705 305) scale(0.5208333333333334)">
<rect x="11" y="3" width="35" height="42" fill="#185c37" rx="3"/>
<rect x="11" y="3" width="35" height="21" fill="#21a366" rx="3"/>
<rect x="11" y="13" width="35" height="11" fill="#107c41" rx="0"/>
<rect x="28" y="3" width="18" height="10" fill="#33c481" rx="2"/>
<rect x="28" y="13" width="18" height="11" fill="#21a366" rx="0"/>
<rect x="28" y="24" width="18" height="11" fill="#107c41" rx="0"/>
<rect x="1" y="12" width="25" height="25" fill="#105936" rx="2"/>
<text x="13.5" y="30.656" xml:space="preserve" fill="white" font-size="18" font-weight="700" text-anchor="middle">X</text>
</g>
<text x="751" y="311.13" xml:space="preserve" fill="#252528" font-size="15" font-weight="400" text-anchor="start">Pulse_Print_Costs.xlsx</text>
<text x="751" y="332.446" xml:space="preserve" fill="#606169" font-size="13" font-weight="400" text-anchor="start">48 KB</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="978" y="308" width="16" height="16"/>
<text x="655" y="380.6088" xml:space="preserve" fill="#252528" font-size="16.4" font-weight="400" text-anchor="start">Hi Alex,</text>
<text x="655" y="428.6088" xml:space="preserve" fill="#252528" font-size="16.4" font-weight="400" text-anchor="start">The printer can hold our slot until 12:30 today.</text>
<text x="655" y="452.6088" xml:space="preserve" fill="#252528" font-size="16.4" font-weight="400" text-anchor="start">If we miss it, the boxes won’t be ready for Friday’s launch.</text>
<text x="655" y="500.6088" xml:space="preserve" fill="#252528" font-size="16.4" font-weight="400" text-anchor="start">Can you check the attached quote and approve it in Teams?</text>
<text x="655" y="548.6088" xml:space="preserve" fill="#252528" font-size="16.4" font-weight="400" text-anchor="start">Thanks,</text>
<text x="655" y="572.6088" xml:space="preserve" fill="#252528" font-size="16.4" font-weight="400" text-anchor="start">Maya</text>
<rect x="654" y="583" width="98" height="31" fill="#dadce0" rx="5"/>
<rect x="655" y="584" width="96" height="29" fill="#fff" rx="4"/>
<use href="#vecglyphReply" stroke="#9341a6" x="663.5" y="589.5" width="17" height="17"/>
<text x="690" y="602.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="start">Reply</text>
<rect x="762" y="583" width="116" height="31" fill="#dadce0" rx="5"/>
<rect x="763" y="584" width="114" height="29" fill="#fff" rx="4"/>
<use href="#vecglyphReplyAll" stroke="#9341a6" x="771.5" y="589.5" width="17" height="17"/>
<text x="798" y="602.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="start">Reply all</text>
<rect x="888" y="583" width="123" height="31" fill="#dadce0" rx="5"/>
<rect x="889" y="584" width="121" height="29" fill="#fff" rx="4"/>
<use href="#vecglyphForward" stroke="#006bb9" x="897.5" y="589.5" width="17" height="17"/>
<text x="924" y="602.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="start">Forward</text>
<g data-part="attachment-menu" >
<rect x="740" y="351" width="269" height="209" fill="#091c3718" rx="7"/>
<rect x="742" y="349" width="265" height="207" fill="#142a4015" rx="7"/>
<rect x="740" y="347" width="266" height="206" fill="#d9dce1" rx="6"/>
<rect x="741" y="348" width="264" height="204" fill="white" rx="5"/>
<use href="#vecglyphFileSearch" stroke="#006bb9" x="752" y="360" width="20" height="20"/>
<text x="784" y="375.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Preview</text>
<g data-part="excel-hover" >
<rect x="742" y="391" width="262" height="38" fill="#edf1f4" rx="3"/>
</g>
<g transform="translate(751 399) scale(0.4583333333333333)">
<rect x="11" y="3" width="35" height="42" fill="#185c37" rx="3"/>
<rect x="11" y="3" width="35" height="21" fill="#21a366" rx="3"/>
<rect x="11" y="13" width="35" height="11" fill="#107c41" rx="0"/>
<rect x="28" y="3" width="18" height="10" fill="#33c481" rx="2"/>
<rect x="28" y="13" width="18" height="11" fill="#21a366" rx="0"/>
<rect x="28" y="24" width="18" height="11" fill="#107c41" rx="0"/>
<rect x="1" y="12" width="25" height="25" fill="#105936" rx="2"/>
<text x="13.5" y="30.656" xml:space="preserve" fill="white" font-size="18" font-weight="700" text-anchor="middle">X</text>
</g>
<text x="784" y="415.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Open in Excel</text>
<use href="#vecglyphCloudUpload" stroke="#006bb9" x="752" y="440" width="20" height="20"/>
<text x="784" y="455.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Save to OneDrive</text>
<use href="#vecglyphCopy" stroke="#006bb9" x="752" y="480" width="20" height="20"/>
<text x="784" y="495.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Copy</text>
<use href="#vecglyphArrowDownToLine" stroke="#006bb9" x="752" y="520" width="20" height="20"/>
<text x="784" y="535.472" xml:space="preserve" fill="#252528" font-size="16" font-weight="400" text-anchor="start">Download</text>
</g>
</g>
</svg>`,
  revit: `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 1232 646" font-family="Inter,Arial,sans-serif">
<rect x="0" y="0" width="1232" height="646" fill="#f7f7f7" rx="0"/>
<g transform="translate(6 5) scale(0.4583333333333333)">
<path d="M7 9L18 2H44V40L34 46H7Z" fill="#0e438c"/>
<path d="M18 2H44L34 10H7Z" fill="#71c5fa"/>
<path d="M7 9H35V46H7Z" fill="#2188d4"/>
<path d="M2 18H27V42H2Z" fill="#1056ae"/>
<text x="14" y="37.182" xml:space="preserve" fill="white" font-size="21" font-weight="700" text-anchor="middle">R</text>
</g>
<use href="#vecglyphFileText" stroke="#535965" x="34.5" y="8.5" width="15" height="15"/>
<use href="#vecglyphFolderOpen" stroke="#535965" x="59.5" y="8.5" width="15" height="15"/>
<use href="#vecglyphSave" stroke="#245d96" x="84.5" y="8.5" width="15" height="15"/>
<use href="#vecglyphUndo2" stroke="#535965" x="109.5" y="8.5" width="15" height="15"/>
<use href="#vecglyphRedo2" stroke="#535965" x="134.5" y="8.5" width="15" height="15"/>
<use href="#vecglyphPrinter" stroke="#535965" x="159.5" y="8.5" width="15" height="15"/>
<use href="#vecglyphRuler" stroke="#245d96" x="184.5" y="8.5" width="15" height="15"/>
<use href="#vecglyphMoveDiagonal" stroke="#535965" x="209.5" y="8.5" width="15" height="15"/>
<use href="#vecglyphHouse" stroke="#535965" x="234.5" y="8.5" width="15" height="15"/>
<use href="#vecglyphLayers" stroke="#535965" x="259.5" y="8.5" width="15" height="15"/>
<use href="#vecglyphBox" stroke="#245d96" x="284.5" y="8.5" width="15" height="15"/>
<use href="#vecglyphChevronDown" stroke="#535965" x="309.5" y="8.5" width="15" height="15"/>
<text x="615" y="20.788" xml:space="preserve" fill="#252528" font-size="14" font-weight="400" text-anchor="middle">Atrium  -  3D View: {3D}</text>
<use href="#vecglyphBinoculars" stroke="#252528" x="947" y="9" width="14" height="14"/>
<use href="#vecglyphUserRound" stroke="#016aaf" x="990" y="9" width="14" height="14"/>
<use href="#vecglyphShoppingCart" stroke="#252528" x="1033" y="9" width="14" height="14"/>
<use href="#vecglyphCircleHelp" stroke="#252528" x="1076" y="9" width="14" height="14"/>
<use href="#vecglyphMinus" stroke="#252528" x="1119" y="9" width="14" height="14"/>
<use href="#vecglyphSquare" stroke="#252528" x="1162" y="9" width="14" height="14"/>
<use href="#vecglyphX" stroke="#252528" x="1205" y="9" width="14" height="14"/>
<rect x="0" y="32" width="1232" height="23" fill="#e0e1e3" rx="0"/>
<rect x="0" y="32" width="48" height="23" fill="#236ba6" rx="0"/>
<text x="14" y="47.104" xml:space="preserve" fill="#fafaff" font-size="12" font-weight="400" text-anchor="start">File</text>
<rect x="49" y="32" width="97" height="23" fill="white" rx="0"/>
<text x="59" y="47.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="700" text-anchor="start">Architecture</text>
<text x="158" y="47.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="start">Structure     Steel     Precast     Systems     Insert     Annotate     Analyze     Massing &amp; Site     Collaborate     View     Manage     Add-Ins     Quantification     Modify</text>
<rect x="0" y="55" width="1232" height="81" fill="#fafafa" rx="0"/>
<rect x="0" y="57" width="1" height="62" fill="#d6d7d9" rx="0"/>
<rect x="0" y="119" width="54" height="16" fill="#eee" rx="0"/>
<text x="27" y="130.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="middle">Select ▾</text>
<rect x="4" y="57" width="46" height="60" fill="#e4f4fd" rx="2"/>
<g transform="translate(13 64)" stroke="#4c5561" stroke-width="1.1" stroke-linejoin="round">
<path fill="#fff" d="M6 1L23 18H15L20 27L16 29L11 19L6 24Z"/>
</g>
<text x="27" y="104.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="middle">Modify</text>
<rect x="54" y="57" width="1" height="62" fill="#d6d7d9" rx="0"/>
<rect x="54" y="119" width="437" height="16" fill="#eee" rx="0"/>
<text x="272.5" y="130.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="middle">Build</text>
<g transform="translate(66 64)" stroke="#4c5561" stroke-width="1.1" stroke-linejoin="round">
<path fill="#ddd" d="M4 2Q15 9 24 6V27Q15 30 4 23Z"/>
<path fill="#fafafa" d="M4 2L8 0Q15 6 27 4L24 6Q14 9 4 2Z"/>
</g>
<text x="80" y="104.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="middle">Wall</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="75.5" y="107.5" width="9" height="9"/>
<g transform="translate(107 64)" stroke="#4c5561" stroke-width="1.1" stroke-linejoin="round">
<path fill="#ddd" d="M5 27V1H24V27Z"/>
<path fill="#aaa" d="M5 1L18 5V28L5 24Z"/>
<circle cx="14" cy="17" r="1" fill="#184e91"/>
</g>
<text x="121" y="104.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="middle">Door</text>
<g transform="translate(154 64)" stroke="#4c5561" stroke-width="1.1" stroke-linejoin="round">
<path fill="#bdd2e3" d="M3 2H25V25H3Z"/>
<path d="M3 14H25M14 2V25M1 25H27V28H1Z" fill="#eee"/>
</g>
<text x="168" y="104.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="middle">Window</text>
<use href="#vecglyphBlocks" stroke="#465968" x="223.5" y="64.5" width="27" height="27"/>
<text x="237" y="104.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="middle">Component</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="232.5" y="107.5" width="9" height="9"/>
<g transform="translate(288 64)" stroke="#4c5561" stroke-width="1.1" stroke-linejoin="round">
<path fill="#ddd" d="M8 3H20V25C20 29 8 29 8 25Z"/>
<ellipse cx="14" cy="3" rx="6" ry="2.5" fill="#fdfdfd"/>
</g>
<text x="302" y="104.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="middle">Column</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="297.5" y="107.5" width="9" height="9"/>
<use href="#vecglyphHouse" stroke="#396f9c" x="337.5" y="58.5" width="15" height="15"/>
<text x="357" y="69.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Roof ▾</text>
<use href="#vecglyphLayers" stroke="#396f9c" x="337.5" y="78.5" width="15" height="15"/>
<text x="357" y="89.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Ceiling</text>
<use href="#vecglyphBox" stroke="#396f9c" x="337.5" y="98.5" width="15" height="15"/>
<text x="357" y="109.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Floor ▾</text>
<use href="#vecglyphPanelsTopLeft" stroke="#396f9c" x="397.5" y="58.5" width="15" height="15"/>
<text x="417" y="69.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Curtain System</text>
<use href="#vecglyphGrid2X2" stroke="#396f9c" x="397.5" y="78.5" width="15" height="15"/>
<text x="417" y="89.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Curtain Grid</text>
<use href="#vecglyphColumns3" stroke="#396f9c" x="397.5" y="98.5" width="15" height="15"/>
<text x="417" y="109.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Mullion</text>
<rect x="491" y="57" width="1" height="62" fill="#d6d7d9" rx="0"/>
<rect x="491" y="119" width="76" height="16" fill="#eee" rx="0"/>
<text x="529" y="130.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="middle">Circulation</text>
<use href="#vecglyphFence" stroke="#396f9c" x="498.5" y="58.5" width="15" height="15"/>
<text x="518" y="69.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Railing ▾</text>
<use href="#vecglyphTriangleRight" stroke="#666" x="498.5" y="78.5" width="15" height="15"/>
<text x="518" y="89.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Ramp</text>
<use href="#vecglyphChartNoAxesColumnIncreasing" stroke="#666" x="498.5" y="98.5" width="15" height="15"/>
<text x="518" y="109.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Stair</text>
<rect x="567" y="57" width="1" height="62" fill="#d6d7d9" rx="0"/>
<rect x="567" y="119" width="111" height="16" fill="#eee" rx="0"/>
<text x="622.5" y="130.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="middle">Model</text>
<use href="#vecglyphType" stroke="#396f9c" x="574.5" y="58.5" width="15" height="15"/>
<text x="594" y="69.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Model Text</text>
<use href="#vecglyphSpline" stroke="#396f9c" x="574.5" y="78.5" width="15" height="15"/>
<text x="594" y="89.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Model Line</text>
<use href="#vecglyphGroup" stroke="#396f9c" x="574.5" y="98.5" width="15" height="15"/>
<text x="594" y="109.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Model Group ▾</text>
<rect x="678" y="57" width="1" height="62" fill="#d6d7d9" rx="0"/>
<rect x="678" y="119" width="220" height="16" fill="#eee" rx="0"/>
<text x="788" y="130.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="middle">Room &amp; Area ▾</text>
<use href="#vecglyphBox" stroke="#999" x="685.5" y="58.5" width="15" height="15"/>
<text x="705" y="69.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Room</text>
<use href="#vecglyphSplit" stroke="#396f9c" x="685.5" y="78.5" width="15" height="15"/>
<text x="705" y="89.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Room Separator</text>
<use href="#vecglyphTag" stroke="#396f9c" x="685.5" y="98.5" width="15" height="15"/>
<text x="705" y="109.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Tag Room ▾</text>
<use href="#vecglyphSquareDashed" stroke="#b27c18" x="791.5" y="58.5" width="15" height="15"/>
<text x="811" y="69.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Area ▾</text>
<use href="#vecglyphPenLine" stroke="#999" x="791.5" y="78.5" width="15" height="15"/>
<text x="811" y="89.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Area Boundary</text>
<use href="#vecglyphTag" stroke="#b27c18" x="791.5" y="98.5" width="15" height="15"/>
<text x="811" y="109.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Tag Area ▾</text>
<rect x="898" y="57" width="1" height="62" fill="#d6d7d9" rx="0"/>
<rect x="898" y="119" width="144" height="16" fill="#eee" rx="0"/>
<text x="970" y="130.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="middle">Opening</text>
<use href="#vecglyphPickaxe" stroke="#465968" x="910.5" y="64.5" width="27" height="27"/>
<text x="924" y="104.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="middle">By Face</text>
<use href="#vecglyphPanelTop" stroke="#465968" x="949.5" y="64.5" width="27" height="27"/>
<text x="963" y="104.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="middle">Shaft</text>
<use href="#vecglyphPanelLeft" stroke="#396f9c" x="983.5" y="58.5" width="15" height="15"/>
<text x="1003" y="69.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Wall</text>
<use href="#vecglyphMoveVertical" stroke="#396f9c" x="983.5" y="78.5" width="15" height="15"/>
<text x="1003" y="89.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Vertical</text>
<use href="#vecglyphDoorOpen" stroke="#396f9c" x="983.5" y="98.5" width="15" height="15"/>
<text x="1003" y="109.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Dormer</text>
<rect x="1042" y="57" width="1" height="62" fill="#d6d7d9" rx="0"/>
<rect x="1042" y="119" width="68" height="16" fill="#eee" rx="0"/>
<text x="1076" y="130.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="middle">Datum</text>
<use href="#vecglyphAlignVerticalJustifyCenter" stroke="#999" x="1048.5" y="58.5" width="15" height="15"/>
<text x="1068" y="69.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Level</text>
<use href="#vecglyphGrid2X2" stroke="#999" x="1048.5" y="78.5" width="15" height="15"/>
<text x="1068" y="89.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Grid</text>
<rect x="1110" y="57" width="1" height="62" fill="#d6d7d9" rx="0"/>
<rect x="1110" y="119" width="122" height="16" fill="#eee" rx="0"/>
<text x="1171" y="130.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="middle">Work Plane</text>
<use href="#vecglyphGrid3X3" stroke="#465968" x="1117.5" y="64.5" width="27" height="27"/>
<text x="1131" y="104.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="middle">Set</text>
<use href="#vecglyphChevronDown" stroke="#35363b" x="1126.5" y="107.5" width="9" height="9"/>
<use href="#vecglyphPanelTop" stroke="#396f9c" x="1152.5" y="58.5" width="15" height="15"/>
<text x="1172" y="69.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Show</text>
<use href="#vecglyphDraftingCompass" stroke="#aaa" x="1152.5" y="78.5" width="15" height="15"/>
<text x="1172" y="89.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Ref Plane</text>
<use href="#vecglyphSquare" stroke="#287448" x="1152.5" y="98.5" width="15" height="15"/>
<text x="1172" y="109.6594" xml:space="preserve" fill="#252528" font-size="10.7" font-weight="400" text-anchor="start">Viewer</text>
<rect x="0" y="136" width="1232" height="25" fill="#ccd3dc" rx="0"/>
<rect x="214" y="137" width="136" height="24" fill="white" rx="0"/>
<use href="#vecglyphBox" stroke="#006bb9" x="224" y="142" width="14" height="14"/>
<text x="249" y="153.446" xml:space="preserve" fill="#252528" font-size="13" font-weight="700" text-anchor="start">{3D}</text>
<use href="#vecglyphX" stroke="#35363b" x="329" y="143" width="12" height="12"/>
<rect x="212" y="161" width="1020" height="462" fill="#fff" rx="0"/>
<rect x="0" y="136" width="212" height="489" fill="#f8f9fa" rx="0"/>
<rect x="210" y="136" width="2" height="489" fill="#adb6c2" rx="0"/>
<rect x="0" y="136" width="210" height="26" fill="#d9dfe6" rx="0"/>
<text x="8" y="153.446" xml:space="preserve" fill="#252528" font-size="13" font-weight="700" text-anchor="start">Properties</text>
<use href="#vecglyphX" stroke="#35363b" x="191" y="143" width="12" height="12"/>
<use href="#vecglyphBox" stroke="#637789" x="12.5" y="169.5" width="29" height="29"/>
<text x="58" y="188.446" xml:space="preserve" fill="#252528" font-size="13" font-weight="400" text-anchor="start">3D View</text>
<rect x="0" y="205" width="210" height="20" fill="#ededed" rx="0"/>
<text x="6" y="218.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">3D View: {3D}     ▾</text>
<use href="#vecglyphCopy" stroke="#006bb9" x="138" y="209" width="12" height="12"/>
<text x="155" y="218.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">Edit Type</text>
<rect x="1" y="226" width="209" height="19" fill="#dfe1e4" rx="0"/>
<text x="8" y="239.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="700" text-anchor="start">Graphics</text>
<text x="6" y="257.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">View Scale</text>
<text x="117" y="257.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">1 : 100</text>
<rect x="0" y="263" width="210" height="1" fill="#d9dce0" rx="0"/>
<text x="6" y="276.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">Detail Level</text>
<text x="117" y="276.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">Fine</text>
<rect x="0" y="282" width="210" height="1" fill="#d9dce0" rx="0"/>
<text x="6" y="295.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">Parts Visibility</text>
<text x="117" y="295.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">Show Original</text>
<rect x="0" y="301" width="210" height="1" fill="#d9dce0" rx="0"/>
<rect x="114" y="303" width="89" height="16" fill="#e4e7e9" rx="2"/>
<text x="6" y="314.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">Visibility/Graphics…</text>
<text x="144" y="314.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">Edit…</text>
<rect x="0" y="320" width="210" height="1" fill="#d9dce0" rx="0"/>
<rect x="114" y="322" width="89" height="16" fill="#e4e7e9" rx="2"/>
<text x="6" y="333.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">Graphic Display…</text>
<text x="144" y="333.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">Edit…</text>
<rect x="0" y="339" width="210" height="1" fill="#d9dce0" rx="0"/>
<text x="6" y="352.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">Discipline</text>
<text x="117" y="352.762" xml:space="preserve" fill="#252528" font-size="11" font-weight="400" text-anchor="start">Architectural</text>
<rect x="0" y="358" width="210" height="1" fill="#d9dce0" rx="0"/>
<rect x="110" y="245" width="1" height="114" fill="#d5d9de" rx="0"/>
<rect x="150" y="364" width="54" height="18" fill="#e6e6e6" rx="2"/>
<text x="161" y="376.762" xml:space="preserve" fill="#929292" font-size="11" font-weight="400" text-anchor="start">Apply</text>
<rect x="0" y="386" width="210" height="26" fill="#d9dfe6" rx="0"/>
<text x="8" y="403.446" xml:space="preserve" fill="#252528" font-size="13" font-weight="700" text-anchor="start">Project Browser - Atrium</text>
<use href="#vecglyphX" stroke="#35363b" x="191" y="393" width="12" height="12"/>
<use href="#vecglyphHouse" stroke="#006bb9" x="6" y="416" width="14" height="14"/>
<use href="#vecglyphBox" stroke="#606169" x="28" y="416" width="14" height="14"/>
<use href="#vecglyphFileText" stroke="#606169" x="50" y="416" width="14" height="14"/>
<use href="#vecglyphTable" stroke="#606169" x="72" y="416" width="14" height="14"/>
<use href="#vecglyphTag" stroke="#606169" x="94" y="416" width="14" height="14"/>
<use href="#vecglyphBookOpen" stroke="#606169" x="116" y="416" width="14" height="14"/>
<use href="#vecglyphLink" stroke="#606169" x="138" y="416" width="14" height="14"/>
<rect x="5" y="437" width="199" height="21" fill="#d5d7db" rx="0"/>
<rect x="6" y="438" width="197" height="19" fill="white" rx="0"/>
<use href="#vecglyphSearch" stroke="#606169" x="12" y="441" width="12" height="12"/>
<text x="33" y="450.762" xml:space="preserve" fill="#606169" font-size="11" font-weight="400" text-anchor="start">Search</text>
<use href="#vecglyphChevronDown" stroke="#606169" x="8" y="464" width="12" height="12"/>
<text x="28" y="474.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="start">Views (all)</text>
<use href="#vecglyphChevronDown" stroke="#606169" x="25" y="484" width="12" height="12"/>
<text x="45" y="494.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="start">Floor Plans</text>
<use href="#vecglyphFileText" stroke="#606169" x="48" y="504" width="12" height="12"/>
<text x="68" y="514.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="start">Level 1</text>
<use href="#vecglyphFileText" stroke="#606169" x="48" y="524" width="12" height="12"/>
<text x="68" y="534.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="start">Level 2</text>
<use href="#vecglyphChevronDown" stroke="#606169" x="25" y="544" width="12" height="12"/>
<text x="45" y="554.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="start">3D Views</text>
<rect x="42" y="561" width="159" height="18" fill="#e7eff7" rx="0"/>
<use href="#vecglyphBox" stroke="#606169" x="48" y="564" width="12" height="12"/>
<text x="68" y="574.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="700" text-anchor="start">{3D}</text>
<use href="#vecglyphChevronRight" stroke="#606169" x="25" y="584" width="12" height="12"/>
<text x="45" y="594.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="start">Elevations</text>
<use href="#vecglyphChevronRight" stroke="#606169" x="8" y="604" width="12" height="12"/>
<text x="28" y="614.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="start">Sheets (all)</text>
<defs>
<linearGradient id="as-glazing" x1="0" y1="0" x2=".28" y2="1">
<stop stop-color="#284058"/>
<stop offset=".4" stop-color="#49667a"/>
<stop offset="1" stop-color="#accad6"/>
</linearGradient>
<clipPath id="as-vp">
<rect x="213" y="161" width="1019" height="441"/>
</clipPath>
</defs>
<g clip-path="url(#as-vp)">
<g data-part="building" transform="translate(711 380)">
</g>
<g data-part="navigation" opacity=".55">
<ellipse cx="1171" cy="229" rx="47" ry="19" stroke="#bdc3cc" stroke-width="6" fill="none"/>
<g data-part="compass" >
</g>
<g data-part="viewcube" transform="translate(1171 215)">
</g>
<g data-part="home" opacity="0">
<use href="#vecglyphHouse" stroke="#35363b" x="1116.5" y="172.5" width="15" height="15"/>
<use href="#vecglyphChevronDown" stroke="#35363b" x="1207.5" y="237.5" width="13" height="13"/>
</g>
</g>
</g>
<rect x="1190" y="269" width="34" height="140" fill="#e5e9ee" rx="5"/>
<use href="#vecglyphHand" stroke="#4d687f" x="1197.5" y="277.5" width="19" height="19"/>
<use href="#vecglyphZoomIn" stroke="#4d687f" x="1197.5" y="310.5" width="19" height="19"/>
<use href="#vecglyphOrbit" stroke="#4d687f" x="1197.5" y="343.5" width="19" height="19"/>
<use href="#vecglyphBox" stroke="#4d687f" x="1197.5" y="376.5" width="19" height="19"/>
<rect x="212" y="602" width="1020" height="23" fill="#f0f1f4" rx="0"/>
<text x="227" y="617.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="start">1 : 100</text>
<use href="#vecglyphGrid3X3" stroke="#606169" x="293.5" y="606.5" width="15" height="15"/>
<use href="#vecglyphBox" stroke="#006bb9" x="324.5" y="606.5" width="15" height="15"/>
<use href="#vecglyphSun" stroke="#606169" x="355.5" y="606.5" width="15" height="15"/>
<use href="#vecglyphMaximize" stroke="#006bb9" x="386.5" y="606.5" width="15" height="15"/>
<use href="#vecglyphEye" stroke="#606169" x="417.5" y="606.5" width="15" height="15"/>
<use href="#vecglyphLock" stroke="#006bb9" x="448.5" y="606.5" width="15" height="15"/>
<use href="#vecglyphLayers" stroke="#606169" x="479.5" y="606.5" width="15" height="15"/>
<rect x="0" y="626" width="1232" height="20" fill="#e2e7ea" rx="0"/>
<text x="7" y="640.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="start">Click to select, TAB for alternates, CTRL adds, SHIFT unselects.</text>
<text x="927" y="640.104" xml:space="preserve" fill="#252528" font-size="12" font-weight="400" text-anchor="start">Main Model</text>
</svg>`,
  teamsicon: `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 48 48" font-family="Inter,Arial,sans-serif">
<g transform="translate(0 0) scale(1)">
<circle cx="39" cy="12" r="6" fill="#5554ba"/>
<rect x="30" y="21" width="17" height="16" fill="#5054b1" rx="3"/>
<circle cx="39" cy="33" r="8" fill="#5054b1"/>
<circle cx="25" cy="10" r="8" fill="url(#vecpaint7)"/>
<circle cx="25" cy="32" r="12" fill="#6568d8"/>
<rect x="13" y="21" width="24" height="14" fill="url(#vecpaint8)" rx="4"/>
<rect x="1" y="13" width="24" height="24" fill="url(#vecpaint9)" rx="3"/>
<text x="13" y="31.156" xml:space="preserve" fill="white" font-size="18" font-weight="700" text-anchor="middle">T</text>
</g>
</svg>`,
  outlookicon: `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 48 48" font-family="Inter,Arial,sans-serif">
<g transform="translate(0 0) scale(1)">
<rect x="12" y="3" width="31" height="39" fill="#106bc1" rx="4"/>
<rect x="12" y="5" width="30" height="7" fill="#164e99" rx="2"/>
<rect x="13" y="12" width="10" height="10" fill="#42caed" rx="0"/>
<rect x="23" y="12" width="10" height="10" fill="#2296e8" rx="0"/>
<rect x="33" y="12" width="10" height="10" fill="#166eb7" rx="0"/>
<rect x="13" y="22" width="10" height="10" fill="#25a6ed" rx="0"/>
<rect x="23" y="22" width="10" height="10" fill="#0270c5" rx="0"/>
<rect x="33" y="22" width="10" height="10" fill="#1057a3" rx="0"/>
<rect x="10" y="25" width="37" height="20" fill="#1580d8" rx="3"/>
<path d="M10 23L45 44H12Z" fill="#45b8eb"/>
<rect x="0" y="13" width="24" height="24" fill="url(#vecpaint10)" rx="3"/>
<text x="12" y="30.814" xml:space="preserve" fill="white" font-size="17" font-weight="700" text-anchor="middle">O</text>
</g>
</svg>`,
  reviticon: `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 48 48" font-family="Inter,Arial,sans-serif">
<g transform="translate(0 0) scale(1)">
<path d="M7 9L18 2H44V40L34 46H7Z" fill="#0e438c"/>
<path d="M18 2H44L34 10H7Z" fill="#71c5fa"/>
<path d="M7 9H35V46H7Z" fill="#2188d4"/>
<path d="M2 18H27V42H2Z" fill="#1056ae"/>
<text x="14" y="37.182" xml:space="preserve" fill="white" font-size="21" font-weight="700" text-anchor="middle">R</text>
</g>
</svg>`,
  cursor: `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 1440 900" font-family="Inter,Arial,sans-serif">
<g data-part="mouse" pointer-events="none">
<circle data-part="ring" r="6" opacity="0" fill="none" stroke="#38a7ff" stroke-width="3"/>
<path data-part="arrow" d="M0 0V25L7 18L12 28L17 26L12 16H22Z" fill="white" stroke="#111" stroke-width="1.8" stroke-linejoin="round"/>
</g>
</svg>`
}
const logo = '<svg viewBox="0 0 512 512"><use href="#asbmark"></use></svg>'
function pointer(w,h){
 return svgLayers.cursor.replace('</g>','<path data-part="crosshair" style="display:none" d="M-4 -13H4V-4H13V4H4V13H-4V4H-13V-4H-4Z" fill="white" stroke="#101416" stroke-width="1.7"/></g>').replace('<svg ','<svg class="vm-pointer" ').replace('1440 900',w+' '+h)
}
function setupDesktop(root,work){
 const names=work?['teams','outlook','excel']:['revit']
 const manager=work?'<div class="vm-manager">'+svgLayers.manager+'</div>':''
 const application=names.map(k=>
   '<span class="task-app '+k+'">'+svgLayers[k+'icon']+'</span>'+
   '<div class="app-window '+k+'">'+svgLayers[k]+'</div>'
 ).join('')
 const file=work?'':'<div class="revit-file">'+svgLayers.reviticon+'<span>Atrium.rvt</span></div>'
 root.insertAdjacentHTML('beforeend',
  '<span class="sandbox-dock mac-dock-item mac-running">'+logo+'</span>'+
  manager+'<div class="machine"></div>'+application+file+pointer(1440,900))
}
function setupFiles(root){
 function row(name,cls='',size=''){
   const incoming=cls==='incoming'
   return `<tr class="${cls}" ${incoming?'hidden':''}>
    <td>${name}${incoming?'<div class="meter"><i></i></div>':''}</td>
    <td>${size?'File':'Directory'}</td>
    <td class="size">${size}</td>
    <td class="status">12/18/2026</td>
    </tr>`
 }
 function pane(vm){
  return `<div class="pane">
   <b>${vm?'VIRTUAL MACHINE':'HOST'}</b>
   <div class="frow"><button>Up</button>
    <input readonly value="${vm?'/home/user/Documents':'C:\\Users\\User\\Documents'}"><button>Go</button></div>
   <div class="ft-table"><table>
    <thead><tr><th>Name</th><th>Type</th><th>Size ▾</th><th>Modified ▾</th></tr></thead>
    <tbody>
     ${row('Projects',vm?'incoming':'source')}
     ${row('Reports')}
     ${vm?row('Readme.md','','4 KB'):row('Notes.txt','','2 KB')}
    </tbody>
   </table></div>
   <div class="frow"><input readonly placeholder="Search folder">
    <button class="send-button" disabled>${vm?'Save to host':'Send to VM'}</button></div>
  </div>`
 }
 root.insertAdjacentHTML('beforeend',`<div class="file-window" inert>
   <div class="ft-title">${logo} File transfer<span>─ □ ×</span></div>
   <div class="panes">${pane(false)}${pane(true)}</div>
   <div class="frow history"><button>Show hidden and dot files</button><button>⋯</button><button>Close</button></div>
  </div>${pointer(860,358)}`)
}
setupDesktop(document.querySelector('.vm-demo.creative-vm'),false)
const hostDevice=document.querySelector('.vm-demo.work')
hostDevice.innerHTML='<div class="laptop">'+notebook()+'<div class="display"></div></div>'
setupDesktop(hostDevice.querySelector('.display'),true)
const transferRoot=document.querySelector('.vm-demo.file-demo')
setupFiles(transferRoot)
fileLabels(transferRoot)
for(const app of all('.vm-demo .app-window,.vm-demo .vm-manager'))labels(app)

// house.js
// Parallel projection in model space. The visible facades face south and east.
function architecture(root) {
 const ns='http://www.w3.org/2000/svg', surfaces=[]
 function element(parent,tag,d){let obj=document.createElementNS(ns,tag);for(const k in d)obj.setAttribute(k,d[k]);parent.append(obj);return obj}
 function plane(axis,x,y,z,w,h,color,outline='#26363f',stroke=.019,container=root){
  const node=element(container,'g',{});surfaces.push({node,axis,x,y,z,cube:container!==root})
  element(node,'rect',{width:w,height:h,fill:color,stroke:outline,'stroke-width':stroke,'stroke-linejoin':'round'})
  return node
 }
 const stone=['#f9f7ef','#bbc0c0','#e5e6e1'],metal=['#3e484e','#1d2a32','#78858a'],wood=['#d0955c','#9c5c37','#edbf88']
 function block(x,y,z,w,d,h,p,container=root){
  let front=plane('s',x,y,z,w,h,p[0],'#273138',.022,container),right=plane('e',x+w,y,z,d,h,p[1],'#273138',.022,container)
  const roof=plane('t',x,y,z+h,w,d,p[2],'#444e54',.018,container)
  return [front,right,roof]
 }
 function r(p,x,y,width,height,fill){element(p,'rect',{x,y,width,height,fill})}
 function glazing(side,x,y,z,w,h,n){
  let p=plane(side,x,y,z,w,h,'url(#as-glazing)','#142632',.05)
  for(let j=0;j<n;j++){
   let X=j*w/n
   if(j%3===1)r(p,X,0,w/n,h,'#fff2')
   if(j%3===0)r(p,X+.12,.12,.16,h-.24,'#f7f0ca44')
   r(p,X,0,.072,h,'#202f37')
   r(p,X+.07,0,.03,h,'#e3ebef')
  }
  r(p,0,h-.28,w,.26,'#0b12194d');r(p,0,.13,w,.06,'#1e2d37');r(p,0,h-.76,w,.047,'#374349')
 }
 function screen(x,y,z,w,d,h){
  let [s,e]=block(x,y,z,w,d,h,wood)
  for(let i=.11;i<w-.015;i+=.16)r(s,i,0,.04,h,'#754329')
  for(let i=.07;i<d-.01;i+=.16)r(e,i,0,.04,h,'#653820')
 }
 function garden(x,y,w,d,z){
  block(x,y,z,w,d,.37,stone)
  for(let j=0;j<Math.round(w/.24);j++){
   const dx=x+.125+j*.24,h=.2+.13*Math.sin(j*4.83)
   block(dx-.09,y+.15,z+.38,.215,d-.28,h,['#739052','#3b6146',j%3?'#9eb475':'#b4c88d'])
  }
 }
 block(-8,-5.8,-.48,16,11.6,.45,['#a2aa9d','#848e88','#c0d0af'])
 plane('t',-7.95,-4.05,.01,14,8.9,'#78867969','none')
 block(-6.9,-4.8,0,13.75,9.6,.23,['#aaa99f','#868985','#dddbd1'])
 for(let j=-6;j<7;j++)plane('t',j,-4.79,.232,.017,9.56,'#99998f','none')
 for(let j=-4;j<=4;j++)plane('t',-6.89,j,.233,13.7,.017,'#99998f','none')
 block(-5.95,-3.1,.24,11.9,7.1,.31,stone)
 block(-5.42,-2.31,.56,10.84,5.96,2.94,metal)
 glazing('s',-5.41,-2.32,.59,10.82,2.9,10)
 glazing('e',5.44,-2.29,.59,5.89,2.9,5)
 screen(-5.52,-2.49,.56,2.58,.26,2.97)
 screen(1.71,-2.47,.56,1.27,.24,2.97)
 block(-.51,-2.51,.57,1.38,.27,2.85,metal)
 plane('s',-.38,-2.52,.63,1.13,2.66,'#ac6947')
 plane('s',.5,-2.53,1.4,.048,.91,'#e4cdb5')
 for(let x of [-5.73,-2.78,3.05,5.55])block(x,-2.97,.55,.13,.13,3.02,metal)
 for(let i=0;i<3;i++)block(-1.63,-4.43+i*.43,.235,3.2,.44,(i+1)*.103,stone)
 garden(-5.79,-3.86,3.55,.71,.24);garden(2.24,-3.83,3.53,.68,.24)
 block(-6.24,-3.36,3.5,12.48,7.75,.42,stone)
 block(-5.55,-1.49,3.93,10.56,5.39,2.64,metal)
 glazing('s',-5.53,-1.50,3.95,10.52,2.56,10)
 glazing('e',5.03,-1.47,3.96,5.32,2.56,5)
 screen(3.18,-1.77,3.94,2.04,1.46,2.67)
 screen(-1.78,-1.72,3.93,1.33,.32,2.67)
 for(let j=0;j<9;j++)block(-5.58+j*.293,-2.05,3.94,.068,.49,2.69,wood)
 let rail=plane('s',-6.1,-3.24,3.94,12.2,.93,'#95c7da54','#374859',.03)
 for(let j=0;j<13;j++)r(rail,j*1.01,0,.029,.93,'#4e5e64')
 plane('e',6.1,-3.24,3.94,7.43,.93,'#99bace59')
 block(-6.12,-3.28,4.87,12.24,.068,.06,metal);block(6.08,-3.22,4.87,.06,7.4,.06,metal)
 block(-5.92,-2.17,6.56,11.68,6.35,.14,metal)
 block(-6.04,-2.28,6.7,11.91,6.57,.35,stone)
 plane('t',-5.8,-2.04,7.056,11.43,6.09,'#bcc1be')
 for(let j=0;j<3;j++)block(-3.8+j*1.38,.19,7.07,1.29,2.42,.14,['#61696b','#343f46','#7998ac'])
 block(3.15,1.25,7.06,1.1,1.66,.81,metal)
 block(3.09,1.19,7.87,1.22,1.78,.1,stone)
 const cube=root.parentNode.querySelector('[data-part="viewcube"]')
 let [front,side,top]=block(-.5,-.5,-.5,1,1,1,['#fcfcfc','#ccd2d9','#f7faff'],cube)
 for(let [p,name] of [[front,'FRONT'],[side,'RIGHT'],[top,'TOP']])element(p,'text',{x:'.5',y:'-.425',transform:'scale(1 -1)','font-size':'.22','text-anchor':'middle',fill:'#334150'}).textContent=tr(name)
 const compass=root.parentNode.querySelector('[data-part="compass"]')
 const points=Array.from(tr('NESW'),name=>{const e=element(compass,'text',{'font-size':9,'text-anchor':'middle',fill:'#515c68'});e.textContent=name;return e})
 let last
 return function orbit(a,pitch){
  const state=a+':'+pitch;if(last===state)return;last=state
  const C=Math.cos(a),S=Math.sin(a),H=Math.sin(pitch),V=Math.cos(pitch)
  points.forEach((e,i)=>{const angle=a+i*Math.PI/2;e.setAttribute('x',1171+47*Math.sin(angle));e.setAttribute('y',232-19*Math.cos(angle))})
  for(const {node,axis,x,y,z,cube} of surfaces){
   const scale=cube?32:27.5
   const u=[C,S*H],v=[S,-C*H],w=[0,-V]
   const m=[...(axis==='e'?v:u),...(axis==='t'?v:w),x*C+y*S,(x*S-y*C)*H-(z-(cube?0:3.5))*V]
   node.setAttribute('transform','matrix('+m.map(n=>(n*scale).toFixed(3)).join(' ')+')')
  }
 }
}

// workbook.js
// Edit the budget and quote in one place. Rows, totals and chart share these values.
function printCosts(root){
 const items=[
  ['Box sleeves',4200,3800],
  ['Insert cards',2400,2200],
  ['Labels',1500,1400],
  ['Proofs',900,850]
 ]
 const totals=items.reduce((sum,row)=>['Total',sum[1]+row[1],sum[2]+row[2]],['Total',0,0])
 let sheet=part(root,'worksheet')
 const costs=sheet,green='#107c41',ink='#202e39'
 const cols=[0,41,82,304,447,594,750,789,877,965,1053,1141,1214]
 const y=i=>247+(i-1)*28
 function el(tag,attrs,parent=sheet){
  const item=document.createElementNS('http://www.w3.org/2000/svg',tag)
  for(const [k,v] of Object.entries(attrs))item.setAttribute(k,v)
  parent.append(item);return item
 }
 function rect(x,y,width,height,fill,stroke='none',border=1){
  return el('rect',{x,y,width,height,fill,stroke,'stroke-width':border})
 }
 function text(value,x,y,size=16,color=ink,bold=false,align='start',parent=sheet){
  const label=el('text',{x,y:y+size*.34,'text-anchor':align,'font-size':size,'font-weight':bold?700:400,fill:color},parent)
  label.textContent=tr(value);return label
 }
 const money=n=>'$'+n.toLocaleString('en-US')
 rect(0,221,1214,26,'#f2f4f5')
 rect(0,247,41,366,'#f2f4f5')
 const col=rect(447,221,147,26,'#d1e8d8'),row=rect(0,y(6),41,28,'#d1e8d8')
 for(let i=1;i<cols.length-1;i++){
  rect(cols[i],221,1,392,'#e1e4e5')
  text(String.fromCharCode(64+i),(cols[i]+cols[i+1])/2,234,14,ink,false,'middle')
 }
 for(let i=1;i<=13;i++){
  rect(0,y(i),1214,1,'#e1e4e5')
  text(i,20,y(i)+14,14,ink,false,'middle')
 }
 rect(82,y(2),668,56,'#123f39')
 text('Pulse  /  '+tr('Print costs'),95,y(2)+28,26,'white',true)
 text('NOV 2026',735,y(2)+28,14,'#c2e8d9',true,'end')
 rect(82,y(5),668,28,green)
 text('Item',94,y(5)+14,16,'white',true)
 ;['Budget','Quote','Savings'].forEach((s,j)=>text(s,cols[4+j]-13,y(5)+14,16,'#fff',true,'end'))
 ;[...items,totals].forEach(([name,budget,quote],i)=>{
  const top=y(i+6),total=i===4
  rect(82,top,668,28,total?'#c6e6d4':i%2?'#fff':'#ecf5f1')
  if(total)rect(82,top,668,2,green)
  text(name,94,top+14,16,ink,total)
  ;[budget,quote,budget-quote].forEach((v,j)=>text(money(v),cols[j+4]-13,top+14,17,j===2?green:ink,total,'end'))
 })
 // Clustered column chart, with a common baseline and scale.
 rect(771,267,425,276,'white','#ccd2d2')
 text('Budget vs. quote',981,294,19,ink,false,'middle')
 const axis=Math.ceil(Math.max(...items.flatMap(row=>row.slice(1)))/1000)*1000
 for(let i=0;i<=5;i++){
  const line=464-29*i
  rect(846,line,330,1,'#dde1e3')
  text(money(i*axis/5),838,line,12,'#64727c',false,'end')
 }
 const colors=['#15617b','#38a378']
 items.forEach(([label,b,q],i)=>{
  const x=885+82*i
  for(const [j,value] of [b,q].entries()){
   const h=145*value/axis
   rect(x-20+j*21,464-h,19,h,colors[j])
  }
  text(['Sleeves','Cards','Labels','Proofs'][i],x,481,13,ink,false,'middle')
 })
 ;['Budget','Quote'].forEach((s,i)=>{rect(903+i*93,511,12,12,colors[i]);text(s,921+i*93,517,14)})
 const outline=rect(447,y(6),147,28,'none',green,2.6)
 const handle=rect(591,y(6)+25,7,7,green,'white')
 // Supplier entries reference the same quote amounts as the cost summary.
 sheet=part(root,'vendor-sheet')
 const vendors=sheet,columns=[0,41,82,332,567,721,881,1035,1159,1214]
 rect(0,221,1214,26,'#f2f4f5')
 rect(0,247,41,366,'#f2f4f5')
 const vendorCol=rect(721,221,160,26,'#d1e8d8'),vendorRow=rect(0,y(6),41,28,'#d1e8d8')
 for(let i=1;i<columns.length-1;i++){
  rect(columns[i],221,1,392,'#e1e4e5')
  text(String.fromCharCode(64+i),(columns[i]+columns[i+1])/2,234,14,ink,false,'middle')
 }
 for(let i=1;i<=13;i++){rect(0,y(i),1214,1,'#e1e4e5');text(i,20,y(i)+14,14,ink,false,'middle')}
 rect(82,y(2),953,56,'#123f39')
 text('Pulse  /  '+tr('Suppliers'),95,y(2)+28,26,'white',true)
 text('NOV 2026',1020,y(2)+28,14,'#c2e8d9',true,'end')
 rect(82,y(5),953,28,green)
 ;['Supplier','Item','Quote ID','Lead time','Quote'].forEach((label,i)=>text(label,i===4?1021:columns[i+2]+12,y(5)+14,17,'white',true,i===4?'end':'start'))
 const sources=[['Alder Print','AP-418','5 days'],['Alder Print','AP-418','5 days'],['Oak Street Labels','OS-761','3 days'],['Alder Print','AP-418','1 day']]
 sources.forEach(([supplier,id,days],i)=>{
  const top=y(i+6)
  rect(82,top,953,28,i%2?'white':'#ecf5f1')
  ;[supplier,items[i][0],id,days].forEach((v,j)=>text(v,columns[j+2]+12,top+14,17,ink))
  text(money(items[i][2]),1021,top+14,17,ink,false,'end')
 })
 rect(82,y(10),953,28,'#c6e6d4');rect(82,y(10),953,2,green)
 text('Total',94,y(10)+14,17,ink,true)
 text(money(totals[2]),1021,y(10)+14,17,ink,true,'end')
 const vendorOutline=rect(721,y(6),160,28,'none',green,2.6)
 const vendorHandle=rect(878,y(6)+25,7,7,green,'white')
 sheet=costs
 const name=text('D6',16,201,14,ink,false,'start',part(root,'name-box'))
 const formula=text(items[0][2],293,201,15,ink,false,'start',part(root,'formula-bar'))
 let current=''
 return function select(cell){
  if(cell===current)return
  current=cell
  const vendor=cell==='E6'||cell==='F10'
  show(vendors,vendor);show(costs,!vendor)
  show(part(root,'cost-tabs'),!vendor);show(part(root,'vendor-tabs'),vendor)
  if(vendor){
   const total=cell==='F10',top=y(total?10:6),x=total?881:721,width=total?154:160
   for(const e of [vendorCol,vendorOutline]){e.setAttribute('x',x);e.setAttribute('width',width)}
   for(const e of [vendorRow,vendorOutline])e.setAttribute('y',top)
   vendorHandle.setAttribute('x',x+width-3);vendorHandle.setAttribute('y',top+25)
   name.textContent=cell;formula.textContent=total?'=SUM(F6:F9)':tr(sources[0][2])
   return
  }
  const c=cell==='E10'?5:4,r=cell==='D6'?6:10
  const x=cols[c],width=cols[c+1]-x
  for(const e of [col,outline]){e.setAttribute('x',x);e.setAttribute('width',width)}
  for(const e of [row,outline])e.setAttribute('y',y(r))
  handle.setAttribute('x',x+width-3);handle.setAttribute('y',y(r)+25)
  name.textContent=cell
  formula.textContent=cell==='E10'?'=C10-D10':cell==='D10'?'=SUM(D6:D9)':String(items[0][2])
 }
}

// Personal Safari window. The player sits in normal HTML for native inline playback on Safari.
function personalPage(){
 const glyph=(k,x,y,z=23)=>'<use href="#vecglyph'+k+'" x="'+(x-z/2)+'" y="'+(y-z/2)+'" width="'+z+'" height="'+z+'" stroke="#282932"/>'
 const videos=[
  ['Pip spots','the camera','Pip at Home','0:12'],
  ['The paper','bag returns','Pip at Home','0:18'],
  ['Kitchen','patrol','Pip at Home','1:09'],
  ['Where is','my dinner?','Pip at Home','0:25']
 ].map(([a,b,n,d],i)=>`<g transform="translate(840 ${178+i*126})">
 <clipPath id="rec-${i}"><rect width="181" height="103" rx="11"/></clipPath>
 <g clip-path="url(#rec-${i})">
 ${pipCard(i)}
 <rect x="123" y="75" width="53" height="23" rx="4" fill="#151515c9"/><text x="149" y="92" font-size="15" fill="white" text-anchor="middle">${d}</text></g>
 <g font-size="18" font-weight="700"><text x="194" y="23">${a}</text><text x="194" y="47">${b}</text></g><text x="194" y="75" fill="#606060" font-size="16">${n}</text>${glyph('Ellipsis',358,16,17)}</g>`).join('')
 return `<div class="safari-window" aria-hidden="true"><svg viewBox="0 0 1232 720">${pipArt()}
 <rect width="1232" height="720" fill="#fff"/><rect width="1232" height="66" fill="#ebebef"/>
 <circle cx="27" cy="33" r="8" fill="#ff6159"/><circle cx="54" cy="33" r="8" fill="#fdbf35"/><circle cx="81" cy="33" r="8" fill="#28c840"/>
 ${glyph('PanelLeft',129,33)}${glyph('ChevronLeft',194,33)}${glyph('ChevronRight',235,33)}
 <rect x="297" y="12" width="638" height="42" rx="12" fill="#fff"/>${glyph('PanelTop',320,33,19)}
 <text x="616" y="39" font-size="18" text-anchor="middle">youtube.com</text>
 <path d="M915 28a8 8 0 1 0 2 8M915 22v7h-7" fill="none" stroke="#333" stroke-width="2"/>
 ${glyph('Share',1080,33)}${glyph('Plus',1137,33)}${glyph('Copy',1194,33)}
 ${glyph('Menu',34,108,28)}
 <rect x="75" y="91" width="49" height="34" fill="#ff0033" rx="10"/><path fill="white" d="M95 99L110 108L95 117Z"/>
 <text x="130" y="119" font-size="30" font-weight="700" letter-spacing="-1.7" textLength="101" lengthAdjust="spacingAndGlyphs">YouTube</text>
 <rect x="325" y="86" width="544" height="44" rx="22" stroke="#c7c7ca" fill="white" stroke-width="1.5"/>
 <path d="M807 86v44" stroke="#c7c7ca"/><text x="347" y="115" font-size="20" fill="#777">Search</text>${glyph('Search',837,108,25)}
 <circle cx="903" cy="108" r="22" fill="#f2f2f2"/><path d="M897 109v-7a6 6 0 0 1 12 0v7a6 6 0 0 1-12 0"/><path d="M893 109a10 10 0 0 0 20 0m-10 10v4" fill="none" stroke="#111" stroke-width="2"/>
 <rect x="984" y="88" width="108" height="40" rx="20" fill="#f2f2f2"/>${glyph('Plus',1006,108,21)}<text x="1023" y="115" font-size="17">Create</text>
 ${glyph('Bell',1127,108,25)}<circle cx="1189" cy="108" r="20" fill="#6a51bf"/><text x="1189" y="115" font-size="19" text-anchor="middle" fill="#fff">A</text>
 <rect x="22" y="147" width="792" height="445.5" rx="17" fill="#161615"/>
 <text x="24" y="633" font-size="26" font-weight="700" textLength="756" lengthAdjust="spacingAndGlyphs">One Hour of Funny Cat Videos to Watch on Your Lunch Break</text>
 <circle cx="47" cy="677" r="24" fill="#f4a531"/><path d="M30 677v-15l11 6h12l11 -6v15c0 17 -34 17 -34 0" fill="#fff5d9"/>
 <text x="84" y="675" font-size="19" font-weight="700">Pip at Home</text><text x="84" y="696" font-size="15" fill="#666">82K subscribers</text>
 <rect x="248" y="654" width="126" height="44" rx="22" fill="#111"/><text x="265" y="682" font-size="17" font-weight="700" fill="white">Subscribe</text>
 <rect x="513" y="654" width="126" height="44" rx="22" fill="#eee"/><path d="M528 674h5v12h-5zm5 1c4-1 5-7 6-10 6 0 2 8 3 8h6c2 0 2 2 1 5l-3 8h-13zM613 677h-5v-12h5zm-5-1c-4 1-5 7-6 10-6 0-2-8-3-8h-6c-2 0-2-2-1-5l3-8h13z" stroke="#111" stroke-width="1.7" fill="none"/><text x="560" y="683" font-size="17">14K</text>
 <rect x="650" y="654" width="105" height="44" rx="22" fill="#eee"/>${glyph('Share',674,676,18)}<text x="693" y="682" font-size="16">Share</text>${glyph('Ellipsis',790,676,24)}
 ${videos}</svg>
 <video class="pip-film" muted playsinline preload="auto" disablepictureinpicture disableremoteplayback
   poster="/media/virtual-machines/pip-poster.webp">
  <source src="/media/virtual-machines/pip.mp4" type="video/mp4">
  <source src="/media/virtual-machines/pip.webm" type="video/webm">
 </video>
 <svg class="pip-overlay" viewBox="0 0 792 445.5" aria-hidden="true">
  <g data-part="thumbnail">
   ${pipCover()}
   <g transform="rotate(-6 219 220)" font-family="Inter,Arial,sans-serif" font-weight="1000" text-anchor="middle">
    <rect x="67" y="45" width="285" height="78" rx="13" fill="#101735"/>
    <rect x="67" y="38" width="285" height="78" rx="13" fill="#fe194a" stroke="white" stroke-width="6"/>
    <text x="209" y="99" fill="white" font-size="61" letter-spacing="-2">1 HOUR</text>
    <g stroke="#091635" stroke-width="17" stroke-linejoin="round" paint-order="stroke fill" letter-spacing="-6">
     <text x="215" y="239" textLength="377" lengthAdjust="spacingAndGlyphs" font-size="119" fill="white">FUNNY</text>
     <text x="211" y="373" textLength="363" lengthAdjust="spacingAndGlyphs" font-size="149" fill="#ffe72a">CATS</text>
    </g>
   </g>
   <rect x="647" y="385" width="131" height="47" rx="8" fill="#050509de"/>
   <text x="712" y="419" font-size="31" font-weight="700" text-anchor="middle" fill="white">1:00:00</text>
  </g>
  <g data-part="play" opacity="0">
   <rect width="792" height="446" fill="#0002"/>
   <g data-part="play-button">
    <rect x="337" y="181" width="118" height="84" rx="24" fill="#ff0033"/>
    <path d="M385 201l37 22-37 22z" fill="white"/>
   </g>
  </g>
 </svg></div>
 <div class="lunch-note" aria-hidden="true">
  <svg viewBox="0 0 508 133">
   <circle cx="57" cy="65" r="37" fill="#95849f"/>
   <text x="57" y="75" font-size="28" font-weight="600" fill="white" text-anchor="middle">MC</text>
   <use href="#vec-messages" x="65" y="73" width="35" height="35"/>
   <text x="111" y="46" font-size="25" font-weight="700">Maya Chen</text>
   <text x="111" y="80" font-size="23">Can you check Teams? We’ll lose</text>
   <text x="111" y="109" font-size="23">our print slot at 12:30.</text>
   <text x="479" y="44" font-size="18" text-anchor="end" fill="#666">Messages · now</text>
  </svg>
 </div>`
}

// The thumbnail opens a cued player. The only playback starts on the return click.
const openClip=1.82,workStart=4.05,playClip=workStart+40.42,clipEnd=playClip+5
function homeMovie(video){
 video.muted=true
 let playing=false,previous=0
 return (elapsed,active)=>{
  const reset=elapsed<previous
  previous=elapsed
  if(reset&&video.readyState)video.currentTime=0
  const run=active&&elapsed>=playClip
  if(run===playing&&!reset)return
  playing=run
  if(!run)video.pause()
  else video.play().catch(()=>{})
 }
}

function budgetReply(teams){
 const history=part(teams,'history'),reply=part(teams,'reply'),draft=part(teams,'draft')
 const placeholder=part(teams,'placeholder'),caret=part(teams,'caret'),focus=part(teams,'focus'),send=part(teams,'send')
 const decision=tr('Thanks, Maya. Go ahead with the $8,250 order.')
 part(teams,'approval').textContent=decision
 let last=-1
 return t=>{
  const editing=t>=27.26&&t<31.28
  const count=editing?Math.min(decision.length,Math.max(0,Math.floor((t-27.4-Math.min(.15,Math.max(0,t-28.36)))*decision.length/3.1))):0
  if(last!==count){
   draft.textContent=decision.slice(0,count)
   caret.setAttribute('x',450+draft.getComputedTextLength())
   last=count
  }
  show(placeholder,!editing);show(focus,editing)
  show(caret,editing&&(!count||count<decision.length||Math.floor(t*3)%2===0))
  send.setAttribute('stroke',count?'#5059bf':'#555862')
  const posted=ease(t,31.28,31.55)
  history.setAttribute('transform','translate(0 '+(-82*posted)+')')
  reply.setAttribute('opacity',posted)
 }
}

// A single Mac host and a single Work guest. All coordinates are local to the 1440 x 900 display.
function workDay(root,mac,vm,title,desktop,apps,mouse,place){
 mouse.setAttribute('preserveAspectRatio','none')
 const device=root.parentElement,manager=one(root,'.vm-manager'),dock=one(mac,'.sandbox-dock')
 const {teams:A,outlook:B,excel:C}=apps
 const select=printCosts(C.win),attachment=part(B.win,'attachment-menu'),option=part(B.win,'excel-hover')
 const menu=one(mac,'.mac-menu-left'),menuItems=one(menu,'.mac-app-menus')
 one(mac,'[title="Safari"]').classList.add('mac-running')
 root.insertAdjacentHTML('beforeend',personalPage()+'<div class="top-menu"></div><div class="vm-thumb">'+logo+'</div>')
 labels(one(root,'.safari-window'));labels(one(root,'.lunch-note'))
 const topMenu=one(root,'.top-menu'),thumb=one(root,'.vm-thumb')
 one(mac,'.mac-dock-divider').after(thumb)
 const toolbar=one(mac,'.mac-menu').cloneNode(true)
 topMenu.append(toolbar)
 const workbook=one(C.win,'svg'),footer=part(C.win,'workbook-footer')
 const cover=part(root,'thumbnail'),play=part(root,'play'),note=one(root,'.lunch-note')
 const movie=homeMovie(one(root,'.pip-film')),approve=budgetReply(A.win)
 const arrow=part(mouse,'arrow'),cross=part(mouse,'crosshair')
 let size,lastPersonal
 function measure(){
  // Temporarily remove perspective during layout so the cursor and windows use the same projection.
  const save=device.style.transform
  device.style.transform=root.style.transform='none'
  const box=root.getBoundingClientRect()
  if(!box.width){device.style.transform=save;return}
  const center=el=>{const b=el.getBoundingClientRect();return [(b.left+.5*b.width-box.left)*1440/box.width,(b.top+.5*b.height-box.top)*900/box.height]}
  size={dock:center(dock),player:center(part(root,'play-button'))}
  // Measure the full-screen position of the taskbar icons independently of animation time.
  const saved=vm.style.cssText,prev=desktop.style.cssText,prior=title.style.cssText
  const buttons=title.querySelectorAll('i')
  vm.style.cssText='top:5.89%;left:7.22%;width:85.56%;height:84%;transform:none'
  title.style.cssText='--window-scale:.8556;transform:none'
  size.green=center(buttons[2]);size.yellow=center(buttons[1])
  vm.style.cssText='top:0;left:0;width:100%;height:100%;transform:none'
  title.style.cssText='--window-scale:1;transform:translateY(2.5em)'
  size.greenTop=center(buttons[2])
  size.taskHeight=one(desktop,'.guest-taskbar').getBoundingClientRect().height*900/box.height
  title.style.cssText=prior
  desktop.style.cssText='height:96%;bottom:0'
  for(const a of Object.values(apps))a.hot=center(a.icon)
  vm.style.cssText=saved;desktop.style.cssText=prev
  root.style.transform='matrix3d(.5,0,0,0,0,.5,0,'+(-.022955/box.height)+',0,0,1,0,0,0,0,1)'
  device.style.transform=save
 }
 measure()
 if(window.ResizeObserver)new ResizeObserver(measure).observe(root)
 const win=(a,x,y,w)=>{a.x=x*14.4;a.y=36+y*8.64;a.w=w*14.4}
 const pt=(a,x,y)=>[a.x+x*a.w/1232,a.y+y*a.w/1232]

 const scene=(t,a,b)=>ease(t,a,b)
 return (elapsed,active=false)=>{
  if(!size)return
  const t=elapsed-workStart
  const notice=scene(elapsed,2.19,2.5)-scene(elapsed,5.88,6.14)
  style(note,'transform','translateX('+(104*(1-notice))+'%)')
  style(note,'opacity',String(notice))
  const openedClip=scene(elapsed,openClip,openClip+.16)
  style(cover,'opacity',String(1-openedClip))
  style(play,'opacity',String(openedClip-scene(elapsed,playClip,playClip+.12)))
  movie(elapsed,active)
  const {green,greenTop,yellow}=size
  const present=scene(t,2.04,2.41)-scene(t,38.86,39.24)
  const opened=scene(t,3.29,3.75)-scene(t,37.76,38.27)
  const full=scene(t,4.77,5.55)-scene(t,36.12,36.88)
  const focus=scene(t,4.98,6.41)-scene(t,36.32,37.54)
  const read=scene(t,26.65,27.7)-scene(t,33.3,34.65)
  const reveal=scene(t,35.12,35.48)
  const personal=t<2.04||t>39.2
  if(lastPersonal!==personal){
   menu.dataset.app=one(menu,'b').textContent=personal?'Safari':'App Sandbox'
   menuItems.replaceChildren(...(personal?['File','Edit','View','History','Bookmarks','Window','Help']:['View','Window','Help']).map(v=>{const span=document.createElement('span');span.textContent=tr(v);return span}))
   lastPersonal=personal
  }
  style(device,'transform','translate('+(-15*read)+'%,'+(6.5*focus+6*read)+'%) scale('+(1+.342*focus+.72*read)+')')
  style(manager,'opacity',String(present))
  style(manager,'transform','translate('+(size.dock[0]-720)*(1-present)/14.4+'cqw,'+(size.dock[1]-415)*(1-present)/14.4+'cqw) scale('+(.08+.92*present)+')')
  part(manager,'open').classList.toggle('hot',t>2.93&&t<3.54)
  const w=.8556+.1444*full,h=756.5+143.5*full
  style(vm,'width',100*w+'%');style(vm,'height',h/9+'%')
  style(vm,'top',5.89*(1-full)+'%');style(vm,'left',7.22*(1-full)+'%')
  style(vm,'borderRadius',(1-full)+'cqw')
  style(vm,'background',full>.9?'#060608':'#29292d')
  style(vm,'opacity',String(opened))
  style(vm,'transform','translate('+(t<4?224:255)*(1-opened)/14.4+'cqw,'+(t<4?47:421)*(1-opened)/14.4+'cqw) scale('+(.07+.93*opened)+')')
  style(title,'fontSize',(1/w)+'cqw')
  const chrome=full*36+(1-full)*44.016
  style(desktop,'height',(100*(1-chrome/h))+'%')
  // Keep the menu fixed and let the title bar follow the upper edge of the VM.
  const railY=t<26?-2.68*full:Math.max(0,2.5-3.68*(1-full))*reveal-2.68*full*(1-reveal)
  style(topMenu,'opacity',String(1-scene(t,36.58,36.88)))
  style(title,'transform','translateY('+railY+'em)')
  style(topMenu,'transform','translateY('+(-103*(1-reveal))+'%)')
  title.classList.toggle('lit',(t>4.42&&t<4.88)||(t>35.65&&t<36.22)||(t>37.42&&t<37.9))
  const minimized=scene(t,37.83,38.28)-scene(t,clipEnd-workStart-.12,clipEnd-workStart+.28)
  style(thumb,'width',4.15*minimized+'cqw')
  style(thumb,'marginRight',(-.68*(1-minimized))+'cqw')
  style(thumb,'opacity',String(minimized))
  const dims=[[A,9,3.1,81],[B,17,12.8,81]]
  for(const [a,x,y,width] of dims){
   const top=y+4.3*full
   style(a.win,'top',top+'%')
   win(a,x,top,width)
  }
  const a=scene(t,6.48,6.85),b=scene(t,10.3,10.7),c=scene(t,15.67,16.14)
  // Maximize into the Windows work area. Keep ribbon and grid proportions,
  // exposing another row above the tabs as the usable height increases.
  const max=scene(t,17.15,17.48)
  const extra=max*((h-chrome)*1232/(1440*w)-size.taskHeight*1232/1440-646)
  const left=5.1*(1-max),top=(7.9+4.3*full)*(1-max),wide=88+12*max
  win(C,left,top,wide)
  style(C.win,'left',left+'%');style(C.win,'top',top+'%');style(C.win,'width',wide+'%')
  style(C.win,'borderRadius',(.8*(1-max))+'cqw')
  workbook.setAttribute('viewBox','0 0 1232 '+(646+extra))
  footer.setAttribute('transform','translate(0 '+extra+')')
  show(part(C.win,'max-hover'),t>16.88&&t<17.18)
  show(part(C.win,'max-btn'),max<.5);show(part(C.win,'restore'),max>=.5)
  const back=t>=26.46
  style(A.win,'zIndex',back?'5':'2')
  place(A,a,(a>.5&&b<.5)||back,a>.5);place(B,b,b>=.5&&c<.5,b>.1);place(C,c,c>=.5&&!back,c>.1)
  approve(t)
  show(part(B.win,'test-message'),t<11.71);show(part(B.win,'proof'),t>=11.71)
  show(attachment,t>=13.77&&t<15.25);show(option,t>14.36)
  select(t>=24.18?'E10':t>=22.86?'D10':t>=21.74?'D6':t>=19.78?'F10':t>=18.55?'E6':'D6')
  cursor(mouse,t,[
   [-workStart,856,652],[-3.35,856,652],[-2.4,493,393],[-2.06,493,393],
   [-1.64,...size.player],[-1.32,...size.player],[-.53,1045,208],[.93,1045,208],
   [1.91,...size.dock],[2.42,...size.dock],[3.08,952,472],[3.79,952,472],
   [4.58,...green],[4.92,...green],[5.54,392,388],
   [6.31,...A.hot],[6.88,...A.hot],[7.87,...pt(A,1015,504)],[9.17,...pt(A,1015,504)],
   [10.11,...B.hot],[10.74,...B.hot],[11.52,...pt(B,429,284)],[12.12,...pt(B,429,284)],
   [13.35,...pt(B,986,316)],[13.96,...pt(B,986,316)],
   [14.57,...pt(B,857,410)],[16.14,...pt(B,857,410)],
   [17.01,1273,163],[17.39,1273,163],
   [18.39,...pt(C,269,598+extra)],[18.76,...pt(C,269,598+extra)],
   [19.62,...pt(C,948,513)],[20.78,...pt(C,948,513)],
   [21.55,...pt(C,148,598+extra)],[21.96,...pt(C,148,598+extra)],
   [22.68,...pt(C,509,513)],[23.42,...pt(C,509,513)],
   [24.05,...pt(C,653,513)],[25.65,...pt(C,653,513)],
   [26.33,...A.hot],[26.60,...A.hot],[27.18,...pt(A,524,580)],[27.36,...pt(A,524,580)],
   [27.78,...pt(A,788,525)],[30.6,...pt(A,788,525)],[31.13,...pt(A,1149,580)],[31.56,...pt(A,1149,580)],
   [32.06,...pt(A,1103,544)],[33.74,...pt(A,1103,544)],
   [34.97,66,3],[35.48,66,3],[35.91,...greenTop],[36.28,...greenTop],
   [36.93,...green],[37.59,...yellow],[38.19,...yellow],
   [38.71,287,325],[39.2,287,325],[40.23,...size.player],[40.6,...size.player],[41.42,856,652],[clipEnd-workStart+.46,856,652]
  ],[openClip-workStart,2,3.23,4.71,6.42,10.23,11.66,13.71,15.18,17.10,18.50,19.73,21.69,22.81,24.13,26.41,27.25,31.23,36.06,37.71,38.79,40.42],t<5.34||t>34.88)
  const grid=(t>19.11&&t<21.22)||(t>22.25&&t<25.91)
  show(cross,grid);show(arrow,!grid)
 }
}

// stage.js
const part=(el,k)=>el.querySelector('[data-part="'+k+'"]')
const one=(el,q)=>el.querySelector(q)
const ease=(t,a,b)=>{let u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)}
const style=(e,k,v)=>{if(e.style[k]!==v)e.style[k]=v}
const show=(el,v)=>style(el,'display',v?'':'none')
function cursor(layer,t,path,taps,mac=false){
 let x=path[0][1],y=path[0][2]
 for(let i=1;i<path.length;i++){
  let [at,u,v]=path[i],f=ease(t,path[i-1][0],at)
  x+=(u-x)*f;y+=(v-y)*f
  if(t<at)break
 }
 const hit=taps.find(s=>t>=s&&t<s+.4),p=(t-hit)/.4
 part(layer,'mouse').setAttribute('transform','translate('+x+' '+y+') scale('+(p<.27?.84:1)+')')
 const r=part(layer,'ring'),a=part(layer,'arrow')
 r.setAttribute('opacity',hit?1-p:0);r.setAttribute('r',hit?7+p*27:6)
 a.setAttribute('stroke',mac?'white':'#111');a.setAttribute('fill',mac?'#111':'white')
}
function copyDesktop(selector,prefix){
 const el=document.querySelector(selector).cloneNode(true)
 const ids=new Map()
 for(const child of el.querySelectorAll('[id]')){ids.set(child.id,prefix+child.id);child.id=prefix+child.id}
 for(const child of el.querySelectorAll('*')){
  for(const {name,value} of [...child.attributes]){
   if(value.includes('#')){let fixed=value.replace(/#([\w.-]+)/g,(m,k)=>ids.has(k)?'#'+ids.get(k):m);if(value!==fixed)child.setAttribute(name,fixed)}
  }
 }
 return el
}
function mount(root,work){
 const prefix=work?'office-':'design-'
 const mac=copyDesktop('.glass.mac .mac-scene',prefix+'mac-')
 root.prepend(mac)
 const menu=one(mac,'.mac-menu-left')
 menu.dataset.app='App Sandbox';one(menu,'b').textContent='App Sandbox'
 one(menu,'.mac-app-menus').replaceChildren(...['View','Window','Help'].map(s=>{let e=document.createElement('span');e.textContent=tr(s);return e}))
 one(mac,'.mac-clock-date').textContent=tr('Thu Nov 5');one(mac,'.mac-clock-time').textContent=tr(work?'12:10 PM':'10:24 AM')
 one(mac,'.mac-dock-divider').before(one(root,'.sandbox-dock'))
 const vm=one(root,'.machine')
 const title=copyDesktop('.glass.win .rail',prefix)
 one(title,'span').textContent=work?tr('Work'):'Windows 11'
 const desktop=copyDesktop('.glass.win .os-art',prefix)
 if(work)one(desktop,'.tray > span:last-child').firstChild.nodeValue=tr('12:10 PM')
 const bar=one(desktop,'.task-icons')
 for(const icon of root.querySelectorAll('.task-app'))bar.append(icon)
 desktop.append(...root.querySelectorAll('.app-window,.revit-file'))
 vm.append(title,desktop)
 const apps={}
 for(const name of work?['teams','outlook','excel']:['revit']){
  const win=one(vm,'.app-window.'+name),icon=one(bar,'.'+name)
  apps[name]={win,icon}
 }
 const mouse=one(root,'.vm-pointer')
 if(work)return workDay(root,mac,vm,title,desktop,apps,mouse,place)
 let size
 function measure(){
  const prev=vm.style.transform
  vm.style.transform='none'
  const box=root.getBoundingClientRect(),z=1440/box.width
  if(box.width){
   const center=el=>{let b=el.getBoundingClientRect();return [(b.left+b.width/2-box.left)*z,(b.top+b.height/2-box.top)*z]}
   for(const a of Object.values(apps)){
    a.hot=center(a.icon)
    const original=a.win.style.transform;a.win.style.transform='none'
    const b=a.win.getBoundingClientRect()
    a.x=(b.left-box.left)*z;a.y=(b.top-box.top)*z;a.w=b.width*z
    a.win.style.transform=original
   }
   size={min:center(one(title,'i:nth-child(2)')),file:work?null:center(one(desktop,'.revit-file'))}
  }
  vm.style.transform=prev
 }
 measure()
 if(window.ResizeObserver)new ResizeObserver(measure).observe(root)
 function place(a,f,active,open){
  style(a.win,'opacity',String(f))
  style(a.win,'transform',f===1?'none':'translate('+((a.hot[0]-a.x-a.w*.06)*(1-f)/a.w*100)+'%,'+((a.hot[1]-a.y-a.w*.063)*(1-f)/a.w*1232/646*100)+'%) scale('+(.12+.88*f)+')')
  a.icon.classList.toggle('running',open)
  a.icon.classList.toggle('active',active)
 }
 const orbit=architecture(part(root,'building')),a=apps.revit
 return t=>{
  if(!size)return
  const f=ease(t,1.54,1.97)-ease(t,10.5,10.89)
  place(a,f,f>.6,f>.35)
  one(root,'.revit-file').classList.toggle('selected',t>.81&&t<1.93)
  // Drag the ViewCube. Project the same orientation onto the model and cube.
  const turn=ease(t,3.05,5.8)-.70*ease(t,6.1,8.93)
  const active=ease(t,2.76,2.93)-ease(t,8.95,9.23)
  part(root,'navigation').setAttribute('opacity',.55+.45*active)
  part(root,'home').setAttribute('opacity',active)
  orbit(.29+.91*turn,.28+.16*turn)
  const at=(x,y)=>[a.x+a.w*x/1232,a.y+a.w*y/1232]
  const cube=at(1171,215),far=at(974,250),near=at(1111.9,225.5),button=at(1126,16)
  cursor(mouse,t,[[0,499,412],[.74,...size.file],[1.56,...size.file],[2.93,...cube],[3.05,...cube],[5.8,...far],[6.1,...far],[8.93,...near],[9.34,...near],[10.23,...button],[10.85,...button],[11.77,499,412]],[.86,1.09,3.05,10.41])
 }
}

// transfer.js
// The host selection enables Send to VM. The incoming row becomes a local folder.
function mountTransfer(root){
 const row=one(root,'.source'), button=one(root,'.send-button'),incoming=one(root,'.incoming')
 const meter=one(incoming,'.meter'), fill=one(meter,'i'), mouse=one(root,'.vm-pointer')
 const size=one(incoming,'.size'), status=one(incoming,'.status')
 const path=[[0,166,215],[.25,166,215],[.96,79,140],[1.46,79,140],[2.42,364,300],[3,364,300],[3.99,526,177],[5.64,526,177],[6.32,576,254]]
 return t=>{
  const selected=t>=1.05, sent=t>=2.85, done=t>=5.2, busy=sent&&t<6.16
  row.classList.toggle('selected',selected)
  row.classList.toggle('hovered',t>.78&&!selected)
  button.disabled=!selected||busy
  button.classList.toggle('hot',t>2.33&&!sent)
  button.classList.toggle('down',t>2.66&&!sent)
  incoming.hidden=!sent
  incoming.classList.toggle('progressing',busy)
  meter.hidden=!busy
  style(fill,'transform','scaleX('+ease(t,2.86,5.2)+')')
  const state=tr(busy?(done?'Completed':'Transferring'):'12/18/2026')
  if(status.textContent!==state){
   status.textContent=state
   size.textContent=busy?'48 MB':''
  }
  cursor(mouse,t,path,[1.05,2.68])
 }
}

// timeline.js
// Seconds. Each local timeline stops while out of view and resumes where it left off.
function runDemos(){
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const scenes=[
  ['.vm-demo.creative-vm',el=>mount(el,false),12,7.45],
  ['.vm-demo.work',el=>mount(el.querySelector('.display'),true),clipEnd+.5,workStart+32.5],
  ['.vm-demo.file-demo',mountTransfer,8,4.65]
 ].map(([selector,build,duration,still])=>{
   const root=document.querySelector(selector)
   return {root,tick:build(root),duration,still,elapsed:0,visible:!window.IntersectionObserver}
 })
 let last=null,raf=0
 function frame(time){
  const delta=last===null?0:(time-last)/1000
  last=time
  for(const scene of scenes)if(scene.visible){
   // Keep the Work scene on the video clock even at low refresh rates.
   const dt=scene.root.classList.contains('work')?delta:Math.min(.1,delta)
   scene.elapsed=(scene.elapsed+dt)%scene.duration
   scene.tick(scene.elapsed,true)
  }
  raf=requestAnimationFrame(frame)
 }
 function sync(){
  cancelAnimationFrame(raf)
  last=null
  for(const s of scenes)s.tick(motion.matches?s.still:s.elapsed,s.visible&&!motion.matches&&!document.hidden)
  if(!motion.matches&&!document.hidden&&scenes.some(s=>s.visible))raf=requestAnimationFrame(frame)
 }
 if(window.IntersectionObserver){
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
    const scene=scenes.find(s=>s.root===entry.target)
    if(entry.intersectionRatio>=.3)scene.visible=true
    else if(!entry.isIntersecting)scene.visible=false
   }
   sync()
  },{threshold:[0,.3]})
  for(const s of scenes)observer.observe(s.root)
 }
 motion.addEventListener('change',sync)
 document.addEventListener('visibilitychange',sync)
 sync()
}
runDemos()

})()

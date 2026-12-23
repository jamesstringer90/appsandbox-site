(()=>{
// The iframe stays transparent to input. Observe only mouse movement on
// its containing figure so touch, wheel and trackpad scrolling stay native.
function heroMotion(){
 const stage=window.frameElement?.closest('.stage-3d')
 if(!stage)return ()=>[0,0]
 const page=stage.ownerDocument.defaultView
 const reduced=page.matchMedia('(prefers-reduced-motion: reduce)')
 let x=0,y=0,tx=0,ty=0,previous=0,scrollUntil=0
 const center=()=>{tx=ty=0}
 const reset=()=>{center();x=y=previous=0}
 const scroll=()=>{center();scrollUntil=performance.now()+140}
 const move=e=>{
  if(e.pointerType!=='mouse'||e.buttons||reduced.matches||performance.now()<scrollUntil)return
  const rect=stage.getBoundingClientRect()
  if(!rect.width||!rect.height)return
  const unit=t=>Math.max(-1,Math.min(1,t*2-1))
  tx=unit((e.clientX-rect.left)/rect.width)
  ty=-unit((e.clientY-rect.top)/rect.height)
 }
 const handlers=[[stage,'pointermove',move],[stage,'pointerleave',center],
  [stage,'pointercancel',center],[page,'scroll',scroll],[page,'blur',center],
  [document,'visibilitychange',reset],[reduced,'change',reset]]
 for(const [el,event,fn] of handlers)el.addEventListener(event,fn,{passive:true})
 window.addEventListener('pagehide',e=>{
  reset()
  if(!e.persisted)for(const [el,event,fn] of handlers)el.removeEventListener(event,fn)
 })
 return now=>{
  const dt=previous?Math.min(80,now-previous):0
  previous=now
  const amount=1-Math.exp(-dt/135)
  const ease=(v,target)=>Math.abs(v-target)<.001?target:v+(target-v)*amount
  x=ease(x,tx);y=ease(y,ty)
  return [x,y]
 }
}

;
const libraryHtml=window.previewUI.library
let wallpaper
const iconMarkup={"edge": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\"><defs><radialGradient id=\"b\" cx=\"161.8\" cy=\"68.9\" r=\"95.4\" gradientTransform=\"matrix(1 0 0 -.95 0 248.8)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".7\" stop-opacity=\"0\"/><stop offset=\".9\" stop-opacity=\".5\"/><stop offset=\"1\"/><\/radialGradient><radialGradient id=\"d\" cx=\"-340.3\" cy=\"63\" r=\"143.2\" gradientTransform=\"matrix(.15 -.99 -.8 -.12 176.6 -125.4)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".8\" stop-opacity=\"0\"/><stop offset=\".9\" stop-opacity=\".5\"/><stop offset=\"1\"/><\/radialGradient><radialGradient id=\"e\" cx=\"113.4\" cy=\"570.2\" r=\"202.4\" gradientTransform=\"matrix(-.04 1 2.13 .08 -1179.5 -106.7)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#35c1f1\"/><stop offset=\".1\" stop-color=\"#34c1ed\"/><stop offset=\".2\" stop-color=\"#2fc2df\"/><stop offset=\".3\" stop-color=\"#2bc3d2\"/><stop offset=\".7\" stop-color=\"#36c752\"/><\/radialGradient><radialGradient id=\"f\" cx=\"376.5\" cy=\"568\" r=\"97.3\" gradientTransform=\"matrix(.28 .96 .78 -.23 -303.8 -148.5)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#66eb6e\"/><stop offset=\"1\" stop-color=\"#66eb6e\" stop-opacity=\"0\"/><\/radialGradient><linearGradient id=\"a\" x1=\"63.3\" y1=\"84\" x2=\"241.7\" y2=\"84\" gradientTransform=\"matrix(1 0 0 -1 0 266)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#0c59a4\"/><stop offset=\"1\" stop-color=\"#114a8b\"/><\/linearGradient><linearGradient id=\"c\" x1=\"157.3\" y1=\"161.4\" x2=\"46\" y2=\"40.1\" gradientTransform=\"matrix(1 0 0 -1 0 266)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#1b9de2\"/><stop offset=\".2\" stop-color=\"#1595df\"/><stop offset=\".7\" stop-color=\"#0680d7\"/><stop offset=\"1\" stop-color=\"#0078d4\"/><\/linearGradient><\/defs><path d=\"M235.7 195.5a93.7 93.7 0 0 1-10.6 4.7 101.9 101.9 0 0 1-35.9 6.4c-47.3 0-88.5-32.5-88.5-74.3a31.5 31.5 0 0 1 16.4-27.3c-42.8 1.8-53.8 46.4-53.8 72.5 0 74 68.1 81.4 82.8 81.4 7.9 0 19.8-2.3 27-4.6l1.3-.4a128.3 128.3 0 0 0 66.6-52.8 4 4 0 0 0-5.3-5.6Z\" transform=\"translate(-4.6 -5)\" style=\"fill:url(#a)\"/><path d=\"M235.7 195.5a93.7 93.7 0 0 1-10.6 4.7 101.9 101.9 0 0 1-35.9 6.4c-47.3 0-88.5-32.5-88.5-74.3a31.5 31.5 0 0 1 16.4-27.3c-42.8 1.8-53.8 46.4-53.8 72.5 0 74 68.1 81.4 82.8 81.4 7.9 0 19.8-2.3 27-4.6l1.3-.4a128.3 128.3 0 0 0 66.6-52.8 4 4 0 0 0-5.3-5.6Z\" transform=\"translate(-4.6 -5)\" style=\"isolation:isolate;opacity:.35;fill:url(#b)\"/><path d=\"M110.3 246.3A79.2 79.2 0 0 1 87.6 225a80.7 80.7 0 0 1 29.5-120c3.2-1.5 8.5-4.1 15.6-4a32.4 32.4 0 0 1 25.7 13 31.9 31.9 0 0 1 6.3 18.7c0-.2 24.5-79.6-80-79.6-43.9 0-80 41.6-80 78.2a130.2 130.2 0 0 0 12.1 56 128 128 0 0 0 156.4 67 75.5 75.5 0 0 1-62.8-8Z\" transform=\"translate(-4.6 -5)\" style=\"fill:url(#c)\"/><path d=\"M110.3 246.3A79.2 79.2 0 0 1 87.6 225a80.7 80.7 0 0 1 29.5-120c3.2-1.5 8.5-4.1 15.6-4a32.4 32.4 0 0 1 25.7 13 31.9 31.9 0 0 1 6.3 18.7c0-.2 24.5-79.6-80-79.6-43.9 0-80 41.6-80 78.2a130.2 130.2 0 0 0 12.1 56 128 128 0 0 0 156.4 67 75.5 75.5 0 0 1-62.8-8Z\" transform=\"translate(-4.6 -5)\" style=\"opacity:.41;fill:url(#d);isolation:isolate\"/><path d=\"M157 153.8c-.9 1-3.4 2.5-3.4 5.6 0 2.6 1.7 5.2 4.8 7.3 14.3 10 41.4 8.6 41.5 8.6a59.6 59.6 0 0 0 30.3-8.3 61.4 61.4 0 0 0 30.4-52.9c.3-22.4-8-37.3-11.3-43.9C228 28.8 182.3 5 132.6 5a128 128 0 0 0-128 126.2c.5-36.5 36.8-66 80-66 3.5 0 23.5.3 42 10a72.6 72.6 0 0 1 30.9 29.3c6.1 10.6 7.2 24.1 7.2 29.5s-2.7 13.3-7.8 19.9Z\" transform=\"translate(-4.6 -5)\" style=\"fill:url(#e)\"/><path d=\"M157 153.8c-.9 1-3.4 2.5-3.4 5.6 0 2.6 1.7 5.2 4.8 7.3 14.3 10 41.4 8.6 41.5 8.6a59.6 59.6 0 0 0 30.3-8.3 61.4 61.4 0 0 0 30.4-52.9c.3-22.4-8-37.3-11.3-43.9C228 28.8 182.3 5 132.6 5a128 128 0 0 0-128 126.2c.5-36.5 36.8-66 80-66 3.5 0 23.5.3 42 10a72.6 72.6 0 0 1 30.9 29.3c6.1 10.6 7.2 24.1 7.2 29.5s-2.7 13.3-7.8 19.9Z\" transform=\"translate(-4.6 -5)\" style=\"fill:url(#f)\"/><\/svg>\n", "windows-terminal": "<svg width=\"48\" height=\"48\" viewBox=\"0 0 48 48\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<path d=\"M0 13H16V6H2C0.9 6 0 6.9 0 8V13Z\" fill=\"#CCCCCC\"/>\n<path d=\"M32 6H16V13H32V6Z\" fill=\"#999999\"/>\n<path d=\"M48 13H32V6H46C47.1 6 48 6.9 48 8V13Z\" fill=\"#666666\"/>\n<path d=\"M46 42H2C0.9 42 0 41.1 0 40V12H48V40C48 41.1 47.1 42 46 42Z\" fill=\"url(#paint0_linear)\"/>\n<g filter=\"url(#filter0_dd)\">\n<path d=\"M15.2 24.3L6.39999 33.1C5.89999 33.6 5.89999 34.3 6.39999 34.7L8.19999 36.5C8.69999 37 9.4 37 9.8 36.5L18.6 27.7C19.1 27.2 19.1 26.5 18.6 26.1L16.8 24.3C16.4 23.9 15.6 23.9 15.2 24.3Z\" fill=\"url(#paint1_linear)\"/>\n<mask id=\"mask0\" mask-type=\"alpha\" maskUnits=\"userSpaceOnUse\" x=\"6\" y=\"24\" width=\"13\" height=\"13\">\n<path d=\"M15.2 24.3L6.39999 33.1C5.89999 33.6 5.89999 34.3 6.39999 34.7L8.19999 36.5C8.69999 37 9.4 37 9.8 36.5L18.6 27.7C19.1 27.2 19.1 26.5 18.6 26.1L16.8 24.3C16.4 23.9 15.6 23.9 15.2 24.3Z\" fill=\"url(#paint2_linear)\"/>\n<\/mask>\n<g mask=\"url(#mask0)\">\n<g filter=\"url(#filter1_dd)\">\n<path d=\"M9.8 17.3L18.6 26.1C19.1 26.6 19.1 27.3 18.6 27.7L16.8 29.5C16.3 30 15.6 30 15.2 29.5L6.39999 20.7C5.89999 20.2 5.89999 19.5 6.39999 19.1L8.19999 17.3C8.59999 16.9 9.4 16.9 9.8 17.3Z\" fill=\"url(#paint3_linear)\"/>\n<\/g>\n<\/g>\n<path d=\"M9.8 17.3L18.6 26.1C19.1 26.6 19.1 27.3 18.6 27.7L16.8 29.5C16.3 30 15.6 30 15.2 29.5L6.39999 20.7C5.89999 20.2 5.89999 19.5 6.39999 19.1L8.19999 17.3C8.59999 16.9 9.4 16.9 9.8 17.3Z\" fill=\"url(#paint4_linear)\"/>\n<\/g>\n<g filter=\"url(#filter2_dd)\">\n<path d=\"M40 32H24C23.4 32 23 32.4 23 33V36C23 36.6 23.4 37 24 37H40C40.6 37 41 36.6 41 36V33C41 32.4 40.6 32 40 32Z\" fill=\"url(#paint5_linear)\"/>\n<\/g>\n<defs>\n<filter id=\"filter0_dd\" x=\"3.02499\" y=\"15\" width=\"18.95\" height=\"25.875\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\n<feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\n<feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/>\n<feOffset dy=\"0.5\"/>\n<feGaussianBlur stdDeviation=\"0.5\"/>\n<feColorMatrix type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0\"/>\n<feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow\"/>\n<feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/>\n<feOffset dy=\"1\"/>\n<feGaussianBlur stdDeviation=\"1.5\"/>\n<feColorMatrix type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0\"/>\n<feBlend mode=\"normal\" in2=\"effect1_dropShadow\" result=\"effect2_dropShadow\"/>\n<feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow\" result=\"shape\"/>\n<\/filter>\n<filter id=\"filter1_dd\" x=\"3.02499\" y=\"15\" width=\"18.95\" height=\"18.875\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\n<feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\n<feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/>\n<feOffset dy=\"0.5\"/>\n<feGaussianBlur stdDeviation=\"0.5\"/>\n<feColorMatrix type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0\"/>\n<feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow\"/>\n<feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/>\n<feOffset dy=\"1\"/>\n<feGaussianBlur stdDeviation=\"1.5\"/>\n<feColorMatrix type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0\"/>\n<feBlend mode=\"normal\" in2=\"effect1_dropShadow\" result=\"effect2_dropShadow\"/>\n<feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow\" result=\"shape\"/>\n<\/filter>\n<filter id=\"filter2_dd\" x=\"20\" y=\"30\" width=\"24\" height=\"11\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\n<feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\n<feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/>\n<feOffset dy=\"0.5\"/>\n<feGaussianBlur stdDeviation=\"0.5\"/>\n<feColorMatrix type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0\"/>\n<feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow\"/>\n<feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\"/>\n<feOffset dy=\"1\"/>\n<feGaussianBlur stdDeviation=\"1.5\"/>\n<feColorMatrix type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0\"/>\n<feBlend mode=\"normal\" in2=\"effect1_dropShadow\" result=\"effect2_dropShadow\"/>\n<feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow\" result=\"shape\"/>\n<\/filter>\n<linearGradient id=\"paint0_linear\" x1=\"36.4462\" y1=\"47.8257\" x2=\"11.8217\" y2=\"5.1748\" gradientUnits=\"userSpaceOnUse\">\n<stop stop-color=\"#333333\"/>\n<stop offset=\"1\" stop-color=\"#4D4D4D\"/>\n<\/linearGradient>\n<linearGradient id=\"paint1_linear\" x1=\"14.5276\" y1=\"33.9959\" x2=\"10.4841\" y2=\"26.9924\" gradientUnits=\"userSpaceOnUse\">\n<stop stop-color=\"#999999\"/>\n<stop offset=\"1\" stop-color=\"#B3B3B3\"/>\n<\/linearGradient>\n<linearGradient id=\"paint2_linear\" x1=\"14.5276\" y1=\"33.9959\" x2=\"10.4841\" y2=\"26.9924\" gradientUnits=\"userSpaceOnUse\">\n<stop stop-color=\"#999999\"/>\n<stop offset=\"1\" stop-color=\"#B3B3B3\"/>\n<\/linearGradient>\n<linearGradient id=\"paint3_linear\" x1=\"16.2747\" y1=\"30.0336\" x2=\"8.73699\" y2=\"16.9781\" gradientUnits=\"userSpaceOnUse\">\n<stop stop-color=\"#CCCCCC\"/>\n<stop offset=\"1\" stop-color=\"#E6E6E6\"/>\n<\/linearGradient>\n<linearGradient id=\"paint4_linear\" x1=\"16.2747\" y1=\"30.0336\" x2=\"8.73699\" y2=\"16.9781\" gradientUnits=\"userSpaceOnUse\">\n<stop stop-color=\"#CCCCCC\"/>\n<stop offset=\"1\" stop-color=\"#E6E6E6\"/>\n<\/linearGradient>\n<linearGradient id=\"paint5_linear\" x1=\"35.1496\" y1=\"39.9553\" x2=\"28.8504\" y2=\"29.0447\" gradientUnits=\"userSpaceOnUse\">\n<stop stop-color=\"#CCCCCC\"/>\n<stop offset=\"1\" stop-color=\"#E6E6E6\"/>\n<\/linearGradient>\n<\/defs>\n<\/svg>\n\n", "windows-cursor": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"30\" viewBox=\"0 0 24 30\"><path d=\"M3 2v22l5.8-5 4.3 9 4-2-4.2-8.5H21Z\" fill=\"white\" stroke=\"black\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><\/svg>"};
window.DesktopArt = {
    bloom(id = "guest") {
return wallpaper.replaceAll("${id}",id)
    },
    icon(name) {
        const paths = {
            edge: `<defs><linearGradient id="eg" x2="0" y2="1"><stop stop-color="#26d0bb"/><stop offset="1" stop-color="#0879ce"/></linearGradient></defs><path d="M31 19C31 27 24 32 16 32C7 32 1 26 1 18C1 8 9 1 18 2C28 2 33 11 31 19Z" fill="url(#eg)"/><path d="M30 23C26 30 13 29 8 23C4 18 7 12 13 12C9 15 11 21 17 22C22 24 27 22 30 23Z" fill="#0869b7"/><path d="M2 18C2 8 10 2 18 2C25 2 31 7 32 15C27 8 15 7 12 14C10 18 13 20 18 21C10 22 4 20 2 18Z" fill="#23c8b1"/>`,
            folder: `<path d="M2 7Q2 4 5 4h9l4 4h11q2 0 2 3v16H2Z" fill="#d99518"/><path d="M2 11h28v17H2Z" fill="#ffcf4a"/><path d="M2 11h28v3H2Z" fill="#ffe082"/>`,
            terminal: `<rect x="1" y="4" width="30" height="24" rx="4" fill="#333" stroke="#888"/><path d="m7 11 5 5-5 5m9 0h8" fill="none" stroke="#fff" stroke-width="2"/>`,
            store: `<path d="M4 9h24l2 21H2Z" fill="#f76325"/><path d="M11 11V7a5 5 0 0 1 10 0v4" fill="none" stroke="#fff" stroke-width="2"/><path d="m10 25 6-11 6 11m-10-3h8" fill="none" stroke="#fff" stroke-width="2"/>`,
            grid: `<g fill="#eee">${[ 6, 16, 26 ].map(x => [ 6, 16, 26 ].map(y => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join("")).join("")}</g>`
        };
        return `<svg class="os-vector-icon ${name}-vector" viewBox="0 0 32 32" aria-hidden="true">${paths[name] || paths.terminal}</svg>`;
    }
};

DesktopArt.tray = function(ubuntu = false) {
    return `<span class="system-icons">${ubuntu ? '<svg viewBox="0 0 16 16" aria-label="Wired network connected" role="img"><path d="M6 1h4v4H6zM1 11h4v4H1zM11 11h4v4h-4zM8 5v3M3 11V8h10v3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>' : '<svg viewBox="0 0 16 16" aria-label="Ethernet connected" role="img"><path d="M11 3H3a1 1 0 0 0-1 1v8h10M6 12v3m-3 0h6M12 2h3v5h-3zM13.5 7v8M11 15h4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h3l4-3v10l-4-3H2Z" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/><path d="M11 5q4 3 0 6m2-8q5 5 0 10" fill="none" stroke="currentColor"/></svg>${ubuntu ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1v7m-4-5a6 6 0 1 0 8 0" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>' : ""}</span>`;
};

DesktopArt.recycle = function() {
    return `<svg class="recycle-vector" viewBox="0 0 40 48" aria-hidden="true"><path d="M5 6h30l-3 37q-12 5-24 0Z" fill="#d9ebf1" fill-opacity=".85" stroke="#eefaff"/><path d="m5 6 4-4h23l3 4Z" fill="#eefaff"/><g fill="#168bce"><path d="m18 14 5 1 3 6-4 2-3-6-3 5-4-2Z"/><path d="m29 24 1 5-4 6-4-3 5-5-6-1 1-5Z"/><path d="m17 36-6-2-3-7 5-2 2 7 5-3 2 5Z"/></g></svg>`;
};

const handmadeIcon = DesktopArt.icon.bind(DesktopArt);

DesktopArt.icon = function(name) {
    const files = {
        edge: "edge",
        firefox: "firefox",
        terminal: "terminal-app",
        store: "app-center"
    };
    return files[name] ? iconMarkup[files[name]].replace("<svg ", `<svg class="os-vector-icon ${name}-vector" `) : handmadeIcon(name);
};

;
const searchBox = `<span class="task-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7.2" fill="none" stroke="#009ed0" stroke-width="2.2"/><path d="M4.3 5.6a7.2 7.2 0 0 1 11.8 0" fill="none" stroke="#55d38c" stroke-width="2.2"/><path d="m15.5 15.5 6 6" stroke="#009ed0" stroke-width="2.5" stroke-linecap="round"/></svg><span>Search</span></span>`;

const taskView = `<svg class="task-view-icon" viewBox="0 0 28 28" role="img" aria-label="Task View"><rect x="9" y="3" width="18" height="18" rx="1.5" fill="#f4f4f4"/><rect x="2" y="10" width="19" height="17" rx="1.5" fill="#888" opacity=".8"/><path d="M9 10h12v11H9z" fill="#c8c8c8" opacity=".8"/></svg>`;

const win = `<span class="win-logo"></span>`, folder = DesktopArt.icon("folder"), edge = DesktopArt.icon("edge");

function bloom() {
    return DesktopArt.bloom("guest");
}

function windowsDesktop() {
    return `${bloom()}<div class="guest-icons">${DesktopArt.recycle()}<span>Recycle Bin</span>${edge}<span>Microsoft<br>Edge</span></div><div class="guest-taskbar"><div class="task-icons">${win}${searchBox}${taskView}${folder}${edge}<svg class="os-vector-icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M5 8h22l2 22H3Z" fill="#eef9fc"/><path d="M10 10V7a6 6 0 0 1 12 0v3" fill="none" stroke="#e8f5fa" stroke-width="2"/><path fill="#f25022" d="M10 14h5v5h-5z"/><path fill="#7fba00" d="M16 14h5v5h-5z"/><path fill="#00a4ef" d="M10 20h5v5h-5z"/><path fill="#ffb900" d="M16 20h5v5h-5z"/></svg></div><span class="tray">${DesktopArt.tray()}<span>10:24 AM<br>11/5/2026</span></span></div>`;
}

function ubuntuDesktop() {
    return `${DesktopArt.ubuntu()}<div class="ubuntu-top"><span class="workspace-pill"><i></i><i></i></span><span>Nov 5 10:24</span>${DesktopArt.tray(true)}</div><div class="ubuntu-dock">${DesktopArt.icon("firefox")}${folder}${DesktopArt.icon("store")}${DesktopArt.icon("terminal")}<span class="app-grid">${DesktopArt.icon("grid")}</span></div><div class="ubuntu-watermark">ubuntu <small>26.04 LTS</small></div>`;
}

function formatDemoTemperature(celsius) {
    const language = navigator.language || "en";
    let region;
    try {
        region = new Intl.Locale(language).region;
    } catch {
        // Use Celsius when the browser does not supply a recognizable region.
    }
    const fahrenheit = ["US", "AS", "GU", "MP", "PR", "VI", "BS", "KY"].includes(region);
    const temperature = fahrenheit ? celsius * 9 / 5 + 32 : celsius;
    return new Intl.NumberFormat(region ? language : undefined, {
        maximumFractionDigits: 0
    }).format(temperature) + (fahrenheit ? "°F" : "°C");
}

function hostDesktop(isMac) {
    document.querySelector(".host-wallpaper").innerHTML = isMac ? MacDesktop.hostBackground() : DesktopArt.bloom("host");
    document.querySelector(".host-taskbar").innerHTML = isMac ? MacDesktop.taskbar() : `<div class="task-icons">${win}${searchBox}${taskView}${folder}${edge}<svg class="glyph" aria-hidden="true" viewBox="0 0 512 512"><use href="#asbmark"/></svg></div><span class="tray">${DesktopArt.tray()}<span>10:24 AM<br>11/5/2026</span></span>`;
}

;
const {vs,fs}=(()=>{
const vs=`#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 attr;
layout(location=3) in vec2 baked;
out vec2 st;
uniform mat4 vp;
// xy travel in mm, zw cosine and sine of wrist rotation (zero in standalone viewer).
uniform vec4 mousePose;
uniform vec3 hubs[15],axes[15];
uniform float time;
out vec3 P,N;
flat out int m;
out float bladeRadius;
void main(){
 st=baked/16384.;st.y=1.-st.y;
 P=position*.1;
 m=int(attr.x);
 if(m==38 && mousePose.z!=0.){
  vec2 center=vec2(-48.,-190.);
  vec2 local=P.xy-center;
  P.xy=center+mousePose.xy+mat2(mousePose.zw,-mousePose.w,mousePose.z)*local;
 }
 N=normal/63.;
 int i=int(attr.y);bladeRadius=0.;
 if(i>0){
  float rpm=(i>10?1750.:1450.)+36.*sin(float(i)*2.4);
  float omega=rpm*.104719755;
  float a=time*omega+float(i)-omega*float(gl_InstanceID)*.00048;
  N=cos(a)*N+sin(a)*cross(axes[i],N)+axes[i]*dot(axes[i],N)*(1.-cos(a));
  vec3 d=P-hubs[i];
  bladeRadius=length(d);
  P=hubs[i]+cos(a)*d+sin(a)*cross(axes[i],d)+axes[i]*dot(axes[i],d)*(1.-cos(a));
 }
 gl_Position=vp*vec4(P,1.);
}`;
const fs=`#version 300 es
precision highp float;
in vec3 P,N;
in vec2 st;
flat in int m;
in float bladeRadius;
uniform vec3 eye;uniform vec4 portal;
uniform vec4 mousePose;
uniform sampler2D wall,desk,keys,tower,game,ui,hud,monitor,mat,mouse;
uniform float time;
out vec4 outColor;
const vec3 neon[5]=vec3[5](vec3(.29,.89,1.),vec3(.38,.58,1.),vec3(.76,.43,1.),vec3(1.,.25,.76),vec3(1.,.31,.47));
float glint(vec3 v,vec3 n,vec3 l,float p){return pow(max(0.,dot(n,normalize(v+normalize(l)))),p);}
float rnd(vec2 uv){return fract(52.982*fract(dot(uv,vec2(.06711,.005837))));}
vec3 rgb(vec3 p,vec3 c,vec3 color,float radius){vec3 q=(p-c)/radius;return color/(1.+dot(q,q));}
// The mat top is a rotated UV island. Recover the clean cloth across the
// original footprint and carry its baked contact shadow with the mesh.
vec2 clothUV(vec2 q){
 return vec2(.60110,.48005)-q.yx*vec2(.0007113,.0008126);
}
vec3 unshadowed(vec2 q){
 vec3 a=textureLod(mat,clothUV(vec2(-78.,q.y)),1.).rgb;
 vec3 b=textureLod(mat,clothUV(vec2( 78.,q.y)),1.).rgb;
 return mix(a,b,clamp(q.x/156.+.5,0.,1.));
}
float footprint(vec2 q){
 return 1.-smoothstep(.79,1.,length(q/vec2(76.,110.)));
}
vec3 movingShadow(vec3 col){
 vec2 original=P.xy-vec2(-48.,-190.);
 vec2 q=mat2(mousePose.z,-mousePose.w,mousePose.w,mousePose.z)*(original-mousePose.xy);
 float oldMask=footprint(original),mask=footprint(q);
 if(oldMask>0.)col=mix(col,unshadowed(original),oldMask);
 if(mask>0.){
  vec3 shadow=textureLod(mat,clothUV(q),.55).rgb;
  vec3 transmittance=clamp(shadow/max(unshadowed(q),vec3(.035)),.015,1.);
  col*=mix(vec3(1.),transmittance,mask);
 }
 return col;
}
void main(){
 if(m>=32){
  vec3 col;
  if(m==32)col=texture(wall,st).rgb;
  else if(m==33)col=texture(desk,st).rgb;
  else if(m==34)col=vec3(.05);
  else if(m==35)col=texture(tower,st).rgb;
  else if(m==36)col=texture(monitor,st).rgb;
  else if(m==37){
   col=texture(mat,st).rgb;
   if(mousePose.z!=0.&&P.z>3.95)col=movingShadow(col);
  }
  else col=texture(mouse,st).rgb;
  float g=dot(col,vec3(.24,.6,.16));
  col=mix(vec3(g),col,m==32?1.23:1.16);
  if(m==32)col=col*1.035;
  if(m==37)col+=.012*(rnd(P.xy*.52)-.5);
  if(m==36)col+=.009;
  if(m==33&&P.z<.5&&P.z>-.5){
    vec2 q=(P.xy-vec2(784.,-195.))/vec2(100.,110.);
    col+=vec3(.19,.04,.27)*exp(-dot(q,q));
  }
  col+=.008*(rnd(gl_FragCoord.xy)-.5);
  outColor=vec4(col,1.);return;
 }
 vec3 v=normalize(eye-P);
 vec3 n=normalize(N+vec3(0.,0.,.0001));if(dot(v,n)<0.)n=-n;
 vec3 c=vec3(.02,.024,.043);
 float a=1.;
 float f=pow(clamp(1.-dot(n,v),0.,1.),3.);
 float d=clamp(dot(n,normalize(vec3(-.5,-.64,1.))),0.,1.);
 float spot=glint(v,n,vec3(-.5,-.4,1.),18.);
 if(m==4||m==5){
  vec2 uv=vec2((P.x-(m==4?-557.:61.))/590.42,(294.93-P.z)/333.72)+.5;
  if(m==4){uv=(uv-portal.xy)/portal.zw;
   c=texture(game,vec2(uv.x,1.-uv.y)).rgb;
   vec4 h=texture(hud,uv);c=mix(c,h.rgb,h.a);
  }else c=texture(ui,uv).rgb*1.13;
  c+=.008+f*vec3(.034,.041,.06);
 }else if(m==8){
  c=mix(neon[1],neon[3],.5+.5*sin(P.x*.036+P.z*.02));
 }else if(m==9||m==10){
  c=vec3(.016,.018,.036)+.016*d+.03*spot+.022*f;
  if(m==9&&P.y>105.&&n.y>0.)c+=vec3(.33,.32,.46)*n.y;
 }else if(m>=11&&m<=14){
  // The only keyboard map is the cropped, single-channel PRO X 60 legend mask.
  float micro=(rnd(floor(P.xy*9.+P.z*vec2(8.,3.)))-.5);
  float grain=1.-smoothstep(.04,.44,length(fwidth(P)));
  vec3 normal=normalize(n+vec3(.07,-.045,.03)*micro*grain);
  float u=clamp((P.x+465.)/288.,0.,1.);
  vec3 led=mix(vec3(.11,.81,1.),vec3(.55,.26,1.),smoothstep(.02,.54,u));
  led=mix(led,vec3(1.,.16,.52),smoothstep(.58,1.,u));
  float sideLight=glint(v,normal,vec3(.4,.9,.7),25.);
  float leftLight=glint(v,normal,vec3(-.55,.75,.49),40.);
  float top=smoothstep(.16,.9,n.z);
  c=vec3(.026,.027,.037)+vec3(.045,.047,.058)*(.42*d+.58*top);
  c+=vec3(.06,.065,.097)*sideLight+vec3(.08,.044,.115)*leftLight;
  c+=vec3(.05,.06,.08)*f+grain*micro*.022;
  if(m==11){
    float mask=texture(keys,st).r; if(st.x<.048&&st.y<.185)mask=clamp((1.-mask)*9.,0.,1.);
    c+=led*(.043*(1.-top)+.012)+mix(led,vec3(1.),.24)*min(1.4,mask*2.3);
  }else if(m==13||m==14)c+=led*(m==13?.16:.25);
 }else if(m>=20&&m<=24){
  c=neon[m-20]*(1.42+.065*sin(time*1.4+P.z*.01));
 }else if(m>=25&&m<=28){
  float w=abs(dot(n,v));
  float edge=smoothstep(23.,51.,bladeRadius);
  c=(bladeRadius>0.&&m==26&&P.z>140.&&P.z<223.?vec3(.075,.108,.18):neon[m-25])*(.46+.30*w+.26*edge)+.054+.11*w*w+.09*edge;
  a=.19;
 }else if(m==29||m==30){
  c=m==29?vec3(.55,.86,1.):vec3(.73,.78,.9);
 }else if(m==31){
  // Two distinct panes of tinted glass. Reflected strips move with the eye.
  bool front=abs(n.x)>.8;
  vec3 norm=front?vec3(.951057,-.309017,0.):vec3(-.309017,-.951057,0.);
  if(dot(norm,v)<=0.)discard;
  vec3 r=reflect(-v,norm);
  float fres=.045+.955*pow(1.-max(dot(norm,v),0.),5.);
  vec2 corner=P.xy-vec2(864.3,-128.9);
  float u=front?dot(corner,vec2(.309017,.951057)):dot(corner,vec2(-.951057,.309017));
  float border=min(min(u,(front?189.:473.)-u),min(P.z-40.,458.-P.z));
  float rim=1.-smoothstep(.6,2.6,border);
  vec3 sky=mix(vec3(.062,.087,.18),vec3(.46,.66,.9),smoothstep(-.3,.33,r.z));
  float h=atan(r.x,-r.y)+r.z*.36;
  float panel=front?min(abs(h-2.65),abs(h-2.25)):min(abs(h+.553),abs(h+.89));
  float strip=1.-smoothstep(.006,.009,panel);
  float softbox=(1.-smoothstep(.022,.08,panel))*smoothstep(-.33,-.05,r.z);
  float returnLight=exp(-abs(h+(front?-2.55:.726))*98.);
  vec3 tint=mix(vec3(.07,.04,.14),vec3(.08,.24,.54),smoothstep(100.,460.,P.z));
  vec3 spec=vec3(.63,.83,1.)*(strip*.38+softbox*.45+returnLight*.32);
  spec+=vec3(.43,.55,.84)*exp(-abs(r.z+.137)*42.);
  spec+=vec3(.08,.16,.38)*exp(-abs(u-9.)*.04);
  vec3 pp=P+v*((P.y-57.)/max(-v.y,.15));
  vec2 span=vec2(pp.x-825.,mod(pp.z-66.,120.)-60.);
  float rad=length(span);
  vec3 glow=mix(vec3(1.,.02,.24),vec3(.07,.68,1.),smoothstep(176.,372.,pp.z));
  if(pp.z>65.&&pp.z<428.)spec+=glow*.69*exp(-abs(rad-50.)*.094);
  spec+=vec3(0.,.65,1.)*.87*exp(-abs(length(pp.xz-vec2(566.,305.))-31.)*.061);
  a=min(.63,.089+.50*fres+(front?.081:0.)+.17*rim+.055*softbox);
  float edgeLight=exp(-abs(u-2.)*.28);
  float sheen=(front?.7:1.)*(strip*.36+softbox*.4);
  c=tint*.31+sky*(.48+.39*fres)+spec*(front?.51:.8)+rim*vec3(.28,.48,.62)+edgeLight*vec3(.14,.32,.51);
  a=min(.69,a+.14*sheen+.08*edgeLight);
 }else{
  float tone=m==13?.27:m==14?.157:m==15?.425:m==16?.09:m==17?.07:m==18?.32:m==19?.077:.048;
  vec3 light=vec3(.46,.48,.76)+d*vec3(.38,.39,.5);
  if(P.x>325.){
   light+=rgb(P,vec3(550,70,310),vec3(.06,.97,1.57),65.);
   light+=rgb(P,vec3(663,70,320),vec3(.83,.27,1.8),74.);
   light+=rgb(P,vec3(840,50,133),vec3(1.9,.0,.51),81.);
   light+=rgb(P,vec3(840,50,378),vec3(.01,.87,1.8),91.);
   light+=rgb(P,vec3(660,-24,55),vec3(.16,.41,1.75),108.);
   light+=rgb(P,vec3(685,-34,412),vec3(.11,.65,1.25),110.);
  }
  c=light*(tone+.035*f+.048*spot);
  if(m==16)c*=.85+.11*sin((P.x+P.y-P.z)*3.);
  if(m==18)c*=vec3(1.,.55,.25);
 }
 outColor=vec4(c,a);
}`

return {vs,fs}})();
const {layout}=(()=>{
const layout=[123148, 347613, 347601, [[828.62958, 65.60235, 126.0, -0.30902, -0.95106, -0.0], [544.6748, 62.18177, 410.00003, 0.0, 0.0, -1.0], [544.6748, 62.18177, 55.0, 0.0, 0.0, 1.0], [828.62958, 65.60235, 246.0, -0.30902, -0.95106, -0.0], [658.80164, 25.09973, 410.00003, 0.0, 0.0, -1.0], [658.80164, 25.09973, 55.0, 0.0, 0.0, 1.0], [828.62958, 65.60235, 366.00003, -0.30902, -0.95106, -0.0], [772.92834, -11.98231, 410.00003, 0.0, 0.0, -1.0], [772.92834, -11.98231, 55.0, 0.0, 0.0, 1.0], [459.34073, 97.26873, 312.0, 0.95106, -0.30902, -0.0], [517.04615, 77.46763, 153.0, 0.0, 0.0, -1.0], [623.56448, 42.85773, 153.0, 0.0, 0.0, -1.0], [730.08281, 8.24783, 153.0, 0.0, 0.0, -1.0], [730.08281, 8.24783, 214.0, 0.0, 0.0, 1.0]], 337491]
return {layout}})();
const {createKeep}=(()=>{
// Hell Owes Me. Positive Z faces down the causeway. A reusable WebGL2 render target.
const {sin,cos,atan2,PI,min,max,abs,hypot}=Math
const clip=x=>max(0,min(1,x))
function ramp(t,a,b){let u=clip((t-a)/(b-a));return u*u*(3-2*u)}
const vs=`#version 300 es
in vec3 p;
in vec2 uv;
in vec2 surface;
out vec2 tc;
out vec3 pos;
flat out float tile;
out float gain;
uniform vec4 cam;
uniform float pitch,tilt;
void main(){
 vec3 v=p-cam.xyz;
 float d=dot(v.xz,vec2(sin(cam.w),cos(cam.w)));
 float x=dot(v.xz,vec2(cos(cam.w),-sin(cam.w)));
 float height=v.y*cos(tilt)-d*sin(tilt);
 d=d*cos(tilt)+v.y*sin(tilt);
 gl_Position=vec4(x*.93,height*1.653+pitch*d,1.00045*d-.12,d);
 tc=uv;pos=p;tile=surface.x;gain=surface.y;
 if(tile==9.)gl_Position=vec4(p.xy,.99995,1.);
 if(tile>=10.&&tile<=11.)gl_Position=vec4(p.xy,-.9999,1.);
}`
const fs=`#version 300 es
precision highp float;
in vec2 tc;
in vec3 pos;
flat in float tile;
in float gain;
uniform sampler2D stone,objects,beast,sky,weapon;
uniform float time,light,editLamp;
uniform vec4 pathLights[10];
uniform bool lightPass;
uniform float pitch,tilt;
uniform bool missingFlag;
uniform vec4 cam;
out vec4 color;
void main(){
 int id=int(tile);vec2 uv=tc;
 vec3 c;
 if(id==9){
  // Invert the same projection and view rotation as the masonry, per ray.
  // The sky has a world-space heading. Translation and view bob never move it.
  vec2 ndc=tc*vec2(2.,-2.)+vec2(-1.,1.);
  float x=ndc.x/.93, height=(ndc.y-pitch)/1.653;
  float depth=cos(tilt)-height*sin(tilt);
  float up=sin(tilt)+height*cos(tilt);
  float az=cam.w+atan(x,depth);
  float altitude=atan(up,length(vec2(x,depth)));
  float longitude=1.-abs(mod(.5+az/3.14159265,2.)-1.);
  float latitude=.86-altitude*1.38;
  vec3 ember=texture(sky,vec2(longitude,clamp(latitude,0.,1.))).rgb;
  // Keep the sun and flame bands. Char smoke replaces violet in the shadow ramps.
  float smoke=dot(ember,vec3(.27,.61,.12));
  vec3 flames=vec3(ember.r,max(ember.g,.23*ember.r),min(ember.b,ember.g*.78));
  vec3 horizon=mix(vec3(smoke),flames,smoothstep(.04,.58,ember.r-ember.b));
  float fade=max(smoothstep(.51,.87,altitude),1.-smoothstep(-.17,-.06,altitude));
  fade=max(fade,1.-smoothstep(-3.,-.75,cam.y));
  color=vec4(mix(horizon,vec3(.035,.027,.056),fade),1.);return;}
 if(id==3&&cam.y<-.62)discard;
 if(id<4){
  if(id==3)uv+=vec2(.02*sin(pos.z*3.+time*2.),time*.047);
  vec2 region=vec2(id%2,id/2);
  c=texture(stone,(region+clamp(fract(uv),.006,.994))*.5).rgb;
  if(id==3)c*=vec3(1.12,1.+.17*sin(time*3.+pos.x),.82);
  else{
   vec3 r=vec3(abs(pos.x),pos.y,mod(pos.z,30.));
   float glow=0.;
   for(int i=0;i<5;i++){
    vec3 a=i==0?vec3(3.1,1.55,3.):i==1?vec3(3.1,1.55,8.):i==2?vec3(2.05,1.68,13.):i==3?vec3(2.05,1.68,18.):vec3(2.5,1.7,22.);
    if(missingFlag)a.y+=1.18;
    vec3 v=r-a;glow+=1./(1.+dot(v,v)*1.3);
   }
   float burn=(lightPass?0.:glow)*(1.52+.095*sin(time*9.+pos.x)+.056*cos(time*15.))
    +.8*smoothstep(1.35,2.45,r.x)*(1.-smoothstep(-.25,1.4,pos.y))
    +light*max(0.,1.-distance(pos,cam.xyz)*.19);
   if(id<2)c=vec3(dot(c,vec3(.3,.59,.11)));
   c*=gain*.94+vec3(1.12,.51,.13)*burn;
   c+=vec3(.19,.035,.006)*burn;
  }
 }else if(id==12){c=vec3(1.,.28+gain*.58,.085);}
 else if(id==13){c=vec3(.05,.65,1.);}
 else{
  if(id==8){c=texture(beast,tc).rgb;}
  else if(id==10){c=texture(weapon,tc).rgb;}
  else{
   int j=id==11?3:id-4;
   c=texture(objects,(vec2(j%2,j/2)+clamp(uv,.01,.99))*.5).rgb;
  }
  if(c.g>.55&&c.g>c.r*1.44&&c.g>c.b*1.28)discard;
  // Preserve the cutout silhouette and mounting rod. Only the flag cloth
  // loses its albedo. The wall, deck, torches and sky use their normal maps.
  if(id==6 && missingFlag && uv.y>.127){
   float check=mod(floor(uv.x*7.)+floor(uv.y*13.),2.);
   color=check<.5 ? vec4(1.,0.,1.,1.) : vec4(18./255.,0.,23./255.,1.);
   return;
  }
  if(id==8)c=mix(c,vec3(1.,.81,.48),gain);
  if(id==10)c+=vec3(.5,.23,.06)*light;
 }
 if(id<10){
  float under=1.-smoothstep(-3.,-.5,cam.y);
  float dist=distance(pos,cam.xyz);
  c=mix(c,vec3(.30,.29,.28),smoothstep(6.,36.,dist)*.88*(1.-under));
  c=mix(c,vec3(.035,.027,.056),under*smoothstep(40.,150.,dist));
 }
 if(lightPass && id<9){
  float gate=editLamp*(1.-smoothstep(0.,5.,distance(pos,vec3(0.,2.8,22.25))));
  float pool=0.;
  for(int i=0;i<10;i++){
   vec4 p=pathLights[i];
   vec3 r=pos-p.xyz;
   float d2=dot(r,r);
   pool+=p.w*max(0.,1.-d2/14.44)/(1.+.56*d2);
  }
  if(id==5)c*=.22+min(1.,pool);
  else if(id!=3){
   c*=vec3(.41,.44,.53);
   c+=(.38+c)*vec3(1.,.65,.22)*gate*.52;
   c+=(.56+c)*vec3(1.,.43,.075)*pool*1.22;
   // Roll off overlapping pools at the gate to keep the stone and wood visible.
   vec3 high=max(c-.58,vec3(0.));
   c=min(c,vec3(.58))+.39*high/(high+.39);
  }
 }else if(editLamp>=0. && id<9){
  float d=distance(pos,vec3(0.,2.8,22.25));
  c*=.65;
  c+=(.3+c)*vec3(1.,.64,.2)*editLamp*(1.-smoothstep(0.,5.,d))*.51;
 }
 color=vec4(c,1.);
}`
async function createKeep(gl){
 if(!gl)throw Error('WebGL 2 is required to run Hell Owes Me.')
 const prog=gl.createProgram()
 for(const [kind,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  gl.attachShader(prog,s)
 }
 gl.linkProgram(prog)
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
 gl.useProgram(prog)
 const loc=name=>gl.getUniformLocation(prog,name)
 const imgs=await Promise.all(['tiles','props','monster','sky','gun'].map(async name=>{
  const img=new Image();img.src=name+'.png';await img.decode();return img
 }))
 imgs.forEach((img,i)=>{
  gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
  for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.NEAREST)
  for(const p of [gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_S])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE)
  gl.uniform1i(loc(['stone','objects','beast','sky','weapon'][i]),i)
 })
 let out=[],world=gl.createBuffer(),moving=gl.createBuffer()
 function bind(buf){
  gl.bindBuffer(gl.ARRAY_BUFFER,buf)
  for(const [name,size,offset] of [['p',3,0],['uv',2,12],['surface',2,20]]){
   const a=gl.getAttribLocation(prog,name); gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,size,gl.FLOAT,false,28,offset)
  }
 }
 function quad(a,b,c,d,id,l=1,w=1,h=1){
  out.push(...a,0,h,id,l,...b,w,h,id,l,...c,w,0,id,l,...a,0,h,id,l,...c,w,0,id,l,...d,0,0,id,l)
 }
 function wall(x,z,X,Z,y,h,l=1){
  quad([x,y,z],[X,y,Z],[X,y+h,Z],[x,y+h,z],0,l,hypot(x-X,z-Z)/2.75,h/2.75)
 }
 function slab(x,z,X,Z,y,l=1,id=1){
  quad([x,y,z],[X,y,z],[X,y,Z],[x,y,Z],id,l,abs(X-x)/2.35,abs(Z-z)/2.35)
 }
 function block(x,z,y,w,d,h,l=1){
  let a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2
  wall(a,c,b,c,y,h,l);wall(a,e,b,e,y,h,l*.73)
  wall(a,c,a,e,y,h,l*.7);wall(b,c,b,e,y,h,l*.77)
  slab(a,c,b,e,y+h,l);slab(a,c,b,e,y,l*.38)
 }
 function tower(x,z,w,h){
  block(x,z,-2,w,w,h+2,.73);block(x,z,h-.48,w+.36,w+.36,.48,1.1)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(i*j||i+j===0)block(x+i*w*.4,z+j*w*.4,h,w*.29,w*.29,.71,.84)
 }
 function plane(x,y,z,w,h,id,l=1,a=0){
  const dx=cos(a)*w/2,dz=-sin(a)*w/2
  quad([x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx,y+h,z+dz],[x-dx,y+h,z-dz],id,l)
 }
 const fires=[]
 function fire(x,z,y){
  block(x,z,-1,.73,.73,y+1);block(x,z,y-.15,.91,.91,.2)
  fires.push([x,y,z])
 }
 function overlay(id,x,y,w,h){
  let l=x/240-1,r=l+w/240,b=1-(y+h)/135,t=b+h/135
  quad([l,b,0],[r,b,0],[r,t,0],[l,t,0],id)
 }
 overlay(9,0,0,480,270)
 for(const z of [-30,0,30]){
  slab(-25,z,25,z+30,-.62,1,3)
  block(0,z+4.8,-1.2,8.4,10,1.2,.85)
  block(0,z+14.4,-1.2,4.34,9.3,1.2,.92)
  block(0,z+24.9,-1.2,8.4,10.2,1.2,.78)
  for(let s of [-1,1]){
   block(s*4.36,z+4.8,-1,1,10,2,.85)
   block(s*4.36,z+4.8,1,1.17,10,.17,1.25)
   for(let n of [0,5,10]){
    tower(s*4.32,z+n,1.52,4.5+n%2)
    plane(s*4.31,1.34,z+n-.79,1.38,2.52,6)
   }
   for(let n of [3,8])fire(3.1*s,z+n,.86)
   for(let n of [13,18])fire(2.05*s,z+n,1.03)
   for(let n of [2,10,18,23])tower(s*(n===10?12:9),z+n,2.8,n===10?6:4.4)
   for(let n of [10,15.5,19.5])block(s*2.07,z+n,-1,.44,.44,1.5)
   block(s*2.09,z+14.8,0,.24,9.8,.12,1.24)
   block(s*4.18,z+24.8,-2,1,10,7,.9)
   block(s*3.44,z+23.7,-1,3.16,1,8,.85)
   tower(s*4.2,z+23,1.5,8.5)
   plane(s*2.76,1.72,z+23.12,2.08,3.97,6)
   fire(s*2.5,z+22,1)
   for(let i=0;i<3;i++)block(s*(1.82-.23*i),z+25.5,3.35+.26*i,.47,4.8,.28,.68)
  }
  block(0,z+25.5,4.05,8.2,4.76,2.5,.78)
  block(0,z+23.27,5.72,8.4,1,.38,1.17)
  for(let j=-3;j<=3;j++)block(j,z+23.65,6.55,.65,.8,.85,.72)
 }
 bind(world);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(out),gl.STATIC_DRAW)
 const count=out.length/7
 out=[]
 const camLoc=loc('cam'),lightLoc=loc('light'),timeLoc=loc('time'),pitchLoc=loc('pitch')
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)
 const shots=[1.16,2.31,4.86,6.19]
 const missingLoc=loc("missingFlag"),tiltLoc=loc("tilt")
 // Sweep the floor spans at 120 Hz. Once below the floor we fall freely
 // until the tester terminates the run. No checkpoint teleport.
 const forward=t=>t*2-2.8*ramp(t,9,11.2)+2.8*ramp(t,11.2,14.95)
 function walk(broken){
  const frames=[]
  let z=0,y=0,vy=0,minY=0,fall=-1
  for(let i=0;i<=1920;i++){
   let time=i/120
   if(i)z+=forward(time)-forward(time-1/120)
   const floor=!(broken && z>=23.75 && z<28.9)
   if(!floor&&fall<0)fall=time
   const old=y
   vy-=23/120;y+=vy/120
   if(floor&&old>=0&&y<=0){y=0;vy=0}
   minY=min(minY,y)
   const tilt=fall<0?0:.52*ramp(time,fall+.32,fall+.86)+.94*ramp(time,fall+.85,fall+2.35)
   frames.push({z,y,vy,grounded:floor&&y===0,minY,tilt,fall})
  }
  return frames
 }
 const paths=[walk(false),walk(true)]

 const lampLoc=loc('editLamp'),pathLoc=loc('pathLights[0]'),passLoc=loc('lightPass')
 const lightData=new Float32Array(40)
 function render(clock,missing=false,edit=null){

  gl.useProgram(prog);gl.bindVertexArray(null)
  gl.uniform1f(lampLoc,edit?edit.energy:-1)
  gl.uniform1i(passLoc,edit?.values?1:0)
  if(edit?.values){
   for(let i=0;i<10;i++){
    lightData.set(edit.positions[i+1],4*i)
    lightData[4*i+3]=edit.values[i+1]
   }
   gl.uniform4fv(pathLoc,lightData)
  }
  gl.uniform1i(missingLoc,missing?1:0)
  const t=missing?min(clock,16):clock%15,u=t*PI*2/15
  const pose=paths[+missing][Math.floor(t*120)],z=pose.z
  gl.uniform1f(tiltLoc,pose.tilt)
  const x=1.13*sin(u*2)*ramp(t,0,1)*(1-ramp(t,6,8))-.86*ramp(t,6.6,8.2)*(1-ramp(t,8.7,10))
  const y=pose.y+1.49+.045*sin(u*29)
  let age=1,ammo=8
  for(const a of shots)if(t>=a){age=t-a;ammo--}
  if(t>14.85&&!missing)ammo=8
  const recoil=clip(1-age*3.3)**2,flash=clip(1-age*7)
  const foes=[[-.99+sin(t*1.9)*.81,8.35-.95*t,2.31],[1.18+sin(t*2.1)*.79,17.8-.72*t,6.19]]
  let yaw=0
  for(let i=0;i<2;i++){
   let [fx,fz,end]=foes[i]
   let aim=ramp(t,i?2.39:0,i?3.68:.98)*(1-ramp(t,end+.11,end+.99))
   yaw+=aim*atan2(fx-x,fz-z)
  }
  yaw+=atan2(-.86-x,17.57-z)*ramp(t,6.4,7.54)*(1-ramp(t,8,8.74))
  yaw+=.16*ramp(t,8.67,9.38)*(1-ramp(t,9.38,10.21))
  if(edit){
   gl.uniform4f(camLoc,edit.x,edit.y,edit.z,edit.yaw)
   gl.uniform1f(tiltLoc,edit.tilt)
  }else gl.uniform4f(camLoc,x,y,z,yaw)
  gl.uniform1f(timeLoc,t);gl.uniform1f(lightLoc,flash)
  gl.uniform1f(pitchLoc,edit?0:.006*sin(2*u)-recoil*.043+.08*ramp(t,6.5,7.8)*(1-ramp(t,8,9.3)))
  gl.clearColor(.04,.012,.065,1)
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  bind(world);gl.drawArrays(gl.TRIANGLES,0,count)
  out.length=0
  // The bad level used a world offset for socket-relative flame sprites.
  const lift=missing?1.18:0
  let torchGap=0
  for(let [fx,fy,fz] of fires)if(fz>(edit?edit.z:z)-3){
   const bottom=fy+lift
   if(fz>z&&fz-z<8)torchGap=max(torchGap,bottom-(fy+.05))
   plane(fx,bottom,fz,1.16,1.41+.09*sin(fz*3+u*21),5,1,atan2(fx-(edit?edit.x:x),fz-(edit?edit.z:z)))
  }
  plane(0,4.3*ramp(t,10.95,12.1),23.12,3.74,4.08,2)
  plane(0,0,53.12,3.74,4.08,2)
  if(t<8.24)plane(-.86,.94+sin(u*10)*.09,17.57,.9,.9,4,1,yaw)
  function embers(fx,fy,fz,a,n,id){
   for(let j=0;j<n;j++){
    let v=(j*27.32)%3.4+1,sz=(id===13?.17:1)*(.02+.12*(1-a))
    plane(fx+v*a*cos(j*8),fy+v*a*sin(j*8)+a*(1-2*a),fz-a*(.4+j%3),sz,sz,id,j%4*.3,yaw)
   }
  }
  function enemy(fx,fz,end,now){
   const d=now-end,h=1.5+.16*sin(now*5)
   if(d<0){
    const size=2.8+.12*sin(now*8)
    plane(fx,h-size*.46,fz,size,size*.94,8,now>end-1.5?flash:0,yaw)
   }else if(d<.7){
    if(d<.27)plane(fx,h-1,fz,2.1,2.1,7,1,yaw)
    embers(fx,h,fz,d*1.3,50,12)
   }
  }
  for(let a of foes)enemy(...a,t)
  if(t>11){enemy(-.99,38.35,2.31,0);enemy(1.18,47.8,6.19,0);plane(-.86,.94+sin(u*10)*.09,47.57,.9,.9,4)}
  if(t>8.24&&t<9.1)embers(-.86,1.25,17.65,t-8.24,32,13)
  for(let i=0;i<70;i++){
   let a=(i*.387+t*.2)%1
   plane((i%2?1:-1)*(2.6+i%9*.38),a*3.6-.6,(i*8.57)%30+30*Math.floor((z+30-(i*8.57)%30)/30),.027,.045,12,.75,yaw)
  }
  const gunX=240+Math.round(5*sin(u*14)),gunY=165+Math.round(abs(sin(u*14))*5+20*recoil)
  if(age<.14)overlay(11,gunX-39,gunY-27,78,78)
  if(!edit)overlay(10,gunX-65,gunY,130,130)
  bind(moving);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(out),gl.DYNAMIC_DRAW)
  gl.drawArrays(gl.TRIANGLES,0,out.length/7)
  return {t,x,z,yaw,pose,torchGap,ammo,fire:age<.18,key:t>=8.24&&t<10.95,door:t>10.95,cleared:z>=24.3&&pose.grounded}
 }
 return {render,props:imgs[1]}
}

return {createKeep}})();
const {hud,qa,display}=(()=>{
function panel(w,h){
 let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')
}
const hud=panel(480,270),qa=panel(1440,810)
hud.imageSmoothingEnabled=false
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
 tint.addColorStop(0,'#08080800');tint.addColorStop(1,'#08080891')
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
  hud.drawImage(img,0,0,80,80,435,11,31,31)
  if(t<8.38)rect(0,0,480,270,'#07efff25')
 }
 const {y,vy,grounded}=s.pose
 const falling=y<0
 // The playtest shows the player's position as the gate floor gives way.
 const state=grounded?'GROUND':'FALL'
 const color=falling?'#ff7757':'#90edbb'
 const area=s.z<9.75?'YARD':s.z<18?'BRIDGE':'GATE'
 hud.save()
 hud.translate(0,146)
 rect(7,7,150,75,'#07090dea')
 hud.font='bold 15px monospace'
 const line=(v,x,y,ink='#ffffff')=>{hud.fillStyle=ink;hud.fillText(v,x,y)}
 line(area,14,23,'#d5dae2');line(state,93,23,color)
 const value=v=>(Math.abs(v)<.005?0:v).toFixed(2)
 line('X '+value(s.x),14,41)
 line('Z '+value(s.z),86,41)
 line('Y '+value(y)+' m',14,59,color)
 line('VY '+value(vy)+' m/s',14,77)
 hud.restore()
 const stage=falling?'Below the map':t<2.31?'Clear the courtyard':t<6.19?'Clear the bridge':t<8.24?'Collect the key':t<10.8?'Approach the gate':t<12.1?'Unlock the gate':!s.cleared?'Cross the threshold':'Gate cleared'
 const turn=Math.abs(s.yaw)>.04
 const input=t>=10.8&&t<11.17?'A':fire?'RT':turn?'LS ↑   RS '+(s.yaw<0?'←':'→'):'LS ↑'
 return {stage,input}
}

return {hud,qa,display}})();

;
const stamp=t=>'0'+Math.floor(t/60)+':'+String(Math.floor(t)%60).padStart(2,'0')
// Godot lighting pass. The same keys drive the tree, mouse, Inspector and WebGL.
const pairs=[24.65,31.15,37.65,44.15,50.65]
const lamps=[{name:'GateLight',pos:[0,2.8,22.25],start:19.43,end:1.25}]
for(const [i,z] of [22,18,13,8,3].entries()){
 const half=[2.5,2.05,2.05,3.1,3.1][i],h=[1,1.03,1.03,.86,.86][i]
 for(let side=0;side<2;side++){
  lamps.push({name:['Gate','BridgeB','BridgeA','YardB','YardA'][i]+(side?'_R':'_L'),pos:[side?half:-half,h+.65,z],start:pairs[i]+1.35+side*2.35,end:[1.05,.97,.91,.84,.76][i]})
 }
}
// Project the same world-space anchors used by the WebGL camera into the
// 481 x 585 crop in Godot. Both the pointer hotspot and the gizmo use this.
function editorPoint(edit,x,y,z){
 const dx=x-edit.x,dz=z-edit.z,dy=y-edit.y,a=edit.yaw,b=edit.tilt
 const h=dx*Math.sin(a)+dz*Math.cos(a),D=h*Math.cos(b)+dy*Math.sin(b)
 return [433.5+585/270*240*.93*(dx*Math.cos(a)-dz*Math.sin(a))/D,426.5-585/2*1.653*(dy*Math.cos(b)-h*Math.sin(b))/D]
}
const lampKeys=[[19.22,993,411]],lampDrags=[]
for(const [i,l] of lamps.entries()){
 const b=l.start
 if(i%2===1){
  const s=b-1.35
  // Pull the view up from the near paving toward the next pair of fires.
  const row=(i-1)/2
  lampKeys.push([s,1000,[557,614,601,625,619][row],1],[s+.83,978,[325,261,248,253,236][row]])
  lampDrags.push([s,s+.83])
 }
 l.select=b+.43;l.from=b+1.06;l.to=b+(i?1.87:2.61)
 lampKeys.push([l.select,0,0,1],[b+.61,0,0],
  [l.from,1337,393,1],[l.to,1337+l.end*60,393],[l.to+.17,1337+l.end*60,393])
 lampDrags.push([l.from,l.to])
 if(!i){
  lampKeys.push([22.72,891,469,1],[23.76,1079,432],[24.02,1079,432])
  lampDrags.push([22.72,23.76])
 }
}
for(const l of lamps){
 const [x,y]=editorPoint(lightingState(l.select),...l.pos)
 const k=lampKeys.findIndex(key=>key[0]===l.select)
 for(const i of [k,k+1]){lampKeys[i][1]=534+x;lampKeys[i][2]=y}
}
lampKeys.push([56.85,994,417],[57.35,1012,438,1],[58.69,1010,395],[68.55,1010,395])
lampDrags.push([57.35,68.45])
function lightingCursor(t){
 const i=lampKeys.findLastIndex(p=>p[0]<=t),a=lampKeys[i],b=lampKeys[i+1]||a
 const u=b===a?0:smooth(t,a[0],b[0])
 return {x:a[1]+(b[1]-a[1])*u,y:a[2]+(b[2]-a[2])*u,down:a[3]&&t-a[0]<.13||lampDrags.some(([s,e])=>t>=s&&t<e)}
}
function lightingState(t){
 const values=lamps.map(l=>l.end*smooth(t,l.from,l.to))
 const step=lamps.findLastIndex(l=>t>=l.select)
 const between=pairs.some(s=>t>=s&&t<s+1.78)
 const active=between||t>=57.35||t>=22.72&&t<pairs[0]?-1:step
 const selected=lamps[active],modified=lamps.some(l=>t>=l.from&&t<l.to+.39)
 // Move the editor camera from the gate back to the courtyard, then walk in.
 let x=1.55-3.3*smooth(t,22.72,23.76),y=3.85,z=14.15
 let yaw=Math.atan2(-x,22.25-z),tilt=-.17
 const poses=[[0,5.6,14.4,0,-.4],[.3,6.95,10.65,-.03,-.48],[-.4,7.45,5.15,.04,-.52],[0,8.65,-.15,0,-.58],[0,8.8,-5.6,0,-.56]]
 const blend=(v,k)=>{[x,y,z,yaw,tilt]=[x,y,z,yaw,tilt].map((a,i)=>a+(v[i]-a)*k)}
 pairs.forEach((s,i)=>blend(poses[i],smooth(t,s,s+.83)))
 const walk=smooth(t,58.7,68.45)
 blend([.22*Math.sin(walk*6.28),2.36+Math.sin(walk*33)*.055,-3.9+21.5*walk,0,-.065+.1*walk],smooth(t,57.35,58.69))
 return {x,y,z,yaw,tilt,energy:values[0],values,positions:lamps.map(l=>l.pos),active,selected,modified,t}
}

// A single timeline drives the cursor, focus, animation, inspector and chat.
const desktopIcons='<svg viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#5865f2"/><path fill="#fff" d="M9 8L13 7L14 9H18L19 7L23 8Q28 15 27 22L21 25L19 22L22 20Q16 23 10 20L13 22L11 25L5 22Q4 15 9 8"/><g fill="#5865f2"><ellipse cx="12" cy="16" rx="2" ry="2.7"/><ellipse cx="20" cy="16" rx="2" ry="2.7"/></g></svg><svg viewBox="0 0 32 32"><path stroke="white" fill="#4a94ca" d="M3 22V13L1 10L6 5L9 8L13 6V2H19V6L23 8L26 5L31 10L29 14V22Q16 35 3 22Z"/><g fill="white"><circle cx="10" cy="15" r="4"/><circle cx="22" cy="15" r="4"/></g><g fill="#303444"><circle cx="11" cy="15" r="2"/><circle cx="21" cy="15" r="2"/></g><path stroke="white" stroke-width="2" fill="none" d="M3 20H8V23H13V21H19V23H24V20H29"/></svg>'
const cursorKeys=[[0,330,396],[22.6,330,396],[23.3,410,560],[24.2,468,548],[25.09,468,548],[25.73,1146,694],[25.9,1146,694,1],[26.3,1048,400],[26.61,913,303],[26.91,730,263,1],[27.45,1057,415],[27.8,729,312,1],[28.35,1041,408],[28.69,993,660,1],[29.05,1105,615],[31.67,1105,615],[32.1,1379,80,1],[32.68,310,556],[33.85,307,539],[34.3,301,578],[35.5,304,547],[46.2,306,541],[47.13,842,446],[47.83,631,269,1],[48.22,780,350],[48.83,1335,393],[49.15,1335,393,1],[50.29,1401,393],[50.6,1401,393],[51.08,1036,385],[51.89,923,421],[52.82,1010,395],[54,1010,395],[60.58,1010,395],[61.32,1110,692,1],[61.98,1008,662,1],[62.4,1354,471],[67.9,1354,471]]
function smooth(t,a,b){let v=Math.max(0,Math.min(1,(t-a)/(b-a)));return v*v*(3-2*v)}
// Leave the pointer in the message gutter until the developer goes to reply.
const reportLead=15,replyMove=1.5-reportLead,ackFocus=replyMove+.4,ackSent=ackFocus+2.45,ackMinimize=ackSent+2.15
const reportMoves=[[-reportLead,1328,547],[replyMove,1328,547],[ackFocus,1002,660,1],[ackFocus+.38,1329,538],[ackMinimize-.67,1329,538],[ackMinimize,1306,80,1],
 [59.5,1010,395]]
function pointerAt(t){
 if(t>=60.58&&t<61.98){
  const click=t>=61.32,k=click?smooth(t,61.32,61.98):smooth(t,60.58,61.32)
  const [x,y]=discordIcon
  return {x:click?x+(1008-x)*k:1010+(x-1010)*k,y:click?y+(662-y)*k:395+(y-395)*k,down:click&&t<61.45}
 }
 const keys=t<=59.5?reportMoves:cursorKeys
 let i=keys.findLastIndex(row=>row[0]<=t),p=keys[i],q=keys[i+1]||p
 let v=p===q?0:smooth(t,p[0],q[0])
 return {x:p[1]+(q[1]-p[1])*v,y:p[2]+(q[2]-p[2])*v,down:p[3]&&t-p[0]<.15||t>=49.15&&t<50.29}
}
const viewport=document.createElement('canvas')
viewport.width=480;viewport.height=270
const viewportCtx=viewport.getContext('2d'),imgData=viewportCtx.createImageData(480,270),buf=new Uint8Array(480*270*4)
let editorFrame=null,viewHash=''
function sampleEditor(keep,t){
 const edit=lightingState(t)
 editorFrame=edit
 const hash=[edit.x,edit.y,edit.z,edit.tilt,edit.yaw,edit.energy,...(edit.values||[])].join('|')
 if(hash===viewHash)return
 viewHash=hash
 keep.render(9.58,false,edit)
 gl.readPixels(0,0,480,270,gl.RGBA,gl.UNSIGNED_BYTE,buf)
 for(let i=0;i<270;i++)imgData.data.set(buf.subarray(i*1920,(i+1)*1920),(269-i)*1920)
 viewportCtx.putImageData(imgData,0,0)
}
function drawWorkspace(t,c,box,text,line,dot,poly){
 const light='#d4dfeb',muted='#95a4bd',active='#8bc4ff',yellow='#ffdb68',dark='#202531',base='#2b3342',field='#1e2430'
 const label=(v,x,y,size=14,col=light,bold=500)=>text(v,x,y,size,bold,col)
 const clip=(x,y,w,h)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip()}
 const selected=!!editorFrame?.selected,modified=editorFrame?.modified
 function cube(x,y,col){
  poly([[x,y-7],[x+7,y-3],[x,y],[x-7,y-3]],col)
  poly([[x-7,y-2],[x-1,y+1],[x-1,y+8],[x-7,y+4]],col)
  poly([[x+7,y-2],[x+1,y+1],[x+1,y+8],[x+7,y+4]],col)
 }
 function bulb(x,y){
  dot(x,y,4,yellow)
  for(let i=0;i<8;i++){let a=i*Math.PI/4;line([x+6*Math.cos(a),y+6*Math.sin(a)],[x+8*Math.cos(a),y+8*Math.sin(a)],yellow,1.2)}
 }
 function iconFace(x,y){
  let col='#5eace2'
  box(x-8,y-5,16,13,col,4);box(x-2,y-9,4,5,col)
  for(let s of [-1,1]){dot(x+s*7,y-5,2.5,col);dot(x+s*4,y,2.4,'#fff');dot(x+s*3.5,y,1.3,dark)}
  line([x-5,y+4],[x+5,y+4],'white',1)
 }
 const edit=editorFrame
 if(edit){
  c.save();c.translate(534,0)
  box(0,0,906,762,dark)
  iconFace(16,15);label((modified?'(*) ':'')+'gatehouse.tscn  –  Hell Owes Me  –  Godot Engine',35,20,14)
  label('—         □         ×',797,20)
  box(0,29,906,40,'#252c39')
  label('Scene   Project   Debug   Editor   Help',10,55)
  label('2D',311,55,15,'#8acaff');cube(347,49,'#ff868c');label('3D',361,55,16,active,700)
  label('Script     Game     AssetLib',398,55,14)
  label('▶    Ⅱ    ■    ▷   ▣',628,55,16);label('Forward+  ▾',814,54,14,'#f68f9d',600)
  const tab=(x,y,w,name)=>{box(x,y,w,29,base,4);label(name,x+9,y+20,14,'#eef3fc',600)}
  tab(4,70,62,'Scene');label('Import',77,90);label('⋮',165,90,19)
  box(4,98,179,306,base);label('+     ⛓      ⋮',12,121,18);box(10,130,165,23,field,4);label('Filter Nodes',16,146,13,muted)
  box(9,158,169,240,field,3)
  const idx=edit.active,source=lamps[Math.max(0,idx)],power=edit.values[idx]||0,range=idx>0?3.8:5
  const dragging=selected&&edit.t>=source.from&&edit.t<source.to
  if(!selected)box(11,159,161,19,'#3a5978',3)
  label('⌄',9,174,12);cube(26,169,'#ff868c');label('Gatehouse',39,174,13)
  lamps.forEach(({name},i)=>{
   const y=190+i*19
   if(i===idx)box(11,y-10,161,19,'#3a5978',3)
   c.globalAlpha=edit.values[i]||i===idx?1:.44
   bulb(38,y);c.globalAlpha=1
   label(name,53,y+5,13,i===idx?'#fff':light,i===idx?700:500)
   dot(162,y,4,muted);dot(162,y,2,dark)
  })
  tab(4,410,102,'FileSystem');label('⋮',164,431,17)
  box(4,438,179,291,base)
  label('‹   ›    res://levels/',13,458);box(11,468,164,24,field,4);label('Search Files',17,485,13,muted)
  box(10,498,165,226,field)
  ;['Favorites','res://','art','levels','scripts','shaders','textures'].forEach((n,i)=>{
   let x=i<2?18:34,y=517+i*22
   if(i===3)box(11,y-16,162,21,'#3a5978')
   label(i===1?'⌄':'›',x,y);box(x+14,y-10,14,10,'#80b7e4',2);box(x+14,y-12,7,4,'#80b7e4',1)
   label(n,x+34,y,13)
  })
  line([9,664],[175,664],base,4);cube(28,680,'#ff8889');label('gatehouse.tscn',46,685,13)
  cube(28,704,'#ff8889');label('bridge.tscn',46,709,13)
  tab(188,70,162,modified?'     gatehouse (*)  ×':'     gatehouse       ×');cube(204,84,'#ff9092')
  label('+',363,90,20);label('⋮    ⛶',635,90,18)
  box(188,99,491,627,base)
  label('↖     ✥     ⟳     ⤢     |     ▦     ⋮      Transform ▾    View ▾',200,123,16)
  clip(193,134,481,585)
  // Center crop the wide camera to the 3D viewport. Preserve the projection.
  c.imageSmoothingEnabled=false
  const scale=585/270
  c.drawImage(viewport,433.5-240*scale,134,480*scale,585)
  const P=(...pos)=>editorPoint(edit,...pos)
  const [lx,ly,lz]=source.pos,[u,v]=P(lx,ly,lz)
  c.save();c.globalCompositeOperation='lighter'
  lamps.forEach(({pos},i)=>{
   const d=(pos[0]-edit.x)*Math.sin(edit.yaw)+(pos[2]-edit.z)*Math.cos(edit.yaw)
   if(d<1.5)return
   const [px,py]=P(...pos),r=Math.min(155,(i?485:690)/d)
   if(edit.values[i]>0){
    const glow=c.createRadialGradient(px,py,0,px,py,r)
    glow.addColorStop(0,i?'#ffcf6da0':'#ffca6752');glow.addColorStop(.36,'#ff832029');glow.addColorStop(1,'#ff651000')
    c.globalAlpha=Math.min(.44,edit.values[i]*.36)*(i?.94+.06*Math.sin(edit.t*9+i*8):1)
    box(px-r,py-r,r*2,r*2,glow);c.globalAlpha=1
   }
   if(i!==idx&&edit.t<57.35&&!edit.values[i]){
    const over=Math.max(0,1-Math.abs(edit.t-lamps[i].select)/.27)
    c.globalAlpha=.38+.62*over;bulb(px,py);c.globalAlpha=1
   }
  })
  c.restore()
  if(selected){
   const z0=Math.max(Math.ceil(edit.z+2),Math.round(lz)-4),z1=Math.min(23,Math.round(lz)+4)
   for(let x=-4;x<=4;x++)line(P(x,.02,z0),P(x,.02,z1),x?'#ffffff35':'#438dff99',x?1:2)
   for(let z=z0;z<=z1;z++)line(P(-4,.02,z),P(4,.02,z),'#eeeeef3a',1)
   for(let i=0;i<3;i++){
    c.beginPath();for(let j=0;j<=96;j++){
     let q=j*Math.PI/48,r=range*Math.cos(q),z=range*Math.sin(q)
     c.lineTo(...P(lx+(i===0?0:r),ly+(i===0?r:i===1?z:0),lz+(i===1?0:z)))
    }
    c.strokeStyle='#ffdb6585';c.lineWidth=1.2;c.stroke()
   }
   for(const [x,y,col] of [[0,-96,'#85f054'],[105,23,'#ff505d'],[-59,51,'#548cff']]){
    line([u,v],[u+x,v+y],col,3)
    c.save();c.translate(u+x,v+y);c.rotate(Math.atan2(y,x));poly([[7,0],[-9,-6],[-9,6]],col);c.restore()
   }
  }
  if(selected)bulb(u,v)
  box(201,142,104,26,'#151922ba',4);label('Perspective ▾',210,160,14,'#fff')
  for(const [x,y,id,color] of [[612,158,'Y','#85ed51'],[644,195,'X','#ff656a'],[589,211,'Z','#689afe']]){
   line([613,193],[x,y],color,2);dot(x,y,10,color);label(id,x-4,y+5,13,dark,700)
  }
  c.restore()
  tab(685,70,88,'Inspector');label('Node   History',787,90,13)
  box(684,99,218,629,base)
  label('▧   ⌑    ▣     ⋮              ‹    ›',695,122,17)
  box(691,133,204,26,field,4)
  if(selected)bulb(706,146);else cube(706,146,'#ff9092')
  label(selected?source.name:'Gatehouse',722,151)
  box(691,165,204,25,field,4);label('Filter Properties',700,183,13,muted)
  function head(name,y){box(691,y,204,24,'#1c222e');label('⌄   '+name,697,y+17,14,'#d8e3f3',600)}
  function row(name,val,y,ink=light){
   label(name,698,y+17,13)
   box(795,y,96,24,field,3)
   if(val==='#')box(798,y+3,89,18,'#ffbe64',2)
   else label(val,802,y+17,14,ink)
  }
  if(selected){
   head('OmniLight3D',199);row('Range',range.toFixed(1)+' m',228);row('Attenuation','1.0',256);row('Shadow Mode','Dual P.  ▾',284)
   head('Light3D',316);row('Color','#',349);if(dragging)box(793,379,100,28,active,4)
   row('Energy',power.toFixed(2),381,yellow)
   box(803,403,power*60,3,active)
   row('Indirect Energy','1.0',411);row('Specular','0.5',441)
   head('Shadow',475);row('Enabled','☑  On',503)
   head('Distance Fade',536);head('Node3D',566);head('Transform',596);head('Visibility',626);head('Node',656)
  }else{
   head('Node3D',199);head('Transform',229)
   row('Position','x    0.0 m',259,'#ffa0a1');row('','y    0.0 m',286,'#9fe681');row('','z    0.0 m',313,'#86bbff')
   row('Rotation','x    0.0°',347,'#ffa0a1');row('','y    0.0°',374,'#9fe681');row('','z    0.0°',401,'#86bbff')
   row('Scale','x    1.0',435,'#ffa0a1');row('','y    1.0',462,'#9fe681');row('','z    1.0',489,'#86bbff')
   head('Visibility',526);head('Node',557);head('Process',587);head('Physics Interpolation',617);head('Script',647)
  }
  label('Output     Debugger     Audio     Animation     Shader Editor',193,750,14)
  label('Godot Engine',800,749,14,muted)
  c.restore()
 }
 // Fictional server and local, scripted messages. No Discord connection.
 function plusIcon(x,y,r,color){
  const half=r/5
  box(x-r,y-half,2*r,2*half,color,half)
  box(x-half,y-r,2*half,2*r,color,half)
 }
 function attachmentButton(x,y){
  dot(x,y,12,'#b7b9c5')
  plusIcon(x,y,7,'#373840')
 }
 function discord(x,y,r){
  box(x-r,y-r,r*2,r*2,'#5865f2',r*.64)
  c.save();c.translate(x,y);c.scale(r/16,r/16)
  c.fillStyle='white';c.fill(new Path2D('M-8 -7 L-4 -9 L-3 -7 H3 L4 -9 L8 -7 Q13 1 11 7 L6 9 L4 6 L7 5 Q0 8 -7 5 L-4 6 L-6 9 L-11 7 Q-13 0 -8 -7'))
  dot(-4,0,2.2,'#5865f2');dot(4,0,2.2,'#5865f2');c.restore()
 }
 const colors=['#65d5b9','#f6b56f','#a8a0ff','#f3849d','#76bdf7']
 function avatar(x,y,i,r=20){
  c.save();c.translate(x,y);c.scale(r/20,r/20)
  dot(0,0,20,colors[i]);c.beginPath();c.arc(0,0,20,0,7);c.clip()
  box(-15,5,30,20,'#293353',7);box(-12,-10,24,23,'#3c2c49',4)
  box(-10,-5,20,14,i===3?'#be6940':'#ffd292',3)
  for(let a of [-1,1])box(a*5-1,-2,3,5,'#25243c')
  box(-3,6,6,2,'#b46340')
  if(i%2){box(-14,-11,28,6,'#a22940');box(-8,-15,17,5,'#ef4861');box(-2,-8,19,4,'#ff8670')}
  else{box(-12,-13,14,10,'#423352');box(-6,-16,14,7,'#423352');box(5,-10,5,7,'#423352')}
  c.restore()
 }
 const closing=t>=61.32
 if(!closing&&t>=ackMinimize)return
 const sent=t>=ackSent,posted=t>=66.65
 const ack='i’m checking it out right now'
 const replyLines=['@Mika fixed it! just pushed a new build','let me know if it works for you']
 function chatLine(str,x,y){
  if(!str.startsWith('@Mika')){label(str,x,y,21,'#eeeef2');return c.measureText(str).width}
  c.save();c.font='600 21px "Segoe UI",Arial,sans-serif'
  const width=Math.ceil(c.measureText('@Mika').width)+10
  c.restore();box(x-4,y-21,width,27,'#474c87',5)
  label('@Mika',x,y,21,'#e3e5ff',600)
  label(str.slice(5),x+width,y,21,'#eeeef2')
  return width+c.measureText(str.slice(5)).width
 }
 const X=544,Y=60
 c.save();c.translate(X,Y)
 c.shadowColor='#0009';c.shadowBlur=26;box(0,0,864,653,'#16171c',12);c.shadowBlur=0
 box(0,0,864,40,'#191a20',10)
 discord(24,20,12);label('Discord',45,26,17,'#e6e7eb',600)
 label('‹    ›              Hell Owes Me',262,27,17,'#eee',600);label('—      □       ×',740,26,18)
 box(5,41,61,599,'#16171c')
 for(let i=0;i<4;i++){
  let y=78+i*66
  box(11,y-24,48,48,['#32333b','#5865f2','#257b76','#454055'][i],i===1?14:23)
  if(!i)discord(35,y,17)
  else if(i===1){box(0,y-19,5,38,'#eee',3);c.drawImage(guest.querySelector('.shortcut img'),14,y-21,42,42)}
  else if(i===2)label('PX',21,y+7,20,'white',700)
  else plusIcon(35,y,10,'white')
 }
 box(66,40,203,607,'#202127',7);box(270,40,591,607,'#292a31',7)
 label('Hell Owes Me   ⌄',79,74,18,'white',700)
 line([66,92],[859,92],'#151519')
 label('⌄    COMMUNITY',79,127,14,muted,700)
 ;['announcements','general','bug-reports','suggestions','screenshots','off-topic'].forEach((ch,i)=>{
  const y=145+i*44,on=i===2
  if(on)box(74,y-1,188,39,'#404149',7)
  label('#',83,y+25,22,'#a4a6b0');label(ch,107,y+25,18,on?'white':'#bcbeca',on?600:500)
 })
 label('⌄    VOICE',79,454,14,muted,700)
 label('◀))   Game night',83,492,17,'#c4c6d2')
 avatar(117,528,4,13);label('cal',142,534,17)
 box(7,579,256,66,'#1c1d24',8);avatar(38,612,0,21);dot(53,627,6,'#37c785')
 label('james',69,609,18,'white',600);label('Online',69,629,14);label('♩    ◉    ⚙',159,620,20)
 label('#',287,75,26,'#aaaeb9');label('bug-reports',313,74,21,'white',700)
 label('♧     ◇   ',576,74,21);box(673,50,169,34,'#1b1c22',6);label('Search',687,73,17,'#c5c6cc');dot(819,65,7,light);dot(819,65,5,'#1b1c22');line([823,70],[829,76],light,2)
 clip(273,94,586,466)
 let y=-48-Math.round(76*smooth(t,ackSent,ackSent+.19)+102*smooth(t,66.65,66.86))
 function msg(i,name,time,copy){
  avatar(306,y+24,i)
  if(time<'10:23 AM')time=time.replace('10:', '9:')
  label(name,342,y+16,19,colors[i],650)
  let tx=350+c.measureText(name).width
  if(i===0){box(tx,y,44,19,'#5363cc',4);label('DEV',tx+7,y+14,13,'white',700);tx+=52}
  label(time,tx,y+16,14,'#a0a3ad')
  for(const [j,l] of copy.entries())chatLine(l,342,y+45+j*26)
  y+=76+26*(copy.length-1)
 }
 msg(2,'Finn','10:12 AM',['is the update out yet?'])
 msg(0,'james','10:13 AM',['just went live!'])
 msg(4,'cal','10:15 AM',['got it. controller feels good now'])
 msg(1,'Mika','10:18 AM',['just tried the new map','the courtyard looks sick'])
 msg(2,'Finn','10:20 AM',['yeah love the new lighting'])
 msg(0,'james','10:22 AM',['thanks! did the lighting last night'])
 if(!sent){
  line([283,y-18],[776,y-18],'#f05c62',1.5)
  box(775,y-28,49,20,'#de4249',5);label('NEW',782,y-13,13,'white',700)
 }
 msg(1,'Mika','9:42 AM',['i just fell through the floor lol','right by the gate on the new map','also why are the flags pink now?'])
 if(sent)msg(0,'james','10:24 AM',[ack])
 if(posted)msg(0,'james','10:25 AM',replyLines)
 box(851,235,5,149,'#18191e',3)
 c.restore()
 if(closing){
  const answer=replyLines.join('\n')
  let n=0,clock=62.04
  for(const ch of answer){
   if(t<clock)break
   n++;clock+=ch==='\n'?.12:ch===','||ch==='.'?.11:ch===' '?.062:.046+.012*Math.sin(n*2.7)
  }
  const copy=posted?'':answer.slice(0,n),rows=copy.split('\n')
  const offset=26*(rows.length-1)
  box(285,566-offset,558,65+offset,'#373840',10)
  attachmentButton(312,599)
  label('GIF   ☺',756,606,19,'#c9cbd3',650)
  let width=0
  if(!copy)label('Message #bug-reports',338,607,21,'#a8aab6')
  else rows.forEach((r,i)=>width=chatLine(r,338,607-offset+26*i))
  if(!posted&&t>=61.98&&(n<answer.length||t%1<.75))box(338+width,584,2,28,'#fff')
  c.restore();return
 }
 box(285,566,558,65,'#373840',10)
 attachmentButton(312,599)
 const answer=ack,focus=ackFocus
 const delay=[0,1,2,3,4.5,5.35,6.21,7.1,8.2,9.1,10.1,11,12.2,13,14,15.2,16.1,17,18.2,19,20,21.1,22.5,23.3,24.2,25,26.1,27,28,29,30,31,32.1]
 let count=delay.filter(k=>t>=focus+.09+k*.072).length
 const reply=t>=focus+.09&&!sent?answer.slice(0,count):''
 label(reply||'Message #bug-reports',338,607,21,reply?'white':'#a8aab6')
 if(t>focus&&!sent&&t%1<.8)box(338+(reply?c.measureText(reply).width:0),583,2,29,'white')
 label('GIF   ☺',756,606,19,'#c9cbd3',650)
 c.restore()
}

// A second, independent 3D set for the lighting lesson. All coordinates in metres.
function makeVault(){
 const canvas=document.createElement('canvas')
 canvas.width=640;canvas.height=360
 const g=canvas.getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:true})
 if(!g)return null
 const program=g.createProgram()
 function shader(kind,code){
  const sh=g.createShader(kind);g.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+code);g.compileShader(sh)
  if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh))
  g.attachShader(program,sh)
 }
 shader(g.VERTEX_SHADER,`
 layout(location=0) in vec3 p;
 layout(location=1) in vec2 attr;
 uniform vec3 eye;
 uniform vec2 pan;
 out vec3 pos;
 out vec2 mat;
 void main(){
  vec3 v=p-eye;
  float sy=sin(pan.x),cy=cos(pan.x),sp=sin(pan.y),cp=cos(pan.y);
  float d=v.z*cy+v.x*sy;
  float z=d*cp+v.y*sp;
  gl_Position=vec4((v.x*cy-v.z*sy)*1.22,(v.y*cp-d*sp)*2.169,1.002*z-.14,z);
  pos=p;mat=attr;
 }`)
 shader(g.FRAGMENT_SHADER,`
 in vec3 pos;
 in vec2 mat;
 uniform vec3 eye;
 uniform vec4 state;
 uniform vec2 pan;
 out vec4 frag;
 float hash(vec2 p){vec3 v=fract(p.xyx*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
 float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
 void main(){
  float t=state.x,pass=state.y,gray=state.z;
  if(state.w>0.)pass=smoothstep(state.w-.002,state.w+.002,gl_FragCoord.x/640.);
  vec3 p=pos;int id=int(mat.x+.5);
  vec3 v=normalize(pos-eye);
  float r=length(v.xy-vec2(.34,.27));
  vec3 sky=mix(vec3(.95,.45,.28),vec3(.165,.10,.35),smoothstep(.0,.39,v.y));
  sky+=vec3(.95,.59,.22)*exp(-r*7.)+vec3(1.,.9,.51)*(1.-smoothstep(.067,.069,r));
  sky+=vec3(.21,.093,.047)*smoothstep(.49,.53,noise(v.xy*vec2(6.,24.)+t*.023));
  vec3 col=sky;
  if(id!=9){
   vec3 n=normalize(cross(dFdx(p),dFdy(p)));
   vec2 uv=vec2(p.x+p.z*.71,p.y+p.z*.57);
   float grain=.79+.2*noise(uv*3.)+.095*noise(uv*41.);
   float sun=clamp(dot(n,normalize(vec3(.8,.65,.22))),0.,1.);
   float top=smoothstep(3.4,7.6,p.y+.72*p.x);
   col=vec3(.19,.27,.41)*mat.y*(.74+max(n.y,0.)*.54);
   col+=vec3(.88,.29,.09)*sun*top;
   if(id==6) col=vec3(.03,.075,.15)+.04*sun;
   if(id==7) col=vec3(.48,.06,.095);
   if(id==8) col=vec3(.89,.49,.16);
   float focus=0.;
   for(int i=-1;i<=1;i++){
    float x=float(i)*5.;
    vec3 d=p-vec3(x,2.,12.4);
    float power=i==0?.72+.54*pass:.72*(1.-pass);
    float f=power*(.97+.028*cos(4.*t+x)) / (1.+.206*dot(d,d));
    focus+=f;
    if(id==2 && abs(p.x-x)<1.72){
     float j=noise(p.xy*5.-vec2(0.,t*.27));
     col=mix(vec3(.035,.065,.13),vec3(1.,.45+.29*j,.12+.15*j),min(power*1.4,1.));
    }
   }
   vec3 fire=vec3(1.,.52,.135);
   col+=fire*focus*1.17;
   if(id==1){
    float stripes=abs(abs(p.x)-1.);
    float path=1.-smoothstep(.016,.032,stripes);
    float light=exp(-p.x*p.x*.38)*smoothstep(1.,13.,p.z);
    col+=pass*fire*(path*.78+light*(.3+.24*noise(uv*5.)));
    col*=.68+.3*min(1.,abs(p.x)*.18+.45);
   }
   if(id==3) col=fire*(.65+.4*sin(t*5.9+p.x)+2.*pass);
   if(id==4) col=mix(vec3(.066,.09,.19),vec3(.35,.18,.29),mat.y);
   col*=grain;
   col=mix(col,vec3(.86,.49,.41),.64*smoothstep(15.,45.,length(p-eye)));
  }
  col=mix(col,vec3(dot(col,vec3(.2126,.7152,.0722))),gray);
  vec2 q=gl_FragCoord.xy/vec2(640,360)-.5;
  frag=vec4(col*(1.04-.65*dot(q,q)),1.);
 }`)
 g.linkProgram(program)
 if(!g.getProgramParameter(program,g.LINK_STATUS))throw Error(g.getProgramInfoLog(program))
 g.useProgram(program)
 const data=[],pi=Math.PI
 let seed=51
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 function quad(a,b,c,d,id=0,k=1){for(let v of [a,b,c,c,d,a])data.push(...v,id,k)}
 function block(x,y,z,w,h,d,id=0,k=.62+.38*rand()){
  const a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,t=y+h
  const A=[a,y,l],B=[b,y,l],C=[b,y,r],D=[a,y,r],E=[a,t,l],F=[b,t,l],G=[b,t,r],H=[a,t,r]
  quad(A,B,F,E,id,k);quad(B,C,G,F,id,k*.68);quad(C,D,H,G,id,k*.8);quad(D,A,E,H,id,k*.83);quad(E,F,G,H,id,k*1.2);quad(A,B,C,D,id,k*.63)
 }
 quad([-110,-30,49],[110,-30,49],[110,110,49],[-110,110,49],9)
 for(let i=0;i<72;i++){
  let x=rand()*82-41,y=5+rand()*9
  block(x,-1,26+16*rand(),rand()*6+2,y,3,4,rand())
 }
 block(0,-.35,7,30,.3,36,6)
 for(let i=-9;i<=9;i++)for(let j=-2;j<16;j++)block(i*1.12,-.12,j*1.1,1.103,.12,1.084,1)
 for(let i=-1;i<=1;i++){
  const x=i*5
  for(let k=0;k<15;k++){
   function pt(a,r,z){return [x+Math.cos(a)*r,2.61+r*Math.sin(a),z]}
   const a=k*pi/15,b=(k+1)*pi/15-.005,R=k===7?2.33:2.1
   quad(pt(a,1.54,13),pt(b,1.54,13),pt(b,R,13),pt(a,R,13),0,1.18+rand()*.34)
   quad(pt(a,1.54,13),pt(b,1.54,13),pt(b,1.54,14),pt(a,1.54,14),6)
   quad(pt(a,1.56,13.99),pt(b,1.56,13.99),[x,2.61,13.99],[x,2.61,13.99],2)
   quad(pt(a,R,13.15),pt(b,R,13.15),pt(b,R,13.95),pt(a,R,13.95),0,.6)
  }
  block(x,0,14.1,3.12,2.62,.2,2)
  for(let s of [-1,1])for(let j=0;j<5;j++)block(x+s*1.84,j*.52,13.5,.6,.51,1)
 }
 for(let x of [-7.5,-2.5,2.5,7.5]){
  const h=Math.abs(x)>5?7.8:5.75
  block(x,0,13.5,1.36,h,2.2)
  for(let y of [0,.32,2.5,h-.24])block(x,y,13.45,1.68,.25,2.5,0,1.34)
  block(x,3,12.34,.74,h-3.44,.08,7)
  block(x,h,13.5,.72,.76,.72,0,1.13)
  for(let i=0;i<5;i++)block(x,h+.75+i*.16,13.5,.7-.127*i,.16,.7-.127*i,8)
 }
 for(let s of [-1,1]){
  for(let i=0;i<6;i++){
   let x=s*(5.9+.15*i),z=2+i*1.9
   block(x,0,z,.98,5+rand()*4,1.25)
   for(let y of [.2,.55,4.8])block(x,y,z,1.25,.22,1.64)
  }
  for(let j=0;j<3;j++){
   const z=3.64+j*3.4,x=1.88*s
   block(x,0,z,.47,.42,.47,6);block(x,.4,z,.32,.26,.32,3);block(x,.66,z,.53,.1,.53,6)
  }
  for(let i=0;i<100;i++)block(s*(2.32+rand()*3.4),0,rand()*12,.06+rand()*.3,.05+rand()*.32,.23,6)
 }
 const buffer=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buffer);g.bufferData(g.ARRAY_BUFFER,new Float32Array(data),g.STATIC_DRAW)
 for(let j=0;j<2;j++){g.enableVertexAttribArray(j);g.vertexAttribPointer(j,j?2:3,g.FLOAT,false,20,j?12:0)}
 const loc=n=>g.getUniformLocation(program,n),eye=loc('eye'),pan=loc('pan'),state=loc('state')
 g.enable(g.DEPTH_TEST)
 return (t,x,y,z,yaw,pitch,power,mono=0,split=-1)=>{
  g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)
  g.uniform3f(eye,x,y,z);g.uniform2f(pan,yaw,pitch);g.uniform4f(state,t,power,mono,split)
  g.drawArrays(g.TRIANGLES,0,data.length/5)
  return canvas
 }
}

// Independent, seekable motion graphics for the developer's second display.
// All scene points are authored in local world coordinates. No media fetches.
function setupLesson(){
 const canvas=document.getElementById('lesson'),c=canvas.getContext('2d')
 const tau=Math.PI*2,cos=Math.cos,sin=Math.sin
 let last=-1,vault,thumbs=[]
 function box(x,y,w,h,color,r=0){
  c.fillStyle=color
  if(!r)c.fillRect(x,y,w,h)
  else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 }
 function text(str,x,y,size,weight=500,col='#fff',font='Arial'){
  c.fillStyle=col;c.font=weight+' '+size+'px '+font+', sans-serif';c.fillText(str,x,y)
 }
 function line(a,b,col,width=2){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=col;c.lineWidth=width;c.stroke()}
 function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()}
 function poly(ps,color){
  c.beginPath();for(let p of ps)c.lineTo(...p);c.closePath();c.fillStyle=color;c.fill()
 }
 function yt(x,y,k=1){
  box(x,y,42*k,29*k,'#ff0033',8*k)
  poly([[x+17*k,y+7*k],[x+17*k,y+22*k],[x+30*k,y+14.5*k]],'#fff')
 }
 function videoChrome(t){
  box(0,0,534,762,'#111')
  box(0,0,534,70,'#202024');box(8,5,279,34,'#343437',8)
  yt(20,14,.52);text('Level design – YouTube',51,28,16)
  text('×     +',260,28,17);text('−        □        ×',402,28,18)
  box(0,38,534,40,'#343437');text('←   →   ↻',13,64,21)
  box(113,43,353,29,'#1f1f20',17);text('youtube.com/watch',139,63,15,400,'#ddd')
  text('•••',491,63,18)
  for(let i=0;i<3;i++)box(17,99+6*i,20,2,'#eee')
  yt(58,93,.97);c.save();c.translate(104,118);c.scale(.84,1);text('YouTube',0,0,31,800);c.restore()
  box(230,88,230,36,'#393939',22);box(231,89,187,34,'#121212',20);box(370,89,46,34,'#121212')
  text('level design',247,112,18)
  dot(435,104,8,'#eee');dot(435,104,6,'#393939');line([441,110],[448,117],'#fff',2)
  dot(495,106,16,'#357f77');text('J',490,113,19,700)
 }
 function thumb(n,x,y,w){
  const H=Math.round(w*9/16)
  c.save();c.translate(x,y);c.scale(w/240,H/135)
  box(0,0,240,135,'#222',7)
  if(thumbs[n])c.drawImage(thumbs[n],0,0,240,135)
  c.shadowBlur=6;c.shadowColor='#000'
  text(['SCALE','LIGHTING','VALUES'][n%3],10,119,29,850,n===1?'#ffe35e':'white')
  c.shadowBlur=0
  box(181,109,54,21,'#111c',3);text(['6:42','8:14','12:34'][n%3],187,125,16)
  c.restore()
 }
 function browse(){
   text('Guide Players With Light',17,468,28,700)
   dot(34,505,18,'#ffd161');poly([[20,512],[31,494],[37,504],[41,499],[49,512]],'#153949')
   text('Level Notes',63,512,20,700)
   box(214,488,114,35,'#eee',18);text('Subscribe',230,512,17,650,'#161616')
   box(405,488,102,35,'#262626',17);text('Share',430,512,18,600)
  c.save();c.beginPath();c.rect(0,540,532,222);c.clip()
  for(let i=0;i<5;i++){
   const y=551+i*143,n=i*2%3,w=221
   thumb(n,15,y,w)
   const title=[['Why your world','feels small'],['Guide Players','With Light'],['Grayscale tests','for level art']][n]
   text(title[0],w+30,y+28,22,680);text(title[1],w+30,y+54,22,680)
   text(['Blockout Club','Level Notes','Art Direction'][n],w+30,y+87,18,500,'#bbb')
   text(['3 weeks ago','2 days ago','1 month ago'][n],w+30,y+111,16,400,'#a4a4a4')
  }
  c.restore()
 }
 return function draw(t,clock){
  const frame=Math.floor(clock*24)
  if(last===frame&&!(clock-lead>=19.22&&clock-lead<68.55))return
  last=frame
  const elapsed=frame/24-lead,guide=elapsed>=19.22
  // The lesson leads the edit. Show the exit first, then the path, then a walkthrough.
  const time=!guide?(clock<4?clock:clock<12?47+clock-4:clock<19?55+clock-12:clock<28?63+clock-19:elapsed<15.22?72+clock-28:elapsed-15.22):
    elapsed<24.65?4+5*(elapsed-19.22)/5.43:
    elapsed<57.35?9+38*(elapsed-24.65)/32.7:elapsed<68.55?78+9*(elapsed-57.35)/11.2:87+elapsed-68.55
  if(vault===undefined){
   vault=makeVault()
   if(vault)for(let i=0;i<3;i++){
    const pic=document.createElement('canvas')
    pic.width=320;pic.height=180
    pic.getContext('2d').drawImage(vault(0,...[[-4,1.1,5,.49,.23,0],[0,1.65,0,0,.12,1],[3,7,1,-.25,-.32,1,1]][i]),0,0,320,180)
    thumbs.push(pic)
   }
  }
  videoChrome(t);browse()
  drawWorkspace(t,c,box,text,line,dot,poly)
  const h=134
  if(!vault)return
  // Frontal critique, overhead plan, a matched exposure wipe, then walk the route.
  const shot=time<4?0:time<9?1:time<18?2:time<22?3:time<27?4:time<35?5:time<40?6:time<47?7:time<55?8:time<63?9:time<72?10:time<78?11:12
  let z=-2.8+1.6*smooth(time,0,4),x=0,y=1.64,pitch=.07,yaw=0
  let power=smooth(time,4.4,5.85),mono=0,split=-1
  if(shot===2){y=11;pitch=-.70;z=-5+4*smooth(time,9,18);x=3-6*smooth(time,9,18);yaw=-Math.atan2(x,10-z)}
  if(shot===3){x=-3.8+4*smooth(time,18,22);z=3.1;y=1.1;pitch=.16;yaw=-Math.atan2(x,13-z)}
  if(shot===4)split=.9-.8*smooth(time,22.2,26.75)
  if(shot===5){z=9.9*smooth(time,27,35);pitch=.05+.03*sin(time);y+=.04*sin(10*time);x=.07*sin(time*5)}
  if(shot===6){mono=smooth(time,35.3,36.5);power=smooth(time,37,38.4)}
  if(shot===7){x=1.65*cos((time-40)*.57);yaw=-Math.atan2(x,12-z);z=-1.6+3*smooth(time,40,46);mono=1-smooth(time,40,41.2)}
  if(shot===8){x=3.2-6.4*smooth(time,47,55);y=6.4;pitch=-.43;z=0;yaw=-Math.atan2(x,9);power=smooth(time,48,52)}
  if(shot===9){x=-3.5;z=2;pitch=.09;yaw=.29;split=.91-.82*smooth(time,55.5,62.5)}
  if(shot===10){z=1+8*smooth(time,63,72);x=3*(1-smooth(time,63,70));yaw=-Math.atan2(x,13-z);y+=.035*sin(10*time)}
  if(shot===11){z=2;mono=1;pitch=.06;power=smooth(time,73.2,76)}
  if(shot===12){z=-2+10*smooth(time,78,87);pitch=.07;mono=1-smooth(time,78,79.4);y+=.04*sin(10*time)}
  c.save();c.beginPath();c.rect(0,h,534,300);c.clip();c.translate(0,h);c.scale(534/640,300/360)
  c.drawImage(vault(time,x,y,z,yaw,pitch,power,mono,split),0,0)
  function point(X,Y,Z){
   const d=(Z-z)*cos(yaw)+(X-x)*sin(yaw),w=d*cos(pitch)+(Y-y)*sin(pitch)
   return [320+390.4*((X-x)*cos(yaw)-(Z-z)*sin(yaw))/w,180-390.4*((Y-y)*cos(pitch)-d*sin(pitch))/w]
  }
  const gold='#ffdc70',cream='#fff5c5'
  function ring(x,y,r,k,col){
   if(k<=0)return
   c.beginPath();c.ellipse(x,y,r,r*1.13,.11,-1.2,-1.2+tau*k);c.strokeStyle=col;c.lineWidth=3.5;c.stroke()
  }
  function pill(str,X,Y,bg,ink){
   c.font='800 19px Arial';const w=c.measureText(str).width
   box(X-11,Y-21,w+22,29,bg,4);text(str,X,Y,19,800,ink)
  }
  const cap=guide?['','Light the doorway first.','Add a light to each flame.','Keep the doorway brightest.','Check how far the light spreads.','Work back along the bridge.','Check the contrast.','Dim the lights near spawn.','','','','','Walk the path to the door.'][shot]:['Which door would you choose?','Dim the side doors first.','Use small lights to mark the path.','Keep the brightest light at the exit.','Check both versions from spawn.','Walk the route without markers.','Does it still work in grayscale?','Check it from another angle.','Light the path in small steps.','Compare the view from the left.','Try entering from the right.','Check the contrast without color.','Follow the light to the exit.'][shot]
  if(shot===0||shot===1){
   for(let j=-1;j<=1;j++){
    const [X,Y]=point(5*j,2.12,13.32)
    const a=smooth(time,.4+(j+1)*.7,1.16+(j+1)*.7)
    if(j!==0)c.globalAlpha=1-power
    ring(X,Y,55,a,cream)
    c.globalAlpha=1
    if(j&&time>5.45){
     const m=15*smooth(time,5.45,5.82)
     line([X-m,Y-m],[X+m,Y+m],'#ff8768',5);line([X-m,Y+m],[X+m,Y-m],'#ff8768',5)
    }
   }
   if(shot===1){
    const e=smooth(time,5.8,7.6)
    c.setLineDash([9,7]);c.lineDashOffset=-time*34
    line([320,299],[320,299-117*e],gold,4);c.setLineDash([])
    if(e===1)poly([[309,190],[331,190],[320,175]],gold)
   }
  }
  if(shot===2){
   c.setLineDash([10,8]);c.lineDashOffset=-time*26
   line(point(0,.1,2),point(0,.1,2+11*smooth(time,9,14)),gold,4);c.setLineDash([])
   for(let i=0;i<3;i++)for(let sign of [-1,1]){
    const [X,Y]=point(1.88*sign,.5,3.64+3.4*i)
    ring(X,Y,12,smooth(time,10+i,10.6+i),cream)
   }
  }
  if(shot===4||shot===9){
   line([split*640,0],[split*640,360],'#fff',3);dot(split*640,180,10,'white')
   if(split>.19)pill('BEFORE',20,39,'#0d1522ed','#fff')
   if(split<.83)pill('AFTER',546,39,gold,'#14192a')
  }else{
   const introduction=!guide
   pill(introduction?'LEVEL DESIGN':guide?['','01   DOORWAY','02   FIRES','03   FOCAL POINT','','04   ROUTE','05   VALUES','06   BALANCE','','','','','07   WALKTHROUGH'][shot]:['01   EXIT TEST','02   CONTRAST','03   LIGHT PATH','04   FOCAL POINT','','05   PLAYTEST','06   VALUE CHECK','07   SECOND ANGLE','08   LIGHT SPACING','','09   SIDE ENTRY','10   CONTRAST','11   FINAL WALK'][shot],24,37,'#0d1222ec',gold)
  }
  c.font='700 23px Arial';let w=c.measureText(cap).width
  box(307-w/2,shot===0&&time<1.45?264:299,w+26,39,'#0b0c17e8',4)
  text(cap,320-w/2,shot===0&&time<1.45?291:326,23,700)
  c.restore()
  if(clock<1.45){
   box(0,402,534,32,'#000b');box(9,401,516,3,'#bbb8');box(9,401,516*(time+95)/494,3,'#ff0033')
   box(19,412,4,13,'white');box(26,412,4,13,'white')
   text(stamp(95+time).slice(1)+' / 8:14',64,425,14);text('CC     ⚙      ▭',412,425,16)
  }
 }
}

// Deterministic QA captures, generated from the game's render target, including
// on a direct seek. No downloaded screenshots or network access are involved.
const checkpoints=[['Courtyard',.78],['Bridge',5.12],['Gate',9.36],['Floor',13.54]]
const captures=[[],[]]
function renderGame(keep,t,prop){
 sampleEditor(keep,t)
 const route=routeTime(t),retest=t>=replayStart
 if(t>=21){
  for(let run=0;run<=+retest;run++){
   for(const [i,[name,sec]] of checkpoints.entries()){
    if(captures[run][i]||run===+retest&&route<sec)continue
    const view=keep.render(sec,!run)
    const pixels=new Uint8Array(480*270*4)
    gl.readPixels(0,0,480,270,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
    let pink=0,black=0
    for(let k=0;k<pixels.length;k+=4){
     if(pixels[k+1]!==0)continue
     if(pixels[k]===255&&pixels[k+2]===255)pink++
     if(pixels[k]===18&&pixels[k+2]===23)black++
    }
    const floor=i===3
    const failed=floor?view.pose.minY<-.2:pink>50&&black>50
    const info=floor?(failed?'Below floor   '+view.pose.y.toFixed(1)+' m':'On floor   0.0 m'):failed?'Flag texture missing':'Flags rendered'
    captures[run][i]={name,sec,info,failed,markerPixels:pink+black,torchGap:view.torchGap,cleared:view.cleared}
   }
  }
 }
 return keep.render(route,!retest)
}

// Three distinct tests. Repeated appearances of the same cloth error count once.
function issues(run){
 const samples=captures[run]
 if(samples.length!==checkpoints.length)return []
 return [
  samples.some(v=>v.markerPixels>100&&v.name!=='Floor'&&v.failed),
  samples.some(v=>v.torchGap>.12),
  samples[3].failed||!samples[3].cleared
 ]
}

;
const [n,count,opaque,rotors,fixed]=layout,canvas=document.getElementById('render')
const gl=canvas.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true,alpha:false,powerPreference:'high-performance'})
const {sin,cos,min,max}=Math,limit=(x,a,b)=>min(b,max(x,a))
async function geometry(){
 const r=await fetch('scene.bin')
 const bytes=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
 const vertices=new ArrayBuffer(n*16),v=new DataView(vertices),index=n<65536?new Uint16Array(count):new Uint32Array(count)
 let o=0
 for(let k=0;k<11;k++){
  let acc=0,len=k===10?count:n,sz=k===10?index.BYTES_PER_ELEMENT:k<3||k>=8?2:1
  for(let i=0;i<len;i++){
   let d=bytes[o+i]
   if(sz>=2)d|=bytes[o+i+len]<<8
   if(sz===4)d|=(bytes[o+i+len*2]<<16)|(bytes[o+i+len*3]<<24)
   acc=(acc+d)|0
   if(k===10)index[i]=acc
   else if(k<3)v.setInt16(i*16+k*2,acc,true)
   else if(k>=8)v.setUint16(i*16+12+(k-8)*2,acc,true)
   else v.setInt8(i*16+k+3,acc)
  }
  o+=len*sz
 }
 if(o!==bytes.length)throw Error('Incomplete geometry')
 return {vertices,index}
}
const $=q=>document.querySelector(q),stageEl=$('#scene'),left=$('#left'),right=$('#right'),frameEl=$('#app'),guest=$('#vm')
const windowRect=[0,0,1,1],prompt='Use the App Sandbox MCP to build and test my level in the background while I keep working in Godot. You can use the MCP’s Xbox controller input functionality to send game input to the VM. Repro the fall and the broken textures, then fix them and tell me how it goes.'
const typingStart=9.25-reportLead,typingEnd=7.04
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

const lead=reportLead,duration=87+lead,replayStart=50
// Keep the lighting edit on the right display during the rebuild.
function desktopTime(t){
 if(t<=36.5)return t
 if(t<49)return 36.5+(t-36.5)*16.9/12.5
 if(t<71.5)return 53.4+(t-49)*6.1/22.5
 if(t<76.5)return 59.5
 return t-17
}
// Center the 25.37 s camera angle on the seam between the displays.
const twoScreens=[-248,97.61,261.05,0,.051587,2900]

const promptEye=[-524,97.61,290,0,0,1820],resultsEye=[-444,97.61,293,0,0,1380]
const report=[181,97.61,267,0,0,1240],chat=[163,97.61,270,0,0,1290]
const track=[[-lead,report],[ackMinimize+.04,report],[9-lead,promptEye],[14.4,promptEye],[17.7,twoScreens],[68.55,twoScreens],[70.55,resultsEye],[76.5,resultsEye],[78.92,chat],[87,chat]]
let view=[],at=0
function shotCamera(t){
 const compact=stageEl.clientWidth<681
 const i=track.findIndex(x=>x[0]>t),[a,s]=track[i-1],[b,e]=track[i],k=(t-a)/(b-a),u=k*k*(3-2*k)
 // Pull back throughout each traverse, with one continuous arc between displays.
 const narrow=pose=>!compact?pose:
  pose===report||pose===chat?[207,97.61,246,0,0,810]:
  pose===promptEye?[-557,97.61,285,0,0,1160]:
  pose===resultsEye?[-333,97.61,254,0,0,845]:pose
 const start=narrow(s),end=narrow(e)
 const q=start.map((x,j)=>x+(end[j]-x)*u)
 if(Math.abs(s[0]-e[0])>600){
  const arc=4*u*(1-u)
  q[5]+=1495*arc;q[4]+=.052*arc;q[2]-=20*arc
 }
 return q
}
function projectScreens(m){
 const w=stageEl.clientWidth/2,h=stageEl.clientHeight/2
 function project(x,y,z,k){
  const c=[0,1,2,3].map(i=>m[i]*x+m[i+4]*y+m[i+8]*z+m[i+12]*k)
  return [(c[0]+c[3])*w,(c[3]-c[1])*h,0,c[3]]
 }
 for(const [s,x] of [[left,-557],[right,61]]){
  let o=project(x-295.21,97.61,461.79,1)
  let tr=[...project(590.42/1440,0,0,0),...project(0,0,-333.72/810,0),0,0,o[3],0,...o]
  s.style.transform='matrix3d('+tr.map(x=>x/o[3]).join(',')+')'
 }
}
function routeClock(t){return t<replayStart?limit(t-21,0,15.5):limit(t-replayStart,0,14.999)}
const routeTime=routeClock
const rail=$('#rail'),codex=$('#codex'),libWindow=left.querySelector('.library-window')
let machine=-1,send,hostTerm,sideTerm,drawLesson,trayClocks,discordIcon
const dockScale=1054/1210,dockLeft=12,dockTop=20
async function init(){
 const response=await fetch('bloom.gz')
 wallpaper=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text()
 const url=URL.createObjectURL(new Blob([DesktopArt.bloom('host').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')],{type:'image/svg+xml'}))
 const bg=new Image;bg.src=url;await bg.decode()
 hostDesktop(false)
 $('#pointer').innerHTML=iconMarkup['windows-cursor']
 const task=left.querySelector('.host-taskbar')
 right.querySelector('.host-taskbar').innerHTML=task.innerHTML
 right.querySelector('.task-icons').insertAdjacentHTML('beforeend',desktopIcons)
 guest.insertAdjacentHTML('afterbegin',windowsDesktop())
 trayClocks=[...document.querySelectorAll('.screen .tray > span')].map(el=>el.firstChild).filter(node=>node?.nodeType===3&&node.data==='10:24 AM')
 const badge=right.querySelector('.task-icons > svg:nth-last-child(2)')
 const bounds=badge.getBoundingClientRect(),panel=right.getBoundingClientRect()
 discordIcon=[(bounds.x+bounds.width/2-panel.x)*1440/panel.width,(bounds.y+bounds.height/2-panel.y)*810/panel.height]
 const gameIcon='<img alt="" width="36" height="36" src="'+'hell-owes-me.png'+'">'
 guest.querySelector('.guest-icons').insertAdjacentHTML('beforeend','<div class="shortcut">'+gameIcon+'</div><span>Hell Owes<br>Me</span>')
 $('#gameTitle').insertAdjacentHTML('afterbegin',gameIcon)
 guest.querySelector('.task-icons').insertAdjacentHTML('beforeend','<div id="gamePin" hidden>'+gameIcon+'</div>')
 await guest.querySelector('.shortcut img').decode()
 for(let el of [...document.querySelectorAll('.host-wallpaper'),guest]){
  el.querySelector('.bloom')?.remove()
  el.style.backgroundImage='url('+url+')'
 }
 for(let title of document.querySelectorAll('.console-window .caption'))title.insertAdjacentHTML('afterbegin',iconMarkup['windows-terminal'])
 function makeTerm(parent,cols,rows,size){
  let term=new window.Terminal({cols,rows,fontSize:size,fontFamily:'"Cascadia Mono",Consolas,"Liberation Mono",monospace',lineHeight:1.24,disableStdin:true,convertEol:true,theme:{background:'#0f0f18',foreground:'#eeeef4',green:'#80deb0',cyan:'#88d9ea',brightBlack:'#a7a8b8'}})
  parent.hidden=false;term.open(parent.querySelector('.transcript'))
  let last=''
  return text=>{if(text!==last){last=text;term.write('\x1b[?25l\x1b[2J\x1b[H'+text)}}
 }
 hostTerm=makeTerm(codex,74,13,25)
 rail.querySelector('.caption span').textContent='Codex'
 sideTerm=makeTerm(rail,30,26,17)
 drawLesson=setupLesson()
 send=(type,data={})=>frameEl.contentWindow.onHostMessage({type,...data})
 frameEl.appSandbox={mac:false,receive(){}}
 await new Promise(resolve=>{frameEl.onload=resolve;frameEl.srcdoc=libraryHtml.replaceAll('localStorage.','({getItem(){return null},setItem(){}}).')})
 if(!frameEl.contentWindow.onHostMessage)throw Error('The App Sandbox interface did not load.')
}
function app(t){
 const state=t<10.6?0:t<12.3?1:t<12.95?2:3
 if(state===machine)return
 if(machine===3)send('gridClosed')
 machine=state
 const running=state>1,vm={name:'win-qa',os:'windows',osName:'Windows 11',osType:'windows11',id:'win-qa',cpuCores:6,ramMb:16384,hddGb:128,networkMode:1,gpuMode:1,gpuName:'NVIDIA GeForce RTX 5090',agentVersion:'v0.1.19',sshEnabled:true,starting:state===1,running,agentOnline:running,displayOpen:state===3,displayReady:state===3,installComplete:true,sshState:running?4:0}
 send('fullState',{vms:[vm],hostInfo:{mcpOnline:true,mcpEndpoint:'http://127.0.0.1:51152/mcp',hostCores:16,hostRamMb:65536,vmCores:running?6:0,vmRamMb:running?16384:0,vmHddGb:128,gpus:[{id:'gpu0',name:vm.gpuName}]},templates:[],adapters:[]})
 if(state===3)send('gridOpen',{expandedVmId:'all'})
}
function drawGuest(t){
 const showTerminal=t<9.35
 rail.hidden=showTerminal
 codex.hidden=!showTerminal
 libWindow.style.visibility=t<9.35?'hidden':'visible'
 libWindow.style.transform='scale('+dockScale+')'
 libWindow.style.left=dockLeft+'px'
 libWindow.style.top=dockTop+'px'
 libWindow.style.height=(720/dockScale)+'px'
 guest.style.transform='scale('+dockScale+')'

 const show=t>=12.95,game=t>=20.8&&(t<36.5||t>=replayStart)
 guest.hidden=!show
 if(!show){$('#desktop').style.clipPath='none';return}
 const slot=frameEl.contentDocument.querySelector('[data-vm-id="win-qa"] .viewer')
 if(!slot)return
 const r=slot.getBoundingClientRect(),w=Math.min(r.width,r.height*16/9),h=w*9/16
 const x=dockLeft+(frameEl.offsetLeft+r.left+(r.width-w)/2)*dockScale,y=dockTop+(frameEl.offsetTop+r.top+(r.height-h)/2)*dockScale
 // A 16:9 client area in the Windows guest, with its own non-client title
 // and room for the guest taskbar below. Reveal the same WebGL rectangle
 // through both the guest wallpaper and the underlying host desktop.
 const gh=h-96,gw=gh*16/9,gx=(w-gw)/2,gy=43
 windowRect.splice(0,4,(x+gx*dockScale)/1440,(y+gy*dockScale)/810,gw*dockScale/1440,gh*dockScale/810)
 Object.assign(guest.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
 const title=$('#gameTitle')
 title.hidden=!game;$('#gamePin').hidden=!game
 Object.assign(title.style,{left:gx+'px',width:gw+'px'})
 function hole(a,b,k=1){
  return game?'polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,'+a+'px '+b+'px,'+(a+gw*k)+'px '+b+'px,'+(a+gw*k)+'px '+(b+gh*k)+'px,'+a+'px '+(b+gh*k)+'px,'+a+'px '+b+'px)':'none'
 }
 $('#desktop').style.clipPath=hole(x+gx*dockScale,y+gy*dockScale,dockScale)
 guest.style.clipPath=hole(gx,gy)

}
function terminal(t){
 if(t>=9.35)return
 const lines=[[9,'36','› '+prompt],[9.3,'37','I’ll reproduce the bugs in win-qa, fix them and retest.']]
 let out=lines.filter(([time])=>t>=time).flatMap(([,color,text])=>{
  let r=[];while(text.length>71){let j=text.lastIndexOf(' ',71);r.push(text.slice(0,j));text='  '+text.slice(j+1)}
  return [...r,text].map(l=>'\x1b['+color+'m'+l+'\x1b[0m')
 })
 if(out.length>12&&t<18)out=out.slice(3)
 const header='\x1b[1m\x1b[36m>_\x1b[0m\x1b[1m OpenAI Codex\x1b[0m\n\x1b[90m   C:\\projects\\hell-owes-me\x1b[0m\n'
 hostTerm((out.length<10?header+'\n':'')+out.slice(-12).join('\n'))
 codex.querySelector('.prompt span').textContent=t>=9?'':prompt.slice(0,keys.filter(x=>x<=t).length)
 codex.querySelector('.codex-working').textContent=t<9?'':t<56.55?'• Working  ('+Math.floor(t-9)+'s • esc to interrupt)':''
}
function sideLog(now,s,stage,input){
 // Align the build log with the replay and approval cues.
 const reporting=now>=36.5&&now<40.5
 const t=now<36.5?now:reporting?36.5:now<replayStart?now-4:now<65?46+(now-replayStart)*.5:now-11.5
 const history=[
 [9.35,'36','• App Sandbox MCP'],
 [9.47,'37','  win-qa  /  Windows 11'],
 [10.6,'33','  Starting VM…'],
 [12.3,'32','✓ VM ready  ·  GPU assigned'],
 [12.6,'32','✓ SSH connected'],
 [12.95,'36','• Opening Swarm Manager'],[13,'37','• Copying source files'],
 [13.9,'32','✓ Synced to win-qa'],
 [14.35,'37','• Building on win-qa'],
 [14.65,'90','  cmake -S . -B build'],
 [15.2,'90','  cmake --build build'],
 [15.3,'90','    --config Release'],
 [15.6,'37','  [1/3] renderer.cpp'],
 [16,'37','  [2/3] bridge.cpp'],
 [16.5,'37','  [3/3] HellOwesMe.exe'],
 [17,'32','✓ Build passed'],

 [17.7,'36','• App Sandbox MCP · SSH'],
 [18.1,'37','  schtasks /run /tn PlayQA'],
 [18.65,'32','✓ Started Hell Owes Me'],
 [19.35,'90','  Loading courtyard…'],
 [20.8,'32','✓ Guest input granted'],
 [21,'32','✓ Xbox pad connected']
 ]
 if(t>=45)history.splice(2,history.length-2,[45,'32','✓ Release build updated'],[45,'36','• App Sandbox MCP · SSH'],[45.1,'37','  schtasks /run /tn PlayQA'],[45.65,'32','✓ Started Hell Owes Me'],[46,'36','• Replaying Xbox input'])
 if(t>=21&&t<36.5||t>=46){
  const second=t>=46
  if(!second&&captures[0][0]?.failed)history.push([0,'37','• Checking level assets…'])
  if(second){
   history.push([0,'36','• Verifying the patch…'])
   const c=captures[1]
   if(c[0]&&s.t>=.78&&!c[0].failed)history.push([0,'32','✓ Flag crests visible'])
   if(c[2]&&s.t>=9.36&&c[2].torchGap<.12)history.push([0,'32','✓ Torches on stands'])
   if(c[3]?.cleared&&s.t>=13.54)history.push([0,'32','✓ Gate floor holds'])
  }
  if(s.pose.y<-8){
   history.push([0,'31','! Still falling'],[0,'37','  Y = '+s.pose.y.toFixed(1)+' m'],[0,'37','  vy = '+s.pose.vy.toFixed(1)+' m/s'])
   if(s.pose.y<-47)history.push([0,'33','• Stopping failed test…'])
  }else history.push([0,'36',''],[0,'36','• '+stage],[0,'36','• App Sandbox MCP · input'],[0,'37','  Xbox input  '+input])
 }
 if(reporting){
  const failed=issues(0)
  history.splice(0)
  for(let j=0;j<5;j++)history.push([0,'37',''])
  history.push([0,'36','• Reproduced both bugs.'],[0,'33','  Found '+failed.filter(Boolean).length+' issues in all.'],[0,'37',''])
  const desc=['Flag textures missing','Torches floating in air','Fell through gate floor']
  failed.forEach((v,i)=>{if(v)history.push([0,'37','  '+(i+1)+'. '+desc[i]])})
  if(now>=37.5)history.push([0,'37',''],[0,'37','  I’ll fix all three and'],[0,'37','  replay the level.'])
  if(now>=38.25)history.push([0,'37','  I’ll report back when'],[0,'37','  the retest finishes.'])
 }else if(t>=36.5&&t<45){
  history.splice(2)
  history.push([36.5,'36','✓ Reproduced both bugs'],
   [36.82,'37',''],[36.82,'37','• Patching the build…'],[37.1,'32','  + flags/keep.dds'],
   [37.47,'32','  + torches.local_origin'],[37.88,'32','  + gate/floor.col'],
   [38.24,'37','• Syncing patch to win-qa…'],[39.08,'32','✓ Synced changes'],
   [39.5,'36','• Rebuilding over SSH'],[39.8,'90','  cmake --build build'],
   [39.95,'90','    --config Release'],[40.6,'37','  [1/3] Packing textures'],
   [41.5,'37','  [2/3] Packing collision'],[42.35,'37','  [3/3] Writing level.pak'],
   [43.18,'32','✓ Release build ready'],[44,'37','• Restoring courtyard save'])
 }
 let reply='',status=t>=57?'✓ Done':'• Working  '+Math.max(0,Math.floor(now-9))+'s'
 if(t>=53.5){
  history.splice(2)
  history.push([53.5,'32','✓ Released controller'],[53.82,'32','✓ SSH session closed'],[54.15,'36',''])
  const before=issues(0),after=issues(1)
  const fixed=before.filter((v,i)=>v&&after[i]===false).length
  const passed=fixed===3&&after.length===3
  history.push([54.17,'36','• Playtest complete.'],[54.2,passed?'32':'33','• Fixed '+fixed+' of 3 issues.'])
  ;['Flag textures restored','Torches on stands','Gate floor holds'].forEach((v,i)=>{
   if(before[i]&&after[i]===false)history.push([54.35+i*.21,'32','  ✓ '+v])
  })
  if(passed){
   const ask=59.4,submit=62.5,confirmed=64.12,answer='cool, push'
   history.push([55.05,'37','  Retest passed.'],[55.5,'90','  qa-report.md'],[ask,'37',''],
    [ask,'36','• Want me to push the build?'],[submit,'37',''],[submit,'36','› '+answer],
    [submit+.21,'37','• Pushing new build…'],[confirmed,'32','✓ Playtest build pushed.'])
   if(t>=55.05)status=t<ask?'✓ Retest passed':t<submit?'Waiting for your reply':t<confirmed?'• Working':'✓ Done'
   if(t>=ask&&t<submit)reply=answer.slice(0,[61.28,61.37,61.43,61.51,61.62,61.73,61.86,61.93,62.04,62.12].filter(key=>key<=t).length)
  }else{
   history.push([55.2,'33','  Push held for review.'])
   if(t>=55.2)status='Needs review'
  }
 }
 let log=history.filter(v=>v[0]<=t).slice(-22).map(v=>'\x1b['+v[1]+'m'+v[2]+'\x1b[0m')
 sideTerm('\x1b[1;36m>_ OpenAI Codex\x1b[0m\n\x1b[90m   C:\\projects\\hell-owes-me\x1b[0m\n\n'+log.join('\n'))
 const composer=rail.querySelector('.prompt span')
 if(composer.textContent!==reply)composer.textContent=reply
 rail.querySelector('.codex-working').textContent=status
}
// A continuous Windows desktop. Local clicks in Codex are on display one,
// while Discord, the tutorial and Godot live on display two.
const panelWidth=1440,panelHeight=810
function developerPointer(t){
 const onRight=m=>({...m,x:m.x+panelWidth})
 const glide=(from,to,a,b)=>{
  const k=smooth(t,a,b)
  return {x:from.x+(to.x-from.x)*k,y:from.y+(to.y-from.y)*k,down:t>=b&&t<b+.13}
 }
 const composer={x:620,y:624},approve={x:1250,y:704}
 if(t<ackMinimize+.15)return onRight(pointerAt(t))
 if(t<17.82){
  const m=glide(onRight(pointerAt(ackMinimize)),composer,ackMinimize+.15,8.95-reportLead)
  return {...m,hidden:t>=9.25-reportLead}
 }
 if(t<19.22)return glide(composer,onRight(lightingCursor(19.22)),17.82,19.22)
 if(t<68.55)return onRight(lightingCursor(t))
 if(t<77.58){
  const m=glide(onRight(lightingCursor(68.55)),approve,71.88,72.99)
  return {...m,hidden:t>=73.28}
 }
 if(t<78.32)return glide(approve,onRight(pointerAt(61.32)),77.58,78.32)
 return onRight(pointerAt(desktopTime(t)))
}
function physicalMouse(m){
 // Map absolute desktop fractions to the full safe footprint on the pad.
 // World +Y points away from the player. The mesh origin is (-48,-190) mm.
 const u=m.x/(2*panelWidth),v=m.y/panelHeight
 const x=-120+280*u,y=-87-160*v
 const yaw=(.5-u)*.18
 return [x+48,y+190,Math.cos(yaw),Math.sin(yaw)]
}
function paintShot(t,s,stage,input){
 const minute=t+lead>=60?'10:25 AM':'10:24 AM'
 for(const node of trayClocks)if(node.data!==minute)node.data=minute
 app(t);drawGuest(t);terminal(t)
 if(!rail.hidden)sideLog(t,s,stage,input)
 const mouse=$('#pointer')
 const u=desktopTime(t),m=developerPointer(t)
 const panel=m.x<panelWidth?left:right
 if(mouse.parentElement!==panel)panel.appendChild(mouse)
 mouse.hidden=!!m.hidden
 mouse.style.transform='translate('+(m.x%panelWidth)+'px,'+m.y+'px) scale('+(m.down?.81:1)+')'
 drawLesson(u,t+lead)
 return physicalMouse(m)
}

function camera(p){
 const [x,y,z,a,b,r]=p
 const side=[cos(a),sin(a),0],up=[-sin(a)*sin(b),cos(a)*sin(b),cos(b)],dir=[-sin(a)*cos(b),cos(a)*cos(b),-sin(b)]
 let eye=[x,y,z].map((k,i)=>k-dir[i]*r)
 const dot=v=>v.reduce((q,k,i)=>q+k*eye[i],0)
 const asp=canvas.width/canvas.height,sx=77/18*min(1,1.84/asp),sy=sx*asp
 let mat=[]
 for(let i=0;i<3;i++)mat.push(sx*side[i],sy*up[i],1.01005*dir[i],dir[i])
 mat.push(-sx*dot(side),-sy*dot(up),-1.01005*dot(dir)-201,-dot(dir))
 // Extend the room above the original framing for the title fade.
 // The same projection drives the WebGL geometry and both HTML screens.
 const headroom=1-asp*(stageEl.clientWidth<681 ? .73 : .5625)
 for(let i=0;i<16;i+=4)mat[i+1]-=headroom*mat[i+3]
 return {eye,mat}
}
function program(){
 let p=gl.createProgram()
 for(let [k,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  let sh=gl.createShader(k);gl.shaderSource(sh,src);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
  gl.attachShader(p,sh)
 }
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
 return p
}
async function start(){
 if(!gl)throw Error('WebGL 2 is unavailable. Enable hardware acceleration to view the studio.')
 const [data,keep,images,prog]=await Promise.all([geometry(),createKeep(gl),Promise.all(['wall','desk','keys','tower','monitor','mat','mouse'].map(async v=>{let im=new Image;im.src=v+'.webp';await im.decode();return im})),program(),init()])
 gl.useProgram(prog)
 const loc=k=>gl.getUniformLocation(prog,k)
 const vao=gl.createVertexArray();gl.bindVertexArray(vao)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data.vertices,gl.STATIC_DRAW)
 for(let [k,sz,type,off] of [[0,3,gl.SHORT,0],[1,3,gl.BYTE,6],[2,2,gl.UNSIGNED_BYTE,9],[3,2,gl.UNSIGNED_SHORT,12]]){
  gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,sz,type,false,16,off)
 }
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,data.index,gl.STATIC_DRAW)
 for(let [name,off] of [['hubs',0],['axes',3]])gl.uniform3fv(loc(name+'[0]'),new Float32Array([0,0,0,...rotors.flatMap(a=>a.slice(off,off+3))]))
 const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
 const rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,480,270);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb)
 const names=['wall','desk','keys','tower','game','ui','hud','monitor','mat','mouse']
 for(let i=0;i<10;i++){
  gl.activeTexture(gl.TEXTURE5+i);let tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex)
  gl.uniform1i(loc(names[i]),5+i)
  for(let k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,i===4?gl.NEAREST:gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,(i<4||i>6||i===5)?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR)
  if(i<4||i>6){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,images[i>6?i-3:i]);gl.generateMipmap(gl.TEXTURE_2D)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,i===2?5:i===0?7:i===1||i===7||i===8?3:2)
   let ext=gl.getExtension('EXT_texture_filter_anisotropic')
   if(ext)gl.texParameterf(gl.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}
  else{
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,i===5?1440:480,i===5?810:270,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
   if(i===4)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)
  }
 }
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Offscreen game buffer unavailable')
 let prop=document.createElement('canvas');prop.width=prop.height=160;let ctx=prop.getContext('2d');ctx.drawImage(keep.props,0,0)
 const img=ctx.getImageData(0,0,160,160)
 for(let i=0;i<img.data.length;i+=4)if(img.data[i+1]>img.data[i]*1.4&&img.data[i+1]>img.data[i+2]*1.3)img.data[i+3]=0
 ctx.putImageData(img,0,0)
 let prev,clock=0,first=false
 const portalLoc=loc('portal'),tloc=loc('time'),eyeLoc=loc('eye'),vp=loc('vp'),type=n<65536?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT
 const mouseLoc=loc('mousePose'),materials=new Uint8Array(data.vertices)
 const matStart=data.index.findIndex(i=>materials[i*16+9]===37)
 if(matStart<0||matStart>=fixed)throw Error('Missing desktop mat')
 let mousePose,dirty=true
 function surface(samples){
  const f=gl.createFramebuffer(),c=gl.createRenderbuffer(),d=gl.createRenderbuffer()
  return {f,resize(){
   gl.bindFramebuffer(gl.FRAMEBUFFER,f)
   for(let [r,fmt,a] of [[c,gl.RGBA8,gl.COLOR_ATTACHMENT0],[d,gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]]){
    gl.bindRenderbuffer(gl.RENDERBUFFER,r)
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,fmt,canvas.width,canvas.height)
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER,a,gl.RENDERBUFFER,r)
   }
   if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Studio framebuffer unavailable')
  }}
 }
 const still=surface(0),live=surface(0),aa=surface(4)
 function copy(src,dst,depth){
  const w=canvas.width,h=canvas.height
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,src)
  gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,dst)
  gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT|(depth?gl.DEPTH_BUFFER_BIT:0),gl.NEAREST)
 }
 function size(){
  let scale=min(devicePixelRatio||1,2,2560/stageEl.clientWidth,1600/stageEl.clientHeight,Math.sqrt(3600000/stageEl.clientWidth/stageEl.clientHeight))
  canvas.width=Math.round(stageEl.clientWidth*scale);canvas.height=Math.round(stageEl.clientHeight*scale);dirty=true;still.resize();live.resize();aa.resize()
 }
 const offset=heroMotion()
 let sw=0,sh=0;window.addEventListener("pageshow",()=>sw=0)
 document.onvisibilitychange=()=>{prev=null;dirty=true}
 function frame(now){
  if(gl.isContextLost()||!visible){prev=null;return}
  if(sw!==stageEl.clientWidth || sh!==stageEl.clientHeight){
   sw=stageEl.clientWidth;sh=stageEl.clientHeight
   if(!sw||!sh){requestAnimationFrame(frame);return}
   size()
  }
  if(prev!=null)at=(at+limit((now-prev)/1000,0,.5))%duration
  prev=now;clock=at
  const target=shotCamera(clock-lead)
  const [x,y]=offset(now)
  target[3]+=.062*x
  target[4]+=.036*y
  const moving=target.some((x,i)=>x!==view[i])
  view=target;dirty=dirty||moving
  const settled=!moving
  const {eye,mat}=camera(view)
  if(moving||dirty)projectScreens(mat)
  gl.disable(gl.BLEND);gl.depthMask(true)
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,480,270)
  let state=renderGame(keep,clock-lead,prop)
  gl.bindFramebuffer(gl.FRAMEBUFFER,null)
  const {stage,input}=display(state,prop)
  mousePose=paintShot(clock-lead,state,stage,input)
  gl.activeTexture(gl.TEXTURE11);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,hud.canvas)
  gl.useProgram(prog);gl.bindVertexArray(vao);gl.viewport(0,0,canvas.width,canvas.height)
  gl.clearColor(.026,.023,.064,1.);
  gl.uniform4fv(portalLoc,windowRect);gl.uniformMatrix4fv(vp,false,mat);gl.uniform3fv(eyeLoc,eye);gl.uniform1f(tloc,clock)
  if(dirty){
   gl.bindFramebuffer(gl.FRAMEBUFFER,settled?aa.f:live.f)
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.drawElements(gl.TRIANGLES,matStart,type,0)
   if(settled){copy(aa.f,still.f,true);dirty=false}
  }
  if(!dirty)copy(still.f,live.f,true)
  gl.uniform4fv(mouseLoc,mousePose)
  gl.drawElements(gl.TRIANGLES,fixed+12-matStart,type,matStart*data.index.BYTES_PER_ELEMENT)
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)
  gl.drawElementsInstanced(gl.TRIANGLES,opaque-fixed-12,type,(fixed+12)*data.index.BYTES_PER_ELEMENT,9)
  gl.drawElements(gl.TRIANGLES,count-opaque,type,opaque*data.index.BYTES_PER_ELEMENT)
  copy(live.f,null,false)
  if(!first){
   const err=gl.getError();if(err)throw Error('WebGL error '+err)
   first=true
   parent.postMessage('game-ready',location.origin)
  }
  requestAnimationFrame(frame)
 }
 // Let the browser sleep while the reader is below the hero.
 let visible=false
 new IntersectionObserver(entries=>{
  const show=entries.at(-1).isIntersecting
  if(show&&!visible){prev=null;requestAnimationFrame(frame)}
  visible=show
 }).observe(stageEl)
 canvas.onwebglcontextlost=e=>{e.preventDefault();parent.postMessage('game-failed',location.origin)}
 canvas.onwebglcontextrestored=()=>location.reload()
}
start().catch(()=>{parent.postMessage('game-failed',location.origin)})

})()
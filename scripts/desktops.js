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
    document.querySelector(".host-taskbar").innerHTML = isMac ? MacDesktop.taskbar() : `<span class="weather">☀ <span>${formatDemoTemperature((72 - 32) * 5 / 9)}<br>Mostly sunny</span></span><div class="task-icons">${win}${searchBox}${taskView}${folder}${edge}<img src="assets/1bd6d68bc7bcb9cb.svg" alt="App Sandbox" width="24" height="24"></div><span class="tray">${DesktopArt.tray()}<span>10:24 AM<br>11/5/2026</span></span>`;
}

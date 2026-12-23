(function() {
    "use strict";
    let sequence = 0;
    const svg = (body, cls = "", viewBox = "0 0 48 48") => `<svg class="mac-vector ${cls}" viewBox="${viewBox}" aria-hidden="true" focusable="false">${body}</svg>`;
    const apple = () => svg('<path fill="currentColor" d="M12.9 5.2c.2-1.9 1.8-3.6 3.6-3.9.1 1.9-1.4 4-3.6 3.9ZM19.6 12.7c0-2.3 1.1-3.5 2.1-4.2-1-1.5-2.6-2.4-4.3-2.4-1.6 0-2.6.9-3.9.9s-2.1-.9-3.7-.9c-2.8 0-5 2.5-5 6.3 0 3.3 1.9 8.7 4.7 8.7 1.4 0 2.1-.8 3.8-.8s2.4.8 3.8.8c2.1 0 4-3.6 4.6-5.6-1.2-.5-2.1-1.5-2.1-2.8Z"/>', "mac-apple", "3.25 1.5 20 23");
    function wallpaper(kind) {
        const id = `luminous-${kind}-${++sequence}`;
        return `<svg class="mac-wallpaper" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs>\n      <linearGradient id="${id}-base" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#16265c"/><stop offset=".38" stop-color="#443c94"/><stop offset=".72" stop-color="#bd84ad"/><stop offset="1" stop-color="#ffe2c8"/></linearGradient>\n      <radialGradient id="${id}-dusk" cx=".13" cy=".03" r=".95"><stop stop-color="#151848"/><stop offset=".5" stop-color="#34296f" stop-opacity=".72"/><stop offset="1" stop-color="#34296f" stop-opacity="0"/></radialGradient>\n      <linearGradient id="${id}-pearl" x1=".03" y1=".95" x2=".97" y2=".06"><stop stop-color="#3051d0"/><stop offset=".3" stop-color="#6d72d7"/><stop offset=".58" stop-color="#b2a1e8"/><stop offset=".8" stop-color="#f4c4de"/><stop offset="1" stop-color="#fff1e3"/></linearGradient>\n      <radialGradient id="${id}-pink" gradientUnits="userSpaceOnUse" cx="815" cy="360" r="540" gradientTransform="translate(815 360) rotate(-32) scale(1 .54) translate(-815 -360)"><stop stop-color="#fff7f4"/><stop offset=".3" stop-color="#f7c6e6"/><stop offset=".65" stop-color="#c977c2" stop-opacity=".66"/><stop offset="1" stop-color="#c977c2" stop-opacity="0"/></radialGradient>\n      <radialGradient id="${id}-ice" gradientUnits="userSpaceOnUse" cx="430" cy="703" r="650" gradientTransform="translate(430 703) rotate(-38) scale(1 .46) translate(-430 -703)"><stop stop-color="#c5e7ff"/><stop offset=".27" stop-color="#86b6ff"/><stop offset=".65" stop-color="#5b70e9" stop-opacity=".6"/><stop offset="1" stop-color="#4259c9" stop-opacity="0"/></radialGradient>\n      <radialGradient id="${id}-shadow" gradientUnits="userSpaceOnUse" cx="870" cy="848" r="600" gradientTransform="translate(870 848) rotate(-34) scale(1 .62) translate(-870 -848)"><stop stop-color="#1c205b"/><stop offset=".45" stop-color="#302766" stop-opacity=".85"/><stop offset="1" stop-color="#46347a" stop-opacity="0"/></radialGradient>\n      <linearGradient id="${id}-nectar" x1=".03" y1=".25" x2=".93" y2=".85"><stop stop-color="#fff6e6"/><stop offset=".24" stop-color="#ffdbba"/><stop offset=".55" stop-color="#f4b2b2"/><stop offset=".84" stop-color="#d28fbd"/><stop offset="1" stop-color="#ac86c4"/></linearGradient>\n      <radialGradient id="${id}-nectar-shade" cx=".19" cy=".86" r=".9"><stop stop-color="#b66a9d" stop-opacity=".85"/><stop offset=".6" stop-color="#d88eae" stop-opacity=".25"/><stop offset="1" stop-color="#fff0d4" stop-opacity="0"/></radialGradient>\n      <radialGradient id="${id}-violet" cx=".54" cy=".07" r=".94"><stop stop-color="#b9a7f5"/><stop offset=".34" stop-color="#8e7ed4"/><stop offset=".65" stop-color="#5451a6"/><stop offset="1" stop-color="#292a69"/></radialGradient>\n      <radialGradient id="${id}-bloom" gradientUnits="userSpaceOnUse" cx="1520" cy="70" r="680"><stop stop-color="#fff9d9" stop-opacity=".7"/><stop offset=".45" stop-color="#ffdfc5" stop-opacity=".27"/><stop offset="1" stop-color="#ffdfc5" stop-opacity="0"/></radialGradient>\n      <filter id="${id}-soft" x="-.2" y="-.2" width="1.4" height="1.4"><feGaussianBlur stdDeviation="1.8"/></filter>\n      <path id="${id}-pearl-shape" d="M-160 1040C-159 781-28 615 213 528C454 441 523 472 668 370C818 265 813 78 1002-73L1425-124C1170 60 1267 278 1093 414C945 529 747 477 629 613C485 779 628 985 381 1119Z"/>\n      <path id="${id}-nectar-shape" d="M1038-140C1328-221 1632-100 1751 116L1792 635C1606 600 1410 669 1329 576C1214 446 1452 291 1335 154C1278 87 1125 129 1032 89C959 57 974-38 1038-140Z"/>\n      <clipPath id="${id}-pearl-clip"><use href="#${id}-pearl-shape"/></clipPath>\n      <clipPath id="${id}-nectar-clip"><use href="#${id}-nectar-shape"/></clipPath>\n    </defs>\n    <path fill="url(#${id}-base)" d="M0 0h1600v1000H0z"/><path fill="url(#${id}-dusk)" d="M0 0h1600v1000H0z"/>\n    <use href="#${id}-pearl-shape" fill="url(#${id}-pearl)" filter="url(#${id}-soft)"/>\n    <g clip-path="url(#${id}-pearl-clip)"><path fill="url(#${id}-pink)" d="M0 0h1600v1000H0z"/><path fill="url(#${id}-ice)" d="M0 0h1600v1000H0z"/><path fill="url(#${id}-shadow)" d="M0 0h1600v1000H0z"/></g>\n    <use href="#${id}-nectar-shape" fill="url(#${id}-nectar)" filter="url(#${id}-soft)"/>\n    <g clip-path="url(#${id}-nectar-clip)"><path fill="url(#${id}-nectar-shade)" d="M880-150h900v900H880z"/></g>\n    <path d="M733 1110C678 906 818 756 1041 728C1236 704 1344 817 1511 751C1606 714 1674 624 1735 526L1750 1110Z" fill="url(#${id}-violet)" filter="url(#${id}-soft)"/>\n    <path fill="url(#${id}-bloom)" d="M0 0h1600v1000H0z"/>\n    </svg>`;
    }
    // Original vector drawings for the Golden Gate desktop simulation.
    function icon(name) {
        const id = `mi-${++sequence}`;
        const grad = (key, a, b, horizontal = false) => `<linearGradient id="${id}-${key}" x1="0%" y1="0%" x2="${horizontal ? 100 : 0}%" y2="${horizontal ? 0 : 100}%"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
        const color = key => `url(#${id}-${key})`;
        const shape = '<path d="M16.2 4.7h15.6c8.4 0 11.5 3.1 11.5 11.5v15.6c0 8.4-3.1 11.5-11.5 11.5H16.2c-8.4 0-11.5-3.1-11.5-11.5V16.2c0-8.4 3.1-11.5 11.5-11.5Z"/>';
        const tile = (a, b, foreground) => `<defs>${grad("tile",a,b)}<clipPath id="${id}-tile-clip">${shape}</clipPath>${grad("shine","#ffffff70","#ffffff00")}</defs><g clip-path="${color("tile-clip")}"><g fill="${color("tile")}">${shape}</g><path d="M3 12c9-10 32-14 43 0v7c-10-5-29-3-43 4Z" fill="${color("shine")}" opacity=".42"/>${foreground}</g><g fill="none" stroke="#fff" stroke-opacity=".42" stroke-width=".8">${shape}</g>`;
        let art;
        switch (name) {
        case "finder":
            art = tile("#00c9ea","#00aaf2",`<defs>${grad("face","#fbffff","#d4f0ff")}</defs><path d="M27.3 7.9h5.1c6.5 0 7.8 3 7.8 8.5v15.7c0 6.1-2.6 8.2-7.6 8.2h-2c-4.7 0-5.3-5-6.5-13.8h-2.8c-.8 0-1.1-.6-.9-1.3 1.3-8.5 2.5-17.3 6.9-17.3Z" fill="${color("face")}"/><path d="M15.4 17.3v2.4M31.1 17.3v2.4M13.2 30.6c6.2 4.9 14.2 4.9 20.3 0" fill="none" stroke="#07161e" stroke-width="1.45" stroke-linecap="round"/>`);
            break;
        case "apps": {
            const swatches = ["#00a4f3","#54c952","#fa5054","#705eed","#fcac25","#8d96a1"];
            const grid = swatches.map((c,i)=>`<rect x="${11+(i%3)*9}" y="${21+Math.floor(i/3)*8}" width="7" height="6.5" rx="1.55" fill="${c}"/>`).join("");
            art = tile("#fff","#e9e9eb",`<rect x="10.7" y="12" width="26.6" height="5.4" rx="2.7" fill="#d1d2d7"/><circle cx="14.3" cy="14.7" r="1.08" stroke="#95979e" stroke-width=".6" fill="none"/>${grid}`);
            break;
        }
        case "messages":
            art = tile("#5ee968","#01bd36",'<path d="M36.7 22.3c0 5.8-5.6 10.5-12.6 10.5-2 0-3.6-.35-5.1-.89-1.6 1.3-3.1 1.82-5.05 2.22.75-1.12 1.5-2.51 1.63-4.08-2.5-1.95-4.13-4.62-4.13-7.75 0-5.75 5.6-10.45 12.65-10.45s12.6 4.7 12.6 10.45Z" fill="#fff"/>');
            break;
        case "safari": {
            const ticks = Array.from({length:48},(_,i)=>`<path d="M24 9.65v${i%4===0 ? 2.5 : 1.15}" transform="rotate(${i*7.5} 24 24)" opacity="${i%4===0 ? .95 : .58}"/>`).join("");
            art = tile("#fff","#ececec",`<defs>${grad("dial","#55d7ff","#0366db")}</defs><circle cx="24" cy="24.8" r="15.7" fill="#416783" opacity=".25"/><circle cx="24" cy="24" r="15.55" fill="${color("dial")}" stroke="#1677bb" stroke-width=".7"/><g stroke="#fff" stroke-width=".65">${ticks}</g><path d="m34.5 12.3-7 14.8L13.5 35l6.9-14.4z" fill="#123553" opacity=".38" transform="translate(.7 .7)"/><path d="m34.5 12.3-7 14.8-7.1-6.5z" fill="#ff494b"/><path d="m13.5 35 6.9-14.4 7.1 6.5z" fill="#fff"/>`);
            break;
        }
        case "mail":
            art = tile("#00aaf9","#0074f7",`<defs>${grad("env","#ecf6ff","#b4d8fb")}${grad("flap","#fff","#e9f4ff")}</defs><rect x="9.7" y="14.4" width="28.6" height="19.1" rx="2.7" fill="${color("env")}"/><path d="m10.5 31.9 11.3-9.4m15.7 9.4-11.3-9.4" fill="none" stroke="#edf7ff" stroke-width="1.25"/><path d="M12.4 14.4h23.2q2.4 0 2.7 2.5L27 26.5q-3 2.5-6 0L9.7 16.9q.3-2.5 2.7-2.5Z" fill="${color("flap")}"/>`);
            break;
        case "photos": {
            const petals = ["#ff9a06","#ffd318","#74c700","#00b872","#00a8ed","#625ad1","#f5399b","#ff3d47"].map((a,i)=>`<path d="M24 26c-5.3-2.8-6.5-9.8-4.4-14.2 1.7-3.9 7.2-3.9 9 0C30.7 16.2 29.5 23.2 24 26Z" fill="${a}" fill-opacity=".84" transform="rotate(${i*45} 24 24)"/>`).join("");
            art = tile("#fff","#eaedf5",petals+'<circle cx="24" cy="24" r="4.3" fill="#ffffff" opacity=".24"/>');
            break;
        }
        case "notes":
            art = tile("#fff","#eaeaea",`<defs>${grad("header","#ffda26","#ffd21a")}</defs><path d="M4.5 4.5h39v10.3h-39z" fill="${color("header")}"/><path d="M6.9 15.5h34.1" stroke="#97938a" stroke-width=".48" stroke-dasharray=".7 1.7"/><path d="M10 24h28M10 33.5h28" stroke="#aeaeae" stroke-width=".65" stroke-linecap="round"/>`);
            break;
        case "terminal":
            art = tile("#303030","#141414",'<path d="m12.2 13.5 6.3 3.7-6.3 3.6M20.7 24h6.8" fill="none" stroke="#f5f5f5" stroke-width="1.3" stroke-linecap="square" stroke-linejoin="round"/>');
            break;
        case "settings": {
            const teeth = Array.from({length:36},(_,i)=>`<path d="M23.55 8.85h.9l.45 2.35h-1.8z" fill="#fafafa" transform="rotate(${i*10} 24 24)"/>`).join("");
            art = tile("#a3a3a7","#7d7d81",`<g fill="none" stroke="#f0f0f0">${teeth}<circle cx="24" cy="24" r="12.2" stroke-width="2.05"/><circle cx="24" cy="24" r="7" stroke-width=".9"/><circle cx="24" cy="24" r="2.2" stroke-width=".85"/><path d="M24 24h11.1m-11.1 0-5.6-9.7m5.6 9.7-5.6 9.7" stroke-width="1.4" stroke-linecap="round"/></g>`);
            break;
        }
        case "folder":
        case "downloads":
            art = `<defs>${grad("folder","#89d4f1","#61c6ec")}${grad("back","#61c7fa","#1277bb")}</defs><path d="M3.4 6.5h12.4l3.4 3.6H44c1 0 1.8.8 1.8 1.8v27.6H1.9V8c0-.8.6-1.5 1.5-1.5Z" fill="${color("back")}"/><path d="M1.9 13h43.9v26.5q0 1.65-1.65 1.65H3.55q-1.65 0-1.65-1.65Z" fill="${color("folder")}" stroke="#a7edff" stroke-opacity=".7" stroke-width=".7"/>`+(name==="downloads"?'<circle cx="24" cy="29" r="7.5" fill="#0f74b8" fill-opacity=".35"/><path d="M24 24v8m-3.4-3.4 3.4 3.4 3.4-3.4" fill="none" stroke="#e6faff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>':"");
            break;
        case "trash":
            art = `<defs>${grad("glass","#a8a8a8","#eeeeee")}</defs><path d="M6.7 8.4h34.6L37 39.7q-.5 3.2-4.1 3.5H15.1q-3.6-.3-4.1-3.5Z" fill="${color("glass")}" stroke="#d9d9d9" stroke-width=".85"/><rect x="6.7" y="5.6" width="34.6" height="6" rx="3" fill="#929292" stroke="#f8f8f8" stroke-width=".95"/><path d="M8.7 12.5 12.1 38.7M39.3 12.5l-3.4 26.2" fill="none" stroke="#fcfcfc" opacity=".22"/>`;
            break;
        case "drive":
            art = `<defs>${grad("metal","#eff3f7","#808895")}</defs><path d="M12 6h24l7.5 28.5v5.2c0 2.3-1.5 3.8-3.7 3.8H8.2c-2.2 0-3.7-1.5-3.7-3.8v-5.2z" fill="${color("metal")}" stroke="#7e8793" stroke-width=".8"/><path d="M4.8 34.7h38.4v5.1c0 2.2-1.3 3.3-3.4 3.3H8.2c-2.1 0-3.4-1.1-3.4-3.3z" fill="#777f88"/><path d="M11.5 8h25M8 34h32" stroke="#fff" stroke-opacity=".7"/><circle cx="36.4" cy="39" r="1.25" fill="#9bff7d"/>`;
            break;
        case "resonance":
            art = tile("#272a31","#101113",'<path d="M11.8 27v-4.5a12.2 12.2 0 0 1 24.4 0V27" fill="none" stroke="#23df75" stroke-width="3.3"/><rect x="8.8" y="22.8" width="9.6" height="12.9" rx="4" fill="#23df75"/><rect x="29.6" y="22.8" width="9.6" height="12.9" rx="4" fill="#23df75"/>');
            break;
        default:
            return "";
        }
        return svg(art, `mac-icon-${name}`);
    }
    function statusIcons(host) {
        const wifi = svg('<path d="M2.5 7.5a12.1 12.1 0 0 1 15 0M5 10.7a8 8 0 0 1 10 0M7.5 13.8a4 4 0 0 1 5 0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="16.4" r="1" fill="currentColor"/>', "mac-menu-wifi", "0 0 20 20");
        const search = svg('<circle cx="8.6" cy="8.55" r="5" fill="none" stroke="currentColor" stroke-width="1.45"/><path d="m12.25 12.2 4.35 4.3" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/>', "mac-menu-spotlight", "0 0 20 20");
        const controls = svg('<rect x="2.8" y="3.1" width="14.4" height="5.55" rx="2.8" fill="none" stroke="currentColor" stroke-width="1.25"/><rect x="2.8" y="11.35" width="14.4" height="5.55" rx="2.8" fill="none" stroke="currentColor" stroke-width="1.25"/><circle cx="5.85" cy="5.9" r="1.85" fill="currentColor"/><circle cx="14.15" cy="14.1" r="1.85" fill="currentColor"/>', "mac-menu-control-center", "0 0 20 20");
        return `<span class="mac-status">${host ? wifi : ""}${search}${controls}<span class="mac-menu-clock"><span class="mac-clock-date"></span><span class="mac-clock-time"></span></span></span>`;
    }
    const menus = {
        Finder: ["File", "Edit", "View", "Go", "Window", "Help"],
        AppSandbox: ["View"],
        Terminal: ["Shell", "Edit", "View", "Window", "Help"],
        "Orbit Studio": ["File", "Edit", "View"]
    };

    function menu(app, host = false) {
        return `<div class="mac-menu" aria-hidden="true"><span class="mac-menu-left" data-app="${app}">${apple()}<b>${app}</b><span class="mac-app-menus">${menus[app].map(title => `<span>${title}</span>`).join("")}</span></span>${statusIcons(host)}</div>`;
    }

    function setMenu(scene, app) {
        const left = scene?.querySelector(".mac-menu-left");
        if (!left || left.dataset.app === app || !Object.hasOwn(menus, app)) return;
        left.dataset.app = app;
        left.querySelector("b").textContent = app;
        left.querySelector(".mac-app-menus").replaceChildren(...menus[app].map(title => {
            const item = document.createElement("span");
            item.textContent = title;
            return item;
        }));
    }

    function dock(host = false) {
        const apps = host ? [ "finder", "apps", "safari", "messages", "mail", "photos", "notes", "terminal", "settings", "appsandbox" ] : [ "finder", "apps", "safari", "messages", "mail", "photos", "notes", "terminal", "settings" ];
        return `<div class="mac-dock ${host ? "mac-host-dock" : "mac-guest-dock"}" aria-label="macOS Dock">${apps.map((n, i) => `<span class="mac-dock-item ${i === 0 || n === "appsandbox" ? "mac-running" : ""}" role="img" aria-label="${n === "appsandbox" ? "App Sandbox" : n[0].toUpperCase() + n.slice(1)}" title="${n === "appsandbox" ? "App Sandbox" : n[0].toUpperCase() + n.slice(1)}">${n === "appsandbox" ? '<svg class="glyph" aria-hidden="true" viewBox="0 0 512 512"><use href="#asbmark"/></svg>' : icon(n)}</span>`).join("")}<i class="mac-dock-divider"></i><span class="mac-dock-item" role="img" aria-label="Downloads">${icon("downloads")}</span><span class="mac-dock-item" role="img" aria-label="Trash">${icon("trash")}</span></div>`;
    }
    function syncGuestDock(scene, appWindow) {
        const dock = scene.querySelector(".mac-guest-dock");
        if (!dock) return;
        let button = dock.querySelector(".mac-resonance-pin");
        if (!appWindow) {
            button?.remove();
            return;
        }
        if (!button) {
            button = document.createElement("button");
            button.type = "button";
            button.className = "mac-dock-item mac-running mac-resonance-pin";
            button.setAttribute("aria-label", "Resonance");
            button.title = "Resonance";
            button.innerHTML = icon("resonance");
            dock.insertBefore(button, dock.querySelector(".mac-dock-divider"));
        }
        button.onclick = () => {
            appWindow.hidden = false;
            scene.dataset.finderFront = "false";
            appWindow.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, isPrimary: true, pointerType: "mouse" }));
        };
    }

    window.MacDesktop = {
        resonanceIcon: () => icon("resonance"),
        terminalIcon: () => icon("terminal"),
        setMenu,
        syncGuestDock,
        hostBackground() {
            return `<div class="mac-scene mac-host-background">${wallpaper("host")}${menu("AppSandbox", true)}</div>`;
        },
        guest() {
            return `<div class="mac-scene mac-guest-scene">${wallpaper("guest")}${menu("Finder")}<div class="mac-desktop-files" aria-label="Desktop items"><span class="mac-desktop-file">${icon("drive")}<span>Macintosh HD</span></span><span class="mac-desktop-file">${icon("folder")}<span>Projects</span></span></div>${dock()}</div>`;
        },
        taskbar() {
            return dock(true);
        }
    };
})();

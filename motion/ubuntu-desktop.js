(() => {
 const ui = document.querySelector('.ud-example');
 const find = selector => ui.querySelector(selector);
 const art = window.DesktopArt;
 find('.ud-screen').insertAdjacentHTML('afterbegin',art.bloom('linux-host'));
 // Keep the Edge SVG in its own image document so its gradient IDs stay local.
 find('.ud-edge').insertAdjacentHTML('beforebegin',art.icon('folder'));
 find('.ud-task').insertAdjacentHTML('beforeend',art.tray());

 const orbit = find('.ud-orbit');
 const buttons = ui.querySelectorAll('[data-pane]');
 for (const button of buttons) {
   button.onclick = () => {
     const showOrbit = button.dataset.pane === '1';
     orbit.hidden = !showOrbit;
     if (showOrbit && !orbit.srcdoc) {
       orbit.srcdoc = DesignProject.build().html.replace('</head>', '<link rel="stylesheet" href="/styles/orbit-compact.css"></head>');
     }
     for (const other of buttons) other.setAttribute('aria-pressed',String(other === button));
   };
 }
})();

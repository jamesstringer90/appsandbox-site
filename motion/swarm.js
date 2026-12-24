(() => {
    const $ = selector => document.querySelector(selector);
    const host = $('.host-desktop'), frame = $('#app');
    const download = $('#download');
    const working = $('.codex-working'), prompt = $('.prompt span');
    const opening = window.frameElement?.closest('.orbit-scene')?.querySelector('.opening');
    if (opening) {
        const root = document.documentElement;
        root.classList.add('embedded');
        const fitHeading = () => root.style.setProperty('--heading', Math.ceil(opening.getBoundingClientRect().height)+'px');
        fitHeading();
        new ResizeObserver(fitHeading).observe(opening);
    }
    if (opening) {
        matchMedia('(max-width:820px)').addEventListener('change', () => {
            if (frame.appSandbox) launch(frame.appSandbox.mac);
        });
    }
    let visible = true;
    new IntersectionObserver(([entry]) => {visible=entry.isIntersecting}).observe(host);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const term = new Terminal({
        fontFamily: '"Cascadia Mono", Menlo, Consolas, monospace',
        fontSize: 14, disableStdin: true, convertEol: true, lineHeight: 1.22, cursorBlink: false,
        theme: {background:'#0f0f18', foreground:'#eeeef4', green:'#80deb0', cyan:'#88d9ea',brightBlack:'#a7a8b8'}
    });
    term.open($('.transcript'));
    new ResizeObserver(([entry]) => {
        const {width, height} = entry.contentRect;
        if (!width || !height) return;
        const size = width < 540 ? 12 : 14;
        term.options.fontSize = size;
        const row = $('.transcript .xterm-rows > div');
        const cell = $('.transcript .xterm-char-measure-element');
        const cols = width / (cell?.offsetWidth / cell?.textContent.length || size * .62);
        const rows = height / (row?.offsetHeight || size * 1.26);
        term.resize(Math.max(2,Math.floor(cols)), Math.max(2,Math.floor(rows)));
        term.scrollToBottom();
    }).observe($('.transcript'));
    function line(text,color='0') {
        const columns = term.cols;
        while (text.length > columns) {
            const split=text.lastIndexOf(' ',columns);
            if (split<=0) break;
            term.writeln('\x1b['+color+'m'+text.slice(0,split)+'\x1b[0m');
            text=text.slice(split+1);
        }
        term.writeln('\x1b['+color+'m'+text+'\x1b[0m',() => term.scrollToBottom());
    }
    const hostChoices = document.querySelectorAll('[data-host-choice]');
    for (const button of hostChoices) {
        button.onclick = () => {
            const mac = button.dataset.hostChoice === 'mac';
            if (mac !== frame.appSandbox.mac) launch(mac);
        };
    }
    function launch(mac) {
        frame.appSandbox?.destroy();
        for (const button of hostChoices) {
            button.setAttribute('aria-pressed', String((button.dataset.hostChoice === 'mac') === mac));
        }
        host.className = 'host-desktop' + (mac ? ' mac-host' : '');
        hostDesktop(mac);
        MacDesktop.setMenu($('.mac-host-background'), 'Terminal');
        working.textContent = '';
        prompt.textContent = '';
        term.reset();
        term.write('\x1b[?25l');
        line('>_ OpenAI Codex', '1');
        line('   ~/projects/orbit-studio', '90');
        frame.appSandbox = presentation(mac);
        frame.srcdoc = previewUI.library;
    }
    function presentation(mac) {
        const controller = new AbortController();
        const {signal} = controller;
        const stopped = new DOMException('Closed','AbortError');
        const doc = () => frame.contentDocument;
        const find = selector => doc().querySelector(selector);
        const send = (type, data = {}) => frame.contentWindow.onHostMessage({type, ...data});
        const compact = opening && matchMedia('(max-width:820px)').matches;
        const machines = [
            ['win-qa','windows','Windows 11','windows11'],
            ['ubuntu-qa','ubuntu','Ubuntu 26.04 LTS','ubuntu2604lts'],
            mac && !compact && ['mac-qa','mac','macOS 27','macos27']
        ].filter(Boolean).map(([name, os, osName, osType]) => ({
            name, os, osName, osType, id:name, cpuCores:4, ramMb:8192, hddGb:64, networkMode:1,
            gpuMode:1, gpuName:os==='mac' ? 'Apple M5 Max' : mac ? 'App Sandbox Metal GPU' : 'NVIDIA GeForce RTX 5080',
            agentVersion:'v0.1.19', sshEnabled:true, buildingVhdx:true
        }));
        const guests = new Map();
        let idleTimer, held = false, testing = false;
        function scheduleResume() {
            clearTimeout(idleTimer);
            if (!host.classList.contains('paused') || held || document.hidden || download.open ||
                host.matches('.dialog,.launch-menu') || find('#grid-picker.dropdown')) return;
            idleTimer = setTimeout(() => {
                if (testing && (!host.classList.contains('show') || find('.vm-actions .shrink'))) openSwarm();
                host.classList.remove('paused');
            },1500);
        }
        function activity(event) {
            if (!event.isTrusted) return;
            if (event.type === 'keydown' && event.key === 'Escape' && host.matches('.maximized:not(.dialog)')) {
                maximize(false);
            }
            if (host.classList.contains('done')) return;
            if (event.type === 'pointerdown') held = true;
            if (event.type === 'pointerup' || event.type === 'pointercancel') held = false;
            host.classList.add('paused');
            scheduleResume();
        }
        function watchInput(target) {
            for (const type of ['pointerdown','pointerup','pointercancel','keydown','wheel','input','click']) {
                target.addEventListener(type,activity,{capture:true,passive:true,signal});
            }
        }
        function panelsChanged() {
            host.classList.toggle('dialog',!!find('.modal-overlay.active'));
            host.classList.toggle('launch-menu',!!find('#grid-launch:popover-open'));
            scheduleResume();
        }
        const panels = new MutationObserver(panelsChanged);
        watchInput(document);
        function syncDownload() {
            if (location.hash !== '#download') {
                download.close();
                return;
            }
            if (!host.classList.contains('done')) host.classList.add('paused');
            clearTimeout(idleTimer);
            download.showModal();
        }
        window.addEventListener('hashchange',syncDownload,{signal});
        download.addEventListener('close',() => {
            if (location.hash === '#download') history.replaceState(null,'',location.href.split('#')[0]);
            scheduleResume();
        },{signal});
        syncDownload();
        document.addEventListener('visibilitychange',scheduleResume,{signal});
        const platforms = mac && !compact ? 'Windows 11, Ubuntu, and macOS' : 'Windows 11 and Ubuntu';
        function animate(duration, paint = () => {}) {
            return new Promise((resolve, reject) => {
                let elapsed = 0, last = performance.now();
                function tick(now) {
                    if (signal.aborted) return reject(stopped);
                    if (visible && !document.hidden && !host.classList.contains('paused')) {
                        elapsed += Math.max(0,now - last);
                        const t = reduce.matches ? 1 : Math.min(1, elapsed / duration);
                        paint(t*t*(3-2*t));
                        if (t === 1) return resolve();
                    }
                    last = now;
                    requestAnimationFrame(tick);
                }
                requestAnimationFrame(tick);
            });
        }
        const wait = animate;
        const run = action => action.catch(() => {
            if (signal.aborted) return;
            working.textContent = 'Test interrupted.';
        });
        function cursor(surface, label, startX, startY) {
            const node = surface.ownerDocument.createElement('div');
            node.className = 'computer-use-cursor';
            node.innerHTML = previewUI.cursor;
            if (label) {
                const tag = node.ownerDocument.createElement('span');
                tag.textContent = label;
                node.append(tag);
            }
            surface.append(node);
            let x, y;
            function draw(px, py) {
                x=px; y=py;
                node.style.transform = 'translate3d('+px+'px,'+py+'px,0)';
                node.classList.toggle('flip', px > surface.clientWidth - 114);
                node.classList.toggle('above', py > surface.clientHeight - 44);
            }
            draw(surface.clientWidth*startX, surface.clientHeight*startY);
            function position(target) {
                let r = target.getBoundingClientRect();
                let left = r.left + r.width/2, top = r.top + r.height/2;
                let view = target.ownerDocument.defaultView;
                while (view !== surface.ownerDocument.defaultView) {
                    const outer = view.frameElement;
                    r = outer.getBoundingClientRect();
                    left = r.left + left*r.width / outer.clientWidth;
                    top = r.top + top*r.height / outer.clientHeight;
                    view = outer.ownerDocument.defaultView;
                }
                return [left,top];
            }
            async function move(target, duration=690) {
                const sx=x, sy=y;
                await animate(duration, t => {
                    const [px,py] = position(target);
                    draw(sx+(px-sx)*t, sy+(py-sy)*t-17*Math.sin(t*Math.PI));
                });
            }
            async function click(target, duration) {
                await move(target,duration);
                target.classList.add('aim');
                node.classList.add('computer-use-click');
                await wait(115);
                target.click();
                await wait(130);
                target.classList.remove('aim');
                node.classList.remove('computer-use-click');
            }
            async function drag(target, dx,dy, duration) {
                await move(target);
                const rect=target.getBoundingClientRect(), sx=x, sy=y;
                function fire(type,t) {
                    target.dispatchEvent(new PointerEvent(type, {
                        bubbles:true, pointerId:1, isPrimary:true, button:0, buttons:type==='pointerup'?0:1,
                        clientX:rect.left+rect.width/2+dx*t, clientY:rect.top+rect.height/2+dy*t, pointerType:'mouse'
                    }));
                }
                node.classList.add('computer-use-click');
                fire('pointerdown',0);
                await animate(duration,t => {
                    draw(sx + dx*t*rect.width/target.clientWidth,sy + dy*t*rect.height/target.clientHeight);
                    fire('pointermove',t);
                });
                fire('pointerup',1);
                node.classList.remove('computer-use-click');
            }
            return {node,click,drag};
        }
        const lead = cursor(host,'Codex',.67,.61);
        lead.node.style.opacity=0;
        function load(iframe, content) {
            return new Promise((resolve,reject) => {
                iframe.onload = () => {
                    if (signal.aborted) return reject(stopped);
                    watchInput(iframe.contentDocument);
                    resolve(iframe.contentDocument);
                };
                iframe.srcdoc = content;
            });
        }
        async function desktop(vm) {
            const slot = find('[data-vm-id="'+vm.id+'"] .viewer');
            const display = doc().createElement('iframe');
            display.title = vm.osName+' desktop';
            const art = vm.os==='mac' ? MacDesktop.guest() : vm.os==='ubuntu' ? ubuntuDesktop() : windowsDesktop();
            const loaded = load(display, '<!doctype html><html><head><meta charset="utf-8">'+previewUI.desktop.replaceAll('href="styles/', 'href="/styles/')+
                '</head><body><div class="guest-desktop '+vm.os+'">'+art+
                '</div><script src="/motion/local-clocks.js"></script></body></html>');
            slot.append(display);
            const d = await loaded;
            const scene = d.querySelector('.guest-desktop');
            send('vmStateChanged',{id:vm.id,starting:false,agentOnline:true,displayOpen:true,displayReady:true});
            return scene;
        }
        function attachDisplays() {
            for (const vm of machines) {
                if (vm.agentOnline && !guests.has(vm.id)) guests.set(vm.id,desktop(vm));
            }
        }
        function maximize(enabled) {
            host.classList.toggle('maximized',enabled);
            send('gridWindowState',{fullscreen:enabled});
        }
        function openSwarm(expandedVmId='all') {
            host.classList.add('show','inspect');
            MacDesktop.setMenu($('.mac-host-background'),'AppSandbox');
            send('gridOpen',{expandedVmId});
            attachDisplays();
        }
        const root = mac ? '/Users/user/Library/Application Support/AppSandbox' : 'C:\\ProgramData\\AppSandbox';
        function hostInfo() {
            const running = machines.filter(vm=>vm.running).length;
            return {
                mcpOnline:true,mcpEndpoint:'http://127.0.0.1:51152/mcp',
                mcpDiscoveryPath:root+(mac?'/':'\\')+'host.json',
                defaultDiskDirectory:root+(mac?'/VMs':''),
                hostCores:12,hostRamMb:32768,vmCores:running*4,vmRamMb:running*8192,vmHddGb:running*64,
                gpus:[mac ? {id:'appsandbox-metal',name:machines[0].gpuName,defaultFor:['windows11','ubuntu2604lts'],
                    minMemoryMb:2048,defaultMemoryMb:2048,maxMemoryMb:8192} : {id:'gpu0',name:machines[0].gpuName}]
            };
        }
        async function provision(vm,index) {
            line('• appsandbox.vm_create · '+vm.name,'36');
            line('  └ '+vm.osName+' · '+vm.gpuName,'90');
            send('vmListChanged',{vms:machines.slice(0,index+1)});
            send('log',{message:'['+vm.name+'] Building disk'});
            const update=state=>send('vmStateChanged',{id:vm.id,...state});
            await animate(1100,t=>{
                const percent=Math.round(t*100);
                if (vm.vhdxProgress!==percent) update({vhdxProgress:percent});
            });
            update({buildingVhdx:false,running:true});
            await wait(930);
            update({starting:true,installComplete:true});
            await wait(600);
            update({starting:false,agentOnline:true,sshState:4,displayReady:true});
            send('hostInfo',hostInfo());
            send('log',{message:'['+vm.name+'] Agent online'});
            if (host.classList.contains('show')) attachDisplays();
            line('  └ Online · SSH ready','32');
            await wait(280);
        }
        function receive(action, data) {
            if(signal.aborted) return;
            if (action==='uiReady') {
                watchInput(doc());
                for (const el of doc().querySelectorAll('.modal-overlay,#grid-picker')) {
                    panels.observe(el,{attributes:true,attributeFilter:['class']});
                }
                find('#grid-launch').addEventListener('toggle',panelsChanged,{signal});
                send('fullState',{vms:[],hostInfo:hostInfo(),templates:[],adapters:[]});
                run(story());
            } else if (action==='getDiskSpace') {
                send('diskSpace',{...data,freeGb:512});
            } else if (action==='gridMonitors') {
                queueMicrotask(()=>{if (!signal.aborted) send('gridMonitors',{monitors:[{id:'1',name:mac?'Built-in Retina Display':'Display 1',width:1920,height:1080}]});});
            } else if (action==='gridLaunch' || action==='connectIddVm') {
                openSwarm(data.vmId);
                maximize(!!data.monitorId);
            } else if (action==='gridFullscreen') {
                host.classList.add('inspect');
                maximize(!host.classList.contains('maximized'));
            } else if (action==='viewerGrid' && !data.active) {
                maximize(false);
                host.classList.remove('show','inspect');
            }
        }
        async function task(vm,index,build,overlay) {
            const scene=await guests.get(vm.id);
            const label={windows:'Windows 11',ubuntu:'Ubuntu',mac:'macOS'}[vm.os];
            const progress=step=>line('  Agent '+(index+1)+' · '+label+' · '+step,'36');
            await wait(200+index*210);
            line('  '+vm.name+' · Compiling orbit-studio','90');
            await DesignProject.showRustBuild(scene, vm.os, animate, binary => {
                line('  '+vm.name+' · Launching '+binary.split(/[\\/]/).pop(),'32');
            });
            working.textContent='• Testing Orbit Studio in parallel';
            const agent=cursor(scene,'Agent '+(index+1),.37+index*.12,.45);
            if (overlay) {
                scene.append(overlay.content.cloneNode(true));
                scene.querySelector('#identity').textContent='Codex has control of the mouse and keyboard.';
                scene.querySelector('#purpose').textContent='Testing Orbit Studio on '+label;
                agent.node.querySelector('svg').replaceWith(scene.querySelector('#agent-pointer'));
            } else {
                scene.classList.add('computer-use-active');
            }
            const panel=scene.ownerDocument.createElement('div');
            panel.className='agent-sample-app design-sample';
            panel.innerHTML='<div class="agent-sample-title">Orbit Studio</div>';
            const app=scene.ownerDocument.createElement('iframe');
            app.title='Orbit Studio';
            app.className='sample-runtime';
            const loaded=load(app,build);
            panel.append(app);
            scene.append(panel);
            MacDesktop.setMenu(scene,'Orbit Studio');
            const view=await loaded;
            const get=selector=>view.querySelector(selector);
            get('footer span:last-child').textContent=vm.gpuName;
            await wait(950);
            const flags=view.body.dataset;
            const faces=get('#vertex-count');
            const original=faces.textContent;
            progress('Apply coral');
            await agent.click(get('#material-coral'),900);
            const coral=flags.material==='passed' && get('#material-name').textContent==='coral';
            await wait(580);
            progress('Subdivide mesh');
            await agent.click(get('#add-sphere'),940);
            const divided=flags.subdivision==='2' && faces.textContent!==original;
            await wait(580);
            progress('Orbit model');
            await agent.click(get('[data-tool=orbit]'));
            const canvas=get('canvas');
            const yaw=flags.cameraYaw;
            const dx=Math.min(98,Math.round(canvas.clientWidth*.32));
            await agent.drag(canvas,dx,-30,1550);
            await agent.drag(canvas,-dx-26,12,1700);
            // The guest updates its camera readout in its own animation frame.
            await new Promise(resolve => view.defaultView.requestAnimationFrame(() => resolve()));
            await wait(420);
            const rotated=flags.cameraYaw!==yaw;
            const passed=coral && divided && rotated && flags.tool==='orbit' && flags.orbit==='passed';
            if (overlay) scene.querySelector('#menu').remove();
            agent.node.style.opacity=0;
            scene.classList.remove('computer-use-active');
            return {label,passed,scene:[get('#material-name').textContent,faces.textContent,flags.cameraYaw,flags.cameraPitch].join('|')};
        }
        async function ask(text,duration) {
            working.textContent='';
            await animate(duration,t=>{prompt.textContent=text.slice(0,Math.ceil(t*text.length))});
            await wait(1200);
            line('');
            line('› '+text,'47;30');
            line('');
            prompt.textContent='';
            working.textContent='• Working';
            await wait(520);
        }
        async function story(overlay) {
            await wait(520);
            await ask('Build my Rust desktop app, Orbit Studio, on '+platforms+'. Use App Sandbox Swarm Manager via MCP, one agent per VM. Test materials, subdivision and orbit in parallel and tell me if the results match.',5450);
            line('• Read Cargo.toml and src/main.rs','1');
            await wait(850);
            line('• I’ll compile the same source in each VM and compare the results.','36');
            await wait(900);
            const build=DesignProject.build();
            if (compact) {
                build.html=build.html.replace('</head>', '<link rel="stylesheet" href="/styles/orbit-compact.css"></head>');
            }
            line('• Provision local VMs via App Sandbox MCP','1');
            for (const [index,vm] of machines.entries()) await provision(vm,index);
            line('• Open App Sandbox Swarm Manager','1');
            host.classList.add('inspect');
            MacDesktop.setMenu($('.mac-host-background'),'AppSandbox');
            await wait(720);
            lead.node.style.opacity=1;
            if (!host.classList.contains('show')) {
                await lead.click(find('#grid-view'),770);
                await wait(290);
                if (find('#grid-launch:popover-open')) await lead.click(find('#grid-windowed'),480);
            }
            testing=true;
            if (!host.classList.contains('show')) openSwarm();
            send('gridConfigure',{settings:{reset:true}});
            await Promise.all(guests.values());
            await wait(940);
            if (guests.size!==machines.length) throw Error('Guest desktops did not load');
            const desktopLayout = matchMedia(opening ? '(min-width:821px)' : '(min-width:901px) and (min-height:571px)').matches;
            const mode = desktopLayout ? (mac ? 'left' : 'columns') :
                (frame.clientHeight > frame.clientWidth*.62 ? 'stack' : 'columns');
            await lead.click(find('#pane-layout button[value="'+mode+'"]'),830);
            lead.node.style.opacity=0;
            line('• Sync the Rust project to each VM over SSH','1');
            await wait(900);
            line('• Build Orbit Studio in parallel','1');
            line('  └ cargo build --release','36');
            working.textContent='• Building native Rust binaries';
            const results=await Promise.all(machines.map((vm,i)=>task(vm,i,build.html,overlay)));
            const match=results.every(result=>result.scene===results[0].scene);
            const passed=match && results.every(result=>result.passed);
            await wait(1100);
            testing=false;
            maximize(false);
            const brief = compact;
            if (brief) {
                host.classList.add('qa-summary');
                term.reset();
                term.write('\x1b[?25l');
            }
            host.classList.remove('inspect');
            MacDesktop.setMenu($('.mac-host-background'),'Terminal');
            working.textContent='';
            if (!brief) line('');
            line('• Orbit Studio QA report','1');
            for (const {label,passed} of results) {
                line('  '+label.padEnd(12)+(passed?'PASS':'CHECK NEEDED'),passed?'32':'31');
                await wait(360);
            }
            // Keep the per-VM results visible on phones.
            if (passed && !brief) {
                line('  Material, mesh and camera angle match.','32');
                await wait(2200);
                await ask('Great, open a PR for this branch and include the QA results in the description.',3200);
                line('• Prepared the PR description','1');
                line('  └ '+platforms+' · PASS','32');
                line('    Material, subdivision and orbit','90');
                await wait(1150);
                line('• Ran gh pr create --fill --body-file qa-report.md','1');
                await wait(1150);
                line('  └ Pull request created.','32');
                await wait(600);
                line('');
                line('• Done. The PR includes the QA report.','32');
            } else if (!passed) {
                line(match?'• A check needs attention.':'• The scenes differ across platforms.','31');
            }
            working.textContent='';
            host.classList.add('done');
            lead.node.remove();
            if (!reduce.matches) {
                await wait(brief ? 6500 : 4800);
                if (!signal.aborted && !download.open && !host.matches('.dialog,.launch-menu')) launch(mac);
            }
        }
        return {mac,receive,destroy() {
            controller.abort();
            panels.disconnect();
            clearTimeout(idleTimer);
            lead.node.remove();
        }};
    }
    launch(detectPreviewHost(navigator).mode==='mac');
})();

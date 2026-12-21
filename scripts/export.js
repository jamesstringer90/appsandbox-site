(() => {
    const stage = document.querySelector('main');
    const frame = document.querySelector('iframe');
    const button = document.querySelector('header button');
    const save = document.querySelector('header a');
    const status = document.querySelector('[role=status]');
    const overlay = document.querySelector('#overlay');
    const mp4 = 'video/mp4;codecs=avc1.420034';
    const webm = 'video/webm;codecs=vp9';
    new ResizeObserver(() => {
        frame.style.transform = 'scale(' + stage.getBoundingClientRect().width / frame.width + ')';
    }).observe(stage);
    if (!window.MediaRecorder || !window.CropTarget || !navigator.mediaDevices?.getDisplayMedia) {
        status.textContent = 'Open this page in desktop Chrome or Edge to export.';
        return;
    }
    frame.addEventListener('load', () => {
        button.disabled = !frame.contentWindow.demo?.play;
        if (button.disabled) status.textContent = 'The demo could not load. Reload this page.';
    });
    button.onclick = async () => {
        button.disabled = true;
        save.hidden = true;
        let stream, output;
        const source = document.createElement('video');
        source.muted = true;
        try {
            stream = await navigator.mediaDevices.getDisplayMedia({
                video:{displaySurface:'browser',width:{ideal:3840},height:{ideal:3048},frameRate:30}, audio:false,
                preferCurrentTab:true, selfBrowserSurface:'include', surfaceSwitching:'exclude', monitorTypeSurfaces:'exclude'
            });
            const [track] = stream.getVideoTracks();
            const target = await CropTarget.fromElement(stage);
            await track.cropTo(target).catch(() => {throw Error('Choose this tab to record the demo.');});
            const ended = new Promise((_,reject) => {
                track.onended = () => reject(Error('Tab sharing stopped.'));
            });
            source.srcObject = stream;
            await Promise.race([source.play(),ended]);
            if (Math.abs(source.videoWidth / source.videoHeight - frame.width / frame.height) > .01)
                throw Error('The preview was clipped. Enlarge the window and try again.');
            const canvas = document.createElement('canvas');
            const scale = Math.min(3,Math.max(1,Math.round(source.videoWidth / frame.width)));
            canvas.width = frame.width * scale;
            canvas.height = frame.height * scale;
            const context = canvas.getContext('2d',{alpha:false});
            function paint() {
                if (track.readyState === 'ended') return;
                context.drawImage(source,0,0,canvas.width,canvas.height);
                source.requestVideoFrameCallback(paint);
            }
            paint();
            output = canvas.captureStream(30);
            const format = scale <= 2 && MediaRecorder.isTypeSupported(mp4) ? mp4 : webm;
            const chunks = [];
            const recorder = new MediaRecorder(output,{mimeType:format,videoBitsPerSecond:8000000 * scale});
            const finished = new Promise((resolve,reject) => {
                recorder.ondataavailable = event => chunks.push(event.data);
                recorder.onstop = resolve;
                recorder.onerror = event => reject(event.error);
            });
            status.textContent = 'Recording. Keep this tab visible and leave the window at its current size.';
            recorder.start();
            const passed = await Promise.race([frame.contentWindow.demo.play(overlay),ended,finished]);
            if (!passed) throw Error('The demo did not finish successfully. Try recording again.');
            await Promise.race([new Promise(resolve => setTimeout(resolve,2000)),ended]);
            recorder.stop();
            await finished;
            const video = new Blob(chunks,{type:format});
            if (!video.size) throw Error('No frames recorded.');
            if (save.href) URL.revokeObjectURL(save.href);
            save.href = URL.createObjectURL(video);
            save.download = 'app-sandbox-demo.' + (format.startsWith('video/mp4') ? 'mp4' : 'webm');
            save.textContent = format === mp4 ? 'Save MP4' : 'Save WebM';
            save.hidden = false;
            status.textContent = 'Recording complete. Save the video before closing this page.';
        } catch (error) {
            status.textContent = error.name === 'NotAllowedError' ? 'Choose this tab to record the demo.' : error.message;
        } finally {
            source.srcObject = null;
            output?.getTracks().forEach(track => track.stop());
            stream?.getTracks().forEach(track => track.stop());
            frame.src = 'index.html';
        }
    };
})();

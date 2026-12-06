'use strict';
const $ = id => document.getElementById(id);
const copy = {
  ja: {
    navigation:'再生操作', navFirst:'先頭へ', navPlay:'再生', navPause:'一時停止', navLast:'末尾へ',
    playbackError:'プレビューを再生できませんでした。GIFは保存できます。',
    exportTime:s => '変換 ' + s + ' 秒', qualityPreview:'画質プレビュー', qualityTab:'画質',
    qualityHint:'先頭・中央・末尾の最大3コマを、0.5秒ごとに表示します。サイズ・色数・透過を反映します。',
    qualityDetail:times => '画質確認：' + times + ' 秒のコマを順に表示。動き・待ち時間・容量は完成GIFで確認してください。',
    previewProgress:'画質プレビューを作成中', previewError:'画質プレビューを作成できませんでした。出力サイズを小さくして再度お試しください。',
    previewCanceled:'画質プレビューの作成を中止しました。',
    appLicense:'アプリ本体のMITライセンス',
    licenseSources:'ライセンスとソース', encoderSource:'使用版のソース',
    intro:'動画から好きな区間を切り出して、アニメーションGIFに。',
    preview:'プレビュー', source:'元動画', drop:'MP4をここにドロップ', local:'動画はこの端末内で処理します。',
    pick:'MP4を選ぶ', replace:'動画を変更', ready:'GIFができました', save:'GIFを保存', fileSize:'ファイルサイズ', byteUnit:'バイト',
    range:'切り出す区間', from:'開始時間', to:'終了時間', setIn:'現在位置を開始に', setOut:'現在位置を終了に',
    playClip:'区間を再生', stopClip:'再生を停止', settings:'書き出し設定', edge:'出力サイズ（縦横比を保持）',
    originalSize:'元サイズと同じ', noteWidth:'横幅620px（note用）', longEdge:px => '長辺の上限 ' + px + 'px',
    sizeLimit:'幅または高さがGIFの上限（65,535px）を超えます。小さい出力サイズを選んでください。',
    fps:'フレームレート', colors:'最大色数', loop:'繰り返し再生', size:'出力サイズ', frames:'フレーム数',
    keyEnabled:'指定した色を透過', keyColor:'透過色', eyedropper:'スポイト', endPicking:'採色をやめる',
    keyPreview:'透過確認', tolerance:'色の許容差', toleranceHint:'0%で選択色だけを透過します。',
    pickHint:'透明にしたい部分をクリックしてください。Escで取り消せます。',
    waitLabel:'先頭に戻る前のウェイト', waitUnit:'フレーム', cycle:'1ループの再生時間',
    waitHint:seconds => '最後のコマに ' + seconds + ' 秒の待ち時間を追加します。',
    invalidWait:max => '0～' + max + ' の整数を入力してください。',
    convert:'GIFを作成', cancel:'中止', progress:'書き出しの進捗', loading:'動画を読み込んでいます…',
    reading:'フレームを読み込んでいます…', processing:'フレーム', canceled:'書き出しを中止しました。',
    badType:'MP4ファイルを選んでください。', badMedia:'動画を読み込めません。このブラウザで再生可能なMP4を選んでください。',
    invalid:'開始・終了を動画の範囲内で指定し、終了時間を開始時間より後にしてください。',
    encodeError:'GIFを作成できませんでした。区間または出力サイズを小さくして再度お試しください。',
    seekError:'指定位置の映像を読み込めませんでした。元動画の再生と区間を確認してください。',
    playError:'区間を再生できませんでした。元動画の再生ボタンでも確認できます。'
  },
  en: {
    navigation:'Playback controls', navFirst:'Go to start', navPlay:'Play', navPause:'Pause', navLast:'Go to end',
    playbackError:'Could not play the preview. You can still save the GIF.',
    exportTime:s => 'Encoded in ' + s + ' s', qualityPreview:'Preview quality', qualityTab:'Quality',
    qualityHint:'Preview up to three frames from the start, middle and end, switching every 0.5 s. Uses your size, color count and transparency settings.',
    qualityDetail:times => 'Quality sample: frames at ' + times + ' s. Check motion, loop pause and file size in the finished GIF.',
    previewProgress:'Creating quality preview', previewError:'Could not create the quality preview. Try a smaller output size.',
    previewCanceled:'Quality preview canceled.',
    appLicense:'MIT license for the application code',
    licenseSources:'Licenses and source', encoderSource:'Source for this build',
    intro:'Turn a moment from your video into an animated GIF.',
    preview:'Preview', source:'Source', drop:'Drop an MP4 here', local:'Your video stays on this device.',
    pick:'Choose MP4', replace:'Change video', ready:'Your GIF is ready', save:'Save GIF', fileSize:'File size', byteUnit:'bytes',
    range:'Clip range', from:'Start time', to:'End time', setIn:'Use playhead as start', setOut:'Use playhead as end',
    playClip:'Play selection', stopClip:'Stop playback', settings:'Export settings', edge:'Output size (keep aspect ratio)',
    originalSize:'Original size', noteWidth:'620 px wide (for note)', longEdge:px => 'Max. long edge: ' + px + ' px',
    sizeLimit:'The width or height exceeds the GIF limit of 65,535 px. Choose a smaller output size.',
    fps:'Frame rate', colors:'Max. colors', loop:'Loop playback', size:'Output size', frames:'Frame count',
    keyEnabled:'Make a color transparent', keyColor:'Transparent color', eyedropper:'Eyedropper', endPicking:'Cancel picker',
    keyPreview:'Transparency', tolerance:'Color tolerance', toleranceHint:'At 0%, only the exact color is transparent.',
    pickHint:'Click the color to make transparent. Press Esc to cancel.',
    waitLabel:'Pause before restarting', waitUnit:'frames', cycle:'Loop duration',
    waitHint:seconds => 'Hold the last frame for an extra ' + seconds + ' s.',
    invalidWait:max => 'Enter a whole number from 0 to ' + max + '.',
    convert:'Create GIF', cancel:'Cancel', progress:'Export progress', loading:'Loading video…',
    reading:'Reading frames…', processing:'frames', canceled:'Export canceled.',
    badType:'Choose an MP4 video file.', badMedia:'Could not read this video. Choose an MP4 that plays in this browser.',
    invalid:'Enter start and end times within the video, with the end after the start.',
    encodeError:'Could not create the GIF. Try a shorter clip or a smaller output size.',
    seekError:'Could not read a frame at the selected time. Check source playback and the clip range.',
    playError:'Could not play the selection. Try the play button on the source video.'
  }
};
let language = 'ja';
try { if(localStorage.getItem('loopcut.language') === 'en') language = 'en'; } catch {}
const t = key => copy[language][key];
const video = $('video');
let media = null, sourceUrl = '', loadController = null, job = null, output = null;
let qualityOutput=null;
let notice = null, view = 'source', clipPlaying = false, clipStop = 0;
const num = id => $(id).valueAsNumber;
const fmt = n => Number(n.toFixed(3)).toString();
function formatGifSize(byteLength) {
  const hundredths = Math.floor(byteLength / 10_000);
  return (hundredths / 100).toFixed(2) + 'MB';
}

function nearestEvenPixels(pixels) {
  return Math.max(2, 2 * Math.round(pixels / 2));
}
function frameSize() {
  const preset = $('edge').value;
  let {w, h} = media;
  if (preset !== 'original') {
    const fixedWidth = preset === 'note-width';
    const sourceEdge = fixedWidth ? w : Math.max(w, h);
    const targetEdge = fixedWidth ? 620 : Math.min(Number(preset), sourceEdge);
    w = nearestEvenPixels(w * targetEdge / sourceEdge);
    h = nearestEvenPixels(h * targetEdge / sourceEdge);
  }
  return Math.max(w, h) <= 65535 ? {w, h} : null;
}
function limits() {
  if (!media) return null;
  const size = frameSize();
  if (!size) return null;
  const start = num('from'), end = num('to');
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end > media.duration || end <= start) return null;
  const duration = end - start;
  const frames = Math.max(1, Math.round(duration * Number($('fps').value)));
  const ticks = Math.max(1, Math.round(duration * 100));
  return {start, end, duration, frames, ticks, ...size};
}
// GIF stores each frame delay in hundredths of a second as an unsigned 16-bit value.
function frameTicks(clip, i) {
  return Math.round((i + 1) * clip.ticks / clip.frames) - Math.round(i * clip.ticks / clip.frames);
}
function qualityFrameIndices(clip) {
  return [...new Set([0,Math.floor((clip.frames-1)/2),clip.frames-1])];
}
function frameTime(clip,i) { return clip.start+clip.duration*i/clip.frames; }
function loopWait(clip) {
  const fps = Number($('fps').value);
  const lastTicks = clip ? frameTicks(clip, clip.frames - 1) : Math.ceil(100 / fps);
  // Rounding the extra delay must still leave room for the last frame's own delay.
  const max = Math.ceil((65535 - lastTicks + 0.5) * fps / 100) - 1;
  const frames = $('loop').checked ? num('waitFrames') : 0;
  const valid = Number.isInteger(frames) && frames >= 0 && frames <= max;
  return {valid, max, ticks:valid ? Math.round(frames * 100 / fps) : 0};
}
function displayNotice() {
  const p = $('message');
  const invalid = media && !limits();
  const n = invalid ? {key:frameSize() ? 'invalid' : 'sizeLimit', error:true} : notice;
  p.hidden = !n;
  p.textContent = n ? t(n.key) : '';
  p.classList.toggle('error', !!n?.error);
}
function message(key, error = false) { notice = key ? {key, error} : null; displayNotice(); }
function currentPlayer(){return view==='gif'?output?.player:view==='quality'?qualityOutput?.player:null;}
function renderNavigation(){
  const player=currentPlayer(),source=view==='source'&&!!media;
  const enabled=!job&&(source||!!player);
  const playing=source?!video.paused:!!player?.playing;
  for(const [id,key] of [['navFirst','navFirst'],['navToggle',playing?'navPause':'navPlay'],['navLast','navLast']]){
    $(id).disabled=!enabled;$(id).setAttribute('aria-label',t(key));$(id).title=t(key);
  }
  $('navToggleIcon').setAttribute('href',playing?'#pause-icon':'#play-icon');
  $('navToggle').setAttribute('aria-pressed',String(playing));
}
function render() {
  // Stop hidden views, preserving their position for later manual resumption.
  if(view!=='gif'&&output?.player.playing)output.player.pause();
  if(view!=='quality'&&qualityOutput?.player.playing)qualityOutput.player.pause();
  if(view!=='source'&&!video.paused)stopClip();
  const s = limits(), working = !!job;
  $('qualityPreview').disabled=!s||(working&&!job.previewOnly);
  $('qualityPreview').setAttribute('aria-pressed',String(view==='quality'||!!(job?.previewOnly&&!job.controller.signal.aborted)));
  $('qualityTab').disabled=!qualityOutput||working;
  $('qualityTab').setAttribute('aria-pressed',String(view==='quality'));
  $('qualityGif').hidden=view!=='quality';
  $('qualityGif').classList.toggle('checker',$('keyEnabled').checked);
  $('qualityInfo').hidden=view!=='quality'||!qualityOutput;
  if(qualityOutput)$('qualityInfo').textContent=t('qualityDetail')(qualityOutput.times.map(fmt).join(' → '));
  const wait = loopWait(s), looping = $('loop').checked;
  $('waitField').hidden = !looping;
  $('waitFrames').disabled = !looping;
  $('waitFrames').max = wait.max;
  $('waitFrames').setAttribute('aria-invalid',String(!wait.valid));
  const hint = wait.valid ? t('waitHint')(fmt(wait.ticks / 100)) : t('invalidWait')(wait.max);
  if ($('waitHint').textContent !== hint) $('waitHint').textContent = hint;
  $('waitHint').classList.toggle('error',!wait.valid);
  $('cycleRow').hidden = !looping;
  $('cycleTime').textContent = s && wait.valid ? fmt((s.ticks + wait.ticks) / 100) + ' s' : '—';
  $('trim').disabled = !media || working;
  $('settingsFields').disabled = working;
  $('replace').disabled = working;
  $('convert').disabled = !s || !wait.valid || working;
  $('playClip').disabled = !s;
  $('playClip').textContent = t(clipPlaying ? 'stopClip' : 'playClip');
  $('progressBox').hidden = !working;
  if (job) {
    $('progress').setAttribute('aria-label',t(job.previewOnly?'previewProgress':'progress'));
    $('progress').value = 100 * job.done / job.count;
    $('counts').textContent = job.done ? job.done + ' / ' + job.count + ' ' + t('processing') : t('reading');
  }
  $('length').textContent = s ? fmt(s.duration) + ' s' : '—';
  $('dimensions').textContent = s ? s.w + ' × ' + s.h : '—';
  $('frames').textContent = s ? s.frames : '—';
  $('screen').classList.toggle('empty', !media);
  $('empty').hidden = !!media;
  const keyed = $('keyEnabled').checked, picking = view === 'pick', mask = view === 'mask';
  $('keyFields').hidden = !keyed;
  $('keyTab').hidden = !keyed;
  const canSample = media && frameSize() && !working;
  $('keyTab').disabled = !canSample;
  $('keyTab').setAttribute('aria-pressed',String(mask));
  $('keyStage').hidden = !media || !(picking || mask);
  $('keyCanvas').classList.toggle('picking',picking);
  $('keyCanvas').classList.toggle('checker',mask);
  $('pickHint').hidden = !picking;
  $('eyedropperLabel').textContent = t(picking ? 'endPicking' : 'eyedropper');
  $('eyedropper').setAttribute('aria-pressed',String(picking));
  $('eyedropper').disabled = !canSample;
  $('colorValue').textContent = $('keyColor').value.toUpperCase();
  $('toleranceValue').textContent = $('tolerance').value + '%';
  video.hidden = !media || view !== 'source';
  $('gif').hidden = view !== 'gif';
  $('gif').classList.toggle('checker',view === 'gif' && keyed);
  $('filebar').hidden = !media;
  $('srcTab').setAttribute('aria-pressed', String(view === 'source' || picking));
  $('gifTab').setAttribute('aria-pressed', String(view === 'gif'));
  $('gifTab').disabled = !output || working;
  $('result').hidden = !output;
  if (output) {
    $('outputTime').textContent=t('exportTime')((output.elapsed/1000).toFixed(2));
    $('outputInfo').textContent = output.w + ' × ' + output.h + ' · ' + fmt(output.duration) + ' s';
    $('gifSize').textContent = formatGifSize(output.blob.size);
    $('gifBytes').textContent = output.blob.size.toLocaleString(language) + ' ' + t('byteUnit');
  }
  if (media) {
    $('filename').textContent = media.file.name;
    $('filename').title = media.file.name;
    $('filemeta').textContent = media.w + ' × ' + media.h + ' · ' + fmt(media.duration) + ' s';
  }
  const left = media ? Math.max(0, Math.min(num('from') || 0, media.duration)) / media.duration : 0;
  const right = media ? Math.max(0, Math.min(num('to') || 0, media.duration)) / media.duration : 0;
  $('band').style.left = left * 100 + '%';
  $('band').style.width = Math.max(0, right - left) * 100 + '%';
  $('inRange').style.zIndex = left > 0.98 ? '2' : '0';
  displayNotice();
  renderNavigation();
}
function localize() {
  document.documentElement.lang = language;
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  for (const option of $('edge').options) {
    if (!option.dataset.t) option.textContent = t('longEdge')(option.value);
  }
  document.querySelectorAll('[data-label]').forEach(el => el.setAttribute('aria-label',t(el.dataset.label)));
  for (const code of ['ja','en']) $(code).setAttribute('aria-pressed', String(code === language));
  render();
}
for (const code of ['ja','en']) $(code).onclick = () => {
  language = code;
  try { localStorage.setItem('loopcut.language', code); } catch {}
  localize();
};
for (const opt of $('fps').options) { const v = opt.value; opt.value = v; opt.textContent = v + ' fps'; }
function clearResult() {
  output?.player.dispose();
  if(output)URL.revokeObjectURL(output.url);
  output = null;
  if (view === 'gif') view = 'source';
  $('gif').removeAttribute('src'); $('download').removeAttribute('href');
}
function clearQuality() {
  qualityOutput?.player.dispose();
  if(qualityOutput)URL.revokeObjectURL(qualityOutput.url);
  qualityOutput=null;$('qualityGif').removeAttribute('src');
  if(view==='quality')view='source';
}
function stopClip(pause = true) {
  cancelAnimationFrame(clipStop);
  clipPlaying = false;
  if (pause) video.pause();
  $('playClip').textContent = t('playClip');
}
function edited() {
  stopClip();
  clearResult(); clearQuality(); message(null);
  view = 'source';
  if (media) {
    if (Number.isFinite(num('from'))) $('inRange').value = num('from');
    if (Number.isFinite(num('to'))) $('outRange').value = num('to');
  }
  render();
}
for (const id of ['from','to','edge','fps','colors','loop','waitFrames','keyEnabled','keyColor','tolerance']) $(id).addEventListener('input', edited);
function readColorKey() {
  if (!$('keyEnabled').checked) return null;
  const rgb = parseInt($('keyColor').value.slice(1),16);
  return {r:rgb >> 16, g:(rgb >> 8) & 255, b:rgb & 255, tolerance:Math.round(num('tolerance') * 255 / 100)};
}
const keyCanvas = $('keyCanvas');
const keyCtx = keyCanvas.getContext('2d',{willReadFrequently:true});
function drawKeyFrame() {
  if (!media || video.readyState < 2) return;
  const {w,h} = frameSize();
  keyCanvas.width = w; keyCanvas.height = h;
  keyCanvas.style.setProperty('--frame-ratio',w / h);
  keyCtx.imageSmoothingQuality = 'high';
  keyCtx.drawImage(video,0,0,w,h);
  if (view === 'mask') {
    const frame = keyCtx.getImageData(0,0,w,h);
    applyColorKey(frame.data,readColorKey());
    keyCtx.putImageData(frame,0,0);
  }
}
video.addEventListener('seeked',() => { if (view === 'mask' || view === 'pick') drawKeyFrame(); });
function showKeyView(next) {
  if (!media || job || !$('keyEnabled').checked) return;
  stopClip(); view = next; render();
  if (next !== 'source') drawKeyFrame();
  if (next === 'pick') $('screen').scrollIntoView({block:'nearest'});
}
$('keyTab').onclick = () => showKeyView('mask');
$('eyedropper').onclick = () => showKeyView(view === 'pick' ? 'source' : 'pick');
document.addEventListener('keydown',e => {
  if(e.key!=='Escape')return;
  if(view==='pick')showKeyView('source');
});
keyCanvas.onclick = e => {
  if (view !== 'pick' || video.seeking || video.readyState < 2) return;
  const rect = keyCanvas.getBoundingClientRect();
  const x = Math.floor((e.clientX - rect.left) * keyCanvas.width / rect.width);
  const y = Math.floor((e.clientY - rect.top) * keyCanvas.height / rect.height);
  if (x < 0 || y < 0 || x >= keyCanvas.width || y >= keyCanvas.height) return;
  const pixel = keyCtx.getImageData(x,y,1,1).data;
  $('keyColor').value = '#' + Array.from(pixel.slice(0,3),channel => channel.toString(16).padStart(2,'0')).join('');
  edited();
};
function previewAt(time) {
  view = 'source'; stopClip(); render();
  if (media && Number.isFinite(time)) video.currentTime = Math.max(0, Math.min(time, media.duration));
}
for (const [slider, field] of [['inRange','from'],['outRange','to']]) {
  $(slider).oninput = () => {
    const gap = Math.min(.001, media.duration);
    let time = num(slider);
    if (field === 'from' && Number.isFinite(num('to'))) time = Math.max(0, Math.min(time, num('to') - gap));
    if (field === 'to' && Number.isFinite(num('from'))) time = Math.min(media.duration, Math.max(time, num('from') + gap));
    $(field).value = fmt(time); edited(); previewAt(time);
  };
}
for (const [id,field] of [['markIn','from'],['markOut','to']]) $(id).onclick = () => {
  $(field).value = fmt(Math.min(media.duration, video.currentTime)); edited();
};
$('srcTab').onclick = () => { view = 'source'; render(); };
$('gifTab').onclick = () => { if (output) { stopClip(); view = 'gif'; render(); } };
$('qualityTab').onclick = () => { if(qualityOutput){stopClip();view='quality';render();} };
$('navFirst').onclick=()=>{
  const player=currentPlayer();
  if(player){player.seek(0);return;}
  if(media&&view==='source'){stopClip();video.currentTime=0;renderNavigation();}
};
$('navLast').onclick=()=>{
  const player=currentPlayer();
  if(player){player.seek(player.frames.length-1);return;}
  if(media&&view==='source'){stopClip();video.currentTime=Math.max(0,media.duration-.001);renderNavigation();}
};
$('navToggle').onclick=async()=>{
  const player=currentPlayer();
  if(player){if(player.playing)player.pause();else player.play();return;}
  if(!media||view!=='source')return;
  if(!video.paused){stopClip();renderNavigation();return;}
  if(video.ended||video.currentTime>=media.duration-.01)video.currentTime=0;
  try{await video.play();}catch{message('playError',true);}
  renderNavigation();
};
for(const event of ['play','pause','ended'])video.addEventListener(event,renderNavigation);
$('playClip').onclick = async () => {
  if (clipPlaying) { stopClip(); return; }
  const s = limits(); if (!s) return;
  previewAt(s.start); clipPlaying = true; render();
  const check = () => {
    if (!clipPlaying) return;
    if (video.currentTime >= s.end || video.ended) { stopClip(); return; }
    clipStop = requestAnimationFrame(check);
  };
  try { await video.play(); if (clipPlaying) check(); }
  catch (err) { if (err.name !== 'AbortError') { stopClip(); message('playError',true); } }
};
video.onpause = () => { if (clipPlaying) stopClip(false); };
function unload(el) { el.pause(); el.removeAttribute('src'); el.load(); }

// Install all listeners before starting the media operation. Each exit removes them.
function mediaEvent(el, event, perform, signal, errorKey) {
  return new Promise((resolve,reject) => {
    signal.throwIfAborted();
    const cleanup = () => {
      clearTimeout(timer); el.removeEventListener(event, ok); el.removeEventListener('error', fail);
      signal.removeEventListener('abort', abort);
    };
    const ok = () => { cleanup(); resolve(); };
    const fail = () => { cleanup(); reject(Error(errorKey)); };
    const abort = () => { cleanup(); reject(signal.reason); };
    const timer = setTimeout(fail, 30000);
    el.addEventListener(event, ok); el.addEventListener('error', fail); signal.addEventListener('abort', abort, {once:true});
    try { perform(); } catch { fail(); }
  });
}
async function openFile(file) {
  if (!file || job) return;
  loadController?.abort();
  const controller = new AbortController();
  loadController = controller;
  stopClip(); clearResult(); clearQuality(); view = 'source'; unload(video);
  if (sourceUrl) URL.revokeObjectURL(sourceUrl);
  sourceUrl = ''; media = null;
  for (const id of ['from','to','inRange','outRange']) $(id).value = 0;
  message('loading'); render();
  if (!/\.(mp4|m4v)$/i.test(file.name) && !['video/mp4','video/x-m4v'].includes(file.type)) {
    message('badType',true); return;
  }
  sourceUrl = URL.createObjectURL(file);
  try {
    await mediaEvent(video,'loadeddata',() => { video.preload = 'auto'; video.src = sourceUrl; },controller.signal,'badMedia');
    if (!video.videoWidth || !video.videoHeight || !Number.isFinite(video.duration) || video.duration <= 0) throw Error('badMedia');
    const duration = Math.floor(video.duration * 1000 + 0.000001) / 1000;
    if (duration <= 0) throw Error('badMedia');
    media = {file, duration, w:video.videoWidth, h:video.videoHeight};
    for (const id of ['from','to','inRange','outRange']) $(id).max = duration;
    $('from').value = $('inRange').value = 0;
    $('to').value = $('outRange').value = Math.min(duration, 30);
    message(null); render();
  } catch (e) {
    if (controller.signal.aborted) return;
    unload(video); URL.revokeObjectURL(sourceUrl); sourceUrl = ''; message('badMedia',true); render();
  }
}
$('pick').onclick = $('replace').onclick = () => $('file').click();
$('file').onchange = () => { const f = $('file').files[0]; $('file').value = ''; openFile(f); };
const screen = $('screen');
window.addEventListener('dragover', e => { if(e.dataTransfer.types.includes('Files')) e.preventDefault(); });
window.addEventListener('drop', e => { if(e.dataTransfer.types.includes('Files')) e.preventDefault(); });
screen.ondragover = e => { e.preventDefault(); if (!job) screen.classList.add('over'); };
screen.ondragleave = e => { if (!screen.contains(e.relatedTarget)) screen.classList.remove('over'); };
screen.ondrop = e => { e.preventDefault(); screen.classList.remove('over'); openFile(e.dataTransfer.files[0]); };

function encodeFrame(worker, payload, signal) {
  return new Promise((resolve,reject) => {
    signal.throwIfAborted();
    const cleanup = () => {
      worker.removeEventListener('message', reply); worker.removeEventListener('error', fail);
      worker.removeEventListener('messageerror', fail); signal.removeEventListener('abort', abort);
    };
    const fail = () => { cleanup(); reject(Error('encodeError')); };
    const abort = () => { cleanup(); reject(signal.reason); };
    const reply = e => { if (e.data.error) return fail(); cleanup(); resolve(e.data.chunk); };
    worker.addEventListener('message',reply); worker.addEventListener('error',fail); worker.addEventListener('messageerror',fail);
    signal.addEventListener('abort',abort,{once:true});
    try { worker.postMessage(payload,[payload.rgba]); } catch { fail(); }
  });
}
$('cancel').onclick = () => job?.controller.abort();
$('convert').onclick = () => createGif(false);
$('qualityPreview').onclick = () => {
  if(job){
    if(job.previewOnly){job.controller.abort();view='source';render();}
    return;
  }
  if(view==='quality'){view='source';render();return;}
  if(qualityOutput){
    stopClip();view='quality';message(null);qualityOutput.player.play();render();
  }else createGif(true);
};
async function createGif(previewOnly) {
  const s = limits();
  const wait = loopWait(s);
  if (!s || (!previewOnly&&!wait.valid) || job) return;
  stopClip(); view = 'source'; message(null);
  const controller = new AbortController(), signal = controller.signal;
  const started=performance.now();
  const indices=previewOnly?qualityFrameIndices(s):null, count=previewOnly?indices.length:s.frames;
  job = {controller, done:0, count, previewOnly}; render();
  const reader = document.createElement('video');
  reader.muted = true; reader.playsInline = true; reader.preload = 'auto';
  let worker, workerUrl;
  try {
    workerUrl = URL.createObjectURL(new Blob([$('workerSource').textContent],{type:'text/javascript'}));
    worker = new Worker(workerUrl);
    const canvas = document.createElement('canvas');
    canvas.width = s.w; canvas.height = s.h;
    const ctx = canvas.getContext('2d',{alpha:false,willReadFrequently:true});
    ctx.imageSmoothingQuality = 'high';
    await mediaEvent(reader,'loadeddata',() => { reader.src = sourceUrl; },signal,'seekError');
    const parts = [], playbackFrames=[], colors = Number($('colors').value), repeat = previewOnly||$('loop').checked ? 0 : -1;
    const key = readColorKey();
    for (let n = 0; n < count; n++) {
      const i=previewOnly?indices[n]:n;
      signal.throwIfAborted();
      const time = frameTime(s,i);
      if (Math.abs(reader.currentTime - time) > 1e-7)
        await mediaEvent(reader,'seeked',() => { reader.currentTime = time; },signal,'seekError');
      ctx.drawImage(reader,0,0,s.w,s.h);
      const rgba = ctx.getImageData(0,0,s.w,s.h).data.buffer;
      const last = n === count - 1;
      const ticks = previewOnly?50:frameTicks(s,i) + (last ? wait.ticks : 0);
      const chunk = await encodeFrame(worker,{rgba,w:s.w,h:s.h,colors,repeat,key,delay:ticks*10,first:n===0,last},signal);
      playbackFrames.push(standaloneGifFrame(chunk,n===0,last,s.w,s.h,ticks*10));
      parts.push(chunk); job.done = n + 1; render();
    }
    signal.throwIfAborted();
    const blob = new Blob(parts,{type:'image/gif'});
    const url = URL.createObjectURL(blob);
    if(previewOnly){
      clearQuality();qualityOutput={url,times:indices.map(i=>frameTime(s,i))};
      qualityOutput.player=new GifFramePlayer($('qualityGif'),playbackFrames,true,renderNavigation,()=>message('playbackError',true));
      view='quality';qualityOutput.player.play();
    } else {
      clearResult();output={blob,url,w:s.w,h:s.h,duration:(s.ticks+wait.ticks)/100,elapsed:performance.now()-started};
      output.player=new GifFramePlayer($('gif'),playbackFrames,repeat===0,renderNavigation,()=>message('playbackError',true));
      $('download').href=url;
      $('download').download=media.file.name.replace(/\.[^.]+$/,'')+'_'+fmt(s.start)+'-'+fmt(s.end)+'s.gif';
      view='gif';output.player.play();
    }
    message(null);
  } catch (e) {
    if (signal.aborted) message(previewOnly?'previewCanceled':'canceled');
    else message(e.message === 'seekError' ? 'seekError' : (previewOnly?'previewError':'encodeError'),true);
  } finally {
    worker?.terminate();
    if (workerUrl) URL.revokeObjectURL(workerUrl);
    unload(reader); job = null; render();
  }
}
localize();

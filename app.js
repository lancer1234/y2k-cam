const TRANSLATIONS = {
    zh: {
        htmlLang: 'zh-TW',
        langBtn: 'EN',
        langAria: 'Switch to English',
        asciiPreviewAria: 'ASCII 相機預覽',
        pixelPreviewAria: '像素相機預覽',
        cameraStarting: '正在啟動相機…',
        cameraStartingPerm: '正在啟動相機…請允許相機權限',
        cameraDenied: '相機權限未開啟。請在瀏覽器設定允許相機，再試一次。',
        cameraNotFound: '找不到可用的相機。請確認裝置已連接，再試一次。',
        cameraInsecure: '請使用 HTTPS 或 localhost 開啟，才能使用相機。',
        cameraFailed: '相機無法啟動。請關閉其他使用相機的程式，再試一次。',
        retryCamera: '重新啟動相機',
        effectsLabel: '效果',
        effectsHeading: '調整效果',
        effectsDone: '完成',
        legendFrame: '畫面',
        modeAscii: 'ASCII 文字',
        modePixel: '8-bit 像素',
        legendTone: '色調與質感',
        themeGreen: '經典綠',
        themeMono: '黑白灰階',
        themeColor: '真實彩色',
        themeCcd: 'Y2K CCD',
        summaryTheme: { green: '經典綠', mono: '黑白', color: '彩色', ccd: 'CCD' },
        summaryMist: ' · 柔焦',
        blackMistOn: '黑柔焦 ON',
        blackMistOff: '黑柔焦 OFF',
        captureModesAria: '拍攝模式',
        capturePhoto: '照片',
        captureVideo: '影片',
        lastPhotoAria: '查看上一張照片',
        snapshotAria: '拍照並預覽照片',
        startRecAria: '開始錄影',
        stopRecAria: '停止錄影',
        switchCamAria: '切換前後鏡頭',
        hintDefault: '影片最長 15 秒 · 不含聲音',
        hintUnsupported: '這個瀏覽器不支援錄影，仍可儲存照片。',
        hintRecording: '錄影中 · 15 秒後自動停止',
        hintRecFailed: '無法開始錄影，請重試或改用其他瀏覽器。',
        photoModalAria: '照片預覽',
        photoResultAlt: '拍攝的 Y2K 風格照片',
        photoTip: '長按上方圖片即可「儲存至相簿」，也可以直接分享',
        share: '分享',
        close: '關閉',
        videoModalAria: '錄影預覽',
        videoTipDefault: '錄影完成後會嘗試轉成 MP4；失敗仍可儲存原始影片',
        videoTipPreparing: '正在準備 MP4 轉換…',
        videoTipConverting: '正在轉換 MP4…',
        videoTipProgress: percent => `正在轉換 MP4… ${percent}%`,
        videoTipDone: 'MP4 轉換完成，可以播放、分享或儲存',
        videoTipFailed: 'MP4 轉換失敗，仍可分享或儲存原始影片',
        videoConvertingAlert: '影片正在轉換成 MP4。',
        saveVideo: '儲存影片'
    },
    en: {
        htmlLang: 'en',
        langBtn: '日本語',
        langAria: '日本語に切替',
        asciiPreviewAria: 'ASCII camera preview',
        pixelPreviewAria: 'Pixel camera preview',
        cameraStarting: 'Starting camera…',
        cameraStartingPerm: 'Starting camera… Please allow camera access.',
        cameraDenied: 'Camera permission denied. Allow camera access in browser settings and try again.',
        cameraNotFound: 'No camera found. Check that a camera is connected and try again.',
        cameraInsecure: 'Open this page over HTTPS or localhost to use the camera.',
        cameraFailed: 'Unable to start camera. Close other apps using the camera and try again.',
        retryCamera: 'Retry Camera',
        effectsLabel: 'Effects',
        effectsHeading: 'Effects',
        effectsDone: 'Done',
        legendFrame: 'STYLE',
        modeAscii: 'ASCII',
        modePixel: '8-bit Pixel',
        legendTone: 'TONE & TEXTURE',
        themeGreen: 'Classic Green',
        themeMono: 'Monochrome',
        themeColor: 'True Color',
        themeCcd: 'Y2K CCD',
        summaryTheme: { green: 'Green', mono: 'Mono', color: 'Color', ccd: 'CCD' },
        summaryMist: ' · Mist',
        blackMistOn: 'Black Mist ON',
        blackMistOff: 'Black Mist OFF',
        captureModesAria: 'Capture mode',
        capturePhoto: 'Photo',
        captureVideo: 'Video',
        lastPhotoAria: 'View last photo',
        snapshotAria: 'Take photo and preview',
        startRecAria: 'Start recording',
        stopRecAria: 'Stop recording',
        switchCamAria: 'Switch camera',
        hintDefault: 'Video up to 15s · No audio',
        hintUnsupported: 'Recording is not supported in this browser. You can still take photos.',
        hintRecording: 'Recording · Auto-stops after 15s',
        hintRecFailed: 'Could not start recording. Try again or use another browser.',
        photoModalAria: 'Photo preview',
        photoResultAlt: 'Captured Y2K-style photo',
        photoTip: 'Long-press the image above to save to Photos, or tap Share.',
        share: 'Share',
        close: 'Close',
        videoModalAria: 'Video preview',
        videoTipDefault: 'Videos convert to MP4 after recording; if it fails, you can still save the original.',
        videoTipPreparing: 'Preparing MP4 conversion…',
        videoTipConverting: 'Converting to MP4…',
        videoTipProgress: percent => `Converting to MP4… ${percent}%`,
        videoTipDone: 'MP4 ready. You can play, share, or save it.',
        videoTipFailed: 'MP4 conversion failed. You can still share or save the original video.',
        videoConvertingAlert: 'Video is still converting to MP4.',
        saveVideo: 'Save Video'
    },
    ja: {
        htmlLang: 'ja',
        langBtn: '中文',
        langAria: '切換至中文',
        asciiPreviewAria: 'ASCII カメラプレビュー',
        pixelPreviewAria: 'ピクセルカメラプレビュー',
        cameraStarting: 'カメラを起動中…',
        cameraStartingPerm: 'カメラを起動中…カメラの権限を許可してください',
        cameraDenied: 'カメラの権限が許可されていません。ブラウザの設定で許可してから再試行してください。',
        cameraNotFound: '使用できるカメラが見つかりません。接続を確認して再試行してください。',
        cameraInsecure: 'カメラを使用するには HTTPS または localhost で開いてください。',
        cameraFailed: 'カメラを起動できませんでした。カメラを使用中の他のアプリを閉じて再試行してください。',
        retryCamera: 'カメラを再起動',
        effectsLabel: 'エフェクト',
        effectsHeading: 'エフェクト設定',
        effectsDone: '完了',
        legendFrame: 'スタイル',
        modeAscii: 'ASCII 文字',
        modePixel: '8-bit ピクセル',
        legendTone: '色調・質感',
        themeGreen: 'クラシックグリーン',
        themeMono: 'モノクロ',
        themeColor: 'フルカラー',
        themeCcd: 'Y2K CCD',
        summaryTheme: { green: 'グリーン', mono: 'モノクロ', color: 'カラー', ccd: 'CCD' },
        summaryMist: ' · ミスト',
        blackMistOn: 'ブラックミスト ON',
        blackMistOff: 'ブラックミスト OFF',
        captureModesAria: '撮影モード',
        capturePhoto: '写真',
        captureVideo: '動画',
        lastPhotoAria: '最後に撮った写真を見る',
        snapshotAria: '撮影してプレビュー',
        startRecAria: '録画を開始',
        stopRecAria: '録画を停止',
        switchCamAria: 'カメラを切り替え',
        hintDefault: '動画は最大15秒 · 音声なし',
        hintUnsupported: 'このブラウザは録画に対応していません。写真の撮影は可能です。',
        hintRecording: '録画中 · 15秒後に自動停止',
        hintRecFailed: '録画を開始できませんでした。再試行するか別のブラウザでお試しください。',
        photoModalAria: '写真プレビュー',
        photoResultAlt: '撮影した Y2K 風の写真',
        photoTip: '上の画像を長押しして「写真に保存」するか、そのまま共有できます',
        share: '共有',
        close: '閉じる',
        videoModalAria: '動画プレビュー',
        videoTipDefault: '録画後に MP4 変換を試みます。失敗しても元の動画を保存できます',
        videoTipPreparing: 'MP4 変換を準備中…',
        videoTipConverting: 'MP4 に変換中…',
        videoTipProgress: percent => `MP4 に変換中… ${percent}%`,
        videoTipDone: 'MP4 変換が完了しました。再生・共有・保存ができます',
        videoTipFailed: 'MP4 変換に失敗しました。元の動画を共有または保存できます',
        videoConvertingAlert: '動画を MP4 に変換中です。',
        saveVideo: '動画を保存'
    }
};

function normalizeLang(tag) {
    const value = (tag || '').trim().toLowerCase();
    if (value.startsWith('zh')) return 'zh';
    if (value.startsWith('ja')) return 'ja';
    if (value.startsWith('en')) return 'en';
    return null;
}

function detectLanguage() {
    let queryLang = null;
    try {
        queryLang = normalizeLang(new URLSearchParams(window.location?.search || '').get('lang'));
    } catch {}
    if (queryLang) return queryLang;

    let saved = null;
    try {
        saved = normalizeLang(window.localStorage?.getItem('portfolio-language'));
    } catch {}
    if (saved) return saved;

    const candidates = Array.isArray(navigator?.languages) && navigator.languages.length
        ? navigator.languages
        : (navigator?.language ? [navigator.language] : []);
    if (!candidates.length) return 'zh';

    for (const item of candidates) {
        const matched = normalizeLang(item);
        if (matched) return matched;
    }
    return 'en';
}

let currentLang = detectLanguage();
let activeCameraStatusKey = 'cameraStarting';
let activeCameraStatusRetry = false;
let activeCaptureHintKey = 'hintDefault';

function t(key, arg) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.zh;
    const entry = dict[key] ?? TRANSLATIONS.zh[key];
    return typeof entry === 'function' ? entry(arg) : entry;
}

function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

function setAttr(id, attr, value) {
    const el = document.getElementById(id);
    if (el) el.setAttribute(attr, value);
}

const video = document.getElementById('webcam');
const hiddenCanvas = document.getElementById('hiddenCanvas');
const hiddenCtx = hiddenCanvas.getContext('2d', { willReadFrequently: true });
const warpCanvas = document.getElementById('warpCanvas');
const warpCtx = warpCanvas.getContext('2d', { willReadFrequently: true });
const asciiCanvas = document.getElementById('asciiCanvas');
const asciiCtx = asciiCanvas.getContext('2d');
const pixelCanvas = document.getElementById('pixelCanvas');
const pixelCtx = pixelCanvas.getContext('2d');
const previewBox = document.getElementById('previewBox');
const asciiStamp = document.getElementById('asciiStamp');
const recordBtn = document.getElementById('recordBtn');
const recordIndicator = document.getElementById('recordIndicator');
const photoResult = document.getElementById('photoResult');
const videoResult = document.getElementById('videoResult');

let currentMode = 'ascii';
let captureKind = 'photo';
let colorTheme = 'green';
let facingMode = 'user';
let currentStream = null;
let captureAspect = null;
let cameraReady = false;
let cameraStarting = false;
let hasRenderedFrame = false;
let recordingBusy = false;
let recordingStream = null;
let lastFrameAt = -Infinity;
let ccdNoiseTick = 0;
let faceLoadPromise = null;
const captureHint = document.getElementById('captureHint');

function applyLanguage(lang, persist = false) {
    currentLang = TRANSLATIONS[lang] ? lang : 'en';
    if (document.documentElement) {
        document.documentElement.lang = t('htmlLang');
        if (document.documentElement.dataset) document.documentElement.dataset.lang = currentLang;
    }
    if (persist) {
        try { window.localStorage?.setItem('portfolio-language', currentLang); } catch {}
    }

    setText('langToggleBtn', t('langBtn'));
    setAttr('langToggleBtn', 'aria-label', t('langAria'));
    setAttr('asciiCanvas', 'aria-label', t('asciiPreviewAria'));
    setAttr('pixelCanvas', 'aria-label', t('pixelPreviewAria'));
    setText('retryCameraBtn', t('retryCamera'));
    setText('effectsLabel', t('effectsLabel'));
    setText('effectsHeadingLabel', t('effectsHeading'));
    setText('effectsDoneBtn', t('effectsDone'));
    setText('legendFrame', t('legendFrame'));
    setText('btnAscii', t('modeAscii'));
    setText('btnPixel', t('modePixel'));
    setText('legendTone', t('legendTone'));
    setText('btnGreen', t('themeGreen'));
    setText('btnMono', t('themeMono'));
    setText('btnColor', t('themeColor'));
    setText('btnCcd', t('themeCcd'));
    setText('btnBlackMist', window.isBlackMistEnabled?.() ? t('blackMistOn') : t('blackMistOff'));
    setAttr('captureModes', 'aria-label', t('captureModesAria'));
    setText('capturePhotoBtn', t('capturePhoto'));
    setText('captureVideoBtn', t('captureVideo'));
    setAttr('lastPhotoBtn', 'aria-label', t('lastPhotoAria'));
    setAttr('snapshotBtn', 'aria-label', t('snapshotAria'));
    setAttr('recordBtn', 'aria-label', recordingBusy ? t('stopRecAria') : t('startRecAria'));
    setAttr('switchCameraBtn', 'aria-label', t('switchCamAria'));
    setAttr('photoModal', 'aria-label', t('photoModalAria'));
    setAttr('photoResult', 'alt', t('photoResultAlt'));
    setText('photoTip', t('photoTip'));
    setText('sharePhotoBtn', t('share'));
    setText('closePhotoBtn', t('close'));
    setAttr('videoModal', 'aria-label', t('videoModalAria'));
    setText('shareVideoBtn', t('share'));
    setText('downloadVideoBtn', t('saveVideo'));
    setText('closeVideoBtn', t('close'));

    if (activeCameraStatusKey) {
        setCameraStatus(t(activeCameraStatusKey), activeCameraStatusRetry, activeCameraStatusKey);
    }
    if (activeCaptureHintKey) {
        captureHint.textContent = t(activeCaptureHintKey);
    }
    updateEffectsSummary();
    window.updateConverterLanguage?.();
}

function cycleLanguage() {
    const next = currentLang === 'zh' ? 'en' : (currentLang === 'en' ? 'ja' : 'zh');
    applyLanguage(next, true);
}

function updateEffectsSummary() {
    const modeLabel = currentMode === 'ascii' ? 'ASCII' : '8-bit';
    const themeLabel = t('summaryTheme')[colorTheme];
    document.getElementById('effectsSummary').textContent = `${modeLabel} · ${themeLabel}${window.isBlackMistEnabled?.() ? t('summaryMist') : ''}`;
}

function closeEffectsMenu() {
    const menu = document.getElementById('effectsMenu');
    menu.open = false;
}

function setCaptureKind(kind) {
    if (recordingBusy || !['photo', 'video'].includes(kind)) return;
    captureKind = kind;
    closeEffectsMenu();
    document.getElementById('snapshotBtn').hidden = kind !== 'photo';
    recordBtn.hidden = kind !== 'video';
    for (const [id, value] of [['capturePhotoBtn', 'photo'], ['captureVideoBtn', 'video']]) {
        document.getElementById(id).classList.toggle('active', value === kind);
        document.getElementById(id).setAttribute('aria-pressed', String(value === kind));
    }
}

function showLastPhoto() {
    if (!currentPhotoBlob) return;
    closeEffectsMenu();
    openPreviewDialog('photoModal');
}

function updateCaptureControls() {
    const locked = cameraStarting || recordingBusy;
    for (const id of ['btnAscii', 'btnPixel', 'switchCameraBtn', 'capturePhotoBtn', 'captureVideoBtn']) {
        document.getElementById(id).disabled = locked;
    }
    document.getElementById('snapshotBtn').disabled = !cameraReady || !hasRenderedFrame;
    recordBtn.disabled = (!cameraReady || !hasRenderedFrame) && !recordingBusy;
    document.getElementById('lastPhotoBtn').disabled = recordingBusy || !currentPhotoBlob;
}

function setCameraStatus(message, retry = false, statusKey = '') {
    activeCameraStatusKey = message ? statusKey : '';
    activeCameraStatusRetry = retry;
    document.getElementById('cameraStatus').hidden = !message;
    document.getElementById('cameraMessage').textContent = message;
    document.getElementById('retryCameraBtn').hidden = !retry;
}

function setCaptureHint(key) {
    activeCaptureHintKey = key;
    captureHint.textContent = t(key);
}

function openPreviewDialog(id) {
    const dialog = document.getElementById(id);
    dialog.showModal();
    dialog.classList.add('show');
}

function closePreviewDialog(id) {
    const dialog = document.getElementById(id);
    dialog.classList.remove('show');
    dialog.close();
}


let switchCount = 0;
let isAlternateMode = false;
let faceLandmarker = null;
let isDetecting = false;
let lastFaceDetectionAt = 0;
const FACE_DETECTION_INTERVAL = 66;

let faceParams = {
    mx: 0.5, my: 0.65,
    leftX: 0.38, leftY: 0.62,
    rightX: 0.62, rightY: 0.62,
    leftEyeX: 0.4, leftEyeY: 0.42,
    rightEyeX: 0.6, rightEyeY: 0.42,
    openFactor: 1.0
};

let rafId = 0;
let frameCols = 0;
let frameRows = 0;
let lastVideoWidth = 0;
let lastVideoHeight = 0;
let pixelImageData = null;
let lastRenderedCanvas = asciiCanvas;
let currentPhotoBlob = null;
let currentVideoBlob = null;
let currentVideoUrl = '';
let mediaRecorder = null;
let recordedChunks = [];
let recordingStopTimer = 0;

const asciiChars = ' .`^\",:;Il!i~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$';
const gbPalette = [[15, 56, 15], [48, 98, 48], [139, 172, 15], [155, 188, 15]];
const monoPalette = [[10, 10, 10], [80, 80, 80], [160, 160, 160], [240, 240, 240]];

async function initFaceLandmarker() {
    try {
        const vision = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm');
        const filesetResolver = await vision.FilesetResolver.forVisionTasks(
            'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
        );
        faceLandmarker = await vision.FaceLandmarker.createFromOptions(filesetResolver, {
            baseOptions: {
                modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
                delegate: 'GPU'
            },
            runningMode: 'VIDEO',
            numFaces: 1
        });
    } catch (error) {
        console.warn('Face Landmarker initialization failed; alternate mode will use the last/default face position.', error);
    }
}

function stopAnimationLoop() {
    if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
    }
}

function startAnimationLoop() {
    stopAnimationLoop();
    rafId = requestAnimationFrame(processFrame);
}

async function initCamera() {
    if (cameraStarting || recordingBusy) return;
    captureAspect = window.matchMedia('(orientation: portrait)').matches ? 9 / 16 : null;
    cameraStarting = true;
    cameraReady = false;
    hasRenderedFrame = false;
    updateCaptureControls();
    setCameraStatus(t('cameraStartingPerm'), false, 'cameraStartingPerm');
    stopAnimationLoop();

    if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
        currentStream = null;
    }

    setMode(currentMode);
    setColorTheme(colorTheme);

    try {
        if (!navigator.mediaDevices?.getUserMedia) {
            throw new Error('CameraUnavailable');
        }
        currentStream = await navigator.mediaDevices.getUserMedia({
            video: {
                resizeMode: 'none',
                facingMode
            },
            audio: false
        });
        video.srcObject = currentStream;
        await video.play();
        if (captureAspect && video.videoWidth < video.videoHeight) {
            captureAspect = video.videoWidth / video.videoHeight;
        }
        configureFrameBuffers(true);
        cameraReady = true;
        setCameraStatus('');
        startAnimationLoop();
    } catch (error) {
        console.error('Camera access failed:', error);
        currentStream?.getTracks().forEach(track => track.stop());
        currentStream = null;
        const statusKey = error.name === 'NotAllowedError'
            ? 'cameraDenied'
            : error.name === 'NotFoundError'
                ? 'cameraNotFound'
                : !window.isSecureContext
                    ? 'cameraInsecure'
                    : 'cameraFailed';
        setCameraStatus(t(statusKey), true, statusKey);
    } finally {
        cameraStarting = false;
        updateCaptureControls();
    }
}

// Every third switch opens the hidden mode.
function switchCamera() {
    if (cameraStarting || recordingBusy) return;
    closeEffectsMenu();
    switchCount++;

    if (switchCount % 3 === 0) {
        isAlternateMode = true;
        faceLoadPromise ||= initFaceLandmarker();
        document.getElementById('mainTitle').classList.add('alternate-mode');
        asciiStamp.classList.add('glitch');
    } else {
        isAlternateMode = false;
        document.getElementById('mainTitle').classList.remove('alternate-mode');
        asciiStamp.classList.remove('glitch');
        facingMode = (facingMode === 'user') ? 'environment' : 'user';
        initCamera();
    }
}

function setMode(mode) {
    if (recordingBusy || !['ascii', 'pixel'].includes(mode)) return;
    currentMode = mode;
    updateEffectsSummary();
    hasRenderedFrame = false;
    updateCaptureControls();
    document.getElementById('btnAscii').classList.toggle('active', mode === 'ascii');
    document.getElementById('btnPixel').classList.toggle('active', mode === 'pixel');
    asciiCanvas.style.display = mode === 'ascii' ? 'block' : 'none';
    pixelCanvas.style.display = mode === 'pixel' ? 'block' : 'none';
    for (const [id, selected] of [['btnAscii', mode === 'ascii'], ['btnPixel', mode === 'pixel']]) {
        document.getElementById(id).setAttribute('aria-pressed', String(selected));
    }
    configureFrameBuffers(true);
}

function setColorTheme(theme) {
    if (!['green', 'mono', 'color', 'ccd'].includes(theme)) return;
    colorTheme = theme;
    updateEffectsSummary();
    document.getElementById('btnGreen').classList.toggle('active', theme === 'green');
    document.getElementById('btnMono').classList.toggle('active', theme === 'mono');
    document.getElementById('btnColor').classList.toggle('active', theme === 'color');
    document.getElementById('btnCcd').classList.toggle('active', theme === 'ccd');
    for (const [id, value] of [['btnGreen', 'green'], ['btnMono', 'mono'], ['btnColor', 'color'], ['btnCcd', 'ccd']]) {
        document.getElementById(id).setAttribute('aria-pressed', String(value === theme));
    }
}

function getFrameSize() {
    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;
    const videoAspect = captureAspect ? 1 / captureAspect : height / width;

    if (currentMode === 'ascii') {
        const cols = 85;
        const fontAspect = 3.6 / 6;
        return { cols, rows: Math.max(1, Math.floor((cols * videoAspect) / fontAspect)) };
    }

    const cols = 140;
    return { cols, rows: Math.max(1, Math.floor(cols * videoAspect)) };
}

function configureFrameBuffers(force = false) {
    if (!video.videoWidth || !video.videoHeight) return;

    const { cols, rows } = getFrameSize();
    const videoChanged = lastVideoWidth !== video.videoWidth || lastVideoHeight !== video.videoHeight;
    if (!force && !videoChanged && cols === frameCols && rows === frameRows) return;

    frameCols = cols;
    frameRows = rows;
    lastVideoWidth = video.videoWidth;
    lastVideoHeight = video.videoHeight;

    if (hiddenCanvas.width !== cols) hiddenCanvas.width = cols;
    if (hiddenCanvas.height !== rows) hiddenCanvas.height = rows;
    if (warpCanvas.width !== cols) warpCanvas.width = cols;
    if (warpCanvas.height !== rows) warpCanvas.height = rows;

    const pixelScale = 4;
    if (pixelCanvas.width !== cols * pixelScale) pixelCanvas.width = cols * pixelScale;
    if (pixelCanvas.height !== rows * pixelScale) pixelCanvas.height = rows * pixelScale;
    pixelCtx.imageSmoothingEnabled = false;

    const charWidth = 6;
    const lineHeight = 3.6;
    const pad = 10;
    if (asciiCanvas.width !== Math.ceil(cols * charWidth + pad * 2)) asciiCanvas.width = Math.ceil(cols * charWidth + pad * 2);
    if (asciiCanvas.height !== Math.ceil(rows * lineHeight + pad * 2)) asciiCanvas.height = Math.ceil(rows * lineHeight + pad * 2);

    pixelImageData = pixelCtx.createImageData(cols, rows);
    const canvas = currentMode === 'ascii' ? asciiCanvas : pixelCanvas;
    previewBox.style.setProperty('--preview-aspect', String(canvas.width / canvas.height));
}

function getFramePlacement() {
    const sourceAspect = video.videoWidth / video.videoHeight;
    const targetAspect = captureAspect || sourceAspect;
    const width = Math.min(1, sourceAspect / targetAspect);
    const height = Math.min(1, targetAspect / sourceAspect);
    return { x: (1 - width) / 2, y: (1 - height) / 2, width, height };
}

function drawVideoFrame(cols, rows) {
    hiddenCtx.setTransform(1, 0, 0, 1, 0, 0);
    hiddenCtx.fillStyle = '#000';
    hiddenCtx.fillRect(0, 0, cols, rows);
    hiddenCtx.save();
    if (facingMode === 'user') {
        hiddenCtx.translate(cols, 0);
        hiddenCtx.scale(-1, 1);
    }
    const placement = getFramePlacement();
    hiddenCtx.drawImage(video,
        placement.x * cols, placement.y * rows,
        placement.width * cols, placement.height * rows);
    hiddenCtx.restore();
}

function runFaceDetection(timestamp) {
    if (!faceLandmarker || video.paused || video.ended || isDetecting) return;
    if (timestamp - lastFaceDetectionAt < FACE_DETECTION_INTERVAL) return;

    isDetecting = true;
    lastFaceDetectionAt = timestamp;

    try {
        const results = faceLandmarker.detectForVideo(video, timestamp);
        if (results.faceLandmarks && results.faceLandmarks.length > 0) {
            const lm = results.faceLandmarks[0];
            const placement = getFramePlacement();
            const getX = p => {
                const x = placement.x + p.x * placement.width;
                return facingMode === 'user' ? 1 - x : x;
            };
            const getY = p => placement.y + p.y * placement.height;

            const mouthX = (getX(lm[13]) + getX(lm[14])) / 2;
            const mouthY = (getY(lm[13]) + getY(lm[14])) / 2;
            const lx = getX(lm[78]);
            const ly = getY(lm[78]);
            const rx = getX(lm[308]);
            const ry = getY(lm[308]);
            const ley = (getY(lm[159]) + getY(lm[145])) / 2;
            const lex = getX(lm[33]);
            const rey = (getY(lm[386]) + getY(lm[374])) / 2;
            const rex = getX(lm[362]);
            const gap = Math.hypot(lm[14].x - lm[13].x, lm[14].y - lm[13].y);

            faceParams.mx = faceParams.mx * 0.8 + mouthX * 0.2;
            faceParams.my = faceParams.my * 0.8 + mouthY * 0.2;
            faceParams.leftX = faceParams.leftX * 0.8 + lx * 0.2;
            faceParams.leftY = faceParams.leftY * 0.8 + ly * 0.2;
            faceParams.rightX = faceParams.rightX * 0.8 + rx * 0.2;
            faceParams.rightY = faceParams.rightY * 0.8 + ry * 0.2;
            faceParams.leftEyeX = faceParams.leftEyeX * 0.8 + lex * 0.2;
            faceParams.leftEyeY = faceParams.leftEyeY * 0.8 + ley * 0.2;
            faceParams.rightEyeX = faceParams.rightEyeX * 0.8 + rex * 0.2;
            faceParams.rightEyeY = faceParams.rightEyeY * 0.8 + rey * 0.2;
            faceParams.openFactor = faceParams.openFactor * 0.8 + Math.max(1.0, gap * 25.0) * 0.2;
        }
    } catch (error) {
        console.warn('Face detection failed for this frame:', error);
    } finally {
        isDetecting = false;
    }
}

function applyCheshireSmileWarp(cols, rows) {
    warpCtx.setTransform(1, 0, 0, 1, 0, 0);
    warpCtx.clearRect(0, 0, cols, rows);
    warpCtx.drawImage(hiddenCanvas, 0, 0);

    const srcData = hiddenCtx.getImageData(0, 0, cols, rows);
    const srcPixels = srcData.data;

    const mx = faceParams.mx * cols;
    const my = faceParams.my * rows;
    const lx = faceParams.leftX * cols;
    const ly = faceParams.leftY * rows;
    const rx = faceParams.rightX * cols;
    const ry = faceParams.rightY * rows;
    const lex = faceParams.leftEyeX * cols;
    const ley = faceParams.leftEyeY * rows;
    const rex = faceParams.rightEyeX * cols;
    const rey = faceParams.rightEyeY * rows;

    const mouthWidth = Math.hypot(rx - lx, ry - ly) || cols * 0.3;
    const mouthRadius = mouthWidth * 1.1;
    const eyeRadius = mouthWidth * 0.45;

    const minX = Math.max(0, Math.floor(Math.min(mx - mouthRadius, lex - eyeRadius, rex - eyeRadius)));
    const maxX = Math.min(cols - 1, Math.ceil(Math.max(mx + mouthRadius, lex + eyeRadius, rex + eyeRadius)));
    const minY = Math.max(0, Math.floor(Math.min(my - mouthRadius, ley - eyeRadius, rey - eyeRadius)));
    const maxY = Math.min(rows - 1, Math.ceil(Math.max(my + mouthRadius, ley + eyeRadius, rey + eyeRadius)));
    if (maxX < minX || maxY < minY) return;
    const roiWidth = Math.max(1, maxX - minX + 1);
    const roiHeight = Math.max(1, maxY - minY + 1);
    const roi = warpCtx.getImageData(minX, minY, roiWidth, roiHeight);
    const dstPixels = roi.data;

    const mouthRadiusSq = mouthRadius * mouthRadius;
    const eyeRadiusSq = eyeRadius * eyeRadius;

    for (let y = minY; y <= maxY; y++) {
        for (let x = minX; x <= maxX; x++) {
            let srcX = x;
            let srcY = y;

            const dMouthX = x - mx;
            const dMouthY = y - my;
            const mouthDistSq = dMouthX * dMouthX + dMouthY * dMouthY;

            if (mouthDistSq < mouthRadiusSq) {
                const distMouth = Math.sqrt(mouthDistSq);
                const ratio = distMouth / (mouthRadius * 0.55);
                const w = Math.exp(-(ratio * ratio));
                const normX = Math.max(-1, Math.min(1, dMouthX / (mouthWidth * 0.5)));
                const curveShiftY = (1.2 - 2.8 * normX * normX) * (mouthWidth * 0.28);
                srcY -= curveShiftY * w;

                if (Math.abs(normX) > 0.4) {
                    srcX -= Math.sign(dMouthX) * (mouthWidth * 0.15) * w;
                }
            }

            const leftDx = x - lex;
            const leftDy = y - ley;
            const leftEyeDistSq = leftDx * leftDx + leftDy * leftDy;
            if (leftEyeDistSq < eyeRadiusSq) {
                const dist = Math.sqrt(leftEyeDistSq);
                const wEye = 0.5 * (1 + Math.cos(Math.PI * dist / eyeRadius));
                srcX -= leftDx * 0.35 * wEye;
                srcY -= leftDy * 0.35 * wEye;
            }

            const rightDx = x - rex;
            const rightDy = y - rey;
            const rightEyeDistSq = rightDx * rightDx + rightDy * rightDy;
            if (rightEyeDistSq < eyeRadiusSq) {
                const dist = Math.sqrt(rightEyeDistSq);
                const wEye = 0.5 * (1 + Math.cos(Math.PI * dist / eyeRadius));
                srcX -= rightDx * 0.35 * wEye;
                srcY -= rightDy * 0.35 * wEye;
            }

            const sampleX = Math.max(0, Math.min(cols - 1, Math.round(srcX)));
            const sampleY = Math.max(0, Math.min(rows - 1, Math.round(srcY)));
            const srcIdx = (sampleY * cols + sampleX) * 4;
            const dstIdx = ((y - minY) * roiWidth + (x - minX)) * 4;
            dstPixels[dstIdx] = srcPixels[srcIdx];
            dstPixels[dstIdx + 1] = srcPixels[srcIdx + 1];
            dstPixels[dstIdx + 2] = srcPixels[srcIdx + 2];
            dstPixels[dstIdx + 3] = 255;
        }
    }

    warpCtx.putImageData(roi, minX, minY);
}

function getThemeColor(r, g, b, x, y) {
    const brightness = 0.299 * r + 0.587 * g + 0.114 * b;

    if (colorTheme === 'green') {
        const index = Math.min(3, Math.floor((brightness / 255) * 4));
        return gbPalette[index];
    }

    if (colorTheme === 'mono') {
        const index = Math.min(3, Math.floor((brightness / 255) * 4));
        return monoPalette[index];
    }

    if (colorTheme === 'ccd') {
        const contrast = 1.08;
        const liftedR = (r - 128) * contrast + 128;
        const liftedG = (g - 128) * contrast + 128;
        const liftedB = (b - 128) * contrast + 128;
        const noise = (((x * 17 + y * 31 + ccdNoiseTick * 13) % 17) - 8) * 0.9;
        const highlight = Math.max(0, (brightness - 185) / 70);
        return [
            clamp255(liftedR + 9 * highlight + noise),
            clamp255(liftedG + 3 * highlight - noise * 0.15),
            clamp255(liftedB - 8 * highlight - noise * 0.7)
        ];
    }

    return [r, g, b];
}

function clamp255(value) {
    return Math.max(0, Math.min(255, Math.round(value)));
}

function renderAscii(pixels, cols, rows) {
    const charWidth = 6;
    const lineHeight = 3.6;
    const pad = 10;
    asciiCtx.setTransform(1, 0, 0, 1, 0, 0);
    asciiCtx.fillStyle = '#000';
    asciiCtx.fillRect(0, 0, asciiCanvas.width, asciiCanvas.height);
    asciiCtx.font = 'bold 7px "Courier New", monospace';
    asciiCtx.textBaseline = 'top';

    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            const idx = (y * cols + x) * 4;
            const r = pixels[idx];
            const g = pixels[idx + 1];
            const b = pixels[idx + 2];
            const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
            const charIdx = Math.floor((brightness / 255) * (asciiChars.length - 1));
            const ch = asciiChars[charIdx];
            const [tr, tg, tb] = getThemeColor(r, g, b, x, y);
            asciiCtx.fillStyle = `rgb(${tr},${tg},${tb})`;
            asciiCtx.fillText(ch, pad + x * charWidth, pad + y * lineHeight);
        }
    }

    if (colorTheme === 'ccd') addCcdOverlay(asciiCtx, asciiCanvas.width, asciiCanvas.height);
    lastRenderedCanvas = asciiCanvas;
}

function renderPixelArt(pixels, cols, rows) {
    if (!pixelImageData || pixelImageData.width !== cols || pixelImageData.height !== rows) {
        pixelImageData = pixelCtx.createImageData(cols, rows);
    }

    const out = pixelImageData.data;
    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            const idx = (y * cols + x) * 4;
            const r = pixels[idx];
            const g = pixels[idx + 1];
            const b = pixels[idx + 2];
            let tr, tg, tb;

            if (colorTheme === 'color') {
                tr = Math.floor(r / 64) * 85;
                tg = Math.floor(g / 64) * 85;
                tb = Math.floor(b / 64) * 85;
            } else if (colorTheme === 'ccd') {
                [tr, tg, tb] = getThemeColor(r, g, b, x, y);
                tr = Math.round(tr / 32) * 32;
                tg = Math.round(tg / 32) * 32;
                tb = Math.round(tb / 32) * 32;
            } else {
                [tr, tg, tb] = getThemeColor(r, g, b, x, y);
            }

            out[idx] = clamp255(tr);
            out[idx + 1] = clamp255(tg);
            out[idx + 2] = clamp255(tb);
            out[idx + 3] = 255;
        }
    }

    const lowResCanvas = getLowResPixelCanvas(cols, rows);
    const lowResCtx = lowResCanvas.getContext('2d');
    lowResCtx.putImageData(pixelImageData, 0, 0);

    pixelCtx.setTransform(1, 0, 0, 1, 0, 0);
    pixelCtx.imageSmoothingEnabled = false;
    pixelCtx.clearRect(0, 0, pixelCanvas.width, pixelCanvas.height);
    pixelCtx.drawImage(lowResCanvas, 0, 0, pixelCanvas.width, pixelCanvas.height);

    if (colorTheme === 'ccd') addCcdOverlay(pixelCtx, pixelCanvas.width, pixelCanvas.height);
    lastRenderedCanvas = pixelCanvas;
}

let lowResPixelCanvas = null;
function getLowResPixelCanvas(cols, rows) {
    if (!lowResPixelCanvas) lowResPixelCanvas = document.createElement('canvas');
    if (lowResPixelCanvas.width !== cols) lowResPixelCanvas.width = cols;
    if (lowResPixelCanvas.height !== rows) lowResPixelCanvas.height = rows;
    return lowResPixelCanvas;
}

function addCcdOverlay(ctx, width, height) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const gradient = ctx.createRadialGradient(width * 0.5, height * 0.45, 0, width * 0.5, height * 0.45, Math.max(width, height) * 0.62);
    gradient.addColorStop(0, 'rgba(255,235,205,0.08)');
    gradient.addColorStop(0.6, 'rgba(255,180,120,0.02)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();

    ctx.save();
    const vignette = ctx.createRadialGradient(width / 2, height / 2, Math.min(width, height) * 0.25, width / 2, height / 2, Math.max(width, height) * 0.72);
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(1, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
}

function getY2KTimeString() {
    if (isAlternateMode) {
        const glitchArr = ["'99 12 31  23:59", "'66 06 06  06:66", "'?? ?? ??  ??:??", "'99 99 99  99:99"];
        if (Math.random() < 0.3) return glitchArr[Math.floor(Math.random() * glitchArr.length)];
        return `'${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 90 + 10)}  ${Math.floor(Math.random() * 90 + 10)}:${Math.floor(Math.random() * 90 + 10)}`;
    }

    const now = new Date();
    const year = String(now.getFullYear()).slice(-2);
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    return `'${year} ${month} ${day}  ${hours}:${mins}`;
}

function drawY2KStampOnCanvas(ctx, width, height) {
    ctx.save();
    ctx.font = 'bold 16px "Courier New", monospace';
    ctx.fillStyle = isAlternateMode ? '#ff0033' : '#ff8c00';
    ctx.textAlign = 'right';
    ctx.shadowColor = 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = 4;
    ctx.fillText(getY2KTimeString(), width - 15, height - 12);
    ctx.restore();
}

function processFrame(timestamp) {
    if (timestamp - lastFrameAt < 1000 / 30) {
        rafId = requestAnimationFrame(processFrame);
        return;
    }
    lastFrameAt = timestamp;
    ccdNoiseTick = Math.floor(timestamp / 90);
    if (video.paused || video.ended) {
        rafId = requestAnimationFrame(processFrame);
        return;
    }

    configureFrameBuffers();
    const cols = frameCols;
    const rows = frameRows;
    if (!cols || !rows) {
        rafId = requestAnimationFrame(processFrame);
        return;
    }

    drawVideoFrame(cols, rows);

    if (isAlternateMode) {
        runFaceDetection(timestamp);
        applyCheshireSmileWarp(cols, rows);
    }

    const targetCtx = isAlternateMode ? warpCtx : hiddenCtx;
    const imgData = targetCtx.getImageData(0, 0, cols, rows);

    if (currentMode === 'ascii') {
        renderAscii(imgData.data, cols, rows);
        window.applyQuarterBlackMist?.(asciiCanvas);
        drawY2KStampOnCanvas(asciiCtx, asciiCanvas.width, asciiCanvas.height);
        asciiStamp.textContent = '';
    } else {
        renderPixelArt(imgData.data, cols, rows);
        window.applyQuarterBlackMist?.(pixelCanvas);
        drawY2KStampOnCanvas(pixelCtx, pixelCanvas.width, pixelCanvas.height);
        asciiStamp.textContent = '';
    }

    if (!hasRenderedFrame) {
        hasRenderedFrame = true;
        updateCaptureControls();
    }
    rafId = requestAnimationFrame(processFrame);
}

function flashPreview() {
    previewBox.classList.add('flash');
    window.setTimeout(() => previewBox.classList.remove('flash'), 200);
}

function canvasToBlob(canvas, type = 'image/png', quality) {
    return new Promise(resolve => canvas.toBlob(resolve, type, quality));
}

async function takeSnapshot() {
    if (!cameraReady || !hasRenderedFrame) return;
    closeEffectsMenu();
    flashPreview();

    const source = currentMode === 'ascii' ? asciiCanvas : pixelCanvas;
    const saveCanvas = document.createElement('canvas');
    saveCanvas.width = source.width;
    saveCanvas.height = source.height;
    const saveCtx = saveCanvas.getContext('2d');
    saveCtx.drawImage(source, 0, 0);

    currentPhotoBlob = await canvasToBlob(saveCanvas, 'image/png');
    if (!currentPhotoBlob) return;

    const dataUrl = URL.createObjectURL(currentPhotoBlob);
    const oldUrl = photoResult.dataset.objectUrl;
    if (oldUrl) URL.revokeObjectURL(oldUrl);
    photoResult.dataset.objectUrl = dataUrl;
    photoResult.src = dataUrl;
    document.getElementById('lastPhotoThumb').src = dataUrl;
    document.getElementById('lastPhotoThumb').hidden = false;
    document.getElementById('lastPhotoBtn').disabled = false;
    openPreviewDialog('photoModal');
}

async function shareCurrentPhoto() {
    if (!currentPhotoBlob) return;
    const file = new File([currentPhotoBlob], `y2k-cam-${Date.now()}.png`, { type: 'image/png' });

    try {
        if (navigator.canShare?.({ files: [file] }) && navigator.share) {
            await navigator.share({ files: [file], title: 'Y2K CAM' });
            return;
        }
    } catch (error) {
        if (error.name === 'AbortError') return;
        console.warn('Photo sharing failed:', error);
    }

    const link = document.createElement('a');
    link.href = URL.createObjectURL(currentPhotoBlob);
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function getRecorderMimeType() {
    const candidates = [
        'video/mp4',
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm'
    ];
    return candidates.find(type => window.MediaRecorder?.isTypeSupported?.(type)) || '';
}

async function toggleRecording() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
        stopRecording();
        return;
    }
    await startRecording();
}

async function startRecording() {
    if (!cameraReady || !hasRenderedFrame || recordingBusy) return;
    closeEffectsMenu();
    if (!lastRenderedCanvas.captureStream || typeof MediaRecorder === 'undefined') {
        setCaptureHint('hintUnsupported');
        return;
    }

    const canvas = currentMode === 'ascii' ? asciiCanvas : pixelCanvas;
    try {
        const stream = canvas.captureStream(30);
        recordingStream = stream;
        const mimeType = getRecorderMimeType();
        recordedChunks = [];
        mediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
        mediaRecorder.ondataavailable = event => {
            if (event.data && event.data.size > 0) recordedChunks.push(event.data);
        };
        mediaRecorder.onstop = finishRecording;
        mediaRecorder.start(250);
        recordingBusy = true;
        updateCaptureControls();
        recordBtn.setAttribute('aria-pressed', 'true');
        setCaptureHint('hintRecording');
        recordBtn.classList.add('recording');
        recordBtn.setAttribute('aria-label', t('stopRecAria'));
        recordIndicator.classList.add('show');

        recordingStopTimer = window.setTimeout(() => {
            if (mediaRecorder?.state === 'recording') stopRecording();
        }, 15000);
    } catch (error) {
        console.error('Recording failed:', error);
        recordingStream?.getTracks().forEach(track => track.stop());
        recordingStream = null;
        setCaptureHint('hintRecFailed');
    }
}

function stopRecording() {
    if (recordingStopTimer) {
        clearTimeout(recordingStopTimer);
        recordingStopTimer = 0;
    }
    if (mediaRecorder?.state === 'recording') mediaRecorder.stop();
    recordBtn.setAttribute('aria-pressed', 'false');
    recordBtn.classList.remove('recording');
    recordBtn.setAttribute('aria-label', t('startRecAria'));
    recordIndicator.classList.remove('show');
}

function finishRecording() {
    const type = mediaRecorder?.mimeType || 'video/webm';
    currentVideoBlob = new Blob(recordedChunks, { type });
    recordedChunks = [];
    recordingStream?.getTracks().forEach(track => track.stop());
    recordingStream = null;
    recordingBusy = false;
    mediaRecorder = null;
    updateCaptureControls();
    setCaptureHint('hintDefault');

    if (currentVideoUrl) URL.revokeObjectURL(currentVideoUrl);
    currentVideoUrl = URL.createObjectURL(currentVideoBlob);
    videoResult.src = currentVideoUrl;
    const download = document.getElementById('downloadVideoBtn');
    download.href = currentVideoUrl;
    download.download = type.includes('mp4') ? 'y2k-cam.mp4' : 'y2k-cam.webm';
    openPreviewDialog('videoModal');
}

async function shareCurrentVideo() {
    if (!currentVideoBlob) return;
    const extension = currentVideoBlob.type.includes('mp4') ? 'mp4' : 'webm';
    const file = new File([currentVideoBlob], `y2k-cam-${Date.now()}.${extension}`, { type: currentVideoBlob.type });

    try {
        if (navigator.canShare?.({ files: [file] }) && navigator.share) {
            await navigator.share({ files: [file], title: 'Y2K CAM' });
            return;
        }
    } catch (error) {
        if (error.name === 'AbortError') return;
        console.warn('Video sharing failed:', error);
    }

    document.getElementById('downloadVideoBtn').click();
}

function closeModal() {
    closePreviewDialog('photoModal');
}

function closeVideoModal() {
    closePreviewDialog('videoModal');
    videoResult.pause();
}

function handleVisibilityChange() {
    if (document.hidden) {
        stopAnimationLoop();
        if (mediaRecorder?.state === 'recording') stopRecording();
    } else if (currentStream && !rafId) {
        startAnimationLoop();
    }
}

window.y2kI18n = { t, getLang: () => currentLang, setLanguage: applyLanguage };
window.cycleLanguage = cycleLanguage;
window.setCaptureKind = setCaptureKind;
window.showLastPhoto = showLastPhoto;
window.closeEffectsMenu = closeEffectsMenu;
window.updateEffectsSummary = updateEffectsSummary;
window.initCamera = initCamera;
window.setMode = setMode;
window.setColorTheme = setColorTheme;
window.switchCamera = switchCamera;
window.takeSnapshot = takeSnapshot;
window.shareCurrentPhoto = shareCurrentPhoto;
window.closeModal = closeModal;
window.toggleRecording = toggleRecording;
window.shareCurrentVideo = shareCurrentVideo;
window.closeVideoModal = closeVideoModal;

window.addEventListener('languagechange', () => {
    let saved = null;
    try { saved = window.localStorage?.getItem('portfolio-language'); } catch {}
    if (!saved) applyLanguage(detectLanguage(), false);
});

applyLanguage(currentLang, false);

document.addEventListener('visibilitychange', handleVisibilityChange);
document.addEventListener('pointerdown', event => {
    const menu = document.getElementById('effectsMenu');
    if (menu.open && !menu.contains(event.target)) closeEffectsMenu();
});
document.addEventListener('keydown', event => {
    const menu = document.getElementById('effectsMenu');
    if (event.key === 'Escape' && menu.open) {
        closeEffectsMenu();
        menu.querySelector('summary').focus();
    }
});
window.addEventListener('pagehide', () => {
    stopAnimationLoop();
    if (mediaRecorder?.state === 'recording') stopRecording();
    currentStream?.getTracks().forEach(track => track.stop());
});

for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('close', () => {
        dialog.classList.remove('show');
        if (dialog.id === 'videoModal') videoResult.pause();
    });
}
window.addEventListener('pageshow', event => {
    if (event.persisted) initCamera();
});
initCamera();

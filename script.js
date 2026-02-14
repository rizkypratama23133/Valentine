/* ===============================================
   VALENTINE WEBSITE - JAVASCRIPT
   Animations & Interactive Features
   =============================================== */

// ======== FLOATING HEARTS ANIMATION ========
function createFloatingHeart() {
    const heartsContainer = document.querySelector('.floating-hearts-container');
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    
    const hearts = ['❤️', '💕', '💖', '💗', '💝'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    
    const randomLeft = Math.random() * 100;
    const randomDuration = Math.random() * 8 + 12; // 12-20 seconds
    const randomDelay = Math.random() * 5;
    
    heart.style.left = randomLeft + '%';
    heart.style.animationDuration = randomDuration + 's';
    heart.style.animationDelay = randomDelay + 's';
    heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
    
    heartsContainer.appendChild(heart);
    
    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, (randomDuration + randomDelay) * 1000);
}

// Create floating hearts every 2-3 seconds
setInterval(createFloatingHeart, 2500);

// ======== AUTOPLAY BANNER ========
const autoplayBanner = document.getElementById('autoplayBanner');
const autoplayContent = document.getElementById('autoplayContent');
const autoplayBtn = document.getElementById('autoplayBtn');

// Prevent content click from closing banner
if (autoplayContent) {
    autoplayContent.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

// ======== AUDIO PLAYER CONTROL ========
const audioPlayer = document.getElementById('audioPlayer');
const togglePlayBtn = document.getElementById('togglePlayBtn');
const progressBar = document.getElementById('progressBar');
const volumeControl = document.getElementById('volumeControl');
const currentTimeDisplay = document.getElementById('currentTime');
const durationDisplay = document.getElementById('duration');
const volumeValue = document.getElementById('volumeValue');
const loopCheckbox = document.getElementById('loopCheckbox');

// Format time to MM:SS
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Toggle play/pause button
togglePlayBtn.addEventListener('click', () => {
    if (audioPlayer.paused) {
        audioPlayer.play();
        togglePlayBtn.querySelector('.btn-icon').textContent = '⏸';
    } else {
        audioPlayer.pause();
        togglePlayBtn.querySelector('.btn-icon').textContent = '▶';
    }
});

// Update progress bar
audioPlayer.addEventListener('timeupdate', () => {
    if (audioPlayer.duration) {
        const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressBar.value = progress;
        currentTimeDisplay.textContent = formatTime(audioPlayer.currentTime);
    }
});

// Set duration when metadata is loaded
audioPlayer.addEventListener('loadedmetadata', () => {
    durationDisplay.textContent = formatTime(audioPlayer.duration);
});

// Seek when user drags progress bar
progressBar.addEventListener('input', (e) => {
    const seekTime = (e.target.value / 100) * audioPlayer.duration;
    audioPlayer.currentTime = seekTime;
});

// Volume control
volumeControl.addEventListener('input', (e) => {
    const volume = e.target.value / 100;
    audioPlayer.volume = volume;
    volumeValue.textContent = e.target.value + '%';
});

// Loop control
loopCheckbox.addEventListener('change', () => {
    audioPlayer.loop = loopCheckbox.checked;
});

// Audio ended event
audioPlayer.addEventListener('ended', () => {
    if (!audioPlayer.loop) {
        togglePlayBtn.querySelector('.btn-icon').textContent = '▶';
    }
});

// Initial volume setup
audioPlayer.volume = 0.7;
audioPlayer.loop = true;

// ======== VALENTINE DATE DISPLAY ========
function updateValentineDate() {
    const dateElement = document.getElementById('valentineDate');
    const today = new Date();
    const valentineDate = new Date(today.getFullYear(), 1, 14); // February 14
    
    // If Valentine's Day has passed this year, show next year's date
    if (today > valentineDate) {
        valentineDate.setFullYear(today.getFullYear() + 1);
    }
    
    // If today is 14 February 2026, show the requested explicit text
    if (today.getFullYear() === 2026 && today.getMonth() === 1 && today.getDate() === 14) {
        dateElement.textContent = 'Sabtu, 14 Februari 2026';
        return;
    }

    // Get day of week for other dates
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = valentineDate.toLocaleDateString('id-ID', options);
    dateElement.textContent = dateString;
}

// Update date on load
const dateElement = document.getElementById('valentineDate');
if (dateElement) {
    updateValentineDate();
}

// ======== PAGE LOAD ANIMATIONS ========
window.addEventListener('load', () => {
    // Start with initial floating hearts
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            createFloatingHeart();
        }, i * 1000);
    }
    
    console.log('🌹 Valentine Website Loaded ❤️');
});

// Autoplay button click handler
if (autoplayBtn) {
    autoplayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        // Play audio
        audioPlayer.play().then(() => {
            // Update button icon
            togglePlayBtn.querySelector('.btn-icon').textContent = '⏸';
            
            // Hide banner
            autoplayBanner.classList.add('hidden');
            
            // Vinyl animation
            if (vinylMain) {
                vinylMain.classList.add('spinning');
            }
            
            console.log('🎵 Lagu dimulai!');
        }).catch(error => {
            console.log('Error playing audio:', error);
        });
    });
}

// ======== KEYBOARD CONTROLS (OPTIONAL) ========
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        if (audioPlayer.paused) {
            audioPlayer.play();
            playBtn.style.opacity = '0.6';
            pauseBtn.style.opacity = '1';
        } else {
            audioPlayer.pause();
            playBtn.style.opacity = '1';
            pauseBtn.style.opacity = '0.6';
        }
    }
});

// ======== SMOOTH SCROLL BEHAVIOR ========
window.addEventListener('scroll', () => {
    // Optional: Add scroll-based animations here
});

console.log('%c💕 Made with Love for Valentine 💕', 'color: #ff1744; font-size: 16px; font-weight: bold;');

// ===============================================
// EXTENSION PATCH - VINYL ANIMATION SYNC
// ===============================================

// Vinyl sync with audio player
const vinylMain = document.getElementById('vinyl-main');

// Play event - start vinyl spinning
audioPlayer.addEventListener('play', () => {
    if (vinylMain) {
        vinylMain.classList.add('spinning');
    }
});

// Pause event - stop vinyl spinning
audioPlayer.addEventListener('pause', () => {
    if (vinylMain) {
        vinylMain.classList.remove('spinning');
    }
});

// Ended event - stop vinyl spinning
audioPlayer.addEventListener('ended', () => {
    if (vinylMain) {
        vinylMain.classList.remove('spinning');
    }
});

// ===============================================
// EXTENSION PATCH - SURPRISE BOX HANDLER
// ===============================================

const surpriseBox = document.getElementById('surpriseBox');
const photoGridContainer = document.getElementById('photoGridContainer');
let surpriseOpened = false;

// Click event untuk membuka surprise box
if (surpriseBox) {
    surpriseBox.addEventListener('click', () => {
        if (!surpriseOpened) {
            // Add opened class to hide box
            surpriseBox.classList.add('opened');
            
            // Show photo grid
            photoGridContainer.classList.add('revealed');
            
            // Lock agar tidak bisa di-click lagi
            surpriseOpened = true;
            
            console.log('%c🎁 Kejutan dibuka! ❤️', 'color: #ff1744; font-size: 14px; font-weight: bold;');
        }
    });
    
    // Hover effect indication
    surpriseBox.style.cursor = 'pointer';
}

console.log('%c✨ Extension Patch Loaded: Vinyl Animation + Surprise Box ✨', 'color: #ff69b4; font-size: 14px; font-weight: bold;');

// ======== PHOTO FRAME SLIDESHOW ========
(() => {
    const slideshowImages = [
        'Assets/foto.jpg',
        'Assets/vl 2.jpeg',
        'Assets/vl 3.jpeg',
        'Assets/vl 4.jpeg'
    ];

    const photoImg = document.querySelector('.photo-image');
    let slideIndex = 0;
    const slideIntervalMs = 3000;
    let slideTimer = null;

    function setPhotoSrc(index) {
        if (!photoImg) return;
        const src = slideshowImages[index % slideshowImages.length];
        photoImg.style.opacity = '0';
        setTimeout(() => {
            photoImg.src = encodeURI(src);
            photoImg.style.opacity = '1';
        }, 250);
    }

    function nextSlide() {
        slideIndex = (slideIndex + 1) % slideshowImages.length;
        setPhotoSrc(slideIndex);
    }

    function startSlideshow() {
        stopSlideshow();
        slideTimer = setInterval(nextSlide, slideIntervalMs);
    }

    function stopSlideshow() {
        if (slideTimer) {
            clearInterval(slideTimer);
            slideTimer = null;
        }
    }

    if (photoImg) {
        // initialize
        photoImg.src = encodeURI(slideshowImages[0]);
        photoImg.style.opacity = '1';
        startSlideshow();

        // pause on hover
        const photoContainer = document.querySelector('.photo-container');
        if (photoContainer) {
            photoContainer.addEventListener('mouseenter', () => {
                stopSlideshow();
            });
            photoContainer.addEventListener('mouseleave', () => {
                startSlideshow();
            });
        }
    }
})();

/* ===============================================
   UPGRADE PATCH - Interactive Features
   - Countdown
   - Secret popup on click
   - Our Story timeline
   - Love Mode (night) toggle + stars
   - I Love You interactive button
   - Surprise box cinematic upgrade
   - Autoplay voice message with own volume
   - Fullscreen Letter Modal
   All implemented with vanilla JS and added gracefully.
   =============================================== */

(function(){
    // --- Utilities ---
    function insertBeforeFooter(el){
        const footer = document.querySelector('footer');
        if(footer) footer.parentNode.insertBefore(el, footer);
        else document.body.appendChild(el);
    }

    // ------------------
    // FEATURE 1: Countdown
    // ------------------
    const countdownSection = document.createElement('section');
    countdownSection.className = 'countdown-section';
    countdownSection.innerHTML = `
        <div class="countdown-title">Menuju Hari Kita Bertemu ❤️</div>
        <div class="countdown-timer" id="countdownTimer">
            <div class="countdown-unit"><div class="countdown-value" id="cdDays">0</div><span class="countdown-label">Hari</span></div>
            <div class="countdown-unit"><div class="countdown-value" id="cdHours">00</div><span class="countdown-label">Jam</span></div>
            <div class="countdown-unit"><div class="countdown-value" id="cdMinutes">00</div><span class="countdown-label">Menit</span></div>
            <div class="countdown-unit"><div class="countdown-value" id="cdSeconds">00</div><span class="countdown-label">Detik</span></div>
        </div>
        <div class="countdown-expired" id="countdownExpired" style="display:none;">Akhirnya kita bertemu ❤️</div>
    `;
    insertBeforeFooter(countdownSection);

    // target 28 June 2026 in Asia/Jakarta timezone
    const targetDate = new Date('2026-06-28T00:00:00+07:00');

    function updateCountdown(){
        const now = new Date();
        const diff = targetDate - now;
        const daysEl = document.getElementById('cdDays');
        const hoursEl = document.getElementById('cdHours');
        const minutesEl = document.getElementById('cdMinutes');
        const secondsEl = document.getElementById('cdSeconds');
        const expiredEl = document.getElementById('countdownExpired');
        const cs = document.querySelector('.countdown-section');

        if(diff <= 0){
            daysEl.textContent = '0'; hoursEl.textContent = '00'; minutesEl.textContent = '00'; secondsEl.textContent = '00';
            expiredEl.style.display = 'block';
            clearInterval(countdownTimer);
            if(cs) cs.classList.remove('pulse');
            return;
        }

        const days = Math.floor(diff / (1000*60*60*24));
        const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
        const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
        const seconds = Math.floor((diff % (1000*60)) / 1000);

        daysEl.textContent = days;
        hoursEl.textContent = String(hours).padStart(2,'0');
        minutesEl.textContent = String(minutes).padStart(2,'0');
        secondsEl.textContent = String(seconds).padStart(2,'0');
        // visual pulse each second
        if(cs){
            cs.classList.remove('pulse');
            void cs.offsetWidth;
            cs.classList.add('pulse');
        }
        // if less than 1 day, apply warmer style
        if(diff < (24*60*60*1000)){
            if(cs) cs.classList.add('almost');
        } else {
            if(cs) cs.classList.remove('almost');
        }
    }
    updateCountdown();
    const countdownTimer = setInterval(updateCountdown, 1000);

    // ------------------
    // FEATURE 2: Secret Popup on clicks
    // ------------------
    function showSecretPopup(){
        // avoid duplicates
        if(document.querySelector('.secret-popup')) return;
        // blur overlay
        const blur = document.createElement('div'); blur.className = 'secret-blur'; document.body.appendChild(blur);
        // popup
        const popup = document.createElement('div');
        popup.className = 'secret-popup';
        popup.textContent = 'Terima kasih Sudah Mendengarkan Lagu Ini ❤️';
        document.body.appendChild(popup);
        // show both
        requestAnimationFrame(()=>{ blur.classList.add('show'); popup.classList.add('show'); });
        // hide
        setTimeout(()=>{
            popup.classList.remove('show'); blur.classList.remove('show');
            setTimeout(()=>{ popup.remove(); blur.remove(); }, 420);
        }, 3000);
    }

    // show popup when clicking a floating heart or on empty area (but not on interactive elements)
    document.addEventListener('click', function(e){
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        const interactive = ['button','a','input','textarea','select','label'];
        if(e.target.closest && e.target.closest('.floating-heart')){
            showSecretPopup();
            return;
        }
        // treat clicks on body or main-container as empty area
        if(!interactive.includes(tag) && !e.target.closest('.autoplay-content') && !e.target.closest('.photo-grid-item') && !e.target.closest('.surprise-box') ){
            // small debounce to avoid interfering with other click handlers
            setTimeout(()=> showSecretPopup(), 50);
        }
    });

    // ------------------
    // FEATURE 3: Timeline (Our Story)
    // ------------------
    const timelineSection = document.createElement('section');
    timelineSection.className = 'timeline-section';
    timelineSection.innerHTML = `<div class="timeline-title" style="text-align:center; font-size:1.5rem; color:var(--primary-color); font-weight:800; margin-bottom:14px">Our Story</div><div class="timeline" id="ourTimeline"></div>`;
    insertBeforeFooter(timelineSection);

    const timelineItems = [
        {title:'Pertama Kenal', text:'Kita pertama kenal lewat sebuah game bernama Roblox, awal yang sangat lucu karena kita tidak sengaja bertemu lewat sebuah aplikasi chat.'},
        {title:'Mulai Dekat', text:'Kita bercanda gurau, saling bertanya keseharian, hingga suatu hari kamu curhat semua masalahmu dan aku merasa sangat dipercaya.'},
        {title:'Tumbuh Perasaan', text:'Hari demi hari kita mulai menunjukkan ketertarikan, mulai takut kehilangan, mulai memberi kode bahwa kita saling suka.'},
        {title:'Resmi Bersama — 28 Juli 2025', text:'Kita resmi menjadi pasangan yang saling melengkapi, aku mengungkapkan perasaanku walau tidak langsung namun itu bukti keseriusanku.'},
        {title:'LDR & Perjuangan', text:'Walaupun dipisahkan jarak, aku akan berusaha sebaik mungkin agar kita bisa bertemu nanti. Aku ingin selalu menjadi tempatmu pulang.'},
        {title:'Sekarang', text:'Walau hanya lewat layar dan suara telepon, aku akan terus berusaha membuatmu merasa aman dan tenang.'}
    ];

    const timelineRoot = document.getElementById('ourTimeline');
    timelineItems.forEach((it, i)=>{
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.innerHTML = `
            <div class="timeline-dot">${i+1}</div>
            <div class="timeline-content">
                <div class="timeline-title">${it.title}</div>
                <div class="timeline-text">${it.text}</div>
            </div>
        `;
        timelineRoot.appendChild(item);
    });

    // scroll reveal via IntersectionObserver
    const observer = new IntersectionObserver((entries)=>{
        entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('reveal'); } });
    }, {threshold:0.12});

    document.querySelectorAll('.timeline-item').forEach(el=> observer.observe(el));

    // ------------------
    // FEATURE 4: Love Mode (Night Mode) toggle
    // ------------------
    const fixedControls = document.createElement('div');
    fixedControls.className = 'fixed-romance-controls';
    fixedControls.innerHTML = `
        <button class="romance-btn small" id="loveModeToggle">🌙 Love Mode</button>
        <button class="romance-btn" id="iLoveYouBtn">I Love You ❤️</button>
    `;
    document.body.appendChild(fixedControls);

    const loveModeToggle = document.getElementById('loveModeToggle');
    loveModeToggle.addEventListener('click', ()=>{
        document.body.classList.toggle('love-mode');
        // create stars when entering
        if(document.body.classList.contains('love-mode')){
            if(!document.querySelector('.stars-container')){
                const scont = document.createElement('div'); scont.className='stars-container';
                // add modest number of stars
                for(let i=0;i<28;i++){
                    const star = document.createElement('div'); star.className='star';
                    star.style.left = Math.random()*100 + '%';
                    star.style.top = Math.random()*70 + '%';
                    star.style.width = (Math.random()*3+2)+'px';
                    star.style.height = star.style.width;
                    star.style.animationDelay = (Math.random()*3)+'s';
                    scont.appendChild(star);
                }
                document.body.appendChild(scont);
            }
        } else {
            const scont = document.querySelector('.stars-container'); if(scont) scont.remove();
        }
    });

    // ------------------
    // FEATURE 5: I Love You button (falling hearts + message + sound)
    // ------------------
    const iLoveYouBtn = document.getElementById('iLoveYouBtn');
    const popSound = new Audio('Assets/pop.mp3');
    popSound.volume = 0.25;

    iLoveYouBtn.addEventListener('click', ()=>{
        // small text
        let textEl = document.querySelector('.i-love-text');
        if(!textEl){ textEl = document.createElement('div'); textEl.className='i-love-text'; textEl.textContent='Aku juga selalu sayang kamu.'; document.body.appendChild(textEl); }
        requestAnimationFrame(()=> textEl.classList.add('show'));
        setTimeout(()=> textEl.classList.remove('show'), 2500);

        // play pop if available
        popSound.play().catch(()=>{});

        // spawn falling hearts
        for(let i=0;i<12;i++){
            const h = document.createElement('div'); h.className='falling-heart'; h.textContent = '❤️';
            const left = Math.random()*90 + 5;
            h.style.left = left + 'vw';
            h.style.fontSize = (16 + Math.random()*24) + 'px';
            h.style.animationDuration = (1600 + Math.random()*1200) + 'ms';
            document.body.appendChild(h);
            setTimeout(()=> h.remove(), 2400);
        }
    });

    // ------------------
    // FEATURE 6: Surprise box cinematic upgrade
    // ------------------
    const surpriseOverlay = document.createElement('div'); surpriseOverlay.className='surprise-open-overlay';
    const surpriseMsg = document.createElement('div'); surpriseMsg.className='surprise-message'; surpriseMsg.textContent = 'Semua ini untuk kamu ❤️';
    surpriseOverlay.appendChild(surpriseMsg);
    document.body.appendChild(surpriseOverlay);

    // enhance existing surpriseBox handler (it already toggles .opened)
    if(typeof surpriseBox !== 'undefined' && surpriseBox){
        surpriseBox.addEventListener('click', ()=>{
            if(!surpriseOpened) return; // only proceed when opened by existing handler
            // show cinematic overlay
            surpriseOverlay.classList.add('show');
            // add sparkles
            for(let i=0;i<18;i++){
                const s = document.createElement('div'); s.className='sparkle';
                s.style.left = (10 + Math.random()*80) + '%';
                s.style.top = (10 + Math.random()*80) + '%';
                s.style.animationDelay = (Math.random()*1400) + 'ms';
                surpriseOverlay.appendChild(s);
                setTimeout(()=> s.remove(), 3800);
            }
            // show message briefly and reveal grid (photoGridContainer already toggles 'revealed')
            setTimeout(()=> surpriseOverlay.classList.remove('show'), 2400);
        });
    }

    // Also listen for the earlier open moment (when surpriseBox clicked first time)
    // We watch mutation of photoGridContainer.revealed to trigger cinematic
    const pg = document.getElementById('photoGridContainer');
    if(pg){
        const mo = new MutationObserver((muts)=>{
            muts.forEach(m=>{
                if(m.attributeName === 'class'){
                    if(pg.classList.contains('revealed')){
                        surpriseOverlay.classList.add('show');
                        // stagger reveal of photos
                        const items = pg.querySelectorAll('.photo-grid-item');
                        items.forEach((it, idx)=>{ setTimeout(()=> it.classList.add('reveal'), idx * 200); });
                        setTimeout(()=> surpriseOverlay.classList.remove('show'), 2200);
                    }
                }
            });
        });
        mo.observe(pg, { attributes:true });
    }

    // ------------------
    // FEATURE 7: Voice Message System (SEPARATE from Our Song)
    // - Pauses Our Song when voice plays, resumes when voice ends
    // - Source: Assets/Love Recording.mp4
    // - Default volume: 60%
    // ------------------
    // Create separate voice message player
    const voiceMessagePlayer = new Audio('Assets/Love Recording.mp4');
    voiceMessagePlayer.crossOrigin = 'anonymous';
    voiceMessagePlayer.preload = 'auto';
    voiceMessagePlayer.volume = 0.6; // default 60%
    voiceMessagePlayer.id = 'voiceMessagePlayer';
    document.body.appendChild(voiceMessagePlayer);
    
    // Log voice player status
    voiceMessagePlayer.addEventListener('error', (e) => {
        console.warn('Voice message player error:', e.target.error);
    });
    voiceMessagePlayer.addEventListener('canplay', () => {
        console.log('Voice message loaded successfully');
    });

    // Track Our Song state for pause/resume
    let ourSongWasPlaying = false;
    let ourSongPauseTime = 0;

    // When voice message starts
    voiceMessagePlayer.addEventListener('play', ()=>{
        // Pause Our Song and remember its state
        ourSongWasPlaying = !audioPlayer.paused;
        ourSongPauseTime = audioPlayer.currentTime;
        if(ourSongWasPlaying){
            audioPlayer.pause();
            // Update play button UI
            if(togglePlayBtn) togglePlayBtn.querySelector('.btn-icon').textContent = '▶';
        }
    });

    // When voice message ends
    voiceMessagePlayer.addEventListener('ended', ()=>{
        // Resume Our Song if it was playing before
        if(ourSongWasPlaying){
            audioPlayer.currentTime = ourSongPauseTime;
            audioPlayer.play().catch(()=>{});
            if(togglePlayBtn) togglePlayBtn.querySelector('.btn-icon').textContent = '⏸';
        }
    });

    // Voice message control UI (will be added to letter modal)
    function createVoiceControlUI(){
        const wrapper = document.createElement('div');
        wrapper.className = 'voice-message-wrapper';
        
        const container = document.createElement('div');
        container.className = 'voice-message-control';
        container.innerHTML = `
            <div class="voice-control-title">Voice Message ❤️</div>
            <button id="voicePlayPauseBtn" class="voice-control-btn" style="flex:0 0 auto;">▶ Play</button>
            <button id="voiceReplayBtn" class="voice-control-btn" style="flex:0 0 auto;">\u21BA Replay</button>
            <label class="voice-vol-label" style="flex:0 0 auto; margin-left:12px;">Volume:</label>
            <input type="range" id="voiceVolRangeModal" class="voice-vol-slider" min="0" max="100" value="60">
        `;
        wrapper.appendChild(container);
        return wrapper;
    }

    // Helper: smooth volume fade
    function fadeVolume(audioEl, from, to, duration){
        const steps = 15; const stepTime = Math.max(16, duration/steps);
        let current = 0;
        const diff = to - from;
        const iv = setInterval(()=>{
            current++;
            const val = from + (diff * (current/steps));
            audioEl.volume = Math.max(0, Math.min(1, val));
            if(current>=steps){ clearInterval(iv); }
        }, stepTime);
    }

    // Setup voice controls handlers
    function setupVoiceControls(){
        const playPauseBtn = document.getElementById('voicePlayPauseBtn');
        const replayBtn = document.getElementById('voiceReplayBtn');
        const volSlider = document.getElementById('voiceVolRangeModal');

        if(playPauseBtn){
            playPauseBtn.addEventListener('click', ()=>{
                if(voiceMessagePlayer.paused){
                    voiceMessagePlayer.play().catch(()=>{});
                    playPauseBtn.textContent = '⏸ Pause';
                } else {
                    voiceMessagePlayer.pause();
                    playPauseBtn.textContent = '▶ Play';
                }
            });
        }
        if(replayBtn){
            replayBtn.addEventListener('click', ()=>{
                voiceMessagePlayer.currentTime = 0;
                voiceMessagePlayer.play().catch(()=>{});
                if(playPauseBtn) playPauseBtn.textContent = '⏸ Pause';
            });
        }
        if(volSlider){
            volSlider.addEventListener('input', (e)=>{ voiceMessagePlayer.volume = e.target.value / 100; });
        }
        if(voiceMessagePlayer.ended){ if(playPauseBtn) playPauseBtn.textContent = '▶ Play'; }
    }

    // When voice ends, reset button
    voiceMessagePlayer.addEventListener('ended', ()=>{
        const playPauseBtn = document.getElementById('voicePlayPauseBtn');
        if(playPauseBtn) playPauseBtn.textContent = '▶ Play';
    });

    // Behavior when "Mulai Mendengarkan" is clicked
    if(typeof autoplayBtn !== 'undefined' && autoplayBtn){
        autoplayBtn.addEventListener('click', ()=>{
            // Play Our Song ONLY (not voice)
            audioPlayer.play().catch(()=>{});
            if(togglePlayBtn) togglePlayBtn.querySelector('.btn-icon').textContent = '⏸';
            // Voice is OPTIONAL - user can click Play in modal or wait for manual trigger
            // Show intro banner after a small delay for smooth UX
            setTimeout(() => showIntroBanner(), 320);
        });
    }

    // Intro cinematic - show AFTER user clicks "Mulai Mendengarkan"
    function showIntroBanner(){
        const intro = document.createElement('div'); intro.className='intro-banner';
        intro.innerHTML = `<div class="intro-box"><div class="intro-text">Untuk kamu, yang selalu aku pilih.</div></div>`;
        document.body.appendChild(intro);
        requestAnimationFrame(()=> intro.classList.add('show'));
        setTimeout(()=>{ intro.classList.remove('show'); setTimeout(()=> intro.remove(), 420); }, 2500);
    }

    // ------------------
    // FEATURE 8: Fullscreen Letter Mode (Hidden by default, modal-based)
    // ------------------
    const letterSection = document.querySelector('.letter-section');
    const letterCard = document.querySelector('.letter-card');
    
    // Create prominent read letter button section
    const readLetterSection = document.createElement('section');
    readLetterSection.className = 'read-letter-btn-section';
    const readLetterBtn = document.createElement('button');
    readLetterBtn.className = 'read-letter-btn';
    readLetterBtn.id = 'readLetterBtn';
    readLetterBtn.textContent = 'Baca Suratku ❤️';
    readLetterSection.appendChild(readLetterBtn);
    insertBeforeFooter(readLetterSection);

    // Create modal overlay and container
    const modalOverlay = document.createElement('div'); modalOverlay.className = 'letter-modal-overlay';
    const modalContainer = document.createElement('div'); modalContainer.className = 'letter-modal-container';
    const modalInner = document.createElement('div'); modalInner.className = 'letter-modal-inner';
    const modalGlow = document.createElement('div'); modalGlow.className = 'letter-modal-glow';
    const closeBtn = document.createElement('button'); closeBtn.className = 'letter-modal-close'; closeBtn.innerHTML = '✕';
    
    modalInner.appendChild(modalGlow);
    modalInner.appendChild(closeBtn);
    modalContainer.appendChild(modalInner);
    modalOverlay.appendChild(modalContainer);
    document.body.appendChild(modalOverlay);

    // Function to show letter modal with emotional effects
    function showLetterModal(){
        if(!letterCard) return;
        // clone letter content into modal
        modalInner.innerHTML = '<div class="letter-modal-glow"></div>' + closeBtn.outerHTML;
        
        // Add letter content
        const clonedContent = letterCard.cloneNode(true);
        // clear buttons from clone
        clonedContent.querySelectorAll('.romance-btn').forEach(btn => btn.remove());
        modalInner.appendChild(clonedContent);
        
        // add subtle particles
        for(let i = 0; i < 5; i++){
            const particle = document.createElement('div'); particle.className = 'letter-particle';
            particle.textContent = '✨';
            particle.style.left = (10 + Math.random()*80) + '%';
            particle.style.top = (10 + Math.random()*80) + '%';
            particle.style.animationDelay = (Math.random()*2) + 's';
            modalInner.appendChild(particle);
        }
        // show modal
        modalOverlay.classList.add('show');
        document.body.classList.add('modal-open');
        requestAnimationFrame(() => modalContainer.classList.add('show'));
        // fade music down cinematic
        try{
            const prevVol = audioPlayer.volume;
            fadeVolume(audioPlayer, prevVol, Math.min(0.16, prevVol*0.3), 420);
            // store for restoration on close
            modalOverlay._originalVolume = prevVol;
        }catch(e){}
    }

    // Function to close letter modal
    function closeLetterModal(){
        // Stop voice if playing
        if(voiceMessagePlayer && !voiceMessagePlayer.paused){
            voiceMessagePlayer.pause();
            voiceMessagePlayer.currentTime = 0;
        }
        // Hide modal smoothly
        modalContainer.classList.remove('show');
        document.body.classList.remove('modal-open');
        setTimeout(() => { 
            modalOverlay.classList.remove('show'); 
        }, 180);
        // restore music volume with delay
        try{
            const origVol = modalOverlay._originalVolume || 0.7;
            setTimeout(() => { 
                fadeVolume(audioPlayer, audioPlayer.volume, origVol, 600); 
            }, 250);
        }catch(e){}
        // show emotional ending animation
        setTimeout(() => showEmotionalEnding(), 400);
    }

    // Button listeners with proper event delegation
    readLetterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showLetterModal();
    });
    
    // Close button listener - delegate to document to handle dynamic content
    document.addEventListener('click', (e) => {
        if(e.target.classList.contains('letter-modal-close')){
            closeLetterModal();
        }
    });
    
    // Click outside modal to close
    modalOverlay.addEventListener('click', (e) => {
        if(e.target === modalOverlay || e.target === modalContainer){
            closeLetterModal();
        }
    });
    
    // ESC key to close modal
    document.addEventListener('keydown', (e) => {
        if(e.key === 'Escape' && modalOverlay.classList.contains('show')){
            closeLetterModal();
        }
    });

    // Hide letter section by default
    if(letterSection) letterSection.style.display = 'none';

    // Emotional ending after closing letter
    function showEmotionalEnding(){
        const overlay = document.createElement('div'); overlay.className='ending-overlay';
        const msg = document.createElement('div'); msg.className='ending-message'; msg.textContent = 'Terima kasih sudah hadir di hidupku.';
        overlay.appendChild(msg); document.body.appendChild(overlay);
        // show
        requestAnimationFrame(()=> msg.classList.add('show'));
        // rising heart
        const heart = document.createElement('div'); heart.className='rising-heart'; heart.textContent='❤️'; document.body.appendChild(heart);
        setTimeout(()=>{ heart.remove(); }, 1200);
        // hide overlay after 1.6s
        setTimeout(()=>{ msg.classList.remove('show'); setTimeout(()=> overlay.remove(), 380); }, 1600);
    }

    // Vinyl glow sync with audio player play/pause
    audioPlayer.addEventListener('play', ()=>{ if(vinylMain) vinylMain.classList.add('playing'); });
    audioPlayer.addEventListener('pause', ()=>{ if(vinylMain) vinylMain.classList.remove('playing'); });

    // done - mark tasks as ready in console
    console.log('%c✨ Upgrade patch (interactive features) loaded', 'color:#ff69b4; font-weight:800');
})();


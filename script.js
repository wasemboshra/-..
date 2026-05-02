// 1. Preloader
window.addEventListener('load', () => {
    setTimeout(() => {
        const intro = document.getElementById('intro');
        intro.style.opacity = '0';
        setTimeout(() => intro.style.display = 'none', 1000);
    }, 2000);
});

// دالة تشغيل الموسيقى
const audio = document.getElementById('bgMusic');

function playMusic() {
    if (audio && audio.paused) {
        audio.volume = 0.5; // مستوى الصوت (50%)
        audio.play().then(() => {
            console.log("Music started!");
            // بمجرد أن تعمل الموسيقى، نزيل المستمعين حتى لا تتكرر المحاولة
            window.removeEventListener('click', playMusic);
            window.removeEventListener('scroll', playMusic);
            window.removeEventListener('touchstart', playMusic);
        }).catch(error => {
            console.log("Autoplay blocked, waiting for interaction.");
        });
    }
}

// "الخدعة": تشغيل الموسيقى فور حدوث أي تفاعل (ضغط، لمس، أو سكرول)
window.addEventListener('click', playMusic);
window.addEventListener('scroll', playMusic);
window.addEventListener('touchstart', playMusic); // للهواتف

// 3. Countdown
const targetDate = new Date("May 28, 2026 19:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('countdown').innerHTML = `
        <div class="time-block"><span class="number">${d}</span><span class="label">Days</span></div>
        <div class="separator">:</div>
        <div class="time-block"><span class="number">${h}</span><span class="label">Hours</span></div>
        <div class="separator">:</div>
        <div class="time-block"><span class="number">${m}</span><span class="label">Mins</span></div>
        <div class="separator">:</div>
        <div class="time-block"><span class="number">${s}</span><span class="label">Secs</span></div>
    `;
}
setInterval(updateCountdown, 1000);

// 4. Scroll Reveal
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) el.classList.add('show');
    });
};
window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// 5. Form Submission
document.getElementById('rsvpForm').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('formStatus').innerHTML = "❤️ Thank you! We can't wait to see you.";
    this.reset();
});
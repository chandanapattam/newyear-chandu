
// NEW YEAR COUNTDOWN

const targetDate = new Date("January 1, 2027 00:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        document.getElementById("countdownMessage").innerText =
            "🎉 Happy New Year 2027! 🎉";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();


// SURPRISE BUTTON

const surpriseBtn = document.getElementById("surpriseBtn");

surpriseBtn.addEventListener("click", function() {

    document.getElementById("surpriseMessage")
        .classList.remove("hidden");

    surpriseBtn.innerText = "❤️ Surprise Opened!";

    createHearts();
});


// FLOATING HEARTS

function createHearts() {

    const symbols = ["❤️", "💖", "💕", "💜", "✨"];

    for (let i = 0; i < 20; i++) {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerText =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        document.body.appendChild(heart);

        setTimeout(function() {
            heart.remove();
        }, 7000);
    }
}

setInterval(createHearts, 1500);


// BACKGROUND MUSIC - ORIGINAL SYNTHESIZED MELODY

let audioContext;
let musicPlaying = false;
let musicTimer;

const musicBtn = document.getElementById("musicBtn");

function playNote(frequency, duration) {

    if (!audioContext || !musicPlaying) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}

function playMelody() {

    if (!musicPlaying) return;

    const notes = [
        523.25, 659.25, 783.99, 659.25,
        587.33, 698.46, 880, 698.46,
        523.25, 659.25, 783.99, 1046.5
    ];

    let index = 0;

    musicTimer = setInterval(function() {

        if (!musicPlaying) return;

        playNote(notes[index], 0.5);

        index = (index + 1) % notes.length;

    }, 550);
}

musicBtn.addEventListener("click", async function() {

    if (!audioContext) {
        audioContext = new (window.AudioContext ||
            window.webkitAudioContext)();
    }

    await audioContext.resume();

    if (!musicPlaying) {

        musicPlaying = true;
        musicBtn.innerText = "🔇 Stop Background Music";

        playMelody();

    } else {

        musicPlaying = false;
        clearInterval(musicTimer);

        musicBtn.innerText = "🎵 Play Background Music";
    }
});

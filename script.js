let clickCount = 0;
let currentIndex = 0;
let slideInterval = null;
let candleCount = 0;

/* 🔁 LEVEL SWITCH SYSTEM */
function nextLevel(n) {

    // hide all levels
    document.querySelectorAll(".level").forEach(l => l.classList.remove("active"));

    // show selected level
    document.getElementById("level" + n).classList.add("active");

    window.scrollTo(0, 0);

    // 🎧 LEVEL 3 START
    if (n === 3) {
        playSong1();
        startSlideshow();
    }

    // 🕯️ LEVEL 4 STOP SLIDESHOW
    if (n === 4) {
        stopSlideshow();
    }

    // 🧸 LEVEL 6 FINAL SONG
    if (n === 6) {
        playSong2();
    }
}

/* 🎧 SONG CONTROL */
function playSong1() {
    document.getElementById("song2").pause();
    document.getElementById("song1").play();
}

function playSong2() {
    document.getElementById("song1").pause();
    document.getElementById("song2").play();
}

/* 🎁 LEVEL 2 GIFT SYSTEM */
function openGift() {

    clickCount++;

    let msg = document.getElementById("msg");
    let intro = document.getElementById("introMsg");
    let reveal = document.getElementById("reveal");

    // 💌 intro message ALWAYS visible
    intro.innerText = "Hi Renu 💙 it’s me Anbu... today one special gift for you 🎁";

    if (clickCount === 1) {
        msg.innerText = "🎁 opening gift...";
    }

    if (clickCount === 2) {
        msg.innerText = "💖 almost there...";
    }

    if (clickCount === 3) {
        msg.innerText = "✨ Surprise Unlocked!";

        reveal.style.display = "block";

        // delay to level 3
        setTimeout(() => {
            nextLevel(3);
        }, 4000);
    }
}

/* 📸 SLIDESHOW SYSTEM */
function startSlideshow() {

    let images = [
        "images/img1.jpg",
        "images/img2.jpg",
        "images/img3.jpg",
        "images/img4.jpg",
        "images/img5.jpg",
        "images/img6.jpg",
        "images/img7.jpg"
    ];

    currentIndex = 0;

    let slide = document.getElementById("slide");

    if (slideInterval) clearInterval(slideInterval);

    slideInterval = setInterval(() => {

        // run only if level 3 active
        if (!document.getElementById("level3").classList.contains("active")) return;

        slide.style.opacity = 0;

        setTimeout(() => {
            slide.src = images[currentIndex];
            currentIndex = (currentIndex + 1) % images.length;
            slide.style.opacity = 1;
        }, 400);

    }, 2500);

    // auto move to level 4 after slideshow time
    setTimeout(() => {
        nextLevel(4);
    }, images.length * 2500);
}

/* ⛔ STOP SLIDESHOW */
function stopSlideshow() {
    clearInterval(slideInterval);
}

/* 🕯️ CANDLE SYSTEM (LEVEL 4) */
function blowCandle(index) {

    let candles = document.querySelectorAll(".candle");
    let msg = document.getElementById("candleMsg");

    // blow effect
    candles[index].innerText = "💨";
    candles[index].style.opacity = "0.5";

    candleCount++;

    if (candleCount === 1) {
        msg.innerText = "✨ Make a wish...";
    }

    if (candleCount === 2) {
        msg.innerText = "💙 Almost done...";
    }

    if (candleCount === 3) {
        msg.innerText = "🌙 Lights off...";

        // dark effect
        document.body.style.background = "#000";

        setTimeout(() => {
            nextLevel(6);
        }, 3000);
    }
}
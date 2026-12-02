
// =========================
// LOADING SCREEN
// =========================

setTimeout(() => {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(() => {
        loader.hidden = true;
    }, 600);

}, 1800);


// =========================
// MUSIC PLAYER
// =========================

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

music.volume = 0.65;

musicBtn.addEventListener("click", async () => {

    if (music.paused) {

        try {

            await music.play();

            musicBtn.textContent = "⏸ Pause our song";

        } catch (error) {

            showPopup(
                "Oopsie!",
                "The song couldn't load. Please check the music file.",
                "🎵"
            );

        }

    } else {

        music.pause();

        musicBtn.textContent = "♫ Play our song";

    }

});


// =========================
// FLOATING HEARTS AND FLOWERS
// =========================

const decorations = [
    "💗", "🌸", "🎀", "♡", "✨", "💕"
];

function createParticle() {

    const particle = document.createElement("span");

    particle.className = "particle";

    particle.textContent =
        decorations[Math.floor(
            Math.random() * decorations.length
        )];

    particle.style.left = Math.random() * 100 + "%";

    particle.style.fontSize =
        15 + Math.random() * 18 + "px";

    const duration = 7 + Math.random() * 6;

    particle.style.animationDuration = duration + "s";

    document.getElementById("particles")
        .appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, duration * 1000 + 100);

}

if (!window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches) {

    setInterval(createParticle, 700);

}


// =========================
// POPUP SYSTEM
// =========================

const popup = document.getElementById("popup");

let previousFocus = null;

function showPopup(title, message, emoji) {

    previousFocus = document.activeElement;

    document.getElementById("popupTitle")
        .textContent = title;

    document.getElementById("popupText")
        .textContent = message;

    document.getElementById("popupEmoji")
        .textContent = emoji;

    popup.hidden = false;

    document.body.style.overflow = "hidden";

    popup.querySelector(".close-btn").focus();

}

function closePopup() {

    popup.hidden = true;

    document.body.style.overflow = "";

    if (previousFocus) {
        previousFocus.focus();
    }

}

popup.addEventListener("click", (event) => {

    if (event.target === popup) {
        closePopup();
    }

});


// =========================
// FIRST SURPRISE
// =========================

function openSurprise() {

    showPopup(

        "My pretty princessss Riya!",

        `Hiii babyyyy!

I hope you know how ridiculously adorable and special you are.

This little website is your reminder that you are special, you are appreciated, and you are loved more than you realise.

Now keep scrolling, my goood lil girl hehe!`,

        "🧸"

    );

    heartExplosion(
        window.innerWidth / 2,
        window.innerHeight / 2
    );

}


// =========================
// LITTLE LOVE NOTES
// =========================

const messages = [

    "You are my favourite lil notification. 💗",

    "Your smile is so adorable, it makes me blush too. 🎀",

    "If being adorable was a crime, you'd be serving a life sentence. 😂",

    "I hope you see yourself the way I see you. Absolutely beautiful. ♡",

    "Even on your grumpy days, you're still my favourite cutie. 🧸",

    "You're the kind of person who makes my daily moments feel special. 🌸",

    "Just a reminder to drink waterr dailyy and take care of my favourite girl. 🫶",

    "If I could give you one thing right now, it would be the biggest hug and obviously kisses. 💕",

    "You are the prettiest girl everr hehe. ✨",

    "My favourite place is wherever you are. 💗",

    "You deserve the best and ill alaways try to deliver it. 🌷",

    "I would choose you in every little universe. 🌙",

    "You're my favourite distraction. Hehehe. 🎀",

    "Never forget how much you mean to me, Riya. ❤️",

    "Out of everyone, I'm really glad I found you. ♡"

];

let messageIndex = -1;
let messageTimer;

function nextMessage() {

    const text = document.getElementById("messageText");

    clearTimeout(messageTimer);

    messageIndex = (messageIndex + 1) % messages.length;

    text.style.opacity = "0";

    messageTimer = setTimeout(() => {

        text.textContent = messages[messageIndex];

        text.style.opacity = "1";

    }, 200);

}


// =========================
// VIRTUAL HUGS
// =========================

let hugs = 0;

const hugMessages = [

    "One extra tight hug, delivered with love!",

    "A warm hug for my favourite little human.",

    "Squeeeeeze! You're not escaping this hug.",

    "One hug and a forehead kiss, just for you.",

    "Emergency cuddles successfully delivered!"

];

function sendHug() {

    hugs++;

    document.getElementById("hugCount")
        .textContent = "Hugs received: " + hugs;

    const teddy = document.getElementById("hugTeddy");

    teddy.classList.remove("hug-animation");

    void teddy.offsetWidth;

    teddy.classList.add("hug-animation");

    showPopup(

        "Hug delivered!",

        hugMessages[(hugs - 1) % hugMessages.length],

        "🫂"

    );

    heartExplosion(
        window.innerWidth / 2,
        window.innerHeight / 2
    );

}


// =========================
// HEART EXPLOSION
// =========================

function heartExplosion(x, y) {

    const hearts = ["💗", "💕", "💖", "🌸", "🎀"];

    for (let i = 0; i < 35; i++) {

        const heart = document.createElement("span");

        heart.className = "burst-heart";

        heart.textContent =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left = x + "px";

        heart.style.top = y + "px";

        const angle = Math.random() * Math.PI * 2;

        const distance = 70 + Math.random() * 230;

        heart.style.setProperty(
            "--x",
            Math.cos(angle) * distance + "px"
        );

        heart.style.setProperty(
            "--y",
            Math.sin(angle) * distance + "px"
        );

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1500);

    }

}


// =========================
// PHOTO VIEWER
// =========================

const lightbox = document.getElementById("lightbox");

document.querySelectorAll(".polaroid img")
    .forEach(img => {

        img.addEventListener("click", () => {

            document.getElementById("fullPhoto")
                .src = img.src;

            lightbox.hidden = false;

            document.body.style.overflow = "hidden";

        });

    });

function closePhoto() {

    lightbox.hidden = true;

    document.body.style.overflow = "";

}

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closePhoto();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        if (!lightbox.hidden) {
            closePhoto();
        }

        if (!popup.hidden) {
            closePopup();
        }

    }

});


// =========================
// FINAL SECRET SURPRISE
// =========================

function finalSurprise() {

    showPopup(

        "Its always gonna be you, Riyaaa.",

        `If you ever have a bad day, come back here, maybe it'll put a smile on your pretty face.

If you're ever feeling lost, im just a text or call away

If you ever need a little reminder of how special you are, this tiny corner of the world will always be here for you.

You'll always be one and only favourite girl.

Today, tomorrow, and all the little days in between.

I love youuuuu to the moon and back hehe! ♡`,

        "💝"

    );

    heartExplosion(
        window.innerWidth / 2,
        window.innerHeight / 2
    );

}

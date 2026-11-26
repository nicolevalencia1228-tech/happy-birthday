
// Select the elements

const gift = document.getElementById("gift");
const envelope = document.getElementById("envelope");
const music = document.getElementById("birthdayMusic");
const confetti = document.getElementById("confetti");
const musicControls = document.getElementById("musicControls");
const musicPlayButton = document.getElementById("musicPlayButton");
const musicStatus = document.getElementById("musicStatus");
const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");
const birthdayCake = document.getElementById("birthdayCake");
const cakeInstruction = document.getElementById("cakeInstruction");
let confettiTimer;

function updateMusicControls() {
    const isPlaying = !music.paused;
    musicPlayButton.hidden = isPlaying;
    musicStatus.hidden = isPlaying;
    musicStatus.textContent = isPlaying ? "" : "Music is paused.";
}

async function playMusic() {
    try {
        await music.play();
        updateMusicControls();
    } catch (error) {
        if (error instanceof Error && error.name === "AbortError" && music.paused) {
            updateMusicControls();
            return;
        }

        musicStatus.hidden = false;
        musicStatus.textContent = "Music could not play. Check the music file and try again.";
        console.error("Could not play birthday music.", error);
    }
}


function launchConfetti() {
    const colors = ["#dc2626", "#f43f5e", "#fb7185", "#fda4af", "#fef3c7", "#ffffff"];

    window.clearTimeout(confettiTimer);
    confetti.replaceChildren();

    for (let i = 0; i < 50; i += 1) {
        const piece = document.createElement("span");
        const isHeart = i % 8 === 0;

        piece.className = isHeart ? "confetti-piece heart-piece" : "confetti-piece";
        if (isHeart) {
            piece.textContent = "♥";
        }

        const angle = (Math.PI * 2 * i) / 50 + (Math.random() - 0.5) * 0.25;
        const distance = 110 + Math.random() * 190;
        const x = Math.cos(angle) * distance;
        const y = -80 - Math.random() * 190 + Math.sin(angle) * 55;

        piece.style.setProperty("--x", x + "px");
        piece.style.setProperty("--y", y + "px");
        piece.style.setProperty("--rotation", (Math.random() * 720 - 360) + "deg");
        piece.style.setProperty("--delay", (Math.random() * 0.25) + "s");
        piece.style.setProperty("--size", (5 + Math.random() * 7) + "px");
        piece.style.setProperty("--radius", isHeart ? "0" : "2px");
        piece.style.setProperty("--color", colors[Math.floor(Math.random() * colors.length)]);

        confetti.appendChild(piece);
    }
}


// Open the gift

gift.addEventListener("click", function() {
    const isOpen = gift.classList.toggle("open");

    musicControls.hidden = !isOpen;
    surpriseMessage.classList.remove("show");
    surpriseMessage.setAttribute("aria-hidden", "true");
    surpriseButton.setAttribute("aria-expanded", "false");
    surpriseButton.textContent = "Read another message ♡";
    envelope.classList.toggle("show", isOpen);
    gift.setAttribute("aria-expanded", String(isOpen));
    gift.setAttribute("aria-label", isOpen ? "Close Nata's birthday gift" : "Open Nata's birthday gift");

    if (!isOpen) {
        window.clearTimeout(confettiTimer);
        confetti.replaceChildren();
        return;
    }

    confettiTimer = window.setTimeout(launchConfetti, 350);

    playMusic();

});

musicPlayButton.addEventListener("click", playMusic);

music.addEventListener("play", updateMusicControls);
music.addEventListener("pause", updateMusicControls);

surpriseButton.addEventListener("click", function() {
    const isRevealed = surpriseMessage.classList.toggle("show");
    surpriseMessage.setAttribute("aria-hidden", String(!isRevealed));
    surpriseButton.setAttribute("aria-expanded", String(isRevealed));
    surpriseButton.textContent = isRevealed
        ? "Tuck message away ♡"
        : "Read another message ♡";

    if (isRevealed) {
        launchConfetti();
    }
});

birthdayCake.addEventListener("click", function() {
    const candlesAreOut = birthdayCake.classList.toggle("blown-out");
    birthdayCake.setAttribute("aria-pressed", String(candlesAreOut));
    birthdayCake.setAttribute(
        "aria-label",
        candlesAreOut ? "Relight the birthday candles" : "Blow out the birthday candles"
    );
    cakeInstruction.textContent = candlesAreOut
        ? "Make a wish! Your candles are out. ♡"
        : "Make a wish and click the candles!";
});


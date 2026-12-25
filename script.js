function openSurprise() {
    document.getElementById("welcomeScreen").classList.add("hidden");

    document.getElementById("giftScreen").classList.remove("hidden");

    const music = document.getElementById("birthdayMusic");

    music.volume = 0.7;

    music.play().catch(error => {
        alert("Music problem: " + error.message);
    });
}

function openGift() {
    const gift = document.querySelector(".gift");

    gift.classList.add("open");

    setTimeout(function() {
        document.getElementById("giftScreen").classList.add("hidden");

        document.getElementById("cakeScreen").classList.remove("hidden");
    }, 1000);
}
// Floating hearts ❤️

function createHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "10";

    document.body.appendChild(heart);

    heart.animate(
        [
            { transform: "translateY(0)", opacity: 1 },
            { transform: "translateY(-110vh)", opacity: 0 }
        ],
        {
            duration: 4000,
            easing: "linear"
        }
    );

    setTimeout(function() {
        heart.remove();
    }, 4000);
}

setInterval(createHeart, 500)
function blowCandle() {
    document.getElementById("flame").classList.add("extinguished");

    document.getElementById("blowButton").classList.add("hidden");

    document.getElementById("wishMessage").classList.remove("hidden");

    document.getElementById("letterButton").classList.remove("hidden");
}

function showLetter() {
    document.getElementById("cakeScreen").classList.add("hidden");

    document.getElementById("letterScreen").classList.remove("hidden");
}
// ==================================
// 1. STEP BY STEP NAVIGATION
// ==================================

let currentScreen = 1;
const totalScreens = 5;

function nextScreen() {

    if (currentScreen >= totalScreens) return;

    document.getElementById("screen" + currentScreen)
        .classList.remove("active");

    currentScreen++;

    document.getElementById("screen" + currentScreen)
        .classList.add("active");

    document.getElementById("progressBar").style.width =
        (currentScreen / totalScreens * 100) + "%";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (currentScreen === 5) {
        launchFireworks();
    }
}


// ==================================
// 2. PHOTO GALLERY
// ==================================

function previewPhoto(input) {

    const card = input.parentElement;
    const img = card.querySelector("img");
    const placeholder = card.querySelector(".placeholder");

    if (input.files && input.files[0]) {

        img.src = URL.createObjectURL(input.files[0]);

        img.style.display = "block";

        placeholder.style.display = "none";
    }
}


// ==================================
// 3. BIRTHDAY CANDLE
// ==================================

function makeWish() {

    const flame = document.getElementById("flame");

    const message = document.getElementById("wishMessage");

    flame.classList.add("off");

    message.textContent =
        "Your beautiful wish is on its way to the stars! ✨";

    launchFireworks();

}


// ==================================
// 4. LOCAL MP3 BACKGROUND MUSIC
// ==================================

const birthdayAudio = document.getElementById("birthdayAudio");
const musicButton = document.getElementById("musicButton");

birthdayAudio.volume = 0.75;

musicButton.addEventListener("click", async function () {
    if (birthdayAudio.paused) {
        try {
            await birthdayAudio.play();
            this.textContent = "♫ MUSIC ON";
            this.setAttribute("aria-pressed", "true");
        } catch (error) {
            this.textContent = "♫ TAP TO PLAY";
            this.setAttribute("aria-pressed", "false");
            console.error("Birthday music could not start:", error);
        }
    } else {
        birthdayAudio.pause();
        this.textContent = "♫ MUSIC OFF";
        this.setAttribute("aria-pressed", "false");
    }
});

birthdayAudio.addEventListener("ended", function () {
    musicButton.textContent = "♫ MUSIC OFF";
    musicButton.setAttribute("aria-pressed", "false");
});

// ==================================
// 5. GOLDEN PARTICLES
// ==================================

const canvas = document.getElementById("particles");

const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    canvas.width = window.innerWidth *
        Math.min(window.devicePixelRatio || 1, 2);

    canvas.height = window.innerHeight *
        Math.min(window.devicePixelRatio || 1, 2);

    ctx.setTransform(
        Math.min(window.devicePixelRatio || 1, 2),
        0, 0,
        Math.min(window.devicePixelRatio || 1, 2),
        0, 0
    );

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

for (let i = 0; i < 65; i++) {

    particles.push({

        x: Math.random() * window.innerWidth,

        y: Math.random() * window.innerHeight,

        size: Math.random() * 2 + 0.5,

        speed: Math.random() * 0.5 + 0.1,

        opacity: Math.random()

    });

}

function animateParticles() {

    ctx.clearRect(
        0, 0,
        window.innerWidth,
        window.innerHeight
    );

    particles.forEach(p => {

        p.y -= p.speed;

        if (p.y < 0) {
            p.y = window.innerHeight;
            p.x = Math.random() * window.innerWidth;
        }

        ctx.beginPath();

        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle =
            `rgba(212,175,55,${p.opacity})`;

        ctx.shadowBlur = 12;

        ctx.shadowColor = "#D4AF37";

        ctx.fill();

    });

    requestAnimationFrame(animateParticles);

}

animateParticles();


// ==================================
// 6. GOLDEN FIREWORKS
// ==================================

function launchFireworks() {

    const symbols = ["✦", "✧", "✺", "❋", "★"];

    for (let i = 0; i < 65; i++) {

        const particle = document.createElement("div");

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.position = "fixed";

        particle.style.left =
            Math.random() * 100 + "vw";

        particle.style.top =
            (25 + Math.random() * 60) + "vh";

        particle.style.color =
            Math.random() > 0.5 ? "#D4AF37" : "#F5E6B8";

        particle.style.fontSize =
            (12 + Math.random() * 18) + "px";

        particle.style.pointerEvents = "none";

        particle.style.zIndex = "30";

        particle.style.transition =
            "transform 2s ease-out, opacity 2s ease-out";

        document.body.appendChild(particle);

        requestAnimationFrame(() => {

            particle.style.transform =
                `translate(${Math.random() * 180 - 90}px, ${Math.random() * -250 - 60}px) rotate(180deg) scale(1.5)`;

            particle.style.opacity = "0";

        });

        setTimeout(() => particle.remove(), 2200);

    }

}


// ==================================
// 7. CELEBRATE AGAIN
// ==================================

function celebrateAgain() {

    document.getElementById("flame").classList.remove("off");

    document.getElementById("wishMessage").textContent = "";

    document.getElementById("screen5").classList.remove("active");

    currentScreen = 1;

    document.getElementById("screen1").classList.add("active");

    document.getElementById("progressBar").style.width = "20%";

    window.scrollTo(0, 0);

    launchFireworks();

}


// ==================================
// 8. MEMORY PAGES
// ==================================

const memories = [
    {
        date: "31 March 2026",
        image: "images/photo1.jpg",
        story: "The day two souls met, truly recognized each other, and quietly decided to dream of a lifetime together. ❤️"
    },
    {
        date: "12 September 2026",
        image: "images/photo2.jpg",
        story: "A little sweetness shared that day, a lifetime of togetherness promised in silence ❤️"
    },
    {
        date: "25 October 2026",
        image: "images/photo3.jpg",
        story: "Our First Together Picture From Back Camera, a day with thousand conversations, and you also drink a new york coffee, countless smiles, and a night to remember forever. ❤️"
    }
];

function showMemory(index) {
    const memory = memories[index];

    document.getElementById("memoryDate").textContent = memory.date;
    document.getElementById("memoryImage").src = memory.image;
    document.getElementById("memoryStory").textContent = memory.story;

    document.getElementById("memoryPage").style.display = "block";
}

function closeMemory() {
    document.getElementById("memoryPage").style.display = "none";
}

/* ==================================
   9. BIRTHDAY PLAN PAGES
================================== */

function goToScreen(number) {
    document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
    const target = document.getElementById("screen" + number);
    if (target) target.classList.add("active");
    document.getElementById("progressBar").style.width = (number / 9 * 100) + "%";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

let selectedPlan = "outing";

const planChoices = {
    outing: {
        title: "Where shall we go for a little outing?",
        description: "Pick your favourite, Mohtarma. Every place will be special with you.",
        options: ["KFC", "McDonald's", "Costa Coffee", "Beans Cafe", "Other"]
    },
    dinner: {
        title: "Where would you love to have dinner?",
        description: "A lovely dinner, lots of conversations and a beautiful evening together.",
        options: ["Ghalib", "Karachi Foods", "Karachi Fried Chicken", "Angethi", "Other"]
    }
};

function showPlanOptions(type) {
    selectedPlan = type;
    const plan = planChoices[type];
    document.getElementById("planTitle").textContent = plan.title;
    document.getElementById("planDescription").textContent = plan.description;
    document.getElementById("planOverline").textContent = type === "outing" ? "A LITTLE DATE OUT" : "A NIGHT TO REMEMBER";

    const container = document.getElementById("destinationOptions");
    container.innerHTML = "";
    plan.options.forEach(option => {
        const button = document.createElement("button");
        button.className = "destination-button";
        button.textContent = option;
        button.addEventListener("click", () => {
            if (option === "Other") {
                document.getElementById("customChoice").value = "";
                goToScreen(8);
            } else {
                goToScreen(9);
            }
        });
        container.appendChild(button);
    });
    goToScreen(7);
}

function submitCustomChoice() {
    const choice = document.getElementById("customChoice").value.trim();
    if (!choice) {
        document.getElementById("customChoice").focus();
        document.getElementById("customChoice").placeholder = "Please write your choice first, Mohtarma ❤️";
        return;
    }
    goToScreen(9);
}

/* A tiny pink heart appears wherever the page is clicked. */
document.addEventListener("click", function(event) {
    const heart = document.createElement("div");
    heart.className = "click-heart";
    heart.innerHTML = '<span>I LOVE YOU TASBIHA</span><b>♥</b>';
    heart.style.left = event.clientX + "px";
    heart.style.top = event.clientY + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1100);
});

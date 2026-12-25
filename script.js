
const params = new URLSearchParams(window.location.search);

const friendFromLink = params.get("to");

const nameInput = document.getElementById("friendName");

if (friendFromLink) {
    nameInput.value = friendFromLink;
    document.getElementById("greeting").textContent =
        "Welcome, " + friendFromLink + " ❤️";
}

function showWish() {
    let name = nameInput.value.trim();

    if (!name) {
        alert("Please enter your name!");
        return;
    }

    document.getElementById("greeting").textContent =
        "Dear " + name + " ❤️";

    document.getElementById("personalWish").textContent =
        "🎉 Happy New Year 2027, " + name +
        "! May all your dreams come true. ❤️";

    celebrate();
}

function shareWhatsApp() {
    let name = nameInput.value.trim();

    if (!name) {
        alert("Enter your friend's name first!");
        return;
    }

    let link = window.location.origin +
        window.location.pathname +
        "?to=" + encodeURIComponent(name);

    let message =
        "🎆 I have a special New Year surprise for you, " +
        name + "! Open this link ❤️\n" + link;

    window.open(
        "https://wa.me/?text=" +
        encodeURIComponent(message),
        "_blank"
    );
}


function celebrate() {
    const canvas = document.getElementById("fireworks");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    for (let i = 0; i < 120; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;

        particles.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 100,
            color: ["gold", "white", "#ff4d6d", "#00e5ff"][
                Math.floor(Math.random() * 4)
            ]
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.04;
            p.life--;

            ctx.globalAlpha = p.life / 100;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
        });

        particles = particles.filter(p => p.life > 0);
        ctx.globalAlpha = 1;

        if (particles.length > 0) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}

function updateCountdown() {
    const target = new Date("January 1, 2027 00:00:00").getTime();

    const now = new Date().getTime();
    const difference = target - now;

    if (difference <= 0) {
        document.querySelector(".countdown").innerHTML =
            "🎉 HAPPY NEW YEAR 2027 🎉";
        return;
    }

    document.getElementById("days").textContent =
        Math.floor(difference / (1000 * 60 * 60 * 24));

    document.getElementById("hours").textContent =
        Math.floor((difference / (1000 * 60 * 60)) % 24);

    document.getElementById("minutes").textContent =
        Math.floor((difference / (1000 * 60)) % 60);

    document.getElementById("seconds").textContent =
        Math.floor((difference / 1000) % 60);
}

updateCountdown();
setInterval(updateCountdown, 1000);

const music = document.getElementById("newYearMusic");
const musicBtn = document.getElementById("musicBtn");

async function toggleMusic() {
    try {
        if (music.paused) {
            await music.play();
            musicBtn.textContent = "🔇 Turn Music Off";
        } else {
            music.pause();
            musicBtn.textContent = "🎵 Play Music";
        }
    } catch (error) {
        alert("Music file check karo!");
    }
}

function createGoldenParticles() {
    const container = document.getElementById("goldenParticles");

    for (let i = 0; i < 35; i++) {
        const particle = document.createElement("div");

        particle.className = "golden-particle";
        particle.textContent = "✦";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration =
            (Math.random() * 5 + 4) + "s";

        particle.style.animationDelay =
            Math.random() * 5 + "s";

        particle.style.fontSize =
            (Math.random() * 15 + 8) + "px";

        container.appendChild(particle);
    }
}

createGoldenParticles();

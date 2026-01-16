const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let width, height;
let particles = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = document.querySelector(".section-portal").offsetHeight;
}

window.addEventListener("resize", resize);
resize();

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 50; // começa embaixo
        this.size = Math.random() * 2 + 1;
        this.speedY = Math.random() * 0.8 + 0.3;
        this.opacity = Math.random() * 0.5 + 0.6;
    }

    update() {
    if (this.y > 10) {   // só sobe até Y=50
        this.y -= this.speedY;
    }
    this.opacity -= 0.002; // ainda desbota lentamente
}

    draw() {
    const s = this.size; // tamanho da estrela
    ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    // linha vertical
    ctx.moveTo(this.x, this.y - s);
    ctx.lineTo(this.x, this.y + s);
    // linha horizontal
    ctx.moveTo(this.x - s, this.y);
    ctx.lineTo(this.x + s, this.y);
    ctx.stroke();
}
}

function createParticles() {
    if (particles.length < 200) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p, index) => {
        p.update();
        p.draw();

        if (p.opacity <= 0) {
            particles.splice(index, 1);
        }
    });

    createParticles();
    requestAnimationFrame(animate);
}

animate();

// Canvas setup
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Mouse position
const mouse = {
    x: null,
    y: null,
    radius: 150
};

window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

// Settings
let settings = {
    gravity: false,
    connect: true,
    colorTheme: 0
};

// Color themes
const colorThemes = [
    { particles: '#00d4ff', connections: '#00d4ff', glow: 'rgba(0, 212, 255, 0.5)' },
    { particles: '#ff00ff', connections: '#ff00ff', glow: 'rgba(255, 0, 255, 0.5)' },
    { particles: '#00ff88', connections: '#00ff88', glow: 'rgba(0, 255, 136, 0.5)' },
    { particles: '#ffaa00', connections: '#ffaa00', glow: 'rgba(255, 170, 0, 0.5)' }
];

// Particle class
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.originalSpeedX = this.speedX;
        this.originalSpeedY = this.speedY;
    }

    update() {
        // Mouse interaction
        if (mouse.x && mouse.y) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.radius) {
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                const maxDistance = mouse.radius;
                const force = (maxDistance - distance) / maxDistance;
                const directionX = forceDirectionX * force * 3;
                const directionY = forceDirectionY * force * 3;

                this.speedX -= directionX;
                this.speedY -= directionY;
            }
        }

        // Apply gravity
        if (settings.gravity) {
            this.speedY += 0.1;
        }

        // Move particle
        this.x += this.speedX;
        this.y += this.speedY;

        // Friction
        this.speedX *= 0.98;
        this.speedY *= 0.98;

        // Return to original speed gradually
        this.speedX += (this.originalSpeedX - this.speedX) * 0.01;
        this.speedY += (this.originalSpeedY - this.speedY) * 0.01;

        // Bounce off walls
        if (this.x < 0 || this.x > canvas.width) {
            this.speedX *= -1;
            this.originalSpeedX *= -1;
            this.x = Math.max(0, Math.min(canvas.width, this.x));
        }
        if (this.y < 0 || this.y > canvas.height) {
            this.speedY *= -1;
            this.originalSpeedY *= -1;
            this.y = Math.max(0, Math.min(canvas.height, this.y));
        }
    }

    draw() {
        const theme = colorThemes[settings.colorTheme];

        // Glow effect
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = theme.glow;
        ctx.fill();

        // Particle
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = theme.particles;
        ctx.fill();
    }
}

// Create particle array
const particlesArray = [];
const numberOfParticles = 150;

function init() {
    particlesArray.length = 0;
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

// Connect particles
function connectParticles() {
    if (!settings.connect) return;

    const theme = colorThemes[settings.colorTheme];
    const maxDistance = 120;

    for (let i = 0; i < particlesArray.length; i++) {
        for (let j = i + 1; j < particlesArray.length; j++) {
            const dx = particlesArray[i].x - particlesArray[j].x;
            const dy = particlesArray[i].y - particlesArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < maxDistance) {
                const opacity = 1 - (distance / maxDistance);
                ctx.strokeStyle = theme.connections;
                ctx.globalAlpha = opacity * 0.3;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.stroke();
                ctx.globalAlpha = 1;
            }
        }
    }
}

// Animation loop
function animate() {
    ctx.fillStyle = 'rgba(10, 10, 30, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particlesArray.forEach(particle => {
        particle.update();
        particle.draw();
    });

    connectParticles();
    requestAnimationFrame(animate);
}

// Button controls
document.getElementById('toggleGravity').addEventListener('click', () => {
    settings.gravity = !settings.gravity;
    document.getElementById('toggleGravity').textContent =
        settings.gravity ? 'Gravity: ON' : 'Gravity: OFF';
});

document.getElementById('toggleConnect').addEventListener('click', () => {
    settings.connect = !settings.connect;
    document.getElementById('toggleConnect').textContent =
        settings.connect ? 'Connections: ON' : 'Connections: OFF';
});

document.getElementById('changeColor').addEventListener('click', () => {
    settings.colorTheme = (settings.colorTheme + 1) % colorThemes.length;
});

// Initialize and start animation
init();
animate();

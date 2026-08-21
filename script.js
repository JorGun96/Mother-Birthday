function cekPassword() {
    const input = document.getElementById('pwd-input').value;
    const password = '270677';

    if (input === password) {
        document.getElementById('password-screen').style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
        animatePetals();
    }else {
        document.getElementById('error-message').style.display = 'block';
    }
}

// CONFETTI/BUNGA //
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const emojis =['🌸', '💐', '🪷', '🌹', '🌷', '🌻', '🌼', '🌺', '🎴', '💮'];
const petals = [];

class Petal {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = -30;
        this.size = 16 + Math.random() * 10;
        this.speedX = (Math.random() - 0.5 )
        this.speedY = 1.5 + Math.random() * 2;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.05;
        this.emoji = emojis[Math.floor(Math.random() * emojis.length)];
    }

    update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotSpeed; 
    }

    draw(){
     ctx.save();
     ctx.translate(this.x, this.y);
     ctx.rotate(this.rotation);   
     ctx.font = this.size  + 'px serif';
     ctx.textAlign = 'center';
     ctx.textBaseline = 'middle';
     ctx.fillText(this.emoji, 0, 0);
     ctx.restore();
    }
}

function animatePetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (petals.length < 20) {
        petals.push(new Petal());
    }

    for (let i = petals.length - 1; i >= 0; i--){
        petals[i].update();
        petals[i].draw();
        if (petals[i].y > canvas.height + 40) {
            petals.splice(i, 1);
        }
    }

    requestAnimationFrame(animatePetals);
}


// === SCROLL ANIMATION GALERI ===
const fotoItems = document.querySelectorAll('.foto-item');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('muncul');
        }
    });
}, { threshold: 0.2 });

fotoItems.forEach(item => {
    observer.observe(item);
});


    
// PARTÍCULAS DE FONDO
function createParticles() {
  const container = document.getElementById('bgParticles');
  const symbols = ['🌸', '💐', '🌷', '♡', '✿', '❀', '💗'];

  for (let i = 0; i < 28; i++) {
    const p = document.createElement('span');
    p.classList.add('particle');
    p.textContent             = symbols[Math.floor(Math.random() * symbols.length)];
    p.style.left              = Math.random() * 100 + 'vw';
    p.style.top               = Math.random() * 100 + 'vh';
    p.style.fontSize          = (9 + Math.random() * 10) + 'px';
    p.style.animationDuration = (5 + Math.random() * 5) + 's';
    p.style.animationDelay    = (Math.random() * 7) + 's';
    container.appendChild(p);
  }
}

createParticles();

// ABRIR CARTA
document.getElementById('envelopeScreen').addEventListener('click', function () {
  this.style.opacity    = '0';
  this.style.transform  = 'scale(0.8)';
  this.style.transition = 'all 0.3s ease';

  setTimeout(() => {
    this.style.display = 'none';
    document.getElementById('letterContainer').style.display = 'block';
  }, 300);
});

// BOTÓN NO ESCAPA
let escapCount = 0;

function runAway() {
  const noBtn   = document.getElementById('noBtn');
  const buttons = document.getElementById('letterButtons');

  escapCount++;

  // Quita el transform inicial para mover con left/top
  noBtn.style.transform = 'none';
  noBtn.style.right     = 'auto';

  const containerW = buttons.offsetWidth;
  const containerH = buttons.offsetHeight;
  const btnW       = noBtn.offsetWidth;
  const btnH       = noBtn.offsetHeight;

  // Solo mitad derecha para nunca tapar el SÍ
  const minX    = Math.floor(containerW / 2);
  const maxX    = containerW - btnW - 8;
  const randomX = Math.floor(Math.random() * (maxX - minX)) + minX;
  const randomY = Math.floor(Math.random() * (containerH - btnH));

  noBtn.style.left = randomX + 'px';
  noBtn.style.top  = randomY + 'px';

  if (escapCount <= 5) {
    const yesBtn = document.getElementById('yesBtn');
    const fs     = parseFloat(getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (fs + 1.2) + 'px';
    yesBtn.style.padding  = (7 + escapCount) + 'px ' + (20 + escapCount * 2) + 'px';
  }
}

// BOTÓN SÍ
function handleYes() {
  const title = document.getElementById('letterTitle');
  const mama  = document.getElementById('letterMama');
  const btns  = document.getElementById('letterButtons');
  const final = document.getElementById('finalText');

  title.textContent    = '   ¡FElIZ DIA MAMA! 🌸';
  mama.textContent     = '❣️';
  mama.style.animation = 'none';
  mama.style.transform = 'scale(1.4)';
  btns.style.display   = 'none';
  final.style.display  = 'block';

  launchConfetti();
}

// BOTÓN NO (si lo atrapan)
function handleNo() {
  const noBtn = document.getElementById('noBtn');
  noBtn.textContent = '😅';
  setTimeout(() => {
    noBtn.textContent = 'No';
    runAway();
  }, 400);
}

// CONFETTI
function launchConfetti() {
  const emojis = ['🌸', '💐', '🌷', '💗', '✨', '🎀', '💝'];

  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const c            = document.createElement('span');
      c.classList.add('confetti-piece');
      c.textContent          = emojis[Math.floor(Math.random() * emojis.length)];
      c.style.left           = Math.random() * 100 + 'vw';
      c.style.animationDelay = Math.random() * 0.5 + 's';
      c.style.fontSize       = (14 + Math.random() * 14) + 'px';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 3000);
    }, i * 80);
  }
}
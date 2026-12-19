/* ==========================================================================
   Romantic Birthday Website - Shared Interactivity
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initFloatingHearts();
  initEnvelope();
  initFlipCards();
  initCakeCandles();
});

/* Mobile Navigation Toggle */
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });
}

/* Subtle Floating Hearts Background */
function initFloatingHearts() {
  const canvas = document.getElementById('hearts-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const hearts = Array.from({ length: 18 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: 8 + Math.random() * 12,
    speedY: 0.35 + Math.random() * 0.65,
    sway: Math.random() * Math.PI * 2,
    opacity: 0.12 + Math.random() * 0.22
  }));

  function drawHeart(x, y, size, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = `rgba(217, 93, 120, ${opacity})`;
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(0, topCurveHeight);
    ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
    ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 1.15, 0, size);
    ctx.bezierCurveTo(0, (size + topCurveHeight) / 1.15, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
    ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (const h of hearts) {
      h.y -= h.speedY;
      h.sway += 0.015;
      h.x += Math.sin(h.sway) * 0.4;
      if (h.y < -30) {
        h.y = height + 20;
        h.x = Math.random() * width;
      }
      drawHeart(h.x, h.y, h.size, h.opacity);
    }
    requestAnimationFrame(animate);
  }

  animate();
}

/* Love Letter Envelope Reveal */
function initEnvelope() {
  const closed = document.getElementById('envelope-closed');
  const paper = document.getElementById('letter-paper');
  if (!closed || !paper) return;

  closed.addEventListener('click', () => {
    closed.style.display = 'none';
    paper.classList.add('open');
  });
}

/* Reasons Flip Cards */
function initFlipCards() {
  const cards = document.querySelectorAll('.flip-card');
  cards.forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
  });
}

/* Birthday Cake Candles */
function initCakeCandles() {
  const candles = document.querySelectorAll('.candle-btn');
  const wishMsg = document.getElementById('wish-message');
  const relightBtn = document.getElementById('relight-btn');
  if (!candles.length || !wishMsg) return;

  const checkAllBlown = () => {
    const remaining = document.querySelectorAll('.candle-btn:not(.blown)').length;
    if (remaining === 0) {
      wishMsg.textContent = '🎉 Happy Birthday, my love! May every single wish come true! 💖';
    } else {
      wishMsg.textContent = `Tap each candle to blow it out (${remaining} left) ✨`;
    }
  };

  candles.forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.add('blown');
      btn.textContent = '💨';
      checkAllBlown();
    });
  });

  if (relightBtn) {
    relightBtn.addEventListener('click', () => {
      candles.forEach((btn) => {
        btn.classList.remove('blown');
        btn.textContent = '🕯️';
      });
      checkAllBlown();
    });
  }

  checkAllBlown();
}

// Array pertanyaan dengan jawaban yang berbeda
const questionsData = [
  {
    question: "ALLOOO, i have something for u 🎉, are u ready? ",
    options: ["ready ege", "siapp bgttsss!"]
  },
  {
    question: "Nopal, pilih ya mau kejutan kecil atau kejutan yang bikin gemes?",
    options: ["YANG GEMES", "GEMES BANGET‼️‼️"]
  },
  {
    question: "gemesnya yang bikin senyum tipis atau ngakak?",
    options: ["SENYUM LEBAR SAMPE NGAKAK", "NGAKAK SAMPE NANGIS🤏😘"]
  },
  {
    question: "spill sekarang atau nanti deg-degan dulu? 😲🫣",
    options: ["SEKARANG", "CEPETANNN SPILLLLL"]
  },

];

let currentQuestion = 0;
let selectedAnswers = [];
let musicPlaying = false;

// Initialize
function init() {
  createBackgroundParticles();
  createFloatingElements();
  initCanvas();
  updateProgress();
}

// Background particles
function createBackgroundParticles() {
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.width = Math.random() * 20 + 10 + 'px';
    particle.style.height = particle.style.width;
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.top = Math.random() * 100 + 'vh';
    particle.style.background = `rgba(128, 128, 128, ${Math.random() * 0.5 + 0.1})`;
    particle.style.animationDelay = Math.random() * 8 + 's';
    particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
    document.body.appendChild(particle);
  }
}

// Floating elements
function createFloatingElements() {
  const elements = ['🤍', '🌙', '⭐', '💫', '🌸', '🦋'];
  
  setInterval(() => {
    const element = document.createElement('div');
    element.className = 'floating-element';
    element.innerHTML = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = Math.random() * 100 + 'vh';
    element.style.fontSize = (Math.random() * 20 + 20) + 'px';
    element.style.animationDelay = Math.random() * 2 + 's';
    element.style.animationDuration = (Math.random() * 5 + 8) + 's';
    document.body.appendChild(element);
    
    setTimeout(() => {
      element.remove();
    }, 13000);
  }, 2000);
}

// Progress bar update
function updateProgress() {
  const progress = ((currentQuestion + 1) / questionsData.length) * 100;
  document.getElementById('progress-bar').style.width = progress + '%';
}

// Question progression
function nextQuestion(answerIndex) {
  const questionContainer = document.getElementById('question-container');
  const birthdayMessage = document.getElementById('birthday-message');
  
  // Save answer
  selectedAnswers.push(answerIndex);
  
  // Create heart explosion effect
  createHeartExplosion(event.target);
  
  // Add transition effect
  questionContainer.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
  questionContainer.style.transform = 'translateX(-100px) scale(0.9)';
  questionContainer.style.opacity = '0';
  
  setTimeout(() => {
    if (currentQuestion < questionsData.length - 1) {
      currentQuestion++;
      updateProgress();
      
      // Update content
      document.getElementById('question-counter').textContent = `${currentQuestion + 1} / ${questionsData.length}`;
      document.getElementById('question').textContent = questionsData[currentQuestion].question;
      
      // Update options
      const optionsContainer = document.getElementById('options');
      optionsContainer.innerHTML = questionsData[currentQuestion].options.map((option, index) => 
        `<button onclick="nextQuestion(${index})">${option}</button>`
      ).join('');
      
      // Reset transition
      questionContainer.style.transform = 'translateX(100px) scale(0.9)';
      setTimeout(() => {
        questionContainer.style.transform = 'translateX(0) scale(1)';
        questionContainer.style.opacity = '1';
      }, 50);
      
    } else {
      // Show birthday message
      questionContainer.style.display = 'none';
      birthdayMessage.classList.remove('hidden');
      birthdayMessage.style.opacity = '0';
      birthdayMessage.style.transform = 'translateY(50px) scale(0.9)';
      
      setTimeout(() => {
        birthdayMessage.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        birthdayMessage.style.opacity = '1';
        birthdayMessage.style.transform = 'translateY(0) scale(1)';
        startCelebration();
      }, 100);
    }
  }, 600);
}

// Heart explosion effect
function createHeartExplosion(element) {
  const rect = element.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  
  for (let i = 0; i < 12; i++) {
    const heart = document.createElement('div');
    heart.innerHTML = '🤍';
    heart.style.position = 'fixed';
    heart.style.left = centerX + 'px';
    heart.style.top = centerY + 'px';
    heart.style.fontSize = '20px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1000';
    
    const angle = (i / 12) * Math.PI * 2;
    const distance = 100;
    const targetX = centerX + Math.cos(angle) * distance;
    const targetY = centerY + Math.sin(angle) * distance;
    
    heart.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    document.body.appendChild(heart);
    
    setTimeout(() => {
      heart.style.left = targetX + 'px';
      heart.style.top = targetY + 'px';
      heart.style.opacity = '0';
      heart.style.transform = 'scale(2) rotate(360deg)';
    }, 50);
    
    setTimeout(() => {
      heart.remove();
    }, 850);
  }
}

// Canvas effects
function initCanvas() {
  const canvas = document.getElementById('effects-canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const particles = [];
  const colors = ['#333333', '#555555', '#808080', '#a0a0a0', '#cccccc'];
  
  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: canvas.height + 10,
      vx: (Math.random() - 0.5) * 4,
      vy: -Math.random() * 3 - 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 6 + 3,
      life: 1,
      decay: Math.random() * 0.01 + 0.005
    };
  }
  
  function updateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Add new particles
    if (Math.random() < 0.1) {
      particles.push(createParticle());
    }
    
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      
      if (p.life <= 0 || p.y < -10) {
        particles.splice(i, 1);
        continue;
      }
      
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    
    requestAnimationFrame(updateParticles);
  }
  
  updateParticles();
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// Start celebration
function startCelebration() {
  // Confetti burst
  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      createConfetti();
    }, i * 50);
  }
  
  // Update progress to 100%
  document.getElementById('progress-bar').style.width = '100%';
}

// Confetti function
function createConfetti() {
  const colors = ['#333333', '#555555', '#808080', '#ffffff', '#f8f8f8'];
  const confetti = document.createElement('div');
  confetti.style.position = 'fixed';
  confetti.style.left = Math.random() * 100 + 'vw';
  confetti.style.top = '-10px';
  confetti.style.width = '10px';
  confetti.style.height = '10px';
  confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
  confetti.style.zIndex = '1000';
  confetti.style.pointerEvents = 'none';
  confetti.style.borderRadius = '50%';
  
  document.body.appendChild(confetti);
  
  const duration = Math.random() * 3000 + 2000;
  const endX = Math.random() * 100;
  
  confetti.animate([
    { transform: 'translateY(0px) translateX(0px) rotate(0deg)', opacity: 1 },
    { transform: `translateY(${window.innerHeight + 100}px) translateX(${endX}px) rotate(720deg)`, opacity: 0 }
  ], {
    duration: duration,
    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  });
  
  setTimeout(() => {
    confetti.remove();
  }, duration);
}

// Heart rain effect
function createHeartRain() {
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.innerHTML = '🤍';
      heart.style.position = 'fixed';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.top = '-50px';
      heart.style.fontSize = '25px';
      heart.style.zIndex = '1000';
      heart.style.pointerEvents = 'none';
      
      document.body.appendChild(heart);
      
      heart.animate([
        { transform: 'translateY(0px) rotate(0deg)', opacity: 1 },
        { transform: `translateY(${window.innerHeight + 100}px) rotate(360deg)`, opacity: 0 }
      ], {
        duration: 3000,
        easing: 'ease-in'
      });
      
      setTimeout(() => {
        heart.remove();
      }, 3000);
    }, i * 100);
  }
}

// Music toggle
function toggleMusic() {
  const btn = document.getElementById('music-btn');
  musicPlaying = !musicPlaying;
  
  if (musicPlaying) {
    btn.innerHTML = '🔇 Matikan Musik';
    btn.style.background = 'linear-gradient(145deg, #666666, #333333)';
    
    // Create musical notes animation
    createMusicalNotes();
    
    // Start note interval
    window.musicInterval = setInterval(createMusicalNotes, 2000);
  } else {
    btn.innerHTML = '🎵 Nyalakan Musik Cinta';
    btn.style.background = 'linear-gradient(145deg, #333333, #1a1a1a)';
    
    if (window.musicInterval) {
      clearInterval(window.musicInterval);
    }
  }
}

// Musical notes animation
function createMusicalNotes() {
  const notes = ['🎵', '🎶', '♪', '♫'];
  
  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      const note = document.createElement('div');
      note.innerHTML = notes[Math.floor(Math.random() * notes.length)];
      note.style.position = 'fixed';
      note.style.left = Math.random() * 100 + 'vw';
      note.style.top = '100vh';
      note.style.fontSize = '30px';
      note.style.zIndex = '1000';
      note.style.pointerEvents = 'none';
      note.style.color = '#333333';
      
      document.body.appendChild(note);
      
      note.animate([
        { 
          transform: 'translateY(0px) scale(0.5) rotate(0deg)', 
          opacity: 0 
        },
        { 
          transform: 'translateY(-200px) scale(1) rotate(180deg)', 
          opacity: 1,
          offset: 0.3
        },
        { 
          transform: `translateY(-${window.innerHeight + 100}px) scale(0.8) rotate(360deg)`, 
          opacity: 0 
        }
      ], {
        duration: 4000,
        easing: 'ease-out'
      });
      
      setTimeout(() => {
        note.remove();
      }, 4000);
    }, i * 200);
  }
}

// Show love function
function showLove() {
  // Create love explosion
  const loveMessages = [
    "CEMANGAT YA PENDIDIKANNYA💥🧚",
    "AYO MAIN LAGI UNBOXING KADO‼️",
    "SELAMAT ULANG TAHUN🐐🐐",
    "GEMES KAN UCAPANNYA HIHIY🤩"
  ];
  
  const randomMessage = loveMessages[Math.floor(Math.random() * loveMessages.length)];
  
  // Show message with special effect
  const messageDiv = document.createElement('div');
  messageDiv.innerHTML = randomMessage;
  messageDiv.style.position = 'fixed';
  messageDiv.style.top = '50%';
  messageDiv.style.left = '50%';
  messageDiv.style.transform = 'translate(-50%, -50%)';
  messageDiv.style.background = 'linear-gradient(145deg, #333333, #555555)';
  messageDiv.style.color = 'white';
  messageDiv.style.padding = '30px 40px';
  messageDiv.style.borderRadius = '25px';
  messageDiv.style.fontSize = '1.5em';
  messageDiv.style.fontWeight = 'bold';
  messageDiv.style.zIndex = '10000';
  messageDiv.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
  messageDiv.style.textAlign = 'center';
  
  document.body.appendChild(messageDiv);
  
  // Animate message
  messageDiv.animate([
    { transform: 'translate(-50%, -50%) scale(0) rotate(-180deg)', opacity: 0 },
    { transform: 'translate(-50%, -50%) scale(1.1) rotate(0deg)', opacity: 1, offset: 0.8 },
    { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 }
  ], {
    duration: 800,
    easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
  });
  
  // Create love particle explosion
  createLoveExplosion();
  
  setTimeout(() => {
    messageDiv.animate([
      { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
      { transform: 'translate(-50%, -50%) scale(0)', opacity: 0 }
    ], {
      duration: 500,
      easing: 'ease-in'
    });
    
    setTimeout(() => {
      messageDiv.remove();
    }, 500);
  }, 3000);
}

// Love explosion effect
function createLoveExplosion() {
  const loveEmojis = ['🤍', '💫', '⭐', '🌙', '✨', '🌸', '🦋', '💭'];
  
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const emoji = document.createElement('div');
      emoji.innerHTML = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];
      emoji.style.position = 'fixed';
      emoji.style.left = '50%';
      emoji.style.top = '50%';
      emoji.style.fontSize = '25px';
      emoji.style.zIndex = '9999';
      emoji.style.pointerEvents = 'none';
      
      document.body.appendChild(emoji);
      
      const angle = (i / 30) * Math.PI * 2;
      const distance = 200 + Math.random() * 100;
      const targetX = 50 + Math.cos(angle) * (distance / window.innerWidth * 100);
      const targetY = 50 + Math.sin(angle) * (distance / window.innerHeight * 100);
      
      emoji.animate([
        { 
          left: '50%', 
          top: '50%', 
          transform: 'translate(-50%, -50%) scale(0) rotate(0deg)', 
          opacity: 1 
        },
        { 
          left: targetX + '%', 
          top: targetY + '%', 
          transform: 'translate(-50%, -50%) scale(1.5) rotate(720deg)', 
          opacity: 0.8,
          offset: 0.7
        },
        { 
          left: targetX + '%', 
          top: targetY + '%', 
          transform: 'translate(-50%, -50%) scale(0) rotate(1080deg)', 
          opacity: 0 
        }
      ], {
        duration: 2000,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      });
      
      setTimeout(() => {
        emoji.remove();
      }, 2000);
    }, i * 50);
  }
}

// Replay function
function replay() {
  const questionContainer = document.getElementById('question-container');
  const birthdayMessage = document.getElementById('birthday-message');
  
  // Reset variables
  currentQuestion = 0;
  selectedAnswers = [];
  musicPlaying = false;
  
  // Stop music interval
  if (window.musicInterval) {
    clearInterval(window.musicInterval);
  }
  
  // Reset progress
  document.getElementById('progress-bar').style.width = '20%';
  
  // Reset question content
  document.getElementById('question-counter').textContent = '1 / 5';
  document.getElementById('question').textContent = questionsData[0].question;
  document.getElementById('options').innerHTML = questionsData[0].options.map((option, index) => 
    `<button onclick="nextQuestion(${index})">${option}</button>`
  ).join('');
  
  // Reset music button
  const musicBtn = document.getElementById('music-btn');
  musicBtn.innerHTML = '🎵 Nyalakan Musik Cinta';
  musicBtn.style.background = 'linear-gradient(145deg, #333333, #1a1a1a)';
  
  // Show question, hide birthday message
  birthdayMessage.classList.add('hidden');
  questionContainer.style.display = 'block';
  questionContainer.style.opacity = '1';
  questionContainer.style.transform = 'translateX(0) scale(1)';
  
  // Create welcome back effect
  createWelcomeBackEffect();
}

// Welcome back effect
function createWelcomeBackEffect() {
  const welcomeElements = ['🎉', '🤍', '⭐', '🌸', '💫'];
  
  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const element = document.createElement('div');
      element.innerHTML = welcomeElements[Math.floor(Math.random() * welcomeElements.length)];
      element.style.position = 'fixed';
      element.style.left = Math.random() * 100 + 'vw';
      element.style.top = '-50px';
      element.style.fontSize = '30px';
      element.style.zIndex = '1000';
      element.style.pointerEvents = 'none';
      
      document.body.appendChild(element);
      
      element.animate([
        { transform: 'translateY(0px) rotate(0deg)', opacity: 0 },
        { transform: 'translateY(100px) rotate(180deg)', opacity: 1, offset: 0.2 },
        { transform: `translateY(${window.innerHeight + 100}px) rotate(360deg)`, opacity: 0 }
      ], {
        duration: 3000,
        easing: 'ease-out'
      });
      
      setTimeout(() => {
        element.remove();
      }, 3000);
    }, i * 100);
  }
}

// Click interaction for sparkles
document.addEventListener('click', (e) => {
  createClickSparkle(e.clientX, e.clientY);
});

function createClickSparkle(x, y) {
  const sparkles = ['⭐', '💫', '✨', '🌟'];
  
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const sparkle = document.createElement('div');
      sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
      sparkle.style.position = 'fixed';
      sparkle.style.left = x + 'px';
      sparkle.style.top = y + 'px';
      sparkle.style.pointerEvents = 'none';
      sparkle.style.zIndex = '1000';
      sparkle.style.fontSize = '20px';
      
      document.body.appendChild(sparkle);
      
      const angle = (i / 5) * Math.PI * 2;
      const distance = 50;
      const targetX = x + Math.cos(angle) * distance;
      const targetY = y + Math.sin(angle) * distance;
      
      sparkle.animate([
        { 
          left: x + 'px', 
          top: y + 'px', 
          transform: 'scale(0) rotate(0deg)', 
          opacity: 1 
        },
        { 
          left: targetX + 'px', 
          top: targetY + 'px', 
          transform: 'scale(1.5) rotate(180deg)', 
          opacity: 0.8,
          offset: 0.6
        },
        { 
          left: targetX + 'px', 
          top: targetY + 'px', 
          transform: 'scale(0) rotate(360deg)', 
          opacity: 0 
        }
      ], {
        duration: 800,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      });
      
      setTimeout(() => {
        sparkle.remove();
      }, 800);
    }, i * 100);
  }
}
// Modal Foto
function openModal(imgElement) {
  var modal = document.getElementById("photo-modal");
  var modalImg = document.getElementById("modal-img");
  var captionText = document.getElementById("caption");

  modal.style.display = "block";
  modalImg.src = imgElement.src;
  captionText.innerHTML = imgElement.alt;
}

function closeModal() {
  var modal = document.getElementById("photo-modal");
  modal.style.display = "none";
}


// Initialize everything when page loads
window.addEventListener('load', init);
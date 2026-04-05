document.addEventListener('DOMContentLoaded', function() {
  const floatContainer = document.getElementById('float-container');
  const messages = ['I love you Cynthia'];

  function createFloatingText() {
    const text = document.createElement('div');
    text.className = 'floating-text';
    text.textContent = messages[Math.floor(Math.random() * messages.length)];
    text.style.left = Math.random() * 100 + '%';
    text.style.animationDelay = Math.random() * 2 + 's';
    text.style.fontSize = (Math.random() * 2 + 1.5) + 'rem';
    floatContainer.appendChild(text);

    setTimeout(() => {
      if (floatContainer.contains(text)) {
        floatContainer.removeChild(text);
      }
    }, 3000);
  }

  function createHearts() {
    for (let i = 0; i < 80; i++) {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.textContent = '❤️';
      heart.style.left = Math.random() * 100 + '%';
      heart.style.top = Math.random() * 100 + '%';
      heart.style.fontSize = (Math.random() * 1.2 + 0.8) + 'rem';
      heart.style.animationDelay = Math.random() * 2 + 's';
      floatContainer.appendChild(heart);
    }
  }

  createHearts();
  setInterval(createFloatingText, 500);

  for (let i = 0; i < 8; i++) {
    setTimeout(createFloatingText, i * 150);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  setupTitleAnimation();
});

function setupTitleAnimation() {
  const title = document.getElementById('animated-title');
  const text = title.textContent.trim();
  title.textContent = ''; // Limpa o texto original

  // Cria os <span> para cada letra
  const spans = [];
  [...text].forEach((char) => {
    const span = document.createElement('span');
    span.textContent = char === ' ' ? '\u00A0' : char; // Preserva espaços se houver
    title.appendChild(span);
    spans.push(span);
  });

  // Tempos das animações (em segundos)
  const letterStaggerIn = 0.12;  // Atraso entre cada letra na entrada
  const letterStaggerOut = 0.08; // Atraso entre cada letra na saída
  const enterDuration = 0.8;     // Duração do efeito de entrada
  const exitDuration = 1.0;      // Duração do efeito de saída
  const holdTime = 3000;         // 3 segundos visível parado
  const intervalPause = 5000;    // 5 segundos de espera para repetir o ciclo

  // Tempo total necessário para todas as letras entrarem/saírem
  const totalEnterTime = (spans.length * letterStaggerIn + enterDuration) * 1000;
  const totalExitTime = (spans.length * letterStaggerOut + exitDuration) * 1000;

  function runCycle() {
    // 1. Limpa classes anteriores e oculta as letras
    spans.forEach((span) => {
      span.className = '';
      span.style.opacity = '0';
    });

    // Força reflow no navegador para reiniciar as animações CSS
    void title.offsetWidth;

    // 2. Animação de Entrada: Da esquerda para a direita girando
    spans.forEach((span, index) => {
      span.style.setProperty('--delay', `${index * letterStaggerIn}s`);
      span.classList.add('char-enter-left');
    });

    // 3. Após entrada completa + 3 segundos visível -> Inicia saída em onda para a direita
    setTimeout(() => {
      spans.forEach((span, index) => {
        span.style.setProperty('--delay', `${index * letterStaggerOut}s`);
        span.classList.add('char-wave-exit-right');
      });

      // 4. Após término da saída + 5 segundos de intervalo -> Repete o ciclo
      setTimeout(() => {
        runCycle();
      }, totalExitTime + intervalPause);

    }, totalEnterTime + holdTime);
  }

  // Inicia o primeiro ciclo
  runCycle();
}

/* Modal Funções */
function openModal(card) {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');
  
  const img = card.querySelector('.card-image');
  const title = card.querySelector('.card-title');

  modal.classList.add('active');
  modalImg.src = img.src;
  modalCaption.textContent = title.textContent;
}

function closeModal() {
  const modal = document.getElementById('imageModal');
  modal.classList.remove('active');
}
// download-js/scripts.js (final)
const btn = document.querySelector('button');
const inner = document.querySelector('.inner');
const status = document.querySelector('.prg1');
const bottom = document.querySelector('.bottom');

let intervalId = null;
let progress = 0;

if (btn) btn.addEventListener('click', startDownload);

function startDownload() {
  if (!btn || !inner || !status || !bottom) return;
  if (intervalId) return;

  resetProgress();
  status.textContent = 'Start Downloading...';
  const line = getOrCreateLine();

  // Random total duration between 2s and 6s
  const totalMs = randInt(2000, 6000);
  const tickMs = 40;
  const steps = Math.max(1, Math.floor(totalMs / tickMs));
  const stepInc = 100 / steps;

  btn.disabled = true;
  inner.classList.add('shimmer');

  intervalId = setInterval(() => {
    progress = Math.min(100, progress + stepInc);
    const display = Math.round(progress);
    line.textContent = `${display}% Downloaded`;
    inner.style.width = `${progress}%`;

    if (progress >= 100) finishDownload();
  }, tickMs);
}

function resetProgress() {
  progress = 0;
  inner.style.width = '0%';
}

function finishDownload() {
  clearInterval(intervalId);
  intervalId = null;
  inner.classList.remove('shimmer');
  status.textContent = 'Download Complete ✅';
  btn.disabled = false;
}

function getOrCreateLine() {
  let line = bottom.querySelector('.prg2');
  if (!line) {
    line = document.createElement('p');
    line.className = 'prg2';
    bottom.appendChild(line);
  }
  line.textContent = '0% Downloaded';
  return line;
}

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
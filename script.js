const TOTAL = 30;
const STORAGE_KEY = 'advent-opened';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const arr = raw ? JSON.parse(raw) : null;
    if (Array.isArray(arr) && arr.length === TOTAL) return arr;
  } catch (e) {}
  return Array(TOTAL).fill(false);
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function makeCell(day, opened, state) {
  const cell = document.createElement('div');
  cell.className = 'cell' + (opened ? ' opened' : '');
  cell.dataset.day = day;
  cell.innerHTML = `
    <div class="front">${day}</div>
    <div class="back"><img src="images/${day}.webp" alt="День ${day}"></div>
  `;
  cell.addEventListener('click', () => {
    if (cell.classList.contains('opened')) {
      cell.classList.remove('opened');
      state[day - 1] = false;
      saveState(state);
      closeModal();
      return;
    }
    cell.classList.add('opened');
    state[day - 1] = true;
    saveState(state);
    openModal(day);
  });
  return cell;
}

function render(state) {
  const walls = document.getElementById('walls');
  walls.innerHTML = '';
  for (let day = 1; day <= TOTAL; day++) {
    walls.appendChild(makeCell(day, state[day - 1], state));
  }
}

function init() {
  const state = loadState();
  render(state);
  for (let day = 1; day <= TOTAL; day++) {
    const img = new Image();
    img.src = `images/${day}.webp`;
  }
  const scene = document.querySelector('.scene');
  if (scene) scene.classList.add('ready');
}

/* --- Модальное окно --- */
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalClose = document.getElementById('modal-close');

function openModal(day) {
  if (!modal || !modalImg) return;
  modalImg.src = `images/${day}.webp`;
  modalImg.alt = `День ${day}`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  if (!modal || !modalImg) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  modalImg.src = '';
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

init();
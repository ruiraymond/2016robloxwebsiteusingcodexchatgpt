const games = [
  { title: 'Natural Disaster Survival', players: '12.3K players' },
  { title: 'Work at a Pizza Place', players: '8.5K players' },
  { title: 'Prison Life', players: '15.1K players' },
  { title: 'Hide and Seek Extreme', players: '6.2K players' },
  { title: 'Catalog Heaven', players: '3.1K players' },
  { title: 'Vehicle Simulator', players: '4.9K players' }
];

const gameGrid = document.getElementById('games-grid');
const modal = document.getElementById('auth-modal');
const modalTitle = document.getElementById('modal-title');
const authForm = document.getElementById('auth-form');
const authMessage = document.getElementById('auth-message');
const profileName = document.getElementById('profile-name');
let authMode = 'login';

games.forEach((game, index) => {
  const card = document.createElement('article');
  card.innerHTML = `
    <img src="assets/game-placeholder-${(index % 3) + 1}.svg" alt="${game.title} placeholder icon" />
    <div class="game-info">
      <h3 class="game-title">${game.title}</h3>
      <p class="game-meta">${game.players}</p>
    </div>
  `;
  gameGrid.appendChild(card);
});

function openModal(mode) {
  authMode = mode;
  modalTitle.textContent = mode === 'login' ? 'Login' : 'Register';
  authMessage.textContent = '';
  authForm.reset();
  modal.classList.remove('hidden');
}

document.getElementById('open-login').addEventListener('click', () => openModal('login'));
document.getElementById('open-register').addEventListener('click', () => openModal('register'));
document.getElementById('close-modal').addEventListener('click', () => modal.classList.add('hidden'));

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.classList.add('hidden');
  }
});

authForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;

  try {
    const response = await fetch(`/api/${authMode}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (!response.ok) {
      authMessage.textContent = data.error || 'Request failed.';
      authMessage.style.color = '#b91c1c';
      return;
    }

    authMessage.textContent = data.message;
    authMessage.style.color = '#166534';

    if (data.user?.username) {
      profileName.textContent = data.user.username;
    }

    if (authMode === 'login') {
      setTimeout(() => modal.classList.add('hidden'), 700);
    }
  } catch (error) {
    authMessage.textContent = 'Unable to connect to server.';
    authMessage.style.color = '#b91c1c';
  }
});

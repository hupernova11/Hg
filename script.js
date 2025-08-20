let players = [];
const joinBtn = document.getElementById('joinBtn');
const playersDiv = document.getElementById('players');
const startBtn = document.getElementById('startMatchBtn');
const deckSelect = document.getElementById('deckSelect');
const game = document.getElementById('game');

joinBtn.addEventListener('click', () => {
  if (players.length < 2) {
    players.push('플레이어 ' + (players.length + 1));
    updatePlayers();
  }
  if (players.length === 2) {
    startBtn.disabled = false;
  }
});

function updatePlayers() {
  playersDiv.innerHTML = players.join('<br>');
}

startBtn.addEventListener('click', () => {
  document.getElementById('lobby').classList.add('hidden');
  deckSelect.classList.remove('hidden');
});

document.querySelectorAll('.deckBtn').forEach(btn => {
  btn.addEventListener('click', () => {
    deckSelect.classList.add('hidden');
    game.classList.remove('hidden');
    document.getElementById('status').textContent =
      players.join(' vs ') + ' 매치 시작! 선택한 덱: ' + btn.textContent;
  });
});

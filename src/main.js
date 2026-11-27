// main frontend logic - mixed concerns, some duplication
let currentRoom = null;
let currentPlayer = null;
let pollInterval = null;

function showError(msg) {
  const el = document.getElementById('error-msg');
  if (!el) return;
  el.textContent = msg;
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 5000);
}

async function createRoom() {
  const game = document.getElementById('gameSelect').value || 'majority';
  const timer = document.getElementById('timerInput').value || 15;

  const res = await fetch('/api/room', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'create', game, timer: parseInt(timer) })
  });
  const data = await res.json();
  if (data.room) {
    currentRoom = data.room;
    showRoomScreen(data.code);
    startPolling(data.code);
  } else {
    showError('Failed to create room: ' + (data.error || 'unknown'));
  }
}

async function joinRoom() {
  const code = document.getElementById('codeInput').value;
  const nick = document.getElementById('nickInput').value;
  if (!code || !nick) return showError('Please fill in both room code and nickname');

  const res = await fetch('/api/room', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'join', code, nickname: nick })
  });
  const data = await res.json();
  if (data.player) {
    currentPlayer = data.player;
    currentRoom = { code };
    showGameScreen();
    startPolling(code);
  } else {
    showError(data.error || 'Join failed');
  }
}

function startPolling(code) {
  if (pollInterval) clearInterval(pollInterval);
  pollInterval = setInterval(async () => {
    try {
      const res = await fetch('/api/room?code=' + code);
      const data = await res.json();
      updateUI(data);
    } catch (e) {
      console.log('poll error', e);
    }
  }, 1200); // magic number
}

function updateUI(data) {
  // lots of direct DOM manipulation
  const scoreEl = document.getElementById('score');
  if (scoreEl && data.players) {
    let myScore = 0;
    data.players.forEach(p => {
      if (p.nickname === (currentPlayer && currentPlayer.nickname)) myScore = p.score || 0;
    });
    scoreEl.textContent = myScore;
  }
  // more updates would go here...
}

function showRoomScreen(code) {
  const setup = document.getElementById('setup');
  const room = document.getElementById('room');
  const roomCode = document.getElementById('roomCode');
  if (setup) setup.style.display = 'none';
  if (room) room.style.display = 'block';
  if (roomCode) roomCode.textContent = code;
}

function showGameScreen() {
  const setup = document.getElementById('setup');
  const game = document.getElementById('game');
  if (setup) setup.style.display = 'none';
  if (game) game.style.display = 'block';
}

// scoring helpers (duplicated logic possible)
function calculateMajorityScore(answers, myAnswer, timeTaken, maxTime) {
  // normalize somehow
  const norm = myAnswer.toLowerCase().replace(/[^a-z0-9]/g, '');
  let count = 0;
  answers.forEach(a => {
    if (a.toLowerCase().replace(/[^a-z0-9]/g, '') === norm) count++;
  });
  const isMajority = count >= Math.ceil(answers.length / 2);
  if (!isMajority) return 0;
  const speedBonus = Math.max(0, Math.floor((1 - timeTaken / maxTime) * 5));
  return 5 + speedBonus;
}

// dead code / old approach
function oldScoreCalc(ans) {
  // return ans.length > 3 ? 10 : 5;
  return 5;
}

document.getElementById('createBtn')?.addEventListener('click', createRoom);
document.getElementById('joinBtn')?.addEventListener('click', joinRoom);

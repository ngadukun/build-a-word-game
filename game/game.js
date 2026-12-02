/* Word Heist — a timed anagram vault-cracking word game.
   Self-contained: no network, no libraries, no external assets.
   Every word below was written fresh for this game, with its own clue. */
'use strict';

/* [word, clue] — short words (4-5 letters) for the early vaults. */
var WORDS_SHORT = [
  ['GOLD', 'The metal every thief dreams of stealing.'],
  ['LOCK', 'It keeps the vault door shut.'],
  ['SAFE', 'A steel box for valuables.'],
  ['CODE', 'Numbers and letters that open the vault.'],
  ['HEIST', 'A big, daring robbery.'],
  ['VAULT', 'A strong room where treasure is kept.'],
  ['MASK', 'A thief wears one to hide their face.'],
  ['PLAN', 'Every good heist starts with one.'],
  ['CREW', 'The team that pulls off the job.'],
  ['LOOT', 'What thieves carry away.'],
  ['GEM', 'A sparkling stone worth a fortune.'],
  ['COIN', 'Small round money, often gold.'],
  ['KEYS', 'They unlock doors — if you have the right one.'],
  ['DARK', 'Thieves prefer to work in it.'],
  ['MOON', 'It lights the night sky during a getaway.'],
  ['ROPE', 'Climb down the wall with it.'],
  ['ALARM', 'It screams when the vault is touched.'],
  ['LASER', 'Invisible beams guarding the treasure.'],
  ['GUARD', 'He patrols the museum at night.'],
  ['THIEF', 'One who steals.'],
  ['STEAL', 'Take something that is not yours.'],
  ['SNEAK', 'Move quietly, like a cat burglar.'],
  ['CRACK', 'Break open the safe code.'],
  ['HIDE', 'Keep the loot out of sight.'],
  ['RUN', 'What you do after the alarm sounds.'],
  ['FAST', 'A getaway driver must be this.'],
  ['NIGHT', 'When most heists happen.'],
  ['CASH', 'Paper money, the classic prize.'],
  ['JEWEL', 'A precious stone in a crown.'],
  ['PICK', 'Use a thin tool to open a lock.'],
  ['TRAP', 'A hidden device that catches intruders.'],
  ['CLUE', 'A hint that helps solve the puzzle.'],
  ['WORD', 'What this game is all about.'],
  ['PLAY', 'What you are doing right now.'],
  ['GAME', 'Word Heist is one of these.'],
  ['TIME', 'It runs out — hurry!'],
  ['SCORE', 'Points you earn for cracking vaults.'],
  ['PRIZE', 'What the best thief wins.'],
  ['MAP', 'It shows the way to the treasure.'],
  ['DOOR', 'Open it to reach the vault.'],
  ['WALL', 'Climb over it to get inside.'],
  ['ROOF', 'Sneak in through it.'],
  ['SHADOW', 'Where a thief hides.'],
  ['SILENT', 'Make no sound at all.'],
  ['QUICK', 'Be this, or get caught.'],
  ['SMART', 'A good thief is always this.'],
  ['BRAVE', 'You need to be this to rob a vault.'],
  ['LUCKY', 'Sometimes the alarm just does not go off.'],
  ['WINDOW', 'A quiet way into the house.']
];

/* Medium words (6-7 letters) for the middle vaults. */
var WORDS_MEDIUM = [
  ['ROBBER', 'One who takes what is not theirs.'],
  ['BURGLAR', 'A thief who breaks into houses.'],
  ['DIAMOND', 'The hardest gem, a thief’s dream.'],
  ['EMERALD', 'A green gem worth a fortune.'],
  ['SAPPHIRE', 'A blue gem fit for a crown.'],
  ['TREASURE', 'Riches hidden away, waiting to be found.'],
  ['FORTUNE', 'A great amount of wealth.'],
  ['MYSTERY', 'Something no one can explain.'],
  ['SHADOWS', 'Where thieves disappear.'],
  ['MIDNIGHT', 'The hour when the heist begins.'],
  ['GETAWAY', 'The escape after the job.'],
  ['DRIVER', 'They wait outside with the engine running.'],
  ['HACKER', 'They crack the vault’s computer.'],
  ['MASTER', 'The mind behind the perfect plan.'],
  ['SECRET', 'Something kept hidden from everyone.'],
  ['PUZZLE', 'A game that makes you think.'],
  ['LETTER', 'One piece of a word.'],
  ['ANAGRAM', 'A word with its letters mixed up.'],
  ['SCRAMBLE', 'Mix the letters up!'],
  ['LOCKED', 'Shut tight, needing a key.'],
  ['HIDDEN', 'Out of sight, waiting to be found.'],
  ['GOLDEN', 'Made of gold, or the colour of it.'],
  ['SILVER', 'A pale precious metal.'],
  ['COPPER', 'A reddish metal used in coins.'],
  ['PEARL', 'A gem found inside an oyster.'],
  ['CRYSTAL', 'Clear, sparkling mineral.'],
  ['CROWN', 'It sits on a king’s head — and in the vault.'],
  ['PALACE', 'A grand home for kings.'],
  ['MUSEUM', 'Where treasures are displayed — and stolen.'],
  ['CASINO', 'Chips, cards and a vault full of cash.'],
  ['TUNNEL', 'Dig under the wall to get in.'],
  ['LADDER', 'Climb up to the window with it.'],
  ['DISGUISE', 'A fake moustache helps you blend in.'],
  ['WHISPER', 'Speak very, very quietly.'],
  ['BACKPACK', 'Carry the loot out in it.'],
  ['CAMERA', 'It watches every corridor.'],
  ['SENSOR', 'It feels movement and sounds the alarm.'],
  ['KEYPAD', 'Type the code here to open the door.'],
  ['SAFEHOUSE', 'Where thieves hide after the job.'],
  ['LOOKOUT', 'They watch the street and warn the crew.'],
  ['FLASHLIGHT', 'It cuts through the dark vault.'],
  ['COMBINATION', 'The secret numbers of the safe.']
];

/* Long words (8+ letters) for the late vaults and Laser Grids. */
var WORDS_LONG = [
  ['BURGLARY', 'Breaking in to steal.'],
  ['MASTERPIECE', 'A priceless painting worth stealing.'],
  ['COLLECTION', 'A set of rare, valuable things.'],
  ['EXHIBITION', 'A public display of treasures.'],
  ['SECURITY', 'Guards, cameras and alarms together.'],
  ['INFILTRATE', 'Sneak into a place unnoticed.'],
  ['ESCAPE', 'Get away before the police arrive.'],
  ['ADVENTURE', 'An exciting, risky undertaking.'],
  ['DANGEROUS', 'Full of risk — like any good heist.'],
  ['STEALTHY', 'Moving so quietly no one notices.'],
  ['MOONLIGHT', 'Light from the moon on a dark night.'],
  ['BLACKOUT', 'When all the lights go out — perfect timing.'],
  ['COUNTDOWN', 'The seconds ticking before the alarm.'],
  ['PASSWORD', 'A secret word that opens the door.'],
  ['FINGERPRINT', 'The mark a thief must never leave.'],
  ['MASTERPLAN', 'The perfect scheme, step by step.'],
  ['CODEBREAKER', 'One who cracks secret codes.'],
  ['SAFECRACKER', 'A specialist in opening vaults.'],
  ['PICKPOCKET', 'A thief who steals from pockets.'],
  ['CATBURGLAR', 'A thief who climbs in through windows.'],
  ['MASTERTHIEF', 'The best thief of them all.'],
  ['FORTRESS', 'A strong place that is hard to enter.'],
  ['UNDERGROUND', 'Below the surface, where tunnels run.'],
  ['SECRETAGENT', 'A spy with a licence to sneak.'],
  ['NIGHTWATCH', 'The guard who walks the halls at night.'],
  ['LASERGRID', 'Beams of light guarding the treasure.'],
  ['VAULTDOOR', 'The heavy steel door of the vault.'],
  ['JEWELTHIEF', 'A thief who steals precious gems.'],
  ['GOLDRUSH', 'A rush to find gold.'],
  ['BLACKMARKET', 'Where stolen goods are sold.'],
  ['UNDERCOVER', 'Working in secret, in disguise.'],
  ['STAKEOUT', 'Watching a place before the job.'],
  ['LOCKSMITH', 'One who makes and opens locks.'],
  ['MASTERKEY', 'A key that opens every lock.'],
  ['HIDEOUT', 'A secret place to hide.'],
  ['PAYDAY', 'The day the crew splits the loot.'],
  ['DOUBLECROSS', 'Betray your own crew.'],
  ['INSIDEJOB', 'A robbery helped from within.'],
  ['SMOKESCREEN', 'A cloud that hides your escape.'],
  ['CLEANGETAWAY', 'A perfect escape with no trace.']
];

var BEST_KEY = 'wordheist.best';

/* ---- game state ---- */
var state = {
  score: 0, streak: 0, bestStreak: 0, vault: 0, cracked: 0,
  best: 0, timeLeft: 0, timeMax: 1, timer: null,
  answer: '', gridAnswer: '', picked: [], running: false, usedWords: []
};

function $(id) { return document.getElementById(id); }

function loadBest() {
  try { state.best = parseInt(localStorage.getItem(BEST_KEY) || '0', 10) || 0; }
  catch (e) { state.best = 0; }
}
function saveBest() {
  try { localStorage.setItem(BEST_KEY, String(state.best)); } catch (e) { /* private mode */ }
}
function combo() { return Math.min(5, 1 + Math.floor(state.streak / 3)); }
function shuffle(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function scramble(word) {
  var letters = word.split('');
  var out = word;
  var tries = 0;
  while (out === word && tries < 20) { out = shuffle(letters).join(''); tries++; }
  return out;
}
function pickWord() {
  var pool;
  if (state.vault <= 4) pool = WORDS_SHORT;
  else if (state.vault <= 9) pool = WORDS_SHORT.concat(WORDS_MEDIUM);
  else pool = WORDS_MEDIUM.concat(WORDS_LONG);
  var fresh = pool.filter(function (w) { return state.usedWords.indexOf(w[0]) < 0; });
  if (!fresh.length) { state.usedWords = []; fresh = pool; }
  var w = fresh[Math.floor(Math.random() * fresh.length)];
  state.usedWords.push(w[0]);
  return w;
}
function show(id, on) { $(id).classList.toggle('hidden', !on); }
function feedback(msg, kind) {
  var f = $('feedback');
  f.textContent = msg;
  f.className = kind || 'info';
}
function renderHud() {
  $('hud-score').textContent = state.score;
  $('hud-streak').textContent = state.streak;
  $('hud-combo').textContent = combo();
  $('hud-vault').textContent = Math.max(1, state.vault);
  $('hud-best').textContent = state.best;
}
function renderTimer() {
  var pct = Math.max(0, (state.timeLeft / state.timeMax) * 100);
  var fill = $('timerfill');
  fill.style.width = pct + '%';
  fill.classList.toggle('low', state.timeLeft <= 5);
}
function stopTimer() { if (state.timer) { clearInterval(state.timer); state.timer = null; } }
function startTimer(seconds, onTimeout) {
  stopTimer();
  state.timeMax = seconds;
  state.timeLeft = seconds;
  renderTimer();
  state.timer = setInterval(function () {
    state.timeLeft -= 0.1;
    renderTimer();
    if (state.timeLeft <= 0) { stopTimer(); onTimeout(); }
  }, 100);
}

/* ---- anagram rounds ---- */
function nextVault() {
  state.vault++;
  renderHud();
  if (state.vault % 5 === 0) { startGridRound(); return; }
  var w = pickWord();
  state.answer = w[0];
  $('round-label').textContent = 'Vault ' + state.vault + ' — crack the code';
  $('vault-code').textContent = scramble(w[0]);
  $('clue').textContent = 'Clue: ' + w[1];
  show('anagram-area', true);
  show('grid-area', false);
  var guess = $('guess');
  guess.value = '';
  guess.disabled = false;
  guess.focus();
  feedback('', 'info');
  var seconds = Math.max(12, 32 - state.vault);
  startTimer(seconds, gameOver);
}

function crackGuess() {
  if (!state.running) return;
  var g = $('guess').value.trim().toUpperCase();
  if (!g) { feedback('Type a guess first — the vault is waiting.', 'info'); return; }
  if (g === state.answer) {
    var base = state.answer.length * 10;
    var timeBonus = Math.round(state.timeLeft) * 2;
    var points = (base + timeBonus) * combo();
    state.score += points;
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.cracked++;
    feedback('CRACKED! +' + points + ' pts — ' + state.answer + ' was the code. ' +
      (state.streak >= 2 ? 'Streak x' + state.streak + ', combo x' + combo() + '!' : 'The loot is yours.'), 'good');
    $('guess').disabled = true;
    stopTimer();
    renderHud();
    setTimeout(nextVault, 1400);
  } else {
    state.streak = 0;
    state.timeLeft = Math.max(0.1, state.timeLeft - 3);
    renderTimer();
    renderHud();
    feedback('Wrong code! −3s and your streak is gone. The clue still stands — try again.', 'bad');
    $('guess').select();
  }
}

/* ---- Laser Grid rounds (every 5th vault) ---- */
function startGridRound() {
  var w = pickWord();
  state.gridAnswer = w[0];
  state.picked = [];
  $('round-label').textContent = 'Vault ' + state.vault + ' — LASER GRID';
  $('grid-clue').textContent = 'Find the hidden word in the grid. Clue: ' + w[1] +
    ' (' + w[0].length + ' letters)';
  show('anagram-area', false);
  show('grid-area', true);
  $('pickedword').textContent = '';
  feedback('Click the hidden word’s letters in order — the lasers are watching.', 'info');
  buildGrid(w[0]);
  startTimer(45, gameOver);
}

function buildGrid(word) {
  var size = 5;
  var cells = new Array(size * size);
  var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (var i = 0; i < cells.length; i++) cells[i] = letters[Math.floor(Math.random() * 26)];
  var dirs = [[1, 0], [0, 1], [1, 1]];
  var d = dirs[Math.floor(Math.random() * dirs.length)];
  var maxR = size - 1 - d[0] * (word.length - 1);
  var maxC = size - 1 - d[1] * (word.length - 1);
  var r0 = Math.floor(Math.random() * (maxR + 1));
  var c0 = Math.floor(Math.random() * (maxC + 1));
  var path = [];
  for (var k = 0; k < word.length; k++) {
    var idx = (r0 + d[0] * k) * size + (c0 + d[1] * k);
    cells[idx] = word[k];
    path.push(idx);
  }
  var grid = $('grid');
  grid.innerHTML = '';
  cells.forEach(function (ch, idx) {
    var cell = document.createElement('div');
    cell.className = 'cell';
    cell.textContent = ch;
    cell.dataset.idx = idx;
    cell.addEventListener('click', function () { pickCell(cell, idx, path); });
    grid.appendChild(cell);
  });
}

function pickCell(cell, idx, path) {
  if (!state.running || cell.classList.contains('picked')) return;
  var pos = state.picked.length;
  if (path[pos] === idx) {
    cell.classList.add('picked');
    state.picked.push(idx);
    $('pickedword').textContent = state.picked.map(function (i) {
      return document.querySelector('.cell[data-idx="' + i + '"]').textContent;
    }).join('');
    if (state.picked.length === state.gridAnswer.length) crackGrid();
  } else {
    cell.classList.add('wrong');
    setTimeout(function () { cell.classList.remove('wrong'); }, 400);
    state.streak = 0;
    state.timeLeft = Math.max(0.1, state.timeLeft - 3);
    renderTimer();
    renderHud();
    feedback('ZAP! Wrong tile — the lasers cost you 3 seconds.', 'bad');
  }
}

function crackGrid() {
  var base = state.gridAnswer.length * 15;
  var timeBonus = Math.round(state.timeLeft) * 2;
  var points = (base + timeBonus) * combo();
  state.score += points;
  state.streak++;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.cracked++;
  feedback('LASER GRID CRACKED! +' + points + ' pts — ' + state.gridAnswer +
    ' slipped past the beams. Combo x' + combo() + '!', 'good');
  stopTimer();
  renderHud();
  setTimeout(nextVault, 1600);
}

function clearPick() {
  state.picked = [];
  $('pickedword').textContent = '';
  var cells = document.querySelectorAll('.cell.picked');
  for (var i = 0; i < cells.length; i++) cells[i].classList.remove('picked');
}

/* ---- run lifecycle ---- */
function startGame() {
  loadBest();
  state.score = 0; state.streak = 0; state.bestStreak = 0;
  state.vault = 0; state.cracked = 0; state.usedWords = [];
  state.running = true;
  show('screen-start', false);
  show('screen-over', false);
  show('screen-game', true);
  renderHud();
  nextVault();
}

function gameOver() {
  state.running = false;
  stopTimer();
  var newBest = state.score > state.best;
  if (newBest) { state.best = state.score; saveBest(); }
  $('over-title').textContent = newBest ? 'CLEAN GETAWAY!' : 'CAUGHT!';
  $('over-text').textContent = newBest
    ? 'You slipped away with the biggest haul this page has ever seen.'
    : 'The alarm caught you mid-vault. The crew will bail you out — try again.';
  $('over-vaults').textContent = state.cracked;
  $('over-beststreak').textContent = state.bestStreak;
  $('over-score').textContent = state.score;
  $('over-best').textContent = newBest
    ? 'NEW BEST SCORE! The old record is history.'
    : 'Best score on this page: ' + state.best;
  show('screen-game', false);
  show('screen-over', true);
}

function quitRun() { if (state.running) { state.score = Math.max(0, state.score); gameOver(); } }

/* ---- wiring ---- */
$('btn-start').addEventListener('click', startGame);
$('btn-again').addEventListener('click', startGame);
$('btn-guess').addEventListener('click', crackGuess);
$('btn-grid-check').addEventListener('click', function () {
  if (state.picked.length === state.gridAnswer.length) crackGrid();
  else feedback('Not yet — pick ' + state.gridAnswer.length + ' letters in order.', 'info');
});
$('btn-grid-clear').addEventListener('click', clearPick);
$('btn-quit').addEventListener('click', quitRun);
$('btn-skip').addEventListener('click', function () {
  if (!state.running) return;
  state.timeLeft = Math.max(0.1, state.timeLeft - 5);
  state.streak = 0;
  renderTimer(); renderHud();
  feedback('Vault skipped — the crew moved on. −5s.', 'bad');
  stopTimer();
  setTimeout(nextVault, 600);
});
$('guess').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') crackGuess();
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && state.running && !$('grid-area').classList.contains('hidden')) clearPick();
});

loadBest();
$('best-line').textContent = state.best > 0 ? 'Best score on this page: ' + state.best : 'No heists yet — the vaults are waiting.';

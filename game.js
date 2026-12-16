// 家家藝術外燴團隊 - 關主翻牌對對碰小遊戲 (game.js)
// 玩法：每回合關主翻出一張辦桌手路菜牌，玩家從下方蓋著的牌中翻牌，與關主翻到一樣的即可得分！

const FALLBACK_BANDO_FLIP_DISHES = [
  { id: 'flip_pork', name: '塊狀豬腳麵線', icon: '🍖', course: '第1道・冷盤', note: '老滷慢火燉煮・添福添壽' },
  { id: 'flip_soup', name: '古早味魚翅肉羹', icon: '🍲', course: '第2道・海鮮羹品', note: '扁魚高湯提香・圓滿富足' },
  { id: 'flip_fish', name: '清蒸活石斑', icon: '🐟', course: '第4道・大海鮮魚', note: '樹子破布子清蒸・年年有餘' },
  { id: 'flip_chicken', name: '藥膳雞湯', icon: '🐓', course: '第6道・藥膳全雞', note: '溫潤滋補・元氣滿滿' },
  { id: 'flip_rice', name: '鰻魚油飯', icon: '🍚', course: '第3道・傳統米糕', note: '蒲燒鰻魚鋪滿・步步高升' },
  { id: 'flip_sweet', name: '冰品', icon: '🍨', course: '第12道・甜品', note: '沁涼收尾・圓滿甜蜜' }
];

const BANDO_FLIP_HIGHSCORE_KEY = 'ashui_bando_flip_highscore_v1';

function getBanquetFlipDishes() {
  if (typeof MENU_CATEGORIES !== 'undefined' && Array.isArray(MENU_CATEGORIES) && MENU_CATEGORIES.length > 0) {
    const dishes = [];
    MENU_CATEGORIES.forEach(cat => {
      if (!cat || !Array.isArray(cat.dishes)) return;
      cat.dishes.forEach(d => {
        if (!d || !d.name) return;
        const shortNote = String(d.desc || '').split('。')[0] || (cat.auspicious || '辦桌手路菜');
        dishes.push({
          id: d.id,
          name: d.name,
          icon: d.artSymbol || cat.icon || '🍽️',
          course: `${cat.step || ''}・${cat.title || ''}`.replace(/^・|・$/g, ''),
          note: shortNote
        });
      });
    });
    if (dishes.length >= 2) {
      return dishes;
    }
  }
  return FALLBACK_BANDO_FLIP_DISHES;
}

const initialFlipPool = getBanquetFlipDishes();

const flipGameState = {
  status: 'idle', // 'idle' | 'playing' | 'finished'
  timeLeft: 30,
  score: 0,
  streak: 0,
  maxStreak: 0,
  matchedCount: 0,
  bestScore: 0,
  hostCard: initialFlipPool[0],
  playerDeck: [],
  revealedIndex: null,
  isResolving: false,
  lastFeedback: '按下「開始翻牌」挑戰關主吧！',
  lastFeedbackTone: 'neutral' // 'neutral' | 'ok' | 'err'
};

let flipGameTimerId = null;
let flipRoundTimeoutId = null;

function loadFlipHighScore() {
  try {
    const raw = parseInt(localStorage.getItem(BANDO_FLIP_HIGHSCORE_KEY), 10);
    if (!Number.isNaN(raw) && raw > 0) {
      flipGameState.bestScore = raw;
    }
  } catch (err) {
    console.warn(err);
  }
}

function saveFlipHighScore(score) {
  try {
    localStorage.setItem(BANDO_FLIP_HIGHSCORE_KEY, String(score));
  } catch (err) {
    console.warn(err);
  }
}

function stopFlipGameTimers() {
  if (flipGameTimerId) {
    clearInterval(flipGameTimerId);
    flipGameTimerId = null;
  }
  if (flipRoundTimeoutId) {
    clearTimeout(flipRoundTimeoutId);
    flipRoundTimeoutId = null;
  }
}

function shuffleFlipArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function setupFlipRound(excludeHostId = '') {
  const pool = getBanquetFlipDishes();
  const candidates = pool.filter(d => d.id !== excludeHostId);
  const hostPool = candidates.length > 0 ? candidates : pool;
  const hostCard = hostPool[Math.floor(Math.random() * hostPool.length)];

  const maxDistractors = Math.min(5, Math.max(0, pool.length - 1));
  const otherDishes = shuffleFlipArray(
    pool.filter(d => d.id !== hostCard.id)
  ).slice(0, maxDistractors);

  const deck = shuffleFlipArray([hostCard, ...otherDishes]);

  flipGameState.hostCard = hostCard;
  flipGameState.playerDeck = deck;
  flipGameState.revealedIndex = null;
  flipGameState.isResolving = false;
}

function startFlipMatchGame() {
  stopFlipGameTimers();
  loadFlipHighScore();

  flipGameState.status = 'playing';
  flipGameState.timeLeft = 30;
  flipGameState.score = 0;
  flipGameState.streak = 0;
  flipGameState.maxStreak = 0;
  flipGameState.matchedCount = 0;
  flipGameState.lastFeedback = '關主已翻牌！請從下方挑一張翻開，跟關主一樣就得分！';
  flipGameState.lastFeedbackTone = 'neutral';

  setupFlipRound('');
  renderFlipGameUI();

  flipGameTimerId = setInterval(() => {
    if (flipGameState.status !== 'playing') return;
    flipGameState.timeLeft -= 1;
    if (flipGameState.timeLeft <= 0) {
      flipGameState.timeLeft = 0;
      flipGameState.status = 'finished';
      flipGameState.isResolving = false;
      stopFlipGameTimers();
      if (flipGameState.score > flipGameState.bestScore) {
        flipGameState.bestScore = flipGameState.score;
        saveFlipHighScore(flipGameState.bestScore);
      }
      renderFlipGameUI();
      return;
    }
    renderFlipGameUI();
  }, 1000);
}

function flipPlayerCard(index) {
  if (flipGameState.status !== 'playing' || flipGameState.isResolving) return;
  if (index < 0 || index >= flipGameState.playerDeck.length) return;

  const pickedCard = flipGameState.playerDeck[index];
  const hostCard = flipGameState.hostCard;

  flipGameState.revealedIndex = index;
  flipGameState.isResolving = true;

  if (pickedCard.id === hostCard.id) {
    flipGameState.streak += 1;
    flipGameState.matchedCount += 1;
    if (flipGameState.streak > flipGameState.maxStreak) {
      flipGameState.maxStreak = flipGameState.streak;
    }

    const streakBonus = Math.max(0, (flipGameState.streak - 1) * 5);
    const gained = 15 + streakBonus;
    flipGameState.score += gained;
    flipGameState.lastFeedback = streakBonus > 0
      ? `跟關主翻到一樣的「${pickedCard.name}」了！+${gained} 分（${flipGameState.streak} 連勝）`
      : `跟關主翻到一樣的「${pickedCard.name}」了！+${gained} 分`;
    flipGameState.lastFeedbackTone = 'ok';

    if (flipGameState.score > flipGameState.bestScore) {
      flipGameState.bestScore = flipGameState.score;
      saveFlipHighScore(flipGameState.bestScore);
    }
  } else {
    flipGameState.streak = 0;
    flipGameState.lastFeedback = `你翻到「${pickedCard.name}」，關主是「${hostCard.name}」，再接再厲！`;
    flipGameState.lastFeedbackTone = 'err';
  }

  renderFlipGameUI();

  if (flipRoundTimeoutId) clearTimeout(flipRoundTimeoutId);
  flipRoundTimeoutId = setTimeout(() => {
    if (flipGameState.status !== 'playing') return;
    setupFlipRound(hostCard.id);
    flipGameState.lastFeedback = '新回合開始！請翻牌與關主比對';
    flipGameState.lastFeedbackTone = 'neutral';
    renderFlipGameUI();
  }, 750);
}

function escapeFlipGameText(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function backToMenuFromFlipGame() {
  stopFlipGameTimers();
  if (typeof switchTab === 'function') {
    const nextTab = (typeof appState !== 'undefined' && appState.serviceMode === 'frozen')
      ? 'mode_options'
      : 'menu_select';
    switchTab(nextTab);
  }
}

function buildFlipMatchGameHTML() {
  loadFlipHighScore();
  const s = flipGameState;
  const host = s.hostCard;

  const feedbackClass = s.lastFeedbackTone === 'ok'
    ? 'text-bando-jade'
    : s.lastFeedbackTone === 'err'
      ? 'text-bando-red'
      : 'text-bando-muted';

  return `
    <div class="max-w-3xl mx-auto space-y-5 tab-fade-in">
      <div class="flex flex-wrap items-end justify-between gap-2 pb-3 border-b border-bando-gold/30">
        <div>
          <p class="text-xs font-bold tracking-wider text-bando-red uppercase">辦桌翻牌小遊戲</p>
          <h2 class="font-serif text-2xl sm:text-3xl font-black text-bando-ink mt-1">關主翻牌對對碰</h2>
          <p class="text-xs sm:text-sm text-bando-muted mt-0.5">30 秒限時挑戰！看看關主翻出哪道一桌好料手路菜，從下方翻牌只要一樣就得分。</p>
        </div>
        <div class="text-right">
          <span class="text-xs text-bando-muted block">最高紀錄</span>
          <span class="font-serif font-black text-xl text-bando-gold">${s.bestScore} 分</span>
        </div>
      </div>

      <div class="surface-blend rounded-3xl p-5 sm:p-6 space-y-5">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div class="rounded-2xl bg-white/85 border border-bando-gold/25 p-3">
            <div class="text-xs text-bando-muted">剩餘時間</div>
            <div class="font-serif font-black text-xl sm:text-2xl ${s.timeLeft <= 8 && s.status === 'playing' ? 'text-bando-red' : 'text-bando-ink'}">${s.timeLeft}s</div>
          </div>
          <div class="rounded-2xl bg-white/85 border border-bando-gold/25 p-3">
            <div class="text-xs text-bando-muted">目前得分</div>
            <div class="font-serif font-black text-xl sm:text-2xl text-bando-red">${s.score}</div>
          </div>
          <div class="rounded-2xl bg-white/85 border border-bando-gold/25 p-3">
            <div class="text-xs text-bando-muted">連續命中</div>
            <div class="font-serif font-black text-xl sm:text-2xl text-bando-jade">${s.streak} 連勝</div>
          </div>
          <div class="rounded-2xl bg-white/85 border border-bando-gold/25 p-3">
            <div class="text-xs text-bando-muted">成功對中</div>
            <div class="font-serif font-black text-xl sm:text-2xl text-bando-ink">${s.matchedCount} 次</div>
          </div>
        </div>

        ${s.status === 'idle' ? `
          <div class="text-center py-7 space-y-4">
            <div class="text-5xl">🃏</div>
            <h3 class="font-serif text-xl font-black text-bando-ink">跟關主翻出一樣的手路菜就得分！</h3>
            <p class="text-xs sm:text-sm text-bando-muted max-w-md mx-auto leading-relaxed">
              每回合關主會亮出一張一桌好料手路菜牌，請在 <strong>30 秒</strong> 內從下方蓋著的牌中點選翻開；只要跟關主翻到一樣的菜色就能得分並累積連勝！
            </p>
            <div class="pt-1 flex flex-wrap items-center justify-center gap-3">
              <button type="button" onclick="startFlipMatchGame()"
                class="px-7 py-3 rounded-xl bg-bando-red hover:bg-bando-darkRed text-white font-serif font-bold text-base shadow cursor-pointer">
                開始翻牌
              </button>
              <button type="button" onclick="backToMenuFromFlipGame()"
                class="px-5 py-3 rounded-xl bg-white hover:bg-amber-50 text-bando-ink border border-bando-gold/40 font-bold text-sm cursor-pointer">
                前往選菜 →
              </button>
            </div>
          </div>
        ` : ''}

        ${s.status === 'playing' ? `
          <div class="space-y-5">
            <div class="rounded-2xl bg-bando-paper border border-bando-gold/40 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div class="flex items-center gap-4">
                <div class="w-20 h-24 rounded-2xl bg-gradient-to-b from-bando-red to-bando-darkRed border-2 border-bando-lightGold text-white flex flex-col items-center justify-center shadow-md shrink-0">
                  <span class="text-3xl my-0.5">${host.icon}</span>
                  <span class="text-[11px] font-serif font-black px-1 text-center leading-tight">${escapeFlipGameText(host.name)}</span>
                </div>
                <div class="space-y-1">
                  <div class="text-[11px] font-bold text-bando-red">${escapeFlipGameText(host.course || '')}</div>
                  <div class="font-serif text-xl sm:text-2xl font-black text-bando-ink">
                    關主翻到：${escapeFlipGameText(host.name)}
                  </div>
                  <div class="text-xs text-bando-muted">${escapeFlipGameText(host.note)}</div>
                </div>
              </div>
              <div class="text-xs sm:text-sm font-bold text-center sm:text-right ${feedbackClass}">
                ${escapeFlipGameText(s.lastFeedback)}
              </div>
            </div>

            <div class="space-y-2">
              <div class="text-xs font-bold text-bando-darkRed">請點選下方一張蓋牌翻開（與關主一樣即得分）：</div>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                ${s.playerDeck.map((card, idx) => {
                  const isRevealed = s.revealedIndex === idx;
                  const isMatch = isRevealed && card.id === host.id;
                  const isMiss = isRevealed && card.id !== host.id;

                  if (!isRevealed) {
                    return `
                      <button type="button" ${s.isResolving ? 'disabled' : ''} onclick="flipPlayerCard(${idx})"
                        class="h-28 rounded-2xl bg-gradient-to-br from-bando-deepRed via-bando-red to-bando-darkRed hover:brightness-110 active:scale-[0.98] border-2 border-bando-lightGold/80 text-amber-100 flex flex-col items-center justify-center gap-1 shadow-sm transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
                        <span class="text-2xl">🂠</span>
                        <span class="font-serif font-black text-sm tracking-wider">第 ${idx + 1} 張・點我翻牌</span>
                        <span class="text-[11px] text-amber-200/80">猜關主是哪一道</span>
                      </button>
                    `;
                  }

                  return `
                    <div class="h-28 rounded-2xl border-2 p-3 flex flex-col items-center justify-center text-center transition ${
                      isMatch
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-950 shadow-sm'
                        : isMiss
                          ? 'bg-red-50 border-red-400 text-red-950'
                          : 'bg-white border-bando-gold/40 text-bando-ink'
                    }">
                      <span class="text-3xl">${card.icon}</span>
                      <div class="font-serif font-black text-sm mt-0.5">${escapeFlipGameText(card.name)}</div>
                      <div class="text-[11px] font-bold mt-0.5 ${isMatch ? 'text-emerald-700' : 'text-red-700'}">
                        ${isMatch ? '✓ 與關主相同！得分' : '✕ 與關主不同'}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        ` : ''}

        ${s.status === 'finished' ? `
          <div class="text-center py-7 space-y-4">
            <div class="text-4xl">🏆</div>
            <h3 class="font-serif text-2xl font-black text-bando-ink">時間到！本局得分 ${s.score} 分</h3>
            <p class="text-xs sm:text-sm text-bando-muted">
              成功對中 <strong>${s.matchedCount}</strong> 次・最高連勝 <strong>${s.maxStreak}</strong> 次・歷史最高分 <strong>${s.bestScore}</strong> 分
            </p>
            <div class="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button type="button" onclick="startFlipMatchGame()"
                class="px-6 py-3 rounded-xl bg-bando-red hover:bg-bando-darkRed text-white font-serif font-bold text-sm shadow cursor-pointer">
                再玩一次
              </button>
              <button type="button" onclick="backToMenuFromFlipGame()"
                class="px-6 py-3 rounded-xl bg-bando-jade hover:bg-emerald-800 text-white font-bold text-sm shadow cursor-pointer">
                去挑真正的手路菜 →
              </button>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function renderFlipGameUI() {
  const container = document.getElementById('app-view-container');
  if (container && typeof appState !== 'undefined' && appState.activeTab === 'mini_game') {
    container.innerHTML = buildFlipMatchGameHTML();
  }
}

function buildMiniGameHTML() {
  return buildFlipMatchGameHTML();
}

function stopGameTimer() {
  stopFlipGameTimers();
}

function enterServiceModeFromFlipGame(mode) {
  if (mode !== 'banquet' && mode !== 'frozen') return;
  stopFlipGameTimers();

  if (typeof switchServiceMode === 'function') {
    switchServiceMode(mode);
    return;
  }

  // 備援處理：若 switchServiceMode 未在全域定義，直接更新狀態與分頁
  if (typeof appState !== 'undefined') {
    appState.serviceMode = mode;
    appState.hasUserChosenMode = true;
    appState.activeTab = 'customer_info';
  }
  if (typeof saveStateToStorage === 'function') saveStateToStorage();
  if (typeof syncTeamIntroNavVisibility === 'function') syncTeamIntroNavVisibility();
  if (typeof renderNavigationAndBadges === 'function') renderNavigationAndBadges();
  if (typeof renderCurrentTabView === 'function') renderCurrentTabView();
}
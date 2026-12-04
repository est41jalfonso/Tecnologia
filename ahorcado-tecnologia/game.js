(() => {
  const DATA = window.AHORCADO_TEC_DATA;
  const SEC_DB_URL = 'https://script.google.com/macros/s/AKfycbz3BqG3ZjnbU82z1VC2jw4ZMQVWs5Fmudb_0y0dPQ7Frr5_91CRnLtCHjSBFypCp30d/exec';
  const $ = (id) => document.getElementById(id);

  const KEYS_ES = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
  const PART_NAMES = [
    'Sin errores aún · ¡Turno limpio!',
    '1/9 · Base de la horca',
    '2/9 · Mástil de la horca',
    '3/9 · Travesaño de la horca',
    '4/9 · Cuerda',
    '5/9 · Cabeza del ahorcado',
    '6/9 · Cuerpo / Torso',
    '7/9 · Brazo izquierdo',
    '8/9 · Brazo derecho',
    '9/9 · ¡Cuerpo completo del ahorcado!'
  ];

  const state = {
    isPractice: false,
    group: '',
    soundEnabled: true,
    totalRounds: 5,
    roundIdx: 0,
    deck: [],
    currentQ: null,
    guessedLetters: new Set(),
    errors: 0,
    roundOver: false,
    activePlayerIdx: 0,
    players: [
      { name: 'Jugador 1', no: 0, roundsWon: 0, score: 0, hits: 0, attempts: 0 },
      { name: 'Jugador 2', no: 0, roundsWon: 0, score: 0, hits: 0, attempts: 0 }
    ]
  };

  const secCache = {};
  let audioCtx = null;

  function ensureAudio() {
    if (!state.soundEnabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playTone(freq, dur, type = 'sine', delay = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur);
  }

  function normChar(ch) {
    return String(ch || '').toUpperCase().replace(/[ÁÀ]/g, 'A').replace(/[ÉÈ]/g, 'E').replace(/[ÍÌ]/g, 'I').replace(/[ÓÒ]/g, 'O').replace(/[ÚÙÜ]/g, 'U');
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  function addLog(html) {
    const log = $('turnLog');
    const li = document.createElement('li');
    li.innerHTML = html;
    log.prepend(li);
    while (log.children.length > 25) log.removeChild(log.lastChild);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildKeyboard() {
    const kb = $('keyboard3d');
    kb.innerHTML = '';
    KEYS_ES.forEach((letter) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'key-btn';
      btn.id = `key-${letter}`;
      btn.textContent = letter;
      btn.addEventListener('click', () => handleLetterGuess(letter));
      kb.appendChild(btn);
    });
  }

  function updateGallows() {
    for (let i = 1; i <= 9; i++) {
      const el = $(`part-${i}`);
      if (el) el.classList.toggle('visible', i <= state.errors);
    }
    $('errorsPill').innerHTML = `Errores: <strong>${state.errors} / 9</strong>`;
    $('gallowsStepLabel').textContent = PART_NAMES[state.errors] || PART_NAMES[9];
  }

  function updateScoreboard() {
    const p1 = state.players[0];
    const p2 = state.players[1];
    $('nameP1').textContent = p1.name;
    $('nameP2').textContent = p2.name;
    $('metaP1').textContent = `${p1.roundsWon} rondas · ${p1.score} pts`;
    $('metaP2').textContent = `${p2.roundsWon} rondas · ${p2.score} pts`;

    const isP1 = state.activePlayerIdx === 0;
    $('cardP1').classList.toggle('active', isP1);
    $('cardP2').classList.toggle('active', !isP1);
    $('turnP1').textContent = isP1 ? 'TU TURNO' : 'EN ESPERA';
    $('turnP2').textContent = !isP1 ? 'TU TURNO' : 'EN ESPERA';
  }

  function renderWordSlots(revealAll = false) {
    const word = state.currentQ.word;
    const box = $('wordSlots');
    box.innerHTML = '';
    for (const ch of word) {
      const norm = normChar(ch);
      const isHit = state.guessedLetters.has(norm);
      const tile = document.createElement('div');
      tile.className = 'letter-tile' + (isHit ? ' revealed' : revealAll ? ' missed' : '');
      tile.textContent = isHit || revealAll ? ch : '';
      box.appendChild(tile);
    }
  }

  function isWordComplete() {
    for (const ch of state.currentQ.word) {
      if (!state.guessedLetters.has(normChar(ch))) return false;
    }
    return true;
  }

  function startRound() {
    state.currentQ = state.deck[state.roundIdx];
    state.guessedLetters = new Set();
    state.errors = 0;
    state.roundOver = false;

    $('roundPill').textContent = `Ronda ${state.roundIdx + 1} / ${state.totalRounds}`;
    $('gradePill').textContent = `${state.currentQ.grade} Secundaria`;
    $('qTopic').textContent = state.currentQ.topic;
    $('qBookLink').href = state.currentQ.bookUrl;
    $('qBookLink').textContent = `📚 ${state.currentQ.bookTitle} ↗`;
    $('qText').textContent = state.currentQ.question;
    $('hintText').textContent = state.currentQ.hint;
    $('hintText').hidden = true;
    $('roundFeedback').hidden = true;
    $('btnNextRound').hidden = true;

    KEYS_ES.forEach((l) => {
      const b = $(`key-${l}`);
      if (b) {
        b.disabled = false;
        b.className = 'key-btn';
      }
    });

    updateGallows();
    renderWordSlots(false);
    updateScoreboard();
  }

  function handleLetterGuess(letter) {
    if (state.roundOver || !state.currentQ) return;
    const norm = normChar(letter);
    if (state.guessedLetters.has(norm)) return;

    const keyBtn = $(`key-${letter}`);
    if (keyBtn && keyBtn.disabled) return;

    state.guessedLetters.add(norm);
    const player = state.players[state.activePlayerIdx];
    player.attempts += 1;

    const wordChars = state.currentQ.word.split('').map(normChar);
    const matches = wordChars.filter((c) => c === norm).length;

    if (matches > 0) {
      player.hits += 1;
      player.score += matches * 25;
      if (keyBtn) {
        keyBtn.disabled = true;
        keyBtn.classList.add('hit');
      }
      playTone(587, 0.1, 'sine', 0);
      playTone(880, 0.12, 'sine', 0.08);
      renderWordSlots(false);
      addLog(`✅ <strong>${escapeHtml(player.name)}</strong> acertó la letra <strong>${letter}</strong>.`);

      if (isWordComplete()) {
        state.roundOver = true;
        player.roundsWon += 1;
        player.score += 150;
        disableAllKeys();
        const fb = $('roundFeedback');
        fb.hidden = false;
        fb.className = 'round-feedback ok';
        fb.textContent = `🎉 ¡Palabra completada! ${player.name} gana esta ronda (+150 pts). Palabra: ${state.currentQ.word}.`;
        $('btnNextRound').hidden = false;
        $('btnNextRound').textContent = state.roundIdx + 1 >= state.totalRounds ? '🏆 Ver Resultado Final →' : 'Siguiente Pregunta →';
        $('btnNextRound').focus();
      }
    } else {
      state.errors += 1;
      if (keyBtn) {
        keyBtn.disabled = true;
        keyBtn.classList.add('miss');
      }
      playTone(220, 0.16, 'sawtooth', 0);
      updateGallows();
      addLog(`❌ <strong>${escapeHtml(player.name)}</strong> falló con la letra <strong>${letter}</strong> (${PART_NAMES[state.errors]}).`);

      if (state.errors >= 9) {
        // Regla solicitada: si el cuerpo queda formado por completo, pierde quien comete el último error
        state.roundOver = true;
        const otherIdx = state.activePlayerIdx === 0 ? 1 : 0;
        const winner = state.players[otherIdx];
        winner.roundsWon += 1;
        winner.score += 150;
        disableAllKeys();
        renderWordSlots(true);

        const fb = $('roundFeedback');
        fb.hidden = false;
        fb.className = 'round-feedback err';
        fb.textContent = `💀 ¡Ahorcado completo! ${player.name} cometió el último error y pierde la ronda. Punto para ${winner.name} (+150 pts). La palabra era: ${state.currentQ.word}.`;
        $('btnNextRound').hidden = false;
        $('btnNextRound').textContent = state.roundIdx + 1 >= state.totalRounds ? '🏆 Ver Resultado Final →' : 'Siguiente Pregunta →';
        $('btnNextRound').focus();
      } else {
        // Pasa el turno al otro jugador
        state.activePlayerIdx = state.activePlayerIdx === 0 ? 1 : 0;
      }
    }

    updateScoreboard();
  }

  function disableAllKeys() {
    KEYS_ES.forEach((l) => {
      const b = $(`key-${l}`);
      if (b) b.disabled = true;
    });
  }

  function triggerVictory() {
    const p1 = state.players[0];
    const p2 = state.players[1];
    const winner = p1.score > p2.score ? p1 : p2.score > p1.score ? p2 : null;

    playTone(523, 0.14, 'sine', 0);
    playTone(659, 0.14, 'sine', 0.12);
    playTone(784, 0.24, 'sine', 0.24);

    $('vTitle').textContent = winner ? `¡Ganó ${winner.name}!` : '¡Empate en Pareja!';
    $('vSubtitle').textContent = state.isPractice
      ? 'Partida completada en Zona de Pruebas (sin registro en base de datos).'
      : 'Récord de Tecnología (De lo Humano y lo Comunitario) registrado.';

    $('vStats').innerHTML = state.players.map((p) => {
      const acc = p.attempts > 0 ? Math.round((p.hits / p.attempts) * 100) : 0;
      return `
        <div class="v-stat-box">
          <strong>${escapeHtml(p.name)}</strong>
          <div style="font-size:0.82rem;color:#475569;margin-top:0.25rem;">
            Rondas ganadas: <b>${p.roundsWon}</b> · Puntaje: <b>${p.score}</b><br/>
            Precisión letras: ${p.hits}/${p.attempts} (${acc}%)
          </div>
        </div>
      `;
    }).join('');

    const syncEl = $('vSyncStatus');
    if (state.isPractice) {
      syncEl.textContent = '🧪 Modo Prueba: esta partida no se guarda en la Base Maestra.';
    } else {
      syncEl.textContent = '📡 Guardando récords en la Base de Datos Maestra EST 41...';
      const now = new Date();
      state.players.forEach((p) => {
        if (!p.name || (p.attempts === 0 && p.score === 0)) return;
        const acc = p.attempts > 0 ? Math.round((p.hits / p.attempts) * 100) : 0;
        const grade = Math.round((acc / 10) * 10) / 10;
        window.PortalLeaderboard?.recordAchievement({
          scope: 'secundaria',
          gameId: 'ahorcado-tecnologia',
          gameName: 'El Ahorcado Tecnológico',
          studentName: p.name,
          group: state.group,
          grade,
          score: p.score
        });
        if (p.no > 0) {
          fetch(SEC_DB_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'game_record',
              date: now.toLocaleDateString('es-MX'),
              time: now.toLocaleTimeString('es-MX'),
              group: state.group,
              studentNo: p.no,
              studentName: p.name,
              gameId: 'ahorcado-tecnologia',
              gameName: 'El Ahorcado Tecnológico',
              mission: `${state.totalRounds} Rondas Tecnología`,
              score: p.score,
              grade,
              accuracy: acc,
              details: { roundsWon: p.roundsWon, hits: p.hits, attempts: p.attempts }
            })
          }).catch(() => {});
        }
      });
      syncEl.textContent = '✅ Récords guardados en la Base de Datos Maestra EST 41.';
    }

    $('victoryDialog').showModal();
  }

  function normKey(v) {
    return String(v || '').trim().toUpperCase().replace(/[-\s]+/g, '');
  }

  async function loadGroupStudents(groupCode) {
    const s1 = $('setupP1Select');
    const s2 = $('setupP2Select');
    if (!groupCode) {
      s1.innerHTML = '<option value="">Primero elige un grupo...</option>';
      s2.innerHTML = '<option value="">Primero elige un grupo...</option>';
      s1.disabled = true;
      s2.disabled = true;
      return;
    }

    s1.innerHTML = '<option value="">Cargando alumnos...</option>';
    s2.innerHTML = '<option value="">Cargando alumnos...</option>';
    s1.disabled = true;
    s2.disabled = true;

    try {
      if (!secCache[groupCode]) {
        const resp = await fetch(`${SEC_DB_URL}?action=snapshot&group=${encodeURIComponent(groupCode)}`, { cache: 'no-store' });
        const data = await resp.json();
        if (data && data.ok && data.snap && data.snap.studentsByN) {
          secCache[groupCode] = Object.values(data.snap.studentsByN).sort((a, b) => (a.n || 0) - (b.n || 0));
        } else {
          secCache[groupCode] = [];
        }
      }
      const list = secCache[groupCode];
      const opts = list.map((st, idx) => `<option value="${idx}">${st.n}. ${escapeHtml(st.name)}</option>`).join('');
      s1.innerHTML = `<option value="">-- Selecciona Jugador 1 --</option>${opts}`;
      s2.innerHTML = `<option value="guest">Invitado / Pareja sin registro</option>${opts}`;
      s1.disabled = false;
      s2.disabled = false;
      $('setupP2PassWrapper').hidden = s2.value === 'guest' || s2.value === '';
      $('setupP2Pass').value = '';
    } catch {
      s1.innerHTML = '<option value="">Error al cargar lista (usa Zona de Pruebas)</option>';
      s2.innerHTML = '<option value="guest">Invitado</option>';
      $('setupP2PassWrapper').hidden = true;
    }
  }

  function setupEvents() {
    let setupMode = 'mission';
    const tabMission = $('tabSetupMission');
    const tabPractice = $('tabSetupPractice');
    const panelMission = $('panelSetupMission');
    const panelPractice = $('panelSetupPractice');

    function setSetupTab(mode) {
      setupMode = mode === 'practice' ? 'practice' : 'mission';
      const isP = setupMode === 'practice';
      tabMission.setAttribute('aria-selected', String(!isP));
      tabPractice.setAttribute('aria-selected', String(isP));
      panelMission.hidden = isP;
      panelPractice.hidden = !isP;
      $('setupAuthError').hidden = true;
    }

    tabMission.addEventListener('click', () => setSetupTab('mission'));
    tabPractice.addEventListener('click', () => setSetupTab('practice'));
    $('setupGroup').addEventListener('change', (e) => loadGroupStudents(e.target.value));
    $('setupP2Select').addEventListener('change', (e) => {
      const val = e.target.value;
      const isGuest = !val || val === 'guest';
      $('setupP2PassWrapper').hidden = isGuest;
      if (isGuest) $('setupP2Pass').value = '';
    });

    $('btnStartMatch').addEventListener('click', () => {
      const errEl = $('setupAuthError');
      errEl.hidden = true;

      if (setupMode === 'practice') {
        state.isPractice = true;
        state.group = '';
        state.players[0] = { name: ($('practiceP1Name').value || '').trim() || 'Jugador 1', no: 0, roundsWon: 0, score: 0, hits: 0, attempts: 0 };
        state.players[1] = { name: ($('practiceP2Name').value || '').trim() || 'Jugador 2', no: 0, roundsWon: 0, score: 0, hits: 0, attempts: 0 };
        $('modeBadge').textContent = '🧪 Zona de Pruebas';
        $('btnExitGame').textContent = '🚪 Salir sin guardar';
      } else {
        const grp = $('setupGroup').value;
        const idx1 = $('setupP1Select').value;
        const pwd1 = normKey($('setupP1Pass').value);
        if (!grp || idx1 === '') {
          errEl.textContent = 'Selecciona tu grupo y al Jugador 1 de la lista.';
          errEl.hidden = false;
          return;
        }
        const list = secCache[grp] || [];
        const stu1 = list[Number(idx1)];
        if (!stu1) {
          errEl.textContent = 'No se pudo verificar el alumno seleccionado.';
          errEl.hidden = false;
          return;
        }
        if (stu1.shortKey && normKey(stu1.shortKey) !== pwd1) {
          errEl.textContent = 'Contraseña incorrecta de Jugador 1. Ingresa su clave corta.';
          errEl.hidden = false;
          return;
        }
        const idx2 = $('setupP2Select').value;
        if (idx2 !== 'guest' && idx2 !== '' && idx2 === idx1) {
          errEl.textContent = 'Jugador 1 y Jugador 2 no pueden ser el mismo alumno.';
          errEl.hidden = false;
          return;
        }
        const stu2 = idx2 !== 'guest' && idx2 !== '' ? list[Number(idx2)] : null;
        if (stu2) {
          const pwd2 = normKey($('setupP2Pass').value);
          if (stu2.shortKey && normKey(stu2.shortKey) !== pwd2) {
            errEl.textContent = 'Contraseña incorrecta de Jugador 2. Debe ingresar su clave corta.';
            errEl.hidden = false;
            return;
          }
        }
        state.isPractice = false;
        state.group = grp;
        state.players[0] = { name: stu1.name, no: stu1.n || 0, roundsWon: 0, score: 0, hits: 0, attempts: 0 };
        state.players[1] = stu2
          ? { name: stu2.name, no: stu2.n || 0, roundsWon: 0, score: 0, hits: 0, attempts: 0 }
          : { name: 'Pareja Invitada', no: 0, roundsWon: 0, score: 0, hits: 0, attempts: 0 };
        $('modeBadge').textContent = `🚀 Misión ${grp}`;
        $('btnExitGame').textContent = '🚪 Salir';
      }

      const gradeFilter = $('setupGradeFilter').value;
      const pool = gradeFilter === 'ALL'
        ? DATA.QUESTIONS
        : DATA.QUESTIONS.filter((q) => q.grade === gradeFilter);
      state.totalRounds = Math.min(Number($('setupRoundCount').value) || 5, pool.length);
      state.deck = shuffleArray(pool).slice(0, state.totalRounds);
      state.roundIdx = 0;
      state.activePlayerIdx = 0;

      $('setupDialog').close();
      startRound();
      addLog(`🎮 Inicia partida: <strong>${escapeHtml(state.players[0].name)}</strong> vs <strong>${escapeHtml(state.players[1].name)}</strong>.`);
    });

    $('btnHint').addEventListener('click', () => {
      $('hintText').hidden = !$('hintText').hidden;
    });

    $('btnNextRound').addEventListener('click', () => {
      state.roundIdx += 1;
      if (state.roundIdx >= state.totalRounds) {
        triggerVictory();
        return;
      }
      state.activePlayerIdx = state.roundIdx % 2;
      startRound();
    });

    $('btnSoundToggle').addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      $('btnSoundToggle').textContent = state.soundEnabled ? '🔊 Sonido' : '🔇 Silencio';
    });

    $('btnNewMatch').addEventListener('click', () => $('setupDialog').showModal());
    $('btnExitGame').addEventListener('click', () => $('setupDialog').showModal());
    $('btnPlayAgain').addEventListener('click', () => {
      $('victoryDialog').close();
      $('setupDialog').showModal();
    });

    document.addEventListener('keydown', (e) => {
      if ($('setupDialog').open || $('victoryDialog').open || state.roundOver) return;
      const key = e.key.toUpperCase();
      if (KEYS_ES.includes(key)) {
        handleLetterGuess(key);
      }
    });
  }

  buildKeyboard();
  setupEvents();
  $('setupDialog').showModal();
})();

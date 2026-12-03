(() => {
  const DATA = window.SERPIENTES_NEM_DATA;
  const SEC_DB_URL = 'https://script.google.com/macros/s/AKfycbz3BqG3ZjnbU82z1VC2jw4ZMQVWs5Fmudb_0y0dPQ7Frr5_91CRnLtCHjSBFypCp30d/exec';
  const $ = (id) => document.getElementById(id);

  // Estado de la partida en parejas (2 dados por defecto)
  const state = {
    isPractice: false,
    group: '',
    diceCount: 2,
    soundEnabled: true,
    isRolling: false,
    activePlayerIdx: 0,
    players: [
      { name: 'Jugador 1', no: 0, pos: 1, score: 0, correct: 0, attempts: 0 },
      { name: 'Jugador 2', no: 0, pos: 1, score: 0, correct: 0, attempts: 0 }
    ],
    pendingTurn: null
  };

  const secCache = {};
  let audioCtx = null;

  function ensureAudio() {
    if (!state.soundEnabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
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
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur);
  }

  function playDiceSound() {
    [220, 310, 260, 380, 440].forEach((f, i) => playTone(f, 0.06, 'triangle', i * 0.07));
  }

  // Coordenadas (fila 0=arriba..9=abajo, col 0..9) en zigzag clásico (1 abajo-izq -> 100 arriba-izq)
  function cellToGridCoords(cellNum) {
    const zeroBased = cellNum - 1;
    const rowFromBottom = Math.floor(zeroBased / 10);
    const colInRow = zeroBased % 10;
    const row = 9 - rowFromBottom;
    const col = rowFromBottom % 2 === 0 ? colInRow : 9 - colInRow;
    return { row, col };
  }

  function cellCenterPercent(cellNum) {
    const { row, col } = cellToGridCoords(cellNum);
    return {
      x: col * 10 + 5,
      y: row * 10 + 5
    };
  }

  // Construir tablero 10x10 + SVG de escaleras y serpientes
  function buildBoard() {
    const grid = $('boardGrid');
    grid.innerHTML = '';

    // Matriz de 100 celdas ordenadas visualmente de arriba-izq (row 0, col 0) a abajo-der (row 9, col 9)
    const slots = new Array(100);
    DATA.CELLS.forEach((cellObj) => {
      const { row, col } = cellToGridCoords(cellObj.cell);
      slots[row * 10 + col] = cellObj;
    });

    slots.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'board-cell';
      btn.id = `cell-${c.cell}`;
      btn.style.setProperty('--ring-color', c.ring);
      btn.style.setProperty('--cell-bg', c.bg);
      btn.title = `Casilla ${c.cell}: ${c.concept} (${c.campoShort})`;

      let specialHtml = '';
      if (DATA.LADDERS[c.cell]) specialHtml = `<span class="cell-special" title="Escalera al ${DATA.LADDERS[c.cell]}">🪜</span>`;
      else if (DATA.SNAKES[c.cell]) specialHtml = `<span class="cell-special" title="Serpiente al ${DATA.SNAKES[c.cell]}">🐍</span>`;
      else if (c.cell === 100) specialHtml = `<span class="cell-special" title="Meta">🏆</span>`;

      btn.innerHTML = `
        <span class="cell-num">${c.cell}</span>
        <span class="cell-svg">${c.svg}</span>
        ${specialHtml}
      `;
      btn.addEventListener('click', () => {
        addLog(`🔎 Casilla ${c.cell}: <strong>${c.concept}</strong> (${c.campoLabel}).`);
      });
      grid.appendChild(btn);
    });

    drawSnakesAndLadders();
  }

  function drawSnakesAndLadders() {
    const svg = $('boardOverlay');
    const parts = [];

    // Escaleras (de abajo hacia arriba)
    Object.entries(DATA.LADDERS).forEach(([fromStr, toNum]) => {
      const p1 = cellCenterPercent(Number(fromStr));
      const p2 = cellCenterPercent(toNum);
      const x1 = p1.x * 10;
      const y1 = p1.y * 10;
      const x2 = p2.x * 10;
      const y2 = p2.y * 10;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * 11;
      const ny = (dx / len) * 11;

      parts.push(`<line x1="${x1 + nx}" y1="${y1 + ny}" x2="${x2 + nx}" y2="${y2 + ny}" stroke="#92400e" stroke-width="5" stroke-linecap="round" opacity="0.88"/>`);
      parts.push(`<line x1="${x1 - nx}" y1="${y1 - ny}" x2="${x2 - nx}" y2="${y2 - ny}" stroke="#92400e" stroke-width="5" stroke-linecap="round" opacity="0.88"/>`);

      const steps = Math.max(4, Math.floor(len / 28));
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const rx = x1 + dx * t;
        const ry = y1 + dy * t;
        parts.push(`<line x1="${rx + nx}" y1="${ry + ny}" x2="${rx - nx}" y2="${ry - ny}" stroke="#d97706" stroke-width="4" stroke-linecap="round" opacity="0.92"/>`);
      }
    });

    // Serpientes (curva Bézier de cabeza a cola)
    Object.entries(DATA.SNAKES).forEach(([fromStr, toNum], idx) => {
      const p1 = cellCenterPercent(Number(fromStr));
      const p2 = cellCenterPercent(toNum);
      const x1 = p1.x * 10;
      const y1 = p1.y * 10;
      const x2 = p2.x * 10;
      const y2 = p2.y * 10;
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const curveOffset = (idx % 2 === 0 ? 1 : -1) * 55;
      const cx1 = (x1 + mx) / 2 + curveOffset;
      const cy1 = (y1 + my) / 2;
      const cx2 = (x2 + mx) / 2 - curveOffset;
      const cy2 = (y2 + my) / 2;

      const d = `M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`;
      parts.push(`<path d="${d}" fill="none" stroke="#15803d" stroke-width="11" stroke-linecap="round" opacity="0.78"/>`);
      parts.push(`<path d="${d}" fill="none" stroke="#86efac" stroke-width="4" stroke-dasharray="10 12" stroke-linecap="round" opacity="0.85"/>`);
      // Cabeza en la casilla superior
      parts.push(`<circle cx="${x1}" cy="${y1}" r="11" fill="#166534" opacity="0.9"/>`);
      parts.push(`<circle cx="${x1 - 4}" cy="${y1 - 3}" r="2.2" fill="#ffffff"/>`);
      parts.push(`<circle cx="${x1 + 4}" cy="${y1 - 3}" r="2.2" fill="#ffffff"/>`);
    });

    svg.innerHTML = parts.join('');
  }

  function updateTokensPosition() {
    const p1 = state.players[0];
    const p2 = state.players[1];
    const c1 = cellCenterPercent(p1.pos);
    const c2 = cellCenterPercent(p2.pos);
    const sameCell = p1.pos === p2.pos;

    const t1 = $('tokenP1');
    const t2 = $('tokenP2');
    t1.style.left = `${c1.x + (sameCell ? -1.8 : 0)}%`;
    t1.style.top = `${c1.y + (sameCell ? -1.2 : 0)}%`;
    t2.style.left = `${c2.x + (sameCell ? 1.8 : 0)}%`;
    t2.style.top = `${c2.y + (sameCell ? 1.2 : 0)}%`;

    $('nameP1').textContent = p1.name;
    $('nameP2').textContent = p2.name;
    $('metaP1').textContent = `Casilla ${p1.pos} · ${p1.score} pts`;
    $('metaP2').textContent = `Casilla ${p2.pos} · ${p2.score} pts`;

    const isP1 = state.activePlayerIdx === 0;
    $('cardP1').classList.toggle('active', isP1);
    $('cardP2').classList.toggle('active', !isP1);
    $('turnP1').textContent = isP1 ? 'TU TURNO' : 'EN ESPERA';
    $('turnP2').textContent = !isP1 ? 'TU TURNO' : 'EN ESPERA';

    const cur = state.players[state.activePlayerIdx];
    $('diceStatusText').innerHTML = `Turno de <strong>${escapeHtml(cur.name)}</strong>: da clic sobre los dados para lanzarlos.`;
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
    while (log.children.length > 25) {
      log.removeChild(log.lastChild);
    }
  }

  // Dado aleatorio uniforme usando crypto.getRandomValues
  function rollSingleDie() {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      const limit = Math.floor(0xffffffff / 6) * 6;
      let val;
      do {
        window.crypto.getRandomValues(buf);
        val = buf[0];
      } while (val >= limit);
      return (val % 6) + 1;
    }
    return Math.floor(Math.random() * 6) + 1;
  }

  // Dados virtuales interactivos
  function rollVirtualDice() {
    if (state.isRolling || state.pendingTurn) return;
    state.isRolling = true;
    $('btnRollDice').disabled = true;
    playDiceSound();

    const die1 = $('die1');
    const die2 = $('die2');
    die1.classList.add('rolling');
    if (state.diceCount === 2) die2.classList.add('rolling');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const waitMs = prefersReduced ? 140 : 620;
    const spinInterval = prefersReduced ? null : setInterval(() => {
      die1.setAttribute('data-value', String(rollSingleDie()));
      if (state.diceCount === 2) die2.setAttribute('data-value', String(rollSingleDie()));
    }, 95);

    setTimeout(() => {
      if (spinInterval) clearInterval(spinInterval);
      die1.classList.remove('rolling');
      die2.classList.remove('rolling');

      const v1 = rollSingleDie();
      const v2 = state.diceCount === 2 ? rollSingleDie() : 0;
      die1.setAttribute('data-value', String(v1));
      if (state.diceCount === 2) die2.setAttribute('data-value', String(v2));

      const total = v1 + v2;
      const player = state.players[state.activePlayerIdx];
      const startPos = player.pos;
      const targetPos = Math.min(100, startPos + total);

      $('diceResultPill').textContent = state.diceCount === 2
        ? `🎲 ${v1} + ${v2} = ${total} casillas (Casilla ${startPos} → ${targetPos})`
        : `🎲 Sacaste ${v1} (Casilla ${startPos} → ${targetPos})`;

      // Mover ficha visualmente a la casilla destino para responder su pregunta
      player.pos = targetPos;
      updateTokensPosition();
      const targetEl = $(`cell-${targetPos}`);
      if (targetEl) targetEl.classList.add('is-active-target');

      state.pendingTurn = {
        playerIdx: state.activePlayerIdx,
        startPos,
        rollStartPos: startPos,
        targetPos,
        roll: total
      };
      state.isRolling = false;

      setTimeout(() => openCellQuestion(targetPos), prefersReduced ? 80 : 420);
    }, waitMs);
  }

  function openCellQuestion(cellNum) {
    const cellData = DATA.CELLS[cellNum - 1];

    $('qCellPill').textContent = `Casilla ${cellNum}`;
    const campoPill = $('qCampoPill');
    campoPill.textContent = cellData.campoLabel;
    campoPill.style.background = cellData.bg;
    campoPill.style.color = cellData.color;
    campoPill.style.border = `1px solid ${cellData.ring}`;

    $('qIllustration').innerHTML = cellData.svg;
    $('qConceptTitle').textContent = cellData.concept;
    $('qBookExcerpt').textContent = cellData.textExcerpt;
    $('qBookLink').href = cellData.bookUrl;
    $('qBookLink').textContent = `📚 Consultar ${cellData.bookTitle} en CONALITEG ↗`;

    const banner = $('qSpecialBanner');
    if (state.pendingTurn && state.pendingTurn.isLadderConfirm) {
      banner.hidden = false;
      banner.className = 'q-special-banner ladder';
      banner.textContent = `🪜 ¡Confirmación de Escalera! Subiste de la casilla ${state.pendingTurn.startPos} a la ${cellNum}. Responde bien para quedarte aquí; si fallas, regresas a la casilla ${state.pendingTurn.startPos}.`;
    } else if (DATA.LADDERS[cellNum]) {
      banner.hidden = false;
      banner.className = 'q-special-banner ladder';
      banner.textContent = `🪜 ¡Casilla con Escalera! Si respondes bien subirás hasta la casilla ${DATA.LADDERS[cellNum]} y responderás otra pregunta para confirmar tu lugar.`;
    } else if (DATA.SNAKES[cellNum]) {
      banner.hidden = false;
      banner.className = 'q-special-banner snake';
      banner.textContent = `🐍 ¡Casilla con Serpiente! Si respondes bien te mantienes en el turno (la serpiente baja al ${DATA.SNAKES[cellNum]}).`;
    } else {
      banner.hidden = true;
    }

    $('qPrompt').textContent = cellData.question;

    // Barajar opciones manteniendo cuál es la correcta
    const indexedOpts = cellData.options.map((text, idx) => ({ text, isCorrect: idx === cellData.answer }));
    for (let i = indexedOpts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexedOpts[i], indexedOpts[j]] = [indexedOpts[j], indexedOpts[i]];
    }

    const optsBox = $('qOptions');
    optsBox.innerHTML = '';
    $('qFeedback').hidden = true;
    $('btnContinueTurn').hidden = true;

    indexedOpts.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'q-opt-btn';
      btn.textContent = `${String.fromCharCode(65 + i)}) ${opt.text}`;
      btn.addEventListener('click', () => handleAnswer(opt.isCorrect, btn, indexedOpts));
      optsBox.appendChild(btn);
    });

    $('questionPlaceholder').hidden = true;
    $('questionActiveBody').hidden = false;
    $('questionPanel').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function handleAnswer(isCorrect, clickedBtn, indexedOpts) {
    const turn = state.pendingTurn;
    if (!turn) return;

    const player = state.players[turn.playerIdx];
    player.attempts += 1;

    const allBtns = $('qOptions').querySelectorAll('.q-opt-btn');
    allBtns.forEach((b, idx) => {
      b.disabled = true;
      if (indexedOpts[idx].isCorrect) b.classList.add('correct');
    });

    const fb = $('qFeedback');
    fb.hidden = false;
    $('btnContinueTurn').textContent = 'Continuar turno →';

    if (isCorrect) {
      player.correct += 1;
      let finalPos = turn.targetPos;

      if (!turn.isLadderConfirm && DATA.LADDERS[turn.targetPos]) {
        const ladderTop = DATA.LADDERS[turn.targetPos];
        finalPos = ladderTop;
        player.score += 100;
        turn.nextLadderTop = ladderTop;
        playTone(523, 0.12, 'sine', 0);
        playTone(659, 0.12, 'sine', 0.1);
        playTone(784, 0.18, 'sine', 0.2);

        player.pos = finalPos;
        fb.className = 'q-feedback ok';
        fb.textContent = `✅ ¡Correcto, ${player.name}! Subes por la escalera a la casilla ${ladderTop}. Ahora responde la pregunta de esa casilla para confirmar si te quedas ahí.`;
        $('btnContinueTurn').textContent = `🪜 Responder en casilla ${ladderTop} →`;
        addLog(`🪜 <strong>${escapeHtml(player.name)}</strong> acertó en la casilla ${turn.targetPos} y subió por la escalera a la <strong>${ladderTop}</strong> (por confirmar).`);
      } else if (turn.isLadderConfirm) {
        player.score += 150;
        playTone(587, 0.12, 'sine', 0);
        playTone(880, 0.18, 'sine', 0.12);
        player.pos = finalPos;
        fb.className = 'q-feedback ok';
        fb.textContent = `✅ ¡Aprendizaje confirmado, ${player.name}! Te quedas en la casilla ${finalPos} (+150 pts de escalera).`;
        addLog(`✅ <strong>${escapeHtml(player.name)}</strong> confirmó su lugar en la casilla <strong>${finalPos}</strong>.`);
      } else if (DATA.SNAKES[turn.targetPos]) {
        finalPos = DATA.SNAKES[turn.targetPos];
        player.score += 100;
        playTone(440, 0.12, 'triangle', 0);
        playTone(330, 0.18, 'triangle', 0.12);
        player.pos = finalPos;
        fb.className = 'q-feedback ok';
        fb.textContent = `✅ ¡Correcto, ${player.name}! Avanzas a la casilla ${turn.targetPos}. 🐍 ¡Cuidado, serpiente! Desciendes a la casilla ${finalPos}.`;
        addLog(`✅ <strong>${escapeHtml(player.name)}</strong> acertó en la casilla ${turn.targetPos} y quedó en la <strong>${finalPos}</strong>.`);
      } else {
        player.score += 100;
        playTone(587, 0.12, 'sine', 0);
        playTone(880, 0.16, 'sine', 0.1);
        player.pos = finalPos;
        fb.className = 'q-feedback ok';
        fb.textContent = `✅ ¡Correcto, ${player.name}! Avanzas a la casilla ${turn.targetPos}.`;
        addLog(`✅ <strong>${escapeHtml(player.name)}</strong> acertó en la casilla ${turn.targetPos} y quedó en la <strong>${finalPos}</strong>.`);
      }

      // Regla de casilla ocupada: si el otro jugador ya estaba aquí, regresa a la casilla donde el lanzador inició su tiro
      if (!turn.nextLadderTop && finalPos > 1) {
        const otherPlayer = state.players[turn.playerIdx === 0 ? 1 : 0];
        if (otherPlayer && otherPlayer.pos === finalPos) {
          const bumpTo = turn.rollStartPos || turn.startPos || 1;
          otherPlayer.pos = bumpTo;
          fb.textContent += ` 💥 ¡Casilla ocupada! ${otherPlayer.name} regresa a la casilla ${bumpTo}.`;
          addLog(`💥 <strong>${escapeHtml(otherPlayer.name)}</strong> fue desplazado de la casilla ${finalPos} y regresó a la <strong>${bumpTo}</strong>.`);
        }
      }
    } else {
      clickedBtn.classList.add('wrong');
      // Regla solicitada: si falla en la casilla o al confirmar escalera, regresa a startPos
      player.pos = turn.startPos;
      playTone(220, 0.18, 'sawtooth', 0);
      playTone(170, 0.22, 'sawtooth', 0.15);
      fb.className = 'q-feedback err';
      if (turn.isLadderConfirm) {
        fb.textContent = `❌ Respuesta incorrecta al confirmar la escalera. Regresas a la casilla ${turn.startPos} donde inició la escalera y esperas tu siguiente turno.`;
        addLog(`❌ <strong>${escapeHtml(player.name)}</strong> no confirmó la casilla ${turn.targetPos} y regresó al inicio de la escalera (<strong>${turn.startPos}</strong>).`);
      } else {
        fb.textContent = `❌ Respuesta incorrecta. Retrocedes a la casilla ${turn.startPos} donde iniciaste y esperas tu siguiente turno.`;
        addLog(`❌ <strong>${escapeHtml(player.name)}</strong> falló en la casilla ${turn.targetPos} y regresó a la <strong>${turn.startPos}</strong>.`);
      }
    }

    updateTokensPosition();
    $('btnContinueTurn').hidden = false;
    $('btnContinueTurn').focus();
  }

  function finishQuestionTurn() {
    const turn = state.pendingTurn;
    if (!turn) return;
    const targetEl = $(`cell-${turn.targetPos}`);
    if (targetEl) targetEl.classList.remove('is-active-target');

    const player = state.players[turn.playerIdx];

    if (turn.nextLadderTop) {
      const nextEl = $(`cell-${turn.nextLadderTop}`);
      if (nextEl) nextEl.classList.add('is-active-target');
      state.pendingTurn = {
        playerIdx: turn.playerIdx,
        startPos: turn.targetPos,
        rollStartPos: turn.rollStartPos || turn.startPos,
        targetPos: turn.nextLadderTop,
        roll: 0,
        isLadderConfirm: true
      };
      openCellQuestion(turn.nextLadderTop);
      return;
    }

    $('questionActiveBody').hidden = true;
    $('questionPlaceholder').hidden = false;
    state.pendingTurn = null;

    if (player.pos >= 100) {
      triggerVictory(player);
      return;
    }

    // Cambiar de turno al otro jugador de la pareja
    state.activePlayerIdx = state.activePlayerIdx === 0 ? 1 : 0;
    $('btnRollDice').disabled = false;
    updateTokensPosition();
  }

  function triggerVictory(winner) {
    playTone(523, 0.14, 'sine', 0);
    playTone(659, 0.14, 'sine', 0.12);
    playTone(784, 0.14, 'sine', 0.24);
    playTone(1046, 0.28, 'sine', 0.36);

    $('vTitle').textContent = `¡${winner.name} llegó a la Meta (100)!`;
    $('vSubtitle').textContent = state.isPractice
      ? 'Partida completada en Zona de Pruebas (sin registro en base de datos).'
      : 'Partida completada en pareja sobre los Campos Formativos de 1.° de Secundaria.';

    $('vStats').innerHTML = state.players.map((p) => {
      const acc = p.attempts > 0 ? Math.round((p.correct / p.attempts) * 100) : 0;
      return `
        <div class="v-stat-box">
          <strong>${escapeHtml(p.name)}</strong>
          <div style="font-size:0.82rem;color:#475569;margin-top:0.25rem;">
            Casilla: <b>${p.pos}</b> · Puntaje: <b>${p.score}</b><br/>
            Aciertos: ${p.correct}/${p.attempts} (${acc}%)
          </div>
        </div>
      `;
    }).join('');

    const syncEl = $('vSyncStatus');
    if (state.isPractice) {
      syncEl.textContent = '🧪 Modo Prueba: esta partida no se guarda en la Base Maestra.';
    } else {
      syncEl.textContent = '📡 Guardando récords de la pareja en la Base de Datos Maestra EST 41...';
      const now = new Date();
      state.players.forEach((p) => {
        if (!p.name || p.attempts === 0 && p.score === 0) return;
        const acc = p.attempts > 0 ? Math.round((p.correct / p.attempts) * 100) : 0;
        const grade = Math.round((acc / 10) * 10) / 10;
        window.PortalLeaderboard?.recordAchievement({
          scope: 'secundaria',
          gameId: 'serpientes-escaleras',
          gameName: 'Serpientes y Escaleras NEM 1°',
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
              gameId: 'serpientes-escaleras',
              gameName: 'Serpientes y Escaleras NEM 1°',
              mission: `Tablero 100 · Casilla ${p.pos}`,
              score: p.score,
              grade,
              accuracy: acc,
              details: { pos: p.pos, correct: p.correct, attempts: p.attempts }
            })
          }).catch(() => {});
        }
      });
      syncEl.textContent = '✅ Récords guardados en la Base de Datos Maestra EST 41.';
    }

    $('victoryDialog').showModal();
  }

  // Autenticación EST 41 para Modo Misión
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
        state.players[0] = { name: ($('practiceP1Name').value || '').trim() || 'Jugador 1', no: 0, pos: 1, score: 0, correct: 0, attempts: 0 };
        state.players[1] = { name: ($('practiceP2Name').value || '').trim() || 'Jugador 2', no: 0, pos: 1, score: 0, correct: 0, attempts: 0 };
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
          errEl.textContent = 'Contraseña incorrecta de Jugador 1. Ingresa su clave corta (ej. ARP1A01).';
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
            errEl.textContent = 'Contraseña incorrecta de Jugador 2. Debe ingresar su propia clave corta para verificar su identidad.';
            errEl.hidden = false;
            return;
          }
        }

        state.isPractice = false;
        state.group = grp;
        state.players[0] = { name: stu1.name, no: stu1.n || 0, pos: 1, score: 0, correct: 0, attempts: 0 };
        state.players[1] = stu2
          ? { name: stu2.name, no: stu2.n || 0, pos: 1, score: 0, correct: 0, attempts: 0 }
          : { name: 'Pareja Invitada', no: 0, pos: 1, score: 0, correct: 0, attempts: 0 };
        $('modeBadge').textContent = `🚀 Misión ${grp}`;
        $('btnExitGame').textContent = '🚪 Salir';
      }

      state.activePlayerIdx = 0;
      state.pendingTurn = null;
      $('questionActiveBody').hidden = true;
      $('questionPlaceholder').hidden = false;
      $('btnRollDice').disabled = false;
      $('diceResultPill').textContent = 'Clic en los dados para tirar';
      $('setupDialog').close();
      updateTokensPosition();
      addLog(`🎮 Inicia partida: <strong>${escapeHtml(state.players[0].name)}</strong> vs <strong>${escapeHtml(state.players[1].name)}</strong>.`);
    });

    $('btnRollDice').addEventListener('click', rollVirtualDice);
    $('btnContinueTurn').addEventListener('click', finishQuestionTurn);

    $('btnOneDie').addEventListener('click', () => {
      state.diceCount = 1;
      $('btnOneDie').classList.add('active');
      $('btnTwoDice').classList.remove('active');
      $('die2').classList.add('hidden');
    });

    $('btnTwoDice').addEventListener('click', () => {
      state.diceCount = 2;
      $('btnTwoDice').classList.add('active');
      $('btnOneDie').classList.remove('active');
      $('die2').classList.remove('hidden');
    });

    $('btnSoundToggle').addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      $('btnSoundToggle').textContent = state.soundEnabled ? '🔊 Sonido' : '🔇 Silencio';
    });

    $('btnNewMatch').addEventListener('click', () => {
      $('setupDialog').showModal();
    });

    $('btnExitGame').addEventListener('click', () => {
      $('setupDialog').showModal();
    });

    $('btnPlayAgain').addEventListener('click', () => {
      $('victoryDialog').close();
      $('setupDialog').showModal();
    });
  }

  buildBoard();
  setupEvents();
  updateTokensPosition();
  $('setupDialog').showModal();
})();

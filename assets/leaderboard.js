/**
 * PortalLeaderboard — Panel Top 10 Mejores Récords en Juegos (0 a 5 estrellas)
 * Muestra únicamente a los 10 estudiantes con mejores récords en los videojuegos educativos
 * (sin mezclar calificaciones de evaluaciones académicas).
 */
(function () {
  const STORAGE_KEY = 'est41_leaderboard_records_v1';
  const SEC_DB_URL = 'https://script.google.com/macros/s/AKfycbz3BqG3ZjnbU82z1VC2jw4ZMQVWs5Fmudb_0y0dPQ7Frr5_91CRnLtCHjSBFypCp30d/exec';
  const PRIMARIA_DB_URL = 'https://script.google.com/macros/s/AKfycbymWYF39eoixwUbNNRARS5A_YdbCiInO71hJt5dl4U0Y62yG3SAwIfZy03EarwzswfJGQ/exec';
  const SEC_GROUPS = ['1A', '1B', '2B', '3C'];
  const GROUP_LABELS = { '1A': '1.º A', '1B': '1.º B', '2B': '2.º B', '3C': '3.º C', '3A': '3.º A' };
  const secCache = {};
  let primariaCache = null;

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  function gradeToStars(grade) {
    const g = Number(grade) || 0;
    if (g >= 9.2) return 5;
    if (g >= 8.0) return 4;
    if (g >= 6.8) return 3;
    if (g >= 5.5) return 2;
    if (g > 0) return 1;
    return 0;
  }

  function scoreToStars(score, bestGrade) {
    if (Number(bestGrade) > 0) return gradeToStars(bestGrade);
    const s = Number(score) || 0;
    if (s >= 8000) return 5;
    if (s >= 4000) return 4;
    if (s >= 1500) return 3;
    if (s >= 500) return 2;
    if (s > 0) return 1;
    return 0;
  }

  function renderStarsHtml(stars, dark) {
    const s = Math.max(0, Math.min(5, Math.round(Number(stars) || 0)));
    const filled = '★'.repeat(s);
    const empty = '☆'.repeat(5 - s);
    const filledColor = dark ? '#fbbf24' : '#f59e0b';
    const emptyColor = dark ? '#475569' : '#cbd5e1';
    return `<span aria-label="${s} de 5 estrellas" style="letter-spacing:1px;font-size:0.95rem;line-height:1;">` +
      `<span style="color:${filledColor};">${filled}</span>` +
      `<span style="color:${emptyColor};">${empty}</span>` +
      `</span>`;
  }

  function formatPts(n) {
    return (Number(n) || 0).toLocaleString('es-MX');
  }

  function loadLocalRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveLocalRecords(records) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records.slice(-400)));
    } catch {
      // Ignorar si localStorage está lleno
    }
  }

  function recordAchievement(entry) {
    if (!entry || !entry.studentName) return;
    const scope = entry.scope === 'secundaria' ? 'secundaria' : 'primaria';
    const grade = Math.max(0, Math.min(10, Number(entry.grade) || 0));
    const stars = entry.stars != null ? Math.max(0, Math.min(5, Number(entry.stars))) : scoreToStars(entry.score, grade);
    const records = loadLocalRecords();
    records.push({
      scope,
      gameId: String(entry.gameId || 'general'),
      gameName: String(entry.gameName || 'Misión'),
      studentName: String(entry.studentName).trim(),
      group: String(entry.group || (scope === 'primaria' ? '3A' : '')).trim(),
      grade: Math.round(grade * 10) / 10,
      stars,
      score: Number(entry.score) || 0,
      ts: Date.now()
    });
    saveLocalRecords(records);
  }

  async function fetchSecGroupGames(groupCode) {
    if (secCache[groupCode]) return secCache[groupCode];
    const resp = await fetch(`${SEC_DB_URL}?action=games_ranking&group=${encodeURIComponent(groupCode)}`, { cache: 'no-store' });
    const data = await resp.json();
    if (data && data.ok && data.gamesProgress && typeof data.gamesProgress === 'object') {
      const byStudent = new Map();
      Object.values(data.gamesProgress).forEach((entries) => {
        if (!Array.isArray(entries)) return;
        entries.forEach((gp) => {
          if (!gp || !gp.name) return;
          const name = String(gp.name).trim();
          const key = `${name.toUpperCase()}|${groupCode.toUpperCase()}`;
          if (!byStudent.has(key)) {
            byStudent.set(key, {
              name,
              group: groupCode,
              bestScore: 0,
              totalScore: 0,
              bestGrade: 0,
              sessions: 0,
              games: new Set()
            });
          }
          const acc = byStudent.get(key);
          acc.bestScore = Math.max(acc.bestScore, Number(gp.bestScore) || Number(gp.lastScore) || 0);
          acc.totalScore += Number(gp.totalScore) || 0;
          acc.bestGrade = Math.max(acc.bestGrade, Number(gp.bestGrade) || Number(gp.lastGrade) || 0);
          acc.sessions += Number(gp.sessions) || 1;
          if (gp.gameName || gp.gameId) acc.games.add(gp.gameName || gp.gameId);
        });
      });
      const list = Array.from(byStudent.values()).map((st) => ({
        ...st,
        games: Array.from(st.games)
      }));
      secCache[groupCode] = list;
      return list;
    }
    return [];
  }

  function aggregateLocalByStudent(scope, groupFilter) {
    const records = loadLocalRecords().filter((r) => r.scope === scope);
    if (scope === 'secundaria') {
      try {
        const ksRaw = localStorage.getItem('keystrike_est41_history_v1');
        const ksList = ksRaw ? JSON.parse(ksRaw) : [];
        if (Array.isArray(ksList)) {
          ksList.forEach((k) => {
            if (k && k.student && k.student !== 'Práctica Libre') {
              const gMatch = String(k.group || '').replace(/[^0-9A-Za-z]/g, '').toUpperCase();
              records.push({
                scope: 'secundaria',
                gameId: 'keystrike',
                gameName: 'KeyStrike EST 41',
                studentName: k.student,
                group: gMatch || k.group || '',
                grade: Number(k.grade) || 0,
                stars: gradeToStars(k.grade),
                score: Number(k.score) || 0,
                ts: 0
              });
            }
          });
        }
      } catch {
        // Ignorar errores de parseo
      }
    }

    const map = new Map();
    records.forEach((r) => {
      if (groupFilter && groupFilter !== 'ALL' && r.group && r.group.toUpperCase() !== groupFilter.toUpperCase()) return;
      const key = `${r.studentName.toUpperCase()}|${(r.group || '').toUpperCase()}`;
      if (!map.has(key)) {
        map.set(key, {
          name: r.studentName,
          group: r.group || (scope === 'primaria' ? '3A' : ''),
          bestScore: 0,
          totalScore: 0,
          bestGrade: 0,
          sessions: 0,
          games: new Set()
        });
      }
      const acc = map.get(key);
      const sc = Number(r.score) || 0;
      const gr = Number(r.grade) || 0;
      acc.bestScore = Math.max(acc.bestScore, sc);
      acc.totalScore += sc;
      acc.bestGrade = Math.max(acc.bestGrade, gr);
      acc.sessions += 1;
      acc.games.add(r.gameName || r.gameId);
    });
    return map;
  }

  async function fetchPrimariaResumen() {
    if (primariaCache) return primariaCache;
    const resp = await fetch(`${PRIMARIA_DB_URL}?action=resumen`, { cache: 'no-store' });
    const data = await resp.json();
    if (data && data.ok && Array.isArray(data.rows)) {
      const headers = Array.isArray(data.headers) ? data.headers : [];
      const idxName = headers.indexOf('nombre') !== -1 ? headers.indexOf('nombre') : 2;
      const idxOp = headers.indexOf('operaciones_intentos') !== -1 ? headers.indexOf('operaciones_intentos') : 3;
      const idxFr = headers.indexOf('fracciones_misiones') !== -1 ? headers.indexOf('fracciones_misiones') : 12;
      const idxOr = headers.indexOf('ortografia_misiones') !== -1 ? headers.indexOf('ortografia_misiones') : 21;
      const idxOpBest = headers.indexOf('operaciones_mejor_puntaje');
      const idxFrBest = headers.indexOf('fracciones_mejor_puntaje');
      const idxOrBest = headers.indexOf('ortografia_mejor_puntaje');

      primariaCache = data.rows
        .filter((r) => r && r[idxName])
        .map((r) => {
          const missions = (Number(r[idxOp]) || 0) + (Number(r[idxFr]) || 0) + (Number(r[idxOr]) || 0);
          const bestGameScore = Math.max(
            idxOpBest !== -1 ? Number(r[idxOpBest]) || 0 : 0,
            idxFrBest !== -1 ? Number(r[idxFrBest]) || 0 : 0,
            idxOrBest !== -1 ? Number(r[idxOrBest]) || 0 : 0
          );
          return {
            name: String(r[idxName]).trim(),
            group: '3A',
            missions,
            bestScore: bestGameScore || missions * 100
          };
        })
        .filter((s) => s.missions > 0 || s.bestScore > 0);
      return primariaCache;
    }
    return [];
  }

  async function buildTop10(scope, groupFilter) {
    const localMap = aggregateLocalByStudent(scope, groupFilter);

    if (scope === 'primaria') {
      const remoteList = await fetchPrimariaResumen().catch(() => []);
      const merged = new Map();

      remoteList.forEach((st) => {
        const key = `${st.name.toUpperCase()}|3A`;
        const local = localMap.get(key);
        const bestScore = Math.max(st.bestScore, local ? local.bestScore : 0);
        const missions = Math.max(st.missions, local ? local.sessions : 0);
        merged.set(key, {
          name: st.name,
          group: '3.º A',
          stars: scoreToStars(bestScore, local ? local.bestGrade : 0),
          bestScore,
          totalScore: local ? local.totalScore : bestScore,
          sessions: missions,
          detail: `${missions} partida${missions === 1 ? '' : 's'} en juegos`
        });
      });

      localMap.forEach((item, key) => {
        if (!merged.has(key)) {
          merged.set(key, {
            name: item.name,
            group: '3.º A',
            stars: scoreToStars(item.bestScore, item.bestGrade),
            bestScore: item.bestScore,
            totalScore: item.totalScore,
            sessions: item.sessions,
            detail: `${Array.from(item.games).join(', ') || 'Juegos'} • ${item.sessions} partida${item.sessions === 1 ? '' : 's'}`
          });
        }
      });

      const list = Array.from(merged.values());
      list.sort((a, b) => b.bestScore - a.bestScore || b.sessions - a.sessions || b.totalScore - a.totalScore);
      return list.slice(0, 10);
    }

    // Secundaria: consultar exclusivamente récords de videojuegos (VIDEOJUEGOS_PROGRESO)
    const targetGroups = groupFilter && groupFilter !== 'ALL' ? [groupFilter] : SEC_GROUPS;
    const groupResults = await Promise.all(targetGroups.map((g) => fetchSecGroupGames(g).catch(() => [])));
    const merged = new Map();

    groupResults.flat().forEach((st) => {
      const key = `${st.name.toUpperCase()}|${st.group.toUpperCase()}`;
      const local = localMap.get(key);
      const bestScore = Math.max(st.bestScore, local ? local.bestScore : 0);
      const bestGrade = Math.max(st.bestGrade, local ? local.bestGrade : 0);
      const totalScore = Math.max(st.totalScore, local ? local.totalScore : 0);
      const sessions = Math.max(st.sessions, local ? local.sessions : 0);
      const gamesSet = new Set(st.games || []);
      if (local && local.games) local.games.forEach((g) => gamesSet.add(g));
      const gamesLabel = Array.from(gamesSet).slice(0, 2).join(', ') || 'Videojuegos';

      merged.set(key, {
        name: st.name,
        group: GROUP_LABELS[st.group] || st.group,
        stars: scoreToStars(bestScore, bestGrade),
        bestScore,
        totalScore,
        bestGrade,
        sessions,
        detail: `${gamesLabel} • ${sessions} partida${sessions === 1 ? '' : 's'}`
      });
    });

    localMap.forEach((item, key) => {
      if (!merged.has(key) && (item.bestScore > 0 || item.sessions > 0)) {
        const gamesLabel = Array.from(item.games).slice(0, 2).join(', ') || 'Videojuegos';
        merged.set(key, {
          name: item.name,
          group: GROUP_LABELS[item.group] || item.group || 'EST 41',
          stars: scoreToStars(item.bestScore, item.bestGrade),
          bestScore: item.bestScore,
          totalScore: item.totalScore,
          bestGrade: item.bestGrade,
          sessions: item.sessions,
          detail: `${gamesLabel} • ${item.sessions} partida${item.sessions === 1 ? '' : 's'}`
        });
      }
    });

    const list = Array.from(merged.values());
    list.sort((a, b) => b.bestScore - a.bestScore || b.bestGrade - a.bestGrade || b.totalScore - a.totalScore || b.sessions - a.sessions);
    return list.slice(0, 10);
  }

  async function renderTop10Panel(containerId, options = {}) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const scope = options.scope === 'secundaria' ? 'secundaria' : 'primaria';
    const dark = options.theme === 'dark';
    let currentGroup = options.defaultGroup || 'ALL';

    const cardBg = dark
      ? 'background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.35);color:#f8fafc;'
      : 'background:#ffffff;border:2px solid #fde68a;color:#0f172a;';
    const subColor = dark ? '#94a3b8' : '#475569';
    const rowBg = dark ? 'background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.2);' : 'background:#fffbeb;border:1px solid #fde68a;';
    const selectStyle = dark
      ? 'background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:8px;padding:4px 8px;font-size:0.75rem;font-weight:700;'
      : 'background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;padding:4px 8px;font-size:0.75rem;font-weight:700;';

    container.innerHTML = `
      <div style="${cardBg}border-radius:18px;padding:14px 16px;text-align:left;box-shadow:0 4px 14px rgba(15,23,42,0.06);">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
          <div>
            <div style="font-weight:800;font-size:0.95rem;display:flex;align-items:center;gap:6px;">
              <span>🏆</span>
              <span>Top 10 Mejores Récords en Juegos • ${scope === 'secundaria' ? 'Secundaria EST 41' : 'Primaria 3.º A'}</span>
            </div>
            <div style="font-size:0.75rem;color:${subColor};font-weight:600;margin-top:2px;">
              Mejores puntajes récord en videojuegos educativos (0 a 5 estrellas ★)
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            ${scope === 'secundaria' ? `
              <select data-lb-group style="${selectStyle}" aria-label="Filtrar Top 10 por grupo">
                <option value="ALL">Todos los grupos</option>
                <option value="1A">1.º A</option>
                <option value="1B">1.º B</option>
                <option value="2B">2.º B</option>
                <option value="3C">3.º C</option>
              </select>
            ` : ''}
            <button type="button" data-lb-refresh style="${selectStyle}cursor:pointer;" title="Actualizar ranking">↻</button>
          </div>
        </div>
        <div data-lb-list style="display:flex;flex-direction:column;gap:6px;">
          <div style="font-size:0.8rem;color:${subColor};padding:8px 0;">Cargando Top 10 de récords en juegos…</div>
        </div>
      </div>
    `;

    const listEl = container.querySelector('[data-lb-list]');
    const groupSel = container.querySelector('[data-lb-group]');
    const refreshBtn = container.querySelector('[data-lb-refresh]');
    if (groupSel) groupSel.value = currentGroup;

    async function refresh() {
      if (listEl) listEl.innerHTML = `<div style="font-size:0.8rem;color:${subColor};padding:6px 0;">Consultando récords de juegos…</div>`;
      const top10 = await buildTop10(scope, currentGroup);
      if (!listEl) return;
      if (!top10.length) {
        listEl.innerHTML = `
          <div style="${rowBg}border-radius:12px;padding:10px 12px;font-size:0.8rem;color:${subColor};font-weight:600;">
            Aún no hay récords registrados en los juegos para este grupo. ¡Juega una partida para establecer el primer récord!
          </div>
        `;
        return;
      }
      const medals = ['🥇', '🥈', '🥉', '4°', '5°', '6°', '7°', '8°', '9°', '10°'];
      listEl.innerHTML = top10.map((st, idx) => `
        <div style="${rowBg}border-radius:12px;padding:8px 11px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
            <span style="font-size:0.95rem;font-weight:800;min-width:26px;text-align:center;">${medals[idx] || (idx + 1) + '°'}</span>
            <div style="min-width:0;">
              <div style="font-weight:800;font-size:0.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(st.name)}</div>
              <div style="font-size:0.7rem;color:${subColor};font-weight:600;">${escapeHtml(st.group)} • ${escapeHtml(st.detail)}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            ${renderStarsHtml(st.stars, dark)}
            <span style="font-weight:800;font-size:0.76rem;padding:2px 8px;border-radius:999px;background:${dark ? 'rgba(56,189,248,0.2)' : '#fef3c7'};color:${dark ? '#7dd3fc' : '#92400e'};white-space:nowrap;">
              ${formatPts(st.bestScore)} pts
            </span>
          </div>
        </div>
      `).join('');
    }

    if (groupSel) {
      groupSel.addEventListener('change', (e) => {
        currentGroup = e.target.value;
        refresh();
      });
    }
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        if (scope === 'secundaria') {
          Object.keys(secCache).forEach((k) => delete secCache[k]);
        } else {
          primariaCache = null;
        }
        refresh();
      });
    }

    refresh();
  }

  window.PortalLeaderboard = {
    gradeToStars,
    scoreToStars,
    recordAchievement,
    renderTop10Panel,
    renderTop5Panel: renderTop10Panel
  };
})();

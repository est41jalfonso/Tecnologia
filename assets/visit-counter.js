/**
 * PortalVisitCounter — Contador global de ingresos por sección (iniciado en 0)
 * Registra en la Base Maestra de Google Sheets (VISITAS_PORTAL) y muestra el total en vivo.
 */
(function () {
  const SEC_DB_URL = 'https://script.google.com/macros/s/AKfycbz3BqG3ZjnbU82z1VC2jw4ZMQVWs5Fmudb_0y0dPQ7Frr5_91CRnLtCHjSBFypCp30d/exec';
  const LOCAL_KEY = 'portal_visit_counts_v1';

  function readLocalCounts() {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        inicio: Math.max(0, Number(parsed.inicio) || 0),
        secundaria: Math.max(0, Number(parsed.secundaria) || 0),
        primaria: Math.max(0, Number(parsed.primaria) || 0)
      };
    } catch {
      return { inicio: 0, secundaria: 0, primaria: 0 };
    }
  }

  function writeLocalCounts(counts) {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(counts));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  async function init(pageKey, elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;
    const key = pageKey === 'secundaria' || pageKey === 'primaria' ? pageKey : 'inicio';

    // Mostrar 0 inicialmente mientras responde el servidor
    el.textContent = '0';

    try {
      const resp = await fetch(`${SEC_DB_URL}?action=visit&page=${encodeURIComponent(key)}&_ts=${Date.now()}`, {
        cache: 'no-store'
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.ok && typeof data.count === 'number') {
          el.textContent = Number(data.count).toLocaleString('es-MX');
          if (data.counts) writeLocalCounts(data.counts);
          return;
        }
      }
    } catch {
      // Respaldo local si no hay conexión o aún no se actualiza Apps Script
    }

    const counts = readLocalCounts();
    counts[key] = (counts[key] || 0) + 1;
    writeLocalCounts(counts);
    el.textContent = Number(counts[key]).toLocaleString('es-MX');
  }

  window.PortalVisitCounter = { init };
})();

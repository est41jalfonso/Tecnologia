// Banco educativo de 100 casillas para Serpientes y Escaleras NEM (1.° de Secundaria - Colección Ximhai CONALITEG)
window.SERPIENTES_NEM_DATA = (function () {
  const CONALITEG_BASE = 'https://libros.conaliteg.gob.mx/pdf-reader/reader.html?nivel=secundaria&ciclo=2026&clave=';

  const CAMPOS = {
    lenguajes: {
      id: 'lenguajes',
      label: 'Lenguajes',
      short: 'Lenguajes',
      color: '#0284c7',
      bg: '#e0f2fe',
      ring: '#38bdf8',
      bookCode: 'S1LEA',
      bookTitle: 'Colección Ximhai. Lenguajes. Primer grado'
    },
    saberes: {
      id: 'saberes',
      label: 'Saberes y Pensamiento Científico',
      short: 'Saberes',
      color: '#7c3aed',
      bg: '#f3e8ff',
      ring: '#c084fc',
      bookCode: 'S1SAA',
      bookTitle: 'Colección Ximhai. Saberes y pensamiento científico. Primer grado'
    },
    etica: {
      id: 'etica',
      label: 'Ética, Naturaleza y Sociedades',
      short: 'Ética y Soc.',
      color: '#d97706',
      bg: '#fef3c7',
      ring: '#fbbf24',
      bookCode: 'S1ETA',
      bookTitle: 'Colección Ximhai. Ética, naturaleza y sociedades. Primer grado'
    },
    humano: {
      id: 'humano',
      label: 'De lo Humano y lo Comunitario',
      short: 'Humano y Com.',
      color: '#e11d48',
      bg: '#ffe4e6',
      ring: '#fb7185',
      bookCode: 'S1HUA',
      bookTitle: 'Colección Ximhai. De lo humano y lo comunitario. Primer grado'
    }
  };

  // Escaleras (suben) y Serpientes (bajan) con extremos únicos
  const LADDERS = {
    4: 25,
    13: 46,
    21: 42,
    33: 49,
    50: 69,
    62: 81,
    71: 91,
    74: 95
  };

  const SNAKES = {
    27: 6,
    39: 17,
    47: 26,
    56: 36,
    66: 44,
    79: 59,
    88: 68,
    97: 78
  };

  // 25 conceptos base con dibujo SVG propio y múltiples preguntas del grado 1° (Colección Ximhai)
  const CONCEPTS = [
    // LENGUAJES (S1LEA, S1MLA, S1INA)
    {
      campo: 'lenguajes',
      bookCode: 'S1LEA',
      bookTitle: 'Colección Ximhai. Lenguajes (1.°)',
      concept: 'La Metáfora',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gMetBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#f0f9ff"/><stop offset="100%" stop-color="#bae6fd"/></radialGradient><linearGradient id="gMetFeather" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7dd3fc"/><stop offset="55%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0c4a6e"/></linearGradient><radialGradient id="gMetStar" cx="35%" cy="35%" r="65%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="100%" stop-color="#eab308"/></radialGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gMetBg)"/><ellipse cx="32" cy="52" rx="16" ry="3.5" fill="rgba(12,74,110,0.16)"/><path d="M16 45c7-18 24-25 32-27-2 11-10 24-28 29z" fill="url(#gMetFeather)" stroke="#075985" stroke-width="1.5"/><path d="M16 45l-4 6" stroke="#0c4a6e" stroke-width="3.2" stroke-linecap="round"/><path d="M21 40c8-8 16-14 23-18" stroke="#e0f2fe" stroke-width="1.5" stroke-linecap="round" opacity="0.75"/><circle cx="46" cy="17" r="5" fill="url(#gMetStar)"/><circle cx="44.5" cy="15.5" r="1.5" fill="#ffffff" opacity="0.85"/></svg>',
      textExcerpt: 'En el libro de Lenguajes (Colección Ximhai), la metáfora es una figura retórica que identifica dos realidades distintas por su semejanza sin usar nexos comparativos.',
      questions: [
        { q: 'Según el texto y la pluma poética 3D del dibujo, ¿qué caracteriza a una metáfora?', opts: ['Identifica dos elementos por semejanza sin usar "como"', 'Siempre lleva la palabra "igual que"', 'Es una lista de datos numéricos', 'Describe únicamente fechas históricas'], ans: 0 },
        { q: '¿Cuál de las siguientes expresiones del libro de Lenguajes es una metáfora?', opts: ['"Tus ojos son dos luceros"', '"Tus ojos brillan como el sol"', '"Ayer fui a la biblioteca"', '"El libro tiene 200 páginas"'], ans: 0 }
      ]
    },
    {
      campo: 'lenguajes',
      bookCode: 'S1LEA',
      bookTitle: 'Colección Ximhai. Lenguajes (1.°)',
      concept: 'Diversidad Lingüística',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gDivBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#f0f9ff"/><stop offset="100%" stop-color="#bae6fd"/></radialGradient><linearGradient id="gDivB1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0369a1"/></linearGradient><linearGradient id="gDivB2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a5f3fc"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gDivBg)"/><rect x="10" y="16" width="28" height="17" rx="6" fill="url(#gDivB1)" stroke="#0c4a6e" stroke-width="1.2"/><rect x="26" y="31" width="28" height="17" rx="6" fill="url(#gDivB2)" stroke="#0369a1" stroke-width="1.2"/><text x="24" y="27.5" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="800">Hola</text><text x="40" y="42.5" text-anchor="middle" fill="#ffffff" font-size="8" font-weight="800">Niltze</text></svg>',
      textExcerpt: 'México es un país plurilingüe: además del español se hablan 68 agrupaciones lingüísticas indígenas como el náhuatl, maya y zapoteco.',
      questions: [
        { q: 'Al observar los globos de diálogo ("Hola / Niltze"), ¿qué refleja la diversidad lingüística en México?', opts: ['La convivencia de 68 agrupaciones lingüísticas indígenas y el español', 'Que solo existe un idioma oficial en todo el continente', 'Que las lenguas indígenas ya no se hablan', 'Que todas las palabras se escriben igual'], ans: 0 },
        { q: '¿Por qué es importante preservar las lenguas originarias según Lenguajes 1.°?', opts: ['Guardan historia, conocimientos y visión del mundo de los pueblos', 'Para complicar la comunicación escolar', 'Solo sirven para hacer diccionarios antiguos', 'Porque lo exige la ortografía inglesa'], ans: 0 }
      ]
    },
    {
      campo: 'lenguajes',
      bookCode: 'S1LEA',
      bookTitle: 'Colección Ximhai. Lenguajes (1.°)',
      concept: 'Texto Argumentativo',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gArgBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#f0f9ff"/><stop offset="100%" stop-color="#bae6fd"/></radialGradient><linearGradient id="gArgDoc" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#e2e8f0"/></linearGradient><radialGradient id="gArgSeal" cx="35%" cy="35%" r="65%"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#d97706"/></radialGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gArgBg)"/><rect x="18" y="14" width="30" height="38" rx="4" fill="#94a3b8" opacity="0.35"/><rect x="15" y="12" width="30" height="38" rx="4" fill="url(#gArgDoc)" stroke="#0284c7" stroke-width="2"/><path d="M21 21h18M21 28h18M21 35h11" stroke="#0369a1" stroke-width="2.4" stroke-linecap="round"/><circle cx="44" cy="42" r="8" fill="url(#gArgSeal)" stroke="#b45309" stroke-width="1.2"/><path d="M40.5 42l2.3 2.4 4.7-4.7" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/></svg>',
      textExcerpt: 'Un texto argumentativo presenta una postura o tesis respaldada por razones, ejemplos y evidencias para persuadir al lector.',
      questions: [
        { q: 'De acuerdo con el documento validado del dibujo, ¿qué necesita una tesis en un texto argumentativo?', opts: ['Razones y evidencias que la respalden', 'Únicamente dibujos sin texto', 'Solo signos de exclamación', 'Un listado de verbos en infinitivo'], ans: 0 },
        { q: '¿Cuál es el propósito principal de un texto argumentativo en 1.° de Secundaria?', opts: ['Sustentar una postura y convencer con argumentos sólidos', 'Contar un cuento fantástico sin moraleja', 'Enumerar ingredientes de cocina', 'Copiar noticias sin analizarlas'], ans: 0 }
      ]
    },
    {
      campo: 'lenguajes',
      bookCode: 'S1MLA',
      bookTitle: 'Colección Ximhai. Múltiples lenguajes (1.°)',
      concept: 'Narrativa y Crónica',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gCroBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#f0f9ff"/><stop offset="100%" stop-color="#bae6fd"/></radialGradient><linearGradient id="gCroP1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient><linearGradient id="gCroP2" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#ffffff"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gCroBg)"/><rect x="11" y="21" width="42" height="28" rx="3" fill="#0369a1"/><path d="M13 19c9-4 19 0 19 0v26s-10-4-19 0z" fill="url(#gCroP1)" stroke="#0284c7" stroke-width="1.6"/><path d="M51 19c-9-4-19 0-19 0v26s10-4 19 0z" fill="url(#gCroP2)" stroke="#0284c7" stroke-width="1.6"/><path d="M17 25h10M17 31h10M37 25h10M37 31h10" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/></svg>',
      textExcerpt: 'La crónica narra hechos reales en orden cronológico incorporando la mirada y detalles del autor sobre lo ocurrido en su comunidad.',
      questions: [
        { q: 'Observando el libro abierto de Múltiples Lenguajes, ¿cómo organiza los hechos una crónica?', opts: ['En orden cronológico (secuencia temporal)', 'En orden alfabético inverso', 'Sin importar cuándo ocurrieron', 'Mediante fórmulas químicas'], ans: 0 },
        { q: '¿Qué diferencia a una crónica de una noticia breve?', opts: ['Incluye descripciones detalladas y la perspectiva del cronista', 'Solo tiene título y fecha', 'Se escribe únicamente en verso', 'No puede hablar de sucesos reales'], ans: 0 }
      ]
    },
    {
      campo: 'lenguajes',
      bookCode: 'S1INA',
      bookTitle: 'Uérakua anapu uantakua. English (1.°)',
      concept: 'Communication in English',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gEngBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#f0f9ff"/><stop offset="100%" stop-color="#bae6fd"/></radialGradient><radialGradient id="gEngGlobe" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#7dd3fc"/><stop offset="60%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0c4a6e"/></radialGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gEngBg)"/><ellipse cx="32" cy="52" rx="14" ry="3" fill="rgba(12,74,110,0.2)"/><circle cx="32" cy="31" r="17" fill="url(#gEngGlobe)"/><ellipse cx="32" cy="31" rx="7.5" ry="17" fill="none" stroke="#e0f2fe" stroke-width="1.5" opacity="0.8"/><path d="M15 31h34" stroke="#e0f2fe" stroke-width="1.5" opacity="0.8"/><rect x="19" y="24" width="26" height="14" rx="5" fill="#ffffff" opacity="0.92"/><text x="32" y="34.5" text-anchor="middle" fill="#0c4a6e" font-size="9.5" font-weight="900">ABC</text></svg>',
      textExcerpt: 'En Inglés 1.° se practican saludos, presentaciones personales y preguntas básicas (Who, What, Where) para interactuar en contextos cotidianos.',
      questions: [
        { q: 'Según el libro de Inglés 1.°, ¿qué pregunta usarías para saber dónde vive un compañero?', opts: ['Where do you live?', 'What time is it?', 'How old are you?', 'Who is the teacher?'], ans: 0 },
        { q: '¿Cuál es una presentación personal correcta en inglés?', opts: ['Hello, my name is Ana and I am twelve years old.', 'Goodbye, yesterday I went.', 'Yes, the book is blue.', 'Where is my pencil?'], ans: 0 }
      ]
    },
    {
      campo: 'lenguajes',
      bookCode: 'S1LEA',
      bookTitle: 'Colección Ximhai. Lenguajes (1.°)',
      concept: 'La Entrevista',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gEntBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#f0f9ff"/><stop offset="100%" stop-color="#bae6fd"/></radialGradient><linearGradient id="gEntMic" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7dd3fc"/><stop offset="50%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0c4a6e"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gEntBg)"/><ellipse cx="32" cy="51" rx="11" ry="2.5" fill="rgba(12,74,110,0.22)"/><rect x="26" y="13" width="12" height="21" rx="6" fill="url(#gEntMic)" stroke="#075985" stroke-width="1.2"/><path d="M28 19h8M28 24h8" stroke="#e0f2fe" stroke-width="1.3" opacity="0.8"/><path d="M21 28a11 11 0 0 0 22 0" fill="none" stroke="#0c4a6e" stroke-width="2.6" stroke-linecap="round"/><path d="M32 39v9M23 49h18" stroke="#0c4a6e" stroke-width="2.8" stroke-linecap="round"/></svg>',
      textExcerpt: 'La entrevista es un diálogo planeado mediante un guion de preguntas abiertas y cerradas para obtener información directa de una persona.',
      questions: [
        { q: 'Con base en el micrófono 3D del dibujo, ¿qué herramienta se elabora antes de realizar una entrevista?', opts: ['Un guion de preguntas claras y pertinentes', 'Una tabla periódica', 'Un plano arquitectónico', 'Una lista de asistencia'], ans: 0 },
        { q: '¿Qué ventaja tienen las preguntas abiertas en una entrevista?', opts: ['Permiten al entrevistado explicar sus ideas con detalle', 'Solo se responden con "sí" o "no"', 'Evitan que la persona hable', 'Sirven únicamente para exámenes de matemáticas'], ans: 0 }
      ]
    },

    // SABERES Y PENSAMIENTO CIENTÍFICO (S1SAA)
    {
      campo: 'saberes',
      bookCode: 'S1SAA',
      bookTitle: 'Colección Ximhai. Saberes y pensamiento científico (1.°)',
      concept: 'La Célula',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gCelBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#ecfdf5"/><stop offset="100%" stop-color="#a7f3d0"/></radialGradient><radialGradient id="gCelBody" cx="38%" cy="35%" r="65%"><stop offset="0%" stop-color="#a7f3d0"/><stop offset="65%" stop-color="#34d399"/><stop offset="100%" stop-color="#059669"/></radialGradient><radialGradient id="gCelNuc" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#6ee7b7"/><stop offset="55%" stop-color="#047857"/><stop offset="100%" stop-color="#064e3b"/></radialGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gCelBg)"/><ellipse cx="32" cy="49" rx="18" ry="3.5" fill="rgba(6,78,59,0.18)"/><ellipse cx="32" cy="32" rx="21" ry="15" fill="url(#gCelBody)" stroke="#047857" stroke-width="2"/><circle cx="32" cy="32" r="6.5" fill="url(#gCelNuc)"/><circle cx="30" cy="30" r="1.8" fill="#ffffff" opacity="0.7"/><ellipse cx="19" cy="29" rx="3" ry="1.8" fill="#fef08a"/><ellipse cx="44" cy="35" rx="3" ry="1.8" fill="#fef08a"/></svg>',
      textExcerpt: 'La célula es la unidad estructural y funcional básica de todos los seres vivos; contiene material genético en el núcleo (en eucariotas) y organelos en el citoplasma.',
      questions: [
        { q: 'Observando el esquema celular 3D del dibujo, ¿qué estructura central controla las funciones y guarda el ADN en células eucariotas?', opts: ['El núcleo', 'La pared de vidrio', 'El esqueleto óseo', 'La clorofila aérea'], ans: 0 },
        { q: 'Según Saberes y Pensamiento Científico 1.°, ¿por qué se dice que la célula es la unidad básica de la vida?', opts: ['Porque todo ser vivo está formado por una o más células que realizan funciones vitales', 'Porque solo existe en las plantas grandes', 'Porque es más grande que un órgano', 'Porque no requiere energía'], ans: 0 }
      ]
    },
    {
      campo: 'saberes',
      bookCode: 'S1SAA',
      bookTitle: 'Colección Ximhai. Saberes y pensamiento científico (1.°)',
      concept: 'Ecosistemas y Cadenas',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gEcoBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#ecfdf5"/><stop offset="100%" stop-color="#a7f3d0"/></radialGradient><linearGradient id="gEcoHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6ee7b7"/><stop offset="100%" stop-color="#059669"/></linearGradient><radialGradient id="gEcoSun" cx="35%" cy="35%" r="65%"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#f59e0b"/></radialGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gEcoBg)"/><circle cx="44" cy="20" r="6.5" fill="url(#gEcoSun)"/><path d="M14 46c0-10 8-18 18-18s18 8 18 18z" fill="url(#gEcoHill)"/><path d="M25 46V31" stroke="#78350f" stroke-width="3" stroke-linecap="round"/><circle cx="25" cy="26" r="7" fill="#10b981"/><circle cx="23" cy="24" r="2.2" fill="#a7f3d0" opacity="0.7"/></svg>',
      textExcerpt: 'Un ecosistema integra factores bióticos (seres vivos) y abióticos (agua, luz solar, suelo) que interactúan mediante el flujo de energía.',
      questions: [
        { q: 'En el dibujo del ecosistema, ¿cuál es un factor abiótico indispensable para la fotosíntesis?', opts: ['La luz del sol', 'El conejo herbívoro', 'Los hongos descomponedores', 'Las aves'], ans: 0 },
        { q: '¿Qué papel cumplen las plantas en una cadena trófica?', opts: ['Son organismos productores que transforman energía solar en alimento', 'Son consumidores terciarios', 'No participan en el ciclo de energía', 'Solo consumen carne'], ans: 0 }
      ]
    },
    {
      campo: 'saberes',
      bookCode: 'S1SAA',
      bookTitle: 'Colección Ximhai. Saberes y pensamiento científico (1.°)',
      concept: 'Ecuaciones Lineales',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gEcuBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#ecfdf5"/><stop offset="100%" stop-color="#a7f3d0"/></radialGradient><linearGradient id="gEcuBox" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#065f46"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gEcuBg)"/><rect x="13" y="23" width="40" height="22" rx="6" fill="#064e3b" opacity="0.3"/><rect x="12" y="20" width="40" height="22" rx="6" fill="url(#gEcuBox)" stroke="#a7f3d0" stroke-width="1.5"/><text x="32" y="34.5" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="800">2x+4=10</text></svg>',
      textExcerpt: 'En Matemáticas 1.°, una ecuación de primer grado representa una igualdad con una incógnita (x) cuyo valor se encuentra despejando mediante operaciones inversas.',
      questions: [
        { q: 'Observando la ecuación del dibujo (2x + 4 = 10), ¿cuál es el valor correcto de x?', opts: ['x = 3', 'x = 7', 'x = 5', 'x = 14'], ans: 0 },
        { q: '¿Qué operación inversa se aplica primero para despejar x en 2x + 4 = 10?', opts: ['Restar 4 en ambos lados de la igualdad', 'Multiplicar por 10', 'Sumar 4 al lado izquierdo únicamente', 'Elevar al cuadrado'], ans: 0 }
      ]
    },
    {
      campo: 'saberes',
      bookCode: 'S1SAA',
      bookTitle: 'Colección Ximhai. Saberes y pensamiento científico (1.°)',
      concept: 'Fracciones y Porcentajes',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gFraBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#ecfdf5"/><stop offset="100%" stop-color="#a7f3d0"/></radialGradient><radialGradient id="gFraPie" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#d1fae5"/><stop offset="100%" stop-color="#6ee7b7"/></radialGradient><linearGradient id="gFraSlice" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#047857"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gFraBg)"/><ellipse cx="32" cy="51" rx="15" ry="3" fill="rgba(6,78,59,0.2)"/><circle cx="32" cy="31" r="17" fill="url(#gFraPie)" stroke="#047857" stroke-width="2"/><path d="M32 31V14a17 17 0 0 1 17 17z" fill="url(#gFraSlice)"/><text x="24" y="40" fill="#064e3b" font-size="9" font-weight="900">25%</text></svg>',
      textExcerpt: 'Las fracciones, decimales y porcentajes expresan partes de un todo; por ejemplo, 1/4 equivale a 0.25 y al 25%.',
      questions: [
        { q: 'Según la gráfica circular 3D del dibujo (25% sombreado), ¿a qué fracción equivale el 25%?', opts: ['1/4', '1/2', '3/4', '1/5'], ans: 0 },
        { q: 'Si un libro cuesta $200 y tiene 25% de descuento, ¿cuánto se descuenta?', opts: ['$50', '$25', '$100', '$150'], ans: 0 }
      ]
    },
    {
      campo: 'saberes',
      bookCode: 'S1SAA',
      bookTitle: 'Colección Ximhai. Saberes y pensamiento científico (1.°)',
      concept: 'Biodiversidad en México',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gBioBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#ecfdf5"/><stop offset="100%" stop-color="#a7f3d0"/></radialGradient><linearGradient id="gBioLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6ee7b7"/><stop offset="100%" stop-color="#047857"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gBioBg)"/><path d="M21 45c0-11 9-20 21-20-2 11-9 20-21 20z" fill="url(#gBioLeaf)" stroke="#065f46" stroke-width="1.6"/><path d="M21 45c6-6 12-12 18-17" stroke="#d1fae5" stroke-width="1.5" stroke-linecap="round"/><circle cx="24" cy="23" r="5" fill="#fbbf24"/><circle cx="43" cy="40" r="4.5" fill="#fb7185"/></svg>',
      textExcerpt: 'México es un país megadiverso por su variedad de climas, relieves y especies endémicas como el ajolote y la vaquita marina.',
      questions: [
        { q: '¿Qué significa que una especie como el ajolote sea endémica de México?', opts: ['Que habita de forma natural únicamente en una región específica', 'Que vive en todos los océanos del mundo', 'Que fue traída de Europa', 'Que solo existe en zoológicos'], ans: 0 },
        { q: '¿Qué factor geográfico favorece la megadiversidad de México según el libro de 1.°?', opts: ['Su variedad de climas, montañas, costas y selvas', 'Que tiene un solo clima desértico', 'Que no tiene cadenas montañosas', 'Que carece de ríos'], ans: 0 }
      ]
    },
    {
      campo: 'saberes',
      bookCode: 'S1SAA',
      bookTitle: 'Colección Ximhai. Saberes y pensamiento científico (1.°)',
      concept: 'Energía y Calor',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gEneBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#ecfdf5"/><stop offset="100%" stop-color="#a7f3d0"/></radialGradient><radialGradient id="gEneSun" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#fef08a"/><stop offset="65%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></radialGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gEneBg)"/><circle cx="32" cy="32" r="11" fill="url(#gEneSun)"/><circle cx="29" cy="29" r="3" fill="#ffffff" opacity="0.65"/><path d="M32 13v5M32 46v5M13 32h5M46 32h5M19 19l4 4M41 41l4 4M45 19l-4 4M23 41l-4 4" stroke="#d97706" stroke-width="3" stroke-linecap="round"/></svg>',
      textExcerpt: 'La energía se transforma y no se destruye; el Sol es nuestra fuente principal de energía luminosa y térmica.',
      questions: [
        { q: 'Observando el Sol 3D del dibujo, ¿en qué tipo de energía transforman la luz solar las plantas?', opts: ['Energía química (mediante la fotosíntesis)', 'Energía nuclear', 'Energía sonora', 'Energía magnética'], ans: 0 },
        { q: '¿Cuál de las siguientes fuentes de energía es renovable?', opts: ['La energía solar', 'El carbón mineral', 'El petróleo', 'El gas natural'], ans: 0 }
      ]
    },

    // ÉTICA, NATURALEZA Y SOCIEDADES (S1ETA, S1HPA)
    {
      campo: 'etica',
      bookCode: 'S1ETA',
      bookTitle: 'Colección Ximhai. Ética, naturaleza y sociedades (1.°)',
      concept: 'Derechos Humanos',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gDerBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#fde68a"/></radialGradient><linearGradient id="gDerSh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="60%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gDerBg)"/><path d="M32 13l15 6v13c0 9-6 16-15 20-9-4-15-11-15-20V19z" fill="url(#gDerSh)" stroke="#92400e" stroke-width="1.8"/><path d="M25 32l5 5 9-9" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      textExcerpt: 'Los derechos humanos son inherentes a todas las personas sin distinción; garantizan dignidad, igualdad, educación y libertad.',
      questions: [
        { q: 'Con base en el escudo protector 3D del dibujo, ¿para quiénes aplican los derechos humanos?', opts: ['Para todas las personas sin distinción alguna', 'Solo para mayores de 18 años', 'Únicamente para quienes tienen trabajo', 'Solo en tiempo de elecciones'], ans: 0 },
        { q: '¿Cuál es un derecho fundamental de niñas, niños y adolescentes en México?', opts: ['El derecho a la educación, salud y una vida libre de violencia', 'Trabajar jornadas nocturnas', 'Pagar impuestos aduanales', 'Votar en elecciones federales'], ans: 0 }
      ]
    },
    {
      campo: 'etica',
      bookCode: 'S1ETA',
      bookTitle: 'Colección Ximhai. Ética, naturaleza y sociedades (1.°)',
      concept: 'Democracia y Participación',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gDemBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#fde68a"/></radialGradient><linearGradient id="gDemBox" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gDemBg)"/><ellipse cx="32" cy="50" rx="16" ry="3" fill="rgba(146,64,14,0.2)"/><rect x="16" y="26" width="32" height="21" rx="4" fill="url(#gDemBox)" stroke="#78350f" stroke-width="1.8"/><rect x="23" y="29" width="18" height="3" rx="1.5" fill="#451a03"/><rect x="27" y="14" width="10" height="15" rx="1.5" fill="#ffffff" stroke="#78350f" stroke-width="1.6"/></svg>',
      textExcerpt: 'La democracia es una forma de gobierno y de vida basada en el diálogo, el respeto a la ley y la participación ciudadana.',
      questions: [
        { q: 'Observando la urna de votación 3D del dibujo, ¿qué valor sostiene la vida democrática en la escuela y el país?', opts: ['La participación informada, el diálogo y el respeto a los acuerdos', 'Imponer decisiones sin escuchar a nadie', 'Ignorar las normas de convivencia', 'Excluir a las minorías'], ans: 0 },
        { q: '¿Cómo pueden participar democráticamente los estudiantes de 1.° de Secundaria?', opts: ['Dialogando, eligiendo representantes y proponiendo mejoras escolares', 'Guardando silencio ante las injusticias', 'Rompiendo el reglamento', 'Dejando que otros decidan siempre'], ans: 0 }
      ]
    },
    {
      campo: 'etica',
      bookCode: 'S1ETA',
      bookTitle: 'Colección Ximhai. Ética, naturaleza y sociedades (1.°)',
      concept: 'Espacio Geográfico y Relieve',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gGeoBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#fde68a"/></radialGradient><linearGradient id="gGeoMtn" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#92400e"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gGeoBg)"/><path d="M12 46l14-22 10 14 8-10 8 18z" fill="url(#gGeoMtn)"/><path d="M22 30l4-6 4 6z" fill="#ffffff" opacity="0.9"/><path d="M41 33l3-5 3 5z" fill="#ffffff" opacity="0.85"/></svg>',
      textExcerpt: 'El espacio geográfico resulta de la interacción entre la naturaleza y la sociedad; incluye componentes naturales como el relieve, clima y ríos.',
      questions: [
        { q: 'Según las montañas 3D del dibujo, ¿qué componente del espacio geográfico representan?', opts: ['Un componente natural (el relieve)', 'Un componente económico', 'Un componente político', 'Un medio de transporte'], ans: 0 },
        { q: '¿Para qué sirven las coordenadas geográficas (latitud y longitud) en Geografía 1.°?', opts: ['Para localizar con exactitud cualquier lugar en la superficie terrestre', 'Para medir la temperatura del agua', 'Para calcular la edad de un fósil', 'Para contar habitantes únicamente'], ans: 0 }
      ]
    },
    {
      campo: 'etica',
      bookCode: 'S1HPA',
      bookTitle: 'Historia del pueblo mexicano / Ética (1.°)',
      concept: 'Pueblos Originarios de México',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gPirBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#fde68a"/></radialGradient><linearGradient id="gPir1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#d97706"/><stop offset="100%" stop-color="#92400e"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gPirBg)"/><path d="M15 47h34l-4-8H19z" fill="url(#gPir1)"/><path d="M21 39h22l-4-8H25z" fill="#f59e0b"/><path d="M26 31h12v-9H26z" fill="#fbbf24" stroke="#92400e" stroke-width="1.2"/></svg>',
      textExcerpt: 'Las civilizaciones mesoamericanas (como olmecas, mayas, zapotecas y mexicas) desarrollaron agricultura de milpa, calendarios y arquitectura monumental.',
      questions: [
        { q: 'Observando la pirámide escalonada 3D del dibujo, ¿qué sistema agrícola tradicional mesoamericano combina maíz, frijol y calabaza?', opts: ['La milpa', 'La ganadería extensiva', 'El monocultivo industrial', 'La hidroponía espacial'], ans: 0 },
        { q: '¿Qué legado cultural nos dejaron los pueblos originarios de Mesoamérica?', opts: ['Calendarios, herbolaria, gastronomía del maíz y lenguas vivas', 'La máquina de vapor', 'El telégrafo eléctrico', 'La brújula europea'], ans: 0 }
      ]
    },
    {
      campo: 'etica',
      bookCode: 'S1ETA',
      bookTitle: 'Colección Ximhai. Ética, naturaleza y sociedades (1.°)',
      concept: 'Cultura de Paz',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gPazBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#fde68a"/></radialGradient><radialGradient id="gPazMed" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#fef3c7"/></radialGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gPazBg)"/><circle cx="32" cy="32" r="16" fill="url(#gPazMed)" stroke="#d97706" stroke-width="3.2"/><path d="M32 16v32M32 32l-11 11M32 32l11 11" stroke="#d97706" stroke-width="3" stroke-linecap="round"/></svg>',
      textExcerpt: 'La cultura de paz promueve resolver los conflictos de manera no violenta mediante la empatía, la mediación y el diálogo respetuoso.',
      questions: [
        { q: 'De acuerdo con el símbolo de paz 3D del dibujo, ¿cuál es la mejor forma de resolver un conflicto escolar?', opts: ['Mediante el diálogo, la escucha activa y la mediación', 'Con insultos o agresiones', 'Ignorando el problema hasta que empeore', 'Buscando venganza'], ans: 0 },
        { q: '¿Qué actitud fortalece la cultura de paz en el aula?', opts: ['La empatía y el respeto a las diferencias', 'La burla hacia los compañeros', 'La exclusión de opiniones distintas', 'El uso de apodos'], ans: 0 }
      ]
    },
    {
      campo: 'etica',
      bookCode: 'S1ETA',
      bookTitle: 'Colección Ximhai. Ética, naturaleza y sociedades (1.°)',
      concept: 'Sustentabilidad Ambiental',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gSusBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#fde68a"/></radialGradient><radialGradient id="gSusEarth" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#7dd3fc"/><stop offset="65%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0c4a6e"/></radialGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gSusBg)"/><ellipse cx="32" cy="51" rx="14" ry="3" fill="rgba(12,74,110,0.2)"/><circle cx="32" cy="31" r="16" fill="url(#gSusEarth)"/><path d="M23 25c4-2 8 2 10 6s6 4 8 2c-2 8-10 12-16 8s-6-12-2-16z" fill="#22c55e"/><circle cx="27" cy="23" r="3" fill="#ffffff" opacity="0.35"/></svg>',
      textExcerpt: 'El desarrollo sustentable busca satisfacer las necesidades actuales sin comprometer los recursos ni el bienestar de las futuras generaciones.',
      questions: [
        { q: 'Al ver el planeta Tierra 3D verde y azul del dibujo, ¿qué acción cotidiana contribuye a la sustentabilidad?', opts: ['Reducir, reutilizar y reciclar residuos, además de ahorrar agua y energía', 'Dejar las luces encendidas todo el día', 'Tirar plásticos en los ríos', 'Comprar productos desechables innecesarios'], ans: 0 },
        { q: '¿Por qué es urgente cuidar el agua dulce en nuestra comunidad?', opts: ['Porque es un recurso limitado esencial para la vida y los ecosistemas', 'Porque nunca se agota', 'Porque solo sirve para lavar autos', 'Porque el agua salada se bebe sin tratar'], ans: 0 }
      ]
    },

    // DE LO HUMANO Y LO COMUNITARIO (S1HUA, S1NLA)
    {
      campo: 'humano',
      bookCode: 'S1HUA',
      bookTitle: 'Colección Ximhai. De lo humano y lo comunitario (1.°)',
      concept: 'Sistemas Técnicos',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gTecBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fff1f2"/><stop offset="100%" stop-color="#fecdd3"/></radialGradient><radialGradient id="gTecGear" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fda4af"/><stop offset="60%" stop-color="#e11d48"/><stop offset="100%" stop-color="#881337"/></radialGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gTecBg)"/><circle cx="32" cy="32" r="12" fill="url(#gTecGear)" stroke="#881337" stroke-width="1.6"/><circle cx="32" cy="32" r="4.5" fill="#fff1f2"/><path d="M32 13v5M32 46v5M13 32h5M46 32h5M19 19l4 4M41 41l4 4M45 19l-4 4M23 41l-4 4" stroke="#be123c" stroke-width="3.8" stroke-linecap="round"/></svg>',
      textExcerpt: 'En Tecnología (De lo Humano y lo Comunitario), un sistema técnico articula personas, herramientas o máquinas, materiales y energía para transformar un insumo en producto.',
      questions: [
        { q: 'Observando el engrane metálico 3D del dibujo, ¿qué elementos interactúan en todo sistema técnico?', opts: ['Personas, medios técnicos (herramientas/máquinas), insumos y acciones', 'Únicamente electricidad sin personas', 'Solo papel y lápiz', 'Únicamente dinero'], ans: 0 },
        { q: '¿Cuál es el propósito de la tecnología según el libro de 1.°?', opts: ['Satisfacer necesidades e intereses humanos resolviendo problemas de forma eficiente', 'Reemplazar toda convivencia humana', 'Generar basura electrónica', 'Complicar las tareas simples'], ans: 0 }
      ]
    },
    {
      campo: 'humano',
      bookCode: 'S1HUA',
      bookTitle: 'Colección Ximhai. De lo humano y lo comunitario (1.°)',
      concept: 'Herramientas y Máquinas',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gHerBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fff1f2"/><stop offset="100%" stop-color="#fecdd3"/></radialGradient><linearGradient id="gHerTool" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fda4af"/><stop offset="100%" stop-color="#9f1239"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gHerBg)"/><path d="M21 45l19-19" stroke="#9f1239" stroke-width="5" stroke-linecap="round"/><path d="M35 19l9 9-4 4-9-9z" fill="url(#gHerTool)" stroke="#881337" stroke-width="1.5"/></svg>',
      textExcerpt: 'Las herramientas extienden las capacidades humanas (como la fuerza o precisión), mientras que las máquinas transforman energía para realizar un trabajo.',
      questions: [
        { q: 'Según la herramienta 3D del dibujo, ¿cómo ayudan las herramientas al cuerpo humano?', opts: ['Delegan y amplifican funciones como fuerza, corte o precisión', 'Eliminan la necesidad de pensar', 'Funcionan sin intervención humana alguna', 'Solo sirven para decorar'], ans: 0 },
        { q: '¿Qué diferencia a una máquina de una herramienta manual simple?', opts: ['La máquina aprovecha y transforma una fuente de energía externa o mecánica', 'La máquina siempre es de madera', 'La herramienta siempre usa gasolina', 'No existe ninguna diferencia'], ans: 0 }
      ]
    },
    {
      campo: 'humano',
      bookCode: 'S1HUA',
      bookTitle: 'Colección Ximhai. De lo humano y lo comunitario (1.°)',
      concept: 'Vida Saludable',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gVidBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fff1f2"/><stop offset="100%" stop-color="#fecdd3"/></radialGradient><radialGradient id="gVidHeart" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fb7185"/><stop offset="65%" stop-color="#e11d48"/><stop offset="100%" stop-color="#881337"/></radialGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gVidBg)"/><path d="M32 49s-15-9.5-15-21a8.5 8.5 0 0 1 15-5.5A8.5 8.5 0 0 1 47 28c0 11.5-15 21-15 21z" fill="url(#gVidHeart)"/><path d="M21 32h5l3-5 4 10 3-5h6" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      textExcerpt: 'El bienestar integral combina alimentación equilibrada (Plato del Bien Comer), hidratación con agua simple, actividad física diaria y descanso suficiente.',
      questions: [
        { q: 'Con base en el corazón activo 3D del dibujo, ¿qué hábito fortalece la salud integral en la adolescencia?', opts: ['Hacer actividad física regular, dormir bien y beber agua simple', 'Consumir refrescos y frituras a diario', 'Pasar 10 horas sentado sin descanso', 'Saltarse el desayuno siempre'], ans: 0 },
        { q: '¿Qué grupo del Plato del Bien Comer aporta principalmente vitaminas y fibra?', opts: ['Frutas y verduras', 'Azúcares refinados', 'Aceites procesados', 'Sal de mesa'], ans: 0 }
      ]
    },
    {
      campo: 'humano',
      bookCode: 'S1NLA',
      bookTitle: 'Nuestro libro de proyectos (1.°)',
      concept: 'Proyecto Comunitario',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gProBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fff1f2"/><stop offset="100%" stop-color="#fecdd3"/></radialGradient><radialGradient id="gProU" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fda4af"/><stop offset="100%" stop-color="#be123c"/></radialGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gProBg)"/><circle cx="21" cy="26" r="5" fill="#fb7185"/><circle cx="43" cy="26" r="5" fill="#f43f5e"/><circle cx="32" cy="22" r="6" fill="url(#gProU)"/><path d="M13 44c2-6 14-6 16 0M35 44c2-6 14-6 16 0M22 46c2-8 18-8 20 0" fill="#fda4af" stroke="#be123c" stroke-width="1.8"/></svg>',
      textExcerpt: 'Un proyecto comunitario parte de identificar una problemática real del entorno para planear y ejecutar soluciones colaborativas.',
      questions: [
        { q: 'Observando el equipo colaborativo del dibujo, ¿cuál es el primer paso de un proyecto comunitario?', opts: ['Detectar una necesidad o problema real de la escuela o comunidad', 'Comprar materiales sin tener un plan', 'Trabajar de forma aislada sin consultar a nadie', 'Saltarse la evaluación final'], ans: 0 },
        { q: '¿Por qué es valioso el trabajo colaborativo en los proyectos de 1.°?', opts: ['Suma talentos, fomenta el respeto y logra soluciones más completas', 'Evita que todos aprendan', 'Sirve para que solo una persona trabaje', 'Hace más lento cualquier acuerdo'], ans: 0 }
      ]
    },
    {
      campo: 'humano',
      bookCode: 'S1HUA',
      bookTitle: 'Colección Ximhai. De lo humano y lo comunitario (1.°)',
      concept: 'Proyecto de Vida',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gBruBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fff1f2"/><stop offset="100%" stop-color="#fecdd3"/></radialGradient><radialGradient id="gBruFace" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#ffe4e6"/></radialGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gBruBg)"/><circle cx="32" cy="32" r="17" fill="url(#gBruFace)" stroke="#e11d48" stroke-width="2.5"/><path d="M32 19l4.5 9.5L46 32l-9.5 4.5L32 46l-4.5-9.5L18 32l9.5-3.5z" fill="#fb7185" stroke="#be123c" stroke-width="1.2"/></svg>',
      textExcerpt: 'Construir un proyecto de vida implica reconocer gustos, fortalezas, valores y metas a corto, mediano y largo plazo.',
      questions: [
        { q: 'Según la brújula 3D del dibujo, ¿qué te ayuda a definir tu proyecto de vida?', opts: ['Conocer tus intereses, habilidades, valores y metas', 'Imitar exactamente lo que hacen otros sin reflexionar', 'No plantearse ningún objetivo', 'Evitar tomar decisiones propias'], ans: 0 },
        { q: '¿Qué ejemplo corresponde a una meta académica a corto plazo en 1.° de Secundaria?', opts: ['Organizar mi horario de estudio semanal para mejorar mis entregas', 'Jubilarme a los 65 años', 'Viajar a otro planeta', 'No asistir a clases'], ans: 0 }
      ]
    },
    {
      campo: 'humano',
      bookCode: 'S1HUA',
      bookTitle: 'Colección Ximhai. De lo humano y lo comunitario (1.°)',
      concept: 'Seguridad Digital',
      svg: '<svg viewBox="0 0 64 64"><defs><radialGradient id="gSegBg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fff1f2"/><stop offset="100%" stop-color="#fecdd3"/></radialGradient><linearGradient id="gSegLock" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fb7185"/><stop offset="100%" stop-color="#9f1239"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="url(#gSegBg)"/><path d="M25 28v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#881337" stroke-width="3.5"/><rect x="19" y="28" width="26" height="19" rx="4.5" fill="url(#gSegLock)" stroke="#881337" stroke-width="1.2"/><circle cx="32" cy="37.5" r="3.2" fill="#ffffff"/></svg>',
      textExcerpt: 'La ciudadanía digital responsable protege datos personales con contraseñas seguras, respeta a los demás en línea y evita compartir información privada con desconocidos.',
      questions: [
        { q: 'Observando el candado digital 3D del dibujo, ¿qué práctica protege tu privacidad en internet?', opts: ['Usar contraseñas seguras y no compartir datos personales con desconocidos', 'Publicar tu dirección y teléfono en redes abiertas', 'Usar "123456" en todas las cuentas', 'Aceptar cualquier enlace sospechoso'], ans: 0 },
        { q: '¿Qué debes hacer si detectas una situación de ciberacoso?', opts: ['Guardar evidencia, no responder agresiones y avisar a un adulto o docente', 'Reenviar el contenido para burlarse', 'Borrar tu cuenta sin decir nada a nadie', 'Responder con más insultos'], ans: 0 }
      ]
    }
  ];

  // Agrupar conceptos por campo formativo e intercalarlos en bloques mixtos de 4 campos (sin bloques largos del mismo color)
  const byCampo = {
    lenguajes: CONCEPTS.filter((c) => c.campo === 'lenguajes'),
    saberes: CONCEPTS.filter((c) => c.campo === 'saberes'),
    etica: CONCEPTS.filter((c) => c.campo === 'etica'),
    humano: CONCEPTS.filter((c) => c.campo === 'humano')
  };
  const campoPerms = [
    ['lenguajes', 'saberes', 'etica', 'humano'],
    ['etica', 'humano', 'saberes', 'lenguajes'],
    ['saberes', 'etica', 'lenguajes', 'humano'],
    ['humano', 'lenguajes', 'saberes', 'etica'],
    ['saberes', 'lenguajes', 'humano', 'etica'],
    ['etica', 'saberes', 'humano', 'lenguajes']
  ];
  const campoUsage = { lenguajes: 0, saberes: 0, etica: 0, humano: 0 };

  // Generar exactamente las 100 casillas (1..100) mezclando los 4 campos formativos en cada tramo
  const CELLS = [];
  for (let i = 1; i <= 100; i++) {
    const groupIdx = Math.floor((i - 1) / 4);
    const posInGroup = (i - 1) % 4;
    const perm = campoPerms[(groupIdx * 5 + 1) % campoPerms.length];
    const campoKey = perm[posInGroup];
    const pool = byCampo[campoKey];
    const used = campoUsage[campoKey];
    campoUsage[campoKey] = used + 1;

    const base = pool[used % pool.length];
    const qVariant = Math.floor(used / pool.length) % base.questions.length;
    const qObj = base.questions[qVariant];
    const campoMeta = CAMPOS[base.campo];
    CELLS.push({
      cell: i,
      campo: base.campo,
      campoLabel: campoMeta.label,
      campoShort: campoMeta.short,
      color: campoMeta.color,
      bg: campoMeta.bg,
      ring: campoMeta.ring,
      bookCode: base.bookCode,
      bookTitle: base.bookTitle,
      bookUrl: CONALITEG_BASE + base.bookCode,
      concept: base.concept,
      svg: base.svg,
      textExcerpt: base.textExcerpt,
      question: qObj.q,
      options: qObj.opts,
      answer: qObj.ans
    });
  }

  return {
    CAMPOS,
    LADDERS,
    SNAKES,
    CELLS,
    CONALITEG_BASE
  };
})();

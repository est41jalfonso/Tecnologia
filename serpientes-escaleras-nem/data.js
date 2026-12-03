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
      color: '#059669',
      bg: '#d1fae5',
      ring: '#34d399',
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
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#e0f2fe"/><path d="M18 42c6-16 22-22 28-24-2 10-8 22-24 26z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/><path d="M18 42l-4 6" stroke="#0369a1" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="18" r="4" fill="#fde047"/></svg>',
      textExcerpt: 'En el libro de Lenguajes (Colección Ximhai), la metáfora es una figura retórica que identifica dos realidades distintas por su semejanza sin usar nexos comparativos.',
      questions: [
        { q: 'Según el texto y la pluma poética del dibujo, ¿qué caracteriza a una metáfora?', opts: ['Identifica dos elementos por semejanza sin usar "como"', 'Siempre lleva la palabra "igual que"', 'Es una lista de datos numéricos', 'Describe únicamente fechas históricas'], ans: 0 },
        { q: '¿Cuál de las siguientes expresiones del libro de Lenguajes es una metáfora?', opts: ['"Tus ojos son dos luceros"', '"Tus ojos brillan como el sol"', '"Ayer fui a la biblioteca"', '"El libro tiene 200 páginas"'], ans: 0 }
      ]
    },
    {
      campo: 'lenguajes',
      bookCode: 'S1LEA',
      bookTitle: 'Colección Ximhai. Lenguajes (1.°)',
      concept: 'Diversidad Lingüística',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#e0f2fe"/><rect x="10" y="16" width="26" height="18" rx="6" fill="#0284c7"/><rect x="28" y="30" width="26" height="18" rx="6" fill="#38bdf8"/><text x="23" y="29" text-anchor="middle" fill="#fff" font-size="10" font-weight="bold">Hola</text><text x="41" y="42" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="bold">Niltze</text></svg>',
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
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#e0f2fe"/><rect x="16" y="12" width="32" height="40" rx="4" fill="#fff" stroke="#0284c7" stroke-width="2.5"/><path d="M22 22h20M22 30h20M22 38h12" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/><circle cx="44" cy="42" r="7" fill="#fbbf24"/><path d="M41 42l2 2 4-4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
      textExcerpt: 'Un texto argumentativo presenta una postura o tesis respaldada por razones, ejemplos y evidencias para persuadir al lector.',
      questions: [
        { q: 'De acuerdo con el documento con palomita de validación, ¿qué necesita una tesis en un texto argumentativo?', opts: ['Razones y evidencias que la respalden', 'Únicamente dibujos sin texto', 'Solo signos de exclamación', 'Un listado de verbos en infinitivo'], ans: 0 },
        { q: '¿Cuál es el propósito principal de un texto argumentativo en 1.° de Secundaria?', opts: ['Sustentar una postura y convencer con argumentos sólidos', 'Contar un cuento fantástico sin moraleja', 'Enumerar ingredientes de cocina', 'Copiar noticias sin analizarlas'], ans: 0 }
      ]
    },
    {
      campo: 'lenguajes',
      bookCode: 'S1MLA',
      bookTitle: 'Colección Ximhai. Múltiples lenguajes (1.°)',
      concept: 'Narrativa y Crónica',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#e0f2fe"/><path d="M14 20c8-4 18 0 18 0v26s-10-4-18 0z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/><path d="M50 20c-8-4-18 0-18 0v26s10-4 18 0z" fill="#fff" stroke="#0284c7" stroke-width="2"/></svg>',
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
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#e0f2fe"/><circle cx="32" cy="32" r="18" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/><ellipse cx="32" cy="32" rx="8" ry="18" fill="none" stroke="#fff" stroke-width="2"/><path d="M14 32h36" stroke="#fff" stroke-width="2"/><text x="32" y="36" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="bold">ABC</text></svg>',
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
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#e0f2fe"/><rect x="27" y="14" width="10" height="20" rx="5" fill="#0284c7"/><path d="M22 28a10 10 0 0 0 20 0" fill="none" stroke="#0369a1" stroke-width="2.5"/><path d="M32 38v10M24 48h16" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/></svg>',
      textExcerpt: 'La entrevista es un diálogo planeado mediante un guion de preguntas abiertas y cerradas para obtener información directa de una persona.',
      questions: [
        { q: 'Con base en el micrófono del dibujo, ¿qué herramienta se elabora antes de realizar una entrevista?', opts: ['Un guion de preguntas claras y pertinentes', 'Una tabla periódica', 'Un plano arquitectónico', 'Una lista de asistencia'], ans: 0 },
        { q: '¿Qué ventaja tienen las preguntas abiertas en una entrevista?', opts: ['Permiten al entrevistado explicar sus ideas con detalle', 'Solo se responden con "sí" o "no"', 'Evitan que la persona hable', 'Sirven únicamente para exámenes de matemáticas'], ans: 0 }
      ]
    },

    // SABERES Y PENSAMIENTO CIENTÍFICO (S1SAA)
    {
      campo: 'saberes',
      bookCode: 'S1SAA',
      bookTitle: 'Colección Ximhai. Saberes y pensamiento científico (1.°)',
      concept: 'La Célula',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#d1fae5"/><ellipse cx="32" cy="32" rx="20" ry="15" fill="#6ee7b7" stroke="#047857" stroke-width="2.5"/><circle cx="32" cy="32" r="6" fill="#059669"/><circle cx="20" cy="28" r="2.5" fill="#047857"/><circle cx="43" cy="35" r="2.5" fill="#047857"/></svg>',
      textExcerpt: 'La célula es la unidad estructural y funcional básica de todos los seres vivos; contiene material genético en el núcleo (en eucariotas) y organelos en el citoplasma.',
      questions: [
        { q: 'Observando el esquema celular del dibujo, ¿qué estructura central controla las funciones y guarda el ADN en células eucariotas?', opts: ['El núcleo', 'La pared de vidrio', 'El esqueleto óseo', 'La clorofila aérea'], ans: 0 },
        { q: 'Según Saberes y Pensamiento Científico 1.°, ¿por qué se dice que la célula es la unidad básica de la vida?', opts: ['Porque todo ser vivo está formado por una o más células que realizan funciones vitales', 'Porque solo existe en las plantas grandes', 'Porque es más grande que un órgano', 'Porque no requiere energía'], ans: 0 }
      ]
    },
    {
      campo: 'saberes',
      bookCode: 'S1SAA',
      bookTitle: 'Colección Ximhai. Saberes y pensamiento científico (1.°)',
      concept: 'Ecosistemas y Cadenas',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#d1fae5"/><path d="M16 46c0-10 8-18 16-18s16 8 16 18z" fill="#34d399"/><circle cx="44" cy="20" r="6" fill="#fbbf24"/><path d="M24 46v-12M24 34c-5-4-8-10-4-14 6 2 8 8 4 14z" fill="#059669" stroke="#065f46" stroke-width="1.5"/></svg>',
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
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#d1fae5"/><rect x="12" y="20" width="40" height="24" rx="6" fill="#059669"/><text x="32" y="36" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">2x+4=10</text></svg>',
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
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#d1fae5"/><circle cx="32" cy="32" r="18" fill="#a7f3d0" stroke="#047857" stroke-width="2"/><path d="M32 32V14a18 18 0 0 1 18 18z" fill="#059669"/><text x="23" y="42" fill="#064e3b" font-size="10" font-weight="bold">25%</text></svg>',
      textExcerpt: 'Las fracciones, decimales y porcentajes expresan partes de un todo; por ejemplo, 1/4 equivale a 0.25 y al 25%.',
      questions: [
        { q: 'Según la gráfica circular del dibujo (25% sombreado), ¿a qué fracción equivale el 25%?', opts: ['1/4', '1/2', '3/4', '1/5'], ans: 0 },
        { q: 'Si un libro cuesta $200 y tiene 25% de descuento, ¿cuánto se descuenta?', opts: ['$50', '$25', '$100', '$150'], ans: 0 }
      ]
    },
    {
      campo: 'saberes',
      bookCode: 'S1SAA',
      bookTitle: 'Colección Ximhai. Saberes y pensamiento científico (1.°)',
      concept: 'Biodiversidad en México',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#d1fae5"/><path d="M22 44c0-10 8-18 18-18-2 10-8 18-18 18z" fill="#10b981" stroke="#065f46" stroke-width="2"/><circle cx="24" cy="24" r="5" fill="#fbbf24"/><circle cx="42" cy="40" r="4" fill="#f97316"/></svg>',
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
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#d1fae5"/><circle cx="32" cy="34" r="10" fill="#f59e0b"/><path d="M32 14v6M32 48v6M14 34h6M44 34h6M20 22l4 4M40 42l4 4M44 22l-4 4M24 42l-4 4" stroke="#d97706" stroke-width="3" stroke-linecap="round"/></svg>',
      textExcerpt: 'La energía se transforma y no se destruye; el Sol es nuestra fuente principal de energía luminosa y térmica.',
      questions: [
        { q: 'Observando el Sol radiante del dibujo, ¿en qué tipo de energía transforman la luz solar las plantas?', opts: ['Energía química (mediante la fotosíntesis)', 'Energía nuclear', 'Energía sonora', 'Energía magnética'], ans: 0 },
        { q: '¿Cuál de las siguientes fuentes de energía es renovable?', opts: ['La energía solar', 'El carbón mineral', 'El petróleo', 'El gas natural'], ans: 0 }
      ]
    },

    // ÉTICA, NATURALEZA Y SOCIEDADES (S1ETA, S1HPA)
    {
      campo: 'etica',
      bookCode: 'S1ETA',
      bookTitle: 'Colección Ximhai. Ética, naturaleza y sociedades (1.°)',
      concept: 'Derechos Humanos',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#fef3c7"/><path d="M32 14l14 6v12c0 9-6 16-14 20-8-4-14-11-14-20V20z" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/><path d="M26 32l4 4 8-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
      textExcerpt: 'Los derechos humanos son inherentes a todas las personas sin distinción; garantizan dignidad, igualdad, educación y libertad.',
      questions: [
        { q: 'Con base en el escudo protector del dibujo, ¿para quiénes aplican los derechos humanos?', opts: ['Para todas las personas sin distinción alguna', 'Solo para mayores de 18 años', 'Únicamente para quienes tienen trabajo', 'Solo en tiempo de elecciones'], ans: 0 },
        { q: '¿Cuál es un derecho fundamental de niñas, niños y adolescentes en México?', opts: ['El derecho a la educación, salud y una vida libre de violencia', 'Trabajar jornadas nocturnas', 'Pagar impuestos aduanales', 'Votar en elecciones federales'], ans: 0 }
      ]
    },
    {
      campo: 'etica',
      bookCode: 'S1ETA',
      bookTitle: 'Colección Ximhai. Ética, naturaleza y sociedades (1.°)',
      concept: 'Democracia y Participación',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#fef3c7"/><rect x="16" y="26" width="32" height="22" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2"/><rect x="24" y="29" width="16" height="3" fill="#78350f"/><rect x="27" y="16" width="10" height="14" fill="#fff" stroke="#92400e" stroke-width="2"/></svg>',
      textExcerpt: 'La democracia es una forma de gobierno y de vida basada en el diálogo, el respeto a la ley y la participación ciudadana.',
      questions: [
        { q: 'Observando la urna de votación del dibujo, ¿qué valor sostiene la vida democrática en la escuela y el país?', opts: ['La participación informada, el diálogo y el respeto a los acuerdos', 'Imponer decisiones sin escuchar a nadie', 'Ignorar las normas de convivencia', 'Excluir a las minorías'], ans: 0 },
        { q: '¿Cómo pueden participar democráticamente los estudiantes de 1.° de Secundaria?', opts: ['Dialogando, eligiendo representantes y proponiendo mejoras escolares', 'Guardando silencio ante las injusticias', 'Rompiendo el reglamento', 'Dejando que otros decidan siempre'], ans: 0 }
      ]
    },
    {
      campo: 'etica',
      bookCode: 'S1ETA',
      bookTitle: 'Colección Ximhai. Ética, naturaleza y sociedades (1.°)',
      concept: 'Espacio Geográfico y Relieve',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#fef3c7"/><path d="M12 46l14-22 10 14 8-10 8 18z" fill="#d97706"/><path d="M22 30l4-6 4 6z" fill="#fff"/></svg>',
      textExcerpt: 'El espacio geográfico resulta de la interacción entre la naturaleza y la sociedad; incluye componentes naturales como el relieve, clima y ríos.',
      questions: [
        { q: 'Según las montañas del dibujo, ¿qué componente del espacio geográfico representan?', opts: ['Un componente natural (el relieve)', 'Un componente económico', 'Un componente político', 'Un medio de transporte'], ans: 0 },
        { q: '¿Para qué sirven las coordenadas geográficas (latitud y longitud) en Geografía 1.°?', opts: ['Para localizar con exactitud cualquier lugar en la superficie terrestre', 'Para medir la temperatura del agua', 'Para calcular la edad de un fósil', 'Para contar habitantes únicamente'], ans: 0 }
      ]
    },
    {
      campo: 'etica',
      bookCode: 'S1HPA',
      bookTitle: 'Historia del pueblo mexicano / Ética (1.°)',
      concept: 'Pueblos Originarios de México',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#fef3c7"/><path d="M16 46h32l-4-8H20z" fill="#b45309"/><path d="M22 38h20l-4-8H26z" fill="#d97706"/><path d="M27 30h10v-8H27z" fill="#f59e0b"/></svg>',
      textExcerpt: 'Las civilizaciones mesoamericanas (como olmecas, mayas, zapotecas y mexicas) desarrollaron agricultura de milpa, calendarios y arquitectura monumental.',
      questions: [
        { q: 'Observando el basamento piramidal del dibujo, ¿qué sistema agrícola tradicional mesoamericano combina maíz, frijol y calabaza?', opts: ['La milpa', 'La ganadería extensiva', 'El monocultivo industrial', 'La hidroponía espacial'], ans: 0 },
        { q: '¿Qué legado cultural nos dejaron los pueblos originarios de Mesoamérica?', opts: ['Calendarios, herbolaria, gastronomía del maíz y lenguas vivas', 'La máquina de vapor', 'El telégrafo eléctrico', 'La brújula europea'], ans: 0 }
      ]
    },
    {
      campo: 'etica',
      bookCode: 'S1ETA',
      bookTitle: 'Colección Ximhai. Ética, naturaleza y sociedades (1.°)',
      concept: 'Cultura de Paz',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#fef3c7"/><circle cx="32" cy="32" r="16" fill="#fff" stroke="#d97706" stroke-width="3"/><path d="M32 16v32M32 32l-11 11M32 32l11 11" stroke="#d97706" stroke-width="3" stroke-linecap="round"/></svg>',
      textExcerpt: 'La cultura de paz promueve resolver los conflictos de manera no violenta mediante la empatía, la mediación y el diálogo respetuoso.',
      questions: [
        { q: 'De acuerdo con el símbolo de paz del dibujo, ¿cuál es la mejor forma de resolver un conflicto escolar?', opts: ['Mediante el diálogo, la escucha activa y la mediación', 'Con insultos o agresiones', 'Ignorando el problema hasta que empeore', 'Buscando venganza'], ans: 0 },
        { q: '¿Qué actitud fortalece la cultura de paz en el aula?', opts: ['La empatía y el respeto a las diferencias', 'La burla hacia los compañeros', 'La exclusión de opiniones distintas', 'El uso de apodos'], ans: 0 }
      ]
    },
    {
      campo: 'etica',
      bookCode: 'S1ETA',
      bookTitle: 'Colección Ximhai. Ética, naturaleza y sociedades (1.°)',
      concept: 'Sustentabilidad Ambiental',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#fef3c7"/><circle cx="32" cy="32" r="15" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/><path d="M24 26c4-2 8 2 10 6s6 4 8 2c-2 8-10 12-16 8s-6-12-2-16z" fill="#22c55e"/></svg>',
      textExcerpt: 'El desarrollo sustentable busca satisfacer las necesidades actuales sin comprometer los recursos ni el bienestar de las futuras generaciones.',
      questions: [
        { q: 'Al ver el planeta Tierra verde y azul del dibujo, ¿qué acción cotidiana contribuye a la sustentabilidad?', opts: ['Reducir, reutilizar y reciclar residuos, además de ahorrar agua y energía', 'Dejar las luces encendidas todo el día', 'Tirar plásticos en los ríos', 'Comprar productos desechables innecesarios'], ans: 0 },
        { q: '¿Por qué es urgente cuidar el agua dulce en nuestra comunidad?', opts: ['Porque es un recurso limitado esencial para la vida y los ecosistemas', 'Porque nunca se agota', 'Porque solo sirve para lavar autos', 'Porque el agua salada se bebe sin tratar'], ans: 0 }
      ]
    },

    // DE LO HUMANO Y LO COMUNITARIO (S1HUA, S1NLA)
    {
      campo: 'humano',
      bookCode: 'S1HUA',
      bookTitle: 'Colección Ximhai. De lo humano y lo comunitario (1.°)',
      concept: 'Sistemas Técnicos',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#ffe4e6"/><circle cx="32" cy="32" r="11" fill="#fb7185" stroke="#be123c" stroke-width="3"/><circle cx="32" cy="32" r="4" fill="#fff"/><path d="M32 14v5M32 45v5M14 32h5M45 32h5M19 19l4 4M41 41l4 4M45 19l-4 4M23 41l-4 4" stroke="#be123c" stroke-width="3.5" stroke-linecap="round"/></svg>',
      textExcerpt: 'En Tecnología (De lo Humano y lo Comunitario), un sistema técnico articula personas, herramientas o máquinas, materiales y energía para transformar un insumo en producto.',
      questions: [
        { q: 'Observando el engrane del dibujo, ¿qué elementos interactúan en todo sistema técnico?', opts: ['Personas, medios técnicos (herramientas/máquinas), insumos y acciones', 'Únicamente electricidad sin personas', 'Solo papel y lápiz', 'Únicamente dinero'], ans: 0 },
        { q: '¿Cuál es el propósito de la tecnología según el libro de 1.°?', opts: ['Satisfacer necesidades e intereses humanos resolviendo problemas de forma eficiente', 'Reemplazar toda convivencia humana', 'Generar basura electrónica', 'Complicar las tareas simples'], ans: 0 }
      ]
    },
    {
      campo: 'humano',
      bookCode: 'S1HUA',
      bookTitle: 'Colección Ximhai. De lo humano y lo comunitario (1.°)',
      concept: 'Herramientas y Máquinas',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#ffe4e6"/><path d="M22 44l18-18M36 20l8 8-4 4-8-8z" stroke="#be123c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="#fda4af"/></svg>',
      textExcerpt: 'Las herramientas extienden las capacidades humanas (como la fuerza o precisión), mientras que las máquinas transforman energía para realizar un trabajo.',
      questions: [
        { q: 'Según la herramienta del dibujo, ¿cómo ayudan las herramientas al cuerpo humano?', opts: ['Delegan y amplifican funciones como fuerza, corte o precisión', 'Eliminan la necesidad de pensar', 'Funcionan sin intervención humana alguna', 'Solo sirven para decorar'], ans: 0 },
        { q: '¿Qué diferencia a una máquina de una herramienta manual simple?', opts: ['La máquina aprovecha y transforma una fuente de energía externa o mecánica', 'La máquina siempre es de madera', 'La herramienta siempre usa gasolina', 'No existe ninguna diferencia'], ans: 0 }
      ]
    },
    {
      campo: 'humano',
      bookCode: 'S1HUA',
      bookTitle: 'Colección Ximhai. De lo humano y lo comunitario (1.°)',
      concept: 'Vida Saludable',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#ffe4e6"/><path d="M32 48s-14-9-14-20a8 8 0 0 1 14-5 8 8 0 0 1 14 5c0 11-14 20-14 20z" fill="#f43f5e" stroke="#9f1239" stroke-width="2"/><path d="M22 32h5l3-5 4 10 3-5h5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      textExcerpt: 'El bienestar integral combina alimentación equilibrada (Plato del Bien Comer), hidratación con agua simple, actividad física diaria y descanso suficiente.',
      questions: [
        { q: 'Con base en el corazón activo del dibujo, ¿qué hábito fortalece la salud integral en la adolescencia?', opts: ['Hacer actividad física regular, dormir bien y beber agua simple', 'Consumir refrescos y frituras a diario', 'Pasar 10 horas sentado sin descanso', 'Saltarse el desayuno siempre'], ans: 0 },
        { q: '¿Qué grupo del Plato del Bien Comer aporta principalmente vitaminas y fibra?', opts: ['Frutas y verduras', 'Azúcares refinados', 'Aceites procesados', 'Sal de mesa'], ans: 0 }
      ]
    },
    {
      campo: 'humano',
      bookCode: 'S1NLA',
      bookTitle: 'Nuestro libro de proyectos (1.°)',
      concept: 'Proyecto Comunitario',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#ffe4e6"/><circle cx="22" cy="26" r="5" fill="#fb7185"/><circle cx="42" cy="26" r="5" fill="#f43f5e"/><circle cx="32" cy="22" r="6" fill="#be123c"/><path d="M14 44c2-6 14-6 16 0M34 44c2-6 14-6 16 0M22 46c2-8 18-8 20 0" fill="#fda4af" stroke="#be123c" stroke-width="2"/></svg>',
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
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#ffe4e6"/><circle cx="32" cy="32" r="16" fill="#fff" stroke="#e11d48" stroke-width="2.5"/><path d="M32 20l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fb7185"/></svg>',
      textExcerpt: 'Construir un proyecto de vida implica reconocer gustos, fortalezas, valores y metas a corto, mediano y largo plazo.',
      questions: [
        { q: 'Según la brújula del dibujo, ¿qué te ayuda a definir tu proyecto de vida?', opts: ['Conocer tus intereses, habilidades, valores y metas', 'Imitar exactamente lo que hacen otros sin reflexionar', 'No plantearse ningún objetivo', 'Evitar tomar decisiones propias'], ans: 0 },
        { q: '¿Qué ejemplo corresponde a una meta académica a corto plazo en 1.° de Secundaria?', opts: ['Organizar mi horario de estudio semanal para mejorar mis entregas', 'Jubilarme a los 65 años', 'Viajar a otro planeta', 'No asistir a clases'], ans: 0 }
      ]
    },
    {
      campo: 'humano',
      bookCode: 'S1HUA',
      bookTitle: 'Colección Ximhai. De lo humano y lo comunitario (1.°)',
      concept: 'Seguridad Digital',
      svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#ffe4e6"/><rect x="20" y="28" width="24" height="18" rx="4" fill="#e11d48"/><path d="M25 28v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#9f1239" stroke-width="3"/><circle cx="32" cy="37" r="3" fill="#fff"/></svg>',
      textExcerpt: 'La ciudadanía digital responsable protege datos personales con contraseñas seguras, respeta a los demás en línea y evita compartir información privada con desconocidos.',
      questions: [
        { q: 'Observando el candado digital del dibujo, ¿qué práctica protege tu privacidad en internet?', opts: ['Usar contraseñas seguras y no compartir datos personales con desconocidos', 'Publicar tu dirección y teléfono en redes abiertas', 'Usar "123456" en todas las cuentas', 'Aceptar cualquier enlace sospechoso'], ans: 0 },
        { q: '¿Qué debes hacer si detectas una situación de ciberacoso?', opts: ['Guardar evidencia, no responder agresiones y avisar a un adulto o docente', 'Reenviar el contenido para burlarse', 'Borrar tu cuenta sin decir nada a nadie', 'Responder con más insultos'], ans: 0 }
      ]
    }
  ];

  // Generar exactamente las 100 casillas (1..100) rotando conceptos y alternando preguntas
  const CELLS = [];
  for (let i = 1; i <= 100; i++) {
    const cIdx = (i - 1) % CONCEPTS.length;
    const qVariant = Math.floor((i - 1) / CONCEPTS.length) % 2;
    const base = CONCEPTS[cIdx];
    const qObj = base.questions[qVariant % base.questions.length];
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

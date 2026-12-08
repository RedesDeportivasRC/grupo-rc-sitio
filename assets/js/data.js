/* ==========================================================================
   GRUPO RC — Capa de datos
   Esta es la "base de datos" del sitio mientras no existe un CMS real.
   Cada arreglo está pensado para migrar 1 a 1 a una tabla / colección
   cuando se conecte un backend (ver notas al final del archivo).
   Todo lo marcado [PLACEHOLDER] debe sustituirse con información real.
   ========================================================================== */

// ---------------- CATEGORÍAS (por tipo de producto) ----------------
const CATEGORIAS = [
  { slug:'redes-perimetrales', nombre:'Redes Perimetrales', descripcionCorta:'Red negra de nylon alquitranado para cerrar canchas y espacios.', foto:'red-perimetral-negra-cancha-futbol-pasto-sintetico.jpg' },
  { slug:'porterias', nombre:'Porterías de Fútbol', descripcionCorta:'Porterías completas con red hexagonal tipo colmena.', foto:'porteria-futbol-forrada-azul-pasto-sintetico-jardin.jpg' },
  { slug:'redes-para-porterias', nombre:'Redes para Porterías', descripcionCorta:'Red hexagonal de poliéster trenzado para tu portería.', foto:'red-porteria-hexagonal-nudos-azul-blanco-rojo.jpg' },
  { slug:'redes-deportivas', nombre:'Redes de Voleibol', descripcionCorta:'Medida profesional, personalizadas con letras y colores.', foto:'red-voleibol-escolar-personalizada-nombre-tejido.jpg' },
  { slug:'redes-de-basquetbol', nombre:'Redes de Básquetbol', descripcionCorta:'Redes y canastas con aro de 45 cm, en tus colores.', foto:'red-basquetbol-tricolor-escuela-tablero.jpg' },
  { slug:'baloneras', nombre:'Baloneras', descripcionCorta:'Bolsas de red trenzada para guardar y transportar balones.', foto:'balonera-cuerda-trenzada-verde-balon.jpg' },
  { slug:'jaulas-bateo', nombre:'Jaulas de Bateo', descripcionCorta:'Jaula completa o solo la red de 1" para béisbol y sóftbol.', foto:'jaula-de-bateo-estructura-azul-red-negra-parque.jpg' },
  { slug:'redes-de-proteccion', nombre:'Redes de Protección', descripcionCorta:'Anticaídas, obra, techos de red y control de aves.', foto:'techo-de-red-cancha-futbol-pasto-sintetico.jpg' },
];

// ---------------- DEPORTES (segunda forma de navegar, sin duplicar productos) ----------------
const DEPORTES = [
  { slug:'futbol', nombre:'Fútbol', productos:['perimetral-futbol','porteria-oficial','porteria-futbol7','porteria-micro','red-porteria-hexagonal'] },
  { slug:'basquetbol', nombre:'Básquetbol', productos:['red-basquetbol','balonera-basquetbol'] },
  { slug:'voleibol', nombre:'Voleibol', productos:['red-voleibol'] },
  { slug:'beisbol', nombre:'Béisbol / Sóftbol', productos:['jaula-bateo','red-backstop'] },
  { slug:'otros-deportes', nombre:'Otros deportes', productos:[] },
];

// ---------------- PRODUCTOS ----------------
// Estructura completa por producto, lista para volverse un producto de tienda.
const PRODUCTOS = [
  {
    sku:'RC-PERI-001',
    nombre:'Red Perimetral',
    categoria:'redes-perimetrales',
    subcategoria:'Cerramiento deportivo e industrial',
    descripcionCorta:'Cierra, protege y delimita canchas, obras, almacenes y espacios de todo tipo.',
    descripcionCompleta:'[PLACEHOLDER] Descripción completa a definir contigo: material exacto, proceso de fabricación y ventajas frente a otras opciones del mercado.',
    fotos:['[PLACEHOLDER foto 1]','[PLACEHOLDER foto 2]','[PLACEHOLDER foto 3]'],
    video:null,
    material:'[PLACEHOLDER — nylon / polietileno / polipropileno, confirmar]',
    calibre:'[PLACEHOLDER]',
    color:['Negro'],
    medidas:'A la medida — se cotiza por m²',
    usos:['Canchas de fútbol','Fútbol rápido','Fútbol 7','Fútbol 11','Básquetbol','Voleibol','Complejos deportivos','Escuelas','Hoteles','Clubes','Universidades','Construcción','Protección contra caídas','Pajareras','Jaulas','Ganado','Anaqueles','Separación de espacios','Protección industrial'],
    caracteristicas:['Resistente a intemperie','Instalación a la medida','Distintas aberturas de malla (1", 2", 3", 4")'],
    precio:null,
    disponibilidad:'A pedido',
    productosRelacionados:['red-porteria-hexagonal','red-basquetbol'],
    descargas:['ficha-tecnica-perimetral'],
    etiquetas:['perimetral','multiuso','industrial','deportivo'],
    estado:'activo',
  },
  {
    sku:'RC-PORT-HEX-001',
    nombre:'Red de Portería Hexagonal (estilo europeo)',
    categoria:'redes-para-porterias',
    subcategoria:'Fútbol',
    descripcionCorta:'Tejido hexagonal ("colmena") de poliéster trenzado de alta resistencia.',
    descripcionCompleta:'Red tejida en poliéster trenzado de alta resistencia, aproximadamente 60 filamentos por hilo, con patrón hexagonal tipo "colmena" — el estándar visual de las porterías europeas modernas.',
    fotos:['[PLACEHOLDER foto portería hexagonal 1]','[PLACEHOLDER foto 2]'],
    video:null,
    material:'Poliéster trenzado de alta resistencia',
    calibre:'~60 filamentos por hilo',
    color:['Blanco','Negro'],
    medidas:'Según medida de portería (ver sección Porterías)',
    usos:['Porterías de fútbol 11, 7 y micro'],
    caracteristicas:['Tejido hexagonal tipo colmena','Alta resistencia a impacto','Buena caída y estética profesional'],
    precio:null,
    disponibilidad:'A pedido',
    productosRelacionados:['porteria-oficial','porteria-futbol7'],
    descargas:['ficha-tecnica-red-hexagonal'],
    etiquetas:['porteria','futbol','hexagonal'],
    estado:'activo',
  },
  {
    sku:'RC-PORT-OFI-001',
    nombre:'Portería Oficial — Fútbol 11',
    categoria:'porterias',
    subcategoria:'Fútbol 11',
    descripcionCorta:'Medida reglamentaria 7.5 × 2.5 m, fabricación artesanal.',
    descripcionCompleta:'[PLACEHOLDER] Detalle de estructura (material del marco, acabado, anclaje) a confirmar contigo.',
    fotos:['[PLACEHOLDER foto portería oficial]'],
    video:null,
    material:'[PLACEHOLDER — estructura]',
    calibre:null,
    color:['[PLACEHOLDER]'],
    medidas:'7.5 x 2.5 m',
    usos:['Canchas reglamentarias de fútbol 11'],
    caracteristicas:['Fabricación artesanal','Red hexagonal incluida'],
    precio:null,
    disponibilidad:'A pedido',
    productosRelacionados:['red-porteria-hexagonal'],
    descargas:[],
    etiquetas:['porteria','futbol','fut11'],
    estado:'activo',
  },
  {
    sku:'RC-PORT-F7-001',
    nombre:'Portería Fútbol 7',
    categoria:'porterias',
    subcategoria:'Fútbol 7',
    descripcionCorta:'Disponible en 6 × 2 m y 5 × 2 m.',
    descripcionCompleta:'[PLACEHOLDER]',
    fotos:['[PLACEHOLDER foto portería fut7]'],
    video:null, material:'[PLACEHOLDER]', calibre:null, color:['[PLACEHOLDER]'],
    medidas:'6 x 2 m / 5 x 2 m',
    usos:['Canchas de fútbol 7'],
    caracteristicas:['Fabricación artesanal'],
    precio:null, disponibilidad:'A pedido',
    productosRelacionados:['red-porteria-hexagonal'], descargas:[],
    etiquetas:['porteria','futbol','fut7'], estado:'activo',
  },
  {
    sku:'RC-PORT-MIC-001',
    nombre:'Portería Micro',
    categoria:'porterias',
    subcategoria:'Micro fútbol',
    descripcionCorta:'Disponible en 4 × 1.8 m, 4 × 2 m y 3.2 × 1.8 m.',
    descripcionCompleta:'[PLACEHOLDER]',
    fotos:['[PLACEHOLDER foto portería micro]'],
    video:null, material:'[PLACEHOLDER]', calibre:null, color:['[PLACEHOLDER]'],
    medidas:'4 x 1.8 m / 4 x 2 m / 3.2 x 1.8 m',
    usos:['Micro fútbol','Escuelas','Canchas reducidas'],
    caracteristicas:['Fabricación artesanal','Ideal para espacios reducidos'],
    precio:null, disponibilidad:'A pedido',
    productosRelacionados:['red-porteria-hexagonal'], descargas:[],
    etiquetas:['porteria','futbol','micro'], estado:'activo',
  },
  {
    sku:'RC-BASQ-001',
    nombre:'Red de Básquetbol',
    categoria:'redes-deportivas',
    subcategoria:'Básquetbol',
    descripcionCorta:'Red reforzada para aro, uso rudo y competencia.',
    descripcionCompleta:'[PLACEHOLDER]',
    fotos:['[PLACEHOLDER foto red basquetbol]'],
    video:null, material:'[PLACEHOLDER]', calibre:'[PLACEHOLDER]', color:['Blanco'],
    medidas:'Estándar de aro',
    usos:['Canchas de básquetbol'],
    caracteristicas:['Resistente a uso rudo'],
    precio:null, disponibilidad:'A pedido',
    productosRelacionados:['balonera-basquetbol'], descargas:[],
    etiquetas:['basquetbol','deportiva'], estado:'activo',
  },
  {
    sku:'RC-VOL-001',
    nombre:'Red de Voleibol',
    categoria:'redes-deportivas',
    subcategoria:'Voleibol',
    descripcionCorta:'Redes de competencia y recreativas, con o sin antena.',
    descripcionCompleta:'[PLACEHOLDER]',
    fotos:['[PLACEHOLDER foto red voleibol]'],
    video:null, material:'[PLACEHOLDER]', calibre:'[PLACEHOLDER]', color:['Blanco','Negro'],
    medidas:'Estándar de cancha',
    usos:['Canchas de voleibol de playa y techado'],
    caracteristicas:['Con o sin antena','Refuerzo en orillas'],
    precio:null, disponibilidad:'A pedido',
    productosRelacionados:[], descargas:[],
    etiquetas:['voleibol','deportiva'], estado:'activo',
  },
  {
    sku:'RC-BALO-001',
    nombre:'Balonera',
    categoria:'baloneras',
    subcategoria:'Almacenamiento',
    descripcionCorta:'Para transporte y resguardo de balones en equipos e instalaciones.',
    descripcionCompleta:'[PLACEHOLDER]',
    fotos:['[PLACEHOLDER foto balonera]'],
    video:null, material:'[PLACEHOLDER]', calibre:null, color:['[PLACEHOLDER]'],
    medidas:'[PLACEHOLDER — capacidades disponibles]',
    usos:['Escuelas','Clubes','Equipos deportivos'],
    caracteristicas:['Fácil transporte'],
    precio:null, disponibilidad:'A pedido',
    productosRelacionados:[], descargas:[],
    etiquetas:['balonera','accesorio'], estado:'activo',
  },
  {
    sku:'RC-PROT-001',
    nombre:'Red de Protección / Anticaídas',
    categoria:'redes-de-proteccion',
    subcategoria:'Obra y seguridad industrial',
    descripcionCorta:'Protección perimetral para construcción y resguardo industrial.',
    descripcionCompleta:'[PLACEHOLDER — normativa aplicable a confirmar]',
    fotos:['[PLACEHOLDER foto obra]'],
    video:null, material:'[PLACEHOLDER]', calibre:'[PLACEHOLDER]', color:['[PLACEHOLDER]'],
    medidas:'A la medida',
    usos:['Construcción','Protección contra caídas','Resguardo industrial'],
    caracteristicas:['[PLACEHOLDER cumplimiento normativo]'],
    precio:null, disponibilidad:'A pedido',
    productosRelacionados:['red-perimetral'], descargas:[],
    etiquetas:['proteccion','obra','seguridad'], estado:'activo',
  },
];

// ---------------- PROYECTOS (portafolio) ----------------
// [PLACEHOLDER] — nombres mencionados en el brief, SIN inventar detalles.
// Reinier: llena fotos, descripción y productos usados de cada uno.
const PROYECTOS = [
  { slug:'universidad-modelo', nombre:'Universidad Modelo', cliente:'[PLACEHOLDER]', ubicacion:'[PLACEHOLDER]', tipo:'[PLACEHOLDER]', fotos:['[PLACEHOLDER]'], descripcion:'[PLACEHOLDER — pendiente de información real]', productosUsados:[], fecha:'[PLACEHOLDER]', categorias:['educativo'], video:null, testimonio:null },
  { slug:'instituto-alianz', nombre:'Instituto Alianz', cliente:'[PLACEHOLDER]', ubicacion:'[PLACEHOLDER]', tipo:'[PLACEHOLDER]', fotos:['[PLACEHOLDER]'], descripcion:'[PLACEHOLDER — pendiente de información real]', productosUsados:[], fecha:'[PLACEHOLDER]', categorias:['educativo'], video:null, testimonio:null },
  { slug:'hotel-chable', nombre:'Hotel Chablé', cliente:'[PLACEHOLDER]', ubicacion:'[PLACEHOLDER]', tipo:'[PLACEHOLDER]', fotos:['[PLACEHOLDER]'], descripcion:'[PLACEHOLDER — pendiente de información real]', productosUsados:[], fecha:'[PLACEHOLDER]', categorias:['hotelero'], video:null, testimonio:null },
  { slug:'proyecto-perimetral-1', nombre:'[PLACEHOLDER — nombre de proyecto]', cliente:'[PLACEHOLDER]', ubicacion:'[PLACEHOLDER]', tipo:'Redes perimetrales', fotos:['[PLACEHOLDER]'], descripcion:'[PLACEHOLDER]', productosUsados:['red-perimetral'], fecha:'[PLACEHOLDER]', categorias:['perimetral'], video:null, testimonio:null },
];

// ---------------- CLIENTES ----------------
const CLIENTES = [
  { nombre:'[PLACEHOLDER — cliente 1]', logo:null, sector:'[PLACEHOLDER]', ubicacion:'[PLACEHOLDER]', proyectoRelacionado:null, testimonio:null, fotos:[] },
  { nombre:'[PLACEHOLDER — cliente 2]', logo:null, sector:'[PLACEHOLDER]', ubicacion:'[PLACEHOLDER]', proyectoRelacionado:null, testimonio:null, fotos:[] },
  { nombre:'[PLACEHOLDER — cliente 3]', logo:null, sector:'[PLACEHOLDER]', ubicacion:'[PLACEHOLDER]', proyectoRelacionado:null, testimonio:null, fotos:[] },
  { nombre:'[PLACEHOLDER — cliente 4]', logo:null, sector:'[PLACEHOLDER]', ubicacion:'[PLACEHOLDER]', proyectoRelacionado:null, testimonio:null, fotos:[] },
  { nombre:'[PLACEHOLDER — cliente 5]', logo:null, sector:'[PLACEHOLDER]', ubicacion:'[PLACEHOLDER]', proyectoRelacionado:null, testimonio:null, fotos:[] },
  { nombre:'[PLACEHOLDER — cliente 6]', logo:null, sector:'[PLACEHOLDER]', ubicacion:'[PLACEHOLDER]', proyectoRelacionado:null, testimonio:null, fotos:[] },
];

// ---------------- BLOG ----------------
const PORTADAS_BLOG = {"tipos-de-redes-de-seguridad": "red-perimetral-negra-gran-altura-vista-desde-abajo.jpg", "red-para-golf": "red-contencion-golf-hotel-chable-vista-aerea.jpg", "tipos-de-futbol-porterias-y-redes": "porteria-futbol-rapido-red-blanca-cancha-pasto-sintetico.jpg", "material-redes-de-porteria": "cordon-trenzado-blanco-redes-deportivas-detalle.jpg", "tipos-de-canchas-y-redes": "red-perimetral-negra-cancha-multiusos-basquetbol.jpg", "tipos-de-malla-perimetral": "red-perimetral-sobre-barda-blanca-postes.jpg", "que-es-una-red-de-contencion": "red-perimetral-negra-cancha-futbol-pasto-sintetico.jpg", "cuanto-cuesta-red-porteria-futbol": "red-hexagonal-porteria-futbol-rapido-tejido-detalle.jpg", "porterias-de-futbol-tipos-y-medidas": "porteria-futbol-profesional-red-hexagonal-blanca-pasto-sintetico.jpg", "malla-de-bateo": "jaula-de-bateo-estructura-azul-red-negra-parque.jpg", "altura-red-perimetral": "red-perimetral-alta-cancha-futbol-rapido.jpg", "red-perimetral-o-malla-ciclonica": "red-perimetral-sobre-barda-cancha-parque.jpg", "red-anticaidas-construccion": "red-anticaidas-sistema-t-brazos-edificio-construccion.jpg", "balonera-para-balones": "balonera-cuerda-trenzada-verde-balon.jpg", "mini-porterias-futbol": "mini-porteria-futbol-forrada-roja-entrenamiento.jpg", "malla-antipajaros": "red-antipalomas-instalada-domo-cancha-multiusos.jpg", "malla-para-gatos-y-balcones": "red-proteccion-negra-barandal-juegos-infantiles-detalle.jpg", "como-elegir-red-perimetral": "red-contencion-golf-alta-postes-negros.jpg", "como-instalar-red-perimetral": "instalacion-red-perimetral-postes-verdes-campo-golf.jpg", "errores-comprar-redes-deportivas": "porterias-futbol-red-hexagonal-blanca-cancha-techada.jpg", "preparar-instalacion-red-perimetral": "cimentacion-postes-red-perimetral-colado-concreto.jpg", "redes-1-2-3-4-pulgadas": "red-perimetral-negra-cancha-futbol-pasto-sintetico.jpg", "redes-deportivas-artesanales-yucatan": "tejido-artesanal-red-porteria-taller-yucatan.jpg", "errores-instalacion-red-perimetral": "instalacion-red-perimetral-escalera-sobre-barda.jpg", "redes-para-canchas-multiusos": "cancha-usos-multiples-colegio-charbel-red-voleibol-naranja.jpg", "mantenimiento-redes-deportivas": "porteria-futbol-profesional-red-hexagonal-blanca-pasto-sintetico.jpg", "cuanto-dura-red-porteria": "porteria-futbol-azul-red-hexagonal-blanca-pasto-sintetico.jpg", "medidas-porterias-futbol": "red-hexagonal-porteria-detalle-cancha-azul-universidad-modelo.jpg", "medidas-jaula-de-bateo": "jaula-de-bateo-estructura-azul-red-negra-parque.jpg", "red-de-contencion-para-canchas": "red-perimetral-alta-complejo-canchas-futbol.jpg", "medidas-cancha-y-red-de-voleibol": "red-voleibol-personalizada-nombre-colegio-charbel.jpg", "red-para-canasta-de-basquetbol": "red-basquetbol-tricolor-escuela-tablero.jpg", "cuanto-cuesta-red-perimetral-cancha-futbol": "red-perimetral-negra-piola-distribucion-malla.jpg", "red-de-voleibol-profesional-o-recreativa": "red-voleibol-personalizada-letras-tejidas-roja-verde.jpg"};
// Artículos de Reinier Coral (PDF del 10 oct 2026). Cada uno vive en blog/<slug>.html (HTML estático, bueno para Google).
// BLOG_TODOS incluye los programados: lo lee el Calendario de Marketing (mando.redesdeportivasrc.com/calendario.html).
const BLOG_TODOS = [
  // Tanda del 8 dic 2026 (Claude, preguntas "Más preguntas" de Google que mandó Reinier; datos: poliéster trenzado, golf = 1").
  { slug:'tipos-de-redes-de-seguridad', productos:['redes-de-proteccion','redes-perimetrales'], titulo:'Tipos de redes de seguridad y protección: cuál necesitas para tu proyecto', categoria:'Guía de compra', minutos:6, fecha:'2026-12-10', publicar:'2026-12-10T19:00', extracto:'Contención, golf, anticaídas, antipájaros, gatos y juegos infantiles: qué detiene cada red y qué abertura lleva.' },
  { slug:'red-para-golf', productos:['redes-de-proteccion','redes-perimetrales'], titulo:'Red para golf: qué malla de contención usar y cómo calcular los metros', categoria:'Guía de compra', minutos:5, fecha:'2026-12-12', publicar:'2026-12-12T19:00', extracto:'Red de 1 pulgada de nylon alquitranado, cómo calcular los metros para un campo o una jaula en casa y qué define el precio.' },
  { slug:'tipos-de-futbol-porterias-y-redes', productos:['porterias','redes-para-porterias'], titulo:'Tipos de fútbol: cuántos jugadores, qué cancha y qué portería usa cada uno', categoria:'Guía de compra', minutos:6, fecha:'2026-12-15', publicar:'2026-12-15T19:00', extracto:'Fútbol 11, 7, rápido, sala, playa y futbol tenis: jugadores, cancha, portería y red de cada uno.' },
  { slug:'material-redes-de-porteria', productos:['redes-para-porterias','porterias'], titulo:'¿De qué material son las redes de portería? Cuál dura más y cómo reconocerlo', categoria:'Guía técnica', minutos:6, fecha:'2026-12-17', publicar:'2026-12-17T19:00', extracto:'Poliéster, nylon, polietileno o polipropileno, cordón trenzado o torcido y cómo se hace una red a mano.' },
  { slug:'tipos-de-canchas-y-redes', productos:'todos', titulo:'Tipos de canchas deportivas y qué red necesita cada una', categoria:'Guía de compra', minutos:6, fecha:'2026-12-19', publicar:'2026-12-19T19:00', extracto:'Fútbol, básquetbol, voleibol, tenis, pádel, multiusos y béisbol: medidas, superficies y redes de cada cancha.' },
  { slug:'tipos-de-malla-perimetral', productos:['redes-perimetrales','redes-de-proteccion'], titulo:'Malla perimetral: qué es, tipos y cuál conviene para una cancha', categoria:'Guía de compra', minutos:5, fecha:'2026-12-22', publicar:'2026-12-22T19:00', extracto:'Ciclónica, electrosoldada o red de nylon: cómo se llama cada malla, cuánto mide un cerco y cuál conviene en una cancha.' },
  // 30 nov 2026: definición para aparecer en respuestas de Google a "red de contención" y "red perimetral" (pidió Reinier).
  { slug:'que-es-una-red-de-contencion', productos:['redes-perimetrales','redes-de-proteccion'], titulo:'¿Qué es una red de contención y qué es una red perimetral? Definición, usos y materiales', categoria:'Guía técnica', minutos:6, fecha:'2026-11-30', extracto:'Definición, usos (canchas, balcones, obra, aves), materiales, aberturas en milímetros y cómo se cotiza.' },
  // Tanda SEO del 30 nov 2026 (Claude, preguntas de Google que mandó Reinier): satélites de porterías, redes de portería y jaulas de bateo.
  { slug:'cuanto-cuesta-red-porteria-futbol', productos:['redes-para-porterias','porterias'], titulo:'¿Cuánto cuesta una red de portería de fútbol? Lo que define el precio', categoria:'Guía de compra', minutos:5, fecha:'2026-12-02', publicar:'2026-12-02T19:00', extracto:'Medidas, tipo de red, material, cuántas pides y envío: qué mueve el precio y dónde comprarla a la medida.' },
  { slug:'porterias-de-futbol-tipos-y-medidas', productos:['porterias','redes-para-porterias'], titulo:'Porterías de fútbol: tipos, medidas oficiales y cómo elegir la tuya', categoria:'Guía de compra', minutos:6, fecha:'2026-12-04', publicar:'2026-12-04T19:00', extracto:'Partes de una portería, medidas oficiales y de cada modelo, metal o PVC, para niños o profesional.' },
  { slug:'malla-de-bateo', productos:['jaulas-bateo'], titulo:'Malla de bateo: qué red usar en una jaula de bateo y cómo calcular los metros', categoria:'Guía de compra', minutos:5, fecha:'2026-12-06', publicar:'2026-12-06T19:00', extracto:'Red de 1 pulgada, cuatro lados más techo y un ejemplo de 25 × 4 × 3 m para sacar tus metros.' },
  // Programado 7-nov-2026 (anticaídas, datos de Reinier).
  { slug:'red-anticaidas-construccion', productos:['redes-de-proteccion'], titulo:'Redes anticaídas para construcción: sistema T, sistema S y cómo elegir', categoria:'Guía técnica', minutos:6, fecha:'2026-11-19', publicar:'2026-11-19T19:00', extracto:'Sistema T con brazos en el borde de la losa o sistema S sin estructura: cómo funcionan y cuál conviene a tu obra.' },
  // Programados 6-nov-2026 (datos de Reinier en el chat).
  { slug:'malla-para-gatos-y-balcones', productos:['redes-de-proteccion'], titulo:'Malla para gatos en balcones y ventanas: qué abertura elegir y cómo fijarla', categoria:'Guía de compra', minutos:5, fecha:'2026-11-10', publicar:'2026-11-10T19:00', extracto:'Red de 1 pulgada para que el gato no intente pasar, fijada con flejes o cinchos y hecha a la medida de tu balcón.' },
  { slug:'malla-antipajaros', productos:['redes-de-proteccion'], titulo:'Malla antipájaros: cómo evitar palomas en domos, naves, bodegas y casas', categoria:'Guía de compra', minutos:5, fecha:'2026-11-12', publicar:'2026-11-12T19:00', extracto:'Por qué la malla antipájaros de 1 pulgada es la recomendada, dónde se usa y qué mandar para cotizar.' },
  { slug:'mini-porterias-futbol', productos:['porterias', 'redes-para-porterias'], titulo:'Mini porterías de fútbol: medidas, materiales y cuál elegir', categoria:'Guía de compra', minutos:5, fecha:'2026-11-14', publicar:'2026-11-14T19:00', extracto:'De la mini de 75 × 50 cm a la Microbio de 3.20 × 1.80 m: medidas, material acojinado y cuál conviene.' },
  { slug:'balonera-para-balones', productos:['baloneras', 'redes-para-porterias'], titulo:'Balonera de red: individual o costal, en los colores de tu equipo', categoria:'Guía de compra', minutos:4, fecha:'2026-11-17', publicar:'2026-11-17T19:00', extracto:'Un pedazo de portería profesional para guardar y llevar tu balón: individual o costal, en tus colores.' },
  // Tanda SEO del 21 nov 2026 (Claude): satélites de la ficha de perimetrales. datos de Reinier 23-nov.
  { slug:'altura-red-perimetral', productos:['redes-perimetrales','redes-de-proteccion'], titulo:'¿Qué altura debe tener una red perimetral? Cómo calcularla para tu cancha', categoria:'Guía técnica', minutos:5, fecha:'2026-11-26', publicar:'2026-11-26T19:00', extracto:'Por dónde salen los balones, qué hay del otro lado, si va sobre barda y cuándo conviene un techo de red.' },
  { slug:'red-perimetral-o-malla-ciclonica', productos:['redes-perimetrales','redes-de-proteccion'], titulo:'Red perimetral o malla ciclónica para cancha de fútbol: cuál conviene', categoria:'Guía de compra', minutos:5, fecha:'2026-11-28', publicar:'2026-11-28T19:00', extracto:'Diferencias de estructura, impacto y seguridad, y por qué en muchas canchas conviene combinar las dos.' },
  // Tanda SEO del 19 oct 2026 (Claude, con datos de Keyword Planner; Reinier los revisa antes de que salgan en listas).
  { slug:'red-de-contencion-para-canchas', productos:['redes-perimetrales','redes-de-proteccion'], titulo:'Red de contención para canchas de fútbol: qué es y cuál elegir', categoria:'Guía de compra', minutos:6, fecha:'2026-10-22', publicar:'2026-10-22T19:00', extracto:'Red de contención, perimetral o malla para cancha: es la misma red. Abertura, altura, postes y qué mandar para cotizar.' },
  { slug:'medidas-cancha-y-red-de-voleibol', productos:['redes-deportivas'], titulo:'Medidas de la cancha y la red de voleibol: altura, largo y zona libre', categoria:'Guía de compra', minutos:6, fecha:'2026-10-22', publicar:'2026-10-22T19:00', extracto:'18 × 9 m, red a 2.43 m varonil y 2.24 m femenil, y cómo elegir una red personalizada para tu escuela.' },
  { slug:'red-para-canasta-de-basquetbol', productos:['redes-de-basquetbol'], titulo:'Red para canasta de básquetbol: medidas, material y cuándo cambiarla', categoria:'Guía técnica', minutos:5, fecha:'2026-10-27', publicar:'2026-10-27T19:00', extracto:'Red de 40 a 45 cm, aro de 45 cm con 12 ganchos a 3.05 m, qué material conviene y cuándo cambiarla.' },
  { slug:'cuanto-cuesta-red-perimetral-cancha-futbol', productos:['redes-perimetrales','redes-de-proteccion'], titulo:'¿Cuánto cuesta una red perimetral para cancha de fútbol? Lo que define el precio', categoria:'Guía de compra', minutos:5, fecha:'2026-10-29', publicar:'2026-10-29T19:00', extracto:'Metros cuadrados, abertura, techo de red, envío e instalación: cómo se calcula el precio, con un ejemplo.' },
  { slug:'red-de-voleibol-profesional-o-recreativa', productos:['redes-deportivas'], titulo:'Red de voleibol profesional o recreativa: cuál conviene comprar', categoria:'Guía de compra', minutos:5, fecha:'2026-10-31', publicar:'2026-10-31T19:00', extracto:'La red reglamentaria contra una red personalizada para escuela, club u hotel: diferencias y cuál te conviene.' },
  // Tanda del 17 oct 2026 (PDF de Reinier, revisados por Claude). Multiusos y mantenimiento los generó ChatGPT: reescritos y programados para que Reinier los lea antes.
  { slug:'medidas-porterias-futbol', productos:['porterias','redes-para-porterias'], titulo:'Medidas de una portería de fútbol: profesional, fútbol 7 y fútbol rápido', categoria:'Guía de compra', minutos:8, fecha:'2026-10-17', extracto:'Cuánto mide una portería profesional, de fútbol 7 y de fútbol rápido, y las cuatro medidas que necesitas para cotizar tu red.' },
  { slug:'cuanto-dura-red-porteria', productos:['redes-para-porterias','porterias'], titulo:'¿Cuánto dura una red para portería? Vida útil y cuándo cambiarla', categoria:'Guía técnica', minutos:7, fecha:'2026-10-17', extracto:'Por qué una red se rompe con un disparo, poliéster contra polipropileno y por qué recomendamos cambiarla cada tres años.' },
  { slug:'medidas-jaula-de-bateo', productos:['jaulas-bateo'], titulo:'Medidas de una jaula de bateo de béisbol: largo, ancho y alto', categoria:'Guía de compra', minutos:8, fecha:'2026-10-17', extracto:'Distancia de lanzamiento, espacio para el swing y una red de 1 pulgada que reciba los batazos.' },
  { slug:'errores-instalacion-red-perimetral', productos:['redes-perimetrales','redes-de-proteccion','jaulas-bateo'], titulo:'Errores comunes al instalar una red perimetral y cómo evitarlos', categoria:'Instalación', minutos:10, fecha:'2026-10-17', extracto:'Accesos, postes, anclajes, malla ciclónica y clima: 12 errores reales de obra y cómo anticiparlos.' },
  { slug:'redes-para-canchas-multiusos', productos:['redes-perimetrales','redes-de-proteccion','redes-deportivas'], titulo:'Redes para canchas multiusos: cómo dividir y cerrar la cancha', categoria:'Guía técnica', minutos:7, fecha:'2026-10-21', publicar:'2026-10-21T19:00', extracto:'Perimetral, divisoria o techo de red: cómo elegir según los deportes y el balón más pequeño.' },
  { slug:'mantenimiento-redes-deportivas', productos:'todos', titulo:'Mantenimiento de redes deportivas: revisión, limpieza y cuándo cambiarlas', categoria:'Mantenimiento', minutos:7, fecha:'2026-10-24', publicar:'2026-10-24T19:00', extracto:'Qué revisar, cómo limpiar sin dañar la red y cuándo conviene reparar o reemplazar.' },
  { slug:'como-elegir-red-perimetral', masLeido:true, productos:['redes-perimetrales','redes-de-proteccion','jaulas-bateo'], titulo:'Cómo elegir una red perimetral para una cancha deportiva', categoria:'Guía técnica', minutos:7, fecha:'2026-10-10', extracto:'Abertura, material, clima e instalación: cómo comparar la inversión completa al elegir una red perimetral.' },
  { slug:'redes-1-2-3-4-pulgadas', productos:['redes-perimetrales','redes-de-proteccion','jaulas-bateo'], titulo:'Redes de 1, 2, 3 y 4 pulgadas: diferencias y cómo elegir la adecuada', categoria:'Guía técnica', minutos:7, fecha:'2026-10-10', extracto:'Qué significan las pulgadas y los rombos de una red, y qué abertura conviene para golf, canchas o aves.' },
  { slug:'preparar-instalacion-red-perimetral', productos:['redes-perimetrales','redes-de-proteccion','jaulas-bateo'], titulo:'Qué preparar antes de instalar una red perimetral', categoria:'Instalación', minutos:9, fecha:'2026-10-10', extracto:'Medidas, postes, sujeciones, techo, acceso y seguridad: lo que conviene planear antes del día de instalación.' },
  { slug:'redes-deportivas-artesanales-yucatan', productos:'todos', titulo:'Redes deportivas artesanales de Yucatán: la historia de nuestro tejido tipo colmena', categoria:'Historia RC', minutos:7, fecha:'2026-10-10', extracto:'El origen familiar de nuestras redes hechas a mano, de poliéster y personalizadas a la medida.' },
  { slug:'errores-comprar-redes-deportivas', productos:'todos', titulo:'Errores frecuentes al comprar redes deportivas y cómo evitarlos', categoria:'Compras', minutos:6, fecha:'2026-10-10', extracto:'Material, medidas, abertura, instalación y garantía: qué comparar para aprovechar mejor tu inversión.' },
  { slug:'como-instalar-red-perimetral', productos:['redes-perimetrales','redes-de-proteccion','jaulas-bateo'], titulo:'Cómo instalar una red perimetral deportiva paso a paso', categoria:'Instalación', minutos:7, fecha:'2026-10-10', extracto:'El orden de montaje de nuestro manual: extender, fijar esquinas, distribuir la malla y subirla a los postes.' },
].map(b=>({ ...b, url:'blog/'+b.slug+'.html', imagen:'assets/img/trabajos/'+PORTADAS_BLOG[b.slug], contenido:'publicado' }));
const BLOG_POSTS = BLOG_TODOS
  // Programados (Reinier 2026-10-17): un artículo con publicar:'2026-10-21T19:00' no aparece en listas antes de esa hora (hora de Mérida).
  .filter(b=> !b.publicar || new Date(b.publicar + '-06:00') <= new Date());

// ---------------- RECURSOS / DESCARGAS ----------------
// tipo = sección de recursos.html (#perimetral, #porteria, #general). El bot de Mensajes
// manda la liga directo a la sección: redesdeportivasrc.com/recursos.html#perimetral
const RECURSOS_SECCIONES = [
  { tipo:'perimetral', titulo:'Red perimetral', texto:'Ficha técnica por abertura. Tenemos pruebas de nuestras redes: pídelas por WhatsApp y te las compartimos.' },
  { tipo:'porteria', titulo:'Redes de portería', texto:'Especificaciones de la red hexagonal para portería.' },
  { tipo:'general', titulo:'Catálogo y guías', texto:'Documentos generales para antes de cotizar.' },
];
const RECURSOS = [
  { tipo:'perimetral', slug:'ficha-perimetral-4', nombre:'Ficha técnica — Red perimetral 4"', descripcion:'Rombo de 4", cordón calibre 18 alquitranado.', archivo:'assets/docs/ficha-red-perimetral-4-pulgadas.pdf', categoria:'Ficha técnica' },
  { tipo:'perimetral', slug:'ficha-perimetral-3', nombre:'Ficha técnica — Red perimetral 3"', descripcion:'Rombo de 3", cordón calibre 18 alquitranado.', archivo:'assets/docs/ficha-red-perimetral-3-pulgadas.pdf', categoria:'Ficha técnica' },
  { tipo:'perimetral', slug:'ficha-perimetral-2', nombre:'Ficha técnica — Red perimetral 2"', descripcion:'Rombo de 2", cordón calibre 18 alquitranado.', archivo:'assets/docs/ficha-red-perimetral-2-pulgadas.pdf', categoria:'Ficha técnica' },
  { tipo:'perimetral', slug:'ficha-perimetral-1', nombre:'Ficha técnica — Red perimetral 1"', descripcion:'Rombo de 1", cordón calibre 18 alquitranado.', archivo:'assets/docs/ficha-red-perimetral-1-pulgada.pdf', categoria:'Ficha técnica' },
  { tipo:'porteria', slug:'ficha-tecnica-red-hexagonal', nombre:'Ficha técnica — Red hexagonal para portería', descripcion:'Poliéster trenzado, ~60 filamentos, tejido colmena.', archivo:'[PLACEHOLDER — subir PDF]', categoria:'Ficha técnica' },
  { tipo:'general', slug:'catalogo-general', nombre:'Catálogo general', descripcion:'Todos nuestros productos y medidas en un solo documento.', archivo:'[PLACEHOLDER — subir PDF]', categoria:'Catálogo' },
  { tipo:'general', slug:'manual-instalacion', nombre:'Manual de instalación', descripcion:'Guía paso a paso para instalar tu red perimetral.', archivo:'[PLACEHOLDER — subir PDF]', categoria:'Manual' },
  { tipo:'general', slug:'guia-medidas', nombre:'Guía de medidas', descripcion:'Cómo tomar las medidas correctas antes de cotizar.', archivo:'[PLACEHOLDER — subir PDF]', categoria:'Guía' },
];

// ---------------- VIDEOS ----------------
const VIDEOS = [
  { titulo:'[PLACEHOLDER — instalación de red perimetral]', categoria:'Instalaciones', url:null, miniatura:null },
  { titulo:'[PLACEHOLDER — proceso de fabricación]', categoria:'Fabricación', url:null, miniatura:null },
  { titulo:'[PLACEHOLDER — proyecto entregado]', categoria:'Proyectos', url:null, miniatura:null },
];

// ---------------- BANNERS (inicio, franjas promocionales) ----------------
const BANNERS = [
  { tipo:'producto', titulo:'Redes Perimetrales', subtitulo:'Protección, seguridad y delimitación para todo tipo de espacios.', boton:'Conoce las redes', url:'productos/redes-perimetrales.html', orden:1, activo:true },
  { tipo:'aplicacion', titulo:'Una red. Muchas soluciones.', subtitulo:'Deporte, construcción, agro e industria — el mismo producto, distintas necesidades.', boton:'Ver aplicaciones', url:'productos/redes-perimetrales.html#usos', orden:2, activo:true },
  { tipo:'cta', titulo:'¿Tienes un proyecto?', subtitulo:'No necesitas saber qué producto exacto buscas — cuéntanos qué necesitas resolver.', boton:'Hablar con un asesor', url:'contacto.html', orden:3, activo:true },
];

// ---------------- Datos de la empresa (config global) ----------------
const EMPRESA = {
  nombre:'Grupo RC',
  nombreLargo:'Redes Deportivas RC',
  frase:'Déjate atrapar por nuestras redes.',
  proposito:'Que el deporte no se detenga.',
  frasesSecundarias:[
    'Más que vender redes, resolvemos necesidades.',
    'Cada proyecto tiene una solución.',
    'Redes para deporte, protección y mucho más.',
    'Soluciones a la medida.',
  ],
  telefono:'999 553 8184',
  telefonoHref:'+529995538184',
  whatsapp:'529995538184',
  correo:'contacto@redesdeportivasrc.com',
  direccion:'C. 114 #581-1 x 29 y 29A, Los Ángeles, Caucel, Mérida, Yucatán, México',
  horarios:'Lunes a viernes, 9:00 a.m. – 6:00 p.m.',
  mapaUrl:'https://maps.app.goo.gl/9jCNwpsFQGWjsxzC6',  // liga de Google Maps que mandó Reinier (8 oct 2026)
  mapaBusqueda:'Redes Deportivas RC, Los Ángeles, Caucel, Mérida, Yuc.',  // buscar por nombre del negocio: con el número de calle Google ponía el pin en C. 37-39
  mapaCoords:'',
  // Reseñas en Google: resenaGoogle = liga directa a "Escribir opinión" (https://search.google.com/local/writereview?placeid=ChIJ…);
  // mientras no exista se usa fichaGoogle (abre la ficha en Maps; el cliente toca Opiniones → Escribir una opinión).
  resenaGoogle:'https://g.page/r/CejGdWE5HPaGEAE/review',
  fichaGoogle:'https://maps.app.goo.gl/kS5ybggx6H8nL3wDA',  // liga que Andy manda a clientes (11 oct 2026)  // si Reinier manda lat,lng de su chincheta, ponerlas aquí y el mapa las usa
  estadosDondeVendemos:['Yucatán','[PLACEHOLDER — resto de estados donde venden]'],
  redes:{
    facebook:'https://facebook.com/redesdeportivasrc',
    instagram:'https://instagram.com/redesdeportivasrc',
    youtube:'https://www.youtube.com/@RedesDeportivasRC',
    tiktok:'https://www.tiktok.com/@redesdeportivasrc',
  },
};

// Lista para el desplegable de "Estado" en el formulario de contacto.
const ESTADOS_MEXICO = [
  'Aguascalientes','Baja California','Baja California Sur','Campeche','Chiapas','Chihuahua',
  'Ciudad de México','Coahuila','Colima','Durango','Guanajuato','Guerrero','Hidalgo','Jalisco',
  'Estado de México','Michoacán','Morelos','Nayarit','Nuevo León','Oaxaca','Puebla','Querétaro',
  'Quintana Roo','San Luis Potosí','Sinaloa','Sonora','Tabasco','Tamaulipas','Tlaxcala',
  'Veracruz','Yucatán','Zacatecas','Fuera de México',
];

// ---------------- FOTOS REALES DE TRABAJOS (assets/img/trabajos) ----------------
const FOTOS_TRABAJOS = [
  { archivo:'cancha-usos-multiples-colegio-charbel-red-voleibol-naranja.jpg', alt:'Cancha de usos múltiples del Colegio Charbel en Mérida con red de voleibol', categoria:'voleibol' },
  { archivo:'red-voleibol-personalizada-nombre-colegio-charbel.jpg', alt:'Red de voleibol personalizada con el nombre Charbel tejido', categoria:'voleibol' },
  { archivo:'red-basquetbol-roja-azul-colegio-charbel.jpg', alt:'Red de básquetbol roja y azul en el Colegio Charbel', categoria:'basquetbol' },
  { archivo:'porteria-infantil-naranja-cancha-colegio-charbel.jpg', alt:'Portería infantil naranja en el Colegio Charbel', categoria:'porterias' },
  { archivo:'porteria-red-hexagonal-blanca-universidad-modelo-merida.jpg', alt:'Portería con red hexagonal blanca en la Universidad Modelo, Mérida', categoria:'porterias' },
  { archivo:'porteria-empotrada-red-hexagonal-universidad-modelo.jpg', alt:'Portería empotrada con red hexagonal en la Universidad Modelo', categoria:'porterias' },
  { archivo:'red-hexagonal-porteria-detalle-cancha-azul-universidad-modelo.jpg', alt:'Detalle de red hexagonal de portería sobre pasto sintético azul', categoria:'porterias' },
  { archivo:'instalacion-red-antipalomas-domo-morelos-progreso.jpg', alt:'Instalación de red antipalomas en el Domo Morelos de Progreso, Yucatán', categoria:'instalacion' },
  { archivo:'instaladores-red-antipalomas-andamio-domo-morelos.jpg', alt:'Instaladores colocando red antipalomas desde andamio en el Domo Morelos', categoria:'instalacion' },
  { archivo:'instalacion-red-perimetral-escuela-cirilo-montes-de-oca-tekax.jpg', alt:'Instalación de red perimetral en la escuela Cirilo Montes de Oca, Tekax', categoria:'perimetral' },
  { archivo:'red-perimetral-andamio-cancha-escuela-tekax.jpg', alt:'Red perimetral colocada desde andamio en cancha escolar de Tekax', categoria:'perimetral' },
  { archivo:'red-contencion-golf-hotel-chable-poste-verde-vista-dron.jpg', alt:'Poste verde con red de contención de golf en Hotel Chablé, vista desde dron', categoria:'perimetral' },
  { archivo:'instalacion-red-contencion-golf-hotel-chable-vista-dron.jpg', alt:'Instalación de red de contención de golf en Hotel Chablé vista desde dron', categoria:'instalacion' },
  { archivo:'red-contencion-golf-gran-altura-hotel-chable-desde-abajo.jpg', alt:'Red de contención de golf de gran altura en Hotel Chablé vista desde abajo', categoria:'perimetral' },
  { archivo:'red-negra-nylon-alquitranado-contencion-golf-detalle.jpg', alt:'Detalle de red negra de nylon alquitranado para contención de golf', categoria:'perimetral' },
  { archivo:'base-concreto-poste-red-contencion-golf-obra.jpg', alt:'Base de concreto con anclaje del poste de una red de contención de golf en obra', categoria:'instalacion' },
  { archivo:'grua-colocacion-poste-red-contencion-golf-hotel-chable.jpg', alt:'Grúa colocando un poste para red de contención de golf en Hotel Chablé', categoria:'instalacion' },
  { archivo:'colado-concreto-cimentacion-postes-red-perimetral-obra.jpg', alt:'Colado de concreto en la cimentación de postes para red perimetral en obra', categoria:'instalacion' },
  { archivo:'red-antipalomas-instalada-domo-cancha-multiusos.jpg', alt:'Red antipalomas negra instalada bajo el techo de un domo de cancha multiusos', categoria:'perimetral' },
  { archivo:'red-antipalomas-domo-cancha-vista-desde-canastilla.jpg', alt:'Red antipalomas bajo el techo de un domo deportivo vista desde una canastilla', categoria:'perimetral' },
  { archivo:'instalacion-red-antipalomas-andamio-domo-cancha.jpg', alt:'Instaladores colocando red antipalomas desde un andamio en un domo deportivo', categoria:'instalacion' },
  { archivo:'instalacion-red-antipalomas-arco-domo-canastilla.jpg', alt:'Instalación de red antipalomas en el arco de un domo con camión canastilla', categoria:'instalacion' },
  { archivo:'instaladores-red-antipalomas-andamio-arnes.jpg', alt:'Instaladores con arnés fijando red antipalomas bajo el techo de un domo', categoria:'instalacion' },
  { archivo:'instalacion-red-antipalomas-camion-canastilla-domo.jpg', alt:'Camión canastilla para instalar red antipalomas bajo el techo de un domo', categoria:'instalacion' },
  { archivo:'red-antipalomas-bajo-techo-domo-deportivo.jpg', alt:'Red antipalomas negra bajo la lámina del techo de un domo deportivo', categoria:'perimetral' },
  { archivo:'jaula-de-bateo-estructura-azul-red-negra-parque.jpg', alt:'Jaula de bateo con estructura de tubo azul y red negra en un parque', categoria:'perimetral' },
  { archivo:'jaula-de-bateo-tubo-forrado-azul-techo-de-red.jpg', alt:'Jaula de bateo con postes forrados en azul y techo de red negra', categoria:'perimetral' },
  { archivo:'jaula-de-bateo-red-negra-rombo-1-pulgada.jpg', alt:'Red negra de rombo de 1 pulgada en una jaula de bateo', categoria:'perimetral' },
  { archivo:'brincolin-red-proteccion-negra-postes-forrados.jpg', alt:'Brincolín con red de protección negra y postes forrados de colores', categoria:'perimetral' },
  { archivo:'techo-de-red-cancha-futbol-pasto-sintetico.jpg', alt:'Cancha de fútbol de pasto sintético con red perimetral y techo de red', categoria:'perimetral' },
  { archivo:'porteria-futbol-forrada-roja-red-hexagonal-blanca.jpg', alt:'Portería de fútbol forrada en rojo con red hexagonal blanca tipo colmena', categoria:'porterias' },
  { archivo:'red-voleibol-playa-hexagonal-colores-personalizada.jpg', alt:'Jugadoras rematando sobre una red de voleibol de playa hexagonal de colores', categoria:'voleibol' },
  { archivo:'red-perimetral-negra-cancha-multiusos-basquetbol.jpg', alt:'Red perimetral negra con postes en una cancha multiusos de básquetbol', categoria:'perimetral' },
  { archivo:'red-voleibol-escolar-personalizada-nombre-tejido.jpg', alt:'Red de voleibol escolar personalizada con el nombre de la escuela tejido en la malla', categoria:'voleibol' },
  { archivo:'red-contencion-golf-alta-postes-negros.jpg', alt:'Red de contención para golf de gran altura con postes negros entre palmeras', categoria:'perimetral' },
  { archivo:'porteria-futbol-forrada-azul-pasto-sintetico-jardin.jpg', alt:'Portería de fútbol forrada en azul con red blanca en cancha de pasto sintético de jardín', categoria:'porterias' },
  { archivo:'red-basquetbol-tricolor-trenzada-aro.jpg', alt:'Red de básquetbol trenzada tricolor blanca, roja y azul colocada en el aro', categoria:'basquetbol' },
  { archivo:'red-perimetral-alta-complejo-canchas-futbol.jpg', alt:'Red perimetral alta con postes y reflectores en un complejo de canchas de fútbol', categoria:'perimetral' },
  { archivo:'red-perimetral-negra-cancha-futbol-pasto-sintetico.jpg', alt:'Red perimetral negra alrededor de una cancha de fútbol de pasto sintético', categoria:'perimetral' },
  { archivo:'detalle-red-perimetral-negra-rombo-cancha.jpg', alt:'Detalle de la malla en rombo de una red perimetral negra frente a una cancha', categoria:'perimetral' },
  { archivo:'red-perimetral-alta-sobre-barda-postes-curvos.jpg', alt:'Red perimetral de altura instalada sobre una barda con postes curvos', categoria:'perimetral' },
  { archivo:'red-perimetral-postes-verdes-campo-deportivo.jpg', alt:'Red perimetral con postes verdes para delimitar un campo deportivo', categoria:'perimetral' },
  { archivo:'red-perimetral-negra-gran-altura-vista-desde-abajo.jpg', alt:'Red perimetral negra de gran altura para cancha deportiva vista desde abajo', categoria:'perimetral' },
  { archivo:'porterias-futbol-red-hexagonal-blanca-cancha-techada.jpg', alt:'Porterías de fútbol con red hexagonal blanca tipo colmena en una cancha techada', categoria:'porterias' },
  { archivo:'base-concreto-anclaje-poste-red-contencion-golf.jpg', alt:'Base de concreto y anclajes de un poste para red de contención de golf en el Hotel Chablé', categoria:'instalacion' },
  { archivo:'instalacion-red-antipalomas-domo-deportivo.jpg', alt:'Instalación de una red antipalomas en un domo deportivo', categoria:'instalacion' },
  { archivo:'ajuste-red-hexagonal-porteria-pequena-alberca.jpg', alt:'Reinier Coral ajustando la red hexagonal de una portería pequeña junto a una alberca', categoria:'porterias' },
  { archivo:'red-voleibol-playa-borde-rojo-instalacion-mar.jpg', alt:'Instalación de una red de voleibol de playa con borde rojo frente al mar', categoria:'voleibol' },
  { archivo:'red-voleibol-playa-postes-rojos-arena.jpg', alt:'Red de voleibol de playa con postes forrados en rojo instalada en la arena', categoria:'voleibol' },
  { archivo:'red-voleibol-blanca-letras-tejidas-cancha-multiusos.jpg', alt:'Red de voleibol blanca con letras tejidas en una cancha multiusos', categoria:'voleibol' },
  { archivo:'red-contencion-golf-hotel-chable-vista-aerea.jpg', alt:'Vista aérea de la red de contención para golf con postes verdes en el Hotel Chablé', categoria:'perimetral' },
  { archivo:'instalacion-red-contencion-golf-hotel-chable.jpg', alt:'Instalación de red de contención para golf con postes verdes en el Hotel Chablé', categoria:'instalacion' },
  { archivo:'poste-verde-red-contencion-golf-hotel-chable.jpg', alt:'Poste verde y red de contención para golf del Hotel Chablé vistos desde el suelo', categoria:'perimetral' },
  { archivo:'instalacion-red-perimetral-postes-verdes-campo-golf.jpg', alt:'Instalación de red perimetral con postes verdes junto a un campo de golf', categoria:'instalacion' },
  { archivo:'red-voleibol-negra-banda-blanca-cancha-concreto.jpg', alt:'Red de voleibol negra con banda blanca en una cancha de concreto al aire libre', categoria:'voleibol' },
  { archivo:'red-voleibol-personalizada-letras-tejidas-roja-verde.jpg', alt:'Red de voleibol personalizada roja con borde verde y letras tejidas', categoria:'voleibol' },
  { archivo:'red-voleibol-hexagonal-roja-amarilla-negra.jpg', alt:'Bloqueo en una red de voleibol hexagonal roja, amarilla y negra', categoria:'voleibol' },
  { archivo:'red-nylon-negra-detalle-malla-rombo.jpg', alt:'Mano detrás de una red de nylon negra que muestra el tamaño de la malla en rombo', categoria:'perimetral' },
  { archivo:'instalacion-red-perimetral-escalera-sobre-barda.jpg', alt:'Instalador colocando una red perimetral sobre una barda desde una escalera', categoria:'instalacion' },
  { archivo:'red-perimetral-sobre-barda-blanca-postes.jpg', alt:'Red perimetral sobre barda blanca con postes metálicos tipo escalera', categoria:'perimetral' },
  { archivo:'instalacion-red-en-altura-estructura-metalica.jpg', alt:'Trabajadores instalando una red en altura sobre una estructura metálica', categoria:'instalacion' },
  { archivo:'red-perimetral-negra-abertura-rombo-detalle.jpg', alt:'Detalle de la abertura en rombo de una red perimetral negra frente a una cancha', categoria:'perimetral' },
  { archivo:'cimentacion-postes-red-perimetral-colado-concreto.jpg', alt:'Cuadrilla colando concreto para la cimentación de postes de red perimetral', categoria:'instalacion' },
  { archivo:'techo-de-red-blanca-cable-soporte-poste.jpg', alt:'Techo de red blanca tensado con cables de soporte y poste visto desde abajo', categoria:'perimetral' },
  { archivo:'grua-izado-postes-red-perimetral.jpg', alt:'Camión grúa izando un poste para la instalación de una red perimetral', categoria:'instalacion' },
  { archivo:'postes-instalacion-red-perimetral-obra.jpg', alt:'Postes listos para izarse antes de instalar una red perimetral', categoria:'instalacion' },
  { archivo:'red-negra-malla-pelota-golf-abertura.jpg', alt:'Pelota de golf sobre una red negra para comparar la abertura de la malla', categoria:'perimetral' },
  { archivo:'instalacion-techo-de-red-cancha-futbol-andamio.jpg', alt:'Instalación nocturna de un techo de red sobre cancha de fútbol desde andamio', categoria:'instalacion' },
  { archivo:'red-porteria-hexagonal-nudos-azul-blanco-rojo.jpg', alt:'Detalle de los nudos de una red para portería en azul, blanco y rojo', categoria:'porterias' },
  { archivo:'porteria-futbol-azul-cancha-pasto-sintetico-quinta.jpg', alt:'Portería de fútbol azul con red blanca en cancha de pasto sintético de una quinta', categoria:'porterias' },
  { archivo:'porteria-futbol-marco-negro-red-hexagonal-blanca.jpg', alt:'Portería de fútbol con marco negro y red hexagonal blanca en un jardín', categoria:'porterias' },
  { archivo:'porteria-futbol-azul-red-hexagonal-blanca-pasto-sintetico.jpg', alt:'Portería de fútbol azul con red hexagonal blanca sobre pasto sintético', categoria:'porterias' },
  { archivo:'porteria-futbol-tubo-forrado-azul-parque.jpg', alt:'Jugador pateando hacia una portería de tubo forrado azul con red hexagonal blanca', categoria:'porterias' },
  { archivo:'porteria-futbol-forrada-azul-red-hexagonal-parque.jpg', alt:'Portería de fútbol forrada en azul con red hexagonal blanca en un parque', categoria:'porterias' },
  { archivo:'armado-porteria-futbol-forrada-azul.jpg', alt:'Técnico armando una portería de fútbol con tubos forrados en azul', categoria:'porterias' },
  { archivo:'porteria-futbol-marco-rojo-red-blanca-jardin.jpg', alt:'Portería de fútbol con marco rojo y red blanca en un jardín con palmeras', categoria:'porterias' },
  { archivo:'porteria-futbol-galvanizada-red-hexagonal-blanca.jpg', alt:'Portería de fútbol galvanizada con red hexagonal blanca en un campo de juego', categoria:'porterias' },
  { archivo:'porteria-futbol-blanca-red-hexagonal-entrega.jpg', alt:'Técnico de Grupo RC con una portería blanca de red hexagonal', categoria:'porterias' },
  { archivo:'mini-porteria-futbol-forrada-roja-entrenamiento.jpg', alt:'Mini portería de fútbol forrada en rojo para entrenamiento', categoria:'porterias' },
  { archivo:'mini-porteria-forrada-naranja-red-amarilla-escuela.jpg', alt:'Mini portería forrada en naranja con red amarilla en el patio de una escuela', categoria:'porterias' },
  { archivo:'red-basquetbol-blanca-trenzada-aro.jpg', alt:'Red de básquetbol blanca trenzada colocada en un aro negro', categoria:'basquetbol' },
  { archivo:'red-basquetbol-tricolor-escuela-tablero.jpg', alt:'Red de básquetbol tricolor en el tablero del patio de una escuela', categoria:'basquetbol' },
  { archivo:'redes-basquetbol-trenzadas-colores.jpg', alt:'Redes de básquetbol trenzadas en blanco, azul y verde con etiqueta de Grupo RC', categoria:'basquetbol' },
  { archivo:'balonera-cuerda-trenzada-verde-balon.jpg', alt:'Balonera de cuerda trenzada verde neón con argolla metálica y balón', categoria:'basquetbol' },
  { archivo:'balonera-cuerda-trenzada-azul.jpg', alt:'Balonera de cuerda trenzada azul con argolla metálica', categoria:'basquetbol' },
  { archivo:'red-proteccion-colores-patio-escuela.jpg', alt:'Redes de protección de colores alrededor del patio de una escuela', categoria:'perimetral' },
  { archivo:'red-proteccion-negra-area-juegos.jpg', alt:'Red de protección negra con postes forrados en un área de juegos', categoria:'perimetral' },
  { archivo:'cancha-futbol-rapido-pasto-sintetico-noche.jpg', alt:'Porterías de fútbol rápido en cancha de pasto sintético iluminada de noche', categoria:'porterias' },
];

// ---------------- BANNER PRINCIPAL DEL INICIO ----------------
// Cada diapositiva: foto (o null = fondo de marca), texto corto y botón.
const HERO_SLIDES = [
  // Reinier 2026-10-10: máximo 5 banners, títulos cortos (una idea), subtítulo breve. pos = punto de la foto que se ve en pantallas anchas. lado:'der' = texto a la derecha (según dónde la foto tenga espacio; en celular siempre abajo).
  { foto:'red-perimetral-negra-cancha-multiusos-colores-postes.jpg', pos:'center 40%', alt:'Red perimetral negra con postes alrededor de una cancha multiusos pintada de colores', ojo:'Redes deportivas en Mérida, Yucatán', titulo:'Redes a la medida de tu cancha', texto:'Redes perimetrales fabricadas para tu espacio, con el envío incluido.', boton:{ texto:'📐 Cotizar mi red', url:'productos/redes-perimetrales.html#cotizar' } },
  { foto:'porteria-futbol-blanca-red-hexagonal-cancha-techada-pasto-sintetico.jpg', pos:'center 70%', lado:'der', alt:'Portería de fútbol blanca con red hexagonal tipo colmena en una cancha techada de pasto sintético', ojo:'Porterías', titulo:'Porterías hechas para durar', texto:'Oficial, fútbol 7 y modelos para niños, con red tipo colmena.', boton:{ texto:'📐 Cotizar porterías', url:'productos/porterias.html#cotizar' } },
  { foto:'red-contencion-golf-gran-altura-poste-verde-hotel-chable.jpg', pos:'center 22%', alt:'Red de contención de golf de gran altura con poste verde frente a un campo de golf', ojo:'Redes de gran altura', titulo:'Proyectos de cualquier altura', texto:'Redes de contención para golf y grandes instalaciones.', boton:{ texto:'Ver redes perimetrales', url:'productos/redes-perimetrales.html' } },
  { foto:'instalacion-red-antipalomas-andamio-domo-cancha.jpg', pos:'center 45%', alt:'Instaladores de Redes Deportivas RC colocando red antipalomas desde andamio bajo el domo de una cancha', ojo:'Nuestro fundador', titulo:'Más de 25 años en redes', texto:'La experiencia de Reinier Coral, más de 20 años instalándolas, en cada proyecto.', boton:{ texto:'Conócenos', url:'nosotros.html' } },
  { foto:'envio-red-deportiva-caja-grupo-rc-paqueteria.jpg', pos:'center 40%', lado:'der', alt:'Caja con red deportiva de Grupo RC empacada y lista en la paquetería para enviarse', ojo:'Envíos', titulo:'Enviamos a todo México', texto:'Tu cotización ya incluye el envío. Urgente por avión en 24 a 48 horas.', boton:{ texto:'Cotizar con envío', url:'contacto.html' } },
];

// ---------------- FORTALEZAS (franja bajo el banner) ----------------
const FORTALEZAS = [
  { ico:'trofeo', titulo:'+25 años de experiencia', texto:'De nuestro fundador en redes, y más de 20 instalándolas.' },
  { ico:'camion', titulo:'Envíos a toda la República', texto:'La cotización incluye el envío.' },
  { ico:'herramientas', titulo:'Asesoría en instalación', texto:'Te orientamos en cada paso.' },
  { ico:'escuadra', titulo:'Fabricación a la medida', texto:'Según las necesidades de tu espacio.' },
  { ico:'casco', titulo:'Capacitamos instaladores', texto:'En diferentes partes de México.' },
  { ico:'tarjeta', titulo:'Paga a mensualidades', texto:'Con tarjeta de crédito, hasta 18 meses.' },
];

// ---------------- INICIO: productos con foto (maqueta 10 oct 2026) ----------------
// foto: ruta dentro de assets/img/. null = recuadro de marca hasta tener foto real.
const PRODUCTOS_INICIO = [
  { slug:'redes-perimetrales', titulo:'Redes Perimetrales', texto:'Protección y delimitación de espacios.', foto:'trabajos/red-perimetral-negra-cancha-futbol-pasto-sintetico.jpg', alt:'Red perimetral negra alrededor de una cancha de fútbol de pasto sintético' },
  { slug:'porterias', titulo:'Porterías de Fútbol', texto:'Modelos para fútbol 11, fútbol 7 y fútbol rápido.', foto:'trabajos/porteria-futbol-forrada-azul-pasto-sintetico-jardin.jpg', alt:'Portería de fútbol forrada en azul con red blanca en cancha de pasto sintético de jardín' },
  { slug:'redes-para-porterias', titulo:'Redes para Porterías', texto:'Tejido hexagonal tipo colmena.', foto:'trabajos/red-porteria-hexagonal-nudos-azul-blanco-rojo.jpg', alt:'Detalle de los nudos de una red para portería en azul, blanco y rojo' },
  { slug:'redes-deportivas', titulo:'Redes Deportivas', texto:'Básquetbol, voleibol y usos especiales.', foto:'trabajos/red-voleibol-escolar-personalizada-nombre-tejido.jpg', alt:'Red de voleibol escolar personalizada con el nombre de la escuela tejido en la malla' },  { slug:'jaulas-bateo', titulo:'Jaulas de Bateo', texto:'Redes para béisbol y sóftbol a la medida.', foto:'trabajos/jaula-de-bateo-estructura-azul-red-negra-parque.jpg', alt:'Jaula de bateo con estructura azul y red negra en un parque' },
];

// ---------------- INICIO: asesoría (cada pregunta lleva a su artículo del blog) ----------------
const ASESORIA = [
  { ico:'escuadra', titulo:'¿Qué medidas necesito?', texto:'Te orientamos según tu espacio.', url:'blog/preparar-instalacion-red-perimetral.html' },
  { ico:'red', titulo:'¿Qué tipo de red o portería?', texto:'Diferencias y recomendaciones.', url:'blog/redes-1-2-3-4-pulgadas.html' },
  { ico:'herramientas', titulo:'¿Cómo se instala?', texto:'Pasos, accesorios y guía básica.', url:'blog/como-instalar-red-perimetral.html' },
  { ico:'precio', titulo:'¿Cuánto puede costar?', texto:'Factores que influyen en el precio.', url:'blog/como-elegir-red-perimetral.html' },
];

// ---------------- INICIO: proyectos realizados (solo trabajos reales, sin inventar clientes) ----------------
const PROYECTOS_INICIO = [
  { foto:'trabajos/red-contencion-golf-hotel-chable-vista-aerea.jpg', alt:'Vista aérea de la red de contención para golf con postes verdes en el Hotel Chablé', etiqueta:'Redes de contención', titulo:'Hotel Chablé', texto:'Redes de contención para el campo de golf.' },
  { foto:'trabajos/techo-de-red-cancha-futbol-pasto-sintetico.jpg', alt:'Cancha de fútbol de pasto sintético con red perimetral y techo de red', etiqueta:'Perímetro y techo de red', titulo:'Cancha de fútbol techada', texto:'Red perimetral y techo de red sobre pasto sintético.' },
  { foto:'trabajos/red-voleibol-escolar-personalizada-nombre-tejido.jpg', alt:'Red de voleibol escolar personalizada con el nombre de la escuela tejido en la malla', etiqueta:'Redes personalizadas', titulo:'Red de voleibol escolar', texto:'Nombre de la escuela tejido en la red.' },
  { foto:'trabajos/red-perimetral-negra-cancha-multiusos-basquetbol.jpg', alt:'Red perimetral negra con postes en una cancha multiusos de básquetbol', etiqueta:'Redes perimetrales', titulo:'Cancha multiusos', texto:'Red perimetral negra para cerrar una cancha multiusos.' },
  { foto:'trabajos/porteria-futbol-forrada-azul-pasto-sintetico-jardin.jpg', alt:'Portería de fútbol forrada en azul con red blanca en cancha de pasto sintético de jardín', etiqueta:'Porterías', titulo:'Portería para jardín', texto:'Portería forrada con red hexagonal en pasto sintético.' },
  { foto:'trabajos/red-voleibol-playa-borde-rojo-instalacion-mar.jpg', alt:'Instalación de una red de voleibol de playa con borde rojo frente al mar', etiqueta:'Voleibol de playa', titulo:'Red de voleibol de playa', texto:'Red de voleibol con borde rojo frente al mar.' },
  { foto:'trabajos/red-perimetral-alta-complejo-canchas-futbol.jpg', alt:'Red perimetral alta con postes y reflectores en un complejo de canchas de fútbol', etiqueta:'Redes de altura', titulo:'Complejo de canchas', texto:'Red perimetral alta alrededor de canchas de fútbol.' },
  { foto:'trabajos/red-basquetbol-tricolor-escuela-tablero.jpg', alt:'Red de básquetbol tricolor en el tablero del patio de una escuela', etiqueta:'Redes de básquetbol', titulo:'Escuela primaria', texto:'Red de básquetbol trenzada tricolor.' },
];

// ---------------- CLIENTES SATISFECHOS ----------------
// Comentarios REALES copiados tal cual de Facebook (Recomendaciones) y Google Maps.
// Capturas que mandó Reinier el 8 oct 2026. Nunca inventar ni editar el sentido de un comentario.
// Nombre + inicial del apellido. Si queda vacío, la sección no aparece en el sitio publicado.
// inicio:true = aparece en la página de Inicio; todos aparecen en Clientes.
// Clientes y proyectos (Reinier, 2026-10-10). "tipo" es la etiqueta que se ve en la tarjeta;
// si no hay datos del cliente se pone como proyecto. Las fotos viven en assets/img/trabajos/.
const CLIENTES_RC = [
  { slug:'hotel-chable', cat:'perimetrales', destacado:true, nombre:'Hotel Chablé', lugar:'Yucatán', tipo:'Hotel · Proyecto completo',
    texto:'Llevamos el proyecto de principio a fin: cimentación y colocación de postes con grúa, y la fabricación e instalación de una red de contención de gran altura para el campo de golf, en nylon alquitranado negro.',
    productos:[['Redes perimetrales','redes-perimetrales']],
    fotos:[['red-contencion-golf-hotel-chable-poste-verde-vista-dron.jpg','Red de contención de golf con postes verdes en el Hotel Chablé, vista desde dron'],
           ['grua-colocacion-poste-red-contencion-golf-hotel-chable.jpg','Grúa colocando un poste para la red de contención de golf del Hotel Chablé'],
           ['red-contencion-golf-gran-altura-hotel-chable-desde-abajo.jpg','Red de contención de golf de gran altura vista desde abajo en el Hotel Chablé'],
           ['base-concreto-poste-red-contencion-golf-obra.jpg','Camión grúa colocando un poste de la red de contención de golf']] },
  { slug:'primaria-cedu-noel', cat:'redes-porteria basquetbol', destacado:true, nombre:'Primaria CEDU Noel', lugar:'Caucel, Mérida, Yucatán', tipo:'Escuela primaria',
    texto:'Renovamos su cancha con red para portería en tejido hexagonal blanco y redes de básquetbol tricolor para sus aros: verde, naranja y azul.',
    productos:[['Redes para porterías','redes-para-porterias'],['Redes de básquetbol','redes-de-basquetbol']],
    fotos:[['porteria-red-hexagonal-blanca-primaria-cedu-noel-caucel.jpg','Instalación de red hexagonal blanca en portería de fútbol de la Primaria CEDU Noel en Caucel, Mérida'],
           ['red-basquetbol-tricolor-primaria-cedu-noel-caucel.jpg','Red de básquetbol tricolor verde, naranja y azul en el aro de la Primaria CEDU Noel'],
           ['red-basquetbol-nylon-verde-naranja-azul-detalle.jpg','Detalle de red de básquetbol de nylon verde, naranja y azul fabricada por Redes Deportivas RC'],
           ['cancha-primaria-cedu-noel-aro-basquetbol-red-nueva.jpg','Cancha de la Primaria CEDU Noel con aro de básquetbol y red nueva']] },
  { slug:'universidad-modelo', cat:'redes-porteria', destacado:true, nombre:'Universidad Modelo', lugar:'Mérida, Yucatán', tipo:'Universidad',
    texto:'Sus porterías tenían malla ciclónica muy oxidada, que ya era peligrosa para los jugadores. La reemplazamos por redes para portería en tejido hexagonal, más seguras y con mejor vista.',
    productos:[['Redes para porterías','redes-para-porterias']],
    fotos:[['porteria-red-hexagonal-blanca-universidad-modelo-merida.jpg','Portería con red hexagonal blanca nueva en la cancha de la Universidad Modelo en Mérida'],
           ['porteria-empotrada-red-hexagonal-universidad-modelo.jpg','Portería empotrada en el muro con red hexagonal en la Universidad Modelo'],
           ['red-hexagonal-porteria-detalle-cancha-azul-universidad-modelo.jpg','Detalle de la red hexagonal de portería sobre cancha de pasto sintético azul'],
           ['cancha-pasto-sintetico-azul-universidad-modelo-merida.jpg','Cancha de pasto sintético azul de la Universidad Modelo en Mérida']] },
  { slug:'privada-navita', cat:'redes-porteria', destacado:true, nombre:'Privada Navita', lugar:'Mérida, Yucatán', tipo:'Residencial',
    texto:'Para la cancha de fútbol del área común de la privada fabricamos las redes de sus porterías en tejido hexagonal blanco.',
    productos:[['Redes para porterías','redes-para-porterias']],
    fotos:[['porteria-red-hexagonal-cancha-privada-navita-merida.jpg','Portería con red hexagonal blanca en la cancha de fútbol de la Privada Navita en Mérida'],
           ['red-para-porteria-blanca-fraccionamiento-merida.jpg','Red para portería blanca en la cancha de un fraccionamiento residencial de Mérida'],
           ['cancha-futbol-pasto-natural-privada-residencial-merida.jpg','Cancha de fútbol de pasto natural con porterías y redes nuevas en una privada residencial de Mérida'],
           ['porteria-futbol-7-red-blanca-privada-navita.jpg','Portería con red blanca en la cancha de la Privada Navita']] },
  { slug:'hotel-country-valladolid', cat:'juegos', destacado:true, nombre:'Hotel Country Valladolid', lugar:'Valladolid, Yucatán', tipo:'Hotel · Juegos infantiles',
    texto:'Colocamos las redes de protección de su área de juegos infantiles: puentes colgantes, escaleras y barandales de la casa del árbol, para que los niños jueguen seguros.',
    productos:[['Redes de protección','redes-de-proteccion']],
    fotos:[['puente-con-red-de-proteccion-juegos-infantiles-hotel-country-valladolid.jpg','Puente colgante con red de protección en el área de juegos infantiles del Hotel Country de Valladolid, Yucatán'],
           ['red-proteccion-negra-barandal-juegos-infantiles-detalle.jpg','Detalle de red de protección negra en el barandal de un juego infantil'],
           ['instalacion-red-barandal-casa-del-arbol-hotel-valladolid.jpg','Instalación de red de protección en el barandal de la casa del árbol en un hotel de Valladolid'],
           ['puente-colgante-red-juegos-infantiles-hotel-valladolid.jpg','Puente colgante con red de protección en el área de juegos infantiles de un hotel en Valladolid']] },
  { slug:'domo-morelos', cat:'proteccion', nombre:'Domo Morelos', lugar:'Progreso, Yucatán', tipo:'Gobierno municipal',
    texto:'A solicitud del Ayuntamiento de Progreso, encabezado por el presidente municipal Erik Rihani González, instalamos una red antipalomas en el domo. Las palomas anidaban en la estructura y sus heces manchaban la cancha y a los usuarios.',
    productos:[['Redes de protección','redes-de-proteccion']],
    fotos:[['instalacion-red-antipalomas-domo-morelos-progreso.jpg','Instalación de red antipalomas en el Domo Morelos de Progreso, Yucatán'],
           ['instaladores-red-antipalomas-andamio-domo-morelos.jpg','Instaladores colocando la red antipalomas desde un andamio en el Domo Morelos'],
           ['red-antipalomas-sujecion-estructura-domo-morelos.jpg','Sujeción de la red antipalomas a la estructura del domo'],
           ['presidente-municipal-progreso-visita-domo-morelos-red-antipalomas.jpg','Visita del presidente municipal de Progreso al Domo Morelos con la red antipalomas instalada']] },
  { slug:'escuela-cirilo-montes-de-oca', cat:'perimetrales', destacado:true, nombre:'Escuela Primaria Cirilo Montes de Oca', lugar:'Tekax, Yucatán', tipo:'Escuela · Gobierno municipal',
    texto:'La cancha de la escuela ya tenía un proyecto avanzado y nos encargaron la red perimetral. El cliente fue el Ayuntamiento de Tekax, encabezado por el presidente municipal Hervé Manuel Vallejos Sansores.',
    productos:[['Redes perimetrales','redes-perimetrales']],
    fotos:[['instalacion-red-perimetral-escuela-cirilo-montes-de-oca-tekax.jpg','Instalación de red perimetral en la cancha de la escuela primaria Cirilo Montes de Oca en Tekax'],
           ['red-perimetral-andamio-cancha-escuela-tekax.jpg','Instalador colocando la red perimetral desde un andamio en una cancha escolar de Tekax'],
           ['red-perimetral-andamio-escuela-tekax-yucatan.jpg','Colocación de red perimetral sobre la barda de la cancha de la escuela Cirilo Montes de Oca en Tekax, Yucatán'],
           ['inauguracion-cancha-red-perimetral-escuela-tekax.jpg','Inauguración de la cancha con red perimetral de la escuela primaria Cirilo Montes de Oca en Tekax']] },
  { slug:'colegio-charbel', cat:'porterias basquetbol voleibol', nombre:'Colegio Charbel', lugar:'Mérida, Yucatán', tipo:'Colegio',
    texto:'Convertimos su patio en una cancha de usos múltiples: un par de porterías infantiles, redes para sus canastas de básquetbol y una red de voleibol con el nombre del colegio tejido en la malla.',
    productos:[['Porterías','porterias'],['Redes de voleibol y básquetbol','redes-deportivas']],
    fotos:[['cancha-usos-multiples-colegio-charbel-red-voleibol-naranja.jpg','Cancha de usos múltiples del Colegio Charbel con red de voleibol y postes naranjas'],
           ['red-voleibol-personalizada-nombre-colegio-charbel.jpg','Red de voleibol personalizada con el nombre Charbel tejido'],
           ['red-basquetbol-roja-azul-colegio-charbel.jpg','Red de básquetbol roja y azul en el aro del Colegio Charbel'],
           ['porteria-infantil-naranja-cancha-colegio-charbel.jpg','Portería infantil naranja en la cancha de usos múltiples del Colegio Charbel']] },
  { slug:'instituto-alianz', cat:'redes-porteria', nombre:'Instituto Alianz', lugar:'Mérida, Yucatán', tipo:'Colegio',
    texto:'Fabricamos 4 redes para porterías, de tejido hexagonal blanco, para sus dos canchas de fútbol rápido.',
    productos:[['Redes para porterías','redes-para-porterias']],
    fotos:[['redes-porterias-futbol-rapido-instituto-alianz.jpg','Redes hexagonales blancas en las porterías de fútbol rápido del Instituto Alianz'],
           ['red-hexagonal-porteria-futbol-rapido-tejido-detalle.jpg','Detalle del tejido hexagonal de una red para portería de fútbol rápido'],
           ['porteria-futbol-rapido-red-blanca-cancha-pasto-sintetico.jpg','Portería de fútbol rápido con red blanca en cancha de pasto sintético de colegio'],
           ['red-porteria-hexagonal-blanca-instalacion-colegio.jpg','Red hexagonal blanca para portería instalada en la cancha de un colegio']] },
  { slug:'futbol-de-playa-chicxulub', cat:'porterias redes-porteria', nombre:'Cancha de fútbol de playa', lugar:'Chicxulub, Yucatán', tipo:'Proyecto',
    texto:'Porterías con red hexagonal blanca para una cancha de fútbol en la arena, a la orilla del mar.',
    productos:[['Porterías','porterias'],['Redes para porterías','redes-para-porterias']],
    fotos:[['colocacion-red-hexagonal-porteria-futbol-playa-chicxulub.jpg','Colocación de red hexagonal blanca en portería de fútbol de playa en Chicxulub, Yucatán'],
           ['tejido-hexagonal-blanco-red-porteria-futbol-playa.jpg','Detalle del tejido hexagonal blanco de una red para portería de fútbol de playa'],
           ['instalacion-porteria-futbol-playa-chicxulub.jpg','Instalación de red en portería de fútbol de playa en Chicxulub'],
           ['porteria-red-hexagonal-blanca-arena-chicxulub-puerto.jpg','Portería con red hexagonal blanca sobre la arena en Chicxulub Puerto']] },
  { slug:'parque-san-francisco-tixpehual', cat:'perimetrales', nombre:'Parque San Francisco', lugar:'Tixpehual, Yucatán', tipo:'Parque público',
    texto:'Instalamos la red perimetral sobre la barda de la cancha del parque para que los balones no salgan hacia la calle.',
    productos:[['Redes perimetrales','redes-perimetrales']],
    fotos:[['red-perimetral-parque-san-francisco-tixpehual-yucatan.jpg','Red perimetral en la cancha del Parque San Francisco de Tixpehual, Yucatán'],
           ['instalacion-red-perimetral-escalera-parque-tixpehual.jpg','Instalador colocando red perimetral desde una escalera en el parque de Tixpehual'],
           ['red-perimetral-cancha-parque-publico-tixpehual.jpg','Red perimetral sobre la cancha de un parque público en Tixpehual'],
           ['red-perimetral-sobre-barda-cancha-parque.jpg','Red perimetral sobre la barda de una cancha de parque']] },
  { slug:'redes-juegos-infantiles', cat:'juegos', nombre:'Redes para juegos infantiles', lugar:'Salones y parques de juegos', tipo:'Juegos infantiles',
    texto:'Fabricamos redes de protección a la medida para áreas de juegos, brincolines y juegos mecánicos, en el color que combine con el espacio.',
    productos:[['Redes de protección','redes-de-proteccion']],
    fotos:[['red-proteccion-area-juegos-infantiles-interior.jpg','Red de protección en un área de juegos infantiles interior con pasto sintético'],
           ['red-blanca-proteccion-juegos-infantiles-pasto-sintetico.jpg','Red blanca de protección en un área de juegos infantiles'],
           ['red-negra-proteccion-juego-infantil-exterior.jpg','Red negra de protección en un juego infantil al aire libre'],
           ['red-tipo-telarana-juego-infantil-feria.jpg','Red de protección tipo telaraña en un juego infantil de feria']] },
  { slug:'jaula-de-bateo-beisbol', cat:'beisbol perimetrales', nombre:'Jaula de bateo y red de béisbol', lugar:'Proyecto para cliente particular', tipo:'Béisbol',
    texto:'Red para jaula de bateo y red perimetral para un campo de práctica de béisbol, instalada entre los árboles del terreno.',
    productos:[['Jaulas de bateo','jaulas-de-bateo'],['Redes perimetrales','redes-perimetrales']],
    fotos:[['jaula-bateo-red-beisbol-parque-arbolado.jpg','Jaula de bateo con red para béisbol en un terreno arbolado'],
           ['red-jaula-de-bateo-instalacion-beisbol.jpg','Instalación de red para jaula de bateo de béisbol'],
           ['red-perimetral-beisbol-entre-arboles.jpg','Red perimetral para béisbol instalada entre árboles'],
           ['jaula-de-bateo-red-negra-pasto-sintetico.jpg','Jaula de bateo con red negra sobre pasto sintético']] },
  { slug:'red-en-grutas', cat:'especiales proteccion', nombre:'Red de protección en grutas', lugar:'Cerca de Motul, Yucatán', tipo:'Proyecto especial',
    texto:'Un trabajo fuera de lo común: instalamos red dentro de unas grutas, adaptándola a la forma irregular de la roca.',
    productos:[['Redes de protección','redes-de-proteccion']],
    fotos:[['red-proteccion-grutas-caida-de-rocas.jpg','Red de protección instalada en la pared de roca de unas grutas cerca de Motul, Yucatán'],
           ['red-perimetral-gruta-proyecto-especial.jpg','Red instalada dentro de una gruta, proyecto especial de Redes Deportivas RC'],
           ['instalacion-red-dentro-de-gruta.jpg','Instalación de red en el interior de una gruta'],
           ['tejido-red-proteccion-sobre-roca-gruta-motul.jpg','Detalle del tejido de la red de protección sobre la roca de una gruta cerca de Motul, Yucatán']] },
  { slug:'mesa-de-futbol', cat:'especiales redes-porteria', nombre:'Mini cancha tipo mesa', lugar:'Proyecto especial', tipo:'Proyecto especial',
    texto:'Red hexagonal a la medida para una mini cancha de fútbol tipo mesa con estructura metálica.',
    productos:[['Redes para porterías','redes-para-porterias']],
    fotos:[['mesa-futbol-con-red-hexagonal-proyecto-especial.jpg','Mini cancha de fútbol tipo mesa con red hexagonal'],
           ['mesita-futbol-red-blanca-estructura-negra.jpg','Mesa de fútbol con red blanca y estructura metálica negra'],
           ['mini-cancha-futbol-mesa-red-hexagonal.jpg','Mini cancha de fútbol tipo mesa con red hexagonal blanca'],
           ['mesa-futbol-red-hexagonal-blanca-vista-lateral.jpg','Vista lateral de mini cancha tipo mesa con red hexagonal blanca']] },
  { slug:'redes-en-azoteas', cat:'perimetrales', nombre:'Canchas en azoteas y balcones', lugar:'Casas particulares', tipo:'Residencial',
    texto:'Convertimos azoteas y balcones en espacios para jugar: red perimetral negra para que los balones no se vayan a la calle ni a las casas vecinas.',
    productos:[['Redes perimetrales','redes-perimetrales']],
    fotos:[['red-perimetral-azotea-cancha-futbol-casa.jpg','Red perimetral en la azotea de una casa convertida en cancha de fútbol'],
           ['red-perimetral-negra-azotea-vista-ciudad.jpg','Red perimetral negra en una azotea con vista a la ciudad'],
           ['red-perimetral-techo-azotea-postes.jpg','Red perimetral con postes en el techo de una casa'],
           ['red-perimetral-negra-cancha-azotea-montanas.jpg','Red perimetral negra alrededor de una cancha en azotea con vista a las montañas']] },
  { slug:'canchas-residenciales', cat:'perimetrales voleibol', nombre:'Canchas residenciales y privadas', lugar:'Residencias Hersos y clientes particulares', tipo:'Residencial',
    texto:'Redes perimetrales para canchas de fraccionamientos, terrenos y canchas techadas, y red de voleibol en tejido hexagonal.',
    productos:[['Redes perimetrales','redes-perimetrales'],['Redes de voleibol','redes-deportivas']],
    fotos:[['red-perimetral-cancha-residencial-hersos.jpg','Red perimetral en la cancha de fútbol de Residencias Hersos'],
           ['red-perimetral-negra-cancha-fraccionamiento.jpg','Red perimetral negra en la cancha de un fraccionamiento'],
           ['red-perimetral-cancha-futbol-techada.jpg','Red perimetral en una cancha de fútbol techada'],
           ['red-perimetral-alta-cancha-futbol-rapido.jpg','Red perimetral alta en una cancha de fútbol rápido'],
           ['red-perimetral-cancha-futbol-basquetbol-terreno.jpg','Red perimetral en una cancha de fútbol y básquetbol'],
           ['red-perimetral-cancha-futbol-pasto-sintetico-porteria.jpg','Red perimetral en cancha de fútbol de pasto sintético con portería'],
           ['red-voleibol-hexagonal-cancha-techada.jpg','Red de voleibol en tejido hexagonal en una cancha techada']] },
];

const RESUMEN_OPINIONES = { facebookPct:100, facebookTotal:19 };
const TESTIMONIOS = [
  { nombre:'Carlos Lobo R.', fuente:'facebook', lugar:'Guadalajara', inicio:true, texto:'Recomiendo ampliamente a GRUPO RC. Me atendieron y ayudaron en todo momento con asesoría cuando fue requerida mientras instalaba una red. Estando yo en Guadalajara me hicieron llegar la red en tiempo y forma, además me ayudaron con asesoría vía telefónica para su instalación.' },
  { nombre:'César A.', fuente:'google', inicio:true, texto:'De las mejores inversiones que pude hacer. En mi casa no tengo patio, pero sí azotea, y tengo hijos que les gusta andar pegando al balón, voleibol y fútbol; pues en la azotea puse redes para que se cansen de jugar, sin miedo a que se vayan los balones o rompan un vidrio. La atención súper completa: pregunté mil cosas y tuvieron la enorme paciencia de resolver todas y cada una de mis dudas, desde cómo se amarran hasta dónde y cómo recoger en el aeropuerto. El envío fue rapidísimo: llegaron el jueves y el viernes en la noche ya tenía mis redes en toda la azotea. Por supuesto tenía miedito porque fue un gasto, pero siempre hubo ese toque de confianza que me hizo decidir por ellos. Muchas gracias RC redes.' },
  { nombre:'Rommel S.', fuente:'google', inicio:true, texto:'Súper recomendable, personas amables y comprometidas con su trabajo. Me asesoraron y ayudaron a instalar una red que les compré, son rápidos en la entrega y manejan buena calidad de sus materiales. Les he comprado redes perimetrales y porterías.' },
  { nombre:'Arturo V.', fuente:'facebook', lugar:'Linares, N.L.', inicio:true, texto:'Muy buen producto, atención al cliente rápida y buena, envío rápido, recomendados.' },
  { nombre:'Rogelio Axel S.', fuente:'facebook', inicio:true, texto:'Buena atención y rapidez en la compra. El producto era más que lo que esperaba, muy detallado y profesional. Recomendado al 100.' },
  { nombre:'Raúl Medina C.', fuente:'facebook', inicio:true, texto:'Muy buena atención y la portería y la red de muy buena calidad, mi hijo está super feliz, lo recomiendo ampliamente.' },
  { nombre:'Rosa R.', fuente:'google', texto:'Balonera diseñada al tamaño y color de tu preferencia. Gracias Redes Deportivas RC por esta creación totalmente handmade, me encantó su practicidad. ¡Pide la tuya!' },
  { nombre:'Roger V.', fuente:'google', inicio:true, texto:'¡Los recomiendo mucho! Excelente compra, el personal fue muy amable y me asesoró en todo momento, ayudándome a elegir justo lo que necesitaba.' },
  { nombre:'Emmanuel C.', fuente:'facebook', texto:'Muy buen material en las redes y las porterías muy resistente y muy práctico y las baloneras muy buenas.' },
  { nombre:'Alexis V.', fuente:'facebook', texto:'¡Redes de excelente calidad! Quedé encantado con el material, calidad y precio. Muchas gracias.' },
  { nombre:'Academia de Béisbol JV', fuente:'facebook', texto:'Recomendable ampliamente. Una atención muy buena. Seguimiento. Entrega en un tiempo muy aceptable.' },
  { nombre:'José E. G.', fuente:'facebook', texto:'Excelente calidad en las redes y excelente atención. 100% recomendable.' },
  { nombre:'Max H.', fuente:'facebook', texto:'Muy rápidos en enviar y a buen precio.' },
  { nombre:'Pina V.', fuente:'facebook', texto:'El más feliz con su balonera. Son de muy buena calidad y la entrega rapidísima.' },
  { nombre:'Juan E.', fuente:'facebook', texto:'Baloneras de muy buena calidad, resistentes y muy útiles, 100% recomendado.' },
  { nombre:'Eduardo P.', fuente:'facebook', texto:'Los recomiendo, buena y pronta atención, ¡la mejor opción!' },
  { nombre:'Rosario S.', fuente:'facebook', lugar:'Mexicali', texto:'Muchas gracias Redes Deportivas RC. Súper recomendados, de muy buena calidad y nos llegó sin contratiempos.' },
];

// ---------------- Página "Nuestro respaldo" (respaldo.html, liga para mandar por WhatsApp) ----------------
// Lo que cambia se edita SOLO aquí. Si un dato fiscal está vacío, su renglón no se muestra.
const RESPALDO = {
  fiscal:{
    titular:'Reinier Alejandro Coral López',   // como aparece en la Constancia de Situación Fiscal
    rfc:'COLR9006214F4',
    regimen:'Persona física con actividades empresariales',
    alta:'2012',                               // inicio de operaciones ante el SAT (CSF, fabricación de redes)
    opinionFecha:'21 de septiembre de 2026',   // última opinión de cumplimiento POSITIVA (actualizar al sacar una nueva)
    opinionFolio:'26NK9931146',
  },
  // Fotos que giran en el banner (ruta desde assets/img/). recuerdo:true = efecto de foto antigua.
  banner:[
    { foto:'trabajos/tejido-artesanal-red-porteria-taller-yucatan.jpg', t:'Tejiendo redes a mano desde 1998', recuerdo:true, pos:'60% 40%' },
    { foto:'trabajos/instalacion-red-en-altura-estructura-metalica.jpg', t:'Instalaciones en altura' },
    { foto:'eventos/siuu-masivo-2025-merida-00.jpg', t:'Siuu Masivo Yucatán · más de 500 aficionados' },
    { foto:'eventos/partido-leyendas-dzidzantun-2026-portada.jpg', t:'Patrocinadores del Partido de Leyendas', pos:'50% 40%' },
    { foto:'trabajos/instalacion-red-contencion-golf-hotel-chable-vista-dron.jpg', t:'Red de contención en el Hotel Chablé', pos:'50% 60%' },
  ],
  // Momentos que se muestran en "Dónde nos has visto" (foto en assets/img/eventos/, sin extensión).
  presencia:[
    { foto:'partido-leyendas-dzidzantun-2026-portada', t:'Patrocinadores del Partido de Leyendas', d:'Leyendas del América en Dzidzantún · nov 2026', url:'eventos/partido-leyendas-dzidzantun-2026.html' },
    { foto:'siuu-masivo-2025-merida-00', t:'Organizamos el Siuu Masivo Yucatán', d:'Homenaje a Cristiano Ronaldo en Mérida: más de 500 aficionados y cerca de 100 notas de prensa (2025)', url:'eventos/siuu-masivo-2025.html' },
    { foto:'henry-martin-grupo-rc-03', t:'Redes en la Unidad Deportiva Henry Martín', d:'Porterías con red instalada en Mérida', url:'eventos/famosos.html#henry-martin' },
    { foto:'chiquimarco-rodriguez-grupo-rc-01', t:'Con figuras del fútbol', d:'Henry Martín, Hugo Sánchez, Chiquimarco y más', url:'eventos/famosos.html' },
  ],
  // Clientes que se nombran en la franja (deben existir en Clientes y proyectos).
  clientes:['Hotel Chablé','Universidad Modelo','Domo Morelos','Colegio Charbel','Hotel Country Valladolid','Privada Navita'],
};

// ---------------- Posicionamiento de marca (Misión / Visión / Valores / Quiénes somos) ----------------
const MARCA_RC = {
  mision:'Crear soluciones que protejan, conecten y hagan posible el deporte.',
  misionTexto:'Acompañamos a nuestros clientes desde la planeación hasta la colocación de sus redes, brindándoles asesoría profesional para elegir la solución adecuada para su espacio, su necesidad y su presupuesto. No buscamos simplemente entregar una red. Buscamos que nuestros clientes sepan qué están comprando, por qué lo necesitan y cómo aprovecharlo al máximo.',
  vision:'Que ninguna cancha en México tenga que detener un partido por falta de protección o por una red que no cumple su función.',
  visionTexto:'Queremos contribuir a que los espacios deportivos de todo el país cuenten con redes de calidad, funcionales y con una apariencia profesional, convirtiéndonos en una de las empresas más recomendadas y en un referente nacional en soluciones de protección deportiva. Y llevar el conocimiento que hemos construido durante décadas a cada vez más clientes, instaladores y proyectos en México.',
  valores:[
    { nombre:'Asesoría', texto:'No todos nuestros clientes son expertos en redes. Nosotros sí. Escuchamos, preguntamos y recomendamos la solución que realmente necesitan, desde el tipo de red y material hasta la altura, fijación e instalación.' },
    { nombre:'Confianza', texto:'Queremos que nuestros clientes tengan la tranquilidad de saber con quién están haciendo negocios. Construimos confianza siendo transparentes, mostrando quiénes somos y respaldando nuestro trabajo con experiencia, presencia y certeza legal.' },
    { nombre:'Compromiso', texto:'Nuestro trabajo no termina cuando entregamos una red. Acompañamos al cliente durante el proyecto y buscamos que la solución funcione correctamente mucho después de la compra.' },
    { nombre:'Experiencia', texto:'Nuestro fundador lleva más de 25 años comercializando redes y más de 20 participando en su instalación. Eso le ha enseñado algo que ningún catálogo puede explicar: cada proyecto tiene sus propias necesidades.' },
    { nombre:'Calidad', texto:'Elegimos materiales y soluciones pensando en el uso real que tendrán. Porque una red no solamente debe verse bien el día que se instala; debe cumplir su función con el paso del tiempo.' },
    { nombre:'Adaptabilidad', texto:'No creemos en soluciones iguales para todos. Buscamos alternativas de acuerdo con las necesidades, características y posibilidades de cada proyecto.' },
    { nombre:'Transparencia', texto:'Creemos que invertir en un proyecto requiere confianza. Por eso procuramos que nuestros clientes conozcan nuestra empresa, nuestra experiencia y las condiciones de su compra antes de tomar una decisión.' },
  ],
  quienesSomos:'Somos Grupo RC, una empresa mexicana fundada en 2024 por Reinier Coral y especializada en redes deportivas y soluciones de protección para espacios deportivos. La empresa es nueva, pero la experiencia no: Reinier trabaja en el tejido de redes desde 1998 y desde 2005 las instala, a ras de cancha y en alturas. Hoy suma más de 25 años vendiendo redes y más de 20 instalándolas, y en ese tiempo aprendió que colocar una red correctamente es mucho más que elegir una medida. Por eso acompañamos a nuestros clientes antes, durante y después de cada proyecto. Les ayudamos a determinar qué solución necesitan de acuerdo con el deporte que practican, las características de su espacio, el nivel de protección que buscan y el presupuesto disponible. También compartimos nuestra experiencia en instalación: desde la elección de los materiales y sistemas de fijación hasta las recomendaciones necesarias para lograr una instalación funcional y duradera. Nuestra experiencia no se queda en nuestra propia operación. Capacitamos instaladores en diferentes partes de México y continuamos realizando instalaciones directamente en Yucatán. Creemos que una buena compra comienza con una buena decisión. Y una buena decisión se toma cuando tienes la información, las alternativas y la confianza necesarias para elegir correctamente. Hoy nuestro objetivo es llevar esa experiencia a cada vez más espacios deportivos de México.',
  filosofia:[
    'Creemos que el deporte debe poder disfrutarse sin interrupciones.',
    'Que un balón no debería detener un partido.',
    'Que una cancha debe verse tan profesional como el deporte que se practica en ella.',
    'Y que elegir una red no debería convertirse en una decisión complicada.',
    'Por eso compartimos nuestra experiencia, escuchamos las necesidades de cada proyecto y buscamos soluciones que realmente tengan sentido para cada cliente.',
    'No se trata solamente de colocar una red. Se trata de proteger el espacio, cuidar la inversión y ayudar a que cada partido pueda seguir jugando.',
    'Porque cuando la red cumple su función, el deporte no se detiene.',
  ],
};

/* ==========================================================================
   NOTA DE MIGRACIÓN A CMS/BACKEND (léase antes de conectar una API real):
   - Cada arreglo de arriba = una tabla/colección (products, projects,
     clients, blog_posts, resources, videos, banners).
   - Cada objeto = una fila/documento con exactamente estos campos.
   - Los renderers en common.js (renderProductCard, renderProjectCard, etc.)
     ya reciben estos objetos como parámetro — el día que esto venga de una
     API en vez de este archivo, solo se reemplaza CÓMO se obtienen los
     arreglos (fetch en vez de const), el resto del sitio no cambia.
   ========================================================================== */

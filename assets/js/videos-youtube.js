/* Videos de YouTube del canal Grupo RC, incrustados en las páginas del sitio.
 *
 * CÓMO SE USA
 * 1. Cuando Reinier sube (o programa) un video, se pega su id en `id` (lo que va después de
 *    youtu.be/ o de watch?v=) y la fecha/hora de estreno en `desde`.
 * 2. Nada más. El video aparece solo en todas las páginas que lo piden, a partir de `desde`
 *    (antes de esa hora un video programado sale "no disponible" en YouTube, por eso se espera).
 *    Sin id = no se muestra nada; la sección entera se oculta si no hay ningún video listo.
 *
 * En una página: <div data-videos-yt="clave1,clave2" data-estilo="ficha|franja" data-titulo="..."></div>
 * y cargar este archivo. Funciona sin data.js (las fichas de producto no lo cargan).
 *
 * Reglas de contenido: pruebas de resistencia solo se mencionan (sin números ni laboratorio);
 * no nombrar familia.
 */
const VIDEOS_YT = {
  'porterias-4-tamanos': {
    id: 'jQ_-Cp1-AHY', desde: '2026-12-11T18:00:00-06:00', duracion: 'PT6M53S',
    titulo: 'Porterías para niños y jóvenes: 4 tamaños y cómo instalar cada una',
    texto: 'Mini, infantil, juvenil y microbio: así te llegan y cómo se instala cada una.',
  },
  'porteria-infantil': {
    id: 'pxmEtTSFjic', desde: '2026-12-07T18:00:00-06:00', duracion: 'PT2M30S',
    titulo: 'Cómo armar una portería infantil y ponerle la red',
    texto: 'Portería infantil 1.50 × 1.00 m, paso a paso.',
  },
  'porteria-juvenil': {
    id: 'UJyEiXQYGiw', desde: '2026-12-08T18:00:00-06:00', duracion: 'PT2M11S',
    titulo: 'Cómo armar una portería juvenil y ponerle la red',
    texto: 'Portería juvenil 2.00 × 1.50 m, paso a paso.',
  },
  'porteria-microbio': {
    id: '3v1Bwb2MNVE', desde: '2026-12-14T18:00:00-06:00', duracion: 'PT1M54S', // fecha por confirmar con Reinier
    titulo: 'Cómo armar una portería microbio y ponerle la red',
    texto: 'Portería microbio 3.20 × 1.80 m, paso a paso.',
  },
  'porteria-mini': {
    id: '-KtWVRrd2Rw', desde: '2026-12-14T18:00:00-06:00', duracion: 'PT1M56S', // fecha por confirmar con Reinier
    // La versión del 3-dic (mb1RIFruIsw) queda No listada: no usarla.
    titulo: 'Cómo poner la red a una portería mini',
    texto: 'Portería mini 0.75 × 0.50 m, paso a paso.',
  },
  'cancion-oficial': {
    id: 'kRNfX8MkBnw', desde: '2026-11-19T20:00:00-06:00', duracion: '',
    titulo: 'Grupo RC – Que siga el juego (video oficial)',
    texto: 'Nuestra canción oficial.',
  },
  'cordon-60-filamentos': {
    id: 'GROKIrPrefk', desde: '2026-12-13T18:00:00-06:00', duracion: 'PT1M16S',
    titulo: 'Así se hace el cordón de nuestras redes de portería',
    texto: 'Hilo 100% poliéster, trenzado de 60 filamentos.',
  },
  'pruebas-red-perimetral': {
    id: 'kW9FJn8NpJg', desde: '2026-12-12T18:00:00-06:00', duracion: 'PT1M52S',
    titulo: 'Ponemos a prueba nuestra red perimetral: fuego e impacto',
    texto: 'Nailon calibre 18 alquitranado, puesto a prueba.',
  },
  'instalar-red-perimetral': {
    id: '5vskumwwvzk', desde: '2026-12-15T18:00:00-06:00', duracion: '',
    titulo: 'Cómo instalar una red perimetral',
    texto: 'Paso a paso, y los errores más comunes al instalarla.',
  },
};

(function () {
  const publicado = v => v && /^[\w-]{11}$/.test(v.id) && (!v.desde || Date.now() >= Date.parse(v.desde));
  // Si el video nuevo aún no se estrena, se usa su `respaldo` (versión anterior ya publicada).
  for (const k in VIDEOS_YT) {
    const v = VIDEOS_YT[k];
    if (!publicado(v) && v.respaldo && publicado(v.respaldo)) Object.assign(v, v.respaldo);
  }
  const listo = publicado;

  const css = `
.vyt-franja{padding:56px 0;}
.vyt-grid{display:grid;gap:22px;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));margin-top:22px;}
.vyt-uno .vyt-grid{grid-template-columns:minmax(0,760px);}
.vyt-item h3{font-size:1.05rem;margin:10px 0 2px;line-height:1.25;font-family:inherit;font-weight:700;}
.vyt-item p{font-size:.88rem;color:#6b7680;margin:0;}
.vyt-play{position:relative;display:block;width:100%;aspect-ratio:16/9;border:0;padding:0;border-radius:14px;overflow:hidden;background:#000 center/cover no-repeat;cursor:pointer;}
.vyt-play::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(0,0,0,.35));}
.vyt-play span{position:absolute;z-index:1;top:50%;left:50%;width:68px;height:68px;margin:-34px 0 0 -34px;border-radius:50%;background:#2bbdf3;box-shadow:0 6px 18px rgba(0,0,0,.35);}
.vyt-play span::before{content:"";position:absolute;top:50%;left:54%;transform:translate(-50%,-50%);border-style:solid;border-width:13px 0 13px 21px;border-color:transparent transparent transparent #fff;}
.vyt-play:hover span,.vyt-play:focus-visible span{transform:scale(1.08);}
.vyt-marco{width:100%;aspect-ratio:16/9;border:0;border-radius:14px;display:block;background:#000;}
.fp-bloque .vyt-grid{grid-template-columns:1fr;gap:18px;margin-top:6px;}
`;
  const estilo = document.createElement('style');
  estilo.textContent = css;
  document.head.appendChild(estilo);

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function tarjeta(v) {
    return `<div class="vyt-item">
      <button type="button" class="vyt-play" data-yt="${v.id}" aria-label="Ver video: ${esc(v.titulo)}"
        style="background-image:url('https://i.ytimg.com/vi/${v.id}/hqdefault.jpg')"><span></span></button>
      <h3>${esc(v.titulo)}</h3><p>${esc(v.texto)}</p>
    </div>`;
  }

  // Datos estructurados VideoObject: ayudan a que Google muestre el video en resultados.
  const yaMarcados = new Set();
  function marcar(v) {
    if (yaMarcados.has(v.id)) return;
    yaMarcados.add(v.id);
    const d = {
      '@context': 'https://schema.org', '@type': 'VideoObject',
      name: v.titulo, description: v.texto,
      thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
      embedUrl: `https://www.youtube.com/embed/${v.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
      uploadDate: v.desde || undefined, duration: v.duracion || undefined,
      publisher: { '@type': 'Organization', name: 'Redes Deportivas RC' },
    };
    if (!d.uploadDate) return; // Google pide fecha; sin ella no se marca.
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(d);
    document.head.appendChild(s);
  }

  function pintar(cont) {
    const claves = (cont.dataset.videosYt || '').split(',').map(s => s.trim()).filter(Boolean);
    const vids = claves.map(k => VIDEOS_YT[k]).filter(listo);
    if (!vids.length) { cont.hidden = true; return; }
    // data-quita: lo que este bloque sustituye cuando ya hay video (p. ej. el video genérico de la ficha)
    if (cont.dataset.quita) document.querySelectorAll(cont.dataset.quita).forEach(el => el.remove());
    vids.forEach(marcar);
    const titulo = esc(cont.dataset.titulo || (vids.length > 1 ? 'Videos' : 'Video'));
    const ojo = cont.dataset.ojo ? `<span class="ojo">${esc(cont.dataset.ojo)}</span>` : '';
    const grid = `<div class="vyt-grid">${vids.map(tarjeta).join('')}</div>`;
    if (cont.dataset.estilo === 'ficha') {
      cont.outerHTML = `<section class="fp-bloque"><h2>${titulo}</h2>${grid}</section>`;
    } else if (cont.dataset.estilo === 'suelto') {
      cont.innerHTML = `<h3 style="margin-top:28px;">${titulo}</h3>${grid}`;
    } else {
      const fondo = cont.dataset.fondo ? ` style="background:${esc(cont.dataset.fondo)};"` : '';
      cont.outerHTML = `<section class="franja pi-seccion vyt-franja${vids.length === 1 ? ' vyt-uno' : ''}"${fondo}${cont.id ? ` id="${cont.id}"` : ''}>
        <div class="envolvente">${ojo}<h2>${titulo}</h2>${grid}</div></section>`;
    }
  }

  // El reproductor real de YouTube solo se carga al dar clic (la página abre rápido y no
  // descarga nada de YouTube hasta que el cliente quiere ver el video).
  document.addEventListener('click', e => {
    const b = e.target.closest('.vyt-play');
    if (!b) return;
    const f = document.createElement('iframe');
    f.className = 'vyt-marco';
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
    f.title = b.getAttribute('aria-label') || 'Video';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    b.replaceWith(f);
  });

  window.pintarVideosYT = function (raiz) {
    (raiz || document).querySelectorAll('[data-videos-yt]').forEach(pintar);
  };
  window.hayVideosYT = claves => claves.some(k => listo(VIDEOS_YT[k]));
  window.VIDEOS_YT_LISTOS = () => Object.entries(VIDEOS_YT).filter(([, v]) => listo(v));

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => window.pintarVideosYT());
  else window.pintarVideosYT();
})();

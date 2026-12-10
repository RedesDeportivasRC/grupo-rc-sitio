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
 * `articulos`: slugs del blog que tratan el mismo tema. Con eso el video se mete solo dentro de
 *   esos artículos y cada video recomienda sus artículos (blog ↔ videoblog).
 *
 * Reglas de contenido: pruebas de resistencia solo se mencionan (sin números ni laboratorio);
 * no nombrar familia.
 */
const VIDEOS_YT = {
  'porterias-4-tamanos': {
    id: 'jQ_-Cp1-AHY', desde: '2026-12-11T18:00:00-06:00', duracion: 'PT6M53S',
    titulo: 'Porterías para niños y jóvenes: 4 tamaños y cómo instalar cada una',
    texto: 'Mini, infantil, juvenil y microbio: así te llegan y cómo se instala cada una.',
    cat: 'Porterías', articulos: ['mini-porterias-futbol','porterias-de-futbol-tipos-y-medidas','medidas-porterias-futbol'],
  },
  'porteria-infantil': {
    id: 'pxmEtTSFjic', desde: '2026-12-07T18:00:00-06:00', duracion: 'PT2M30S',
    titulo: 'Cómo armar una portería infantil y ponerle la red',
    texto: 'Portería infantil 1.50 × 1.00 m, paso a paso.',
    cat: 'Porterías', articulos: ['mini-porterias-futbol','porterias-de-futbol-tipos-y-medidas'],
  },
  'porteria-juvenil': {
    id: 'UJyEiXQYGiw', desde: '2026-12-08T18:00:00-06:00', duracion: 'PT2M11S',
    titulo: 'Cómo armar una portería juvenil y ponerle la red',
    texto: 'Portería juvenil 2.00 × 1.50 m, paso a paso.',
    cat: 'Porterías', articulos: ['mini-porterias-futbol','porterias-de-futbol-tipos-y-medidas'],
  },
  'porteria-microbio': {
    id: '3v1Bwb2MNVE', desde: '2026-12-14T18:00:00-06:00', duracion: 'PT1M54S', // fecha por confirmar con Reinier
    titulo: 'Cómo armar una portería microbio y ponerle la red',
    texto: 'Portería microbio 3.20 × 1.80 m, paso a paso.',
    cat: 'Porterías', articulos: ['mini-porterias-futbol','porterias-de-futbol-tipos-y-medidas'],
  },
  'porteria-mini': {
    id: '-KtWVRrd2Rw', desde: '2026-12-14T18:00:00-06:00', duracion: 'PT1M56S', // fecha por confirmar con Reinier
    // La versión del 3-dic (mb1RIFruIsw) queda No listada: no usarla.
    titulo: 'Cómo poner la red a una portería mini',
    texto: 'Portería mini 0.75 × 0.50 m, paso a paso.',
    cat: 'Porterías', articulos: ['mini-porterias-futbol','porterias-de-futbol-tipos-y-medidas'],
  },
  'cancion-oficial': {
    id: 'kRNfX8MkBnw', desde: '2026-11-19T20:00:00-06:00', duracion: '',
    titulo: 'Grupo RC – Que siga el juego (video oficial)',
    texto: 'Nuestra canción oficial.',
    cat: 'Grupo RC', articulos: [],
  },
  'cordon-60-filamentos': {
    id: 'GROKIrPrefk', desde: '2026-12-13T18:00:00-06:00', duracion: 'PT1M16S',
    titulo: 'Así se hace el cordón de nuestras redes de portería',
    texto: 'Hilo 100% poliéster, trenzado de 60 filamentos.',
    cat: 'Fabricación', articulos: ['material-redes-de-porteria','cuanto-dura-red-porteria','cuanto-cuesta-red-porteria-futbol'],
  },
  'pruebas-red-perimetral': {
    id: 'kW9FJn8NpJg', desde: '2026-12-12T18:00:00-06:00', duracion: 'PT1M52S',
    titulo: 'Ponemos a prueba nuestra red perimetral: fuego e impacto',
    texto: 'Nailon calibre 18 alquitranado, puesto a prueba.',
    cat: 'Redes perimetrales', articulos: ['como-elegir-red-perimetral','que-es-una-red-de-contencion','redes-1-2-3-4-pulgadas','red-perimetral-o-malla-ciclonica'],
  },
  'instalar-red-perimetral': {
    id: '5vskumwwvzk', desde: '2026-12-15T18:00:00-06:00', duracion: '',
    titulo: 'Cómo instalar una red perimetral',
    texto: 'Paso a paso, y los errores más comunes al instalarla.',
    cat: 'Redes perimetrales', articulos: ['como-instalar-red-perimetral','errores-instalacion-red-perimetral','preparar-instalacion-red-perimetral'],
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
.vyt-item .vyt-lee{display:inline-block;margin-top:8px;font-size:.86rem;font-weight:700;color:#0e8fc0;text-decoration:none;}
.vyt-item .vyt-lee:hover{text-decoration:underline;}
.vyt-item .vyt-cat{display:inline-block;font-size:.7rem;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#0e8fc0;margin-top:10px;}
.vyt-item .vyt-cat + h3{margin-top:2px;}
.vyt-articulo{margin:30px 0;padding:18px;border-radius:16px;background:#eef8fd;border:1px solid #cbeaf8;}
.vyt-articulo .ojo{margin-bottom:8px;}
.vyt-articulo .vyt-grid{grid-template-columns:1fr;margin-top:6px;}
.vyt-articulo h3{margin-top:10px;}
.vyt-dest{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:28px;align-items:center;}
.vyt-dest .vyt-item h3{display:none;}
.vyt-dest .vyt-item p{display:none;}
.vyt-dest .vyt-item .vyt-cat,.vyt-dest .vyt-item .vyt-lee{display:none;}
.vyt-dest-texto h2{font-size:clamp(1.5rem,2.6vw,2.2rem);line-height:1.15;margin:6px 0 10px;}
.vyt-dest-texto p{color:#4d5a63;margin:0 0 14px;}
.vyt-dest-texto ul{list-style:none;padding:0;margin:0;display:grid;gap:8px;}
.vyt-dest-texto li a{font-weight:700;color:#0e8fc0;text-decoration:none;}
.vyt-dest-texto li a:hover{text-decoration:underline;}
.vyt-chips{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 4px;}
.vyt-chips button{border:1px solid #cfd8de;background:#fff;border-radius:999px;padding:8px 16px;font:inherit;font-weight:700;font-size:.88rem;cursor:pointer;}
.vyt-chips button[aria-pressed="true"]{background:#2bbdf3;border-color:#2bbdf3;color:#04121a;}
@media (max-width:820px){.vyt-dest{grid-template-columns:1fr;gap:16px;}}
.fp-bloque .vyt-grid{grid-template-columns:1fr;gap:18px;margin-top:6px;}
`;
  const estilo = document.createElement('style');
  estilo.textContent = css;
  document.head.appendChild(estilo);

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const hayBlog = () => typeof BLOG_POSTS !== 'undefined' && Array.isArray(BLOG_POSTS);
  const base = () => (typeof rutaBase === 'function' ? rutaBase() : (location.pathname.split('/').length > 2 ? '../' : ''));
  // Artículos ya publicados que van con un video.
  const articulosDe = v => hayBlog() ? (v.articulos || []).map(s => BLOG_POSTS.find(b => b.slug === s)).filter(Boolean) : [];
  // Videos ya publicados que van con un artículo.
  const videosDe = slug => Object.values(VIDEOS_YT).filter(v => listo(v) && (v.articulos || []).includes(slug));
  // Los más recientes primero.
  const recientes = () => Object.values(VIDEOS_YT).filter(listo).sort((a, b) => Date.parse(b.desde || 0) - Date.parse(a.desde || 0));

  function tarjeta(v, opc = {}) {
    const art = opc.sinArticulo ? null : articulosDe(v)[0];
    return `<div class="vyt-item" data-cat="${esc(v.cat || '')}">
      <button type="button" class="vyt-play" data-yt="${v.id}" aria-label="Ver video: ${esc(v.titulo)}"
        style="background-image:url('https://i.ytimg.com/vi/${v.id}/hqdefault.jpg')"><span></span></button>
      ${opc.conCat && v.cat ? `<span class="vyt-cat">${esc(v.cat)}</span>` : ''}
      <h3>${esc(v.titulo)}</h3><p>${esc(v.texto)}</p>
      ${art ? `<a class="vyt-lee" href="${base()}${art.url}">📖 Lee: ${esc(art.titulo)}</a>` : ''}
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
    const pedido = (cont.dataset.videosYt || '').trim();
    const vids = /^ultimos:\d+$/.test(pedido)
      ? recientes().slice(0, +pedido.split(':')[1])
      : pedido.split(',').map(s => s.trim()).filter(Boolean).map(k => VIDEOS_YT[k]).filter(listo);
    if (!vids.length) { cont.hidden = true; return; }
    // data-quita: lo que este bloque sustituye cuando ya hay video (p. ej. el video genérico de la ficha)
    if (cont.dataset.quita) document.querySelectorAll(cont.dataset.quita).forEach(el => el.remove());
    vids.forEach(marcar);
    const titulo = esc(cont.dataset.titulo || (vids.length > 1 ? 'Videos' : 'Video'));
    const ojo = cont.dataset.ojo ? `<span class="ojo">${esc(cont.dataset.ojo)}</span>` : '';
    const grid = `<div class="vyt-grid">${vids.map(v => tarjeta(v, { conCat: !!cont.dataset.conCat })).join('')}</div>`;
    const boton = cont.dataset.boton ? `<p style="margin-top:22px;"><a class="btn btn-azul" href="${base()}videos.html">${esc(cont.dataset.boton)}</a></p>` : '';
    if (cont.dataset.estilo === 'ficha') {
      cont.outerHTML = `<section class="fp-bloque"><h2>${titulo}</h2>${grid}</section>`;
    } else if (cont.dataset.estilo === 'suelto') {
      cont.innerHTML = `<h3 style="margin-top:28px;">${titulo}</h3>${grid}`;
    } else {
      const fondo = cont.dataset.fondo ? ` style="background:${esc(cont.dataset.fondo)};"` : '';
      cont.outerHTML = `<section class="franja pi-seccion vyt-franja${vids.length === 1 ? ' vyt-uno' : ''}"${fondo}${cont.id ? ` id="${cont.id}"` : ''}>
        <div class="envolvente">${ojo}<h2>${titulo}</h2>${cont.dataset.sub ? `<p class="s2-sub">${esc(cont.dataset.sub)}</p>` : ''}${grid}${boton}</div></section>`;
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

  // Dentro de un artículo del blog: el video que trata el mismo tema va antes del primer subtítulo,
  // y los demás videos del tema al final, junto a "Sigue leyendo".
  function pintarEnArticulo() {
    const m = location.pathname.match(/\/blog\/([\w-]+)\.html$/);
    const cuerpo = document.querySelector('.articulo-cuerpo');
    if (!m || !cuerpo || cuerpo.dataset.vytListo) return;
    cuerpo.dataset.vytListo = '1';
    const vids = videosDe(m[1]);
    if (!vids.length) return;
    vids.forEach(marcar);
    const h2 = [...cuerpo.children].find(el => el.tagName === 'H2');
    const caja = document.createElement('aside');
    caja.className = 'vyt-articulo';
    caja.innerHTML = `<span class="ojo">Míralo en video</span>${tarjeta(vids[0], { sinArticulo: true })}`;
    if (h2) cuerpo.insertBefore(caja, h2); else (cuerpo.querySelector('.articulo-cta') || cuerpo.lastChild).before(caja);
    const resto = vids.slice(1);
    const rel = cuerpo.querySelector('.articulo-relacionados');
    if (resto.length && rel) rel.insertAdjacentHTML('beforebegin', `<section class="articulo-relacionados"><h2>Más videos del tema</h2>
      <div class="vyt-grid">${resto.map(v => tarjeta(v, { sinArticulo: true })).join('')}</div></section>`);
  }

  // Página de Videos como videoblog: el más reciente en grande, filtros por tema,
  // cada video con su artículo y, al final, lo último del blog.
  function pintarVideoblog(cont) {
    const vids = recientes();
    if (!vids.length) { cont.hidden = true; return; }
    vids.forEach(marcar);
    const [d, ...resto] = vids;
    const arts = articulosDe(d);
    const cats = [...new Set(vids.map(v => v.cat).filter(Boolean))];
    const blog = hayBlog() && typeof renderBlogCard === 'function' ? BLOG_POSTS.slice(0, 3).map(renderBlogCard).join('') : '';
    cont.outerHTML = `
    <section class="s2 s2-claro"><div class="envolvente">
      <div class="vyt-dest">
        ${tarjeta(d)}
        <div class="vyt-dest-texto">
          <span class="ojo">Lo más nuevo${d.cat ? ' · ' + esc(d.cat) : ''}</span>
          <h2>${esc(d.titulo)}</h2>
          <p>${esc(d.texto)}</p>
          ${arts.length ? `<b style="display:block;margin-bottom:8px;">Léelo también en el blog:</b><ul>${arts.slice(0, 3).map(a => `<li><a href="${base()}${a.url}">📖 ${esc(a.titulo)}</a></li>`).join('')}</ul>` : ''}
        </div>
      </div>
    </div></section>
    ${resto.length ? `<section class="s2"><div class="envolvente">
      <div class="s2-cabeza"><div><span class="ojo">Videoblog</span><h2>Todos los videos</h2>
        <p class="s2-sub">Tutoriales, pruebas y cómo hacemos nuestras redes. Cada video trae su artículo para leerlo con calma.</p></div></div>
      ${cats.length > 1 ? `<div class="vyt-chips" role="group" aria-label="Filtrar videos por tema"><button type="button" aria-pressed="true" data-cat="">Todos</button>${cats.map(c => `<button type="button" aria-pressed="false" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div>` : ''}
      <div class="vyt-grid" id="vyt-lista">${resto.map(v => tarjeta(v, { conCat: true })).join('')}</div>
    </div></section>` : ''}
    ${blog ? `<section class="s2 s2-claro"><div class="envolvente">
      <div class="s2-cabeza"><div><span class="ojo">Blog</span><h2>Guías para leer con calma</h2></div>
        <a href="${base()}blog.html" class="enlace-flecha">Ver todos los artículos <span aria-hidden="true">→</span></a></div>
      <div class="grid-cards g3">${blog}</div>
    </div></section>` : ''}`;
  }

  document.addEventListener('click', e => {
    const c = e.target.closest('.vyt-chips button');
    if (!c) return;
    c.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === c)));
    document.querySelectorAll('#vyt-lista .vyt-item').forEach(it => { it.hidden = !!c.dataset.cat && it.dataset.cat !== c.dataset.cat; });
  });

  window.pintarVideosYT = function (raiz) {
    (raiz || document).querySelectorAll('[data-videoblog]').forEach(pintarVideoblog);
    (raiz || document).querySelectorAll('[data-videos-yt]').forEach(pintar);
    pintarEnArticulo();
  };
  window.hayVideosYT = claves => claves.some(k => listo(VIDEOS_YT[k]));
  window.VIDEOS_YT_LISTOS = () => Object.entries(VIDEOS_YT).filter(([, v]) => listo(v));

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => window.pintarVideosYT());
  else window.pintarVideosYT();
})();

// Componente Modular de Noticias (Blue Tracker + Recent News) y Lector Interno de Artículos para Midnight S2
const DEFAULT_PINNED_NEWS_IDS = ['blizz-30111968', 'blizz-24302093'];

(function initDynamicNews() {
  const NEWS_HTML = `
  <!-- SECTION: BLUE TRACKER & RECENT NEWS (MOBILE-FIRST) -->
  <section id="news" class="py-12 sm:py-16 px-3 sm:px-6 bg-[#0a0d16] border-y border-wow-border">
    <div class="max-w-7xl mx-auto space-y-6 sm:space-y-8">
      
      <div class="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-2 sm:gap-4">
        <div>
          <div class="text-[10px] sm:text-xs font-mono text-purple-400 font-bold uppercase tracking-wider mb-1" data-i18n="newsBulletinBadge">Boletín Oficial</div>
          <h2 class="font-cinzel text-xl sm:text-2xl md:text-3xl font-bold text-white" data-i18n="newsSectionTitle">Noticias de Midnight: Temporada 2</h2>
        </div>
        <span class="text-[11px] sm:text-xs text-slate-400 font-mono" data-i18n="newsSectionSubtitle">Actualizado continuamente con cada parche de balance</span>
      </div>

      <!-- Pinned News Highlights Section (Mobile-First) -->
      <div id="pinned-news-container" class="space-y-4 hidden">
        <!-- Rendered dynamically -->
      </div>

      <!-- Blizzard Official News Carousel / Cards Section -->
      <div id="blizzard-news-container" class="space-y-4">
        <!-- Rendered dynamically -->
      </div>

      <!-- 2 Columns Grid: Blue Tracker + Recent News -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 bg-transparent border-none">
        
        <!-- Column 1: Blue Tracker -->
        <div class="bg-wow-card border border-sky-500/30 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-wow-border gap-2">
            <div class="flex items-center gap-2 sm:gap-2.5 min-w-0">
              <div class="w-8 h-8 rounded-lg bg-sky-950/80 border border-sky-500/50 flex items-center justify-center text-sky-400 text-sm font-bold shadow shrink-0">
                <i class="fa-solid fa-bullhorn"></i>
              </div>
              <div class="min-w-0">
                <h3 class="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5 sm:gap-2 truncate">
                  <span>Blue Tracker</span>
                  <span class="text-[10px] font-normal text-slate-400 hidden sm:inline">Oficial Blizzard</span>
                </h3>
              </div>
            </div>
            
            <!-- Filter Tabs: ALL, US, EU (Mobile Touch Targets) -->
            <div class="flex items-center gap-1 bg-black/50 p-1 rounded-lg border border-wow-border shrink-0 ml-auto">
              <button id="btn-blue-filter-all" onclick="setBlueRegionFilter('ALL')" class="blue-filter-btn px-3 py-1 rounded text-[11px] font-bold transition text-white bg-sky-900/80 border border-sky-500/60 shadow min-h-[30px]">ALL</button>
              <button id="btn-blue-filter-us" onclick="setBlueRegionFilter('US')" class="blue-filter-btn px-3 py-1 rounded text-[11px] font-bold transition text-slate-400 hover:text-white border border-transparent min-h-[30px]">US</button>
              <button id="btn-blue-filter-eu" onclick="setBlueRegionFilter('EU')" class="blue-filter-btn px-3 py-1 rounded text-[11px] font-bold transition text-slate-400 hover:text-white border border-transparent min-h-[30px]">EU</button>
            </div>
          </div>

          <!-- Feed Container -->
          <div id="blue-tracker-feed" class="bg-black/30 rounded-xl border border-wow-border divide-y divide-white/5 max-h-[460px] overflow-y-auto scrollbar-thin">
            <!-- Rendered dynamically -->
          </div>
        </div>

        <!-- Column 2: Recent News & Theorycrafting -->
        <div class="bg-wow-card border border-amber-500/30 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-wow-border gap-2">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 rounded-lg bg-amber-950/80 border border-amber-500/50 flex items-center justify-center text-amber-400 text-sm font-bold shadow shrink-0">
                <i class="fa-solid fa-newspaper"></i>
              </div>
              <div>
                <h3 class="text-sm font-bold text-white flex items-center gap-1.5 sm:gap-2">
                  Recent News <span class="text-[10px] font-normal text-slate-400 hidden min-[400px]:inline">& Guides S2</span>
                </h3>
              </div>
            </div>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950/70 border border-purple-500/40 text-purple-300 font-bold shrink-0">
              Editorial Hub
            </span>
          </div>

          <!-- Feed Container -->
          <div id="recent-news-feed" class="bg-black/30 rounded-xl border border-wow-border divide-y divide-white/5 max-h-[460px] overflow-y-auto scrollbar-thin">
            <!-- Rendered dynamically -->
          </div>
        </div>

      </div>

    </div>
  </section>

  <!-- MODAL: LECTOR INTERNO DE ARTÍCULOS Y BLUE POSTS (MOBILE-FIRST & STICKY HEADER) -->
  <style>
    #article-modal-body .entity-model-card-embed-wrapper,
    #article-modal-body noscript {
      display: none !important;
    }
  </style>
  <div id="article-reader-modal" class="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-6 hidden">
    <div class="bg-wow-panel border border-purple-500/40 rounded-2xl max-w-3xl w-full shadow-2xl max-h-[92vh] overflow-hidden relative flex flex-col">
      
      <!-- Sticky Top Bar (Permanece siempre fija arriba al hacer scroll) -->
      <div class="bg-[#10131d]/95 backdrop-blur border-b border-wow-border px-4 py-3 sm:px-6 sm:py-3.5 flex items-center justify-between gap-3 shrink-0 z-10">
        <div class="flex items-center gap-2 flex-wrap min-w-0">
          <span id="article-modal-tag" class="text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-purple-500/50 bg-purple-950 text-purple-300 shrink-0">
            Blue Post
          </span>
          <span id="article-modal-date" class="text-[11px] sm:text-xs text-slate-400 font-mono shrink-0">
            Reciente
          </span>
          <span class="text-slate-600 hidden min-[380px]:inline">&bull;</span>
          <span id="article-modal-author" class="text-[11px] sm:text-xs text-amber-400 font-semibold truncate hidden min-[320px]:inline">
            Por Blizzard Entertainment
          </span>
        </div>
        
        <!-- Acciones: Botón Compartir + Botón Cerrar (Sticky) -->
        <div class="flex items-center gap-2 shrink-0">
          <button id="btn-share-article" onclick="shareCurrentArticle()" title="Compartir Noticia" class="px-3 py-1.5 rounded-lg bg-purple-950/70 hover:bg-purple-900 border border-purple-500/40 text-purple-300 hover:text-white flex items-center gap-1.5 transition text-xs font-semibold min-h-[34px] active:scale-95 shadow">
            <i class="fa-solid fa-share-nodes text-xs"></i>
            <span id="btn-share-article-label" class="hidden min-[450px]:inline">Compartir</span>
          </button>
          <button onclick="closeArticleModal()" title="Cerrar (Esc)" class="w-8 h-8 rounded-lg bg-black/50 hover:bg-red-950/70 text-slate-300 hover:text-red-300 border border-white/10 hover:border-red-500/40 flex items-center justify-center transition min-h-[34px] min-w-[34px] shadow active:scale-95">
            <i class="fa-solid fa-xmark text-base"></i>
          </button>
        </div>
      </div>

      <!-- Contenido Scrollable -->
      <div class="overflow-y-auto scrollbar-thin p-4 sm:p-8 space-y-4 sm:space-y-5 flex-1">
        <!-- Título Principal -->
        <h2 id="article-modal-title" class="font-cinzel text-lg sm:text-2xl font-black text-white leading-snug break-words">
          Título de la Noticia
        </h2>

        <!-- Cuerpo del Artículo -->
        <div id="article-modal-body" class="space-y-3 sm:space-y-4 py-2 border-b border-wow-border text-xs sm:text-sm">
          <!-- Inyectado dinámicamente -->
        </div>

        <!-- Pie del Lector -->
        <div class="flex items-center justify-between pt-2 flex-wrap gap-2.5">
          <div class="flex items-center gap-2">
            <a id="article-modal-external-link" href="#" target="_blank" rel="noopener noreferrer" class="hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-950/70 hover:bg-sky-900 border border-sky-500/50 text-sky-300 hover:text-white text-xs font-semibold transition min-h-[36px]">
              <span id="article-modal-external-label">Ver en Foro Oficial</span> <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
            </a>
            <span class="text-[10px] sm:text-[11px] text-slate-500">
              WoW: Midnight S2 &bull; News Hub
            </span>
          </div>
          <button onclick="closeArticleModal()" class="w-full min-[400px]:w-auto px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition min-h-[38px] flex items-center justify-center">
            Cerrar
          </button>
        </div>
      </div>

    </div>
  </div>

  `;

  // Montar sección en el contenedor designado #app-news-container
  function mountNewsComponent() {
    const container = document.getElementById('app-news-container');
    if (!container) return; // Si esta URL/página no solicita noticias, no hace nada

    container.innerHTML = NEWS_HTML;

    // Actualizar i18n en los nuevos nodos si está disponible
    if (typeof updateLanguageUI === 'function') {
      try { updateLanguageUI(); } catch (e) {}
    }

    // Cargar siempre la configuración de noticias fijadas y resúmenes IA frescos del servidor (Zero-Cache)
    if (typeof fetch !== 'undefined') {
      fetch(`js/data/pinned_news.js?_t=${Date.now()}`, { cache: 'no-store' })
        .then(res => res.text())
        .then(code => {
          try {
            // Ejecutar dinámicamente el script fresco
            const fn = new Function(code);
            fn();
            if (typeof renderPinnedNews === 'function') renderPinnedNews();
            if (typeof renderBlizzardNews === 'function') renderBlizzardNews();
          } catch (e) {}
        })
        .catch(() => {});

      fetch(`js/data/news_ai_summaries.js?_t=${Date.now()}`, { cache: 'no-store' })
        .then(res => res.text())
        .then(code => {
          try {
            const fn = new Function(code);
            fn();
            if (typeof renderPinnedNews === 'function') renderPinnedNews();
            if (typeof renderBlizzardNews === 'function') renderBlizzardNews();
            if (typeof renderBlueTracker === 'function') renderBlueTracker();
            if (typeof renderRecentNews === 'function') renderRecentNews();
          } catch (e) {}
        })
        .catch(() => {});
    }

    // Renderizar contenidos de los feeds tras el primer frame para dar prioridad total al FCP y LCP del Hero
    const runInitialNewsRender = () => {
      renderPinnedNews();
      renderBlizzardNews();
      renderBlueTracker();
      renderRecentNews();

      // Generar/actualizar Schema.org JSON-LD (NewsArticle / ItemList) para SEO
      if (typeof injectNewsSeoSchema === 'function') {
        try { injectNewsSeoSchema(); } catch (e) {}
      }
    };

    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => setTimeout(runInitialNewsRender, 40));
    } else {
      runInitialNewsRender();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountNewsComponent);
  } else {
    mountNewsComponent();
  }
})();

// Optimiza miniaturas externas (Wowhead / Blizzard Akamai) a WebP en resolución Retina exacta con fallback seguro
function getOptimizedThumbUrl(url, w = 192, h = 112) {
  if (!url || typeof url !== 'string') return url;
  if (!url.startsWith('http://') && !url.startsWith('https://')) return url;
  if (url.includes('wsrv.nl')) return url;
  return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=${w}&h=${h}&fit=cover&output=webp&q=80`;
}

// Control de Filtros, Idioma y Datos del Lector
let activeBlueRegionFilter = 'ALL';
let currentOpenArticleId = null;
let currentOpenArticleSource = 'auto';
let previousScrollY = 0;

function getActiveLanguage() {
  if (typeof currentLang !== 'undefined' && (currentLang === 'en' || currentLang === 'es' || currentLang === 'mx')) {
    return currentLang === 'en' ? 'en' : 'es';
  }
  try {
    const saved = localStorage.getItem('wow_lang');
    if (saved === 'en') return 'en';
  } catch (e) {}
  return 'es';
}

function isErrorTitleText(str) {
  if (!str || typeof str !== 'string') return false;
  return /error\s*(500|404|403)|page not found|página no encontrada|\b(500|404)\s*-\s*wow/i.test(str.trim());
}

function resolveLocalized(field, lang) {
  if (!field) return '';
  if (typeof field === 'object' && !Array.isArray(field)) {
    const requested = field[lang];
    if (requested && !isErrorTitleText(requested)) return requested;
    const fallback = field['en'] || field['es'] || '';
    if (!isErrorTitleText(fallback)) return fallback;
    return requested || '';
  }
  return isErrorTitleText(String(field)) ? '' : String(field);
}

// Obtener resumen IA (TL;DR + SEO Meta Description) para un artículo e idioma si está disponible
function getArticleAiSummary(item, lang = 'es') {
  if (!item || !item.id || typeof window === 'undefined' || !window.WOW_NEWS_AI_SUMMARIES) return null;
  let entry = window.WOW_NEWS_AI_SUMMARIES[item.id];
  if (!entry && Array.isArray(item.aliasIds)) {
    for (const aid of item.aliasIds) {
      if (window.WOW_NEWS_AI_SUMMARIES[aid]) {
        entry = window.WOW_NEWS_AI_SUMMARIES[aid];
        break;
      }
    }
  }
  if (!entry) return null;
  const targetLang = lang === 'en' ? 'en' : 'es';
  return entry[targetLang] || entry['es'] || entry['en'] || null;
}

// Extraer extracto limpio (~150 caracteres) priorizando la meta-descripción editorial IA
function getArticleExcerpt(item, lang = 'es', maxLength = 160) {
  if (!item) return '';

  // 0. Priorizar seo_description de WOW_NEWS_AI_SUMMARIES si existe
  const aiSummary = getArticleAiSummary(item, lang);
  if (aiSummary && aiSummary.seo_description && aiSummary.seo_description.trim().length > 15) {
    const cleanAi = aiSummary.seo_description.trim();
    return cleanAi.length > maxLength ? cleanAi.slice(0, maxLength).trim() + '...' : cleanAi;
  }
  
  // 1. Probar campo summary localizado
  const rawSummary = resolveLocalized(item.summary, lang);
  if (rawSummary && rawSummary.trim() && rawSummary.trim() !== '...' && rawSummary.trim().length > 10) {
    let clean = rawSummary.replace(/^\[.*?\]\s*/, '').trim();
    if (clean.length > maxLength) {
      return clean.slice(0, maxLength).trim() + '...';
    }
    return clean;
  }

  // 2. Extraer del contenido HTML (contentHtml o content)
  const rawContent = resolveLocalized(item.contentHtml || item.content, lang) || resolveLocalized(item.content, lang) || '';
  if (rawContent) {
    // Buscar párrafos reales ignorando etiquetas vacías o de sólo imagen
    const plain = rawContent
      .replace(/<aside[\s\S]*?<\/aside>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, ' ')
      .trim();

    if (plain && plain.length > 15) {
      if (plain.length > maxLength) {
        return plain.slice(0, maxLength).trim() + '...';
      }
      return plain;
    }
  }

  // 3. Fallback al título
  return resolveLocalized(item.title, lang) || '';
}

// Formateador robusto de tiempo relativo (soporta ISO 8601 y fechas de texto en español)
function getArticleRelativeTime(dateStr, lang = 'es') {
  if (!dateStr) return lang === 'en' ? 'Recent' : 'Reciente';

  let timestamp = NaN;
  const d = new Date(dateStr);
  if (!isNaN(d.getTime())) {
    timestamp = d.getTime();
  } else {
    // Parsear formatos comunes de Blizzard en español (ej: "12 de septiembre de 2026")
    const match = String(dateStr).match(/([0-9]{1,2})\s+de\s+([a-zA-Záéíóúñ]+)\s+de\s+([0-9]{4})/i);
    if (match) {
      const months = { enero: 0, febrero: 1, marzo: 2, abril: 3, mayo: 4, junio: 5, julio: 6, agosto: 7, septiembre: 8, setiembre: 8, octubre: 9, noviembre: 10, diciembre: 11 };
      const mNum = months[match[2].toLowerCase()];
      if (mNum !== undefined) {
        timestamp = new Date(parseInt(match[3]), mNum, parseInt(match[1])).getTime();
      }
    }
  }

  if (isNaN(timestamp)) {
    // Si no se puede parsear a timestamp, retornar el texto original si no es vacío
    return dateStr;
  }

  const diffMs = Date.now() - timestamp;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) {
    return lang === 'en' ? 'Just now' : 'Hace un momento';
  } else if (diffHours < 24) {
    return lang === 'en' ? `${diffHours}h ago` : `Hace ${diffHours}h`;
  } else if (diffDays <= 30) {
    return lang === 'en' ? `${diffDays}d ago` : `Hace ${diffDays}d`;
  } else {
    // Si pasaron más de 30 días, mostrar la fecha legible corta
    return new Date(timestamp).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }
}


function getNewsDatabase() {
  // 1. Base de datos oficial local empaquetada (siempre fresca y con traducciones verificadas)
  const baseDb = window.WOW_NEWS_DATABASE || { blueTracker: [], blizzardNews: [], recentNews: [] };

  // 2. Si había una caché personalizada antigua en localStorage, fusionar pero priorizando siempre baseDb para que las correcciones del servidor se vean al instante
  try {
    const custom = localStorage.getItem('wow_custom_news_data');
    if (custom) {
      const parsedCustom = JSON.parse(custom);
      const mergeArr = (baseArr, custArr) => {
        const map = new Map();
        (custArr || []).forEach(x => { if (x && x.id) map.set(x.id, x); });
        (baseArr || []).forEach(x => { if (x && x.id) map.set(x.id, x); });
        return Array.from(map.values());
      };
      return {
        blueTracker: mergeArr(baseDb.blueTracker, parsedCustom.blueTracker),
        blizzardNews: mergeArr(baseDb.blizzardNews, parsedCustom.blizzardNews),
        recentNews: mergeArr(baseDb.recentNews, parsedCustom.recentNews)
      };
    }
  } catch (e) {}

  // 3. Si el sincronizador en vivo descargó nuevos hilos más recientes, fusionarlos
  // sin pisar nunca los contenidos completos ni las traducciones nativas verificadas
  if (window.WOW_LIVE_NEWS_DATA && window.WOW_LIVE_NEWS_DATA.blueTracker && window.WOW_LIVE_NEWS_DATA.blueTracker.length > 0) {
    const liveBlues = window.WOW_LIVE_NEWS_DATA.blueTracker;
    const baseMap = new Map();
    (baseDb.blueTracker || []).forEach(b => { if (b.id) baseMap.set(b.id, b); });

    // Enriquecer o incorporar nuevos
    liveBlues.forEach(lb => {
      if (baseMap.has(lb.id)) {
        const existing = baseMap.get(lb.id);
        // Si el baseDb tiene contenido completo, protegerlo
        if (existing.hasFullContent) {
          lb.content = existing.content;
          lb.hasFullContent = true;
        }
        if (existing.originalUrl) {
          lb.originalUrl = existing.originalUrl;
        }
      }
      baseMap.set(lb.id, lb);
    });

    // Asegurar que las noticias Wowhead enriquecidas y verificadas de baseDb se preserven
    const liveNewsList = (window.WOW_LIVE_NEWS_DATA.recentNews && window.WOW_LIVE_NEWS_DATA.recentNews.length > 0) ? window.WOW_LIVE_NEWS_DATA.recentNews : (baseDb.recentNews || []);
    const mergedRecentMap = new Map();
    liveNewsList.forEach(item => { if (item.id) mergedRecentMap.set(item.id, item); });
    (baseDb.recentNews || []).forEach(item => { if (item.id) mergedRecentMap.set(item.id, item); });

    return {
      blueTracker: Array.from(baseMap.values()),
      blizzardNews: baseDb.blizzardNews || [],
      recentNews: Array.from(mergedRecentMap.values())
    };
  }

  return baseDb;
}

function setBlueRegionFilter(region) {
  activeBlueRegionFilter = region;
  document.querySelectorAll('.blue-filter-btn').forEach(btn => {
    btn.className = 'blue-filter-btn px-3 py-1 rounded text-[11px] font-bold transition text-slate-400 hover:text-white border border-transparent min-h-[30px]';
  });
  const activeBtn = document.getElementById(`btn-blue-filter-${region.toLowerCase()}`);
  if (activeBtn) {
    activeBtn.className = 'blue-filter-btn px-3 py-1 rounded text-[11px] font-bold transition text-white bg-sky-900/80 border border-sky-500/60 shadow min-h-[30px]';
  }
  renderBlueTracker();
}

function getPinnedNewsIds() {
  if (typeof window !== 'undefined' && window.WOW_PINNED_NEWS_CONFIG && Array.isArray(window.WOW_PINNED_NEWS_CONFIG.pinnedIds)) {
    return window.WOW_PINNED_NEWS_CONFIG.pinnedIds;
  }
  try {
    const raw = localStorage.getItem('wow_pinned_news_ids');
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {}
  return DEFAULT_PINNED_NEWS_IDS;
}

function renderPinnedNews() {
  const container = document.getElementById('pinned-news-container');
  if (!container) return;

  const pinnedIds = getPinnedNewsIds();
  if (pinnedIds.length === 0) {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  const lang = getActiveLanguage();
  const db = getNewsDatabase();
  const allArticles = [...(db.blizzardNews || []), ...(db.recentNews || []), ...(db.blueTracker || [])];
  
  // Agrupar canónicamente para evitar que fijar US y EU duplique la misma tarjeta
  const groupedArticles = typeof groupCanonicalNews === 'function' ? groupCanonicalNews(allArticles) : allArticles;

  // Filtrar los artículos fijados que coincidan por ID principal o por alguno de sus alias
  const isPinnedArticle = (item) => {
    if (!item) return false;
    if (pinnedIds.includes(item.id)) return true;
    if (item.aliasIds && item.aliasIds.some(aid => pinnedIds.includes(aid))) return true;
    return false;
  };

  const pinnedArticles = groupedArticles.filter(isPinnedArticle);

  if (pinnedArticles.length === 0) {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  container.classList.remove('hidden');

  const titleText = lang === 'en' ? 'Pinned Highlights' : 'Noticias Destacadas';
  const badgeText = lang === 'en' ? 'Featured' : 'Destacado';
  const readFullText = lang === 'en' ? 'Read full post' : 'Leer publicación completa';

  container.innerHTML = `
    <div class="bg-gradient-to-r from-amber-950/40 via-purple-950/20 to-sky-950/30 border border-amber-500/40 rounded-2xl p-4 sm:p-5 shadow-2xl relative overflow-hidden space-y-4">
      <div class="flex items-center justify-between gap-3 border-b border-amber-500/20 pb-3 flex-wrap">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400 text-sm shadow shrink-0">
            <i class="fa-solid fa-thumbtack"></i>
          </div>
          <div>
            <h3 class="text-sm sm:text-base font-bold text-amber-200 flex items-center gap-2">
              <span>${titleText}</span>
              <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300">
                ${pinnedArticles.length}
              </span>
            </h3>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 ${pinnedArticles.length > 1 ? 'md:grid-cols-2' : ''} gap-3 sm:gap-4 bg-transparent border-none">
        ${pinnedArticles.map(item => {
          const itemTitle = resolveLocalized(item.title, lang);
          const itemSummary = getArticleExcerpt(item, lang, 160);
          const blizzMatch = (db.blizzardNews || []).find(b => b.id === item.id || (item.aliasIds && item.aliasIds.includes(b.id)) || (b.title && item.title && (b.title.es === item.title.es || b.title.en === item.title.en)));
          const coverImg = item.imageUrl || item.image || (item.enclosure && item.enclosure.link) || (blizzMatch && (blizzMatch.imageUrl || blizzMatch.image)) || null;
          const optCoverImg = coverImg ? getOptimizedThumbUrl(coverImg, 640, 288) : null;
          const isBlizz = item.category === 'Oficial' || item.source === 'blizzard_news' || Boolean(blizzMatch) || (Boolean(coverImg) && item.id && item.id.startsWith('blizz-'));
          const isBlue = !isBlizz && (item.source === 'blizzard' || (item.id && item.id.startsWith('blizz-')) || !item.source);
          
          let sourceTag = 'Wowhead News';
          let sourceModal = 'news';
          let tagClass = 'bg-purple-950 text-purple-300 border-purple-500/40';
          
          if (isBlizz) {
            sourceTag = 'Blizzard Oficial';
            sourceModal = 'blizzard';
            tagClass = 'bg-sky-950 text-sky-300 border-sky-500/60';
          } else if (isBlue) {
            sourceTag = 'Blue Post';
            sourceModal = 'blue';
            tagClass = 'bg-sky-950 text-sky-300 border-sky-500/50';
          }

          const timeDisplay = item.dateRaw 
            ? getArticleRelativeTime(item.dateRaw, lang)
            : (resolveLocalized(item.timeAgo, lang) || resolveLocalized(item.date, lang) || 'Reciente');

          return `
            <div onclick="openArticleModal('${item.id}', '${sourceModal}')" class="group cursor-pointer bg-black/50 hover:bg-black/80 border border-amber-500/30 hover:border-amber-400/80 rounded-xl overflow-hidden transition duration-200 shadow-md flex flex-col ${optCoverImg && pinnedArticles.length === 1 ? 'sm:flex-row' : ''} justify-between relative">
              ${optCoverImg ? `
                <div class="${pinnedArticles.length === 1 ? 'sm:w-64 md:w-72 sm:shrink-0 h-44 sm:h-auto' : 'h-40 w-full'} relative overflow-hidden bg-slate-900 border-b ${pinnedArticles.length === 1 ? 'sm:border-b-0 sm:border-r' : ''} border-amber-500/20">
                  <img src="${optCoverImg}" alt="${itemTitle.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" onerror="if(this.src!=='${coverImg}')this.src='${coverImg}';" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                </div>
              ` : ''}
              <div class="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2.5 relative min-w-0">
                <div class="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-bl-full pointer-events-none group-hover:bg-amber-500/10 transition"></div>
                <div class="space-y-2">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border border-amber-500/60 bg-amber-500/20 text-amber-300 flex items-center gap-1 shadow-sm">
                      <i class="fa-solid fa-thumbtack text-[8px]"></i> ${badgeText}
                    </span>
                    <span class="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border ${tagClass}">
                      ${sourceTag}
                    </span>
                    <span class="text-[10px] text-slate-400 font-mono">${timeDisplay}</span>
                  </div>
                  <h4 class="text-sm sm:text-base font-bold text-slate-100 group-hover:text-amber-300 transition line-clamp-2 leading-snug">
                    ${itemTitle}
                  </h4>
                  <p class="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    ${itemSummary}
                  </p>
                </div>
                <div class="flex items-center justify-between pt-2 border-t border-white/5 text-[11px] font-semibold text-amber-400/90 group-hover:text-amber-300">
                  <span class="flex items-center gap-1">
                    ${readFullText} <i class="fa-solid fa-arrow-right text-[10px] group-hover:translate-x-1 transition"></i>
                  </span>
                  <span class="text-[10px] text-slate-500 font-mono truncate max-w-[180px]">${item.author || 'Blizzard'}</span>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

// Escuchar cambios de noticias fijadas entre pestañas y panel admin
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === 'wow_pinned_news_ids' || e.key === 'wow_custom_news_data') {
      renderPinnedNews();
      renderBlizzardNews();
    }
  });
  window.addEventListener('wow_pinned_news_updated', () => {
    renderPinnedNews();
    renderBlizzardNews();
  });
}

let blizzardVisibleCount = 6;

function loadMoreBlizzardNews() {
  blizzardVisibleCount += 3;
  renderBlizzardNews();
}

function showLessBlizzardNews() {
  blizzardVisibleCount = 6;
  renderBlizzardNews();
}

function scrollBlizzardCarousel(direction) {
  const carousel = document.getElementById('blizzard-mobile-carousel');
  if (!carousel) return;
  const cardWidth = carousel.querySelector('.snap-center')?.offsetWidth || 280;
  carousel.scrollBy({ left: direction * (cardWidth + 12), behavior: 'smooth' });
}

function renderBlizzardNews() {
  const container = document.getElementById('blizzard-news-container');
  if (!container) return;

  const lang = getActiveLanguage();
  const db = getNewsDatabase();
  const list = db.blizzardNews || [];

  if (list.length === 0) {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  container.classList.remove('hidden');

  const titleText = lang === 'en' ? 'Blizzard Official Articles & Features' : 'Artículos Oficiales de Blizzard';
  const badgeText = lang === 'en' ? 'Official' : 'Oficial';
  const readFullText = lang === 'en' ? 'Read full article' : 'Leer artículo completo';
  const loadMoreText = lang === 'en' ? 'Load More Articles' : 'Cargar más noticias';
  const showLessText = lang === 'en' ? 'Show Less' : 'Mostrar menos';
  const showingText = lang === 'en' ? 'Showing' : 'Mostrando';
  const ofText = lang === 'en' ? 'of' : 'de';

  const visibleCount = Math.min(blizzardVisibleCount, list.length);
  const desktopList = list.slice(0, visibleCount);
  const hasMore = visibleCount < list.length;

  const renderCard = (item, isMobile = false) => {
    const itemTitle = resolveLocalized(item.title, lang);
    const itemSummary = resolveLocalized(item.summary, lang);
    const timeDisplay = item.dateRaw || 'Reciente';
    const coverImg = item.imageUrl || 'https://bnetcmsus-a.akamaihd.net/cms/blog_header/p9/P9HCAU7X9HSV1789250934116.png';
    const optCoverImg = getOptimizedThumbUrl(coverImg, 640, 288);
    const cardClass = isMobile
      ? 'w-[82vw] max-w-[310px] snap-center shrink-0 flex flex-col justify-between group cursor-pointer bg-black/50 hover:bg-black/80 border border-sky-500/30 hover:border-sky-400/70 rounded-xl overflow-hidden shadow-lg transition duration-200'
      : 'group cursor-pointer bg-black/40 hover:bg-black/70 border border-sky-500/25 hover:border-sky-400/70 rounded-xl overflow-hidden transition duration-200 shadow-md flex flex-col justify-between';

    return `
      <div onclick="openArticleModal('${item.id}', 'blizzard')" class="${cardClass}">
        <!-- Cover Image -->
        <div class="w-full ${isMobile ? 'h-36' : 'h-36 sm:h-40'} overflow-hidden relative bg-black/60 shrink-0">
          <img src="${optCoverImg}" onerror="this.onerror=null;this.src='${coverImg}'" alt="${itemTitle}" width="400" height="180" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" loading="lazy" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20"></div>
          <span class="absolute top-2.5 left-2.5 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border border-sky-400/60 bg-sky-950/90 text-sky-200 shadow">
            ${badgeText}
          </span>
        </div>

        <!-- Content details -->
        <div class="p-3 sm:p-4 flex-1 flex flex-col justify-between space-y-2">
          <div class="space-y-1.5">
            <div class="text-[10px] text-sky-400 font-mono flex items-center gap-1.5">
              <i class="fa-regular fa-calendar-days text-[10px]"></i> ${timeDisplay}
            </div>
            <h4 class="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-sky-300 transition line-clamp-2 leading-snug">
              ${itemTitle}
            </h4>
          </div>

          <div class="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-semibold text-sky-400 group-hover:text-sky-300">
            <span class="flex items-center gap-1">
              ${readFullText} <i class="fa-solid fa-arrow-right text-[10px] group-hover:translate-x-1 transition"></i>
            </span>
            <i class="fa-solid fa-book-open text-xs text-sky-500/60"></i>
          </div>
        </div>
      </div>
    `;
  };

  container.innerHTML = `
    <div class="bg-wow-card border border-sky-500/40 rounded-2xl p-4 sm:p-5 shadow-2xl space-y-4">
      <div class="flex items-center justify-between pb-3 border-b border-sky-500/20 gap-2">
        <div class="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <div class="w-8 h-8 rounded-lg bg-sky-950/80 border border-sky-500/50 flex items-center justify-center text-sky-400 text-sm font-bold shadow shrink-0">
            <i class="fa-solid fa-scroll"></i>
          </div>
          <div class="min-w-0">
            <h3 class="text-xs sm:text-base font-bold text-white flex items-center gap-1.5 sm:gap-2">
              <span class="sm:hidden font-bold">Blizzard News</span>
              <span class="hidden sm:inline">${titleText}</span>
              <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sky-500/20 border border-sky-500/40 text-sky-300 shrink-0">
                ${list.length}
              </span>
            </h3>
          </div>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <!-- Controles del carrusel en móvil: en la misma fila a la derecha, perfectamente centrados -->
          <div class="flex sm:hidden items-center gap-1 bg-black/60 p-1 rounded-xl border border-sky-500/40 shadow">
            <button onclick="scrollBlizzardCarousel(-1)" aria-label="Anterior" class="w-7 h-7 flex items-center justify-center rounded-lg text-sky-300 hover:text-white bg-sky-950/60 border border-sky-500/40 text-center leading-none">
              <i class="fa-solid fa-chevron-left text-[11px] pointer-events-none"></i>
            </button>
            <button onclick="scrollBlizzardCarousel(1)" aria-label="Siguiente" class="w-7 h-7 flex items-center justify-center rounded-lg text-sky-300 hover:text-white bg-sky-950/60 border border-sky-500/40 text-center leading-none">
              <i class="fa-solid fa-chevron-right text-[11px] pointer-events-none"></i>
            </button>
          </div>
          <span class="hidden sm:flex text-[11px] font-mono text-sky-400/80 items-center gap-1.5">
            <i class="fa-solid fa-circle-check text-[10px]"></i> ${lang === 'en' ? 'Verified Blizzard Editorial' : 'Editorial Verificada de Blizzard'}
          </span>
        </div>
      </div>

      <!-- VISTA MÓVIL (<640px): Carrusel táctil con snap horizontal fluido -->
      <div class="block sm:hidden">
        <div id="blizzard-mobile-carousel" class="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-2 pt-1 -mx-2 px-2 scroll-smooth">
          ${list.map(item => renderCard(item, true)).join('')}
        </div>
        <div class="flex items-center justify-center gap-1.5 pt-2 text-[10px] text-slate-400 font-mono">
          <i class="fa-solid fa-hand-pointer text-[9px] text-sky-400 animate-pulse"></i>
          <span>${lang === 'en' ? 'Swipe to explore all articles' : 'Desliza para ver más noticias'}</span>
        </div>
      </div>

      <!-- VISTA DESKTOP / TABLET (>=640px): Grid de 6 iniciales con botón Cargar Más de 3 en 3 -->
      <div class="hidden sm:block space-y-5">
        <div class="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 bg-transparent border-none">
          ${desktopList.map(item => renderCard(item, false)).join('')}
        </div>

        <!-- Barra de acción "Cargar más" de 3 en 3 -->
        <div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-sky-500/20">
          <span class="text-xs font-mono text-slate-400">
            ${showingText} <strong class="text-sky-300">${visibleCount}</strong> ${ofText} <strong class="text-slate-200">${list.length}</strong>
          </span>

          <div class="flex items-center gap-2">
            ${hasMore ? `
              <button onclick="loadMoreBlizzardNews()" class="px-4 py-2 rounded-xl text-xs font-bold font-mono tracking-wide bg-sky-950/90 hover:bg-sky-900 border border-sky-500/50 hover:border-sky-400 text-sky-200 hover:text-white shadow-lg transition flex items-center gap-2 min-h-[38px]">
                <i class="fa-solid fa-plus text-[10px]"></i>
                <span>${loadMoreText} (+3)</span>
              </button>
            ` : ''}

            ${visibleCount > 6 ? `
              <button onclick="showLessBlizzardNews()" class="px-3 py-2 rounded-xl text-xs font-semibold font-mono text-slate-400 hover:text-slate-200 bg-black/40 hover:bg-black/70 border border-slate-700/50 transition flex items-center gap-1.5 min-h-[38px]">
                <i class="fa-solid fa-chevron-up text-[10px]"></i>
                <span>${showLessText}</span>
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}

// Inyectar Schema.org JSON-LD (NewsArticle / ItemList) para posicionamiento orgánico en Google
function injectNewsSeoSchema() {
  if (typeof document === 'undefined') return;
  try {
    const db = getNewsDatabase();
    const lang = getActiveLanguage();
    const articles = [
      ...(db.pinnedHighlights || []),
      ...(db.blizzardNews || []),
      ...(db.blueTracker || []),
      ...(db.recentNews || [])
    ].slice(0, 10);

    if (!articles.length) return;

    const schemaData = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": lang === 'en' ? "World of Warcraft Midnight News & Balance Updates" : "Noticias y Ajustes de Balance de World of Warcraft Midnight",
      "itemListElement": articles.map((item, idx) => {
        const itemTitle = resolveLocalized(item.title, lang);
        const itemSummary = resolveLocalized(item.summary, lang) || itemTitle;
        let publishedDate = new Date().toISOString();
        if (item.dateRaw) {
          const parsed = new Date(item.dateRaw);
          if (!isNaN(parsed.getTime())) {
            publishedDate = parsed.toISOString();
          } else {
            const match = String(item.dateRaw).match(/([0-9]{1,2})\s+de\s+([a-zA-Záéíóúñ]+)\s+de\s+([0-9]{4})/i);
            if (match) {
              const months = { enero: 0, febrero: 1, marzo: 2, abril: 3, mayo: 4, junio: 5, julio: 6, agosto: 7, septiembre: 8, setiembre: 8, octubre: 9, noviembre: 10, diciembre: 11 };
              const mNum = months[match[2].toLowerCase()];
              if (mNum !== undefined) {
                publishedDate = new Date(parseInt(match[3]), mNum, parseInt(match[1])).toISOString();
              }
            }
          }
        }
        return {
          "@type": "ListItem",
          "position": idx + 1,
          "item": {
            "@type": "NewsArticle",
            "headline": itemTitle,
            "description": itemSummary,
            "datePublished": publishedDate,
            "image": item.imageUrl || "https://bnetcmsus-a.akamaihd.net/cms/blog_header/p9/P9HCAU7X9HSV1789250934116.png",
            "author": {
              "@type": "Organization",
              "name": item.author || "Blizzard Entertainment"
            },
            "publisher": {
              "@type": "Organization",
              "name": "WoWTopGear",
              "url": "https://wowtopgear.app/"
            },
            "mainEntityOfPage": `https://wowtopgear.app/#news-${item.id}`
          }
        };
      })
    };

    let scriptEl = document.getElementById('news-schema-jsonld');
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'news-schema-jsonld';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schemaData, null, 2);
  } catch (err) {
    console.warn('Error inyectando NewsArticle Schema:', err);
  }
}

function renderBlueTracker() {
  const container = document.getElementById('blue-tracker-feed');
  if (!container) return;

  const lang = getActiveLanguage();
  const db = getNewsDatabase();
  let list = (db.blueTracker || []).slice();
  list.sort((a, b) => new Date(b.dateRaw || 0) - new Date(a.dateRaw || 0));

  const filtered = activeBlueRegionFilter === 'ALL'
    ? list
    : list.filter(item => (item.region || 'US').toUpperCase() === activeBlueRegionFilter.toUpperCase());

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center text-xs text-slate-500">
        ${lang === 'en' ? 'No Blue Tracker posts found for this region.' : 'No hay publicaciones en el Blue Tracker para esta región.'}
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="divide-y divide-white/5">
      ${filtered.map(item => {
        const itemTitle = resolveLocalized(item.title, lang);
        const itemSummary = getArticleExcerpt(item, lang, 145) || resolveLocalized(item.summary, lang);
        const timeDisplay = item.dateRaw 
          ? (typeof getRelativeTimeString === 'function' ? getRelativeTimeString(item.dateRaw, lang) : formatReadableDate(item.dateRaw, lang))
          : (resolveLocalized(item.timeAgo, lang) || resolveLocalized(item.date, lang) || 'Reciente');

        return `
          <div onclick="openArticleModal('${item.id}', 'blue')" class="p-3.5 hover:bg-sky-950/20 transition cursor-pointer flex items-start justify-between gap-3 group">
            <div class="space-y-1 flex-1 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border ${item.region === 'US' ? 'bg-red-950 text-red-300 border-red-500/40' : 'bg-blue-950 text-blue-300 border-blue-500/40'}">
                  ${item.region || 'US'}
                </span>
                <span class="text-[10px] font-bold text-sky-400 flex items-center gap-1">
                  <i class="fa-solid fa-bullhorn text-[9px]"></i> ${item.tag || 'Blizzard'}
                </span>
                <span class="text-[10px] text-slate-500">${timeDisplay}</span>
              </div>
              <h4 class="text-xs font-bold text-slate-200 group-hover:text-sky-300 transition line-clamp-2 leading-relaxed">
                ${itemTitle}
              </h4>
              <p class="text-[11px] text-slate-400 line-clamp-1">
                ${itemSummary}
              </p>
            </div>
            <i class="fa-solid fa-chevron-right text-xs text-slate-600 group-hover:text-sky-400 group-hover:translate-x-0.5 transition shrink-0 mt-2"></i>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderRecentNews() {
  const container = document.getElementById('recent-news-feed');
  if (!container) return;

  const lang = getActiveLanguage();
  const db = getNewsDatabase();
  const list = db.recentNews || [];

  if (list.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center text-xs text-slate-500">
        ${lang === 'en' ? 'No recent news articles at this moment.' : 'No hay noticias editoriales en este momento.'}
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="divide-y divide-white/5">
      ${list.map(item => {
        const itemTitle = resolveLocalized(item.title, lang);
        const itemSummary = getArticleExcerpt(item, lang, 145) || resolveLocalized(item.summary, lang);
        const timeDisplay = item.dateRaw 
          ? (typeof getRelativeTimeString === 'function' ? getRelativeTimeString(item.dateRaw, lang) : formatReadableDate(item.dateRaw, lang))
          : (resolveLocalized(item.timeAgo, lang) || resolveLocalized(item.date, lang) || 'Reciente');

        const coverThumb = item.imageUrl || (item.enclosure && item.enclosure.link) || null;
        const optThumb = coverThumb ? getOptimizedThumbUrl(coverThumb, 192, 112) : null;

        return `
          <div onclick="openArticleModal('${item.id}', 'news')" class="p-3.5 hover:bg-amber-950/20 transition cursor-pointer flex items-center justify-between gap-3 group">
            ${coverThumb ? `
              <div class="w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden border border-amber-500/30 bg-black/60 shrink-0">
                <img src="${optThumb}" onerror="this.onerror=null;this.src='${coverThumb}'" alt="${itemTitle}" width="96" height="56" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" loading="lazy" />
              </div>
            ` : ''}
            <div class="space-y-1 flex-1 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border bg-purple-950 text-purple-300 border-purple-500/40">
                  ${item.category || 'Retail News'}
                </span>
                <span class="text-[10px] text-slate-500">${timeDisplay}</span>
              </div>
              <h4 class="text-xs font-bold text-slate-200 group-hover:text-amber-300 transition line-clamp-2 leading-relaxed">
                ${itemTitle}
              </h4>
              <p class="text-[11px] text-slate-400 line-clamp-1">
                ${itemSummary}
              </p>
            </div>
            <i class="fa-solid fa-chevron-right text-xs text-slate-600 group-hover:text-amber-400 group-hover:translate-x-0.5 transition shrink-0"></i>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

/**
 * Embellece el contenido de Wowhead RSS dándole formato editorial premium:
 * - Convierte párrafos breves de una línea en subtítulos Cinzel dorados
 * - Formatea cajas de metadatos (Source / Cost / When / Where)
 * - Añade destacados visuales y bullets pulidos
 */
function formatWowheadEditorialContent(html) {
  if (!html) return html;
  let formatted = html;

  // 1. Eliminar la caja duplicada de "Artículo Oficial de Wowhead / Ver en Wowhead" dentro del cuerpo
  formatted = formatted.replace(/<div class="bg-amber-950\/30 border border-amber-500\/40 p-3\.5 rounded-xl text-xs flex items-center justify-between gap-3">[\s\S]*?<\/div>/gi, '');

  // 2. Corregir iconos rotos o artefactos morados en texto inline de clases (ej. Paladin's, Mage's)
  formatted = formatted.replace(/<span[^>]*style="[^"]*background-image:[^"]*class_[^"]*"[^>]*><\/span>/gi, '');
  formatted = formatted.replace(/<span class="c\d+">/gi, '<span class="font-bold text-amber-300">');

  // 2.05 Rescatar ítems de <noscript> cuando Wowhead inserta cajas vacías .entity-model-card-embed-wrapper
  if (formatted.includes('entity-model-card-embed-wrapper')) {
    const noscriptMatch = formatted.match(/<noscript>([\s\S]*?)<\/noscript>/i);
    let rescuedPillsHtml = '';
    if (noscriptMatch && noscriptMatch[1]) {
      const bodyWithoutNoscript = formatted.replace(/<noscript>[\s\S]*?<\/noscript>/gi, '');
      const itemRegex = /<a\s+href="\/(item=\d+[^"]*)"[^>]*>([^<]+)<\/a>/gi;
      const rescuedItems = [];
      let m;
      while ((m = itemRegex.exec(noscriptMatch[1])) !== null) {
        const itemPath = m[1];
        const itemName = m[2].trim();
        const itemIdMatch = itemPath.match(/item=(\d+)/);
        const itemId = itemIdMatch ? itemIdMatch[1] : '';
        if (itemId && !bodyWithoutNoscript.includes(`item=${itemId}`)) {
          rescuedItems.push({ path: itemPath, name: itemName, id: itemId });
        }
      }
      if (rescuedItems.length > 0) {
        const lang = typeof getActiveLanguage === 'function' ? getActiveLanguage() : 'es';
        const whDomain = lang === 'es' ? 'https://www.wowhead.com/es' : 'https://www.wowhead.com';
        const gridLabel = lang === 'en' ? 'Featured Event Items & Rewards' : 'Objetos y Recompensas Destacadas';
        rescuedPillsHtml = `
          <div class="my-5 p-3.5 sm:p-4 rounded-xl bg-slate-900/95 border border-purple-500/35 space-y-3 shadow-xl">
            <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-purple-500/20">
              <div class="text-xs font-bold text-purple-300 flex items-center gap-1.5 font-mono uppercase tracking-wide">
                <i class="fa-solid fa-box-open text-amber-400"></i> ${gridLabel}
              </div>
              <span class="text-[10px] font-mono text-slate-400">${rescuedItems.length} ${lang === 'en' ? 'items' : 'objetos'}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              ${rescuedItems.map(it => `
                <a href="${whDomain}/${it.path}" target="_blank" rel="noopener noreferrer" data-wh-item-card="${it.id}" data-wowhead="item=${it.id}&domain=${lang === 'es' ? 'es' : 'www'}" data-wh-rename-link="false" data-wh-icon-size="none" class="p-2 rounded-xl bg-black/75 hover:bg-purple-950/45 border border-white/10 hover:border-amber-400/50 flex items-center gap-2.5 transition group shadow-md">
                  <div data-wh-icon-wrap class="w-11 h-11 rounded-lg overflow-hidden border-2 border-emerald-500/60 bg-slate-950 shrink-0 flex items-center justify-center shadow-inner relative">
                    <img data-wh-icon src="https://wow.zamimg.com/images/wow/icons/large/inv_misc_questionmark.jpg" alt="${it.name}" class="w-full h-full object-cover group-hover:scale-110 transition duration-200" loading="lazy" />
                  </div>
                  <div class="min-w-0 flex-1">
                    <div data-wh-name class="text-xs font-bold text-emerald-400 group-hover:text-amber-200 truncate transition leading-tight">${it.name}</div>
                    <div data-wh-sub class="text-[10px] text-slate-400 truncate mt-0.5">${lang === 'en' ? 'Cosmetic Reward' : 'Recompensa Cosmética'}</div>
                  </div>
                </a>
              `).join('')}
            </div>
          </div>
        `;
      }
    }
    // Reemplazar el primer contenedor de wrappers vacíos por la cuadrícula de ítems rescatados y limpiar el resto
    let replacedFirst = false;
    formatted = formatted.replace(/<div class="wh-center"[^>]*>(?:\s*<br\s*\/?>)*\s*(?:<div class="entity-model-card-embed-wrapper"><\/div>\s*(?:&nbsp;)?\s*)+(?:\s*<br\s*\/?>)*\s*<\/div>/gi, () => {
      if (!replacedFirst && rescuedPillsHtml) {
        replacedFirst = true;
        return rescuedPillsHtml;
      }
      return '';
    });
    formatted = formatted.replace(/<div class="entity-model-card-embed-wrapper"><\/div>\s*(?:&nbsp;)?/gi, '');
  }

  // Limpiar bloques <noscript> residuales de Wowhead y reparar imágenes con data-src
  formatted = formatted.replace(/<noscript>[\s\S]*?<\/noscript>/gi, '');
  formatted = formatted.replace(/<img([^>]*?)\sdata-src="([^"]+)"([^>]*?)>/gi, (full, pre, dsrc, post) => {
    if (/src=/i.test(pre) || /src=/i.test(post)) return full;
    return `<img${pre} src="${dsrc}"${post}>`;
  });

  // 2.1 Convertir contenedores wh-youtube en reproductores de YouTube embebidos interactivos
  formatted = formatted.replace(/<div class="[^"]*wh-youtube[^"]*"[^>]*style="[^"]*background:[^"]*url\((?:&quot;|"|')?https?:\/\/i\.ytimg\.com\/vi\/([a-zA-Z0-9_-]+)\/[^"'\)]*(?:&quot;|"|')?\)[^"]*"[^>]*>[\s\S]*?<\/div>\s*<\/div>/gi, (match, ytId) => {
    return `
      <div class="my-5 w-full flex justify-center">
        <div class="w-full max-w-2xl aspect-video rounded-xl overflow-hidden border border-amber-500/40 shadow-2xl bg-black">
          <iframe 
            src="https://www.youtube.com/embed/${ytId}?rel=0" 
            title="YouTube video player" 
            class="w-full h-full border-0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowfullscreen 
            loading="lazy">
          </iframe>
        </div>
      </div>
    `;
  });

  // 2.2 Convertir tweets incrustados de Wowhead (markup-bluetweet) en embeds enriquecidos de Twitter/X
  formatted = formatted.replace(
    /<div class="[^"]*markup-bluetweet[^"]*"[^>]*>\s*<a[^>]*href="https?:\/\/(?:twitter\.com|x\.com)\/[^/]+\/status\/(\d+)"[^>]*>[\s\S]*?<\/a>\s*<\/div>/gi,
    (match, tweetId) => {
      return `
        <div class="my-6 w-full flex justify-center not-prose tweet-container-wrapper">
          <blockquote class="twitter-tweet" data-theme="dark" data-dnt="true" data-align="center">
            <a href="https://twitter.com/x/status/${tweetId}">Cargando Tweet #${tweetId}...</a>
          </blockquote>
        </div>
      `;
    }
  );

  // 3. Estilizar y balancear tablas: ancho 100%, bordes oscuros sutiles, cabecera resaltada y sin huecos negros
  formatted = formatted.replace(/<table[^>]*class="[^"]*grid[^"]*"[^>]*>/gi, '<div class="w-full overflow-x-auto my-4 rounded-xl border border-wow-border bg-[#0b0e17] shadow-lg"><table class="w-full text-left text-xs border-collapse">');
  formatted = formatted.replace(/<\/table>/gi, '</table></div>');
  formatted = formatted.replace(/<tr data-background="[^"]*">/gi, '<tr class="bg-purple-950/40 text-purple-200 border-b border-wow-border font-cinzel font-bold">');
  formatted = formatted.replace(/<tr>/gi, '<tr class="border-b border-white/5 hover:bg-white/[0.02] transition">');
  formatted = formatted.replace(/<td>/gi, '<td class="p-2.5 sm:p-3 text-slate-300">');
  formatted = formatted.replace(/<th>/gi, '<th class="p-2.5 sm:p-3 text-purple-200 font-semibold">');

  // 4. Transformar cajas de notas oficiales / hotfixes / citas en cajas temáticas de Blizzard brillantes
  formatted = formatted.replace(/<div class="box"[^>]*>([\s\S]*?)<\/div>/gi, (match, inner) => {
    return `
      <div class="my-4 p-4 rounded-xl bg-sky-950/30 border border-sky-500/40 text-xs sm:text-sm text-sky-200/95 space-y-2 shadow-lg backdrop-blur-sm relative overflow-hidden">
        <div class="flex items-center gap-2 text-sky-400 font-cinzel font-bold text-sm mb-1 pb-1.5 border-b border-sky-500/20">
          <i class="fa-solid fa-bullhorn text-xs"></i> Actualización Oficial de Balance
        </div>
        <div class="leading-relaxed space-y-2">${inner}</div>
      </div>
    `;
  });

  // 5. Formatear bloques de "Source: ... / Cost: ..." o "When: ... / Where: ..."
  formatted = formatted.replace(
    /<p>([^<]*?(?:Source|Cost|When|Where|Fecha|Lugar|Fuente|Costo):[^<]*?)<\/p>/gi,
    (match, inner) => {
      return `<div class="my-3 p-3 rounded-lg bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200/90 font-medium space-y-1 shadow-inner">${inner}</div>`;
    }
  );

  // 6. Formatear párrafos cortos que actúan como encabezados temáticos (ej: <p>Swashbuckling Skyriding Style <br>...</p> o <p>Pirate's Day Guide</p>)
  formatted = formatted.replace(/<p>([A-Z0-9][A-Za-z0-9\s'’:,–—!?-]{3,50})<\/p>/g, (match, heading) => {
    // Evitar si parece un párrafo normal con punto final
    if (heading.endsWith('.') || heading.length > 55) return match;
    return `<h3 class="font-cinzel text-base sm:text-lg font-bold text-amber-300 mt-5 mb-2 pb-1 border-b border-amber-500/20 flex items-center gap-2"><i class="fa-solid fa-angles-right text-xs text-amber-400"></i> ${heading}</h3>`;
  });

  // 7. Formatear subtítulos con saltos de línea al inicio del párrafo (ej: <p>What’s New <br>...</p>)
  formatted = formatted.replace(/<p>([A-Z0-9][A-Za-z0-9\s'’:,–—!?-]{3,45})\s*<br\s*\/?>([\s\S]*?)<\/p>/g, (match, title, rest) => {
    if (title.endsWith('.') || title.length > 45) return match;
    return `
      <div class="mt-4 mb-3">
        <h4 class="font-cinzel text-sm sm:text-base font-bold text-amber-300 mb-1 flex items-center gap-2">
          <i class="fa-solid fa-feather text-amber-400 text-xs"></i> ${title}
        </h4>
        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${rest}</p>
      </div>
    `;
  });

  return formatted;
}


window._whItemMetaCache = window._whItemMetaCache || {};
async function hydrateWowheadItemCards(containerEl, lang) {
  if (!containerEl) return;
  const domainPrefix = lang === "es" ? "es/" : "";
  const cards = Array.from(containerEl.querySelectorAll("[data-wh-item-card]"));
  const qTextColors = {
    2: "text-emerald-400",
    3: "text-sky-400",
    4: "text-purple-400",
    5: "text-amber-400",
    7: "text-cyan-300"
  };
  const qBorderColors = {
    2: "border-emerald-500/60",
    3: "border-sky-500/60",
    4: "border-purple-500/60",
    5: "border-amber-500/70",
    7: "border-cyan-400/60"
  };

  await Promise.all(cards.map(async (card) => {
    const itemId = card.getAttribute("data-wh-item-card");
    if (!itemId) return;
    const cacheKey = `${lang}_${itemId}`;
    let meta = window._whItemMetaCache[cacheKey];
    if (!meta) {
      try {
        const res = await fetch(`https://nether.wowhead.com/${domainPrefix}tooltip/item/${itemId}`);
        if (res.ok) {
          meta = await res.json();
          window._whItemMetaCache[cacheKey] = meta;
        }
      } catch (e) {}
    }
    if (!meta || !meta.name) return;

    const iconEl = card.querySelector("[data-wh-icon]");
    const wrapEl = card.querySelector("[data-wh-icon-wrap]");
    const nameEl = card.querySelector("[data-wh-name]");
    const subEl = card.querySelector("[data-wh-sub]");

    if (iconEl && meta.icon) {
      iconEl.src = `https://wow.zamimg.com/images/wow/icons/large/${meta.icon}.jpg`;
      iconEl.alt = meta.name;
    }
    if (nameEl) {
      nameEl.textContent = meta.name;
      const qColor = qTextColors[meta.quality] || "text-amber-300";
      nameEl.className = `text-xs font-bold ${qColor} group-hover:text-amber-200 truncate transition leading-tight`;
    }
    if (wrapEl && qBorderColors[meta.quality]) {
      wrapEl.className = `w-11 h-11 rounded-lg overflow-hidden border-2 ${qBorderColors[meta.quality]} bg-slate-950 shrink-0 flex items-center justify-center shadow-inner relative`;
    }
    if (subEl && meta.tooltip) {
      const slotMatch = meta.tooltip.match(/<table width="100%"><tr><td>([^<]+)<\/td><th>[\s\S]*?<span[^>]*>([^<]+)<\/span>/i);
      if (slotMatch) {
        subEl.textContent = `${slotMatch[2]} • ${slotMatch[1]}`;
      }
    }
  }));
}


function initWowheadInteractiveWidgets(containerEl, lang) {
  if (!containerEl) return;

  // 1. Pestañas interactivas (.tabs-wrapper / [role="tablist"])
  const tabWrappers = Array.from(containerEl.querySelectorAll(".tabs-wrapper"));
  tabWrappers.forEach((wrapper) => {
    const tabButtons = Array.from(wrapper.querySelectorAll('[role="tab"]'));
    const contentsBox = wrapper.querySelector(".tabbed-contents");
    const tabPanels = contentsBox
      ? Array.from(contentsBox.querySelectorAll(':scope > [role="tabpanel"], :scope > div'))
      : Array.from(wrapper.querySelectorAll('[role="tabpanel"]'));

    if (tabButtons.length === 0 || tabPanels.length === 0) return;

    tabButtons.forEach((btn, idx) => {
      btn.setAttribute("type", "button");
      btn.style.cursor = "pointer";
      btn.addEventListener("click", (ev) => {
        ev.preventDefault();
        ev.stopPropagation();

        // Actualizar estado activo de los botones de pestaña
        tabButtons.forEach((b) => {
          b.removeAttribute("data-selected");
          b.setAttribute("aria-selected", "false");
          b.setAttribute("tabindex", "-1");
        });
        btn.setAttribute("data-selected", "true");
        btn.setAttribute("aria-selected", "true");
        btn.setAttribute("tabindex", "0");

        // Determinar el panel objetivo por data-href (#slug -> #tab-slug o #slug) o por índice
        const rawHref = (btn.getAttribute("data-href") || btn.getAttribute("href") || "").replace(/^#/, "");
        let targetPanel = null;
        if (rawHref) {
          targetPanel =
            wrapper.querySelector(`#tab-${CSS.escape(rawHref)}`) ||
            wrapper.querySelector(`#${CSS.escape(rawHref)}`);
        }
        if (!targetPanel && tabPanels[idx]) {
          targetPanel = tabPanels[idx];
        }

        tabPanels.forEach((panel) => {
          if (panel === targetPanel) {
            panel.style.display = "";
          } else {
            panel.style.display = "none";
          }
        });

        // Refrescar tooltips de Wowhead dentro del nuevo panel visible
        if (targetPanel) {
          hydrateWowheadItemCards(targetPanel, lang);
          try {
            if (window.$WowheadPower && typeof window.$WowheadPower.refreshLinks === "function") {
              window.$WowheadPower.refreshLinks();
            } else if (window.$WH && window.$WH.Tooltip && typeof window.$WH.Tooltip.refreshLinks === "function") {
              window.$WH.Tooltip.refreshLinks();
            }
          } catch (e) {}
        }
      });
    });
  });
}

function openArticleModal(articleId, source = 'auto') {
  const modal = document.getElementById('article-reader-modal');
  if (!modal) return;

  // Si el modal está cerrado, capturar la posición actual de scroll del usuario
  if (modal.classList.contains('hidden')) {
    previousScrollY = window.pageYOffset || document.documentElement.scrollTop || window.scrollY || 0;
  }

  currentOpenArticleId = articleId;
  currentOpenArticleSource = source;

  const lang = getActiveLanguage();
  const db = getNewsDatabase();

  // Priorizar búsqueda directa por ID exacto en la colección respectiva para evitar colisiones entre foros y artículos oficiales
  let article = null;
  if (source === 'blizzard' || articleId.startsWith('blizz-24')) {
    article = (db.blizzardNews || []).find(x => x.id === articleId);
  } else if (source === 'news' || articleId.startsWith('wh-')) {
    article = (db.recentNews || []).find(x => x.id === articleId);
  }

  if (!article) {
    const allArticles = [...(db.blizzardNews || []), ...(db.recentNews || []), ...(db.blueTracker || [])];
    const groupedArticles = typeof groupCanonicalNews === 'function' ? groupCanonicalNews(allArticles) : allArticles;
    article = allArticles.find(x => x.id === articleId) ||
              groupedArticles.find(x => x.id === articleId || (x.aliasIds && x.aliasIds.includes(articleId)));
  }

  if (!article) return;

  const tagEl = document.getElementById('article-modal-tag');
  const dateEl = document.getElementById('article-modal-date');
  const authorEl = document.getElementById('article-modal-author');
  const titleEl = document.getElementById('article-modal-title');
  const bodyEl = document.getElementById('article-modal-body');

  const titleText = resolveLocalized(article.title, lang);
  const contentText = (article.content && typeof article.content === 'object')
    ? (resolveLocalized(article.content, lang) || resolveLocalized(article.contentHtml, lang))
    : (resolveLocalized(article.contentHtml || article.content, lang) || (typeof article.contentHtml === 'string' ? article.contentHtml : ''));
  const summaryText = resolveLocalized(article.summary, lang);
  
  let dateText = resolveLocalized(article.date, lang) || 'Reciente';
  if (article.dateRaw) {
    if (typeof formatReadableDate === 'function') {
      dateText = formatReadableDate(article.dateRaw, lang);
    } else {
      dateText = article.dateRaw;
    }
  }
  // Si formatReadableDate retornó 'Invalid Date' debido a formato de texto en español (ej. '12 de septiembre de 2026')
  if (!dateText || dateText.includes('Invalid Date')) {
    const rawVal = article.dateRaw || '';
    const match = rawVal.match(/([0-9]{1,2})\s+de\s+([a-zA-Záéíóúñ]+)\s+de\s+([0-9]{4})/i);
    if (match) {
      const months = { enero: 0, febrero: 1, marzo: 2, abril: 3, mayo: 4, junio: 5, julio: 6, agosto: 7, septiembre: 8, setiembre: 8, octubre: 9, noviembre: 10, diciembre: 11 };
      const mNum = months[match[2].toLowerCase()];
      if (mNum !== undefined) {
        const parsed = new Date(parseInt(match[3]), mNum, parseInt(match[1]));
        dateText = parsed.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
      } else {
        dateText = rawVal;
      }
    } else {
      dateText = rawVal || 'Reciente';
    }
  }

  if (tagEl) {
    tagEl.innerText = article.category || article.tag || 'Noticia Oficial';
    tagEl.className = `text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${article.badgeColor || 'border-purple-500/50 bg-purple-950 text-purple-300'}`;
  }
  if (dateEl) dateEl.innerText = dateText;
  if (authorEl) authorEl.innerText = `${lang === 'en' ? 'By' : 'Por'} ${article.author || 'Blizzard Entertainment'}`;
  if (titleEl) titleEl.innerText = titleText;
  // Detectar si el contenido contiene un enlace a un artículo oficial completo en el portal de noticias de Blizzard
  let targetExternalUrl = article.originalUrl;
  let isBlogArticle = false;
  const blogUrlMatch = contentText ? contentText.match(/href="([^"]*worldofwarcraft\.com\/[^"]*news\/[^"]*)"/i) : null;
  if (blogUrlMatch && blogUrlMatch[1]) {
    targetExternalUrl = blogUrlMatch[1];
    isBlogArticle = true;
  }

  // Normalizar enlaces a foros de Blizzard para evitar el bug de redirección 404 de Blizzard
  if (targetExternalUrl && targetExternalUrl.includes('forums.blizzard.com')) {
    try {
      const parsedUrl = new URL(targetExternalUrl);
      const postLang = article.postLang || (lang === 'es' ? 'es' : 'en');
      // Capturar slug, topicId y número de post opcional sin importar la estructura previa
      const m = parsedUrl.pathname.match(/([a-z0-9-]+)\/(\d+)(?:\/(\d+))?$/i);
      if (m) {
        const slug = m[1];
        const topicId = m[2];
        const postNum = m[3] || '1';
        targetExternalUrl = `https://${parsedUrl.hostname}/${postLang}/wow/t/${slug}/${topicId}/${postNum}`;
      }
    } catch (e) {}
  }

  // Si no hay imagen de encabezado en el cuerpo y el artículo tiene imagen de portada, agregarla al inicio del cuerpo
  let finalHtml = contentText;
  if (article.imageUrl && !finalHtml.includes('<img')) {
    finalHtml = `<div class="w-full rounded-xl overflow-hidden mb-4 border border-wow-border bg-black/60 shadow-lg flex items-center justify-center p-1"><img src="${article.imageUrl}" alt="${titleText}" class="w-full max-h-[480px] h-auto object-contain rounded-lg mx-auto" /></div>` + finalHtml;
  }

  // Eliminar enlaces redundantes tipo "Ver artículo completo" del cuerpo para evitar duplicidad
  finalHtml = finalHtml.replace(/<p[^>]*>\s*<a\s+href="[^"]*worldofwarcraft\.com\/[^"]*news\/[^"]*"[^>]*>[\s\S]*?<\/a>\s*<\/p>/gi, '');
  finalHtml = finalHtml.replace(/<a\s+href="[^"]*worldofwarcraft\.com\/[^"]*news\/[^"]*"[^>]*>[\s\S]*?<\/a>/gi, '');

  // Si el artículo proviene de Wowhead o contiene estructura editorial de Wowhead, embellecer y limpiar contenedores vacíos
  if (finalHtml && (article.source === 'wowhead' || finalHtml.includes('entity-model-card') || finalHtml.includes('wh-center'))) {
    finalHtml = formatWowheadEditorialContent(finalHtml);
  }

  // Construir bloque de Resumen Rápido si existe en WOW_NEWS_AI_SUMMARIES
  const aiSummaryObj = getArticleAiSummary(article, lang);
  let tldrBlockHtml = '';
  if (aiSummaryObj && Array.isArray(aiSummaryObj.tldr) && aiSummaryObj.tldr.length > 0) {
    const tldrTitle = lang === 'en' ? 'Key Highlights' : 'Lo más importante';
    const tldrBadge = lang === 'en' ? 'Summary' : 'Resumen';
    const bulletsHtml = aiSummaryObj.tldr.map(pt => `
      <li class="flex items-start gap-2 text-xs sm:text-[13px] text-slate-200 leading-relaxed">
        <i class="fa-solid fa-bolt text-[11px] text-amber-400 mt-1 shrink-0"></i>
        <span>${pt}</span>
      </li>
    `).join('');
    tldrBlockHtml = `
      <div class="mb-5 p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-amber-950/35 via-purple-950/30 to-slate-900/60 border border-amber-500/40 shadow-lg space-y-2">
        <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-amber-500/20">
          <span class="text-xs font-bold text-amber-300 flex items-center gap-1.5 uppercase tracking-wide font-mono">
            <i class="fa-solid fa-wand-magic-sparkles text-amber-400"></i> ${tldrTitle}
          </span>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-200 font-bold">${tldrBadge}</span>
        </div>
        <ul class="space-y-1.5 pt-0.5">
          ${bulletsHtml}
        </ul>
      </div>
    `;
  }

  if (bodyEl) {
    bodyEl.innerHTML = tldrBlockHtml + (finalHtml || `<p class="text-slate-300 text-sm leading-relaxed">${summaryText}</p>`);
    hydrateWowheadItemCards(bodyEl, lang);
    initWowheadInteractiveWidgets(bodyEl, lang);
    setTimeout(() => {
      try {
        if (window.$WowheadPower && typeof window.$WowheadPower.refreshLinks === 'function') {
          window.$WowheadPower.refreshLinks();
        } else if (window.$WH && window.$WH.Tooltip && typeof window.$WH.Tooltip.refreshLinks === 'function') {
          window.$WH.Tooltip.refreshLinks();
        } else if (window.$WH && window.$WH.Tooltips && typeof window.$WH.Tooltips.refreshLinks === 'function') {
          window.$WH.Tooltips.refreshLinks();
        }
      } catch (e) {}
    }, 80);
  }

  // Configurar botón de enlace a la fuente oficial si existe originalUrl o targetExternalUrl
  const extLink = document.getElementById('article-modal-external-link');
  const extLabel = document.getElementById('article-modal-external-label');
  if (extLink) {
    if (targetExternalUrl) {
      extLink.href = targetExternalUrl;
      extLink.classList.remove('hidden');
      if (extLabel) {
        if (isBlogArticle) {
          extLabel.innerText = lang === 'en' ? 'Read Full Article on Blizzard' : 'Leer Artículo Completo en Blizzard';
        } else if (article.source === 'blizzard') {
          extLabel.innerText = lang === 'en' ? 'View Official Forum Thread' : 'Ver en Foro Oficial';
        } else if (article.source === 'wowhead') {
          extLabel.innerText = lang === 'en' ? 'View on Wowhead' : 'Ver en Wowhead';
        } else {
          extLabel.innerText = lang === 'en' ? 'Official Source' : 'Fuente Oficial';
        }
      }
    } else {
      extLink.classList.add('hidden');
    }
  }

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  // Renderizar tweets de Twitter/X si existen en el artículo
  if (bodyEl && bodyEl.querySelector('.twitter-tweet')) {
    if (window.twttr && window.twttr.widgets && typeof window.twttr.widgets.load === 'function') {
      window.twttr.widgets.load(bodyEl);
    } else {
      // Cargar el script oficial de Twitter/X bajo demanda si aún no está en la página
      const existingScript = document.getElementById('twitter-wjs');
      if (!existingScript) {
        const twScript = document.createElement('script');
        twScript.id = 'twitter-wjs';
        twScript.src = 'https://platform.twitter.com/widgets.js';
        twScript.async = true;
        twScript.charset = 'utf-8';
        twScript.onload = () => {
          if (window.twttr && window.twttr.widgets) {
            window.twttr.widgets.load(bodyEl);
          }
        };
        document.head.appendChild(twScript);
      }
    }
  }

  // Actualizar la URL con Query Parameter (?news=) para SEO en lugar de hash, y cambiar el Título / Meta Description
  try {
    const targetParam = `?news=${article.id}`;
    if (!window.location.search.includes(`news=${article.id}`)) {
      if (window.history && window.history.replaceState) {
        const urlBase = window.location.href.split('?')[0].split('#')[0];
        window.history.replaceState(null, '', urlBase + targetParam + window.location.hash);
      }
    }

    // Almacenar el título original para restaurarlo al cerrar
    if (!window.originalPageTitle) {
      window.originalPageTitle = document.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      window.originalPageMeta = metaDesc ? metaDesc.getAttribute('content') : '';
    }

    // Inyectar Título y Meta Description SEO del Artículo (priorizando seo_description generada por IA)
    const seoMetaText = (aiSummaryObj && aiSummaryObj.seo_description) ? aiSummaryObj.seo_description : (summaryText || titleText);
    document.title = `${titleText} | WoWTopGear`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', seoMetaText);

    // Registrar vista de la noticia en GoatCounter Analytics (/news/<id>)
    const trackNewsView = () => {
      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        window.goatcounter.count({
          path: `/news/${article.id}`,
          title: `${titleText} | WoWTopGear`
        });
      }
    };
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      trackNewsView();
    } else {
      setTimeout(trackNewsView, 1200);
    }

    // Inyectar Schema.org de NewsArticle dinámico
    let schemaEl = document.getElementById('dynamic-news-schema');
    if (!schemaEl) {
      schemaEl = document.createElement('script');
      schemaEl.type = 'application/ld+json';
      schemaEl.id = 'dynamic-news-schema';
      document.head.appendChild(schemaEl);
    }
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      "headline": titleText,
      "description": seoMetaText,
      "datePublished": article.dateRaw || new Date().toISOString(),
      "author": [{
          "@type": "Organization",
          "name": article.author || 'Blizzard Entertainment'
      }],
      "publisher": {
          "@type": "Organization",
          "name": "WoWTopGear",
          "url": "https://wowtopgear.app/"
      },
      "url": window.location.href
    };
    schemaEl.textContent = JSON.stringify(schemaData);
    
  } catch (e) {}

  // Si es un post de Blizzard y no tiene cuerpo completo, intentar traerlo discretamente en segundo plano sin bloquear ni mostrar spinners congelados
  const needsFullFetch = article.source === 'blizzard' && !article.hasFullContent && (article.postId || article.id);
  if (needsFullFetch) {
    const rawPostId = article.postId || (article.id && article.id.startsWith('blizz-') ? article.id.replace('blizz-', '') : null);
    if (rawPostId) {
      const postLangPrefix = (article.postLang === 'es') ? 'es' : 'en';
      const postJsonUrl = `https://${article.forumDomain || 'us.forums.blizzard.com'}/${postLangPrefix}/wow/posts/${rawPostId}.json`;
      
      (async () => {
        try {
          let fullData = null;
          try {
            const directRes = await fetch(postJsonUrl, { signal: AbortSignal.timeout(2500) });
            if (directRes.ok) fullData = await directRes.json();
          } catch (e) {}

          if (!fullData) {
            const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(postJsonUrl)}`;
            try {
              const proxyRes = await fetch(proxyUrl, { signal: AbortSignal.timeout(4500) });
              if (proxyRes.ok) fullData = await proxyRes.json();
            } catch (e) {}
          }

          if (!fullData) {
            const fallbackProxyUrl = `https://corsproxy.io/?url=${encodeURIComponent(postJsonUrl)}`;
            try {
              const fbRes = await fetch(fallbackProxyUrl, { signal: AbortSignal.timeout(4500) });
              if (fbRes.ok) fullData = await fbRes.json();
            } catch (e) {}
          }

          if (fullData && fullData.cooked) {
            const translatedCooked = typeof translateCookedContent === 'function' ? translateCookedContent(fullData.cooked) : fullData.cooked;
            article.content = {
              en: `<div class="blizzard-full-post space-y-4 text-xs sm:text-sm leading-relaxed">${fullData.cooked}</div>`,
              es: `<div class="blizzard-full-post space-y-4 text-xs sm:text-sm leading-relaxed">${translatedCooked}</div>`
            };
            article.hasFullContent = true;

            // Si el modal sigue abierto con este artículo, actualizarlo limpiamente
            if (currentOpenArticleId === articleId && !modal.classList.contains('hidden')) {
              let updatedHtml = resolveLocalized(article.content, lang) || fullData.cooked;
              const blogMatch = updatedHtml ? updatedHtml.match(/href="([^"]*worldofwarcraft\.com\/[^"]*news\/[^"]*)"/i) : null;
              if (blogMatch && blogMatch[1] && extLink && extLabel) {
                extLink.href = blogMatch[1];
                extLabel.innerText = lang === 'en' ? 'Read Full Article on Blizzard' : 'Leer Artículo Completo en Blizzard';
              }
              // Eliminar enlace redundante del cuerpo para dejar únicamente el botón de acción inferior
              updatedHtml = updatedHtml.replace(/<p[^>]*>\s*<a\s+href="[^"]*worldofwarcraft\.com\/[^"]*news\/[^"]*"[^>]*>[\s\S]*?<\/a>\s*<\/p>/gi, '');
              updatedHtml = updatedHtml.replace(/<a\s+href="[^"]*worldofwarcraft\.com\/[^"]*news\/[^"]*"[^>]*>[\s\S]*?<\/a>/gi, '');
              bodyEl.innerHTML = tldrBlockHtml + updatedHtml;
            }
          }
        } catch (err) {
          // Si falla o se demora, se mantiene intacto el resumen existente sin bloquear al usuario
        }
      })();
    }
  }
}

function shareCurrentArticle() {
  const lang = getActiveLanguage();
  const db = getNewsDatabase();
  const article = (db.blizzardNews || []).find(x => x.id === currentOpenArticleId) ||
                  (db.recentNews || []).find(x => x.id === currentOpenArticleId) ||
                  (db.blueTracker || []).find(x => x.id === currentOpenArticleId);

  if (!article) return;

  // Construir URL limpia
  let shareUrl = '';
  if (window.location.protocol === 'file:') {
    shareUrl = `${window.location.href.split('?')[0].split('#')[0]}?news=${article.id}`;
  } else {
    shareUrl = `${window.location.origin}${window.location.pathname}?news=${article.id}`;
  }

  const btnLabel = document.getElementById('btn-share-article-label');
  const btnShare = document.getElementById('btn-share-article');

  const showCopiedFeedback = () => {
    if (btnLabel) btnLabel.innerText = lang === 'en' ? 'Copied!' : '¡Copiado!';
    if (btnShare) {
      btnShare.classList.add('bg-emerald-950/80', 'border-emerald-500/60', 'text-emerald-300');
      btnShare.classList.remove('bg-purple-950/70', 'border-purple-500/40', 'text-purple-300');
    }
    setTimeout(() => {
      if (btnLabel) btnLabel.innerText = lang === 'en' ? 'Share' : 'Compartir';
      if (btnShare) {
        btnShare.classList.remove('bg-emerald-950/80', 'border-emerald-500/60', 'text-emerald-300');
        btnShare.classList.add('bg-purple-950/70', 'border-purple-500/40', 'text-purple-300');
      }
    }, 2200);
  };

  // Copiar directamente al portapapeles (evitando navigator.share de Chrome que crashea en file://)
  copyToClipboard(shareUrl, showCopiedFeedback);
}

function copyToClipboard(text, onSuccess) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(onSuccess).catch(() => {
      fallbackCopy(text, onSuccess);
    });
  } else {
    fallbackCopy(text, onSuccess);
  }
}

function fallbackCopy(text, onSuccess) {
  const input = document.createElement('input');
  input.value = text;
  document.body.appendChild(input);
  input.select();
  try {
    document.execCommand('copy');
    if (onSuccess) onSuccess();
  } catch (e) {}
  document.body.removeChild(input);
}

function closeArticleModal() {
  currentOpenArticleId = null;
  const modal = document.getElementById('article-reader-modal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';

  // Limpiar el parámetro de la URL si apuntaba a una noticia, y restaurar Título/Schema
  try {
    if (window.location.search && window.location.search.includes('news=')) {
      if (window.history && window.history.replaceState) {
        const urlObj = new URL(window.location.href);
        urlObj.searchParams.delete('news');
        window.history.replaceState(null, '', urlObj.toString());
      }
    }
    
    // Si la URL antigua tenía hash '#news-', también limpiarlo
    if (window.location.hash && window.location.hash.startsWith('#news-')) {
      if (window.history && window.history.replaceState) {
        const cleanUrl = window.location.href.split('#')[0];
        window.history.replaceState(null, '', cleanUrl);
      }
    }

    // Restaurar el Título y Meta Description original
    if (window.originalPageTitle) {
      document.title = window.originalPageTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', window.originalPageMeta);
    }

    // Limpiar Schema de Noticia
    const schemaEl = document.getElementById('dynamic-news-schema');
    if (schemaEl) schemaEl.remove();

  } catch (e) {}

  // Restaurar la posición de scroll exacta en la que estaba el usuario antes de abrir el modal
  if (typeof previousScrollY === 'number' && previousScrollY > 0) {
    window.scrollTo({
      top: previousScrollY,
      left: 0,
      behavior: 'instant'
    });
    // Respaldo en timeout para navegadores que procesan el desborde en el siguiente tick
    setTimeout(() => {
      window.scrollTo({
        top: previousScrollY,
        left: 0,
        behavior: 'instant'
      });
    }, 10);
  }
}

// Abrir artículo directo desde parámetro de URL (?news=blizz-123) o hash por retrocompatibilidad
function checkUrlParamForArticle() {
  const urlParams = new URLSearchParams(window.location.search);
  const newsId = urlParams.get('news');
  
  if (newsId) {
    setTimeout(() => {
      if (typeof openArticleModal === 'function') {
        openArticleModal(newsId);
      }
    }, 200);
    return;
  }

  // Fallback para hashes antiguos (#news-123)
  const hash = window.location.hash;
  if (hash && hash.startsWith('#news-')) {
    const articleId = hash.replace('#news-', '');
    setTimeout(() => {
      if (typeof openArticleModal === 'function') {
        openArticleModal(articleId);
      }
    }, 200);
  }
}

// Re-sincronizar el modal abierto al conmutar idioma
function refreshArticleModalLanguage() {
  if (currentOpenArticleId) {
    const modal = document.getElementById('article-reader-modal');
    if (modal && !modal.classList.contains('hidden')) {
      openArticleModal(currentOpenArticleId, currentOpenArticleSource);
    }
  }
}

// Escuchar cambios (botones Atrás/Adelante del navegador)
window.addEventListener('popstate', checkUrlParamForArticle);

// Al cargar la página, comprobar si viene con parámetro de noticia
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(checkUrlParamForArticle, 350);
  });
} else {
  setTimeout(checkUrlParamForArticle, 350);
}

// Cerrar con Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeArticleModal();
});

// Sincronizar Schema SEO al cambiar de idioma o al actualizar datos de noticias
window.addEventListener('languageChanged', () => {
  if (typeof injectNewsSeoSchema === 'function') injectNewsSeoSchema();
});
window.addEventListener('storage', (e) => {
  if (e.key === 'wow_custom_news_data' || e.key === 'wow_lang') {
    if (typeof injectNewsSeoSchema === 'function') injectNewsSeoSchema();
  }
});

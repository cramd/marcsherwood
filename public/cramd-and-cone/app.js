/* Cramd & Cone · Special Issue No. 042 — Interactive Web Magazine Controller */
const SPREADS = [{"id": "01", "file": "01-front-cover", "label": "Cover", "pages": "01", "title": "Front Cover \u2014 He Always Shows Up", "is_spread": false, "src": "assets/spreads/01-front-cover.webp", "w": 1100, "h": 1375}, {"id": "02-03", "file": "02-spread-02-03", "label": "02\u201303", "pages": "02\u201303", "title": "Special Delivery  //  The First Loop", "is_spread": true, "src": "assets/spreads/02-spread-02-03.webp", "w": 1920, "h": 1200}, {"id": "04-05", "file": "03-spread-04-05", "label": "04\u201305", "pages": "04\u201305", "title": "There It Is Again  //  Oh, That\u2019s Rib Day.", "is_spread": true, "src": "assets/spreads/03-spread-04-05.webp", "w": 1920, "h": 1200}, {"id": "06-07", "file": "04-spread-06-07", "label": "06\u201307", "pages": "06\u201307", "title": "The Crossing  //  Bear Insurance", "is_spread": true, "src": "assets/spreads/04-spread-06-07.webp", "w": 1920, "h": 1200}, {"id": "08-09", "file": "05-spread-08-09", "label": "08\u201309", "pages": "08\u201309", "title": "Cones with Cone  //  Out for a Rip", "is_spread": true, "src": "assets/spreads/05-spread-08-09.webp", "w": 1920, "h": 1200}, {"id": "10-11", "file": "06-spread-10-11", "label": "10\u201311", "pages": "10\u201311", "title": "Tylor and the Cyborg  //  Precision Cuts", "is_spread": true, "src": "assets/spreads/06-spread-10-11.webp", "w": 1920, "h": 1200}, {"id": "12-13", "file": "07-spread-12-13", "label": "12\u201313", "pages": "12\u201313", "title": "I Got the Bug by Getting Stung  //  I Wanted to Come Back", "is_spread": true, "src": "assets/spreads/07-spread-12-13.webp", "w": 1920, "h": 1200}, {"id": "14-15", "file": "08-spread-14-15", "label": "14\u201315", "pages": "14\u201315", "title": "1994 CR250 vs. 2027 EC300  //  From Marc, For Sean", "is_spread": true, "src": "assets/spreads/08-spread-14-15.webp", "w": 1920, "h": 1200}, {"id": "16", "file": "09-back-cover", "label": "Back", "pages": "16", "title": "Back Cover \u2014 Where Are We Riding Next?", "is_spread": false, "src": "assets/spreads/09-back-cover.webp", "w": 1100, "h": 1375}];
const PAGES = [{"id": "01", "label": "01", "pages": "01", "title": "Front Cover \u2014 He Always Shows Up", "src": "assets/pages/page-01.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "02", "label": "02", "pages": "02", "title": "From the Editor \u2014 Special Delivery", "src": "assets/pages/page-02.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "03", "label": "03", "pages": "03", "title": "Road Test \u2014 The First Loop", "src": "assets/pages/page-03.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "04", "label": "04", "pages": "04", "title": "Dirt \u2014 There It Is Again", "src": "assets/pages/page-04.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "05", "label": "05", "pages": "05", "title": "Crash Report \u2014 Oh, That\u2019s Rib Day.", "src": "assets/pages/page-05.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "06", "label": "06", "pages": "06", "title": "Touring \u2014 The Crossing", "src": "assets/pages/page-06.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "07", "label": "07", "pages": "07", "title": "Camping Gear \u2014 Bear Insurance", "src": "assets/pages/page-07.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "08", "label": "08", "pages": "08", "title": "Fuel Stop \u2014 Cones with Cone", "src": "assets/pages/page-08.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "09", "label": "09", "pages": "09", "title": "Local Rides \u2014 Out for a Rip", "src": "assets/pages/page-09.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "10", "label": "10", "pages": "10", "title": "Winter Testing \u2014 Tylor and the Cyborg", "src": "assets/pages/page-10.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "11", "label": "11", "pages": "11", "title": "Shop Talk \u2014 Precision Cuts", "src": "assets/pages/page-11.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "12", "label": "12", "pages": "12", "title": "Enduro \u2014 I Got the Bug by Getting Stung", "src": "assets/pages/page-12.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "13", "label": "13", "pages": "13", "title": "Enduro \u2014 I Wanted to Come Back", "src": "assets/pages/page-13.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "14", "label": "14", "pages": "14", "title": "Shootout \u2014 1994 CR250 vs. 2027 EC300", "src": "assets/pages/page-14.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "15", "label": "15", "pages": "15", "title": "From Marc \u2014 For Sean", "src": "assets/pages/page-15.webp", "w": 1100, "h": 1375, "is_spread": false}, {"id": "16", "label": "16", "pages": "16", "title": "Back Cover \u2014 Where Are We Riding Next?", "src": "assets/pages/page-16.webp", "w": 1100, "h": 1375, "is_spread": false}];

const state = {
  view: 'magazine',      // 'magazine' | 'article'
  magLayout: window.innerWidth < 760 ? 'single' : 'spread',
  idx: 0,
};

const magView = document.getElementById('magazineView');
const artView = document.getElementById('articleView');
const btnModeMag = document.getElementById('btnModeMag');
const btnModeArt = document.getElementById('btnModeArt');
const btnLayoutToggle = document.getElementById('btnLayoutToggle');
const btnContents = document.getElementById('btnContents');

const stageImg = document.getElementById('stageImg');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const pageBadge = document.getElementById('pageBadge');
const pageTitle = document.getElementById('pageTitle');
const filmstrip = document.getElementById('filmstrip');

const tocDialog = document.getElementById('tocDialog');
const tocList = document.getElementById('tocList');
const zoomDialog = document.getElementById('zoomDialog');
const zoomImg = document.getElementById('zoomImg');

function activeList() {
  return state.magLayout === 'spread' ? SPREADS : PAGES;
}

function syncHash() {
  const list = activeList();
  const item = list[state.idx];
  const hash = state.view === 'article'
    ? '#read'
    : `#p=${item.id}&l=${state.magLayout}`;
  if (location.hash !== hash) {
    history.replaceState(null, '', hash);
  }
}

let pendingAnchor = null;

function parseHash() {
  const h = location.hash;
  if (h === '#read') {
    state.view = 'article';
    return;
  }
  if (h.startsWith('#article-')) {
    state.view = 'article';
    pendingAnchor = h.slice(1);
    return;
  }
  if (h.startsWith('#p=')) {
    const params = new URLSearchParams(h.slice(1));
    const l = params.get('l');
    if (l === 'spread' || l === 'single') state.magLayout = l;
    const p = params.get('p');
    const found = activeList().findIndex((x) => x.id === p);
    if (found >= 0) state.idx = found;
  }
}

function preloadAdjacent() {
  const list = activeList();
  [state.idx - 1, state.idx + 1].forEach((i) => {
    if (i >= 0 && i < list.length) {
      const img = new Image();
      img.src = list[i].src;
    }
  });
}

function renderMagazine(animate = false) {
  const list = activeList();
  state.idx = Math.max(0, Math.min(list.length - 1, state.idx));
  const item = list[state.idx];

  const applySrc = () => {
    stageImg.src = item.src;
    stageImg.width = item.w;
    stageImg.height = item.h;
    stageImg.alt = item.title;
    stageImg.classList.remove('is-turning');
  };

  if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stageImg.classList.add('is-turning');
    setTimeout(applySrc, 90);
  } else {
    applySrc();
  }

  pageBadge.textContent = 'P. ' + item.pages;
  pageTitle.textContent = item.title;
  btnPrev.disabled = state.idx === 0;
  btnNext.disabled = state.idx === list.length - 1;
  btnLayoutToggle.textContent = state.magLayout === 'spread' ? '1-Page Flip' : '2-Page Spreads';

  // Filmstrip thumbnails
  filmstrip.innerHTML = '';
  list.forEach((it, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'thumb-btn' + (i === state.idx ? ' is-active' : '');
    b.setAttribute('aria-label', 'Jump to ' + it.title);
    b.innerHTML = `<img src="${it.src}" alt="" loading="lazy" /><span>${it.label}</span>`;
    b.onclick = () => { state.idx = i; renderMagazine(true); };
    filmstrip.appendChild(b);
  });

  const activeThumb = filmstrip.querySelector('.is-active');
  if (activeThumb) activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

  preloadAdjacent();
  syncHash();
}

function renderView() {
  const isMag = state.view === 'magazine';
  magView.hidden = !isMag;
  artView.hidden = isMag;
  btnModeMag.classList.toggle('is-active', isMag);
  btnModeArt.classList.toggle('is-active', !isMag);
  btnLayoutToggle.hidden = !isMag;
  if (isMag) {
    renderMagazine(false);
  } else if (pendingAnchor) {
    const target = document.getElementById(pendingAnchor);
    pendingAnchor = null;
    if (target) target.scrollIntoView({ behavior: 'instant' });
  } else {
    syncHash();
  }
}

function buildContentsDialog() {
  tocList.innerHTML = '';
  SPREADS.forEach((sp, i) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `<span class="pg">${sp.pages}</span><span>${sp.title}</span>`;
    b.onclick = () => {
      tocDialog.close();
      if (state.view === 'magazine') {
        if (state.magLayout === 'spread') {
          state.idx = i;
        } else {
          const firstPg = parseInt(sp.pages.split('–')[0], 10) - 1;
          state.idx = Math.max(0, firstPg);
        }
        renderMagazine(true);
      } else {
        const firstPg = sp.pages.split('–')[0].padStart(2, '0');
        const target = document.getElementById('article-p' + firstPg);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    };
    li.appendChild(b);
    tocList.appendChild(li);
  });
}

btnModeMag.onclick = () => { state.view = 'magazine'; renderView(); };
btnModeArt.onclick = () => { state.view = 'article'; renderView(); window.scrollTo({ top: 0 }); };
btnLayoutToggle.onclick = () => {
  const curPages = activeList()[state.idx].pages;
  const firstPg = parseInt(curPages.split('–')[0], 10);
  state.magLayout = state.magLayout === 'spread' ? 'single' : 'spread';
  if (state.magLayout === 'single') {
    state.idx = Math.max(0, firstPg - 1);
  } else {
    state.idx = firstPg === 1 ? 0 : (firstPg === 16 ? SPREADS.length - 1 : Math.floor(firstPg / 2));
  }
  renderMagazine(false);
};

btnPrev.onclick = () => { if (state.idx > 0) { state.idx--; renderMagazine(true); } };
btnNext.onclick = () => { if (state.idx < activeList().length - 1) { state.idx++; renderMagazine(true); } };
btnContents.onclick = () => tocDialog.showModal();

stageImg.onclick = () => {
  const item = activeList()[state.idx];
  zoomImg.src = item.src;
  zoomImg.alt = item.title;
  zoomDialog.showModal();
};

// Click backdrop to close native <dialog>
[tocDialog, zoomDialog].forEach((dlg) => {
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
});

// Keyboard navigation
window.addEventListener('keydown', (e) => {
  if (tocDialog.open || zoomDialog.open) return;
  if (e.key.toLowerCase() === 'c') { tocDialog.showModal(); return; }
  if (e.key.toLowerCase() === 'm') {
    state.view = state.view === 'magazine' ? 'article' : 'magazine';
    renderView();
    return;
  }
  if (state.view !== 'magazine') return;
  if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); btnNext.click(); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); btnPrev.click(); }
  else if (e.key === 'Home') { state.idx = 0; renderMagazine(true); }
  else if (e.key === 'End') { state.idx = activeList().length - 1; renderMagazine(true); }
  else if (e.key.toLowerCase() === 'z') { stageImg.click(); }
});

// Touch swipe support on flipbook stage
let touchStartX = null;
const stageWrap = document.getElementById('stageWrap');
stageWrap.addEventListener('touchstart', (e) => {
  if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
}, { passive: true });
stageWrap.addEventListener('touchend', (e) => {
  if (touchStartX === null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  touchStartX = null;
  if (Math.abs(dx) > 45) {
    if (dx < 0) btnNext.click();
    else btnPrev.click();
  }
}, { passive: true });

buildContentsDialog();
parseHash();
renderView();

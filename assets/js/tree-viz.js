/* ===== Arbre généalogique visuel, pannable / zoomable, repliable =====
   Deux modes :
   - "asc"  : ascendance (pedigree) — racine EN BAS, parents au-dessus (modèle modelegenealogique.fr)
   - "desc" : descendance — racine EN HAUT, enfants en dessous                */
window.TreeViz = (function () {
  const NODE_W = 215, NODE_H = 56, GAP_X = 30, GAP_Y = 60;
  let mode = 'asc';                 // 'asc' | 'desc'
  let rootId = 'herve';             // personne racine (asc) ou racine famille (desc)
  let svg, gView, gEdges, gNodes;
  let pan = { x: 40, y: 40 }, zoom = 1;
  let filtre = '', ligneOnly = false;
  let visible = true;
  let firstRender = true;
  const collapsed = new Set();

  const ligneSet = new Set();
  (function () {
    let cur = PERSONNES_INDEX['herve'];
    while (cur) { ligneSet.add(cur.id); cur = cur.pere ? PERSONNES_INDEX[cur.pere] : null; }
  })();

  function childrenOf(p) { return (p.enfants || []).map(id => PERSONNES_INDEX[id]).filter(Boolean); }
  function parentsOf(p) {
    return [p.pere, p.mere].filter(Boolean).map(id => PERSONNES_INDEX[id]).filter(Boolean);
  }
  function linksOf(p) { return mode === 'asc' ? parentsOf(p) : childrenOf(p); }
  function hasLinks(p) { return linksOf(p).length > 0; }
  function visibleLinks(p) { return collapsed.has(p.id) ? [] : linksOf(p); }

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function trunc(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  /* layout commun : tidy tree sur les liens du mode courant.
     asc : profondeur = niveau d'ascendance (0 = racine), rendu avec la racine EN BAS.
     desc : profondeur = génération, racine EN HAUT. */
  function layout() {
    const all = [];
    let maxDepth = 0;
    if (mode === 'asc') {
      /* ascendance : le parent de la lignée directe reste dans la même colonne X
         (la lignée monte tout droit), le conjoint part à droite */
      (function place(node, depth, x) {
        node._depth = depth;
        node._x = x;
        maxDepth = Math.max(maxDepth, depth);
        all.push(node);
        const links = visibleLinks(node)
          .slice()
          .sort((a, b) => (ligneSet.has(b.id) ? 1 : 0) - (ligneSet.has(a.id) ? 1 : 0));
        let k = 0;
        links.forEach((c, i) => {
          const direct = i === 0 && ligneSet.has(c.id);
          const cx = direct ? x : x + (++k) * (NODE_W + GAP_X);
          place(c, depth + 1, cx);
        });
      })(PERSONNES_INDEX[rootId], 0, 0);
    } else {
      /* descendance : tidy classique, parent centré sur ses enfants */
      let nextSlot = 0;
      (function place(node, depth) {
        const ch = visibleLinks(node);
        node._depth = depth;
        maxDepth = Math.max(maxDepth, depth);
        if (!ch.length) node._slot = nextSlot++;
        else {
          ch.forEach(c => place(c, depth + 1));
          node._slot = (ch[0]._slot + ch[ch.length - 1]._slot) / 2;
        }
        node._x = node._slot * (NODE_W + GAP_X);
        all.push(node);
      })(PERSONNES_INDEX[rootId], 0);
    }
    all.forEach(n => { n._maxDepth = maxDepth; });
    return all;
  }

  function px(n) { return n._x !== undefined ? n._x : n._slot * (NODE_W + GAP_X); }
  function py(n) {
    return mode === 'asc'
      ? (n._maxDepth - n._depth) * (NODE_H + GAP_Y)   // asc : racine en bas
      : n._depth * (NODE_H + GAP_Y);                   // desc : racine en haut
  }

  function applyTransform() {
    gView.setAttribute('transform', `translate(${pan.x},${pan.y}) scale(${zoom})`);
  }

  function render() {
    const nodes = layout();
    const root = PERSONNES_INDEX[rootId];
    const maxX = Math.max(...nodes.map(n => px(n)));
    const maxY = Math.max(...nodes.map(n => py(n)));
    const treeW = maxX + NODE_W + 120;
    const treeH = maxY + NODE_H + 120;

    /* arêtes : connecteur coude entre le nœud et chacun de ses liens */
    let edges = '';
    nodes.forEach(n => {
      visibleLinks(n).forEach(c => {
        const x1 = px(n) + NODE_W / 2, y1 = mode === 'asc' ? py(n) : py(n) + NODE_H;
        const x2 = px(c) + NODE_W / 2, y2 = mode === 'asc' ? py(c) + NODE_H : py(c);
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        edges += `<path class="tedge" d="M ${x1} ${y1} ${mode === 'asc' ? 'V' : 'H'} ${mode === 'asc' ? my : mx} ${mode === 'asc' ? 'H' : 'V'} ${mode === 'asc' ? x2 : mx} ${mode === 'asc' ? y2 : my} ${mode === 'asc' ? '' : `V ${y2}`}"/>`;
      });
    });
    gEdges.innerHTML = edges;

    gNodes.innerHTML = nodes.map(n => {
      const x = px(n), y = py(n);
      const direct = n.ligneDirecte || ligneSet.has(n.id);
      const hay = (n.nom + ' ' + (n.dates || '')).toLowerCase();
      const match = filtre && hay.includes(filtre);
      const dim = (ligneOnly && !direct) || (filtre && !match);
      const kids = hasLinks(n);
      const isCol = collapsed.has(n.id);
      const badge = kids
        ? `<g class="tbadge" data-id="${n.id}" transform="translate(${NODE_W - 4},${mode === 'asc' ? 4 : NODE_H - 4})">
             <circle r="11"/><text y="4">${isCol ? '+' : '−'}</text>
             <title>${isCol ? 'Déplier' : 'Replier'}</title>
           </g>` : '';
      return `<g class="tnode${direct ? ' direct' : ''}${match ? ' match' : ''}${dim ? ' dim' : ''}" data-id="${n.id}" transform="translate(${x},${y})">
        <rect width="${NODE_W}" height="${NODE_H}" rx="9"/>
        <text class="tname" x="12" y="23">${esc(trunc(n.nom, 25))}</text>
        <text class="tdates" x="12" y="43">${esc(trunc((n.dates || '') + (n.sosa ? ' · Sosa ' + n.sosa : ''), 32))}</text>
        ${badge}
        <title>${esc(n.nom)} — ${esc(n.dates || '')}</title>
      </g>`;
    }).join('');

    const rect = svg.getBoundingClientRect();
    if (rect.width > 50 && firstRender) {
      if (mode === 'asc') {
        zoom = 0.8;
        const visibleH = Math.min(rect.height, (window.innerHeight || 900) - rect.top);
        pan.x = rect.width / 2 - (px(root) + NODE_W / 2) * zoom;  // racine centrée horizontalement
        pan.y = visibleH - 50 - py(root) * zoom;                     // racine EN BAS de la zone visible
      } else {
        zoom = 0.8;
        pan.x = 30;
        pan.y = 30;
      }
      firstRender = false;
      applyTransform();
    } else if (rect.width > 50) {
      applyTransform();
    }
  }

  /* ----- pan & zoom ----- */
  let drag = null;
  function onPointerDown(evt) {
    drag = { x: evt.clientX, y: evt.clientY, panX: pan.x, panY: pan.y, moved: 0 };
    try { svg.setPointerCapture(evt.pointerId); } catch (e) {}
  }
  function onPointerMove(evt) {
    if (!drag) return;
    const dx = evt.clientX - drag.x, dy = evt.clientY - drag.y;
    drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(dy));
    pan.x = drag.panX + dx; pan.y = drag.panY + dy;
    applyTransform();
  }
  function onPointerUp(evt) {
    if (drag && drag.moved < 6) {
      const el = document.elementFromPoint(evt.clientX, evt.clientY);
      if (!el || !el.closest) { drag = null; return; }
      const badge = el.closest('.tbadge');
      if (badge) {
        const id = badge.getAttribute('data-id');
        if (collapsed.has(id)) collapsed.delete(id); else collapsed.add(id);
        render();
      } else {
        const node = el.closest('.tnode');
        if (node) { const id = node.getAttribute('data-id'); if (id) ouvrirFiche(id); }
      }
    }
    drag = null;
  }
  function onWheel(evt) {
    evt.preventDefault();
    const r = svg.getBoundingClientRect();
    const cx = evt.clientX - r.left, cy = evt.clientY - r.top;
    const f = evt.deltaY < 0 ? 1.12 : 1 / 1.12;
    const nz = Math.min(2.5, Math.max(0.08, zoom * f));
    pan.x = cx - (cx - pan.x) * (nz / zoom);
    pan.y = cy - (cy - pan.y) * (nz / zoom);
    zoom = nz;
    applyTransform();
  }
  const touches = new Map();
  function onTouchStart(evt) {
    for (const t of evt.changedTouches) touches.set(t.identifier, { x: t.clientX, y: t.clientY });
    if (touches.size === 2) {
      const a = [...touches.values()];
      drag = { pinch: true, d0: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), zoom0: zoom, panX: pan.x, panY: pan.y, cx: (a[0].x + a[1].x) / 2, cy: (a[0].y + a[1].y) / 2 };
    }
  }
  function onTouchMove(evt) {
    if (drag && drag.pinch && touches.size === 2) {
      for (const t of evt.changedTouches) touches.set(t.identifier, { x: t.clientX, y: t.clientY });
      const a = [...touches.values()];
      const d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
      const nz = Math.min(2.5, Math.max(0.08, drag.zoom0 * (d / drag.d0)));
      const r = svg.getBoundingClientRect();
      const cx = drag.cx - r.left, cy = drag.cy - r.top;
      pan.x = cx - (cx - drag.panX) * (nz / drag.zoom0);
      pan.y = cy - (cy - drag.panY) * (nz / drag.zoom0);
      zoom = nz;
      applyTransform();
      evt.preventDefault();
    }
  }
  function onTouchEnd(evt) { for (const t of evt.changedTouches) touches.delete(t.identifier); if (touches.size < 2 && drag) drag = null; }

  function zoomBy(f) {
    const r = svg.getBoundingClientRect();
    const cx = r.width / 2, cy = r.height / 2;
    const nz = Math.min(2.5, Math.max(0.08, zoom * f));
    pan.x = cx - (cx - pan.x) * (nz / zoom);
    pan.y = cy - (cy - pan.y) * (nz / zoom);
    zoom = nz;
    applyTransform();
  }
  function reset() {
    const nodes = layout();
    const maxX = Math.max(...nodes.map(n => px(n)));
    const maxY = Math.max(...nodes.map(n => py(n)));
    const treeW = maxX + NODE_W + 120;
    const treeH = maxY + NODE_H + 120;
    const rect = svg.getBoundingClientRect();
    zoom = Math.min(1, (rect.width - 40) / treeW, (rect.height - 40) / treeH);
    if (!isFinite(zoom) || zoom <= 0.02) zoom = 0.02;
    pan.x = (rect.width - treeW * zoom) / 2;
    pan.y = (rect.height - treeH * zoom) / 2;
    applyTransform();
  }
  function expandAll() { collapsed.clear(); render(); }
  function collapseBranches() {
    collapsed.clear();
    PERSONNES.forEach(p => { if (hasLinks(p) && !ligneSet.has(p.id)) collapsed.add(p.id); });
    render();
  }

  function init() {
    svg = document.getElementById('tree-svg');
    if (!svg) return;
    if (mode === 'desc') PERSONNES.forEach(p => { if (hasLinks(p) && !ligneSet.has(p.id)) collapsed.add(p.id); });
    svg.innerHTML = `<g id="tree-view"><g id="tree-edges"></g><g id="tree-nodes"></g></g>`;
    gView = svg.querySelector('#tree-view');
    gEdges = svg.querySelector('#tree-edges');
    gNodes = svg.querySelector('#tree-nodes');
    svg.addEventListener('pointerdown', onPointerDown);
    svg.addEventListener('pointermove', onPointerMove);
    svg.addEventListener('pointerup', onPointerUp);
    svg.addEventListener('wheel', onWheel, { passive: false });
    svg.addEventListener('touchstart', onTouchStart, { passive: true });
    svg.addEventListener('touchmove', onTouchMove, { passive: false });
    svg.addEventListener('touchend', onTouchEnd);
    document.getElementById('zoom-in').addEventListener('click', () => zoomBy(1.25));
    document.getElementById('zoom-out').addEventListener('click', () => zoomBy(1 / 1.25));
    document.getElementById('zoom-reset').addEventListener('click', reset);
    const bExp = document.getElementById('zoom-expand'); if (bExp) bExp.addEventListener('click', expandAll);
    const bCol = document.getElementById('zoom-collapse'); if (bCol) bCol.addEventListener('click', collapseBranches);
    window.addEventListener('resize', () => { if (visible) render(); });
    render();
  }

  return {
    init,
    setMode(m, id) { mode = m; if (id) rootId = id; firstRender = true; collapsed.clear(); if (mode === 'desc') PERSONNES.forEach(p => { if (hasLinks(p) && !ligneSet.has(p.id)) collapsed.add(p.id); }); render(); },
    setRoot(id) { rootId = id; firstRender = true; render(); },
    refresh(opts) { filtre = opts.filtre || ''; ligneOnly = opts.ligneOnly; render(); },
    setVisible(v) { visible = v; if (v) render(); },
    count() { return layout().length; }
  };
})();

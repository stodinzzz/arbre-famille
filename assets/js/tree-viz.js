/* ===== Arbre visuel horizontal, repliable, pannable / zoomable ===== */
window.TreeViz = (function () {
  const NODE_W = 215, NODE_H = 56, GAP_X = 60, GAP_Y = 26; // GAP_X large = respiratoire entre générations
  let rootId = 'pierre1385';
  let svg, gView, gEdges, gNodes;
  let pan = { x: 40, y: 40 }, zoom = 1;
  let filtre = '', ligneOnly = false;
  let visible = true;
  let firstRender = true;
  const collapsed = new Set();

  /* lignée directe = ascendants de Hervé + Hervé */
  const ligneSet = new Set();
  (function () {
    let cur = PERSONNES_INDEX['herve'];
    while (cur) { ligneSet.add(cur.id); cur = cur.pere ? PERSONNES_INDEX[cur.pere] : null; }
  })();

  function childrenOf(p) { return (p.enfants || []).map(id => PERSONNES_INDEX[id]).filter(Boolean); }
  function hasChildren(p) { return childrenOf(p).length > 0; }
  function visibleChildren(p) { return collapsed.has(p.id) ? [] : childrenOf(p); }

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function trunc(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  /* disposition horizontale : profondeur -> colonne X, feuilles -> lignes Y */
  function layout() {
    let nextRow = 0;
    const all = [];
    (function place(node, depth) {
      const ch = visibleChildren(node);
      node._depth = depth;
      if (!ch.length) node._row = nextRow++;
      else {
        ch.forEach(c => place(c, depth + 1));
        node._row = (ch[0]._row + ch[ch.length - 1]._row) / 2;
      }
      all.push(node);
    })(PERSONNES_INDEX[rootId], 0);
    return all;
  }

  function px(n) { return n._depth * (NODE_W + GAP_X); }
  function py(n) { return n._row * (NODE_H + GAP_Y); }

  function applyTransform() {
    gView.setAttribute('transform', `translate(${pan.x},${pan.y}) scale(${zoom})`);
  }

  function render() {
    const nodes = layout();
    const root = PERSONNES_INDEX[rootId];
    const maxX = Math.max(...nodes.map(n => n._depth));
    const maxR = Math.max(...nodes.map(n => n._row));
    const treeW = maxX * (NODE_W + GAP_X) + NODE_W + 120;
    const treeH = maxR * (NODE_H + GAP_Y) + NODE_H + 120;

    /* arêtes : sortie droite du parent -> entrée gauche de l'enfant, coude au milieu */
    let edges = '';
    nodes.forEach(n => {
      visibleChildren(n).forEach(c => {
        const x1 = px(n) + NODE_W, y1 = py(n) + NODE_H / 2;
        const x2 = px(c), y2 = py(c) + NODE_H / 2;
        const mx = (x1 + x2) / 2;
        edges += `<path class="tedge" d="M ${x1} ${y1} H ${mx} V ${y2} H ${x2}"/>`;
      });
    });
    gEdges.innerHTML = edges;

    /* nœuds */
    gNodes.innerHTML = nodes.map(n => {
      const x = px(n), y = py(n);
      const direct = n.ligneDirecte || ligneSet.has(n.id);
      const hay = (n.nom + ' ' + (n.dates || '')).toLowerCase();
      const match = filtre && hay.includes(filtre);
      const dim = (ligneOnly && !direct) || (filtre && !match);
      const kids = hasChildren(n);
      const isCol = collapsed.has(n.id);
      const badge = kids
        ? `<g class="tbadge" data-id="${n.id}" transform="translate(${NODE_W - 4},${NODE_H / 2})">
             <circle r="11"/><text y="4">${isCol ? '+' : '−'}</text>
             <title>${isCol ? 'Déplier' : 'Replier'} les enfants de ${esc(n.nom)}</title>
           </g>` : '';
      return `<g class="tnode${direct ? ' direct' : ''}${match ? ' match' : ''}${dim ? ' dim' : ''}" data-id="${n.id}" transform="translate(${x},${y})">
        <rect width="${NODE_W}" height="${NODE_H}" rx="9"/>
        <text class="tname" x="12" y="23">${esc(trunc(n.nom, 25))}</text>
        <text class="tdates" x="12" y="43">${esc(trunc((n.dates || '') + (n.sosa ? ' · Sosa ' + n.sosa : ''), 32))}</text>
        ${badge}
        <title>${esc(n.nom)} — ${esc(n.dates || '')}${kids ? ' — cliquez sur +/− pour ' + (isCol ? 'déplier' : 'replier') : ''}</title>
      </g>`;
    }).join('');

    /* vue initiale : racine à gauche, centrée verticalement, zoom lisible */
    const rect = svg.getBoundingClientRect();
    if (rect.width > 50 && firstRender) {
      zoom = 0.8;
      pan.x = 30;
      pan.y = rect.height / 2 - (root._row * (NODE_H + GAP_Y) + NODE_H / 2) * zoom;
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
  /* pinch tactile */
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
    const maxX = Math.max(...nodes.map(n => n._depth));
    const maxR = Math.max(...nodes.map(n => n._row));
    const treeW = maxX * (NODE_W + GAP_X) + NODE_W + 120;
    const treeH = maxR * (NODE_H + GAP_Y) + NODE_H + 120;
    const rect = svg.getBoundingClientRect();
    zoom = Math.min(1, (rect.width - 40) / treeW, (rect.height - 40) / treeH);
    if (!isFinite(zoom) || zoom <= 0.02) zoom = 0.02;
    pan.x = (rect.width - treeW * zoom) / 2;
    pan.y = (rect.height - treeH * zoom) / 2;
    applyTransform();
  }
  function expandAll() { collapsed.clear(); render(); }
  function collapseBranches() {
    /* replie tout sauf la lignée directe */
    collapsed.clear();
    PERSONNES.forEach(p => { if (hasChildren(p) && !ligneSet.has(p.id)) collapsed.add(p.id); });
    render();
  }

  function init() {
    svg = document.getElementById('tree-svg');
    if (!svg) return;
    /* repli par défaut : tout sauf la lignée directe */
    PERSONNES.forEach(p => { if (hasChildren(p) && !ligneSet.has(p.id)) collapsed.add(p.id); });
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
    const bExp = document.getElementById('zoom-expand');
    if (bExp) bExp.addEventListener('click', expandAll);
    const bCol = document.getElementById('zoom-collapse');
    if (bCol) bCol.addEventListener('click', collapseBranches);
    window.addEventListener('resize', () => { if (visible) render(); });
    render();
  }

  return {
    init,
    setRoot(id) { rootId = id; firstRender = true; render(); },
    refresh(opts) { filtre = opts.filtre || ''; ligneOnly = opts.ligneOnly; render(); },
    setVisible(v) { visible = v; if (v) render(); },
    count() { return layout().length; }
  };
})();

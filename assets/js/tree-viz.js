/* ===== Arbre visuel pannable / zoomable (SVG + pan/zoom) ===== */
window.TreeViz = (function () {
  const NODE_W = 210, NODE_H = 58, GAP_X = 30, GAP_Y = 100;
  let rootId = 'pierre1385';
  let svg, gView, gEdges, gNodes;
  let pan = { x: 60, y: 40 }, zoom = 1;
  let filtre = '', ligneOnly = false;
  let visible = true;
  let firstRender = true;

  /* lignée directe = ascendants de Hervé + Hervé */
  const ligneSet = new Set();
  (function () {
    let cur = PERSONNES_INDEX['herve'];
    while (cur) { ligneSet.add(cur.id); if (cur.pere) cur = PERSONNES_INDEX[cur.pere]; else break; }
  })();

  function childrenOf(p) { return (p.enfants || []).map(id => PERSONNES_INDEX[id]).filter(Boolean); }

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function trunc(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  function layout() {
    let nextX = 0;
    const all = [];
    (function place(node, depth) {
      const ch = childrenOf(node);
      node._depth = depth;
      if (!ch.length) node._x = nextX++;
      else { ch.forEach(c => place(c, depth + 1)); node._x = (ch[0]._x + ch[ch.length - 1]._x) / 2; }
      all.push(node);
    })(PERSONNES_INDEX[rootId], 0);
    return all;
  }

  function applyTransform() {
    gView.setAttribute('transform', `translate(${pan.x},${pan.y}) scale(${zoom})`);
  }

  function render() {
    const nodes = layout();
    const maxX = Math.max(...nodes.map(n => n._x));
    const maxD = Math.max(...nodes.map(n => n._depth));
    const treeW = maxX * (NODE_W + GAP_X) + NODE_W + 100;
    const treeH = maxD * (NODE_H + GAP_Y) + NODE_H + 100;

    /* arêtes (coude) */
    let edges = '';
    nodes.forEach(n => {
      childrenOf(n).forEach(c => {
        const x1 = n._x * (NODE_W + GAP_X) + NODE_W / 2, y1 = n._depth * (NODE_H + GAP_Y) + NODE_H;
        const x2 = c._x * (NODE_W + GAP_X) + NODE_W / 2, y2 = c._depth * (NODE_H + GAP_Y);
        const my = (y1 + y2) / 2;
        edges += `<path class="tedge" d="M ${x1} ${y1} V ${my} H ${x2} V ${y2}"/>`;
      });
    });
    gEdges.innerHTML = edges;

    /* nœuds */
    gNodes.innerHTML = nodes.map(n => {
      const x = n._x * (NODE_W + GAP_X), y = n._depth * (NODE_H + GAP_Y);
      const direct = n.ligneDirecte || ligneSet.has(n.id);
      const hay = (n.nom + ' ' + (n.dates || '')).toLowerCase();
      const match = filtre && hay.includes(filtre);
      const dim = (ligneOnly && !direct) || (filtre && !match);
      return `<g class="tnode${direct ? ' direct' : ''}${match ? ' match' : ''}${dim ? ' dim' : ''}" data-id="${n.id}" transform="translate(${x},${y})">
        <rect width="${NODE_W}" height="${NODE_H}" rx="9"/>
        <text class="tname" x="12" y="24">${esc(trunc(n.nom, 26))}</text>
        <text class="tdates" x="12" y="44">${esc(trunc((n.dates || '') + (n.sosa ? ' · Sosa ' + n.sosa : ''), 30))}</text>
        <title>${esc(n.nom)} — ${esc(n.dates || '')}</title>
      </g>`;
    }).join('');

    /* vue initiale : zoom lisible centré sur la racine (le bouton ⤢ cadre tout l'arbre) */
    const rect = svg.getBoundingClientRect();
    if (rect.width > 50 && firstRender) {
      const root = PERSONNES_INDEX[rootId];
      const rootX = (root._x || 0) * (NODE_W + GAP_X) + NODE_W / 2;
      zoom = 0.85;
      pan.x = rect.width / 2 - rootX * zoom;
      pan.y = 30;
      firstRender = false;
      applyTransform();
    } else if (rect.width > 50) {
      applyTransform();
    }
  }

  /* ----- pan & zoom ----- */
  let drag = null;
  function svgPoint(evt) {
    const r = svg.getBoundingClientRect();
    return { x: evt.clientX - r.left, y: evt.clientY - r.top };
  }
  function onPointerDown(evt) {
    drag = { x: evt.clientX, y: evt.clientY, panX: pan.x, panY: pan.y, moved: 0 };
    try { svg.setPointerCapture(evt.pointerId); } catch (e) { /* capture indisponible (synthétique) */ }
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
      /* cible au relâchement (fiable même avec pointer capture sur le svg) */
      const el = document.elementFromPoint(evt.clientX, evt.clientY);
      const node = el && el.closest ? el.closest('.tnode') : null;
      if (node) {
        const id = node.getAttribute('data-id');
        if (id) ouvrirFiche(id);
      }
    }
    drag = null;
  }
  function onWheel(evt) {
    evt.preventDefault();
    const p = svgPoint(evt);
    const f = evt.deltaY < 0 ? 1.12 : 1 / 1.12;
    const nz = Math.min(2.5, Math.max(0.08, zoom * f));
    pan.x = p.x - (p.x - pan.x) * (nz / zoom);
    pan.y = p.y - (p.y - pan.y) * (nz / zoom);
    zoom = nz;
    applyTransform();
  }
  /* pinch tactile (2 doigts) */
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
    /* recadre tout l'arbre dans la fenêtre */
    const nodes = layout();
    const maxX = Math.max(...nodes.map(n => n._x));
    const maxD = Math.max(...nodes.map(n => n._depth));
    const treeW = maxX * (NODE_W + GAP_X) + NODE_W + 100;
    const treeH = maxD * (NODE_H + GAP_Y) + NODE_H + 100;
    const rect = svg.getBoundingClientRect();
    zoom = Math.min(1, (rect.width - 40) / treeW, (rect.height - 40) / treeH);
    if (!isFinite(zoom) || zoom <= 0.02) zoom = 0.02;
    pan.x = (rect.width - treeW * zoom) / 2;
    pan.y = 20;
    applyTransform();
  }

  function init() {
    svg = document.getElementById('tree-svg');
    if (!svg) return;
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

/* ===== Commun : navbar + fiche personnage ===== */

(function () {
  const NAV = [
    { href: "index.html", label: "Accueil" },
    { href: "arbre.html", label: "Arbre généalogique" },
    { href: "histoire.html", label: "Histoire" }
  ];

  function pageActive() {
    const f = (location.pathname.split("/").pop() || "index.html");
    return f;
  }

  window.renduNavbar = function (active) {
    const courant = active || pageActive();
    const liens = NAV.map(n =>
      `<li><a href="${n.href}" class="${n.href === courant ? "active" : ""}">${n.label}</a></li>`
    ).join("");
    return `
    <nav class="navbar"><div class="inner">
      <a class="brand" href="index.html">
        <svg width="26" height="30" viewBox="0 0 26 30" aria-hidden="true">
          <path d="M2,4 H24 V13 C24,21 19,25 13,28 C7,25 2,21 2,13 Z" fill="#c9a227" stroke="#e8cf7a" stroke-width="1"/>
          <line x1="13" y1="4" x2="13" y2="28" stroke="#122544" stroke-width="1.4"/>
        </svg>
        BRESSY de GUAST
      </a>
      <ul>${liens}</ul>
    </div></nav>`;
  };

  window.renduPied = function () {
    return `<footer class="pied">
      <div class="serif" style="font-size:1.05rem; color:var(--azur-fonce);">${FAMILLE.devise}</div>
      <div>${FAMILLE.deviseTraduction}</div>
      <div style="margin-top:8px;">${FAMILLE.source}</div>
    </footer>`;
  };

  /* ---------- Fiche personnage ---------- */
  function badge(txt, or) {
    return `<span class="badge${or ? " or" : ""}">${txt}</span>`;
  }

  window.ouvrirFiche = function (id) {
    const f = fichePersonne(id);
    if (!f) return;
    let html = `
      <div class="entete">
        <button class="fermer" aria-label="Fermer" onclick="fermerFiche()">&times;</button>
        <h2>${f.nom}</h2>
        <div class="dates">${f.dates || ""}${f.lieu ? " — " + f.lieu : ""}</div>
      </div>
      <div class="corps">
        <div class="meta">
          ${f.generation ? badge("Génération " + f.generation) : ""}
          ${f.sosa ? badge("Sosa " + f.sosa, true) : ""}
          ${f.ligneDirecte ? badge("Lignée directe", true) : ""}
          ${f.naissance ? badge("Né(e) : " + f.naissance) : ""}
          ${f.deces ? badge("Décédé(e) : " + f.deces) : ""}
        </div>`;
    if (f.bio) html += `<h4>Biographie</h4><p class="bio">${f.bio}</p>`;
    if (f.note) html += `<h4>Note</h4><p>${f.note}</p>`;
    if (f.pereObj || f.pere) {
      html += `<h4>Ascendance</h4><ul class="liens">`;
      if (f.pereObj) html += `<li>Père : <button onclick="ouvrirFiche('${f.pereObj.id}')">${f.pereObj.nom}</button> ${f.pereObj.dates ? "(" + f.pereObj.dates + ")" : ""}${f.pereNote ? " — " + f.pereNote : ""}</li>`;
      else if (f.pere) html += `<li>Père : ${f.pere}</li>`;
      if (f.mere && PERSONNES_INDEX[f.mere])
        html += `<li>Mère : <button onclick="ouvrirFiche('${f.mere}')">${PERSONNES_INDEX[f.mere].nom}</button></li>`;
      html += `</ul>`;
    }
    if (f.conjoints && f.conjoints.length) {
      html += `<h4>Union${f.conjoints.length > 1 ? "s" : ""}</h4><ul class="liens">`;
      f.conjoints.forEach(c => {
        const label = c.nom + (c.dates ? " (" + c.dates + ")" : "") + (c.mariage ? " — " + c.mariage : "");
        html += c.id && PERSONNES_INDEX[c.id]
          ? `<li><button onclick="ouvrirFiche('${c.id}')">${label}</button></li>`
          : `<li>${label}</li>`;
      });
      html += `</ul>`;
    }
    if (f.enfantsObj && f.enfantsObj.length) {
      html += `<h4>Enfants (${f.enfantsObj.length})</h4><ul class="liens">`;
      f.enfantsObj.forEach(e => {
        html += `<li><button onclick="ouvrirFiche('${e.id}')">${e.nom}</button>${e.dates ? " — " + e.dates : ""}${e.note ? " <em>" + e.note + "</em>" : ""}</li>`;
      });
      html += `</ul>`;
    }
    html += `</div>`;
    document.getElementById("modal").innerHTML = `<div class="fiche">${html}</div>`;
    document.getElementById("modal").classList.add("ouvert");
    document.body.style.overflow = "hidden";
  };

  window.fermerFiche = function () {
    document.getElementById("modal").classList.remove("ouvert");
    document.body.style.overflow = "";
  };

  document.addEventListener("DOMContentLoaded", () => {
    const nav = document.getElementById("navbar");
    if (nav) nav.innerHTML = renduNavbar();
    const pied = document.getElementById("pied");
    if (pied) pied.innerHTML = renduPied();
    const modal = document.getElementById("modal");
    if (modal) {
      modal.addEventListener("click", e => { if (e.target === modal) fermerFiche(); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") fermerFiche(); });
    }
  });
})();

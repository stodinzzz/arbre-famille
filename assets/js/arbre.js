/* ===== Page arbre : coordinación vue liste + vue arbre visuel ===== */

(function () {
  const RACINE_DEFAUT = "pierre1385";
  let filtre = "";
  let ligneUniquement = false;
  let vue = "visuel"; // "visuel" | "liste"

  const ascendantsLigne = new Set();
  (function () {
    let cur = PERSONNES_INDEX["herve"];
    while (cur) { ascendantsLigne.add(cur.id); cur = cur.pere ? PERSONNES_INDEX[cur.pere] : null; }
  })();

  function personneVisible(p) {
    if (ligneUniquement && !p.ligneDirecte && !ascendantsLigne.has(p.id)) return false;
    if (filtre && !(p.nom + " " + (p.dates || "")).toLowerCase().includes(filtre)) return false;
    return true;
  }

  function rendrePersonne(p) {
    const surlignee = filtre && (p.nom + " " + (p.dates || "")).toLowerCase().includes(filtre);
    return `<button class="personne${p.ligneDirecte ? " ligne-directe" : ""}${surlignee ? " surligne" : ""}"
        data-id="${p.id}" title="Voir la fiche de ${p.nom}">
      <span class="nom">${p.nom}</span>
      ${p.dates ? `<span class="dates">${p.dates}</span>` : ""}
      ${p.sosa ? `<span class="sosa">Sosa ${p.sosa}</span>` : ""}
    </button>`;
  }

  function renduNoeud(p, profondeur) {
    if (!personneVisible(p)) return "";
    const enfants = (p.enfants || [])
      .map(id => PERSONNES_INDEX[id]).filter(Boolean)
      .map(e => renduNoeud(e, profondeur + 1)).join("");
    const bloc = enfants
      ? `<details ${profondeur < 2 ? "open" : ""}><summary></summary><ul>${enfants}</ul></details>` : "";
    return `<li>${rendrePersonne(p)}${bloc}</li>`;
  }

  function racineCourante() {
    const sel = document.getElementById("racine");
    return sel && sel.value ? sel.value : RACINE_DEFAUT;
  }

  function rendreListe() {
    const racine = PERSONNES_INDEX[racineCourante()];
    const html = racine ? renduNoeud(racine, 0) : "";
    const conteneur = document.getElementById("arbre");
    conteneur.innerHTML = `<ul>${html}</ul>`;
    const total = conteneur.querySelectorAll(".personne").length;
    conteneur.querySelectorAll(".personne").forEach(b =>
      b.addEventListener("click", () => ouvrirFiche(b.dataset.id)));
    return total;
  }

  function rafraichir() {
    filtre = document.getElementById("recherche").value.trim().toLowerCase();
    ligneUniquement = document.getElementById("ligne-directe").checked;
    const nListe = rendreListe();
    if (window.TreeViz) {
      TreeViz.refresh({ filtre, ligneOnly: ligneUniquement });
      document.getElementById("compteur").textContent =
        TreeViz.count() + " personne" + (TreeViz.count() > 1 ? "s" : "") +
        " dans l'arbre · " + nListe + " affichée" + (nListe > 1 ? "s" : "") + " en liste";
    } else {
      document.getElementById("compteur").textContent = nListe + " personne" + (nListe > 1 ? "s" : "") + " affichée" + (nListe > 1 ? "s" : "");
    }
  }

  function basculerVue(v) {
    vue = v;
    document.getElementById("btn-visuel").classList.toggle("active", v === "visuel");
    document.getElementById("btn-liste").classList.toggle("active", v === "liste");
    document.getElementById("arbre").style.display = v === "liste" ? "" : "none";
    document.getElementById("tree-wrap").style.display = v === "visuel" ? "" : "none";
    document.getElementById("zoom-ctrl").style.display = v === "visuel" ? "" : "none";
    if (window.TreeViz) TreeViz.setVisible(v === "visuel");
  }

  document.addEventListener("DOMContentLoaded", () => {
    try {
      if (window.TreeViz) window.TreeViz.init();
      else throw new Error("tree-viz.js non chargé");
    } catch (e) {
      /* si la vue arbre échoue, on retombe sur la liste + bannière */
      const b = document.createElement("div");
      b.className = "avertissement";
      b.textContent = "La vue arbre n'a pas pu se charger (" + e.message + ") — vue liste affichée. Rechargez la page (Cmd+Maj+R).";
      document.querySelector(".page").prepend(b);
      vue = "liste";
    }
    document.getElementById("recherche").addEventListener("input", rafraichir);
    document.getElementById("ligne-directe").addEventListener("change", rafraichir);
    document.getElementById("racine").addEventListener("change", () => {
      if (window.TreeViz) window.TreeViz.setRoot(racineCourante());
      rafraichir();
    });
    document.getElementById("btn-visuel").addEventListener("click", () => basculerVue("visuel"));
    document.getElementById("btn-liste").addEventListener("click", () => basculerVue("liste"));
    basculerVue(vue);
    rafraichir();
  });
})();

/* ===== Arbre généalogique cliquable ===== */

(function () {
  const RACINE = "pierre1385";
  let filtre = "";
  let ligneUniquement = false;

  function personneVisible(p) {
    if (ligneUniquement && !p.ligneDirecte && !estDansLigneeDirecte(p)) return false;
    if (filtre) {
      const hay = (p.nom + " " + (p.dates || "") + " " + (p.note || "")).toLowerCase();
      if (!hay.includes(filtre)) return false;
    }
    return true;
  }

  /* vrai si la personne est un ascendant de la lignée directe (ou sur la lignée) */
  const ascendantsLigne = new Set();
  (function () {
    let cur = PERSONNES_INDEX["herve"];
    while (cur && cur.pere) { ascendantsLigne.add(cur.id); cur = PERSONNES_INDEX[cur.pere]; }
    if (cur) ascendantsLigne.add(cur.id);
  })();
  function estDansLigneeDirecte(p) { return ascendantsLigne.has(p.id); }

  function renduPersonne(p) {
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
      .map(id => PERSONNES_INDEX[id])
      .filter(Boolean)
      .map(e => renduNoeud(e, profondeur + 1))
      .join("");
    const blocEnfants = enfants
      ? `<details ${profondeur < 2 ? "open" : ""}> <summary></summary><ul>${enfants}</ul></details>`
      : "";
    return `<li>${renduPersonne(p)}${blocEnfants}</li>`;
  }

  function rendreDans(racineId, conteneurId) {
    const racine = PERSONNES_INDEX[racineId];
    const conteneur = document.getElementById(conteneurId);
    if (!racine || !conteneur) return 0;
    conteneur.innerHTML = `<ul>${renduNoeud(racine, 0)}</ul>`;
    const total = conteneur.querySelectorAll(".personne").length;
    conteneur.querySelectorAll(".personne").forEach(b => {
      b.addEventListener("click", () => ouvrirFiche(b.dataset.id));
    });
    return total;
  }

  function rendre() {
    const n1 = rendreDans(RACINE, "arbre");
    const n2 = rendreDans("bertrandGuast", "arbre-guast");
    const total = n1 + n2;
    document.getElementById("compteur").textContent = total + " personne" + (total > 1 ? "s" : "") + " affichée" + (total > 1 ? "s" : "");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const champ = document.getElementById("recherche");
    champ.addEventListener("input", () => {
      filtre = champ.value.trim().toLowerCase();
      rendre();
    });
    document.getElementById("ligne-directe").addEventListener("change", e => {
      ligneUniquement = e.target.checked;
      rendre();
    });
    rendre();
  });
})();

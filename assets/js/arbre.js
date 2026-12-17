/* ===== Page arbre : liste généalogique cliquable ===== */

(function () {
  const RACINE = "pierre1385";
  let filtre = "";
  let ligneUniquement = false;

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
    const enfants = (p.enfants || [])
      .map(id => PERSONNES_INDEX[id]).filter(Boolean)
      .map(e => renduNoeud(e, profondeur + 1)).join("");
    if (filtre) {
      /* avec une recherche : on montre les correspondances ET leurs ancêtres */
      const hay = (p.nom + " " + (p.dates || "") + " " + (p.note || "")).toLowerCase();
      const match = hay.includes(filtre);
      if (!match && !enfants) return "";
      const bloc = enfants ? `<details open><summary></summary><ul>${enfants}</ul></details>` : "";
      return `<li>${renduPersonne(p)}${bloc}</li>`;
    }
    if (!personneVisible(p)) return "";
    const bloc = enfants
      ? `<details ${profondeur < 2 ? "open" : ""}><summary></summary><ul>${enfants}</ul></details>` : "";
    return `<li>${renduPersonne(p)}${bloc}</li>`;
  }

  function rendre() {
    filtre = document.getElementById("recherche").value.trim().toLowerCase();
    ligneUniquement = document.getElementById("ligne-directe").checked;
    const racine = PERSONNES_INDEX[RACINE];
    const conteneur = document.getElementById("arbre");
    conteneur.innerHTML = `<ul>${renduNoeud(racine, 0)}</ul>`;
    const total = conteneur.querySelectorAll(".personne").length;
    document.getElementById("compteur").textContent =
      total + " personne" + (total > 1 ? "s" : "") + " affichée" + (total > 1 ? "s" : "");
    conteneur.querySelectorAll(".personne").forEach(b =>
      b.addEventListener("click", () => ouvrirFiche(b.dataset.id)));
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("recherche").addEventListener("input", rendre);
    document.getElementById("ligne-directe").addEventListener("change", rendre);
    rendre();
  });
})();

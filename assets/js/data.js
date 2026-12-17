/* ============================================================
   Famille de BRESSY de GUAST — données du site
   Source : note « Filiation BRESSY » (notice par Maurice de
   BRESSY de GUAST, amendée par Hervé de BRESSY)
   ============================================================ */

const FAMILLE = {
  nom: "de BRESSY de GUAST",
  nomCourt: "BRESSY de GUAST",
  titre: "Famille de BRESSY de GUAST",
  devise: "FRANGIMUR NEC FLECTIMUR UNDIS",
  deviseTraduction: "« Nous sommes brisés par les flots, mais non fléchis. »",
  origine: "Pernes-les-Fontaines, Comtat Venaissin (XIᵉ siècle)",
  armes: "Écu parti : au 1ᵉʳ d'or chargé au chef d'une aigle de sable couronnée à l'antique et à la champagne d'un dragon du même, le tout chargé d'une fasce d'azur accompagnée de trois molettes d'éperon d'or (qui est de BRESSY) ; au 2ᵉ d'azur à cinq besants d'or posés deux-deux-un (qui est de GUAST). Le tout timbré d'une couronne de marquis. Supports : deux levrettes au naturel colletées d'or.",
  source: "Note « Filiation BRESSY » — notice de Maurice de BRESSY de GUAST (1832-1872), amendée et complétée par Hervé de BRESSY (1969-)"
};

/* Personnes. Champs :
   id, nom, dates, naissance, deces, lieu, sosa, generation,
   ligneDirecte, pere, mere, conjoints:[{id,nom,dates,mariage}],
   enfants:[id], bio, note                                        */
const PERSONNES = [
  /* ---------- Génération 19 ---------- */
  {
    id: "pierre1385", nom: "Pierre BRESSY (BRICY)", dates: "v. 1385 – 1437/",
    naissance: "vers 1385", lieu: "Pernes-les-Fontaines (84)", sosa: "262 144", generation: 19, ligneDirecte: true,
    enfants: ["jacques1", "jeanCrottes", "jordan", "charlesB", "ferry", "paulB", "clermontB", "jehan"],
    bio: "Premier ancêtre de ce nom dont la filiation nous est donnée (naissance vers 1385 à Pernes-les-Fontaines), mais les dates ne semblent pas correspondre : il paraît préférable de le considérer comme le frère de Jacques BRESSY, qui suit. Huit enfants lui sont rattachés."
  },
  { id: "jeanCrottes", nom: "Jean BRESSY", dates: "", conjoints: [{ nom: "Catherine des CROTES" }], pere: "pierre1385", generation: 19 },
  { id: "jordan", nom: "Jordan BRESSY", dates: "", conjoints: [{ nom: "Catherine ARNAUD de ROUSSET" }], pere: "pierre1385", generation: 19 },
  { id: "charlesB", nom: "Charles BRESSY", dates: "", pere: "pierre1385", generation: 19 },
  { id: "ferry", nom: "Ferry BRESSY", dates: "", pere: "pierre1385", generation: 19 },
  { id: "paulB", nom: "Paul BRESSY", dates: "", pere: "pierre1385", generation: 19 },
  { id: "clermontB", nom: "Clermont BRESSY", dates: "", pere: "pierre1385", generation: 19 },
  { id: "jehan", nom: "Jehan BRESSY", dates: "", pere: "pierre1385", generation: 19 },

  /* ---------- Parents des conjoints (ascendance des épouses), d'après la note et Geneanet ---------- */
  { id: "jeanGantelme", nom: "Jean de GANTELME", dates: "", note: "x Philippa de REAL, Grand Sénéchal de Provence (1355-1356). Père de Jehannette de GANTELMI (épouse de Jacques I BRESSY).", conjoints: [{ nom: "Philippa de REAL" }] },
  { id: "eleonoreCourthezon", nom: "Éléonore de COURTHEZON", dates: "", note: "Mère de Jehannette de GANTELMI (épouse de Jacques I BRESSY), x Jean de GANTELME.", conjoints: [{ id: "jeanGantelme", nom: "Jean de GANTELME", dates: "" }] },
  { id: "georgesMalsang", nom: "Georges de MALSANG", dates: "", note: "Premier mari de Jehannette de GANTELME ; fils Antoine de Malsang cité au testament de 1455." },
  { id: "pierreBaculard", nom: "Pierre de BACULARD", dates: "", note: "x Antoinette GUERINGUIER. Parents de Jehannette de BACULARD (épouse d'Antoine III BRESSY).", conjoints: [{ nom: "Antoinette GUERINGUIER" }] },
  { id: "elzearGiry", nom: "Elzéar GIRY", dates: "", note: "x Reyne GUICHARD (contrat de mariage de leur fille Jeanne GIRY passé devant Me Gontard, notaire). Père de Jeanne GIRY (épouse d'Étienne François BRESSY).", conjoints: [{ id: "reyneGuichard", nom: "Reyne GUICHARD", dates: "" }] },
  { id: "reyneGuichard", nom: "Reyne GUICHARD", dates: "", note: "Mère de Jeanne GIRY (épouse d'Étienne François BRESSY).", conjoints: [{ id: "elzearGiry", nom: "Elzéar GIRY", dates: "" }] },
  { id: "michelMazot", nom: "Michel MAZOT", dates: "", note: "Maître apothicaire au Thor, x Jeanne DAUPHIN (originaire de Maubec). Père d'Isabelle MAZOT (épouse de Jean BRESSY, 1642-1726). Ascendance par les familles FELLON, VERDELIN, MERLES, SEYTRES.", conjoints: [{ nom: "Jeanne DAUPHIN" }] },
  { id: "pierreMollard", nom: "Pierre MOLLARD", dates: "", note: "Premier mari de Florence COURBETY ; leur fils Esprit MOLLARD vivant en 1633." },
  { id: "henriFanton", nom: "Henri FANTON d'ANDON", dates: "", note: "x Eugénie ICARD. Père de Denise FANTON d'ANDON (épouse de Jean de BRESSY de GUAST) et de Gustave FANTON d'ANDON (mort au Maroc le 20 octobre 1925, guerre du Rif).", conjoints: [{ id: "eugenieIcard", nom: "Eugénie ICARD", dates: "" }] },
  { id: "eugenieIcard", nom: "Eugénie ICARD", dates: "", note: "Mère de Denise FANTON d'ANDON (épouse de Jean de BRESSY de GUAST).", conjoints: [{ id: "henriFanton", nom: "Henri FANTON d'ANDON", dates: "" }] },
  { id: "josephLocard", nom: "Joseph Alfred LOCARD", dates: "", note: "x Dominique PROU-GAILLARD (origines : Calvados et Pyrénées-Atlantiques). Père de Marthe LOCARD (épouse de Michel de BRESSY de GUAST).", conjoints: [{ nom: "Dominique PROU-GAILLARD" }] },
  { id: "antoineBlanc", nom: "Antoine BLANC", dates: "", note: "Colonel d'Artillerie en retraite, Conseiller Général et Président du Conseil Général de l'Hérault ; Commandeur de la Légion d'honneur (1850, remise par Louis-Napoléon Bonaparte). x Joséphine FRANCK. Père de Cléonice BLANC (épouse d'Édouard de BRESSY de GUAST).", conjoints: [{ nom: "Joséphine FRANCK" }] },
  { id: "mauriceFoltzer", nom: "Maurice Joseph FOLTZER", dates: "", note: "x Simone Françoise Renée GASTEL. Grands-parents maternels de Raphaëlle de BRESSY de GUAST (arbre Geneanet debressy) ; parents d'Isabelle-Marie FOLTZER (épouse d'Hervé).", conjoints: [{ nom: "Simone Françoise Renée GASTEL" }] },

  /* ---------- Génération 18 ---------- */
  {
    id: "jacques1", mere: "jehannetteGantelmi", nom: "Jacques I BRESSY (BRICII)", dates: "/1405 – 1455",
    naissance: "avant 1405", deces: "1455", lieu: "Pernes-les-Fontaines",
    sosa: "131 072", generation: 18, ligneDirecte: true, pere: "pierre1385",
    conjoints: [
      { id: "guillaumette", nom: "Guillaumette THOMASSI", dates: "", mariage: "1ᵉʳ mariage" },
      { id: "jehannetteGantelmi", nom: "Jehannette de GANTELMI", dates: "v. 1400 – v. 1450", mariage: "x 1419" }
    ],
    enfants: ["antoine1", "jacques1424", "catherine1425"],
    bio: "Notaire à Pernes-les-Fontaines, connu par son testament du 30 mai 1455 (transcription figurant dans les preuves de noblesse de 1780). Marié au moins deux fois : avec Guillaumette THOMASSI, puis en 1419 avec Jehannette de GANTELME (fille de Jean de GANTELME x Éléonore de COURTHEZON ; Jean de GANTELME semblant fils de Jean de GANTELME x Philippa de REAL, Grand Sénéchal de Provence en 1355-1356). Le testament rappelle un premier mariage de Jehannette avec Georges de Malsang."
  },
  { id: "guillaumette", nom: "Guillaumette THOMASSI", dates: "", generation: 18, conjoints: [{ id: "jacques1", nom: "Jacques I BRESSY", dates: "/1405 – 1455", mariage: "1ᵉʳ mariage" }] },
  { id: "jehannetteGantelmi", nom: "Jehannette de GANTELMI", dates: "v. 1400 – v. 1450", pere: "jeanGantelme", mere: "eleonoreCourthezon", generation: 18, conjoints: [{ id: "jacques1", nom: "Jacques I BRESSY", dates: "/1405 – 1455", mariage: "x 1419" }], enfants: ["antoine1", "jacques1424", "catherine1425"] },
  { id: "jacques1424", nom: "Jacques BRESSY", dates: "né en 1424 (?)", note: "Évêque de Carpentras (?), non cité au testament de son père.", pere: "jacques1", mere: "jehannetteGantelmi", generation: 18 },
  { id: "catherine1425", nom: "Catherine BRESSY", dates: "v. 1425", conjoints: [{ nom: "Barthélémy RAPHY (ou RUPHY), de Carpentras" }], pere: "jacques1", generation: 18 },

  /* ---------- Génération 17 ---------- */
  {
    id: "antoine1", mere: "laure", nom: "Antoine I BRESSY (BRICY)", dates: "v. 1445 – 1480/",
    sosa: "65 536", generation: 17, ligneDirecte: true, pere: "jacques1", pereNote: "désigné héritier au testament de 1455",
    conjoints: [{ id: "laure", nom: "Laure ?", dates: "v. 1450 – 1480/" }],
    enfants: ["antoine2", "jeanArmandi", "dauphine"],
    bio: "Le testament de son père précise que s'il ne fondait pas de famille, sa sœur Catherine se substituerait à lui comme héritière — on en déduit qu'Antoine n'était pas marié et n'avait pas encore d'enfants en 1455. Son épouse n'est connue que par son prénom, Laure."
  },
  { id: "laure", nom: "Laure ?", dates: "v. 1450 – 1480/", generation: 17, conjoints: [{ id: "antoine1", nom: "Antoine I BRESSY", dates: "v. 1445 – 1480/" }] },
  { id: "jeanArmandi", nom: "Jean BRESSY", dates: "", conjoints: [{ nom: "Seyranne ARMANDI", mariage: "x 1501" }], pere: "antoine1", generation: 17 },
  { id: "dauphine", nom: "Dauphine BRESSY", dates: "", conjoints: [{ nom: "Antoine GELEATI" }], pere: "antoine1", generation: 17 },

  /* ---------- Génération 16 ---------- */
  {
    id: "antoine2", mere: "huguette", nom: "Antoine II BRICI", dates: "v. 1480 – 1525/",
    sosa: "32 768", generation: 16, ligneDirecte: true, pere: "antoine1",
    conjoints: [
      { nom: "Jeanne NN", dates: "", mariage: "1ᵉʳ mariage" },
      { id: "huguette", nom: "Huguette ARMANDI", dates: "v. 1500 – 1525/", mariage: "2ᵉ mariage" }
    ],
    enfants: ["catherineA2", "claudine", "isabeauA2", "florenceA2", "jacques2", "sauveurA2", "jacquesA2b"],
    bio: "Marié une première fois avec Jeanne NN, il épouse Huguette ARMANDI, dont on ne sait rien et qui lui donnera 7 enfants."
  },
  { id: "huguette", nom: "Huguette ARMANDI", dates: "v. 1500 – 1525/", generation: 16, conjoints: [{ id: "antoine2", nom: "Antoine II BRICI", dates: "v. 1480 – 1525/" }] },
  { id: "catherineA2", nom: "Catherine BRESSY", dates: "", pere: "antoine2", generation: 16 },
  { id: "claudine", nom: "Claudine BRESSY", dates: "", pere: "antoine2", generation: 16 },
  { id: "isabeauA2", nom: "Isabeau BRESSY", dates: "", pere: "antoine2", generation: 16 },
  { id: "florenceA2", nom: "Florence BRESSY", dates: "", pere: "antoine2", generation: 16 },
  { id: "sauveurA2", nom: "Sauveur BRESSY", dates: "", pere: "antoine2", generation: 16 },
  { id: "jacquesA2b", nom: "Jacques BRESSY (autre)", dates: "", pere: "antoine2", generation: 16 },

  /* ---------- Génération 15 ---------- */
  {
    id: "jacques2", mere: "catherineBaculard", nom: "Jacques II BRESSY (BRISSI)", dates: "1525 – 1554/",
    sosa: "16 384", generation: 15, ligneDirecte: true, pere: "antoine2",
    conjoints: [{ id: "catherineBaculard", nom: "Catherine de BACULARD", dates: "1509/1531 – 1554/", mariage: "x 1548" }],
    enfants: ["georges1548", "marguerite1549", "antoine3", "sauveur1554"],
    bio: "Épouse en 1548 Catherine BACULARD, vieille famille de Pernes que l'on retrouve aussi dans la généalogie de la famille de DIANOUS."
  },
  { id: "catherineBaculard", nom: "Catherine de BACULARD", dates: "1509/1531 – 1554/", generation: 15, conjoints: [{ id: "jacques2", nom: "Jacques II BRESSY", dates: "1525 – 1554/", mariage: "x 1548" }] },
  { id: "georges1548", nom: "Georges BRESSY", dates: "1548", conjoints: [{ nom: "Alix CAMARETTE" }], pere: "jacques2", generation: 15 },
  { id: "marguerite1549", nom: "Marguerite BRESSY", dates: "1549", conjoints: [{ nom: "Jehan ALPHANT" }], pere: "jacques2", generation: 15 },
  { id: "sauveur1554", nom: "Sauveur BRESSY", dates: "1554", conjoints: [{ nom: "Louise de BAJULE" }], pere: "jacques2", generation: 15 },

  /* ---------- Génération 14 ---------- */
  {
    id: "antoine3", mere: "jehannetteBaculard", nom: "Antoine III BRESSY", dates: "1553 – 1587/",
    naissance: "1553, Pernes-les-Fontaines", deces: "1587/, Pernes-les-Fontaines",
    sosa: "8 192", generation: 14, ligneDirecte: true, pere: "jacques2",
    conjoints: [
      { id: "jehannetteBaculard", nom: "Jeanne (Jehannette) de BACULARD", dates: "1542/1558 – 1586", mariage: "x 1574, 1ʳᵉ noces" },
      { id: "orinette", nom: "Orinette BERNIER", dates: "", mariage: "x v. 1587, 2ᵉ noces" }
    ],
    enfants: ["jacques1582", "pierre1583", "barthelemy1585", "sauveurLaurent", "isabeau1587"],
    bio: "Né et mort à Pernes-les-Fontaines. Épouse en premières noces Jeanne de BACULARD, fille de Pierre et Antoinette GUERINGUIER (parenté évidente avec Catherine BACULARD, la mère d'Antoine). Après la mort de Jeanne en 1586, il se remarie sans doute en 1587 avec Orinette BERNIER."
  },
  { id: "jehannetteBaculard", nom: "Jehannette de BACULARD", dates: "1542/1558 – 1586", pere: "pierreBaculard", generation: 14, conjoints: [{ id: "antoine3", nom: "Antoine III BRESSY", dates: "1553 – 1587/", mariage: "x 1574" }] },
  { id: "orinette", nom: "Orinette BERNIER", dates: "", generation: 14, conjoints: [{ id: "antoine3", nom: "Antoine III BRESSY", dates: "1553 – 1587/", mariage: "x v. 1587" }] },
  { id: "jacques1582", nom: "Jacques BRESSY", dates: "1582", pere: "antoine3", generation: 14 },
  { id: "pierre1583", nom: "Pierre BRESSY", dates: "1583", note: "Officier, capitaine.", pere: "antoine3", generation: 14 },
  { id: "barthelemy1585", nom: "Barthélémy BRESSY", dates: "1585", pere: "antoine3", generation: 14 },
  { id: "isabeau1587", nom: "Isabeau BRESSY", dates: "1587", conjoints: [{ nom: "Alex de BERNARDI" }], pere: "antoine3", generation: 14 },

  /* ---------- Génération 13 ---------- */
  {
    id: "sauveurLaurent", mere: "florence", nom: "Sauveur-Laurent BRESSY", dates: "1586 – 1640",
    naissance: "1586, Pernes", lieu: "Le Thor", deces: "1640, dans l'exercice de ses fonctions",
    sosa: "4 096", generation: 13, ligneDirecte: true, pere: "antoine3",
    conjoints: [{ id: "florence", nom: "Florence COURBETY (COURBET / COURBEL)", dates: "1574/1587 – 1634/", mariage: "x 22 novembre 1603 au Thor" }],
    enfants: ["etienneFrancois", "jeanne1619"],
    bio: "Né à Pernes, il s'installe au Thor où il exerce la charge de notaire. Consul du Thor en 1633 et de nouveau en 1641 — après sa mort, ce qui signifie qu'il est décédé dans l'exercice de la fonction. Florence COURBETY était veuve d'un premier mariage avec Pierre MOLLARD (dont un fils, Esprit MOLLARD, vivait en 1633)."
  },
  { id: "florence", nom: "Florence COURBETY (COURBET / COURBEL)", dates: "1574/1587 – 1634/", generation: 13, conjoints: [{ id: "sauveurLaurent", nom: "Sauveur-Laurent BRESSY", dates: "1586 – 1640", mariage: "x 1603" }, { nom: "Pierre MOLLARD", mariage: "1ᵉʳ mariage" }] },
  { id: "jeanne1619", nom: "Jeanne BRESSY", dates: "1619", conjoints: [{ nom: "Gonet BENET" }], pere: "sauveurLaurent", generation: 13 },

  /* ---------- Génération 12 ---------- */
  {
    id: "etienneFrancois", mere: "jeanneGiry", nom: "Etienne François BRESSY", dates: "1616 – 1692",
    naissance: "1616, Pernes-les-Fontaines", lieu: "Le Thor", deces: "1692",
    sosa: "2 048", generation: 12, ligneDirecte: true, pere: "sauveurLaurent",
    conjoints: [{ id: "jeanneGiry", nom: "Jeanne GIRY", dates: "1609/1617 – 1694", mariage: "x 9 avril 1633 au Thor" }],
    enfants: ["louiseMarie", "marieJeanne", "anne1638", "jeanne1640", "jean1642", "anne1645", "josephLouis1647", "etienne1652", "anne1654"],
    bio: "Notaire hérité de la charge paternelle, consul du Thor à plusieurs reprises (1660, 1667, 1669). Contrat de mariage avec Jeanne GIRY (fille d'Elzéar GIRY et Reyne GUICHARD) passé devant Me Gontard, notaire. Testament rédigé le 12 décembre 1674 devant Me François FLASSANY. Le Livre de Raison indique qu'il laissa d'importantes dettes ; il fallut aux générations suivantes de longues années pour les racheter."
  },
  { id: "jeanneGiry", nom: "Jeanne GIRY", dates: "1609/1617 – 1694", pere: "elzearGiry", mere: "reyneGuichard", generation: 12, conjoints: [{ id: "etienneFrancois", nom: "Etienne François BRESSY", dates: "1616 – 1692", mariage: "x 1633" }] },
  { id: "louiseMarie", nom: "Louise Marie BRESSY", dates: "1634 – 1692/", conjoints: [{ nom: "Jean GIRY", mariage: "x-1" }, { nom: "Antoine GONTARD", mariage: "x-2" }], pere: "etienneFrancois", generation: 12 },
  { id: "marieJeanne", nom: "Marie Jeanne BRESSY", dates: "1636 – 1675/", conjoints: [{ nom: "François GALLET" }], pere: "etienneFrancois", generation: 12 },
  { id: "anne1638", nom: "Anne BRESSY", dates: "1638 – 1675/", conjoints: [{ nom: "Mathieu MALATRA" }], pere: "etienneFrancois", generation: 12 },
  { id: "jeanne1640", nom: "Jeanne BRESSY", dates: "1640 – 1657/1674", conjoints: [{ nom: "Melchior GIRY", mariage: "x 1657" }], pere: "etienneFrancois", generation: 12 },
  { id: "anne1645", nom: "Anne BRESSY", dates: "1645/ – 1695/", conjoints: [{ nom: "Louis AMIEL, ouvrier à soie", mariage: "x 1674" }], pere: "etienneFrancois", generation: 12 },
  { id: "josephLouis1647", nom: "Joseph Louis BRESSY", dates: "1647 – 1675/", note: "Grand Augustin au Couvent Sainte Ursule.", pere: "etienneFrancois", generation: 12 },
  { id: "etienne1652", nom: "Etienne BRESSY", dates: "1652 – 1692", note: "Religieux dans l'ordre des grands Augustins.", pere: "etienneFrancois", generation: 12 },
  { id: "anne1654", nom: "Anne BRESSY", dates: "1654 – 1699", note: "Religieuse au Couvent des Ursulines de Pernes.", pere: "etienneFrancois", generation: 12 },

  /* ---------- Génération 11 ---------- */
  {
    id: "jean1642", mere: "isabelleMazot", nom: "Jean BRESSY", dates: "1642 – 1726",
    lieu: "Le Thor", sosa: "1 024", generation: 11, ligneDirecte: true, pere: "etienneFrancois",
    conjoints: [{ id: "isabelleMazot", nom: "Isabelle MAZOT", dates: "1647/1652 – 1728", mariage: "x 19 avril 1668 au Thor" }],
    enfants: ["elisabethJeanne1670", "anne1672", "thomas1673", "marguerite1673", "catherine1674", "rosine1676", "josephEtienne1678", "marieIsabeau1680", "madeleine1682", "augustin1684", "josephAlexis", "therese1689", "jeanFrancois1692"],
    bio: "Notaire au Thor, consul en 1684 dans la lignée de son père et de son grand-père. Le Livre de Raison indique qu'il consacra une grande énergie à rembourser les dettes de son père et à acquérir terres, granges et jardins dans les domaines du Thor et de Velleron. Isabelle MAZOT est fille de Michel, maître apothicaire au Thor, et de Jeanne DAUPHIN (originaire de Maubec) ; son ascendance passe par les familles FELLON, VERDELIN, MERLES, SEYTRES... Testament rédigé le 19 janvier 1715."
  },
  { id: "isabelleMazot", nom: "Isabelle MAZOT", dates: "1647/1652 – 1728", pere: "michelMazot", generation: 11, conjoints: [{ id: "jean1642", nom: "Jean BRESSY", dates: "1642 – 1726", mariage: "x 1668" }] },
  { id: "elisabethJeanne1670", nom: "Elisabeth Jeanne BRESSY", dates: "1670 – 1744", conjoints: [{ nom: "Jean Pierre CONSTANT, marchand apothicaire" }], pere: "jean1642", generation: 11 },
  { id: "anne1672", nom: "Anne BRESSY", dates: "1672 – 1715/", conjoints: [{ nom: "Charles Joseph RICARD, bourgeois" }], pere: "jean1642", generation: 11 },
  { id: "thomas1673", nom: "Thomas BRESSY", dates: "1673 – 1706/", conjoints: [{ nom: "Anne COQUIBUS", mariage: "x 1702" }], pere: "jean1642", generation: 11 },
  { id: "marguerite1673", nom: "Marguerite BRESSY", dates: "1673 – 1673", pere: "jean1642", generation: 11 },
  { id: "catherine1674", nom: "Catherine BRESSY", dates: "1674 – 1739", conjoints: [{ nom: "Antoine BRUNEAU", mariage: "x-1" }, { nom: "François DUREAU", mariage: "x-2" }], pere: "jean1642", generation: 11 },
  { id: "rosine1676", nom: "Rosine BRESSY", dates: "1676 – 1731/", conjoints: [{ nom: "Joseph Denis PASCALIS" }], pere: "jean1642", generation: 11 },
  { id: "josephEtienne1678", nom: "Joseph Etienne BRESSY", dates: "1678 – 1678", pere: "jean1642", generation: 11 },
  { id: "marieIsabeau1680", nom: "Marie Isabeau BRESSY", dates: "1680 – 1715/", conjoints: [{ nom: "Joseph François RICARD" }], pere: "jean1642", generation: 11 },
  { id: "madeleine1682", nom: "Madeleine BRESSY", dates: "1682 – 1682", pere: "jean1642", generation: 11 },
  { id: "augustin1684", nom: "Augustin BRESSY", dates: "1684 – 1705", note: "Volontaire dans le Régiment d'Egrigny, s.p.", pere: "jean1642", generation: 11 },
  { id: "therese1689", nom: "Thérèse BRESSY", dates: "1689 – 1770", conjoints: [{ nom: "André Joseph BERNARD, notaire" }], pere: "jean1642", generation: 11 },
  { id: "jeanFrancois1692", nom: "Jean-François BRESSY", dates: "1692 – 1713", note: "Capitaine de grenadiers au Régiment d'Egrigny, mort pendant la guerre de succession d'Espagne.", pere: "jean1642", generation: 11 },

  /* ---------- Génération 10 ---------- */
  {
    id: "josephAlexis", mere: "marieAnneThibaud", nom: "Joseph-Alexis de BRESSY", dates: "1685 – 1738",
    sosa: "512", generation: 10, ligneDirecte: true, pere: "jean1642",
    conjoints: [{ id: "marieAnneThibaud", nom: "Marie-Anne de THIBAUD", dates: "1684/1693 – 1742/", mariage: "x 1709" }],
    enfants: ["marieAnne1713", "elisabethTherese1715", "anneTherese1719", "anneTherese1719b", "josephMarieFrancois", "jeanFrancois1723", "francoisAlexis1726", "anne1729", "manon1729"]
  },
  { id: "marieAnneThibaud", nom: "Marie-Anne de THIBAUD", dates: "1684/1693 – 1742/", generation: 10, conjoints: [{ id: "josephAlexis", nom: "Joseph-Alexis de BRESSY", dates: "1685 – 1738", mariage: "x 1709" }] },
  { id: "marieAnne1713", nom: "Marie Anne BRESSY", dates: "1713 – 1759", conjoints: [{ nom: "Joseph Joachim de LAPEYRE de BONNIEUX", mariage: "x 1739" }], pere: "josephAlexis", generation: 10 },
  { id: "elisabethTherese1715", nom: "Elisabeth Thérèse BRESSY", dates: "1715 – 1766/", conjoints: [{ nom: "Joseph Bernard COLLET" }], pere: "josephAlexis", generation: 10 },
  { id: "anneTherese1719", nom: "Anne Thérèse BRESSY", dates: "1719 (ou 1729 ?) – 1755", conjoints: [{ nom: "Esprit Nazaire QUEIREL" }], pere: "josephAlexis", generation: 10 },
  { id: "anneTherese1719b", nom: "Anne Thérèse BRESSY", dates: "1719 – 1719", pere: "josephAlexis", generation: 10 },
  { id: "jeanFrancois1723", nom: "Jean-François II BRESSY", dates: "1723 – 1746", note: "Garde du corps du Roi Louis XV, mort des blessures reçues à Fontenoy.", pere: "josephAlexis", generation: 10 },
  { id: "francoisAlexis1726", nom: "François Alexis BRESSY", dates: "1726 – 1797", conjoints: [{ nom: "Marguerite BOET" }], pere: "josephAlexis", generation: 10 },
  { id: "anne1729", nom: "Anne BRESSY", dates: "1729", pere: "josephAlexis", generation: 10 },
  { id: "manon1729", nom: "Manon BRESSY", dates: "1729 – 1729", pere: "josephAlexis", generation: 10 },

  /* ---------- Génération 9 ---------- */
  {
    id: "josephMarieFrancois", mere: "marieMadeleineRougnon", nom: "Joseph Marie François de BRESSY", dates: "1721 – 1790",
    naissance: "1721", lieu: "Le Thor", deces: "11 juillet 1790, massacré sur les marches de la mairie du Thor",
    sosa: "256", generation: 9, ligneDirecte: true, pere: "josephAlexis",
    conjoints: [{ id: "marieMadeleineRougnon", nom: "Marie-Madeleine de ROUGNON", dates: "1700/1725 – 1747", mariage: "x 1742" }],
    enfants: ["espritLouis", "jeanFrancois1743", "pierreAlexis1745"],
    bio: "Premier à porter le double nom BRESSY de GUAST après la donation de 1781. Premier Consul du Thor, élu Colonel de la Garde Nationale. Massacré sur les marches de sa mairie le 11 juillet 1790 par des révolutionnaires venus de l'extérieur semer la terreur dans la ville."
  },
  { id: "marieMadeleineRougnon", nom: "Marie-Madeleine de ROUGNON", dates: "1700/1725 – 1747", generation: 9, conjoints: [{ id: "josephMarieFrancois", nom: "Joseph Marie François de BRESSY", dates: "1721 – 1790", mariage: "x 1742" }] },
  { id: "jeanFrancois1743", nom: "Jean François BRESSY", dates: "1743 – 1744", pere: "josephMarieFrancois", generation: 9 },
  { id: "pierreAlexis1745", nom: "Pierre Alexis Hyppolite de BRESSY", dates: "1745 – 1832", note: "Protonotaire apostolique, auditeur au Tribunal de la Rote.", pere: "josephMarieFrancois", generation: 9 },

  /* ---------- Génération 8 ---------- */
  {
    id: "espritLouis", mere: "suzanneJouve", nom: "Esprit-Louis de BRESSY", dates: "1742 – 1814",
    sosa: "128", generation: 8, ligneDirecte: true, pere: "josephMarieFrancois",
    conjoints: [
      { id: "suzanneJouve", nom: "Suzanne JOUVE", dates: "1774 – 1829", mariage: "x An IV" },
      { id: "marieMagdeleine", nom: "Marie Magdeleine", dates: "", mariage: "x-2" }
    ],
    enfants: ["eustache", "pauline"]
  },
  { id: "suzanneJouve", nom: "Suzanne JOUVE", dates: "1774 – 1829", generation: 8, conjoints: [{ id: "espritLouis", nom: "Esprit-Louis de BRESSY", dates: "1742 – 1814", mariage: "x An IV" }] },
  { id: "marieMagdeleine", nom: "Marie Magdeleine", dates: "", generation: 8, conjoints: [{ id: "espritLouis", nom: "Esprit-Louis de BRESSY", dates: "1742 – 1814", mariage: "x-2" }] },
  { id: "pauline", nom: "Pauline Marie Caroline Benoîte de BRESSY", dates: "An IX – 1879", conjoints: [{ nom: "Jean Joseph Marie François DONNIER", mariage: "x 1821" }], pere: "espritLouis", generation: 8 },

  /* ---------- Génération 7 ---------- */
  {
    id: "eustache", mere: "elizabethBruny", nom: "Eustache de BRESSY de GUAST", dates: "1796 – 1871",
    sosa: "64", generation: 7, ligneDirecte: true, pere: "espritLouis",
    conjoints: [{ id: "elizabethBruny", nom: "Elizabeth de BRUNY", dates: "An XII – 1856", mariage: "x 1826" }],
    enfants: ["edouard", "justine1827", "alexisMaurice1832", "martial1835", "marieTherese1838", "marieIsabelle1841", "victorine1842"]
  },
  { id: "elizabethBruny", nom: "Elizabeth de BRUNY", dates: "An XII – 1856", generation: 7, conjoints: [{ id: "eustache", nom: "Eustache de BRESSY de GUAST", dates: "1796 – 1871", mariage: "x 1826" }] },
  { id: "justine1827", nom: "Justine Marie Clotilde de BRESSY de GUAST", dates: "1827 – 1887", conjoints: [{ nom: "Auguste Joseph GAY", mariage: "x 1847" }], pere: "eustache", generation: 7 },
  { id: "alexisMaurice1832", nom: "Alexis Maurice de BRESSY de GUAST", dates: "1832 – 1872", conjoints: [{ nom: "Coralie de NOGARET", mariage: "x 1869" }], pere: "eustache", generation: 7, note: "Auteur de la notice familiale « Filiation BRESSY »." },
  { id: "martial1835", nom: "Martial de BRESSY de GUAST", dates: "1835 – 1836", pere: "eustache", generation: 7 },
  { id: "marieTherese1838", nom: "Marie Thérèse Léoncie de BRESSY de GUAST", dates: "1838 – 1879/", conjoints: [{ nom: "Auguste VERAN", mariage: "x 1867" }], pere: "eustache", generation: 7 },
  { id: "marieIsabelle1841", nom: "Marie Isabelle Félicie de BRESSY de GUAST", dates: "1841 – 1884/", conjoints: [{ nom: "Hippolyte Antonin ROUSSET", mariage: "x 1867" }], pere: "eustache", generation: 7 },
  { id: "victorine1842", nom: "Victorine de BRESSY de GUAST", dates: "1842 – 1843", pere: "eustache", generation: 7 },

  /* ---------- Génération 6 ---------- */
  {
    id: "edouard", mere: "cleonice", nom: "Edouard de BRESSY de GUAST", dates: "1826 – 1902",
    naissance: "17 avril 1823 (sic, acte corrigé : 1826), L'Isle-sur-la-Sorgue", lieu: "Nîmes", deces: "1ᵉʳ décembre 1902 à Nîmes",
    sosa: "32", generation: 6, ligneDirecte: true, pere: "eustache",
    conjoints: [{ id: "cleonice", nom: "Cléonice BLANC", dates: "1836 – 1906", mariage: "x 1860 (au Vigan ou à Nîmes)" }],
    enfants: ["joseph1860", "marieJosephine1861", "michel", "joseph1866", "louis1868", "vincent1870", "marguerite1875", "jeanFrancois1879"],
    bio: "Né à L'Isle-sur-la-Sorgue alors que son père en était le maire. Carrière judiciaire : Procureur Impérial puis Président de la cour d'Appel de Nîmes. En 1864, par jugement de la Cour d'Appel de Nîmes où il siège, les actes d'état-civil de ses parents, frères et sœurs et enfants sont corrigés pour faire apparaître le patronyme BRESSY de GUAST. Très dévôt, président de l'Adoration Nocturne, son épouse présidente des Mères Chrétiennes ; deux de leurs enfants entreront en religion. candidat malheureux à la députation, il subit ensuite le phylloxéra (Le Thor, capitale du chasselas) et la fin de la culture de la garance. Le patrimoine familial, dont la Bressy (maison familiale à la frontière du Thor et de Velleron), est liquidé dans les années 1885-1890. Ses fils Louis (1886, 18 ans), Joseph (1887, 21 ans) et Vincent (1893, 23 ans) meurent à la fleur de l'âge. Dernier BRESSY enterré au caveau familial de Velleron. Son épouse Cléonice BLANC — fille d'Antoine BLANC (Commandeur de la Légion d'honneur, président du Conseil Général de l'Hérault) et de Joséphine FRANCK (colonel d'artillerie, conseiller général) — meurt le 12 mars 1906 à Bouillargues."
  },
  { id: "cleonice", nom: "Cléonice BLANC", dates: "1836 – 1906", deces: "12 mars 1906 à Bouillargues", pere: "antoineBlanc", generation: 6, conjoints: [{ id: "edouard", nom: "Edouard de BRESSY de GUAST", dates: "1826 – 1902", mariage: "x 1860" }] },
  { id: "joseph1860", nom: "Joseph Marie Edouard Charles Antoine Louis Augustin de BRESSY de GUAST", dates: "1860 – 1860", pere: "edouard", generation: 6 },
  { id: "marieJosephine1861", nom: "Marie Joséphine Thérèse de BRESSY de GUAST", dates: "1861 – 1944", conjoints: [{ nom: "Louis HUC", note: "s.p." }], pere: "edouard", generation: 6 },
  { id: "joseph1866", nom: "Joseph de BRESSY de GUAST", dates: "1866 – 1887", note: "Mort à 21 ans.", pere: "edouard", generation: 6 },
  { id: "louis1868", nom: "Louis de BRESSY de GUAST", dates: "1868 – 1886", note: "Mort à 18 ans.", pere: "edouard", generation: 6 },
  { id: "vincent1870", nom: "Vincent de BRESSY de GUAST", dates: "1870 – 1893", note: "Mort à 23 ans.", pere: "edouard", generation: 6 },
  { id: "marguerite1875", nom: "Marguerite Marie de BRESSY de GUAST", dates: "1875 – 1950", note: "Religieuse.", pere: "edouard", generation: 6 },
  { id: "jeanFrancois1879", nom: "Jean François de BRESSY de GUAST", dates: "1879 – 1943", note: "Prêtre, curé de Générac (30).", pere: "edouard", generation: 6 },

  /* ---------- Génération 5 ---------- */
  {
    id: "michel", mere: "marthe", nom: "Michel de BRESSY de GUAST", dates: "1864 – 1943",
    naissance: "9 mars 1864 au Vigan (30)", lieu: "Antibes", deces: "5 novembre 1943 à Antibes, à 79 ans",
    sosa: "16", generation: 5, ligneDirecte: true, pere: "edouard",
    conjoints: [{ id: "marthe", nom: "Marthe LOCARD", dates: "1871 – 1950", mariage: "x 19 janvier 1897 à Marseille" }],
    enfants: ["vincent1897", "jean1900"],
    bio: "3ᵉ d'une famille de huit enfants, seul de la fratrie à avoir eu une descendance (ses frères Joseph, Louis et Vincent meurent à 18, 21 et 23 ans ; sa sœur Marguerite-Marie se fait religieuse ; son frère Jean François est prêtre ; seule sa sœur Thérèse épouse Louis HUC, sans postérité). Préparant Centrale, les mauvaises affaires paternelles l'empêchent de finir ses études : il entre au PLM (Paris-Lyon-Marseille) et terminera chef de gare à Antibes. Profondément croyant, il est très marqué par la mort de son fils aîné Vincent sur le front de Champagne le 19 mai 1918 et rédigera un opuscule à sa mémoire. Marthe LOCARD est fille de Joseph Alfred LOCARD et Dominique PROU-GAILLARD (origines : Calvados et Pyrénées-Atlantiques). Marthe décède à Cassis en 1950."
  },
  { id: "marthe", nom: "Marthe LOCARD", dates: "1871 – 1950", deces: "1950 à Cassis", pere: "josephLocard", generation: 5, conjoints: [{ id: "michel", nom: "Michel de BRESSY de GUAST", dates: "1864 – 1943", mariage: "x 1897" }] },
  { id: "vincent1897", nom: "Vincent Louis de BRESSY de GUAST", dates: "1897 – 1918", note: "Aspirant au 76ᵉ Régiment d'Infanterie — Mort pour la France le 19 mai 1918 sur le front de Champagne. Son testament se conclut par : « Mon frère, venge-moi ! »", pere: "michel", generation: 5, ligneDirecte: false },

  /* ---------- Génération 4 ---------- */
  {
    id: "jean1900", mere: "denise", nom: "Jean de BRESSY de GUAST", dates: "1900 – 1987",
    naissance: "30 décembre 1900 à Marseille (déclaré à l'état-civil le 1ᵉʳ janvier 1901)", deces: "17 mai 1987 à Marseille, à 86 ans",
    lieu: "Cassis (propriété du Bestouan)",
    sosa: "8", generation: 4, ligneDirecte: true, pere: "michel",
    conjoints: [{ id: "denise", nom: "Denise FANTON d'ANDON", dates: "1903 – 1991", mariage: "x 11 mars 1924 à Cassis" }],
    enfants: ["mireille", "bernard", "jeanClaude", "alain"],
    bio: "La mort de son frère aîné Vincent en 1918 le marque à vie : il ment sur son âge pour s'engager à 17 ans en 1918. Officier au 24ᵉ Bataillon de Chasseurs Alpins, il participe à la guerre du Rif au Maroc en 1924-1925 aux côtés de son beau-frère Gustave FANTON d'ANDON (mort le 20 octobre 1925). Il séjourne à Belfort puis dans les Alpes-Maritimes (Villefranche) où il participe à la construction de la partie alpine de la Ligne Maginot. Surpris par l'offensive allemande du 10 mai 1940 en permission à Nice, son unité est démobilisée au château de Pompadour en juillet 1940. Officier dans l'armée d'armistice à Belley, il participe aux tentatives de soustraire des matériels à la commission d'armistice germano-italienne. En août 1944, il rejoint l'armée du Général de Lattre de Tassigny aux portes de Marseille comme officier de liaison logistique auprès des troupes américaines (décoré de la Bronze Star). Rayé des cadres par décision du Général de Gaulle, il est administrateur civil (en uniforme) dans la zone française de Berlin occupée, et vivra le blocus de Berlin avec sa famille. Retraité comme lieutenant-colonel en 1948 (à 47 ans), il se retire au Bestouan à Cassis. Denise FANTON d'ANDON, fille d'Henri FANTON d'ANDON et d'Eugénie ICARD, était écrivain sous le nom de plume de Denyse MAI ; elle meurt le 1ᵉʳ décembre 1991."
  },
  { id: "denise", nom: "Denise Marcelle Simone, dite « Denyse Mai », FANTON d'ANDON", dates: "1903 – 1991", deces: "1ᵉʳ décembre 1991", pere: "henriFanton", mere: "eugenieIcard", generation: 4, conjoints: [{ id: "jean1900", nom: "Jean de BRESSY de GUAST", dates: "1900 – 1987", mariage: "x 1924" }], note: "Écrivain sous le nom de plume de Denyse MAI, auteur de romans « à l'eau de rose ». Fille d'Henri FANTON d'ANDON et d'Eugénie ICARD." },
  { id: "mireille", nom: "Mireille de BRESSY de GUAST", dates: "", conjoints: [{ nom: "Jacques GIRARD" }], pere: "jean1900", generation: 4 },
  { id: "bernard", nom: "Bernard de BRESSY de GUAST", dates: "", conjoints: [{ nom: "Jeanne Marie COT-BRAME" }], pere: "jean1900", generation: 4 },
  { id: "jeanClaude", nom: "Jean-Claude de BRESSY de GUAST", dates: "", conjoints: [{ nom: "Francine TABOURIN" }], pere: "jean1900", generation: 4 },

  /* ---------- Génération 3 ---------- */
  {
    id: "alain", mere: "marieClaireNanta", nom: "Alain Louis Bernard de BRESSY de GUAST", dates: "1937 – 2005",
    sosa: "4", generation: 3, ligneDirecte: true, pere: "jean1900",
    conjoints: [{ id: "marieClaireNanta", nom: "Marie-Claire NANTA", dates: "1938 –", mariage: "x 1963" }],
    enfants: ["gael", "xavier", "yves", "herve", "alix", "juliette", "caroline"]
  },
  { id: "marieClaireNanta", nom: "Marie-Claire Geneviève NANTA", dates: "1938 – 2022", deces: "7 février 2022 à Valbonne (83 ans)", generation: 3, conjoints: [{ id: "alain", nom: "Alain Louis Bernard de BRESSY de GUAST", dates: "1937 – 2005", mariage: "x 1963" }] },
  { id: "gael", nom: "Gaël de BRESSY de GUAST", dates: "", pere: "alain", generation: 3, note: "Cité dans l'arbre Geneanet wikifrat (enfants d'Alain : Gaël, Xavier, Yves, Hervé, Alix, Juliette, Caroline)." },
  { id: "xavier", nom: "Xavier de BRESSY de GUAST", dates: "", conjoints: [{ nom: "Nathalie CHABLE" }], pere: "alain", generation: 3 },
  { id: "yves", nom: "Yves Jean François de BRESSY de GUAST", dates: "", conjoints: [{ nom: "Brigitte MARTIN" }], pere: "alain", generation: 3 },
  { id: "alix", nom: "Alix de BRESSY de GUAST", dates: "", pere: "alain", generation: 3 },
  { id: "juliette", nom: "Juliette de BRESSY de GUAST", dates: "", pere: "alain", generation: 3 },
  { id: "caroline", nom: "Caroline de BRESSY de GUAST", dates: "", pere: "alain", generation: 3 },

  /* ---------- Génération 2 ---------- */
  {
    id: "herve", nom: "Hervé Claude Marie de BRESSY de GUAST", dates: "1969 –",
    sosa: "2", generation: 2, ligneDirecte: true, pere: "alain",
    conjoints: [{ id: "isabelleFoltzer", nom: "Isabelle-Marie FOLTZER", dates: "1967 –", mariage: "x 1996" }],
    enfants: ["sophie1997", "emmanuelle2002", "raphaelle2005"],
    note: "A amendé et complété la notice familiale « Filiation BRESSY » (Maurice de BRESSY de GUAST, 1832-1872)."
  },
  { id: "isabelleFoltzer", nom: "Isabelle-Marie FOLTZER", dates: "1967 –", pere: "mauriceFoltzer", generation: 2, conjoints: [{ id: "herve", nom: "Hervé Claude Marie de BRESSY de GUAST", dates: "1969 –", mariage: "x 1996" }] },
  { id: "sophie1997", nom: "Sophie de BRESSY de GUAST", dates: "1997 –", pere: "herve", generation: 2 },
  { id: "emmanuelle2002", nom: "Emmanuelle de BRESSY de GUAST", dates: "2002 –", pere: "herve", generation: 2 },
  { id: "raphaelle2005", nom: "Raphaëlle Stéphanie Laure Marie de BRESSY de GUAST", dates: "2005 –", pere: "herve", generation: 2 }
];

/* ---------- Branche alliée : la famille de GUAST (branche souche) ---------- */
PERSONNES.push(
  {
    id: "bertrandGuast", nom: "Bertrand de GUAST", dates: "acte du 9 novembre 1297",
    lieu: "Vigone (Italie) → Le Thor (XIIᵉ s.)", generation: "GUAST",
    bio: "Acte du 9 novembre 1297 le qualifiant de « noble chevalier gentilhomme » : la famille de GUAST (autrefois du GUAST, du GUA ou du GAST) est de noblesse immémoriale. Originaire de la région de Vigone en Italie, fixée au Thor au XIIᵉ siècle, elle possédait de nombreux fiefs à Vigone dont le marquisat.",
    enfants: ["brancheEspagne", "brancheAnjou", "brancheThor"]
  },
  { id: "brancheEspagne", nom: "Branche d'Espagne", dates: "", pere: "bertrandGuast", generation: "GUAST", note: "Un commandant en chef des armées de Charles Quint, dit marquis d'AVALOS par les Espagnols.", enfants: ["marquisDavalos"] },
  { id: "marquisDavalos", nom: "Marquis d'AVALOS", dates: "", pere: "brancheEspagne", generation: "GUAST", note: "Commandant en chef des armées de Charles Quint (branche détachée en Espagne)." },
  { id: "brancheAnjou", nom: "Branche d'Anjou et de Touraine", dates: "XVᵉ s.", pere: "bertrandGuast", generation: "GUAST", note: "Installée à la suite du Roi René ; fournit les gouverneurs d'Amboise (branche éteinte au XVIIIᵉ s.).", enfants: ["louisBeranger", "michelGuast", "pierreGuast"] },
  { id: "louisBeranger", nom: "Louis-Béranger de GUAST", dates: "1530 – 1575", pere: "brancheAnjou", generation: "GUAST", bio: "L'un des personnages principaux de l'Histoire de France à la fin du règne de Charles IX et au début de celui d'Henri III, dont il fut le premier ministre de fait." },
  { id: "michelGuast", nom: "Michel de GUAST", dates: "", pere: "brancheAnjou", generation: "GUAST", conjoints: [{ nom: "Antoinette de MONTMORENCY", mariage: "x 1589" }], note: "Frère cadet de Louis-Béranger ; exécuta le Cardinal de Guise sur ordre du Roi, puis épousa en 1589 Antoinette de Montmorency." },
  { id: "pierreGuast", nom: "Pierre de GUAST", dates: "1560 – 1630", pere: "brancheAnjou", generation: "GUAST", bio: "Sous Henri IV, vice-amiral et lieutenant général de l'Acadie. Il fonda en 1618 avec Champlain la ville de Québec. Sa branche fournit pendant plus d'un siècle les gouverneurs d'Amboise avant de s'éteindre au XVIIIᵉ siècle." },
  { id: "brancheThor", nom: "Branche du Thor", dates: "", pere: "bertrandGuast", generation: "GUAST", note: "Baillis, commandeurs et chevaliers de l'ordre de Malte, officiers des galères du Roi de France en Méditerranée. Fondue en 1781 dans la famille de BRESSY.", enfants: ["michelFrancoisGuast"] },
  { id: "michelFrancoisGuast", nom: "Michel et François de GUAST (frères)", dates: "1673", pere: "brancheThor", generation: "GUAST", note: "Construisirent en 1673 l'autel latéral de l'église Notre-Dame du Lac du Thor (fondée en 1202) et y firent encastrer leurs armes avec la permission de l'évêque de Cavaillon. Les BRESSY, héritiers des GUAST, les firent réparer au XVIIIᵉ siècle en y accolant leurs propres armes." }
);

/* Index par id */
const PERSONNES_INDEX = {};
PERSONNES.forEach(p => { PERSONNES_INDEX[p.id] = p; });

/* Renvoie les liens familiaux complets d'une personne pour la fiche */
function fichePersonne(id) {
  const p = PERSONNES_INDEX[id];
  if (!p) return null;
  return {
    ...p,
    pereObj: p.pere ? PERSONNES_INDEX[p.pere] : null,
    enfantsObj: (p.enfants || []).map(e => PERSONNES_INDEX[e]).filter(Boolean),
    conjointsObj: (p.conjoints || []).map(c => c.id ? { ...c, obj: PERSONNES_INDEX[c.id] } : c)
  };
}

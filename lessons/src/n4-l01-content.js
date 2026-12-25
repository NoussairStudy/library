/* LinguaSolo – Level 4 (B2), Lesson 1: arguing a point of view: the present subjunctive (necessity, will, doubt, feelings) vs the indicative (certainty, opinion), argument connectors.
   Also the free trial lesson for students who start at B2: it assumes B1 (all indicative tenses, relative pronouns, simple connectors)
   and refers to no earlier lesson. Grammaire progressive (avancé) used as a topic guide only. */
const LESSON = {
  id: "tcf-s4-l01",
  level: 4,
  course: "French & Exam TCF Canada / TEF Canada · Niveau 4 (B2)",
  number: 1,
  total: 40,
  title: "Argumenter : il faut que, je doute que… le subjonctif",
  subtitle: "Form and use the present subjunctive, choose between subjunctive and indicative after opinion verbs, and build a structured argument with connectors",
  short: { s7d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Diagnostic", s1: "Les sons", s2: "Former le subjonctif", s3: "Subjonctif ou indicatif ?", s4: "Les connecteurs", s5: "Écoute", s6: "TCF tâche 3", s6e: "TEF section B", s7: "Lecture", s8: "Défi final", hw: "Travail supplémentaire" },
  canSay: [
    "Express necessity and will: <span class='fr'>Il faut que la ville soit plus verte. Je voudrais que les transports soient gratuits.</span>",
    "Express doubt and feelings: <span class='fr'>Je doute que ce projet réussisse. Je suis contente que vous puissiez venir.</span>",
    "Choose the right mood: <span class='fr'>Je pense que c'est utile</span> but <span class='fr'>Je ne pense pas que ce soit utile</span>.",
    "Structure an argument: <span class='fr'>D'abord… De plus… Cependant… Par conséquent… En conclusion…</span>",
    "Defend an opinion on a social topic (TCF Task 3) or convince someone (TEF Section B).",
    "Write a synthesis and an opinion (TCF writing Task 3) or an argued letter of 200 words (TEF writing Section B)."
  ],
  introHtml: { tcf: "<div class='info'>Bienvenue au niveau 4. Cette leçon est pour les étudiants de niveau <b>B2</b> : vous maîtrisez déjà les temps de l'indicatif. Aujourd'hui, vous apprenez l'outil principal de l'argumentation en français : le <b>subjonctif présent</b> (<span class='fr'>il faut que je sois, je doute qu'il vienne</span>), et les <b>connecteurs</b> qui organisent un raisonnement.<br><br>From this level, everything is in French. You train the TCF tasks that match B2: a radio debate, an opinion article, <b>speaking Task 3</b> (defend a point of view) and <b>writing Task 3</b> (compare two documents, then give your opinion, 120 to 180 words). The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>",
    tef: "<div class='info'>Bienvenue au niveau 4. Cette leçon est pour les étudiants de niveau <b>B2</b> : vous maîtrisez déjà les temps de l'indicatif. Aujourd'hui, vous apprenez l'outil principal de l'argumentation en français : le <b>subjonctif présent</b> (<span class='fr'>il faut que je sois, je doute qu'il vienne</span>), et les <b>connecteurs</b> qui organisent un raisonnement.<br><br>From this level, everything is in French. You train the TEF tasks that match B2: a radio debate, an opinion article, <b>speaking Section B</b> (convince a friend, 10 minutes) and <b>writing Section B</b> (an argued text of at least 200 words). The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>" },
  aboutHtml: { tcf: "<h3>Pourquoi c'est important pour le TCF</h3><p>Pour obtenir B2 (NCLC 7 - 9) en tâche 3, orale et écrite, il faut nuancer et organiser ses idées. Les correcteurs attendent le subjonctif après <span class='fr'>il faut que, je ne pense pas que, il est important que</span>, et des connecteurs variés.</p>",
    tef: "<h3>Pourquoi c'est important pour le TEF</h3><p>La section B, à l'oral comme à l'écrit, évalue votre capacité à argumenter. Le subjonctif (<span class='fr'>il faudrait que tu viennes</span>) et des connecteurs logiques font passer une production de B1 à B2 (NCLC 7 - 9).</p>" },
  breakHtml: "<div class='info'>Pause active. Quatre questions d'opinion. Enregistrez-vous, écoutez, comparez avec le modèle, puis <b>enregistrez une deuxième fois</b>.</div>",
  nextLesson: "Leçon 2 du niveau 4",
  videos: {},
  stages: [
  /* ===================== DIAGNOSTIC ===================== */
  {
    id: "s0", part: 1, minutes: 7, title: "Échauffement : les bases de B1",
    exam: "Le subjonctif se construit à partir du présent de l'indicatif (ils parlent → que je parle). Vérifions d'abord ces formes.",
    blocks: [
      { t: "teach", html: `<div class="info">Vérification rapide des bases. Répondez vite et dites chaque réponse à voix haute.</div>
<div class="rule">Présent, 3<sup>e</sup> personne du pluriel : <span class="fr">ils parlent, ils finissent, ils prennent, ils viennent, ils doivent, ils boivent</span>.<br>
Opinion à l'indicatif : <span class="fr">Je pense que…, Je crois que…, Il est clair que…</span> + indicatif.</div>`},
      { t: "mc", q: "<span class='fr'>prendre</span> → <span class='fr'>ils ___</span>", o: ["prendent", "prennent", "prenent"], a: 1, exp: "<span class='fr'>ils prennent</span>" },
      { t: "mc", q: "<span class='fr'>venir</span> → <span class='fr'>ils ___</span>", o: ["venent", "viennent", "vont"], a: 1, exp: "<span class='fr'>ils viennent</span>" },
      { t: "mc", q: "<span class='fr'>Je pense que cette idée ___ bonne.</span>", o: ["est", "soit"], a: 0, exp: "Affirmative opinion → indicative: <span class='fr'>est</span>." },
      { t: "type", q: "Présent : <span class='fr'>ils (choisir)</span>", a: ["ils choisissent"], hint: "-issent", exp: "<span class='fr'>ils choisissent</span>" },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [
        { cue: "They (men) take the metro.", fr: "Ils prennent le métro." },
        { cue: "They come by bike.", fr: "Ils viennent à vélo." },
        { cue: "I think that it is useful.", fr: "Je pense que c'est utile." },
        { cue: "It is clear that the city is changing.", fr: "Il est clair que la ville change." } ] }
    ]
  },
  /* ===================== SOUNDS ===================== */
  {
    id: "s1", part: 1, minutes: 7, title: "Les sons : reconnaître le subjonctif à l'oral",
    exam: "À l'oral, beaucoup de formes du subjonctif sonnent comme le présent. Les verbes irréguliers, eux, s'entendent : <span class='fr'>qu'il fasse, qu'il aille, qu'il soit</span>. Ce sont eux qui donnent des points.",
    blocks: [
      { t: "teach", topic: "sounds", html: `
<h4>Ce qui s'entend et ce qui ne s'entend pas</h4>
<div class="rule"><table><tr><th>Indicatif</th><th>Subjonctif</th><th>Différence ?</th></tr>
<tr><td><span class="fr">il parle</span></td><td><span class="fr">qu'il parle</span></td><td>même son</td></tr>
<tr><td><span class="fr">il finit</span> <span class="ipa">/fi.ni/</span></td><td><span class="fr">qu'il finisse</span> <span class="ipa">/fi.nis/</span></td><td>on entend <span class="ipa">/s/</span></td></tr>
<tr><td><span class="fr">il fait</span> <span class="ipa">/fɛ/</span></td><td><span class="fr">qu'il fasse</span> <span class="ipa">/fas/</span></td><td>très différent</td></tr>
<tr><td><span class="fr">il va</span> <span class="ipa">/va/</span></td><td><span class="fr">qu'il aille</span> <span class="ipa">/aj/</span></td><td>très différent</td></tr>
<tr><td><span class="fr">il est</span> <span class="ipa">/ɛ/</span></td><td><span class="fr">qu'il soit</span> <span class="ipa">/swa/</span></td><td>très différent</td></tr>
<tr><td><span class="fr">nous parlons</span></td><td><span class="fr">que nous parlions</span> <span class="ipa">/paʁ.ljɔ̃/</span></td><td>on entend <span class="ipa">/j/</span></td></tr></table></div>
<div class="tip">In English: after <span class="fr">il faut que</span>, listen for the irregular forms: they are the ones the examiner notices.</div>`},
      { t: "mc", q: "Écoutez : <button class='play' data-say='Il faut qu&#39;il fasse attention.'>Écouter</button> Le verbe est…", o: ["faire, au subjonctif", "faire, au présent", "falloir, au futur"], a: 0, exp: "<span class='fr'>qu'il fasse</span> /fas/" },
      { t: "mc", q: "Écoutez : <button class='play' data-say='Je veux que tu ailles chez le médecin.'>Écouter</button> Le verbe est…", o: ["avoir", "aller"], a: 1, exp: "<span class='fr'>que tu ailles</span> = aller au subjonctif." },
      { t: "mc", q: "Écoutez : <button class='play' data-say='Il est possible que ce soit trop tard.'>Écouter</button>", o: ["ce soit = être au subjonctif", "ce soit = savoir"], a: 0, exp: "<span class='fr'>que ce soit</span>" },
      { t: "oral", kid: "o1", mode: "repeat", title: "Répétez", items: [
        { fr: "Il faut que je sois à l'heure.", en: "I have to be on time." },
        { fr: "Je veux que tu fasses un effort.", en: "I want you to make an effort." },
        { fr: "Il est important que nous allions voter.", en: "It is important that we go and vote." },
        { fr: "Je doute qu'il puisse venir.", en: "I doubt he can come." } ] }
    ]
  },
  /* ===================== FORMATION ===================== */
  {
    id: "s2", part: 1, minutes: 15, title: "Former le subjonctif présent",
    exam: "Un subjonctif mal formé (<i>qu'il fait</i> au lieu de <span class='fr'>qu'il fasse</span>) est une erreur que les correcteurs de B2 remarquent immédiatement.",
    blocks: [
      { t: "teach", topic: "form", html: `
<h4>La règle générale</h4>
<div class="rule">Radical de <b>ils</b> au présent, sans <b>-ent</b> + <b>-e, -es, -e, -ions, -iez, -ent</b>.<br>
<span class="fr">ils parlent</span> → <span class="fr">que je parle</span> ; <span class="fr">ils finissent</span> → <span class="fr">que je finisse</span> ; <span class="fr">ils partent</span> → <span class="fr">que je parte</span><br>
Verbes à deux radicaux : <b>nous</b> et <b>vous</b> prennent le radical de l'imparfait :<br>
<span class="fr">que je prenne, que nous prenions</span> ; <span class="fr">que je vienne, que nous venions</span> ; <span class="fr">que je doive, que nous devions</span> ; <span class="fr">que je boive, que nous buvions</span></div>
<h4>Les irréguliers à connaître par cœur</h4>
<div class="rule"><table><tr><th>être</th><th>avoir</th><th>aller</th><th>faire</th></tr>
<tr><td><span class="fr">que je sois</span></td><td><span class="fr">que j'aie</span></td><td><span class="fr">que j'aille</span></td><td><span class="fr">que je fasse</span></td></tr>
<tr><td><span class="fr">que tu sois</span></td><td><span class="fr">que tu aies</span></td><td><span class="fr">que tu ailles</span></td><td><span class="fr">que tu fasses</span></td></tr>
<tr><td><span class="fr">qu'il soit</span></td><td><span class="fr">qu'il ait</span></td><td><span class="fr">qu'il aille</span></td><td><span class="fr">qu'il fasse</span></td></tr>
<tr><td><span class="fr">que nous soyons</span></td><td><span class="fr">que nous ayons</span></td><td><span class="fr">que nous allions</span></td><td><span class="fr">que nous fassions</span></td></tr>
<tr><td><span class="fr">que vous soyez</span></td><td><span class="fr">que vous ayez</span></td><td><span class="fr">que vous alliez</span></td><td><span class="fr">que vous fassiez</span></td></tr>
<tr><td><span class="fr">qu'ils soient</span></td><td><span class="fr">qu'ils aient</span></td><td><span class="fr">qu'ils aillent</span></td><td><span class="fr">qu'ils fassent</span></td></tr></table>
Aussi : <span class="fr">pouvoir → que je puisse</span> ; <span class="fr">savoir → que je sache</span> ; <span class="fr">vouloir → que je veuille, que nous voulions</span> ; <span class="fr">falloir → qu'il faille</span>.</div>
<div class="mistake">✗ <i>qu'il soye</i>, <i>que j'aye</i> → ✓ <span class="fr">qu'il soit</span>, <span class="fr">que j'aie</span></div>`},
      { t: "mc", topic: "form", q: "<span class='fr'>finir</span> → <span class='fr'>que tu ___</span>", o: ["finis", "finisses", "finisse"], a: 1, exp: "ils finissent → <span class='fr'>que tu finisses</span>." },
      { t: "mc", topic: "form", q: "<span class='fr'>prendre</span> → <span class='fr'>que nous ___</span>", o: ["prenions", "prennions", "prenons"], a: 0, exp: "nous takes the imparfait stem: <span class='fr'>que nous prenions</span>." },
      { t: "mc", topic: "form", q: "<span class='fr'>être</span> → <span class='fr'>que vous ___</span>", o: ["soyez", "soyiez", "êtes"], a: 0, exp: "<span class='fr'>que vous soyez</span> (no i)" },
      { t: "mc", topic: "form", q: "<span class='fr'>pouvoir</span> → <span class='fr'>qu'ils ___</span>", o: ["peuvent", "puissent", "pouvent"], a: 1, exp: "<span class='fr'>qu'ils puissent</span>" },
      { t: "mc", topic: "form", q: "<span class='fr'>avoir</span> → <span class='fr'>qu'il ___</span>", o: ["ait", "aie", "a"], a: 0, exp: "<span class='fr'>qu'il ait</span> ; que j'aie, que tu aies." },
      { t: "type", topic: "form", q: "Subjonctif : <span class='fr'>que je (faire)</span>", a: ["que je fasse"], hint: "fass-", exp: "<span class='fr'>que je fasse</span>" },
      { t: "type", topic: "form", q: "Subjonctif : <span class='fr'>que nous (aller)</span>", a: ["que nous allions"], hint: "nous: imparfait stem", exp: "<span class='fr'>que nous allions</span>" },
      { t: "type", topic: "form", q: "Subjonctif : <span class='fr'>qu'elle (venir)</span>", a: ["qu'elle vienne"], hint: "ils viennent", exp: "<span class='fr'>qu'elle vienne</span>" },
      { t: "type", topic: "form", q: "Subjonctif : <span class='fr'>que tu (savoir)</span>", a: ["que tu saches"], hint: "sach-", exp: "<span class='fr'>que tu saches</span>" },
      { t: "gaps", topic: "form", q: "Mettez les verbes au subjonctif :", text: "Il faut que les citoyens ___ (être) informés, que la mairie ___ (faire) une consultation et que nous ___ (pouvoir) donner notre avis.", a: [["soient"], ["fasse"], ["puissions"]], hint: "être / faire / pouvoir", exp: "Gap 1 : <span class='fr'>soient</span>. Gap 2 : <span class='fr'>fasse</span>. Gap 3 : <span class='fr'>puissions</span>." },
      { t: "oral", kid: "o2", mode: "cue", title: "Réponse rapide : la bonne forme", intro: "Dites la forme complète avec que.", items: [
        { cue: "être, je", fr: "que je sois" },
        { cue: "avoir, nous", fr: "que nous ayons" },
        { cue: "aller, ils", fr: "qu'ils aillent" },
        { cue: "faire, vous", fr: "que vous fassiez" },
        { cue: "pouvoir, tu", fr: "que tu puisses" },
        { cue: "prendre, nous", fr: "que nous prenions" } ] }
    ]
  },
  /* ===================== USES ===================== */
  {
    id: "s3", part: 1, minutes: 16, title: "Subjonctif ou indicatif ? La règle de la certitude",
    exam: "La question n'est pas « quel verbe ? », mais « est-ce un fait certain, ou une idée dans la tête de quelqu'un : volonté, nécessité, doute, émotion ? »",
    blocks: [
      { t: "teach", topic: "mood", html: `
<h4>Après « que », deux familles</h4>
<div class="rule"><table><tr><th>Subjonctif : pas un fait certain</th><th>Indicatif : un fait, une certitude, une opinion affirmée</th></tr>
<tr><td><b>Nécessité</b> : <span class="fr">il faut que, il est nécessaire / important / essentiel que</span></td><td><b>Certitude</b> : <span class="fr">il est clair / évident / certain que, je suis sûr que</span></td></tr>
<tr><td><b>Volonté</b> : <span class="fr">je veux que, je voudrais que, je souhaite que, je propose que</span></td><td><b>Opinion affirmative</b> : <span class="fr">je pense que, je crois que, je trouve que, il me semble que</span></td></tr>
<tr><td><b>Doute, possibilité</b> : <span class="fr">je doute que, il est possible que, je ne pense pas que, je ne crois pas que</span></td><td><b>Probabilité</b> : <span class="fr">il est probable que</span></td></tr>
<tr><td><b>Émotion</b> : <span class="fr">je suis content / triste / surpris que, j'ai peur que, c'est dommage que</span></td><td><b>Déclaration</b> : <span class="fr">je dis que, j'ai appris que</span></td></tr></table>
Exemples : <span class="fr">Je pense que le projet <b>est</b> utile.</span> / <span class="fr">Je ne pense pas que le projet <b>soit</b> utile.</span> / <span class="fr">Il est évident qu'il <b>faut</b> agir.</span> / <span class="fr">Il est possible qu'il <b>faille</b> attendre.</span></div>
<div class="rule"><b>Même sujet → infinitif</b> : <span class="fr">Je veux partir.</span> (et non <i>je veux que je parte</i>) ; <span class="fr">Je suis content d'être ici.</span></div>
<div class="tip">In English: if the sentence says "I want / it's necessary / I doubt / I'm glad that…", French needs the subjunctive. If it says "I think / it's clear that…" (affirmative), keep the indicative.</div>
<div class="mistake">✗ <i>Je pense que ce soit une bonne idée.</i> → ✓ <span class="fr">Je pense que c'est une bonne idée.</span> ✗ <i>Il faut que tu viens.</i> → ✓ <span class="fr">Il faut que tu viennes.</span></div>`},
      { t: "mc", topic: "mood", q: "<span class='fr'>Il est important que tout le monde ___ accès aux transports.</span>", o: ["a", "ait"], a: 1, exp: "Necessity → subjunctive: <span class='fr'>ait</span>." },
      { t: "mc", topic: "mood", q: "<span class='fr'>Il est évident que la pollution ___ un problème.</span>", o: ["est", "soit"], a: 0, exp: "Certainty → indicative." },
      { t: "mc", topic: "mood", q: "<span class='fr'>Je ne crois pas que cette mesure ___ efficace.</span>", o: ["est", "soit"], a: 1, exp: "Negative opinion → doubt → subjunctive." },
      { t: "mc", topic: "mood", q: "<span class='fr'>Je crois que nous ___ trouver une solution.</span>", o: ["pouvons", "puissions"], a: 0, exp: "Affirmative opinion → indicative." },
      { t: "mc", topic: "mood", q: "<span class='fr'>Je suis surprise que tu ne ___ pas au courant.</span>", o: ["es", "sois"], a: 1, exp: "Emotion → subjunctive." },
      { t: "mc", topic: "mood", q: "« I want to leave » :", o: ["Je veux que je parte.", "Je veux partir."], a: 1, exp: "Same subject → infinitive." },
      { t: "type", topic: "mood", q: "Transformez au négatif : <span class='fr'>Je pense que c'est réaliste.</span>", a: ["Je ne pense pas que ce soit réaliste."], hint: "ne … pas que → subjonctif", exp: "<span class='fr'>Je ne pense pas que ce soit réaliste.</span>" },
      { t: "type", topic: "mood", q: "Traduisez : <b>It is necessary that the city make an effort.</b>", a: ["Il faut que la ville fasse un effort.", "Il est nécessaire que la ville fasse un effort."], hint: "fasse", exp: "<span class='fr'>Il faut que la ville fasse un effort.</span>" },
      { t: "type", topic: "mood", q: "Traduisez : <b>I'm glad you can come.</b> (vous)", a: ["Je suis content que vous puissiez venir.", "Je suis contente que vous puissiez venir.", "Je suis heureux que vous puissiez venir.", "Je suis heureuse que vous puissiez venir."], hint: "puissiez", exp: "<span class='fr'>Je suis content(e) que vous puissiez venir.</span>" },
      { t: "gaps", topic: "mood", q: "Subjonctif ou indicatif ?", text: "Je trouve que le vélo ___ (être) pratique, mais je doute que tout le monde ___ (vouloir) pédaler en hiver. Il est probable que la ville ___ (devoir) trouver d'autres solutions.", a: [["est"], ["veuille"], ["devra", "doit", "devrait"]], hint: "opinion affirmative / doute / probabilité", exp: "Gap 1 : <span class='fr'>est</span> (affirmative opinion). Gap 2 : <span class='fr'>veuille</span> (doubt). Gap 3 : <span class='fr'>devra / doit</span> (il est probable que → indicative)." },
      { t: "order", topic: "mood", q: "Construisez : <b>I would like the transport to be free.</b>", w: ["Je", "voudrais", "que", "les", "transports", "soient", "gratuits."], exp: "<span class='fr'>Je voudrais que les transports soient gratuits.</span>" },
      { t: "oral", kid: "o3", mode: "cue", title: "Subjonctif ou indicatif ? À voix haute", items: [
        { cue: "It is necessary that we act now.", fr: "Il faut que nous agissions maintenant." },
        { cue: "I don't think that it is a good idea.", fr: "Je ne pense pas que ce soit une bonne idée." },
        { cue: "I think that it is a good idea.", fr: "Je pense que c'est une bonne idée." },
        { cue: "I'm afraid that it is too late.", fr: "J'ai peur que ce soit trop tard." },
        { cue: "It is clear that the city is changing.", fr: "Il est clair que la ville change." },
        { cue: "I want you (tu) to know the truth.", fr: "Je veux que tu saches la vérité." } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : vos opinions", isBreak: true },
  /* ===================== CONNECTORS ===================== */
  {
    id: "s4", part: 2, minutes: 13, title: "Les connecteurs de l'argumentation",
    exam: "Les grilles d'évaluation du TCF et du TEF ont une ligne « cohérence » : des idées reliées par des connecteurs variés et justes.",
    blocks: [
      { t: "teach", topic: "conn", html: `
<h4>Organiser un raisonnement</h4>
<div class="rule"><table><tr><th>Fonction</th><th>Connecteurs</th></tr>
<tr><td>Introduire, énumérer</td><td><span class="fr">tout d'abord, en premier lieu, ensuite, de plus, en outre, enfin</span></td></tr>
<tr><td>Opposer, nuancer</td><td><span class="fr">cependant, pourtant, néanmoins, en revanche, par contre, alors que</span></td></tr>
<tr><td>Concéder</td><td><span class="fr">certes … mais ; il est vrai que … toutefois</span></td></tr>
<tr><td>Cause</td><td><span class="fr">car, puisque, étant donné que, en raison de + nom</span></td></tr>
<tr><td>Conséquence</td><td><span class="fr">donc, par conséquent, c'est pourquoi, ainsi</span></td></tr>
<tr><td>Exemple</td><td><span class="fr">par exemple, notamment, comme le montre …</span></td></tr>
<tr><td>Conclure</td><td><span class="fr">en conclusion, pour conclure, en somme, bref</span></td></tr></table></div>
<div class="rule">Le schéma qui marche : <b>thèse</b> (<span class="fr">À mon avis, il faut que…</span>) → <b>argument + exemple</b> → <b>concession</b> (<span class="fr">Certes, …, mais…</span>) → <b>conclusion</b>.</div>
<div class="mistake">✗ <i>Mais cependant…</i> (two connectors for the same idea) ✗ <i>en raison de il pleut</i> → ✓ <span class="fr">en raison de la pluie</span> / <span class="fr">parce qu'il pleut</span></div>`},
      { t: "mc", topic: "conn", q: "<span class='fr'>Le métro est rapide. ___, il est souvent bondé.</span>", o: ["En revanche", "Par conséquent", "De plus"], a: 0, exp: "Opposition: <span class='fr'>En revanche</span>. bondé = crowded." },
      { t: "mc", topic: "conn", q: "<span class='fr'>Les loyers augmentent ; ___, beaucoup de familles quittent le centre.</span>", o: ["pourtant", "par conséquent", "certes"], a: 1, exp: "Consequence: <span class='fr'>par conséquent</span>." },
      { t: "mc", topic: "conn", q: "<span class='fr'>Le projet a été retardé ___ la grève.</span>", o: ["car", "en raison de", "puisque"], a: 1, exp: "+ noun: <span class='fr'>en raison de la grève</span>." },
      { t: "mc", topic: "conn", q: "Concession :", o: ["Certes, le vélo est écologique, mais il n'est pas adapté à tout le monde.", "Donc, le vélo est écologique, mais…"], a: 0, exp: "<span class='fr'>Certes … mais</span> = I admit … but." },
      { t: "type", topic: "conn", q: "Reliez avec <b>étant donné que</b> : <span class='fr'>Les bus sont gratuits. Plus de gens les prennent.</span>", a: ["Étant donné que les bus sont gratuits, plus de gens les prennent."], alt: ["Plus de gens prennent les bus étant donné qu'ils sont gratuits.", "Étant donné que les bus sont gratuits, davantage de gens les prennent."], hint: "Étant donné que …, …", exp: "<span class='fr'>Étant donné que les bus sont gratuits, plus de gens les prennent.</span>" },
      { t: "type", topic: "conn", q: "Traduisez : <b>Admittedly, it is expensive, but it is necessary.</b>", a: ["Certes, c'est cher, mais c'est nécessaire."], alt: ["Certes c'est cher, mais c'est nécessaire.", "Il est vrai que c'est cher, mais c'est nécessaire."], hint: "Certes, …, mais …", exp: "<span class='fr'>Certes, c'est cher, mais c'est nécessaire.</span>" },
      { t: "gaps", topic: "conn", q: "Complétez avec : <b>certes · de plus · en conclusion · par conséquent</b>", text: "La ville veut fermer le centre aux voitures. ___, l'air sera plus propre. ___, les rues seront plus calmes. ___, certains commerçants vont perdre des clients, mais d'autres en gagneront. ___, je soutiens ce projet.", a: [["Par conséquent"], ["De plus"], ["Certes"], ["En conclusion"]], hint: "consequence / addition / concession / conclusion", exp: "Gap 1 : <span class='fr'>Par conséquent</span>. Gap 2 : <span class='fr'>De plus</span>. Gap 3 : <span class='fr'>Certes</span>. Gap 4 : <span class='fr'>En conclusion</span>." },
      { t: "oral", kid: "o4", mode: "cue", title: "Les connecteurs, à voix haute", items: [
        { cue: "First of all, it is good for health.", fr: "Tout d'abord, c'est bon pour la santé." },
        { cue: "Moreover, it is cheaper.", fr: "De plus, c'est moins cher." },
        { cue: "However, not everyone agrees.", fr: "Cependant, tout le monde n'est pas d'accord." },
        { cue: "Admittedly it is difficult, but it is possible.", fr: "Certes, c'est difficile, mais c'est possible." },
        { cue: "That is why I support this project.", fr: "C'est pourquoi je soutiens ce projet." } ] }
    ]
  },
  /* ===================== LISTENING ===================== */
  {
    id: "s5", part: 2, minutes: 13, title: { tcf: "TCF, compréhension orale : un débat à la radio", tef: "TEF, compréhension orale : un débat à la radio" },
    exam: { tcf: "Les questions B2 du TCF portent sur des débats et des interviews : il faut repérer la position de chaque personne et ses arguments. L'enregistrement passe <b>une seule fois</b>.", tef: "Dans la dernière partie du TEF, on entend des débats et des chroniques : les questions portent sur les opinions et les nuances. Lisez les questions avant, puis écoutez <b>une fois</b>." },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> 39 questions, 35 minutes, de A1 à C2. À partir de B2, les documents sont des débats, des interviews et des reportages : on vous demande la position des personnes, leurs arguments et leurs nuances.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> 40 questions, 40 minutes. La dernière partie présente des documents longs (débats, chroniques) : questions sur l'opinion, l'argument principal et le ton.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale (B2).</b><ol style=\"margin:4px 0\"><li><b>Avant :</b> le titre annonce le débat. Prévoyez les deux positions possibles (pour / contre).</li><li><b>Pendant :</b> pour chaque personne, notez + ou − et un mot-clé d'argument. Les connecteurs (<i>certes, cependant, en revanche</i>) annoncent une nuance.</li><li><b>Après :</b> la bonne réponse reformule ; méfiez-vous des réponses qui reprennent les mots exacts mais changent le sens.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale (débat).</b><ol style=\"margin:4px 0\"><li><b>Avant :</b> lisez les questions et repérez qui est concerné (la maire ? le commerçant ?).</li><li><b>Pendant :</b> écoutez les marqueurs de position : <i>je suis favorable à, je m'oppose à, je doute que</i>.</li><li><b>Après :</b> choisissez la réponse qui garde la nuance (« plutôt favorable », « favorable sous conditions »).</li></ol></div>" } },
      { t: "listen", id: "d1", title: "« Faut-il fermer le centre-ville aux voitures ? »",
        intro: "Une émission de radio réunit une conseillère municipale et un commerçant. Nouveaux mots : <span class='fr'>une zone piétonne</span> = a pedestrian zone, <span class='fr'>un commerçant</span> = a shopkeeper, <span class='fr'>le chiffre d'affaires</span> = turnover, <span class='fr'>les livraisons</span> = deliveries, <span class='fr'>une navette</span> = a shuttle.",
        lines: [
          { who: "L'animateur", v: "m", fr: "Madame Benali, votre conseil veut transformer le centre-ville en zone piétonne. Pourquoi ?" },
          { who: "Madame Benali", v: "f", fr: "Il est urgent que nous réduisions la pollution. Dans certaines rues, l'air est deux fois plus pollué que la norme. Il faut que les familles puissent marcher en sécurité." },
          { who: "L'animateur", v: "m", fr: "Monsieur Côté, vous êtes commerçant rue Principale. Vous êtes contre ?" },
          { who: "Monsieur Côté", v: "m", fr: "Je ne suis pas contre l'idée. Certes, une rue sans voitures est plus agréable. Cependant, je doute que nos clients viennent à pied depuis la banlieue. Si le chiffre d'affaires baisse, des commerces vont fermer." },
          { who: "Madame Benali", v: "f", fr: "Justement, nous proposons une navette gratuite depuis les grands stationnements. Et les études montrent que les piétons achètent plus souvent." },
          { who: "Monsieur Côté", v: "m", fr: "Peut-être, mais il faudrait que les livraisons restent possibles le matin. Sinon, c'est impossible pour nous." },
          { who: "Madame Benali", v: "f", fr: "C'est prévu : les livraisons seront autorisées jusqu'à onze heures." },
          { who: "Monsieur Côté", v: "m", fr: "Alors, je suis prêt à essayer, à condition que l'on fasse un bilan après un an." }
        ] },
      { t: "mc", kid: "lt1", exam: "tcf", topic: "listening", q: "Quel est l'argument principal de Madame Benali ?", o: ["l'économie des commerces", "la santé et la sécurité", "le prix du stationnement"], a: 1, exp: "<span class='fr'>réduire la pollution … marcher en sécurité</span>" },
      { t: "mc", kid: "lt2", exam: "tcf", topic: "listening", q: "Au début, Monsieur Côté…", o: ["rejette totalement le projet", "accepte le principe mais craint pour son commerce", "soutient le projet sans réserve"], a: 1, exp: "<span class='fr'>Je ne suis pas contre l'idée. Certes… Cependant, je doute que…</span>" },
      { t: "mc", kid: "lt3", exam: "tcf", topic: "listening", q: "Que propose la ville pour les clients de la banlieue ?", o: ["des places de stationnement dans le centre", "une navette gratuite", "des réductions dans les magasins"], a: 1, exp: "<span class='fr'>une navette gratuite depuis les grands stationnements</span>" },
      { t: "mc", kid: "lt4", exam: "tcf", topic: "listening", q: "À la fin, la position de Monsieur Côté est…", o: ["favorable sous conditions", "toujours opposée", "indifférente"], a: 0, exp: "<span class='fr'>je suis prêt à essayer, à condition que l'on fasse un bilan après un an</span>" },
      { t: "mc", kid: "le1", exam: "tef", topic: "listening", q: "Le sujet du débat est…", o: ["la création d'une zone piétonne", "la construction d'un stationnement", "la fermeture des commerces"], a: 0, exp: "<span class='fr'>transformer le centre-ville en zone piétonne</span>" },
      { t: "mc", kid: "le2", exam: "tef", topic: "listening", q: "Selon Madame Benali, les piétons…", o: ["dépensent moins", "achètent plus souvent", "ne vont pas dans les commerces"], a: 1, exp: "<span class='fr'>les piétons achètent plus souvent</span>" },
      { t: "mc", kid: "le3", exam: "tef", topic: "listening", q: "La condition de Monsieur Côté sur les livraisons :", o: ["qu'elles soient interdites", "qu'elles restent possibles le matin", "qu'elles se fassent la nuit"], a: 1, exp: "<span class='fr'>il faudrait que les livraisons restent possibles le matin</span>" },
      { t: "mc", kid: "le4", exam: "tef", topic: "listening", q: "Quel est le ton de l'échange ?", o: ["agressif", "constructif", "ironique"], a: 1, exp: "Each side answers the other's worries and they reach a compromise." },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Il faut que les familles puissent marcher en sécurité.'>Écouter</button>", a: ["Il faut que les familles puissent marcher en sécurité."], hint: "puissent", exp: "<span class='fr'>Il faut que les familles puissent marcher en sécurité.</span>" },
      { t: "oral", kid: "o5", mode: "shadow", title: "Écho et shadowing sur le débat", line: "d1" }
    ]
  },
  /* ===================== TCF TASK 3 ===================== */
  {
    id: "s6", exam_only: "tcf", part: 2, minutes: 15, tcf: true, title: "TCF, tâche 3 : « Faut-il interdire les voitures en centre-ville ? »",
    exam: "TCF, tâche 3 (4 min 30, sans préparation) : vous exprimez et défendez un point de vue. Pour B2, l'examinateur attend une thèse claire, des arguments développés, une concession et une conclusion.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Sujet</b></p><p><span class="fr">« De plus en plus de villes ferment leur centre aux voitures. Selon vous, est-ce une bonne idée ? »</span></p></div>
<div class="info"><b>Format TCF, tâche 3 : expression d'un point de vue.</b> 4 min 30, sans temps de préparation. L'examinateur peut vous contredire pour vous faire développer : c'est normal, c'est même une chance de montrer votre niveau.</div>
<h4>Le plan B2</h4>
<div class="rule">1. <b>Introduction</b> : reformuler + thèse : <span class="fr">On observe que de plus en plus de villes… Personnellement, je suis plutôt favorable à cette mesure, à condition que…</span><br>
2. <b>Argument 1</b> + exemple : <span class="fr">Tout d'abord, il est essentiel que l'air soit plus propre. Par exemple, à Oslo…</span><br>
3. <b>Argument 2</b> + exemple : <span class="fr">De plus, …</span><br>
4. <b>Concession</b> : <span class="fr">Certes, il est possible que certains commerces souffrent. Cependant, …</span><br>
5. <b>Conclusion</b> : <span class="fr">En somme, je pense que c'est une bonne idée, mais il faut que la ville propose des solutions de transport.</span></div>`},
      { t: "teach", kid: "st3", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 3 (B2).</b><ol style=\"margin:4px 0\"><li>Thèse dans les 10 premières secondes, nuancée : <span class=\"fr\">plutôt favorable, à condition que…</span></li><li>Deux arguments avec un <b>exemple concret</b> (une ville, votre expérience, un chiffre approximatif).</li><li>Une <b>concession</b> : elle montre que vous comprenez l'autre position, c'est un marqueur de B2.</li><li>Au moins trois subjonctifs bien choisis (<span class=\"fr\">il faut que, il est essentiel que, je doute que</span>), pas plus : la clarté d'abord.</li><li>Si l'examinateur vous contredit : <span class=\"fr\">Je comprends votre point de vue, mais…</span></li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li><span class=\"fr\">On observe que … Personnellement, je suis plutôt favorable / opposé à …, à condition que …</span></li><li><span class=\"fr\">Tout d'abord, il est essentiel que … Par exemple, …</span></li><li><span class=\"fr\">De plus, …</span></li><li><span class=\"fr\">Certes, …, cependant …</span></li><li><span class=\"fr\">En somme, …</span></li></ul></div>" },
      { t: "mc", topic: "mood", q: "Best thesis for B2:", o: ["Oui, c'est bien.", "Personnellement, je suis plutôt favorable à cette mesure, à condition que la ville développe les transports en commun.", "Je pense que ce soit une bonne idée."], a: 1, exp: "Clear, nuanced thesis with à condition que + subjunctive." },
      { t: "type", topic: "mood", q: "Dites : <b>It is essential that the air be cleaner.</b>", a: ["Il est essentiel que l'air soit plus propre."], hint: "soit", exp: "<span class='fr'>Il est essentiel que l'air soit plus propre.</span>" },
      { t: "type", topic: "conn", q: "Concédez : <b>Admittedly, some shops may suffer. However, …</b>", a: ["Certes, il est possible que certains commerces souffrent. Cependant,"], alt: ["Certes, certains commerces risquent de souffrir. Cependant,", "Certes, il est possible que certains commerces souffrent, cependant"], hint: "il est possible que + souffrent", exp: "<span class='fr'>Certes, il est possible que certains commerces souffrent. Cependant, …</span>" },
      { t: "oral", kid: "o6", mode: "talk", questions: ["<span class=\"fr\">Mais les personnes âgées ou handicapées, comment font-elles ?</span>", "<span class=\"fr\">Les commerçants vont perdre des clients, non ?</span>", "<span class=\"fr\">Et dans votre ville, c'est possible ?</span>", "<span class=\"fr\">Ce n'est pas un peu une mesure pour les riches ?</span>"], title: "Tâche 3, 3 fois", prompt: "« De plus en plus de villes ferment leur centre aux voitures. Selon vous, est-ce une bonne idée ? »", rounds: [180, 150, 120], check: "Nuanced thesis? Two developed arguments with examples? A concession (certes … cependant)? Subjunctive after il faut que / il est essentiel que / je doute que? A conclusion?", model: "On observe que de plus en plus de villes ferment leur centre aux voitures. Personnellement, je suis plutôt favorable à cette mesure, à condition que la ville propose de bonnes alternatives. Tout d'abord, il est essentiel que l'air soit plus propre : la pollution cause des maladies respiratoires, notamment chez les enfants. Par exemple, à Pontevedra, en Espagne, le centre est piéton depuis vingt ans et les habitants y vivent mieux. De plus, les rues deviennent des lieux de rencontre. Certes, il est possible que certains commerces souffrent au début. Cependant, les études montrent que les piétons achètent plus souvent. En somme, je pense que c'est une bonne idée, mais il faut que les transports en commun soient efficaces et accessibles à tous." },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== TEF SECTION B ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 15, tcf: true, title: "TEF, section B : convaincre un ami de s'inscrire à l'autopartage",
    exam: "TEF, section B (10 minutes) : vous présentez un document à un ami et vous le convainquez. L'examinateur résiste : pour B2, chaque objection reçoit une réponse argumentée.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">AutoQuartier : l'autopartage près de chez vous. Plus de 200 voitures en libre-service, réservables 24 h sur 24 avec l'application. Abonnement de 12 $ par mois, puis paiement à l'heure. Assurance et essence comprises. Premier mois gratuit.</span></p></div>
<p class="small">l'autopartage = car sharing, en libre-service = self-service, l'abonnement = subscription, l'assurance = insurance.</p>
<div class="info"><b>Format TEF, section B : présenter et convaincre.</b> 10 minutes. Votre ami vient d'acheter une voiture… ou pense en acheter une. Vous voulez le convaincre d'essayer l'autopartage. Il formule des objections ; vous êtes évalué sur la qualité de vos arguments, la gestion de l'échange et la richesse de votre langue.</div>
<h4>Les outils pour convaincre</h4>
<div class="rule">Présenter : <span class="fr">J'ai trouvé quelque chose qui pourrait t'intéresser.</span><br>
Suggérer avec le subjonctif : <span class="fr">Il faudrait que tu essaies. Je propose qu'on calcule ensemble.</span><br>
Répondre à une objection : <span class="fr">Je comprends que tu aies des doutes, mais…</span> <span class="fr">Ça m'étonnerait que tu le regrettes.</span><br>
Chiffrer : <span class="fr">Une voiture coûte en moyenne… alors que…</span><br>
Conclure : <span class="fr">Le premier mois est gratuit : qu'est-ce que tu risques ?</span></div>`},
      { t: "teach", kid: "stb", html: "<div class=\"tcf\"><b>Stratégie TEF, section B (B2).</b><ol style=\"margin:4px 0\"><li>Présentez le document en 4 ou 5 phrases : quoi, comment, combien, l'avantage principal.</li><li>Préparez <b>trois familles d'arguments</b> : économique (le coût), pratique (pas de stationnement à chercher), environnemental.</li><li>Pour chaque objection : <b>reconnaître</b> (<span class=\"fr\">Je comprends que tu…</span> + subjonctif), <b>contredire</b> avec un fait, <b>proposer</b> une solution.</li><li>Variez les registres de persuasion : question rhétorique, chiffre, expérience personnelle.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li><span class=\"fr\">J'ai trouvé quelque chose qui pourrait t'intéresser : …</span></li><li><span class=\"fr\">Je comprends que tu … , mais …</span></li><li><span class=\"fr\">Il faudrait que tu … / Je propose qu'on …</span></li><li><span class=\"fr\">Qu'est-ce que tu risques ?</span></li></ul></div>" },
      { t: "mc", topic: "mood", q: "« Je comprends que tu ___ des doutes. »", o: ["as", "aies"], a: 1, exp: "Je comprends que + feeling of the other → subjunctive: <span class='fr'>aies</span>." },
      { t: "type", topic: "mood", q: "Suggérez : <b>You should try it for a month.</b> (with il faudrait que)", a: ["Il faudrait que tu essaies pendant un mois.", "Il faudrait que tu essayes pendant un mois."], hint: "essaies", exp: "<span class='fr'>Il faudrait que tu essaies pendant un mois.</span>" },
      { t: "type", topic: "conn", q: "Chiffrez : <b>A car costs about 800 dollars a month, whereas car sharing costs much less.</b>", a: ["Une voiture coûte environ 800 dollars par mois, alors que l'autopartage coûte beaucoup moins cher."], alt: ["Une voiture coûte environ huit cents dollars par mois, alors que l'autopartage coûte beaucoup moins cher.", "Une voiture coûte environ 800 dollars par mois, alors que l'autopartage coûte beaucoup moins."], hint: "alors que", exp: "<span class='fr'>Une voiture coûte environ 800 dollars par mois, alors que l'autopartage coûte beaucoup moins cher.</span>" },
      { t: "oral", kid: "o6e", mode: "talk", questions: ["<span class=\"fr\">J'ai besoin d'une voiture tous les jours pour le travail.</span>", "<span class=\"fr\">Et si aucune voiture n'est disponible ?</span>", "<span class=\"fr\">Une voiture à moi, c'est la liberté.</span>", "<span class=\"fr\">Les applications, ce n'est pas pour moi.</span>"], title: "Section B : convaincre, 3 fois", prompt: "Présentez AutoQuartier à votre ami(e) qui veut acheter une voiture, et convainquez-le / la d'essayer l'autopartage. Répondez à chaque objection.", rounds: [180, 150, 120], check: "Document presented? Three types of argument? Each objection acknowledged (je comprends que + subjonctif), contradicted, then a solution? A strong ending?", model: "J'ai trouvé quelque chose qui pourrait t'intéresser avant que tu achètes une voiture. C'est AutoQuartier, un service d'autopartage : plus de deux cents voitures dans le quartier, qu'on réserve avec une application. L'abonnement coûte douze dollars par mois, et l'assurance et l'essence sont comprises. Je comprends que tu aies besoin d'une voiture pour le travail, mais tu y vas surtout en métro, non ? Une voiture coûte environ huit cents dollars par mois, alors que l'autopartage te coûterait peut-être cent dollars. Et si aucune voiture n'est disponible près de chez toi, l'application t'en montre une autre à quelques minutes. Il faudrait que tu essaies au moins un mois : le premier est gratuit. Qu'est-ce que tu risques ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== READING ===================== */
  {
    id: "s7", part: 2, minutes: 10, title: { tcf: "TCF, compréhension écrite : un article d'opinion", tef: "TEF, compréhension écrite : un article d'opinion" },
    exam: { tcf: "Au niveau B2, le TCF propose des articles argumentatifs : il faut identifier la thèse, les arguments et le point de vue de l'auteur.", tef: "Au niveau B2, le TEF propose des articles de presse : questions sur l'idée principale, l'intention de l'auteur et les nuances." },
    blocks: [
      { t: "teach", html: `
<p>Lisez l'article.</p><div class="tip">Nouveaux mots : <span class="fr">la tarification</span> = pricing, <span class="fr">un levier</span> = a lever (a tool to make change), <span class="fr">la fréquentation</span> = ridership, <span class="fr">un contribuable</span> = a taxpayer, <span class="fr">la desserte</span> = service (transport coverage).</div>
<div class="reading">
<p><b>Transports gratuits : une fausse bonne idée ?</b></p>
<p><span class="fr">Depuis quelques années, plusieurs villes, de Dunkerque à Kansas City, ont rendu leurs bus gratuits. L'idée séduit : qui pourrait s'opposer à ce que chacun se déplace sans payer ?</span></p>
<p><span class="fr">Les résultats sont pourtant contrastés. Certes, la fréquentation augmente presque toujours. Mais les nouveaux usagers sont souvent d'anciens piétons ou cyclistes, et non des automobilistes. La gratuité ne réduit donc pas forcément la circulation.</span></p>
<p><span class="fr">De plus, il faut bien que quelqu'un paie : ce sont les contribuables. Or, avec le même budget, une ville pourrait améliorer la desserte des quartiers éloignés, là où le besoin est le plus fort.</span></p>
<p><span class="fr">La gratuité n'est pas inutile, mais elle ne doit pas devenir un slogan. Pour qu'elle fonctionne, il faut qu'elle s'accompagne d'une offre de qualité. Sinon, un bus gratuit qui ne passe jamais reste un bus inutile.</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "Quelle est la thèse de l'auteur ?", o: ["La gratuité des transports est toujours une erreur.", "La gratuité peut être utile, mais elle ne suffit pas sans une bonne offre de transport.", "Les bus gratuits réduisent la circulation."], a: 1, exp: "Last paragraph: <span class='fr'>La gratuité n'est pas inutile, mais … il faut qu'elle s'accompagne d'une offre de qualité.</span>" },
      { t: "mc", topic: "reading", q: "Selon l'article, les nouveaux usagers des bus gratuits sont surtout…", o: ["des automobilistes", "d'anciens piétons ou cyclistes", "des touristes"], a: 1, exp: "<span class='fr'>les nouveaux usagers sont souvent d'anciens piétons ou cyclistes</span>" },
      { t: "mc", topic: "reading", q: "Quelle est la fonction du mot « Or » dans le troisième paragraphe ?", o: ["introduire un élément qui renforce le raisonnement", "donner un exemple", "conclure le texte"], a: 0, exp: "<span class='fr'>Or</span> introduces a new fact that supports the argument (= now, yet)." },
      { t: "mc", topic: "reading", q: "Que pourrait faire une ville avec le même budget, selon l'auteur ?", o: ["baisser les impôts", "mieux desservir les quartiers éloignés", "construire des pistes cyclables"], a: 1, exp: "<span class='fr'>améliorer la desserte des quartiers éloignés</span>" },
      { t: "mc", topic: "reading", q: "Le ton de la dernière phrase est…", o: ["ironique", "enthousiaste", "neutre"], a: 0, exp: "<span class='fr'>un bus gratuit qui ne passe jamais reste un bus inutile</span>: a mocking image." },
      { t: "type", topic: "mood", q: "Complétez comme dans le texte : <span class='fr'>Pour qu'elle fonctionne, il faut qu'elle ___ (s'accompagner) d'une offre de qualité.</span>", a: ["s'accompagne"], hint: "subjonctif", exp: "<span class='fr'>il faut qu'elle s'accompagne</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s7d", part: 2, minutes: 9, title: { tcf: "TCF : deux documents, deux points de vue", tef: "TEF : reconnaître la structure d'un argument" },
    exam: { tcf: "En expression écrite, la tâche 3 vous donne deux courts documents aux opinions opposées. Les comprendre vite est la moitié du travail.", tef: "En expression écrite, section B, vous réagissez à une affirmation. Repérer thèse, arguments et concessions chez les autres vous aide à construire les vôtres." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez les deux documents.</p><div class=\"reading\"><p><b>Document 1 — Le télétravail, une chance</b></p><p><span class=\"fr\">Selon une enquête récente, 70 % des salariés en télétravail se disent moins stressés. Ils gagnent en moyenne une heure par jour de transport et voient davantage leur famille. Pour les entreprises, c'est aussi l'occasion de réduire le coût des bureaux.</span></p><p><b>Document 2 — Attention à l'isolement</b></p><p><span class=\"fr\">Pour la psychologue Inès Morel, le télétravail à temps plein présente des risques : « Beaucoup de salariés perdent le contact avec leurs collègues et ont du mal à séparer vie privée et vie professionnelle. Il est indispensable que les entreprises gardent des journées en présentiel. »</span></p></div>", tef: "<p>Lisez l'extrait de lettre.</p><div class=\"reading\"><p><span class=\"fr\">Vous affirmez qu'il faut interdire les téléphones portables dans les écoles secondaires. Il est vrai que les écrans distraient les élèves pendant les cours. Toutefois, je ne pense pas qu'une interdiction totale soit la solution : le téléphone est aussi un outil d'apprentissage et de sécurité. Je propose plutôt que chaque école fixe ses propres règles avec les élèves, car une règle comprise est mieux respectée qu'une règle imposée.</span></p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, deux documents.</b><ol style=\"margin:4px 0\"><li>Pour chaque document, une phrase : <b>position + argument principal</b>.</li><li>Cherchez le point commun et la différence : les deux parlent du bien-être, mais l'un voit le gain de temps, l'autre l'isolement.</li><li>Ne recopiez pas les phrases : reformulez avec vos mots.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, la structure d'un argument.</b><ol style=\"margin:4px 0\"><li>Trouvez l'<b>affirmation</b> discutée (<span class=\"fr\">Vous affirmez que…</span>).</li><li>Trouvez la <b>concession</b> (<span class=\"fr\">Il est vrai que…</span>) puis la <b>réfutation</b> (<span class=\"fr\">Toutefois…</span>).</li><li>Trouvez la <b>proposition</b> (<span class=\"fr\">Je propose que…</span>) et sa justification (<span class=\"fr\">car…</span>).</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "Quel est l'argument principal du document 1 ?", o: ["le télétravail améliore la qualité de vie", "le télétravail isole les salariés", "les bureaux sont trop chers"], a: 0, exp: "<span class='fr'>moins stressés … une heure par jour … voient davantage leur famille</span>" },
      { t: "mc", kid: "d2", exam: "tcf", topic: "reading", q: "Que recommande la psychologue ?", o: ["supprimer le télétravail", "garder des journées au bureau", "travailler uniquement à la maison"], a: 1, exp: "<span class='fr'>Il est indispensable que les entreprises gardent des journées en présentiel.</span>" },
      { t: "mc", kid: "d3", exam: "tcf", topic: "reading", q: "La meilleure synthèse des deux documents :", o: ["Le télétravail fait gagner du temps et réduit le stress, mais à temps plein, il peut isoler les salariés.", "Tout le monde est contre le télétravail.", "Le télétravail coûte cher aux entreprises."], a: 0, exp: "Both positions, reformulated, linked with mais." },
      { t: "mc", kid: "e1", exam: "tef", topic: "reading", q: "Quelle phrase est une concession ?", o: ["Il est vrai que les écrans distraient les élèves pendant les cours.", "Je propose plutôt que chaque école fixe ses propres règles.", "Une règle comprise est mieux respectée."], a: 0, exp: "<span class='fr'>Il est vrai que…</span> admits a point of the other side." },
      { t: "mc", kid: "e2", exam: "tef", topic: "reading", q: "Quelle est la position de l'auteur ?", o: ["pour l'interdiction totale", "contre l'interdiction totale, pour des règles locales", "sans opinion"], a: 1, exp: "<span class='fr'>je ne pense pas qu'une interdiction totale soit la solution … Je propose plutôt que…</span>" },
      { t: "mc", kid: "e3", exam: "tef", topic: "mood", q: "Pourquoi « soit » et non « est » dans « je ne pense pas qu'une interdiction totale soit la solution » ?", o: ["après une opinion négative, on utilise le subjonctif", "c'est une erreur", "parce que c'est au futur"], a: 0, exp: "Negative opinion → subjunctive." },
      { t: "mc", kid: "e4", exam: "tef", topic: "conn", q: "Quel est le rôle de « car » dans la dernière phrase ?", o: ["introduire une justification", "introduire une opposition", "conclure"], a: 0, exp: "<span class='fr'>car</span> = cause / justification." }
    ]
  },
  /* ===================== FINAL ===================== */
  {
    id: "s8", part: 2, minutes: 10, title: "Défi final",
    blocks: [
      { t: "teach", html: `<p>Tout ce qu'on a vu aujourd'hui, mélangé. Essayez sans indice.</p>` },
      { t: "mc", topic: "mood", q: "Trouvez l'erreur : <i>Il faut que vous venez demain.</i>", o: ["Il faut que vous veniez demain.", "Il faut que vous viendrez demain."], a: 0, exp: "<span class='fr'>que vous veniez</span>" },
      { t: "mc", topic: "mood", q: "Trouvez l'erreur : <i>Je crois qu'il soit malade.</i>", o: ["Je crois qu'il est malade.", "Je crois qu'il sera malade."], a: 0, exp: "Affirmative opinion → indicative." },
      { t: "mc", topic: "form", q: "Trouvez l'erreur : <i>Je doute qu'ils ont raison.</i>", o: ["Je doute qu'ils aient raison.", "Je doute qu'ils ayent raison."], a: 0, exp: "<span class='fr'>qu'ils aient</span>" },
      { t: "gaps", topic: "mood", q: "Subjonctif ou indicatif ?", text: "Il est probable que les prix ___ (augmenter) encore. C'est dommage que le gouvernement ne ___ (faire) rien et il faudrait que les citoyens ___ (se mobiliser).", a: [["augmentent", "augmenteront"], ["fasse"], ["se mobilisent"]], hint: "probabilité / émotion / nécessité", exp: "Gap 1 : indicative after il est probable que. Gap 2 : <span class='fr'>fasse</span> (emotion). Gap 3 : <span class='fr'>se mobilisent</span> (necessity)." },
      { t: "type", topic: "mood", q: "Traduisez : <b>I don't think that they know the answer.</b>", a: ["Je ne pense pas qu'ils sachent la réponse.", "Je ne crois pas qu'ils sachent la réponse."], hint: "sachent", exp: "<span class='fr'>Je ne pense pas qu'ils sachent la réponse.</span>" },
      { t: "type", topic: "conn", q: "Reliez avec <b>par conséquent</b> : <span class='fr'>Le loyer a doublé. Nous avons déménagé.</span>", a: ["Le loyer a doublé ; par conséquent, nous avons déménagé.", "Le loyer a doublé. Par conséquent, nous avons déménagé.", "Le loyer a doublé, par conséquent nous avons déménagé.", "Le loyer a doublé, par conséquent, nous avons déménagé."], hint: "par conséquent", exp: "<span class='fr'>Le loyer a doublé ; par conséquent, nous avons déménagé.</span>" },
      { t: "order", topic: "mood", q: "Construisez : <b>It is possible that we have to wait.</b>", w: ["Il", "est", "possible", "que", "nous", "devions", "attendre."], exp: "<span class='fr'>Il est possible que nous devions attendre.</span>" }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 55, homework: true, title: "Travail supplémentaire",
    exam: "À faire aujourd'hui ou demain. Dites chaque réponse à voix haute, même les réponses écrites.",
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b><br><b>Mots actifs</b> : <span class=\"fr\">il faut que</span>, <span class=\"fr\">il est essentiel / indispensable que</span>, <span class=\"fr\">je souhaite que</span>, <span class=\"fr\">je doute que</span>, <span class=\"fr\">je ne pense pas que</span>, <span class=\"fr\">j'ai peur que</span>, <span class=\"fr\">c'est dommage que</span>, <span class=\"fr\">à condition que</span>, <span class=\"fr\">il est évident que</span>, <span class=\"fr\">il est probable que</span>, <span class=\"fr\">tout d'abord</span>, <span class=\"fr\">de plus</span>, <span class=\"fr\">en outre</span>, <span class=\"fr\">cependant</span>, <span class=\"fr\">néanmoins</span>, <span class=\"fr\">en revanche</span>, <span class=\"fr\">certes … mais</span>, <span class=\"fr\">étant donné que</span>, <span class=\"fr\">en raison de</span>, <span class=\"fr\">par conséquent</span>, <span class=\"fr\">notamment</span>, <span class=\"fr\">en somme</span>, <span class=\"fr\">or</span><br><b>Mots à reconnaître</b> : <span class=\"fr\">une zone piétonne</span>, <span class=\"fr\">un commerçant</span>, <span class=\"fr\">le chiffre d'affaires</span>, <span class=\"fr\">les livraisons</span>, <span class=\"fr\">une navette</span>, <span class=\"fr\">la banlieue</span>, <span class=\"fr\">bondé</span>, <span class=\"fr\">l'autopartage</span>, <span class=\"fr\">en libre-service</span>, <span class=\"fr\">l'abonnement</span>, <span class=\"fr\">l'assurance</span>, <span class=\"fr\">la tarification</span>, <span class=\"fr\">un levier</span>, <span class=\"fr\">la fréquentation</span>, <span class=\"fr\">un contribuable</span>, <span class=\"fr\">la desserte</span>, <span class=\"fr\">le télétravail</span>, <span class=\"fr\">en présentiel</span>, <span class=\"fr\">l'isolement</span></div>" },
      { t: "teach", html: `
<p>Votre travail supplémentaire, environ 55 minutes :</p>
<ol><li><b>Exercices</b> (10 questions).</li><li><b>Écrit :</b> la vraie tâche d'examen de votre niveau.</li><li><b>Oral :</b> deux questions d'examen, enregistrées.</li><li><b>Réponses rapides à voix haute.</b></li></ol>
<h4>Partie 1 : exercices</h4>`},
      { t: "mc", topic: "form", q: "<span class='fr'>vouloir</span> → <span class='fr'>qu'il ___</span>", o: ["veuille", "veut", "voule"], a: 0, exp: "<span class='fr'>qu'il veuille</span>" },
      { t: "mc", topic: "form", q: "<span class='fr'>boire</span> → <span class='fr'>que vous ___</span>", o: ["buviez", "boiviez"], a: 0, exp: "<span class='fr'>que vous buviez</span>" },
      { t: "mc", topic: "mood", q: "<span class='fr'>Je suis sûr que tu ___ raison.</span>", o: ["as", "aies"], a: 0, exp: "Certainty → indicative." },
      { t: "mc", topic: "mood", q: "<span class='fr'>Je souhaite que vous ___ un bon séjour.</span>", o: ["passez", "passiez"], a: 1, exp: "Wish → subjunctive." },
      { t: "type", topic: "form", q: "Subjonctif : <span class='fr'>que nous (être)</span>", a: ["que nous soyons"], hint: "soy-", exp: "<span class='fr'>que nous soyons</span>" },
      { t: "type", topic: "form", q: "Subjonctif : <span class='fr'>qu'ils (aller)</span>", a: ["qu'ils aillent"], hint: "aill-", exp: "<span class='fr'>qu'ils aillent</span>" },
      { t: "type", topic: "mood", q: "Traduisez : <b>It's a pity that you can't come.</b> (tu)", a: ["C'est dommage que tu ne puisses pas venir."], hint: "puisses", exp: "<span class='fr'>C'est dommage que tu ne puisses pas venir.</span>" },
      { t: "type", topic: "mood", q: "Traduisez : <b>I agree, on condition that everyone participates.</b>", a: ["Je suis d'accord, à condition que tout le monde participe."], hint: "à condition que + subjonctif", exp: "<span class='fr'>Je suis d'accord, à condition que tout le monde participe.</span>" },
      { t: "type", topic: "conn", q: "Reliez avec <b>en revanche</b> : <span class='fr'>Le train est confortable. Il est cher.</span>", a: ["Le train est confortable. En revanche, il est cher.", "Le train est confortable ; en revanche, il est cher.", "Le train est confortable, en revanche il est cher.", "Le train est confortable, en revanche, il est cher."], hint: "en revanche", exp: "<span class='fr'>Le train est confortable. En revanche, il est cher.</span>" },
      { t: "gaps", topic: "mood", q: "Subjonctif, indicatif ou infinitif ?", text: "Je veux ___ (partir) tôt, mais mon patron veut que je ___ (finir) le rapport. Je pense qu'il ___ (avoir) raison.", a: [["partir"], ["finisse"], ["a"]], hint: "même sujet / sujet différent / opinion", exp: "Gap 1 : same subject → infinitive. Gap 2 : <span class='fr'>finisse</span>. Gap 3 : <span class='fr'>a</span> (affirmative opinion)." },
      { t: "teach", html: `<h4>Partie 2 : écrit</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>TCF, tâche 3 (expression écrite).</b> Format réel : deux documents donnent des points de vue différents sur un même sujet. <b>Partie 1</b> (40 à 60 mots) : vous présentez les deux points de vue, sans donner votre avis. <b>Partie 2</b> (80 à 120 mots) : vous donnez votre opinion argumentée. Total : <b>120 à 180 mots</b>. Stratégie :<ol style=\"margin:4px 0\"><li>Partie 1 : <span class=\"fr\">Selon le document 1, … En revanche, le document 2 souligne que …</span> Reformulez, ne recopiez pas.</li><li>Partie 2 : thèse nuancée, deux arguments, une concession, une conclusion.</li><li>Vérifiez : subjonctif après il faut que / je ne pense pas que, indicatif après je pense que, connecteurs variés, nombre de mots dans chaque partie.</li></ol></div>", tef: "<div class=\"tcf\"><b>TEF, section B (expression écrite).</b> Format réel : vous réagissez à une affirmation (dans un journal, sur un forum) en écrivant un texte argumenté d'<b>au moins 200 mots</b>, en 35 minutes, avec au moins trois arguments. Stratégie :<ol style=\"margin:4px 0\"><li>Introduction : reprenez l'affirmation et donnez votre position.</li><li>Trois paragraphes : un argument + un exemple chacun, avec un connecteur au début.</li><li>Une concession (<span class=\"fr\">Certes… / Il est vrai que… toutefois</span>).</li><li>Conclusion avec une proposition (<span class=\"fr\">Je propose que…</span>).</li><li>Vérifiez les modes après que, puis comptez les mots.</li></ol></div>" } },
      { t: "teach", kid: "wg0", html: "<h4>Étape 1 : écrit guidé</h4><div class=\"info\"><b>L'écrit en trois étapes.</b> 1. Guidé : complétez un modèle avec la banque de mots. 2. Seul : écrivez votre texte pour la même tâche, sans aide (le modèle reste caché). 3. Vérification : appuyez sur <b>Vérifier mon texte</b>, corrigez ce qu'il montre, puis comparez avec le modèle.</div>" },
      { t: "gaps", kid: "wg", exam: "tcf", q: "Complétez le modèle avec la banque de mots : <b>certes · en revanche · gardent · je pense que · selon · soit</b>", text: "___ le document 1, le télétravail réduit le stress et fait gagner du temps. ___, le document 2 met en garde contre l'isolement. Pour ma part, ___ le télétravail est un progrès. ___, il peut isoler, mais il faut que les entreprises ___ des journées au bureau. Je ne pense pas qu'un retour complet au bureau ___ nécessaire.", a: [["Selon"], ["En revanche"], ["je pense que"], ["Certes"], ["gardent"], ["soit"]], hint: "certes · en revanche · gardent · je pense que · selon · soit", exp: "Gap 1 : <span class=\"fr\">Selon</span>. Gap 2 : <span class=\"fr\">En revanche</span>. Gap 3 : <span class=\"fr\">je pense que</span> + indicative. Gap 4 : <span class=\"fr\">Certes</span>. Gap 5 : <span class=\"fr\">gardent</span> (il faut que → subjunctive). Gap 6 : <span class=\"fr\">soit</span> (negative opinion → subjunctive)." },
      { t: "gaps", kid: "wg", exam: "tef", q: "Complétez le modèle avec la banque de mots : <b>de plus · en conclusion · il est vrai que · je propose que · puissent · tout d'abord</b>", text: "Vous affirmez qu'il faudrait interdire les voitures au centre-ville. ___, je partage votre inquiétude sur la pollution. ___, une ville sans voitures est plus sûre pour les enfants. ___, les commerces de proximité en profitent. ___ certaines personnes ont besoin de leur voiture ; il faut donc qu'elles ___ se garer à l'entrée du centre. ___, ___ la ville teste cette mesure pendant un an.", a: [["Tout d'abord"], ["De plus"], ["En outre", "Par ailleurs", "Enfin"], ["Il est vrai que"], ["puissent"], ["En conclusion"], ["je propose que"]], hint: "de plus · en conclusion · il est vrai que · je propose que · puissent · tout d'abord (+ one connector of your choice)", exp: "Gap 1 : <span class=\"fr\">Tout d'abord</span>. Gap 2 : <span class=\"fr\">De plus</span>. Gap 3 : a third addition connector (<span class=\"fr\">En outre, Par ailleurs, Enfin</span>). Gap 4 : <span class=\"fr\">Il est vrai que</span> (concession). Gap 5 : <span class=\"fr\">puissent</span> (subjunctive). Gap 6 : <span class=\"fr\">En conclusion</span>. Gap 7 : <span class=\"fr\">je propose que</span> + subjunctive (teste)." },
      { t: "write", id: "w1", exam: "tcf", title: "Étape 2, seul : TCF tâche 3, deux documents et votre opinion",
        prompt: "<b>TCF, tâche 3 (format réel).</b> Thème : <i>Faut-il rendre les transports en commun gratuits ?</i><br><b>Document 1</b> : <span class='fr'>« Depuis que les bus sont gratuits dans notre ville, la fréquentation a augmenté de 60 %. Les familles modestes se déplacent plus facilement et le centre-ville est plus animé. » (Un maire)</span><br><b>Document 2</b> : <span class='fr'>« La gratuité coûte des millions aux contribuables, et les bus sont maintenant bondés. Il vaudrait mieux investir dans des lignes plus fréquentes. » (Une association d'usagers)</span><br>Partie 1 : présentez les deux points de vue (40 à 60 mots). Partie 2 : donnez votre opinion argumentée (80 à 120 mots). <b>Total : 120 à 180 mots.</b>",
        checklist: ["Both documents presented (selon le document 1 / le document 2…)", "An opposition connector between the two views (en revanche, cependant, alors que…)", "Your opinion clearly stated (à mon avis, je pense que, personnellement…)", "At least one subjunctive after il faut que / il est important que / je ne pense pas que / à condition que…", "A concession or a conclusion (certes, il est vrai que, en somme, en conclusion…)"],
        checks: [
          function(t){ return /document 1/.test(t) && /document 2/.test(t) || /(premier document|second document|deuxième document)/.test(t); },
          function(t){ return /(en revanche|cependant|alors que|par contre|toutefois|néanmoins|pourtant)/.test(t); },
          function(t){ return /(à mon avis|je pense que|personnellement|selon moi|pour ma part|je crois que)/.test(t); },
          function(t){ return /(il faut qu|il faudrait qu|il est (important|essentiel|nécessaire|indispensable) qu|je ne pense pas qu|je ne crois pas qu|à condition qu|je doute qu|je souhaite qu|pour qu)[a-zé' ]{0,30}\b(soit|soient|ait|aient|fasse|fassent|puisse|puissent|aille|aillent|devienne|deviennent|investisse|investissent|prenne|prennent|reste|restent|paie|paient|sache)\b/.test(t); },
          function(t){ return /(certes|il est vrai que|en somme|en conclusion|pour conclure|bref)/.test(t); }
        ],
        min: 120, max: 180,
        model: "Selon le document 1, la gratuité des bus a fortement augmenté leur fréquentation : les familles modestes se déplacent mieux et le centre-ville est plus vivant. En revanche, le document 2 souligne le coût élevé de cette mesure pour les contribuables et la saturation des bus, et préfère des lignes plus fréquentes. Pour ma part, je suis plutôt favorable à la gratuité, à condition qu'elle soit accompagnée d'un meilleur service. Tout d'abord, se déplacer est un besoin essentiel, notamment pour chercher un emploi. De plus, si les transports sont gratuits, davantage de personnes laisseront leur voiture. Certes, cela coûte cher. Cependant, la pollution et les embouteillages coûtent aussi cher à la société. En somme, il faut que les villes trouvent un équilibre : une gratuité progressive, financée en partie par les entreprises, et des bus plus nombreux aux heures de pointe." },
      { t: "write", id: "w1e", exam: "tef", title: "Étape 2, seul : TEF section B, une lettre d'opinion",
        prompt: "<b>TEF, section B (format réel).</b> Vous avez lu dans un journal : <span class='fr'>« Les voitures devraient être interdites dans le centre de toutes les grandes villes. »</span> Vous écrivez au journal pour donner votre opinion. Présentez au moins trois arguments, avec des exemples. <b>Au moins 200 mots.</b>",
        checklist: ["The statement restated in the introduction (vous affirmez que, selon votre article…)", "Three arguments introduced by connectors (tout d'abord, de plus, enfin…)", "A concession (certes, il est vrai que… toutefois)", "At least two subjunctives (il faut que, je ne pense pas que, à condition que, je propose que…)", "A conclusion with a proposal (en conclusion, je propose que…)"],
        checks: [
          function(t){ return /(vous affirmez|votre article|selon votre|j'ai lu|l'affirmation|vous écrivez)/.test(t); },
          function(t){ return ((t.match(/(tout d'abord|d'abord|en premier lieu|de plus|en outre|par ailleurs|enfin|ensuite)/g)||[]).length>=3); },
          function(t){ return /(certes|il est vrai que|je reconnais que|j'admets que)/.test(t); },
          function(t){ return ((t.match(/(il faut qu|il faudrait qu|il est (important|essentiel|nécessaire|indispensable) qu|je ne pense pas qu|je ne crois pas qu|à condition qu|je doute qu|je propose qu|je souhaite qu|pour qu|avant qu|bien qu)/g)||[]).length>=2); },
          function(t){ return /(en conclusion|pour conclure|en somme|je propose)/.test(t); }
        ],
        min: 200, max: 280,
        model: "Madame, Monsieur, dans votre article du 3 mars, vous affirmez que les voitures devraient être interdites dans le centre de toutes les grandes villes. Je partage en partie votre point de vue, mais je ne pense pas qu'une interdiction totale soit la meilleure solution. Tout d'abord, il est évident que la pollution est un vrai problème de santé publique : à Montréal, les jours de smog, les hôpitaux reçoivent davantage d'enfants asthmatiques. Il faut donc que les villes réduisent la circulation. De plus, les centres sans voitures deviennent plus agréables. À Pontevedra, en Espagne, les rues piétonnes ont attiré de nouveaux habitants et de nouveaux commerces. Enfin, moins de voitures signifie moins d'accidents pour les piétons et les cyclistes. Certes, ces arguments sont solides. Toutefois, une interdiction pour toutes les villes, sans exception, me semble excessive. Les personnes âgées, les personnes handicapées et les artisans qui transportent du matériel ont besoin d'un véhicule. Par ailleurs, dans beaucoup de villes, les transports en commun ne sont pas encore assez développés. En conclusion, je propose que chaque ville ferme progressivement son centre, à condition qu'elle offre d'abord des alternatives efficaces : des navettes, des stationnements à l'entrée et des autorisations pour ceux qui en ont vraiment besoin. Veuillez agréer, Madame, Monsieur, mes salutations distinguées. Kwame Mensah" },
      { t: "teach", html: `<h4>Partie 3 : oral</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Partie 4 : réponses rapides à voix haute</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : tout ensemble", items: [
        { cue: "It is necessary that you (vous) be on time.", fr: "Il faut que vous soyez à l'heure." },
        { cue: "I doubt that he can come.", fr: "Je doute qu'il puisse venir." },
        { cue: "I think that it is fair.", fr: "Je pense que c'est juste." },
        { cue: "I don't think that it is fair.", fr: "Je ne pense pas que ce soit juste." },
        { cue: "Admittedly it is expensive, however it is useful.", fr: "Certes, c'est cher, cependant c'est utile." },
        { cue: "I agree, on condition that we do a review.", fr: "Je suis d'accord, à condition qu'on fasse un bilan." } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 45,
      how: "Appuyez sur <b>Écouter</b>, puis sur <b>Enregistrer</b>, et répondez en phrases complètes et nuancées.",
      questions: [
        { q: "Qu'est-ce qu'il faudrait changer dans votre ville ?", en: "What should change in your city? (il faudrait que + subjonctif)", model: "Il faudrait que les bus passent plus souvent et que les pistes cyclables soient mieux protégées." },
        { q: "Vous pensez que le télétravail est une bonne chose ?", en: "Do you think remote work is good?", model: "Je pense que c'est une bonne chose, mais je ne crois pas qu'on puisse travailler seul tous les jours." },
        { q: "Qu'est-ce qui vous inquiète pour l'avenir ?", en: "What worries you about the future? (j'ai peur que)", model: "J'ai peur que les logements deviennent trop chers pour les jeunes familles." },
        { q: "Quel conseil donneriez-vous à un nouvel arrivant au Canada ?", en: "What advice would you give a newcomer?", model: "Il est essentiel qu'il apprenne le français le plus tôt possible et qu'il fasse du bénévolat pour se créer un réseau." }
      ],
      check: "Subjunctive after il faut que / j'ai peur que / il est essentiel que? Indicative after je pense que? Record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : la tâche 3",
      seconds: 120,
      questions: [
        { q: "De plus en plus de villes ferment leur centre aux voitures. Est-ce une bonne idée ?", en: "Defend your point of view: thesis, two arguments, a concession, a conclusion.", model: "Personnellement, je suis plutôt favorable à cette mesure, à condition que la ville propose de bonnes alternatives. Tout d'abord, il est essentiel que l'air soit plus propre. De plus, les rues deviennent des lieux de rencontre. Certes, certains commerces risquent de souffrir au début. Cependant, les piétons achètent plus souvent. En somme, c'est une bonne idée, mais il faut que les transports en commun soient efficaces." },
        { q: "Selon vous, faut-il limiter le temps d'écran des adolescents ?", en: "Same plan, new topic.", model: "À mon avis, il faut que les parents fixent des limites, mais je ne pense pas qu'une interdiction soit efficace. D'un côté, les écrans perturbent le sommeil. De l'autre, ils servent aussi à apprendre. C'est pourquoi je propose qu'on discute des règles avec les adolescents." }
      ],
      check: "Nuanced thesis, two arguments, concession, conclusion? Right mood after que?"
    },
      tef: {
      title: "Simulation d'examen : répondez aux objections",
      seconds: 45,
      questions: [
        { q: "J'ai besoin d'une voiture tous les jours pour le travail.", en: "Your friend wants to buy a car. Acknowledge, contradict, propose.", model: "Je comprends que tu aies besoin de te déplacer, mais tu prends le métro pour aller au bureau, non ? Avec l'autopartage, tu as une voiture seulement quand tu en as besoin." },
        { q: "Et si aucune voiture n'est disponible ?", en: "Answer with a fact and a solution.", model: "Ça m'étonnerait que ça arrive souvent : il y a plus de deux cents voitures dans le quartier. Et l'application t'en propose une autre à quelques minutes." },
        { q: "Une voiture à moi, c'est la liberté.", en: "Turn the objection.", model: "Justement, la vraie liberté, c'est de ne pas payer huit cents dollars par mois ni de chercher une place de stationnement. Il faudrait que tu essaies un mois, le premier est gratuit !" }
      ],
      check: "Je comprends que + subjonctif? A fact or a number? A proposal?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 2 minutes chacune",
      seconds: 120,
      questions: [
        { q: "Faut-il rendre le bénévolat obligatoire pour les élèves du secondaire ?", en: "Defend your point of view (TCF Task 3 / TEF style).", model: "On observe que certaines écoles proposent déjà du bénévolat. Personnellement, je suis favorable à cette idée, à condition que les élèves puissent choisir leur projet. Tout d'abord, il est important que les jeunes découvrent d'autres réalités. De plus, c'est une expérience utile pour leur futur emploi. Certes, les élèves ont déjà beaucoup de travail. Cependant, quelques heures par mois suffisent. En somme, je pense que c'est une bonne mesure." },
        { q: "Convainquez un ami de passer moins de temps sur son téléphone.", en: "Convince a friend (TEF Section B style): three arguments, answer objections.", model: "Je comprends que ton téléphone te soit utile, mais tu passes cinq heures par jour dessus ! Il faudrait que tu essaies de le laisser dans une autre pièce le soir. Tu dormirais mieux, tu lirais plus, et on pourrait se voir plus souvent. Je propose qu'on fasse le défi ensemble pendant une semaine." }
      ],
      check: "Parlez pendant tout le temps. Réécoutez : soit /swa/, fasse /fas/, aille /aj/, puisse /pɥis/ ?"
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  sounds: { label: "Entendre le subjonctif", rule: "Irregular forms are heard: qu'il soit /swa/, qu'il fasse /fas/, qu'il aille /aj/, qu'il puisse /pɥis/, qu'il finisse /fi.nis/.", items: [
    { t: "mc", q: "Écoutez : <button class='play' data-say='Il faut que tu sois là.'>Écouter</button>", o: ["être", "savoir"], a: 0, exp: "<span class='fr'>que tu sois</span>" },
    { t: "mc", q: "Écoutez : <button class='play' data-say='Je veux qu&#39;il fasse ses devoirs.'>Écouter</button>", o: ["faire", "falloir"], a: 0, exp: "<span class='fr'>qu'il fasse</span>" },
    { t: "mc", q: "Écoutez : <button class='play' data-say='Il faut qu&#39;elle aille au travail.'>Écouter</button>", o: ["avoir", "aller"], a: 1, exp: "<span class='fr'>qu'elle aille</span>" },
    { t: "mc", q: "Écoutez : <button class='play' data-say='Je doute qu&#39;ils puissent venir.'>Écouter</button>", o: ["pouvoir", "punir"], a: 0, exp: "<span class='fr'>qu'ils puissent</span>" } ] },
  form: { label: "Former le subjonctif", rule: "ils-stem + -e, -es, -e, -ions, -iez, -ent; nous/vous often take the imparfait stem. Irregular: sois, aie, aille, fasse, puisse, sache, veuille.", items: [
    { t: "mc", q: "<span class='fr'>que je (être)</span>", o: ["que je sois", "que je soit"], a: 0, exp: "<span class='fr'>que je sois</span>" },
    { t: "mc", q: "<span class='fr'>que nous (venir)</span>", o: ["que nous venions", "que nous viennions"], a: 0, exp: "<span class='fr'>que nous venions</span>" },
    { t: "type", q: "Subjonctif : <span class='fr'>qu'il (faire)</span>", a: ["qu'il fasse"], hint: "fass-", exp: "<span class='fr'>qu'il fasse</span>" },
    { t: "type", q: "Subjonctif : <span class='fr'>que tu (avoir)</span>", a: ["que tu aies"], hint: "ai-", exp: "<span class='fr'>que tu aies</span>" } ] },
  mood: { label: "Subjonctif ou indicatif ?", rule: "Subjunctive after necessity, will, doubt, negative opinion, emotion. Indicative after certainty, affirmative opinion, probability. Same subject → infinitive.", items: [
    { t: "mc", q: "<span class='fr'>Je pense qu'il ___ raison.</span>", o: ["a", "ait"], a: 0, exp: "<span class='fr'>a</span>" },
    { t: "mc", q: "<span class='fr'>Je ne pense pas qu'il ___ raison.</span>", o: ["a", "ait"], a: 1, exp: "<span class='fr'>ait</span>" },
    { t: "type", q: "Traduisez : <b>It is necessary that you (tu) come.</b>", a: ["Il faut que tu viennes."], hint: "viennes", exp: "<span class='fr'>Il faut que tu viennes.</span>" },
    { t: "type", q: "Traduisez : <b>I want to leave.</b>", a: ["Je veux partir."], hint: "same subject", exp: "<span class='fr'>Je veux partir.</span>" } ] },
  conn: { label: "Les connecteurs", rule: "Addition: de plus, en outre. Opposition: cependant, en revanche. Concession: certes … mais. Cause: car, étant donné que, en raison de + noun. Consequence: par conséquent, c'est pourquoi. Conclusion: en somme.", items: [
    { t: "mc", q: "Consequence:", o: ["par conséquent", "cependant"], a: 0, exp: "<span class='fr'>par conséquent</span>" },
    { t: "mc", q: "+ noun:", o: ["en raison de", "puisque"], a: 0, exp: "<span class='fr'>en raison de la grève</span>" },
    { t: "type", q: "Traduisez : <b>moreover</b>", a: ["de plus", "en outre"], hint: "de …", exp: "<span class='fr'>de plus</span> / <span class='fr'>en outre</span>" },
    { t: "type", q: "Traduisez : <b>in short</b> (conclusion)", a: ["en somme", "bref"], hint: "en …", exp: "<span class='fr'>en somme</span>" } ] }
};

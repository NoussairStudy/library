/* LinguaSolo – Level 5 (C1), Lesson 1: nuancing and conceding: bien que, même si, avoir beau, malgré; nominalisation and emphasis; formal register.
   Also the free trial lesson for students who start at C1: it assumes B2 (subjunctive, all tenses, argument connectors)
   and refers to no earlier lesson. Grammaire progressive (perfectionnement) used as a topic guide only. */
const LESSON = {
  id: "tcf-s5-l01",
  level: 5,
  course: "French & Exam TCF Canada / TEF Canada · Niveau 5 (C1)",
  number: 1,
  total: 30,
  title: "Nuancer et concéder : bien que, même si, avoir beau",
  subtitle: "Express concession with the right construction, turn verbs into nouns for a denser style, put an idea in focus, and argue with nuance on a complex topic: artificial intelligence at work",
  short: { s7d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Diagnostic", s1: "Le ton", s2: "La concession", s3: "Nominaliser, mettre en relief", s4: "Nuancer", s5: "Écoute", s6: "TCF tâche 3", s6e: "TEF section B", s7: "Lecture", s8: "Défi final", hw: "Travail supplémentaire" },
  canSay: [
    "Concede with precision: <span class='fr'>Bien que l'IA soit utile, elle ne remplace pas le jugement humain.</span>",
    "Use the full range: <span class='fr'>même si, avoir beau, malgré, quoique, il n'en demeure pas moins que</span>",
    "Write a denser style with nouns: <span class='fr'>la réduction des coûts, l'accélération des tâches</span>",
    "Put an idea in focus: <span class='fr'>Ce qui m'inquiète, c'est la formation des jeunes.</span>",
    "Nuance a position: <span class='fr'>dans une certaine mesure, à bien des égards, loin de…</span>",
    "Produce C1 exam answers: TCF Task 3 (speaking and writing) or TEF Section B (speaking and writing)."
  ],
  introHtml: { tcf: "<div class='info'>Bienvenue au niveau 5. Cette leçon s'adresse aux étudiants de niveau <b>C1</b> : vous argumentez déjà avec le subjonctif et les connecteurs. Ce qui distingue C1 de B2, c'est la <b>nuance</b> : concéder sans perdre sa position, varier les structures, adapter le registre.<br><br>Vous travaillez les tâches du TCF au niveau C1 : une chronique radio avec de l'implicite, un éditorial, la <b>tâche 3 orale</b> (point de vue nuancé sur un sujet complexe) et la <b>tâche 3 écrite</b> (synthèse de deux documents et opinion, 120 à 180 mots). La leçon dure environ <b>90 minutes</b>, plus votre <b>travail supplémentaire</b>.</div>",
    tef: "<div class='info'>Bienvenue au niveau 5. Cette leçon s'adresse aux étudiants de niveau <b>C1</b> : vous argumentez déjà avec le subjonctif et les connecteurs. Ce qui distingue C1 de B2, c'est la <b>nuance</b> : concéder sans perdre sa position, varier les structures, adapter le registre.<br><br>Vous travaillez les tâches du TEF au niveau C1 : une chronique radio avec de l'implicite, un éditorial, la <b>section B orale</b> (convaincre un interlocuteur sceptique) et la <b>section B écrite</b> (texte argumentatif d'au moins 200 mots). La leçon dure environ <b>90 minutes</b>, plus votre <b>travail supplémentaire</b>.</div>" },
  aboutHtml: { tcf: "<h3>Pourquoi c'est important pour le TCF</h3><p>Au niveau C1, les correcteurs attendent une argumentation « claire, bien structurée », avec des concessions et une syntaxe variée. Les questions de compréhension C1 portent souvent sur l'implicite : l'ironie, l'intention, le point de vue nuancé de l'auteur.</p>",
    tef: "<h3>Pourquoi c'est important pour le TEF</h3><p>En section B, le niveau C1 se reconnaît à la capacité de répondre à des objections fines, de reformuler, de concéder puis de relancer. À l'écrit, le registre soutenu et la densité (nominalisation) font la différence.</p>" },
  breakHtml: "<div class='info'>Pause active. Quatre questions qui demandent de la nuance. Enregistrez-vous, écoutez, comparez avec le modèle, puis <b>enregistrez une deuxième fois</b>.</div>",
  nextLesson: "Leçon 2 du niveau 5",
  videos: {},
  stages: [
  /* ===================== DIAGNOSTIC ===================== */
  {
    id: "s0", part: 1, minutes: 6, title: "Échauffement : les acquis du B2",
    exam: "La concession à C1 repose sur le subjonctif. Vérifions qu'il est automatique.",
    blocks: [
      { t: "teach", html: `<div class="info">Vérification rapide. Répondez vite et à voix haute.</div>
<div class="rule">Subjonctif après nécessité, volonté, doute, émotion, opinion négative : <span class="fr">Il faut que…, Je doute que…, Je ne pense pas que…</span><br>
Indicatif après certitude et opinion affirmative : <span class="fr">Il est clair que…, Je pense que…</span></div>`},
      { t: "mc", q: "<span class='fr'>Je doute que cette réforme ___ suffisante.</span>", o: ["est", "soit", "sera"], a: 1, exp: "<span class='fr'>soit</span>" },
      { t: "mc", q: "<span class='fr'>Il est indéniable que la technologie ___ nos métiers.</span>", o: ["a transformé", "ait transformé"], a: 0, exp: "Certainty → indicative: <span class='fr'>a transformé</span>." },
      { t: "mc", q: "<span class='fr'>Il faudrait que les entreprises ___ leurs salariés.</span>", o: ["forment", "formaient"], a: 0, exp: "<span class='fr'>qu'elles forment</span> (subjonctif)" },
      { t: "type", q: "Subjonctif : <span class='fr'>qu'ils (pouvoir)</span>", a: ["qu'ils puissent"], hint: "puiss-", exp: "<span class='fr'>qu'ils puissent</span>" },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [
        { cue: "I doubt that it is enough.", fr: "Je doute que ce soit suffisant." },
        { cue: "Companies must train their employees.", fr: "Il faut que les entreprises forment leurs salariés." },
        { cue: "I don't think that we know the consequences.", fr: "Je ne pense pas que nous connaissions les conséquences." },
        { cue: "However, it is a real opportunity.", fr: "Cependant, c'est une véritable occasion." } ] }
    ]
  },
  /* ===================== PROSODY ===================== */
  {
    id: "s1", part: 1, minutes: 7, title: "Le ton : intonation de la concession et de la mise en relief",
    exam: "À C1, l'examinateur évalue aussi l'aisance : une concession bien intonée (montée, puis descente) rend l'argument limpide.",
    blocks: [
      { t: "teach", topic: "sounds", html: `
<h4>Deux mélodies à maîtriser</h4>
<div class="rule"><b>La concession</b> : la voix <b>monte</b> sur la partie concédée, puis <b>descend</b> sur votre position.<br>
<span class="fr">Certes, l'IA fait gagner du temps ↗, mais elle ne remplace pas l'expérience ↘.</span><br>
<b>La mise en relief</b> : une petite pause après <span class="fr">c'est</span>, et l'accent sur l'élément mis en valeur.<br>
<span class="fr">Ce qui m'inquiète ↗ | c'est la formation des jeunes ↘.</span></div>
<div class="tip">In English: rise on what you admit, fall on what you defend. The fall tells the listener: "this is my real point".</div>`},
      { t: "mc", q: "Écoutez : <button class='play' data-say='Bien que ce soit pratique, je reste prudent.'>Écouter</button> Quelle est la position de la personne ?", o: ["prudente", "enthousiaste"], a: 0, exp: "The position comes after the concession: <span class='fr'>je reste prudent</span>." },
      { t: "mc", q: "Écoutez : <button class='play' data-say='Ce qui compte, c&#39;est la confiance.'>Écouter</button> Qu'est-ce qui est mis en valeur ?", o: ["la confiance", "ce qui compte"], a: 0, exp: "<span class='fr'>Ce qui compte, c'est la confiance.</span>" },
      { t: "oral", kid: "o1", mode: "repeat", title: "Répétez avec la bonne mélodie", items: [
        { fr: "Certes, l'IA fait gagner du temps, mais elle ne remplace pas l'expérience.", en: "Admittedly AI saves time, but it does not replace experience." },
        { fr: "Ce qui m'inquiète, c'est la formation des jeunes.", en: "What worries me is the training of young people." },
        { fr: "J'ai beau lire les études, je ne suis pas convaincu.", en: "However much I read the studies, I'm not convinced." },
        { fr: "C'est précisément là que réside le problème.", en: "That is precisely where the problem lies." } ] }
    ]
  },
  /* ===================== CONCESSION ===================== */
  {
    id: "s2", part: 1, minutes: 16, title: "La concession : bien que, même si, avoir beau, malgré",
    exam: "À C1, on attend une concession <b>variée et exacte</b>. Chaque structure a sa construction : c'est là que se jouent les points de la grammaire.",
    blocks: [
      { t: "teach", topic: "conc", html: `
<h4>Le choix de la structure</h4>
<div class="rule"><table><tr><th>Structure</th><th>Construction</th><th>Exemple</th></tr>
<tr><td><span class="fr">bien que, quoique</span></td><td>+ subjonctif</td><td><span class="fr">Bien que l'IA soit performante, elle se trompe.</span></td></tr>
<tr><td><span class="fr">même si</span></td><td>+ indicatif</td><td><span class="fr">Même si l'IA est performante, elle se trompe.</span></td></tr>
<tr><td><span class="fr">avoir beau</span></td><td>+ infinitif</td><td><span class="fr">On a beau automatiser, il faut toujours un contrôle humain.</span></td></tr>
<tr><td><span class="fr">malgré, en dépit de</span></td><td>+ nom</td><td><span class="fr">Malgré ses performances, l'IA se trompe.</span></td></tr>
<tr><td><span class="fr">pourtant, toutefois, néanmoins</span></td><td>adverbe, phrase indépendante</td><td><span class="fr">L'IA est performante. Elle se trompe pourtant.</span></td></tr>
<tr><td><span class="fr">il n'en demeure pas moins que</span></td><td>+ indicatif (registre soutenu)</td><td><span class="fr">Il n'en demeure pas moins que l'erreur reste possible.</span></td></tr>
<tr><td><span class="fr">quand bien même</span></td><td>+ conditionnel (soutenu)</td><td><span class="fr">Quand bien même l'IA serait parfaite, la responsabilité resterait humaine.</span></td></tr></table></div>
<div class="tip">In English: bien que / even though (subjunctive), même si / even if (indicative), avoir beau / however much, malgré / despite (+ noun).</div>
<div class="mistake">✗ <i>Malgré que…</i> (avoided in careful French) → ✓ <span class="fr">Bien que…</span> ✗ <i>Même si elle soit…</i> → ✓ <span class="fr">Même si elle est…</span> ✗ <i>Bien qu'elle est…</i> → ✓ <span class="fr">Bien qu'elle soit…</span></div>`},
      { t: "mc", topic: "conc", q: "<span class='fr'>Bien que le projet ___ coûteux, la direction l'a accepté.</span>", o: ["est", "soit", "serait"], a: 1, exp: "<span class='fr'>bien que</span> + subjonctif." },
      { t: "mc", topic: "conc", q: "<span class='fr'>Même si les chiffres ___ encourageants, la prudence s'impose.</span>", o: ["sont", "soient"], a: 0, exp: "<span class='fr'>même si</span> + indicatif." },
      { t: "mc", topic: "conc", q: "<span class='fr'>Il a beau ___ , personne ne l'écoute.</span>", o: ["protester", "proteste", "qu'il proteste"], a: 0, exp: "<span class='fr'>avoir beau</span> + infinitif." },
      { t: "mc", topic: "conc", q: "<span class='fr'>___ la crise, l'entreprise a embauché.</span>", o: ["Bien que", "Malgré", "Même si"], a: 1, exp: "+ noun: <span class='fr'>Malgré la crise</span>." },
      { t: "mc", topic: "conc", q: "Registre soutenu, à l'écrit :", o: ["Il n'en demeure pas moins que la question reste ouverte.", "Mais bon, la question reste ouverte."], a: 0, exp: "<span class='fr'>Il n'en demeure pas moins que…</span> = nevertheless." },
      { t: "type", topic: "conc", q: "Transformez avec <b>bien que</b> : <span class='fr'>L'outil est gratuit, mais peu de gens l'utilisent.</span>", a: ["Bien que l'outil soit gratuit, peu de gens l'utilisent."], hint: "bien que + soit", exp: "<span class='fr'>Bien que l'outil soit gratuit, peu de gens l'utilisent.</span>" },
      { t: "type", topic: "conc", q: "Transformez avec <b>avoir beau</b> : <span class='fr'>Nous expliquons les risques, mais rien ne change.</span>", a: ["Nous avons beau expliquer les risques, rien ne change.", "On a beau expliquer les risques, rien ne change."], hint: "avoir beau + infinitif", exp: "<span class='fr'>Nous avons beau expliquer les risques, rien ne change.</span>" },
      { t: "type", topic: "conc", q: "Transformez avec <b>malgré</b> : <span class='fr'>Les résultats sont bons, mais le moral des équipes baisse.</span>", a: ["Malgré de bons résultats, le moral des équipes baisse.", "Malgré les bons résultats, le moral des équipes baisse."], hint: "malgré + nom", exp: "<span class='fr'>Malgré de bons résultats, le moral des équipes baisse.</span>" },
      { t: "type", topic: "conc", q: "Traduisez : <b>Even if AI were perfect, responsibility would remain human.</b> (quand bien même)", a: ["Quand bien même l'IA serait parfaite, la responsabilité resterait humaine."], hint: "quand bien même + conditionnel", exp: "<span class='fr'>Quand bien même l'IA serait parfaite, la responsabilité resterait humaine.</span>" },
      { t: "gaps", topic: "conc", q: "Complétez avec le bon verbe :", text: "Quoique la machine ___ (aller) plus vite, elle ne ___ (savoir) pas expliquer ses choix. Même si on lui ___ (fournir) plus de données, le doute demeure.", a: [["aille"], ["sait"], ["fournit", "fournissait"]], hint: "quoique / principale / même si", exp: "Gap 1 : <span class='fr'>aille</span> (quoique + subj.). Gap 2 : <span class='fr'>sait</span> (main clause, indicative). Gap 3 : <span class='fr'>fournit</span> (même si + indicative)." },
      { t: "oral", kid: "o2", mode: "cue", title: "Concédez à voix haute", items: [
        { cue: "Even though it is useful, I remain cautious. (bien que)", fr: "Bien que ce soit utile, je reste prudent." },
        { cue: "Even if it is useful, I remain cautious. (même si)", fr: "Même si c'est utile, je reste prudent." },
        { cue: "However much we try, we make mistakes. (avoir beau)", fr: "On a beau essayer, on se trompe." },
        { cue: "Despite the risks, the project continues.", fr: "Malgré les risques, le projet continue." },
        { cue: "Nevertheless, the question remains open. (soutenu)", fr: "Il n'en demeure pas moins que la question reste ouverte." } ] }
    ]
  },
  /* ===================== NOMINALISATION / MISE EN RELIEF ===================== */
  {
    id: "s3", part: 1, minutes: 14, title: "Nominaliser et mettre en relief",
    exam: "La nominalisation donne un style dense, typique de l'écrit C1 (titres, synthèses, la partie 1 de la tâche 3 écrite du TCF). La mise en relief rend l'oral plus percutant.",
    blocks: [
      { t: "teach", topic: "nom", html: `
<h4>La nominalisation</h4>
<div class="rule">On transforme un verbe ou un adjectif en nom pour condenser une idée :<br>
<span class="fr">Les coûts ont été réduits.</span> → <span class="fr">la réduction des coûts</span><br>
<span class="fr">Les tâches s'accélèrent.</span> → <span class="fr">l'accélération des tâches</span><br>
<span class="fr">Les salariés sont inquiets.</span> → <span class="fr">l'inquiétude des salariés</span><br>
Suffixes fréquents : <b>-tion</b> (former → la formation), <b>-ment</b> (licencier → le licenciement), <b>-age</b> (contrôler → le contrôle, mais nettoyer → le nettoyage), <b>-ure</b> (fermer → la fermeture), <b>-ité / -esse</b> (rapide → la rapidité, faible → la faiblesse).</div>
<h4>La mise en relief</h4>
<div class="rule"><span class="fr">Ce qui + verbe, c'est…</span> : <span class="fr">Ce qui m'inquiète, c'est la dépendance.</span><br>
<span class="fr">Ce que + sujet + verbe, c'est…</span> : <span class="fr">Ce que je crains, c'est une perte de savoir-faire.</span><br>
<span class="fr">C'est … qui / que …</span> : <span class="fr">C'est la formation qui fera la différence.</span> <span class="fr">C'est en 2023 que tout a changé.</span></div>
<div class="mistake">✗ <i>Ce que m'inquiète…</i> (ce qui = sujet) → ✓ <span class="fr">Ce qui m'inquiète…</span> ✗ <i>Ce qui je crains…</i> (ce que = objet) → ✓ <span class="fr">Ce que je crains…</span></div>`},
      { t: "mc", topic: "nom", q: "Nom de <span class='fr'>licencier</span> :", o: ["la licence", "le licenciement", "la licenciation"], a: 1, exp: "<span class='fr'>le licenciement</span> = dismissal." },
      { t: "mc", topic: "nom", q: "Nom de <span class='fr'>fermer</span> :", o: ["la fermeture", "le fermement", "la fermation"], a: 0, exp: "<span class='fr'>la fermeture</span>" },
      { t: "mc", topic: "nom", q: "<span class='fr'>___ me préoccupe, c'est l'absence de règles.</span>", o: ["Ce que", "Ce qui", "Que"], a: 1, exp: "Subject of préoccupe: <span class='fr'>Ce qui</span>." },
      { t: "mc", topic: "nom", q: "<span class='fr'>___ les experts recommandent, c'est la transparence.</span>", o: ["Ce qui", "Ce que"], a: 1, exp: "Object of recommandent: <span class='fr'>Ce que</span>." },
      { t: "type", topic: "nom", q: "Nominalisez : <span class='fr'>Les métiers se transforment.</span>", a: ["la transformation des métiers"], hint: "-tion", exp: "<span class='fr'>la transformation des métiers</span>" },
      { t: "type", topic: "nom", q: "Nominalisez : <span class='fr'>Les données sont protégées.</span>", a: ["la protection des données"], hint: "-tion", exp: "<span class='fr'>la protection des données</span>" },
      { t: "type", topic: "nom", q: "Mettez en relief <b>la formation</b> : <span class='fr'>La formation fera la différence.</span>", a: ["C'est la formation qui fera la différence."], hint: "C'est … qui", exp: "<span class='fr'>C'est la formation qui fera la différence.</span>" },
      { t: "type", topic: "nom", q: "Mettez en relief avec <b>ce qui</b> : <span class='fr'>La vitesse du changement m'inquiète.</span>", a: ["Ce qui m'inquiète, c'est la vitesse du changement."], hint: "Ce qui …, c'est …", exp: "<span class='fr'>Ce qui m'inquiète, c'est la vitesse du changement.</span>" },
      { t: "gaps", topic: "nom", q: "Réécrivez en style nominal (titre de presse) :", text: "« Les loyers augmentent » → L'___ des loyers. « Les jeunes sont précaires » → La ___ des jeunes. « On a supprimé des postes » → La ___ de postes.", a: [["augmentation"], ["précarité"], ["suppression"]], hint: "-tion / -ité / -sion", exp: "<span class='fr'>l'augmentation, la précarité, la suppression</span>" },
      { t: "oral", kid: "o3", mode: "cue", title: "Mise en relief à voix haute", items: [
        { cue: "What worries me is dependence.", fr: "Ce qui m'inquiète, c'est la dépendance." },
        { cue: "What I fear is a loss of know-how.", fr: "Ce que je crains, c'est une perte de savoir-faire." },
        { cue: "It is training that will make the difference.", fr: "C'est la formation qui fera la différence." },
        { cue: "It was in 2023 that everything changed.", fr: "C'est en 2023 que tout a changé." } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : questions de nuance", isBreak: true },
  /* ===================== NUANCE ===================== */
  {
    id: "s4", part: 2, minutes: 12, title: "Nuancer sa pensée : les modulateurs",
    exam: "Les grilles C1 parlent de « nuance » et de « précision ». Ces expressions transforment une opinion tranchée en analyse.",
    blocks: [
      { t: "teach", topic: "nuance", html: `
<h4>Moduler une affirmation</h4>
<div class="rule">Limiter : <span class="fr">dans une certaine mesure, jusqu'à un certain point, en partie, à bien des égards</span><br>
Prendre de la distance : <span class="fr">il semblerait que (+ subj. ou ind.), selon certains, à en croire les experts</span><br>
Renforcer : <span class="fr">non seulement … mais aussi / encore, d'autant plus que, force est de constater que</span><br>
Rejeter avec nuance : <span class="fr">loin de (+ inf.), il ne s'agit pas de … mais de …, ce n'est pas tant … que …</span><br>
Soulever une question : <span class="fr">on peut s'interroger sur, reste à savoir si, encore faut-il que (+ subj.)</span></div>
<div class="rule">Exemple : <span class="fr">Il ne s'agit pas de refuser l'IA, mais de l'encadrer. Encore faut-il que les règles soient appliquées.</span></div>`},
      { t: "mc", topic: "nuance", q: "« to some extent » :", o: ["dans une certaine mesure", "en mesure de", "sur mesure"], a: 0, exp: "<span class='fr'>dans une certaine mesure</span>" },
      { t: "mc", topic: "nuance", q: "<span class='fr'>Encore faut-il que les entreprises ___ jouer le jeu.</span>", o: ["veulent", "veuillent"], a: 1, exp: "<span class='fr'>encore faut-il que</span> + subjonctif." },
      { t: "mc", topic: "nuance", q: "<span class='fr'>Ce n'est pas tant la technologie ___ son usage qui pose problème.</span>", o: ["que", "mais", "comme"], a: 0, exp: "<span class='fr'>ce n'est pas tant … que …</span> = it's not so much … as …" },
      { t: "mc", topic: "nuance", q: "<span class='fr'>___ freiner l'innovation, ces règles la rendent plus sûre.</span>", o: ["Loin de", "Au lieu que", "Bien que"], a: 0, exp: "<span class='fr'>Loin de</span> + infinitif = far from." },
      { t: "type", topic: "nuance", q: "Traduisez : <b>It is not a matter of refusing AI, but of regulating it.</b>", a: ["Il ne s'agit pas de refuser l'IA, mais de l'encadrer.", "Il ne s'agit pas de refuser l'IA mais de l'encadrer.", "Il ne s'agit pas de refuser l'IA, mais de la réglementer."], hint: "il ne s'agit pas de …, mais de …", exp: "<span class='fr'>Il ne s'agit pas de refuser l'IA, mais de l'encadrer.</span>" },
      { t: "type", topic: "nuance", q: "Traduisez : <b>It remains to be seen whether workers will be trained.</b>", a: ["Reste à savoir si les travailleurs seront formés.", "Reste à savoir si les salariés seront formés."], hint: "reste à savoir si", exp: "<span class='fr'>Reste à savoir si les travailleurs seront formés.</span>" },
      { t: "type", topic: "nuance", q: "Traduisez : <b>It is all the more important since jobs are changing.</b>", a: ["C'est d'autant plus important que les emplois changent.", "C'est d'autant plus important que les métiers changent.", "C'est d'autant plus important que les emplois évoluent."], hint: "d'autant plus … que", exp: "<span class='fr'>C'est d'autant plus important que les emplois changent.</span>" },
      { t: "oral", kid: "o4", mode: "cue", title: "Nuancez à voix haute", items: [
        { cue: "To some extent, it is true.", fr: "Dans une certaine mesure, c'est vrai." },
        { cue: "We have to admit that jobs are changing.", fr: "Force est de constater que les métiers changent." },
        { cue: "Not only is it faster, but also cheaper.", fr: "Non seulement c'est plus rapide, mais c'est aussi moins cher." },
        { cue: "It remains to be seen whether it will last.", fr: "Reste à savoir si cela durera." },
        { cue: "Still, the rules have to be applied.", fr: "Encore faut-il que les règles soient appliquées." } ] }
    ]
  },
  /* ===================== LISTENING ===================== */
  {
    id: "s5", part: 2, minutes: 13, title: { tcf: "TCF, compréhension orale : une chronique radio", tef: "TEF, compréhension orale : une chronique radio" },
    exam: { tcf: "Les questions C1 du TCF portent sur l'implicite : le ton, l'ironie, ce que le locuteur pense vraiment. L'enregistrement passe <b>une seule fois</b>.", tef: "Les derniers documents du TEF sont des chroniques et des débats : on vous interroge sur l'intention, le ton et les sous-entendus. Lisez les questions, puis écoutez <b>une fois</b>." },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> 39 questions, 35 minutes. Les dernières questions (C1 et C2) portent sur des documents longs et denses : chroniques, conférences, débats. La difficulté n'est pas le vocabulaire, mais l'interprétation.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> 40 questions, 40 minutes. Les questions de niveau C portent sur l'opinion implicite et le ton du locuteur.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale (C1).</b><ol style=\"margin:4px 0\"><li>Écoutez le <b>ton</b> autant que les mots : une phrase positive dite avec ironie a un sens négatif.</li><li>La position finale suit souvent une concession : <i>certes… il n'en demeure pas moins que…</i></li><li>Éliminez les réponses trop extrêmes (« totalement opposé », « sans réserve ») : à C1, la bonne réponse est souvent nuancée.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale (chronique).</b><ol style=\"margin:4px 0\"><li>Repérez l'intention : informer, critiquer, alerter, amuser ?</li><li>Les exemples exagérés signalent souvent l'ironie.</li><li>La conclusion du chroniqueur résume sa vraie position.</li></ol></div>" } },
      { t: "listen", id: "d1", title: "« Mon nouveau collègue est une machine »",
        intro: "Chronique d'une humoriste sur l'IA au bureau. Nouveaux mots : <span class='fr'>infaillible</span> = infallible, <span class='fr'>un tableur</span> = a spreadsheet, <span class='fr'>le flair</span> = intuition, <span class='fr'>une bourde</span> = a blunder, <span class='fr'>déléguer</span> = to delegate.",
        lines: [
          { who: "La chroniqueuse", v: "f", fr: "Cette semaine, mon entreprise m'a présenté mon nouveau collègue. Il ne prend jamais de pause, ne tombe jamais malade et, paraît-il, il est infaillible. C'est un logiciel." },
          { who: "La chroniqueuse", v: "f", fr: "Le lundi, il a rédigé tous mes courriels. Formidable ! Sauf qu'il a souhaité « bon rétablissement » à un client qui venait de signer un contrat." },
          { who: "La chroniqueuse", v: "f", fr: "Le mardi, il a résumé un rapport de quatre-vingts pages en dix lignes. Bien que le résumé soit parfait sur le plan grammatical, il avait oublié la seule information importante." },
          { who: "La chroniqueuse", v: "f", fr: "Attention, je ne dis pas qu'il faut jeter ces outils. Ils font gagner un temps précieux, et j'ai beau me moquer, je m'en sers tous les jours." },
          { who: "La chroniqueuse", v: "f", fr: "Ce qui me fait peur, ce n'est pas tant la machine que notre envie de tout lui déléguer, y compris notre jugement." },
          { who: "La chroniqueuse", v: "f", fr: "Alors oui, mon collègue est rapide. Il n'en demeure pas moins que, pour éviter les bourdes, il a besoin de moi. Pour l'instant." }
        ] },
      { t: "mc", kid: "lt1", exam: "tcf", topic: "listening", q: "Quand la chroniqueuse dit « Formidable ! » à propos des courriels, elle est…", o: ["sincèrement admirative", "ironique", "indifférente"], a: 1, exp: "The next sentence reveals a blunder: <span class='fr'>Sauf qu'il a souhaité « bon rétablissement »…</span>" },
      { t: "mc", kid: "lt2", exam: "tcf", topic: "listening", q: "Que reproche-t-elle au résumé du rapport ?", o: ["les fautes de grammaire", "l'oubli de l'essentiel", "sa longueur"], a: 1, exp: "<span class='fr'>il avait oublié la seule information importante</span>" },
      { t: "mc", kid: "lt3", exam: "tcf", topic: "listening", q: "Quelle est sa position sur ces outils ?", o: ["Il faut les interdire.", "Ils sont utiles, mais le danger est de leur déléguer notre jugement.", "Ils sont parfaits."], a: 1, exp: "<span class='fr'>je ne dis pas qu'il faut jeter ces outils … Ce qui me fait peur, ce n'est pas tant la machine que notre envie de tout lui déléguer</span>" },
      { t: "mc", kid: "lt4", exam: "tcf", topic: "listening", q: "Que suggèrent les derniers mots, « Pour l'instant » ?", o: ["Que la situation pourrait changer à l'avenir.", "Qu'elle va quitter son emploi.", "Que le logiciel sera supprimé."], a: 0, exp: "An ironic hint: one day the machine may not need her." },
      { t: "mc", kid: "le1", exam: "tef", topic: "listening", q: "Quelle est l'intention principale de la chronique ?", o: ["informer sur un logiciel précis", "critiquer avec humour une confiance excessive dans l'IA", "vendre un produit"], a: 1, exp: "Humorous examples, then a real warning." },
      { t: "mc", kid: "le2", exam: "tef", topic: "listening", q: "Les exemples du lundi et du mardi servent à…", o: ["montrer les limites de l'outil", "prouver qu'il est infaillible", "expliquer comment l'utiliser"], a: 0, exp: "Two blunders contradict « infaillible »." },
      { t: "mc", kid: "le3", exam: "tef", topic: "listening", q: "« J'ai beau me moquer, je m'en sers tous les jours » signifie :", o: ["Elle ne l'utilise jamais.", "Malgré ses critiques, elle l'utilise régulièrement.", "Elle se moque de ses collègues."], a: 1, exp: "<span class='fr'>avoir beau</span> = concession." },
      { t: "mc", kid: "le4", exam: "tef", topic: "listening", q: "Le ton général est…", o: ["alarmiste", "humoristique mais lucide", "neutre et technique"], a: 1, exp: "Humour, then a serious point." },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Ce qui me fait peur, ce n&#39;est pas tant la machine que notre envie de tout lui déléguer.'>Écouter</button>", a: ["Ce qui me fait peur, ce n'est pas tant la machine que notre envie de tout lui déléguer."], hint: "ce n'est pas tant … que …", exp: "<span class='fr'>Ce qui me fait peur, ce n'est pas tant la machine que notre envie de tout lui déléguer.</span>" },
      { t: "oral", kid: "o5", mode: "shadow", title: "Écho et shadowing sur la chronique", line: "d1" }
    ]
  },
  /* ===================== TCF TASK 3 ===================== */
  {
    id: "s6", exam_only: "tcf", part: 2, minutes: 15, tcf: true, title: "TCF, tâche 3 : « L'IA va-t-elle remplacer les travailleurs ? »",
    exam: "TCF, tâche 3 (4 min 30, sans préparation). À C1 : une problématique, une position nuancée, des arguments développés, des concessions variées et un discours fluide, sans « liste ».",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Sujet</b></p><p><span class="fr">« Certains affirment que l'intelligence artificielle va supprimer des millions d'emplois. D'autres pensent qu'elle en créera davantage. Quel est votre point de vue ? »</span></p></div>
<div class="info"><b>Format TCF, tâche 3 : expression d'un point de vue.</b> 4 min 30, sans préparation. Au niveau C1, l'examinateur cherche une argumentation « claire et détaillée », capable d'intégrer des points de vue opposés et de les dépasser.</div>
<h4>Le plan C1 : dépasser l'opposition</h4>
<div class="rule">1. <b>Problématiser</b> : <span class="fr">La question n'est peut-être pas de savoir si l'IA va supprimer des emplois, mais lesquels, et à quelle vitesse.</span><br>
2. <b>Concéder la thèse adverse</b> : <span class="fr">Il est indéniable que certaines tâches répétitives disparaîtront…</span><br>
3. <b>Développer votre position</b> avec un exemple précis : <span class="fr">Cependant, l'histoire montre que… Par exemple, l'arrivée des tableurs n'a pas supprimé les comptables…</span><br>
4. <b>Nuancer</b> : <span class="fr">Encore faut-il que les travailleurs soient formés à temps.</span><br>
5. <b>Conclure en ouvrant</b> : <span class="fr">Ce qui fera la différence, c'est la capacité de nos sociétés à accompagner cette transition.</span></div>`},
      { t: "teach", kid: "st3", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 3 (C1).</b><ol style=\"margin:4px 0\"><li><b>Problématisez</b> dès la première phrase : reformuler la question en une question plus fine montre un niveau C1.</li><li>Une concession variée par argument : <span class=\"fr\">bien que, même si, il est indéniable que, certes</span>, jamais deux fois la même.</li><li>Un exemple précis (historique, chiffré ou personnel) par argument.</li><li>Une mise en relief pour la conclusion : <span class=\"fr\">Ce qui fera la différence, c'est…</span></li><li>Si l'examinateur vous contredit, reformulez son objection avant d'y répondre : <span class=\"fr\">Si je vous comprends bien, vous pensez que… Dans une certaine mesure, oui, mais…</span></li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li><span class=\"fr\">La question n'est peut-être pas de savoir si …, mais …</span></li><li><span class=\"fr\">Il est indéniable que … Il n'en demeure pas moins que …</span></li><li><span class=\"fr\">Bien que …, … Par exemple, …</span></li><li><span class=\"fr\">Encore faut-il que …</span></li><li><span class=\"fr\">Ce qui fera la différence, c'est …</span></li></ul></div>" },
      { t: "mc", topic: "nuance", q: "Best C1 opening:", o: ["Je pense que l'IA, c'est bien et pas bien.", "La question n'est peut-être pas de savoir si l'IA va supprimer des emplois, mais lesquels, et à quelle vitesse.", "Oui, l'IA va remplacer tout le monde."], a: 1, exp: "It reframes the question: a C1 marker." },
      { t: "type", topic: "conc", q: "Concédez avec <b>bien que</b> : <b>Although some jobs will disappear, others will be created.</b>", a: ["Bien que certains emplois disparaissent, d'autres seront créés.", "Bien que certains métiers disparaissent, d'autres seront créés."], hint: "bien que + disparaissent", exp: "<span class='fr'>Bien que certains emplois disparaissent, d'autres seront créés.</span>" },
      { t: "type", topic: "nom", q: "Concluez avec une mise en relief : <b>What will make the difference is training.</b>", a: ["Ce qui fera la différence, c'est la formation."], hint: "Ce qui …, c'est …", exp: "<span class='fr'>Ce qui fera la différence, c'est la formation.</span>" },
      { t: "oral", kid: "o6", mode: "talk", questions: ["<span class=\"fr\">Mais les travailleurs âgés, comment vont-ils s'adapter ?</span>", "<span class=\"fr\">Vous ne trouvez pas que les entreprises pensent surtout au profit ?</span>", "<span class=\"fr\">Faudrait-il taxer les robots ?</span>", "<span class=\"fr\">Et dans votre métier, qu'est-ce qui pourrait changer ?</span>"], title: "Tâche 3 C1, 3 fois", prompt: "« Certains affirment que l'IA va supprimer des millions d'emplois. D'autres pensent qu'elle en créera davantage. Quel est votre point de vue ? »", rounds: [210, 180, 150], check: "A reframed question? Varied concessions (bien que, même si, il est indéniable que)? A precise example per argument? A nuance (encore faut-il que)? A conclusion with mise en relief?", model: "La question n'est peut-être pas de savoir si l'intelligence artificielle va supprimer des emplois, mais lesquels, et à quelle vitesse. Il est indéniable que certaines tâches répétitives, comme la saisie de données ou une partie du service client, vont disparaître. Il n'en demeure pas moins que l'histoire du travail invite à la prudence : l'arrivée des tableurs dans les années quatre-vingt n'a pas supprimé les comptables, elle a transformé leur métier. Bien que la comparaison ait ses limites, puisque l'IA progresse beaucoup plus vite, je pense qu'elle créera surtout des emplois hybrides, où l'humain supervise la machine. Encore faut-il que les travailleurs soient formés à temps, et c'est là que réside le vrai risque : une transition trop rapide pour les plus fragiles. En somme, ce qui fera la différence, ce n'est pas tant la technologie que notre capacité à accompagner ceux qu'elle bouscule." },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== TEF SECTION B ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 15, tcf: true, title: "TEF, section B : convaincre un ami sceptique de suivre une formation sur l'IA",
    exam: "TEF, section B (10 minutes). À C1, l'interlocuteur pose des objections fines ; vous reformulez, concédez réellement, puis relancez avec un argument plus fort.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Formation gratuite « L'IA au service de votre métier » : six ateliers en soirée, offerts par le Centre de formation professionnelle de Laval. Pour tous les secteurs, sans connaissances techniques. Attestation remise à la fin. Places limitées.</span></p></div>
<p class="small">un atelier = a workshop, une attestation = a certificate.</p>
<div class="info"><b>Format TEF, section B : présenter et convaincre.</b> 10 minutes. Votre ami(e), infirmier(ère) depuis quinze ans, pense que l'IA « ne le concerne pas » et se méfie de la technologie. Vous voulez le convaincre de s'inscrire. À C1, vous êtes évalué sur la finesse de l'argumentation et la gestion des objections.</div>
<h4>Les outils C1 pour convaincre</h4>
<div class="rule">Reformuler l'objection : <span class="fr">Si je te comprends bien, tu as peur que…</span> (+ subj.)<br>
Concéder vraiment : <span class="fr">Tu n'as pas tort sur ce point. Bien que… , …</span><br>
Relancer plus fort : <span class="fr">Justement, c'est d'autant plus important que…</span> <span class="fr">Ce qui compte, ce n'est pas tant… que…</span><br>
Rendre l'argument personnel : <span class="fr">Imagine que dans ton service…</span><br>
Conclure : <span class="fr">Qu'as-tu à perdre ? Au pire, tu sauras de quoi on parle.</span></div>`},
      { t: "teach", kid: "stb", html: "<div class=\"tcf\"><b>Stratégie TEF, section B (C1).</b><ol style=\"margin:4px 0\"><li>Présentez l'annonce en reformulant (pas de lecture mot à mot).</li><li>Adaptez les arguments à la personne : son métier, ses craintes, ses valeurs.</li><li>Pour chaque objection : <b>reformuler</b>, <b>concéder</b> une part de vérité, <b>retourner</b> l'objection en argument (<span class=\"fr\">justement</span>).</li><li>Variez les structures : concession, mise en relief, question rhétorique, hypothèse (<span class=\"fr\">Et si…</span>).</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li><span class=\"fr\">Si je te comprends bien, tu crains que …</span></li><li><span class=\"fr\">Tu n'as pas tort. Bien que …, il n'en demeure pas moins que …</span></li><li><span class=\"fr\">Justement, c'est d'autant plus important que …</span></li><li><span class=\"fr\">Qu'as-tu à perdre ?</span></li></ul></div>" },
      { t: "mc", topic: "conc", q: "Your friend says: « L'IA va déshumaniser les soins. » Best C1 answer:", o: ["Non, c'est faux.", "Si je te comprends bien, tu as peur que la machine remplace le contact humain. Tu n'as pas tort de rester vigilante. Justement, c'est d'autant plus important que des soignants comme toi participent à ces décisions.", "D'accord, alors ne viens pas."], a: 1, exp: "Reformulate, concede, turn the objection." },
      { t: "type", topic: "conc", q: "Reformulez : <b>If I understand you correctly, you're afraid that it is too technical.</b>", a: ["Si je te comprends bien, tu as peur que ce soit trop technique.", "Si je te comprends bien, tu crains que ce soit trop technique."], hint: "avoir peur que + soit", exp: "<span class='fr'>Si je te comprends bien, tu as peur que ce soit trop technique.</span>" },
      { t: "type", topic: "nuance", q: "Relancez : <b>It's all the more important since your hospital is already using these tools.</b>", a: ["C'est d'autant plus important que ton hôpital utilise déjà ces outils."], hint: "d'autant plus … que", exp: "<span class='fr'>C'est d'autant plus important que ton hôpital utilise déjà ces outils.</span>" },
      { t: "oral", kid: "o6e", mode: "talk", questions: ["<span class=\"fr\">Je suis infirmière, l'IA ne me concerne pas.</span>", "<span class=\"fr\">Je n'ai pas le temps, je travaille de nuit.</span>", "<span class=\"fr\">Ces outils vont déshumaniser les soins.</span>", "<span class=\"fr\">Je suis nulle en informatique.</span>"], title: "Section B C1, 3 fois", prompt: "Présentez la formation à votre ami(e) infirmier(ère) sceptique et convainquez-le / la de s'inscrire. Répondez à chaque objection avec nuance.", rounds: [210, 180, 150], check: "Advert reformulated? Each objection reformulated, conceded, then turned? Varied concessions and a mise en relief? Arguments adapted to the person's job?", model: "J'ai vu une annonce qui devrait t'intéresser, même si je sais que tu te méfies de la technologie. Le Centre de formation de Laval propose six ateliers gratuits en soirée pour comprendre comment l'IA change nos métiers, sans aucune connaissance technique. Si je te comprends bien, tu penses que l'IA ne te concerne pas. Pourtant, ton hôpital teste déjà un logiciel de planification, non ? Justement, c'est d'autant plus important que des soignants comme toi sachent ce qu'il fait. Tu as peur que ces outils déshumanisent les soins, et tu n'as pas tort de rester vigilante. Mais ce qui déshumanise, ce n'est pas tant la machine que les décisions prises sans les soignants. Quant au temps, les ateliers ont lieu le soir et on te remet une attestation. Qu'as-tu à perdre ? Au pire, tu sauras de quoi on parle quand ta direction t'en parlera.", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== READING ===================== */
  {
    id: "s7", part: 2, minutes: 11, title: { tcf: "TCF, compréhension écrite : un éditorial", tef: "TEF, compréhension écrite : un éditorial" },
    exam: { tcf: "Les textes C1 du TCF sont des éditoriaux et des essais : la thèse est parfois implicite et les nuances décident de la bonne réponse.", tef: "Les textes C1 du TEF sont des articles d'opinion : questions sur la thèse, la structure et le sens d'expressions en contexte." },
    blocks: [
      { t: "teach", html: `
<p>Lisez l'éditorial.</p><div class="tip">Nouveaux mots : <span class="fr">un engouement</span> = a craze, <span class="fr">une aubaine</span> = a godsend, <span class="fr">l'apprentissage</span> = learning, apprenticeship, <span class="fr">un tâtonnement</span> = trial and error, <span class="fr">éroder</span> = to erode.</div>
<div class="reading">
<p><b>Apprendre à se passer de la machine</b></p>
<p><span class="fr">L'engouement pour les assistants d'écriture est tel qu'on en oublierait presque de se demander ce qu'ils nous coûtent. Pour les entreprises, l'aubaine est évidente : des rapports rédigés en quelques secondes, des courriels sans fautes, une productivité affichée en hausse.</span></p>
<p><span class="fr">Loin de nous l'idée de condamner ces outils. Encore faut-il mesurer ce qu'ils remplacent. Un jeune juriste qui rédige son premier contrat apprend, par tâtonnements, à peser chaque mot. S'il délègue cette étape, il gagne une heure ; il perd peut-être dix ans d'apprentissage.</span></p>
<p><span class="fr">Ce qui est en jeu n'est donc pas tant la quantité de travail que la transmission du savoir-faire. Bien que les premières études sur le sujet soient encore fragiles, elles suggèrent que les débutants qui s'appuient trop tôt sur l'IA progressent moins vite.</span></p>
<p><span class="fr">La sagesse consisterait peut-être à inverser l'ordre : apprendre d'abord sans la machine, puis avec elle. Faute de quoi, nous risquons de former une génération d'experts qui savent obtenir une réponse, mais plus la vérifier.</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "Quelle est la thèse de l'éditorial ?", o: ["Il faut interdire les assistants d'écriture dans les entreprises.", "Une utilisation trop précoce de l'IA peut nuire à l'apprentissage des débutants.", "L'IA améliore toujours la productivité."], a: 1, exp: "<span class='fr'>Ce qui est en jeu … la transmission du savoir-faire … les débutants … progressent moins vite.</span>" },
      { t: "mc", topic: "reading", q: "« Loin de nous l'idée de condamner ces outils » : l'auteur…", o: ["condamne les outils", "précise qu'il ne les rejette pas", "ignore les outils"], a: 1, exp: "A nuance: he does not reject them." },
      { t: "mc", topic: "reading", q: "L'exemple du jeune juriste sert à montrer…", o: ["que l'IA fait gagner du temps sans aucun inconvénient", "le coût caché de la délégation : la perte d'apprentissage", "que les contrats sont trop longs"], a: 1, exp: "<span class='fr'>il gagne une heure ; il perd peut-être dix ans d'apprentissage</span>" },
      { t: "mc", topic: "reading", q: "Comment l'auteur présente-t-il les études ?", o: ["comme définitives", "avec prudence", "comme fausses"], a: 1, exp: "<span class='fr'>Bien que les premières études … soient encore fragiles</span>" },
      { t: "mc", topic: "reading", q: "« Faute de quoi » dans la conclusion signifie :", o: ["sinon", "grâce à cela", "de plus"], a: 0, exp: "<span class='fr'>faute de quoi</span> = otherwise." },
      { t: "type", topic: "nom", q: "Reformulez la phrase clé avec une mise en relief : <b>The transmission of know-how is at stake.</b>", a: ["Ce qui est en jeu, c'est la transmission du savoir-faire."], hint: "Ce qui est en jeu, c'est …", exp: "<span class='fr'>Ce qui est en jeu, c'est la transmission du savoir-faire.</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s7d", part: 2, minutes: 9, title: { tcf: "TCF : synthétiser deux points de vue en style nominal", tef: "TEF : le registre et la reformulation" },
    exam: { tcf: "La tâche 3 écrite du TCF commence par une synthèse de deux documents (40 à 60 mots). À C1, une synthèse dense et neutre fait la différence.", tef: "Le TEF teste à C1 la compréhension fine : registre, reformulation, sens en contexte." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez les deux documents.</p><div class=\"reading\"><p><b>Document 1</b></p><p><span class=\"fr\">« La semaine de quatre jours augmente le bien-être des salariés et, dans plusieurs entreprises islandaises, la productivité est restée stable. » (Un économiste)</span></p><p><b>Document 2</b></p><p><span class=\"fr\">« Dans les hôpitaux ou les écoles, réduire le temps de travail sans embaucher, c'est surcharger ceux qui restent. » (Une syndicaliste)</span></p></div>", tef: "<p>Lisez l'extrait.</p><div class=\"reading\"><p><span class=\"fr\">Force est de constater que la réforme, présentée comme une avancée majeure, n'a guère tenu ses promesses. Certes, quelques indicateurs se sont améliorés ; il n'en demeure pas moins que les inégalités territoriales se sont creusées. Reste à savoir si le gouvernement aura le courage d'en tirer les leçons.</span></p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, la synthèse (partie 1 de la tâche 3 écrite).</b><ol style=\"margin:4px 0\"><li>Une phrase par document : <b>position + argument</b>, sans votre avis.</li><li>Nominalisez pour condenser : <span class=\"fr\">la réduction du temps de travail, la surcharge des équipes</span>.</li><li>Reliez les deux par un connecteur d'opposition : <span class=\"fr\">en revanche, à l'inverse, tandis que</span>.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, le sens en contexte.</b><ol style=\"margin:4px 0\"><li>Repérez les marqueurs d'opinion : <span class=\"fr\">force est de constater, n'a guère, il n'en demeure pas moins</span>.</li><li>Un mot soutenu a souvent un équivalent courant : <span class=\"fr\">guère = pas beaucoup</span>.</li><li>La phrase finale (<span class=\"fr\">Reste à savoir si…</span>) exprime souvent un doute critique.</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "La meilleure synthèse (style C1) :", o: ["Le document 1, c'est pour, le document 2, c'est contre.", "Si un économiste souligne les effets positifs de la semaine de quatre jours sur le bien-être, sans perte de productivité, une syndicaliste met en garde contre la surcharge des équipes dans les services publics en l'absence d'embauches.", "Moi, je pense que la semaine de quatre jours est une bonne idée."], a: 1, exp: "Both views, neutral, dense, linked (si … , …)." },
      { t: "mc", kid: "d2", exam: "tcf", topic: "nom", q: "Nominalisation de « réduire le temps de travail sans embaucher » :", o: ["la réduction du temps de travail sans embauches", "le réduire du temps", "la réductivité"], a: 0, exp: "<span class='fr'>la réduction du temps de travail sans embauches</span>" },
      { t: "mc", kid: "d3", exam: "tcf", topic: "conn", q: "Connecteur pour opposer les deux documents dans une seule phrase :", o: ["tandis que", "donc", "car"], a: 0, exp: "<span class='fr'>tandis que</span> = whereas." },
      { t: "mc", kid: "e1", exam: "tef", topic: "reading", q: "« La réforme n'a guère tenu ses promesses » signifie :", o: ["elle a tenu toutes ses promesses", "elle a peu tenu ses promesses", "elle n'avait pas de promesses"], a: 1, exp: "<span class='fr'>ne … guère</span> = hardly." },
      { t: "mc", kid: "e2", exam: "tef", topic: "reading", q: "Le point de vue de l'auteur sur la réforme est…", o: ["globalement critique", "enthousiaste", "neutre"], a: 0, exp: "Concession (certes) then criticism (il n'en demeure pas moins que)." },
      { t: "mc", kid: "e3", exam: "tef", topic: "reading", q: "« Reste à savoir si le gouvernement aura le courage d'en tirer les leçons » exprime…", o: ["une certitude", "un doute", "une félicitation"], a: 1, exp: "<span class='fr'>Reste à savoir si</span> = it remains to be seen (doubt)." },
      { t: "mc", kid: "e4", exam: "tef", topic: "reading", q: "Équivalent courant de « force est de constater que » :", o: ["on doit reconnaître que", "il est interdit de dire que", "on espère que"], a: 0, exp: "= we have to admit that." }
    ]
  },
  /* ===================== FINAL ===================== */
  {
    id: "s8", part: 2, minutes: 10, title: "Défi final",
    blocks: [
      { t: "teach", html: `<p>Tout ce qu'on a vu aujourd'hui, mélangé. Essayez sans indice.</p>` },
      { t: "mc", topic: "conc", q: "Trouvez l'erreur : <i>Bien que la loi est votée, rien ne change.</i>", o: ["Bien que la loi soit votée, rien ne change.", "Bien que la loi sera votée, rien ne change."], a: 0, exp: "<span class='fr'>bien que</span> + subjonctif." },
      { t: "mc", topic: "conc", q: "Trouvez l'erreur : <i>Malgré qu'il pleuve, nous sortons.</i>", o: ["Bien qu'il pleuve, nous sortons.", "Malgré il pleut, nous sortons."], a: 0, exp: "Careful French: <span class='fr'>bien que</span>, or <span class='fr'>malgré la pluie</span>." },
      { t: "mc", topic: "nom", q: "Trouvez l'erreur : <i>Ce que me dérange, c'est le bruit.</i>", o: ["Ce qui me dérange, c'est le bruit.", "Ce dont me dérange, c'est le bruit."], a: 0, exp: "Subject → <span class='fr'>ce qui</span>." },
      { t: "gaps", topic: "conc", q: "Complétez :", text: "Elle a ___ (beau / bien) répéter ses arguments, personne ne l'écoute. ___ (malgré / bien que) ses efforts, le projet est abandonné, ___ (bien qu' / même s') il soit prometteur.", a: [["beau"], ["Malgré"], ["bien qu'"]], hint: "avoir … + inf / + nom / + subj", exp: "Gap 1 : <span class='fr'>avoir beau</span>. Gap 2 : <span class='fr'>Malgré</span> + noun. Gap 3 : <span class='fr'>bien qu'</span> + subjunctive (soit)." },
      { t: "type", topic: "conc", q: "Traduisez : <b>However much I explain, they don't understand.</b>", a: ["J'ai beau expliquer, ils ne comprennent pas.", "J'ai beau leur expliquer, ils ne comprennent pas.", "J'ai beau expliquer, elles ne comprennent pas."], hint: "avoir beau", exp: "<span class='fr'>J'ai beau expliquer, ils ne comprennent pas.</span>" },
      { t: "type", topic: "nuance", q: "Traduisez : <b>It is not so much the cost as the time that is the problem.</b>", a: ["Ce n'est pas tant le coût que le temps qui pose problème.", "Ce n'est pas tant le coût que le temps qui est le problème."], hint: "ce n'est pas tant … que …", exp: "<span class='fr'>Ce n'est pas tant le coût que le temps qui pose problème.</span>" },
      { t: "type", topic: "nom", q: "Nominalisez : <span class='fr'>Les inégalités se creusent.</span>", a: ["le creusement des inégalités", "l'accroissement des inégalités", "l'aggravation des inégalités"], hint: "-ment", exp: "<span class='fr'>le creusement des inégalités</span>" }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 60, homework: true, title: "Travail supplémentaire",
    exam: "À faire aujourd'hui ou demain. Dites chaque réponse à voix haute, même les réponses écrites.",
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b><br><b>Mots actifs</b> : <span class=\"fr\">bien que</span>, <span class=\"fr\">quoique</span>, <span class=\"fr\">même si</span>, <span class=\"fr\">avoir beau</span>, <span class=\"fr\">malgré</span>, <span class=\"fr\">en dépit de</span>, <span class=\"fr\">il n'en demeure pas moins que</span>, <span class=\"fr\">quand bien même</span>, <span class=\"fr\">ce qui …, c'est …</span>, <span class=\"fr\">ce que …, c'est …</span>, <span class=\"fr\">dans une certaine mesure</span>, <span class=\"fr\">à bien des égards</span>, <span class=\"fr\">force est de constater que</span>, <span class=\"fr\">non seulement … mais aussi</span>, <span class=\"fr\">d'autant plus que</span>, <span class=\"fr\">loin de</span>, <span class=\"fr\">il ne s'agit pas de … mais de</span>, <span class=\"fr\">ce n'est pas tant … que</span>, <span class=\"fr\">reste à savoir si</span>, <span class=\"fr\">encore faut-il que</span>, <span class=\"fr\">tandis que</span>, <span class=\"fr\">faute de quoi</span><br><b>Mots à reconnaître</b> : <span class=\"fr\">infaillible</span>, <span class=\"fr\">un tableur</span>, <span class=\"fr\">une bourde</span>, <span class=\"fr\">déléguer</span>, <span class=\"fr\">un engouement</span>, <span class=\"fr\">une aubaine</span>, <span class=\"fr\">le tâtonnement</span>, <span class=\"fr\">le savoir-faire</span>, <span class=\"fr\">un juriste</span>, <span class=\"fr\">ne … guère</span>, <span class=\"fr\">se creuser</span>, <span class=\"fr\">un atelier</span>, <span class=\"fr\">une attestation</span>, <span class=\"fr\">un syndicaliste</span>, <span class=\"fr\">encadrer</span>, <span class=\"fr\">bousculer</span></div>" },
      { t: "teach", html: `
<p>Votre travail supplémentaire, environ 60 minutes :</p>
<ol><li><b>Exercices</b> (8 questions).</li><li><b>Écrit :</b> la vraie tâche d'examen de votre niveau.</li><li><b>Oral :</b> deux questions d'examen, enregistrées.</li><li><b>Réponses rapides à voix haute.</b></li></ol>
<h4>Partie 1 : exercices</h4>`},
      { t: "mc", topic: "conc", q: "<span class='fr'>Quoiqu'il ___ tard, la réunion continue.</span>", o: ["est", "soit"], a: 1, exp: "<span class='fr'>quoique</span> + subjonctif." },
      { t: "mc", topic: "conc", q: "<span class='fr'>___ ses diplômes, il n'a pas trouvé de poste.</span>", o: ["En dépit de", "Bien que", "Même si"], a: 0, exp: "+ noun: <span class='fr'>en dépit de</span>." },
      { t: "mc", topic: "nuance", q: "<span class='fr'>C'est ___ plus urgent que les délais sont courts.</span>", o: ["d'autant", "autant", "tant"], a: 0, exp: "<span class='fr'>d'autant plus … que</span>" },
      { t: "mc", topic: "nom", q: "Nom de <span class='fr'>rapide</span> :", o: ["la rapidité", "la rapidesse", "le rapidement"], a: 0, exp: "<span class='fr'>la rapidité</span>" },
      { t: "type", topic: "conc", q: "Transformez avec <b>même si</b> : <span class='fr'>Bien que la mesure soit impopulaire, elle est nécessaire.</span>", a: ["Même si la mesure est impopulaire, elle est nécessaire."], hint: "même si + indicatif", exp: "<span class='fr'>Même si la mesure est impopulaire, elle est nécessaire.</span>" },
      { t: "type", topic: "nom", q: "Mettez en relief avec <b>ce que</b> : <span class='fr'>Je regrette le manque de dialogue.</span>", a: ["Ce que je regrette, c'est le manque de dialogue."], hint: "Ce que …, c'est …", exp: "<span class='fr'>Ce que je regrette, c'est le manque de dialogue.</span>" },
      { t: "type", topic: "nuance", q: "Traduisez : <b>Far from solving the problem, this law makes it worse.</b>", a: ["Loin de résoudre le problème, cette loi l'aggrave."], alt: ["Loin de régler le problème, cette loi l'aggrave."], hint: "Loin de + infinitif", exp: "<span class='fr'>Loin de résoudre le problème, cette loi l'aggrave.</span>" },
      { t: "gaps", topic: "conc", q: "Choisissez la bonne forme :", text: "Même si l'entreprise ___ (être) rentable, elle licencie. Bien qu'elle ___ (faire) des bénéfices, elle réduit les salaires. Quand bien même elle ___ (vouloir) changer, ce serait trop tard.", a: [["est"], ["fasse"], ["voudrait"]], hint: "indicatif / subjonctif / conditionnel", exp: "Gap 1 : <span class='fr'>est</span>. Gap 2 : <span class='fr'>fasse</span>. Gap 3 : <span class='fr'>voudrait</span> (quand bien même + conditionnel)." },
      { t: "teach", html: `<h4>Partie 2 : écrit</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>TCF, tâche 3 (expression écrite), niveau C1.</b> Format réel : <b>partie 1</b>, synthèse neutre des deux documents (40 à 60 mots) ; <b>partie 2</b>, votre point de vue argumenté (80 à 120 mots). Total : <b>120 à 180 mots</b>. Critères C1 :<ol style=\"margin:4px 0\"><li>Synthèse dense (nominalisation), sans recopier.</li><li>Position nuancée, qui intègre l'autre point de vue.</li><li>Concessions variées, mise en relief, connecteurs précis.</li><li>Registre soutenu, sans fautes d'accord.</li></ol></div>", tef: "<div class=\"tcf\"><b>TEF, section B (expression écrite), niveau C1.</b> Format réel : un texte argumentatif d'<b>au moins 200 mots</b>, en 35 minutes, en réaction à une affirmation. Critères C1 :<ol style=\"margin:4px 0\"><li>Une problématique, pas seulement « pour ou contre ».</li><li>Trois arguments développés, avec des exemples précis.</li><li>Des concessions variées (bien que, même si, il n'en demeure pas moins que) et une mise en relief.</li><li>Une conclusion qui ouvre ou propose.</li></ol></div>" } },
      { t: "teach", kid: "wg0", html: "<h4>Étape 1 : écrit guidé</h4><div class=\"info\"><b>L'écrit en trois étapes.</b> 1. Guidé : complétez un modèle avec la banque de mots. 2. Seul : écrivez votre texte pour la même tâche, sans aide (le modèle reste caché). 3. Vérification : appuyez sur <b>Vérifier mon texte</b>, corrigez ce qu'il montre, puis comparez avec le modèle.</div>" },
      { t: "gaps", kid: "wg", exam: "tcf", q: "Complétez le modèle avec la banque de mots : <b>bien que · ce qui · encore faut-il · la réduction · soit · tandis que</b>", text: "Un économiste souligne les bienfaits de ___ du temps de travail sur le bien-être, ___ une syndicaliste redoute la surcharge des équipes. Pour ma part, ___ la mesure ___ séduisante, elle ne peut s'appliquer partout. ___ qu'elle s'accompagne d'embauches. ___ compte, c'est l'adaptation à chaque secteur.", a: [["la réduction"], ["tandis que"], ["bien que"], ["soit"], ["Encore faut-il"], ["Ce qui"]], hint: "bien que · ce qui · encore faut-il · la réduction · soit · tandis que", exp: "Gap 1 : nominalisation. Gap 2 : <span class=\"fr\">tandis que</span> (opposition). Gap 3 : <span class=\"fr\">bien que</span>. Gap 4 : <span class=\"fr\">soit</span> (subjonctif). Gap 5 : <span class=\"fr\">Encore faut-il</span> + subjonctif. Gap 6 : <span class=\"fr\">Ce qui</span> (mise en relief)." },
      { t: "gaps", kid: "wg", exam: "tef", q: "Complétez le modèle avec la banque de mots : <b>ce n'est pas tant · force est de constater · il n'en demeure pas moins · loin de · même si · reste à savoir</b>", text: "___ que les écrans ont envahi nos vies. ___ les condamner, je crois qu'ils peuvent servir l'apprentissage. ___ certains parents s'inquiètent à juste titre, ___ l'écran qui pose problème que l'absence de règles. ___ que les jeunes ont besoin d'être guidés. ___ si les écoles auront les moyens de le faire.", a: [["Force est de constater"], ["Loin de"], ["Même si"], ["ce n'est pas tant"], ["Il n'en demeure pas moins"], ["Reste à savoir"]], hint: "ce n'est pas tant · force est de constater · il n'en demeure pas moins · loin de · même si · reste à savoir", exp: "Gap 1 : <span class=\"fr\">Force est de constater</span>. Gap 2 : <span class=\"fr\">Loin de</span> + infinitif. Gap 3 : <span class=\"fr\">Même si</span> + indicatif. Gap 4 : <span class=\"fr\">ce n'est pas tant … que</span>. Gap 5 : <span class=\"fr\">Il n'en demeure pas moins</span>. Gap 6 : <span class=\"fr\">Reste à savoir</span>." },
      { t: "write", id: "w1", exam: "tcf", title: "Étape 2, seul : TCF tâche 3 (C1), synthèse et opinion",
        prompt: "<b>TCF, tâche 3 (format réel).</b> Thème : <i>L'intelligence artificielle à l'école.</i><br><b>Document 1</b> : <span class='fr'>« Les assistants d'IA permettent à chaque élève d'avancer à son rythme : un tuteur personnel, disponible jour et nuit, gratuit. Refuser cet outil, c'est creuser les inégalités. » (Un chercheur en éducation)</span><br><b>Document 2</b> : <span class='fr'>« Quand la machine rédige les devoirs, l'élève n'apprend plus à penser par lui-même. Il faut protéger le temps de l'effort. » (Une enseignante de lycée)</span><br>Partie 1 : synthèse des deux points de vue (40 à 60 mots). Partie 2 : votre point de vue argumenté et nuancé (80 à 120 mots). <b>Total : 120 à 180 mots.</b>",
        checklist: ["Both documents summarised neutrally (le premier document / un chercheur … tandis que / en revanche …)", "A nominalisation (la personnalisation, l'apprentissage, la réduction…)", "A concession with bien que / quoique + subjunctive, or avoir beau / malgré", "A nuance (dans une certaine mesure, encore faut-il que, il ne s'agit pas de…, ce n'est pas tant… que)", "A mise en relief (ce qui …, c'est … / c'est … qui …)"],
        checks: [
          function(t){ return /(tandis qu|en revanche|à l'inverse|alors qu|quant à|de son côté|pour sa part)/.test(t) && /(chercheur|premier document|document 1)/.test(t); },
          function(t){ return /(la personnalisation|l'apprentissage|l'utilisation|la réduction|l'accès|la généralisation|l'interdiction|l'encadrement|l'usage|la dépendance|la transmission|l'autonomie)/.test(t); },
          function(t){ return /(bien qu|quoiqu)[a-zé' ]{0,40}\b(soit|soient|ait|aient|fasse|fassent|puisse|puissent|offre|offrent|permette|permettent|aide|aident|représente|représentent)\b/.test(t) || /(avoir beau|a beau|ont beau|malgré|en dépit d)/.test(t); },
          function(t){ return /(dans une certaine mesure|encore faut-il|il ne s'agit pas de|ce n'est pas tant|à bien des égards|jusqu'à un certain point|reste à savoir)/.test(t); },
          function(t){ return /(ce qui [^,.]+, c'est|ce que [^,.]+, c'est|c'est [^,.]+ qui)/.test(t); }
        ],
        min: 120, max: 180,
        model: "Un chercheur en éducation voit dans les assistants d'IA un tuteur personnel et gratuit, capable de réduire les inégalités grâce à la personnalisation de l'apprentissage, tandis qu'une enseignante redoute la disparition de l'effort intellectuel lorsque la machine rédige à la place de l'élève. Pour ma part, bien que ces outils représentent une chance réelle, notamment pour les élèves sans soutien à la maison, je ne crois pas qu'il faille les laisser entrer sans règles. Il ne s'agit pas de les interdire, mais d'en encadrer l'usage : un élève qui fait vérifier son raisonnement progresse, alors que celui qui fait rédiger son devoir s'appauvrit. Encore faut-il que les enseignants soient formés pour faire cette distinction. En somme, ce qui déterminera l'effet de l'IA à l'école, c'est moins la technologie elle-même que la pédagogie qui l'accompagne." },
      { t: "write", id: "w1e", exam: "tef", title: "Étape 2, seul : TEF section B (C1), texte argumentatif",
        prompt: "<b>TEF, section B (format réel).</b> Sur un forum, vous lisez : <span class='fr'>« Dans dix ans, l'intelligence artificielle aura rendu la plupart des métiers inutiles. Il est inutile de former les jeunes à des professions qui vont disparaître. »</span> Vous répondez pour donner votre opinion, avec au moins trois arguments développés et des exemples. <b>Au moins 200 mots.</b>",
        checklist: ["The statement reframed into a question (la question n'est pas de savoir si … mais …)", "Three developed arguments with connectors", "Varied concessions (bien que + subj., même si, il n'en demeure pas moins que, certes…)", "A mise en relief (ce qui …, c'est … / c'est … qui …)", "A conclusion that opens or proposes"],
        checks: [
          function(t){ return /(la question n'est|il ne s'agit pas de|reste à savoir|on peut s'interroger|ce n'est pas tant)/.test(t); },
          function(t){ return ((t.match(/(tout d'abord|d'abord|en premier lieu|de plus|en outre|par ailleurs|enfin|ensuite|d'une part|d'autre part)/g)||[]).length>=3); },
          function(t){ return ((t.match(/(bien qu|quoiqu|même si|il n'en demeure pas moins|certes|malgré|avoir beau|a beau|en dépit d|quand bien même)/g)||[]).length>=2); },
          function(t){ return /(ce qui [^,.]+, c'est|ce que [^,.]+, c'est|c'est [^,.]+ qui|c'est [^,.]+ que)/.test(t); },
          function(t){ return /(en conclusion|en somme|pour conclure|plutôt que de|je propose|il faudrait)/.test(t); }
        ],
        min: 200, max: 300,
        model: "Prédire la disparition de la plupart des métiers d'ici dix ans est séduisant, mais la question n'est pas de savoir si l'intelligence artificielle transformera le travail, plutôt comment et à quel rythme. Tout d'abord, l'histoire invite à la prudence. L'automatisation des usines ou l'arrivée d'Internet devaient, elles aussi, rendre des millions de travailleurs inutiles. Certes, des emplois ont disparu ; il n'en demeure pas moins que de nouveaux métiers sont apparus, souvent impossibles à imaginer auparavant. Ensuite, bien que l'IA soit performante pour les tâches répétitives, elle reste fragile dès qu'il faut juger, négocier ou prendre soin d'autrui. Un logiciel peut aider un médecin à lire une radiographie, mais c'est le médecin qui annonce le diagnostic et accompagne le patient. Enfin, renoncer à former les jeunes serait une erreur stratégique. Même si certaines professions évoluent profondément, ce dont les entreprises auront besoin, c'est de personnes capables d'apprendre, de vérifier et de collaborer avec ces outils. Ce qui est en jeu, ce n'est donc pas la fin de la formation, mais sa transformation : moins de savoirs figés, davantage de compétences transversales. En somme, plutôt que de décourager les jeunes, il faudrait repenser nos programmes pour qu'ils maîtrisent ces technologies au lieu de les subir." },
      { t: "teach", html: `<h4>Partie 3 : oral</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Partie 4 : réponses rapides à voix haute</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : tout ensemble", items: [
        { cue: "Although it is useful, it remains risky. (bien que)", fr: "Bien que ce soit utile, cela reste risqué." },
        { cue: "However much we automate, humans remain responsible.", fr: "On a beau automatiser, l'humain reste responsable." },
        { cue: "Despite its limits, this tool is valuable.", fr: "Malgré ses limites, cet outil est précieux." },
        { cue: "What worries me is dependence.", fr: "Ce qui m'inquiète, c'est la dépendance." },
        { cue: "It is not so much the tool as its use.", fr: "Ce n'est pas tant l'outil que son usage." },
        { cue: "It remains to be seen whether we will adapt.", fr: "Reste à savoir si nous saurons nous adapter." } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 50,
      how: "Appuyez sur <b>Écouter</b>, puis sur <b>Enregistrer</b>, et répondez avec nuance : une concession et votre position.",
      questions: [
        { q: "Utilisez-vous l'intelligence artificielle dans votre vie quotidienne ?", en: "Do you use AI in daily life? Concede and position yourself.", model: "Oui, pour traduire ou résumer des textes. Bien que ce soit pratique, je vérifie toujours le résultat." },
        { q: "Les réseaux sociaux rapprochent-ils les gens ?", en: "Do social networks bring people together?", model: "Dans une certaine mesure, oui. Il n'en demeure pas moins qu'ils remplacent parfois les vraies rencontres." },
        { q: "Qu'est-ce qui vous semble le plus important dans un emploi ?", en: "What matters most in a job? (mise en relief)", model: "Ce qui compte le plus pour moi, ce n'est pas tant le salaire que le sens de ce que je fais." },
        { q: "Faut-il travailler moins pour vivre mieux ?", en: "Should we work less to live better?", model: "Même si l'idée est séduisante, encore faut-il que les services essentiels puissent fonctionner." }
      ],
      check: "A concession and a position in each answer? Varied structures? Record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : la tâche 3 (C1)",
      seconds: 150,
      questions: [
        { q: "L'IA va-t-elle supprimer plus d'emplois qu'elle n'en créera ?", en: "Nuanced point of view: reframe, concede, argue with examples, conclude with mise en relief.", model: "La question n'est peut-être pas de savoir si l'IA va supprimer des emplois, mais lesquels. Il est indéniable que certaines tâches répétitives disparaîtront. Il n'en demeure pas moins que l'histoire du travail invite à la prudence : les tableurs n'ont pas supprimé les comptables. Bien que la comparaison ait ses limites, je pense que l'IA créera surtout des emplois hybrides. Encore faut-il que les travailleurs soient formés. Ce qui fera la différence, c'est notre capacité à accompagner cette transition." },
        { q: "Faut-il interdire les téléphones portables à l'école ?", en: "Same method, new topic.", model: "Il ne s'agit pas tant d'interdire que d'éduquer. Certes, les téléphones distraient les élèves. Cependant, une interdiction totale empêche d'apprendre à les utiliser. Ce qui me semble essentiel, c'est d'établir des règles claires avec les élèves." }
      ],
      check: "Reframing? Varied concessions? Precise examples? Mise en relief?"
    },
      tef: {
      title: "Simulation d'examen : objections fines",
      seconds: 60,
      questions: [
        { q: "Je suis infirmière, l'IA ne me concerne pas.", en: "Reformulate, concede, turn the objection.", model: "Si je te comprends bien, tu penses que ton métier est trop humain pour être touché. Tu n'as pas tort sur l'essentiel. Pourtant, ton hôpital utilise déjà un logiciel de planification. Justement, c'est d'autant plus important que des soignants comme toi sachent ce qu'il fait." },
        { q: "Ces outils vont déshumaniser les soins.", en: "Concede and use 'ce n'est pas tant … que …'.", model: "Tu as raison de rester vigilante. Mais ce qui déshumanise, ce n'est pas tant la machine que les décisions prises sans les soignants. La formation, c'est justement le moyen d'avoir ton mot à dire." },
        { q: "Je suis nulle en informatique.", en: "Turn the objection with a concrete argument.", model: "Bien que tu n'aimes pas l'informatique, la formation est conçue pour des personnes sans connaissances techniques. Qu'as-tu à perdre ? Au pire, tu sauras de quoi on parle." }
      ],
      check: "Reformulation? A real concession? A stronger relaunch (justement, d'autant plus que)?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 2 minutes 30 chacune",
      seconds: 150,
      questions: [
        { q: "La gratuité de l'université est-elle souhaitable ?", en: "Nuanced point of view (TCF Task 3 / TEF Section B level C1).", model: "La question n'est pas seulement de savoir si l'université doit être gratuite, mais pour qui et avec quel financement. Il est indéniable que la gratuité favorise l'égalité des chances. Il n'en demeure pas moins qu'elle a un coût pour la collectivité. Bien que certains pays nordiques montrent que c'est possible, encore faut-il un système fiscal adapté. Ce qui me semble essentiel, c'est que personne ne renonce à étudier pour des raisons financières." },
        { q: "Convainquez un collègue de participer à un projet de mentorat pour nouveaux arrivants.", en: "Convince with nuance: anticipate and turn objections.", model: "Je sais que tu es débordé, et je ne vais pas prétendre que ça ne prend pas de temps. Pourtant, il s'agit d'une heure par semaine. Ce que tu apporterais, c'est ton expérience du marché du travail ici, et c'est précisément ce qui manque aux nouveaux arrivants. Même si tu doutes d'être un bon mentor, tu as toi-même été accompagné à ton arrivée, non ?" }
      ],
      check: "Parlez pendant tout le temps. Réécoutez : la mélodie de la concession, montée puis descente ?"
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  sounds: { label: "La mélodie de la concession", rule: "Rise on what you concede, fall on your position: Certes, c'est utile ↗, mais c'est risqué ↘.", items: [
    { t: "mc", q: "Écoutez : <button class='play' data-say='Même si c&#39;est cher, je l&#39;achète.'>Écouter</button> Position :", o: ["il achète", "il n'achète pas"], a: 0, exp: "<span class='fr'>je l'achète</span>" },
    { t: "mc", q: "Écoutez : <button class='play' data-say='Bien que ce soit tentant, je refuse.'>Écouter</button> Position :", o: ["il accepte", "il refuse"], a: 1, exp: "<span class='fr'>je refuse</span>" },
    { t: "mc", q: "Écoutez : <button class='play' data-say='Ce qui compte, c&#39;est la santé.'>Écouter</button> Mis en valeur :", o: ["la santé", "ce qui compte"], a: 0, exp: "<span class='fr'>la santé</span>" },
    { t: "mc", q: "Écoutez : <button class='play' data-say='J&#39;ai beau chercher, je ne trouve pas.'>Écouter</button>", o: ["he found it", "he did not find it"], a: 1, exp: "<span class='fr'>je ne trouve pas</span>" } ] },
  conc: { label: "La concession", rule: "bien que / quoique + subjonctif; même si + indicatif; avoir beau + infinitif; malgré / en dépit de + nom; quand bien même + conditionnel.", items: [
    { t: "mc", q: "<span class='fr'>Bien qu'il ___ fatigué…</span>", o: ["est", "soit"], a: 1, exp: "<span class='fr'>soit</span>" },
    { t: "mc", q: "<span class='fr'>Même s'il ___ fatigué…</span>", o: ["est", "soit"], a: 0, exp: "<span class='fr'>est</span>" },
    { t: "type", q: "Avec <b>avoir beau</b> : <span class='fr'>Je cherche, mais je ne trouve pas.</span>", a: ["J'ai beau chercher, je ne trouve pas."], hint: "avoir beau + inf", exp: "<span class='fr'>J'ai beau chercher, je ne trouve pas.</span>" },
    { t: "type", q: "Avec <b>malgré</b> : <span class='fr'>Il pleut, mais nous sortons.</span>", a: ["Malgré la pluie, nous sortons."], hint: "malgré + nom", exp: "<span class='fr'>Malgré la pluie, nous sortons.</span>" } ] },
  nom: { label: "Nominaliser, mettre en relief", rule: "Verb → noun: réduire → la réduction, fermer → la fermeture, licencier → le licenciement. Ce qui (subject) / ce que (object) …, c'est …; c'est … qui / que …", items: [
    { t: "mc", q: "<span class='fr'>___ me plaît, c'est le calme.</span>", o: ["Ce qui", "Ce que"], a: 0, exp: "<span class='fr'>Ce qui</span>" },
    { t: "mc", q: "<span class='fr'>___ j'aime, c'est le calme.</span>", o: ["Ce qui", "Ce que"], a: 1, exp: "<span class='fr'>Ce que</span>" },
    { t: "type", q: "Nominalisez : <span class='fr'>Les prix augmentent.</span>", a: ["l'augmentation des prix", "la hausse des prix"], hint: "-tion", exp: "<span class='fr'>l'augmentation des prix</span>" },
    { t: "type", q: "Mettez en relief : <span class='fr'>Le temps manque.</span> (c'est … qui)", a: ["C'est le temps qui manque."], hint: "C'est … qui", exp: "<span class='fr'>C'est le temps qui manque.</span>" } ] },
  nuance: { label: "Nuancer", rule: "dans une certaine mesure, à bien des égards; force est de constater que; d'autant plus que; loin de + inf; il ne s'agit pas de … mais de …; ce n'est pas tant … que …; reste à savoir si; encore faut-il que + subj.", items: [
    { t: "mc", q: "to some extent", o: ["dans une certaine mesure", "sur mesure"], a: 0, exp: "<span class='fr'>dans une certaine mesure</span>" },
    { t: "mc", q: "<span class='fr'>Encore faut-il qu'il ___ d'accord.</span>", o: ["est", "soit"], a: 1, exp: "<span class='fr'>soit</span>" },
    { t: "type", q: "Traduisez : <b>it remains to be seen whether</b>", a: ["reste à savoir si"], hint: "reste à …", exp: "<span class='fr'>reste à savoir si</span>" },
    { t: "type", q: "Traduisez : <b>far from helping</b>", a: ["loin d'aider"], hint: "loin de + inf", exp: "<span class='fr'>loin d'aider</span>" } ] },
  conn: { label: "Synthétiser", rule: "Link two opposite views in one sentence: tandis que, alors que, à l'inverse, en revanche; a summary stays neutral.", items: [
    { t: "mc", q: "whereas (formal)", o: ["tandis que", "puisque"], a: 0, exp: "<span class='fr'>tandis que</span>" },
    { t: "mc", q: "In a synthesis, you…", o: ["give your opinion", "stay neutral"], a: 1, exp: "Neutral." },
    { t: "type", q: "Traduisez : <b>conversely</b>", a: ["à l'inverse", "inversement"], hint: "à l'…", exp: "<span class='fr'>à l'inverse</span>" },
    { t: "type", q: "Traduisez : <b>otherwise</b> (soutenu)", a: ["faute de quoi", "sinon"], hint: "faute de …", exp: "<span class='fr'>faute de quoi</span>" } ] }
};

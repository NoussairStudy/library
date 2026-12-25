/* LinguaSolo – Level 3 (B1–B2), Lesson 1: telling a memory: imparfait and passé composé; giving your opinion about past and present.
   Also the free trial lesson for students who start at B1: it assumes A2 (present, passé composé with avoir and être, futur proche)
   and refers to no earlier lesson. Grammaire progressive (intermédiaire) used as a topic guide only. */
const LESSON = {
  id: "tcf-s3-l01",
  level: 3,
  course: "French & Exam TCF Canada / TEF Canada · Niveau 3 (B1–B2)",
  number: 1,
  total: 40,
  title: "Raconter un souvenir : imparfait ou passé composé ?",
  subtitle: "Describe the past with the imparfait, tell events with the passé composé, link them in a story, and say what you think about life before and now",
  short: { s7d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Diagnostic", s1: "Les sons", s2: "L'imparfait", s3: "Imparfait ou PC ?", s4: "Raconter, comparer", s5: "Écoute", s6: "TCF tâche 3", s6e: "TEF section B", s7: "Lecture", s8: "Défi final", hw: "Travail supplémentaire" },
  canSay: [
    "Describe the past: <span class='fr'>Quand j'étais petit, nous habitions près de la mer.</span>",
    "Tell an event inside a scene: <span class='fr'>Je lisais quand le téléphone a sonné.</span>",
    "Use story connectors: <span class='fr'>un jour, tout à coup, à ce moment-là, finalement</span>",
    "Compare before and now: <span class='fr'>Avant, on écrivait des lettres, alors qu'aujourd'hui on envoie des messages.</span>",
    "Give and defend an opinion (TCF Task 3) or convince someone (TEF Section B).",
    "Write a story of 120 to 150 words (TCF Task 2) or continue a news story (TEF Section A)."
  ],
  introHtml: { tcf: "<div class='info'>Welcome to Level 3. This lesson is for students at B1: you already use the present and the passé composé. Today you learn to <b>tell a real story</b> in French, with the two past tenses together: the <b>imparfait</b> for the scene and the habits, the <b>passé composé</b> for the events.<br><br>From this level, the rules are explained <b>in French</b>, with a short English key line. You train the TCF tasks that match B1: a radio interview, an opinion text, <b>speaking Task 3</b> (you give and defend your opinion) and <b>writing Task 2</b> (a story of 120 to 150 words). The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>",
    tef: "<div class='info'>Welcome to Level 3. This lesson is for students at B1: you already use the present and the passé composé. Today you learn to <b>tell a real story</b> in French, with the two past tenses together: the <b>imparfait</b> for the scene and the habits, the <b>passé composé</b> for the events.<br><br>From this level, the rules are explained <b>in French</b>, with a short English key line. You train the TEF tasks that match B1: a radio interview, a gap-fill text, <b>speaking Section B</b> (you convince a friend) and <b>writing Section A</b> (you continue a news story, at least 80 words). The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>" },
  aboutHtml: { tcf: "<h3>Pourquoi c'est important pour le TCF</h3><p>Writing Task 2 often asks you to tell an experience for a blog or a magazine: impossible without the imparfait. In speaking Task 3, topics like <span class='fr'>« La vie était-elle plus simple avant ? »</span> ask you to compare past and present.</p>",
    tef: "<h3>Pourquoi c'est important pour le TEF</h3><p>Writing Section A is a news story: the imparfait sets the scene (<span class='fr'>il neigeait, il était minuit</span>), the passé composé tells what happened. In Section B you convince a friend, often with your own memories as arguments.</p>" },
  breakHtml: "<div class='info'>Pause active. Quatre questions sur vos souvenirs. Enregistrez-vous, écoutez, comparez avec le modèle, puis <b>enregistrez une deuxième fois</b>.</div>",
  nextLesson: "Leçon 2 du niveau 3",
  videos: {},
  stages: [
  /* ===================== DIAGNOSTIC ===================== */
  {
    id: "s0", part: 1, minutes: 7, title: "Échauffement : le passé composé, rapide",
    exam: "Today's lesson builds on the passé composé. A quick check first: avoir or être?",
    blocks: [
      { t: "teach", html: `<div class="info">Quick check of the A2 basics you need today. Answer fast and say every answer out loud.</div>
<div class="rule">Passé composé = <b>avoir</b> or <b>être</b> + participe passé.<br>
Avec <b>être</b> : les verbes de mouvement (<span class="fr">aller, venir, partir, arriver, sortir, entrer, rester, tomber, naître, mourir</span>) et les verbes pronominaux. Le participe s'accorde : <span class="fr">elle est partie, ils se sont levés</span>.</div>`},
      { t: "mc", q: "<span class='fr'>Hier, nous ___ allés au cinéma.</span>", o: ["avons", "sommes"], a: 1, exp: "aller → être : <span class='fr'>nous sommes allés</span>." },
      { t: "mc", q: "<span class='fr'>Elle ___ pris le métro.</span>", o: ["a", "est"], a: 0, exp: "prendre → avoir : <span class='fr'>elle a pris</span>." },
      { t: "mc", q: "<span class='fr'>Mes sœurs sont ___ à Paris.</span>", o: ["arrivé", "arrivées", "arrivés"], a: 1, exp: "être → accord : <span class='fr'>arrivées</span> (féminin pluriel)." },
      { t: "type", q: "Passé composé : <span class='fr'>je (se lever)</span> tôt", a: ["je me suis levé tôt", "je me suis levée tôt"], hint: "pronominal → être", exp: "<span class='fr'>je me suis levé(e) tôt</span>" },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [
        { cue: "We went to Montréal.", fr: "Nous sommes allés à Montréal." },
        { cue: "She left at eight.", fr: "Elle est partie à huit heures." },
        { cue: "I saw a film.", fr: "J'ai vu un film." },
        { cue: "They (men) stayed at home.", fr: "Ils sont restés à la maison." } ] }
    ]
  },
  /* ===================== SOUNDS ===================== */
  {
    id: "s1", part: 1, minutes: 8, title: "Les sons : je parlais ou j'ai parlé ?",
    exam: "In B1 listening, the difference between a habit (<span class='fr'>je parlais</span>) and one event (<span class='fr'>j'ai parlé</span>) can change the answer.",
    blocks: [
      { t: "teach", topic: "sounds", html: `
<h4>Deux sons à bien distinguer</h4>
<div class="rule"><table><tr><th>Imparfait</th><th>Passé composé</th></tr>
<tr><td><span class="fr">je parlais</span> <span class="ipa">/ʒə.paʁ.lɛ/</span></td><td><span class="fr">j'ai parlé</span> <span class="ipa">/ʒe.paʁ.le/</span></td></tr>
<tr><td><span class="fr">il travaillait</span> <span class="ipa">/il.tʁa.va.jɛ/</span></td><td><span class="fr">il a travaillé</span> <span class="ipa">/i.la.tʁa.va.je/</span></td></tr></table>
L'imparfait : <b>pas d'auxiliaire</b> et la fin en <span class="ipa">/ɛ/</span> (bouche plus ouverte).<br>
Le passé composé : <b>auxiliaire</b> (j'ai, il a…) et la fin en <span class="ipa">/e/</span> (bouche plus fermée).</div>
<div class="tip">In English: no "have" + open /ɛ/ = imparfait (a scene, a habit). "have" + closed /e/ = passé composé (one event).</div>`},
      { t: "mc", q: "Écoutez : <button class='play' data-say='Je regardais la télé.'>Écouter</button>", o: ["imparfait", "passé composé"], a: 0, exp: "<span class='fr'>Je regardais</span> : pas d'auxiliaire, /ɛ/." },
      { t: "mc", q: "Écoutez : <button class='play' data-say='Il a mangé une pomme.'>Écouter</button>", o: ["imparfait", "passé composé"], a: 1, exp: "<span class='fr'>Il a mangé</span> : auxiliaire + /e/." },
      { t: "mc", q: "Écoutez : <button class='play' data-say='Nous habitions à Dakar.'>Écouter</button>", o: ["imparfait", "passé composé"], a: 0, exp: "<span class='fr'>nous habitions</span> : terminaison -ions." },
      { t: "mc", q: "Écoutez : <button class='play' data-say='Ils ont travaillé tard.'>Écouter</button>", o: ["imparfait", "passé composé"], a: 1, exp: "<span class='fr'>ils ont travaillé</span>" },
      { t: "oral", kid: "o1", mode: "repeat", title: "Répétez", items: [
        { fr: "Je parlais. J'ai parlé.", en: "I was speaking / used to speak. I spoke." },
        { fr: "Il travaillait. Il a travaillé.", en: "He was working. He worked." },
        { fr: "Quand j'étais petit, je jouais au foot.", en: "When I was little, I used to play football." },
        { fr: "Je dormais quand le téléphone a sonné.", en: "I was sleeping when the phone rang." } ] }
    ]
  },
  /* ===================== IMPARFAIT ===================== */
  {
    id: "s2", part: 1, minutes: 15, title: "L'imparfait : décrire le passé et les habitudes",
    exam: "The imparfait sets the scene of every story in TCF writing Task 2 and TEF writing Section A: the weather, the place, the people, the habits.",
    blocks: [
      { t: "teach", topic: "imp", html: `
<h4>La formation</h4>
<div class="rule">Prenez le radical de <b>nous</b> au présent, enlevez <b>-ons</b>, ajoutez les terminaisons :<br>
<span class="fr">nous parlons</span> → <b>parl-</b> ; <span class="fr">nous finissons</span> → <b>finiss-</b> ; <span class="fr">nous prenons</span> → <b>pren-</b> ; <span class="fr">nous faisons</span> → <b>fais-</b><br>
<table><tr><th></th><th>terminaison</th><th>parler</th></tr>
<tr><td>je</td><td>-ais</td><td><span class="fr">je parlais</span></td></tr>
<tr><td>tu</td><td>-ais</td><td><span class="fr">tu parlais</span></td></tr>
<tr><td>il / elle / on</td><td>-ait</td><td><span class="fr">il parlait</span></td></tr>
<tr><td>nous</td><td>-ions</td><td><span class="fr">nous parlions</span></td></tr>
<tr><td>vous</td><td>-iez</td><td><span class="fr">vous parliez</span></td></tr>
<tr><td>ils / elles</td><td>-aient</td><td><span class="fr">ils parlaient</span></td></tr></table>
Une seule exception : <b>être</b> → <span class="fr">j'étais, tu étais, il était, nous étions, vous étiez, ils étaient</span>.<br>
Orthographe : <span class="fr">je mangeais</span> (e avant a), <span class="fr">je commençais</span> (ç avant a).</div>
<h4>Les emplois</h4>
<div class="rule">1. <b>Décrire</b> une situation passée (lieu, temps, personnes, sentiments) : <span class="fr">Il faisait froid. La maison était petite. J'avais peur.</span><br>
2. <b>Une habitude</b> : <span class="fr">Le dimanche, nous allions chez ma grand-mère.</span><br>
Mots typiques : <span class="fr">quand j'étais petit(e), à l'époque, avant, d'habitude, tous les jours, souvent, le samedi</span>.</div>
<div class="tip">In English: the imparfait often translates "was …-ing" or "used to …".</div>
<div class="mistake">✗ <i>Quand j'ai été petit…</i> → ✓ <span class="fr">Quand j'étais petit…</span> (a description, not an event)</div>`},
      { t: "mc", topic: "imp", q: "<span class='fr'>nous (avoir)</span> → imparfait", o: ["nous avions", "nous avons", "nous aurions"], a: 0, exp: "<span class='fr'>nous avions</span>" },
      { t: "mc", topic: "imp", q: "<span class='fr'>il (faire)</span> → imparfait", o: ["il fait", "il faisait", "il a fait"], a: 1, exp: "nous faisons → <span class='fr'>il faisait</span>." },
      { t: "mc", topic: "imp", q: "<span class='fr'>vous (être)</span> → imparfait", o: ["vous étiez", "vous étaient", "vous êtiez"], a: 0, exp: "<span class='fr'>vous étiez</span>" },
      { t: "mc", topic: "imp", q: "<span class='fr'>je (manger)</span> → imparfait", o: ["je mangais", "je mangeais"], a: 1, exp: "e avant a : <span class='fr'>je mangeais</span>." },
      { t: "type", topic: "imp", q: "Imparfait : <span class='fr'>ils (finir)</span>", a: ["ils finissaient"], hint: "nous finissons → finiss-", exp: "<span class='fr'>ils finissaient</span>" },
      { t: "type", topic: "imp", q: "Imparfait : <span class='fr'>tu (prendre)</span>", a: ["tu prenais"], hint: "nous prenons → pren-", exp: "<span class='fr'>tu prenais</span>" },
      { t: "type", topic: "imp", q: "Imparfait : <span class='fr'>nous (aller)</span>", a: ["nous allions"], hint: "nous allons → all-", exp: "<span class='fr'>nous allions</span>" },
      { t: "gaps", topic: "imp", q: "Mettez les verbes à l'imparfait :", text: "Quand j'___ (être) enfant, nous ___ (habiter) dans un petit village. Il y ___ (avoir) une rivière et mes frères ___ (pêcher) tous les samedis.", a: [["étais"], ["habitions"], ["avait"], ["pêchaient"]], hint: "je / nous / il / ils", exp: "Gap 1 : <span class='fr'>j'étais</span>. Gap 2 : <span class='fr'>nous habitions</span>. Gap 3 : <span class='fr'>il y avait</span>. Gap 4 : <span class='fr'>ils pêchaient</span> (pêcher = to fish)." },
      { t: "type", topic: "imp", q: "Traduisez : <b>When I was little, I used to play in the street.</b>", a: ["Quand j'étais petit, je jouais dans la rue.", "Quand j'étais petite, je jouais dans la rue."], hint: "étais, jouais", exp: "<span class='fr'>Quand j'étais petit(e), je jouais dans la rue.</span>" },
      { t: "oral", kid: "o2", mode: "cue", title: "Dites-le à l'imparfait", items: [
        { cue: "It was cold.", fr: "Il faisait froid." },
        { cue: "We lived in Bogotá.", fr: "Nous habitions à Bogotá." },
        { cue: "I was afraid of dogs.", fr: "J'avais peur des chiens." },
        { cue: "On Sundays, we used to go to my grandmother's.", fr: "Le dimanche, nous allions chez ma grand-mère." },
        { cue: "My father worked a lot.", fr: "Mon père travaillait beaucoup." } ] }
    ]
  },
  /* ===================== IMPARFAIT VS PC ===================== */
  {
    id: "s3", part: 1, minutes: 16, title: "Imparfait ou passé composé ? Le décor et l'événement",
    exam: "Examiners check this choice in every B1 story. One image makes it easy: the imparfait is the <b>scene</b>, the passé composé is the <b>action</b> that happens on that scene.",
    blocks: [
      { t: "teach", topic: "contrast", html: `
<h4>Le décor et l'événement</h4>
<div class="rule"><table><tr><th>Imparfait = le décor</th><th>Passé composé = l'événement</th></tr>
<tr><td>description, situation, habitude, action en cours</td><td>action terminée, précise, qui fait avancer l'histoire</td></tr>
<tr><td><span class="fr">Il pleuvait. Je rentrais du travail.</span></td><td><span class="fr">Tout à coup, j'ai vu un chat sous la voiture.</span></td></tr></table>
Action en cours + action qui l'interrompt : <span class="fr">Je dormais <b>quand</b> le téléphone a sonné.</span><br>
Habitude (imparfait) / une seule fois (passé composé) : <span class="fr">D'habitude, je prenais le bus, mais <b>ce jour-là</b>, j'ai pris un taxi.</span></div>
<div class="rule">Mots-repères :<br>
Imparfait : <span class="fr">d'habitude, tous les jours, souvent, à l'époque, pendant que</span><br>
Passé composé : <span class="fr">un jour, soudain, tout à coup, à ce moment-là, ce jour-là, deux fois, finalement</span></div>
<div class="tip">In English: if you could say "was …-ing" or "used to", choose the imparfait. If it is one event in the story ("then this happened"), choose the passé composé.</div>
<div class="mistake">✗ <i>Hier, il a fait beau et je me suis promené.</i> is possible, but for a story: ✓ <span class="fr">Hier, il faisait beau, alors je me suis promené.</span> (the weather is the scene)</div>`},
      { t: "mc", topic: "contrast", q: "<span class='fr'>Quand je suis arrivé, il ___ .</span>", o: ["pleuvait", "a plu"], a: 0, exp: "The weather = the scene: <span class='fr'>il pleuvait</span>." },
      { t: "mc", topic: "contrast", q: "<span class='fr'>Je lisais quand quelqu'un ___ à la porte.</span>", o: ["frappait", "a frappé"], a: 1, exp: "The event interrupts: <span class='fr'>a frappé</span>." },
      { t: "mc", topic: "contrast", q: "<span class='fr'>Tous les étés, nous ___ en Gaspésie.</span>", o: ["allions", "sommes allés"], a: 0, exp: "Habit: <span class='fr'>nous allions</span>." },
      { t: "mc", topic: "contrast", q: "<span class='fr'>Un jour, mon père ___ une voiture rouge.</span>", o: ["achetait", "a acheté"], a: 1, exp: "<span class='fr'>Un jour</span> = one event: <span class='fr'>a acheté</span>." },
      { t: "mc", topic: "contrast", q: "<span class='fr'>Elle ___ très fatiguée, alors elle s'est couchée tôt.</span>", o: ["était", "a été"], a: 0, exp: "A state, the reason: <span class='fr'>était</span>." },
      { t: "gaps", topic: "contrast", q: "Imparfait ou passé composé ?", text: "Il ___ (être) minuit. Je ___ (regarder) un film quand, soudain, la lumière ___ (s'éteindre).", a: [["était"], ["regardais"], ["s'est éteinte"]], hint: "scene / action in progress / sudden event", exp: "Gap 1 : <span class='fr'>il était</span> (scene). Gap 2 : <span class='fr'>je regardais</span> (in progress). Gap 3 : <span class='fr'>s'est éteinte</span> (event; la lumière = feminine). s'éteindre = to go out (a light)." },
      { t: "gaps", topic: "contrast", q: "Imparfait ou passé composé ?", text: "D'habitude, Amina ___ (prendre) le métro. Mais ce jour-là, il y ___ (avoir) une grève, alors elle ___ (marcher) jusqu'au bureau.", a: [["prenait"], ["avait"], ["a marché"]], hint: "habit / situation / event", exp: "Gap 1 : habit: <span class='fr'>prenait</span>. Gap 2 : situation: <span class='fr'>il y avait</span>. Gap 3 : event: <span class='fr'>a marché</span>. une grève = a strike." },
      { t: "type", topic: "contrast", q: "Traduisez : <b>I was cooking when my sister arrived.</b>", a: ["Je cuisinais quand ma sœur est arrivée.", "Je faisais la cuisine quand ma sœur est arrivée.", "Je cuisinais quand ma soeur est arrivée."], hint: "imparfait + quand + passé composé", exp: "<span class='fr'>Je cuisinais quand ma sœur est arrivée.</span>" },
      { t: "type", topic: "contrast", q: "Traduisez : <b>It was sunny, so we went to the beach.</b>", a: ["Il faisait beau, alors nous sommes allés à la plage.", "Il faisait soleil, alors nous sommes allés à la plage.", "Il faisait beau, donc nous sommes allés à la plage."], alt: ["Il faisait beau, alors on est allés à la plage."], hint: "faisait / sommes allés", exp: "<span class='fr'>Il faisait beau, alors nous sommes allés à la plage.</span>" },
      { t: "order", topic: "contrast", q: "Construisez : <b>While I was waiting for the bus, I met an old friend.</b>", w: ["Pendant", "que", "j'attendais", "le", "bus,", "j'ai", "rencontré", "un", "vieil", "ami."], exp: "<span class='fr'>Pendant que j'attendais le bus, j'ai rencontré un vieil ami.</span>" },
      { t: "oral", kid: "o3", mode: "cue", title: "Décor + événement, à voix haute", items: [
        { cue: "I was sleeping when the phone rang.", fr: "Je dormais quand le téléphone a sonné." },
        { cue: "It was raining, so I took a taxi.", fr: "Il pleuvait, alors j'ai pris un taxi." },
        { cue: "Usually I walked, but that day I ran.", fr: "D'habitude je marchais, mais ce jour-là j'ai couru." },
        { cue: "We were eating when suddenly the light went out.", fr: "Nous mangions quand soudain la lumière s'est éteinte." },
        { cue: "She was happy because she had found a job.", fr: "Elle était contente parce qu'elle avait trouvé un travail." } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : vos souvenirs", isBreak: true },
  /* ===================== EXPRESSIONS ===================== */
  {
    id: "s4", part: 2, minutes: 12, title: "Raconter et comparer : les expressions utiles",
    exam: "These expressions are the ready-made bricks of TCF Task 3, TEF Section B and every B1 story. Learn them as blocks.",
    blocks: [
      { t: "teach", topic: "expr", html: `
<h4>Pour raconter un souvenir</h4>
<div class="rule"><span class="fr">Je me souviens de …</span> / <span class="fr">Je me souviens que …</span> (I remember) <span class="fr">Je n'oublierai jamais …</span><br>
<span class="fr">C'était en 2015, j'avais vingt ans.</span> <span class="fr">À l'époque, …</span> <span class="fr">Ce qui m'a marqué, c'est …</span> (What struck me…)<br>
Fin : <span class="fr">Finalement, …</span> <span class="fr">Depuis ce jour, …</span> <span class="fr">C'est un souvenir que je garde précieusement.</span></div>
<h4>Pour comparer avant et maintenant</h4>
<div class="rule"><span class="fr">Avant, on …, alors qu'aujourd'hui on …</span> (whereas)<br>
<span class="fr">Autrefois / De nos jours</span> ; <span class="fr">c'était plus … / moins … qu'aujourd'hui</span></div>
<h4>Pour donner son avis</h4>
<div class="rule"><span class="fr">À mon avis, …</span> <span class="fr">Je trouve que …</span> <span class="fr">D'un côté …, de l'autre …</span> <span class="fr">Par exemple, …</span> <span class="fr">C'est pourquoi …</span> <span class="fr">Bref, …</span></div>`},
      { t: "mc", topic: "expr", q: "« I remember my first day » :", o: ["Je me souviens de mon premier jour.", "Je souviens mon premier jour.", "Je me souviens mon premier jour."], a: 0, exp: "<span class='fr'>se souvenir de</span> + nom." },
      { t: "mc", topic: "expr", q: "Before, people wrote letters, <b>whereas</b> today… :", o: ["alors qu'aujourd'hui", "parce qu'aujourd'hui", "donc aujourd'hui"], a: 0, exp: "<span class='fr'>alors que</span> = whereas (contrast)." },
      { t: "mc", topic: "expr", q: "To introduce an example:", o: ["Par exemple,", "Bref,", "Finalement,"], a: 0, exp: "<span class='fr'>Par exemple</span>" },
      { t: "type", topic: "expr", q: "Traduisez : <b>It was in 2010, I was fifteen.</b>", a: ["C'était en 2010, j'avais quinze ans.", "C'était en deux mille dix, j'avais quinze ans."], hint: "c'était / j'avais", exp: "<span class='fr'>C'était en 2010, j'avais quinze ans.</span>" },
      { t: "type", topic: "expr", q: "Traduisez : <b>What struck me was the cold.</b>", a: ["Ce qui m'a marqué, c'est le froid.", "Ce qui m'a marqué, c'était le froid."], hint: "ce qui m'a marqué, c'est …", exp: "<span class='fr'>Ce qui m'a marqué, c'est le froid.</span>" },
      { t: "type", topic: "expr", q: "Complétez : <b>Before, we used to play outside, whereas today children play on screens.</b> <span class='fr'>Avant, on jouait dehors, …</span>", a: ["alors qu'aujourd'hui les enfants jouent sur des écrans."], alt: ["alors qu'aujourd'hui, les enfants jouent sur des écrans."], hint: "alors qu'aujourd'hui …", exp: "<span class='fr'>Avant, on jouait dehors, alors qu'aujourd'hui les enfants jouent sur des écrans.</span>" },
      { t: "oral", kid: "o4", mode: "cue", title: "Les expressions, à voix haute", items: [
        { cue: "I remember my first day in Canada.", fr: "Je me souviens de mon premier jour au Canada." },
        { cue: "At the time, I didn't speak French.", fr: "À l'époque, je ne parlais pas français." },
        { cue: "In my opinion, life was simpler before.", fr: "À mon avis, la vie était plus simple avant." },
        { cue: "On one hand it is practical, on the other hand it is expensive.", fr: "D'un côté c'est pratique, de l'autre c'est cher." },
        { cue: "Since that day, I love snow.", fr: "Depuis ce jour, j'adore la neige." } ] }
    ]
  },
  /* ===================== LISTENING ===================== */
  {
    id: "s5", part: 2, minutes: 13, title: { tcf: "TCF, compréhension orale : une interview à la radio", tef: "TEF, compréhension orale : une interview à la radio" },
    exam: { tcf: "B1 questions in the TCF listening test are longer: interviews, testimonies, short radio programmes. The recording plays <b>only once</b> and the question comes <b>after</b> it.", tef: "In the second half of the TEF listening test you hear radio interviews and testimonies. Read the questions first, then listen <b>once</b>." },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> 39 questions, 35 minutes, from A1 to C2. At B1, documents last about one minute: the main idea, the opinion of the speaker, a precise detail.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> 40 questions, 40 minutes. Interviews come in the second part: questions ask for the main idea, details, and the speaker's feelings.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale (B1).</b><ol style=\"margin:4px 0\"><li><b>Before:</b> the title tells you the topic. Think of 3 words you may hear.</li><li><b>During:</b> separate the <b>décor</b> (imparfait) from the <b>events</b> (passé composé), and listen for the feeling: <i>j'étais content, j'avais peur</i>.</li><li><b>After:</b> questions about the opinion often use other words than the recording. Choose the meaning, not the same words.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale (interview).</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the questions; underline <i>pourquoi, comment, que pense</i>.</li><li><b>During:</b> the journalist's questions announce each part: use them as a map.</li><li><b>After:</b> the correct answer usually says the same thing <b>in other words</b>.</li></ol></div>" } },
      { t: "listen", id: "d1", title: "« Mon premier hiver au Québec »",
        intro: "A radio programme asks immigrants about their first winter. New words: <span class='fr'>débarquer</span> = to arrive (informal), <span class='fr'>une tempête</span> = a storm, <span class='fr'>le verglas</span> = black ice, <span class='fr'>glisser</span> = to slip, <span class='fr'>une bottine</span> = a winter boot (Québec).",
        lines: [
          { who: "La journaliste", v: "f", fr: "Bonjour Thanh, vous êtes arrivé du Vietnam en 2017. Vous vous souvenez de votre premier hiver ?" },
          { who: "Thanh", v: "m", fr: "Oh oui ! Je n'oublierai jamais. Je suis arrivé en décembre, et à Hanoï, il faisait vingt-cinq degrés." },
          { who: "Thanh", v: "m", fr: "À Montréal, il faisait moins vingt. Je n'avais pas de vrai manteau, seulement une petite veste." },
          { who: "La journaliste", v: "f", fr: "Et qu'est-ce qui s'est passé ?" },
          { who: "Thanh", v: "m", fr: "Le deuxième jour, il y a eu une tempête de neige. Je marchais vers l'épicerie quand j'ai glissé sur le verglas." },
          { who: "Thanh", v: "m", fr: "Un monsieur m'a aidé à me relever, et il m'a expliqué où acheter des bottines et un bon manteau." },
          { who: "La journaliste", v: "f", fr: "Et aujourd'hui, vous aimez l'hiver ?" },
          { who: "Thanh", v: "m", fr: "C'est étrange, mais oui ! Avant, j'avais peur du froid, alors que maintenant je fais du ski de fond tous les week-ends." }
        ] },
      { t: "mc", kid: "lt1", exam: "tcf", topic: "listening", q: "Quand Thanh est arrivé à Montréal, …", o: ["il avait un bon manteau", "il n'était pas habillé pour le froid", "il faisait vingt-cinq degrés"], a: 1, exp: "<span class='fr'>Je n'avais pas de vrai manteau, seulement une petite veste.</span> Same meaning, other words." },
      { t: "mc", kid: "lt2", exam: "tcf", topic: "listening", q: "Qu'est-ce qui est arrivé le deuxième jour ?", o: ["Il a perdu son chemin.", "Il est tombé sur le verglas.", "Il a acheté des bottines."], a: 1, exp: "<span class='fr'>j'ai glissé sur le verglas</span> = he fell." },
      { t: "mc", kid: "lt3", exam: "tcf", topic: "listening", q: "Le monsieur…", o: ["lui a donné un manteau", "lui a donné des conseils", "l'a conduit à l'hôpital"], a: 1, exp: "<span class='fr'>il m'a expliqué où acheter des bottines</span> = advice." },
      { t: "mc", kid: "lt4", exam: "tcf", topic: "listening", q: "Aujourd'hui, l'attitude de Thanh face à l'hiver est…", o: ["la même qu'avant", "plutôt positive", "très négative"], a: 1, exp: "<span class='fr'>maintenant je fais du ski de fond tous les week-ends</span>" },
      { t: "mc", kid: "le1", exam: "tef", topic: "listening", q: "L'émission parle…", o: ["du premier hiver d'immigrants", "des sports d'hiver", "de la météo de la semaine"], a: 0, exp: "<span class='fr'>Vous vous souvenez de votre premier hiver ?</span>" },
      { t: "mc", kid: "le2", exam: "tef", topic: "listening", q: "Thanh est arrivé…", o: ["en été", "en décembre", "au printemps"], a: 1, exp: "<span class='fr'>Je suis arrivé en décembre.</span>" },
      { t: "mc", kid: "le3", exam: "tef", topic: "listening", q: "Pendant la tempête, Thanh…", o: ["allait à l'épicerie", "était au travail", "dormait"], a: 0, exp: "<span class='fr'>Je marchais vers l'épicerie quand j'ai glissé.</span>" },
      { t: "mc", kid: "le4", exam: "tef", topic: "listening", q: "Que ressent Thanh aujourd'hui ?", o: ["Il a toujours peur du froid.", "Il apprécie l'hiver.", "Il veut retourner au Vietnam."], a: 1, exp: "<span class='fr'>C'est étrange, mais oui !</span> He likes winter now." },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Je marchais vers l&#39;épicerie quand j&#39;ai glissé.'>Écouter</button>", a: ["Je marchais vers l'épicerie quand j'ai glissé."], hint: "imparfait + quand + passé composé", exp: "<span class='fr'>Je marchais vers l'épicerie quand j'ai glissé.</span>" },
      { t: "oral", kid: "o5", mode: "shadow", title: "Écho et shadowing sur l'interview", line: "d1" }
    ]
  },
  /* ===================== TCF TASK 3 ===================== */
  {
    id: "s6", exam_only: "tcf", part: 2, minutes: 15, tcf: true, title: "TCF, tâche 3 : « La vie était-elle plus simple avant ? »",
    exam: "TCF speaking Task 3 (4 min 30, no preparation): the examiner gives a topic, and you give and defend your opinion with arguments and examples. It is the task that separates B1 from B2.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Sujet</b></p><p><span class="fr">« Beaucoup de gens disent que la vie était plus simple avant, sans Internet ni téléphone portable. Qu'en pensez-vous ? »</span></p></div>
<div class="info"><b>Format TCF, tâche 3 : expression d'un point de vue.</b> 4 min 30, no preparation time. You speak, and the examiner may ask one or two questions to make you go further. You are judged on your opinion, your arguments, your examples, how you link your ideas, and your French.</div>
<h4>Le plan en quatre étapes</h4>
<div class="rule">1. <b>Reformuler et donner son avis</b> : <span class="fr">On dit souvent que la vie était plus simple avant. Personnellement, je pense que c'est en partie vrai.</span><br>
2. <b>Argument 1 + exemple</b> (souvent un souvenir) : <span class="fr">D'un côté, on avait plus de temps pour les autres. Par exemple, quand j'étais petit, on jouait dehors tous les soirs.</span><br>
3. <b>Argument 2 + exemple</b> (l'autre côté) : <span class="fr">De l'autre côté, aujourd'hui, c'est plus facile de rester en contact. Moi, j'appelle ma famille en vidéo chaque semaine, alors qu'avant on écrivait des lettres.</span><br>
4. <b>Conclure</b> : <span class="fr">Bref, la vie n'était pas plus simple, elle était différente.</span></div>`},
      { t: "teach", kid: "st3", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 3.</b><ol style=\"margin:4px 0\"><li>Start in the first 5 seconds: reformulate the topic, then say your opinion. Don't wait to find the perfect idea.</li><li>Two arguments, one on each side, each with an <b>example from your life</b>: examples are easy to tell (imparfait + passé composé) and make you speak longer.</li><li>Link with connectors: <span class=\"fr\">d'un côté, de l'autre, par exemple, alors que, c'est pourquoi, bref</span>.</li><li>If the examiner asks a question, answer it, then come back to your opinion.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li><span class=\"fr\">On dit souvent que … Personnellement, je pense que …</span></li><li><span class=\"fr\">D'un côté, … Par exemple, quand j'étais …</span></li><li><span class=\"fr\">De l'autre côté, … Moi, … alors qu'avant …</span></li><li><span class=\"fr\">Bref, …</span></li></ul></div>" },
      { t: "mc", topic: "expr", q: "Best first sentence for Task 3:", o: ["Euh… je ne sais pas.", "On dit souvent que la vie était plus simple avant. Personnellement, je pense que c'est en partie vrai.", "Oui."], a: 1, exp: "Reformulate + opinion in the first seconds." },
      { t: "type", topic: "contrast", q: "Donnez un exemple : <b>When I was little, we played outside every evening.</b>", a: ["Quand j'étais petit, on jouait dehors tous les soirs.", "Quand j'étais petite, on jouait dehors tous les soirs.", "Quand j'étais petit, nous jouions dehors tous les soirs.", "Quand j'étais petite, nous jouions dehors tous les soirs."], hint: "imparfait for habits", exp: "<span class='fr'>Quand j'étais petit(e), on jouait dehors tous les soirs.</span>" },
      { t: "order", topic: "expr", q: "Construisez la conclusion : <b>In short, life was not simpler, it was different.</b>", w: ["Bref,", "la", "vie", "n'était", "pas", "plus", "simple,", "elle", "était", "différente."], exp: "<span class='fr'>Bref, la vie n'était pas plus simple, elle était différente.</span>" },
      { t: "oral", kid: "o6", mode: "talk", questions: ["<span class=\"fr\">Et pour les enfants, c'était mieux avant ?</span>", "<span class=\"fr\">Vous pourriez vivre sans téléphone ?</span>", "<span class=\"fr\">Quel souvenir d'enfance vous rend nostalgique ?</span>", "<span class=\"fr\">Et dans votre pays d'origine, qu'est-ce qui a changé ?</span>"], title: "Tâche 3, 3 fois", prompt: "« La vie était-elle plus simple avant, sans Internet ni téléphone portable ? » Donnez votre opinion avec deux arguments et des exemples.", rounds: [150, 120, 100], check: "Opinion in the first sentence? Two arguments, each with an example? Imparfait for the habits of before? A conclusion? Fix one thing and go again.", model: "On dit souvent que la vie était plus simple avant. Personnellement, je pense que c'est en partie vrai. D'un côté, on avait plus de temps pour les autres. Par exemple, quand j'étais petit, on jouait dehors tous les soirs et les voisins se parlaient. De l'autre côté, aujourd'hui, c'est plus facile de rester en contact. Moi, j'appelle ma famille en vidéo chaque semaine, alors qu'avant on écrivait des lettres qui arrivaient après un mois. C'est pourquoi je trouve que la technologie a aussi des avantages. Bref, la vie n'était pas plus simple, elle était différente." },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== TEF SECTION B ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 15, tcf: true, title: "TEF, section B : convaincre un ami de venir aux retrouvailles",
    exam: "TEF speaking Section B (10 minutes): you present an advert to a friend (the examiner) and convince them. The examiner raises objections; you answer each one with an argument.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Retrouvailles des anciens élèves du collège Saint-Joseph, promotion 2010 ! Samedi 14 juin, dans la salle du collège : souper, photos d'époque, musique des années 2000. Inscription en ligne avant le 1er juin.</span></p></div>
<p class="small">les retrouvailles = a reunion, un ancien élève = a former student, la promotion = the class (year), d'époque = from that time.</p>
<div class="info"><b>Format TEF, section B : présenter et convaincre.</b> 10 minutes. You present the document, then you try to convince your friend (the examiner), who is not sure. The examiner raises <b>objections</b> (I'm busy, I don't know anyone anymore…). You are judged on your arguments, how you answer the objections, and how you keep the conversation going.</div>
<h4>Vos arguments, avec vos souvenirs</h4>
<div class="rule">Présenter : <span class="fr">Tu as vu ? Il y a des retrouvailles pour notre promotion, le 14 juin.</span><br>
Souvenirs : <span class="fr">Tu te souviens ? On passait toutes nos pauses ensemble. Et le voyage à Québec, c'était génial !</span><br>
Répondre à une objection : <span class="fr">Je comprends, mais …</span> <span class="fr">Justement, c'est l'occasion de …</span> <span class="fr">Ne t'inquiète pas, …</span><br>
Conclure : <span class="fr">Allez, viens avec moi ! Je m'inscris pour nous deux ?</span></div>`},
      { t: "teach", kid: "stb", html: "<div class=\"tcf\"><b>Stratégie TEF, section B.</b><ol style=\"margin:4px 0\"><li>Present the advert in 3 or 4 sentences: what, when, where, how to register.</li><li>Prepare <b>3 arguments</b>: memories (imparfait), the pleasure of meeting again, a practical point (it's free on Saturday, we go together).</li><li>For each objection: <b>accept</b> it (<span class=\"fr\">Je comprends</span>), then <b>turn</b> it (<span class=\"fr\">mais justement…</span>), then give an example.</li><li>Keep a friendly tone with tu, and finish with a concrete proposal.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li><span class=\"fr\">Tu as vu ? Il y a …</span></li><li><span class=\"fr\">Tu te souviens ? On … tous les …</span></li><li><span class=\"fr\">Je comprends, mais justement, c'est l'occasion de …</span></li><li><span class=\"fr\">Allez, viens ! Je m'occupe de …</span></li></ul></div>" },
      { t: "mc", topic: "expr", q: "Your friend says: « Je ne connais plus personne. » Best answer:", o: ["D'accord, tant pis.", "Je comprends, mais justement, c'est l'occasion de retrouver des gens. Tu te souviens de Karim ? Il sera là !", "Tu as tort."], a: 1, exp: "Accept, turn the objection, give an example." },
      { t: "type", topic: "imp", q: "Rappelez un souvenir : <b>Do you remember? We spent all our breaks together.</b>", a: ["Tu te souviens ? On passait toutes nos pauses ensemble.", "Tu te souviens ? Nous passions toutes nos pauses ensemble."], hint: "imparfait (habit)", exp: "<span class='fr'>Tu te souviens ? On passait toutes nos pauses ensemble.</span>" },
      { t: "type", topic: "expr", q: "Répondez à « Je suis trop occupé » : <b>I understand, but it's only one evening.</b>", a: ["Je comprends, mais c'est seulement une soirée."], alt: ["Je comprends, mais c'est juste une soirée.", "Je comprends, mais ce n'est qu'une soirée."], hint: "Je comprends, mais …", exp: "<span class='fr'>Je comprends, mais c'est seulement une soirée.</span>" },
      { t: "oral", kid: "o6e", mode: "talk", questions: ["<span class=\"fr\">Je suis trop occupé en ce moment.</span>", "<span class=\"fr\">Je ne connais plus personne.</span>", "<span class=\"fr\">C'est loin, et je n'ai pas de voiture.</span>", "<span class=\"fr\">Je n'aimais pas beaucoup l'école.</span>"], title: "Section B : convaincre, 3 fois", prompt: "Présentez l'annonce à votre ami(e) et convainquez-le / la de venir aux retrouvailles. Répondez à chaque objection.", rounds: [150, 120, 100], check: "The advert presented? Three arguments? Each objection accepted, then turned? A memory with the imparfait? A concrete final proposal?", model: "Tu as vu ? Il y a des retrouvailles pour notre promotion, le samedi 14 juin, dans la salle du collège. Il y aura un souper, des photos d'époque et de la musique des années 2000. Tu te souviens ? On passait toutes nos pauses ensemble, et le voyage à Québec, c'était génial ! Je comprends que tu es occupé, mais c'est seulement une soirée. Et si tu ne connais plus personne, justement, c'est l'occasion de retrouver des amis. Pour la voiture, ne t'inquiète pas : je passe te chercher. Allez, viens avec moi ! Je m'inscris pour nous deux ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== READING ===================== */
  {
    id: "s7", part: 2, minutes: 10, title: { tcf: "TCF, compréhension écrite : un témoignage", tef: "TEF, compréhension écrite : un témoignage" },
    exam: { tcf: "B1 reading in the TCF: articles and testimonies. Questions ask for the main idea and the writer's feelings, not only details.", tef: "TEF reading at B1: press articles and testimonies. Questions ask for the main idea, details and the writer's attitude." },
    blocks: [
      { t: "teach", html: `
<p>Un magazine publie le témoignage d'une lectrice.</p><div class="tip">Nouveaux mots : <span class="fr">un quartier populaire</span> = a working-class neighbourhood, <span class="fr">la cour</span> = the courtyard, <span class="fr">un immeuble</span> = an apartment building, <span class="fr">se sentir seul(e)</span> = to feel lonely.</div>
<div class="reading">
<p><b>« Mon immeuble, c'était ma famille »</b></p>
<p><span class="fr">Quand j'étais enfant, à Abidjan, nous habitions dans un grand immeuble d'un quartier populaire. Les portes restaient ouvertes toute la journée et les enfants passaient d'un appartement à l'autre.</span></p>
<p><span class="fr">Le soir, les voisins se retrouvaient dans la cour : les adultes discutaient, nous jouions au ballon. Personne ne se sentait seul.</span></p>
<p><span class="fr">En 2019, je me suis installée à Ottawa. La première année a été difficile : dans mon immeuble, les voisins se disaient à peine bonjour. Un jour, j'ai décidé d'organiser une fête dans le hall. J'avais peur que personne ne vienne, mais quarante personnes sont venues !</span></p>
<p><span class="fr">Depuis, nous faisons un repas partagé chaque mois. Ce n'est pas Abidjan, mais je me sens enfin chez moi. Aïssata, 34 ans</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "Dans l'immeuble d'Abidjan, …", o: ["les voisins vivaient très proches les uns des autres", "chacun restait chez soi", "il n'y avait pas d'enfants"], a: 0, exp: "<span class='fr'>Les portes restaient ouvertes … Personne ne se sentait seul.</span>" },
      { t: "mc", topic: "reading", q: "La première année à Ottawa, Aïssata…", o: ["s'est fait beaucoup d'amis", "se sentait isolée", "habitait chez sa famille"], a: 1, exp: "<span class='fr'>La première année a été difficile : les voisins se disaient à peine bonjour.</span>" },
      { t: "mc", topic: "reading", q: "Pourquoi le mot « Un jour » est important dans le texte ?", o: ["Il présente une habitude.", "Il annonce l'événement qui change la situation.", "Il donne la date de son arrivée."], a: 1, exp: "<span class='fr'>Un jour, j'ai décidé d'organiser une fête</span> : passé composé, the turning point." },
      { t: "mc", topic: "reading", q: "Le résultat de la fête :", o: ["Personne n'est venu.", "Beaucoup de voisins sont venus.", "La fête a été annulée."], a: 1, exp: "<span class='fr'>quarante personnes sont venues</span>" },
      { t: "mc", topic: "reading", q: "Le sentiment d'Aïssata à la fin :", o: ["Elle regrette Abidjan et veut repartir.", "Elle se sent intégrée dans son immeuble.", "Elle est indifférente."], a: 1, exp: "<span class='fr'>je me sens enfin chez moi</span>" },
      { t: "type", topic: "reading", q: "Imaginez que vous êtes Aïssata. Répondez à sa place : <span class='fr'>Qu'est-ce que vous faisiez le soir, à Abidjan ?</span>", a: ["Le soir, les voisins se retrouvaient dans la cour et nous jouions au ballon."], alt: ["Nous jouions au ballon dans la cour.", "On jouait au ballon dans la cour.", "Le soir, nous jouions au ballon dans la cour.", "Nous nous retrouvions dans la cour et nous jouions au ballon."], hint: "imparfait", exp: "<span class='fr'>Le soir, les voisins se retrouvaient dans la cour et nous jouions au ballon.</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s7d", part: 2, minutes: 9, title: { tcf: "TCF, compréhension écrite : un courrier des lecteurs", tef: "TEF, compréhension écrite : un texte à trous" },
    exam: { tcf: "The TCF reading test (39 questions, 60 minutes) goes from A1 to C2. At B1, you identify the opinion of the writer.", tef: "The TEF reading test (40 questions, 60 minutes) includes texts with gaps: you choose the right word or form for each gap." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez la lettre.</p><div class=\"tip\">Nouveaux mots : <span class=\"fr\">le courrier des lecteurs</span> = letters to the editor, <span class=\"fr\">regretter</span> = to miss, to regret, <span class=\"fr\">une bibliothèque de quartier</span> = a local library.</div><div class=\"reading\"><p><b>Courrier des lecteurs</b></p><p><span class=\"fr\">Votre article sur la fermeture des bibliothèques de quartier m'a beaucoup touché. Quand j'étais adolescent, j'allais à la bibliothèque tous les mercredis : c'est là que j'ai découvert les romans, et plus tard mon métier d'écrivain.</span></p><p><span class=\"fr\">On me dit qu'aujourd'hui, tout est en ligne. C'est vrai, mais un écran ne remplace pas une bibliothécaire qui vous conseille un livre. Je demande à la Ville de garder ces lieux ouverts. Marc-André L., Laval</span></p></div>", tef: "<p>Lisez le texte et choisissez la bonne forme pour chaque trou.</p><div class=\"reading\"><p><b>Une rencontre inattendue</b></p><p><span class=\"fr\">L'été dernier, je (1) ___ à la plage avec mes enfants. Il (2) ___ très chaud et la mer était calme. Tout à coup, une femme (3) ___ mon prénom. C'était Lucie, ma meilleure amie d'école ! Nous ne (4) ___ pas vues depuis quinze ans.</span></p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, opinion du lecteur.</b><ol style=\"margin:4px 0\"><li>Find <b>why</b> the person writes (first sentence) and <b>what they ask</b> (last sentence).</li><li>The memory in the middle (imparfait) is an <b>argument</b>, not the main idea.</li><li>Watch <span class=\"fr\">C'est vrai, mais …</span>: the opinion comes after <i>mais</i>.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, texte à trous.</b><ol style=\"margin:4px 0\"><li>Read the whole text once before choosing.</li><li>For each verb, ask: scene or habit (imparfait), or one event (passé composé)?</li><li>Check the auxiliary and the agreement: <span class=\"fr\">nous nous étions vues</span> (two women).</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "Pourquoi Marc-André écrit au journal ?", o: ["Pour réagir à un article sur la fermeture des bibliothèques.", "Pour présenter son nouveau roman.", "Pour se plaindre d'un bibliothécaire."], a: 0, exp: "<span class='fr'>Votre article sur la fermeture des bibliothèques de quartier m'a beaucoup touché.</span>" },
      { t: "mc", kid: "d2", exam: "tcf", topic: "reading", q: "Quel est le rôle de son souvenir d'adolescent ?", o: ["montrer l'importance des bibliothèques dans sa vie", "critiquer son école", "parler de ses mercredis libres"], a: 0, exp: "The memory is an argument: <span class='fr'>c'est là que j'ai découvert … mon métier d'écrivain</span>." },
      { t: "mc", kid: "d3", exam: "tcf", topic: "reading", q: "Que demande-t-il ?", o: ["que les bibliothèques restent ouvertes", "que tout soit en ligne", "un nouveau métier"], a: 0, exp: "<span class='fr'>Je demande à la Ville de garder ces lieux ouverts.</span>" },
      { t: "mc", kid: "e1", exam: "tef", topic: "contrast", q: "Trou (1) : <span class='fr'>L'été dernier, je ___ à la plage.</span>", o: ["étais", "ai été", "serai"], a: 0, exp: "The scene: <span class='fr'>j'étais</span>." },
      { t: "mc", kid: "e2", exam: "tef", topic: "contrast", q: "Trou (2) : <span class='fr'>Il ___ très chaud.</span>", o: ["a fait", "faisait", "fait"], a: 1, exp: "Weather = scene: <span class='fr'>il faisait</span>." },
      { t: "mc", kid: "e3", exam: "tef", topic: "contrast", q: "Trou (3) : <span class='fr'>Tout à coup, une femme ___ mon prénom.</span>", o: ["criait", "a crié", "crie"], a: 1, exp: "<span class='fr'>Tout à coup</span> = event: <span class='fr'>a crié</span>." },
      { t: "mc", kid: "e4", exam: "tef", topic: "contrast", q: "Trou (4) : <span class='fr'>Nous ne ___ pas vues depuis quinze ans.</span>", o: ["nous étions", "avons", "étions"], a: 0, exp: "Pronominal verb in the past before another past: <span class='fr'>nous ne nous étions pas vues</span> (plus-que-parfait, recognise it)." }
    ]
  },
  /* ===================== FINAL ===================== */
  {
    id: "s8", part: 2, minutes: 10, title: "Défi final",
    blocks: [
      { t: "teach", html: `<p>Tout ce qu'on a vu aujourd'hui, mélangé. Essayez sans indice.</p>` },
      { t: "mc", topic: "imp", q: "Trouvez l'erreur : <i>Quand j'ai été petite, j'habitais à Lima.</i>", o: ["Quand j'étais petite, j'habitais à Lima.", "Quand je suis petite, j'habitais à Lima."], a: 0, exp: "Description: <span class='fr'>j'étais</span>." },
      { t: "mc", topic: "contrast", q: "Trouvez l'erreur : <i>Je dormais quand le réveil sonnait.</i>", o: ["Je dormais quand le réveil a sonné.", "J'ai dormi quand le réveil sonnait."], a: 0, exp: "The interruption is an event: <span class='fr'>a sonné</span>." },
      { t: "mc", topic: "expr", q: "Trouvez l'erreur : <i>Je me souviens mon premier jour.</i>", o: ["Je me souviens de mon premier jour.", "Je souviens de mon premier jour."], a: 0, exp: "<span class='fr'>se souvenir de</span>" },
      { t: "gaps", topic: "contrast", q: "Imparfait ou passé composé ?", text: "C'___ (être) un dimanche. Nous ___ (se promener) dans le parc quand nous ___ (voir) un renard. Les enfants ___ (avoir) très peur !", a: [["était"], ["nous promenions"], ["avons vu"], ["ont eu"]], hint: "scene / in progress / event / reaction (event)", exp: "Gap 1 : <span class='fr'>était</span>. Gap 2 : <span class='fr'>nous promenions</span>. Gap 3 : <span class='fr'>avons vu</span>. Gap 4 : <span class='fr'>ont eu</span> (a sudden reaction to the event; avaient is also heard, but ont eu is better here). un renard = a fox." },
      { t: "type", topic: "contrast", q: "Traduisez : <b>Usually he took the bus, but that day he walked.</b>", a: ["D'habitude il prenait le bus, mais ce jour-là il a marché.", "D'habitude, il prenait le bus, mais ce jour-là, il a marché."], hint: "habit / that day", exp: "<span class='fr'>D'habitude, il prenait le bus, mais ce jour-là, il a marché.</span>" },
      { t: "type", topic: "expr", q: "Traduisez : <b>Before, people wrote letters, whereas today they send messages.</b>", a: ["Avant, on écrivait des lettres, alors qu'aujourd'hui on envoie des messages.", "Avant, les gens écrivaient des lettres, alors qu'aujourd'hui ils envoient des messages."], hint: "alors qu'aujourd'hui", exp: "<span class='fr'>Avant, on écrivait des lettres, alors qu'aujourd'hui on envoie des messages.</span>" },
      { t: "order", topic: "contrast", q: "Construisez : <b>It was snowing when we left the house.</b>", w: ["Il", "neigeait", "quand", "nous", "sommes", "sortis", "de", "la", "maison."], exp: "<span class='fr'>Il neigeait quand nous sommes sortis de la maison.</span>" }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 50, homework: true, title: "Travail supplémentaire",
    exam: "À faire aujourd'hui ou demain. Dites chaque réponse à voix haute, même les réponses écrites.",
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b><br><b>Mots actifs</b> : <span class=\"fr\">quand j'étais petit(e)</span>, <span class=\"fr\">à l'époque</span>, <span class=\"fr\">d'habitude</span>, <span class=\"fr\">autrefois</span>, <span class=\"fr\">de nos jours</span>, <span class=\"fr\">un jour</span>, <span class=\"fr\">soudain</span>, <span class=\"fr\">tout à coup</span>, <span class=\"fr\">ce jour-là</span>, <span class=\"fr\">à ce moment-là</span>, <span class=\"fr\">pendant que</span>, <span class=\"fr\">finalement</span>, <span class=\"fr\">depuis ce jour</span>, <span class=\"fr\">se souvenir de</span>, <span class=\"fr\">ce qui m'a marqué</span>, <span class=\"fr\">alors que</span>, <span class=\"fr\">à mon avis</span>, <span class=\"fr\">d'un côté … de l'autre</span>, <span class=\"fr\">par exemple</span>, <span class=\"fr\">c'est pourquoi</span>, <span class=\"fr\">bref</span>, <span class=\"fr\">je comprends, mais</span>, <span class=\"fr\">justement</span><br><b>Mots à reconnaître</b> : <span class=\"fr\">pêcher</span>, <span class=\"fr\">une grève</span>, <span class=\"fr\">s'éteindre</span>, <span class=\"fr\">frapper</span>, <span class=\"fr\">une tempête</span>, <span class=\"fr\">le verglas</span>, <span class=\"fr\">glisser</span>, <span class=\"fr\">des bottines</span>, <span class=\"fr\">le ski de fond</span>, <span class=\"fr\">les retrouvailles</span>, <span class=\"fr\">un ancien élève</span>, <span class=\"fr\">la promotion</span>, <span class=\"fr\">un quartier populaire</span>, <span class=\"fr\">la cour</span>, <span class=\"fr\">se sentir seul</span>, <span class=\"fr\">à peine</span>, <span class=\"fr\">un repas partagé</span>, <span class=\"fr\">le courrier des lecteurs</span>, <span class=\"fr\">un renard</span></div>" },
      { t: "teach", html: `
<p>Votre travail supplémentaire, environ 50 minutes :</p>
<ol><li><b>Exercices</b> (10 questions).</li><li><b>Écrit :</b> la vraie tâche d'examen de votre niveau.</li><li><b>Oral :</b> deux questions d'examen, enregistrées.</li><li><b>Réponses rapides à voix haute.</b></li></ol>
<h4>Partie 1 : exercices</h4>`},
      { t: "mc", topic: "imp", q: "<span class='fr'>ils (boire)</span> → imparfait", o: ["ils buvaient", "ils boivaient"], a: 0, exp: "nous buvons → <span class='fr'>ils buvaient</span>." },
      { t: "mc", topic: "imp", q: "<span class='fr'>nous (commencer)</span> → imparfait", o: ["nous commencions", "nous commençions"], a: 0, exp: "Before i, no ç: <span class='fr'>nous commencions</span>." },
      { t: "mc", topic: "contrast", q: "<span class='fr'>Pendant que je ___, le chat a mangé mon sandwich.</span>", o: ["téléphonais", "ai téléphoné"], a: 0, exp: "pendant que + action in progress: imparfait." },
      { t: "mc", topic: "contrast", q: "<span class='fr'>Ce matin-là, je ___ en retard.</span> (one event)", o: ["me réveillais", "me suis réveillé"], a: 1, exp: "<span class='fr'>ce matin-là</span> = one time: passé composé." },
      { t: "type", topic: "imp", q: "Imparfait : <span class='fr'>vous (dire)</span>", a: ["vous disiez"], hint: "nous disons → dis-", exp: "<span class='fr'>vous disiez</span>" },
      { t: "type", topic: "imp", q: "Imparfait : <span class='fr'>elle (voir)</span>", a: ["elle voyait"], hint: "nous voyons → voy-", exp: "<span class='fr'>elle voyait</span>" },
      { t: "type", topic: "contrast", q: "Traduisez : <b>We were watching TV when the light went out.</b>", a: ["Nous regardions la télé quand la lumière s'est éteinte.", "On regardait la télé quand la lumière s'est éteinte.", "Nous regardions la télévision quand la lumière s'est éteinte."], hint: "imparfait + quand + passé composé", exp: "<span class='fr'>Nous regardions la télé quand la lumière s'est éteinte.</span>" },
      { t: "type", topic: "expr", q: "Traduisez : <b>I will never forget that day.</b>", a: ["Je n'oublierai jamais ce jour.", "Je n'oublierai jamais ce jour-là."], hint: "n'oublierai jamais", exp: "<span class='fr'>Je n'oublierai jamais ce jour.</span>" },
      { t: "gaps", topic: "contrast", q: "Imparfait ou passé composé ?", text: "Quand Diego ___ (arriver) à Toronto, il ne ___ (parler) pas anglais. Il ___ (suivre) des cours pendant un an.", a: [["est arrivé"], ["parlait"], ["a suivi"]], hint: "event / situation / completed period", exp: "Gap 1 : <span class='fr'>est arrivé</span>. Gap 2 : <span class='fr'>parlait</span>. Gap 3 : <span class='fr'>a suivi</span> (pendant un an = a closed period, so passé composé)." },
      { t: "type", topic: "contrast", q: "Traduisez : <b>She lived in Paris for two years.</b> (finished)", a: ["Elle a habité à Paris pendant deux ans.", "Elle a vécu à Paris pendant deux ans.", "Elle a habité Paris pendant deux ans."], hint: "a closed period → passé composé", exp: "<span class='fr'>Elle a habité à Paris pendant deux ans.</span> A closed period with pendant: passé composé." },
      { t: "teach", html: `<h4>Partie 2 : écrit</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>TCF, tâche 2 (expression écrite).</b> Format réel : un article, un message ou un récit de <b>120 à 150 mots</b> pour un ou plusieurs lecteurs (blog, journal, forum). Stratégie :<ol style=\"margin:4px 0\"><li>A title and an opening sentence that says what you will tell.</li><li>Paragraph 1: the scene (imparfait). Paragraph 2: the events (passé composé + connectors). Paragraph 3: the end and what you learned.</li><li>One feeling and one comparison <span class=\"fr\">avant / maintenant</span>.</li><li>Check: each verb imparfait or passé composé, the agreements with être, then count the words.</li></ol></div>", tef: "<div class=\"tcf\"><b>TEF, section A (expression écrite).</b> Format réel : vous écrivez la suite d'un fait divers, <b>au moins 80 mots</b>, en 25 minutes. Stratégie :<ol style=\"margin:4px 0\"><li>Keep the people, the place and the tone of the beginning.</li><li>Scene in the imparfait, events in the passé composé, with connectors (<span class=\"fr\">soudain, à ce moment-là, finalement</span>).</li><li>Add a quote from a witness: <span class=\"fr\">« J'ai eu très peur », a raconté …</span></li><li>Finish with the outcome. Check the tenses, the agreements, then count the words.</li></ol></div>" } },
      { t: "teach", kid: "wg0", html: "<h4>Étape 1 : écrit guidé</h4><div class=\"info\"><b>L'écrit en trois étapes.</b> 1. Guidé : complétez un modèle avec la banque de mots. 2. Seul : écrivez votre texte pour la même tâche, sans aide (le modèle reste caché). 3. Vérification : appuyez sur <b>Vérifier mon texte</b>, corrigez ce qu'il montre, puis comparez avec le modèle.</div>" },
      { t: "gaps", kid: "wg", exam: "tcf", q: "Complétez le modèle avec la banque de mots : <b>avais · étais · finalement · j'ai · quand · tout à coup</b>", text: "C'était en 2016, j'___ dix-neuf ans. J'___ en voyage au Maroc avec mon cousin. Un soir, nous marchions dans la médina ___, ___, j'ai perdu mon cousin dans la foule. ___ demandé de l'aide à un marchand, et ___ nous nous sommes retrouvés devant la grande mosquée.", a: [["avais"], ["étais"], ["quand"], ["tout à coup"], ["J'ai"], ["finalement"]], hint: "avais · étais · finalement · j'ai · quand · tout à coup", exp: "Gap 1 : <span class=\"fr\">avais</span> (age, imparfait). Gap 2 : <span class=\"fr\">étais</span> (situation). Gap 3 : <span class=\"fr\">quand</span>. Gap 4 : <span class=\"fr\">tout à coup</span>. Gap 5 : <span class=\"fr\">J'ai</span> (event). Gap 6 : <span class=\"fr\">finalement</span>. la foule = the crowd." },
      { t: "gaps", kid: "wg", exam: "tef", q: "Complétez la suite du fait divers avec la banque de mots : <b>a appelé · dormaient · était · faisait · finalement · soudain</b>", text: "Il ___ deux heures du matin et il ___ très froid. Les habitants de l'immeuble ___ . ___, une alarme a sonné : il y avait de la fumée dans le couloir. Un voisin ___ les pompiers. ___, tout le monde est sorti sans problème.", a: [["était"], ["faisait"], ["dormaient"], ["Soudain"], ["a appelé"], ["Finalement"]], hint: "a appelé · dormaient · était · faisait · finalement · soudain", exp: "Gap 1 : <span class=\"fr\">était</span> (time = scene). Gap 2 : <span class=\"fr\">faisait</span> (weather). Gap 3 : <span class=\"fr\">dormaient</span> (in progress). Gap 4 : <span class=\"fr\">Soudain</span>. Gap 5 : <span class=\"fr\">a appelé</span> (event). Gap 6 : <span class=\"fr\">Finalement</span>. la fumée = smoke." },
      { t: "write", id: "w1", exam: "tcf", title: "Étape 2, seul : TCF tâche 2, un souvenir pour un blog",
        prompt: "<b>TCF, tâche 2 (format réel).</b> Un blog de voyageurs demande à ses lecteurs : « Racontez un souvenir de voyage ou de déménagement qui vous a marqué. » Écrivez votre récit : la situation, ce qui s'est passé, ce que vous avez ressenti et ce que vous en pensez aujourd'hui. <b>120 à 150 mots.</b>",
        checklist: ["A time marker (c'était en …, quand j'étais …, l'été dernier…)", "The scene with the imparfait (il faisait, j'étais, il y avait, j'avais…)", "Events with the passé composé and a connector (un jour, soudain, tout à coup, à ce moment-là…)", "A feeling (j'ai eu peur, j'étais content, ça m'a marqué…)", "A comparison or a conclusion (aujourd'hui, depuis, alors que, finalement…)"],
        checks: [
          function(t){ return /(c'était en|quand j'étais|l'été dernier|l'année dernière|il y a \w+ ans|en \d{4})/.test(t); },
          function(t){ return /(était|étais|faisait|avais|avait|y avait|habitions|habitais)/.test(t); },
          function(t){ return /(un jour|soudain|tout à coup|à ce moment-là|ce jour-là|un soir|un matin)/.test(t); },
          function(t){ return /(peur|content|contente|heureux|heureuse|triste|marqué|ému|émue|surpris|surprise|stress)/.test(t); },
          function(t){ return /(aujourd'hui|depuis|alors que|finalement|maintenant)/.test(t); }
        ],
        min: 120, max: 150,
        model: "Perdu dans la médina. C'était en 2016, j'avais dix-neuf ans. J'étais en voyage au Maroc avec mon cousin et c'était la première fois que je quittais mon pays. Il faisait très chaud et les rues de Fès étaient pleines de monde. Un soir, nous marchions dans la médina quand, tout à coup, j'ai perdu mon cousin dans la foule. Je n'avais pas de batterie sur mon téléphone et je ne parlais pas arabe. J'ai eu très peur ! Finalement, j'ai demandé de l'aide à un marchand. Il m'a offert un thé et il a appelé mon cousin avec son téléphone. Une heure plus tard, nous nous sommes retrouvés devant la grande mosquée. Depuis ce jour, je voyage toujours avec une batterie de secours, et je sais que les inconnus peuvent être très gentils. C'est un souvenir que je garde précieusement." },
      { t: "write", id: "w1e", exam: "tef", title: "Étape 2, seul : TEF section A, continuez le fait divers",
        prompt: "<b>TEF, section A (format réel).</b> Voici le début d'un article : <span class='fr'>« Mardi soir, à Trois-Rivières, une tempête de neige a bloqué un autobus scolaire sur la route 155. »</span> Écrivez la suite de l'article : la situation, ce qui s'est passé, qui a aidé, comment l'histoire a fini. Ajoutez le témoignage d'une personne. <b>Au moins 80 mots.</b>",
        checklist: ["The scene with the imparfait (il faisait, il était, les enfants avaient…)", "Events with the passé composé", "A connector (soudain, à ce moment-là, heureusement, finalement…)", "A quote from a witness (« … », a raconté / a expliqué …)", "An ending (finalement, enfin, tout le monde est rentré…)"],
        checks: [
          function(t){ return /(faisait|était|étaient|avaient|avait|attendaient|y avait)/.test(t); },
          function(t){ return /(a|ont|sont|est) (appelé|arrivé|arrivés|arrivées|aidé|bloqué|décidé|pris|ramené|conduit|apporté|donné|expliqué|raconté|rentré|rentrés|sorti|sortis|venu|venus)/.test(t); },
          function(t){ return /(soudain|tout à coup|à ce moment-là|heureusement|finalement|ensuite)/.test(t); },
          function(t){ return /(«|"|a raconté|a expliqué|a déclaré|a dit)/.test(t); },
          function(t){ return /(finalement|enfin|sont rentrés|est rentré|sains et saufs|à la fin)/.test(t); }
        ],
        min: 80, max: 160,
        model: "Il était dix-sept heures et il faisait déjà nuit. À l'intérieur du bus, vingt-trois enfants attendaient, un peu inquiets, et le chauffeur ne pouvait plus avancer. À ce moment-là, un agriculteur qui habitait près de la route a vu les lumières du bus. Il a pris son tracteur et il a dégagé la neige devant le véhicule. Ensuite, sa femme a apporté du chocolat chaud pour tout le monde. « Les enfants avaient froid, mais ils chantaient pour se donner du courage », a raconté le chauffeur. Finalement, le bus est arrivé à l'école à vingt heures et tous les enfants sont rentrés chez eux sains et saufs." },
      { t: "teach", html: `<h4>Partie 3 : oral</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Partie 4 : réponses rapides à voix haute</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : tout ensemble", items: [
        { cue: "When I was a child, we lived near the sea.", fr: "Quand j'étais enfant, nous habitions près de la mer." },
        { cue: "I was reading when someone knocked.", fr: "Je lisais quand quelqu'un a frappé." },
        { cue: "That day, I took a taxi.", fr: "Ce jour-là, j'ai pris un taxi." },
        { cue: "I remember my first winter.", fr: "Je me souviens de mon premier hiver." },
        { cue: "In my opinion, it was different, not simpler.", fr: "À mon avis, c'était différent, pas plus simple." },
        { cue: "I understand, but it's the opportunity to meet people.", fr: "Je comprends, mais c'est l'occasion de rencontrer des gens." } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 40,
      how: "Appuyez sur <b>Écouter</b>, puis sur <b>Enregistrer</b>, et répondez sincèrement, en phrases complètes.",
      questions: [
        { q: "Où est-ce que vous habitiez quand vous étiez enfant ?", en: "Where did you live as a child?", model: "Quand j'étais enfant, j'habitais à Manille, dans un petit appartement près du marché." },
        { q: "Qu'est-ce que vous faisiez le week-end ?", en: "What did you do at weekends (habit)?", model: "Le week-end, nous allions chez mes grands-parents et je jouais avec mes cousins." },
        { q: "Racontez un jour où vous avez eu très peur.", en: "Tell a day when you were very scared.", model: "Un soir, je rentrais seule quand la lumière de la rue s'est éteinte. J'ai couru jusqu'à la maison !" },
        { q: "Qu'est-ce qui a changé dans votre vie depuis cinq ans ?", en: "What has changed in your life in five years?", model: "Avant, je travaillais dans une banque, alors qu'aujourd'hui j'étudie pour devenir infirmière." }
      ],
      check: "Imparfait for the scene and the habits, passé composé for the events? Record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : la tâche 3",
      seconds: 90,
      questions: [
        { q: "La vie était-elle plus simple avant, sans Internet ? Qu'en pensez-vous ?", en: "Give your opinion with two arguments and examples.", model: "On dit souvent que la vie était plus simple avant. Personnellement, je pense que c'est en partie vrai. D'un côté, quand j'étais petit, on jouait dehors tous les soirs. De l'autre côté, aujourd'hui, j'appelle ma famille en vidéo chaque semaine, alors qu'avant on écrivait des lettres. Bref, la vie était différente, pas plus simple." },
        { q: "Selon vous, est-ce que les enfants d'aujourd'hui jouent assez dehors ?", en: "Do today's children play outside enough?", model: "À mon avis, non. Quand j'étais enfant, je passais tous mes après-midi au parc, alors que mes neveux restent souvent devant un écran. C'est pourquoi je pense que les parents doivent limiter le temps d'écran." }
      ],
      check: "Opinion first? Two arguments with examples? Connectors (d'un côté, par exemple, alors que, bref)?"
    },
      tef: {
      title: "Simulation d'examen : répondez aux objections",
      seconds: 40,
      questions: [
        { q: "Je suis trop occupé en ce moment.", en: "Your friend refuses to come to the reunion. Accept, then turn the objection.", model: "Je comprends, mais c'est seulement une soirée, un samedi. Tu mérites une pause !" },
        { q: "Je ne connais plus personne.", en: "Answer with a memory.", model: "Justement, c'est l'occasion de retrouver des gens. Tu te souviens de Karim ? On passait toutes nos pauses avec lui. Il sera là !" },
        { q: "Je n'aimais pas beaucoup l'école.", en: "Turn the objection.", model: "Moi non plus, je n'aimais pas les examens ! Mais on ne va pas à l'école, on va à une fête avec des amis." }
      ],
      check: "Je comprends, mais … ? A memory with the imparfait? A friendly tone with tu?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 1 minute 30 chacune",
      seconds: 90,
      questions: [
        { q: "Racontez votre premier jour dans une nouvelle ville ou un nouveau pays.", en: "Tell your first day in a new city or country: the scene, the events, your feelings.", model: "C'était en septembre 2020. Il faisait gris et je ne connaissais personne. Le matin, je cherchais l'arrêt de bus quand une dame m'a aidé. Elle m'a montré le chemin et elle m'a donné son numéro. Aujourd'hui, c'est une amie." },
        { q: "À votre avis, est-ce que c'était mieux avant ?", en: "Give your opinion with two arguments and examples.", model: "Personnellement, je pense que certaines choses étaient mieux avant, par exemple les repas en famille. Mais d'un autre côté, aujourd'hui, on peut apprendre une langue gratuitement en ligne, alors qu'avant c'était cher. Bref, chaque époque a ses avantages." }
      ],
      check: "Parlez pendant tout le temps. Réécoutez : /ɛ/ pour l'imparfait, /e/ pour le participe ?"
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  sounds: { label: "Imparfait ou passé composé à l'oral", rule: "Imparfait: no auxiliary, open /ɛ/ (je parlais). Passé composé: auxiliary + closed /e/ (j'ai parlé).", items: [
    { t: "mc", q: "Écoutez : <button class='play' data-say='Elle chantait.'>Écouter</button>", o: ["imparfait", "passé composé"], a: 0, exp: "<span class='fr'>Elle chantait.</span>" },
    { t: "mc", q: "Écoutez : <button class='play' data-say='Elle a chanté.'>Écouter</button>", o: ["imparfait", "passé composé"], a: 1, exp: "<span class='fr'>Elle a chanté.</span>" },
    { t: "mc", q: "Écoutez : <button class='play' data-say='Vous dansiez.'>Écouter</button>", o: ["imparfait", "passé composé"], a: 0, exp: "<span class='fr'>Vous dansiez.</span>" },
    { t: "mc", q: "Écoutez : <button class='play' data-say='J&#39;ai fini.'>Écouter</button>", o: ["imparfait", "passé composé"], a: 1, exp: "<span class='fr'>J'ai fini.</span>" } ] },
  imp: { label: "Former l'imparfait", rule: "nous-stem of the present + -ais, -ais, -ait, -ions, -iez, -aient. être → j'étais.", items: [
    { t: "mc", q: "<span class='fr'>nous (faire)</span>", o: ["nous faisions", "nous faisons"], a: 0, exp: "<span class='fr'>nous faisions</span>" },
    { t: "mc", q: "<span class='fr'>ils (être)</span>", o: ["ils étaient", "ils êtaient"], a: 0, exp: "<span class='fr'>ils étaient</span>" },
    { t: "type", q: "Imparfait : <span class='fr'>je (avoir)</span>", a: ["j'avais"], hint: "av-", exp: "<span class='fr'>j'avais</span>" },
    { t: "type", q: "Imparfait : <span class='fr'>tu (finir)</span>", a: ["tu finissais"], hint: "finiss-", exp: "<span class='fr'>tu finissais</span>" } ] },
  contrast: { label: "Le décor et l'événement", rule: "Imparfait = scene, habit, action in progress. Passé composé = event, one time, closed period. Je dormais quand le téléphone a sonné.", items: [
    { t: "mc", q: "<span class='fr'>Il ___ beau, alors on est sortis.</span>", o: ["faisait", "a fait"], a: 0, exp: "<span class='fr'>il faisait</span>" },
    { t: "mc", q: "<span class='fr'>Soudain, il ___ à pleuvoir.</span>", o: ["commençait", "a commencé"], a: 1, exp: "<span class='fr'>a commencé</span>" },
    { t: "type", q: "Traduisez : <b>I was working when she called.</b>", a: ["Je travaillais quand elle a appelé."], hint: "imparfait + quand + PC", exp: "<span class='fr'>Je travaillais quand elle a appelé.</span>" },
    { t: "type", q: "Traduisez : <b>Every summer, we went to the lake.</b>", a: ["Chaque été, nous allions au lac.", "Tous les étés, nous allions au lac.", "Chaque été, on allait au lac.", "Tous les étés, on allait au lac."], hint: "habit", exp: "<span class='fr'>Tous les étés, nous allions au lac.</span>" } ] },
  expr: { label: "Raconter, comparer, donner son avis", rule: "Je me souviens de …, à l'époque, ce qui m'a marqué, c'est … ; avant …, alors qu'aujourd'hui … ; à mon avis, d'un côté … de l'autre, par exemple, bref.", items: [
    { t: "mc", q: "whereas", o: ["alors que", "parce que"], a: 0, exp: "<span class='fr'>alors que</span>" },
    { t: "mc", q: "I remember the snow:", o: ["Je me souviens de la neige.", "Je souviens la neige."], a: 0, exp: "<span class='fr'>Je me souviens de la neige.</span>" },
    { t: "type", q: "Traduisez : <b>In my opinion</b>", a: ["à mon avis"], hint: "avis", exp: "<span class='fr'>à mon avis</span>" },
    { t: "type", q: "Traduisez : <b>At the time, I was a student.</b>", a: ["À l'époque, j'étais étudiant.", "À l'époque, j'étais étudiante."], hint: "à l'époque", exp: "<span class='fr'>À l'époque, j'étais étudiant(e).</span>" } ] }
};

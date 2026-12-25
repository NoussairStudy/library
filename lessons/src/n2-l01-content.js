/* LinguaSolo – Level 2 (A2–B1), Lesson 1: telling what you did: the passé composé with avoir.
   Also the free trial lesson for students who start at A2: it assumes the A1 basics (present tense, articles, negation, questions)
   and refers to no earlier lesson. Grammaire progressive (débutant, passé composé chapters) used as a topic guide only. */
const LESSON = {
  id: "tcf-s2-l01",
  level: 2,
  course: "French & Exam TCF Canada / TEF Canada · Niveau 2 (A2–B1)",
  number: 1,
  total: 40,
  title: "Raconter son week-end : le passé composé avec avoir",
  subtitle: "Say what you did: j'ai mangé, j'ai fait, j'ai pris, with time words (hier, samedi dernier, d'abord, ensuite) and the negative (je n'ai pas vu)",
  short: { s7d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Diagnostic", s1: "Les sons", s2: "J'ai parlé", s3: "J'ai fait, j'ai pris", s4: "Hier, d'abord…", s5: "Écoute", s6: "TCF tâche 2", s6e: "TEF section A", s7: "Lecture", s8: "Défi final", hw: "Travail supplémentaire" },
  canSay: [
    "Say what you did: <span class='fr'>Samedi, j'ai travaillé et j'ai regardé un film.</span>",
    "Use the most frequent irregular verbs: <span class='fr'>j'ai fait, j'ai pris, j'ai vu, j'ai bu, j'ai lu, j'ai écrit</span>",
    "Say what you did not do: <span class='fr'>Je n'ai pas dormi.</span>",
    "Put events in order: <span class='fr'>d'abord, ensuite, puis, enfin</span>",
    "Ask about someone's weekend: <span class='fr'>Qu'est-ce que tu as fait samedi ?</span>",
    "Write a message that tells your weekend (TCF Task 1) or continue a short news story (TEF Section A)."
  ],
  introHtml: { tcf: "<div class='info'>Welcome to Level 2. This lesson is for students who already know the A1 basics: the present tense, articles, the negative and simple questions. Today you learn the most useful past tense in French, the <b>passé composé</b> with <b>avoir</b>: <span class='fr'>j'ai mangé, j'ai fait, j'ai vu</span>.<br><br>The order is always the same: one rule, then drills, then speaking out loud. Then you train real TCF tasks at this level: a listening dialogue, a reading document, <b>speaking Task 2</b> (you ask the examiner questions in a role play) and <b>writing Task 1</b> (a message of 60 to 120 words). The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>",
    tef: "<div class='info'>Welcome to Level 2. This lesson is for students who already know the A1 basics: the present tense, articles, the negative and simple questions. Today you learn the most useful past tense in French, the <b>passé composé</b> with <b>avoir</b>: <span class='fr'>j'ai mangé, j'ai fait, j'ai vu</span>.<br><br>The order is always the same: one rule, then drills, then speaking out loud. Then you train real TEF tasks at this level: a phone message, a reading document, <b>speaking Section A</b> (you phone about an advert and get information) and <b>writing Section A</b> (you continue a short news story, at least 80 words). The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>" },
  aboutHtml: { tcf: "<h3>Why this matters for the TCF</h3><p>From A2, the TCF expects you to talk about the past. In speaking Task 2 you ask questions like <span class='fr'>Qu'est-ce que vous avez fait ?</span>, and writing Task 1 often asks you to tell a friend about an event. Listening and reading questions at A2 check if an action is finished (<span class='fr'>j'ai mangé</span>) or not (<span class='fr'>je mange</span>).</p>",
    tef: "<h3>Why this matters for the TEF</h3><p>TEF writing Section A asks you to continue a short news story (un fait divers) in at least 80 words. That is impossible without the passé composé. In listening, phone messages often say what someone did: <span class='fr'>J'ai reçu votre message</span>, <span class='fr'>j'ai trouvé votre sac</span>.</p>" },
  breakHtml: "<div class='info'>Half-time check. Four questions about your last weekend. Record, listen to yourself, compare with the model, then <b>record a second time</b>.</div>",
  nextLesson: "Leçon 2 du niveau 2 (le passé composé avec être)",
  videos: {},
  stages: [
  /* ===================== DIAGNOSTIC ===================== */
  {
    id: "s0", part: 1, minutes: 7, title: "Échauffement : le présent, rapide",
    exam: "The passé composé is built with the present of <b>avoir</b>. If <span class='fr'>j'ai, tu as, il a</span> are automatic, today is easy.",
    blocks: [
      { t: "teach", html: `<div class="info">A quick check of the A1 basics you need today. Answer fast and say every answer out loud.</div>
<div class="rule">avoir in the present: <span class="fr">j'ai, tu as, il / elle / on a, nous avons, vous avez, ils / elles ont</span>.<br>
Regular -er verbs: <span class="fr">je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent</span>.<br>
The negative: <span class="fr">je ne parle pas</span>, <span class="fr">je n'ai pas</span>.</div>`},
      { t: "mc", q: "<span class='fr'>Nous ___ deux enfants.</span>", o: ["avons", "avez", "ont"], a: 0, exp: "<span class='fr'>nous avons</span>" },
      { t: "mc", q: "<span class='fr'>Ils ___ une voiture.</span>", o: ["sont", "ont", "a"], a: 1, exp: "<span class='fr'>ils ont</span> /il.zɔ̃/, not ils sont /il.sɔ̃/." },
      { t: "mc", q: "<span class='fr'>Vous ___ français ?</span> (parler)", o: ["parlez", "parlons", "parle"], a: 0, exp: "<span class='fr'>vous parlez</span>" },
      { t: "type", q: "Mettez à la forme négative : <span class='fr'>Elle a un vélo.</span>", a: ["Elle n'a pas de vélo."], hint: "un → de after a negative", exp: "<span class='fr'>Elle n'a pas de vélo.</span>" },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [
        { cue: "We have a cat.", fr: "Nous avons un chat." },
        { cue: "They (men) have time.", fr: "Ils ont le temps." },
        { cue: "Do you (vous) work on Saturday?", fr: "Vous travaillez le samedi ?" },
        { cue: "I don't have a car.", fr: "Je n'ai pas de voiture." } ] }
    ]
  },
  /* ===================== SOUNDS ===================== */
  {
    id: "s1", part: 1, minutes: 8, title: "Les sons : je mange ou j'ai mangé ?",
    exam: "In A2 listening questions, the whole answer can depend on one sound: <span class='fr'>je mange</span> (now) or <span class='fr'>j'ai mangé</span> (finished).",
    blocks: [
      { t: "teach", topic: "sounds", html: `
<h4>Present or past: listen for two sounds</h4>
<div class="rule"><table><tr><th>Present</th><th>Passé composé</th></tr>
<tr><td><span class="fr">je mange</span> <span class="ipa">/ʒə.mɑ̃ʒ/</span></td><td><span class="fr">j'ai mangé</span> <span class="ipa">/ʒe.mɑ̃.ʒe/</span></td></tr>
<tr><td><span class="fr">il regarde</span> <span class="ipa">/il.ʁə.ɡaʁd/</span></td><td><span class="fr">il a regardé</span> <span class="ipa">/i.la.ʁə.ɡaʁ.de/</span></td></tr></table>
1. <b>avoir</b> before the verb: <span class="fr">j'ai, il a, on a</span>.<br>
2. The ending <b>-é</b> <span class="ipa">/e/</span> at the end of the verb.</div>
<div class="tip"><span class="fr">il a</span> sounds like one word: <span class="ipa">/i.la/</span>. Listen for that <span class="ipa">/la/</span> before the verb.</div>`},
      { t: "mc", q: "Listen: <button class='play' data-say='Elle a travaillé.'>Écouter</button>", o: ["now (present)", "finished (past)"], a: 1, exp: "<span class='fr'>Elle a travaillé.</span> a + -é = past." },
      { t: "mc", q: "Listen: <button class='play' data-say='Je regarde un film.'>Écouter</button>", o: ["now (present)", "finished (past)"], a: 0, exp: "<span class='fr'>Je regarde un film.</span> No avoir, no -é: present." },
      { t: "mc", q: "Listen: <button class='play' data-say='Nous avons mangé au restaurant.'>Écouter</button>", o: ["now (present)", "finished (past)"], a: 1, exp: "<span class='fr'>Nous avons mangé</span>: past." },
      { t: "mc", q: "Listen: <button class='play' data-say='Ils écoutent la radio.'>Écouter</button>", o: ["now (present)", "finished (past)"], a: 0, exp: "<span class='fr'>Ils écoutent la radio.</span> Present." },
      { t: "oral", kid: "o1", mode: "repeat", title: "Répétez", items: [
        { fr: "Je mange. J'ai mangé.", en: "I eat. I ate." },
        { fr: "Il regarde. Il a regardé.", en: "He watches. He watched." },
        { fr: "Nous parlons. Nous avons parlé.", en: "We speak. We spoke." },
        { fr: "Qu'est-ce que tu as fait ?", en: "What did you do?" } ] }
    ]
  },
  /* ===================== PASSE COMPOSE -ER ===================== */
  {
    id: "s2", part: 1, minutes: 15, title: "Le passé composé : avoir + participe passé",
    exam: "The passé composé is the past tense for finished actions. The TCF and the TEF use it in almost every listening and reading document from A2.",
    blocks: [
      { t: "teach", topic: "pc", html: `
<h4>How to build it</h4>
<div class="rule"><b>avoir</b> in the present + the <b>past participle</b> (participe passé).<br>
For -er verbs, the participle ends in <b>-é</b>: parler → <span class="fr">parlé</span>, manger → <span class="fr">mangé</span>, travailler → <span class="fr">travaillé</span>.<br>
<table><tr><th>Pronoun</th><th>avoir</th><th>participle</th></tr>
<tr><td>je / j'</td><td><span class="fr">j'ai</span></td><td><span class="fr">parlé</span></td></tr>
<tr><td>tu</td><td><span class="fr">tu as</span></td><td><span class="fr">parlé</span></td></tr>
<tr><td>il / elle / on</td><td><span class="fr">il a</span></td><td><span class="fr">parlé</span></td></tr>
<tr><td>nous</td><td><span class="fr">nous avons</span></td><td><span class="fr">parlé</span></td></tr>
<tr><td>vous</td><td><span class="fr">vous avez</span></td><td><span class="fr">parlé</span></td></tr>
<tr><td>ils / elles</td><td><span class="fr">ils ont</span></td><td><span class="fr">parlé</span></td></tr></table>
Only <b>avoir</b> changes. The participle stays the same: <span class="fr">j'ai mangé, nous avons mangé</span>.</div>
<div class="rule">One French form, several English ones: <span class="fr">j'ai mangé</span> = I ate / I have eaten / I did eat.</div>
<div class="mistake">✗ <i>Je mangé.</i> (avoir is missing) → ✓ <span class="fr">J'ai mangé.</span> ✗ <i>Nous avons mangeons.</i> → ✓ <span class="fr">Nous avons mangé.</span></div>
<div class="tip">Some verbs use <b>être</b> instead of avoir (<span class="fr">aller, venir, partir…</span>). They come in the next lesson. Today: only verbs with avoir.</div>`},
      { t: "mc", topic: "pc", q: "<span class='fr'>Hier, nous ___ travaillé.</span>", o: ["avons", "avez", "sommes"], a: 0, exp: "<span class='fr'>nous avons travaillé</span>" },
      { t: "mc", topic: "pc", q: "<span class='fr'>Tu ___ regardé le match ?</span>", o: ["a", "as", "es"], a: 1, exp: "<span class='fr'>tu as regardé</span>" },
      { t: "mc", topic: "pc", q: "The participle of <span class='fr'>écouter</span>:", o: ["écouté", "écoutait", "écouter"], a: 0, exp: "-er → -é: <span class='fr'>écouté</span>." },
      { t: "mc", topic: "pc", q: "<span class='fr'>Elles ont ___ au téléphone.</span>", o: ["parlent", "parlé", "parler"], a: 1, exp: "After avoir: the participle <span class='fr'>parlé</span>." },
      { t: "type", topic: "pc", q: "Passé composé : <span class='fr'>je (manger)</span>", a: ["j'ai mangé"], hint: "j'ai + -é", exp: "<span class='fr'>j'ai mangé</span>" },
      { t: "type", topic: "pc", q: "Passé composé : <span class='fr'>vous (acheter)</span>", a: ["vous avez acheté"], hint: "vous avez + -é", exp: "<span class='fr'>vous avez acheté</span> (no accent change in the participle)" },
      { t: "type", topic: "pc", q: "Passé composé : <span class='fr'>ils (visiter)</span>", a: ["ils ont visité"], hint: "ils ont + -é", exp: "<span class='fr'>ils ont visité</span>" },
      { t: "gaps", topic: "pc", q: "Mettez les verbes au passé composé :", text: "Samedi, j'___ ___ (travailler) le matin. Le soir, mon mari et moi, nous ___ ___ (dîner) au restaurant.", a: [["ai"], ["travaillé"], ["avons"], ["dîné"]], hint: "avoir + -é", exp: "Gaps 1 and 2: <span class='fr'>j'ai travaillé</span>. Gaps 3 and 4: <span class='fr'>nous avons dîné</span>." },
      { t: "type", topic: "pc", q: "Traduisez : <b>She called her mother.</b>", a: ["Elle a appelé sa mère."], hint: "appeler → appelé", exp: "<span class='fr'>Elle a appelé sa mère.</span>" },
      { t: "order", topic: "pc", q: "Construisez : <b>We watched a film on Saturday.</b>", w: ["Samedi,", "nous", "avons", "regardé", "un", "film."], exp: "<span class='fr'>Samedi, nous avons regardé un film.</span>" },
      { t: "oral", kid: "o2", mode: "cue", title: "Dites-le au passé composé", items: [
        { cue: "I worked.", fr: "J'ai travaillé." },
        { cue: "You (tu) ate.", fr: "Tu as mangé." },
        { cue: "She watched a film.", fr: "Elle a regardé un film." },
        { cue: "We listened to music.", fr: "Nous avons écouté de la musique." },
        { cue: "They called their friends.", fr: "Ils ont appelé leurs amis." } ] }
    ]
  },
  /* ===================== IRREGULAR PARTICIPLES ===================== */
  {
    id: "s3", part: 1, minutes: 15, title: "J'ai fait, j'ai pris, j'ai vu : les participes irréguliers",
    exam: "<span class='fr'>J'ai fait</span> and <span class='fr'>j'ai pris</span> are among the most frequent forms in TCF and TEF documents. Learn them as words.",
    blocks: [
      { t: "teach", topic: "irr", html: `
<h4>Other verbs: learn the participle</h4>
<div class="rule"><table><tr><th>Verb</th><th>Participle</th><th>Example</th></tr>
<tr><td>finir, choisir (-ir)</td><td><span class="fr">fini, choisi</span></td><td><span class="fr">J'ai fini mon travail.</span></td></tr>
<tr><td>faire</td><td><span class="fr">fait</span></td><td><span class="fr">J'ai fait du sport.</span></td></tr>
<tr><td>prendre</td><td><span class="fr">pris</span></td><td><span class="fr">Il a pris le bus.</span></td></tr>
<tr><td>mettre</td><td><span class="fr">mis</span></td><td><span class="fr">J'ai mis un manteau.</span></td></tr>
<tr><td>dire, écrire</td><td><span class="fr">dit, écrit</span></td><td><span class="fr">Elle a écrit un message.</span></td></tr>
<tr><td>voir, lire, boire</td><td><span class="fr">vu, lu, bu</span></td><td><span class="fr">Nous avons vu un film.</span></td></tr>
<tr><td>avoir, être</td><td><span class="fr">eu, été</span></td><td><span class="fr">J'ai eu un problème.</span> <span class="fr">J'ai été malade.</span></td></tr>
<tr><td>dormir</td><td><span class="fr">dormi</span></td><td><span class="fr">Tu as bien dormi ?</span></td></tr></table></div>
<div class="tip">Group them by sound: <b>-i</b> (fini, choisi, dormi, pris, mis, dit), <b>-u</b> (vu, lu, bu, eu), <b>-t</b> (fait, écrit).</div>
<div class="mistake">✗ <i>J'ai prendu le bus.</i> → ✓ <span class="fr">J'ai pris le bus.</span> ✗ <i>J'ai faire du sport.</i> → ✓ <span class="fr">J'ai fait du sport.</span></div>`},
      { t: "mc", topic: "irr", q: "The participle of <span class='fr'>prendre</span>:", o: ["prendu", "pris", "prené"], a: 1, exp: "<span class='fr'>pris</span>" },
      { t: "mc", topic: "irr", q: "The participle of <span class='fr'>voir</span>:", o: ["voi", "vu", "voyé"], a: 1, exp: "<span class='fr'>vu</span>" },
      { t: "mc", topic: "irr", q: "<span class='fr'>Qu'est-ce que tu as ___ hier ?</span>", o: ["fais", "fait", "faire"], a: 1, exp: "<span class='fr'>Qu'est-ce que tu as fait hier ?</span>" },
      { t: "mc", topic: "irr", q: "<span class='fr'>Nous avons ___ un café.</span> (boire)", o: ["bu", "boivé", "bois"], a: 0, exp: "<span class='fr'>nous avons bu</span>" },
      { t: "mc", topic: "irr", q: "<span class='fr'>J'ai ___ un problème avec ma voiture.</span> (avoir)", o: ["eu", "été", "avu"], a: 0, exp: "avoir → <span class='fr'>eu</span> /y/." },
      { t: "type", topic: "irr", q: "Passé composé : <span class='fr'>elle (lire)</span> un livre", a: ["elle a lu un livre"], hint: "lu", exp: "<span class='fr'>elle a lu un livre</span>" },
      { t: "type", topic: "irr", q: "Passé composé : <span class='fr'>ils (finir)</span> le travail", a: ["ils ont fini le travail"], hint: "-ir → -i", exp: "<span class='fr'>ils ont fini le travail</span>" },
      { t: "type", topic: "irr", q: "Passé composé : <span class='fr'>j' (écrire)</span> à ma sœur", a: ["j'ai écrit à ma sœur"], alt: ["j'ai écrit à ma soeur"], hint: "écrit", exp: "<span class='fr'>j'ai écrit à ma sœur</span>" },
      { t: "gaps", topic: "irr", q: "Mettez les verbes au passé composé :", text: "Dimanche, Ravi a ___ (prendre) le métro, il a ___ (voir) une exposition et il a ___ (boire) un thé avec un ami.", a: [["pris"], ["vu"], ["bu"]], hint: "prendre / voir / boire", exp: "Gap 1: <span class='fr'>pris</span>. Gap 2: <span class='fr'>vu</span>. Gap 3: <span class='fr'>bu</span>. une exposition = an exhibition." },
      { t: "type", topic: "irr", q: "Traduisez : <b>I did my homework and I slept.</b>", a: ["J'ai fait mes devoirs et j'ai dormi."], hint: "fait, dormi", exp: "<span class='fr'>J'ai fait mes devoirs et j'ai dormi.</span>" },
      { t: "oral", kid: "o3", mode: "cue", title: "Réponse rapide : le bon participe", items: [
        { cue: "I took the bus.", fr: "J'ai pris le bus." },
        { cue: "We saw a film.", fr: "Nous avons vu un film." },
        { cue: "She did some sport.", fr: "Elle a fait du sport." },
        { cue: "They read the newspaper.", fr: "Ils ont lu le journal." },
        { cue: "Did you (tu) sleep well?", fr: "Tu as bien dormi ?" },
        { cue: "I had a problem.", fr: "J'ai eu un problème." } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : votre week-end", isBreak: true },
  /* ===================== NEGATIVE + TIME WORDS ===================== */
  {
    id: "s4", part: 2, minutes: 14, title: "Je n'ai pas vu ; hier, d'abord, ensuite",
    exam: "Time words are the key words in a listening question: <span class='fr'>Qu'est-ce qu'il a fait <b>d'abord</b> ?</span> Learn to place them and to hear them.",
    blocks: [
      { t: "teach", topic: "neg", html: `
<h4>The negative</h4>
<div class="rule"><b>ne … pas goes around avoir</b>: <span class="fr">Je n'ai pas mangé.</span> <span class="fr">Nous n'avons pas vu le film.</span><br>
un / une / des → de, as in the present: <span class="fr">Je n'ai pas acheté de pain.</span><br>
<span class="fr">ne … jamais</span> (never), <span class="fr">ne … rien</span> (nothing): <span class="fr">Je n'ai rien fait.</span> <span class="fr">Il n'a jamais vu la mer.</span></div>
<div class="mistake">✗ <i>Je n'ai mangé pas.</i> → ✓ <span class="fr">Je n'ai pas mangé.</span></div>
<h4>Time words</h4>
<div class="rule">When: <span class="fr">hier</span> (yesterday), <span class="fr">hier soir</span>, <span class="fr">samedi dernier</span>, <span class="fr">la semaine dernière</span>, <span class="fr">le week-end dernier</span>, <span class="fr">il y a deux jours</span> (two days ago).<br>
Order: <span class="fr">d'abord</span> (first), <span class="fr">ensuite</span> / <span class="fr">puis</span> (then), <span class="fr">après</span> (after that), <span class="fr">enfin</span> (finally).</div>
<div class="tip"><span class="fr">il y a</span> + time = ago: <span class="fr">J'ai vu Marc il y a trois jours.</span> (I saw Marc three days ago.)</div>`},
      { t: "mc", topic: "neg", q: "I didn't eat:", o: ["Je n'ai mangé pas.", "Je n'ai pas mangé.", "Je ne mangé pas."], a: 1, exp: "ne … pas around avoir: <span class='fr'>Je n'ai pas mangé.</span>" },
      { t: "mc", topic: "neg", q: "<span class='fr'>Je n'ai rien ___.</span>", o: ["fait", "faire", "fais"], a: 0, exp: "<span class='fr'>Je n'ai rien fait.</span> = I did nothing." },
      { t: "mc", topic: "time", q: "<span class='fr'>il y a deux jours</span> means…", o: ["in two days", "two days ago", "for two days"], a: 1, exp: "il y a + time = ago." },
      { t: "mc", topic: "time", q: "Last week:", o: ["la semaine prochaine", "la semaine dernière", "cette semaine"], a: 1, exp: "<span class='fr'>dernier / dernière</span> = last." },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>Nous avons vu le film.</span>", a: ["Nous n'avons pas vu le film."], hint: "n'avons pas", exp: "<span class='fr'>Nous n'avons pas vu le film.</span>" },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>Il a acheté des fruits.</span>", a: ["Il n'a pas acheté de fruits."], hint: "des → de", exp: "<span class='fr'>Il n'a pas acheté de fruits.</span>" },
      { t: "type", topic: "neg", q: "Traduisez : <b>I never saw the sea.</b>", a: ["Je n'ai jamais vu la mer."], hint: "ne … jamais", exp: "<span class='fr'>Je n'ai jamais vu la mer.</span>" },
      { t: "gaps", topic: "time", q: "Complétez avec d'abord, ensuite, enfin :", text: "Samedi dernier, ___, j'ai fait le ménage. ___, j'ai pris le bus pour le centre-ville. ___, le soir, j'ai dîné avec ma sœur.", a: [["d'abord"], ["Ensuite", "Puis", "Après"], ["Enfin"]], hint: "first / then / finally", exp: "Gap 1: <span class='fr'>d'abord</span>. Gap 2: <span class='fr'>Ensuite</span> (or Puis, Après). Gap 3: <span class='fr'>Enfin</span>. faire le ménage = to clean the house." },
      { t: "type", topic: "time", q: "Traduisez : <b>I called my brother two days ago.</b>", a: ["J'ai appelé mon frère il y a deux jours."], alt: ["Il y a deux jours, j'ai appelé mon frère."], hint: "il y a + time", exp: "<span class='fr'>J'ai appelé mon frère il y a deux jours.</span>" },
      { t: "order", topic: "time", q: "Construisez : <b>First, we visited the museum, then we ate.</b>", w: ["D'abord,", "nous", "avons", "visité", "le", "musée,", "ensuite", "nous", "avons", "mangé."], exp: "<span class='fr'>D'abord, nous avons visité le musée, ensuite nous avons mangé.</span>" },
      { t: "oral", kid: "o4", mode: "cue", title: "Racontez à voix haute", items: [
        { cue: "Yesterday evening, I watched a series.", fr: "Hier soir, j'ai regardé une série." },
        { cue: "I didn't sleep well.", fr: "Je n'ai pas bien dormi." },
        { cue: "Last Saturday, we did some sport.", fr: "Samedi dernier, nous avons fait du sport." },
        { cue: "First I cleaned the house, then I read.", fr: "D'abord j'ai fait le ménage, ensuite j'ai lu." },
        { cue: "I did nothing on Sunday.", fr: "Je n'ai rien fait dimanche." } ] }
    ]
  },
  /* ===================== LISTENING ===================== */
  {
    id: "s5", part: 2, minutes: 12, title: { tcf: "TCF, compréhension orale : lundi matin au bureau", tef: "TEF, compréhension orale : un message de votre voisine" },
    exam: { tcf: "A2 questions in the TCF listening test are everyday conversations. Each recording plays <b>only once</b>, and you see the question <b>after</b> it. Press Écouter before you read the questions.", tef: "Phone messages are frequent in the TEF listening test. You read the questions first, then you hear the message <b>once</b>." },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> 39 questions, 35 minutes, from A1 to C2. Each recording plays <b>once</b>; then you choose one answer out of four. Questions at A2 are short everyday conversations like this one.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> 40 questions, 40 minutes. After the pictures come short dialogues and messages. You read the questions first, then the recording plays <b>once</b>.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> two colleagues on Monday morning: they talk about the weekend.</li><li><b>During:</b> listen for the verbs in the past (avoir + -é, fait, pris, vu) and the time words (samedi, dimanche, d'abord).</li><li><b>After:</b> the question asks who did what, or when. Answer at once.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale (message).</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the questions and underline the key word (quoi, où, quand).</li><li><b>During:</b> a message says what happened (passé composé), then what to do now (présent).</li><li><b>After:</b> answer at once and go to the next question.</li></ol></div>" } },
      { t: "listen", id: "d1", exam: "tcf", title: "Lundi matin, Julie et Kofi",
        intro: "Two colleagues talk on Monday morning. New words: <span class='fr'>la pluie</span> = the rain, <span class='fr'>un gâteau</span> = a cake, <span class='fr'>l'anniversaire</span> = the birthday, <span class='fr'>fatigué</span> = tired.",
        lines: [
          { who: "Julie", v: "f", fr: "Salut Kofi ! Tu as passé un bon week-end ?" },
          { who: "Kofi", v: "m", fr: "Oui, très bon. Samedi, j'ai fait du vélo avec mes enfants au parc." },
          { who: "Julie", v: "f", fr: "Avec la pluie ? Moi, je n'ai rien fait samedi, j'ai regardé des séries." },
          { who: "Kofi", v: "m", fr: "Le matin, il n'a pas plu. Et dimanche, nous avons fêté l'anniversaire de ma fille." },
          { who: "Julie", v: "f", fr: "Ah bon ? Elle a quel âge ?" },
          { who: "Kofi", v: "m", fr: "Dix ans. Ma femme a préparé un gâteau au chocolat et les enfants ont joué toute la journée." },
          { who: "Julie", v: "f", fr: "Tu as l'air fatigué !" },
          { who: "Kofi", v: "m", fr: "Oui, je n'ai pas beaucoup dormi. J'ai besoin d'un café !" }
        ] },
      { t: "listen", id: "d2", exam: "tef", title: "Un message de Madame Lopez",
        intro: "You hear this message on your phone. New words: <span class='fr'>un colis</span> = a parcel, <span class='fr'>le facteur</span> = the postman, <span class='fr'>rentrer</span> = to come back home.",
        lines: [
          { who: "Madame Lopez", v: "f", fr: "Bonjour, c'est Madame Lopez, votre voisine du troisième." },
          { who: "Madame Lopez", v: "f", fr: "Ce matin, le facteur a sonné chez vous, mais vous n'avez pas répondu." },
          { who: "Madame Lopez", v: "f", fr: "Alors j'ai pris votre colis. Il est chez moi, appartement trente-deux." },
          { who: "Madame Lopez", v: "f", fr: "J'ai aussi trouvé vos clés devant la porte de l'immeuble !" },
          { who: "Madame Lopez", v: "f", fr: "Je suis à la maison ce soir après dix-huit heures. Passez quand vous voulez. Bonne journée !" }
        ] },
      { t: "mc", kid: "lt1", exam: "tcf", topic: "listening", q: "Samedi, Kofi a…", o: ["regardé des séries", "fait du vélo avec ses enfants", "travaillé"], a: 1, exp: "<span class='fr'>Samedi, j'ai fait du vélo avec mes enfants au parc.</span>" },
      { t: "mc", kid: "lt2", exam: "tcf", topic: "listening", q: "Qu'est-ce que Julie a fait samedi ?", o: ["Du sport.", "Elle a regardé des séries.", "Elle a fait un gâteau."], a: 1, exp: "<span class='fr'>je n'ai rien fait samedi, j'ai regardé des séries</span>" },
      { t: "mc", kid: "lt3", exam: "tcf", topic: "listening", q: "Dimanche, la famille de Kofi a fêté…", o: ["un mariage", "l'anniversaire de sa fille", "Noël"], a: 1, exp: "<span class='fr'>nous avons fêté l'anniversaire de ma fille</span>" },
      { t: "mc", kid: "lt4", exam: "tcf", topic: "listening", q: "Qui a préparé le gâteau ?", o: ["Kofi", "la femme de Kofi", "Julie"], a: 1, exp: "<span class='fr'>Ma femme a préparé un gâteau au chocolat.</span>" },
      { t: "mc", kid: "lt5", exam: "tcf", topic: "listening", q: "Pourquoi Kofi est fatigué ?", o: ["Il a beaucoup travaillé.", "Il n'a pas beaucoup dormi.", "Il est malade."], a: 1, exp: "<span class='fr'>je n'ai pas beaucoup dormi</span>" },
      { t: "mc", kid: "le1", exam: "tef", topic: "listening", q: "Qui a laissé le message ?", o: ["le facteur", "une voisine", "la gardienne"], a: 1, exp: "<span class='fr'>Madame Lopez, votre voisine du troisième</span>" },
      { t: "mc", kid: "le2", exam: "tef", topic: "listening", q: "Pourquoi le facteur n'a pas donné le colis ?", o: ["Vous n'avez pas répondu.", "L'adresse est fausse.", "Le colis est trop grand."], a: 0, exp: "<span class='fr'>le facteur a sonné chez vous, mais vous n'avez pas répondu</span>" },
      { t: "mc", kid: "le3", exam: "tef", topic: "listening", q: "Où est le colis maintenant ?", o: ["à la poste", "chez Madame Lopez", "devant la porte"], a: 1, exp: "<span class='fr'>Il est chez moi, appartement trente-deux.</span>" },
      { t: "mc", kid: "le4", exam: "tef", topic: "listening", q: "Qu'est-ce que Madame Lopez a trouvé aussi ?", o: ["vos clés", "votre téléphone", "une lettre"], a: 0, exp: "<span class='fr'>J'ai aussi trouvé vos clés devant la porte de l'immeuble.</span>" },
      { t: "mc", kid: "le5", exam: "tef", topic: "listening", q: "Vous pouvez passer…", o: ["ce matin", "ce soir après 18 heures", "demain"], a: 1, exp: "<span class='fr'>Je suis à la maison ce soir après dix-huit heures.</span>" },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Je n&#39;ai pas beaucoup dormi.'>Écouter</button>", a: ["Je n'ai pas beaucoup dormi."], hint: "n'ai pas … dormi", exp: "<span class='fr'>Je n'ai pas beaucoup dormi.</span>" },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Nous avons pris le train.'>Écouter</button>", a: ["Nous avons pris le train."], hint: "pris", exp: "<span class='fr'>Nous avons pris le train.</span>" },
      { t: "oral", kid: "o5", exam: "tcf", mode: "shadow", title: "Écho et shadowing sur le dialogue", line: "d1" },
      { t: "oral", kid: "o5e", exam: "tef", mode: "shadow", title: "Écho et shadowing sur le message", line: "d2" }
    ]
  },
  /* ===================== TCF TASK 2 ===================== */
  {
    id: "s6", exam_only: "tcf", part: 2, minutes: 15, tcf: true, title: "TCF, tâche 2 : interroger un ami sur son voyage",
    exam: "TCF speaking Task 2 (5 min 30, with 2 minutes to prepare): the examiner plays a role and <b>you ask the questions</b>. At A2, a trip or a weekend is a typical situation.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Sujet</b></p><p><span class="fr">Votre ami(e) est rentré(e) d'un voyage au Mexique. Vous lui posez des questions sur son voyage : les activités, les transports, la nourriture, les personnes rencontrées…</span></p></div>
<p class="small">rentrer = to come back, la nourriture = food, rencontrer = to meet.</p>
<div class="info"><b>Format TCF, tâche 2 : exercice en interaction.</b> 5 min 30 in total: 2 minutes to prepare, then about 3 min 30 of conversation. The examiner plays your friend. You lead: you ask, you react, you ask again. In the real exam you may use tu with a friend in the role play if the subject says so; vous is always safe.</div>
<h4>Questions in the passé composé</h4>
<div class="rule">Simple: <span class="fr">Tu as visité quelles villes ?</span> <span class="fr">Tu as pris l'avion ?</span><br>
With qu'est-ce que: <span class="fr">Qu'est-ce que tu as fait le premier jour ?</span> <span class="fr">Qu'est-ce que tu as mangé ?</span><br>
With a question word: <span class="fr">Où est-ce que tu as dormi ?</span> <span class="fr">Combien de temps tu as passé à Mexico ?</span> <span class="fr">Pourquoi tu as choisi le Mexique ?</span></div>
<div class="rule"><b>To react</b> (this is what makes Task 2 a real conversation): <span class="fr">Ah bon ?</span> <span class="fr">C'est génial !</span> <span class="fr">Ça a l'air super.</span> <span class="fr">Et ensuite ?</span></div>`},
      { t: "teach", kid: "st2", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 2.</b><ol style=\"margin:4px 0\"><li><b>Preparation (2 min):</b> write 5 key words from the subject (activités, transports, nourriture, personnes, avis) and one question for each.</li><li><b>Conversation:</b> start with a greeting and one easy question. After each answer: react (<span class=\"fr\">Ah bon ?</span>), then ask the next question.</li><li>If the examiner gives a short answer, ask for more: <span class=\"fr\">Et ensuite ? Pourquoi ?</span></li><li>Finish politely: <span class=\"fr\">Merci, c'est super ! Tu me montres les photos ?</span></li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li>Start: <span class=\"fr\">Salut ! Alors, ce voyage, c'était comment ?</span></li><li>Ask: <span class=\"fr\">Qu'est-ce que tu as fait … ? Où est-ce que tu as … ? Pourquoi tu as … ?</span></li><li>React: <span class=\"fr\">Ah bon ? C'est génial ! Et ensuite ?</span></li><li>Finish: <span class=\"fr\">Merci, ça a l'air super !</span></li></ul></div>" },
      { t: "mc", topic: "quest", q: "Which question is correct?", o: ["Qu'est-ce que tu as mangé ?", "Qu'est-ce que tu mangé ?", "Qu'est-ce tu as mangé ?"], a: 0, exp: "<span class='fr'>Qu'est-ce que tu as mangé ?</span> avoir is needed." },
      { t: "type", topic: "quest", q: "Demandez (tu) : <b>Where did you sleep?</b>", a: ["Où est-ce que tu as dormi ?"], alt: ["Tu as dormi où ?", "Où as-tu dormi ?"], hint: "Où est-ce que …", exp: "<span class='fr'>Où est-ce que tu as dormi ?</span>" },
      { t: "type", topic: "quest", q: "Demandez (tu) : <b>Why did you choose Mexico?</b>", a: ["Pourquoi tu as choisi le Mexique ?"], alt: ["Pourquoi est-ce que tu as choisi le Mexique ?", "Pourquoi as-tu choisi le Mexique ?"], hint: "choisir → choisi", exp: "<span class='fr'>Pourquoi tu as choisi le Mexique ?</span>" },
      { t: "order", topic: "quest", q: "Construisez : <b>What did you do on the first day?</b>", w: ["Qu'est-ce", "que", "tu", "as", "fait", "le", "premier", "jour ?"], exp: "<span class='fr'>Qu'est-ce que tu as fait le premier jour ?</span>" },
      { t: "oral", kid: "o6", mode: "talk", questions: ["<span class=\"fr\">Les activités</span>", "<span class=\"fr\">Les transports</span>", "<span class=\"fr\">La nourriture</span>", "<span class=\"fr\">Les personnes rencontrées</span>", "<span class=\"fr\">L'hôtel</span>"], title: "Tâche 2 : vos questions, 3 fois", prompt: "Votre ami(e) est rentré(e) du Mexique. Posez-lui au moins six questions sur son voyage, et réagissez entre les questions.", rounds: [90, 75, 60], check: "Six questions in the passé composé? avoir in each one? A reaction between the questions? Fix one thing and go again.", model: "Salut ! Alors, ce voyage, c'était comment ? Tu as pris l'avion ? Qu'est-ce que tu as fait le premier jour ? Ah bon ? C'est génial ! Où est-ce que tu as dormi ? Qu'est-ce que tu as mangé ? Tu as rencontré des gens sympathiques ? Pourquoi tu as choisi le Mexique ? Merci, ça a l'air super !" },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== TEF SECTION A ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 15, tcf: true, title: "TEF, section A : appeler pour une sortie en kayak",
    exam: "TEF speaking Section A (5 minutes): you phone about an advert and get as much information as possible. At A2 you can do the real format: about ten questions.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Sorties en kayak sur la rivière, pour adultes et familles. Matériel fourni. Groupes de 8 personnes maximum. Réservation : Club Plein Air Laurentides.</span></p></div>
<p class="small">une sortie = an outing, la rivière = the river, le matériel fourni = equipment provided, la réservation = booking.</p>
<div class="info"><b>Format TEF, section A : obtenir des informations.</b> 5 minutes. You call the person or company in the advert; the examiner plays that role. You must ask about ten relevant questions, use vous, and keep the conversation going. You are not judged on the answers, only on your questions and how you manage the call.</div>
<h4>Questions you can ask</h4>
<div class="rule">Dates and times: <span class="fr">Les sorties ont lieu quels jours ?</span> <span class="fr">Une sortie dure combien de temps ?</span><br>
Price: <span class="fr">C'est combien par personne ?</span> <span class="fr">Il y a un prix pour les familles ?</span><br>
Conditions: <span class="fr">Il faut savoir nager ?</span> <span class="fr">Les enfants peuvent venir à partir de quel âge ?</span><br>
Practical: <span class="fr">Qu'est-ce qu'il faut apporter ?</span> <span class="fr">Comment est-ce qu'on va à la rivière ?</span> <span class="fr">Comment est-ce que je réserve ?</span><br>
Your experience, in the past: <span class="fr">Je n'ai jamais fait de kayak : c'est possible pour moi ?</span></div>`},
      { t: "teach", kid: "sta", html: "<div class=\"tcf\"><b>Stratégie TEF, section A.</b><ol style=\"margin:4px 0\"><li>Make a quick list of <b>topics</b>: jours, durée, prix, âge, niveau, matériel, transport, réservation, météo, annulation. One question each = ten questions.</li><li>After each answer, say a short reaction (<span class=\"fr\">D'accord. Très bien. Ah, parfait.</span>) and go on.</li><li>If you don't understand: <span class=\"fr\">Pardon, vous pouvez répéter ?</span> It is part of managing the call.</li><li>Finish: <span class=\"fr\">Merci beaucoup pour ces informations. Au revoir !</span></li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li><span class=\"fr\">Bonjour madame / monsieur, je vous appelle au sujet de votre annonce pour …</span></li><li><span class=\"fr\">J'aimerais savoir … / Est-ce que … ? / C'est combien … ?</span></li><li><span class=\"fr\">Et une dernière question : …</span></li></ul></div>" },
      { t: "mc", topic: "quest", q: "Best way to open the call:", o: ["Salut, c'est pour le kayak.", "Bonjour monsieur, je vous appelle au sujet de votre annonce pour les sorties en kayak.", "Kayak ?"], a: 1, exp: "Polite, with vous, and it says why you call." },
      { t: "type", topic: "quest", q: "Demandez : <b>How much is it per person?</b>", a: ["C'est combien par personne ?"], alt: ["Combien ça coûte par personne ?", "Quel est le prix par personne ?"], hint: "combien par personne", exp: "<span class='fr'>C'est combien par personne ?</span>" },
      { t: "type", topic: "neg", q: "Dites : <b>I have never done kayaking: is it possible for me?</b>", a: ["Je n'ai jamais fait de kayak : c'est possible pour moi ?"], alt: ["Je n'ai jamais fait de kayak. C'est possible pour moi ?", "Je n'ai jamais fait de kayak, c'est possible pour moi ?"], hint: "ne … jamais + fait de", exp: "<span class='fr'>Je n'ai jamais fait de kayak : c'est possible pour moi ?</span>" },
      { t: "oral", kid: "o6e", mode: "talk", title: "Votre appel, 3 fois", prompt: "Vous appelez le Club Plein Air Laurentides. Posez au moins dix questions sur les sorties en kayak, avec vous, et réagissez après les réponses.", rounds: [120, 100, 80], check: "Ten different questions? vous all the time? A short reaction between questions? A polite ending?", model: "Bonjour monsieur, je vous appelle au sujet de votre annonce pour les sorties en kayak. Les sorties ont lieu quels jours ? Une sortie dure combien de temps ? C'est combien par personne ? Il y a un prix pour les familles ? Les enfants peuvent venir à partir de quel âge ? Il faut savoir nager ? Je n'ai jamais fait de kayak : c'est possible pour moi ? Qu'est-ce qu'il faut apporter ? Comment est-ce qu'on va à la rivière ? Et s'il pleut ? Comment est-ce que je réserve ? Merci beaucoup pour ces informations. Au revoir !", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== READING ===================== */
  {
    id: "s7", part: 2, minutes: 9, title: { tcf: "TCF, compréhension écrite : le blog de Mariam", tef: "TEF, compréhension écrite : le blog de Mariam" },
    exam: { tcf: "A2 reading questions in the TCF are short texts about daily life. Read the question first, then find the sentence that answers it.", tef: "TEF reading texts at this level are everyday documents and short articles. Read the question first, then find the sentence that answers it." },
    blocks: [
      { t: "teach", html: `
<p>Mariam writes on her blog.</p><div class="tip">New words: <span class="fr">un marché fermier</span> = a farmers' market, <span class="fr">le sirop d'érable</span> = maple syrup, <span class="fr">une randonnée</span> = a hike, <span class="fr">le sommet</span> = the top.</div>
<div class="reading">
<p><b>Mon week-end à Sutton</b></p>
<p><span class="fr">Samedi dernier, mon amie Chloé et moi, nous avons loué une voiture et nous avons quitté Montréal à huit heures.</span></p>
<p><span class="fr">D'abord, nous avons visité un petit marché fermier. J'ai acheté du fromage et Chloé a pris du sirop d'érable pour sa mère.</span></p>
<p><span class="fr">L'après-midi, nous avons fait une randonnée de trois heures. Au sommet, nous avons vu des lacs et des forêts magnifiques. Je n'ai pas pris de photos : mon téléphone n'avait plus de batterie !</span></p>
<p><span class="fr">Le soir, nous avons dîné dans un restaurant du village. Dimanche, nous n'avons rien fait : nous avons dormi jusqu'à midi.</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "Comment Mariam et Chloé ont voyagé ?", o: ["en bus", "en voiture de location", "en train"], a: 1, exp: "<span class='fr'>nous avons loué une voiture</span> (louer = to rent)" },
      { t: "mc", topic: "reading", q: "Au marché, Mariam a acheté…", o: ["du sirop d'érable", "du fromage", "des fruits"], a: 1, exp: "<span class='fr'>J'ai acheté du fromage et Chloé a pris du sirop d'érable.</span> Watch who does what." },
      { t: "mc", topic: "reading", q: "La randonnée a duré…", o: ["une heure", "trois heures", "toute la journée"], a: 1, exp: "<span class='fr'>une randonnée de trois heures</span>" },
      { t: "mc", topic: "reading", q: "Pourquoi Mariam n'a pas pris de photos ?", o: ["Elle a oublié son téléphone.", "Son téléphone n'avait plus de batterie.", "Il a plu."], a: 1, exp: "<span class='fr'>mon téléphone n'avait plus de batterie</span>" },
      { t: "mc", topic: "reading", q: "Dimanche, elles ont…", o: ["fait une autre randonnée", "dormi jusqu'à midi", "visité Montréal"], a: 1, exp: "<span class='fr'>nous n'avons rien fait : nous avons dormi jusqu'à midi</span>" },
      { t: "type", topic: "reading", q: "Imaginez que vous êtes Mariam (relisez son blog). Répondez à sa place : <span class='fr'>Qu'est-ce que vous avez fait l'après-midi ?</span>", a: ["Nous avons fait une randonnée."], alt: ["Nous avons fait une randonnée de trois heures.", "On a fait une randonnée.", "J'ai fait une randonnée avec Chloé."], hint: "nous avons fait …", exp: "<span class='fr'>Nous avons fait une randonnée de trois heures.</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s7d", part: 2, minutes: 9, title: { tcf: "TCF, compréhension écrite : un courriel", tef: "TEF, compréhension écrite : un fait divers" },
    exam: { tcf: "The TCF reading test (39 questions, 60 minutes) goes from A1 to C2. At A2 you read short messages and e-mails and find a precise detail.", tef: "The TEF reading test (40 questions, 60 minutes) has everyday documents and short press articles. A fait divers (a short news story) is written in the passé composé." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez le courriel.</p><div class=\"tip\">Nouveaux mots : <span class=\"fr\">la réunion</span> = the meeting, <span class=\"fr\">reporter</span> = to postpone, <span class=\"fr\">le compte rendu</span> = the minutes, the report.</div><div class=\"reading\"><p><b>De :</b> Anne Girard <b>À :</b> l'équipe</p><p><span class=\"fr\">Bonjour à tous,</span></p><p><span class=\"fr\">Hier, notre directeur a été malade et nous avons reporté la réunion à jeudi, à dix heures.</span></p><p><span class=\"fr\">J'ai déjà envoyé le compte rendu de la dernière réunion. Vous ne l'avez pas reçu ? Écrivez-moi.</span></p><p><span class=\"fr\">Merci, Anne</span></p></div>", tef: "<p>Lisez l'article.</p><div class=\"tip\">Nouveaux mots : <span class=\"fr\">un fait divers</span> = a short news story, <span class=\"fr\">un portefeuille</span> = a wallet, <span class=\"fr\">un chauffeur</span> = a driver, <span class=\"fr\">le propriétaire</span> = the owner.</div><div class=\"reading\"><p><b>Un chauffeur honnête</b></p><p><span class=\"fr\">Mardi, à Sherbrooke, un chauffeur d'autobus a trouvé un portefeuille sous un siège. Dans le portefeuille, il a vu cinq cents dollars et une carte d'identité.</span></p><p><span class=\"fr\">Il a appelé la police et les policiers ont contacté le propriétaire, un étudiant de vingt ans. Le jeune homme a remercié le chauffeur et lui a offert un gâteau.</span></p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Read the <b>question</b> first.</li><li>Find its key word in the text: a day, a time, a person.</li><li>Check the verb: finished (passé composé) or not? <span class=\"fr\">J'ai déjà envoyé</span> = already done.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, un fait divers.</b><ol style=\"margin:4px 0\"><li>A news story answers five questions: <b>qui, quoi, où, quand, pourquoi</b>. Find them in the first sentence.</li><li>The verbs in the passé composé tell the events in order.</li><li>Read the question, find its key word, read that sentence again.</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "Pourquoi la réunion a changé de date ?", o: ["Le directeur a été malade.", "Anne est en vacances.", "La salle est fermée."], a: 0, exp: "<span class='fr'>notre directeur a été malade</span>" },
      { t: "mc", kid: "d2", exam: "tcf", topic: "reading", q: "La réunion est maintenant…", o: ["hier", "jeudi à dix heures", "lundi"], a: 1, exp: "<span class='fr'>nous avons reporté la réunion à jeudi, à dix heures</span>" },
      { t: "mc", kid: "d3", exam: "tcf", topic: "reading", q: "Le compte rendu, Anne…", o: ["va l'envoyer jeudi", "l'a déjà envoyé", "ne l'a pas écrit"], a: 1, exp: "<span class='fr'>J'ai déjà envoyé le compte rendu.</span>" },
      { t: "mc", kid: "e1", exam: "tef", topic: "reading", q: "Qu'est-ce que le chauffeur a trouvé ?", o: ["un téléphone", "un portefeuille", "un sac"], a: 1, exp: "<span class='fr'>un chauffeur d'autobus a trouvé un portefeuille</span>" },
      { t: "mc", kid: "e2", exam: "tef", topic: "reading", q: "Qui a contacté le propriétaire ?", o: ["le chauffeur", "les policiers", "un journaliste"], a: 1, exp: "<span class='fr'>les policiers ont contacté le propriétaire</span>" },
      { t: "mc", kid: "e3", exam: "tef", topic: "reading", q: "Le propriétaire est…", o: ["un étudiant de vingt ans", "un chauffeur", "un policier"], a: 0, exp: "<span class='fr'>un étudiant de vingt ans</span>" },
      { t: "mc", kid: "e4", exam: "tef", topic: "reading", q: "Texte à trous : <span class='fr'>Le jeune homme a ___ le chauffeur.</span>", o: ["remercié", "remercier", "remercie"], a: 0, exp: "After a: the participle <span class='fr'>remercié</span>." }
    ]
  },
  /* ===================== FINAL ===================== */
  {
    id: "s8", part: 2, minutes: 10, title: "Défi final",
    blocks: [
      { t: "teach", html: `<p>Everything from today, mixed. Try without hints.</p>` },
      { t: "mc", topic: "pc", q: "Trouvez l'erreur : <i>Hier, je travaillé.</i>", o: ["Hier, j'ai travaillé.", "Hier, je travaille.", "Hier, j'ai travailler."], a: 0, exp: "avoir + participle." },
      { t: "mc", topic: "irr", q: "Trouvez l'erreur : <i>Nous avons prendu le métro.</i>", o: ["Nous avons pris le métro.", "Nous avons prendé le métro."], a: 0, exp: "prendre → <span class='fr'>pris</span>." },
      { t: "mc", topic: "neg", q: "Trouvez l'erreur : <i>Il n'a vu pas le film.</i>", o: ["Il n'a pas vu le film.", "Il ne vu pas le film."], a: 0, exp: "ne … pas around avoir." },
      { t: "gaps", topic: "irr", q: "Mettez les verbes au passé composé :", text: "La semaine dernière, Ines a ___ (faire) un gâteau, elle a ___ (écrire) une carte et elle a ___ (mettre) une jolie robe pour l'anniversaire de sa mère.", a: [["fait"], ["écrit"], ["mis"]], hint: "faire / écrire / mettre", exp: "Gap 1: <span class='fr'>fait</span>. Gap 2: <span class='fr'>écrit</span>. Gap 3: <span class='fr'>mis</span>." },
      { t: "type", topic: "neg", q: "Traduisez : <b>We didn't buy bread.</b>", a: ["Nous n'avons pas acheté de pain."], alt: ["On n'a pas acheté de pain."], hint: "pas de", exp: "<span class='fr'>Nous n'avons pas acheté de pain.</span>" },
      { t: "type", topic: "time", q: "Traduisez : <b>Last week, I read a book.</b>", a: ["La semaine dernière, j'ai lu un livre."], alt: ["J'ai lu un livre la semaine dernière."], hint: "lu", exp: "<span class='fr'>La semaine dernière, j'ai lu un livre.</span>" },
      { t: "type", topic: "quest", q: "Demandez (vous) : <b>What did you do yesterday?</b>", a: ["Qu'est-ce que vous avez fait hier ?"], alt: ["Vous avez fait quoi hier ?", "Qu'avez-vous fait hier ?"], hint: "qu'est-ce que vous avez …", exp: "<span class='fr'>Qu'est-ce que vous avez fait hier ?</span>" },
      { t: "order", topic: "time", q: "Construisez : <b>Finally, they slept at the hotel.</b>", w: ["Enfin,", "ils", "ont", "dormi", "à", "l'hôtel."], exp: "<span class='fr'>Enfin, ils ont dormi à l'hôtel.</span>" }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 45, homework: true, title: "Travail supplémentaire",
    exam: "Do it today or tomorrow. Say every answer out loud, even the written ones.",
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b><br><b>Mots actifs</b> (use them when you speak and write): <span class=\"fr\">hier</span>, <span class=\"fr\">hier soir</span>, <span class=\"fr\">samedi dernier</span>, <span class=\"fr\">la semaine dernière</span>, <span class=\"fr\">le week-end dernier</span>, <span class=\"fr\">il y a deux jours</span>, <span class=\"fr\">d'abord</span>, <span class=\"fr\">ensuite</span>, <span class=\"fr\">puis</span>, <span class=\"fr\">après</span>, <span class=\"fr\">enfin</span>, <span class=\"fr\">ne … jamais</span>, <span class=\"fr\">ne … rien</span>, <span class=\"fr\">faire le ménage</span>, <span class=\"fr\">faire du sport</span>, <span class=\"fr\">fait</span>, <span class=\"fr\">pris</span>, <span class=\"fr\">mis</span>, <span class=\"fr\">dit</span>, <span class=\"fr\">écrit</span>, <span class=\"fr\">vu</span>, <span class=\"fr\">lu</span>, <span class=\"fr\">bu</span>, <span class=\"fr\">eu</span>, <span class=\"fr\">été</span>, <span class=\"fr\">dormi</span>, <span class=\"fr\">fini</span>, <span class=\"fr\">choisi</span><br><b>Mots à reconnaître</b> (understand them when you read and listen): <span class=\"fr\">une exposition</span>, <span class=\"fr\">l'anniversaire</span>, <span class=\"fr\">fêter</span>, <span class=\"fr\">un colis</span>, <span class=\"fr\">le facteur</span>, <span class=\"fr\">sonner</span>, <span class=\"fr\">l'immeuble</span>, <span class=\"fr\">louer</span>, <span class=\"fr\">un marché fermier</span>, <span class=\"fr\">le sirop d'érable</span>, <span class=\"fr\">une randonnée</span>, <span class=\"fr\">le sommet</span>, <span class=\"fr\">la réunion</span>, <span class=\"fr\">reporter</span>, <span class=\"fr\">le compte rendu</span>, <span class=\"fr\">un fait divers</span>, <span class=\"fr\">un portefeuille</span>, <span class=\"fr\">un chauffeur</span>, <span class=\"fr\">le propriétaire</span>, <span class=\"fr\">une sortie</span>, <span class=\"fr\">le matériel fourni</span></div>" },
      { t: "teach", html: `
<p>Your extra work, about 45 minutes:</p>
<ol><li><b>Drills</b> (10 questions).</li><li><b>Writing:</b> the real exam task for your level.</li><li><b>Speaking:</b> two exam questions, recorded.</li><li><b>Quick answers out loud.</b></li></ol>
<h4>Part 1: drills</h4>`},
      { t: "mc", topic: "pc", q: "<span class='fr'>Vous ___ fini ?</span>", o: ["avez", "êtes", "avons"], a: 0, exp: "<span class='fr'>vous avez fini</span>" },
      { t: "mc", topic: "irr", q: "The participle of <span class='fr'>mettre</span>:", o: ["metté", "mis", "mettu"], a: 1, exp: "<span class='fr'>mis</span>" },
      { t: "mc", topic: "irr", q: "The participle of <span class='fr'>lire</span>:", o: ["lu", "lit", "liré"], a: 0, exp: "<span class='fr'>lu</span>" },
      { t: "mc", topic: "time", q: "<span class='fr'>Je l'ai vu ___ une semaine.</span> (a week ago)", o: ["il y a", "dans", "pendant"], a: 0, exp: "<span class='fr'>il y a une semaine</span>" },
      { t: "type", topic: "pc", q: "Passé composé : <span class='fr'>tu (oublier)</span> tes clés", a: ["tu as oublié tes clés"], hint: "tu as + -é", exp: "<span class='fr'>tu as oublié tes clés</span>" },
      { t: "type", topic: "irr", q: "Passé composé : <span class='fr'>nous (boire)</span> du thé", a: ["nous avons bu du thé"], hint: "bu", exp: "<span class='fr'>nous avons bu du thé</span>" },
      { t: "type", topic: "irr", q: "Passé composé : <span class='fr'>elles (dire)</span> merci", a: ["elles ont dit merci"], hint: "dit", exp: "<span class='fr'>elles ont dit merci</span>" },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>J'ai pris le bus.</span>", a: ["Je n'ai pas pris le bus."], hint: "n'ai pas", exp: "<span class='fr'>Je n'ai pas pris le bus.</span>" },
      { t: "type", topic: "neg", q: "Traduisez : <b>She did nothing.</b>", a: ["Elle n'a rien fait."], hint: "ne … rien", exp: "<span class='fr'>Elle n'a rien fait.</span>" },
      { t: "gaps", topic: "pc", q: "Mettez au passé composé :", text: "Hier soir, j'___ ___ (dîner) avec Lina. Nous avons ___ (choisir) un restaurant indien et nous avons ___ (bien manger).", a: [["ai"], ["dîné"], ["choisi"], ["bien mangé"]], hint: "ai + -é / -ir → -i / bien before the participle", exp: "Gaps 1 and 2: <span class='fr'>j'ai dîné</span>. Gap 3: <span class='fr'>choisi</span>. Gap 4: <span class='fr'>bien mangé</span> (bien goes before the participle)." },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>TCF, tâche 1 (expression écrite).</b> The real format: a message of <b>60 to 120 words</b> to a friend, a neighbour or a colleague, to describe, tell or invite. You have 60 minutes for the three tasks together. <b>Stratégie :</b><ol style=\"margin:4px 0\"><li>Greeting: <span class=\"fr\">Salut …,</span></li><li>One paragraph in time order: <span class=\"fr\">d'abord, ensuite, enfin</span>.</li><li>One feeling or opinion: <span class=\"fr\">C'était génial. J'ai adoré.</span></li><li>A question to your friend and a closing: <span class=\"fr\">Et toi ? À bientôt,</span></li><li>Check: avoir + participle in each verb, then count the words.</li></ol></div>", tef: "<div class=\"tcf\"><b>TEF, section A (expression écrite).</b> The real format: you continue the beginning of a news story (un fait divers) in <b>at least 80 words</b>, in 25 minutes. <b>Stratégie :</b><ol style=\"margin:4px 0\"><li>Keep the same people, place and tense as the beginning.</li><li>Tell the events in order with the passé composé: <span class=\"fr\">d'abord, ensuite, enfin</span>.</li><li>Finish with an ending: what happened at the end, and how people felt.</li><li>Check: avoir + participle in each verb, then count the words.</li></ol></div>" } },
      { t: "teach", kid: "wg0", html: "<h4>Étape 1 : écrit guidé</h4><div class=\"info\"><b>Writing in three steps.</b> 1. Guided: complete a model text with the word bank. 2. Alone: write your own text for the same task, with no help (the model stays hidden). 3. Check: press <b>Vérifier mon texte</b>, correct what it shows, then compare with the model.</div>" },
      { t: "gaps", kid: "wg", exam: "tcf", q: "Complétez le modèle avec la banque de mots : <b>avons · d'abord · ensuite · fait · pris · rien</b>", text: "Salut Sara, samedi, ___, j'ai ___ le train pour Québec avec mon frère. ___, nous ___ visité le Vieux-Québec et j'ai ___ beaucoup de photos. Dimanche, je n'ai ___ fait : j'ai dormi !", a: [["d'abord"], ["pris"], ["Ensuite"], ["avons"], ["fait"], ["rien"]], hint: "avons · d'abord · ensuite · fait · pris · rien", exp: "Gap 1: <span class=\"fr\">d'abord</span>. Gap 2: <span class=\"fr\">pris</span> (prendre). Gap 3: <span class=\"fr\">Ensuite</span>. Gap 4: <span class=\"fr\">avons</span> (nous avons visité). Gap 5: <span class=\"fr\">fait</span> (faire des photos). Gap 6: <span class=\"fr\">rien</span> (ne … rien)." },
      { t: "gaps", kid: "wg", exam: "tef", q: "Complétez la suite du fait divers avec la banque de mots : <b>a · appelé · d'abord · enfin · ont · trouvé</b>", text: "Mardi, une petite fille a perdu son chat dans le parc. ___, elle a cherché partout avec son père. Ensuite, ils ont ___ les voisins. Un voisin ___ vu le chat dans un arbre. Les pompiers ___ aidé la famille et ___, ils ont ___ le chat. La petite fille a dit merci !", a: [["D'abord"], ["appelé"], ["a"], ["ont"], ["enfin"], ["trouvé"]], hint: "a · appelé · d'abord · enfin · ont · trouvé", exp: "Gap 1: <span class=\"fr\">D'abord</span>. Gap 2: <span class=\"fr\">appelé</span>. Gap 3: <span class=\"fr\">a</span> (un voisin a vu). Gap 4: <span class=\"fr\">ont</span> (les pompiers ont aidé). Gap 5: <span class=\"fr\">enfin</span>. Gap 6: <span class=\"fr\">trouvé</span>. les pompiers = the firefighters." },
      { t: "write", id: "w1", exam: "tcf", title: "Étape 2, seul : TCF tâche 1, raconter votre week-end",
        prompt: "<b>TCF, tâche 1 (format réel).</b> Écrivez un message à un ami pour lui raconter votre dernier week-end : ce que vous avez fait, avec qui, et ce que vous avez pensé. <b>60 à 120 mots.</b> Use the passé composé with avoir.",
        checklist: ["A greeting (Salut … / Bonjour …)", "Time words (samedi, dimanche, d'abord, ensuite, enfin…)", "At least four verbs in the passé composé with avoir", "An irregular participle (fait, pris, vu, lu, bu, écrit…)", "A negative in the past (je n'ai pas…, je n'ai rien…)"],
        checks: [
          function(t){ return /(salut|bonjour|coucou)/.test(t); },
          function(t){ return /(samedi|dimanche|d'abord|ensuite|enfin|hier|puis)/.test(t); },
          function(t){ return (t.match(/(^|[ '’])(ai|as|a|avons|avez|ont) (bien |beaucoup |déjà |pas |rien |jamais )?[a-zéèêç]+(é|i|is|it|u)( |[.,!?;:])/g)||[]).length>=4; },
          function(t){ return /(ai|as|a|avons|avez|ont) (bien |pas |rien |déjà )?(fait|pris|vu|lu|bu|écrit|mis|dit|eu|été)\b/.test(t); },
          function(t){ return /n'(ai|as|a|avons|avez|ont) (pas|rien|jamais)/.test(t); }
        ],
        min: 60, max: 120,
        model: "Salut Sara, comment ça va ? Moi, j'ai passé un très bon week-end ! Samedi, d'abord, j'ai pris le train pour Québec avec mon frère. Ensuite, nous avons visité le Vieux-Québec et j'ai fait beaucoup de photos. Le soir, nous avons mangé dans un petit restaurant et j'ai goûté la poutine : j'ai adoré ! Dimanche, je n'ai rien fait : j'ai dormi jusqu'à dix heures, puis j'ai lu un livre. Et toi, qu'est-ce que tu as fait ? À bientôt, Nadia" },
      { t: "write", id: "w1e", exam: "tef", title: "Étape 2, seul : TEF section A, continuez le fait divers",
        prompt: "<b>TEF, section A (format réel).</b> Voici le début d'un article : <span class='fr'>« Samedi dernier, à Gatineau, un garçon de dix ans a trouvé un sac à dos dans le bus. »</span> Écrivez la suite de l'article : qu'est-ce que le garçon a fait, qui il a contacté, comment l'histoire a fini. <b>Au moins 80 mots.</b> Use the passé composé with avoir.",
        checklist: ["Time words (d'abord, ensuite, enfin…)", "At least five verbs in the passé composé with avoir", "An irregular participle (fait, pris, vu, dit, mis…)", "A negative in the past (il n'a pas…)", "An ending (enfin, à la fin…)"],
        checks: [
          function(t){ return /(d'abord|ensuite|puis|après)/.test(t); },
          function(t){ return (t.match(/(^|[ '’])(ai|as|a|avons|avez|ont) (bien |beaucoup |déjà |pas |rien |jamais |tout de suite )?[a-zéèêç]+(é|i|is|it|u)( |[.,!?;:])/g)||[]).length>=5; },
          function(t){ return /(a|ont|avons|ai) (pas |rien |tout de suite )?(fait|pris|vu|lu|écrit|mis|dit|eu|été)\b/.test(t); },
          function(t){ return /n'(a|ont|ai|avons) (pas|rien|jamais)/.test(t); },
          function(t){ return /(enfin|à la fin|finalement)/.test(t); }
        ],
        min: 80, max: 140,
        model: "D'abord, il a ouvert le sac. Dedans, il a vu un ordinateur, des livres et une carte d'étudiant. Il n'a pas pris l'ordinateur. Il a donné le sac au chauffeur et il a expliqué la situation. Ensuite, le chauffeur a appelé la compagnie de bus. Une employée a trouvé le numéro de téléphone de l'étudiante et elle a laissé un message. Enfin, le soir, la jeune femme a récupéré son sac. Elle a remercié le garçon et elle a offert un livre à ce jeune héros. Sa mère a dit : « Je suis très fière de mon fils ! »" },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: quick answers out loud</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : tout ensemble", items: [
        { cue: "Yesterday, I worked a lot.", fr: "Hier, j'ai beaucoup travaillé." },
        { cue: "We took the train.", fr: "Nous avons pris le train." },
        { cue: "She didn't see the film.", fr: "Elle n'a pas vu le film." },
        { cue: "What did you (tu) do on Sunday?", fr: "Qu'est-ce que tu as fait dimanche ?" },
        { cue: "First I read, then I slept.", fr: "D'abord j'ai lu, ensuite j'ai dormi." },
        { cue: "I've never drunk maple syrup.", fr: "Je n'ai jamais bu de sirop d'érable." } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 30,
      how: "Press <b>Écouter</b>, then <b>Enregistrer</b> and answer with the truth about you, in full sentences.",
      questions: [
        { q: "Qu'est-ce que vous avez fait le week-end dernier ?", en: "What did you do last weekend?", model: "Samedi, j'ai fait le ménage, et dimanche, j'ai vu des amis." },
        { q: "Vous avez regardé un film récemment ?", en: "Have you watched a film recently?", model: "Oui, j'ai regardé un film français vendredi soir. J'ai beaucoup aimé." },
        { q: "Qu'est-ce que vous avez mangé hier soir ?", en: "What did you eat last night?", model: "Hier soir, j'ai mangé du riz et du poulet." },
        { q: "Vous avez bien dormi ?", en: "Did you sleep well?", model: "Non, je n'ai pas bien dormi : j'ai beaucoup travaillé." }
      ],
      check: "avoir + participle in every answer? Full sentences? Record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : la tâche 2",
      seconds: 30,
      questions: [
        { q: "Oui, j'ai pris l'avion de Montréal à Mexico.", en: "Your friend is back from Mexico. This is the answer. Ask the question that gets it, after a greeting.", model: "Salut ! Tu as pris l'avion ?" },
        { q: "Le premier jour, j'ai visité le centre historique.", en: "This is the answer. Ask the question that gets it.", model: "Qu'est-ce que tu as fait le premier jour ?" },
        { q: "J'ai mangé des tacos tous les jours !", en: "This is the answer. React, then ask the next question.", model: "Ah bon ? Génial ! Et qu'est-ce que tu as mangé d'autre ?" },
        { q: "J'ai choisi le Mexique parce que j'adore la culture mexicaine.", en: "This is the answer. Ask the question that gets it.", model: "Pourquoi tu as choisi le Mexique ?" }
      ],
      check: "avoir in every question? A reaction between questions?"
    },
      tef: {
      title: "Simulation d'examen : posez la bonne question",
      seconds: 20,
      questions: [
        { q: "Les sorties ont lieu le samedi et le dimanche.", en: "You call the kayak club. This is the answer. Start politely and ask the question that gets it.", model: "Bonjour monsieur, je vous appelle au sujet de votre annonce. Les sorties ont lieu quels jours ?" },
        { q: "C'est quarante-cinq dollars par personne.", en: "This is the answer. Ask the question that gets it.", model: "C'est combien par personne ?" },
        { q: "Oui, les débutants sont les bienvenus.", en: "This is the answer. Say you have never done kayaking, then ask.", model: "Je n'ai jamais fait de kayak : c'est possible pour moi ?" },
        { q: "Apportez un maillot de bain et de l'eau.", en: "This is the answer. Ask the question that gets it.", model: "Qu'est-ce qu'il faut apporter ?" }
      ],
      check: "vous? A polite start? A different question word each time?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 1 minute chacune",
      seconds: 60,
      questions: [
        { q: "Racontez votre dernier week-end.", en: "Tell your last weekend in time order.", model: "Samedi, d'abord, j'ai fait le ménage. Ensuite, j'ai pris le bus pour le centre-ville et j'ai acheté un cadeau pour ma sœur. Le soir, nous avons dîné ensemble. Dimanche, je n'ai rien fait : j'ai lu et j'ai dormi." },
        { q: "Racontez une journée spéciale : un anniversaire, une fête, un voyage.", en: "Tell a special day: a birthday, a party, a trip.", model: "L'année dernière, pour mon anniversaire, mes amis ont préparé une fête surprise. Ils ont fait un gâteau et ils ont invité ma famille. Nous avons dansé et nous avons beaucoup ri. J'ai adoré cette journée." }
      ],
      check: "Speak for the full minute. Listen back: j'ai /ʒe/ before each verb, and the -é at the end?"
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  sounds: { label: "Présent ou passé ?", rule: "Passé composé = avoir before the verb + -é /e/ at the end: j'ai mangé /ʒe.mɑ̃.ʒe/.", items: [
    { t: "mc", q: "Listen: <button class='play' data-say='Il a parlé.'>Écouter</button>", o: ["present", "past"], a: 1, exp: "<span class='fr'>Il a parlé.</span>" },
    { t: "mc", q: "Listen: <button class='play' data-say='Je travaille.'>Écouter</button>", o: ["present", "past"], a: 0, exp: "<span class='fr'>Je travaille.</span>" },
    { t: "mc", q: "Listen: <button class='play' data-say='Nous avons dansé.'>Écouter</button>", o: ["present", "past"], a: 1, exp: "<span class='fr'>Nous avons dansé.</span>" },
    { t: "mc", q: "Listen: <button class='play' data-say='Elles regardent la télé.'>Écouter</button>", o: ["present", "past"], a: 0, exp: "<span class='fr'>Elles regardent la télé.</span>" } ] },
  pc: { label: "Avoir + participe en -é", rule: "avoir in the present + participle: j'ai parlé, tu as parlé, il a parlé, nous avons parlé, vous avez parlé, ils ont parlé.", items: [
    { t: "mc", q: "<span class='fr'>Ils ___ mangé.</span>", o: ["ont", "sont"], a: 0, exp: "<span class='fr'>ils ont mangé</span>" },
    { t: "mc", q: "<span class='fr'>J'ai ___.</span> (travailler)", o: ["travaillé", "travaille"], a: 0, exp: "<span class='fr'>j'ai travaillé</span>" },
    { t: "type", q: "Passé composé : <span class='fr'>nous (regarder)</span>", a: ["nous avons regardé"], hint: "avons + -é", exp: "<span class='fr'>nous avons regardé</span>" },
    { t: "type", q: "Passé composé : <span class='fr'>elle (appeler)</span>", a: ["elle a appelé"], hint: "a + -é", exp: "<span class='fr'>elle a appelé</span>" } ] },
  irr: { label: "Fait, pris, vu…", rule: "faire → fait, prendre → pris, mettre → mis, dire → dit, écrire → écrit, voir → vu, lire → lu, boire → bu, avoir → eu, être → été, dormir → dormi, finir → fini.", items: [
    { t: "mc", q: "prendre →", o: ["pris", "prendu"], a: 0, exp: "<span class='fr'>pris</span>" },
    { t: "mc", q: "voir →", o: ["vu", "voi"], a: 0, exp: "<span class='fr'>vu</span>" },
    { t: "type", q: "Passé composé : <span class='fr'>je (faire)</span>", a: ["j'ai fait"], hint: "fait", exp: "<span class='fr'>j'ai fait</span>" },
    { t: "type", q: "Passé composé : <span class='fr'>ils (boire)</span>", a: ["ils ont bu"], hint: "bu", exp: "<span class='fr'>ils ont bu</span>" } ] },
  neg: { label: "Je n'ai pas vu", rule: "ne … pas / jamais / rien around avoir: je n'ai pas mangé, il n'a rien fait. un / une / des → de.", items: [
    { t: "mc", q: "I didn't sleep:", o: ["Je n'ai pas dormi.", "Je n'ai dormi pas."], a: 0, exp: "<span class='fr'>Je n'ai pas dormi.</span>" },
    { t: "mc", q: "<span class='fr'>Il n'a pas acheté ___ pain.</span>", o: ["du", "de"], a: 1, exp: "<span class='fr'>pas de pain</span>" },
    { t: "type", q: "Traduisez : <b>I did nothing.</b>", a: ["Je n'ai rien fait."], hint: "rien", exp: "<span class='fr'>Je n'ai rien fait.</span>" },
    { t: "type", q: "Mettez à la forme négative : <span class='fr'>Elle a vu Paul.</span>", a: ["Elle n'a pas vu Paul."], hint: "n'a pas", exp: "<span class='fr'>Elle n'a pas vu Paul.</span>" } ] },
  time: { label: "Hier, d'abord, il y a…", rule: "hier, samedi dernier, la semaine dernière, il y a + time (= ago); d'abord, ensuite, puis, après, enfin.", items: [
    { t: "mc", q: "two days ago", o: ["il y a deux jours", "dans deux jours"], a: 0, exp: "<span class='fr'>il y a deux jours</span>" },
    { t: "mc", q: "finally", o: ["enfin", "d'abord"], a: 0, exp: "<span class='fr'>enfin</span>" },
    { t: "type", q: "Traduisez : <b>last Saturday</b>", a: ["samedi dernier"], hint: "dernier", exp: "<span class='fr'>samedi dernier</span>" },
    { t: "type", q: "Traduisez : <b>yesterday evening</b>", a: ["hier soir"], hint: "hier", exp: "<span class='fr'>hier soir</span>" } ] },
  quest: { label: "Poser des questions au passé", rule: "Tu as pris l'avion ? Qu'est-ce que tu as fait ? Où est-ce que tu as dormi ? Pourquoi tu as choisi … ?", items: [
    { t: "mc", q: "What did you eat?", o: ["Qu'est-ce que tu as mangé ?", "Qu'est-ce que tu mangé ?"], a: 0, exp: "<span class='fr'>Qu'est-ce que tu as mangé ?</span>" },
    { t: "mc", q: "Where did you sleep?", o: ["Où est-ce que tu as dormi ?", "Où tu dormi ?"], a: 0, exp: "<span class='fr'>Où est-ce que tu as dormi ?</span>" },
    { t: "type", q: "Demandez (vous) : <b>What did you do?</b>", a: ["Qu'est-ce que vous avez fait ?"], alt: ["Vous avez fait quoi ?"], hint: "vous avez fait", exp: "<span class='fr'>Qu'est-ce que vous avez fait ?</span>" },
    { t: "type", q: "Demandez (tu) : <b>Did you take the plane?</b>", a: ["Tu as pris l'avion ?"], alt: ["Est-ce que tu as pris l'avion ?", "As-tu pris l'avion ?"], hint: "pris", exp: "<span class='fr'>Tu as pris l'avion ?</span>" } ] }
};

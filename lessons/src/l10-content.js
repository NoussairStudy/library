/* LinguaSolo – Lesson 10 content: avoir faim / soif / froid / mal à, pas de or pas le after a negative; body, health, needs, pharmacy
   (Grammaire progressive débutant, chapters 18 and 20; chapter 19, avoir, only reviewed). Roadmap v4, row 10.
   Markup helpers: <span class="fr">…</span> = French with a sound icon; <button class="play" data-say="…"> = audio without text. */
const LESSON = {
  id: "tcf-s1-l10",
  course: "French & Exam TCF Canada / TEF Canada",
  number: 10,
  total: 100,
  title: "J'ai faim, j'ai mal : la santé",
  subtitle: "Needs and feelings with avoir (faim, soif, froid, peur), j'ai mal à la tête, the body, the pharmacy, and pas de or pas le after a negative",
  short: { s7d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Échauffement", s1: "Les sons", s2: "J'ai faim", s3: "J'ai mal à…", s4: "Pas de ou pas le ?", s5: "Écoute", s6: "TCF tâche 1", s6e: "TEF préparation A", s7: "Lecture", s8: "Défi final", hw: "Travail supplémentaire" },
  canSay: [
    "Say what you need or feel: <span class='fr'>J'ai faim. J'ai froid. J'ai sommeil.</span>",
    "Say where it hurts: <span class='fr'>J'ai mal à la tête et au dos.</span>",
    "Ask at the pharmacy: <span class='fr'>Bonjour, j'ai besoin d'un médicament pour la gorge.</span>",
    "Choose after a negative: <span class='fr'>Je n'ai pas de voiture</span> but <span class='fr'>je n'aime pas le café</span>.",
    "Write a short message to say you are sick."
  ],
  introHtml: { tcf: "<div class='info'>Lesson 10 is about your body and your health. French says many feelings with <b>avoir</b>: <span class='fr'>j'ai faim</span> (I'm hungry), <span class='fr'>j'ai froid</span> (I'm cold), <span class='fr'>j'ai mal à la tête</span> (I have a headache). You also learn when a negative gives <b>pas de</b> and when it keeps <b>pas le</b>.<br><br>First a warm-up on Lesson 9, then one rule at a time with drills, speaking out loud after each rule, a dialogue at the pharmacy, and a TCF Task 1 practice about your health and habits. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>",
    tef: "<div class='info'>Lesson 10 is about your body and your health. French says many feelings with <b>avoir</b>: <span class='fr'>j'ai faim</span> (I'm hungry), <span class='fr'>j'ai froid</span> (I'm cold), <span class='fr'>j'ai mal à la tête</span> (I have a headache). You also learn when a negative gives <b>pas de</b> and when it keeps <b>pas le</b>.<br><br>First a warm-up on Lesson 9, then one rule at a time with drills, speaking out loud after each rule, a phone message from a doctor's office, and a TEF Section A preparation: you phone about a fitness class. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>" },
  aboutHtml: { tcf: "<h3>Why this matters for the TCF</h3><p>Health is a frequent topic of short TCF documents: pharmacy notices, a message to excuse an absence, a dialogue with a pharmacist. In Task 1 the examiner can ask <span class='fr'>Vous êtes sportif ? Vous mangez bien ?</span></p>",
    tef: "<h3>Why this matters for the TEF</h3><p>Answering-machine messages from a doctor or a pharmacy are classic in the TEF listening test. Fitness and sports classes are common Section A adverts. And <span class='fr'>pas de</span> after a negative is checked in the gap-fill texts.</p>" },
  breakHtml: "<div class='info'>Half-time check. Four questions about how you feel. Record, listen to yourself, compare with the model, then <b>record a second time</b>.</div>",
  nextLesson: "Leçon 11 (Révision 2 : les leçons 5 à 10)",
  videos: {},
  stages: [
  /* ===================== WARM-UP: LESSON 9 ===================== */
  {
    id: "s0", part: 1, minutes: 7, title: "Échauffement : rappel de la leçon 9",
    exam: "A few minutes on the last lesson first: avoir is the verb of the day again, after <span class='fr'>il a les yeux bleus</span>.",
    blocks: [
      { t: "teach", html: `<div class="info">A quick warm-up on Lesson 9. Answer fast, and say every answer out loud.</div>
<div class="rule">Hair and eyes with avoir les: <span class="fr">Il a les cheveux courts. Elle a les yeux verts.</span> The body with être: <span class="fr">Il est grand et mince.</span><br>
Before the noun: <span class="fr">une jeune femme</span>, <span class="fr">une belle maison</span>. After: <span class="fr">un homme sympathique</span>.<br>
avoir in the present (Lesson 2): <span class="fr">j'ai, tu as, il a, nous avons, vous avez, ils ont</span>.</div>`},
      { t: "mc", q: "<span class='fr'>Ma fille ___ les cheveux longs.</span>", o: ["est", "a"], a: 1, exp: "Hair uses avoir: <span class='fr'>Ma fille a les cheveux longs.</span>" },
      { t: "mc", q: "a nice young man:", o: ["un jeune homme sympathique", "un homme jeune sympathique", "un sympathique jeune homme"], a: 0, exp: "jeune before, sympathique after." },
      { t: "mc", q: "<span class='fr'>Nous ___ deux enfants.</span>", o: ["avons", "avez", "ont"], a: 0, exp: "avoir with nous: <span class='fr'>nous avons</span>." },
      { t: "type", q: "Traduisez : <b>They (men) have blue eyes.</b>", a: ["Ils ont les yeux bleus."], hint: "ils ont les yeux …", exp: "<span class='fr'>Ils ont les yeux bleus.</span>" },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [
        { cue: "She has short hair.", fr: "Elle a les cheveux courts." },
        { cue: "He is tall and slim.", fr: "Il est grand et mince." },
        { cue: "a beautiful house", fr: "une belle maison" },
        { cue: "What is he like?", fr: "Il est comment ?" },
        { cue: "You (vous) have a big apartment.", fr: "Vous avez un grand appartement." } ] }
    ]
  },
  /* ===================== STAGE 1: SOUNDS ===================== */
  {
    id: "s1", part: 1, minutes: 9, title: "Les sons : j'ai, faim, mal, malade",
    exam: "<span class='fr'>J'ai faim</span> and <span class='fr'>j'ai froid</span> are short and fast. In the listening test, catch the second word: it is the whole meaning.",
    blocks: [
      { t: "teach", topic: "sounds", html: `
<h4>Short words to hear well</h4>
<div class="rule"><table><tr><th>Word</th><th>Sound</th></tr>
<tr><td><span class="fr">j'ai</span></td><td><span class="ipa">/ʒe/</span></td></tr>
<tr><td><span class="fr">faim</span> (hunger)</td><td><span class="ipa">/fɛ̃/</span>, like <span class="fr">fin</span></td></tr>
<tr><td><span class="fr">froid</span> (cold)</td><td><span class="ipa">/fʁwa/</span>: the d is silent</td></tr>
<tr><td><span class="fr">mal</span> (pain)</td><td><span class="ipa">/mal/</span></td></tr>
<tr><td><span class="fr">malade</span> (sick)</td><td><span class="ipa">/ma.lad/</span></td></tr>
<tr><td><span class="fr">la tête</span> (the head)</td><td><span class="ipa">/la.tɛt/</span></td></tr></table></div>
<div class="tip"><span class="fr">faim</span> <span class="ipa">/fɛ̃/</span> is a nasal sound, like <span class="fr">un</span> <span class="ipa">/ɛ̃/</span> (Lesson 1). Don't say the m.</div>`},
      { t: "mc", q: "Listen: <button class='play' data-say='J&#39;ai faim.'>Écouter</button> What is the problem?", o: ["hungry", "cold", "sick"], a: 0, exp: "<span class='fr'>J'ai faim.</span> <span class='ipa'>/ʒe.fɛ̃/</span> = I'm hungry." },
      { t: "mc", q: "Listen: <button class='play' data-say='J&#39;ai froid.'>Écouter</button> What is the problem?", o: ["hungry", "cold", "thirsty"], a: 1, exp: "<span class='fr'>J'ai froid.</span> = I'm cold." },
      { t: "mc", q: "In <span class='fr'>froid</span>, the d is…", o: ["pronounced", "silent"], a: 1, exp: "Silent: <span class='ipa'>/fʁwa/</span>." },
      { t: "oral", kid: "o1", mode: "repeat", title: "Répétez", items: [
        { fr: "J'ai faim. J'ai soif.", en: "I'm hungry. I'm thirsty." },
        { fr: "J'ai froid. J'ai chaud.", en: "I'm cold. I'm hot." },
        { fr: "J'ai mal à la tête.", en: "I have a headache." },
        { fr: "Je suis malade.", en: "I'm sick." },
        { fr: "J'ai sommeil.", en: "I'm sleepy." } ] }
    ]
  },
  /* ===================== STAGE 2: AVOIR FAIM ===================== */
  {
    id: "s2", part: 1, minutes: 15, title: "J'ai faim, j'ai froid : avoir + nom",
    exam: "English says <i>I am hungry</i>; French says <span class='fr'>j'ai faim</span> (I have hunger). <i>Je suis faim</i> is one of the most frequent mistakes examiners hear.",
    blocks: [
      { t: "teach", topic: "needs", html: `
<h4>Feelings and needs with avoir</h4>
<div class="rule">These use <b>avoir</b>, with no article:<br>
<table><tr><th>French</th><th>English</th></tr>
<tr><td><span class="fr">avoir faim</span></td><td>to be hungry</td></tr>
<tr><td><span class="fr">avoir soif</span></td><td>to be thirsty</td></tr>
<tr><td><span class="fr">avoir froid</span></td><td>to be cold</td></tr>
<tr><td><span class="fr">avoir chaud</span></td><td>to be hot</td></tr>
<tr><td><span class="fr">avoir sommeil</span></td><td>to be sleepy</td></tr>
<tr><td><span class="fr">avoir peur</span></td><td>to be afraid</td></tr></table>
<span class="fr">J'ai faim.</span> <span class="fr">Les enfants ont soif.</span> <span class="fr">Tu as froid ?</span></div>
<div class="rule"><b>avoir besoin de</b> (to need) + a noun: <span class="fr">J'ai besoin d'un médicament.</span> (a medicine) <span class="fr">Nous avons besoin d'une voiture.</span></div>
<div class="rule">Negative: <span class="fr">Je n'ai pas faim.</span> <span class="fr">Il n'a pas froid.</span></div>
<div class="mistake">✗ <i>Je suis faim.</i> → ✓ <span class="fr">J'ai faim.</span> ✗ <i>Je suis froid.</i> → ✓ <span class="fr">J'ai froid.</span></div>`},
      { t: "mc", topic: "needs", q: "I'm thirsty:", o: ["Je suis soif.", "J'ai soif.", "J'ai la soif."], a: 1, exp: "avoir, no article: <span class='fr'>J'ai soif.</span>" },
      { t: "mc", topic: "needs", q: "<span class='fr'>Les enfants ___ sommeil.</span>", o: ["sont", "ont", "a"], a: 1, exp: "avoir with ils: <span class='fr'>ont</span>." },
      { t: "mc", topic: "needs", q: "<span class='fr'>J'ai peur</span> means…", o: ["I'm afraid.", "I'm tired.", "I'm hungry."], a: 0, exp: "<span class='fr'>avoir peur</span> = to be afraid." },
      { t: "mc", topic: "needs", q: "In winter in Montréal, you often say…", o: ["J'ai chaud.", "J'ai froid."], a: 1, exp: "<span class='fr'>J'ai froid.</span>" },
      { t: "type", topic: "needs", q: "Traduisez : <b>I'm hungry.</b>", a: ["J'ai faim."], hint: "avoir", exp: "<span class='fr'>J'ai faim.</span>" },
      { t: "type", topic: "needs", q: "Traduisez : <b>Are you (vous) cold?</b>", a: ["Vous avez froid ?"], alt: ["Avez-vous froid ?", "Est-ce que vous avez froid ?"], hint: "vous avez …", exp: "<span class='fr'>Vous avez froid ?</span>" },
      { t: "type", topic: "needs", q: "Mettez à la forme négative : <span class='fr'>Nous avons faim.</span>", a: ["Nous n'avons pas faim."], hint: "n' before avons", exp: "<span class='fr'>Nous n'avons pas faim.</span>" },
      { t: "gaps", topic: "needs", q: "Complétez avec avoir :", text: "Ma fille ___ soif et mes fils ___ faim. Et toi, tu ___ chaud ?", a: [["a"], ["ont"], ["as"]], hint: "elle / ils / tu", exp: "Gap 1: elle: <span class='fr'>a</span>. Gap 2: ils: <span class='fr'>ont</span>. Gap 3: tu: <span class='fr'>as</span>." },
      { t: "type", topic: "needs", q: "Traduisez : <b>I need a medicine.</b>", a: ["J'ai besoin d'un médicament."], hint: "avoir besoin de + un", exp: "<span class='fr'>J'ai besoin d'un médicament.</span> de + un = d'un." },
      { t: "order", topic: "needs", q: "Construisez : <b>My son is afraid of dogs.</b>", w: ["Mon", "fils", "a", "peur", "des", "chiens."], exp: "<span class='fr'>Mon fils a peur des chiens.</span> peur de + les = des (Lesson 7)." },
      { t: "oral", kid: "o2", mode: "cue", title: "Dites-le en français", items: [
        { cue: "I'm hungry.", fr: "J'ai faim." },
        { cue: "I'm thirsty.", fr: "J'ai soif." },
        { cue: "Are you (tu) cold?", fr: "Tu as froid ?" },
        { cue: "The children are sleepy.", fr: "Les enfants ont sommeil." },
        { cue: "I'm not hot.", fr: "Je n'ai pas chaud." },
        { cue: "We need a car.", fr: "Nous avons besoin d'une voiture." } ] }
    ]
  },
  /* ===================== STAGE 3: AVOIR MAL À ===================== */
  {
    id: "s3", part: 1, minutes: 16, title: "J'ai mal à la tête : le corps et la santé",
    exam: "<span class='fr'>J'ai mal au dos</span> uses à + le = au from Lesson 7. A pharmacist in a dialogue, a sick note, a Task 1 answer: au, à la, aux come back every time.",
    blocks: [
      { t: "teach", topic: "body", html: `
<h4>The body</h4>
<table><tr><th>Masculine</th><th>Feminine</th></tr>
<tr><td><span class="fr">le dos</span> (the back)</td><td><span class="fr">la tête</span> (the head)</td></tr>
<tr><td><span class="fr">le ventre</span> (the belly, the stomach)</td><td><span class="fr">la gorge</span> (the throat)</td></tr>
<tr><td><span class="fr">le bras</span> (the arm)</td><td><span class="fr">la jambe</span> (the leg)</td></tr>
<tr><td><span class="fr">le pied</span> (the foot)</td><td><span class="fr">la main</span> (the hand)</td></tr>
<tr><td>plural: <span class="fr">les dents</span> (the teeth), <span class="fr">les yeux</span> (Lesson 9)</td><td><span class="fr">l'oreille</span> (the ear)</td></tr></table>
<h4>Where it hurts: avoir mal à</h4>
<div class="rule"><span class="fr">avoir mal à</span> + the body part, and à joins le and les (Lesson 7):<br>
<span class="fr">J'ai mal à la tête.</span> (I have a headache.) <span class="fr">J'ai mal au dos.</span> (à + le) <span class="fr">J'ai mal aux dents.</span> (à + les) <span class="fr">J'ai mal à l'oreille.</span></div>
<div class="rule">Other health words:<br>
<span class="fr">Je suis malade.</span> (I'm sick.) <span class="fr">Je suis fatigué / fatiguée.</span> (Lesson 1)<br>
<span class="fr">J'ai un rhume.</span> (I have a cold.) <span class="fr">J'ai la grippe.</span> (I have the flu.)<br>
<span class="fr">un médicament</span> (a medicine), <span class="fr">le médecin</span> (the doctor, Lesson 5), <span class="fr">le pharmacien / la pharmacienne</span>.</div>
<div class="mistake">✗ <i>J'ai mal à le dos.</i> → ✓ <span class="fr">J'ai mal au dos.</span> ✗ <i>Ma tête a mal.</i> → ✓ <span class="fr">J'ai mal à la tête.</span></div>`},
      { t: "mc", topic: "body", q: "<span class='fr'>la gorge</span> is…", o: ["the throat", "the belly", "the back"], a: 0, exp: "<span class='fr'>la gorge</span> = the throat." },
      { t: "mc", topic: "body", q: "The leg:", o: ["le bras", "la jambe", "le pied"], a: 1, exp: "<span class='fr'>la jambe</span>. le bras = the arm, le pied = the foot." },
      { t: "mc", topic: "mal", q: "<span class='fr'>J'ai mal ___ ventre.</span>", o: ["à le", "au", "à la"], a: 1, exp: "ventre is masculine: à + le = <span class='fr'>au ventre</span>." },
      { t: "mc", topic: "mal", q: "<span class='fr'>Il a mal ___ dents.</span>", o: ["au", "aux", "à les"], a: 1, exp: "Plural: à + les = <span class='fr'>aux dents</span>." },
      { t: "mc", topic: "mal", q: "<span class='fr'>Elle a mal ___ gorge.</span>", o: ["à la", "au", "aux"], a: 0, exp: "gorge is feminine: <span class='fr'>à la gorge</span>." },
      { t: "type", topic: "mal", q: "Traduisez : <b>I have a headache.</b>", a: ["J'ai mal à la tête."], hint: "avoir mal à la …", exp: "<span class='fr'>J'ai mal à la tête.</span>" },
      { t: "type", topic: "mal", q: "Traduisez : <b>My back hurts.</b>", a: ["J'ai mal au dos."], hint: "j'ai mal au …", exp: "<span class='fr'>J'ai mal au dos.</span> French says: I have pain at the back." },
      { t: "type", topic: "mal", q: "Traduisez : <b>She has a sore ear.</b>", a: ["Elle a mal à l'oreille."], hint: "à l'", exp: "<span class='fr'>Elle a mal à l'oreille.</span>" },
      { t: "gaps", topic: "mal", q: "Complétez avec au, à la, à l' ou aux :", text: "J'ai mal ___ jambe, ___ pieds et ___ bras.", a: [["à la"], ["aux"], ["au"]], hint: "jambe / pieds / bras", exp: "Gap 1: feminine: <span class='fr'>à la jambe</span>. Gap 2: plural: <span class='fr'>aux pieds</span>. Gap 3: masculine: <span class='fr'>au bras</span>." },
      { t: "type", topic: "body", q: "Traduisez : <b>I'm sick and I have a cold.</b>", a: ["Je suis malade et j'ai un rhume."], hint: "être malade, avoir un rhume", exp: "<span class='fr'>Je suis malade et j'ai un rhume.</span>" },
      { t: "order", topic: "mal", q: "Construisez : <b>My son has a stomach ache and he is tired.</b>", w: ["Mon", "fils", "a", "mal", "au", "ventre", "et", "il", "est", "fatigué."], exp: "<span class='fr'>Mon fils a mal au ventre et il est fatigué.</span>" },
      { t: "oral", kid: "o3", mode: "cue", title: "Dites-le en français", items: [
        { cue: "I have a headache.", fr: "J'ai mal à la tête." },
        { cue: "My back hurts.", fr: "J'ai mal au dos." },
        { cue: "I have toothache.", fr: "J'ai mal aux dents." },
        { cue: "She has a sore throat.", fr: "Elle a mal à la gorge." },
        { cue: "I'm sick.", fr: "Je suis malade." },
        { cue: "I have the flu.", fr: "J'ai la grippe." } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : comment ça va ?", isBreak: true },
  /* ===================== STAGE 4: PAS DE OR PAS LE ===================== */
  {
    id: "s4", part: 2, minutes: 15, title: "Pas de ou pas le ? Après une négation",
    exam: "In the TEF gap-fill texts and in your own writing, <span class='fr'>pas de</span> or <span class='fr'>pas le</span> is a classic trap. One rule decides it.",
    blocks: [
      { t: "teach", topic: "neg", html: `
<h4>After ne … pas: un, une, des change; le, la, les stay</h4>
<div class="rule"><b>un, une, des</b> become <b>de</b> (d') after a negative (Lesson 2):<br>
<span class="fr">J'ai une voiture.</span> → <span class="fr">Je n'ai pas de voiture.</span><br>
<span class="fr">Il y a des médicaments.</span> → <span class="fr">Il n'y a pas de médicaments.</span><br>
<span class="fr">J'ai un rhume.</span> → <span class="fr">Je n'ai pas de rhume.</span></div>
<div class="rule"><b>le, la, les</b> do <b>not</b> change:<br>
<span class="fr">J'aime le café.</span> → <span class="fr">Je n'aime pas le café.</span><br>
<span class="fr">C'est la pharmacie.</span> → <span class="fr">Ce n'est pas la pharmacie.</span><br>
<span class="fr">Je cherche les clés.</span> → <span class="fr">Je ne cherche pas les clés.</span></div>
<div class="rule"><b>After être, nothing changes:</b> <span class="fr">C'est un médecin.</span> → <span class="fr">Ce n'est pas un médecin.</span></div>
<div class="tip">A quick test: is it <b>un / une / des</b> in the positive sentence? Then the negative has <b>de</b> (except after être). Is it <b>le / la / les</b>? Then keep it.</div>
<div class="mistake">✗ <i>Je n'ai pas une voiture.</i> → ✓ <span class="fr">Je n'ai pas de voiture.</span> ✗ <i>Je n'aime pas de café.</i> → ✓ <span class="fr">Je n'aime pas le café.</span></div>`},
      { t: "mc", topic: "neg", q: "<span class='fr'>Je n'ai pas ___ médicament.</span>", o: ["un", "de", "le"], a: 1, exp: "un becomes de after a negative: <span class='fr'>pas de médicament</span>." },
      { t: "mc", topic: "neg", q: "<span class='fr'>Je n'aime pas ___ sport.</span>", o: ["de", "le", "du"], a: 1, exp: "le stays: <span class='fr'>Je n'aime pas le sport.</span>" },
      { t: "mc", topic: "neg", q: "<span class='fr'>Il n'y a pas ___ pharmacie dans ma rue.</span>", o: ["une", "de", "la"], a: 1, exp: "il y a une → <span class='fr'>il n'y a pas de pharmacie</span>." },
      { t: "mc", topic: "neg", q: "<span class='fr'>Ce n'est pas ___ hôpital.</span>", o: ["d'", "un", "l'"], a: 1, exp: "After être nothing changes: <span class='fr'>Ce n'est pas un hôpital.</span>" },
      { t: "mc", topic: "neg", q: "<span class='fr'>Nous n'avons pas ___ enfants.</span>", o: ["des", "d'", "les"], a: 1, exp: "des → de, and d' before a vowel: <span class='fr'>pas d'enfants</span>." },
      { t: "mc", topic: "neg", q: "<span class='fr'>Elle ne déteste pas ___ hiver.</span>", o: ["d'", "l'"], a: 1, exp: "le stays (l' before a vowel): <span class='fr'>l'hiver</span>." },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>J'ai un rhume.</span>", a: ["Je n'ai pas de rhume."], hint: "un → de", exp: "<span class='fr'>Je n'ai pas de rhume.</span>" },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>J'aime la pluie.</span>", a: ["Je n'aime pas la pluie."], hint: "la stays", exp: "<span class='fr'>Je n'aime pas la pluie.</span>" },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>Il y a des médecins.</span>", a: ["Il n'y a pas de médecins."], hint: "des → de", exp: "<span class='fr'>Il n'y a pas de médecins.</span>" },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>C'est une pharmacie.</span>", a: ["Ce n'est pas une pharmacie."], hint: "after être: no change", exp: "<span class='fr'>Ce n'est pas une pharmacie.</span>" },
      { t: "gaps", topic: "neg", q: "Complétez avec de, d', le, la ou l' :", text: "Je n'ai pas ___ voiture et je n'aime pas ___ métro, alors je marche !", a: [["de"], ["le"]], hint: "une voiture → ? / le métro → ?", exp: "Gap 1: une → de: <span class='fr'>pas de voiture</span>. Gap 2: le stays: <span class='fr'>pas le métro</span>. alors = so." },
      { t: "gaps", topic: "neg", q: "Complétez :", text: "Il n'y a pas ___ médicaments à la maison, et ce n'est pas ___ week-end : la pharmacie est ouverte.", a: [["de"], ["le"]], hint: "des → ? / le week-end", exp: "Gap 1: des → de: <span class='fr'>pas de médicaments</span>. Gap 2: le stays: <span class='fr'>ce n'est pas le week-end</span>." },
      { t: "type", topic: "neg", q: "Traduisez : <b>I don't have a headache, but I'm tired.</b>", a: ["Je n'ai pas mal à la tête, mais je suis fatigué."], alt: ["Je n'ai pas mal à la tête, mais je suis fatiguée.", "Je n'ai pas mal à la tête mais je suis fatigué.", "Je n'ai pas mal à la tête mais je suis fatiguée."], hint: "avoir mal à: no article change", exp: "<span class='fr'>Je n'ai pas mal à la tête, mais je suis fatigué.</span>" },
      { t: "oral", kid: "o4", mode: "cue", title: "Pas de ou pas le ? Réponse rapide", items: [
        { cue: "I don't have a car.", fr: "Je n'ai pas de voiture." },
        { cue: "I don't like coffee.", fr: "Je n'aime pas le café." },
        { cue: "There is no pharmacy.", fr: "Il n'y a pas de pharmacie." },
        { cue: "It's not the hospital.", fr: "Ce n'est pas l'hôpital." },
        { cue: "We don't have children.", fr: "Nous n'avons pas d'enfants." },
        { cue: "I don't have a cold.", fr: "Je n'ai pas de rhume." } ] }
    ]
  },
  /* ===================== STAGE 5: LISTENING ===================== */
  {
    id: "s5", part: 2, minutes: 12, title: { tcf: "TCF, compréhension orale : à la pharmacie", tef: "TEF, compréhension orale : un message du médecin" },
    exam: { tcf: "Dialogues at the pharmacy or at the doctor's are common in the TCF listening test. Each recording plays <b>only once</b>, and the question comes <b>after</b> it. Press Écouter <b>before</b> you read the questions, listen once, then answer.", tef: "Answering-machine messages from a doctor's office are classic in the TEF listening test. Read the questions first: they tell you what to listen for (a day, a place, what to do)." },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> The listening test (39 questions, 35 minutes) starts with short everyday dialogues on familiar topics. Each recording plays <b>once</b>, then you see the question and choose one answer. This dialogue trains exactly that.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> The listening test (40 questions, 40 minutes) has short conversations, then announcements and phone messages. Each recording plays <b>once</b>, and you read the questions <b>before</b> it starts. This message trains exactly that.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> at the pharmacy, someone says where it hurts, then gets advice.</li><li><b>During:</b> listen for <i>j'ai mal à…</i>, the body part, and <i>ne … pas</i>.</li><li><b>After:</b> the question appears only now. Answer at once: your first idea is usually right.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale (message).</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the questions and underline the key word: <i>quand, où, qui</i>.</li><li><b>During:</b> a phone message always gives: who is speaking, what is open or closed, what you can do. Listen for those.</li><li><b>After:</b> answer at once and go to the next question.</li></ol></div>" } },
      { t: "listen", id: "d1", exam: "tcf", title: "Aditi à la pharmacie",
        intro: "Aditi asks the pharmacist for help. New words: <span class='fr'>depuis hier</span> = since yesterday, <span class='fr'>ce soir</span> = this evening, <span class='fr'>voici</span> = here is, <span class='fr'>le repos</span> = rest, <span class='fr'>rester</span> = to stay.",
        lines: [
          { who: "Le pharmacien", v: "m", fr: "Bonjour madame. Je peux vous aider ?" },
          { who: "Aditi", v: "f", fr: "Bonjour monsieur. J'ai mal à la gorge et j'ai mal à la tête depuis hier." },
          { who: "Le pharmacien", v: "m", fr: "Vous avez froid ? Vous avez chaud ?" },
          { who: "Aditi", v: "f", fr: "Non, je n'ai pas de fièvre, mais je suis très fatiguée." },
          { who: "Le pharmacien", v: "m", fr: "C'est un rhume. Voici un médicament pour la gorge. Un le matin et un le soir." },
          { who: "Aditi", v: "f", fr: "Merci. Et pour la tête ?" },
          { who: "Le pharmacien", v: "m", fr: "Vous avez besoin de repos. Vous restez à la maison ce soir." },
          { who: "Aditi", v: "f", fr: "D'accord. Je ne travaille pas demain, c'est bien." }
        ] },
      { t: "listen", id: "d2", exam: "tef", title: "Un message sur le répondeur du cabinet médical",
        intro: "You phone a doctor's office and hear this message. New words: <span class='fr'>le cabinet médical</span> = the doctor's office, <span class='fr'>aujourd'hui</span> = today (Lesson 1), <span class='fr'>demain</span> = tomorrow, <span class='fr'>un rendez-vous</span> = an appointment, <span class='fr'>urgent</span> = urgent, <span class='fr'>si</span> = if.",
        lines: [
          { who: "Répondeur", v: "f", fr: "Bonjour, vous êtes au cabinet médical du docteur Haddad." },
          { who: "Répondeur", v: "f", fr: "Aujourd'hui, samedi, le cabinet est fermé." },
          { who: "Répondeur", v: "f", fr: "Demain, dimanche, le cabinet est fermé aussi." },
          { who: "Répondeur", v: "f", fr: "Pour un rendez-vous, vous appelez le matin, du lundi au vendredi." },
          { who: "Répondeur", v: "f", fr: "Si c'est urgent, vous appelez l'hôpital Sainte-Marie, à côté de la gare." },
          { who: "Répondeur", v: "f", fr: "Pour les médicaments, la pharmacie du parc est ouverte le dimanche. Merci et au revoir." }
        ] },
      { t: "mc", kid: "lt1", exam: "tcf", topic: "listening", q: "Aditi a mal…", o: ["au dos et au ventre", "à la gorge et à la tête", "aux dents"], a: 1, exp: "<span class='fr'>J'ai mal à la gorge et j'ai mal à la tête depuis hier.</span>" },
      { t: "mc", kid: "lt2", exam: "tcf", topic: "listening", q: "Aditi dit :", o: ["Je n'ai pas de fièvre.", "J'ai chaud."], a: 0, exp: "<span class='fr'>Non, je n'ai pas de fièvre.</span> la fièvre = fever." },
      { t: "mc", kid: "lt3", exam: "tcf", topic: "listening", q: "Selon le pharmacien, c'est…", o: ["la grippe", "un rhume", "rien"], a: 1, exp: "<span class='fr'>C'est un rhume.</span>" },
      { t: "mc", kid: "lt4", exam: "tcf", topic: "listening", q: "Le médicament, c'est…", o: ["un le matin et un le soir", "deux le matin", "un le midi"], a: 0, exp: "<span class='fr'>Un le matin et un le soir.</span>" },
      { t: "mc", kid: "lt5", exam: "tcf", topic: "listening", q: "Vrai ou faux : Aditi travaille demain.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>Je ne travaille pas demain.</span>" },
      { t: "mc", kid: "le1", exam: "tef", topic: "listening", q: "Le message est…", o: ["du cabinet médical", "de la pharmacie", "de l'hôpital"], a: 0, exp: "<span class='fr'>vous êtes au cabinet médical du docteur Haddad</span>" },
      { t: "mc", kid: "le2", exam: "tef", topic: "listening", q: "Le cabinet est fermé…", o: ["samedi et dimanche", "seulement samedi", "le lundi"], a: 0, exp: "<span class='fr'>Aujourd'hui, samedi, le cabinet est fermé. Demain, dimanche, le cabinet est fermé aussi.</span>" },
      { t: "mc", kid: "le3", exam: "tef", topic: "listening", q: "Pour un rendez-vous, on appelle…", o: ["le soir", "le matin, du lundi au vendredi", "le dimanche"], a: 1, exp: "<span class='fr'>vous appelez le matin, du lundi au vendredi</span>. lundi = Monday, vendredi = Friday." },
      { t: "mc", kid: "le4", exam: "tef", topic: "listening", q: "L'hôpital Sainte-Marie est…", o: ["à côté de la gare", "en face du parc", "près de la mairie"], a: 0, exp: "<span class='fr'>l'hôpital Sainte-Marie, à côté de la gare</span>" },
      { t: "mc", kid: "le5", exam: "tef", topic: "listening", q: "Vrai ou faux : la pharmacie du parc est ouverte le dimanche.", o: ["Vrai", "Faux"], a: 0, exp: "Vrai: <span class='fr'>la pharmacie du parc est ouverte le dimanche</span>." },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='J&#39;ai mal à la gorge.'>Écouter</button>", a: ["J'ai mal à la gorge."], hint: "avoir mal à la …", exp: "<span class='fr'>J'ai mal à la gorge.</span>" },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Je n&#39;ai pas de fièvre.'>Écouter</button>", a: ["Je n'ai pas de fièvre."], hint: "pas de", exp: "<span class='fr'>Je n'ai pas de fièvre.</span>" },
      { t: "oral", kid: "o5", exam: "tcf", mode: "shadow", title: "Écho et shadowing sur le dialogue", line: "d1" },
      { t: "oral", kid: "o5e", exam: "tef", mode: "shadow", title: "Écho et shadowing sur le message", line: "d2" }
    ]
  },
  /* ===================== STAGE 6: TCF TASK 1 ===================== */
  {
    id: "s6", exam_only: "tcf", part: 2, minutes: 14, tcf: true, title: "TCF, tâche 1 : votre santé et vos habitudes",
    exam: "The examiner may ask <span class='fr'>Vous êtes sportif ?</span> or <span class='fr'>Vous mangez bien ?</span> Answer in three steps with what you do and don't do.",
    blocks: [
      { t: "teach", html: `
<h4>Parler de ses habitudes en trois étapes</h4>
<div class="rule">1. Food and sleep: <span class="fr">Je mange bien : des fruits et des légumes.</span> (fruits and vegetables) <span class="fr">Je me couche tôt.</span><br>
2. Sport: <span class="fr">Je joue au football le samedi.</span> <span class="fr">Je marche beaucoup.</span> (marcher = to walk)<br>
3. Health, with a negative: <span class="fr">Je ne fume pas.</span> (fumer = to smoke) <span class="fr">Je suis rarement malade.</span> (rarement = rarely)</div>
<div class="model"><span class="fr">Je mange bien : des légumes et des fruits, mais je n'aime pas le sucre. Je me couche tôt, parce que je commence le travail à l'hôpital le matin. Le week-end, je joue au tennis avec mon frère et je marche beaucoup. Je ne fume pas. En hiver, j'ai souvent un rhume, mais je suis rarement malade.</span></div>
<div class="tcf"><span class="fr">souvent</span> = often, <span class="fr">rarement</span> = rarely, <span class="fr">le sucre</span> = sugar.</div>`},
      { t: "teach", kid: "st1", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1.</b> Answer every question in <b>two sentences</b>: the answer, then one detail. Never one word. A negative and a reason with <span class=\"fr\">parce que</span> make your answer richer. If you don't understand: <span class=\"fr\">Pardon ? Vous pouvez répéter, s'il vous plaît ?</span></div><div class=\"rule\"><b>Modèle à réutiliser</b> (change the words in … for your own):<ul style=\"margin:4px 0\"><li><span class=\"fr\">Je mange bien : des …, mais je n'aime pas le …</span></li><li><span class=\"fr\">Je me couche tôt / tard, parce que …</span></li><li><span class=\"fr\">Le week-end, je joue au … / je marche beaucoup.</span></li><li><span class=\"fr\">Je suis souvent / rarement malade.</span></li></ul></div>" },
      { t: "mc", topic: "neg", q: "<span class='fr'>Vous êtes sportif ?</span> Best answer:", o: ["Non.", "Non, je ne suis pas très sportif, mais je marche beaucoup.", "Non, je n'ai pas de sportif."], a: 1, exp: "A full answer with a detail. sportif is an adjective after être: no de." },
      { t: "type", topic: "needs", q: "Répondez (you go to bed late) : <span class='fr'>Vous vous couchez tôt ?</span>", a: ["Non, je me couche tard."], alt: ["Non, je ne me couche pas tôt, je me couche tard.", "Non, je me couche tard le soir."], hint: "je me couche tard", exp: "<span class='fr'>Non, je me couche tard.</span> (Lesson 3)" },
      { t: "order", topic: "neg", q: "Construisez : <b>I eat well, but I don't like sugar.</b>", w: ["Je", "mange", "bien,", "mais", "je", "n'aime", "pas", "le", "sucre."], exp: "<span class='fr'>Je mange bien, mais je n'aime pas le sucre.</span> le stays after the negative." },
      { t: "oral", kid: "o6", mode: "talk", questions: ["<span class=\"fr\">Vous mangez bien ?</span>", "<span class=\"fr\">Vous êtes sportif ? Vous êtes sportive ?</span>", "<span class=\"fr\">Vous vous couchez tôt ?</span>", "<span class=\"fr\">Vous êtes souvent malade ?</span>"], title: "Votre santé et vos habitudes, 3 fois", prompt: "Parlez-moi de vos habitudes : la nourriture, le sport, le sommeil.", rounds: [60, 45, 35], check: "Three steps? One negative with the right article (pas de / pas le)? One reason with parce que? Fix one thing and go again.", model: "Je mange bien, mais je n'aime pas le sucre. Je me couche tôt, parce que je commence le travail le matin. Le week-end, je joue au tennis et je marche beaucoup. Je ne fume pas et je suis rarement malade." },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 6 (TEF): SECTION A PREPARATION ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 14, tcf: true, title: "TEF, préparation à la section A : appeler pour un cours de gym",
    exam: "Fitness and sports classes are common Section A adverts. This is still a preparation step: you ask 3 to 5 short questions with help.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Cours de gym douce pour adultes, le samedi matin, au centre sportif Laurier.</span> <span class="fr">Pour le dos et pour être en forme !</span> <span class="fr">Contact : Karine.</span></p></div>
<p class="small">la gym douce = gentle exercise, des adultes = adults, être en forme = to be fit.</p>
<div class="info">In the real TEF, you phone the person in the advert; the examiner plays Karine. You have 5 minutes to get information. Today is a <b>preparation step</b>: 3 to 5 short questions.</div>
<h4>Vos questions</h4>
<div class="rule"><span class="fr">Bonjour madame, je vous appelle pour le cours de gym.</span><br>
For you: <span class="fr">C'est pour les débutants ?</span> (débutant = beginner) <span class="fr">J'ai mal au dos : c'est possible ?</span><br>
Details from the ad (le / la / les): <span class="fr">Le cours est difficile ?</span> <span class="fr">Le centre sportif est où ?</span><br>
New things (un / une / des): <span class="fr">Il y a des cours le soir ?</span> <span class="fr">Il y a un parking ?</span></div>
<div class="tcf">Say your situation in one sentence, then ask: <span class="fr">J'ai mal au dos. Le cours est difficile ?</span> The examiner answers more, and you get more information.</div>`},
      { t: "teach", kid: "sta", html: "<div class=\"tcf\"><b>Stratégie TEF, section A.</b><ol style=\"margin:4px 0\"><li>Read the ad and plan <b>one question per piece of information</b> in it.</li><li>Ask one short question, listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then ask the next one.</li><li>Today: 3 to 5 questions. In later lessons you go up to about 10.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li>To start: <span class=\"fr\">Bonjour madame / monsieur, je vous appelle pour l'annonce.</span></li><li>To ask: <span class=\"fr\">C'est pour … ?</span> / <span class=\"fr\">Il y a des … ?</span></li><li>To finish: <span class=\"fr\">Merci beaucoup, au revoir !</span></li></ul></div>" },
      { t: "mc", topic: "neg", q: "Karine says: <span class='fr'>Non, il n'y a pas ___ cours le soir.</span>", o: ["de", "des", "les"], a: 0, exp: "des → de after a negative: <span class='fr'>pas de cours</span>." },
      { t: "type", topic: "needs", q: "Posez la question : <b>Is it for beginners?</b>", a: ["C'est pour les débutants ?"], alt: ["Est-ce que c'est pour les débutants ?"], hint: "c'est pour les …", exp: "<span class='fr'>C'est pour les débutants ?</span>" },
      { t: "type", topic: "mal", q: "Dites : <b>My back hurts. Is the class difficult?</b>", a: ["J'ai mal au dos. Le cours est difficile ?"], alt: ["J'ai mal au dos. Est-ce que le cours est difficile ?"], hint: "j'ai mal au …", exp: "<span class='fr'>J'ai mal au dos. Le cours est difficile ?</span>" },
      { t: "order", topic: "neg", q: "Construisez : <b>Are there classes in the evening?</b>", w: ["Il", "y", "a", "des", "cours", "le", "soir ?"], exp: "<span class='fr'>Il y a des cours le soir ?</span>" },
      { t: "oral", kid: "o6e", mode: "talk", title: "Votre appel, 3 fois", prompt: "Vous appelez Karine : dites bonjour, puis posez quatre questions sur le cours de gym.", rounds: [50, 40, 30], check: "A polite start? One sentence about you (j'ai mal au dos)? le for what is in the ad, des for new things? Voice going up?", model: "Bonjour madame, je vous appelle pour le cours de gym. C'est pour les débutants ? J'ai mal au dos : le cours est difficile ? Le centre sportif est où ? Il y a des cours le soir ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 7: READING ===================== */
  {
    id: "s7", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : le message de Tomás", tef: "TEF, compréhension écrite : le message de Tomás" },
    exam: { tcf: "In TCF reading, short messages test details: read each question, then find the one sentence that answers it.", tef: "In TEF reading, short messages test details: read each question, then find the one sentence that answers it." },
    blocks: [
      { t: "teach", html: `
<p>Tomás writes to his French teacher.</p><div class="tip">New words: <span class="fr">absent</span> = absent, <span class="fr">désolé</span> = sorry, <span class="fr">demain</span> = tomorrow, <span class="fr">je reste</span> = I stay, <span class="fr">les devoirs</span> = the homework, <span class="fr">à jeudi</span> = see you Thursday.</div>
<div class="reading">
<p><span class="fr">Bonjour Madame Leroy,</span></p>
<p><span class="fr">Je suis désolé, je suis absent au cours de français aujourd'hui. Je suis malade : j'ai la grippe.</span></p>
<p><span class="fr">J'ai mal à la tête, j'ai mal aux jambes et j'ai froid. Je n'ai pas faim.</span></p>
<p><span class="fr">Je reste à la maison aujourd'hui et demain. Ma sœur est dans mon cours : elle a les devoirs pour moi.</span></p>
<p><span class="fr">Merci et à jeudi, Tomás</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "Tomás écrit à…", o: ["son médecin", "sa professeure", "sa sœur"], a: 1, exp: "<span class='fr'>Bonjour Madame Leroy … au cours de français</span>: his French teacher." },
      { t: "mc", topic: "reading", q: "Tomás a…", o: ["un rhume", "la grippe", "mal au dos"], a: 1, exp: "<span class='fr'>Je suis malade : j'ai la grippe.</span>" },
      { t: "mc", topic: "reading", q: "Il a mal…", o: ["à la tête et aux jambes", "à la gorge et aux dents", "au ventre"], a: 0, exp: "<span class='fr'>J'ai mal à la tête, j'ai mal aux jambes.</span>" },
      { t: "mc", topic: "reading", q: "Vrai ou faux : Tomás a faim.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>Je n'ai pas faim.</span>" },
      { t: "mc", topic: "reading", q: "Qui a les devoirs pour Tomás ?", o: ["sa sœur", "Madame Leroy", "son frère"], a: 0, exp: "<span class='fr'>Ma sœur … a les devoirs pour moi.</span> les devoirs = the homework." },
      { t: "type", topic: "reading", q: "Imaginez que vous êtes Tomás (relisez son message). Répondez à sa place : <span class='fr'>Vous avez mal où ?</span>", a: ["J'ai mal à la tête et aux jambes."], alt: ["J'ai mal à la tête et j'ai mal aux jambes.", "J'ai mal à la tête, j'ai mal aux jambes."], hint: "j'ai mal à la … et aux …", exp: "<span class='fr'>J'ai mal à la tête et aux jambes.</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s7d", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : un avis de la pharmacie", tef: "TEF, compréhension écrite : le dépliant d'une pharmacie" },
    exam: { tcf: "The TCF reading test (39 questions, 60 minutes) starts with very simple messages and notices, then ads, menus and timetables. For each question, one answer is correct.", tef: "The TEF reading test (40 questions, 60 minutes) starts with everyday documents: flyers, notices, small ads. Read the questions first, then find the answer in the document." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez l'avis.</p><div class=\"info\"><b>Format TCF.</b> Notices like this one come early in the reading test. Read the question, then find the sentence that answers it.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">un vaccin</span> = a vaccine, <span class=\"fr\">la grippe</span> = the flu, <span class=\"fr\">gratuit</span> = free (Lesson 3), <span class=\"fr\">contre</span> = against, <span class=\"fr\">les personnes âgées</span> = older people, <span class=\"fr\">un avis</span> = a notice.</div><div class=\"reading\"><p><b>Pharmacie Lavoie : avis aux clients</b></p><p><span class=\"fr\">Le vaccin contre la grippe est gratuit pour les enfants et pour les personnes âgées.</span></p><p><span class=\"fr\">Le dimanche, la pharmacie est ouverte le matin, mais le soir, elle est fermée.</span></p><p><span class=\"fr\">Il n'y a pas de parking à côté de la pharmacie : le parking est en face de la banque.</span></p></div>", tef: "<p>Lisez le dépliant.</p><div class=\"info\"><b>Format TEF.</b> Flyers like this one come early in the reading test. Read the question, then find its key word in the flyer.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">un conseil</span> = a piece of advice, <span class=\"fr\">l'hiver</span> = winter (Lesson 6), <span class=\"fr\">nos</span> = our (Lesson 8), <span class=\"fr\">un pull</span> = a sweater.</div><div class=\"reading\"><p><b>Pharmacie du Parc : nos conseils pour l'hiver</b></p><p><span class=\"fr\">Vous avez froid ? Un bon manteau et un pull !</span></p><p><span class=\"fr\">Vous avez mal à la gorge ? Votre pharmacien a un médicament pour vous.</span></p><p><span class=\"fr\">Vous êtes fatigué ? Vous avez besoin de repos : vous vous couchez tôt.</span> <span class=\"fr\">La pharmacie est ouverte le dimanche, en face du parc.</span></p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Read the <b>question</b> first.</li><li>Find its key word in the text: a day, a person, <i>gratuit, ouvert, fermé</i>.</li><li>Read only that sentence again, then choose. Watch <i>mais</i>: it often changes the answer.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Look at the <b>type</b> of document (flyer, notice, ad): it tells you what it is for.</li><li>A flyer with advice: each question (<i>Vous avez froid ?</i>) is followed by its advice. Match the problem with the advice.</li><li>Read the question, find its key word, read that sentence again.</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "Le vaccin est gratuit pour…", o: ["tout le monde", "les enfants et les personnes âgées", "les clients de la banque"], a: 1, exp: "<span class='fr'>gratuit pour les enfants et pour les personnes âgées</span>." },
      { t: "mc", kid: "d2", exam: "tcf", topic: "reading", q: "Le dimanche soir, la pharmacie est…", o: ["ouverte", "fermée"], a: 1, exp: "<span class='fr'>le matin, mais le soir, elle est fermée.</span>" },
      { t: "mc", kid: "d3", exam: "tcf", topic: "reading", q: "Le parking est…", o: ["à côté de la pharmacie", "en face de la banque", "en face du parc"], a: 1, exp: "<span class='fr'>le parking est en face de la banque</span>." },
      { t: "mc", kid: "d4", exam: "tcf", topic: "reading", q: "Vrai ou faux : il y a un parking à côté de la pharmacie.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>Il n'y a pas de parking à côté de la pharmacie.</span>" },
      { t: "mc", kid: "e1", exam: "tef", topic: "reading", q: "Vous avez froid. Le conseil :", o: ["un bon manteau et un pull", "un médicament", "se coucher tôt"], a: 0, exp: "<span class='fr'>Vous avez froid ? Un bon manteau et un pull !</span>" },
      { t: "mc", kid: "e2", exam: "tef", topic: "reading", q: "Vous avez mal à la gorge. Le conseil :", o: ["un pull", "un médicament du pharmacien", "rester au parc"], a: 1, exp: "<span class='fr'>Votre pharmacien a un médicament pour vous.</span>" },
      { t: "mc", kid: "e3", exam: "tef", topic: "reading", q: "Vous êtes fatigué. Le conseil :", o: ["se coucher tôt", "porter un manteau", "appeler le médecin"], a: 0, exp: "<span class='fr'>vous vous couchez tôt</span>" },
      { t: "mc", kid: "e4", exam: "tef", topic: "reading", q: "La pharmacie est…", o: ["en face du parc", "à côté de la gare", "fermée le dimanche"], a: 0, exp: "<span class='fr'>La pharmacie est ouverte le dimanche, en face du parc.</span>" }
    ]
  },
  /* ===================== STAGE 8: FINAL CHALLENGE ===================== */
  {
    id: "s8", part: 2, minutes: 10, title: "Défi final",
    blocks: [
      { t: "teach", html: `<p>Everything from today, mixed with earlier lessons. Try without hints.</p>` },
      { t: "mc", topic: "needs", q: "Trouvez l'erreur : <i>Je suis froid.</i>", o: ["J'ai froid.", "Je suis froide.", "J'ai le froid."], a: 0, exp: "avoir froid: <span class='fr'>J'ai froid.</span>" },
      { t: "mc", topic: "mal", q: "Trouvez l'erreur : <i>J'ai mal à les dents.</i>", o: ["J'ai mal aux dents.", "J'ai mal au dents.", "J'ai mal des dents."], a: 0, exp: "à + les = <span class='fr'>aux</span>." },
      { t: "mc", topic: "neg", q: "Trouvez l'erreur : <i>Je n'ai pas une voiture.</i>", o: ["Je n'ai pas de voiture.", "Je n'ai pas la voiture.", "Je n'ai une voiture pas."], a: 0, exp: "une → de: <span class='fr'>pas de voiture</span>." },
      { t: "gaps", topic: "neg", q: "Complétez avec de, d', le, la ou l' :", text: "Mon mari n'aime pas ___ médecin, alors il n'a pas ___ médicaments, et il n'a pas ___ rendez-vous !", a: [["le"], ["de"], ["de"]], hint: "le médecin / des médicaments / un rendez-vous", exp: "Gap 1: le stays: <span class='fr'>pas le médecin</span>. Gap 2: des → de. Gap 3: un → de. un rendez-vous = an appointment." },
      { t: "type", topic: "mal", q: "Traduisez : <b>My daughter has a sore throat and she is cold.</b>", a: ["Ma fille a mal à la gorge et elle a froid."], hint: "mal à la …, avoir froid", exp: "<span class='fr'>Ma fille a mal à la gorge et elle a froid.</span>" },
      { t: "type", topic: "needs", q: "Traduisez : <b>We are not hungry, but we are thirsty.</b>", a: ["Nous n'avons pas faim, mais nous avons soif."], alt: ["Nous n'avons pas faim mais nous avons soif.", "On n'a pas faim, mais on a soif."], hint: "avoir faim / avoir soif", exp: "<span class='fr'>Nous n'avons pas faim, mais nous avons soif.</span>" },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>Il y a un médecin dans le quartier.</span>", a: ["Il n'y a pas de médecin dans le quartier."], hint: "un → de", exp: "<span class='fr'>Il n'y a pas de médecin dans le quartier.</span>" },
      { t: "mc", topic: "face", q: "<span class='fr'>Le médecin est grand, il ___ les cheveux gris et il ___ très calme.</span>", o: ["a / est", "est / a", "a / a"], a: 0, exp: "Hair with avoir, personality with être (Lesson 9)." },
      { t: "order", topic: "mal", q: "Construisez : <b>I'm sick, I have a headache and I'm sleepy.</b>", w: ["Je", "suis", "malade,", "j'ai", "mal", "à", "la", "tête", "et", "j'ai", "sommeil."], exp: "<span class='fr'>Je suis malade, j'ai mal à la tête et j'ai sommeil.</span>" }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 40, homework: true, title: "Travail supplémentaire",
    exam: "Do it today or tomorrow. Say every answer out loud, even the written ones.",
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b><br><b>Mots actifs</b> (learn them to use when you speak and write): <span class=\"fr\">avoir faim</span>, <span class=\"fr\">avoir soif</span>, <span class=\"fr\">avoir froid</span>, <span class=\"fr\">avoir chaud</span>, <span class=\"fr\">avoir sommeil</span>, <span class=\"fr\">avoir peur</span>, <span class=\"fr\">avoir besoin de</span>, <span class=\"fr\">avoir mal à</span>, <span class=\"fr\">la tête</span>, <span class=\"fr\">le dos</span>, <span class=\"fr\">le ventre</span>, <span class=\"fr\">la gorge</span>, <span class=\"fr\">les dents</span>, <span class=\"fr\">le bras</span>, <span class=\"fr\">la jambe</span>, <span class=\"fr\">le pied</span>, <span class=\"fr\">la main</span>, <span class=\"fr\">malade</span>, <span class=\"fr\">un rhume</span>, <span class=\"fr\">la grippe</span>, <span class=\"fr\">un médicament</span>, <span class=\"fr\">pas de</span>, <span class=\"fr\">désolé</span><br><b>Mots à reconnaître</b> (understand them when you read and listen; you do not need to use them yet): <span class=\"fr\">la fièvre</span>, <span class=\"fr\">le repos</span>, <span class=\"fr\">depuis hier</span>, <span class=\"fr\">demain</span>, <span class=\"fr\">le cabinet médical</span>, <span class=\"fr\">un rendez-vous</span>, <span class=\"fr\">urgent</span>, <span class=\"fr\">lundi</span>, <span class=\"fr\">vendredi</span>, <span class=\"fr\">un vaccin</span>, <span class=\"fr\">un conseil</span>, <span class=\"fr\">absent</span>, <span class=\"fr\">les devoirs</span>, <span class=\"fr\">souvent</span>, <span class=\"fr\">rarement</span>, <span class=\"fr\">la gym douce</span>, <span class=\"fr\">un débutant</span></div>" },
      { t: "teach", html: `
<p>Your extra work, about 40 minutes:</p>
<ol><li><b>Drills</b> (12 questions).</li><li><b>Writing:</b> a message to say you are sick.</li><li><b>Speaking:</b> two exam questions, recorded.</li><li><b>Quick answers out loud.</b></li></ol>
<h4>Part 1: drills</h4>`},
      { t: "mc", topic: "needs", q: "<span class='fr'>Tu ___ sommeil ?</span>", o: ["es", "as", "a"], a: 1, exp: "avoir with tu: <span class='fr'>Tu as sommeil ?</span>" },
      { t: "mc", topic: "mal", q: "<span class='fr'>J'ai mal ___ main.</span>", o: ["au", "à la", "aux"], a: 1, exp: "main is feminine: <span class='fr'>à la main</span>." },
      { t: "mc", topic: "neg", q: "<span class='fr'>Je ne déteste pas ___ médecins.</span>", o: ["de", "les", "des"], a: 1, exp: "les stays after a negative: <span class='fr'>pas les médecins</span>." },
      { t: "mc", topic: "neg", q: "<span class='fr'>Il n'a pas ___ rendez-vous.</span>", o: ["un", "de", "le"], a: 1, exp: "un → de: <span class='fr'>pas de rendez-vous</span>." },
      { t: "type", topic: "needs", q: "Traduisez : <b>I'm afraid.</b>", a: ["J'ai peur."], hint: "avoir peur", exp: "<span class='fr'>J'ai peur.</span>" },
      { t: "type", topic: "mal", q: "Traduisez : <b>He has a stomach ache.</b>", a: ["Il a mal au ventre."], hint: "au ventre", exp: "<span class='fr'>Il a mal au ventre.</span>" },
      { t: "type", topic: "mal", q: "Traduisez : <b>My feet hurt.</b>", a: ["J'ai mal aux pieds."], hint: "aux pieds", exp: "<span class='fr'>J'ai mal aux pieds.</span>" },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>Nous avons des médicaments.</span>", a: ["Nous n'avons pas de médicaments."], hint: "des → de", exp: "<span class='fr'>Nous n'avons pas de médicaments.</span>" },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>Elle aime le sport.</span>", a: ["Elle n'aime pas le sport."], hint: "le stays", exp: "<span class='fr'>Elle n'aime pas le sport.</span>" },
      { t: "gaps", topic: "needs", q: "Complétez avec être ou avoir :", text: "Je ___ malade, j'___ chaud et je ___ très fatiguée.", a: [["suis"], ["ai"], ["suis"]], hint: "malade / chaud / fatiguée", exp: "Gap 1: être malade: <span class='fr'>suis</span>. Gap 2: avoir chaud: <span class='fr'>ai</span>. Gap 3: être fatigué: <span class='fr'>suis</span>." },
      { t: "gaps", topic: "neg", q: "Complétez :", text: "Je n'ai pas ___ voiture, mais je n'ai pas ___ problème : la pharmacie est à côté.", a: [["de"], ["de"]], hint: "une voiture / un problème", exp: "Gaps 1 and 2: un / une → de after a negative. un problème = a problem." },
      { t: "order", topic: "needs", q: "Construisez : <b>The children are hot and thirsty.</b>", w: ["Les", "enfants", "ont", "chaud", "et", "soif."], exp: "<span class='fr'>Les enfants ont chaud et soif.</span>" },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1 (écrit).</b><ol style=\"margin:4px 0\"><li>Start politely: <span class=\"fr\">Bonjour Madame …,</span> (to a teacher or a boss).</li><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>End with <span class=\"fr\">Merci et au revoir,</span> + your name.</li><li>Check: avoir faim / mal, au / à la / aux, pas de, then count the words.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF (écrit).</b><ol style=\"margin:4px 0\"><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>Use short, correct sentences: the examiner counts mistakes, not long words.</li><li>Check: avoir faim / mal, au / à la / aux, pas de, then count the words.</li></ol></div>" } },
      { t: "teach", kid: "wg0", html: "<h4>Étape 1 : écrit guidé</h4><div class=\"info\"><b>Writing in three steps.</b> 1. Guided: complete a model text with the word bank. 2. Alone: write your own text for the same task, with no help (the model stays hidden). 3. Check: press <b>Vérifier mon texte</b>, correct what it shows, then compare with the model.</div>" },
      { t: "gaps", kid: "wg", q: "Complétez le modèle avec la banque de mots : <b>ai · au · de · désolée · malade · reste</b>", text: "Bonjour Monsieur Diaz, je suis ___, je suis absente au bureau aujourd'hui. Je suis ___ : j'ai mal ___ ventre et j'___ froid. Je n'ai pas ___ fièvre. Je ___ à la maison.", a: [["désolée"], ["malade"], ["au"], ["ai"], ["de"], ["reste"]], hint: "ai · au · de · désolée · malade · reste", exp: "Gap 1: <span class=\"fr\">désolée</span> (sorry; a woman writes, so -e). Gap 2: <span class=\"fr\">malade</span> (être malade). Gap 3: <span class=\"fr\">au</span> (à + le ventre). Gap 4: <span class=\"fr\">ai</span> (avoir froid). Gap 5: <span class=\"fr\">de</span> (after a negative: pas de fièvre). Gap 6: <span class=\"fr\">reste</span> (rester with je)." },
      { t: "write", id: "w1", title: "Étape 2, seul : Un message d'absence",
        prompt: { tcf: "<b>Préparation à la tâche 1 du TCF.</b> This is writing practice, not yet the full exam format (the exam asks 60 to 120 words). In the exam, Task 1 is a short message to a friend, a neighbour or a colleague, where you describe or give information. Write a message of <b>60 to 80 words</b> to your teacher or your boss: you are sick today. Say sorry, say what you have and where it hurts, one thing you don't have (pas de), and what you do today. Use only French from Lessons 1 to 10.", tef: "<b>Préparation à la section A du TEF.</b> This is writing practice, not the TEF format (the exam asks at least 80 words). In the exam you continue a short news article; that needs the past tense, which comes later in Level 1. Here you train the base of every TEF text: short, correct sentences. Write <b>60 to 80 words</b> to your teacher or your boss: you are sick today. Say sorry, say what you have and where it hurts, one thing you don't have (pas de), and what you do today. Use only French from Lessons 1 to 10." },
        checklist: ["A polite greeting (Bonjour Madame / Monsieur …)", "Sorry and absent (je suis désolé(e), je suis absent(e))", "Where it hurts with avoir mal à (au / à la / aux)", "A feeling with avoir (faim, froid, chaud, sommeil…)", "A negative with pas de"],
        checks: [
          function(t){ return /bonjour (madame|monsieur)/.test(t); },
          function(t){ return /(désolé|absent)/.test(t); },
          function(t){ return /mal (au|à la|à l'|aux) /.test(t); },
          function(t){ return /(^|[ '’])(ai|a|as|avons|avez|ont) (faim|soif|froid|chaud|sommeil|peur)/.test(t); },
          function(t){ return /pas (de |d')/.test(t); }
        ],
        min: 60, max: 80,
        model: "Bonjour Monsieur Diaz, je suis désolée, je suis absente au bureau aujourd'hui. Je suis malade : j'ai la grippe. J'ai mal au ventre et à la tête, et j'ai froid. Je n'ai pas de fièvre, mais je suis très fatiguée et je n'ai pas faim. Je reste à la maison aujourd'hui, parce que j'ai besoin de repos. Je travaille demain. Merci et au revoir, Nadia" },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: quick answers out loud</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : tout ensemble", items: [
        { cue: "I'm hungry and thirsty.", fr: "J'ai faim et soif." },
        { cue: "She has a headache.", fr: "Elle a mal à la tête." },
        { cue: "My back hurts.", fr: "J'ai mal au dos." },
        { cue: "I don't have a fever.", fr: "Je n'ai pas de fièvre." },
        { cue: "I don't like the winter.", fr: "Je n'aime pas l'hiver." },
        { cue: "I need a medicine.", fr: "J'ai besoin d'un médicament." },
        { cue: "I'm sick, I'm staying at home.", fr: "Je suis malade, je reste à la maison." } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 25,
      how: "Press <b>Écouter</b>, then <b>Enregistrer</b> and answer with the truth about you, in full sentences.",
      questions: [
        { q: "Comment ça va aujourd'hui ?", en: "How are you today? (Ça va bien. / Je suis fatigué…)", model: "Ça va bien, mais je suis un peu fatigué." },
        { q: "Vous avez faim ?", en: "Are you hungry? (j'ai faim / je n'ai pas faim)", model: "Non, je n'ai pas faim, mais j'ai soif." },
        { q: "Vous avez froid ou chaud ?", en: "Are you cold or hot?", model: "J'ai un peu froid. C'est l'hiver !" },
        { q: "Vous êtes souvent malade ?", en: "Are you often sick? (souvent = often, rarement = rarely)", model: "Non, je suis rarement malade, mais en hiver, j'ai souvent un rhume." }
      ],
      check: "avoir faim / froid, never je suis faim? Full sentences? Record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : répondez à 3 questions",
      seconds: 40,
      questions: [
        { q: "Vous mangez bien ?", en: "Do you eat well?", model: "Oui, je mange bien : des légumes et des fruits, mais je n'aime pas le sucre." },
        { q: "Vous êtes sportif ? Vous êtes sportive ?", en: "Are you sporty?", model: "Le week-end, je joue au tennis avec mon frère et je marche beaucoup." },
        { q: "Vous êtes souvent malade ?", en: "Are you often sick?", model: "Non, je suis rarement malade. En hiver, j'ai souvent un rhume, mais c'est tout." }
      ],
      check: "Two sentences per answer? pas de or pas le after a negative? One reason with parce que?"
    },
      tef: {
      title: "Simulation d'examen : posez la bonne question",
      seconds: 20,
      questions: [
        { q: "Oui, le cours est pour les débutants.", en: "You phone Karine about the gym class. This is her answer. Start politely and ask the question that gets it.", model: "Bonjour madame, je vous appelle pour le cours de gym. C'est pour les débutants ?" },
        { q: "Non, le cours n'est pas difficile.", en: "This is her answer. Say that your back hurts, then ask the question that gets it.", model: "J'ai mal au dos. Le cours est difficile ?" },
        { q: "Le centre sportif est à côté de la mairie.", en: "This is her answer. Ask the question that gets it.", model: "Le centre sportif est où ?" },
        { q: "Non, il n'y a pas de cours le soir.", en: "This is her answer. Ask the question that gets it.", model: "Il y a des cours le soir ?" }
      ],
      check: "A polite start? One sentence about you? Voice going up?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 1 minute chacune",
      seconds: 60,
      questions: [
        { q: "Parlez-moi de vos habitudes.", en: "Tell me about your habits (food, sport, sleep).", model: "Je mange bien, mais je n'aime pas le sucre. Je me couche tôt, parce que je commence le travail le matin. Le week-end, je marche beaucoup et je joue au football." },
        { q: "Vous êtes malade. Qu'est-ce que vous avez ?", en: "You are sick. Say what you have and where it hurts.", model: "Je suis malade : j'ai un rhume. J'ai mal à la gorge et à la tête, et j'ai froid. Je n'ai pas de fièvre, mais je suis très fatigué." }
      ],
      check: "Speak for the full minute. Listen back: J'ai faim /ʒe.fɛ̃/, au dos, à la tête?"
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  sounds: { label: "Les sons : faim, froid, mal", rule: "j'ai /ʒe/, faim /fɛ̃/ (nasal, no m), froid /fʁwa/ (silent d), mal /mal/, malade /ma.lad/.", items: [
    { t: "mc", q: "Listen: <button class='play' data-say='J&#39;ai soif.'>Écouter</button>", o: ["hungry", "thirsty"], a: 1, exp: "<span class='fr'>J'ai soif.</span>" },
    { t: "mc", q: "<span class='fr'>faim</span> sounds like…", o: ["/fɛ̃/", "/fam/"], a: 0, exp: "<span class='ipa'>/fɛ̃/</span>" },
    { t: "mc", q: "Listen: <button class='play' data-say='Je suis malade.'>Écouter</button>", o: ["I'm sick.", "I'm hungry."], a: 0, exp: "<span class='fr'>Je suis malade.</span>" },
    { t: "mc", q: "In <span class='fr'>froid</span> the d is…", o: ["silent", "pronounced"], a: 0, exp: "Silent." } ] },
  needs: { label: "J'ai faim, j'ai froid", rule: "avoir faim / soif / froid / chaud / sommeil / peur, no article. avoir besoin de + noun: j'ai besoin d'un médicament.", items: [
    { t: "mc", q: "I'm cold:", o: ["Je suis froid.", "J'ai froid."], a: 1, exp: "<span class='fr'>J'ai froid.</span>" },
    { t: "mc", q: "<span class='fr'>Nous ___ faim.</span>", o: ["sommes", "avons"], a: 1, exp: "<span class='fr'>Nous avons faim.</span>" },
    { t: "type", q: "Traduisez : <b>I'm sleepy.</b>", a: ["J'ai sommeil."], hint: "avoir sommeil", exp: "<span class='fr'>J'ai sommeil.</span>" },
    { t: "type", q: "Traduisez : <b>I'm not hungry.</b>", a: ["Je n'ai pas faim."], hint: "n'ai pas", exp: "<span class='fr'>Je n'ai pas faim.</span>" } ] },
  body: { label: "Le corps et la santé", rule: "la tête, le dos, le ventre, la gorge, les dents, le bras, la jambe, le pied, la main. être malade, avoir un rhume, avoir la grippe, un médicament.", items: [
    { t: "mc", q: "the throat", o: ["la gorge", "la jambe"], a: 0, exp: "<span class='fr'>la gorge</span>" },
    { t: "mc", q: "<span class='fr'>___ dos</span>", o: ["le", "la"], a: 0, exp: "<span class='fr'>le dos</span>" },
    { t: "type", q: "Traduisez : <b>I'm sick.</b>", a: ["Je suis malade."], hint: "être", exp: "<span class='fr'>Je suis malade.</span>" },
    { t: "type", q: "Traduisez : <b>I have a cold.</b>", a: ["J'ai un rhume."], hint: "un rhume", exp: "<span class='fr'>J'ai un rhume.</span>" } ] },
  mal: { label: "J'ai mal à…", rule: "avoir mal à + body part, with au / à la / à l' / aux: j'ai mal à la tête, au dos, aux dents, à l'oreille.", items: [
    { t: "mc", q: "<span class='fr'>J'ai mal ___ dos.</span>", o: ["au", "à le"], a: 0, exp: "<span class='fr'>au dos</span>" },
    { t: "mc", q: "<span class='fr'>J'ai mal ___ dents.</span>", o: ["aux", "au"], a: 0, exp: "<span class='fr'>aux dents</span>" },
    { t: "type", q: "Traduisez : <b>I have a headache.</b>", a: ["J'ai mal à la tête."], hint: "à la tête", exp: "<span class='fr'>J'ai mal à la tête.</span>" },
    { t: "type", q: "Traduisez : <b>She has a sore throat.</b>", a: ["Elle a mal à la gorge."], hint: "à la gorge", exp: "<span class='fr'>Elle a mal à la gorge.</span>" } ] },
  neg: { label: "Pas de ou pas le ?", rule: "After ne … pas: un / une / des → de (d'). le / la / les stay. After être nothing changes: ce n'est pas un médecin.", items: [
    { t: "mc", q: "<span class='fr'>Je n'ai pas ___ voiture.</span>", o: ["une", "de", "la"], a: 1, exp: "<span class='fr'>pas de voiture</span>" },
    { t: "mc", q: "<span class='fr'>Je n'aime pas ___ café.</span>", o: ["de", "le"], a: 1, exp: "<span class='fr'>pas le café</span>" },
    { t: "type", q: "Mettez à la forme négative : <span class='fr'>Il y a une pharmacie.</span>", a: ["Il n'y a pas de pharmacie."], hint: "une → de", exp: "<span class='fr'>Il n'y a pas de pharmacie.</span>" },
    { t: "type", q: "Mettez à la forme négative : <span class='fr'>C'est un hôpital.</span>", a: ["Ce n'est pas un hôpital."], hint: "after être: no change", exp: "<span class='fr'>Ce n'est pas un hôpital.</span>" } ] },
  face: { label: "Rappel : décrire quelqu'un", rule: "Hair and eyes with avoir les (il a les yeux bleus), the body and personality with être (Lesson 9).", items: [
    { t: "mc", q: "<span class='fr'>Elle ___ les yeux noirs.</span>", o: ["est", "a"], a: 1, exp: "<span class='fr'>Elle a les yeux noirs.</span>" },
    { t: "mc", q: "<span class='fr'>Il ___ très calme.</span>", o: ["a", "est"], a: 1, exp: "<span class='fr'>Il est très calme.</span>" },
    { t: "type", q: "Traduisez : <b>He has short hair.</b>", a: ["Il a les cheveux courts."], hint: "avoir les cheveux", exp: "<span class='fr'>Il a les cheveux courts.</span>" },
    { t: "type", q: "Traduisez : <b>a young woman</b>", a: ["une jeune femme"], hint: "jeune before", exp: "<span class='fr'>une jeune femme</span>" } ] }
};

/* LinguaSolo – Lesson 9 content: describing someone: avoir + noun (il a les yeux bleus), the place of the adjective, physical description and age
   (Grammaire progressive débutant, chapters 16 and 17). Roadmap v4, row 9.
   Markup helpers: <span class="fr">…</span> = French with a sound icon; <button class="play" data-say="…"> = audio without text. */
const LESSON = {
  id: "tcf-s1-l09",
  course: "French & Exam TCF Canada / TEF Canada",
  number: 9,
  total: 100,
  title: "Décrire quelqu'un : il a les yeux bleus",
  subtitle: "Hair, eyes and face with avoir, tall or small, young or old, where the adjective goes, and personality",
  short: { s7d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Échauffement", s1: "Les sons", s2: "Il a les yeux…", s3: "Avant ou après ?", s4: "Le caractère", s5: "Écoute", s6: "TCF tâche 1", s6e: "TEF préparation A", s7: "Lecture", s8: "Défi final", hw: "Travail supplémentaire" },
  canSay: [
    "Describe someone's face: <span class='fr'>Elle a les cheveux longs et les yeux noirs.</span>",
    "Describe someone's body and age: <span class='fr'>Il est grand et mince. Il a vingt ans.</span>",
    "Put the adjective in the right place: <span class='fr'>une jeune femme, une femme sympathique</span>",
    "Describe someone's personality: <span class='fr'>Mon frère est drôle et très généreux.</span>",
    "Describe a member of your family in three steps."
  ],
  introHtml: { tcf: "<div class='info'>Lesson 9 is about describing people: their hair, their eyes, their body and their personality. You learn the French way to say it with <b>avoir</b> (<span class='fr'>il a les yeux bleus</span>), and where the adjective goes: before or after the noun.<br><br>First a warm-up on Lesson 8, then one rule at a time with drills, speaking out loud after each rule, a dialogue where you choose the right person, and a TCF Task 1 practice: describe a member of your family. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>",
    tef: "<div class='info'>Lesson 9 is about describing people: their hair, their eyes, their body and their personality. You learn the French way to say it with <b>avoir</b> (<span class='fr'>il a les yeux bleus</span>), and where the adjective goes: before or after the noun.<br><br>First a warm-up on Lesson 8, then one rule at a time with drills, speaking out loud after each rule, a dialogue where you choose the right person, and a TEF Section A preparation: you phone about a language partner. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>" },
  aboutHtml: { tcf: "<h3>Why this matters for the TCF</h3><p>In Task 1 the examiner often says <span class='fr'>Parlez-moi d'un membre de votre famille</span>. A good answer describes the person and says what they are like. In the listening test you often choose the right person from a description.</p>",
    tef: "<h3>Why this matters for the TEF</h3><p>In the TEF listening test, the first questions show pictures of people: you choose who matches the description. In Section A you may call about a language partner or a babysitter, and ask what the person is like.</p>" },
  breakHtml: "<div class='info'>Half-time check. Four questions about the people around you. Record, listen to yourself, compare with the model, then <b>record a second time</b>.</div>",
  nextLesson: "Leçon 10 (j'ai faim, j'ai mal : la santé)",
  videos: {},
  stages: [
  /* ===================== WARM-UP: LESSON 8 ===================== */
  {
    id: "s0", part: 1, minutes: 7, title: "Échauffement : rappel de la leçon 8",
    exam: "A few minutes on the last lesson first: colours and son / sa / ses come back in every description today.",
    blocks: [
      { t: "teach", html: `<div class="info">A quick warm-up on Lesson 8. Answer fast, and say every answer out loud.</div>
<div class="rule">son / sa / ses agree with the thing: <span class="fr">son mari</span>, <span class="fr">sa montre</span>, <span class="fr">ses clés</span>. ce / cet / cette / ces: <span class="fr">ce pull</span>, <span class="fr">cet ami</span>, <span class="fr">cette robe</span>, <span class="fr">ces chaussures</span>.<br>
Colours after the noun, agreeing: <span class="fr">une chemise blanche</span>, <span class="fr">des chaussures noires</span>.</div>`},
      { t: "mc", q: "<span class='fr'>Anna cherche ___ téléphone.</span>", o: ["son", "sa", "ses"], a: 0, exp: "téléphone is masculine: <span class='fr'>son téléphone</span>." },
      { t: "mc", q: "<span class='fr'>___ veste est belle.</span>", o: ["Ce", "Cet", "Cette"], a: 2, exp: "veste is feminine: <span class='fr'>Cette veste</span>." },
      { t: "type", q: "Traduisez : <b>a green dress</b>", a: ["une robe verte"], hint: "colour after the noun", exp: "<span class='fr'>une robe verte</span>" },
      { t: "type", q: "Répondez : <span class='fr'>Comment s'appelle votre frère ?</span> (Omar)", a: ["Mon frère s'appelle Omar."], hint: "mon frère …", exp: "<span class='fr'>Mon frère s'appelle Omar.</span>" },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [
        { cue: "her husband", fr: "son mari" },
        { cue: "their children", fr: "leurs enfants" },
        { cue: "this computer", fr: "cet ordinateur" },
        { cue: "I'm wearing a white shirt.", fr: "Je porte une chemise blanche." },
        { cue: "I'm looking for my keys.", fr: "Je cherche mes clés." } ] }
    ]
  },
  /* ===================== STAGE 1: SOUNDS ===================== */
  {
    id: "s1", part: 1, minutes: 9, title: "Les sons : les yeux, les cheveux, beau et belle",
    exam: "<span class='fr'>Il a les yeux bleus</span> has a link that surprises beginners: <span class='ipa'>/le.zjø/</span>. In the listening test, if you don't know it, you don't hear the word eyes.",
    blocks: [
      { t: "teach", topic: "sounds", html: `
<h4>Words for the face</h4>
<div class="rule"><table><tr><th>Word</th><th>Sound</th></tr>
<tr><td><span class="fr">les yeux</span> (the eyes)</td><td><span class="ipa">/le.zjø/</span>: link with /z/, then /jø/</td></tr>
<tr><td><span class="fr">les cheveux</span> (the hair)</td><td><span class="ipa">/le.ʃə.vø/</span></td></tr>
<tr><td><span class="fr">un œil</span> (one eye)</td><td><span class="ipa">/ɛ̃.nœj/</span></td></tr>
<tr><td><span class="fr">beau</span> / <span class="fr">belle</span></td><td><span class="ipa">/bo/</span> / <span class="ipa">/bɛl/</span></td></tr>
<tr><td><span class="fr">vieux</span> / <span class="fr">vieille</span></td><td><span class="ipa">/vjø/</span> / <span class="ipa">/vjɛj/</span></td></tr></table></div>
<div class="tip"><span class="ipa">/ø/</span> in yeux, cheveux, vieux: round your lips as for /o/ and say /e/ inside them. It is the sound of "eu".</div>`},
      { t: "mc", q: "Listen: <button class='play' data-say='Il a les yeux verts.'>Écouter</button> What is he describing?", o: ["his eyes", "his hair", "his clothes"], a: 0, exp: "<span class='fr'>les yeux</span> <span class='ipa'>/le.zjø/</span> = the eyes." },
      { t: "mc", q: "Listen: <button class='play' data-say='Elle est belle.'>Écouter</button> Which word do you hear?", o: ["beau", "belle"], a: 1, exp: "<span class='ipa'>/bɛl/</span>: <span class='fr'>belle</span>, feminine." },
      { t: "mc", q: "In <span class='fr'>les yeux</span>, you hear…", o: ["/le.jø/", "/le.zjø/"], a: 1, exp: "The s of les links: <span class='ipa'>/le.zjø/</span>." },
      { t: "oral", kid: "o1", mode: "repeat", title: "Répétez", items: [
        { fr: "les yeux, les cheveux", en: "the eyes, the hair" },
        { fr: "Il a les yeux bleus.", en: "He has blue eyes." },
        { fr: "Elle a les cheveux longs.", en: "She has long hair." },
        { fr: "beau, belle, vieux, vieille", en: "beautiful, old (masc. and fem.)" },
        { fr: "un beau garçon, une belle fille", en: "a handsome boy, a beautiful girl" } ] }
    ]
  },
  /* ===================== STAGE 2: AVOIR + NOUN ===================== */
  {
    id: "s2", part: 1, minutes: 17, title: "Il a les yeux bleus, il est grand",
    exam: "In French you <b>have</b> blue eyes: <span class='fr'>j'ai les yeux bleus</span>. Students who say <i>mes yeux sont bleus</i> are understood, but the examiner hears English.",
    blocks: [
      { t: "teach", topic: "face", html: `
<h4>Hair and eyes: avoir + les</h4>
<div class="rule">For hair and eyes, French uses <b>avoir + les</b> + noun + adjective:<br>
<span class="fr">Il a les yeux bleus.</span> (He has blue eyes.) <span class="fr">Elle a les cheveux longs.</span> (She has long hair.)<br>
<span class="fr">J'ai les cheveux courts et noirs.</span> (I have short black hair.)</div>
<table><tr><th>Hair (les cheveux)</th><th>Eyes (les yeux)</th></tr>
<tr><td><span class="fr">longs</span> (long), <span class="fr">courts</span> (short)</td><td><span class="fr">bleus</span>, <span class="fr">verts</span>, <span class="fr">noirs</span>, <span class="fr">gris</span></td></tr>
<tr><td><span class="fr">noirs</span>, <span class="fr">bruns</span> (dark brown), <span class="fr">blonds</span>, <span class="fr">gris</span>, <span class="fr">blancs</span></td><td><span class="fr">marron</span> (brown: never changes)</td></tr>
<tr><td><span class="fr">frisés</span> (curly), <span class="fr">raides</span> (straight)</td><td></td></tr></table>
<div class="rule">cheveux and yeux are <b>masculine plural</b>, so the adjective takes <b>-s</b>: <span class="fr">les cheveux noirs</span>, <span class="fr">les yeux verts</span>. Only marron never changes: <span class="fr">les yeux marron</span>.<br>
Other things with avoir + un / une / des: <span class="fr">Il a une barbe.</span> (a beard) <span class="fr">Elle a des lunettes.</span></div>
<div class="mistake">✗ <i>Il a des yeux bleus</i> → ✓ <span class="fr">Il a les yeux bleus.</span> ✗ <i>les cheveux long</i> → ✓ <span class="fr">les cheveux longs</span></div>`},
      { t: "mc", topic: "face", q: "<span class='fr'>Ma sœur ___ les yeux verts.</span>", o: ["est", "a", "sont"], a: 1, exp: "Eyes and hair use avoir: <span class='fr'>Ma sœur a les yeux verts.</span>" },
      { t: "mc", topic: "face", q: "<span class='fr'>Il a ___ cheveux courts.</span>", o: ["des", "les", "ses"], a: 1, exp: "avoir + <b>les</b>: <span class='fr'>Il a les cheveux courts.</span>" },
      { t: "mc", topic: "face", q: "<span class='fr'>Elle a les cheveux ___ .</span> (blond)", o: ["blond", "blonde", "blonds"], a: 2, exp: "cheveux is masculine plural: <span class='fr'>blonds</span>, even for a woman." },
      { t: "mc", topic: "face", q: "<span class='fr'>Mon père a les yeux ___ .</span> (brown)", o: ["marron", "marrons", "bruns"], a: 0, exp: "<span class='fr'>marron</span> never changes. For hair we say <span class='fr'>bruns</span>." },
      { t: "type", topic: "face", q: "Traduisez : <b>She has long hair.</b>", a: ["Elle a les cheveux longs."], hint: "avoir + les cheveux", exp: "<span class='fr'>Elle a les cheveux longs.</span>" },
      { t: "type", topic: "face", q: "Traduisez : <b>I have black eyes.</b>", a: ["J'ai les yeux noirs."], hint: "avoir + les yeux", exp: "<span class='fr'>J'ai les yeux noirs.</span>" },
      { t: "type", topic: "face", q: "Traduisez : <b>He has a beard and glasses.</b>", a: ["Il a une barbe et des lunettes."], hint: "une barbe, des lunettes", exp: "<span class='fr'>Il a une barbe et des lunettes.</span>" },
      { t: "teach", topic: "body", html: `
<h4>The body and age: être, and avoir … ans</h4>
<div class="rule">For the body, use <b>être</b> + adjective (agreeing, Lesson 3):<br>
<span class="fr">grand / grande</span> (tall), <span class="fr">petit / petite</span> (short), <span class="fr">mince</span> (slim), <span class="fr">fort / forte</span> (strong, a little big), <span class="fr">jeune</span> (young), <span class="fr">âgé / âgée</span> (old, for a person).<br>
<span class="fr">Mon frère est grand et mince.</span> <span class="fr">Ma grand-mère est petite et âgée.</span> (grand-mère = grandmother)<br>
Age uses avoir, as in Lesson 1: <span class="fr">Il a vingt ans.</span> <span class="fr">Elle a dix-huit ans.</span></div>
<div class="tip">Three steps that never fail: <b>body</b> (être), <b>face</b> (avoir les), <b>age</b> (avoir … ans). <span class="fr">Il est grand. Il a les cheveux courts. Il a vingt ans.</span></div>`},
      { t: "mc", topic: "body", q: "<span class='fr'>Ma fille ___ petite.</span>", o: ["a", "est"], a: 1, exp: "The body: être + adjective: <span class='fr'>Ma fille est petite.</span>" },
      { t: "mc", topic: "body", q: "<span class='fr'>Mon cousin ___ dix-neuf ans.</span>", o: ["est", "a"], a: 1, exp: "Age uses avoir: <span class='fr'>il a dix-neuf ans</span>." },
      { t: "gaps", topic: "body", q: "Complétez avec être ou avoir :", text: "Ma mère ___ petite. Elle ___ les cheveux gris et elle ___ des lunettes.", a: [["est"], ["a"], ["a"]], hint: "body / hair / glasses", exp: "Gap 1: the body with être: <span class='fr'>est</span>. Gap 2: hair with avoir: <span class='fr'>a</span>. Gap 3: glasses with avoir: <span class='fr'>a</span>." },
      { t: "type", topic: "body", q: "Traduisez : <b>My brother is tall and slim.</b>", a: ["Mon frère est grand et mince."], hint: "être + adjectives", exp: "<span class='fr'>Mon frère est grand et mince.</span>" },
      { t: "order", topic: "body", q: "Construisez : <b>She is short and she has curly hair.</b>", w: ["Elle", "est", "petite", "et", "elle", "a", "les", "cheveux", "frisés."], exp: "<span class='fr'>Elle est petite et elle a les cheveux frisés.</span>" },
      { t: "oral", kid: "o2", mode: "cue", title: "Décrivez à voix haute", items: [
        { cue: "He has blue eyes.", fr: "Il a les yeux bleus." },
        { cue: "She has short hair.", fr: "Elle a les cheveux courts." },
        { cue: "I have brown eyes.", fr: "J'ai les yeux marron." },
        { cue: "My father has a beard.", fr: "Mon père a une barbe." },
        { cue: "My sister is tall and slim.", fr: "Ma sœur est grande et mince." },
        { cue: "He is twenty years old.", fr: "Il a vingt ans." } ] }
    ]
  },
  /* ===================== STAGE 3: PLACE OF THE ADJECTIVE ===================== */
  {
    id: "s3", part: 1, minutes: 14, title: "Avant ou après ? La place de l'adjectif",
    exam: "<span class='fr'>une jeune femme sympathique</span>: two adjectives, one before and one after. Getting this right makes you sound natural at once.",
    blocks: [
      { t: "teach", topic: "place", html: `
<h4>Most adjectives go after the noun</h4>
<div class="rule">You know it from the colours: <span class="fr">un sac noir</span>. Most adjectives go <b>after</b> the noun: <span class="fr">une femme sympathique</span>, <span class="fr">un homme calme</span>, <span class="fr">des cheveux longs</span>.</div>
<h4>A few short, common ones go before</h4>
<div class="rule">These go <b>before</b> the noun: <span class="fr">grand</span>, <span class="fr">petit</span>, <span class="fr">jeune</span>, <span class="fr">vieux</span>, <span class="fr">beau</span>, <span class="fr">joli</span>, <span class="fr">bon</span> (good), <span class="fr">nouveau</span> (new).<br>
<span class="fr">un grand garçon</span> (a tall boy; un garçon = a boy), <span class="fr">une petite fille</span> (a little girl; une fille = a girl or a daughter), <span class="fr">une jeune femme</span>, <span class="fr">un vieux monsieur</span>, <span class="fr">une belle maison</span>, <span class="fr">un bon ami</span>.<br>
Two together: <span class="fr">une jeune femme sympathique</span> (one before, one after).</div>
<div class="rule"><b>Feminine forms to learn:</b> <span class="fr">beau → belle</span>, <span class="fr">vieux → vieille</span>, <span class="fr">nouveau → nouvelle</span>, <span class="fr">bon → bonne</span>.</div>
<div class="tip">Before a vowel, beau and vieux change to keep the sound smooth: <span class="fr">un bel homme</span>, <span class="fr">un vieil ami</span>. Recognise them; you do not need to use them yet.</div>
<div class="mistake">✗ <i>une femme jeune</i> → ✓ <span class="fr">une jeune femme</span> ✗ <i>un sympathique homme</i> → ✓ <span class="fr">un homme sympathique</span></div>`},
      { t: "mc", topic: "place", q: "a young man:", o: ["un homme jeune", "un jeune homme"], a: 1, exp: "jeune goes before: <span class='fr'>un jeune homme</span>." },
      { t: "mc", topic: "place", q: "a funny woman:", o: ["une drôle femme", "une femme drôle"], a: 1, exp: "Most adjectives go after: <span class='fr'>une femme drôle</span>." },
      { t: "mc", topic: "place", q: "a beautiful house:", o: ["une beau maison", "une belle maison", "une maison belle"], a: 1, exp: "beau goes before, feminine belle: <span class='fr'>une belle maison</span>." },
      { t: "mc", topic: "place", q: "an old lady (une dame):", o: ["une vieille dame", "une vieux dame", "une dame vieille"], a: 0, exp: "Before the noun, feminine vieille: <span class='fr'>une vieille dame</span>." },
      { t: "type", topic: "place", q: "Traduisez : <b>a little boy</b> (un garçon)", a: ["un petit garçon"], hint: "petit before", exp: "<span class='fr'>un petit garçon</span>" },
      { t: "type", topic: "place", q: "Traduisez : <b>a calm man</b>", a: ["un homme calme"], hint: "calme after", exp: "<span class='fr'>un homme calme</span>" },
      { t: "type", topic: "place", q: "Traduisez : <b>a good friend</b> (a woman)", a: ["une bonne amie"], hint: "bon before, feminine", exp: "<span class='fr'>une bonne amie</span>" },
      { t: "gaps", topic: "place", q: "Complétez (one word before, one after) :", text: "C'est une ___ femme ___ . (young, kind)", a: [["jeune"], ["gentille"]], hint: "jeune before, gentil after", exp: "Gap 1: jeune goes before: <span class='fr'>jeune</span>. Gap 2: gentil goes after and is feminine: <span class='fr'>gentille</span>." },
      { t: "order", topic: "place", q: "Construisez : <b>My grandfather is a nice old man.</b>", w: ["Mon", "grand-père", "est", "un", "vieux", "monsieur", "sympathique."], exp: "<span class='fr'>Mon grand-père est un vieux monsieur sympathique.</span> grand-père = grandfather." },
      { t: "oral", kid: "o3", mode: "cue", title: "Dites-le en français", items: [
        { cue: "a young woman", fr: "une jeune femme" },
        { cue: "a little girl", fr: "une petite fille" },
        { cue: "a beautiful house", fr: "une belle maison" },
        { cue: "an old lady", fr: "une vieille dame" },
        { cue: "a funny man", fr: "un homme drôle" },
        { cue: "a nice young man", fr: "un jeune homme sympathique" } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : les gens autour de vous", isBreak: true },
  /* ===================== STAGE 4: PERSONALITY ===================== */
  {
    id: "s4", part: 2, minutes: 13, title: "Le caractère : il est comment ?",
    exam: "A description is only complete with the personality. One sentence with <span class='fr'>il est très…</span> and one with <span class='fr'>mais</span> is enough for Task 1.",
    blocks: [
      { t: "teach", topic: "character", html: `
<h4>Il est comment ? Elle est comment ?</h4>
<div class="rule">To ask about a person: <span class="fr">Il est comment ?</span> / <span class="fr">Elle est comment ?</span> (What is he / she like?)<br>
You know from Lesson 3: <span class="fr">gentil / gentille</span>, <span class="fr">sympathique</span>, <span class="fr">calme</span>, <span class="fr">drôle</span>, <span class="fr">timide</span>, <span class="fr">sérieux / sérieuse</span>, <span class="fr">sportif / sportive</span>, <span class="fr">actif / active</span>.<br>
New: <span class="fr">généreux / généreuse</span> (generous), <span class="fr">patient / patiente</span>, <span class="fr">intelligent / intelligente</span>, <span class="fr">bavard / bavarde</span> (talkative).</div>
<div class="rule">Make it softer or stronger: <span class="fr">un peu</span> (a little), <span class="fr">très</span> (very), <span class="fr">assez</span> (quite).<br>
<span class="fr">Ma fille est très drôle, mais un peu timide.</span></div>
<div class="tip">-eux becomes -euse in the feminine: <span class="fr">généreux → généreuse</span>, <span class="fr">sérieux → sérieuse</span>. -if becomes -ive: <span class="fr">sportif → sportive</span>.</div>`},
      { t: "mc", topic: "character", q: "<span class='fr'>Ma mère est très ___ .</span> (generous)", o: ["généreux", "généreuse", "généreuxe"], a: 1, exp: "-eux → -euse: <span class='fr'>généreuse</span>." },
      { t: "mc", topic: "character", q: "<span class='fr'>bavard</span> means…", o: ["talkative", "shy", "lazy"], a: 0, exp: "<span class='fr'>bavard</span> = talkative. Shy = <span class='fr'>timide</span>." },
      { t: "mc", topic: "character", q: "To ask what your friend's brother is like:", o: ["Ton frère est comment ?", "Ton frère est qui ?", "Ton frère a comment ?"], a: 0, exp: "<span class='fr'>Il est comment ?</span> asks about personality or looks." },
      { t: "type", topic: "character", q: "Traduisez : <b>My son is very funny.</b>", a: ["Mon fils est très drôle."], hint: "très drôle", exp: "<span class='fr'>Mon fils est très drôle.</span>" },
      { t: "type", topic: "character", q: "Traduisez : <b>She is patient, but a little shy.</b>", a: ["Elle est patiente, mais un peu timide."], alt: ["Elle est patiente mais un peu timide."], hint: "patiente, un peu", exp: "<span class='fr'>Elle est patiente, mais un peu timide.</span>" },
      { t: "gaps", topic: "character", q: "Complétez (feminine) :", text: "Ma sœur est ___ (sporty) et très ___ (serious).", a: [["sportive"], ["sérieuse"]], hint: "-if → -ive / -eux → -euse", exp: "Gap 1: <span class='fr'>sportive</span>. Gap 2: <span class='fr'>sérieuse</span>." },
      { t: "order", topic: "character", q: "Construisez : <b>What is your sister like?</b> (vous)", w: ["Votre", "sœur", "est", "comment ?"], exp: "<span class='fr'>Votre sœur est comment ?</span>" },
      { t: "oral", kid: "o4", mode: "cue", title: "Dites-le en français", items: [
        { cue: "What is he like?", fr: "Il est comment ?" },
        { cue: "She is very generous.", fr: "Elle est très généreuse." },
        { cue: "My father is calm and patient.", fr: "Mon père est calme et patient." },
        { cue: "My daughter is a little shy.", fr: "Ma fille est un peu timide." },
        { cue: "My brother is talkative and funny.", fr: "Mon frère est bavard et drôle." },
        { cue: "She is sporty.", fr: "Elle est sportive." } ] }
    ]
  },
  /* ===================== STAGE 5: LISTENING ===================== */
  {
    id: "s5", part: 2, minutes: 12, title: { tcf: "TCF, compréhension orale : qui est-ce ?", tef: "TEF, compréhension orale : choisissez la bonne personne" },
    exam: { tcf: "In the TCF listening test, you often hear a description and choose the right person. Each recording plays <b>only once</b>, and the question comes <b>after</b> it. Press Écouter <b>before</b> you read the questions, listen once, then answer.", tef: "In the TEF listening test, the first questions show pictures of people. Look at the pictures first, then listen for hair, eyes, body and clothes." },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> The listening test (39 questions, 35 minutes) starts with short everyday dialogues on familiar topics. Each recording plays <b>once</b>, then you see the question and choose one answer. This dialogue trains exactly that.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> The listening test (40 questions, 40 minutes) starts with short conversations and pictures. Each recording plays <b>once</b>, and you look at the choices <b>before</b> it starts. Here the pictures are described in words.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> someone describes a person: get ready for <i>grand, petit, cheveux, yeux</i> and colours.</li><li><b>During:</b> note two details: one for the body, one for the face or the clothes. Two details are enough to find the right person.</li><li><b>After:</b> the question appears only now. Answer at once: your first idea is usually right.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale (images).</b><ol style=\"margin:4px 0\"><li><b>Before:</b> look at the three people and find what is different: hair, glasses, height, clothes.</li><li><b>During:</b> listen only for that difference.</li><li><b>After:</b> choose at once and go to the next one.</li></ol></div>" } },
      { t: "listen", id: "d1", title: "Jin attend le cousin de Sofia à la gare",
        intro: "Jin is at the station. He must meet Sofia's cousin, but he doesn't know him. He phones Sofia. New words: <span class='fr'>attendre</span> = to wait (Jin attend = Jin is waiting), <span class='fr'>arriver</span> = to arrive, <span class='fr'>un sac à dos</span> = a backpack, <span class='fr'>Allô ?</span> = Hello? (on the phone), <span class='fr'>D'accord.</span> = OK, <span class='fr'>je vois</span> = I see, <span class='fr'>C'est lui !</span> = It's him!",
        lines: [
          { who: "Jin", v: "m", fr: "Allô, Sofia ? Je suis à la gare. Ton cousin est comment ?" },
          { who: "Sofia", v: "f", fr: "Il s'appelle Mateo. Il est grand et mince." },
          { who: "Jin", v: "m", fr: "Il a les cheveux longs ?" },
          { who: "Sofia", v: "f", fr: "Non, il a les cheveux courts et noirs, et il a une petite barbe." },
          { who: "Jin", v: "m", fr: "Il a des lunettes ?" },
          { who: "Sofia", v: "f", fr: "Non, pas de lunettes. Il porte une veste verte et il a un grand sac à dos." },
          { who: "Jin", v: "m", fr: "Il est comment ? Il parle français ?" },
          { who: "Sofia", v: "f", fr: "Oui, un peu. Il est très sympathique, mais un peu timide." },
          { who: "Jin", v: "m", fr: "D'accord. Oh, je vois un jeune homme avec une veste verte. C'est lui !" }
        ] },
      { t: "mc", fixed: true, topic: "listening", q: { tcf: "Qui est Mateo ?", tef: "Choisissez l'image. A. a short man with long hair, B. a tall slim man with short black hair and a small beard, C. a tall man with glasses and blond hair." }, o: { tcf: ["un homme petit avec les cheveux longs", "un homme grand et mince avec les cheveux courts et noirs", "un homme grand avec des lunettes et les cheveux blonds"], tef: ["A", "B", "C"] }, a: 1, exp: "<span class='fr'>Il est grand et mince … il a les cheveux courts et noirs, et il a une petite barbe.</span>" },
      { t: "mc", topic: "listening", q: "Mateo a des lunettes ?", o: ["Oui", "Non"], a: 1, exp: "<span class='fr'>Non, pas de lunettes.</span>" },
      { t: "mc", topic: "listening", q: "Mateo porte…", o: ["une veste verte", "une veste noire", "un manteau gris"], a: 0, exp: "<span class='fr'>Il porte une veste verte.</span>" },
      { t: "mc", topic: "listening", q: "Le caractère de Mateo :", o: ["drôle et bavard", "sympathique, mais un peu timide", "sérieux et calme"], a: 1, exp: "<span class='fr'>Il est très sympathique, mais un peu timide.</span>" },
      { t: "mc", topic: "listening", q: "Vrai ou faux : Mateo parle bien français.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>Oui, un peu.</span> He speaks only a little French." },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Il a les cheveux courts et noirs.'>Écouter</button>", a: ["Il a les cheveux courts et noirs."], hint: "avoir les cheveux …", exp: "<span class='fr'>Il a les cheveux courts et noirs.</span>" },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Il est grand et mince.'>Écouter</button>", a: ["Il est grand et mince."], hint: "être + adjectives", exp: "<span class='fr'>Il est grand et mince.</span>" },
      { t: "oral", kid: "o5", mode: "shadow", title: "Écho et shadowing sur le dialogue", line: "d1" }
    ]
  },
  /* ===================== STAGE 6: TCF TASK 1 ===================== */
  {
    id: "s6", exam_only: "tcf", part: 2, minutes: 14, tcf: true, title: "TCF, tâche 1 : décrire un membre de votre famille",
    exam: "\"Parlez-moi d'un membre de votre famille\" is a classic Task 1 question. Describe the person in three steps.",
    blocks: [
      { t: "teach", html: `
<h4>Décrire quelqu'un en trois étapes</h4>
<div class="rule">1. Who, age and job: <span class="fr">Ma sœur s'appelle Divya. Elle a dix-neuf ans. Elle est étudiante.</span><br>
2. Body and face: <span class="fr">Elle est petite et mince. Elle a les cheveux longs et les yeux noirs.</span><br>
3. Personality: <span class="fr">Elle est très drôle, mais un peu bavarde !</span></div>
<div class="model"><span class="fr">Je voudrais parler de mon frère. Il s'appelle Karan et il a vingt ans. Il est grand et mince, il a les cheveux courts et les yeux marron. Il a une petite barbe. Il est très gentil et très drôle, mais un peu timide avec les gens. Il adore le sport : c'est un garçon sportif.</span></div>
<div class="tcf"><span class="fr">Je voudrais parler de…</span> = I would like to talk about… A polite way to start. Learn it as one block.</div>`},
      { t: "teach", kid: "st1", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1.</b> Answer every question in <b>two sentences</b>: the answer, then one detail. Never one word. Use the three steps: who, looks, personality. If you need a second, say <span class=\"fr\">Alors…</span> and go on. If you don't understand: <span class=\"fr\">Pardon ? Vous pouvez répéter, s'il vous plaît ?</span></div><div class=\"rule\"><b>Modèle à réutiliser</b> (change the words in … for your own):<ul style=\"margin:4px 0\"><li><span class=\"fr\">Je voudrais parler de mon / ma … Il / Elle s'appelle …</span></li><li><span class=\"fr\">Il / Elle est grand(e) / petit(e) et …</span></li><li><span class=\"fr\">Il / Elle a les cheveux … et les yeux …</span></li><li><span class=\"fr\">Il / Elle est très …, mais un peu …</span></li></ul></div>" },
      { t: "mc", topic: "face", q: "<span class='fr'>Votre mère est comment ?</span> Best answer:", o: ["Elle est petite. Elle a les cheveux gris et elle est très patiente.", "Petite.", "Ses yeux sont marron."], a: 0, exp: "Full sentences, three details: body, face, personality." },
      { t: "type", topic: "face", q: "Répondez (your father has short grey hair) : <span class='fr'>Il a les cheveux comment ?</span>", a: ["Il a les cheveux courts et gris."], alt: ["Mon père a les cheveux courts et gris."], hint: "il a les cheveux …", exp: "<span class='fr'>Il a les cheveux courts et gris.</span>" },
      { t: "order", topic: "character", q: "Construisez : <b>I would like to talk about my sister.</b>", w: ["Je", "voudrais", "parler", "de", "ma", "sœur."], exp: "<span class='fr'>Je voudrais parler de ma sœur.</span>" },
      { t: "oral", kid: "o6", mode: "talk", questions: ["<span class=\"fr\">Il ou elle s'appelle comment ?</span>", "<span class=\"fr\">Il ou elle est comment ?</span>", "<span class=\"fr\">Il ou elle a quel âge ?</span>", "<span class=\"fr\">Qu'est-ce qu'il ou elle aime ?</span>"], title: "Un membre de votre famille, 3 fois", prompt: "Parlez-moi d'un membre de votre famille.", rounds: [60, 45, 35], check: "Three steps? avoir les for hair and eyes, être for the body? Adjectives agreeing (elle est petite)? One sentence with mais? Fix one thing and go again.", model: "Je voudrais parler de mon frère. Il s'appelle Karan et il a vingt ans. Il est grand et mince, il a les cheveux courts et les yeux marron. Il est très gentil et très drôle, mais un peu timide." },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 6 (TEF): SECTION A PREPARATION ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 14, tcf: true, title: "TEF, préparation à la section A : appeler pour un partenaire de conversation",
    exam: "Language exchanges are common Section A adverts. This is still a preparation step: you ask 3 to 5 short questions with help.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Jeune homme brésilien cherche partenaire de conversation en français.</span> <span class="fr">Rencontres au café, près de la bibliothèque.</span> <span class="fr">Appelez Lucas.</span></p></div>
<p class="small">un partenaire de conversation = a conversation partner (Lesson 1), une rencontre = a meeting.</p>
<div class="info">In the real TEF, you phone the person in the advert; the examiner plays Lucas. You have 5 minutes to get information. Today is a <b>preparation step</b>: 3 to 5 short questions. Ask about the exchange and the person's personality, not about age or private life.</div>
<h4>Vos questions</h4>
<div class="rule"><span class="fr">Bonjour, je vous appelle pour l'annonce.</span><br>
About him: <span class="fr">Vous êtes étudiant ?</span> <span class="fr">Vous parlez quelles langues ?</span> <span class="fr">Vous êtes comment ? Plutôt calme ou bavard ?</span> (plutôt = rather)<br>
About the meetings (in the ad, so le / la): <span class="fr">Le café est où ?</span> <span class="fr">C'est loin de la gare ?</span> <span class="fr">Les rencontres sont le samedi ?</span></div>
<div class="tcf">To recognise Lucas at the café, you can ask: <span class="fr">Vous êtes comment ? Vous êtes grand ?</span> He answers with avoir les cheveux and être grand: this lesson.</div>`},
      { t: "teach", kid: "sta", html: "<div class=\"tcf\"><b>Stratégie TEF, section A.</b><ol style=\"margin:4px 0\"><li>Read the ad and plan <b>one question per piece of information</b> in it.</li><li>Ask one short question, listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then ask the next one.</li><li>Today: 3 to 5 questions. In later lessons you go up to about 10.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li>To start: <span class=\"fr\">Bonjour madame / monsieur, je vous appelle pour l'annonce.</span></li><li>To ask: <span class=\"fr\">Vous êtes … ?</span> / <span class=\"fr\">Le … est où ?</span></li><li>To finish: <span class=\"fr\">Merci beaucoup, au revoir !</span></li></ul></div>" },
      { t: "mc", topic: "character", q: "You want to know if Lucas is talkative:", o: ["Vous êtes bavard ?", "Vous avez bavard ?", "Vous êtes bavarde ?"], a: 0, exp: "Lucas is a man: <span class='fr'>Vous êtes bavard ?</span> with être." },
      { t: "type", topic: "character", q: "Demandez : <b>What are you like?</b> (vous)", a: ["Vous êtes comment ?"], hint: "vous êtes …", exp: "<span class='fr'>Vous êtes comment ?</span>" },
      { t: "type", topic: "places", q: "Demandez : <b>Is the café far from the station?</b>", a: ["Le café est loin de la gare ?"], alt: ["Est-ce que le café est loin de la gare ?"], hint: "loin de la …", exp: "<span class='fr'>Le café est loin de la gare ?</span>" },
      { t: "order", topic: "character", q: "Construisez : <b>Which languages do you speak?</b>", w: ["Vous", "parlez", "quelles", "langues ?"], exp: "<span class='fr'>Vous parlez quelles langues ?</span> (Lesson 2)" },
      { t: "oral", kid: "o6e", mode: "talk", title: "Votre appel, 3 fois", prompt: "Vous appelez Lucas : dites bonjour, puis posez quatre questions sur lui et sur les rencontres.", rounds: [50, 40, 30], check: "A polite start? vous in every question? être + adjective for personality? Voice going up?", model: "Bonjour, je vous appelle pour l'annonce. Vous êtes étudiant ? Vous parlez quelles langues ? Vous êtes comment ? Le café est où ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 7: READING ===================== */
  {
    id: "s7", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : le message d'Aïcha", tef: "TEF, compréhension écrite : le message d'Aïcha" },
    exam: { tcf: "In TCF reading, short messages test details: read each question, then find the one sentence that answers it.", tef: "In TEF reading, short messages test details: read each question, then find the one sentence that answers it." },
    blocks: [
      { t: "teach", html: `
<p>Aïcha writes to her friend Emma about her new colleague.</p><div class="tip">New words: <span class="fr">une collègue</span> = a colleague (Lesson 3), <span class="fr">nouvelle</span> = new (feminine), <span class="fr">ensemble</span> = together.</div>
<div class="reading">
<p><span class="fr">Salut Emma ! Au bureau, j'ai une nouvelle collègue. Elle s'appelle Rosa et elle parle espagnol et français.</span></p>
<p><span class="fr">Elle est petite, elle a les cheveux longs et frisés et les yeux noirs. Elle porte toujours des lunettes rouges !</span></p>
<p><span class="fr">Rosa est très drôle et très généreuse, mais elle est un peu bavarde. Elle est aussi sportive : le samedi, elle joue au tennis.</span></p>
<p><span class="fr">Le midi, nous déjeunons ensemble au café en face du bureau. C'est une bonne amie maintenant !</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "Rosa est…", o: ["grande", "petite", "âgée"], a: 1, exp: "<span class='fr'>Elle est petite.</span>" },
      { t: "mc", topic: "reading", q: "Rosa a les cheveux…", o: ["courts et noirs", "longs et frisés", "blonds et raides"], a: 1, exp: "<span class='fr'>Elle a les cheveux longs et frisés.</span>" },
      { t: "mc", topic: "reading", q: "Ses lunettes sont…", o: ["noires", "rouges", "vertes"], a: 1, exp: "<span class='fr'>Elle porte toujours des lunettes rouges !</span>" },
      { t: "mc", topic: "reading", q: "Le caractère de Rosa : elle est un peu…", o: ["timide", "bavarde", "sérieuse"], a: 1, exp: "<span class='fr'>Elle est un peu bavarde.</span>" },
      { t: "mc", topic: "reading", q: "Vrai ou faux : Aïcha et Rosa déjeunent ensemble.", o: ["Vrai", "Faux"], a: 0, exp: "Vrai: <span class='fr'>Le midi, nous déjeunons ensemble au café.</span>" },
      { t: "type", topic: "reading", q: "Imaginez que vous êtes Aïcha (relisez son message). Répondez à sa place : <span class='fr'>Votre collègue est comment ?</span>", a: ["Elle est petite, elle a les cheveux longs et frisés et les yeux noirs."], alt: ["Elle est très drôle et très généreuse.", "Elle est petite et elle a les cheveux longs et frisés.", "Elle est très drôle et très généreuse, mais elle est un peu bavarde."], hint: "elle est … / elle a les cheveux …", exp: "<span class='fr'>Elle est petite, elle a les cheveux longs et frisés et les yeux noirs.</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s7d", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : un message de l'école", tef: "TEF, compréhension écrite : un avis" },
    exam: { tcf: "The TCF reading test (39 questions, 60 minutes) starts with very simple messages and notices, then ads, menus and timetables. For each question, one answer is correct.", tef: "The TEF reading test (40 questions, 60 minutes) starts with everyday documents: flyers, notices, small ads. Read the questions first, then find the answer in the document." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez le message.</p><div class=\"info\"><b>Format TCF.</b> Short messages like this one come early in the reading test. Read the question, then find the sentence that answers it.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">les parents d'élèves</span> = the parents of pupils, <span class=\"fr\">une nouvelle professeure</span> = a new teacher (woman).</div><div class=\"reading\"><p><b>Aux parents d'élèves</b></p><p><span class=\"fr\">Bonjour ! La classe de vos enfants a une nouvelle professeure. Elle s'appelle Madame Nkosi.</span></p><p><span class=\"fr\">Elle est grande, elle a les cheveux courts et blancs. Elle est très patiente et très gentille.</span></p><p><span class=\"fr\">Madame Nkosi parle français, anglais et zoulou.</span></p></div>", tef: "<p>Lisez l'avis.</p><div class=\"info\"><b>Format TEF.</b> Notices like this one come early in the reading test. Read the question, then find its key word in the notice.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">un avis de recherche</span> = a missing notice, <span class=\"fr\">un chien</span> = a dog (Lesson 6).</div><div class=\"reading\"><p><b>Avis de recherche : notre chien Pistache</b></p><p><span class=\"fr\">Pistache est un petit chien blanc avec les yeux noirs et les oreilles marron.</span></p><p><span class=\"fr\">Il est gentil et un peu timide. Il porte un collier rouge.</span></p><p><span class=\"fr\">Il habite rue Laurier, en face du parc. Appelez la famille Dubois.</span></p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Read the <b>question</b> first.</li><li>Find its key word in the text: hair, eyes, a language, a personality word.</li><li>Read only that sentence again, then choose. You don't need to understand every word.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Look at the <b>type</b> of document (notice, flyer, ad): it tells you what it is for.</li><li>Read the question, find its key word in the document, read that sentence again.</li><li>Unknown words (<i>oreilles, collier</i>) are often not needed: answer with what you know.</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "La nouvelle professeure s'appelle…", o: ["Madame Nkosi", "Madame Dubois", "Madame Laurier"], a: 0, exp: "<span class='fr'>Elle s'appelle Madame Nkosi.</span>" },
      { t: "mc", kid: "d2", exam: "tcf", topic: "reading", q: "Elle a les cheveux…", o: ["longs et noirs", "courts et blancs", "courts et blonds"], a: 1, exp: "<span class='fr'>Elle a les cheveux courts et blancs.</span>" },
      { t: "mc", kid: "d3", exam: "tcf", topic: "reading", q: "Elle est…", o: ["patiente et gentille", "bavarde et drôle", "timide et sérieuse"], a: 0, exp: "<span class='fr'>Elle est très patiente et très gentille.</span>" },
      { t: "mc", kid: "d4", exam: "tcf", topic: "reading", q: "Combien de langues parle Madame Nkosi ?", o: ["deux", "trois", "quatre"], a: 1, exp: "<span class='fr'>français, anglais et zoulou</span>: three languages. combien = how many." },
      { t: "mc", kid: "e1", exam: "tef", topic: "reading", q: "Pistache est…", o: ["un grand chien noir", "un petit chien blanc", "un petit chien marron"], a: 1, exp: "<span class='fr'>Pistache est un petit chien blanc.</span>" },
      { t: "mc", kid: "e2", exam: "tef", topic: "reading", q: "Ses yeux sont…", o: ["noirs", "marron", "bleus"], a: 0, exp: "<span class='fr'>avec les yeux noirs</span>" },
      { t: "mc", kid: "e3", exam: "tef", topic: "reading", q: "Le caractère de Pistache :", o: ["gentil et un peu timide", "bavard et drôle", "sportif et actif"], a: 0, exp: "<span class='fr'>Il est gentil et un peu timide.</span>" },
      { t: "mc", kid: "e4", exam: "tef", topic: "reading", q: "La famille Dubois habite…", o: ["en face du parc", "à côté de la gare", "près de l'école"], a: 0, exp: "<span class='fr'>rue Laurier, en face du parc</span>" }
    ]
  },
  /* ===================== STAGE 8: FINAL CHALLENGE ===================== */
  {
    id: "s8", part: 2, minutes: 10, title: "Défi final",
    blocks: [
      { t: "teach", html: `<p>Everything from today, mixed with earlier lessons. Try without hints.</p>` },
      { t: "mc", topic: "face", q: "Trouvez l'erreur : <i>Elle est les yeux bleus.</i>", o: ["Elle a les yeux bleus.", "Elle a des yeux bleus.", "Elle est yeux bleus."], a: 0, exp: "Eyes use avoir + les: <span class='fr'>Elle a les yeux bleus.</span>" },
      { t: "mc", topic: "place", q: "Trouvez l'erreur : <i>une maison belle</i>", o: ["une belle maison", "une beau maison", "une maison beau"], a: 0, exp: "beau goes before the noun: <span class='fr'>une belle maison</span>." },
      { t: "mc", topic: "face", q: "Trouvez l'erreur : <i>Il a les cheveux blond.</i>", o: ["Il a les cheveux blonds.", "Il a les cheveux blonde.", "Il a le cheveux blond."], a: 0, exp: "cheveux is plural: <span class='fr'>blonds</span>." },
      { t: "gaps", topic: "body", q: "Complétez :", text: "Mon grand-père ___ une barbe. Il ___ petit et il ___ les cheveux blancs.", a: [["a"], ["est"], ["a"]], hint: "beard / body / hair", exp: "Gap 1: a beard with avoir: <span class='fr'>a</span>. Gap 2: body with être: <span class='fr'>est</span>. Gap 3: hair with avoir: <span class='fr'>a</span>." },
      { t: "type", topic: "place", q: "Traduisez : <b>She is a nice young woman.</b>", a: ["C'est une jeune femme sympathique."], alt: ["Elle est une jeune femme sympathique.", "C'est une jeune femme gentille."], hint: "c'est une jeune femme …", exp: "<span class='fr'>C'est une jeune femme sympathique.</span> jeune before, sympathique after." },
      { t: "type", topic: "character", q: "Traduisez : <b>My husband is generous, but a little shy.</b>", a: ["Mon mari est généreux, mais un peu timide."], alt: ["Mon mari est généreux mais un peu timide."], hint: "généreux, un peu", exp: "<span class='fr'>Mon mari est généreux, mais un peu timide.</span>" },
      { t: "type", topic: "face", q: "Traduisez : <b>Her son has green eyes.</b>", a: ["Son fils a les yeux verts."], hint: "son fils a les yeux …", exp: "<span class='fr'>Son fils a les yeux verts.</span>" },
      { t: "mc", topic: "character", q: "<span class='fr'>Ma cousine est ___ et ___ .</span> (sporty, generous)", o: ["sportive / généreuse", "sportif / généreux", "sportive / généreux"], a: 0, exp: "Feminine: <span class='fr'>sportive</span>, <span class='fr'>généreuse</span>." },
      { t: "order", topic: "place", q: "Construisez : <b>He is a tall boy with short hair.</b>", w: ["C'est", "un", "grand", "garçon", "avec", "les", "cheveux", "courts."], exp: "<span class='fr'>C'est un grand garçon avec les cheveux courts.</span>" }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 40, homework: true, title: "Travail supplémentaire",
    exam: "Do it today or tomorrow. Say every answer out loud, even the written ones.",
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b><br><b>Mots actifs</b> (learn them to use when you speak and write): <span class=\"fr\">les yeux</span>, <span class=\"fr\">les cheveux</span>, <span class=\"fr\">longs</span>, <span class=\"fr\">courts</span>, <span class=\"fr\">blonds</span>, <span class=\"fr\">bruns</span>, <span class=\"fr\">marron</span>, <span class=\"fr\">une barbe</span>, <span class=\"fr\">grand</span>, <span class=\"fr\">petit</span>, <span class=\"fr\">mince</span>, <span class=\"fr\">jeune</span>, <span class=\"fr\">âgé</span>, <span class=\"fr\">beau, belle</span>, <span class=\"fr\">vieux, vieille</span>, <span class=\"fr\">bon, bonne</span>, <span class=\"fr\">nouveau, nouvelle</span>, <span class=\"fr\">généreux</span>, <span class=\"fr\">patient</span>, <span class=\"fr\">bavard</span>, <span class=\"fr\">Il est comment ?</span>, <span class=\"fr\">un peu</span>, <span class=\"fr\">très</span><br><b>Mots à reconnaître</b> (understand them when you read and listen; you do not need to use them yet): <span class=\"fr\">un œil</span>, <span class=\"fr\">frisés</span>, <span class=\"fr\">raides</span>, <span class=\"fr\">fort</span>, <span class=\"fr\">un bel homme</span>, <span class=\"fr\">un vieil ami</span>, <span class=\"fr\">un sac à dos</span>, <span class=\"fr\">attendre</span>, <span class=\"fr\">une rencontre</span>, <span class=\"fr\">plutôt</span>, <span class=\"fr\">ensemble</span>, <span class=\"fr\">un avis de recherche</span>, <span class=\"fr\">les oreilles</span>, <span class=\"fr\">un collier</span></div>" },
      { t: "teach", html: `
<p>Your extra work, about 40 minutes:</p>
<ol><li><b>Drills</b> (12 questions).</li><li><b>Writing:</b> describe a friend.</li><li><b>Speaking:</b> two exam questions, recorded.</li><li><b>Quick answers out loud.</b></li></ol>
<h4>Part 1: drills</h4>`},
      { t: "mc", topic: "face", q: "<span class='fr'>Mon fils ___ les cheveux courts.</span>", o: ["est", "a"], a: 1, exp: "Hair: avoir. <span class='fr'>Mon fils a les cheveux courts.</span>" },
      { t: "mc", topic: "place", q: "a new friend (a man):", o: ["un nouveau ami", "un ami nouveau", "un nouvel ami"], a: 2, exp: "Before a vowel, nouveau becomes <span class='fr'>nouvel</span>: <span class='fr'>un nouvel ami</span>. Like bel and vieil: recognise it." },
      { t: "mc", topic: "character", q: "<span class='fr'>Mes sœurs sont très ___ .</span> (talkative)", o: ["bavard", "bavardes", "bavards"], a: 1, exp: "Feminine plural: <span class='fr'>bavardes</span>." },
      { t: "type", topic: "face", q: "Traduisez : <b>He has brown eyes.</b>", a: ["Il a les yeux marron."], hint: "marron never changes", exp: "<span class='fr'>Il a les yeux marron.</span>" },
      { t: "type", topic: "body", q: "Traduisez : <b>My grandmother is short and old.</b>", a: ["Ma grand-mère est petite et âgée."], hint: "feminine", exp: "<span class='fr'>Ma grand-mère est petite et âgée.</span>" },
      { t: "type", topic: "place", q: "Traduisez : <b>a beautiful dress</b>", a: ["une belle robe"], hint: "belle before", exp: "<span class='fr'>une belle robe</span>" },
      { t: "type", topic: "character", q: "Écrivez le féminin : <b>généreux</b>", a: ["généreuse"], hint: "-eux → -euse", exp: "<span class='fr'>généreuse</span>" },
      { t: "gaps", topic: "place", q: "Complétez (one before, one after) :", text: "C'est un ___ homme ___ . (old, funny)", a: [["vieux"], ["drôle"]], hint: "vieux before, drôle after", exp: "Gap 1: vieux goes before: <span class='fr'>vieux</span>. Gap 2: drôle goes after: <span class='fr'>drôle</span>." },
      { t: "gaps", topic: "face", q: "Complétez :", text: "Ma fille ___ les yeux ___ (blue) et les cheveux ___ (long).", a: [["a"], ["bleus"], ["longs"]], hint: "avoir / masculine plural twice", exp: "Gap 1: avoir: <span class='fr'>a</span>. Gaps 2 and 3: yeux and cheveux are masculine plural: <span class='fr'>bleus</span>, <span class='fr'>longs</span>." },
      { t: "type", topic: "character", q: "Traduisez : <b>What is your teacher like?</b> (vous)", a: ["Votre professeur est comment ?"], alt: ["Votre professeure est comment ?"], hint: "… est comment ?", exp: "<span class='fr'>Votre professeur est comment ?</span>" },
      { t: "type", topic: "face", q: "Traduisez : <b>She has short black hair.</b>", a: ["Elle a les cheveux courts et noirs."], alt: ["Elle a les cheveux noirs et courts."], hint: "two adjectives with et", exp: "<span class='fr'>Elle a les cheveux courts et noirs.</span>" },
      { t: "order", topic: "character", q: "Construisez : <b>My friend is very patient and very kind.</b>", w: ["Mon", "ami", "est", "très", "patient", "et", "très", "gentil."], exp: "<span class='fr'>Mon ami est très patient et très gentil.</span>" },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1 (écrit).</b><ol style=\"margin:4px 0\"><li>Start with <span class=\"fr\">Bonjour</span> + the name (to a friend: <span class=\"fr\">Salut</span>).</li><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>End with <span class=\"fr\">Au revoir,</span> + your name.</li><li>Check: avoir les for hair and eyes, adjectives agreeing and in the right place, then count the words.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF (écrit).</b><ol style=\"margin:4px 0\"><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>Use short, correct sentences: the examiner counts mistakes, not long words.</li><li>Check: avoir les for hair and eyes, adjectives agreeing and in the right place, then count the words.</li></ol></div>" } },
      { t: "teach", kid: "wg0", html: "<h4>Étape 1 : écrit guidé</h4><div class=\"info\"><b>Writing in three steps.</b> 1. Guided: complete a model text with the word bank. 2. Alone: write your own text for the same task, with no help (the model stays hidden). 3. Check: press <b>Vérifier mon texte</b>, correct what it shows, then compare with the model.</div>" },
      { t: "gaps", kid: "wg", q: "Complétez le modèle avec la banque de mots : <b>a · bonne · drôle · est · les · longs</b>", text: "Salut Pedro ! Mon amie Leila ___ grande et mince. Elle a ___ cheveux ___ et noirs. Elle ___ dix-neuf ans. Elle est très ___ et très gentille. C'est une ___ amie !", a: [["est"], ["les"], ["longs"], ["a"], ["drôle"], ["bonne"]], hint: "a · bonne · drôle · est · les · longs", exp: "Gap 1: <span class=\"fr\">est</span> (the body with être). Gap 2: <span class=\"fr\">les</span> (avoir + les cheveux). Gap 3: <span class=\"fr\">longs</span> (cheveux is masculine plural). Gap 4: <span class=\"fr\">a</span> (age with avoir). Gap 5: <span class=\"fr\">drôle</span> (personality, after être). Gap 6: <span class=\"fr\">bonne</span> (bon goes before the noun, feminine)." },
      { t: "write", id: "w1", title: "Étape 2, seul : Décrire un ami ou une amie",
        prompt: { tcf: "<b>Préparation à la tâche 1 du TCF.</b> This is writing practice, not yet the full exam format (the exam asks 60 to 120 words). In the exam, Task 1 is a short message to a friend, a neighbour or a colleague, where you describe or give information. Write a message of <b>60 to 80 words</b> to a friend to describe another friend: name, age or job, body, hair and eyes, personality, and what he or she likes. Use only French from Lessons 1 to 9.", tef: "<b>Préparation à la section A du TEF.</b> This is writing practice, not the TEF format (the exam asks at least 80 words). In the exam you continue a short news article; that needs the past tense, which comes later in Level 1. Here you train the base of every TEF text: short, correct sentences. Write <b>60 to 80 words</b> to describe a friend: name, age or job, body, hair and eyes, personality, and what he or she likes. Use only French from Lessons 1 to 9." },
        checklist: ["The name of your friend (il / elle s'appelle …)", "The body with être (grand, petit, mince…)", "Hair or eyes with avoir les (il a les cheveux …)", "Two personality words, one with très or un peu", "One sentence with mais"],
        checks: [
          function(t){ return / (s'appelle|s'appellent) /.test(t); },
          function(t){ return / (est|sont) (très |assez |un peu )?(grand|grande|petit|petite|mince|fort|forte|jeune|âgé|âgée|grands|grandes|petits|petites)[ ,.]/.test(t); },
          function(t){ return / (a|ai|ont|as) les (cheveux|yeux) /.test(t); },
          function(t){ return / (très|un peu|assez) (gentil|gentille|drôle|sympathique|calme|timide|sérieux|sérieuse|généreux|généreuse|patient|patiente|bavard|bavarde|sportif|sportive|actif|active|intelligent|intelligente)/.test(t); },
          function(t){ return / mais /.test(t); }
        ],
        min: 60, max: 80,
        model: "Salut Pedro ! Je voudrais parler de mon amie. Elle s'appelle Leila, elle a dix-neuf ans et elle est étudiante. Elle est grande et mince. Elle a les cheveux longs et noirs et les yeux marron. Elle est très drôle et très gentille, mais elle est un peu bavarde ! Elle adore le sport et la musique. C'est une bonne amie. Au revoir, Sami" },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: quick answers out loud</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : tout ensemble", items: [
        { cue: "She has green eyes.", fr: "Elle a les yeux verts." },
        { cue: "He has long hair.", fr: "Il a les cheveux longs." },
        { cue: "My mother is short.", fr: "Ma mère est petite." },
        { cue: "a young man", fr: "un jeune homme" },
        { cue: "a beautiful girl", fr: "une belle fille" },
        { cue: "He is funny, but a little shy.", fr: "Il est drôle, mais un peu timide." },
        { cue: "What is she like?", fr: "Elle est comment ?" } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 25,
      how: "Press <b>Écouter</b>, then <b>Enregistrer</b> and answer with the truth about you, in full sentences.",
      questions: [
        { q: "Vous avez les cheveux comment ?", en: "What is your hair like? (j'ai les cheveux …)", model: "J'ai les cheveux courts et noirs." },
        { q: "Et les yeux ?", en: "And your eyes? (j'ai les yeux …)", model: "J'ai les yeux marron." },
        { q: "Votre meilleur ami est comment ?", en: "What is your best friend like? (meilleur = best)", model: "Mon meilleur ami est grand et très drôle." },
        { q: "Vous êtes comment, vous ?", en: "And you, what are you like? Two personality words.", model: "Je suis calme et patient, mais un peu timide." }
      ],
      check: "avoir les for hair and eyes? Adjectives agreeing? Record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : répondez à 3 questions",
      seconds: 40,
      questions: [
        { q: "Parlez-moi d'un membre de votre famille.", en: "Tell me about a member of your family.", model: "Je voudrais parler de ma sœur. Elle s'appelle Divya et elle a dix-neuf ans. Elle est étudiante." },
        { q: "Elle est comment ? Il est comment ?", en: "What does he or she look like?", model: "Elle est petite et mince. Elle a les cheveux longs et les yeux noirs." },
        { q: "Et son caractère ?", en: "And his or her personality?", model: "Elle est très drôle et très généreuse, mais un peu bavarde !" }
      ],
      check: "Three steps? avoir les cheveux / les yeux? Adjectives agreeing with the person?"
    },
      tef: {
      title: "Simulation d'examen : posez la bonne question",
      seconds: 20,
      questions: [
        { q: "Oui, je suis étudiant à l'université.", en: "You phone Lucas about the language exchange. This is his answer. Start politely and ask the question that gets it.", model: "Bonjour, je vous appelle pour l'annonce. Vous êtes étudiant ?" },
        { q: "Je parle portugais, anglais et un peu français.", en: "This is his answer. Ask the question that gets it.", model: "Vous parlez quelles langues ?" },
        { q: "Je suis plutôt calme, mais très sympathique !", en: "This is his answer. Ask the question that gets it.", model: "Vous êtes comment ?" },
        { q: "Le café est en face de la bibliothèque.", en: "This is his answer. Ask the question that gets it.", model: "Le café est où ?" }
      ],
      check: "A polite start? vous in every question? Voice going up?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 1 minute chacune",
      seconds: 60,
      questions: [
        { q: "Parlez-moi de votre meilleur ami ou de votre meilleure amie.", en: "Tell me about your best friend. (meilleur / meilleure = best)", model: "Ma meilleure amie s'appelle Leila. Elle est grande et mince, elle a les cheveux longs et noirs. Elle est très drôle, mais un peu bavarde. Elle adore la musique." },
        { q: "Décrivez une personne de votre famille.", en: "Describe a person in your family.", model: "Mon grand-père est petit et âgé. Il a les cheveux blancs et une barbe. Il est très calme et très patient avec les enfants." }
      ],
      check: "Speak for the full minute. Listen back: les yeux /le.zjø/ with the link? Adjectives in the right place?"
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  sounds: { label: "Les sons : yeux, cheveux, belle", rule: "les yeux /le.zjø/ (link), les cheveux /le.ʃə.vø/, beau /bo/, belle /bɛl/, vieux /vjø/, vieille /vjɛj/.", items: [
    { t: "mc", q: "<span class='fr'>les yeux</span>", o: ["/le.zjø/", "/le.jø/"], a: 0, exp: "Link: <span class='ipa'>/le.zjø/</span>." },
    { t: "mc", q: "Listen: <button class='play' data-say='belle'>Écouter</button>", o: ["beau", "belle"], a: 1, exp: "<span class='ipa'>/bɛl/</span>" },
    { t: "mc", q: "Listen: <button class='play' data-say='les cheveux'>Écouter</button>", o: ["the eyes", "the hair"], a: 1, exp: "<span class='fr'>les cheveux</span> = the hair." },
    { t: "mc", q: "<span class='fr'>vieille</span> sounds like…", o: ["/vjɛj/", "/vjø/"], a: 0, exp: "<span class='ipa'>/vjɛj/</span>; vieux is /vjø/." } ] },
  face: { label: "Il a les yeux bleus", rule: "Hair and eyes: avoir + les + noun + adjective (masculine plural): il a les yeux bleus, elle a les cheveux longs. marron never changes.", items: [
    { t: "mc", q: "<span class='fr'>Elle ___ les cheveux courts.</span>", o: ["est", "a"], a: 1, exp: "<span class='fr'>Elle a les cheveux courts.</span>" },
    { t: "mc", q: "<span class='fr'>Il a les yeux ___ .</span> (green)", o: ["vert", "verts"], a: 1, exp: "<span class='fr'>verts</span>" },
    { t: "type", q: "Traduisez : <b>I have blue eyes.</b>", a: ["J'ai les yeux bleus."], hint: "avoir les", exp: "<span class='fr'>J'ai les yeux bleus.</span>" },
    { t: "type", q: "Traduisez : <b>She has blond hair.</b>", a: ["Elle a les cheveux blonds."], hint: "blonds", exp: "<span class='fr'>Elle a les cheveux blonds.</span>" } ] },
  body: { label: "Le corps et l'âge", rule: "The body with être + adjective (grand, petit, mince, jeune, âgé); age with avoir … ans.", items: [
    { t: "mc", q: "<span class='fr'>Mon frère ___ grand.</span>", o: ["a", "est"], a: 1, exp: "<span class='fr'>Mon frère est grand.</span>" },
    { t: "mc", q: "<span class='fr'>Ma sœur ___ quinze ans.</span>", o: ["est", "a"], a: 1, exp: "<span class='fr'>Ma sœur a quinze ans.</span>" },
    { t: "type", q: "Traduisez : <b>She is slim.</b>", a: ["Elle est mince."], hint: "mince", exp: "<span class='fr'>Elle est mince.</span>" },
    { t: "type", q: "Traduisez : <b>My grandmother is old.</b>", a: ["Ma grand-mère est âgée."], hint: "âgée", exp: "<span class='fr'>Ma grand-mère est âgée.</span>" } ] },
  place: { label: "Avant ou après le nom ?", rule: "Most adjectives after the noun. Before: grand, petit, jeune, vieux, beau, joli, bon, nouveau. Feminine: belle, vieille, nouvelle, bonne.", items: [
    { t: "mc", q: "a young woman", o: ["une jeune femme", "une femme jeune"], a: 0, exp: "<span class='fr'>une jeune femme</span>" },
    { t: "mc", q: "a calm man", o: ["un calme homme", "un homme calme"], a: 1, exp: "<span class='fr'>un homme calme</span>" },
    { t: "type", q: "Traduisez : <b>a beautiful house</b>", a: ["une belle maison"], hint: "belle before", exp: "<span class='fr'>une belle maison</span>" },
    { t: "type", q: "Traduisez : <b>an old lady</b>", a: ["une vieille dame"], hint: "vieille before", exp: "<span class='fr'>une vieille dame</span>" } ] },
  character: { label: "Le caractère", rule: "Il est comment ? gentil / gentille, drôle, timide, généreux / généreuse, patient / patiente, bavard / bavarde, sportif / sportive. un peu, très, assez.", items: [
    { t: "mc", q: "<span class='fr'>Elle est ___ .</span> (generous)", o: ["généreux", "généreuse"], a: 1, exp: "<span class='fr'>généreuse</span>" },
    { t: "mc", q: "talkative", o: ["bavard", "timide"], a: 0, exp: "<span class='fr'>bavard</span>" },
    { t: "type", q: "Traduisez : <b>What is he like?</b>", a: ["Il est comment ?"], hint: "comment", exp: "<span class='fr'>Il est comment ?</span>" },
    { t: "type", q: "Traduisez : <b>He is a little shy.</b>", a: ["Il est un peu timide."], hint: "un peu", exp: "<span class='fr'>Il est un peu timide.</span>" } ] },
  places: { label: "Rappel : au, du, à côté de", rule: "à + le = au, de + le = du, près de / loin de / en face de (Lesson 7).", items: [
    { t: "mc", q: "<span class='fr'>loin ___ gare</span>", o: ["du", "de la"], a: 1, exp: "<span class='fr'>loin de la gare</span>" },
    { t: "mc", q: "<span class='fr'>en face ___ parc</span>", o: ["du", "de le"], a: 0, exp: "<span class='fr'>en face du parc</span>" },
    { t: "type", q: "Traduisez : <b>at the café</b>", a: ["au café"], hint: "à + le", exp: "<span class='fr'>au café</span>" },
    { t: "type", q: "Traduisez : <b>near the library</b>", a: ["près de la bibliothèque"], hint: "de la", exp: "<span class='fr'>près de la bibliothèque</span>" } ] }
};

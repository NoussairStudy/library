/* LinguaSolo – Lesson 5 content: nouns, masculine / feminine and plural (Grammaire progressive débutant, chapters 10 and 11).
   Markup helpers: <span class="fr">…</span> = French with a sound icon; <button class="play" data-say="…"> = audio without text. */
const LESSON = {
  id: "tcf-s1-l05",
  course: "French & Exam TCF Canada / TEF Canada",
  number: 5,
  total: 100,
  title: "Les gens et les choses : masculin, féminin, pluriel",
  subtitle: "Jobs for men and women (vendeur / vendeuse, acteur / actrice), the gender of things (un bureau, une table), plurals (des bureaux, des journaux), and talking about the jobs in your family",
  short: { s7d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Échauffement", s1: "Les sons", s2: "Les gens", s3: "Les choses", s4: "Le pluriel", s5: "Écoute", s6: "TCF tâches 1 et 2", s6e: "TEF section A", s7: "Lecture", s8: "Défi final", hw: "Travail supplémentaire" },
  canSay: [
    "Say a job for a man or a woman: <span class='fr'>un vendeur</span>, <span class='fr'>une vendeuse</span>; <span class='fr'>un pharmacien</span>, <span class='fr'>une pharmacienne</span>",
    "Name things around you with the right un or une: <span class='fr'>un ordinateur</span>, <span class='fr'>une chaise</span>, <span class='fr'>un bureau</span>",
    "Make nouns plural: <span class='fr'>des livres</span>, <span class='fr'>des bureaux</span>, <span class='fr'>des hôpitaux</span>, <span class='fr'>des pays</span>",
    "Hear the difference: <span class='fr'>un musicien</span> / <span class='fr'>une musicienne</span>, <span class='fr'>un serveur</span> / <span class='fr'>une serveuse</span>",
    "Talk about the jobs in your family: <span class='fr'>Ma mère est vendeuse et mes frères sont cuisiniers.</span>"
  ],
  introHtml: { tcf: "<div class='info'>In this lesson you learn how French nouns work: <b>masculine or feminine</b> for people (a man or a woman) and for things, and the <b>plural</b>. You use them to talk about jobs, the people you know and the things around you.<br><br>As always: first a warm-up on Lesson 4, then one rule at a time with drills, speaking out loud after each rule, a short dialogue to shadow, and a TCF Task 1 practice. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>",
    tef: "<div class='info'>In this lesson you learn how French nouns work: <b>masculine or feminine</b> for people (a man or a woman) and for things, and the <b>plural</b>. You use them to talk about jobs, the people you know and the things around you.<br><br>As always: first a warm-up on Lesson 4, then one rule at a time with drills, speaking out loud after each rule, a short dialogue to shadow, and a TEF Section A practice: you phone about a job advert. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>" },
  aboutHtml: { tcf: "<h3>Why this matters for the TCF</h3><p>In <b>Speaking Task 1</b> the examiner often asks <span class='fr'>Qu'est-ce que vous faites dans la vie ?</span> and about your family. A wrong ending (<i>ma mère est vendeur</i>) is heard at once. In the listening and reading tests, the ending of a noun often tells you if it is a man, a woman, one person or several.</p>",
    tef: "<h3>Why this matters for the TEF</h3><p>Job adverts are a classic in <b>Speaking Section A</b>: <span class='fr'>Restaurant cherche serveurs et cuisiniers.</span> You must understand who they are looking for and ask the right questions. In the listening and reading tests, the ending of a noun often tells you if it is a man, a woman, one person or several.</p>" },
  breakHtml: "<div class='info'>Half-time check. Four questions about people you know and their jobs. Record, listen to yourself, compare with the model, then <b>record a second time</b>.</div>",
  nextLesson: "Leçon 6 (un, une, des ou le, la, les)",
  videos: {
    gender: { label: "masculine and feminine", list: [
      { id: "V7AjuIDn4oU", title: "Feminine or Masculine words in French? Understanding French genders!", channel: "Learn French With Alexa", min: 6 }
    ]},
    jobs: { label: "jobs for men and women", list: [
      { id: "wvqBPnW3mWE", title: "French Professions: Master Masculine & Feminine Job Titles!", channel: "French Stepwise", min: 5 }
    ]},
    plural: { label: "the plural of nouns", list: [
      { id: "DojcEIegsNc", title: "French Plural Nouns Made Easy: -s, -x or -aux?", channel: "Polyglot K", min: 7 }
    ]}
  },
  stages: [
  /* ===================== WARM-UP: LESSON 4 ===================== */
  {
    id: "s0", part: 1, minutes: 7, title: "Échauffement : rappel de la leçon 4",
    exam: "A few minutes on the last lesson before anything new. These are the points most students still get wrong after the review.",
    blocks: [
      { t: "teach", kid: "abc", html: `<h4>Révision : l'alphabet et les sons</h4><div class="info">A quick look back: press a letter to hear its name, and a word to hear the sound in a word. The symbols between slashes show the sound. You don't need to learn them: they are a help to read the sound.</div><div class="abcwrap"><table class="abc"><tr><th>Letter</th><th>Its name</th><th>Its sound in words</th><th>Example</th></tr><tr><td><button class="play abcl" type="button" data-say="A">Aa</button></td><td><span class="ipa">/a/</span></td><td><span class="ipa">/a/</span></td><td><span class="fr">ami</span></td></tr><tr><td><button class="play abcl" type="button" data-say="B">Bb</button></td><td><span class="ipa">/be/</span></td><td><span class="ipa">/b/</span></td><td><span class="fr">bonjour</span></td></tr><tr><td><button class="play abcl" type="button" data-say="C">Cc</button></td><td><span class="ipa">/se/</span></td><td><span class="ipa">/k/, /s/ *</span></td><td><span class="fr">café</span>, <span class="fr">merci</span></td></tr><tr><td><button class="play abcl" type="button" data-say="D">Dd</button></td><td><span class="ipa">/de/</span></td><td><span class="ipa">/d/</span></td><td><span class="fr">dix</span></td></tr><tr><td><button class="play abcl" type="button" data-say="E">Ee</button></td><td><span class="ipa">/ə/</span></td><td><span class="ipa">/ə/</span></td><td><span class="fr">le</span></td></tr><tr><td><button class="play abcl" type="button" data-say="F">Ff</button></td><td><span class="ipa">/ɛf/</span></td><td><span class="ipa">/f/</span></td><td><span class="fr">femme</span></td></tr><tr><td><button class="play abcl" type="button" data-say="G">Gg</button></td><td><span class="ipa">/ʒe/</span></td><td><span class="ipa">/ɡ/, /ʒ/ *</span></td><td><span class="fr">garçon</span>, <span class="fr">âge</span></td></tr><tr><td><button class="play abcl" type="button" data-say="H">Hh</button></td><td><span class="ipa">/aʃ/</span></td><td><span class="ipa">silent</span></td><td><span class="fr">hôtel</span></td></tr><tr><td><button class="play abcl" type="button" data-say="I">Ii</button></td><td><span class="ipa">/i/</span></td><td><span class="ipa">/i/</span></td><td><span class="fr">ici</span></td></tr><tr><td><button class="play abcl" type="button" data-say="J">Jj</button></td><td><span class="ipa">/ʒi/</span></td><td><span class="ipa">/ʒ/</span></td><td><span class="fr">je</span></td></tr><tr><td><button class="play abcl" type="button" data-say="K">Kk</button></td><td><span class="ipa">/ka/</span></td><td><span class="ipa">/k/</span></td><td><span class="fr">kilo</span></td></tr><tr><td><button class="play abcl" type="button" data-say="L">Ll</button></td><td><span class="ipa">/ɛl/</span></td><td><span class="ipa">/l/</span></td><td><span class="fr">livre</span></td></tr><tr><td><button class="play abcl" type="button" data-say="M">Mm</button></td><td><span class="ipa">/ɛm/</span></td><td><span class="ipa">/m/</span></td><td><span class="fr">mère</span></td></tr><tr><td><button class="play abcl" type="button" data-say="N">Nn</button></td><td><span class="ipa">/ɛn/</span></td><td><span class="ipa">/n/</span></td><td><span class="fr">non</span></td></tr><tr><td><button class="play abcl" type="button" data-say="O">Oo</button></td><td><span class="ipa">/o/</span></td><td><span class="ipa">/o/, /ɔ/</span></td><td><span class="fr">moto</span>, <span class="fr">porte</span></td></tr><tr><td><button class="play abcl" type="button" data-say="P">Pp</button></td><td><span class="ipa">/pe/</span></td><td><span class="ipa">/p/</span></td><td><span class="fr">père</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Q">Qq</button></td><td><span class="ipa">/ky/</span></td><td><span class="ipa">/k/</span></td><td><span class="fr">quatre</span></td></tr><tr><td><button class="play abcl" type="button" data-say="R">Rr</button></td><td><span class="ipa">/ɛʁ/</span></td><td><span class="ipa">/ʁ/</span></td><td><span class="fr">rue</span></td></tr><tr><td><button class="play abcl" type="button" data-say="S">Ss</button></td><td><span class="ipa">/ɛs/</span></td><td><span class="ipa">/s/, /z/ **</span></td><td><span class="fr">sac</span>, <span class="fr">rose</span></td></tr><tr><td><button class="play abcl" type="button" data-say="T">Tt</button></td><td><span class="ipa">/te/</span></td><td><span class="ipa">/t/</span></td><td><span class="fr">table</span></td></tr><tr><td><button class="play abcl" type="button" data-say="U">Uu</button></td><td><span class="ipa">/y/</span></td><td><span class="ipa">/y/</span></td><td><span class="fr">tu</span></td></tr><tr><td><button class="play abcl" type="button" data-say="V">Vv</button></td><td><span class="ipa">/ve/</span></td><td><span class="ipa">/v/</span></td><td><span class="fr">vous</span></td></tr><tr><td><button class="play abcl" type="button" data-say="W">Ww</button></td><td><span class="ipa">/du.blə.ve/</span></td><td><span class="ipa">/w/</span></td><td><span class="fr">week-end</span></td></tr><tr><td><button class="play abcl" type="button" data-say="X">Xx</button></td><td><span class="ipa">/iks/</span></td><td><span class="ipa">/ks/</span></td><td><span class="fr">taxi</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Y">Yy</button></td><td><span class="ipa">/i.ɡʁɛk/</span></td><td><span class="ipa">/i/</span></td><td><span class="fr">stylo</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Z">Zz</button></td><td><span class="ipa">/zɛd/</span></td><td><span class="ipa">/z/</span></td><td><span class="fr">zéro</span></td></tr><tr><td colspan="4" class="small">* before e or i: <span class="fr">merci</span>, <span class="fr">âge</span>. ** between two vowels: <span class="fr">rose</span>.</td></tr><tr><td><b>é</b></td><td></td><td><span class="ipa">/e/</span></td><td><span class="fr">été</span></td></tr><tr><td><b>è, ê</b></td><td></td><td><span class="ipa">/ɛ/</span></td><td><span class="fr">mère</span>, <span class="fr">fête</span></td></tr><tr><td><b>ç</b></td><td></td><td><span class="ipa">/s/</span></td><td><span class="fr">français</span></td></tr><tr><td><b>à, â, ô, û, î</b></td><td></td><td><span class="ipa">same sound</span></td><td><span class="fr">à</span>, <span class="fr">âge</span>, <span class="fr">hôtel</span></td></tr></table></div><h4>Révision : les lettres ensemble</h4><p class="small">Some letters together make one sound. Press a word to hear it.</p><div class="abcwrap"><table class="abc"><tr><th>Letters</th><th>Sound</th><th>Examples</th></tr><tr><td><b>ou</b></td><td><span class="ipa">/u/</span></td><td><span class="fr">vous</span></td></tr><tr><td><b>oi</b></td><td><span class="ipa">/wa/</span></td><td><span class="fr">moi</span></td></tr><tr><td><b>au, eau</b></td><td><span class="ipa">/o/</span></td><td><span class="fr">au revoir</span>, <span class="fr">beau</span></td></tr><tr><td><b>ai, ei</b></td><td><span class="ipa">/ɛ/</span></td><td><span class="fr">mais</span>, <span class="fr">seize</span></td></tr><tr><td><b>eu</b></td><td><span class="ipa">/ø/</span></td><td><span class="fr">deux</span></td></tr><tr><td><b>eu, œu</b></td><td><span class="ipa">/œ/</span></td><td><span class="fr">sœur</span>, <span class="fr">heure</span></td></tr><tr><td><b>é, er, ez, et (at the end)</b></td><td><span class="ipa">/e/</span></td><td><span class="fr">été</span>, <span class="fr">parler</span>, <span class="fr">nez</span>, <span class="fr">et</span></td></tr><tr><td><b>an, en, am, em</b></td><td><span class="ipa">/ɑ̃/</span></td><td><span class="fr">enfant</span>, <span class="fr">chambre</span></td></tr><tr><td><b>in, ain, ein, im</b></td><td><span class="ipa">/ɛ̃/</span></td><td><span class="fr">vin</span>, <span class="fr">pain</span>, <span class="fr">plein</span></td></tr><tr><td><b>un</b></td><td><span class="ipa">/ɛ̃/</span></td><td><span class="fr">un</span>, <span class="fr">lundi</span></td></tr><tr><td><b>on, om</b></td><td><span class="ipa">/ɔ̃/</span></td><td><span class="fr">bon</span>, <span class="fr">nom</span></td></tr><tr><td><b>ien</b></td><td><span class="ipa">/jɛ̃/</span></td><td><span class="fr">bien</span>, <span class="fr">indien</span></td></tr><tr><td><b>ch</b></td><td><span class="ipa">/ʃ/</span></td><td><span class="fr">chat</span></td></tr><tr><td><b>gn</b></td><td><span class="ipa">/ɲ/</span></td><td><span class="fr">Espagne</span></td></tr><tr><td><b>ph</b></td><td><span class="ipa">/f/</span></td><td><span class="fr">pharmacie</span></td></tr><tr><td><b>qu</b></td><td><span class="ipa">/k/</span></td><td><span class="fr">qui</span></td></tr><tr><td><b>th</b></td><td><span class="ipa">/t/</span></td><td><span class="fr">thé</span></td></tr><tr><td><b>ill</b></td><td><span class="ipa">/j/</span></td><td><span class="fr">fille</span></td></tr><tr><td><b>gu</b></td><td><span class="ipa">/ɡ/</span></td><td><span class="fr">guitare</span></td></tr><tr><td><b>tion</b></td><td><span class="ipa">/sjɔ̃/</span></td><td><span class="fr">nation</span></td></tr></table></div>`},
      { t: "teach", html: `<div class="info">A quick warm-up on Lesson 4. Answer fast, and say every answer out loud.</div>
<div class="rule">Age with avoir: <span class="fr">J'ai trente ans.</span> A situation with être: <span class="fr">Elle est mariée.</span><br>
After a negative: <span class="fr">Je n'ai pas de voiture.</span> Pronominal verbs: <span class="fr">Je ne me lève pas tôt.</span><br>
Endings: <span class="fr">nous habitons</span>, <span class="fr">ils préfèrent</span>, <span class="fr">nous commençons</span>. Places: <span class="fr">à Toronto</span>, <span class="fr">au Canada</span>, <span class="fr">en Inde</span>, <span class="fr">aux Philippines</span>.</div>`},
      { t: "mc", q: "<span class='fr'>Mon fils ___ douze ans.</span>", o: ["est", "a"], a: 1, exp: "Age uses avoir: <span class='fr'>il a douze ans</span>." },
      { t: "type", q: "Mettez à la forme négative : <span class='fr'>Nous avons un chien.</span>", a: ["Nous n'avons pas de chien."], hint: "un → de", exp: "<span class='fr'>Nous n'avons pas de chien.</span>" },
      { t: "type", q: "Écrivez la forme : <b>acheter · vous</b>", a: ["achetez"], alt: ["vous achetez"], hint: "outside the boot", exp: "<span class='fr'>vous achetez</span>: no è with vous." },
      { t: "gaps", q: "Complétez :", text: "Elle habite ___ Mexique, mais ses parents habitent ___ États-Unis.", a: [["au"], ["aux"]], hint: "le Mexique / les États-Unis", exp: "Gap 1: masculine: <span class='fr'>au Mexique</span>. Gap 2: plural: <span class='fr'>aux États-Unis</span>." },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [
        { cue: "I'm 25 years old.", fr: "J'ai vingt-cinq ans." },
        { cue: "We don't have children.", fr: "Nous n'avons pas d'enfants." },
        { cue: "They prefer the evening.", fr: "Ils préfèrent le soir." },
        { cue: "I don't go to bed late.", fr: "Je ne me couche pas tard." },
        { cue: "My parents live in Senegal.", fr: "Mes parents habitent au Sénégal." } ] }
    ]
  },
  /* ===================== STAGE 1: SOUNDS ===================== */
  {
    id: "s1", part: 1, minutes: 12, title: "Les sons : entendre le masculin, le féminin et le pluriel",
    exam: "In the listening test, the end of a word often tells you who it is about: <span class='fr'>un musicien</span> (a man), <span class='fr'>une musicienne</span> (a woman). And in the plural, you often hear nothing at the end: only the small word before the noun changes.",
    blocks: [
      { t: "teach", topic: "sounds", html: `
<h4>Feminine endings you can hear</h4>
<div class="rule"><table><tr><th>Man</th><th>Woman</th><th>What changes in the sound</th></tr>
<tr><td><span class="fr">un pharmacien</span> <span class="ipa">/faʁ.ma.sjɛ̃/</span></td><td><span class="fr">une pharmacienne</span> <span class="ipa">/faʁ.ma.sjɛn/</span></td><td>the nasal <span class="ipa">/ɛ̃/</span> becomes <span class="ipa">/ɛn/</span></td></tr>
<tr><td><span class="fr">un boulanger</span> <span class="ipa">/bu.lɑ̃.ʒe/</span></td><td><span class="fr">une boulangère</span> <span class="ipa">/bu.lɑ̃.ʒɛʁ/</span></td><td><span class="ipa">/e/</span> becomes <span class="ipa">/ɛʁ/</span>: now you hear the r</td></tr>
<tr><td><span class="fr">un vendeur</span> <span class="ipa">/vɑ̃.dœʁ/</span></td><td><span class="fr">une vendeuse</span> <span class="ipa">/vɑ̃.døz/</span></td><td><span class="ipa">/œʁ/</span> becomes <span class="ipa">/øz/</span></td></tr>
<tr><td><span class="fr">un étudiant</span> <span class="ipa">/e.ty.djɑ̃/</span></td><td><span class="fr">une étudiante</span> <span class="ipa">/e.ty.djɑ̃t/</span></td><td>you now hear the t</td></tr>
<tr><td><span class="fr">un ami</span> <span class="ipa">/a.mi/</span></td><td><span class="fr">une amie</span> <span class="ipa">/a.mi/</span></td><td>no change: only un / une tells you</td></tr></table></div>
<h4>The plural: listen to the small word</h4>
<div class="rule">The plural s at the end is <b>silent</b>: <span class="fr">le livre</span> <span class="ipa">/lə livʁ/</span>, <span class="fr">les livres</span> <span class="ipa">/le livʁ/</span>. Only <span class="fr">le</span> → <span class="fr">les</span> changes.<br>
Before a vowel, the s of <span class="fr">les</span> and <span class="fr">des</span> links with a <span class="ipa">/z/</span>: <span class="fr">les amis</span> <span class="ipa">/le.za.mi/</span>, <span class="fr">des enfants</span> <span class="ipa">/de.zɑ̃.fɑ̃/</span>.</div>
<div class="tip">You already know this sound from Lesson 1: <span class="fr">vous êtes</span> <span class="ipa">/vu.zɛt/</span>. It is the same z.</div>`},
      { t: "mc", q: "Listen: <button class='play' data-say='une musicienne'>Écouter</button> Is it a man or a woman?", o: ["a man", "a woman"], a: 1, exp: "You hear <span class='ipa'>/ɛn/</span> at the end: <span class='fr'>une musicienne</span>." },
      { t: "mc", q: "Listen: <button class='play' data-say='un boulanger'>Écouter</button> Is it a man or a woman?", o: ["a man", "a woman"], a: 0, exp: "No r at the end, only <span class='ipa'>/e/</span>: <span class='fr'>un boulanger</span>." },
      { t: "mc", q: "Listen: <button class='play' data-say='une serveuse'>Écouter</button> Is it a man or a woman?", o: ["a man", "a woman"], a: 1, exp: "You hear <span class='ipa'>/øz/</span>: <span class='fr'>une serveuse</span>." },
      { t: "mc", q: "Listen: <button class='play' data-say='les livres'>Écouter</button> One book or several?", o: ["one", "several"], a: 1, exp: "You hear <span class='ipa'>/le/</span>: <span class='fr'>les livres</span>. The s of livres is silent." },
      { t: "mc", q: "Listen: <button class='play' data-say='le livre'>Écouter</button> One book or several?", o: ["one", "several"], a: 0, exp: "You hear <span class='ipa'>/lə/</span>: <span class='fr'>le livre</span>." },
      { t: "mc", q: "In <span class='fr'>les amis</span>, the s of les is…", o: ["silent", "pronounced /z/", "pronounced /s/"], a: 1, exp: "Before a vowel it links with <span class='ipa'>/z/</span>: <span class='ipa'>/le.za.mi/</span>." },
      { t: "oral", kid: "o1", mode: "repeat", title: "Répétez : le masculin et le féminin", items: [
        { fr: "un pharmacien, une pharmacienne", en: "a pharmacist (man, woman)" },
        { fr: "un boulanger, une boulangère", en: "a baker (man, woman)" },
        { fr: "un vendeur, une vendeuse", en: "a salesperson (man, woman)" },
        { fr: "un étudiant, une étudiante", en: "a student (man, woman)" },
        { fr: "le livre, les livres", en: "the book, the books" },
        { fr: "les amis, des enfants", en: "the friends, children" } ] }
    ]
  },
  /* ===================== STAGE 2: PEOPLE ===================== */
  {
    id: "s2", part: 1, minutes: 18, title: "Les gens : un vendeur, une vendeuse",
    exam: "Jobs come up in every Task 1 and in many TEF adverts. Most feminine forms follow five patterns: learn the patterns, not each word.",
    blocks: [
      { t: "teach", topic: "people", html: `
<h4>Nouns for people: five patterns</h4>
<div class="rule">For people, the noun changes with the person: a man takes a masculine noun (<span class="fr">un</span>), a woman a feminine noun (<span class="fr">une</span>).
<table><tr><th>Pattern</th><th>Man</th><th>Woman</th><th>English</th></tr>
<tr><td>1. add -e</td><td><span class="fr">un avocat</span></td><td><span class="fr">une avocate</span></td><td>lawyer</td></tr>
<tr><td>2. -ien → -ienne</td><td><span class="fr">un informaticien</span></td><td><span class="fr">une informaticienne</span></td><td>IT specialist</td></tr>
<tr><td>3. -er → -ère</td><td><span class="fr">un cuisinier</span></td><td><span class="fr">une cuisinière</span></td><td>cook</td></tr>
<tr><td>4. -eur → -euse</td><td><span class="fr">un serveur</span></td><td><span class="fr">une serveuse</span></td><td>waiter, waitress</td></tr>
<tr><td>5. -teur → -trice</td><td><span class="fr">un acteur</span></td><td><span class="fr">une actrice</span></td><td>actor, actress</td></tr></table>
<b>Same word</b> for both when it already ends in -e: <span class="fr">un secrétaire</span>, <span class="fr">une secrétaire</span>; <span class="fr">un journaliste</span>, <span class="fr">une journaliste</span>; <span class="fr">un comptable</span>, <span class="fr">une comptable</span>. Also <span class="fr">médecin</span>: <span class="fr">Elle est médecin.</span></div>
<p>More words with the same patterns: <span class="fr">un pharmacien / une pharmacienne</span> (pharmacist), <span class="fr">un musicien / une musicienne</span> (musician), <span class="fr">un boulanger / une boulangère</span> (baker), <span class="fr">un caissier / une caissière</span> (cashier), <span class="fr">un vendeur / une vendeuse</span> (salesperson), <span class="fr">un coiffeur / une coiffeuse</span> (hairdresser), <span class="fr">un directeur / une directrice</span> (director, manager), <span class="fr">un dentiste / une dentiste</span> (dentist).</p>
<div class="mistake">✗ <i>Ma mère est vendeur.</i> → ✓ <span class="fr">Ma mère est vendeuse.</span> And remember Lesson 1: no un / une after être + job: <span class="fr">Il est cuisinier.</span></div>`},
      { t: "video", key: "jobs" },
      { t: "mc", q: "Which pattern? <span class='fr'>un informaticien</span> → …", o: ["une informaticiene", "une informaticienne", "une informaticière"], a: 1, exp: "-ien → -ienne, with two n: <span class='fr'>une informaticienne</span>." },
      { t: "mc", q: "Which pattern? <span class='fr'>un directeur</span> → …", o: ["une directeuse", "une directrice", "une directeure"], a: 1, exp: "-teur → -trice: <span class='fr'>une directrice</span>." },
      { t: "mc", q: "Which is correct for a woman?", o: ["une journalist", "une journaliste", "une journalistesse"], a: 1, exp: "Already ends in -e: same word, <span class='fr'>une journaliste</span>." },
      { t: "type", q: "Écrivez le féminin : <b>un caissier</b>", a: ["une caissière"], alt: ["caissière"], hint: "-er → -ère", exp: "<span class='fr'>une caissière</span>, with è." },
      { t: "type", q: "Écrivez le féminin : <b>un coiffeur</b>", a: ["une coiffeuse"], alt: ["coiffeuse"], hint: "-eur → -euse", exp: "<span class='fr'>une coiffeuse</span>" },
      { t: "type", q: "Écrivez le féminin : <b>un musicien</b>", a: ["une musicienne"], alt: ["musicienne"], hint: "two n", exp: "<span class='fr'>une musicienne</span>" },
      { t: "type", q: "Écrivez le féminin : <b>un avocat</b>", a: ["une avocate"], alt: ["avocate"], hint: "add -e", exp: "<span class='fr'>une avocate</span>: now you hear the t." },
      { t: "type", q: "Écrivez le masculin : <b>une actrice</b>", a: ["un acteur"], alt: ["acteur"], hint: "-trice → -teur", exp: "<span class='fr'>un acteur</span>" },
      { t: "type", q: "Écrivez le masculin : <b>une boulangère</b>", a: ["un boulanger"], alt: ["boulanger"], hint: "-ère → -er", exp: "<span class='fr'>un boulanger</span>" },
      { t: "teach", topic: "people", html: `
<h4>Some people have two different words</h4>
<div class="rule"><span class="fr">un homme / une femme</span> (man / woman), <span class="fr">un garçon / une fille</span> (boy / girl), <span class="fr">un père / une mère</span>, <span class="fr">un frère / une sœur</span>, <span class="fr">un oncle / une tante</span> (uncle / aunt), <span class="fr">un mari / une femme</span> (husband / wife).</div>
<div class="tip"><span class="fr">une femme</span> means "a woman" and also "a wife": <span class="fr">ma femme</span> = my wife.</div>`},
      { t: "mc", q: "<span class='fr'>Mon oncle est boulanger et ma ___ est coiffeuse.</span>", o: ["oncle", "tante", "mère"], a: 1, exp: "The feminine of <span class='fr'>oncle</span> is a different word: <span class='fr'>tante</span>." },
      { t: "gaps", q: "Complétez (feminine form):", text: "Mon père est serveur et ma mère est ___ . Mon frère est pharmacien et ma sœur est ___ aussi.", a: [["serveuse"], ["pharmacienne"]], hint: "-euse / -ienne", exp: "Gap 1: -eur → <span class='fr'>serveuse</span>. Gap 2: -ien → <span class='fr'>pharmacienne</span>." },
      { t: "type", q: "Traduisez : <b>My aunt is a cashier.</b>", a: ["Ma tante est caissière."], hint: "no une after est", exp: "<span class='fr'>Ma tante est caissière.</span> No article after être + job." },
      { t: "type", q: "Traduisez : <b>She is an actress and he is a musician.</b>", a: ["Elle est actrice et il est musicien."], hint: "two patterns", exp: "<span class='fr'>Elle est actrice et il est musicien.</span>" },
      { t: "order", q: "Construisez : <b>My sister is a lawyer, but my brother is a cook.</b>", w: ["Ma", "sœur", "est", "avocate,", "mais", "mon", "frère", "est", "cuisinier."], exp: "<span class='fr'>avocate</span> for a woman, <span class='fr'>cuisinier</span> for a man." },
      { t: "oral", kid: "o2", mode: "cue", title: "Réponse rapide : le féminin", intro: "Say the feminine form out loud, with une.", items: [
        { cue: "un vendeur", fr: "une vendeuse" },
        { cue: "un pharmacien", fr: "une pharmacienne" },
        { cue: "un cuisinier", fr: "une cuisinière" },
        { cue: "un acteur", fr: "une actrice" },
        { cue: "un avocat", fr: "une avocate" },
        { cue: "un journaliste", fr: "une journaliste" },
        { cue: "My mother is a hairdresser.", fr: "Ma mère est coiffeuse." },
        { cue: "My aunt is a manager.", fr: "Ma tante est directrice." } ] }
    ]
  },
  /* ===================== STAGE 3: THINGS ===================== */
  {
    id: "s3", part: 1, minutes: 15, title: "Les choses : un bureau, une table",
    exam: "Every French noun is masculine or feminine, also things. You will hear the gender in un / une, le / la and in the adjective: <span class='fr'>une grande maison</span>. The best habit: learn each new noun with un or une.",
    blocks: [
      { t: "teach", topic: "things", html: `
<h4>Things are masculine or feminine too</h4>
<div class="rule">There is no logic for most things: <span class="fr">un livre</span> (masculine), <span class="fr">une table</span> (feminine). So always learn a noun <b>with un or une</b>.<br><br>
Words for today, at home and at work:
<table><tr><th>Masculine (un)</th><th>Feminine (une)</th></tr>
<tr><td><span class="fr">un bureau</span> (a desk, an office)</td><td><span class="fr">une table</span> (a table)</td></tr>
<tr><td><span class="fr">un ordinateur</span> (a computer)</td><td><span class="fr">une chaise</span> (a chair)</td></tr>
<tr><td><span class="fr">un téléphone</span> (a phone)</td><td><span class="fr">une clé</span> (a key)</td></tr>
<tr><td><span class="fr">un stylo</span> (a pen)</td><td><span class="fr">une voiture</span> (a car)</td></tr>
<tr><td><span class="fr">un sac</span> (a bag)</td><td><span class="fr">une chambre</span> (a bedroom)</td></tr>
<tr><td><span class="fr">un appartement</span> (an apartment)</td><td><span class="fr">une maison</span> (a house)</td></tr></table></div>
<h4>Endings that help</h4>
<div class="rule">Usually <b>feminine</b>: <b>-tion</b> (<span class="fr">une question</span>), <b>-té</b> (<span class="fr">une université</span>), <b>-ure</b> (<span class="fr">une voiture</span>), <b>-ette</b> (<span class="fr">une baguette</span>, a French loaf).<br>
Usually <b>masculine</b>: <b>-ment</b> (<span class="fr">un appartement</span>), <b>-eau</b> (<span class="fr">un bureau</span>), <b>-age</b> (<span class="fr">un fromage</span>, a cheese), <b>-isme</b> (<span class="fr">le tourisme</span>).</div>
<div class="tip">"Usually" is important: <span class="fr">une page</span> and <span class="fr">l'eau</span> (water) are feminine. The endings help you guess when you are not sure, for example in the exam.</div>`},
      { t: "video", key: "gender" },
      { t: "mc", q: "<span class='fr'>___ ordinateur</span>", o: ["un", "une"], a: 0, exp: "<span class='fr'>un ordinateur</span>: learn it with un." },
      { t: "mc", q: "<span class='fr'>___ chaise</span>", o: ["un", "une"], a: 1, exp: "<span class='fr'>une chaise</span>" },
      { t: "mc", q: "<span class='fr'>___ clé</span>", o: ["un", "une"], a: 1, exp: "<span class='fr'>une clé</span>" },
      { t: "mc", q: "<span class='fr'>___ sac</span>", o: ["un", "une"], a: 0, exp: "<span class='fr'>un sac</span>" },
      { t: "mc", q: "A new word: <span class='fr'>nation</span>. Masculine or feminine?", o: ["un", "une"], a: 1, exp: "-tion is usually feminine: <span class='fr'>une nation</span>." },
      { t: "mc", q: "A new word: <span class='fr'>gouvernement</span>. Masculine or feminine?", o: ["un", "une"], a: 0, exp: "-ment is usually masculine: <span class='fr'>un gouvernement</span>." },
      { t: "mc", q: "A new word: <span class='fr'>société</span> (company, society). Masculine or feminine?", o: ["un", "une"], a: 1, exp: "-té is usually feminine: <span class='fr'>une société</span>." },
      { t: "gaps", q: "Complétez avec un ou une :", text: "Dans mon bureau, il y a ___ table, ___ chaise et ___ ordinateur.", a: [["une"], ["une"], ["un"]], hint: "table and chaise are feminine", exp: "Gaps 1 and 2: <span class='fr'>une table</span>, <span class='fr'>une chaise</span>. Gap 3: <span class='fr'>un ordinateur</span>." },
      { t: "type", q: "Traduisez : <b>I have a car and a bike.</b> (a bike = <span class='fr'>un vélo</span>)", a: ["J'ai une voiture et un vélo."], hint: "voiture is feminine", exp: "<span class='fr'>J'ai une voiture et un vélo.</span>" },
      { t: "type", q: "Traduisez : <b>She is looking for a key.</b>", a: ["Elle cherche une clé."], hint: "chercher, no word for 'for'", exp: "<span class='fr'>Elle cherche une clé.</span> chercher already means \"to look for\"." },
      { t: "order", q: "Construisez : <b>In the apartment, there is a big bedroom.</b>", w: ["Dans", "l'appartement,", "il", "y", "a", "une", "grande", "chambre."], exp: "<span class='fr'>une grande chambre</span>: chambre is feminine, so grande too." },
      { t: "oral", kid: "o3", mode: "cue", title: "Un ou une ? Dites-le à voix haute", items: [
        { cue: "a computer", fr: "un ordinateur" },
        { cue: "a chair", fr: "une chaise" },
        { cue: "a key", fr: "une clé" },
        { cue: "a desk", fr: "un bureau" },
        { cue: "a question", fr: "une question" },
        { cue: "I have a phone and a pen.", fr: "J'ai un téléphone et un stylo." },
        { cue: "We are looking for an apartment.", fr: "Nous cherchons un appartement." } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : les gens autour de vous", isBreak: true },
  /* ===================== STAGE 4: PLURAL ===================== */
  {
    id: "s4", part: 2, minutes: 16, title: "Le pluriel : des livres, des bureaux, des journaux",
    exam: "In writing, a missing plural s or x is a mistake every examiner sees. In speaking you don't hear it, so the small word before the noun (les, des, mes) does the job: say it clearly.",
    blocks: [
      { t: "teach", topic: "plural", html: `
<h4>Plural: the main rule and four special cases</h4>
<div class="rule"><b>Main rule: add -s</b> (silent): <span class="fr">un livre → des livres</span>, <span class="fr">une chaise → des chaises</span>, <span class="fr">un vendeur → des vendeurs</span>.<br><br>
<b>1. -eau → -eaux:</b> <span class="fr">un bureau → des bureaux</span>, <span class="fr">un gâteau → des gâteaux</span> (cakes)<br>
<b>2. -al → -aux:</b> <span class="fr">un journal → des journaux</span> (newspapers), <span class="fr">un hôpital → des hôpitaux</span>, <span class="fr">un animal → des animaux</span><br>
<b>3. -s, -x, -z: no change:</b> <span class="fr">un pays → des pays</span> (countries), <span class="fr">un prix → des prix</span> (prices), <span class="fr">un nez → des nez</span> (noses)<br>
<b>4. Two special words:</b> <span class="fr">un œil → des yeux</span> (eye, eyes); <span class="fr">monsieur → messieurs</span>, <span class="fr">madame → mesdames</span></div>
<div class="tip"><span class="fr">des</span> is the plural of <span class="fr">un</span> and <span class="fr">une</span>: <span class="fr">un livre, des livres</span>. You saw it in Lesson 2: <span class="fr">des enfants</span>. Lesson 6 is all about these small words.</div>
<div class="mistake">✗ <i>des journals</i>, <i>des bureaus</i> → ✓ <span class="fr">des journaux</span>, <span class="fr">des bureaux</span></div>`},
      { t: "video", key: "plural" },
      { t: "mc", q: "Choose the plural: <span class='fr'>un hôpital</span>", o: ["des hôpitals", "des hôpitaux", "des hôpitales"], a: 1, exp: "-al → -aux: <span class='fr'>des hôpitaux</span>." },
      { t: "mc", q: "Choose the plural: <span class='fr'>un pays</span>", o: ["des payss", "des pays", "des paysx"], a: 1, exp: "Already ends in s: no change, <span class='fr'>des pays</span>." },
      { t: "mc", q: "Choose the plural: <span class='fr'>un gâteau</span>", o: ["des gâteaus", "des gâteaux"], a: 1, exp: "-eau → -eaux: <span class='fr'>des gâteaux</span>." },
      { t: "type", q: "Écrivez le pluriel : <b>un stylo</b>", a: ["des stylos"], alt: ["stylos"], hint: "main rule", exp: "<span class='fr'>des stylos</span>" },
      { t: "type", q: "Écrivez le pluriel : <b>un bureau</b>", a: ["des bureaux"], alt: ["bureaux"], hint: "-eau", exp: "<span class='fr'>des bureaux</span>" },
      { t: "type", q: "Écrivez le pluriel : <b>un journal</b>", a: ["des journaux"], alt: ["journaux"], hint: "-al", exp: "<span class='fr'>des journaux</span>" },
      { t: "type", q: "Écrivez le pluriel : <b>un prix</b>", a: ["des prix"], alt: ["prix"], hint: "ends in x", exp: "<span class='fr'>des prix</span>: no change." },
      { t: "type", q: "Écrivez le pluriel : <b>un œil</b>", a: ["des yeux"], alt: ["yeux"], hint: "a special word", exp: "<span class='fr'>des yeux</span> <span class='ipa'>/de.zjø/</span>, with the z link." },
      { t: "type", q: "Écrivez le pluriel : <b>une serveuse</b>", a: ["des serveuses"], alt: ["serveuses"], hint: "main rule", exp: "<span class='fr'>des serveuses</span>" },
      { t: "gaps", q: "Complétez au pluriel :", text: "Mes frères sont ___ (cuisinier) et mes sœurs sont ___ (directrice).", a: [["cuisiniers"], ["directrices"]], hint: "+ s", exp: "Plural people: <span class='fr'>cuisiniers</span>, <span class='fr'>directrices</span>." },
      { t: "gaps", q: "Complétez au pluriel :", text: "Il y a deux ___ (hôpital) et trois ___ (bureau) dans ma ville.", a: [["hôpitaux"], ["bureaux"]], hint: "-al / -eau", exp: "Gap 1: <span class='fr'>hôpitaux</span>. Gap 2: <span class='fr'>bureaux</span>." },
      { t: "type", q: "Traduisez : <b>My parents are doctors.</b>", a: ["Mes parents sont médecins."], hint: "plural job, no article", exp: "<span class='fr'>Mes parents sont médecins.</span>" },
      { t: "type", q: "Traduisez : <b>Good evening, ladies and gentlemen.</b>", a: ["Bonsoir mesdames et messieurs."], alt: ["Bonsoir, mesdames et messieurs."], hint: "madame / monsieur in the plural", exp: "<span class='fr'>Bonsoir mesdames et messieurs.</span>" },
      { t: "order", q: "Construisez : <b>My children have blue eyes.</b> (blue = <span class='fr'>bleus</span>)", w: ["Mes", "enfants", "ont", "les", "yeux", "bleus."], exp: "French says \"the eyes blue\": <span class='fr'>Mes enfants ont les yeux bleus.</span>" },
      { t: "oral", kid: "o4", mode: "cue", title: "Réponse rapide : le pluriel", intro: "Say the plural out loud, with des.", items: [
        { cue: "un livre", fr: "des livres" },
        { cue: "un bureau", fr: "des bureaux" },
        { cue: "un journal", fr: "des journaux" },
        { cue: "un pays", fr: "des pays" },
        { cue: "un œil", fr: "des yeux" },
        { cue: "un animal", fr: "des animaux" },
        { cue: "My brothers are cooks.", fr: "Mes frères sont cuisiniers." },
        { cue: "Good evening, ladies and gentlemen.", fr: "Bonsoir mesdames et messieurs." } ] }
    ]
  },
  /* ===================== STAGE 5: LISTENING ===================== */
  {
    id: "s5", part: 2, minutes: 12, title: { tcf: "TCF, compréhension orale : Au salon de l'emploi", tef: "TEF, compréhension orale : Au salon de l'emploi" },
    exam: { tcf: "In the TCF listening test each recording plays <b>only once</b>, and the question comes <b>after</b> it. Train for that: press Écouter <b>before</b> you read the questions, listen once, then answer. Listen again only to check, then open the transcript. Listen for the jobs: a man or a woman, one person or several?", tef: "In the TEF listening test, conversations about work are very common. Read the questions first, then listen for the jobs: is it a man or a woman, one person or several?" },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> The listening test (39 questions, 35 minutes) starts with short everyday dialogues and messages on familiar topics. Each recording plays <b>once</b>, then you see the question and choose one answer. This dialogue trains exactly that.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> The listening test (40 questions, 40 minutes) starts with short everyday conversations, then public announcements and phone messages. Each recording plays <b>once</b>, and you read the questions <b>before</b> it starts. This dialogue trains exactly that.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the title and guess the topic (a phone call, a school, a job).</li><li><b>During:</b> listen for names, numbers, places, and <i>ne … pas</i> (it changes the answer).</li><li><b>After:</b> the question appears only now. Answer at once: your first idea is usually right.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the questions and find the key word in each one (<i>où, quel âge, qui</i>, a job, a place).</li><li><b>During:</b> listen only for those answers. Names, numbers and <i>ne … pas</i> matter most.</li><li><b>After:</b> answer at once, then go to the next question. Don't stay on one question.</li></ol></div>" } },
      { t: "listen", id: "d1", title: "Kofi at a job fair in Montréal",
        intro: "Kofi talks to a recruiter at a job fair. New words: <span class='fr'>un salon de l'emploi</span> = a job fair, <span class='fr'>un hôtel</span> = a hotel, <span class='fr'>un réceptionniste</span> = a receptionist, <span class='fr'>du travail</span> = work.",
        lines: [
          { who: "La recruteuse", v: "f", fr: "Bonjour monsieur ! Vous cherchez du travail ?" },
          { who: "Kofi", v: "m", fr: "Bonjour madame. Oui, je m'appelle Kofi, je viens du Ghana. Je suis cuisinier." },
          { who: "La recruteuse", v: "f", fr: "Très bien ! Nous avons trois hôtels à Montréal et nous cherchons des cuisiniers." },
          { who: "Kofi", v: "m", fr: "Très bien ! Et ma femme est réceptionniste. Vous cherchez aussi des réceptionnistes ?" },
          { who: "La recruteuse", v: "f", fr: "Non, pas de réceptionnistes. Mais nous cherchons des serveurs et des serveuses." },
          { who: "Kofi", v: "m", fr: "Ma sœur est serveuse ! Elle habite à Laval." },
          { who: "La recruteuse", v: "f", fr: "Bien. Vous parlez anglais ?" },
          { who: "Kofi", v: "m", fr: "Oui, je parle anglais et un peu français. Le travail commence tôt ?" },
          { who: "La recruteuse", v: "f", fr: "Oui, les cuisiniers commencent très tôt." },
          { who: "Kofi", v: "m", fr: "Pas de problème, je me lève tôt !" }
        ] },
      { t: "mc", topic: "listening", q: "Qu'est-ce que Kofi fait dans la vie ?", o: ["Il est serveur.", "Il est cuisinier.", "Il est réceptionniste."], a: 1, exp: "<span class='fr'>Je suis cuisinier.</span>" },
      { t: "mc", topic: "listening", q: "L'entreprise a…", o: ["un hôtel", "deux hôtels", "trois hôtels"], a: 2, exp: "<span class='fr'>Nous avons trois hôtels à Montréal.</span>" },
      { t: "mc", topic: "listening", q: "La femme de Kofi est…", o: ["réceptionniste", "serveuse", "cuisinière"], a: 0, exp: "<span class='fr'>Ma femme est réceptionniste.</span> Same word for a man and a woman." },
      { t: "mc", topic: "listening", q: "Ils cherchent des réceptionnistes ?", o: ["Oui", "Non"], a: 1, exp: "<span class='fr'>Non, pas de réceptionnistes.</span>" },
      { t: "mc", topic: "listening", q: "Ils cherchent…", o: ["des serveurs et des serveuses", "seulement des serveuses", "des vendeurs"], a: 0, exp: "<span class='fr'>Nous cherchons des serveurs et des serveuses.</span> seulement = only." },
      { t: "mc", topic: "listening", q: "Qui est serveuse ?", o: ["sa femme", "sa sœur", "sa mère"], a: 1, exp: "<span class='fr'>Ma sœur est serveuse !</span>" },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Nous cherchons des cuisiniers.'>Écouter</button>", a: ["Nous cherchons des cuisiniers."], hint: "plural: des + s", exp: "<span class='fr'>Nous cherchons des cuisiniers.</span> You don't hear the s: des tells you." },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Ma sœur est serveuse.'>Écouter</button>", a: ["Ma sœur est serveuse."], alt: ["Ma soeur est serveuse."], hint: "-euse", exp: "<span class='fr'>Ma sœur est serveuse.</span>" },
      { t: "oral", kid: "o5", mode: "shadow", title: "Écho et shadowing sur le dialogue", line: "d1" }
    ]
  },
  /* ===================== STAGE 6: TCF TASK 1 ===================== */
  {
    id: "s6", exam_only: "tcf", part: 2, minutes: 22, tcf: true, title: "TCF, tâches 1 et 2 : votre travail, poser des questions",
    exam: "When the examiner asks about your job, add your family: one or two sentences about what they do shows you master masculine, feminine and plural.",
    blocks: [
      { t: "teach", html: `
<h4>Parler du travail dans la famille</h4>
<div class="rule">1. Your job: <span class="fr">Je suis informaticienne.</span> or <span class="fr">Je ne travaille pas, je suis étudiant.</span><br>
2. Where: <span class="fr">Je travaille dans un hôpital / dans un bureau / dans un hôtel.</span><br>
3. Your family: <span class="fr">Mon mari est comptable. Mes parents sont boulangers.</span> Plural jobs take s.</div>
<div class="model"><span class="fr">Je m'appelle Rahul et je suis pharmacien. Je travaille dans un hôpital à Brampton. Ma femme est pharmacienne aussi ! Mes parents habitent en Inde : mon père est professeur et ma mère est directrice dans une école. Mes deux frères sont informaticiens.</span></div>
<div class="tcf">If you don't work, say what you do: <span class="fr">Je suis étudiante.</span> <span class="fr">Je cherche du travail.</span> (I'm looking for work.)</div>`},
      { t: "teach", kid: "st1", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1.</b> Answer every question in <b>two sentences</b>: the answer, then one detail. Never one word. If you need a second, say <span class=\"fr\">Alors…</span> (so…) and go on. If you don't understand: <span class=\"fr\">Pardon ? Vous pouvez répéter, s'il vous plaît ?</span></div><div class=\"rule\"><b>Modèle à réutiliser</b> (change the words in … for your own):<ul style=\"margin:4px 0\"><li><span class=\"fr\">Je suis … (métier).</span></li><li><span class=\"fr\">Je travaille dans un / une …</span></li><li><span class=\"fr\">Mon père est …, ma mère est …</span></li><li><span class=\"fr\">Mes frères sont …</span></li></ul></div>" },
      { t: "mc", topic: "people", q: "<span class='fr'>Et votre mère, qu'est-ce qu'elle fait ?</span> Best answer:", o: ["Ma mère est une vendeuse.", "Ma mère est vendeuse dans un magasin.", "Ma mère est vendeur."], a: 1, exp: "Feminine, no article, plus a detail. un magasin = a shop." },
      { t: "type", topic: "plural", q: "Répondez : <span class='fr'>Vos frères travaillent ?</span> (yes, they are both cooks)", a: ["Oui, ils sont cuisiniers."], alt: ["Oui, mes frères sont cuisiniers.", "Oui, ils sont cuisiniers tous les deux."], hint: "ils sont + plural job", exp: "<span class='fr'>Oui, ils sont cuisiniers.</span>" },
      { t: "order", topic: "people", q: "Construisez : <b>My wife is a lawyer and she works in an office.</b>", w: ["Ma", "femme", "est", "avocate", "et", "elle", "travaille", "dans", "un", "bureau."], exp: "<span class='fr'>Ma femme est avocate et elle travaille dans un bureau.</span>" },
      { t: "oral", kid: "o6", mode: "talk", title: "Votre travail et votre famille, 3 fois", prompt: "Qu'est-ce que vous faites dans la vie ? Et votre famille ?", rounds: [60, 45, 35], check: "Your job with the right ending? Where you work? Two people in your family with their jobs? A plural somewhere (mes parents sont…)? Fix one thing and go again.", model: "Je suis pharmacien. Je travaille dans un hôpital. Ma femme est pharmacienne aussi. Mon père est professeur et ma mère est directrice. Mes frères sont informaticiens." },
      { t: "teach", kid: "t2", html: "<h4>TCF, tâche 2 : poser des questions</h4><div class=\"info\"><b>The real Task 2.</b> It lasts 5 min 30: 2 minutes to prepare, then about 3 min 30 of conversation. The examiner plays a role in an everyday situation, and <b>you</b> ask the questions to get information. Here is an easy A1 version, with only the French you know.</div><div class=\"advert\"><p><b>Sujet</b></p><p><span class=\"fr\">Vous êtes au salon de l'emploi.</span> <span class=\"fr\">Vous parlez avec la directrice d'un hôtel.</span> <span class=\"fr\">Posez des questions sur le travail.</span></p></div><p class=\"small\">le salon de l'emploi = the job fair (today's listening), la directrice = the manager (woman).</p><div class=\"rule\"><table><tr><th>You want to know…</th><th>You ask</th></tr><tr><td>if they are looking for waiters</td><td><span class=\"fr\">Vous cherchez des serveurs ?</span></td></tr><tr><td>if they are also looking for cooks</td><td><span class=\"fr\">Vous cherchez aussi des cuisiniers ?</span></td></tr><tr><td>if the work is in the evening</td><td><span class=\"fr\">Le travail est le soir ?</span></td></tr><tr><td>if the work is also at the weekend</td><td><span class=\"fr\">Le travail est aussi le week-end ?</span></td></tr><tr><td>if the hotel is big</td><td><span class=\"fr\">L'hôtel est grand ?</span></td></tr><tr><td>what the colleagues are like</td><td><span class=\"fr\">Les collègues sont comment ?</span></td></tr></table></div><div class=\"tcf\">In Task 2 the examiner answers briefly. Listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Oui.</span>, then ask the next question. Students lose points when they stop after two questions.</div>" },
      { t: "teach", kid: "st2", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 2.</b><ol style=\"margin:4px 0\"><li>In the 2 minutes of preparation, write <b>one key word per question</b> (tôt, le soir, combien…), not full sentences.</li><li>Start with <span class=\"fr\">Bonjour madame / monsieur !</span>, then ask one question at a time with <span class=\"fr\">vous</span>.</li><li>Listen to the answer, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then go to your next key word.</li></ol></div>" },
      { t: "mc", kid: "t2b", topic: "questions", q: "In TCF Task 2, you mainly…", o: ["ask the examiner questions to get information", "answer questions about yourself", "read a text out loud"], a: 0, exp: "Task 2 = <b>you</b> ask. The examiner plays a role and answers. Task 1 is the part where you answer about yourself." },
      { t: "type", kid: "t2c", topic: "questions", q: "Demandez à la directrice : <b>Are you looking for waiters?</b>", a: ["Vous cherchez des serveurs ?"], alt: ["Est-ce que vous cherchez des serveurs ?"], hint: "vous cherchez + des + plural", exp: "<span class='fr'>Vous cherchez des serveurs ?</span> des + plural -s." },
      { t: "type", kid: "t2d", topic: "questions", q: "Demandez : <b>Is the hotel big?</b>", a: ["L'hôtel est grand ?"], alt: ["Est-ce que l'hôtel est grand ?"], hint: "l'hôtel est + adjective", exp: "<span class='fr'>L'hôtel est grand ?</span> hôtel is masculine, so grand." },
      { t: "oral", kid: "t2o", mode: "talk", title: "Tâche 2 : vos questions, 3 fois", prompt: "Préparez vos questions (2 minutes), puis posez six questions à la directrice de l'hôtel.", rounds: [90, 70, 50], check: "Did you use <i>vous</i> in every question? Did your voice go up at the end? Did you ask at least five questions without stopping?", model: "Bonjour madame ! Vous cherchez des serveurs ? Vous cherchez aussi des cuisiniers ? Le travail est le soir ? Le travail est aussi le week-end ? L'hôtel est grand ? Les collègues sont comment ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 6 (TEF): SECTION A ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 14, tcf: true, title: "TEF, section A : appeler pour une offre d'emploi",
    exam: "In Section A you phone about an advert and ask about ten questions in 5 minutes. A job advert is one of the most common topics.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Hôtel à Québec cherche serveurs, serveuses et cuisiniers.</span> <span class="fr">Appelez madame Santos.</span></p></div>
<div class="info">In the real TEF, you see an advert like this and phone the person. The examiner plays madame Santos. You must ask for the information you need, politely, with vous.</div>
<h4>Vos questions</h4>
<div class="rule"><span class="fr">Bonjour madame, je vous appelle pour l'annonce.</span> <span class="fr">Je suis serveuse.</span><br>
<span class="fr">Vous cherchez des serveurs ou des serveuses ?</span> <span class="fr">L'hôtel est où ?</span> <span class="fr">Le travail commence tôt ?</span> <span class="fr">Est-ce qu'on travaille le week-end ?</span> <span class="fr">Vous parlez anglais à l'hôtel ?</span> <span class="fr">Il y a des cuisiniers ?</span></div>
<div class="tcf">Say who you are first: it tells the examiner why you call. Then build your next question on the answer.</div>`},
      { t: "teach", kid: "sta", html: "<div class=\"tcf\"><b>Stratégie TEF, section A.</b><ol style=\"margin:4px 0\"><li>Read the ad and plan <b>one question per piece of information</b> in it.</li><li>Ask one short question, listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then ask the next one.</li><li>Aim for about 10 questions in the 5 minutes. Never stop after two.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li>To start: <span class=\"fr\">Bonjour madame / monsieur, je vous appelle pour l'annonce.</span></li><li>To ask: <span class=\"fr\">Vous … ?</span> / <span class=\"fr\">Est-ce que … ?</span></li><li>To finish: <span class=\"fr\">Merci beaucoup, au revoir !</span></li></ul></div>" },
      { t: "mc", topic: "people", q: "You are a woman and a cook. You say:", o: ["Je suis cuisinier.", "Je suis cuisinière.", "Je suis une cuisinier."], a: 1, exp: "-er → -ère: <span class='fr'>Je suis cuisinière.</span>" },
      { t: "type", topic: "plural", q: "Demandez (avec vous) : <b>Are you looking for waiters or waitresses?</b>", a: ["Vous cherchez des serveurs ou des serveuses ?"], alt: ["Est-ce que vous cherchez des serveurs ou des serveuses ?"], hint: "des … ou des …", exp: "<span class='fr'>Vous cherchez des serveurs ou des serveuses ?</span>" },
      { t: "type", topic: "questions", q: "Demandez : <b>Where is the hotel?</b>", a: ["L'hôtel est où ?"], alt: ["Où est l'hôtel ?"], hint: "l'hôtel est …", exp: "<span class='fr'>L'hôtel est où ?</span>" },
      { t: "order", topic: "questions", q: "Construisez : <b>Hello madam, I'm calling about the advert. I'm a waiter.</b>", w: ["Bonjour", "madame,", "je", "vous", "appelle", "pour", "l'annonce.", "Je", "suis", "serveur."], exp: "Polite start, then who you are." },
      { t: "oral", kid: "o6e", mode: "talk", title: "Votre appel, 3 fois", prompt: "Vous appelez madame Santos : dites bonjour, dites qui vous êtes, puis posez cinq questions.", rounds: [60, 45, 35], check: "Did you say your job with the right ending? vous in every question? Plurals with des? Voice going up?", model: "Bonjour madame, je vous appelle pour l'annonce. Je suis serveuse. Vous cherchez des serveurs ou des serveuses ? L'hôtel est où ? Le travail commence tôt ? Est-ce qu'on travaille le week-end ? Vous parlez anglais à l'hôtel ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 7: READING ===================== */
  {
    id: "s7", part: 2, minutes: 9, title: { tcf: "TCF, compréhension écrite : La classe de français de Lucía", tef: "TEF, compréhension écrite : La classe de français de Lucía" },
    exam: { tcf: "TCF reading questions often ask \"who\": read for the jobs and the people, man or woman, one or several.", tef: "TEF reading questions often ask \"who\": read for the jobs and the people, man or woman, one or several." },
    blocks: [
      { t: "teach", html: `
<p>Lucía writes about her French class on a forum for newcomers.</p><div class="tip">New words: <span class="fr">une classe</span> = a class, <span class="fr">un forum</span> = a forum, <span class="fr">le prof</span> = the teacher (short for professeur), <span class="fr">parce que</span> = because.</div>
<div class="reading">
<p><span class="fr">Bonjour à tous ! Je m'appelle Lucía, je suis péruvienne et j'habite à Moncton.</span> <span class="fr">Dans ma classe de français, nous sommes douze étudiants de huit pays.</span></p>
<p><span class="fr">Il y a deux pharmaciens indiens, Rahul et sa femme Anjali.</span> <span class="fr">Grace est nigériane, elle est coiffeuse.</span> <span class="fr">Il y a aussi trois informaticiens, des Philippines et du Viêt Nam.</span></p>
<p><span class="fr">Moi, je suis serveuse dans un hôtel, mais au Pérou, je suis journaliste !</span> <span class="fr">Notre prof, Marc, est très drôle. Il est aussi musicien.</span></p>
<p><span class="fr">Le cours est le soir, parce que nous travaillons tous le matin.</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "Combien d'étudiants il y a dans la classe ?", o: ["huit", "douze", "trois"], a: 1, exp: "<span class='fr'>Nous sommes douze étudiants de huit pays.</span> combien = how many." },
      { t: "mc", topic: "reading", q: "Anjali est…", o: ["coiffeuse", "pharmacienne", "informaticienne"], a: 1, exp: "<span class='fr'>Il y a deux pharmaciens indiens, Rahul et sa femme Anjali.</span> A man and a woman: masculine plural." },
      { t: "mc", topic: "reading", q: "Qui est coiffeuse ?", o: ["Grace", "Lucía", "Anjali"], a: 0, exp: "<span class='fr'>Grace est nigériane, elle est coiffeuse.</span>" },
      { t: "mc", topic: "reading", q: "Au Canada, Lucía est…", o: ["journaliste", "serveuse", "étudiante seulement"], a: 1, exp: "<span class='fr'>Je suis serveuse dans un hôtel, mais au Pérou, je suis journaliste !</span>" },
      { t: "mc", topic: "reading", q: "Vrai ou faux : le professeur est une femme.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>Notre prof, Marc… Il est aussi musicien.</span>" },
      { t: "type", topic: "reading", q: "Imaginez que vous êtes Lucía (relisez son message). Répondez à sa place : <span class='fr'>Qu'est-ce que vous faites au Canada ?</span>", a: ["Je suis serveuse dans un hôtel."], alt: ["Je suis serveuse.", "Au Canada, je suis serveuse dans un hôtel."], hint: "feminine job + where", exp: "<span class='fr'>Je suis serveuse dans un hôtel.</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s7d", part: 2, minutes: 7, title: { tcf: "TCF, compréhension écrite : des offres d'emploi", tef: "TEF, compréhension écrite : des offres d'emploi" },
    exam: { tcf: "The TCF reading test (39 questions, 60 minutes) starts with very simple messages and short letters, then ads, menus and timetables. For each question, one answer is correct.", tef: "The TEF reading test (40 questions, 60 minutes) starts with everyday documents (flyers, notices, small ads), then a text with gaps. Read the questions first, then find the answer in the document." },
    blocks: [
      { t: "teach", html: "<p>Lisez les trois offres d'emploi.</p><div class=\"info\"><b>Format d'examen.</b> Short ads like these come early in both reading tests (TCF and TEF). Read the question, then find the ad that answers it.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">une offre d'emploi</span> = a job offer, <span class=\"fr\">une pharmacie</span> = a pharmacy, <span class=\"fr\">un salon de coiffure</span> = a hair salon.</div><div class=\"reading\"><p><b>Offres d'emploi</b></p><p><b>1.</b> <span class=\"fr\">Hôtel Bellevue, Moncton : cherche deux serveurs ou serveuses, le soir.</span></p><p><b>2.</b> <span class=\"fr\">Pharmacie du Parc : cherche un pharmacien ou une pharmacienne. Vous parlez anglais et français ?</span></p><p><b>3.</b> <span class=\"fr\">Salon de coiffure Belle : cherche une coiffeuse, le week-end.</span></p></div>" },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Read the <b>question</b> first.</li><li>Find its key word in the text: a name, a number, a place, a job.</li><li>Read only that sentence again, then choose. You don't need to understand every word.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Look at the <b>type</b> of document (ad, notice, poster, message): it tells you what it is for.</li><li>Read the question, find its key word in the document, read that sentence again.</li><li>For a gap: look at the word just <b>before</b> it (<i>je, nous, un, la</i>). It tells you the form.</li></ol></div>" } },
      { t: "mc", kid: "d1", topic: "reading", q: "Vous êtes coiffeuse. Vous appelez…", o: ["le salon de coiffure Belle", "l'hôtel Bellevue", "la pharmacie du Parc"], a: 0, exp: "Ad 3: <span class='fr'>cherche une coiffeuse</span>." },
      { t: "mc", kid: "d2", topic: "reading", q: "L'hôtel cherche…", o: ["deux serveurs ou serveuses", "un pharmacien", "une coiffeuse"], a: 0, exp: "Ad 1: <span class='fr'>cherche deux serveurs ou serveuses</span>." },
      { t: "mc", kid: "d3", topic: "reading", q: "Pour la pharmacie, vous parlez…", o: ["anglais et français", "espagnol", "arabe et anglais"], a: 0, exp: "Ad 2: <span class='fr'>Vous parlez anglais et français ?</span>" },
      { t: "mc", kid: "d4", topic: "reading", q: "Le salon de coiffure cherche une coiffeuse…", o: ["le week-end", "le soir", "la nuit"], a: 0, exp: "Ad 3: <span class='fr'>le week-end</span>." }
    ]
  },
  /* ===================== STAGE 8: FINAL CHALLENGE ===================== */
  {
    id: "s8", part: 2, minutes: 10, title: "Défi final",
    blocks: [
      { t: "teach", html: `<p>Everything from today, mixed with earlier lessons. Try without hints.</p>` },
      { t: "mc", topic: "people", q: "Trouvez l'erreur : <i>Ma sœur est directeure.</i>", o: ["Ma sœur est directrice.", "Ma sœur est directeuse.", "Ma sœur est une directeur."], a: 0, exp: "-teur → -trice: <span class='fr'>directrice</span>." },
      { t: "mc", topic: "plural", q: "Trouvez l'erreur : <i>Il y a des animals.</i>", o: ["Il y a des animaux.", "Il y a des animales.", "Il y a des animal."], a: 0, exp: "-al → -aux: <span class='fr'>des animaux</span>." },
      { t: "mc", topic: "things", q: "Trouvez l'erreur : <i>Nous avons un voiture.</i>", o: ["Nous avons une voiture.", "Nous avons un voitures.", "Nous avons des voiture."], a: 0, exp: "<span class='fr'>une voiture</span>: -ure is usually feminine." },
      { t: "gaps", topic: "people", q: "Complétez :", text: "Mon oncle est boulanger et ma tante est ___ aussi. Leurs fils sont ___ (musicien).", a: [["boulangère"], ["musiciens"]], hint: "-ère / plural", exp: "Gap 1: <span class='fr'>boulangère</span>. Gap 2: plural: <span class='fr'>musiciens</span>. leurs = their." },
      { t: "type", topic: "plural", q: "Traduisez : <b>There are two hospitals in my city.</b>", a: ["Il y a deux hôpitaux dans ma ville."], hint: "-al → -aux; ville is feminine", exp: "<span class='fr'>Il y a deux hôpitaux dans ma ville.</span>" },
      { t: "type", topic: "people", q: "Traduisez : <b>My mother is a salesperson and my father is a waiter.</b>", a: ["Ma mère est vendeuse et mon père est serveur."], hint: "-euse / -eur", exp: "<span class='fr'>Ma mère est vendeuse et mon père est serveur.</span>" },
      { t: "type", topic: "things", q: "Traduisez : <b>I'm looking for my keys and my phone.</b>", a: ["Je cherche mes clés et mon téléphone."], hint: "mes + plural, mon + masculine", exp: "<span class='fr'>Je cherche mes clés et mon téléphone.</span>" },
      { t: "mc", topic: "sounds", q: "Listen: <button class='play' data-say='Les informaticiennes sont contentes.'>Écouter</button> Who is happy?", o: ["one man", "several women", "one woman"], a: 1, exp: "<span class='fr'>Les informaticiennes sont contentes.</span> /le/ and <span class='ipa'>/ɛn/</span>: several women." },
      { t: "order", topic: "plural", q: "Construisez : <b>The newspapers are on the desks.</b> (on = <span class='fr'>sur</span>)", w: ["Les", "journaux", "sont", "sur", "les", "bureaux."], exp: "<span class='fr'>Les journaux sont sur les bureaux.</span>" }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 40, homework: true, title: "Travail supplémentaire",
    exam: "Do it today or tomorrow. Say every answer out loud, even the written ones.",
    blocks: [
      { t: "teach", html: `
<p>Your extra work, about 40 minutes:</p>
<ol><li><b>Drills</b> (12 questions).</li><li><b>Writing:</b> the jobs in your family.</li><li><b>Speaking:</b> two exam questions, recorded.</li><li><b>Quick answers out loud.</b></li></ol>
<h4>Part 1: drills</h4>`},
      { t: "type", topic: "people", q: "Écrivez le féminin : <b>un serveur</b>", a: ["une serveuse"], alt: ["serveuse"], hint: "-euse", exp: "<span class='fr'>une serveuse</span>" },
      { t: "type", topic: "people", q: "Écrivez le féminin : <b>un pharmacien</b>", a: ["une pharmacienne"], alt: ["pharmacienne"], hint: "-ienne", exp: "<span class='fr'>une pharmacienne</span>" },
      { t: "type", topic: "people", q: "Écrivez le féminin : <b>un acteur</b>", a: ["une actrice"], alt: ["actrice"], hint: "-trice", exp: "<span class='fr'>une actrice</span>" },
      { t: "type", topic: "people", q: "Écrivez le féminin : <b>un comptable</b>", a: ["une comptable"], alt: ["comptable"], hint: "already ends in -e", exp: "<span class='fr'>une comptable</span>" },
      { t: "mc", topic: "things", q: "<span class='fr'>___ université</span>", o: ["un", "une"], a: 1, exp: "-té: <span class='fr'>une université</span>." },
      { t: "mc", topic: "things", q: "<span class='fr'>___ appartement</span>", o: ["un", "une"], a: 0, exp: "-ment: <span class='fr'>un appartement</span>." },
      { t: "type", topic: "plural", q: "Écrivez le pluriel : <b>un animal</b>", a: ["des animaux"], alt: ["animaux"], hint: "-al", exp: "<span class='fr'>des animaux</span>" },
      { t: "type", topic: "plural", q: "Écrivez le pluriel : <b>un nez</b>", a: ["des nez"], alt: ["nez"], hint: "ends in z", exp: "<span class='fr'>des nez</span>" },
      { t: "type", topic: "plural", q: "Écrivez le pluriel : <b>un ordinateur</b>", a: ["des ordinateurs"], alt: ["ordinateurs"], hint: "main rule", exp: "<span class='fr'>des ordinateurs</span>, with the z link: <span class='ipa'>/de.zɔʁ.di.na.tœʁ/</span>." },
      { t: "gaps", topic: "plural", q: "Complétez :", text: "Mes cousines sont ___ (avocat) et mes cousins sont ___ (coiffeur).", a: [["avocates"], ["coiffeurs"]], hint: "feminine plural / masculine plural", exp: "Gap 1: <span class='fr'>avocates</span>. Gap 2: <span class='fr'>coiffeurs</span>." },
      { t: "type", topic: "people", q: "Traduisez : <b>Her husband is a baker.</b>", a: ["Son mari est boulanger."], hint: "son mari", exp: "<span class='fr'>Son mari est boulanger.</span>" },
      { t: "order", topic: "plural", q: "Construisez : <b>We are looking for two waitresses and a cook.</b>", w: ["Nous", "cherchons", "deux", "serveuses", "et", "un", "cuisinier."], exp: "<span class='fr'>Nous cherchons deux serveuses et un cuisinier.</span>" },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1 (écrit).</b><ol style=\"margin:4px 0\"><li>Start with <span class=\"fr\">Bonjour</span> + the name (to a friend: <span class=\"fr\">Salut</span>).</li><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>End with <span class=\"fr\">Au revoir,</span> + your name.</li><li>Check: verb endings, accents, <span class=\"fr\">ne … pas</span>, then count the words.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF (écrit).</b><ol style=\"margin:4px 0\"><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>Use short, correct sentences: the examiner counts mistakes, not long words.</li><li>Check: verb endings, accents, <span class=\"fr\">ne … pas</span>, then count the words.</li></ol></div>" } },
      { t: "write", id: "w1", title: "The jobs in your family",
        prompt: { tcf: "<b>TCF, tâche 1 (version A1).</b> In the exam, Task 1 is a short message to a friend, a neighbour or a colleague, where you describe or give information. Write <b>50 to 80 words</b> about your job and the jobs of at least three people in your family. Use only French from Lessons 1 to 5.", tef: "<b>TEF, section A (the base).</b> In the exam you continue a short news article; that needs the past tense, which comes later in Level 1. Here you train the base of every TEF text: short, correct sentences. Write <b>50 to 80 words</b> about your job and the jobs of at least three people in your family. Use only French from Lessons 1 to 5." },
        checklist: ["Your job (je suis … / je travaille dans …)", "At least three family members with mon / ma / mes", "At least one feminine job", "At least one plural (mes … sont …)", "One sentence with mais or aussi"],
        checks: [
          function(t){ return / je suis [a-zà-ÿ]+/.test(t) || / je travaille /.test(t); },
          function(t){ var m=t.match(/ (mon|ma|mes) [a-zà-ÿœ]+/g); return !!m && m.length>=3; },
          function(t){ return /(euse|ienne|ière|ère|trice|ante|ate|ée) /.test(t); },
          function(t){ return / (mes|nos) ([a-zà-ÿœ-]+ )?[a-zà-ÿœ]+ (sont|ont) /.test(t) || / (ils|elles) sont [a-zà-ÿ]+s /.test(t); },
          function(t){ return / (mais|aussi) /.test(t); }
        ],
        min: 50, max: 80,
        model: "Je m'appelle Grace et je suis coiffeuse. Je travaille à Winnipeg. Mon mari est cuisinier dans un hôtel. Ma mère habite au Nigeria, elle est vendeuse. Mon père est professeur, mais il ne travaille pas. Mes deux sœurs sont infirmières à Lagos. Mon frère est informaticien et ma cousine est pharmacienne. Nous sommes une famille très active !" },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: quick answers out loud</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : tout ensemble", items: [
        { cue: "a waitress", fr: "une serveuse" },
        { cue: "computers", fr: "des ordinateurs" },
        { cue: "My aunt is a pharmacist.", fr: "Ma tante est pharmacienne." },
        { cue: "My brothers are musicians.", fr: "Mes frères sont musiciens." },
        { cue: "There are three hospitals.", fr: "Il y a trois hôpitaux." },
        { cue: "I'm looking for my key.", fr: "Je cherche ma clé." },
        { cue: "She is an actress.", fr: "Elle est actrice." } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 25,
      how: "Press <b>Écouter</b>, then <b>Enregistrer</b> and answer with the truth about you, in full sentences.",
      questions: [
        { q: "Qu'est-ce que vous faites dans la vie ?", en: "Your job, with the right ending for you.", model: "Je suis informaticienne. / Je suis étudiant." },
        { q: "Et votre mère ?", en: "Your mother's job: feminine form.", model: "Ma mère est vendeuse." },
        { q: "Vous avez des frères ou des sœurs ? Qu'est-ce qu'ils font ?", en: "Brothers or sisters and their jobs (plural if more than one).", model: "J'ai deux frères. Ils sont cuisiniers." },
        { q: "Qu'est-ce qu'il y a dans votre chambre ?", en: "Three things with un / une.", model: "Il y a une table, une chaise et un ordinateur." }
      ],
      check: "Feminine forms for women (vendeuse, pharmacienne)? No un / une after est? Plural s in your head for several people? Record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : répondez à 3 questions",
      seconds: 40,
      questions: [
        { q: "Qu'est-ce que vous faites dans la vie ?", en: "What do you do?", model: "Je suis pharmacien. Je travaille dans un hôpital à Brampton." },
        { q: "Et votre famille, qu'est-ce qu'ils font ?", en: "And your family, what do they do?", model: "Ma femme est pharmacienne aussi. Mon père est professeur et ma mère est directrice. Mes frères sont informaticiens." },
        { q: "Qu'est-ce qu'il y a dans votre bureau ou dans votre chambre ?", en: "What is there in your office or bedroom?", model: "Dans mon bureau, il y a une table, une chaise, un ordinateur et des livres." }
      ],
      check: "Right endings for men and women? Plurals? un / une with things?"
    },
      tef: {
      title: "Simulation d'examen : posez la bonne question",
      seconds: 20,
      questions: [
        { q: "Oui, nous cherchons des serveurs et des serveuses.", en: "You phone madame Santos about the advert. This is her answer. Start politely and ask the question that gets it.", model: "Bonjour madame, je vous appelle pour l'annonce. Vous cherchez des serveurs ou des serveuses ?" },
        { q: "L'hôtel est à Québec.", en: "This is her answer. Ask the question that gets it.", model: "L'hôtel est où ?" },
        { q: "Oui, le travail commence tôt.", en: "This is her answer. Ask the yes/no question that gets it.", model: "Le travail commence tôt ?" },
        { q: "Oui, nous parlons anglais à l'hôtel.", en: "This is her answer. Ask the question that gets it.", model: "Vous parlez anglais à l'hôtel ?" }
      ],
      check: "vous every time? Plurals with des? Voice going up?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 1 minute chacune",
      seconds: 60,
      questions: [
        { q: "Parlez-moi de votre travail et du travail de votre famille.", en: "Your job and your family's jobs.", model: "Je suis coiffeuse. Je travaille à Winnipeg. Mon mari est cuisinier dans un hôtel. Ma mère est vendeuse et mes deux sœurs sont infirmières." },
        { q: "Qu'est-ce qu'il y a dans votre appartement ou votre maison ?", en: "What is there in your apartment or house?", model: "Dans mon appartement, il y a une cuisine, deux chambres et un bureau. Dans le bureau, il y a une table, deux chaises, un ordinateur et des livres." }
      ],
      check: "Speak for the full minute. Listen back: <i>-euse</i> and <i>-ienne</i> clear? z link in <i>des ordinateurs</i>?"
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  sounds: { label: "Entendre le genre et le nombre", rule: "-ien /ɛ̃/ vs -ienne /ɛn/; -er /e/ vs -ère /ɛʁ/; -eur /œʁ/ vs -euse /øz/. Plural s is silent: listen to le / les, un / des. les and des link with /z/ before a vowel.", items: [
    { t: "mc", q: "Listen: <button class='play' data-say='un pharmacien'>Écouter</button>", o: ["a man", "a woman"], a: 0, exp: "<span class='ipa'>/ɛ̃/</span>: <span class='fr'>un pharmacien</span>." },
    { t: "mc", q: "Listen: <button class='play' data-say='une vendeuse'>Écouter</button>", o: ["a man", "a woman"], a: 1, exp: "<span class='ipa'>/øz/</span>: <span class='fr'>une vendeuse</span>." },
    { t: "mc", q: "Listen: <button class='play' data-say='les chaises'>Écouter</button>", o: ["one", "several"], a: 1, exp: "/le/: <span class='fr'>les chaises</span>." },
    { t: "mc", q: "In <span class='fr'>des enfants</span>, you hear…", o: ["/de.ɑ̃.fɑ̃/", "/de.zɑ̃.fɑ̃/"], a: 1, exp: "z link before a vowel." } ] },
  people: { label: "Les métiers au masculin et au féminin", rule: "+e (avocat/avocate), -ien/-ienne, -er/-ère, -eur/-euse, -teur/-trice; same word if it ends in -e (secrétaire). Some different words: oncle/tante, père/mère. No un/une after être + job.", items: [
    { t: "type", q: "Écrivez le féminin : <b>un vendeur</b>", a: ["une vendeuse"], alt: ["vendeuse"], hint: "-euse", exp: "<span class='fr'>une vendeuse</span>" },
    { t: "type", q: "Écrivez le féminin : <b>un infirmier</b>", a: ["une infirmière"], alt: ["infirmière"], hint: "-ère", exp: "<span class='fr'>une infirmière</span>" },
    { t: "mc", q: "<span class='fr'>un directeur</span> → ", o: ["une directrice", "une directeuse"], a: 0, exp: "-teur → -trice." },
    { t: "type", q: "Traduisez : <b>My aunt is a musician.</b>", a: ["Ma tante est musicienne."], hint: "-ienne", exp: "<span class='fr'>Ma tante est musicienne.</span>" } ] },
  things: { label: "Le genre des choses", rule: "Learn each noun with un / une. Usually feminine: -tion, -té, -ure, -ette. Usually masculine: -ment, -eau, -age, -isme.", items: [
    { t: "mc", q: "<span class='fr'>___ table</span>", o: ["un", "une"], a: 1, exp: "<span class='fr'>une table</span>" },
    { t: "mc", q: "<span class='fr'>___ bureau</span>", o: ["un", "une"], a: 0, exp: "<span class='fr'>un bureau</span>" },
    { t: "mc", q: "A new word: <span class='fr'>situation</span>", o: ["un", "une"], a: 1, exp: "-tion: <span class='fr'>une situation</span>." },
    { t: "type", q: "Traduisez : <b>I have a computer and a chair.</b>", a: ["J'ai un ordinateur et une chaise."], hint: "un / une", exp: "<span class='fr'>J'ai un ordinateur et une chaise.</span>" } ] },
  plural: { label: "Le pluriel des noms", rule: "+s (silent). -eau → -eaux, -al → -aux, -s/-x/-z no change. œil → yeux; monsieur → messieurs, madame → mesdames.", items: [
    { t: "type", q: "Écrivez le pluriel : <b>un hôpital</b>", a: ["des hôpitaux"], alt: ["hôpitaux"], hint: "-aux", exp: "<span class='fr'>des hôpitaux</span>" },
    { t: "type", q: "Écrivez le pluriel : <b>un gâteau</b>", a: ["des gâteaux"], alt: ["gâteaux"], hint: "-eaux", exp: "<span class='fr'>des gâteaux</span>" },
    { t: "mc", q: "<span class='fr'>un pays</span> → ", o: ["des pays", "des payss"], a: 0, exp: "No change." },
    { t: "type", q: "Traduisez : <b>My sisters are nurses.</b>", a: ["Mes sœurs sont infirmières."], alt: ["Mes soeurs sont infirmières."], hint: "feminine plural", exp: "<span class='fr'>Mes sœurs sont infirmières.</span>" } ] },
  questions: { label: "Poser des questions (vous)", rule: "Voice going up, est-ce que, or a question word at the end: L'hôtel est où ? Vous cherchez des serveurs ?", items: [
    { t: "type", q: "Demandez (avec vous) : <b>Are you looking for cooks?</b>", a: ["Vous cherchez des cuisiniers ?"], alt: ["Est-ce que vous cherchez des cuisiniers ?"], hint: "des + plural", exp: "<span class='fr'>Vous cherchez des cuisiniers ?</span>" },
    { t: "type", q: "Demandez : <b>Where is the office?</b>", a: ["Le bureau est où ?"], alt: ["Où est le bureau ?"], hint: "le bureau est …", exp: "<span class='fr'>Le bureau est où ?</span>" },
    { t: "mc", q: "Polite start of a phone call about an advert:", o: ["Bonjour madame, je vous appelle pour l'annonce.", "Salut, c'est pour l'annonce."], a: 0, exp: "Use vous and madame / monsieur." },
    { t: "type", q: "Demandez (avec vous) : <b>Do you speak English at the hotel?</b>", a: ["Vous parlez anglais à l'hôtel ?"], alt: ["Est-ce que vous parlez anglais à l'hôtel ?"], hint: "vous parlez …", exp: "<span class='fr'>Vous parlez anglais à l'hôtel ?</span>" } ] }
};

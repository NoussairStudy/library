/* LinguaSolo – Lesson 4 content: Révision 1 (book chapters 1 to 9, Bilan 1). No new grammar: drills on Lessons 1 to 3.
   Markup helpers: <span class="fr">…</span> = French with a sound icon; <button class="play" data-say="…"> = audio without text. */
const LESSON = {
  id: "tcf-s1-l04",
  course: "French & Exam TCF Canada / TEF Canada",
  number: 4,
  total: 100,
  title: "Révision : qui je suis, ma famille, ma journée",
  subtitle: "Review of Lessons 1 to 3 with many drills: être and avoir, -er verbs, pronominal verbs, adjectives, mon / ma / mes, places, negatives and questions, then a mini exam in 4 skills",
  short: { s7d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Échauffement", s1: "Être et avoir", s2: "Verbes en -er", s3: "Je me lève", s4: "Décrire, lieux", s5: "Écoute", s6: "TCF tâches 1 et 2", s6e: "TEF section A", s7: "Lecture", s8: "Mini-examen", hw: "Travail supplémentaire" },
  canSay: [
    "Introduce yourself fully, in one go: name, origin, age, job, family, where you live",
    "Tell your day with order words and pronominal verbs, without stopping to think",
    "Use the right endings without hesitation: <span class='fr'>nous habitons</span>, <span class='fr'>ils préfèrent</span>, <span class='fr'>nous commençons</span>",
    "Say no correctly every time: <span class='fr'>Je n'ai pas de voiture.</span> <span class='fr'>Je ne me lève pas tôt.</span>",
    "Ask a stranger questions with vous: <span class='fr'>Vous vous levez tôt ?</span> <span class='fr'>Vous avez des enfants ?</span>"
  ],
  introHtml: { tcf: "<div class='info'>This lesson has <b>no new grammar</b>. It closes the first block of the grammar book (chapters 1 to 9) with what makes grammar stick: <b>many short drills</b>, written and spoken, on everything from Lessons 1 to 3. Each stage starts with a short reminder, then form drills, then sentences, then speaking out loud.<br><br>It ends with a <b>mini exam in 4 skills</b>, like a small TCF: listening, reading, writing and speaking. Your score tells you what to practise again before Lesson 5. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>",
    tef: "<div class='info'>This lesson has <b>no new grammar</b>. It closes the first block of the grammar book (chapters 1 to 9) with what makes grammar stick: <b>many short drills</b>, written and spoken, on everything from Lessons 1 to 3. Each stage starts with a short reminder, then form drills, then sentences, then speaking out loud.<br><br>It ends with a <b>mini exam in 4 skills</b>, like a small TEF: listening, reading, writing and speaking. Your score tells you what to practise again before Lesson 5. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>" },
  aboutHtml: { tcf: "<h3>Why a review lesson?</h3><p>In the exam you have no time to think about endings: <span class='fr'>nous habitons</span>, <span class='fr'>je me lève</span> and <span class='fr'>je n'ai pas de</span> must come out automatically. That only happens with repetition. In <b>Speaking Task 1</b> the examiner asks about you, your family and your daily life: today you put all three together in one smooth answer.</p>",
    tef: "<h3>Why a review lesson?</h3><p>In the exam you have no time to think about endings: <span class='fr'>nous habitons</span>, <span class='fr'>je me lève</span> and <span class='fr'>je n'ai pas de</span> must come out automatically. That only happens with repetition. In <b>Speaking Section A</b> you ask a stranger a chain of questions: today you practise asking about life, family and habits in one call.</p>" },
  breakHtml: "<div class='info'>Half-time check. Four questions that mix Lessons 1 to 3. Record, listen to yourself, compare with the model, then <b>record a second time</b>.</div>",
  nextLesson: "Leçon 5 (les noms : masculin, féminin et pluriel)",
  videos: {
    etre: { label: "être and avoir", list: [
      { id: "oLxEv4o31M4", title: "Learn French verb avoir (to have): present tense", channel: "Learn French With Frencheezi", min: 5 }
    ]},
    er: { label: "regular -er verbs", list: [
      { id: "5WiTJJ4N2jQ", title: "How to conjugate regular -er verbs in the Present Tense", channel: "The perfect French with Dylane", min: 5 }
    ]},
    refl: { label: "pronominal verbs", list: [
      { id: "4sQtV8yYzcY", title: "French daily routine using reflexive verbs", channel: "Learn French with Zara", min: 6 }
    ]}
  },
  stages: [
  /* ===================== WARM-UP: LESSON 3 ===================== */
  {
    id: "s0", part: 1, minutes: 8, title: "Échauffement : rappel de la leçon 3",
    exam: "Every lesson starts with a few minutes on the last one. Grammar you practise again a few days later is grammar you can use in the exam without thinking.",
    blocks: [
      { t: "teach", kid: "abc", html: `<h4>Révision : l'alphabet et les sons</h4><div class="info">A quick look back: press a letter to hear its name, and a word to hear the sound in a word. The symbols between slashes show the sound. You don't need to learn them: they are a help to read the sound.</div><div class="abcwrap"><table class="abc"><tr><th>Letter</th><th>Its name</th><th>Its sound in words</th><th>Example</th></tr><tr><td><button class="play abcl" type="button" data-say="A">Aa</button></td><td><span class="ipa">/a/</span></td><td><span class="ipa">/a/</span></td><td><span class="fr">ami</span></td></tr><tr><td><button class="play abcl" type="button" data-say="B">Bb</button></td><td><span class="ipa">/be/</span></td><td><span class="ipa">/b/</span></td><td><span class="fr">bonjour</span></td></tr><tr><td><button class="play abcl" type="button" data-say="C">Cc</button></td><td><span class="ipa">/se/</span></td><td><span class="ipa">/k/, /s/ *</span></td><td><span class="fr">café</span>, <span class="fr">merci</span></td></tr><tr><td><button class="play abcl" type="button" data-say="D">Dd</button></td><td><span class="ipa">/de/</span></td><td><span class="ipa">/d/</span></td><td><span class="fr">dix</span></td></tr><tr><td><button class="play abcl" type="button" data-say="E">Ee</button></td><td><span class="ipa">/ə/</span></td><td><span class="ipa">/ə/</span></td><td><span class="fr">le</span></td></tr><tr><td><button class="play abcl" type="button" data-say="F">Ff</button></td><td><span class="ipa">/ɛf/</span></td><td><span class="ipa">/f/</span></td><td><span class="fr">femme</span></td></tr><tr><td><button class="play abcl" type="button" data-say="G">Gg</button></td><td><span class="ipa">/ʒe/</span></td><td><span class="ipa">/ɡ/, /ʒ/ *</span></td><td><span class="fr">garçon</span>, <span class="fr">âge</span></td></tr><tr><td><button class="play abcl" type="button" data-say="H">Hh</button></td><td><span class="ipa">/aʃ/</span></td><td><span class="ipa">silent</span></td><td><span class="fr">hôtel</span></td></tr><tr><td><button class="play abcl" type="button" data-say="I">Ii</button></td><td><span class="ipa">/i/</span></td><td><span class="ipa">/i/</span></td><td><span class="fr">ici</span></td></tr><tr><td><button class="play abcl" type="button" data-say="J">Jj</button></td><td><span class="ipa">/ʒi/</span></td><td><span class="ipa">/ʒ/</span></td><td><span class="fr">je</span></td></tr><tr><td><button class="play abcl" type="button" data-say="K">Kk</button></td><td><span class="ipa">/ka/</span></td><td><span class="ipa">/k/</span></td><td><span class="fr">kilo</span></td></tr><tr><td><button class="play abcl" type="button" data-say="L">Ll</button></td><td><span class="ipa">/ɛl/</span></td><td><span class="ipa">/l/</span></td><td><span class="fr">livre</span></td></tr><tr><td><button class="play abcl" type="button" data-say="M">Mm</button></td><td><span class="ipa">/ɛm/</span></td><td><span class="ipa">/m/</span></td><td><span class="fr">mère</span></td></tr><tr><td><button class="play abcl" type="button" data-say="N">Nn</button></td><td><span class="ipa">/ɛn/</span></td><td><span class="ipa">/n/</span></td><td><span class="fr">non</span></td></tr><tr><td><button class="play abcl" type="button" data-say="O">Oo</button></td><td><span class="ipa">/o/</span></td><td><span class="ipa">/o/, /ɔ/</span></td><td><span class="fr">moto</span>, <span class="fr">porte</span></td></tr><tr><td><button class="play abcl" type="button" data-say="P">Pp</button></td><td><span class="ipa">/pe/</span></td><td><span class="ipa">/p/</span></td><td><span class="fr">père</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Q">Qq</button></td><td><span class="ipa">/ky/</span></td><td><span class="ipa">/k/</span></td><td><span class="fr">quatre</span></td></tr><tr><td><button class="play abcl" type="button" data-say="R">Rr</button></td><td><span class="ipa">/ɛʁ/</span></td><td><span class="ipa">/ʁ/</span></td><td><span class="fr">rue</span></td></tr><tr><td><button class="play abcl" type="button" data-say="S">Ss</button></td><td><span class="ipa">/ɛs/</span></td><td><span class="ipa">/s/, /z/ **</span></td><td><span class="fr">sac</span>, <span class="fr">rose</span></td></tr><tr><td><button class="play abcl" type="button" data-say="T">Tt</button></td><td><span class="ipa">/te/</span></td><td><span class="ipa">/t/</span></td><td><span class="fr">table</span></td></tr><tr><td><button class="play abcl" type="button" data-say="U">Uu</button></td><td><span class="ipa">/y/</span></td><td><span class="ipa">/y/</span></td><td><span class="fr">tu</span></td></tr><tr><td><button class="play abcl" type="button" data-say="V">Vv</button></td><td><span class="ipa">/ve/</span></td><td><span class="ipa">/v/</span></td><td><span class="fr">vous</span></td></tr><tr><td><button class="play abcl" type="button" data-say="W">Ww</button></td><td><span class="ipa">/du.blə.ve/</span></td><td><span class="ipa">/w/</span></td><td><span class="fr">week-end</span></td></tr><tr><td><button class="play abcl" type="button" data-say="X">Xx</button></td><td><span class="ipa">/iks/</span></td><td><span class="ipa">/ks/</span></td><td><span class="fr">taxi</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Y">Yy</button></td><td><span class="ipa">/i.ɡʁɛk/</span></td><td><span class="ipa">/i/</span></td><td><span class="fr">stylo</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Z">Zz</button></td><td><span class="ipa">/zɛd/</span></td><td><span class="ipa">/z/</span></td><td><span class="fr">zéro</span></td></tr><tr><td colspan="4" class="small">* before e or i: <span class="fr">merci</span>, <span class="fr">âge</span>. ** between two vowels: <span class="fr">rose</span>.</td></tr><tr><td><b>é</b></td><td></td><td><span class="ipa">/e/</span></td><td><span class="fr">été</span></td></tr><tr><td><b>è, ê</b></td><td></td><td><span class="ipa">/ɛ/</span></td><td><span class="fr">mère</span>, <span class="fr">fête</span></td></tr><tr><td><b>ç</b></td><td></td><td><span class="ipa">/s/</span></td><td><span class="fr">français</span></td></tr><tr><td><b>à, â, ô, û, î</b></td><td></td><td><span class="ipa">same sound</span></td><td><span class="fr">à</span>, <span class="fr">âge</span>, <span class="fr">hôtel</span></td></tr></table></div><h4>Révision : les lettres ensemble</h4><p class="small">Some letters together make one sound. Press a word to hear it.</p><div class="abcwrap"><table class="abc"><tr><th>Letters</th><th>Sound</th><th>Examples</th></tr><tr><td><b>ou</b></td><td><span class="ipa">/u/</span></td><td><span class="fr">vous</span></td></tr><tr><td><b>oi</b></td><td><span class="ipa">/wa/</span></td><td><span class="fr">moi</span></td></tr><tr><td><b>au, eau</b></td><td><span class="ipa">/o/</span></td><td><span class="fr">au revoir</span>, <span class="fr">beau</span></td></tr><tr><td><b>ai, ei</b></td><td><span class="ipa">/ɛ/</span></td><td><span class="fr">mais</span>, <span class="fr">seize</span></td></tr><tr><td><b>eu</b></td><td><span class="ipa">/ø/</span></td><td><span class="fr">deux</span></td></tr><tr><td><b>eu, œu</b></td><td><span class="ipa">/œ/</span></td><td><span class="fr">sœur</span>, <span class="fr">heure</span></td></tr><tr><td><b>é, er, ez, et (at the end)</b></td><td><span class="ipa">/e/</span></td><td><span class="fr">été</span>, <span class="fr">parler</span>, <span class="fr">nez</span>, <span class="fr">et</span></td></tr><tr><td><b>an, en, am, em</b></td><td><span class="ipa">/ɑ̃/</span></td><td><span class="fr">enfant</span>, <span class="fr">chambre</span></td></tr><tr><td><b>in, ain, ein, im</b></td><td><span class="ipa">/ɛ̃/</span></td><td><span class="fr">vin</span>, <span class="fr">pain</span>, <span class="fr">plein</span></td></tr><tr><td><b>un</b></td><td><span class="ipa">/ɛ̃/</span></td><td><span class="fr">un</span>, <span class="fr">lundi</span></td></tr><tr><td><b>on, om</b></td><td><span class="ipa">/ɔ̃/</span></td><td><span class="fr">bon</span>, <span class="fr">nom</span></td></tr><tr><td><b>ien</b></td><td><span class="ipa">/jɛ̃/</span></td><td><span class="fr">bien</span>, <span class="fr">indien</span></td></tr><tr><td><b>ch</b></td><td><span class="ipa">/ʃ/</span></td><td><span class="fr">chat</span></td></tr><tr><td><b>gn</b></td><td><span class="ipa">/ɲ/</span></td><td><span class="fr">Espagne</span></td></tr><tr><td><b>ph</b></td><td><span class="ipa">/f/</span></td><td><span class="fr">pharmacie</span></td></tr><tr><td><b>qu</b></td><td><span class="ipa">/k/</span></td><td><span class="fr">qui</span></td></tr><tr><td><b>th</b></td><td><span class="ipa">/t/</span></td><td><span class="fr">thé</span></td></tr><tr><td><b>ill</b></td><td><span class="ipa">/j/</span></td><td><span class="fr">fille</span></td></tr><tr><td><b>gu</b></td><td><span class="ipa">/ɡ/</span></td><td><span class="fr">guitare</span></td></tr><tr><td><b>tion</b></td><td><span class="ipa">/sjɔ̃/</span></td><td><span class="fr">nation</span></td></tr></table></div>`},
      { t: "teach", html: `<div class="info">A quick warm-up on Lesson 3. Answer fast, and say every answer out loud.</div>
<div class="rule"><b>Adjectives agree:</b> <span class="fr">grand</span>, <span class="fr">grande</span>, <span class="fr">grands</span>, <span class="fr">grandes</span>; <span class="fr">sérieux</span> → <span class="fr">sérieuse</span>; <span class="fr">gentil</span> → <span class="fr">gentille</span>; <span class="fr">beau</span> → <span class="fr">beaux</span>.<br>
<b>Spelling changes:</b> <span class="fr">nous mangeons</span>, <span class="fr">nous commençons</span>; <span class="fr">j'achète</span>, <span class="fr">je préfère</span>, <span class="fr">j'appelle</span> (but <span class="fr">nous achetons</span>).<br>
<b>Pronominal verbs:</b> <span class="fr">je me lève</span>, <span class="fr">tu te couches</span>, <span class="fr">il s'habille</span>, <span class="fr">nous nous reposons</span>; <span class="fr">Je ne me lève pas tôt.</span></div>`},
      { t: "mc", q: "<span class='fr'>Mes sœurs sont ___.</span> (gentil)", o: ["gentils", "gentilles", "gentille"], a: 1, exp: "Women, plural: gentille + s = <span class='fr'>gentilles</span>." },
      { t: "mc", q: "nous ___ (commencer)", o: ["commençons", "commencons"], a: 0, exp: "c before o needs ç to keep the <span class='ipa'>/s/</span> sound: <span class='fr'>nous commençons</span>." },
      { t: "type", q: "Écrivez la forme : <b>préférer · ils</b>", a: ["préfèrent"], alt: ["ils préfèrent"], hint: "ils is inside the boot", exp: "<span class='fr'>ils préfèrent</span>" },
      { t: "gaps", q: "Complétez :", text: "Le matin, je ___ lève tôt et ensuite je ___ habille.", a: [["me"], ["m'"]], hint: "me / m' before a silent h", exp: "Gap 1: <span class='fr'>je me lève</span>. Gap 2: before the silent h: <span class='fr'>je m'habille</span>." },
      { t: "type", q: "Mettez à la forme négative : <span class='fr'>Nous nous couchons tard.</span>", a: ["Nous ne nous couchons pas tard."], hint: "ne before the small word", exp: "<span class='fr'>Nous ne nous couchons pas tard.</span>" },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [
        { cue: "My parents are happy.", fr: "Mes parents sont contents." },
        { cue: "I prefer tea.", fr: "Je préfère le thé." },
        { cue: "We eat together.", fr: "Nous mangeons ensemble." },
        { cue: "I get up early.", fr: "Je me lève tôt." },
        { cue: "In the evening, I go home and I cook.", fr: "Le soir, je rentre à la maison et je cuisine." },
        { cue: "She doesn't get up early.", fr: "Elle ne se lève pas tôt." } ] }
    ]
  },
  /* ===================== STAGE 1: ÊTRE, AVOIR, QUESTIONS ===================== */
  {
    id: "s1", part: 1, minutes: 14, title: "Révision : être, avoir, les questions et ne… pas",
    exam: "être and avoir are in almost every sentence you say in Task 1. The classic slips are <i>je suis trente ans</i> (age uses avoir) and <i>j'ai marié</i> (a situation uses être). Today you drill them until the right one comes first.",
    blocks: [
      { t: "teach", topic: "etre", html: `
<h4>Rappel : être et avoir</h4>
<div class="rule"><table><tr><th>Person</th><th>être (to be)</th><th>avoir (to have)</th></tr>
<tr><td>je / j'</td><td><span class="fr">je suis</span></td><td><span class="fr">j'ai</span></td></tr>
<tr><td>tu</td><td><span class="fr">tu es</span></td><td><span class="fr">tu as</span></td></tr>
<tr><td>il / elle / on</td><td><span class="fr">il est</span></td><td><span class="fr">elle a</span></td></tr>
<tr><td>nous</td><td><span class="fr">nous sommes</span></td><td><span class="fr">nous avons</span></td></tr>
<tr><td>vous</td><td><span class="fr">vous êtes</span></td><td><span class="fr">vous avez</span></td></tr>
<tr><td>ils / elles</td><td><span class="fr">ils sont</span></td><td><span class="fr">ils ont</span></td></tr></table>
<b>être</b>: who you are (name of a job, nationality, situation, how you feel): <span class="fr">Je suis infirmière.</span> <span class="fr">Elle est mariée.</span><br>
<b>avoir</b>: what you have, and your age: <span class="fr">J'ai deux enfants.</span> <span class="fr">J'ai trente ans.</span></div>
<div class="tip">Listen: <span class="fr">ils sont</span> with an s sound (they are), <span class="fr">ils ont</span> with a z sound (they have).</div>
`},
      { t: "video", key: "etre" },
      { t: "mc", q: "Choose the form: <b>nous</b> + être", o: ["sommes", "êtes", "avons"], a: 0, exp: "<span class='fr'>nous sommes</span>" },
      { t: "mc", q: "Choose the form: <b>vous</b> + avoir", o: ["avez", "êtes", "avons"], a: 0, exp: "<span class='fr'>vous avez</span>" },
      { t: "type", q: "Écrivez la forme : <b>être · ils</b>", a: ["sont"], alt: ["ils sont"], hint: "s sound", exp: "<span class='fr'>ils sont</span>" },
      { t: "type", q: "Écrivez la forme : <b>avoir · ils</b>", a: ["ont"], alt: ["ils ont"], hint: "z sound after ils", exp: "<span class='fr'>ils ont</span> <span class='ipa'>/il.zɔ̃/</span>" },
      { t: "type", q: "Écrivez la forme : <b>avoir · tu</b>", a: ["as"], alt: ["tu as"], hint: "tu …", exp: "<span class='fr'>tu as</span>" },
      { t: "type", q: "Écrivez la forme : <b>être · tu</b>", a: ["es"], alt: ["tu es"], hint: "tu …", exp: "<span class='fr'>tu es</span>" },
      { t: "mc", q: "Être ou avoir ? <span class='fr'>Je ___ vingt-cinq ans.</span>", o: ["suis", "ai"], a: 1, exp: "Age uses avoir: <span class='fr'>j'ai vingt-cinq ans</span>." },
      { t: "mc", q: "Être ou avoir ? <span class='fr'>Elle ___ divorcée.</span>", o: ["est", "a"], a: 0, exp: "A situation uses être: <span class='fr'>elle est divorcée</span>." },
      { t: "mc", q: "Être ou avoir ? <span class='fr'>Nous ___ une maison.</span>", o: ["sommes", "avons"], a: 1, exp: "Something you have: <span class='fr'>nous avons une maison</span>." },
      { t: "gaps", q: "Complétez avec être ou avoir :", text: "Mon frère ___ médecin. Il ___ trente ans et il ___ deux fils.", a: [["est"], ["a"], ["a"]], hint: "job / age / children", exp: "Gap 1: a job uses être: <span class='fr'>il est</span>. Gaps 2 and 3: age and children use avoir: <span class='fr'>il a</span>." },
      { t: "type", q: "Traduisez : <b>They (women) are tired.</b>", a: ["Elles sont fatiguées."], hint: "feminine plural adjective", exp: "<span class='fr'>Elles sont fatiguées.</span> fatigué + e + s." },
      { t: "teach", topic: "questions", html: `
<h4>Rappel : poser une question et dire non</h4>
<div class="rule">Three ways to ask a yes / no question:
<span class="fr">Vous êtes marié ?</span> (voice going up) · <span class="fr">Est-ce que vous êtes marié ?</span> · <span class="fr">Êtes-vous marié ?</span><br>
Question words at the end, in speech: <span class="fr">Vous habitez où ?</span> <span class="fr">Vous venez d'où ?</span> <span class="fr">Vous parlez quelles langues ?</span><br><br>
Saying no: <b>ne</b> before the verb, <b>pas</b> after it; n' before a vowel: <span class="fr">Je ne parle pas russe.</span> <span class="fr">Elle n'est pas médecin.</span><br>
After a negative, un / une / des become <b>de</b> (d'): <span class="fr">Je n'ai pas d'enfants.</span> But être keeps them: <span class="fr">Ce n'est pas un problème.</span></div>
`},
      { t: "mc", q: "Mettez à la forme négative : <span class='fr'>Il habite à Paris.</span>", o: ["Il n'habite pas à Paris.", "Il ne habite pas à Paris.", "Il n'habite à Paris pas."], a: 0, exp: "ne → n' before the silent h, pas after the verb." },
      { t: "mc", q: "Mettez à la forme négative : <span class='fr'>Nous avons des enfants.</span>", o: ["Nous n'avons pas des enfants.", "Nous n'avons pas d'enfants.", "Nous ne avons pas de enfants."], a: 1, exp: "des → de, and d' before a vowel: <span class='fr'>Nous n'avons pas d'enfants.</span>" },
      { t: "type", q: "Mettez à la forme négative : <span class='fr'>Je travaille le week-end.</span>", a: ["Je ne travaille pas le week-end."], hint: "ne … pas around travaille", exp: "<span class='fr'>Je ne travaille pas le week-end.</span>" },
      { t: "type", q: "Faites une question avec est-ce que : <span class='fr'>Vous parlez anglais.</span>", a: ["Est-ce que vous parlez anglais ?"], hint: "est-ce que + the sentence", exp: "<span class='fr'>Est-ce que vous parlez anglais ?</span>" },
      { t: "type", q: "Demandez (avec vous) : <b>Where do you come from?</b>", a: ["Vous venez d'où ?"], alt: ["D'où venez-vous ?", "D'où est-ce que vous venez ?"], hint: "vous venez + d'où", exp: "<span class='fr'>Vous venez d'où ?</span>" },
      { t: "order", q: "Construisez : <b>Do you have brothers and sisters?</b>", w: ["Est-ce", "que", "vous", "avez", "des", "frères", "et", "sœurs ?"], exp: "<span class='fr'>Est-ce que vous avez des frères et sœurs ?</span>" },
      { t: "oral", kid: "o1", mode: "cue", title: "Transformez la phrase à voix haute", items: [
        { cue: "<span class='fr'>Je suis fatigué.</span> → nous", fr: "Nous sommes fatigués." },
        { cue: "<span class='fr'>J'ai une voiture.</span> → negative", fr: "Je n'ai pas de voiture." },
        { cue: "<span class='fr'>Vous êtes marié.</span> → question with est-ce que", fr: "Est-ce que vous êtes marié ?" },
        { cue: "<span class='fr'>Elle a trois enfants.</span> → ils", fr: "Ils ont trois enfants." },
        { cue: "<span class='fr'>Tu es étudiant.</span> → negative", fr: "Tu n'es pas étudiant." },
        { cue: "I'm 30 years old.", fr: "J'ai trente ans." },
        { cue: "How old are you? (vous)", fr: "Quel âge avez-vous ?" } ] }
    ]
  },
  /* ===================== STAGE 2: -ER VERBS ===================== */
  {
    id: "s2", part: 1, minutes: 15, title: "Révision : les verbes en -er, réguliers et qui changent",
    exam: "Every Task 1 answer has -er verbs: j'habite, je travaille, je parle, je préfère. In writing, the endings -es, -ons, -ez, -ent and the spelling changes are checked word by word.",
    blocks: [
      { t: "teach", topic: "erverbs", html: `
<h4>Rappel : les terminaisons</h4>
<div class="rule">je <b>-e</b>, tu <b>-es</b>, il / elle / on <b>-e</b>, nous <b>-ons</b>, vous <b>-ez</b>, ils / elles <b>-ent</b> (silent).<br>
<span class="fr">je travaille</span>, <span class="fr">tu travailles</span>, <span class="fr">il travaille</span>, <span class="fr">nous travaillons</span>, <span class="fr">vous travaillez</span>, <span class="fr">ils travaillent</span>.<br><br>
<b>Spelling changes:</b><br>
only nous: <span class="fr">nous mangeons</span>, <span class="fr">nous voyageons</span>, <span class="fr">nous commençons</span><br>
the boot (je, tu, il, ils): <span class="fr">j'achète</span>, <span class="fr">je préfère</span>, <span class="fr">j'appelle</span>, <span class="fr">je me lève</span>; nous and vous stay like the infinitive: <span class="fr">nous achetons</span>, <span class="fr">vous préférez</span>.</div>
<div class="mistake">✗ <i>je suis travaille</i> → ✓ <span class="fr">je travaille</span> (one present tense: I work = I am working)</div>
`},
      { t: "video", key: "er" },
      { t: "type", q: "Écrivez la forme : <b>parler · nous</b>", a: ["parlons"], alt: ["nous parlons"], hint: "-ons", exp: "<span class='fr'>nous parlons</span>" },
      { t: "type", q: "Écrivez la forme : <b>habiter · vous</b>", a: ["habitez"], alt: ["vous habitez"], hint: "-ez", exp: "<span class='fr'>vous habitez</span>" },
      { t: "type", q: "Écrivez la forme : <b>étudier · elles</b>", a: ["étudient"], alt: ["elles étudient"], hint: "-ent", exp: "<span class='fr'>elles étudient</span>: the -ent is silent." },
      { t: "type", q: "Écrivez la forme : <b>aimer · tu</b>", a: ["aimes"], alt: ["tu aimes"], hint: "-es", exp: "<span class='fr'>tu aimes</span>" },
      { t: "type", q: "Écrivez la forme : <b>manger · nous</b>", a: ["mangeons"], alt: ["nous mangeons"], hint: "keep the soft g", exp: "<span class='fr'>nous mangeons</span>" },
      { t: "type", q: "Écrivez la forme : <b>acheter · je</b>", a: ["achète"], alt: ["j'achète"], hint: "inside the boot", exp: "<span class='fr'>j'achète</span>" },
      { t: "type", q: "Écrivez la forme : <b>appeler · nous</b>", a: ["appelons"], alt: ["nous appelons"], hint: "outside the boot", exp: "<span class='fr'>nous appelons</span>: one l." },
      { t: "mc", q: "Which form is wrong?", o: ["vous préférez", "nous préférons", "tu préféres"], a: 2, exp: "tu is inside the boot: <span class='fr'>tu préfères</span>, with è." },
      { t: "mc", q: "Which form is wrong?", o: ["ils travaillent", "nous voyagons", "elle achète"], a: 1, exp: "The soft g needs e before o: <span class='fr'>nous voyageons</span>." },
      { t: "gaps", q: "Complétez :", text: "Mes parents ___ (habiter) en Inde. Ils ___ (parler) hindi et ils ___ (préférer) le thé.", a: [["habitent"], ["parlent"], ["préfèrent"]], hint: "ils → -ent; préférer changes", exp: "Gaps 1 and 2: ils → -ent: <span class='fr'>habitent</span>, <span class='fr'>parlent</span>. Gap 3: inside the boot: <span class='fr'>préfèrent</span>." },
      { t: "gaps", q: "Complétez :", text: "Vous ___ (travailler) où ? Nous ___ (commencer) le travail tôt.", a: [["travaillez"], ["commençons"]], hint: "vous → -ez / ç before -ons", exp: "Gap 1: <span class='fr'>vous travaillez</span>. Gap 2: <span class='fr'>nous commençons</span>." },
      { t: "type", q: "Traduisez : <b>I am working in a hospital.</b>", a: ["Je travaille dans un hôpital."], hint: "one present tense", exp: "<span class='fr'>Je travaille dans un hôpital.</span> In the present tense, no suis in front of the verb." },
      { t: "type", q: "Traduisez : <b>We buy books in French.</b>", a: ["Nous achetons des livres en français."], alt: ["On achète des livres en français."], hint: "nous achet…", exp: "nous is outside the boot: <span class='fr'>nous achetons</span>." },
      { t: "order", q: "Construisez : <b>My children love music, but they hate sport.</b>", w: ["Mes", "enfants", "adorent", "la", "musique,", "mais", "ils", "détestent", "le", "sport."], exp: "Two -ent verbs, and the article after adorer and détester." },
      { t: "oral", kid: "o2", mode: "cue", title: "Réponse rapide : la bonne forme", intro: "Say the full form with its pronoun, out loud.", items: [
        { cue: "parler · nous", fr: "nous parlons" },
        { cue: "habiter · ils", fr: "ils habitent" },
        { cue: "travailler · vous", fr: "vous travaillez" },
        { cue: "manger · nous", fr: "nous mangeons" },
        { cue: "acheter · elle", fr: "elle achète" },
        { cue: "préférer · tu", fr: "tu préfères" },
        { cue: "appeler · ils", fr: "ils appellent" },
        { cue: "commencer · nous", fr: "nous commençons" } ] }
    ]
  },
  /* ===================== STAGE 3: PRONOMINAL VERBS AND THE DAY ===================== */
  {
    id: "s3", part: 1, minutes: 13, title: "Révision : je me lève, ma journée",
    exam: "When the examiner asks about your day, the small words me, te, se must be there and in the right place. Drill them until <span class='fr'>je ne me lève pas</span> comes out in one breath.",
    blocks: [
      { t: "teach", topic: "pronominal", html: `
<h4>Rappel : les verbes pronominaux</h4>
<div class="rule"><span class="fr">je me lave</span>, <span class="fr">tu te laves</span>, <span class="fr">il se lave</span>, <span class="fr">nous nous lavons</span>, <span class="fr">vous vous lavez</span>, <span class="fr">ils se lavent</span>. m', t', s' before a vowel or silent h: <span class="fr">je m'habille</span>.<br>
Negative: ne + small word + verb + pas: <span class="fr">Je ne me couche pas tard.</span><br>
Your day: <span class="fr">le matin</span>, <span class="fr">le midi</span>, <span class="fr">le soir</span>, <span class="fr">le week-end</span>; <span class="fr">d'abord</span>, <span class="fr">ensuite</span>, <span class="fr">après</span>, <span class="fr">enfin</span>.</div>
`},
      { t: "video", key: "refl" },
      { t: "type", q: "Écrivez avec le petit mot : <b>se réveiller · je</b>", a: ["je me réveille"], hint: "je → me", exp: "<span class='fr'>je me réveille</span>" },
      { t: "type", q: "Écrivez avec le petit mot : <b>se doucher · vous</b>", a: ["vous vous douchez"], hint: "vous… vous", exp: "<span class='fr'>vous vous douchez</span>" },
      { t: "type", q: "Écrivez avec le petit mot : <b>s'habiller · elles</b>", a: ["elles s'habillent"], hint: "s' + -ent", exp: "<span class='fr'>elles s'habillent</span>" },
      { t: "type", q: "Écrivez avec le petit mot : <b>se promener · nous</b>", a: ["nous nous promenons"], hint: "no è with nous", exp: "<span class='fr'>nous nous promenons</span>" },
      { t: "type", q: "Écrivez avec le petit mot : <b>se lever · tu</b>", a: ["tu te lèves"], hint: "è with tu", exp: "<span class='fr'>tu te lèves</span>" },
      { t: "mc", q: "Which sentence is correct?", o: ["Il se ne lève pas.", "Il ne se lève pas.", "Il ne lève se pas."], a: 1, exp: "ne comes before the small word." },
      { t: "mc", q: "<span class='fr'>Le soir, nous ___ couchons tard.</span>", o: ["se", "nous", "vous"], a: 1, exp: "<span class='fr'>nous nous couchons</span>" },
      { t: "gaps", q: "Complétez :", text: "D'abord, je me ___ (doucher). Ensuite, je m'___ (habiller). Après, je ___ (manger).", a: [["douche"], ["habille"], ["mange"]], hint: "je → -e", exp: "All three take -e with je: <span class='fr'>je me douche</span>, <span class='fr'>je m'habille</span>, <span class='fr'>je mange</span>." },
      { t: "type", q: "Traduisez : <b>My husband goes to bed late, but I go to bed early.</b>", a: ["Mon mari se couche tard, mais je me couche tôt."], alt: ["Mon mari se couche tard mais je me couche tôt.", "Mon mari se couche tard, mais moi, je me couche tôt."], hint: "se couche … je me couche …", exp: "<span class='fr'>Mon mari se couche tard, mais je me couche tôt.</span>" },
      { t: "type", q: "Demandez (avec vous) : <b>Do you get up early on the weekend?</b>", a: ["Vous vous levez tôt le week-end ?"], alt: ["Est-ce que vous vous levez tôt le week-end ?", "Le week-end, vous vous levez tôt ?"], hint: "vous vous levez …", exp: "<span class='fr'>Vous vous levez tôt le week-end ?</span>" },
      { t: "order", q: "Construisez : <b>Finally, at night, I don't watch TV.</b>", w: ["Enfin,", "le", "soir,", "je", "ne", "regarde", "pas", "la", "télé."], exp: "<span class='fr'>Enfin, le soir, je ne regarde pas la télé.</span>" },
      { t: "oral", kid: "o3", mode: "cue", title: "Racontez à voix haute", items: [
        { cue: "I wake up and I get up.", fr: "Je me réveille et je me lève." },
        { cue: "First, I take a shower.", fr: "D'abord, je me douche." },
        { cue: "Then I get dressed.", fr: "Ensuite, je m'habille." },
        { cue: "At lunchtime, I eat with my colleagues.", fr: "Le midi, je mange avec mes collègues." },
        { cue: "In the evening, I rest.", fr: "Le soir, je me repose." },
        { cue: "I don't go to bed late.", fr: "Je ne me couche pas tard." } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : 4 questions sur tout", isBreak: true },
  /* ===================== STAGE 4: ADJECTIVES, POSSESSIVES, PLACES ===================== */
  {
    id: "s4", part: 2, minutes: 14, title: "Révision : décrire, mon / ma / mes, à / en / au",
    exam: "Small words show your level: <span class='fr'>ma femme</span>, not <i>mon femme</i>; <span class='fr'>au Canada</span>, not <i>en Canada</i>; <span class='fr'>mes amis sont gentils</span> with the s. Examiners notice them in every sentence.",
    blocks: [
      { t: "teach", topic: "adjectives", html: `
<h4>Rappel : adjectifs, possessifs, lieux</h4>
<div class="rule"><b>Adjectives</b> agree with the person: <span class="fr">grand / grande / grands / grandes</span>; <span class="fr">sérieux / sérieuse</span>; <span class="fr">sportif / sportive</span>; <span class="fr">gentil / gentille</span>; <span class="fr">beau / belle / beaux</span>. A man and a woman together: masculine plural.<br>
<b>Possessives</b> agree with the word after them: <span class="fr">mon frère</span>, <span class="fr">ma sœur</span>, <span class="fr">mes parents</span>; <span class="fr">son mari</span> (her husband), <span class="fr">sa femme</span> (his wife); <span class="fr">mon amie</span> before a vowel.<br>
<b>Places:</b> city <span class="fr">à</span>; feminine country or vowel <span class="fr">en</span>; masculine <span class="fr">au</span>; plural <span class="fr">aux</span>. Coming from: <span class="fr">de / d' / du / des</span>.</div>
`},
      { t: "mc", q: "<span class='fr'>Ma cousine est très ___.</span> (sportif)", o: ["sportif", "sportive", "sportives"], a: 1, exp: "-if → -ive for a woman." },
      { t: "mc", q: "<span class='fr'>Mes amis sont ___.</span> (génial)", o: ["génials", "géniaux"], a: 1, exp: "-al → -aux: <span class='fr'>géniaux</span>." },
      { t: "gaps", q: "Complétez :", text: "Mon père est ___ (calme), ma mère est ___ (sérieux) et mes frères sont ___ (drôle).", a: [["calme"], ["sérieuse"], ["drôles"]], hint: "no change / -euse / + s", exp: "Gap 1: calme never changes. Gap 2: <span class='fr'>sérieuse</span>. Gap 3: plural: <span class='fr'>drôles</span>." },
      { t: "mc", q: "___ école (my school)", o: ["ma", "mon"], a: 1, exp: "Before a vowel: <span class='fr'>mon école</span>." },
      { t: "mc", q: "Fatima talks about her husband: <span class='fr'>C'est ___ mari.</span>", o: ["mon", "ma"], a: 0, exp: "mari is masculine, so <span class='fr'>mon mari</span>, even when a woman speaks. The possessive agrees with the word after it, not with the speaker." },
      { t: "type", q: "Traduisez : <b>His wife is a nurse.</b>", a: ["Sa femme est infirmière."], hint: "femme is feminine → sa", exp: "<span class='fr'>Sa femme est infirmière.</span> sa, because femme is feminine." },
      { t: "mc", q: "Ils habitent ___ États-Unis.", o: ["en", "au", "aux"], a: 2, exp: "les États-Unis is plural: <span class='fr'>aux États-Unis</span>." },
      { t: "mc", q: "Je viens ___ Iran.", o: ["de", "d'", "du"], a: 1, exp: "l'Iran starts with a vowel: <span class='fr'>d'Iran</span>." },
      { t: "gaps", q: "Complétez :", text: "J'habite ___ Montréal, ___ Canada, mais je viens ___ Cameroun.", a: [["à"], ["au"], ["du"]], hint: "city / le Canada / le Cameroun", exp: "Gap 1: city: <span class='fr'>à</span>. Gap 2: masculine: <span class='fr'>au</span>. Gap 3: coming from + le: <span class='fr'>du</span>." },
      { t: "type", q: "Traduisez : <b>My sisters live in Morocco.</b>", a: ["Mes sœurs habitent au Maroc."], alt: ["Mes soeurs habitent au Maroc."], hint: "le Maroc → au", exp: "<span class='fr'>Mes sœurs habitent au Maroc.</span>" },
      { t: "order", q: "Construisez : <b>Our children are tall and very kind.</b>", w: ["Nos", "enfants", "sont", "grands", "et", "très", "gentils."], exp: "<span class='fr'>Nos enfants sont grands et très gentils.</span>" },
      { t: "oral", kid: "o4", mode: "cue", title: "Dites-le en français", items: [
        { cue: "My wife is kind.", fr: "Ma femme est gentille." },
        { cue: "My parents are tall.", fr: "Mes parents sont grands." },
        { cue: "Her husband is an engineer.", fr: "Son mari est ingénieur." },
        { cue: "I live in Toronto, in Ontario.", fr: "J'habite à Toronto, en Ontario." },
        { cue: "I come from the Philippines.", fr: "Je viens des Philippines." },
        { cue: "My brother lives in Senegal.", fr: "Mon frère habite au Sénégal." } ] }
    ]
  },
  /* ===================== STAGE 5: LISTENING ===================== */
  {
    id: "s5", part: 2, minutes: 12, title: { tcf: "TCF, compréhension orale : Un appel au centre communautaire", tef: "TEF, compréhension orale : Un appel au centre communautaire" },
    exam: { tcf: "In the TCF listening test each recording plays <b>only once</b>, and the question comes <b>after</b> it. Train for that: press Écouter <b>before</b> you read the questions, listen once, then answer. Listen again only to check, then open the transcript.",
      tef: "In the TEF listening test, phone calls to an office are common. Read the questions first, then listen. Here you may listen again, but try to answer after one or two listens." },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> The listening test (39 questions, 35 minutes) starts with short everyday dialogues and messages on familiar topics. Each recording plays <b>once</b>, then you see the question and choose one answer. This dialogue trains exactly that.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> The listening test (40 questions, 40 minutes) starts with short everyday conversations, then public announcements and phone messages. Each recording plays <b>once</b>, and you read the questions <b>before</b> it starts. This dialogue trains exactly that.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the title and guess the topic (a phone call, a school, a job).</li><li><b>During:</b> listen for names, numbers, places, and <i>ne … pas</i> (it changes the answer).</li><li><b>After:</b> the question appears only now. Answer at once: your first idea is usually right.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the questions and find the key word in each one (<i>où, quel âge, qui</i>, a job, a place).</li><li><b>During:</b> listen only for those answers. Names, numbers and <i>ne … pas</i> matter most.</li><li><b>After:</b> answer at once, then go to the next question. Don't stay on one question.</li></ol></div>" } },
      { t: "listen", id: "d1", title: "Amadou registers for a French class",
        intro: "Amadou phones a community centre in Gatineau. New words: <span class='fr'>un centre communautaire</span> = a community centre, <span class='fr'>un cours</span> = a class, <span class='fr'>alors</span> = so.",
        lines: [
          { who: "La secrétaire", v: "f", fr: "Centre communautaire, bonjour !" },
          { who: "Amadou", v: "m", fr: "Bonjour madame. Je m'appelle Amadou Diop. Je vous appelle pour le cours de français." },
          { who: "La secrétaire", v: "f", fr: "Très bien. Vous venez d'où, monsieur Diop ?" },
          { who: "Amadou", v: "m", fr: "Je suis sénégalais, je viens du Sénégal. J'habite à Gatineau." },
          { who: "La secrétaire", v: "f", fr: "Vous travaillez ?" },
          { who: "Amadou", v: "m", fr: "Oui, je suis chauffeur. Je commence le travail très tôt, alors je préfère le cours du soir." },
          { who: "La secrétaire", v: "f", fr: "Vous êtes marié ?" },
          { who: "Amadou", v: "m", fr: "Oui, et nous avons trois enfants. Ma femme ne travaille pas, elle étudie aussi le français." },
          { who: "La secrétaire", v: "f", fr: "Vous parlez quelles langues ?" },
          { who: "Amadou", v: "m", fr: "Je parle wolof et un peu anglais. Le français, c'est difficile, mais j'adore !" }
        ] },
      { t: "mc", topic: "listening", q: "Amadou appelle pour…", o: ["un cours de français", "un travail", "une maison"], a: 0, exp: "<span class='fr'>Je vous appelle pour le cours de français.</span>" },
      { t: "mc", topic: "listening", q: "Amadou vient d'où ?", o: ["du Sénégal", "du Cameroun", "de Côte d'Ivoire"], a: 0, exp: "<span class='fr'>Je suis sénégalais, je viens du Sénégal.</span>" },
      { t: "mc", topic: "listening", q: "Qu'est-ce qu'il fait dans la vie ?", o: ["Il est chauffeur.", "Il est étudiant.", "Il ne travaille pas."], a: 0, exp: "<span class='fr'>Je suis chauffeur.</span>" },
      { t: "mc", topic: "listening", q: "Pourquoi il préfère le cours du soir ?", o: ["Il commence le travail très tôt.", "Il se couche tard.", "Sa femme travaille le matin."], a: 0, exp: "<span class='fr'>Je commence le travail très tôt, alors je préfère le cours du soir.</span> alors = so." },
      { t: "mc", topic: "listening", q: "Amadou a…", o: ["deux enfants", "trois enfants", "pas d'enfants"], a: 1, exp: "<span class='fr'>Nous avons trois enfants.</span>" },
      { t: "mc", topic: "listening", q: "Vrai ou faux : sa femme travaille.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>Ma femme ne travaille pas, elle étudie aussi le français.</span>" },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Je préfère le cours du soir.'>Écouter</button>", a: ["Je préfère le cours du soir."], hint: "préférer with je", exp: "<span class='fr'>Je préfère le cours du soir.</span> è in préfère." },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Nous avons trois enfants.'>Écouter</button>", a: ["Nous avons trois enfants."], alt: ["Nous avons 3 enfants."], hint: "nous + avoir", exp: "<span class='fr'>Nous avons trois enfants.</span> Two liaisons: <span class='ipa'>/nu.za.vɔ̃/</span>, <span class='ipa'>/tʁwa.zɑ̃.fɑ̃/</span>." },
      { t: "oral", kid: "o5", mode: "shadow", title: "Écho et shadowing sur le dialogue", line: "d1" }
    ]
  },
  /* ===================== STAGE 6: TCF TASK 1 ===================== */
  {
    id: "s6", exam_only: "tcf", part: 2, minutes: 22, tcf: true, title: "TCF, tâches 1 et 2 : tout ensemble",
    exam: "Task 1 lasts about 2 minutes. A student who can talk for 30 to 40 seconds about themselves, their family and their day, without stopping, makes an excellent first impression.",
    blocks: [
      { t: "teach", html: `
<h4>Une réponse complète en trois parties</h4>
<div class="rule">1. <b>Who you are:</b> name, origin, age, job. 2. <b>Your family and where you live.</b> 3. <b>Your day.</b> Link the parts with <span class="fr">et</span>, <span class="fr">mais</span>, <span class="fr">alors</span>, and add one negative.</div>
<div class="model"><span class="fr">Je m'appelle Lucia, je suis colombienne et j'ai trente-deux ans. Je suis infirmière à Calgary. Je suis mariée et nous avons deux enfants. Ils sont petits et très actifs ! Le matin, je me lève tôt, je me douche et je commence le travail. Le soir, je cuisine et j'étudie le français. Je ne regarde pas la télé.</span></div>
<div class="tcf">If the examiner stops you after one part and asks a new question, that is normal: answer it, and add one detail.</div>
`},
      { t: "teach", kid: "st1", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1.</b> Answer every question in <b>two sentences</b>: the answer, then one detail. Never one word. If you need a second, say <span class=\"fr\">Alors…</span> (so…) and go on. If you don't understand: <span class=\"fr\">Pardon ? Vous pouvez répéter, s'il vous plaît ?</span></div><div class=\"rule\"><b>Modèle à réutiliser</b> (change the words in … for your own):<ul style=\"margin:4px 0\"><li><span class=\"fr\">Je m'appelle …, je viens de …</span></li><li><span class=\"fr\">J'habite à … avec …</span></li><li><span class=\"fr\">Le matin, je …, le soir, je …</span></li><li><span class=\"fr\">Je ne … pas …</span></li></ul></div>" },
      { t: "mc", topic: "review", q: "<span class='fr'>Présentez-vous.</span> Which answer shows the most French?", o: ["Lucia. Colombie. Infirmière.", "Je m'appelle Lucia, je suis colombienne. Je suis infirmière et je travaille à Calgary.", "Je suis Lucia, je suis trente-deux ans."], a: 1, exp: "Full sentences, linked with et. The third has a mistake: age uses avoir." },
      { t: "mc", topic: "review", q: "<span class='fr'>Vous avez des enfants ?</span> You don't. Best answer:", o: ["Non.", "Non, je n'ai pas d'enfants, mais j'ai deux frères.", "Non, je n'ai pas des enfants."], a: 1, exp: "Correct negative plus a detail with mais." },
      { t: "type", topic: "review", q: "Répondez (you are 27, an engineer) : <span class='fr'>Quel âge avez-vous et qu'est-ce que vous faites dans la vie ?</span>", a: ["J'ai vingt-sept ans et je suis ingénieur."], alt: ["J'ai 27 ans et je suis ingénieur.", "J'ai vingt-sept ans et je suis ingénieure.", "J'ai 27 ans et je suis ingénieure."], hint: "avoir for age, être for the job", exp: "<span class='fr'>J'ai vingt-sept ans et je suis ingénieur.</span>" },
      { t: "order", topic: "review", q: "Construisez : <b>I live in Ottawa, but I work in Gatineau.</b>", w: ["J'habite", "à", "Ottawa,", "mais", "je", "travaille", "à", "Gatineau."], exp: "<span class='fr'>J'habite à Ottawa, mais je travaille à Gatineau.</span>" },
      { t: "oral", kid: "o6", mode: "talk", title: "Votre présentation complète, 3 fois", prompt: "Présentez-vous : qui vous êtes, votre famille, votre journée.", rounds: [75, 60, 45], check: "Three parts? One sentence with mais? One negative? Endings right (je me lève, nous avons)? Fix one thing and go again, faster.", model: "Je m'appelle Lucia, je suis colombienne et j'ai trente-deux ans. Je suis infirmière. Je suis mariée et nous avons deux enfants. Le matin, je me lève tôt. Le soir, je cuisine et j'étudie le français." },
      { t: "teach", kid: "t2", html: "<h4>TCF, tâche 2 : poser des questions</h4><div class=\"info\"><b>The real Task 2.</b> It lasts 5 min 30: 2 minutes to prepare, then about 3 min 30 of conversation. The examiner plays a role in an everyday situation, and <b>you</b> ask the questions to get information. Here is an easy A1 version, with only the French you know.</div><div class=\"advert\"><p><b>Sujet</b></p><p><span class=\"fr\">Vous voulez apprendre le français au centre communautaire.</span> <span class=\"fr\">Vous parlez avec la secrétaire.</span> <span class=\"fr\">Posez des questions sur le cours.</span></p></div><p class=\"small\">vous voulez apprendre = you want to learn, le cours = the class.</p><div class=\"rule\"><table><tr><th>You want to know…</th><th>You ask</th></tr><tr><td>if the class is in the evening</td><td><span class=\"fr\">Le cours est le soir ?</span></td></tr><tr><td>how many students there are</td><td><span class=\"fr\">Les étudiants sont combien ?</span></td></tr><tr><td>the students' nationalities</td><td><span class=\"fr\">Les étudiants sont de quelle nationalité ?</span></td></tr><tr><td>what the teacher is like</td><td><span class=\"fr\">Le professeur est comment ?</span></td></tr><tr><td>if there are classes at the weekend</td><td><span class=\"fr\">Il y a des cours le week-end ?</span></td></tr></table></div><div class=\"tcf\">In Task 2 the examiner answers briefly. Listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Oui.</span>, then ask the next question. Students lose points when they stop after two questions.</div>" },
      { t: "teach", kid: "st2", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 2.</b><ol style=\"margin:4px 0\"><li>In the 2 minutes of preparation, write <b>one key word per question</b> (tôt, le soir, combien…), not full sentences.</li><li>Start with <span class=\"fr\">Bonjour madame / monsieur !</span>, then ask one question at a time with <span class=\"fr\">vous</span>.</li><li>Listen to the answer, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then go to your next key word.</li></ol></div>" },
      { t: "mc", kid: "t2b", topic: "questions", q: "In TCF Task 2, you mainly…", o: ["ask the examiner questions to get information", "answer questions about yourself", "read a text out loud"], a: 0, exp: "Task 2 = <b>you</b> ask. The examiner plays a role and answers. Task 1 is the part where you answer about yourself." },
      { t: "type", kid: "t2c", topic: "questions", q: "Demandez : <b>What is the teacher like?</b>", a: ["Le professeur est comment ?"], alt: ["Comment est le professeur ?"], hint: "le professeur est + comment", exp: "<span class='fr'>Le professeur est comment ?</span> comment = what like / how." },
      { t: "type", kid: "t2d", topic: "questions", q: "Demandez : <b>Are there classes at the weekend?</b>", a: ["Il y a des cours le week-end ?"], alt: ["Est-ce qu'il y a des cours le week-end ?"], hint: "il y a des …", exp: "<span class='fr'>Il y a des cours le week-end ?</span> il y a + des for several things." },
      { t: "oral", kid: "t2o", mode: "talk", title: "Tâche 2 : vos questions, 3 fois", prompt: "Préparez vos questions (2 minutes), puis posez cinq questions à la secrétaire sur le cours de français.", rounds: [90, 70, 50], check: "Did you use <i>vous</i> in every question? Did your voice go up at the end? Did you ask at least five questions without stopping?", model: "Bonjour madame ! Le cours est le soir ? Les étudiants sont combien ? Les étudiants sont de quelle nationalité ? Le professeur est comment ? Il y a des cours le week-end ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 6 (TEF): SECTION A ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 14, tcf: true, title: "TEF, section A : appeler pour un échange linguistique",
    exam: "In Section A you have 5 minutes to obtain information. With what you know after three lessons, you can already ask about ten good questions. Today you chain them without stopping.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Échange linguistique : je parle espagnol, j'apprends le français.</span> <span class="fr">Appelez Diego.</span></p></div>
<p class="small">un échange linguistique = a language exchange, j'apprends = I'm learning.</p>
<h4>Vos questions, dans l'ordre</h4>
<div class="rule"><span class="fr">Bonjour, je vous appelle pour l'annonce.</span><br>
About him: <span class="fr">Vous venez d'où ?</span> <span class="fr">Vous habitez où ?</span> <span class="fr">Vous travaillez ou vous étudiez ?</span> <span class="fr">Vous parlez quelles langues ?</span><br>
About his habits: <span class="fr">Vous vous levez tôt ?</span> <span class="fr">Vous préférez le matin ou le soir ?</span> <span class="fr">Vous êtes libre le week-end ?</span> (libre = free)</div>
<div class="tcf">Use his answers: <span class="fr">Je travaille le soir.</span> → <span class="fr">Alors vous préférez le matin ?</span></div>
`},
      { t: "teach", kid: "sta", html: "<div class=\"tcf\"><b>Stratégie TEF, section A.</b><ol style=\"margin:4px 0\"><li>Read the ad and plan <b>one question per piece of information</b> in it.</li><li>Ask one short question, listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then ask the next one.</li><li>Aim for about 10 questions in the 5 minutes. Never stop after two.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li>To start: <span class=\"fr\">Bonjour madame / monsieur, je vous appelle pour l'annonce.</span></li><li>To ask: <span class=\"fr\">Vous … ?</span> / <span class=\"fr\">Est-ce que … ?</span></li><li>To finish: <span class=\"fr\">Merci beaucoup, au revoir !</span></li></ul></div>" },
      { t: "mc", topic: "questions", q: "Diego says <span class='fr'>Je viens de Colombie.</span> The best next question:", o: ["Vous habitez où ?", "Vous venez d'où ?", "Tu viens d'où ?"], a: 0, exp: "He already said where he comes from: ask a new detail." },
      { t: "type", topic: "questions", q: "Demandez (avec vous) : <b>Do you work or do you study?</b>", a: ["Vous travaillez ou vous étudiez ?"], alt: ["Est-ce que vous travaillez ou vous étudiez ?"], hint: "vous …ez ou vous …ez", exp: "<span class='fr'>Vous travaillez ou vous étudiez ?</span>" },
      { t: "type", topic: "questions", q: "Demandez (avec vous) : <b>Do you prefer the morning or the evening?</b>", a: ["Vous préférez le matin ou le soir ?"], alt: ["Est-ce que vous préférez le matin ou le soir ?"], hint: "vous préférez, no è", exp: "<span class='fr'>Vous préférez le matin ou le soir ?</span>" },
      { t: "order", topic: "questions", q: "Construisez : <b>Hello, I'm calling about the advert. Where do you live?</b>", w: ["Bonjour,", "je", "vous", "appelle", "pour", "l'annonce.", "Vous", "habitez", "où ?"], exp: "Polite start, then the first question." },
      { t: "oral", kid: "o6e", mode: "talk", title: "Votre appel, 3 fois", prompt: "Vous appelez Diego : dites bonjour, puis posez six questions.", rounds: [75, 60, 45], check: "vous in every question? <i>vous vous levez</i> with two vous? Voice going up? Did you use one answer to ask the next question?", model: "Bonjour, je vous appelle pour l'annonce. Vous venez d'où ? Vous habitez où ? Vous travaillez ou vous étudiez ? Vous parlez quelles langues ? Vous vous levez tôt ? Vous préférez le matin ou le soir ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 7: READING ===================== */
  {
    id: "s7", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : Le profil de Kiran", tef: "TEF, compréhension écrite : Le profil de Kiran" },
    exam: { tcf: "Short profiles and messages open the TCF reading test. Read the questions first, then find the sentence that answers each one.", tef: "Short profiles and messages open the TEF reading test. Read the questions first, then find the sentence that answers each one." },
    blocks: [
      { t: "teach", html: `
<p>Lisez le profil de Kiran sur un site d'échange linguistique.</p><div class="tip">Nouveaux mots : <span class="fr">un profil</span> = a profile, <span class="fr">cherche</span> = is looking for (Lesson 3), <span class="fr">pour parler</span> = to speak.</div>
<div class="reading">
<p><span class="fr">Bonjour ! Je m'appelle Kiran, je suis indienne et j'ai vingt-neuf ans.</span> <span class="fr">J'habite à Vancouver, en Colombie-Britannique.</span></p>
<p><span class="fr">Je suis ingénieure dans une grande entreprise.</span> <span class="fr">Je commence le travail tôt, alors je me lève tôt et je me couche tôt.</span></p>
<p><span class="fr">Je ne suis pas mariée, mais j'ai un chien !</span> <span class="fr">Mes parents habitent en Inde, à Delhi. Ils sont très gentils, mais ils ne parlent pas français.</span></p>
<p><span class="fr">Je parle hindi et anglais. Je cherche un partenaire pour parler français le week-end.</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "Kiran habite où ?", o: ["en Inde", "à Vancouver", "à Delhi"], a: 1, exp: "<span class='fr'>J'habite à Vancouver, en Colombie-Britannique.</span> Her parents live in Delhi." },
      { t: "mc", topic: "reading", q: "Qu'est-ce qu'elle fait dans la vie ?", o: ["Elle est étudiante.", "Elle est ingénieure.", "Elle est infirmière."], a: 1, exp: "<span class='fr'>Je suis ingénieure dans une grande entreprise.</span>" },
      { t: "mc", topic: "reading", q: "Pourquoi elle se couche tôt ?", o: ["Elle commence le travail tôt.", "Elle est fatiguée.", "Elle n'aime pas la télé."], a: 0, exp: "<span class='fr'>Je commence le travail tôt, alors je me lève tôt et je me couche tôt.</span>" },
      { t: "mc", topic: "reading", q: "Vrai ou faux : Kiran est mariée.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>Je ne suis pas mariée, mais j'ai un chien !</span>" },
      { t: "mc", topic: "reading", q: "Ses parents…", o: ["habitent au Canada", "ne parlent pas français", "sont ingénieurs"], a: 1, exp: "<span class='fr'>Ils sont très gentils, mais ils ne parlent pas français.</span>" },
      { t: "type", topic: "reading", q: "Imaginez que vous êtes Kiran (relisez son profil). Répondez à sa place : <span class='fr'>Vous parlez quelles langues ?</span>", a: ["Je parle hindi et anglais."], alt: ["Je parle hindi et anglais, et j'apprends le français."], hint: "je parle … et …", exp: "<span class='fr'>Je parle hindi et anglais.</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s7d", part: 2, minutes: 7, title: { tcf: "TCF, compréhension écrite : une petite annonce", tef: "TEF, compréhension écrite : un avis" },
    exam: { tcf: "The TCF reading test (39 questions, 60 minutes) starts with very simple messages and short letters, then ads, menus and timetables. For each question, one answer is correct.", tef: "The TEF reading test (40 questions, 60 minutes) starts with everyday documents (flyers, notices, small ads), then a text with gaps. Read the questions first, then find the answer in the document." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez la petite annonce.</p><div class=\"info\"><b>Format TCF.</b> After the first messages, the reading test moves to ads like this one.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">une petite annonce</span> = a small ad, <span class=\"fr\">appelez</span> = call.</div><div class=\"reading\"><p><b>Petite annonce</b></p><p><span class=\"fr\">Cherche baby-sitter, le soir, à Halifax.</span> <span class=\"fr\">Nous avons deux enfants : ils ont quatre et sept ans.</span> <span class=\"fr\">Ils sont très gentils !</span> <span class=\"fr\">Vous parlez français et anglais ?</span> <span class=\"fr\">Appelez Fatou.</span></p></div>", tef: "<p>Lisez l'avis.</p><div class=\"info\"><b>Format TEF.</b> Questions 1 to 7 of the reading test are everyday documents like this notice.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">un avis</span> = a notice, <span class=\"fr\">fermé</span> = closed.</div><div class=\"reading\"><p><b>Avis</b></p><p><span class=\"fr\">Centre communautaire de Gatineau</span></p><p><span class=\"fr\">Le cours de français est le soir.</span> <span class=\"fr\">Le week-end, le centre est fermé.</span> <span class=\"fr\">Le professeur s'appelle Marc. Il est très gentil.</span></p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Read the <b>question</b> first.</li><li>Find its key word in the text: a name, a number, a place, a job.</li><li>Read only that sentence again, then choose. You don't need to understand every word.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Look at the <b>type</b> of document (ad, notice, poster, message): it tells you what it is for.</li><li>Read the question, find its key word in the document, read that sentence again.</li><li>For a gap: look at the word just <b>before</b> it (<i>je, nous, un, la</i>). It tells you the form.</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "La famille cherche…", o: ["une baby-sitter le soir", "un professeur", "une colocation"], a: 0, exp: "<span class='fr'>Cherche baby-sitter, le soir.</span>" },
      { t: "mc", kid: "d2", exam: "tcf", topic: "reading", q: "Les enfants ont…", o: ["quatre et sept ans", "six et neuf ans", "quatorze ans"], a: 0, exp: "<span class='fr'>ils ont quatre et sept ans</span>" },
      { t: "mc", kid: "d3", exam: "tcf", topic: "reading", q: "La famille habite…", o: ["à Halifax", "à Ottawa", "à Montréal"], a: 0, exp: "<span class='fr'>Cherche baby-sitter, le soir, à Halifax.</span>" },
      { t: "mc", kid: "e1", exam: "tef", topic: "reading", q: "Le cours de français est…", o: ["le soir", "le matin", "le week-end"], a: 0, exp: "<span class='fr'>Le cours de français est le soir.</span>" },
      { t: "mc", kid: "e2", exam: "tef", topic: "reading", q: "Vrai ou faux : le week-end, le centre est fermé.", o: ["Vrai", "Faux"], a: 0, exp: "Vrai: <span class='fr'>Le week-end, le centre est fermé.</span> fermé = closed." },
      { t: "mc", kid: "e3", exam: "tef", topic: "reading", q: "Le professeur s'appelle…", o: ["Marc", "Amadou", "Kiran"], a: 0, exp: "<span class='fr'>Le professeur s'appelle Marc.</span>" }
    ]
  },
  /* ===================== STAGE 8: MINI EXAM ===================== */
  {
    id: "s8", part: 2, minutes: 15, title: "Mini-examen : bilan des leçons 1 à 3",
    blocks: [
      { t: "teach", html: `<p>Your first mini exam, in 4 skills: <b>listening</b>, <b>reading</b>, grammar in context, and a short <b>writing</b> task in the extra work. No hints this time if you can avoid them: your first answer counts.</p>` },
      { t: "mc", topic: "review", q: "Écoute. <button class='play' data-say='Elles sont mariées et elles ont des enfants.'>Écouter</button> Les femmes…", o: ["sont mariées, avec des enfants", "ne sont pas mariées", "n'ont pas d'enfants"], a: 0, exp: "<span class='fr'>Elles sont mariées et elles ont des enfants.</span> s sound = sont, z sound = ont." },
      { t: "mc", topic: "review", q: "Écoute. <button class='play' data-say='Je ne me lève pas tôt le week-end.'>Écouter</button> Le week-end, il…", o: ["se lève tôt", "ne se lève pas tôt", "ne travaille pas"], a: 1, exp: "<span class='fr'>Je ne me lève pas tôt le week-end.</span>" },
      { t: "mc", topic: "review", q: "Écoute. <button class='play' data-say='Nous habitons aux Philippines.'>Écouter</button> Ils habitent…", o: ["en France", "aux Philippines", "au Canada"], a: 1, exp: "<span class='fr'>Nous habitons aux Philippines.</span>" },
      { t: "mc", topic: "review", q: "Lecture. <span class='fr'>Cherche colocataire calme. Nous ne mangeons pas ensemble.</span> Les colocataires…", o: ["mangent ensemble", "ne mangent pas ensemble", "cherchent un ami drôle"], a: 1, exp: "<span class='fr'>Nous ne mangeons pas ensemble.</span>" },
      { t: "mc", topic: "review", q: "Lecture. <span class='fr'>Mes enfants sont grands : ils ont dix-huit et vingt ans.</span> Les enfants ont…", o: ["8 et 12 ans", "18 et 20 ans", "16 et 19 ans"], a: 1, exp: "dix-huit = 18, vingt = 20." },
      { t: "gaps", topic: "review", q: "Complétez le message :", text: "Bonjour ! Je ___ (s'appeler) Rosa. Je ___ (être) mexicaine et j'___ (habiter) à Québec. Le matin, je me ___ (lever) tôt.", a: [["m'appelle"], ["suis"], ["habite"], ["lève"]], hint: "four verbs with je", exp: "Gap 1: <span class='fr'>je m'appelle</span>. Gap 2: <span class='fr'>je suis</span>. Gap 3: <span class='fr'>j'habite</span>. Gap 4: <span class='fr'>je me lève</span>." },
      { t: "gaps", topic: "review", q: "Complétez :", text: "Nous ___ (manger) avec ___ (our) parents et nous ___ (préférer) le thé.", a: [["mangeons"], ["nos"], ["préférons"]], hint: "ge / our + plural / no è with nous", exp: "Gap 1: <span class='fr'>mangeons</span>. Gap 2: <span class='fr'>nos</span> parents. Gap 3: <span class='fr'>préférons</span>." },
      { t: "type", topic: "review", q: "Traduisez : <b>My sister is 15 and she is very sporty.</b>", a: ["Ma sœur a quinze ans et elle est très sportive."], alt: ["Ma soeur a quinze ans et elle est très sportive.", "Ma sœur a 15 ans et elle est très sportive.", "Ma soeur a 15 ans et elle est très sportive."], hint: "avoir for age; sportive", exp: "<span class='fr'>Ma sœur a quinze ans et elle est très sportive.</span>" },
      { t: "type", topic: "review", q: "Traduisez : <b>We don't live in France, we live in Canada.</b>", a: ["Nous n'habitons pas en France, nous habitons au Canada."], alt: ["On n'habite pas en France, on habite au Canada."], hint: "n' before habitons; en France / au Canada", exp: "<span class='fr'>Nous n'habitons pas en France, nous habitons au Canada.</span>" },
      { t: "type", topic: "review", q: "Demandez (avec vous) : <b>Are you married?</b> (to a woman)", a: ["Vous êtes mariée ?"], alt: ["Est-ce que vous êtes mariée ?", "Êtes-vous mariée ?"], hint: "feminine", exp: "<span class='fr'>Vous êtes mariée ?</span>" },
      { t: "mc", topic: "review", q: "Trouvez l'erreur : <i>Mes amies sont gentils.</i>", o: ["Mes amies sont gentilles.", "Mes amies sont gentil.", "Mes amies est gentilles."], a: 0, exp: "amies (women): <span class='fr'>gentilles</span>." },
      { t: "mc", topic: "review", q: "Trouvez l'erreur : <i>Il habite en Mexique.</i>", o: ["Il habite au Mexique.", "Il habite à Mexique.", "Il habite aux Mexique."], a: 0, exp: "le Mexique is masculine: <span class='fr'>au Mexique</span>." },
      { t: "mc", topic: "review", q: "Trouvez l'erreur : <i>Nous se levons tôt.</i>", o: ["Nous nous levons tôt.", "Nous nous lèvons tôt.", "Nous levons nous tôt."], a: 0, exp: "nous… nous, and no è with nous." }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 40, homework: true, title: "Travail supplémentaire",
    exam: "Do it today or tomorrow. The speaking drills are the most important part: say everything out loud.",
    blocks: [
      { t: "teach", html: `
<p>Your extra work has four parts, about 40 minutes:</p>
<ol><li><b>Extra drills</b> on the points you found hardest (12 questions).</li>
<li><b>Writing:</b> your full presentation, with an automatic check.</li>
<li><b>Speaking:</b> two exam questions, recorded.</li>
<li><b>Quick answers out loud</b> on all three lessons.</li></ol>
<h4>Part 1: extra drills</h4>`},
      { t: "type", topic: "etre", q: "Écrivez la forme : <b>être · vous</b>", a: ["êtes"], alt: ["vous êtes"], hint: "ê", exp: "<span class='fr'>vous êtes</span>" },
      { t: "type", topic: "etre", q: "Écrivez la forme : <b>avoir · nous</b>", a: ["avons"], alt: ["nous avons"], hint: "-ons", exp: "<span class='fr'>nous avons</span>" },
      { t: "type", topic: "erverbs", q: "Écrivez la forme : <b>travailler · ils</b>", a: ["travaillent"], alt: ["ils travaillent"], hint: "-ent", exp: "<span class='fr'>ils travaillent</span>" },
      { t: "type", topic: "erverbs", q: "Écrivez la forme : <b>voyager · nous</b>", a: ["voyageons"], alt: ["nous voyageons"], hint: "ge", exp: "<span class='fr'>nous voyageons</span>" },
      { t: "type", topic: "erverbs", q: "Écrivez la forme : <b>acheter · ils</b>", a: ["achètent"], alt: ["ils achètent"], hint: "è", exp: "<span class='fr'>ils achètent</span>" },
      { t: "type", topic: "pronominal", q: "Écrivez avec le petit mot : <b>se reposer · elle</b>", a: ["elle se repose"], hint: "se", exp: "<span class='fr'>elle se repose</span>" },
      { t: "mc", topic: "negation", q: "Mettez à la forme négative : <span class='fr'>Il a des frères.</span>", o: ["Il n'a pas de frères.", "Il n'a pas des frères.", "Il ne a pas de frères."], a: 0, exp: "<span class='fr'>Il n'a pas de frères.</span>" },
      { t: "mc", topic: "possessives", q: "___ amie (my friend, a woman)", o: ["ma", "mon"], a: 1, exp: "Before a vowel: <span class='fr'>mon amie</span>." },
      { t: "mc", topic: "places", q: "Je viens ___ Philippines.", o: ["de", "du", "des"], a: 2, exp: "les Philippines: <span class='fr'>des Philippines</span>." },
      { t: "gaps", topic: "adjectives", q: "Complétez :", text: "Mes cousines sont ___ (beau) et mes cousins sont ___ (beau).", a: [["belles"], ["beaux"]], hint: "belle + s / -eaux", exp: "Gap 1: <span class='fr'>belles</span>. Gap 2: <span class='fr'>beaux</span>." },
      { t: "type", topic: "pronominal", q: "Traduisez : <b>Do you (tu) go to bed late?</b>", a: ["Tu te couches tard ?"], alt: ["Est-ce que tu te couches tard ?"], hint: "tu te …es", exp: "<span class='fr'>Tu te couches tard ?</span>" },
      { t: "order", topic: "review", q: "Construisez : <b>My parents are called Ravi and Meena and they live in India.</b>", w: ["Mes", "parents", "s'appellent", "Ravi", "et", "Meena", "et", "ils", "habitent", "en", "Inde."], exp: "<span class='fr'>s'appellent</span> with ll, <span class='fr'>en Inde</span>." },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1 (écrit).</b><ol style=\"margin:4px 0\"><li>Start with <span class=\"fr\">Bonjour</span> + the name (to a friend: <span class=\"fr\">Salut</span>).</li><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>End with <span class=\"fr\">Au revoir,</span> + your name.</li><li>Check: verb endings, accents, <span class=\"fr\">ne … pas</span>, then count the words.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF (écrit).</b><ol style=\"margin:4px 0\"><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>Use short, correct sentences: the examiner counts mistakes, not long words.</li><li>Check: verb endings, accents, <span class=\"fr\">ne … pas</span>, then count the words.</li></ol></div>" } },
      { t: "write", id: "w1", title: "Your full presentation",
        prompt: { tcf: "<b>TCF, tâche 1 (version A1).</b> In the exam, Task 1 is a short message to a friend, a neighbour or a colleague, where you describe or give information. Write <b>60 to 90 words</b>: who you are, your family and where you live, and your day. Use only French from Lessons 1 to 3.", tef: "<b>TEF, section A (the base).</b> In the exam you continue a short news article; that needs the past tense, which comes later in Level 1. Here you train the base of every TEF text: short, correct sentences. Write <b>60 to 90 words</b>: who you are, your family and where you live, and your day. Use only French from Lessons 1 to 3." },
        checklist: ["Your name, origin and age (je m'appelle, je viens de, j'ai … ans)", "Where you live (à + city and au / en / aux)", "Your family with mon / ma / mes", "Your day with at least two verbs like je me lève", "One negative sentence and one sentence with mais"],
        checks: [
          function(t){ return / (je m'appelle|je suis) /.test(t) && / j'ai [a-z-]+ ans /.test(t); },
          function(t){ return / (j'habite|nous habitons) à [a-zà-ÿ-]+/.test(t); },
          function(t){ var m=t.match(/ (mon|ma|mes) [a-zà-ÿ-]+/g); return !!m && m.length>=2; },
          function(t){ var m=t.match(/ (me|nous nous) [a-zà-ÿ]+| m'[a-zà-ÿ]+/g); return !!m && m.length>=3; },
          function(t){ return / mais /.test(t) && / (ne [a-zà-ÿ']+( [a-zà-ÿ']+)? pas|n'[a-zà-ÿ]+ pas) /.test(t); }
        ],
        min: 60, max: 90,
        model: "Je m'appelle Amina, je viens du Maroc et j'ai trente ans. J'habite à Montréal, au Québec. Je suis mariée. Mon mari s'appelle Karim, il est chauffeur. Nous avons une fille. Mes parents habitent au Maroc. Le matin, je me lève tôt, je me douche et je m'habille. Ensuite, je commence le travail. Le soir, je cuisine, mais je ne regarde pas la télé. Enfin, je me couche." },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: quick answers out loud</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : les leçons 1 à 3", items: [
        { cue: "Good evening, madam.", fr: "Bonsoir madame." },
        { cue: "I'm Colombian (a woman).", fr: "Je suis colombienne." },
        { cue: "I'm 19 years old.", fr: "J'ai dix-neuf ans." },
        { cue: "I live in Laval, in Québec.", fr: "J'habite à Laval, au Québec." },
        { cue: "We have two daughters.", fr: "Nous avons deux filles." },
        { cue: "My parents don't speak French.", fr: "Mes parents ne parlent pas français." },
        { cue: "I get up early and I go to bed late.", fr: "Je me lève tôt et je me couche tard." },
        { cue: "My children are small and very active.", fr: "Mes enfants sont petits et très actifs." } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 25,
      how: "Press <b>Écouter</b>, then <b>Enregistrer</b> and answer with the truth about you, in full sentences.",
      questions: [
        { q: "Vous êtes de quelle nationalité ?", en: "Nationality, then where you come from.", model: "Je suis nigériane, je viens du Nigeria." },
        { q: "Vous habitez avec qui ?", en: "With whom do you live? Start with J'habite avec…", model: "J'habite avec mon mari et nos deux enfants." },
        { q: "Vous vous levez tôt ?", en: "Yes or no, with je me lève.", model: "Oui, je me lève tôt, je commence le travail tôt. / Non, je ne me lève pas tôt." },
        { q: "Vos amis sont comment ?", en: "Two plural adjectives.", model: "Mes amis sont drôles et très gentils." }
      ],
      check: "Did you use the right verb (être for nationality, avoir for children)? <i>je me lève</i> with me? Plural adjectives with s in your head? Record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : répondez à 3 questions",
      seconds: 45,
      questions: [
        { q: "Présentez-vous.", en: "Introduce yourself.", model: "Je m'appelle Lucia, je suis colombienne et j'ai trente-deux ans. Je suis infirmière à Calgary." },
        { q: "Parlez-moi de votre famille.", en: "Tell me about your family.", model: "Je suis mariée et nous avons deux enfants. Ils sont petits et très actifs. Mes parents habitent en Colombie." },
        { q: "Parlez-moi de votre journée.", en: "Tell me about your day.", model: "Le matin, je me lève tôt, je me douche et je commence le travail. Le soir, je cuisine et j'étudie le français." }
      ],
      check: "Full sentences? être and avoir in the right places? Order words in your day? One negative somewhere?"
    },
      tef: {
      title: "Simulation d'examen : posez la bonne question",
      seconds: 20,
      questions: [
        { q: "Je viens de Colombie.", en: "You phone Diego about the language exchange. This is his answer. Start politely and ask the question that gets it.", model: "Bonjour, je vous appelle pour l'annonce. Vous venez d'où ?" },
        { q: "J'habite à Montréal.", en: "This is his answer. Ask the question that gets it.", model: "Vous habitez où ?" },
        { q: "Non, je ne me lève pas tôt.", en: "This is his answer. Ask the yes/no question that gets it.", model: "Vous vous levez tôt ?" },
        { q: "Je préfère le soir.", en: "This is his answer. Ask the question that gets it.", model: "Vous préférez le matin ou le soir ?" }
      ],
      check: "vous every time? <i>vous vous levez</i>? <i>vous préférez</i> without è? Voice going up?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 1 minute chacune",
      seconds: 60,
      questions: [
        { q: "Présentez-vous et parlez-moi de votre famille.", en: "Introduce yourself and your family.", model: "Je m'appelle Amina, je viens du Maroc et j'ai trente ans. Je suis mariée, mon mari s'appelle Karim. Nous avons une fille. Mes parents habitent au Maroc." },
        { q: "Qu'est-ce que vous faites le week-end ?", en: "What do you do on the weekend?", model: "Le week-end, je ne travaille pas. Je me lève tard et je me repose. Ensuite, je me promène avec ma famille et le soir, nous mangeons ensemble." }
      ],
      check: "Speak for the full minute. Listen back: silent -ent endings? z in <i>nous avons</i>? Open è in <i>je me lève</i>?"
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  etre: { label: "être et avoir", rule: "être: je suis, tu es, il est, nous sommes, vous êtes, ils sont. avoir: j'ai, tu as, il a, nous avons, vous avez, ils ont. Age and things you have: avoir. Job, nationality, situation: être.", items: [
    { t: "mc", q: "<span class='fr'>Ils ___ ingénieurs.</span>", o: ["sont", "ont"], a: 0, exp: "A job uses être: <span class='fr'>ils sont</span>." },
    { t: "mc", q: "<span class='fr'>Tu ___ quel âge ?</span>", o: ["es", "as"], a: 1, exp: "Age uses avoir: <span class='fr'>tu as</span>." },
    { t: "type", q: "Écrivez la forme : <b>être · nous</b>", a: ["sommes"], alt: ["nous sommes"], hint: "nous s…", exp: "<span class='fr'>nous sommes</span>" },
    { t: "type", q: "Traduisez : <b>She is 40 years old.</b>", a: ["Elle a quarante ans."], alt: ["Elle a 40 ans."], hint: "avoir", exp: "<span class='fr'>Elle a quarante ans.</span>" } ] },
  questions: { label: "Questions et négation", rule: "Questions: voice going up, est-ce que, or inversion. ne … pas around the verb; un / une / des → de after a negative.", items: [
    { t: "type", q: "Faites une question avec est-ce que : <span class='fr'>Tu habites à Paris.</span>", a: ["Est-ce que tu habites à Paris ?"], hint: "est-ce que + sentence", exp: "<span class='fr'>Est-ce que tu habites à Paris ?</span>" },
    { t: "mc", q: "Mettez à la forme négative : <span class='fr'>J'ai un chien.</span>", o: ["Je n'ai pas de chien.", "Je n'ai pas un chien."], a: 0, exp: "un → de: <span class='fr'>Je n'ai pas de chien.</span>" },
    { t: "type", q: "Mettez à la forme négative : <span class='fr'>Elle parle anglais.</span>", a: ["Elle ne parle pas anglais."], hint: "ne … pas", exp: "<span class='fr'>Elle ne parle pas anglais.</span>" },
    { t: "type", q: "Demandez (avec vous) : <b>Where do you live?</b>", a: ["Vous habitez où ?"], alt: ["Où habitez-vous ?", "Où est-ce que vous habitez ?"], hint: "vous habitez + où", exp: "<span class='fr'>Vous habitez où ?</span>" } ] },
  negation: { label: "La négation", rule: "ne before the verb, pas after it; n' before a vowel. Pronominal verbs: ne + small word + verb + pas. un / une / des → de.", items: [
    { t: "type", q: "Mettez à la forme négative : <span class='fr'>Je me repose.</span>", a: ["Je ne me repose pas."], hint: "ne me … pas", exp: "<span class='fr'>Je ne me repose pas.</span>" },
    { t: "mc", q: "<span class='fr'>Nous n'avons pas ___ voiture.</span>", o: ["de", "une", "la"], a: 0, exp: "<span class='fr'>pas de voiture</span>" },
    { t: "type", q: "Mettez à la forme négative : <span class='fr'>Il habite à Toronto.</span>", a: ["Il n'habite pas à Toronto."], hint: "n' before the silent h", exp: "<span class='fr'>Il n'habite pas à Toronto.</span>" },
    { t: "mc", q: "Which is correct?", o: ["Je ne suis pas marié.", "Je suis ne pas marié."], a: 0, exp: "ne … pas around suis." } ] },
  erverbs: { label: "Les verbes en -er", rule: "je -e, tu -es, il -e, nous -ons, vous -ez, ils -ent. Only nous changes: mangeons, commençons. The boot changes: j'achète, je préfère, j'appelle.", items: [
    { t: "type", q: "Écrivez la forme : <b>parler · ils</b>", a: ["parlent"], alt: ["ils parlent"], hint: "-ent", exp: "<span class='fr'>ils parlent</span>" },
    { t: "type", q: "Écrivez la forme : <b>commencer · nous</b>", a: ["commençons"], alt: ["nous commençons"], hint: "ç", exp: "<span class='fr'>nous commençons</span>" },
    { t: "type", q: "Écrivez la forme : <b>préférer · je</b>", a: ["préfère"], alt: ["je préfère"], hint: "è", exp: "<span class='fr'>je préfère</span>" },
    { t: "mc", q: "vous ___ (acheter)", o: ["achetez", "achètez"], a: 0, exp: "Outside the boot: <span class='fr'>vous achetez</span>." } ] },
  pronominal: { label: "Les verbes pronominaux", rule: "me, te, se, nous, vous, se; m', t', s' before a vowel or silent h. Negative: ne + small word + verb + pas.", items: [
    { t: "type", q: "Écrivez avec le petit mot : <b>se coucher · ils</b>", a: ["ils se couchent"], hint: "se + -ent", exp: "<span class='fr'>ils se couchent</span>" },
    { t: "type", q: "Écrivez avec le petit mot : <b>s'habiller · tu</b>", a: ["tu t'habilles"], hint: "t' before h", exp: "<span class='fr'>tu t'habilles</span>" },
    { t: "mc", q: "Vous ___ levez tôt ?", o: ["vous", "se", "nous"], a: 0, exp: "<span class='fr'>vous vous levez</span>" },
    { t: "type", q: "Mettez à la forme négative : <span class='fr'>Elle se lève tôt.</span>", a: ["Elle ne se lève pas tôt."], hint: "ne se … pas", exp: "<span class='fr'>Elle ne se lève pas tôt.</span>" } ] },
  adjectives: { label: "Les adjectifs", rule: "Agree with the person: + e for a woman, + s for plural. -eux → -euse, -if → -ive, gentil → gentille, beau → belle / beaux, -al → -aux. A man and a woman: masculine plural.", items: [
    { t: "mc", q: "<span class='fr'>Elle est ___.</span> (heureux)", o: ["heureux", "heureuse"], a: 1, exp: "<span class='fr'>heureuse</span>" },
    { t: "mc", q: "<span class='fr'>Ils sont ___.</span> (beau)", o: ["beaus", "beaux"], a: 1, exp: "<span class='fr'>beaux</span>" },
    { t: "type", q: "Traduisez : <b>My daughters are small.</b>", a: ["Mes filles sont petites."], hint: "petit + e + s", exp: "<span class='fr'>Mes filles sont petites.</span>" },
    { t: "gaps", q: "Complétez :", text: "Mon fils et ma fille sont ___ (sportif).", a: [["sportifs"]], hint: "masculine plural", exp: "<span class='fr'>sportifs</span>" } ] },
  possessives: { label: "mon, ma, mes / son, sa, ses", rule: "Agrees with the word after it: mon frère, ma sœur, mes parents. son mari = her husband, sa femme = his wife. mon before a vowel: mon amie.", items: [
    { t: "mc", q: "___ fille (my daughter)", o: ["mon", "ma", "mes"], a: 1, exp: "<span class='fr'>ma fille</span>" },
    { t: "mc", q: "Omar's wife: ___ femme", o: ["son", "sa"], a: 1, exp: "femme is feminine: <span class='fr'>sa femme</span>." },
    { t: "type", q: "Traduisez : <b>Her husband is a driver.</b>", a: ["Son mari est chauffeur."], hint: "mari → son", exp: "<span class='fr'>Son mari est chauffeur.</span>" },
    { t: "mc", q: "___ enfants (our children)", o: ["notre", "nos"], a: 1, exp: "<span class='fr'>nos enfants</span>" } ] },
  places: { label: "à, en, au, aux / de, du, des", rule: "City: à. Feminine or vowel: en. Masculine: au. Plural: aux. Coming from: de, d', du, des.", items: [
    { t: "mc", q: "J'habite ___ Brésil.", o: ["en", "au"], a: 1, exp: "<span class='fr'>au Brésil</span>" },
    { t: "mc", q: "Elle vient ___ Inde.", o: ["de", "d'", "du"], a: 1, exp: "<span class='fr'>d'Inde</span>" },
    { t: "type", q: "Traduisez : <b>I live in Halifax, in Nova Scotia.</b>", a: ["J'habite à Halifax, en Nouvelle-Écosse."], hint: "à + city, en + feminine", exp: "<span class='fr'>J'habite à Halifax, en Nouvelle-Écosse.</span>" },
    { t: "mc", q: "Ils habitent ___ Émirats arabes unis.", o: ["en", "aux"], a: 1, exp: "Plural: <span class='fr'>aux</span>." } ] }
};

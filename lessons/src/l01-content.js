/* LinguaSolo – Lesson 1 content (v2, December 2026)
   Every exercise comes after the explanation it needs. Pronunciation uses IPA in /…/.
   Boxes: div.rule (rule), div.mistake (warning), div.tcf (TCF fact), div.tip (tip / life hack).
   Exercise field "tip": a short "Astuce" note for a word the student has not met yet. */
const LESSON = {
  id: "tcf-s1-l01",
  course: "French & Exam TCF Canada / TEF Canada",
  number: 1,
  total: 100,
  title: "Se présenter",
  subtitle: "Your first French sounds, greetings, the verb être, questions and negatives, your nationality and origin, numbers 0 to 20 and your age",
  short: { s7d: { tcf: "Documents TCF", tef: "Documents TEF" }, s1: "Les sons", s2: "Saluer", s3: "Être", s4: "Nationalité", s5: "Nombres et âge", s6: "TCF tâche 1", s6e: "TEF préparation A", s7: "Lecture", s8: "Défi final", hw: "Travail supplémentaire" },
  canSay: [
    "Greet the examiner politely: <span class='fr'>Bonjour madame.</span>",
    "Say your name: <span class='fr'>Je m'appelle Priya.</span>",
    "Say how you are: <span class='fr'>Je vais bien, merci.</span>",
    "Say who you are, ask a simple question and say no: <span class='fr'>Je suis étudiant.</span> <span class='fr'>Vous êtes étudiant ?</span> <span class='fr'>Je ne suis pas marié.</span>",
    "Say your nationality and origin: <span class='fr'>Je suis nigériane, je viens du Nigeria.</span>",
    "Count from 0 to 20 and say your age: <span class='fr'>J'ai vingt ans.</span>"
  ],
  introHtml: "<div class='info'>In this first lesson you build the foundation of everything you will say in French: how French sounds, how to greet people politely, and how to give the basic facts about yourself in correct, complete sentences. It takes about <b>90 minutes</b>, in two halves with a short speaking break, followed by your <b>extra work</b> (travail supplémentaire).</div>",
  aboutHtml: {
    tcf: "<h3>Les couleurs du cours</h3>" +
    "<div class='rule'>A <b>rule</b>: the grammar or pronunciation point you need for the next exercises. Read it before you answer.</div>" +
    "<div class='mistake'>A <b>warning</b>: a mistake many students make. Read it twice.</div>" +
    "<div class='tcf'>A <b>TCF fact</b> (sky blue): where students win or lose points in the exam.</div>" +
    "<div class='tip'>A <b>tip</b> (astuce, purple): a trick that makes learning faster or easier.</div>" +
    "<div class='info'>Information about the lesson, in English. At Level 1, the rules and explanations are in English too, so you understand them fully. The buttons, instructions and stage titles are in French, so you get used to it from day one.</div>" +
    "<p>Pronunciation is written in <b>phonetic symbols</b> between slashes, like <span class='ipa'>/bɔ̃.ʒuʁ/</span>. You don't need to learn the symbols: tap the sound icon next to a French word to hear it.</p>" +
    "<h3>About the TCF Canada speaking test</h3><p>The speaking test (<i>expression orale</i>) is a face-to-face conversation with an examiner. It lasts 12 minutes and has three tasks:</p>" +
    "<table class='plan'><tr><td><b>Task 1: entretien dirigé</b> (guided interview). The examiner asks questions about you: your name, where you come from, your family, your work.</td><td>2 min, no preparation</td></tr>" +
    "<tr><td><b>Task 2: exercice en interaction.</b> You ask the examiner questions to get information in an everyday situation.</td><td>5 min 30 (2 min preparation)</td></tr>" +
    "<tr><td><b>Task 3: expression d'un point de vue.</b> You give and defend your opinion on a topic.</td><td>4 min 30</td></tr></table>" +
    "<p>Today's French prepares you for <b>Task 1</b>, the most predictable task: every question is about you, so it is the best place to secure points from the start.</p>",
    tef: "<h3>Les couleurs du cours</h3>" +
    "<div class='rule'>A <b>rule</b>: the grammar or pronunciation point you need for the next exercises. Read it before you answer.</div>" +
    "<div class='mistake'>A <b>warning</b>: a mistake many students make. Read it twice.</div>" +
    "<div class='tcf'>A <b>TEF fact</b> (sky blue): where students win or lose points in the exam.</div>" +
    "<div class='tip'>A <b>tip</b> (astuce, purple): a trick that makes learning faster or easier.</div>" +
    "<div class='info'>Information about the lesson, in English. At Level 1, the rules and explanations are in English too, so you understand them fully. The buttons, instructions and stage titles are in French, so you get used to it from day one.</div>" +
    "<p>Pronunciation is written in <b>phonetic symbols</b> between slashes, like <span class='ipa'>/bɔ̃.ʒuʁ/</span>. You don't need to learn the symbols: tap the sound icon next to a French word to hear it.</p>" +
    "<h3>About TEF Canada</h3><p>TEF Canada for immigration has four tests:</p>" +
    "<table class='plan'><tr><td><b>Reading</b> (compréhension écrite): 40 multiple-choice questions.</td><td>60 min</td></tr>" +
    "<tr><td><b>Listening</b> (compréhension orale): 40 multiple-choice questions.</td><td>40 min</td></tr>" +
    "<tr><td><b>Writing</b> (expression écrite). Section A: continue a short article (at least 80 words). Section B: give and justify your opinion (at least 200 words).</td><td>60 min (25 + 35)</td></tr>" +
    "<tr><td><b>Speaking</b> (expression orale), with an examiner who plays a role. Section A: ask questions to <b>obtain information</b>. Section B: argue to <b>convince</b> someone.</td><td>15 min (5 + 10)</td></tr></table>" +
    "<p>In <b>Section A</b> you read an advertisement and phone the person to ask about ten questions. Today's French is the first step: greeting politely and asking simple questions with <b>vous</b>. You also learn to answer the same questions, which you need in every conversation.</p>"
  },
  breakHtml: "<div class='info'>Half-time check. Everything you learned in Part 1 (greetings, your name, être, questions and ne … pas) is exactly what the examiner uses in the first minute of the exam. Answer 4 real questions about <b>you</b>: record, listen to yourself, compare with the model, then <b>record a second time</b>. The second try is where you improve.</div>",
  nextLesson: "La leçon 2",
  videos: {
    nasal: { label: "the nasal vowels", list: [
      { id: "81_IUit_LLA", title: "Master the 4 French Nasal Vowels: AN IN ON (UN)", channel: "The perfect French with Dylane" },
      { id: "65DcZfYWyeM", title: "How to pronounce French nasal sounds (EN, EM, AN, AM and more)", channel: "Bla Bla Kaity" }
    ]},
    r: { label: "the French R", list: [
      { id: "We1FyoDg0G0", title: "How to pronounce the R in French", channel: "Bla Bla Kaity" },
      { id: "yDxNq90bW3g", title: "How to Pronounce the French “R” (3 Easy Tips)", channel: "MyFrenchStory" }
    ]},
    silent: { label: "silent final letters", list: [
      { id: "l_uCUZzFbBs", title: "Mastering Silent Letters in French (Ultimate Guide for Beginners)", channel: "Learn French with Lexie" }
    ]},
    liaison: { label: "liaison", list: [
      { id: "fANlFHzif-k", title: "When to link French words, Pt. 1: Required liaisons", channel: "Bla Bla Kaity" }
    ]}
  },
  stages: [
  /* ===================== STAGE 1: SOUNDS ===================== */
  {
    id: "s1", part: 1, minutes: 15, title: "Les sons du français : lire la prononciation et les 5 secrets",
    exam: "Pronunciation is part of your speaking score. One of the most common ways to lose points is pronouncing letters that should be silent, above all the final <b>s</b>: saying \"vou<b>s</b>\", \"Pari<b>s</b>\" or \"je sui<b>s</b>\". The examiner hears it in your very first sentence. Master Secret 1 today and you avoid this from the start.",
    blocks: [
      { t: "teach", kid: "abc", html: `<h4>L'alphabet et les sons</h4><div class="info">Many students don't know the symbols between slashes, like <span class="ipa">/ʒ/</span>. These two tables show them with sounds. Press a letter to hear its name, and a word to hear the sound in a real word. Come back here whenever you need: the tables also come back in Lessons 2 to 5.</div><div class="abcwrap"><table class="abc"><tr><th>Letter</th><th>Its name</th><th>Its sound in words</th><th>Example</th></tr><tr><td><button class="play abcl" type="button" data-say="A">Aa</button></td><td><span class="ipa">/a/</span></td><td><span class="ipa">/a/</span></td><td><span class="fr">ami</span></td></tr><tr><td><button class="play abcl" type="button" data-say="B">Bb</button></td><td><span class="ipa">/be/</span></td><td><span class="ipa">/b/</span></td><td><span class="fr">bonjour</span></td></tr><tr><td><button class="play abcl" type="button" data-say="C">Cc</button></td><td><span class="ipa">/se/</span></td><td><span class="ipa">/k/, /s/ *</span></td><td><span class="fr">café</span>, <span class="fr">merci</span></td></tr><tr><td><button class="play abcl" type="button" data-say="D">Dd</button></td><td><span class="ipa">/de/</span></td><td><span class="ipa">/d/</span></td><td><span class="fr">dix</span></td></tr><tr><td><button class="play abcl" type="button" data-say="E">Ee</button></td><td><span class="ipa">/ə/</span></td><td><span class="ipa">/ə/</span></td><td><span class="fr">le</span></td></tr><tr><td><button class="play abcl" type="button" data-say="F">Ff</button></td><td><span class="ipa">/ɛf/</span></td><td><span class="ipa">/f/</span></td><td><span class="fr">femme</span></td></tr><tr><td><button class="play abcl" type="button" data-say="G">Gg</button></td><td><span class="ipa">/ʒe/</span></td><td><span class="ipa">/ɡ/, /ʒ/ *</span></td><td><span class="fr">garçon</span>, <span class="fr">âge</span></td></tr><tr><td><button class="play abcl" type="button" data-say="H">Hh</button></td><td><span class="ipa">/aʃ/</span></td><td><span class="ipa">silent</span></td><td><span class="fr">hôtel</span></td></tr><tr><td><button class="play abcl" type="button" data-say="I">Ii</button></td><td><span class="ipa">/i/</span></td><td><span class="ipa">/i/</span></td><td><span class="fr">ici</span></td></tr><tr><td><button class="play abcl" type="button" data-say="J">Jj</button></td><td><span class="ipa">/ʒi/</span></td><td><span class="ipa">/ʒ/</span></td><td><span class="fr">je</span></td></tr><tr><td><button class="play abcl" type="button" data-say="K">Kk</button></td><td><span class="ipa">/ka/</span></td><td><span class="ipa">/k/</span></td><td><span class="fr">kilo</span></td></tr><tr><td><button class="play abcl" type="button" data-say="L">Ll</button></td><td><span class="ipa">/ɛl/</span></td><td><span class="ipa">/l/</span></td><td><span class="fr">livre</span></td></tr><tr><td><button class="play abcl" type="button" data-say="M">Mm</button></td><td><span class="ipa">/ɛm/</span></td><td><span class="ipa">/m/</span></td><td><span class="fr">mère</span></td></tr><tr><td><button class="play abcl" type="button" data-say="N">Nn</button></td><td><span class="ipa">/ɛn/</span></td><td><span class="ipa">/n/</span></td><td><span class="fr">non</span></td></tr><tr><td><button class="play abcl" type="button" data-say="O">Oo</button></td><td><span class="ipa">/o/</span></td><td><span class="ipa">/o/, /ɔ/</span></td><td><span class="fr">moto</span>, <span class="fr">porte</span></td></tr><tr><td><button class="play abcl" type="button" data-say="P">Pp</button></td><td><span class="ipa">/pe/</span></td><td><span class="ipa">/p/</span></td><td><span class="fr">père</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Q">Qq</button></td><td><span class="ipa">/ky/</span></td><td><span class="ipa">/k/</span></td><td><span class="fr">quatre</span></td></tr><tr><td><button class="play abcl" type="button" data-say="R">Rr</button></td><td><span class="ipa">/ɛʁ/</span></td><td><span class="ipa">/ʁ/</span></td><td><span class="fr">rue</span></td></tr><tr><td><button class="play abcl" type="button" data-say="S">Ss</button></td><td><span class="ipa">/ɛs/</span></td><td><span class="ipa">/s/, /z/ **</span></td><td><span class="fr">sac</span>, <span class="fr">rose</span></td></tr><tr><td><button class="play abcl" type="button" data-say="T">Tt</button></td><td><span class="ipa">/te/</span></td><td><span class="ipa">/t/</span></td><td><span class="fr">table</span></td></tr><tr><td><button class="play abcl" type="button" data-say="U">Uu</button></td><td><span class="ipa">/y/</span></td><td><span class="ipa">/y/</span></td><td><span class="fr">tu</span></td></tr><tr><td><button class="play abcl" type="button" data-say="V">Vv</button></td><td><span class="ipa">/ve/</span></td><td><span class="ipa">/v/</span></td><td><span class="fr">vous</span></td></tr><tr><td><button class="play abcl" type="button" data-say="W">Ww</button></td><td><span class="ipa">/du.blə.ve/</span></td><td><span class="ipa">/w/</span></td><td><span class="fr">week-end</span></td></tr><tr><td><button class="play abcl" type="button" data-say="X">Xx</button></td><td><span class="ipa">/iks/</span></td><td><span class="ipa">/ks/</span></td><td><span class="fr">taxi</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Y">Yy</button></td><td><span class="ipa">/i.ɡʁɛk/</span></td><td><span class="ipa">/i/</span></td><td><span class="fr">stylo</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Z">Zz</button></td><td><span class="ipa">/zɛd/</span></td><td><span class="ipa">/z/</span></td><td><span class="fr">zéro</span></td></tr><tr><td colspan="4" class="small">* before e or i: <span class="fr">merci</span>, <span class="fr">âge</span>. ** between two vowels: <span class="fr">rose</span>.</td></tr><tr><td><b>é</b></td><td></td><td><span class="ipa">/e/</span></td><td><span class="fr">été</span></td></tr><tr><td><b>è, ê</b></td><td></td><td><span class="ipa">/ɛ/</span></td><td><span class="fr">mère</span>, <span class="fr">fête</span></td></tr><tr><td><b>ç</b></td><td></td><td><span class="ipa">/s/</span></td><td><span class="fr">français</span></td></tr><tr><td><b>à, â, ô, û, î</b></td><td></td><td><span class="ipa">same sound</span></td><td><span class="fr">à</span>, <span class="fr">âge</span>, <span class="fr">hôtel</span></td></tr></table></div><h4>Letters together: one sound</h4><p class="small">Some letters together make one sound. Press a word to hear it.</p><div class="abcwrap"><table class="abc"><tr><th>Letters</th><th>Sound</th><th>Examples</th></tr><tr><td><b>ou</b></td><td><span class="ipa">/u/</span></td><td><span class="fr">vous</span></td></tr><tr><td><b>oi</b></td><td><span class="ipa">/wa/</span></td><td><span class="fr">moi</span></td></tr><tr><td><b>au, eau</b></td><td><span class="ipa">/o/</span></td><td><span class="fr">au revoir</span>, <span class="fr">beau</span></td></tr><tr><td><b>ai, ei</b></td><td><span class="ipa">/ɛ/</span></td><td><span class="fr">mais</span>, <span class="fr">seize</span></td></tr><tr><td><b>eu</b></td><td><span class="ipa">/ø/</span></td><td><span class="fr">deux</span></td></tr><tr><td><b>eu, œu</b></td><td><span class="ipa">/œ/</span></td><td><span class="fr">sœur</span>, <span class="fr">heure</span></td></tr><tr><td><b>é, er, ez, et (at the end)</b></td><td><span class="ipa">/e/</span></td><td><span class="fr">été</span>, <span class="fr">parler</span>, <span class="fr">nez</span>, <span class="fr">et</span></td></tr><tr><td><b>an, en, am, em</b></td><td><span class="ipa">/ɑ̃/</span></td><td><span class="fr">enfant</span>, <span class="fr">chambre</span></td></tr><tr><td><b>in, ain, ein, im</b></td><td><span class="ipa">/ɛ̃/</span></td><td><span class="fr">vin</span>, <span class="fr">pain</span>, <span class="fr">plein</span></td></tr><tr><td><b>un</b></td><td><span class="ipa">/ɛ̃/</span></td><td><span class="fr">un</span>, <span class="fr">lundi</span></td></tr><tr><td><b>on, om</b></td><td><span class="ipa">/ɔ̃/</span></td><td><span class="fr">bon</span>, <span class="fr">nom</span></td></tr><tr><td><b>ien</b></td><td><span class="ipa">/jɛ̃/</span></td><td><span class="fr">bien</span>, <span class="fr">indien</span></td></tr><tr><td><b>ch</b></td><td><span class="ipa">/ʃ/</span></td><td><span class="fr">chat</span></td></tr><tr><td><b>gn</b></td><td><span class="ipa">/ɲ/</span></td><td><span class="fr">Espagne</span></td></tr><tr><td><b>ph</b></td><td><span class="ipa">/f/</span></td><td><span class="fr">pharmacie</span></td></tr><tr><td><b>qu</b></td><td><span class="ipa">/k/</span></td><td><span class="fr">qui</span></td></tr><tr><td><b>th</b></td><td><span class="ipa">/t/</span></td><td><span class="fr">thé</span></td></tr><tr><td><b>ill</b></td><td><span class="ipa">/j/</span></td><td><span class="fr">fille</span></td></tr><tr><td><b>gu</b></td><td><span class="ipa">/ɡ/</span></td><td><span class="fr">guitare</span></td></tr><tr><td><b>tion</b></td><td><span class="ipa">/sjɔ̃/</span></td><td><span class="fr">nation</span></td></tr></table></div>`},
      { t: "teach", topic: "sounds", html: `
<div class="info">Next to French words you will see the pronunciation between slashes, like <span class="fr">bonjour</span> <span class="ipa">/bɔ̃.ʒuʁ/</span>. You don't need to learn the symbols: just tap the sound icon to hear the word, or tap the word itself to see its translation. If a symbol confuses you, open the help below.</div>
<details class="ipahelp"><summary>Help: what does /…/ mean?</summary><table class="ipakey"><tr><th>Mot</th><th>Transcription</th><th>The red symbol sounds like…</th></tr>
<tr><td><span class="fr">merci</span></td><td class="ipa">/mɛ<b class="hl">ʁ</b>.si/</td><td rowspan="1">the French R, from the throat</td></tr>
<tr><td><span class="fr">je</span></td><td class="ipa">/<b class="hl">ʒ</b>ə/</td><td rowspan="1">like the s in English "pleasure"</td></tr>
<tr><td><span class="fr">enchanté</span></td><td class="ipa">/ɑ̃.<b class="hl">ʃ</b>ɑ̃.te/</td><td rowspan="1">like English "sh"</td></tr>
<tr><td><span class="fr">le</span></td><td class="ipa">/l<b class="hl">ə</b>/</td><td rowspan="1">a short, soft "uh"</td></tr>
<tr><td><span class="fr">et</span></td><td class="ipa">/<b class="hl">e</b>/</td><td rowspan="1">closed "é": smile a little</td></tr>
<tr><td><span class="fr">elle</span></td><td class="ipa">/<b class="hl">ɛ</b>l/</td><td rowspan="1">open "è": mouth more open</td></tr>
<tr><td><span class="fr">tu</span></td><td class="ipa">/t<b class="hl">y</b>/</td><td rowspan="1">say "ee" with round lips</td></tr>
<tr><td><span class="fr">vous</span></td><td class="ipa">/v<b class="hl">u</b>/</td><td rowspan="1">like "oo" in "food"</td></tr>
<tr><td><span class="fr">deux</span></td><td class="ipa">/d<b class="hl">ø</b>/</td><td rowspan="1">say "é" with round lips</td></tr>
<tr><td><span class="fr">neuf</span></td><td class="ipa">/n<b class="hl">œ</b>f/</td><td rowspan="1">say "è" with round lips</td></tr>
<tr><td><span class="fr">suis</span></td><td class="ipa">/s<b class="hl">ɥ</b>i/</td><td rowspan="1">a quick "u" sliding into the next vowel</td></tr>
<tr><td><span class="fr">fille</span></td><td class="ipa">/fi<b class="hl">j</b>/</td><td rowspan="2">the "y" of English "yes". Careful: in phonetics <b>j</b> is NOT the English j. In <span class="fr">fille</span> the letters <b>ill</b> make this sound and the l is silent.</td></tr>
<tr><td><span class="fr">bien</span></td><td class="ipa">/b<b class="hl">j</b>ɛ̃/</td></tr>
<tr><td><span class="fr">France</span></td><td class="ipa">/fʁ<b class="hl">ɑ̃</b>s/</td><td rowspan="1">nasal "an" (Secret 2)</td></tr>
<tr><td><span class="fr">non</span></td><td class="ipa">/n<b class="hl">ɔ̃</b>/</td><td rowspan="1">nasal "on" (Secret 2)</td></tr>
<tr><td><span class="fr">vingt</span></td><td class="ipa">/v<b class="hl">ɛ̃</b>/</td><td rowspan="1">nasal "in" (Secret 2)</td></tr></table></details>
<h4>Secret 1: most final letters are silent</h4>
<div class="rule">The <b>last consonant</b> of a French word is usually <b>not pronounced</b>, and a final <b>-e</b> is silent too.
<table><tr><th>Written</th><th>Said</th><th>Silent letters</th></tr>
<tr><td><span class="fr">Paris</span></td><td class="ipa">/pa.ʁi/</td><td>s</td></tr>
<tr><td><span class="fr">petit</span></td><td class="ipa">/pə.ti/</td><td>t</td></tr>
<tr><td><span class="fr">vous</span></td><td class="ipa">/vu/</td><td>s</td></tr>
<tr><td><span class="fr">France</span></td><td class="ipa">/fʁɑ̃s/</td><td>e</td></tr></table>
<b>Exception:</b> the letters <b>C, R, F, L</b> are often pronounced at the end. Remember the English word <b>CaReFuL</b>: <span class="fr">avec</span> <span class="ipa">/a.vɛk/</span>, <span class="fr">bonjour</span> <span class="ipa">/bɔ̃.ʒuʁ/</span>, <span class="fr">neuf</span> <span class="ipa">/nœf/</span>, <span class="fr">il</span> <span class="ipa">/il/</span>.<br>
<b>But not -er at the end of a word:</b> the r is silent and you hear /e/: <span class="fr">infirmier</span> <span class="ipa">/ɛ̃.fiʁ.mje/</span>, <span class="fr">premier</span> <span class="ipa">/pʁə.mje/</span>. Lesson 2 shows the same for verbs (<span class="fr">parler</span>).<br>
The letter <b>h</b> is always silent: <span class="fr">hôtel</span> <span class="ipa">/o.tɛl/</span>.</div>
<div class="mistake">don't pronounce the s in <span class="fr">Paris</span> or the t in <span class="fr">et</span> (and): <span class="fr">et</span> <span class="ipa">/e/</span>.</div>
`},
      { t: "video", key: "silent" },
      { t: "mc", q: "In <span class='fr'>Paris</span>, is the final <b>s</b> pronounced?", o: ["Yes, like in English", "No, it is silent", "Only in questions"], a: 1, exp: "Final consonants are usually silent (Secret 1): <span class='fr'>Paris</span> <span class='ipa'>/pa.ʁi/</span>." },
      { t: "mc", q: "In <span class='fr'>petit</span> (small), what happens to the final <b>t</b>?", o: ["It is silent", "It sounds like d", "It is strongly pronounced"], a: 0, exp: "T is not one of the CaReFuL letters (C, R, F, L), so it is silent: <span class='ipa'>/pə.ti/</span>." },
      { t: "mc", q: "Which final letters are OFTEN pronounced in French?", o: ["S, T, D, X", "C, R, F, L (CaReFuL)", "All vowels"], a: 1, exp: "Most final consonants are silent, but C, R, F and L (think of the English word CaReFuL) are usually heard: <span class='fr'>avec</span>, <span class='fr'>bonjour</span>, <span class='fr'>neuf</span>, <span class='fr'>il</span>." },
      { t: "mc", q: "How does the <b>h</b> sound in <span class='fr'>hôtel</span>?", o: ["Like English h", "Silent", "Like a French R"], a: 1, exp: "The French h is always silent: <span class='ipa'>/o.tɛl/</span>." },
      { t: "mc", q: "How do you say <span class='fr'>et</span> (and)?", o: ["/e/", "/ɛt/", "/ət/"], a: 0, exp: "The t of <span class='fr'>et</span> is always silent: <span class='ipa'>/e/</span>." },
      { t: "teach", topic: "sounds", html: `
<h4>Secret 2: nasal vowels (the air goes through your nose)</h4>
<div class="rule">When a vowel is followed by <b>n</b> or <b>m</b> in the same syllable, you do <b>not</b> say the n. The vowel goes through your nose. There are three main nasal sounds:
<table><tr><th>Spelling</th><th>Sound</th><th>Examples</th></tr>
<tr><td>an, am, en, em</td><td class="ipa">/ɑ̃/</td><td><span class="fr">France</span> <span class="ipa">/fʁɑ̃s/</span>, <span class="fr">ans</span> <span class="ipa">/ɑ̃/</span>, <span class="fr">enchanté</span> <span class="ipa">/ɑ̃.ʃɑ̃.te/</span></td></tr>
<tr><td>on, om</td><td class="ipa">/ɔ̃/</td><td><span class="fr">bonjour</span> <span class="ipa">/bɔ̃.ʒuʁ/</span>, <span class="fr">onze</span> <span class="ipa">/ɔ̃z/</span>, <span class="fr">non</span> <span class="ipa">/nɔ̃/</span></td></tr>
<tr><td>in, im, ain, ein, un</td><td class="ipa">/ɛ̃/</td><td><span class="fr">vingt</span> <span class="ipa">/vɛ̃/</span>, <span class="fr">cinq</span> <span class="ipa">/sɛ̃k/</span>, <span class="fr">indien</span> <span class="ipa">/ɛ̃.djɛ̃/</span></td></tr></table>
If the n is followed by a <b>vowel</b>, it is NOT nasal: in <span class="fr">indienne</span> <span class="ipa">/ɛ̃.djɛn/</span> (Indian, woman) you hear the n. Compare <span class="fr">indien</span> <span class="ipa">/ɛ̃.djɛ̃/</span> (Indian, man): nothing follows the n, so it is nasal.</div>
<div class="mistake">don't say a clear English "n" at the end, saying <span class="ipa">/bɔn.ʒuʁ/</span> with a strong n instead of <span class="ipa">/bɔ̃.ʒuʁ/</span>. Stop the sound before your tongue touches the top of your mouth.</div>
<div class="tip">The difference between <span class="fr">indien</span> and <span class="fr">indienne</span> is exactly how masculine and feminine sound different. You will use this in Stage 4.</div>
`},
      { t: "video", key: "nasal" },
      { t: "mc", q: "Which word contains a <b>nasal vowel</b>?", o: ["merci", "bonjour", "Paris"], a: 1, exp: "<span class='fr'>bonjour</span> <span class='ipa'>/bɔ̃.ʒuʁ/</span>: o + n in the same syllable = <span class='ipa'>/ɔ̃/</span>." },
      { t: "mc", q: "Which nasal sound is in <span class='fr'>France</span>?", o: ["/ɑ̃/", "/ɔ̃/", "/ɛ̃/"], a: 0, exp: "a + n in the same syllable gives the nasal <span class='ipa'>/ɑ̃/</span>, and the final e is silent: <span class='fr'>France</span> <span class='ipa'>/fʁɑ̃s/</span>." },
      { t: "mc", q: "Which nasal sound is in <span class='fr'>vingt</span> (20)?", o: ["/ɑ̃/", "/ɔ̃/", "/ɛ̃/"], a: 2, exp: "i + n = <span class='ipa'>/ɛ̃/</span>. The g and t are silent: <span class='ipa'>/vɛ̃/</span>." },
      { t: "mc", q: "Which nasal sound is in <span class='fr'>onze</span> (11)?", o: ["/ɑ̃/", "/ɔ̃/", "/ɛ̃/"], a: 1, exp: "o + n in the same syllable gives the nasal <span class='ipa'>/ɔ̃/</span>: <span class='fr'>onze</span> <span class='ipa'>/ɔ̃z/</span>." },
      { t: "mc", q: "In which word do you hear the <b>n</b>?", o: ["indien", "indienne"], a: 1, exp: "In <span class='fr'>indienne</span> <span class='ipa'>/ɛ̃.djɛn/</span> the n is followed by a vowel, so it is not nasal." },
      { t: "teach", topic: "sounds", html: `
<h4>Secret 3: the French R</h4>
<div class="rule">The French R <span class="ipa">/ʁ/</span> is made at the <b>back of the throat</b>, not with the tip of the tongue. Keep the tip of your tongue behind your bottom teeth and make a soft sound, like gently gargling water.<br>
Practise with: <span class="fr">merci</span> <span class="ipa">/mɛʁ.si/</span>, <span class="fr">trois</span> <span class="ipa">/tʁwa/</span>, <span class="fr">quatre</span> <span class="ipa">/katʁ/</span>, <span class="fr">France</span> <span class="ipa">/fʁɑ̃s/</span>.</div>
<div class="tcf">Examiners understand an English or rolled R, so don't panic about it. But a soft throat R makes you sound much more natural, and that counts in the pronunciation part of your score.</div>
`},
      { t: "video", key: "r" },
      { t: "mc", q: "In <span class='fr'>merci</span>, the r is made…", o: ["at the back of the throat", "with a curled tongue, like English", "by rolling the tongue tip"], a: 0, exp: "<span class='ipa'>/ʁ/</span> comes from the back of the throat. The tongue tip stays down." },
      { t: "teach", topic: "sounds", html: `
<h4>Secret 4: liaison (linking words)</h4>
<div class="rule">A silent final consonant can <b>wake up</b> when the next word starts with a vowel or h. The two words are said as one. This does not happen everywhere, only in fixed places. At your level, link in these three places:
<ul style="margin:4px 0"><li><b>pronoun + verb</b>: <span class="fr">vous êtes</span> /vu.zɛt/, <span class="fr">nous avons</span></li>
<li><b>number + noun</b>: <span class="fr">deux ans</span> /dø.zɑ̃/, <span class="fr">trois enfants</span></li>
<li><b>small word + noun</b>: <span class="fr">des amis</span>, <span class="fr">un ami</span> /ɛ̃.na.mi/</li></ul>
Do not link after a name or a normal noun: <span class="fr">Paris est grand</span> has no z (Paris | est).
<table><tr><th>Written</th><th>Said</th><th>Linking sound</th></tr>
<tr><td><span class="fr">vous êtes</span> (you are)</td><td class="ipa">/vu.zɛt/</td><td>s → /z/</td></tr>
<tr><td><span class="fr">deux ans</span> (two years)</td><td class="ipa">/dø.zɑ̃/</td><td>x → /z/</td></tr>
<tr><td><span class="fr">vingt ans</span> (twenty years)</td><td class="ipa">/vɛ̃.tɑ̃/</td><td>t → /t/</td></tr>
<tr><td><span class="fr">neuf ans</span> (nine years)</td><td class="ipa">/nœ.vɑ̃/</td><td>f → /v/</td></tr></table></div>
<div class="mistake"><b>never</b> link after <span class="fr">et</span> (and): <span class="fr">et elle</span> (and she) is <span class="ipa">/e ɛl/</span>, not <span class="ipa">/e.tɛl/</span>.</div>
<h4>Secret 5: elision (je → j')</h4>
<div class="rule">Small words like <b>je</b>, <b>me</b>, <b>de</b> drop their vowel before another vowel or h, and take an apostrophe: <b>je + ai</b> → <span class="fr">j'ai</span> <span class="ipa">/ʒe/</span> (I have), <b>je me appelle</b> → <span class="fr">je m'appelle</span> (my name is), <b>de Algérie</b> → <span class="fr">d'Algérie</span> (from Algeria). This is not optional: <i>je ai</i> is wrong.</div>
`},
      { t: "video", key: "liaison" },
      { t: "mc", q: "In <span class='fr'>vous êtes</span>, do you hear a <b>z</b> between the words?", o: ["Yes: /vu.zɛt/", "No: /vu.ɛt/"], a: 0, exp: "Liaison: the silent s of <span class='fr'>vous</span> wakes up as /z/ because <span class='fr'>êtes</span> starts with a vowel." },
      { t: "mc", q: "How do you say <span class='fr'>deux ans</span> (two years)?", o: ["/dø.ɑ̃/", "/dø.zɑ̃/", "/døks.ɑ̃/"], a: 1, exp: "Liaison: the silent x of <span class='fr'>deux</span> becomes /z/ before the vowel of <span class='fr'>ans</span>." },
      { t: "mc", q: "How do you say <span class='fr'>neuf ans</span> (nine years)?", o: ["/nœf.ɑ̃/", "/nœ.vɑ̃/", "/nœ.ɑ̃/"], a: 1, exp: "A special liaison: f becomes /v/ in <span class='fr'>neuf ans</span>." },
      { t: "mc", q: "How do you say <span class='fr'>et elle</span> (and she)?", o: ["/e.tɛl/", "/e ɛl/"], a: 1, exp: "Never make a liaison after <span class='fr'>et</span>: <span class='ipa'>/e ɛl/</span>." },
      { t: "mc", q: "<b>je + ai</b> (I + have) becomes…", o: ["je ai", "j'ai", "jai"], a: 1, exp: "Elision: je loses its e before a vowel and takes an apostrophe: <span class='fr'>j'ai</span>." },
      { t: "oral", kid: "o1", mode: "repeat", title: "Répétez les sons du jour", items: [{"fr": "Bonjour", "en": "Hello"}, {"fr": "Bonsoir", "en": "Good evening"}, {"fr": "Je m'appelle Priya.", "en": "My name is Priya."}, {"fr": "Je suis indienne.", "en": "I am Indian (woman)."}, {"fr": "Je viens du Canada.", "en": "I come from Canada."}, {"fr": "Vous êtes étudiant ?", "en": "Are you a student?"}] }
    ]
  },
  /* ===================== STAGE 2: GREETINGS ===================== */
  {
    id: "s2", part: 1, minutes: 15, title: "Saluer et dire son nom",
    exam: { tcf: "Task 1 starts the moment you sit down. The examiner greets you and you answer <span class='fr'>Bonjour madame</span> or <span class='fr'>Bonjour monsieur</span>. Using <b>vous</b>, never <b>tu</b>, shows the examiner you know the polite register. Never say <span class='fr'>Salut</span> to the examiner.",
      tef: "Both TEF speaking sections are conversations with the examiner, who plays a role. You open with <span class='fr'>Bonjour madame</span> or <span class='fr'>Bonjour monsieur</span>. Using <b>vous</b>, never <b>tu</b>, shows the examiner you know the polite register. Never say <span class='fr'>Salut</span> to the examiner." },
    blocks: [
      { t: "teach", topic: "greetings", html: `
<h4>Saying hello and goodbye</h4>
<div class="rule"><table><tr><th>French</th><th>Said</th><th>English</th><th>When</th></tr>
<tr><td><span class="fr">Bonjour</span></td><td class="ipa">/bɔ̃.ʒuʁ/</td><td>Hello / Good morning</td><td>All day, until about 6 pm</td></tr>
<tr><td><span class="fr">Bonsoir</span></td><td class="ipa">/bɔ̃.swaʁ/</td><td>Good evening</td><td>From about 6 pm</td></tr>
<tr><td><span class="fr">Salut</span></td><td class="ipa">/sa.ly/</td><td>Hi</td><td>Friends only</td></tr>
<tr><td><span class="fr">Au revoir</span></td><td class="ipa">/o ʁə.vwaʁ/</td><td>Goodbye</td><td>Any time</td></tr>
<tr><td><span class="fr">Merci</span></td><td class="ipa">/mɛʁ.si/</td><td>Thank you</td><td>Any time</td></tr></table>
Add <span class="fr">madame</span> (to a woman) or <span class="fr">monsieur</span> <span class="ipa">/mə.sjø/</span> (to a man): <span class="fr">Bonjour madame.</span> <span class="fr">Au revoir monsieur.</span></div>
<div class="mistake"><i>Salut</i> to the examiner is too familiar. <i>Bonjour</i> at 9 pm sounds strange: say <span class="fr">Bonsoir</span>.</div>
`},
      { t: "mc", q: "It's 8 pm and you meet the examiner. You say:", o: ["Bonjour", "Bonsoir", "Salut"], a: 1, exp: "After about 6 pm, use <span class='fr'>Bonsoir</span>. <span class='fr'>Salut</span> is only for friends." },
      { t: "mc", q: "You leave the exam room. You say to the examiner:", o: ["Salut !", "Au revoir madame.", "Bonsoir madame."], a: 1, exp: "<span class='fr'>Au revoir madame.</span> = Goodbye, madam. Polite and correct at any time." },
      { t: "type", q: "Traduisez : <b>Hello, sir.</b>", a: ["Bonjour monsieur."], hint: "Bonjour + the polite word for a man", exp: "To greet someone politely during the day, use <span class='fr'>Bonjour</span>. A man you don't know is <span class='fr'>monsieur</span>: <span class='fr'>Bonjour monsieur.</span>" },
      { t: "type", q: "Traduisez : <b>Goodbye, madam.</b>", a: ["Au revoir madame."], hint: "Two words for goodbye: au …", exp: "<span class='fr'>Au revoir</span> is the polite goodbye (revoir is one word), and a woman you don't know is <span class='fr'>madame</span>: <span class='fr'>Au revoir madame.</span>" },
      { t: "teach", topic: "greetings", html: `
<h4>Your name: je m'appelle</h4>
<div class="rule"><span class="fr">Je m'appelle Priya.</span> <span class="ipa">/ʒə ma.pɛl pʁi.ja/</span> = My name is Priya. Literally: "I call myself Priya". The verb is <b>s'appeler</b> (to be called):
<table><tr><th>French</th><th>English</th></tr>
<tr><td><span class="fr">je m'appelle</span></td><td>my name is</td></tr>
<tr><td><span class="fr">tu t'appelles</span></td><td>your name is (to a friend)</td></tr>
<tr><td><span class="fr">il s'appelle / elle s'appelle</span></td><td>his / her name is</td></tr>
<tr><td><span class="fr">vous vous appelez</span></td><td>your name is (polite)</td></tr></table>
<span class="fr">appelle</span> and <span class="fr">appelles</span> are written differently but sound the same: <span class="ipa">/a.pɛl/</span>.</div>
<h4>Tu or vous?</h4>
<div class="rule">French has two words for "you". <b>tu</b> = a friend, a child, family. <b>vous</b> = polite: strangers, older people and the examiner.<br>
To ask a name: <span class="fr">Comment vous appelez-vous ?</span> (polite) or <span class="fr">Tu t'appelles comment ?</span> (friendly). <span class="fr">comment</span> = how.</div>
<div class="mistake">✗ <i>Je suis appelle Priya</i> → ✓ <span class="fr">Je m'appelle Priya.</span> ✗ <i>Je appelle</i> → ✓ <span class="fr">je m'appelle</span> (you need m').</div>
`},
      { t: "mc", q: "The examiner politely asks your name. Which question will you hear?", o: ["Tu t'appelles comment ?", "Comment vous appelez-vous ?"], a: 1, exp: "The examiner uses <b>vous</b>: <span class='fr'>Comment vous appelez-vous ?</span>" },
      { t: "mc", q: "<span class='fr'>Je m'appelle</span> literally means…", o: ["I call myself", "I am name", "I have a name"], a: 0, exp: "s'appeler = to call oneself. That's why there is <b>m'</b> (myself)." },
      { t: "mc", q: "With the examiner you use…", o: ["tu", "vous"], a: 1, exp: "<b>vous</b> is the polite \"you\"." },
      { t: "type", q: "Traduisez : <b>My name is Sara.</b>", a: ["Je m'appelle Sara."], alt: ["Je suis Sara."], hint: "Start with je m'…", exp: "To give your name, use s'appeler with je: <span class='fr'>je m'appelle</span> (literally \"I call myself\"). <span class='fr'>Je m'appelle Sara.</span>" },
      { t: "gaps", q: "Complétez (entre amis) :", text: "— Tu t'___ comment ?\n— Je m'___ Omar.", a: [["appelles"], ["appelle"]], hint: "With tu, add an s", exp: "<span class='fr'>tu t'appelles</span> (with s), <span class='fr'>je m'appelle</span> (no s). Same sound." },
      { t: "teach", topic: "greetings", html: `
<h4>How are you? Nice to meet you</h4>
<div class="rule"><table><tr><th>Question</th><th>Answer</th></tr>
<tr><td><span class="fr">Comment allez-vous ?</span> (polite)</td><td><span class="fr">Je vais bien, merci. Et vous ?</span></td></tr>
<tr><td><span class="fr">Ça va ?</span> (friendly)</td><td><span class="fr">Ça va bien, merci. Et toi ?</span></td></tr></table>
French uses the verb <b>aller</b> (to go) here: "How do you go? I go well." <span class="fr">vous allez</span> = you go, <span class="fr">je vais</span> = I go.<br>
<span class="fr">bien</span> = well, <span class="fr">très bien</span> = very well, <span class="fr">et</span> = and.<br>
<span class="fr">Enchanté</span> = nice to meet you. A woman writes <span class="fr">enchantée</span> (extra e, same sound <span class="ipa">/ɑ̃.ʃɑ̃.te/</span>).</div>
<div class="tcf">Always return the question: <span class="fr">Et vous ?</span> It takes one second and shows the examiner you can hold a polite conversation<span data-exam="tcf">, which is exactly what Task 1 checks</span><span data-exam="tef">, which is what both TEF speaking sections are about</span>.</div>
`},
      { t: "mc", q: "The examiner asks <span class='fr'>Comment allez-vous ?</span> The best answer is:", o: ["Je m'appelle bien.", "Je vais bien, merci. Et vous ?", "Salut, ça va."], a: 1, exp: "Answer with <span class='fr'>Je vais bien, merci</span>, then return the question politely with <span class='fr'>Et vous ?</span>. Returning the question is good manners, and the examiner notices it." },
      { t: "mc", q: "A woman writes \"Nice to meet you\":", o: ["Enchanté", "Enchantée"], a: 1, exp: "A woman adds an <b>e</b>: <span class='fr'>enchantée</span>. Same sound." },
      { t: "type", q: "Traduisez (avec vous) : <b>Very well, thank you. And you?</b>", a: ["Très bien, merci. Et vous ?"], alt: ["Je vais très bien, merci. Et vous ?"], hint: "très … , merci. Et …", exp: "<span class='fr'>Très bien</span> = very well, <span class='fr'>merci</span> = thank you, and with vous the polite \"And you?\" is <span class='fr'>Et vous ?</span>" },
      { t: "gaps", q: "Complétez le dialogue (avec vous) :", text: "— Comment ___-vous ?\n— Je ___ bien, merci.", a: [["allez"], ["vais"]], hint: "vous allez / je vais", exp: "Gap 1: the question with vous uses aller in the vous form: <span class='fr'>Comment allez-vous ?</span> Gap 2: the answer is about you, so je + aller = <span class='fr'>je vais</span>: <span class='fr'>Je vais bien, merci.</span>" },
      { t: "gaps", q: "Léa est une femme. Complétez :", text: "___, je m'___ Léa. ___ !", a: [["Bonjour", "Bonsoir"], ["appelle"], ["Enchantée"]], hint: "Greeting / the verb for je / nice to meet you (woman)", exp: "Gap 1: the greeting <span class='fr'>Bonjour</span>. Gap 2: s'appeler with je is <span class='fr'>je m'appelle</span>. Gap 3: Léa is a woman, so she writes <span class='fr'>Enchantée</span> with a final e (a man writes enchanté). It sounds the same." },
      { t: "order", q: "Construisez : <b>Hello madam, my name is Nadia, nice to meet you.</b>", w: ["Bonjour", "madame,", "je", "m'appelle", "Nadia,", "enchantée."], exp: "Nadia is a woman, so <span class='fr'>enchantée</span>." },
      { t: "order", q: "Construisez : <b>Good evening sir, how are you? Very well, thank you.</b>", w: ["Bonsoir", "monsieur,", "comment", "allez-vous ?", "Très", "bien,", "merci."], exp: "In the evening, <span class='fr'>Bonsoir</span> replaces bonjour. The polite question is <span class='fr'>comment allez-vous ?</span> (aller with vous) and the answer <span class='fr'>Très bien, merci.</span>" },
      { t: "gaps", q: "Mini-dialogue avec l'examinateur. Complétez vos réponses :", text: "— Bonjour ! Comment vous appelez-vous ?\n— Je ___ Ahmed.\n— Enchantée. Comment allez-vous ?\n— Je vais ___, merci. Et ___ ?", a: [["m'appelle"], ["bien", "très bien"], ["vous"]], hint: "name verb / well / polite you", exp: "Gap 1: your name with s'appeler: <span class='fr'>Je m'appelle Ahmed.</span> Gap 2: the answer to Comment allez-vous ? is <span class='fr'>Je vais bien</span>. Gap 3: you return the question politely with vous: <span class='fr'>Et vous ?</span>" },
      { t: "teach", topic: "greetings", html: `
<h4>Prénom et nom</h4>
<div class="rule"><span class="fr">le prénom</span> = first name, <span class="fr">le nom</span> = family name (surname). <span class="fr">Mon prénom est Arjun. Mon nom est Sharma.</span> (<span class="fr">mon</span> = my: Lesson 2 explains it.) On a form you will see <span class="fr">Nom</span> and <span class="fr">Prénom</span>. If the examiner asks <span class="fr">Quel est votre nom ?</span>, give your family name, or both: <span class="fr">Je m'appelle Arjun Sharma.</span></div>
<h4>When you don't understand</h4>
<div class="rule">Five phrases to learn by heart, for the exam and for life in Canada:
<table><tr><th>Français</th><th>English</th></tr>
<tr><td><span class="fr">S'il vous plaît.</span></td><td>Please.</td></tr>
<tr><td><span class="fr">Excusez-moi.</span></td><td>Excuse me.</td></tr>
<tr><td><span class="fr">Pardon ?</span></td><td>Sorry? (I didn't hear)</td></tr>
<tr><td><span class="fr">Je ne comprends pas.</span></td><td>I don't understand.</td></tr>
<tr><td><span class="fr">Vous pouvez répéter, s'il vous plaît ?</span></td><td>Can you repeat, please?</td></tr></table></div>
<div class="tcf">If you don't understand a question in the speaking test, don't stay silent: say <span class="fr">Pardon ? Vous pouvez répéter, s'il vous plaît ?</span> It is normal, polite, and it is better than answering the wrong question.</div>
`},
      { t: "mc", topic: "greetings", q: "You didn't hear the examiner's question. You say:", o: ["Vous pouvez répéter, s'il vous plaît ?", "Je vais bien, merci.", "Au revoir madame."], a: 0, exp: "<span class='fr'>Vous pouvez répéter, s'il vous plaît ?</span> = Can you repeat, please? The polite way to ask for the question again." },
      { t: "mc", topic: "greetings", q: "<span class='fr'>Mon prénom est Grace. Mon nom est Okafor.</span> Okafor is…", o: ["her first name", "her family name", "her city"], a: 1, exp: "<span class='fr'>le nom</span> is the family name (Okafor) and <span class='fr'>le prénom</span> is the first name (Grace)." },
      { t: "type", topic: "greetings", q: "Traduisez : <b>Sorry? I don't understand.</b>", a: ["Pardon ? Je ne comprends pas."], alt: ["Pardon, je ne comprends pas.", "Excusez-moi, je ne comprends pas."], hint: "pardon … je ne comprends pas", exp: "<span class='fr'>Pardon ?</span> = Sorry? and <span class='fr'>Je ne comprends pas.</span> = I don't understand. Learn it as one block: ne … pas around the verb comprends." },
      { t: "oral", kid: "o2", mode: "cue", title: "Dites-le en français", items: [{"cue": "Hello, madam.", "fr": "Bonjour madame."}, {"cue": "My name is Arjun Sharma.", "fr": "Je m'appelle Arjun Sharma."}, {"cue": "How are you? (vous)", "fr": "Comment allez-vous ?"}, {"cue": "I'm fine, thank you. And you?", "fr": "Je vais bien, merci. Et vous ?"}, {"cue": "Sorry? Can you repeat, please?", "fr": "Pardon ? Vous pouvez répéter, s'il vous plaît ?"}, {"cue": "I don't understand.", "fr": "Je ne comprends pas."}, {"cue": "Goodbye, sir.", "fr": "Au revoir monsieur."}] }
    ]
  },
  /* ===================== STAGE 3: ÊTRE, QUESTIONS, NEGATIVES ===================== */
  {
    id: "s3", part: 1, minutes: 18, title: "Le verbe être, les questions simples et ne… pas",
    exam: { tcf: "The verb <b>être</b> is in almost every Task 1 answer. If you think in English, you may say <i>je suis vingt ans</i> (from \"I am twenty\"). In French, age uses <b>avoir</b>: <span class='fr'>j'ai vingt ans</span> (Stage 5). The examiner notices this mix-up immediately.",
      tef: "The verb <b>être</b> is everywhere in TEF speaking: in your answers and in your questions (<span class='fr'>Vous êtes … ?</span>). If you think in English, you may say <i>je suis vingt ans</i> (from \"I am twenty\"). In French, age uses <b>avoir</b>: <span class='fr'>j'ai vingt ans</span> (Stage 5). The examiner notices this mix-up immediately." },
    blocks: [
      { t: "teach", topic: "etre", html: `
<h4>The forms of être</h4>
<div class="rule"><table><tr><th>French</th><th>Said</th><th>English</th></tr>
<tr><td><span class="fr">je suis</span></td><td class="ipa">/ʒə sɥi/</td><td>I am</td></tr>
<tr><td><span class="fr">tu es</span></td><td class="ipa">/ty ɛ/</td><td>you are (friend)</td></tr>
<tr><td><span class="fr">il est</span></td><td class="ipa">/i.lɛ/</td><td>he is</td></tr>
<tr><td><span class="fr">elle est</span></td><td class="ipa">/ɛ.lɛ/</td><td>she is</td></tr>
<tr><td><span class="fr">nous sommes</span></td><td class="ipa">/nu sɔm/</td><td>we are</td></tr>
<tr><td><span class="fr">vous êtes</span></td><td class="ipa">/vu.zɛt/</td><td>you are (polite or plural)</td></tr>
<tr><td><span class="fr">ils sont / elles sont</span></td><td class="ipa">/il sɔ̃/ /ɛl sɔ̃/</td><td>they are</td></tr></table>
<span class="fr">es</span> and <span class="fr">est</span> sound the same: <span class="ipa">/ɛ/</span>. In <span class="fr">il est</span> and <span class="fr">elle est</span>, the l links to the next vowel: <span class="ipa">/i.lɛ/</span>, <span class="ipa">/ɛ.lɛ/</span>.</div>
<div class="tip">être is irregular: every form is different. Say the 7 forms out loud 3 times, tapping the sound icon of each one. Your mouth learns faster than your eyes.</div>
`},
      { t: "mc", q: "\"I am\" in French is…", o: ["je es", "je suis", "je est"], a: 1, exp: "être with je is <span class='fr'>je suis</span> <span class='ipa'>/ʒə sɥi/</span>. The final s is silent." },
      { t: "mc", q: "\"She is\" in French is…", o: ["elle es", "elle est", "elle suis"], a: 1, exp: "être with il / elle is <span class='fr'>est</span>: <span class='fr'>elle est</span> <span class='ipa'>/ɛ.lɛ/</span>. The s and t of est are silent." },
      { t: "mc", q: "\"You are\" (to a friend) is…", o: ["tu es", "tu est", "tu suis"], a: 0, exp: "<span class='fr'>tu es</span>. es (tu) and est (il/elle) sound the same but are written differently." },
      { t: "mc", q: "How is <span class='fr'>est</span> pronounced?", o: ["/ɛ/", "/ɛst/", "/ɛs/"], a: 0, exp: "Final consonants are silent (Secret 1): <span class='fr'>est</span> = <span class='ipa'>/ɛ/</span>." },
      { t: "mc", q: "\"We are\" in French is…", o: ["nous êtes", "nous sommes", "nous sont"], a: 1, exp: "être with nous is <span class='fr'>nous sommes</span> <span class='ipa'>/nu sɔm/</span>. It is irregular: learn it by heart." },
      { t: "teach", topic: "etre", html: `
<h4>Who you are: jobs, situation, feelings</h4>
<div class="rule">Use être + a word to say your job, your situation or how you feel. With a job, French does <b>not</b> use "a / an": <span class="fr">Je suis étudiant.</span> (I am a student).</div>
<p>Words for today (tap the sound icon to hear them):</p>
<table><tr><th>Man</th><th>Woman</th><th>English</th></tr>
<tr><td><span class="fr">étudiant</span> <span class="ipa">/e.ty.djɑ̃/</span></td><td><span class="fr">étudiante</span> <span class="ipa">/e.ty.djɑ̃t/</span></td><td>student</td></tr>
<tr><td><span class="fr">professeur</span></td><td><span class="fr">professeure</span></td><td>teacher</td></tr>
<tr><td><span class="fr">ingénieur</span></td><td><span class="fr">ingénieure</span></td><td>engineer</td></tr>
<tr><td><span class="fr">médecin</span></td><td><span class="fr">médecin</span></td><td>doctor</td></tr>
<tr><td><span class="fr">infirmier</span></td><td><span class="fr">infirmière</span></td><td>nurse</td></tr>
<tr><td><span class="fr">marié</span></td><td><span class="fr">mariée</span></td><td>married</td></tr>
<tr><td><span class="fr">content</span> <span class="ipa">/kɔ̃.tɑ̃/</span></td><td><span class="fr">contente</span> <span class="ipa">/kɔ̃.tɑ̃t/</span></td><td>happy</td></tr>
<tr><td><span class="fr">fatigué</span></td><td><span class="fr">fatiguée</span></td><td>tired</td></tr></table>
<p>Small words: <span class="fr">très</span> (very), <span class="fr">et</span> (and), <span class="fr">ou</span> (or), <span class="fr">oui</span> (yes), <span class="fr">non</span> (no), <span class="fr">mon mari</span> (my husband), <span class="fr">ma femme</span> (my wife).</p>
<div class="rule"><b>Masculine and feminine:</b> many words add <b>-e</b> for a woman: <span class="fr">étudiant</span> → <span class="fr">étudiante</span>, <span class="fr">content</span> → <span class="fr">contente</span>, <span class="fr">marié</span> → <span class="fr">mariée</span>. In <span class="fr">étudiante</span> and <span class="fr">contente</span> you now hear the t, because it is no longer the last letter.</div>
<div class="mistake">✗ <i>Je suis <b>un</b> étudiant</i> → ✓ <span class="fr">Je suis étudiant.</span></div>
`},
      { t: "mc", q: "Which sentence is correct?", o: ["Je suis un étudiant.", "Je suis étudiant.", "Je étudiant."], a: 1, exp: "No un / une with a job after être." },
      { t: "mc", q: "A woman says <b>I am married</b>:", o: ["Je suis marié.", "Je suis mariée.", "Je est mariée."], a: 1, exp: "Feminine adds an e: <span class='fr'>mariée</span>. Same sound." },
      { t: "gaps", q: "Complétez avec être :", text: "Je ___ ingénieur et ma femme ___ médecin.", a: [["suis"], ["est"]], hint: "je … / ma femme = she …", exp: "Gap 1: je + être = <span class='fr'>suis</span>. Gap 2: <span class='fr'>ma femme</span> is one person, like elle, so être = <span class='fr'>est</span>. No article before a job: <span class='fr'>Je suis ingénieur.</span>" },
      { t: "gaps", q: "Complétez avec être :", text: "Il ___ étudiant et elle ___ étudiante.", a: [["est"], ["est"]], hint: "Same form for he and she", exp: "il and elle both use the same form of être: <span class='fr'>est</span>. Only the job changes: étudiant for a man, étudiante for a woman." },
      { t: "type", q: "Traduisez (vous êtes un homme) : <b>I am a student.</b>", a: ["Je suis étudiant."], alt: ["Je suis étudiante."], hint: "Remember: no \"un\"", exp: "je + être = <span class='fr'>je suis</span>, and a man is <span class='fr'>étudiant</span> (a woman writes étudiante). No article before a job after être." },
      { t: "type", q: "Traduisez : <b>She is a teacher.</b>", a: ["Elle est professeur."], alt: ["Elle est professeure.", "Elle est prof."], hint: "elle + être + job, no article", exp: "<span class='fr'>Elle est professeure.</span> or <span class='fr'>Elle est professeur.</span> Both are accepted." },
      { t: "order", q: "Construisez (une femme parle) : <b>I am a student and I am very happy.</b>", w: ["Je", "suis", "étudiante", "et", "je", "suis", "très", "contente."], exp: "A woman speaks, so both words take the feminine -e: <span class='fr'>étudiante</span>, <span class='fr'>contente</span>. <span class='fr'>très</span> = very." },
      { t: "order", q: "Construisez : <b>My husband is an engineer and he is happy.</b>", w: ["Mon", "mari", "est", "ingénieur", "et", "il", "est", "content."], exp: "<span class='fr'>mon mari</span> = my husband. il + être = <span class='fr'>est</span>, no article before a job (<span class='fr'>ingénieur</span>), and a man is <span class='fr'>content</span>." },
      { t: "teach", topic: "negation", html: `
<h4>Asking a simple question</h4>
<div class="rule">In spoken French, the easiest question is a normal sentence with your <b>voice going up</b> at the end. In writing, add a question mark, with a space before it:
<table><tr><th>Statement</th><th>Question</th></tr>
<tr><td><span class="fr">Vous êtes étudiant.</span> (voice goes down)</td><td><span class="fr">Vous êtes étudiant ?</span> (voice goes up)</td></tr>
<tr><td><span class="fr">Tu es fatigué.</span></td><td><span class="fr">Tu es fatigué ?</span></td></tr></table>
Answer with <span class="fr">oui</span> (yes) or <span class="fr">non</span> (no) and a full sentence: <span class="fr">Oui, je suis étudiant.</span></div>
<div class="tcf"><span data-exam="tcf">This is exactly how the examiner asks many Task 1 questions: <span class="fr">Vous êtes marié ?</span> <span class="fr">Vous êtes étudiant ?</span> Listen for the rising voice: it tells you a question is coming.</span><span data-exam="tef">In TEF Section A, <b>you</b> ask the questions, and this is the easiest way: <span class="fr">Vous êtes étudiant ?</span> Make your voice clearly go up, so the examiner hears a question and not a statement.</span></div>
<h4>Saying no: ne … pas</h4>
<div class="rule">To make a sentence negative, put <b>ne</b> before the verb and <b>pas</b> after it:
<table><tr><th>Yes</th><th>No</th></tr>
<tr><td><span class="fr">Je suis marié.</span></td><td><span class="fr">Je ne suis pas marié.</span></td></tr>
<tr><td><span class="fr">Tu es fatigué.</span></td><td><span class="fr">Tu n'es pas fatigué.</span></td></tr>
<tr><td><span class="fr">Elle est médecin.</span></td><td><span class="fr">Elle n'est pas médecin.</span></td></tr></table>
Before a vowel, <b>ne</b> becomes <b>n'</b> (elision, Secret 5): <span class="fr">n'es</span>, <span class="fr">n'est</span>.</div>
<div class="mistake">✗ <i>Je suis ne pas marié</i> → ✓ <span class="fr">Je ne suis pas marié.</span> The verb goes <b>between</b> ne and pas. In the street you will hear <i>Je suis pas marié</i> without ne: never in the exam.</div>
<div class="tcf">Don't stop at "no". <span class="fr">Non, je ne suis pas étudiant, je suis ingénieur.</span> A negative + the real information = a full answer.</div>
`},
      { t: "mc", q: "How do you turn <span class='fr'>Vous êtes médecin.</span> into a spoken question?", o: ["Say it with your voice going up at the end", "Add \"non\" at the end", "Change êtes to est"], a: 0, exp: "Intonation: <span class='fr'>Vous êtes médecin ?</span> with a rising voice." },
      { t: "mc", q: "What is the negative of <span class='fr'>Je suis fatigué</span>?", o: ["Je suis ne pas fatigué.", "Je ne suis pas fatigué.", "Je pas suis fatigué."], a: 1, exp: "ne before the verb, pas after it: <span class='fr'>Je ne suis pas fatigué.</span>" },
      { t: "mc", q: "<span class='fr'>Elle ___ pas infirmière.</span>", o: ["ne est", "n'est", "est ne"], a: 1, exp: "ne + est → <span class='fr'>n'est</span> (elision before a vowel)." },
      { t: "type", q: "Traduisez (à un ami) : <b>Are you tired?</b>", a: ["Tu es fatigué ?"], alt: ["Tu es fatiguée ?", "Es-tu fatigué ?", "Es-tu fatiguée ?"], hint: "tu es + tired, with a question mark", exp: "<span class='fr'>Tu es fatigué ?</span> A normal sentence, voice going up." },
      { t: "type", q: "Traduisez : <b>I am not married.</b>", a: ["Je ne suis pas marié."], alt: ["Je ne suis pas mariée."], hint: "je ne … pas", exp: "The negative goes around the verb: <span class='fr'>ne</span> before suis, <span class='fr'>pas</span> after it: <span class='fr'>Je ne suis pas marié.</span> A woman writes mariée." },
      { t: "type", q: "Traduisez : <b>He is not a doctor.</b>", a: ["Il n'est pas médecin."], hint: "il n'… pas, no article", exp: "ne becomes <span class='fr'>n'</span> before the vowel of est: <span class='fr'>Il n'est pas médecin.</span> No article before a job." },
      { t: "gaps", q: "Complétez :", text: "— Tu ___ fatigué ?\n— Non, je ne ___ pas fatigué, je suis content.", a: [["es"], ["suis"]], hint: "tu … / je …", exp: "Gap 1: tu + être = <span class='fr'>es</span> (Tu es fatigué ?). Gap 2: the answer is about you, so je + être = <span class='fr'>suis</span>, inside ne … pas: <span class='fr'>je ne suis pas fatigué</span>." },
      { t: "order", q: "Construisez (question avec vous) : <b>Are you a teacher or are you a student?</b>", w: ["Vous", "êtes", "professeur", "ou", "vous", "êtes", "étudiant ?"], exp: "With vous, être is <span class='fr'>êtes</span> <span class='ipa'>/vu.zɛt/</span> (liaison z). <span class='fr'>ou</span> = or. Your voice goes up at the end because it is a question." },
      { t: "gaps", q: "L'examinateur demande votre profession. Complétez :", text: "— Vous êtes étudiant ?\n— Non, je ne ___ pas étudiant, je ___ ingénieur.", a: [["suis"], ["suis"]], hint: "je … twice", exp: "Gap 1: inside ne … pas, être with je: <span class='fr'>je ne suis pas étudiant</span>. Gap 2: then the real information, again with je: <span class='fr'>je suis ingénieur</span>. A negative followed by the truth is a full exam answer." },
      { t: "oral", kid: "o3", mode: "cue", title: "Transformez la phrase à voix haute", items: [{"cue": "<span class='fr'>Je suis fatigué.</span> → tu", "fr": "Tu es fatigué."}, {"cue": "<span class='fr'>Elle est médecin.</span> → negative", "fr": "Elle n'est pas médecin."}, {"cue": "<span class='fr'>Vous êtes étudiant.</span> → question", "fr": "Vous êtes étudiant ?"}, {"cue": "I'm not married. (a man)", "fr": "Je ne suis pas marié."}, {"cue": "Are you a student? (vous, to a woman)", "fr": "Vous êtes étudiante ?"}, {"cue": "<span class='fr'>Tu es fatigué.</span> → negative", "fr": "Tu n'es pas fatigué."}] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : 4 questions sur vous", isBreak: true },
  /* ===================== STAGE 4: NATIONALITY ===================== */
  {
    id: "s4", part: 2, minutes: 15, title: "La nationalité et le pays : je suis…, je viens de…",
    exam: { tcf: "<span class='fr'>Vous venez d'où ?</span> is one of the classic Task 1 questions. The examiner listens for two things: the right small word (<b>du, de, d', des</b>) and the feminine form if you are a woman. <span class='fr'>indienne</span> does not sound like <span class='fr'>indien</span>, so this mistake is heard, not only written.",
      tef: "<span class='fr'>Vous venez d'où ?</span> is a question you can ask in TEF Section A, and one you will answer in every conversation in Canada. The examiner listens for two things: the right small word (<b>du, de, d', des</b>) and the feminine form if you are a woman. <span class='fr'>indienne</span> does not sound like <span class='fr'>indien</span>, so this mistake is heard, not only written." },
    blocks: [
      { t: "teach", topic: "nationality", html: `
<h4>Nationalities: masculine and feminine</h4>
<div class="rule">Your nationality goes after être: <span class="fr">Je suis indien.</span> A woman uses the feminine form: <span class="fr">Je suis indienne.</span>
<table><tr><th>Man</th><th>Woman</th><th>English</th></tr>
<tr><td><span class="fr">canadien</span> <span class="ipa">/ka.na.djɛ̃/</span></td><td><span class="fr">canadienne</span> <span class="ipa">/ka.na.djɛn/</span></td><td>Canadian</td></tr>
<tr><td><span class="fr">indien</span> <span class="ipa">/ɛ̃.djɛ̃/</span></td><td><span class="fr">indienne</span> <span class="ipa">/ɛ̃.djɛn/</span></td><td>Indian</td></tr>
<tr><td><span class="fr">nigérian</span></td><td><span class="fr">nigériane</span></td><td>Nigerian</td></tr>
<tr><td><span class="fr">camerounais</span></td><td><span class="fr">camerounaise</span></td><td>Cameroonian</td></tr>
<tr><td><span class="fr">philippin</span></td><td><span class="fr">philippine</span></td><td>Filipino</td></tr>
<tr><td><span class="fr">brésilien</span></td><td><span class="fr">brésilienne</span></td><td>Brazilian</td></tr>
<tr><td><span class="fr">iranien</span></td><td><span class="fr">iranienne</span></td><td>Iranian</td></tr>
<tr><td><span class="fr">marocain</span></td><td><span class="fr">marocaine</span></td><td>Moroccan</td></tr>
<tr><td><span class="fr">chinois</span></td><td><span class="fr">chinoise</span></td><td>Chinese</td></tr>
<tr><td><span class="fr">français</span> <span class="ipa">/fʁɑ̃.sɛ/</span></td><td><span class="fr">française</span> <span class="ipa">/fʁɑ̃.sɛz/</span></td><td>French</td></tr>
<tr><td><span class="fr">russe</span></td><td><span class="fr">russe</span></td><td>Russian</td></tr></table>
<b>The patterns:</b> most words add <b>-e</b>. Words ending in <b>-ien</b> double the n: <b>-ienne</b>. Words already ending in <b>-e</b> don't change.</div>
<div class="mistake">nationalities take a <b>small letter</b> in French: <span class="fr">Je suis indien.</span> (✗ <i>Indien</i>). Countries keep a capital: <span class="fr">l'Inde</span> (India).</div>
`},
      { t: "mc", q: "Feminine of <span class='fr'>camerounais</span>:", o: ["camerounaisse", "camerounaise", "camerounais"], a: 1, exp: "Add e: <span class='fr'>camerounaise</span>. Now you hear the s, as /z/." },
      { t: "mc", q: "Feminine of <span class='fr'>canadien</span>:", o: ["canadiene", "canadienne", "canadien"], a: 1, exp: "-ien → -ienne: <span class='fr'>canadienne</span>." },
      { t: "mc", q: "Feminine of <span class='fr'>russe</span>:", o: ["russee", "russe", "russienne"], a: 1, exp: "It already ends in e: no change." },
      { t: "mc", q: "Which is written correctly?", o: ["Je suis Indien.", "Je suis indien.", "Je suis inde."], a: 1, exp: "Small letter for nationalities." },
      { t: "type", q: "Traduisez (vous êtes une femme) : <b>I am Canadian.</b>", a: ["Je suis canadienne."], hint: "-ien becomes -ienne", exp: "<span class='fr'>Je suis canadienne.</span> Small c, double n." },
      { t: "teach", topic: "countries", html: `
<h4>Where you come from: je viens de…</h4>
<div class="rule"><b>venir</b> = to come: <span class="fr">je viens</span> <span class="ipa">/ʒə vjɛ̃/</span>, <span class="fr">tu viens</span>, <span class="fr">il vient / elle vient</span>, <span class="fr">vous venez</span>.<br>
The examiner asks: <span class="fr">Vous venez d'où ?</span> = Where do you come from? (<span class="fr">où</span> = where)</div>
<div class="rule">Country names are often spelled differently in French. Today, learn the whole sentence for each country. The small word after <b>viens</b> changes (<b>du, de, d', des</b>): Lesson 2 explains the rule. If your country is not here, the sentence builder later in this lesson gives you yours.
<table><tr><th>English</th><th>Le pays</th><th>I come from…</th></tr>
<tr><td>Canada</td><td><span class="fr">le Canada</span></td><td><span class="fr">Je viens du Canada.</span></td></tr>
<tr><td>France</td><td><span class="fr">la France</span></td><td><span class="fr">Je viens de France.</span></td></tr>
<tr><td>India</td><td><span class="fr">l'Inde</span></td><td><span class="fr">Je viens d'Inde.</span></td></tr>
<tr><td>the Philippines</td><td><span class="fr">les Philippines</span></td><td><span class="fr">Je viens des Philippines.</span></td></tr>
<tr><td>Nigeria</td><td><span class="fr">le Nigeria</span></td><td><span class="fr">Je viens du Nigeria.</span></td></tr>
<tr><td>Cameroon</td><td><span class="fr">le Cameroun</span></td><td><span class="fr">Je viens du Cameroun.</span></td></tr>
<tr><td>Brazil</td><td><span class="fr">le Brésil</span></td><td><span class="fr">Je viens du Brésil.</span></td></tr>
<tr><td>Colombia</td><td><span class="fr">la Colombie</span></td><td><span class="fr">Je viens de Colombie.</span></td></tr>
<tr><td>Iran</td><td><span class="fr">l'Iran</span></td><td><span class="fr">Je viens d'Iran.</span></td></tr>
<tr><td>Lebanon</td><td><span class="fr">le Liban</span></td><td><span class="fr">Je viens du Liban.</span></td></tr></table>
A pattern you can already see: <b>le</b> country → <b>du</b>, <b>la</b> country → <b>de</b>, a vowel → <b>d'</b>, <b>les</b> → <b>des</b>.</div>
<div class="mistake">✗ <i>Je viens de le Canada</i> → ✓ <span class="fr">Je viens du Canada.</span></div>
`},
      { t: "mc", q: "<span class='fr'>le Canada</span> → I come from Canada:", o: ["Je viens de Canada.", "Je viens du Canada.", "Je viens de le Canada."], a: 1, exp: "A <b>le</b> country takes <b>du</b>: <span class='fr'>Je viens du Canada.</span> (de + le always becomes du.)" },
      { t: "mc", q: "<span class='fr'>la France</span> → I come from France:", o: ["Je viens de France.", "Je viens du France.", "Je viens de la France."], a: 0, exp: "A <b>la</b> country takes just <b>de</b>: <span class='fr'>Je viens de France.</span>" },
      { t: "mc", q: "<span class='fr'>l'Inde</span> → I come from India:", o: ["Je viens de Inde.", "Je viens du Inde.", "Je viens d'Inde."], a: 2, exp: "<span class='fr'>Inde</span> starts with a vowel, so de becomes <b>d'</b>: <span class='fr'>Je viens d'Inde.</span>" },
      { t: "mc", q: "<span class='fr'>les Philippines</span> → I come from the Philippines:", o: ["Je viens des Philippines.", "Je viens de Philippines.", "Je viens du Philippines."], a: 0, exp: "A <b>les</b> country (plural) takes <b>des</b>: <span class='fr'>Je viens des Philippines.</span>" },
      { t: "type", q: "Traduisez : <b>I come from Cameroon.</b>", a: ["Je viens du Cameroun."], hint: "le Cameroun → du", exp: "<span class='fr'>le Cameroun</span> is masculine, and de + le becomes <span class='fr'>du</span>: <span class='fr'>Je viens du Cameroun.</span>" },
      { t: "teach", topic: "countries", html: `<h4>Now both together</h4><div class="tcf">In the exam, give both: nationality (être) and country (venir de). <span class="fr">Je suis indien, je viens d'Inde.</span> Two sentences instead of one word.</div>` },
      { t: "gaps", q: "Un homme du Brésil. Complétez :", text: "Je suis ___ et je viens ___ Brésil.", a: [["brésilien"], ["du"]], hint: "masculine nationality / de + le", exp: "Gap 1: a man from Brazil is <span class='fr'>brésilien</span> (no capital letter). Gap 2: <span class='fr'>le Brésil</span> is masculine, so de + le = <span class='fr'>du</span>: <span class='fr'>du Brésil</span>." },
      { t: "gaps", q: "Une femme de Colombie. Complétez :", text: "Elle est ___ et elle vient ___ Colombie.", a: [["colombienne"], ["de"]], hint: "-ien → -ienne / feminine country", tip: "colombien / colombienne = Colombian", exp: "Gap 1: a woman, so the feminine <span class='fr'>colombienne</span> (-ien → -ienne). Gap 2: <span class='fr'>la Colombie</span> is feminine, so just <span class='fr'>de</span>: <span class='fr'>de Colombie</span>." },
      { t: "gaps", q: "Complétez (vous êtes un homme du Nigeria) :", text: "— Vous venez d'où ?\n— Je ___ du Nigeria, je suis ___.", a: [["viens"], ["nigérian"]], hint: "venir with je / nationality", exp: "Gap 1: venir with je is <span class='fr'>je viens</span>. Gap 2: a man from Nigeria is <span class='fr'>nigérian</span> (a woman: nigériane). Nationalities have no capital letter in French." },
      { t: "type", q: "Traduisez : <b>She is French and she comes from France.</b>", a: ["Elle est française et elle vient de France."], hint: "elle est … et elle vient de …", exp: "A woman: <span class='fr'>française</span>, with no capital letter. <span class='fr'>la France</span> is feminine, so <span class='fr'>de France</span>. venir with elle is <span class='fr'>vient</span>." },
      { t: "order", q: "Construisez (une femme parle) : <b>I am Iranian and I come from Iran.</b>", w: ["Je", "suis", "iranienne", "et", "je", "viens", "d'Iran."], exp: "A woman speaks: <span class='fr'>iranienne</span> (-ien → -ienne). <span class='fr'>l'Iran</span> starts with a vowel, so de becomes <span class='fr'>d'</span>: <span class='fr'>d'Iran</span>." },
      { t: "order", q: "Construisez : <b>My husband is Filipino, he comes from the Philippines.</b>", w: ["Mon", "mari", "est", "philippin,", "il", "vient", "des", "Philippines."], exp: "A man: <span class='fr'>philippin</span>. <span class='fr'>les Philippines</span> is plural, so de + les = <span class='fr'>des</span>: <span class='fr'>il vient des Philippines</span>." },
      { t: "oral", kid: "o4", mode: "cue", title: "Dites-le en français", items: [{"cue": "I'm Indian (a man), I come from India.", "fr": "Je suis indien, je viens d'Inde."}, {"cue": "I come from Brazil.", "fr": "Je viens du Brésil."}, {"cue": "I come from the Philippines.", "fr": "Je viens des Philippines."}, {"cue": "I come from Colombia.", "fr": "Je viens de Colombie."}, {"cue": "I'm Indian. (a woman)", "fr": "Je suis indienne."}, {"cue": "Where do you come from? (vous)", "fr": "Vous venez d'où ?"}] }
    ]
  },
  /* ===================== STAGE 5: NUMBERS AND AGE ===================== */
  {
    id: "s5", part: 2, minutes: 20, title: "Les nombres de 0 à 20 et l'âge : j'ai … ans",
    exam: { tcf: "<span class='fr'>Quel âge avez-vous ?</span> comes up in nearly every Task 1. Answer with a full sentence, <span class='fr'>J'ai vingt ans</span>, and make the liaison. Numbers also come back in the listening test (prices, times, phone numbers), so learn 0 to 20 perfectly now.",
      tef: "Numbers come back everywhere in the TEF: in the listening test (prices, times, phone numbers) and in Section A, where you often ask about prices and times. Learn 0 to 20 perfectly now, and always give your age with avoir: <span class='fr'>J'ai vingt ans</span>." },
    blocks: [
      { t: "teach", topic: "numbers", html: `
<h4>Numbers 0 to 20</h4>
<p>Tap the sound icon of each number to hear it.</p>
<div class="numgrid">
${[["0","zéro","ze.ʁo"],["1","un","ɛ̃"],["2","deux","dø"],["3","trois","tʁwa"],["4","quatre","katʁ"],["5","cinq","sɛ̃k"],["6","six","sis"],["7","sept","sɛt"],["8","huit","ɥit"],["9","neuf","nœf"],["10","dix","dis"],["11","onze","ɔ̃z"],["12","douze","duz"],["13","treize","tʁɛz"],["14","quatorze","ka.tɔʁz"],["15","quinze","kɛ̃z"],["16","seize","sɛz"],["17","dix-sept","di.sɛt"],["18","dix-huit","di.zɥit"],["19","dix-neuf","diz.nœf"],["20","vingt","vɛ̃"]].map(([n,w,p])=>`<div class="num"><b>${n}</b><span class="fr">${w}</span><span class="ipa">/${p}/</span></div>`).join("")}
</div>
<div class="rule"><ul style="margin:0">
<li><span class="fr">sept</span> <span class="ipa">/sɛt/</span>: the p is silent.</li>
<li><span class="fr">vingt</span> <span class="ipa">/vɛ̃/</span>: the g and t are silent.</li>
<li><span class="fr">six</span> <span class="ipa">/sis/</span> and <span class="fr">dix</span> <span class="ipa">/dis/</span>: alone, the x sounds like /s/.</li>
<li>17, 18, 19 are "ten-seven, ten-eight, ten-nine", with hyphens: <span class="fr">dix-sept</span>, <span class="fr">dix-huit</span>, <span class="fr">dix-neuf</span>.</li></ul></div>
<div class="mistake"><span class="fr">seize</span> (16) looks like English "six" but means sixteen. <span class="fr">douze</span> (12) and <span class="fr">deux</span> (2) are easy to mix up.</div>
`},
      { t: "mc", q: "7 en français :", o: ["six", "sept", "seize"], a: 1, exp: "<span class='fr'>sept</span> <span class='ipa'>/sɛt/</span>: the p is silent, the final t is heard." },
      { t: "mc", q: "15 en français :", o: ["quinze", "quatorze", "cinq"], a: 0, exp: "<span class='fr'>quinze</span> = 15. Numbers 11 to 16 end in -ze: onze, douze, treize, quatorze, quinze, seize." },
      { t: "mc", q: "12 en français :", o: ["deux", "douze", "dix"], a: 1, exp: "<span class='fr'>douze</span> = 12. Don't mix it up with deux (2): douze has the -ze ending of 11 to 16." },
      { t: "mc", q: "<span class='fr'>seize</span> means…", o: ["6", "16", "7"], a: 1, exp: "<span class='fr'>seize</span> = 16, the last of the -ze numbers (11 to 16). From 17, French says dix-sept (10 + 7)." },
      { t: "mc", q: "<span class='fr'>dix-neuf</span> means…", o: ["9", "19", "10"], a: 1, exp: "dix (10) + neuf (9) = 19." },
      { t: "mc", q: "In <span class='fr'>sept</span>, the p is…", o: ["pronounced", "silent"], a: 1, exp: "The p of sept is never pronounced: <span class='fr'>sept</span> <span class='ipa'>/sɛt/</span>. Only the final t is heard." },
      { t: "type", q: "Écrivez en lettres : <b>14</b>", a: ["quatorze"], hint: "starts with quat…", exp: "<span class='fr'>quatorze</span> = 14, one of the -ze numbers (11 to 16). Watch the spelling: quat-orze." },
      { t: "type", q: "Écrivez en lettres : <b>18</b>", a: ["dix-huit"], alt: ["dix huit"], hint: "ten-eight, with a hyphen", exp: "From 17 to 19, French says 10 + the number, with a hyphen: dix + huit = <span class='fr'>dix-huit</span>." },
      { t: "type", q: "Écrivez en lettres : <b>20</b>", a: ["vingt"], hint: "5 letters, two silent at the end", exp: "<span class='fr'>vingt</span> = 20. The g and t are silent: <span class='ipa'>/vɛ̃/</span>." },
      { t: "teach", topic: "age", html: `
<h4>Your age: avoir + number + ans</h4>
<div class="rule">French doesn't say "I am 20". It says "I <b>have</b> 20 years": <span class="fr">J'ai vingt ans.</span> The verb is <b>avoir</b> (to have):
<table><tr><th>French</th><th>Said</th><th>English</th></tr>
<tr><td><span class="fr">j'ai</span></td><td class="ipa">/ʒe/</td><td>I have</td></tr>
<tr><td><span class="fr">tu as</span></td><td class="ipa">/ty a/</td><td>you have (friend)</td></tr>
<tr><td><span class="fr">il a / elle a</span></td><td class="ipa">/i.la/ /ɛ.la/</td><td>he / she has</td></tr>
<tr><td><span class="fr">vous avez</span></td><td class="ipa">/vu.za.ve/</td><td>you have (polite)</td></tr></table>
The examiner asks: <span class="fr">Quel âge avez-vous ?</span> = How old are you? You answer: <span class="fr">J'ai … ans.</span> (<span class="fr">ans</span> = years)</div>
<div class="rule"><b>Liaison with ans:</b> <span class="fr">un an</span> <span class="ipa">/ɛ̃.nɑ̃/</span>, <span class="fr">deux ans</span> <span class="ipa">/dø.zɑ̃/</span>, <span class="fr">trois ans</span> <span class="ipa">/tʁwa.zɑ̃/</span>, <span class="fr">six ans</span> <span class="ipa">/si.zɑ̃/</span>, <span class="fr">dix ans</span> <span class="ipa">/di.zɑ̃/</span>, <span class="fr">neuf ans</span> <span class="ipa">/nœ.vɑ̃/</span>, <span class="fr">vingt ans</span> <span class="ipa">/vɛ̃.tɑ̃/</span>.</div>
<div class="mistake">✗ <i>Je suis vingt ans</i> → ✓ <span class="fr">J'ai vingt ans.</span> ✗ <i>J'ai vingt</i> → ✓ <span class="fr">J'ai vingt ans.</span> In French you must say "years".</div>
<p>Family words for the exercises: <span class="fr">mon fils</span> <span class="ipa">/mɔ̃ fis/</span> (my son), <span class="fr">ma fille</span> <span class="ipa">/ma fij/</span> (my daughter), <span class="fr">mon frère</span> (my brother), <span class="fr">ma sœur</span> <span class="ipa">/ma sœʁ/</span> (my sister). <span class="fr">mon</span> = my before a man, <span class="fr">ma</span> = my before a woman (Lesson 2 explains this).</p>
<div class="tip"><b>Over 20?</b> Learn your real age today: <span class="fr">trente</span> (30), <span class="fr">quarante</span> (40), <span class="fr">cinquante</span> (50), <span class="fr">soixante</span> (60). Add the unit with a hyphen: <span class="fr">trente-deux</span> (32). For 21, 31, 41: <span class="fr">vingt et un</span>, <span class="fr">trente et un</span>.</div>
`},
      { t: "mc", q: "<span class='fr'>dix ans</span> is pronounced…", o: ["/dis.ɑ̃/", "/di.zɑ̃/", "/diks.ɑ̃/"], a: 1, exp: "Liaison: the silent x of dix wakes up as <span class='ipa'>/z/</span> before the vowel of ans: <span class='ipa'>/di.zɑ̃/</span>." },
      { t: "mc", q: "Which sentence is correct?", o: ["Je suis seize ans.", "J'ai seize ans.", "J'ai seize."], a: 1, exp: "avoir + number + ans." },
      { t: "gaps", q: "Complétez :", text: "J'___ dix-sept ___.", a: [["ai"], ["ans"]], hint: "avoir with je / years", exp: "Gap 1: age uses avoir, not être: <span class='fr'>j'ai</span>. Gap 2: French always adds <span class='fr'>ans</span> (years) after the number: <span class='fr'>J'ai dix-sept ans.</span>" },
      { t: "gaps", q: "Complétez la question et la réponse :", text: "— Quel âge ___-vous ?\n— J'ai vingt ___.", a: [["avez"], ["ans"]], hint: "avoir with vous / years", exp: "Gap 1: age uses avoir, with vous: <span class='fr'>avez-vous</span>. Gap 2: after the number, always <span class='fr'>ans</span>: <span class='fr'>J'ai vingt ans.</span>" },
      { t: "type", q: "Traduisez : <b>I am 19 years old.</b>", a: ["J'ai dix-neuf ans."], alt: ["J'ai 19 ans."], hint: "French says \"I have … years\"", exp: "Age uses avoir, not être: <span class='fr'>j'ai</span> + number + <span class='fr'>ans</span>. 19 = dix-neuf (10 + 9)." },
      { t: "type", q: "Traduisez : <b>She is 11 years old.</b>", a: ["Elle a onze ans."], alt: ["Elle a 11 ans."], hint: "avoir with elle = a", exp: "Age uses avoir: elle + avoir = <span class='fr'>elle a</span>, then the number and <span class='fr'>ans</span>: <span class='fr'>Elle a onze ans.</span>" },
      { t: "order", q: "Construisez : <b>My son is six, my daughter is three.</b>", w: ["Mon", "fils", "a", "six", "ans,", "ma", "fille", "a", "trois", "ans."], exp: "Age uses avoir: <span class='fr'>mon fils a</span>, <span class='fr'>ma fille a</span>, and French always adds <span class='fr'>ans</span> after the number, even when English doesn't." },
      { t: "oral", kid: "o5", mode: "cue", title: "Dites-le en français", items: [{"cue": "16", "fr": "seize"}, {"cue": "12", "fr": "douze"}, {"cue": "17", "fr": "dix-sept"}, {"cue": "I am 20 years old.", "fr": "J'ai vingt ans."}, {"cue": "How old are you? (vous)", "fr": "Quel âge avez-vous ?"}, {"cue": "I'm 19 and I'm a student. (a woman)", "fr": "J'ai dix-neuf ans et je suis étudiante."}, {"cue": "He's 20 and he's an engineer.", "fr": "Il a vingt ans et il est ingénieur."}] },
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> The listening test (39 questions, 35 minutes) starts with short everyday dialogues and messages on familiar topics. Each recording plays <b>once</b>, then you see the question and choose one answer. This dialogue trains exactly that.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> The listening test (40 questions, 40 minutes) starts with short everyday conversations, then public announcements and phone messages. Each recording plays <b>once</b>, and you read the questions <b>before</b> it starts. This dialogue trains exactly that.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the title and guess the topic (a phone call, a school, a job).</li><li><b>During:</b> listen for names, numbers, places, and <i>ne … pas</i> (it changes the answer).</li><li><b>After:</b> the question appears only now. Answer at once: your first idea is usually right.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the questions and find the key word in each one (<i>où, quel âge, qui</i>, a job, a place).</li><li><b>During:</b> listen only for those answers. Names, numbers and <i>ne … pas</i> matter most.</li><li><b>After:</b> answer at once, then go to the next question. Don't stay on one question.</li></ol></div>" } },
      { t: "listen", kid: "l1", id: "d1", title: "Carlos à l'accueil d'une école de langues",
        intro: "Your first listening dialogue. Carlos registers at a language school. Everything in it comes from this lesson. <span class='fr'>l'accueil</span> = the reception desk.",
        lines: [
          { who: "La secrétaire", v: "f", fr: "Bonjour monsieur ! Comment vous appelez-vous ?" },
          { who: "Carlos", v: "m", fr: "Bonjour madame. Je m'appelle Carlos Silva." },
          { who: "La secrétaire", v: "f", fr: "Vous êtes espagnol ?" },
          { who: "Carlos", v: "m", fr: "Non, je ne suis pas espagnol. Je suis brésilien, je viens du Brésil." },
          { who: "La secrétaire", v: "f", fr: "Quel âge avez-vous ?" },
          { who: "Carlos", v: "m", fr: "J'ai dix-neuf ans." },
          { who: "La secrétaire", v: "f", fr: "Vous êtes étudiant ?" },
          { who: "Carlos", v: "m", fr: "Oui, je suis étudiant." },
          { who: "La secrétaire", v: "f", fr: "Merci, monsieur Silva. Au revoir !" },
          { who: "Carlos", v: "m", fr: "Au revoir madame." }
        ] },
      { t: "mc", kid: "l2", topic: "numbers", q: "Carlos vient d'où ?", o: ["d'Espagne", "du Brésil", "du Mexique"], a: 1, exp: "<span class='fr'>Je suis brésilien, je viens du Brésil.</span>" },
      { t: "mc", kid: "l3", topic: "numbers", q: "Quel âge a Carlos ?", o: ["9 ans", "19 ans", "17 ans"], a: 1, exp: "<span class='fr'>J'ai dix-neuf ans.</span> dix-neuf = 19." },
      { t: "mc", kid: "l4", topic: "numbers", q: "Vrai ou faux : Carlos est espagnol.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>Non, je ne suis pas espagnol.</span>" },
      { t: "mc", kid: "l5", topic: "numbers", q: "Carlos est…", o: ["médecin", "étudiant", "professeur"], a: 1, exp: "<span class='fr'>Oui, je suis étudiant.</span>" },
      { t: "type", kid: "l6", topic: "numbers", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Il a dix-neuf ans.'>Écouter</button>", a: ["Il a dix-neuf ans."], alt: ["Il a 19 ans."], hint: "avoir for age, with il", exp: "<span class='fr'>Il a dix-neuf ans.</span>" },
    ]
  },
  /* ===================== STAGE 6: TCF TASK 1 ===================== */
  {
    id: "s6", exam_only: "tcf", part: 2, minutes: 15, tcf: true, title: "TCF, tâche 1 : se présenter à l'examinateur",
    exam: "Task 1 lasts 2 minutes, with no preparation time. The questions are about you, so it is the part of the exam where good preparation pays off the most.",
    blocks: [
      { t: "teach", html: `
<h4>The questions you can already answer</h4>
<div class="rule"><table><tr><th>The examiner asks</th><th>Meaning</th><th>Your answer starts with</th></tr>
<tr><td><span class="fr">Comment vous appelez-vous ?</span></td><td>What's your name?</td><td><span class="fr">Je m'appelle…</span></td></tr>
<tr><td><span class="fr">Comment allez-vous ?</span></td><td>How are you?</td><td><span class="fr">Je vais bien, merci.</span></td></tr>
<tr><td><span class="fr">Vous êtes de quelle nationalité ?</span></td><td>What's your nationality?</td><td><span class="fr">Je suis…</span></td></tr>
<tr><td><span class="fr">Vous venez d'où ?</span></td><td>Where do you come from?</td><td><span class="fr">Je viens du / de / d'…</span></td></tr>
<tr><td><span class="fr">Quel âge avez-vous ?</span></td><td>How old are you?</td><td><span class="fr">J'ai … ans.</span></td></tr>
<tr><td><span class="fr">Qu'est-ce que vous faites dans la vie ?</span></td><td>What do you do (for a living)?</td><td><span class="fr">Je suis étudiant / ingénieur…</span></td></tr>
<tr><td><span class="fr">Vous êtes marié ?</span></td><td>Are you married?</td><td><span class="fr">Oui, je suis marié. / Non, je ne suis pas marié.</span></td></tr></table></div>
<h4>Model answer (only today's French)</h4>
<div class="model"><span class="fr">Bonjour madame ! Je m'appelle Arjun. Je vais bien, merci. Et vous ? Je suis indien, je viens d'Inde. J'ai vingt ans. Je suis étudiant. Je ne suis pas marié.</span></div>
<div class="tcf">Never answer with one word. If the examiner asks <span class="fr">Vous venez d'où ?</span>, don't just say "Inde". Say <span class="fr">Je viens d'Inde, je suis indien.</span> Full sentences show the examiner your grammar, and that is where the points are.</div>
`},
      { t: "teach", kid: "st1", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1.</b> Answer every question in <b>two sentences</b>: the answer, then one detail. Never one word. If you need a second, say <span class=\"fr\">Euh…</span> and go on. If you don't understand: <span class=\"fr\">Pardon ? Vous pouvez répéter, s'il vous plaît ?</span></div><div class=\"rule\"><b>Modèle à réutiliser</b> (change the words in … for your own):<ul style=\"margin:4px 0\"><li><span class=\"fr\">Je m'appelle …</span></li><li><span class=\"fr\">Je suis … (nationalité), je viens de / du / d' …</span></li><li><span class=\"fr\">J'ai … ans.</span></li><li><span class=\"fr\">Je suis … (travail ou études).</span></li></ul></div>" },
      { t: "mc", topic: "questions", q: "The examiner asks <span class='fr'>Vous venez d'où ?</span> This means:", o: ["What is your name?", "Where do you come from?", "How old are you?"], a: 1, exp: "<span class='fr'>venir</span> = to come, <span class='fr'>d'où</span> = from where." },
      { t: "mc", topic: "age", q: "<span class='fr'>Quel âge avez-vous ?</span> means:", o: ["How are you?", "How old are you?", "What do you do?"], a: 1, exp: "<span class='fr'>quel âge</span> = what age. Literally \"What age do you have?\", because age uses avoir. Answer with <span class='fr'>J'ai … ans</span>." },
      { t: "mc", topic: "questions", q: "<span class='fr'>Qu'est-ce que vous faites dans la vie ?</span> asks about…", o: ["your job or studies", "your country", "your age"], a: 0, exp: "\"What do you do in life?\" Answer: <span class='fr'>Je suis étudiant / ingénieur…</span>" },
      { t: "mc", topic: "age", q: "The examiner asks <span class='fr'>Quel âge avez-vous ?</span> Which answer gets the most credit?", o: ["Vingt.", "J'ai vingt ans.", "Je suis vingt ans."], a: 1, exp: "A full, correct sentence." },
      { t: "mc", topic: "negation", q: "<span class='fr'>Vous êtes marié ?</span> You are not. The best answer:", o: ["Non.", "Non, je ne suis pas marié.", "Non, je suis pas marié."], a: 1, exp: "A full negative with ne … pas." },
      { t: "type", topic: "countries", q: "You are Arjun, from India. Answer: <span class='fr'>Vous venez d'où ?</span>", a: ["Je viens d'Inde."], alt: ["Je viens d'Inde, je suis indien.", "Je suis indien, je viens d'Inde."], hint: "l'Inde → d'", exp: "<span class='fr'>l'Inde</span> starts with a vowel, so de becomes <span class='fr'>d'</span>: <span class='fr'>Je viens d'Inde.</span> Even better for the exam: add <span class='fr'>je suis indien</span>." },
      { t: "type", topic: "age", q: "You are Arjun (20 years old). Answer: <span class='fr'>Quel âge avez-vous ?</span>", a: ["J'ai vingt ans."], alt: ["J'ai 20 ans."], hint: "j'ai … ans", exp: "Age uses avoir: <span class='fr'>J'ai vingt ans.</span> with the liaison <span class='ipa'>/ʒe vɛ̃.tɑ̃/</span>: the t of vingt is heard before ans." },
      { t: "order", topic: "countries", q: "Construisez la phrase d'Arjun : <b>My name is Arjun and I come from India.</b>", w: ["Je", "m'appelle", "Arjun", "et", "je", "viens", "d'Inde."], exp: "Two facts in one sentence, linked with <span class='fr'>et</span>." },
      { t: "builder" },
      { t: "oral", kid: "o6", mode: "talk", questions: ["<span class=\"fr\">Comment vous appelez-vous ?</span>", "<span class=\"fr\">Vous venez d'où ?</span>", "<span class=\"fr\">Quel âge avez-vous ?</span>", "<span class=\"fr\">Qu'est-ce que vous faites dans la vie ?</span>"], title: "Votre présentation, 3 fois", prompt: "Présentez-vous : votre nom, votre pays, votre âge, votre travail.", rounds: [45, 35, 25], check: "Did you say every part in a full sentence? Is the -e of <i>je m'appelle</i> silent? Did you use <i>je viens du / de / d'</i> correctly?", model: "Bonjour. Je m'appelle Arjun Sharma. Je suis indien, je viens d'Inde. J'ai vingt ans et je suis étudiant.", useBuilder: true },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 6 (TEF): SECTION A ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 15, tcf: true, title: "TEF, préparation à la section A : appeler pour une annonce",
    exam: "In Section A (5 minutes) you read a short <b>advertisement</b> and you phone the person who wrote it, played by the examiner. You must <b>obtain information</b>: you ask about ten questions. Students lose points when they ask two or three questions and then go silent.",
    blocks: [
      { t: "teach", html: `
<div class="info"><b>The real Section A.</b> You get an advertisement, for example a room to rent, a course or an activity. You phone the person and ask questions to get about ten pieces of information: prices, times, place, conditions. In later lessons you will also ask <span class="fr">C'est combien ?</span> (How much is it?), <span class="fr">C'est quand ?</span> (When is it?) and <span class="fr">C'est où ?</span> (Where is it?). Today is a <b>preparation step, not a simulation</b>: you practise the first step with the French you know: a language exchange advert, where asking about the person is normal.</div>
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Cherche partenaire de conversation !</span> <span class="fr">Je suis brésilienne et je suis étudiante, à Montréal.</span> <span class="fr">Appelez Ana.</span></p></div>
<p class="small">cherche = looking for, partenaire de conversation = conversation partner (to practise French together), appelez = call.</p>
<h4>Turn what you know into questions</h4>
<div class="rule">You phone Ana. You already know the two easiest ways to ask a question:
<ul style="margin:4px 0"><li>A normal sentence with your <b>voice going up</b>: <span class="fr">Vous êtes étudiante ?</span></li>
<li>A question word you learned today: <span class="fr">comment</span> (how), <span class="fr">où</span> (where), <span class="fr">quel âge</span> (what age).</li></ul>
<table><tr><th>You want to know…</th><th>You ask (polite)</th></tr>
<tr><td>her or his name</td><td><span class="fr">Comment vous appelez-vous ?</span></td></tr>
<tr><td>where she or he comes from</td><td><span class="fr">Vous venez d'où ?</span></td></tr>
<tr><td>her or his nationality</td><td><span class="fr">Vous êtes brésilienne ?</span> / <span class="fr">Vous êtes brésilien ?</span></td></tr>
<tr><td>if she or he is a student</td><td><span class="fr">Vous êtes étudiante ?</span> / <span class="fr">Vous êtes étudiant ?</span></td></tr>
<tr><td>her or his age (fine for a conversation partner, not for a stranger in a shop)</td><td><span class="fr">Quel âge avez-vous ?</span></td></tr></table></div>
<div class="mistake">✗ <i>Tu t'appelles comment ?</i> on the phone → ✓ <span class="fr">Comment vous appelez-vous ?</span> In Section A you call a stranger: always <b>vous</b>.</div>
<div class="tcf">Start with a greeting and say why you call, then ask one short question at a time and listen to the answer. <span class="fr">Bonjour madame ! Je vous appelle pour l'annonce.</span> (I'm calling about the advert.) Short, correct questions score better than one long question full of mistakes.</div>
`},
      { t: "teach", kid: "sta", html: "<div class=\"tcf\"><b>Stratégie TEF, section A.</b><ol style=\"margin:4px 0\"><li>Read the ad and plan <b>one question per piece of information</b> in it.</li><li>Ask one short question, listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then ask the next one.</li><li>Aim for about 10 questions in the 5 minutes. Never stop after two.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li>To start: <span class=\"fr\">Bonjour madame / monsieur, je vous appelle pour l'annonce.</span></li><li>To ask: <span class=\"fr\">Vous … ?</span> / <span class=\"fr\">Est-ce que … ?</span></li><li>To finish: <span class=\"fr\">Merci, au revoir !</span></li></ul></div>" },
      { t: "mc", topic: "questions", q: "In TEF Section A, you mainly…", o: ["answer questions about yourself", "phone about an advertisement and ask questions to get information", "read a text out loud"], a: 1, exp: "Section A = <b>obtain information</b>: you read an advert, you phone, and you ask the questions." },
      { t: "mc", topic: "questions", q: "You phone Ana. You want to know her name. You ask:", o: ["Tu t'appelles comment ?", "Comment vous appelez-vous ?", "Je m'appelle comment ?"], a: 1, exp: "Polite question with vous: <span class='fr'>Comment vous appelez-vous ?</span>" },
      { t: "mc", topic: "questions", q: "You want to know where she comes from. You ask:", o: ["Vous venez d'où ?", "Je viens d'où ?", "Vous êtes où ?"], a: 0, exp: "<span class='fr'>Vous venez d'où ?</span> = Where do you come from?" },
      { t: "mc", topic: "questions", q: "How do you make <span class='fr'>Vous êtes infirmière.</span> a question when you speak?", o: ["Say it with your voice going up at the end", "Say it more slowly", "Add merci at the end"], a: 0, exp: "Rising intonation: <span class='fr'>Vous êtes infirmière ?</span>" },
      { t: "type", topic: "age", q: "Demandez (avec vous) : <b>How old are you?</b>", a: ["Quel âge avez-vous ?"], hint: "quel âge + avoir with vous", exp: "Age uses avoir. The polite question is <span class='fr'>Quel âge avez-vous ?</span> (literally \"What age do you have?\")." },
      { t: "type", topic: "questions", q: "Demandez à un homme (avec vous) : <b>Are you a student?</b>", a: ["Vous êtes étudiant ?"], hint: "vous êtes + job + ?", exp: "<span class='fr'>Vous êtes étudiant ?</span> with your voice going up." },
      { t: "type", topic: "questions", q: "Demandez à Ana (avec vous) : <b>Are you Brazilian?</b>", a: ["Vous êtes brésilienne ?"], alt: ["Êtes-vous brésilienne ?", "Est-ce que vous êtes brésilienne ?"], hint: "feminine: brésilienne", exp: "vous + être = <span class='fr'>vous êtes</span>, and Ana is a woman, so the feminine <span class='fr'>brésilienne</span> (-ien → -ienne). Your voice goes up to make it a question." },
      { t: "order", topic: "greetings", q: "Construisez : <b>Hello madam, I'm calling about the advert. What is your name?</b>", w: ["Bonjour", "madame,", "je", "vous", "appelle", "pour", "l'annonce.", "Comment", "vous", "appelez-vous ?"], exp: "Greeting first, then why you call (<span class='fr'>je vous appelle pour l'annonce</span>, a phrase to learn as one block), then a short polite question." },
      { t: "gaps", topic: "questions", q: "Complétez vos questions :", text: "— Vous ___ d'où ?\n— Je viens du Brésil.\n— Vous ___ brésilienne ?\n— Oui, je suis brésilienne.", a: [["venez"], ["êtes"]], hint: "venir with vous / être with vous", exp: "Gap 1: venir with vous: <span class='fr'>Vous venez d'où ?</span> Gap 2: être with vous: <span class='fr'>Vous êtes brésilienne ?</span> Your voice goes up at the end of both questions." },
      { t: "builder" },
      { t: "oral", kid: "o6e", mode: "talk", title: "Votre appel, 3 fois", prompt: "Vous appelez Ana pour l'annonce : dites bonjour, présentez-vous, puis posez trois questions.", rounds: [45, 35, 25], check: "Did you start with <i>Bonjour madame, je vous appelle pour l'annonce</i>? Did you use <i>vous</i> in every question? Did your voice go up?", model: "Bonjour madame ! Je vous appelle pour l'annonce. Je m'appelle Arjun, je suis indien. Vous êtes étudiante ? Vous venez d'où ? Comment allez-vous ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 7: READING ===================== */
  {
    id: "s7", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : Sofia se présente", tef: "TEF, compréhension écrite : Sofia se présente" },
    exam: { tcf: "The TCF reading test starts with short, simple texts like this one. And every sentence here is one you can reuse when you talk about yourself.",
      tef: "The TEF reading test (40 questions in 60 minutes) starts with short everyday texts like this one. And every sentence here is one you can reuse when you talk about yourself." },
    blocks: [
      { t: "teach", html: `
<p>Read the text. Tap the sound icon after a sentence to hear it.</p>
<div class="words"><b>New words in this text:</b> <span class="fr">mon ami</span> = my friend, <span class="fr">aujourd'hui</span> = today, <span class="fr">mais</span> = but, <span class="fr">fatigués</span> / <span class="fr">contents</span> = tired / happy (plural, with -s).</div>
<div class="reading">
<p><span class="fr">Bonjour ! Je m'appelle Sofia.</span> <span class="fr">Je suis russe, je viens de Russie.</span> <span class="fr">J'ai dix-neuf ans et je suis étudiante.</span> <span class="fr">Je ne suis pas mariée.</span></p>
<p><span class="fr">Mon ami s'appelle Chidi.</span> <span class="fr">Il est nigérian, il vient du Nigeria.</span> <span class="fr">Il a vingt ans et il est ingénieur.</span></p>
<p><span class="fr">Aujourd'hui, nous sommes fatigués, mais nous sommes très contents !</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "Sofia est de quelle nationalité ?", o: ["nigériane", "russe", "française"], a: 1, exp: "Sofia writes <span class='fr'>Je suis russe, je viens de Russie.</span> russe is the same for men and women." },
      { t: "mc", topic: "reading", q: "Quel âge a Sofia ?", o: ["9", "19", "20"], a: 1, exp: "Sofia writes <span class='fr'>J'ai dix-neuf ans.</span> dix-neuf = 10 + 9 = 19." },
      { t: "mc", topic: "reading", q: "Vrai ou faux : Sofia est mariée.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: Sofia writes <span class='fr'>Je ne suis pas mariée.</span> ne … pas makes the sentence negative." },
      { t: "mc", topic: "reading", q: "Qu'est-ce que Chidi fait dans la vie ?", o: ["Il est étudiant.", "Il est ingénieur.", "Il est médecin."], a: 1, exp: "Sofia writes about Chidi: <span class='fr'>il est ingénieur</span>. The question dans la vie asks about a job or studies." },
      { t: "mc", topic: "reading", q: "Chidi vient d'où ?", o: ["du Nigeria", "d'Inde", "de Russie"], a: 0, exp: "Sofia writes <span class='fr'>Il vient du Nigeria.</span> le Nigeria is masculine, so du." },
      { t: "mc", topic: "reading", q: "Vrai ou faux : Aujourd'hui, Sofia et Chidi sont fatigués, mais très contents.", o: ["Vrai", "Faux"], a: 0, exp: "Vrai: they write <span class='fr'>nous sommes fatigués, mais nous sommes très contents</span>. mais = but." },
      { t: "type", topic: "reading", q: "Imaginez que vous êtes Sofia (relisez son texte). Répondez à sa place, avec je : <span class='fr'>Qu'est-ce que vous faites dans la vie ?</span>", a: ["Je suis étudiante."], alt: ["Je suis étudiante, j'ai dix-neuf ans."], hint: "Sofia is a woman: feminine form", exp: "In her text Sofia writes <span class='fr'>je suis étudiante</span>. You answer as Sofia, with je, and with the feminine étudiante because Sofia is a woman." }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s7d", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : un message", tef: "TEF, compréhension écrite : une annonce" },
    exam: { tcf: "The TCF reading test (39 questions, 60 minutes) starts with very simple messages and short letters, then ads, menus and timetables. For each question, one answer is correct.", tef: "The TEF reading test (40 questions, 60 minutes) starts with everyday documents (flyers, notices, small ads), then a text with gaps. Read the questions first, then find the answer in the document." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez le message. Touchez l'icône du son après une phrase pour l'écouter.</p><div class=\"info\"><b>Format TCF.</b> The first reading questions are short messages like this one: a text message, a note, a short email.</div><div class=\"reading\"><p><b>Message</b></p><p><span class=\"fr\">Bonjour ! Je m'appelle Mei.</span> <span class=\"fr\">Je suis chinoise, je viens de Chine.</span> <span class=\"fr\">J'ai dix-huit ans et je suis étudiante.</span> <span class=\"fr\">Je ne suis pas mariée.</span> <span class=\"fr\">Au revoir ! Mei</span></p></div>", tef: "<p>Lisez l'annonce. Touchez l'icône du son après une phrase pour l'écouter.</p><div class=\"info\"><b>Format TEF.</b> Questions 1 to 7 of the reading test are everyday documents like this one: a flyer, a notice, a small ad.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">des cours</span> = classes, <span class=\"fr\">gratuits</span> = free, <span class=\"fr\">de seize à vingt ans</span> = from 16 to 20 years old, <span class=\"fr\">appelez</span> = call.</div><div class=\"reading\"><p><b>Annonce</b></p><p><span class=\"fr\">École de langues de Montréal</span></p><p><span class=\"fr\">Vous êtes étudiant ?</span> <span class=\"fr\">Vous avez de seize à vingt ans ?</span> <span class=\"fr\">Cours de français gratuits !</span> <span class=\"fr\">Appelez madame Diallo.</span></p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Read the <b>question</b> first.</li><li>Find its key word in the text: a name, a number, a place, a job.</li><li>Read only that sentence again, then choose. You don't need to understand every word.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Look at the <b>type</b> of document (ad, notice, poster, message): it tells you what it is for.</li><li>Read the question, find its key word in the document, read that sentence again.</li><li>For a gap: look at the word just <b>before</b> it (<i>je, nous, un, la</i>). It tells you the form.</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "Mei vient d'où ?", o: ["de Chine", "du Brésil", "d'Inde"], a: 0, exp: "<span class='fr'>Je suis chinoise, je viens de Chine.</span>" },
      { t: "mc", kid: "d2", exam: "tcf", topic: "reading", q: "Quel âge a Mei ?", o: ["8 ans", "18 ans", "19 ans"], a: 1, exp: "<span class='fr'>J'ai dix-huit ans.</span> dix-huit = 10 + 8 = 18." },
      { t: "mc", kid: "d3", exam: "tcf", topic: "reading", q: "Vrai ou faux : Mei est mariée.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>Je ne suis pas mariée.</span>" },
      { t: "mc", kid: "d4", exam: "tcf", topic: "reading", q: "Qu'est-ce que Mei fait dans la vie ?", o: ["Elle est étudiante.", "Elle est ingénieure.", "Elle est médecin."], a: 0, exp: "<span class='fr'>Je suis étudiante.</span>" },
      { t: "mc", kid: "e1", exam: "tef", topic: "reading", q: "L'annonce est pour…", o: ["les étudiants de 16 à 20 ans", "les ingénieurs", "les médecins"], a: 0, exp: "<span class='fr'>Vous êtes étudiant ? Vous avez de seize à vingt ans ?</span>" },
      { t: "mc", kid: "e2", exam: "tef", topic: "reading", q: "Vrai ou faux : les cours de français sont gratuits.", o: ["Vrai", "Faux"], a: 0, exp: "Vrai: <span class='fr'>Cours de français gratuits !</span> gratuits = free." },
      { t: "mc", kid: "e3", exam: "tef", topic: "reading", q: "Pour les cours, vous appelez…", o: ["madame Diallo", "Carlos", "Ana"], a: 0, exp: "<span class='fr'>Appelez madame Diallo.</span>" },
      { t: "mc", kid: "e4", exam: "tef", topic: "reading", q: "L'école de langues est à…", o: ["Montréal", "Paris", "Toronto"], a: 0, exp: "<span class='fr'>École de langues de Montréal</span>" }
    ]
  },
  /* ===================== STAGE 8: FINAL CHALLENGE ===================== */
  {
    id: "s8", part: 2, minutes: 12, title: "Défi final",
    blocks: [
      { t: "teach", html: `<p>Everything from today, mixed. No new rules: if you hesitate, use the hint. Your first answer counts for the score.</p>` },
      { t: "mc", topic: "greetings", q: "When do you say <span class='fr'>Bonsoir</span>?", o: ["In the morning", "In the evening", "To say goodbye to friends"], a: 1, exp: "<span class='fr'>Bonsoir</span> = good evening. Use it from about 6 pm, instead of bonjour." },
      { t: "gaps", topic: "etre", q: "Complétez la présentation d'Inès :", text: "Bonjour ! Je ___ Inès, je ___ française et j'___ quinze ans.", a: [["m'appelle"], ["suis"], ["ai"]], hint: "name verb / être / avoir", exp: "Gap 1: the name with s'appeler: <span class='fr'>je m'appelle</span>. Gap 2: nationality uses être: <span class='fr'>je suis</span>. Gap 3: age uses avoir: <span class='fr'>j'ai</span> quinze ans." },
      { t: "type", topic: "countries", q: "Traduisez : <b>He comes from Canada.</b>", a: ["Il vient du Canada."], hint: "le Canada → du", exp: "venir with il is <span class='fr'>vient</span>. <span class='fr'>le Canada</span> is masculine, so de + le = <span class='fr'>du</span>: <span class='fr'>Il vient du Canada.</span>" },
      { t: "type", topic: "age", q: "Traduisez : <b>I am 13 years old.</b>", a: ["J'ai treize ans."], alt: ["J'ai 13 ans."], hint: "avoir + number + ans", exp: "Age uses avoir: <span class='fr'>J'ai</span> + <span class='fr'>treize</span> + <span class='fr'>ans</span>. 13 is one of the -ze numbers." },
      { t: "type", topic: "negation", q: "Traduisez : <b>She is not French.</b>", a: ["Elle n'est pas française."], hint: "elle n'… pas + feminine", exp: "ne becomes n' before est: <span class='fr'>Elle n'est pas</span>. A woman is <span class='fr'>française</span>, no capital letter." },
      { t: "order", topic: "age", q: "Construisez : <b>Hello sir, I am Canadian and I am 20 years old.</b>", w: ["Bonjour", "monsieur,", "je", "suis", "canadien", "et", "j'ai", "vingt", "ans."], exp: "être for nationality, avoir for age." },
      { t: "order", topic: "nationality", q: "Construisez : <b>Are you French? No, I am Russian.</b>", w: ["Vous", "êtes", "français ?", "Non,", "je", "suis", "russe."], exp: "A question with rising intonation; <span class='fr'>russe</span> is the same for men and women." },
      { t: "order", topic: "greetings", q: "Construisez : <b>I am well, thank you, and you, madam?</b>", w: ["Je", "vais", "bien,", "merci,", "et", "vous,", "madame ?"], exp: "The perfect polite answer to <span class='fr'>Comment allez-vous ?</span>" },
      { t: "mc", topic: "age", q: "<span class='fr'>vingt ans</span> is pronounced…", o: ["/vɛ̃.ɑ̃/", "/vɛ̃.tɑ̃/", "/vɛ̃g.tɑ̃/"], a: 1, exp: "Liaison: the silent t wakes up before <span class='fr'>ans</span>." },
      { t: "gaps", topic: "age", q: "Complétez le dialogue d'examen :", text: "— Quel âge ___-vous ?\n— J'ai dix-huit ans.\n— Vous ___ d'où ?\n— Je viens ___ France.", a: [["avez"], ["venez"], ["de"]], hint: "avoir with vous / venir with vous / feminine country", exp: "Gap 1: age uses avoir, with vous: <span class='fr'>avez-vous</span>. Gap 2: venir with vous: <span class='fr'>vous venez</span>. Gap 3: <span class='fr'>la France</span> is feminine, so <span class='fr'>de France</span>." },
      { t: "type", topic: "etre", q: "Traduisez : <b>We are tired.</b>", a: ["Nous sommes fatigués."], alt: ["Nous sommes fatiguées."], hint: "nous sommes + plural -s", tip: "With nous, add -s to the adjective: fatigués (you saw it in Sofia's text).", exp: "nous + être = <span class='fr'>nous sommes</span>. With nous, the adjective takes a plural -s: <span class='fr'>fatigués</span> (fatiguées if all are women)." },
      { t: "mc", topic: "etre", q: "Find the mistake: <i>Je suis un ingénieur.</i>", o: ["Je suis ingénieur.", "J'ai un ingénieur.", "Je suis une ingénieur."], a: 0, exp: "No article with a job after être." }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 35, homework: true, title: "Travail supplémentaire",
    exam: { tcf: "Students who repeat their introduction out loud every day for a week arrive at the exam relaxed: Task 1 becomes automatic, and the examiner hears a confident speaker from the first second.",
      tef: "Students who repeat their introduction and their questions out loud every day for a week arrive at the exam relaxed, and the examiner hears a confident speaker from the first second." },
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b><br><b>Mots actifs</b> (learn them to use when you speak and write): <span class=\"fr\">bonjour</span>, <span class=\"fr\">au revoir</span>, <span class=\"fr\">je m'appelle</span>, <span class=\"fr\">je suis</span>, <span class=\"fr\">je viens de</span>, <span class=\"fr\">j'ai … ans</span>, <span class=\"fr\">étudiant</span>, <span class=\"fr\">étudiante</span>, <span class=\"fr\">marié</span>, <span class=\"fr\">mariée</span>, <span class=\"fr\">merci</span>, <span class=\"fr\">s'il vous plaît</span>, the numbers 0 to 20<br><b>Mots à reconnaître</b> (understand them when you read and listen; you do not need to use them yet): <span class=\"fr\">Comment vous appelez-vous ?</span>, <span class=\"fr\">Qu'est-ce que vous faites dans la vie ?</span>, <span class=\"fr\">cherche</span>, <span class=\"fr\">partenaire de conversation</span>, <span class=\"fr\">appelez</span>, <span class=\"fr\">des cours</span>, <span class=\"fr\">gratuits</span></div>" },
      { t: "teach", html: `<p>Do your extra work today or tomorrow. It has three parts and takes about 35 minutes. Your progress is saved.</p><h4>Part 1: extra exercises</h4>` },
      { t: "mc", topic: "etre", q: "\"They (men) are\" in French is…", o: ["ils sont", "ils êtes", "ils est"], a: 0, exp: "être with ils is <span class='fr'>ils sont</span> <span class='ipa'>/il sɔ̃/</span>. <span class='fr'>est</span> is for one person (il, elle) and <span class='fr'>êtes</span> is for vous." },
      { t: "mc", topic: "nationality", q: "Feminine of <span class='fr'>libanais</span>:", o: ["libanaisse", "libanaise", "libanaienne"], a: 1, exp: "Add e: <span class='fr'>libanaise</span>, and the s now sounds /z/." },
      { t: "mc", topic: "countries", q: "<span class='fr'>le Brésil</span> → I come from Brazil:", o: ["Je viens de Brésil.", "Je viens du Brésil.", "Je viens d'Brésil."], a: 1, exp: "A <b>le</b> country takes <b>du</b>: <span class='fr'>Je viens du Brésil.</span>" },
      { t: "gaps", topic: "etre", q: "Complétez avec être :", text: "Nous ___ étudiants et vous ___ professeur.", a: [["sommes"], ["êtes"]], hint: "nous … / vous …", exp: "Gap 1: nous + être = <span class='fr'>sommes</span>. Gap 2: vous + être = <span class='fr'>êtes</span>. Both forms of être are irregular." },
      { t: "gaps", topic: "negation", q: "Mettez à la forme négative :", text: "Il ___ pas content.", a: [["n'est"]], hint: "ne + est", exp: "ne goes before the verb, but becomes <span class='fr'>n'</span> before the vowel of est: <span class='fr'>Il n'est pas content.</span>" },
      { t: "type", topic: "negation", q: "Traduisez : <b>I am not tired.</b>", a: ["Je ne suis pas fatigué."], alt: ["Je ne suis pas fatiguée."], hint: "je ne … pas", exp: "ne before the verb, pas after it: <span class='fr'>Je ne suis pas fatigué.</span> A woman writes fatiguée." },
      { t: "type", topic: "questions", q: "Traduisez (question avec vous) : <b>Are you a nurse?</b> (to a woman)", a: ["Vous êtes infirmière ?"], hint: "vous êtes + feminine job + ?", exp: "With vous: <span class='fr'>vous êtes</span>. To a woman, the feminine job <span class='fr'>infirmière</span>. It is a question, so your voice goes up at the end." },
      { t: "type", topic: "numbers", q: "Écrivez en lettres : <b>16</b>", a: ["seize"], hint: "it looks like an English number but it is not 6", exp: "<span class='fr'>seize</span> = 16. It looks like the English word \"seize\", but it is a number: the last of the -ze numbers (11 to 16)." },
      { t: "type", topic: "age", q: "Traduisez : <b>My sister is 17 years old.</b>", a: ["Ma sœur a dix-sept ans."], alt: ["Ma soeur a dix-sept ans.", "Ma sœur a 17 ans.", "Ma soeur a 17 ans."], hint: "ma sœur a … ans", exp: "Age uses avoir: <span class='fr'>ma sœur</span> (my sister) is one person, like elle, so <span class='fr'>a</span>, then the number and <span class='fr'>ans</span>: <span class='fr'>Ma sœur a dix-sept ans.</span>" },
      { t: "order", topic: "countries", q: "Construisez : <b>Good evening, my name is Ali, I come from Lebanon.</b>", w: ["Bonsoir,", "je", "m'appelle", "Ali,", "je", "viens", "du", "Liban."], exp: "<span class='fr'>du Liban</span>: le Liban is masculine." },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1 (écrit).</b><ol style=\"margin:4px 0\"><li>Start with <span class=\"fr\">Bonjour</span> + the name (to a friend: <span class=\"fr\">Salut</span>).</li><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>End with <span class=\"fr\">Au revoir,</span> + your name.</li><li>Check: verb endings, accents, <span class=\"fr\">ne … pas</span>, then count the words.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF (écrit).</b><ol style=\"margin:4px 0\"><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>Use short, correct sentences: the examiner counts mistakes, not long words.</li><li>Check: verb endings, accents, <span class=\"fr\">ne … pas</span>, then count the words.</li></ol></div>" } },
      { t: "teach", kid: "wg0", html: "<h4>Étape 1 : écrit guidé</h4><div class=\"info\"><b>Writing in three steps.</b> 1. Guided: complete a model text with the word bank. 2. Alone: write your own text for the same task, with no help (the model stays hidden). 3. Check: press <b>Vérifier mon texte</b>, correct what it shows, then compare with the model.</div>" },
      { t: "gaps", kid: "wg", q: "Complétez le modèle avec la banque de mots : <b>ai · du · m'appelle · pas · suis</b>", text: "Bonjour ! Je ___ Grace. Je ___ camerounaise, je viens ___ Cameroun. J'___ vingt ans. Je suis étudiante. Je ne suis ___ mariée.", a: [["m'appelle"], ["suis"], ["du"], ["ai"], ["pas"]], hint: "ai · du · m'appelle · pas · suis", exp: "Gap 1: <span class=\"fr\">m'appelle</span> (your name with s'appeler). Gap 2: <span class=\"fr\">suis</span> (nationality with être). Gap 3: <span class=\"fr\">du</span> (le Cameroun is masculine: du). Gap 4: <span class=\"fr\">ai</span> (age with avoir: j'ai … ans). Gap 5: <span class=\"fr\">pas</span> (ne … pas around the verb)." },
      { t: "write", id: "w1", title: "Étape 2, seul : Écrivez votre présentation",
        prompt: { tcf: "<b>Préparation à la tâche 1 du TCF.</b> This is writing practice, not yet the exam format (the exam asks 60 to 120 words). In the exam, Task 1 is a short message to a friend, a neighbour or a colleague, where you describe or give information. Write <b>30 to 50 words</b> in French to introduce yourself, using only today's French.", tef: "<b>Préparation à la section A du TEF.</b> This is writing practice, not the TEF format (the exam asks at least 80 words). In the exam you continue a short news article; that needs the past tense, which comes later in Level 1. Here you train the base of every TEF text: short, correct sentences. Write <b>30 to 50 words</b> in French to introduce yourself, using only today's French." },
        checklist: ["A greeting", "Your name with je m'appelle", "Your nationality and your country (du / de / d' / des)", "Your age with j'ai … ans", "Your job or studies", "One negative sentence with ne … pas"],
        checks: [
          function(t){ return / (bonjour|bonsoir|salut) /.test(t); },
          function(t){ return / je m'appelle [a-zà-ÿ]/.test(t); },
          function(t){ var nat=COUNTRIES.some(function(c){ return t.indexOf(" "+c[2]+" ")>=0 || t.indexOf(" "+c[3]+" ")>=0; }) || / (je suis|il est|elle est) [a-zà-ÿ]+(ien|ienne|ais|aise|ain|aine|in|ine|an|ane|ois|oise) /.test(t); return nat && / (je|il|elle) (viens|vient) (du |de |d'|des )/.test(t); },
          function(t){ return / j'ai [a-z0-9-]+( et un| et une)?( [a-z-]+)? ans /.test(t); },
          function(t){ return JOBS.some(function(j){ return t.indexOf(" "+j[1]+" ")>=0 || t.indexOf(" "+j[2]+" ")>=0; }) || / (étudiant|étudiante|etudiant|etudiante) /.test(t); },
          function(t){ return / (ne |n')[a-zà-ÿ']+ pas /.test(t); }
        ],
        min: 30, max: 50,
        model: "Bonjour ! Je m'appelle Grace. Je suis camerounaise, je viens du Cameroun. J'ai vingt ans. Je suis étudiante. Je ne suis pas mariée. Mon ami s'appelle Luis, il est colombien et il est ingénieur." },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 20,
      how: "Press <b>Écouter</b> to hear the question, then <b>Enregistrer</b> and answer with the truth about you, in a full sentence.",
      questions: [
        { q: "Bonjour ! Comment vous appelez-vous ?", en: "Greet back, then say your name.", model: "Bonjour madame ! Je m'appelle Priya." },
        { q: "Comment allez-vous ?", en: "Answer, then return the question.", model: "Je vais bien, merci. Et vous ?" },
        { q: "Vous êtes étudiant ?", en: "Yes: oui + full sentence. No: ne … pas + what you really are.", model: "Non, je ne suis pas étudiante, je suis infirmière." },
        { q: "Vous êtes marié ?", en: "Answer with the truth, in a full sentence.", model: "Oui, je suis mariée. / Non, je ne suis pas marié." }
      ],
      check: "Compare: did you say <i>Bonjour madame</i> before your name? Did you return the question with <i>Et vous ?</i> Is the verb between <i>ne</i> and <i>pas</i>? Is the s of <i>suis</i> silent? Now record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : répondez à 3 questions",
      seconds: 30,
      questions: [
        { q: "Bonjour ! Comment vous appelez-vous ?", en: "Hello! What's your name?", model: "Bonjour madame ! Je m'appelle Arjun." },
        { q: "Vous venez d'où ?", en: "Where do you come from?", model: "Je suis indien, je viens d'Inde." },
        { q: "Quel âge avez-vous ? Et qu'est-ce que vous faites dans la vie ?", en: "How old are you? And what do you do?", model: "J'ai vingt ans. Je suis étudiant." }
      ],
      check: "Did you greet the examiner with <i>Bonjour madame</i> or <i>Bonjour monsieur</i>? Did you use full sentences? Did you say <i>je suis</i> / <i>je viens</i> / <i>j'ai … ans</i> correctly?"
    },
      tef: {
      title: "Simulation d'examen : posez la bonne question",
      seconds: 20,
      questions: [
        { q: "Je m'appelle Ana.", en: "This is her answer. Ask the polite question that gets it.", model: "Bonjour madame ! Comment vous appelez-vous ?" },
        { q: "Je viens du Brésil.", en: "This is her answer. Ask the question that gets it.", model: "Vous venez d'où ?" },
        { q: "J'ai dix-neuf ans.", en: "This is her answer. Ask the question that gets it.", model: "Quel âge avez-vous ?" },
        { q: "Oui, je suis étudiante.", en: "This is her answer. Ask the yes/no question that gets it.", model: "Vous êtes étudiante ?" }
      ],
      check: "Did you use <i>vous</i> every time? Did your voice go up at the end of each question?"
    } },
    hw: {
      title: "À l'oral : votre présentation complète",
      seconds: 60,
      questions: [
        { q: "Présentez-vous, s'il vous plaît.", en: "Please introduce yourself.", model: "Bonjour madame ! Je m'appelle Arjun. Je suis indien, je viens d'Inde. J'ai vingt ans. Je suis étudiant. Je ne suis pas marié." }
      ],
      check: "Record yourself every day this week. Listen back: are the final s and t silent? Do you make the liaison in <i>vingt ans</i>?"
    }
  },
  builder: {
    title: "Préparez VOTRE présentation",
    intro: "Choose your real information. The page writes your French introduction using only today's grammar. Listen to it, then practise it out loud until you can say it without reading.",
    fields: [
      { id: "greet", label: "1. Salutation", type: "select", options: [["Bonjour madame", "Bonjour madame"], ["Bonjour monsieur", "Bonjour monsieur"], ["Bonsoir madame", "Bonsoir madame"], ["Bonsoir monsieur", "Bonsoir monsieur"]] },
      { id: "name", label: "2. Votre prénom", type: "text", placeholder: "ex. : Priya" },
      { id: "g", label: "3. Je suis…", type: "select", options: [["m", "un homme"], ["f", "une femme"]] },
      { id: "c", label: "4. Vous venez d'où ?", type: "select", from: "COUNTRIES" },
      { id: "age", label: "5. Votre âge", type: "select", from: "AGES" },
      { id: "j", label: "6. Qu'est-ce que vous faites dans la vie ?", type: "select", from: "JOBS" }
    ]
  }
};
const COUNTRIES = [
 ["Algeria","d'Algérie","algérien","algérienne"],["Brazil","du Brésil","brésilien","brésilienne"],["Cameroon","du Cameroun","camerounais","camerounaise"],
 ["China","de Chine","chinois","chinoise"],["Colombia","de Colombie","colombien","colombienne"],["Côte d'Ivoire","de Côte d'Ivoire","ivoirien","ivoirienne"],
 ["Egypt","d'Égypte","égyptien","égyptienne"],["France","de France","français","française"],["Haiti","d'Haïti","haïtien","haïtienne"],
 ["India","d'Inde","indien","indienne"],["Iran","d'Iran","iranien","iranienne"],["Lebanon","du Liban","libanais","libanaise"],
 ["Mexico","du Mexique","mexicain","mexicaine"],["Morocco","du Maroc","marocain","marocaine"],["Nigeria","du Nigeria","nigérian","nigériane"],
 ["Pakistan","du Pakistan","pakistanais","pakistanaise"],["Philippines","des Philippines","philippin","philippine"],["Russia","de Russie","russe","russe"],
 ["Senegal","du Sénégal","sénégalais","sénégalaise"],["Syria","de Syrie","syrien","syrienne"],["Tunisia","de Tunisie","tunisien","tunisienne"],
 ["Turkey","de Turquie","turc","turque"],["Ukraine","d'Ukraine","ukrainien","ukrainienne"],["United Kingdom","du Royaume-Uni","britannique","britannique"],
 ["United States","des États-Unis","américain","américaine"],["Vietnam","du Vietnam","vietnamien","vietnamienne"]
];
const JOBS = [["student","étudiant","étudiante"],["engineer","ingénieur","ingénieure"],["doctor","médecin","médecin"],["nurse","infirmier","infirmière"],
 ["teacher","professeur","professeure"],["accountant","comptable","comptable"],["cook","cuisinier","cuisinière"],["IT specialist","informaticien","informaticienne"],
 ["salesperson","vendeur","vendeuse"],["driver","chauffeur","chauffeure"],["lawyer","avocat","avocate"],["pharmacist","pharmacien","pharmacienne"]];
function numFr(n){
  var u=["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize","dix-sept","dix-huit","dix-neuf"];
  if(n<20) return u[n];
  var T={2:"vingt",3:"trente",4:"quarante",5:"cinquante",6:"soixante"};
  var t=Math.floor(n/10), r=n%10;
  if(t<7) return T[t]+(r===0?"":r===1?" et un":"-"+u[r]);
  if(t===7) return "soixante"+(r===1?" et onze":"-"+u[10+r]);
  if(t===8) return r===0?"quatre-vingts":"quatre-vingt-"+u[r];
  return "quatre-vingt-"+u[10+r];
}
LESSON.builder.lists = {
  COUNTRIES: COUNTRIES.map(function(c, i){ return [String(i), c[1].replace(/^(du |de |des |d')/, "")]; }).sort(function(a, b){ return a[1].localeCompare(b[1], "fr"); }),
  AGES: Array.from({length: 84}, function(_, i){ return [String(i+16), String(i+16)]; }),
  JOBS: JOBS.map(function(j, i){ return [String(i), j[1]===j[2] ? j[1] : j[1]+" / "+j[2]]; })
};
LESSON.builder.text = function(B){
  if(!B.name || !B.name.trim()) return "";
  var f = B.g==="f", c = B.c!=null && B.c!=="" ? COUNTRIES[+B.c] : null, j = B.j!=null && B.j!=="" ? JOBS[+B.j] : null;
  var s = (B.greet||"Bonjour madame")+" ! Je m'appelle "+B.name.trim()+". Je vais bien, merci.";
  if(c) s += " Je suis "+(f?c[3]:c[2])+", je viens "+c[1]+".";
  if(B.age) s += " J'ai "+numFr(+B.age)+" ans.";
  if(j) s += " Je suis "+(f?j[2]:j[1])+".";
  return s;
};
LESSON.builder.explain = function(B){
  var e = [];
  if(B.c!=null && B.c!==""){ var co = COUNTRIES[+B.c], p = co[1].split(/\s|'/)[0];
    e.push("<b>"+co[1]+"</b>: "+({du:"masculine country (le) → du", de:"feminine country (la) → de", d:"country starting with a vowel → d'", des:"plural country (les) → des"})[p]);
    e.push("<b>"+(B.g==="f"?co[3]:co[2])+"</b>: "+(B.g==="f"?"feminine form, because you are a woman":"masculine form")); }
  if(B.age) e.push("<b>"+numFr(+B.age)+"</b> = "+B.age+(+B.age>20?" (a number from a later lesson: listen and repeat)":""));
  return e.length ? "Pourquoi : "+e.join(" · ") : "";
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

/* Targeted practice: exercises written in advance for each topic. The results page offers the topics
   where the student made mistakes; a topic is learned when all its exercises are right. */
LESSON.practice = {
  sounds: { label: "Les sons : lettres muettes, nasales, liaison", rule: "Most final consonants are silent, except C, R, F, L. A vowel + n or m in the same syllable is nasal. A silent final consonant is pronounced before a vowel (liaison), and je becomes j' before a vowel (elision).", items: [
    { t: "mc", q: "In <span class='fr'>grand</span>, the final d is…", o: ["silent", "pronounced"], a: 0, exp: "d is not one of the CaReFuL letters (C, R, F, L), so it is silent: <span class='ipa'>/ɡʁɑ̃/</span>." },
    { t: "mc", q: "Which word has the nasal sound <span class='ipa'>/ɔ̃/</span>?", o: ["bon", "bonne", "beau"], a: 0, exp: "In <span class='fr'>bon</span>, o + n end the syllable, so it is nasal: <span class='ipa'>/bɔ̃/</span>. In bonne a vowel follows the n, so it is not nasal: <span class='ipa'>/bɔn/</span>." },
    { t: "mc", q: "In <span class='fr'>vous êtes</span>, do you link the s?", o: ["Yes: /vu.zɛt/", "No: /vu ɛt/"], a: 0, exp: "Liaison: the s of vous is pronounced <span class='ipa'>/z/</span> before the vowel of êtes." },
    { t: "mc", q: "Which is correct?", o: ["je ai", "j'ai"], a: 1, exp: "Elision: je drops its e before a vowel: <span class='fr'>j'ai</span> <span class='ipa'>/ʒe/</span>." } ] },
  greetings: { label: "Saluer et dire son nom", rule: "Bonjour during the day, Bonsoir in the evening, Au revoir to leave. A stranger is madame or monsieur, and you use vous. Your name: je m'appelle; with vous: Comment vous appelez-vous ?", items: [
    { t: "mc", q: "You meet your neighbour at 8 am. You say:", o: ["Bonjour", "Bonsoir", "Bonne nuit"], a: 0, exp: "In the morning and the afternoon, <span class='fr'>Bonjour</span>. Bonsoir is for the evening." },
    { t: "type", q: "Traduisez : <b>Good evening, madam.</b>", a: ["Bonsoir madame."], alt: ["Bonsoir, madame."], hint: "evening greeting + madame", exp: "In the evening, <span class='fr'>Bonsoir</span>. A woman you don't know is <span class='fr'>madame</span>." },
    { t: "gaps", q: "Complétez (avec vous) :", text: "— Comment vous ___-vous ?\n— Je m'___ Amara.", a: [["appelez"], ["appelle"]], hint: "s'appeler with vous / with je", exp: "Gap 1: s'appeler with vous: <span class='fr'>Comment vous appelez-vous ?</span> Gap 2: with je: <span class='fr'>je m'appelle</span> (double l, no s)." },
    { t: "mc", q: "A man says <span class='fr'>Enchanté</span>. A woman writes…", o: ["Enchanté", "Enchantée"], a: 1, exp: "A woman adds -e: <span class='fr'>Enchantée</span>. It sounds the same." } ] },
  etre: { label: "Le verbe être", rule: "je suis, tu es, il / elle est, nous sommes, vous êtes, ils / elles sont. After être, no article before a job: je suis infirmière.", items: [
    { t: "mc", q: "Tu ___ fatigué ?", o: ["es", "est", "êtes"], a: 0, exp: "être with tu is <span class='fr'>es</span>. est is for il / elle, êtes for vous." },
    { t: "mc", q: "Ils ___ ingénieurs.", o: ["sont", "ont", "sommes"], a: 0, exp: "être with ils is <span class='fr'>sont</span>, with an s sound. ont is avoir (they have)." },
    { t: "type", q: "Traduisez (avec vous) : <b>You are a doctor.</b>", a: ["Vous êtes médecin."], hint: "vous + être, no article", exp: "vous + être = <span class='fr'>vous êtes</span>. No article before a job after être: <span class='fr'>médecin</span>, not un médecin." },
    { t: "gaps", q: "Complétez avec être :", text: "Je ___ infirmière et nous ___ contentes.", a: [["suis"], ["sommes"]], hint: "je … / nous …", exp: "Gap 1: je + être = <span class='fr'>suis</span>. Gap 2: nous + être = <span class='fr'>sommes</span>." } ] },
  negation: { label: "Les questions et la négation ne… pas", rule: "A question can be a normal sentence with your voice going up. To say no, put ne before the verb and pas after it. Before a vowel, ne becomes n': je n'ai pas, elle n'est pas.", items: [
    { t: "mc", q: "Mettez à la forme négative : <span class='fr'>Je suis marié.</span>", o: ["Je ne suis pas marié.", "Je suis ne pas marié.", "Je pas suis marié."], a: 0, exp: "ne before the verb, pas after it: <span class='fr'>Je ne suis pas marié.</span>" },
    { t: "gaps", q: "Mettez à la forme négative :", text: "Elle ___ pas étudiante.", a: [["n'est"]], hint: "ne + est", exp: "ne becomes <span class='fr'>n'</span> before the vowel of est: <span class='fr'>Elle n'est pas étudiante.</span>" },
    { t: "type", q: "Traduisez : <b>We are not tired.</b>", a: ["Nous ne sommes pas fatigués."], alt: ["Nous ne sommes pas fatiguées."], hint: "nous ne … pas", exp: "ne before sommes, pas after it, and <span class='fr'>fatigués</span> with a plural -s." },
    { t: "type", q: "Traduisez (question avec vous, à un homme) : <b>Are you Canadian?</b>", a: ["Vous êtes canadien ?"], alt: ["Êtes-vous canadien ?", "Est-ce que vous êtes canadien ?"], hint: "the normal sentence, with your voice going up", exp: "A question can be the normal sentence with your voice going up: <span class='fr'>Vous êtes canadien ?</span> No capital letter on nationalities." } ] },
  nationality: { label: "La nationalité : masculin et féminin", rule: "Most nationalities add -e for a woman (marocain → marocaine). -ien becomes -ienne. A word ending in -e doesn't change (russe). No capital letter.", items: [
    { t: "mc", q: "Feminine of <span class='fr'>mexicain</span>:", o: ["mexicaine", "mexicainne", "mexicaise"], a: 0, exp: "Add -e: <span class='fr'>mexicaine</span>. Now you hear the n: <span class='ipa'>/mɛk.si.kɛn/</span>." },
    { t: "mc", q: "Feminine of <span class='fr'>ivoirien</span>:", o: ["ivoiriene", "ivoirienne", "ivoirien"], a: 1, exp: "-ien → -ienne, with a double n: <span class='fr'>ivoirienne</span>." },
    { t: "type", q: "Traduisez (vous êtes une femme) : <b>I am Pakistani.</b>", a: ["Je suis pakistanaise."], hint: "pakistanais + e", exp: "A woman adds -e: <span class='fr'>pakistanaise</span>, and the s now sounds <span class='ipa'>/z/</span>. No capital letter." },
    { t: "mc", q: "Which is written correctly?", o: ["Elle est Chinoise.", "Elle est chinoise.", "Elle est chinois."], a: 1, exp: "Small letter for nationalities, and the feminine -e for a woman: <span class='fr'>chinoise</span>." } ] },
  countries: { label: "Venir de : du, de, d', des", rule: "A le country: du (du Canada). A la country: de (de France). A vowel: d' (d'Inde). A les country: des (des Philippines).", items: [
    { t: "mc", q: "<span class='fr'>le Liban</span> → I come from Lebanon:", o: ["Je viens de Liban.", "Je viens du Liban.", "Je viens d'Liban."], a: 1, exp: "A <b>le</b> country takes <b>du</b>: <span class='fr'>Je viens du Liban.</span>" },
    { t: "mc", q: "<span class='fr'>l'Iran</span> → I come from Iran:", o: ["Je viens d'Iran.", "Je viens de Iran.", "Je viens du Iran."], a: 0, exp: "Iran starts with a vowel, so de becomes <span class='fr'>d'</span>: <span class='fr'>Je viens d'Iran.</span>" },
    { t: "type", q: "Traduisez : <b>She comes from Colombia.</b>", a: ["Elle vient de Colombie."], hint: "la Colombie → de", exp: "venir with elle is <span class='fr'>vient</span>. <span class='fr'>la Colombie</span> is a la country, so just <span class='fr'>de</span>: <span class='fr'>de Colombie</span>." },
    { t: "gaps", q: "Complétez :", text: "Il vient ___ Philippines et elle vient ___ France.", a: [["des"], ["de"]], hint: "les Philippines / la France", exp: "Gap 1: <span class='fr'>les Philippines</span> is plural: <span class='fr'>des</span>. Gap 2: <span class='fr'>la France</span> is a la country: <span class='fr'>de</span>." } ] },
  numbers: { label: "Les nombres de 0 à 20", rule: "11 to 16 end in -ze: onze, douze, treize, quatorze, quinze, seize. 17 to 19 are 10 + the number: dix-sept, dix-huit, dix-neuf.", items: [
    { t: "mc", q: "13 en français :", o: ["trois", "treize", "trente"], a: 1, exp: "<span class='fr'>treize</span> = 13, one of the -ze numbers (11 to 16). trente is 30." },
    { t: "type", q: "Écrivez en lettres : <b>17</b>", a: ["dix-sept"], alt: ["dix sept"], hint: "ten-seven, with a hyphen", exp: "From 17 to 19, French says 10 + the number: <span class='fr'>dix-sept</span>." },
    { t: "mc", q: "<span class='fr'>onze</span> means…", o: ["11", "12", "2"], a: 0, exp: "<span class='fr'>onze</span> = 11, the first of the -ze numbers." },
    { t: "type", q: "Écrivez en lettres : <b>6</b>", a: ["six"], hint: "3 letters", exp: "<span class='fr'>six</span> = 6. Alone, the x sounds like /s/: <span class='ipa'>/sis/</span>." } ] },
  age: { label: "L'âge : avoir + nombre + ans", rule: "French says \"I have 20 years\": j'ai vingt ans. Age uses avoir, never être, and always ans.", items: [
    { t: "mc", q: "How do you say <b>I am 18</b>?", o: ["Je suis dix-huit ans.", "J'ai dix-huit ans.", "J'ai dix-huit."], a: 1, exp: "Age uses avoir, and French always adds <span class='fr'>ans</span>: <span class='fr'>J'ai dix-huit ans.</span>" },
    { t: "type", q: "Traduisez : <b>He is 20 years old.</b>", a: ["Il a vingt ans."], alt: ["Il a 20 ans."], hint: "il + avoir = a", exp: "il + avoir = <span class='fr'>il a</span>, then the number and <span class='fr'>ans</span>." },
    { t: "gaps", q: "Complétez :", text: "— Tu ___ quel âge ?\n— J'___ quinze ans.", a: [["as"], ["ai"]], hint: "avoir with tu / with je", exp: "Gap 1: avoir with tu is <span class='fr'>as</span>. Gap 2: avoir with je is <span class='fr'>ai</span>: <span class='fr'>j'ai</span>." },
    { t: "type", q: "Traduisez : <b>My son is 4 years old.</b>", a: ["Mon fils a quatre ans."], alt: ["Mon fils a 4 ans."], hint: "mon fils a … ans", exp: "Age uses avoir: <span class='fr'>mon fils a</span>, then <span class='fr'>quatre ans</span>." } ] },
  questions: { label: "Poser des questions avec vous", rule: "To a stranger, always vous. Say the sentence with your voice going up, or use a question word: comment, où, quel âge.", items: [
    { t: "mc", q: "You want to know if she is a nurse. You ask:", o: ["Vous êtes infirmière ?", "Tu es infirmière ?", "Je suis infirmière ?"], a: 0, exp: "To a stranger, vous: <span class='fr'>Vous êtes infirmière ?</span> with your voice going up." },
    { t: "type", q: "Demandez (avec vous) : <b>Where do you come from?</b>", a: ["Vous venez d'où ?"], alt: ["D'où venez-vous ?"], hint: "venir with vous + d'où", exp: "venir with vous = <span class='fr'>vous venez</span>, and <span class='fr'>d'où</span> = from where." },
    { t: "type", q: "Demandez (avec vous) : <b>What is your name?</b>", a: ["Comment vous appelez-vous ?"], alt: ["Vous vous appelez comment ?"], hint: "comment + s'appeler with vous", exp: "s'appeler with vous: <span class='fr'>Comment vous appelez-vous ?</span>" },
    { t: "mc", q: "The examiner says <span class='fr'>J'ai trente ans.</span> Which question did you ask?", o: ["Quel âge avez-vous ?", "Comment allez-vous ?", "Vous venez d'où ?"], a: 0, exp: "Age questions use avoir: <span class='fr'>Quel âge avez-vous ?</span>" } ] }
};

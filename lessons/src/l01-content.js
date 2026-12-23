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
  short: { s1: "Les sons", s2: "Saluer", s3: "Être", s4: "Nationalité", s5: "Nombres et âge", s6: "TCF tâche 1", s6e: "TEF section A", s7: "Lecture", s8: "Défi final", hw: "Travail supplémentaire" },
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
    "<div class='info'>Information about the lesson, in English. Everything else is in French, so you get used to it from day one.</div>" +
    "<p>Pronunciation is written in <b>phonetic symbols</b> between slashes, like <span class='ipa'>/bɔ̃.ʒuʁ/</span>. You don't need to learn the symbols: tap the French word to hear it.</p>" +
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
    "<div class='info'>Information about the lesson, in English. Everything else is in French, so you get used to it from day one.</div>" +
    "<p>Pronunciation is written in <b>phonetic symbols</b> between slashes, like <span class='ipa'>/bɔ̃.ʒuʁ/</span>. You don't need to learn the symbols: tap the French word to hear it.</p>" +
    "<h3>About TEF Canada</h3><p>TEF Canada for immigration has four tests:</p>" +
    "<table class='plan'><tr><td><b>Reading</b> (compréhension écrite): 40 multiple-choice questions.</td><td>60 min</td></tr>" +
    "<tr><td><b>Listening</b> (compréhension orale): 40 multiple-choice questions.</td><td>40 min</td></tr>" +
    "<tr><td><b>Writing</b> (expression écrite). Section A: continue a short article (at least 80 words). Section B: give and justify your opinion (at least 200 words).</td><td>60 min (25 + 35)</td></tr>" +
    "<tr><td><b>Speaking</b> (expression orale), with an examiner who plays a role. Section A: ask questions to <b>obtain information</b>. Section B: argue to <b>convince</b> someone.</td><td>15 min (5 + 10)</td></tr></table>" +
    "<p>Today's French prepares you for <b>Section A</b>: greeting the examiner politely and asking simple questions with <b>vous</b>. You also learn to answer the same questions, which you need in every conversation.</p>"
  },
  breakHtml: "<div class='info'>Great work: the first half is done! Stand up, drink some water, and use these 3 minutes to <b>speak</b>. Say everything out loud, not in your head.</div><ol><li>Say 3 times, a bit faster each time: <span class='fr'>Bonjour madame ! Je m'appelle …</span> (your name).</li><li>Ask and answer: <span class='fr'>Comment allez-vous ? Je vais bien, merci. Et vous ?</span></li><li>Say who you are, with être and <b>your real job</b> (find it in the job list in Stage 3): <span class='fr'>Je suis ingénieur.</span> / <span class='fr'>Je suis infirmière.</span> Then say it in the negative: <span class='fr'>Je ne suis pas étudiant.</span></li><li>Exaggerate the French sounds: <span class='fr'>bonjour</span>, <span class='fr'>vous êtes</span>, <span class='fr'>très bien</span>.</li></ol>",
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
      { t: "teach", html: `
<div class="info">Next to French words you will see the pronunciation between slashes, like <span class="fr">bonjour</span> <span class="ipa">/bɔ̃.ʒuʁ/</span>. You don't need to learn the symbols: just tap the word to hear it. If a symbol confuses you, open the help below.</div>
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
The letter <b>h</b> is always silent: <span class="fr">hôtel</span> <span class="ipa">/o.tɛl/</span>.</div>
<div class="mistake">don't pronounce the s in <span class="fr">Paris</span> or the t in <span class="fr">et</span> (and): <span class="fr">et</span> <span class="ipa">/e/</span>.</div>
`},
      { t: "video", key: "silent" },
      { t: "mc", q: "In <span class='fr'>Paris</span>, is the final <b>s</b> pronounced?", o: ["Yes, like in English", "No, it is silent", "Only in questions"], a: 1, exp: "Final consonants are usually silent (Secret 1): <span class='fr'>Paris</span> <span class='ipa'>/pa.ʁi/</span>." },
      { t: "mc", q: "In <span class='fr'>petit</span> (small), what happens to the final <b>t</b>?", o: ["It is silent", "It sounds like d", "It is strongly pronounced"], a: 0, exp: "T is not one of the CaReFuL letters (C, R, F, L), so it is silent: <span class='ipa'>/pə.ti/</span>." },
      { t: "mc", q: "Which final letters are OFTEN pronounced in French?", o: ["S, T, D, X", "C, R, F, L (CaReFuL)", "All vowels"], a: 1, exp: "CaReFuL: <span class='fr'>avec</span>, <span class='fr'>bonjour</span>, <span class='fr'>neuf</span>, <span class='fr'>il</span>." },
      { t: "mc", q: "How does the <b>h</b> sound in <span class='fr'>hôtel</span>?", o: ["Like English h", "Silent", "Like a French R"], a: 1, exp: "The French h is always silent: <span class='ipa'>/o.tɛl/</span>." },
      { t: "mc", q: "How do you say <span class='fr'>et</span> (and)?", o: ["/e/", "/ɛt/", "/ət/"], a: 0, exp: "The t of <span class='fr'>et</span> is always silent: <span class='ipa'>/e/</span>." },
      { t: "teach", html: `
<h4>Secret 2: nasal vowels (the air goes through your nose)</h4>
<div class="rule">When a vowel is followed by <b>n</b> or <b>m</b> in the same syllable, you do <b>not</b> say the n. The vowel goes through your nose. There are three main nasal sounds:
<table><tr><th>Spelling</th><th>Sound</th><th>Examples</th></tr>
<tr><td>an, am, en, em</td><td class="ipa">/ɑ̃/</td><td><span class="fr">France</span> <span class="ipa">/fʁɑ̃s/</span>, <span class="fr">ans</span> <span class="ipa">/ɑ̃/</span>, <span class="fr">enchanté</span> <span class="ipa">/ɑ̃.ʃɑ̃.te/</span></td></tr>
<tr><td>on, om</td><td class="ipa">/ɔ̃/</td><td><span class="fr">bonjour</span> <span class="ipa">/bɔ̃.ʒuʁ/</span>, <span class="fr">onze</span> <span class="ipa">/ɔ̃z/</span>, <span class="fr">non</span> <span class="ipa">/nɔ̃/</span></td></tr>
<tr><td>in, im, ain, ein, un</td><td class="ipa">/ɛ̃/</td><td><span class="fr">vingt</span> <span class="ipa">/vɛ̃/</span>, <span class="fr">cinq</span> <span class="ipa">/sɛ̃k/</span>, <span class="fr">indien</span> <span class="ipa">/ɛ̃.djɛ̃/</span></td></tr></table>
If the n is followed by a <b>vowel</b>, it is NOT nasal: <span class="fr">indien</span> <span class="ipa">/ɛ̃.djɛ̃/</span> (Indian, man) but <span class="fr">indienne</span> <span class="ipa">/ɛ̃.djɛn/</span> (Indian, woman), where you hear the n.</div>
<div class="mistake">don't say a clear English "n" at the end, like "bon-jour" with a strong n. Stop the sound before your tongue touches the top of your mouth.</div>
<div class="tip">The difference between <span class="fr">indien</span> and <span class="fr">indienne</span> is exactly how masculine and feminine sound different. You will use this in Stage 4.</div>
`},
      { t: "video", key: "nasal" },
      { t: "mc", q: "Which word contains a <b>nasal vowel</b>?", o: ["merci", "bonjour", "Paris"], a: 1, exp: "<span class='fr'>bonjour</span> <span class='ipa'>/bɔ̃.ʒuʁ/</span>: o + n in the same syllable = <span class='ipa'>/ɔ̃/</span>." },
      { t: "mc", q: "Which nasal sound is in <span class='fr'>France</span>?", o: ["/ɑ̃/", "/ɔ̃/", "/ɛ̃/"], a: 0, exp: "a + n = <span class='ipa'>/ɑ̃/</span>: <span class='ipa'>/fʁɑ̃s/</span>." },
      { t: "mc", q: "Which nasal sound is in <span class='fr'>vingt</span> (20)?", o: ["/ɑ̃/", "/ɔ̃/", "/ɛ̃/"], a: 2, exp: "i + n = <span class='ipa'>/ɛ̃/</span>. The g and t are silent: <span class='ipa'>/vɛ̃/</span>." },
      { t: "mc", q: "Which nasal sound is in <span class='fr'>onze</span> (11)?", o: ["/ɑ̃/", "/ɔ̃/", "/ɛ̃/"], a: 1, exp: "o + n = <span class='ipa'>/ɔ̃/</span>: <span class='ipa'>/ɔ̃z/</span>." },
      { t: "mc", q: "In which word do you hear the <b>n</b>?", o: ["indien", "indienne"], a: 1, exp: "In <span class='fr'>indienne</span> <span class='ipa'>/ɛ̃.djɛn/</span> the n is followed by a vowel, so it is not nasal." },
      { t: "teach", html: `
<h4>Secret 3: the French R</h4>
<div class="rule">The French R <span class="ipa">/ʁ/</span> is made at the <b>back of the throat</b>, not with the tip of the tongue. Keep the tip of your tongue behind your bottom teeth and make a soft sound, like gently gargling water.<br>
Practise with: <span class="fr">merci</span> <span class="ipa">/mɛʁ.si/</span>, <span class="fr">trois</span> <span class="ipa">/tʁwa/</span>, <span class="fr">quatre</span> <span class="ipa">/katʁ/</span>, <span class="fr">France</span> <span class="ipa">/fʁɑ̃s/</span>.</div>
<div class="tcf">Examiners understand an English or rolled R, so don't panic about it. But a soft throat R makes you sound much more natural, and that counts in the pronunciation part of your score.</div>
`},
      { t: "video", key: "r" },
      { t: "mc", q: "In <span class='fr'>merci</span>, the r is made…", o: ["at the back of the throat", "with a curled tongue, like English", "by rolling the tongue tip"], a: 0, exp: "<span class='ipa'>/ʁ/</span> comes from the back of the throat. The tongue tip stays down." },
      { t: "teach", html: `
<h4>Secret 4: liaison (linking words)</h4>
<div class="rule">A silent final consonant <b>wakes up</b> when the next word starts with a vowel or h. The two words are said as one:
<table><tr><th>Written</th><th>Said</th><th>Linking sound</th></tr>
<tr><td><span class="fr">vous êtes</span> (you are)</td><td class="ipa">/vu.zɛt/</td><td>s → /z/</td></tr>
<tr><td><span class="fr">deux ans</span> (two years)</td><td class="ipa">/dø.zɑ̃/</td><td>x → /z/</td></tr>
<tr><td><span class="fr">vingt ans</span> (twenty years)</td><td class="ipa">/vɛ̃.tɑ̃/</td><td>t → /t/</td></tr>
<tr><td><span class="fr">neuf ans</span> (nine years)</td><td class="ipa">/nœ.vɑ̃/</td><td>f → /v/</td></tr></table></div>
<div class="mistake"><b>never</b> link after <span class="fr">et</span> (and): <span class="fr">et elle</span> (and she) is <span class="ipa">/e ɛl/</span>, not "e-tel".</div>
<h4>Secret 5: elision (je → j')</h4>
<div class="rule">Small words like <b>je</b>, <b>me</b>, <b>de</b> drop their vowel before another vowel or h, and take an apostrophe: <b>je + ai</b> → <span class="fr">j'ai</span> <span class="ipa">/ʒe/</span> (I have), <b>je me appelle</b> → <span class="fr">je m'appelle</span> (my name is), <b>de Algérie</b> → <span class="fr">d'Algérie</span> (from Algeria). This is not optional: <i>je ai</i> is wrong.</div>
`},
      { t: "video", key: "liaison" },
      { t: "mc", q: "In <span class='fr'>vous êtes</span>, do you hear a <b>z</b> between the words?", o: ["Yes: /vu.zɛt/", "No: /vu.ɛt/"], a: 0, exp: "Liaison: the silent s of <span class='fr'>vous</span> wakes up as /z/ because <span class='fr'>êtes</span> starts with a vowel." },
      { t: "mc", q: "How do you say <span class='fr'>deux ans</span> (two years)?", o: ["/dø.ɑ̃/", "/dø.zɑ̃/", "/døks.ɑ̃/"], a: 1, exp: "Liaison: the silent x of <span class='fr'>deux</span> becomes /z/ before the vowel of <span class='fr'>ans</span>." },
      { t: "mc", q: "How do you say <span class='fr'>neuf ans</span> (nine years)?", o: ["/nœf.ɑ̃/", "/nœ.vɑ̃/", "/nœ.ɑ̃/"], a: 1, exp: "A special liaison: f becomes /v/ in <span class='fr'>neuf ans</span>." },
      { t: "mc", q: "How do you say <span class='fr'>et elle</span> (and she)?", o: ["/e.tɛl/", "/e ɛl/"], a: 1, exp: "Never make a liaison after <span class='fr'>et</span>: <span class='ipa'>/e ɛl/</span>." },
      { t: "mc", q: "<b>je + ai</b> (I + have) becomes…", o: ["je ai", "j'ai", "jai"], a: 1, exp: "Elision: je loses its e before a vowel and takes an apostrophe: <span class='fr'>j'ai</span>." }
    ]
  },
  /* ===================== STAGE 2: GREETINGS ===================== */
  {
    id: "s2", part: 1, minutes: 15, title: "Saluer et dire son nom",
    exam: { tcf: "Task 1 starts the moment you sit down. The examiner greets you and you answer <span class='fr'>Bonjour madame</span> or <span class='fr'>Bonjour monsieur</span>. Using <b>vous</b>, never <b>tu</b>, shows the examiner you know the polite register. Never say <span class='fr'>Salut</span> to the examiner.",
      tef: "Both TEF speaking sections are conversations with the examiner, who plays a role. You open with <span class='fr'>Bonjour madame</span> or <span class='fr'>Bonjour monsieur</span>. Using <b>vous</b>, never <b>tu</b>, shows the examiner you know the polite register. Never say <span class='fr'>Salut</span> to the examiner." },
    blocks: [
      { t: "teach", html: `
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
      { t: "type", q: "Traduisez : <b>Hello, sir.</b>", a: ["Bonjour monsieur."], hint: "Bonjour + the polite word for a man", exp: "<span class='fr'>Bonjour monsieur.</span>" },
      { t: "type", q: "Traduisez : <b>Goodbye, madam.</b>", a: ["Au revoir madame."], hint: "Two words for goodbye: au …", exp: "<span class='fr'>Au revoir madame.</span> <span class='fr'>revoir</span> is one word." },
      { t: "teach", html: `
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
      { t: "type", q: "Traduisez : <b>My name is Sara.</b>", a: ["Je m'appelle Sara."], alt: ["Je suis Sara."], hint: "Start with je m'…", exp: "<span class='fr'>Je m'appelle Sara.</span>" },
      { t: "gaps", q: "Complétez (entre amis) :", text: "— Tu t'___ comment ?\n— Je m'___ Omar.", a: [["appelles"], ["appelle"]], hint: "With tu, add an s", exp: "<span class='fr'>tu t'appelles</span> (with s), <span class='fr'>je m'appelle</span> (no s). Same sound." },
      { t: "teach", html: `
<h4>How are you? Nice to meet you</h4>
<div class="rule"><table><tr><th>Question</th><th>Answer</th></tr>
<tr><td><span class="fr">Comment allez-vous ?</span> (polite)</td><td><span class="fr">Je vais bien, merci. Et vous ?</span></td></tr>
<tr><td><span class="fr">Ça va ?</span> (friendly)</td><td><span class="fr">Ça va bien, merci. Et toi ?</span></td></tr></table>
French uses the verb <b>aller</b> (to go) here: "How do you go? I go well." <span class="fr">vous allez</span> = you go, <span class="fr">je vais</span> = I go.<br>
<span class="fr">bien</span> = well, <span class="fr">très bien</span> = very well, <span class="fr">et</span> = and.<br>
<span class="fr">Enchanté</span> = nice to meet you. A woman writes <span class="fr">enchantée</span> (extra e, same sound <span class="ipa">/ɑ̃.ʃɑ̃.te/</span>).</div>
<div class="tcf">Always return the question: <span class="fr">Et vous ?</span> It takes one second and shows the examiner you can hold a polite conversation<span data-exam="tcf">, which is exactly what Task 1 checks</span><span data-exam="tef">, which is what both TEF speaking sections are about</span>.</div>
`},
      { t: "mc", q: "The examiner asks <span class='fr'>Comment allez-vous ?</span> The best answer is:", o: ["Je m'appelle bien.", "Je vais bien, merci. Et vous ?", "Salut, ça va."], a: 1, exp: "<span class='fr'>Je vais bien, merci. Et vous ?</span>" },
      { t: "mc", q: "A woman writes \"Nice to meet you\":", o: ["Enchanté", "Enchantée"], a: 1, exp: "A woman adds an <b>e</b>: <span class='fr'>enchantée</span>. Same sound." },
      { t: "type", q: "Traduisez (avec vous) : <b>Very well, thank you. And you?</b>", a: ["Très bien, merci. Et vous ?"], alt: ["Je vais très bien, merci. Et vous ?"], hint: "très … , merci. Et …", exp: "<span class='fr'>Très bien, merci. Et vous ?</span>" },
      { t: "gaps", q: "Complétez le dialogue (avec vous) :", text: "— Comment ___-vous ?\n— Je ___ bien, merci.", a: [["allez"], ["vais"]], hint: "vous allez / je vais", exp: "<span class='fr'>Comment allez-vous ? Je vais bien, merci.</span>" },
      { t: "gaps", q: "Léa est une femme. Complétez :", text: "___, je m'___ Léa. ___ !", a: [["Bonjour", "Bonsoir"], ["appelle"], ["Enchantée"]], hint: "Greeting / the verb for je / nice to meet you (woman)", exp: "<span class='fr'>Bonjour, je m'appelle Léa. Enchantée !</span>" },
      { t: "order", q: "Construisez : <b>Hello madam, my name is Nadia, nice to meet you.</b>", w: ["Bonjour", "madame,", "je", "m'appelle", "Nadia,", "enchantée."], exp: "Nadia is a woman, so <span class='fr'>enchantée</span>." },
      { t: "order", q: "Construisez : <b>Good evening sir, how are you? Very well, thank you.</b>", w: ["Bonsoir", "monsieur,", "comment", "allez-vous ?", "Très", "bien,", "merci."], exp: "<span class='fr'>Bonsoir monsieur, comment allez-vous ? Très bien, merci.</span>" },
      { t: "gaps", q: "Mini-dialogue avec l'examinateur. Complétez vos réponses :", text: "— Bonjour ! Comment vous appelez-vous ?\n— Je ___ Ahmed.\n— Enchantée. Comment allez-vous ?\n— Je vais ___, merci. Et ___ ?", a: [["m'appelle"], ["bien", "très bien"], ["vous"]], hint: "name verb / well / polite you", exp: "<span class='fr'>Je m'appelle Ahmed. … Je vais bien, merci. Et vous ?</span>" }
    ]
  },
  /* ===================== STAGE 3: ÊTRE, QUESTIONS, NEGATIVES ===================== */
  {
    id: "s3", part: 1, minutes: 18, title: "Le verbe être, les questions simples et ne… pas",
    exam: { tcf: "The verb <b>être</b> is in almost every Task 1 answer. A mistake I hear very often from English speakers is <i>je suis vingt ans</i> (from \"I am twenty\"). In French, age uses <b>avoir</b>: <span class='fr'>j'ai vingt ans</span> (Stage 5). The examiner notices this mix-up immediately.",
      tef: "The verb <b>être</b> is everywhere in TEF speaking: in your answers and in your questions (<span class='fr'>Vous êtes … ?</span>). A mistake I hear very often from English speakers is <i>je suis vingt ans</i> (from \"I am twenty\"). In French, age uses <b>avoir</b>: <span class='fr'>j'ai vingt ans</span> (Stage 5). The examiner notices this mix-up immediately." },
    blocks: [
      { t: "teach", html: `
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
<div class="tip">être is irregular: every form is different. Say the 7 forms out loud 3 times, tapping each one. Your mouth learns faster than your eyes.</div>
`},
      { t: "mc", q: "\"I am\" in French is…", o: ["je es", "je suis", "je est"], a: 1, exp: "<span class='fr'>je suis</span> <span class='ipa'>/ʒə sɥi/</span>." },
      { t: "mc", q: "\"She is\" in French is…", o: ["elle es", "elle est", "elle suis"], a: 1, exp: "<span class='fr'>elle est</span> <span class='ipa'>/ɛ.lɛ/</span>." },
      { t: "mc", q: "\"You are\" (to a friend) is…", o: ["tu es", "tu est", "tu suis"], a: 0, exp: "<span class='fr'>tu es</span>. es (tu) and est (il/elle) sound the same but are written differently." },
      { t: "mc", q: "How is <span class='fr'>est</span> pronounced?", o: ["/ɛ/", "/ɛst/", "/ɛs/"], a: 0, exp: "Final consonants are silent (Secret 1): <span class='fr'>est</span> = <span class='ipa'>/ɛ/</span>." },
      { t: "mc", q: "\"We are\" in French is…", o: ["nous êtes", "nous sommes", "nous sont"], a: 1, exp: "<span class='fr'>nous sommes</span> <span class='ipa'>/nu sɔm/</span>." },
      { t: "teach", html: `
<h4>Who you are: jobs, situation, feelings</h4>
<div class="rule">Use être + a word to say your job, your situation or how you feel. With a job, French does <b>not</b> use "a / an": <span class="fr">Je suis étudiant.</span> (I am a student).</div>
<p>Words for today (tap to hear):</p>
<table><tr><th>Man</th><th>Woman</th><th>English</th></tr>
<tr><td><span class="fr">étudiant</span> <span class="ipa">/e.ty.djɑ̃/</span></td><td><span class="fr">étudiante</span> <span class="ipa">/e.ty.djɑ̃t/</span></td><td>student</td></tr>
<tr><td><span class="fr">professeur</span></td><td><span class="fr">professeure</span></td><td>teacher</td></tr>
<tr><td><span class="fr">ingénieur</span></td><td><span class="fr">ingénieure</span></td><td>engineer</td></tr>
<tr><td><span class="fr">médecin</span></td><td><span class="fr">médecin</span></td><td>doctor</td></tr>
<tr><td><span class="fr">infirmier</span></td><td><span class="fr">infirmière</span></td><td>nurse</td></tr>
<tr><td><span class="fr">marié</span></td><td><span class="fr">mariée</span></td><td>married</td></tr>
<tr><td><span class="fr">content</span> <span class="ipa">/kɔ̃.tɑ̃/</span></td><td><span class="fr">contente</span> <span class="ipa">/kɔ̃.tɑ̃t/</span></td><td>happy</td></tr>
<tr><td><span class="fr">fatigué</span></td><td><span class="fr">fatiguée</span></td><td>tired</td></tr></table>
<details class="ipahelp"><summary>Your job is not here? Find it (English → français)</summary><table><tr><th>English</th><th>Homme</th><th>Femme</th></tr><tr><td>accountant</td><td><span class="fr">comptable</span></td><td><i>same</i></td></tr><tr><td>architect</td><td><span class="fr">architecte</span></td><td><i>same</i></td></tr><tr><td>baker</td><td><span class="fr">boulanger</span></td><td><span class="fr">boulangère</span></td></tr><tr><td>banker / bank employee</td><td><span class="fr">employé de banque</span></td><td><span class="fr">employée de banque</span></td></tr><tr><td>builder / construction worker</td><td><span class="fr">ouvrier du bâtiment</span></td><td><span class="fr">ouvrière du bâtiment</span></td></tr><tr><td>businessman / businesswoman</td><td><span class="fr">homme d'affaires</span></td><td><span class="fr">femme d'affaires</span></td></tr><tr><td>caregiver / care worker</td><td><span class="fr">aide-soignant</span></td><td><span class="fr">aide-soignante</span></td></tr><tr><td>cashier</td><td><span class="fr">caissier</span></td><td><span class="fr">caissière</span></td></tr><tr><td>childcare worker</td><td><span class="fr">éducateur</span></td><td><span class="fr">éducatrice</span></td></tr><tr><td>civil servant</td><td><span class="fr">fonctionnaire</span></td><td><i>same</i></td></tr><tr><td>cleaner</td><td><span class="fr">agent d'entretien</span></td><td><span class="fr">agente d'entretien</span></td></tr><tr><td>cook / chef</td><td><span class="fr">cuisinier</span></td><td><span class="fr">cuisinière</span></td></tr><tr><td>delivery driver</td><td><span class="fr">livreur</span></td><td><span class="fr">livreuse</span></td></tr><tr><td>dentist</td><td><span class="fr">dentiste</span></td><td><i>same</i></td></tr><tr><td>doctor</td><td><span class="fr">médecin</span></td><td><i>same</i></td></tr><tr><td>driver</td><td><span class="fr">chauffeur</span></td><td><span class="fr">chauffeuse</span></td></tr><tr><td>electrician</td><td><span class="fr">électricien</span></td><td><span class="fr">électricienne</span></td></tr><tr><td>engineer</td><td><span class="fr">ingénieur</span></td><td><span class="fr">ingénieure</span></td></tr><tr><td>factory worker</td><td><span class="fr">ouvrier</span></td><td><span class="fr">ouvrière</span></td></tr><tr><td>farmer</td><td><span class="fr">agriculteur</span></td><td><span class="fr">agricultrice</span></td></tr><tr><td>hairdresser</td><td><span class="fr">coiffeur</span></td><td><span class="fr">coiffeuse</span></td></tr><tr><td>IT specialist / developer</td><td><span class="fr">informaticien</span></td><td><span class="fr">informaticienne</span></td></tr><tr><td>journalist</td><td><span class="fr">journaliste</span></td><td><i>same</i></td></tr><tr><td>lawyer</td><td><span class="fr">avocat</span></td><td><span class="fr">avocate</span></td></tr><tr><td>manager</td><td><span class="fr">gestionnaire</span></td><td><i>same</i></td></tr><tr><td>mechanic</td><td><span class="fr">mécanicien</span></td><td><span class="fr">mécanicienne</span></td></tr><tr><td>nurse</td><td><span class="fr">infirmier</span></td><td><span class="fr">infirmière</span></td></tr><tr><td>pharmacist</td><td><span class="fr">pharmacien</span></td><td><span class="fr">pharmacienne</span></td></tr><tr><td>plumber</td><td><span class="fr">plombier</span></td><td><span class="fr">plombière</span></td></tr><tr><td>police officer</td><td><span class="fr">policier</span></td><td><span class="fr">policière</span></td></tr><tr><td>researcher</td><td><span class="fr">chercheur</span></td><td><span class="fr">chercheuse</span></td></tr><tr><td>retired</td><td><span class="fr">retraité</span></td><td><span class="fr">retraitée</span></td></tr><tr><td>salesperson</td><td><span class="fr">vendeur</span></td><td><span class="fr">vendeuse</span></td></tr><tr><td>secretary / assistant</td><td><span class="fr">secrétaire</span></td><td><i>same</i></td></tr><tr><td>soldier</td><td><span class="fr">militaire</span></td><td><i>same</i></td></tr><tr><td>stay-at-home parent</td><td><span class="fr">père au foyer</span></td><td><span class="fr">mère au foyer</span></td></tr><tr><td>student</td><td><span class="fr">étudiant</span></td><td><span class="fr">étudiante</span></td></tr><tr><td>teacher</td><td><span class="fr">professeur</span></td><td><span class="fr">professeure</span></td></tr><tr><td>translator</td><td><span class="fr">traducteur</span></td><td><span class="fr">traductrice</span></td></tr><tr><td>unemployed / looking for work</td><td><span class="fr">au chômage</span></td><td><i>same</i></td></tr><tr><td>waiter / waitress</td><td><span class="fr">serveur</span></td><td><span class="fr">serveuse</span></td></tr></table><p class="small">Say it the same way: <span class="fr">Je suis infirmière.</span> <span class="fr">Je suis au chômage.</span> No <i>un</i> / <i>une</i>. Not in the list? Write your question in the summary at the end of the lesson and I will tell you the word.</p></details>

<p>Small words: <span class="fr">très</span> (very), <span class="fr">et</span> (and), <span class="fr">ou</span> (or), <span class="fr">oui</span> (yes), <span class="fr">non</span> (no), <span class="fr">mon mari</span> (my husband), <span class="fr">ma femme</span> (my wife).</p>
<div class="rule"><b>Masculine and feminine:</b> many words add <b>-e</b> for a woman: <span class="fr">étudiant</span> → <span class="fr">étudiante</span>, <span class="fr">content</span> → <span class="fr">contente</span>, <span class="fr">marié</span> → <span class="fr">mariée</span>. In <span class="fr">étudiante</span> and <span class="fr">contente</span> you now hear the t, because it is no longer the last letter.</div>
<div class="mistake">✗ <i>Je suis <b>un</b> étudiant</i> → ✓ <span class="fr">Je suis étudiant.</span></div>
`},
      { t: "mc", q: "Which sentence is correct?", o: ["Je suis un étudiant.", "Je suis étudiant.", "Je étudiant."], a: 1, exp: "No un / une with a job after être." },
      { t: "mc", q: "A woman says <b>I am married</b>:", o: ["Je suis marié.", "Je suis mariée.", "Je est mariée."], a: 1, exp: "Feminine adds an e: <span class='fr'>mariée</span>. Same sound." },
      { t: "gaps", q: "Complétez avec être :", text: "Je ___ ingénieur et ma femme ___ médecin.", a: [["suis"], ["est"]], hint: "je … / ma femme = she …", exp: "<span class='fr'>Je suis ingénieur et ma femme est médecin.</span>" },
      { t: "gaps", q: "Complétez avec être :", text: "Il ___ étudiant et elle ___ étudiante.", a: [["est"], ["est"]], hint: "Same form for he and she", exp: "<span class='fr'>il est</span>, <span class='fr'>elle est</span>." },
      { t: "type", q: "Traduisez (vous êtes un homme) : <b>I am a student.</b>", a: ["Je suis étudiant."], alt: ["Je suis étudiante."], hint: "Remember: no \"un\"", exp: "<span class='fr'>Je suis étudiant.</span>" },
      { t: "type", q: "Traduisez : <b>She is a teacher.</b>", a: ["Elle est professeur."], alt: ["Elle est professeure.", "Elle est prof."], hint: "elle + être + job, no article", exp: "<span class='fr'>Elle est professeure.</span> or <span class='fr'>Elle est professeur.</span> Both are accepted." },
      { t: "order", q: "Construisez (une femme parle) : <b>I am a student and I am very happy.</b>", w: ["Je", "suis", "étudiante", "et", "je", "suis", "très", "contente."], exp: "Feminine forms: <span class='fr'>étudiante</span>, <span class='fr'>contente</span>." },
      { t: "order", q: "Construisez : <b>My husband is an engineer and he is happy.</b>", w: ["Mon", "mari", "est", "ingénieur", "et", "il", "est", "content."], exp: "<span class='fr'>Mon mari est ingénieur et il est content.</span>" },
      { t: "teach", html: `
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
      { t: "type", q: "Traduisez : <b>I am not married.</b>", a: ["Je ne suis pas marié."], alt: ["Je ne suis pas mariée."], hint: "je ne … pas", exp: "<span class='fr'>Je ne suis pas marié.</span> (a woman writes <span class='fr'>mariée</span>)" },
      { t: "type", q: "Traduisez : <b>He is not a doctor.</b>", a: ["Il n'est pas médecin."], hint: "il n'… pas, no article", exp: "<span class='fr'>Il n'est pas médecin.</span> n' before est." },
      { t: "gaps", q: "Complétez :", text: "— Tu ___ fatigué ?\n— Non, je ne ___ pas fatigué, je suis content.", a: [["es"], ["suis"]], hint: "tu … / je …", exp: "<span class='fr'>Tu es fatigué ? Non, je ne suis pas fatigué, je suis content.</span>" },
      { t: "order", q: "Construisez (question avec vous) : <b>Are you a teacher or are you a student?</b>", w: ["Vous", "êtes", "professeur", "ou", "vous", "êtes", "étudiant ?"], exp: "<span class='fr'>Vous êtes</span> <span class='ipa'>/vu.zɛt/</span>. <span class='fr'>ou</span> = or." },
      { t: "gaps", q: "L'examinateur demande votre profession. Complétez :", text: "— Vous êtes étudiant ?\n— Non, je ne ___ pas étudiant, je ___ ingénieur.", a: [["suis"], ["suis"]], hint: "je … twice", exp: "<span class='fr'>Non, je ne suis pas étudiant, je suis ingénieur.</span> A negative + the real information." }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Pause orale (3 minutes)", isBreak: true },
  /* ===================== STAGE 4: NATIONALITY ===================== */
  {
    id: "s4", part: 2, minutes: 15, title: "La nationalité et le pays : je suis…, je viens de…",
    exam: { tcf: "<span class='fr'>Vous venez d'où ?</span> is one of the classic Task 1 questions. The examiner listens for two things: the right small word (<b>du, de, d', des</b>) and the feminine form if you are a woman. <span class='fr'>indienne</span> does not sound like <span class='fr'>indien</span>, so this mistake is heard, not only written.",
      tef: "<span class='fr'>Vous venez d'où ?</span> is a question you can ask in TEF Section A, and one you will answer in every conversation in Canada. The examiner listens for two things: the right small word (<b>du, de, d', des</b>) and the feminine form if you are a woman. <span class='fr'>indienne</span> does not sound like <span class='fr'>indien</span>, so this mistake is heard, not only written." },
    blocks: [
      { t: "teach", html: `
<h4>Nationalities: masculine and feminine</h4>
<div class="rule">Your nationality goes after être: <span class="fr">Je suis indien.</span> A woman uses the feminine form: <span class="fr">Je suis indienne.</span>
<table><tr><th>Man</th><th>Woman</th><th>English</th></tr>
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
      { t: "teach", html: `
<h4>Where you come from: je viens de…</h4>
<div class="rule"><b>venir</b> = to come: <span class="fr">je viens</span> <span class="ipa">/ʒə vjɛ̃/</span>, <span class="fr">tu viens</span>, <span class="fr">il vient / elle vient</span>, <span class="fr">vous venez</span>.<br>
The examiner asks: <span class="fr">Vous venez d'où ?</span> = Where do you come from? (<span class="fr">où</span> = where)</div>
<div class="rule">Countries in French are masculine, feminine or plural, and that changes the small word after <b>viens</b>:
<table><tr><th>Country</th><th>Type</th><th>I come from…</th></tr>
<tr><td><span class="fr">le Nigeria</span>, <span class="fr">le Cameroun</span>, <span class="fr">le Brésil</span>, <span class="fr">le Maroc</span></td><td>masculine (le)</td><td><span class="fr">je viens du Nigeria</span>: de + le = <b>du</b></td></tr>
<tr><td><span class="fr">la Chine</span>, <span class="fr">la Colombie</span>, <span class="fr">la France</span></td><td>feminine (la)</td><td><span class="fr">je viens de Chine</span>: <b>de</b></td></tr>
<tr><td><span class="fr">l'Inde</span>, <span class="fr">l'Iran</span>, <span class="fr">l'Algérie</span></td><td>starts with a vowel</td><td><span class="fr">je viens d'Inde</span>: <b>d'</b></td></tr>
<tr><td><span class="fr">les Philippines</span>, <span class="fr">les États-Unis</span></td><td>plural (les)</td><td><span class="fr">je viens des Philippines</span>: de + les = <b>des</b></td></tr></table></div>
<div class="tip">Most countries ending in <b>-e</b> are feminine (la Chine, la Colombie). Most others are masculine (le Nigeria, le Brésil). A few exceptions exist, like <span class="fr">le Mexique</span>.</div>
<div class="mistake">✗ <i>Je viens de le Nigeria</i> → ✓ <span class="fr">Je viens du Nigeria.</span> de + le always becomes du.</div>
`},
      { t: "mc", q: "<span class='fr'>le Maroc</span> → I come from Morocco:", o: ["Je viens de Maroc.", "Je viens du Maroc.", "Je viens de le Maroc."], a: 1, exp: "Masculine: de + le = <b>du</b>." },
      { t: "mc", q: "<span class='fr'>la France</span> → I come from France:", o: ["Je viens de France.", "Je viens du France.", "Je viens de la France."], a: 0, exp: "Feminine: <b>de</b>." },
      { t: "mc", q: "<span class='fr'>l'Inde</span> → I come from India:", o: ["Je viens de Inde.", "Je viens du Inde.", "Je viens d'Inde."], a: 2, exp: "Vowel: de → <b>d'</b>." },
      { t: "mc", q: "<span class='fr'>les Philippines</span> → I come from the Philippines:", o: ["Je viens des Philippines.", "Je viens de Philippines.", "Je viens du Philippines."], a: 0, exp: "Plural: de + les = <b>des</b>." },
      { t: "type", q: "Traduisez : <b>I come from Cameroon.</b>", a: ["Je viens du Cameroun."], hint: "le Cameroun → du", exp: "<span class='fr'>Je viens du Cameroun.</span>" },
      { t: "teach", html: `<h4>Now both together</h4><div class="tcf">In the exam, give both: nationality (être) and country (venir de). <span class="fr">Je suis indien, je viens d'Inde.</span> Two sentences instead of one word.</div>` },
      { t: "gaps", q: "Un homme du Brésil. Complétez :", text: "Je suis ___ et je viens ___ Brésil.", a: [["brésilien"], ["du"]], hint: "masculine nationality / de + le", exp: "<span class='fr'>Je suis brésilien et je viens du Brésil.</span>" },
      { t: "gaps", q: "Une femme de Colombie. Complétez :", text: "Elle est ___ et elle vient ___ Colombie.", a: [["colombienne"], ["de"]], hint: "-ien → -ienne / feminine country", tip: "colombien / colombienne = Colombian", exp: "<span class='fr'>Elle est colombienne et elle vient de Colombie.</span>" },
      { t: "gaps", q: "Complétez (vous êtes un homme nigérian) :", text: "— Vous venez d'où ?\n— Je ___ du Nigeria, je suis ___.", a: [["viens"], ["nigérian"]], hint: "venir with je / nationality", exp: "<span class='fr'>Je viens du Nigeria, je suis nigérian.</span>" },
      { t: "type", q: "Traduisez : <b>She is French and she comes from France.</b>", a: ["Elle est française et elle vient de France."], hint: "elle est … et elle vient de …", exp: "<span class='fr'>Elle est française et elle vient de France.</span>" },
      { t: "order", q: "Construisez (une femme parle) : <b>I am Iranian and I come from Iran.</b>", w: ["Je", "suis", "iranienne", "et", "je", "viens", "d'Iran."], exp: "<span class='fr'>iranienne</span> and <span class='fr'>d'Iran</span>." },
      { t: "order", q: "Construisez : <b>My husband is Filipino, he comes from the Philippines.</b>", w: ["Mon", "mari", "est", "philippin,", "il", "vient", "des", "Philippines."], exp: "<span class='fr'>il vient des Philippines</span>: plural country." }
    ]
  },
  /* ===================== STAGE 5: NUMBERS AND AGE ===================== */
  {
    id: "s5", part: 2, minutes: 15, title: "Les nombres de 0 à 20 et l'âge : j'ai … ans",
    exam: { tcf: "<span class='fr'>Quel âge avez-vous ?</span> comes up in nearly every Task 1. Answer with a full sentence, <span class='fr'>J'ai vingt ans</span>, and make the liaison. Numbers also come back in the listening test (prices, times, phone numbers), so learn 0 to 20 perfectly now.",
      tef: "Numbers come back everywhere in the TEF: in the listening test (prices, times, phone numbers) and in Section A, where you often ask about prices and times. Learn 0 to 20 perfectly now, and always give your age with avoir: <span class='fr'>J'ai vingt ans</span>." },
    blocks: [
      { t: "teach", html: `
<h4>Numbers 0 to 20</h4>
<p>Tap each number to hear it.</p>
<div class="numgrid">
${[["0","zéro","ze.ʁo"],["1","un","œ̃"],["2","deux","dø"],["3","trois","tʁwa"],["4","quatre","katʁ"],["5","cinq","sɛ̃k"],["6","six","sis"],["7","sept","sɛt"],["8","huit","ɥit"],["9","neuf","nœf"],["10","dix","dis"],["11","onze","ɔ̃z"],["12","douze","duz"],["13","treize","tʁɛz"],["14","quatorze","ka.tɔʁz"],["15","quinze","kɛ̃z"],["16","seize","sɛz"],["17","dix-sept","di.sɛt"],["18","dix-huit","di.zɥit"],["19","dix-neuf","diz.nœf"],["20","vingt","vɛ̃"]].map(([n,w,p])=>`<div class="num"><b>${n}</b><span class="fr">${w}</span><span class="ipa">/${p}/</span></div>`).join("")}
</div>
<div class="rule"><ul style="margin:0">
<li><span class="fr">sept</span> <span class="ipa">/sɛt/</span>: the p is silent.</li>
<li><span class="fr">vingt</span> <span class="ipa">/vɛ̃/</span>: the g and t are silent.</li>
<li><span class="fr">six</span> <span class="ipa">/sis/</span> and <span class="fr">dix</span> <span class="ipa">/dis/</span>: alone, the x sounds like /s/.</li>
<li>17, 18, 19 are "ten-seven, ten-eight, ten-nine", with hyphens: <span class="fr">dix-sept</span>, <span class="fr">dix-huit</span>, <span class="fr">dix-neuf</span>.</li></ul></div>
<div class="mistake"><span class="fr">seize</span> (16) looks like English "six" but means sixteen. <span class="fr">douze</span> (12) and <span class="fr">deux</span> (2) are easy to mix up.</div>
`},
      { t: "mc", q: "7 en français :", o: ["six", "sept", "seize"], a: 1, exp: "<span class='fr'>sept</span> <span class='ipa'>/sɛt/</span>." },
      { t: "mc", q: "15 en français :", o: ["quinze", "quatorze", "cinq"], a: 0, exp: "<span class='fr'>quinze</span> = 15." },
      { t: "mc", q: "12 en français :", o: ["deux", "douze", "dix"], a: 1, exp: "<span class='fr'>douze</span> = 12." },
      { t: "mc", q: "<span class='fr'>seize</span> means…", o: ["6", "16", "7"], a: 1, exp: "<span class='fr'>seize</span> = 16." },
      { t: "mc", q: "<span class='fr'>dix-neuf</span> means…", o: ["9", "19", "10"], a: 1, exp: "dix (10) + neuf (9) = 19." },
      { t: "mc", q: "In <span class='fr'>sept</span>, the p is…", o: ["pronounced", "silent"], a: 1, exp: "<span class='ipa'>/sɛt/</span>." },
      { t: "type", q: "Écrivez en lettres : <b>14</b>", a: ["quatorze"], hint: "starts with quat…", exp: "<span class='fr'>quatorze</span>." },
      { t: "type", q: "Écrivez en lettres : <b>18</b>", a: ["dix-huit"], alt: ["dix huit"], hint: "ten-eight, with a hyphen", exp: "<span class='fr'>dix-huit</span>." },
      { t: "type", q: "Écrivez en lettres : <b>20</b>", a: ["vingt"], hint: "5 letters, two silent at the end", exp: "<span class='fr'>vingt</span>." },
      { t: "teach", html: `
<h4>Your age: avoir + number + ans</h4>
<div class="rule">French doesn't say "I am 20". It says "I <b>have</b> 20 years": <span class="fr">J'ai vingt ans.</span> The verb is <b>avoir</b> (to have):
<table><tr><th>French</th><th>Said</th><th>English</th></tr>
<tr><td><span class="fr">j'ai</span></td><td class="ipa">/ʒe/</td><td>I have</td></tr>
<tr><td><span class="fr">tu as</span></td><td class="ipa">/ty a/</td><td>you have (friend)</td></tr>
<tr><td><span class="fr">il a / elle a</span></td><td class="ipa">/i.la/ /ɛ.la/</td><td>he / she has</td></tr>
<tr><td><span class="fr">vous avez</span></td><td class="ipa">/vu.za.ve/</td><td>you have (polite)</td></tr></table>
The examiner asks: <span class="fr">Quel âge avez-vous ?</span> = How old are you? You answer: <span class="fr">J'ai … ans.</span> (<span class="fr">ans</span> = years)</div>
<div class="rule"><b>Liaison with ans:</b> <span class="fr">un an</span> <span class="ipa">/œ̃.nɑ̃/</span>, <span class="fr">deux ans</span> <span class="ipa">/dø.zɑ̃/</span>, <span class="fr">trois ans</span> <span class="ipa">/tʁwa.zɑ̃/</span>, <span class="fr">six ans</span> <span class="ipa">/si.zɑ̃/</span>, <span class="fr">dix ans</span> <span class="ipa">/di.zɑ̃/</span>, <span class="fr">neuf ans</span> <span class="ipa">/nœ.vɑ̃/</span>, <span class="fr">vingt ans</span> <span class="ipa">/vɛ̃.tɑ̃/</span>.</div>
<div class="mistake">✗ <i>Je suis vingt ans</i> → ✓ <span class="fr">J'ai vingt ans.</span> ✗ <i>J'ai vingt</i> → ✓ <span class="fr">J'ai vingt ans.</span> In French you must say "years".</div>
<p>Two family words for the exercises: <span class="fr">mon fils</span> <span class="ipa">/mɔ̃ fis/</span> (my son), <span class="fr">ma fille</span> <span class="ipa">/ma fij/</span> (my daughter).</p>
<div class="tip"><b>Over 20?</b> Learn your real age today: <span class="fr">trente</span> (30), <span class="fr">quarante</span> (40), <span class="fr">cinquante</span> (50), <span class="fr">soixante</span> (60). Add the unit with a hyphen: <span class="fr">trente-deux</span> (32). For 21, 31, 41: <span class="fr">vingt et un</span>, <span class="fr">trente et un</span>.</div>
`},
      { t: "mc", q: "<span class='fr'>dix ans</span> is pronounced…", o: ["/dis.ɑ̃/", "/di.zɑ̃/", "/diks.ɑ̃/"], a: 1, exp: "Liaison: x → /z/." },
      { t: "mc", q: "Which sentence is correct?", o: ["Je suis seize ans.", "J'ai seize ans.", "J'ai seize."], a: 1, exp: "avoir + number + ans." },
      { t: "gaps", q: "Complétez :", text: "J'___ dix-sept ___.", a: [["ai"], ["ans"]], hint: "avoir with je / years", exp: "<span class='fr'>J'ai dix-sept ans.</span>" },
      { t: "gaps", q: "Complétez la question et la réponse :", text: "— Quel âge ___-vous ?\n— J'ai vingt ___.", a: [["avez"], ["ans"]], hint: "avoir with vous / years", exp: "<span class='fr'>Quel âge avez-vous ? J'ai vingt ans.</span>" },
      { t: "type", q: "Traduisez : <b>I am 19 years old.</b>", a: ["J'ai dix-neuf ans."], alt: ["J'ai 19 ans."], hint: "French says \"I have … years\"", exp: "<span class='fr'>J'ai dix-neuf ans.</span>" },
      { t: "type", q: "Traduisez : <b>She is 11 years old.</b>", a: ["Elle a onze ans."], alt: ["Elle a 11 ans."], hint: "avoir with elle = a", exp: "<span class='fr'>Elle a onze ans.</span>" },
      { t: "order", q: "Construisez : <b>My son is six, my daughter is three.</b>", w: ["Mon", "fils", "a", "six", "ans,", "ma", "fille", "a", "trois", "ans."], exp: "<span class='fr'>Mon fils a six ans, ma fille a trois ans.</span>" }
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
      { t: "mc", q: "The examiner asks <span class='fr'>Vous venez d'où ?</span> This means:", o: ["What is your name?", "Where do you come from?", "How old are you?"], a: 1, exp: "<span class='fr'>venir</span> = to come, <span class='fr'>d'où</span> = from where." },
      { t: "mc", q: "<span class='fr'>Quel âge avez-vous ?</span> means:", o: ["How are you?", "How old are you?", "What do you do?"], a: 1, exp: "Answer with <span class='fr'>J'ai … ans</span>." },
      { t: "mc", q: "<span class='fr'>Qu'est-ce que vous faites dans la vie ?</span> asks about…", o: ["your job or studies", "your country", "your age"], a: 0, exp: "\"What do you do in life?\" Answer: <span class='fr'>Je suis étudiant / ingénieur…</span>" },
      { t: "mc", q: "The examiner asks <span class='fr'>Quel âge avez-vous ?</span> Which answer gets the most credit?", o: ["Vingt.", "J'ai vingt ans.", "Je suis vingt ans."], a: 1, exp: "A full, correct sentence." },
      { t: "mc", q: "<span class='fr'>Vous êtes marié ?</span> You are not. The best answer:", o: ["Non.", "Non, je ne suis pas marié.", "Non, je suis pas marié."], a: 1, exp: "A full negative with ne … pas." },
      { t: "type", q: "You are Arjun, from India. Answer: <span class='fr'>Vous venez d'où ?</span>", a: ["Je viens d'Inde."], alt: ["Je viens d'Inde, je suis indien.", "Je suis indien, je viens d'Inde."], hint: "l'Inde → d'", exp: "<span class='fr'>Je viens d'Inde.</span> Even better: add <span class='fr'>je suis indien</span>." },
      { t: "type", q: "You are Arjun (20 years old). Answer: <span class='fr'>Quel âge avez-vous ?</span>", a: ["J'ai vingt ans."], alt: ["J'ai 20 ans."], hint: "j'ai … ans", exp: "<span class='fr'>J'ai vingt ans.</span> <span class='ipa'>/ʒe vɛ̃.tɑ̃/</span>" },
      { t: "order", q: "Construisez la phrase d'Arjun : <b>My name is Arjun and I come from India.</b>", w: ["Je", "m'appelle", "Arjun", "et", "je", "viens", "d'Inde."], exp: "Two facts in one sentence, linked with <span class='fr'>et</span>." },
      { t: "builder" },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 6 (TEF): SECTION A ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 15, tcf: true, title: "TEF, section A : poser des questions à l'examinateur",
    exam: "In Section A (5 minutes) you must <b>obtain information</b>: the examiner plays a person, and you ask the questions. The more relevant questions you ask, the more you show. Students lose points when they ask two or three questions and then go silent.",
    blocks: [
      { t: "teach", html: `
<h4>Turn what you know into questions</h4>
<div class="rule">You already know the two easiest ways to ask a question:
<ul style="margin:4px 0"><li>A normal sentence with your <b>voice going up</b>: <span class="fr">Vous êtes étudiant ?</span></li>
<li>A question word you learned today: <span class="fr">comment</span> (how), <span class="fr">où</span> (where), <span class="fr">quel âge</span> (what age).</li></ul>
<table><tr><th>You want to know…</th><th>You ask (polite)</th></tr>
<tr><td>her or his name</td><td><span class="fr">Comment vous appelez-vous ?</span></td></tr>
<tr><td>how she or he is</td><td><span class="fr">Comment allez-vous ?</span></td></tr>
<tr><td>where she or he comes from</td><td><span class="fr">Vous venez d'où ?</span></td></tr>
<tr><td>her or his age</td><td><span class="fr">Quel âge avez-vous ?</span></td></tr>
<tr><td>if she or he is a student</td><td><span class="fr">Vous êtes étudiant ?</span> / <span class="fr">Vous êtes étudiante ?</span></td></tr>
<tr><td>if she or he is married</td><td><span class="fr">Vous êtes marié ?</span> / <span class="fr">Vous êtes mariée ?</span></td></tr></table></div>
<div class="mistake">✗ <i>Tu t'appelles comment ?</i> to the examiner → ✓ <span class="fr">Comment vous appelez-vous ?</span> In Section A the examiner is a stranger: always <b>vous</b>.</div>
<div class="tcf">Start with a greeting, then ask one short question at a time and listen to the answer. <span class="fr">Bonjour madame ! Comment allez-vous ? Comment vous appelez-vous ?</span> Short, correct questions score better than one long question full of mistakes.</div>
`},
      { t: "mc", q: "In TEF Section A, you mainly…", o: ["answer questions about yourself", "ask the examiner questions to get information", "read a text out loud"], a: 1, exp: "Section A = <b>obtain information</b>: you ask the questions." },
      { t: "mc", q: "You want to know the examiner's name. You ask:", o: ["Tu t'appelles comment ?", "Comment vous appelez-vous ?", "Je m'appelle comment ?"], a: 1, exp: "Polite question with vous: <span class='fr'>Comment vous appelez-vous ?</span>" },
      { t: "mc", q: "You want to know where she comes from. You ask:", o: ["Vous venez d'où ?", "Je viens d'où ?", "Vous êtes où ?"], a: 0, exp: "<span class='fr'>Vous venez d'où ?</span> = Where do you come from?" },
      { t: "mc", q: "How do you make <span class='fr'>Vous êtes infirmière.</span> a question when you speak?", o: ["Say it with your voice going up at the end", "Say it more slowly", "Add merci at the end"], a: 0, exp: "Rising intonation: <span class='fr'>Vous êtes infirmière ?</span>" },
      { t: "type", q: "Demandez (avec vous) : <b>How old are you?</b>", a: ["Quel âge avez-vous ?"], hint: "quel âge + avoir with vous", exp: "<span class='fr'>Quel âge avez-vous ?</span>" },
      { t: "type", q: "Demandez à un homme (avec vous) : <b>Are you a student?</b>", a: ["Vous êtes étudiant ?"], hint: "vous êtes + job + ?", exp: "<span class='fr'>Vous êtes étudiant ?</span> with your voice going up." },
      { t: "type", q: "Demandez à une femme (avec vous) : <b>Are you married?</b>", a: ["Vous êtes mariée ?"], hint: "feminine: mariée", exp: "<span class='fr'>Vous êtes mariée ?</span>" },
      { t: "order", q: "Construisez : <b>Hello madam, how are you? What is your name?</b>", w: ["Bonjour", "madame,", "comment", "allez-vous ?", "Comment", "vous", "appelez-vous ?"], exp: "Greeting first, then short polite questions." },
      { t: "gaps", q: "Complétez vos questions :", text: "— Vous ___ d'où ?\n— Je viens du Brésil.\n— Vous ___ brésilienne ?\n— Oui, je suis brésilienne.", a: [["venez"], ["êtes"]], hint: "venir with vous / être with vous", exp: "<span class='fr'>Vous venez d'où ? … Vous êtes brésilienne ?</span>" },
      { t: "builder" },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 7: READING ===================== */
  {
    id: "s7", part: 2, minutes: 8, title: "Lecture : Sofia se présente",
    exam: { tcf: "The TCF reading test starts with short, simple texts like this one. And every sentence here is one you can reuse when you talk about yourself.",
      tef: "The TEF reading test (40 questions in 60 minutes) starts with short everyday texts like this one. And every sentence here is one you can reuse when you talk about yourself." },
    blocks: [
      { t: "teach", html: `
<p>Read the text. Tap any sentence to hear it.</p>
<div class="words"><b>New words in this text:</b> <span class="fr">mon ami</span> = my friend, <span class="fr">aujourd'hui</span> = today, <span class="fr">mais</span> = but, <span class="fr">fatigués</span> / <span class="fr">contents</span> = tired / happy (plural, with -s).</div>
<div class="reading">
<p><span class="fr">Bonjour ! Je m'appelle Sofia.</span> <span class="fr">Je suis russe, je viens de Russie.</span> <span class="fr">J'ai dix-neuf ans et je suis étudiante.</span> <span class="fr">Je ne suis pas mariée.</span></p>
<p><span class="fr">Mon ami s'appelle Chidi.</span> <span class="fr">Il est nigérian, il vient du Nigeria.</span> <span class="fr">Il a vingt ans et il est ingénieur.</span></p>
<p><span class="fr">Aujourd'hui, nous sommes fatigués, mais nous sommes très contents !</span></p>
</div>`},
      { t: "mc", q: "Sofia est de quelle nationalité ?", o: ["nigériane", "russe", "française"], a: 1, exp: "<span class='fr'>Je suis russe, je viens de Russie.</span>" },
      { t: "mc", q: "Quel âge a Sofia ?", o: ["9", "19", "20"], a: 1, exp: "<span class='fr'>J'ai dix-neuf ans</span> = 19." },
      { t: "mc", q: "Vrai ou faux : Sofia est mariée.", o: ["Vrai", "Faux"], a: 1, exp: "<span class='fr'>Je ne suis pas mariée.</span>" },
      { t: "mc", q: "Qu'est-ce que Chidi fait dans la vie ?", o: ["Il est étudiant.", "Il est ingénieur.", "Il est médecin."], a: 1, exp: "<span class='fr'>il est ingénieur</span>." },
      { t: "mc", q: "Chidi vient d'où ?", o: ["du Nigeria", "d'Inde", "de Russie"], a: 0, exp: "<span class='fr'>Il vient du Nigeria.</span>" },
      { t: "mc", q: "Vrai ou faux : Aujourd'hui, Sofia et Chidi sont fatigués, mais très contents.", o: ["Vrai", "Faux"], a: 0, exp: "<span class='fr'>nous sommes fatigués, mais nous sommes très contents</span>." },
      { t: "type", q: "Répondez comme Sofia : <span class='fr'>Qu'est-ce que vous faites dans la vie ?</span>", a: ["Je suis étudiante."], alt: ["Je suis étudiante, j'ai dix-neuf ans."], hint: "Sofia is a woman: feminine form", exp: "<span class='fr'>Je suis étudiante.</span>" }
    ]
  },
  /* ===================== STAGE 8: FINAL CHALLENGE ===================== */
  {
    id: "s8", part: 2, minutes: 12, title: "Défi final",
    blocks: [
      { t: "teach", html: `<p>Everything from today, mixed. No new rules: if you hesitate, use the hint. Your first answer counts for the score.</p>` },
      { t: "mc", q: "When do you say <span class='fr'>Bonsoir</span>?", o: ["In the morning", "In the evening", "To say goodbye to friends"], a: 1, exp: "<span class='fr'>Bonsoir</span> = good evening." },
      { t: "gaps", q: "Complétez la présentation d'Inès :", text: "Bonjour ! Je ___ Inès, je ___ française et j'___ quinze ans.", a: [["m'appelle"], ["suis"], ["ai"]], hint: "name verb / être / avoir", exp: "<span class='fr'>Je m'appelle Inès, je suis française et j'ai quinze ans.</span>" },
      { t: "type", q: "Traduisez : <b>He comes from Canada.</b>", a: ["Il vient du Canada."], hint: "le Canada → du", exp: "<span class='fr'>Il vient du Canada.</span>" },
      { t: "type", q: "Traduisez : <b>I am 13 years old.</b>", a: ["J'ai treize ans."], alt: ["J'ai 13 ans."], hint: "avoir + number + ans", exp: "<span class='fr'>J'ai treize ans.</span>" },
      { t: "type", q: "Traduisez : <b>She is not French.</b>", a: ["Elle n'est pas française."], hint: "elle n'… pas + feminine", exp: "<span class='fr'>Elle n'est pas française.</span>" },
      { t: "order", q: "Construisez : <b>Hello sir, I am Canadian and I am 20 years old.</b>", w: ["Bonjour", "monsieur,", "je", "suis", "canadien", "et", "j'ai", "vingt", "ans."], exp: "être for nationality, avoir for age." },
      { t: "order", q: "Construisez : <b>Are you French? No, I am Russian.</b>", w: ["Vous", "êtes", "français ?", "Non,", "je", "suis", "russe."], exp: "A question with rising intonation; <span class='fr'>russe</span> is the same for men and women." },
      { t: "order", q: "Construisez : <b>I am well, thank you, and you, madam?</b>", w: ["Je", "vais", "bien,", "merci,", "et", "vous,", "madame ?"], exp: "The perfect polite answer to <span class='fr'>Comment allez-vous ?</span>" },
      { t: "mc", q: "<span class='fr'>vingt ans</span> is pronounced…", o: ["/vɛ̃.ɑ̃/", "/vɛ̃.tɑ̃/", "/vɛ̃g.tɑ̃/"], a: 1, exp: "Liaison: the silent t wakes up before <span class='fr'>ans</span>." },
      { t: "gaps", q: "Complétez le dialogue d'examen :", text: "— Quel âge ___-vous ?\n— J'ai dix-huit ans.\n— Vous ___ d'où ?\n— Je viens ___ France.", a: [["avez"], ["venez"], ["de"]], hint: "avoir with vous / venir with vous / feminine country", exp: "<span class='fr'>avez-vous</span>, <span class='fr'>vous venez</span>, <span class='fr'>de France</span>." },
      { t: "type", q: "Traduisez : <b>We are tired.</b>", a: ["Nous sommes fatigués."], alt: ["Nous sommes fatiguées."], hint: "nous sommes + plural -s", tip: "With nous, add -s to the adjective: fatigués (you saw it in Sofia's text).", exp: "<span class='fr'>Nous sommes fatigués.</span>" },
      { t: "mc", q: "Find the mistake: <i>Je suis un ingénieur.</i>", o: ["Je suis ingénieur.", "J'ai un ingénieur.", "Je suis une ingénieur."], a: 0, exp: "No article with a job after être." }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 35, homework: true, title: "Travail supplémentaire",
    exam: { tcf: "Students who repeat their introduction out loud every day for a week arrive at the exam relaxed: Task 1 becomes automatic, and the examiner hears a confident speaker from the first second.",
      tef: "Students who repeat their introduction and their questions out loud every day for a week arrive at the exam relaxed, and the examiner hears a confident speaker from the first second." },
    blocks: [
      { t: "teach", html: `<p>Do your extra work today or tomorrow. It has three parts and takes about 35 minutes. Your progress is saved.</p><h4>Part 1: extra exercises</h4>` },
      { t: "mc", q: "\"They (men) are\" in French is…", o: ["ils sont", "ils ont", "ils est"], a: 0, exp: "<span class='fr'>ils sont</span> <span class='ipa'>/il sɔ̃/</span>." },
      { t: "mc", q: "Feminine of <span class='fr'>libanais</span>:", o: ["libanaisse", "libanaise", "libanaienne"], a: 1, exp: "Add e: <span class='fr'>libanaise</span>, and the s now sounds /z/." },
      { t: "mc", q: "<span class='fr'>la Russie</span> → I come from Russia:", o: ["Je viens du Russie.", "Je viens de Russie.", "Je viens d'Russie."], a: 1, exp: "Feminine country: <span class='fr'>de Russie</span>." },
      { t: "gaps", q: "Complétez avec être :", text: "Nous ___ étudiants et vous ___ professeur.", a: [["sommes"], ["êtes"]], hint: "nous … / vous …", exp: "<span class='fr'>Nous sommes étudiants et vous êtes professeur.</span>" },
      { t: "gaps", q: "Mettez à la forme négative :", text: "Il ___ pas content.", a: [["n'est"]], hint: "ne + est", exp: "<span class='fr'>Il n'est pas content.</span>" },
      { t: "type", q: "Traduisez : <b>I am not tired.</b>", a: ["Je ne suis pas fatigué."], alt: ["Je ne suis pas fatiguée."], hint: "je ne … pas", exp: "<span class='fr'>Je ne suis pas fatigué.</span>" },
      { t: "type", q: "Traduisez (question avec vous) : <b>Are you a nurse?</b> (to a woman)", a: ["Vous êtes infirmière ?"], hint: "vous êtes + feminine job + ?", exp: "<span class='fr'>Vous êtes infirmière ?</span>" },
      { t: "type", q: "Écrivez en lettres : <b>16</b>", a: ["seize"], hint: "it looks like an English number but it is not 6", exp: "<span class='fr'>seize</span>." },
      { t: "type", q: "Traduisez : <b>My wife is 17 years old.</b>", a: ["Ma femme a dix-sept ans."], alt: ["Ma femme a 17 ans."], hint: "ma femme a … ans", exp: "<span class='fr'>Ma femme a dix-sept ans.</span>" },
      { t: "order", q: "Construisez : <b>Good evening, my name is Ali, I come from Lebanon.</b>", w: ["Bonsoir,", "je", "m'appelle", "Ali,", "je", "viens", "du", "Liban."], exp: "<span class='fr'>du Liban</span>: le Liban is masculine." },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "write", id: "w1", title: "Écrivez votre présentation",
        prompt: "Write <b>30 to 50 words</b> in French to introduce yourself, using only today's French.",
        checklist: ["A greeting", "Your name with je m'appelle", "Your nationality and your country (du / de / d' / des)", "Your age with j'ai … ans", "Your job or studies", "One negative sentence with ne … pas"],
        min: 30, max: 50,
        model: "Bonjour ! Je m'appelle Grace. Je suis camerounaise, je viens du Cameroun. J'ai vingt ans. Je suis étudiante. Je ne suis pas mariée. Mon ami s'appelle Luis, il est colombien et il est ingénieur." },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" }
    ]
  }
  ],
  recorders: {
    main: { tcf: {
      title: "Simulation d'examen : répondez à 3 questions",
      seconds: 30,
      questions: [
        { q: "Bonjour ! Comment vous appelez-vous ?", en: "Hello! What's your name?", model: "Bonjour madame ! Je m'appelle Arjun. Je vais bien, merci." },
        { q: "Vous venez d'où ?", en: "Where do you come from?", model: "Je suis indien, je viens d'Inde." },
        { q: "Quel âge avez-vous ? Et qu'est-ce que vous faites dans la vie ?", en: "How old are you? And what do you do?", model: "J'ai vingt ans. Je suis étudiant." }
      ],
      check: "Did you use full sentences? Did you say <i>je suis</i> / <i>je viens</i> / <i>j'ai … ans</i> correctly? Did you return the question with <i>Et vous ?</i>"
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
const JOBS = [["cleaner", "agent d'entretien", "agente d'entretien"], ["farmer", "agriculteur", "agricultrice"], ["caregiver / care worker", "aide-soignant", "aide-soignante"], ["architect", "architecte", "architecte"], ["unemployed / looking for work", "au chômage", "au chômage"], ["lawyer", "avocat", "avocate"], ["baker", "boulanger", "boulangère"], ["cashier", "caissier", "caissière"], ["driver", "chauffeur", "chauffeuse"], ["researcher", "chercheur", "chercheuse"], ["hairdresser", "coiffeur", "coiffeuse"], ["accountant", "comptable", "comptable"], ["cook / chef", "cuisinier", "cuisinière"], ["dentist", "dentiste", "dentiste"], ["banker / bank employee", "employé de banque", "employée de banque"], ["civil servant", "fonctionnaire", "fonctionnaire"], ["manager", "gestionnaire", "gestionnaire"], ["businessman / businesswoman", "homme d'affaires", "femme d'affaires"], ["nurse", "infirmier", "infirmière"], ["IT specialist / developer", "informaticien", "informaticienne"], ["engineer", "ingénieur", "ingénieure"], ["journalist", "journaliste", "journaliste"], ["delivery driver", "livreur", "livreuse"], ["soldier", "militaire", "militaire"], ["mechanic", "mécanicien", "mécanicienne"], ["doctor", "médecin", "médecin"], ["factory worker", "ouvrier", "ouvrière"], ["builder / construction worker", "ouvrier du bâtiment", "ouvrière du bâtiment"], ["pharmacist", "pharmacien", "pharmacienne"], ["plumber", "plombier", "plombière"], ["police officer", "policier", "policière"], ["teacher", "professeur", "professeure"], ["stay-at-home parent", "père au foyer", "mère au foyer"], ["retired", "retraité", "retraitée"], ["secretary / assistant", "secrétaire", "secrétaire"], ["waiter / waitress", "serveur", "serveuse"], ["translator", "traducteur", "traductrice"], ["salesperson", "vendeur", "vendeuse"], ["childcare worker", "éducateur", "éducatrice"], ["electrician", "électricien", "électricienne"], ["student", "étudiant", "étudiante"]];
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

/* LinguaSolo – Lesson 2 content
   Markup helpers inside teach HTML: <span class="fr">…</span> = French with a sound icon (icon plays audio, word opens translation).
   <button class="play" data-say="…">…</button> = play a sentence without showing it (dictation, listening). */
const LESSON = {
  id: "tcf-s1-l02",
  course: "French & Exam TCF Canada / TEF Canada",
  number: 2,
  total: 100,
  title: "Parler de sa famille et de son lieu de vie",
  subtitle: "Regular -er verbs, the verb avoir, un / une / des, mon / ma / mes, saying no with ne… pas, cities, countries and languages",
  short: { s8d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Échauffement", s1: "Les sons", s2: "Verbes en -er", s3: "Avoir", s4: "La famille", s5: "Lieux et langues", s6: "Écoute", s7: "TCF tâche 1", s7e: "TEF préparation A", s8: "Lecture", s9: "Défi final", hw: "Travail supplémentaire" },
  canSay: [
    "Say where you live: <span class='fr'>J'habite à Montréal, au Canada.</span>",
    "Say which languages you speak: <span class='fr'>Je parle arabe, anglais et un peu français.</span>",
    "Say what you do every day: <span class='fr'>Je travaille dans un hôpital.</span> <span class='fr'>J'étudie le français.</span>",
    "Present your family: <span class='fr'>J'ai deux frères et une sœur.</span> <span class='fr'>Ma femme s'appelle Lina.</span>",
    "Say no correctly: <span class='fr'>Je n'ai pas d'enfants.</span> <span class='fr'>Je ne parle pas russe.</span>",
    "Say what you like: <span class='fr'>J'aime le sport et la musique.</span>"
  ],
  introHtml: { tcf: "<div class='info'>In Lesson 1 you learned to say who you are. Today you learn to talk about your <b>life</b>: where you live, which languages you speak, what you do and who is in your family. These are exactly the next questions the examiner asks in Task 1, right after your name and your country.<br><br>You also meet the two tools you will use in every French sentence from now on: <b>regular -er verbs</b> (about 9 out of 10 French verbs) and the verb <b>avoir</b>. And you train your ear with a longer <b>listening</b> dialogue, like in the TCF listening test. The lesson takes about <b>90 minutes</b>, in two halves with a short speaking break, followed by your <b>extra work</b>.</div>",
    tef: "<div class='info'>In Lesson 1 you learned to say who you are. Today you learn to talk about your <b>life</b>: where you live, which languages you speak, what you do and who is in your family. In TEF Speaking Section A you phone about an advertisement and ask questions, and these are among the first ones you need. You also answer them about yourself.<br><br>You also meet the two tools you will use in every French sentence from now on: <b>regular -er verbs</b> (about 9 out of 10 French verbs) and the verb <b>avoir</b>. And you train your ear with a longer <b>listening</b> dialogue, like in the TEF listening test. The lesson takes about <b>90 minutes</b>, in two halves with a short speaking break, followed by your <b>extra work</b>.</div>" },
  aboutHtml: { tcf: "<h3>Where this lesson fits in the TCF</h3><p>In <b>Speaking Task 1</b> (about 2 minutes, no preparation), the examiner asks about your life. After your name and origin, the next questions are very often: <span class='fr'>Vous habitez où ?</span> <span class='fr'>Vous parlez quelles langues ?</span> <span class='fr'>Vous êtes marié ?</span> <span class='fr'>Vous avez des enfants ?</span> After today you can answer all of them in full sentences.</p><p>In the <b>Listening test</b> (39 questions, 35 minutes), the first questions are short everyday dialogues. You hear them only once. Today's listening stage trains this from the start: listen first, answer, and only then read the transcript.</p>",
    tef: "<h3>Where this lesson fits in TEF Canada</h3><p>In <b>Speaking Section A</b> (5 minutes), you read a short advertisement and phone the person (played by the examiner) to obtain information. Today you learn questions for a family advert, such as a family looking for a babysitter: <span class='fr'>Vous habitez où ?</span> <span class='fr'>Vous avez des enfants ?</span> <span class='fr'>Ils ont quel âge ?</span> <span class='fr'>Ils parlent français ?</span> You also learn to answer them, which you need in Section B and in the writing test.</p><p>In the <b>Listening test</b> (40 questions, 40 minutes), the first documents are short everyday dialogues. Today's listening stage trains this from the start: listen first, answer, and only then read the transcript.</p>" },
  breakHtml: "<div class='info'>Half-time check. Everything from Part 1 (where you live, your languages, -er verbs and avoir) is what people ask you in the first minutes of any conversation in French, and in the exam. Answer 4 real questions about <b>you</b>: record, listen to yourself, compare with the model, then <b>record a second time</b>. The second try is where you improve.</div>",
  nextLesson: "Leçon 3 (décrire les gens et raconter sa journée)",
  videos: {
    pron: { label: "how -er verbs sound", list: [
      { id: "xEm7n4wxLg0", title: "French -er Verbs: Group 1 Present Tense Conjugation and Pronunciation", channel: "Bonjour Club", min: 6 }
    ]},
    er: { label: "regular -er verbs", list: [
      { id: "5WiTJJ4N2jQ", title: "How to conjugate regular -er verbs in the Present Tense", channel: "The perfect French with Dylane", min: 5 }
    ]},
    avoir: { label: "the verb avoir", list: [
      { id: "oLxEv4o31M4", title: "Learn French verb avoir (to have): present tense", channel: "Learn French With Frencheezi", min: 5 },
      { id: "eMYwOKrX6Gs", title: "French verb conjugation: avoir (to have), present tense + exercise", channel: "Learn French with escargot", min: 4 }
    ]},
    family: { label: "family words and mon / ma / mes", list: [
      { id: "Tt4Jmw26qKk", title: "La Famille! Learn French Family Vocabulary", channel: "Loveleen Kaur", min: 3 },
      { id: "mikQZVl13VY", title: "The French Possessive Adjectives: Mon, Ma, Mes", channel: "The perfect French with Dylane", min: 6 }
    ]},
    places: { label: "à, en, au, aux with cities and countries", list: [
      { id: "8tT7icXDQ0E", title: "En, Au, Aux or À for Countries and Cities?", channel: "French Learning Hub", min: 8 }
    ]}
  },
  stages: [
  /* ===================== STAGE 1: SOUNDS ===================== */
  /* ===================== WARM-UP: LESSON 1 ===================== */
  {
    id: "s0", part: 1, minutes: 8, title: "Échauffement : rappel de la leçon 1",
    exam: "Every lesson starts with a few minutes on the last one. Grammar you practise again a few days later is grammar you can use in the exam without thinking.",
    blocks: [
      { t: "teach", kid: "abc", html: `<h4>Révision : l'alphabet et les sons</h4><div class="info">A quick look back: press a letter to hear its name, and a word to hear the sound in a word. The symbols between slashes show the sound. You don't need to learn them: they are a help to read the sound.</div><div class="abcwrap"><table class="abc"><tr><th>Letter</th><th>Its name</th><th>Its sound in words</th><th>Example</th></tr><tr><td><button class="play abcl" type="button" data-say="A">Aa</button></td><td><span class="ipa">/a/</span></td><td><span class="ipa">/a/</span></td><td><span class="fr">ami</span></td></tr><tr><td><button class="play abcl" type="button" data-say="B">Bb</button></td><td><span class="ipa">/be/</span></td><td><span class="ipa">/b/</span></td><td><span class="fr">bonjour</span></td></tr><tr><td><button class="play abcl" type="button" data-say="C">Cc</button></td><td><span class="ipa">/se/</span></td><td><span class="ipa">/k/, /s/ *</span></td><td><span class="fr">café</span>, <span class="fr">merci</span></td></tr><tr><td><button class="play abcl" type="button" data-say="D">Dd</button></td><td><span class="ipa">/de/</span></td><td><span class="ipa">/d/</span></td><td><span class="fr">dix</span></td></tr><tr><td><button class="play abcl" type="button" data-say="E">Ee</button></td><td><span class="ipa">/ə/</span></td><td><span class="ipa">/ə/</span></td><td><span class="fr">le</span></td></tr><tr><td><button class="play abcl" type="button" data-say="F">Ff</button></td><td><span class="ipa">/ɛf/</span></td><td><span class="ipa">/f/</span></td><td><span class="fr">femme</span></td></tr><tr><td><button class="play abcl" type="button" data-say="G">Gg</button></td><td><span class="ipa">/ʒe/</span></td><td><span class="ipa">/ɡ/, /ʒ/ *</span></td><td><span class="fr">garçon</span>, <span class="fr">âge</span></td></tr><tr><td><button class="play abcl" type="button" data-say="H">Hh</button></td><td><span class="ipa">/aʃ/</span></td><td><span class="ipa">silent</span></td><td><span class="fr">hôtel</span></td></tr><tr><td><button class="play abcl" type="button" data-say="I">Ii</button></td><td><span class="ipa">/i/</span></td><td><span class="ipa">/i/</span></td><td><span class="fr">ici</span></td></tr><tr><td><button class="play abcl" type="button" data-say="J">Jj</button></td><td><span class="ipa">/ʒi/</span></td><td><span class="ipa">/ʒ/</span></td><td><span class="fr">je</span></td></tr><tr><td><button class="play abcl" type="button" data-say="K">Kk</button></td><td><span class="ipa">/ka/</span></td><td><span class="ipa">/k/</span></td><td><span class="fr">kilo</span></td></tr><tr><td><button class="play abcl" type="button" data-say="L">Ll</button></td><td><span class="ipa">/ɛl/</span></td><td><span class="ipa">/l/</span></td><td><span class="fr">livre</span></td></tr><tr><td><button class="play abcl" type="button" data-say="M">Mm</button></td><td><span class="ipa">/ɛm/</span></td><td><span class="ipa">/m/</span></td><td><span class="fr">mère</span></td></tr><tr><td><button class="play abcl" type="button" data-say="N">Nn</button></td><td><span class="ipa">/ɛn/</span></td><td><span class="ipa">/n/</span></td><td><span class="fr">non</span></td></tr><tr><td><button class="play abcl" type="button" data-say="O">Oo</button></td><td><span class="ipa">/o/</span></td><td><span class="ipa">/o/, /ɔ/</span></td><td><span class="fr">moto</span>, <span class="fr">porte</span></td></tr><tr><td><button class="play abcl" type="button" data-say="P">Pp</button></td><td><span class="ipa">/pe/</span></td><td><span class="ipa">/p/</span></td><td><span class="fr">père</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Q">Qq</button></td><td><span class="ipa">/ky/</span></td><td><span class="ipa">/k/</span></td><td><span class="fr">quatre</span></td></tr><tr><td><button class="play abcl" type="button" data-say="R">Rr</button></td><td><span class="ipa">/ɛʁ/</span></td><td><span class="ipa">/ʁ/</span></td><td><span class="fr">rue</span></td></tr><tr><td><button class="play abcl" type="button" data-say="S">Ss</button></td><td><span class="ipa">/ɛs/</span></td><td><span class="ipa">/s/, /z/ **</span></td><td><span class="fr">sac</span>, <span class="fr">rose</span></td></tr><tr><td><button class="play abcl" type="button" data-say="T">Tt</button></td><td><span class="ipa">/te/</span></td><td><span class="ipa">/t/</span></td><td><span class="fr">table</span></td></tr><tr><td><button class="play abcl" type="button" data-say="U">Uu</button></td><td><span class="ipa">/y/</span></td><td><span class="ipa">/y/</span></td><td><span class="fr">tu</span></td></tr><tr><td><button class="play abcl" type="button" data-say="V">Vv</button></td><td><span class="ipa">/ve/</span></td><td><span class="ipa">/v/</span></td><td><span class="fr">vous</span></td></tr><tr><td><button class="play abcl" type="button" data-say="W">Ww</button></td><td><span class="ipa">/du.blə.ve/</span></td><td><span class="ipa">/w/</span></td><td><span class="fr">week-end</span></td></tr><tr><td><button class="play abcl" type="button" data-say="X">Xx</button></td><td><span class="ipa">/iks/</span></td><td><span class="ipa">/ks/</span></td><td><span class="fr">taxi</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Y">Yy</button></td><td><span class="ipa">/i.ɡʁɛk/</span></td><td><span class="ipa">/i/</span></td><td><span class="fr">stylo</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Z">Zz</button></td><td><span class="ipa">/zɛd/</span></td><td><span class="ipa">/z/</span></td><td><span class="fr">zéro</span></td></tr><tr><td colspan="4" class="small">* before e or i: <span class="fr">merci</span>, <span class="fr">âge</span>. ** between two vowels: <span class="fr">rose</span>.</td></tr><tr><td><b>é</b></td><td></td><td><span class="ipa">/e/</span></td><td><span class="fr">été</span></td></tr><tr><td><b>è, ê</b></td><td></td><td><span class="ipa">/ɛ/</span></td><td><span class="fr">mère</span>, <span class="fr">fête</span></td></tr><tr><td><b>ç</b></td><td></td><td><span class="ipa">/s/</span></td><td><span class="fr">français</span></td></tr><tr><td><b>à, â, ô, û, î</b></td><td></td><td><span class="ipa">same sound</span></td><td><span class="fr">à</span>, <span class="fr">âge</span>, <span class="fr">hôtel</span></td></tr></table></div><h4>Révision : les lettres ensemble</h4><p class="small">Some letters together make one sound. Press a word to hear it.</p><div class="abcwrap"><table class="abc"><tr><th>Letters</th><th>Sound</th><th>Examples</th></tr><tr><td><b>ou</b></td><td><span class="ipa">/u/</span></td><td><span class="fr">vous</span></td></tr><tr><td><b>oi</b></td><td><span class="ipa">/wa/</span></td><td><span class="fr">moi</span></td></tr><tr><td><b>au, eau</b></td><td><span class="ipa">/o/</span></td><td><span class="fr">au revoir</span>, <span class="fr">beau</span></td></tr><tr><td><b>ai, ei</b></td><td><span class="ipa">/ɛ/</span></td><td><span class="fr">mais</span>, <span class="fr">seize</span></td></tr><tr><td><b>eu</b></td><td><span class="ipa">/ø/</span></td><td><span class="fr">deux</span></td></tr><tr><td><b>eu, œu</b></td><td><span class="ipa">/œ/</span></td><td><span class="fr">sœur</span>, <span class="fr">heure</span></td></tr><tr><td><b>é, er, ez, et (at the end)</b></td><td><span class="ipa">/e/</span></td><td><span class="fr">été</span>, <span class="fr">parler</span>, <span class="fr">nez</span>, <span class="fr">et</span></td></tr><tr><td><b>an, en, am, em</b></td><td><span class="ipa">/ɑ̃/</span></td><td><span class="fr">enfant</span>, <span class="fr">chambre</span></td></tr><tr><td><b>in, ain, ein, im</b></td><td><span class="ipa">/ɛ̃/</span></td><td><span class="fr">vin</span>, <span class="fr">pain</span>, <span class="fr">plein</span></td></tr><tr><td><b>un</b></td><td><span class="ipa">/ɛ̃/</span></td><td><span class="fr">un</span>, <span class="fr">lundi</span></td></tr><tr><td><b>on, om</b></td><td><span class="ipa">/ɔ̃/</span></td><td><span class="fr">bon</span>, <span class="fr">nom</span></td></tr><tr><td><b>ien</b></td><td><span class="ipa">/jɛ̃/</span></td><td><span class="fr">bien</span>, <span class="fr">indien</span></td></tr><tr><td><b>ch</b></td><td><span class="ipa">/ʃ/</span></td><td><span class="fr">chat</span></td></tr><tr><td><b>gn</b></td><td><span class="ipa">/ɲ/</span></td><td><span class="fr">Espagne</span></td></tr><tr><td><b>ph</b></td><td><span class="ipa">/f/</span></td><td><span class="fr">pharmacie</span></td></tr><tr><td><b>qu</b></td><td><span class="ipa">/k/</span></td><td><span class="fr">qui</span></td></tr><tr><td><b>th</b></td><td><span class="ipa">/t/</span></td><td><span class="fr">thé</span></td></tr><tr><td><b>ill</b></td><td><span class="ipa">/j/</span></td><td><span class="fr">fille</span></td></tr><tr><td><b>gu</b></td><td><span class="ipa">/ɡ/</span></td><td><span class="fr">guitare</span></td></tr><tr><td><b>tion</b></td><td><span class="ipa">/sjɔ̃/</span></td><td><span class="fr">nation</span></td></tr></table></div>`},
      { t: "teach", html: `<div class="info">Before the new lesson, a quick warm-up on Lesson 1. Answer fast, and say every answer out loud.</div>
<div class="rule"><b>être:</b> <span class="fr">je suis</span>, <span class="fr">tu es</span>, <span class="fr">il / elle est</span>, <span class="fr">nous sommes</span>, <span class="fr">vous êtes</span>, <span class="fr">ils / elles sont</span>.<br>
<b>Saying no:</b> <span class="fr">Je ne suis pas marié.</span> (n' before a vowel: <span class="fr">Elle n'est pas médecin.</span>)<br>
<b>Origin:</b> <span class="fr">Je viens du Brésil.</span> <span class="fr">Je viens de Colombie.</span> <span class="fr">Je viens d'Inde.</span> <span class="fr">Je viens des Philippines.</span><br>
<b>Age uses avoir:</b> <span class="fr">J'ai vingt ans.</span> <span class="fr">Quel âge avez-vous ?</span></div>`},
      { t: "mc", q: "<span class='fr'>Vous ___ étudiant ?</span>", o: ["êtes", "es", "est"], a: 0, exp: "être with vous: <span class='fr'>vous êtes</span>." },
      { t: "mc", q: "A woman from Iran says:", o: ["Je suis iranien.", "Je suis iranienne."], a: 1, exp: "Feminine: <span class='fr'>iranienne</span>, and you hear the n." },
      { t: "gaps", q: "Complétez :", text: "Je ___ ingénieur et j'___ trente ans.", a: [["suis"], ["ai"]], hint: "job → être / age → avoir", exp: "Gap 1: a job uses être: <span class='fr'>je suis</span>. Gap 2: age uses avoir: <span class='fr'>j'ai</span> trente ans." },
      { t: "type", q: "Traduisez : <b>I come from Lebanon.</b>", a: ["Je viens du Liban."], hint: "le Liban → du", exp: "le Liban is masculine: <span class='fr'>Je viens du Liban.</span>" },
      { t: "type", q: "Mettez à la forme négative : <span class='fr'>Je suis marié.</span>", a: ["Je ne suis pas marié."], hint: "ne … pas around the verb", exp: "<span class='fr'>Je ne suis pas marié.</span>" },
      { t: "mc", q: "How do you ask a stranger's age?", o: ["Quel âge avez-vous ?", "Quel âge êtes-vous ?", "Vous êtes quel âge ?"], a: 0, exp: "Age uses avoir: <span class='fr'>Quel âge avez-vous ?</span>" },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [{cue:"Hello, sir. My name is Omar.", fr:"Bonjour monsieur. Je m'appelle Omar."},{cue:"I'm not a student, I'm an engineer.", fr:"Non, je ne suis pas étudiant, je suis ingénieur."},{cue:"I come from Cameroon.", fr:"Je viens du Cameroun."},{cue:"I'm 20 years old.", fr:"J'ai vingt ans."},{cue:"Where do you come from? (vous)", fr:"Vous venez d'où ?"},{cue:"Can you repeat, please?", fr:"Vous pouvez répéter, s'il vous plaît ?"}] }
    ]
  },
  {
    id: "s1", part: 1, minutes: 12, title: "Les sons : les finales muettes, é et è, le z de ils ont",
    exam: { tcf: "In the speaking test, many students pronounce the <b>-ent</b> of <span class='fr'>ils parlent</span>, saying <span class='ipa'>/il paʁ.lɑ̃t/</span> instead of <span class='ipa'>/il paʁl/</span>. The examiner hears it every time you talk about your parents, your children or your friends. Another very common slip is mixing <span class='fr'>ils sont</span> (they are) and <span class='fr'>ils ont</span> (they have). One sound makes the difference, and it changes the meaning of your sentence.",
      tef: "In the speaking test, many students pronounce the <b>-ent</b> of <span class='fr'>ils parlent</span>, saying <span class='ipa'>/il paʁ.lɑ̃t/</span> instead of <span class='ipa'>/il paʁl/</span>. In the listening test, the difference between <span class='fr'>ils sont</span> (they are) and <span class='fr'>ils ont</span> (they have) is often the key to the right answer. One sound changes the meaning of the sentence." },
    blocks: [
      { t: "teach", topic: "sounds", html: `
<div class="info">In Lesson 1 you learned the five secrets of French pronunciation. Today we add the three sounds you need for verbs and for talking about your family. The transcription between slashes is only there to help you: tap the sound icon next to a French word to hear it.</div>
<h4>Secret 6 : les finales -e, -es, -ent des verbes sont muettes</h4>
<div class="rule">Look at the verb <b>parler</b> (to speak). Four forms are written differently, but they sound <b>exactly the same</b>:
<table><tr><th>Mot</th><th>Transcription</th></tr>
<tr><td><span class="fr">je parle</span></td><td><span class="ipa">/ʒə paʁl/</span></td></tr>
<tr><td><span class="fr">tu parles</span></td><td><span class="ipa">/ty paʁl/</span></td></tr>
<tr><td><span class="fr">il parle</span></td><td><span class="ipa">/il paʁl/</span></td></tr>
<tr><td><span class="fr">ils parlent</span></td><td><span class="ipa">/il paʁl/</span> (the <b>-ent</b> is silent)</td></tr></table>
Only two forms sound different: <span class="fr">nous parlons</span> <span class="ipa">/nu paʁ.lɔ̃/</span>, with the nasal sound from Lesson 1, and <span class="fr">vous parlez</span> <span class="ipa">/vu paʁ.le/</span>, which ends like é. The infinitive <span class="fr">parler</span> <span class="ipa">/paʁ.le/</span> also ends like é.</div>
<div class="mistake">Never pronounce the <b>-ent</b> of a verb: <span class="fr">ils parlent</span> sounds exactly like <span class="fr">il parle</span>. (In some other words, like <span class="fr">souvent</span> <span class="ipa">/su.vɑ̃/</span>, -ent is a nasal sound. That comes later.)</div>
`},
      { t: "video", key: "pron" },
      { t: "mc", q: "Which three forms sound <b>exactly the same</b>?", o: ["je parle, tu parles, ils parlent", "nous parlons, vous parlez, parler", "tu parles, vous parlez, nous parlons"], a: 0, exp: "The endings -e, -es and -ent are silent: <span class='fr'>je parle</span>, <span class='fr'>tu parles</span> and <span class='fr'>ils parlent</span> all end in <span class='ipa'>/paʁl/</span>." },
      { t: "mc", q: "Which transcription is <span class='fr'>ils parlent</span>?", o: ["/il paʁl/", "/il paʁ.lɑ̃t/", "/il paʁ.lɑ̃/"], a: 0, exp: "The verb ending <b>-ent</b> is always silent: <span class='ipa'>/il paʁl/</span>." },
      { t: "mc", q: "Which form ends with a sound that is <b>different</b> from the others?", o: ["je travaille", "tu travailles", "nous travaillons", "elles travaillent"], a: 2, exp: "<span class='fr'>nous travaillons</span> <span class='ipa'>/nu tʁa.va.jɔ̃/</span> ends with a nasal sound. The three others sound the same: <span class='ipa'>/tʁa.vaj/</span>." },
      { t: "teach", topic: "sounds", html: `
<h4>Secret 7 : é et è sont deux sons différents</h4>
<div class="rule"><table><tr><th>Letter</th><th>Sound</th><th>Examples</th></tr>
<tr><td>é (and -er, -ez at the end)</td><td><span class="ipa">/e/</span>: short and closed, smile a little</td><td><span class="fr">étudiant</span>, <span class="fr">marié</span>, <span class="fr">parler</span>, <span class="fr">vous parlez</span></td></tr>
<tr><td>è, ê</td><td><span class="ipa">/ɛ/</span>: open, the mouth opens more</td><td><span class="fr">frère</span>, <span class="fr">mère</span>, <span class="fr">père</span>, <span class="fr">être</span></td></tr>
<tr><td>e (no accent, short word)</td><td><span class="ipa">/ə/</span>: soft and short</td><td><span class="fr">je</span>, <span class="fr">le</span>, <span class="fr">de</span></td></tr></table>
So <span class="fr">le</span> <span class="ipa">/lə/</span> and <span class="fr">les</span> <span class="ipa">/le/</span> sound different. This is how French people hear singular and plural: <span class="fr">le frère</span>, <span class="fr">les frères</span>.</div>
`},
      { t: "mc", q: "<span class='fr'>vous parlez</span> ends with the sound…", o: ["/e/, like é", "/ez/, with a z", "nothing, the ending is silent"], a: 0, exp: "-ez at the end of a verb sounds like é: <span class='fr'>vous parlez</span> <span class='ipa'>/vu paʁ.le/</span>." },
      { t: "mc", q: "In <span class='fr'>frère</span>, the è is…", o: ["/ɛ/, open", "/e/, like é", "silent"], a: 0, exp: "è and ê are the open sound <span class='ipa'>/ɛ/</span>: <span class='fr'>frère</span> <span class='ipa'>/fʁɛʁ/</span>, <span class='fr'>mère</span> <span class='ipa'>/mɛʁ/</span>, <span class='fr'>père</span> <span class='ipa'>/pɛʁ/</span>." },
      { t: "mc", q: "Which word is pronounced <span class='ipa'>/le/</span>?", o: ["le", "les", "la"], a: 1, exp: "<span class='fr'>les</span> (plural) = <span class='ipa'>/le/</span>. <span class='fr'>le</span> = <span class='ipa'>/lə/</span>. This difference tells the listener if you mean one or more." },
      { t: "mc", q: "Tap the sound icon of <span class='fr'>étudier</span> and listen. How many <span class='ipa'>/e/</span> sounds do you hear?", o: ["one", "two", "three"], a: 1, exp: "<span class='ipa'>/e.ty.dje/</span>: the é at the start and the -er at the end both sound like é." },
      { t: "teach", topic: "sounds", html: `
<h4>Secret 8 : le son z après nous, vous, ils, elles</h4>
<div class="rule">Before a vowel or a silent h, the s of <b>nous, vous, ils, elles</b> is pronounced <span class="ipa">/z/</span>. This is a liaison (Secret 4).
<table><tr><th>Mot</th><th>Transcription</th></tr>
<tr><td><span class="fr">nous habitons</span></td><td><span class="ipa">/nu.<b class="hl">z</b>a.bi.tɔ̃/</span></td></tr>
<tr><td><span class="fr">vous avez</span></td><td><span class="ipa">/vu.<b class="hl">z</b>a.ve/</span></td></tr>
<tr><td><span class="fr">elles aiment</span></td><td><span class="ipa">/ɛl.<b class="hl">z</b>ɛm/</span></td></tr>
<tr><td><span class="fr">ils ont</span> (they have)</td><td><span class="ipa">/il.<b class="hl">z</b>ɔ̃/</span></td></tr>
<tr><td><span class="fr">ils sont</span> (they are)</td><td><span class="ipa">/il <b class="hl">s</b>ɔ̃/</span></td></tr></table></div>
<div class="tip">The pair to master today: <span class="fr">ils ont</span> with a <b>z</b> = they <b>have</b>. <span class="fr">ils sont</span> with an <b>s</b> = they <b>are</b>. Tap their sound icons several times and repeat them out loud.</div>
`},
      { t: "mc", q: "Which transcription is <span class='fr'>nous habitons</span>?", o: ["/nu a.bi.tɔ̃/", "/nu.za.bi.tɔ̃/", "/nus a.bi.tɔ̃s/"], a: 1, exp: "Liaison: the s of nous is pronounced <span class='ipa'>/z/</span> before a vowel or silent h. The h of habiter is silent, and -ons is nasal." },
      { t: "mc", q: "Which one means <b>they have</b>?", o: ["ils sont /il sɔ̃/", "ils ont /il.zɔ̃/"], a: 1, exp: "<span class='fr'>ils ont</span> = they have, with a z sound. <span class='fr'>ils sont</span> = they are, with an s sound." },
      { t: "mc", q: "Vous entendez : <button class='play' data-say='Ils ont deux enfants.'>Écouter</button> Which sentence is it?", o: ["Ils sont deux enfants.", "Ils ont deux enfants."], a: 1, exp: "You hear a <b>z</b>: <span class='fr'>Ils ont deux enfants.</span> = They have two children." },
      { t: "mc", q: "Vous entendez : <button class='play' data-say='Ils sont mariés.'>Écouter</button> Which sentence is it?", o: ["Ils sont mariés.", "Ils ont mariés."], a: 0, exp: "You hear an <b>s</b>: <span class='fr'>Ils sont mariés.</span> = They are married. (\"Ils ont mariés\" is not a correct sentence.)" },
      { t: "mc", q: "Which transcription is <span class='fr'>elles aiment</span>?", o: ["/ɛl.zɛm/", "/ɛl ɛm/", "/ɛl.zɛ.mɑ̃t/"], a: 0, exp: "Liaison z (elles + vowel), and the -ent of aiment is silent: <span class='ipa'>/ɛl.zɛm/</span>." },
      { t: "mc", q: "In <span class='fr'>j'habite</span>, is the h pronounced?", o: ["Yes, like English h", "No, it is silent"], a: 1, exp: "The French h is silent (Lesson 1). That is also why je becomes j' before habite: <span class='fr'>j'habite</span> <span class='ipa'>/ʒa.bit/</span>." },
      { t: "oral", kid: "o1", mode: "repeat", title: "Répétez les sons du jour", items: [{"fr": "je parle", "en": "I speak"}, {"fr": "ils parlent", "en": "they speak"}, {"fr": "nous habitons", "en": "we live"}, {"fr": "vous avez", "en": "you have"}, {"fr": "ils ont", "en": "they have"}, {"fr": "ils sont", "en": "they are"}] }
    ]
  },
  /* ===================== STAGE 2: -ER VERBS ===================== */
  {
    id: "s2", part: 1, minutes: 15, title: "Les verbes en -er : j'habite, je parle, je travaille",
    exam: { tcf: "To talk about your life in Task 1, you need verbs: where you live, what you speak, where you work. If you think in English, you may translate \"I am working\" word for word and say <i>je suis travaille</i>. In French there is only one present tense: <span class='fr'>je travaille</span> = I work AND I am working. Never put <span class='fr'>je suis</span> in front of another verb.",
      tef: "To talk about your life in the speaking test, and to ask about other people in Section A, you need verbs: where you live, what you speak, where you work. If you think in English, you may translate \"I am working\" word for word and say <i>je suis travaille</i>. In French there is only one present tense: <span class='fr'>je travaille</span> = I work AND I am working. Never put <span class='fr'>je suis</span> in front of another verb." },
    blocks: [
      { t: "teach", topic: "erverbs", html: `
<div class="info">About 9 out of 10 French verbs end in <b>-er</b>, and they all follow the same pattern. Learn one, and you know thousands.</div>
<h4>Les verbes en -er au présent</h4>
<div class="rule">Take the verb, remove <b>-er</b>, and add the ending for each person: <b>parler</b> → <b>parl</b> + ending.
<table><tr><th>Person</th><th>Ending</th><th>parler (to speak)</th><th>habiter (to live)</th></tr>
<tr><td>je / j'</td><td>-e</td><td><span class="fr">je parle</span></td><td><span class="fr">j'habite</span></td></tr>
<tr><td>tu</td><td>-es</td><td><span class="fr">tu parles</span></td><td><span class="fr">tu habites</span></td></tr>
<tr><td>il / elle / on</td><td>-e</td><td><span class="fr">elle parle</span></td><td><span class="fr">il habite</span></td></tr>
<tr><td>nous</td><td>-ons</td><td><span class="fr">nous parlons</span></td><td><span class="fr">nous habitons</span></td></tr>
<tr><td>vous</td><td>-ez</td><td><span class="fr">vous parlez</span></td><td><span class="fr">vous habitez</span></td></tr>
<tr><td>ils / elles</td><td>-ent</td><td><span class="fr">ils parlent</span></td><td><span class="fr">elles habitent</span></td></tr></table></div>
<h4>Vos verbes du jour</h4>
<div class="rule"><span class="fr">parler</span> (to speak), <span class="fr">habiter</span> (to live), <span class="fr">travailler</span> (to work), <span class="fr">étudier</span> (to study), <span class="fr">aimer</span> (to like, to love), <span class="fr">adorer</span> (to love, to adore), <span class="fr">détester</span> (to hate).</div>
<h4>je devient j'</h4>
<div class="rule">Before a vowel or a silent h, <b>je</b> becomes <b>j'</b> (elision, Lesson 1): <span class="fr">j'habite</span>, <span class="fr">j'aime</span>, <span class="fr">j'étudie</span>, <span class="fr">j'écoute</span>, <span class="fr">j'adore</span>.</div>
<h4>à + une ville</h4>
<div class="rule">To say <b>in</b> or <b>at</b> a city, French uses <b>à</b>. You will need it in the exercises below. (Countries come in Part 5.)
<table class="tbl"><tr><th>Français</th><th>English</th></tr>
<tr><td><span class="fr">à Paris</span></td><td>in Paris</td></tr>
<tr><td><span class="fr">à Montréal</span></td><td>in Montreal</td></tr>
<tr><td><span class="fr">à Lagos</span></td><td>in Lagos</td></tr>
<tr><td><span class="fr">J'habite à Manille.</span></td><td>I live in Manila.</td></tr>
<tr><td><span class="fr">Il travaille à Ottawa.</span></td><td>He works in Ottawa.</td></tr></table>
Never <i>dans Paris</i> or <i>en Paris</i> for "in Paris".<br><br>For a <b>building or a company</b>, use <b>dans</b> + un / une: <span class="fr">Je travaille dans une banque.</span> (I work in a bank.) <span class="fr">Elle travaille dans un hôpital.</span> (She works in a hospital.)</div>
<h4>on = nous (en français courant)</h4>
<div class="rule">French people often say <b>on</b> instead of nous. It uses the same form as il: <span class="fr">on habite à Montréal</span> = <span class="fr">nous habitons à Montréal</span>. Both are correct in the exam.</div>
<h4>Un seul présent</h4>
<div class="rule">French has only one present tense: <span class="fr">je travaille</span> = I work AND I am working. In the present tense, don't put <span class="fr">je suis</span> in front of a verb like <span class="fr">travaille</span>: <i>je suis travaille</i> is wrong.</div>
`},
      { t: "video", key: "er" },
      { t: "mc", q: "je ___ (parler)", o: ["parle", "parles", "parlez"], a: 0, exp: "With je, an -er verb ends in -e: parl + e = <span class='fr'>je parle</span>." },
      { t: "mc", q: "nous ___ (habiter) à Ottawa.", o: ["habitez", "habitons", "habitent"], a: 1, exp: "nous → -ons: <span class='fr'>nous habitons</span> (with the liaison z)." },
      { t: "mc", q: "Vous ___ français ?", o: ["parles", "parlent", "parlez"], a: 2, exp: "With vous, an -er verb ends in -ez: parl + ez = <span class='fr'>vous parlez</span>." },
      { t: "mc", q: "Ils ___ (aimer) le café.", o: ["aime", "aiment", "aimons"], a: 1, exp: "ils → -ent (silent): <span class='fr'>Ils aiment le café.</span>" },
      { t: "mc", q: "How do you say <b>I am working in Toronto</b>?", o: ["Je suis travaille à Toronto.", "Je travaille à Toronto.", "Je travailler à Toronto."], a: 1, exp: "French has one present tense: <span class='fr'>je travaille</span> = I work / I am working. In the present tense, no <i>suis</i> in front of the verb." },
      { t: "mc", q: "<span class='fr'>On parle français.</span> means…", o: ["We speak French. (everyday French)", "They speak French.", "One speaks French. (only in books)"], a: 0, exp: "In everyday French, <b>on</b> = we. Same verb form as il/elle." },
      { t: "gaps", q: "Complétez avec habiter et travailler :", text: "J'___ à Lyon et je ___ dans une banque.", a: [["habite"], ["travaille"]], hint: "je → -e", exp: "Gap 1: je becomes j' before the silent h, and je → -e: <span class='fr'>j'habite</span>. Gap 2: je → -e: <span class='fr'>je travaille</span>." },
      { t: "gaps", q: "Complétez avec parler et étudier :", text: "— Tu ___ anglais ?\n— Oui, et j'___ le français.", a: [["parles"], ["étudie"]], hint: "tu → -es / j' → -e", exp: "Gap 1: with tu, -er verbs end in -es: <span class='fr'>tu parles</span>. Gap 2: j' before the vowel, and je → -e: <span class='fr'>j'étudie</span>." },
      { t: "gaps", q: "Complétez avec habiter :", text: "Nous ___ à Ottawa et vous ___ à Québec.", a: [["habitons"], ["habitez"]], hint: "nous → -ons / vous → -ez", exp: "Gap 1: nous → -ons: <span class='fr'>nous habitons</span>. Gap 2: vous → -ez: <span class='fr'>vous habitez</span>." },
      { t: "gaps", q: "Complétez avec étudier et adorer :", text: "Elle ___ le français et elle ___ la musique.", a: [["étudie"], ["adore"]], hint: "elle → -e", exp: "Both verbs follow elle, and elle → -e: <span class='fr'>elle étudie</span>, <span class='fr'>elle adore</span>." },
      { t: "type", q: "Traduisez : <b>I live in Montréal.</b>", a: ["J'habite à Montréal."], alt: ["Moi, j'habite à Montréal."], hint: "j'… à …", exp: "<span class='fr'>J'habite à Montréal.</span> Remember: j' before the silent h, and <b>à</b> before a city." },
      { t: "type", q: "Traduisez : <b>We speak French.</b>", a: ["Nous parlons français."], alt: ["On parle français."], hint: "nous … -ons", exp: "<span class='fr'>Nous parlons français.</span> or, in everyday French, <span class='fr'>On parle français.</span>" },
      { t: "type", q: "Traduisez : <b>They (men) work in Paris.</b>", a: ["Ils travaillent à Paris."], hint: "ils … -ent", exp: "<span class='fr'>Ils travaillent à Paris.</span> The -ent is written but not pronounced." },
      { t: "order", q: "Construisez : <b>We live in Québec and we speak French.</b>", w: ["Nous", "habitons", "à", "Québec", "et", "nous", "parlons", "français."], exp: "<span class='fr'>Nous habitons à Québec et nous parlons français.</span> Here Québec is the city, so <b>à</b>." },
      { t: "order", q: "Construisez (à un ami) : <b>Do you work in a hospital?</b>", w: ["Tu", "travailles", "dans", "un", "hôpital ?"], exp: "<span class='fr'>Tu travailles dans un hôpital ?</span> <span class='fr'>dans</span> = in (inside a place)." },
      { t: "teach", topic: "aimer", html: `
<h4>aimer + le, la, l', les</h4>
<div class="rule">After <b>aimer, adorer, détester</b>, French always puts <b>le</b> (masculine), <b>la</b> (feminine), <b>l'</b> (before a vowel) or <b>les</b> (plural) in front of the thing: <span class="fr">J'aime le sport.</span> <span class="fr">J'adore la musique.</span> <span class="fr">Je déteste l'hiver.</span> In English you say "I like sport" without "the", but French needs it.</div>
<h4>Les questions simples</h4>
<div class="rule">As in Lesson 1, say the sentence with your voice going up: <span class="fr">Vous habitez à Montréal ?</span> <span class="fr">Tu parles anglais ?</span></div>
<div class="mistake">✗ <i>Je habite</i> → ✓ <span class="fr">J'habite</span> (elision before h)<br>✗ <i>Je suis travaille</i> (I am working) → ✓ <span class="fr">Je travaille.</span><br>✗ <i>J'aime sport</i> → ✓ <span class="fr">J'aime le sport.</span><br>✗ <i>ils travaillent</i> <span class="ipa">/il tʁa.va.jɑ̃t/</span> → ✓ <span class="ipa">/il tʁa.vaj/</span> (-ent silent)</div>
`},
      { t: "mc", q: "Which sentence is correct?", o: ["Je aime le sport.", "J'aime sport.", "J'aime le sport."], a: 2, exp: "Elision (<b>j'</b>aime) and the article after aimer (<b>le</b> sport)." },
      { t: "type", q: "Traduisez (question avec vous) : <b>Do you speak English?</b>", a: ["Vous parlez anglais ?"], alt: ["Parlez-vous anglais ?", "Est-ce que vous parlez anglais ?"], hint: "Vous … ? with your voice going up", exp: "<span class='fr'>Vous parlez anglais ?</span> Languages have no capital letter in French." },
      { t: "order", q: "Construisez : <b>I study French and I love music.</b>", w: ["J'étudie", "le", "français", "et", "j'adore", "la", "musique."], exp: "<span class='fr'>J'étudie le français et j'adore la musique.</span> After adorer: la musique." },
      { t: "oral", kid: "o2", mode: "cue", title: "Transformez la phrase à voix haute", items: [{"cue": "<span class='fr'>Je parle arabe.</span> → nous", "fr": "Nous parlons arabe."}, {"cue": "<span class='fr'>J'habite à Laval.</span> → elles", "fr": "Elles habitent à Laval."}, {"cue": "<span class='fr'>Tu travailles ?</span> → vous", "fr": "Vous travaillez ?"}, {"cue": "I study French.", "fr": "J'étudie le français."}, {"cue": "I like sport.", "fr": "J'aime le sport."}, {"cue": "They (men) work in Montréal.", "fr": "Ils travaillent à Montréal."}] }
    ]
  },
  /* ===================== STAGE 3: AVOIR + UN / UNE / DES ===================== */
  {
    id: "s3", part: 1, minutes: 15, title: "Le verbe avoir et un, une, des",
    exam: "When someone asks <span class='fr'>Vous avez des enfants ?</span>, a frequent answer is <i>Oui, ils sont deux enfants</i>, which mixes être and avoir. The correct answer is <span class='fr'>Oui, j'ai deux enfants.</span> Also, French never leaves a noun alone: <i>J'ai frère</i> is wrong, you need <span class='fr'>J'ai un frère.</span> Small words like un, une, des are exactly what examiners check for accuracy.",
    blocks: [
      { t: "teach", topic: "avoir", html: `
<h4>Le verbe avoir</h4>
<div class="rule"><b>avoir</b> = to have. With être, it is the most important verb in French. You already know <span class="fr">j'ai vingt ans</span> from Lesson 1.
<table><tr><th>Français</th><th>Transcription</th><th>English</th></tr>
<tr><td><span class="fr">j'ai</span></td><td><span class="ipa">/ʒe/</span></td><td>I have</td></tr>
<tr><td><span class="fr">tu as</span></td><td><span class="ipa">/ty a/</span></td><td>you have (friend)</td></tr>
<tr><td><span class="fr">il a / elle a / on a</span></td><td><span class="ipa">/i.la/ /ɛ.la/ /ɔ̃.na/</span></td><td>he / she has, we have</td></tr>
<tr><td><span class="fr">nous avons</span></td><td><span class="ipa">/nu.za.vɔ̃/</span></td><td>we have</td></tr>
<tr><td><span class="fr">vous avez</span></td><td><span class="ipa">/vu.za.ve/</span></td><td>you have (polite / plural)</td></tr>
<tr><td><span class="fr">ils ont / elles ont</span></td><td><span class="ipa">/il.zɔ̃/ /ɛl.zɔ̃/</span></td><td>they have</td></tr></table>
Compare with être: <span class="fr">ils sont</span> <span class="ipa">/il sɔ̃/</span> (they are) and <span class="fr">ils ont</span> <span class="ipa">/il.zɔ̃/</span> (they have).</div>
`},
      { t: "video", key: "avoir" },
      { t: "mc", q: "nous ___ une maison.", o: ["avez", "avons", "ont"], a: 1, exp: "avoir with nous is <span class='fr'>nous avons</span> <span class='ipa'>/nu.za.vɔ̃/</span>. avez is for vous, ont for ils." },
      { t: "mc", q: "Tu ___ une voiture ?", o: ["as", "a", "es"], a: 0, exp: "avoir with tu is <span class='fr'>tu as</span>. Careful: <span class='fr'>tu es</span> is être (you are)." },
      { t: "mc", q: "<b>They have two children.</b>", o: ["Ils sont deux enfants.", "Ils ont deux enfants.", "Ils a deux enfants."], a: 1, exp: "have = avoir, and avoir with ils is <span class='fr'>ils ont</span> <span class='ipa'>/il.zɔ̃/</span>. <span class='fr'>Ils sont</span> means they are." },
      { t: "gaps", q: "Complétez avec avoir :", text: "J'___ un frère et il ___ deux enfants.", a: [["ai"], ["a"]], hint: "j'… / il …", exp: "Gap 1: avoir with je is <span class='fr'>j'ai</span>. Gap 2: avoir with il is <span class='fr'>il a</span>." },
      { t: "gaps", q: "Complétez avec avoir :", text: "— Vous ___ des enfants ?\n— Oui, nous ___ une fille.", a: [["avez"], ["avons"]], hint: "vous … / nous …", exp: "Gap 1: avoir with vous: <span class='fr'>vous avez</span>. Gap 2: the answer is about us, so avoir with nous: <span class='fr'>nous avons</span>." },
      { t: "gaps", q: "Complétez avec être ou avoir :", text: "Ils ___ mariés et ils ___ une maison à Laval.", a: [["sont"], ["ont"]], hint: "they are … / they have …", exp: "Gap 1: married is a situation, so être: <span class='fr'>ils sont</span> (s sound). Gap 2: a house is something they have, so avoir: <span class='fr'>ils ont</span> (z sound)." },
      { t: "teach", topic: "articles", html: `
<h4>Un, une, des : masculin, féminin, pluriel</h4>
<div class="rule">In French, every noun has a gender, even things. The small word in front tells you which one:
<table><tr><th></th><th>Masculine</th><th>Feminine</th><th>Plural (both)</th></tr>
<tr><td>a / an / some</td><td><span class="fr">un frère</span></td><td><span class="fr">une sœur</span></td><td><span class="fr">des enfants</span></td></tr>
<tr><td>the</td><td><span class="fr">le frère</span></td><td><span class="fr">la sœur</span></td><td><span class="fr">les enfants</span></td></tr></table>
<b>des</b> = "some", but English often says nothing: <span class="fr">J'ai des amis à Paris.</span> = I have friends in Paris. In French you cannot drop it.<br><br><b>Plural:</b> add a silent <b>-s</b>: <span class="fr">un frère, deux frères</span>. Before a vowel, des links with a z: <span class="fr">des enfants</span> <span class="ipa">/de.<b class="hl">z</b>ɑ̃.fɑ̃/</span>.</div>
<h4>Les noms utiles du jour</h4>
<div class="rule"><span class="fr">un enfant</span> (a child), <span class="fr">un ami / une amie</span> (a friend), <span class="fr">un appartement</span> (an apartment), <span class="fr">une maison</span> (a house), <span class="fr">une voiture</span> (a car), <span class="fr">un chat</span> (a cat), <span class="fr">un chien</span> (a dog), <span class="fr">un travail</span> (a job), <span class="fr">une entreprise</span> (a company), <span class="fr">un hôpital</span> (a hospital), <span class="fr">une école</span> (a school).</div>
<div class="tip">Always learn a new noun <b>with</b> un or une: not "voiture" but <span class="fr">une voiture</span>. That way you learn its gender at the same time.</div>
<div class="mistake">✗ <i>Ils sont deux enfants</i> → ✓ <span class="fr">Ils ont deux enfants.</span> (But <span class="fr">Nous sommes quatre.</span> = There are four of us, is correct.)<br>✗ <i>J'ai frère</i> → ✓ <span class="fr">J'ai un frère.</span><br>✗ <i>J'ai amis</i> → ✓ <span class="fr">J'ai des amis.</span><br>✗ <i>Je suis trente ans</i> → ✓ <span class="fr">J'ai trente ans.</span></div>
`},
      { t: "mc", q: "___ sœur", o: ["un", "une", "des"], a: 1, exp: "sœur (sister) is feminine: <span class='fr'>une sœur</span>." },
      { t: "mc", q: "___ enfants", o: ["un", "une", "des"], a: 2, exp: "Plural: <span class='fr'>des enfants</span>, with the liaison z." },
      { t: "mc", q: "___ appartement", o: ["un", "une"], a: 0, exp: "<span class='fr'>un appartement</span> is masculine with a liaison: <span class='ipa'>/ɛ̃.na.paʁ.tə.mɑ̃/</span>." },
      { t: "mc", q: "<span class='fr'>J'ai des amis à Toronto.</span> means…", o: ["I have friends in Toronto.", "I have the friends in Toronto.", "I have two friends in Toronto."], a: 0, exp: "des = some, often not translated in English." },
      { t: "mc", q: "Which transcription is <span class='fr'>des enfants</span>?", o: ["/de.zɑ̃.fɑ̃/", "/de ɑ̃.fɑ̃/", "/dɛs ɑ̃.fɑ̃/"], a: 0, exp: "Liaison: the s of des is pronounced <span class='ipa'>/z/</span> before the vowel." },
      { t: "gaps", q: "Complétez avec un, une ou des :", text: "Elle a ___ chat et ___ chiens.", a: [["un"], ["des"]], hint: "chat is masculine; chiens is plural", exp: "Gap 1: <span class='fr'>chat</span> is masculine and there is one, so <span class='fr'>un</span>. Gap 2: <span class='fr'>chiens</span> is plural (-s), so <span class='fr'>des</span>." },
      { t: "type", q: "Traduisez : <b>I have a sister.</b>", a: ["J'ai une sœur."], alt: ["J'ai une soeur."], hint: "sœur is feminine", exp: "<span class='fr'>J'ai une sœur.</span> On a keyboard without œ, \"soeur\" is accepted." },
      { t: "type", q: "Traduisez : <b>She has two brothers.</b>", a: ["Elle a deux frères."], hint: "elle a … + plural -s", exp: "<span class='fr'>Elle a deux frères.</span> The plural s is silent." },
      { t: "type", q: "Traduisez (question avec vous) : <b>Do you have children?</b>", a: ["Vous avez des enfants ?"], alt: ["Avez-vous des enfants ?", "Est-ce que vous avez des enfants ?"], hint: "vous avez + des …", exp: "<span class='fr'>Vous avez des enfants ?</span> One of the most common Task 1 questions." },
      { t: "order", q: "Construisez : <b>We have a house and a car.</b>", w: ["Nous", "avons", "une", "maison", "et", "une", "voiture."], exp: "<span class='fr'>Nous avons une maison et une voiture.</span> maison and voiture are both feminine." },
      { t: "order", q: "Construisez : <b>They are married and they have a son.</b>", w: ["Ils", "sont", "mariés", "et", "ils", "ont", "un", "fils."], exp: "être for the situation (<span class='fr'>ils sont mariés</span>), avoir for what they have (<span class='fr'>ils ont un fils</span>)." },
      { t: "oral", kid: "o3", mode: "cue", title: "Dites-le en français", items: [{"cue": "I have two brothers.", "fr": "J'ai deux frères."}, {"cue": "Do you have children? (vous)", "fr": "Vous avez des enfants ?"}, {"cue": "They (men) have a house.", "fr": "Ils ont une maison."}, {"cue": "We have a car.", "fr": "Nous avons une voiture."}, {"cue": "She has a sister.", "fr": "Elle a une sœur."}, {"cue": "<span class='fr'>Tu as un frère ?</span> → vous", "fr": "Vous avez un frère ?"}] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : 4 questions sur votre vie", isBreak: true },
  /* ===================== STAGE 4: FAMILY, POSSESSIVES, NEGATION ===================== */
  {
    id: "s4", part: 2, minutes: 15, title: "La famille : mon, ma, mes et la négation ne… pas",
    exam: { tcf: "<span class='fr'>Parlez-moi de votre famille.</span> (Tell me about your family.) is one of the classic Task 1 requests. Two details show the examiner your level: the right possessive (<span class='fr'>ma femme</span>, <span class='fr'>mes parents</span>) and a correct negative. If you have no children, say <span class='fr'>Je n'ai pas d'enfants</span>, not <i>je n'ai pas des enfants</i>. And a negative answer is still a full answer: add one more detail.",
      tef: "Family questions come up in Section A, for example when you call a family about a babysitting advert (<span class='fr'>Vous avez des enfants ?</span>), and whenever you talk about your own life. Two details show the examiner your level: the right possessive (<span class='fr'>ma femme</span>, <span class='fr'>mes parents</span>) and a correct negative. If you have no children, say <span class='fr'>Je n'ai pas d'enfants</span>, not <i>je n'ai pas des enfants</i>. And a negative answer is still a full answer: add one more detail." },
    blocks: [
      { t: "teach", topic: "family", html: `
<h4>La famille</h4>
<div class="rule"><table><tr><th>Masculine</th><th>Feminine</th><th>English</th></tr>
<tr><td><span class="fr">le père</span></td><td><span class="fr">la mère</span></td><td>father / mother</td></tr>
<tr><td colspan="2"><span class="fr">les parents</span></td><td>parents</td></tr>
<tr><td><span class="fr">le frère</span></td><td><span class="fr">la sœur</span></td><td>brother / sister</td></tr>
<tr><td><span class="fr">le fils</span></td><td><span class="fr">la fille</span></td><td>son / daughter (fille also = girl)</td></tr>
<tr><td><span class="fr">le mari</span></td><td><span class="fr">la femme</span></td><td>husband / wife (femme also = woman)</td></tr>
<tr><td><span class="fr">le grand-père</span></td><td><span class="fr">la grand-mère</span></td><td>grandfather / grandmother</td></tr>
<tr><td><span class="fr">l'oncle</span></td><td><span class="fr">la tante</span></td><td>uncle / aunt</td></tr>
<tr><td><span class="fr">le cousin</span></td><td><span class="fr">la cousine</span></td><td>cousin</td></tr></table>
Your situation: <span class="fr">marié / mariée</span> (married), <span class="fr">célibataire</span> (single, same for men and women), <span class="fr">divorcé / divorcée</span> (divorced).</div>
<h4>c'est and il y a</h4>
<div class="rule"><b>c'est</b> + a person = this is / he is / she is: <span class="fr">C'est mon frère.</span> (This is my brother.) <span class="fr">Kofi, c'est mon cousin.</span> (Kofi is my cousin.)<br>
<b>il y a</b> = there is / there are. It never changes: <span class="fr">Dans ma famille, il y a quatre personnes.</span> (In my family there are four people.) <span class="fr">Il y a mon père, ma mère, ma sœur et moi.</span><br>
Another correct way: <span class="fr">Nous sommes quatre.</span> (There are four of us.)</div>
<div class="tip">Three words that surprise everyone: <span class="fr">fils</span> <span class="ipa">/fis/</span> (the l is silent, the s is heard), <span class="fr">femme</span> <span class="ipa">/fam/</span> (the e sounds like a), <span class="fr">fille</span> <span class="ipa">/fij/</span> (ill sounds like the y of "yes"). Tap their sound icons and repeat.</div>
`},
      { t: "video", key: "family" },
      { t: "mc", q: "Which transcription is <span class='fr'>fils</span> (son)?", o: ["/fis/", "/fil/", "/fils/"], a: 0, exp: "The l is silent and the s is pronounced: <span class='ipa'>/fis/</span>." },
      { t: "mc", q: "<span class='fr'>célibataire</span> means…", o: ["single", "married", "divorced"], a: 0, exp: "<span class='fr'>Je suis célibataire.</span> = I am single. Same form for men and women." },
      { t: "teach", topic: "possessives", html: `
<h4>Les possessifs : mon, ma, mes…</h4>
<div class="rule"><table><tr><th></th><th>before a masculine word</th><th>before a feminine word</th><th>before a plural word</th></tr>
<tr><td>my</td><td><span class="fr">mon frère</span></td><td><span class="fr">ma sœur</span></td><td><span class="fr">mes parents</span></td></tr>
<tr><td>your (tu)</td><td><span class="fr">ton frère</span></td><td><span class="fr">ta sœur</span></td><td><span class="fr">tes parents</span></td></tr>
<tr><td>his / her</td><td><span class="fr">son frère</span></td><td><span class="fr">sa sœur</span></td><td><span class="fr">ses parents</span></td></tr>
<tr><td>your (vous)</td><td colspan="2"><span class="fr">votre frère, votre sœur</span></td><td><span class="fr">vos parents</span></td></tr>
<tr class="dim"><td>our</td><td colspan="2"><span class="fr">notre frère, notre sœur</span></td><td><span class="fr">nos parents</span></td></tr></table>
<b>The key rule:</b> the possessive agrees with the <b>person or thing you talk about</b>, not with the owner. <span class="fr">son mari</span> = her husband (mari is masculine). <span class="fr">sa femme</span> = his wife (femme is feminine). So <b>son</b> can mean his or her.<br><br><b>Before a vowel</b>, use mon / ton / son even for a feminine word, because it is easier to say: <span class="fr">mon amie</span>, <span class="fr">ton école</span>.</div>
`},
      { t: "mc", q: "___ mère (my mother)", o: ["mon", "ma", "mes"], a: 1, exp: "mère is feminine: <span class='fr'>ma mère</span>." },
      { t: "mc", q: "___ parents (my parents)", o: ["mon", "ma", "mes"], a: 2, exp: "<span class='fr'>parents</span> is plural, so my = <span class='fr'>mes</span>, for masculine and feminine words alike." },
      { t: "mc", q: "Amara talks about her brother. She says: \"Kofi, c'est ___ frère.\" Then you say about Amara: \"Kofi est ___ frère.\"", o: ["mon … sa", "mon … son", "ma … son"], a: 1, exp: "frère is masculine, so <span class='fr'>mon frère</span> and <span class='fr'>son frère</span>, even when the owner is a woman." },
      { t: "mc", q: "___ amie Sophie (my friend Sophie)", o: ["ma", "mon", "mes"], a: 1, exp: "Before a vowel, mon is used even for a feminine word: <span class='fr'>mon amie</span>." },
      { t: "mc", q: "The examiner says <span class='fr'>Parlez-moi de votre famille.</span> This means…", o: ["Tell me about your family.", "Is your family here?", "Where does your family live?"], a: 0, exp: "<span class='fr'>Parlez-moi de…</span> = Tell me about… / Talk to me about…" },
      { t: "gaps", q: "Complétez avec mon, ma ou mes :", text: "___ père s'appelle Ali et ___ mère s'appelle Samira.", a: [["Mon", "mon"], ["ma"]], hint: "père is masculine, mère is feminine", exp: "Gap 1: <span class='fr'>père</span> is masculine, so <span class='fr'>Mon</span>. Gap 2: <span class='fr'>mère</span> is feminine, so <span class='fr'>ma</span>." },
      { t: "gaps", q: "Complétez avec ton, ta ou tes :", text: "Ton frère et ___ sœurs habitent à Toronto ?", a: [["tes"]], hint: "sœurs is plural", exp: "<span class='fr'>sœurs</span> is plural (-s), so your (tu) = <span class='fr'>tes</span>, like mes for my." },
      { t: "type", q: "Traduisez : <b>Her husband is Canadian.</b>", a: ["Son mari est canadien."], hint: "mari is masculine", exp: "<span class='fr'>Son mari est canadien.</span> son, because mari is masculine. Nationalities have no capital letter." },
      { t: "order", q: "Construisez : <b>My parents live in Manila.</b>", w: ["Mes", "parents", "habitent", "à", "Manille."], exp: "<span class='fr'>Mes parents habitent à Manille.</span> habitent: -ent is silent." },
      { t: "teach", topic: "negation", html: `
<h4>La négation : ne … pas</h4>
<div class="rule">Put <b>ne</b> before the verb and <b>pas</b> after it: <span class="fr">Je parle russe.</span> → <span class="fr">Je ne parle pas russe.</span> Before a vowel or silent h, ne becomes <b>n'</b>: <span class="fr">Je n'habite pas à Paris.</span> <span class="fr">Je ne suis pas marié.</span><br><br><b>After a negative, un / une / des become de (d')</b>:
<table><tr><th>Yes</th><th>No</th></tr>
<tr><td><span class="fr">J'ai un frère.</span></td><td><span class="fr">Je n'ai pas de frère.</span></td></tr>
<tr><td><span class="fr">J'ai une voiture.</span></td><td><span class="fr">Je n'ai pas de voiture.</span></td></tr>
<tr><td><span class="fr">J'ai des enfants.</span></td><td><span class="fr">Je n'ai pas d'enfants.</span></td></tr></table></div>
<div class="mistake">✗ <i>Je n'ai pas des enfants</i> → ✓ <span class="fr">Je n'ai pas d'enfants.</span><br>✗ <i>ma amie</i> → ✓ <span class="fr">mon amie</span><br>✗ <i>sa mari</i> (because she is a woman) → ✓ <span class="fr">son mari</span><br>✗ <i>Je parle pas</i> (spoken, informal) → ✓ in the exam: <span class="fr">Je ne parle pas.</span></div>
`},
      { t: "mc", q: "Je n'ai pas ___ enfants.", o: ["des", "d'", "les"], a: 1, exp: "After a negative, des becomes de, and d' before a vowel: <span class='fr'>Je n'ai pas d'enfants.</span>" },
      { t: "mc", q: "What is the negative of <span class='fr'>Je parle chinois</span>?", o: ["Je ne parle pas chinois.", "Je parle ne pas chinois.", "Je pas parle chinois."], a: 0, exp: "ne before the verb, pas after it: <span class='fr'>Je ne parle pas chinois.</span>" },
      { t: "gaps", q: "Mettez à la forme négative :", text: "Je ___ suis ___ marié.", a: [["ne"], ["pas"]], hint: "ne … pas around the verb", exp: "The negative goes around the verb: <span class='fr'>ne</span> before suis, <span class='fr'>pas</span> after it. suis starts with a consonant, so ne stays ne." },
      { t: "gaps", q: "Complétez :", text: "Elle n'a pas ___ voiture.", a: [["de"]], hint: "une becomes … after a negative", exp: "After a negative, un, une and des become <span class='fr'>de</span>: une voiture → <span class='fr'>pas de voiture</span>." },
      { t: "type", q: "Traduisez : <b>I don't have children.</b>", a: ["Je n'ai pas d'enfants."], alt: ["Je n'ai pas d'enfant.", "Moi, je n'ai pas d'enfants."], hint: "je n'ai pas d'…", exp: "<span class='fr'>Je n'ai pas d'enfants.</span> n' before ai, d' before enfants." },
      { t: "type", q: "Traduisez : <b>My wife doesn't speak English.</b>", a: ["Ma femme ne parle pas anglais."], hint: "ma femme ne … pas …", exp: "<span class='fr'>ma femme</span> (femme is feminine), then ne … pas around the verb: <span class='fr'>ne parle pas</span>. Languages have no capital letter: anglais." },
      { t: "order", q: "Construisez : <b>I am not married and I don't have children.</b>", w: ["Je", "ne", "suis", "pas", "marié", "et", "je", "n'ai", "pas", "d'enfants."], exp: "ne … pas around each verb. After the negative, des becomes <span class='fr'>d'</span> before a vowel: <span class='fr'>pas d'enfants</span>." },
      { t: "oral", kid: "o4", mode: "cue", title: "Dites-le en français", items: [{"cue": "My wife is called Lina.", "fr": "Ma femme s'appelle Lina."}, {"cue": "My parents live in India.", "fr": "Mes parents habitent en Inde."}, {"cue": "I don't have children.", "fr": "Je n'ai pas d'enfants."}, {"cue": "I don't speak Russian.", "fr": "Je ne parle pas russe."}, {"cue": "This is my brother.", "fr": "C'est mon frère."}, {"cue": "Her husband is an engineer.", "fr": "Son mari est ingénieur."}] }
    ]
  },
  /* ===================== STAGE 5: PLACES AND LANGUAGES ===================== */
  {
    id: "s5", part: 2, minutes: 13, title: "Où vous habitez et vos langues : à, en, au, aux",
    exam: { tcf: "In Task 1 you will be asked <span class='fr'>Vous habitez où ?</span> and <span class='fr'>Vous parlez quelles langues ?</span> The small word before the country is the classic trap: <span class='fr'>au Canada</span>, but <span class='fr'>en France</span> and <span class='fr'>aux États-Unis</span>. Getting it right in such a simple answer shows the examiner that your basics are solid.",
      tef: "In the speaking test you ask and answer <span class='fr'>Vous habitez où ?</span> and <span class='fr'>Vous parlez quelles langues ?</span> The small word before the country is the classic trap: <span class='fr'>au Canada</span>, but <span class='fr'>en France</span> and <span class='fr'>aux États-Unis</span>. Getting it right in such a simple answer shows the examiner that your basics are solid." },
    blocks: [
      { t: "teach", topic: "places", html: `
<h4>Les villes : à</h4>
<div class="rule">Before a city, always <b>à</b>: <span class="fr">J'habite à Toronto.</span> <span class="fr">Elle travaille à Paris.</span></div>
<h4>Les pays : en, au, aux</h4>
<div class="rule"><table><tr><th>The country is…</th><th>Use</th><th>Examples</th></tr>
<tr><td>feminine (most countries ending in -e)</td><td><b>en</b></td><td><span class="fr">en France</span>, <span class="fr">en Algérie</span>, <span class="fr">en Tunisie</span>, <span class="fr">en Inde</span>, <span class="fr">en Russie</span>, <span class="fr">en Chine</span></td></tr>
<tr><td>masculine, starting with a vowel</td><td><b>en</b></td><td><span class="fr">en Iran</span>, <span class="fr">en Ontario</span></td></tr>
<tr><td>masculine</td><td><b>au</b></td><td><span class="fr">au Canada</span>, <span class="fr">au Maroc</span>, <span class="fr">au Liban</span>, <span class="fr">au Sénégal</span>, <span class="fr">au Mexique</span>, <span class="fr">au Québec</span></td></tr>
<tr><td>plural</td><td><b>aux</b></td><td><span class="fr">aux États-Unis</span>, <span class="fr">aux Philippines</span></td></tr></table>
Canadian provinces work the same way: <span class="fr">au Québec</span>, <span class="fr">au Manitoba</span>, <span class="fr">en Ontario</span>, <span class="fr">en Alberta</span>, <span class="fr">en Colombie-Britannique</span>, <span class="fr">en Nouvelle-Écosse</span>.</div>
`},
      { t: "video", key: "places" },
      { t: "mc", q: "J'habite ___ Toronto.", o: ["à", "en", "au"], a: 0, exp: "Toronto is a city, and before a city French always uses <span class='fr'>à</span>." },
      { t: "mc", q: "J'habite ___ Canada.", o: ["en", "au", "à"], a: 1, exp: "le Canada is masculine → <span class='fr'>au Canada</span>." },
      { t: "mc", q: "Elle travaille ___ France.", o: ["en", "au", "aux"], a: 0, exp: "la France is feminine → <span class='fr'>en France</span>." },
      { t: "mc", q: "Ils habitent ___ États-Unis.", o: ["en", "au", "aux"], a: 2, exp: "les États-Unis is plural → <span class='fr'>aux États-Unis</span> (with a liaison z)." },
      { t: "mc", q: "Mes parents habitent ___ Iran.", o: ["au", "en", "à"], a: 1, exp: "l'Iran is masculine, but it starts with a vowel → <span class='fr'>en Iran</span>." },
      { t: "mc", q: "Nous habitons ___ Ontario.", o: ["au", "en", "à"], a: 1, exp: "Ontario starts with a vowel → <span class='fr'>en Ontario</span>." },
      { t: "mc", q: "J'habite à Montréal, ___ Québec. (the province)", o: ["au", "en", "à"], a: 0, exp: "The province le Québec is masculine → <span class='fr'>au Québec</span>. For Québec City, use à: <span class='fr'>à Québec</span>." },
      { t: "type", q: "Traduisez : <b>I live in Montréal, in Québec.</b>", a: ["J'habite à Montréal, au Québec."], hint: "à + city, au + le Québec", exp: "Montréal is a city, so <span class='fr'>à Montréal</span>. The province <span class='fr'>le Québec</span> is masculine, so <span class='fr'>au Québec</span>." },
      { t: "type", q: "Traduisez : <b>We live in the United States.</b>", a: ["Nous habitons aux États-Unis."], alt: ["On habite aux États-Unis.", "Nous habitons aux Etats-Unis."], hint: "les États-Unis → aux", exp: "<span class='fr'>les États-Unis</span> is plural, so <span class='fr'>aux</span>, and nous → -ons: <span class='fr'>nous habitons</span>." },
      { t: "teach", topic: "places", html: `
<h4>Venir de… et habiter à / en / au…</h4>
<div class="rule">In Lesson 1 you learned the sentence for some countries. Here is the rule behind it. Every country has <b>le, la, l'</b> or <b>les</b>, and that decides the small word:
<table><tr><th>Country</th><th>Type</th><th>I come from…</th><th>I live in…</th></tr>
<tr><td><span class="fr">le Canada</span>, <span class="fr">le Sénégal</span></td><td>masculine (le)</td><td><b>du</b> (de + le): <span class="fr">du Canada</span></td><td><b>au</b>: <span class="fr">au Canada</span></td></tr>
<tr><td><span class="fr">la France</span>, <span class="fr">la Colombie</span></td><td>feminine (la)</td><td><b>de</b>: <span class="fr">de France</span></td><td><b>en</b>: <span class="fr">en France</span></td></tr>
<tr><td><span class="fr">l'Inde</span>, <span class="fr">l'Iran</span></td><td>starts with a vowel</td><td><b>d'</b>: <span class="fr">d'Inde</span></td><td><b>en</b>: <span class="fr">en Inde</span></td></tr>
<tr><td><span class="fr">les Philippines</span>, <span class="fr">les États-Unis</span></td><td>plural (les)</td><td><b>des</b> (de + les): <span class="fr">des Philippines</span></td><td><b>aux</b>: <span class="fr">aux Philippines</span></td></tr></table>
Most countries ending in <b>-e</b> are feminine (<span class="fr">la Chine</span>, <span class="fr">la Colombie</span>), most others are masculine (<span class="fr">le Brésil</span>). A few exceptions exist, like <span class="fr">le Mexique</span>. ✗ <i>Je viens de le Sénégal</i> → ✓ <span class="fr">Je viens du Sénégal.</span><br><br>
Here are both verbs together:
<table><tr><th>Country</th><th>I come from…</th><th>I live in…</th></tr>
<tr><td>le Brésil</td><td><span class="fr">Je viens du Brésil.</span></td><td><span class="fr">J'habite au Brésil.</span></td></tr>
<tr><td>la France</td><td><span class="fr">Je viens de France.</span></td><td><span class="fr">J'habite en France.</span></td></tr>
<tr><td>l'Iran</td><td><span class="fr">Je viens d'Iran.</span></td><td><span class="fr">J'habite en Iran.</span></td></tr>
<tr><td>les États-Unis</td><td><span class="fr">Je viens des États-Unis.</span></td><td><span class="fr">J'habite aux États-Unis.</span></td></tr></table>
To give both city and country: <span class="fr">J'habite à Calgary, en Alberta.</span> <span class="fr">J'habite à Lagos, au Nigeria.</span></div>
`},
      { t: "gaps", q: "Complétez avec du, de, au, en ou à :", text: "Je viens ___ Sénégal, mais j'habite ___ Canada, ___ Montréal.", a: [["du"], ["au"], ["à"]], hint: "come from le Sénégal / live in le Canada / city", exp: "Gap 1: venir de + <span class='fr'>le Sénégal</span> (masculine) = <span class='fr'>du</span>. Gap 2: habiter + <span class='fr'>le Canada</span> (masculine) = <span class='fr'>au</span>. Gap 3: Montréal is a city, so <span class='fr'>à</span>." },
      { t: "gaps", q: "Complétez :", text: "Elle vient ___ Inde et elle habite ___ Alberta.", a: [["d'"], ["en"]], hint: "l'Inde starts with a vowel / Alberta starts with a vowel", exp: "Gap 1: <span class='fr'>l'Inde</span> starts with a vowel, so de becomes <span class='fr'>d'</span>. Gap 2: Alberta starts with a vowel, so <span class='fr'>en Alberta</span>." },
      { t: "teach", topic: "languages", html: `
<h4>Les langues</h4>
<div class="rule">Languages are masculine and have <b>no capital letter</b>: <span class="fr">le français</span>, <span class="fr">l'anglais</span>, <span class="fr">l'arabe</span>, <span class="fr">l'espagnol</span>, <span class="fr">le russe</span>, <span class="fr">le chinois</span>, <span class="fr">le persan</span>, <span class="fr">l'ourdou</span>, <span class="fr">le portugais</span>, <span class="fr">le turc</span>.</div>
<h4>Le russe or russe? It depends on the verb</h4>
<div class="rule">The language name is the same, but the little word in front (<b>le / l'</b>) depends on what comes before it.
<table class="tbl"><tr><th>Français</th><th>English</th><th>Why</th></tr>
<tr><td><span class="fr">Je parle russe.</span></td><td>I speak Russian.</td><td>after <b>parler</b>: usually no article</td></tr>
<tr><td><span class="fr">Je parle bien anglais.</span></td><td>I speak English well.</td><td>after <b>parler</b>: no article</td></tr>
<tr><td><span class="fr">J'étudie le français.</span></td><td>I study French. / I am learning French.</td><td>other verbs (étudier, aimer, adorer): <b>le / l'</b></td></tr>
<tr><td><span class="fr">J'aime l'espagnol.</span></td><td>I like Spanish.</td><td>other verbs: <b>l'</b> before a vowel</td></tr>
<tr><td><span class="fr">Ma langue maternelle est le russe.</span></td><td>My mother tongue is Russian.</td><td>after <b>est</b> (is): <b>le / l'</b></td></tr></table>
So one sentence can have both: <span class="fr">Ma langue maternelle est le russe, mais je parle bien anglais.</span><br><br>How well? <span class="fr">Je parle bien anglais.</span> (well) <span class="fr">Je parle un peu français.</span> (a little)</div>
<div class="mistake">✗ <i>J'habite en Canada</i> → ✓ <span class="fr">J'habite au Canada.</span><br>✗ <i>J'habite dans Toronto</i> → ✓ <span class="fr">J'habite à Toronto.</span><br>✗ <i>Je parle Anglais</i> (capital) → ✓ <span class="fr">Je parle anglais.</span></div>
`},
      { t: "mc", q: "Which sentence is written correctly?", o: ["Je parle Anglais et Arabe.", "Je parle anglais et arabe.", "Je parle l'Anglais et l'Arabe."], a: 1, exp: "No capital letters for languages, and usually no article after parler." },
      { t: "type", q: "Traduisez : <b>They speak Spanish and a little French.</b>", a: ["Ils parlent espagnol et un peu français."], alt: ["Elles parlent espagnol et un peu français.", "Ils parlent espagnol et un peu le français."], hint: "un peu = a little", exp: "ils → -ent (silent): <span class='fr'>ils parlent</span>. After parler, no article and no capital letter: <span class='fr'>espagnol</span>. <span class='fr'>un peu</span> = a little." },
      { t: "order", q: "Construisez : <b>My mother tongue is Russian, but I speak English well.</b>", w: ["Ma", "langue", "maternelle", "est", "le", "russe,", "mais", "je", "parle", "bien", "anglais."], exp: "After être, the language keeps its article: <span class='fr'>est le russe</span>. After parler, no article: <span class='fr'>je parle bien anglais</span>. <span class='fr'>bien</span> goes right after the verb." },
      { t: "oral", kid: "o5", mode: "cue", title: "Dites-le en français", items: [{"cue": "I live in Toronto, in Ontario.", "fr": "J'habite à Toronto, en Ontario."}, {"cue": "I live in Canada.", "fr": "J'habite au Canada."}, {"cue": "My cousins live in the Philippines.", "fr": "Mes cousins habitent aux Philippines."}, {"cue": "I speak English well.", "fr": "Je parle bien anglais."}, {"cue": "My mother tongue is Arabic.", "fr": "Ma langue maternelle est l'arabe."}, {"cue": "Which languages do you speak? (vous)", "fr": "Vous parlez quelles langues ?"}] }
    ]
  },
  /* ===================== STAGE 6: LISTENING ===================== */
  {
    id: "s6", part: 2, minutes: 14, title: { tcf: "TCF, compréhension orale : Un nouvel étudiant à l'école de langues", tef: "TEF, compréhension orale : Un nouvel étudiant à l'école de langues" },
    exam: { tcf: "The first documents of the TCF listening test are short everyday dialogues like this one. In the TCF listening test each recording plays <b>only once</b>, and the question comes <b>after</b> it. Train for that: press Écouter <b>before</b> you read the questions, listen once, then answer. Listen again only to check, then open the transcript.",
      tef: "In the TEF listening test (40 questions in 40 minutes), the first documents are short everyday dialogues like this one. Train the exam habit from today: read the questions first, then listen and answer. Here you may listen again, but try to answer after one or two listens before you open the transcript." },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> The listening test (39 questions, 35 minutes) starts with short everyday dialogues and messages on familiar topics. Each recording plays <b>once</b>, then you see the question and choose one answer. This dialogue trains exactly that.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> The listening test (40 questions, 40 minutes) starts with short everyday conversations, then public announcements and phone messages. Each recording plays <b>once</b>, and you read the questions <b>before</b> it starts. This dialogue trains exactly that.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the title and guess the topic (a phone call, a school, a job).</li><li><b>During:</b> listen for names, numbers, places, and <i>ne … pas</i> (it changes the answer).</li><li><b>After:</b> the question appears only now. Answer at once: your first idea is usually right.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the questions and find the key word in each one (<i>où, quel âge, qui</i>, a job, a place).</li><li><b>During:</b> listen only for those answers. Names, numbers and <i>ne … pas</i> matter most.</li><li><b>After:</b> answer at once, then go to the next question. Don't stay on one question.</li></ol></div>" } },
      { t: "listen", id: "d1", title: "Omar arrives at a language school in Montréal",
        intro: "Omar is a new student. The secretary asks him some questions. New words: <span class='fr'>nouveau</span> = new, <span class='fr'>bienvenue</span> = welcome.",
        lines: [
          { who: "La secrétaire", v: "f", fr: "Bonjour monsieur. Vous êtes nouveau ?" },
          { who: "Omar", v: "m", fr: "Oui, bonjour madame. Je m'appelle Omar Benali." },
          { who: "La secrétaire", v: "f", fr: "Enchantée. Vous venez d'où, monsieur Benali ?" },
          { who: "Omar", v: "m", fr: "Je viens d'Algérie, mais j'habite au Canada, à Laval." },
          { who: "La secrétaire", v: "f", fr: "Vous parlez quelles langues ?" },
          { who: "Omar", v: "m", fr: "Je parle arabe, français et un peu anglais. Ma langue maternelle est l'arabe." },
          { who: "La secrétaire", v: "f", fr: "Vous êtes marié ?" },
          { who: "Omar", v: "m", fr: "Oui, je suis marié. Ma femme s'appelle Lina. Elle est infirmière, elle travaille dans un hôpital." },
          { who: "La secrétaire", v: "f", fr: "Vous avez des enfants ?" },
          { who: "Omar", v: "m", fr: "Oui, nous avons deux enfants, un fils et une fille. Mon fils a six ans et ma fille a trois ans." },
          { who: "La secrétaire", v: "f", fr: "Et vous, vous travaillez ?" },
          { who: "Omar", v: "m", fr: { tcf: "Non, je ne travaille pas. J'étudie le français pour le TCF.", tef: "Non, je ne travaille pas. J'étudie le français pour le TEF." } },
          { who: "La secrétaire", v: "f", fr: "Très bien. Bienvenue, monsieur Benali !" }
        ] },
      { t: "mc", topic: "listening", q: "Omar vient d'où ?", o: ["d'Algérie", "du Maroc", "du Canada"], a: 0, exp: "Omar says <span class='fr'>Je viens d'Algérie</span>. l'Algérie starts with a vowel, so d'." },
      { t: "mc", topic: "listening", q: "Omar habite où ?", o: ["à Montréal", "à Laval, au Canada", "en Algérie"], a: 1, exp: "<span class='fr'>J'habite au Canada, à Laval.</span> The school is in Montréal, but he lives in Laval." },
      { t: "mc", topic: "listening", q: "Quelle est la langue maternelle d'Omar ?", o: ["le français", "l'anglais", "l'arabe"], a: 2, exp: "Omar says <span class='fr'>Ma langue maternelle est l'arabe.</span> langue maternelle = mother tongue." },
      { t: "mc", topic: "listening", q: "Omar parle anglais…", o: ["bien", "un peu", "Il ne parle pas anglais."], a: 1, exp: "Omar says <span class='fr'>… et un peu anglais.</span> un peu = a little." },
      { t: "mc", topic: "listening", q: "Lina, qu'est-ce qu'elle fait dans la vie ?", o: ["Elle est infirmière dans un hôpital.", "Elle est professeur.", "Elle étudie le français."], a: 0, exp: "Omar says <span class='fr'>Elle est infirmière, elle travaille dans un hôpital.</span> The question dans la vie asks about a job." },
      { t: "mc", topic: "listening", q: "Les enfants d'Omar : …", o: ["deux fils", "un fils et une fille", "une fille"], a: 1, exp: "Omar says <span class='fr'>Nous avons deux enfants, un fils et une fille.</span> fils = son, fille = daughter." },
      { t: "mc", topic: "listening", q: "Le fils d'Omar a quel âge ?", o: ["trois ans", "six ans", "seize ans"], a: 1, exp: "<span class='fr'>Mon fils a six ans</span>, and his daughter is 3: <span class='fr'>ma fille a trois ans</span>." },
      { t: "mc", topic: "listening", q: "Omar étudie le français pour…", o: ["son travail", { tcf: "le TCF", tef: "le TEF" }, "sa femme"], a: 1, exp: { tcf: "<span class='fr'>J'étudie le français pour le TCF.</span> Like you.", tef: "<span class='fr'>J'étudie le français pour le TEF.</span> Like you." } },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Je ne travaille pas.'>Écouter</button>", a: ["Je ne travaille pas."], hint: "A negative sentence with travailler", exp: "<span class='fr'>Je ne travaille pas.</span> Listen for the small word <b>ne</b>: in fast speech it is short, but it is there." },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Nous avons deux enfants.'>Écouter</button>", a: ["Nous avons deux enfants."], alt: ["Nous avons 2 enfants."], hint: "nous + avoir + a number", exp: "<span class='fr'>Nous avons deux enfants.</span> Two liaisons: <span class='fr'>nous avons</span> <span class='ipa'>/nu.za.vɔ̃/</span> and <span class='fr'>deux enfants</span> <span class='ipa'>/dø.zɑ̃.fɑ̃/</span>." },
      { t: "oral", kid: "o6", mode: "shadow", title: "Écho et shadowing sur le dialogue", line: "d1" },
      { t: "listen", kid: "vm", id: "d2", title: "Un message sur le répondeur", intro: "A phone message: messages like this one come early in the listening test. <span class='fr'>un répondeur</span> = an answering machine, <span class='fr'>c'est Paul</span> = it's Paul (on the phone), <span class='fr'>la classe</span> = the class, <span class='fr'>pays</span> = countries.", lines: [ { who: "Paul", v: "m", fr: "Bonjour madame Haddad, c'est Paul, le professeur de français." }, { who: "Paul", v: "m", fr: "J'habite à Laval, mais je travaille à Montréal, à l'école de langues." }, { who: "Paul", v: "m", fr: "Dans la classe, nous sommes dix étudiants. Il y a des étudiants de six pays." }, { who: "Paul", v: "m", fr: "Au revoir, madame !" } ] },
      { t: "mc", kid: "vm1", topic: "listening", q: "Paul est…", o: ["professeur de français", "ingénieur", "étudiant"], a: 0, exp: "<span class='fr'>c'est Paul, le professeur de français</span>" },
      { t: "mc", kid: "vm2", topic: "listening", q: "Paul travaille…", o: ["à Montréal", "à Laval", "à Québec"], a: 0, exp: "<span class='fr'>J'habite à Laval, mais je travaille à Montréal.</span> He lives in Laval but works in Montréal." },
      { t: "mc", kid: "vm3", topic: "listening", q: "Dans la classe, il y a…", o: ["dix étudiants", "deux étudiants", "six étudiants"], a: 0, exp: "<span class='fr'>nous sommes dix étudiants</span>. Six is the number of countries." }
    ]
  },
  /* ===================== STAGE 7: TCF TASK 1 ===================== */
  {
    id: "s7", exam_only: "tcf", part: 2, minutes: 15, tcf: true, title: "TCF, tâche 1 : parler de sa vie et de sa famille",
    exam: "Task 1 is a conversation, not a test of single words. The examiner wants to hear that you can <b>link</b> two ideas: <span class='fr'>J'habite à Laval, et je travaille à Montréal.</span> Use <span class='fr'>et</span> (and) and <span class='fr'>mais</span> (but) to make your answers longer and more natural.",
    blocks: [
      { t: "teach", html: `
<h4>Les nouvelles questions de l'examinateur</h4>
<div class="rule"><table><tr><th>The examiner asks</th><th>Meaning</th><th>Your answer starts with</th></tr>
<tr><td><span class="fr">Vous habitez où ?</span></td><td>Where do you live?</td><td><span class="fr">J'habite à … , au / en …</span></td></tr>
<tr><td><span class="fr">Vous parlez quelles langues ?</span></td><td>Which languages do you speak?</td><td><span class="fr">Je parle …</span></td></tr>
<tr><td><span class="fr">Vous êtes marié ? / mariée ?</span></td><td>Are you married?</td><td><span class="fr">Oui, je suis marié. / Non, je suis célibataire.</span></td></tr>
<tr><td><span class="fr">Vous avez des enfants ?</span></td><td>Do you have children?</td><td><span class="fr">Oui, j'ai … / Non, je n'ai pas d'enfants.</span></td></tr>
<tr><td><span class="fr">Parlez-moi de votre famille.</span></td><td>Tell me about your family.</td><td><span class="fr">Ma famille …, mon père …, ma mère …</span></td></tr>
<tr><td><span class="fr">Vous travaillez ?</span></td><td>Do you work?</td><td><span class="fr">Oui, je travaille dans … / Non, j'étudie …</span></td></tr>
<tr><td><span class="fr">Qu'est-ce que vous aimez ?</span></td><td>What do you like?</td><td><span class="fr">J'aime le / la / les …</span></td></tr></table></div>
<h4>Réponse modèle (seulement le français des leçons 1 et 2)</h4>
<div class="model"><span class="fr">J'habite à Laval, au Québec, mais je travaille à Montréal. Je parle hindi et anglais, et j'étudie le français. Je suis mariée. Mon mari s'appelle Rahul, il est ingénieur. Nous avons une fille, elle a quatre ans. Mes parents n'habitent pas au Canada, ils habitent en Inde. J'aime la musique et le sport.</span></div>
<p class="small">Why this answer works: every sentence is short and correct, ideas are linked with <i>et</i> and <i>mais</i>, there is a negative sentence, and the speaker uses être, avoir and -er verbs. That is exactly the range an examiner expects at this level.</p>
<div class="tcf">when your answer is "no", don't stop there. <span class="fr">Non, je n'ai pas d'enfants, mais j'ai deux frères.</span> A negative followed by "but" turns a one-second answer into a real answer.</div>
`},
      { t: "teach", kid: "st1", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1.</b> Answer every question in <b>two sentences</b>: the answer, then one detail. Never one word. If you need a second, say <span class=\"fr\">Euh…</span> and go on. If you don't understand: <span class=\"fr\">Pardon ? Vous pouvez répéter, s'il vous plaît ?</span></div><div class=\"rule\"><b>Modèle à réutiliser</b> (change the words in … for your own):<ul style=\"margin:4px 0\"><li><span class=\"fr\">J'habite à … avec …</span></li><li><span class=\"fr\">J'ai … enfants / frères / sœurs.</span></li><li><span class=\"fr\">Mon mari / Ma femme est …</span></li><li><span class=\"fr\">Je parle … et …</span></li></ul></div>" },
      { t: "mc", topic: "places", q: "The examiner asks <span class='fr'>Vous habitez où ?</span> Which answer is best for the exam?", o: ["Toronto.", "J'habite à Toronto, en Ontario.", "Je suis Toronto."], a: 1, exp: "A full sentence with city and province shows more French. <i>Je suis Toronto</i> is wrong." },
      { t: "mc", topic: "negation", q: "<span class='fr'>Vous avez des enfants ?</span> You have none. The best answer:", o: ["Non.", "Non, je n'ai pas des enfants.", "Non, je n'ai pas d'enfants, mais j'ai une sœur et un frère."], a: 2, exp: "Correct negative (<b>d'</b>enfants) plus an extra detail with <b>mais</b>." },
      { t: "mc", topic: "languages", q: "<span class='fr'>Vous parlez quelles langues ?</span> The best answer:", o: ["Arabe, anglais.", "Je parle arabe et anglais, et j'étudie le français.", "Je suis arabe et anglais."], a: 1, exp: "A full sentence with parler, and a link to your French studies, which examiners like to hear." },
      { t: "mc", topic: "possessives", q: "A woman answers <span class='fr'>Vous êtes mariée ?</span>:", o: ["Oui, je suis mariée. Mon mari s'appelle Sami.", "Oui, j'ai mariée. Ma mari s'appelle Sami.", "Oui, je suis marié. Sa mari s'appelle Sami."], a: 0, exp: "être + mariée (feminine), and <span class='fr'>mon mari</span> (mari is masculine)." },
      { t: "type", topic: "places", q: "Imaginez que vous êtes Omar (réécoutez le dialogue). Répondez à sa place, avec je : <span class='fr'>Vous habitez où ?</span>", a: ["J'habite à Laval, au Canada."], alt: ["J'habite au Canada, à Laval.", "J'habite à Laval.", "J'habite à Laval, au Québec."], hint: "j'habite à … , au …", exp: "Omar told the secretary <span class='fr'>j'habite au Canada, à Laval</span>. As Omar, you answer with je: <span class='fr'>J'habite à Laval, au Canada.</span> à before the city, au before le Canada." },
      { t: "type", topic: "avoir", q: "Imaginez que vous êtes Omar (réécoutez le dialogue). Répondez à sa place : <span class='fr'>Vous avez des enfants ?</span>", a: ["Oui, nous avons deux enfants."], alt: ["Oui, j'ai deux enfants.", "Oui, nous avons deux enfants, un fils et une fille.", "Oui, j'ai deux enfants, un fils et une fille."], hint: "oui, nous avons …", exp: "Omar said <span class='fr'>nous avons deux enfants</span>. As Omar, you use avoir: <span class='fr'>Oui, nous avons deux enfants</span> (or j'ai deux enfants)." },
      { t: "order", topic: "places", q: "Construisez une réponse d'examen : <b>I live in Laval, but I work in Montréal.</b>", w: ["J'habite", "à", "Laval,", "mais", "je", "travaille", "à", "Montréal."], exp: "<span class='fr'>mais</span> (but) links two ideas: a longer, more natural answer." },
      { t: "order", topic: "negation", q: "Construisez une réponse d'examen : <b>My parents don't live in Canada, they live in India.</b>", w: ["Mes", "parents", "n'habitent", "pas", "au", "Canada,", "ils", "habitent", "en", "Inde."], exp: "<span class='fr'>Mes parents n'habitent pas au Canada, ils habitent en Inde.</span> A negative and a positive sentence together." },
      { t: "builder" },
      { t: "oral", kid: "o7", mode: "talk", questions: ["<span class=\"fr\">Vous habitez où ?</span>", "<span class=\"fr\">Vous parlez quelles langues ?</span>", "<span class=\"fr\">Vous êtes marié ?</span>", "<span class=\"fr\">Vous avez des enfants ?</span>"], title: "Votre réponse, 3 fois", prompt: "Parlez-moi de votre famille et de votre lieu de vie.", rounds: [60, 45, 30], check: "Did you use <i>j'habite à … au / en …</i>? <i>mon / ma / mes</i> right? One sentence with <i>mais</i> or <i>ne … pas</i>? Are the -ent endings silent?", model: "J'habite à Laval, au Québec, mais je travaille à Montréal. Je parle hindi et anglais. Je suis mariée. Mon mari s'appelle Rahul. Nous avons une fille, elle a quatre ans.", useBuilder: true },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 7 (TEF): SECTION A ===================== */
  {
    id: "s7e", exam_only: "tef", part: 2, minutes: 15, tcf: true, title: "TEF, préparation à la section A : appeler pour une annonce de baby-sitter",
    exam: "In Section A (5 minutes) you read a short <b>advertisement</b> and phone the person who wrote it, played by the examiner. You must <b>obtain information</b>: about ten questions. Students lose points when they ask two or three questions and then go silent.",
    blocks: [
      { t: "teach", html: `
<div class="info"><b>The real Section A.</b> You get an advertisement (a room, a course, a job, an activity) and you phone to get about ten pieces of information. In later lessons you will also ask <span class="fr">C'est combien ?</span>, <span class="fr">C'est quand ?</span> and <span class="fr">C'est où ?</span>. Today: an advert from a family, where questions about the children are exactly what you need.</div>
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Famille cherche baby-sitter, Laval.</span> <span class="fr">Deux enfants.</span> <span class="fr">Le soir et le samedi.</span> <span class="fr">Appelez Madame Diallo.</span></p></div>
<p class="small">cherche = is looking for, le soir = in the evening, le samedi = on Saturdays, appelez = call.</p>
<h4>Les questions pour obtenir des informations</h4>
<div class="rule">You phone Madame Diallo. She is a stranger: always use <b>vous</b>, and let your voice go up at the end.
<table><tr><th>You want to know…</th><th>You ask</th></tr>
<tr><td>where the family lives</td><td><span class="fr">Vous habitez où ?</span></td></tr>
<tr><td>how many children (the advert says two: check)</td><td><span class="fr">Vous avez des enfants ?</span> <span class="fr">Vous avez deux enfants ?</span></td></tr>
<tr><td>the children's age</td><td><span class="fr">Ils ont quel âge ?</span></td></tr>
<tr><td>which languages the children speak</td><td><span class="fr">Ils parlent français ?</span> <span class="fr">Ils parlent quelles langues ?</span></td></tr>
<tr><td>what the children like</td><td><span class="fr">Ils aiment le sport ?</span></td></tr>
<tr><td>where the parents work</td><td><span class="fr">Vous travaillez où ?</span></td></tr></table></div>
<div class="mistake">✗ <i>Vous êtes des enfants ?</i> → ✓ <span class="fr">Vous avez des enfants ?</span> (to have = avoir)<br>✗ <i>Tu habites où ?</i> on the phone → ✓ <span class="fr">Vous habitez où ?</span></div>
<div class="tcf">Use each answer to ask the next question: <span class="fr">Vous avez des enfants ?</span> <span class="fr">Oui, deux.</span> <span class="fr">Ils ont quel âge ?</span> A chain of short, linked questions shows the examiner that you listen and react, and that is where the points in Section A come from.</div>
`},
      { t: "teach", kid: "sta", html: "<div class=\"tcf\"><b>Stratégie TEF, section A.</b><ol style=\"margin:4px 0\"><li>Read the ad and plan <b>one question per piece of information</b> in it.</li><li>Ask one short question, listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then ask the next one.</li><li>Aim for about 10 questions in the 5 minutes. Never stop after two.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li>To start: <span class=\"fr\">Bonjour madame / monsieur, je vous appelle pour l'annonce.</span></li><li>To ask: <span class=\"fr\">Vous … ?</span> / <span class=\"fr\">Est-ce que … ?</span></li><li>To finish: <span class=\"fr\">Merci beaucoup, au revoir !</span></li></ul></div>" },
      { t: "mc", topic: "questions", q: "Madame Diallo says <span class='fr'>J'ai deux enfants.</span> The best next question:", o: ["Ils ont quel âge ?", "Vous avez des enfants ?", "Vous êtes des enfants ?"], a: 0, exp: "She has just told you she has children, so ask for a new detail: <span class='fr'>Ils ont quel âge ?</span> = How old are they?" },
      { t: "mc", topic: "questions", q: "You want to know where Madame Diallo works. You ask:", o: ["Vous travaillez où ?", "Tu travailles où ?", "Je travaille où ?"], a: 0, exp: "Polite, with vous: <span class='fr'>Vous travaillez où ?</span>" },
      { t: "mc", topic: "questions", q: "You want to know which languages the children speak. You ask:", o: ["Ils parlent quelles langues ?", "Ils sont quelles langues ?", "Ils parlent langues ?"], a: 0, exp: "<span class='fr'>Ils parlent quelles langues ?</span> = Which languages do they speak? parler with ils ends in silent -ent, and <span class='fr'>quelles langues</span> asks which languages." },
      { t: "type", topic: "questions", q: "Demandez (avec vous) : <b>Do you have children?</b>", a: ["Vous avez des enfants ?"], alt: ["Avez-vous des enfants ?", "Est-ce que vous avez des enfants ?"], hint: "vous avez + des …", exp: "<span class='fr'>Vous avez des enfants ?</span> with avoir, never être." },
      { t: "type", topic: "questions", q: "Demandez (avec vous) : <b>Where do you live?</b>", a: ["Vous habitez où ?"], alt: ["Où habitez-vous ?", "Où est-ce que vous habitez ?", "Où vous habitez ?"], hint: "vous habitez + où", exp: "habiter with vous ends in -ez: <span class='fr'>vous habitez</span>, then <span class='fr'>où</span> (where) at the end, with your voice going up." },
      { t: "type", topic: "questions", q: "Demandez (about the children) : <b>Do they speak French?</b>", a: ["Ils parlent français ?"], alt: ["Est-ce qu'ils parlent français ?", "Parlent-ils français ?"], hint: "ils + parler + français", exp: "parler with ils: <span class='fr'>ils parlent</span> (the -ent is silent), no article after parler, and your voice goes up: <span class='fr'>Ils parlent français ?</span>" },
      { t: "order", topic: "questions", q: "Construisez : <b>Do you work? Where do you work?</b>", w: ["Vous", "travaillez ?", "Vous", "travaillez", "où ?"], exp: "First the yes/no question, then a question for the detail." },
      { t: "gaps", topic: "questions", q: "Complétez vos questions :", text: "— Vous ___ où ?\n— J'habite à Gatineau.\n— Vous ___ des enfants ?\n— Oui, une fille.\n— Elle ___ quel âge ?\n— Elle a cinq ans.", a: [["habitez"], ["avez"], ["a"]], hint: "habiter with vous / avoir with vous / avoir with elle", exp: "Gap 1: habiter with vous: <span class='fr'>vous habitez</span>. Gap 2: avoir with vous: <span class='fr'>vous avez</span> des enfants. Gap 3: age uses avoir, and elle + avoir = <span class='fr'>a</span>: <span class='fr'>Elle a quel âge ?</span>" },
      { t: "builder" },
      { t: "oral", kid: "o7e", mode: "talk", title: "Votre appel, 3 fois", prompt: "Vous appelez Madame Diallo pour l'annonce : dites bonjour, puis posez quatre questions sur la famille.", rounds: [60, 45, 30], check: "Did you start with <i>je vous appelle pour l'annonce</i>? <i>vous avez</i> (avoir) for children? Each question with the voice going up?", model: "Bonjour madame, je vous appelle pour l'annonce. Vous habitez où ? Vous avez des enfants ? Ils ont quel âge ? Ils parlent français ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 8: READING ===================== */
  {
    id: "s8", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : Le message de Daniela sur un forum", tef: "TEF, compréhension écrite : Le message de Daniela sur un forum" },
    exam: { tcf: "There is no reading in the speaking test, but the TCF reading test starts with short real-life texts like this one: messages, posts and notices. And every sentence in this message is one you can reuse to talk about yourself.",
      tef: "There is no reading in the speaking test, but the TEF reading test (40 questions in 60 minutes) starts with short real-life texts like this one: messages, posts and notices. And every sentence in this message is one you can reuse to talk about yourself." },
    blocks: [
      { t: "teach", html: `
<p>Lisez le message de Daniela sur un forum pour les nouveaux arrivants à Montréal. Touchez l'icône du son après une phrase pour l'écouter, ou un mot pour le traduire.</p><div class="tip">Nouveaux mots : <span class="fr">à tous</span> = everyone, <span class="fr">une grande entreprise</span> = a big company, <span class="fr">pour le moment</span> = for now, <span class="fr">difficile</span> = difficult, <span class="fr">nouveaux</span> = new (plural), <span class="fr">aussi</span> = too, also.</div>
<div class="reading">
<p><span class="fr">Bonjour à tous !</span> <span class="fr">Je m'appelle Daniela, je suis colombienne.</span> <span class="fr">J'habite à Montréal avec ma famille.</span></p>
<p><span class="fr">Mon mari, Andrés, est ingénieur.</span> <span class="fr">Il travaille dans une grande entreprise.</span> <span class="fr">Nous avons une fille, Sofia.</span> <span class="fr">Elle a huit ans et elle adore l'école.</span></p>
<p><span class="fr">Moi, je ne travaille pas pour le moment : j'étudie le français.</span> <span class="fr">Je parle espagnol et anglais, mais le français, c'est difficile !</span></p>
<p><span class="fr">Mes parents habitent en Colombie, à Bogota.</span> <span class="fr">Ils ne parlent pas français.</span></p>
<p><span class="fr">Et vous ? Vous êtes aussi nouveaux à Montréal ?</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "Daniela vient d'où ?", o: ["d'Espagne", "de Colombie", "du Mexique"], a: 1, exp: "<span class='fr'>Je suis colombienne.</span> Her parents live in Colombia." },
      { t: "mc", topic: "reading", q: "Andrés, qu'est-ce qu'il fait dans la vie ?", o: ["Il est professeur.", "Il est ingénieur dans une grande entreprise.", "Il étudie le français."], a: 1, exp: "Daniela writes <span class='fr'>Mon mari, Andrés, est ingénieur. Il travaille dans une grande entreprise.</span>" },
      { t: "mc", topic: "reading", q: "Sofia, c'est…", o: ["la sœur de Daniela", "la mère de Daniela", "la fille de Daniela"], a: 2, exp: "Daniela writes <span class='fr'>Nous avons une fille, Sofia.</span> So Sofia is her daughter (fille)." },
      { t: "mc", topic: "reading", q: "Vrai ou faux : Daniela travaille à Montréal.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: Daniela writes <span class='fr'>Je ne travaille pas pour le moment</span>. ne … pas: she does not work, she studies French." },
      { t: "mc", topic: "reading", q: "Vrai ou faux : Les parents de Daniela parlent français.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: Daniela writes <span class='fr'>Ils ne parlent pas français.</span> The negative ne … pas is the key." },
      { t: "mc", topic: "reading", q: "Daniela parle quelles langues ?", o: ["espagnol et anglais", "espagnol et français", "anglais et français"], a: 0, exp: "Daniela writes <span class='fr'>Je parle espagnol et anglais, mais le français, c'est difficile !</span> mais (but) shows that French is the hard one." },
      { t: "type", topic: "reading", q: "Imaginez que vous êtes Daniela (relisez son message). Répondez à sa place : <span class='fr'>Vous avez des enfants ?</span>", a: ["Oui, nous avons une fille."], alt: ["Oui, j'ai une fille.", "Oui, nous avons une fille, Sofia.", "Oui, j'ai une fille, Sofia.", "Oui, une fille."], hint: "oui, nous avons …", exp: "Daniela wrote <span class='fr'>Nous avons une fille, Sofia.</span> As Daniela, you use avoir: <span class='fr'>Oui, nous avons une fille.</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s8d", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : un courriel", tef: "TEF, compréhension écrite : un texte à trous" },
    exam: { tcf: "The TCF reading test (39 questions, 60 minutes) starts with very simple messages and short letters, then ads, menus and timetables. For each question, one answer is correct.", tef: "The TEF reading test (40 questions, 60 minutes) starts with everyday documents (flyers, notices, small ads), then a text with gaps. Read the questions first, then find the answer in the document." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez le courriel.</p><div class=\"info\"><b>Format TCF.</b> The first reading questions are short messages and letters like this email.</div><div class=\"tip\">Nouveau mot : <span class=\"fr\">un courriel</span> = an email (the word used in Canada).</div><div class=\"reading\"><p><b>Courriel</b></p><p><span class=\"fr\">Bonjour Paula,</span></p><p><span class=\"fr\">Je m'appelle Hamid. J'habite à Ottawa avec ma femme et mes deux enfants.</span> <span class=\"fr\">Ma femme est professeure, elle travaille dans une école.</span> <span class=\"fr\">Mes enfants ont six et neuf ans.</span> <span class=\"fr\">Nous parlons arabe et français.</span></p><p><span class=\"fr\">Au revoir, Hamid</span></p></div>", tef: "<p>Lisez le message et choisissez le bon mot pour chaque blanc.</p><div class=\"info\"><b>Format TEF.</b> Questions 8 to 17 of the reading test are a short text with gaps. For each gap you choose the right word.</div><div class=\"reading\"><p><b>Message sur un forum</b></p><p>Bonjour ! Je m'appelle Inês, je suis portugaise. J'___ (1) à Toronto avec mon mari. Nous ___ (2) deux enfants. Mon mari ___ (3) dans une grande entreprise. Moi, je ne travaille ___ (4). Nous parlons portugais et anglais, et nous ___ (5) le français.</p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Read the <b>question</b> first.</li><li>Find its key word in the text: a name, a number, a place, a job.</li><li>Read only that sentence again, then choose. You don't need to understand every word.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Look at the <b>type</b> of document (ad, notice, poster, message): it tells you what it is for.</li><li>Read the question, find its key word in the document, read that sentence again.</li><li>For a gap: look at the word just <b>before</b> it (<i>je, nous, un, la</i>). It tells you the form.</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "Hamid habite…", o: ["à Ottawa", "à Montréal", "en Algérie"], a: 0, exp: "<span class='fr'>J'habite à Ottawa avec ma femme et mes deux enfants.</span>" },
      { t: "mc", kid: "d2", exam: "tcf", topic: "reading", q: "Hamid a…", o: ["un enfant", "deux enfants", "trois enfants"], a: 1, exp: "<span class='fr'>mes deux enfants</span>" },
      { t: "mc", kid: "d3", exam: "tcf", topic: "reading", q: "La femme de Hamid…", o: ["travaille dans une école", "travaille dans une grande entreprise", "ne travaille pas"], a: 0, exp: "<span class='fr'>Ma femme est professeure, elle travaille dans une école.</span>" },
      { t: "mc", kid: "d4", exam: "tcf", topic: "reading", q: "Vrai ou faux : la famille parle arabe et français.", o: ["Vrai", "Faux"], a: 0, exp: "Vrai: <span class='fr'>Nous parlons arabe et français.</span>" },
      { t: "mc", kid: "e1", exam: "tef", topic: "reading", q: "Blanc 1 : J'___ à Toronto.", o: ["habite", "habites", "habitons"], a: 0, exp: "je → -e, and je becomes j' before a vowel: <span class='fr'>J'habite</span>." },
      { t: "mc", kid: "e2", exam: "tef", topic: "reading", q: "Blanc 2 : Nous ___ deux enfants.", o: ["avons", "sommes", "ont"], a: 0, exp: "avoir with nous: <span class='fr'>nous avons</span>. Children are something you have, so avoir." },
      { t: "mc", kid: "e3", exam: "tef", topic: "reading", q: "Blanc 3 : Mon mari ___ dans une grande entreprise.", o: ["travaille", "travailles", "travaillons"], a: 0, exp: "<span class='fr'>mon mari</span> = il, so <span class='fr'>travaille</span>." },
      { t: "mc", kid: "e4", exam: "tef", topic: "reading", q: "Blanc 4 : Moi, je ne travaille ___.", o: ["pas", "ne", "non"], a: 0, exp: "ne … pas: <span class='fr'>je ne travaille pas</span>." },
      { t: "mc", kid: "e5", exam: "tef", topic: "reading", q: "Blanc 5 : nous ___ le français.", o: ["étudions", "étudie", "étudiez"], a: 0, exp: "nous → -ons: <span class='fr'>nous étudions</span>." }
    ]
  },
  /* ===================== STAGE 9: FINAL CHALLENGE ===================== */
  {
    id: "s9", part: 2, minutes: 10, title: "Défi final",
    blocks: [
      { t: "teach", html: `<p>Everything from today, mixed, plus a little from Lesson 1. No new rules: if you hesitate, use the hint. Your first answer counts for the score.</p>` },
      { t: "mc", topic: "avoir", q: "<span class='fr'>Elles ___ deux enfants.</span>", o: ["sont", "ont", "a"], a: 1, exp: "have = avoir, and avoir with elles is <span class='fr'>ont</span>. <span class='fr'>sont</span> is être, <span class='fr'>a</span> is for one person." },
      { t: "mc", topic: "places", q: "J'habite ___ Philippines.", o: ["en", "au", "aux"], a: 2, exp: "les Philippines is plural → <span class='fr'>aux Philippines</span>." },
      { t: "mc", topic: "possessives", q: "Arjun talks about Priya's mother: \"C'est ___ mère.\"", o: ["son", "sa", "ses"], a: 1, exp: "mère is feminine → <span class='fr'>sa mère</span> (his or her mother)." },
      { t: "gaps", topic: "erverbs", q: "Complétez :", text: "Je ___ (parler) français, mais mon mari ne ___ (parler) pas français.", a: [["parle"], ["parle"]], hint: "je … / il …", exp: "Gap 1: je → -e: <span class='fr'>je parle</span>. Gap 2: <span class='fr'>mon mari</span> is one person, like il, so il → -e: <span class='fr'>ne parle pas</span>. Same spelling, same sound." },
      { t: "gaps", topic: "avoir", q: "Complétez avec être ou avoir :", text: "Je ___ ingénieur et j'___ trente ans.", a: [["suis"], ["ai"]], hint: "job → être / age → avoir", exp: "Gap 1: a job uses être: <span class='fr'>je suis</span>. Gap 2: age uses avoir: <span class='fr'>j'ai</span> trente ans." },
      { t: "type", topic: "places", q: "Traduisez : <b>My sister lives in France.</b>", a: ["Ma sœur habite en France."], alt: ["Ma soeur habite en France."], hint: "ma … habite en …", exp: "<span class='fr'>sœur</span> is feminine: <span class='fr'>ma sœur</span>. One person, so habiter → -e. <span class='fr'>la France</span> is feminine: <span class='fr'>en France</span>." },
      { t: "type", topic: "negation", q: "Traduisez : <b>We don't have a car.</b>", a: ["Nous n'avons pas de voiture."], alt: ["On n'a pas de voiture."], hint: "nous n'avons pas de …", exp: "<span class='fr'>Nous n'avons pas de voiture.</span> une becomes de after a negative." },
      { t: "type", topic: "aimer", q: "Traduisez : <b>Do you (friend) like sport?</b>", a: ["Tu aimes le sport ?"], alt: ["Est-ce que tu aimes le sport ?", "Aimes-tu le sport ?"], hint: "tu aimes + le …", exp: "<span class='fr'>Tu aimes le sport ?</span> Don't forget le after aimer." },
      { t: "order", topic: "places", q: "Construisez : <b>I come from Lebanon and I live in Canada.</b>", w: ["Je", "viens", "du", "Liban", "et", "j'habite", "au", "Canada."], exp: "<span class='fr'>du Liban</span> (come from), <span class='fr'>au Canada</span> (live in)." },
      { t: "order", topic: "possessives", q: "Construisez : <b>Your (vous) children speak French?</b>", w: ["Vos", "enfants", "parlent", "français ?"], exp: "<span class='fr'>Vos enfants parlent français ?</span> vos = your (vous), plural." },
      { t: "mc", topic: "erverbs", q: "Trouvez l'erreur : <i>Je suis travaille dans une banque.</i>", o: ["Je travaille dans une banque.", "Je suis travailler dans une banque.", "J'ai travaille dans une banque."], a: 0, exp: "In the present tense, no <i>suis</i> in front of the verb: <span class='fr'>Je travaille dans une banque.</span>" },
      { t: "mc", topic: "negation", q: "Trouvez l'erreur : <i>Je n'ai pas des frères.</i>", o: ["Je n'ai pas de frères.", "Je ne pas ai des frères.", "Je n'ai des frères pas."], a: 0, exp: "After a negative, des → de: <span class='fr'>Je n'ai pas de frères.</span>" }
    ]
  },
  /* ===================== EXTRA WORK (HOMEWORK) ===================== */
  {
    id: "hw", part: 3, minutes: 40, homework: true, title: "Travail supplémentaire",
    exam: "A student who does the extra work after each lesson remembers the grammar in the exam without thinking. Do it today or tomorrow, not right after the lesson: a short pause helps your memory.",
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b><br><b>Mots actifs</b> (learn them to use when you speak and write): <span class=\"fr\">j'habite à</span>, <span class=\"fr\">je parle</span>, <span class=\"fr\">je travaille</span>, <span class=\"fr\">mon, ma, mes</span>, <span class=\"fr\">mon mari</span>, <span class=\"fr\">ma femme</span>, <span class=\"fr\">mes parents</span>, <span class=\"fr\">des enfants</span>, <span class=\"fr\">un frère</span>, <span class=\"fr\">une sœur</span>, <span class=\"fr\">mais</span>, <span class=\"fr\">je ne travaille pas</span><br><b>Mots à reconnaître</b> (understand them when you read and listen; you do not need to use them yet): <span class=\"fr\">un peu</span>, <span class=\"fr\">langue maternelle</span>, <span class=\"fr\">fils</span>, <span class=\"fr\">fille</span>, <span class=\"fr\">un répondeur</span>, <span class=\"fr\">un courriel</span>, <span class=\"fr\">bienvenue</span>, <span class=\"fr\">le samedi</span>, <span class=\"fr\">pour le moment</span></div>" },
      { t: "teach", html: `
<p>Your extra work has four parts. It takes about 40 minutes and you can do it in several sessions: your progress is saved.</p>
<ol><li><b>Extra exercises</b> on today's grammar (15 questions).</li>
<li><b>Writing:</b> a short text about your own family, with an automatic check.</li>
<li><b>Speaking:</b> record yourself answering two exam questions.</li>
<li><b>Review of Lesson 1:</b> 5 questions, so you don't forget.</li></ol>
<h4>Part 1: extra exercises</h4>`},
      { t: "gaps", topic: "erverbs", q: "Complétez avec la bonne forme du verbe :", text: "Mes parents ___ (habiter) à Tunis et ils ___ (parler) arabe et français.", a: [["habitent"], ["parlent"]], hint: "ils → -ent", exp: "Both verbs follow ils (mes parents), and ils → -ent, which is silent: <span class='fr'>habitent</span>, <span class='fr'>parlent</span>." },
      { t: "gaps", topic: "erverbs", q: "Complétez avec la bonne forme du verbe :", text: "Vous ___ (travailler) où ? Nous ___ (travailler) à Gatineau.", a: [["travaillez"], ["travaillons"]], hint: "vous → -ez / nous → -ons", exp: "Gap 1: vous → -ez: <span class='fr'>vous travaillez</span>. Gap 2: nous → -ons: <span class='fr'>nous travaillons</span>." },
      { t: "gaps", topic: "avoir", q: "Complétez avec avoir :", text: "Tu ___ des frères ? Moi, j'___ une sœur.", a: [["as"], ["ai"]], hint: "tu … / j'…", exp: "Gap 1: avoir with tu: <span class='fr'>tu as</span>. Gap 2: avoir with je: <span class='fr'>j'ai</span>." },
      { t: "mc", topic: "possessives", q: "___ grand-mère (my grandmother)", o: ["mon", "ma", "mes"], a: 1, exp: "grand-mère is feminine: <span class='fr'>ma grand-mère</span>." },
      { t: "mc", topic: "possessives", q: "___ école (my school, feminine)", o: ["ma", "mon"], a: 1, exp: "école is feminine, but it starts with a vowel, so French uses <span class='fr'>mon</span> to make it easier to say: <span class='fr'>mon école</span>." },
      { t: "mc", topic: "places", q: "Mes cousins habitent ___ Sénégal.", o: ["en", "au", "aux"], a: 1, exp: "le Sénégal is masculine: <span class='fr'>au Sénégal</span>." },
      { t: "mc", topic: "places", q: "Ma tante habite ___ Tunisie.", o: ["en", "au", "à"], a: 0, exp: "la Tunisie is feminine: <span class='fr'>en Tunisie</span>." },
      { t: "mc", topic: "negation", q: "Mettez à la forme négative : <span class='fr'>Il a un chien.</span>", o: ["Il n'a pas un chien.", "Il n'a pas de chien.", "Il ne a pas de chien."], a: 1, exp: "n' before a, and un → de: <span class='fr'>Il n'a pas de chien.</span>" },
      { t: "type", topic: "possessives", q: "Traduisez : <b>My brother is single.</b>", a: ["Mon frère est célibataire."], hint: "célibataire", exp: "<span class='fr'>frère</span> is masculine: <span class='fr'>mon frère</span>. il + être = <span class='fr'>est</span>, and <span class='fr'>célibataire</span> is the same for men and women." },
      { t: "type", topic: "places", q: "Traduisez : <b>Her parents live in China.</b>", a: ["Ses parents habitent en Chine."], hint: "ses … habitent en …", exp: "<span class='fr'>Ses parents habitent en Chine.</span> ses, because parents is plural." },
      { t: "type", topic: "negation", q: "Traduisez : <b>I don't speak Russian.</b>", a: ["Je ne parle pas russe."], alt: ["Je ne parle pas le russe."], hint: "ne … pas, no capital", exp: "ne … pas around the verb: <span class='fr'>je ne parle pas</span>. After parler, no article and no capital letter: <span class='fr'>russe</span>." },
      { t: "type", topic: "aimer", q: "Traduisez : <b>They (women) love music.</b>", a: ["Elles adorent la musique."], alt: ["Elles aiment la musique.", "Elles aiment beaucoup la musique."], hint: "elles + -ent + la …", exp: "elles → -ent (silent): <span class='fr'>elles adorent</span> or <span class='fr'>elles aiment</span>. After aimer and adorer, French needs the article: <span class='fr'>la musique</span>." },
      { t: "order", topic: "possessives", q: "Construisez : <b>My husband works in a school and I work in a hospital.</b>", w: ["Mon", "mari", "travaille", "dans", "une", "école", "et", "je", "travaille", "dans", "un", "hôpital."], exp: "<span class='fr'>mon mari travaille</span> (one person, -e). école is feminine (<span class='fr'>une école</span>), hôpital is masculine (<span class='fr'>un hôpital</span>). <span class='fr'>dans</span> = in." },
      { t: "order", topic: "avoir", q: "Construisez : <b>Do you (vous) have brothers and sisters?</b>", w: ["Vous", "avez", "des", "frères", "et", "sœurs ?"], exp: "<span class='fr'>Vous avez des frères et sœurs ?</span> A very common Task 1 question." },
      { t: "mc", topic: "sounds", q: "Vous entendez : <button class='play' data-say='Elles ont une maison.'>Écouter</button>", o: ["Elles sont une maison.", "Elles ont une maison."], a: 1, exp: "A z sound: <span class='fr'>Elles ont une maison.</span> = They have a house." },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1 (écrit).</b><ol style=\"margin:4px 0\"><li>Start with <span class=\"fr\">Bonjour</span> + the name (to a friend: <span class=\"fr\">Salut</span>).</li><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>End with <span class=\"fr\">Au revoir,</span> + your name.</li><li>Check: verb endings, accents, <span class=\"fr\">ne … pas</span>, then count the words.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF (écrit).</b><ol style=\"margin:4px 0\"><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>Use short, correct sentences: the examiner counts mistakes, not long words.</li><li>Check: verb endings, accents, <span class=\"fr\">ne … pas</span>, then count the words.</li></ol></div>" } },
      { t: "teach", kid: "wg0", html: "<h4>Étape 1 : écrit guidé</h4><div class=\"info\"><b>Writing in three steps.</b> 1. Guided: complete a model text with the word bank. 2. Alone: write your own text for the same task, with no help (the model stays hidden). 3. Check: press <b>Vérifier mon texte</b>, correct what it shows, then compare with the model.</div>" },
      { t: "gaps", kid: "wg", q: "Complétez le modèle avec la banque de mots : <b>aux · des · en · habite · parle · s'appelle</b>", text: "J'___ à Ottawa, ___ Ontario, mais je viens ___ Philippines. Je ___ tagalog, anglais et un peu français. Mon mari ___ José. Mes parents habitent ___ Philippines.", a: [["habite"], ["en"], ["des"], ["parle"], ["s'appelle"], ["aux"]], hint: "aux · des · en · habite · parle · s'appelle", exp: "Gap 1: <span class=\"fr\">habite</span> (habiter with je). Gap 2: <span class=\"fr\">en</span> (Ontario starts with a vowel: en). Gap 3: <span class=\"fr\">des</span> (les Philippines is plural: des). Gap 4: <span class=\"fr\">parle</span> (parler with je, for languages). Gap 5: <span class=\"fr\">s'appelle</span> (his name: il s'appelle). Gap 6: <span class=\"fr\">aux</span> (les Philippines is plural: aux)." },
      { t: "write", id: "w1", title: "Étape 2, seul : Write about your family and where you live",
        prompt: { tcf: "<b>Préparation à la tâche 1 du TCF.</b> This is writing practice, not yet the exam format (the exam asks 60 to 120 words). In the exam, Task 1 is a short message to a friend, a neighbour or a colleague, where you describe or give information. Write <b>50 to 80 words</b> in French about yourself and your family. Use only French you know from Lessons 1 and 2.", tef: "<b>Préparation à la section A du TEF.</b> This is writing practice, not the TEF format (the exam asks at least 80 words). In the exam you continue a short news article; that needs the past tense, which comes later in Level 1. Here you train the base of every TEF text: short, correct sentences. Write <b>50 to 80 words</b> in French about yourself and your family. Use only French you know from Lessons 1 and 2." },
        checklist: ["Where you live (city and country, with à and au / en / aux)", "The languages you speak", "Your situation (married, single…) and your children, or a negative sentence", "Two or three family members: names, where they live, what they do", "At least one sentence with <b>mais</b> and one with <b>ne … pas</b>"],
        checks: [
          function(t){ return / (j'habite|nous habitons|on habite) à [a-zà-ÿ-]+/.test(t) && / (au|en|aux) [a-zà-ÿ-]+/.test(t); },
          function(t){ return / (je parle|nous parlons|on parle) [a-zà-ÿ]+/.test(t); },
          function(t){ return / (marié|mariée|célibataire|divorcé|divorcée|enfant|enfants|fils|fille) /.test(t); },
          function(t){ var m=t.match(/ (mon|ma|mes|son|sa|ses|notre|nos) (père|mère|frère|frères|sœur|sœurs|soeur|soeurs|mari|femme|fils|fille|filles|parents|enfants|grand-père|grand-mère|oncle|tante|cousin|cousine|cousins) /g); return !!m && m.length>=2; },
          function(t){ return / mais /.test(t) && / (ne |n')[a-zà-ÿ']+ pas /.test(t); }
        ],
        min: 50, max: 80,
        model: "Je m'appelle Maria. J'habite à Ottawa, en Ontario, mais je viens des Philippines. Je parle tagalog, anglais et un peu français. Je suis mariée. Mon mari s'appelle José, il est ingénieur. Nous n'avons pas d'enfants. Mes parents habitent aux Philippines, à Manille. Mon père est professeur et ma mère ne travaille pas. J'ai un frère, il étudie à Montréal. J'aime ma famille !" },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: review of Lesson 1</h4>` },
      { t: "mc", topic: "review", q: "<b>I am 25 years old.</b>", o: ["Je suis vingt-cinq ans.", "J'ai vingt-cinq ans."], a: 1, exp: "Age uses avoir, not être: <span class='fr'>J'ai vingt-cinq ans.</span> Je suis vingt-cinq ans is a very common mistake." },
      { t: "mc", topic: "review", q: "<span class='fr'>Je viens ___ Tunisie.</span>", o: ["de", "du", "d'"], a: 0, exp: "la Tunisie is feminine: <span class='fr'>de Tunisie</span>." },
      { t: "mc", topic: "review", q: "A woman from Algeria says:", o: ["Je suis algérien.", "Je suis algérienne."], a: 1, exp: "Feminine: <span class='fr'>algérienne</span>, and you hear the n." },
      { t: "gaps", topic: "review", q: "Complétez :", text: "Bonjour madame, je m'___ Sami et je ___ étudiant.", a: [["appelle"], ["suis"]], hint: "s'appeler / être", exp: "Gap 1: your name with s'appeler: <span class='fr'>je m'appelle</span>. Gap 2: a job or studies uses être: <span class='fr'>je suis</span> étudiant." },
      { t: "type", topic: "review", q: "Traduisez (avec vous) : <b>How are you?</b>", a: ["Comment allez-vous ?"], alt: ["Vous allez bien ?"], hint: "comment … -vous ?", exp: "The polite question uses aller with vous: <span class='fr'>Comment allez-vous ?</span>" }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 20,
      how: "Press <b>Écouter</b> to hear the question, then <b>Enregistrer</b> and answer with the truth about you, in a full sentence.",
      questions: [
        { q: "Vous habitez où ?", en: "City, then country or province, in one sentence.", model: "J'habite à Brampton, en Ontario." },
        { q: "Vous parlez quelles langues ?", en: "Say your languages, then add your French.", model: "Je parle pendjabi et anglais, et j'étudie le français." },
        { q: "Vous travaillez ?", en: "Yes: say where. No: ne … pas, then what you do instead.", model: "Oui, je travaille dans un hôpital. / Non, je ne travaille pas, j'étudie le français." },
        { q: "Vous aimez le sport ?", en: "Yes or no, then one more thing you like.", model: "Oui, j'aime le sport et la musique. / Non, je n'aime pas le sport, j'aime la musique." }
      ],
      check: "Compare: <i>à</i> before the city and <i>au / en</i> before the country? No capital letter on languages? Is the verb between <i>ne</i> and <i>pas</i>? Did you say <i>le sport</i>, with le? Is the -e of <i>j'habite, je parle</i> silent? Now record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : répondez à 3 questions",
      seconds: 40,
      questions: [
        { q: "Vous habitez où ?", en: "Where do you live?", model: "J'habite à Laval, au Québec, mais je travaille à Montréal." },
        { q: "Vous parlez quelles langues ?", en: "Which languages do you speak?", model: "Je parle hindi et anglais, et j'étudie le français." },
        { q: "Parlez-moi de votre famille.", en: "Tell me about your family.", model: "Je suis mariée. Mon mari s'appelle Rahul, il est ingénieur. Nous avons une fille, elle a quatre ans. Mes parents habitent en Inde." }
      ],
      check: "Did you answer in full sentences? Did you use <i>j'habite à … au / en …</i>, <i>je parle …</i>, and <i>mon / ma / mes</i> correctly? Did you add one extra detail with <i>et</i> or <i>mais</i>?"
    },
      tef: {
      title: "Simulation d'examen : posez la bonne question",
      seconds: 20,
      questions: [
        { q: "J'habite à Laval, au Québec.", en: "You phone Madame Diallo about the babysitting advert. This is her answer. Ask the polite question that gets it.", model: "Bonjour madame, je vous appelle pour l'annonce. Vous habitez où ?" },
        { q: "Ils parlent français et espagnol.", en: "This is the answer about the children. Ask the question that gets it.", model: "Ils parlent quelles langues ?" },
        { q: "Oui, j'ai deux enfants.", en: "This is the answer. Ask the yes/no question that gets it.", model: "Vous avez des enfants ?" },
        { q: "Ils ont six ans et trois ans.", en: "This is the answer. Ask the question that gets it.", model: "Ils ont quel âge ?" }
      ],
      check: "Did you use <i>vous</i> every time? Did you say <i>avez</i> (avoir) for children, not <i>êtes</i>? Did your voice go up at the end of each question?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 1 minute chacune",
      seconds: 60,
      questions: [
        { q: "Parlez-moi de votre famille.", en: "Tell me about your family.", model: "Je suis marié et nous avons deux enfants, un fils et une fille. Ma femme s'appelle Lina, elle est infirmière. J'ai aussi deux sœurs. Elles habitent en Algérie." },
        { q: "Vous habitez où ? Vous aimez votre ville ?", en: "Where do you live? Do you like your city?", model: "J'habite à Toronto, en Ontario. J'aime la ville, mais je déteste l'hiver !" }
      ],
      check: "Speak for the full minute. Listen to your recording: are the -ent endings silent? Do you hear the z in <i>nous avons</i> and <i>ils ont</i>?"
    }
  },
  builder: {
    title: "Préparez VOS réponses sur votre vie",
    intro: "Choose your real information. The page writes your answers using only French from Lessons 1 and 2. Listen, then practise them out loud until you can say them without reading.",
    fields: [
      { id: "g", label: "1. Je suis…", type: "select", options: [["m", "un homme"], ["f", "une femme"]] },
      { id: "city", label: "2. Votre ville", type: "text", placeholder: "ex. : Toronto" },
      { id: "country", label: "3. Votre pays ou votre province", type: "select", from: "PLACES" },
      { id: "l1", label: "4. Votre langue maternelle", type: "select", from: "LANGS" },
      { id: "l2", label: "5. Une autre langue que vous parlez bien (facultatif)", type: "select", from: "LANGS" },
      { id: "fr", label: "6. Votre français", type: "select", options: [["peu", "Je parle un peu français."], ["etudie", "J'étudie le français."]] },
      { id: "st", label: "7. Votre situation", type: "select", options: [["", "Choisissez"], ["marie", "marié / mariée"], ["celib", "célibataire"], ["div", "divorcé / divorcée"]] },
      { id: "kids", label: "8. Vos enfants", type: "select", options: [["", "Choisissez"], ["0", "pas d'enfants"], ["1s", "un fils"], ["1d", "une fille"], ["2", "deux enfants"], ["3", "trois enfants"], ["4", "quatre enfants"]] },
      { id: "sib", label: "9. Frères et sœurs", type: "select", options: [["", "Choisissez"], ["0", "pas de frères et sœurs"], ["1b", "un frère"], ["1s", "une sœur"], ["2b", "deux frères"], ["2s", "deux sœurs"], ["bs", "un frère et une sœur"], ["3", "trois frères et sœurs"]] }
    ]
  }
};

/* Places for the builder: [English label, French name, "live in" form] */
const PLACES = [
  ["Canada", "le Canada", "au Canada"], ["Québec (province)", "le Québec", "au Québec"], ["Ontario", "l'Ontario", "en Ontario"],
  ["Alberta", "l'Alberta", "en Alberta"], ["British Columbia", "la Colombie-Britannique", "en Colombie-Britannique"], ["Manitoba", "le Manitoba", "au Manitoba"],
  ["New Brunswick", "le Nouveau-Brunswick", "au Nouveau-Brunswick"], ["Nova Scotia", "la Nouvelle-Écosse", "en Nouvelle-Écosse"], ["Saskatchewan", "la Saskatchewan", "en Saskatchewan"],
  ["Algeria", "l'Algérie", "en Algérie"], ["Belgium", "la Belgique", "en Belgique"], ["Brazil", "le Brésil", "au Brésil"], ["Cameroon", "le Cameroun", "au Cameroun"],
  ["China", "la Chine", "en Chine"], ["Colombia", "la Colombie", "en Colombie"], ["Côte d'Ivoire", "la Côte d'Ivoire", "en Côte d'Ivoire"], ["Egypt", "l'Égypte", "en Égypte"],
  ["France", "la France", "en France"], ["Haiti", "Haïti", "en Haïti"], ["India", "l'Inde", "en Inde"], ["Iran", "l'Iran", "en Iran"], ["Lebanon", "le Liban", "au Liban"],
  ["Mexico", "le Mexique", "au Mexique"], ["Morocco", "le Maroc", "au Maroc"], ["Nigeria", "le Nigeria", "au Nigeria"], ["Pakistan", "le Pakistan", "au Pakistan"],
  ["Philippines", "les Philippines", "aux Philippines"], ["Russia", "la Russie", "en Russie"], ["Saudi Arabia", "l'Arabie saoudite", "en Arabie saoudite"], ["Senegal", "le Sénégal", "au Sénégal"],
  ["Switzerland", "la Suisse", "en Suisse"], ["Syria", "la Syrie", "en Syrie"], ["Tunisia", "la Tunisie", "en Tunisie"], ["Turkey", "la Turquie", "en Turquie"],
  ["Ukraine", "l'Ukraine", "en Ukraine"], ["United Arab Emirates", "les Émirats arabes unis", "aux Émirats arabes unis"], ["United Kingdom", "le Royaume-Uni", "au Royaume-Uni"],
  ["United States", "les États-Unis", "aux États-Unis"], ["Vietnam", "le Vietnam", "au Vietnam"]
];
/* Languages: [English label, French name used after parler] */
const LANGS = [
  ["Amazigh (Berber)", "amazigh"], ["Arabic", "arabe"], ["Bengali", "bengali"], ["Chinese", "chinois"], ["Creole", "créole"], ["English", "anglais"],
  ["German", "allemand"], ["Hindi", "hindi"], ["Italian", "italien"], ["Persian", "persan"], ["Portuguese", "portugais"], ["Punjabi", "pendjabi"],
  ["Russian", "russe"], ["Spanish", "espagnol"], ["Tagalog", "tagalog"], ["Turkish", "turc"], ["Ukrainian", "ukrainien"], ["Urdu", "ourdou"],
  ["Vietnamese", "vietnamien"], ["Wolof", "wolof"]
];
LESSON.builder.lists = { PLACES: PLACES.map(function(p){ return [p[0], p[1]]; }), LANGS: LANGS.map(function(l){ return [l[1], l[1]]; }) };
LESSON.builder.text = function(B){
  if(!B.city && B.country==null && !B.l1) return "";
  var f = B.g==="f", s = [];
  var pl = PLACES.filter(function(p){ return p[0]===B.country; })[0];
  var city = (B.city||"").trim();
  if(city && pl) s.push("J'habite à "+city+", "+pl[2]+".");
  else if(city) s.push("J'habite à "+city+".");
  else if(pl) s.push("J'habite "+pl[2]+".");
  var langs = [B.l1, B.l2].filter(function(x, i, a){ return x && a.indexOf(x)===i && x!=="français"; });
  var fr = B.fr==="etudie" ? "j'étudie le français" : "un peu français";
  if(langs.length===2) s.push("Je parle "+langs[0]+" et "+langs[1]+(B.fr==="etudie"?", et "+fr+".":", et "+fr+"."));
  else if(langs.length===1) s.push("Je parle "+langs[0]+(B.fr==="etudie"?" et "+fr+".":" et "+fr+"."));
  if(B.st==="marie") s.push(f?"Je suis mariée.":"Je suis marié.");
  else if(B.st==="celib") s.push("Je suis célibataire.");
  else if(B.st==="div") s.push(f?"Je suis divorcée.":"Je suis divorcé.");
  var K = {"0":"Je n'ai pas d'enfants.", "1s":"J'ai un fils.", "1d":"J'ai une fille.", "2":"J'ai deux enfants.", "3":"J'ai trois enfants.", "4":"J'ai quatre enfants."};
  var Sb = {"0":"Je n'ai pas de frères et sœurs.", "1b":"J'ai un frère.", "1s":"J'ai une sœur.", "2b":"J'ai deux frères.", "2s":"J'ai deux sœurs.", "bs":"J'ai un frère et une sœur.", "3":"J'ai trois frères et sœurs."};
  if(B.kids==="0" && B.sib && B.sib!=="0") s.push("Je n'ai pas d'enfants, mais "+Sb[B.sib].charAt(0).toLowerCase()+Sb[B.sib].slice(1));
  else { if(B.kids) s.push(K[B.kids]); if(B.sib) s.push(Sb[B.sib]); }
  return s.join(" ");
};
LESSON.builder.explain = function(B){
  var e = [], pl = PLACES.filter(function(p){ return p[0]===B.country; })[0];
  if(pl){ var w = pl[2].split(" ")[0]; e.push("<b>"+pl[2]+"</b>: "+({au:"masculine country or province (le) → au", en:(/^l'/.test(pl[1])?"starts with a vowel → en":/^Haïti/.test(pl[1])?"Haïti has no le or la and starts with a vowel sound → en":"feminine (la) → en"), aux:"plural (les) → aux"})[w]); }
  if(B.city) e.push("<b>à "+B.city.trim()+"</b>: a city always takes à");
  if(B.kids==="0") e.push("<b>pas d'enfants</b>: after a negative, des → de (d')");
  return e.length ? "Why: "+e.join(" · ") : "";
};
/* Glossary hook for the word translation feature (filled by the word list thread). */
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

/* Targeted practice: exercises written in advance for each topic. The results page offers the topics
   where the student made mistakes; a topic is learned when all its exercises are right. */
LESSON.practice = {
  sounds: { label: "Les sons : finales muettes, é et è, le z de ils ont", rule: "-e, -es and -ent at the end of a verb are silent. é is /e/, è is /ɛ/, le is /lə/ and les is /le/. Before a vowel, the s of nous, vous, ils, elles is a /z/: ils ont /il.zɔ̃/, but ils sont /il sɔ̃/.", items: [
    { t: "mc", q: "Which transcription is <span class='fr'>elles parlent</span>?", o: ["/ɛl paʁl/", "/ɛl paʁ.lɑ̃t/", "/ɛl.z paʁl/"], a: 0, exp: "-ent is silent, and there is no liaison before a consonant (p): <span class='ipa'>/ɛl paʁl/</span>." },
    { t: "mc", q: "Which one means <b>they are</b>?", o: ["ils sont /il sɔ̃/", "ils ont /il.zɔ̃/"], a: 0, exp: "s sound = <span class='fr'>ils sont</span> (être). z sound = <span class='fr'>ils ont</span> (avoir)." },
    { t: "mc", q: "Which word is pronounced <span class='ipa'>/lə/</span>?", o: ["le", "les"], a: 0, exp: "<span class='fr'>le</span> <span class='ipa'>/lə/</span> is singular, <span class='fr'>les</span> <span class='ipa'>/le/</span> is plural." },
    { t: "mc", q: "Vous entendez : <button class='play' data-say='Vous avez des enfants ?'>Écouter</button> Do you hear a z after vous?", o: ["Yes", "No"], a: 0, exp: "Liaison: <span class='fr'>vous avez</span> <span class='ipa'>/vu.za.ve/</span>, and also <span class='fr'>des enfants</span> <span class='ipa'>/de.zɑ̃.fɑ̃/</span>." } ] },
  erverbs: { label: "Les verbes en -er", rule: "Remove -er and add: je -e, tu -es, il / elle / on -e, nous -ons, vous -ez, ils / elles -ent. French has one present tense: je travaille = I work AND I am working.", items: [
    { t: "mc", q: "tu ___ (travailler)", o: ["travailles", "travaille", "travaillez"], a: 0, exp: "tu → -es: <span class='fr'>tu travailles</span>. The -es is silent." },
    { t: "gaps", q: "Complétez :", text: "Nous ___ (parler) français et ils ___ (parler) anglais.", a: [["parlons"], ["parlent"]], hint: "nous → -ons / ils → -ent", exp: "Gap 1: nous → -ons: <span class='fr'>parlons</span>. Gap 2: ils → -ent, which is silent: <span class='fr'>parlent</span>." },
    { t: "type", q: "Traduisez : <b>I study French.</b>", a: ["J'étudie le français."], hint: "j' + étudier, and le before the language", exp: "je becomes j' before é: <span class='fr'>j'étudie</span>. With étudier, the language keeps its article: <span class='fr'>le français</span>." },
    { t: "mc", q: "How do you say <b>She is working</b>?", o: ["Elle travaille.", "Elle est travaille.", "Elle travailler."], a: 0, exp: "One present tense: <span class='fr'>elle travaille</span> = she works / she is working. No être in front of a present-tense verb." } ] },
  aimer: { label: "aimer, adorer, détester + le, la, l', les", rule: "After aimer, adorer and détester, French always puts le, la, l' or les before the thing: j'aime le sport, j'adore la musique, je déteste l'hiver.", items: [
    { t: "mc", q: "Which sentence is correct?", o: ["J'adore musique.", "J'adore la musique.", "Je adore la musique."], a: 1, exp: "j' before a vowel, and adorer needs the article: <span class='fr'>J'adore la musique.</span>" },
    { t: "type", q: "Traduisez : <b>We like football.</b>", a: ["Nous aimons le football."], alt: ["On aime le football.", "Nous aimons le foot.", "On aime le foot."], hint: "nous aimons + le …", exp: "nous → -ons: <span class='fr'>aimons</span>, and after aimer French needs the article: <span class='fr'>le football</span>." },
    { t: "gaps", q: "Complétez avec le, la ou l' :", text: "Il déteste ___ hiver et il adore ___ musique.", a: [["l'"], ["la"]], hint: "hiver starts with a silent h / musique is feminine", exp: "Gap 1: hiver starts with a silent h, so <span class='fr'>l'hiver</span>. Gap 2: musique is feminine: <span class='fr'>la musique</span>." },
    { t: "type", q: "Traduisez : <b>She likes coffee.</b>", a: ["Elle aime le café."], hint: "elle aime + le …", exp: "elle → -e: <span class='fr'>elle aime</span>, and the article <span class='fr'>le</span> before café." } ] },
  avoir: { label: "Le verbe avoir (et être ou avoir ?)", rule: "j'ai, tu as, il / elle / on a, nous avons, vous avez, ils / elles ont. Use avoir for what you have and for your age; être for who you are and your situation.", items: [
    { t: "mc", q: "Vous ___ une voiture ?", o: ["avez", "avons", "êtes"], a: 0, exp: "avoir with vous is <span class='fr'>avez</span>. êtes is être." },
    { t: "mc", q: "Elle ___ trois enfants.", o: ["a", "as", "est"], a: 0, exp: "elle + avoir = <span class='fr'>a</span>. as is for tu, est is être." },
    { t: "type", q: "Traduisez : <b>They (men) have a house.</b>", a: ["Ils ont une maison."], hint: "ils + avoir", exp: "<span class='fr'>ils ont</span> <span class='ipa'>/il.zɔ̃/</span> (z sound), and maison is feminine: <span class='fr'>une maison</span>." },
    { t: "gaps", q: "Complétez avec être ou avoir :", text: "Nous ___ mariés et nous ___ deux fils.", a: [["sommes"], ["avons"]], hint: "a situation / something you have", exp: "Gap 1: married is a situation, so être: <span class='fr'>nous sommes</span>. Gap 2: children are something you have, so avoir: <span class='fr'>nous avons</span>." } ] },
  articles: { label: "un, une, des", rule: "Every noun is masculine (un) or feminine (une). Plural: des. French never leaves a noun alone: j'ai un frère, j'ai des amis.", items: [
    { t: "mc", q: "___ voiture", o: ["un", "une", "des"], a: 1, exp: "voiture is feminine: <span class='fr'>une voiture</span>. Learn nouns with un or une." },
    { t: "mc", q: "___ amis", o: ["un", "une", "des"], a: 2, exp: "Plural: <span class='fr'>des amis</span>, with a liaison <span class='ipa'>/de.za.mi/</span>." },
    { t: "gaps", q: "Complétez avec un, une ou des :", text: "J'ai ___ frère, ___ sœur et ___ cousins.", a: [["un"], ["une"], ["des"]], hint: "frère / sœur / cousins (plural)", exp: "Gap 1: frère is masculine: <span class='fr'>un</span>. Gap 2: sœur is feminine: <span class='fr'>une</span>. Gap 3: cousins is plural: <span class='fr'>des</span>." },
    { t: "type", q: "Traduisez : <b>I have friends in Toronto.</b>", a: ["J'ai des amis à Toronto."], hint: "French cannot drop des", exp: "English says nothing before friends, but French needs des: <span class='fr'>J'ai des amis à Toronto.</span>" } ] },
  family: { label: "La famille", rule: "le père / la mère, le frère / la sœur, le fils / la fille, le mari / la femme, l'oncle / la tante, le cousin / la cousine. fille also means girl, femme also means woman.", items: [
    { t: "mc", q: "<span class='fr'>la tante</span> means…", o: ["the aunt", "the uncle", "the grandmother"], a: 0, exp: "<span class='fr'>la tante</span> = the aunt, <span class='fr'>l'oncle</span> = the uncle." },
    { t: "mc", q: "<span class='fr'>le mari</span> means…", o: ["the husband", "the brother", "the son"], a: 0, exp: "<span class='fr'>le mari</span> = the husband. <span class='fr'>la femme</span> = the wife (and also the woman)." },
    { t: "mc", q: "<span class='fr'>la fille</span> can mean…", o: ["the daughter or the girl", "the son", "the sister"], a: 0, exp: "<span class='fr'>la fille</span> = the daughter, and also the girl. The son is <span class='fr'>le fils</span>." },
    { t: "mc", q: "The feminine of <span class='fr'>le cousin</span> is…", o: ["la cousine", "la cousin", "la cousinne"], a: 0, exp: "Add -e: <span class='fr'>la cousine</span>, and now you hear the n: <span class='ipa'>/ku.zin/</span>." } ] },
  possessives: { label: "mon, ma, mes / son, sa, ses", rule: "The possessive agrees with the word that follows, not with the owner: son mari = her husband, sa femme = his wife. Before a vowel, use mon / ton / son: mon amie.", items: [
    { t: "mc", q: "___ sœur (my sister)", o: ["mon", "ma", "mes"], a: 1, exp: "sœur is feminine: <span class='fr'>ma sœur</span>." },
    { t: "mc", q: "Anjali is Ravi's wife. You say: \"Anjali est ___ femme.\"", o: ["son", "sa", "ses"], a: 1, exp: "femme is feminine, so <span class='fr'>sa</span>, even though the owner (Ravi) is a man: <span class='fr'>sa femme</span> = his wife." },
    { t: "gaps", q: "Complétez avec mon, ma ou mes :", text: "___ frères habitent à Lagos et ___ amie habite à Accra.", a: [["Mes", "mes"], ["mon"]], hint: "plural / amie starts with a vowel", exp: "Gap 1: frères is plural: <span class='fr'>mes</span>. Gap 2: amie is feminine but starts with a vowel, so <span class='fr'>mon amie</span>." },
    { t: "type", q: "Traduisez (avec vous) : <b>Your parents live in Canada?</b>", a: ["Vos parents habitent au Canada ?"], hint: "your (vous) + plural = vos", exp: "With vous and a plural word: <span class='fr'>vos parents</span>. le Canada is masculine: <span class='fr'>au Canada</span>." } ] },
  negation: { label: "La négation : ne… pas, pas de", rule: "ne before the verb, pas after it (n' before a vowel or silent h). After a negative, un, une and des become de (d' before a vowel): je n'ai pas d'enfants.", items: [
    { t: "mc", q: "Mettez à la forme négative : <span class='fr'>J'ai une voiture.</span>", o: ["Je n'ai pas une voiture.", "Je n'ai pas de voiture.", "Je ne ai pas de voiture."], a: 1, exp: "n' before ai, and une becomes <span class='fr'>de</span> after a negative: <span class='fr'>Je n'ai pas de voiture.</span>" },
    { t: "gaps", q: "Mettez à la forme négative :", text: "Ils ___ parlent ___ espagnol.", a: [["ne"], ["pas"]], hint: "around the verb", exp: "ne before the verb, pas after it: <span class='fr'>Ils ne parlent pas espagnol.</span> parlent starts with a consonant, so ne stays ne." },
    { t: "type", q: "Traduisez : <b>She doesn't have brothers.</b>", a: ["Elle n'a pas de frères."], alt: ["Elle n'a pas de frère."], hint: "n'a pas de …", exp: "n' before a, and des becomes de after the negative: <span class='fr'>pas de frères</span>." },
    { t: "type", q: "Traduisez : <b>I don't live in Montréal.</b>", a: ["Je n'habite pas à Montréal."], hint: "ne becomes n' before the silent h", exp: "ne becomes n' before the silent h of habite, and à before a city: <span class='fr'>Je n'habite pas à Montréal.</span>" } ] },
  places: { label: "à, en, au, aux et du, de, d', des", rule: "City: à. Feminine country or one starting with a vowel: en. Masculine country: au. Plural: aux. Coming from: du, de, d', des.", items: [
    { t: "mc", q: "Ils habitent ___ Mexique.", o: ["en", "au", "aux"], a: 1, exp: "<span class='fr'>le Mexique</span> is masculine (an exception, it ends in -e): <span class='fr'>au Mexique</span>." },
    { t: "mc", q: "Elle travaille ___ Inde.", o: ["au", "en", "à"], a: 1, exp: "<span class='fr'>l'Inde</span> is feminine and starts with a vowel: <span class='fr'>en Inde</span>." },
    { t: "type", q: "Traduisez : <b>I live in Calgary, in Alberta.</b>", a: ["J'habite à Calgary, en Alberta."], hint: "à + city, en + Alberta", exp: "à before the city, and Alberta starts with a vowel: <span class='fr'>en Alberta</span>." },
    { t: "gaps", q: "Complétez :", text: "Je viens ___ Philippines et j'habite ___ Ottawa.", a: [["des"], ["à"]], hint: "les Philippines / a city", exp: "Gap 1: venir de + les = <span class='fr'>des Philippines</span>. Gap 2: Ottawa is a city: <span class='fr'>à</span>." } ] },
  languages: { label: "Les langues", rule: "Languages are masculine and have no capital letter. After parler, usually no article (je parle anglais); with other verbs, keep it (j'étudie le français).", items: [
    { t: "mc", q: "Which sentence is written correctly?", o: ["Je parle Espagnol.", "Je parle espagnol.", "Je parle l'Espagnol."], a: 1, exp: "No capital letter for languages, and no article after parler." },
    { t: "type", q: "Traduisez : <b>My mother tongue is Hindi.</b>", a: ["Ma langue maternelle est le hindi."], alt: ["Ma langue maternelle est l'hindi."], hint: "ma langue maternelle est le …", exp: "After être, the language keeps its article: <span class='fr'>le hindi</span>. langue is feminine: <span class='fr'>ma langue</span>." },
    { t: "type", q: "Traduisez : <b>I speak a little English.</b>", a: ["Je parle un peu anglais."], alt: ["Je parle un peu l'anglais."], hint: "un peu = a little", exp: "After parler, usually no article: <span class='fr'>Je parle un peu anglais.</span>" },
    { t: "mc", q: "J'étudie ___ français.", o: ["le", "(nothing)", "la"], a: 0, exp: "With verbs other than parler, the language keeps its article, and languages are masculine: <span class='fr'>j'étudie le français</span>." } ] },
  questions: { label: "Poser des questions sur la vie et la famille", rule: "To the examiner, always vous: Vous habitez où ? Vous parlez quelles langues ? Vous avez des enfants ? Then use the answer to ask the next question.", items: [
    { t: "mc", q: "You want to know if he has children. You ask:", o: ["Vous avez des enfants ?", "Vous êtes des enfants ?", "Vous avez enfants ?"], a: 0, exp: "Children are something you have, so avoir, and French needs des: <span class='fr'>Vous avez des enfants ?</span>" },
    { t: "type", q: "Demandez (avec vous) : <b>Do you speak English?</b>", a: ["Vous parlez anglais ?"], alt: ["Parlez-vous anglais ?", "Est-ce que vous parlez anglais ?"], hint: "vous parlez + language", exp: "vous → -ez: <span class='fr'>Vous parlez anglais ?</span> with your voice going up." },
    { t: "type", q: "Demandez (avec vous) : <b>Where do you work?</b>", a: ["Vous travaillez où ?"], alt: ["Où travaillez-vous ?", "Où est-ce que vous travaillez ?", "Où vous travaillez ?"], hint: "vous travaillez + où", exp: "vous → -ez: <span class='fr'>vous travaillez</span>, then <span class='fr'>où</span> (where)." },
    { t: "mc", q: "The examiner says <span class='fr'>J'ai une fille.</span> The best next question:", o: ["Elle a quel âge ?", "Vous avez des enfants ?", "Elle est quel âge ?"], a: 0, exp: "Ask for a new detail. Age uses avoir: <span class='fr'>Elle a quel âge ?</span>" } ] }
};

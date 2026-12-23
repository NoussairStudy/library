/* LinguaSolo – Lesson 2 content
   Markup helpers inside teach HTML: <span class="fr">…</span> = tap-to-hear French.
   <button class="play" data-say="…">…</button> = play a sentence without showing it (dictation, listening). */
const LESSON = {
  id: "tcf-s1-l02",
  course: "French & Exam TCF Canada / TEF Canada",
  number: 2,
  total: 100,
  title: "Parler de sa famille et de son lieu de vie",
  subtitle: "Regular -er verbs, the verb avoir, un / une / des, mon / ma / mes, saying no with ne… pas, cities, countries and languages",
  short: { s1: "Sounds", s2: "-er verbs", s3: "avoir", s4: "Family", s5: "Places & languages", s6: "Listening", s7: "TCF Task 1", s8: "Reading", s9: "Final challenge", hw: "Extra work" },
  canSay: [
    "Say where you live: <span class='fr'>J'habite à Montréal, au Canada.</span>",
    "Say which languages you speak: <span class='fr'>Je parle arabe, anglais et un peu français.</span>",
    "Say what you do every day: <span class='fr'>Je travaille dans un hôpital.</span> <span class='fr'>J'étudie le français.</span>",
    "Present your family: <span class='fr'>J'ai deux frères et une sœur.</span> <span class='fr'>Ma femme s'appelle Lina.</span>",
    "Say no correctly: <span class='fr'>Je n'ai pas d'enfants.</span> <span class='fr'>Je ne parle pas russe.</span>",
    "Say what you like: <span class='fr'>J'aime le sport et la musique.</span>"
  ],
  introHtml: "<p>In Lesson 1 you learned to say who you are. Today you learn to talk about your <b>life</b>: where you live, which languages you speak, what you do and who is in your family. These are exactly the next questions the examiner asks in Task 1, right after your name and your country.</p><p>You also meet the two tools you will use in every French sentence from now on: <b>regular -er verbs</b> (about 9 out of 10 French verbs) and the verb <b>avoir</b>. And for the first time, you train your ear with a real <b>listening</b> dialogue, like in the TCF listening test. The lesson takes about <b>90 minutes</b>, in two halves with a short speaking break, followed by your <b>extra work</b>.</p>",
  aboutHtml: "<h3>Where this lesson fits in the TCF</h3><p>In <b>Speaking Task 1</b> (about 2 minutes, no preparation), the examiner asks about your life. After your name and origin, the next questions are very often: <span class='fr'>Vous habitez où ?</span> <span class='fr'>Vous parlez quelles langues ?</span> <span class='fr'>Vous êtes marié ?</span> <span class='fr'>Vous avez des enfants ?</span> After today you can answer all of them in full sentences.</p><p>In the <b>Listening test</b> (39 questions, 35 minutes), the first questions are short everyday dialogues. You hear them only once. Today's listening stage trains this from the start: listen first, answer, and only then read the transcript.</p>",
  breakHtml: "<p>The first half is done. Stand up, drink some water, and use these 3 minutes to <b>speak</b> out loud.</p><ol><li>Say 3 times, faster each time: <span class='fr'>je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent</span>. Remember: the first three and the last one sound the same.</li><li>Say the verb avoir with the liaisons: <span class='fr'>nous avons, vous avez, ils ont</span>.</li><li>Say the pair that examiners listen for: <span class='fr'>ils sont</span> (they are) and <span class='fr'>ils ont</span> (they have).</li><li>Say one true sentence about you: <span class='fr'>J'habite à …</span> and <span class='fr'>Je parle …</span></li></ol>",
  nextLesson: "Lesson 3 (numbers, dates and the time)",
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
  {
    id: "s1", part: 1, minutes: 12, title: "Sounds: silent verb endings, é and è, and the z of ils ont",
    exam: "In the exam, many students pronounce the <b>-ent</b> of <span class='fr'>ils parlent</span>, saying \"eel parl-<b>ent</b>\". The examiner hears it every time you talk about your parents, your children or your friends. Another very common slip is mixing <span class='fr'>ils sont</span> (they are) and <span class='fr'>ils ont</span> (they have). One sound makes the difference, and it changes the meaning of your sentence.",
    blocks: [
      { t: "teach", html: `
<p>In Lesson 1 you learned the five secrets of French pronunciation. Today we add the sounds you need for verbs and for your family.</p>
<h4>Secret 6: verb endings -e, -es and -ent are silent</h4>
<p>Look at the verb <b>parler</b> (to speak). Four forms are written differently, but they sound <b>exactly the same</b>:</p>
<table><tr><th>Written</th><th>Sounds like</th></tr>
<tr><td><span class="fr">je parle</span></td><td>zhuh parl</td></tr>
<tr><td><span class="fr">tu parles</span></td><td>tu parl</td></tr>
<tr><td><span class="fr">il parle</span></td><td>eel parl</td></tr>
<tr><td><span class="fr">ils parlent</span></td><td>eel parl (the <b>-ent</b> is silent!)</td></tr></table>
<p>Only two forms sound different: <span class="fr">nous parlons</span> (the nasal "ohn" from Lesson 1) and <span class="fr">vous parlez</span> (ending "ay"). The infinitive <span class="fr">parler</span> also ends with "ay".</p>
<div class="mistake"><b>Common mistake:</b> saying \"eel parl-<b>ahn</b>\" or \"parl-<b>ent</b>\" for <span class="fr">ils parlent</span>. In verbs, <b>-ent</b> is never pronounced. (In other words, like <span class="fr">souvent</span> or <span class="fr">comment</span>, it is: that comes later.)</div>
<h4>Secret 7: é and è are two different sounds</h4>
<table><tr><th>Letter</th><th>Sound</th><th>Examples</th></tr>
<tr><td>é (and -er, -ez at the end)</td><td>a short, closed "ay", smile a little</td><td><span class="fr">étudiant</span>, <span class="fr">marié</span>, <span class="fr">parler</span>, <span class="fr">vous parlez</span></td></tr>
<tr><td>è, ê</td><td>an open "eh", like in "bed"</td><td><span class="fr">frère</span>, <span class="fr">mère</span>, <span class="fr">père</span>, <span class="fr">être</span></td></tr>
<tr><td>e (no accent, short word)</td><td>a soft "uh"</td><td><span class="fr">je</span>, <span class="fr">le</span>, <span class="fr">de</span></td></tr></table>
<p>So <span class="fr">le</span> (uh) and <span class="fr">les</span> (lay) sound different. This is how French people hear singular and plural: <span class="fr">le frère</span>, <span class="fr">les frères</span>.</p>
<h4>Secret 8: the z sound after nous, vous, ils, elles</h4>
<p>Before a vowel or a silent h, the s of <b>nous, vous, ils, elles</b> becomes a <b>z</b> (a liaison, Secret 4):</p>
<table><tr><th>Written</th><th>Said</th></tr>
<tr><td><span class="fr">nous habitons</span></td><td>noo-<b>z</b>a-bee-tohn</td></tr>
<tr><td><span class="fr">vous avez</span></td><td>voo-<b>z</b>a-vay</td></tr>
<tr><td><span class="fr">elles aiment</span></td><td>el-<b>z</b>em</td></tr>
<tr><td><span class="fr">ils ont</span></td><td>eel-<b>z</b>ohn (they have)</td></tr>
<tr><td><span class="fr">ils sont</span></td><td>eel <b>s</b>ohn (they are)</td></tr></table>
<div class="tip"><b>The pair to master today:</b> <span class="fr">ils ont</span> with a <b>z</b> = they <b>have</b>. <span class="fr">ils sont</span> with an <b>s</b> = they <b>are</b>. Tap both several times and repeat them out loud.</div>
`},
      { t: "video", key: "pron" },
      { t: "mc", q: "Which three forms sound <b>exactly the same</b>?", o: ["je parle, tu parles, ils parlent", "nous parlons, vous parlez, parler", "tu parles, vous parlez, nous parlons"], a: 0, exp: "The endings -e, -es and -ent are silent. <span class='fr'>je parle</span>, <span class='fr'>tu parles</span>, <span class='fr'>ils parlent</span> all sound like \"parl\"." },
      { t: "mc", q: "How do you say <span class='fr'>ils parlent</span>?", o: ["eel parl", "eel parl-ent", "eel parl-ahn"], a: 0, exp: "The verb ending <b>-ent</b> is always silent: \"eel parl\"." },
      { t: "mc", q: "<span class='fr'>vous parlez</span> ends with the sound…", o: ["\"ay\", like é", "\"ez\", with a z", "nothing, the ending is silent"], a: 0, exp: "-ez at the end of a verb sounds like é: \"voo par-lay\"." },
      { t: "mc", q: "How do you say <span class='fr'>nous habitons</span>?", o: ["noo a-bee-tohn", "noo-za-bee-tohn", "noos ha-bee-tons"], a: 1, exp: "Liaison: the s of nous becomes z before a vowel or silent h. The h of habiter is silent, and -ons is nasal." },
      { t: "mc", q: "Which one means <b>they have</b>?", o: ["ils sont (eel sohn)", "ils ont (eel-zohn)"], a: 1, exp: "<span class='fr'>ils ont</span> = they have, with a z sound. <span class='fr'>ils sont</span> = they are, with an s sound." },
      { t: "mc", q: "You hear: <button class='play' data-say='Ils ont deux enfants.'>Play</button> Which sentence is it?", o: ["Ils sont deux enfants.", "Ils ont deux enfants."], a: 1, exp: "You hear a <b>z</b>: <span class='fr'>Ils ont deux enfants.</span> = They have two children." },
      { t: "mc", q: "You hear: <button class='play' data-say='Ils sont mariés.'>Play</button> Which sentence is it?", o: ["Ils sont mariés.", "Ils ont mariés."], a: 0, exp: "You hear an <b>s</b>: <span class='fr'>Ils sont mariés.</span> = They are married. (\"Ils ont mariés\" is not a correct sentence.)" },
      { t: "mc", q: "In <span class='fr'>frère</span>, the è sounds like…", o: ["\"eh\", like in \"bed\"", "\"ay\", like é", "it is silent"], a: 0, exp: "è (and ê) is an open \"eh\": <span class='fr'>frère</span>, <span class='fr'>mère</span>, <span class='fr'>père</span>." },
      { t: "mc", q: "Which word sounds like \"lay\"?", o: ["le", "les", "la"], a: 1, exp: "<span class='fr'>les</span> (plural) = \"lay\". <span class='fr'>le</span> = \"luh\". This difference tells the listener if you mean one or more." },
      { t: "mc", q: "How many \"ay\" sounds do you hear in <span class='fr'>étudier</span>?", o: ["one", "two", "three"], a: 1, exp: "<b>é</b>-tu-di-<b>er</b>: the é at the start and the -er at the end both sound \"ay\"." },
      { t: "mc", q: "How do you say <span class='fr'>elles aiment</span>?", o: ["el-zem", "el em", "el-zem-ent"], a: 0, exp: "Liaison z (elles + vowel) and the -ent of aiment is silent: \"el-zem\"." },
      { t: "mc", q: "Which form ends with a sound that is <b>different</b> from the others?", o: ["je travaille", "tu travailles", "nous travaillons", "elles travaillent"], a: 2, exp: "<span class='fr'>nous travaillons</span> ends with the nasal \"ohn\". The three others sound the same: \"tra-vaï\"." },
      { t: "mc", q: "In <span class='fr'>j'habite</span>, is the h pronounced?", o: ["Yes, like English h", "No, it is silent"], a: 1, exp: "The French h is silent (Lesson 1). That is also why je becomes j' before habite: <span class='fr'>j'habite</span> = \"zha-beet\"." }
    ]
  },
  /* ===================== STAGE 2: -ER VERBS ===================== */
  {
    id: "s2", part: 1, minutes: 15, title: "Regular -er verbs: j'habite, je parle, je travaille",
    exam: "To talk about your life in Task 1, you need verbs: where you live, what you speak, where you work. English speakers often translate \"I am working\" word for word and say <i>je suis travaille</i>. In French there is only one present tense: <span class='fr'>je travaille</span> = I work AND I am working. Never put <span class='fr'>je suis</span> in front of another verb.",
    blocks: [
      { t: "teach", html: `
<p>About 9 out of 10 French verbs end in <b>-er</b>, and they all follow the same pattern. Learn one, and you know thousands.</p>
<h4>How it works</h4>
<p>Take the verb, remove <b>-er</b>, and add the ending for each person: <b>parler</b> → <b>parl</b> + ending.</p>
<table><tr><th>Person</th><th>Ending</th><th>parler (to speak)</th><th>habiter (to live)</th></tr>
<tr><td>je / j'</td><td>-e</td><td><span class="fr">je parle</span></td><td><span class="fr">j'habite</span></td></tr>
<tr><td>tu</td><td>-es</td><td><span class="fr">tu parles</span></td><td><span class="fr">tu habites</span></td></tr>
<tr><td>il / elle / on</td><td>-e</td><td><span class="fr">elle parle</span></td><td><span class="fr">il habite</span></td></tr>
<tr><td>nous</td><td>-ons</td><td><span class="fr">nous parlons</span></td><td><span class="fr">nous habitons</span></td></tr>
<tr><td>vous</td><td>-ez</td><td><span class="fr">vous parlez</span></td><td><span class="fr">vous habitez</span></td></tr>
<tr><td>ils / elles</td><td>-ent</td><td><span class="fr">ils parlent</span></td><td><span class="fr">elles habitent</span></td></tr></table>
<h4>Your verbs for today</h4>
<p><span class="fr">parler</span> (to speak), <span class="fr">habiter</span> (to live), <span class="fr">travailler</span> (to work), <span class="fr">étudier</span> (to study), <span class="fr">aimer</span> (to like, to love), <span class="fr">adorer</span> (to love, to adore), <span class="fr">détester</span> (to hate), <span class="fr">regarder</span> (to watch), <span class="fr">écouter</span> (to listen to), <span class="fr">chercher</span> (to look for).</p>
<h4>je becomes j'</h4>
<p>Before a vowel or a silent h, <b>je</b> becomes <b>j'</b> (elision, Lesson 1): <span class="fr">j'habite</span>, <span class="fr">j'aime</span>, <span class="fr">j'étudie</span>, <span class="fr">j'écoute</span>, <span class="fr">j'adore</span>.</p>
<h4>on = we (in everyday French)</h4>
<p>French people often say <b>on</b> instead of nous. It uses the same form as il: <span class="fr">on habite à Montréal</span> = <span class="fr">nous habitons à Montréal</span>. Both are correct in the exam.</p>
<h4>aimer + le, la, l', les</h4>
<p>After <b>aimer, adorer, détester</b>, French always puts <b>le</b> (masculine), <b>la</b> (feminine), <b>l'</b> (before a vowel) or <b>les</b> (plural) in front of the thing: <span class="fr">J'aime le sport.</span> <span class="fr">J'adore la musique.</span> <span class="fr">Je déteste l'hiver.</span> In English you say "I like sport" without "the", but French needs it.</p>
<h4>Simple questions</h4>
<p>As in Lesson 1, say the sentence with your voice going up: <span class="fr">Vous habitez à Montréal ?</span> <span class="fr">Tu parles anglais ?</span></p>
<div class="mistake"><b>Common mistakes:</b><br>✗ <i>Je habite</i> → ✓ <span class="fr">J'habite</span> (elision before h)<br>✗ <i>Je suis travaille</i> (I am working) → ✓ <span class="fr">Je travaille.</span><br>✗ <i>J'aime sport</i> → ✓ <span class="fr">J'aime le sport.</span><br>✗ <i>ils travaill-ent</i> (pronounced) → ✓ <span class="fr">ils travaillent</span> (-ent silent)</div>
`},
      { t: "video", key: "er" },
      { t: "mc", q: "je ___ (parler)", o: ["parle", "parles", "parlez"], a: 0, exp: "je → -e: <span class='fr'>je parle</span>." },
      { t: "mc", q: "nous ___ (habiter) à Ottawa.", o: ["habitez", "habitons", "habitent"], a: 1, exp: "nous → -ons: <span class='fr'>nous habitons</span> (with the liaison z)." },
      { t: "mc", q: "Vous ___ français ?", o: ["parles", "parlent", "parlez"], a: 2, exp: "vous → -ez: <span class='fr'>Vous parlez français ?</span>" },
      { t: "mc", q: "Ils ___ (aimer) le café.", o: ["aime", "aiment", "aimons"], a: 1, exp: "ils → -ent (silent): <span class='fr'>Ils aiment le café.</span>" },
      { t: "mc", q: "How do you say <b>I am working in Toronto</b>?", o: ["Je suis travaille à Toronto.", "Je travaille à Toronto.", "Je travailler à Toronto."], a: 1, exp: "French has one present tense: <span class='fr'>je travaille</span> = I work / I am working. No <i>suis</i> before another verb." },
      { t: "mc", q: "<span class='fr'>On parle français.</span> means…", o: ["We speak French. (everyday French)", "They speak French.", "One speaks French. (only in books)"], a: 0, exp: "In everyday French, <b>on</b> = we. Same verb form as il/elle." },
      { t: "mc", q: "Which sentence is correct?", o: ["Je aime le sport.", "J'aime sport.", "J'aime le sport."], a: 2, exp: "Elision (<b>j'</b>aime) and the article after aimer (<b>le</b> sport)." },
      { t: "gaps", q: "Complete with habiter and travailler:", text: "J'___ à Lyon et je ___ dans une banque.", a: [["habite"], ["travaille"]], hint: "je → -e", exp: "<span class='fr'>J'habite à Lyon et je travaille dans une banque.</span>" },
      { t: "gaps", q: "Complete with parler and étudier:", text: "— Tu ___ anglais ?\n— Oui, et j'___ le français.", a: [["parles"], ["étudie"]], hint: "tu → -es / j' → -e", exp: "<span class='fr'>Tu parles anglais ? Oui, et j'étudie le français.</span>" },
      { t: "gaps", q: "Complete with habiter:", text: "Nous ___ à Ottawa et vous ___ à Québec.", a: [["habitons"], ["habitez"]], hint: "nous → -ons / vous → -ez", exp: "<span class='fr'>Nous habitons à Ottawa et vous habitez à Québec.</span>" },
      { t: "gaps", q: "Complete with étudier and adorer:", text: "Elle ___ le français et elle ___ la musique.", a: [["étudie"], ["adore"]], hint: "elle → -e", exp: "<span class='fr'>Elle étudie le français et elle adore la musique.</span>" },
      { t: "type", q: "Translate: <b>I live in Montréal.</b>", a: ["J'habite à Montréal."], alt: ["Moi, j'habite à Montréal."], hint: "j'… à …", exp: "<span class='fr'>J'habite à Montréal.</span> Remember: j' before the silent h, and <b>à</b> before a city." },
      { t: "type", q: "Translate: <b>We speak French.</b>", a: ["Nous parlons français."], alt: ["On parle français."], hint: "nous … -ons", exp: "<span class='fr'>Nous parlons français.</span> or, in everyday French, <span class='fr'>On parle français.</span>" },
      { t: "type", q: "Translate: <b>They (men) work in Paris.</b>", a: ["Ils travaillent à Paris."], hint: "ils … -ent", exp: "<span class='fr'>Ils travaillent à Paris.</span> The -ent is written but not pronounced." },
      { t: "type", q: "Translate (polite question): <b>Do you speak English?</b>", a: ["Vous parlez anglais ?"], alt: ["Parlez-vous anglais ?", "Est-ce que vous parlez anglais ?"], hint: "Vous … ? with your voice going up", exp: "<span class='fr'>Vous parlez anglais ?</span> Languages have no capital letter in French." },
      { t: "order", q: "Build: <b>I study French and I love music.</b>", w: ["J'étudie", "le", "français", "et", "j'adore", "la", "musique."], exp: "<span class='fr'>J'étudie le français et j'adore la musique.</span> After adorer: la musique." },
      { t: "order", q: "Build: <b>We live in Québec and we speak French.</b>", w: ["Nous", "habitons", "à", "Québec", "et", "nous", "parlons", "français."], exp: "<span class='fr'>Nous habitons à Québec et nous parlons français.</span> Here Québec is the city, so <b>à</b>." },
      { t: "order", q: "Build (to a friend): <b>Do you work in a hospital?</b>", w: ["Tu", "travailles", "dans", "un", "hôpital ?"], exp: "<span class='fr'>Tu travailles dans un hôpital ?</span> <span class='fr'>dans</span> = in (inside a place)." }
    ]
  },
  /* ===================== STAGE 3: AVOIR + UN / UNE / DES ===================== */
  {
    id: "s3", part: 1, minutes: 15, title: "The verb avoir (to have) and un, une, des",
    exam: "When the examiner asks <span class='fr'>Vous avez des enfants ?</span>, a frequent answer is <i>Oui, ils sont deux enfants</i>, which mixes être and avoir. The correct answer is <span class='fr'>Oui, j'ai deux enfants.</span> Also, French never leaves a noun alone: <i>J'ai frère</i> is wrong, you need <span class='fr'>J'ai un frère.</span> Small words like un, une, des are exactly what the examiner checks for accuracy.",
    blocks: [
      { t: "teach", html: `
<p><b>avoir</b> = to have. With être, it is the most important verb in French. You already know <span class="fr">j'ai vingt ans</span> from Lesson 1.</p>
<table><tr><th>French</th><th>Pronunciation</th><th>English</th></tr>
<tr><td><span class="fr">j'ai</span></td><td>zhay</td><td>I have</td></tr>
<tr><td><span class="fr">tu as</span></td><td>tu a</td><td>you have (friend)</td></tr>
<tr><td><span class="fr">il a / elle a / on a</span></td><td>eel a / el a / ohn-na</td><td>he / she has, we have</td></tr>
<tr><td><span class="fr">nous avons</span></td><td>noo-za-vohn</td><td>we have</td></tr>
<tr><td><span class="fr">vous avez</span></td><td>voo-za-vay</td><td>you have (polite / plural)</td></tr>
<tr><td><span class="fr">ils ont / elles ont</span></td><td>eel-zohn / el-zohn</td><td>they have</td></tr></table>
<p>Compare with être: <span class="fr">ils sont</span> (they are, s sound) and <span class="fr">ils ont</span> (they have, z sound).</p>
<h4>Every noun is masculine or feminine</h4>
<p>In French, every noun has a gender, even things. The small word in front tells you which one:</p>
<table><tr><th></th><th>Masculine</th><th>Feminine</th><th>Plural (both)</th></tr>
<tr><td>a / an / some</td><td><span class="fr">un frère</span></td><td><span class="fr">une sœur</span></td><td><span class="fr">des enfants</span></td></tr>
<tr><td>the</td><td><span class="fr">le frère</span></td><td><span class="fr">la sœur</span></td><td><span class="fr">les enfants</span></td></tr></table>
<p><b>des</b> = "some", but English often says nothing: <span class="fr">J'ai des amis à Paris.</span> = I have friends in Paris. In French you cannot drop it.</p>
<p><b>Plural:</b> add a silent <b>-s</b>: <span class="fr">un frère, deux frères</span>. Before a vowel, des links with a z: <span class="fr">des enfants</span> (day-<b>z</b>ahn-fahn).</p>
<h4>Useful nouns for today</h4>
<p><span class="fr">un enfant</span> (a child), <span class="fr">un ami / une amie</span> (a friend), <span class="fr">un appartement</span> (a flat), <span class="fr">une maison</span> (a house), <span class="fr">une voiture</span> (a car), <span class="fr">un chat</span> (a cat), <span class="fr">un chien</span> (a dog), <span class="fr">un travail</span> (a job), <span class="fr">une entreprise</span> (a company), <span class="fr">un hôpital</span> (a hospital), <span class="fr">une école</span> (a school).</p>
<div class="tip"><b>Learning tip:</b> always learn a new noun <b>with</b> un or une: not "voiture" but <span class="fr">une voiture</span>. That way you learn its gender at the same time.</div>
<div class="mistake"><b>Common mistakes:</b><br>✗ <i>Ils sont deux enfants</i> → ✓ <span class="fr">Ils ont deux enfants.</span><br>✗ <i>J'ai frère</i> → ✓ <span class="fr">J'ai un frère.</span><br>✗ <i>J'ai amis</i> → ✓ <span class="fr">J'ai des amis.</span><br>✗ <i>Je suis trente ans</i> → ✓ <span class="fr">J'ai trente ans.</span></div>
`},
      { t: "video", key: "avoir" },
      { t: "mc", q: "nous ___ une maison.", o: ["avez", "avons", "ont"], a: 1, exp: "<span class='fr'>nous avons</span> (noo-za-vohn)." },
      { t: "mc", q: "Tu ___ une voiture ?", o: ["as", "a", "es"], a: 0, exp: "<span class='fr'>tu as</span>. Careful: <span class='fr'>tu es</span> = you are." },
      { t: "mc", q: "<b>They have two children.</b>", o: ["Ils sont deux enfants.", "Ils ont deux enfants.", "Ils a deux enfants."], a: 1, exp: "have = avoir: <span class='fr'>Ils ont deux enfants.</span> (eel-zohn)" },
      { t: "mc", q: "___ sœur", o: ["un", "une", "des"], a: 1, exp: "sœur (sister) is feminine: <span class='fr'>une sœur</span>." },
      { t: "mc", q: "___ enfants", o: ["un", "une", "des"], a: 2, exp: "Plural: <span class='fr'>des enfants</span>, with the liaison z." },
      { t: "mc", q: "___ appartement", o: ["un", "une"], a: 0, exp: "<span class='fr'>un appartement</span> is masculine (liaison: uh-na-par-tuh-mahn)." },
      { t: "mc", q: "<span class='fr'>J'ai des amis à Toronto.</span> means…", o: ["I have friends in Toronto.", "I have the friends in Toronto.", "I have two friends in Toronto."], a: 0, exp: "des = some, often not translated in English." },
      { t: "mc", q: "How do you say <span class='fr'>des enfants</span>?", o: ["day-zahn-fahn", "day ahn-fahn", "dess ahn-fahn"], a: 0, exp: "Liaison: the s of des becomes z before the vowel." },
      { t: "gaps", q: "Complete with avoir:", text: "J'___ un frère et il ___ deux enfants.", a: [["ai"], ["a"]], hint: "j'… / il …", exp: "<span class='fr'>J'ai un frère et il a deux enfants.</span>" },
      { t: "gaps", q: "Complete with avoir:", text: "— Vous ___ des enfants ?\n— Oui, nous ___ une fille.", a: [["avez"], ["avons"]], hint: "vous … / nous …", exp: "<span class='fr'>Vous avez des enfants ? Oui, nous avons une fille.</span>" },
      { t: "gaps", q: "Complete with un, une or des:", text: "Elle a ___ chat et ___ chiens.", a: [["un"], ["des"]], hint: "chat is masculine; chiens is plural", exp: "<span class='fr'>Elle a un chat et des chiens.</span>" },
      { t: "gaps", q: "Complete with être or avoir:", text: "Ils ___ mariés et ils ___ une maison à Laval.", a: [["sont"], ["ont"]], hint: "they are … / they have …", exp: "<span class='fr'>Ils sont mariés et ils ont une maison à Laval.</span> The pair of the day: sont (s) / ont (z)." },
      { t: "type", q: "Translate: <b>I have a sister.</b>", a: ["J'ai une sœur."], alt: ["J'ai une soeur."], hint: "sœur is feminine", exp: "<span class='fr'>J'ai une sœur.</span> On a keyboard without œ, \"soeur\" is accepted." },
      { t: "type", q: "Translate: <b>She has two brothers.</b>", a: ["Elle a deux frères."], hint: "elle a … + plural -s", exp: "<span class='fr'>Elle a deux frères.</span> The plural s is silent." },
      { t: "type", q: "Translate (polite question): <b>Do you have children?</b>", a: ["Vous avez des enfants ?"], alt: ["Avez-vous des enfants ?", "Est-ce que vous avez des enfants ?"], hint: "vous avez + des …", exp: "<span class='fr'>Vous avez des enfants ?</span> One of the most common Task 1 questions." },
      { t: "order", q: "Build: <b>We have a house and a car.</b>", w: ["Nous", "avons", "une", "maison", "et", "une", "voiture."], exp: "<span class='fr'>Nous avons une maison et une voiture.</span> maison and voiture are both feminine." },
      { t: "order", q: "Build: <b>They are married and they have a son.</b>", w: ["Ils", "sont", "mariés", "et", "ils", "ont", "un", "fils."], exp: "être for the situation (<span class='fr'>ils sont mariés</span>), avoir for what they have (<span class='fr'>ils ont un fils</span>)." }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Speaking break (3 minutes)", isBreak: true },
  /* ===================== STAGE 4: FAMILY, POSSESSIVES, NEGATION ===================== */
  {
    id: "s4", part: 2, minutes: 15, title: "Your family: mon, ma, mes and saying no with ne… pas",
    exam: "<span class='fr'>Parlez-moi de votre famille.</span> (Tell me about your family.) is one of the classic Task 1 requests. Two details show the examiner your level: the right possessive (<span class='fr'>ma femme</span>, <span class='fr'>mes parents</span>) and a correct negative. If you have no children, say <span class='fr'>Je n'ai pas d'enfants</span>, not <i>je n'ai pas des enfants</i>. And a negative answer is still a full answer: add one more detail.",
    blocks: [
      { t: "teach", html: `
<h4>The family</h4>
<table><tr><th>Masculine</th><th>Feminine</th><th>English</th></tr>
<tr><td><span class="fr">le père</span></td><td><span class="fr">la mère</span></td><td>father / mother</td></tr>
<tr><td colspan="2"><span class="fr">les parents</span></td><td>parents</td></tr>
<tr><td><span class="fr">le frère</span></td><td><span class="fr">la sœur</span></td><td>brother / sister</td></tr>
<tr><td><span class="fr">le fils</span></td><td><span class="fr">la fille</span></td><td>son / daughter (fille also = girl)</td></tr>
<tr><td><span class="fr">le mari</span></td><td><span class="fr">la femme</span></td><td>husband / wife (femme also = woman)</td></tr>
<tr><td><span class="fr">le grand-père</span></td><td><span class="fr">la grand-mère</span></td><td>grandfather / grandmother</td></tr>
<tr><td><span class="fr">l'oncle</span></td><td><span class="fr">la tante</span></td><td>uncle / aunt</td></tr>
<tr><td><span class="fr">le cousin</span></td><td><span class="fr">la cousine</span></td><td>cousin</td></tr></table>
<p>Your situation: <span class="fr">marié / mariée</span> (married), <span class="fr">célibataire</span> (single, same for men and women), <span class="fr">divorcé / divorcée</span> (divorced).</p>
<div class="tip"><b>Sound tips:</b> <span class="fr">fils</span> sounds like "fees" (the l is silent, the s is heard). <span class="fr">femme</span> sounds like "fam". <span class="fr">fille</span> sounds like "fee-y".</div>
<h4>my, your, his, her: mon, ma, mes…</h4>
<table><tr><th></th><th>before a masculine word</th><th>before a feminine word</th><th>before a plural word</th></tr>
<tr><td>my</td><td><span class="fr">mon frère</span></td><td><span class="fr">ma sœur</span></td><td><span class="fr">mes parents</span></td></tr>
<tr><td>your (tu)</td><td><span class="fr">ton frère</span></td><td><span class="fr">ta sœur</span></td><td><span class="fr">tes parents</span></td></tr>
<tr><td>his / her</td><td><span class="fr">son frère</span></td><td><span class="fr">sa sœur</span></td><td><span class="fr">ses parents</span></td></tr>
<tr><td>your (vous)</td><td colspan="2"><span class="fr">votre frère, votre sœur</span></td><td><span class="fr">vos parents</span></td></tr>
<tr class="dim"><td>our</td><td colspan="2"><span class="fr">notre frère, notre sœur</span></td><td><span class="fr">nos parents</span></td></tr></table>
<p><b>The key rule:</b> the possessive agrees with the <b>person or thing you talk about</b>, not with the owner. <span class="fr">son mari</span> = her husband (mari is masculine). <span class="fr">sa femme</span> = his wife (femme is feminine). So <b>son</b> can mean his or her.</p>
<p><b>Before a vowel</b>, use mon / ton / son even for a feminine word, because it is easier to say: <span class="fr">mon amie</span>, <span class="fr">ton école</span>.</p>
<h4>Saying no: ne … pas</h4>
<p>Put <b>ne</b> before the verb and <b>pas</b> after it: <span class="fr">Je parle russe.</span> → <span class="fr">Je ne parle pas russe.</span> Before a vowel or silent h, ne becomes <b>n'</b>: <span class="fr">Je n'habite pas à Paris.</span> <span class="fr">Je ne suis pas marié.</span></p>
<p><b>After a negative, un / une / des become de (d')</b>:</p>
<table><tr><th>Yes</th><th>No</th></tr>
<tr><td><span class="fr">J'ai un frère.</span></td><td><span class="fr">Je n'ai pas de frère.</span></td></tr>
<tr><td><span class="fr">J'ai une voiture.</span></td><td><span class="fr">Je n'ai pas de voiture.</span></td></tr>
<tr><td><span class="fr">J'ai des enfants.</span></td><td><span class="fr">Je n'ai pas d'enfants.</span></td></tr></table>
<div class="mistake"><b>Common mistakes:</b><br>✗ <i>Je n'ai pas des enfants</i> → ✓ <span class="fr">Je n'ai pas d'enfants.</span><br>✗ <i>ma amie</i> → ✓ <span class="fr">mon amie</span><br>✗ <i>sa mari</i> (because she is a woman) → ✓ <span class="fr">son mari</span><br>✗ <i>Je parle pas</i> (spoken, informal) → ✓ in the exam: <span class="fr">Je ne parle pas.</span></div>
`},
      { t: "video", key: "family" },
      { t: "mc", q: "___ mère (my mother)", o: ["mon", "ma", "mes"], a: 1, exp: "mère is feminine: <span class='fr'>ma mère</span>." },
      { t: "mc", q: "___ parents (my parents)", o: ["mon", "ma", "mes"], a: 2, exp: "Plural: <span class='fr'>mes parents</span>." },
      { t: "mc", q: "Leila talks about her brother. She says: \"Karim, c'est ___ frère.\" Then you say about Leila: \"Karim est ___ frère.\"", o: ["mon … sa", "mon … son", "ma … son"], a: 1, exp: "frère is masculine, so <span class='fr'>mon frère</span> and <span class='fr'>son frère</span>, even when the owner is a woman." },
      { t: "mc", q: "___ amie Sophie (my friend Sophie)", o: ["ma", "mon", "mes"], a: 1, exp: "Before a vowel, mon is used even for a feminine word: <span class='fr'>mon amie</span>." },
      { t: "mc", q: "The examiner says <span class='fr'>Parlez-moi de votre famille.</span> This means…", o: ["Tell me about your family.", "Is your family here?", "Where does your family live?"], a: 0, exp: "<span class='fr'>Parlez-moi de…</span> = Tell me about… / Talk to me about…" },
      { t: "mc", q: "How do you say <span class='fr'>fils</span> (son)?", o: ["\"fees\"", "\"feel\"", "\"fils\" like in English"], a: 0, exp: "The l is silent and the s is pronounced: \"fees\"." },
      { t: "mc", q: "Je n'ai pas ___ enfants.", o: ["des", "d'", "les"], a: 1, exp: "After a negative, des becomes de, and d' before a vowel: <span class='fr'>Je n'ai pas d'enfants.</span>" },
      { t: "mc", q: "What is the negative of <span class='fr'>Je parle chinois</span>?", o: ["Je ne parle pas chinois.", "Je parle ne pas chinois.", "Je pas parle chinois."], a: 0, exp: "ne before the verb, pas after it: <span class='fr'>Je ne parle pas chinois.</span>" },
      { t: "mc", q: "<span class='fr'>célibataire</span> means…", o: ["single", "married", "divorced"], a: 0, exp: "<span class='fr'>Je suis célibataire.</span> = I am single. Same form for men and women." },
      { t: "gaps", q: "Complete with my:", text: "___ père s'appelle Ali et ___ mère s'appelle Samira.", a: [["Mon", "mon"], ["ma"]], hint: "père is masculine, mère is feminine", exp: "<span class='fr'>Mon père s'appelle Ali et ma mère s'appelle Samira.</span>" },
      { t: "gaps", q: "Complete with your (tu):", text: "Ton frère et ___ sœurs habitent à Toronto ?", a: [["tes"]], hint: "sœurs is plural", exp: "<span class='fr'>Ton frère et tes sœurs habitent à Toronto ?</span>" },
      { t: "gaps", q: "Make it negative:", text: "Je ___ suis ___ marié.", a: [["ne"], ["pas"]], hint: "ne … pas around the verb", exp: "<span class='fr'>Je ne suis pas marié.</span> suis starts with a consonant, so ne stays ne." },
      { t: "gaps", q: "Complete:", text: "Elle n'a pas ___ voiture.", a: [["de"]], hint: "une becomes … after a negative", exp: "<span class='fr'>Elle n'a pas de voiture.</span>" },
      { t: "type", q: "Translate: <b>I don't have children.</b>", a: ["Je n'ai pas d'enfants."], alt: ["Je n'ai pas d'enfant.", "Moi, je n'ai pas d'enfants."], hint: "je n'ai pas d'…", exp: "<span class='fr'>Je n'ai pas d'enfants.</span> n' before ai, d' before enfants." },
      { t: "type", q: "Translate: <b>My wife doesn't speak English.</b>", a: ["Ma femme ne parle pas anglais."], hint: "ma femme ne … pas …", exp: "<span class='fr'>Ma femme ne parle pas anglais.</span>" },
      { t: "type", q: "Translate: <b>Her husband is Canadian.</b>", a: ["Son mari est canadien."], hint: "mari is masculine", exp: "<span class='fr'>Son mari est canadien.</span> son, because mari is masculine. Nationalities have no capital letter." },
      { t: "order", q: "Build: <b>My parents live in Rabat.</b>", w: ["Mes", "parents", "habitent", "à", "Rabat."], exp: "<span class='fr'>Mes parents habitent à Rabat.</span> habitent: -ent is silent." },
      { t: "order", q: "Build: <b>I am not married and I don't have children.</b>", w: ["Je", "ne", "suis", "pas", "marié", "et", "je", "n'ai", "pas", "d'enfants."], exp: "<span class='fr'>Je ne suis pas marié et je n'ai pas d'enfants.</span>" }
    ]
  },
  /* ===================== STAGE 5: PLACES AND LANGUAGES ===================== */
  {
    id: "s5", part: 2, minutes: 13, title: "Where you live and the languages you speak: à, en, au, aux",
    exam: "In Task 1 you will be asked <span class='fr'>Vous habitez où ?</span> and <span class='fr'>Vous parlez quelles langues ?</span> The small word before the country is the classic trap: <span class='fr'>au Canada</span>, but <span class='fr'>en France</span> and <span class='fr'>aux États-Unis</span>. Getting it right in such a simple answer shows the examiner that your basics are solid.",
    blocks: [
      { t: "teach", html: `
<h4>Cities: à</h4>
<p>Before a city, always <b>à</b>: <span class="fr">J'habite à Toronto.</span> <span class="fr">Elle travaille à Paris.</span></p>
<h4>Countries: en, au, aux</h4>
<table><tr><th>The country is…</th><th>Use</th><th>Examples</th></tr>
<tr><td>feminine (most countries ending in -e)</td><td><b>en</b></td><td><span class="fr">en France</span>, <span class="fr">en Algérie</span>, <span class="fr">en Tunisie</span>, <span class="fr">en Inde</span>, <span class="fr">en Russie</span>, <span class="fr">en Chine</span></td></tr>
<tr><td>masculine, starting with a vowel</td><td><b>en</b></td><td><span class="fr">en Iran</span>, <span class="fr">en Ontario</span></td></tr>
<tr><td>masculine</td><td><b>au</b></td><td><span class="fr">au Canada</span>, <span class="fr">au Maroc</span>, <span class="fr">au Liban</span>, <span class="fr">au Sénégal</span>, <span class="fr">au Mexique</span>, <span class="fr">au Québec</span></td></tr>
<tr><td>plural</td><td><b>aux</b></td><td><span class="fr">aux États-Unis</span>, <span class="fr">aux Philippines</span></td></tr></table>
<p>Canadian provinces work the same way: <span class="fr">au Québec</span>, <span class="fr">au Manitoba</span>, <span class="fr">en Ontario</span>, <span class="fr">en Alberta</span>, <span class="fr">en Colombie-Britannique</span>, <span class="fr">en Nouvelle-Écosse</span>.</p>
<h4>Coming from and living in</h4>
<p>You learned <b>venir de</b> in Lesson 1. Here are both together:</p>
<table><tr><th>Country</th><th>I come from…</th><th>I live in…</th></tr>
<tr><td>le Maroc</td><td><span class="fr">Je viens du Maroc.</span></td><td><span class="fr">J'habite au Maroc.</span></td></tr>
<tr><td>la France</td><td><span class="fr">Je viens de France.</span></td><td><span class="fr">J'habite en France.</span></td></tr>
<tr><td>l'Iran</td><td><span class="fr">Je viens d'Iran.</span></td><td><span class="fr">J'habite en Iran.</span></td></tr>
<tr><td>les États-Unis</td><td><span class="fr">Je viens des États-Unis.</span></td><td><span class="fr">J'habite aux États-Unis.</span></td></tr></table>
<p>To give both city and country: <span class="fr">J'habite à Calgary, en Alberta.</span> <span class="fr">J'habite à Casablanca, au Maroc.</span></p>
<h4>Languages</h4>
<p>Languages are masculine and have <b>no capital letter</b>: <span class="fr">le français</span>, <span class="fr">l'anglais</span>, <span class="fr">l'arabe</span>, <span class="fr">l'espagnol</span>, <span class="fr">le russe</span>, <span class="fr">le chinois</span>, <span class="fr">le persan</span>, <span class="fr">l'ourdou</span>, <span class="fr">le portugais</span>, <span class="fr">le turc</span>.</p>
<p>After <b>parler</b>, we usually drop the article: <span class="fr">Je parle anglais.</span> With other verbs, keep it: <span class="fr">J'étudie le français.</span> <span class="fr">J'aime l'espagnol.</span></p>
<p>How well? <span class="fr">Je parle bien anglais.</span> (well) <span class="fr">Je parle un peu français.</span> (a little) <span class="fr">Ma langue maternelle est l'arabe.</span> (My mother tongue is Arabic.)</p>
<div class="mistake"><b>Common mistakes:</b><br>✗ <i>J'habite en Canada</i> → ✓ <span class="fr">J'habite au Canada.</span><br>✗ <i>J'habite dans Toronto</i> → ✓ <span class="fr">J'habite à Toronto.</span><br>✗ <i>Je parle Anglais</i> (capital) → ✓ <span class="fr">Je parle anglais.</span></div>
`},
      { t: "video", key: "places" },
      { t: "mc", q: "J'habite ___ Toronto.", o: ["à", "en", "au"], a: 0, exp: "City → <b>à</b>: <span class='fr'>J'habite à Toronto.</span>" },
      { t: "mc", q: "J'habite ___ Canada.", o: ["en", "au", "à"], a: 1, exp: "le Canada is masculine → <span class='fr'>au Canada</span>." },
      { t: "mc", q: "Elle travaille ___ France.", o: ["en", "au", "aux"], a: 0, exp: "la France is feminine → <span class='fr'>en France</span>." },
      { t: "mc", q: "Ils habitent ___ États-Unis.", o: ["en", "au", "aux"], a: 2, exp: "les États-Unis is plural → <span class='fr'>aux États-Unis</span> (with a liaison z)." },
      { t: "mc", q: "Mes parents habitent ___ Iran.", o: ["au", "en", "à"], a: 1, exp: "l'Iran is masculine, but it starts with a vowel → <span class='fr'>en Iran</span>." },
      { t: "mc", q: "Nous habitons ___ Ontario.", o: ["au", "en", "à"], a: 1, exp: "Ontario starts with a vowel → <span class='fr'>en Ontario</span>." },
      { t: "mc", q: "J'habite à Montréal, ___ Québec. (the province)", o: ["au", "en", "à"], a: 0, exp: "The province le Québec is masculine → <span class='fr'>au Québec</span>. For Québec City, use à: <span class='fr'>à Québec</span>." },
      { t: "mc", q: "Which sentence is written correctly?", o: ["Je parle Anglais et Arabe.", "Je parle anglais et arabe.", "Je parle l'Anglais et l'Arabe."], a: 1, exp: "No capital letters for languages, and usually no article after parler." },
      { t: "gaps", q: "Complete with du, de, au, en or à:", text: "Je viens ___ Maroc, mais j'habite ___ Canada, ___ Montréal.", a: [["du"], ["au"], ["à"]], hint: "come from le Maroc / live in le Canada / city", exp: "<span class='fr'>Je viens du Maroc, mais j'habite au Canada, à Montréal.</span>" },
      { t: "gaps", q: "Complete:", text: "Elle vient ___ Inde et elle habite ___ Alberta.", a: [["d'"], ["en"]], hint: "l'Inde starts with a vowel / Alberta starts with a vowel", exp: "<span class='fr'>Elle vient d'Inde et elle habite en Alberta.</span>" },
      { t: "type", q: "Translate: <b>I live in Montréal, in Québec.</b>", a: ["J'habite à Montréal, au Québec."], hint: "à + city, au + le Québec", exp: "<span class='fr'>J'habite à Montréal, au Québec.</span>" },
      { t: "type", q: "Translate: <b>They speak Spanish and a little French.</b>", a: ["Ils parlent espagnol et un peu français."], alt: ["Elles parlent espagnol et un peu français.", "Ils parlent espagnol et un peu le français."], hint: "un peu = a little", exp: "<span class='fr'>Ils parlent espagnol et un peu français.</span>" },
      { t: "type", q: "Translate: <b>We live in the United States.</b>", a: ["Nous habitons aux États-Unis."], alt: ["On habite aux États-Unis.", "Nous habitons aux Etats-Unis."], hint: "les États-Unis → aux", exp: "<span class='fr'>Nous habitons aux États-Unis.</span>" },
      { t: "order", q: "Build: <b>My mother tongue is Russian, but I speak English well.</b>", w: ["Ma", "langue", "maternelle", "est", "le", "russe,", "mais", "je", "parle", "bien", "anglais."], exp: "<span class='fr'>Ma langue maternelle est le russe, mais je parle bien anglais.</span>" }
    ]
  },
  /* ===================== STAGE 6: LISTENING ===================== */
  {
    id: "s6", part: 2, minutes: 10, title: "Listening: a new student at the language school",
    exam: "In the TCF listening test you hear each recording <b>only once</b>, and the first documents are short everyday dialogues like this one. Train the exam habit from today: read the questions first, then listen and answer. Here you may listen again, but try to answer after one or two listens before you open the transcript.",
    blocks: [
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
          { who: "Omar", v: "m", fr: "Non, je ne travaille pas. J'étudie le français pour le TCF." },
          { who: "La secrétaire", v: "f", fr: "Très bien. Bienvenue, monsieur Benali !" }
        ] },
      { t: "mc", q: "Where does Omar come from?", o: ["Algeria", "Morocco", "Canada"], a: 0, exp: "<span class='fr'>Je viens d'Algérie.</span>" },
      { t: "mc", q: "Where does Omar live?", o: ["In Montréal", "In Laval, in Canada", "In Algeria"], a: 1, exp: "<span class='fr'>J'habite au Canada, à Laval.</span> The school is in Montréal, but he lives in Laval." },
      { t: "mc", q: "What is Omar's mother tongue?", o: ["French", "English", "Arabic"], a: 2, exp: "<span class='fr'>Ma langue maternelle est l'arabe.</span>" },
      { t: "mc", q: "How well does Omar speak English?", o: ["Very well", "A little", "Not at all"], a: 1, exp: "<span class='fr'>… et un peu anglais.</span> un peu = a little." },
      { t: "mc", q: "What does Lina do?", o: ["She is a nurse in a hospital.", "She is a teacher.", "She studies French."], a: 0, exp: "<span class='fr'>Elle est infirmière, elle travaille dans un hôpital.</span>" },
      { t: "mc", q: "Omar's children are…", o: ["two sons", "a son and a daughter", "one daughter"], a: 1, exp: "<span class='fr'>Nous avons deux enfants, un fils et une fille.</span>" },
      { t: "mc", q: "How old is Omar's son?", o: ["3", "6", "16"], a: 1, exp: "<span class='fr'>Mon fils a six ans</span>, and his daughter is 3: <span class='fr'>ma fille a trois ans</span>." },
      { t: "mc", q: "Why does Omar study French?", o: ["For his job", "For the TCF", "For his wife"], a: 1, exp: "<span class='fr'>J'étudie le français pour le TCF.</span> Like you." },
      { t: "type", q: "Dictation. Listen and write what you hear: <button class='play' data-say='Je ne travaille pas.'>Play</button>", a: ["Je ne travaille pas."], hint: "A negative sentence with travailler", exp: "<span class='fr'>Je ne travaille pas.</span> Listen for the small word <b>ne</b>: in fast speech it is short, but it is there." },
      { t: "type", q: "Dictation. Listen and write what you hear: <button class='play' data-say='Nous avons deux enfants.'>Play</button>", a: ["Nous avons deux enfants."], alt: ["Nous avons 2 enfants."], hint: "nous + avoir + a number", exp: "<span class='fr'>Nous avons deux enfants.</span> Two liaisons: noo-<b>z</b>avons, deu-<b>z</b>enfants." }
    ]
  },
  /* ===================== STAGE 7: TCF TASK 1 ===================== */
  {
    id: "s7", part: 2, minutes: 15, tcf: true, title: "TCF Task 1: talk about your life and your family",
    exam: "Task 1 is a conversation, not a test of single words. The examiner wants to hear that you can <b>link</b> two ideas: <span class='fr'>J'habite à Laval, et je travaille à Montréal.</span> Use <span class='fr'>et</span> (and) and <span class='fr'>mais</span> (but) to make your answers longer and more natural.",
    blocks: [
      { t: "teach", html: `
<h4>The new questions you can now answer</h4>
<table><tr><th>The examiner asks</th><th>Meaning</th><th>Your answer starts with</th></tr>
<tr><td><span class="fr">Vous habitez où ?</span></td><td>Where do you live?</td><td><span class="fr">J'habite à … , au / en …</span></td></tr>
<tr><td><span class="fr">Vous parlez quelles langues ?</span></td><td>Which languages do you speak?</td><td><span class="fr">Je parle …</span></td></tr>
<tr><td><span class="fr">Vous êtes marié ? / mariée ?</span></td><td>Are you married?</td><td><span class="fr">Oui, je suis marié. / Non, je suis célibataire.</span></td></tr>
<tr><td><span class="fr">Vous avez des enfants ?</span></td><td>Do you have children?</td><td><span class="fr">Oui, j'ai … / Non, je n'ai pas d'enfants.</span></td></tr>
<tr><td><span class="fr">Parlez-moi de votre famille.</span></td><td>Tell me about your family.</td><td><span class="fr">Ma famille …, mon père …, ma mère …</span></td></tr>
<tr><td><span class="fr">Vous travaillez ?</span></td><td>Do you work?</td><td><span class="fr">Oui, je travaille dans … / Non, j'étudie …</span></td></tr>
<tr><td><span class="fr">Qu'est-ce que vous aimez ?</span></td><td>What do you like?</td><td><span class="fr">J'aime le / la / les …</span></td></tr></table>
<h4>Model answer (only Lesson 1 and Lesson 2 French)</h4>
<div class="model"><span class="fr">J'habite à Laval, au Québec, mais je travaille à Montréal. Je parle arabe et anglais, et j'étudie le français. Je suis mariée. Mon mari s'appelle Youssef, il est ingénieur. Nous avons une fille, elle a quatre ans. Mes parents n'habitent pas au Canada, ils habitent au Maroc. J'aime la musique et le sport.</span></div>
<p class="small">Why this answer works: every sentence is short and correct, ideas are linked with <i>et</i> and <i>mais</i>, there is a negative sentence, and the speaker uses être, avoir and -er verbs. That is exactly the range an examiner expects at this level.</p>
<div class="tip"><b>Exam strategy:</b> when your answer is "no", don't stop there. <span class="fr">Non, je n'ai pas d'enfants, mais j'ai deux frères.</span> A negative followed by "but" turns a one-second answer into a real answer.</div>
`},
      { t: "mc", q: "The examiner asks <span class='fr'>Vous habitez où ?</span> Which answer is best for the exam?", o: ["Toronto.", "J'habite à Toronto, en Ontario.", "Je suis Toronto."], a: 1, exp: "A full sentence with city and province shows more French. <i>Je suis Toronto</i> is wrong." },
      { t: "mc", q: "<span class='fr'>Vous avez des enfants ?</span> You have none. The best answer:", o: ["Non.", "Non, je n'ai pas des enfants.", "Non, je n'ai pas d'enfants, mais j'ai une sœur et un frère."], a: 2, exp: "Correct negative (<b>d'</b>enfants) plus an extra detail with <b>mais</b>." },
      { t: "mc", q: "<span class='fr'>Vous parlez quelles langues ?</span> The best answer:", o: ["Arabe, anglais.", "Je parle arabe et anglais, et j'étudie le français.", "Je suis arabe et anglais."], a: 1, exp: "A full sentence with parler, and a link to your French studies, which examiners like to hear." },
      { t: "mc", q: "A woman answers <span class='fr'>Vous êtes mariée ?</span>:", o: ["Oui, je suis mariée. Mon mari s'appelle Sami.", "Oui, j'ai mariée. Ma mari s'appelle Sami.", "Oui, je suis marié. Sa mari s'appelle Sami."], a: 0, exp: "être + mariée (feminine), and <span class='fr'>mon mari</span> (mari is masculine)." },
      { t: "type", q: "Answer as Omar from the listening: <span class='fr'>Vous habitez où ?</span>", a: ["J'habite à Laval, au Canada."], alt: ["J'habite au Canada, à Laval.", "J'habite à Laval.", "J'habite à Laval, au Québec."], hint: "j'habite à … , au …", exp: "<span class='fr'>J'habite à Laval, au Canada.</span>" },
      { t: "type", q: "Answer as Omar: <span class='fr'>Vous avez des enfants ?</span>", a: ["Oui, nous avons deux enfants."], alt: ["Oui, j'ai deux enfants.", "Oui, nous avons deux enfants, un fils et une fille.", "Oui, j'ai deux enfants, un fils et une fille."], hint: "oui, nous avons …", exp: "<span class='fr'>Oui, nous avons deux enfants, un fils et une fille.</span>" },
      { t: "order", q: "Build an exam answer: <b>I live in Laval, but I work in Montréal.</b>", w: ["J'habite", "à", "Laval,", "mais", "je", "travaille", "à", "Montréal."], exp: "<span class='fr'>mais</span> (but) links two ideas: a longer, more natural answer." },
      { t: "order", q: "Build an exam answer: <b>My parents don't live in Canada, they live in Morocco.</b>", w: ["Mes", "parents", "n'habitent", "pas", "au", "Canada,", "ils", "habitent", "au", "Maroc."], exp: "<span class='fr'>Mes parents n'habitent pas au Canada, ils habitent au Maroc.</span> A negative and a positive sentence together." },
      { t: "builder" },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 8: READING ===================== */
  {
    id: "s8", part: 2, minutes: 8, title: "Reading: Daniela's message on a forum for newcomers",
    exam: "There is no reading in the speaking test, but the TCF reading test starts with short real-life texts like this one: messages, posts and notices. And every sentence in this message is one you can reuse to talk about yourself.",
    blocks: [
      { t: "teach", html: `
<p>Read Daniela's message on a forum for people who are new in Montréal. Tap any sentence to hear it. New words: <span class="fr">à tous</span> = everyone, <span class="fr">une grande entreprise</span> = a big company, <span class="fr">pour le moment</span> = for now, <span class="fr">difficile</span> = difficult, <span class="fr">nouveaux</span> = new (plural), <span class="fr">aussi</span> = too, also.</p>
<div class="reading">
<p><span class="fr">Bonjour à tous !</span> <span class="fr">Je m'appelle Daniela, je suis colombienne.</span> <span class="fr">J'habite à Montréal avec ma famille.</span></p>
<p><span class="fr">Mon mari, Andrés, est ingénieur.</span> <span class="fr">Il travaille dans une grande entreprise.</span> <span class="fr">Nous avons une fille, Sofia.</span> <span class="fr">Elle a huit ans et elle adore l'école.</span></p>
<p><span class="fr">Moi, je ne travaille pas pour le moment : j'étudie le français.</span> <span class="fr">Je parle espagnol et anglais, mais le français, c'est difficile !</span></p>
<p><span class="fr">Mes parents habitent en Colombie, à Bogota.</span> <span class="fr">Ils ne parlent pas français.</span></p>
<p><span class="fr">Et vous ? Vous êtes aussi nouveaux à Montréal ?</span></p>
</div>`},
      { t: "mc", q: "Where does Daniela come from?", o: ["Spain", "Colombia", "Mexico"], a: 1, exp: "<span class='fr'>Je suis colombienne.</span> Her parents live in Colombia." },
      { t: "mc", q: "What does Andrés do?", o: ["He is a teacher.", "He is an engineer in a big company.", "He studies French."], a: 1, exp: "<span class='fr'>Mon mari, Andrés, est ingénieur. Il travaille dans une grande entreprise.</span>" },
      { t: "mc", q: "Who is Sofia?", o: ["Daniela's sister", "Daniela's mother", "Daniela's daughter"], a: 2, exp: "<span class='fr'>Nous avons une fille, Sofia.</span>" },
      { t: "mc", q: "True or false: Daniela works in Montréal.", o: ["True", "False"], a: 1, exp: "<span class='fr'>Je ne travaille pas pour le moment : j'étudie le français.</span>" },
      { t: "mc", q: "True or false: Daniela's parents speak French.", o: ["True", "False"], a: 1, exp: "<span class='fr'>Ils ne parlent pas français.</span>" },
      { t: "mc", q: "Which languages does Daniela speak well?", o: ["Spanish and English", "Spanish and French", "English and French"], a: 0, exp: "<span class='fr'>Je parle espagnol et anglais, mais le français, c'est difficile !</span>" },
      { t: "type", q: "Answer in French as Daniela: <span class='fr'>Vous avez des enfants ?</span>", a: ["Oui, nous avons une fille."], alt: ["Oui, j'ai une fille.", "Oui, nous avons une fille, Sofia.", "Oui, j'ai une fille, Sofia.", "Oui, une fille."], hint: "oui, nous avons …", exp: "<span class='fr'>Oui, nous avons une fille, Sofia. Elle a huit ans.</span>" }
    ]
  },
  /* ===================== STAGE 9: FINAL CHALLENGE ===================== */
  {
    id: "s9", part: 2, minutes: 10, title: "Final mixed challenge",
    blocks: [
      { t: "teach", html: `<p>Everything from today, mixed, plus a little from Lesson 1. No new rules: if you hesitate, use the hint. Your first answer counts for the score.</p>` },
      { t: "mc", q: "<span class='fr'>Elles ___ deux enfants.</span>", o: ["sont", "ont", "a"], a: 1, exp: "have = avoir: <span class='fr'>Elles ont deux enfants.</span>" },
      { t: "mc", q: "J'habite ___ Philippines.", o: ["en", "au", "aux"], a: 2, exp: "les Philippines is plural → <span class='fr'>aux Philippines</span>." },
      { t: "mc", q: "Karim talks about Nadia's mother: \"C'est ___ mère.\"", o: ["son", "sa", "ses"], a: 1, exp: "mère is feminine → <span class='fr'>sa mère</span> (his or her mother)." },
      { t: "gaps", q: "Complete:", text: "Je ___ (parler) français, mais mon mari ne ___ (parler) pas français.", a: [["parle"], ["parle"]], hint: "je … / il …", exp: "<span class='fr'>Je parle français, mais mon mari ne parle pas français.</span>" },
      { t: "gaps", q: "Complete with être or avoir:", text: "Je ___ ingénieur et j'___ trente ans.", a: [["suis"], ["ai"]], hint: "job → être / age → avoir", exp: "<span class='fr'>Je suis ingénieur et j'ai trente ans.</span>" },
      { t: "type", q: "Translate: <b>My sister lives in France.</b>", a: ["Ma sœur habite en France."], alt: ["Ma soeur habite en France."], hint: "ma … habite en …", exp: "<span class='fr'>Ma sœur habite en France.</span>" },
      { t: "type", q: "Translate: <b>We don't have a car.</b>", a: ["Nous n'avons pas de voiture."], alt: ["On n'a pas de voiture."], hint: "nous n'avons pas de …", exp: "<span class='fr'>Nous n'avons pas de voiture.</span> une becomes de after a negative." },
      { t: "type", q: "Translate: <b>Do you (friend) like sport?</b>", a: ["Tu aimes le sport ?"], alt: ["Est-ce que tu aimes le sport ?", "Aimes-tu le sport ?"], hint: "tu aimes + le …", exp: "<span class='fr'>Tu aimes le sport ?</span> Don't forget le after aimer." },
      { t: "order", q: "Build: <b>I come from Lebanon and I live in Canada.</b>", w: ["Je", "viens", "du", "Liban", "et", "j'habite", "au", "Canada."], exp: "<span class='fr'>du Liban</span> (come from), <span class='fr'>au Canada</span> (live in)." },
      { t: "order", q: "Build: <b>Your (vous) children speak French?</b>", w: ["Vos", "enfants", "parlent", "français ?"], exp: "<span class='fr'>Vos enfants parlent français ?</span> vos = your (vous), plural." },
      { t: "mc", q: "Find the mistake: <i>Je suis travaille dans une banque.</i>", o: ["Je travaille dans une banque.", "Je suis travailler dans une banque.", "J'ai travaille dans une banque."], a: 0, exp: "No <i>suis</i> before another verb: <span class='fr'>Je travaille dans une banque.</span>" },
      { t: "mc", q: "Find the mistake: <i>Je n'ai pas des frères.</i>", o: ["Je n'ai pas de frères.", "Je ne pas ai des frères.", "Je n'ai des frères pas."], a: 0, exp: "After a negative, des → de: <span class='fr'>Je n'ai pas de frères.</span>" }
    ]
  },
  /* ===================== EXTRA WORK (HOMEWORK) ===================== */
  {
    id: "hw", part: 3, minutes: 40, homework: true, title: "Extra work: practise until it is automatic",
    exam: "A student who does the extra work after each lesson remembers the grammar in the exam without thinking. Do it today or tomorrow, not right after the lesson: a short pause helps your memory.",
    blocks: [
      { t: "teach", html: `
<p>Your extra work has four parts. It takes about 40 minutes and you can do it in several sessions: your progress is saved.</p>
<ol><li><b>Extra exercises</b> on today's grammar (15 questions).</li>
<li><b>Writing:</b> a short text about your own family, sent to me for correction.</li>
<li><b>Speaking:</b> record yourself answering two exam questions.</li>
<li><b>Review of Lesson 1:</b> 5 questions, so you don't forget.</li></ol>
<h4>Part 1: extra exercises</h4>`},
      { t: "gaps", q: "Complete with the right form of the verb:", text: "Mes parents ___ (habiter) à Tunis et ils ___ (parler) arabe et français.", a: [["habitent"], ["parlent"]], hint: "ils → -ent", exp: "<span class='fr'>Mes parents habitent à Tunis et ils parlent arabe et français.</span>" },
      { t: "gaps", q: "Complete with the right form of the verb:", text: "Vous ___ (travailler) où ? Nous ___ (travailler) à Gatineau.", a: [["travaillez"], ["travaillons"]], hint: "vous → -ez / nous → -ons", exp: "<span class='fr'>Vous travaillez où ? Nous travaillons à Gatineau.</span>" },
      { t: "gaps", q: "Complete with avoir:", text: "Tu ___ des frères ? Moi, j'___ une sœur.", a: [["as"], ["ai"]], hint: "tu … / j'…", exp: "<span class='fr'>Tu as des frères ? Moi, j'ai une sœur.</span>" },
      { t: "mc", q: "___ grand-mère (my grandmother)", o: ["mon", "ma", "mes"], a: 1, exp: "grand-mère is feminine: <span class='fr'>ma grand-mère</span>." },
      { t: "mc", q: "___ école (my school, feminine)", o: ["ma", "mon"], a: 1, exp: "Before a vowel: <span class='fr'>mon école</span>." },
      { t: "mc", q: "Mes cousins habitent ___ Sénégal.", o: ["en", "au", "aux"], a: 1, exp: "le Sénégal is masculine: <span class='fr'>au Sénégal</span>." },
      { t: "mc", q: "Ma tante habite ___ Tunisie.", o: ["en", "au", "à"], a: 0, exp: "la Tunisie is feminine: <span class='fr'>en Tunisie</span>." },
      { t: "mc", q: "Make it negative: <span class='fr'>Il a un chien.</span>", o: ["Il n'a pas un chien.", "Il n'a pas de chien.", "Il ne a pas de chien."], a: 1, exp: "n' before a, and un → de: <span class='fr'>Il n'a pas de chien.</span>" },
      { t: "type", q: "Translate: <b>My brother is single.</b>", a: ["Mon frère est célibataire."], hint: "célibataire", exp: "<span class='fr'>Mon frère est célibataire.</span>" },
      { t: "type", q: "Translate: <b>Her parents live in China.</b>", a: ["Ses parents habitent en Chine."], hint: "ses … habitent en …", exp: "<span class='fr'>Ses parents habitent en Chine.</span> ses, because parents is plural." },
      { t: "type", q: "Translate: <b>I don't speak Russian.</b>", a: ["Je ne parle pas russe."], alt: ["Je ne parle pas le russe."], hint: "ne … pas, no capital", exp: "<span class='fr'>Je ne parle pas russe.</span>" },
      { t: "type", q: "Translate: <b>They (women) love music.</b>", a: ["Elles adorent la musique."], alt: ["Elles aiment la musique.", "Elles aiment beaucoup la musique."], hint: "elles + -ent + la …", exp: "<span class='fr'>Elles adorent la musique.</span> (or <span class='fr'>Elles aiment la musique.</span>)" },
      { t: "order", q: "Build: <b>My husband works in a school and I work in a hospital.</b>", w: ["Mon", "mari", "travaille", "dans", "une", "école", "et", "je", "travaille", "dans", "un", "hôpital."], exp: "<span class='fr'>Mon mari travaille dans une école et je travaille dans un hôpital.</span>" },
      { t: "order", q: "Build: <b>Do you (vous) have brothers and sisters?</b>", w: ["Vous", "avez", "des", "frères", "et", "sœurs ?"], exp: "<span class='fr'>Vous avez des frères et sœurs ?</span> A very common Task 1 question." },
      { t: "mc", q: "You hear: <button class='play' data-say='Elles ont une maison.'>Play</button>", o: ["Elles sont une maison.", "Elles ont une maison."], a: 1, exp: "A z sound: <span class='fr'>Elles ont une maison.</span> = They have a house." },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "write", id: "w1", title: "Write about your family and where you live",
        prompt: "Write <b>50 to 80 words</b> in French about yourself and your family. Use only French you know from Lessons 1 and 2.",
        checklist: ["Where you live (city and country, with à and au / en / aux)", "The languages you speak", "Your situation (married, single…) and your children, or a negative sentence", "Two or three family members: names, where they live, what they do", "At least one sentence with <b>mais</b> and one with <b>ne … pas</b>"],
        min: 50, max: 80,
        model: "Je m'appelle Amina. J'habite à Ottawa, en Ontario, mais je viens du Maroc. Je parle arabe, anglais et un peu français. Je suis mariée. Mon mari s'appelle Karim, il est informaticien. Nous n'avons pas d'enfants. Mes parents habitent au Maroc, à Rabat. Mon père est professeur et ma mère ne travaille pas. J'ai un frère, il étudie à Montréal. J'aime ma famille !" },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: review of Lesson 1</h4>` },
      { t: "mc", q: "<b>I am 25 years old.</b>", o: ["Je suis vingt-cinq ans.", "J'ai vingt-cinq ans."], a: 1, exp: "Age = avoir: <span class='fr'>J'ai vingt-cinq ans.</span>" },
      { t: "mc", q: "<span class='fr'>Je viens ___ Tunisie.</span>", o: ["de", "du", "d'"], a: 0, exp: "la Tunisie is feminine: <span class='fr'>de Tunisie</span>." },
      { t: "mc", q: "A woman from Algeria says:", o: ["Je suis algérien.", "Je suis algérienne."], a: 1, exp: "Feminine: <span class='fr'>algérienne</span>, and you hear the n." },
      { t: "gaps", q: "Complete:", text: "Bonjour madame, je m'___ Sami et je ___ étudiant.", a: [["appelle"], ["suis"]], hint: "s'appeler / être", exp: "<span class='fr'>Bonjour madame, je m'appelle Sami et je suis étudiant.</span>" },
      { t: "type", q: "Translate (polite): <b>How are you?</b>", a: ["Comment allez-vous ?"], alt: ["Vous allez bien ?"], hint: "comment … -vous ?", exp: "<span class='fr'>Comment allez-vous ?</span>" }
    ]
  }
  ],
  recorders: {
    main: {
      title: "Exam simulation: answer 3 examiner questions",
      seconds: 40,
      questions: [
        { q: "Vous habitez où ?", en: "Where do you live?", model: "J'habite à Laval, au Québec, mais je travaille à Montréal." },
        { q: "Vous parlez quelles langues ?", en: "Which languages do you speak?", model: "Je parle arabe et anglais, et j'étudie le français." },
        { q: "Parlez-moi de votre famille.", en: "Tell me about your family.", model: "Je suis mariée. Mon mari s'appelle Youssef, il est ingénieur. Nous avons une fille, elle a quatre ans. Mes parents habitent au Maroc." }
      ],
      check: "Did you answer in full sentences? Did you use <i>j'habite à … au / en …</i>, <i>je parle …</i>, and <i>mon / ma / mes</i> correctly? Did you add one extra detail with <i>et</i> or <i>mais</i>?"
    },
    hw: {
      title: "Speaking homework: 2 questions, 1 minute each",
      seconds: 60,
      questions: [
        { q: "Parlez-moi de votre famille.", en: "Tell me about your family.", model: "Je suis marié et nous avons deux enfants, un fils et une fille. Ma femme s'appelle Lina, elle est infirmière. J'ai aussi deux sœurs. Elles habitent en Algérie." },
        { q: "Vous habitez où ? Vous aimez votre ville ?", en: "Where do you live? Do you like your city?", model: "J'habite à Toronto, en Ontario. J'aime la ville, mais je déteste l'hiver !" }
      ],
      check: "Speak for the full minute. Listen to your recording: are the -ent endings silent? Do you hear the z in <i>nous avons</i> and <i>ils ont</i>?"
    }
  },
  builder: {
    title: "Build YOUR answers about your life, step by step",
    intro: "Choose your real information. The page writes your answers using only French from Lessons 1 and 2. Listen, then practise them out loud until you can say them without reading.",
    fields: [
      { id: "g", label: "1. I am…", type: "select", options: [["m", "a man (masculine forms)"], ["f", "a woman (feminine forms)"]] },
      { id: "city", label: "2. The city where you live", type: "text", placeholder: "e.g. Toronto" },
      { id: "country", label: "3. The country or province where you live", type: "select", from: "PLACES" },
      { id: "l1", label: "4. Your mother tongue", type: "select", from: "LANGS" },
      { id: "l2", label: "5. Another language you speak well (optional)", type: "select", from: "LANGS" },
      { id: "fr", label: "6. Your French", type: "select", options: [["peu", "I speak a little French"], ["etudie", "I am studying French"]] },
      { id: "st", label: "7. Your situation", type: "select", options: [["", "Choose"], ["marie", "married"], ["celib", "single"], ["div", "divorced"]] },
      { id: "kids", label: "8. Your children", type: "select", options: [["", "Choose"], ["0", "no children"], ["1s", "one son"], ["1d", "one daughter"], ["2", "two children"], ["3", "three children"], ["4", "four children"]] },
      { id: "sib", label: "9. Brothers and sisters", type: "select", options: [["", "Choose"], ["0", "none"], ["1b", "one brother"], ["1s", "one sister"], ["2b", "two brothers"], ["2s", "two sisters"], ["bs", "one brother and one sister"], ["3", "three brothers and sisters"]] }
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
LESSON.builder.lists = { PLACES: PLACES.map(function(p){ return [p[0], p[0]]; }), LANGS: LANGS.map(function(l){ return [l[1], l[0]]; }) };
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
  if(pl){ var w = pl[2].split(" ")[0]; e.push("<b>"+pl[2]+"</b>: "+({au:"masculine country or province (le) → au", en:(/^(l'|Haïti)/.test(pl[1])?"starts with a vowel → en":"feminine (la) → en"), aux:"plural (les) → aux"})[w]); }
  if(B.city) e.push("<b>à "+B.city.trim()+"</b>: a city always takes à");
  if(B.kids==="0") e.push("<b>pas d'enfants</b>: after a negative, des → de (d')");
  return e.length ? "Why: "+e.join(" · ") : "";
};
/* Glossary hook for the word translation feature (filled by the word list thread). */
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

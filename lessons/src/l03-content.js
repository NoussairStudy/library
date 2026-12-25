/* LinguaSolo – Lesson 3 content
   Book order (guide only, original content): chapters 2 (rest) and 3 adjectives, 8 -er verbs with spelling changes,
   9 pronominal verbs, then Bilan 1 (review of chapters 1 to 9).
   Markup helpers inside teach HTML: <span class="fr">…</span> = French with a sound icon (icon plays audio, word opens translation).
   <button class="play" data-say="…">…</button> = play a sentence without showing it (dictation, listening). */
const LESSON = {
  id: "tcf-s1-l03",
  course: "French & Exam TCF Canada / TEF Canada",
  number: 3,
  total: 100,
  title: "Ma journée et les gens autour de moi",
  subtitle: "Describing people (masculine, feminine, plural adjectives), -er verbs that change their spelling, je me lève and the other pronominal verbs, telling your day",
  short: { s8d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Échauffement", s1: "Les sons", s2: "Les adjectifs", s3: "Verbes en -er (2)", s4: "Je me lève", s5: "Ma journée", s6: "Écoute", s7: "TCF tâches 1 et 2", s7e: "TEF section A", s8: "Lecture", s9: "Défi final", hw: "Travail supplémentaire" },
  canSay: [
    "Describe people: <span class='fr'>Mes enfants sont petits et très actifs.</span> <span class='fr'>Ma sœur est sérieuse et gentille.</span>",
    "Say what you prefer and what you buy: <span class='fr'>Je préfère le thé.</span> <span class='fr'>J'achète des livres en français.</span>",
    "Tell your morning: <span class='fr'>Je me lève tôt, je me douche et je m'habille.</span>",
    "Say what you don't do: <span class='fr'>Je ne me couche pas tard.</span>",
    "Tell your day in order: <span class='fr'>D'abord… ensuite… après… enfin…</span>",
    "Ask about someone's habits: <span class='fr'>Vous vous levez tôt ?</span> <span class='fr'>Vous mangez ensemble le soir ?</span>"
  ],
  introHtml: { tcf: "<div class='info'>In Lessons 1 and 2 you learned to say who you are, where you live and who is in your family. Today you learn to <b>describe</b> the people in your life and to tell your <b>day</b>: when you get up, what you do, when you go to bed. After family, the examiner very often asks about your daily life in Task 1, and later in Task 3 you will compare habits.<br><br>Three grammar points, in the order of a good grammar book: <b>adjectives</b> (masculine, feminine and plural), the few <b>-er verbs that change their spelling</b> (j'achète, je préfère, nous mangeons), and the <b>pronominal verbs</b> like <span class='fr'>je me lève</span>, which you need to tell any day. The lesson ends with a review of everything since Lesson 1. It takes about <b>90 minutes</b>, in two halves with a short speaking break, followed by your <b>extra work</b>.</div>",
    tef: "<div class='info'>In Lessons 1 and 2 you learned to say who you are, where you live and who is in your family. Today you learn to <b>describe</b> the people in your life and to tell your <b>day</b>: when you get up, what you do, when you go to bed. In TEF Speaking Section A, adverts for a shared apartment or an activity make you ask exactly these questions: <span class='fr'>Vous vous levez tôt ?</span> <span class='fr'>Les colocataires sont comment ?</span><br><br>Three grammar points, in the order of a good grammar book: <b>adjectives</b> (masculine, feminine and plural), the few <b>-er verbs that change their spelling</b> (j'achète, je préfère, nous mangeons), and the <b>pronominal verbs</b> like <span class='fr'>je me lève</span>, which you need to tell any day. The lesson ends with a review of everything since Lesson 1. It takes about <b>90 minutes</b>, in two halves with a short speaking break, followed by your <b>extra work</b>.</div>" },
  aboutHtml: { tcf: "<h3>Where this lesson fits in the TCF</h3><p>In <b>Speaking Task 1</b> (about 2 minutes, no preparation), after your name, your country and your family, the examiner often asks about your daily life: <span class='fr'>Parlez-moi de votre journée.</span> <span class='fr'>Vous vous levez tôt ?</span> <span class='fr'>Qu'est-ce que vous faites le week-end ?</span> After today you can answer in several linked sentences.</p><p>In the <b>Listening test</b>, short dialogues between colleagues or friends about their habits are very common. Today's listening is one of them.</p>",
    tef: "<h3>Where this lesson fits in TEF Canada</h3><p>In <b>Speaking Section A</b> (5 minutes), you phone about an advertisement. Today the advert is for a room in a shared apartment: you ask how many people live there, what they are like and what their habits are. You also learn to tell your own day, which you need in Section B and in the writing test.</p><p>In the <b>Listening test</b>, short dialogues between colleagues or friends about their habits are very common. Today's listening is one of them.</p>" },
  breakHtml: "<div class='info'>Half-time check. Everything from Part 1 (describing people, préférer, acheter, appeler) is what people say every day about their friends and family. Answer 4 real questions about <b>you</b>: record, listen to yourself, compare with the model, then <b>record a second time</b>. The second try is where you improve.</div>",
  nextLesson: "Leçon 4 (les noms au masculin, au féminin et au pluriel, le / la / les, au et du)",
  videos: {
    adj: { label: "adjectives: masculine, feminine and plural", list: [
      { id: "GZS1Qd3cIS8", title: "French Adjective Agreement: Masculine, Feminine & Plural", channel: "Little French Mysteries", min: 5 }
    ]},
    stem: { label: "-er verbs that change their spelling", list: [
      { id: "Sx1CEIvXqPg", title: "Stem changing verbs in French: e to è", channel: "Learn French with Anubhav", min: 10 },
      { id: "ufoAJJD8JW4", title: "French stem changing verbs: doubling the consonant", channel: "Learn French with Anubhav", min: 9 }
    ]},
    refl: { label: "pronominal verbs (je me lève)", list: [
      { id: "BmkMDHadpuQ", title: "Reflexive verbs in French explained for beginners", channel: "Learn French Daily", min: 5 },
      { id: "CQV2lCGGTnM", title: "French reflexive verbs: present tense", channel: "A Green Mouse", min: 5 }
    ]},
    routine: { label: "a day in French", list: [
      { id: "4sQtV8yYzcY", title: "French daily routine using reflexive verbs", channel: "Learn French with Zara", min: 6 }
    ]}
  },
  stages: [
  /* ===================== STAGE 1: SOUNDS ===================== */
  /* ===================== WARM-UP: LESSON 2 ===================== */
  {
    id: "s0", part: 1, minutes: 8, title: "Échauffement : rappel de la leçon 2",
    exam: "Every lesson starts with a few minutes on the last one. Grammar you practise again a few days later is grammar you can use in the exam without thinking.",
    blocks: [
      { t: "teach", kid: "abc", html: `<h4>Révision : l'alphabet et les sons</h4><div class="info">A quick look back: press a letter to hear its name, and a word to hear the sound in a word. The symbols between slashes show the sound. You don't need to learn them: they are a help to read the sound.</div><div class="abcwrap"><table class="abc"><tr><th>Letter</th><th>Its name</th><th>Its sound in words</th><th>Example</th></tr><tr><td><button class="play abcl" type="button" data-say="A">Aa</button></td><td><span class="ipa">/a/</span></td><td><span class="ipa">/a/</span></td><td><span class="fr">ami</span></td></tr><tr><td><button class="play abcl" type="button" data-say="B">Bb</button></td><td><span class="ipa">/be/</span></td><td><span class="ipa">/b/</span></td><td><span class="fr">bonjour</span></td></tr><tr><td><button class="play abcl" type="button" data-say="C">Cc</button></td><td><span class="ipa">/se/</span></td><td><span class="ipa">/k/, /s/ *</span></td><td><span class="fr">café</span>, <span class="fr">merci</span></td></tr><tr><td><button class="play abcl" type="button" data-say="D">Dd</button></td><td><span class="ipa">/de/</span></td><td><span class="ipa">/d/</span></td><td><span class="fr">dix</span></td></tr><tr><td><button class="play abcl" type="button" data-say="E">Ee</button></td><td><span class="ipa">/ə/</span></td><td><span class="ipa">/ə/</span></td><td><span class="fr">le</span></td></tr><tr><td><button class="play abcl" type="button" data-say="F">Ff</button></td><td><span class="ipa">/ɛf/</span></td><td><span class="ipa">/f/</span></td><td><span class="fr">femme</span></td></tr><tr><td><button class="play abcl" type="button" data-say="G">Gg</button></td><td><span class="ipa">/ʒe/</span></td><td><span class="ipa">/ɡ/, /ʒ/ *</span></td><td><span class="fr">garçon</span>, <span class="fr">âge</span></td></tr><tr><td><button class="play abcl" type="button" data-say="H">Hh</button></td><td><span class="ipa">/aʃ/</span></td><td><span class="ipa">silent</span></td><td><span class="fr">hôtel</span></td></tr><tr><td><button class="play abcl" type="button" data-say="I">Ii</button></td><td><span class="ipa">/i/</span></td><td><span class="ipa">/i/</span></td><td><span class="fr">ici</span></td></tr><tr><td><button class="play abcl" type="button" data-say="J">Jj</button></td><td><span class="ipa">/ʒi/</span></td><td><span class="ipa">/ʒ/</span></td><td><span class="fr">je</span></td></tr><tr><td><button class="play abcl" type="button" data-say="K">Kk</button></td><td><span class="ipa">/ka/</span></td><td><span class="ipa">/k/</span></td><td><span class="fr">kilo</span></td></tr><tr><td><button class="play abcl" type="button" data-say="L">Ll</button></td><td><span class="ipa">/ɛl/</span></td><td><span class="ipa">/l/</span></td><td><span class="fr">livre</span></td></tr><tr><td><button class="play abcl" type="button" data-say="M">Mm</button></td><td><span class="ipa">/ɛm/</span></td><td><span class="ipa">/m/</span></td><td><span class="fr">mère</span></td></tr><tr><td><button class="play abcl" type="button" data-say="N">Nn</button></td><td><span class="ipa">/ɛn/</span></td><td><span class="ipa">/n/</span></td><td><span class="fr">non</span></td></tr><tr><td><button class="play abcl" type="button" data-say="O">Oo</button></td><td><span class="ipa">/o/</span></td><td><span class="ipa">/o/, /ɔ/</span></td><td><span class="fr">moto</span>, <span class="fr">porte</span></td></tr><tr><td><button class="play abcl" type="button" data-say="P">Pp</button></td><td><span class="ipa">/pe/</span></td><td><span class="ipa">/p/</span></td><td><span class="fr">père</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Q">Qq</button></td><td><span class="ipa">/ky/</span></td><td><span class="ipa">/k/</span></td><td><span class="fr">quatre</span></td></tr><tr><td><button class="play abcl" type="button" data-say="R">Rr</button></td><td><span class="ipa">/ɛʁ/</span></td><td><span class="ipa">/ʁ/</span></td><td><span class="fr">rue</span></td></tr><tr><td><button class="play abcl" type="button" data-say="S">Ss</button></td><td><span class="ipa">/ɛs/</span></td><td><span class="ipa">/s/, /z/ **</span></td><td><span class="fr">sac</span>, <span class="fr">rose</span></td></tr><tr><td><button class="play abcl" type="button" data-say="T">Tt</button></td><td><span class="ipa">/te/</span></td><td><span class="ipa">/t/</span></td><td><span class="fr">table</span></td></tr><tr><td><button class="play abcl" type="button" data-say="U">Uu</button></td><td><span class="ipa">/y/</span></td><td><span class="ipa">/y/</span></td><td><span class="fr">tu</span></td></tr><tr><td><button class="play abcl" type="button" data-say="V">Vv</button></td><td><span class="ipa">/ve/</span></td><td><span class="ipa">/v/</span></td><td><span class="fr">vous</span></td></tr><tr><td><button class="play abcl" type="button" data-say="W">Ww</button></td><td><span class="ipa">/du.blə.ve/</span></td><td><span class="ipa">/w/</span></td><td><span class="fr">week-end</span></td></tr><tr><td><button class="play abcl" type="button" data-say="X">Xx</button></td><td><span class="ipa">/iks/</span></td><td><span class="ipa">/ks/</span></td><td><span class="fr">taxi</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Y">Yy</button></td><td><span class="ipa">/i.ɡʁɛk/</span></td><td><span class="ipa">/i/</span></td><td><span class="fr">stylo</span></td></tr><tr><td><button class="play abcl" type="button" data-say="Z">Zz</button></td><td><span class="ipa">/zɛd/</span></td><td><span class="ipa">/z/</span></td><td><span class="fr">zéro</span></td></tr><tr><td colspan="4" class="small">* before e or i: <span class="fr">merci</span>, <span class="fr">âge</span>. ** between two vowels: <span class="fr">rose</span>.</td></tr><tr><td><b>é</b></td><td></td><td><span class="ipa">/e/</span></td><td><span class="fr">été</span></td></tr><tr><td><b>è, ê</b></td><td></td><td><span class="ipa">/ɛ/</span></td><td><span class="fr">mère</span>, <span class="fr">fête</span></td></tr><tr><td><b>ç</b></td><td></td><td><span class="ipa">/s/</span></td><td><span class="fr">français</span></td></tr><tr><td><b>à, â, ô, û, î</b></td><td></td><td><span class="ipa">same sound</span></td><td><span class="fr">à</span>, <span class="fr">âge</span>, <span class="fr">hôtel</span></td></tr></table></div><h4>Révision : les lettres ensemble</h4><p class="small">Some letters together make one sound. Press a word to hear it.</p><div class="abcwrap"><table class="abc"><tr><th>Letters</th><th>Sound</th><th>Examples</th></tr><tr><td><b>ou</b></td><td><span class="ipa">/u/</span></td><td><span class="fr">vous</span></td></tr><tr><td><b>oi</b></td><td><span class="ipa">/wa/</span></td><td><span class="fr">moi</span></td></tr><tr><td><b>au, eau</b></td><td><span class="ipa">/o/</span></td><td><span class="fr">au revoir</span>, <span class="fr">beau</span></td></tr><tr><td><b>ai, ei</b></td><td><span class="ipa">/ɛ/</span></td><td><span class="fr">mais</span>, <span class="fr">seize</span></td></tr><tr><td><b>eu</b></td><td><span class="ipa">/ø/</span></td><td><span class="fr">deux</span></td></tr><tr><td><b>eu, œu</b></td><td><span class="ipa">/œ/</span></td><td><span class="fr">sœur</span>, <span class="fr">heure</span></td></tr><tr><td><b>é, er, ez, et (at the end)</b></td><td><span class="ipa">/e/</span></td><td><span class="fr">été</span>, <span class="fr">parler</span>, <span class="fr">nez</span>, <span class="fr">et</span></td></tr><tr><td><b>an, en, am, em</b></td><td><span class="ipa">/ɑ̃/</span></td><td><span class="fr">enfant</span>, <span class="fr">chambre</span></td></tr><tr><td><b>in, ain, ein, im</b></td><td><span class="ipa">/ɛ̃/</span></td><td><span class="fr">vin</span>, <span class="fr">pain</span>, <span class="fr">plein</span></td></tr><tr><td><b>un</b></td><td><span class="ipa">/ɛ̃/</span></td><td><span class="fr">un</span>, <span class="fr">lundi</span></td></tr><tr><td><b>on, om</b></td><td><span class="ipa">/ɔ̃/</span></td><td><span class="fr">bon</span>, <span class="fr">nom</span></td></tr><tr><td><b>ien</b></td><td><span class="ipa">/jɛ̃/</span></td><td><span class="fr">bien</span>, <span class="fr">indien</span></td></tr><tr><td><b>ch</b></td><td><span class="ipa">/ʃ/</span></td><td><span class="fr">chat</span></td></tr><tr><td><b>gn</b></td><td><span class="ipa">/ɲ/</span></td><td><span class="fr">Espagne</span></td></tr><tr><td><b>ph</b></td><td><span class="ipa">/f/</span></td><td><span class="fr">pharmacie</span></td></tr><tr><td><b>qu</b></td><td><span class="ipa">/k/</span></td><td><span class="fr">qui</span></td></tr><tr><td><b>th</b></td><td><span class="ipa">/t/</span></td><td><span class="fr">thé</span></td></tr><tr><td><b>ill</b></td><td><span class="ipa">/j/</span></td><td><span class="fr">fille</span></td></tr><tr><td><b>gu</b></td><td><span class="ipa">/ɡ/</span></td><td><span class="fr">guitare</span></td></tr><tr><td><b>tion</b></td><td><span class="ipa">/sjɔ̃/</span></td><td><span class="fr">nation</span></td></tr></table></div>`},
      { t: "teach", html: `<div class="info">Before the new lesson, a quick warm-up on Lesson 2. Answer fast, and say every answer out loud.</div>
<div class="rule"><b>-er verbs:</b> je -e, tu -es, il / elle -e, nous -ons, vous -ez, ils / elles -ent: <span class="fr">nous habitons</span>, <span class="fr">ils travaillent</span>.<br>
<b>avoir:</b> <span class="fr">j'ai</span>, <span class="fr">tu as</span>, <span class="fr">il / elle a</span>, <span class="fr">nous avons</span>, <span class="fr">vous avez</span>, <span class="fr">ils / elles ont</span>.<br>
<b>Possessives:</b> <span class="fr">mon frère</span>, <span class="fr">ma sœur</span>, <span class="fr">mes parents</span>; <span class="fr">son mari</span>, <span class="fr">sa femme</span>.<br>
<b>After a negative:</b> <span class="fr">Je n'ai pas de voiture.</span><br>
<b>Places:</b> <span class="fr">à Toronto</span>, <span class="fr">en Inde</span>, <span class="fr">au Sénégal</span>, <span class="fr">aux Philippines</span>.</div>`},
      { t: "gaps", q: "Complétez :", text: "Nous ___ (habiter) à Gatineau et ils ___ (travailler) à Ottawa.", a: [["habitons"], ["travaillent"]], hint: "nous → -ons / ils → -ent", exp: "Gap 1: <span class='fr'>nous habitons</span>. Gap 2: <span class='fr'>ils travaillent</span>, silent -ent." },
      { t: "mc", q: "<span class='fr'>Elle ___ deux enfants.</span>", o: ["a", "as", "est"], a: 0, exp: "avoir with elle: <span class='fr'>elle a</span>." },
      { t: "mc", q: "J'habite ___ Mexique.", o: ["en", "au", "à"], a: 1, exp: "le Mexique is masculine: <span class='fr'>au Mexique</span>." },
      { t: "mc", q: "Ravi talks about his wife: \"C'est ___ femme.\"", o: ["son", "sa", "ses"], a: 1, exp: "femme is feminine: <span class='fr'>sa femme</span>, even if the owner is a man." },
      { t: "type", q: "Traduisez : <b>I don't have a car.</b>", a: ["Je n'ai pas de voiture."], hint: "une → de after a negative", exp: "<span class='fr'>Je n'ai pas de voiture.</span>" },
      { t: "type", q: "Traduisez : <b>My parents live in Senegal.</b>", a: ["Mes parents habitent au Sénégal."], hint: "mes … habitent au …", exp: "<span class='fr'>Mes parents habitent au Sénégal.</span> le Sénégal → au." },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [{cue:"I live in Toronto, in Ontario.", fr:"J'habite à Toronto, en Ontario."},{cue:"I speak Arabic and English.", fr:"Je parle arabe et anglais."},{cue:"We have two children.", fr:"Nous avons deux enfants."},{cue:"My husband works in a hospital.", fr:"Mon mari travaille dans un hôpital."},{cue:"I don't have children.", fr:"Je n'ai pas d'enfants."},{cue:"Do you have brothers and sisters? (vous)", fr:"Vous avez des frères et sœurs ?"}] }
    ]
  },
  {
    id: "s1", part: 1, minutes: 10, title: "Les sons : le e muet et le è, c / ç et g / ge",
    exam: "Two small sound rules explain all of today's spelling changes. If you know them, you will never write <i>nous mangons</i> or say <i>je me levé</i>, two mistakes examiners hear very often at this level.",
    blocks: [
      { t: "teach", topic: "sounds", html: `
<div class="info">The transcription between slashes is only a helper: tap the sound icon next to a French word to hear it, and repeat out loud.</div>
<h4>Secret 9 : le e sans accent devient souvent muet, le è est ouvert</h4>
<div class="rule">An <b>e</b> without an accent in the middle of a word is soft (<span class="ipa">/ə/</span>) or not pronounced at all. When the same sound must be open and clear (<span class="ipa">/ɛ/</span>), French writes <b>è</b>.
<table><tr><th>Mot</th><th>Transcription</th><th>The e…</th></tr>
<tr><td><span class="fr">acheter</span></td><td><span class="ipa">/aʃ.te/</span></td><td>disappears</td></tr>
<tr><td><span class="fr">j'achète</span></td><td><span class="ipa">/ʒa.ʃɛt/</span></td><td>is open: è</td></tr>
<tr><td><span class="fr">nous nous levons</span></td><td><span class="ipa">/nu nu lə.vɔ̃/</span></td><td>is soft</td></tr>
<tr><td><span class="fr">je me lève</span></td><td><span class="ipa">/ʒə mə lɛv/</span></td><td>is open: è</td></tr></table>
The rule behind it: when the last syllable of the verb is silent (je, tu, il, ils), the e before it becomes open, and French shows it with è. You will use this in Stage 3.</div>
`},
      { t: "mc", q: "Which transcription is <span class='fr'>j'achète</span>?", o: ["/ʒa.ʃɛt/", "/ʒa.ʃə.te/", "/ʒa.ʃet/"], a: 0, exp: "The è is open, <span class='ipa'>/ɛ/</span>, and the final -e is silent: <span class='ipa'>/ʒa.ʃɛt/</span>." },
      { t: "mc", q: "In <span class='fr'>acheter</span> <span class='ipa'>/aʃ.te/</span>, the first e (after ch) is…", o: ["not pronounced", "open, like è", "like é"], a: 0, exp: "An e without an accent in the middle of a word often disappears: <span class='ipa'>/aʃ.te/</span>, two syllables." },
      { t: "mc", q: "Vous entendez : <button class='play' data-say='Je me lève.'>Écouter</button> How is the last word written?", o: ["lève", "leve", "levé"], a: 0, exp: "You hear an open <span class='ipa'>/ɛ/</span>: <span class='fr'>je me lève</span>, written with è." },
      { t: "teach", topic: "sounds", html: `
<h4>Secret 10 : c et g changent de son selon la lettre qui suit</h4>
<div class="rule"><table><tr><th>Before…</th><th>c sounds</th><th>g sounds</th></tr>
<tr><td>e, i</td><td><span class="ipa">/s/</span>: <span class="fr">commencer</span></td><td><span class="ipa">/ʒ/</span>: <span class="fr">manger</span></td></tr>
<tr><td>a, o, u</td><td><span class="ipa">/k/</span>: <span class="fr">café</span></td><td><span class="ipa">/g/</span>: <span class="fr">gare</span></td></tr></table>
To keep the soft sound before a, o or u, French changes the spelling:
<table><tr><th>Write</th><th>Example</th><th>Transcription</th></tr>
<tr><td><b>ç</b> (c with a cedilla)</td><td><span class="fr">nous commençons</span>, <span class="fr">français</span></td><td><span class="ipa">/nu kɔ.mɑ̃.sɔ̃/</span></td></tr>
<tr><td><b>ge</b> (the e is silent)</td><td><span class="fr">nous mangeons</span></td><td><span class="ipa">/nu mɑ̃.ʒɔ̃/</span></td></tr></table></div>
<div class="tip">You already know one word with ç: <span class="fr">français</span>. Without the cedilla, it would sound like <i>frankais</i>.</div>
`},
      { t: "mc", q: "How does the c of <span class='fr'>café</span> sound?", o: ["/k/", "/s/"], a: 0, exp: "c before a sounds <span class='ipa'>/k/</span>: <span class='fr'>café</span> <span class='ipa'>/ka.fe/</span>." },
      { t: "mc", q: "How do you spell the <b>nous</b> form of <span class='fr'>commencer</span>?", o: ["nous commençons", "nous commencons", "nous commenssons"], a: 0, exp: "c before o would sound <span class='ipa'>/k/</span>: <i>commencons</i> would be read <span class='ipa'>/kɔ.mɑ̃.kɔ̃/</span>. The cedilla in ç keeps the <span class='ipa'>/s/</span> sound: <span class='fr'>nous commençons</span>. French never writes ss here." },
      { t: "mc", q: "Which spelling gives <span class='ipa'>/mɑ̃.ʒɔ̃/</span>?", o: ["mangons", "mangeons", "manjons"], a: 1, exp: "g before o would sound <span class='ipa'>/g/</span>. The silent e keeps the soft <span class='ipa'>/ʒ/</span>: <span class='fr'>nous mangeons</span>." },
      { t: "oral", kid: "o1", mode: "repeat", title: "Répétez les sons du jour", items: [{"fr": "acheter", "en": "to buy"}, {"fr": "j'achète", "en": "I buy"}, {"fr": "je me lève", "en": "I get up"}, {"fr": "nous nous levons", "en": "we get up"}, {"fr": "nous commençons", "en": "we start"}, {"fr": "nous mangeons", "en": "we eat"}] }
    ]
  },
  /* ===================== STAGE 2: ADJECTIVES ===================== */
  {
    id: "s2", part: 1, minutes: 15, title: "Les adjectifs : grand, grande, grands, grandes",
    exam: { tcf: "<span class='fr'>Votre famille est comment ?</span> <span class='fr'>Vos amis sont comment ?</span> To answer, you need adjectives, and the examiner listens to the endings. A woman who says <i>je suis content</i> or a student who says <i>mes amis sont gentil</i> loses easy points, in speaking and above all in writing.",
      tef: "In Section A you ask what people are like (<span class='fr'>Les colocataires sont comment ?</span>) and in Section B and the writing test you describe people. The examiner listens to the endings: <i>elle est sérieux</i> or <i>mes amis sont gentil</i> loses easy points, above all in writing." },
    blocks: [
      { t: "teach", topic: "adjectives", html: `
<div class="info">In Lesson 1 you saw that nationalities and jobs change for a woman: <span class="fr">canadien</span>, <span class="fr">canadienne</span>. All describing words (adjectives) work the same way: they agree with the person.</div>
<h4>Masculin et féminin des adjectifs</h4>
<div class="rule"><table><tr><th>Rule</th><th>Masculine</th><th>Feminine</th><th>English</th></tr>
<tr><td>add <b>-e</b></td><td><span class="fr">grand</span>, <span class="fr">petit</span>, <span class="fr">content</span>, <span class="fr">fatigué</span></td><td><span class="fr">grande</span>, <span class="fr">petite</span>, <span class="fr">contente</span>, <span class="fr">fatiguée</span></td><td>tall, small, happy, tired</td></tr>
<tr><td>already ends in <b>-e</b>: no change</td><td colspan="2"><span class="fr">calme</span>, <span class="fr">timide</span>, <span class="fr">sympathique</span>, <span class="fr">drôle</span>, <span class="fr">jeune</span></td><td>calm, shy, nice, funny, young</td></tr>
<tr><td><b>-eux → -euse</b></td><td><span class="fr">sérieux</span>, <span class="fr">heureux</span></td><td><span class="fr">sérieuse</span>, <span class="fr">heureuse</span></td><td>serious, happy</td></tr>
<tr><td><b>-if → -ive</b></td><td><span class="fr">sportif</span>, <span class="fr">actif</span></td><td><span class="fr">sportive</span>, <span class="fr">active</span></td><td>sporty, active</td></tr>
<tr><td>double the last letter + e</td><td><span class="fr">gentil</span>, <span class="fr">bon</span></td><td><span class="fr">gentille</span>, <span class="fr">bonne</span></td><td>kind, good</td></tr>
<tr><td>special</td><td><span class="fr">beau</span>, <span class="fr">nouveau</span></td><td><span class="fr">belle</span>, <span class="fr">nouvelle</span></td><td>beautiful, new</td></tr></table>
Listen to the difference: in <span class="fr">petit</span> <span class="ipa">/pə.ti/</span> the t is silent, in <span class="fr">petite</span> <span class="ipa">/pə.tit/</span> you hear it. With é, nothing changes in the sound: <span class="fr">fatigué</span> and <span class="fr">fatiguée</span> sound the same.</div>
<h4>Comment est… ? Describe someone</h4>
<div class="rule"><span class="fr">Ta sœur est comment ?</span> = What is your sister like? Answer with être + adjective: <span class="fr">Elle est grande et très sympathique.</span> (<span class="fr">très</span> = very)</div>
<div class="mistake">✗ <i>Ma mère est sérieux.</i> → ✓ <span class="fr">Ma mère est sérieuse.</span><br>✗ <i>Je suis contente</i> said by a man → ✓ <span class="fr">Je suis content.</span></div>
`},
      { t: "video", key: "adj" },
      { t: "mc", q: "Amina is a woman. <span class='fr'>Amina est très ___.</span> (sporty)", o: ["sportif", "sportive", "sportife"], a: 1, exp: "-if becomes -ive for a woman: <span class='fr'>sportive</span>." },
      { t: "gaps", q: "Complétez avec l'adjectif au bon genre :", text: "Ma mère est ___ (sérieux) et mon père est ___ (calme).", a: [["sérieuse"], ["calme"]], hint: "-eux → -euse / ends in -e", exp: "Gap 1: mère is a woman, and -eux becomes -euse: <span class='fr'>sérieuse</span>. Gap 2: calme already ends in -e, so it never changes: <span class='fr'>calme</span>." },
      { t: "mc", q: "Which pair <b>sounds</b> different?", o: ["petit / petite", "calme / calme", "fatigué / fatiguée"], a: 0, exp: "In <span class='fr'>petite</span> you hear the t: <span class='ipa'>/pə.tit/</span>. calme never changes, and fatigué / fatiguée sound the same." },
      { t: "type", q: "Traduisez : <b>My sister is kind.</b>", a: ["Ma sœur est gentille."], alt: ["Ma soeur est gentille."], hint: "gentil → double l + e", exp: "sœur is feminine: <span class='fr'>ma sœur</span>, and gentil doubles the l for a woman: <span class='fr'>gentille</span>." },
      { t: "type", q: "Traduisez (avec tu) : <b>What is your brother like?</b>", a: ["Ton frère est comment ?"], alt: ["Comment est ton frère ?"], hint: "ton frère est + comment", exp: "<span class='fr'>Ton frère est comment ?</span> comment at the end, voice going up." },
      { t: "teach", topic: "adjplural", html: `
<h4>Le pluriel des adjectifs</h4>
<div class="rule"><table><tr><th>Rule</th><th>Singular</th><th>Plural</th></tr>
<tr><td>add <b>-s</b> (silent)</td><td><span class="fr">grand</span>, <span class="fr">grande</span></td><td><span class="fr">grands</span>, <span class="fr">grandes</span></td></tr>
<tr><td>ends in <b>-s</b> or <b>-x</b>: no change</td><td><span class="fr">français</span>, <span class="fr">sérieux</span></td><td><span class="fr">français</span>, <span class="fr">sérieux</span></td></tr>
<tr><td><b>-eau → -eaux</b></td><td><span class="fr">beau</span>, <span class="fr">nouveau</span></td><td><span class="fr">beaux</span>, <span class="fr">nouveaux</span></td></tr>
<tr><td><b>-al → -aux</b></td><td><span class="fr">génial</span>, <span class="fr">normal</span></td><td><span class="fr">géniaux</span>, <span class="fr">normaux</span></td></tr></table>
The feminine plural is always the feminine + <b>s</b>: <span class="fr">sérieuses</span>, <span class="fr">belles</span>, <span class="fr">gentilles</span>, <span class="fr">géniales</span>.<br><br>
<b>A man and a woman together:</b> masculine plural. <span class="fr">Mes parents sont gentils.</span> <span class="fr">Ma fille et mon fils sont grands.</span></div>
<div class="tip">The plural -s is silent: <span class="fr">il est content</span> and <span class="fr">ils sont contents</span> end with the same sound. You hear the plural in <span class="fr">ils sont</span>, not in the adjective. In writing, the -s is checked every time.</div>
`},
      { t: "gaps", q: "Complétez au pluriel :", text: "Mes frères sont ___ (grand) et mes sœurs sont ___ (petit).", a: [["grands"], ["petites"]], hint: "masculine plural / feminine plural", exp: "Gap 1: frères, masculine plural: <span class='fr'>grands</span>. Gap 2: sœurs, feminine plural: petit + e + s = <span class='fr'>petites</span>." },
      { t: "mc", q: "<span class='fr'>Mes cousins sont très ___.</span> (beau)", o: ["beaus", "beaux", "belles"], a: 1, exp: "-eau becomes -eaux in the plural: <span class='fr'>beaux</span>. belles is for women." },
      { t: "mc", q: "<span class='fr'>Mes tantes sont ___.</span> (sérieux)", o: ["sérieux", "sérieuse", "sérieuses"], a: 2, exp: "Women, plural: feminine sérieuse + s = <span class='fr'>sérieuses</span>." },
      { t: "gaps", q: "Complétez :", text: "Ma fille et mon fils sont ___ (gentil).", a: [["gentils"]], hint: "a girl and a boy together", exp: "A girl and a boy together take the masculine plural: <span class='fr'>gentils</span>." },
      { t: "type", q: "Traduisez : <b>My parents are happy.</b>", a: ["Mes parents sont contents."], alt: ["Mes parents sont heureux."], hint: "mes parents sont + adjective + s", exp: "Plural, masculine (a man and a woman): <span class='fr'>contents</span>, or <span class='fr'>heureux</span>, which does not change in the plural." },
      { t: "order", q: "Construisez : <b>My friends are nice and funny.</b>", w: ["Mes", "amis", "sont", "sympathiques", "et", "drôles."], exp: "Both adjectives take the plural -s: <span class='fr'>sympathiques</span>, <span class='fr'>drôles</span>." },
      { t: "oral", kid: "o2", mode: "cue", title: "Dites-le en français", items: [{"cue": "My sister is kind.", "fr": "Ma sœur est gentille."}, {"cue": "My brothers are tall.", "fr": "Mes frères sont grands."}, {"cue": "<span class='fr'>Mon père est sportif.</span> → ma mère", "fr": "Ma mère est sportive."}, {"cue": "<span class='fr'>Mon amie est sérieuse.</span> → mes amies", "fr": "Mes amies sont sérieuses."}, {"cue": "My parents are happy.", "fr": "Mes parents sont contents."}, {"cue": "What is your sister like? (tu)", "fr": "Ta sœur est comment ?"}] }
    ]
  },
  /* ===================== STAGE 3: -ER VERBS WITH SPELLING CHANGES ===================== */
  {
    id: "s3", part: 1, minutes: 15, title: "Les verbes en -er qui changent : je mange, j'achète, je préfère, j'appelle",
    exam: { tcf: "These verbs are everywhere in Task 1 and Task 3: <span class='fr'>Je préfère…</span> is how you give a preference, and <span class='fr'>nous mangeons</span>, <span class='fr'>j'achète</span> come up as soon as you talk about your habits. In the writing test, a missing ç or è counts as a spelling mistake.",
      tef: "These verbs are everywhere in the speaking test: <span class='fr'>Je préfère…</span> is how you give a preference in Section B, and <span class='fr'>nous mangeons</span>, <span class='fr'>j'achète</span> come up as soon as you talk about your habits. In the writing test, a missing ç or è counts as a spelling mistake." },
    blocks: [
      { t: "teach", topic: "erspelling", html: `
<div class="info">These verbs are regular -er verbs: same endings as parler. Only the spelling of the stem changes a little, because of the two sound rules from Stage 1.</div>
<h4>manger, commencer : seulement nous change</h4>
<div class="rule"><table><tr><th>Person</th><th>manger (to eat)</th><th>commencer (to start)</th></tr>
<tr><td>je</td><td><span class="fr">je mange</span></td><td><span class="fr">je commence</span></td></tr>
<tr><td>tu</td><td><span class="fr">tu manges</span></td><td><span class="fr">tu commences</span></td></tr>
<tr><td>il / elle / on</td><td><span class="fr">elle mange</span></td><td><span class="fr">il commence</span></td></tr>
<tr><td>nous</td><td><span class="fr">nous mang<b>e</b>ons</span></td><td><span class="fr">nous commen<b>ç</b>ons</span></td></tr>
<tr><td>vous</td><td><span class="fr">vous mangez</span></td><td><span class="fr">vous commencez</span></td></tr>
<tr><td>ils / elles</td><td><span class="fr">ils mangent</span></td><td><span class="fr">elles commencent</span></td></tr></table>
Same as manger: <span class="fr">voyager</span> (to travel): <span class="fr">nous voyageons</span>.</div>
`},
      { t: "mc", kid: "f1", q: "Choose the right form: je ___ (commencer)", o: ["commence", "commençe", "commencons"], a: 0, exp: "Before e, c already sounds <span class='ipa'>/s/</span>, so no cedilla: <span class='fr'>je commence</span>. Only nous changes." },
      { t: "mc", kid: "f2", q: "Choose the right form: ils ___ (manger)", o: ["mangent", "mangeent", "mangeons"], a: 0, exp: "Normal ending -ent: <span class='fr'>ils mangent</span>. The extra e is only for nous (before o)." },
      { t: "type", kid: "f3", q: "Écrivez la forme : <b>manger · nous</b>", a: ["mangeons"], alt: ["nous mangeons"], hint: "keep the soft g before o", exp: "<span class='fr'>nous mangeons</span>: the silent e keeps the <span class='ipa'>/ʒ/</span> sound." },
      { t: "type", kid: "f4", q: "Écrivez la forme : <b>commencer · nous</b>", a: ["commençons"], alt: ["nous commençons"], hint: "c before o needs a cedilla", exp: "<span class='fr'>nous commençons</span>: ç keeps the <span class='ipa'>/s/</span> sound." },
      { t: "type", kid: "f5", q: "Écrivez la forme : <b>manger · vous</b>", a: ["mangez"], alt: ["vous mangez"], hint: "vous → -ez", exp: "<span class='fr'>vous mangez</span>: -ez starts with e, so g is already soft. No extra e." },
      { t: "mc", q: "nous ___ (manger)", o: ["mangons", "mangeons", "mangez"], a: 1, exp: "Keep the soft g before o with a silent e: <span class='fr'>nous mangeons</span>." },
      { t: "gaps", q: "Complétez :", text: "Nous ___ (commencer) la leçon et vous ___ (commencer) le travail.", a: [["commençons"], ["commencez"]], hint: "nous → ç before o / vous → -ez", exp: "Gap 1: before -ons, c needs a cedilla: <span class='fr'>nous commençons</span>. Gap 2: before -ez (an e), no change: <span class='fr'>vous commencez</span>." },
      { t: "type", q: "Traduisez : <b>We travel a lot.</b>", a: ["Nous voyageons beaucoup."], alt: ["On voyage beaucoup."], hint: "nous voyag…ons", exp: "Like manger: <span class='fr'>nous voyageons</span>. beaucoup (a lot) goes right after the verb." },
      { t: "teach", topic: "erspelling", html: `
<h4>acheter, préférer, appeler : je, tu, il et ils changent</h4>
<div class="rule">When the ending is silent (je, tu, il / elle / on, ils / elles), the stem changes. With nous and vous, the ending is pronounced, so the stem stays like the infinitive. Draw a boot around the four forms that change.
<table><tr><th>Person</th><th>acheter (to buy)</th><th>préférer (to prefer)</th><th>appeler (to call)</th></tr>
<tr><td>je / j'</td><td><span class="fr">j'ach<b>è</b>te</span></td><td><span class="fr">je préf<b>è</b>re</span></td><td><span class="fr">j'appe<b>ll</b>e</span></td></tr>
<tr><td>tu</td><td><span class="fr">tu achètes</span></td><td><span class="fr">tu préfères</span></td><td><span class="fr">tu appelles</span></td></tr>
<tr><td>il / elle / on</td><td><span class="fr">il achète</span></td><td><span class="fr">elle préfère</span></td><td><span class="fr">il appelle</span></td></tr>
<tr class="dim"><td>nous</td><td><span class="fr">nous achetons</span></td><td><span class="fr">nous préférons</span></td><td><span class="fr">nous appelons</span></td></tr>
<tr class="dim"><td>vous</td><td><span class="fr">vous achetez</span></td><td><span class="fr">vous préférez</span></td><td><span class="fr">vous appelez</span></td></tr>
<tr><td>ils / elles</td><td><span class="fr">ils achètent</span></td><td><span class="fr">elles préfèrent</span></td><td><span class="fr">ils appellent</span></td></tr></table>
You already know this rule from Lesson 1: <span class="fr">je m'appelle</span> (two l), <span class="fr">vous vous appelez</span> (one l). It is the verb appeler. So: <span class="fr">Mes parents s'appellent Ravi et Meena.</span><br><br>
Like aimer, <b>préférer</b> takes le, la, l', les: <span class="fr">Je préfère le thé.</span><br>
One more: <b>payer</b> (to pay): <span class="fr">je paie</span> (also written <span class="fr">je paye</span>), <span class="fr">nous payons</span>.</div>
<div class="mistake">✗ <i>nous achètons</i> → ✓ <span class="fr">nous achetons</span> (no change with nous)<br>✗ <i>je préfére</i> → ✓ <span class="fr">je préfère</span><br>✗ <i>j'appele</i> → ✓ <span class="fr">j'appelle</span></div>
`},
      { t: "video", key: "stem" },
      { t: "mc", kid: "b1", q: "Inside or outside the boot? <b>nous</b> + acheter", o: ["outside: no change (achetons)", "inside: è (achètons)"], a: 0, exp: "With nous the ending -ons is pronounced, so the stem does not change: <span class='fr'>nous achetons</span>." },
      { t: "type", kid: "b2", q: "Écrivez la forme : <b>acheter · tu</b>", a: ["achètes"], alt: ["tu achètes"], hint: "tu is inside the boot: è", exp: "<span class='fr'>tu achètes</span>: silent ending, so è." },
      { t: "type", kid: "b3", q: "Écrivez la forme : <b>préférer · nous</b>", a: ["préférons"], alt: ["nous préférons"], hint: "nous is outside the boot", exp: "<span class='fr'>nous préférons</span>: both é stay, like the infinitive." },
      { t: "type", kid: "b4", q: "Écrivez la forme : <b>appeler · ils</b>", a: ["appellent"], alt: ["ils appellent"], hint: "ils is inside the boot: ll", exp: "<span class='fr'>ils appellent</span>: double l, silent -ent." },
      { t: "type", kid: "b5", q: "Écrivez la forme : <b>préférer · elle</b>", a: ["préfère"], alt: ["elle préfère"], hint: "elle is inside the boot: è", exp: "<span class='fr'>elle préfère</span>: the second é becomes è." },
      { t: "mc", q: "j'___ (acheter)", o: ["achete", "achète", "acheté"], a: 1, exp: "je: silent ending, so the e becomes è: <span class='fr'>j'achète</span>." },
      { t: "mc", q: "nous ___ (acheter)", o: ["achetons", "achètons"], a: 0, exp: "With nous, the ending -ons is pronounced, so no change: <span class='fr'>nous achetons</span>." },
      { t: "gaps", q: "Complétez avec préférer :", text: "Je ___ le thé, mais mon mari ___ le café.", a: [["préfère"], ["préfère"]], hint: "je … / il …", exp: "Both are inside the boot (je, il): the second é becomes è: <span class='fr'>je préfère</span>, <span class='fr'>il préfère</span>." },
      { t: "type", q: "Traduisez : <b>They (men) prefer football.</b>", a: ["Ils préfèrent le football."], alt: ["Ils préfèrent le foot."], hint: "ils préf…rent + le …", exp: "ils is inside the boot: <span class='fr'>ils préfèrent</span>, and préférer takes the article: <span class='fr'>le football</span>." },
      { t: "gaps", q: "Complétez avec appeler :", text: "Elle ___ sa mère et nous ___ nos amis.", a: [["appelle"], ["appelons"]], hint: "elle → ll / nous → one l", exp: "Gap 1: elle is inside the boot: <span class='fr'>elle appelle</span>, double l. Gap 2: nous is outside: <span class='fr'>nous appelons</span>, one l." },
      { t: "type", q: "Traduisez : <b>I call my parents.</b>", a: ["J'appelle mes parents."], hint: "j'appe…e + mes", exp: "<span class='fr'>j'appelle</span>, double l, like je m'appelle. parents is plural: <span class='fr'>mes parents</span>." },
      { t: "mc", q: "Trouvez l'erreur : <i>Mes enfants s'appelent Sara et Adam.</i>", o: ["Mes enfants s'appellent Sara et Adam.", "Mes enfants s'appelons Sara et Adam.", "Mes enfants appelent Sara et Adam."], a: 0, exp: "ils (mes enfants) is inside the boot: double l, <span class='fr'>s'appellent</span>." },
      { t: "mc", q: "je ___ (payer)", o: ["paie", "payons", "payez"], a: 0, exp: "<span class='fr'>je paie</span> (je paye is also correct). payons is for nous, payez for vous." },
      { t: "oral", kid: "o3", mode: "cue", title: "Transformez la phrase à voix haute", items: [{"cue": "I prefer tea.", "fr": "Je préfère le thé."}, {"cue": "We eat together.", "fr": "Nous mangeons ensemble."}, {"cue": "<span class='fr'>J'achète des livres.</span> → nous", "fr": "Nous achetons des livres."}, {"cue": "<span class='fr'>Nous commençons.</span> → je", "fr": "Je commence."}, {"cue": "My children are called Sara and Adam.", "fr": "Mes enfants s'appellent Sara et Adam."}, {"cue": "I call my parents.", "fr": "J'appelle mes parents."}] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : 4 questions sur les gens autour de vous", isBreak: true },
  /* ===================== STAGE 4: PRONOMINAL VERBS ===================== */
  {
    id: "s4", part: 2, minutes: 18, title: "Les verbes pronominaux : je me lève, je m'habille",
    exam: { tcf: "You cannot tell a day in French without these verbs: <span class='fr'>je me lève</span>, <span class='fr'>je me couche</span>. Students often forget the small word (<i>je lève à 7 heures</i>) or use the wrong one (<i>nous se levons</i>). The examiner notices both at once.",
      tef: "You cannot tell a day in French without these verbs, and in Section A they are the questions about habits: <span class='fr'>Vous vous levez tôt ?</span> Students often forget the small word (<i>vous levez tôt ?</i>) or use the wrong one (<i>nous se levons</i>). The examiner notices both at once." },
    blocks: [
      { t: "teach", topic: "pronominal", html: `
<h4>Je me lave : le verbe et un petit mot en plus</h4>
<div class="rule">Some verbs have a small extra word that points back to the same person: <b>se laver</b> = to wash (yourself). The endings are normal -er endings.
<table><tr><th>Person</th><th>Small word</th><th>se laver (to wash)</th></tr>
<tr><td>je</td><td>me / m'</td><td><span class="fr">je me lave</span></td></tr>
<tr><td>tu</td><td>te / t'</td><td><span class="fr">tu te laves</span></td></tr>
<tr><td>il / elle / on</td><td>se / s'</td><td><span class="fr">elle se lave</span></td></tr>
<tr><td>nous</td><td>nous</td><td><span class="fr">nous nous lavons</span></td></tr>
<tr><td>vous</td><td>vous</td><td><span class="fr">vous vous lavez</span></td></tr>
<tr><td>ils / elles</td><td>se / s'</td><td><span class="fr">ils se lavent</span></td></tr></table>
Before a vowel or a silent h: <b>m', t', s'</b>. You know one already: <span class="fr">je m'appelle</span> = I call myself.</div>
<h4>Les verbes de la journée</h4>
<div class="rule"><table><tr><th>Verb</th><th>English</th><th>je…</th></tr>
<tr><td><span class="fr">se réveiller</span></td><td>to wake up</td><td><span class="fr">je me réveille</span></td></tr>
<tr><td><span class="fr">se lever</span></td><td>to get up</td><td><span class="fr">je me lève</span> (è, like acheter), <span class="fr">nous nous levons</span></td></tr>
<tr><td><span class="fr">se doucher</span></td><td>to take a shower</td><td><span class="fr">je me douche</span></td></tr>
<tr><td><span class="fr">s'habiller</span></td><td>to get dressed</td><td><span class="fr">je m'habille</span></td></tr>
<tr><td><span class="fr">se reposer</span></td><td>to rest</td><td><span class="fr">je me repose</span></td></tr>
<tr><td><span class="fr">se promener</span></td><td>to go for a walk</td><td><span class="fr">je me promène</span> (è), <span class="fr">nous nous promenons</span></td></tr>
<tr><td><span class="fr">se coucher</span></td><td>to go to bed</td><td><span class="fr">je me couche</span></td></tr></table></div>
<h4>Quand ? Mots utiles</h4>
<div class="rule"><span class="fr">le matin</span> (in the morning), <span class="fr">le midi</span> (at lunchtime), <span class="fr">le soir</span> (in the evening), <span class="fr">le week-end</span> (on the weekend), <span class="fr">tous les jours</span> (every day), <span class="fr">tôt</span> (early), <span class="fr">tard</span> (late). The exact time (7 heures) comes in a later lesson.</div>
<div class="mistake">✗ <i>Je lève tôt.</i> → ✓ <span class="fr">Je me lève tôt.</span> Without me, it means \"I lift\" something.<br>✗ <i>Nous se levons.</i> → ✓ <span class="fr">Nous nous levons.</span> The small word matches the person: nous… nous.</div>
`},
      { t: "video", key: "refl" },
      { t: "type", kid: "p1", q: "Écrivez avec le petit mot : <b>se laver · je</b>", a: ["je me lave"], hint: "je → me", exp: "<span class='fr'>je me lave</span>" },
      { t: "type", kid: "p2", q: "Écrivez avec le petit mot : <b>se coucher · tu</b>", a: ["tu te couches"], hint: "tu → te, ending -es", exp: "<span class='fr'>tu te couches</span>" },
      { t: "type", kid: "p3", q: "Écrivez avec le petit mot : <b>s'habiller · il</b>", a: ["il s'habille"], hint: "se → s' before the silent h", exp: "<span class='fr'>il s'habille</span>: s' before a silent h." },
      { t: "type", kid: "p4", q: "Écrivez avec le petit mot : <b>se reposer · nous</b>", a: ["nous nous reposons"], hint: "nous… nous", exp: "<span class='fr'>nous nous reposons</span>: nous twice." },
      { t: "mc", q: "Tu ___ lèves tôt ?", o: ["me", "te", "se"], a: 1, exp: "The small word matches the person: tu → <span class='fr'>te</span>. <span class='fr'>Tu te lèves tôt ?</span>" },
      { t: "mc", q: "Elle ___ habille.", o: ["se", "s'", "m'"], a: 1, exp: "elle → se, and before the silent h of habille, se becomes <span class='fr'>s'</span>: <span class='fr'>elle s'habille</span>." },
      { t: "gaps", q: "Complétez avec le petit mot :", text: "Nous ___ couchons tard, mais vous ___ couchez tôt.", a: [["nous"], ["vous"]], hint: "nous… nous / vous… vous", exp: "Gap 1: with nous, the small word is also <span class='fr'>nous</span>. Gap 2: with vous, it is <span class='fr'>vous</span>. Yes, the word comes twice." },
      { t: "gaps", q: "Complétez avec la bonne forme du verbe :", text: "Le matin, je me ___ (lever) et je me ___ (doucher).", a: [["lève"], ["douche"]], hint: "lever → è with je", exp: "Gap 1: je is inside the boot, like acheter: <span class='fr'>je me lève</span>. Gap 2: a normal -er verb: <span class='fr'>je me douche</span>." },
      { t: "type", q: "Traduisez : <b>I get up early.</b>", a: ["Je me lève tôt."], hint: "je me l…ve + tôt", exp: "<span class='fr'>Je me lève tôt.</span> Don't forget me, and the è." },
      { t: "type", q: "Traduisez : <b>They (women) rest on the weekend.</b>", a: ["Elles se reposent le week-end."], hint: "elles se … + le week-end", exp: "elles → <span class='fr'>se</span>, ending -ent (silent): <span class='fr'>elles se reposent</span>. On the weekend = <span class='fr'>le week-end</span>." },
      { t: "order", q: "Construisez : <b>We go for a walk in the evening.</b>", w: ["Nous", "nous", "promenons", "le", "soir."], exp: "<span class='fr'>Nous nous promenons</span>: nous twice, and no è with nous." },
      { t: "teach", topic: "pronominal", html: `
<h4>La négation et la question</h4>
<div class="rule"><b>ne</b> goes before the small word, <b>pas</b> after the verb. The small word stays glued to the verb.
<table><tr><th>Positive</th><th>Negative</th></tr>
<tr><td><span class="fr">Je me lève tôt.</span></td><td><span class="fr">Je ne me lève pas tôt.</span></td></tr>
<tr><td><span class="fr">Il s'habille.</span></td><td><span class="fr">Il ne s'habille pas.</span></td></tr>
<tr><td><span class="fr">Nous nous reposons.</span></td><td><span class="fr">Nous ne nous reposons pas.</span></td></tr></table>
Questions, as in Lesson 1: same sentence with your voice going up, or est-ce que in front.<br>
<span class="fr">Vous vous levez tôt ?</span> <span class="fr">Est-ce que tu te couches tard ?</span></div>
<div class="mistake">✗ <i>Je me ne lève pas.</i> → ✓ <span class="fr">Je ne me lève pas.</span> ne comes first.</div>
`},
      { t: "mc", q: "Mettez à la forme négative : <span class='fr'>Je me couche tard.</span>", o: ["Je ne me couche pas tard.", "Je me ne couche pas tard.", "Je ne couche me pas tard."], a: 0, exp: "ne before me, pas after the verb: <span class='fr'>Je ne me couche pas tard.</span>" },
      { t: "type", q: "Traduisez : <b>She doesn't get up early.</b>", a: ["Elle ne se lève pas tôt."], hint: "elle ne se … pas tôt", exp: "ne + se + verb + pas: <span class='fr'>Elle ne se lève pas tôt.</span> è with elle." },
      { t: "type", q: "Demandez (avec vous) : <b>Do you go to bed late?</b>", a: ["Vous vous couchez tard ?"], alt: ["Est-ce que vous vous couchez tard ?", "Vous couchez-vous tard ?"], hint: "vous vous … ez + tard", exp: "<span class='fr'>Vous vous couchez tard ?</span> vous twice, voice going up." },
      { t: "order", q: "Construisez : <b>My husband doesn't wake up early.</b>", w: ["Mon", "mari", "ne", "se", "réveille", "pas", "tôt."], exp: "<span class='fr'>Mon mari ne se réveille pas tôt.</span> mon mari = il, so the small word is se." },
      { t: "oral", kid: "o4", mode: "cue", title: "Transformez la phrase à voix haute", items: [{"cue": "I get up early.", "fr": "Je me lève tôt."}, {"cue": "<span class='fr'>Je me couche tard.</span> → nous", "fr": "Nous nous couchons tard."}, {"cue": "<span class='fr'>Je me lève tôt.</span> → negative", "fr": "Je ne me lève pas tôt."}, {"cue": "Do you go to bed late? (vous)", "fr": "Vous vous couchez tard ?"}, {"cue": "She gets dressed.", "fr": "Elle s'habille."}, {"cue": "They (women) rest on the weekend.", "fr": "Elles se reposent le week-end."}] }
    ]
  },
  /* ===================== STAGE 5: MY DAY ===================== */
  {
    id: "s5", part: 2, minutes: 12, title: "Raconter sa journée : d'abord, ensuite, après, enfin",
    exam: { tcf: "<span class='fr'>Parlez-moi de votre journée.</span> A list of verbs is not an answer. Order words (d'abord, ensuite, après, enfin) and time words (le matin, le soir) turn your verbs into a real story, and that is what the examiner rewards.",
      tef: "Telling your day is a basic skill for Section B and for the writing test. A list of verbs is not enough: order words (d'abord, ensuite, après, enfin) and time words (le matin, le soir) turn your verbs into a real story, and that is what the examiner rewards." },
    blocks: [
      { t: "teach", topic: "routine", html: `
<h4>Les verbes de tous les jours</h4>
<div class="rule">All are regular -er verbs:
<table><tr><th>Verb</th><th>English</th></tr>
<tr><td><span class="fr">déjeuner</span></td><td>to have lunch</td></tr>
<tr><td><span class="fr">dîner</span></td><td>to have dinner</td></tr>
<tr><td><span class="fr">cuisiner</span></td><td>to cook</td></tr>
<tr><td><span class="fr">rentrer à la maison</span></td><td>to go home</td></tr>
<tr><td><span class="fr">regarder la télé</span></td><td>to watch TV</td></tr>
<tr><td><span class="fr">écouter la radio</span></td><td>to listen to the radio</td></tr></table>
New words: <span class="fr">mes collègues</span> (my colleagues), <span class="fr">avec</span> (with), <span class="fr">ensemble</span> (together).</div>
<h4>Dans quel ordre ?</h4>
<div class="rule"><span class="fr">d'abord</span> (first), <span class="fr">ensuite</span> (then), <span class="fr">après</span> (after that), <span class="fr">enfin</span> (finally).<br><br>
<span class="fr">Le matin, je me lève tôt. D'abord, je me douche, ensuite je m'habille. Après, je mange et je commence le travail. Le midi, je déjeune avec mes collègues. Le soir, je rentre à la maison, je cuisine et je regarde la télé. Enfin, je me couche.</span></div>
<div class="mistake">✗ <i>Je regarde à la télé.</i> → ✓ <span class="fr">Je regarde la télé.</span> (no à after regarder)<br>✗ <i>Je rentre la maison.</i> → ✓ <span class="fr">Je rentre à la maison.</span></div>
`},
      { t: "video", key: "routine" },
      { t: "mc", q: "<span class='fr'>ensuite</span> means…", o: ["then", "first", "finally"], a: 0, exp: "<span class='fr'>ensuite</span> = then. first = <span class='fr'>d'abord</span>, finally = <span class='fr'>enfin</span>." },
      { t: "order", q: "Construisez : <b>First I take a shower, then I get dressed.</b>", w: ["D'abord,", "je", "me", "douche,", "ensuite", "je", "m'habille."], exp: "<span class='fr'>D'abord</span> first, <span class='fr'>ensuite</span> then. m' before the silent h." },
      { t: "gaps", q: "Complétez avec la bonne forme du verbe :", text: "Le soir, je ___ (rentrer) à la maison et je ___ (cuisiner).", a: [["rentre"], ["cuisine"]], hint: "je → -e", exp: "Both are regular -er verbs: je → -e: <span class='fr'>je rentre</span>, <span class='fr'>je cuisine</span>." },
      { t: "mc", q: "<span class='fr'>Le soir, je regarde ___ télé.</span>", o: ["la", "à la", "de la"], a: 0, exp: "No à after regarder: <span class='fr'>je regarde la télé</span>." },
      { t: "type", q: "Traduisez : <b>We have lunch with our colleagues.</b>", a: ["Nous déjeunons avec nos collègues."], alt: ["On déjeune avec nos collègues."], hint: "nous déjeun… avec nos …", exp: "nous → -ons: <span class='fr'>nous déjeunons</span>. our + plural = <span class='fr'>nos</span> (Lesson 2)." },
      { t: "type", q: "Traduisez : <b>In the evening, they (men) watch TV.</b>", a: ["Le soir, ils regardent la télé."], alt: ["Le soir ils regardent la télé.", "Ils regardent la télé le soir."], hint: "le soir, ils … -ent la télé", exp: "In the evening = <span class='fr'>le soir</span>, no word for \"in\". ils → -ent (silent): <span class='fr'>ils regardent</span>." },
      { t: "oral", kid: "o5", mode: "cue", title: "Racontez à voix haute", items: [{"cue": "First I take a shower, then I get dressed.", "fr": "D'abord, je me douche, ensuite je m'habille."}, {"cue": "In the evening, I go home and I cook.", "fr": "Le soir, je rentre à la maison et je cuisine."}, {"cue": "At lunchtime, I have lunch with my colleagues.", "fr": "Le midi, je déjeune avec mes collègues."}, {"cue": "I watch TV.", "fr": "Je regarde la télé."}, {"cue": "Finally, I go to bed.", "fr": "Enfin, je me couche."}] }
    ]
  },
  /* ===================== STAGE 6: LISTENING ===================== */
  {
    id: "s6", part: 2, minutes: 10, title: { tcf: "TCF, compréhension orale : Deux collègues parlent de leur journée", tef: "TEF, compréhension orale : Deux collègues parlent de leur journée" },
    exam: { tcf: "In the TCF listening test each recording plays <b>only once</b>, and the question comes <b>after</b> it. Train for that: press Écouter <b>before</b> you read the questions, listen once, then answer. Listen again only to check (two listens at most), then open the transcript.",
      tef: "In the TEF listening test (40 questions in 40 minutes), dialogues about habits are common. Read the questions first, then listen. Here you may listen again, but try to answer after one or two listens before you open the transcript." },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> The listening test (39 questions, 35 minutes) starts with short everyday dialogues and messages on familiar topics. Each recording plays <b>once</b>, then you see the question and choose one answer. This dialogue trains exactly that.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> The listening test (40 questions, 40 minutes) starts with short everyday conversations, then public announcements and phone messages. Each recording plays <b>once</b>, and you read the questions <b>before</b> it starts. This dialogue trains exactly that.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the title and guess the topic (a phone call, a school, a job).</li><li><b>During:</b> listen for names, numbers, places, and <i>ne … pas</i> (it changes the answer).</li><li><b>After:</b> the question appears only now. Answer at once: your first idea is usually right.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the questions and find the key word in each one (<i>où, quel âge, qui</i>, a job, a place).</li><li><b>During:</b> listen only for those answers. Names, numbers and <i>ne … pas</i> matter most.</li><li><b>After:</b> answer at once, then go to the next question. Don't stay on one question.</li></ol></div>" } },
      { t: "listen", id: "d1", title: "Kwame and Priya at the hospital, in the morning",
        intro: "Kwame and Priya work in a hospital in Toronto. They talk before work. New words: <span class='fr'>un peu</span> = a little (Lesson 2), <span class='fr'>la nuit</span> = at night, <span class='fr'>avec plaisir</span> = with pleasure.",
        lines: [
          { who: "Kwame", v: "m", fr: "Bonjour Priya ! Tu es fatiguée ?" },
          { who: "Priya", v: "f", fr: "Oui, un peu. Je me lève très tôt et je me couche tard." },
          { who: "Kwame", v: "m", fr: "Tu commences le travail tôt ?" },
          { who: "Priya", v: "f", fr: { tcf: "Oui, je commence tôt. Et le soir, j'étudie le français pour le TCF.", tef: "Oui, je commence tôt. Et le soir, j'étudie le français pour le TEF." } },
          { who: "Kwame", v: "m", fr: "Moi, je ne me lève pas tôt. Je travaille la nuit, et le matin, je me repose." },
          { who: "Priya", v: "f", fr: "Et le week-end, tu te reposes aussi ?" },
          { who: "Kwame", v: "m", fr: "Non, le week-end, je me promène avec mes enfants. Ils sont petits et très actifs !" },
          { who: "Priya", v: "f", fr: "Mes enfants sont grands. Ils préfèrent la télé !" },
          { who: "Kwame", v: "m", fr: "Tu déjeunes avec nous le midi ? Nous mangeons ensemble." },
          { who: "Priya", v: "f", fr: "Oui, avec plaisir !" }
        ] },
      { t: "mc", topic: "listening", q: "Priya est…", o: ["un peu fatiguée", "très contente", "sérieuse"], a: 0, exp: "Kwame asks <span class='fr'>Tu es fatiguée ?</span> and Priya says <span class='fr'>Oui, un peu.</span>" },
      { t: "mc", topic: "listening", q: "Pourquoi Priya est fatiguée ? Elle…", o: ["se lève tôt et se couche tard", "travaille la nuit", "se promène le week-end"], a: 0, exp: "Priya says <span class='fr'>Je me lève très tôt et je me couche tard.</span>" },
      { t: "mc", topic: "listening", q: "Le soir, Priya…", o: ["regarde la télé", "étudie le français", "cuisine"], a: 1, exp: { tcf: "<span class='fr'>Le soir, j'étudie le français pour le TCF.</span>", tef: "<span class='fr'>Le soir, j'étudie le français pour le TEF.</span>" } },
      { t: "mc", topic: "listening", q: "Kwame travaille…", o: ["le matin", "la nuit", "le week-end"], a: 1, exp: "Kwame says <span class='fr'>Je travaille la nuit, et le matin, je me repose.</span>" },
      { t: "mc", topic: "listening", q: "Le week-end, Kwame…", o: ["se repose", "se promène avec ses enfants", "travaille"], a: 1, exp: "<span class='fr'>Non, le week-end, je me promène avec mes enfants.</span> The non answers Priya's question about resting." },
      { t: "mc", topic: "listening", q: "Les enfants de Kwame sont…", o: ["grands et calmes", "petits et très actifs", "grands et sportifs"], a: 1, exp: "<span class='fr'>Ils sont petits et très actifs !</span> Priya's children are the tall ones." },
      { t: "mc", topic: "listening", q: "Les enfants de Priya préfèrent…", o: ["le sport", "la télé", "la radio"], a: 1, exp: "Priya says <span class='fr'>Ils préfèrent la télé !</span>" },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Je ne me lève pas tôt.'>Écouter</button>", a: ["Je ne me lève pas tôt."], hint: "A negative sentence with se lever", exp: "<span class='fr'>Je ne me lève pas tôt.</span> ne, then me, then the verb with è, then pas." },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Nous mangeons ensemble.'>Écouter</button>", a: ["Nous mangeons ensemble."], hint: "nous + manger", exp: "<span class='fr'>Nous mangeons ensemble.</span> Don't forget the e of mangeons." },
      { t: "oral", kid: "o6", mode: "shadow", title: "Écho et shadowing sur le dialogue", line: "d1" }
    ]
  },
  /* ===================== STAGE 7: TCF TASK 1 ===================== */
  {
    id: "s7", exam_only: "tcf", part: 2, minutes: 23, tcf: true, title: "TCF, tâches 1 et 2 : parler de sa journée, poser des questions",
    exam: "When the examiner asks about your day, don't answer with one sentence. Three or four short sentences linked by <span class='fr'>d'abord</span>, <span class='fr'>ensuite</span>, <span class='fr'>après</span>, plus one negative or one preference (<span class='fr'>je préfère…</span>), show a real A1 level and more.",
    blocks: [
      { t: "teach", html: `
<h4>Les nouvelles questions de l'examinateur</h4>
<div class="rule"><table><tr><th>The examiner asks</th><th>Meaning</th><th>Your answer starts with</th></tr>
<tr><td><span class="fr">Parlez-moi de votre journée.</span></td><td>Tell me about your day.</td><td><span class="fr">Le matin, je me lève… D'abord… ensuite…</span></td></tr>
<tr><td><span class="fr">Vous vous levez tôt ?</span></td><td>Do you get up early?</td><td><span class="fr">Oui, je me lève tôt. / Non, je ne me lève pas tôt.</span></td></tr>
<tr><td><span class="fr">Qu'est-ce que vous faites le soir ?</span></td><td>What do you do in the evening?</td><td><span class="fr">Le soir, je cuisine, je regarde…</span></td></tr>
<tr><td><span class="fr">Qu'est-ce que vous faites le week-end ?</span></td><td>What do you do on the weekend?</td><td><span class="fr">Le week-end, je me repose, je me promène…</span></td></tr>
<tr><td><span class="fr">Vous préférez le matin ou le soir ?</span></td><td>Do you prefer the morning or the evening?</td><td><span class="fr">Je préfère le …</span></td></tr>
<tr><td><span class="fr">Vos amis sont comment ?</span></td><td>What are your friends like?</td><td><span class="fr">Mes amis sont …</span></td></tr></table>
<span class="fr">faites</span> is a form of the verb faire (to do), which comes in a later lesson. Today you only need to understand the question: answer with your own verbs.</div>
<h4>Réponse modèle (seulement le français des leçons 1 à 3)</h4>
<div class="tip">Nouveau mot : <span class="fr">parce que</span> = because. It gives a reason: <span class="fr">Je me lève tôt, parce que je commence le travail tôt.</span></div>
<div class="model"><span class="fr">Je me lève tôt, parce que je commence le travail tôt. D'abord, je me douche, ensuite je m'habille et je mange avec mes enfants. Le midi, je déjeune avec mes collègues. Ils sont très sympathiques. Le soir, je rentre à la maison et je cuisine. Je ne regarde pas la télé : je préfère la radio. Enfin, je me couche tard.</span></div>
<p class="small">Why this answer works: order words, a negative sentence, a preference, a description with a plural adjective, and the verbs of today. Every sentence is short and correct.</p>
<div class="tcf">The examiner may stop you after three or four sentences with a new question. That is normal and a good sign: it means you gave a full answer.</div>
`},
      { t: "teach", kid: "st1", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1.</b> Answer every question in <b>two sentences</b>: the answer, then one detail. Never one word. If you need a second, say <span class=\"fr\">Alors…</span> (so…) and go on. If you don't understand: <span class=\"fr\">Pardon ? Vous pouvez répéter, s'il vous plaît ?</span></div><div class=\"rule\"><b>Modèle à réutiliser</b> (change the words in … for your own):<ul style=\"margin:4px 0\"><li><span class=\"fr\">Le matin, je me lève tôt / tard.</span></li><li><span class=\"fr\">D'abord, je …, ensuite, je …</span></li><li><span class=\"fr\">Après, je …, enfin, je me couche.</span></li><li><span class=\"fr\">Le week-end, je …</span></li></ul></div>" },
      { t: "mc", topic: "routine", q: "<span class='fr'>Parlez-moi de votre journée.</span> The best answer for the exam:", o: ["Je me lève, je travaille, je me couche.", "Le matin, je me lève tôt. D'abord, je me douche, ensuite je commence le travail. Le soir, je cuisine.", "Ma journée est bien."], a: 1, exp: "Time words and order words turn a list into a real answer." },
      { t: "mc", topic: "pronominal", q: "<span class='fr'>Vous vous levez tôt ?</span> You get up late. The best answer:", o: ["Non.", "Non, je ne me lève pas tôt. Je commence le travail le midi.", "Non, je me ne lève pas tôt."], a: 1, exp: "Correct negative (ne + me + verb + pas) plus a reason." },
      { t: "mc", topic: "erspelling", q: "<span class='fr'>Vous préférez le matin ou le soir ?</span> The best answer:", o: ["Je préfère le soir, parce que je suis calme.", "Je préfére le soir.", "Le soir."], a: 0, exp: "<span class='fr'>je préfère</span> with è, and a reason with parce que." },
      { t: "type", topic: "routine", q: "Répondez avec <b>le week-end</b> et <b>se reposer</b> : <span class='fr'>Qu'est-ce que vous faites le week-end ?</span>", a: ["Le week-end, je me repose."], alt: ["Le week-end je me repose.", "Je me repose le week-end."], hint: "le week-end, je me …", exp: "Answer with your own verb, not faire: <span class='fr'>Le week-end, je me repose.</span>" },
      { t: "type", topic: "adjplural", q: "Répondez (your friends are calm and kind) : <span class='fr'>Vos amis sont comment ?</span>", a: ["Mes amis sont calmes et gentils."], alt: ["Ils sont calmes et gentils.", "Mes amis sont gentils et calmes."], hint: "mes amis sont … + s", exp: "Plural adjectives: <span class='fr'>calmes</span>, <span class='fr'>gentils</span>." },
      { t: "order", topic: "routine", q: "Construisez une réponse d'examen : <b>In the evening, I go home and I cook.</b>", w: ["Le", "soir,", "je", "rentre", "à", "la", "maison", "et", "je", "cuisine."], exp: "<span class='fr'>Le soir, je rentre à la maison et je cuisine.</span>" },
      { t: "builder" },
      { t: "oral", kid: "o7", mode: "talk", title: "Votre journée, 3 fois", prompt: "Parlez-moi de votre journée.", rounds: [60, 45, 30], check: "Time words (le matin, le soir) and order words (d'abord, ensuite)? <i>je me lève</i> with me? One negative? Fix one thing, then go again, faster.", model: "Le matin, je me lève tôt. D'abord, je me douche, ensuite je m'habille. Après, je commence le travail. Le soir, je rentre à la maison et je cuisine. Enfin, je me couche.", useBuilder: true },
      { t: "teach", kid: "t2", html: "<h4>TCF, tâche 2 : poser des questions</h4><div class=\"info\"><b>The real Task 2.</b> It lasts 5 min 30: 2 minutes to prepare, then about 3 min 30 of conversation. The examiner plays a role in an everyday situation, and <b>you</b> ask the questions to get information. Here is an easy A1 version, with only the French you know.</div><div class=\"advert\"><p><b>Sujet</b></p><p><span class=\"fr\">Vous cherchez un partenaire pour parler français.</span> <span class=\"fr\">Vous parlez avec Sami, un étudiant.</span> <span class=\"fr\">Posez des questions sur sa journée.</span></p></div><p class=\"small\">posez des questions = ask questions, sa journée = his day.</p><div class=\"rule\"><table><tr><th>You want to know…</th><th>You ask</th></tr><tr><td>if he gets up early</td><td><span class=\"fr\">Vous vous levez tôt ?</span></td></tr><tr><td>if he works in the morning</td><td><span class=\"fr\">Vous travaillez le matin ?</span></td></tr><tr><td>if he eats at home at noon</td><td><span class=\"fr\">Vous mangez à la maison le midi ?</span></td></tr><tr><td>what he does in the evening</td><td><span class=\"fr\">Le soir, vous cuisinez ? Vous regardez la télé ?</span></td></tr><tr><td>if he goes to bed late</td><td><span class=\"fr\">Vous vous couchez tard ?</span></td></tr><tr><td>if he goes for walks at the weekend</td><td><span class=\"fr\">Vous vous promenez le week-end ?</span></td></tr></table></div><div class=\"tcf\">In Task 2 the examiner answers briefly. Listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Oui.</span>, then ask the next question. Students lose points when they stop after two questions.</div>" },
      { t: "teach", kid: "st2", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 2.</b><ol style=\"margin:4px 0\"><li>In the 2 minutes of preparation, write <b>one key word per question</b> (tôt, le soir, combien…), not full sentences.</li><li>Start with <span class=\"fr\">Bonjour madame / monsieur !</span>, then ask one question at a time with <span class=\"fr\">vous</span>.</li><li>Listen to the answer, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then go to your next key word.</li></ol></div>" },
      { t: "mc", kid: "t2b", topic: "questions", q: "In TCF Task 2, you mainly…", o: ["ask the examiner questions to get information", "answer questions about yourself", "read a text out loud"], a: 0, exp: "Task 2 = <b>you</b> ask. The examiner plays a role and answers. Task 1 is the part where you answer about yourself." },
      { t: "type", kid: "t2c", topic: "questions", q: "Demandez à Sami (avec vous) : <b>Do you get up early?</b>", a: ["Vous vous levez tôt ?"], alt: ["Est-ce que vous vous levez tôt ?"], hint: "vous vous + -ez", exp: "<span class='fr'>Vous vous levez tôt ?</span> vous twice with a pronominal verb." },
      { t: "type", kid: "t2d", topic: "questions", q: "Demandez à Sami (avec vous) : <b>Do you go for walks at the weekend?</b>", a: ["Vous vous promenez le week-end ?"], alt: ["Est-ce que vous vous promenez le week-end ?"], hint: "vous vous promenez", exp: "<span class='fr'>Vous vous promenez le week-end ?</span> No è with vous." },
      { t: "oral", kid: "t2o", mode: "talk", title: "Tâche 2 : vos questions, 3 fois", prompt: "Préparez vos questions (2 minutes), puis posez six questions à Sami sur sa journée.", rounds: [90, 70, 50], check: "Did you use <i>vous</i> in every question? Did your voice go up at the end? Did you ask at least five questions without stopping?", model: "Bonjour Sami ! Vous vous levez tôt ? Vous travaillez le matin ? Vous mangez à la maison le midi ? Le soir, vous cuisinez ? Vous vous couchez tard ? Vous vous promenez le week-end ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 7 (TEF): SECTION A ===================== */
  {
    id: "s7e", exam_only: "tef", part: 2, minutes: 15, tcf: true, title: "TEF, section A : appeler pour une colocation",
    exam: "In Section A (5 minutes) you phone about an <b>advertisement</b> and obtain about ten pieces of information from the examiner. Questions about people and habits are perfect here, because each answer gives you the next question.",
    blocks: [
      { t: "teach", html: `
<div class="info"><b>The real Section A.</b> Adverts for a room in a shared apartment (<span class="fr">une colocation</span>) are very common. You must find out who lives there, what they are like and how they live, before you say yes.</div>
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Cherche colocataire calme, appartement à Montréal.</span> <span class="fr">Nous sommes trois étudiants sérieux.</span> <span class="fr">Appelez Kofi.</span></p></div>
<p class="small">cherche = is looking for, colocataire = roommate, appelez = call.</p>
<h4>Les questions pour obtenir des informations</h4>
<div class="rule">You phone Kofi. He is a stranger: always use <b>vous</b>, and let your voice go up at the end.
<table><tr><th>You want to know…</th><th>You ask</th></tr>
<tr><td>how many people live there</td><td><span class="fr">Vous êtes combien ?</span> (Lesson 2: nous sommes quatre)</td></tr>
<tr><td>what the roommates are like</td><td><span class="fr">Les colocataires sont comment ?</span></td></tr>
<tr><td>if they get up early</td><td><span class="fr">Vous vous levez tôt ?</span></td></tr>
<tr><td>if they go to bed late</td><td><span class="fr">Vous vous couchez tard ?</span></td></tr>
<tr><td>if they eat together</td><td><span class="fr">Vous mangez ensemble le soir ?</span></td></tr>
<tr><td>if they cook</td><td><span class="fr">Vous cuisinez ?</span></td></tr>
<tr><td>if they prefer calm</td><td><span class="fr">Vous préférez le calme ?</span></td></tr></table></div>
<div class="mistake">✗ <i>Vous levez tôt ?</i> → ✓ <span class="fr">Vous vous levez tôt ?</span> (vous twice)<br>✗ <i>Tu te couches tard ?</i> on the phone → ✓ <span class="fr">Vous vous couchez tard ?</span></div>
<div class="tcf">Start politely, then chain your questions: <span class="fr">Bonjour, je vous appelle pour l'annonce. Vous êtes combien ?</span> <span class="fr">Trois.</span> <span class="fr">Les colocataires sont comment ?</span> Each answer gives you the next question.</div>
`},
      { t: "teach", kid: "sta", html: "<div class=\"tcf\"><b>Stratégie TEF, section A.</b><ol style=\"margin:4px 0\"><li>Read the ad and plan <b>one question per piece of information</b> in it.</li><li>Ask one short question, listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then ask the next one.</li><li>Aim for about 10 questions in the 5 minutes. Never stop after two.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li>To start: <span class=\"fr\">Bonjour madame / monsieur, je vous appelle pour l'annonce.</span></li><li>To ask: <span class=\"fr\">Vous … ?</span> / <span class=\"fr\">Est-ce que … ?</span></li><li>To finish: <span class=\"fr\">Merci beaucoup, au revoir !</span></li></ul></div>" },
      { t: "mc", topic: "questions", q: "Kofi says <span class='fr'>Nous sommes trois.</span> The best next question:", o: ["Les colocataires sont comment ?", "Vous êtes combien ?", "Tu es comment ?"], a: 0, exp: "He has told you how many, so ask for a new detail: what they are like." },
      { t: "mc", topic: "questions", q: "You want to know if they get up early. You ask:", o: ["Vous levez tôt ?", "Vous vous levez tôt ?", "Vous se levez tôt ?"], a: 1, exp: "vous twice: <span class='fr'>Vous vous levez tôt ?</span>" },
      { t: "type", topic: "questions", q: "Demandez (avec vous) : <b>Do you eat together in the evening?</b>", a: ["Vous mangez ensemble le soir ?"], alt: ["Est-ce que vous mangez ensemble le soir ?", "Vous mangez ensemble ?"], hint: "vous mangez + ensemble + le soir", exp: "<span class='fr'>Vous mangez ensemble le soir ?</span> No ge change with vous: the ending is -ez." },
      { t: "type", topic: "questions", q: "Demandez (avec vous) : <b>Do you go to bed late?</b>", a: ["Vous vous couchez tard ?"], alt: ["Est-ce que vous vous couchez tard ?"], hint: "vous vous … tard", exp: "<span class='fr'>Vous vous couchez tard ?</span>" },
      { t: "type", topic: "questions", q: "Demandez : <b>What are the roommates like?</b>", a: ["Les colocataires sont comment ?"], alt: ["Comment sont les colocataires ?"], hint: "les colocataires sont + comment", exp: "<span class='fr'>Les colocataires sont comment ?</span> sont, because colocataires is plural." },
      { t: "gaps", topic: "questions", q: "Complétez vos questions :", text: "— Vous ___ combien ?\n— Nous sommes trois.\n— Vous vous ___ (lever) tôt ?\n— Oui, nous nous levons tôt.\n— Vous ___ (préférer) le calme ?\n— Oui, nous sommes très calmes.", a: [["êtes"], ["levez"], ["préférez"]], hint: "être with vous / vous → -ez, no è", exp: "Gap 1: être with vous: <span class='fr'>vous êtes</span>. Gap 2: vous is outside the boot, no è: <span class='fr'>vous vous levez</span>. Gap 3: same for préférer: <span class='fr'>vous préférez</span>." },
      { t: "order", topic: "questions", q: "Construisez : <b>Hello, I'm calling about the advert. How many of you are there?</b>", w: ["Bonjour,", "je", "vous", "appelle", "pour", "l'annonce.", "Vous", "êtes", "combien ?"], exp: "<span class='fr'>je vous appelle</span> (I'm calling you) from Lesson 1, then the first question." },
      { t: "builder" },
      { t: "oral", kid: "o7e", mode: "talk", title: "Votre appel, 3 fois", prompt: "Vous appelez Kofi pour la colocation : dites bonjour, puis posez quatre questions.", rounds: [60, 45, 30], check: "Did you start with <i>je vous appelle pour l'annonce</i>? <i>vous vous</i> with the pronominal verbs? Voice going up?", model: "Bonjour, je vous appelle pour l'annonce. Vous êtes combien ? Les colocataires sont comment ? Vous vous levez tôt ? Vous mangez ensemble le soir ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 8: READING ===================== */
  {
    id: "s8", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : La journée de Maricel", tef: "TEF, compréhension écrite : La journée de Maricel" },
    exam: { tcf: "The TCF reading test starts with short real-life texts like this blog post. Read the questions first, then look for the answer in the text: the words are often the same.",
      tef: "The TEF reading test (40 questions in 60 minutes) starts with short real-life texts like this blog post. Read the questions first, then look for the answer in the text: the words are often the same." },
    blocks: [
      { t: "teach", html: `
<p>Lisez le message de Maricel sur un blog pour les nouveaux arrivants au Canada. Touchez l'icône du son après une phrase pour l'écouter, ou un mot pour le traduire.</p><div class="tip">Nouveaux mots : <span class="fr">la nuit</span> = (at) night, <span class="fr">alors</span> = so, <span class="fr">bizarre</span> = strange, <span class="fr">un plat</span> = a dish, <span class="fr">philippin</span> = Filipino.</div>
<div class="reading">
<p><span class="fr">Bonjour à tous ! Je m'appelle Maricel, je suis philippine et j'habite à Winnipeg, au Manitoba.</span> <span class="fr">Je suis infirmière dans un grand hôpital.</span></p>
<p><span class="fr">Je travaille la nuit, alors ma journée est un peu bizarre !</span> <span class="fr">Le matin, je rentre à la maison, je mange avec mes enfants et ensuite, je me couche.</span> <span class="fr">Je me lève le midi.</span></p>
<p><span class="fr">Mes enfants sont grands : ils ont quinze et dix-sept ans.</span> <span class="fr">Ils sont sérieux et très gentils.</span> <span class="fr">Le soir, nous dînons ensemble. Après, je commence le travail.</span></p>
<p><span class="fr">Le week-end, je ne travaille pas.</span> <span class="fr">Nous nous promenons et le soir, je cuisine un plat philippin.</span> <span class="fr">Mais mes enfants préfèrent la pizza !</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "Maricel est de quelle nationalité ?", o: ["canadienne", "philippine", "indienne"], a: 1, exp: "<span class='fr'>Je suis philippine.</span> She lives in Canada, but she is Filipino." },
      { t: "mc", topic: "reading", q: "Maricel travaille…", o: ["le matin", "la nuit", "le week-end"], a: 1, exp: "<span class='fr'>Je travaille la nuit.</span> That is why her day is strange (bizarre)." },
      { t: "mc", topic: "reading", q: "Le matin, Maricel…", o: ["commence le travail", "rentre, mange et se couche", "se promène"], a: 1, exp: "<span class='fr'>Le matin, je rentre à la maison, je mange avec mes enfants et ensuite, je me couche.</span>" },
      { t: "mc", topic: "reading", q: "Ses enfants sont comment ?", o: ["petits et actifs", "sérieux et très gentils", "timides"], a: 1, exp: "<span class='fr'>Ils sont sérieux et très gentils.</span> Plural: sérieux does not change, gentil + s." },
      { t: "mc", topic: "reading", q: "Vrai ou faux : Maricel travaille le week-end.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>Le week-end, je ne travaille pas.</span>" },
      { t: "mc", topic: "reading", q: "Ses enfants préfèrent…", o: ["le plat philippin", "la pizza", "le café"], a: 1, exp: "<span class='fr'>Mais mes enfants préfèrent la pizza !</span> mais (but) shows the contrast with her Filipino dish." },
      { t: "type", topic: "reading", q: "Imaginez que vous êtes Maricel (relisez son message). Répondez à sa place : <span class='fr'>Vous vous levez tôt ?</span>", a: ["Non, je me lève le midi."], alt: ["Non, je ne me lève pas tôt.", "Non, je ne me lève pas tôt, je me lève le midi.", "Non, je me lève le midi, je travaille la nuit."], hint: "non, je me lève le …", exp: "Maricel writes <span class='fr'>Je me lève le midi.</span> As Maricel: <span class='fr'>Non, je me lève le midi.</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s8d", part: 2, minutes: 7, title: { tcf: "TCF, compréhension écrite : un mot", tef: "TEF, compréhension écrite : une affiche" },
    exam: { tcf: "The TCF reading test (39 questions, 60 minutes) starts with very simple messages and short letters, then ads, menus and timetables. For each question, one answer is correct.", tef: "The TEF reading test (40 questions, 60 minutes) starts with everyday documents (flyers, notices, small ads), then a text with gaps. Read the questions first, then find the answer in the document." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez le mot.</p><div class=\"info\"><b>Format TCF.</b> The first reading questions are short notes and messages like this one.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">un mot</span> = a short note, <span class=\"fr\">bisous</span> = kisses (at the end of a message to a friend or family).</div><div class=\"reading\"><p><b>Un mot sur la table</b></p><p><span class=\"fr\">Salut Arnav !</span> <span class=\"fr\">Aujourd'hui, je commence le travail tôt et je rentre tard.</span> <span class=\"fr\">Le soir, je mange avec une collègue.</span> <span class=\"fr\">Le week-end, nous cuisinons ensemble ?</span> <span class=\"fr\">Bisous, Leila</span></p></div>", tef: "<p>Lisez l'affiche.</p><div class=\"info\"><b>Format TEF.</b> Questions 1 to 7 of the reading test are everyday documents like this poster.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">une affiche</span> = a poster, <span class=\"fr\">un club de marche</span> = a walking club, <span class=\"fr\">marcher</span> = to walk, <span class=\"fr\">gratuit</span> = free, <span class=\"fr\">appelez</span> = call.</div><div class=\"reading\"><p><b>Affiche</b></p><p><span class=\"fr\">Club de marche de Gatineau</span></p><p><span class=\"fr\">Vous aimez marcher ?</span> <span class=\"fr\">Nous nous promenons ensemble le week-end, le matin.</span> <span class=\"fr\">Nous sommes vingt.</span> <span class=\"fr\">C'est gratuit !</span> <span class=\"fr\">Appelez Paulo.</span></p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Read the <b>question</b> first.</li><li>Find its key word in the text: a name, a number, a place, a job.</li><li>Read only that sentence again, then choose. You don't need to understand every word.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Look at the <b>type</b> of document (ad, notice, poster, message): it tells you what it is for.</li><li>Read the question, find its key word in the document, read that sentence again.</li><li>For a gap: look at the word just <b>before</b> it (<i>je, nous, un, la</i>). It tells you the form.</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "Aujourd'hui, Leila rentre…", o: ["tard", "tôt", "le midi"], a: 0, exp: "<span class='fr'>je commence le travail tôt et je rentre tard</span>" },
      { t: "mc", kid: "d2", exam: "tcf", topic: "reading", q: "Le soir, Leila mange…", o: ["avec une collègue", "avec Arnav", "à la maison"], a: 0, exp: "<span class='fr'>Le soir, je mange avec une collègue.</span>" },
      { t: "mc", kid: "d3", exam: "tcf", topic: "reading", q: "Vrai ou faux : Leila commence le travail tard.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>je commence le travail tôt</span>. She comes home late." },
      { t: "mc", kid: "e1", exam: "tef", topic: "reading", q: "Le club se promène…", o: ["le week-end, le matin", "le soir", "la nuit"], a: 0, exp: "<span class='fr'>Nous nous promenons ensemble le week-end, le matin.</span>" },
      { t: "mc", kid: "e2", exam: "tef", topic: "reading", q: "Dans le club, ils sont…", o: ["vingt", "deux", "dix"], a: 0, exp: "<span class='fr'>Nous sommes vingt.</span>" },
      { t: "mc", kid: "e3", exam: "tef", topic: "reading", q: "Vrai ou faux : le club est gratuit.", o: ["Vrai", "Faux"], a: 0, exp: "Vrai: <span class='fr'>C'est gratuit !</span>" }
    ]
  },
  /* ===================== STAGE 9: FINAL CHALLENGE + REVIEW 1 ===================== */
  {
    id: "s9", part: 2, minutes: 12, title: "Défi final : bilan des leçons 1 à 3",
    blocks: [
      { t: "teach", html: `<p>This challenge mixes today's grammar with everything from Lessons 1 and 2: être, questions, nationalities, -er verbs, avoir, mon / ma / mes. It is your first big review. No new rules: if you hesitate, use the hint. Your first answer counts for the score.</p>` },
      { t: "mc", topic: "review", q: "<span class='fr'>Vous ___ canadienne ?</span>", o: ["êtes", "avez", "es"], a: 0, exp: "Nationality uses être, and être with vous is <span class='fr'>êtes</span>." },
      { t: "mc", topic: "review", q: "A man from Senegal says:", o: ["Je suis sénégalais.", "Je suis sénégalaise.", "Je suis Sénégalais."], a: 0, exp: "Masculine, and no capital letter after je suis: <span class='fr'>sénégalais</span>." },
      { t: "mc", topic: "adjectives", q: "<span class='fr'>Ma fille est très ___.</span> (active)", o: ["actif", "active", "actives"], a: 1, exp: "-if becomes -ive for a woman: <span class='fr'>active</span>. One person, no s." },
      { t: "gaps", topic: "adjplural", q: "Complétez :", text: "Mes sœurs sont ___ (heureux) et mes frères sont ___ (beau).", a: [["heureuses"], ["beaux"]], hint: "feminine plural / -eau → -eaux", exp: "Gap 1: feminine plural: heureuse + s = <span class='fr'>heureuses</span>. Gap 2: -eau → -eaux: <span class='fr'>beaux</span>." },
      { t: "gaps", topic: "erspelling", q: "Complétez :", text: "Nous ___ (manger) ensemble et ensuite nous ___ (commencer) le travail.", a: [["mangeons"], ["commençons"]], hint: "ge / ç before -ons", exp: "Gap 1: <span class='fr'>mangeons</span>, with e. Gap 2: <span class='fr'>commençons</span>, with ç." },
      { t: "mc", topic: "erspelling", q: "<span class='fr'>Mes parents ___ le thé.</span> (préférer)", o: ["préfèrent", "préférent", "préfèrons"], a: 0, exp: "ils (mes parents) is inside the boot: <span class='fr'>préfèrent</span>." },
      { t: "gaps", topic: "pronominal", q: "Complétez :", text: "Tu ___ lèves tôt ? Moi, je ___ couche tard.", a: [["te"], ["me"]], hint: "tu → te / je → me", exp: "Gap 1: tu → <span class='fr'>te</span>. Gap 2: je → <span class='fr'>me</span>." },
      { t: "type", topic: "pronominal", q: "Traduisez : <b>We don't get up early on the weekend.</b>", a: ["Nous ne nous levons pas tôt le week-end."], alt: ["Le week-end, nous ne nous levons pas tôt.", "On ne se lève pas tôt le week-end."], hint: "nous ne nous … pas tôt", exp: "ne + nous + levons + pas. No è with nous: <span class='fr'>Nous ne nous levons pas tôt le week-end.</span>" },
      { t: "type", topic: "review", q: "Traduisez : <b>My brother is 20 years old and he lives in Côte d'Ivoire.</b>", a: ["Mon frère a vingt ans et il habite en Côte d'Ivoire."], alt: ["Mon frère a 20 ans et il habite en Côte d'Ivoire."], hint: "age → avoir / la Côte d'Ivoire → en", exp: "Age uses avoir: <span class='fr'>il a vingt ans</span>. la Côte d'Ivoire is feminine: <span class='fr'>en Côte d'Ivoire</span>." },
      { t: "type", topic: "review", q: "Demandez (avec vous) : <b>Do you speak Spanish?</b>", a: ["Vous parlez espagnol ?"], alt: ["Est-ce que vous parlez espagnol ?", "Parlez-vous espagnol ?"], hint: "vous parlez + language, no capital", exp: "<span class='fr'>Vous parlez espagnol ?</span> No article after parler, no capital letter." },
      { t: "order", topic: "routine", q: "Construisez : <b>First, I call my mother, then I have dinner.</b>", w: ["D'abord,", "j'appelle", "ma", "mère,", "ensuite", "je", "dîne."], exp: "<span class='fr'>j'appelle</span> with ll, <span class='fr'>ma mère</span>, then <span class='fr'>ensuite je dîne</span>." },
      { t: "mc", topic: "review", q: "Trouvez l'erreur : <i>Je suis trente ans.</i>", o: ["J'ai trente ans.", "Je suis trente.", "J'ai trente."], a: 0, exp: "Age uses avoir: <span class='fr'>J'ai trente ans.</span>" },
      { t: "mc", topic: "review", q: "Trouvez l'erreur : <i>Je n'ai pas des enfants.</i>", o: ["Je n'ai pas d'enfants.", "Je ne pas ai d'enfants.", "Je n'ai d'enfants pas."], a: 0, exp: "After a negative, des → de, and d' before a vowel: <span class='fr'>Je n'ai pas d'enfants.</span>" },
      { t: "mc", topic: "pronominal", q: "Trouvez l'erreur : <i>Il se ne repose pas.</i>", o: ["Il ne se repose pas.", "Il ne repose se pas.", "Il se repose ne pas."], a: 0, exp: "ne comes before the small word: <span class='fr'>Il ne se repose pas.</span>" }
    ]
  },
  /* ===================== EXTRA WORK (HOMEWORK) ===================== */
  {
    id: "hw", part: 3, minutes: 40, homework: true, title: "Travail supplémentaire",
    exam: "A student who does the extra work after each lesson remembers the grammar in the exam without thinking. Do it today or tomorrow, not right after the lesson: a short pause helps your memory.",
    blocks: [
      { t: "teach", html: `
<p>Your extra work has four parts. It takes about 40 minutes and you can do it in several sessions: your progress is saved.</p>
<ol><li><b>Extra exercises</b> on today's grammar (15 questions).</li>
<li><b>Writing:</b> a short text about your day, with an automatic check.</li>
<li><b>Speaking:</b> record yourself answering two exam questions.</li>
<li><b>Review of Lesson 2:</b> 5 questions, so you don't forget.</li></ol>
<h4>Part 1: extra exercises</h4>`},
      { t: "mc", topic: "adjectives", q: "<span class='fr'>Ma grand-mère est très ___.</span> (gentil)", o: ["gentil", "gentile", "gentille"], a: 2, exp: "gentil doubles the l for a woman: <span class='fr'>gentille</span>." },
      { t: "mc", topic: "adjectives", q: "<span class='fr'>Mon oncle est ___.</span> (new in Canada)", o: ["nouveau", "nouvelle", "nouveaux"], a: 0, exp: "Masculine singular: <span class='fr'>nouveau</span>. nouvelle is feminine, nouveaux is plural." },
      { t: "gaps", topic: "adjectives", q: "Complétez :", text: "Mon père est ___ (sportif) et ma mère est ___ (sportif) aussi.", a: [["sportif"], ["sportive"]], hint: "-if → -ive for a woman", exp: "Gap 1: masculine: <span class='fr'>sportif</span>. Gap 2: feminine: <span class='fr'>sportive</span>." },
      { t: "gaps", topic: "adjplural", q: "Complétez au pluriel :", text: "Mes collègues sont ___ (sympathique) et ___ (sérieux).", a: [["sympathiques"], ["sérieux"]], hint: "+ s / -x: no change", exp: "Gap 1: add s: <span class='fr'>sympathiques</span>. Gap 2: ends in x, no change: <span class='fr'>sérieux</span>." },
      { t: "type", topic: "adjplural", q: "Traduisez : <b>My daughters are tall.</b>", a: ["Mes filles sont grandes."], hint: "feminine plural: + e + s", exp: "<span class='fr'>Mes filles sont grandes.</span> grand + e + s." },
      { t: "mc", topic: "erspelling", q: "vous ___ (acheter)", o: ["achetez", "achètez"], a: 0, exp: "vous is outside the boot: <span class='fr'>vous achetez</span>, no è." },
      { t: "gaps", topic: "erspelling", q: "Complétez :", text: "Tu ___ (préférer) le café ou le thé ? Nous ___ (préférer) le thé.", a: [["préfères"], ["préférons"]], hint: "tu → è / nous → é", exp: "Gap 1: tu is inside the boot: <span class='fr'>tu préfères</span>. Gap 2: nous is outside: <span class='fr'>nous préférons</span>." },
      { t: "type", topic: "erspelling", q: "Traduisez : <b>She buys books in French.</b>", a: ["Elle achète des livres en français."], hint: "elle ach…te des livres", exp: "elle is inside the boot: <span class='fr'>elle achète</span>. un livre = a book; plural <span class='fr'>des livres</span>." },
      { t: "type", topic: "erspelling", q: "Traduisez : <b>We start the lesson.</b>", a: ["Nous commençons la leçon."], alt: ["On commence la leçon."], hint: "ç before -ons", exp: "<span class='fr'>Nous commençons la leçon.</span> The cedilla keeps the <span class='ipa'>/s/</span> sound." },
      { t: "mc", topic: "pronominal", q: "Ils ___ habillent.", o: ["se", "s'", "nous"], a: 1, exp: "ils → se, and s' before the silent h: <span class='fr'>ils s'habillent</span>." },
      { t: "gaps", topic: "pronominal", q: "Complétez :", text: "Vous ___ promenez le soir ? Non, nous ___ reposons.", a: [["vous"], ["nous"]], hint: "vous… vous / nous… nous", exp: "Gap 1: <span class='fr'>vous vous promenez</span>. Gap 2: <span class='fr'>nous nous reposons</span>." },
      { t: "type", topic: "pronominal", q: "Mettez à la forme négative : <span class='fr'>Je m'habille le matin.</span>", a: ["Je ne m'habille pas le matin."], hint: "ne before m'", exp: "<span class='fr'>Je ne m'habille pas le matin.</span> ne before m', pas after the verb." },
      { t: "type", topic: "pronominal", q: "Traduisez : <b>My children go to bed early.</b>", a: ["Mes enfants se couchent tôt."], hint: "mes enfants = ils → se … -ent", exp: "<span class='fr'>Mes enfants se couchent tôt.</span> ils → se, ending -ent (silent)." },
      { t: "order", topic: "routine", q: "Construisez : <b>At lunchtime, I have lunch with my colleagues.</b>", w: ["Le", "midi,", "je", "déjeune", "avec", "mes", "collègues."], exp: "<span class='fr'>Le midi, je déjeune avec mes collègues.</span>" },
      { t: "mc", topic: "sounds", q: "Vous entendez : <button class='play' data-say='Nous commençons.'>Écouter</button> How is it written?", o: ["Nous commençons.", "Nous commencons.", "Nous commenssons."], a: 0, exp: "<span class='fr'>Nous commençons</span>: the sound <span class='ipa'>/s/</span> before o needs ç." },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1 (écrit).</b><ol style=\"margin:4px 0\"><li>Start with <span class=\"fr\">Bonjour</span> + the name (to a friend: <span class=\"fr\">Salut</span>).</li><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>End with <span class=\"fr\">Au revoir,</span> + your name.</li><li>Check: verb endings, accents, <span class=\"fr\">ne … pas</span>, then count the words.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF (écrit).</b><ol style=\"margin:4px 0\"><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>Use short, correct sentences: the examiner counts mistakes, not long words.</li><li>Check: verb endings, accents, <span class=\"fr\">ne … pas</span>, then count the words.</li></ol></div>" } },
      { t: "write", id: "w1", title: "Write about your day",
        prompt: { tcf: "<b>TCF, tâche 1 (version A1).</b> In the exam, Task 1 is a short message to a friend, a neighbour or a colleague, where you describe or give information. Write <b>50 to 80 words</b> in French about your normal day. Use only French you know from Lessons 1 to 3.", tef: "<b>TEF, section A (the base).</b> In the exam you continue a short news article; that needs the past tense, which comes later in Level 1. Here you train the base of every TEF text: short, correct sentences. Write <b>50 to 80 words</b> in French about your normal day. Use only French you know from Lessons 1 to 3." },
        checklist: ["At least two verbs like <b>je me lève</b>, <b>je m'habille</b> (me / m')", "At least two order words: <b>d'abord, ensuite, après, enfin</b>", "At least two time words: <b>le matin, le midi, le soir, le week-end</b>", "One negative sentence (<b>ne … pas</b>)", "One sentence describing people in the plural (<b>mes enfants sont…</b>, <b>mes collègues sont…</b>)"],
        checks: [
          function(t){ var m=t.match(/ (me|te|se|nous nous|vous vous) [a-zà-ÿ]+| (m'|t'|s')[a-zà-ÿ]+/g); return !!m && m.length>=2; },
          function(t){ var m=t.match(/ (d'abord|ensuite|après|enfin) /g); return !!m && m.length>=2; },
          function(t){ var m=t.match(/ le (matin|midi|soir|week-end) /g); return !!m && m.length>=2; },
          function(t){ return / (ne [a-zà-ÿ']+( [a-zà-ÿ']+)? pas|n'[a-zà-ÿ]+ pas) /.test(t); },
          function(t){ return / (sont|sommes) (très )?(grands|grandes|petits|petites|contents|contentes|gentils|gentilles|sérieux|sérieuses|sportifs|sportives|calmes|timides|sympathiques|sympas|drôles|jeunes|actifs|actives|heureux|heureuses|beaux|belles|fatigués|fatiguées|mariés|mariées|géniaux|géniales) /.test(t); }
        ],
        min: 50, max: 80,
        model: "Je m'appelle Ana et j'habite à Calgary. Le matin, je me lève tôt. D'abord, je me douche, ensuite je m'habille et je mange avec mes enfants. Ils sont petits et très actifs ! Après, je commence le travail. Le midi, je déjeune avec mes collègues. Le soir, je rentre à la maison et je cuisine. Je ne regarde pas la télé, je préfère la radio. Enfin, je me couche tard." },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: review of Lesson 2</h4>` },
      { t: "mc", topic: "review", q: "<span class='fr'>Ils ___ deux enfants.</span>", o: ["sont", "ont"], a: 1, exp: "To have = avoir: <span class='fr'>ils ont</span>, with a z sound." },
      { t: "mc", topic: "review", q: "J'habite ___ Toronto, ___ Ontario.", o: ["à / en", "en / à", "à / au"], a: 0, exp: "City: <span class='fr'>à Toronto</span>. Ontario starts with a vowel: <span class='fr'>en Ontario</span>." },
      { t: "mc", topic: "review", q: "Adama talks about his wife: \"C'est ___ femme.\"", o: ["mon", "ma", "mes"], a: 1, exp: "femme is feminine: <span class='fr'>ma femme</span>." },
      { t: "gaps", topic: "review", q: "Complétez :", text: "Vous ___ (parler) quelles langues ? Nous ___ (parler) wolof et français.", a: [["parlez"], ["parlons"]], hint: "vous → -ez / nous → -ons", exp: "Gap 1: <span class='fr'>vous parlez</span>. Gap 2: <span class='fr'>nous parlons</span>." },
      { t: "type", topic: "review", q: "Traduisez : <b>I don't have a car.</b>", a: ["Je n'ai pas de voiture."], hint: "une → de after a negative", exp: "<span class='fr'>Je n'ai pas de voiture.</span> une becomes de after ne … pas." }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 20,
      how: "Press <b>Écouter</b> to hear the question, then <b>Enregistrer</b> and answer with the truth about you, in a full sentence.",
      questions: [
        { q: "Vos amis sont comment ?", en: "Two adjectives, in the plural.", model: "Mes amis sont sympathiques et drôles." },
        { q: "Vous préférez le thé ou le café ?", en: "Je préfère + le …", model: "Je préfère le thé, mais j'aime aussi le café." },
        { q: "Vos parents s'appellent comment ?", en: "Their names, with s'appellent.", model: "Mes parents s'appellent Ravi et Meena." },
        { q: "Vous achetez des livres en français ?", en: "Yes or no, with acheter.", model: "Oui, j'achète des livres en français. / Non, je n'achète pas de livres en français." }
      ],
      check: "Compare: did you say the plural adjectives with the right endings in your head (sympathiques, gentils)? Did you open the è of <i>je préfère</i> and <i>j'achète</i>? Did you say <i>s'appellent</i> with a silent ending? Now record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : répondez à 3 questions",
      seconds: 45,
      questions: [
        { q: "Parlez-moi de votre journée.", en: "Tell me about your day.", model: "Le matin, je me lève tôt. D'abord, je me douche, ensuite je m'habille. Après, je commence le travail. Le soir, je rentre à la maison et je cuisine." },
        { q: "Vous vous levez tôt le week-end ?", en: "Do you get up early on the weekend?", model: "Non, le week-end, je ne me lève pas tôt. Je me repose." },
        { q: "Qu'est-ce que vous faites le soir ?", en: "What do you do in the evening?", model: "Le soir, je dîne avec ma famille. Ensuite, j'étudie le français et enfin, je me couche." }
      ],
      check: "Did you use time words (le matin, le soir) and order words (d'abord, ensuite)? Did you say <i>je me lève</i> with the small word me? Is your negative <i>je ne me lève pas</i>?"
    },
      tef: {
      title: "Simulation d'examen : posez la bonne question",
      seconds: 20,
      questions: [
        { q: "Nous sommes trois.", en: "You phone Kofi about the room. This is his answer. Start politely and ask the question that gets it.", model: "Bonjour, je vous appelle pour l'annonce. Vous êtes combien ?" },
        { q: "Ils sont calmes et très sympathiques.", en: "This is the answer about the roommates. Ask the question that gets it.", model: "Les colocataires sont comment ?" },
        { q: "Non, nous ne nous couchons pas tard.", en: "This is the answer. Ask the yes/no question that gets it.", model: "Vous vous couchez tard ?" },
        { q: "Oui, nous mangeons ensemble le soir.", en: "This is the answer. Ask the yes/no question that gets it.", model: "Vous mangez ensemble le soir ?" }
      ],
      check: "Did you use <i>vous</i> every time? Did you say <i>vous vous</i> with the pronominal verb? Did your voice go up at the end of each question?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 1 minute chacune",
      seconds: 60,
      questions: [
        { q: "Parlez-moi de votre journée.", en: "Tell me about your day.", model: "Je me lève tôt. D'abord, je me douche, ensuite je m'habille et je mange. Après, je commence le travail. Le midi, je déjeune avec mes collègues. Ils sont très gentils. Le soir, je rentre et je cuisine. Enfin, je me couche." },
        { q: "Parlez-moi de votre week-end.", en: "Tell me about your weekend.", model: "Le week-end, je ne travaille pas. Je me lève tard et je me repose. Ensuite, je me promène avec ma famille. Le soir, nous mangeons ensemble." }
      ],
      check: "Speak for the full minute. Listen to your recording: is the è of <i>je me lève</i> open? Are the -ent endings silent (<i>ils se couchent</i>)?"
    }
  },
  builder: {
    title: "Préparez VOTRE journée",
    intro: "Choose what is true for you. The page writes your day using only French from Lessons 1 to 3. Listen, then practise it out loud until you can say it without reading.",
    fields: [
      { id: "g", label: "1. Je suis…", type: "select", options: [["m", "un homme"], ["f", "une femme"]] },
      { id: "lever", label: "2. Le matin, je me lève…", type: "select", options: [["", "Choisissez"], ["tot", "tôt"], ["tard", "tard"]] },
      { id: "act", label: "3. Ensuite…", type: "select", options: [["", "Choisissez"], ["trav", "je commence le travail"], ["etud", "j'étudie le français"], ["maison", "je ne travaille pas"]] },
      { id: "midi", label: "4. Le midi…", type: "select", options: [["", "Choisissez"], ["maison", "je mange à la maison"], ["coll", "je déjeune avec mes collègues"], ["fam", "je déjeune avec ma famille"]] },
      { id: "soir", label: "5. Le soir…", type: "select", options: [["", "Choisissez"], ["cuis", "je cuisine"], ["tele", "je regarde la télé"], ["fr", "j'étudie le français"], ["prom", "je me promène"]] },
      { id: "coucher", label: "6. Je me couche…", type: "select", options: [["", "Choisissez"], ["tot", "tôt"], ["tard", "tard"]] },
      { id: "we", label: "7. Le week-end…", type: "select", options: [["", "Choisissez"], ["repos", "je me repose"], ["prom", "je me promène avec ma famille"], ["trav", "je travaille"]] },
      { id: "pref", label: "8. Je préfère…", type: "select", options: [["", "Choisissez"], ["matin", "le matin"], ["soir", "le soir"]] }
    ]
  }
};
LESSON.builder.text = function(B){
  if(!B.lever && !B.act && !B.soir) return "";
  var f = B.g==="f", s = [];
  if(B.lever) s.push("Le matin, je me lève "+(B.lever==="tot"?"tôt":"tard")+".");
  s.push("D'abord, je me douche, ensuite je m'habille.");
  var A = {trav:"Après, je commence le travail.", etud:"Après, j'étudie le français.", maison:"Je ne travaille pas."};
  if(B.act) s.push(A[B.act]);
  var M = {maison:"Le midi, je mange à la maison.", coll:"Le midi, je déjeune avec mes collègues.", fam:"Le midi, je déjeune avec ma famille."};
  if(B.midi) s.push(M[B.midi]);
  var So = {cuis:"je rentre à la maison et je cuisine.", tele:"je regarde la télé.", fr:"j'étudie le français.", prom:"je me promène."};
  if(B.soir) s.push("Le soir, "+So[B.soir]);
  if(B.coucher) s.push("Enfin, je me couche "+(B.coucher==="tot"?"tôt":"tard")+".");
  if(B.lever==="tot" && B.coucher==="tard") s.push(f?"Je suis fatiguée !":"Je suis fatigué !");
  var W = {repos:"Le week-end, je me repose.", prom:"Le week-end, je me promène avec ma famille.", trav:"Le week-end, je travaille."};
  if(B.we) s.push(W[B.we]);
  if(B.pref) s.push("Je préfère le "+B.pref+".");
  return s.join(" ");
};
LESSON.builder.explain = function(B){
  var e = [];
  if(B.lever) e.push("<b>je me lève</b>: a pronominal verb (me), with è because the ending is silent");
  e.push("<b>je m'habille</b>: me becomes m' before the silent h");
  if(B.act==="maison") e.push("<b>je ne travaille pas</b>: ne … pas around the verb");
  if(B.lever==="tot" && B.coucher==="tard") e.push("<b>fatigué"+(B.g==="f"?"e":"")+"</b>: the adjective agrees with you");
  if(B.pref) e.push("<b>je préfère</b>: é becomes è with je");
  return "Why: "+e.join(" · ");
};
/* Glossary hook for the word translation feature (filled by the word list thread). */
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

/* Targeted practice: exercises written in advance for each topic. */
LESSON.practice = {
  sounds: { label: "Les sons : e muet et è, ç et ge", rule: "An e without an accent in the middle of a word is soft or silent (acheter /aʃ.te/). When it must be open, French writes è (j'achète /ʒa.ʃɛt/). Before a, o, u: ç keeps the /s/ sound (commençons), ge keeps the /ʒ/ sound (mangeons).", items: [
    { t: "mc", q: "Which transcription is <span class='fr'>je me lève</span>?", o: ["/ʒə mə lɛv/", "/ʒə mə le.ve/", "/ʒə me lev/"], a: 0, exp: "Open è: <span class='ipa'>/lɛv/</span>, and the final e is silent." },
    { t: "mc", q: "Which spelling is right?", o: ["nous mangons", "nous mangeons"], a: 1, exp: "The silent e keeps the soft g: <span class='fr'>nous mangeons</span>." },
    { t: "mc", q: "Which spelling is right?", o: ["français", "francais"], a: 0, exp: "ç before a keeps the <span class='ipa'>/s/</span> sound: <span class='fr'>français</span>." },
    { t: "mc", q: "Vous entendez : <button class='play' data-say='Elle achète.'>Écouter</button> How is the verb written?", o: ["achète", "achete", "acheté"], a: 0, exp: "Open sound <span class='ipa'>/ɛ/</span>: <span class='fr'>elle achète</span>." } ] },
  adjectives: { label: "Les adjectifs au masculin et au féminin", rule: "The adjective agrees with the person. Usually + e (grande). Already -e: no change (calme). -eux → -euse, -if → -ive, gentil → gentille, bon → bonne, beau → belle, nouveau → nouvelle.", items: [
    { t: "mc", q: "<span class='fr'>Ma sœur est ___.</span> (serious)", o: ["sérieux", "sérieuse", "sérieuxe"], a: 1, exp: "-eux → -euse: <span class='fr'>sérieuse</span>." },
    { t: "mc", q: "<span class='fr'>Elle est très ___.</span> (beautiful)", o: ["beau", "belle", "beaue"], a: 1, exp: "beau → <span class='fr'>belle</span> for a woman." },
    { t: "gaps", q: "Complétez :", text: "Mon frère est ___ (timide) et ma cousine est ___ (bon) en français.", a: [["timide"], ["bonne"]], hint: "ends in -e / double n", exp: "Gap 1: timide never changes. Gap 2: bon → <span class='fr'>bonne</span>." },
    { t: "type", q: "Traduisez (a woman speaks) : <b>I am happy.</b>", a: ["Je suis contente."], alt: ["Je suis heureuse."], hint: "feminine: + e", exp: "A woman: <span class='fr'>contente</span> or <span class='fr'>heureuse</span>." } ] },
  adjplural: { label: "Le pluriel des adjectifs", rule: "Plural: + s (silent). -s and -x: no change. -eau → -eaux, -al → -aux. Feminine plural: feminine + s. A man and a woman together: masculine plural.", items: [
    { t: "mc", q: "<span class='fr'>Mes amis sont ___.</span> (génial)", o: ["génials", "géniaux", "géniales"], a: 1, exp: "-al → -aux: <span class='fr'>géniaux</span>." },
    { t: "mc", q: "<span class='fr'>Mes filles sont ___.</span> (petit)", o: ["petits", "petites", "petite"], a: 1, exp: "Feminine plural: petit + e + s." },
    { t: "gaps", q: "Complétez :", text: "Mon mari et ma fille sont ___ (calme) et ___ (heureux).", a: [["calmes"], ["heureux"]], hint: "+ s / -x: no change", exp: "Gap 1: <span class='fr'>calmes</span>. Gap 2: ends in x, so <span class='fr'>heureux</span> (masculine plural for a man and a girl)." },
    { t: "type", q: "Traduisez : <b>My brothers are funny.</b>", a: ["Mes frères sont drôles."], hint: "+ s", exp: "<span class='fr'>Mes frères sont drôles.</span>" } ] },
  erspelling: { label: "Les verbes en -er qui changent (manger, acheter, préférer, appeler)", rule: "manger, commencer: only nous changes (mangeons, commençons). acheter, préférer, appeler, se lever: je, tu, il, ils change (j'achète, je préfère, j'appelle, je me lève); nous and vous do not.", items: [
    { t: "mc", q: "ils ___ (acheter)", o: ["achetent", "achètent"], a: 1, exp: "ils is inside the boot: <span class='fr'>achètent</span>." },
    { t: "mc", q: "vous ___ (appeler)", o: ["appelez", "appellez"], a: 0, exp: "vous is outside the boot: one l, <span class='fr'>appelez</span>." },
    { t: "type", q: "Traduisez : <b>I prefer coffee.</b>", a: ["Je préfère le café."], hint: "je préf…re + le", exp: "<span class='fr'>Je préfère le café.</span>" },
    { t: "gaps", q: "Complétez :", text: "Nous ___ (voyager) et nous ___ (commencer) le français.", a: [["voyageons"], ["commençons"]], hint: "ge / ç", exp: "Gap 1: <span class='fr'>voyageons</span>. Gap 2: <span class='fr'>commençons</span>." } ] },
  pronominal: { label: "Les verbes pronominaux (je me lève)", rule: "me, te, se, nous, vous, se before the verb (m', t', s' before a vowel or silent h). Negative: ne + small word + verb + pas: je ne me lève pas.", items: [
    { t: "mc", q: "Nous ___ reposons.", o: ["se", "nous", "vous"], a: 1, exp: "nous… nous: <span class='fr'>nous nous reposons</span>." },
    { t: "mc", q: "Je ___ habille.", o: ["me", "m'"], a: 1, exp: "m' before the silent h: <span class='fr'>je m'habille</span>." },
    { t: "type", q: "Traduisez : <b>He goes to bed late.</b>", a: ["Il se couche tard."], hint: "il se …", exp: "<span class='fr'>Il se couche tard.</span>" },
    { t: "type", q: "Mettez à la forme négative : <span class='fr'>Tu te lèves tôt.</span>", a: ["Tu ne te lèves pas tôt."], hint: "ne before te", exp: "<span class='fr'>Tu ne te lèves pas tôt.</span>" } ] },
  routine: { label: "Raconter sa journée", rule: "Time words: le matin, le midi, le soir, le week-end. Order words: d'abord, ensuite, après, enfin. No à after regarder: je regarde la télé.", items: [
    { t: "mc", q: "<span class='fr'>enfin</span> means…", o: ["finally", "first", "then"], a: 0, exp: "<span class='fr'>enfin</span> = finally." },
    { t: "mc", q: "In the evening = …", o: ["le soir", "à le soir", "dans le soir"], a: 0, exp: "No preposition: <span class='fr'>le soir</span>." },
    { t: "type", q: "Traduisez : <b>She cooks in the evening.</b>", a: ["Elle cuisine le soir."], alt: ["Le soir, elle cuisine."], hint: "elle cuisine + le soir", exp: "<span class='fr'>Elle cuisine le soir.</span>" },
    { t: "order", q: "Construisez : <b>Then I go home.</b>", w: ["Ensuite,", "je", "rentre", "à", "la", "maison."], exp: "<span class='fr'>Ensuite, je rentre à la maison.</span>" } ] },
  questions: { label: "Poser des questions sur les habitudes", rule: "To a stranger, always vous: Vous vous levez tôt ? Vous mangez ensemble ? Les colocataires sont comment ? Vous êtes combien ?", items: [
    { t: "mc", q: "You want to know how many people live there:", o: ["Vous êtes combien ?", "Vous avez combien ?", "Vous combien ?"], a: 0, exp: "<span class='fr'>Vous êtes combien ?</span> — <span class='fr'>Nous sommes trois.</span>" },
    { t: "mc", q: "You want to know if they cook:", o: ["Vous cuisinez ?", "Vous vous cuisinez ?"], a: 0, exp: "cuisiner is not pronominal: <span class='fr'>Vous cuisinez ?</span>" },
    { t: "type", q: "Demandez (avec vous) : <b>Do you get up early?</b>", a: ["Vous vous levez tôt ?"], alt: ["Est-ce que vous vous levez tôt ?"], hint: "vous vous …", exp: "<span class='fr'>Vous vous levez tôt ?</span>" },
    { t: "type", q: "Demandez : <b>What are the roommates like?</b>", a: ["Les colocataires sont comment ?"], alt: ["Comment sont les colocataires ?"], hint: "sont + comment", exp: "<span class='fr'>Les colocataires sont comment ?</span>" } ] }
};

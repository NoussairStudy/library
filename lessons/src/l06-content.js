/* LinguaSolo – Lesson 6 content: articles un / une / des and le / la / l' / les (Grammaire progressive débutant, chapter 12).
   Markup helpers: <span class="fr">…</span> = French with a sound icon; <button class="play" data-say="…"> = audio without text. */
const LESSON = {
  id: "tcf-s1-l06",
  course: "French & Exam TCF Canada / TEF Canada",
  number: 6,
  total: 100,
  title: "Chez moi et mon quartier : un, une, des ou le, la, les",
  subtitle: "When to say un / une / des and when to say le / la / l' / les; describing your home and your neighbourhood; asking about an apartment for rent",
  short: { s7d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Échauffement", s1: "Les sons", s2: "Un, une, des", s3: "Le, la, les", s4: "Un ou le ?", s5: "Écoute", s6: "TCF tâche 1", s6e: "TEF préparation A", s7: "Lecture", s8: "Défi final", hw: "Travail supplémentaire" },
  canSay: [
    "Say what there is in your home and your neighbourhood: <span class='fr'>Il y a un parc, une école et des magasins.</span>",
    "Talk about a specific thing with le / la / les: <span class='fr'>Le parc est grand. La cuisine est petite.</span>",
    "Say what you like in general: <span class='fr'>J'aime le café, je déteste la pluie.</span>",
    "Choose between un and le: <span class='fr'>J'ai un chien. Le chien s'appelle Max.</span>",
    "Ask about an apartment for rent: <span class='fr'>Il y a un balcon ? Les chambres sont grandes ?</span>"
  ],
  introHtml: { tcf: "<div class='info'>Lesson 6 is about the small words before nouns: <b>un, une, des</b> and <b>le, la, l', les</b>. You already use them; today you learn <b>when</b> to use which one. You use them to describe your home and your neighbourhood.<br><br>First a warm-up on Lesson 5, then one rule at a time with drills, speaking out loud after each rule, a dialogue to shadow, and a TCF Task 1 practice. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>",
    tef: "<div class='info'>Lesson 6 is about the small words before nouns: <b>un, une, des</b> and <b>le, la, l', les</b>. You already use them; today you learn <b>when</b> to use which one. You use them to describe your home and your neighbourhood.<br><br>First a warm-up on Lesson 5, then one rule at a time with drills, speaking out loud after each rule, a dialogue to shadow, and a TEF Section A practice: you phone about an apartment for rent. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>" },
  aboutHtml: { tcf: "<h3>Why this matters for the TCF</h3><p>The examiner often asks <span class='fr'>Parlez-moi de votre quartier</span> or <span class='fr'>de votre appartement</span>. The difference between <span class='fr'>il y a un parc</span> and <span class='fr'>le parc est grand</span> is one of the first things that shows your level. In the reading and listening tests, articles tell you if something is new or already known.</p>",
    tef: "<h3>Why this matters for the TEF</h3><p>An apartment for rent is a classic advert in <b>Speaking Section A</b>: <span class='fr'>Il y a un balcon ? La cuisine est grande ?</span> You need un and le to ask the right questions. In the reading and listening tests, articles tell you if something is new or already known.</p>" },
  breakHtml: "<div class='info'>Half-time check. Four questions about your home. Record, listen to yourself, compare with the model, then <b>record a second time</b>.</div>",
  nextLesson: "Leçon 7 (au, à la, du, de la : les petits mots avec à et de)",
  videos: {
    articles: { label: "un or le?", list: [
      { id: "CvkiPiW32hc", title: "Understanding French articles: when to use the definite, indefinite and partitive articles", channel: "Learn French With Alexa", min: 8 }
    ]},
    plural: { label: "the plural of nouns (review)", list: [
      { id: "DojcEIegsNc", title: "French Plural Nouns Made Easy: -s, -x or -aux?", channel: "Polyglot K", min: 7 }
    ]}
  },
  stages: [
  /* ===================== WARM-UP: LESSON 5 ===================== */
  {
    id: "s0", part: 1, minutes: 7, title: "Échauffement : rappel de la leçon 5",
    exam: "A few minutes on the last lesson first: masculine, feminine and plural nouns come back in every sentence today.",
    blocks: [
      { t: "teach", html: `<div class="info">A quick warm-up on Lesson 5. Answer fast, and say every answer out loud.</div>
<div class="rule">People: <span class="fr">un vendeur / une vendeuse</span>, <span class="fr">un pharmacien / une pharmacienne</span>, <span class="fr">un cuisinier / une cuisinière</span>, <span class="fr">un acteur / une actrice</span>.<br>
Things: learn them with un or une: <span class="fr">un bureau</span>, <span class="fr">une chaise</span>, <span class="fr">un ordinateur</span>, <span class="fr">une clé</span>.<br>
Plural: <span class="fr">des livres</span>, <span class="fr">des bureaux</span>, <span class="fr">des hôpitaux</span>, <span class="fr">des pays</span>, <span class="fr">des yeux</span>.</div>`},
      { t: "type", q: "Écrivez le féminin : <b>un serveur</b>", a: ["une serveuse"], alt: ["serveuse"], hint: "-euse", exp: "<span class='fr'>une serveuse</span>" },
      { t: "type", q: "Écrivez le pluriel : <b>un journal</b>", a: ["des journaux"], alt: ["journaux"], hint: "-al", exp: "<span class='fr'>des journaux</span>" },
      { t: "mc", q: "<span class='fr'>___ voiture</span>", o: ["un", "une"], a: 1, exp: "<span class='fr'>une voiture</span>: -ure is usually feminine." },
      { t: "type", q: "Traduisez : <b>My aunt is a pharmacist.</b>", a: ["Ma tante est pharmacienne."], hint: "-ienne", exp: "<span class='fr'>Ma tante est pharmacienne.</span>" },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [
        { cue: "a waitress", fr: "une serveuse" },
        { cue: "desks", fr: "des bureaux" },
        { cue: "My mother is a salesperson.", fr: "Ma mère est vendeuse." },
        { cue: "My brothers are cooks.", fr: "Mes frères sont cuisiniers." },
        { cue: "I'm looking for my keys.", fr: "Je cherche mes clés." } ] }
    ]
  },
  /* ===================== STAGE 1: SOUNDS ===================== */
  {
    id: "s1", part: 1, minutes: 10, title: "Les sons : le, la, les, un, une, des",
    exam: "These small words are short and fast, but in the listening test they carry the meaning: <span class='fr'>le livre</span> or <span class='fr'>les livres</span>? You only hear the difference in /lə/ and /le/.",
    blocks: [
      { t: "teach", topic: "sounds", html: `
<h4>Six small words, six sounds</h4>
<div class="rule"><table><tr><th>Word</th><th>Sound</th><th>Example</th></tr>
<tr><td><span class="fr">le</span></td><td><span class="ipa">/lə/</span></td><td><span class="fr">le parc</span></td></tr>
<tr><td><span class="fr">la</span></td><td><span class="ipa">/la/</span></td><td><span class="fr">la cuisine</span></td></tr>
<tr><td><span class="fr">les</span></td><td><span class="ipa">/le/</span></td><td><span class="fr">les chambres</span></td></tr>
<tr><td><span class="fr">un</span></td><td><span class="ipa">/ɛ̃/</span></td><td><span class="fr">un salon</span></td></tr>
<tr><td><span class="fr">une</span></td><td><span class="ipa">/yn/</span></td><td><span class="fr">une école</span></td></tr>
<tr><td><span class="fr">des</span></td><td><span class="ipa">/de/</span></td><td><span class="fr">des magasins</span></td></tr></table></div>
<div class="rule"><b>Before a vowel or a silent h:</b> le and la become <span class="fr">l'</span>: <span class="fr">l'appartement</span>, <span class="fr">l'école</span>, <span class="fr">l'hôpital</span>.<br>
<b>Links:</b> <span class="fr">un appartement</span> <span class="ipa">/ɛ̃.na.paʁ.tə.mɑ̃/</span>, <span class="fr">les écoles</span> <span class="ipa">/le.ze.kɔl/</span>, <span class="fr">des enfants</span> <span class="ipa">/de.zɑ̃.fɑ̃/</span>.</div>
<div class="tip">Keep your lips round for <span class="ipa">/y/</span> in <span class="fr">une</span>, like a small kiss, and say <span class="ipa">/i/</span> inside it.</div>`},
      { t: "mc", q: "Listen: <button class='play' data-say='les chambres'>Écouter</button> One bedroom or several?", o: ["one", "several"], a: 1, exp: "/le/: <span class='fr'>les chambres</span>." },
      { t: "mc", q: "Listen: <button class='play' data-say='le parc'>Écouter</button> Which word do you hear?", o: ["le", "la", "les"], a: 0, exp: "<span class='ipa'>/lə/</span>: <span class='fr'>le parc</span>." },
      { t: "mc", q: "Listen: <button class='play' data-say='une école'>Écouter</button> Which word do you hear?", o: ["un", "une", "des"], a: 1, exp: "<span class='ipa'>/yn/</span>: <span class='fr'>une école</span>." },
      { t: "mc", q: "How do you write \"the apartment\"?", o: ["le appartement", "la appartement", "l'appartement"], a: 2, exp: "Before a vowel: <span class='fr'>l'appartement</span>." },
      { t: "mc", q: "In <span class='fr'>un appartement</span>, you hear…", o: ["/ɛ̃.a.paʁ.tə.mɑ̃/", "/ɛ̃.na.paʁ.tə.mɑ̃/"], a: 1, exp: "The n of un links: <span class='ipa'>/ɛ̃.na/</span>." },
      { t: "oral", kid: "o1", mode: "repeat", title: "Répétez les petits mots", items: [
        { fr: "le parc, la cuisine, les chambres", en: "the park, the kitchen, the bedrooms" },
        { fr: "un salon, une école, des magasins", en: "a living room, a school, shops" },
        { fr: "l'appartement, l'école, l'hôpital", en: "the apartment, the school, the hospital" },
        { fr: "un appartement, des enfants", en: "an apartment, children" },
        { fr: "Il y a une école et des magasins.", en: "There is a school and some shops." } ] }
    ]
  },
  /* ===================== STAGE 2: UN, UNE, DES ===================== */
  {
    id: "s2", part: 1, minutes: 16, title: "Un, une, des : quelque chose de nouveau",
    exam: "<span class='fr'>Il y a</span> + un / une / des is the easiest way to describe a place in Task 1 or Task 3. Learn the pattern and you can describe any home, street or city.",
    blocks: [
      { t: "teach", topic: "indef", html: `
<h4>un, une, des: one thing among others, or something new</h4>
<div class="rule">Use <b>un</b> (masculine), <b>une</b> (feminine), <b>des</b> (plural) when you talk about a thing <b>for the first time</b>, or about <b>one of many</b>:<br>
<span class="fr">Il y a un parc.</span> (There is a park.) <span class="fr">J'ai une voiture.</span> <span class="fr">Il y a des magasins.</span> (There are shops.)<br>
English often has no word in the plural, but French needs <b>des</b>: <span class="fr">J'ai des amis à Toronto.</span> (I have friends in Toronto.)</div>
<p>Words for today, in the neighbourhood (<span class="fr">le quartier</span>):</p>
<table><tr><th>Masculine</th><th>Feminine</th></tr>
<tr><td><span class="fr">un parc</span> (a park)</td><td><span class="fr">une école</span> (a school)</td></tr>
<tr><td><span class="fr">un magasin</span> (a shop)</td><td><span class="fr">une banque</span> (a bank)</td></tr>
<tr><td><span class="fr">un restaurant</span></td><td><span class="fr">une pharmacie</span> (a pharmacy)</td></tr>
<tr><td><span class="fr">un supermarché</span> (a supermarket)</td><td><span class="fr">une bibliothèque</span> (a library)</td></tr>
<tr><td><span class="fr">un café</span> (a café, a coffee)</td><td><span class="fr">une rue</span> (a street)</td></tr></table>
<div class="rule"><b>Review from Lesson 2:</b> after a negative, un / une / des become <b>de</b> (d'): <span class="fr">Il n'y a pas de parc.</span> <span class="fr">Il n'y a pas d'école.</span></div>
<div class="mistake">✗ <i>Il y a magasins.</i> → ✓ <span class="fr">Il y a des magasins.</span></div>`},
      { t: "video", key: "articles" },
      { t: "mc", q: "<span class='fr'>Il y a ___ banque dans ma rue.</span>", o: ["un", "une", "des"], a: 1, exp: "banque is feminine: <span class='fr'>une banque</span>." },
      { t: "mc", q: "<span class='fr'>Il y a ___ restaurants.</span>", o: ["un", "une", "des"], a: 2, exp: "Plural: <span class='fr'>des restaurants</span>." },
      { t: "mc", q: "<span class='fr'>Il n'y a pas ___ supermarché.</span>", o: ["un", "de", "des"], a: 1, exp: "After a negative: <span class='fr'>pas de supermarché</span>." },
      { t: "type", q: "Écrivez avec un, une ou des : <b>bibliothèque</b>", a: ["une bibliothèque"], hint: "feminine", exp: "<span class='fr'>une bibliothèque</span>" },
      { t: "type", q: "Écrivez avec un, une ou des : <b>magasins</b>", a: ["des magasins"], hint: "plural", exp: "<span class='fr'>des magasins</span>" },
      { t: "type", q: "Écrivez avec un, une ou des : <b>hôpital</b>", a: ["un hôpital"], hint: "masculine, link n", exp: "<span class='fr'>un hôpital</span> <span class='ipa'>/ɛ̃.nɔ.pi.tal/</span>" },
      { t: "gaps", q: "Complétez avec un, une ou des :", text: "Dans mon quartier, il y a ___ parc, ___ école et ___ cafés.", a: [["un"], ["une"], ["des"]], hint: "parc / école / cafés", exp: "Gap 1: <span class='fr'>un parc</span>. Gap 2: <span class='fr'>une école</span>. Gap 3: plural: <span class='fr'>des cafés</span>." },
      { t: "type", q: "Traduisez : <b>There are shops and restaurants.</b>", a: ["Il y a des magasins et des restaurants."], hint: "des twice", exp: "<span class='fr'>Il y a des magasins et des restaurants.</span> des before each noun." },
      { t: "type", q: "Mettez à la forme négative : <span class='fr'>Il y a une pharmacie.</span>", a: ["Il n'y a pas de pharmacie."], hint: "ne … pas around y a", exp: "<span class='fr'>Il n'y a pas de pharmacie.</span>" },
      { t: "order", q: "Construisez : <b>I have friends in Calgary.</b>", w: ["J'ai", "des", "amis", "à", "Calgary."], exp: "No word in English, but French needs <span class='fr'>des</span>." },
      { t: "oral", kid: "o2", mode: "cue", title: "Décrivez à voix haute", items: [
        { cue: "There is a park.", fr: "Il y a un parc." },
        { cue: "There is a school.", fr: "Il y a une école." },
        { cue: "There are shops.", fr: "Il y a des magasins." },
        { cue: "There is no bank.", fr: "Il n'y a pas de banque." },
        { cue: "There is a library and a pharmacy.", fr: "Il y a une bibliothèque et une pharmacie." },
        { cue: "I have friends in Montréal.", fr: "J'ai des amis à Montréal." } ] }
    ]
  },
  /* ===================== STAGE 3: LE, LA, LES ===================== */
  {
    id: "s3", part: 1, minutes: 16, title: "Le, la, les : quelque chose de connu",
    exam: "Likes and dislikes always take le / la / les in French: <span class='fr'>J'aime le sport</span>, never <i>j'aime sport</i>. Examiners hear this mistake all the time.",
    blocks: [
      { t: "teach", topic: "def", html: `
<h4>le, la, l', les: a thing we both know</h4>
<div class="rule">Use <b>le</b> (masculine), <b>la</b> (feminine), <b>l'</b> (before a vowel), <b>les</b> (plural):<br>
1. for a <b>specific</b> thing, already known: <span class="fr">Le parc est grand.</span> (the park near my home) <span class="fr">La cuisine est petite.</span><br>
2. for something <b>unique</b>: <span class="fr">le soleil</span> (the sun), <span class="fr">la ville de Montréal</span><br>
3. for things <b>in general</b>, after <span class="fr">aimer</span>, <span class="fr">adorer</span>, <span class="fr">détester</span>, <span class="fr">préférer</span>: <span class="fr">J'aime le café.</span> <span class="fr">Je déteste la pluie.</span> (the rain) <span class="fr">J'adore les enfants.</span></div>
<p>At home (<span class="fr">à la maison</span>): <span class="fr">le salon</span> (living room), <span class="fr">la cuisine</span> (kitchen), <span class="fr">la chambre</span> (bedroom), <span class="fr">la salle de bains</span> (bathroom), <span class="fr">le balcon</span> (balcony), <span class="fr">le jardin</span> (garden).</p>
<div class="rule"><b>de + a name</b> says whose it is: <span class="fr">la chambre de Rosa</span> (Rosa's bedroom), <span class="fr">la voiture de mon père</span> (my father's car).</div>
<div class="mistake">✗ <i>J'aime café.</i> → ✓ <span class="fr">J'aime le café.</span> ✗ <i>La chambre est de Rosa</i> for "Rosa's room" → ✓ <span class="fr">la chambre de Rosa</span></div>`},
      { t: "mc", q: "<span class='fr'>___ cuisine est petite.</span>", o: ["Le", "La", "Les"], a: 1, exp: "cuisine is feminine: <span class='fr'>La cuisine</span>." },
      { t: "mc", q: "<span class='fr'>___ appartement est calme.</span>", o: ["Le", "La", "L'"], a: 2, exp: "Before a vowel: <span class='fr'>L'appartement</span>." },
      { t: "mc", q: "<span class='fr'>J'adore ___ musique.</span>", o: ["une", "la", "de"], a: 1, exp: "A like in general: <span class='fr'>la musique</span>." },
      { t: "type", q: "Écrivez avec le, la, l' ou les : <b>salon</b>", a: ["le salon"], hint: "masculine", exp: "<span class='fr'>le salon</span>" },
      { t: "type", q: "Écrivez avec le, la, l' ou les : <b>école</b>", a: ["l'école"], hint: "vowel", exp: "<span class='fr'>l'école</span>" },
      { t: "type", q: "Écrivez avec le, la, l' ou les : <b>chambres</b>", a: ["les chambres"], hint: "plural", exp: "<span class='fr'>les chambres</span>" },
      { t: "gaps", q: "Complétez avec le, la, l' ou les :", text: "___ salon est grand, mais ___ chambres sont petites et ___ salle de bains est vieille.", a: [["Le"], ["les"], ["la"]], hint: "salon / chambres / salle", exp: "Gap 1: <span class='fr'>Le salon</span>. Gap 2: <span class='fr'>les chambres</span>. Gap 3: <span class='fr'>la salle de bains</span>. vieille = old." },
      { t: "type", q: "Traduisez : <b>I love coffee, but I hate tea.</b>", a: ["J'adore le café, mais je déteste le thé."], alt: ["J'adore le café mais je déteste le thé.", "J'aime le café, mais je déteste le thé."], hint: "le twice", exp: "<span class='fr'>J'adore le café, mais je déteste le thé.</span> Likes always take le / la / les." },
      { t: "type", q: "Traduisez : <b>my brother's car</b>", a: ["la voiture de mon frère"], hint: "la voiture de …", exp: "<span class='fr'>la voiture de mon frère</span>" },
      { t: "order", q: "Construisez : <b>The kitchen is small but the balcony is big.</b>", w: ["La", "cuisine", "est", "petite", "mais", "le", "balcon", "est", "grand."], exp: "<span class='fr'>La cuisine est petite mais le balcon est grand.</span>" },
      { t: "oral", kid: "o3", mode: "cue", title: "Dites-le en français", items: [
        { cue: "The kitchen is small.", fr: "La cuisine est petite." },
        { cue: "The apartment is quiet.", fr: "L'appartement est calme." },
        { cue: "The bedrooms are big.", fr: "Les chambres sont grandes." },
        { cue: "I love music.", fr: "J'adore la musique." },
        { cue: "I hate the rain.", fr: "Je déteste la pluie." },
        { cue: "my mother's car", fr: "la voiture de ma mère" } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : chez vous", isBreak: true },
  /* ===================== STAGE 4: UN OR LE ===================== */
  {
    id: "s4", part: 2, minutes: 16, title: "Un ou le ? Les deux ensemble",
    exam: "A good description uses both: first <span class='fr'>il y a un parc</span>, then <span class='fr'>le parc est très beau</span>. This is how examiners hear that you can build a text, not only sentences.",
    blocks: [
      { t: "teach", topic: "choice", html: `
<h4>First time un, then le</h4>
<div class="rule">The first time: <b>un / une / des</b>. After that, we both know it: <b>le / la / les</b>.<br>
<span class="fr">J'ai un chien. Le chien s'appelle Max.</span><br>
<span class="fr">Dans ma rue, il y a une école. L'école est grande.</span><br>
<span class="fr">Il y a des magasins. Les magasins sont chers.</span> (expensive)</div>
<div class="rule"><b>Have</b> = un / une / des. <b>Like</b> = le / la / les.<br>
<span class="fr">J'ai un chat.</span> (I have a cat) but <span class="fr">J'aime les chats.</span> (I like cats in general)</div>
<div class="rule"><b>c'est</b> works with both: <span class="fr">C'est un parc.</span> (it's a park, one of many) · <span class="fr">C'est le parc de mon quartier.</span> (it's the park of my neighbourhood, a specific one).<br>
Plural: <span class="fr">Ce sont des amis.</span> (They are friends.)</div>
<div class="tip">Remember Lesson 2: languages take le after est and apprendre (<span class="fr">Ma langue maternelle est le russe.</span>), but no article after parler (<span class="fr">Je parle russe.</span>).</div>`},
      { t: "mc", q: "<span class='fr'>J'ai ___ chat. ___ chat est noir.</span> (black)", o: ["un / Le", "le / Un", "un / Un"], a: 0, exp: "First time: <span class='fr'>un chat</span>. Then we know it: <span class='fr'>Le chat</span>." },
      { t: "mc", q: "<span class='fr'>Mes enfants adorent ___ animaux.</span>", o: ["des", "les", "de"], a: 1, exp: "A like in general: <span class='fr'>les animaux</span>." },
      { t: "mc", q: "<span class='fr'>Nous avons ___ animaux : un chien et un chat.</span>", o: ["des", "les"], a: 0, exp: "Have: <span class='fr'>des animaux</span>." },
      { t: "mc", q: "<span class='fr'>C'est ___ bureau de ma femme.</span>", o: ["un", "le"], a: 1, exp: "A specific one (my wife's): <span class='fr'>le bureau de ma femme</span>." },
      { t: "gaps", q: "Complétez :", text: "Dans mon quartier, il y a ___ bibliothèque. ___ bibliothèque est très grande.", a: [["une"], ["La"]], hint: "first time / then known", exp: "Gap 1: first time: <span class='fr'>une</span>. Gap 2: now we know it: <span class='fr'>La</span>." },
      { t: "gaps", q: "Complétez :", text: "J'ai ___ sœur. Elle aime ___ sport et elle déteste ___ pluie.", a: [["une"], ["le"], ["la"]], hint: "have / like / dislike", exp: "Gap 1: have: <span class='fr'>une sœur</span>. Gaps 2 and 3: likes: <span class='fr'>le sport</span>, <span class='fr'>la pluie</span>." },
      { t: "type", q: "Traduisez : <b>There is a park. The park is beautiful.</b>", a: ["Il y a un parc. Le parc est beau."], alt: ["Il y a un parc. Le parc est très beau."], hint: "un, then le", exp: "<span class='fr'>Il y a un parc. Le parc est beau.</span>" },
      { t: "type", q: "Traduisez : <b>They are friends.</b>", a: ["Ce sont des amis."], alt: ["Ce sont des amies.", "Ils sont amis.", "Elles sont amies."], hint: "ce sont des …", exp: "<span class='fr'>Ce sont des amis.</span>" },
      { t: "type", q: "Traduisez : <b>I have a cat, but I prefer dogs.</b>", a: ["J'ai un chat, mais je préfère les chiens."], alt: ["J'ai un chat mais je préfère les chiens."], hint: "have = un, prefer = les", exp: "<span class='fr'>J'ai un chat, mais je préfère les chiens.</span>" },
      { t: "order", q: "Construisez : <b>There are shops, but the shops are expensive.</b>", w: ["Il", "y", "a", "des", "magasins,", "mais", "les", "magasins", "sont", "chers."], exp: "des the first time, les the second time." },
      { t: "oral", kid: "o4", mode: "cue", title: "Un ou le ? Réponse rapide", items: [
        { cue: "I have a dog. The dog is called Max.", fr: "J'ai un chien. Le chien s'appelle Max." },
        { cue: "There is a school. The school is big.", fr: "Il y a une école. L'école est grande." },
        { cue: "I like cats.", fr: "J'aime les chats." },
        { cue: "We have a balcony.", fr: "Nous avons un balcon." },
        { cue: "It's my father's car.", fr: "C'est la voiture de mon père." },
        { cue: "They are friends.", fr: "Ce sont des amis." } ] }
    ]
  },
  /* ===================== STAGE 5: LISTENING ===================== */
  {
    id: "s5", part: 2, minutes: 12, title: { tcf: "TCF, compréhension orale : La visite d'un appartement", tef: "TEF, compréhension orale : La visite d'un appartement" },
    exam: { tcf: "Visits and descriptions of places are common in the TCF listening test. In the TCF listening test each recording plays <b>only once</b>, and the question comes <b>after</b> it. Train for that: press Écouter <b>before</b> you read the questions, listen once, then answer. Listen again only to check, then open the transcript.", tef: "In the TEF listening test, visits and descriptions of places are common. Read the questions first: they tell you which rooms and places to listen for." },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> The listening test (39 questions, 35 minutes) starts with short everyday dialogues and messages on familiar topics. Each recording plays <b>once</b>, then you see the question and choose one answer. This dialogue trains exactly that.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> The listening test (40 questions, 40 minutes) starts with short everyday conversations, then public announcements and phone messages. Each recording plays <b>once</b>, and you read the questions <b>before</b> it starts. This dialogue trains exactly that.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the title and guess the topic (a phone call, a school, a job).</li><li><b>During:</b> listen for names, numbers, places, and <i>ne … pas</i> (it changes the answer).</li><li><b>After:</b> the question appears only now. Answer at once: your first idea is usually right.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> read the questions and find the key word in each one (<i>où, quel âge, qui</i>, a job, a place).</li><li><b>During:</b> listen only for those answers. Names, numbers and <i>ne … pas</i> matter most.</li><li><b>After:</b> answer at once, then go to the next question. Don't stay on one question.</li></ol></div>" } },
      { t: "listen", id: "d1", title: "Tomás visits an apartment in Laval",
        intro: "Madame Okafor shows her apartment to Tomás. New words: <span class='fr'>voici</span> = here is, <span class='fr'>combien de</span> = how many, <span class='fr'>beaucoup</span> = a lot.",
        lines: [
          { who: "Mme Okafor", v: "f", fr: "Bonjour monsieur ! Voici l'appartement." },
          { who: "Tomás", v: "m", fr: "Bonjour madame. Il y a combien de chambres ?" },
          { who: "Mme Okafor", v: "f", fr: "Il y a deux chambres, un salon, une cuisine et une salle de bains." },
          { who: "Tomás", v: "m", fr: "Le salon est très grand ! Mais la cuisine est petite, non ?" },
          { who: "Mme Okafor", v: "f", fr: "Oui, la cuisine est petite, mais il y a un balcon." },
          { who: "Tomás", v: "m", fr: "J'adore les balcons ! Et le quartier, il est calme ?" },
          { who: "Mme Okafor", v: "f", fr: "Oui, très calme. Il y a un parc, une école et des magasins." },
          { who: "Tomás", v: "m", fr: "Très bien, j'ai deux enfants. Il y a une bibliothèque ?" },
          { who: "Mme Okafor", v: "f", fr: "Non, il n'y a pas de bibliothèque, mais il y a un supermarché." },
          { who: "Tomás", v: "m", fr: "Très bien. J'aime beaucoup l'appartement !" }
        ] },
      { t: "mc", topic: "listening", q: "L'appartement a…", o: ["une chambre", "deux chambres", "trois chambres"], a: 1, exp: "<span class='fr'>Il y a deux chambres, un salon, une cuisine et une salle de bains.</span> combien de = how many." },
      { t: "mc", topic: "listening", q: "Qu'est-ce qui est petit ?", o: ["le salon", "la cuisine", "le balcon"], a: 1, exp: "<span class='fr'>Oui, la cuisine est petite.</span>" },
      { t: "mc", topic: "listening", q: "Il y a un balcon ?", o: ["Oui", "Non"], a: 0, exp: "<span class='fr'>Mais il y a un balcon.</span>" },
      { t: "mc", topic: "listening", q: "Le quartier est…", o: ["calme", "petit", "cher"], a: 0, exp: "<span class='fr'>Oui, très calme.</span>" },
      { t: "mc", topic: "listening", q: "Qu'est-ce qu'il n'y a pas dans le quartier ?", o: ["une école", "une bibliothèque", "un supermarché"], a: 1, exp: "<span class='fr'>Il n'y a pas de bibliothèque, mais il y a un supermarché.</span>" },
      { t: "mc", topic: "listening", q: "Vrai ou faux : Tomás aime l'appartement.", o: ["Vrai", "Faux"], a: 0, exp: "Vrai: <span class='fr'>J'aime beaucoup l'appartement !</span> beaucoup = a lot." },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Il y a un parc, une école et des magasins.'>Écouter</button>", a: ["Il y a un parc, une école et des magasins."], alt: ["Il y a un parc une école et des magasins."], hint: "un, une, des", exp: "<span class='fr'>Il y a un parc, une école et des magasins.</span>" },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='La cuisine est petite.'>Écouter</button>", a: ["La cuisine est petite."], hint: "feminine", exp: "<span class='fr'>La cuisine est petite.</span>" },
      { t: "oral", kid: "o5", mode: "shadow", title: "Écho et shadowing sur le dialogue", line: "d1" }
    ]
  },
  /* ===================== STAGE 6: TCF TASK 1 ===================== */
  {
    id: "s6", exam_only: "tcf", part: 2, minutes: 14, tcf: true, title: "TCF, tâche 1 : votre logement et votre quartier",
    exam: "\"Parlez-moi de votre logement\" (your home) is a frequent Task 1 question. Describe it in three steps and use both un and le.",
    blocks: [
      { t: "teach", html: `
<h4>Décrire son logement en trois étapes</h4>
<div class="rule">1. What it is and where: <span class="fr">J'habite dans un appartement à Ottawa.</span><br>
2. The rooms, then one detail: <span class="fr">Il y a deux chambres et un salon. Le salon est grand.</span><br>
3. The neighbourhood and what you like: <span class="fr">Dans le quartier, il y a un parc. J'adore le parc !</span></div>
<div class="model"><span class="fr">J'habite dans un appartement à Edmonton avec ma famille. Il y a trois chambres, un salon et une petite cuisine. Le salon est très grand et il y a un balcon. Dans le quartier, il y a une école et des magasins, mais il n'y a pas de parc. Le quartier est calme. J'aime beaucoup l'appartement !</span></div>
<div class="tcf"><span class="fr">un logement</span> = a home (any kind). <span class="fr">J'habite dans un appartement / dans une maison.</span></div>`},
      { t: "teach", kid: "st1", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1.</b> Answer every question in <b>two sentences</b>: the answer, then one detail. Never one word. If you need a second, say <span class=\"fr\">Alors…</span> (so…) and go on. If you don't understand: <span class=\"fr\">Pardon ? Vous pouvez répéter, s'il vous plaît ?</span></div><div class=\"rule\"><b>Modèle à réutiliser</b> (change the words in … for your own):<ul style=\"margin:4px 0\"><li><span class=\"fr\">J'habite dans un appartement / une maison à …</span></li><li><span class=\"fr\">Il y a … chambres, un salon et une cuisine.</span></li><li><span class=\"fr\">Dans le quartier, il y a des …</span></li><li><span class=\"fr\">J'aime le quartier parce que …</span></li></ul></div>" },
      { t: "mc", topic: "choice", q: "<span class='fr'>Parlez-moi de votre quartier.</span> Best start:", o: ["Il y a parc et magasins.", "Dans mon quartier, il y a un parc et des magasins.", "Dans mon quartier, il y a le parc et les magasins."], a: 1, exp: "First time: un / des. The first option has no articles: not possible in French." },
      { t: "type", topic: "def", q: "Répondez (you live in a house in Regina) : <span class='fr'>Vous habitez où ?</span>", a: ["J'habite dans une maison à Regina."], alt: ["J'habite à Regina, dans une maison."], hint: "dans une maison à …", exp: "<span class='fr'>J'habite dans une maison à Regina.</span>" },
      { t: "order", topic: "choice", q: "Construisez : <b>There is a balcony and the balcony is big.</b>", w: ["Il", "y", "a", "un", "balcon", "et", "le", "balcon", "est", "grand."], exp: "un first, le after." },
      { t: "oral", kid: "o6", mode: "talk", questions: ["<span class=\"fr\">Vous habitez où ?</span>", "<span class=\"fr\">Vous habitez dans un appartement ou dans une maison ?</span>", "<span class=\"fr\">Qu'est-ce qu'il y a dans votre quartier ?</span>", "<span class=\"fr\">Vous aimez votre quartier ?</span>"], title: "Votre logement, 3 fois", prompt: "Parlez-moi de votre logement et de votre quartier.", rounds: [60, 45, 35], check: "Three steps? un / une / des the first time, le / la / les after? One negative (il n'y a pas de)? One like (j'adore le …)? Fix one thing and go again.", model: "J'habite dans un appartement à Edmonton. Il y a trois chambres, un salon et une petite cuisine. Le salon est très grand. Dans le quartier, il y a une école et des magasins, mais il n'y a pas de parc. J'aime beaucoup l'appartement." },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 6 (TEF): SECTION A ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 14, tcf: true, title: "TEF, préparation à la section A : appeler pour un appartement à louer",
    exam: "Apartments for rent are among the most common Section A adverts. Prepare questions on the rooms, the details and the neighbourhood.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Appartement à louer à Gatineau : deux chambres, un salon, une cuisine.</span> <span class="fr">Quartier calme.</span> <span class="fr">Appelez monsieur Nguyen.</span></p></div>
<div class="info">In the real TEF, you phone the person in the advert; the examiner plays monsieur Nguyen. You have 5 minutes to get the information you need, with polite questions.</div>
<h4>Vos questions</h4>
<div class="rule"><span class="fr">Bonjour monsieur, je vous appelle pour l'appartement.</span><br>
Details (le / la / les, it is in the advert): <span class="fr">Les chambres sont grandes ?</span> <span class="fr">La cuisine est grande ?</span> <span class="fr">L'appartement est calme ?</span><br>
New things (un / une / des): <span class="fr">Il y a un balcon ?</span> <span class="fr">Il y a une salle de bains ou deux ?</span> <span class="fr">Il y a des magasins dans le quartier ?</span> <span class="fr">Il y a une école ?</span></div>
<div class="tcf">The advert says <span class="fr">deux chambres</span>: so you ask <span class="fr">Les chambres sont grandes ?</span> with les. It doesn't mention a balcony: so <span class="fr">Il y a un balcon ?</span> with un.</div>`},
      { t: "teach", kid: "sta", html: "<div class=\"tcf\"><b>Stratégie TEF, section A.</b><ol style=\"margin:4px 0\"><li>Read the ad and plan <b>one question per piece of information</b> in it.</li><li>Ask one short question, listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then ask the next one.</li><li>Aim for about 10 questions in the 5 minutes. Never stop after two.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li>To start: <span class=\"fr\">Bonjour madame / monsieur, je vous appelle pour l'annonce.</span></li><li>To ask: <span class=\"fr\">Vous … ?</span> / <span class=\"fr\">Est-ce que … ?</span></li><li>To finish: <span class=\"fr\">Merci beaucoup, au revoir !</span></li></ul></div>" },
      { t: "mc", topic: "choice", q: "The advert mentions a kitchen. You ask:", o: ["Il y a une cuisine ?", "La cuisine est grande ?"], a: 1, exp: "You already know there is one: ask a detail with <span class='fr'>la</span>." },
      { t: "type", topic: "indef", q: "Demandez : <b>Is there a balcony?</b>", a: ["Il y a un balcon ?"], alt: ["Est-ce qu'il y a un balcon ?"], hint: "il y a un …", exp: "<span class='fr'>Il y a un balcon ?</span>" },
      { t: "type", topic: "def", q: "Demandez : <b>Are the bedrooms big?</b>", a: ["Les chambres sont grandes ?"], alt: ["Est-ce que les chambres sont grandes ?"], hint: "plural, feminine", exp: "<span class='fr'>Les chambres sont grandes ?</span>" },
      { t: "order", topic: "indef", q: "Construisez : <b>Are there shops in the neighbourhood?</b>", w: ["Il", "y", "a", "des", "magasins", "dans", "le", "quartier ?"], exp: "<span class='fr'>Il y a des magasins dans le quartier ?</span>" },
      { t: "oral", kid: "o6e", mode: "talk", title: "Votre appel, 3 fois", prompt: "Vous appelez monsieur Nguyen : dites bonjour, puis posez cinq questions sur l'appartement et le quartier (une sixième question est en plus, si vous voulez).", rounds: [60, 45, 35], check: "le / la / les for what is in the advert, un / une / des for new things? vous or il y a in every question? Voice going up?", model: "Bonjour monsieur, je vous appelle pour l'appartement. Les chambres sont grandes ? La cuisine est grande ? Il y a un balcon ? Il y a des magasins dans le quartier ? Il y a une école ? L'appartement est calme ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 7: READING ===================== */
  {
    id: "s7", part: 2, minutes: 9, title: { tcf: "TCF, compréhension écrite : Le quartier de Ji-woo", tef: "TEF, compréhension écrite : Le quartier de Ji-woo" },
    exam: { tcf: "In TCF reading, descriptions of places test details: read each question, then find the one sentence that answers it.", tef: "In TEF reading, descriptions of places test details: read each question, then find the one sentence that answers it." },
    blocks: [
      { t: "teach", html: `
<p>Ji-woo writes to her cousin in Seoul about her new home in Québec.</p><div class="tip">New words: <span class="fr">joli / jolie</span> = pretty, <span class="fr">une pièce</span> = a room, <span class="fr">préféré / préférée</span> = favourite, <span class="fr">l'hiver</span> = winter.</div>
<div class="reading">
<p><span class="fr">Salut Min-ji ! J'habite dans un appartement à Québec, dans le quartier Saint-Roch.</span></p>
<p><span class="fr">L'appartement est petit : il y a une chambre, un salon et une cuisine. La cuisine est très jolie et il y a un grand balcon.</span> <span class="fr">Le balcon, c'est ma pièce préférée !</span></p>
<p><span class="fr">Dans le quartier, il y a des cafés, des restaurants et une bibliothèque. La bibliothèque est très belle.</span> <span class="fr">Il n'y a pas de supermarché, mais il y a des petits magasins.</span></p>
<p><span class="fr">J'aime beaucoup la ville, mais je déteste l'hiver !</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "L'appartement de Ji-woo a…", o: ["une chambre", "deux chambres", "trois chambres"], a: 0, exp: "<span class='fr'>Il y a une chambre, un salon et une cuisine.</span>" },
      { t: "mc", topic: "reading", q: "Sa pièce préférée, c'est…", o: ["la cuisine", "le salon", "le balcon"], a: 2, exp: "<span class='fr'>Le balcon, c'est ma pièce préférée !</span> une pièce = a room." },
      { t: "mc", topic: "reading", q: "Dans le quartier, il n'y a pas de…", o: ["café", "supermarché", "bibliothèque"], a: 1, exp: "<span class='fr'>Il n'y a pas de supermarché.</span>" },
      { t: "mc", topic: "reading", q: "La bibliothèque est…", o: ["petite", "très belle", "loin"], a: 1, exp: "<span class='fr'>La bibliothèque est très belle.</span>" },
      { t: "mc", topic: "reading", q: "Vrai ou faux : Ji-woo aime l'hiver.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>Je déteste l'hiver !</span> l'hiver = winter." },
      { t: "type", topic: "reading", q: "Imaginez que vous êtes Ji-woo (relisez son message). Répondez à sa place : <span class='fr'>Qu'est-ce qu'il y a dans votre quartier ?</span>", a: ["Il y a des cafés, des restaurants et une bibliothèque."], alt: ["Dans mon quartier, il y a des cafés, des restaurants et une bibliothèque.", "Il y a des cafés, des restaurants, une bibliothèque et des petits magasins."], hint: "il y a des …", exp: "<span class='fr'>Il y a des cafés, des restaurants et une bibliothèque.</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s7d", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : des petites annonces", tef: "TEF, compréhension écrite : un texte à trous" },
    exam: { tcf: "The TCF reading test (39 questions, 60 minutes) starts with very simple messages and short letters, then ads, menus and timetables. For each question, one answer is correct.", tef: "The TEF reading test (40 questions, 60 minutes) starts with everyday documents (flyers, notices, small ads), then a text with gaps. Read the questions first, then find the answer in the document." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez les petites annonces.</p><div class=\"info\"><b>Format TCF.</b> Ads like these come early in the reading test. Read the question, then find the ad that answers it.</div><div class=\"tip\">Nouveau mot : <span class=\"fr\">une petite annonce</span> = a small ad.</div><div class=\"reading\"><p><b>Petites annonces : appartements</b></p><p><b>1.</b> <span class=\"fr\">Laval : grand appartement, deux chambres, un salon et une cuisine. Il y a un balcon.</span></p><p><b>2.</b> <span class=\"fr\">Montréal : petit appartement, une chambre, dans un quartier calme. Il n'y a pas de balcon.</span></p><p><b>3.</b> <span class=\"fr\">Sherbrooke : appartement pour étudiants, trois chambres, dans un quartier avec des cafés et une bibliothèque.</span></p></div>", tef: "<p>Lisez le message et choisissez le bon mot pour chaque blanc.</p><div class=\"info\"><b>Format TEF.</b> Questions 8 to 17 of the reading test are a short text with gaps. For each gap you choose the right word.</div><div class=\"reading\"><p><b>Message à une amie</b></p><p>Salut Clara ! J'habite dans ___ (1) appartement à Laval. ___ (2) appartement est petit, mais ___ (3) cuisine est très jolie. Dans le quartier, il y a ___ (4) cafés et ___ (5) bibliothèque.</p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Read the <b>question</b> first.</li><li>Find its key word in the text: a name, a number, a place, a job.</li><li>Read only that sentence again, then choose. You don't need to understand every word.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Look at the <b>type</b> of document (ad, notice, poster, message): it tells you what it is for.</li><li>Read the question, find its key word in the document, read that sentence again.</li><li>For a gap: look at the word just <b>before</b> it (<i>je, nous, un, la</i>). It tells you the form.</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "Quel appartement a un balcon ?", o: ["l'appartement 1, à Laval", "l'appartement 2, à Montréal", "l'appartement 3, à Sherbrooke"], a: 0, exp: "Ad 1: <span class='fr'>Il y a un balcon.</span> Ad 2 says <span class='fr'>Il n'y a pas de balcon.</span>" },
      { t: "mc", kid: "d2", exam: "tcf", topic: "reading", q: "L'appartement de Montréal a…", o: ["une chambre", "deux chambres", "trois chambres"], a: 0, exp: "Ad 2: <span class='fr'>petit appartement, une chambre</span>." },
      { t: "mc", kid: "d3", exam: "tcf", topic: "reading", q: "L'appartement pour étudiants est à…", o: ["Sherbrooke", "Laval", "Montréal"], a: 0, exp: "Ad 3: <span class='fr'>Sherbrooke : appartement pour étudiants</span>." },
      { t: "mc", kid: "d4", exam: "tcf", topic: "reading", q: "Le quartier de l'appartement 2 est…", o: ["calme", "grand", "joli"], a: 0, exp: "Ad 2: <span class='fr'>dans un quartier calme</span>." },
      { t: "mc", kid: "e1", exam: "tef", topic: "reading", q: "Blanc 1 : J'habite dans ___ appartement à Laval.", o: ["un", "le", "une"], a: 0, exp: "First time you speak of it, so un; appartement is masculine: <span class='fr'>un appartement</span>." },
      { t: "mc", kid: "e2", exam: "tef", topic: "reading", q: "Blanc 2 : ___ appartement est petit.", o: ["L'", "Un", "La"], a: 0, exp: "Now it is known: le, and le becomes l' before a vowel: <span class='fr'>L'appartement</span>." },
      { t: "mc", kid: "e3", exam: "tef", topic: "reading", q: "Blanc 3 : mais ___ cuisine est très jolie.", o: ["la", "une", "le"], a: 0, exp: "The kitchen of this apartment, a known thing; cuisine is feminine: <span class='fr'>la cuisine</span>." },
      { t: "mc", kid: "e4", exam: "tef", topic: "reading", q: "Blanc 4 : il y a ___ cafés.", o: ["des", "les", "un"], a: 0, exp: "After il y a, new things: un, une, des. Plural: <span class='fr'>des cafés</span>." },
      { t: "mc", kid: "e5", exam: "tef", topic: "reading", q: "Blanc 5 : et ___ bibliothèque.", o: ["une", "la", "des"], a: 0, exp: "After il y a, a new thing, feminine: <span class='fr'>une bibliothèque</span>." }
    ]
  },
  /* ===================== STAGE 8: FINAL CHALLENGE ===================== */
  {
    id: "s8", part: 2, minutes: 10, title: "Défi final",
    blocks: [
      { t: "teach", html: `<p>Everything from today, mixed with earlier lessons. Try without hints.</p>` },
      { t: "mc", topic: "def", q: "Trouvez l'erreur : <i>J'aime chiens.</i>", o: ["J'aime les chiens.", "J'aime des chiens.", "J'aime un chiens."], a: 0, exp: "A like in general: <span class='fr'>les chiens</span>." },
      { t: "mc", topic: "indef", q: "Trouvez l'erreur : <i>Il n'y a pas une école.</i>", o: ["Il n'y a pas d'école.", "Il n'y a pas l'école.", "Il n'y a pas des écoles."], a: 0, exp: "After a negative: <span class='fr'>pas d'école</span>." },
      { t: "mc", topic: "sounds", q: "Trouvez l'erreur : <i>le hôpital</i>", o: ["l'hôpital", "la hôpital", "les hôpital"], a: 0, exp: "Silent h: <span class='fr'>l'hôpital</span>." },
      { t: "gaps", topic: "choice", q: "Complétez :", text: "J'habite dans ___ maison. ___ maison est grande et il y a ___ jardin.", a: [["une"], ["La"], ["un"]], hint: "first time / known / first time", exp: "Gap 1: <span class='fr'>une maison</span>. Gap 2: <span class='fr'>La maison</span>. Gap 3: new thing: <span class='fr'>un jardin</span>." },
      { t: "type", topic: "choice", q: "Traduisez : <b>We have a dog and we love animals.</b>", a: ["Nous avons un chien et nous adorons les animaux."], alt: ["Nous avons un chien et nous aimons les animaux.", "On a un chien et on adore les animaux."], hint: "have = un, love = les", exp: "<span class='fr'>Nous avons un chien et nous adorons les animaux.</span>" },
      { t: "type", topic: "def", q: "Traduisez : <b>my sister's bedroom</b>", a: ["la chambre de ma sœur"], alt: ["la chambre de ma soeur"], hint: "la chambre de …", exp: "<span class='fr'>la chambre de ma sœur</span>" },
      { t: "type", topic: "indef", q: "Traduisez : <b>In my street, there are two restaurants and a pharmacy.</b>", a: ["Dans ma rue, il y a deux restaurants et une pharmacie."], hint: "une pharmacie", exp: "<span class='fr'>Dans ma rue, il y a deux restaurants et une pharmacie.</span>" },
      { t: "mc", topic: "people", q: "<span class='fr'>Ma voisine est ___ .</span> (une voisine = a neighbour, a woman; she cooks in a restaurant)", o: ["cuisinier", "cuisinière", "une cuisinière"], a: 1, exp: "Feminine job, no article after est: <span class='fr'>cuisinière</span>." },
      { t: "order", topic: "choice", q: "Construisez : <b>It's the library of my neighbourhood.</b>", w: ["C'est", "la", "bibliothèque", "de", "mon", "quartier."], exp: "A specific one: <span class='fr'>C'est la bibliothèque de mon quartier.</span>" }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 40, homework: true, title: "Travail supplémentaire",
    exam: "Do it today or tomorrow. Say every answer out loud, even the written ones.",
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b><br><b>Mots actifs</b> (learn them to use when you speak and write): <span class=\"fr\">un appartement</span>, <span class=\"fr\">une maison</span>, <span class=\"fr\">une chambre</span>, <span class=\"fr\">un salon</span>, <span class=\"fr\">une cuisine</span>, <span class=\"fr\">une salle de bains</span>, <span class=\"fr\">le quartier</span>, <span class=\"fr\">un parc</span>, <span class=\"fr\">une école</span>, <span class=\"fr\">des magasins</span>, <span class=\"fr\">il y a</span>, <span class=\"fr\">il n'y a pas de</span>, <span class=\"fr\">c'est</span>, <span class=\"fr\">ce sont</span><br><b>Mots à reconnaître</b> (understand them when you read and listen; you do not need to use them yet): <span class=\"fr\">un logement</span>, <span class=\"fr\">une pièce</span>, <span class=\"fr\">jolie</span>, <span class=\"fr\">préférée</span>, <span class=\"fr\">l'hiver</span>, <span class=\"fr\">beaucoup</span>, <span class=\"fr\">une petite annonce</span>, <span class=\"fr\">voici</span></div>" },
      { t: "teach", html: `
<p>Your extra work, about 40 minutes:</p>
<ol><li><b>Drills</b> (12 questions).</li><li><b>Writing:</b> your home and your neighbourhood.</li><li><b>Speaking:</b> two exam questions, recorded.</li><li><b>Quick answers out loud.</b></li></ol>
<h4>Part 1: drills</h4>`},
      { t: "mc", topic: "indef", q: "<span class='fr'>Il y a ___ supermarché.</span>", o: ["un", "une", "le"], a: 0, exp: "First time, masculine: <span class='fr'>un supermarché</span>." },
      { t: "mc", topic: "def", q: "<span class='fr'>Je préfère ___ thé.</span>", o: ["un", "le", "de"], a: 1, exp: "Preference: <span class='fr'>le thé</span>." },
      { t: "mc", topic: "def", q: "<span class='fr'>___ enfants sont à l'école.</span>", o: ["Les", "Des", "L'"], a: 0, exp: "Specific children (ours): <span class='fr'>Les enfants</span>." },
      { t: "type", topic: "def", q: "Écrivez avec le, la, l' ou les : <b>hôtel</b>", a: ["l'hôtel"], hint: "silent h", exp: "<span class='fr'>l'hôtel</span>" },
      { t: "type", topic: "indef", q: "Écrivez avec un, une ou des : <b>pharmacie</b>", a: ["une pharmacie"], hint: "feminine", exp: "<span class='fr'>une pharmacie</span>" },
      { t: "type", topic: "indef", q: "Écrivez avec un, une ou des : <b>enfants</b>", a: ["des enfants"], hint: "plural", exp: "<span class='fr'>des enfants</span>" },
      { t: "type", topic: "indef", q: "Mettez à la forme négative : <span class='fr'>Il y a des cafés.</span>", a: ["Il n'y a pas de cafés."], hint: "des → de", exp: "<span class='fr'>Il n'y a pas de cafés.</span>" },
      { t: "gaps", topic: "choice", q: "Complétez :", text: "J'ai ___ amie à Halifax. ___ amie de ma sœur habite aussi à Halifax.", a: [["une"], ["L'"]], hint: "first time / specific (my sister's)", exp: "Gap 1: <span class='fr'>une amie</span>. Gap 2: a specific friend: <span class='fr'>L'amie de ma sœur</span>." },
      { t: "gaps", topic: "def", q: "Complétez :", text: "Mon fils adore ___ musique, mais il déteste ___ sport.", a: [["la"], ["le"]], hint: "likes", exp: "Gap 1: <span class='fr'>la musique</span>. Gap 2: <span class='fr'>le sport</span>." },
      { t: "type", topic: "choice", q: "Traduisez : <b>There is a garden. The garden is small.</b>", a: ["Il y a un jardin. Le jardin est petit."], hint: "un, then le", exp: "<span class='fr'>Il y a un jardin. Le jardin est petit.</span>" },
      { t: "type", topic: "def", q: "Traduisez : <b>the kitchen of the apartment</b>", a: ["la cuisine de l'appartement"], hint: "de l' before a vowel", exp: "<span class='fr'>la cuisine de l'appartement</span>" },
      { t: "order", topic: "choice", q: "Construisez : <b>I live in an apartment, but I prefer houses.</b>", w: ["J'habite", "dans", "un", "appartement,", "mais", "je", "préfère", "les", "maisons."], exp: "<span class='fr'>un appartement</span> (have), <span class='fr'>les maisons</span> (prefer)." },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1 (écrit).</b><ol style=\"margin:4px 0\"><li>Start with <span class=\"fr\">Bonjour</span> + the name (to a friend: <span class=\"fr\">Salut</span>).</li><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>End with <span class=\"fr\">Au revoir,</span> + your name.</li><li>Check: verb endings, accents, <span class=\"fr\">ne … pas</span>, then count the words.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF (écrit).</b><ol style=\"margin:4px 0\"><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>Use short, correct sentences: the examiner counts mistakes, not long words.</li><li>Check: verb endings, accents, <span class=\"fr\">ne … pas</span>, then count the words.</li></ol></div>" } },
      { t: "teach", kid: "wg0", html: "<h4>Étape 1 : écrit guidé</h4><div class=\"info\"><b>Writing in three steps.</b> 1. Guided: complete a model text with the word bank. 2. Alone: write your own text for the same task, with no help (the model stays hidden). 3. Check: press <b>Vérifier mon texte</b>, correct what it shows, then compare with the model.</div>" },
      { t: "gaps", kid: "wg", q: "Complétez le modèle avec la banque de mots : <b>de · des · le · un · un · une</b>", text: "J'habite dans ___ appartement à Surrey. Il y a trois chambres, ___ salon, ___ cuisine et deux salles de bains. Dans le quartier, il y a ___ magasins, mais il n'y a pas ___ bibliothèque. J'adore ___ quartier.", a: [["un"], ["un"], ["une"], ["des"], ["de"], ["le"]], hint: "de · des · le · un · un · une", exp: "Gap 1: <span class=\"fr\">un</span> (appartement is masculine, new information: un). Gap 2: <span class=\"fr\">un</span> (salon is masculine: un). Gap 3: <span class=\"fr\">une</span> (cuisine is feminine: une). Gap 4: <span class=\"fr\">des</span> (plural, new information: des). Gap 5: <span class=\"fr\">de</span> (after il n'y a pas: de). Gap 6: <span class=\"fr\">le</span> (a place we know (my neighbourhood): le)." },
      { t: "write", id: "w1", title: "Étape 2, seul : Your home and your neighbourhood",
        prompt: { tcf: "<b>Préparation à la tâche 1 du TCF.</b> This is writing practice, not yet the exam format (the exam asks 60 to 120 words). In the exam, Task 1 is a short message to a friend, a neighbour or a colleague, where you describe or give information. Write <b>50 to 80 words</b> about where you live: your home, the rooms, your neighbourhood and what you like or don't like. Use only French from Lessons 1 to 6.", tef: "<b>Préparation à la section A du TEF.</b> This is writing practice, not the TEF format (the exam asks at least 80 words). In the exam you continue a short news article; that needs the past tense, which comes later in Level 1. Here you train the base of every TEF text: short, correct sentences. Write <b>50 to 80 words</b> about where you live: your home, the rooms, your neighbourhood and what you like or don't like. Use only French from Lessons 1 to 6." },
        checklist: ["Where you live (j'habite dans un / une … à …)", "The rooms with il y a + un / une / des", "One detail with le / la / l' / les", "One negative (il n'y a pas de …)", "One like or dislike (j'aime / je déteste le …)"],
        checks: [
          function(t){ return / j'habite (dans|à) /.test(t); },
          function(t){ return / il y a (un|une|des|deux|trois|quatre) /.test(t); },
          function(t){ return /[.!] (le|la|les|l')[ a-zà-ÿ]/.test(t) || / (le|la|les) [a-zà-ÿ]+ (est|sont) /.test(t) || / l'[a-zà-ÿ]+ (est|sont) /.test(t); },
          function(t){ return / (n'y a pas|ne [a-zà-ÿ']+ pas|n'[a-zà-ÿ]+ pas) (de|d')/.test(t); },
          function(t){ return / (j'aime|j'adore|je déteste|je préfère|nous aimons|nous adorons)( beaucoup)? (le|la|les|l')/.test(t); }
        ],
        min: 50, max: 80,
        model: "J'habite dans un appartement à Surrey avec mon mari et nos enfants. Il y a trois chambres, un salon, une cuisine et deux salles de bains. La cuisine est grande et très belle. Dans le quartier, il y a une école, un parc et des magasins, mais il n'y a pas de bibliothèque. Le parc est beau et calme. J'adore le quartier, mais je déteste l'hiver !" },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: quick answers out loud</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : tout ensemble", items: [
        { cue: "There is a bank and a pharmacy.", fr: "Il y a une banque et une pharmacie." },
        { cue: "There is no park.", fr: "Il n'y a pas de parc." },
        { cue: "The kitchen is big.", fr: "La cuisine est grande." },
        { cue: "I love the winter.", fr: "J'adore l'hiver." },
        { cue: "I have a cat. The cat is called Mimi.", fr: "J'ai un chat. Le chat s'appelle Mimi." },
        { cue: "my friend's apartment", fr: "l'appartement de mon ami" },
        { cue: "Is there a balcony?", fr: "Il y a un balcon ?" } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 25,
      how: "Press <b>Écouter</b>, then <b>Enregistrer</b> and answer with the truth about you, in full sentences.",
      questions: [
        { q: "Vous habitez dans un appartement ou dans une maison ?", en: "Apartment or house, and the city.", model: "J'habite dans un appartement à Toronto." },
        { q: "Il y a combien de chambres ?", en: "How many bedrooms? (combien de = how many)", model: "Il y a deux chambres." },
        { q: "Comment est la cuisine ?", en: "What is the kitchen like? One adjective.", model: "La cuisine est petite, mais très belle." },
        { q: "Qu'est-ce que vous aimez dans votre quartier ?", en: "What do you like in your neighbourhood? (j'aime le / la / les …)", model: "J'aime le parc et les cafés." }
      ],
      check: "un / une / des for new things, le / la / les for details and likes? Adjective agrees with the room (la cuisine est petite)? Record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : répondez à 3 questions",
      seconds: 40,
      questions: [
        { q: "Vous habitez où ? Dans un appartement ou dans une maison ?", en: "Where do you live? Apartment or house?", model: "J'habite dans un appartement à Edmonton avec ma famille." },
        { q: "Parlez-moi de votre logement.", en: "Tell me about your home.", model: "Il y a trois chambres, un salon et une petite cuisine. Le salon est très grand et il y a un balcon." },
        { q: "Et votre quartier, il est comment ?", en: "And your neighbourhood, what is it like?", model: "Dans le quartier, il y a une école et des magasins, mais il n'y a pas de parc. Le quartier est calme. J'aime beaucoup le quartier." }
      ],
      check: "un / une / des the first time, le / la / les after? One negative? One like?"
    },
      tef: {
      title: "Simulation d'examen : posez la bonne question",
      seconds: 20,
      questions: [
        { q: "Oui, les chambres sont grandes.", en: "You phone monsieur Nguyen about the apartment. This is his answer. Start politely and ask the question that gets it.", model: "Bonjour monsieur, je vous appelle pour l'appartement. Les chambres sont grandes ?" },
        { q: "Oui, il y a un balcon.", en: "This is his answer. Ask the question that gets it.", model: "Il y a un balcon ?" },
        { q: "Oui, il y a des magasins et une école.", en: "This is his answer. Ask the question that gets it.", model: "Il y a des magasins dans le quartier ?" },
        { q: "Oui, l'appartement est très calme.", en: "This is his answer. Ask the question that gets it.", model: "L'appartement est calme ?" }
      ],
      check: "le / la / les for what is in the advert, un / une / des for new things? Voice going up?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 1 minute chacune",
      seconds: 60,
      questions: [
        { q: "Parlez-moi de votre logement.", en: "Tell me about your home.", model: "J'habite dans un appartement à Surrey. Il y a trois chambres, un salon, une cuisine et deux salles de bains. La cuisine est grande et très belle." },
        { q: "Qu'est-ce que vous aimez et qu'est-ce que vous n'aimez pas dans votre ville ?", en: "What do you like and not like in your city?", model: "J'aime beaucoup les parcs et les restaurants. J'adore la bibliothèque de mon quartier. Mais je n'aime pas l'hiver et je déteste la pluie !" }
      ],
      check: "Speak for the full minute. Listen back: clear /lə/ and /le/? Link in <i>un appartement</i>?"
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  sounds: { label: "Les sons des articles", rule: "le /lə/, la /la/, les /le/, un /ɛ̃/, une /yn/, des /de/. l' before a vowel or silent h. Links: un appartement /ɛ̃.na/, les écoles /le.ze/.", items: [
    { t: "mc", q: "Listen: <button class='play' data-say='les magasins'>Écouter</button>", o: ["le", "la", "les"], a: 2, exp: "/le/: <span class='fr'>les magasins</span>." },
    { t: "mc", q: "\"the school\"", o: ["la école", "l'école"], a: 1, exp: "<span class='fr'>l'école</span>" },
    { t: "mc", q: "Listen: <button class='play' data-say='un salon'>Écouter</button>", o: ["un", "une"], a: 0, exp: "<span class='ipa'>/ɛ̃/</span>: <span class='fr'>un salon</span>." },
    { t: "type", q: "Écrivez avec le, la, l' ou les : <b>appartement</b>", a: ["l'appartement"], hint: "vowel", exp: "<span class='fr'>l'appartement</span>" } ] },
  indef: { label: "un, une, des", rule: "First time or one of many: un / une / des. Il y a + un / une / des. French needs des in the plural. After a negative: de / d'.", items: [
    { t: "mc", q: "<span class='fr'>Il y a ___ école.</span>", o: ["un", "une", "des"], a: 1, exp: "<span class='fr'>une école</span>" },
    { t: "type", q: "Traduisez : <b>I have friends in Paris.</b>", a: ["J'ai des amis à Paris."], alt: ["J'ai des amies à Paris."], hint: "des", exp: "<span class='fr'>J'ai des amis à Paris.</span>" },
    { t: "type", q: "Mettez à la forme négative : <span class='fr'>Il y a un parc.</span>", a: ["Il n'y a pas de parc."], hint: "un → de", exp: "<span class='fr'>Il n'y a pas de parc.</span>" },
    { t: "mc", q: "<span class='fr'>Ce sont ___ amis.</span>", o: ["des", "les", "de"], a: 0, exp: "<span class='fr'>Ce sont des amis.</span>" } ] },
  def: { label: "le, la, l', les", rule: "A specific or known thing, something unique, and things in general after aimer, adorer, détester, préférer. de + name says whose: la chambre de Rosa.", items: [
    { t: "mc", q: "<span class='fr'>J'aime ___ café.</span>", o: ["un", "le", "de"], a: 1, exp: "<span class='fr'>le café</span>" },
    { t: "mc", q: "<span class='fr'>___ salle de bains est petite.</span>", o: ["Le", "La", "Les"], a: 1, exp: "<span class='fr'>La salle de bains</span>" },
    { t: "type", q: "Traduisez : <b>my father's car</b>", a: ["la voiture de mon père"], hint: "la voiture de …", exp: "<span class='fr'>la voiture de mon père</span>" },
    { t: "type", q: "Traduisez : <b>I hate the rain.</b>", a: ["Je déteste la pluie."], hint: "la", exp: "<span class='fr'>Je déteste la pluie.</span>" } ] },
  choice: { label: "Un ou le ?", rule: "First time un, then le. Have = un / une / des; like = le / la / les. C'est un parc (one of many) / C'est le parc de mon quartier (a specific one).", items: [
    { t: "gaps", q: "Complétez :", text: "Il y a ___ parc. ___ parc est grand.", a: [["un"], ["Le"]], hint: "first / then", exp: "<span class='fr'>un parc… Le parc…</span>" },
    { t: "mc", q: "<span class='fr'>J'ai ___ chien.</span>", o: ["un", "le"], a: 0, exp: "Have: <span class='fr'>un chien</span>." },
    { t: "mc", q: "<span class='fr'>J'adore ___ chiens.</span>", o: ["des", "les"], a: 1, exp: "Like: <span class='fr'>les chiens</span>." },
    { t: "type", q: "Traduisez : <b>There is a library. The library is beautiful.</b>", a: ["Il y a une bibliothèque. La bibliothèque est belle."], alt: ["Il y a une bibliothèque. La bibliothèque est très belle."], hint: "une, then la", exp: "<span class='fr'>Il y a une bibliothèque. La bibliothèque est belle.</span>" } ] },
  people: { label: "Rappel : masculin et féminin", rule: "vendeur / vendeuse, pharmacien / pharmacienne, cuisinier / cuisinière, acteur / actrice; no un / une after être + job.", items: [
    { t: "type", q: "Écrivez le féminin : <b>un boulanger</b>", a: ["une boulangère"], alt: ["boulangère"], hint: "-ère", exp: "<span class='fr'>une boulangère</span>" },
    { t: "type", q: "Écrivez le pluriel : <b>un bureau</b>", a: ["des bureaux"], alt: ["bureaux"], hint: "-eaux", exp: "<span class='fr'>des bureaux</span>" },
    { t: "mc", q: "<span class='fr'>Elle est ___ .</span>", o: ["actrice", "une actrice", "acteur"], a: 0, exp: "<span class='fr'>Elle est actrice.</span>" },
    { t: "mc", q: "<span class='fr'>un pays</span> → ", o: ["des pays", "des payss"], a: 0, exp: "No change." } ] }
};

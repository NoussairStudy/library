/* LinguaSolo – Lesson 11 content: Révision 2, review of Lessons 5 to 10 (Grammaire progressive débutant, chapters 10 to 20 and Bilan 2).
   No new grammar. Roadmap v4, row 11: mini mock exam (TCF: dialogues, ads, notices, Task 1, writing 60-90 words; TEF: pictures, notices,
   gap-fill, Section A preparation, short writing 60-90 words, writing practice, not TEF format). Modelled on Lesson 4. */
const LESSON = {
  id: "tcf-s1-l11",
  course: "French & Exam TCF Canada / TEF Canada",
  number: 11,
  total: 100,
  title: "Révision 2 : les leçons 5 à 10",
  subtitle: "Review of Lessons 5 to 10 with many drills: masculine, feminine and plural, un or le, au and du, mon and ce, describing people, avoir faim and avoir mal, pas de, and a mini exam",
  short: { s7d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Échauffement", s1: "Noms et articles", s2: "Au, du, mon, ce", s3: "Décrire, avoir", s4: "Pas de / pas le", s5: "Mini-examen : écoute", s6: "TCF tâche 1", s6e: "TEF préparation A", s7: "Lecture", s8: "Mini-examen : bilan", hw: "Travail supplémentaire" },
  canSay: [
    "Use the right noun form: <span class='fr'>un acteur, une actrice, des hôpitaux</span>",
    "Choose the article: <span class='fr'>J'ai une voiture. La voiture est rouge.</span>",
    "Say where things are: <span class='fr'>La pharmacie est en face du parc, à côté de la banque.</span>",
    "Talk about your things and people: <span class='fr'>Ma sœur a les cheveux longs. Cette veste est à moi.</span>",
    "Say how you feel: <span class='fr'>J'ai froid, j'ai mal à la tête, je n'ai pas de fièvre.</span>",
    "Write a message of 60 to 90 words about your neighbourhood and your week."
  ],
  introHtml: { tcf: "<div class='info'>Lesson 11 is your second review lesson. There is <b>no new grammar</b>: you practise everything from Lessons 5 to 10, with many drills, and you take a <b>mini TCF exam</b>: short dialogues, an ad and a notice, Task 1, and a writing task of 60 to 90 words.<br><br>First a warm-up on Lesson 10, then one review block at a time: the rule again, then drills, then speaking out loud. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>",
    tef: "<div class='info'>Lesson 11 is your second review lesson. There is <b>no new grammar</b>: you practise everything from Lessons 5 to 10, with many drills, and you take a <b>mini TEF exam</b>: pictures, notices, a gap-fill text, a Section A preparation, and a short writing task of 60 to 90 words.<br><br>First a warm-up on Lesson 10, then one review block at a time: the rule again, then drills, then speaking out loud. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>" },
  aboutHtml: { tcf: "<h3>Why this matters for the TCF</h3><p>The first questions of the TCF listening and reading tests use exactly this French: places in town, things, people, health. This mini exam shows you what you already understand, and what to review.</p>",
    tef: "<h3>Why this matters for the TEF</h3><p>The first questions of the TEF listening and reading tests use exactly this French: pictures of places and people, notices, short gap-fill texts. This mini exam shows you what you already understand, and what to review.</p>" },
  breakHtml: "<div class='info'>Half-time check. Four questions on everything. Record, listen to yourself, compare with the model, then <b>record a second time</b>.</div>",
  nextLesson: "Leçon 12",
  videos: {},
  stages: [
  /* ===================== WARM-UP: LESSON 10 ===================== */
  {
    id: "s0", part: 1, minutes: 7, title: "Échauffement : rappel de la leçon 10",
    exam: "A few minutes on the last lesson first. Then we go back to Lesson 5 and review step by step.",
    blocks: [
      { t: "teach", html: `<div class="info">A quick warm-up on Lesson 10. Answer fast, and say every answer out loud.</div>
<div class="rule">avoir + noun: <span class="fr">j'ai faim, j'ai soif, j'ai froid, j'ai chaud, j'ai sommeil, j'ai peur</span>.<br>
avoir mal à: <span class="fr">j'ai mal à la tête, au dos, aux dents, à l'oreille</span>.<br>
After a negative: <span class="fr">Je n'ai pas de voiture.</span> but <span class="fr">Je n'aime pas le café.</span></div>`},
      { t: "mc", q: "I'm cold:", o: ["Je suis froid.", "J'ai froid."], a: 1, exp: "avoir froid: <span class='fr'>J'ai froid.</span>" },
      { t: "mc", q: "<span class='fr'>J'ai mal ___ ventre.</span>", o: ["au", "à la", "aux"], a: 0, exp: "le ventre: à + le = <span class='fr'>au</span>." },
      { t: "mc", q: "<span class='fr'>Il n'y a pas ___ pharmacie ici.</span>", o: ["une", "de", "la"], a: 1, exp: "une → de after a negative." },
      { t: "type", q: "Traduisez : <b>I have a sore throat.</b>", a: ["J'ai mal à la gorge."], hint: "à la gorge", exp: "<span class='fr'>J'ai mal à la gorge.</span>" },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [
        { cue: "I'm hungry.", fr: "J'ai faim." },
        { cue: "My back hurts.", fr: "J'ai mal au dos." },
        { cue: "I don't have a fever.", fr: "Je n'ai pas de fièvre." },
        { cue: "I'm sick.", fr: "Je suis malade." },
        { cue: "We need a medicine.", fr: "Nous avons besoin d'un médicament." } ] }
    ]
  },
  /* ===================== STAGE 1: NOUNS AND ARTICLES (L5, L6) ===================== */
  {
    id: "s1", part: 1, minutes: 13, title: "Révision : masculin, féminin, pluriel ; un ou le",
    exam: "In the listening test, the article often tells you if it is one thing or many: <span class='fr'>le livre</span> /lə/ or <span class='fr'>les livres</span> /le/. The s at the end is silent.",
    blocks: [
      { t: "teach", topic: "nouns", html: `
<h4>Lesson 5: masculine, feminine, plural</h4>
<div class="rule">Feminine: usually + e: <span class="fr">un ami, une amie</span>; <span class="fr">un étudiant, une étudiante</span>.<br>
Other endings: <span class="fr">un acteur, une actrice</span>; <span class="fr">un vendeur, une vendeuse</span>; <span class="fr">un musicien, une musicienne</span>.<br>
Plural: usually + s (silent): <span class="fr">un livre, des livres</span>. -eau → -eaux: <span class="fr">un gâteau, des gâteaux</span>. -al → -aux: <span class="fr">un hôpital, des hôpitaux</span>.</div>
<h4>Lesson 6: un, une, des or le, la, les</h4>
<div class="rule"><b>un, une, des</b>: a new thing, one of many: <span class="fr">Il y a une pharmacie dans ma rue.</span><br>
<b>le, la, les</b>: a known or unique thing, or a thing in general after aimer: <span class="fr">La pharmacie est à côté du parc.</span> <span class="fr">J'aime le café.</span><br>
<b>l'</b> before a vowel: <span class="fr">l'hôpital, l'école</span>.</div>
<div class="mistake">✗ <i>J'aime un café.</i> (meaning coffee in general) → ✓ <span class="fr">J'aime le café.</span> ✗ <i>des hôpitals</i> → ✓ <span class="fr">des hôpitaux</span></div>`},
      { t: "mc", topic: "nouns", q: "The feminine of <span class='fr'>un acteur</span>:", o: ["une acteure", "une actrice", "une acteuse"], a: 1, exp: "-teur → -trice: <span class='fr'>une actrice</span>." },
      { t: "mc", topic: "nouns", q: "The feminine of <span class='fr'>un vendeur</span>:", o: ["une vendeuse", "une vendrice"], a: 0, exp: "-eur → -euse: <span class='fr'>une vendeuse</span>." },
      { t: "mc", topic: "nouns", q: "The plural of <span class='fr'>un hôpital</span>:", o: ["des hôpitals", "des hôpitaux"], a: 1, exp: "-al → -aux: <span class='fr'>des hôpitaux</span>." },
      { t: "mc", topic: "articles", q: "<span class='fr'>Il y a ___ banque dans mon quartier.</span>", o: ["une", "la"], a: 0, exp: "A new thing after il y a: <span class='fr'>une banque</span>." },
      { t: "mc", topic: "articles", q: "<span class='fr'>Je déteste ___ pluie.</span>", o: ["une", "la"], a: 1, exp: "After aimer / détester, the thing in general: <span class='fr'>la pluie</span>." },
      { t: "mc", topic: "articles", q: "<span class='fr'>J'ai un chien. ___ chien s'appelle Max.</span>", o: ["Un", "Le"], a: 1, exp: "Now it is known: <span class='fr'>Le chien s'appelle Max.</span>" },
      { t: "type", topic: "nouns", q: "Mettez au féminin : <span class='fr'>un musicien</span>", a: ["une musicienne"], hint: "-ien → -ienne", exp: "<span class='fr'>une musicienne</span>" },
      { t: "type", topic: "nouns", q: "Mettez au pluriel : <span class='fr'>un gâteau</span>", a: ["des gâteaux"], hint: "-eau → -eaux", exp: "<span class='fr'>des gâteaux</span>" },
      { t: "gaps", topic: "articles", q: "Complétez avec un, une, des, le, la, l' ou les :", text: "Dans mon quartier, il y a ___ parc et ___ hôpital. ___ parc est très grand. J'adore ___ arbres du parc.", a: [["un"], ["un"], ["Le"], ["les"]], hint: "new / new / known / in general after adorer", exp: "Gap 1 and 2: new things after il y a: <span class='fr'>un parc, un hôpital</span>. Gap 3: now known: <span class='fr'>Le parc</span>. Gap 4: after adorer: <span class='fr'>les arbres</span>. un arbre = a tree." },
      { t: "type", topic: "articles", q: "Traduisez : <b>I have a car. The car is red.</b>", a: ["J'ai une voiture. La voiture est rouge."], hint: "une, then la", exp: "<span class='fr'>J'ai une voiture. La voiture est rouge.</span>" },
      { t: "oral", kid: "o1", mode: "cue", title: "Réponse rapide", items: [
        { cue: "an actress", fr: "une actrice" },
        { cue: "some hospitals", fr: "des hôpitaux" },
        { cue: "a (female) student", fr: "une étudiante" },
        { cue: "I like coffee.", fr: "J'aime le café." },
        { cue: "There is a bank. The bank is closed.", fr: "Il y a une banque. La banque est fermée." } ] }
    ]
  },
  /* ===================== STAGE 2: AU, DU, MON, CE (L7, L8) ===================== */
  {
    id: "s2", part: 1, minutes: 14, title: "Révision : au, du ; mon, ton, son ; ce, cette, ces",
    exam: "Directions in town, lost objects, a shop: these are the first dialogues of the listening test. au / du and mon / ce come back in every one.",
    blocks: [
      { t: "teach", topic: "aude", html: `
<h4>Lesson 7: à and de with le, la, les</h4>
<div class="rule"><table><tr><th></th><th>le</th><th>la</th><th>l'</th><th>les</th></tr>
<tr><td>à</td><td><span class="fr">au</span></td><td><span class="fr">à la</span></td><td><span class="fr">à l'</span></td><td><span class="fr">aux</span></td></tr>
<tr><td>de</td><td><span class="fr">du</span></td><td><span class="fr">de la</span></td><td><span class="fr">de l'</span></td><td><span class="fr">des</span></td></tr></table>
<span class="fr">Je vais au cinéma.</span> <span class="fr">La pharmacie est en face du parc.</span> <span class="fr">Il joue au football. Elle joue du piano.</span></div>
<h4>Lesson 8: mon, ton, son ; ce, cette, ces</h4>
<div class="rule"><span class="fr">mon / ma / mes</span>, <span class="fr">ton / ta / tes</span>, <span class="fr">son / sa / ses</span>, <span class="fr">notre / nos</span>, <span class="fr">votre / vos</span>, <span class="fr">leur / leurs</span>.<br>
Before a vowel, <span class="fr">mon</span> even for a feminine noun: <span class="fr">mon amie</span>.<br>
<span class="fr">ce sac</span>, <span class="fr">cet ami</span> (before a vowel), <span class="fr">cette veste</span>, <span class="fr">ces chaussures</span>.</div>
<div class="mistake">✗ <i>à le parc</i> → ✓ <span class="fr">au parc</span> ✗ <i>ma amie</i> → ✓ <span class="fr">mon amie</span> ✗ <i>ce homme</i> → ✓ <span class="fr">cet homme</span></div>`},
      { t: "mc", topic: "aude", q: "<span class='fr'>Je vais ___ piscine.</span>", o: ["au", "à la", "aux"], a: 1, exp: "la piscine: <span class='fr'>à la piscine</span>." },
      { t: "mc", topic: "aude", q: "<span class='fr'>La banque est à côté ___ cinéma.</span>", o: ["du", "de le", "de la"], a: 0, exp: "de + le = <span class='fr'>du</span>." },
      { t: "mc", topic: "aude", q: "<span class='fr'>Mon fils joue ___ guitare.</span>", o: ["à la", "de la"], a: 1, exp: "An instrument: jouer de: <span class='fr'>de la guitare</span>." },
      { t: "mc", topic: "poss", q: "<span class='fr'>Elle cherche ___ clés.</span> (her keys)", o: ["son", "sa", "ses"], a: 2, exp: "Plural: <span class='fr'>ses clés</span>." },
      { t: "mc", topic: "poss", q: "<span class='fr'>C'est ___ école.</span> (my school)", o: ["ma", "mon"], a: 1, exp: "école starts with a vowel: <span class='fr'>mon école</span>." },
      { t: "mc", topic: "poss", q: "<span class='fr'>___ homme est mon voisin.</span>", o: ["Ce", "Cet", "Cette"], a: 1, exp: "Masculine before a vowel sound: <span class='fr'>cet homme</span>." },
      { t: "type", topic: "aude", q: "Traduisez : <b>The post office is opposite the station.</b>", a: ["La poste est en face de la gare."], hint: "en face de + la", exp: "<span class='fr'>La poste est en face de la gare.</span>" },
      { t: "type", topic: "aude", q: "Traduisez : <b>We go to the market.</b>", a: ["Nous allons au marché."], alt: ["On va au marché."], hint: "aller, au", exp: "<span class='fr'>Nous allons au marché.</span>" },
      { t: "gaps", topic: "poss", q: "Complétez avec ce, cet, cette, ces ou un possessif :", text: "___ (this) veste est à moi, mais ___ (these) chaussures sont à ___ (my) sœur.", a: [["Cette"], ["ces"], ["ma"]], hint: "veste (f) / chaussures (pl) / sœur (f)", exp: "Gap 1: <span class='fr'>Cette veste</span>. Gap 2: <span class='fr'>ces chaussures</span>. Gap 3: <span class='fr'>ma sœur</span>." },
      { t: "type", topic: "poss", q: "Traduisez : <b>Their children are at school.</b>", a: ["Leurs enfants sont à l'école."], hint: "leurs + plural", exp: "<span class='fr'>Leurs enfants sont à l'école.</span>" },
      { t: "oral", kid: "o2", mode: "cue", title: "Dites-le en français", items: [
        { cue: "I go to the cinema.", fr: "Je vais au cinéma." },
        { cue: "next to the park", fr: "à côté du parc" },
        { cue: "She plays the piano.", fr: "Elle joue du piano." },
        { cue: "my friend (a woman)", fr: "mon amie" },
        { cue: "this jacket", fr: "cette veste" },
        { cue: "our children", fr: "nos enfants" } ] }
    ]
  },
  /* ===================== STAGE 3: DESCRIBING, AVOIR (L9, L10) ===================== */
  {
    id: "s3", part: 1, minutes: 13, title: "Révision : décrire quelqu'un ; j'ai faim, j'ai mal",
    exam: "Two French habits that examiners check: <span class='fr'>il a les yeux bleus</span> and <span class='fr'>j'ai faim</span>, both with avoir.",
    blocks: [
      { t: "teach", topic: "desc", html: `
<h4>Lesson 9: describing someone</h4>
<div class="rule">Hair and eyes with <b>avoir les</b>: <span class="fr">Elle a les cheveux longs et les yeux noirs.</span><br>
Body and personality with <b>être</b>: <span class="fr">Il est grand, mince et très drôle.</span><br>
Most adjectives come after: <span class="fr">une femme sympathique</span>. A few short ones come before: <span class="fr">une jeune femme, un petit garçon, une belle maison</span>.</div>
<h4>Lesson 10: avoir + noun</h4>
<div class="rule"><span class="fr">avoir faim, soif, froid, chaud, sommeil, peur, besoin de</span>.<br>
<span class="fr">avoir mal à</span>: <span class="fr">j'ai mal à la tête, au dos, aux pieds</span>. <span class="fr">Je suis malade.</span></div>
<div class="mistake">✗ <i>Il est les yeux bleus.</i> → ✓ <span class="fr">Il a les yeux bleus.</span> ✗ <i>Je suis faim.</i> → ✓ <span class="fr">J'ai faim.</span></div>`},
      { t: "mc", topic: "desc", q: "<span class='fr'>Mon père ___ les cheveux gris.</span>", o: ["est", "a"], a: 1, exp: "Hair: <span class='fr'>il a les cheveux gris</span>." },
      { t: "mc", topic: "desc", q: "a beautiful house:", o: ["une maison belle", "une belle maison"], a: 1, exp: "belle comes before: <span class='fr'>une belle maison</span>." },
      { t: "mc", topic: "desc", q: "a kind woman:", o: ["une gentille femme", "une femme gentille"], a: 1, exp: "Most adjectives come after: <span class='fr'>une femme gentille</span>." },
      { t: "mc", topic: "needs", q: "<span class='fr'>Les enfants ___ soif.</span>", o: ["sont", "ont"], a: 1, exp: "avoir soif: <span class='fr'>ils ont soif</span>." },
      { t: "mc", topic: "needs", q: "<span class='fr'>Elle a mal ___ dents.</span>", o: ["aux", "au", "à les"], a: 0, exp: "à + les = <span class='fr'>aux</span>." },
      { t: "type", topic: "desc", q: "Traduisez : <b>She is small and she has short hair.</b>", a: ["Elle est petite et elle a les cheveux courts."], hint: "être petite, avoir les cheveux", exp: "<span class='fr'>Elle est petite et elle a les cheveux courts.</span>" },
      { t: "type", topic: "needs", q: "Traduisez : <b>I'm sleepy and I have a headache.</b>", a: ["J'ai sommeil et j'ai mal à la tête."], hint: "avoir sommeil, avoir mal à la", exp: "<span class='fr'>J'ai sommeil et j'ai mal à la tête.</span>" },
      { t: "gaps", topic: "desc", q: "Complétez avec être ou avoir :", text: "Mon amie Lucia ___ grande, elle ___ les yeux verts et elle ___ souvent froid en hiver.", a: [["est"], ["a"], ["a"]], hint: "body / eyes / avoir froid", exp: "Gap 1: body with être: <span class='fr'>est</span>. Gap 2: eyes with avoir: <span class='fr'>a</span>. Gap 3: avoir froid: <span class='fr'>a</span>." },
      { t: "order", topic: "desc", q: "Construisez : <b>He is a young man, very nice.</b>", w: ["C'est", "un", "jeune", "homme,", "très", "sympathique."], exp: "<span class='fr'>C'est un jeune homme, très sympathique.</span>" },
      { t: "oral", kid: "o3", mode: "cue", title: "Dites-le en français", items: [
        { cue: "She has blue eyes.", fr: "Elle a les yeux bleus." },
        { cue: "He is tall and slim.", fr: "Il est grand et mince." },
        { cue: "a young woman", fr: "une jeune femme" },
        { cue: "I'm thirsty.", fr: "J'ai soif." },
        { cue: "My feet hurt.", fr: "J'ai mal aux pieds." } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : 4 questions sur tout", isBreak: true },
  /* ===================== STAGE 4: PAS DE / PAS LE, CONTRASTS ===================== */
  {
    id: "s4", part: 2, minutes: 12, title: "Révision : pas de ou pas le ? Les pièges",
    exam: "The gap-fill and the writing check the small words. Here are the traps of Lessons 5 to 10 side by side.",
    blocks: [
      { t: "teach", topic: "neg", html: `
<div class="rule">After ne … pas: <b>un, une, des → de / d'</b>: <span class="fr">Je n'ai pas de vélo.</span> <span class="fr">Il n'y a pas d'école.</span><br>
<b>le, la, les stay</b>: <span class="fr">Je n'aime pas le sport.</span><br>
After <b>être</b>, nothing changes: <span class="fr">Ce n'est pas un hôpital.</span></div>
<div class="tip">Three quick questions for every small word: Is it masculine, feminine or plural? Is it new or known? Is there a negative before it?</div>`},
      { t: "mc", topic: "neg", q: "<span class='fr'>Je n'ai pas ___ frère.</span>", o: ["un", "de", "le"], a: 1, exp: "un → de: <span class='fr'>pas de frère</span>." },
      { t: "mc", topic: "neg", q: "<span class='fr'>Nous n'aimons pas ___ hiver.</span>", o: ["d'", "l'"], a: 1, exp: "le stays: <span class='fr'>l'hiver</span>." },
      { t: "mc", topic: "neg", q: "<span class='fr'>Ce n'est pas ___ sac.</span> (it's not my bag)", o: ["de", "mon"], a: 1, exp: "After être, nothing changes: <span class='fr'>Ce n'est pas mon sac.</span>" },
      { t: "mc", topic: "neg", q: "<span class='fr'>Il n'y a pas ___ cinéma dans mon quartier.</span>", o: ["de", "du", "le"], a: 0, exp: "il y a un → <span class='fr'>il n'y a pas de cinéma</span>." },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>J'ai des amis à Québec.</span>", a: ["Je n'ai pas d'amis à Québec."], hint: "des → d' before a vowel", exp: "<span class='fr'>Je n'ai pas d'amis à Québec.</span>" },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>Elle adore les chats.</span>", a: ["Elle n'adore pas les chats."], hint: "les stays", exp: "<span class='fr'>Elle n'adore pas les chats.</span>" },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>C'est une boulangerie.</span>", a: ["Ce n'est pas une boulangerie."], hint: "after être: no change", exp: "<span class='fr'>Ce n'est pas une boulangerie.</span>" },
      { t: "gaps", topic: "neg", q: "Complétez avec de, d', un, une, le, la, l' ou les :", text: "J'habite dans ___ petit appartement. Il n'y a pas ___ jardin, mais ___ parc est à côté. Je n'ai pas ___ voiture.", a: [["un"], ["de"], ["le"], ["de"]], hint: "new / negative / known / negative", exp: "Gap 1: a new thing: <span class='fr'>un petit appartement</span>. Gap 2: un → de: <span class='fr'>pas de jardin</span>. Gap 3: known: <span class='fr'>le parc</span>. Gap 4: une → de: <span class='fr'>pas de voiture</span>." },
      { t: "mc", topic: "aude", q: "Trouvez l'erreur : <i>Je joue au piano.</i>", o: ["Je joue du piano.", "Je joue à la piano.", "Je joue de piano."], a: 0, exp: "An instrument: <span class='fr'>jouer du piano</span>. A sport: jouer au football." },
      { t: "mc", topic: "nouns", q: "Trouvez l'erreur : <i>Mes amies sont des actrices très gentils.</i>", o: ["… des actrices très gentilles.", "… des acteurs très gentilles."], a: 0, exp: "actrices (women): <span class='fr'>gentilles</span>." },
      { t: "oral", kid: "o4", mode: "cue", title: "Pas de ou pas le ? Réponse rapide", items: [
        { cue: "I don't have a bike.", fr: "Je n'ai pas de vélo." },
        { cue: "I don't like sport.", fr: "Je n'aime pas le sport." },
        { cue: "There is no garden.", fr: "Il n'y a pas de jardin." },
        { cue: "It's not my bag.", fr: "Ce n'est pas mon sac." },
        { cue: "I don't have children.", fr: "Je n'ai pas d'enfants." } ] }
    ]
  },
  /* ===================== STAGE 5: MINI EXAM, LISTENING ===================== */
  {
    id: "s5", part: 2, minutes: 13, title: { tcf: "Mini-examen TCF : compréhension orale", tef: "Mini-examen TEF : compréhension orale" },
    exam: { tcf: "Like the first part of the TCF listening test: three short everyday dialogues. Each recording plays <b>only once</b>, and the questions come <b>after</b> it. Press Écouter <b>before</b> you read the questions.", tef: "Like the first part of the TEF listening test: short dialogues with a picture to choose, then a phone message. Read the questions first, then listen once." },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> 39 questions, 35 minutes. The first questions are short dialogues on everyday topics. Each recording plays <b>once</b>; you then choose one answer out of four. Today: a mini version.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> 40 questions, 40 minutes. The first questions show <b>pictures</b>: you choose the picture that matches the dialogue. Then come messages and announcements. Each recording plays <b>once</b>. Today: a mini version.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> ask yourself: where are they? Who is speaking?</li><li><b>During:</b> listen for places (au, à la), things (mon, ce), feelings (j'ai mal, j'ai froid) and <i>ne … pas</i>.</li><li><b>After:</b> answer at once: your first idea is usually right.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Pictures:</b> before you listen, name each picture in French in your head (une pharmacie, une gare…).</li><li><b>During:</b> one key word tells you the place or the person. Listen for it.</li><li><b>Message:</b> read the questions first, then listen for days, places and what to do.</li></ol></div>" } },
      { t: "listen", id: "d1", title: "Trois petits dialogues",
        intro: "Three short dialogues. New word: <span class='fr'>un pantalon</span> = trousers.",
        lines: [
          { who: "Dialogue 1 – Samir", v: "m", fr: "Excusez-moi madame, la bibliothèque est loin d'ici ?" },
          { who: "Dialogue 1 – Une dame", v: "f", fr: "Non, c'est tout droit, à côté de la poste." },
          { who: "Dialogue 2 – La vendeuse", v: "f", fr: "Bonjour monsieur, je peux vous aider ?" },
          { who: "Dialogue 2 – Kwame", v: "m", fr: "Oui, je cherche un pantalon noir pour mon fils. Il a douze ans." },
          { who: "Dialogue 3 – Le pharmacien", v: "m", fr: "Bonjour madame, ça ne va pas ?" },
          { who: "Dialogue 3 – Ana", v: "f", fr: "Non, j'ai mal aux oreilles et j'ai froid. Je n'ai pas de médicament à la maison." }
        ] },
      { t: "mc", fixed: true, topic: "listening", q: { tcf: "Dialogue 1. La bibliothèque est…", tef: "Dialogue 1. Choisissez l'image : A. a library next to a post office, B. a library next to a park, C. a library far away, behind a station." }, o: { tcf: ["loin d'ici", "à côté de la poste", "en face de la gare"], tef: ["A", "B", "C"] }, a: { tcf: 1, tef: 0 }, exp: "<span class='fr'>Non, c'est tout droit, à côté de la poste.</span>" },
      { t: "mc", fixed: true, topic: "listening", q: { tcf: "Dialogue 2. Kwame cherche…", tef: "Dialogue 2. Choisissez l'image : A. a black dress, B. black trousers for a boy, C. a white shirt." }, o: { tcf: ["une robe noire", "un pantalon noir pour son fils", "une chemise blanche"], tef: ["A", "B", "C"] }, a: 1, exp: "<span class='fr'>je cherche un pantalon noir pour mon fils</span>." },
      { t: "mc", fixed: true, topic: "listening", q: { tcf: "Dialogue 3. Ana a mal…", tef: "Dialogue 3. Choisissez l'image : A. a woman with a headache, B. a woman with toothache, C. a woman with sore ears." }, o: { tcf: ["à la tête", "aux dents", "aux oreilles"], tef: ["A", "B", "C"] }, a: 2, exp: "<span class='fr'>j'ai mal aux oreilles et j'ai froid</span>." },
      { t: "mc", topic: "listening", q: "Dialogue 3. Ana a des médicaments à la maison ?", o: ["Oui", "Non"], a: 1, exp: "<span class='fr'>Je n'ai pas de médicament à la maison.</span>" },
      { t: "mc", topic: "listening", q: "Dialogue 2. Le fils de Kwame a…", o: ["deux ans", "douze ans", "seize ans"], a: 1, exp: "<span class='fr'>Il a douze ans.</span>" },
      { t: "listen", id: "d2", exam: "tef", title: "Un message sur le répondeur",
        intro: "You hear this message from a language school. New word: <span class='fr'>un sac à dos</span> = a backpack (Lesson 8).",
        lines: [
          { who: "Répondeur", v: "f", fr: "Bonjour, ici l'école de langues Horizon, à côté du marché." },
          { who: "Répondeur", v: "f", fr: "Nous avons votre sac à dos : il est bleu, avec vos livres et vos clés." },
          { who: "Répondeur", v: "f", fr: "L'école est fermée le dimanche. Le samedi, elle est ouverte le matin." },
          { who: "Répondeur", v: "f", fr: "Au revoir et bon week-end !" }
        ] },
      { t: "mc", exam: "tef", topic: "listening", q: "L'école est…", o: ["à côté du marché", "en face de la gare", "près de la banque"], a: 0, exp: "<span class='fr'>à côté du marché</span>" },
      { t: "mc", exam: "tef", topic: "listening", q: "Dans le sac, il y a…", o: ["des livres et des clés", "un téléphone", "des médicaments"], a: 0, exp: "<span class='fr'>avec vos livres et vos clés</span>" },
      { t: "mc", exam: "tef", topic: "listening", q: "Le samedi, l'école est ouverte…", o: ["le matin", "le soir", "toute la journée"], a: 0, exp: "<span class='fr'>Le samedi, elle est ouverte le matin.</span>" },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='La poste est en face du parc.'>Écouter</button>", a: ["La poste est en face du parc."], hint: "en face du", exp: "<span class='fr'>La poste est en face du parc.</span>" },
      { t: "oral", kid: "o5", mode: "shadow", title: "Écho et shadowing sur les dialogues", line: "d1" }
    ]
  },
  /* ===================== STAGE 6: TCF TASK 1 ===================== */
  {
    id: "s6", exam_only: "tcf", part: 2, minutes: 14, tcf: true, title: "TCF, tâche 1 : tout ensemble",
    exam: "In the real Task 1 the examiner mixes topics: where you live, your family, your things, your health. Use your three-step answers from Lessons 6 to 10.",
    blocks: [
      { t: "teach", html: `
<h4>Your answers from Lessons 6 to 10</h4>
<div class="rule">Your neighbourhood (L6, L7): <span class="fr">J'habite dans un petit appartement. Il y a une pharmacie en face de ma maison, mais il n'y a pas de cinéma.</span><br>
Your things (L8): <span class="fr">Mon sac est noir. J'adore cette couleur.</span><br>
A person (L9): <span class="fr">Ma sœur est grande, elle a les cheveux longs et elle est très drôle.</span><br>
Your health (L10): <span class="fr">Je mange bien et je marche beaucoup. Je suis rarement malade.</span></div>`},
      { t: "teach", kid: "st1", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1.</b> Answer every question in <b>two sentences</b>: the answer, then one detail. One negative with <span class=\"fr\">pas de</span> and one reason with <span class=\"fr\">parce que</span> make your answer richer. If you don't understand: <span class=\"fr\">Pardon ? Vous pouvez répéter, s'il vous plaît ?</span></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li><span class=\"fr\">Dans mon quartier, il y a un / une …, mais il n'y a pas de …</span></li><li><span class=\"fr\">Mon / ma … est …, il / elle a les cheveux …</span></li><li><span class=\"fr\">Je suis souvent / rarement malade.</span></li></ul></div>" },
      { t: "mc", topic: "neg", q: "<span class='fr'>Il y a un cinéma dans votre quartier ?</span> Best answer:", o: ["Non.", "Non, il n'y a pas de cinéma, mais il y a une piscine à côté du parc.", "Non, il n'y a pas un cinéma."], a: 1, exp: "A full answer with a detail, and pas de after the negative." },
      { t: "type", topic: "desc", q: "Répondez (your brother is tall and funny) : <span class='fr'>Votre frère est comment ?</span>", a: ["Mon frère est grand et drôle."], alt: ["Il est grand et drôle.", "Mon frère est grand et il est drôle.", "Il est grand et il est drôle."], hint: "mon frère est …", exp: "<span class='fr'>Mon frère est grand et drôle.</span>" },
      { t: "oral", kid: "o6", mode: "talk", questions: ["<span class=\"fr\">Vous habitez dans quel quartier ? Il est comment ?</span>", "<span class=\"fr\">Parlez-moi d'un membre de votre famille.</span>", "<span class=\"fr\">Vous êtes souvent malade ?</span>", "<span class=\"fr\">Quelle est votre couleur préférée ?</span>"], title: "Tâche 1 : tout ensemble, 3 fois", prompt: "Présentez votre quartier, une personne de votre famille et vos habitudes.", rounds: [75, 60, 45], check: "Three topics? A negative with pas de? An adjective in the right place? Fix one thing and go again.", model: "J'habite dans un petit appartement. Dans mon quartier, il y a une pharmacie et un parc, mais il n'y a pas de cinéma. Ma sœur est grande, elle a les cheveux longs et elle est très drôle. Je mange bien et je marche beaucoup, alors je suis rarement malade." },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 6 (TEF): SECTION A PREPARATION ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 14, tcf: true, title: "TEF, préparation à la section A : appeler pour un appartement",
    exam: "An apartment for rent is a classic Section A advert. This is still a preparation step: you ask 3 to 5 short questions with help.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Appartement à louer, deux chambres, dans un quartier calme, près du parc et des écoles.</span> <span class="fr">Contact : Monsieur Ferreira.</span></p></div>
<p class="small">à louer = for rent, une chambre = a bedroom (Lesson 6).</p>
<div class="info">In the real TEF, you phone the person in the advert; the examiner plays Monsieur Ferreira. You have 5 minutes to get information. Today is a <b>preparation step</b>: 3 to 5 short questions.</div>
<h4>Vos questions</h4>
<div class="rule"><span class="fr">Bonjour monsieur, je vous appelle pour l'appartement.</span><br>
Details from the ad (le / la / les): <span class="fr">L'appartement est grand ?</span> <span class="fr">Le quartier est où ?</span><br>
New things (un / une / des): <span class="fr">Il y a un jardin ?</span> <span class="fr">Il y a une pharmacie près de l'appartement ?</span><br>
Say your situation, then ask: <span class="fr">J'ai deux enfants. L'école est loin ?</span></div>`},
      { t: "teach", kid: "sta", html: "<div class=\"tcf\"><b>Stratégie TEF, section A.</b><ol style=\"margin:4px 0\"><li>Read the ad and plan <b>one question per piece of information</b> in it: apartment, rooms, quarter, park, schools.</li><li>Ask one short question, listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then ask the next one.</li><li>Today: 3 to 5 questions.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li>To start: <span class=\"fr\">Bonjour monsieur, je vous appelle pour l'annonce.</span></li><li>To ask: <span class=\"fr\">Le / La … est … ?</span> / <span class=\"fr\">Il y a un / une / des … ?</span></li><li>To finish: <span class=\"fr\">Merci beaucoup, au revoir !</span></li></ul></div>" },
      { t: "mc", topic: "articles", q: "The ad already says it has two bedrooms. You ask about them:", o: ["Il y a des chambres ?", "Les chambres sont grandes ?"], a: 1, exp: "Known from the ad: <span class='fr'>les chambres</span>." },
      { t: "type", topic: "articles", q: "Demandez : <b>Is there a garden?</b>", a: ["Il y a un jardin ?"], alt: ["Est-ce qu'il y a un jardin ?"], hint: "il y a un …", exp: "<span class='fr'>Il y a un jardin ?</span>" },
      { t: "type", topic: "aude", q: "Demandez : <b>Is the park far from the apartment?</b>", a: ["Le parc est loin de l'appartement ?"], alt: ["Est-ce que le parc est loin de l'appartement ?"], hint: "loin de l'", exp: "<span class='fr'>Le parc est loin de l'appartement ?</span>" },
      { t: "oral", kid: "o6e", mode: "talk", title: "Votre appel, 3 fois", prompt: "Vous appelez Monsieur Ferreira : dites bonjour, puis posez quatre questions sur l'appartement.", rounds: [50, 40, 30], check: "A polite start? le for what is in the ad, un / des for new things? Voice going up?", model: "Bonjour monsieur, je vous appelle pour l'appartement. L'appartement est grand ? Les chambres sont grandes ? Il y a un jardin ? J'ai deux enfants : l'école est loin ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 7: READING ===================== */
  {
    id: "s7", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : le message de Priya", tef: "TEF, compréhension écrite : le message de Priya" },
    exam: { tcf: "Read each question, then find the one sentence that answers it.", tef: "Read each question, then find the one sentence that answers it." },
    blocks: [
      { t: "teach", html: `
<p>Priya writes to her new neighbour.</p><div class="tip">New words: <span class="fr">nouveau / nouvelle</span> = new (Lesson 9), <span class="fr">ce week-end</span> = this weekend.</div>
<div class="reading">
<p><span class="fr">Bonjour Madame Okafor,</span></p>
<p><span class="fr">Je suis votre nouvelle voisine, appartement 6. J'habite ici avec mon mari et nos deux enfants.</span></p>
<p><span class="fr">Mon mari est grand, il a les cheveux noirs. Nos enfants sont petits : ils ont quatre et sept ans.</span></p>
<p><span class="fr">Nous n'avons pas de voiture. La boulangerie est à côté de la poste ? Et il y a une pharmacie dans le quartier ?</span></p>
<p><span class="fr">Ce week-end, ma fille est malade : elle a mal à la gorge. Merci beaucoup, Priya</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "Priya est…", o: ["la nouvelle voisine", "la pharmacienne", "la sœur de Madame Okafor"], a: 0, exp: "<span class='fr'>Je suis votre nouvelle voisine.</span>" },
      { t: "mc", topic: "reading", q: "Les enfants de Priya ont…", o: ["quatre et sept ans", "quatorze et dix-sept ans", "six et huit ans"], a: 0, exp: "<span class='fr'>ils ont quatre et sept ans</span>." },
      { t: "mc", topic: "reading", q: "Vrai ou faux : la famille a une voiture.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>Nous n'avons pas de voiture.</span>" },
      { t: "mc", topic: "reading", q: "Priya cherche…", o: ["la boulangerie et une pharmacie", "un médecin et une école", "la gare"], a: 0, exp: "<span class='fr'>La boulangerie est à côté de la poste ? Et il y a une pharmacie dans le quartier ?</span>" },
      { t: "mc", topic: "reading", q: "Qui est malade ?", o: ["le mari", "la fille", "Priya"], a: 1, exp: "<span class='fr'>ma fille est malade : elle a mal à la gorge</span>." },
      { t: "type", topic: "reading", q: "Imaginez que vous êtes Priya (relisez son message). Répondez à sa place : <span class='fr'>Votre mari est comment ?</span>", a: ["Il est grand, il a les cheveux noirs."], alt: ["Mon mari est grand, il a les cheveux noirs.", "Il est grand et il a les cheveux noirs.", "Mon mari est grand et il a les cheveux noirs."], hint: "il est … il a les cheveux …", exp: "<span class='fr'>Il est grand, il a les cheveux noirs.</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s7d", part: 2, minutes: 9, title: { tcf: "Mini-examen TCF : une annonce et un avis", tef: "Mini-examen TEF : un avis et un texte à trous" },
    exam: { tcf: "Like the first part of the TCF reading test: very short documents, one correct answer each.", tef: "Like the first part of the TEF reading test: a notice, then a short text with gaps where you choose the right word." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez l'annonce et l'avis.</p><div class=\"tip\">Nouveaux mots : <span class=\"fr\">à vendre</span> = for sale, <span class=\"fr\">en très bon état</span> = in very good condition, <span class=\"fr\">le dollar</span> = the dollar, <span class=\"fr\">les travaux</span> = the works (repairs).</div><div class=\"reading\"><p><b>Annonce</b></p><p><span class=\"fr\">À vendre : vélo rouge pour enfant de huit à douze ans, très bon état. Vingt dollars. Appartement 14.</span></p><p><b>Avis aux voisins</b></p><p><span class=\"fr\">Le parking est fermé lundi pour les travaux. Les voitures sont dans la rue, en face de l'école.</span></p></div>", tef: "<p>Lisez l'avis, puis le texte à trous.</p><div class=\"tip\">Nouveaux mots : <span class=\"fr\">les travaux</span> = the works (repairs), <span class=\"fr\">la salle</span> = the room, <span class=\"fr\">l'entrée</span> = the entrance, <span class=\"fr\">cette semaine</span> = this week.</div><div class=\"reading\"><p><b>Avis : centre sportif Laurier</b></p><p><span class=\"fr\">La piscine est fermée cette semaine pour les travaux. Le cours de gym est dans la salle 3, à côté de l'entrée.</span></p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Read the <b>question</b> first.</li><li>Find its key word in the text: a number, a day, a place.</li><li>Read only that sentence again, then choose.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, texte à trous.</b><ol style=\"margin:4px 0\"><li>Read the whole sentence, not only the gap.</li><li>Ask the three questions: masculine, feminine or plural? new or known? a negative before it?</li><li>Then choose.</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "Le vélo est pour…", o: ["un adulte", "un enfant de huit à douze ans", "un bébé"], a: 1, exp: "<span class='fr'>pour enfant de huit à douze ans</span>" },
      { t: "mc", kid: "d2", exam: "tcf", topic: "reading", q: "Le vélo coûte…", o: ["14 dollars", "20 dollars", "12 dollars"], a: 1, exp: "<span class='fr'>Vingt dollars.</span> Appartement 14 is where to go." },
      { t: "mc", kid: "d3", exam: "tcf", topic: "reading", q: "Lundi, les voitures sont…", o: ["au parking", "dans la rue, en face de l'école", "à côté de la gare"], a: 1, exp: "<span class='fr'>Les voitures sont dans la rue, en face de l'école.</span>" },
      { t: "mc", kid: "e1", exam: "tef", topic: "reading", q: "Cette semaine, la piscine est…", o: ["ouverte", "fermée"], a: 1, exp: "<span class='fr'>La piscine est fermée cette semaine.</span>" },
      { t: "mc", kid: "e2", exam: "tef", topic: "reading", q: "Le cours de gym est…", o: ["dans la salle 3", "à la piscine", "dans la rue"], a: 0, exp: "<span class='fr'>Le cours de gym est dans la salle 3, à côté de l'entrée.</span>" },
      { t: "mc", kid: "e3", exam: "tef", topic: "neg", q: "Texte à trous : <span class='fr'>Bonjour, je m'appelle Leila. J'habite ___ Canada.</span>", o: ["au", "en", "à la"], a: 0, exp: "le Canada: <span class='fr'>au Canada</span> (Lesson 2)." },
      { t: "mc", kid: "e4", exam: "tef", topic: "neg", q: "Texte à trous : <span class='fr'>Je n'ai pas ___ voiture, alors je marche.</span>", o: ["une", "de", "la"], a: 1, exp: "une → de after a negative." },
      { t: "mc", kid: "e5", exam: "tef", topic: "poss", q: "Texte à trous : <span class='fr'>___ vélo est vieux, mais j'aime beaucoup ___ couleur.</span>", o: ["Mon / sa", "Ma / son", "Mon / son"], a: 0, exp: "<span class='fr'>Mon vélo</span> (masculine), <span class='fr'>sa couleur</span> (its colour: couleur is feminine)." }
    ]
  },
  /* ===================== STAGE 8: MINI EXAM ===================== */
  {
    id: "s8", part: 2, minutes: 13, title: "Mini-examen : bilan des leçons 5 à 10",
    blocks: [
      { t: "teach", html: `<p>Your second mini exam: listening, reading and grammar in context. The writing task is in the extra work. Try without hints: your first answer counts.</p>` },
      { t: "mc", topic: "review", q: "Écoute. <button class='play' data-say='Les enfants ont froid et ils ont faim.'>Écouter</button> Les enfants…", o: ["ont chaud", "ont froid et faim", "sont malades"], a: 1, exp: "<span class='fr'>Les enfants ont froid et ils ont faim.</span>" },
      { t: "mc", topic: "review", q: "Écoute. <button class='play' data-say='Cette veste est à mon frère.'>Écouter</button> La veste est…", o: ["à sa sœur", "à son frère", "à elle"], a: 1, exp: "<span class='fr'>Cette veste est à mon frère.</span>" },
      { t: "mc", topic: "review", q: "Écoute. <button class='play' data-say='La banque est en face du cinéma.'>Écouter</button> La banque est…", o: ["à côté du cinéma", "en face du cinéma", "loin du cinéma"], a: 1, exp: "<span class='fr'>en face du cinéma</span>" },
      { t: "mc", topic: "review", q: "Lecture. <span class='fr'>Cherche baby-sitter pour notre fils de cinq ans. Il est calme, mais il a peur des chiens.</span> L'enfant…", o: ["a peur des chiens", "adore les chiens", "a sept ans"], a: 0, exp: "<span class='fr'>il a peur des chiens</span>" },
      { t: "gaps", topic: "review", q: "Complétez le message :", text: "Bonjour ! Je suis ___ (the new, f) voisine. J'habite ___ (in the) appartement 9, avec ___ (my) mari, en face ___ (of the) parc.", a: [["la nouvelle"], ["dans l'"], ["mon"], ["du"]], hint: "nouvelle before / dans + l' / mari (m) / de + le", exp: "Gap 1: <span class='fr'>la nouvelle voisine</span>. Gap 2: <span class='fr'>dans l'appartement</span>. Gap 3: <span class='fr'>mon mari</span>. Gap 4: de + le = <span class='fr'>du</span>." },
      { t: "gaps", topic: "review", q: "Complétez :", text: "Ma fille ___ (avoir) les yeux noirs. Elle ___ (être) malade : elle a mal ___ tête.", a: [["a"], ["est"], ["à la"]], hint: "avoir les yeux / être malade / la tête", exp: "Gap 1: <span class='fr'>a</span>. Gap 2: <span class='fr'>est</span>. Gap 3: <span class='fr'>à la tête</span>." },
      { t: "type", topic: "review", q: "Traduisez : <b>There is no school in my street.</b>", a: ["Il n'y a pas d'école dans ma rue."], hint: "pas d'", exp: "<span class='fr'>Il n'y a pas d'école dans ma rue.</span>" },
      { t: "type", topic: "review", q: "Traduisez : <b>These shoes are beautiful.</b>", a: ["Ces chaussures sont belles."], hint: "ces, belles", exp: "<span class='fr'>Ces chaussures sont belles.</span>" },
      { t: "type", topic: "review", q: "Traduisez : <b>He plays football at the park.</b>", a: ["Il joue au football au parc."], alt: ["Il joue au foot au parc."], hint: "au … au …", exp: "<span class='fr'>Il joue au football au parc.</span>" },
      { t: "mc", topic: "review", q: "Trouvez l'erreur : <i>Ma amie a une voiture rouge.</i>", o: ["Mon amie a une voiture rouge.", "Ma amie a une rouge voiture."], a: 0, exp: "Before a vowel: <span class='fr'>mon amie</span>." },
      { t: "mc", topic: "review", q: "Trouvez l'erreur : <i>Je suis soif.</i>", o: ["J'ai soif.", "Je suis soifé."], a: 0, exp: "avoir soif." },
      { t: "mc", topic: "review", q: "Trouvez l'erreur : <i>Il y a des gâteaus.</i>", o: ["Il y a des gâteaux.", "Il y a les gâteaus."], a: 0, exp: "-eau → -eaux." }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 40, homework: true, title: "Travail supplémentaire",
    exam: "Do it today or tomorrow. Say every answer out loud, even the written ones.",
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b> No new active words today: review the words of Lessons 5 to 10 in <b>Apprendre mes mots</b>.<br><b>Mots à reconnaître</b> (understand them when you read and listen): <span class=\"fr\">un pantalon</span>, <span class=\"fr\">à louer</span>, <span class=\"fr\">à vendre</span>, <span class=\"fr\">les travaux</span>, <span class=\"fr\">la salle</span>, <span class=\"fr\">l'entrée</span>, <span class=\"fr\">un arbre</span>, <span class=\"fr\">ce week-end</span>, <span class=\"fr\">un état</span></div>" },
      { t: "teach", html: `
<p>Your extra work, about 40 minutes:</p>
<ol><li><b>Drills</b> (10 questions).</li><li><b>Writing:</b> a message of 60 to 90 words.</li><li><b>Speaking:</b> two exam questions, recorded.</li><li><b>Quick answers out loud.</b></li></ol>
<h4>Part 1: drills</h4>`},
      { t: "mc", topic: "nouns", q: "The feminine of <span class='fr'>un étudiant</span>:", o: ["une étudiante", "une étudiane"], a: 0, exp: "+ e: <span class='fr'>une étudiante</span>." },
      { t: "mc", topic: "aude", q: "<span class='fr'>Je parle ___ enfants.</span>", o: ["au", "aux", "à la"], a: 1, exp: "Plural: à + les = <span class='fr'>aux</span>." },
      { t: "mc", topic: "poss", q: "<span class='fr'>Vous avez ___ clés ?</span> (your keys)", o: ["votre", "vos"], a: 1, exp: "Plural: <span class='fr'>vos clés</span>." },
      { t: "mc", topic: "desc", q: "<span class='fr'>un ___ ami</span> (an old friend)", o: ["vieux", "vieil"], a: 1, exp: "Before a vowel: <span class='fr'>un vieil ami</span>." },
      { t: "mc", topic: "neg", q: "<span class='fr'>Je ne déteste pas ___ hiver.</span>", o: ["d'", "l'"], a: 1, exp: "le stays: <span class='fr'>l'hiver</span>." },
      { t: "type", topic: "articles", q: "Traduisez : <b>I love the city.</b>", a: ["J'adore la ville."], alt: ["J'aime la ville."], hint: "la ville", exp: "<span class='fr'>J'adore la ville.</span>" },
      { t: "type", topic: "aude", q: "Traduisez : <b>The bakery is near the station.</b>", a: ["La boulangerie est près de la gare."], hint: "près de la", exp: "<span class='fr'>La boulangerie est près de la gare.</span>" },
      { t: "type", topic: "desc", q: "Traduisez : <b>My mother has green eyes.</b>", a: ["Ma mère a les yeux verts."], hint: "avoir les yeux", exp: "<span class='fr'>Ma mère a les yeux verts.</span>" },
      { t: "type", topic: "needs", q: "Traduisez : <b>We are hot.</b>", a: ["Nous avons chaud."], alt: ["On a chaud."], hint: "avoir chaud", exp: "<span class='fr'>Nous avons chaud.</span>" },
      { t: "type", topic: "neg", q: "Mettez à la forme négative : <span class='fr'>J'ai un chat.</span>", a: ["Je n'ai pas de chat."], hint: "un → de", exp: "<span class='fr'>Je n'ai pas de chat.</span>" },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1 (écrit).</b><ol style=\"margin:4px 0\"><li>Start with <span class=\"fr\">Salut …,</span> (a friend) or <span class=\"fr\">Bonjour …,</span>.</li><li>Write <b>one or two sentences per point</b> of the checklist, in that order: it is your plan.</li><li>End with <span class=\"fr\">À bientôt,</span> + your name.</li><li>Check the small words: un / le, au / du, mon / ma, pas de, then count the words.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF (écrit).</b><ol style=\"margin:4px 0\"><li>Write <b>one or two sentences per point</b> of the checklist, in that order: it is your plan.</li><li>Use short, correct sentences: the examiner counts mistakes, not long words.</li><li>Check the small words: un / le, au / du, mon / ma, pas de, then count the words.</li></ol></div>" } },
      { t: "teach", kid: "wg0", html: "<h4>Étape 1 : écrit guidé</h4><div class=\"info\"><b>Writing in three steps.</b> 1. Guided: complete a model text with the word bank. 2. Alone: write your own text for the same task, with no help (the model stays hidden). 3. Check: press <b>Vérifier mon texte</b>, correct what it shows, then compare with the model.</div>" },
      { t: "gaps", kid: "wg", q: "Complétez le modèle avec la banque de mots : <b>a · au · de · du · ma · une</b>", text: "Salut Daniel, j'habite dans ___ petite maison, en face ___ parc. Il n'y a pas ___ cinéma, mais je vais ___ marché le samedi. ___ voisine est sympathique : elle ___ les cheveux blancs.", a: [["une"], ["du"], ["de"], ["au"], ["Ma"], ["a"]], hint: "a · au · de · du · ma · une", exp: "Gap 1: new thing: <span class='fr'>une petite maison</span>. Gap 2: de + le = <span class='fr'>du</span>. Gap 3: after a negative: <span class='fr'>pas de</span>. Gap 4: à + le = <span class='fr'>au</span>. Gap 5: voisine (f): <span class='fr'>Ma</span>. Gap 6: hair with avoir: <span class='fr'>a</span>." },
      { t: "write", id: "w1", title: "Étape 2, seul : Mon quartier et mes voisins",
        prompt: { tcf: "<b>Préparation à la tâche 1 du TCF.</b> This is writing practice, not yet the full exam format (the exam asks 60 to 120 words). Write a message of <b>60 to 90 words</b> to a friend: describe where you live and your neighbourhood (what there is and what there is not), describe a neighbour or a friend, and say how you are this week. Use only French from Lessons 1 to 10.", tef: "<b>Préparation à la section A du TEF.</b> This is writing practice, not the TEF format (the exam asks at least 80 words and continues a news article, which needs the past tense, later in Level 1). Write <b>60 to 90 words</b> to a friend: describe where you live and your neighbourhood (what there is and what there is not), describe a neighbour or a friend, and say how you are this week. Use only French from Lessons 1 to 10." },
        checklist: ["A greeting (Salut … / Bonjour …)", "Your home and neighbourhood with il y a", "A place with au / du / à côté de / en face de", "A person: hair or eyes with avoir les", "A negative with pas de"],
        checks: [
          function(t){ return /(salut|bonjour)/.test(t); },
          function(t){ return /il y a/.test(t); },
          function(t){ return /( au | du |à côté|en face|près d|loin d)/.test(t); },
          function(t){ return /(a|ai|as|ont|avez|avons) les (cheveux|yeux)/.test(t); },
          function(t){ return /pas (de |d')/.test(t); }
        ],
        min: 60, max: 90,
        model: "Salut Daniel, j'habite dans une petite maison avec ma femme et nos deux enfants. Dans mon quartier, il y a une boulangerie, une pharmacie et un grand parc, mais il n'y a pas de cinéma. La maison est en face du parc et à côté de la poste. Ma voisine s'appelle Teresa. Elle est petite, elle a les cheveux blancs et elle est très gentille. Cette semaine, je suis fatigué : j'ai mal au dos. À bientôt, Omar" },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: quick answers out loud</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : les leçons 5 à 10", items: [
        { cue: "some hospitals", fr: "des hôpitaux" },
        { cue: "There is a park. The park is big.", fr: "Il y a un parc. Le parc est grand." },
        { cue: "opposite the bank", fr: "en face de la banque" },
        { cue: "these shoes", fr: "ces chaussures" },
        { cue: "She has long hair.", fr: "Elle a les cheveux longs." },
        { cue: "I'm cold and I have a headache.", fr: "J'ai froid et j'ai mal à la tête." },
        { cue: "I don't have a car.", fr: "Je n'ai pas de voiture." } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 25,
      how: "Press <b>Écouter</b>, then <b>Enregistrer</b> and answer with the truth about you, in full sentences.",
      questions: [
        { q: "Il y a une pharmacie dans votre quartier ?", en: "Is there a pharmacy in your neighbourhood?", model: "Oui, il y a une pharmacie à côté de la banque." },
        { q: "Votre ami est comment ?", en: "What is your friend like?", model: "Il est grand, il a les cheveux courts et il est très drôle." },
        { q: "Quelle est votre couleur préférée ?", en: "What is your favourite colour?", model: "Ma couleur préférée, c'est le bleu." },
        { q: "Vous avez faim ?", en: "Are you hungry?", model: "Non, je n'ai pas faim, mais j'ai un peu soif." }
      ],
      check: "Full sentences? au / du, avoir les cheveux, pas de? Record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : répondez à 3 questions",
      seconds: 40,
      questions: [
        { q: "Vous habitez dans quel quartier ? Il est comment ?", en: "Which neighbourhood do you live in? What is it like?", model: "J'habite dans un quartier calme. Il y a un parc et une pharmacie, mais il n'y a pas de cinéma." },
        { q: "Parlez-moi d'un membre de votre famille.", en: "Tell me about a member of your family.", model: "Ma sœur est grande, elle a les cheveux longs et elle est très drôle." },
        { q: "Vous êtes souvent malade ?", en: "Are you often sick?", model: "Non, je suis rarement malade. En hiver, j'ai souvent froid, mais c'est tout." }
      ],
      check: "Two sentences per answer? pas de after a negative? An adjective in the right place?"
    },
      tef: {
      title: "Simulation d'examen : posez la bonne question",
      seconds: 20,
      questions: [
        { q: "Oui, l'appartement est grand.", en: "You phone Monsieur Ferreira about the apartment. This is his answer. Start politely and ask the question that gets it.", model: "Bonjour monsieur, je vous appelle pour l'appartement. L'appartement est grand ?" },
        { q: "Non, il n'y a pas de jardin, mais le parc est à côté.", en: "This is his answer. Ask the question that gets it.", model: "Il y a un jardin ?" },
        { q: "Non, l'école n'est pas loin.", en: "This is his answer. Say that you have two children, then ask the question that gets it.", model: "J'ai deux enfants. L'école est loin ?" },
        { q: "Oui, il y a une pharmacie en face de l'appartement.", en: "This is his answer. Ask the question that gets it.", model: "Il y a une pharmacie près de l'appartement ?" }
      ],
      check: "A polite start? le for what is in the ad, un for new things? Voice going up?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 1 minute chacune",
      seconds: 60,
      questions: [
        { q: "Parlez-moi de votre quartier.", en: "Tell me about your neighbourhood (what there is, what there is not, where things are).", model: "J'habite dans un quartier calme. Il y a une boulangerie en face de ma maison et un parc à côté de l'école. Il n'y a pas de cinéma, mais il y a une piscine." },
        { q: "Décrivez une personne de votre famille.", en: "Describe a person in your family (body, hair, eyes, personality).", model: "Mon frère est grand et mince. Il a les cheveux noirs et les yeux marron. Il est très drôle et généreux." }
      ],
      check: "Speak for the full minute. Listen back: au / du, mon / ma, avoir les cheveux, pas de?"
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  nouns: { label: "Masculin, féminin, pluriel", rule: "+ e for the feminine (ami, amie); -eur → -euse, -teur → -trice, -ien → -ienne. Plural + s; -eau → -eaux, -al → -aux.", items: [
    { t: "mc", q: "<span class='fr'>un acteur</span> → ?", o: ["une actrice", "une acteuse"], a: 0, exp: "<span class='fr'>une actrice</span>" },
    { t: "mc", q: "<span class='fr'>un hôpital</span> → plural", o: ["des hôpitaux", "des hôpitals"], a: 0, exp: "<span class='fr'>des hôpitaux</span>" },
    { t: "type", q: "Mettez au féminin : <span class='fr'>un vendeur</span>", a: ["une vendeuse"], hint: "-euse", exp: "<span class='fr'>une vendeuse</span>" },
    { t: "type", q: "Mettez au pluriel : <span class='fr'>un gâteau</span>", a: ["des gâteaux"], hint: "-eaux", exp: "<span class='fr'>des gâteaux</span>" } ] },
  articles: { label: "Un ou le ?", rule: "un / une / des = new thing, one of many. le / la / les = known or unique thing, or in general after aimer / adorer / détester.", items: [
    { t: "mc", q: "<span class='fr'>Il y a ___ parc.</span>", o: ["un", "le"], a: 0, exp: "<span class='fr'>un parc</span>" },
    { t: "mc", q: "<span class='fr'>J'aime ___ thé.</span>", o: ["un", "le"], a: 1, exp: "<span class='fr'>le thé</span>" },
    { t: "type", q: "Traduisez : <b>I have a dog. The dog is black.</b>", a: ["J'ai un chien. Le chien est noir."], hint: "un, then le", exp: "<span class='fr'>J'ai un chien. Le chien est noir.</span>" },
    { t: "type", q: "Traduisez : <b>There is a school.</b>", a: ["Il y a une école."], hint: "une", exp: "<span class='fr'>Il y a une école.</span>" } ] },
  aude: { label: "Au, à la, du, de la", rule: "à + le = au, à + les = aux; de + le = du, de + les = des. jouer au (sport), jouer du (instrument).", items: [
    { t: "mc", q: "<span class='fr'>Je vais ___ parc.</span>", o: ["au", "à le"], a: 0, exp: "<span class='fr'>au parc</span>" },
    { t: "mc", q: "<span class='fr'>en face ___ gare</span>", o: ["du", "de la"], a: 1, exp: "<span class='fr'>de la gare</span>" },
    { t: "type", q: "Traduisez : <b>next to the cinema</b>", a: ["à côté du cinéma"], hint: "du", exp: "<span class='fr'>à côté du cinéma</span>" },
    { t: "type", q: "Traduisez : <b>He plays the guitar.</b>", a: ["Il joue de la guitare."], hint: "jouer de", exp: "<span class='fr'>Il joue de la guitare.</span>" } ] },
  poss: { label: "Mon, ton, son ; ce, cette, ces", rule: "mon / ma / mes (mon before a vowel); notre / nos, votre / vos, leur / leurs. ce, cet (before a vowel), cette, ces.", items: [
    { t: "mc", q: "<span class='fr'>___ amie</span> (my)", o: ["ma", "mon"], a: 1, exp: "<span class='fr'>mon amie</span>" },
    { t: "mc", q: "<span class='fr'>___ chaussures</span> (these)", o: ["cette", "ces"], a: 1, exp: "<span class='fr'>ces chaussures</span>" },
    { t: "type", q: "Traduisez : <b>this man</b>", a: ["cet homme"], hint: "cet", exp: "<span class='fr'>cet homme</span>" },
    { t: "type", q: "Traduisez : <b>our children</b>", a: ["nos enfants"], hint: "nos", exp: "<span class='fr'>nos enfants</span>" } ] },
  desc: { label: "Décrire quelqu'un", rule: "avoir les cheveux / les yeux; être grand, mince, drôle. Most adjectives after the noun; jeune, petit, grand, beau, vieux before.", items: [
    { t: "mc", q: "<span class='fr'>Il ___ les yeux bleus.</span>", o: ["est", "a"], a: 1, exp: "<span class='fr'>Il a les yeux bleus.</span>" },
    { t: "mc", q: "a young man", o: ["un jeune homme", "un homme jeune"], a: 0, exp: "<span class='fr'>un jeune homme</span>" },
    { t: "type", q: "Traduisez : <b>She has long hair.</b>", a: ["Elle a les cheveux longs."], hint: "avoir les cheveux", exp: "<span class='fr'>Elle a les cheveux longs.</span>" },
    { t: "type", q: "Traduisez : <b>He is tall and funny.</b>", a: ["Il est grand et drôle."], hint: "être", exp: "<span class='fr'>Il est grand et drôle.</span>" } ] },
  needs: { label: "J'ai faim, j'ai mal", rule: "avoir faim / soif / froid / chaud / sommeil / peur; avoir mal à la tête, au dos, aux dents.", items: [
    { t: "mc", q: "I'm hungry:", o: ["Je suis faim.", "J'ai faim."], a: 1, exp: "<span class='fr'>J'ai faim.</span>" },
    { t: "mc", q: "<span class='fr'>J'ai mal ___ dos.</span>", o: ["au", "à la"], a: 0, exp: "<span class='fr'>au dos</span>" },
    { t: "type", q: "Traduisez : <b>I'm thirsty.</b>", a: ["J'ai soif."], hint: "avoir soif", exp: "<span class='fr'>J'ai soif.</span>" },
    { t: "type", q: "Traduisez : <b>I have a headache.</b>", a: ["J'ai mal à la tête."], hint: "à la tête", exp: "<span class='fr'>J'ai mal à la tête.</span>" } ] },
  neg: { label: "Pas de ou pas le ?", rule: "After ne … pas: un / une / des → de (d'). le / la / les stay. After être nothing changes.", items: [
    { t: "mc", q: "<span class='fr'>Je n'ai pas ___ vélo.</span>", o: ["un", "de"], a: 1, exp: "<span class='fr'>pas de vélo</span>" },
    { t: "mc", q: "<span class='fr'>Je n'aime pas ___ sport.</span>", o: ["de", "le"], a: 1, exp: "<span class='fr'>pas le sport</span>" },
    { t: "type", q: "Mettez à la forme négative : <span class='fr'>Il y a une école.</span>", a: ["Il n'y a pas d'école."], hint: "d'", exp: "<span class='fr'>Il n'y a pas d'école.</span>" },
    { t: "type", q: "Mettez à la forme négative : <span class='fr'>C'est mon sac.</span>", a: ["Ce n'est pas mon sac."], hint: "after être: no change", exp: "<span class='fr'>Ce n'est pas mon sac.</span>" } ] }
};

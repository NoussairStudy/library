/* LinguaSolo – Lesson 7 content: à and de with le / la / les (au, à la, aux, du, de la, des), places in town, simple directions
   (Grammaire progressive débutant, chapter 13). Roadmap v4, row 7.
   Markup helpers: <span class="fr">…</span> = French with a sound icon; <button class="play" data-say="…"> = audio without text. */
const LESSON = {
  id: "tcf-s1-l07",
  course: "French & Exam TCF Canada / TEF Canada",
  number: 7,
  total: 100,
  title: "En ville : au, à la, aux, du, de la, des",
  subtitle: "Places in town, à and de with le / la / les, asking where a place is and understanding simple directions",
  short: { s7d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Échauffement", s1: "Les sons", s2: "Au, à la, aux", s3: "Du, de la, des", s4: "Où est… ?", s5: "Écoute", s6: "TCF tâche 1", s6e: "TEF préparation A", s7: "Lecture", s8: "Défi final", hw: "Travail supplémentaire" },
  canSay: [
    "Say where you are or work: <span class='fr'>Je suis à la banque. Je travaille au marché.</span>",
    "Say what is near your home: <span class='fr'>J'habite près de la gare, à côté du parc.</span>",
    "Ask where a place is: <span class='fr'>Excusez-moi, où est la poste, s'il vous plaît ?</span>",
    "Understand a simple answer: <span class='fr'>C'est tout droit, à gauche.</span>",
    "Describe your town: <span class='fr'>Dans ma ville, il y a une gare et un grand marché.</span>"
  ],
  introHtml: { tcf: "<div class='info'>Lesson 7 takes you into town. You learn the names of places (the bank, the post office, the station), and two small changes French makes: <b>à + le = au</b> and <b>de + le = du</b>. With them you say where you are, what is near your home, and you ask where a place is.<br><br>First a warm-up on Lesson 6, then one rule at a time with drills, speaking out loud after each rule, short dialogues to listen to, and a TCF Task 1 practice about your town. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>",
    tef: "<div class='info'>Lesson 7 takes you into town. You learn the names of places (the bank, the post office, the station), and two small changes French makes: <b>à + le = au</b> and <b>de + le = du</b>. With them you say where you are, what is near your home, and you ask where a place is.<br><br>First a warm-up on Lesson 6, then one rule at a time with drills, speaking out loud after each rule, short dialogues to listen to, and a TEF Section A preparation: you phone about a sports centre. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>" },
  aboutHtml: { tcf: "<h3>Why this matters for the TCF</h3><p>In Task 1 the examiner often asks <span class='fr'>Parlez-moi de votre ville</span>. In the listening and reading tests, many short documents are about places: where is the meeting, which shop is closed, where is the bus stop. <span class='fr'>au</span>, <span class='fr'>du</span> and <span class='fr'>aux</span> are in almost every one of them.</p>",
    tef: "<h3>Why this matters for the TEF</h3><p>Section A adverts are often about places: a sports centre, a course, an apartment. You need <span class='fr'>C'est près de la gare ?</span> and <span class='fr'>Il y a une piscine ?</span>. In the listening test, short conversations must be matched with the right place.</p>" },
  breakHtml: "<div class='info'>Half-time check. Four questions about your town. Record, listen to yourself, compare with the model, then <b>record a second time</b>.</div>",
  nextLesson: "Leçon 8 (mes affaires : mon, ton, son, ce, cette, ces)",
  videos: {},
  stages: [
  /* ===================== WARM-UP: LESSON 6 ===================== */
  {
    id: "s0", part: 1, minutes: 7, title: "Échauffement : rappel de la leçon 6",
    exam: "A few minutes on the last lesson first: today le, la and les change after à and de, so you need them ready.",
    blocks: [
      { t: "teach", html: `<div class="info">A quick warm-up on Lesson 6. Answer fast, and say every answer out loud.</div>
<div class="rule">New or one of many: <span class="fr">un parc</span>, <span class="fr">une école</span>, <span class="fr">des magasins</span>. Known or specific: <span class="fr">le parc</span>, <span class="fr">la cuisine</span>, <span class="fr">l'école</span>, <span class="fr">les chambres</span>.<br>
Likes: <span class="fr">J'aime le café.</span> After a negative: <span class="fr">Il n'y a pas de parc.</span></div>`},
      { t: "mc", q: "<span class='fr'>Dans ma rue, il y a ___ pharmacie.</span>", o: ["une", "la", "de"], a: 0, exp: "A new thing after il y a, feminine: <span class='fr'>une pharmacie</span>." },
      { t: "mc", q: "<span class='fr'>J'adore ___ musique.</span>", o: ["une", "la", "de"], a: 1, exp: "A like in general: <span class='fr'>la musique</span>." },
      { t: "type", q: "Écrivez avec le, la, l' ou les : <b>hôpital</b>", a: ["l'hôpital"], hint: "silent h", exp: "<span class='fr'>l'hôpital</span>: le becomes l' before a silent h." },
      { t: "type", q: "Mettez à la forme négative : <span class='fr'>Il y a une banque.</span>", a: ["Il n'y a pas de banque."], hint: "une → de", exp: "<span class='fr'>Il n'y a pas de banque.</span> After a negative, une becomes de." },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [
        { cue: "There is a park and some shops.", fr: "Il y a un parc et des magasins." },
        { cue: "The park is big.", fr: "Le parc est grand." },
        { cue: "I hate the rain.", fr: "Je déteste la pluie." },
        { cue: "There is no library.", fr: "Il n'y a pas de bibliothèque." },
        { cue: "my sister's bedroom", fr: "la chambre de ma sœur" } ] }
    ]
  },
  /* ===================== STAGE 1: SOUNDS ===================== */
  {
    id: "s1", part: 1, minutes: 10, title: "Les sons : au, aux, du, des",
    exam: "In the listening test, <span class='fr'>du</span> and <span class='fr'>des</span> sound close, and so do <span class='fr'>au</span> and <span class='fr'>aux</span>. Today your ear learns the difference.",
    blocks: [
      { t: "teach", topic: "sounds", html: `
<h4>Four small words</h4>
<div class="rule"><table><tr><th>Word</th><th>Sound</th><th>Example</th></tr>
<tr><td><span class="fr">au</span></td><td><span class="ipa">/o/</span></td><td><span class="fr">au parc</span></td></tr>
<tr><td><span class="fr">aux</span></td><td><span class="ipa">/o/</span>, <span class="ipa">/oz/</span> before a vowel</td><td><span class="fr">aux magasins</span>, <span class="fr">aux enfants</span></td></tr>
<tr><td><span class="fr">du</span></td><td><span class="ipa">/dy/</span></td><td><span class="fr">du parc</span></td></tr>
<tr><td><span class="fr">des</span></td><td><span class="ipa">/de/</span>, <span class="ipa">/dez/</span> before a vowel</td><td><span class="fr">des magasins</span>, <span class="fr">des enfants</span></td></tr></table></div>
<div class="rule"><b>au</b> and <b>aux</b> sound the same <span class="ipa">/o/</span> before a consonant: look at the noun to know if it is plural. Before a vowel, <b>aux</b> links with <span class="ipa">/z/</span>: <span class="fr">aux enfants</span> <span class="ipa">/o.zɑ̃.fɑ̃/</span>.</div>
<div class="tip"><span class="ipa">/dy/</span>: round your lips as for <span class="ipa">/u/</span> and say <span class="ipa">/i/</span>, like in <span class="fr">une</span>. <span class="ipa">/de/</span>: lips wide, a small smile.</div>`},
      { t: "mc", q: "Listen: <button class='play' data-say='du marché'>Écouter</button> Which word do you hear?", o: ["du", "des"], a: 0, exp: "<span class='ipa'>/dy/</span>, round lips: <span class='fr'>du marché</span>." },
      { t: "mc", q: "Listen: <button class='play' data-say='des magasins'>Écouter</button> Which word do you hear?", o: ["du", "des"], a: 1, exp: "<span class='ipa'>/de/</span>, a small smile: <span class='fr'>des magasins</span>." },
      { t: "mc", q: "Listen: <button class='play' data-say='aux enfants'>Écouter</button> Do you hear a /z/?", o: ["yes", "no"], a: 0, exp: "Before a vowel, aux links: <span class='ipa'>/o.zɑ̃.fɑ̃/</span>." },
      { t: "mc", q: "<span class='fr'>au parc</span> and <span class='fr'>aux parcs</span>: the first sound is…", o: ["the same /o/", "different"], a: 0, exp: "Both are <span class='ipa'>/o/</span> before a consonant. The plural is only in the spelling." },
      { t: "oral", kid: "o1", mode: "repeat", title: "Répétez les petits mots", items: [
        { fr: "au parc, au marché, au cinéma", en: "at the park, at the market, at the cinema" },
        { fr: "à la banque, à la poste, à la gare", en: "at the bank, at the post office, at the station" },
        { fr: "aux enfants, aux magasins", en: "to the children, to the shops" },
        { fr: "près du parc, près des magasins", en: "near the park, near the shops" },
        { fr: "Je suis à la gare.", en: "I'm at the station." } ] }
    ]
  },
  /* ===================== STAGE 2: À + ARTICLE ===================== */
  {
    id: "s2", part: 1, minutes: 16, title: "Au, à la, à l', aux : où vous êtes",
    exam: "<span class='fr'>Je travaille à la banque</span>, <span class='fr'>je déjeune au restaurant</span>: Task 1 answers about your job and your day use à + a place all the time.",
    blocks: [
      { t: "teach", topic: "places", html: `
<h4>Places in town</h4>
<table><tr><th>Masculine</th><th>Feminine</th></tr>
<tr><td><span class="fr">le marché</span> (the market)</td><td><span class="fr">la poste</span> (the post office)</td></tr>
<tr><td><span class="fr">le cinéma</span> (the cinema)</td><td><span class="fr">la gare</span> (the train station)</td></tr>
<tr><td><span class="fr">le centre sportif</span> (the sports centre)</td><td><span class="fr">la mairie</span> (the town hall)</td></tr>
<tr><td><span class="fr">le bureau</span> (the office)</td><td><span class="fr">la boulangerie</span> (the bakery)</td></tr>
<tr><td><span class="fr">le métro</span> (the subway)</td><td><span class="fr">la piscine</span> (the swimming pool)</td></tr></table>
<p>You know these from Lesson 6: <span class="fr">le parc</span>, <span class="fr">la banque</span>, <span class="fr">la pharmacie</span>, <span class="fr">la bibliothèque</span>, <span class="fr">le supermarché</span>, <span class="fr">l'école</span>, <span class="fr">l'hôpital</span>.</p>
<div class="tip">Everyday administration happens at <span class="fr">la banque</span>, <span class="fr">la poste</span> and <span class="fr">la mairie</span>: places you will often name in the exam.</div>`},
      { t: "mc", topic: "places", q: "You send a letter at…", o: ["la poste", "la gare", "la piscine"], a: 0, exp: "<span class='fr'>la poste</span> = the post office." },
      { t: "mc", topic: "places", q: "You take a train at…", o: ["la mairie", "la gare", "le marché"], a: 1, exp: "<span class='fr'>la gare</span> = the train station." },
      { t: "mc", topic: "places", q: "<span class='fr'>la boulangerie</span> is…", o: ["a bakery", "a library", "a bank"], a: 0, exp: "A bakery. Careful: a library is <span class='fr'>la bibliothèque</span>." },
      { t: "teach", topic: "a_art", html: `
<h4>à + le, la, l', les</h4>
<div class="rule">To say where you <b>are</b>, where you work or eat, French uses <b>à</b>. Before le and les, à joins them:<br>
<table><tr><th></th><th>becomes</th><th>Example</th></tr>
<tr><td>à + le</td><td><b>au</b></td><td><span class="fr">Je suis au parc.</span></td></tr>
<tr><td>à + la</td><td><b>à la</b> (no change)</td><td><span class="fr">Elle travaille à la poste.</span></td></tr>
<tr><td>à + l'</td><td><b>à l'</b> (no change)</td><td><span class="fr">Les enfants sont à l'école.</span></td></tr>
<tr><td>à + les</td><td><b>aux</b></td><td><span class="fr">Nous sommes aux magasins.</span></td></tr></table></div>
<div class="rule">Remember Lesson 2: a city takes à alone: <span class="fr">J'habite à Montréal.</span> At home: <span class="fr">à la maison</span>.<br>
New verb, like parler: <span class="fr">jouer</span> (to play). A sport takes à: <span class="fr">Je joue au football.</span> <span class="fr">Il joue au tennis.</span></div>
<div class="mistake">✗ <i>Je suis à le parc.</i> → ✓ <span class="fr">Je suis au parc.</span> ✗ <i>à les magasins</i> → ✓ <span class="fr">aux magasins</span></div>`},
      { t: "mc", topic: "a_art", q: "<span class='fr'>Je déjeune ___ restaurant.</span>", o: ["à le", "au", "à la"], a: 1, exp: "restaurant is masculine: à + le = <span class='fr'>au restaurant</span>." },
      { t: "mc", topic: "a_art", q: "<span class='fr'>Mon frère travaille ___ banque.</span>", o: ["au", "à la", "aux"], a: 1, exp: "banque is feminine: <span class='fr'>à la banque</span>, no change." },
      { t: "mc", topic: "a_art", q: "<span class='fr'>Les enfants sont ___ école.</span>", o: ["à l'", "au", "à la"], a: 0, exp: "Before a vowel: <span class='fr'>à l'école</span>." },
      { t: "mc", topic: "a_art", q: "<span class='fr'>Je suis ___ toilettes.</span> (les toilettes = the toilets)", o: ["au", "aux", "à les"], a: 1, exp: "Plural: à + les = <span class='fr'>aux toilettes</span>." },
      { t: "type", topic: "a_art", q: "Écrivez avec à : <b>le cinéma</b>", a: ["au cinéma"], hint: "à + le", exp: "<span class='fr'>au cinéma</span>" },
      { t: "type", topic: "a_art", q: "Écrivez avec à : <b>la gare</b>", a: ["à la gare"], hint: "à + la", exp: "<span class='fr'>à la gare</span>: à la does not change." },
      { t: "type", topic: "a_art", q: "Écrivez avec à : <b>l'hôpital</b>", a: ["à l'hôpital"], hint: "à + l'", exp: "<span class='fr'>à l'hôpital</span>" },
      { t: "type", topic: "a_art", q: "Écrivez avec à : <b>les magasins</b>", a: ["aux magasins"], hint: "à + les", exp: "<span class='fr'>aux magasins</span>" },
      { t: "gaps", topic: "a_art", q: "Complétez avec au, à la, à l' ou aux :", text: "Ma femme travaille ___ hôpital, ma fille est ___ école et je suis ___ marché.", a: [["à l'"], ["à l'"], ["au"]], hint: "hôpital / école / marché", exp: "Gap 1: silent h: <span class='fr'>à l'hôpital</span>. Gap 2: vowel: <span class='fr'>à l'école</span>. Gap 3: masculine: <span class='fr'>au marché</span>." },
      { t: "type", topic: "a_art", q: "Traduisez : <b>I play football.</b>", a: ["Je joue au football."], alt: ["Je joue au foot."], hint: "jouer à + le", exp: "<span class='fr'>Je joue au football.</span> A sport takes à: à + le = au." },
      { t: "type", topic: "a_art", q: "Traduisez : <b>She works at the post office.</b>", a: ["Elle travaille à la poste."], hint: "à la", exp: "<span class='fr'>Elle travaille à la poste.</span>" },
      { t: "order", topic: "a_art", q: "Construisez : <b>We have lunch at the restaurant.</b>", w: ["Nous", "déjeunons", "au", "restaurant."], exp: "<span class='fr'>Nous déjeunons au restaurant.</span> à + le = au." },
      { t: "oral", kid: "o2", mode: "cue", title: "Dites-le en français", items: [
        { cue: "I'm at the park.", fr: "Je suis au parc." },
        { cue: "She works at the bank.", fr: "Elle travaille à la banque." },
        { cue: "The children are at school.", fr: "Les enfants sont à l'école." },
        { cue: "We are at the shops.", fr: "Nous sommes aux magasins." },
        { cue: "I play tennis.", fr: "Je joue au tennis." },
        { cue: "My father is at the station.", fr: "Mon père est à la gare." } ] }
    ]
  },
  /* ===================== STAGE 3: DE + ARTICLE ===================== */
  {
    id: "s3", part: 1, minutes: 15, title: "Du, de la, de l', des : près de, à côté de",
    exam: "<span class='fr'>J'habite près de la gare, à côté du parc</span>: one sentence like this in Task 1 shows the examiner you control de + le = du.",
    blocks: [
      { t: "teach", topic: "de_art", html: `
<h4>de + le, la, l', les</h4>
<div class="rule">You know <span class="fr">la chambre de Rosa</span> (Lesson 6). Before le and les, <b>de</b> joins them:<br>
<table><tr><th></th><th>becomes</th><th>Example</th></tr>
<tr><td>de + le</td><td><b>du</b></td><td><span class="fr">la porte du bureau</span> (the door of the office)</td></tr>
<tr><td>de + la</td><td><b>de la</b> (no change)</td><td><span class="fr">le directeur de la banque</span></td></tr>
<tr><td>de + l'</td><td><b>de l'</b> (no change)</td><td><span class="fr">la cuisine de l'appartement</span></td></tr>
<tr><td>de + les</td><td><b>des</b></td><td><span class="fr">la chambre des enfants</span></td></tr></table></div>
<h4>Where it is: près de, loin de, à côté de, en face de</h4>
<div class="rule">These four take <b>de</b>, so de joins le and les:<br>
<span class="fr">près de</span> (near): <span class="fr">J'habite près du parc.</span><br>
<span class="fr">loin de</span> (far from): <span class="fr">L'école est loin de la gare.</span><br>
<span class="fr">à côté de</span> (next to): <span class="fr">La poste est à côté de la banque.</span><br>
<span class="fr">en face de</span> (opposite): <span class="fr">La pharmacie est en face des magasins.</span></div>
<div class="rule">An instrument takes de with jouer: <span class="fr">Je joue du piano.</span> <span class="fr">Elle joue de la guitare.</span> (A sport takes à: <span class="fr">je joue au tennis</span>.)</div>
<div class="tip">Two different <span class="fr">des</span>: <span class="fr">Il y a des magasins.</span> (some shops, Lesson 6) and <span class="fr">en face des magasins</span> (= de + les, opposite the shops). Same word, same sound.</div>
<div class="mistake">✗ <i>près de le parc</i> → ✓ <span class="fr">près du parc</span> ✗ <i>à côté de les magasins</i> → ✓ <span class="fr">à côté des magasins</span></div>`},
      { t: "mc", topic: "de_art", q: "<span class='fr'>J'habite près ___ marché.</span>", o: ["de le", "du", "de la"], a: 1, exp: "marché is masculine: de + le = <span class='fr'>du marché</span>." },
      { t: "mc", topic: "de_art", q: "<span class='fr'>La poste est à côté ___ mairie.</span>", o: ["du", "de la", "des"], a: 1, exp: "mairie is feminine: <span class='fr'>de la mairie</span>, no change." },
      { t: "mc", topic: "de_art", q: "<span class='fr'>Le café est en face ___ hôpital.</span>", o: ["de l'", "du", "de la"], a: 0, exp: "Silent h: <span class='fr'>de l'hôpital</span>." },
      { t: "mc", topic: "de_art", q: "<span class='fr'>la chambre ___ enfants</span>", o: ["du", "des", "de les"], a: 1, exp: "Plural: de + les = <span class='fr'>des enfants</span>." },
      { t: "mc", topic: "de_art", q: "<span class='fr'>Ma fille joue ___ piano.</span>", o: ["au", "du"], a: 1, exp: "An instrument takes de: <span class='fr'>du piano</span>. A sport takes à: au tennis." },
      { t: "type", topic: "de_art", q: "Écrivez avec près de : <b>le parc</b>", a: ["près du parc"], hint: "de + le", exp: "<span class='fr'>près du parc</span>" },
      { t: "type", topic: "de_art", q: "Écrivez avec à côté de : <b>la gare</b>", a: ["à côté de la gare"], hint: "de + la", exp: "<span class='fr'>à côté de la gare</span>" },
      { t: "type", topic: "de_art", q: "Écrivez avec loin de : <b>les magasins</b>", a: ["loin des magasins"], hint: "de + les", exp: "<span class='fr'>loin des magasins</span>" },
      { t: "gaps", topic: "de_art", q: "Complétez avec du, de la, de l' ou des :", text: "J'habite à côté ___ piscine, en face ___ cinéma et près ___ magasins.", a: [["de la"], ["du"], ["des"]], hint: "piscine / cinéma / magasins", exp: "Gap 1: feminine: <span class='fr'>de la piscine</span>. Gap 2: masculine: <span class='fr'>du cinéma</span>. Gap 3: plural: <span class='fr'>des magasins</span>." },
      { t: "type", topic: "de_art", q: "Traduisez : <b>The bank is next to the post office.</b>", a: ["La banque est à côté de la poste."], hint: "à côté de la …", exp: "<span class='fr'>La banque est à côté de la poste.</span>" },
      { t: "type", topic: "de_art", q: "Traduisez : <b>I live near the station.</b>", a: ["J'habite près de la gare."], hint: "près de la …", exp: "<span class='fr'>J'habite près de la gare.</span>" },
      { t: "order", topic: "de_art", q: "Construisez : <b>The school is far from the park.</b>", w: ["L'école", "est", "loin", "du", "parc."], exp: "<span class='fr'>L'école est loin du parc.</span> de + le = du." },
      { t: "oral", kid: "o3", mode: "cue", title: "Dites-le en français", items: [
        { cue: "I live near the park.", fr: "J'habite près du parc." },
        { cue: "The post office is next to the bank.", fr: "La poste est à côté de la banque." },
        { cue: "The pharmacy is opposite the hospital.", fr: "La pharmacie est en face de l'hôpital." },
        { cue: "The school is far from the shops.", fr: "L'école est loin des magasins." },
        { cue: "She plays the guitar.", fr: "Elle joue de la guitare." },
        { cue: "the children's bedroom", fr: "la chambre des enfants" } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : votre ville", isBreak: true },
  /* ===================== STAGE 4: DIRECTIONS ===================== */
  {
    id: "s4", part: 2, minutes: 14, title: "Où est… ? À gauche, à droite, tout droit",
    exam: "Short dialogues where someone asks the way are classic in the listening test. You only need to catch <span class='fr'>à gauche</span>, <span class='fr'>à droite</span>, <span class='fr'>tout droit</span> and the place.",
    blocks: [
      { t: "teach", topic: "directions", html: `
<h4>Ask where a place is</h4>
<div class="rule">Start politely, then ask with <span class="fr">où est</span> (where is) + le / la / l':<br>
<span class="fr">Excusez-moi, où est la poste, s'il vous plaît ?</span> (Excuse me, where is the post office, please?)<br>
<span class="fr">Excusez-moi, où est le métro ?</span><br>
Is it far? <span class="fr">C'est loin ?</span> Is it near? <span class="fr">C'est près d'ici ?</span> (ici = here)</div>
<h4>Understand the answer</h4>
<div class="rule"><span class="fr">C'est à gauche.</span> (It's on the left.)<br>
<span class="fr">C'est à droite.</span> (It's on the right.)<br>
<span class="fr">C'est tout droit.</span> (It's straight ahead.)<br>
<span class="fr">C'est à côté de la banque.</span> <span class="fr">C'est en face du parc.</span><br>
To thank: <span class="fr">Merci beaucoup !</span> If you don't understand: <span class="fr">Pardon ? Vous pouvez répéter, s'il vous plaît ?</span></div>
<div class="mistake">✗ <i>Où est le poste ?</i> → ✓ <span class="fr">Où est la poste ?</span> (la poste = the post office). ✗ <i>à la gauche</i> → ✓ <span class="fr">à gauche</span></div>
<div class="tip">gauche <span class="ipa">/ɡoʃ/</span> and droite <span class="ipa">/dʁwat/</span>: say them while you point with your hand. Your body remembers.</div>`},
      { t: "mc", topic: "directions", q: "<span class='fr'>C'est à droite.</span> means…", o: ["It's on the left.", "It's on the right.", "It's straight ahead."], a: 1, exp: "<span class='fr'>à droite</span> = on the right." },
      { t: "mc", topic: "directions", q: "<span class='fr'>C'est tout droit.</span> means…", o: ["It's straight ahead.", "It's far.", "It's on the left."], a: 0, exp: "<span class='fr'>tout droit</span> = straight ahead." },
      { t: "mc", topic: "directions", q: "Listen: <button class='play' data-say='C&#39;est à gauche, à côté de la pharmacie.'>Écouter</button> Where is it?", o: ["on the left, next to the pharmacy", "on the right, opposite the pharmacy", "straight ahead, near the pharmacy"], a: 0, exp: "<span class='fr'>C'est à gauche, à côté de la pharmacie.</span>" },
      { t: "mc", topic: "directions", q: "Polite way to ask a stranger:", o: ["Où est la gare ?", "Excusez-moi, où est la gare, s'il vous plaît ?"], a: 1, exp: "To a stranger: <span class='fr'>Excusez-moi</span> first, <span class='fr'>s'il vous plaît</span> at the end." },
      { t: "type", topic: "directions", q: "Demandez poliment : <b>Excuse me, where is the bank, please?</b>", a: ["Excusez-moi, où est la banque, s'il vous plaît ?"], alt: ["Excusez-moi, où est la banque s'il vous plaît ?"], hint: "Excusez-moi, où est …", exp: "<span class='fr'>Excusez-moi, où est la banque, s'il vous plaît ?</span>" },
      { t: "type", topic: "directions", q: "Traduisez : <b>It's on the right, opposite the park.</b>", a: ["C'est à droite, en face du parc."], alt: ["C'est à droite en face du parc."], hint: "en face de + le", exp: "<span class='fr'>C'est à droite, en face du parc.</span>" },
      { t: "type", topic: "directions", q: "Traduisez : <b>Is it far?</b>", a: ["C'est loin ?"], alt: ["Est-ce que c'est loin ?"], hint: "voice going up", exp: "<span class='fr'>C'est loin ?</span>" },
      { t: "gaps", topic: "directions", q: "Complétez le dialogue :", text: "– Excusez-moi, ___ est le métro ? – C'est tout ___, à côté ___ gare.", a: [["où"], ["droit"], ["de la"]], hint: "where / straight / next to the station", exp: "Gap 1: <span class='fr'>où</span> = where. Gap 2: <span class='fr'>tout droit</span>. Gap 3: gare is feminine: <span class='fr'>à côté de la gare</span>." },
      { t: "order", topic: "directions", q: "Construisez : <b>Excuse me, where is the post office?</b>", w: ["Excusez-moi,", "où", "est", "la", "poste ?"], exp: "<span class='fr'>Excusez-moi, où est la poste ?</span>" },
      { t: "oral", kid: "o4", mode: "cue", title: "Demandez et répondez", items: [
        { cue: "Excuse me, where is the station, please?", fr: "Excusez-moi, où est la gare, s'il vous plaît ?" },
        { cue: "It's on the left.", fr: "C'est à gauche." },
        { cue: "It's straight ahead.", fr: "C'est tout droit." },
        { cue: "Is it far?", fr: "C'est loin ?" },
        { cue: "It's next to the post office.", fr: "C'est à côté de la poste." },
        { cue: "Thank you very much!", fr: "Merci beaucoup !" } ] }
    ]
  },
  /* ===================== STAGE 5: LISTENING ===================== */
  {
    id: "s5", part: 2, minutes: 12, title: { tcf: "TCF, compréhension orale : où sont-ils ?", tef: "TEF, compréhension orale : trouvez le bon lieu" },
    exam: { tcf: "The first questions of the TCF listening test are short everyday dialogues. Each recording plays <b>only once</b>, and the question comes <b>after</b> it. Press Écouter <b>before</b> you read the questions, listen once, then answer.", tef: "The first part of the TEF listening test shows pictures: you hear a short conversation and choose the picture that matches. Read the choices first, then listen for the place." },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> The listening test (39 questions, 35 minutes) starts with short everyday dialogues and messages on familiar topics. Each recording plays <b>once</b>, then you see the question and choose one answer. These three dialogues train exactly that.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> The listening test (40 questions, 40 minutes) starts with short conversations and pictures: you choose the picture that matches what you hear. Each recording plays <b>once</b>, and you look at the choices <b>before</b> it starts. Here the pictures are described in words.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> each dialogue is short. Ask yourself: where are these people?</li><li><b>During:</b> listen for the place words: <i>au, à la, la gare, la poste</i>, and for things you only find there (a train, a letter, bread).</li><li><b>After:</b> the question appears only now. Answer at once: your first idea is usually right.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale (images).</b><ol style=\"margin:4px 0\"><li><b>Before:</b> look at the three pictures and name each place in French in your head.</li><li><b>During:</b> listen for those words, and for things you only find there (a train, a letter, bread).</li><li><b>After:</b> choose at once and go to the next one.</li></ol></div>" } },
      { t: "listen", id: "d1", title: "Trois petits dialogues en ville",
        intro: "Three short dialogues. New words: <span class='fr'>une lettre</span> = a letter, <span class='fr'>le train</span> = the train, <span class='fr'>le pain</span> = bread, <span class='fr'>une baguette</span> = a long French bread, <span class='fr'>un colis</span> = a parcel.",
        lines: [
          { who: "Dialogue 1 – Fatou", v: "f", fr: "Bonjour monsieur, c'est pour une lettre pour le Sénégal." },
          { who: "Dialogue 1 – L'employé", v: "m", fr: "Très bien, madame. C'est une lettre ou un colis ?" },
          { who: "Dialogue 1 – Fatou", v: "f", fr: "Une lettre, merci." },
          { who: "Dialogue 2 – Hassan", v: "m", fr: "Excusez-moi, le train pour Québec, c'est ici ?" },
          { who: "Dialogue 2 – Une dame", v: "f", fr: "Non, monsieur, c'est à gauche, tout droit." },
          { who: "Dialogue 2 – Hassan", v: "m", fr: "Merci beaucoup !" },
          { who: "Dialogue 3 – La vendeuse", v: "f", fr: "Bonjour ! Une baguette ?" },
          { who: "Dialogue 3 – Rahul", v: "m", fr: "Oui, une baguette, s'il vous plaît. J'adore le pain ici !" }
        ] },
      { t: "mc", fixed: true, topic: "listening", q: { tcf: "Dialogue 1. Où est Fatou ?", tef: "Dialogue 1. Choisissez l'image : A. a post office counter, B. a train platform, C. a bakery." }, o: { tcf: ["à la poste", "à la gare", "à la boulangerie"], tef: ["A", "B", "C"] }, a: 0, exp: "<span class='fr'>C'est pour une lettre pour le Sénégal.</span> A letter: she is at the post office. un colis = a parcel." },
      { t: "mc", fixed: true, topic: "listening", q: { tcf: "Dialogue 2. Où est Hassan ?", tef: "Dialogue 2. Choisissez l'image : A. a bank, B. a train station, C. a park." }, o: { tcf: ["à la banque", "à la gare", "au parc"], tef: ["A", "B", "C"] }, a: 1, exp: "<span class='fr'>Le train pour Québec, c'est ici ?</span> A train: he is at the station." },
      { t: "mc", topic: "listening", q: "Dialogue 2. Le train pour Québec, c'est…", o: ["à droite", "à gauche, tout droit", "en face de la poste"], a: 1, exp: "<span class='fr'>C'est à gauche, tout droit.</span>" },
      { t: "mc", fixed: true, topic: "listening", q: { tcf: "Dialogue 3. Où est Rahul ?", tef: "Dialogue 3. Choisissez l'image : A. a cinema, B. a swimming pool, C. a bakery." }, o: { tcf: ["au cinéma", "à la boulangerie", "à la piscine"], tef: ["A", "B", "C"] }, a: { tcf: 1, tef: 2 }, exp: "<span class='fr'>Une baguette, s'il vous plaît.</span> Bread: he is at the bakery." },
      { t: "mc", topic: "listening", q: "Vrai ou faux : Rahul aime le pain.", o: ["Vrai", "Faux"], a: 0, exp: "Vrai: <span class='fr'>J'adore le pain ici !</span>" },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='C&#39;est à gauche, tout droit.'>Écouter</button>", a: ["C'est à gauche, tout droit."], alt: ["C'est à gauche tout droit."], hint: "gauche / droit", exp: "<span class='fr'>C'est à gauche, tout droit.</span>" },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Je suis à la poste.'>Écouter</button>", a: ["Je suis à la poste."], hint: "à la …", exp: "<span class='fr'>Je suis à la poste.</span>" },
      { t: "oral", kid: "o5", mode: "shadow", title: "Écho et shadowing sur les dialogues", line: "d1" }
    ]
  },
  /* ===================== STAGE 6: TCF TASK 1 ===================== */
  {
    id: "s6", exam_only: "tcf", part: 2, minutes: 14, tcf: true, title: "TCF, tâche 1 : votre ville",
    exam: "\"Parlez-moi de votre ville\" is a frequent Task 1 question. Answer in three steps: where, what there is, what is near your home.",
    blocks: [
      { t: "teach", html: `
<h4>Parler de sa ville en trois étapes</h4>
<div class="rule">1. Where and what kind of town: <span class="fr">J'habite à Winnipeg. C'est une grande ville.</span> (grande ville = big city; petite ville = small town)<br>
2. What there is: <span class="fr">Il y a une gare, des parcs et un grand marché.</span><br>
3. Your place in it: <span class="fr">J'habite près du centre, à côté de la bibliothèque.</span> (le centre = the town centre)</div>
<div class="model"><span class="fr">J'habite à Moncton. C'est une petite ville, mais elle est très jolie. Il y a une gare, un grand parc et des restaurants. J'habite près du centre, en face de la mairie. Je travaille à la poste. Le week-end, je joue au football au parc avec mes amis.</span></div>`},
      { t: "teach", kid: "st1", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1.</b> Answer every question in <b>two sentences</b>: the answer, then one detail. Never one word. If you need a second, say <span class=\"fr\">Alors…</span> (so…) and go on. If you don't understand: <span class=\"fr\">Pardon ? Vous pouvez répéter, s'il vous plaît ?</span></div><div class=\"rule\"><b>Modèle à réutiliser</b> (change the words in … for your own):<ul style=\"margin:4px 0\"><li><span class=\"fr\">J'habite à … C'est une grande / petite ville.</span></li><li><span class=\"fr\">Il y a une gare, des parcs et …</span></li><li><span class=\"fr\">J'habite près du / de la …, à côté du / de la …</span></li><li><span class=\"fr\">Je travaille au / à la …</span></li></ul></div>" },
      { t: "mc", topic: "de_art", q: "<span class='fr'>Vous habitez où dans la ville ?</span> Best answer:", o: ["Près parc.", "J'habite près du parc, à côté de la piscine.", "J'habite près de le parc."], a: 1, exp: "A full sentence, and de + le = du." },
      { t: "type", topic: "a_art", q: "Répondez (you work at the hospital) : <span class='fr'>Vous travaillez où ?</span>", a: ["Je travaille à l'hôpital."], hint: "à l' …", exp: "<span class='fr'>Je travaille à l'hôpital.</span>" },
      { t: "order", topic: "places", q: "Construisez : <b>It's a small town, but there is a station.</b>", w: ["C'est", "une", "petite", "ville,", "mais", "il", "y", "a", "une", "gare."], exp: "<span class='fr'>C'est une petite ville, mais il y a une gare.</span>" },
      { t: "oral", kid: "o6", mode: "talk", questions: ["<span class=\"fr\">Vous habitez où ?</span>", "<span class=\"fr\">Qu'est-ce qu'il y a dans votre ville ?</span>", "<span class=\"fr\">Vous travaillez où ?</span>", "<span class=\"fr\">Vous aimez votre ville ?</span>"], title: "Votre ville, 3 fois", prompt: "Parlez-moi de votre ville.", rounds: [60, 45, 35], check: "Three steps? au / à la / aux after à, du / de la / des after près de and à côté de? One like? Fix one thing and go again.", model: "J'habite à Moncton. C'est une petite ville, mais elle est très jolie. Il y a une gare, un grand parc et des restaurants. J'habite près du centre, en face de la mairie. Je travaille à la poste." },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 6 (TEF): SECTION A PREPARATION ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 14, tcf: true, title: "TEF, préparation à la section A : appeler pour un centre sportif",
    exam: "Sports centres and activities are common Section A adverts. This is still a preparation step: you ask 3 to 5 short questions with help.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Nouveau centre sportif à Longueuil !</span> <span class="fr">Piscine, tennis et cours de yoga.</span> <span class="fr">Appelez Madame Costa.</span></p></div>
<p class="small">nouveau = new, un cours de yoga = a yoga class.</p>
<div class="info">In the real TEF, you phone the person in the advert; the examiner plays Madame Costa. You have 5 minutes to get information. Today is a <b>preparation step</b>: 3 to 5 short questions.</div>
<h4>Vos questions</h4>
<div class="rule"><span class="fr">Bonjour madame, je vous appelle pour le centre sportif.</span><br>
Where: <span class="fr">Le centre sportif est où ?</span> <span class="fr">C'est près de la gare ?</span> <span class="fr">C'est loin du centre ?</span><br>
What there is: <span class="fr">Il y a un parking ?</span> (un parking = a car park) <span class="fr">Il y a des cours pour les enfants ?</span><br>
Details from the ad (le / la / les): <span class="fr">La piscine est grande ?</span> <span class="fr">Le cours de yoga est le samedi ?</span></div>
<div class="tcf">Use the ad: it says <span class="fr">piscine</span>, so you ask a detail with la: <span class="fr">La piscine est grande ?</span> It doesn't say where the centre is, so you ask <span class="fr">Le centre sportif est où ?</span></div>`},
      { t: "teach", kid: "sta", html: "<div class=\"tcf\"><b>Stratégie TEF, section A.</b><ol style=\"margin:4px 0\"><li>Read the ad and plan <b>one question per piece of information</b> in it.</li><li>Ask one short question, listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then ask the next one.</li><li>Today: 3 to 5 questions. In later lessons you go up to about 10.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li>To start: <span class=\"fr\">Bonjour madame / monsieur, je vous appelle pour l'annonce.</span></li><li>To ask: <span class=\"fr\">C'est près de … ?</span> / <span class=\"fr\">Il y a … ?</span></li><li>To finish: <span class=\"fr\">Merci beaucoup, au revoir !</span></li></ul></div>" },
      { t: "mc", topic: "de_art", q: "You want to know if the centre is near the station:", o: ["C'est près de la gare ?", "C'est près de le gare ?", "C'est près la gare ?"], a: 0, exp: "<span class='fr'>près de la gare</span>: gare is feminine, de la does not change." },
      { t: "type", topic: "directions", q: "Demandez : <b>Where is the sports centre?</b>", a: ["Le centre sportif est où ?"], alt: ["Où est le centre sportif ?"], hint: "le centre sportif est …", exp: "<span class='fr'>Le centre sportif est où ?</span> or <span class='fr'>Où est le centre sportif ?</span>" },
      { t: "type", topic: "places", q: "Demandez : <b>Is the swimming pool big?</b>", a: ["La piscine est grande ?"], alt: ["Est-ce que la piscine est grande ?"], hint: "la piscine, feminine adjective", exp: "<span class='fr'>La piscine est grande ?</span>" },
      { t: "order", topic: "places", q: "Construisez : <b>Are there classes for children?</b>", w: ["Il", "y", "a", "des", "cours", "pour", "les", "enfants ?"], exp: "<span class='fr'>Il y a des cours pour les enfants ?</span>" },
      { t: "oral", kid: "o6e", mode: "talk", title: "Votre appel, 3 fois", prompt: "Vous appelez Madame Costa : dites bonjour, puis posez quatre questions sur le centre sportif.", rounds: [50, 40, 30], check: "A polite start? du / de la after près de? le / la for what is in the ad? Voice going up?", model: "Bonjour madame, je vous appelle pour le centre sportif. Le centre sportif est où ? C'est près de la gare ? La piscine est grande ? Il y a des cours pour les enfants ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 7: READING ===================== */
  {
    id: "s7", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : le message de Nadia", tef: "TEF, compréhension écrite : le message de Nadia" },
    exam: { tcf: "In TCF reading, short messages test details: read each question, then find the one sentence that answers it.", tef: "In TEF reading, short messages test details: read each question, then find the one sentence that answers it." },
    blocks: [
      { t: "teach", html: `
<p>Nadia writes to her friend Paulo about her new town.</p><div class="tip">New words: <span class="fr">le centre</span> = the town centre, <span class="fr">le dimanche</span> = on Sundays, <span class="fr">maintenant</span> = now.</div>
<div class="reading">
<p><span class="fr">Salut Paulo ! J'habite maintenant à Sherbrooke. C'est une petite ville, mais elle est très jolie.</span></p>
<p><span class="fr">Mon appartement est près du centre, à côté de la bibliothèque. Je travaille à la mairie, en face de la gare.</span></p>
<p><span class="fr">Le dimanche, je joue au tennis au centre sportif avec ma collègue, et le soir je joue de la guitare à la maison.</span></p>
<p><span class="fr">Il n'y a pas de cinéma dans mon quartier, mais il y a un grand marché. J'adore le marché !</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "L'appartement de Nadia est…", o: ["loin du centre", "à côté de la bibliothèque", "en face de la gare"], a: 1, exp: "<span class='fr'>Mon appartement est près du centre, à côté de la bibliothèque.</span>" },
      { t: "mc", topic: "reading", q: "Nadia travaille…", o: ["à la mairie", "à la bibliothèque", "au marché"], a: 0, exp: "<span class='fr'>Je travaille à la mairie, en face de la gare.</span>" },
      { t: "mc", topic: "reading", q: "Le dimanche, Nadia…", o: ["joue de la guitare au parc", "joue au tennis au centre sportif", "travaille à la gare"], a: 1, exp: "<span class='fr'>Le dimanche, je joue au tennis au centre sportif.</span>" },
      { t: "mc", topic: "reading", q: "Dans le quartier, il n'y a pas de…", o: ["marché", "cinéma", "bibliothèque"], a: 1, exp: "<span class='fr'>Il n'y a pas de cinéma dans mon quartier.</span>" },
      { t: "mc", topic: "reading", q: "Vrai ou faux : Sherbrooke est une grande ville.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>C'est une petite ville.</span>" },
      { t: "type", topic: "reading", q: "Imaginez que vous êtes Nadia (relisez son message). Répondez à sa place : <span class='fr'>Vous travaillez où ?</span>", a: ["Je travaille à la mairie."], alt: ["Je travaille à la mairie, en face de la gare."], hint: "à la …", exp: "<span class='fr'>Je travaille à la mairie.</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s7d", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : un avis de quartier", tef: "TEF, compréhension écrite : un dépliant de la ville" },
    exam: { tcf: "The TCF reading test (39 questions, 60 minutes) starts with very simple messages and notices, then ads, menus and timetables. For each question, one answer is correct.", tef: "The TEF reading test (40 questions, 60 minutes) starts with everyday documents: flyers, notices, small ads. Read the questions first, then find the answer in the document." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez l'avis.</p><div class=\"info\"><b>Format TCF.</b> Notices like this one come early in the reading test. Read the question, then find the sentence that answers it.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">un avis</span> = a notice (Lesson 4), <span class=\"fr\">les habitants</span> = the residents, <span class=\"fr\">fermé</span> = closed, <span class=\"fr\">ouvert</span> = open, <span class=\"fr\">maintenant</span> = now.</div><div class=\"reading\"><p><b>Avis aux habitants du quartier</b></p><p><span class=\"fr\">Le samedi, la bibliothèque est fermée.</span> <span class=\"fr\">La poste est ouverte le samedi.</span></p><p><span class=\"fr\">Le marché est maintenant à côté de la mairie, en face du parc.</span></p><p><span class=\"fr\">La piscine du centre sportif est fermée pour les enfants le dimanche.</span></p></div>", tef: "<p>Lisez le dépliant.</p><div class=\"info\"><b>Format TEF.</b> Flyers like this one come early in the reading test. Read the question, then find its key word in the flyer.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">un dépliant</span> = a flyer, <span class=\"fr\">bienvenue</span> = welcome (Lesson 2), <span class=\"fr\">gratuit</span> = free (Lesson 3), <span class=\"fr\">ouvert</span> = open.</div><div class=\"reading\"><p><b>Bienvenue à Granby !</b></p><p><span class=\"fr\">La mairie est dans le centre, à côté de la poste.</span></p><p><span class=\"fr\">Le grand marché est ouvert le samedi, en face de la gare.</span></p><p><span class=\"fr\">Au centre sportif : piscine et cours de tennis. Le cours pour les enfants est gratuit.</span></p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Read the <b>question</b> first.</li><li>Find its key word in the text: a place, a day, <i>fermé</i> or <i>ouvert</i>.</li><li>Read only that sentence again, then choose. You don't need to understand every word.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Look at the <b>type</b> of document (flyer, notice, ad): it tells you what it is for.</li><li>Read the question, find its key word in the document (a place, a day), read that sentence again.</li><li>Watch the small words <i>à côté de, en face de</i>: they decide the answer.</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "Le samedi, la bibliothèque est…", o: ["fermée", "ouverte", "à côté du parc"], a: 0, exp: "<span class='fr'>Le samedi, la bibliothèque est fermée.</span>" },
      { t: "mc", kid: "d2", exam: "tcf", topic: "reading", q: "Le samedi, la poste est…", o: ["fermée", "ouverte"], a: 1, exp: "<span class='fr'>La poste est ouverte le samedi.</span>" },
      { t: "mc", kid: "d3", exam: "tcf", topic: "reading", q: "Le marché est maintenant…", o: ["à côté de la mairie", "en face de la mairie", "à côté du parc"], a: 0, exp: "<span class='fr'>Le marché est maintenant à côté de la mairie, en face du parc.</span>" },
      { t: "mc", kid: "d4", exam: "tcf", topic: "reading", q: "Le dimanche, la piscine est fermée pour…", o: ["les enfants", "les habitants", "les professeurs"], a: 0, exp: "<span class='fr'>La piscine … est fermée pour les enfants le dimanche.</span>" },
      { t: "mc", kid: "e1", exam: "tef", topic: "reading", q: "La mairie est…", o: ["à côté de la poste", "en face de la gare", "au centre sportif"], a: 0, exp: "<span class='fr'>La mairie est dans le centre, à côté de la poste.</span>" },
      { t: "mc", kid: "e2", exam: "tef", topic: "reading", q: "Le marché est ouvert…", o: ["le samedi", "le dimanche", "le soir"], a: 0, exp: "<span class='fr'>Le grand marché est ouvert le samedi.</span>" },
      { t: "mc", kid: "e3", exam: "tef", topic: "reading", q: "Le marché est en face…", o: ["de la gare", "de la poste", "du centre sportif"], a: 0, exp: "<span class='fr'>… en face de la gare.</span>" },
      { t: "mc", kid: "e4", exam: "tef", topic: "reading", q: "Qu'est-ce qui est gratuit ?", o: ["la piscine", "le cours pour les enfants", "le marché"], a: 1, exp: "<span class='fr'>Le cours pour les enfants est gratuit.</span> gratuit = free." }
    ]
  },
  /* ===================== STAGE 8: FINAL CHALLENGE ===================== */
  {
    id: "s8", part: 2, minutes: 10, title: "Défi final",
    blocks: [
      { t: "teach", html: `<p>Everything from today, mixed with earlier lessons. Try without hints.</p>` },
      { t: "mc", topic: "a_art", q: "Trouvez l'erreur : <i>Je suis à le cinéma.</i>", o: ["Je suis au cinéma.", "Je suis à la cinéma.", "Je suis aux cinéma."], a: 0, exp: "à + le = <span class='fr'>au</span>: <span class='fr'>Je suis au cinéma.</span>" },
      { t: "mc", topic: "de_art", q: "Trouvez l'erreur : <i>J'habite près de les magasins.</i>", o: ["J'habite près des magasins.", "J'habite près du magasins.", "J'habite près aux magasins."], a: 0, exp: "de + les = <span class='fr'>des</span>." },
      { t: "mc", topic: "de_art", q: "<span class='fr'>Il joue ___ tennis et ___ piano.</span>", o: ["au / du", "du / au", "au / au"], a: 0, exp: "Sport: à → <span class='fr'>au tennis</span>. Instrument: de → <span class='fr'>du piano</span>." },
      { t: "gaps", topic: "a_art", q: "Complétez :", text: "Le matin, je suis ___ bureau. Le midi, je déjeune ___ restaurant ___ côté de la poste.", a: [["au"], ["au"], ["à"]], hint: "à + le / à + le / à côté de", exp: "Gap 1: <span class='fr'>au bureau</span>. Gap 2: <span class='fr'>au restaurant</span>. Gap 3: <span class='fr'>à côté de</span> la poste." },
      { t: "type", topic: "directions", q: "Traduisez : <b>Excuse me, where is the town hall?</b>", a: ["Excusez-moi, où est la mairie ?"], alt: ["Excusez-moi, où est la mairie, s'il vous plaît ?"], hint: "la mairie", exp: "<span class='fr'>Excusez-moi, où est la mairie ?</span>" },
      { t: "type", topic: "de_art", q: "Traduisez : <b>The bakery is opposite the station.</b>", a: ["La boulangerie est en face de la gare."], hint: "en face de la …", exp: "<span class='fr'>La boulangerie est en face de la gare.</span>" },
      { t: "type", topic: "a_art", q: "Traduisez : <b>My children are at the swimming pool.</b>", a: ["Mes enfants sont à la piscine."], hint: "à la", exp: "<span class='fr'>Mes enfants sont à la piscine.</span>" },
      { t: "mc", topic: "places", q: "<span class='fr'>Il y a ___ boulangerie à côté ___ parc.</span>", o: ["une / du", "la / de le", "une / de la"], a: 0, exp: "New thing: <span class='fr'>une boulangerie</span> (Lesson 6). parc is masculine: <span class='fr'>à côté du parc</span>." },
      { t: "order", topic: "directions", q: "Construisez : <b>It's straight ahead, next to the bank.</b>", w: ["C'est", "tout", "droit,", "à", "côté", "de", "la", "banque."], exp: "<span class='fr'>C'est tout droit, à côté de la banque.</span>" }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 40, homework: true, title: "Travail supplémentaire",
    exam: "Do it today or tomorrow. Say every answer out loud, even the written ones.",
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b><br><b>Mots actifs</b> (learn them to use when you speak and write): <span class=\"fr\">la poste</span>, <span class=\"fr\">la gare</span>, <span class=\"fr\">la mairie</span>, <span class=\"fr\">le marché</span>, <span class=\"fr\">le cinéma</span>, <span class=\"fr\">la boulangerie</span>, <span class=\"fr\">la piscine</span>, <span class=\"fr\">le centre sportif</span>, <span class=\"fr\">au</span>, <span class=\"fr\">à la</span>, <span class=\"fr\">aux</span>, <span class=\"fr\">près de</span>, <span class=\"fr\">loin de</span>, <span class=\"fr\">à côté de</span>, <span class=\"fr\">en face de</span>, <span class=\"fr\">à gauche</span>, <span class=\"fr\">à droite</span>, <span class=\"fr\">tout droit</span>, <span class=\"fr\">Excusez-moi, où est … ?</span>, <span class=\"fr\">jouer</span><br><b>Mots à reconnaître</b> (understand them when you read and listen; you do not need to use them yet): <span class=\"fr\">une lettre</span>, <span class=\"fr\">un colis</span>, <span class=\"fr\">le pain</span>, <span class=\"fr\">une baguette</span>, <span class=\"fr\">les habitants</span>, <span class=\"fr\">ouvert</span>, <span class=\"fr\">un dépliant</span>, <span class=\"fr\">un parking</span>, <span class=\"fr\">le dimanche</span></div>" },
      { t: "teach", html: `
<p>Your extra work, about 40 minutes:</p>
<ol><li><b>Drills</b> (12 questions).</li><li><b>Writing:</b> a message about your neighbourhood.</li><li><b>Speaking:</b> two exam questions, recorded.</li><li><b>Quick answers out loud.</b></li></ol>
<h4>Part 1: drills</h4>`},
      { t: "mc", topic: "a_art", q: "<span class='fr'>Nous sommes ___ marché.</span>", o: ["au", "à la", "aux"], a: 0, exp: "marché is masculine: <span class='fr'>au marché</span>." },
      { t: "mc", topic: "a_art", q: "<span class='fr'>Elle est ___ toilettes.</span>", o: ["au", "aux", "à la"], a: 1, exp: "les toilettes is plural: <span class='fr'>aux toilettes</span>." },
      { t: "mc", topic: "de_art", q: "<span class='fr'>la porte ___ appartement</span>", o: ["du", "de l'", "de la"], a: 1, exp: "Before a vowel: <span class='fr'>de l'appartement</span>." },
      { t: "type", topic: "a_art", q: "Écrivez avec à : <b>la bibliothèque</b>", a: ["à la bibliothèque"], hint: "à + la", exp: "<span class='fr'>à la bibliothèque</span>" },
      { t: "type", topic: "a_art", q: "Écrivez avec à : <b>le centre sportif</b>", a: ["au centre sportif"], hint: "à + le", exp: "<span class='fr'>au centre sportif</span>" },
      { t: "type", topic: "de_art", q: "Écrivez avec en face de : <b>le marché</b>", a: ["en face du marché"], hint: "de + le", exp: "<span class='fr'>en face du marché</span>" },
      { t: "type", topic: "de_art", q: "Écrivez avec près de : <b>les écoles</b>", a: ["près des écoles"], hint: "de + les", exp: "<span class='fr'>près des écoles</span>" },
      { t: "gaps", topic: "de_art", q: "Complétez :", text: "La pharmacie est à côté ___ banque et en face ___ supermarché.", a: [["de la"], ["du"]], hint: "banque / supermarché", exp: "Gap 1: feminine: <span class='fr'>de la banque</span>. Gap 2: masculine: <span class='fr'>du supermarché</span>." },
      { t: "gaps", topic: "a_art", q: "Complétez :", text: "Mon fils joue ___ football et ma fille joue ___ guitare.", a: [["au"], ["de la"]], hint: "sport = à / instrument = de", exp: "Gap 1: a sport with à: <span class='fr'>au football</span>. Gap 2: an instrument with de: <span class='fr'>de la guitare</span>." },
      { t: "type", topic: "directions", q: "Traduisez : <b>It's on the left, next to the cinema.</b>", a: ["C'est à gauche, à côté du cinéma."], alt: ["C'est à gauche à côté du cinéma."], hint: "à côté de + le", exp: "<span class='fr'>C'est à gauche, à côté du cinéma.</span>" },
      { t: "type", topic: "a_art", q: "Traduisez : <b>I work at the town hall.</b>", a: ["Je travaille à la mairie."], hint: "à la", exp: "<span class='fr'>Je travaille à la mairie.</span>" },
      { t: "order", topic: "de_art", q: "Construisez : <b>We live far from the station.</b>", w: ["Nous", "habitons", "loin", "de", "la", "gare."], exp: "<span class='fr'>Nous habitons loin de la gare.</span>" },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1 (écrit).</b><ol style=\"margin:4px 0\"><li>Start with <span class=\"fr\">Bonjour</span> + the name (to a friend: <span class=\"fr\">Salut</span>).</li><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>End with <span class=\"fr\">Au revoir,</span> + your name.</li><li>Check: au / du, verb endings, accents, then count the words.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF (écrit).</b><ol style=\"margin:4px 0\"><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>Use short, correct sentences: the examiner counts mistakes, not long words.</li><li>Check: au / du, verb endings, accents, then count the words.</li></ol></div>" } },
      { t: "teach", kid: "wg0", html: "<h4>Étape 1 : écrit guidé</h4><div class=\"info\"><b>Writing in three steps.</b> 1. Guided: complete a model text with the word bank. 2. Alone: write your own text for the same task, with no help (the model stays hidden). 3. Check: press <b>Vérifier mon texte</b>, correct what it shows, then compare with the model.</div>" },
      { t: "gaps", kid: "wg", q: "Complétez le modèle avec la banque de mots : <b>à la · au · de · de la · du · près</b>", text: "Salut Ana ! J'habite à Brossard, ___ du métro. Mon appartement est en face ___ parc et à côté ___ boulangerie. Je travaille ___ poste. Le samedi, je joue ___ tennis. Il n'y a pas ___ cinéma.", a: [["près"], ["du"], ["de la"], ["à la"], ["au"], ["de"]], hint: "à la · au · de · de la · du · près", exp: "Gap 1: <span class=\"fr\">près</span> (près du métro = near the subway). Gap 2: <span class=\"fr\">du</span> (en face de + le parc). Gap 3: <span class=\"fr\">de la</span> (à côté de + la boulangerie). Gap 4: <span class=\"fr\">à la</span> (à + la poste). Gap 5: <span class=\"fr\">au</span> (a sport: à + le tennis). Gap 6: <span class=\"fr\">de</span> (after il n'y a pas: de)." },
      { t: "write", id: "w1", title: "Étape 2, seul : Un message sur votre quartier",
        prompt: { tcf: "<b>Préparation à la tâche 1 du TCF.</b> This is writing practice, not yet the full exam format (the exam asks 60 to 120 words). In the exam, Task 1 is a short message to a friend, a neighbour or a colleague, where you describe or give information. Write a message of <b>60 to 80 words</b> to a friend about your neighbourhood: where you live, what is near your home, where you work or study, and one thing there is not. Use only French from Lessons 1 to 7.", tef: "<b>Préparation à la section A du TEF.</b> This is writing practice, not the TEF format (the exam asks at least 80 words). In the exam you continue a short news article; that needs the past tense, which comes later in Level 1. Here you train the base of every TEF text: short, correct sentences. Write <b>60 to 80 words</b> to a friend about your neighbourhood: where you live, what is near your home, where you work or study, and one thing there is not. Use only French from Lessons 1 to 7." },
        checklist: ["A greeting (Salut / Bonjour + name)", "Where you live (j'habite à …)", "Two places with près de / à côté de / en face de (du / de la / des)", "Where you work or study with au / à la / à l'", "One negative (il n'y a pas de …)"],
        checks: [
          function(t){ return /(^| )(salut|bonjour|coucou) /.test(t); },
          function(t){ return / (j'habite|nous habitons) /.test(t); },
          function(t){ return ((t.match(/ (près|loin|à côté|en face) (du|de la|de l'|des|de) /g)||[]).length >= 2); },
          function(t){ return / (travaille|travaillons|étudie|étudions|suis) (au|à la|à l') /.test(t); },
          function(t){ return / (n'y a pas|ne [a-zà-ÿ']+ pas|n'[a-zà-ÿ]+ pas) (de|d')/.test(t); }
        ],
        min: 60, max: 80,
        model: "Salut Ana ! J'habite à Brossard, près du métro. Mon appartement est petit, mais il est très calme. Il est en face du parc et à côté de la boulangerie. J'adore le pain de la boulangerie ! Je travaille à la poste, près de la mairie. Le samedi, je joue au tennis au centre sportif. Il n'y a pas de cinéma dans le quartier, mais il y a un grand marché. Au revoir, Karim" },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: quick answers out loud</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : tout ensemble", items: [
        { cue: "I'm at the bakery.", fr: "Je suis à la boulangerie." },
        { cue: "She works at the hospital.", fr: "Elle travaille à l'hôpital." },
        { cue: "I live near the market.", fr: "J'habite près du marché." },
        { cue: "The bank is opposite the station.", fr: "La banque est en face de la gare." },
        { cue: "Excuse me, where is the subway?", fr: "Excusez-moi, où est le métro ?" },
        { cue: "It's on the right.", fr: "C'est à droite." },
        { cue: "I play the piano.", fr: "Je joue du piano." } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 25,
      how: "Press <b>Écouter</b>, then <b>Enregistrer</b> and answer with the truth about you, in full sentences.",
      questions: [
        { q: "Vous habitez dans quelle ville ?", en: "Which city do you live in?", model: "J'habite à Calgary." },
        { q: "C'est une grande ville ?", en: "Is it a big city? (une grande / petite ville)", model: "Oui, c'est une grande ville." },
        { q: "Qu'est-ce qu'il y a près de votre logement ?", en: "What is near your home? (un logement = a home, Lesson 6)", model: "Il y a un parc et une boulangerie près de mon appartement." },
        { q: "Vous travaillez où ?", en: "Where do you work? (au / à la / à l' …)", model: "Je travaille à la banque." }
      ],
      check: "au / à la / à l' after travailler? Full sentences? Record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : répondez à 3 questions",
      seconds: 40,
      questions: [
        { q: "Vous habitez où ?", en: "Where do you live?", model: "J'habite à Moncton. C'est une petite ville, mais elle est très jolie." },
        { q: "Parlez-moi de votre ville.", en: "Tell me about your town.", model: "Il y a une gare, un grand parc et des restaurants. Le week-end, il y a un marché." },
        { q: "Et votre quartier ?", en: "And your neighbourhood?", model: "J'habite près du centre, en face de la mairie. Il y a une boulangerie à côté de mon appartement." }
      ],
      check: "Two sentences per answer? du / de la after près de, en face de, à côté de?"
    },
      tef: {
      title: "Simulation d'examen : posez la bonne question",
      seconds: 20,
      questions: [
        { q: "Le centre sportif est à côté de la gare.", en: "You phone Madame Costa about the sports centre. This is her answer. Start politely and ask the question that gets it.", model: "Bonjour madame, je vous appelle pour le centre sportif. Le centre sportif est où ?" },
        { q: "Oui, la piscine est très grande.", en: "This is her answer. Ask the question that gets it.", model: "La piscine est grande ?" },
        { q: "Oui, il y a des cours pour les enfants.", en: "This is her answer. Ask the question that gets it.", model: "Il y a des cours pour les enfants ?" },
        { q: "Non, ce n'est pas loin du centre.", en: "This is her answer. Ask the question that gets it.", model: "C'est loin du centre ?" }
      ],
      check: "A polite start? du / de la after près de and loin de? Voice going up?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 1 minute chacune",
      seconds: 60,
      questions: [
        { q: "Parlez-moi de votre ville.", en: "Tell me about your town.", model: "J'habite à Moncton. C'est une petite ville, mais elle est très jolie. Il y a une gare, un grand parc et des restaurants. J'habite près du centre." },
        { q: "Qu'est-ce qu'il y a près de votre logement ?", en: "What is near your home?", model: "Près de mon appartement, il y a une boulangerie et une pharmacie. La pharmacie est en face du parc. Il n'y a pas de cinéma, mais il y a un grand marché." }
      ],
      check: "Speak for the full minute. Listen back: clear /dy/ in du and /de/ in des?"
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  sounds: { label: "Les sons : au, aux, du, des", rule: "au and aux: /o/ (aux links with /z/ before a vowel). du /dy/ with round lips, des /de/ with a small smile.", items: [
    { t: "mc", q: "Listen: <button class='play' data-say='près du parc'>Écouter</button>", o: ["du", "des"], a: 0, exp: "<span class='ipa'>/dy/</span>: <span class='fr'>près du parc</span>." },
    { t: "mc", q: "Listen: <button class='play' data-say='près des écoles'>Écouter</button>", o: ["du", "des"], a: 1, exp: "<span class='ipa'>/de.z/</span>: <span class='fr'>près des écoles</span>." },
    { t: "mc", q: "<span class='fr'>aux enfants</span>: you hear…", o: ["/o.zɑ̃.fɑ̃/", "/o.ɑ̃.fɑ̃/"], a: 0, exp: "aux links with /z/ before a vowel." },
    { t: "mc", q: "<span class='fr'>au parc</span> starts with…", o: ["/o/", "/a.y/"], a: 0, exp: "au = <span class='ipa'>/o/</span>." } ] },
  places: { label: "Les lieux en ville", rule: "la poste, la gare, la mairie, la boulangerie, la piscine (feminine); le marché, le cinéma, le centre sportif, le métro, le bureau (masculine).", items: [
    { t: "mc", q: "a bakery", o: ["une boulangerie", "une bibliothèque"], a: 0, exp: "<span class='fr'>une boulangerie</span>" },
    { t: "mc", q: "<span class='fr'>___ gare</span>", o: ["le", "la"], a: 1, exp: "<span class='fr'>la gare</span>" },
    { t: "type", q: "Écrivez en français : <b>the town hall</b>", a: ["la mairie"], hint: "la m…", exp: "<span class='fr'>la mairie</span>" },
    { t: "type", q: "Écrivez en français : <b>the post office</b>", a: ["la poste"], hint: "feminine", exp: "<span class='fr'>la poste</span>" } ] },
  a_art: { label: "au, à la, à l', aux", rule: "à + le = au, à + les = aux; à la and à l' do not change. A city: à alone. A sport: jouer à (au tennis).", items: [
    { t: "mc", q: "<span class='fr'>Je suis ___ parc.</span>", o: ["au", "à le", "à la"], a: 0, exp: "<span class='fr'>au parc</span>" },
    { t: "mc", q: "<span class='fr'>Il travaille ___ hôpital.</span>", o: ["au", "à l'", "à la"], a: 1, exp: "<span class='fr'>à l'hôpital</span>" },
    { t: "type", q: "Traduisez : <b>We are at the shops.</b>", a: ["Nous sommes aux magasins."], hint: "à + les", exp: "<span class='fr'>Nous sommes aux magasins.</span>" },
    { t: "type", q: "Traduisez : <b>I play football.</b>", a: ["Je joue au football."], alt: ["Je joue au foot."], hint: "au", exp: "<span class='fr'>Je joue au football.</span>" } ] },
  de_art: { label: "du, de la, de l', des", rule: "de + le = du, de + les = des; de la and de l' do not change. près de, loin de, à côté de, en face de. An instrument: jouer de (du piano).", items: [
    { t: "mc", q: "<span class='fr'>J'habite près ___ gare.</span>", o: ["du", "de la", "des"], a: 1, exp: "<span class='fr'>près de la gare</span>" },
    { t: "mc", q: "<span class='fr'>en face ___ cinéma</span>", o: ["du", "de le", "de la"], a: 0, exp: "<span class='fr'>en face du cinéma</span>" },
    { t: "type", q: "Traduisez : <b>next to the shops</b>", a: ["à côté des magasins"], hint: "de + les", exp: "<span class='fr'>à côté des magasins</span>" },
    { t: "type", q: "Traduisez : <b>She plays the piano.</b>", a: ["Elle joue du piano."], hint: "de + le", exp: "<span class='fr'>Elle joue du piano.</span>" } ] },
  directions: { label: "Demander son chemin", rule: "Excusez-moi, où est la poste, s'il vous plaît ? C'est à gauche / à droite / tout droit. C'est loin ? C'est près d'ici ?", items: [
    { t: "mc", q: "<span class='fr'>à gauche</span>", o: ["on the left", "on the right"], a: 0, exp: "<span class='fr'>à gauche</span> = on the left." },
    { t: "mc", q: "straight ahead", o: ["tout droit", "à droite"], a: 0, exp: "<span class='fr'>tout droit</span>" },
    { t: "type", q: "Demandez : <b>Excuse me, where is the station?</b>", a: ["Excusez-moi, où est la gare ?"], alt: ["Excusez-moi, où est la gare, s'il vous plaît ?"], hint: "Excusez-moi, où est …", exp: "<span class='fr'>Excusez-moi, où est la gare ?</span>" },
    { t: "type", q: "Traduisez : <b>Is it far?</b>", a: ["C'est loin ?"], alt: ["Est-ce que c'est loin ?"], hint: "voice going up", exp: "<span class='fr'>C'est loin ?</span>" } ] }
};

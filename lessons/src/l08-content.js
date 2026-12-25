/* LinguaSolo – Lesson 8 content: possessives (mon, ton, son…) and demonstratives (ce, cet, cette, ces); belongings, clothes, colours
   (Grammaire progressive débutant, chapters 14 and 15). Roadmap v4, row 8.
   Markup helpers: <span class="fr">…</span> = French with a sound icon; <button class="play" data-say="…"> = audio without text. */
const LESSON = {
  id: "tcf-s1-l08",
  course: "French & Exam TCF Canada / TEF Canada",
  number: 8,
  total: 100,
  title: "Mes affaires : mon, ton, son, ce, cette, ces",
  subtitle: "Whose it is (mon, ton, son, notre, votre, leur), this and these (ce, cet, cette, ces), your things, clothes and colours",
  short: { s7d: { tcf: "Documents TCF", tef: "Documents TEF" }, s0: "Échauffement", s1: "Les sons", s2: "Mon, ton, son", s3: "Notre, votre, leur", s4: "Ce, cette, ces", s5: "Écoute", s6: "TCF tâche 1", s6e: "TEF préparation A", s7: "Lecture", s8: "Défi final", hw: "Travail supplémentaire" },
  canSay: [
    "Say whose it is: <span class='fr'>C'est mon sac. C'est sa veste. Ce sont leurs clés.</span>",
    "Point at things: <span class='fr'>J'aime cette robe et ces chaussures.</span>",
    "Describe clothes with colours: <span class='fr'>Je porte un pantalon noir et une chemise blanche.</span>",
    "Describe a lost object: <span class='fr'>Je cherche mon sac. Il est noir et petit.</span>",
    "Ask about things for sale: <span class='fr'>Il y a des vêtements pour enfants ?</span>"
  ],
  introHtml: { tcf: "<div class='info'>Lesson 8 is about your things. You learn to say <b>whose</b> something is (my, your, his, her, our, their) and to point at things (<b>this, these</b>). You use them with clothes, colours and everyday objects.<br><br>First a warm-up on Lesson 7, then one rule at a time with drills, speaking out loud after each rule, a dialogue in a clothes shop, and a TCF Task 1 practice about your things and your style. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>",
    tef: "<div class='info'>Lesson 8 is about your things. You learn to say <b>whose</b> something is (my, your, his, her, our, their) and to point at things (<b>this, these</b>). You use them with clothes, colours and everyday objects.<br><br>First a warm-up on Lesson 7, then one rule at a time with drills, speaking out loud after each rule, a dialogue in a clothes shop, and a TEF Section A preparation: you phone about a second-hand sale. The lesson takes about <b>90 minutes</b>, plus your <b>extra work</b>.</div>" },
  aboutHtml: { tcf: "<h3>Why this matters for the TCF</h3><p>Possessives are in every Task 1 answer: <span class='fr'>ma famille, mon travail, mes enfants</span>. The classic mistake is <i>sa mari</i> for <span class='fr'>son mari</span>. In the reading test, lost-and-found messages and shop dialogues are common short documents.</p>",
    tef: "<h3>Why this matters for the TEF</h3><p>Second-hand sales and lost objects are typical everyday documents in the TEF. In Section A you ask about things for sale: <span class='fr'>Ces vêtements sont pour enfants ?</span> Possessives and ce / cette / ces make your questions precise.</p>" },
  breakHtml: "<div class='info'>Half-time check. Four questions about your things. Record, listen to yourself, compare with the model, then <b>record a second time</b>.</div>",
  nextLesson: "Leçon 9 (décrire quelqu'un : il a les yeux bleus)",
  videos: {},
  stages: [
  /* ===================== WARM-UP: LESSON 7 ===================== */
  {
    id: "s0", part: 1, minutes: 7, title: "Échauffement : rappel de la leçon 7",
    exam: "A few minutes on the last lesson first: places and au / du come back in today's dialogues.",
    blocks: [
      { t: "teach", html: `<div class="info">A quick warm-up on Lesson 7. Answer fast, and say every answer out loud.</div>
<div class="rule">à + le = <span class="fr">au</span>, à + les = <span class="fr">aux</span>: <span class="fr">Je suis au parc. Elle travaille à la poste.</span><br>
de + le = <span class="fr">du</span>, de + les = <span class="fr">des</span>: <span class="fr">J'habite près du marché, en face de la gare.</span><br>
Directions: <span class="fr">C'est à gauche, à droite, tout droit.</span></div>`},
      { t: "mc", q: "<span class='fr'>Je déjeune ___ restaurant.</span>", o: ["au", "à la", "du"], a: 0, exp: "à + le = <span class='fr'>au restaurant</span>." },
      { t: "mc", q: "<span class='fr'>La poste est à côté ___ mairie.</span>", o: ["du", "de la", "des"], a: 1, exp: "mairie is feminine: <span class='fr'>de la mairie</span>." },
      { t: "type", q: "Traduisez : <b>I live near the park.</b>", a: ["J'habite près du parc."], hint: "de + le", exp: "<span class='fr'>J'habite près du parc.</span>" },
      { t: "type", q: "Traduisez : <b>It's on the left.</b>", a: ["C'est à gauche."], hint: "à gauche", exp: "<span class='fr'>C'est à gauche.</span>" },
      { t: "oral", kid: "w", mode: "cue", title: "Dites-le en français", items: [
        { cue: "I'm at the station.", fr: "Je suis à la gare." },
        { cue: "She works at the hospital.", fr: "Elle travaille à l'hôpital." },
        { cue: "The bank is opposite the market.", fr: "La banque est en face du marché." },
        { cue: "Excuse me, where is the post office?", fr: "Excusez-moi, où est la poste ?" },
        { cue: "I play tennis.", fr: "Je joue au tennis." } ] }
    ]
  },
  /* ===================== STAGE 1: SOUNDS ===================== */
  {
    id: "s1", part: 1, minutes: 10, title: "Les sons : ce et ces, son et sa",
    exam: "In the listening test, <span class='fr'>ce</span> and <span class='fr'>ces</span> tell you if there is one thing or several. The only difference is <span class='ipa'>/sə/</span> or <span class='ipa'>/se/</span>.",
    blocks: [
      { t: "teach", topic: "sounds", html: `
<h4>Small words, one sound each</h4>
<div class="rule"><table><tr><th>Word</th><th>Sound</th><th>Example</th></tr>
<tr><td><span class="fr">ce</span></td><td><span class="ipa">/sə/</span></td><td><span class="fr">ce sac</span></td></tr>
<tr><td><span class="fr">ces</span></td><td><span class="ipa">/se/</span></td><td><span class="fr">ces sacs</span></td></tr>
<tr><td><span class="fr">cette</span>, <span class="fr">cet</span></td><td><span class="ipa">/sɛt/</span></td><td><span class="fr">cette robe</span>, <span class="fr">cet ami</span></td></tr>
<tr><td><span class="fr">son</span></td><td><span class="ipa">/sɔ̃/</span></td><td><span class="fr">son pull</span></td></tr>
<tr><td><span class="fr">sa</span></td><td><span class="ipa">/sa/</span></td><td><span class="fr">sa veste</span></td></tr>
<tr><td><span class="fr">ses</span></td><td><span class="ipa">/se/</span></td><td><span class="fr">ses clés</span></td></tr></table></div>
<div class="rule"><b>Links before a vowel:</b> <span class="fr">mon ami</span> <span class="ipa">/mɔ̃.na.mi/</span>, <span class="fr">ses amis</span> <span class="ipa">/se.za.mi/</span>, <span class="fr">ces enfants</span> <span class="ipa">/se.zɑ̃.fɑ̃/</span>.</div>
<div class="tip"><span class="fr">ces</span> and <span class="fr">ses</span> sound the same <span class="ipa">/se/</span>. The meaning tells you which one: these, or his / her.</div>`},
      { t: "mc", q: "Listen: <button class='play' data-say='ces chaussures'>Écouter</button> One thing or several?", o: ["one", "several"], a: 1, exp: "<span class='ipa'>/se/</span>: <span class='fr'>ces chaussures</span>, plural." },
      { t: "mc", q: "Listen: <button class='play' data-say='ce pull'>Écouter</button> Which word do you hear?", o: ["ce", "ces"], a: 0, exp: "<span class='ipa'>/sə/</span>: <span class='fr'>ce pull</span>." },
      { t: "mc", q: "Listen: <button class='play' data-say='son manteau'>Écouter</button> Which word do you hear?", o: ["son", "sa", "ses"], a: 0, exp: "<span class='ipa'>/sɔ̃/</span>, a nasal sound: <span class='fr'>son manteau</span>." },
      { t: "mc", q: "In <span class='fr'>mon ami</span>, you hear…", o: ["/mɔ̃.a.mi/", "/mɔ̃.na.mi/"], a: 1, exp: "The n links: <span class='ipa'>/mɔ̃.na.mi/</span>." },
      { t: "oral", kid: "o1", mode: "repeat", title: "Répétez les petits mots", items: [
        { fr: "ce sac, ces sacs", en: "this bag, these bags" },
        { fr: "cette robe, cet ami", en: "this dress, this friend" },
        { fr: "son pull, sa veste, ses clés", en: "his or her sweater, jacket, keys" },
        { fr: "mon ami, ses amis", en: "my friend, his or her friends" },
        { fr: "J'aime ces chaussures.", en: "I like these shoes." } ] }
    ]
  },
  /* ===================== STAGE 2: MON, TON, SON ===================== */
  {
    id: "s2", part: 1, minutes: 17, title: "Mon, ton, son : mes affaires, tes affaires",
    exam: "<span class='fr'>Son mari, sa femme, ses enfants</span>: Task 1 is full of possessives. Examiners notice at once when <i>sa mari</i> comes out.",
    blocks: [
      { t: "teach", topic: "things", html: `
<h4>Your things and your clothes</h4>
<table><tr><th>Things (les affaires)</th><th>Clothes (les vêtements)</th></tr>
<tr><td><span class="fr">un sac</span> (a bag)</td><td><span class="fr">un pantalon</span> (trousers)</td></tr>
<tr><td><span class="fr">un téléphone</span> (a phone)</td><td><span class="fr">une chemise</span> (a shirt)</td></tr>
<tr><td><span class="fr">une montre</span> (a watch)</td><td><span class="fr">une robe</span> (a dress)</td></tr>
<tr><td><span class="fr">des lunettes</span> (glasses)</td><td><span class="fr">une veste</span> (a jacket)</td></tr>
<tr><td><span class="fr">un parapluie</span> (an umbrella)</td><td><span class="fr">un pull</span> (a sweater)</td></tr>
<tr><td><span class="fr">des clés</span> (keys, Lesson 5)</td><td><span class="fr">un manteau</span> (a coat)</td></tr>
<tr><td><span class="fr">un portefeuille</span> (a wallet)</td><td><span class="fr">des chaussures</span> (shoes)</td></tr></table>
<p>New verb, like parler: <span class="fr">porter</span> (to wear): <span class="fr">Je porte une veste.</span></p>`},
      { t: "mc", topic: "things", q: "<span class='fr'>un parapluie</span> is…", o: ["an umbrella", "a wallet", "a watch"], a: 0, exp: "<span class='fr'>un parapluie</span> = an umbrella." },
      { t: "mc", topic: "things", q: "Shoes:", o: ["des chemises", "des chaussures", "des lunettes"], a: 1, exp: "<span class='fr'>des chaussures</span> = shoes. des chemises = shirts, des lunettes = glasses." },
      { t: "teach", topic: "poss1", html: `
<h4>my, your, his / her</h4>
<div class="rule">You know <span class="fr">mon, ma, mes</span> (Lesson 2). The others work the same way:<br>
<table><tr><th></th><th>masculine</th><th>feminine</th><th>plural</th></tr>
<tr><td>my</td><td><span class="fr">mon sac</span></td><td><span class="fr">ma montre</span></td><td><span class="fr">mes clés</span></td></tr>
<tr><td>your (tu)</td><td><span class="fr">ton sac</span></td><td><span class="fr">ta montre</span></td><td><span class="fr">tes clés</span></td></tr>
<tr><td>his or her</td><td><span class="fr">son sac</span></td><td><span class="fr">sa montre</span></td><td><span class="fr">ses clés</span></td></tr></table></div>
<div class="rule"><b>The big rule:</b> son / sa / ses agree with the <b>thing</b>, not with the person.<br>
<span class="fr">son sac</span> = his bag <b>or</b> her bag (sac is masculine). <span class="fr">sa montre</span> = his watch <b>or</b> her watch (montre is feminine).<br>
<span class="fr">Paul cherche sa veste.</span> (Paul is a man, but veste is feminine.) <span class="fr">Marie porte son manteau.</span></div>
<div class="rule"><b>Before a vowel</b>, ma / ta / sa become <b>mon / ton / son</b>: <span class="fr">mon amie</span>, <span class="fr">ton école</span>, <span class="fr">son adresse</span> (address).</div>
<div class="mistake">✗ <i>sa mari</i> → ✓ <span class="fr">son mari</span> (mari is masculine). ✗ <i>ma amie</i> → ✓ <span class="fr">mon amie</span></div>`},
      { t: "mc", topic: "poss1", q: "<span class='fr'>Tu as ___ téléphone ?</span>", o: ["ton", "ta", "tes"], a: 0, exp: "téléphone is masculine: <span class='fr'>ton téléphone</span>." },
      { t: "mc", topic: "poss1", q: "<span class='fr'>Karim cherche ___ montre.</span>", o: ["son", "sa", "ses"], a: 1, exp: "montre is feminine: <span class='fr'>sa montre</span>, even if Karim is a man." },
      { t: "mc", topic: "poss1", q: "<span class='fr'>Lina porte ___ manteau.</span>", o: ["son", "sa", "ses"], a: 0, exp: "manteau is masculine: <span class='fr'>son manteau</span>, even if Lina is a woman." },
      { t: "mc", topic: "poss1", q: "<span class='fr'>C'est ___ amie Sara.</span> (my)", o: ["ma", "mon", "mes"], a: 1, exp: "Before a vowel: <span class='fr'>mon amie</span>." },
      { t: "type", topic: "poss1", q: "Écrivez avec <b>his / her</b> : <b>clés</b>", a: ["ses clés"], hint: "plural", exp: "<span class='fr'>ses clés</span>" },
      { t: "type", topic: "poss1", q: "Écrivez avec <b>your (tu)</b> : <b>chemise</b>", a: ["ta chemise"], hint: "feminine", exp: "<span class='fr'>ta chemise</span>" },
      { t: "type", topic: "poss1", q: "Écrivez avec <b>my</b> : <b>école</b>", a: ["mon école"], hint: "vowel", exp: "<span class='fr'>mon école</span>: before a vowel, ma becomes mon." },
      { t: "gaps", topic: "poss1", q: "Complétez (his / her) :", text: "Anita cherche ___ sac, ___ lunettes et ___ veste.", a: [["son"], ["ses"], ["sa"]], hint: "sac / lunettes / veste", exp: "Gap 1: sac is masculine: <span class='fr'>son sac</span>. Gap 2: plural: <span class='fr'>ses lunettes</span>. Gap 3: veste is feminine: <span class='fr'>sa veste</span>." },
      { t: "type", topic: "poss1", q: "Traduisez : <b>Her husband is a doctor.</b>", a: ["Son mari est médecin."], hint: "mari is masculine", exp: "<span class='fr'>Son mari est médecin.</span> son because mari is masculine; no un after est + job." },
      { t: "type", topic: "poss1", q: "Traduisez : <b>I wear my coat.</b>", a: ["Je porte mon manteau."], hint: "porter", exp: "<span class='fr'>Je porte mon manteau.</span>" },
      { t: "order", topic: "poss1", q: "Construisez : <b>Do you have your keys?</b> (tu)", w: ["Tu", "as", "tes", "clés ?"], exp: "<span class='fr'>Tu as tes clés ?</span>" },
      { t: "oral", kid: "o2", mode: "cue", title: "Dites-le en français", items: [
        { cue: "my phone", fr: "mon téléphone" },
        { cue: "your (tu) watch", fr: "ta montre" },
        { cue: "his keys", fr: "ses clés" },
        { cue: "her coat", fr: "son manteau" },
        { cue: "Paul is looking for his jacket.", fr: "Paul cherche sa veste." },
        { cue: "my friend Sara", fr: "mon amie Sara" } ] }
    ]
  },
  /* ===================== STAGE 3: NOTRE, VOTRE, LEUR ===================== */
  {
    id: "s3", part: 1, minutes: 13, title: "Notre, votre, leur : nos affaires",
    exam: "<span class='fr'>Votre</span> is everywhere in exam questions: <span class='fr'>Parlez-moi de votre famille, de votre travail.</span> You answer with mon / ma / mes.",
    blocks: [
      { t: "teach", topic: "poss2", html: `
<h4>our, your (vous), their</h4>
<div class="rule">With nous, vous and ils / elles there are only <b>two forms</b>: one thing or several.<br>
<table><tr><th></th><th>one thing (m. or f.)</th><th>several</th></tr>
<tr><td>our</td><td><span class="fr">notre maison</span></td><td><span class="fr">nos enfants</span></td></tr>
<tr><td>your (vous)</td><td><span class="fr">votre sac</span></td><td><span class="fr">vos clés</span></td></tr>
<tr><td>their</td><td><span class="fr">leur voiture</span></td><td><span class="fr">leurs enfants</span></td></tr></table></div>
<div class="rule">Exam questions use <b>votre / vos</b>, and you answer with <b>mon / ma / mes</b>:<br>
<span class="fr">Comment s'appelle votre mari ?</span> → <span class="fr">Mon mari s'appelle Ali.</span><br>
<span class="fr">Vos enfants ont quel âge ?</span> → <span class="fr">Mes enfants ont six et neuf ans.</span></div>
<div class="tip">Links: <span class="fr">nos amis</span> <span class="ipa">/no.za.mi/</span>, <span class="fr">vos enfants</span> <span class="ipa">/vo.zɑ̃.fɑ̃/</span>, <span class="fr">leurs enfants</span> <span class="ipa">/lœʁ.zɑ̃.fɑ̃/</span>.</div>
<div class="mistake">✗ <i>leur enfants</i> → ✓ <span class="fr">leurs enfants</span> (plural needs the s). ✗ <i>Votre mari s'appelle Ali</i> when you speak about your own husband → ✓ <span class="fr">Mon mari s'appelle Ali.</span></div>`},
      { t: "mc", topic: "poss2", q: "<span class='fr'>Nous aimons ___ quartier.</span>", o: ["notre", "nos", "leur"], a: 0, exp: "One thing, our: <span class='fr'>notre quartier</span>." },
      { t: "mc", topic: "poss2", q: "<span class='fr'>Madame, ___ clés sont ici !</span>", o: ["votre", "vos", "ton"], a: 1, exp: "Plural, polite vous: <span class='fr'>vos clés</span>." },
      { t: "mc", topic: "poss2", q: "<span class='fr'>Mes voisins cherchent ___ chat.</span> (voisins = neighbours)", o: ["leur", "leurs", "son"], a: 0, exp: "One cat, their: <span class='fr'>leur chat</span>." },
      { t: "mc", topic: "poss2", q: "<span class='fr'>Comment s'appelle votre fille ?</span> Your answer:", o: ["Votre fille s'appelle Lina.", "Ma fille s'appelle Lina.", "Sa fille s'appelle Lina."], a: 1, exp: "You speak about your own daughter: <span class='fr'>Ma fille s'appelle Lina.</span>" },
      { t: "type", topic: "poss2", q: "Écrivez avec <b>our</b> : <b>enfants</b>", a: ["nos enfants"], hint: "plural", exp: "<span class='fr'>nos enfants</span>" },
      { t: "type", topic: "poss2", q: "Écrivez avec <b>their</b> : <b>appartement</b>", a: ["leur appartement"], hint: "one thing", exp: "<span class='fr'>leur appartement</span>" },
      { t: "gaps", topic: "poss2", q: "Complétez :", text: "Nous habitons à Laval avec ___ enfants. ___ maison est petite.", a: [["nos"], ["Notre"]], hint: "our + plural / our + one thing", exp: "Gap 1: plural: <span class='fr'>nos enfants</span>. Gap 2: one thing: <span class='fr'>Notre maison</span>." },
      { t: "type", topic: "poss2", q: "Traduisez : <b>Their children are at school.</b>", a: ["Leurs enfants sont à l'école."], hint: "leurs + plural", exp: "<span class='fr'>Leurs enfants sont à l'école.</span>" },
      { t: "type", topic: "poss2", q: "Répondez : <span class='fr'>Votre mari travaille où ?</span> (he works at the bank)", a: ["Mon mari travaille à la banque."], hint: "mon mari …", exp: "<span class='fr'>Mon mari travaille à la banque.</span>" },
      { t: "order", topic: "poss2", q: "Construisez : <b>Is this your bag, madam?</b>", w: ["C'est", "votre", "sac,", "madame ?"], exp: "<span class='fr'>C'est votre sac, madame ?</span>" },
      { t: "oral", kid: "o3", mode: "cue", title: "Dites-le en français", items: [
        { cue: "our house", fr: "notre maison" },
        { cue: "your (vous) keys", fr: "vos clés" },
        { cue: "their children", fr: "leurs enfants" },
        { cue: "We love our neighbourhood.", fr: "Nous aimons notre quartier." },
        { cue: "Answer: My husband is called Ali.", fr: "Mon mari s'appelle Ali." },
        { cue: "Is this your bag, sir?", fr: "C'est votre sac, monsieur ?" } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mini-entretien : vos affaires", isBreak: true },
  /* ===================== STAGE 4: CE, CET, CETTE, CES + COLOURS ===================== */
  {
    id: "s4", part: 2, minutes: 16, title: "Ce, cet, cette, ces et les couleurs",
    exam: "In a shop, in a lost-and-found office, in a Section A call: <span class='fr'>ce manteau noir</span>, <span class='fr'>cette robe bleue</span>. The demonstrative and the colour together say exactly which thing.",
    blocks: [
      { t: "teach", topic: "dem", html: `
<h4>this, these: ce, cet, cette, ces</h4>
<div class="rule"><table><tr><th></th><th>this / that</th><th>Example</th></tr>
<tr><td>masculine</td><td><b>ce</b></td><td><span class="fr">ce pull</span></td></tr>
<tr><td>masculine + vowel or silent h</td><td><b>cet</b></td><td><span class="fr">cet ordinateur</span>, <span class="fr">cet hôtel</span></td></tr>
<tr><td>feminine</td><td><b>cette</b></td><td><span class="fr">cette robe</span></td></tr>
<tr><td>plural</td><td><b>ces</b></td><td><span class="fr">ces chaussures</span></td></tr></table>
<span class="fr">J'aime ce pull.</span> (I like this sweater.) <span class="fr">Cette veste est belle.</span></div>
<div class="mistake">✗ <i>ce ordinateur</i> → ✓ <span class="fr">cet ordinateur</span> ✗ <i>cette pull</i> → ✓ <span class="fr">ce pull</span></div>`},
      { t: "mc", topic: "dem", q: "<span class='fr'>J'aime ___ chemise.</span>", o: ["ce", "cet", "cette"], a: 2, exp: "chemise is feminine: <span class='fr'>cette chemise</span>." },
      { t: "mc", topic: "dem", q: "<span class='fr'>___ ordinateur est à mon frère ?</span>", o: ["Ce", "Cet", "Cette"], a: 1, exp: "Masculine before a vowel: <span class='fr'>Cet ordinateur</span>." },
      { t: "mc", topic: "dem", q: "<span class='fr'>___ lunettes sont belles.</span>", o: ["Ce", "Cette", "Ces"], a: 2, exp: "Plural: <span class='fr'>Ces lunettes</span>." },
      { t: "type", topic: "dem", q: "Écrivez avec ce, cet, cette ou ces : <b>manteau</b>", a: ["ce manteau"], hint: "masculine", exp: "<span class='fr'>ce manteau</span>" },
      { t: "type", topic: "dem", q: "Écrivez avec ce, cet, cette ou ces : <b>hôtel</b>", a: ["cet hôtel"], hint: "silent h", exp: "<span class='fr'>cet hôtel</span>" },
      { t: "teach", topic: "colours", html: `
<h4>Colours: after the noun, and they agree</h4>
<div class="rule">Colours come <b>after</b> the noun and agree like other adjectives (Lesson 3): add <b>-e</b> for feminine, <b>-s</b> for plural.<br>
<table><tr><th>masculine</th><th>feminine</th></tr>
<tr><td><span class="fr">noir</span> (black)</td><td><span class="fr">noire</span></td></tr>
<tr><td><span class="fr">bleu</span> (blue)</td><td><span class="fr">bleue</span></td></tr>
<tr><td><span class="fr">vert</span> (green)</td><td><span class="fr">verte</span></td></tr>
<tr><td><span class="fr">gris</span> (grey)</td><td><span class="fr">grise</span></td></tr>
<tr><td><span class="fr">blanc</span> (white)</td><td><span class="fr">blanche</span> (special!)</td></tr>
<tr><td><span class="fr">rouge</span> (red), <span class="fr">jaune</span> (yellow), <span class="fr">rose</span> (pink)</td><td>no change: they already end in -e</td></tr></table>
<span class="fr">un sac noir</span>, <span class="fr">une robe noire</span>, <span class="fr">des chaussures noires</span>, <span class="fr">une chemise blanche</span>.</div>
<div class="mistake">✗ <i>une noire robe</i> → ✓ <span class="fr">une robe noire</span> ✗ <i>une chemise blanc</i> → ✓ <span class="fr">une chemise blanche</span></div>`},
      { t: "mc", topic: "colours", q: "<span class='fr'>une veste ___</span> (green)", o: ["vert", "verte", "vertes"], a: 1, exp: "veste is feminine: <span class='fr'>une veste verte</span>." },
      { t: "mc", topic: "colours", q: "<span class='fr'>une chemise ___</span> (white)", o: ["blanc", "blance", "blanche"], a: 2, exp: "Special feminine: <span class='fr'>blanche</span>." },
      { t: "type", topic: "colours", q: "Traduisez : <b>a black bag</b>", a: ["un sac noir"], hint: "colour after the noun", exp: "<span class='fr'>un sac noir</span>" },
      { t: "type", topic: "colours", q: "Traduisez : <b>grey shoes</b>", a: ["des chaussures grises"], hint: "feminine plural", exp: "<span class='fr'>des chaussures grises</span>: chaussure is feminine, so -e + -s." },
      { t: "gaps", topic: "colours", q: "Complétez avec les couleurs :", text: "Je porte un pantalon ___ (blue) et une chemise ___ (white).", a: [["bleu"], ["blanche"]], hint: "masculine / feminine", exp: "Gap 1: pantalon is masculine: <span class='fr'>bleu</span>. Gap 2: chemise is feminine: <span class='fr'>blanche</span>." },
      { t: "type", topic: "dem", q: "Traduisez : <b>I like this red dress.</b>", a: ["J'aime cette robe rouge."], alt: ["J'adore cette robe rouge."], hint: "cette + noun + colour", exp: "<span class='fr'>J'aime cette robe rouge.</span>" },
      { t: "order", topic: "dem", q: "Construisez : <b>These black shoes are beautiful.</b>", w: ["Ces", "chaussures", "noires", "sont", "belles."], exp: "<span class='fr'>Ces chaussures noires sont belles.</span>" },
      { t: "oral", kid: "o4", mode: "cue", title: "Décrivez à voix haute", items: [
        { cue: "this sweater", fr: "ce pull" },
        { cue: "this computer", fr: "cet ordinateur" },
        { cue: "this blue dress", fr: "cette robe bleue" },
        { cue: "these black shoes", fr: "ces chaussures noires" },
        { cue: "I'm wearing a white shirt.", fr: "Je porte une chemise blanche." },
        { cue: "I like this green jacket.", fr: "J'aime cette veste verte." } ] }
    ]
  },
  /* ===================== STAGE 5: LISTENING ===================== */
  {
    id: "s5", part: 2, minutes: 12, title: { tcf: "TCF, compréhension orale : dans un magasin de vêtements", tef: "TEF, compréhension orale : dans un magasin de vêtements" },
    exam: { tcf: "Shop dialogues are common in the TCF listening test. Each recording plays <b>only once</b>, and the question comes <b>after</b> it. Press Écouter <b>before</b> you read the questions, listen once, then answer.", tef: "In the TEF listening test, the first questions show pictures, here clothes: you choose the one that matches. Read the choices first, then listen for colours and clothes." },
    blocks: [
      { t: "teach", kid: "xl", html: { tcf: "<div class=\"tcf\"><b>Format TCF : compréhension orale.</b> The listening test (39 questions, 35 minutes) starts with short everyday dialogues on familiar topics. Each recording plays <b>once</b>, then you see the question and choose one answer. This dialogue trains exactly that.</div>", tef: "<div class=\"tcf\"><b>Format TEF : compréhension orale.</b> The listening test (40 questions, 40 minutes) starts with short conversations and pictures. Each recording plays <b>once</b>, and you look at the choices <b>before</b> it starts. Here the pictures are described in words.</div>" } },
      { t: "teach", kid: "xs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension orale.</b><ol style=\"margin:4px 0\"><li><b>Before:</b> the title tells you the place: a shop, so think of clothes and colours.</li><li><b>During:</b> listen for the colour <b>after</b> each piece of clothing, and for <i>ne … pas</i>.</li><li><b>After:</b> the question appears only now. Answer at once: your first idea is usually right.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension orale (images).</b><ol style=\"margin:4px 0\"><li><b>Before:</b> look at the choices and name each piece of clothing and colour in French in your head.</li><li><b>During:</b> the colour comes <b>after</b> the noun: <i>une robe noire</i>. Wait for it.</li><li><b>After:</b> choose at once and go to the next one.</li></ol></div>" } },
      { t: "listen", id: "d1", title: "Amira cherche une robe",
        intro: "Amira is in a clothes shop with her husband Youssef. New words: <span class='fr'>Je peux vous aider ?</span> = Can I help you?, <span class='fr'>un mariage</span> = a wedding, <span class='fr'>Vous faites quelle taille ?</span> = What size are you? (une taille = a size), <span class='fr'>moi</span> = me, <span class='fr'>trop</span> = too.",
        lines: [
          { who: "Le vendeur", v: "m", fr: "Bonjour madame ! Je peux vous aider ?" },
          { who: "Amira", v: "f", fr: "Bonjour. Je cherche une robe pour le mariage de ma sœur." },
          { who: "Le vendeur", v: "m", fr: "Cette robe rouge est très belle." },
          { who: "Amira", v: "f", fr: "Non, le rouge, ce n'est pas mon style. Vous avez cette robe en bleu ?" },
          { who: "Le vendeur", v: "m", fr: "Oui, en bleu et en noir. Vous faites quelle taille ?" },
          { who: "Amira", v: "f", fr: "Taille M. Youssef, tu préfères la robe bleue ou la robe noire ?" },
          { who: "Youssef", v: "m", fr: "La bleue ! Et moi, je cherche une chemise blanche." },
          { who: "Le vendeur", v: "m", fr: "Les chemises sont à gauche, à côté des pantalons." },
          { who: "Youssef", v: "m", fr: "Merci. Oh, cette chemise est trop petite pour moi." }
        ] },
      { t: "mc", topic: "listening", q: "Amira cherche une robe pour…", o: ["le travail", "le mariage de sa sœur", "l'école"], a: 1, exp: "<span class='fr'>Je cherche une robe pour le mariage de ma sœur.</span> un mariage = a wedding." },
      { t: "mc", topic: "listening", q: "Amira n'aime pas…", o: ["le rouge", "le bleu", "le noir"], a: 0, exp: "<span class='fr'>Le rouge, ce n'est pas mon style.</span>" },
      { t: "mc", fixed: true, topic: "listening", q: { tcf: "Youssef préfère…", tef: "Choisissez l'image : la robe préférée de Youssef. A. a red dress, B. a blue dress, C. a black dress." }, o: { tcf: ["la robe rouge", "la robe bleue", "la robe noire"], tef: ["A", "B", "C"] }, a: 1, exp: "<span class='fr'>La bleue !</span> = the blue one." },
      { t: "mc", fixed: true, topic: "listening", q: { tcf: "Youssef cherche…", tef: "Choisissez l'image : ce que Youssef cherche. A. a white shirt, B. black trousers, C. a grey jacket." }, o: { tcf: ["une chemise blanche", "un pantalon noir", "une veste grise"], tef: ["A", "B", "C"] }, a: 0, exp: "<span class='fr'>Je cherche une chemise blanche.</span>" },
      { t: "mc", topic: "listening", q: "Les chemises sont…", o: ["à droite", "à gauche, à côté des pantalons", "en face des robes"], a: 1, exp: "<span class='fr'>Les chemises sont à gauche, à côté des pantalons.</span>" },
      { t: "mc", topic: "listening", q: "Vrai ou faux : la chemise est trop grande pour Youssef.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>cette chemise est trop petite pour moi.</span> trop = too." },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Cette robe rouge est très belle.'>Écouter</button>", a: ["Cette robe rouge est très belle."], hint: "cette … rouge", exp: "<span class='fr'>Cette robe rouge est très belle.</span>" },
      { t: "type", topic: "listening", q: "Dictée. Écoutez et écrivez : <button class='play' data-say='Je cherche une chemise blanche.'>Écouter</button>", a: ["Je cherche une chemise blanche."], hint: "blanche", exp: "<span class='fr'>Je cherche une chemise blanche.</span>" },
      { t: "oral", kid: "o5", mode: "shadow", title: "Écho et shadowing sur le dialogue", line: "d1" }
    ]
  },
  /* ===================== STAGE 6: TCF TASK 1 ===================== */
  {
    id: "s6", exam_only: "tcf", part: 2, minutes: 14, tcf: true, title: "TCF, tâche 1 : vos affaires et votre style",
    exam: "The examiner may ask about your clothes or your things: <span class='fr'>Qu'est-ce que vous portez aujourd'hui ?</span> Answer in three steps, with colours and possessives.",
    blocks: [
      { t: "teach", html: `
<h4>Parler de son style en trois étapes</h4>
<div class="rule">1. What you wear today: <span class="fr">Aujourd'hui, je porte un pantalon noir et un pull gris.</span><br>
2. What you like or don't like: <span class="fr">J'aime les vêtements simples. Je n'aime pas le jaune.</span> (simple = simple)<br>
3. One thing you always have: <span class="fr">Dans mon sac, il y a toujours mon téléphone et mes clés.</span> (toujours = always)</div>
<div class="model"><span class="fr">Aujourd'hui, je porte un pantalon bleu, une chemise blanche et mes chaussures noires. J'aime les vêtements simples, mais je n'aime pas le rose. Ma couleur préférée, c'est le vert. Dans mon sac, il y a toujours mon téléphone, mes clés et mon portefeuille.</span></div>`},
      { t: "teach", kid: "st1", html: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1.</b> Answer every question in <b>two sentences</b>: the answer, then one detail. Never one word. The examiner asks with <span class=\"fr\">votre / vos</span>; you answer with <span class=\"fr\">mon / ma / mes</span>. If you don't understand: <span class=\"fr\">Pardon ? Vous pouvez répéter, s'il vous plaît ?</span></div><div class=\"rule\"><b>Modèle à réutiliser</b> (change the words in … for your own):<ul style=\"margin:4px 0\"><li><span class=\"fr\">Aujourd'hui, je porte un … et une …</span></li><li><span class=\"fr\">J'aime les vêtements …, mais je n'aime pas le …</span></li><li><span class=\"fr\">Ma couleur préférée, c'est le …</span></li><li><span class=\"fr\">Dans mon sac, il y a toujours mon … et mes …</span></li></ul></div>" },
      { t: "mc", topic: "poss2", q: "<span class='fr'>Quelle est votre couleur préférée ?</span> Best answer:", o: ["Votre couleur préférée, c'est le vert.", "Ma couleur préférée, c'est le vert.", "Vert."], a: 1, exp: "Answer about yourself with ma, in a full sentence." },
      { t: "type", topic: "colours", q: "Répondez (black trousers and a grey sweater) : <span class='fr'>Qu'est-ce que vous portez aujourd'hui ?</span>", a: ["Aujourd'hui, je porte un pantalon noir et un pull gris."], alt: ["Je porte un pantalon noir et un pull gris."], hint: "je porte un … et un …", exp: "<span class='fr'>Aujourd'hui, je porte un pantalon noir et un pull gris.</span>" },
      { t: "order", topic: "poss1", q: "Construisez : <b>In my bag, there are always my keys.</b>", w: ["Dans", "mon", "sac,", "il", "y", "a", "toujours", "mes", "clés."], exp: "<span class='fr'>Dans mon sac, il y a toujours mes clés.</span>" },
      { t: "oral", kid: "o6", mode: "talk", questions: ["<span class=\"fr\">Qu'est-ce que vous portez aujourd'hui ?</span>", "<span class=\"fr\">Quelle est votre couleur préférée ?</span>", "<span class=\"fr\">Qu'est-ce qu'il y a dans votre sac ?</span>", "<span class=\"fr\">Vous aimez les vêtements simples ?</span>"], title: "Vos affaires et votre style, 3 fois", prompt: "Parlez-moi de vos vêtements et de vos affaires.", rounds: [60, 45, 35], check: "Colours after the noun and agreeing (une chemise blanche)? mon / ma / mes, never votre about yourself? One like and one dislike? Fix one thing and go again.", model: "Aujourd'hui, je porte un pantalon bleu, une chemise blanche et mes chaussures noires. J'aime les vêtements simples, mais je n'aime pas le rose. Dans mon sac, il y a toujours mon téléphone et mes clés." },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 6 (TEF): SECTION A PREPARATION ===================== */
  {
    id: "s6e", exam_only: "tef", part: 2, minutes: 14, tcf: true, title: "TEF, préparation à la section A : appeler pour une vente de garage",
    exam: "Second-hand sales are common Section A adverts. This is still a preparation step: you ask 3 to 5 short questions with help.",
    blocks: [
      { t: "teach", html: `
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Vente de garage samedi : vêtements pour enfants, livres, jouets.</span> <span class="fr">Appelez Monsieur Tremblay.</span></p></div>
<p class="small">une vente de garage = a garage sale (second-hand things sold in front of a house), des jouets = toys.</p>
<div class="info">In the real TEF, you phone the person in the advert; the examiner plays Monsieur Tremblay. You have 5 minutes to get information. Today is a <b>preparation step</b>: 3 to 5 short questions.</div>
<h4>Vos questions</h4>
<div class="rule"><span class="fr">Bonjour monsieur, je vous appelle pour la vente de garage.</span><br>
Where: <span class="fr">La vente est où ?</span> <span class="fr">C'est près du métro ?</span><br>
Details from the ad (le / la / les, ce / ces): <span class="fr">Les vêtements sont pour les enfants de quel âge ?</span> <span class="fr">Ces livres sont en français ?</span><br>
New things (un / une / des): <span class="fr">Il y a des manteaux ?</span> <span class="fr">Il y a des chaussures ?</span></div>
<div class="tcf">The ad says <span class="fr">vêtements pour enfants</span>: ask a detail with les. It doesn't mention coats: ask <span class="fr">Il y a des manteaux ?</span></div>`},
      { t: "teach", kid: "sta", html: "<div class=\"tcf\"><b>Stratégie TEF, section A.</b><ol style=\"margin:4px 0\"><li>Read the ad and plan <b>one question per piece of information</b> in it.</li><li>Ask one short question, listen, say <span class=\"fr\">Merci.</span> or <span class=\"fr\">Très bien.</span>, then ask the next one.</li><li>Today: 3 to 5 questions. In later lessons you go up to about 10.</li></ol></div><div class=\"rule\"><b>Modèle à réutiliser</b><ul style=\"margin:4px 0\"><li>To start: <span class=\"fr\">Bonjour madame / monsieur, je vous appelle pour l'annonce.</span></li><li>To ask: <span class=\"fr\">Il y a des … ?</span> / <span class=\"fr\">Ces … sont … ?</span></li><li>To finish: <span class=\"fr\">Merci beaucoup, au revoir !</span></li></ul></div>" },
      { t: "mc", topic: "dem", q: "You want to know if the books are in French:", o: ["Ces livres sont en français ?", "Cette livres sont en français ?", "Ce livres sont en français ?"], a: 0, exp: "Plural: <span class='fr'>ces livres</span>." },
      { t: "type", topic: "things", q: "Demandez : <b>Are there any shoes?</b>", a: ["Il y a des chaussures ?"], alt: ["Est-ce qu'il y a des chaussures ?"], hint: "il y a des …", exp: "<span class='fr'>Il y a des chaussures ?</span>" },
      { t: "type", topic: "places", q: "Demandez : <b>Is it near the subway?</b>", a: ["C'est près du métro ?"], alt: ["Est-ce que c'est près du métro ?"], hint: "près de + le", exp: "<span class='fr'>C'est près du métro ?</span>" },
      { t: "order", topic: "things", q: "Construisez : <b>Where is the sale?</b>", w: ["La", "vente", "est", "où ?"], exp: "<span class='fr'>La vente est où ?</span>" },
      { t: "oral", kid: "o6e", mode: "talk", title: "Votre appel, 3 fois", prompt: "Vous appelez Monsieur Tremblay : dites bonjour, puis posez quatre questions sur la vente de garage.", rounds: [50, 40, 30], check: "A polite start? ces / les for what is in the ad, des for new things? Voice going up?", model: "Bonjour monsieur, je vous appelle pour la vente de garage. La vente est où ? C'est près du métro ? Ces livres sont en français ? Il y a des manteaux ?", useBuilder: false },
      { t: "recorder", key: "main" }
    ]
  },
  /* ===================== STAGE 7: READING ===================== */
  {
    id: "s7", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : un sac perdu", tef: "TEF, compréhension écrite : un sac perdu" },
    exam: { tcf: "In TCF reading, short messages test details: read each question, then find the one sentence that answers it.", tef: "In TEF reading, short messages test details: read each question, then find the one sentence that answers it." },
    blocks: [
      { t: "teach", html: `
<p>Mei writes on her building's message board.</p><div class="tip">New words: <span class="fr">perdu</span> = lost, <span class="fr">un immeuble</span> = an apartment building, <span class="fr">dedans</span> = inside, <span class="fr">appelez-moi</span> = call me, <span class="fr">une fleur</span> = a flower, <span class="fr">peut-être</span> = maybe.</div>
<div class="reading">
<p><span class="fr">Bonjour à tous ! Je m'appelle Mei, j'habite à l'appartement 12.</span></p>
<p><span class="fr">Je cherche mon sac. C'est un petit sac noir, avec une fleur rose.</span></p>
<p><span class="fr">Dedans, il y a mon portefeuille, mes clés et mes lunettes. Les lunettes sont à mon fils.</span></p>
<p><span class="fr">Le sac est peut-être dans le parc, en face de notre immeuble. Merci ! Appelez-moi.</span></p>
</div>`},
      { t: "mc", topic: "reading", q: "Mei cherche…", o: ["sa veste", "son sac", "ses chaussures"], a: 1, exp: "<span class='fr'>Je cherche mon sac.</span>" },
      { t: "mc", topic: "reading", q: "Le sac est…", o: ["grand et rouge", "petit et noir", "petit et rose"], a: 1, exp: "<span class='fr'>C'est un petit sac noir, avec une fleur rose.</span> une fleur = a flower." },
      { t: "mc", topic: "reading", q: "Les lunettes sont à…", o: ["Mei", "son fils", "son mari"], a: 1, exp: "<span class='fr'>Les lunettes sont à mon fils.</span> être à = to belong to." },
      { t: "mc", topic: "reading", q: "Le parc est…", o: ["en face de l'immeuble", "à côté de la gare", "loin de l'immeuble"], a: 0, exp: "<span class='fr'>dans le parc, en face de notre immeuble</span>." },
      { t: "mc", topic: "reading", q: "Vrai ou faux : il y a un téléphone dans le sac.", o: ["Vrai", "Faux"], a: 1, exp: "Faux: <span class='fr'>il y a mon portefeuille, mes clés et mes lunettes.</span> No phone." },
      { t: "type", topic: "reading", q: "Imaginez que vous êtes Mei (relisez son message). Répondez à sa place : <span class='fr'>Qu'est-ce qu'il y a dans votre sac ?</span>", a: ["Il y a mon portefeuille, mes clés et mes lunettes."], alt: ["Dans mon sac, il y a mon portefeuille, mes clés et mes lunettes."], hint: "il y a mon …, mes …", exp: "<span class='fr'>Il y a mon portefeuille, mes clés et mes lunettes.</span>" }
    ]
  },
  /* ===================== EXAM DOCUMENTS ===================== */
  {
    id: "s7d", part: 2, minutes: 8, title: { tcf: "TCF, compréhension écrite : un message d'objets trouvés", tef: "TEF, compréhension écrite : un avis d'objets trouvés" },
    exam: { tcf: "The TCF reading test (39 questions, 60 minutes) starts with very simple messages and notices, then ads, menus and timetables. For each question, one answer is correct.", tef: "The TEF reading test (40 questions, 60 minutes) starts with everyday documents: flyers, notices, small ads. Read the questions first, then find the answer in the document." },
    blocks: [
      { t: "teach", html: { tcf: "<p>Lisez le message.</p><div class=\"info\"><b>Format TCF.</b> Short messages like this one come early in the reading test. Read the question, then find the sentence that answers it.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">les objets trouvés</span> = lost and found (found objects), <span class=\"fr\">trouvé</span> = found.</div><div class=\"reading\"><p><b>Message de l'école de langues</b></p><p><span class=\"fr\">Bonjour à tous ! Aux objets trouvés, il y a : un parapluie vert, une montre grise et une veste bleue.</span></p><p><span class=\"fr\">La veste est dans la classe 4. Le parapluie et la montre sont à l'accueil, à côté de la bibliothèque.</span></p></div>", tef: "<p>Lisez l'avis.</p><div class=\"info\"><b>Format TEF.</b> Notices like this one come early in the reading test. Read the question, then find its key word in the notice.</div><div class=\"tip\">Nouveaux mots : <span class=\"fr\">les objets trouvés</span> = lost and found (found objects), <span class=\"fr\">trouvé</span> = found, <span class=\"fr\">cette semaine</span> = this week.</div><div class=\"reading\"><p><b>Centre sportif : objets trouvés</b></p><p><span class=\"fr\">Objets trouvés cette semaine : des lunettes noires, un sac rouge, des chaussures blanches pour enfants.</span></p><p><span class=\"fr\">Les objets sont à l'accueil, à gauche de la piscine.</span></p></div>" } },
      { t: "teach", kid: "rs", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Read the <b>question</b> first.</li><li>Find its key word in the text: an object, a colour, a place.</li><li>Read only that sentence again, then choose. You don't need to understand every word.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF, compréhension écrite.</b><ol style=\"margin:4px 0\"><li>Look at the <b>type</b> of document (notice, flyer, ad): it tells you what it is for.</li><li>Read the question, find its key word in the document (an object, a colour), read that sentence again.</li><li>Check the colour <b>and</b> the noun: a red bag is not a red umbrella.</li></ol></div>" } },
      { t: "mc", kid: "d1", exam: "tcf", topic: "reading", q: "Le parapluie est…", o: ["vert", "gris", "bleu"], a: 0, exp: "<span class='fr'>un parapluie vert</span>" },
      { t: "mc", kid: "d2", exam: "tcf", topic: "reading", q: "La veste est…", o: ["à l'accueil", "dans la classe 4", "à la bibliothèque"], a: 1, exp: "<span class='fr'>La veste est dans la classe 4.</span>" },
      { t: "mc", kid: "d3", exam: "tcf", topic: "reading", q: "L'accueil est à côté…", o: ["de la bibliothèque", "de la classe 4", "du parc"], a: 0, exp: "<span class='fr'>à l'accueil, à côté de la bibliothèque</span>." },
      { t: "mc", kid: "d4", exam: "tcf", topic: "reading", q: "La montre est…", o: ["grise", "verte", "bleue"], a: 0, exp: "<span class='fr'>une montre grise</span>" },
      { t: "mc", kid: "e1", exam: "tef", topic: "reading", q: "Les lunettes sont…", o: ["noires", "rouges", "blanches"], a: 0, exp: "<span class='fr'>des lunettes noires</span>" },
      { t: "mc", kid: "e2", exam: "tef", topic: "reading", q: "Les chaussures sont pour…", o: ["les enfants", "les professeurs", "les femmes"], a: 0, exp: "<span class='fr'>des chaussures blanches pour enfants</span>" },
      { t: "mc", kid: "e3", exam: "tef", topic: "reading", q: "Le sac est…", o: ["rouge", "noir", "blanc"], a: 0, exp: "<span class='fr'>un sac rouge</span>" },
      { t: "mc", kid: "e4", exam: "tef", topic: "reading", q: "Les objets sont…", o: ["à l'accueil", "à la piscine", "au parc"], a: 0, exp: "<span class='fr'>Les objets sont à l'accueil, à gauche de la piscine.</span>" }
    ]
  },
  /* ===================== STAGE 8: FINAL CHALLENGE ===================== */
  {
    id: "s8", part: 2, minutes: 10, title: "Défi final",
    blocks: [
      { t: "teach", html: `<p>Everything from today, mixed with earlier lessons. Try without hints.</p>` },
      { t: "mc", topic: "poss1", q: "Trouvez l'erreur : <i>Omar cherche son veste.</i>", o: ["Omar cherche sa veste.", "Omar cherche ses veste.", "Omar cherche ton veste."], a: 0, exp: "veste is feminine: <span class='fr'>sa veste</span>. The owner does not matter." },
      { t: "mc", topic: "dem", q: "Trouvez l'erreur : <i>ce hôtel</i>", o: ["cet hôtel", "cette hôtel", "ces hôtel"], a: 0, exp: "Masculine before a silent h: <span class='fr'>cet hôtel</span>." },
      { t: "mc", topic: "colours", q: "Trouvez l'erreur : <i>une blanche chemise</i>", o: ["une chemise blanche", "une chemise blanc", "une blanc chemise"], a: 0, exp: "Colour after the noun, feminine: <span class='fr'>une chemise blanche</span>." },
      { t: "gaps", topic: "poss2", q: "Complétez :", text: "Mes voisins adorent ___ chat. ___ enfants jouent ___ parc.", a: [["leur"], ["Leurs"], ["au"]], hint: "their + one / their + plural / à + le", exp: "Gap 1: one cat: <span class='fr'>leur chat</span>. Gap 2: plural: <span class='fr'>Leurs enfants</span>. Gap 3: à + le: <span class='fr'>au parc</span> (Lesson 7)." },
      { t: "type", topic: "poss1", q: "Traduisez : <b>His wife wears a green dress.</b>", a: ["Sa femme porte une robe verte."], hint: "sa femme, une robe verte", exp: "<span class='fr'>Sa femme porte une robe verte.</span>" },
      { t: "type", topic: "dem", q: "Traduisez : <b>These keys are on the table.</b>", a: ["Ces clés sont sur la table."], hint: "ces … sur (= on) la table", exp: "<span class='fr'>Ces clés sont sur la table.</span>" },
      { t: "type", topic: "poss2", q: "Répondez : <span class='fr'>Comment s'appellent vos enfants ?</span> (Ali and Nour)", a: ["Mes enfants s'appellent Ali et Nour."], hint: "mes enfants …", exp: "<span class='fr'>Mes enfants s'appellent Ali et Nour.</span>" },
      { t: "mc", topic: "places", q: "<span class='fr'>Mon portefeuille est ___ bureau, à côté ___ ordinateur.</span>", o: ["au / de l'", "à le / du", "au / du"], a: 0, exp: "à + le = <span class='fr'>au bureau</span>; before a vowel: <span class='fr'>de l'ordinateur</span>." },
      { t: "order", topic: "dem", q: "Construisez : <b>I like this coat, but I prefer the grey coat.</b>", w: ["J'aime", "ce", "manteau,", "mais", "je", "préfère", "le", "manteau", "gris."], exp: "<span class='fr'>J'aime ce manteau, mais je préfère le manteau gris.</span>" }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 40, homework: true, title: "Travail supplémentaire",
    exam: "Do it today or tomorrow. Say every answer out loud, even the written ones.",
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b><br><b>Mots actifs</b> (learn them to use when you speak and write): <span class=\"fr\">ton, ta, tes</span>, <span class=\"fr\">son, sa, ses</span>, <span class=\"fr\">notre, nos</span>, <span class=\"fr\">votre, vos</span>, <span class=\"fr\">leur, leurs</span>, <span class=\"fr\">ce, cet, cette, ces</span>, <span class=\"fr\">un sac</span>, <span class=\"fr\">un téléphone</span>, <span class=\"fr\">une montre</span>, <span class=\"fr\">des lunettes</span>, <span class=\"fr\">un portefeuille</span>, <span class=\"fr\">un pantalon</span>, <span class=\"fr\">une chemise</span>, <span class=\"fr\">une robe</span>, <span class=\"fr\">une veste</span>, <span class=\"fr\">un pull</span>, <span class=\"fr\">un manteau</span>, <span class=\"fr\">des chaussures</span>, <span class=\"fr\">noir</span>, <span class=\"fr\">blanc, blanche</span>, <span class=\"fr\">bleu</span>, <span class=\"fr\">vert</span>, <span class=\"fr\">gris</span>, <span class=\"fr\">rouge</span>, <span class=\"fr\">porter</span><br><b>Mots à reconnaître</b> (understand them when you read and listen; you do not need to use them yet): <span class=\"fr\">un parapluie</span>, <span class=\"fr\">une taille</span>, <span class=\"fr\">trop</span>, <span class=\"fr\">un mariage</span>, <span class=\"fr\">perdu</span>, <span class=\"fr\">trouvé</span>, <span class=\"fr\">les objets trouvés</span>, <span class=\"fr\">une vente de garage</span>, <span class=\"fr\">des jouets</span>, <span class=\"fr\">un immeuble</span>, <span class=\"fr\">dedans</span>, <span class=\"fr\">peut-être</span>, <span class=\"fr\">toujours</span></div>" },
      { t: "teach", html: `
<p>Your extra work, about 40 minutes:</p>
<ol><li><b>Drills</b> (12 questions).</li><li><b>Writing:</b> a message about a lost object.</li><li><b>Speaking:</b> two exam questions, recorded.</li><li><b>Quick answers out loud.</b></li></ol>
<h4>Part 1: drills</h4>`},
      { t: "mc", topic: "poss1", q: "<span class='fr'>Sara cherche ___ téléphone.</span>", o: ["son", "sa", "ses"], a: 0, exp: "téléphone is masculine: <span class='fr'>son téléphone</span>." },
      { t: "mc", topic: "poss2", q: "<span class='fr'>Monsieur, c'est ___ parapluie ?</span>", o: ["votre", "vos", "ton"], a: 0, exp: "One thing, polite: <span class='fr'>votre parapluie</span>." },
      { t: "mc", topic: "dem", q: "<span class='fr'>___ veste est à toi ?</span>", o: ["Ce", "Cet", "Cette"], a: 2, exp: "veste is feminine: <span class='fr'>Cette veste</span>. à toi = yours (you will learn it later)." },
      { t: "type", topic: "poss1", q: "Écrivez avec <b>his / her</b> : <b>adresse</b>", a: ["son adresse"], hint: "feminine, but a vowel", exp: "<span class='fr'>son adresse</span>: before a vowel, sa becomes son." },
      { t: "type", topic: "poss2", q: "Écrivez avec <b>their</b> : <b>clés</b>", a: ["leurs clés"], hint: "plural", exp: "<span class='fr'>leurs clés</span>" },
      { t: "type", topic: "dem", q: "Écrivez avec ce, cet, cette ou ces : <b>ami</b>", a: ["cet ami"], hint: "vowel", exp: "<span class='fr'>cet ami</span>" },
      { t: "type", topic: "colours", q: "Traduisez : <b>a white dress</b>", a: ["une robe blanche"], hint: "special feminine", exp: "<span class='fr'>une robe blanche</span>" },
      { t: "gaps", topic: "poss1", q: "Complétez (my / your-tu) :", text: "C'est ___ amie Lina. Et toi, ___ amie s'appelle comment ?", a: [["mon"], ["ton"]], hint: "vowel twice", exp: "Gap 1: before a vowel: <span class='fr'>mon amie</span>. Gap 2: <span class='fr'>ton amie</span>. toi = you (after et)." },
      { t: "gaps", topic: "colours", q: "Complétez avec les couleurs :", text: "Je porte une veste ___ (grey) et des chaussures ___ (black).", a: [["grise"], ["noires"]], hint: "feminine / feminine plural", exp: "Gap 1: veste is feminine: <span class='fr'>grise</span>. Gap 2: chaussures is feminine plural: <span class='fr'>noires</span>." },
      { t: "type", topic: "poss2", q: "Traduisez : <b>Our children love their school.</b>", a: ["Nos enfants adorent leur école."], alt: ["Nos enfants aiment leur école."], hint: "nos … leur", exp: "<span class='fr'>Nos enfants adorent leur école.</span>" },
      { t: "type", topic: "dem", q: "Traduisez : <b>This computer is my brother's.</b>", a: ["Cet ordinateur est à mon frère."], hint: "cet … est à …", exp: "<span class='fr'>Cet ordinateur est à mon frère.</span> être à = to belong to." },
      { t: "order", topic: "colours", q: "Construisez : <b>I'm looking for my black umbrella.</b>", w: ["Je", "cherche", "mon", "parapluie", "noir."], exp: "<span class='fr'>Je cherche mon parapluie noir.</span>" },
      { t: "teach", html: `<h4>Part 2: writing</h4>` },
      { t: "teach", kid: "ws", html: { tcf: "<div class=\"tcf\"><b>Stratégie TCF, tâche 1 (écrit).</b><ol style=\"margin:4px 0\"><li>Start with <span class=\"fr\">Bonjour</span> + the name, or <span class=\"fr\">Bonjour à tous</span> on a message board.</li><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>End with <span class=\"fr\">Merci !</span> and your name.</li><li>Check: colours after the noun and agreeing, son / sa / ses, then count the words.</li></ol></div>", tef: "<div class=\"tcf\"><b>Stratégie TEF (écrit).</b><ol style=\"margin:4px 0\"><li>Write <b>one sentence per point</b> of the checklist, in that order: it is your plan.</li><li>Use short, correct sentences: the examiner counts mistakes, not long words.</li><li>Check: colours after the noun and agreeing, son / sa / ses, then count the words.</li></ol></div>" } },
      { t: "teach", kid: "wg0", html: "<h4>Étape 1 : écrit guidé</h4><div class=\"info\"><b>Writing in three steps.</b> 1. Guided: complete a model text with the word bank. 2. Alone: write your own text for the same task, with no help (the model stays hidden). 3. Check: press <b>Vérifier mon texte</b>, correct what it shows, then compare with the model.</div>" },
      { t: "gaps", kid: "wg", q: "Complétez le modèle avec la banque de mots : <b>bleu · cette · mes · mon · noir · sa</b>", text: "Bonjour à tous ! Je cherche ___ manteau. C'est un manteau ___ avec un pull ___ dedans. Dans le manteau, il y a ___ clés. ___ veste est à ma fille : ___ veste est rose.", a: [["mon"], ["noir"], ["bleu"], ["mes"], ["Cette"], ["sa"]], hint: "bleu · cette · mes · mon · noir · sa", exp: "Gap 1: <span class=\"fr\">mon</span> (manteau is masculine). Gap 2: <span class=\"fr\">noir</span> (colour after the noun, masculine). Gap 3: <span class=\"fr\">bleu</span> (pull is masculine). Gap 4: <span class=\"fr\">mes</span> (plural: clés). Gap 5: <span class=\"fr\">Cette</span> (veste is feminine; capital at the start of the sentence). Gap 6: <span class=\"fr\">sa</span> (her jacket: veste is feminine)." },
      { t: "write", id: "w1", title: "Étape 2, seul : Un message pour un objet perdu",
        prompt: { tcf: "<b>Préparation à la tâche 1 du TCF.</b> This is writing practice, not yet the full exam format (the exam asks 60 to 120 words). In the exam, Task 1 is a short message to a friend, a neighbour or a colleague, where you describe or give information. Write a message of <b>60 to 80 words</b> for the message board of your building: you are looking for a lost object. Say what it is, its colour, what is inside or with it, and where it is maybe (peut-être = maybe). Use only French from Lessons 1 to 8.", tef: "<b>Préparation à la section A du TEF.</b> This is writing practice, not the TEF format (the exam asks at least 80 words). In the exam you continue a short news article; that needs the past tense, which comes later in Level 1. Here you train the base of every TEF text: short, correct sentences. Write <b>60 to 80 words</b> for the message board of your building: you are looking for a lost object. Say what it is, its colour, what is inside or with it, and where it is maybe (peut-être = maybe). Use only French from Lessons 1 to 8." },
        checklist: ["A greeting (Bonjour à tous / Bonjour)", "What you are looking for (je cherche mon / ma / mes …)", "One colour after the noun, agreeing", "What is inside or with it, with possessives", "Where it is maybe, or a place (au / à la / près de …)"],
        checks: [
          function(t){ return /(^| )(bonjour|salut) /.test(t); },
          function(t){ return / je cherche (mon|ma|mes) /.test(t); },
          function(t){ return / (sac|manteau|pull|pantalon|parapluie|portefeuille|téléphone|chapeau) (noir|blanc|bleu|vert|gris|rouge|jaune|rose)s? /.test(t) || / (montre|veste|robe|chemise|clé|chaussure|valise)s? (noire|blanche|bleue|verte|grise|rouge|jaune|rose)s? /.test(t) || / lunettes (noires|blanches|bleues|vertes|grises|rouges|jaunes|roses) /.test(t); },
          function(t){ return ((t.match(/ (mon|ma|mes|son|sa|ses|notre|nos|leur|leurs) /g)||[]).length >= 3); },
          function(t){ return / (au|à la|à l'|aux|près|loin|à côté|en face|dans le|dans la) /.test(t); }
        ],
        min: 60, max: 80,
        model: "Bonjour à tous ! Je m'appelle Daniel, j'habite à l'appartement 8. Je cherche mon manteau. C'est un grand manteau noir avec un pull bleu dedans. Dans le manteau, il y a mes clés et mon téléphone. Il y a aussi la veste de ma fille : sa veste est rose. Le manteau est peut-être au parc, en face de notre immeuble, ou à la piscine. Merci ! Daniel" },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: quick answers out loud</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : tout ensemble", items: [
        { cue: "her husband", fr: "son mari" },
        { cue: "his watch", fr: "sa montre" },
        { cue: "our children", fr: "nos enfants" },
        { cue: "this computer", fr: "cet ordinateur" },
        { cue: "these grey shoes", fr: "ces chaussures grises" },
        { cue: "I'm wearing a black dress.", fr: "Je porte une robe noire." },
        { cue: "Is this your bag, madam?", fr: "C'est votre sac, madame ?" } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur vous pose 4 questions",
      seconds: 25,
      how: "Press <b>Écouter</b>, then <b>Enregistrer</b> and answer with the truth about you, in full sentences.",
      questions: [
        { q: "Qu'est-ce que vous portez aujourd'hui ?", en: "What are you wearing today? Two clothes with colours.", model: "Aujourd'hui, je porte un pantalon noir et un pull gris." },
        { q: "Quelle est votre couleur préférée ?", en: "Your favourite colour. (ma couleur préférée, c'est le …)", model: "Ma couleur préférée, c'est le bleu." },
        { q: "Qu'est-ce qu'il y a dans votre sac ?", en: "What is in your bag? Use mon / ma / mes.", model: "Dans mon sac, il y a mon téléphone, mes clés et mon portefeuille." },
        { q: "Comment s'appelle votre ami ou votre amie ?", en: "Your friend's name. (mon ami / mon amie s'appelle …)", model: "Mon amie s'appelle Priya." }
      ],
      check: "mon / ma / mes about yourself? Colours after the noun? Record once more."
    },
    main: { tcf: {
      title: "Simulation d'examen : répondez à 3 questions",
      seconds: 40,
      questions: [
        { q: "Qu'est-ce que vous portez aujourd'hui ?", en: "What are you wearing today?", model: "Aujourd'hui, je porte un pantalon bleu, une chemise blanche et mes chaussures noires." },
        { q: "Vous aimez quels vêtements ?", en: "Which clothes do you like?", model: "J'aime les vêtements simples, mais je n'aime pas le rose. Ma couleur préférée, c'est le vert." },
        { q: "Qu'est-ce qu'il y a dans votre sac ?", en: "What is in your bag?", model: "Dans mon sac, il y a toujours mon téléphone, mes clés et mon portefeuille." }
      ],
      check: "Two sentences per answer? Colours agreeing? mon / ma / mes?"
    },
      tef: {
      title: "Simulation d'examen : posez la bonne question",
      seconds: 20,
      questions: [
        { q: "La vente est devant ma maison, rue Saint-Denis.", en: "You phone Monsieur Tremblay about the garage sale. This is his answer. Start politely and ask the question that gets it. (devant = in front of)", model: "Bonjour monsieur, je vous appelle pour la vente de garage. La vente est où ?" },
        { q: "Oui, c'est près du métro.", en: "This is his answer. Ask the question that gets it.", model: "C'est près du métro ?" },
        { q: "Oui, ces livres sont en français.", en: "This is his answer. Ask the question that gets it.", model: "Ces livres sont en français ?" },
        { q: "Non, il n'y a pas de manteaux.", en: "This is his answer. Ask the question that gets it.", model: "Il y a des manteaux ?" }
      ],
      check: "A polite start? ces for what is in the ad, des for new things? Voice going up?"
    } },
    hw: {
      title: "À l'oral : 2 questions, 1 minute chacune",
      seconds: 60,
      questions: [
        { q: "Parlez-moi de vos vêtements préférés.", en: "Tell me about your favourite clothes.", model: "J'aime les vêtements simples. Aujourd'hui, je porte un pantalon bleu et une chemise blanche. Ma couleur préférée, c'est le vert, mais je n'aime pas le rose." },
        { q: "Parlez-moi des affaires de votre famille.", en: "Tell me about your family's things (his / her / their).", model: "Mon mari a un grand sac noir. Sa montre est grise. Mes enfants adorent leurs chaussures rouges, et ma fille porte toujours sa veste rose." }
      ],
      check: "Speak for the full minute. Listen back: son / sa / ses with the right noun? /sə/ and /se/ clear?"
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  sounds: { label: "Les sons : ce, ces, son, sa", rule: "ce /sə/, ces and ses /se/, cette and cet /sɛt/, son /sɔ̃/, sa /sa/. Links: mon ami /mɔ̃.na.mi/, ses amis /se.za.mi/.", items: [
    { t: "mc", q: "Listen: <button class='play' data-say='ces robes'>Écouter</button>", o: ["ce", "ces"], a: 1, exp: "/se/: <span class='fr'>ces robes</span>." },
    { t: "mc", q: "Listen: <button class='play' data-say='sa veste'>Écouter</button>", o: ["son", "sa"], a: 1, exp: "/sa/: <span class='fr'>sa veste</span>." },
    { t: "mc", q: "<span class='fr'>nos amis</span>: you hear…", o: ["/no.za.mi/", "/no.a.mi/"], a: 0, exp: "nos links with /z/." },
    { t: "mc", q: "<span class='fr'>cette</span> sounds like…", o: ["/sɛt/", "/sə/"], a: 0, exp: "<span class='ipa'>/sɛt/</span>" } ] },
  things: { label: "Mes affaires et mes vêtements", rule: "un sac, un téléphone, une montre, des lunettes, un portefeuille; un pantalon, une chemise, une robe, une veste, un pull, un manteau, des chaussures. porter = to wear.", items: [
    { t: "mc", q: "a coat", o: ["un manteau", "un pantalon"], a: 0, exp: "<span class='fr'>un manteau</span>" },
    { t: "mc", q: "<span class='fr'>___ montre</span>", o: ["un", "une"], a: 1, exp: "<span class='fr'>une montre</span>" },
    { t: "type", q: "Écrivez en français : <b>a shirt</b>", a: ["une chemise"], hint: "feminine", exp: "<span class='fr'>une chemise</span>" },
    { t: "type", q: "Traduisez : <b>I wear glasses.</b>", a: ["Je porte des lunettes."], hint: "porter", exp: "<span class='fr'>Je porte des lunettes.</span>" } ] },
  poss1: { label: "mon, ton, son", rule: "mon / ma / mes, ton / ta / tes, son / sa / ses agree with the thing, not the owner: son sac = his or her bag. Before a vowel: mon, ton, son (mon amie).", items: [
    { t: "mc", q: "<span class='fr'>Ali cherche ___ veste.</span>", o: ["son", "sa"], a: 1, exp: "<span class='fr'>sa veste</span>" },
    { t: "mc", q: "<span class='fr'>Elle aime ___ mari.</span>", o: ["son", "sa"], a: 0, exp: "<span class='fr'>son mari</span>" },
    { t: "type", q: "Écrivez avec <b>my</b> : <b>amie</b>", a: ["mon amie"], hint: "vowel", exp: "<span class='fr'>mon amie</span>" },
    { t: "type", q: "Écrivez avec <b>your (tu)</b> : <b>clés</b>", a: ["tes clés"], hint: "plural", exp: "<span class='fr'>tes clés</span>" } ] },
  poss2: { label: "notre, votre, leur", rule: "notre / nos, votre / vos, leur / leurs: one form for one thing, one for several. Questions with votre / vos, answers with mon / ma / mes.", items: [
    { t: "mc", q: "<span class='fr'>___ enfants sont à l'école.</span> (their)", o: ["Leur", "Leurs"], a: 1, exp: "<span class='fr'>Leurs enfants</span>" },
    { t: "mc", q: "<span class='fr'>___ maison est grande.</span> (our)", o: ["Notre", "Nos"], a: 0, exp: "<span class='fr'>Notre maison</span>" },
    { t: "type", q: "Répondez : <span class='fr'>Comment s'appelle votre mère ?</span> (Fatima)", a: ["Ma mère s'appelle Fatima."], hint: "ma mère …", exp: "<span class='fr'>Ma mère s'appelle Fatima.</span>" },
    { t: "type", q: "Écrivez avec <b>your (vous)</b> : <b>clés</b>", a: ["vos clés"], hint: "plural", exp: "<span class='fr'>vos clés</span>" } ] },
  dem: { label: "ce, cet, cette, ces", rule: "ce (masculine), cet (masculine before a vowel or silent h), cette (feminine), ces (plural).", items: [
    { t: "mc", q: "<span class='fr'>___ robe</span>", o: ["ce", "cette"], a: 1, exp: "<span class='fr'>cette robe</span>" },
    { t: "mc", q: "<span class='fr'>___ ordinateur</span>", o: ["ce", "cet"], a: 1, exp: "<span class='fr'>cet ordinateur</span>" },
    { t: "type", q: "Écrivez avec ce, cet, cette ou ces : <b>chaussures</b>", a: ["ces chaussures"], hint: "plural", exp: "<span class='fr'>ces chaussures</span>" },
    { t: "type", q: "Écrivez avec ce, cet, cette ou ces : <b>pull</b>", a: ["ce pull"], hint: "masculine", exp: "<span class='fr'>ce pull</span>" } ] },
  colours: { label: "Les couleurs", rule: "After the noun, agreeing: noir / noire, bleu / bleue, vert / verte, gris / grise, blanc / blanche; rouge, jaune, rose do not change in the feminine.", items: [
    { t: "mc", q: "<span class='fr'>une robe ___</span> (black)", o: ["noir", "noire"], a: 1, exp: "<span class='fr'>une robe noire</span>" },
    { t: "mc", q: "<span class='fr'>une veste ___</span> (white)", o: ["blanc", "blanche"], a: 1, exp: "<span class='fr'>blanche</span>" },
    { t: "type", q: "Traduisez : <b>a green sweater</b>", a: ["un pull vert"], hint: "after the noun", exp: "<span class='fr'>un pull vert</span>" },
    { t: "type", q: "Traduisez : <b>red shoes</b>", a: ["des chaussures rouges"], hint: "rouge + s", exp: "<span class='fr'>des chaussures rouges</span>" } ] },
  places: { label: "Rappel : au, du, à côté de", rule: "à + le = au, à + les = aux, de + le = du, de + les = des (Lesson 7).", items: [
    { t: "mc", q: "<span class='fr'>Je suis ___ bureau.</span>", o: ["au", "à le"], a: 0, exp: "<span class='fr'>au bureau</span>" },
    { t: "mc", q: "<span class='fr'>près ___ métro</span>", o: ["du", "de le"], a: 0, exp: "<span class='fr'>près du métro</span>" },
    { t: "type", q: "Traduisez : <b>next to the computer</b>", a: ["à côté de l'ordinateur"], hint: "de l'", exp: "<span class='fr'>à côté de l'ordinateur</span>" },
    { t: "type", q: "Traduisez : <b>at the shops</b>", a: ["aux magasins"], hint: "à + les", exp: "<span class='fr'>aux magasins</span>" } ] }
};

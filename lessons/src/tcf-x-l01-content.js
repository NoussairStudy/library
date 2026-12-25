/* LinguaSolo – TCF Canada training (exam training only), Lesson 1: Expression orale, tâche 1 (entretien dirigé).
   Four sections: Info, Vocabulaire, Stratégie (with model answers), Simulation. Original content.
   Facts checked 2026-12-25 against the TCF candidate manual (France Éducation international, Version Q, 2026):
   speaking test 12 min; Task 1 = guided interview with an examiner the candidate does not know, about 2 min, no preparation. */
const LESSON = {
  id: "tcf-x-l01",
  exam: "tcf",
  course: "TCF Canada : entraînement à l'examen",
  number: 1,
  total: 20,
  title: "Expression orale, tâche 1 : l'entretien dirigé",
  subtitle: "How Task 1 works, the words you need to talk about yourself, a simple method with model answers, and three timed simulations",
  partNames: { 1: "Partie 1 : Info, vocabulaire, stratégie", 2: "Partie 2 : Simulation", 3: "Après la leçon" },
  short: { s1: "Info", s2: "Vocabulaire", s3: "Stratégie", s4: "Simulation 1", s5: "Simulation 2", s6: "Simulation 3", hw: "Travail supplémentaire" },
  canSay: [
    "Explain how TCF Task 1 works: about 2 minutes, no preparation, an examiner you don't know.",
    "Introduce yourself in detail: <span class='fr'>Je travaille comme comptable depuis six ans.</span>",
    "Develop every answer in three steps: answer, detail, example: <span class='fr'>Le mois dernier, par exemple…</span>",
    "Gain a second politely: <span class='fr'>C'est une bonne question. Alors…</span>",
    "Ask the examiner to repeat: <span class='fr'>Pardon, pourriez-vous répéter la question, s'il vous plaît ?</span>",
    "Answer a full 2-minute interview without stopping."
  ],
  introHtml: "<div class='info'>Welcome to the TCF Canada training. This course is <b>exam training only</b>: it does not teach French from the start. Each lesson trains <b>one task</b> of the exam in four sections: <b>Info</b> (how the task works), <b>Vocabulaire</b> (the words it needs), <b>Stratégie</b> (a method with model answers) and <b>Simulation</b> (timed practice in exam conditions).<br><br>Lesson 1 is the first speaking task, the guided interview. It is short, it comes first, and it sets the tone for the whole speaking test, so it is worth preparing well. The lesson takes about <b>75 minutes</b>, plus your <b>extra work</b>. You need a microphone for the simulations; if you don't have one, answer out loud anyway.</div>",
  aboutHtml: "<h3>Why this task matters</h3><p>The speaking test of the TCF Canada has three tasks in about 12 minutes, and Task 1 is the first thing the examiner hears from you. It is also the task you can prepare best: the questions are about <b>you</b>, so you can know your answers before exam day. A calm, detailed Task 1 gives you confidence for Task 2 and Task 3.</p>",
  breakHtml: "<div class='info'>Half-time check before the simulations. Four quick questions, the way an examiner starts. Answer in <b>two sentences each</b>, listen to yourself, then record a second time.</div>",
  nextLesson: "Leçon 2 (compréhension écrite : les premières questions)",
  videos: {},
  stages: [
  /* ===================== 1. INFO ===================== */
  {
    id: "s1", part: 1, minutes: 12, title: "Info : comment se passe la tâche 1",
    exam: "Everything in this box comes from the official TCF candidate manual (France Éducation international, 2026). Know the format before you train: there are no surprises on exam day.",
    blocks: [
      { t: "teach", html: `<div class="info"><b>The speaking test in numbers.</b> The TCF Canada speaking test (expression orale) lasts about <b>12 minutes</b> and has <b>three tasks</b>. You talk face to face with an examiner.</div>
<table class="plan"><tr><td><b>Tâche 1</b> : entretien dirigé</td><td>about 2 min, no preparation</td></tr>
<tr><td><b>Tâche 2</b> : exercice en interaction</td><td>3 min 30, after 2 min of preparation</td></tr>
<tr><td><b>Tâche 3</b> : expression d'un point de vue</td><td>about 4 min 30, no preparation</td></tr></table>
<div class="rule"><b>Tâche 1 in one sentence.</b> You have a guided conversation with an examiner you don't know. The examiner asks the questions, you answer about yourself: who you are, your work or studies, your family, where you live, what you like, your plans.</div>
<div class="tcf"><b>Three facts to remember.</b><ol style="margin:4px 0"><li><b>No preparation:</b> the examiner starts at once.</li><li><b>About 2 minutes:</b> short. The examiner, not you, decides when it ends.</li><li><b>A stranger:</b> you speak to someone you don't know, so you say <span class="fr">vous</span>, never <span class="fr">tu</span>.</li></ol></div>` },
      { t: "mc", topic: "format", q: "How long is Task 1?", o: ["About 2 minutes", "About 5 minutes", "About 12 minutes"], a: 0, exp: "Task 1 lasts about 2 minutes. 12 minutes is the whole speaking test (three tasks)." },
      { t: "mc", topic: "format", q: "How much preparation time do you get for Task 1?", o: ["None: it starts at once", "2 minutes", "5 minutes"], a: 0, exp: "There is no preparation in Task 1. The 2 minutes of preparation belong to Task 2." },
      { t: "mc", topic: "format", q: "Who asks the questions in Task 1?", o: ["The examiner", "You", "Another candidate"], a: 0, exp: "Task 1 is a guided interview: the examiner leads and asks, you answer. (In Task 2 you are the one who asks.)" },
      { t: "mc", topic: "format", q: "The examiner is someone you don't know. So you say…", o: ["vous", "tu", "tu or vous, it doesn't matter"], a: 0, exp: "With a stranger in a formal situation, French uses <span class='fr'>vous</span>. Using <span class='fr'>tu</span> with the examiner sounds rude or careless." },
      { t: "mc", topic: "format", q: "What are the questions in Task 1 about?", o: ["You: your life, work, family, interests, plans", "A newspaper article you read", "A debate on a social issue"], a: 0, exp: "Task 1 is about you. Giving and defending an opinion on a social issue is Task 3." },
      { t: "teach", html: `<h4>Listen to a model interview</h4><div class="info">Here is a full Task 1 the way it sounds in the exam. Valentina is from Colombia; the examiner is a man she has never met. Listen once without reading, then answer the questions. Notice how long her answers are: never one word, never a long speech.</div>` },
      { t: "listen", id: "d1", title: "Un entretien dirigé modèle",
        intro: "New words: <span class='fr'>une facture</span> = an invoice, <span class='fr'>la randonnée</span> = hiking, <span class='fr'>s'installer</span> = to settle, <span class='fr'>une offre d'emploi</span> = a job offer.",
        lines: [
          { who: "L'examinateur", v: "m", fr: "Bonjour madame. Asseyez-vous, je vous en prie. Comment vous appelez-vous ?" },
          { who: "Valentina", v: "f", fr: "Bonjour monsieur. Je m'appelle Valentina Ríos. Je suis colombienne, je viens de Medellín." },
          { who: "L'examinateur", v: "m", fr: "Enchanté. Qu'est-ce que vous faites dans la vie ?" },
          { who: "Valentina", v: "f", fr: "Je suis comptable. Je travaille dans une entreprise de transport depuis six ans. Je m'occupe surtout des factures et du budget. C'est un travail précis, mais j'aime beaucoup les chiffres." },
          { who: "L'examinateur", v: "m", fr: "Vous habitez à Medellín ?" },
          { who: "Valentina", v: "f", fr: "Oui, j'habite dans un appartement près du centre, avec mon mari et notre fils. Il a sept ans et il adore le football." },
          { who: "L'examinateur", v: "m", fr: "Et pendant votre temps libre, qu'est-ce que vous aimez faire ?" },
          { who: "Valentina", v: "f", fr: "Alors, le week-end, je fais souvent de la randonnée avec ma famille. Le mois dernier, par exemple, nous sommes allés dans un petit village magnifique. Et le soir, je lis des romans en français pour progresser." },
          { who: "L'examinateur", v: "m", fr: "Pourquoi est-ce que vous apprenez le français ?" },
          { who: "Valentina", v: "f", fr: "En fait, nous voulons nous installer au Québec l'année prochaine. Mon mari a déjà une offre d'emploi à Sherbrooke, et moi, j'aimerais continuer à travailler dans la comptabilité." },
          { who: "L'examinateur", v: "m", fr: "Très bien, merci madame." }
        ] },
      { t: "mc", topic: "listening", q: "What is Valentina's job?", o: ["She is an accountant.", "She is a transport driver.", "She is a French teacher."], a: 0, exp: "<span class='fr'>Je suis comptable.</span> She works in a transport company, but as an accountant." },
      { t: "mc", topic: "listening", q: "How long has she worked there?", o: ["Six years", "Seven years", "One year"], a: 0, exp: "<span class='fr'>depuis six ans</span>. Seven is her son's age." },
      { t: "mc", topic: "listening", q: "Why is she learning French?", o: ["Her family wants to settle in Quebec next year.", "Her company works with France.", "She reads novels for fun."], a: 0, exp: "<span class='fr'>Nous voulons nous installer au Québec l'année prochaine.</span> She reads novels to improve, but that is not her reason." },
      { t: "mc", topic: "strategy", q: "Look at her answer about free time. What did she add after the first sentence?", o: ["A real example from last month", "A question for the examiner", "A list of ten hobbies"], a: 0, exp: "<span class='fr'>Le mois dernier, par exemple, nous sommes allés…</span> A short real example makes the answer longer and more natural. You learn this method in the Stratégie section." },
      { t: "mc", topic: "strategy", q: "How long are most of her answers?", o: ["Two to four sentences", "One word", "One minute or more"], a: 0, exp: "Two to four sentences per question: enough to show your French, short enough to let the examiner ask the next question." }
    ]
  },
  /* ===================== 2. VOCABULAIRE ===================== */
  {
    id: "s2", part: 1, minutes: 18, title: "Vocabulaire : parler de soi en détail",
    exam: "The examiner's questions come back to the same six themes: identity, work or studies, family, home and town, free time, plans. Here are the phrases that make your answers precise.",
    blocks: [
      { t: "teach", html: `<h4>1. Qui vous êtes, votre travail, vos études</h4>
<div class="rule"><span class="fr">Je viens de Lagos, au Nigeria.</span> (venir de + city, au / en + country)<br>
<span class="fr">Je travaille comme infirmière.</span> = I work as a nurse (comme + job, no article)<br>
<span class="fr">Je suis ingénieur dans une entreprise de logiciels.</span><br>
<span class="fr">Je travaille dans ce domaine depuis huit ans.</span> (depuis = for / since, with the present tense)<br>
<span class="fr">Je m'occupe de la paie.</span> = I'm in charge of payroll (s'occuper de)<br>
<span class="fr">J'ai fait des études d'informatique.</span> = I studied computer science<br>
<span class="fr">Je suis en dernière année de master.</span> = I'm in the last year of my master's</div>
<div class="mistake"><b>Attention.</b> Job after <span class="fr">je suis</span> or <span class="fr">comme</span>: no article. <span class="fr">Je suis infirmière.</span> not <s>Je suis une infirmière</s>. And <span class="fr">depuis</span> takes the <b>present</b>: <span class="fr">J'habite ici depuis deux ans.</span> not <s>J'ai habité ici depuis deux ans</s>.</div>` },
      { t: "mc", topic: "work", q: "<span class='fr'>Je travaille ___ développeur web.</span>", o: ["comme", "en", "un"], a: 0, exp: "<span class='fr'>travailler comme</span> + job, with no article." },
      { t: "mc", topic: "work", q: "Correct sentence:", o: ["Je suis infirmier.", "Je suis un infirmier.", "Je suis d'infirmier."], a: 0, exp: "After <span class='fr'>je suis</span>, a job takes no article." },
      { t: "type", topic: "work", q: "Écrivez en français : <b>I have been working here for five years.</b> (start with Je travaille…)", a: ["Je travaille ici depuis cinq ans."], hint: "depuis + present tense", exp: "<span class='fr'>Je travaille ici depuis cinq ans.</span> English uses 'have been working'; French uses the present with <span class='fr'>depuis</span>." },
      { t: "gaps", topic: "work", q: "Complétez :", text: "J'ai fait des ___ de comptabilité, et maintenant je m'___ du budget dans une banque.", a: [["études"], ["occupe"]], hint: "studies / to be in charge of", exp: "Gap 1: <span class='fr'>faire des études de</span> = to study (at university). Gap 2: <span class='fr'>je m'occupe de</span> = I'm in charge of." },
      { t: "teach", html: `<h4>2. Votre famille et votre logement</h4>
<div class="rule"><span class="fr">Je suis marié et nous avons deux enfants.</span> (célibataire = single, divorcé(e), en couple)<br>
<span class="fr">Ma fille aînée a dix ans, et le plus jeune a quatre ans.</span> (aîné = eldest)<br>
<span class="fr">Mes parents vivent toujours à Manille.</span> (toujours = still)<br>
<span class="fr">Nous habitons dans un appartement de trois pièces, dans un quartier calme.</span><br>
<span class="fr">C'est une grande ville très animée, mais la circulation est difficile.</span> (animé = lively, la circulation = traffic)</div>` },
      { t: "mc", topic: "family", q: "<span class='fr'>Je ne suis pas marié, je suis ___.</span>", o: ["célibataire", "aîné", "divorcé de"], a: 0, exp: "<span class='fr'>célibataire</span> = single." },
      { t: "mc", topic: "family", q: "<span class='fr'>Mes parents vivent ___ en Inde.</span> (still)", o: ["toujours", "depuis", "déjà"], a: 0, exp: "<span class='fr'>toujours</span> here means still." },
      { t: "order", topic: "family", q: "Construisez : <b>We live in a quiet neighbourhood.</b>", w: ["Nous", "habitons", "dans", "un", "quartier", "calme."], exp: "<span class='fr'>Nous habitons dans un quartier calme.</span> The adjective comes after the noun." },
      { t: "teach", html: `<h4>3. Votre temps libre et vos projets</h4>
<div class="rule"><span class="fr">Pendant mon temps libre, je fais du sport.</span> (faire du / de la / de l' + activity)<br>
<span class="fr">Je suis passionné de cuisine.</span> = I'm passionate about cooking<br>
<span class="fr">Le week-end, j'aime me promener au bord du lac.</span><br>
<span class="fr">J'aimerais m'installer au Canada.</span> = I would like to settle in Canada<br>
<span class="fr">Je compte trouver un emploi dans mon domaine.</span> = I plan to find a job in my field<br>
<span class="fr">Mon objectif, c'est d'améliorer mon français.</span></div>
<div class="tcf"><b>Exam tip.</b> In Task 1, a question about plans (<span class="fr">Quels sont vos projets ?</span>) lets you use the future and the conditional: <span class="fr">je vais…</span>, <span class="fr">j'aimerais…</span>, <span class="fr">je compte…</span>. Different tenses show the examiner more of your French.</div>` },
      { t: "mc", topic: "free", q: "<span class='fr'>Pendant mon temps libre, je fais ___ natation.</span>", o: ["de la", "du", "la"], a: 0, exp: "<span class='fr'>la natation</span> is feminine: <span class='fr'>faire de la natation</span>." },
      { t: "mc", topic: "plans", q: "Which one means <b>I would like to settle in Canada</b>?", o: ["J'aimerais m'installer au Canada.", "J'aime m'installer au Canada.", "Je m'installe au Canada depuis."], a: 0, exp: "<span class='fr'>j'aimerais</span> (conditional) = I would like." },
      { t: "type", topic: "plans", q: "Écrivez en français : <b>I plan to find a job in my field.</b> (start with Je compte…)", a: ["Je compte trouver un emploi dans mon domaine."], alt: ["Je compte trouver un travail dans mon domaine."], hint: "compter + infinitive", exp: "<span class='fr'>Je compte trouver un emploi dans mon domaine.</span> compter + infinitive = to plan to." },
      { t: "teach", html: `<h4>4. Les mots qui relient vos idées</h4>
<div class="rule">To add: <span class="fr">et aussi</span>, <span class="fr">en plus</span><br>
To give a reason: <span class="fr">parce que</span>, <span class="fr">comme</span> (at the start of the sentence)<br>
To contrast: <span class="fr">mais</span>, <span class="fr">par contre</span><br>
To give an example: <span class="fr">par exemple</span><br>
To start an answer naturally: <span class="fr">Alors…</span>, <span class="fr">En fait…</span>, <span class="fr">Eh bien…</span></div>` },
      { t: "gaps", topic: "linkers", q: "Complétez avec la banque de mots : <b>parce que · par contre · par exemple</b>", text: "J'aime ma ville ___ elle est très verte. ___, les loyers sont chers. Il y a beaucoup de parcs, ___ le parc de la Gare.", a: [["parce que"], ["Par contre"], ["par exemple"]], hint: "reason / contrast / example", exp: "Gap 1: a reason: <span class='fr'>parce que</span>. Gap 2: a contrast: <span class='fr'>Par contre</span>. Gap 3: an example: <span class='fr'>par exemple</span>." },
      { t: "oral", kid: "o2", mode: "cue", title: "Dites-le en français", items: [
        { cue: "I work as a nurse.", fr: "Je travaille comme infirmière." },
        { cue: "I've lived here for two years.", fr: "J'habite ici depuis deux ans." },
        { cue: "I studied computer science.", fr: "J'ai fait des études d'informatique." },
        { cue: "My parents still live in Lagos.", fr: "Mes parents vivent toujours à Lagos." },
        { cue: "In my free time, I go swimming.", fr: "Pendant mon temps libre, je fais de la natation." },
        { cue: "I would like to settle in Canada.", fr: "J'aimerais m'installer au Canada." },
        { cue: "I plan to find a job in my field.", fr: "Je compte trouver un emploi dans mon domaine." } ] }
    ]
  },
  /* ===================== 3. STRATÉGIE ===================== */
  {
    id: "s3", part: 1, minutes: 20, title: "Stratégie : la méthode RDE et des réponses modèles",
    exam: "Task 1 has no preparation time, so the method has to be simple enough to use at once. Mine has three steps: Réponse, Détail, Exemple.",
    blocks: [
      { t: "teach", html: `<h4>La méthode RDE : réponse, détail, exemple</h4>
<div class="rule"><b>R</b>, <b>Réponse</b>: answer the question directly in one sentence.<br>
<b>D</b>, <b>Détail</b>: add one precise detail: how long, where, with whom, why.<br>
<b>E</b>, <b>Exemple</b>: add a short real example or a feeling, then stop.</div>
<p>Question: <span class="fr">Qu'est-ce que vous faites pendant votre temps libre ?</span></p>
<div class="mistake"><b>Too short:</b> <span class="fr">Du sport.</span></div>
<div class="model"><b>R</b> <span class="fr">Je fais beaucoup de sport, surtout du vélo.</span> <b>D</b> <span class="fr">Je roule le dimanche matin avec un groupe de mon quartier.</span> <b>E</b> <span class="fr">La semaine dernière, par exemple, nous avons fait quarante kilomètres au bord du fleuve.</span></div>
<div class="tcf"><b>Stratégie TCF, tâche 1.</b> The examiner is listening for clear, connected answers, not a long speech. Three sentences per question is ideal: the examiner can ask more questions, and you show more of your French.</div>` },
      { t: "mc", topic: "strategy", q: "<span class='fr'>Vous habitez où ?</span> Best answer:", o: ["J'habite à Pune, en Inde, dans un quartier calme près de l'université. J'aime bien ce quartier parce qu'il y a beaucoup d'arbres.", "À Pune.", "J'habite à Pune. Pune est une ville. Pune est en Inde. Pune est grande. Pune a des arbres."], a: 0, exp: "Answer, detail, reason, linked with <span class='fr'>parce que</span>. The second answer is one word. The third repeats the same short pattern without linking words." },
      { t: "mc", topic: "strategy", q: "Which part of this answer is the <b>Exemple</b>? <span class='fr'>Je suis infirmière depuis cinq ans. Je travaille aux urgences, la nuit. Hier, par exemple, j'ai soigné un enfant qui s'était cassé le bras.</span>", o: ["Hier, par exemple, j'ai soigné un enfant…", "Je suis infirmière depuis cinq ans.", "Je travaille aux urgences, la nuit."], a: 0, exp: "R = the job; D = where and when; E = a real moment from yesterday, introduced with <span class='fr'>par exemple</span>." },
      { t: "teach", html: `<h4>Varier les temps : un petit plus</h4>
<div class="rule">Use the tense the question calls for, then add one other tense if it fits:<br>
Present for facts: <span class="fr">Je travaille dans une banque.</span><br>
Passé composé for your example: <span class="fr">L'année dernière, j'ai changé de poste.</span><br>
Future or conditional for plans: <span class="fr">Je vais commencer un nouveau cours. J'aimerais devenir manager.</span></div>
<div class="tcf">One correct passé composé in your example is better than three wrong subjunctives. Choose French you are sure of.</div>` },
      { t: "mc", topic: "tenses", q: "Which sentence works best as an <b>Exemple</b> in the past?", o: ["L'été dernier, nous sommes allés à la mer avec mes cousins.", "L'été dernier, nous allons à la mer avec mes cousins.", "L'été dernier, nous irons à la mer avec mes cousins."], a: 0, exp: "<span class='fr'>L'été dernier</span> = last summer, so the passé composé: <span class='fr'>nous sommes allés</span> (aller takes être)." },
      { t: "type", topic: "tenses", q: "Mettez au passé composé : <span class='fr'>Le mois dernier, je (commencer) un nouveau travail.</span>", a: ["Le mois dernier, j'ai commencé un nouveau travail."], hint: "avoir + participle", exp: "<span class='fr'>Le mois dernier, j'ai commencé un nouveau travail.</span> commencer takes avoir; je becomes j' before ai." },
      { t: "teach", kid: "st1", html: `<h4>Gagner du temps, faire répéter</h4>
<div class="rule"><b>To think for a second</b> (say it, don't stay silent): <span class="fr">C'est une bonne question.</span> <span class="fr">Alors, voyons…</span> <span class="fr">Eh bien, en fait…</span><br>
<b>If you didn't understand:</b> <span class="fr">Pardon, pourriez-vous répéter la question, s'il vous plaît ?</span><br>
<b>If you missed one word:</b> <span class="fr">Excusez-moi, que veut dire « … » ?</span></div>
<div class="mistake"><b>Avoid in Task 1.</b><ul style="margin:4px 0"><li>One-word answers: the examiner hears too little French to judge.</li><li>Reciting a long text learned by heart: it sounds unnatural and often doesn't answer the exact question.</li><li><span class="fr">tu</span> with the examiner, or switching to English.</li><li>Long silences: say <span class="fr">Alors…</span> and start with the Réponse.</li></ul></div>
<div class="rule"><b>Modèle à réutiliser</b> (change the words in … for your own):<ul style="margin:4px 0"><li><span class="fr">Je m'appelle … Je viens de …, en / au …</span></li><li><span class="fr">Je travaille comme … depuis … ans. Je m'occupe de …</span></li><li><span class="fr">Je suis marié(e) / célibataire. J'ai … enfant(s).</span></li><li><span class="fr">Pendant mon temps libre, je … Le week-end dernier, par exemple, j'ai …</span></li><li><span class="fr">J'apprends le français parce que … J'aimerais …</span></li></ul></div>` },
      { t: "mc", topic: "repair", q: "You didn't understand the examiner's question. You say:", o: ["Pardon, pourriez-vous répéter la question, s'il vous plaît ?", "Quoi ?", "Tu peux répéter ?"], a: 0, exp: "Polite, with <span class='fr'>vous</span>. <span class='fr'>Quoi ?</span> is too familiar, and <span class='fr'>tu</span> is wrong with the examiner." },
      { t: "mc", topic: "repair", q: "You need two seconds to think. Best start:", o: ["C'est une bonne question. Alors…", "(silence)", "Euh… I don't know…"], a: 0, exp: "A French filler keeps the conversation going while you think. Silence and English both cut the exchange." },
      { t: "order", topic: "strategy", q: "Put the answer in RDE order (Réponse, Détail, Exemple): <b>Question: Vous aimez votre travail ?</b>", w: ["Oui, j'aime beaucoup mon travail.", "Je travaille avec des enfants, et chaque jour est différent.", "Hier, par exemple, nous avons fait une sortie au musée."], exp: "R: <span class='fr'>Oui, j'aime beaucoup mon travail.</span> D: <span class='fr'>Je travaille avec des enfants…</span> E: <span class='fr'>Hier, par exemple…</span>" },
      { t: "teach", html: `<h4>Trois réponses modèles</h4><div class="info">Listen to each model, then read it. Each one follows RDE. Tap any word you don't know.</div>
<p><b>Q :</b> <span class="fr">Parlez-moi de votre famille.</span></p>
<div class="model"><span class="fr">Je suis marié et nous avons deux filles de six et neuf ans. Ma femme est pharmacienne, et moi, je suis professeur de mathématiques. Le soir, nous dînons toujours ensemble : c'est le moment où les filles racontent leur journée.</span></div>
<p><b>Q :</b> <span class="fr">Décrivez la ville où vous habitez.</span></p>
<div class="model"><span class="fr">J'habite à Accra, la capitale du Ghana. C'est une ville très animée, avec de grands marchés et des plages. Par contre, la circulation est difficile : le matin, il me faut une heure pour aller au bureau.</span></div>
<p><b>Q :</b> <span class="fr">Quels sont vos projets pour l'avenir ?</span></p>
<div class="model"><span class="fr">Mon objectif principal, c'est de m'installer au Canada avec ma famille. Je compte d'abord trouver un emploi dans l'informatique, à Montréal ou à Ottawa. Ensuite, j'aimerais reprendre des études pour devenir chef de projet.</span></div>` },
      { t: "oral", kid: "o3", mode: "repeat", title: "Répétez les réponses modèles", items: [
        { fr: "Je suis marié et nous avons deux filles de six et neuf ans.", en: "R: the answer" },
        { fr: "Le soir, nous dînons toujours ensemble.", en: "E: a real moment" },
        { fr: "C'est une ville très animée, avec de grands marchés et des plages.", en: "D: the detail" },
        { fr: "Par contre, la circulation est difficile.", en: "a contrast" },
        { fr: "Mon objectif principal, c'est de m'installer au Canada avec ma famille.", en: "R: the answer" },
        { fr: "Ensuite, j'aimerais reprendre des études pour devenir chef de projet.", en: "a plan with the conditional" } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mi-temps : quatre questions rapides", isBreak: true },
  /* ===================== 4. SIMULATION 1 ===================== */
  {
    id: "s4", part: 2, minutes: 10, title: "Simulation 1 : une réponse, trois fois",
    exam: "In the exam you answer once, without preparation. Here you first train the most common question three times, with less time each round, until it flows.",
    blocks: [
      { t: "teach", html: `<div class="info">Start with the question almost every Task 1 begins with: <span class="fr">Présentez-vous, s'il vous plaît.</span> Use RDE for each part of your life: name and origin, work or studies, family. Don't write a text first: speak, listen, improve.</div>` },
      { t: "oral", kid: "o4", mode: "talk", title: "Présentez-vous, 3 fois", questions: ["<span class=\"fr\">Comment vous appelez-vous ?</span>", "<span class=\"fr\">Vous venez d'où ?</span>", "<span class=\"fr\">Qu'est-ce que vous faites dans la vie ?</span>", "<span class=\"fr\">Vous avez une famille ?</span>"], prompt: "Présentez-vous, s'il vous plaît.", rounds: [60, 45, 35], check: "Did you use RDE (answer, detail, example)? vous, never tu? depuis + present? One linking word (parce que, par contre, par exemple)? Fix one thing and go again.", model: "Je m'appelle Vikram Rao. Je viens de Pune, en Inde, mais j'habite à Dubaï depuis trois ans. Je travaille comme ingénieur dans une entreprise de logiciels : je m'occupe des applications mobiles. Je suis marié et nous avons un fils de deux ans. Le week-end dernier, par exemple, nous l'avons emmené à la plage pour la première fois." },
      { t: "mc", topic: "strategy", q: "After your three rounds: in round 3, what should be different from round 1?", o: ["The same content, said more smoothly with fewer pauses", "Completely new content", "Fewer sentences, only the Réponse"], a: 0, exp: "Same content, less time: the goal is fluency. In the exam, this is what makes you sound at ease." }
    ]
  },
  /* ===================== 5. SIMULATION 2 ===================== */
  {
    id: "s5", part: 2, minutes: 10, title: "Simulation 2 : les questions de relance",
    exam: "The examiner often follows up on what you just said: why, how, since when. A follow-up is good news: it means your answer gave the examiner something to ask about.",
    blocks: [
      { t: "teach", html: `<div class="rule"><b>Common follow-ups</b> after your answer:<br>
<span class="fr">Pourquoi ?</span> → give a reason with <span class="fr">parce que</span>.<br>
<span class="fr">Depuis combien de temps ?</span> → <span class="fr">depuis</span> + time, present tense.<br>
<span class="fr">Qu'est-ce qui vous plaît dans… ?</span> (What do you like about…?) → <span class="fr">Ce qui me plaît, c'est…</span><br>
<span class="fr">Et c'est difficile ?</span> → <span class="fr">Oui, un peu, parce que… / Non, pas vraiment, parce que…</span></div>` },
      { t: "mc", topic: "followup", q: "You said you work in a hotel. The examiner asks <span class='fr'>Qu'est-ce qui vous plaît dans ce travail ?</span> Best answer:", o: ["Ce qui me plaît, c'est le contact avec les clients du monde entier. Hier, par exemple, j'ai aidé une famille japonaise à organiser sa visite.", "Oui.", "Je travaille dans un hôtel."], a: 0, exp: "<span class='fr'>Ce qui me plaît, c'est…</span> answers the exact question, then an example. The third answer only repeats what you already said." },
      { t: "mc", topic: "followup", q: "<span class='fr'>Depuis combien de temps vous apprenez le français ?</span>", o: ["J'apprends le français depuis deux ans.", "J'ai appris le français depuis deux ans.", "J'apprends le français il y a deux ans."], a: 0, exp: "<span class='fr'>depuis</span> + present for something that is still going on." },
      { t: "type", topic: "followup", q: "Complétez la réponse : <span class='fr'>Ce qui me ___, c'est l'ambiance de la ville.</span>", a: ["plaît"], alt: ["plait"], hint: "Qu'est-ce qui vous plaît… ?", exp: "<span class='fr'>Ce qui me plaît, c'est…</span> repeats the verb of the question: plaire." },
      { t: "oral", kid: "o5", mode: "cue", title: "Réponse rapide à la relance", intro: "Each cue is a follow-up question in English. Say a full French answer starting with the phrase you learned.", items: [
        { cue: "Why are you learning French? (because you want to work in Canada)", fr: "Parce que je veux travailler au Canada." },
        { cue: "Since when have you lived in your city? (four years)", fr: "J'habite dans ma ville depuis quatre ans." },
        { cue: "What do you like about your neighbourhood? (it's quiet)", fr: "Ce qui me plaît, c'est que mon quartier est calme." },
        { cue: "Is your job difficult? (a little, because the days are long)", fr: "Oui, un peu, parce que les journées sont longues." },
        { cue: "Sorry, could you repeat the question, please?", fr: "Pardon, pourriez-vous répéter la question, s'il vous plaît ?" } ] },
      { t: "oral", kid: "o5b", mode: "talk", title: "Votre travail ou vos études, avec relances", questions: ["<span class=\"fr\">Qu'est-ce que vous faites dans la vie ?</span>", "<span class=\"fr\">Depuis combien de temps ?</span>", "<span class=\"fr\">Qu'est-ce qui vous plaît dans ce travail ?</span>", "<span class=\"fr\">Et c'est difficile ?</span>"], prompt: "Parlez-moi de votre travail ou de vos études.", rounds: [60, 45, 35], check: "One answer per follow-up, two or three sentences each? Ce qui me plaît, c'est…? depuis + present? A real example?", model: "Je suis professeure d'anglais dans un lycée depuis sept ans. Ce qui me plaît, c'est de voir les élèves progresser. Par exemple, cette année, une élève très timide a présenté un exposé devant toute l'école. C'est parfois difficile, parce que les classes sont grandes, mais j'adore ce métier." }
    ]
  },
  /* ===================== 6. SIMULATION 3: FULL INTERVIEW ===================== */
  {
    id: "s6", part: 2, minutes: 10, tcf: true, title: "Simulation 3 : l'entretien complet",
    exam: "This is Task 1 as in the exam: questions one after the other, no preparation, about 2 minutes in total. Press Écouter, then answer at once.",
    blocks: [
      { t: "teach", html: `<div class="info">Exam conditions: hide your notes, sit up, speak to the screen as if the examiner were in front of you. For each question, press <b>Écouter</b>, then <b>Enregistrer</b> and answer with RDE. After all seven, listen to yourself and compare with the models.</div>` },
      { t: "recorder", key: "main" },
      { t: "mc", topic: "strategy", q: "Listen to your recordings. Which problem matters most to fix first?", o: ["Answers of one sentence or long silences", "One small accent mistake", "A word you said a little slowly"], a: 0, exp: "Short answers and silences cost the most in Task 1: the examiner needs to hear enough French. Small slips matter less than a full, connected answer." }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 35, homework: true, title: "Travail supplémentaire",
    exam: "Do it today or tomorrow. The goal: on exam day, every Task 1 question feels familiar.",
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b><br><b>Mots actifs</b> (use them in Task 1): <span class=\"fr\">travailler comme</span>, <span class=\"fr\">depuis</span>, <span class=\"fr\">s'occuper de</span>, <span class=\"fr\">faire des études de</span>, <span class=\"fr\">célibataire</span>, <span class=\"fr\">marié</span>, <span class=\"fr\">un quartier calme</span>, <span class=\"fr\">animé</span>, <span class=\"fr\">pendant mon temps libre</span>, <span class=\"fr\">j'aimerais</span>, <span class=\"fr\">je compte</span>, <span class=\"fr\">s'installer</span>, <span class=\"fr\">parce que</span>, <span class=\"fr\">par contre</span>, <span class=\"fr\">par exemple</span>, <span class=\"fr\">Ce qui me plaît, c'est…</span>, <span class=\"fr\">Pourriez-vous répéter la question ?</span><br><b>Mots à reconnaître</b>: <span class=\"fr\">une facture</span>, <span class=\"fr\">la paie</span>, <span class=\"fr\">aîné</span>, <span class=\"fr\">la circulation</span>, <span class=\"fr\">une offre d'emploi</span>, <span class=\"fr\">la randonnée</span>, <span class=\"fr\">un domaine</span></div>" },
      { t: "teach", html: `<p>Your extra work, about 35 minutes:</p>
<ol><li><b>Drills</b> (8 questions).</li><li><b>Writing:</b> your own answers to the Task 1 themes, to speak from later.</li><li><b>Speaking:</b> three questions, recorded.</li><li><b>Quick answers out loud.</b></li></ol>
<h4>Part 1: drills</h4>` },
      { t: "mc", topic: "work", q: "<span class='fr'>Je suis ___ depuis 2019.</span>", o: ["informaticienne", "une informaticienne", "comme informaticienne"], a: 0, exp: "After <span class='fr'>je suis</span>: the job, no article." },
      { t: "mc", topic: "format", q: "Task 2 of the speaking test gives you…", o: ["2 minutes of preparation", "No preparation, like Task 1", "10 minutes of preparation"], a: 0, exp: "Task 2: 2 minutes of preparation, then 3 min 30 of interaction. Task 1 and Task 3 have none." },
      { t: "type", topic: "plans", q: "Écrivez en français : <b>My goal is to improve my French.</b>", a: ["Mon objectif, c'est d'améliorer mon français."], alt: ["Mon objectif est d'améliorer mon français."], hint: "Mon objectif, c'est de…", exp: "<span class='fr'>Mon objectif, c'est d'améliorer mon français.</span> de becomes d' before a vowel." },
      { t: "type", topic: "work", q: "Écrivez en français : <b>I'm in charge of the budget.</b>", a: ["Je m'occupe du budget."], hint: "s'occuper de + le", exp: "<span class='fr'>Je m'occupe du budget.</span> de + le = du." },
      { t: "gaps", topic: "linkers", q: "Complétez :", text: "J'adore ma ville. ___, l'hiver est très long. Le week-end, ___ exemple, je vais au marché.", a: [["Par contre"], ["par"]], hint: "contrast / example", exp: "Gap 1: a contrast: <span class='fr'>Par contre</span>. Gap 2: <span class='fr'>par exemple</span>." },
      { t: "mc", topic: "repair", q: "You missed one word, <span class='fr'>loisirs</span>. You ask:", o: ["Excusez-moi, que veut dire « loisirs » ?", "Loisirs ?? Je ne sais pas.", "Next question, please."], a: 0, exp: "Ask politely in French and keep the conversation going. (<span class='fr'>les loisirs</span> = free-time activities.)" },
      { t: "order", topic: "tenses", q: "Construisez : <b>Last year, I changed jobs.</b>", w: ["L'année", "dernière,", "j'ai", "changé", "de", "travail."], exp: "<span class='fr'>L'année dernière, j'ai changé de travail.</span> changer de + noun, no article." },
      { t: "mc", topic: "strategy", q: "Which answer follows RDE? <span class='fr'>Vous aimez cuisiner ?</span>", o: ["Oui, j'adore cuisiner, surtout des plats de mon pays. Je cuisine tous les dimanches pour toute la famille. Dimanche dernier, par exemple, j'ai préparé un grand tajine.", "Oui, j'aime cuisiner. J'aime cuisiner. C'est bien.", "Cuisiner."], a: 0, exp: "Réponse (j'adore cuisiner), Détail (tous les dimanches, pour la famille), Exemple (dimanche dernier)." },
      { t: "teach", html: `<h4>Part 2: writing</h4><div class="info">Writing your answers once helps you find the words. <b>Do not learn the text by heart</b>: in the exam, speak from the ideas, not from memory.</div>` },
      { t: "write", id: "w1", title: "Mes réponses pour la tâche 1",
        prompt: "Write your own answers, in RDE, to three Task 1 questions: <b>Qu'est-ce que vous faites dans la vie ?</b>, <b>Parlez-moi de votre famille.</b>, <b>Quels sont vos projets ?</b> Write <b>100 to 150 words</b> in total, about the real you.",
        checklist: ["Your job or studies, with comme or depuis", "Your family", "One example in the past (passé composé)", "One plan with j'aimerais, je compte or je vais", "Two linking words (parce que, par contre, par exemple, mais)"],
        checks: [
          function(t){ return / (comme|depuis) /.test(t); },
          function(t){ return / (marié|mariée|célibataire|enfant|enfants|famille|parents|mari|femme|frère|soeur|fils|fille) /.test(t); },
          function(t){ return / (j'ai|nous avons|je suis|nous sommes) [a-zéèêàâîôûç]+(é|ée|és|i|u|it|is|ert|ts) /.test(t); },
          function(t){ return / (j'aimerais|je compte|je vais|nous voulons|je voudrais) /.test(t); },
          function(t){ return ((t.match(/ (parce que|par contre|par exemple|mais|en plus) /g)||[]).length >= 2); }
        ],
        min: 100, max: 150,
        model: "Je suis infirmière depuis cinq ans dans un hôpital de Manille. Je travaille aux urgences, souvent la nuit. C'est fatigant, mais j'aime beaucoup aider les patients. Je suis mariée et nous avons un fils de quatre ans. Mon mari est mécanicien dans un garage. Le week-end, nous allons souvent chez mes parents, parce qu'ils habitent tout près. Dimanche dernier, par exemple, nous avons fêté l'anniversaire de ma mère tous ensemble. Mon projet principal, c'est de m'installer au Canada. Je compte passer l'équivalence de mon diplôme d'infirmière, et ensuite j'aimerais travailler dans un hôpital à Winnipeg. Par contre, je dois d'abord améliorer mon français !" },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: quick answers out loud</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : tout ensemble", items: [
        { cue: "I come from Cali, in Colombia.", fr: "Je viens de Cali, en Colombie." },
        { cue: "I work as an accountant.", fr: "Je travaille comme comptable." },
        { cue: "I've been married for ten years.", fr: "Je suis marié depuis dix ans." },
        { cue: "What I like is the contact with people.", fr: "Ce qui me plaît, c'est le contact avec les gens." },
        { cue: "Last month, for example, I visited Quebec City.", fr: "Le mois dernier, par exemple, j'ai visité Québec." },
        { cue: "I would like to settle in Canada.", fr: "J'aimerais m'installer au Canada." } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "L'examinateur commence : 4 questions",
      seconds: 25,
      how: "Press <b>Écouter</b>, then <b>Enregistrer</b> and answer with the truth about you, in two sentences.",
      questions: [
        { q: "Comment vous appelez-vous ?", en: "What is your name? Add where you are from.", model: "Je m'appelle Aïssatou Ba. Je viens de Dakar, au Sénégal." },
        { q: "Quelles langues parlez-vous ?", en: "Which languages do you speak?", model: "Je parle wolof, anglais et un peu de français. Le wolof, c'est ma langue maternelle." },
        { q: "Depuis combien de temps apprenez-vous le français ?", en: "How long have you been learning French?", model: "J'apprends le français depuis deux ans. Je prends des cours le soir, après le travail." },
        { q: "Vous habitez seule ?", en: "Do you live alone?", model: "Non, j'habite avec ma sœur. Nous partageons un appartement près de l'université." }
      ],
      check: "Two sentences each? depuis + present? vous with the examiner? Record once more."
    },
    main: {
      title: "Simulation d'examen : tâche 1 complète",
      seconds: 20,
      how: "Seven questions, as in a real Task 1. Press <b>Écouter</b>, then <b>Enregistrer</b> at once and answer with RDE.",
      questions: [
        { q: "Bonjour. Présentez-vous, s'il vous plaît.", en: "Hello. Please introduce yourself.", model: "Bonjour madame. Je m'appelle Carlos Mendoza. Je viens de Lima, au Pérou, et j'ai trente-quatre ans." },
        { q: "Qu'est-ce que vous faites dans la vie ?", en: "What do you do for a living?", model: "Je travaille comme électricien depuis dix ans. Je m'occupe surtout des installations dans les nouveaux immeubles." },
        { q: "Parlez-moi de votre famille.", en: "Tell me about your family.", model: "Je suis marié et nous avons une fille de cinq ans. Ma femme est infirmière. Le dimanche, nous allons toujours chez mes parents." },
        { q: "Décrivez la ville où vous habitez.", en: "Describe the city where you live.", model: "Lima est une très grande ville au bord de l'océan. Il y a des plages et une cuisine excellente. Par contre, la circulation est terrible." },
        { q: "Qu'est-ce que vous faites pendant votre temps libre ?", en: "What do you do in your free time?", model: "Je joue au football avec des collègues. Samedi dernier, par exemple, nous avons gagné un petit tournoi." },
        { q: "Pourquoi est-ce que vous apprenez le français ?", en: "Why are you learning French?", model: "Parce que nous voulons nous installer au Canada. Au Québec, le français est indispensable pour travailler." },
        { q: "Quels sont vos projets pour les prochaines années ?", en: "What are your plans for the next few years?", model: "Je compte obtenir ma résidence permanente. Ensuite, j'aimerais ouvrir ma propre entreprise d'électricité." }
      ],
      check: "R, D, E? Did you start at once, without silence? vous, never tu?"
    },
    hw: {
      title: "À l'oral : 3 questions, 45 secondes chacune",
      seconds: 45,
      questions: [
        { q: "Parlez-moi de votre travail ou de vos études.", en: "Tell me about your work or studies.", model: "Je suis étudiante en master de gestion à Nairobi. Je suis en dernière année. Ce qui me plaît, c'est le travail en équipe. Le mois dernier, par exemple, nous avons présenté un projet à une vraie entreprise." },
        { q: "Racontez-moi votre dernier week-end.", en: "Tell me about your last weekend.", model: "Samedi, je suis allée au marché avec ma mère, puis nous avons cuisiné ensemble. Dimanche, je me suis reposée et j'ai regardé un film français pour progresser." },
        { q: "Qu'est-ce que vous aimez dans votre ville ?", en: "What do you like about your city?", model: "Ce qui me plaît, c'est l'énergie de Nairobi : il y a toujours quelque chose à faire. Par contre, les embouteillages sont fatigants. J'aimerais habiter un jour dans une ville plus calme." }
      ],
      check: "Speak for the full 45 seconds. Did you use one past example and one linking word in each answer?"
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  format: { label: "Le format de la tâche 1", rule: "Task 1: guided interview, about 2 minutes, no preparation, an examiner you don't know (vous). The examiner asks questions about you.", items: [
    { t: "mc", q: "Task 1 preparation time:", o: ["none", "2 minutes"], a: 0, exp: "No preparation in Task 1." },
    { t: "mc", q: "Task 1 length:", o: ["about 2 minutes", "about 5 minutes"], a: 0, exp: "About 2 minutes." },
    { t: "mc", q: "With the examiner you say:", o: ["vous", "tu"], a: 0, exp: "vous: a stranger, a formal situation." } ] },
  work: { label: "Parler de son travail", rule: "travailler comme + job (no article); je suis + job (no article); depuis + present; s'occuper de; faire des études de.", items: [
    { t: "mc", q: "<span class='fr'>Je suis ___ .</span>", o: ["comptable", "un comptable"], a: 0, exp: "No article after je suis." },
    { t: "type", q: "Écrivez en français : <b>I work as a driver.</b>", a: ["Je travaille comme chauffeur."], hint: "comme", exp: "<span class='fr'>Je travaille comme chauffeur.</span>" },
    { t: "type", q: "Écrivez en français : <b>I've lived here for three years.</b>", a: ["J'habite ici depuis trois ans."], hint: "depuis + present", exp: "<span class='fr'>J'habite ici depuis trois ans.</span>" } ] },
  family: { label: "Famille et logement", rule: "marié(e), célibataire, aîné(e); mes parents vivent toujours à…; un quartier calme, une ville animée.", items: [
    { t: "mc", q: "single", o: ["célibataire", "marié"], a: 0, exp: "<span class='fr'>célibataire</span>" },
    { t: "mc", q: "a lively city", o: ["une ville animée", "une ville aînée"], a: 0, exp: "<span class='fr'>animée</span> = lively" } ] },
  free: { label: "Le temps libre", rule: "faire du / de la / de l' + activity; pendant mon temps libre; être passionné de.", items: [
    { t: "mc", q: "<span class='fr'>Je fais ___ vélo.</span>", o: ["du", "de la"], a: 0, exp: "<span class='fr'>le vélo</span>: du vélo." } ] },
  plans: { label: "Les projets", rule: "j'aimerais + infinitive; je compte + infinitive; je vais + infinitive; mon objectif, c'est de…", items: [
    { t: "type", q: "Écrivez en français : <b>I would like to settle in Canada.</b>", a: ["J'aimerais m'installer au Canada."], hint: "j'aimerais", exp: "<span class='fr'>J'aimerais m'installer au Canada.</span>" } ] },
  linkers: { label: "Les mots de liaison", rule: "parce que (reason), par contre / mais (contrast), par exemple (example), en plus (addition).", items: [
    { t: "mc", q: "To give a contrast:", o: ["par contre", "par exemple"], a: 0, exp: "<span class='fr'>par contre</span> = on the other hand." } ] },
  strategy: { label: "La méthode RDE", rule: "Réponse (one direct sentence), Détail (how long, where, with whom, why), Exemple (a short real moment or a feeling). Two to four sentences per question.", items: [
    { t: "mc", q: "<span class='fr'>Vous aimez votre ville ?</span> Best answer:", o: ["Oui, beaucoup, parce qu'elle est très verte. Hier, par exemple, j'ai fait un pique-nique au parc.", "Oui."], a: 0, exp: "Réponse, reason, example." } ] },
  tenses: { label: "Varier les temps", rule: "Present for facts, passé composé for your example (hier, le mois dernier), j'aimerais / je vais for plans.", items: [
    { t: "mc", q: "<span class='fr'>Hier, je ___ au cinéma.</span>", o: ["suis allé", "vais"], a: 0, exp: "hier: passé composé." } ] },
  repair: { label: "Gagner du temps, faire répéter", rule: "C'est une bonne question. Alors… / Pardon, pourriez-vous répéter la question, s'il vous plaît ? / Que veut dire « … » ?", items: [
    { t: "type", q: "Écrivez : <b>Sorry, could you repeat the question, please?</b>", a: ["Pardon, pourriez-vous répéter la question, s'il vous plaît ?"], alt: ["Pardon, pouvez-vous répéter la question, s'il vous plaît ?"], hint: "pourriez-vous", exp: "<span class='fr'>Pardon, pourriez-vous répéter la question, s'il vous plaît ?</span>" } ] },
  followup: { label: "Les questions de relance", rule: "Pourquoi ? → parce que… / Depuis combien de temps ? → depuis + present / Qu'est-ce qui vous plaît… ? → Ce qui me plaît, c'est…", items: [
    { t: "mc", q: "<span class='fr'>Qu'est-ce qui vous plaît dans votre quartier ?</span>", o: ["Ce qui me plaît, c'est le calme.", "Oui, il me plaît."], a: 0, exp: "Answer the exact question: <span class='fr'>Ce qui me plaît, c'est…</span>" } ] }
};

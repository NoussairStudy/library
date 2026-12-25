/* LinguaSolo – TEF Canada training (exam training only), Lesson 1: Expression orale, section A (obtenir des informations).
   Four sections: Info, Vocabulaire, Stratégie (with model answers), Simulation. Original content (ads, calls, names).
   Facts checked 2026-12-25 on Le français des affaires (lefrancaisdesaffaires.fr): TEF Canada page (speaking 15 min, A 5 min, B 10 min),
   official speaking examples 2024 (A: you read an ad, you phone for more information, about ten questions, formal conversation),
   examiner booklet 2024 (examiner plays the advertiser, gives partial answers; criteria: relevance of questions,
   initiative and handling the unexpected, quality of the exchange). */
const LESSON = {
  id: "tef-x-l01",
  exam: "tef",
  course: "TEF Canada : entraînement à l'examen",
  number: 1,
  total: 18,
  title: "Expression orale, section A : obtenir des informations",
  subtitle: "How Section A works, the question forms you need on the phone, a method to ask ten good questions, and three timed simulations",
  partNames: { 1: "Partie 1 : Info, vocabulaire, stratégie", 2: "Partie 2 : Simulation", 3: "Après la leçon" },
  short: { s1: "Info", s2: "Vocabulaire", s3: "Stratégie", s4: "Simulation 1", s5: "Simulation 2", s6: "Simulation 3", hw: "Travail supplémentaire" },
  canSay: [
    "Explain how TEF Section A works: a 5-minute phone call about an ad, about ten questions.",
    "Open the call politely: <span class='fr'>Je vous appelle au sujet de votre annonce.</span>",
    "Ask direct and polite questions: <span class='fr'>Pourriez-vous me dire combien coûte… ?</span>",
    "Plan ten questions in seconds with the five families: quoi, où, quand, combien, comment.",
    "Ask for details after a vague answer: <span class='fr'>Pourriez-vous préciser, s'il vous plaît ?</span>",
    "React to a problem and find a solution, then close the call."
  ],
  introHtml: "<div class='info'>Welcome to the TEF Canada training. This course is <b>exam training only</b>: it does not teach French from the start. Each lesson trains <b>one part</b> of the exam in four sections: <b>Info</b> (how the part works), <b>Vocabulaire</b> (the words it needs), <b>Stratégie</b> (a method with model answers) and <b>Simulation</b> (timed practice in exam conditions).<br><br>Lesson 1 is Section A of the speaking test: you phone about an advertisement to get information. It is the first part of the speaking test, and the one where a clear method makes the biggest difference. The lesson takes about <b>75 minutes</b>, plus your <b>extra work</b>. You need a microphone for the simulations; if you don't have one, speak out loud anyway.</div>",
  aboutHtml: "<h3>Why this part matters</h3><p>In Section A, <b>you</b> lead: the examiner only answers. A candidate who runs out of questions after two minutes loses most of the task. With a method to plan about ten questions and to react to each answer, Section A becomes one of the most predictable parts of the TEF.</p>",
  breakHtml: "<div class='info'>Half-time check before the simulations. You hear four answers from the person in the ad. For each one, say the <b>question</b> that gets this answer, out loud, then listen to yourself.</div>",
  nextLesson: "Leçon 2 (compréhension écrite : les documents de la vie quotidienne)",
  videos: {},
  stages: [
  /* ===================== 1. INFO ===================== */
  {
    id: "s1", part: 1, minutes: 12, title: "Info : comment se passe la section A",
    exam: "Everything in this box comes from the official pages of Le français des affaires, who make the TEF (TEF Canada page, official speaking examples and examiner booklet, 2024).",
    blocks: [
      { t: "teach", html: `<div class="info"><b>The speaking test in numbers.</b> The TEF Canada speaking test (expression orale) lasts <b>15 minutes</b> and has <b>two sections</b>, face to face with an examiner.</div>
<table class="plan"><tr><td><b>Section A</b> : obtenir des informations</td><td>5 min</td></tr>
<tr><td><b>Section B</b> : présenter un document et convaincre</td><td>10 min</td></tr></table>
<div class="rule"><b>Section A in one sentence.</b> You have read an advertisement (a job, a course, an apartment, an activity…), you are interested, and you phone to get more information. The examiner plays the person you call. The instructions ask you to ask <b>about ten questions</b>.</div>
<div class="tcf"><b>How the examiner plays it.</b><ol style="margin:4px 0"><li>The examiner answers but does <b>not</b> ask you questions: you lead the conversation.</li><li>Some answers are <b>partial on purpose</b>, so that you ask for details.</li><li>It is a <b>formal</b> phone call: <span class="fr">vous</span>, polite openings and closings.</li><li>At 5 minutes the examiner ends the call naturally.</li></ol></div>
<div class="rule"><b>What is assessed</b> (official criteria): the <b>relevance of your questions</b>, your <b>initiative and how you handle the unexpected</b>, and the <b>quality of the exchange</b>.</div>` },
      { t: "mc", topic: "format", q: "How long is Section A?", o: ["5 minutes", "10 minutes", "15 minutes"], a: 0, exp: "Section A lasts 5 minutes. 10 minutes is Section B, 15 minutes the whole speaking test." },
      { t: "mc", topic: "format", q: "In Section A, who asks the questions?", o: ["You", "The examiner", "Both, one after the other"], a: 0, exp: "You phone to get information, so you ask. The examiner only answers." },
      { t: "mc", topic: "format", q: "How many questions do the instructions ask for?", o: ["About ten", "Two or three", "As many as possible, at least thirty"], a: 0, exp: "The official instructions say: ask about ten questions (une dizaine de questions)." },
      { t: "mc", topic: "format", q: "The examiner gives you a vague answer. Why?", o: ["To see if you ask for details", "Because the examiner doesn't know", "To end the call early"], a: 0, exp: "Partial answers are part of the task: asking for details shows initiative, one of the three criteria." },
      { t: "mc", topic: "format", q: "Which one is <b>not</b> an official criterion for Section A?", o: ["Speaking very fast", "The relevance of your questions", "How you handle the unexpected"], a: 0, exp: "The criteria are: relevance of the questions, initiative and handling the unexpected, quality of the exchange. Speed is not one of them." },
      { t: "teach", html: `<h4>Listen to a model call</h4>
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Camp de jour Les Érables, Gatineau.</span> <span class="fr">Nous recherchons des animateurs et des animatrices pour l'été.</span> <span class="fr">18 ans et plus.</span> <span class="fr">Contactez Madame Ouellet.</span></p></div>
<p class="small">un camp de jour = a summer day camp for children, un animateur / une animatrice = a group leader.</p>
<div class="info">Kwesi read this ad and phones Madame Ouellet. Listen once, then answer the questions. Notice: he never asks about what the ad already says (the town, the age), and he asks for details when an answer is vague.</div>` },
      { t: "listen", id: "d1", title: "Un appel modèle : le camp de jour",
        intro: "New words: <span class='fr'>une formation</span> = training, <span class='fr'>poser sa candidature</span> = to apply, <span class='fr'>un courriel</span> = an email (Canada).",
        lines: [
          { who: "Mme Ouellet", v: "f", fr: "Camp de jour Les Érables, bonjour !" },
          { who: "Kwesi", v: "m", fr: "Bonjour madame. Je vous appelle au sujet de votre annonce pour un poste d'animateur. Je voudrais avoir quelques renseignements, s'il vous plaît." },
          { who: "Mme Ouellet", v: "f", fr: "Oui, bien sûr, je vous écoute." },
          { who: "Kwesi", v: "m", fr: "D'abord, quelles sont les dates exactes du camp ?" },
          { who: "Mme Ouellet", v: "f", fr: "Le camp commence fin juin et se termine à la mi-août." },
          { who: "Kwesi", v: "m", fr: "D'accord. Et quels sont les horaires de travail ?" },
          { who: "Mme Ouellet", v: "f", fr: "C'est du lundi au vendredi, en journée." },
          { who: "Kwesi", v: "m", fr: "Pourriez-vous préciser les heures, s'il vous plaît ?" },
          { who: "Mme Ouellet", v: "f", fr: "De huit heures à seize heures." },
          { who: "Kwesi", v: "m", fr: "Très bien. Est-ce qu'il faut avoir de l'expérience avec les enfants ?" },
          { who: "Mme Ouellet", v: "f", fr: "C'est préférable, mais nous offrons une formation d'une semaine." },
          { who: "Kwesi", v: "m", fr: "Ah, c'est intéressant. Est-ce que la formation est payée ?" },
          { who: "Mme Ouellet", v: "f", fr: "Oui, elle est payée comme une semaine de travail." },
          { who: "Kwesi", v: "m", fr: "Parfait. Et quel est le salaire ?" },
          { who: "Mme Ouellet", v: "f", fr: "Dix-huit dollars de l'heure." },
          { who: "Kwesi", v: "m", fr: "Je vois. Le camp est loin du centre-ville ? Je n'ai pas de voiture." },
          { who: "Mme Ouellet", v: "f", fr: "Il est à vingt minutes en autobus. Il y a un arrêt devant le camp." },
          { who: "Kwesi", v: "m", fr: "Excellent. Comment est-ce que je peux poser ma candidature ?" },
          { who: "Mme Ouellet", v: "f", fr: "Envoyez-nous votre CV par courriel avant le quinze mai." },
          { who: "Kwesi", v: "m", fr: "Merci beaucoup pour ces renseignements, madame. Je vous envoie mon CV cette semaine. Bonne journée !" }
        ] },
      { t: "mc", topic: "listening", q: "What are the working hours?", o: ["From 8 a.m. to 4 p.m., Monday to Friday", "From 8 a.m. to 6 p.m., every day", "Evenings and weekends"], a: 0, exp: "<span class='fr'>du lundi au vendredi</span>, <span class='fr'>de huit heures à seize heures</span>." },
      { t: "mc", topic: "listening", q: "Is experience with children required?", o: ["It's better, but there is a one-week training", "Yes, at least one year", "No, and there is no training"], a: 0, exp: "<span class='fr'>C'est préférable, mais nous offrons une formation d'une semaine.</span>" },
      { t: "mc", topic: "listening", q: "How does Kwesi apply?", o: ["He sends his CV by email before 15 May.", "He goes to the camp on Monday.", "He fills in a form on the phone."], a: 0, exp: "<span class='fr'>Envoyez-nous votre CV par courriel avant le quinze mai.</span>" },
      { t: "mc", topic: "strategy", q: "Madame Ouellet says <span class='fr'>en journée</span> (during the day). What does Kwesi do?", o: ["He asks her to give the exact hours.", "He moves on to the salary.", "He says he doesn't understand."], a: 0, exp: "<span class='fr'>Pourriez-vous préciser les heures ?</span> A vague answer is an invitation to ask for details: this is the initiative criterion." },
      { t: "mc", topic: "strategy", q: "Before each new question, Kwesi often says <span class='fr'>D'accord</span>, <span class='fr'>Très bien</span>, <span class='fr'>Je vois</span>. Why?", o: ["To react to the answer, like a real conversation", "To fill the 5 minutes with empty words", "Because the examiner asked him to"], a: 0, exp: "A short reaction shows you listened. It makes the call a real exchange, not a list of questions: that is the quality of the exchange." }
    ]
  },
  /* ===================== 2. VOCABULAIRE ===================== */
  {
    id: "s2", part: 1, minutes: 18, title: "Vocabulaire : les questions au téléphone",
    exam: "Ads change, but the questions don't: dates, times, price, place, conditions, how to sign up. Here are the words and the three ways to ask a question in French.",
    blocks: [
      { t: "teach", html: `<h4>1. Ouvrir et fermer l'appel</h4>
<div class="rule">Opening: <span class="fr">Bonjour madame / monsieur. Je vous appelle au sujet de votre annonce pour…</span><br>
<span class="fr">Je voudrais avoir quelques renseignements, s'il vous plaît.</span> (un renseignement = a piece of information)<br>
Closing: <span class="fr">Merci beaucoup pour ces renseignements.</span> <span class="fr">Je vais réfléchir et je vous rappelle.</span> <span class="fr">Bonne journée, au revoir !</span></div>
<div class="mistake"><b>Attention.</b> <span class="fr">au sujet de</span> + le = <span class="fr">au sujet du</span>: <span class="fr">Je vous appelle au sujet du cours de cuisine.</span> And it is always <span class="fr">vous</span>: this is a formal call.</div>` },
      { t: "mc", topic: "open", q: "<span class='fr'>Je vous appelle ___ cours de yoga.</span>", o: ["au sujet du", "au sujet de le", "pour sujet du"], a: 0, exp: "de + le = du: <span class='fr'>au sujet du cours</span>." },
      { t: "type", topic: "open", q: "Écrivez en français : <b>I would like some information, please.</b> (start with Je voudrais…)", a: ["Je voudrais avoir quelques renseignements, s'il vous plaît."], alt: ["Je voudrais quelques renseignements, s'il vous plaît.", "Je voudrais des renseignements, s'il vous plaît."], hint: "des / quelques renseignements", exp: "<span class='fr'>Je voudrais avoir quelques renseignements, s'il vous plaît.</span>" },
      { t: "teach", html: `<h4>2. Les mots des annonces</h4>
<div class="rule"><b>Time:</b> <span class="fr">les horaires</span> (opening hours, schedule), <span class="fr">la durée</span> (length), <span class="fr">à partir de quand</span> (from when), <span class="fr">une séance</span> (a session)<br>
<b>Money:</b> <span class="fr">le tarif</span> (price, rate), <span class="fr">le loyer</span> (rent), <span class="fr">le salaire</span>, <span class="fr">compris</span> (included), <span class="fr">une réduction</span>, <span class="fr">les frais d'inscription</span> (registration fees)<br>
<b>Conditions:</b> <span class="fr">il faut</span> + infinitive (you must), <span class="fr">le matériel</span> (equipment), <span class="fr">une pièce d'identité</span> (ID), <span class="fr">complet</span> (full)<br>
<b>Signing up:</b> <span class="fr">s'inscrire</span> (to register), <span class="fr">réserver</span>, <span class="fr">poser sa candidature</span> (to apply for a job)</div>` },
      { t: "mc", topic: "words", q: "You want to know if electricity is <b>included</b> in the rent:", o: ["L'électricité est comprise dans le loyer ?", "L'électricité est complète dans le loyer ?", "L'électricité est un tarif ?"], a: 0, exp: "<span class='fr'>compris / comprise</span> = included. <span class='fr'>complet</span> means full." },
      { t: "mc", topic: "words", q: "<span class='fr'>Le cours est ___ : il n'y a plus de place.</span>", o: ["complet", "compris", "gratuit"], a: 0, exp: "<span class='fr'>complet</span> = full, no more places." },
      { t: "gaps", topic: "words", q: "Complétez avec la banque de mots : <b>tarif · s'inscrire · durée</b>", text: "Quelle est la ___ du stage ? Quel est le ___ pour une semaine ? Comment est-ce qu'on peut ___ ?", a: [["durée"], ["tarif"], ["s'inscrire"]], hint: "length / price / register", exp: "Gap 1: <span class='fr'>la durée</span> = how long. Gap 2: <span class='fr'>le tarif</span> = the price. Gap 3: <span class='fr'>s'inscrire</span> = to register." },
      { t: "teach", html: `<h4>3. Trois façons de poser une question</h4>
<div class="rule"><b>1. Intonation</b> (your voice goes up): <span class="fr">Le cours commence quand ?</span><br>
<b>2. Est-ce que</b>: <span class="fr">Est-ce que le cours commence en septembre ?</span> / <span class="fr">Quand est-ce que le cours commence ?</span><br>
<b>3. Polite, indirect</b> (very good for a formal call): <span class="fr">Pourriez-vous me dire quand le cours commence ?</span> / <span class="fr">Je voudrais savoir si le matériel est compris.</span></div>
<div class="mistake"><b>Attention.</b> After <span class="fr">Pourriez-vous me dire</span> or <span class="fr">Je voudrais savoir</span>: normal word order, no est-ce que. <span class="fr">Pourriez-vous me dire où se trouve le centre ?</span> not <s>où est-ce que se trouve le centre</s>. For a yes/no question, use <span class="fr">si</span>: <span class="fr">Je voudrais savoir si c'est loin.</span></div>
<div class="tcf"><b>Exam tip.</b> Mix the three forms. Ten questions all with <span class="fr">Est-ce que</span> sound like a list; two or three polite indirect questions show the examiner a wider range of French.</div>` },
      { t: "mc", topic: "questions", q: "Correct polite question:", o: ["Pourriez-vous me dire combien coûte le cours ?", "Pourriez-vous me dire combien est-ce que coûte le cours ?", "Pourriez-vous me dire est-ce que le cours coûte combien ?"], a: 0, exp: "After <span class='fr'>Pourriez-vous me dire</span>: no est-ce que, normal order." },
      { t: "mc", topic: "questions", q: "Yes/no question, indirect: <span class='fr'>Je voudrais savoir ___ il y a un parking.</span>", o: ["s'il", "est-ce qu'il", "qu'il"], a: 0, exp: "Indirect yes/no question: <span class='fr'>si</span>, which becomes <span class='fr'>s'</span> before il." },
      { t: "type", topic: "questions", q: "Transformez avec <b>Pourriez-vous me dire…</b> : <span class='fr'>Quand est-ce que l'appartement est libre ?</span>", a: ["Pourriez-vous me dire quand l'appartement est libre ?"], hint: "remove est-ce que", exp: "<span class='fr'>Pourriez-vous me dire quand l'appartement est libre ?</span> est-ce que disappears in an indirect question." },
      { t: "type", topic: "questions", q: "Transformez avec <b>Je voudrais savoir si…</b> : <span class='fr'>Est-ce que le matériel est compris ?</span>", a: ["Je voudrais savoir si le matériel est compris."], hint: "si + normal order", exp: "<span class='fr'>Je voudrais savoir si le matériel est compris.</span>" },
      { t: "oral", kid: "o2", mode: "cue", title: "Dites-le en français", items: [
        { cue: "I'm calling about your ad for the apartment.", fr: "Je vous appelle au sujet de votre annonce pour l'appartement." },
        { cue: "Is heating included in the rent?", fr: "Est-ce que le chauffage est compris dans le loyer ?" },
        { cue: "Could you tell me when the course starts?", fr: "Pourriez-vous me dire quand le cours commence ?" },
        { cue: "I'd like to know if there is a car park.", fr: "Je voudrais savoir s'il y a un parking." },
        { cue: "How can I register?", fr: "Comment est-ce que je peux m'inscrire ?" },
        { cue: "Thank you very much for this information.", fr: "Merci beaucoup pour ces renseignements." } ] }
    ]
  },
  /* ===================== 3. STRATÉGIE ===================== */
  {
    id: "s3", part: 1, minutes: 20, title: "Stratégie : dix questions avec les cinq familles",
    exam: "The hardest part of Section A is not grammar: it is running out of questions. My method gives you ten in a few seconds and keeps the call alive for 5 minutes.",
    blocks: [
      { t: "teach", html: `<h4>Les cinq familles de questions</h4>
<div class="rule">Read the ad and find what it does <b>not</b> say. Then take two questions from each family:<br>
<b>1. Quoi ?</b> What exactly is it? <span class="fr">En quoi consiste le travail ?</span> <span class="fr">Qu'est-ce qui est compris ?</span><br>
<b>2. Où ?</b> <span class="fr">Où se trouve le centre exactement ?</span> <span class="fr">C'est loin du métro ?</span><br>
<b>3. Quand ?</b> <span class="fr">À partir de quand ?</span> <span class="fr">Quels sont les horaires ?</span><br>
<b>4. Combien ?</b> <span class="fr">Quel est le tarif ?</span> <span class="fr">Il y a des frais d'inscription ?</span><br>
<b>5. Comment ?</b> (conditions and next step) <span class="fr">Est-ce qu'il faut de l'expérience ?</span> <span class="fr">Comment est-ce que je peux m'inscrire ?</span></div>
<div class="tcf"><b>Stratégie TEF, section A.</b> Five families × two questions = ten questions. Keep <b>Comment ?</b> for the end: the last question is the next step (to register, to visit, to apply), and then you close the call.</div>` },
      { t: "teach", html: `<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Cours de cuisine du monde au centre communautaire de Laval.</span> <span class="fr">Cuisine indienne, mexicaine et libanaise.</span> <span class="fr">Le samedi.</span> <span class="fr">Renseignements : Monsieur Roy.</span></p></div>` },
      { t: "mc", topic: "strategy", q: "Which question should you <b>not</b> ask about this ad?", o: ["Le cours a lieu quel jour ?", "Quelles sont les heures du cours ?", "Quel est le tarif pour une séance ?"], a: 0, exp: "The ad already says <span class='fr'>le samedi</span>. Asking it again shows you didn't read: relevance of questions is a criterion. Ask what the ad does not say." },
      { t: "mc", topic: "strategy", q: "Which family is this question from? <span class='fr'>Est-ce qu'il faut apporter son propre matériel ?</span>", o: ["Comment ? (conditions)", "Où ?", "Combien ?"], a: 0, exp: "What you must bring is a condition: family 5, Comment ?" },
      { t: "mc", topic: "strategy", q: "Which family is this question from? <span class='fr'>Le centre communautaire est près d'une station de métro ?</span>", o: ["Où ?", "Quand ?", "Quoi ?"], a: 0, exp: "Where it is and how to get there: family 2, Où ?" },
      { t: "teach", html: `<h4>Réagir, puis demander : la chaîne</h4>
<div class="rule">Never fire questions like a list. Use the chain <b>reaction + question</b>:<br>
<span class="fr">D'accord.</span> / <span class="fr">Très bien.</span> / <span class="fr">Je vois.</span> / <span class="fr">Ah, c'est intéressant.</span> / <span class="fr">Parfait.</span> + your next question.<br>
When the answer is vague: <span class="fr">Pourriez-vous préciser, s'il vous plaît ?</span> / <span class="fr">C'est-à-dire ?</span> (meaning?) / <span class="fr">Vous dites « en soirée » : à quelle heure exactement ?</span><br>
When there is a problem: <span class="fr">Ah, c'est dommage.</span> + ask for another solution: <span class="fr">Est-ce qu'il y a une autre possibilité ?</span> <span class="fr">Et si je viens le dimanche ?</span></div>
<div class="mistake"><b>Avoid in Section A.</b><ul style="margin:4px 0"><li>Questions the ad already answers.</li><li>Personal questions to the examiner (age, family): you call about the ad, not about the person.</li><li>Reading out ten questions without listening to the answers.</li><li><span class="fr">tu</span>, or no greeting and no closing.</li></ul></div>` },
      { t: "mc", topic: "react", q: "Monsieur Roy says: <span class='fr'>Le cours est le soir.</span> Best next line:", o: ["Pourriez-vous préciser l'heure, s'il vous plaît ?", "D'accord. Vous avez quel âge ?", "Le cours est le samedi ?"], a: 0, exp: "<span class='fr'>le soir</span> is vague: ask for the exact time. A personal question to the examiner is off topic, and the day is already in the ad." },
      { t: "mc", topic: "react", q: "Monsieur Roy says: <span class='fr'>Désolé, le cours de cuisine indienne est complet.</span> Best next line:", o: ["Ah, c'est dommage. Est-ce qu'il reste des places dans le cours de cuisine mexicaine ?", "D'accord. Au revoir.", "Pourquoi ?"], a: 0, exp: "React, then find another solution: this is how you handle the unexpected. Ending the call or a bare <span class='fr'>Pourquoi ?</span> stops the exchange." },
      { t: "order", topic: "react", q: "Construisez : <b>I see. And is there a reduction for students?</b>", w: ["Je", "vois.", "Et", "est-ce", "qu'il", "y", "a", "une", "réduction", "pour", "les", "étudiants ?"], exp: "<span class='fr'>Je vois. Et est-ce qu'il y a une réduction pour les étudiants ?</span>" },
      { t: "teach", kid: "sta", html: `<h4>Une liste modèle pour le cours de cuisine</h4><div class="info">Ten questions, two per family, with mixed forms. Listen, then read.</div>
<div class="model"><span class="fr">Bonjour monsieur, je vous appelle au sujet de votre annonce pour les cours de cuisine du monde.</span><br>
<b>Quoi</b> <span class="fr">En quoi consiste un cours, exactement ?</span> <span class="fr">Est-ce qu'on mange les plats à la fin ?</span><br>
<b>Où</b> <span class="fr">Pourriez-vous me dire où se trouve le centre ?</span> <span class="fr">Il y a un parking ?</span><br>
<b>Quand</b> <span class="fr">À quelle heure commence le cours ?</span> <span class="fr">Combien de temps dure une séance ?</span><br>
<b>Combien</b> <span class="fr">Quel est le tarif pour une séance ?</span> <span class="fr">Je voudrais savoir si les ingrédients sont compris.</span><br>
<b>Comment</b> <span class="fr">Est-ce qu'il faut apporter son tablier ?</span> <span class="fr">Comment est-ce que je peux m'inscrire ?</span><br>
<span class="fr">Merci beaucoup pour ces renseignements. Bonne journée, au revoir !</span></div>
<p class="small">un tablier = an apron, les ingrédients = the ingredients.</p>
<div class="rule"><b>Modèle à réutiliser</b><ul style="margin:4px 0"><li>Start: <span class="fr">Bonjour madame / monsieur, je vous appelle au sujet de votre annonce pour …</span></li><li>React: <span class="fr">D'accord. / Je vois. / Parfait.</span> + next question</li><li>Details: <span class="fr">Pourriez-vous préciser, s'il vous plaît ?</span></li><li>Problem: <span class="fr">Ah, c'est dommage. Est-ce qu'il y a une autre possibilité ?</span></li><li>End: <span class="fr">Merci beaucoup pour ces renseignements. Bonne journée, au revoir !</span></li></ul></div>` },
      { t: "oral", kid: "o3", mode: "repeat", title: "Répétez les questions modèles", items: [
        { fr: "Bonjour monsieur, je vous appelle au sujet de votre annonce pour les cours de cuisine du monde.", en: "the opening" },
        { fr: "Pourriez-vous me dire où se trouve le centre ?", en: "Où ? (indirect)" },
        { fr: "Combien de temps dure une séance ?", en: "Quand ?" },
        { fr: "Je voudrais savoir si les ingrédients sont compris.", en: "Combien ? (indirect)" },
        { fr: "Ah, c'est dommage. Est-ce qu'il y a une autre possibilité ?", en: "a problem" },
        { fr: "Merci beaucoup pour ces renseignements. Bonne journée, au revoir !", en: "the closing" } ] }
    ]
  },
  /* ===================== BREAK ===================== */
  { id: "break", part: 0, title: "Mi-temps : trouvez la question", isBreak: true },
  /* ===================== 4. SIMULATION 1 ===================== */
  {
    id: "s4", part: 2, minutes: 10, title: "Simulation 1 : préparer dix questions en une minute",
    exam: "Train the first step of the method against the clock: read a new ad, find what it doesn't say, and plan ten questions from the five families.",
    blocks: [
      { t: "teach", html: `<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Club de soccer Les Aigles, Ottawa.</span> <span class="fr">Nouvelle équipe adulte, hommes et femmes, tous niveaux.</span> <span class="fr">Entraînements au parc Riverside.</span> <span class="fr">Appelez Madame Tran.</span></p></div>
<p class="small">le soccer = football (Canada), un entraînement = a training session.</p>` },
      { t: "mc", topic: "strategy", q: "Which question is already answered by the ad?", o: ["Les débutants peuvent venir ?", "Quels jours ont lieu les entraînements ?", "Quel est le prix de l'inscription ?"], a: 0, exp: "<span class='fr'>tous niveaux</span> = all levels: beginners are welcome. Days and price are not in the ad, so ask them." },
      { t: "mc", topic: "strategy", q: "Good <b>Combien ?</b> question for this ad:", o: ["Est-ce que l'équipement est compris dans le prix ?", "Le parc s'appelle comment ?", "Vous jouez au soccer depuis longtemps ?"], a: 0, exp: "What the price includes is a Combien question about the ad. The park's name is in the ad, and the examiner's own hobbies are off topic." },
      { t: "oral", kid: "o4", mode: "talk", title: "Vos dix questions, 3 fois", prompt: "Vous appelez Madame Tran. Dites bonjour, posez dix questions (deux par famille), puis terminez l'appel.", rounds: [90, 75, 60], check: "Polite opening? Two questions per family (quoi, où, quand, combien, comment)? Nothing the ad already says? Two polite indirect questions? A closing?", model: "Bonjour madame, je vous appelle au sujet de votre annonce pour la nouvelle équipe de soccer. En quoi consistent les entraînements ? Est-ce qu'il y a des matchs contre d'autres équipes ? Pourriez-vous me dire où se trouve le terrain dans le parc ? Il y a des vestiaires ? Quels jours ont lieu les entraînements ? Combien de temps dure un entraînement ? Quel est le prix de l'inscription ? Je voudrais savoir si l'équipement est compris. Est-ce qu'il faut un certificat médical ? Comment est-ce que je peux m'inscrire ? Merci beaucoup pour ces renseignements, au revoir !" }
    ]
  },
  /* ===================== 5. SIMULATION 2 ===================== */
  {
    id: "s5", part: 2, minutes: 10, title: "Simulation 2 : réponses vagues et imprévus",
    exam: "The examiner's partial answers and small problems are where you show initiative. Train your reflex: react, then ask for details or for another solution.",
    blocks: [
      { t: "teach", html: `<div class="info">Same ad, the soccer club. Madame Tran answers, but not always clearly. For each answer, say your <b>reaction + next question</b> out loud before the model appears.</div>` },
      { t: "oral", kid: "o5", mode: "cue", title: "Réagissez, puis demandez", intro: "Each cue is Madame Tran's answer, in English so that you focus on your reply.", items: [
        { cue: "\"Training is in the evening.\" (vague: ask for the exact time)", fr: "D'accord. Pourriez-vous préciser l'heure, s'il vous plaît ?" },
        { cue: "\"The registration is not expensive.\" (vague: ask the exact price)", fr: "Je vois. Quel est le prix exact de l'inscription ?" },
        { cue: "\"Sorry, the Tuesday group is full.\" (problem: ask for another group)", fr: "Ah, c'est dommage. Est-ce qu'il y a un autre groupe, un autre jour ?" },
        { cue: "\"You need some equipment.\" (vague: ask what exactly)", fr: "D'accord. Quel équipement est-ce qu'il faut, exactement ?" },
        { cue: "\"You can register online or in person.\" (ask where, in person)", fr: "Parfait. Et pour s'inscrire sur place, où est-ce que je dois aller ?" } ] },
      { t: "mc", topic: "react", q: "Madame Tran: <span class='fr'>Il faut un certificat médical.</span> You don't know the word <span class='fr'>certificat</span>. Best reaction:", o: ["Excusez-moi, qu'est-ce que c'est, un certificat médical ?", "D'accord. Au revoir.", "(silence)"], a: 0, exp: "Asking what a word means keeps the exchange going and gives you a new question. Silence or hanging up loses points." },
      { t: "type", topic: "react", q: "Écrivez : <b>That's a pity. Is there another possibility?</b>", a: ["C'est dommage. Est-ce qu'il y a une autre possibilité ?"], alt: ["Ah, c'est dommage. Est-ce qu'il y a une autre possibilité ?", "C'est dommage. Il y a une autre possibilité ?"], hint: "dommage / possibilité", exp: "<span class='fr'>C'est dommage. Est-ce qu'il y a une autre possibilité ?</span>" }
    ]
  },
  /* ===================== 6. SIMULATION 3: FULL CALL ===================== */
  {
    id: "s6", part: 2, minutes: 12, tcf: true, title: "Simulation 3 : l'appel complet",
    exam: "Section A as in the exam: read the ad, then a whole call of about ten exchanges. The person in the ad answers; you react and ask the next question at once.",
    blocks: [
      { t: "teach", html: `<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Garderie Les Petits Pas, Sherbrooke : places disponibles pour les enfants de 1 à 5 ans.</span> <span class="fr">Ouverte du lundi au vendredi.</span> <span class="fr">Demandez Monsieur Pelletier.</span></p></div>
<p class="small">une garderie = a daycare.</p></div>
<div class="info">Exam conditions: read the ad for one minute, then hide your notes. For each turn, press <b>Écouter</b> to hear Monsieur Pelletier from the daycare, then <b>Enregistrer</b> and answer at once: a short reaction and your next question. After all ten turns, listen to yourself and compare with the models.</div>` },
      { t: "recorder", key: "main" },
      { t: "mc", topic: "strategy", q: "Listen to your call. What matters most to fix first?", o: ["Questions the ad already answered, or turns with no question at all", "One wrong article", "A slow start"], a: 0, exp: "Relevance and keeping the exchange alive are criteria of Section A. Small grammar slips matter less than a call that stops." }
    ]
  },
  /* ===================== EXTRA WORK ===================== */
  {
    id: "hw", part: 3, minutes: 35, homework: true, title: "Travail supplémentaire",
    exam: "Do it today or tomorrow. The goal: for any ad, ten questions come to you in less than a minute.",
    blocks: [
      { t: "teach", kid: "voc", html: "<div class=\"info\"><b>Vos mots de cette leçon.</b><br><b>Mots actifs</b> (use them in Section A): <span class=\"fr\">au sujet de</span>, <span class=\"fr\">un renseignement</span>, <span class=\"fr\">les horaires</span>, <span class=\"fr\">la durée</span>, <span class=\"fr\">le tarif</span>, <span class=\"fr\">compris</span>, <span class=\"fr\">complet</span>, <span class=\"fr\">les frais d'inscription</span>, <span class=\"fr\">s'inscrire</span>, <span class=\"fr\">il faut</span>, <span class=\"fr\">Pourriez-vous me dire… ?</span>, <span class=\"fr\">Je voudrais savoir si…</span>, <span class=\"fr\">Pourriez-vous préciser ?</span>, <span class=\"fr\">C'est dommage.</span>, <span class=\"fr\">une autre possibilité</span><br><b>Mots à reconnaître</b>: <span class=\"fr\">une formation</span>, <span class=\"fr\">poser sa candidature</span>, <span class=\"fr\">un courriel</span>, <span class=\"fr\">une garderie</span>, <span class=\"fr\">une liste d'attente</span>, <span class=\"fr\">le carnet de vaccination</span>, <span class=\"fr\">un certificat médical</span>, <span class=\"fr\">un tablier</span>, <span class=\"fr\">un vestiaire</span></div>" },
      { t: "teach", html: `<p>Your extra work, about 35 minutes:</p>
<ol><li><b>Drills</b> (8 questions).</li><li><b>Writing:</b> your ten questions for a new ad.</li><li><b>Speaking:</b> three turns of a new call, recorded.</li><li><b>Quick answers out loud.</b></li></ol>
<h4>Part 1: drills</h4>` },
      { t: "mc", topic: "format", q: "Section B of the speaking test is…", o: ["10 minutes: you present a document and try to convince a friend", "5 minutes: another phone call", "15 minutes: a written test"], a: 0, exp: "Section B: 10 minutes, informal, you convince a friend (the examiner) to take part in something. It is Lesson 6 of this course." },
      { t: "mc", topic: "questions", q: "Correct sentence:", o: ["Je voudrais savoir si le cours est en français.", "Je voudrais savoir est-ce que le cours est en français.", "Je voudrais savoir que le cours est en français ?"], a: 0, exp: "Indirect yes/no question: <span class='fr'>si</span> + normal order." },
      { t: "type", topic: "questions", q: "Transformez avec <b>Pourriez-vous me dire…</b> : <span class='fr'>Où est-ce que le stage a lieu ?</span>", a: ["Pourriez-vous me dire où le stage a lieu ?"], alt: ["Pourriez-vous me dire où a lieu le stage ?"], hint: "no est-ce que", exp: "<span class='fr'>Pourriez-vous me dire où le stage a lieu ?</span>" },
      { t: "type", topic: "open", q: "Écrivez : <b>I'm calling about your ad for the Spanish course.</b>", a: ["Je vous appelle au sujet de votre annonce pour le cours d'espagnol."], hint: "au sujet de votre annonce pour…", exp: "<span class='fr'>Je vous appelle au sujet de votre annonce pour le cours d'espagnol.</span>" },
      { t: "mc", topic: "words", q: "<span class='fr'>Le chauffage est ___ dans le loyer.</span> (included)", o: ["compris", "complet", "comprend"], a: 0, exp: "<span class='fr'>compris</span> = included." },
      { t: "gaps", topic: "react", q: "Complétez :", text: "Ah, c'est ___ ! Est-ce qu'il y a une autre ___ ?", a: [["dommage"], ["possibilité"]], hint: "pity / possibility", exp: "Gap 1: <span class='fr'>C'est dommage</span> = that's a pity. Gap 2: <span class='fr'>une autre possibilité</span>." },
      { t: "mc", topic: "strategy", q: "The ad says <span class='fr'>Cours de guitare, le mercredi soir, 20 $ la séance</span>. Which question is relevant?", o: ["Est-ce qu'il faut apporter sa guitare ?", "Le cours est quel jour ?", "Combien coûte une séance ?"], a: 0, exp: "Day and price are in the ad. Bringing your own guitar is a condition the ad doesn't mention." },
      { t: "order", topic: "questions", q: "Construisez : <b>Could you tell me how long a session lasts?</b>", w: ["Pourriez-vous", "me", "dire", "combien", "de", "temps", "dure", "une", "séance ?"], exp: "<span class='fr'>Pourriez-vous me dire combien de temps dure une séance ?</span>" },
      { t: "teach", html: `<h4>Part 2: writing</h4>
<div class="advert"><p><b>Annonce</b></p><p><span class="fr">Bénévoles recherchés pour le festival de musique de Moncton, en août.</span> <span class="fr">Accueil du public, information, vente de billets.</span> <span class="fr">Contact : Madame Arsenault.</span></p></div>
<p class="small">un bénévole = a volunteer, l'accueil du public = welcoming visitors.</p>` },
      { t: "write", id: "w1", title: "Mes dix questions pour l'annonce",
        prompt: "Write your call to Madame Arsenault: the opening, <b>ten questions</b> (two per family: quoi, où, quand, combien, comment), short reactions, and the closing. Do not ask what the ad already says. <b>80 to 140 words.</b>",
        checklist: ["A polite opening with au sujet de", "A Quand question (dates, hours, how long)", "Two polite indirect questions (Pourriez-vous me dire… / Je voudrais savoir…)", "A Comment question (how to sign up, what is needed)", "A closing with merci"],
        checks: [
          function(t){ return / (au sujet de|au sujet du|au sujet des) /.test(t); },
          function(t){ return / (quand|horaires|heure|heures|combien de temps|dates|date|durée) /.test(t); },
          function(t){ return ((t.match(/ (pourriez-vous me dire|pouvez-vous me dire|je voudrais savoir|j'aimerais savoir) /g)||[]).length >= 2); },
          function(t){ return / (comment|il faut|faut-il|s'inscrire|m'inscrire|inscription) /.test(t); },
          function(t){ return / merci /.test(t); }
        ],
        min: 80, max: 140,
        model: "Bonjour madame, je vous appelle au sujet de votre annonce pour les bénévoles du festival. Je voudrais avoir quelques renseignements. En quoi consiste exactement l'accueil du public ? Est-ce qu'on travaille en équipe ? Pourriez-vous me dire où se trouve le festival ? C'est loin du centre-ville ? D'accord. Quelles sont les dates exactes ? Combien d'heures par jour faut-il travailler ? Je voudrais savoir si les repas sont offerts aux bénévoles. Est-ce qu'on peut assister aux concerts gratuitement ? Très bien. Est-ce qu'il faut parler anglais aussi ? Comment est-ce que je peux m'inscrire ? Merci beaucoup pour ces renseignements, madame. Bonne journée, au revoir !" },
      { t: "teach", html: `<h4>Part 3: speaking</h4>` },
      { t: "recorder", key: "hw" },
      { t: "teach", html: `<h4>Part 4: quick answers out loud</h4>` },
      { t: "oral", kid: "o7", mode: "cue", title: "Réponse rapide : tout ensemble", items: [
        { cue: "Good morning, madam. I'm calling about your ad.", fr: "Bonjour madame. Je vous appelle au sujet de votre annonce." },
        { cue: "What are the opening hours?", fr: "Quels sont les horaires ?" },
        { cue: "Could you tell me where the centre is?", fr: "Pourriez-vous me dire où se trouve le centre ?" },
        { cue: "I'd like to know if lunch is included.", fr: "Je voudrais savoir si le repas est compris." },
        { cue: "Could you be more precise, please?", fr: "Pourriez-vous préciser, s'il vous plaît ?" },
        { cue: "How can I register?", fr: "Comment est-ce que je peux m'inscrire ?" } ] }
    ]
  }
  ],
  recorders: {
    "break": {
      title: "Trouvez la question : 4 réponses",
      seconds: 20,
      how: "You phone about the cooking course. Press <b>Écouter</b> to hear Monsieur Roy's answer, then <b>Enregistrer</b> and say the question that gets this answer.",
      questions: [
        { q: "Le cours commence à dix heures.", en: "Ask the time the course starts.", model: "À quelle heure commence le cours ?" },
        { q: "C'est quarante dollars la séance.", en: "Ask the price.", model: "Quel est le tarif pour une séance ?" },
        { q: "Oui, les ingrédients sont compris.", en: "Ask, politely and indirectly, if the ingredients are included.", model: "Je voudrais savoir si les ingrédients sont compris." },
        { q: "Vous pouvez vous inscrire sur notre site internet.", en: "Ask how you can register.", model: "Comment est-ce que je peux m'inscrire ?" }
      ],
      check: "Did you mix the forms (intonation, est-ce que, indirect)? Record once more."
    },
    main: {
      title: "Simulation d'examen : section A complète",
      seconds: 20,
      how: "Ten turns, like a real Section A. Press <b>Écouter</b>, then <b>Enregistrer</b> at once: react in a few words, then ask your next question.",
      questions: [
        { q: "Garderie Les Petits Pas, bonjour !", en: "Greet him, say why you are calling (your daughter is two), and ask for information.", model: "Bonjour monsieur. Je vous appelle au sujet de votre annonce. J'ai une fille de deux ans et je voudrais avoir quelques renseignements, s'il vous plaît." },
        { q: "Avec plaisir. Qu'est-ce que vous voulez savoir ?", en: "Ask (Quand ?) the opening hours.", model: "D'abord, quels sont les horaires de la garderie ?" },
        { q: "Nous ouvrons tôt le matin et nous fermons en fin de journée.", en: "A vague answer: ask for the exact times.", model: "D'accord. Pourriez-vous préciser les heures, s'il vous plaît ?" },
        { q: "De sept heures à dix-huit heures.", en: "React. Ask the price per day.", model: "Très bien. Quel est le tarif pour une journée ?" },
        { q: "Ça dépend de l'âge de l'enfant.", en: "A vague answer: ask the price for a two-year-old.", model: "Je comprends. Et pour une enfant de deux ans, combien est-ce que ça coûte ?" },
        { q: "Quarante dollars par jour.", en: "React. Ask, politely and indirectly, if meals are included.", model: "Je vois. Je voudrais savoir si les repas sont compris dans le tarif." },
        { q: "Oui, le dîner et deux collations. Par contre, le groupe des deux ans est complet en ce moment.", en: "A problem: react, then ask for another solution.", model: "Ah, c'est dommage. Est-ce qu'il y a une liste d'attente, ou une place dans une autre garderie du réseau ?" },
        { q: "Il y a une place dans notre deuxième garderie, à dix minutes d'ici.", en: "React. Ask when you could visit it.", model: "C'est parfait. Quand est-ce que je pourrais la visiter ?" },
        { q: "Jeudi après-midi, si ça vous convient.", en: "React. Ask which documents you need for registration.", model: "Oui, jeudi me convient. Quels documents est-ce qu'il faut apporter pour l'inscription ?" },
        { q: "Le carnet de vaccination et une preuve d'adresse.", en: "Thank him and close the call.", model: "Très bien. Merci beaucoup pour ces renseignements, monsieur. À jeudi, au revoir !" }
      ],
      check: "A reaction before each question? Nothing the ad already says? Details asked after the vague answers? A solution after the problem?"
    },
    hw: {
      title: "À l'oral : un nouvel appel, 3 tours",
      seconds: 30,
      how: "You phone about a Saturday Spanish course at a library in Whitehorse. Press <b>Écouter</b>, then <b>Enregistrer</b>: react and ask your next question.",
      questions: [
        { q: "Bibliothèque de Whitehorse, bonjour !", en: "Greet, say why you are calling, and ask your first question (when the course starts).", model: "Bonjour madame. Je vous appelle au sujet de votre annonce pour le cours d'espagnol du samedi. Pourriez-vous me dire quand le cours commence ?" },
        { q: "Il commence bientôt.", en: "A vague answer: ask for the exact date.", model: "D'accord. Pourriez-vous préciser la date, s'il vous plaît ?" },
        { q: "Le douze janvier. Mais attention, le groupe du matin est complet.", en: "A problem: react and ask for another possibility.", model: "Ah, c'est dommage. Est-ce qu'il reste des places dans un groupe l'après-midi ?" }
      ],
      check: "Reaction + question in every turn? Speak for the whole 30 seconds if you can, with one extra question."
    }
  }
};
var LESSON_GLOSSARY = (typeof LESSON_GLOSSARY !== "undefined") ? LESSON_GLOSSARY : {};

LESSON.practice = {
  format: { label: "Le format de la section A", rule: "Section A: 5 minutes, a formal phone call about an ad, about ten questions. You ask, the examiner answers. Criteria: relevant questions, initiative and the unexpected, quality of the exchange.", items: [
    { t: "mc", q: "Section A length:", o: ["5 minutes", "10 minutes"], a: 0, exp: "5 minutes." },
    { t: "mc", q: "Number of questions to ask:", o: ["about ten", "two or three"], a: 0, exp: "About ten." } ] },
  open: { label: "Ouvrir et fermer l'appel", rule: "Je vous appelle au sujet de votre annonce pour… / Je voudrais avoir quelques renseignements. / Merci beaucoup pour ces renseignements.", items: [
    { t: "mc", q: "<span class='fr'>Je vous appelle ___ stage de théâtre.</span>", o: ["au sujet du", "au sujet de le"], a: 0, exp: "de + le = du." } ] },
  words: { label: "Les mots des annonces", rule: "le tarif, le loyer, compris (included), complet (full), la durée, les horaires, s'inscrire, les frais d'inscription.", items: [
    { t: "mc", q: "included", o: ["compris", "complet"], a: 0, exp: "<span class='fr'>compris</span>" },
    { t: "mc", q: "the length (of a course)", o: ["la durée", "le tarif"], a: 0, exp: "<span class='fr'>la durée</span>" } ] },
  questions: { label: "Poser une question", rule: "Intonation, est-ce que, or polite indirect: Pourriez-vous me dire où / quand / combien… (no est-ce que, normal order); Je voudrais savoir si… (yes/no).", items: [
    { t: "type", q: "Transformez : <span class='fr'>Est-ce que c'est loin ?</span> → Je voudrais savoir…", a: ["Je voudrais savoir si c'est loin."], hint: "si", exp: "<span class='fr'>Je voudrais savoir si c'est loin.</span>" },
    { t: "mc", q: "Correct:", o: ["Pourriez-vous me dire où se trouve le centre ?", "Pourriez-vous me dire où est-ce que se trouve le centre ?"], a: 0, exp: "No est-ce que in an indirect question." } ] },
  strategy: { label: "Les cinq familles", rule: "Quoi, Où, Quand, Combien, Comment: two questions each, only about what the ad does not say; Comment (next step) at the end.", items: [
    { t: "mc", q: "<span class='fr'>Il faut un niveau minimum ?</span> belongs to…", o: ["Comment ? (conditions)", "Où ?"], a: 0, exp: "A condition: Comment ?" } ] },
  react: { label: "Réagir et rebondir", rule: "D'accord / Je vois / Parfait + next question. Vague answer: Pourriez-vous préciser ? Problem: C'est dommage. Est-ce qu'il y a une autre possibilité ?", items: [
    { t: "mc", q: "<span class='fr'>Le cours est en fin de journée.</span>", o: ["Pourriez-vous préciser l'heure ?", "Au revoir."], a: 0, exp: "A vague answer: ask for details." } ] }
};

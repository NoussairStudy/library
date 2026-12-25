# Free placement test items. Original content, written for LinguaSolo (books and other sites were ideas only).
# Each band has 8 items: 6 written (grammar, vocabulary, reading) and 2 listening.
# Answer = index of the correct option in "o" (the page shuffles the options).
# Listening "a" = list of (voice, text); voice F = female (siwis), M = male (upmc pierre).
BANDS = ["A1", "A2", "B1", "B2", "C1"]
ITEMS = {
"A1": [
 dict(t="gap", q="Je ___ étudiante.", o=["suis", "es", "est", "ai"], a=0),
 dict(t="mc", q="— Vous vous appelez comment ?\n— ___", o=["Je m'appelle Priya.", "J'ai vingt-cinq ans.", "Je vais bien, merci.", "C'est lundi."], a=0),
 dict(t="gap", q="Nous ___ deux enfants.", o=["avons", "sommes", "avez", "ont"], a=0),
 dict(t="gap", q="Elle habite ___ Canada.", o=["au", "en", "à", "aux"], a=0),
 dict(t="read", txt="Salut Marco,\nJe suis à la bibliothèque avec Sofia. Ce soir, on mange ensemble à la maison ?\nAna", q="Où est Ana maintenant ?", o=["à la bibliothèque", "à la maison", "au restaurant", "au travail"], a=0),
 dict(t="mc", q="Le contraire de « grand », c'est…", o=["petit", "gros", "jeune", "long"], a=0),
 dict(t="listen", a=[("M", "Bonjour, je m'appelle Karim. Je suis ingénieur et j'habite à Dakar.")], q="Quel est le métier de Karim ?", o=["ingénieur", "professeur", "médecin", "étudiant"], ans=0),
 dict(t="listen", a=[("F", "Excusez-moi, la pharmacie, c'est loin ?"), ("M", "Non, c'est tout près, à côté de la banque.")], q="Où est la pharmacie ?", o=["à côté de la banque", "en face de la gare", "loin d'ici", "dans le parc"], ans=0),
],
"A2": [
 dict(t="gap", q="Hier, nous ___ au cinéma.", o=["sommes allés", "avons allé", "allons", "irons"], a=0),
 dict(t="gap", q="— Tu connais Léa ?\n— Oui, je ___ connais bien.", o=["la", "lui", "le", "leur"], a=0),
 dict(t="gap", q="Quand j'étais petit, je ___ souvent chez ma grand-mère.", o=["allais", "suis allé", "irai", "vais"], a=0),
 dict(t="gap", q="— Il reste du lait ?\n— Non, il n'y a plus ___ lait.", o=["de", "du", "le", "des"], a=0),
 dict(t="gap", q="Dans deux ans, nous ___ en Ontario.", o=["habiterons", "habitions", "avons habité", "habitiez"], a=0),
 dict(t="read", txt="Piscine municipale\nFermeture exceptionnelle du 3 au 10 juillet pour travaux.\nPendant cette période, les abonnés peuvent utiliser gratuitement la piscine du quartier Saint-Roch.", q="Que peuvent faire les abonnés pendant la fermeture ?", o=["aller gratuitement dans une autre piscine", "demander un remboursement", "nager seulement le soir", "acheter un nouvel abonnement"], a=0),
 dict(t="listen", a=[("F", "Bonjour madame Diallo, ici le cabinet du docteur Martin. Votre rendez-vous de jeudi est déplacé à vendredi, à la même heure. Si cela ne vous convient pas, rappelez-nous. Merci, au revoir.")], q="Pourquoi le cabinet appelle-t-il ?", o=["pour changer le jour du rendez-vous", "pour annuler le rendez-vous", "pour demander un document", "pour changer l'heure du rendez-vous"], ans=0),
 dict(t="listen", a=[("F", "Alors, tu as trouvé un appartement ?"), ("M", "Oui, enfin ! Il est un peu petit, mais il est près de mon travail. Je n'ai plus besoin de prendre le bus.")], q="Quel est l'avantage de l'appartement ?", o=["Il est près de son travail.", "Il est très grand.", "Il n'est pas cher.", "Il est près d'un arrêt de bus."], ans=0),
],
"B1": [
 dict(t="gap", q="Je cherche un collègue ___ parle espagnol.", o=["qui", "que", "dont", "où"], a=0),
 dict(t="gap", q="Si j'avais plus de temps, j'___ le piano.", o=["apprendrais", "apprendrai", "apprenais", "aurai appris"], a=0),
 dict(t="gap", q="Il faut que tu ___ ce formulaire avant lundi.", o=["remplisses", "remplis", "rempliras", "remplissais"], a=0),
 dict(t="gap", q="C'est le livre ___ je t'ai parlé.", o=["dont", "que", "qui", "où"], a=0),
 dict(t="gap", q="Le magasin était fermé, ___ nous sommes rentrés sans rien acheter.", o=["donc", "pourtant", "car", "sauf"], a=0),
 dict(t="read", txt="Depuis l'an dernier, notre entreprise permet aux employés de travailler de chez eux deux jours par semaine. Selon une enquête interne, 80 % d'entre eux se disent plus satisfaits. Cependant, certains regrettent le manque de contact avec leurs collègues.", q="Quel inconvénient le texte mentionne-t-il ?", o=["moins de contacts entre collègues", "des employés moins satisfaits", "plus d'heures de travail", "des salaires plus bas"], a=0),
 dict(t="listen", a=[("F", "Bonne nouvelle pour les cyclistes : la ville va créer quinze kilomètres de nouvelles pistes cyclables d'ici l'été prochain. Le maire espère ainsi réduire la circulation automobile dans le centre.")], q="Quel est l'objectif du maire ?", o=["réduire la circulation des voitures dans le centre", "organiser une course cycliste", "construire de nouveaux parkings", "rénover les routes de la ville"], ans=0),
 dict(t="listen", a=[("F", "Alors, ce nouveau poste, ça se passe bien ?"), ("M", "Franchement, le travail est intéressant, mais je fais une heure de route le matin et une heure le soir. Si ça continue, je vais chercher quelque chose de plus près.")], q="Qu'est-ce qui pose problème à cet homme ?", o=["le temps de trajet", "le salaire", "ses collègues", "le travail, qui est ennuyeux"], ans=0),
],
"B2": [
 dict(t="gap", q="Bien qu'il ___ beaucoup travaillé, il n'a pas réussi l'examen.", o=["ait", "a", "avait", "aurait"], a=0),
 dict(t="gap", q="Si tu m'avais prévenu, je ___ venu te chercher.", o=["serais", "serai", "étais", "aurais"], a=0),
 dict(t="gap", q="La réunion a été reportée ___ l'absence de la directrice.", o=["en raison de", "grâce à", "afin de", "au lieu de"], a=0),
 dict(t="gap", q="Les candidats ___ dossier est incomplet seront contactés par courriel.", o=["dont le", "dont", "que le", "auxquels le"], a=0),
 dict(t="mc", q="Le gouvernement a décidé de « revoir à la hausse » le budget de la santé. Cela veut dire qu'il va…", o=["l'augmenter", "le diminuer", "le supprimer", "le garder tel quel"], a=0),
 dict(t="read", txt="Certains voient dans le télétravail une révolution qui libère les salariés des contraintes du bureau. Pourtant, cette liberté a un prix : la frontière entre vie professionnelle et vie privée devient floue, et beaucoup finissent par travailler davantage qu'avant.", q="Quelle est la position de l'auteur ?", o=["Il nuance les avantages du télétravail.", "Il est entièrement favorable au télétravail.", "Il demande l'interdiction du télétravail.", "Il ne donne aucun avis."], a=0),
 dict(t="listen", a=[("F", "Selon une étude publiée cette semaine, les jeunes lisent toujours autant, mais autrement : les romans sur papier reculent au profit des livres numériques et audio. Les chercheurs soulignent toutefois que la lecture sur écran est souvent plus fragmentée.")], q="Que montre l'étude ?", o=["Les jeunes lisent autant, mais sur d'autres supports.", "Les jeunes lisent beaucoup moins qu'avant.", "Les livres sur papier progressent.", "La lecture sur écran est plus concentrée."], ans=0),
 dict(t="listen", a=[("F", "Vous avez quitté un poste stable pour ouvrir une boulangerie. Vous ne regrettez pas ?"), ("M", "Pas une seconde. Je gagne moins, c'est vrai, mais je me lève le matin avec l'envie d'aller travailler. Et ça, ça n'a pas de prix.")], q="Que pense cet homme de son choix ?", o=["Il est satisfait malgré un revenu plus bas.", "Il regrette son ancien poste.", "Il gagne plus qu'avant.", "Il veut retrouver un poste stable."], ans=0),
],
"C1": [
 dict(t="gap", q="Quoi qu'il ___, je maintiendrai ma décision.", o=["arrive", "arrivera", "arrivait", "est arrivé"], a=0),
 dict(t="gap", q="Il aurait fallu qu'elle ___ plus tôt pour éviter les embouteillages.", o=["parte", "partait", "partira", "est partie"], a=0),
 dict(t="gap", q="Le ministre a tenu des propos pour le moins ___ : personne n'a compris sa position.", o=["ambigus", "explicites", "limpides", "cohérents"], a=0),
 dict(t="gap", q="Ce projet, ___ l'utilité reste à démontrer, coûtera plusieurs millions.", o=["dont", "duquel", "auquel", "que"], a=0),
 dict(t="mc", q="« Il ne faut pas jeter le bébé avec l'eau du bain. » Cette expression signifie…", o=["qu'il ne faut pas tout rejeter à cause d'un seul défaut", "qu'il faut bien surveiller les enfants", "qu'il faut tout recommencer depuis le début", "qu'il faut économiser l'eau"], a=0),
 dict(t="read", txt="À force de vouloir tout mesurer, nos institutions finissent par ne valoriser que ce qui se mesure. L'enseignant qui éveille la curiosité d'un élève ne figure dans aucun tableau de bord ; celui qui fait progresser les résultats aux tests, si. Le risque n'est pas tant l'évaluation elle-même que l'oubli de ce qu'elle laisse dans l'ombre.", q="Selon l'auteur, quel est le principal danger ?", o=["oublier ce que les mesures ne montrent pas", "évaluer le travail des enseignants", "supprimer les tests scolaires", "trop améliorer les résultats aux tests"], a=0),
 dict(t="listen", a=[("M", "On présente souvent la gratuité des transports comme une mesure purement sociale. C'est réducteur. Dans les villes qui l'ont adoptée, elle a surtout servi à désengorger les centres, l'effet sur le pouvoir d'achat restant, somme toute, assez modeste.")], q="Selon cet intervenant…", o=["l'effet principal concerne la circulation plus que le pouvoir d'achat", "la gratuité améliore surtout le pouvoir d'achat", "la gratuité n'a eu aucun effet", "les centres-villes sont plus encombrés qu'avant"], ans=0),
 dict(t="listen", a=[("M", "Vous dites que ce rapport arrive trop tard ?"), ("F", "Disons qu'il a le mérite d'exister. Mais on aurait pu en tirer les conclusions il y a dix ans, ce qui aurait évité bien des dégâts.")], q="Quelle est l'attitude de cette femme ?", o=["Elle reconnaît l'intérêt du rapport tout en regrettant son retard.", "Elle rejette totalement le rapport.", "Elle pense que le rapport arrive au bon moment.", "Elle refuse de donner son avis."], ans=0),
],
}

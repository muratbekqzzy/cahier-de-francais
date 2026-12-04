{
window.UNITS = window.UNITS || [];
const U = o => window.UNITS.push(Object.assign({lv: "V"}, o));
const list = rows => `<div class="tw"><table class="t">${rows.map(r => `<tr><td>${r[0]}</td><td class="tr">${r[1]}</td>${r[2] !== undefined ? `<td>${r[2]}</td><td class="tr">${r[3]}</td>` : ""}</tr>`).join("")}</table></div>`;

U({id: "v-01", t: "Greetings and polite phrases", s: "A1 · bonjour, enchanté, je vous en prie",
e: list([["bonjour", "hello, good morning", "bonsoir", "good evening"], ["salut", "hi / bye (friends)", "au revoir", "goodbye"], ["à bientôt", "see you soon", "à demain", "see you tomorrow"], ["bonne journée", "have a nice day", "bonne soirée", "have a nice evening"], ["bonne nuit", "good night (bed)", "enchanté(e)", "pleased to meet you"], ["s'il vous plaît", "please (vous)", "s'il te plaît", "please (tu)"], ["merci (beaucoup)", "thank you (very much)", "de rien", "you're welcome"], ["je vous en prie", "you're welcome (formal)", "excusez-moi", "excuse me"], ["pardon", "sorry (small things)", "désolé(e)", "sorry"], ["Ça va ?", "How are you? (informal)", "Comment allez-vous ?", "How are you? (formal)"], ["Ça va bien, et toi ?", "I'm fine, and you?", "comme ci, comme ça", "so-so"], ["Bon appétit !", "Enjoy your meal!", "Santé !", "Cheers!"]]) +
`<h3>Introducing yourself</h3><ul class="ex"><li>Je m'appelle Tom. <i>My name is Tom.</i></li><li>Je viens d'Angleterre. J'habite à Londres.</li><li>Je suis ici pour le travail / en vacances.</li></ul>
<div class="tip">In France you say <i>bonjour</i> when you enter a shop, a lift or a waiting room. Not saying it sounds rude.</div>`,
x: [
{k: "mc", q: "What do you say?", i: [
["Merci beaucoup ! – ___", ["De rien.", "Enchanté.", "À bientôt."]], ["Comment allez-vous ? – ___", ["Très bien, merci.", "Je m'appelle Léa.", "De rien."]], ["(You leave a shop at 10 a.m.) ___ !", ["Bonne journée", "Bonne nuit", "Bonsoir"]], ["(You meet someone for the first time) ___ !", ["Enchanté", "De rien", "Bonne nuit"]], ["(You bump into someone) ___ !", ["Pardon", "Merci", "Bon appétit"]], ["(Raising glasses) ___ !", ["Santé", "Bon appétit", "Bonne nuit"]]]},
{k: "gap", q: "Complete the dialogue.", i: [
["– Bonjour ! Comment vous ___-vous ? – Sophie.", "appelez"], ["– Vous ___ d'où ? – Je viens de Montréal.", "venez"], ["– Et vous habitez ___ Paris ? – Oui, depuis un an.", "à"], ["– ___ ! (Pleased to meet you – a woman speaking)", "Enchantée"], ["– Au revoir, et bonne ___ ! (evening)", "soirée"]]},
{k: "free", q: "Write a short dialogue: you meet a new neighbour (six lines).", m: "– Bonjour ! Je suis votre nouvelle voisine. Je m'appelle Emma. – Enchanté, Emma ! Moi, c'est Julien. – Vous habitez ici depuis longtemps ? – Depuis cinq ans. Vous venez d'où ? – Je viens de Manchester. – Bienvenue dans l'immeuble ! Bonne soirée !"}
]});

U({id: "v-02", t: "Numbers, dates and time", s: "A1 · soixante-dix, le premier mai, et quart",
e: `<h3>Numbers</h3>` + list([["0–10", "zéro, un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix"], ["11–16", "onze, douze, treize, quatorze, quinze, seize"], ["17–20", "dix-sept, dix-huit, dix-neuf, vingt"], ["21, 22", "vingt et un, vingt-deux"], ["30–60", "trente, quarante, cinquante, soixante"], ["70, 71, 72", "soixante-dix, soixante et onze, soixante-douze"], ["80, 81", "quatre-vingts, quatre-vingt-un"], ["90, 91", "quatre-vingt-dix, quatre-vingt-onze"], ["100, 200, 1 000", "cent, deux cents, mille"]]) +
`<div class="tip">Since 1990, writing every hyphen is also correct: <i>vingt-et-un</i>. Belgium and Switzerland say <i>septante, nonante</i> (and Switzerland often <i>huitante</i>).</div>
<h3>Days and months (no capital letters)</h3><p>lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche · janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre</p>
<p>Dates: <b>le</b> 14 juillet, <b>le premier</b> mai (only 1st is "premier"). <i>lundi</i> = on Monday; <i>le lundi</i> = on Mondays.</p>
<h3>Time</h3>` + list([["Il est huit heures.", "8:00"], ["huit heures et quart", "8:15"], ["huit heures et demie", "8:30"], ["neuf heures moins le quart", "8:45"], ["neuf heures moins dix", "8:50"], ["midi / minuit", "12:00 / 00:00"], ["14 h 30 (quatorze heures trente)", "2:30 p.m. (official times)"]]),
x: [
{k: "gap", q: "Write the number in words.", i: [
["17 → ___", "dix-sept"], ["21 → ___", "vingt et un|vingt-et-un"], ["45 → ___", "quarante-cinq"], ["70 → ___", "soixante-dix"], ["71 → ___", "soixante et onze|soixante-et-onze"], ["80 → ___", "quatre-vingts"], ["92 → ___", "quatre-vingt-douze"], ["99 → ___", "quatre-vingt-dix-neuf"], ["200 → ___", "deux cents|deux-cents"], ["1 000 → ___", "mille"]]},
{k: "gap", q: "Tell the time.", i: [
["8:15 → Il est huit heures et ___.", "quart"], ["8:30 → Il est huit heures et ___.", "demie"], ["8:45 → Il est neuf heures moins le ___.", "quart"], ["12:00 (day) → Il est ___.", "midi"], ["00:00 → Il est ___.", "minuit"], ["8:50 → Il est neuf heures moins ___.", "dix"]]},
{k: "mc", q: "Choose.", i: [
["Le jour après mardi, c'est ___.", ["mercredi", "jeudi", "lundi"]], ["Le premier mois de l'année : ___", ["janvier", "juin", "juillet"]], ["Noël est en ___.", ["décembre", "novembre", "janvier"]], ["Le week-end : samedi et ___.", ["dimanche", "vendredi", "lundi"]], ["on 1 May", ["le premier mai", "le un mai", "le mai premier"]], ["I play tennis on Saturdays.", ["Je joue au tennis le samedi.", "Je joue au tennis samedi.", "Je joue au tennis en samedi."]]]}
]});

U({id: "v-03", t: "Family and describing people", s: "A1–A2 · la tante, le neveu, les cheveux bouclés",
e: list([["les parents", "parents / relatives", "le père, la mère", "father, mother"], ["le frère, la sœur", "brother, sister", "le fils, la fille", "son, daughter"], ["le mari, la femme", "husband, wife", "les grands-parents", "grandparents"], ["l'oncle, la tante", "uncle, aunt", "le cousin, la cousine", "cousin"], ["le neveu, la nièce", "nephew, niece", "le petit-fils, la petite-fille", "grandson, granddaughter"], ["le beau-père, la belle-mère", "father-in-law / stepfather…", "enfant unique", "only child"]]) +
`<h3>Appearance</h3><p>Il est grand / petit / mince / costaud. Elle a <b>les</b> cheveux longs, courts, blonds, bruns, roux, frisés. Il a <b>les</b> yeux bleus, verts, <b>marron</b> (never changes). Il porte des lunettes, une barbe.</p>
<h3>Personality</h3>` + list([["sympa, gentil(le)", "nice, kind", "drôle", "funny"], ["timide", "shy", "bavard(e)", "talkative"], ["sérieux / sérieuse", "serious, reliable", "travailleur / travailleuse", "hard-working"], ["paresseux / paresseuse", "lazy", "généreux / généreuse", "generous"]]) +
`<div class="warn"><b>Attention</b> <i>les parents</i> can also mean all your relatives. <i>ma femme</i> = my wife (and a woman).</div>`,
x: [
{k: "gap", q: "Who is it?", i: [
["La sœur de mon père est ma ___.", "tante"], ["Le fils de mon frère est mon ___.", "neveu"], ["La mère de ma mère est ma ___.", "grand-mère"], ["Le mari de ma tante est mon ___.", "oncle"], ["La fille de ma sœur est ma ___.", "nièce"], ["Les enfants de mon oncle sont mes ___.", "cousins"], ["Je n'ai pas de frères et sœurs : je suis ___.", "enfant unique|fils unique|fille unique"], ["Le père de ma femme est mon ___.", "beau-père"]]},
{k: "mc", q: "Choose.", i: [
["Il n'est pas grand, il est ___.", ["petit", "mince", "gros"]], ["Elle n'est pas timide, elle est très ___.", ["bavarde", "sérieuse", "paresseuse"]], ["Il ne travaille pas beaucoup : il est ___.", ["paresseux", "travailleur", "généreux"]], ["Elle a les yeux ___.", ["marron", "marrons", "brunes"]], ["Il ___ des lunettes.", ["porte", "a sur", "met sur"]]]},
{k: "free", q: "Describe a member of your family: appearance and personality (five sentences).", m: "Ma sœur s'appelle Clara. Elle a trente ans. Elle est petite et mince, elle a les cheveux bruns et frisés et les yeux marron. Elle est très drôle et un peu bavarde. Elle est aussi très généreuse : elle aide tout le monde."}
]});

U({id: "v-04", t: "The home", s: "A1–A2 · le salon, l'étage, le loyer",
e: list([["l'immeuble (m)", "block of flats", "l'appartement (m)", "flat"], ["le rez-de-chaussée", "ground floor", "le premier étage", "first floor"], ["la pièce", "room (any)", "la chambre", "bedroom"], ["le salon / le séjour", "living room", "la salle à manger", "dining room"], ["la cuisine", "kitchen, cooking", "la salle de bains", "bathroom"], ["les toilettes (f pl)", "toilet", "le couloir", "corridor"], ["le jardin", "garden", "la cave", "cellar"]]) +
`<h3>Furniture and equipment</h3>` + list([["le lit", "bed", "l'armoire (f)", "wardrobe"], ["le canapé", "sofa", "l'étagère (f)", "shelf"], ["le bureau", "desk, office", "le frigo", "fridge"], ["le four", "oven", "l'évier (m)", "sink"], ["la douche", "shower", "la baignoire", "bath"]]) +
`<h3>Renting</h3>` + list([["louer", "to rent", "déménager", "to move house"], ["le loyer", "rent", "les charges (f)", "service charges"], ["le / la propriétaire", "owner, landlord", "le / la locataire", "tenant"]]) +
`<div class="warn"><b>Faux ami</b> <i>une chambre</i> is a bedroom; "a room" in general is <i>une pièce</i>.</div>`,
x: [
{k: "mc", q: "Choose.", i: [
["On dort dans ___.", ["la chambre", "la cuisine", "le salon"]], ["On range les vêtements dans ___.", ["l'armoire", "le frigo", "le four"]], ["On prend une douche dans ___.", ["la salle de bains", "le salon", "le couloir"]], ["Le rez-de-chaussée, c'est ___.", ["the ground floor", "the basement", "the attic"]], ["La personne qui paie le loyer : ___", ["le locataire", "le propriétaire", "le voisin"]], ["Un appartement de trois ___ : un salon et deux chambres.", ["pièces", "chambres", "salles"]]]},
{k: "gap", q: "Complete.", i: [
["J'habite au troisième ___ d'un immeuble.", "étage"], ["Nous allons ___ le mois prochain : nous avons trouvé une maison plus grande.", "déménager"], ["Le ___ est de 900 euros par mois.", "loyer"], ["Je mets le lait dans le ___.", "frigo|réfrigérateur"], ["Je regarde la télé, assis sur le ___.", "canapé"]]},
{k: "free", q: "Describe your home (five sentences: type, rooms, your favourite room, what's in it).", m: "J'habite dans un appartement au deuxième étage. Il y a trois pièces : un salon, une chambre et un petit bureau. La cuisine est ouverte sur le salon. Ma pièce préférée, c'est le salon : il y a un grand canapé et beaucoup d'étagères avec des livres. Le seul problème, c'est le loyer !"}
]});

U({id: "v-05", t: "Food, shops and restaurants", s: "A1–A2 · la boulangerie, l'addition, saignant",
e: list([["le pain, la baguette", "bread", "le beurre", "butter"], ["le fromage", "cheese", "l'œuf (m)", "egg"], ["la viande, le poulet", "meat, chicken", "le poisson", "fish"], ["les légumes (m)", "vegetables", "les fruits (m)", "fruit"], ["les pâtes (f), le riz", "pasta, rice", "le sel, le poivre, le sucre", "salt, pepper, sugar"]]) +
`<h3>Shops</h3>` + list([["la boulangerie", "bakery", "la boucherie", "butcher's"], ["la poissonnerie", "fishmonger's", "l'épicerie (f)", "grocer's"], ["le marché", "market", "la librairie", "bookshop (not a library!)"]]) +
`<h3>At the restaurant</h3>` + list([["la carte", "menu (list of dishes)", "le menu", "set menu"], ["l'entrée (f)", "starter", "le plat (principal)", "main course"], ["le dessert", "dessert", "l'addition (f)", "the bill"], ["saignant / à point / bien cuit", "rare / medium / well done", "une carafe d'eau", "tap water (free)"]]) +
`<ul class="ex"><li>Je vais prendre le poulet. / Pour moi, le poisson.</li><li>L'addition, s'il vous plaît.</li></ul>`,
x: [
{k: "mc", q: "Where do you buy it?", i: [
["du pain", ["à la boulangerie", "à la boucherie", "à la librairie"]], ["un steak", ["à la boucherie", "à la poissonnerie", "à la boulangerie"]], ["du saumon", ["à la poissonnerie", "à la boucherie", "à l'épicerie"]], ["un roman", ["à la librairie", "à la bibliothèque", "à la boulangerie"]], ["des médicaments", ["à la pharmacie", "à la droguerie", "à l'épicerie"]]]},
{k: "gap", q: "Complete the conversation.", i: [
["– Vous avez choisi ? – Oui, comme ___, je vais prendre une soupe.", "entrée"], ["– Et comme ___ principal ?", "plat"], ["– Le steak, je le voudrais ___. (rare)", "saignant"], ["– Vous voulez un ___ ? – Oui, une mousse au chocolat.", "dessert"], ["– L'___, s'il vous plaît !", "addition"]]},
{k: "free", q: "You are in a restaurant. Write what you say to order a full meal and a drink, then ask for the bill.", m: "Bonsoir ! Comme entrée, je vais prendre la salade de chèvre chaud. Ensuite, pour le plat, je voudrais le poulet rôti avec des frites. Et une carafe d'eau, s'il vous plaît. … C'était délicieux ! L'addition, s'il vous plaît."}
]});

U({id: "v-06", t: "The body and health", s: "A2 · avoir mal à, l'ordonnance, la fièvre",
e: list([["la tête", "head", "les cheveux (m)", "hair"], ["l'œil (m), les yeux", "eye, eyes", "le nez, la bouche", "nose, mouth"], ["la dent", "tooth", "l'oreille (f)", "ear"], ["la gorge", "throat", "le cou", "neck"], ["le dos", "back", "le ventre", "stomach"], ["le bras, la main", "arm, hand", "le doigt", "finger"], ["la jambe, le genou", "leg, knee", "le pied", "foot"]]) +
`<h3>Saying what's wrong</h3><p><b>avoir mal à</b> + body part: j'ai mal <b>à la</b> tête, <b>au</b> dos, <b>à l'</b>oreille, <b>aux</b> dents.</p>` +
list([["être malade", "to be ill", "avoir de la fièvre", "to have a temperature"], ["tousser", "to cough", "avoir un rhume / la grippe", "to have a cold / the flu"], ["prendre rendez-vous", "to make an appointment", "une ordonnance", "a prescription"], ["se casser la jambe", "to break one's leg", "se sentir mieux", "to feel better"]]),
x: [
{k: "gap", q: "Complete with <i>au, à la, à l'</i> or <i>aux</i>.", i: [
["J'ai mal ___ tête.", "à la"], ["Il a mal ___ dos.", "au"], ["Elle a mal ___ dents.", "aux"], ["J'ai mal ___ oreille.", "à l'"], ["Tu as mal ___ ventre ?", "au"], ["J'ai mal ___ pieds.", "aux"]]},
{k: "mc", q: "Choose.", i: [
["Le médecin me donne une ___ pour la pharmacie.", ["ordonnance", "recette", "prescription"]], ["J'ai 39 °C : j'ai de la ___.", ["fièvre", "grippe", "toux"]], ["Je ___ beaucoup : j'ai mal à la gorge.", ["tousse", "guéris", "casse"]], ["Il s'est ___ la jambe au ski.", ["cassé", "fait mal", "soigné"]], ["Je vais mieux, je me ___ mieux.", ["sens", "suis", "fais"]]]},
{k: "free", q: "Phone the doctor's surgery: say what's wrong and ask for an appointment (four sentences).", m: "Bonjour, je voudrais prendre rendez-vous avec le docteur Martin, s'il vous plaît. Depuis deux jours, j'ai mal à la gorge et je tousse beaucoup. Hier soir, j'avais aussi de la fièvre. Est-ce que vous avez un créneau aujourd'hui ou demain matin ?"}
]});

U({id: "v-07", t: "Town, travel and transport", s: "A2 · le quai, l'aller-retour, tout droit",
e: `<h3>How you travel</h3><p><b>à</b> pied, <b>à</b> vélo, <b>à</b> moto (you are on it) · <b>en</b> voiture, <b>en</b> train, <b>en</b> bus, <b>en</b> avion, <b>en</b> métro (you are inside it)</p>` +
list([["la gare", "train station", "l'aéroport (m)", "airport"], ["l'arrêt de bus (m)", "bus stop", "la station de métro", "metro station"], ["le billet", "ticket", "un aller simple / un aller-retour", "single / return"], ["le quai, la voie", "platform, track", "la correspondance", "connection, change"], ["le retard", "delay", "être en retard / en avance", "to be late / early"]]) +
`<h3>Directions</h3>` + list([["Allez tout droit.", "Go straight on.", "Tournez à gauche / à droite.", "Turn left / right."], ["Traversez la rue.", "Cross the street.", "au feu, au carrefour", "at the lights, at the crossroads"], ["au coin de la rue", "on the corner", "C'est à cinq minutes à pied.", "It's a five-minute walk."]]) +
`<h3>At the hotel</h3><p>une chambre simple / double · réserver · la réception · le petit-déjeuner est compris ? · la clé</p>`,
x: [
{k: "gap", q: "Write <i>à</i> or <i>en</i>.", i: [
["Je vais au travail ___ pied.", "à"], ["Elle va à l'école ___ vélo.", "à"], ["On part ___ train.", "en"], ["Ils voyagent ___ avion.", "en"], ["Tu viens ___ voiture ?", "en"], ["Je rentre ___ bus.", "en"]]},
{k: "mc", q: "How do you say it?", i: [
["Go straight on.", ["Allez tout droit.", "Allez à droite.", "Tournez droit."]], ["Cross the street.", ["Traversez la rue.", "Tournez la rue.", "Passez à la rue."]], ["at the traffic lights", ["au feu", "au coin", "au carrefour"]], ["a return ticket", ["un aller-retour", "un aller simple", "un retour"]], ["The train is late.", ["Le train a du retard.", "Le train est tard.", "Le train est en avance."]], ["the platform", ["le quai", "la plate-forme", "la gare"]]]},
{k: "free", q: "Give directions from the nearest station to your home (five sentences).", m: "En sortant de la gare, tournez à gauche. Allez tout droit jusqu'au feu, puis traversez la rue. Prenez la deuxième rue à droite. Ma maison est au coin de la rue, en face de la boulangerie. C'est à dix minutes à pied."}
]});

U({id: "v-08", t: "Work and studies", s: "A2–B1 · le boulot, postuler, réussir un examen",
e: list([["le travail / le boulot (informal)", "work, job", "le métier", "occupation, trade"], ["l'entreprise (f)", "company", "le / la collègue", "colleague"], ["le / la patron(ne), le chef", "boss", "le salaire", "salary"], ["le CV", "CV, résumé", "l'entretien d'embauche (m)", "job interview"], ["postuler (à un poste)", "to apply", "embaucher", "to hire"], ["démissionner", "to resign", "licencier", "to dismiss, lay off"], ["être au chômage", "to be unemployed", "à temps plein / partiel", "full / part time"], ["la retraite", "retirement", "faire grève", "to go on strike"]]) +
`<h3>Studies</h3>` + list([["l'école (primaire)", "primary school (6–11)", "le collège", "secondary school (11–15)"], ["le lycée", "sixth form / high school (15–18)", "la fac(ulté), l'université", "university"], ["le bac(calauréat)", "final school exam", "la matière", "subject"], ["la note", "mark, grade", "le diplôme", "qualification, degree"]]) +
`<div class="warn"><b>Faux ami</b> <i>passer un examen</i> = to <b>take</b> an exam. To pass = <i>réussir</i>; to fail = <i>rater</i>, <i>échouer à</i>.</div>`,
x: [
{k: "mc", q: "Choose.", i: [
["Je ___ un examen demain : je suis stressé.", ["passe", "réussis", "rate"]], ["Bravo, tu as ___ ton examen !", ["réussi", "passé", "raté"]], ["Il a quitté son travail : il a ___.", ["démissionné", "licencié", "embauché"]], ["Elle cherche du travail : elle est au ___.", ["chômage", "bureau", "collège"]], ["Mon ___ est de 2 500 euros par mois.", ["salaire", "loyer", "métier"]], ["En France, on va au ___ de 11 à 15 ans.", ["collège", "lycée", "université"]], ["Pour un emploi, on envoie son CV et on passe un ___ d'embauche.", ["entretien", "examen", "emploi"]]]},
{k: "free", q: "Describe your job or your studies: what, where, since when, what you like and don't like.", m: "Je suis ingénieure dans une entreprise de logiciels à Leeds. J'y travaille depuis quatre ans, à temps plein. J'aime beaucoup mes collègues et mes projets sont intéressants. Par contre, j'ai trop de réunions ! L'année prochaine, j'aimerais passer un diplôme de gestion de projet."}
]});

U({id: "v-09", t: "Opinions and feelings", s: "A2–B1 · à mon avis, ça m'est égal, déçu",
e: `<h3>Giving your opinion</h3>` + list([["Je pense que… / Je trouve que…", "I think that…", "À mon avis… / Selon moi…", "In my opinion…"], ["Je suis d'accord (avec toi).", "I agree (with you).", "Je ne suis pas d'accord.", "I disagree."], ["Tu as raison.", "You're right.", "Ça dépend.", "It depends."], ["Ça me plaît.", "I like it.", "Ça m'est égal.", "I don't mind."], ["J'en ai marre ! (informal)", "I'm fed up!", "Ça ne me dit rien.", "I don't fancy it."]]) +
`<h3>Feelings</h3>` + list([["heureux / heureuse", "happy", "triste", "sad"], ["déçu(e)", "disappointed", "fier / fière", "proud"], ["inquiet / inquiète", "worried", "énervé(e)", "annoyed, wound up"], ["surpris(e)", "surprised", "stressé(e)", "stressed"]]) +
`<h3>Small words that make you sound natural</h3><p><b>en fait</b> (actually) · <b>du coup</b> (so, as a result: informal) · <b>bref</b> (anyway, in short) · <b>quand même</b> (still, all the same) · <b>d'ailleurs</b> (besides, by the way)</p>`,
x: [
{k: "mc", q: "How do you say it?", i: [
["I don't mind.", ["Ça m'est égal.", "Ça me plaît.", "Ça dépend."]], ["In my opinion…", ["À mon avis…", "Dans mon opinion…", "Pour mon avis…"]], ["I agree.", ["Je suis d'accord.", "J'ai d'accord.", "Je suis accord."]], ["I'm fed up!", ["J'en ai marre !", "Je suis plein !", "J'ai assez !"]], ["She was disappointed.", ["Elle était déçue.", "Elle était déceptive.", "Elle était décevante."]], ["Actually, I prefer tea.", ["En fait, je préfère le thé.", "Actuellement, je préfère le thé.", "Au fait, je préfère le thé."]]]},
{k: "gap", q: "Complete with the feeling. Make it agree with the speaker.", i: [
["J'ai perdu mon portefeuille et le bus est en retard : je suis très ___. (annoyed, a man)", "énervé"], ["Ma fille a réussi son bac, je suis très ___ d'elle. (proud, a woman)", "fière"], ["Il n'est pas encore rentré, je suis ___. (worried, a woman)", "inquiète"], ["Je ne m'attendais pas à ça ! Je suis ___. (surprised, a man)", "surpris"]]},
{k: "free", q: "Les réseaux sociaux : bonne ou mauvaise chose ? Give your opinion in five sentences.", m: "À mon avis, les réseaux sociaux sont utiles, mais dangereux. D'un côté, ils permettent de garder le contact avec nos amis à l'étranger. De l'autre, on y passe beaucoup trop de temps. En fait, je trouve qu'ils nous rendent parfois tristes ou stressés. Du coup, j'essaie de les utiliser seulement le soir."}
]});

U({id: "v-10", t: "Clothes and shopping", s: "A2 · la taille, la pointure, en solde",
e: list([["le pantalon", "trousers", "la jupe, la robe", "skirt, dress"], ["la chemise / le chemisier", "shirt / blouse", "le pull", "jumper"], ["la veste", "jacket", "le manteau", "coat"], ["les chaussures, les baskets", "shoes, trainers", "les chaussettes", "socks"], ["l'écharpe (f)", "scarf", "le chapeau", "hat"]]) +
`<h3>In the shop</h3>` + list([["Quelle est votre taille ?", "What size are you? (clothes)", "Quelle est votre pointure ?", "What size are you? (shoes)"], ["Je peux l'essayer ?", "Can I try it on?", "la cabine d'essayage", "fitting room"], ["Ça vous va très bien.", "It really suits you.", "C'est trop grand / petit.", "It's too big / small."], ["en solde", "on sale", "payer par carte / en espèces", "pay by card / in cash"], ["le ticket de caisse", "receipt", "échanger / rembourser", "exchange / refund"]]) +
`<div class="warn"><b>Faux ami</b> <i>une veste</i> is a jacket, not a vest.</div>`,
x: [
{k: "mc", q: "How do you say it?", i: [
["What size are you? (shoes)", ["Quelle pointure faites-vous ?", "Quelle taille faites-vous ?"]], ["Can I try it on?", ["Je peux l'essayer ?", "Je peux le tester ?"]], ["It really suits you!", ["Ça te va très bien !", "Ça te fait très bien !"]], ["on sale", ["en solde", "à vendre", "en vente"]], ["in cash", ["en espèces", "en change", "en billet"]]]},
{k: "gap", q: "Complete.", i: [
["En hiver, je porte un ___ et une écharpe.", "manteau"], ["Pour courir, je mets mes ___.", "baskets"], ["Ce pantalon est trop grand, je peux l'___ ?", "échanger"], ["Je chausse du 39 : c'est ma ___.", "pointure"], ["Pour un échange, gardez votre ticket de ___.", "caisse"]]}
]});

U({id: "v-11", t: "False friends", s: "B1 · actuellement, librairie, sensible",
e: `<p>Words that look English but mean something else. These cause the most common mistakes for English speakers.</p>
<div class="tw"><table class="t"><tr><th>French</th><th>means</th><th>"English word" in French</th></tr>
<tr><td>actuellement</td><td class="tr">currently</td><td>actually = en fait</td></tr>
<tr><td>éventuellement</td><td class="tr">possibly</td><td>eventually = finalement</td></tr>
<tr><td>une librairie</td><td class="tr">bookshop</td><td>library = une bibliothèque</td></tr>
<tr><td>sensible</td><td class="tr">sensitive</td><td>sensible = raisonnable</td></tr>
<tr><td>rester</td><td class="tr">to stay</td><td>to rest = se reposer</td></tr>
<tr><td>attendre</td><td class="tr">to wait</td><td>to attend = assister à</td></tr>
<tr><td>blesser</td><td class="tr">to injure</td><td>to bless = bénir</td></tr>
<tr><td>la monnaie</td><td class="tr">change, currency</td><td>money = l'argent</td></tr>
<tr><td>une location</td><td class="tr">a rental</td><td>location = un emplacement, un lieu</td></tr>
<tr><td>demander</td><td class="tr">to ask</td><td>to demand = exiger</td></tr>
<tr><td>un préservatif</td><td class="tr">a condom</td><td>preservative = un conservateur</td></tr>
<tr><td>excité(e)</td><td class="tr">over-excited, aroused</td><td>excited = impatient(e), j'ai hâte</td></tr></table></div>
<div class="tip">"I'm excited to see you" = <i>J'ai hâte de te voir.</i></div>`,
x: [
{k: "mc", q: "Choose the correct translation.", i: [
["I'm currently working in Lyon.", ["Je travaille actuellement à Lyon.", "Je travaille en fait à Lyon."]], ["Let's go to the library.", ["Allons à la bibliothèque.", "Allons à la librairie."]], ["She is very sensible.", ["Elle est très raisonnable.", "Elle est très sensible."]], ["I'll attend the meeting.", ["J'assisterai à la réunion.", "J'attendrai la réunion."]], ["Do you have any change?", ["Tu as de la monnaie ?", "Tu as du change ?"]], ["Eventually, he agreed.", ["Finalement, il a accepté.", "Éventuellement, il a accepté."]], ["I want to rest.", ["Je veux me reposer.", "Je veux rester."]], ["This jam contains no preservatives.", ["Cette confiture ne contient pas de conservateurs.", "Cette confiture ne contient pas de préservatifs."]], ["I'm so excited about the trip!", ["J'ai trop hâte de partir en voyage !", "Je suis très excité par le voyage !"]]]}
]});

U({id: "v-12", t: "Everyday idioms", s: "B1 · poser un lapin, avoir la flemme",
e: `<p>Idioms the French really use. Learn them as whole phrases.</p>
<div class="tw"><table class="t"><tr><th>expression</th><th>meaning</th></tr>
<tr><td>avoir la flemme (de)</td><td class="tr">can't be bothered (informal)</td></tr>
<tr><td>poser un lapin à qqn</td><td class="tr">to stand someone up</td></tr>
<tr><td>coûter les yeux de la tête</td><td class="tr">to cost an arm and a leg</td></tr>
<tr><td>avoir le coup de foudre</td><td class="tr">to fall in love at first sight</td></tr>
<tr><td>il pleut des cordes</td><td class="tr">it's pouring</td></tr>
<tr><td>tomber dans les pommes</td><td class="tr">to faint</td></tr>
<tr><td>être dans la lune</td><td class="tr">to be daydreaming</td></tr>
<tr><td>faire la grasse matinée</td><td class="tr">to have a lie-in</td></tr>
<tr><td>avoir du pain sur la planche</td><td class="tr">to have a lot of work to do</td></tr>
<tr><td>ce n'est pas la mer à boire</td><td class="tr">it's not that hard</td></tr>
<tr><td>donner sa langue au chat</td><td class="tr">to give up guessing</td></tr>
<tr><td>avoir le cafard</td><td class="tr">to feel down</td></tr></table></div>`,
x: [
{k: "mc", q: "Choose the idiom.", i: [
["Il fait un temps horrible : il pleut ___ !", ["des cordes", "des chats", "des pommes"]], ["Ce sac Chanel coûte les yeux de ___.", ["la tête", "la main", "la planche"]], ["J'ai attendu Paul une heure : il m'a posé un ___.", ["lapin", "chat", "cafard"]], ["Je n'ai pas envie de faire le ménage, j'ai ___.", ["la flemme", "le cafard", "la lune"]], ["Dimanche, je fais la ___ : je me lève à midi.", ["grasse matinée", "mer à boire", "pomme"]], ["Je ne trouve pas la réponse, je donne ma langue ___.", ["au chat", "au lapin", "à la tête"]], ["Ne t'inquiète pas, l'examen, ce n'est pas la mer ___ !", ["à boire", "à manger", "à voir"]], ["Elle s'est sentie mal et elle est tombée dans ___.", ["les pommes", "la lune", "les cordes"]]]},
{k: "free", q: "Write a short story (five sentences) that uses at least three of these idioms.", m: "Samedi, j'avais rendez-vous avec Hugo, mais il m'a posé un lapin. En plus, il pleuvait des cordes et j'avais oublié mon parapluie. Je suis rentrée et j'avais un peu le cafard. Dimanche, j'ai fait la grasse matinée pour oublier. Le soir, Hugo m'a appelée : il avait simplement oublié… il est vraiment dans la lune !"}
]});
}

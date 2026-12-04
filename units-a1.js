{
window.UNITS = window.UNITS || [];
const U = o => window.UNITS.push(Object.assign({lv: "A1"}, o));

U({id: "a1-01", t: "Être: to be", s: "je suis, tu es… and the subject pronouns",
e: `<div class="tw"><table class="t"><tr><th>Pronoun</th><th>être</th><th></th></tr>
<tr><td>je</td><td><b>suis</b></td><td class="tr">I am</td></tr>
<tr><td>tu</td><td><b>es</b></td><td class="tr">you are (one friend)</td></tr>
<tr><td>il / elle / on</td><td><b>est</b></td><td class="tr">he / she is, we are (informal)</td></tr>
<tr><td>nous</td><td><b>sommes</b></td><td class="tr">we are</td></tr>
<tr><td>vous</td><td><b>êtes</b></td><td class="tr">you are (polite, or more than one)</td></tr>
<tr><td>ils / elles</td><td><b>sont</b></td><td class="tr">they are</td></tr></table></div>
<h3>Tu or vous?</h3>
<p><b>tu</b> = one person you know well (friend, family, child). <b>vous</b> = one person you don't know well, or any group.</p>
<ul class="ex"><li>Tu es prête, Léa ? <i>Are you ready, Léa?</i></li><li>Vous êtes Madame Martin ? <i>Are you Mrs Martin?</i></li></ul>
<h3>On, ils, elles</h3>
<p><b>on</b> means "we" in everyday speech and takes the <i>il</i> form: <span class="hl">On est</span> en retard ! <b>elles</b> = only women or feminine nouns. <b>ils</b> = men, or a mixed group: Paul et Marie ? <span class="hl">Ils</span> sont au café.</p>
<h3>Uses</h3>
<ul class="ex"><li>Je suis <span class="hl">professeur</span>. <i>I'm a teacher. (no article before a job)</i></li><li>Elle est anglaise. <i>She's English.</i></li><li>Nous sommes à Paris. <i>We're in Paris.</i></li></ul>
<div class="warn"><b>Attention</b> Nationalities and jobs take no capital letter and no article after être: <i>Il est français. Elle est avocate.</i></div>`,
x: [
{k: "gap", q: "Complete with the correct form of <i>être</i>.", i: [
["Je ___ anglaise.", "suis"], ["Tu ___ en retard ?", "es"], ["Marc ___ médecin.", "est"], ["Nous ___ à Paris.", "sommes"], ["Vous ___ fatigué ?", "êtes"], ["Mes parents ___ en vacances.", "sont"], ["On ___ prêts !", "est"], ["Anne et Julie ___ sympas.", "sont"]]},
{k: "mc", q: "Choose the right pronoun.", i: [
["___ êtes français ?", ["Vous", "Tu", "Nous"]], ["___ sommes amis.", ["Nous", "Vous", "Ils"]], ["___ es là ?", ["Tu", "Je", "Il"]], ["Paul et Marie ? ___ sont au café.", ["Ils", "Elles", "On"]], ["___ suis contente.", ["Je", "Tu", "Elle"]], ["Anne et Julie ? ___ sont sœurs.", ["Elles", "Ils", "Vous"]]]},
{k: "tr", q: "Translate into French.", i: [
["I am a student. (a man speaking)", "Je suis étudiant"], ["She is in London.", "Elle est à Londres"], ["We are tired. (nous, two men)", "Nous sommes fatigués"], ["They are French. (two women)", "Elles sont françaises"], ["You are late. (vous)", "Vous êtes en retard"]]},
{k: "free", q: "Introduce yourself in four sentences with <i>être</i>: name, nationality, job, where you are now.", m: "Je suis Sarah. Je suis anglaise. Je suis infirmière. En ce moment, je suis à Londres, mais ma famille est à Manchester."}
]});

U({id: "a1-02", t: "Avoir: to have", s: "j'ai, tu as… and expressions with avoir",
e: `<div class="tw"><table class="t"><tr><th>Pronoun</th><th>avoir</th></tr>
<tr><td>j'</td><td><b>ai</b></td></tr><tr><td>tu</td><td><b>as</b></td></tr><tr><td>il / elle / on</td><td><b>a</b></td></tr><tr><td>nous</td><td><b>avons</b></td></tr><tr><td>vous</td><td><b>avez</b></td></tr><tr><td>ils / elles</td><td><b>ont</b></td></tr></table></div>
<h3>Age uses avoir</h3>
<ul class="ex"><li>J'<span class="hl">ai</span> 25 ans. <i>I'm 25. (literally: I have 25 years)</i></li><li>Tu as quel âge ? <i>How old are you?</i></li></ul>
<h3>Where English says "to be", French often says avoir</h3>
<div class="tw"><table class="t"><tr><td>avoir faim / soif</td><td class="tr">to be hungry / thirsty</td></tr><tr><td>avoir chaud / froid</td><td class="tr">to be hot / cold (a person)</td></tr><tr><td>avoir peur (de)</td><td class="tr">to be afraid (of)</td></tr><tr><td>avoir raison / tort</td><td class="tr">to be right / wrong</td></tr><tr><td>avoir sommeil</td><td class="tr">to be sleepy</td></tr><tr><td>avoir besoin de</td><td class="tr">to need</td></tr><tr><td>avoir envie de</td><td class="tr">to feel like, to want</td></tr></table></div>
<div class="warn"><b>Attention</b> <i>ils sont</i> (they are, an "s" sound) and <i>ils ont</i> (they have, a "z" sound: ils‿ont) sound different. Say them out loud.</div>`,
x: [
{k: "gap", q: "Complete with <i>avoir</i>.", i: [
["J'___ deux frères.", "ai"], ["Tu ___ quel âge ?", "as"], ["Nous ___ un chat.", "avons"], ["Vous ___ une voiture ?", "avez"], ["Elle ___ trente ans.", "a"], ["Ils ___ faim.", "ont"], ["On ___ le temps.", "a"], ["Mes amis ___ un appartement à Lyon.", "ont"]]},
{k: "mc", q: "Choose the expression that fits.", i: [
["Il fait 35 degrés : j'ai ___.", ["chaud", "froid", "faim"]], ["Je voudrais un sandwich, j'ai ___.", ["faim", "soif", "sommeil"]], ["Oui, c'est la bonne réponse : tu as ___.", ["raison", "tort", "peur"]], ["Elle a ___ des araignées.", ["peur", "besoin", "chaud"]], ["J'ai ___ d'un stylo pour écrire.", ["besoin", "raison", "faim"]], ["Il est minuit, j'ai ___.", ["sommeil", "soif", "raison"]]]},
{k: "mc", q: "<i>Être</i> or <i>avoir</i>?", i: [
["Marie ___ vingt ans.", ["a", "est"]], ["Nous ___ fatigués.", ["sommes", "avons"]], ["Vous ___ froid ?", ["avez", "êtes"]], ["Ils ___ à la maison.", ["sont", "ont"]], ["Ils ___ une maison.", ["ont", "sont"]], ["Tu ___ raison.", ["as", "es"]]]},
{k: "tr", q: "Translate into French.", i: [
["I am thirty.", "J'ai trente ans|J'ai 30 ans"], ["We are cold. (nous)", "Nous avons froid"], ["She is afraid.", "Elle a peur"], ["They need a car. (ils)", "Ils ont besoin d'une voiture"]]}
]});

U({id: "a1-03", t: "Masculine and feminine nouns", s: "le, la, l', un, une",
e: `<p>Every French noun is masculine or feminine. Always learn a noun <b>with its article</b>.</p>
<div class="tw"><table class="t"><tr><th></th><th>masculine</th><th>feminine</th></tr>
<tr><td>the</td><td><b>le</b> livre</td><td><b>la</b> table</td></tr>
<tr><td>the + vowel / silent h</td><td><b>l'</b>arbre, <b>l'</b>hôtel</td><td><b>l'</b>école, <b>l'</b>heure</td></tr>
<tr><td>a / an</td><td><b>un</b> livre</td><td><b>une</b> table</td></tr></table></div>
<h3>Endings that help</h3>
<div class="tw"><table class="t"><tr><th>usually masculine</th><th>usually feminine</th></tr>
<tr><td>-age (le fromage)<br>-ment (le moment)<br>-eau (le bureau)<br>-isme (le tourisme)<br>-ème (le problème)</td><td>-tion / -sion (la nation)<br>-té (la liberté)<br>-ette (la baguette)<br>-ure (la voiture)<br>-ence / -ance (la France)</td></tr></table></div>
<div class="warn"><b>Exceptions to know</b> la plage, la page, l'image (f) · l'eau (f) · l'été (m) · le silence (m).</div>
<div class="tip">People: often add <b>-e</b> for the feminine: un ami → une amie, un étudiant → une étudiante.</div>`,
x: [
{k: "mc", q: "Choose the article.", i: [
["___ maison", ["la", "le"]], ["___ livre", ["le", "la"]], ["___ voiture", ["la", "le"]], ["___ fromage", ["le", "la"]], ["___ télévision", ["la", "le"]], ["___ université", ["l'", "la", "le"]], ["___ problème", ["le", "la"]], ["___ plage", ["la", "le"]]]},
{k: "gap", q: "Write <i>un</i> or <i>une</i>.", i: [
["J'ai ___ frère et ___ sœur.", "un", "une"], ["C'est ___ bonne idée.", "une"], ["Il y a ___ hôtel près d'ici.", "un"], ["Je cherche ___ pharmacie.", "une"], ["Elle a ___ chien et ___ voiture.", "un", "une"], ["Nous avons ___ problème.", "un"]]},
{k: "gap", q: "Write <i>le</i>, <i>la</i> or <i>l'</i>.", i: [
["___ soleil", "le"], ["___ lune", "la"], ["___ école", "l'"], ["___ musée", "le"], ["___ eau", "l'"], ["___ mer", "la"], ["___ nuit", "la"], ["___ jour", "le"]]}
]});

U({id: "a1-04", t: "Plural nouns", s: "les, des and plural endings",
e: `<div class="tw"><table class="t"><tr><th>singular</th><th>plural</th></tr><tr><td>le / la / l'</td><td><b>les</b></td></tr><tr><td>un / une</td><td><b>des</b></td></tr></table></div>
<p>Most nouns add <b>-s</b>, which is silent: le chat → les chat<b>s</b>. You hear the plural on the article: <i>le</i> / <i>les</i>.</p>
<div class="tw"><table class="t"><tr><th>ending</th><th>plural</th><th>example</th></tr>
<tr><td>-s, -x, -z</td><td>no change</td><td>le bus → les bus, le prix → les prix</td></tr>
<tr><td>-eau, -eu</td><td>+x</td><td>le gâteau → les gâteau<b>x</b>, le jeu → les jeu<b>x</b></td></tr>
<tr><td>-al</td><td>-aux</td><td>le journal → les journ<b>aux</b></td></tr>
<tr><td>-ou (7 nouns)</td><td>+x</td><td>bijou, caillou, chou, genou, hibou, joujou, pou → bijou<b>x</b>…</td></tr></table></div>
<div class="warn"><b>Irregular</b> l'œil → les yeux · Monsieur → Messieurs · Madame → Mesdames.</div>
<div class="tip">Liaison: les‿amis, des‿enfants (a "z" sound before a vowel).</div>`,
x: [
{k: "gap", q: "Write the plural.", i: [
["un livre → des ___", "livres"], ["un gâteau → des ___", "gâteaux"], ["un journal → des ___", "journaux"], ["un prix → des ___", "prix"], ["un jeu → des ___", "jeux"], ["un œil → des ___", "yeux"], ["un animal → des ___", "animaux"], ["un bijou → des ___", "bijoux"], ["un nez → des ___", "nez"], ["un hôpital → des ___", "hôpitaux"]]},
{k: "tr", q: "Make these plural (article + noun).", i: [
["le chat", "les chats"], ["une table", "des tables"], ["l'enfant", "les enfants"], ["un cheveu", "des cheveux"], ["le bateau", "les bateaux"], ["l'oiseau", "les oiseaux"]]}
]});

U({id: "a1-05", t: "Present tense: -er verbs", s: "parler, habiter, aimer…",
e: `<p>Most French verbs end in <b>-er</b>. Remove -er and add the endings:</p>
<div class="tw"><table class="t"><tr><th></th><th>parler</th><th>aimer</th></tr>
<tr><td>je / j'</td><td>parl<b>e</b></td><td>j'aim<b>e</b></td></tr><tr><td>tu</td><td>parl<b>es</b></td><td>aim<b>es</b></td></tr><tr><td>il / elle / on</td><td>parl<b>e</b></td><td>aim<b>e</b></td></tr><tr><td>nous</td><td>parl<b>ons</b></td><td>aim<b>ons</b></td></tr><tr><td>vous</td><td>parl<b>ez</b></td><td>aim<b>ez</b></td></tr><tr><td>ils / elles</td><td>parl<b>ent</b></td><td>aim<b>ent</b></td></tr></table></div>
<p>-e, -es, -ent are silent: <i>parle, parles, parlent</i> sound the same.</p>
<p>The present means both "I speak" and "I am speaking": Je travaille. <i>I work / I'm working.</i></p>
<h3>Spelling changes</h3>
<ul><li>-ger: nous mang<b>e</b>ons · -cer: nous commen<b>ç</b>ons (keeps the soft sound)</li><li>acheter: j'ach<b>è</b>te, nous achetons · préférer: je préf<b>è</b>re, nous préférons</li><li>appeler: je m'appe<b>ll</b>e, nous nous appelons</li><li>payer: je pa<b>i</b>e or je pa<b>y</b>e</li></ul>
<div class="warn"><b>Attention</b> <i>aller</i> ends in -er but is irregular (Unit 11).</div>`,
x: [
{k: "gap", q: "Put the verb in the present.", i: [
["Je ___ (parler) français.", "parle"], ["Tu ___ (habiter) où ?", "habites"], ["Il ___ (travailler) dans une banque.", "travaille"], ["Nous ___ (regarder) un film.", "regardons"], ["Vous ___ (aimer) le café ?", "aimez"], ["Elles ___ (écouter) de la musique.", "écoutent"], ["J'___ (étudier) le droit.", "étudie"], ["On ___ (chercher) un restaurant.", "cherche"]]},
{k: "gap", q: "Watch the spelling.", i: [
["Nous ___ (manger) à midi.", "mangeons"], ["Nous ___ (commencer) à neuf heures.", "commençons"], ["J'___ (acheter) du pain.", "achète"], ["Je m'___ (appeler) Léa.", "appelle"], ["Tu ___ (préférer) le thé ?", "préfères"], ["Nous ___ (voyager) en train.", "voyageons"], ["Ils ___ (payer) par carte.", "paient|payent"], ["Vous ___ (répéter), s'il vous plaît ?", "répétez"]]},
{k: "free", q: "Write five sentences about your week with -er verbs (travailler, étudier, écouter, regarder, aimer, manger…).", m: "Je travaille du lundi au vendredi. Le soir, je regarde des séries et j'écoute des podcasts en français. Le mercredi, je mange avec ma sœur. J'aime beaucoup le week-end : je dessine et je marche dans le parc."}
]});

U({id: "a1-06", t: "Negation: ne… pas", s: "Je ne parle pas… · pas de",
e: `<p>Put <b>ne</b> before the verb and <b>pas</b> after it. <b>ne</b> becomes <b>n'</b> before a vowel.</p>
<ul class="ex"><li>Je <span class="hl">ne</span> parle <span class="hl">pas</span> allemand. <i>I don't speak German.</i></li><li>Elle <span class="hl">n'</span>aime <span class="hl">pas</span> le sport. <i>She doesn't like sport.</i></li></ul>
<h3>un, une, des → de / d'</h3>
<p>After a negative, <b>un, une, des</b> (and du, de la: Unit 14) become <b>de</b> (<b>d'</b> before a vowel):</p>
<ul class="ex"><li>J'ai <b>une</b> voiture. → Je n'ai pas <span class="hl">de</span> voiture.</li><li>Il y a <b>des</b> œufs. → Il n'y a pas <span class="hl">d'</span>œufs.</li></ul>
<div class="warn"><b>But</b> <i>le, la, les</i> do not change: Je n'aime pas <b>le</b> café. And with <i>être</i>, un/une stay: Ce n'est pas <b>un</b> problème.</div>
<div class="tip">In speech the French often drop <i>ne</i>: « Je sais pas. » Write it, though.</div>`,
x: [
{k: "tr", q: "Make these sentences negative.", i: [
["Je parle allemand.", "Je ne parle pas allemand"], ["Elle aime le sport.", "Elle n'aime pas le sport"], ["Nous habitons ici.", "Nous n'habitons pas ici"], ["J'ai une voiture.", "Je n'ai pas de voiture"], ["Il y a des croissants.", "Il n'y a pas de croissants"], ["C'est un problème.", "Ce n'est pas un problème"], ["Vous avez des enfants ?", "Vous n'avez pas d'enfants ?"], ["Tu es fatigué.", "Tu n'es pas fatigué"]]},
{k: "mc", q: "Choose the right word.", i: [
["Je n'ai pas ___ frères.", ["de", "des", "les"]], ["Il ne mange pas ___ viande.", ["de", "de la", "la"]], ["Je n'aime pas ___ chocolat.", ["le", "de", "du"]], ["Ce n'est pas ___ bonne idée.", ["une", "de", "d'"]], ["Nous n'avons pas ___ argent.", ["d'", "de l'", "l'"]]]}
]});

U({id: "a1-07", t: "Asking questions", s: "intonation, est-ce que, inversion, question words",
e: `<h3>Three ways to ask a yes/no question</h3>
<div class="tw"><table class="t"><tr><th>style</th><th>example</th></tr>
<tr><td>Voice goes up (spoken)</td><td>Tu parles anglais ?</td></tr>
<tr><td>Est-ce que (neutral)</td><td><b>Est-ce que</b> tu parles anglais ?</td></tr>
<tr><td>Inversion (formal, written)</td><td><b>Parles-tu</b> anglais ?</td></tr></table></div>
<p>With inversion, add <b>-t-</b> between two vowels: Parle<b>-t-</b>il ? A<b>-t-</b>elle faim ? <i>Est-ce que</i> → <i>est-ce qu'</i> before a vowel.</p>
<h3>Question words</h3>
<div class="tw"><table class="t"><tr><td>qui</td><td class="tr">who</td><td>où</td><td class="tr">where</td></tr><tr><td>que / qu'est-ce que</td><td class="tr">what</td><td>quand</td><td class="tr">when</td></tr><tr><td>comment</td><td class="tr">how</td><td>pourquoi</td><td class="tr">why (→ parce que)</td></tr><tr><td>combien (de)</td><td class="tr">how much / many</td><td>quel</td><td class="tr">which, what</td></tr></table></div>
<ul class="ex"><li>Tu habites <b>où</b> ? / <b>Où</b> est-ce que tu habites ? / <b>Où</b> habites-tu ?</li></ul>
<h3>Quel agrees with the noun</h3>
<p><b>quel</b> (m) · <b>quelle</b> (f) · <b>quels</b> (m pl) · <b>quelles</b> (f pl): <i>Quelle heure est-il ? Quels films aimes-tu ?</i></p>`,
x: [
{k: "mc", q: "Choose the question word.", i: [
["___ tu t'appelles ? – Je m'appelle Tom.", ["Comment", "Où", "Quand"]], ["___ habites-tu ? – À Marseille.", ["Où", "Qui", "Comment"]], ["___ est-ce que tu fais ce soir ? – Je vais au cinéma.", ["Qu'", "Qui", "Où"]], ["___ coûte ce livre ? – Douze euros.", ["Combien", "Comment", "Quand"]], ["___ est-ce ? – C'est ma sœur.", ["Qui", "Que", "Quel"]], ["___ apprends-tu le français ? – Parce que j'aime la France.", ["Pourquoi", "Comment", "Combien"]], ["___ est-ce que le train part ? – À huit heures.", ["Quand", "Où", "Qui"]]]},
{k: "gap", q: "Write <i>quel, quelle, quels</i> or <i>quelles</i>.", i: [
["___ heure est-il ?", "Quelle"], ["Tu as ___ âge ?", "quel"], ["___ films aimes-tu ?", "Quels"], ["___ langues parlez-vous ?", "Quelles"], ["C'est ___ jour aujourd'hui ?", "quel"]]},
{k: "tr", q: "Rewrite with <i>est-ce que</i>.", i: [
["Tu aimes le jazz ?", "Est-ce que tu aimes le jazz ?"], ["Vous habitez à Paris ?", "Est-ce que vous habitez à Paris ?"], ["Il travaille demain ?", "Est-ce qu'il travaille demain ?"], ["Où tu vas ?", "Où est-ce que tu vas ?"]]},
{k: "tr", q: "Rewrite with inversion.", i: [
["Vous parlez anglais ?", "Parlez-vous anglais ?"], ["Tu as un stylo ?", "As-tu un stylo ?"], ["Il aime le thé ?", "Aime-t-il le thé ?"], ["Elle a faim ?", "A-t-elle faim ?"]]}
]});

U({id: "a1-08", t: "Adjectives", s: "agreement and position",
e: `<p>An adjective agrees with its noun: <b>+e</b> for feminine, <b>+s</b> for plural.</p>
<div class="tw"><table class="t"><tr><th></th><th>sing.</th><th>plural</th></tr><tr><td>m</td><td>petit</td><td>petit<b>s</b></td></tr><tr><td>f</td><td>petit<b>e</b></td><td>petit<b>es</b></td></tr></table></div>
<p>Already ends in -e? No change: un sac rouge, une robe rouge.</p>
<h3>Feminine patterns</h3>
<div class="tw"><table class="t"><tr><td>-eux → -euse</td><td>heureux → heureuse</td></tr><tr><td>-if → -ive</td><td>sportif → sportive</td></tr><tr><td>-er → -ère</td><td>cher → chère</td></tr><tr><td>-el, -en, -on → double + e</td><td>naturelle, italienne, bonne</td></tr><tr><td>irregular</td><td>blanc → blanche, long → longue, gentil → gentille, frais → fraîche</td></tr></table></div>
<h3>Position: usually after the noun</h3>
<p>une voiture <b>rouge</b>, un film <b>intéressant</b>. But short common adjectives go <b>before</b> (think <b>BAGS</b>: Beauty, Age, Goodness, Size):</p>
<p><i>beau, joli, jeune, vieux, nouveau, bon, mauvais, grand, petit, gros</i> → une <b>petite</b> maison, un <b>bon</b> restaurant.</p>
<div class="tw"><table class="t"><tr><th>m</th><th>m + vowel</th><th>f</th></tr><tr><td>beau</td><td><b>bel</b> homme</td><td>belle</td></tr><tr><td>nouveau</td><td><b>nouvel</b> ami</td><td>nouvelle</td></tr><tr><td>vieux</td><td><b>vieil</b> arbre</td><td>vieille</td></tr></table></div>
<div class="warn"><b>Mixed group</b> Masculine plural: Paul et Marie sont content<b>s</b>.</div>`,
x: [
{k: "gap", q: "Make the adjective feminine.", i: [
["un garçon intelligent → une fille ___", "intelligente"], ["un homme heureux → une femme ___", "heureuse"], ["un livre cher → une robe ___", "chère"], ["un ami gentil → une amie ___", "gentille"], ["un vieux quartier → une ___ ville", "vieille"], ["un beau jardin → une ___ maison", "belle"], ["un vin blanc → une chemise ___", "blanche"], ["un garçon sportif → une fille ___", "sportive"], ["un film italien → une pizza ___", "italienne"], ["un bon gâteau → une ___ tarte", "bonne"]]},
{k: "mc", q: "Which is correct?", i: [
["a big house", ["une grande maison", "une maison grande"]], ["a red jumper", ["un pull rouge", "un rouge pull"]], ["English friends", ["des amis anglais", "des anglais amis"]], ["a pretty dress", ["une jolie robe", "une robe jolie"]], ["an interesting film", ["un film intéressant", "un intéressant film"]], ["a new friend (m)", ["un nouvel ami", "un nouveau ami", "un ami nouvel"]]]},
{k: "gap", q: "Make the adjective agree.", i: [
["Les filles sont ___ (petit).", "petites"], ["Mes frères sont ___ (grand).", "grands"], ["Les fleurs sont ___ (beau).", "belles"], ["Paul et Marie sont ___ (content).", "contents"], ["Ces chaussures sont ___ (cher).", "chères"], ["Cette route est très ___ (long).", "longue"]]}
]});

U({id: "a1-09", t: "Possessive adjectives", s: "mon, ma, mes, son, sa, ses…",
e: `<div class="tw"><table class="t"><tr><th></th><th>m</th><th>f</th><th>plural</th></tr>
<tr><td>my</td><td>mon</td><td>ma</td><td>mes</td></tr><tr><td>your (tu)</td><td>ton</td><td>ta</td><td>tes</td></tr><tr><td>his / her / its</td><td>son</td><td>sa</td><td>ses</td></tr><tr><td>our</td><td colspan="2">notre</td><td>nos</td></tr><tr><td>your (vous)</td><td colspan="2">votre</td><td>vos</td></tr><tr><td>their</td><td colspan="2">leur</td><td>leurs</td></tr></table></div>
<h3>Agree with the thing owned, not the owner</h3>
<ul class="ex"><li>Pierre aime <span class="hl">sa</span> voiture. <i>Pierre likes his car. (voiture is f)</i></li><li>Marie adore <span class="hl">son</span> chien. <i>Marie loves her dog. (chien is m)</i></li></ul>
<p>So <i>son / sa</i> can mean "his" or "her": the context tells you.</p>
<div class="warn"><b>Before a vowel</b> ma, ta, sa → <b>mon, ton, son</b>: mon amie, ton école, son histoire.</div>`,
x: [
{k: "gap", q: "Complete with the possessive.", i: [
["C'est ___ (my) livre.", "mon"], ["___ (my) mère est médecin.", "Ma"], ["Où sont ___ (my) clés ?", "mes"], ["___ (your, tu) amie est sympa.", "Ton"], ["Pierre aime ___ (his) voiture.", "sa"], ["Marie adore ___ (her) chien.", "son"], ["Nous aimons ___ (our) quartier.", "notre"], ["Vous avez ___ (your) passeports ?", "vos"], ["Ils vendent ___ (their) maison.", "leur"], ["Les enfants jouent avec ___ (their) amis.", "leurs"]]},
{k: "mc", q: "Choose.", i: [
["Julie parle avec ___ père.", ["son", "sa", "ses"]], ["J'habite avec ___ copine Anna.", ["ma", "mon", "mes"]], ["___ école est grande.", ["Mon", "Ma"]], ["Tom et Léa visitent ___ grands-parents.", ["leurs", "leur", "ses"]], ["Madame, voici ___ clé.", ["votre", "ton", "vos"]]]}
]});

U({id: "a1-10", t: "This and that", s: "ce, cet, cette, ces",
e: `<div class="tw"><table class="t"><tr><th></th><th>this / that</th><th>example</th></tr>
<tr><td>m</td><td><b>ce</b></td><td>ce livre</td></tr><tr><td>m + vowel / silent h</td><td><b>cet</b></td><td>cet homme, cet hôtel</td></tr><tr><td>f</td><td><b>cette</b></td><td>cette table, cette école</td></tr><tr><td>plural</td><td><b>ces</b></td><td>ces livres, ces tables</td></tr></table></div>
<p>To contrast "this" and "that", add <b>-ci</b> (here) or <b>-là</b> (there): Tu préfères cette robe-<b>ci</b> ou cette robe-<b>là</b> ?</p>
<div class="tip">Time: <i>ce matin</i> (this morning), <i>cet après-midi</i>, <i>ce soir</i>, <i>cette semaine</i>, <i>cette année</i>.</div>`,
x: [
{k: "gap", q: "Write <i>ce, cet, cette</i> or <i>ces</i>.", i: [
["J'adore ___ chanson.", "cette"], ["___ homme est mon voisin.", "Cet"], ["Tu connais ___ restaurant ?", "ce"], ["___ chaussures sont trop petites.", "Ces"], ["Qu'est-ce que tu fais ___ soir ?", "ce"], ["___ hôtel est très cher.", "Cet"], ["Je pars en vacances ___ semaine.", "cette"], ["___ enfants sont fatigués.", "Ces"], ["J'ai rendez-vous ___ après-midi.", "cet"]]}
]});

U({id: "a1-11", t: "Aller, venir and à / de", s: "au, à la, aux, du, de la, des",
e: `<div class="tw"><table class="t"><tr><th></th><th>aller (go)</th><th>venir (come)</th></tr>
<tr><td>je</td><td><b>vais</b></td><td><b>viens</b></td></tr><tr><td>tu</td><td>vas</td><td>viens</td></tr><tr><td>il / elle / on</td><td>va</td><td>vient</td></tr><tr><td>nous</td><td>allons</td><td>venons</td></tr><tr><td>vous</td><td>allez</td><td>venez</td></tr><tr><td>ils / elles</td><td><b>vont</b></td><td><b>viennent</b></td></tr></table></div>
<h3>à + article (to, at)</h3>
<div class="tw"><table class="t"><tr><td>à + le = <b>au</b></td><td>Je vais au cinéma.</td></tr><tr><td>à + la = à la</td><td>Je vais à la plage.</td></tr><tr><td>à + l' = à l'</td><td>Je vais à l'école.</td></tr><tr><td>à + les = <b>aux</b></td><td>Je parle aux enfants.</td></tr></table></div>
<h3>de + article (from, of)</h3>
<div class="tw"><table class="t"><tr><td>de + le = <b>du</b></td><td>Je viens du marché.</td></tr><tr><td>de + la = de la</td><td>Il sort de la banque.</td></tr><tr><td>de + l' = de l'</td><td>Elle rentre de l'hôpital.</td></tr><tr><td>de + les = <b>des</b></td><td>Le livre des étudiants.</td></tr></table></div>
<div class="tip">Going to someone's place: <b>chez</b> + person: Je vais chez Paul, chez moi, chez le médecin.</div>`,
x: [
{k: "gap", q: "Complete with the present of <i>aller</i> or <i>venir</i>.", i: [
["Je ___ (aller) au travail en bus.", "vais"], ["Tu ___ (venir) avec nous ?", "viens"], ["Ils ___ (aller) à la piscine le samedi.", "vont"], ["Nous ___ (venir) de Lyon.", "venons"], ["Elles ___ (venir) ce soir.", "viennent"], ["Vous ___ (aller) bien ?", "allez"]]},
{k: "gap", q: "Write <i>au, à la, à l'</i> or <i>aux</i>.", i: [
["Je vais ___ boulangerie.", "à la"], ["On va ___ restaurant ?", "au"], ["Elle est ___ hôpital.", "à l'"], ["Il téléphone ___ clients.", "aux"], ["Nous allons ___ parc.", "au"], ["Tu vas ___ université demain ?", "à l'"]]},
{k: "gap", q: "Write <i>du, de la, de l'</i> or <i>des</i>.", i: [
["Je reviens ___ supermarché.", "du"], ["Elle sort ___ pharmacie.", "de la"], ["C'est la voiture ___ voisins.", "des"], ["Ils rentrent ___ aéroport.", "de l'"], ["Le prix ___ billet est de 20 euros.", "du"]]}
]});

U({id: "a1-12", t: "Cities and countries", s: "à Paris, en France, au Japon, aux États-Unis",
e: `<div class="tw"><table class="t"><tr><th></th><th>to / in</th><th>from</th></tr>
<tr><td>city</td><td><b>à</b> Paris</td><td><b>de</b> Paris, <b>d'</b>Oslo</td></tr>
<tr><td>feminine country (most end in -e)</td><td><b>en</b> France, en Italie</td><td><b>de</b> France, d'Italie</td></tr>
<tr><td>country starting with a vowel</td><td><b>en</b> Iran, en Irak</td><td><b>d'</b>Iran</td></tr>
<tr><td>masculine country</td><td><b>au</b> Japon, au Canada</td><td><b>du</b> Japon</td></tr>
<tr><td>plural country</td><td><b>aux</b> États-Unis, aux Pays-Bas</td><td><b>des</b> États-Unis</td></tr></table></div>
<div class="warn"><b>Exceptions</b> le Mexique, le Cambodge, le Mozambique end in -e but are masculine: <i>au Mexique</i>.</div>
<p>Continents are feminine: <i>en Europe, en Asie, en Afrique</i>.</p>`,
x: [
{k: "gap", q: "Complete with <i>à, en, au</i> or <i>aux</i>.", i: [
["J'habite ___ Londres.", "à"], ["Elle travaille ___ Allemagne.", "en"], ["Nous partons ___ Portugal.", "au"], ["Ils vivent ___ États-Unis.", "aux"], ["Tu vas ___ Mexique ?", "au"], ["Il étudie ___ Espagne.", "en"], ["On passe une semaine ___ Rome.", "à"], ["Mes cousins sont ___ Canada.", "au"]]},
{k: "gap", q: "Complete with <i>de, d', du</i> or <i>des</i>.", i: [
["Je viens ___ Japon.", "du"], ["Elle rentre ___ Italie.", "d'"], ["Ce vin vient ___ France.", "de"], ["Il arrive ___ Pays-Bas.", "des"], ["Nous revenons ___ Berlin.", "de"]]}
]});

U({id: "a1-13", t: "Faire, jouer and the weather", s: "faire du sport, jouer au tennis, il fait beau",
e: `<div class="tw"><table class="t"><tr><th>faire</th><th></th></tr><tr><td>je fais</td><td>nous faisons</td></tr><tr><td>tu fais</td><td>vous <b>faites</b></td></tr><tr><td>il / elle fait</td><td>ils / elles <b>font</b></td></tr></table></div>
<h3>Activities</h3>
<ul><li><b>faire de</b> + sport/activity: faire <b>du</b> vélo, <b>de la</b> natation, <b>de l'</b>escalade, faire <b>du</b> piano</li><li><b>jouer à</b> + game/sport: jouer <b>au</b> foot, <b>aux</b> cartes</li><li><b>jouer de</b> + instrument: jouer <b>du</b> piano, <b>de la</b> guitare</li></ul>
<h3>The weather</h3>
<div class="tw"><table class="t"><tr><td>Il fait beau / mauvais</td><td class="tr">It's nice / bad</td></tr><tr><td>Il fait chaud / froid / doux</td><td class="tr">It's hot / cold / mild</td></tr><tr><td>Il pleut · Il neige</td><td class="tr">It's raining · It's snowing</td></tr><tr><td>Il y a du vent / du soleil / des nuages</td><td class="tr">It's windy / sunny / cloudy</td></tr></table></div>
<p>Also: faire les courses (shop for food), faire la cuisine (cook), faire le ménage (clean).</p>`,
x: [
{k: "gap", q: "Complete with <i>faire</i>.", i: [
["Qu'est-ce que tu ___ ce week-end ?", "fais"], ["Nous ___ du yoga le mardi.", "faisons"], ["Vous ___ quoi dans la vie ?", "faites"], ["Ils ___ les courses le samedi.", "font"], ["Il ___ très froid aujourd'hui.", "fait"]]},
{k: "gap", q: "Write <i>au, à la, du, de la</i> or <i>de l'</i>.", i: [
["Je joue ___ tennis.", "au"], ["Elle fait ___ natation.", "de la"], ["Il joue ___ guitare.", "de la"], ["On fait ___ vélo dimanche ?", "du"], ["Mon fils joue ___ piano.", "du"], ["Nous faisons ___ escalade.", "de l'"]]},
{k: "mc", q: "Choose the weather.", i: [
["Prends ton parapluie, il ___.", ["pleut", "fait beau", "fait chaud"]], ["Il fait ___ : 2 degrés !", ["froid", "chaud", "doux"]], ["Il y a ___ : mon chapeau s'envole !", ["du vent", "du soleil", "de la pluie"]], ["En été, à Nice, il fait ___.", ["chaud", "froid", "neige"]]]}
]});

U({id: "a1-14", t: "Some and any", s: "du, de la, de l', des",
e: `<p>Use the <b>partitive</b> for an unspecified amount of something (some, any, or nothing in English):</p>
<div class="tw"><table class="t"><tr><td>m</td><td><b>du</b> pain</td></tr><tr><td>f</td><td><b>de la</b> salade</td></tr><tr><td>vowel</td><td><b>de l'</b>eau</td></tr><tr><td>plural</td><td><b>des</b> pommes</td></tr></table></div>
<ul class="ex"><li>Je bois <span class="hl">du</span> café le matin. <i>I drink coffee in the morning.</i></li><li>Tu veux <span class="hl">de l'</span>eau ? <i>Do you want some water?</i></li></ul>
<h3>Partitive or le / la / les?</h3>
<p>After verbs of taste (<i>aimer, adorer, détester, préférer</i>) use <b>le, la, les</b>: it's the thing in general.</p>
<ul class="ex"><li>J'aime <b>le</b> café, alors je bois <b>du</b> café.</li></ul>
<div class="warn"><b>Negative</b> du / de la / des → <b>de</b>: Je ne bois pas <b>de</b> café. Je ne mange pas <b>de</b> viande.</div>`,
x: [
{k: "gap", q: "Write <i>du, de la, de l'</i> or <i>des</i>.", i: [
["Je voudrais ___ pain, s'il vous plaît.", "du"], ["Elle met ___ crème dans son café.", "de la"], ["Tu veux ___ eau ?", "de l'"], ["On achète ___ fruits au marché.", "des"], ["Il y a ___ fromage dans le frigo.", "du"], ["Nous mangeons ___ soupe le soir.", "de la"], ["Ajoute ___ huile d'olive.", "de l'"]]},
{k: "mc", q: "Choose the right article.", i: [
["J'adore ___ chocolat.", ["le", "du"]], ["Je mange ___ chocolat tous les jours.", ["du", "le"]], ["Il ne boit pas ___ alcool.", ["d'", "de l'", "l'"]], ["Tu préfères ___ thé ou ___ café ?", ["le / le", "du / du"]], ["Il y a encore ___ lait ?", ["du", "le"]], ["Désolé, il n'y a plus ___ lait.", ["de", "du", "le"]]]}
]});

U({id: "a1-15", t: "Quantities", s: "beaucoup de, un kilo de, combien de",
e: `<p>After an expression of quantity, use <b>de / d'</b> alone, with no article:</p>
<div class="tw"><table class="t"><tr><td>beaucoup de</td><td class="tr">a lot of</td></tr><tr><td>un peu de</td><td class="tr">a little</td></tr><tr><td>trop de</td><td class="tr">too much / many</td></tr><tr><td>assez de</td><td class="tr">enough</td></tr><tr><td>peu de</td><td class="tr">not much / few</td></tr><tr><td>combien de</td><td class="tr">how much / many</td></tr><tr><td>un kilo de, 200 grammes de, un litre de</td><td class="tr"></td></tr><tr><td>une bouteille de, un verre de, une tasse de, une boîte de, un paquet de, une tranche de</td><td class="tr"></td></tr></table></div>
<ul class="ex"><li>J'ai <span class="hl">beaucoup d'</span>amis. <i>I have a lot of friends.</i></li><li>Un kilo <span class="hl">de</span> tomates, s'il vous plaît.</li></ul>
<div class="warn"><b>Exception</b> <i>la plupart des</i> (most), <i>bien des</i>: La plupart <b>des</b> gens.</div>`,
x: [
{k: "mc", q: "Choose.", i: [
["J'ai beaucoup ___ travail.", ["de", "du", "des"]], ["Un litre ___ lait, s'il vous plaît.", ["de", "du", "de la"]], ["Il y a trop ___ voitures en ville.", ["de", "des", "les"]], ["Combien ___ enfants avez-vous ?", ["d'", "des", "les"]], ["La plupart ___ étudiants sont d'accord.", ["des", "de", "d'"]], ["Je voudrais un peu ___ sucre.", ["de", "du", "le"]]]},
{k: "tr", q: "Translate (shopping list).", i: [
["a kilo of apples", "un kilo de pommes"], ["a bottle of water", "une bouteille d'eau"], ["a slice of ham", "une tranche de jambon"], ["a cup of tea", "une tasse de thé"], ["a lot of money", "beaucoup d'argent"], ["enough time", "assez de temps"]]}
]});

U({id: "a1-16", t: "Present: -ir and -re verbs", s: "finir, vendre, partir, prendre",
e: `<div class="tw"><table class="t"><tr><th></th><th>finir (-iss-)</th><th>vendre</th><th>partir</th><th>prendre</th></tr>
<tr><td>je</td><td>finis</td><td>vends</td><td>pars</td><td>prends</td></tr>
<tr><td>tu</td><td>finis</td><td>vends</td><td>pars</td><td>prends</td></tr>
<tr><td>il / elle</td><td>finit</td><td>vend</td><td>part</td><td>prend</td></tr>
<tr><td>nous</td><td>fin<b>iss</b>ons</td><td>vendons</td><td>partons</td><td>pr<b>en</b>ons</td></tr>
<tr><td>vous</td><td>fin<b>iss</b>ez</td><td>vendez</td><td>partez</td><td>pr<b>en</b>ez</td></tr>
<tr><td>ils / elles</td><td>fin<b>iss</b>ent</td><td>vendent</td><td>partent</td><td>pre<b>nn</b>ent</td></tr></table></div>
<ul><li>Like <b>finir</b>: choisir, réussir, grandir, réfléchir, remplir.</li><li>Like <b>vendre</b>: attendre, entendre, répondre, perdre, descendre.</li><li>Like <b>partir</b>: sortir, dormir (je dors, nous dormons), sentir.</li><li>Like <b>prendre</b>: apprendre, comprendre.</li></ul>`,
x: [
{k: "gap", q: "Put the verb in the present.", i: [
["Le film ___ (finir) à 22 heures.", "finit"], ["Nous ___ (choisir) un dessert.", "choisissons"], ["Tu ___ (attendre) le bus ?", "attends"], ["Ils ___ (vendre) leur appartement.", "vendent"], ["Je ___ (partir) demain matin.", "pars"], ["Vous ___ (sortir) ce soir ?", "sortez"], ["Les enfants ___ (dormir).", "dorment"], ["Elle ___ (prendre) le train.", "prend"], ["Ils ___ (comprendre) tout.", "comprennent"], ["Je ne ___ (répondre) pas au téléphone.", "réponds"]]},
{k: "free", q: "Describe your morning: when you get up, what you take, when you leave (prendre, partir, attendre…).", m: "Je prends un café et une tartine. Je pars de chez moi à huit heures. J'attends le bus dix minutes, et j'arrive au bureau à neuf heures. Le soir, je sors rarement : je suis fatigué !"}
]});

U({id: "a1-17", t: "Pouvoir, vouloir, devoir, savoir", s: "can, want, must, know how to",
e: `<div class="tw"><table class="t"><tr><th></th><th>pouvoir</th><th>vouloir</th><th>devoir</th><th>savoir</th></tr>
<tr><td>je</td><td>peux</td><td>veux</td><td>dois</td><td>sais</td></tr>
<tr><td>tu</td><td>peux</td><td>veux</td><td>dois</td><td>sais</td></tr>
<tr><td>il / elle</td><td>peut</td><td>veut</td><td>doit</td><td>sait</td></tr>
<tr><td>nous</td><td>pouvons</td><td>voulons</td><td>devons</td><td>savons</td></tr>
<tr><td>vous</td><td>pouvez</td><td>voulez</td><td>devez</td><td>savez</td></tr>
<tr><td>ils / elles</td><td>peuvent</td><td>veulent</td><td>doivent</td><td>savent</td></tr></table></div>
<p>All four are followed by an <b>infinitive</b>: Je <b>peux</b> venir. Tu <b>dois</b> partir.</p>
<h3>Savoir or pouvoir?</h3>
<p><b>savoir</b> = know how to (a skill): Je <i>sais</i> nager. <b>pouvoir</b> = be able to / be allowed to: Je ne <i>peux</i> pas nager aujourd'hui, j'ai mal au bras.</p>
<h3>Savoir or connaître?</h3>
<p><b>connaître</b> (je connais, nous connaissons) + a person or place: Je connais Paul, je connais Lyon. <b>savoir</b> + a fact or a clause: Je sais où il habite.</p>
<div class="tip">Polite request: <i>Je voudrais…</i> (I would like) is softer than <i>je veux</i>.</div>`,
x: [
{k: "gap", q: "Complete with the verb in brackets.", i: [
["Tu ___ (pouvoir) m'aider ?", "peux"], ["Nous ___ (devoir) partir à six heures.", "devons"], ["Ils ___ (vouloir) un chien.", "veulent"], ["Elle ___ (savoir) parler russe.", "sait"], ["Vous ___ (pouvoir) répéter ?", "pouvez"], ["Les élèves ___ (devoir) faire leurs devoirs.", "doivent"], ["Je ne ___ (savoir) pas.", "sais"], ["On ___ (vouloir) aller à la plage.", "veut"]]},
{k: "mc", q: "<i>Savoir</i>, <i>connaître</i> or <i>pouvoir</i>?", i: [
["Tu ___ Marseille ?", ["connais", "sais", "peux"]], ["Je ___ conduire, mais je n'ai pas de voiture.", ["sais", "connais", "peux"]], ["Vous ___ à quelle heure ferme la banque ?", ["savez", "connaissez", "pouvez"]], ["Elle ___ très bien mes parents.", ["connaît", "sait", "peut"]], ["Désolé, je ne ___ pas venir ce soir.", ["peux", "sais", "connais"]]]}
]});

U({id: "a1-18", t: "C'est, il est, il y a", s: "it is, he is, there is",
e: `<h3>C'est / Ce sont</h3>
<p>Before a <b>determiner</b> (un, le, mon…) or a <b>name</b>:</p>
<ul class="ex"><li>C'est <b>un</b> médecin. C'est <b>mon</b> frère. C'est Paul.</li><li>Ce sont <b>mes</b> amis.</li></ul>
<h3>Il est / Elle est</h3>
<p>Before an <b>adjective</b>, or a job / nationality <b>without</b> article:</p>
<ul class="ex"><li>Il est médecin. Elle est canadienne. Il est grand.</li></ul>
<p>To comment on a situation, use <i>c'est</i> + masculine adjective: Paris ? <b>C'est beau</b> ! Le ski, <b>c'est difficile</b>.</p>
<h3>Il y a = there is / there are</h3>
<ul class="ex"><li>Il y a un café en face. Il y a des gens partout.</li><li>Negative: Il n'y a pas de café. Question: Est-ce qu'il y a… ? / Y a-t-il… ?</li></ul>
<div class="tip">Il y a + time = ago: <i>il y a deux jours</i> (two days ago). See the A2 unit on time expressions.</div>`,
x: [
{k: "mc", q: "Choose.", i: [
["___ un très bon restaurant.", ["C'est", "Il est"]], ["Marc ? ___ professeur.", ["Il est", "C'est"]], ["___ ma meilleure amie.", ["C'est", "Elle est"]], ["Ta sœur ? ___ très sympa.", ["Elle est", "C'est"]], ["Dans ma rue, ___ une boulangerie.", ["il y a", "c'est", "il est"]], ["Le français, ___ facile !", ["c'est", "il est", "il y a"]], ["___ mes enfants.", ["Ce sont", "Ils sont", "Il y a"]], ["___ beaucoup de monde ici.", ["Il y a", "C'est", "Il est"]]]}
]});

U({id: "a1-19", t: "The near future", s: "aller + infinitive",
e: `<p>To say what you are <b>going to</b> do: present of <b>aller</b> + <b>infinitive</b>.</p>
<ul class="ex"><li>Je <span class="hl">vais partir</span> demain. <i>I'm going to leave tomorrow.</i></li><li>Il <span class="hl">va pleuvoir</span>. <i>It's going to rain.</i></li></ul>
<p>Negative: <b>ne</b> + aller + <b>pas</b> + infinitive: Je <b>ne</b> vais <b>pas</b> travailler ce week-end.</p>
<div class="tip">Useful time words: demain, ce soir, la semaine prochaine, bientôt, dans deux jours.</div>`,
x: [
{k: "gap", q: "Use <i>aller</i> + the infinitive.", i: [
["Demain, je ___ ___ (visiter) le Louvre.", "vais", "visiter"], ["Attention, tu ___ ___ (tomber) !", "vas", "tomber"], ["Nous ___ ___ (manger) chez Paul.", "allons", "manger"], ["Ils ___ ___ (déménager) en juin.", "vont", "déménager"], ["Qu'est-ce que vous ___ ___ (faire) ?", "allez", "faire"]]},
{k: "tr", q: "Rewrite in the near future.", i: [
["Je travaille ce soir.", "Je vais travailler ce soir"], ["Elle prend le train.", "Elle va prendre le train"], ["Nous ne sortons pas.", "Nous n'allons pas sortir"], ["Ils achètent une maison.", "Ils vont acheter une maison"]]},
{k: "free", q: "Write your plans for next weekend (four sentences).", m: "Samedi matin, je vais faire les courses au marché. L'après-midi, je vais jouer au tennis avec mon frère. Le soir, on va aller au cinéma. Dimanche, je ne vais rien faire : je vais me reposer !"}
]});

U({id: "a1-20", t: "The imperative", s: "giving instructions: parle, parlons, parlez",
e: `<p>Use the present tense of <b>tu, nous, vous</b> without the pronoun.</p>
<div class="tw"><table class="t"><tr><th></th><th>parler</th><th>finir</th><th>prendre</th></tr>
<tr><td>(tu)</td><td>parle</td><td>finis</td><td>prends</td></tr><tr><td>(nous)</td><td>parlons</td><td>finissons</td><td>prenons</td></tr><tr><td>(vous)</td><td>parlez</td><td>finissez</td><td>prenez</td></tr></table></div>
<div class="warn"><b>Attention</b> -er verbs (and <i>aller</i>) drop the -s in the <i>tu</i> form: tu parles → <b>Parle</b> ! tu vas → <b>Va</b> !</div>
<h3>Irregular</h3>
<p><b>être</b>: sois, soyons, soyez · <b>avoir</b>: aie, ayons, ayez · <b>savoir</b>: sache, sachons, sachez</p>
<p>Negative: <b>Ne</b> parle <b>pas</b> ! <b>Ne</b> soyez <b>pas</b> en retard.</p>`,
x: [
{k: "gap", q: "Give the instruction (form in brackets).", i: [
["___ (écouter, tu) bien !", "Écoute"], ["___ (prendre, vous) la deuxième rue à droite.", "Prenez"], ["___ (aller, nous) au parc !", "Allons"], ["___ (être, tu) gentil avec ta sœur.", "Sois"], ["___ (avoir, vous) de la patience.", "Ayez"], ["___ (finir, tu) ton assiette.", "Finis"], ["___ (manger, tu) tes légumes !", "Mange"]]},
{k: "tr", q: "Make the instruction negative.", i: [
["Parle fort !", "Ne parle pas fort"], ["Partez maintenant !", "Ne partez pas maintenant"], ["Sois triste !", "Ne sois pas triste"], ["Achetons ce canapé !", "N'achetons pas ce canapé"]]}
]});

U({id: "a1-21", t: "Where things are", s: "sur, sous, devant, à côté de…",
e: `<div class="tw"><table class="t"><tr><td>dans</td><td class="tr">in</td><td>sur / sous</td><td class="tr">on / under</td></tr><tr><td>devant / derrière</td><td class="tr">in front of / behind</td><td>entre</td><td class="tr">between</td></tr><tr><td>à côté de</td><td class="tr">next to</td><td>en face de</td><td class="tr">opposite</td></tr><tr><td>près de / loin de</td><td class="tr">near / far from</td><td>à gauche de / à droite de</td><td class="tr">to the left / right of</td></tr><tr><td>au milieu de</td><td class="tr">in the middle of</td><td>au bout de</td><td class="tr">at the end of</td></tr></table></div>
<div class="warn"><b>de + le = du, de + les = des</b> à côté <b>du</b> cinéma, en face <b>des</b> magasins, près <b>de la</b> gare.</div>`,
x: [
{k: "gap", q: "Complete with <i>de, du, de la, de l'</i> or <i>des</i>.", i: [
["La banque est à côté ___ poste.", "de la"], ["J'habite près ___ parc.", "du"], ["Le café est en face ___ hôtel.", "de l'"], ["C'est loin ___ magasins ?", "des"], ["Le chat est à gauche ___ canapé.", "du"], ["Il habite près ___ Paris.", "de"]]},
{k: "mc", q: "Choose the preposition.", i: [
["Les clés sont ___ la table. (on top)", ["sur", "sous", "dans"]], ["Le chien dort ___ le lit. (underneath)", ["sous", "sur", "entre"]], ["Il y a du lait ___ le frigo.", ["dans", "sur", "devant"]], ["La pharmacie est ___ la boulangerie et la banque.", ["entre", "devant", "derrière"]], ["Le jardin est ___ la maison (at the back).", ["derrière", "devant", "sur"]]]}
]});

U({id: "a1-22", t: "Reflexive verbs", s: "se lever, s'appeler, se coucher",
e: `<p>Reflexive verbs have an extra pronoun that matches the subject.</p>
<div class="tw"><table class="t"><tr><th>se lever (get up)</th><th></th></tr><tr><td>je <b>me</b> lève</td><td>nous <b>nous</b> levons</td></tr><tr><td>tu <b>te</b> lèves</td><td>vous <b>vous</b> levez</td></tr><tr><td>il / elle <b>se</b> lève</td><td>ils / elles <b>se</b> lèvent</td></tr></table></div>
<p>me, te, se → <b>m', t', s'</b> before a vowel: je m'appelle, il s'habille.</p>
<p>Common: se réveiller, se laver, se doucher, s'habiller, se brosser les dents, se coucher, se reposer, se promener, s'amuser, s'appeler, se dépêcher.</p>
<p>Negative: Je <b>ne</b> me lève <b>pas</b> tôt. Infinitive: Je vais <b>me</b> coucher. Tu vas <b>te</b> coucher.</p>
<div class="tip">Imperative: Lève-<b>toi</b> ! Dépêchez-<b>vous</b> ! But: Ne <b>te</b> lève pas.</div>`,
x: [
{k: "gap", q: "Add the reflexive pronoun.", i: [
["Je ___ réveille à sept heures.", "me"], ["Tu ___ couches tard ?", "te"], ["Elle ___ habille vite.", "s'"], ["Nous ___ promenons au bord de la mer.", "nous"], ["Vous ___ appelez comment ?", "vous"], ["Les enfants ___ amusent dans le jardin.", "s'"]]},
{k: "gap", q: "Put the verb in the present.", i: [
["Je ___ ___ (se doucher) le matin.", "me", "douche"], ["Ils ___ ___ (se lever) à six heures.", "se", "lèvent"], ["On ___ ___ (se dépêcher) !", "se", "dépêche"], ["Tu ___ ___ (se reposer) le dimanche ?", "te", "reposes"]]},
{k: "free", q: "Describe your daily routine with five reflexive verbs.", m: "Je me réveille à six heures et demie, mais je me lève à sept heures. Je me douche, je m'habille et je me brosse les dents. Le soir, je me repose devant la télé et je me couche vers onze heures."}
]});
}

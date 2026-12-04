{
window.UNITS = window.UNITS || [];
const U = o => window.UNITS.push(Object.assign({lv: "A2"}, o));

U({id: "a2-01", t: "Passé composé with avoir", s: "j'ai parlé, il a fini, nous avons vendu",
e: `<p>The passé composé tells what <b>happened</b>: a finished action. It translates "I spoke", "I have spoken" and "I did speak".</p>
<p><b>avoir</b> (present) + <b>past participle</b></p>
<div class="tw"><table class="t"><tr><th>infinitive</th><th>participle</th><th>example</th></tr>
<tr><td>-er: parler</td><td>parl<b>é</b></td><td>J'ai parlé avec Paul.</td></tr>
<tr><td>-ir: finir</td><td>fin<b>i</b></td><td>Tu as fini ?</td></tr>
<tr><td>-re: vendre</td><td>vend<b>u</b></td><td>Ils ont vendu la maison.</td></tr></table></div>
<p>Negative: <b>ne</b> + avoir + <b>pas</b> + participle: Je <b>n'</b>ai <b>pas</b> mangé.</p>
<p>Short adverbs go between avoir and the participle: J'ai <b>bien</b> dormi. Tu as <b>déjà</b> mangé ? Il a <b>trop</b> bu.</p>
<div class="tip">Time markers: hier, avant-hier, la semaine dernière, l'année dernière, il y a deux jours, en 2020, ce matin.</div>`,
x: [
{k: "gap", q: "Put the verb in the passé composé.", i: [
["Hier, j'___ ___ (travailler) jusqu'à 20 heures.", "ai", "travaillé"], ["Tu ___ ___ (finir) ton livre ?", "as", "fini"], ["Nous ___ ___ (regarder) un film.", "avons", "regardé"], ["Ils ___ ___ (vendre) leur voiture.", "ont", "vendu"], ["Elle ___ ___ (choisir) une robe bleue.", "a", "choisi"], ["Vous ___ ___ (attendre) longtemps ?", "avez", "attendu"], ["On ___ ___ (manger) une pizza.", "a", "mangé"], ["J'___ ___ (perdre) mes clés.", "ai", "perdu"]]},
{k: "tr", q: "Make these negative.", i: [
["J'ai mangé.", "Je n'ai pas mangé"], ["Il a répondu.", "Il n'a pas répondu"], ["Nous avons fini.", "Nous n'avons pas fini"], ["Elles ont attendu.", "Elles n'ont pas attendu"]]},
{k: "tr", q: "Translate.", i: [
["I worked yesterday.", "J'ai travaillé hier|Hier, j'ai travaillé"], ["We visited Rome. (nous)", "Nous avons visité Rome"], ["Did you finish? (tu)", "Tu as fini ?|As-tu fini ?|Est-ce que tu as fini ?"], ["She slept well.", "Elle a bien dormi"]]}
]});

U({id: "a2-02", t: "Irregular past participles", s: "fait, pris, vu, eu, été…",
e: `<p>Many common verbs have irregular participles. Learn them in groups:</p>
<div class="tw"><table class="t"><tr><th>ending</th><th>verbs</th></tr>
<tr><td>-u</td><td>avoir → <b>eu</b>, voir → vu, lire → lu, boire → bu, pouvoir → pu, vouloir → voulu, devoir → dû, savoir → su, connaître → connu, recevoir → reçu, croire → cru, vivre → vécu, venir → venu, courir → couru, pleuvoir → plu, falloir → fallu</td></tr>
<tr><td>-is</td><td>prendre → <b>pris</b> (appris, compris), mettre → mis</td></tr>
<tr><td>-it</td><td>faire → <b>fait</b>, dire → dit, écrire → écrit, conduire → conduit</td></tr>
<tr><td>-ert</td><td>ouvrir → <b>ouvert</b>, offrir → offert, découvrir → découvert</td></tr>
<tr><td>others</td><td>être → <b>été</b>, naître → né, mourir → mort</td></tr></table></div>
<ul class="ex"><li>J'ai <b>eu</b> de la chance. <i>I was lucky.</i></li><li>Il a <b>été</b> malade. <i>He was / has been ill.</i></li></ul>`,
x: [
{k: "gap", q: "Write the past participle.", i: [
["faire → ___", "fait"], ["prendre → ___", "pris"], ["voir → ___", "vu"], ["être → ___", "été"], ["avoir → ___", "eu"], ["mettre → ___", "mis"], ["écrire → ___", "écrit"], ["boire → ___", "bu"], ["ouvrir → ___", "ouvert"], ["devoir → ___", "dû"]]},
{k: "gap", q: "Put the verb in the passé composé.", i: [
["J'___ ___ (voir) un bon film.", "ai", "vu"], ["Il ___ ___ (pleuvoir) toute la journée.", "a", "plu"], ["Nous ___ ___ (boire) du champagne.", "avons", "bu"], ["Tu ___ ___ (lire) ce roman ?", "as", "lu"], ["Elle m'___ ___ (offrir) des fleurs.", "a", "offert"], ["Ils ___ ___ (avoir) un accident.", "ont", "eu"], ["J'___ ___ (être) malade.", "ai", "été"], ["Vous ___ ___ (mettre) la table ?", "avez", "mis"], ["On ___ ___ (prendre) un taxi.", "a", "pris"], ["Qu'est-ce qu'il ___ ___ (dire) ?", "a", "dit"]]}
]});

U({id: "a2-03", t: "Passé composé with être", s: "je suis allé(e), elle est partie",
e: `<p>About 15 verbs (mostly movement or change of state) use <b>être</b>, plus <b>all reflexive verbs</b>.</p>
<div class="tw"><table class="t"><tr><td>aller / venir (revenir, devenir)</td><td>arriver / partir</td></tr><tr><td>entrer (rentrer) / sortir</td><td>monter / descendre</td></tr><tr><td>naître / mourir</td><td>rester · tomber · retourner · passer</td></tr></table></div>
<h3>The participle agrees with the subject</h3>
<div class="tw"><table class="t"><tr><td>je suis allé(e)</td><td>nous sommes allé(e)s</td></tr><tr><td>tu es allé(e)</td><td>vous êtes allé(e)(s)</td></tr><tr><td>il est allé · elle est allé<b>e</b></td><td>ils sont allé<b>s</b> · elles sont allé<b>es</b></td></tr></table></div>
<ul class="ex"><li>Marie est <span class="hl">partie</span> à 8 heures. Mes parents sont <span class="hl">arrivés</span> hier.</li></ul>
<div class="warn"><b>Advanced</b> With a direct object, <i>sortir, monter, descendre, rentrer, passer</i> take avoir: J'<b>ai</b> sorti le chien. Il <b>a</b> monté les valises.</div>`,
x: [
{k: "gap", q: "Put the verb in the passé composé. Watch the agreement.", i: [
["Je ___ ___ (aller) à Rome l'été dernier. (Marie speaking)", "suis", "allée"], ["Il ___ ___ (partir) tôt.", "est", "parti"], ["Paul et moi, nous ___ ___ (arriver) à midi.", "sommes", "arrivés"], ["Elles ___ ___ (rester) à la maison.", "sont", "restées"], ["Thomas, tu ___ ___ (naître) en quelle année ?", "es", "né"], ["Ma grand-mère ___ ___ (mourir) en 2010.", "est", "morte"], ["Les enfants ___ ___ (tomber).", "sont", "tombés"], ["Elle ___ ___ (venir) avec son frère.", "est", "venue"]]},
{k: "mc", q: "<i>Être</i> or <i>avoir</i>?", i: [
["Nous ___ sortis hier soir.", ["sommes", "avons"]], ["J'___ mangé au restaurant.", ["ai", "suis"]], ["Elle ___ descendue à la cave.", ["est", "a"]], ["Ils ___ fait du ski.", ["ont", "sont"]], ["Tu ___ resté combien de temps ?", ["es", "as"]], ["Vous ___ vu Paul ?", ["avez", "êtes"]], ["Il ___ sorti la poubelle.", ["a", "est"]]]},
{k: "tr", q: "Put the sentence in the passé composé.", i: [
["Elle va au marché.", "Elle est allée au marché"], ["Ils arrivent en retard.", "Ils sont arrivés en retard"], ["Je reste chez moi. (a woman)", "Je suis restée chez moi"], ["Nous rentrons à minuit. (nous = two men)", "Nous sommes rentrés à minuit"]]}
]});

U({id: "a2-04", t: "Reflexive verbs in the past", s: "je me suis levé(e), elle s'est habillée",
e: `<p>Reflexive verbs always use <b>être</b> in the passé composé. The pronoun goes before être.</p>
<div class="tw"><table class="t"><tr><th>se lever</th><th></th></tr><tr><td>je <b>me suis</b> levé(e)</td><td>nous <b>nous sommes</b> levé(e)s</td></tr><tr><td>tu <b>t'es</b> levé(e)</td><td>vous <b>vous êtes</b> levé(e)(s)</td></tr><tr><td>il <b>s'est</b> levé · elle s'est levé<b>e</b></td><td>ils <b>se sont</b> levés · elles se sont levé<b>es</b></td></tr></table></div>
<p>Negative: Je <b>ne</b> me suis <b>pas</b> levé. Question: Tu t'es bien amusé ?</p>
<div class="warn"><b>Advanced</b> No agreement when a direct object follows the verb: Elle s'est lavé<b>e</b> but Elle s'est lavé <b>les mains</b>.</div>`,
x: [
{k: "gap", q: "Complete in the passé composé.", i: [
["Ce matin, Léa s'___ ___ (se réveiller) tard.", "est", "réveillée"], ["Luc : « Je me ___ ___ (se coucher) à minuit. »", "suis", "couché"], ["Anne et Paul se ___ ___ (se promener) dans le parc.", "sont", "promenés"], ["Elles se ___ ___ (se dépêcher).", "sont", "dépêchées"], ["Marie, tu t'___ ___ (s'habiller) en noir ?", "es", "habillée"], ["Ils se ___ ___ (se marier) en mai.", "sont", "mariés"]]},
{k: "tr", q: "Make negative.", i: [
["Je me suis levé tôt.", "Je ne me suis pas levé tôt"], ["Elle s'est reposée.", "Elle ne s'est pas reposée"], ["Nous nous sommes amusés.", "Nous ne nous sommes pas amusés"]]},
{k: "free", q: "Tell the story of yesterday from morning to night in six sentences (mix avoir, être and reflexive verbs).", m: "Hier, je me suis réveillée à sept heures. Je me suis douchée et j'ai pris un café. Je suis partie au travail à huit heures. À midi, j'ai déjeuné avec une collègue. Le soir, je suis allée à la salle de sport. Je me suis couchée à onze heures, très fatiguée !"}
]});

U({id: "a2-05", t: "More negatives", s: "ne… jamais, plus, rien, personne, que",
e: `<div class="tw"><table class="t"><tr><td>ne… jamais</td><td class="tr">never</td><td>Il ne fume jamais.</td></tr><tr><td>ne… plus</td><td class="tr">no longer, not any more</td><td>Je n'habite plus ici.</td></tr><tr><td>ne… rien</td><td class="tr">nothing</td><td>Je ne vois rien.</td></tr><tr><td>ne… personne</td><td class="tr">nobody</td><td>Je ne connais personne.</td></tr><tr><td>ne… pas encore</td><td class="tr">not yet</td><td>Il n'est pas encore là.</td></tr><tr><td>ne… que</td><td class="tr">only</td><td>Je n'ai que dix euros.</td></tr></table></div>
<h3>In the passé composé</h3>
<p>Like <i>pas</i>: Je n'ai <b>jamais</b> vu… Je n'ai <b>rien</b> mangé. But <b>personne</b> goes after the participle: Je n'ai vu <b>personne</b>.</p>
<h3>As the subject</h3>
<p><b>Personne n'</b>est venu. <b>Rien ne</b> marche. (Still with <i>ne</i>, no <i>pas</i>.)</p>
<div class="warn"><b>Opposites</b> toujours / souvent → jamais · encore → plus · quelque chose → rien · quelqu'un → personne · déjà → pas encore.</div>`,
x: [
{k: "tr", q: "Answer in the negative using the word in brackets where given.", i: [
["Tu fumes encore ?", "Non, je ne fume plus|Je ne fume plus"], ["Tu vois quelqu'un ?", "Non, je ne vois personne|Je ne vois personne"], ["Tu veux quelque chose ?", "Non, je ne veux rien|Je ne veux rien"], ["Tu vas souvent au théâtre ? (jamais)", "Non, je ne vais jamais au théâtre|Je ne vais jamais au théâtre"], ["Tu as déjà fini ?", "Non, je n'ai pas encore fini|Je n'ai pas encore fini"], ["Tu as vu quelqu'un ?", "Non, je n'ai vu personne|Je n'ai vu personne"], ["Tu as mangé quelque chose ?", "Non, je n'ai rien mangé|Je n'ai rien mangé"]]},
{k: "mc", q: "Choose.", i: [
["Il n'a ___ dix euros : il ne peut pas payer.", ["que", "plus", "rien"]], ["___ ne m'a appelé aujourd'hui.", ["Personne", "Rien", "Jamais"]], ["Je n'ai ___ compris : tu peux répéter ?", ["rien", "personne", "que"]], ["Nous n'habitons ___ à Lyon, nous avons déménagé.", ["plus", "jamais", "rien"]], ["___ ne marche dans cette maison !", ["Rien", "Personne", "Plus"]]]}
]});

U({id: "a2-06", t: "The imparfait", s: "je parlais, il était, nous avions",
e: `<p>Take the <b>nous</b> form of the present, remove <b>-ons</b>, add the endings:</p>
<div class="tw"><table class="t"><tr><th></th><th>parler (nous parl-ons)</th></tr><tr><td>je</td><td>parl<b>ais</b></td></tr><tr><td>tu</td><td>parl<b>ais</b></td></tr><tr><td>il / elle</td><td>parl<b>ait</b></td></tr><tr><td>nous</td><td>parl<b>ions</b></td></tr><tr><td>vous</td><td>parl<b>iez</b></td></tr><tr><td>ils / elles</td><td>parl<b>aient</b></td></tr></table></div>
<p>finir → nous finiss-ons → je finiss<b>ais</b> · faire → je fais<b>ais</b> · prendre → je pren<b>ais</b> · manger → je mange<b>ais</b></p>
<div class="warn"><b>Only one exception</b> être → <b>ét</b>-: j'étais, nous étions.</div>
<h3>Use it for</h3>
<ul><li><b>Descriptions</b> in the past: Il faisait beau. La maison était grande.</li><li><b>Habits</b> ("used to"): Le dimanche, on allait chez ma grand-mère.</li><li><b>Ongoing actions</b> ("was doing"): Je lisais quand…</li><li>Feelings, age, time: J'avais dix ans. Il était minuit.</li></ul>
<div class="tip">Suggestion: <i>Si on allait au cinéma ?</i> = How about going to the cinema?</div>`,
x: [
{k: "gap", q: "Put the verb in the imparfait.", i: [
["Quand j'étais petit, je ___ (jouer) au foot.", "jouais"], ["Nous ___ (habiter) à Nantes.", "habitions"], ["Il ___ (faire) beau.", "faisait"], ["Tu ___ (avoir) les cheveux longs.", "avais"], ["Ils ___ (être) très jeunes.", "étaient"], ["Vous ___ (prendre) le bus pour aller à l'école ?", "preniez"], ["Elle ___ (finir) tard le soir.", "finissait"], ["Le dimanche, on ___ (manger) chez ma grand-mère.", "mangeait"]]},
{k: "free", q: "Describe your childhood: where you lived, what you did after school, what you loved (six sentences, imparfait).", m: "Quand j'étais petite, j'habitais dans un petit village. Notre maison avait un grand jardin. Après l'école, je jouais avec mes voisins et je faisais du vélo. J'adorais les livres d'aventure. Le samedi, mon père nous emmenait au marché. J'étais très timide, mais j'avais beaucoup d'imagination."}
]});

U({id: "a2-07", t: "Passé composé or imparfait?", s: "events vs. background",
e: `<div class="tw"><table class="t"><tr><th>Passé composé: the events</th><th>Imparfait: the scene</th></tr>
<tr><td>a finished action at a definite time</td><td>description, weather, feelings</td></tr>
<tr><td>a sequence: then… then…</td><td>habits, "used to"</td></tr>
<tr><td>a sudden event that interrupts</td><td>an action in progress, "was …ing"</td></tr></table></div>
<ul class="ex"><li>J'<span class="hl">étais</span> sous la douche quand le téléphone <span class="hl">a sonné</span>. <i>I was in the shower when the phone rang.</i></li><li>Il <span class="hl">faisait</span> beau, alors nous <span class="hl">sommes sortis</span>.</li><li>Avant, je <span class="hl">fumais</span>. Un jour, j'<span class="hl">ai arrêté</span>.</li></ul>
<div class="tip">Imagine a film: the imparfait is the set and the lighting; the passé composé is what the actors do.</div>`,
x: [
{k: "mc", q: "Choose the right tense.", i: [
["Quand j'étais petit, je ___ souvent chez mes grands-parents.", ["allais", "suis allé"]], ["Hier, je ___ au cinéma avec Léa.", ["suis allé", "allais"]], ["Il ___ beau, alors nous sommes sortis.", ["faisait", "a fait"]], ["Je lisais quand tu ___.", ["as appelé", "appelais"]], ["Avant, elle ___ à Paris ; maintenant elle habite à Lyon.", ["habitait", "a habité"]], ["Soudain, la lumière ___.", ["s'est éteinte", "s'éteignait"]], ["Elle ___ fatiguée, donc elle s'est couchée tôt.", ["était", "a été"]], ["En 2015, nous ___ en Australie pour la première fois.", ["sommes allés", "allions"]]]},
{k: "gap", q: "Complete the story.", i: [
["Il ___ (être) minuit et il ___ (pleuvoir).", "était", "pleuvait"], ["Je ___ (dormir) quand quelqu'un ___ (frapper) à la porte.", "dormais", "a frappé"], ["J'___ (ouvrir) la porte : c'___ (être) mon voisin.", "ai ouvert", "était"], ["Il ___ (avoir) l'air inquiet et il ___ (porter) un pyjama.", "avait", "portait"], ["Il m'___ (dire) : « Mon chat a disparu ! »", "a dit"]]},
{k: "free", q: "Write about a memorable day: set the scene (imparfait), then say what happened (passé composé).", m: "C'était un samedi de juillet. Il faisait très chaud et nous étions à la plage. Les enfants jouaient dans le sable. Tout à coup, un énorme chien est arrivé et il a pris notre sandwich ! Tout le monde a ri, et nous sommes allés manger une glace."}
]});

U({id: "a2-08", t: "Direct object pronouns", s: "le, la, l', les, me, te, nous, vous",
e: `<p>A direct object pronoun replaces a noun with <b>no preposition</b> before it.</p>
<div class="tw"><table class="t"><tr><td>me (m')</td><td>nous</td></tr><tr><td>te (t')</td><td>vous</td></tr><tr><td>le / la (l')</td><td>les</td></tr></table></div>
<h3>Position: before the verb</h3>
<ul class="ex"><li>Je regarde <b>la télé</b>. → Je <span class="hl">la</span> regarde.</li><li>Negative: Je ne <span class="hl">la</span> regarde pas.</li><li>With an infinitive: Je vais <span class="hl">la</span> regarder.</li><li>Passé composé: Je <span class="hl">l'</span>ai regardée.</li></ul>
<div class="warn"><b>Agreement</b> In the passé composé, the participle agrees with a direct object pronoun placed before it: Les clés ? Je les ai pris<b>es</b>.</div>
<p>Positive imperative: after the verb, with a hyphen: Regarde-<b>le</b> ! Aide-<b>moi</b> ! (me → moi)</p>`,
x: [
{k: "tr", q: "Replace the words in the object with a pronoun.", i: [
["Je regarde la télé.", "Je la regarde"], ["Il aime ses parents.", "Il les aime"], ["Nous attendons le bus.", "Nous l'attendons"], ["Tu connais Marie ?", "Tu la connais ?"], ["Je vais acheter ce livre.", "Je vais l'acheter"], ["Elle ne mange pas les légumes.", "Elle ne les mange pas"], ["J'ai vu le film.", "Je l'ai vu"], ["J'ai pris les clés.", "Je les ai prises"]]},
{k: "mc", q: "Choose.", i: [
["Tu m'entends ? – Oui, je ___ entends.", ["t'", "m'", "l'"]], ["Où sont mes lunettes ? Je ne ___ trouve pas.", ["les", "la", "leur"]], ["Les enfants ? Je vais ___ chercher à l'école.", ["les", "leur", "lui"]], ["Ces photos, je les ai ___ à Venise.", ["prises", "pris", "prise"]], ["Ton manteau ? ___ !", ["Mets-le", "Le mets", "Mets-lui"]]]}
]});

U({id: "a2-09", t: "Indirect object pronouns", s: "lui, leur (to him, to her, to them)",
e: `<p>An indirect object pronoun replaces <b>à + person</b>.</p>
<div class="tw"><table class="t"><tr><td>me (m')</td><td>nous</td></tr><tr><td>te (t')</td><td>vous</td></tr><tr><td><b>lui</b> (him or her)</td><td><b>leur</b> (them)</td></tr></table></div>
<ul class="ex"><li>Je parle <b>à Paul</b>. → Je <span class="hl">lui</span> parle.</li><li>J'écris <b>à mes parents</b>. → Je <span class="hl">leur</span> écris.</li></ul>
<p>Verbs with <b>à quelqu'un</b>: parler, téléphoner, écrire, dire, donner, demander, répondre, envoyer, offrir, prêter, montrer, plaire, sourire, conseiller.</p>
<div class="warn"><b>Attention</b> <i>leur</i> (pronoun) never takes -s. <i>leurs</i> is only the possessive (leurs enfants). There is no agreement in the passé composé: Je lui ai écrit.</div>
<div class="tip">Some verbs take a direct object in French but not in English, and vice versa: <i>regarder, écouter, attendre, chercher</i> + direct (je <b>l'</b>attends); <i>téléphoner à, répondre à</i> + indirect (je <b>lui</b> téléphone).</div>`,
x: [
{k: "tr", q: "Replace with <i>lui</i> or <i>leur</i>.", i: [
["Je parle à Paul.", "Je lui parle"], ["Elle écrit à ses parents.", "Elle leur écrit"], ["Nous téléphonons à Marie.", "Nous lui téléphonons"], ["J'ai donné le livre à mon frère.", "Je lui ai donné le livre"], ["Tu vas répondre au professeur ?", "Tu vas lui répondre ?"], ["Il n'a pas dit la vérité à ses amis.", "Il ne leur a pas dit la vérité"]]},
{k: "mc", q: "Direct or indirect?", i: [
["Paul ? Je ___ vois demain.", ["le", "lui"]], ["Paul ? Je ___ téléphone demain.", ["lui", "le"]], ["Mes voisins ? Je ___ aide souvent.", ["les", "leur"]], ["Mes voisins ? Je ___ dis bonjour.", ["leur", "les"]], ["Ma mère ? Je ___ appelle tous les jours.", ["l'", "lui"]], ["Ce film plaît à ta sœur ? – Oui, il ___ plaît.", ["lui", "la"]]]}
]});

U({id: "a2-10", t: "The pronoun y", s: "there; to it",
e: `<p><b>y</b> replaces a <b>place</b> introduced by à, en, dans, chez, sur…</p>
<ul class="ex"><li>Tu vas à Paris ? – Oui, j'<span class="hl">y</span> vais. <i>Yes, I'm going (there).</i></li><li>Elle habite en Italie ? – Oui, elle <span class="hl">y</span> habite.</li></ul>
<p>It also replaces <b>à + a thing or idea</b>: Je pense <b>à mon examen</b>. → J'<span class="hl">y</span> pense. (penser à, réfléchir à, s'intéresser à, répondre à…)</p>
<div class="warn"><b>People</b> For à + person, use lui/leur, or with <i>penser à</i>: à lui, à elle: Je pense <b>à elle</b>.</div>
<p>Position: like other pronouns: Je n'<b>y</b> vais pas. Je vais <b>y</b> aller. J'<b>y</b> suis allé.</p>
<div class="tip">Fixed expressions: On y va ! (Let's go!) · Vas-y ! (Go on!) · Ça y est ! (Done! / That's it!)</div>`,
x: [
{k: "tr", q: "Replace the place or thing with <i>y</i>.", i: [
["Je vais à la banque.", "J'y vais"], ["Elle habite en Italie.", "Elle y habite"], ["Nous sommes allés au concert.", "Nous y sommes allés"], ["Je pense à mes vacances.", "J'y pense"], ["Il ne va pas chez le dentiste.", "Il n'y va pas"], ["On va aller à la plage.", "On va y aller"]]},
{k: "mc", q: "Choose.", i: [
["Tu penses à ton frère ? – Oui, je pense ___.", ["à lui", "y", "lui"]], ["Tu penses à ton examen ? – Oui, j'___ pense.", ["y", "en", "lui"]], ["Allez, on ___ va !", ["y", "en", "le"]], ["Tu as répondu à sa lettre ? – Oui, j'___ ai répondu.", ["y", "lui", "en"]], ["Tu as répondu à Julie ? – Oui, je ___ ai répondu.", ["lui", "y", "la"]]]}
]});

U({id: "a2-11", t: "The pronoun en", s: "some, of it, of them",
e: `<p><b>en</b> replaces <b>de + noun</b>, including du, de la, des.</p>
<ul class="ex"><li>Tu veux <b>du café</b> ? – Oui, j'<span class="hl">en</span> veux.</li><li>Tu as <b>des enfants</b> ? – Oui, j'<span class="hl">en</span> ai <b>deux</b>. (keep the number)</li><li>Il boit <b>beaucoup de</b> café ? – Oui, il <span class="hl">en</span> boit beaucoup.</li></ul>
<p>Also with verbs + <b>de</b>: parler de, avoir besoin de, avoir envie de, s'occuper de, revenir de:</p>
<ul class="ex"><li>Il parle de son voyage. → Il <span class="hl">en</span> parle.</li><li>Je reviens de la plage. → J'<span class="hl">en</span> reviens.</li></ul>
<div class="warn"><b>No agreement</b> J'ai acheté des pommes. → J'en ai acheté. (no -es)</div>
<div class="tip">For people, use de + stressed pronoun: Je parle <b>de lui</b>.</div>`,
x: [
{k: "tr", q: "Replace with <i>en</i>.", i: [
["Je mange de la salade.", "J'en mange"], ["Il a trois chats.", "Il en a trois"], ["Nous achetons beaucoup de livres.", "Nous en achetons beaucoup"], ["Elle ne boit pas de café.", "Elle n'en boit pas"], ["J'ai besoin de ton aide.", "J'en ai besoin"], ["Ils parlent de leur voyage.", "Ils en parlent"], ["J'ai acheté des pommes.", "J'en ai acheté"]]},
{k: "mc", q: "<i>Y</i>, <i>en</i> or <i>le / la / les</i>?", i: [
["Des tomates ? J'___ ai acheté un kilo.", ["en", "les", "y"]], ["Le Japon ? J'___ suis allé l'an dernier.", ["y", "en", "le"]], ["Ce film ? Je ___ ai vu hier.", ["l'", "en", "y"]], ["Ton travail ? Tu ___ parles beaucoup.", ["en", "y", "le"]], ["Ce problème ? Je vais ___ réfléchir.", ["y", "en", "le"]], ["Du pain ? Il ___ reste un peu.", ["en", "y", "le"]]]}
]});

U({id: "a2-12", t: "Comparing", s: "plus… que, moins… que, aussi… que, meilleur, mieux",
e: `<div class="tw"><table class="t"><tr><th></th><th>adjective / adverb</th><th>noun</th><th>verb</th></tr>
<tr><td>+</td><td><b>plus</b> grand <b>que</b></td><td><b>plus de</b> temps <b>que</b></td><td>travaille <b>plus que</b></td></tr>
<tr><td>−</td><td><b>moins</b> grand <b>que</b></td><td><b>moins de</b> temps <b>que</b></td><td>travaille <b>moins que</b></td></tr>
<tr><td>=</td><td><b>aussi</b> grand <b>que</b></td><td><b>autant de</b> temps <b>que</b></td><td>travaille <b>autant que</b></td></tr></table></div>
<p>The adjective still agrees: Ma sœur est plus grand<b>e</b> que moi. After <i>que</i>, use stressed pronouns: que moi, que toi, que lui.</p>
<h3>Irregular</h3>
<div class="tw"><table class="t"><tr><td>bon (adj.) → <b>meilleur</b></td><td>Ce vin est meilleur.</td></tr><tr><td>bien (adv.) → <b>mieux</b></td><td>Elle chante mieux.</td></tr><tr><td>mauvais → plus mauvais / <b>pire</b></td><td>C'est pire !</td></tr></table></div>
<div class="warn"><b>Never</b> say <i>plus bon</i>.</div>`,
x: [
{k: "gap", q: "Complete the comparison.", i: [
["Paris est ___ grand que Lyon. (+)", "plus"], ["Le train est ___ rapide que l'avion. (−)", "moins"], ["Marie est ___ grande que son frère. (=)", "aussi"], ["J'ai ___ ___ livres que toi. (+)", "plus", "de"], ["Il a ___ ___ patience que moi. (=)", "autant", "de"], ["Ce gâteau est ___ que l'autre. (bon, +)", "meilleur"], ["Tu chantes ___ que moi. (bien, +)", "mieux"], ["Elle travaille ___ que lui. (=)", "autant"]]},
{k: "tr", q: "Translate.", i: [
["My sister is taller than me.", "Ma sœur est plus grande que moi"], ["This film is better than the book.", "Ce film est meilleur que le livre"], ["He speaks French better than me.", "Il parle mieux français que moi|Il parle français mieux que moi"], ["I have less time than you. (tu)", "J'ai moins de temps que toi"]]}
]});

U({id: "a2-13", t: "Superlatives", s: "le plus, le moins, le meilleur",
e: `<p><b>le / la / les + plus / moins + adjective</b> (+ <b>de</b> for "in"):</p>
<ul class="ex"><li>C'est <span class="hl">la plus belle</span> ville <span class="hl">de</span> France. <i>the most beautiful city in France</i></li><li>C'est le musée <span class="hl">le plus visité</span> du monde.</li></ul>
<p>The adjective keeps its usual position. If it goes after the noun, the article is repeated: <i>le musée <b>le</b> plus visité</i>.</p>
<div class="tw"><table class="t"><tr><td>bon → <b>le meilleur</b> / la meilleure</td><td>C'est le meilleur restaurant.</td></tr><tr><td>bien → <b>le mieux</b></td><td>C'est elle qui danse le mieux.</td></tr><tr><td>mauvais → <b>le pire</b></td><td>C'est le pire jour de ma vie.</td></tr></table></div>
<p>With a verb: C'est lui qui travaille <b>le plus</b>.</p>`,
x: [
{k: "gap", q: "Complete.", i: [
["Le Nil est le fleuve le ___ long du monde.", "plus"], ["C'est la ___ pizza de la ville ! (bon)", "meilleure"], ["C'est le restaurant ___ ___ cher du quartier. (−)", "le", "moins"], ["Elle est l'élève ___ ___ sérieuse de la classe. (+)", "la", "plus"], ["Ce sont les ___ films de l'année. (bon)", "meilleurs"], ["C'est Paul qui danse le ___. (bien)", "mieux"], ["C'est le jour le plus froid ___ l'année.", "de"]]},
{k: "tr", q: "Translate.", i: [
["the biggest city", "la plus grande ville"], ["the most interesting book", "le livre le plus intéressant"], ["the best student (f)", "la meilleure étudiante"], ["the least expensive hotel", "l'hôtel le moins cher"]]}
]});

U({id: "a2-14", t: "The future tense", s: "je parlerai, tu seras, il fera",
e: `<p><b>Infinitive + endings</b> (for -re verbs, drop the final e):</p>
<div class="tw"><table class="t"><tr><td>je parler<b>ai</b></td><td>nous parler<b>ons</b></td></tr><tr><td>tu parler<b>as</b></td><td>vous parler<b>ez</b></td></tr><tr><td>il parler<b>a</b></td><td>ils parler<b>ont</b></td></tr></table></div>
<p>finir → je finirai · prendre → je prendrai</p>
<h3>Irregular stems (same endings)</h3>
<div class="tw"><table class="t"><tr><td>être → <b>ser</b>-</td><td>avoir → <b>aur</b>-</td><td>aller → <b>ir</b>-</td><td>faire → <b>fer</b>-</td></tr><tr><td>venir → <b>viendr</b>-</td><td>voir → <b>verr</b>-</td><td>pouvoir → <b>pourr</b>-</td><td>vouloir → <b>voudr</b>-</td></tr><tr><td>devoir → <b>devr</b>-</td><td>savoir → <b>saur</b>-</td><td>envoyer → <b>enverr</b>-</td><td>falloir → il <b>faudr</b>a</td></tr></table></div>
<p>Spelling: appeler → j'appe<b>ll</b>erai, acheter → j'ach<b>è</b>terai.</p>
<h3>Use</h3>
<p>Predictions, promises, more distant plans. After <b>quand</b> about the future, French uses the future (English uses the present): <i>Quand je <b>serai</b> grand, je <b>serai</b> pilote.</i></p>`,
x: [
{k: "gap", q: "Put the verb in the future.", i: [
["Demain, il ___ (pleuvoir).", "pleuvra"], ["Je t'___ (appeler) ce soir.", "appellerai"], ["Nous ___ (partir) en août.", "partirons"], ["Tu ___ (voir), c'est facile !", "verras"], ["Ils ___ (être) contents.", "seront"], ["Vous ___ (avoir) les résultats lundi.", "aurez"], ["Elle ___ (faire) ses études à Lyon.", "fera"], ["Quand j'___ (avoir) le temps, j'___ (apprendre) le piano.", "aurai", "apprendrai"], ["On ___ (pouvoir) se voir samedi.", "pourra"], ["Je ___ (venir) avec plaisir.", "viendrai"]]},
{k: "free", q: "Where will you be in ten years? Write five sentences in the future.", m: "Dans dix ans, j'aurai quarante ans. J'habiterai peut-être à Bordeaux, près de l'océan. Je parlerai français couramment et je travaillerai avec des clients français. J'aurai un petit jardin et un chien. Je serai heureux, j'espère !"}
]});

U({id: "a2-15", t: "Just done, doing now, about to", s: "venir de, être en train de, être sur le point de",
e: `<div class="tw"><table class="t"><tr><td><b>venir de</b> + infinitive</td><td class="tr">have just done</td><td>Je <b>viens de</b> manger.</td></tr><tr><td><b>être en train de</b> + infinitive</td><td class="tr">be (in the middle of) doing</td><td>Il <b>est en train de</b> travailler.</td></tr><tr><td><b>être sur le point de</b> + infinitive</td><td class="tr">be about to</td><td>Le film <b>est sur le point de</b> commencer.</td></tr><tr><td><b>aller</b> + infinitive</td><td class="tr">be going to</td><td>Je <b>vais</b> partir.</td></tr></table></div>
<p>In a past story, use the imparfait: Je <b>venais</b> d'arriver quand il a appelé. <i>I had just arrived when…</i></p>`,
x: [
{k: "tr", q: "Translate.", i: [
["I have just eaten.", "Je viens de manger"], ["She has just left.", "Elle vient de partir"], ["We are (in the middle of) working. (nous)", "Nous sommes en train de travailler"], ["The film is about to start.", "Le film est sur le point de commencer"], ["They had just arrived. (ils)", "Ils venaient d'arriver"]]},
{k: "mc", q: "Choose.", i: [
["Ne la dérange pas, elle est ___ travailler.", ["en train de", "sur le point de", "venue de"]], ["Le train ___ partir : tu l'as raté de deux minutes !", ["vient de", "est sur le point de", "va"]], ["Dépêche-toi, le concert est ___ commencer !", ["sur le point de", "venu de"]], ["Je ___ finir mes devoirs quand Paul est arrivé.", ["venais de", "viens de"]]]}
]});

U({id: "a2-16", t: "Relative pronouns", s: "qui, que, où",
e: `<p>Relative pronouns join two sentences and avoid repeating a noun.</p>
<div class="tw"><table class="t"><tr><th></th><th>replaces</th><th>example</th></tr>
<tr><td><b>qui</b></td><td>the <b>subject</b> (a verb follows)</td><td>J'ai un ami <b>qui</b> habite à Tokyo.</td></tr>
<tr><td><b>que / qu'</b></td><td>the <b>object</b> (a subject + verb follows)</td><td>Le livre <b>que</b> je lis est super.</td></tr>
<tr><td><b>où</b></td><td>a <b>place</b> or a <b>time</b></td><td>La ville <b>où</b> je suis né. Le jour <b>où</b> on s'est rencontrés.</td></tr></table></div>
<div class="warn"><b>Elision</b> <i>que</i> → <i>qu'</i> before a vowel. <i>qui</i> never changes: l'homme qui est là.</div>
<p>Unlike English, the relative pronoun can never be left out: <i>the book (that) I read</i> = le livre <b>que</b> j'ai lu.</p>`,
x: [
{k: "gap", q: "Write <i>qui, que, qu'</i> or <i>où</i>.", i: [
["J'ai un ami ___ habite à Tokyo.", "qui"], ["Le livre ___ je lis est passionnant.", "que"], ["C'est la ville ___ je suis né.", "où"], ["La femme ___ parle avec Paul est ma prof.", "qui"], ["Le film ___ on a vu hier était nul.", "qu'"], ["Je me souviens du jour ___ on s'est rencontrés.", "où"], ["Le gâteau ___ est sur la table est pour toi.", "qui"], ["Les gens ___ elle invite sont sympas.", "qu'"]]},
{k: "tr", q: "Join the two sentences.", i: [
["J'ai une voisine. Elle a dix chats.", "J'ai une voisine qui a dix chats"], ["C'est un restaurant. J'adore ce restaurant.", "C'est un restaurant que j'adore"], ["Voici le café. Nous nous sommes rencontrés dans ce café.", "Voici le café où nous nous sommes rencontrés"], ["Je cherche le stylo. Tu m'as donné ce stylo.", "Je cherche le stylo que tu m'as donné"]]}
]});

U({id: "a2-17", t: "Stressed pronouns", s: "moi, toi, lui, elle, nous, vous, eux, elles",
e: `<div class="tw"><table class="t"><tr><td>je → <b>moi</b></td><td>nous → <b>nous</b></td></tr><tr><td>tu → <b>toi</b></td><td>vous → <b>vous</b></td></tr><tr><td>il → <b>lui</b> · elle → <b>elle</b></td><td>ils → <b>eux</b> · elles → <b>elles</b></td></tr></table></div>
<h3>Use them</h3>
<ul><li>after a preposition: avec <b>moi</b>, chez <b>eux</b>, pour <b>toi</b>, sans <b>elle</b></li><li>for emphasis: <b>Moi</b>, je préfère le thé.</li><li>after c'est: C'est <b>lui</b> ! Ce sont <b>eux</b>.</li><li>in short answers: <b>Moi</b> aussi. Pas <b>moi</b>. <b>Toi</b> non plus ?</li><li>after que in comparisons: plus grand que <b>moi</b></li></ul>
<div class="tip"><i>moi aussi</i> = me too (agreeing with a positive). <i>moi non plus</i> = me neither (agreeing with a negative).</div>`,
x: [
{k: "gap", q: "Complete with a stressed pronoun.", i: [
["Tu viens avec ___ ? (me)", "moi"], ["C'est pour ___ ? (him)", "lui"], ["Ils dînent chez ___ ce soir. (them, m)", "eux"], ["___, je préfère le thé. (me)", "Moi"], ["J'aime le jazz. – ___ aussi ! (me)", "Moi"], ["Je ne fume pas. – ___ non plus. (us)", "Nous"], ["Elle est plus âgée que ___. (you, tu)", "toi"], ["Ce sont ___ qui ont gagné. (them, f)", "elles"]]},
{k: "mc", q: "<i>Aussi</i> or <i>non plus</i>?", i: [
["J'adore le cinéma. – Moi ___.", ["aussi", "non plus"]], ["Je n'aime pas le froid. – Moi ___.", ["non plus", "aussi"]], ["Il n'a pas compris. – Elle ___.", ["non plus", "aussi"]], ["On est fatigués. – Nous ___.", ["aussi", "non plus"]]]}
]});

U({id: "a2-18", t: "Adverbs", s: "lentement, vraiment, bien, mal",
e: `<p>Most adverbs: <b>feminine adjective + -ment</b>.</p>
<div class="tw"><table class="t"><tr><td>lent → lente → lente<b>ment</b></td><td>heureux → heureuse → heureuse<b>ment</b></td></tr><tr><td>Adjective ends in a vowel: masculine + -ment</td><td>vrai → vrai<b>ment</b>, poli → poli<b>ment</b></td></tr><tr><td>-ant → -amment</td><td>constant → const<b>amment</b></td></tr><tr><td>-ent → -emment (same sound)</td><td>évident → évid<b>emment</b>, récent → réc<b>emment</b></td></tr></table></div>
<p>Irregular: bon → <b>bien</b> · mauvais → <b>mal</b> · gentil → <b>gentiment</b> · bref → <b>brièvement</b></p>
<h3>Position</h3>
<p>After the verb: Il parle <b>lentement</b>. In the passé composé, short adverbs go before the participle: J'ai <b>bien</b> dormi. Longer ones usually after: Il a répondu <b>poliment</b>.</p>
<div class="warn"><b>bon or bien?</b> <i>bon</i> describes a noun (un bon livre); <i>bien</i> describes a verb (il écrit bien). But: <i>C'est bien !</i> (That's good!)</div>`,
x: [
{k: "gap", q: "Make the adverb.", i: [
["lent → ___", "lentement"], ["heureux → ___", "heureusement"], ["vrai → ___", "vraiment"], ["évident → ___", "évidemment"], ["constant → ___", "constamment"], ["gentil → ___", "gentiment"], ["bon → ___", "bien"], ["doux → ___", "doucement"], ["facile → ___", "facilement"], ["récent → ___", "récemment"]]},
{k: "mc", q: "Choose.", i: [
["Il parle très ___ anglais.", ["bien", "bon"]], ["C'est une très ___ idée.", ["bonne", "bien"]], ["J'ai ___ dormi : il faisait trop chaud.", ["mal", "mauvais"]], ["Parle plus ___, le bébé dort.", ["doucement", "doux"]], ["Ce gâteau sent ___ !", ["bon", "bien"]]]}
]});

U({id: "a2-19", t: "Time: depuis, il y a, pendant, dans, en", s: "for, since, ago, in",
e: `<div class="tw"><table class="t"><tr><th>word</th><th>meaning</th><th>example</th></tr>
<tr><td><b>depuis</b></td><td>since / for (still true now): present tense!</td><td>J'habite ici <b>depuis</b> trois ans. <i>I have lived here for three years.</i></td></tr>
<tr><td><b>il y a</b></td><td>ago</td><td>Je suis arrivé <b>il y a</b> une heure.</td></tr>
<tr><td><b>pendant</b></td><td>for / during (a finished period)</td><td>J'ai vécu à Rome <b>pendant</b> deux ans.</td></tr>
<tr><td><b>dans</b></td><td>in (from now, future)</td><td>Je pars <b>dans</b> cinq minutes.</td></tr>
<tr><td><b>en</b></td><td>in (time taken)</td><td>J'ai lu le livre <b>en</b> deux jours.</td></tr></table></div>
<div class="warn"><b>The big trap</b> "I have been learning French for two years" = <i>J'apprends le français depuis deux ans</i> (present, not passé composé). Same meaning: <i>Ça fait deux ans que j'apprends le français.</i></div>`,
x: [
{k: "mc", q: "Choose.", i: [
["J'apprends le français ___ deux ans.", ["depuis", "il y a", "pendant"]], ["Je suis arrivé ___ une heure.", ["il y a", "depuis", "dans"]], ["Il a dormi ___ dix heures.", ["pendant", "depuis", "dans"]], ["Le train part ___ cinq minutes.", ["dans", "il y a", "en"]], ["J'ai fait le trajet ___ trois heures.", ["en", "dans", "depuis"]], ["Elle est mariée ___ 2019.", ["depuis", "il y a", "pendant"]], ["On s'est rencontrés ___ dix ans.", ["il y a", "depuis", "dans"]]]},
{k: "tr", q: "Translate.", i: [
["I have lived in Paris for five years. (and still do)", "J'habite à Paris depuis cinq ans|Ça fait cinq ans que j'habite à Paris|Il y a cinq ans que j'habite à Paris|J'habite Paris depuis cinq ans"], ["I lived in Paris for five years. (finished)", "J'ai habité à Paris pendant cinq ans|J'ai vécu à Paris pendant cinq ans|J'ai habité à Paris cinq ans|J'ai vécu à Paris cinq ans"], ["She left two days ago.", "Elle est partie il y a deux jours"], ["We're leaving in a week. (nous)", "Nous partons dans une semaine"]]}
]});

U({id: "a2-20", t: "Tout, toute, tous, toutes", s: "all, every, everything",
e: `<h3>Before a noun (with an article): agrees</h3>
<div class="tw"><table class="t"><tr><td><b>tout</b> le temps</td><td class="tr">all the time</td></tr><tr><td><b>toute</b> la journée</td><td class="tr">all day</td></tr><tr><td><b>tous</b> les jours</td><td class="tr">every day</td></tr><tr><td><b>toutes</b> les semaines</td><td class="tr">every week</td></tr></table></div>
<h3>Alone</h3>
<ul><li><b>tout</b> = everything: Tout va bien. J'ai tout compris.</li><li><b>tous</b> / <b>toutes</b> = all of them (the s of <i>tous</i> is pronounced here): Ils sont tous là.</li></ul>
<div class="tip"><i>tout le monde</i> = everybody (singular verb): Tout le monde <b>est</b> là.</div>`,
x: [
{k: "gap", q: "Complete with <i>tout, toute, tous</i> or <i>toutes</i>.", i: [
["Je travaille ___ les jours.", "tous"], ["Il a plu ___ la journée.", "toute"], ["___ le monde est là ?", "Tout"], ["J'ai mangé ___ le gâteau.", "tout"], ["___ les filles sont parties.", "Toutes"], ["Merci pour ___ !", "tout"], ["Mes amis ? Ils sont ___ venus.", "tous"], ["Je l'appelle ___ les semaines.", "toutes"]]}
]});
}

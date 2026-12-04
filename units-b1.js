{
window.UNITS = window.UNITS || [];
const U = o => window.UNITS.push(Object.assign({lv: "B1"}, o));

U({id: "b1-01", t: "The conditional", s: "je voudrais, tu devrais, ce serait",
e: `<p><b>Future stem + imparfait endings</b>.</p>
<div class="tw"><table class="t"><tr><td>je parler<b>ais</b></td><td>nous parler<b>ions</b></td></tr><tr><td>tu parler<b>ais</b></td><td>vous parler<b>iez</b></td></tr><tr><td>il parler<b>ait</b></td><td>ils parler<b>aient</b></td></tr></table></div>
<p>Irregular stems are the same as in the future: <b>ser</b>ais, <b>aur</b>ais, <b>ir</b>ais, <b>fer</b>ais, <b>pourr</b>ais, <b>voudr</b>ais, <b>devr</b>ais, <b>saur</b>ais, <b>viendr</b>ais, <b>verr</b>ais, il <b>faudr</b>ait.</p>
<h3>Use it to</h3>
<ul><li>be polite: <i>Je <b>voudrais</b> un café. <b>Pourriez</b>-vous m'aider ?</i></li><li>express a wish: <i>J'<b>aimerais</b> voyager.</i></li><li>give advice: <i>Tu <b>devrais</b> dormir. À ta place, je <b>partirais</b>.</i></li><li>imagine: <i>Ce <b>serait</b> génial !</i></li><li>report unconfirmed news: <i>L'incendie <b>aurait</b> fait trois victimes.</i></li></ul>
<div class="warn"><b>Listen</b> je parler<b>ai</b> (future, "é" sound) vs je parler<b>ais</b> (conditional, "è" sound).</div>`,
x: [
{k: "gap", q: "Put the verb in the conditional.", i: [
["Je ___ (vouloir) un café, s'il vous plaît.", "voudrais"], ["___-vous m'aider ? (pouvoir)", "Pourriez"], ["Tu ___ (devoir) te reposer.", "devrais"], ["Nous ___ (aimer) visiter le Japon.", "aimerions"], ["À ta place, je ___ (faire) attention.", "ferais"], ["Ce ___ (être) génial !", "serait"], ["Ils ___ (préférer) rester ici.", "préféreraient"], ["On ___ (pouvoir) aller au cinéma ce soir.", "pourrait"]]},
{k: "tr", q: "Make it more polite or softer with the conditional.", i: [
["Je veux un renseignement.", "Je voudrais un renseignement"], ["Tu peux fermer la fenêtre ?", "Tu pourrais fermer la fenêtre ?|Pourrais-tu fermer la fenêtre ?"], ["Vous avez un stylo ?", "Vous auriez un stylo ?|Auriez-vous un stylo ?"], ["Tu dois appeler ta mère.", "Tu devrais appeler ta mère"]]},
{k: "free", q: "A friend says: « Je suis stressé et je dors mal. » Give four pieces of advice (tu devrais, à ta place je…, il faudrait…).", m: "Tu devrais faire du sport après le travail. À ta place, je ne regarderais pas mon téléphone avant de dormir. Il faudrait aussi boire moins de café. Ce serait une bonne idée de prendre quelques jours de vacances."}
]});

U({id: "b1-02", t: "If: si clauses", s: "si + présent, si + imparfait",
e: `<div class="tw"><table class="t"><tr><th>type</th><th>si + …</th><th>main clause</th><th>example</th></tr>
<tr><td>real / likely</td><td>présent</td><td>présent, futur, impératif</td><td>S'il pleut, je <b>resterai</b> à la maison.</td></tr>
<tr><td>imagined / unlikely</td><td>imparfait</td><td>conditionnel</td><td>Si j'<b>avais</b> de l'argent, j'<b>achèterais</b> une maison.</td></tr>
<tr><td>past, unreal</td><td>plus-que-parfait</td><td>conditionnel passé</td><td>see Unit on the past conditional</td></tr></table></div>
<div class="warn"><b>Never</b> put the future or the conditional right after <i>si</i> ("if"): ✗ <s>Si j'aurais</s> → ✓ Si j'avais.</div>
<p><i>si + il(s)</i> → <b>s'il</b>, <b>s'ils</b>; but <i>si elle</i>, <i>si on</i>.</p>
<div class="tip">The clauses can swap: <i>J'achèterais une maison si j'avais de l'argent.</i></div>`,
x: [
{k: "gap", q: "Put the verb in the right tense.", i: [
["S'il ___ (faire) beau demain, on ira à la plage.", "fait"], ["Si tu ___ (venir), on sera contents.", "viens"], ["Si j'___ (être) riche, j'arrêterais de travailler.", "étais"], ["Si nous avions le temps, nous ___ (voyager) plus.", "voyagerions"], ["Si vous ___ (avoir) des questions, appelez-moi.", "avez"], ["Qu'est-ce que tu ___ (faire) si tu gagnais au loto ?", "ferais"], ["S'il ne ___ (pleuvoir) pas, on se promènerait.", "pleuvait"], ["Je t'___ (aider) si je pouvais.", "aiderais"]]},
{k: "mc", q: "Choose.", i: [
["Si tu ___ plus tôt, tu ne serais pas fatigué.", ["te couchais", "te coucherais", "te couches"]], ["Si j'ai le temps, je ___ te voir.", ["passerai", "passerais", "passais"]], ["Si on ___ au restaurant ce soir ? (suggestion)", ["allait", "irait", "va"]], ["Elle serait heureuse si tu l'___.", ["appelais", "appellerais", "appelles"]]]},
{k: "free", q: "Finish: <i>Si je pouvais vivre n'importe où…</i> (four sentences).", m: "Si je pouvais vivre n'importe où, j'habiterais à Lisbonne. Il ferait beau presque toute l'année. J'irais à la plage le week-end et je mangerais des pastéis de nata tous les jours. Si j'avais plus de temps, j'apprendrais aussi le portugais."}
]});

U({id: "b1-03", t: "The plus-que-parfait", s: "j'avais mangé, elle était partie",
e: `<p>The "past of the past" (English: <i>had done</i>): an action finished <b>before</b> another past moment.</p>
<p><b>imparfait of avoir / être + past participle</b> (same verbs and agreement as the passé composé).</p>
<div class="tw"><table class="t"><tr><td>j'avais fini</td><td>j'étais parti(e)</td></tr><tr><td>tu avais fini</td><td>tu étais parti(e)</td></tr><tr><td>il avait fini</td><td>elle était partie</td></tr><tr><td>nous avions fini</td><td>nous étions parti(e)s</td></tr><tr><td>vous aviez fini</td><td>vous étiez parti(e)(s)</td></tr><tr><td>ils avaient fini</td><td>elles étaient parties</td></tr></table></div>
<ul class="ex"><li>Quand je suis arrivé, le film <span class="hl">avait</span> déjà <span class="hl">commencé</span>. <i>…the film had already started.</i></li><li>Il était triste parce qu'il <span class="hl">avait perdu</span> son chien.</li></ul>`,
x: [
{k: "gap", q: "Put the verb in the plus-que-parfait.", i: [
["Quand je suis arrivé, le film ___ déjà ___ (commencer).", "avait", "commencé"], ["Elle ___ ___ (partir) quand j'ai appelé.", "était", "partie"], ["Nous ___ ___ (finir) avant midi.", "avions", "fini"], ["Ils m'ont dit qu'ils ___ ___ (voir) ce film.", "avaient", "vu"], ["Je ne savais pas que tu ___ ___ (déménager).", "avais", "déménagé"], ["Ce jour-là, elles s'___ ___ (se lever) très tôt.", "étaient", "levées"]]},
{k: "mc", q: "Passé composé or plus-que-parfait?", i: [
["J'étais fatigué parce que je ___ mal dormi.", ["avais", "ai"]], ["Hier, je ___ mes amis au café.", ["ai retrouvé", "avais retrouvé"]], ["Il a réussi l'examen qu'il ___ deux fois.", ["avait raté", "a raté"]], ["Quand nous sommes arrivés à la gare, le train ___.", ["était parti", "est parti"]]]}
]});

U({id: "b1-04", t: "The past conditional", s: "j'aurais dû, si j'avais su…",
e: `<p><b>conditional of avoir / être + past participle</b>.</p>
<div class="tw"><table class="t"><tr><td>j'aurais aimé</td><td>je serais venu(e)</td></tr><tr><td>tu aurais aimé</td><td>tu serais venu(e)</td></tr><tr><td>il aurait aimé</td><td>elle serait venue</td></tr><tr><td>nous aurions aimé</td><td>nous serions venu(e)s</td></tr><tr><td>vous auriez aimé</td><td>vous seriez venu(e)(s)</td></tr><tr><td>ils auraient aimé</td><td>elles seraient venues</td></tr></table></div>
<h3>Regrets and reproaches</h3>
<ul class="ex"><li>J'<span class="hl">aurais dû</span> partir plus tôt. <i>I should have left earlier.</i></li><li>Tu <span class="hl">aurais pu</span> me prévenir ! <i>You could have warned me!</i></li><li>J'<span class="hl">aurais aimé</span> te voir. <i>I would have liked to see you.</i></li></ul>
<h3>Unreal past: si + plus-que-parfait → conditionnel passé</h3>
<ul class="ex"><li>Si j'<span class="hl">avais su</span>, je <span class="hl">serais venu</span>. <i>If I had known, I would have come.</i></li></ul>
<div class="tip">Mixed: <i>Si j'avais pris mon parapluie (past), je ne serais pas mouillé maintenant (present).</i></div>`,
x: [
{k: "gap", q: "Complete.", i: [
["Si j'avais su, je ___ ___ (venir). (a man speaking)", "serais", "venu"], ["Si tu ___ ___ (travailler), tu aurais réussi.", "avais", "travaillé"], ["Nous ___ ___ (aimer) te voir.", "aurions", "aimé"], ["Tu ___ ___ (devoir) me le dire !", "aurais", "dû"], ["Si elle avait pris le train, elle ___ ___ (arriver) à l'heure.", "serait", "arrivée"], ["Si nous ___ ___ (partir) plus tôt, nous n'aurions pas raté l'avion.", "étions", "partis"]]},
{k: "tr", q: "Translate.", i: [
["I should have called.", "J'aurais dû appeler|J'aurais dû téléphoner"], ["You could have told me! (tu)", "Tu aurais pu me le dire|Tu aurais pu me dire"], ["If I had known, I would have come. (a woman)", "Si j'avais su, je serais venue"], ["We would have liked to stay. (nous)", "Nous aurions aimé rester"]]},
{k: "mc", q: "Which <i>si</i> pattern? Choose the main verb.", i: [
["Si tu m'appelles, je ___.", ["viendrai", "viendrais", "serais venu"]], ["Si tu m'appelais, je ___.", ["viendrais", "viendrai", "serais venu"]], ["Si tu m'avais appelé, je ___.", ["serais venu", "viendrais", "viendrai"]]]}
]});

U({id: "b1-05", t: "The subjunctive: forms", s: "que je parle, que tu sois, qu'il fasse",
e: `<p>Take the <b>ils</b> form of the present, remove <b>-ent</b>, add <b>-e, -es, -e, -ions, -iez, -ent</b>.</p>
<div class="tw"><table class="t"><tr><th></th><th>parler (ils parl-ent)</th><th>finir (ils finiss-ent)</th><th>prendre (ils prenn-ent)</th></tr>
<tr><td>que je</td><td>parle</td><td>finisse</td><td>prenne</td></tr><tr><td>que tu</td><td>parles</td><td>finisses</td><td>prennes</td></tr><tr><td>qu'il</td><td>parle</td><td>finisse</td><td>prenne</td></tr><tr><td>que nous</td><td>parlions</td><td>finissions</td><td>pr<b>en</b>ions</td></tr><tr><td>que vous</td><td>parliez</td><td>finissiez</td><td>pr<b>en</b>iez</td></tr><tr><td>qu'ils</td><td>parlent</td><td>finissent</td><td>prennent</td></tr></table></div>
<p>Verbs with two stems in the present keep them: nous/vous come from the <i>nous</i> form (que nous prenions, que nous venions, que nous buvions).</p>
<h3>Irregular</h3>
<div class="tw"><table class="t"><tr><td>être</td><td>sois, sois, soit, soyons, soyez, soient</td></tr><tr><td>avoir</td><td>aie, aies, ait, ayons, ayez, aient</td></tr><tr><td>aller</td><td>aille, ailles, aille, allions, alliez, aillent</td></tr><tr><td>faire</td><td>fasse, fasses, fasse, fassions, fassiez, fassent</td></tr><tr><td>pouvoir</td><td>puisse… puissions</td></tr><tr><td>savoir</td><td>sache… sachions</td></tr><tr><td>vouloir</td><td>veuille… voulions, vouliez, veuillent</td></tr><tr><td>falloir · pleuvoir</td><td>qu'il faille · qu'il pleuve</td></tr></table></div>`,
x: [
{k: "gap", q: "Put the verb in the subjunctive.", i: [
["Il faut que tu ___ (parler) à ton patron.", "parles"], ["Il faut que nous ___ (finir) ce travail.", "finissions"], ["Il faut qu'il ___ (prendre) ses médicaments.", "prenne"], ["Il faut que vous ___ (être) patients.", "soyez"], ["Il faut que j'___ (aller) à la banque.", "aille"], ["Il faut qu'elles ___ (faire) attention.", "fassent"], ["Il faut que tu ___ (avoir) confiance.", "aies"], ["Il faut que je ___ (pouvoir) te parler.", "puisse"], ["Il faut qu'on ___ (savoir) la vérité.", "sache"], ["Il faut que vous ___ (venir) demain.", "veniez"]]}
]});

U({id: "b1-06", t: "When to use the subjunctive", s: "il faut que, je veux que, je suis content que…",
e: `<p>The subjunctive follows <b>que</b> after expressions of:</p>
<div class="tw"><table class="t"><tr><td><b>necessity</b></td><td>il faut que, il est important / nécessaire que</td></tr><tr><td><b>will, wish</b></td><td>je veux que, je voudrais que, je préfère que, j'aimerais que</td></tr><tr><td><b>emotion</b></td><td>je suis content(e) / triste que, j'ai peur que, c'est dommage que</td></tr><tr><td><b>doubt</b></td><td>je doute que, je ne pense pas que, je ne crois pas que, il est possible que</td></tr></table></div>
<h3>Indicative instead</h3>
<p>After certainty and opinion in the positive: <i>je pense que, je crois que, je suis sûr que, il est évident que</i> — and <b>j'espère que</b>: J'espère que tu <b>vas</b> bien.</p>
<h3>Same subject? Use the infinitive</h3>
<ul class="ex"><li>Je veux <b>partir</b>. <i>I want to leave.</i></li><li>Je veux <b>que tu partes</b>. <i>I want you to leave.</i></li><li>Je suis content <b>d'être</b> là / content <b>que tu sois</b> là.</li></ul>`,
x: [
{k: "mc", q: "Subjunctive or indicative?", i: [
["Je pense qu'il ___ raison.", ["a", "ait"]], ["Je ne pense pas qu'il ___ raison.", ["ait", "a"]], ["J'espère que tu ___ bien.", ["vas", "ailles"]], ["Je veux que tu ___ avec moi.", ["viennes", "viens"]], ["Je suis content que vous ___ là.", ["soyez", "êtes"]], ["Il est sûr qu'elle ___ demain.", ["viendra", "vienne"]], ["C'est dommage qu'il ___.", ["pleuve", "pleut"]], ["Je doute qu'ils ___ à l'heure.", ["soient", "sont"]]]},
{k: "tr", q: "Translate: infinitive or <i>que</i> + subjunctive?", i: [
["I want to leave.", "Je veux partir"], ["I want you to leave. (tu)", "Je veux que tu partes"], ["She is happy to be here.", "Elle est contente d'être ici|Elle est contente d'être là|Elle est heureuse d'être ici|Elle est heureuse d'être là"], ["She is happy that you are here. (tu)", "Elle est contente que tu sois ici|Elle est contente que tu sois là|Elle est heureuse que tu sois ici|Elle est heureuse que tu sois là"]]},
{k: "free", q: "Write to a new flatmate: four house rules with <i>il faut que…, je préfère que…, j'aimerais que…</i>", m: "Bienvenue ! Il faut que tu sortes les poubelles le mardi soir. Je préfère qu'on fasse les courses ensemble le samedi. J'aimerais que tu ne mettes pas la musique trop fort après 22 heures. Et il est important que la cuisine soit propre !"}
]});

U({id: "b1-07", t: "Subjunctive after conjunctions", s: "bien que, pour que, avant que, à condition que",
e: `<div class="tw"><table class="t"><tr><th>+ subjunctive</th><th></th><th>same subject: + infinitive</th></tr>
<tr><td>pour que / afin que</td><td class="tr">so that</td><td>pour / afin de</td></tr>
<tr><td>avant que</td><td class="tr">before</td><td>avant de</td></tr>
<tr><td>sans que</td><td class="tr">without</td><td>sans</td></tr>
<tr><td>à condition que</td><td class="tr">provided that</td><td>à condition de</td></tr>
<tr><td>bien que / quoique</td><td class="tr">although</td><td>—</td></tr>
<tr><td>jusqu'à ce que</td><td class="tr">until</td><td>—</td></tr>
<tr><td>à moins que</td><td class="tr">unless</td><td>à moins de</td></tr></table></div>
<ul class="ex"><li>Je parle lentement <b>pour que</b> tu <span class="hl">comprennes</span>.</li><li>Je relis <b>pour</b> <span class="hl">comprendre</span>. (same subject)</li></ul>
<div class="warn"><b>Indicative</b> after parce que, pendant que, depuis que, alors que, puisque, après que.</div>`,
x: [
{k: "gap", q: "Put the verb in the subjunctive.", i: [
["Je t'explique pour que tu ___ (comprendre).", "comprennes"], ["Bien qu'il ___ (être) malade, il travaille.", "soit"], ["Rentre avant qu'il ___ (faire) nuit.", "fasse"], ["Je viendrai à condition que tu ___ (venir) aussi.", "viennes"], ["Attends ici jusqu'à ce que je ___ (revenir).", "revienne"], ["Il est parti sans que nous le ___ (savoir).", "sachions"]]},
{k: "mc", q: "Choose.", i: [
["J'ai pris un taxi ___ arriver à l'heure.", ["pour", "pour que"]], ["Lave-toi les mains ___ manger.", ["avant de", "avant que"]], ["Il est resté au lit ___ il était malade.", ["parce qu'", "bien qu'"]], ["Je l'aime ___ il ait mauvais caractère.", ["bien qu'", "parce qu'"]], ["Elle est partie ___ dire au revoir.", ["sans", "sans que"]]]}
]});

U({id: "b1-08", t: "Two pronouns together", s: "je le lui donne, il y en a",
e: `<p>When two object pronouns are used, follow this order:</p>
<div class="tw"><table class="t"><tr><td>me / te / se / nous / vous</td><td>→ le / la / les</td><td>→ lui / leur</td><td>→ y</td><td>→ en</td></tr></table></div>
<ul class="ex"><li>Il <b>me le</b> donne. <i>He gives it to me.</i></li><li>Je <b>le lui</b> donne. <i>I give it to him/her.</i></li><li>Je <b>leur en</b> ai parlé. <i>I spoke to them about it.</i></li><li>Il <b>y en</b> a. <i>There is some.</i></li></ul>
<h3>Positive imperative</h3>
<p>Direct before indirect, all after the verb: Donne-<b>le-moi</b> ! Envoie-<b>la-leur</b> ! With en: Donne-<b>m'en</b> !</p>
<div class="warn"><b>Agreement</b> A direct pronoun before avoir still makes the participle agree: Les photos ? Il nous <b>les</b> a montré<b>es</b>.</div>`,
x: [
{k: "tr", q: "Replace both objects with pronouns.", i: [
["Il donne le livre à Marie.", "Il le lui donne"], ["Je te prête ma voiture.", "Je te la prête"], ["Elle envoie les photos à ses parents.", "Elle les leur envoie"], ["Je vais offrir des fleurs à ma mère.", "Je vais lui en offrir"], ["Il y a du pain ?", "Il y en a ?"], ["Je parle de ce problème à mes collègues.", "Je leur en parle"], ["Donne-moi le sel !", "Donne-le-moi"], ["Il nous a montré les photos.", "Il nous les a montrées"]]}
]});

U({id: "b1-09", t: "Dont, ce qui, ce que", s: "of which, whose; what",
e: `<h3>dont = de + noun</h3>
<p>Use <b>dont</b> with verbs and expressions built with <b>de</b>: parler de, avoir besoin de, se souvenir de, avoir peur de, être fier de…</p>
<ul class="ex"><li>C'est le livre <span class="hl">dont</span> je t'ai parlé. <i>(parler de)</i></li><li>Voilà l'outil <span class="hl">dont</span> j'ai besoin. <i>(avoir besoin de)</i></li></ul>
<p>It also means <b>whose</b>: J'ai un ami <b>dont</b> le père est pilote.</p>
<h3>ce qui / ce que / ce dont = what (the thing that)</h3>
<div class="tw"><table class="t"><tr><td><b>ce qui</b> (subject)</td><td><b>Ce qui</b> m'intéresse, c'est l'histoire.</td></tr><tr><td><b>ce que</b> (object)</td><td>Dis-moi <b>ce que</b> tu veux.</td></tr><tr><td><b>ce dont</b> (de)</td><td>C'est <b>ce dont</b> j'ai besoin.</td></tr></table></div>
<div class="tip"><i>tout ce que</i> = everything that: Tout ce qu'il dit est faux.</div>`,
x: [
{k: "gap", q: "Complete with <i>dont, ce qui, ce que (qu')</i> or <i>ce dont</i>.", i: [
["C'est le livre ___ je t'ai parlé.", "dont"], ["Voilà l'outil ___ j'ai besoin.", "dont"], ["J'ai un ami ___ le père est pilote.", "dont"], ["Dis-moi ___ tu veux.", "ce que"], ["___ m'intéresse, c'est l'histoire.", "Ce qui"], ["Je ne comprends pas ___ se passe.", "ce qui"], ["C'est exactement ___ j'avais besoin.", "ce dont"], ["Tout ___ il dit est faux.", "ce qu'"]]},
{k: "mc", q: "<i>Qui, que, dont</i> or <i>où</i>?", i: [
["La ville ___ je suis né est petite.", ["où", "dont", "que"]], ["Le film ___ tout le monde parle est sorti.", ["dont", "que", "qui"]], ["La personne ___ a appelé n'a pas laissé de message.", ["qui", "que", "dont"]], ["Le cadeau ___ tu m'as offert est magnifique.", ["que", "dont", "qui"]], ["C'est un souvenir ___ je suis très fier.", ["dont", "que", "où"]]]}
]});

U({id: "b1-10", t: "Lequel, auquel, duquel", s: "relative pronouns after prepositions",
e: `<p>After a preposition, use <b>lequel</b> for things (it agrees) and usually <b>qui</b> for people.</p>
<div class="tw"><table class="t"><tr><th></th><th>m sg</th><th>f sg</th><th>m pl</th><th>f pl</th></tr>
<tr><td>(avec, pour, sur…)</td><td>lequel</td><td>laquelle</td><td>lesquels</td><td>lesquelles</td></tr>
<tr><td>à +</td><td><b>auquel</b></td><td>à laquelle</td><td><b>auxquels</b></td><td><b>auxquelles</b></td></tr>
<tr><td>(près, à côté…) de +</td><td><b>duquel</b></td><td>de laquelle</td><td><b>desquels</b></td><td><b>desquelles</b></td></tr></table></div>
<ul class="ex"><li>Le stylo <b>avec lequel</b> j'écris. La raison <b>pour laquelle</b> il est parti.</li><li>Le projet <b>auquel</b> je pense. <i>(penser à)</i></li><li>Le parc <b>près duquel</b> j'habite.</li><li>L'amie <b>avec qui</b> je pars. <i>(person)</i></li></ul>
<div class="tip">As a question: <i>Lequel préfères-tu ?</i> = Which one do you prefer?</div>`,
x: [
{k: "gap", q: "Complete.", i: [
["Le stylo avec ___ j'écris est bleu.", "lequel"], ["La table sur ___ tu as mis tes clés est sale.", "laquelle"], ["Les raisons pour ___ il est parti sont claires.", "lesquelles"], ["C'est le projet ___ je pense.", "auquel"], ["La conférence à ___ j'ai assisté était longue.", "laquelle"], ["Le parc près ___ j'habite est immense.", "duquel"], ["Les amis avec ___ je pars sont sympas.", "qui|lesquels"], ["Voici deux robes. ___ préfères-tu ?", "Laquelle"]]}
]});

U({id: "b1-11", t: "Demonstrative pronouns", s: "celui, celle, ceux, celles",
e: `<div class="tw"><table class="t"><tr><th></th><th>sg</th><th>pl</th></tr><tr><td>m</td><td>celui</td><td>ceux</td></tr><tr><td>f</td><td>celle</td><td>celles</td></tr></table></div>
<p>They replace a noun and are always followed by something:</p>
<ul><li><b>-ci / -là</b>: Quel pull ? <b>Celui-ci</b> ou <b>celui-là</b> ?</li><li><b>de</b>: Ce n'est pas ma voiture, c'est <b>celle de</b> mon frère.</li><li><b>qui / que / dont / où</b>: <b>Ceux qui</b> ont fini peuvent partir. La robe ? <b>Celle que</b> je préfère est la rouge.</li></ul>
<div class="warn"><b>Don't confuse</b> <i>celui que</i> (the one that: a specific noun) with <i>ce que</i> (what: an idea).</div>`,
x: [
{k: "gap", q: "Complete with <i>celui, celle, ceux</i> or <i>celles</i>.", i: [
["Quel gâteau veux-tu ? ___-ci ou ___-là ?", "Celui", "celui"], ["Ce n'est pas ma voiture, c'est ___ de mon frère.", "celle"], ["Mes chaussures sont plus confortables que ___ de Julie.", "celles"], ["Les étudiants ? ___ qui ont fini peuvent partir.", "Ceux"], ["Parmi ces robes, ___ que je préfère est la rouge.", "celle"], ["Ce livre-ci est intéressant, mais ___-là est ennuyeux.", "celui"]]}
]});

U({id: "b1-12", t: "Possessive pronouns", s: "le mien, la tienne, les nôtres",
e: `<div class="tw"><table class="t"><tr><th></th><th>m sg</th><th>f sg</th><th>m pl</th><th>f pl</th></tr>
<tr><td>mine</td><td>le mien</td><td>la mienne</td><td>les miens</td><td>les miennes</td></tr>
<tr><td>yours (tu)</td><td>le tien</td><td>la tienne</td><td>les tiens</td><td>les tiennes</td></tr>
<tr><td>his / hers</td><td>le sien</td><td>la sienne</td><td>les siens</td><td>les siennes</td></tr>
<tr><td>ours</td><td>le nôtre</td><td>la nôtre</td><td colspan="2">les nôtres</td></tr>
<tr><td>yours (vous)</td><td>le vôtre</td><td>la vôtre</td><td colspan="2">les vôtres</td></tr>
<tr><td>theirs</td><td>le leur</td><td>la leur</td><td colspan="2">les leurs</td></tr></table></div>
<p>They agree with the <b>thing owned</b>: C'est la voiture de Paul ? Oui, c'est <b>la sienne</b>.</p>
<p>à / de + le, les contract: Je pense <b>au</b> mien. Il parle <b>des</b> siens.</p>
<div class="tip"><i>nôtre, vôtre</i> (pronouns) have a circumflex and an open "o"; <i>notre, votre</i> (adjectives) don't.</div>`,
x: [
{k: "gap", q: "Complete with a possessive pronoun.", i: [
["C'est ton stylo ? – Oui, c'est ___. (mine)", "le mien"], ["Ma voiture est rouge. Et ___ ? (yours, tu)", "la tienne"], ["Leurs enfants sont plus âgés que ___. (ours)", "les nôtres"], ["Ce ne sont pas mes clés, ce sont ___. (hers)", "les siennes"], ["Votre maison est grande ; ___ est petite. (ours)", "la nôtre"], ["J'ai oublié mon parapluie. Tu peux me prêter ___ ? (yours, tu)", "le tien"], ["Nos idées sont différentes des ___. (theirs)", "leurs"]]}
]});

U({id: "b1-13", t: "The gérondif", s: "en parlant, en faisant",
e: `<p><b>en + present participle</b>. Take the <i>nous</i> form, remove <b>-ons</b>, add <b>-ant</b>:</p>
<p>nous parl-ons → <b>en parlant</b> · nous fais-ons → <b>en faisant</b> · nous finiss-ons → <b>en finissant</b></p>
<p>Irregular: être → <b>étant</b>, avoir → <b>ayant</b>, savoir → <b>sachant</b>.</p>
<h3>Uses (same subject in both actions)</h3>
<ul class="ex"><li>at the same time: Il mange <span class="hl">en regardant</span> la télé.</li><li>how / by: C'est <span class="hl">en forgeant</span> qu'on devient forgeron. <i>Practice makes perfect.</i></li><li>condition: <span class="hl">En partant</span> tôt, tu éviteras les bouchons.</li><li>contrast (tout en): Il est sympa, <span class="hl">tout en étant</span> timide.</li></ul>`,
x: [
{k: "gap", q: "Complete with the gérondif.", i: [
["Je chante ___ ___ (prendre) ma douche.", "en", "prenant"], ["Il s'est cassé la jambe ___ ___ (faire) du ski.", "en", "faisant"], ["On apprend ___ ___ (lire).", "en", "lisant"], ["Elle est partie ___ ___ (dire) au revoir.", "en", "disant"], ["___ ___ (finir) plus tôt, tu pourras venir.", "En", "finissant"], ["Il mange ___ ___ (regarder) la télé.", "en", "regardant"], ["Nous avons maigri ___ ___ (manger) moins.", "en", "mangeant"]]},
{k: "tr", q: "Join with a gérondif.", i: [
["Il travaille. Il écoute de la musique.", "Il travaille en écoutant de la musique"], ["Elle a souri. Elle a ouvert la porte.", "Elle a souri en ouvrant la porte|Elle a ouvert la porte en souriant"], ["Je me suis endormi. Je lisais.", "Je me suis endormi en lisant"]]}
]});

U({id: "b1-14", t: "The passive", s: "être + participle (+ par)",
e: `<p><b>être</b> (in any tense) + <b>past participle</b> (which agrees with the subject) + <b>par</b> + agent.</p>
<div class="tw"><table class="t"><tr><td>active</td><td>Picasso <b>a peint</b> ce tableau.</td></tr><tr><td>passive</td><td>Ce tableau <b>a été peint</b> par Picasso.</td></tr></table></div>
<p>The tense is carried by <i>être</i>: est construit (present), a été construit (PC), sera construit (future), était construit (imparfait).</p>
<p>After verbs of feeling or state, use <b>de</b>: Il est aimé <b>de</b> tous. La ville est entourée <b>de</b> montagnes.</p>
<div class="tip">French often prefers <b>on</b> to the passive: <i>On a volé mon sac</i> (My bag was stolen). <i>On parle français ici</i> (French is spoken here).</div>`,
x: [
{k: "tr", q: "Make these sentences passive.", i: [
["Le chat mange la souris.", "La souris est mangée par le chat"], ["Picasso a peint ce tableau.", "Ce tableau a été peint par Picasso"], ["La police arrêtera le voleur.", "Le voleur sera arrêté par la police"], ["Un architecte célèbre construit le musée.", "Le musée est construit par un architecte célèbre"], ["Les élèves ont écrit ces lettres.", "Ces lettres ont été écrites par les élèves"], ["Tout le monde respecte ce professeur.", "Ce professeur est respecté de tout le monde|Ce professeur est respecté par tout le monde"]]},
{k: "tr", q: "Translate with <i>on</i>.", i: [
["My bag was stolen.", "On a volé mon sac"], ["English is spoken here.", "On parle anglais ici|Ici, on parle anglais"], ["We were invited to the wedding.", "On nous a invités au mariage|On nous a invitées au mariage"]]}
]});

U({id: "b1-15", t: "Reported speech (1)", s: "il dit que…, elle demande si…",
e: `<p>When the reporting verb is in the <b>present</b>, the tenses don't change; pronouns and possessives do.</p>
<div class="tw"><table class="t"><tr><th>direct</th><th>reported</th></tr>
<tr><td>statement: « Je suis fatiguée. »</td><td>Elle dit <b>qu'</b>elle est fatiguée.</td></tr>
<tr><td>yes/no question: « Tu viens ? »</td><td>Il demande <b>si</b> je viens.</td></tr>
<tr><td>« Qu'est-ce que tu fais ? »</td><td>Il demande <b>ce que</b> je fais.</td></tr>
<tr><td>« Qu'est-ce qui se passe ? »</td><td>Il demande <b>ce qui</b> se passe.</td></tr>
<tr><td>« Où habites-tu ? »</td><td>Il demande <b>où</b> j'habite. (no inversion)</td></tr>
<tr><td>order: « Ferme la porte ! »</td><td>Elle me dit <b>de</b> fermer la porte.</td></tr></table></div>
<div class="tip">Reporting verbs: dire, demander, répondre, expliquer, ajouter, affirmer, promettre, conseiller.</div>`,
x: [
{k: "tr", q: "Report what they say. Start with the words given.", i: [
["Marie : « Je suis fatiguée. » → Marie dit…", "Marie dit qu'elle est fatiguée"], ["Paul : « Tu viens ? » → Paul me demande…", "Paul me demande si je viens"], ["Léo : « Qu'est-ce que tu fais ? » → Léo me demande…", "Léo me demande ce que je fais"], ["Anne : « Où habites-tu ? » → Anne me demande…", "Anne me demande où j'habite"], ["Ma mère : « Range ta chambre ! » → Ma mère me dit…", "Ma mère me dit de ranger ma chambre"], ["Le guide : « Qu'est-ce qui vous intéresse ? » → Le guide nous demande…", "Le guide nous demande ce qui nous intéresse"]]}
]});

U({id: "b1-16", t: "Reported speech (2)", s: "il a dit qu'il était…: tenses in the past",
e: `<p>When the reporting verb is in the <b>past</b>, the tenses shift back:</p>
<div class="tw"><table class="t"><tr><th>direct</th><th>reported</th></tr>
<tr><td>présent: « Je <b>suis</b> malade. »</td><td>Il a dit qu'il <b>était</b> malade.</td></tr>
<tr><td>passé composé: « J'<b>ai perdu</b> mes clés. »</td><td>Elle a dit qu'elle <b>avait perdu</b> ses clés.</td></tr>
<tr><td>futur: « Je <b>viendrai</b>. »</td><td>Il a dit qu'il <b>viendrait</b>.</td></tr>
<tr><td>aller + inf.: « Je <b>vais partir</b>. »</td><td>Elle a dit qu'elle <b>allait partir</b>.</td></tr>
<tr><td>imparfait, conditionnel</td><td>no change</td></tr></table></div>
<h3>Time words shift too</h3>
<div class="tw"><table class="t"><tr><td>aujourd'hui → ce jour-là</td><td>demain → le lendemain</td></tr><tr><td>hier → la veille</td><td>la semaine prochaine → la semaine suivante</td></tr><tr><td>maintenant → à ce moment-là</td><td>ici → là</td></tr></table></div>`,
x: [
{k: "tr", q: "Report in the past. Start with the words given.", i: [
["« Je suis malade. » → Il a dit…", "Il a dit qu'il était malade"], ["« J'ai perdu mes clés. » → Elle a dit…", "Elle a dit qu'elle avait perdu ses clés"], ["« Nous partirons demain. » → Ils ont dit…", "Ils ont dit qu'ils partiraient le lendemain"], ["« Tu aimes le jazz ? » → Il m'a demandé…", "Il m'a demandé si j'aimais le jazz"], ["« Je vais déménager. » → Elle a annoncé…", "Elle a annoncé qu'elle allait déménager"], ["« Où est la gare ? » → Il a demandé…", "Il a demandé où était la gare|Il a demandé où la gare était"], ["« Appelle-moi ! » → Elle m'a dit…", "Elle m'a dit de l'appeler"]]}
]});

U({id: "b1-17", t: "Verb + à / de + infinitive", s: "apprendre à, arrêter de, espérer…",
e: `<div class="tw"><table class="t"><tr><th>no preposition</th><th>+ à</th><th>+ de</th></tr>
<tr><td>aimer, adorer, préférer, détester<br>vouloir, pouvoir, devoir, savoir<br>aller, venir (come to)<br>espérer, compter, sembler<br>il faut</td><td>apprendre à, commencer à<br>continuer à, réussir à, arriver à<br>chercher à, hésiter à, tenir à<br>s'habituer à, se mettre à<br>aider qqn à, inviter qqn à</td><td>arrêter de, finir de, essayer de<br>décider de, choisir de, oublier de<br>accepter de, refuser de, éviter de<br>rêver de, regretter de, avoir envie de<br>demander / dire / conseiller à qqn de</td></tr></table></div>
<ul class="ex"><li>J'<b>espère</b> venir. J'<b>apprends à</b> nager. J'ai <b>arrêté de</b> fumer.</li><li>Je lui ai <b>demandé de</b> venir. Il m'a <b>aidé à</b> déménager.</li></ul>
<div class="tip">Learn each new verb with its preposition, the way you learn a noun with its article.</div>`,
x: [
{k: "mc", q: "<i>À</i>, <i>de</i> or nothing (—)?", i: [
["J'apprends ___ nager.", ["à", "de", "—"]], ["Il a arrêté ___ fumer.", ["de", "à", "—"]], ["Nous espérons ___ venir.", ["—", "de", "à"]], ["Elle a réussi ___ trouver un appartement.", ["à", "de", "—"]], ["N'oublie pas ___ acheter du pain.", ["d'", "à", "—"]], ["J'ai décidé ___ partir.", ["de", "à", "—"]], ["Tu sais ___ conduire ?", ["—", "à", "de"]], ["Il commence ___ pleuvoir.", ["à", "de", "—"]], ["Je t'ai demandé ___ venir.", ["de", "à", "—"]], ["Elle m'a aidé ___ déménager.", ["à", "de", "—"]], ["Ils ont refusé ___ payer.", ["de", "à", "—"]], ["Je préfère ___ rester ici.", ["—", "de", "à"]]]}
]});

U({id: "b1-18", t: "Cause and consequence", s: "parce que, puisque, grâce à, donc, si bien que",
e: `<h3>Cause</h3>
<div class="tw"><table class="t"><tr><td><b>parce que</b> + clause</td><td>the usual answer to <i>pourquoi</i></td></tr><tr><td><b>car</b> + clause</td><td>written; never at the start</td></tr><tr><td><b>comme</b> + clause</td><td>at the start of the sentence</td></tr><tr><td><b>puisque</b> + clause</td><td>a cause both people know</td></tr><tr><td><b>grâce à</b> + noun</td><td>positive result (thanks to)</td></tr><tr><td><b>à cause de</b> + noun</td><td>negative result (because of)</td></tr></table></div>
<h3>Consequence</h3>
<div class="tw"><table class="t"><tr><td><b>donc, alors</b></td><td>so</td></tr><tr><td><b>c'est pourquoi, par conséquent</b></td><td>that's why, consequently</td></tr><tr><td><b>si bien que</b></td><td>so that (result)</td></tr><tr><td><b>tellement / si</b> + adj. + <b>que</b></td><td>so … that: Il était <b>si</b> fatigué <b>qu'</b>il s'est endormi.</td></tr></table></div>`,
x: [
{k: "mc", q: "Choose the connector.", i: [
["Je suis resté chez moi ___ j'étais malade.", ["parce que", "donc", "grâce à"]], ["___ tu es là, aide-moi !", ["Puisque", "Donc", "À cause de"]], ["Le match a été annulé ___ la pluie.", ["à cause de", "grâce à", "parce que"]], ["J'ai réussi ___ tes conseils.", ["grâce à", "à cause de", "car"]], ["Il pleuvait, ___ nous sommes restés à la maison.", ["alors", "parce que", "comme"]], ["___ il faisait beau, on a mangé dehors.", ["Comme", "Donc", "Car"]], ["Il était ___ fatigué qu'il s'est endormi.", ["tellement", "donc", "alors"]], ["Le train était en retard ; ___, j'ai raté mon rendez-vous.", ["par conséquent", "car", "puisque"]]]}
]});

U({id: "b1-19", t: "Contrast and concession", s: "pourtant, alors que, bien que, malgré, même si",
e: `<div class="tw"><table class="t"><tr><td><b>mais</b></td><td>but</td></tr><tr><td><b>pourtant, cependant, toutefois</b></td><td>yet, however</td></tr><tr><td><b>par contre, en revanche</b></td><td>on the other hand</td></tr><tr><td><b>alors que, tandis que</b> + indicative</td><td>whereas</td></tr><tr><td><b>même si</b> + indicative</td><td>even if</td></tr><tr><td><b>bien que</b> + <b>subjunctive</b></td><td>although</td></tr><tr><td><b>malgré</b> + noun</td><td>despite</td></tr><tr><td><b>au lieu de</b> + infinitive</td><td>instead of</td></tr></table></div>
<ul class="ex"><li><b>Bien qu'</b>il <span class="hl">pleuve</span>, on sort. = <b>Même s'</b>il <span class="hl">pleut</span>, on sort. = <b>Malgré</b> la pluie, on sort.</li></ul>`,
x: [
{k: "mc", q: "Choose.", i: [
["Il est riche, ___ il n'est pas heureux.", ["mais", "malgré", "bien que"]], ["___ la pluie, on est sortis.", ["Malgré", "Bien que", "Même si"]], ["___ il pleuve, on sort.", ["Bien qu'", "Malgré", "Même s'"]], ["___ il pleut, on sort.", ["Même s'", "Bien qu'", "Malgré"]], ["Moi, j'adore le froid, ___ ma sœur le déteste.", ["alors que", "malgré", "bien que"]], ["Il a beaucoup travaillé ; ___, il a raté l'examen.", ["pourtant", "donc", "car"]], ["___ regarder la télé, lis un livre !", ["Au lieu de", "Malgré", "Alors que"]]]},
{k: "free", q: "City or countryside? Write five sentences weighing both, using at least three connectors from Units on cause and contrast.", m: "J'habite en ville parce que c'est pratique pour le travail. Pourtant, je rêve souvent de la campagne. En ville, il y a beaucoup de choses à faire, alors qu'à la campagne, c'est plus calme. Bien que les loyers soient chers ici, je ne veux pas déménager. Grâce aux transports, je peux aller partout sans voiture."}
]});

U({id: "b1-20", t: "Indefinite words", s: "quelqu'un, quelque chose, chacun, aucun, plusieurs",
e: `<div class="tw"><table class="t"><tr><td>quelqu'un ↔ personne</td><td>someone ↔ no one</td></tr><tr><td>quelque chose ↔ rien</td><td>something ↔ nothing</td></tr><tr><td>quelque part ↔ nulle part</td><td>somewhere ↔ nowhere</td></tr><tr><td><b>chaque</b> + noun · <b>chacun(e)</b> alone</td><td>each · each one</td></tr><tr><td><b>aucun(e)</b>… ne</td><td>none, not a single</td></tr><tr><td>quelques · plusieurs · certain(e)s</td><td>a few · several · some</td></tr><tr><td>n'importe qui / quoi / où / quand</td><td>anyone / anything / anywhere / any time</td></tr></table></div>
<div class="warn"><b>+ adjective</b> Use <b>de</b> + masculine adjective: quelque chose <b>de</b> bon, rien <b>d'</b>intéressant, quelqu'un <b>de</b> sympa.</div>`,
x: [
{k: "gap", q: "Complete.", i: [
["Il y a ___ à la porte. (someone)", "quelqu'un"], ["Je voudrais ___ de chaud. (something)", "quelque chose"], ["Je n'ai ___ idée. (no)", "aucune"], ["___ élève a un livre. (each)", "Chaque"], ["Les enfants ont ___ un cadeau. (each one)", "chacun"], ["J'ai lu ___ livres de cet auteur. (several)", "plusieurs"], ["Je ne trouve mes lunettes ___. (nowhere)", "nulle part"], ["Ne dis pas ___ ! (just anything)", "n'importe quoi"], ["Il n'y a ___ d'intéressant à la télé. (nothing)", "rien"], ["___ de mes amis parlent espagnol. (some)", "Certains|Quelques-uns"]]}
]});
}

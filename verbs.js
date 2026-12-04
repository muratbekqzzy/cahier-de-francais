{
const P = ["je", "tu", "il", "nous", "vous", "ils"];
const vowel = s => /^[aeiouyéèêâîôûh]/i.test(s);
const subj = (i, f) => (i === 0 ? (vowel(f) ? "que j'" : "que je ") : i === 2 ? "qu'il " : i === 5 ? "qu'ils " : "que " + P[i] + " ") + f;
const pro = (i, f) => (i === 0 && vowel(f) ? "j'" : P[i] + " ") + f;
const IMP = ["ais", "ais", "ait", "ions", "iez", "aient"], FUT = ["ai", "as", "a", "ons", "ez", "ont"];
const AV = ["ai", "as", "a", "avons", "avez", "ont"], ET = ["suis", "es", "est", "sommes", "êtes", "sont"], AG = ["(e)", "(e)", "(e)", "(e)s", "(e)(s)", "(e)s"];
const V = (v, en, pres, aux, pp, impStem, futStem, sub) => ({v, en, f: [
  pres.map((f, i) => pro(i, f)),
  (aux === "être" ? ET.map((a, i) => pro(i, a + " " + pp + AG[i])) : AV.map((a, i) => pro(i, a + " " + pp))),
  IMP.map((e, i) => pro(i, impStem + e)),
  FUT.map((e, i) => pro(i, futStem + e)),
  IMP.map((e, i) => pro(i, futStem + e)),
  sub.map((f, i) => subj(i, f))
]});
window.VERBS = [
V("être", "to be", ["suis", "es", "est", "sommes", "êtes", "sont"], "avoir", "été", "ét", "ser", ["sois", "sois", "soit", "soyons", "soyez", "soient"]),
V("avoir", "to have", ["ai", "as", "a", "avons", "avez", "ont"], "avoir", "eu", "av", "aur", ["aie", "aies", "ait", "ayons", "ayez", "aient"]),
V("aller", "to go", ["vais", "vas", "va", "allons", "allez", "vont"], "être", "allé", "all", "ir", ["aille", "ailles", "aille", "allions", "alliez", "aillent"]),
V("faire", "to do, to make", ["fais", "fais", "fait", "faisons", "faites", "font"], "avoir", "fait", "fais", "fer", ["fasse", "fasses", "fasse", "fassions", "fassiez", "fassent"]),
V("parler", "to speak (model -er verb)", ["parle", "parles", "parle", "parlons", "parlez", "parlent"], "avoir", "parlé", "parl", "parler", ["parle", "parles", "parle", "parlions", "parliez", "parlent"]),
V("finir", "to finish (model -ir verb)", ["finis", "finis", "finit", "finissons", "finissez", "finissent"], "avoir", "fini", "finiss", "finir", ["finisse", "finisses", "finisse", "finissions", "finissiez", "finissent"]),
V("vendre", "to sell (model -re verb)", ["vends", "vends", "vend", "vendons", "vendez", "vendent"], "avoir", "vendu", "vend", "vendr", ["vende", "vendes", "vende", "vendions", "vendiez", "vendent"]),
V("prendre", "to take", ["prends", "prends", "prend", "prenons", "prenez", "prennent"], "avoir", "pris", "pren", "prendr", ["prenne", "prennes", "prenne", "prenions", "preniez", "prennent"]),
V("venir", "to come", ["viens", "viens", "vient", "venons", "venez", "viennent"], "être", "venu", "ven", "viendr", ["vienne", "viennes", "vienne", "venions", "veniez", "viennent"]),
V("pouvoir", "can, to be able to", ["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"], "avoir", "pu", "pouv", "pourr", ["puisse", "puisses", "puisse", "puissions", "puissiez", "puissent"]),
V("vouloir", "to want", ["veux", "veux", "veut", "voulons", "voulez", "veulent"], "avoir", "voulu", "voul", "voudr", ["veuille", "veuilles", "veuille", "voulions", "vouliez", "veuillent"]),
V("devoir", "must, to have to", ["dois", "dois", "doit", "devons", "devez", "doivent"], "avoir", "dû", "dev", "devr", ["doive", "doives", "doive", "devions", "deviez", "doivent"]),
V("savoir", "to know (a fact, how to)", ["sais", "sais", "sait", "savons", "savez", "savent"], "avoir", "su", "sav", "saur", ["sache", "saches", "sache", "sachions", "sachiez", "sachent"]),
V("dire", "to say, to tell", ["dis", "dis", "dit", "disons", "dites", "disent"], "avoir", "dit", "dis", "dir", ["dise", "dises", "dise", "disions", "disiez", "disent"]),
V("voir", "to see", ["vois", "vois", "voit", "voyons", "voyez", "voient"], "avoir", "vu", "voy", "verr", ["voie", "voies", "voie", "voyions", "voyiez", "voient"]),
V("mettre", "to put, to put on", ["mets", "mets", "met", "mettons", "mettez", "mettent"], "avoir", "mis", "mett", "mettr", ["mette", "mettes", "mette", "mettions", "mettiez", "mettent"])
];
/* reflexive model, written out */
window.VERBS.push({v: "se lever", en: "to get up (model reflexive verb)", f: [
["je me lève", "tu te lèves", "il se lève", "nous nous levons", "vous vous levez", "ils se lèvent"],
["je me suis levé(e)", "tu t'es levé(e)", "il s'est levé · elle s'est levée", "nous nous sommes levé(e)s", "vous vous êtes levé(e)(s)", "ils se sont levés · elles se sont levées"],
["je me levais", "tu te levais", "il se levait", "nous nous levions", "vous vous leviez", "ils se levaient"],
["je me lèverai", "tu te lèveras", "il se lèvera", "nous nous lèverons", "vous vous lèverez", "ils se lèveront"],
["je me lèverais", "tu te lèverais", "il se lèverait", "nous nous lèverions", "vous vous lèveriez", "ils se lèveraient"],
["que je me lève", "que tu te lèves", "qu'il se lève", "que nous nous levions", "que vous vous leviez", "qu'ils se lèvent"]]});
}

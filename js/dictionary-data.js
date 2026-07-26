/* dictionary-data.js
   بيانات تجريبية محلية (Offline-Demo-Daten).
   كل كلمة تحتوي على تعريف مختلف حسب المستوى المختار،
   بالإضافة إلى أمثلة، مرادفات، أضداد، ونوع الكلمة.
   هذه البيانات تُستخدم عندما لا يوجد مفتاح API مفعّل من الإعدادات،
   أو كنسخة احتياطية إن فشل الاتصال بالخدمة الذكية. */

const DEMO_DICTIONARY = {
  "arbeit": {
    word: "Arbeit",
    article: "die",
    plural: "Arbeiten",
    type: "Substantiv, feminin",
    ipa: "[ˈaʁbaɪt]",
    levels: {
      a1: "Arbeit ist das, was man macht, um Geld zu verdienen. Man geht morgens zur Arbeit und kommt abends nach Hause.",
      b1: "Die Arbeit bezeichnet eine Tätigkeit, die eine Person regelmäßig ausübt, meist gegen Bezahlung, um ihren Lebensunterhalt zu sichern.",
      c1: "Arbeit umfasst jede zielgerichtete körperliche oder geistige Tätigkeit, die zur Erreichung eines wirtschaftlichen, sozialen oder persönlichen Zwecks ausgeübt wird und in modernen Gesellschaften häufig institutionell organisiert ist.",
      kids: "Arbeit ist das, was Mama und Papa jeden Tag machen, damit wir Essen und Spielzeug kaufen können!",
      students: "Im Deutschunterricht: 'Arbeit' ist ein Nomen (die Arbeit, Plural: die Arbeiten). Merke: nach 'zur' benutzt man den Dativ → 'zur Arbeit gehen'.",
      fach: "Wirtschaft/Recht: 'Arbeit' im rechtlichen Sinn bezeichnet die im Arbeitsvertrag geregelte, weisungsgebundene Tätigkeit eines Arbeitnehmers gegenüber einem Arbeitgeber (§ 611a BGB)."
    },
    synonyms: ["Beschäftigung", "Tätigkeit", "Job", "Beruf", "Erwerbstätigkeit"],
    antonyms: ["Freizeit", "Ruhe", "Arbeitslosigkeit"],
    examples: [
      { de: "Ich gehe jeden Tag zur Arbeit.", ar: "أذهب إلى العمل كل يوم." },
      { de: "Mir gefällt meine Arbeit sehr.", ar: "أنا أحب عملي كثيراً." },
      { de: "Die harte Arbeit zahlt sich immer aus.", ar: "العمل الشاق يؤتي ثماره دائماً." },
      { de: "Sie ist auf der Suche nach einer neuen Arbeit.", ar: "هي تبحث عن عمل جديد." }
    ]
  },
  "buch": {
    word: "Buch",
    article: "das",
    plural: "Bücher",
    type: "Substantiv, neutrum",
    ipa: "[buːx]",
    levels: {
      a1: "Ein Buch hat viele Seiten mit Wörtern oder Bildern. Man liest ein Buch.",
      b1: "Ein Buch ist eine Sammlung bedruckter oder beschriebener Seiten, die zusammengebunden sind und meist einen Text zu einem bestimmten Thema enthalten.",
      c1: "Als Buch bezeichnet man ein gebundenes Druckwerk, das als Trägermedium für literarische, wissenschaftliche oder sachliche Inhalte dient und in Kapitel oder Abschnitte gegliedert sein kann.",
      kids: "Ein Buch ist wie eine Schatzkiste voller Geschichten! Du schlägst es auf und liest, was darin passiert.",
      students: "Grammatik: 'das Buch' ist ein Neutrum. Plural unregelmäßig: 'die Bücher' (Umlaut!). Wichtig für Prüfungen.",
      fach: "Bibliothekswissenschaft: Ein Buch wird nach ISBN katalogisiert und je nach Einband als Hardcover oder Taschenbuch klassifiziert."
    },
    synonyms: ["Werk", "Band", "Schrift", "Lektüre"],
    antonyms: [],
    examples: [
      { de: "Ich lese jeden Abend ein Buch.", ar: "أقرأ كتاباً كل مساء." },
      { de: "Dieses Buch ist sehr interessant.", ar: "هذا الكتاب مثير جداً للاهتمام." },
      { de: "Hast du das Buch schon zurückgegeben?", ar: "هل أعدت الكتاب بالفعل؟" }
    ]
  },
  "gehen": {
    word: "gehen",
    article: "",
    plural: "",
    type: "Verb, unregelmäßig (ist gegangen)",
    ipa: "[ˈɡeːən]",
    levels: {
      a1: "Gehen bedeutet, sich mit den Füßen von einem Ort zu einem anderen zu bewegen.",
      b1: "Gehen ist die Fortbewegung zu Fuß; das Verb wird auch übertragen benutzt, z. B. für den Zustand einer Sache ('Wie geht es dir?').",
      c1: "Das Verb 'gehen' bezeichnet primär die schrittweise Fortbewegung zu Fuß, wird jedoch in zahlreichen idiomatischen und übertragenen Bedeutungen verwendet, etwa zur Beschreibung von Zuständen, Vorgängen oder Möglichkeiten.",
      kids: "Gehen heißt: Ein Fuß nach dem anderen — so laufen wir zur Schule oder zum Spielplatz!",
      students: "Konjugation: ich gehe, du gehst, er/sie/es geht, wir gehen, ihr geht, sie gehen. Perfekt: ist gegangen (mit 'sein').",
      fach: "Linguistik: 'gehen' ist ein starkes Verb mit Ablautreihe (gehen – ging – gegangen) und bildet das Perfekt mit dem Hilfsverb 'sein', da es eine Ortsveränderung ausdrückt."
    },
    synonyms: ["laufen", "spazieren", "sich bewegen", "schreiten"],
    antonyms: ["stehen", "bleiben", "fahren"],
    examples: [
      { de: "Ich würde zur Schule gehen.", ar: "سأذهب إلى المدرسة." },
      { de: "Wir gehen heute Abend ins Kino.", ar: "سنذهب الليلة إلى السينما." },
      { de: "Wie geht es dir heute?", ar: "كيف حالك اليوم؟" }
    ]
  },
  "freund": {
    word: "Freund",
    article: "der",
    plural: "Freunde",
    type: "Substantiv, maskulin",
    ipa: "[fʁɔɪnt]",
    levels: {
      a1: "Ein Freund ist eine Person, die man sehr gern hat und mit der man viel Zeit verbringt.",
      b1: "Ein Freund ist eine Person, zu der man eine enge, vertrauensvolle und meist langjährige Beziehung hat, die nicht auf Verwandtschaft beruht.",
      c1: "Der Begriff 'Freund' bezeichnet eine zwischenmenschliche Beziehung, die durch gegenseitiges Vertrauen, emotionale Nähe und freiwillige Verbundenheit gekennzeichnet ist, ohne dass familiäre oder romantische Bindungen vorausgesetzt werden.",
      kids: "Ein Freund ist jemand, mit dem du gerne spielst und lachst und dem du deine Geheimnisse erzählst.",
      students: "Achtung: 'der Freund' kann auch 'fester Freund' (Beziehung) bedeuten — Kontext beachten!",
      fach: "Soziologie: Freundschaft wird als informelle, nicht-institutionalisierte Sozialbeziehung definiert, die auf Reziprozität und emotionaler Bindung basiert."
    },
    synonyms: ["Kumpel", "Kamerad", "Gefährte"],
    antonyms: ["Feind", "Fremder"],
    examples: [
      { de: "Er ist mein bester Freund.", ar: "هو أعز أصدقائي." },
      { de: "Ich treffe heute meine Freunde.", ar: "سألتقي بأصدقائي اليوم." }
    ]
  },
  "schule": {
    word: "Schule",
    article: "die",
    plural: "Schulen",
    type: "Substantiv, feminin",
    ipa: "[ˈʃuːlə]",
    levels: {
      a1: "Die Schule ist ein Ort, an dem Kinder lernen. Sie gehen jeden Tag dorthin.",
      b1: "Die Schule ist eine Bildungseinrichtung, in der Schülerinnen und Schüler von Lehrkräften systematisch unterrichtet werden.",
      c1: "Als Schule bezeichnet man eine institutionalisierte Bildungseinrichtung, deren Aufgabe die planmäßige Vermittlung von Wissen, Fertigkeiten und Werten im Rahmen eines staatlich geregelten Curriculums ist.",
      kids: "Die Schule ist der Ort, wo du lesen, schreiben und rechnen lernst und neue Freunde findest.",
      students: "Wortfeld: die Grundschule, die weiterführende Schule, die Berufsschule — wichtig für den Wortschatz zum Thema Bildung.",
      fach: "Bildungswissenschaft: Schulen werden nach Schulform (Grundschule, Gymnasium, Realschule usw.) und Trägerschaft (öffentlich/privat) klassifiziert."
    },
    synonyms: ["Bildungseinrichtung", "Lehranstalt"],
    antonyms: [],
    examples: [
      { de: "Ich gehe für dich zur Schule.", ar: "سأذهب من أجلك إلى المدرسة." },
      { de: "Die Schule beginnt um acht Uhr.", ar: "تبدأ المدرسة الساعة الثامنة." }
    ]
  }
};

/* أسماء المستويات المعروضة في الواجهة */
const LEVELS = [
  { id: "a1",       label: "مبتدئ",     sub: "A1–A2" },
  { id: "b1",        label: "متوسط",     sub: "B1–B2" },
  { id: "c1",        label: "متقدم",     sub: "C1–C2" },
  { id: "kids",      label: "أطفال",     sub: "Kinder" },
  { id: "students",  label: "طلاب",      sub: "Schule" },
  { id: "fach",      label: "متخصصون",   sub: "Fachbereich" }
];

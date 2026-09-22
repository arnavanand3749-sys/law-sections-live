const LEGAL_KNOWLEDGE_BASE = [
  {
    section: "Section 302 IPC",
    title: "Punishment for Murder",
    problems: [
      "someone killed a person",
      "intentional killing",
      "murder happened in my family",
      "planned killing"
    ],
    keywords: ["murder","killed","killing","death","homicide","intentional","dead","life","died","slain"],
    solution: "File an FIR immediately at the nearest Police Station under Section 302 IPC. Punishment is death penalty or life imprisonment.",
    link: "section 302.html"
  },
  {
    section: "Section 307 IPC",
    title: "Attempt to Murder",
    problems: [
      "someone tried to kill me",
      "life threatening physical attack",
      "attacked with weapon",
      "stabbed but survived",
      "shot at me but missed"
    ],
    keywords: ["attempt","kill","tried","attack","attacked","life","threat","stabbed","shot","weapon","knife","gun","survive","survived","threatened","dangerous","assault","injure"],
    solution: "File an urgent FIR under Section 307 IPC for Attempt to Murder. Punishable up to 10 years to life imprisonment.",
    link: "section 307.html"
  },
  {
    section: "Section 376 IPC",
    title: "Punishment for Rape",
    problems: [
      "sexual assault happened",
      "raped a woman",
      "forced sexual intercourse",
      "molestation and rape"
    ],
    keywords: ["rape","raped","sexual","assault","molest","molestation","consent","forced","intercourse","victim","woman","girl","minor","abuse","abused"],
    solution: "Call Women Helpline 1091 or Police 100 immediately. File FIR under Section 376 IPC. Minimum 10 years rigorous imprisonment up to life.",
    link: "section 376.html"
  },
  {
    section: "Section 304B IPC",
    title: "Dowry Death",
    problems: [
      "husband and in-laws demanding dowry",
      "torture for money or gold after marriage",
      "dowry harassment",
      "wife died because of dowry demand",
      "demanding dowry after marriage"
    ],
    keywords: ["dowry","husband","inlaws","in-laws","torture","marriage","harassment","demand","gold","bride","married","harass","cruelty","death","burn","burns"],
    solution: "File a complaint under Section 498A/304B IPC. Contact National Women Helpline 1091. Minimum 7 years imprisonment for dowry death.",
    link: "section 304b.html"
  },
  {
    section: "Section 420 IPC",
    title: "Cheating & Fraud",
    problems: [
      "someone cheated me online",
      "stole money by fraud",
      "fake investment scheme",
      "cyber crime online scam",
      "deceived into giving money",
      "fake job offer scam",
      "online shopping fraud"
    ],
    keywords: ["cheat","cheated","cheating","fraud","scam","scammed","money","fake","deceive","deceived","property","online","cyber","bank","card","upi","payment","investment","loan","swindle","trick","duped"],
    solution: "File an FIR at Police Station or register at cybercrime.gov.in (Helpline: 1930). Section 420 carries up to 7 years imprisonment.",
    link: "section 420.html"
  },
  {
    section: "Section 379 IPC",
    title: "Theft",
    problems: [
      "someone stole my phone",
      "stolen car bike belongings",
      "someone stole my property",
      "pickpocket stole wallet",
      "house robbery theft"
    ],
    keywords: ["theft","stolen","stole","thief","mobile","phone","bike","car","property","robbed","robbery","pickpocket","wallet","laptop","bag","burglar","burglary","broke","house"],
    solution: "Lodge an e-FIR or Police Report immediately. Section 379 IPC carries up to 3 years imprisonment for theft.",
    link: "section 379.html"
  },
  {
    section: "Section 125 CrPC",
    title: "Maintenance for Wife, Children & Parents",
    problems: [
      "husband not giving monthly expenses",
      "deserted wife seeking maintenance",
      "financial support after separation",
      "elderly parents neglected by children",
      "husband not giving maintenance",
      "no money after divorce"
    ],
    keywords: ["husband","maintenance","wife","child","children","parents","elderly","neglect","neglected","money","monthly","support","allowance","divorce","separation","alimony","expenses","family","deserted","abandoned"],
    solution: "File a Maintenance Petition in Family Court under CrPC Section 125 to claim monthly maintenance allowance for wife, children, or parents.",
    link: "CRPC 125.html"
  }
];
const STOP_WORDS = new Set([
  "a","an","the","and","or","but","if","because","as","what","which",
  "this","that","these","those","then","just","so","than","such","both",
  "about","against","between","into","through","during","before","after",
  "to","from","up","down","in","out","on","off","over","under","again",
  "further","here","there","when","where","why","how","all","any","each",
  "few","more","most","other","some","no","nor","not","only","own","same",
  "too","very","can","will","should","now","my","me","i","someone","is",
  "was","are","were","be","been","being","have","has","had","do","does",
  "did","getting","got","give","giving","want","help","please","issue",
  "problem","need","know","tell","find","looking","for","it","its","of",
  "with","at","by","we","you","your","he","she","they","them","his","her"
]);
export { LEGAL_KNOWLEDGE_BASE, STOP_WORDS };

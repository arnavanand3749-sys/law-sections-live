export const sections = [
  {
    slug: 'ipc-302',
    section: 'Section 302',
    act: 'IPC',
    title: 'Punishment for Murder',
    subtitle: 'Punishment for murder',
    tags: ['criminal law', 'murder'],
    dotColor: '',
    subtitleColor: '',
    plainEnglish: 'In simple terms: if a person intentionally kills another person, they face either the death penalty or life imprisonment, plus a possible fine.\n\nMurder is technically defined in Section 300 IPC. A killing is considered murder when:\n- There is a clear intention to cause death.\n- There is an intention to cause serious bodily harm that is sufficient to cause death in the ordinary course of nature.\n- The act is done with knowledge that it is so imminently dangerous that it will typically result in death (e.g., firing a loaded cannon into a crowd).',
    statutoryText: '"Whoever commits murder shall be punished with death or imprisonment for life, and shall also be liable to fine."',
    officialSourceUrl: 'https://www.indiacode.nic.in/repealedfileopen?rfilename=A1860-45.pdf',
    sourceColor: '',
    explainBoxBorder: '',
    strongTextColor: '',
    readLinkColor: '',
    detailContent: {
      punishment: [
        { label: 'Maximum', value: 'Death Penalty', description: '"Rarest of Rare"' },
        { label: 'Common', value: 'Life Imprisonment', description: 'Natural Life' },
        { label: 'Additional', value: 'Fine', description: 'Monetary Penalty' }
      ],
      keyFacts: [
        { label: 'Nature of Offence', value: 'Cognizable, Non-bailable, Non-compoundable' },
        { label: 'Trial Court', value: 'Court of Session' },
        { label: 'Relevant Sections', value: 'Section 300 (Definition), Section 302 (Punishment)' }
      ],
      comparison: {
        title: 'Difference: Section 302 vs 304',
        text: 'Section 302 covers murder (premeditated or with clear intent). Section 304 covers "Culpable Homicide not amounting to murder".',
        headers: [],
        rows: []
      },
      examples: [
        { title: 'Murder (Sec 302)', description: 'A buys a knife, waits for B, and stabs B with intent to kill.' },
        { title: 'Culpable Homicide (Sec 304)', description: 'A and B fight at a bar. A pushes B; B falls, hits his head, and dies. (No premeditation).' }
      ],
      landmarks: [
        { name: 'Bachan Singh v. State of Punjab (1980)', description: 'Established the "rarest of rare" doctrine for awarding the death penalty.' },
        { name: 'Machhi Singh v. State of Punjab (1983)', description: 'Clarified the specific factors judges must look at before awarding capital punishment.' },
        { name: 'K.M. Nanavati v. State of Maharashtra (1962)', description: 'A famous case discussing "Grave and Sudden Provocation" (Murder vs Culpable Homicide).' }
      ],
      faqs: [
        { question: 'What is the punishment under Section 302 IPC?', answer: 'Death or imprisonment for life, and the offender is also liable to pay a fine.' },
        { question: 'Is Section 302 a bailable offence?', answer: 'No. It is non-bailable. Getting bail is extremely difficult and usually only considered by higher courts under special circumstances.' },
        { question: 'When is the death penalty awarded?', answer: 'Only in the "rarest of rare" cases—where the crime is exceptionally heinous, brutal, or shocks the collective conscience of society.' }
      ]
    }
  },
  {
    slug: 'ipc-307',
    section: 'Section 307',
    act: 'IPC',
    title: 'Attempt to Murder',
    subtitle: 'Attempt to Murder',
    tags: ['criminal law', 'attempt'],
    dotColor: '',
    subtitleColor: '',
    plainEnglish: 'Section 307 punishes the attempt to commit murder. Even if the victim survives, the act of trying to kill them is a serious offence. It applies when:\n- There is an act done with the intention to cause death.\n- The act is done with knowledge that it is likely to cause death.\n- The act goes beyond mere preparation and is a direct step towards execution.',
    statutoryText: '"Whoever does any act with such intention or knowledge, and under such circumstances that, if he by that act caused death, he would be guilty of murder..."',
    officialSourceUrl: '',
    sourceColor: '',
    explainBoxBorder: '',
    strongTextColor: '',
    readLinkColor: '',
    detailContent: {
      punishment: [
        { label: 'Imprisonment', value: 'Imprisonment for Life', description: 'or Imprisonment up to 10 years' },
        { label: 'Additional', value: 'Fine', description: 'In either case, the offender may also be liable to a fine.' },
        { label: 'Note', value: 'Hurt Caused', description: 'If hurt is caused to the victim during the attempt, the punishment can be more severe (up to life imprisonment).' }
      ],
      keyFacts: [
        { label: 'Nature of Offence', value: 'Cognizable, Non-bailable (Serious offence)' },
        { label: 'Trial Court', value: 'Court of Session' },
        { label: 'Relevant Sections', value: 'Sec 307 (Attempt), Sec 300 (Murder definition), Sec 302 (Murder punishment)' }
      ],
      comparison: {
        title: 'Difference: Section 307 vs Section 302',
        text: 'Section 302 punishes completed murder (where death has actually occurred). Section 307 punishes the attempt to commit murder (where the victim survives). The key difference is the result of the act, but the intention to kill must be present in both.',
        headers: [],
        rows: []
      },
      examples: [
        { title: 'Attempt to Murder', description: 'A fires a gun at B intending to kill him. The bullet misses or only grazes B\'s arm. B survives. Since the intent was to kill and the act was done, Section 307 applies.' },
        { title: 'Grievous Hurt vs Attempt', description: 'A hits B on the legs with a stick to break his bones but does not intend to kill him. This is likely Grievous Hurt (Sec 325/326), not Attempt to Murder (Sec 307), because the intention to cause death is missing.' }
      ],
      landmarks: [
        { name: 'State of Maharashtra v. Mayer Hans George', description: 'A key case discussing the distinction between "preparation" (planning) and "attempt" (execution).' },
        { name: 'Gian Singh v. State of Punjab', description: 'Considered the importance of mens rea (guilty intention) regarding the nature of injuries in attempt cases.' },
        { name: 'Virsa Singh v. State of Punjab', description: 'While primarily a murder case, it is crucial for understanding how courts determine "intention" based on the weapon used and injury caused.' }
      ],
      faqs: [
        { question: 'What is the punishment for attempt to murder?', answer: 'Imprisonment for life, or imprisonment up to 10 years, plus a fine.' },
        { question: 'Is attempt to murder bailable?', answer: 'Generally, no. It is a non-bailable offence. Bail depends entirely on the court\'s discretion and the facts of the case.' },
        { question: 'How is it different from causing grievous hurt?', answer: 'The main difference is intention. Section 307 requires an "intention to cause death." Grievous hurt (Sec 320/326) involves serious injury but without the specific intent to kill.' }
      ]
    }
  },
  {
    slug: 'ipc-376',
    section: 'Section 376',
    act: 'IPC',
    title: 'Punishment for Rape',
    subtitle: 'Punishment for Rape',
    tags: ['offences against women', 'rape'],
    dotColor: '',
    subtitleColor: '',
    plainEnglish: 'Section 376 prescribes the punishment for the offence of rape, as defined in Section 375 IPC. The law has been significantly tightened by amendments, particularly the 2013 and 2018 Criminal Law Amendment Acts.\n\nThe core legal requirement is lack of free and voluntary consent for the sexual act. Consent obtained by fear, fraud, or abuse of authority is not valid.',
    statutoryText: '"The core legal requirement is lack of free and voluntary consent for the sexual act. Consent obtained by fear, fraud, or abuse of authority is not valid."',
    officialSourceUrl: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?page-token=c94b809ab7bf&page-token-value=9c6946ad68815b43c01e2f75dfee0276&nccharset=3BB5E9DB&query=376%3APunishment+for+rape.&btngo=&searchradio=section#collapse46152',
    sourceColor: '',
    explainBoxBorder: '',
    strongTextColor: '',
    readLinkColor: '',
    detailContent: {
      punishment: [
        { label: 'General Rape (Sec 376(1))', value: '7 years to life', description: 'Rigorous imprisonment for not less than 7 years, which may extend to life imprisonment, and a fine.' },
        { label: 'Aggravated Rape', value: '10 years to life', description: 'Higher minimum punishments apply when the victim is below a certain age, is a police officer\'s wife, a public servant abuses their position, or the act is committed by a group (gang rape).' },
        { label: 'Rape Causing Death/PVS', value: '20 years to Death', description: 'In cases of rape causing death or leaving the woman in a persistent vegetative state (PVS), the punishment is rigorous imprisonment for not less than 20 years, or life imprisonment, or death.' }
      ],
      keyFacts: [
        { label: 'Nature of Offence', value: 'Cognizable, Non-bailable, Non-compoundable (cannot be settled out of court)' },
        { label: 'Trial Court', value: 'Court of Session. Trials are often held in-camera (private) to protect the victim.' },
        { label: 'Relevant Laws', value: 'IPC Sections 375 & 376, Criminal Law Amendment Acts (2013, 2018), and POCSO Act (for child victims).' }
      ],
      comparison: {
        title: 'Distinction: IPC vs. POCSO Act',
        text: 'Section 376 IPC primarily covers the rape of adult women. When the victim is a child (below 18 years), the Protection of Children from Sexual Offences (POCSO) Act is invoked. POCSO contains separate, specific offences for child sexual abuse and typically carries even stricter punishments than the general IPC provisions.',
        headers: [],
        rows: []
      },
      examples: [
        { title: 'General Rape', description: 'A coerces his neighbor B into sexual intercourse against her will. This is a clear case of rape and is punishable under Section 376 IPC (likely subsection 1).' },
        { title: 'Aggravated Rape - Group', description: 'A, B, and C jointly assault and rape D in a public place. This attracts Section 376D (Gang Rape) with a minimum punishment of 20 years to life imprisonment.' }
      ],
      landmarks: [
        { name: 'Criminal Law (Amendment) Act, 2013', description: 'A major overhaul following the Nirbhaya case. It expanded the definition of \'rape\' (Section 375) and introduced harsher minimum sentences for various sexual offences.' },
        { name: 'Criminal Law (Amendment) Act, 2018', description: 'Introduced the Death Penalty for rape of girls under 12 years of age and increased minimum jail terms for rape of girls under 16 years.' }
      ],
      faqs: [
        { question: 'What is the punishment for gang rape?', answer: 'The minimum punishment for gang rape (Sec 376D) is rigorous imprisonment for 20 years, which can extend to imprisonment for life, and a fine.' },
        { question: 'Can a rape charge be withdrawn?', answer: 'No. Rape is a non-compoundable offence. Once the charge is filed, the case must be prosecuted by the State and cannot be legally withdrawn or settled by the victim.' },
        { question: 'Is the victim\'s past conduct relevant in court?', answer: 'No. Section 53A of the Indian Evidence Act makes the past sexual history of the victim irrelevant to the issue of consent during trial.' }
      ]
    }
  },
  {
    slug: 'ipc-304b',
    section: 'Section 304B',
    act: 'IPC',
    title: 'Dowry Death',
    subtitle: 'Dowry Death',
    tags: ['offences against women', 'dowry'],
    dotColor: '',
    subtitleColor: '',
    plainEnglish: 'An offence falls under Section 304B when all four of these elements are present:\n- Death of a woman occurs.\n- The death happened within seven years of marriage.\n- The death was unnatural (burns, injury, suspicious circumstances).\n- There is evidence she was subjected to cruelty/harassment by her husband or in-laws soon before death specifically regarding dowry demands.',
    statutoryText: '"Where the death of a woman is caused by burns, bodily injury, or occurs otherwise than under normal circumstances within seven years of marriage, and it is shown that soon before her death she was subjected to cruelty or harassment for dowry, such death shall be called ‘dowry death’."',
    officialSourceUrl: '',
    sourceColor: '',
    explainBoxBorder: '',
    strongTextColor: '',
    readLinkColor: '',
    detailContent: {
      punishment: [
        { label: 'Minimum', value: '7 years', description: 'Rigorous imprisonment for not less than 7 years.' },
        { label: 'Maximum', value: 'Life Imprisonment', description: 'May extend to imprisonment for life.' },
        { label: 'Note', value: 'Strict Scrutiny', description: 'This is a non-bailable, cognizable, and non-compoundable offence. Courts treat these cases with strict scrutiny.' }
      ],
      keyFacts: [
        { label: 'Nature of Offence', value: 'Cognizable, Non-bailable, Non-compoundable' },
        { label: 'Legal Presumption', value: 'If facts are proved, court shall presume the husband/relatives caused the death (Sec 113B Evidence Act).' },
        { label: 'Trial Court', value: 'Session Court / Special Courts for women' }
      ],
      comparison: {
        title: 'Difference: Section 304B vs Section 302',
        text: 'Section 302 is for Murder generally. Section 304B is a specific law created to tackle dowry deaths. It has a unique "statutory presumption" (the burden of proof shifts to the accused if harassment is proved). If clear intent to kill is found, an accused can be charged under both sections.',
        headers: [],
        rows: []
      },
      examples: [
        { title: 'Dowry Death', description: 'A woman dies from burns in her kitchen 2 years after marriage. Neighbors testify that her husband beat her daily demanding a motorcycle. Since it is within 7 years and involves dowry harassment soon before death, Section 304B applies.' },
        { title: 'Not Dowry Death', description: 'A woman dies of a heart attack 10 years after marriage. There were no demands for money. This does not fall under Section 304B because the 7-year limit has passed and the death was natural.' }
      ],
      landmarks: [
        { name: '"Soon Before Death"', description: 'There is no fixed time limit for this. Courts decide based on facts. However, the harassment must not be stale; there must be a live link between the cruelty and the death.' },
        { name: 'Burden of Proof', description: 'Once the prosecution proves the woman died unnaturally within 7 years and was harassed for dowry, the burden shifts to the husband to prove he is innocent.' }
      ],
      faqs: [
        { question: 'What is the punishment for dowry death?', answer: 'Minimum 7 years rigorous imprisonment, extending up to life imprisonment.' },
        { question: 'Is dowry death bailable?', answer: 'No. It is a serious non-bailable offence. Bail is rarely granted by lower courts.' },
        { question: 'Can Section 304B and 302 be applied together?', answer: 'Yes. If the police find evidence that the husband actively killed the wife (e.g., set her on fire), they will charge him with both Murder (302) and Dowry Death (304B).' }
      ]
    }
  },
  {
    slug: 'ipc-420',
    section: 'Section 420',
    act: 'IPC',
    title: 'Cheating & Inducing Delivery of Property',
    subtitle: 'Cheating and Dishonestly Inducing Delivery of Property',
    tags: ['property', 'fraud', 'cheating'],
    dotColor: '',
    subtitleColor: '',
    plainEnglish: 'Section 420 is the most commonly charged section for severe cheating offences. It deals with situations where a person commits cheating (defined in Section 415) and, as a direct result of that deception, causes the victim to suffer a significant loss.\n\nThe prosecution must prove two main components:\n1. Cheating (Deception + Dishonesty): The accused must have had a dishonest or fraudulent intention from the very beginning.\n2. Inducement and Loss: The cheating must directly cause the victim to deliver property or change/destroy a valuable security.',
    statutoryText: '"The offense is committed when a person, having cheated another, dishonestly induces the person to deliver any property or to make, alter, or destroy the whole or any part of a valuable security."',
    officialSourceUrl: '',
    sourceColor: '',
    explainBoxBorder: '',
    strongTextColor: '',
    readLinkColor: '',
    detailContent: {
      punishment: [
        { label: 'Imprisonment', value: 'Up to 7 years', description: 'Imprisonment which may extend to seven years.' },
        { label: 'Additional', value: 'Fine', description: 'And fine.' }
      ],
      keyFacts: [
        { label: 'Nature of Offence', value: 'Cognizable, Non-bailable, Non-compoundable (typically)' },
        { label: 'Trial Court', value: 'Court of Session or Magistrate of the First Class (depending on jurisdiction and value)' },
        { label: 'Relevant Sections', value: 'Section 415 (Definition of Cheating), Section 417 (Punishment for simple Cheating), Section 420 (Aggravated Cheating involving property/valuable security)' }
      ],
      comparison: {
        title: 'Distinction: Cheating (417) vs. Cheating & Delivery (420)',
        text: 'Section 417 (Simple Cheating): Punishes cheating where the consequence is merely harm or likelihood of harm (non-monetary). Max punishment is 1 year.\nSection 420 (Aggravated Cheating): Requires the cheating to result specifically in the delivery of property or valuable security. Max punishment is 7 years.',
        headers: [],
        rows: []
      },
      examples: [
        { title: 'Job Fraud', description: 'A promises B a government job, falsely claiming influence. B pays A ₹2 lakhs. A never had the intention or ability to deliver the job and keeps the money. Section 420 applies.' },
        { title: 'Real Estate/Financial Fraud', description: 'C induces D to invest in a scheme by showing fraudulent balance sheets. D hands over title deeds to his property as security for the investment. Section 420 applies (inducing delivery of valuable security).' }
      ],
      landmarks: [
        { name: 'The Test of Intention', description: 'A key defense in a Section 420 case is proving that the transaction was merely a business failure (a civil breach of contract) and not a criminal act. The prosecution must definitively prove the dishonest intention existed at the time of the promise or inducement.' },
        { name: 'Non-Bailable Nature', description: 'Due to the risk of financial fraud and absconding, courts frequently treat Section 420 as non-bailable, particularly in cases involving high amounts or multiple victims.' }
      ],
      faqs: [
        { question: 'What is the punishment under Section 420?', answer: 'Imprisonment up to seven years, along with a fine.' },
        { question: 'Is Section 420 a bailable offence?', answer: 'No. It is generally a non-bailable offence, especially when the property delivered is of significant value or when there is strong evidence of prior dishonest intention.' },
        { question: 'How is this different from a civil dispute?', answer: 'A civil breach of contract is an inability to perform. Section 420 requires the intent to cheat to have been present at the time the property was taken. If the intent was honest initially, it remains a civil dispute.' }
      ]
    }
  },
  {
    slug: 'ipc-379',
    section: 'Section 379',
    act: 'IPC',
    title: 'Punishment for Theft',
    subtitle: 'Punishment for Theft',
    tags: ['property', 'theft'],
    dotColor: '',
    subtitleColor: '',
    plainEnglish: 'Section 379 prescribes the punishment for the offence of Theft, which is defined in Section 378 of the IPC.\n\nTo establish a case of theft, the following elements must be present:\n- Dishonest Intention (Mens Rea): The offender must intend to cause wrongful gain or wrongful loss.\n- Movable Property: The subject of the theft must be a movable thing.\n- Taken Out of Possession: The property must be moved, even slightly, from the victim\'s possession.\n- Without Consent: The movement must be done without the owner\'s permission.\n- Moving: There must be a physical movement or taking of the property.',
    statutoryText: '"Theft is the dishonest moving of movable property out of the possession of any person without that person\'s consent, with the intention to take it away permanently."',
    officialSourceUrl: '',
    sourceColor: '',
    explainBoxBorder: '',
    strongTextColor: '',
    readLinkColor: '',
    detailContent: {
      punishment: [
        { label: 'Imprisonment', value: 'Up to 3 years', description: 'Imprisonment which may extend to three years' },
        { label: 'Fine', value: 'Fine', description: 'Or fine, or both.' }
      ],
      keyFacts: [
        { label: 'Nature of Offence', value: 'Cognizable (police can arrest without a warrant)' },
        { label: 'Bailability', value: 'Bailable (depending on the facts and relevant State amendments)' },
        { label: 'Trial Court', value: 'Any Magistrate\'s Court (usually Judicial Magistrate First Class)' },
        { label: 'Aggravated Sections', value: 'Sections 380 (Theft in dwelling-house), 381 (Theft by servant), 382 (Theft after preparation for hurt).' }
      ],
      comparison: {
        title: 'Theft vs. Robbery vs. Extortion',
        text: 'Theft (Sec 379): Taking property without force or threat.\nExtortion (Sec 383): Obtaining property by putting a person in fear of injury to compel delivery.\nRobbery (Sec 390): Theft becomes robbery if the offender uses or attempts to use force/violence to commit the theft or carry away the property.',
        headers: [],
        rows: []
      },
      examples: [
        { title: 'Theft', description: 'A reaches into B\'s pocket in a crowded market and picks his wallet without B knowing. This is pure Theft (Section 379).' },
        { title: 'Aggravated Theft/Robbery', description: 'A enters B\'s locked car (house-trespass) and takes the music system. This would be Theft in a Dwelling House (Section 380), which carries a higher sentence.' }
      ],
      landmarks: [
        { name: 'Movability', description: 'Land/immovable property cannot be stolen. However, things attached to the earth (like trees) become movable property when severed (cut down), and theft may then apply.' },
        { name: 'Temporarily Taking', description: 'If the intention was to take the property only temporarily (e.g., borrowing a car without permission and intending to return it), it may not constitute theft, as the intention to permanently deprive is missing.' }
      ],
      faqs: [
        { question: 'What is the punishment for theft?', answer: 'Up to 3 years imprisonment, or a fine, or both.' },
        { question: 'Is theft (379 IPC) bailable?', answer: 'Yes, generally it is a bailable offence, meaning the accused has a right to be released on bail by the police or the court.' },
        { question: 'Can a theft case be compounded?', answer: 'Yes, simple theft (Section 379) is generally compoundable by the owner of the property with the permission of the court (under CrPC Section 320), allowing for a compromise.' }
      ]
    }
  },
  {
    slug: 'crpc-125',
    section: 'Section 125',
    act: 'CrPC',
    title: 'Maintenance of Dependants',
    subtitle: 'Order for Maintenance of Wives, Children, and Parents',
    tags: ['crpc', 'maintenance', 'family'],
    dotColor: '',
    subtitleColor: '',
    plainEnglish: 'Section 125 of the Code of Criminal Procedure is a crucial piece of social legislation designed to provide a summary, speedy, and simple remedy for maintenance. Its primary goal is to prevent destitution and vagrancy by ensuring financial support for certain vulnerable dependants.\n\nThe claimant must establish:\n1. Relationship: They fall into one of the covered categories (Wife/Child/Parent).\n2. Inability to Maintain: They lack sufficient means to support themselves.\n3. Refusal/Neglect: The respondent (husband/father/son/daughter) has sufficient means but neglects or refuses to provide maintenance.',
    statutoryText: '"This section is a protective measure forcing a person with sufficient means to support their immediate dependants who are unable to maintain themselves."',
    officialSourceUrl: '',
    sourceColor: '',
    explainBoxBorder: '',
    strongTextColor: '',
    readLinkColor: '',
    detailContent: {
      punishment: [
        { label: 'Order', value: 'Monthly Maintenance', description: 'Court issues an order to pay monthly maintenance from the date of the application or the date of the order.' },
        { label: 'Enforcement', value: 'Warrant / Imprisonment', description: 'Warrant for levying the amount, attachment of property, or imprisonment (for a maximum of one month per month\'s unpaid allowance)' }
      ],
      keyFacts: [
        { label: 'Nature of Proceeding', value: 'Summary Criminal (protective, quasi-civil remedy)' },
        { label: 'Jurisdiction', value: 'Judicial Magistrate of the First Class' },
        { label: 'Modification', value: 'Orders can be modified if there is a material change in circumstances (Sec 127 CrPC).' }
      ],
      comparison: {
        title: 'Determining Quantum and Procedure',
        text: 'The Magistrate\'s Court decides the quantum on a case-by-case basis. Key factors include:\n- The income and financial status (means) of the respondent.\n- The reasonable needs and expenses of the claimant.\n- The standard of living the claimant is accustomed to.\n- Any other sources of income or property the claimant may possess.',
        headers: [],
        rows: []
      },
      examples: [
        { title: 'Wife', description: 'A woman, separated from her employed husband, files for maintenance as she is only a homemaker with no income. The Court, finding the husband has sufficient means, orders a fixed monthly support amount.' },
        { title: 'Parents', description: 'An elderly, ailing mother who transferred all her property to her son, now finds herself neglected and without income. She successfully claims maintenance from the adult son under this section.' }
      ],
      landmarks: [
        { name: 'Mohd. Ahmed Khan v. Shah Bano Begum (1985)', description: 'A landmark case that confirmed the secular nature of Section 125 CrPC, establishing its universal applicability to all citizens regardless of their personal law (though Parliament later passed the Muslim Women (Protection of Rights on Divorce) Act).' },
        { name: 'Rajnesh v. Neha (2020)', description: 'The Supreme Court laid down detailed guidelines for calculating maintenance, emphasizing the need for both parties to file sworn affidavits disclosing their assets and liabilities for fair assessment.' }
      ],
      faqs: [
        { question: 'Is Section 125 CrPC a Civil or Criminal Proceeding?', answer: 'It is a summary criminal proceeding, but its objective is civil (providing financial relief). Its inclusion in the CrPC ensures quick disposal and effective enforcement mechanisms like imprisonment for non-payment.' },
        { question: 'Does a wife lose the right to maintenance if she is divorced?', answer: 'No. Section 125 explicitly covers a divorced wife who has not remarried, provided she is unable to maintain herself. (Specific personal laws may offer other remedies as well).' },
        { question: 'Can the maintenance order be retrospective?', answer: 'Yes. The Magistrate has the discretion to award maintenance from the date of the order or from the date of the application.' }
      ]
    }
  }
];

export const getSectionBySlug = (slug) => sections.find(s => s.slug === slug);

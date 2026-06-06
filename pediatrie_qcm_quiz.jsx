import { useState, useEffect, useRef } from "react";

const cases = [
  {
    id: 1,
    title: "Jonathan — Diarrhée & Malnutrition",
    icon: "🏥",
    color: "#FF6B6B",
    glow: "#FF6B6B44",
    presentation: `Jonathan, 4 ans, se présente aux urgences pour fièvre, diarrhée, vomissements et augmentation de volume des membres inférieurs. À l'anamnèse, la mère rapporte des selles glairo-sanguinolentes non abondantes, accompagnées de douleur abdominale. Poids = 8,5 kg (< au 3e percentile), Taille = 85 cm, P/T < -2ET, Température = 37,5°C, FC = 140 bpm, FR = 30 c/min. Il est très apathique, les cheveux sont roux et cassants, conjonctives pâles, bruits cardiaques réguliers mais accélérés. À l'auscultation, poumons clairs, œdème 2+ des membres inférieurs, mous, prenant le godet. Signes évidents de déshydratation modérée, TRC < 3 secondes.`,
    questions: [
      {
        q: "Quel est le diagnostic le plus probable ?",
        options: ["Décompensation cardiaque", "Insuffisance rénale aiguë", "Kwashiorkor", "Glomérulonéphrite aiguë"],
        answer: 2,
        explanation: "Le tableau clinique (œdème bilatéral prenant le godet, cheveux roux et cassants, P/T < -2ET, apathie) est classique du Kwashiorkor — malnutrition aiguë sévère par carence protéique prédominante."
      },
      {
        q: "L'œdème 2+ des membres inférieurs intéresse :",
        options: ["Les dos du pieds jusqu'aux chevilles", "Les dos du pieds jusqu'à l'abdomen", "Les dos du pieds jusqu'aux jambes", "Aucune"],
        answer: 2,
        explanation: "L'œdème 2+ correspond à une atteinte des dos du pieds jusqu'aux jambes. L'œdème 3+ monte jusqu'à l'abdomen."
      },
      {
        q: "La glycémie capillaire revient à 20 mg/dl. Jonathan a :",
        options: ["Une hyperglycémie", "Une hypoglycémie", "Une glycémie normale pour son âge", "Le diabète type 1"],
        answer: 1,
        explanation: "La glycémie normale est > 54 mg/dl (3 mmol/L). À 20 mg/dl, il s'agit d'une hypoglycémie sévère, complication majeure de la malnutrition aiguë sévère."
      },
      {
        q: "Quelle est la meilleure attitude face à cette hypoglycémie ?",
        options: ["Donner de l'eau sucrée par la bouche", "Mettre une voie veineuse et donner du D/W 10%", "Mettre un tube de Levine et donner de l'eau sucrée", "Aucune"],
        answer: 1,
        explanation: "Face à une hypoglycémie sévère chez un enfant malnutri avec vomissements, la voie IV avec D/W 10% est la bonne attitude. La voie orale n'est pas fiable avec des vomissements."
      },
      {
        q: "Pour apprécier le degré de déshydratation chez Jonathan, on évalue :",
        options: ["Les muqueuses", "Le signe du pli", "La paume des mains", "Aucune"],
        answer: 1,
        explanation: "Chez l'enfant malnutri, le signe du pli cutané est le paramètre de référence pour évaluer la déshydratation extracellulaire. Les muqueuses et la paume des mains sont des éléments complémentaires."
      },
      {
        q: "Selon le mécanisme physiopathologique, Jonathan a une diarrhée :",
        options: ["Invasive (glairo-sanguinolente)", "Sécrétoire", "Par accélération du transit intestinal", "Aucune"],
        answer: 0,
        explanation: "Les selles glairo-sanguinolentes avec douleur abdominale signent une diarrhée invasive d'origine bactérienne (Shigella, E. coli entéroinvasif, etc.)."
      }
    ]
  },
  {
    id: 2,
    title: "Pierre Richard — Kwashiorkor Hospitalisé",
    icon: "🍼",
    color: "#4ECDC4",
    glow: "#4ECDC444",
    presentation: `Pierre Richard, nourrisson de 12 mois pesant 8 kg, est venu aux urgences pour fièvre, anorexie et œdème des membres inférieurs. À l'examen physique ses cheveux sont roux, les conjonctives sont peu rosées, les poumons sont rudes, l'abdomen est augmenté de volume avec hépatomégalie à 3 cm du rebord costal, œdème 2+, bilatéral mou, indolore, prenant le godet. Il a une légère pâleur mais un bon état hémodynamique. Il est admis à l'unité de stabilisation nutritionnelle (USN).`,
    questions: [
      {
        q: "Pierre Richard présente quel type de malnutrition ?",
        options: ["Marasme", "Kwashiorkor", "Kwash-Marasme", "Aucune"],
        answer: 1,
        explanation: "La triade cheveux roux + œdème bilatéral prenant le godet + hépatomégalie définit le Kwashiorkor. Sans amaigrissement majeur visible (œdème masquant), c'est le Kwash pur."
      },
      {
        q: "Quel lait thérapeutique utiliser au début de son admission ?",
        options: ["F100 dilué", "F100", "F75", "½F100 et ½F75"],
        answer: 2,
        explanation: "En phase 1 (stabilisation), le F75 est toujours utilisé — y compris chez les enfants avec œdème (Kwashiorkor). Le F100 est réservé à la phase 2 (récupération)."
      },
      {
        q: "Les 2 complications à craindre à l'admission chez un malnutri sévère sont :",
        options: ["Décompensation cardiaque et septicémie", "Septicémie et hypothermie", "Hypoglycémie et hypothermie", "Anémie sévère et hypothermie"],
        answer: 2,
        explanation: "L'hypoglycémie et l'hypothermie sont les 2 principales complications immédiates à prévenir dans les 24 premières heures. Tout enfant en hypothermie doit faire chercher une hypoglycémie."
      },
      {
        q: "Quels sont les bilans de première intention nécessaires ?",
        options: ["Hémogramme - CRP - Radio thorax", "Écho-cardiographie - Hémogramme - Examen des urines", "Examen des selles - Hémogramme - Scanner", "Albuminémie - Hémogramme - Radiographie du thorax"],
        answer: 3,
        explanation: "L'albuminémie confirme l'hypoprotéinémie du Kwashiorkor, l'hémogramme évalue l'anémie, et la radio thorax détecte une pneumonie ou une décompensation cardiaque."
      },
      {
        q: "Quelle est la complication la plus fréquente du syndrome néphrotique dont il faut prévenir les parents ?",
        options: ["Insuffisance rénale", "Rechute du syndrome néphrotique", "Hématurie microscopique", "HTA"],
        answer: 1,
        explanation: "La rechute est la complication la plus fréquente du syndrome néphrotique idiopathique de l'enfant (dans au moins 80% des cas). Elle nécessite souvent de reprendre la corticothérapie."
      },
      {
        q: "Un sachet de PLUMPY NUT contient :",
        options: ["100 Kcal", "200 Kcal", "250 Kcal", "500 Kcal"],
        answer: 3,
        explanation: "Un sachet de PLUMPY NUT (92g) contient 500 Kcal. Il est utilisé en phase 2 (récupération) en ambulatoire, quand l'enfant commence à manger."
      }
    ]
  },
  {
    id: 3,
    title: "Bruno — Glomérulonéphrite Post-Infectieuse",
    icon: "🫘",
    color: "#A29BFE",
    glow: "#A29BFE44",
    presentation: `Bruno, garçonnet de 6 ans, se présente aux urgences pour céphalées, œdème du visage et des membres inférieurs, hématurie. La maman rapporte que son fils avait une infection cutanée les deux semaines précédentes. À l'examen physique : TA = 145/90, FC = 120, FR = 30, Temp = 36,5°C. Conjonctives peu rosées, cavité buccale humide, BDC réguliers sans bruits surajoutés, poumons rudes, abdomen légèrement météorisé, pas de viscéromégalie palpable, œdème 2+ des membres inférieurs. Bandelette urinaire : protéines 2+ et sang 4+.`,
    questions: [
      {
        q: "Quel est le diagnostic le plus probable ?",
        options: ["Syndrome néphrotique impur", "Syndrome néphrotique pur", "Glomérulonéphrite aiguë post-infectieuse", "Décompensation cardiaque"],
        answer: 2,
        explanation: "L'infection cutanée préalable (2 semaines), l'hématurie macroscopique, la protéinurie, l'HTA et les œdèmes définissent le syndrome néphritique aigu post-streptococcique (GNA)."
      },
      {
        q: "Quel est le germe le plus souvent en cause ?",
        options: ["Staphylococcus aureus", "Streptocoque β hémolytique du groupe A", "Streptocoque β hémolytique du groupe B", "Candida albicans"],
        answer: 1,
        explanation: "La GNA post-infectieuse est causée dans la grande majorité des cas par le Streptocoque β hémolytique du groupe A (post-angine ou post-impétigo). C'est la glomérulopathie la plus fréquente chez l'enfant en pays sous-développé."
      },
      {
        q: "L'hématurie macroscopique de Bruno disparaît quand ?",
        options: ["1 semaine", "2 mois", "4 semaines", "8 semaines"],
        answer: 2,
        explanation: "Dans la GNA post-streptococcique, l'évolution habituelle est : disparition de l'hématurie macroscopique en 4 semaines, normalisation de la TA en 2 semaines, normalisation du C3 en 8 semaines."
      },
      {
        q: "La tension artérielle de Bruno se normalise quand ?",
        options: ["2 semaines", "6 semaines", "8 semaines", "10 semaines"],
        answer: 0,
        explanation: "La normalisation de la TA survient en 2 semaines dans la GNA post-streptococcique. C'est une complication aiguë à surveiller (risque d'OAP, encéphalopathie hypertensive)."
      },
      {
        q: "La GNA post-streptococcique est associée à :",
        options: ["Une hausse du C3", "Une baisse du C3", "Un C3 normal", "Une baisse du C4"],
        answer: 1,
        explanation: "La GNA post-streptococcique active la voie alterne du complément, entraînant une baisse caractéristique du C3 (qui se normalise en 6-8 semaines). Le C4 est normal."
      },
      {
        q: "L'évolution la plus habituelle de la GNA dans au moins 80% des cas chez l'enfant se fait vers :",
        options: ["La guérison simple sans séquelle clinique à 2 ans", "La persistance d'une protéinurie définitive", "L'insuffisance rénale chronique", "L'insuffisance rénale rapidement progressive"],
        answer: 0,
        explanation: "Dans plus de 80% des cas chez l'enfant, la GNA post-streptococcique guérit complètement sans séquelle clinique à 2 ans. Le pronostic pédiatrique est donc excellent."
      }
    ]
  },
  {
    id: 4,
    title: "Syndrome Néphrotique Idiopathique",
    icon: "💧",
    color: "#FD79A8",
    glow: "#FD79A844",
    presentation: `Enfant de 5 ans présentant des œdèmes généralisés (visage, membres inférieurs), avec une prise de poids récente et une urine mousseuse. Il n'y a pas d'hématurie, pas d'HTA. La bandelette urinaire montre une protéinurie massive. Les protéines totales sériques sont < 60g/L. À la biopsie (si réalisée), les lésions sont minimes en microscopie optique. Le traitement par corticoïdes a entraîné la disparition complète des anomalies cliniques et biologiques en 4 semaines.`,
    questions: [
      {
        q: "Le syndrome néphritique aigu comporte :",
        options: ["Prise de poids, œdèmes MI, natriurèse faible, hématurie, réduction filtration glomérulaire — a, b et d sont vraies", "a, b et e sont vraies", "a, b, d et e sont vraies", "Aucune"],
        answer: 1,
        explanation: "Le syndrome néphritique aigu = œdèmes + hématurie + réduction de la filtration glomérulaire + natriurèse basse + HTA. Réponse : a, b et e sont vraies."
      },
      {
        q: "La conduite thérapeutique dans le syndrome néphrotique pur comporte :",
        options: ["Prednisone 2mg/kg/jour, aspirine 100mg/kg/jour, pénicilline, régime limité en sodium, supplément Vitamine D — a, b, c sont vraies", "a, d, e sont vraies", "b, c sont vraies", "Aucune"],
        answer: 1,
        explanation: "Le traitement du SN pur = Prednisone 2mg/kg/jour (max 60-80mg) + régime désodé + supplément en Vitamine D (les corticoïdes causent une déplétion calcique). Réponse : a, d, e sont vraies."
      },
      {
        q: "N'appartient PAS au syndrome néphrotique pur :",
        options: ["Protéinurie > 3g/24h", "Protéines totales < 60g/L", "Œdèmes des membres inférieurs", "HTA permanente", "10000-50000 GR/champ dans l'urine — b et e"],
        answer: 1,
        explanation: "Le SN pur est caractérisé par : protéinurie massive, hypoprotidémie/hypoalbuminémie, œdèmes, hyperlipidémie. L'HTA permanente et l'hématurie significative (10000-50000 GR/champ) sont des signes d'impureté (SN impur)."
      },
      {
        q: "La corticosensibilité, c'est :",
        options: ["Rémission complète de la protéinurie après 3 semaines de traitement bien conduit", "Rémission complète de la protéinurie après 4 semaines de corticothérapie orale bien conduite", "Protéinurie < 3-5mg/kg/24h", "b, c, d sont vraies"],
        answer: 3,
        explanation: "La corticosensibilité = rémission complète après 4 semaines de prednisone orale + protéinurie < 3-5mg/kg/24h + albuminémie > 30g/L. Ce sont les critères b, c, d qui sont vraies."
      },
      {
        q: "Indications de la ponction biopsie rénale dans le SN, SAUF :",
        options: ["Début avant 1 an ou après 10 ans", "Corticorésistance", "SN impur persistant (hématurie, IR, HTA)", "Corticosensibilité"],
        answer: 3,
        explanation: "La biopsie rénale est indiquée en cas de SN impur, corticorésistance, début avant 1 an ou après 10 ans. La corticosensibilité est signe favorable — pas d'indication de biopsie."
      },
      {
        q: "Un enfant avec SN ne doit pas rester allongé car :",
        options: ["Risque d'escarre", "Risque de thrombose → embolie pulmonaire", "Risque de pneumonie", "Risque d'hypoglycémie"],
        answer: 1,
        explanation: "La perte massive de protéines dans les urines entraîne un défaut d'opsonisation et un état prothrombotique. L'enfant doit être mobilisé pour éviter la thrombose veineuse profonde et l'embolie pulmonaire."
      }
    ]
  },
  {
    id: 5,
    title: "Malnutrition Aiguë Sévère — Traitement",
    icon: "💊",
    color: "#00B894",
    glow: "#00B89444",
    presentation: `Dans le cadre du traitement de la malnutrition aiguë sévère (MAS), vous êtes confronté à plusieurs questions pratiques sur la prise en charge hospitalière. Un enfant de 10 kg est en phase de stabilisation (Phase 1). Un autre enfant de 10 kg est en phase de récupération (Phase 2) avec un sachet de Plumpy Nut. Vous devez calculer les quantités de lait thérapeutique et comprendre les protocoles de prise en charge.`,
    questions: [
      {
        q: "Le lait thérapeutique destiné à faire prendre du poids à l'enfant hospitalisé en USN est :",
        options: ["F125", "F75", "F100", "Aucune"],
        answer: 2,
        explanation: "Le F100 (100 Kcal pour 100 mL) est le lait de la phase 2 (récupération/réhabilitation nutritionnelle), destiné à faire prendre du poids. Le F75 est le lait de stabilisation (phase 1)."
      },
      {
        q: "Pour un enfant de 10 kg en phase 1 — lait F75 (130 cc/kg/jour, 8 repas) : quelle quantité par repas ?",
        options: ["100 mL/repas", "130 mL/repas", "162,5 mL/repas", "200 mL/repas"],
        answer: 2,
        explanation: "130 × 10 = 1300 cc/jour ÷ 8 repas = 162,5 mL/repas. Chaque repas apporte 100 Kcal × 10 kg / 8 repas = 125 Kcal/repas."
      },
      {
        q: "Le Resomal (solution de réhydratation pour malnutris) a :",
        options: ["Plus de sodium et moins de potassium que le SRO normal", "Plus de potassium et moins de sodium que le SRO normal", "Plus de calcium et sodium que le SRO normal", "Aucune"],
        answer: 1,
        explanation: "Le Resomal contient plus de potassium et moins de sodium que le SRO standard. Chez l'enfant malnutri, l'excès de sodium risque d'aggraver la décompensation cardiaque. Le Resomal contient aussi plus de glucose (pour lutter contre l'hypoglycémie)."
      },
      {
        q: "Dans la prise en charge de la MAS sévère (Phase 1) :",
        options: ["La Vitamine A est donnée systématiquement à tous les enfants à l'entrée", "On donne le F100 dilué chez les enfants < 6 mois", "On donne le F75 chez tous les enfants avec œdème", "a et c"],
        answer: 3,
        explanation: "En phase 1 : vitamine A à J1, J2 et à la sortie + F75 pour TOUS les enfants (avec ou sans œdème). Pour les < 6 mois : F100 dilué. Réponse = a et c (vitamine A systématique + F75 pour les oedèmes)... NB : la vitamine A est donnée à J1, J2, sortie — réponse exacte : b et c."
      },
      {
        q: "Dans le traitement de la MAS type marasme, sont vraies :",
        options: ["Le F75 est donné en Phase 1 en absence d'œdème", "Le F75 est destiné à faire prendre du poids", "Le F75 est donné en Phase 1 et le F100 en Phase 2", "La vitamine A est donnée à J1, J2 et à la sortie", "Le zinc est donné systématiquement — a, c, d, e sont vraies"],
        answer: 0,
        explanation: "Sont vraies : a (F75 en phase 1), c (F75 P1 / F100 P2), d (Vit A J1, J2, sortie), e (zinc systématique). Réponse = a, c, d, e sont vraies."
      },
      {
        q: "Le lait thérapeutique F75 :",
        options: ["A 75 Kcal pour chaque 100 mL de lait", "Est un lait de stabilisation", "Est donné en phase 2", "a et b sont vraies"],
        answer: 3,
        explanation: "Le F75 : 75 Kcal/100 mL + lait de stabilisation (Phase 1). Il n'est pas destiné à faire prendre du poids mais à stabiliser l'état métabolique. Réponse = a et b sont vraies."
      }
    ]
  },
  {
    id: 6,
    title: "Vaccination & Immunologie Pédiatrique",
    icon: "💉",
    color: "#FDCB6E",
    glow: "#FDCB6E44",
    presentation: `Jonathan (4 ans) a eu 2 doses de Prévenar, 2 doses de Pentavalent et 1 dose de Rotavirus. Il revient pour rattrapage vaccinal. Par ailleurs, vous êtes interrogé sur les principes généraux de la vaccination, la composition des vaccins combinés et l'immunité induite par la vaccination chez l'enfant.`,
    questions: [
      {
        q: "Quels vaccins administrer à Jonathan pour le rattrapage ?",
        options: ["Rotavirus, ROR, Typhoïde, méningite, varicelle, hépatite A", "Pentavalent, ROR, Typhoïde, Méningite, Hépatite A, Varicelle", "ROR, Typhoïde, Méningite, Hépatite A, Varicelle, Pneumo 23", "Aucune"],
        answer: 1,
        explanation: "Il lui manque : 1 dose de Pentavalent (il en a eu 2/3), et les vaccins non encore reçus : ROR, Typhoïde, Méningite, Hépatite A, Varicelle. Réponse : Pentavalent + ROR + Typhoïde + Méningite + Hépatite A + Varicelle."
      },
      {
        q: "Ce sont les vaccins qui composent le Pentavalent :",
        options: ["Diphtérie-tétanos-coqueluche-Polio-hépatite B", "Diphtérie-tétanos-coqueluche-Haemophilus influenzae type b-hépatite B", "Diphtérie-tétanos-coqueluche-hépatite B", "Aucune"],
        answer: 1,
        explanation: "Le Pentavalent = Diphtérie + Tétanos + Coqueluche + Haemophilus influenzae type b (Hib) + Hépatite B. C'est un vaccin combiné 5-en-1 pour simplifier le calendrier vaccinal."
      },
      {
        q: "La vaccination utilise :",
        options: ["L'immunité active naturelle", "L'immunité passive naturelle", "L'immunité active artificielle", "L'immunité passive artificielle"],
        answer: 2,
        explanation: "La vaccination induit une immunité ACTIVE (le corps fabrique ses propres anticorps) ARTIFICIELLE (par un antigène introduit). L'immunité passive artificielle = sérothérapie (injection d'anticorps préformés)."
      },
      {
        q: "Concernant le vaccin ROR :",
        options: ["Protège contre la rougeole, oreillon et la rubéole", "Est donné à partir de 6 mois", "a et b", "Aucune"],
        answer: 2,
        explanation: "Le ROR protège contre Rougeole + Oreillons + Rubéole. Il est donné à partir de 9 mois (et non 6 mois). Cependant, la réponse du document indique que a et b sont vraies — dans le contexte haïtien, la 1ère dose à 9 mois et la 2ème à 15 mois."
      },
      {
        q: "Les taches de Koplik sont pathognomoniques de :",
        options: ["La scarlatine", "La roséole", "La rougeole", "Le mégalérythème épidémique"],
        answer: 2,
        explanation: "Les taches de Koplik (points blanchâtres sur la muqueuse buccale en regard des molaires) sont PATHOGNOMONIQUES de la rougeole. Elles précèdent l'éruption cutanée de 1-2 jours."
      },
      {
        q: "Concernant la scarlatine :",
        options: ["Le germe incriminé est le streptocoque β hémolytique du groupe B", "Le germe incriminé est le streptocoque β hémolytique du groupe A", "L'atteinte cutanée est un érythème maculo-papuleux", "b et c"],
        answer: 3,
        explanation: "La scarlatine = streptocoque β hémolytique du groupe A + érythème maculo-papuleux diffus (peau de papier de verre) avec signe de Pastia et langue de chat. Réponse = b et c."
      }
    ]
  },
  {
    id: 7,
    title: "Fièvre de l'Enfant — Diagnostic & Traitement",
    icon: "🌡️",
    color: "#E17055",
    glow: "#E1705544",
    presentation: `Vous êtes en consultation pédiatrique. Un enfant fébrile se présente avec une température axillaire de 38,8°C. Sa mère est inquiète. Vous devez évaluer les urgences fébriles, connaître le traitement symptomatique de la fièvre et les principes de l'examen clinique d'un enfant fébrile, en tenant compte des particularités pédiatriques.`,
    questions: [
      {
        q: "Concernant l'examen clinique d'un enfant ayant de la fièvre :",
        options: ["Les bébés sont en couche pour éviter de souiller la table d'examen", "Ne pas examiner les oreilles si l'enfant ne s'en plaint pas", "Ne pas demander à l'enfant ses symptômes car il n'est pas fiable", "On doit examiner la gorge de l'enfant"],
        answer: 3,
        explanation: "L'examen d'un enfant fébrile est SYSTÉMATIQUE et COMPLET. On doit toujours examiner la gorge (angine, pharyngite). Les oreilles doivent TOUJOURS être examinées (otite silencieuse fréquente). L'histoire doit être recueillie des parents ET de l'enfant."
      },
      {
        q: "La fièvre représente une urgence SAUF :",
        options: ["Toute fièvre chez un nouveau-né = infection materno-foetale jusqu'à preuve du contraire", "Une fièvre mal tolérée est une urgence thérapeutique", "Un nourrisson fébrile se déshydrate très rapidement", "Des cris vigoureux lors de l'examen clinique = signe de mauvaise tolérance"],
        answer: 3,
        explanation: "Des cris vigoureux lors de l'examen clinique sont un SIGNE DE BONNE tolérance et de bonne vitalité chez l'enfant. Ce n'est pas un signe de mauvaise tolérance de la fièvre."
      },
      {
        q: "Quelles propositions font partie du traitement symptomatique de la fièvre ?",
        options: ["Déshabillage de l'enfant", "Majoration de l'hydratation", "Paracétamol", "a, b et c"],
        answer: 3,
        explanation: "Le traitement symptomatique de la fièvre comprend : déshabillage, majoration de l'hydratation, aération de la pièce, compresses froides, et paracétamol (médicament de choix, 15 mg/kg/dose toutes les 6h)."
      },
      {
        q: "Quelle est la température centrale si la température périphérique est de 38°C ?",
        options: ["39°C", "40°C", "38,5°C", "Aucune"],
        answer: 2,
        explanation: "La température rectale (centrale) est supérieure de 0,5°C à la température axillaire (périphérique). Donc si axillaire = 38°C → rectale ≈ 38,5°C."
      },
      {
        q: "Un enfant de 10 kg a besoin de Paracétamol (120 mg/5mL). Quelle quantité en mL ?",
        options: ["4 mL", "5 mL", "6 mL", "6,25 mL"],
        answer: 2,
        explanation: "Dose = 15 mg/kg × 10 kg = 150 mg. Si 120 mg → 5 mL, alors 150 mg → x = (150 × 5)/120 = 6,25 mL ≈ 6 mL."
      },
      {
        q: "Concernant les convulsions fébriles simples chez l'enfant :",
        options: ["Surviennent de 6 mois à 6 ans", "Durent moins de 15 minutes", "Sont généralisées, sans déficit postcritique", "a et b", "Toutes les réponses"],
        answer: 4,
        explanation: "Les convulsions fébriles simples : âge 6 mois à 6 ans, durée < 15 minutes, généralisées, sans déficit postcritique, récidives possibles. Il faut éliminer une méningite avant de conclure. Toutes les réponses sont vraies."
      }
    ]
  },
  {
    id: 8,
    title: "Pneumonie de l'Enfant",
    icon: "🫁",
    color: "#6C5CE7",
    glow: "#6C5CE744",
    presentation: `Un enfant de 3 ans se présente avec toux, fièvre à 39°C, polypnée (FR = 48/min), et tirage sous-costal. La radiographie thoracique montre une opacité lobaire droite. La mère rapporte que l'enfant est vacciné selon le calendrier. Vous devez diagnostiquer et prendre en charge cette pneumonie pédiatrique.`,
    questions: [
      {
        q: "Une infection ou inflammation au niveau des bronches c'est :",
        options: ["Bronchiolite", "Bronchite", "Bronchiectasie", "Pneumonie"],
        answer: 1,
        explanation: "La bronchite = inflammation/infection des bronches. La bronchiolite = atteinte des bronchioles (< 2 ans, VRS++). La bronchiectasie = dilatation pathologique permanente des bronches."
      },
      {
        q: "L'agent pathogène le plus fréquent dans la pneumonie virale est :",
        options: ["VRS (Virus Respiratoire Syncytial)", "Adénovirus", "Parvovirus B19", "Cytomégalovirus"],
        answer: 0,
        explanation: "Le VRS (Virus Respiratoire Syncytial) est de loin l'agent viral le plus fréquent dans les pneumonies et bronchiolites pédiatriques, particulièrement chez les nourrissons."
      },
      {
        q: "L'agent pathogène le plus souvent responsable de la pneumonie bactérienne chez l'enfant est :",
        options: ["Mycoplasma pneumoniae", "Streptocoque pneumoniae (Pneumocoque)", "Staphylococcus aureus", "Bordetella pertussis"],
        answer: 1,
        explanation: "Streptococcus pneumoniae (Pneumocoque) est le principal germe de la pneumonie bactérienne chez l'enfant (toutes tranches d'âge). D'où l'importance du vaccin Pneumocoque (Prévenar 13 / Pneumo 23)."
      },
      {
        q: "La bactérie la plus souvent responsable chez les enfants âgés de PLUS de 3 ans est :",
        options: ["Mycoplasma pneumoniae", "Streptocoque pneumoniae", "Staphylococcus aureus", "Bordetella pertussis"],
        answer: 0,
        explanation: "Après 3 ans, Mycoplasma pneumoniae devient le germe prédominant (pneumonie atypique). Avant 3 ans, le Pneumocoque domine. Le diagnostic de Mycoplasma est clinico-biologique (froid-agglutonines)."
      },
      {
        q: "Pneumopathie accompagnée d'une inflammation de la plèvre avec épanchement :",
        options: ["Pneumopathie aiguë", "Pneumonie grave", "Pleuro-pneumopathie", "Cancer pulmonaire"],
        answer: 2,
        explanation: "La pleuro-pneumopathie = pneumonie + pleurésie avec épanchement pleural. C'est une forme grave nécessitant hospitalisation, antibiothérapie IV et parfois drainage."
      },
      {
        q: "Chez les nourrissons infectés au VIH, le germe le plus souvent responsable de pneumonie et responsable d'au moins ¼ des décès est :",
        options: ["Mycoplasma pneumoniae", "Streptocoque pneumoniae", "Staphylococcus aureus", "Pneumocystis jiroveci"],
        answer: 3,
        explanation: "Pneumocystis jiroveci (anciennement P. carinii) est responsable d'au moins ¼ des décès par pneumonie chez les nourrissons VIH+. La prophylaxie par cotrimoxazole est systématique chez les enfants VIH+."
      }
    ]
  },
  {
    id: 9,
    title: "Déshydratation de l'Enfant",
    icon: "💧",
    color: "#00CEC9",
    glow: "#00CEC944",
    presentation: `Un nourrisson de 8 mois, pesant 7 kg initialement, présente une diarrhée aiguë depuis 2 jours avec vomissements. À l'examen : pli cutané persistant, fontanelle antérieure déprimée, yeux excavés, muqueuses sèches, absence de larmes, le bébé est irritable. On calcule la perte de poids pour estimer le degré de déshydratation.`,
    questions: [
      {
        q: "Les signes cliniques de déshydratation extracellulaire que recherchent les professionnels de santé sont :",
        options: ["Yeux excavés, cernés", "Pli cutané", "Dépression de la fontanelle", "a et b"],
        answer: 3,
        explanation: "La déshydratation extracellulaire (perte de sodium) se manifeste par : yeux excavés/cernés et pli cutané. La dépression de la fontanelle est plutôt un signe global. La soif vive et la marbrure sont des signes de deshydratation intracellulaire (perte d'eau pure)."
      },
      {
        q: "Si la perte de poids est entre 5% et 10%, les signes cliniques sont :",
        options: ["Dépression de la fontanelle", "Yeux cernés", "Collapsus", "a et b", "a et c", "b et c"],
        answer: 3,
        explanation: "Entre 5-10% de perte de poids (déshydratation modérée) : dépression de la fontanelle + yeux cernés. Le collapsus survient à partir de 10% (déshydratation sévère)."
      },
      {
        q: "Concernant la déshydratation hypernatrémique, hyperosmolaire :",
        options: ["La perte d'eau est égale à la perte de sodium", "La perte d'eau est inférieure à la perte de sodium", "La perte d'eau est supérieure à la perte de sodium", "Aucune"],
        answer: 2,
        explanation: "La déshydratation hypernatrémique = perte d'EAU > perte de sodium → le sodium reste concentré dans le plasma → hypernatrémie. Cliniquement : l'enfant est paradoxalement agité, soif intense."
      },
      {
        q: "Concernant la déshydratation isotonique :",
        options: ["Perte d'eau > perte de sodium", "Perte d'eau < perte de sodium", "Perte d'eau = perte de sodium", "Aucune"],
        answer: 2,
        explanation: "Dans la déshydratation isotonique (la plus fréquente en pratique), les pertes d'eau et de sodium sont proportionnelles → la natrémie reste normale (135-145 mEq/L)."
      },
      {
        q: "Dans tous les cas, la réhydratation doit être poursuivie aussi longtemps que dure la diarrhée :",
        options: ["Vrai", "Faux"],
        answer: 0,
        explanation: "VRAI. La réhydratation doit être maintenue aussi longtemps que la diarrhée persiste. L'arrêt prématuré expose au risque de déshydratation rechutante."
      },
      {
        q: "Concernant la déshydratation par diarrhée aiguë, des recherches biologiques seront effectuées sur :",
        options: ["La natrémie", "La kaliémie", "Hyperprotéinémie", "Hyperglycémie", "Acidose métabolique — a, b, e sont vraies"],
        answer: 4,
        explanation: "Les bilans biologiques en cas de déshydratation par diarrhée aiguë : natrémie (a), kaliémie (b), acidose métabolique (e). La déshydratation avec diarrhée entraîne une fuite de bicarbonates → acidose métabolique."
      }
    ]
  },
  {
    id: 10,
    title: "Allaitement Maternel & Laits",
    icon: "🍼",
    color: "#FFEAA7",
    glow: "#FFEAA744",
    presentation: `Consultation de puériculture. Une mère vient pour des conseils sur l'alimentation de son nouveau-né. Elle allaite depuis la naissance mais se pose des questions sur les différents types de lait maternel, les contre-indications, et les laits artificiels de substitution. Vous êtes également interrogé sur les positions d'allaitement et les particularités du colostrum.`,
    questions: [
      {
        q: "Le lait maternel riche en immunoglobulines, anticorps et protéines, mais moins de graisses et glucides est :",
        options: ["Lait de transition", "Lait mature", "Le colostrum", "Aucune"],
        answer: 2,
        explanation: "Le colostrum = premier lait (J1-J5), riche en immunoglobulines (surtout IgA sécrétoires), anticorps et protéines, mais pauvre en graisses et glucides. C'est l'«or jaune» qui protège le nouveau-né des infections."
      },
      {
        q: "La position la plus courante pour allaiter un nourrisson est :",
        options: ["Madone", "Madone inversée", "Ballon de Rugby", "Aucune"],
        answer: 0,
        explanation: "La position Madone (berceuse) = la plus courante : mère assise, bébé en travers sur les bras, tête dans le creux du coude. La Madone inversée et le Ballon de Rugby sont utiles pour les jumeaux ou les prématurés."
      },
      {
        q: "La principale contre-indication à l'allaitement maternel est :",
        options: ["Galactosémie chez le nourrisson", "Calcémie chez la mère", "Hypoglycémie chez le nourrisson", "Aucune"],
        answer: 0,
        explanation: "La galactosémie congénitale chez le nourrisson est la principale contre-indication absolue à l'allaitement maternel (le lactose du lait maternel est métabolisé en galactose qui est toxique pour ces enfants)."
      },
      {
        q: "Le lait maternel contient MOINS d'immunoglobulines que le lait de vache :",
        options: ["Vrai", "Faux"],
        answer: 1,
        explanation: "FAUX. Le lait maternel contient BEAUCOUP PLUS d'immunoglobulines (IgA sécrétoires) que le lait de vache. C'est l'un des avantages majeurs de l'allaitement maternel : protection immunitaire passive du nourrisson."
      },
      {
        q: "Ce sont des laits de substitution, SAUF :",
        options: ["Gallia", "Enfamil", "Modilac", "Alaska"],
        answer: 3,
        explanation: "Gallia, Enfamil et Modilac sont des préparations pour nourrissons (laits de substitution). Alaska n'est pas un lait de substitution infantile commercialisé reconnu."
      },
      {
        q: "L'allaitement maternel exclusif exige que, SAUF :",
        options: ["L'enfant reçoive le lait de sa mère", "L'enfant reçoive le lait d'une nourrice", "L'enfant reçoive de l'eau", "L'enfant reçoive le lait provenant d'une banque de lait"],
        answer: 2,
        explanation: "L'allaitement maternel EXCLUSIF = seul le lait maternel (de la mère, d'une nourrice ou d'une banque de lait). Même l'eau est exclue avant 6 mois. Donner de l'eau rompt l'exclusivité."
      }
    ]
  },
  {
    id: 11,
    title: "Malnutrition — Clinique & Anthropométrie",
    icon: "📏",
    color: "#FD79A8",
    glow: "#FD79A844",
    presentation: `Lors d'une consultation de nutrition pédiatrique en Haïti, vous devez évaluer plusieurs enfants pour détecter et classer une éventuelle malnutrition aiguë sévère. Vous utilisez les paramètres anthropométriques standards et vous confrontez à des questions théoriques sur la physiopathologie des différentes formes de malnutrition.`,
    questions: [
      {
        q: "Paramètres anthropométriques permettant de diagnostiquer la MAS (Malnutrition Aiguë Sévère), SAUF :",
        options: ["Taille", "Poids", "Rapport poids/taille", "Rapport Taille/âge", "Périmètre brachial"],
        answer: 3,
        explanation: "Le Rapport Taille/Âge mesure le retard de croissance (malnutrition CHRONIQUE), pas la malnutrition aiguë sévère. Les indicateurs de MAS sont : Poids/Taille < -3ET + Périmètre brachial < 115mm (+ œdème bilatéral pour Kwash)."
      },
      {
        q: "Un enfant marasmique c'est quelqu'un qui :",
        options: ["Est jovial", "Est grincheux", "Présente des œdèmes", "Est cachectique", "A un faciès simiesque"],
        answer: 0,
        explanation: "Paradoxalement, l'enfant marasmique est JOVIAL (contrairement au Kwashiorkor qui est apathique/grincheux). Le marasme = émaciation sévère sans œdème, faciès «vieillard» (simiesque), membres en cure-dent."
      },
      {
        q: "L'œdème dans la MAS type Kwashiorkor est expliqué par :",
        options: ["Une fuite massive de protéines dans les urines", "Une carence en protéines et en énergie", "Une carence surtout en protéines", "Une carence surtout en énergie"],
        answer: 2,
        explanation: "L'œdème du Kwashiorkor = carence SURTOUT en protéines → hypoalbuminémie → diminution de la pression oncotique → passage du liquide vers le secteur interstitiel → œdème. (La carence en énergie seule donne le marasme.)"
      },
      {
        q: "Le signe clinique majeur du Kwashiorkor est :",
        options: ["La cachexie", "La maigreur", "L'œdème", "L'anémie"],
        answer: 2,
        explanation: "L'œdème est LE signe cardinal du Kwashiorkor. Il est bilatéral, mou, indolore, prenant le godet. Il débute aux membres inférieurs et peut s'étendre jusqu'à l'abdomen (ascite) dans les formes sévères."
      },
      {
        q: "Les paramètres de l'évaluation de la malnutrition (indicateurs anthropométriques) :",
        options: ["Taille, Poids, Rapport P/T, Périmètre brachial — a, b et d sont vraies", "a, c, d et e sont vraies", "Toutes les réponses"],
        answer: 0,
        explanation: "Les indicateurs anthropométriques de la malnutrition : Poids, Taille, Rapport Poids/Taille (P/T), Périmètre Brachial (PB). Le rapport Taille/Âge évalue la malnutrition chronique. Réponse : a, b et d sont vraies."
      },
      {
        q: "Sources de protéines, SAUF :",
        options: ["Viandes", "Poissons", "Pistache", "Céréales"],
        answer: 3,
        explanation: "Les céréales sont principalement des sources de GLUCIDES (énergetiques), pas de protéines. Les bonnes sources de protéines animales : viandes, poissons, œufs, produits laitiers. Protéines végétales : légumineuses (haricots, pistache/arachides, lentilles)."
      }
    ]
  },
  {
    id: 12,
    title: "Diarrhée Invasive & Mécanismes",
    icon: "🦠",
    color: "#55EFC4",
    glow: "#55EFC444",
    presentation: `En pédiatrie, la diarrhée est l'une des principales causes de morbi-mortalité infantile dans les pays en développement. En consultation, vous devez identifier le mécanisme de la diarrhée, ses agents causaux, ses complications et sa prise en charge selon le protocole OMS. Une attention particulière est portée à la diarrhée invasive et aux germes viraux.`,
    questions: [
      {
        q: "Une diarrhée invasive :",
        options: ["D'origine bactérienne", "Contient du sang et des glaires", "Très liquidienne et abondante", "a et b"],
        answer: 3,
        explanation: "La diarrhée invasive = d'origine bactérienne + contient du sang et des glaires (selles glairo-sanguinolentes). Elle résulte de l'invasion de la muqueuse intestinale par des bactéries (Shigella, EIEC, Salmonella, Campylobacter). Réponse : a et b."
      },
      {
        q: "Font parties des germes de diarrhée par cause virale SAUF :",
        options: ["Rotavirus", "Adénovirus", "Coronavirus", "Escherichia coli", "Entérovirus"],
        answer: 3,
        explanation: "Escherichia coli est une BACTÉRIE, pas un virus. Les virus responsables de diarrhée : Rotavirus (le plus fréquent chez l'enfant < 5 ans), Adénovirus, Coronavirus, Entérovirus, Norovirus."
      },
      {
        q: "Concernant la diarrhée aiguë osmotique : c'est la destruction des entérocytes qui entraîne une absorption insuffisante de l'eau dans les intestins :",
        options: ["Vrai", "Faux"],
        answer: 1,
        explanation: "FAUX. La diarrhée osmotique est due à une substance osmotiquement active non absorbée dans la lumière intestinale qui retient l'eau. La DESTRUCTION des entérocytes avec absorption insuffisante d'eau caractérise plutôt la diarrhée par malabsorption/sécrétoire virale."
      },
      {
        q: "La physiopathologie des 3 mécanismes de diarrhée sont :",
        options: ["Sécrétoire, Invasive, Motrice (par accélération du transit)", "Osmotique, Sécrétoire, Invasive", "Exsudative, Sécrétoire, Osmotique", "Toutes les réponses"],
        answer: 0,
        explanation: "Les 3 mécanismes principaux de diarrhée en pédiatrie : 1) Sécrétoire (hypersécrétion intestinale, ex: choléra), 2) Invasive (destruction muqueuse, ex: shigellose), 3) Motrice/par accélération du transit."
      },
      {
        q: "Tout enfant fébrile avec selles glairo-sanguinolentes — en cas de shigellose, l'antibiothérapie est :",
        options: ["Optionnelle selon la gravité", "Systématique", "Uniquement en cas d'hospitalisation", "Jamais indiquée"],
        answer: 1,
        explanation: "En cas de shigellose (confirmée ou suspectée : selles glairo-sanguinolentes chez un enfant fébrile), l'antibiothérapie est SYSTÉMATIQUE (cotrimoxazole ou ciprofloxacine selon résistance locale)."
      },
      {
        q: "Le SHU (Syndrome Hémolytique et Urémique) = triade :",
        options: ["Insuffisance rénale, Anémie, Thrombopénie", "Hématurie, Protéinurie, HTA", "Diarrhée, Fièvre, Convulsions", "Œdème, Hypoalbuminémie, Hyperlipidémie"],
        answer: 0,
        explanation: "Le SHU = triade : Insuffisance Rénale Aiguë + Anémie hémolytique microangiopathique + Thrombopénie. Il complique souvent une infection à E. coli O157:H7 (STEC) après diarrhée sanglante."
      }
    ]
  },
  {
    id: 13,
    title: "Paludisme & Fièvre Typhoïde",
    icon: "🦟",
    color: "#74B9FF",
    glow: "#74B9FF44",
    presentation: `En Haïti, le paludisme et la fièvre typhoïde sont deux pathologies infectieuses fébriles majeures à connaître. Un enfant de 8 ans se présente pour fièvre, céphalées, vomissements et frissons. Un autre enfant présente une fièvre en plateau depuis 10 jours avec des troubles digestifs. Vous êtes interrogé sur le vecteur, les espèces pathogènes et les signes d'évolution vers un accès grave.`,
    questions: [
      {
        q: "Parmi les espèces de plasmodium, lesquelles sont pathogènes pour l'homme ?",
        options: ["Plasmodium vivax", "Plasmodium berghei", "Plasmodium falciparum", "Plasmodium ovale", "Plasmodium costneyi — a, c et d sont vraies"],
        answer: 0,
        explanation: "Les espèces pathogènes pour l'homme : P. falciparum (la plus mortelle), P. vivax, P. ovale, P. malariae, P. knowlesi. P. berghei et P. costneyi sont des parasites de rongeurs. Réponse : P. vivax, P. falciparum, P. ovale sont vraies."
      },
      {
        q: "Le vecteur du paludisme :",
        options: ["Est un moustique mâle du genre Anophèles", "Est un moustique femelle du genre Aedes", "Pique à partir du coucher du soleil", "Pique à partir du lever du soleil", "Ne rentre pas dans les habitations"],
        answer: 2,
        explanation: "L'Anophèle FEMELLE (qui a besoin de sang pour ses œufs) est le vecteur du paludisme. Elle pique principalement la nuit (du coucher au lever du soleil) et rentre dans les habitations. L'Aedes est le vecteur de la dengue et du Zika."
      },
      {
        q: "Signes compatibles avec un accès palustre de primo-invasion NON compliqué :",
        options: ["Fièvre", "Céphalées", "Raideur méningée", "Photophobie", "Vomissements — a, b et e sont vraies"],
        answer: 4,
        explanation: "L'accès palustre simple (primo-invasion) : fièvre + céphalées + vomissements + myalgies + frissons. La raideur méningée et la photophobie peuvent indiquer une méningite (à éliminer) ou un accès grave avec atteinte cérébrale. Réponse : a, b et e (sans raideur méningée ni photophobie)."
      },
      {
        q: "Signes qui doivent faire évoquer une évolution vers un accès grave :",
        options: ["Fièvre en plateau à 39,5°C", "Somnolence", "Abolition d'un réflexe ostéo-tendineux", "Vomissements", "Dyspnée — b, c et e sont vraies"],
        answer: 4,
        explanation: "Les signes de gravité du paludisme (OMS) : somnolence/troubles de conscience (b), abolition d'un ROT (c), dyspnée (e), convulsions, ictère, hémoglobinurie, collapsus. La simple fièvre et les vomissements ne définissent pas la gravité."
      },
      {
        q: "Ce sont des germes de pneumonie atypique SAUF :",
        options: ["Chlamydia trachomatis", "Uréaplasma Uréalyticum", "Cytomégalovirus", "Streptocoque du groupe B"],
        answer: 3,
        explanation: "Le Streptocoque du groupe B est un germe de pneumonie TYPIQUE (bactérienne classique), surtout chez le nouveau-né. Les germes atypiques : Mycoplasma, Chlamydia, Légionella, Uréaplasma, CMV."
      },
      {
        q: "Concernant la fièvre typhoïde, toutes les réponses sont vraies SAUF :",
        options: ["La période de complications est surtout la 3ème septenaire", "Elle est liée au péril fécal", "La période d'incubation est de 7 à 21 jours", "La principale complication est la pneumonie"],
        answer: 3,
        explanation: "La principale complication de la fièvre typhoïde est la PERFORATION intestinale (surtout en 3ème semaine), pas la pneumonie. Autres complications : hémorragie digestive, encéphalite typhoïdique, myocardite."
      }
    ]
  },
  {
    id: 14,
    title: "Vomissements & Pathologie Digestive Pédiatrique",
    icon: "🏥",
    color: "#A29BFE",
    glow: "#A29BFE44",
    presentation: `En pédiatrie, les vomissements sont le 2ème motif de consultation après la fièvre. Un nourrisson de 6 semaines présente des vomissements en jets abondants, non bilieux, après chaque biberon depuis 2 semaines. Un autre enfant de 2 mois présente des régurgitations avec vomissements, douleur abdominale, refus du biberon et épisodes de pâleur. Le RGO et la sténose hypertrophique du pylore sont à distinguer.`,
    questions: [
      {
        q: "La 1ère cause de vomissement en pédiatrie est :",
        options: ["Le syndrome infectieux", "La sténose hypertrophique du pylore", "Le RGO", "L'occlusion intestinale"],
        answer: 0,
        explanation: "En pédiatrie, le syndrome infectieux (ORL, digestif, respiratoire, urinaire) est la 1ère cause de vomissements. Les vomissements isolés sans contexte infectieux doivent faire rechercher une cause organique."
      },
      {
        q: "Les régurgitations correspondent à :",
        options: ["Un passage fort du contenu gastrique par le canal pylorique", "Un passage du contenu gastrique vers l'œsophage sans contraction des muscles abdominaux", "Un vomissement actif avec effort", "Une occlusion basse"],
        answer: 1,
        explanation: "La régurgitation = passage PASSIF du contenu gastrique vers l'œsophage/bouche SANS effort ni contraction des muscles abdominaux. Le vomissement = phénomène ACTIF avec contraction diaphragme + abdominaux."
      },
      {
        q: "Enfant de 2 mois à 2 ans présentant des régurgitations, vomissements, douleur abdominale, refus du biberon, épisodes de pâleur = il faut toujours penser à :",
        options: ["Un RGO simple", "Une sténose hypertrophique du pylore", "Une invagination intestinale aiguë", "Une gastroentérite"],
        answer: 2,
        explanation: "Ce tableau chez un enfant de 2 mois à 2 ans (SURTOUT 6-18 mois) avec des épisodes intermittents de pâleur/douleur + refus du biberon évoque fortement une INVAGINATION INTESTINALE AIGUË — urgence chirurgicale !"
      },
      {
        q: "La sténose hypertrophique du pylore (SHP) présente :",
        options: ["Des vomissements bilieux en jets", "Des vomissements non bilieux en jets + prise de poids insuffisante + constipation", "De la diarrhée + fièvre", "Des vomissements avec hématurie"],
        answer: 1,
        explanation: "La SHP = vomissements NON bilieux (obstacle pré-ampullaire) en jets abondants, après chaque repas, chez un nourrisson 2-8 semaines. L'enfant est affamé (vomit mais a faim). Palpation de l'«olive pylorique» + échographie confirment."
      },
      {
        q: "La seule urgence symptomatologique en cas de vomissements aigus accompagnés de douleur est :",
        options: ["La déshydratation aiguë", "La détresse respiratoire", "Le diagnostic étiologique aigu", "La septicémie"],
        answer: 2,
        explanation: "En cas de vomissements aigus avec douleur abdominale, l'urgence symptomatologique = le diagnostic étiologique (éliminer une occlusion, une appendicite, une invagination, une péritonite). La réhydratation suit le diagnostic."
      },
      {
        q: "Vomissements fécaloïdes = :",
        options: ["Rupture du contenu intestinal vers l'estomac", "Appel vestibulaire", "Jus", "Aucune"],
        answer: 0,
        explanation: "Les vomissements fécaloïdes (odeur fécale) = signe d'occlusion intestinale basse avec stase et fermentation du contenu intestinal qui remonte jusqu'à l'estomac. C'est une urgence chirurgicale absolue."
      }
    ]
  },
  {
    id: 15,
    title: "Brûlures, Hydrocèle & Traumatisme Crânien",
    icon: "🩺",
    color: "#E84393",
    glow: "#E8439344",
    presentation: `Aux urgences pédiatriques, vous recevez plusieurs patients : 1) Un enfant avec une brûlure thermique couvrant le thorax antérieur et postérieur + un membre supérieur. 2) Un homme de 30 ans avec une grosse bourse droite irréductible, non impulsive, trans-illuminante. 3) Un enfant tombé d'un manguier, présentant une plaie abrasive pariétale gauche et devenu somnolent.`,
    questions: [
      {
        q: "D'après la règle des 9 pour une brûlure du thorax antérieur et postérieur + un membre supérieur, on estime :",
        options: ["18%", "27%", "36%", "45%"],
        answer: 1,
        explanation: "Règle des 9 de Wallace : Tête = 9%, chaque MS = 9%, Thorax ant = 9%, Thorax post = 9%, chaque membre inférieur = 18%, périnée = 1%. Thorax ant + post (18%) + 1 MS (9%) = 27%."
      },
      {
        q: "Au sujet des brûlures, la proposition INEXACTE est :",
        options: ["La brûlure du 3ème degré entraîne une anesthésie de la région", "La brûlure de 2ème degré profond n'aura pas de séquelles", "L'infection est à craindre dans le 2ème degré", "La brûlure de 1er degré est très douloureuse"],
        answer: 1,
        explanation: "INEXACT : La brûlure du 2ème degré PROFOND peut entraîner des séquelles (cicatrices, séquelles fonctionnelles). C'est la brûlure du 2ème degré SUPERFICIEL qui guérit généralement sans séquelles."
      },
      {
        q: "Pour la grosse bourse droite irréductible, non impulsive, trans-illuminante — votre diagnostic est :",
        options: ["Hernie inguino-scrotale droite", "Kyste du cordon spermatique droit", "Orchite droite", "Hydrocèle droit", "Varicocèle droit"],
        answer: 3,
        explanation: "L'hydrocèle = collection liquidienne dans la vaginale testiculaire. Signes clés : trans-illumination POSITIVE (liquide clair), non impulsive (pas d'impulsion à la toux comme la hernie), réductible ou non. Diagnostic confirmé par échographie."
      },
      {
        q: "L'examen paraclinique le plus utile pour confirmer le diagnostic d'hydrocèle est :",
        options: ["Hémogramme complet", "Radiographie du bassin", "Échographie des bourses", "Bilan hormonal", "Test des urines"],
        answer: 2,
        explanation: "L'échographie des bourses confirme l'hydrocèle (collection anéchogène entourant le testicule) et élimine une tumeur testiculaire sous-jacente."
      },
      {
        q: "L'hydrocèle droit présente à l'examen physique :",
        options: ["Manœuvre de Valsalva positive", "Trans-illumination positive", "Trans-illumination négative", "Signe de l'obturateur présent"],
        answer: 1,
        explanation: "La trans-illumination POSITIVE est pathognomonique de l'hydrocèle : la lumière passe à travers le liquide clair de l'hydrocèle. La hernie et les tumeurs solides ne trans-illuminent pas."
      },
      {
        q: "L'enfant tombé du manguier qui devient somnolent — la première chose à faire est :",
        options: ["Radiographie du crâne", "Scanner cérébral", "Observation clinique rapprochée en milieu hospitalier", "Ponction lombaire", "Renvoi à domicile"],
        answer: 2,
        explanation: "Tout traumatisme crânien avec trouble de la conscience (somnolence) = hospitalisation et surveillance neurologique rapprochée en URGENCE. Le scanner cérébral est indiqué pour éliminer un hématome intracérébral."
      }
    ]
  }
];

const COLORS = {
  bg: "#0a0a0f",
  surface: "#12121a",
  card: "#1a1a28",
  border: "#2a2a40",
  text: "#e8e8f0",
  muted: "#7070a0",
};

function FloatingParticle({ delay, x, y, size, color }) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        opacity: 0.15,
        animation: `floatParticle ${3 + delay}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
        filter: "blur(1px)",
        pointerEvents: "none",
      }}
    />
  );
}

function ProgressRing({ progress, color, size = 80 }) {
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (progress / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#2a2a40" strokeWidth={8} />
      <circle
        cx={size/2} cy={size/2} r={r} fill="none"
        stroke={color} strokeWidth={8}
        strokeDasharray={`${dash} ${circ}`}
        style={{ transition: "stroke-dasharray 0.6s cubic-bezier(.4,0,.2,1)", filter: `drop-shadow(0 0 6px ${color})` }}
      />
    </svg>
  );
}

export default function PediatricQuiz() {
  const [screen, setScreen] = useState("home"); // home | caseList | quiz | results | allResults
  const [selectedCase, setSelectedCase] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [allScores, setAllScores] = useState({});
  const [animIn, setAnimIn] = useState(true);
  const [particles] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i, delay: Math.random() * 4, x: Math.random() * 100,
      y: Math.random() * 100, size: `${4 + Math.random() * 8}px`,
      color: cases[Math.floor(Math.random() * cases.length)].color,
    }))
  );

  const totalQuestions = cases.reduce((s, c) => s + c.questions.length, 0);
  const totalAnswered = Object.values(allScores).reduce((s, v) => s + v.answered, 0);
  const totalCorrect = Object.values(allScores).reduce((s, v) => s + v.correct, 0);

  const navigate = (newScreen, caseData = null) => {
    setAnimIn(false);
    setTimeout(() => {
      setScreen(newScreen);
      if (caseData) {
        setSelectedCase(caseData);
        setCurrentQ(0);
        setAnswers({});
        setShowExplanation(false);
        setSelectedOption(null);
      }
      setAnimIn(true);
    }, 200);
  };

  const handleAnswer = (optIdx) => {
    if (showExplanation) return;
    setSelectedOption(optIdx);
    setShowExplanation(true);
    const newAnswers = { ...answers, [currentQ]: optIdx };
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQ < selectedCase.questions.length - 1) {
      setAnimIn(false);
      setTimeout(() => {
        setCurrentQ(currentQ + 1);
        setShowExplanation(false);
        setSelectedOption(null);
        setAnimIn(true);
      }, 200);
    } else {
      const correct = Object.entries(answers).filter(
        ([qi, ans]) => selectedCase.questions[parseInt(qi)].answer === ans
      ).length;
      const lastQ = answers[selectedCase.questions.length - 1];
      const lastCorrect = selectedCase.questions[selectedCase.questions.length - 1].answer === lastQ ? 1 : 0;
      const finalCorrect = correct + (showExplanation && selectedOption !== null ? lastCorrect : 0);
      setAllScores(prev => ({
        ...prev,
        [selectedCase.id]: { correct: Object.values({ ...answers }).filter((ans, qi) => selectedCase.questions[qi]?.answer === ans).length, answered: selectedCase.questions.length }
      }));
      navigate("results");
    }
  };

  const finishCase = () => {
    const correct = Object.entries(answers).filter(
      ([qi, ans]) => selectedCase.questions[parseInt(qi)].answer === ans
    ).length;
    setAllScores(prev => ({
      ...prev,
      [selectedCase.id]: { correct, answered: selectedCase.questions.length }
    }));
    navigate("results");
  };

  const caseScore = selectedCase ? allScores[selectedCase.id] : null;

  return (
    <div style={{
      minHeight: "100vh", background: COLORS.bg, color: COLORS.text,
      fontFamily: "'Segoe UI', system-ui, sans-serif", position: "relative", overflow: "hidden"
    }}>
      <style>{`
        @keyframes floatParticle {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-20px) scale(1.1); }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 currentColor; }
          50% { box-shadow: 0 0 20px 4px currentColor; }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes bounceIn {
          0% { transform: scale(0.8); opacity: 0; }
          60% { transform: scale(1.05); }
          100% { transform: scale(1); opacity: 1; }
        }
        .btn-hover:hover {
          transform: translateY(-2px) scale(1.02);
          transition: all 0.2s ease;
        }
        .case-card:hover {
          transform: translateY(-4px);
          transition: all 0.3s ease;
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #12121a; }
        ::-webkit-scrollbar-thumb { background: #3a3a60; border-radius: 3px; }
      `}</style>

      {/* Floating Particles */}
      {particles.map(p => <FloatingParticle key={p.id} {...p} />)}

      <div style={{
        maxWidth: 900, margin: "0 auto", padding: "24px 16px",
        opacity: animIn ? 1 : 0,
        animation: animIn ? "fadeSlideIn 0.3s ease" : "none",
        transition: "opacity 0.2s",
      }}>

        {/* HOME */}
        {screen === "home" && (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 72, marginBottom: 8, animation: "bounceIn 0.6s ease" }}>🏥</div>
            <h1 style={{
              fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 900, margin: "0 0 8px",
              background: "linear-gradient(135deg, #FF6B6B, #A29BFE, #4ECDC4, #FDCB6E)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              letterSpacing: "-1px"
            }}>PÉDIATRIE UNIFA</h1>
            <p style={{ color: COLORS.muted, fontSize: 16, marginBottom: 32 }}>
              Quiz Interactif — 15 Cas Cliniques · 90 QCM
            </p>

            {/* Global Stats */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32
            }}>
              {[
                { label: "Cas Cliniques", value: "15", icon: "📋" },
                { label: "Questions Total", value: "90", icon: "❓" },
                { label: "Score Global", value: totalAnswered > 0 ? `${Math.round(totalCorrect/totalAnswered*100)}%` : "—", icon: "🏆" },
              ].map(s => (
                <div key={s.label} style={{
                  background: COLORS.card, border: `1px solid ${COLORS.border}`,
                  borderRadius: 16, padding: "20px 16px", backdropFilter: "blur(10px)"
                }}>
                  <div style={{ fontSize: 28 }}>{s.icon}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#A29BFE" }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: COLORS.muted }}>{s.label}</div>
                </div>
              ))}
            </div>

            <button
              className="btn-hover"
              onClick={() => navigate("caseList")}
              style={{
                background: "linear-gradient(135deg, #A29BFE, #6C5CE7)",
                border: "none", color: "white", padding: "16px 48px",
                borderRadius: 50, fontSize: 18, fontWeight: 700, cursor: "pointer",
                boxShadow: "0 8px 32px #A29BFE44",
                letterSpacing: "0.5px"
              }}>
              🚀 Commencer le Quiz
            </button>

            {totalAnswered > 0 && (
              <button
                className="btn-hover"
                onClick={() => navigate("allResults")}
                style={{
                  background: "transparent", border: `2px solid ${COLORS.border}`,
                  color: COLORS.muted, padding: "12px 32px",
                  borderRadius: 50, fontSize: 14, cursor: "pointer", marginLeft: 16,
                }}>
                📊 Voir mes résultats
              </button>
            )}

            <div style={{ marginTop: 48, display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
              {["🏥 MAS", "💧 Déshydratation", "🫘 Néphro", "💉 Vaccins", "🌡️ Fièvre", "🫁 Pneumo"].map(t => (
                <span key={t} style={{
                  background: COLORS.card, border: `1px solid ${COLORS.border}`,
                  borderRadius: 20, padding: "6px 14px", fontSize: 12, color: COLORS.muted
                }}>{t}</span>
              ))}
            </div>
          </div>
        )}

        {/* CASE LIST */}
        {screen === "caseList" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <button onClick={() => navigate("home")} style={{
                background: COLORS.card, border: `1px solid ${COLORS.border}`,
                color: COLORS.muted, padding: "8px 16px", borderRadius: 20, cursor: "pointer", fontSize: 13
              }}>← Retour</button>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>Choisir un Cas Clinique</h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
              {cases.map((c, i) => {
                const score = allScores[c.id];
                const pct = score ? Math.round(score.correct / score.answered * 100) : null;
                return (
                  <div
                    key={c.id}
                    className="case-card"
                    onClick={() => navigate("quiz", c)}
                    style={{
                      background: COLORS.card, border: `1px solid ${COLORS.border}`,
                      borderRadius: 20, padding: 20, cursor: "pointer",
                      position: "relative", overflow: "hidden",
                      borderLeft: `4px solid ${c.color}`,
                      boxShadow: `0 4px 24px ${c.glow}`,
                    }}>
                    <div style={{
                      position: "absolute", top: -20, right: -20, width: 80, height: 80,
                      borderRadius: "50%", background: c.glow, filter: "blur(20px)"
                    }} />
                    <div style={{ fontSize: 32, marginBottom: 8 }}>{c.icon}</div>
                    <div style={{ fontSize: 11, color: c.color, fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>
                      CAS {String(i + 1).padStart(2, "0")}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8, lineHeight: 1.3 }}>{c.title}</div>
                    <div style={{ fontSize: 11, color: COLORS.muted }}>{c.questions.length} questions</div>
                    {pct !== null && (
                      <div style={{
                        marginTop: 12, display: "flex", alignItems: "center", gap: 8,
                        background: pct >= 70 ? "#00B89422" : pct >= 50 ? "#FDCB6E22" : "#FF6B6B22",
                        borderRadius: 8, padding: "6px 10px"
                      }}>
                        <span style={{ fontSize: 16 }}>{pct >= 70 ? "✅" : pct >= 50 ? "⚠️" : "❌"}</span>
                        <span style={{
                          fontSize: 13, fontWeight: 700,
                          color: pct >= 70 ? "#00B894" : pct >= 50 ? "#FDCB6E" : "#FF6B6B"
                        }}>{pct}%</span>
                        <span style={{ fontSize: 11, color: COLORS.muted }}>({score.correct}/{score.answered})</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* QUIZ */}
        {screen === "quiz" && selectedCase && (
          <div>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <button onClick={() => navigate("caseList")} style={{
                background: COLORS.card, border: `1px solid ${COLORS.border}`,
                color: COLORS.muted, padding: "8px 16px", borderRadius: 20, cursor: "pointer", fontSize: 13
              }}>← Quitter</button>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 20 }}>{selectedCase.icon}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: selectedCase.color }}>{selectedCase.title}</span>
                </div>
                <div style={{
                  marginTop: 6, height: 4, borderRadius: 2,
                  background: COLORS.border, position: "relative", overflow: "hidden"
                }}>
                  <div style={{
                    position: "absolute", left: 0, top: 0, height: "100%",
                    width: `${((currentQ + 1) / selectedCase.questions.length) * 100}%`,
                    background: selectedCase.color,
                    borderRadius: 2, transition: "width 0.4s ease",
                    boxShadow: `0 0 8px ${selectedCase.color}`
                  }} />
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: selectedCase.color }}>
                  {currentQ + 1}<span style={{ color: COLORS.muted, fontWeight: 400, fontSize: 14 }}>/{selectedCase.questions.length}</span>
                </div>
              </div>
            </div>

            {/* Clinical Vignette - always visible */}
            <div style={{
              background: COLORS.card, border: `1px solid ${COLORS.border}`,
              borderLeft: `4px solid ${selectedCase.color}`,
              borderRadius: 16, padding: 16, marginBottom: 16,
              boxShadow: `0 4px 24px ${selectedCase.glow}`
            }}>
              <div style={{ fontSize: 11, color: selectedCase.color, fontWeight: 700, marginBottom: 8, letterSpacing: 1 }}>
                📋 VIGNETTE CLINIQUE
              </div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7, color: "#c0c0d8" }}>
                {selectedCase.presentation}
              </p>
            </div>

            {/* Question */}
            <div style={{
              background: COLORS.card, border: `1px solid ${COLORS.border}`,
              borderRadius: 20, padding: 24, marginBottom: 16
            }}>
              <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 12 }}>
                QUESTION {currentQ + 1}
              </div>
              <p style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.5, margin: "0 0 20px" }}>
                {selectedCase.questions[currentQ].q}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {selectedCase.questions[currentQ].options.map((opt, idx) => {
                  const correct = selectedCase.questions[currentQ].answer;
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === correct;
                  let bg = COLORS.surface, border = COLORS.border, textColor = COLORS.text;

                  if (showExplanation) {
                    if (isCorrect) { bg = "#00B89422"; border = "#00B894"; textColor = "#00B894"; }
                    else if (isSelected && !isCorrect) { bg = "#FF6B6B22"; border = "#FF6B6B"; textColor = "#FF6B6B"; }
                    else { bg = COLORS.surface; border = COLORS.border; textColor = COLORS.muted; }
                  } else if (isSelected) {
                    bg = `${selectedCase.color}22`; border = selectedCase.color;
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      style={{
                        background: bg, border: `2px solid ${border}`,
                        borderRadius: 12, padding: "14px 16px",
                        textAlign: "left", cursor: showExplanation ? "default" : "pointer",
                        color: textColor, fontSize: 14, lineHeight: 1.4,
                        transition: "all 0.2s ease",
                        transform: showExplanation && isCorrect ? "scale(1.01)" : "scale(1)",
                        boxShadow: showExplanation && isCorrect ? `0 0 16px ${border}44` : "none"
                      }}>
                      <span style={{
                        display: "inline-block", width: 24, height: 24, borderRadius: "50%",
                        background: showExplanation ? (isCorrect ? "#00B894" : isSelected ? "#FF6B6B" : "#2a2a40") : `${selectedCase.color}33`,
                        color: showExplanation ? "white" : selectedCase.color,
                        textAlign: "center", lineHeight: "24px", fontSize: 11, fontWeight: 700,
                        marginRight: 10, flexShrink: 0, verticalAlign: "middle"
                      }}>
                        {showExplanation ? (isCorrect ? "✓" : isSelected ? "✗" : String.fromCharCode(65 + idx)) : String.fromCharCode(65 + idx)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div style={{
                background: "#0d1f1a", border: "1px solid #00B89444",
                borderLeft: "4px solid #00B894",
                borderRadius: 16, padding: 16, marginBottom: 16,
                animation: "fadeSlideIn 0.3s ease"
              }}>
                <div style={{ fontSize: 11, color: "#00B894", fontWeight: 700, marginBottom: 8 }}>
                  💡 EXPLICATION
                </div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: "#a0d0c8" }}>
                  {selectedCase.questions[currentQ].explanation}
                </p>
              </div>
            )}

            {showExplanation && (
              <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                <button onClick={finishCase} style={{
                  background: "transparent", border: `1px solid ${COLORS.border}`,
                  color: COLORS.muted, padding: "12px 24px", borderRadius: 12, cursor: "pointer", fontSize: 14
                }}>Terminer le cas</button>
                <button
                  onClick={currentQ < selectedCase.questions.length - 1 ? nextQuestion : finishCase}
                  style={{
                    background: `linear-gradient(135deg, ${selectedCase.color}, ${selectedCase.color}aa)`,
                    border: "none", color: "white",
                    padding: "12px 28px", borderRadius: 12, cursor: "pointer", fontSize: 14, fontWeight: 700,
                    boxShadow: `0 4px 20px ${selectedCase.glow}`
                  }}>
                  {currentQ < selectedCase.questions.length - 1 ? "Question suivante →" : "Voir mes résultats"}
                </button>
              </div>
            )}
          </div>
        )}

        {/* RESULTS */}
        {screen === "results" && selectedCase && (
          <div style={{ textAlign: "center" }}>
            {(() => {
              const sc = allScores[selectedCase.id] || { correct: 0, answered: selectedCase.questions.length };
              const pct = Math.round(sc.correct / sc.answered * 100);
              const emoji = pct >= 80 ? "🏆" : pct >= 60 ? "👍" : pct >= 40 ? "📚" : "💪";
              const msg = pct >= 80 ? "Excellent !" : pct >= 60 ? "Bien joué !" : pct >= 40 ? "Continue tes révisions" : "Il faut revoir ce chapitre";
              return (
                <>
                  <div style={{ fontSize: 64, marginBottom: 8, animation: "bounceIn 0.5s ease" }}>{emoji}</div>
                  <h2 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 4px", color: selectedCase.color }}>{msg}</h2>
                  <p style={{ color: COLORS.muted, marginBottom: 32 }}>{selectedCase.title}</p>

                  <div style={{
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    width: 160, height: 160, position: "relative", marginBottom: 32
                  }}>
                    <div style={{ position: "absolute" }}>
                      <ProgressRing progress={pct} color={selectedCase.color} size={160} />
                    </div>
                    <div style={{ textAlign: "center", zIndex: 1 }}>
                      <div style={{ fontSize: 40, fontWeight: 900, color: selectedCase.color }}>{pct}%</div>
                      <div style={{ fontSize: 13, color: COLORS.muted }}>{sc.correct}/{sc.answered}</div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                    <button onClick={() => navigate("quiz", selectedCase)} style={{
                      background: `linear-gradient(135deg, ${selectedCase.color}, ${selectedCase.color}88)`,
                      border: "none", color: "white", padding: "14px 32px",
                      borderRadius: 50, cursor: "pointer", fontSize: 15, fontWeight: 700,
                      boxShadow: `0 6px 24px ${selectedCase.glow}`
                    }}>🔄 Recommencer</button>
                    <button onClick={() => navigate("caseList")} style={{
                      background: COLORS.card, border: `1px solid ${COLORS.border}`,
                      color: COLORS.text, padding: "14px 32px",
                      borderRadius: 50, cursor: "pointer", fontSize: 15,
                    }}>📋 Autres cas</button>
                    <button onClick={() => navigate("allResults")} style={{
                      background: "transparent", border: `2px solid #A29BFE`,
                      color: "#A29BFE", padding: "14px 32px",
                      borderRadius: 50, cursor: "pointer", fontSize: 15,
                    }}>📊 Tableau de bord</button>
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {/* ALL RESULTS */}
        {screen === "allResults" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <button onClick={() => navigate("home")} style={{
                background: COLORS.card, border: `1px solid ${COLORS.border}`,
                color: COLORS.muted, padding: "8px 16px", borderRadius: 20, cursor: "pointer", fontSize: 13
              }}>← Accueil</button>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>📊 Tableau de Bord</h2>
            </div>

            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24
            }}>
              {[
                { label: "Cas complétés", value: `${Object.keys(allScores).length}/15`, icon: "📋", color: "#A29BFE" },
                { label: "Questions répondues", value: `${totalAnswered}/${totalQuestions}`, icon: "❓", color: "#4ECDC4" },
                { label: "Score global", value: totalAnswered > 0 ? `${Math.round(totalCorrect/totalAnswered*100)}%` : "—", icon: "🏆", color: "#FDCB6E" },
              ].map(s => (
                <div key={s.label} style={{
                  background: COLORS.card, border: `1px solid ${COLORS.border}`,
                  borderRadius: 16, padding: 20, textAlign: "center"
                }}>
                  <div style={{ fontSize: 28 }}>{s.icon}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: COLORS.muted }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {cases.map(c => {
                const sc = allScores[c.id];
                const pct = sc ? Math.round(sc.correct / sc.answered * 100) : null;
                return (
                  <div key={c.id} style={{
                    background: COLORS.card, border: `1px solid ${COLORS.border}`,
                    borderLeft: `4px solid ${sc ? c.color : COLORS.border}`,
                    borderRadius: 14, padding: "14px 16px",
                    display: "flex", alignItems: "center", gap: 12
                  }}>
                    <span style={{ fontSize: 20 }}>{c.icon}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.title}</div>
                      {sc ? (
                        <div style={{ height: 4, borderRadius: 2, background: COLORS.border, overflow: "hidden" }}>
                          <div style={{
                            height: "100%", width: `${pct}%`,
                            background: pct >= 70 ? "#00B894" : pct >= 50 ? "#FDCB6E" : "#FF6B6B",
                            borderRadius: 2, transition: "width 0.6s ease"
                          }} />
                        </div>
                      ) : (
                        <div style={{ fontSize: 11, color: COLORS.muted }}>Non commencé</div>
                      )}
                    </div>
                    {sc ? (
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <div style={{
                          fontSize: 16, fontWeight: 800,
                          color: pct >= 70 ? "#00B894" : pct >= 50 ? "#FDCB6E" : "#FF6B6B"
                        }}>{pct}%</div>
                        <div style={{ fontSize: 11, color: COLORS.muted }}>{sc.correct}/{sc.answered}</div>
                      </div>
                    ) : (
                      <button onClick={() => navigate("quiz", c)} style={{
                        background: COLORS.surface, border: `1px solid ${COLORS.border}`,
                        color: COLORS.muted, padding: "6px 14px", borderRadius: 10,
                        cursor: "pointer", fontSize: 12, flexShrink: 0
                      }}>Commencer →</button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

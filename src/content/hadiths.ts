import type { Hadith } from "@/lib/types";
import { BATCHES } from "./batches";
import { VERIFIED } from "./verified.gen";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CONTENU RELIGIEUX INITIAL — 12 hadiths
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Choisis parmi des hadiths très largement connus, rapportés dans les
 *    recueils de référence (références : numérotation de sunnah.com).
 *  • Le texte arabe, la traduction française, la translittération, les
 *    références, les degrés et surtout les EXPLICATIONS (commentaire pédagogique,
 *    jamais une parole du Prophète ﷺ) doivent être relus et validés par une
 *    personne compétente avant toute diffusion large. Voir docs/CONTENU.md.
 *  • Les questions sont générées à partir de ces champs (src/lib/quiz.ts).
 * ─────────────────────────────────────────────────────────────────────────────
 */

const N = " "; // espace insécable : garde « , : » et les guillemets collés au mot

const CORE: Hadith[] = [
  // ─────────────────────────────────────────────────────────── 1
  {
    id: "les-actes-valent-par-les-intentions",
    title: "Les actes valent par les intentions",
    themes: ["Sincérité", "Foi"],
    narrator: "ʿUmar ibn al-Khaṭṭāb (qu'Allah l'agrée)",
    intro: "Avant d'agir, regarde dans ton cœur : pourquoi le fais-tu ?",
    extractAr: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
    arabic:
      "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَتَزَوَّجُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ",
    translit:
      "Innamā l-aʿmālu bi-n-niyyāt, wa innamā li-kulli mri'in mā nawā. Fa-man kānat hijratuhu ilā Llāhi wa Rasūlihi fa-hijratuhu ilā Llāhi wa Rasūlih, wa man kānat hijratuhu li-dunyā yuṣībuhā awi mra'atin yatazawwajuhā fa-hijratuhu ilā mā hājara ilayh.",
    french:
      "Les actes ne valent que par les intentions, et chacun n'aura que ce qu'il a eu l'intention de faire. Celui dont l'émigration était pour Allah et Son Messager, son émigration est pour Allah et Son Messager. Et celui dont l'émigration était pour des biens de ce monde qu'il voulait acquérir, ou pour une femme qu'il voulait épouser, son émigration est pour ce vers quoi il a émigré.",
    references: [
      { collection: "Sahih Al-Bukhari", number: "1", note: "version un peu plus courte (sans la 1re partie sur la hijra vers Allah)" },
      { collection: "Sahih Muslim", number: "1907", note: "texte complet, à quelques variantes de mots près" },
      { collection: "Sunan Abu Dawud", number: "2201", note: "texte identique mot à mot à celui affiché" },
    ],
    grade: "Sahih",
    gradeNote: "Rapporté par al-Bukhari et Muslim (muttafaq ʿalayh) ; ṣaḥīḥ aussi chez Abu Dawud.",
    explanation:
      "Ce hadith est l'un des fondements de la religion : il enseigne que la valeur d'une action ne dépend pas seulement de son apparence, mais de ce qui l'anime dans le cœur. Il est prononcé à propos de l'émigration (hijra) vers Médine : deux personnes pouvaient faire le même voyage, l'une pour plaire à Allah, l'autre pour un avantage de ce monde. De nombreux savants le considèrent comme l'un des hadiths les plus importants, et l'imam an-Nawawi l'a placé en tête de ses « Quarante hadiths ». (Commentaire pédagogique : ce paragraphe n'est pas une parole du Prophète ﷺ.)",
    lesson:
      "Une même action peut avoir des valeurs très différentes selon l'intention qui l'accompagne. Il faut donc rectifier son intention, avant et pendant l'action, pour qu'elle soit sincèrement pour Allah.",
    example:
      "Tu travailles dur : si tu le fais en cherchant à gagner un revenu licite pour subvenir aux besoins de ta famille et plaire à Allah, ce travail devient une adoration. Tu aides un voisin : tu peux le faire par habitude… ou en te rappelant que tu cherches la satisfaction d'Allah.",
    reflection:
      "Aujourd'hui, choisis une action ordinaire (un repas, un trajet, un travail) et renouvelle consciemment ton intention avant de la faire : « Je le fais pour Allah ».",
    quiz: {
      gist: "La valeur d'un acte dépend de l'intention sincère qui l'accompagne.",
      wrongGists: [
        "Seul compte le résultat visible d'une action, quelle que soit l'intention.",
        "Il suffit d'avoir une bonne intention pour que n'importe quel acte soit permis.",
        "Les actes ne comptent que s'ils sont accomplis en public.",
      ],
      vocab: [
        {
          term: "intentions",
          definition: "Ce que l'on se propose dans son cœur en accomplissant un acte",
          wrong: [
            "Les paroles prononcées à voix haute avant d'agir",
            "Le résultat que l'on obtient à la fin d'une action",
          ],
        },
        {
          term: "émigration",
          definition: "Le départ de La Mecque vers Médine pour préserver sa foi et rejoindre le Prophète ﷺ",
          wrong: ["Un pèlerinage annuel vers la Kaaba", "Un voyage entrepris uniquement pour le commerce"],
        },
      ],
      trueFalse: [
        {
          statement:
            "Selon ce hadith, deux personnes qui font le même geste peuvent avoir des valeurs différentes auprès d'Allah, selon leur intention.",
          answer: true,
          why: "« Chacun n'aura que ce qu'il a eu l'intention de faire » : l'intention distingue les actes.",
        },
        {
          statement: "Ce hadith dit que l'intention n'a aucune importance si l'acte paraît bon.",
          answer: false,
          why: "C'est l'inverse : « les actes ne valent que par les intentions ».",
        },
      ],
      comprehension: [
        {
          q: "Que signifie « chacun n'aura que ce qu'il a eu l'intention de faire » ?",
          options: [
            "Chacun reçoit selon ce qu'il visait réellement par son acte",
            "Tout le monde reçoit la même récompense",
            "La récompense dépend uniquement du nombre d'actes",
          ],
          correct: 0,
          why: "Le résultat spirituel d'un acte suit l'objectif réel de celui qui l'accomplit.",
        },
        {
          q: "À quel moment faut-il se soucier de son intention ?",
          options: [
            "Avant d'agir, en cours de route, et en la renouvelant",
            "Uniquement après avoir terminé",
            "Seulement pour les très grands actes",
          ],
          correct: 0,
          why: "L'intention se rectifie avant l'acte, se surveille pendant, et se renouvelle.",
        },
      ],
      situation: {
        text: "Tu aides un voisin à porter ses courses. Quelle intention est la plus en accord avec ce hadith ?",
        options: [
          "Chercher la satisfaction d'Allah en l'aidant",
          "Être félicité par tout le monde",
          "Obtenir un service en retour",
        ],
        correct: 0,
        why: "L'acte est le même, mais c'est l'intention tournée vers Allah qui en fait une adoration.",
      },
      blanks: [
        ["actes", "intentions", "chacun"],
        ["émigration", "Messager", "épouser"],
        ["valent", "intentions", "chacun", "l'intention", "monde"],
      ],
      order: [
        "Les actes ne valent que par les intentions",
        "Celui dont l'émigration était pour Allah et Son Messager",
      ],
      freeAnswer:
        "Une action vaut selon l'intention qui l'anime : il faut purifier son intention pour Allah.",
      freeKeys: ["intention", "Allah"],
    },
  },

  // ─────────────────────────────────────────────────────────── 2
  {
    id: "aimer-pour-son-frere",
    title: "Aimer pour son frère ce que l'on aime pour soi",
    themes: ["Fraternité", "Comportement", "Foi"],
    narrator: "Anas ibn Mālik (qu'Allah l'agrée)",
    intro: "Un critère simple pour mesurer la qualité de sa foi dans ses relations.",
    extractAr: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ",
    arabic: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    translit: "Lā yu'minu aḥadukum ḥattā yuḥibba li-akhīhi mā yuḥibbu li-nafsih.",
    french:
      "Aucun d'entre vous ne croit tant qu'il n'aime pas pour son frère ce qu'il aime pour lui-même.",
    references: [
      { collection: "Sahih Al-Bukhari", number: "13" },
      { collection: "Sahih Muslim", number: "45", note: "formulation proche : ajoute « ou son voisin »" },
    ],
    grade: "Sahih",
    gradeNote: "Rapporté par al-Bukhari et Muslim (muttafaq ʿalayh).",
    explanation:
      "Les savants expliquent que la négation de la foi ici vise la perfection de la foi, non son existence : celui qui n'aime pas pour les autres ce qu'il aime pour lui n'a pas atteint la foi complète. Le hadith propose une règle très simple, à appliquer en toute situation : se mettre à la place de l'autre. Cela suppose de combattre la jalousie, l'égoïsme et l'envie. (Commentaire pédagogique.)",
    lesson:
      "La foi se vérifie dans les relations : désirer pour les autres le bien que l'on désire pour soi — santé, réussite, guidance, respect — et leur épargner ce que l'on déteste pour soi.",
    example:
      "Un ami obtient la promotion que tu espérais : tu te réjouis sincèrement pour lui et tu l'en félicites. Dans la file d'attente, tu veux qu'on te traite avec patience : tu traites de la même façon la personne devant toi.",
    reflection:
      "Aujourd'hui, avant de réagir envers quelqu'un, demande-toi : « Qu'aimerais-je que l'on fasse pour moi dans cette situation ? »",
    quiz: {
      gist: "Une foi sincère se traduit par le fait de vouloir pour les autres le bien que l'on veut pour soi.",
      wrongGists: [
        "La foi ne concerne que la relation personnelle avec Allah, pas les autres.",
        "Il faut vouloir pour soi plus de bien que pour les autres.",
        "Il suffit de ne faire aucun mal, sans jamais vouloir du bien aux autres.",
      ],
      vocab: [
        {
          term: "frère",
          definition: "Le frère en foi — et, plus largement, toute personne à qui l'on doit de bons comportements",
          wrong: ["Uniquement le frère de sang", "Uniquement un ami d'enfance"],
        },
        {
          term: "croit",
          definition: "A la foi (īmān), sincère et complète, qui se voit dans le comportement",
          wrong: ["Pense simplement que quelque chose est probable", "Répète des paroles sans y penser"],
        },
      ],
      trueFalse: [
        {
          statement: "Ce hadith relie la foi à la manière dont on traite les autres.",
          answer: true,
          why: "Le critère donné concerne l'attitude envers son frère.",
        },
        {
          statement: "Selon ce hadith, il faut aimer pour soi-même plus que pour les autres.",
          answer: false,
          why: "Le hadith demande d'aimer pour son frère la même chose que pour soi-même.",
        },
      ],
      comprehension: [
        {
          q: "Quel sentiment ce hadith aide-t-il le plus à combattre ?",
          options: ["La jalousie et l'égoïsme", "La timidité", "La fatigue"],
          correct: 0,
          why: "Vouloir pour l'autre ce que l'on veut pour soi est incompatible avec l'envie et l'égoïsme.",
        },
        {
          q: "Comment appliquer ce hadith à ton comportement ?",
          options: [
            "Se mettre à la place de l'autre avant d'agir ou de parler",
            "Faire comme tout le monde",
            "Éviter de se mêler des autres",
          ],
          correct: 0,
          why: "Se mettre à la place de l'autre est la règle pratique qui découle du hadith.",
        },
      ],
      situation: {
        text: "Un camarade réussit un examen que tu as raté. Quelle attitude correspond au hadith ?",
        options: [
          "Le féliciter sincèrement et lui souhaiter encore plus de réussite",
          "Minimiser sa réussite devant les autres",
          "Ne plus lui parler pour éviter d'y penser",
        ],
        correct: 0,
        why: "Aimer pour lui ce que tu aimes pour toi, c'est te réjouir sincèrement de son bien.",
      },
      blanks: [
        ["croit", "frère", "aime"],
        ["Aucun", "tant", "lui-même"],
        ["Aucun", "croit", "tant", "frère", "qu'il", "lui-même"],
      ],
      order: [
        "Aucun d'entre vous ne croit",
        "tant qu'il n'aime pas pour son frère ce qu'il aime pour lui-même",
      ],
      freeAnswer: "Il faut vouloir pour les autres le bien que l'on veut pour soi : c'est un signe de foi.",
      freeKeys: ["frère", "soi"],
    },
  },

  // ─────────────────────────────────────────────────────────── 3
  {
    id: "dire-du-bien-ou-se-taire",
    title: "Dire du bien ou se taire",
    themes: ["Parole", "Comportement", "Foi"],
    narrator: "Abū Hurayra (qu'Allah l'agrée)",
    intro: "Ta parole est le reflet de ta foi : elle apaise ou elle blesse.",
    extractAr: "فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    translit: "Man kāna yu'minu bi-Llāhi wa l-yawmi l-ākhiri fa-l-yaqul khayran aw li-yaṣmut.",
    french: "Que celui qui croit en Allah et au Jour dernier dise du bien, ou qu'il se taise.",
    references: [
      { collection: "Sahih Al-Bukhari", number: "6018", note: "extrait d'un hadith plus long (voisin, hôte)" },
      { collection: "Sahih Muslim", number: "47" },
    ],
    grade: "Sahih",
    gradeNote: "Rapporté par al-Bukhari et Muslim (muttafaq ʿalayh). Ici : la première phrase du hadith.",
    explanation:
      "Le hadith associe la maîtrise de la parole à la foi en Allah et au Jour dernier, c'est-à-dire au fait de rendre compte de ses actes. Les savants expliquent que la parole peut être un bien (rappel, conseil, bonne parole) ou ne servir à rien, voire nuire (médisance, moquerie, mensonge). Quand une parole n'apporte aucun bien, le silence est préférable. (Commentaire pédagogique.)",
    lesson:
      "Avant de parler, vérifie si ta parole apporte du bien. Sinon, le silence est une marque de foi et de sagesse.",
    example:
      "Dans une conversation où l'on critique quelqu'un d'absent, tu choisis de ne pas participer, de changer de sujet, ou de dire un mot positif sur lui. Sur un réseau social, tu t'abstiens d'écrire un commentaire blessant.",
    reflection:
      "Aujourd'hui, avant de dire quelque chose de négatif, respire et demande-toi : « Est-ce que cela apporte un bien ? »",
    quiz: {
      gist: "Il faut dire des paroles bonnes ou, à défaut, garder le silence.",
      wrongGists: [
        "Il faut toujours parler pour donner son avis.",
        "Le silence est toujours blâmable.",
        "Il suffit que ce que l'on dit soit vrai, même si cela blesse.",
      ],
      vocab: [
        {
          term: "Jour dernier",
          definition: "Le Jour du Jugement, où chacun rendra compte de ses actes",
          wrong: ["Le dernier jour de la semaine", "Le dernier jour du mois de Ramadan"],
        },
        {
          term: "se taise",
          definition: "Garde le silence plutôt que de dire une parole inutile ou nuisible",
          wrong: ["Récite la prière à voix basse", "Refuse de saluer les gens"],
        },
      ],
      trueFalse: [
        {
          statement: "Ce hadith relie la qualité de la parole à la foi en Allah et au Jour dernier.",
          answer: true,
          why: "Le hadith commence par « Que celui qui croit en Allah et au Jour dernier… ».",
        },
        {
          statement: "Ce hadith demande de parler le plus possible pour paraître bien élevé.",
          answer: false,
          why: "Il demande de dire du bien… ou de se taire.",
        },
      ],
      comprehension: [
        {
          q: "Une parole risque de blesser quelqu'un sans aucun bien. Que conseille ce hadith ?",
          options: ["Se taire", "La dire quand même si c'est vrai", "En parler à d'autres"],
          correct: 0,
          why: "Si la parole n'apporte pas de bien, le silence est la voie indiquée.",
        },
        {
          q: "Qu'est-ce qu'une « bonne parole » dans l'esprit de ce hadith ?",
          options: [
            "Une parole utile, qui apporte du bien ou apaise",
            "Une parole savante uniquement",
            "Une parole prononcée à voix haute",
          ],
          correct: 0,
          why: "Est « bien » ce qui est utile, juste et bienveillant.",
        },
      ],
      situation: {
        text: "Dans un groupe, quelqu'un se moque d'une personne absente. Que fais-tu ?",
        options: [
          "Je ne participe pas, je change de sujet ou je dis un mot positif sur la personne",
          "Je ris pour ne pas me faire remarquer",
          "Je rapporte ensuite à la personne ce qui s'est dit",
        ],
        correct: 0,
        why: "Se taire ou dire du bien : la moquerie n'apporte aucun bien.",
      },
      blanks: [
        ["croit", "bien", "taise"],
        ["Allah", "dernier", "dise"],
        ["Que", "celui", "croit", "Jour", "bien", "taise"],
      ],
      order: [
        "Que celui qui croit en Allah",
        "et au Jour dernier dise du bien, ou qu'il se taise",
      ],
      freeAnswer: "Ma parole doit apporter du bien ; sinon je me tais. C'est une marque de foi.",
      freeKeys: ["bien", "tai"],
    },
  },

  // ─────────────────────────────────────────────────────────── 4
  {
    id: "se-maitriser-dans-la-colere",
    title: "La vraie force : se maîtriser dans la colère",
    themes: ["Patience", "Comportement"],
    narrator: "Abū Hurayra (qu'Allah l'agrée)",
    intro: "Ce n'est pas celui qui gagne un combat qui est fort, mais celui qui se domine.",
    extractAr: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ",
    arabic: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",
    translit: "Laysa sh-shadīdu bi-ṣ-ṣuraʿa, innamā sh-shadīdu alladhī yamliku nafsahu ʿinda l-ghaḍab.",
    french:
      "Le fort n'est pas celui qui terrasse les autres, mais celui qui se maîtrise au moment de la colère.",
    references: [
      { collection: "Sahih Al-Bukhari", number: "6114" },
      { collection: "Sahih Muslim", number: "2609" },
    ],
    grade: "Sahih",
    gradeNote: "Rapporté par al-Bukhari et Muslim (muttafaq ʿalayh).",
    explanation:
      "Le Prophète ﷺ déplace la notion de force : elle ne se mesure pas à la capacité de vaincre un adversaire (le mot arabe désigne celui qui terrasse les autres à la lutte), mais à la capacité de se dominer au moment où la colère monte. Il ne s'agit pas de ne jamais ressentir de colère, mais d'éviter qu'elle ne dicte des paroles ou des gestes que l'on regrettera. (Commentaire pédagogique.)",
    lesson:
      "La force véritable est intérieure : savoir se contrôler au moment où l'on est le plus tenté de réagir violemment.",
    example:
      "Un collègue te critique injustement : tu respires, tu t'éloignes un instant, et tu réponds calmement plus tard au lieu de répliquer sur le coup.",
    reflection:
      "Aujourd'hui, si tu sens la colère monter, marque une pause de quelques secondes avant de répondre. Observe ce que cela change.",
    quiz: {
      gist: "La vraie force est la maîtrise de soi quand la colère monte.",
      wrongGists: [
        "La vraie force est de ne jamais ressentir de colère.",
        "La vraie force est la puissance physique.",
        "La vraie force est de répondre durement à ceux qui nous offensent.",
      ],
      vocab: [
        {
          term: "terrasse",
          definition: "Fait tomber à terre un adversaire, le vainc par la force",
          wrong: ["Enseigne avec patience", "Évite quelqu'un en le fuyant"],
        },
        {
          term: "se maîtrise",
          definition: "Garde le contrôle de soi, de ses paroles et de ses gestes",
          wrong: ["Se cache des autres", "Obéit à ses envies"],
        },
      ],
      trueFalse: [
        {
          statement: "Selon ce hadith, la force physique est le signe principal de la force véritable.",
          answer: false,
          why: "Le hadith dit précisément le contraire : le fort n'est pas celui qui terrasse les autres.",
        },
        {
          statement: "Ce hadith valorise celui qui contrôle ses réactions au moment de la colère.",
          answer: true,
          why: "C'est le sens de « celui qui se maîtrise au moment de la colère ».",
        },
      ],
      comprehension: [
        {
          q: "Que mesure la force véritable selon ce hadith ?",
          options: ["La capacité à se dominer soi-même", "Le nombre de victoires", "La richesse"],
          correct: 0,
          why: "La force est ici celle de l'âme, qui se dompte elle-même.",
        },
        {
          q: "Quel moment éprouve le plus cette force ?",
          options: ["Quand la colère monte", "Les moments de calme", "Lorsqu'on est seul"],
          correct: 0,
          why: "C'est « au moment de la colère » que la maîtrise de soi est la plus difficile.",
        },
      ],
      situation: {
        text: "Un collègue te critique injustement devant tout le monde et tu sens la colère monter. Quelle attitude correspond au hadith ?",
        options: [
          "Respirer, me taire un instant et répondre calmement plus tard",
          "Répondre immédiatement plus fort que lui",
          "Ne plus jamais lui adresser la parole",
        ],
        correct: 0,
        why: "Se maîtriser, c'est donner à la colère le temps de retomber avant de réagir.",
      },
      blanks: [
        ["fort", "terrasse", "colère"],
        ["maîtrise", "moment", "autres"],
        ["fort", "terrasse", "autres", "mais", "maîtrise", "colère"],
      ],
      order: [
        "Le fort n'est pas celui",
        "qui terrasse les autres, mais celui qui se maîtrise au moment de la colère",
      ],
      freeAnswer: "La vraie force, c'est de se contrôler quand on est en colère, pas de dominer les autres.",
      freeKeys: ["colère", "maîtri"],
    },
  },

  // ─────────────────────────────────────────────────────────── 5
  {
    id: "la-religion-est-le-conseil-sincere",
    title: "La religion, c'est le conseil sincère",
    themes: ["Sincérité", "Fraternité", "Comportement"],
    narrator: "Tamīm ad-Dārī (qu'Allah l'agrée)",
    intro: "En une phrase, le Prophète ﷺ résume la religion par la sincérité envers chacun.",
    extractAr: "الدِّينُ النَّصِيحَةُ",
    arabic:
      "الدِّينُ النَّصِيحَةُ. قُلْنَا: لِمَنْ؟ قَالَ: لِلَّهِ وَلِكِتَابِهِ وَلِرَسُولِهِ وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ",
    translit:
      "Ad-dīnu n-naṣīḥa. Qulnā : li-man ? Qāla : li-Llāhi wa li-kitābihi wa li-rasūlihi wa li-a'immati l-muslimīna wa ʿāmmatihim.",
    french: `La religion, c'est le conseil sincère. Nous dîmes${N}: «${N}Pour qui${N}?${N}» Il dit${N}: «${N}Pour Allah, pour Son Livre, pour Son Messager, pour les dirigeants des musulmans et pour leur communauté.${N}»`,
    references: [{ collection: "Sahih Muslim", number: "55" }],
    grade: "Sahih",
    gradeNote: "Rapporté par Muslim.",
    explanation:
      "Le mot arabe naṣīḥa désigne le fait de vouloir sincèrement le bien de quelqu'un, sans tromperie. Les commentateurs expliquent : pour Allah, c'est croire en Lui et L'adorer avec sincérité ; pour Son Livre, l'aimer, le lire, le comprendre et le mettre en pratique ; pour Son Messager, croire en lui, l'aimer et suivre sa voie ; pour les dirigeants, les aider dans le bien et les conseiller avec bienveillance ; pour la communauté, vouloir leur bien et les guider avec douceur. (Commentaire pédagogique.)",
    lesson:
      "La religion n'est pas seulement un ensemble de rites : c'est une sincérité qui touche la relation à Allah, au Coran, au Prophète ﷺ et à tous les gens.",
    example:
      "Ton ami prépare un projet avec une erreur qu'il n'a pas vue : tu la lui signales avec douceur et en privé, plutôt que de te taire ou d'en parler derrière son dos.",
    reflection:
      "Aujourd'hui, pense à une personne à qui tu peux offrir un conseil sincère (ou un encouragement), et fais-le avec douceur.",
    quiz: {
      gist: "La religion consiste à vouloir sincèrement le bien : envers Allah, Son Livre, Son Messager, les dirigeants et la communauté.",
      wrongGists: [
        "La religion se limite aux actes d'adoration accomplis en privé.",
        "La religion consiste à corriger sévèrement tous ceux qui se trompent.",
        "La religion repose sur l'obéissance aveugle aux dirigeants.",
      ],
      vocab: [
        {
          term: "conseil sincère",
          definition: "Vouloir le bien de quelqu'un avec droiture, sans tromperie ni arrière-pensée",
          wrong: [
            "Faire des reproches publics pour corriger quelqu'un",
            "Donner son avis sans se soucier de l'autre",
          ],
        },
        {
          term: "dirigeants",
          definition: "Ceux qui ont une responsabilité sur les affaires des musulmans",
          wrong: ["Les personnes les plus riches de la ville", "Uniquement les membres de la famille"],
        },
      ],
      trueFalse: [
        {
          statement: "Ce hadith présente la religion comme un conseil sincère.",
          answer: true,
          why: "« La religion, c'est le conseil sincère » (ad-dīn an-naṣīḥa).",
        },
        {
          statement: "Dans ce hadith, le conseil sincère concerne uniquement les relations entre musulmans.",
          answer: false,
          why: "Il concerne aussi Allah, Son Livre et Son Messager, en plus des dirigeants et de la communauté.",
        },
      ],
      comprehension: [
        {
          q: "Que signifie le conseil sincère « pour Allah » selon les commentateurs ?",
          options: [
            "Croire en Lui et L'adorer avec sincérité",
            "Donner des conseils à Allah",
            "Éviter de L'invoquer",
          ],
          correct: 0,
          why: "Allah n'a pas besoin de nos conseils : la naṣīḥa envers Lui est la sincérité de la foi et de l'adoration.",
        },
        {
          q: "Que signifie le conseil sincère envers le Livre d'Allah ?",
          options: [
            "L'aimer, le lire, le comprendre et le mettre en pratique",
            "Le conserver soigneusement sans le lire",
            "L'utiliser uniquement lors des fêtes",
          ],
          correct: 0,
          why: "La sincérité envers le Coran passe par la lecture, la compréhension et la pratique.",
        },
      ],
      situation: {
        text: "Un ami prépare un projet avec une erreur importante qu'il n'a pas vue. Quelle attitude est en accord avec le hadith ?",
        options: [
          "Le lui dire avec douceur et bienveillance, en privé",
          "Se taire pour ne pas le gêner",
          "En parler aux autres sans lui en parler",
        ],
        correct: 0,
        why: "Le conseil sincère veut le bien de l'autre : il est honnête, doux et discret.",
      },
      blanks: [
        ["religion", "conseil", "sincère"],
        ["Livre", "Messager", "dirigeants"],
        ["religion", "conseil", "sincère", "Livre", "Messager", "communauté"],
      ],
      order: [
        "La religion, c'est le conseil sincère",
        "pour les dirigeants des musulmans et pour leur communauté",
      ],
      freeAnswer: "La religion, c'est vouloir sincèrement le bien de tous : d'Allah, du Livre, du Prophète, des dirigeants et des gens.",
      freeKeys: ["sincère", "bien"],
    },
  },

  // ─────────────────────────────────────────────────────────── 6
  {
    id: "les-actes-reguliers",
    title: "L'acte le plus aimé : le plus régulier",
    themes: ["Constance", "Foi"],
    narrator: "ʿĀʾisha, mère des croyants (qu'Allah l'agrée)",
    intro: "Mieux vaut un petit geste chaque jour qu'un grand effort sans suite.",
    extractAr: "أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ تَعَالَى",
    arabic: "أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ تَعَالَى أَدْوَمُهَا وَإِنْ قَلَّ",
    translit: "Aḥabbu l-aʿmāli ilā Llāhi taʿālā adwamuhā wa in qall.",
    french: "L'acte le plus aimé d'Allah est celui qui est le plus régulier, même s'il est minime.",
    references: [
      { collection: "Sahih Muslim", number: "783b" },
      { collection: "Sahih Al-Bukhari", number: "6465", note: "même enseignement, rapporté en réponse à une question" },
    ],
    grade: "Sahih",
    gradeNote: "Rapporté par Muslim (texte ci-dessus) et, sous une forme voisine, par al-Bukhari.",
    explanation:
      "Ce hadith invite à la constance plutôt qu'à l'élan ponctuel. Un effort important mais éphémère s'épuise ; un petit acte accompli chaque jour construit une habitude et un lien durable avec Allah. Les savants en tirent un principe d'équilibre : choisir un programme que l'on peut tenir durablement. (Commentaire pédagogique.)",
    lesson:
      "Choisis des actes modestes mais réguliers : quelques versets, un dhikr, un geste de charité par jour. La constance est plus précieuse que l'intensité passagère.",
    example:
      "Tu voulais lire 10 pages du Coran par jour mais tu n'y arrives plus : réduis à 2 pages, et tiens-toi à ce rythme chaque jour.",
    reflection:
      "Aujourd'hui, choisis un tout petit acte de bien (2 minutes) que tu pourras refaire chaque jour pendant un mois.",
    quiz: {
      gist: "Un petit acte accompli avec constance vaut mieux qu'un grand effort sans suite.",
      wrongGists: [
        "Seuls les grands actes comptent auprès d'Allah.",
        "Il vaut mieux s'épuiser dans un grand effort, même de courte durée.",
        "Les petits actes n'ont aucune valeur.",
      ],
      vocab: [
        {
          term: "régulier",
          definition: "Qui est accompli de façon continue, sans abandon durable",
          wrong: ["Qui est accompli en public", "Qui est très long à réaliser"],
        },
        {
          term: "minime",
          definition: "Très petit, modeste en quantité",
          wrong: ["Réalisé en secret", "Très coûteux"],
        },
      ],
      trueFalse: [
        {
          statement: "Ce hadith encourage à persévérer même avec des actes modestes.",
          answer: true,
          why: "« …même s'il est minime » : la constance prime sur la quantité.",
        },
        {
          statement: "Ce hadith dit qu'un acte minime n'a pas de valeur.",
          answer: false,
          why: "Au contraire : un acte même minime, s'il est régulier, est le plus aimé d'Allah.",
        },
      ],
      comprehension: [
        {
          q: "Pourquoi la régularité est-elle valorisée ?",
          options: [
            "Elle construit une habitude durable et un lien constant avec Allah",
            "Elle est plus facile à compter",
            "Elle impressionne les autres",
          ],
          correct: 0,
          why: "La constance fait durer le bien, là où l'élan ponctuel s'épuise.",
        },
        {
          q: "Que faire quand on n'a plus l'énergie pour un grand programme ?",
          options: [
            "Garder un petit acte quotidien",
            "Tout arrêter jusqu'à retrouver sa forme",
            "Doubler le programme",
          ],
          correct: 0,
          why: "Réduire sans abandonner est exactement l'esprit du hadith.",
        },
      ],
      situation: {
        text: "Tu voulais lire 10 pages du Coran par jour mais tu n'y arrives plus. Que fais-tu ?",
        options: [
          "Je réduis à une petite quantité mais je continue chaque jour",
          "J'arrête complètement",
          "J'attends le mois de Ramadan pour reprendre",
        ],
        correct: 0,
        why: "Un peu, mais chaque jour : c'est la constance qui est aimée.",
      },
      blanks: [
        ["aimé", "régulier", "minime"],
        ["L'acte", "d'Allah", "celui"],
        ["L'acte", "aimé", "d'Allah", "régulier", "même", "minime"],
      ],
      order: [
        "L'acte le plus aimé d'Allah",
        "est celui qui est le plus régulier, même s'il est minime",
      ],
      freeAnswer: "Mieux vaut un petit acte régulier qu'un grand effort qu'on abandonne vite.",
      freeKeys: ["régulier", "petit"],
    },
  },

  // ─────────────────────────────────────────────────────────── 7
  {
    id: "apprendre-et-enseigner-le-coran",
    title: "Apprendre le Coran et l'enseigner",
    themes: ["Coran et savoir", "Constance"],
    narrator: "ʿUthmān ibn ʿAffān (qu'Allah l'agrée)",
    intro: "Le meilleur d'entre nous ne garde pas le savoir pour lui : il le transmet.",
    extractAr: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    translit: "Khayrukum man taʿallama l-Qur'āna wa ʿallamah.",
    french: "Le meilleur d'entre vous est celui qui apprend le Coran et l'enseigne.",
    references: [{ collection: "Sahih Al-Bukhari", number: "5027" }],
    grade: "Sahih",
    gradeNote: "Rapporté par al-Bukhari.",
    explanation:
      "Le hadith associe deux actions : apprendre le Coran (le lire, le comprendre, le retenir) et le transmettre. Les savants soulignent que l'excellence ne consiste pas seulement à recevoir le savoir, mais à le partager, chacun à son niveau. (Commentaire pédagogique.)",
    lesson:
      "Apprends le Coran avec constance, puis transmets ce que tu as bien appris, même peu : une sourate, un sens, une règle de lecture.",
    example:
      "Tu viens d'apprendre une courte sourate : tu la récites à ton petit frère et tu l'aides à la retenir.",
    reflection:
      "Aujourd'hui, apprends ou révise un court passage du Coran et partage-le avec quelqu'un de ton entourage.",
    quiz: {
      gist: "Le meilleur des croyants est celui qui apprend le Coran et le transmet.",
      wrongGists: [
        "Le meilleur est celui qui récite le plus vite.",
        "Seuls les savants peuvent enseigner le Coran.",
        "Le meilleur est celui qui prie le plus longtemps.",
      ],
      vocab: [
        {
          term: "apprend",
          definition: "Étudie et cherche à retenir et comprendre",
          wrong: ["Possède un exemplaire chez lui", "Écoute une seule fois"],
        },
        {
          term: "enseigne",
          definition: "Transmet aux autres ce qu'il a appris",
          wrong: ["Garde pour lui ce qu'il a appris", "Corrige les autres en public"],
        },
      ],
      trueFalse: [
        {
          statement: "Ce hadith valorise à la fois l'apprentissage et la transmission du Coran.",
          answer: true,
          why: "« …apprend le Coran et l'enseigne » : les deux actions sont associées.",
        },
        {
          statement: "Selon ce hadith, il suffit de posséder un Coran pour être parmi les meilleurs.",
          answer: false,
          why: "Le hadith parle d'apprendre et d'enseigner, pas seulement de posséder.",
        },
      ],
      comprehension: [
        {
          q: "Quelles deux actions sont associées dans ce hadith ?",
          options: ["Apprendre et enseigner", "Réciter et chanter", "Écrire et vendre"],
          correct: 0,
          why: "« …celui qui apprend le Coran et l'enseigne ».",
        },
        {
          q: "Que peut faire quelqu'un qui n'est pas un savant ?",
          options: [
            "Transmettre ce qu'il a bien appris, à son niveau, à son entourage",
            "Attendre d'être un savant pour transmettre",
            "Ne rien faire",
          ],
          correct: 0,
          why: "On transmet ce que l'on maîtrise vraiment, chacun à son niveau.",
        },
      ],
      situation: {
        text: "Tu viens d'apprendre une courte sourate. Quelle attitude correspond au hadith ?",
        options: [
          "La réciter à ton petit frère et l'aider à la retenir",
          "La garder pour toi",
          "Attendre d'avoir tout appris avant d'en parler",
        ],
        correct: 0,
        why: "Apprendre puis enseigner, même un peu : c'est l'esprit du hadith.",
      },
      blanks: [
        ["meilleur", "apprend", "Coran"],
        ["celui", "l'enseigne", "vous"],
        ["meilleur", "d'entre", "vous", "apprend", "Coran", "l'enseigne"],
      ],
      order: ["Le meilleur d'entre vous", "est celui qui apprend le Coran et l'enseigne"],
      freeAnswer: "Il faut apprendre le Coran et le transmettre : c'est cela qui rend meilleur.",
      freeKeys: ["apprend", "enseign"],
    },
  },

  // ─────────────────────────────────────────────────────────── 8
  {
    id: "le-sourire-est-une-aumone",
    title: "Ton sourire est une aumône",
    themes: ["Fraternité", "Comportement"],
    narrator: "Abū Dharr al-Ghifārī (qu'Allah l'agrée)",
    intro: "Un geste qui ne coûte rien et qui peut changer la journée de quelqu'un.",
    extractAr: "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ",
    arabic: "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ",
    translit: "Tabassumuka fī wajhi akhīka laka ṣadaqa.",
    french: "Ton sourire au visage de ton frère est une aumône.",
    references: [{ collection: "Jami' At-Tirmidhi", number: "1956" }],
    grade: "Hassan",
    gradeNote:
      "At-Tirmidhi : « ḥasan gharīb » ; jugé ṣaḥīḥ par al-Albani et Ahmad Shakir (chaîne ḥasan selon Zubayr ʿAlī Zaʾī).",
    explanation:
      "L'aumône (ṣadaqa) ne se limite pas à l'argent : tout bien accompli pour plaire à Allah et faire du bien à autrui peut en être une. Ce hadith montre que même un simple sourire sincère, qui rassure et réchauffe, a de la valeur. Il s'agit de la ṣadaqa ordinaire, sans rapport avec la zakat obligatoire. (Commentaire pédagogique.)",
    lesson:
      "Le bien est à la portée de tous : un sourire, un mot aimable, un accueil chaleureux sont des aumônes qui ne coûtent rien.",
    example:
      "Tu croises un voisin dans l'ascenseur alors que tu es pressé : tu lui souris et tu le salues au lieu de regarder ton téléphone.",
    reflection:
      "Aujourd'hui, souris sincèrement à trois personnes (ou plus), en pensant que c'est une aumône.",
    quiz: {
      gist: "Un simple sourire sincère envers autrui est déjà un acte de charité.",
      wrongGists: [
        "L'aumône ne peut être que de l'argent donné aux pauvres.",
        "Le sourire n'a de valeur que s'il est accompagné d'un cadeau.",
        "Un sourire est un acte sans importance pour la religion.",
      ],
      vocab: [
        {
          term: "aumône",
          definition: "Tout bien accompli pour plaire à Allah et faire du bien aux autres, matériel ou non",
          wrong: ["Une taxe obligatoire sur la fortune", "Une somme versée uniquement en Ramadan"],
        },
        {
          term: "frère",
          definition: "Le frère en foi — par extension, tout être humain à qui l'on doit un bon comportement",
          wrong: ["Uniquement le frère de sang", "Uniquement un ami d'enfance"],
        },
      ],
      trueFalse: [
        {
          statement: "Ce hadith montre qu'on peut faire une aumône sans dépenser d'argent.",
          answer: true,
          why: "Le sourire est ici présenté comme une aumône.",
        },
        {
          statement: "Selon ce hadith, le sourire remplace la zakat obligatoire.",
          answer: false,
          why: "Le hadith parle de ṣadaqa en général ; il ne remplace aucune obligation.",
        },
      ],
      comprehension: [
        {
          q: "Que nous apprend ce hadith sur la notion d'aumône ?",
          options: ["Elle ne se limite pas à l'argent", "Elle est réservée aux riches", "Elle se fait toujours en secret"],
          correct: 0,
          why: "Un sourire est une aumône : le bien prend bien des formes.",
        },
        {
          q: "Quelle qualité ce hadith encourage-t-il dans les relations ?",
          options: ["L'accueil chaleureux et la bonne humeur", "La froideur et la réserve", "L'indifférence"],
          correct: 0,
          why: "Le sourire exprime l'ouverture et la bienveillance.",
        },
      ],
      situation: {
        text: "Tu croises un voisin dans l'ascenseur alors que tu es pressé. Que fais-tu ?",
        options: [
          "Je lui souris et je le salue",
          "Je regarde mon téléphone sans lever les yeux",
          "Je fais semblant de ne pas le voir",
        ],
        correct: 0,
        why: "Un sourire sincère est une aumône : il ne coûte rien et fait du bien.",
      },
      blanks: [
        ["sourire", "frère", "aumône"],
        ["visage", "Ton", "est"],
        ["Ton", "sourire", "visage", "ton", "frère", "aumône"],
      ],
      order: ["Ton sourire au visage", "de ton frère est une aumône"],
      freeAnswer: "Sourire à quelqu'un est déjà une aumône : le bien ne passe pas que par l'argent.",
      freeKeys: ["sourire", "aumône"],
    },
  },

  // ─────────────────────────────────────────────────────────── 9
  {
    id: "remercier-les-gens",
    title: "Remercier les gens, c'est remercier Allah",
    themes: ["Gratitude", "Comportement"],
    narrator: "Abū Hurayra (qu'Allah l'agrée)",
    intro: "La gratitude envers Allah passe aussi par le merci que l'on dit aux autres.",
    extractAr: "لَا يَشْكُرُ اللَّهَ مَنْ لَا يَشْكُرُ النَّاسَ",
    arabic: "لَا يَشْكُرُ اللَّهَ مَنْ لَا يَشْكُرُ النَّاسَ",
    translit: "Lā yashkuru Llāha man lā yashkuru n-nās.",
    french: "Ne remercie pas Allah celui qui ne remercie pas les gens.",
    references: [
      { collection: "Sunan Abu Dawud", number: "4811" },
      { collection: "Jami' At-Tirmidhi", number: "1954", note: "formulation inversée : « Celui qui ne remercie pas les gens ne remercie pas Allah »" },
    ],
    grade: "Sahih",
    gradeNote:
      "Abu Dawud 4811 : ṣaḥīḥ selon al-Albani. At-Tirmidhi (1954) : « ḥasan ṣaḥīḥ ».",
    explanation:
      "Les savants proposent deux lectures complémentaires : soit la gratitude envers Allah n'est pas complète chez celui qui ne reconnaît pas les bienfaits que les gens lui font, soit celui qui a l'habitude de renier le bien des gens a aussi l'habitude de renier les bienfaits d'Allah. Dans les deux cas, la reconnaissance envers les créatures fait partie de la reconnaissance envers le Créateur. (Commentaire pédagogique.)",
    lesson:
      "Reconnais le bien que l'on te fait : dis merci, rends la pareille, prie pour la personne. Tout bien vient d'Allah, mais Il le fait passer par des mains humaines.",
    example:
      "Un collègue t'a aidé à terminer un dossier : tu le remercies sincèrement, tu mentionnes son aide devant les autres, et tu l'aides à ton tour à l'occasion.",
    reflection:
      "Aujourd'hui, dis un merci sincère à une personne qui t'a fait du bien (même ancien), et remercie Allah pour elle.",
    quiz: {
      gist: "Remercier les personnes qui nous font du bien fait partie de la gratitude envers Allah.",
      wrongGists: [
        "La gratitude se doit uniquement à Allah, jamais aux gens.",
        "Remercier les gens est facultatif et sans importance.",
        "Il faut remercier uniquement les personnes riches.",
      ],
      vocab: [
        {
          term: "remercie",
          definition: "Reconnaît un bienfait et en témoigne par le cœur, la parole et les actes",
          wrong: ["Demande un nouveau bienfait", "Fait oublier un bienfait reçu"],
        },
        {
          term: "gens",
          definition: "Les êtres humains, notamment ceux qui nous rendent service",
          wrong: ["Uniquement les membres de la famille", "Uniquement les savants"],
        },
      ],
      trueFalse: [
        {
          statement: "Ce hadith lie la gratitude envers Allah à la gratitude envers les autres.",
          answer: true,
          why: "Celui qui ne remercie pas les gens ne remercie pas (pleinement) Allah.",
        },
        {
          statement: "Ce hadith interdit de remercier d'autres personnes qu'Allah.",
          answer: false,
          why: "Il demande au contraire de remercier les gens.",
        },
      ],
      comprehension: [
        {
          q: "Que dit ce hadith de celui qui ne reconnaît jamais le bien que les gens lui font ?",
          options: [
            "Sa gratitude envers Allah n'est pas complète",
            "Il est quand même parfaitement reconnaissant",
            "Il est exempté de remercier",
          ],
          correct: 0,
          why: "La reconnaissance envers les gens fait partie de la reconnaissance envers Allah.",
        },
        {
          q: "Comment concrétiser ce hadith ?",
          options: [
            "Dire un merci sincère, rendre un service, prier pour la personne",
            "Attendre que l'autre demande un remerciement",
            "Ne remercier que par des cadeaux coûteux",
          ],
          correct: 0,
          why: "La reconnaissance se montre par les paroles et les actes.",
        },
      ],
      situation: {
        text: "Un collègue t'a aidé à terminer un dossier. Quelle attitude correspond au hadith ?",
        options: [
          "Le remercier sincèrement et, si possible, lui rendre service à mon tour",
          "Ne rien dire : c'est son travail",
          "Le remercier uniquement s'il le demande",
        ],
        correct: 0,
        why: "Reconnaître le bien reçu est une forme de gratitude envers Allah.",
      },
      blanks: [
        ["remercie", "gens", "Allah"],
        ["Ne", "celui", "pas"],
        ["Ne", "remercie", "Allah", "celui", "remercie", "gens"],
      ],
      order: ["Ne remercie pas Allah", "celui qui ne remercie pas les gens"],
      freeAnswer: "Il faut remercier les gens : cela fait partie de la gratitude envers Allah.",
      freeKeys: ["remerci", "Allah"],
    },
  },

  // ─────────────────────────────────────────────────────────── 10
  {
    id: "facilitez-et-annoncez-la-bonne-nouvelle",
    title: "Facilitez, ne compliquez pas",
    themes: ["Douceur", "Comportement"],
    narrator: "Anas ibn Mālik (qu'Allah l'agrée)",
    intro: "Une règle d'or pour inviter au bien : la douceur plutôt que la dureté.",
    extractAr: "يَسِّرُوا وَلَا تُعَسِّرُوا",
    arabic: "يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا",
    translit: "Yassirū wa lā tuʿassirū, wa bashshirū wa lā tunaffirū.",
    french: "Facilitez et ne compliquez pas, annoncez de bonnes nouvelles et ne faites pas fuir.",
    references: [
      { collection: "Sahih Al-Bukhari", number: "69", note: "également rapporté par Muslim" },
    ],
    grade: "Sahih",
    gradeNote: "Rapporté par al-Bukhari (également par Muslim).",
    explanation:
      "Le Prophète ﷺ donne ici une règle de conduite dans l'enseignement, le conseil et la vie sociale : alléger plutôt que compliquer, encourager plutôt que décourager. Cela n'est pas un appel à négliger les règles de la religion, mais à les transmettre avec douceur, progressivité et espoir. (Commentaire pédagogique.)",
    lesson:
      "Quand tu guides, conseilles ou enseignes, choisis la facilité (dans le cadre de la religion) et l'encouragement : le but est de rapprocher les gens du bien, pas de les en éloigner.",
    example:
      "Un nouveau musulman te demande comment prier : tu l'accompagnes pas à pas, tu l'encourages, au lieu de lui énumérer toutes les règles d'un seul coup.",
    reflection:
      "Aujourd'hui, avec quelqu'un que tu guides ou conseilles (enfant, ami, collègue), choisis l'encouragement avant la remarque.",
    quiz: {
      gist: "Faciliter les choses aux gens et les encourager par de bonnes nouvelles plutôt que de les décourager.",
      wrongGists: [
        "Imposer la rigueur maximale pour que les gens progressent.",
        "Avertir sans jamais encourager.",
        "Éviter de parler de religion avec les autres.",
      ],
      vocab: [
        {
          term: "bonnes nouvelles",
          definition: "Paroles qui encouragent, réjouissent et donnent de l'espoir",
          wrong: ["Les informations du jour", "Les rumeurs que l'on répète"],
        },
        {
          term: "fuir",
          definition: "S'éloigner, se détourner par rejet ou découragement",
          wrong: ["Se rapprocher avec confiance", "Se cacher pour prier"],
        },
      ],
      trueFalse: [
        {
          statement: "Ce hadith invite à une approche douce et encourageante.",
          answer: true,
          why: "« Facilitez… annoncez de bonnes nouvelles… ».",
        },
        {
          statement: "Ce hadith demande de rendre l'enseignement le plus difficile possible pour tester les gens.",
          answer: false,
          why: "Il demande de ne pas compliquer et de ne pas faire fuir.",
        },
      ],
      comprehension: [
        {
          q: "Que signifie « ne faites pas fuir » dans la pratique ?",
          options: [
            "Éviter les attitudes dures qui éloignent les gens du bien",
            "Éviter de parler aux autres",
            "Éviter d'enseigner",
          ],
          correct: 0,
          why: "Il s'agit de ne pas repousser par dureté ou découragement.",
        },
        {
          q: "Ce hadith demande-t-il de négliger les règles de la religion ?",
          options: [
            "Non : il demande de les transmettre avec douceur et progressivité",
            "Oui, tout devient facultatif",
            "Oui, mais seulement en voyage",
          ],
          correct: 0,
          why: "La facilité concerne la manière de transmettre, pas l'abandon des règles.",
        },
      ],
      situation: {
        text: "Un nouveau musulman te demande comment prier et il semble découragé par la difficulté. Que fais-tu ?",
        options: [
          "Je l'accompagne progressivement et je l'encourage",
          "Je lui liste toutes les règles d'un seul coup",
          "Je lui dis d'attendre d'être prêt",
        ],
        correct: 0,
        why: "Faciliter, annoncer de bonnes nouvelles, ne pas faire fuir.",
      },
      blanks: [
        ["Facilitez", "compliquez", "fuir"],
        ["annoncez", "bonnes", "nouvelles"],
        ["Facilitez", "compliquez", "annoncez", "bonnes", "nouvelles", "fuir"],
      ],
      order: ["Facilitez et ne compliquez pas", "annoncez de bonnes nouvelles et ne faites pas fuir"],
      freeAnswer: "Il faut faciliter et encourager plutôt que compliquer et faire fuir les gens.",
      freeKeys: ["facilit", "encourag"],
    },
  },

  // ─────────────────────────────────────────────────────────── 11
  {
    id: "deux-paroles-legeres",
    title: "Deux paroles légères, lourdes dans la balance",
    themes: ["Invocation et dhikr", "Foi"],
    narrator: "Abū Hurayra (qu'Allah l'agrée)",
    intro: "Deux phrases très courtes, que l'on peut dire en tout lieu, et qui pèsent lourd.",
    extractAr: "كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ",
    arabic:
      "كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ الْعَظِيمِ، سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    translit:
      "Kalimatāni khafīfatāni ʿalā l-lisān, thaqīlatāni fī l-mīzān, ḥabībatāni ilā r-Raḥmān : Subḥāna Llāhi l-ʿAẓīm, Subḥāna Llāhi wa bi-ḥamdih.",
    french: `Deux paroles sont légères pour la langue, lourdes dans la balance, et aimées du Tout-Miséricordieux${N}: «${N}Gloire à Allah, le Très-Grand${N}», «${N}Gloire à Allah et louange à Lui${N}».`,
    references: [
      { collection: "Sahih Al-Bukhari", number: "6406", note: "également en 7563, avec un ordre des mots légèrement différent" },
    ],
    grade: "Sahih",
    gradeNote: "Rapporté par al-Bukhari (également par Muslim).",
    explanation:
      "Le hadith montre que de grandes récompenses peuvent s'attacher à des actes très faciles. La « balance » est celle du Jour du Jugement. Ces deux formules glorifient Allah et Le louent : elles rappellent Sa perfection et placent le cœur dans la reconnaissance. (Commentaire pédagogique.)",
    lesson:
      "Garde la langue humide du dhikr : de courtes formules, répétées avec présence de cœur, ont un grand poids auprès d'Allah.",
    example:
      "Tu attends le bus ou tu es dans la file d'attente : au lieu de te plaindre ou de défiler sur ton téléphone, tu répètes calmement « Subḥān Allāh wa bi-ḥamdih ».",
    reflection:
      "Aujourd'hui, choisis un moment d'attente (transport, file) pour y réciter ces deux formules.",
    quiz: {
      gist: "Des paroles de louange très simples à dire ont un grand poids auprès d'Allah.",
      wrongGists: [
        "Seules les longues invocations sont valorisées auprès d'Allah.",
        "Le dhikr n'a de valeur que s'il est prononcé à voix haute en groupe.",
        "Ces paroles ne se disent qu'après la prière.",
      ],
      vocab: [
        {
          term: "balance",
          definition: "Celle du Jour du Jugement, qui pèsera les actes",
          wrong: ["Un instrument de médecine", "Une mesure du temps"],
        },
        {
          term: "Tout-Miséricordieux",
          definition: "Ar-Raḥmān, un nom d'Allah qui exprime Sa miséricorde immense",
          wrong: ["Le nom d'un ange", "Le nom d'un compagnon du Prophète ﷺ"],
        },
      ],
      trueFalse: [
        {
          statement: "Ces deux paroles sont faciles à prononcer mais lourdes dans la balance.",
          answer: true,
          why: "« Légères pour la langue, lourdes dans la balance ».",
        },
        {
          statement: "Ces deux paroles sont difficiles à prononcer.",
          answer: false,
          why: "Elles sont « légères pour la langue ».",
        },
      ],
      comprehension: [
        {
          q: "Que signifie « lourdes dans la balance » ?",
          options: [
            "Elles ont un grand poids dans la récompense du Jour du Jugement",
            "Elles sont physiquement lourdes",
            "Elles pèsent sur la langue",
          ],
          correct: 0,
          why: "La balance désigne le jugement des actes.",
        },
        {
          q: "Quel est l'encouragement principal de ce hadith ?",
          options: [
            "Même un acte très simple peut être grand auprès d'Allah",
            "Il faut se compliquer l'adoration",
            "Il faut éviter la louange",
          ],
          correct: 0,
          why: "Des paroles faciles peuvent être très lourdes auprès d'Allah.",
        },
      ],
      situation: {
        text: "Tu attends le bus depuis 5 minutes. Comment mettre ce hadith en pratique ?",
        options: [
          "Je répète dans mon cœur « Subḥān Allāh wa bi-ḥamdih »",
          "Je regarde mon téléphone sans m'arrêter",
          "Je me plains de l'attente",
        ],
        correct: 0,
        why: "Remplir de petits moments de dhikr est la pratique la plus simple.",
      },
      blanks: [
        ["légères", "lourdes", "balance"],
        ["Deux", "langue", "aimées"],
        ["Deux", "légères", "lourdes", "balance", "aimées", "Tout-Miséricordieux"],
      ],
      order: [
        "Deux paroles sont légères pour la langue",
        "lourdes dans la balance, et aimées du Tout-Miséricordieux",
      ],
      freeAnswer: "Deux courtes paroles de louange sont faciles à dire mais très lourdes dans la balance.",
      freeKeys: ["légère", "balance"],
    },
  },

  // ─────────────────────────────────────────────────────────── 12
  {
    id: "le-musulman-epargne-les-autres",
    title: "Le musulman épargne les autres",
    themes: ["Parole", "Comportement", "Fraternité"],
    narrator: "ʿAbdullāh ibn ʿAmr (qu'Allah les agrée, lui et son père)",
    intro: "On reconnaît un musulman à ce que les autres n'ont rien à craindre de lui.",
    extractAr: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
    arabic: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
    translit: "Al-muslimu man salima l-muslimūna min lisānihi wa yadih.",
    french: "Le musulman est celui dont les musulmans sont à l'abri de sa langue et de sa main.",
    references: [{ collection: "Sahih Al-Bukhari", number: "10", note: "également rapporté par Muslim" }],
    grade: "Sahih",
    gradeNote: "Rapporté par al-Bukhari (également par Muslim).",
    explanation:
      "Le hadith désigne deux sources de tort : la langue (moquerie, médisance, insulte, mensonge) et la main (violence, vol, gestes nuisibles). Il présente la sécurité que l'on procure aux autres comme un signe de l'excellence de l'islam d'une personne. (Commentaire pédagogique.)",
    lesson:
      "Fais de ta personne un lieu de paix : veille à ce que ni tes paroles, ni tes gestes, ni tes écrits ne fassent de tort aux autres.",
    example:
      "Tu es tenté d'écrire un commentaire blessant sur un réseau social : tu t'abstiens et tu fermes l'application.",
    reflection:
      "Aujourd'hui, surveille particulièrement ta langue (et tes messages) : chaque fois que tu hésites, choisis la paix.",
    quiz: {
      gist: "Un bon musulman ne nuit pas aux autres, ni par sa parole ni par ses actes.",
      wrongGists: [
        "Être musulman se résume aux rites accomplis seul.",
        "On ne doit protéger que ses proches.",
        "Seuls les gestes physiques peuvent faire du mal.",
      ],
      vocab: [
        {
          term: "à l'abri",
          definition: "Protégés, sans subir de tort",
          wrong: ["Éloignés géographiquement", "Privés de parole"],
        },
        {
          term: "langue",
          definition: "Ici, la parole : moquerie, médisance, insultes…",
          wrong: ["La langue arabe", "Le sens du goût"],
        },
      ],
      trueFalse: [
        {
          statement: "Ce hadith cite deux sources de tort : la langue et la main.",
          answer: true,
          why: "« …à l'abri de sa langue et de sa main ».",
        },
        {
          statement: "Ce hadith ne concerne que les gestes violents.",
          answer: false,
          why: "Il cite aussi la langue, c'est-à-dire la parole.",
        },
      ],
      comprehension: [
        {
          q: "Que représente « la langue » dans ce hadith ?",
          options: [
            "Les paroles qui peuvent blesser (moquerie, médisance, insulte)",
            "La langue arabe",
            "Les récitations",
          ],
          correct: 0,
          why: "La langue désigne la parole et ses torts possibles.",
        },
        {
          q: "Que mesure ce hadith ?",
          options: [
            "La qualité du comportement envers les autres",
            "La quantité de prières",
            "Le niveau d'instruction",
          ],
          correct: 0,
          why: "Il décrit le musulman par la sécurité qu'il procure aux autres.",
        },
      ],
      situation: {
        text: "Tu es en colère sur un réseau social et tu es tenté d'écrire un commentaire blessant. Que fais-tu ?",
        options: [
          "Je m'abstiens d'écrire",
          "J'écris mais de façon anonyme",
          "J'écris puis j'efface plus tard",
        ],
        correct: 0,
        why: "Le plus sûr pour que les autres soient à l'abri de ta langue (et de ta main) est de t'abstenir.",
      },
      blanks: [
        ["musulman", "langue", "main"],
        ["celui", "l'abri", "musulmans"],
        ["musulman", "celui", "musulmans", "l'abri", "langue", "main"],
      ],
      order: [
        "Le musulman est celui dont",
        "les musulmans sont à l'abri de sa langue et de sa main",
      ],
      freeAnswer: "Un musulman ne fait de tort aux autres ni par sa langue ni par sa main.",
      freeKeys: ["langue", "main"],
    },
  },
];

/** Les 12 hadiths initiaux (rédigés à la main, translittération comprise), puis les lots importés des recueils. */
/**
 * Ordre de rotation du hadith du jour : on « disperse » la liste avec un pas premier avec N
 * pour que deux jours consécutifs ne portent pas sur le même thème ou le même recueil.
 * Ordre déterministe : le hadith d'une date donnée ne change pas d'un appareil à l'autre.
 */
function spread<T>(list: T[]): T[] {
  const n = list.length;
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const step = [37, 31, 29, 23, 19, 17, 13, 11, 7].find((k) => gcd(k, n) === 1) ?? 1;
  return list.map((_, i) => list[(i * step) % n]);
}

/** Tous les hadiths rédigés (y compris non vérifiés). */
export const ALL_HADITHS: Hadith[] = [...CORE, ...BATCHES];
/** Seuls les hadiths retrouvés dans une source de référence (voir verified.gen.ts) sont proposés. */
export const HADITHS: Hadith[] = spread(ALL_HADITHS.filter((h) => VERIFIED[h.id]));

export const THEMES = Array.from(new Set(HADITHS.flatMap((h) => h.themes))).sort((a, b) =>
  a.localeCompare(b, "fr"),
);

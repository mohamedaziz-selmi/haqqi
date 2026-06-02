import type { SourceSpine, Stage } from "@/lib/types";

/**
 * Garde à vue (police custody) vertical.
 * Source of truth: Code de procédure pénale (Tunisia), arts 13 bis–13 septies,
 * as amended by Loi n°2016-5 of 16 Feb 2016 (JORT n°15, 19 Feb 2016; in force 1 June 2016).
 * Arabic and French law text are each quoted from the official legislation-securite.tn
 * editions — never back-translated. Where the source extraction was elided, [...] marks it.
 */

export const source: SourceSpine = {
  lawFr: "Loi n°2016-5 du 16 février 2016 (Code de procédure pénale)",
  lawAr: "القانون عدد 5 لسنة 2016 المؤرّخ في 16 فيفري 2016 (مجلة الإجراءات الجزائية)",
  jortFr: "JORT n°15 du 19 février 2016",
  jortAr: "الرائد الرسمي عدد 15 بتاريخ 19 فيفري 2016",
  inForceFr: "En vigueur depuis le 1er juin 2016",
  inForceAr: "نافذٌ منذ غرّة جوان 2016",
  urlFr: "https://legislation-securite.tn/latest-laws/loi-n-2016-5-du-16-fevrier-2016-modifiant-et-completant-certaines-dispositions-du-code-de-procedure-penale/",
  urlAr: "https://legislation-securite.tn/ar/latest-laws/%D9%82%D8%A7%D9%86%D9%88%D9%86-%D8%B9%D8%AF%D8%AF-5-%D9%84%D8%B3%D9%86%D8%A9-2016-%D9%85%D8%A4%D8%B1%D8%AE-%D9%81%D9%8A-16-%D9%81%D9%8A%D9%81%D8%B1%D9%8A-2016-%D9%8A%D8%AA%D8%B9%D9%84%D9%82-%D8%A8/",
  lastVerified: "2026-06-01",
};

export const stages: Stage[] = [
  {
    id: "duree",
    index: 1,
    question: {
      fr: "Combien de temps la police peut-elle me garder ?",
      ar: "كم من الوقت يمكن للشرطة أن تحتفظ بي؟",
    },
    answer: {
      fr: "La garde à vue a une durée maximale et la police ne peut vous y placer qu'après autorisation du procureur de la République. Crime : 48 h, prolongeables une fois de 48 h par décision écrite, soit 4 jours au maximum. Délit : 48 h + 24 h, soit 3 jours au maximum. Contravention (en flagrant délit) : seulement le temps nécessaire à votre audition, sans dépasser 24 h, sans prolongation. Passé ces limites, on doit vous libérer ou vous présenter au procureur.",
      ar: "للاحتفاظ مدّةٌ قصوى، ولا يجوز للضابطة العدلية وضعُك تحته إلّا بإذنٍ من وكيل الجمهورية. جناية: 48 ساعة، تُمدَّد مرّةً واحدة بـ48 ساعة بقرارٍ كتابي، أي 4 أيام كحدٍّ أقصى. جنحة: 48 + 24 ساعة، أي 3 أيام كحدٍّ أقصى. مخالفة متلبَّسٌ بها: المدّة اللازمة لأخذ أقوالك فقط، في حدود 24 ساعة دون تمديد. وبانقضاء هذه الآجال يجب إطلاق سراحك أو تقديمك إلى وكيل الجمهورية.",
    },
    keyPoints: {
      fr: [
        "Crime : 48 h + 48 h = 4 jours maximum",
        "Délit : 48 h + 24 h = 3 jours maximum",
        "Contravention : 24 h, sans prolongation",
        "La détention exige l'autorisation du procureur",
        "Toute prolongation doit être écrite",
        "Une violation entraîne la nullité des actes",
      ],
      ar: [
        "جناية: 48 + 48 = 4 أيام كحدٍّ أقصى",
        "جنحة: 48 + 24 = 3 أيام كحدٍّ أقصى",
        "مخالفة: 24 ساعة دون تمديد",
        "الاحتفاظ يستوجب إذن وكيل الجمهورية",
        "كلّ تمديدٍ يكون كتابيًّا",
        "كلّ مخالفةٍ توجب بطلان الأعمال",
      ],
    },
    law: [
      {
        articleFr: "Article 13 bis (extraits)",
        articleAr: "الفصل 13 مكرر (مقتطفات)",
        textFr:
          "…ne peuvent garder le suspect qu'après autorisation du procureur de la République et pour une durée ne dépassant pas quarante-huit heures. […] En cas de contraventions flagrantes, le suspect ne peut être mis en garde à vue que pendant la durée nécessaire pour son interrogatoire, sans qu'elle ne dépasse les vingt-quatre heures […]. Le procureur de la République peut, par décision écrite, prolonger la durée de la garde à vue une seule fois pour une durée de vingt-quatre heures en matière de délits, et de quarante-huit heures en matière de crimes.",
        textAr:
          "[...] الاحتفاظ بذي الشبهة، إلا بعد أن يأذن لهم وكيل الجمهورية بذلك، ولمدة لا تتجاوز ثمانية وأربعين ساعة [...] أما في المخالفات المتلبس بها فلا يجوز الاحتفاظ بذي الشبهة إلا المدّة اللازمة لأخذ أقواله على ألا تتجاوز مدة الاحتفاظ أربعة وعشرين ساعة [...] ويمكن لوكيل الجمهورية التمديد كتابيا في أجل الاحتفاظ مرة واحدة فقط لمدة أربعة وعشرين ساعة في مادة الجنح وثمانية وأربعين ساعة في مادة الجنايات.",
      },
    ],
    inPractice: {
      note: {
        fr: "Human Rights Watch relève que le point de départ exact de la garde à vue est souvent mal défini, ce qui permet d'étirer les délais.",
        ar: "تلاحظ هيومن رايتس ووتش أنّ لحظة بدء الاحتفاظ كثيرًا ما تكون غير محدّدة بدقّة، ممّا يتيح إطالة الآجال عمليًّا.",
      },
      source: "HRW, 2018",
    },
    confidence: "high",
    related: ["information", "fin"],
  },
  {
    id: "information",
    index: 2,
    question: {
      fr: "Que doit me dire la police quand elle me place en garde à vue ?",
      ar: "ماذا يجب أن تُعلمني به الشرطة عند وضعي تحت الاحتفاظ؟",
    },
    answer: {
      fr: "Dès votre placement, la police doit vous informer, dans une langue que vous comprenez, de la mesure prise contre vous, de sa cause, de sa durée et de la possibilité de prolongation. Elle doit aussi vous lire vos droits, notamment celui de demander un examen médical et celui de choisir un avocat. Ce qu'elle n'est pas tenue de vous dire — un droit au silence — est traité à l'étape suivante.",
      ar: "بمجرّد وضعك تحت الاحتفاظ، يجب على الضابطة العدلية أن تُعلمك، بلغةٍ تفهمها، بالإجراء المتّخذ ضدّك وسببه ومدّته وإمكانية تمديده، وأن تتلوَ عليك حقوقك، ولا سيّما طلب فحصٍ طبّي واختيار محامٍ. أمّا ما لا تُلزَم بإعلامك به — حقّ الصمت — فيُعالَج في المرحلة الموالية.",
    },
    keyPoints: {
      fr: [
        "L'information se fait dans une langue comprise",
        "Contenu : mesure, cause, durée, prolongation possible",
        "Lecture des droits : examen médical et avocat",
        "L'omission est une cause de nullité",
      ],
      ar: [
        "الإعلام يكون بلغةٍ مفهومة",
        "المحتوى: الإجراء، السبب، المدّة، إمكانية التمديد",
        "تلاوة الحقوق: الفحص الطبّي والمحامي",
        "الإغفال موجبٌ للبطلان",
      ],
    },
    law: [
      {
        articleFr: "Article 13 bis, alinéa 4",
        articleAr: "الفصل 13 مكرر، الفقرة 4",
        textFr:
          "Lors de la garde à vue, les officiers de police judiciaire doivent informer le suspect dans la langue qu'il comprenne de la mesure prise à son encontre, de sa cause, de sa durée et la possibilité qu'elle soit prolongée […] et la lecture de ce que lui garantit la loi, notamment la possibilité de demander d'être soumis à un examen médical et son droit de désigner un avocat pour l'assister.",
        textAr:
          "على مأموري الضابطة العدلية عند الاحتفاظ بذي الشبهة أن يعلموه بلغة يفهمها بالإجراء المتخذ ضده وسببه ومدته وقابليته [للتمديد] [...] وتلاوة ما يضمنه له القانون من طلب عرضه على الفحص الطبي وحقه في اختيار محام.",
      },
    ],
    inPractice: {
      note: {
        fr: "Sur 30 personnes interrogées par HRW, 21 ont déclaré ne pas avoir été informées de leur droit à un avocat ou s'être vu refuser l'accès. C'est l'obligation la plus fréquemment violée.",
        ar: "من بين 30 شخصًا قابلتهم هيومن رايتس ووتش، أفاد 21 بأنّهم لم يُعلَموا بحقّهم في محامٍ أو مُنعوا منه. وهو الالتزام الأكثر إخلالًا به.",
      },
      source: "HRW, 2018",
    },
    confidence: "high",
    related: ["silence", "avocat"],
  },
  {
    id: "notification",
    index: 3,
    question: {
      fr: "Ma famille sera-t-elle prévenue de mon arrestation ?",
      ar: "هل سيتمّ إعلام عائلتي بإيقافي؟",
    },
    answer: {
      fr: "Oui. L'officier de police judiciaire doit, sans délai, informer un proche de votre choix — un ascendant, descendant, frère ou sœur, conjoint, ou toute autre personne que vous désignez — de la mesure prise contre vous et de votre demande d'avocat, par un moyen laissant une trace écrite. Si vous êtes étranger, ce sont les autorités consulaires qui sont prévenues.",
      ar: "نعم. على مأمور الضابطة العدلية أن يُعلم فورًا أحدَ أقاربك حسب اختيارك — أصلًا أو فرعًا أو أخًا/أختًا أو قرينًا، أو أيّ شخصٍ آخر تعيّنه — بالإجراء المتّخذ ضدّك وبطلبك محاميًا، بوسيلةٍ تترك أثرًا كتابيًّا. وإن كنت أجنبيًّا، تُعلَم السلطات القنصلية.",
    },
    keyPoints: {
      fr: [
        "Notification « sans délai »",
        "Bénéficiaire : un proche au choix (ou le consulat si étranger)",
        "Objet : la mesure et votre demande d'avocat",
        "Une trace écrite est obligatoire",
      ],
      ar: [
        "الإعلام «فورًا»",
        "المستفيد: قريبٌ حسب الاختيار (أو القنصلية للأجنبي)",
        "الموضوع: الإجراء وطلبك محاميًا",
        "وجوب الأثر الكتابي",
      ],
    },
    law: [
      {
        articleFr: "Article 13 bis, alinéa 5",
        articleAr: "الفصل 13 مكرر، الفقرة 5",
        textFr:
          "L'officier de police judiciaire doit informer, sans délai, l'un des ascendants ou descendants ou frères ou sœurs ou conjoint du suspect, ou toute autre personne qu'il désigne selon son choix, et le cas échéant, les autorités diplomatiques ou consulaires si le suspect est un étranger, de la mesure prise à son encontre ainsi que sa demande de désigner un avocat par tout moyen laissant une trace écrite.",
        textAr:
          "يجب على مأمور الضابطة العدلية أن يعلم فورا أحد أصول أو فروع أو إخوة أو قرين ذي الشبهة أو من يعينه حسب اختياره أو عند الاقتضاء السلط الديبلوماسية أو القنصلية إذا كان ذو الشبهة أجنبيا بالإجراء المتخذ ضده [...]",
      },
    ],
    inPractice: {
      note: {
        fr: "Aucune statistique dédiée sur le respect de cette notification n'a été trouvée ; les rapports documentent surtout le déficit d'accès à l'avocat.",
        ar: "لم نعثر على إحصائيةٍ مخصّصة بشأن مدى احترام هذا الإعلام؛ والتقارير توثّق أساسًا نقص النفاذ إلى المحامي.",
      },
      dataGap: true,
    },
    confidence: "high",
    related: ["information", "avocat"],
  },
  {
    id: "silence",
    index: 4,
    question: {
      fr: "Suis-je obligé de répondre aux questions de la police ?",
      ar: "هل أنا مُلزَمٌ بالإجابة عن أسئلة الشرطة؟",
    },
    answer: {
      fr: "Contrairement à une idée répandue, le droit tunisien ne prévoit pas explicitement de « droit au silence » en garde à vue. La loi énumère ce qu'on doit vous dire — la mesure, sa cause, sa durée, l'examen médical, l'avocat — mais le droit de ne pas répondre n'y figure pas. Votre vraie protection face à l'interrogatoire est la présence de votre avocat, pas une formule « à l'américaine » qui n'existe pas ici.",
      ar: "خلافًا لاعتقادٍ شائع، لا ينصّ القانون التونسي صراحةً على «حقّ الصمت» أثناء الاحتفاظ. فالقانون يُعدّد ما يجب إعلامك به — الإجراء، السبب، المدّة، الفحص الطبّي، المحامي — أمّا حقّ عدم الإجابة فغير واردٍ فيه. وحمايتك الحقيقية أمام السماع هي حضور محاميك، لا صيغةٌ «على الطريقة الأمريكية» لا وجود لها هنا.",
    },
    keyPoints: {
      fr: [
        "Pas de droit au silence explicite (art. 13 bis–13 septies)",
        "La liste des droits notifiés ne le mentionne pas",
        "Lacune critiquée par les organisations de droits humains",
        "Garantie pratique : l'avocat, pas le silence",
        "Ne pas importer le « Miranda » américain",
      ],
      ar: [
        "لا حقّ صمتٍ صريح (الفصول 13 مكرر–13 سابعا)",
        "قائمة الحقوق المُبلَّغة لا تذكره",
        "ثغرةٌ تنتقدها منظمات حقوق الإنسان",
        "الضمانة العملية: المحامي لا الصمت",
        "عدم استيراد «ميراندا» الأمريكية",
      ],
    },
    law: [
      {
        articleFr: "Article 13 bis, alinéa 4 — ce qui doit vous être notifié (le silence n'y est pas)",
        articleAr: "الفصل 13 مكرر، الفقرة 4 — ما يجب إعلامك به (الصمت غير وارد)",
        textFr:
          "[…] la lecture de ce que lui garantit la loi, notamment la possibilité de demander d'être soumis à un examen médical et son droit de désigner un avocat pour l'assister. (Aucune mention d'un droit de garder le silence dans les articles 13 bis à 13 septies.)",
        textAr:
          "[...] وتلاوة ما يضمنه له القانون من طلب عرضه على الفحص الطبي وحقه في اختيار محام. (لا ذكر لحقّ الصمت في الفصول من 13 مكرر إلى 13 سابعا.)",
      },
    ],
    inPractice: {
      note: {
        fr: "HRW et d'autres relèvent l'absence d'un droit au silence comme une lacune de la réforme de 2016 ; beaucoup répondent en croyant y être obligés.",
        ar: "تشير هيومن رايتس ووتش وغيرها إلى غياب حقّ الصمت باعتباره ثغرةً في إصلاح 2016؛ ويُجيب كثيرون اعتقادًا منهم بأنّهم مُلزَمون.",
      },
      source: "HRW, 2018",
    },
    confidence: "high",
    related: ["information", "avocat"],
  },
  {
    id: "avocat",
    index: 5,
    question: {
      fr: "Puis-je avoir un avocat pendant ma garde à vue ?",
      ar: "هل يحقّ لي الاستعانة بمحامٍ أثناء الاحتفاظ؟",
    },
    answer: {
      fr: "Oui. Dès votre placement, vous — ou un proche, ou la personne de votre choix — pouvez demander un avocat pour vous assister pendant votre interrogatoire. Si vous êtes soupçonné d'un crime et que vous n'avez pas d'avocat, l'État doit vous en désigner un. Une fois l'avocat choisi, la police ne peut pas vous interroger sans sa présence — sauf si vous y renoncez expressément, ou si l'avocat, dûment convoqué, ne se présente pas.",
      ar: "نعم. بمجرّد وضعك تحت الاحتفاظ، يمكنك أنت — أو أحد أقاربك أو شخصٌ تختاره — أن تطلب محاميًا يحضر معك أثناء سماعك. وإذا كنت موضوعَ شبهةٍ في جناية ولم تختر محاميًا وطلبت تعيينه، وجب أن يُعيَّن لك محامٍ. وبمجرّد اختيارك محاميًا، لا يجوز للضابطة العدلية سماعك إلّا بحضوره — إلّا إذا تنازلت عن ذلك صراحةً، أو تخلّف المحامي عن الحضور في الموعد رغم استدعائه كما يجب.",
    },
    keyPoints: {
      fr: [
        "Demande possible par vous, un proche, ou le consulat si étranger",
        "Crime sans avocat : désignation obligatoire par le bâtonnier régional",
        "Pas d'interrogatoire sans l'avocat, sauf renonciation ou absence après convocation",
        "Exception terrorisme : voir l'étape dédiée",
      ],
      ar: [
        "يطلبه أنت أو قريبٌ أو القنصلية إن كنت أجنبيًّا",
        "جناية بلا محامٍ: التعيين وجوبيٌّ من رئيس الفرع الجهوي للمحامين",
        "لا سماع دون حضور المحامي، إلّا بتنازلٍ أو تخلّفٍ بعد الاستدعاء",
        "استثناء الإرهاب: انظر المرحلة المخصّصة",
      ],
    },
    law: [
      {
        articleFr: "Article 13 ter",
        articleAr: "الفصل 13 ثالثا",
        textFr:
          "Le gardé à vue, l'un de ses ascendants, ou descendants, ou frères, ou sœurs, ou conjoint ou une personne de son choix ou, le cas échéant, les autorités diplomatiques ou consulaires si le gardé à vue est un étranger peuvent demander, au cours de la période de la garde à vue, la désignation d'un avocat pour l'assister lors de son interrogatoire ou sa confrontation avec autrui par les officiers de police judiciaire. À défaut de choix, quand le suspect est inculpé de crime et demande qu'on lui désigne un avocat, un avocat doit lui être désigné. Le président de la section régionale des avocats ou son représentant procède à la désignation d'un avocat parmi la liste de permanence établie à cet effet. Si le gardé à vue […] désigne un avocat […], ce dernier est informé par l'officier de police judiciaire sans délai par tout moyen laissant une trace écrite, de la date de l'interrogatoire […], et dans ce cas, il ne peut être procédé à l'interrogatoire ou aux confrontations sans la présence de l'avocat concerné, à moins que le gardé à vue ne renonce expressément à son choix ou que l'avocat ne se présente pas à la date prévue bien qu'il a été dûment convoqué.",
        textAr:
          "يمكن للمحتفظ به أو لأحد أصوله أو فروعه أو إخوته أو قرينه أو من يعيّنه حسب اختياره أو عند الاقتضاء السلط الديبلوماسية أو القنصلية إذا كان المحتفظ به أجنبيا، أن يطلب خلال مدة الاحتفاظ إنابة محام يتولى الحضور معه خلال سماعه أو مكافحته بغيره من قبل الباحث الابتدائي. وإذا كانت الجريمة الواقع لأجلها الاحتفاظ جناية ولم يختر ذو الشبهة محاميا وطلب ذلك وجب تعيين محام له. ويتولى رئيس الفرع الجهوي للمحامين أو من ينوبه تعيين محام من ضمن قائمة استمرار معدة للغرض وينص على ذلك بالمحضر. فإذا اختار المحتفظ به [...] محاميا للحضور معه عند سماعه، يتم إعلام هذا الأخير فورا بأي وسيلة تترك أثرا كتابيا من طرف مأمور الضابطة العدلية بموعد سماع منوّبه وبموضوع الجريمة المنسوبة إليه، وفي هذه الصورة لا يتم السماع أو إجراء المكافحات اللازمة إلا بحضور المحامي المعني ما لم يعدل المحتفظ به عن اختياره صراحة أو يتخلف المحامي عن الحضور بالموعد بعد استدعائه كما يجب.",
      },
    ],
    inPractice: {
      note: {
        fr: "Sur 24 363 gardes à vue (juin 2016–avril 2017), environ 22 % seulement des personnes ont effectivement vu un avocat ; la plupart des personnes interrogées n'avaient pas été informées de ce droit.",
        ar: "من بين 24,363 حالة احتفاظ (جوان 2016 – أفريل 2017)، لم يَرَ محاميًا فعليًّا سوى نحو 22٪؛ ومعظم من تمّت مقابلتهم لم يُعلَموا بهذا الحقّ.",
      },
      source: "HRW, 2018",
    },
    confidence: "high",
    related: ["role-avocat", "terrorisme", "silence"],
  },
  {
    id: "role-avocat",
    index: 6,
    question: {
      fr: "Concrètement, que peut faire mon avocat pendant la garde à vue ?",
      ar: "ما الذي يمكن لمحاميَّ فعلُه عمليًّا أثناء الاحتفاظ؟",
    },
    answer: {
      fr: "Votre avocat peut vous rencontrer en privé une fois, 30 minutes (et de nouveau à chaque prolongation) ; consulter le dossier 1 heure avant l'interrogatoire, sans en faire de copies ; assister à l'interrogatoire et aux confrontations et y consigner ses observations ; poser des questions à la fin et joindre des observations écrites. Ce sont des droits réels, mais volontairement encadrés.",
      ar: "يمكن لمحاميك أن يقابلك على انفرادٍ مرّةً واحدة، نصفَ ساعة (ومن جديدٍ عند كلّ تمديد)؛ ويطّلع على الملفّ ساعةً قبل السماع دون أخذ نسخ؛ ويحضر السماع والمكافحات ويُدرج ملاحظاته؛ ويطرح أسئلةً في النهاية ويُضيف ملاحظاتٍ كتابية. حقوقٌ حقيقيّةٌ لكنّها مُؤطَّرةٌ عمدًا.",
    },
    keyPoints: {
      fr: [
        "Entretien privé de 30 min, renouvelé à chaque prolongation",
        "Consultation du dossier 1 h avant, sans copie",
        "Présence à l'interrogatoire, observations au procès-verbal",
        "Questions à la fin et observations écrites",
      ],
      ar: [
        "مقابلةٌ على انفرادٍ 30 دقيقة، تتجدّد عند كلّ تمديد",
        "الاطّلاع على الملفّ ساعةً قبله دون نسخ",
        "الحضور في السماع، وإدراج الملاحظات بالمحضر",
        "أسئلةٌ في النهاية وملاحظاتٌ كتابية",
      ],
    },
    law: [
      {
        articleFr: "Article 13 quater",
        articleAr: "الفصل 13 رابعا",
        textFr:
          "L'avocat du gardé à vue a le droit, s'il le demande, de visiter son client, l'entretenir individuellement une seule fois au cours de la garde à vue pendant une demi-heure. En cas de prolongation […], le gardé à vue ou son avocat peut demander de nouveau un entretien […].",
        textAr:
          "لمحامي المحتفظ به زيارة منوّبه إذا طلب ذلك وله مقابلته على انفراد مرة واحدة طيلة مدة الاحتفاظ ولمدة نصف ساعة. وفي صورة التمديد في مدة الاحتفاظ يمكن للمحتفظ به أو لمحاميه أن يطلب من جديد مقابلته [...]",
      },
      {
        articleFr: "Article 13 quinquies",
        articleAr: "الفصل 13 خامسا",
        textFr:
          "L'avocat peut consulter les procédures de l'enquête, une heure avant la date de l'interrogatoire ou de la confrontation, sans en prendre des copies […]. L'avocat assiste à l'interrogatoire et à la confrontation du gardé à vue avec autrui et mentionne ses observations dans les procès-verbaux de l'interrogatoire […].",
        textAr:
          "يمكّن المحامي من الاطلاع على إجراءات البحث قبل موعد السماع أو المكافحة بساعة دون أخذ نسخ منها [...] ويحضر المحامي سماع المحتفظ به ومكافحته بغيره ويضمّن ملاحظاته بمحاضر السماع [...]",
      },
      {
        articleFr: "Article 13 sexies",
        articleAr: "الفصل 13 سادسا",
        textFr:
          "À l'issue de l'interrogatoire ou de la confrontation par l'officier de police judiciaire, l'avocat du gardé à vue peut, le cas échéant, poser des questions […] mentionner ses observations écrites […] et les ajouter aux procédures de l'enquête.",
        textAr:
          "لمحامي المحتفظ به أن يلقي أسئلة بعد انتهاء مأمور الضابطة العدلية من سماع ذي الشبهة [...] وله أن يضمّن ملاحظاته الكتابية ويضيفها إلى إجراءات البحث.",
      },
    ],
    inPractice: {
      note: {
        fr: "Les limites (30 minutes, interdiction de copier le dossier, 1 heure de préparation) sont critiquées comme bridant une défense efficace.",
        ar: "تُنتقَد القيود (30 دقيقة، منع نسخ الملفّ، ساعة تحضير) لأنّها تحدّ من فعالية الدفاع.",
      },
      source: "HRW, 2018",
    },
    confidence: "high",
    related: ["avocat", "terrorisme"],
  },
  {
    id: "terrorisme",
    index: 7,
    question: {
      fr: "Mes droits changent-ils si l'affaire est qualifiée de terrorisme ?",
      ar: "هل تتغيّر حقوقي إذا وُصِفت القضية بالإرهاب؟",
    },
    answer: {
      fr: "Oui, et c'est l'exception la plus lourde. Dans les affaires terroristes, si l'enquête l'exige, le procureur peut écarter votre avocat jusqu'à 48 heures à compter du début de la garde à vue : pas de visite, pas d'entretien, pas de présence à l'interrogatoire, pas d'accès au dossier. Passé ce délai, vos droits redeviennent ceux des étapes précédentes.",
      ar: "نعم، وهو الاستثناء الأثقل. في القضايا الإرهابية، إذا اقتضى البحثُ ذلك، يمكن لوكيل الجمهورية منعَ محاميك مدّةً تصل إلى 48 ساعة من بداية الاحتفاظ: لا زيارةَ، ولا مقابلةَ، ولا حضورَ للسماع، ولا اطّلاعَ على الملفّ. وبعد ذلك تعود حقوقك إلى ما سبق.",
    },
    keyPoints: {
      fr: [
        "Seulement « affaires terroristes » et nécessité de l'enquête",
        "Avocat écarté pour 48 h au plus, dès le début",
        "Couvre visite, entretien, interrogatoire et dossier",
        "Exception très critiquée (définition large du terrorisme)",
      ],
      ar: [
        "فقط «القضايا الإرهابية» وضرورة البحث",
        "إبعاد المحامي 48 ساعة على الأكثر، من البداية",
        "يشمل الزيارة والمقابلة والسماع والملفّ",
        "استثناءٌ مُنتقَدٌ بشدّة (تعريفٌ واسع للإرهاب)",
      ],
    },
    law: [
      {
        articleFr: "Article 13 ter, dernier alinéa",
        articleAr: "الفصل 13 ثالثا، الفقرة الأخيرة",
        textFr:
          "Le procureur de la République peut, dans les affaires terroristes et dans le cas où la nécessité de l'enquête l'exige, ne pas permettre l'avocat, pour une durée ne dépassant pas quarante-huit heures de la date de garde à vue, de visiter le suspect, de l'entretenir, d'assister à l'interrogatoire ou à la confrontation avec autrui ou de consulter des pièces du dossier.",
        textAr:
          "ويمكن لوكيل الجمهورية لضرورة البحث في القضايا الإرهابية ألا يسمح للمحامي بزيارة ذي الشبهة ومقابلته وحضور سماعه أو مكافحته بغيره أو الاطلاع على أوراق الملف على ألا تتجاوز مدّة المنع ثمانية وأربعين ساعة من تاريخ الاحتفاظ.",
      },
    ],
    inPractice: {
      note: {
        fr: "Amnesty International et HRW dénoncent cette mise à l'écart et la définition large du terrorisme (loi 2015-26) comme un terrain d'abus. Cette plateforme signale l'exception mais reste hors des affaires politiques.",
        ar: "تندّد منظمتا العفو الدولية وهيومن رايتس ووتش بهذا الإبعاد وبالتعريف الواسع للإرهاب (قانون 2015-26) باعتباره مجالًا للتجاوزات. وهذه المنصّة تُنبّه إلى الاستثناء وتبقى خارج القضايا السياسية.",
      },
      source: "Amnesty / HRW",
    },
    confidence: "high",
    related: ["avocat", "role-avocat"],
  },
  {
    id: "non-detenu",
    index: 8,
    question: {
      fr: "Et si je suis convoqué sans être en garde à vue, ou si je suis la victime ?",
      ar: "وماذا إن استُدعيتُ دون احتفاظ، أو كنتُ أنا المتضرّر؟",
    },
    answer: {
      fr: "Vous avez aussi droit à un avocat. Si vous êtes entendu sans être placé en garde à vue, ou si vous êtes la partie lésée (personne physique ou morale), vous pouvez désigner un avocat pour vous assister lors de l'audition ou de la confrontation — et la police doit vous informer de ce droit avant de vous entendre. Votre avocat peut consulter le dossier et déposer des observations écrites.",
      ar: "لك أيضًا الحقّ في محامٍ. فإن كنت تُسمَع دون أن تكون محتفَظًا بك، أو كنت الطرف المتضرّر (شخصًا طبيعيًّا أو معنويًّا)، يمكنك اختيار محامٍ يساعدك أثناء السماع أو المكافحة — وعلى الضابطة العدلية أن تُعلمك بهذا الحقّ قبل سماعك. ويمكن لمحاميك الاطّلاع على الملفّ وتقديم ملاحظاتٍ كتابية.",
    },
    keyPoints: {
      fr: [
        "Concerne le suspect non gardé à vue ET la victime",
        "Information obligatoire du droit avant l'audition",
        "L'avocat consulte le dossier et dépose des observations",
      ],
      ar: [
        "يخصّ المشتبه به غير المحتفَظ به والمتضرّر",
        "إعلامٌ وجوبيٌّ بالحقّ قبل السماع",
        "المحامي يطّلع على الملفّ ويقدّم ملاحظات",
      ],
    },
    law: [
      {
        articleFr: "Article 13 septies",
        articleAr: "الفصل 13 سابعا",
        textFr:
          "Le suspect qui n'est pas en garde à vue par les officiers de police judiciaire ou partie lésée qu'elle soit une personne physique ou morale, ont le droit de désigner un avocat pour les assister lors de l'interrogatoire ou de la confrontation avec autrui. L'officier de police judiciaire doit, dans ce cas, informer le suspect, la partie lésée […] de leur droit de désigner un avocat avant son interrogatoire […].",
        textAr:
          "لذي الشبهة في غير حالة الاحتفاظ من طرف مأموري الضابطة العدلية وللمتضرر سواء كان شخصا طبيعيا أو معنويا أن يختار محاميا لمساعدته عند سماعه أو مكافحته بغيره. وعلى مأمور الضابطة العدلية في هذه الصورة إعلام ذي الشبهة والمتضرر [...] بحقهما في اختيار محام قبل السماع [...]",
      },
    ],
    inPractice: {
      note: {
        fr: "Beaucoup de personnes convoquées se présentent sans avocat faute de connaître ce droit. Aucune statistique dédiée n'a été trouvée.",
        ar: "يحضر كثيرٌ من المستدعَين دون محامٍ لجهلهم بهذا الحقّ. ولم نعثر على إحصائيةٍ مخصّصة.",
      },
      dataGap: true,
    },
    confidence: "high",
    related: ["avocat", "role-avocat"],
  },
  {
    id: "fin",
    index: 9,
    question: {
      fr: "Que se passe-t-il quand le délai de garde à vue est écoulé ?",
      ar: "ماذا يحدث عند انقضاء أجل الاحتفاظ؟",
    },
    answer: {
      fr: "La garde à vue ne peut pas dépasser les limites de l'étape 1. À l'échéance, on doit soit vous libérer, soit vous présenter au procureur de la République, qui décide : libération, poursuite directe, ou renvoi à un juge d'instruction. Là commence une autre phase — la détention préventive — avec ses propres règles, en dehors de ce parcours.",
      ar: "لا يجوز أن يتجاوز الاحتفاظ الحدودَ الواردة في المرحلة 1. وعند انقضاء الأجل يجب إمّا إطلاق سراحك أو تقديمك إلى وكيل الجمهورية، الذي يقرّر: الإفراج، أو التتبّع المباشر، أو الإحالة على قاضي تحقيق. ومن هنا تبدأ مرحلةٌ أخرى — الإيقاف التحفّظي — لها قواعدها الخاصّة، خارج هذا المسار.",
    },
    keyPoints: {
      fr: [
        "Dépasser le délai est illégal (nullité, étape 1)",
        "Issue : libération ou présentation au procureur",
        "Le procureur oriente la suite",
        "La détention préventive est un régime distinct",
      ],
      ar: [
        "تجاوز الأجل غير قانوني (بطلان، المرحلة 1)",
        "المآل: إفراجٌ أو تقديمٌ لوكيل الجمهورية",
        "وكيل الجمهورية يوجّه ما بعده",
        "الإيقاف التحفّظي نظامٌ مستقلّ",
      ],
    },
    law: [
      {
        articleFr: "Article 13 bis — le plafond de durée (voir étape 1)",
        articleAr: "الفصل 13 مكرر — سقف المدّة (انظر المرحلة 1)",
        textFr:
          "La durée maximale et son plafond figurent à l'article 13 bis (étape 1). La présentation au procureur à l'expiration de la garde à vue est confirmée en pratique par les rapports de terrain.",
        textAr:
          "المدّة القصوى وسقفها واردان بالفصل 13 مكرر (المرحلة 1). أمّا تقديم المحتفظ به إلى وكيل الجمهورية عند انقضاء الأجل فتؤكّده تقارير الميدان عمليًّا.",
      },
    ],
    lawNote: {
      fr: "Précision honnête : l'article exact qui régit la présentation au procureur en fin de garde à vue n'est pas encore vérifié. Il sera confirmé dans le module « détention préventive » plutôt que cité de mémoire.",
      ar: "توضيحٌ أمين: الفصل الذي يحكم تقديم المحتفظ به إلى وكيل الجمهورية عند انتهاء الاحتفاظ لم يُتحقَّق منه بعد. سيُؤكَّد في وحدة «الإيقاف التحفّظي» بدل الاستشهاد به من الذاكرة.",
    },
    inPractice: {
      note: {
        fr: "HRW relève des prolongations fréquentes et une frontière garde à vue / détention préventive mal comprise du public.",
        ar: "تشير هيومن رايتس ووتش إلى تواتر التمديدات وإلى التباس الحدّ بين الاحتفاظ والإيقاف التحفّظي لدى العموم.",
      },
      source: "HRW, 2018",
    },
    confidence: "high",
    related: ["duree"],
  },
];

export const getStage = (id: string) => stages.find((s) => s.id === id);
export const stageIds = stages.map((s) => s.id);

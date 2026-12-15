/* Données de démonstration — toutes fictives, sauf les noms de lieux de Marseille
   et quelques classiques du chaâbi. Moment simulé : lundi 14 décembre 2026, 13 h 34. */
(function (root) {
  'use strict';

  var CHANNELS = [
    { id: '98fm', studio: 1, name: 'Gazelle 98 FM', short: '98 FM', theme: 'Culture & Patrimoine',
      color: '#0B5A86', ink: '#FFFFFF', light: '#6CB8E6', text: '#0B5A86', kind: 'Antenne FM, aussi en ligne',
      ar: { name: 'غزالة 98 إف إم', short: '98 إف إم', theme: 'ثقافة وتراث' },
      pitch: 'L’antenne historique sur la FM : la mémoire, la culture et les musiques du Maghreb, au cœur de Marseille.' },
    { id: 'solidarite', studio: 2, name: 'Gazelle Solidarité', short: 'Solidarité', theme: 'Social & Solidarité',
      color: '#2B8A75', ink: '#FFFFFF', light: '#5FC2AA', text: '#1F6E5D', kind: 'Webradio',
      ar: { name: 'غزالة تضامن', short: 'تضامن', theme: 'اجتماعي وتضامن' },
      pitch: 'Vos droits, votre santé, l’emploi et les initiatives solidaires : la webradio qui rend service.' },
    { id: 'musique', studio: 3, name: 'Gazelle Musique', short: 'Musique', theme: 'Musique & Jeunesse',
      color: '#C8553D', ink: '#FFFFFF', light: '#EE8D76', text: '#A8432E', kind: 'Webradio',
      ar: { name: 'غزالة موسيقى', short: 'موسيقى', theme: 'موسيقى وشباب' },
      pitch: 'Raï, rap marseillais, chaâbi, afro : la webradio des jeunes et des talents des quartiers.' },
    { id: 'debats', studio: 4, name: 'Gazelle Débats', short: 'Débats', theme: 'Débats & Associations',
      color: '#B07D1E', ink: '#FFFFFF', light: '#E0B45A', text: '#87600F', kind: 'Webradio',
      ar: { name: 'غزالة نقاشات', short: 'نقاشات', theme: 'نقاشات وجمعيات' },
      pitch: 'Le débat citoyen et la voix des associations : on écoute, on vote, on pose ses questions.' }
  ];

  /* Grilles du jour (heures de Marseille). type : Info, Culture, Musique, Pratique, Solidarité, Jeunesse, Débat, Rediffusion */
  var SCHEDULE = {
    '98fm': [
      { s: '06:00', e: '07:00', t: 'Douceurs du matin', h: 'Programmation musicale', type: 'Musique', d: 'Andalou, malouf et gharnati pour se réveiller en douceur.' },
      { s: '07:00', e: '09:00', t: 'Les Matins de la Gazelle', h: 'Mourad Benyahia & Inès Kaci', type: 'Info', d: 'L’actualité de Marseille et du Maghreb, la revue de presse et les invités du jour.' },
      { s: '09:00', e: '10:00', t: 'Marseille Matin', h: 'Farid Ouali', type: 'Info', d: 'Le magazine des quartiers : reportages, micro-trottoirs et initiatives.' },
      { s: '10:00', e: '12:00', t: 'Saveurs & Souvenirs', h: 'Khadija Mebarki', type: 'Culture', d: 'Cuisine du Maghreb, recettes de famille et souvenirs d’enfance.' },
      { s: '12:00', e: '13:00', t: 'Midi Chaâbi', h: 'Programmation musicale', type: 'Musique', d: 'Les grandes voix du chaâbi algérois.' },
      { s: '13:00', e: '14:30', t: 'Héritages', h: 'Nadia Benali', type: 'Culture', d: 'L’histoire du chaâbi à Marseille, avec des archives inédites et vos souvenirs.',
        ar: { t: 'تراثنا', d: 'تاريخ الشعبي في مرسيليا' } },
      { s: '14:30', e: '16:00', t: 'Mémoire des Chibanis', h: 'Hadj Rachid Belaïd', type: 'Culture', d: 'Les anciens racontent : l’arrivée, les métiers, les quartiers.' },
      { s: '16:00', e: '17:00', t: 'Les contes de Djeha', h: 'Samira Haddou', type: 'Jeunesse', d: 'Les histoires du Maghreb pour les enfants… et les parents.' },
      { s: '17:00', e: '19:00', t: 'Le Grand Retour', h: 'Farid Ouali & Inès Kaci', type: 'Info', d: 'L’actualité de la journée, la circulation et vos appels.' },
      { s: '19:00', e: '21:00', t: 'Soirée andalouse', h: 'Programmation musicale', type: 'Musique', d: 'Gharnati, malouf et andalou : les grandes voix.' },
      { s: '21:00', e: '24:00', t: 'Les Nuits du Maghreb', h: 'DJ Amine', type: 'Musique', d: 'Raï, chaâbi, kabyle : la playlist de la nuit.' }
    ],
    'solidarite': [
      { s: '06:00', e: '08:00', t: 'Playlist Solidarité', h: 'Programmation musicale', type: 'Musique', d: 'Musique et infos pratiques en continu.' },
      { s: '08:00', e: '09:00', t: 'Emploi Quartiers', h: 'Sofiane Djellal', type: 'Pratique', d: 'Offres d’emploi, formations et conseils pour décrocher un entretien.' },
      { s: '09:00', e: '11:00', t: 'Santé & Bien-être', h: 'Dr Amel Ziani', type: 'Pratique', d: 'Diabète, tension, santé mentale : les réponses d’une médecin.' },
      { s: '11:00', e: '13:00', t: 'La Main tendue', h: 'Rachida Amrani', type: 'Solidarité', d: 'Les initiatives solidaires de Marseille et les appels aux bénévoles.' },
      { s: '13:00', e: '14:00', t: 'Vos droits, vos démarches', h: 'Karim Haddad & Maître Sonia Belkacem', type: 'Pratique', d: 'Spécial retraite des chibanis : vos questions en direct.',
        ar: { t: 'حقوقكم وإجراءاتكم', d: 'خاص: تقاعد المهاجرين القدامى', h: 'كريم حداد والأستاذة سونيا بلقاسم' } },
      { s: '14:00', e: '16:00', t: 'Parole aux chibanis', h: 'Hadj Rachid Belaïd', type: 'Solidarité', d: 'Les anciens prennent le micro.' },
      { s: '16:00', e: '18:00', t: 'Familles & Éducation', h: 'Nora Benkhelifa', type: 'Pratique', d: 'École, parentalité et soutien scolaire.' },
      { s: '18:00', e: '19:00', t: 'L’Info solidaire', h: 'Rachida Amrani', type: 'Info', d: 'Le journal des associations et des collectes.' },
      { s: '19:00', e: '24:00', t: 'Rediffusions', h: 'Programmation', type: 'Rediffusion', d: 'Les meilleures émissions de la journée.' }
    ],
    'musique': [
      { s: '06:00', e: '09:00', t: 'Wake Up Massilia', h: 'Kenza', type: 'Musique', d: 'Le réveil musical : raï, rap et afro.' },
      { s: '09:00', e: '12:00', t: 'Hits du Maghreb', h: 'Programmation musicale', type: 'Musique', d: 'Les tubes d’Alger, de Casa et de Tunis.' },
      { s: '12:00', e: '15:00', t: 'Massilia Vibes', h: 'Yanis', type: 'Musique', d: 'Raï, rap marseillais et sons des quartiers.',
        ar: { d: 'راي، راب مرسيليا وأصوات الأحياء', h: 'يانيس' } },
      { s: '15:00', e: '17:00', t: 'Afterschool', h: 'Lyna & Bilel', type: 'Jeunesse', d: 'Le talk des 15-25 ans : études, sorties, réseaux.' },
      { s: '17:00', e: '19:00', t: 'Top Gazelle', h: 'Yanis', type: 'Musique', d: 'Le classement voté par les auditeurs.' },
      { s: '19:00', e: '21:00', t: 'Talents des quartiers', h: 'Kenza', type: 'Jeunesse', d: 'Les jeunes artistes de Marseille en studio.' },
      { s: '21:00', e: '24:00', t: 'Raï Night', h: 'DJ Nassim', type: 'Musique', d: 'Le meilleur du raï, d’hier et d’aujourd’hui.' }
    ],
    'debats': [
      { s: '06:00', e: '07:00', t: 'Rediffusion : L’Agora', h: 'Leïla Mansouri', type: 'Rediffusion', d: 'Le débat d’hier, pour ceux qui l’ont manqué.' },
      { s: '07:00', e: '09:00', t: 'La Revue des assos', h: 'Hakim Saïdi', type: 'Info', d: 'L’actualité associative de la semaine.' },
      { s: '09:00', e: '11:00', t: 'Citoyens de Marseille', h: 'Hakim Saïdi', type: 'Débat', d: 'Logement, transports, écoles : les élus face aux habitants.' },
      { s: '11:00', e: '13:00', t: 'La Tribune des assos', h: 'Malika Ferhat', type: 'Débat', d: 'Chaque jour, une association présente son action.' },
      { s: '13:00', e: '14:30', t: 'L’Agora', h: 'Leïla Mansouri', type: 'Débat', d: 'Transmettre l’arabe et le tamazight à nos enfants.',
        ar: { t: 'المنتدى', d: 'نقل العربية والأمازيغية إلى أبنائنا', h: 'ليلى منصوري' } },
      { s: '14:30', e: '16:00', t: 'Femmes en mouvement', h: 'Malika Ferhat', type: 'Débat', d: 'Paroles de femmes engagées dans les quartiers.' },
      { s: '16:00', e: '18:00', t: 'Jeunesse & Avenir', h: 'Sami Khelil', type: 'Jeunesse', d: 'Les jeunes débattent de leur avenir.' },
      { s: '18:00', e: '20:00', t: 'Le Grand Débat du soir', h: 'Leïla Mansouri & Hakim Saïdi', type: 'Débat', d: 'Un sujet, des invités, vos questions.' },
      { s: '20:00', e: '24:00', t: 'Rediffusions des débats', h: 'Programmation', type: 'Rediffusion', d: 'Les débats de la journée.' }
    ]
  };
  /* Traductions arabes des animateurs de l'émission en cours de 98 FM */
  SCHEDULE['98fm'][5].ar.h = 'نادية بن علي';

  var TYPES = ['Info', 'Culture', 'Musique', 'Pratique', 'Solidarité', 'Jeunesse', 'Débat', 'Rediffusion'];

  var HOSTS = {
    '98fm': [
      { n: 'Nadia Benali', r: 'Héritages' }, { n: 'Mourad Benyahia', r: 'Les Matins de la Gazelle' },
      { n: 'Inès Kaci', r: 'Les Matins · Le Grand Retour' }, { n: 'Hadj Rachid Belaïd', r: 'Mémoire des Chibanis' }
    ],
    'solidarite': [
      { n: 'Karim Haddad', r: 'Vos droits, vos démarches' }, { n: 'Sonia Belkacem', r: 'Juriste, invitée chaque lundi' },
      { n: 'Amel Ziani', r: 'Santé & Bien-être' }, { n: 'Rachida Amrani', r: 'La Main tendue' }
    ],
    'musique': [
      { n: 'Yanis', r: 'Massilia Vibes · Top Gazelle' }, { n: 'Kenza', r: 'Wake Up Massilia' },
      { n: 'DJ Nassim', r: 'Raï Night' }, { n: 'Lyna & Bilel', r: 'Afterschool' }
    ],
    'debats': [
      { n: 'Leïla Mansouri', r: 'L’Agora' }, { n: 'Hakim Saïdi', r: 'Citoyens de Marseille' },
      { n: 'Malika Ferhat', r: 'La Tribune des assos' }, { n: 'Sami Khelil', r: 'Jeunesse & Avenir' }
    ]
  };

  var NOW_PLAYING = {
    '98fm': { a: 'Dahmane El Harrachi', t: 'Ya Rayah', ar: 'دحمان الحراشي — يا الرايح',
      prev: [['13:29', 'Boudjemaa El Ankis', 'Rah El Ghali Rah'], ['13:22', 'El Hachemi Guerouabi', 'El Bareh'], ['13:14', 'El Hadj M’Hamed El Anka', 'El H’mam']] },
    'musique': { a: 'Lyna B. feat. Zak 13', t: 'Ya Bahr', ar: 'لينا ب. — يا بحر',
      prev: [['13:30', 'Nassim & Kenza', 'Marseille-Oran'], ['13:26', 'MC Baraka', 'Vieux-Port'], ['13:21', 'Inès Soul', 'Tamurt']] }
  };

  var LISTENERS = { '98fm': 2315, solidarite: 642, musique: 1487, debats: 873 };

  /* Sous-titres simulés (bêta) : quelques phrases par antenne. */
  var CAPTIONS = {
    '98fm': [
      ['Ce morceau, Ya Rayah, Dahmane El Harrachi l’a écrit en pensant à tous ceux qui sont partis.', 'هذه الأغنية، يا الرايح، كتبها دحمان الحراشي وهو يفكر في كل من رحلوا.'],
      ['À Marseille, on l’entendait dans tous les cafés de Belsunce.', 'في مرسيليا، كنا نسمعها في كل مقاهي بلزونس.'],
      ['Notre auditrice Samia nous appelle depuis le 15e arrondissement.', 'مستمعتنا سامية تتصل بنا من الدائرة الخامسة عشرة.'],
      ['« Mon père chantait ça en rentrant du port, le soir. »', '« كان أبي يغنيها عند عودته من الميناء مساءً. »'],
      ['On écoute maintenant une archive de 1974, enregistrée à la Porte d’Aix.', 'نستمع الآن إلى تسجيل أرشيفي من سنة 1974، سُجّل في باب إكس.']
    ],
    'solidarite': [
      ['Pour la retraite, la première étape, c’est de demander votre relevé de carrière.', 'بالنسبة للتقاعد، الخطوة الأولى هي طلب كشف مساركم المهني.'],
      ['Les années travaillées en Algérie, au Maroc ou en Tunisie peuvent être prises en compte.', 'يمكن احتساب سنوات العمل في الجزائر أو المغرب أو تونس.'],
      ['Ne restez pas seuls avec vos papiers : nos permanences sont gratuites.', 'لا تبقوا وحدكم مع أوراقكم: استشاراتنا مجانية.'],
      ['Question d’Ahmed, de la Belle de Mai : « Je n’ai pas tous mes bulletins de salaire. »', 'سؤال أحمد من بيل دو ماي: « ليست لدي كل كشوف الراتب. »']
    ],
    'musique': [
      ['Ya Bahr, le nouveau son de Lyna B. avec Zak 13 : ça tourne fort à Marseille !', 'يا بحر، الأغنية الجديدة للينا ب. مع زاك 13: نجاح كبير في مرسيليا!'],
      ['Envoyez vos dédicaces, on les lit juste après ce titre.', 'أرسلوا إهداءاتكم، سنقرأها مباشرة بعد هذه الأغنية.'],
      ['Ce soir à 19 h, les finalistes de Talents des quartiers sont en studio.', 'الليلة على الساعة 19، المتأهلون إلى نهائي مواهب الأحياء في الاستوديو.']
    ],
    'debats': [
      ['Transmettre la langue, ce n’est pas seulement l’école, c’est d’abord la maison.', 'نقل اللغة ليس فقط مسؤولية المدرسة، بل البيت أولًا.'],
      ['Rania, du 13e, demande s’il faudrait des cours d’arabe dans les écoles publiques.', 'رانيا من الدائرة 13 تسأل إن كان يجب تدريس العربية في المدارس العمومية.'],
      ['Pour le tamazight, plusieurs associations proposent déjà des ateliers le samedi.', 'بالنسبة للأمازيغية، تقترح عدة جمعيات ورشات يوم السبت.'],
      ['Votre avis compte : le sondage est ouvert jusqu’à la fin de l’émission.', 'رأيكم مهم: التصويت مفتوح حتى نهاية البرنامج.']
    ]
  };

  var CHAT = [
    { n: 'Samia', p: '13015', m: 'Salam ! Mon père adorait cette chanson 🤍', ago: '1 min' },
    { n: 'Karim', p: 'Montréal', m: 'On vous écoute depuis le Canada, saha !', ago: '2 min' },
    { n: 'Hadja Khadija', p: '15e', m: 'Allah y rahmou, Dahmane El Harrachi.', ago: '4 min' },
    { n: 'Yanis', p: 'Studio 3', m: 'Big up l’équipe de la 98 !', ago: '6 min' }
  ];

  var NEWS = [
    { id: 'n1', ch: 'solidarite', icon: 'scale', ago: 'il y a 25 min', ago_ar: 'منذ 25 دقيقة',
      t: 'Chibanis : une permanence retraite gratuite chaque mardi à la Belle de Mai',
      x: 'Des juristes bénévoles aident les anciens à reconstituer leur carrière, y compris les années travaillées au Maghreb.',
      t_ar: 'المتقاعدون القدامى: استشارة مجانية حول التقاعد كل ثلاثاء في بيل دو ماي',
      x_ar: 'حقوقيون متطوعون يساعدون كبار السن على إعادة تكوين مسارهم المهني، بما في ذلك سنوات العمل في المغرب الكبير.' },
    { id: 'n2', ch: '98fm', icon: 'music', ago: 'il y a 1 h', ago_ar: 'منذ ساعة',
      t: 'Culture : la Nuit du chaâbi revient samedi à Belsunce',
      x: 'Trois orchestres, une scène ouverte et la soirée en direct sur la 98 FM.',
      t_ar: 'ثقافة: ليلة الشعبي تعود يوم السبت إلى بلزونس',
      x_ar: 'ثلاث فرق موسيقية ومنصة مفتوحة، والسهرة على المباشر عبر 98 إف إم.' },
    { id: 'n3', ch: 'debats', icon: 'bus', ago: 'il y a 2 h', ago_ar: 'منذ ساعتين',
      t: 'Quartiers Nord : les habitants réclament plus de bus le soir',
      x: 'Après 21 h, certains quartiers restent sans transport. Le sujet sera débattu jeudi dans L’Agora.',
      t_ar: 'الأحياء الشمالية: السكان يطالبون بمزيد من الحافلات مساءً',
      x_ar: 'بعد الساعة التاسعة ليلًا تبقى بعض الأحياء دون نقل. سيُطرح الموضوع للنقاش يوم الخميس في المنتدى.' },
    { id: 'n4', ch: 'musique', icon: 'mic', ago: 'il y a 3 h', ago_ar: 'منذ 3 ساعات',
      t: 'Talents des quartiers : 12 jeunes artistes en finale',
      x: 'Votez jusqu’à dimanche : le gagnant enregistre son titre dans nos studios.',
      t_ar: 'مواهب الأحياء: 12 فنانًا شابًا في النهائي',
      x_ar: 'صوّتوا حتى يوم الأحد: الفائز يسجّل أغنيته في استوديوهاتنا.' }
  ];

  var DEDICACES = [
    { n: 'Samia', p: '13015', to: 'pour sa mère à Oran', m: 'Yemma, tu nous manques, on arrive en juillet !', read: true, ago: '2 min',
      ar: { n: 'سامية', p: '13015', to: 'إلى أمها في وهران', m: 'يمّا، اشتقنا إليك، سنأتي في جويلية!' } },
    { n: 'Bilal', p: '14e', to: 'pour les U15 de la Busserine', m: 'Champions ! Toute la cité est fière de vous.', read: false, ago: '5 min',
      ar: { n: 'بلال', p: 'الدائرة 14', to: 'إلى فريق أقل من 15 سنة في البوسرين', m: 'أبطال! الحي كله فخور بكم.' } },
    { n: 'Nour', p: 'Bruxelles', to: 'pour toute l’équipe', m: 'Salam Marseille, on vous écoute tous les matins !', read: true, ago: '9 min',
      ar: { n: 'نور', p: 'بروكسل', to: 'إلى فريق الإذاعة', m: 'سلام مرسيليا، نستمع إليكم كل صباح!' } },
    { n: 'Les chibanis du foyer', p: 'Belle de Mai', to: 'pour Ammi Saïd', m: 'Joyeux anniversaire pour tes 80 ans !', read: true, ago: '14 min',
      ar: { n: 'شيوخ الدار', p: 'بيل دو ماي', to: 'إلى عمي سعيد', m: 'عيد ميلاد سعيد بمناسبة 80 سنة!' } },
    { n: 'Yasmine', p: 'Aubagne', to: 'pour son mari Anis', m: 'Un an de mariage, et toujours le même sourire. Je t’aime !', read: false, ago: '18 min',
      ar: { n: 'ياسمين', p: 'أوباني', to: 'إلى زوجها أنيس', m: 'سنة على زواجنا، والابتسامة نفسها. أحبك!' } },
    { n: 'Karim', p: 'Montréal', to: 'pour sa grand-mère à Tlemcen', m: 'Hanna, on pense fort à toi depuis le Canada.', read: false, ago: '25 min',
      ar: { n: 'كريم', p: 'مونتريال', to: 'إلى جدته في تلمسان', m: 'حنّا، نفكر فيك كثيرًا من كندا.' } }
  ];

  /* Réserve pour « Simuler une dédicace entrante » */
  var DEDICACES_POOL = [
    { n: 'Leïla', p: '13003', to: 'pour les mamans du soutien scolaire', m: 'Merci pour votre patience avec nos enfants !',
      ar: { n: 'ليلى', p: '13003', to: 'إلى أمهات الدعم المدرسي', m: 'شكرًا على صبركن مع أطفالنا!' } },
    { n: 'Mehdi', p: 'Vitrolles', to: 'pour son frère Sofiane', m: 'Bravo pour ton diplôme d’ingénieur, la famille est fière !',
      ar: { n: 'مهدي', p: 'فيترول', to: 'إلى أخيه سفيان', m: 'مبروك شهادة الهندسة، العائلة فخورة بك!' } },
    { n: 'Fatima', p: '13014', to: 'pour ses petits-enfants', m: 'N’oubliez pas vos devoirs avant la PlayStation !',
      ar: { n: 'فاطمة', p: '13014', to: 'إلى أحفادها', m: 'لا تنسوا واجباتكم قبل اللعب!' } },
    { n: 'Ilyes', p: '13001', to: 'pour son père', m: 'Il demande « Ya Rayah » pour son papa, chauffeur RTM depuis 30 ans.',
      ar: { n: 'إلياس', p: '13001', to: 'إلى أبيه', m: 'يطلب أغنية « يا الرايح » لأبيه، سائق حافلة منذ 30 سنة.' } },
    { n: 'Sonia', p: 'Oran', to: 'pour ses cousins de Marseille', m: 'On vous capte jusqu’à Oran, saha l’équipe !',
      ar: { n: 'سونيا', p: 'وهران', to: 'إلى أبناء عمها في مرسيليا', m: 'نلتقطكم حتى وهران، صحة للفريق!' } }
  ];

  var POLL_HOME = {
    q: 'Le mistral souffle à 60 km/h : vous sortez quand même ?',
    q_ar: 'رياح الميسترال تهب بسرعة 60 كم/س: هل ستخرجون رغم ذلك؟',
    o: [
      { t: 'Oui, je suis Marseillais·e !', t_ar: 'نعم، أنا مرسيلي!', v: 512 },
      { t: 'Non, thé à la maison', t_ar: 'لا، شاي في البيت', v: 431 },
      { t: 'Seulement pour le marché', t_ar: 'فقط من أجل السوق', v: 305 }
    ]
  };

  var PODCASTS = [
    { id: 'p1', ch: '98fm', show: 'Mémoire des Chibanis', t: 'Ép. 12 : Belsunce, années 70', dur: 38, date: '10 déc.', lang: 'Français · arabe',
      t_ar: 'ذاكرة الشيباني — الحلقة 12: بلزونس في السبعينيات',
      sum: 'Quatre anciens racontent Belsunce dans les années 70 : les cafés, le port, les premiers commerces et l’arrivée des familles.',
      chap: [['00:00', 'Arriver à la Porte d’Aix'], ['07:40', 'Les cafés de Belsunce'], ['16:05', 'Le travail au port'], ['24:30', 'Faire venir la famille'], ['31:10', 'Ce qu’on transmet']] },
    { id: 'p2', ch: '98fm', show: 'Les contes de Djeha', t: 'Le clou de Djeha', dur: 12, date: '12 déc.', lang: 'Français',
      t_ar: 'حكايات جحا — مسمار جحا',
      sum: 'Djeha vend sa maison… mais garde un clou planté dans le mur. Un conte malicieux à écouter en famille.',
      chap: [['00:00', 'La maison de Djeha'], ['04:10', 'Le clou'], ['08:30', 'La morale']] },
    { id: 'p3', ch: 'debats', show: 'L’Agora', t: 'Transmettre nos langues', dur: 52, date: '11 déc.', lang: 'Français · darija',
      t_ar: 'المنتدى — نقل لغاتنا',
      sum: 'Parents, enseignants et associations débattent : comment transmettre l’arabe et le tamazight à la nouvelle génération ?',
      chap: [['00:00', 'Le constat'], ['12:20', 'À la maison'], ['25:45', 'À l’école'], ['39:10', 'Vos questions']] },
    { id: 'p4', ch: 'solidarite', show: 'Vos droits, vos démarches', t: 'Retraite des chibanis : ce qui change', dur: 41, date: '9 déc.', lang: 'Français · arabe',
      t_ar: 'حقوقكم — تقاعد المهاجرين القدامى: ما الذي يتغير',
      sum: 'Relevé de carrière, années travaillées au Maghreb, minimum vieillesse : notre juriste répond à vos questions.',
      chap: [['00:00', 'Introduction'], ['05:30', 'Le relevé de carrière'], ['14:50', 'Les années au Maghreb'], ['26:15', 'Vos questions'], ['36:40', 'Les permanences']],
      transcript: [
        [0, 'Bonjour à toutes et à tous, bienvenue dans Vos droits, vos démarches.'],
        [6, 'Aujourd’hui, on parle de la retraite des chibanis, avec Maître Sonia Belkacem.'],
        [13, 'Première question : comment savoir combien de trimestres j’ai validés ?'],
        [20, 'Il faut demander votre relevé de carrière, en ligne ou en agence.'],
        [27, 'Vérifiez chaque année : il manque souvent des périodes de travail.'],
        [34, 'Et les années travaillées en Algérie, au Maroc ou en Tunisie ?'],
        [41, 'Des conventions de sécurité sociale existent : elles peuvent être prises en compte.'],
        [48, 'Gardez tous vos justificatifs : bulletins de salaire, certificats de travail.'],
        [55, 'Nos permanences du mardi vous aident gratuitement à monter le dossier.']
      ] },
    { id: 'p5', ch: 'musique', show: 'Massilia Vibes', t: 'Session live : la nouvelle scène raï', dur: 60, date: '8 déc.', lang: 'Français · darija',
      t_ar: 'Massilia Vibes — جلسة مباشرة: جيل الراي الجديد',
      sum: 'Trois artistes de la nouvelle scène raï marseillaise en live dans le studio 3.',
      chap: [['00:00', 'Ouverture'], ['15:00', 'Live n°1'], ['32:00', 'Interview'], ['45:00', 'Live n°2']] },
    { id: 'p6', ch: 'solidarite', show: 'Santé & Bien-être', t: 'Diabète : bien vivre au quotidien', dur: 34, date: '7 déc.', lang: 'Français · arabe',
      t_ar: 'صحة وعافية — السكري: العيش بشكل جيد يوميًا',
      sum: 'Alimentation, activité, suivi : les conseils concrets du Dr Amel Ziani.',
      chap: [['00:00', 'Comprendre le diabète'], ['11:00', 'À table'], ['22:00', 'Le suivi médical']] },
    { id: 'p7', ch: 'debats', show: 'Citoyens de Marseille', t: 'Logement : les locataires prennent la parole', dur: 47, date: '5 déc.', lang: 'Français',
      t_ar: 'مواطنو مرسيليا — السكن: المستأجرون يأخذون الكلمة',
      sum: 'Insalubrité, loyers, rénovation : les habitants interpellent les élus.',
      chap: [['00:00', 'Témoignages'], ['18:00', 'Les élus répondent'], ['35:00', 'Vos questions']] },
    { id: 'p8', ch: 'musique', show: 'Talents des quartiers', t: 'Spécial rap marseillais', dur: 45, date: '4 déc.', lang: 'Français',
      t_ar: 'مواهب الأحياء — حلقة خاصة بالراب المرسيلي',
      sum: 'Les finalistes rap de Talents des quartiers en interview et en live.',
      chap: [['00:00', 'Présentation'], ['10:00', 'Sofiane B.'], ['25:00', 'Tarek'], ['38:00', 'Le vote']] }
  ];

  var EVENTS = [
    { id: 'e1', day: '19', mon: 'déc.', wd: 'sam.', time: '20 h', t: 'Nuit du chaâbi', place: 'Belsunce', arr: '1er', type: 'Concert', free: false,
      t_ar: 'ليلة الشعبي', wd_ar: 'السبت', mon_ar: 'ديسمبر', place_ar: 'بلزونس' },
    { id: 'e2', day: '16', mon: 'déc.', wd: 'mer.', time: '14 h', t: 'Atelier CV & entretien', place: 'Maison de quartier', arr: '14e', type: 'Emploi', free: true,
      t_ar: 'ورشة السيرة الذاتية والمقابلة', wd_ar: 'الأربعاء', mon_ar: 'ديسمبر', place_ar: 'دار الحي' },
    { id: 'e3', day: '14', mon: 'déc.', wd: 'toute la semaine', time: '9 h – 19 h', t: 'Collecte de couvertures pour les maraudes', place: 'Local associatif', arr: '3e', type: 'Solidarité', free: true,
      t_ar: 'جمع البطانيات للجولات الليلية', wd_ar: 'طوال الأسبوع', mon_ar: 'ديسمبر', place_ar: 'مقر جمعوي' },
    { id: 'e4', day: '17', mon: 'déc.', wd: 'jeu.', time: '18 h 30', t: 'Débat : les femmes dans la vie associative', place: 'Centre social', arr: '13e', type: 'Débat', free: true,
      t_ar: 'نقاش: المرأة في العمل الجمعوي', wd_ar: 'الخميس', mon_ar: 'ديسمبر', place_ar: 'المركز الاجتماعي' },
    { id: 'e5', day: '15', mon: 'déc.', wd: 'mar.', time: '10 h', t: 'Permanence retraite des chibanis', place: 'Belle de Mai', arr: '3e', type: 'Permanence', free: true,
      t_ar: 'استشارة حول تقاعد المهاجرين القدامى', wd_ar: 'الثلاثاء', mon_ar: 'ديسمبر', place_ar: 'بيل دو ماي' },
    { id: 'e6', day: '20', mon: 'déc.', wd: 'dim.', time: '15 h', t: 'Contes de Djeha en famille', place: 'Bibliothèque de quartier', arr: '15e', type: 'Jeunesse', free: true,
      t_ar: 'حكايات جحا مع العائلة', wd_ar: 'الأحد', mon_ar: 'ديسمبر', place_ar: 'مكتبة الحي' },
    { id: 'e7', day: '12', mon: 'janv.', wd: 'mar.', time: '19 h', t: 'Yennayer 2977 : fête du nouvel an amazigh', place: 'Salle des fêtes', arr: '2e', type: 'Culture', free: true,
      t_ar: 'يناير 2977: الاحتفال برأس السنة الأمازيغية', wd_ar: 'الثلاثاء', mon_ar: 'جانفي', place_ar: 'قاعة الحفلات' }
  ];

  var MAGHREB = [
    { c: 'Alger', ar: 'الجزائر', temp: 16, w: 'sun', tz: 1 },
    { c: 'Oran', ar: 'وهران', temp: 15, w: 'cloud-sun', tz: 1 },
    { c: 'Constantine', ar: 'قسنطينة', temp: 11, w: 'cloud', tz: 1 },
    { c: 'Béjaïa', ar: 'بجاية', temp: 15, w: 'sun', tz: 1 },
    { c: 'Tunis', ar: 'تونس', temp: 15, w: 'sun', tz: 1 },
    { c: 'Sfax', ar: 'صفاقس', temp: 17, w: 'sun', tz: 1 },
    { c: 'Casablanca', ar: 'الدار البيضاء', temp: 18, w: 'cloud-sun', tz: 1 },
    { c: 'Oujda', ar: 'وجدة', temp: 13, w: 'sun', tz: 1 },
    { c: 'Tanger', ar: 'طنجة', temp: 16, w: 'wind', tz: 1 }
  ];

  var RATES = [
    { code: 'DZD', label: 'Dinar algérien', ar: 'دينار جزائري', v: '151,20' },
    { code: 'MAD', label: 'Dirham marocain', ar: 'درهم مغربي', v: '10,74' },
    { code: 'TND', label: 'Dinar tunisien', ar: 'دينار تونسي', v: '3,41' }
  ];

  /* Carte « On vous écoute depuis… » (somme = total des auditeurs des 4 antennes) */
  var LISTENER_CITIES = [
    { c: 'Marseille', ar: 'مرسيليا', lon: 5.37, lat: 43.30, n: 3345, main: true },
    { c: 'Alger', ar: 'الجزائر', lon: 3.06, lat: 36.75, n: 412, main: true, la: 'end' },
    { c: 'Oran', ar: 'وهران', lon: -0.64, lat: 35.70, n: 356, main: true },
    { c: 'Tunis', ar: 'تونس', lon: 10.18, lat: 36.81, n: 214, main: true },
    { c: 'Casablanca', ar: 'الدار البيضاء', lon: -7.59, lat: 33.57, n: 187, main: true },
    { c: 'Constantine', ar: 'قسنطينة', lon: 6.61, lat: 36.37, n: 128 },
    { c: 'Oujda', ar: 'وجدة', lon: -1.91, lat: 34.68, n: 96, main: true },
    { c: 'Béjaïa', ar: 'بجاية', lon: 5.08, lat: 36.75, n: 74 },
    { c: 'Tanger', ar: 'طنجة', lon: -5.80, lat: 35.77, n: 61 },
    { c: 'Paris', ar: 'باريس', lon: 2.35, lat: 48.86, n: 221, main: true },
    { c: 'Lyon', ar: 'ليون', lon: 4.84, lat: 45.76, n: 84 }
  ];
  var LISTENER_FAR = [
    { c: 'Bruxelles', ar: 'بروكسل', lon: 4.35, lat: 50.85, n: 58 }, { c: 'Montréal', ar: 'مونتريال', lon: -73.57, lat: 45.50, n: 43 },
    { c: 'Londres', ar: 'لندن', lon: -0.13, lat: 51.51, n: 21 }, { c: 'Dubaï', ar: 'دبي', lon: 55.27, lat: 25.20, n: 17 }
  ];

  var ASSOCIATIONS = [
    { n: 'Les Voix du 3e', dom: 'Culture', arr: '3e', d: 'Ateliers de théâtre et d’écriture pour les jeunes.', next: 'Lecture publique · ven. 18 déc.' },
    { n: 'Solidarité Nord', dom: 'Solidarité', arr: '15e', d: 'Maraudes et distribution de repas chauds.', next: 'Maraude · tous les soirs, 20 h' },
    { n: 'Femmes d’ici et d’ailleurs', dom: 'Femmes', arr: '13e', d: 'Alphabétisation, cours de français et sorties culturelles.', next: 'Café-langues · jeu. 17 déc.' },
    { n: 'Réussir Ensemble', dom: 'Éducation', arr: '14e', d: 'Soutien scolaire du CP au lycée.', next: 'Inscriptions ouvertes' },
    { n: 'Racines & Avenir', dom: 'Culture', arr: '1er', d: 'Cours d’arabe et de tamazight pour les enfants.', next: 'Atelier tamazight · sam. 19 déc.' },
    { n: 'Massilia Foot Quartiers', dom: 'Sport', arr: '16e', d: 'Football pour les 8-17 ans, valeurs et entraide.', next: 'Tournoi solidaire · dim. 20 déc.' }
  ];

  var DEBATE = {
    q: 'Vos enfants parlent-ils la langue de leurs grands-parents ?',
    o: [{ t: 'Oui, couramment', v: 309 }, { t: 'Un peu', v: 656 }, { t: 'Non', v: 321 }],
    questions: [
      { id: 'q1', n: 'Rania', p: '13e', t: 'Faut-il des cours d’arabe et de tamazight dans les écoles publiques de Marseille ?', v: 128 },
      { id: 'q2', n: 'Mounir', p: '14e', t: 'Comment motiver un ado qui refuse de parler arabe à la maison ?', v: 96 },
      { id: 'q3', n: 'Katia', p: 'Aubagne', t: 'Existe-t-il des cours de tamazight pour adultes à Marseille ?', v: 71 },
      { id: 'q4', n: 'Sabrina', p: '3e', t: 'Les dessins animés en arabe, une bonne idée pour les petits ?', v: 44 },
      { id: 'q5', n: 'Yacine', p: '15e', t: 'Mes enfants mélangent français, darija et kabyle : c’est grave ?', v: 37 }
    ],
    next: [
      { t: 'Ramadan au travail : comment en parler avec son employeur ?', v: 412 },
      { t: 'Logement : les jeunes peuvent-ils encore rester à Marseille ?', v: 293 },
      { t: 'Mariages : la fête doit-elle coûter si cher ?', v: 238 },
      { t: 'Réseaux sociaux : nos ados sous influence ?', v: 141 }
    ]
  };

  var TOP = [
    { a: 'Lyna B. feat. Zak 13', t: 'Ya Bahr', tr: '=', v: 2841 },
    { a: 'Nassim & Kenza', t: 'Marseille-Oran', tr: '+2', v: 2410 },
    { a: 'MC Baraka', t: 'Vieux-Port', tr: '-1', v: 2268 },
    { a: 'Inès Soul', t: 'Tamurt', tr: '+3', v: 1987 },
    { a: 'Cheb Walid 13', t: 'Ghzala', tr: 'new', v: 1764 },
    { a: 'Sarah Andalouse', t: 'Ya Lalla', tr: '-2', v: 1520 },
    { a: 'DJ Nassim', t: 'Raï Night Anthem', tr: '=', v: 1331 },
    { a: 'Amir El Bahdja', t: 'Alger-Marseille', tr: '+1', v: 1206 },
    { a: 'Kahina', t: 'Azul Massilia', tr: '-3', v: 1104 },
    { a: 'Les Frères du 15', t: 'Hasta la Joliette', tr: 'new', v: 987 }
  ];

  var TALENTS = [
    { n: 'Sofiane B.', arr: '15e', g: 'Rap', v: 842 },
    { n: 'Meriem', arr: '3e', g: 'Chant raï', v: 911 },
    { n: 'Aïcha & Yanis', arr: '14e', g: 'Afro-raï', v: 765 },
    { n: 'Kader Gnawa', arr: '1er', g: 'Gnawa', v: 598 },
    { n: 'Lina K.', arr: '13e', g: 'Pop kabyle', v: 703 },
    { n: 'Tarek', arr: '16e', g: 'Beatmaker', v: 540 }
  ];

  var MEMOIRE = [
    { y: 'Années 50', t: 'Les premiers arrivés', q: '« On dormait à six dans une chambre, rue des Petites-Maries. »', who: 'Ammi Ahmed, 91 ans', dur: '6 min' },
    { y: 'Années 60', t: 'La Porte d’Aix', q: '« Le marché, c’était notre village. »', who: 'Khalti Fatma, 84 ans', dur: '5 min' },
    { y: 'Années 70', t: 'Le port et les chantiers', q: '« Au port, on déchargeait les bateaux d’Alger. »', who: 'Hadj Mokhtar, 86 ans', dur: '7 min' },
    { y: '1983', t: 'La Marche pour l’égalité', q: '« Elle est partie de Marseille. On y croyait tous. »', who: 'Mohamed, 61 ans', dur: '8 min' },
    { y: 'Années 90', t: 'Le raï à Marseille', q: '« Les cassettes passaient de main en main à Noailles. »', who: 'Lalla Zohra, 72 ans', dur: '5 min' },
    { y: 'Années 2000', t: 'Les enfants prennent le micro', q: '« Ma première émission, je l’ai faite à 16 ans. »', who: 'Samir, 44 ans', dur: '6 min' },
    { y: 'Aujourd’hui', t: 'Transmettre', q: '« J’enregistre ma grand-mère pour ne pas oublier. »', who: 'Inès, 19 ans', dur: '4 min' }
  ];

  var DROITS = [
    { q: 'Retraite : mes années travaillées en Algérie, au Maroc ou en Tunisie comptent-elles ?',
      a: 'Des conventions de sécurité sociale existent entre la France et ces pays. Lors des permanences, nos juristes vérifient gratuitement votre relevé de carrière avec vous.' },
    { q: 'Titre de séjour : comment préparer mon renouvellement ?',
      a: 'Faites votre demande en ligne bien avant l’expiration de votre titre. Venez avec vos justificatifs : on vous aide à préparer le dossier.' },
    { q: 'CAF : mes droits ont été suspendus, que faire ?',
      a: 'Demandez une explication écrite et ne restez pas seul : un recours est souvent possible. Nos permanences vous accompagnent.' },
    { q: 'Nationalité française : quelles sont les étapes ?',
      a: 'La demande se dépose en ligne avec de nombreux justificatifs. Notre juriste vous explique les conditions et relit votre dossier.' }
  ];

  var PERMANENCES = [
    { j: 'Mardi', h: '10 h – 12 h', l: 'Belle de Mai (3e)', s: 'Retraite & droits sociaux' },
    { j: 'Jeudi', h: '14 h – 17 h', l: 'Maison des associations (1er)', s: 'Titre de séjour & nationalité' },
    { j: 'Samedi', h: '10 h – 12 h', l: 'En visio', s: 'Toutes vos questions' }
  ];

  var ENTRAIDE = {
    besoin: [
      { t: 'Vêtements d’hiver pour deux enfants de 6 et 9 ans', p: '13e', ago: 'il y a 1 h' },
      { t: 'Accompagnement aux rendez-vous médicaux pour un chibani de 82 ans', p: '3e', ago: 'il y a 3 h' },
      { t: 'Un ordinateur portable d’occasion pour une étudiante', p: '14e', ago: 'hier' }
    ],
    aide: [
      { t: 'Deux heures de soutien scolaire en maths chaque semaine', p: 'Aubagne', ago: 'il y a 2 h' },
      { t: '30 repas chauds offerts chaque vendredi', p: '1er', ago: 'il y a 5 h' },
      { t: 'Chauffeur bénévole le samedi matin', p: '15e', ago: 'hier' }
    ]
  };

  var EMPLOIS = [
    { t: 'Agent·e d’accueil bilingue arabe-français', c: 'CDI', l: '2e' },
    { t: 'Préparateur·rice de commandes', c: 'Intérim', l: '15e' },
    { t: 'Formation gratuite : aide à domicile', c: '3 mois', l: '14e' },
    { t: 'Animateur·rice périscolaire', c: 'CDD', l: '13e' }
  ];

  var CONSULATS = [
    { p: 'Algérie', n: 'Consulat général d’Algérie à Marseille' },
    { p: 'Maroc', n: 'Consulat général du Royaume du Maroc à Marseille' },
    { p: 'Tunisie', n: 'Consulat général de Tunisie à Marseille' }
  ];

  var MOSQUEES = [
    { n: 'Mosquée Ennour', arr: '3e', j: '13:15', l: 'arabe · français' },
    { n: 'Mosquée Al-Fath', arr: '15e', j: '13:30', l: 'arabe · français' },
    { n: 'Mosquée Errahma', arr: '13e', j: '13:00', l: 'arabe · français' },
    { n: 'Mosquée Salam', arr: '14e', j: '13:30', l: 'arabe' },
    { n: 'Mosquée Attaqwa', arr: '1er', j: '13:15', l: 'arabe · français' }
  ];

  var CARNET = {
    mabrouk: [
      { k: 'Naissance', t: 'Bienvenue à Lina, née le 12 décembre. Félicitations à Sarah et Mehdi (13e) !' },
      { k: 'Mariage', t: 'Mabrouk à Yasmine & Anis, mariés samedi à Aubagne !' },
      { k: 'Diplôme', t: 'Bravo à Sofiane, tout juste diplômé ingénieur !' },
      { k: 'Retour du Hajj', t: 'Hajj mabrour à Hadja Khadija (15e), de retour des Lieux saints.' }
    ],
    deces: [
      { n: 'M. Ahmed B.', a: 78, o: 'Tlemcen', pr: 'Prière mortuaire : mardi 15 décembre, après la prière du Dhohr, mosquée Ennour (3e).', f: 'Rapatriement vers Tlemcen.' },
      { n: 'Mme Fatma K.', a: 85, o: 'Sfax', pr: 'Prière mortuaire : lundi 14 décembre, après la prière de l’Asr, mosquée Al-Fath (15e).', f: 'Inhumation au carré musulman, à Marseille.' }
    ]
  };

  var COMMERCES = [
    { n: 'Pâtisserie El Bahdja', arr: '1er', k: 'Pâtisseries orientales', o: '−10 % pour les auditeurs' },
    { n: 'Restaurant Le Tlemcen', arr: '3e', k: 'Couscous & grillades', o: 'Thé offert le vendredi' },
    { n: 'Épicerie du Maghreb', arr: '14e', k: 'Épices, dattes et produits du Maghreb', o: 'Livraison gratuite dès 30 €' },
    { n: 'Librairie Ibn Khaldoun', arr: '1er', k: 'Livres en arabe et en français', o: 'Coin lecture pour enfants' }
  ];

  /* Arabe des émissions (titres, descriptions, animateurs) : à faire relire par un arabophone */
  var SCHEDULE_AR = {
    'Douceurs du matin': { t: 'نسمات الصباح', d: 'أندلسي ومالوف وغرناطي لصباح هادئ.' },
    'Les Matins de la Gazelle': { t: 'صباحيات غزالة', d: 'أخبار مرسيليا والمغرب الكبير، جولة في الصحافة وضيوف اليوم.', h: 'مراد بن يحيى وإيناس قاسي' },
    'Marseille Matin': { t: 'مرسيليا صباحًا', d: 'مجلة الأحياء: تقارير وآراء الشارع ومبادرات.', h: 'فريد والي' },
    'Saveurs & Souvenirs': { t: 'نكهات وذكريات', d: 'مطبخ المغرب الكبير، وصفات العائلة وذكريات الطفولة.', h: 'خديجة مباركي' },
    'Midi Chaâbi': { t: 'ظهيرة الشعبي', d: 'كبار أصوات الشعبي العاصمي.' },
    'Héritages': { h: 'نادية بن علي' },
    'Mémoire des Chibanis': { t: 'ذاكرة الشيباني', d: 'كبارنا يحكون: الوصول، المهن، الأحياء.', h: 'الحاج رشيد بلعيد' },
    'Les contes de Djeha': { t: 'حكايات جحا', d: 'حكايات المغرب الكبير للأطفال… وللآباء.', h: 'سميرة حدو' },
    'Le Grand Retour': { t: 'طريق العودة', d: 'أخبار اليوم، حركة المرور ومكالماتكم.', h: 'فريد والي وإيناس قاسي' },
    'Soirée andalouse': { t: 'سهرة أندلسية', d: 'غرناطي ومالوف وأندلسي: كبار الأصوات.' },
    'Les Nuits du Maghreb': { t: 'ليالي المغرب الكبير', d: 'راي وشعبي وقبائلي: قائمة الليل.', h: 'دي جي أمين' },
    'Playlist Solidarité': { t: 'قائمة تضامن', d: 'موسيقى ومعلومات عملية بلا انقطاع.' },
    'Emploi Quartiers': { t: 'شغل الأحياء', d: 'عروض عمل وتكوين ونصائح للنجاح في المقابلة.', h: 'سفيان جلال' },
    'Santé & Bien-être': { t: 'صحة وعافية', d: 'السكري، الضغط، الصحة النفسية: أجوبة طبيبة.', h: 'الدكتورة أمال زياني' },
    'La Main tendue': { t: 'اليد الممدودة', d: 'المبادرات التضامنية في مرسيليا ونداءات التطوع.', h: 'رشيدة عمراني' },
    'Parole aux chibanis': { t: 'الكلمة للشيباني', d: 'كبارنا أمام الميكروفون.', h: 'الحاج رشيد بلعيد' },
    'Familles & Éducation': { t: 'العائلة والتربية', d: 'المدرسة، التربية والدعم المدرسي.', h: 'نورة بن خليفة' },
    'L’Info solidaire': { t: 'أخبار التضامن', d: 'نشرة الجمعيات وحملات التبرع.', h: 'رشيدة عمراني' },
    'Rediffusions': { t: 'إعادات', d: 'أفضل برامج اليوم.', h: 'برمجة' },
    'Wake Up Massilia': { t: 'صباح ماسيليا', d: 'صحوة موسيقية: راي وراب وأفرو.', h: 'كنزة' },
    'Hits du Maghreb': { t: 'أغاني المغرب الكبير', d: 'أشهر أغاني الجزائر والدار البيضاء وتونس.' },
    'Massilia Vibes': { t: 'ماسيليا فايبز' },
    'Afterschool': { t: 'بعد المدرسة', d: 'برنامج حواري لمن بين 15 و25 سنة: الدراسة، الخرجات، الشبكات.', h: 'لينا وبلال' },
    'Top Gazelle': { t: 'توب غزالة', d: 'الترتيب الذي يصوّت عليه المستمعون.', h: 'يانيس' },
    'Talents des quartiers': { t: 'مواهب الأحياء', d: 'فنانو مرسيليا الشباب في الاستوديو.', h: 'كنزة' },
    'Raï Night': { t: 'ليلة الراي', d: 'أفضل الراي، بالأمس واليوم.', h: 'دي جي نسيم' },
    'Rediffusion : L’Agora': { t: 'إعادة: المنتدى', d: 'نقاش الأمس لمن فاته.', h: 'ليلى منصوري' },
    'La Revue des assos': { t: 'جولة الجمعيات', d: 'أخبار الجمعيات هذا الأسبوع.', h: 'حكيم سعيدي' },
    'Citoyens de Marseille': { t: 'مواطنو مرسيليا', d: 'السكن والنقل والمدارس: المنتخبون أمام السكان.', h: 'حكيم سعيدي' },
    'La Tribune des assos': { t: 'منبر الجمعيات', d: 'كل يوم جمعية تقدّم عملها.', h: 'مليكة فرحات' },
    'Femmes en mouvement': { t: 'نساء في حركة', d: 'أصوات نساء ملتزمات في الأحياء.', h: 'مليكة فرحات' },
    'Jeunesse & Avenir': { t: 'الشباب والمستقبل', d: 'الشباب يناقشون مستقبلهم.', h: 'سامي خليل' },
    'Le Grand Débat du soir': { t: 'النقاش الكبير', d: 'موضوع وضيوف وأسئلتكم.', h: 'ليلى منصوري وحكيم سعيدي' },
    'Rediffusions des débats': { t: 'إعادة النقاشات', d: 'نقاشات اليوم.', h: 'برمجة' }
  };
  Object.keys(SCHEDULE).forEach(function (id) {
    SCHEDULE[id].forEach(function (e) {
      var a = SCHEDULE_AR[e.t]; if (!a) return;
      e.ar = e.ar || {};
      Object.keys(a).forEach(function (k) { if (e.ar[k] == null) e.ar[k] = a[k]; });
    });
  });

  var FERRIES = [
    { h: '12:00', d: 'Alger', ar: 'الجزائر', q: 'Terminal A', s: 'Embarquement', s_ar: 'الصعود جارٍ', k: 'board' },
    { h: '13:30', d: 'Tunis', ar: 'تونس', q: 'Terminal B', s: 'À l’heure', s_ar: 'في الموعد', k: 'ok' },
    { h: '15:00', d: 'Oran', ar: 'وهران', q: 'Terminal A', s: 'Retard 30 min', s_ar: 'تأخير 30 دقيقة', k: 'late' },
    { h: '17:00', d: 'Béjaïa', ar: 'بجاية', q: 'Terminal A', s: 'À l’heure', s_ar: 'في الموعد', k: 'ok' },
    { h: '19:00', d: 'Skikda', ar: 'سكيكدة', q: 'Terminal B', s: 'À l’heure', s_ar: 'في الموعد', k: 'ok' },
    { h: '20:30', d: 'Tanger Med', ar: 'طنجة المتوسط', q: 'Terminal C', s: 'À l’heure', s_ar: 'في الموعد', k: 'ok' }
  ];

  /* Tuiles des 16 arrondissements : [numéro, quartier repère, colonne, ligne] */
  var ARRONDISSEMENTS = [
    [16, 'L’Estaque', 0, 0], [15, 'Saint-Louis', 1, 0], [14, 'La Busserine', 2, 0], [13, 'Malpassé', 3, 0],
    [2, 'La Joliette', 0, 1], [3, 'Belle de Mai', 1, 1], [4, 'Les Chartreux', 2, 1], [12, 'Saint-Barnabé', 3, 1],
    [7, 'Endoume', 0, 2], [1, 'Belsunce · Noailles', 1, 2], [5, 'La Baille', 2, 2], [11, 'La Valentine', 3, 2],
    [8, 'Les plages', 0, 3], [6, 'Castellane', 1, 3], [10, 'Saint-Loup', 2, 3], [9, 'Les Calanques', 3, 3]
  ];

  var IFTARS = [
    { n: 'Iftar solidaire de la Belle de Mai', arr: '3e', h: 'Tous les soirs · 200 repas', ar: { n: 'إفطار تضامني في بيل دو ماي', h: 'كل مساء · 200 وجبة' } },
    { n: 'Ftour partagé des Quartiers Nord', arr: '15e', h: 'Vendredi et samedi · 150 repas', ar: { n: 'فطور جماعي في الأحياء الشمالية', h: 'الجمعة والسبت · 150 وجبة' } },
    { n: 'La table de Noailles', arr: '1er', h: 'Tous les soirs · 120 repas', ar: { n: 'مائدة نواي', h: 'كل مساء · 120 وجبة' } },
    { n: 'Iftar des étudiants', arr: '13e', h: 'Lundi au jeudi · 80 repas', ar: { n: 'إفطار الطلبة', h: 'من الاثنين إلى الخميس · 80 وجبة' } }
  ];

  var GRILLE_RAMADAN = [
    { h: '16:00 – 17:04', t: 'Spécial ftour : recettes en direct', c: '98fm', ar: { t: 'خاص بالفطور: وصفات على الهواء' } },
    { h: '17:04', t: 'Adhan du Maghrib et rupture du jeûne', c: '98fm', ar: { t: 'أذان المغرب والإفطار' } },
    { h: '17:30 – 19:00', t: 'Contes et chants du Ramadan', c: 'musique', ar: { t: 'حكايات وأناشيد رمضان' } },
    { h: '21:30 – 01:00', t: 'Les veillées de la Gazelle', c: 'debats', ar: { t: 'سهرات غزالة' } }
  ];

  root.GZData = {
    CHANNELS: CHANNELS, SCHEDULE: SCHEDULE, TYPES: TYPES, HOSTS: HOSTS, NOW_PLAYING: NOW_PLAYING,
    LISTENERS: LISTENERS, CAPTIONS: CAPTIONS, CHAT: CHAT, NEWS: NEWS, DEDICACES: DEDICACES,
    DEDICACES_POOL: DEDICACES_POOL, POLL_HOME: POLL_HOME, PODCASTS: PODCASTS, EVENTS: EVENTS, MAGHREB: MAGHREB,
    RATES: RATES, LISTENER_CITIES: LISTENER_CITIES, LISTENER_FAR: LISTENER_FAR, ASSOCIATIONS: ASSOCIATIONS,
    DEBATE: DEBATE, TOP: TOP, TALENTS: TALENTS, MEMOIRE: MEMOIRE, DROITS: DROITS, PERMANENCES: PERMANENCES,
    ENTRAIDE: ENTRAIDE, EMPLOIS: EMPLOIS, CONSULATS: CONSULATS, MOSQUEES: MOSQUEES, CARNET: CARNET,
    COMMERCES: COMMERCES, FERRIES: FERRIES, ARRONDISSEMENTS: ARRONDISSEMENTS, IFTARS: IFTARS,
    GRILLE_RAMADAN: GRILLE_RAMADAN,
    SIM: { y: 2026, m: 12, d: 14, h: 13, min: 34 }
  };
})(typeof window !== 'undefined' ? window : globalThis);

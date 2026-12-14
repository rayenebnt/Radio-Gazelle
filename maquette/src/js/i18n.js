/* Traductions de l'interface. Clé = texte français.
   Arabe : l'accueil et l'interface commune sont traduits (à faire relire par un arabophone).
   Tamazight : quelques libellés en tifinagh, le reste en français (traduction à venir). */
(function (root) {
  'use strict';

  var AR = {
    /* Navigation et éléments communs */
    'Accueil': 'الرئيسية', 'Direct': 'مباشر', 'Programmes': 'البرامج', 'Podcasts': 'البودكاست', 'Prière': 'الصلاة',
    'Communauté': 'مجتمعنا', 'Marseille & Bled': 'مرسيليا والبلاد', 'Soutenir': 'ادعمونا', 'Plus': 'المزيد',
    'Écouter le direct': 'استمع للبث المباشر', 'Mode facile': 'الوضع المبسّط', 'Rechercher': 'بحث', 'Menu': 'القائمة',
    'Le fil Gazelle': 'شريط غزالة', 'Mettre le fil en pause': 'إيقاف الشريط', 'Relancer le fil': 'تشغيل الشريط',
    'EN DIRECT': 'مباشر', 'Écouter': 'استمع', 'En écoute': 'قيد الاستماع', 'à l’écoute': 'مستمع الآن',
    'avec': 'مع', 'En cours': 'يُبث الآن', 'Agrandir': 'تكبير', 'Dédicace': 'إهداء', 'Dédicaces': 'الإهداءات',
    'Pause': 'إيقاف مؤقت', 'Lecture': 'تشغيل', 'Volume': 'الصوت', 'Choisir une antenne': 'اختر قناة',
    'Prochaine prière': 'الصلاة القادمة', 'dans': 'بعد', 'Studio': 'استوديو', 'Voir tout': 'عرض الكل',
    'Marseille': 'مرسيليا', 'Mistral': 'ميسترال', 'Lundi 14 décembre 2026': 'الاثنين 14 ديسمبر 2026',
    'Maquette — audio et données simulés': 'نموذج أولي — الصوت والبيانات تجريبية',
    'Écrire au studio': 'راسل الاستوديو', 'Annonceurs': 'المعلنون', 'À propos': 'من نحن',

    /* Hero / Régie */
    'Une radio, plusieurs voix, une même passion.': 'إذاعة واحدة، أصوات متعددة، وشغف واحد.',
    '4 directs, en ce moment, depuis nos studios de Marseille.': '4 قنوات على الهواء الآن من استوديوهاتنا في مرسيليا.',
    'Régie centrale · Diffusion simultanée': 'غرفة التحكم المركزية · بث متزامن',
    'antennes en direct': 'قنوات على الهواء', 'auditeurs en ce moment': 'مستمع في هذه اللحظة',
    'Raccourcis : 1 à 4 pour changer d’antenne, espace pour lecture/pause': 'اختصارات: من 1 إلى 4 لتغيير القناة، والمسافة للتشغيل أو الإيقاف',
    'Marseille, notre ville': 'مرسيليا، مدينتنا',

    /* Prière */
    'Horaires de prière': 'مواقيت الصلاة', 'Adhan sur le site': 'الأذان على الموقع', 'Qibla': 'القبلة',
    'Calendrier du mois': 'تقويم الشهر', 'Fajr': 'الفجر', 'Chourouk': 'الشروق', 'Dhohr': 'الظهر', 'Asr': 'العصر',
    'Maghrib': 'المغرب', 'Icha': 'العشاء', 'Désactivé par défaut. Le direct baisse en fondu pendant l’adhan.':
      'معطّل افتراضيًا. ينخفض صوت البث تدريجيًا أثناء الأذان.',
    'Méthode : UOIF 12° · modifiable': 'طريقة الحساب: 12 درجة · قابلة للتعديل',

    /* Accueil : sections */
    'À la une': 'أبرز الأخبار', 'L’actualité de Marseille et des quartiers': 'أخبار مرسيليا وأحيائها', 'Lire': 'اقرأ',
    'La communauté en direct': 'مجتمعنا على المباشر', 'Le mur des dédicaces': 'جدار الإهداءات',
    'Lue à l’antenne': 'قُرئت على الهواء', 'Envoyer une dédicace': 'أرسل إهداءً',
    'Laissez un vocal à l’antenne': 'اترك رسالة صوتية للإذاعة', 'Appuyez et parlez, 60 secondes maximum.': 'اضغط وتكلم، 60 ثانية كحد أقصى.',
    'La question du jour': 'سؤال اليوم', 'votes': 'صوت', 'Merci pour votre vote !': 'شكرًا على تصويتكم!',
    'Podcasts & replays': 'البودكاست وإعادة الاستماع', 'Réécoutez vos émissions, où que vous soyez.': 'أعيدوا الاستماع إلى برامجكم أينما كنتم.',
    'chapitres': 'فصول', 'min': 'د',
    'Agenda de Marseille': 'أجندة مرسيليا', 'Concerts, débats, permanences et solidarité.': 'حفلات، نقاشات، استشارات وتضامن.',
    'Tous': 'الكل', 'Gratuit': 'مجاني', 'Proposer un événement': 'اقترح فعالية',
    'De Marseille au bled': 'من مرسيليا إلى البلاد', 'On vous écoute depuis…': 'يستمعون إلينا من…',
    'Et aussi': 'وأيضًا', 'Heure et météo au bled': 'الوقت والطقس في البلاد', 'même heure qu’à Marseille': 'نفس توقيت مرسيليا',
    'Taux de change officiels': 'أسعار الصرف الرسمية', 'Taux fictifs pour la maquette': 'أسعار تجريبية للنموذج',
    'Radio Gazelle, à vos côtés !': 'راديو غزالة، معكم دائمًا!', 'FM & Webradios': 'إف إم وإذاعات الويب',
    'Émissions en direct': 'برامج على المباشر', 'Actualité locale': 'أخبار محلية', 'Culture & Musique': 'ثقافة وموسيقى',
    'Solidarité & Débats': 'تضامن ونقاشات', 'Marseille et ses quartiers': 'مرسيليا وأحياؤها',
    'Écoutez-nous partout': 'استمعوا إلينا في كل مكان', 'À Marseille et alentours': 'في مرسيليا وضواحيها',
    'Site web': 'الموقع', 'Sur ordinateur et mobile': 'على الحاسوب والهاتف', 'Application': 'التطبيق',
    'À installer sur votre téléphone': 'ثبّتوه على هاتفكم', 'Enceintes connectées': 'السماعات الذكية',
    'WhatsApp': 'واتساب', 'Rejoignez notre chaîne': 'انضموا إلى قناتنا',
    'Soutenir la radio': 'ادعموا الإذاعة', 'Votre don fait vivre une radio libre, locale et solidaire.': 'بتبرعكم تستمر إذاعة حرة ومحلية ومتضامنة.',
    'Ponctuel': 'مرة واحدة', 'Mensuel': 'شهريًا', 'Autre': 'مبلغ آخر', 'Je donne': 'أتبرع', 'Devenir membre': 'كن عضوًا',
    'Devenir partenaire / annonceur': 'كن شريكًا / معلنًا', 'Touchez toute la communauté maghrébine de Marseille.': 'تواصلوا مع الجالية المغاربية في مرسيليا.',
    'Kit média': 'الملف الإعلامي', 'Nous contacter': 'اتصلوا بنا', 'auditeurs par semaine': 'مستمع أسبوعيًا',
    'auditeurs en ligne / mois': 'مستمع عبر الإنترنت شهريًا', 'chiffres à fournir': 'أرقام سيقدمها الراديو',

    /* Footer */
    'Écouter': 'استمع', 'La radio': 'الإذاعة', 'Passer à l’antenne': 'شارك على الهواء', 'Contact': 'اتصل بنا',
    'Réseaux': 'شبكاتنا', 'Newsletter': 'النشرة البريدية', 'Votre e-mail': 'بريدكم الإلكتروني', 'S’inscrire': 'اشترك',
    'Mentions légales': 'الإشعارات القانونية', 'Données personnelles': 'المعطيات الشخصية', 'Cookies': 'ملفات الارتباط',
    'Maquette — contenus fictifs': 'نموذج أولي — محتوى تجريبي', 'Design system': 'نظام التصميم',
    'Le programme de la semaine, les nouveaux podcasts et les événements.': 'برنامج الأسبوع، البودكاست الجديد والفعاليات.',

    /* Lecteur */
    'Réduire': 'تصغير', 'Caméra studio': 'كاميرا الاستوديو', 'Dédicaces & chat': 'الإهداءات والدردشة',
    'Sous-titres en direct': 'ترجمة مباشرة', 'bêta': 'تجريبي', 'Programme de la chaîne': 'برنامج القناة',
    'Revenir au direct': 'العودة إلى المباشر', 'Reprendre l’émission depuis le début': 'الاستماع إلى البرنامج من البداية',
    'Titres précédents': 'الأغاني السابقة', 'Favori': 'المفضلة', 'Rappel': 'تذكير', 'Partager': 'مشاركة',
    'Minuteur': 'مؤقت', 'Qualité': 'الجودة', 'Enceinte': 'سماعة', 'Économie': 'توفير', 'Auto': 'تلقائي', 'HD': 'عالية',
    'Écrire au studio…': 'اكتب للاستوديو…', 'Envoyer': 'إرسال', 'Différé': 'متأخر',
    'Transcription automatique, peut contenir des erreurs.': 'تفريغ آلي، قد يحتوي على أخطاء.',
    'Glissez pour changer d’antenne': 'اسحب لتغيير القناة',

    /* Mode facile */
    'Quitter le mode facile': 'الخروج من الوضع المبسّط', 'Bonjour ! Choisissez votre radio :': 'مرحبًا! اختاروا إذاعتكم:',
    'Arrêter': 'إيقاف', 'Moins fort': 'أخفض', 'Plus fort': 'أعلى', 'Appeler la radio': 'اتصل بالإذاعة',

    /* Adhan */
    'C’est l’heure de la prière': 'حان وقت الصلاة', 'Écouter l’adhan': 'استمع إلى الأذان', 'Continuer le direct': 'متابعة البث المباشر',

    /* Divers */
    'Ramadan Moubarak': 'رمضان مبارك', 'Iftar': 'الإفطار', 'Imsak': 'الإمساك', 'Aïd Moubarak !': 'عيد مبارك!',
    'Créer ma carte': 'أنشئ بطاقتي', 'Fermer': 'إغلاق'
  };

  /* Tamazight : quelques libellés seulement (tifinagh). */
  var ZGH = {
    'Prière': 'ⵜⴰⵥⴰⵍⵍⵉⵜ', 'À la une': 'ⵉⵙⴰⵍⵍⵏ', 'Musique': 'ⴰⵥⴰⵡⴰⵏ', 'Horaires de prière': 'ⵜⴰⵥⴰⵍⵍⵉⵜ',
    'Merci': 'ⵜⴰⵏⵎⵎⵉⵔⵜ'
  };

  var lang = 'fr';

  function setLang(l) { lang = l; }
  function getLang() { return lang; }

  function t(key) {
    if (lang === 'ar' && AR[key] != null) return AR[key];
    if (lang === 'zgh' && ZGH[key] != null) return ZGH[key];
    return key;
  }

  /* Champ localisé d'un objet de données : obj.ar.field, obj.field_ar ou obj.field */
  function L(obj, field) {
    if (!obj) return '';
    if (lang === 'ar') {
      if (obj.ar && typeof obj.ar === 'object' && obj.ar[field] != null) return obj.ar[field];
      if (obj[field + '_ar'] != null) return obj[field + '_ar'];
      if (field === 'c' && typeof obj.ar === 'string') return obj.ar;
    }
    return obj[field];
  }

  root.GZI18n = { t: t, L: L, setLang: setLang, getLang: getLang, AR: AR, ZGH: ZGH };
})(typeof window !== 'undefined' ? window : globalThis);

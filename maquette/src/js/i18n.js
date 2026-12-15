/* Traductions de l'interface. Clé = texte français.
   Arabe : l'accueil et l'interface commune sont traduits (à faire relire par un arabophone).
   Tamazight : quelques libellés en tifinagh, le reste en français (traduction à venir). */
(function (root) {
  'use strict';

  var AR = {
    /* Navigation et éléments communs */
    'Accueil': 'الرئيسية', 'Direct': 'مباشر', 'Programmes': 'البرامج', 'Podcasts': 'البودكاست', 'Prière': 'الصلاة',
    'Communauté': 'مجتمعنا', 'Marseille & Maghreb': 'مرسيليا والمغرب الكبير', 'Soutenir': 'ادعمونا', 'Plus': 'المزيد',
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
    'En direct': 'مباشر', 'En direct sur 4 antennes': 'على الهواء عبر 4 قنوات', 'Programmes du jour': 'برامج اليوم', 'demain': 'غدًا',
    'Culture, solidarité, musique et débats : quatre directs en même temps, depuis nos studios de Marseille.': 'ثقافة وتضامن وموسيقى ونقاشات: أربعة برامج مباشرة في الوقت نفسه، من استوديوهاتنا في مرسيليا.',
    'Les 4 directs': 'القنوات الأربع على الهواء', 'En ce moment': 'الآن',
    'Les voix de Marseille et du Maghreb, en direct sur quatre antennes.': 'أصوات مرسيليا والمغرب الكبير، على الهواء عبر أربع قنوات.',
    '4 directs, en ce moment, depuis nos studios de Marseille.': '4 قنوات على الهواء الآن من استوديوهاتنا في مرسيليا.',
    'Régie centrale · Diffusion simultanée': 'غرفة التحكم المركزية · بث متزامن',
    'antennes en direct': 'قنوات على الهواء', 'auditeurs en ce moment': 'مستمع في هذه اللحظة',
    'Choisissez votre antenne': 'اختاروا قناتكم', 'Le son continue pendant que vous naviguez.': 'يستمر البث أثناء تصفحكم للموقع.',
    'Touches 1 à 4 pour changer d’antenne.': 'المفاتيح من 1 إلى 4 لتغيير القناة.', 'Message suivant': 'الخبر التالي',
    'Globe des auditeurs': 'كرة المستمعين', 'Faites tourner le globe': 'أديروا الكرة الأرضية',
    'Raccourcis : 1 à 4 pour changer d’antenne, espace pour lecture/pause': 'اختصارات: من 1 إلى 4 لتغيير القناة، والمسافة للتشغيل أو الإيقاف',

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
    'De Marseille au Maghreb': 'من مرسيليا إلى المغرب الكبير', 'On vous écoute depuis…': 'يستمعون إلينا من…',
    'Et aussi': 'وأيضًا', 'Heure et météo au Maghreb': 'الوقت والطقس في المغرب الكبير', 'même heure qu’à Marseille': 'نفس توقيت مرسيليا',
    'Taux de change officiels': 'أسعار الصرف الرسمية', 'Taux fictifs pour la maquette': 'أسعار تجريبية للنموذج',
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
    'Créer ma carte': 'أنشئ بطاقتي', 'Fermer': 'إغلاق',

    /* Interface commune, modules saisonniers, fenêtres et messages (à faire relire par un arabophone) */
    'Titre en cours': 'الأغنية الحالية', 'Au micro': 'على الميكروفون', 'Mettre en pause': 'إيقاف مؤقت', 'Au total': 'المجموع',
    'changer d’antenne': 'تغيير القناة', 'Espace': 'زر المسافة', 'lecture / pause': 'تشغيل / إيقاف مؤقت', 'Toute la grille': 'البرامج كاملة',
    'Maintenant': 'الآن', 'Méthode': 'طريقة الحساب', 'il y a': 'منذ', 'à l’instant': 'قبل لحظات', 'Bientôt à l’antenne': 'قريبًا على الهواء',
    'C’est l’heure !': 'حان الوقت!', 'Navigation principale': 'القائمة الرئيسية', 'Navigation mobile': 'قائمة الهاتف', 'Lecteur': 'المشغّل', 'Adhan': 'الأذان',
    'WhatsApp du studio': 'واتساب الاستوديو', 'Informations légales': 'معلومات قانونية',
    'Toute l’équipe de Radio Gazelle vous souhaite une belle fête.': 'فريق راديو غزالة يتمنى لكم عيدًا سعيدًا.',
    'Bonne année amazighe ! Fête de Yennayer le 12 janvier, salle des fêtes du 2e.': 'سنة أمازيغية سعيدة! احتفال يناير يوم 12 يناير في قاعة الحفلات بالدائرة الثانية.',
    'Soir de match': 'ليلة المباراة', 'Spéciale Virage Gazelle sur Gazelle Musique': 'حلقة خاصة «فيراج غزالة» على غزالة موسيقى',
    'Mur des supporters': 'جدار المشجعين', 'Saison des traversées': 'موسم العبور', 'Départs du port de Marseille': 'المغادرون من ميناء مرسيليا',
    'Tous les départs': 'كل الرحلات', '4 directs': '4 قنوات مباشرة', 'Reportage': 'تقرير', 'Participez': 'شاركوا',
    'Dédicaces, messages vocaux, votes : la radio, c’est vous.': 'إهداءات ورسائل صوتية وتصويت: الإذاعة هي أنتم.', 'Relancer le défilement': 'استئناف التمرير',
    'Mettre le défilement en pause': 'إيقاف التمرير مؤقتًا', 'Enregistrer': 'سجّل', 'Réécouter': 'إعادة الاستماع', 'Précédent': 'السابق', 'Suivant': 'التالي',
    'Filtrer par antenne': 'تصفية حسب القناة', 'Tous les podcasts': 'كل البودكاست', 'Sortir': 'أنشطة وخرجات', 'Filtrer par quartier': 'تصفية حسب الحي',
    'Tous les quartiers': 'كل الأحياء', 'Aucun événement dans ce quartier cette semaine.': 'لا توجد فعاليات في هذا الحي هذا الأسبوع.',
    'Une radio, deux rives': 'إذاعة واحدة وضفتان', 'La Méditerranée nous sépare, la radio nous relie.': 'يفرّقنا البحر الأبيض المتوسط وتجمعنا الإذاعة.',
    'Auditeurs connectés en ce moment (simulation)': 'المستمعون المتصلون الآن (محاكاة)', 'Carte des auditeurs': 'خريطة المستمعين',
    'et 23 autres pays': 'و23 بلدًا آخر', 'Sur la FM, en ligne et dans votre poche': 'على FM وعلى الإنترنت وفي جيبكم',
    'Lien simulé dans la maquette': 'رابط تجريبي في النموذج', 'Fréquence du don': 'وتيرة التبرع', 'Khatma collective': 'ختمة جماعية',
    'Chacun réserve un hizb : ensemble, on termine la lecture du Coran.': 'كل واحد يحجز حزبًا، ومعًا نختم القرآن الكريم.', 'ahzab réservés': 'أحزاب محجوزة',
    'Votre hizb': 'حزبكم', 'réservé': 'محجوز', 'Le Ramadan avec Radio Gazelle': 'رمضان مع راديو غزالة',
    'Horaires, programmes spéciaux, recettes et solidarité.': 'المواقيت والبرامج الخاصة والوصفات والتضامن.', 'Aujourd’hui à Marseille': 'اليوم في مرسيليا',
    'Imsakiya de Marseille : les horaires du mois, à imprimer.': 'إمساكية مرسيليا: مواقيت الشهر جاهزة للطباعة.', 'Imprimer l’imsakiya': 'اطبع الإمساكية',
    'Grille spéciale Ramadan': 'برامج رمضان الخاصة', 'La recette du ftour': 'وصفة الفطور', 'Chorba frik': 'شوربة فريك',
    'la soupe de blé vert concassé, agneau, tomate et coriandre.': 'حساء القمح الأخضر المجروش باللحم والطماطم والكزبرة.',
    'Demain : bourek à la viande. Puis harira et msemen.': 'غدًا: بوراك باللحم، ثم الحريرة والمسمن.',
    'Recette complète : à fournir par la radio': 'الوصفة الكاملة: تقدّمها الإذاعة', 'Voir la recette': 'شاهد الوصفة', 'Iftars solidaires': 'إفطارات تضامنية',
    'Voir sur la carte': 'على الخريطة', 'Zakat al-Fitr': 'زكاة الفطر',
    'Montant 2027 : [annoncé par les instances religieuses]': 'مبلغ 2027: [تعلنه الهيئات الدينية]',
    'Associations partenaires : Solidarité Nord, Réussir Ensemble, Femmes d’ici et d’ailleurs.': 'الجمعيات الشريكة: Solidarité Nord وRéussir Ensemble وFemmes d’ici et d’ailleurs.',
    'Paiement simulé dans la maquette': 'دفع تجريبي في النموذج', 'Verser ma zakat': 'أُخرج زكاتي', 'De la part de': 'من طرف',
    'Envoyez vos vœux de l’Aïd': 'أرسلوا تهانيكم بالعيد',
    'Créez votre carte avec votre prénom et partagez-la sur WhatsApp.': 'أنشئوا بطاقتكم باسمكم وشاركوها على واتساب.', 'Votre prénom': 'اسمكم',
    'Formule': 'العبارة', 'Carte prête à partager sur WhatsApp (simulation)': 'البطاقة جاهزة للمشاركة على واتساب (محاكاة)',
    'Partager sur WhatsApp': 'شارك على واتساب', 'Image téléchargée (simulation)': 'تم تنزيل الصورة (محاكاة)', 'Télécharger': 'تنزيل', 'Heure': 'الساعة',
    'Destination': 'الوجهة', 'Quai': 'الرصيف', 'Statut': 'الحالة', 'Bon voyage à tous !': 'رحلة سعيدة للجميع!',
    'Les départs du jour, nos conseils et vos dédicaces « Bon voyage ».': 'رحلات اليوم ونصائحنا وإهداءاتكم «رحلة سعيدة».',
    'Tout sur la traversée': 'كل شيء عن العبور', 'Nos 4 antennes en direct': 'قنواتنا الأربع على الهواء',
    'Choisissez votre antenne : vous pouvez zapper à tout moment sans couper la navigation.': 'اختاروا قناتكم: يمكنكم التنقل بينها في أي وقت دون أن ينقطع التصفح.',
    'À suivre': 'بعد قليل', 'Prochainement sur nos antennes': 'قريبًا على قنواتنا', 'Voir la chaîne': 'صفحة القناة',
    'Du lundi au vendredi': 'من الاثنين إلى الجمعة', 'Rappel activé': 'تم تفعيل التذكير', 'Me rappeler': 'ذكّرني',
    'Une question, une dédicace, un témoignage ?': 'سؤال، إهداء، شهادة؟', 'Écrivez directement au studio': 'اكتبوا مباشرة إلى الاستوديو',
    'sur WhatsApp, en français, en arabe ou en tamazight.': 'على واتساب، بالفرنسية أو العربية أو الأمازيغية.', 'Module signature': 'ركن مميّز',
    'Les anciens racontent leur Marseille, des années 1950 à aujourd’hui : le port de la Joliette, Belsunce, la Porte d’Aix…': 'كبارنا يحكون مرسيليا التي عاشوها، من الخمسينيات إلى اليوم: ميناء لاجولييت، بلزونس، بورت داكس…',
    'Aujourd’hui': 'اليوم', 'Aujourd’hui sur': 'اليوم على', 'À ne pas manquer': 'لا تفوّتوا', 'Émissions phares': 'أبرز البرامج', 'L’équipe': 'الفريق',
    'Les voix de': 'أصوات', 'Derniers podcasts': 'آخر البودكاست', 'Vous êtes en direct': 'أنتم على البث المباشر', 'Différé de': 'تأخير',
    'vous écoutez ce qui passait à': 'تستمعون إلى ما بُثّ على الساعة', 'Reculer de 30 secondes': 'الرجوع 30 ثانية', 'Avancer de 30 secondes': 'التقدم 30 ثانية',
    'Revenir en arrière dans le direct, jusqu’à 2 heures': 'الرجوع في البث المباشر حتى ساعتين', 'Arrêter la radio dans…': 'إيقاف الإذاعة بعد…',
    'Fin de l’émission': 'نهاية البرنامج', 'Désactivé': 'معطّل', 'Arrêt dans': 'الإيقاف بعد',
    'Idéal pour s’endormir avec Les Nuits du Maghreb.': 'مثالي للنوم على أنغام «ليالي المغرب الكبير».', 'Qualité du son': 'جودة الصوت',
    'Économie : moins de données, idéal en 4G ou depuis le Maghreb.': 'اقتصادي: بيانات أقل، مثالي على 4G أو من المغرب الكبير.',
    'Lien prêt à partager sur WhatsApp (simulation)': 'الرابط جاهز للمشاركة على واتساب (محاكاة)', 'Copier le lien': 'نسخ الرابط',
    'Carte story prête (simulation)': 'بطاقة الستوري جاهزة (محاكاة)', 'Story': 'ستوري', 'Écouter sur un autre appareil': 'الاستماع على جهاز آخر',
    'Enceinte du salon': 'مكبّر صوت الصالون', 'Télévision': 'التلفاز', 'Voiture (Bluetooth)': 'السيارة (بلوتوث)', 'Connexion simulée': 'اتصال تجريبي',
    'Sur une enceinte connectée, dites : « Écoute Radio Gazelle ».': 'على مكبّر صوت ذكي، قولوا: «Écoute Radio Gazelle».', 'Options': 'خيارات',
    'Transcription et traduction automatiques': 'نسخ وترجمة تلقائيان', 'Langue des sous-titres': 'لغة الترجمة',
    'Bêta : la traduction peut contenir des erreurs.': 'نسخة تجريبية: قد تحتوي الترجمة على أخطاء.', 'Bêta': 'تجريبي', 'Programme': 'البرنامج',
    'Autour du direct': 'حول البث', 'Votre message': 'رسالتكم', 'Écrivez au studio…': 'اكتبوا إلى الاستوديو…', 'Réduire le lecteur': 'تصغير المشغّل',
    'Hors Marseille': 'خارج مرسيليا', 'Aperçu': 'معاينة', 'Le direct baisse en fondu': 'يخفت صوت البث تدريجيًا', 'Le direct est en pause': 'البث متوقف مؤقتًا',
    'reprend juste après l’adhan.': 'يُستأنف مباشرة بعد الأذان.', 'Adhan en cours…': 'الأذان جارٍ…', 'Voix': 'الصوت',
    'enregistrement fourni par la radio': 'تسجيل تقدّمه الإذاعة', 'réglages dans la page Prière': 'الإعدادات في صفحة الصلاة', 'Page': 'صفحة',
    'Les 4 antennes en direct': 'القنوات الأربع على الهواء', 'La grille des 4 antennes': 'برامج القنوات الأربع', 'Le carnet': 'مناسبات الجالية',
    'Carte des 16 arrondissements': 'خريطة الدوائر الـ16', 'Dons, adhésion, bénévolat': 'تبرعات، انخراط، تطوع',
    'Kit média et contact': 'الملف الإعلامي والتواصل', 'La radio, l’équipe, nous contacter': 'الإذاعة، الفريق، اتصلوا بنا', 'Émission': 'برنامج',
    'Podcast': 'بودكاست', 'Actualité': 'خبر', 'Agenda': 'الأجندة',
    'Aucun résultat. Essayez « chaâbi », « retraite » ou « Belsunce ».': 'لا توجد نتائج. جرّبوا «chaâbi» أو «retraite» أو «Belsunce».',
    'Suggestions': 'اقتراحات', 'Elle sera lue à l’antenne et affichée sur le mur des dédicaces.': 'سيُقرأ على الهواء ويُعرض على جدار الإهداءات.',
    'Une dédicace, un témoignage, une question pour l’invité ? 60 secondes maximum.': 'إهداء، شهادة، سؤال للضيف؟ 60 ثانية كحد أقصى.',
    '[Article complet rédigé par la rédaction]': '[المقال الكامل تكتبه هيئة التحرير]', 'Lien de l’article copié (simulation)': 'تم نسخ رابط المقال (محاكاة)',
    'Concert, permanence, collecte, match… Publication après validation par la radio.': 'حفل، مداومة، حملة تبرعات، مباراة… يُنشر بعد موافقة الإذاعة.',
    'Nom de l’événement': 'اسم الفعالية', 'Date': 'التاريخ', 'Arrondissement': 'الدائرة', 'Type': 'النوع',
    'Contact (e-mail ou téléphone)': 'للتواصل (بريد إلكتروني أو هاتف)', 'Entrée gratuite': 'الدخول مجاني', 'Envoyer pour validation': 'أرسل للمراجعة',
    'Une émission, un podcast, un événement…': 'برنامج، بودكاست، فعالية…', 'Installer l’application': 'ثبّت التطبيق',
    'Radio Gazelle sur l’écran d’accueil de votre téléphone, sans passer par un store.': 'راديو غزالة على الشاشة الرئيسية لهاتفكم، دون المرور بمتجر التطبيقات.',
    'Ouvrez le site sur votre téléphone': 'افتحوا الموقع على هاتفكم',
    'Touchez « Partager » puis « Sur l’écran d’accueil »': 'اضغطوا «مشاركة» ثم «إضافة إلى الشاشة الرئيسية»',
    'C’est prêt : les 4 antennes en un geste': 'جاهز: القنوات الأربع بلمسة واحدة', 'Compris': 'فهمت', 'Choisissez votre radio': 'اختاروا إذاعتكم',
    'En ce moment sur': 'الآن على', 'Appel du standard : 04 XX XX XX XX (simulation)': 'الاتصال بالاستقبال: 04 XX XX XX XX (محاكاة)',
    'Aller au contenu': 'انتقل إلى المحتوى', 'Le direct reprend.': 'يُستأنف البث.', 'Rappel supprimé': 'تم حذف التذكير',
    'Ajouté à votre agenda': 'أُضيف إلى مفكرتكم', 'Calendrier prêt : imprimez-le ou enregistrez-le en PDF.': 'الرزنامة جاهزة: اطبعوها أو احفظوها بصيغة PDF.',
    'Son coupé': 'الصوت مكتوم', 'Son rétabli': 'عاد الصوت', 'Caméra du studio affichée': 'كاميرا الاستوديو ظاهرة',
    'Caméra du studio masquée': 'كاميرا الاستوديو مخفية', 'Ajoutée à vos antennes favorites': 'أُضيفت إلى قنواتكم المفضلة',
    'Retirée de vos favoris': 'حُذفت من المفضلة', 'Minuteur désactivé': 'تم إيقاف المؤقّت', 'La radio s’arrêtera dans': 'ستتوقف الإذاعة بعد',
    'Lien copié': 'تم نسخ الرابط', 'Le différé est limité à 2 heures.': 'الرجوع في البث محدود بساعتين.', 'Nouvelle dédicace': 'إهداء جديد',
    'Flash info ajouté au fil Gazelle': 'أُضيف موجز إخباري إلى شريط غزالة',
    'Adhan activé : à l’heure de la prière, le direct baisse en fondu.': 'تم تفعيل الأذان: عند وقت الصلاة يخفت صوت البث تدريجيًا.',
    'Adhan désactivé': 'تم إيقاف الأذان', 'Fin de l’adhan, le direct reprend.': 'انتهى الأذان، يُستأنف البث.', 'Hizb': 'الحزب',
    'réservé pour vous. Merci pour votre participation !': 'محجوز لكم. شكرًا على مشاركتكم!', 'Réservation annulée': 'تم إلغاء الحجز',
    'Enregistrement en cours': 'التسجيل جارٍ', 'Enregistrement terminé': 'انتهى التسجيل',
    'Message vocal envoyé au studio': 'أُرسلت الرسالة الصوتية إلى الاستوديو', 'Merci': 'شكرًا',
    'Votre dédicace est sur le mur. Elle passera bientôt sur': 'إهداؤكم على الجدار، وسيُبث قريبًا على', 'Vous': 'أنتم',
    'Merci pour votre message ! On le lit à l’antenne dans quelques minutes.': 'شكرًا على رسالتكم! سنقرؤها على الهواء بعد دقائق.',
    'Merci ! Vous recevrez le programme chaque lundi (simulation).': 'شكرًا! ستصلكم البرامج كل يوم اثنين (محاكاة).',
    'Merci ! Votre événement sera publié après validation.': 'شكرًا! ستُنشر فعاليتكم بعد المراجعة.',
    'Minuteur : la radio est en pause. Bonne nuit !': 'المؤقّت: الإذاعة متوقفة. تصبحون على خير!', 'Dans 10 minutes': 'بعد 10 دقائق',
    'C’est l’heure de l’iftar ! Saha ftourkoum': 'حان وقت الإفطار! صحّة فطوركم', 'C’est parti': 'هيا بنا', 'Antennes': 'القنوات', 'Prénom': 'الاسم',
    'Quartier ou ville': 'الحي أو المدينة', '13015, Oran, Bruxelles…': '13015، وهران، بروكسل…', 'Pour qui ?': 'لمن؟', 'pour ma mère à Oran': 'لأمي في وهران',
    '200 caractères maximum': '200 حرف كحد أقصى', 'Sur quelle antenne ?': 'على أي قناة؟', 'Titre souhaité': 'الأغنية المطلوبة', 'facultatif': 'اختياري',
    'J’accepte que ma dédicace soit lue à l’antenne et publiée sur le site.': 'أوافق على قراءة إهدائي على الهواء ونشره على الموقع.',
    'Envoyer ma dédicace': 'أرسل إهدائي', 'Appuyez sur le micro pour enregistrer (60 s maximum).': 'اضغطوا على الميكروفون للتسجيل (60 ثانية كحد أقصى).',
    'Arrêter l’enregistrement': 'إيقاف التسجيل', 'Recommencer': 'إعادة',
    'J’accepte que mon message soit diffusé à l’antenne et sur le site de Radio Gazelle.': 'أوافق على بث رسالتي على الهواء وعلى موقع راديو غزالة.',
    'Envoyer à la radio': 'أرسل إلى الإذاعة', 'Merci ! Votre message est bien arrivé au studio.': 'شكرًا! وصلت رسالتكم إلى الاستوديو.',
    'Enregistrer un autre message': 'سجّل رسالة أخرى', 'Commencer l’enregistrement': 'ابدأ التسجيل',

    /* Interface commune, modules saisonniers, fenêtres et messages (à faire relire par un arabophone) */
    'En pause': 'متوقف', 'Concert': 'حفل', 'Emploi': 'شغل', 'Solidarité': 'تضامن', 'Débat': 'نقاش', 'Permanence': 'مداومة', 'Jeunesse': 'شباب',
    'Culture': 'ثقافة', 'Musique': 'موسيقى', 'Info': 'أخبار', 'Pratique': 'خدمات', 'Rediffusion': 'إعادة'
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

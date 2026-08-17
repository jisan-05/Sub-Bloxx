import { ServiceDetail } from '@/types';

export const serviceDetailsData: Record<string, ServiceDetail> = {
  'nano-ceramic-tint': {
    slug: 'nano-ceramic-tint',
    category: 'automotive',
    badgeEn: 'Advanced Solar & Heat Defense',
    badgeAr: 'حماية حرارية وشمسية متطورة',
    titleEn: 'Nano Ceramic Window Tint',
    titleAr: 'تظليل النوافذ بالنانو سيراميك',
    subtitleEn: 'High-performance nano ceramic film technology engineered to reject intense solar heat and harsh UV rays while preserving optical clarity in Riyadh.',
    subtitleAr: 'تقنية تظليل النانو سيراميك عالية الأداء المصممة لخفض حرارة الشمس والأشعة فوق البنفسجية مع الحفاظ على وضوح الرؤية التام في أجواء الرياض.',
    heroImage: '/images/sun-bloxx-riyadh-nano-ceramic-window-tint.webp',
    introTitleEn: 'Maximum Thermal Comfort Without Compromising Visibility',
    introTitleAr: 'أقصى درجات الراحة الحرارية دون التضحية بوضوح الرؤية',
    introDescEn: 'Sun Bloxx Nano Ceramic Window Tint is formulated with advanced ceramic nanoparticles that reject infrared solar energy. Unlike standard dark films, ceramic technology delivers high heat control without requiring excessively dark shades or affecting mobile and electronic signals.',
    introDescAr: 'تم تطوير تظليل النانو سيراميك لدى صن بلوكس بجزيئات السيراميك الدقيقة التي تعزل الأشعة تحت الحمراء الناتجة عن الشمس. بخلاف التظليل التقليدي، يوفر السيراميك عوازل حرارية ممتازة دون الحاجة لتغميق الزجاج بشكل مفرط ودون أي تأثير على إشارات الاتصال.',
    highlightsEn: [
      'High Solar Heat Rejection',
      'Harmful UV Protection',
      'Glare Reduction for Safe Driving',
      'Zero Electronic Signal Interference',
      'Professional Studio Installation'
    ],
    highlightsAr: [
      'عزل حراري عالي لأشعة الشمس',
      'حماية من الأشعة فوق البنفسجية',
      'تخفيف وهج الشمس لقيادة آمنة',
      'لا يؤثر على إشارات الاتصال والجي بي إس',
      'تركيب احترافي داخل الاستوديو'
    ],
    benefits: [
      {
        titleEn: 'Heat Control',
        titleAr: 'التحكم في الحرارة',
        descEn: 'Reduces heat penetration inside vehicle cabins, ensuring a cooler interior during extreme Riyadh summer heat.',
        descAr: 'يقلل من نفاذ الحرارة داخل مقصورة السيارة، مما يحافظ على برودة المقصورة في أوقات الصيف الشديدة بالرياض.'
      },
      {
        titleEn: 'UV Protection',
        titleAr: 'حماية الأشعة فوق البنفسجية',
        descEn: 'Shields skin and interior upholstery from ultraviolet solar exposure, helping prevent leather and dashboard degradation.',
        descAr: 'يحمي البشرة والديكورات الداخلية من التعرض للأشعة فوق البنفسجية، مما يساعد على حماية الجلد والديكور من التلف.'
      },
      {
        titleEn: 'Glare Reduction',
        titleAr: 'تخفيف الوهج المزعج',
        descEn: 'Filters harsh sunlight and eye-fatiguing glare for comfortable day and night driving across city highways.',
        descAr: 'يقلل من وهج الشمس المباشر والانعكاسات الحادة لتوفير قيادة مريحة وأكثر أماناً نهاراً وليلاً.'
      },
      {
        titleEn: 'Daytime Privacy',
        titleAr: 'الخصوصية النهارية',
        descEn: 'Enhances cabin privacy from outside view while maintaining crystal-clear outward vision from inside.',
        descAr: 'يمنحك الخصوصية والراحة داخل السيارة لمنع التلصص الخارجي مع الحفاظ على وضوح الرؤية من الداخل.'
      },
      {
        titleEn: 'Refined Appearance',
        titleAr: 'مظهر أنيق ومتناسق',
        descEn: 'Adds a sleek, deep tone to vehicle windows that complements original automotive body styling.',
        descAr: 'يمنح نوافذ السيارة مظهراً أنيقاً وداكناً متناسقاً يكمل جمالية تصميم السيارة الأصلي.'
      },
      {
        titleEn: 'Professional Installation',
        titleAr: 'تركيب احترافي متقن',
        descEn: 'Meticulously fitted by experienced technicians in our clean studio environment for bubble-free results.',
        descAr: 'يتم التركيب بعناية فائقة بواسطة فنيين متمرسين داخل استوديو نظيف لضمان خلو العمل من الشوائب والفقاعات.'
      }
    ],
    showcaseImages: [
      {
        src: '/images/sun-bloxx-riyadh-nano-ceramic-window-tint.webp',
        captionEn: 'Nano ceramic film applied on vehicle side glass.',
        captionAr: 'تطبيق فيلم النانو سيراميك على زجاج السيارة الجانبي.'
      },
      {
        src: '/images/sun-bloxx-riyadh-nano-ceramic-installation.webp',
        captionEn: 'Precision surface preparation and heat shrinking.',
        captionAr: 'تجهيز السطح بدقة والتشكيل الحراري المتقن.'
      }
    ],
    processSteps: [
      {
        number: '01',
        titleEn: 'Consultation & Shade Selection',
        titleAr: 'الاستشارة واختيار درجة التظليل',
        descEn: 'Select the optimal ceramic film shade and heat rejection profile for your driving preferences.',
        descAr: 'تحديد درجة التظليل السيراميكي ومستوى العزل الحراري الأنسب لاحتياجاتك ورغبتك.'
      },
      {
        number: '02',
        titleEn: 'Glass Preparation & Cleaning',
        titleAr: 'تنظيف وتجهيز الزجاج',
        descEn: 'Deep decontamination and multi-stage glass washing to ensure pristine surface bonding.',
        descAr: 'تنظيف دقيق ومتعدد المراحل للزجاج لإزالة جميع الأتربة والشوائب لضمان التثبيت الكامل.'
      },
      {
        number: '03',
        titleEn: 'Precision Studio Application',
        titleAr: 'التركيب الاحترافي بالاستوديو',
        descEn: 'Expert film fitting, heat shaping, and edge alignment inside our dust-controlled studio space.',
        descAr: 'تشكيل الفيلم حرارياً وتثبيته بدقة على الزجاج داخل استوديو نظيف مع محاذاة الحواف.'
      },
      {
        number: '04',
        titleEn: 'Final Optical Inspection',
        titleAr: 'الفحص النهائي والتسليم',
        descEn: 'Comprehensive quality check under specialized lighting before handing back vehicle keys.',
        descAr: 'معاينة جودة شاملة تحت إضاءة متخصصة للتأكد من خلو العمل من أي ملاحظات قبل التسليم.'
      }
    ],
    beforeAfter: {
      beforeImage: '/images/sun-bloxx-riyadh-car-tint-before.webp',
      afterImage: '/images/sun-bloxx-riyadh-car-tint-after.webp',
      beforeLabelEn: 'Untreated Glass',
      beforeLabelAr: 'بدون تظليل',
      afterLabelEn: 'Nano Ceramic Tint',
      afterLabelAr: 'مع تظليل نانو سيراميك'
    },
    faqs: [
      {
        qEn: 'Does nano ceramic tint interfere with GPS or phone signals?',
        qAr: 'هل يؤثر تظليل النانو سيراميك على إشارات الجي بي إس أو الهاتف؟',
        aEn: 'No. Unlike traditional metallic films, nano ceramic tint contains non-metallic ceramic particles, ensuring zero interference with GPS, cellular reception, or tire pressure sensors.',
        aAr: 'لا، بخلاف التظليل المعدني القديم، يتكون تظليل النانو سيراميك من جزيئات سيراميكية خالية تماماً من المعادن، مما يضمن عمل الجي بي إس والهواتف بكفاءة دون أي تشويش.'
      },
      {
        qEn: 'How long does professional installation take?',
        qAr: 'كم يستغرق وقت التركيب الاحترافي؟',
        aEn: 'A full vehicle tinting service typically takes between 2 to 3 hours, including glass preparation, precision cutting, application, and final inspection.',
        aAr: 'يستغرق تركيب تظليل السيارة الكامل عادةً ما بين ساعتين إلى 3 ساعات، بما في ذلك تنظيف الزجاج والقص والتثبيت والفحص النهائي.'
      },
      {
        qEn: 'How should I care for the window film after installation?',
        qAr: 'كيف أعتني بتظليل النوافذ بعد التركيب؟',
        aEn: 'We recommend leaving windows rolled up for 48 hours to allow complete adhesive curing. Clean only with soft microfiber cloths and ammonia-free glass cleaners.',
        aAr: 'نوصي بعدم فتح النوافذ لمدة 48 ساعة لضمان جفاف المادة اللاصقة تماماً، وتنظيف الزجاج باستخدام مناشف ميكروفايبر ناعمة ومُنظفات خالية من الأمونيا.'
      }
    ],
    relatedFilterCategory: 'tint'
  },

  'car-window-tint': {
    slug: 'car-window-tint',
    category: 'automotive',
    badgeEn: 'Automotive Comfort & Privacy',
    badgeAr: 'راحة وخصوصية لسيارتك',
    titleEn: 'Car Window Tinting',
    titleAr: 'تظليل زجاج السيارات',
    subtitleEn: 'Professional car window tinting solutions delivering heat reduction, privacy enhancement, glare control, and elevated vehicle aesthetics.',
    subtitleAr: 'حلول احترافية لتظليل نوافذ السيارات توفر خفض الحرارة والخصوصية والتحكم في الوهج وتمنح سيارتك مظهراً مميزاً.',
    heroImage: '/images/sun-bloxx-service-automotive.webp',
    introTitleEn: 'Upgrade Driving Comfort & Vehicle Styling in Riyadh',
    introTitleAr: 'ارتقِ براحة القيادة ومظهر سيارتك في الرياض',
    introDescEn: 'Driving in Riyadh requires effective solar control. Sun Bloxx car window tinting protects passenger cabins from harsh desert sunlight, enhances interior privacy, and imparts a refined dark aesthetic to your vehicle glass.',
    introDescAr: 'تتطلب القيادة في الرياض حماية حرارية فعالة. يوفر تظليل زجاج السيارات من صن بلوكس حماية لمقصورة السيارة من أشعة الشمس، ويزيد من الخصوصية، ويمنح زجاج سيارتك مظهراً داكناً وأنيقاً.',
    highlightsEn: [
      'Solar Heat Reduction',
      'Enhanced Cabin Privacy',
      'Glare Reduction',
      'Sleek Vehicle Appearance',
      'Experienced Technician Fitting'
    ],
    highlightsAr: [
      'تخفيض حرارة الشمس',
      'تعزيز الخصوصية داخل المقصورة',
      'تقليل وهج الشمس المزعج',
      'مظهر خارجي داكن وأنيق',
      'تركيب بأيدي فنيين متمرسين'
    ],
    benefits: [
      {
        titleEn: 'Heat Control',
        titleAr: 'التحكم في الحرارة',
        descEn: 'Helps lower cabin temperatures by reducing direct solar heat transmission through side and rear windows.',
        descAr: 'يساعد في تخفيض درجة الحرارة داخل السيارة عن طريق تقليل نفاذ حرارة الشمس عبر النوافذ.'
      },
      {
        titleEn: 'Privacy & Security',
        titleAr: 'الخصوصية والأمان',
        descEn: 'Prevents unwanted gaze into your vehicle, securing personal belongings and creating a restful environment.',
        descAr: 'يمنع الرؤية غير المرغوبة لداخل السيارة، مما يحفظ أمتعتك ويوفر بيئة مريحة للركاب.'
      },
      {
        titleEn: 'Visual Comfort',
        titleAr: 'الراحة البصرية',
        descEn: 'Softens bright desert glare during daytime driving to reduce eye tension and improve road focus.',
        descAr: 'يخفف من حدة وهج الشمس أثناء القيادة النهارية لتقليل إجهاد العين وزيادة التركيز على الطريق.'
      },
      {
        titleEn: 'Interior Preservation',
        titleAr: 'الحفاظ على المقصورة',
        descEn: 'Filters damaging rays that contribute to interior dashboard fading, leather cracking, and trim discoloration.',
        descAr: 'يفلتر الأشعة الضارة التي تسبب بهتان الديكورات وتَشَقُّق الجلد وتغير ألوان المقصورة.'
      },
      {
        titleEn: 'Aesthetic Upgrade',
        titleAr: 'ترقية المظهر الخارجي',
        descEn: 'Delivers a crisp, consistent film finish across all side and rear glass panels.',
        descAr: 'يمنح جميع نوافذ السيارة لمسة نهائية متناسقة وأنيقة ترتقي بمظهر السيارة العام.'
      },
      {
        titleEn: 'Clean Workmanship',
        titleAr: 'إتقان ونظافة التركيب',
        descEn: 'Installed inside our studio with thorough border tucking and zero debris contamination.',
        descAr: 'يتم التركيب داخل الاستوديو مع إخفاء الحواف بدقة واهتمام بنظافة العمل خالية من الغبار.'
      }
    ],
    showcaseImages: [
      {
        src: '/images/sun-bloxx-service-automotive.webp',
        captionEn: 'Professional car window tinting overview.',
        captionAr: 'نظرة عامة على تظليل سيارة احترافي.'
      },
      {
        src: '/images/sun-bloxx-riyadh-technician-car-protection.webp',
        captionEn: 'Meticulous application by experienced technician.',
        captionAr: 'تركيب دقيق بمهارة فنيين متخصصين.'
      },
      {
        src: '/images/sun-bloxx-riyadh-hero-car-tint.webp',
        captionEn: 'Completed vehicle window tinting handover.',
        captionAr: 'سيارة مكتملة التظليل بجودة عالية.'
      }
    ],
    processSteps: [
      {
        number: '01',
        titleEn: 'Consultation & Tint Selection',
        titleAr: 'المعاينة واختيار التظليل',
        descEn: 'Review tint shades and privacy levels suited to your preferences.',
        descAr: 'استعراض درجات التظليل ومستويات الخصوصية لاختيار الأنسب لك.'
      },
      {
        number: '02',
        titleEn: 'Glass Decontamination',
        titleAr: 'تغسيل وتنظيف الزجاج',
        descEn: 'Thoroughly clean inner and outer glass surfaces to eliminate surface oils and dust.',
        descAr: 'تنظيف الزجاج الداخلي والخارجي بعناية لإزالة الزيوت والأتربة.'
      },
      {
        number: '03',
        titleEn: 'Precision Film Fitting',
        titleAr: 'التثبيت والتركيب المتقن',
        descEn: 'Custom cutting and smooth squeegee application for uniform glass coverage.',
        descAr: 'قص وتثبيت الفيلم بسلاسة لضمان تغطية الزجاج بشكل متناسق.'
      },
      {
        number: '04',
        titleEn: 'Handover & Quality Inspection',
        titleAr: 'الفحص والتسليم النهائي',
        descEn: 'Final check of all window edges and optical clarity before vehicle release.',
        descAr: 'فحص حواف الزجاج والوضوح البصري قبل تسليم السيارة.'
      }
    ],
    faqs: [
      {
        qEn: 'What window tint shades are available?',
        qAr: 'ما هي درجات التظليل المتاحة؟',
        aEn: 'We offer multiple film shades ranging from light transparent films focused purely on heat control to darker privacy shades compliant with local preferences.',
        aAr: 'نوفر درجات تظليل متعددة تبدأ من الشفافة الخفيفة المخصصة للعزل الحراري وحتى الدرجات الأكثر خصوصية بحسب رغبتك.'
      },
      {
        qEn: 'Will window tinting affect my night driving visibility?',
        qAr: 'هل يؤثر التظليل على الرؤية أثناء القيادة ليلاً؟',
        aEn: 'Our high-clarity films are selected to maintain outward optical clarity at night while offering glare reduction from oncoming headlights.',
        aAr: 'تتميز أفلامنا بالوضوح العالي مما يحافظ على الرؤية الخارجية بوضوح ليلاً مع تقليل وهج الأضواء المواجهة.'
      }
    ],
    relatedFilterCategory: 'tint'
  },

  'ppf': {
    slug: 'ppf',
    category: 'automotive',
    badgeEn: 'Vehicle Surface Protection',
    badgeAr: 'حماية سطح السيارة',
    titleEn: 'Paint Protection Film (PPF)',
    titleAr: 'فيلم حماية الطلاء (PPF)',
    subtitleEn: 'High-grade transparent polyurethane film engineered to shield exterior paintwork from sand abrasion, road gravel, and daily environmental wear.',
    subtitleAr: 'فيلم بولي يوريثان شفاف عالي الجودة لحماية طلاء السيارة الخارجي من الحصى السافي والعوامل الجوية اليومية.',
    heroImage: '/images/sun-bloxx-riyadh-ppf-installation.webp',
    introTitleEn: 'Preserve Factory Paint Depth & Showroom Gloss',
    introTitleAr: 'حافظ على لمعان ولون طلاء المصنع الأصلي',
    introDescEn: 'Sun Bloxx Paint Protection Film (PPF) forms a durable protective shield over your vehicle exterior. Fitted with precision edge-wrapping technique, PPF protects vulnerable front panels, bumpers, and full bodywork without altering original paint color.',
    introDescAr: 'يشكل فيلم حماية الطلاء PPF من صن بلوكس درعاً متيناً فوق طلاء سيارتك الخارجي. ويتم تركيبه بتقنية إخفاء الحواف لحماية الصدام والمقدمة وكامل الهيكل دون تغيير لون الطلاء الأصلي.',
    highlightsEn: [
      'Durable Exterior Paint Barrier',
      'Front-End & Full Body Coverage',
      'High-Gloss Showroom Finish',
      'Clear Optical Transparency',
      'Precision Edge Wrapping',
      '10-Year Warranty*'
    ],
    highlightsAr: [
      'حاجز حماية قوي للطلاء الخارجي',
      'تغطية حماية كاملة أو للمقدمة',
      'لمعان عالي كالوكالة',
      'شفافية بصرية عالية لا تتغير',
      'تركيب متقن مع إخفاء الحواف',
      'ضمان لمدة 10 سنوات*'
    ],
    warrantyNoteEn: '*10-Year Warranty covers film against yellowing, peeling, and bubbling when maintained according to studio instructions. Package terms confirmed at booking.',
    warrantyNoteAr: '*يشمل الضمان لمدة 10 سنوات مقاومة التصفير والتقشير والفقاعات عند الالتزام بإرشادات الاستوديو. تتحدد الشروط التفصيلية للباقة عند الحجز.',
    benefits: [
      {
        titleEn: 'Exterior Paint Shield',
        titleAr: 'حماية الطلاء الخارجي',
        descEn: 'Acts as a continuous barrier absorbing minor scuffs, flying gravel impacts, and surface road abrasion.',
        descAr: 'يعمل كطبقة حماية عازلة تمتص الصدمات الخفيفة والحصى المتطاير واحتكاكات الطريق اليومية.'
      },
      {
        titleEn: 'Front-End Protection',
        titleAr: 'حماية واجهة السيارة',
        descEn: 'Defends high-impact front bumpers, hood, fenders, and side mirrors exposed to highway travel.',
        descAr: 'يحمي الواجهة الأمامية والصدام والكبوت والمرايا الأكثر عرضة للحصى على الطرق السريعة.'
      },
      {
        titleEn: 'High Gloss Finish',
        titleAr: 'لمعان عالي وشديد الشفافية',
        descEn: 'Enhances paint depth with a crystal-clear glossy finish that keeps your car looking freshly detailed.',
        descAr: 'يعزز عمق لون الطلاء بلمعان شفاف ونظيف يمنح السيارة مظهراً جديداً باستمرار.'
      },
      {
        titleEn: 'Precision Fitting',
        titleAr: 'تركيب دقيق ومتقن',
        descEn: 'Computer-patterned or custom tailored to vehicle body contours with tucked edges for an invisible appearance.',
        descAr: 'مفصل بدقة على انحناءات هيكل السيارة مع إخفاء الحواف ليعطي مظهراً غير مرئي تماماً.'
      },
      {
        titleEn: 'UVR & Staining Defense',
        titleAr: 'مقاومة البقع والأشعة',
        descEn: 'Resists chemical staining from bird droppings, tree sap, and desert dust accumulation.',
        descAr: 'يقاوم التبقع الناتج عن فضولات الطيور والأتربة وعوامل الجو المختلفة.'
      },
      {
        titleEn: 'Long-Term Vehicle Value',
        titleAr: 'الحفاظ على قيمة السيارة',
        descEn: 'Preserving factory clearcoat maintains resale value and saves on future paint restoration costs.',
        descAr: 'الحفاظ على طلاء الوكالة الأصلي يحمي قيمة السيارة عند إعادة البيع ويوفر تكاليف إعادة الرش.'
      }
    ],
    showcaseImages: [
      {
        src: '/images/sun-bloxx-riyadh-ppf-installation.webp',
        captionEn: 'Meticulous PPF application and stretch positioning.',
        captionAr: 'تركيب فيلم PPF وتثبيته بدقة على الهيكل.'
      },
      {
        src: '/images/sun-bloxx-riyadh-ppf-finished-car.webp',
        captionEn: 'Completed high-gloss PPF finished vehicle.',
        captionAr: 'سيارة مكتملة الحماية بلمعان فائق.'
      }
    ],
    processSteps: [
      {
        number: '01',
        titleEn: 'Paint Decontamination & Prep',
        titleAr: 'تنظيف وتجهيز السطح والطلاء',
        descEn: 'Multi-stage paint surface washing and clay bar decontamination to remove microscopic particles.',
        descAr: 'تنظيف دقيق للطلاء وإزالة الشوائب لضمان سطح أملس وخالٍ من الأتربة قبل التثبيت.'
      },
      {
        number: '02',
        titleEn: 'Pattern Fitting & Alignment',
        titleAr: 'قص وتكييف الفيلم',
        descEn: 'Tailoring PPF film sections specifically for hood, fenders, bumper, and mirrors.',
        descAr: 'تجهيز وتفصيل أجزاء الفيلم خصيصاً لكل قطعة من الهيكل مثل الكبوت والصدام والمرايا.'
      },
      {
        number: '03',
        titleEn: 'Studio Wet Application & Tuck',
        titleAr: 'التركيب الرطب وإخفاء الحواف',
        descEn: 'Application using specialized slip solutions, squeegeeing moisture, and tucking edges.',
        descAr: 'تثبيت الفيلم بسوائل متخصصة وتفريغ السوائل مع طي الحواف للداخل لضمان المظهر المخفي.'
      },
      {
        number: '04',
        titleEn: 'Curing & Inspection Handover',
        titleAr: 'التجفيف والفحص النهائي',
        descEn: 'Controlled thermal inspection ensuring clean film adhesion before final handover.',
        descAr: 'فحص وتجفيف محكوم للتأكد من التثبيت الكامل وخلو العمل من العيوب قبل التسليم.'
      }
    ],
    beforeAfter: {
      beforeImage: '/images/sun-bloxx-riyadh-ppf-before.webp',
      afterImage: '/images/sun-bloxx-riyadh-ppf-after.webp',
      beforeLabelEn: 'Unprotected Paint',
      beforeLabelAr: 'طلاء بدون حماية',
      afterLabelEn: 'Full Body PPF Shield',
      afterLabelAr: 'حماية كاملة بفيلم PPF'
    },
    faqs: [
      {
        qEn: 'What areas of the car can be protected with PPF?',
        qAr: 'ما هي الأجزاء التي يمكن حمايتها بفيلم PPF؟',
        aEn: 'We offer packages ranging from Partial Front (Bumper & Headlights), Full Front (Bumper, Hood, Fenders, Mirrors), to Full Body PPF covering every painted panel.',
        aAr: 'نوفر باقات تشمل الواجهة الأمامية الجزئية، أو الواجهة الكاملة (الكبوت والصدام والرفارف والمرايا)، أو حماية كامل هيكل السيارة.'
      },
      {
        qEn: 'Is the PPF warranty standard?',
        qAr: 'ما هي تفاصيل ضمان فيلم PPF؟',
        aEn: 'We offer packages with up to a 10-Year Warranty* covering yellowing, bubbling, and peeling under normal usage. Terms are detailed upon consultation.',
        aAr: 'نوفر باقات تصل إلى 10 سنوات ضمان* يشمل مقاومة التصفير والتقشير والفقاعات في ظروف الاستخدام الطبيعية، وتوضح التفاصيل عند الحجز.'
      },
      {
        qEn: 'Can PPF be removed without damaging factory paint?',
        qAr: 'هل يمكن إزالة فيلم PPF دون إلحاق الضرر بطلاء المصنع؟',
        aEn: 'Yes. When professionally removed using appropriate heat techniques, PPF lifts off cleanly without pulling original factory paint.',
        aAr: 'نعم، عند إزالته باحترافية وبتقنيات حرارية مناسبة، ينزع الفيلم بسلاسة دون التسبب في أي ضرر لطلاء المصنع الأصلي.'
      }
    ],
    relatedFilterCategory: 'ppf'
  },

  'car-interior-protection': {
    slug: 'car-interior-protection',
    category: 'automotive',
    badgeEn: 'Interior & Upholstery Care',
    badgeAr: 'عناية وديكور المقصورة الداخلية',
    titleEn: 'Car Interior Protection',
    titleAr: 'حماية وتنجيد مقصورة السيارة',
    subtitleEn: 'Specialized car interior protection, upholstery work, and surface defense to maintain clean, comfortable, and well-preserved cabin spaces.',
    subtitleAr: 'خدمات متخصصة لحماية وتنجيد مقصورة السيارة والعناية بالديكورات والمقاعد للحفاظ على نظافتها وراحتها.',
    heroImage: '/images/sun-bloxx-riyadh-car-interior-protection.webp',
    introTitleEn: 'Keep Cabin Surfaces Clean, Protected, and Refined',
    introTitleAr: 'حافظ على نظافة وأناقة مقصورة سيارتك الداخلية',
    introDescEn: 'Interior surfaces face continuous contact, sun exposure, and daily wear. Sun Bloxx provides car interior protection and upholstery work that shields leather seats, dashboard materials, and interior screens, making daily maintenance easier while preserving cabin aesthetics.',
    introDescAr: 'تتعرض مقصورة السيارة للاستخدام اليومي المستمر وحرارة الشمس. يوفر صن بلوكس خدمات حماية وتنجيد مقصورة السيارة لحماية المقاعد الجلدية والديكورات والشاشات الداخلية، مما يسهل التنظيف اليومي ويحافظ على أناقة مقصورة سيارتك.',
    highlightsEn: [
      'Interior Upholstery Work & Care',
      'Leather & Trim Protection',
      'Dashboard & Console Care',
      'Screen Surface Film Application',
      'Stain & Wear Defense',
      'Practical Daily Cabin Maintenance'
    ],
    highlightsAr: [
      'تنجيد وعناية بديكورات المقصورة',
      'حماية المقاعد والجلد',
      'العناية بالطبلون والكونسول',
      'حماية الشاشات الداخلية',
      'مقاومة البقع والاحتياجات اليومية',
      'تسهيل النظافة والصيانة اليومية'
    ],
    benefits: [
      {
        titleEn: 'Cleanliness & Stain Shield',
        titleAr: 'النظافة ومقاومة البقع',
        descEn: 'Protects seats and trim from liquid spills, food stains, and daily dirt accumulation.',
        descAr: 'يحمي المقاعد والديكورات من انسكاب السوائل والبقع والأتربة اليومية.'
      },
      {
        titleEn: 'Leather & Trim Preservation',
        titleAr: 'الحفاظ على الجلد والديكور',
        descEn: 'Helps condition and protect leather surfaces against sun drying, fading, and surface cracking.',
        descAr: 'يساعد على حماية الأسطح الجلدية من الجفاف والبهتان والتشقق الناتج عن الشمس.'
      },
      {
        titleEn: 'Touchscreen Clarity',
        titleAr: 'حماية الشاشات مع الوضوح',
        descEn: 'Clear protective film for central navigation screens and digital gauge displays against micro-scratches.',
        descAr: 'أفلام حماية شفافة لشاشات الملاحة والعدادات الرقمية لحمايتها من الخدوش والرقاق.'
      },
      {
        titleEn: 'Interior Upholstery Services',
        titleAr: 'خدمات التنجيد والديكور',
        descEn: 'Expert interior touch-ups and upholstery work executed with meticulous attention to detail.',
        descAr: 'تنفيذ أعمال تنجيد وتحسينات المقصورة بدقة واهتمام بأدق التفاصيل.'
      },
      {
        titleEn: 'Practical Daily Use',
        titleAr: 'سهولة الاستخدام اليومي',
        descEn: 'Smooth, non-sticky surface finish making interior cabin cleaning effortless.',
        descAr: 'ملمس ناعم وغير لزج يسهل عملية مسح وتنظيف المقصورة يومياً.'
      },
      {
        titleEn: 'Studio Craftsmanship',
        titleAr: 'حرفية واهتمام في الاستوديو',
        descEn: 'Careful interior disassembly and clean application by dedicated automotive interior technicians.',
        descAr: 'تعامل احترافي ونظيف مع أجزاء المقصورة بواسطة فنيين متخصصين.'
      }
    ],
    showcaseImages: [
      {
        src: '/images/sun-bloxx-riyadh-car-interior-protection.webp',
        captionEn: 'Detailed leather seat and dashboard interior treatment.',
        captionAr: 'عناية وحماية شاملة للمقاعد الجلدية والديكورات.'
      },
      {
        src: '/images/sun-bloxx-riyadh-premium-workshop.webp',
        captionEn: 'Clean studio environment for interior craftsmanship.',
        captionAr: 'بيئة استوديو نظيفة لتنفيذ أعمال المقصورة والتنجيد.'
      }
    ],
    processSteps: [
      {
        number: '01',
        titleEn: 'Interior Assessment & Cleaning',
        titleAr: 'معاينة وتنظيف المقصورة',
        descEn: 'Deep vacuuming, dust removal, and surface cleaning before applying protective treatments.',
        descAr: 'تنظيف شامل وشفط الغبار وتجهيز الأسطح قبل البدء بعملية الحماية.'
      },
      {
        number: '02',
        titleEn: 'Screen Film Precision Cut',
        titleAr: 'تجهيز وتفصيل حماية الشاشات',
        descEn: 'Custom cutting transparent protective film specifically for touchscreens and gloss consoles.',
        descAr: 'تفصيل فيلم شفاف لحماية شاشات اللمس والأسطح البلاستيكية البراقة.'
      },
      {
        number: '03',
        titleEn: 'Application & Upholstery Work',
        titleAr: 'التركيب وأعمال التنجيد',
        descEn: 'Carefully conditioning leather, applying screen film, and carrying out specified interior work.',
        descAr: 'تطبيق مواد العناية بالجلد وتركيب حماية الشاشات وتنفيذ أعمال التنجيد المطلوبة.'
      },
      {
        number: '04',
        titleEn: 'Quality Inspection & Handover',
        titleAr: 'الفحص والتسليم النهائي',
        descEn: 'Thorough cabin inspection to confirm pristine, non-greasy surface finish before client handover.',
        descAr: 'فحص شامل للتأكد من جودة العمل ونظافة المقصورة قبل تسليم السيارة للعميل.'
      }
    ],
    faqs: [
      {
        qEn: 'Does interior protection leave a greasy shine?',
        qAr: 'هل تترك مواد حماية المقصورة طبقة زيتية أو لزجة؟',
        aEn: 'No. Our treatments dry to a clean, satin OEM finish without slick or oily residue.',
        aAr: 'لا، تمنحك مواد الحماية ملمساً ناعماً ونظيفاً شبيهاً بمظهر وكالة السيارة دون أي أثر زييتي أو لزج.'
      },
      {
        qEn: 'What interior services are included?',
        qAr: 'ما هي الخدمات الداخلية المتاحة؟',
        aEn: 'We offer leather protection, upholstery work, trim care, and touchscreen protective film application.',
        aAr: 'تشمل خدماتنا حماية المقاعد والجلد، وأعمال التنجيد والديكور، وحماية الشاشات واللوحات البلاستيكية.'
      }
    ],
    relatedFilterCategory: 'automotive'
  },

  'home-window-film': {
    slug: 'home-window-film',
    category: 'residential',
    badgeEn: 'Residential Solar & Comfort',
    badgeAr: 'عوازل وراحة المباني السكنية',
    titleEn: 'Home & Villa Window Film',
    titleAr: 'عوازل زجاج المنازل والفلل',
    subtitleEn: 'Architectural solar window film solutions for residential villas and apartments to control indoor heat, eliminate glare, protect interiors, and enhance privacy.',
    subtitleAr: 'حلول أفلام التظليل المعمارية للفلل والمنازل السكنية للتحكم في حرارة الجو وتخفيف الوهج وحماية الأثاث وتوفير الخصوصية.',
    heroImage: '/images/sun-bloxx-riyadh-home-window-film.webp',
    introTitleEn: 'Cooler Indoor Living Spaces & Sun Control in Riyadh',
    introTitleAr: 'مساحات منزلية أكثر برودة وراحة في صيف الرياض',
    introDescEn: 'Large glass windows bring natural daylight into homes but also allow high solar heat penetration during hot Riyadh months. Sun Bloxx Home Window Film rejects heat and UV rays, reduces glare on television and computer screens, and provides daytime privacy for your family.',
    introDescAr: 'تتيح النوافذ الزجاجية الكبيرة الإضاءة الطبيعية للمنازل، لكنها تسمح بنفاذ حرارة الشمس الشديدة. توفر أفلام زجاج المنازل من صن بلوكس عوازل حرارية ممتازة وتخفض الوهج وتحمي الأثاث من الفقدان وتوفر الخصوصية النهارية لعائلتك.',
    highlightsEn: [
      'Effective Indoor Heat Control',
      'UV Protection for Furniture & Fabrics',
      'Daylight Preservation with Zero Harsh Glare',
      'Residential Daytime Privacy',
      'Clean Architectural Installation'
    ],
    highlightsAr: [
      'تحكم فعال في درجات الحرارة الداخلية',
      'حماية الأثاث والمفروشات من الأشعة فوق البنفسجية',
      'الحفاظ على الضوء الطبيعي وتخفيف الوهج',
      'خصوصية نهارية للمنازل والفلل',
      'تركيب معماري متقن ونظيف'
    ],
    benefits: [
      {
        titleEn: 'Indoor Heat Reduction',
        titleAr: 'تخفيض الحرارة الداخلية',
        descEn: 'Reduces solar heat transmission through glass facades, keeping living rooms and bedrooms cooler.',
        descAr: 'يقلل من نفاذ حرارة الشمس عبر النوافذ الزجاجية، مما يحافظ على برودة الصالات وغرف النوم.'
      },
      {
        titleEn: 'Furnishing Preservation',
        titleAr: 'حماية الأثاث والمفروشات',
        descEn: 'Blocks UV solar rays responsible for bleaching hardwood flooring, luxury fabrics, and curtain colors.',
        descAr: 'يحجب الأشعة فوق البنفسجية التي تسبب تغير ألوان الأرضيات الخشبية والسجاد والستائر.'
      },
      {
        titleEn: 'Glare Control',
        titleAr: 'التخلص من الوهج المزعج',
        descEn: 'Softens blinding sunlight so you can enjoy natural light without closing dark heavy curtains all day.',
        descAr: 'يخفف الضوء المباشر مما يتيح لك الاستمتاع بالنور الطبيعي دون الحاجة لإغلاق الستائر المظلمة طوال اليوم.'
      },
      {
        titleEn: 'Daytime Home Privacy',
        titleAr: 'الخصوصية النهارية للمنزل',
        descEn: 'Allows clear view from inside out while creating a reflective privacy effect against outside passersby during daytime.',
        descAr: 'يمنحك إطلالة واضحة من الداخل للخارج مع توفير خصوصية مانعة للرؤية من الخارج نهاراً.'
      },
      {
        titleEn: 'Clean Residential Installation',
        titleAr: 'تركيب سكني نظيف',
        descEn: 'Installed cleanly on existing residential glass windows with minimal disruption to your daily home routine.',
        descAr: 'يتم التركيب بنظافة فائقة على زجاج المنازل القائم دون إحداث فوضى في المنزل.'
      },
      {
        titleEn: 'Enhanced Glass Strength',
        titleAr: 'دعم تماسك الزجاج',
        descEn: 'Window film helps hold glass fragments together in case of accidental impact breakage.',
        descAr: 'تساعد أفلام الزجاج على تماسك الشظايا في حال تعرض الزجاج للكسر العرضي.'
      }
    ],
    showcaseImages: [
      {
        src: '/images/sun-bloxx-riyadh-home-window-film.webp',
        captionEn: 'Villa living room glass solar film application.',
        captionAr: 'تظليل زجاج صالة فيلا سكنية بالعازل الحراري.'
      },
      {
        src: '/images/sun-bloxx-riyadh-residential-solar-film.webp',
        captionEn: 'Residential exterior window solar protection.',
        captionAr: 'حماية حرارية شمسية لنوافذ فيلا خارجية.'
      }
    ],
    processSteps: [
      {
        number: '01',
        titleEn: 'Site Consultation & Glass Measurement',
        titleAr: 'الاستشارة وأخذ المقاسات',
        descEn: 'Inspecting villa windows, assessing sun exposure, and measuring glass dimensions.',
        descAr: 'معاينة نوافذ العقار وتحديد الاتجاهات وتحديد المقاسات ونوع العازل المناسب.'
      },
      {
        number: '02',
        titleEn: 'Film Selection & Preparation',
        titleAr: 'اختيار الفيلم وتجهيز الألواح',
        descEn: 'Selecting film shade and precision cutting film panels to exact window frame specifications.',
        descAr: 'اختيار درجة التظليل المطلوبة وقص ألواح الفيلم بدقة بحسب مقاسات الزجاج.'
      },
      {
        number: '03',
        titleEn: 'On-Site Glass Cleaning & Installation',
        titleAr: 'التنظيف والتركيب بالموقع',
        descEn: 'Scraping and squeegeeing glass surfaces clean before wet film installation.',
        descAr: 'تنظيف الزجاج بعناية وتثبيت الفيلم رطباً وتفريغ المياه بدقة لضمان الشفافية.'
      },
      {
        number: '04',
        titleEn: 'Edge Trimming & Quality Check',
        titleAr: 'قص الحواف والفحص النهائي',
        descEn: 'Clean micro-edge trimming and final customer inspection for bubble-free finish.',
        descAr: 'تشذيب الحواف بنظافة وفحص العمل النهائي مع العميل قبل إنهاء الخدمة.'
      }
    ],
    beforeAfter: {
      beforeImage: '/images/sun-bloxx-riyadh-home-film-before.webp',
      afterImage: '/images/sun-bloxx-riyadh-home-film-after.webp',
      beforeLabelEn: 'Clear Glass (High Heat)',
      beforeLabelAr: 'زجاج شفاف (حرارة عالية)',
      afterLabelEn: 'Solar Window Film',
      afterLabelAr: 'مع عازل حراري للمنازل'
    },
    faqs: [
      {
        qEn: 'Will home window film make my rooms too dark?',
        qAr: 'هل يسبّب عازل المنازل إظلام الغرف بشكل شديد؟',
        aEn: 'No. We offer neutral and high-transmission solar films that reject solar heat while preserving natural light inside your rooms.',
        aAr: 'لا، نوفر درجات عوازل متوازنة وشفافة تعزل الحرارة مع الحفاظ على الإضاءة الطبيعية المريحة داخل غرف المنزل.'
      },
      {
        qEn: 'Does daytime privacy work at night?',
        qAr: 'هل تعمل الخصوصية النهارية في أوقات الليل؟',
        aEn: 'Architectural privacy films rely on light contrast. During the day, outside light is brighter providing privacy. At night when interior lights are on, curtains or blinds remain necessary.',
        aAr: 'تعتمد الخصوصية على تباين الإضاءة؛ ففي النهار يوفر العازل خصوصية كاملة من الخارج، بينما في الليل عند إضاءة الأنوار الداخلية يلزم إغلاق الستائر.'
      }
    ],
    relatedFilterCategory: 'home'
  },

  'office-commercial-film': {
    slug: 'office-commercial-film',
    category: 'commercial',
    badgeEn: 'Commercial Glass & Privacy Solutions',
    badgeAr: 'حلول زجاج المكاتب والشركات',
    titleEn: 'Office & Commercial Window Film',
    titleAr: 'تظليل وعوازل المكاتب والشركات',
    subtitleEn: 'Commercial building glass film installations for solar heat management, glare elimination, conference room privacy, and modern glass architecture.',
    subtitleAr: 'تركيب عوازل وأفلام زجاج المباني التجارية والمكاتب للتحكم في حرارة الشمس وتوفير الخصوصية لقاعات الاجتماعات والترقية المعمارية.',
    heroImage: '/images/sun-bloxx-riyadh-office-window-film.webp',
    introTitleEn: 'Optimize Work Environment & Commercial Facade Aesthetics',
    introTitleAr: 'ارتقِ ببيئة العمل ومظهر الواجهات التجارية في الرياض',
    introDescEn: 'Commercial towers, corporate suites, and glass office partitions in Riyadh benefit from professional window film installation. Sun Bloxx provides commercial glass film solutions that manage solar heat, reduce screen glare for staff, create privacy for executive spaces, and enhance modern architectural glass aesthetics.',
    introDescAr: 'تستفيد الأبراج والمكاتب والشركات والقواطع الزجاجية بالرياض من تركيب أفلام الزجاج الاحترافية. يقدم صن بلوكس حلول عوازل زجاج الشركات التي تحجم حرارة الشمس، وتمنع الوهج على شاشات الموظفين، وتوفر الخصوصية للمكاتب التنفيذية.',
    highlightsEn: [
      'Solar Control for Glass Facades',
      'Conference Room & Office Partition Privacy',
      'Screen Glare Management for Staff Comfort',
      'Modern Architectural Elevation Upgrade',
      'Professional Commercial Execution'
    ],
    highlightsAr: [
      'تحكم شمسي لواجهات المباني الزجاجية',
      'خصوصية غرف الاجتماعات والقواطع الزجاجية',
      'تقليل الوهج لراحة شاشات الموظفين',
      'ترقية أنيقة وعصرية لمظهر الواجهات',
      'تنفيذ احترافي للمشاريع التجارية'
    ],
    benefits: [
      {
        titleEn: 'Solar Heat Control',
        titleAr: 'التحكم في الحرارة الشمسية',
        descEn: 'Helps regulate indoor temperatures along expansive perimeter glass office windows during peak sun hours.',
        descAr: 'يساعد في تنظيم حرارة المكاتب المحاذية للنوافذ الزجاجية الكبيرة خلال ساعات ذروة الشمس.'
      },
      {
        titleEn: 'Staff Screen Glare Relief',
        titleAr: 'تخفيف الوهج لراحة الموظفين',
        descEn: 'Eliminates harsh reflections on computer monitors and displays, enhancing workplace focus and comfort.',
        descAr: 'يمنع الانعكاسات الحادة على شاشات الكمبيوتر مما يعزز تركيز وراحة الموظفين أثناء العمل.'
      },
      {
        titleEn: 'Glass Partition Privacy',
        titleAr: 'خصوصية القواطع الزجاجية',
        descEn: 'Decorative and frosted film options for conference rooms, executive suites, and internal glass partitions.',
        descAr: 'أفلام تظليل وخصوصية متنوعة لغرف الاجتماعات والمكاتب التنفيذية والقواطع الزجاجية الداخلية.'
      },
      {
        titleEn: 'Facade Styling Upgrade',
        titleAr: 'ترقية مظهر الواجهة المعمارية',
        descEn: 'Provides a uniform exterior appearance across building curtain walls and commercial glass windows.',
        descAr: 'يمنح واجهات المباني الزجاجية مظهراً خارجيًا متناسقاً وأنيقاً يعكس هوية الشركة الاحترافية.'
      },
      {
        titleEn: 'Daytime Exterior Privacy',
        titleAr: 'الخصوصية الخارجية النهارية',
        descEn: 'Prevents direct outside visibility into ground floor corporate spaces and meeting areas.',
        descAr: 'يمنع الرؤية المباشرة من الخارج لغرف المكاتب والقاعات الأرضية خلال أوقات النهار.'
      },
      {
        titleEn: 'Professional Project Management',
        titleAr: 'إدارة تنفيذ احترافية للمشاريع',
        descEn: 'Flexible installation schedules including off-hours execution to avoid disrupting business operations.',
        descAr: 'مواعيد تركيب مرنة وتشمل التنفيذ في غير أوقات الدوام لتجنب تعطيل سير العمل بالشركة.'
      }
    ],
    showcaseImages: [
      {
        src: '/images/sun-bloxx-riyadh-office-window-film.webp',
        captionEn: 'Corporate office glass partition and window film installation.',
        captionAr: 'تركيب عازل زجاج مكاتب وقواطع شركات.'
      },
      {
        src: '/images/sun-bloxx-riyadh-commercial-glass-film.webp',
        captionEn: 'Commercial building facade solar film treatment.',
        captionAr: 'عازل حراري وتحكم شمسي لواجهات زجاج المباني التجارية.'
      },
      {
        src: '/images/sun-bloxx-service-office.webp',
        captionEn: 'Modern office interior glass privacy solution.',
        captionAr: 'حلول الخصوصية الزجاجية للمكاتب العصرية.'
      }
    ],
    processSteps: [
      {
        number: '01',
        titleEn: 'Commercial Site Assessment',
        titleAr: 'المعاينة وتحديد المتطلبات',
        descEn: 'Evaluating commercial glass area, partition requirements, sun exposure, and film specifications.',
        descAr: 'معاينة الموقع وتحديد مساحات الزجاج واحتياجات الخصوصية والتظليل المناسبة.'
      },
      {
        number: '02',
        titleEn: 'Specification & Proposal',
        titleAr: 'تقديم العرض والجدول الزمني',
        descEn: 'Selecting film grades and scheduling execution timelines aligned with client operational hours.',
        descAr: 'تحديد نوعية الأفلام واعتماد الجدول الزمني بالتنسيق مع دوام وإدارة الشركة.'
      },
      {
        number: '03',
        titleEn: 'Professional Studio/Site Installation',
        titleAr: 'التركيب الميداني الاحترافي',
        descEn: 'Clean, efficient glass cleaning and film application by experienced installation teams.',
        descAr: 'تنظيف الزجاج وتثبيت الأفلام بكفاءة عالية واحترافية بواسطة فريق متمرس.'
      },
      {
        number: '04',
        titleEn: 'Inspection & Handover Sign-off',
        titleAr: 'الفحص والتسليم النهائي',
        descEn: 'Final multi-point walkthrough ensuring clean edges and complete customer sign-off.',
        descAr: 'معاينة نهائية شاملة للتأكد من إتقان العمل وتسليم المشروع بشكل كامل.'
      }
    ],
    faqs: [
      {
        qEn: 'Can commercial film be installed during non-working hours?',
        qAr: 'هل يمكن تنفيذ التركيب للمكاتب في غير أوقات الدوام؟',
        aEn: 'Yes. We accommodate corporate clients with evening or weekend installation schedules to ensure continuous business productivity.',
        aAr: 'نعم، نوفر مرونة في أوقات التركيب خلال المساء أو عطلة نهاية الأسبوع لعدم إعاقة سير العمل بالشركة.'
      },
      {
        qEn: 'Do you provide frosted or decorative privacy films for office partitions?',
        qAr: 'هل توفرون أفلام الخصوصية المعتمة أو المزخرفة لقواطع المكاتب؟',
        aEn: 'Yes. We install frosted and privacy film options designed specifically for glass meeting rooms, office doors, and interior partition dividers.',
        aAr: 'نعم، نوفر خيارات أفلام الخصوصية والمصنفرة المخصصة لقاعات الاجتماعات وأبواب وقواطع المكاتب الزجاجية.'
      }
    ],
    relatedFilterCategory: 'office'
  }
};

export function getServiceDetails(slug: string): ServiceDetail | undefined {
  return serviceDetailsData[slug];
}

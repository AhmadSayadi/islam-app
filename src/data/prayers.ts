export type PrayerSection = 'wirid' | 'doa' | 'tahlil' | 'qunut';

export interface PrayerItem {
  id: string;
  section: PrayerSection;
  number: number;
  title: string;
  sourceLabel?: string;
  leadInArabic?: string;
  leadInLatin?: string;
  leadInTranslation?: string;
  arabic: string;
  arabicNote?: string;
  latin: string;
  translation: string;
  targetCount: number;
}

export const WIRID_ITEMS: PrayerItem[] = [
  {
    id: 'wirid-1',
    section: 'wirid',
    number: 1,
    title: 'Istighfar Pembuka',
    sourceLabel: 'Dibaca 3×',
    arabic: 'أَسْتَغْفِرُ اللهَ الْعَظِيْمَ الَّذِيْ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ وَأَتُوْبُ إِلَيْهِ',
    arabicNote: '٣×',
    latin: "Astaghfirullohal 'adzhiim al-ladzii laa ilaaha illaa huwal hayyul qoyyuumu wa atuubu ilaih.",
    translation:
      'Aku memohon ampun kepada Allah Yang Maha Agung, yang tiada Tuhan selain Dia, Yang Maha Hidup lagi Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya.',
    targetCount: 3,
  },
  {
    id: 'wirid-2',
    section: 'wirid',
    number: 2,
    title: 'Kalimat Tauhid',
    sourceLabel: 'Dibaca 3×',
    arabic: 'لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِيْ وَيُمِيْتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ',
    arabicNote: '٣×',
    latin:
      "Laa ilaaha illallohu wahdahu laa syariikalah, lahul mulku walahul hamdu yuhyii wayumiitu wahuwa 'alaa kulli syai-in qodiir.",
    translation:
      'Tiada Tuhan selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya segala kerajaan dan bagi-Nya segala pujian. Dia yang menghidupkan dan mematikan, dan Dia Maha Kuasa atas segala sesuatu.',
    targetCount: 3,
  },
  {
    id: 'wirid-3',
    section: 'wirid',
    number: 3,
    title: 'Doa Keselamatan',
    sourceLabel: 'Dibaca 1×',
    arabic:
      'اَللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ وَإِلَيْكَ يَعُوْدُ السَّلَامُ، فَحَيِّنَا رَبَّنَا بِالسَّلَامِ وَأَدْخِلْنَا الْجَنَّةَ دَارَ السَّلَامِ تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    latin:
      "Allohumma antassalaamu wa minkassalaamu wa ilaika ya'uudussalaam, fahayyinaa robbanaa bissalaamu wa adkhilnal jannata daarossalaam, tabaarokta robbanaa wa ta'aalaita yaa dzal jalaali wal ikroom.",
    translation:
      'Ya Allah, Engkau adalah Dzat yang memberi keselamatan, dari-Mu keselamatan berasal, dan kepada-Mu keselamatan kembali. Maka hidupkanlah kami wahai Tuhan kami dengan keselamatan, dan masukkanlah kami ke dalam surga negeri keselamatan. Maha Berkah Engkau wahai Tuhan kami dan Maha Tinggi Engkau, wahai Dzat Yang Memiliki Keagungan dan Kemuliaan.',
    targetCount: 1,
  },
  {
    id: 'wirid-4',
    section: 'wirid',
    number: 4,
    title: "Ta'awudz",
    sourceLabel: 'Dibaca 1×',
    arabic: 'أَعُوْذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ',
    latin: "A'uudzu billaahi minasy-syaithoonir rojiim.",
    translation: 'Aku berlindung kepada Allah dari godaan syaitan yang terkutuk.',
    targetCount: 1,
  },
  {
    id: 'wirid-5',
    section: 'wirid',
    number: 5,
    title: 'Basmalah',
    sourceLabel: 'Dibaca 1×',
    arabic: 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ',
    latin: 'Bismillaahir rohmaanir rohiim.',
    translation: 'Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang.',
    targetCount: 1,
  },
  {
    id: 'wirid-6',
    section: 'wirid',
    number: 6,
    title: 'Surat Al-Fatihah',
    sourceLabel: 'QS. Al-Fatihah: 1–7 · Dibaca 1×',
    arabic:
      'اَلْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ ۝ الرَّحْمَنِ الرَّحِيْمِ ۝ مَالِكِ يَوْمِ الدِّيْنِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِيْنُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ ۝ صِرَاطَ الَّذِيْنَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّالِّيْنَ ۝ آمِيْنَ',
    latin:
      "Alhamdulillaahirobbil 'aalamiin, arrohmaanirrohiim, maaliki yawmiddiin, iyyaaka na'budu wa iyyaaka nasta'iin, ihdinash-shiroothol mustaqiim, shiroothol ladziina an'amta 'alaihim ghoiril maghdhuubi 'alaihim waladh-dhoolliin. Aamiin.",
    translation:
      'Segala puji bagi Allah, Tuhan semesta alam. Yang Maha Pengasih lagi Maha Penyayang. Pemilik hari pembalasan. Hanya kepada-Mu kami menyembah dan hanya kepada-Mu kami memohon pertolongan. Tunjukilah kami jalan yang lurus, yaitu jalan orang-orang yang telah Engkau beri nikmat kepada mereka, bukan jalan mereka yang dimurkai dan bukan pula jalan mereka yang sesat. Kabulkanlah.',
    targetCount: 1,
  },
  {
    id: 'wirid-7',
    section: 'wirid',
    number: 7,
    title: 'Ayat Ke-Esaan & Ayat Kursi',
    sourceLabel: 'QS. Al-Baqarah: 163 & 255 · Dibaca 1×',
    arabic:
      'وَإِلَهُكُمْ إِلَهٌ وَاحِدٌ لَا إِلَهَ إِلَّا هُوَ الرَّحْمَنُ الرَّحِيْمُ. اَللهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۗ يَعْلَمُ مَا بَيْنَ أَيْدِيْهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَؤُوْدُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيْمُ',
    latin:
      "Wa ilaahukum ilaahuw waahidu laa ilaaha illaa huwar rohmaanur rohiim. Alloohu laa ilaaha illaa huwal hayyul qoyyuum, laa ta'khudzuhuu sinatuw wa laa nauum, lahuu maa fissamaawaati wa maa fil ardhi, man dzal ladzii yasyfa'u 'indahuu illaa bi idznih, ya'lamu maa baina aidiihim wa maa kholfahum, wa laa yuhiithuuna bi syai-in min 'ilmihii illaa bimaa syaa-a, wasi'a kursiyyuhus samaawaati wal ardho, wa laa ya-uuduhuu hifzhuhumaa wahuwal 'aliyyul 'azhiim.",
    translation:
      'Dan Tuhan kamu adalah Tuhan Yang Maha Esa, tidak ada Tuhan selain Dia, Yang Maha Pengasih lagi Maha Penyayang. Allah, tidak ada Tuhan selain Dia, Yang Maha Hidup, Yang terus menerus mengurus makhluk-Nya, tidak mengantuk dan tidak tidur. Milik-Nya apa yang ada di langit dan di bumi. Tiada yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya. Dia mengetahui apa yang di hadapan mereka dan apa yang di belakang mereka, dan mereka tidak mengetahui sesuatu apa pun tentang ilmu-Nya melainkan apa yang Dia kehendaki. Kursi-Nya meliputi langit dan bumi. Dan Dia tidak merasa berat memelihara keduanya, dan Dia Maha Tinggi lagi Maha Agung.',
    targetCount: 1,
  },
  {
    id: 'wirid-8',
    section: 'wirid',
    number: 8,
    title: 'Tasbih',
    sourceLabel: 'Dibaca 33×',
    leadInArabic: 'إِلَهَنَا رَبَّنَا أَنْتَ مَوْلَانَا سُبْحَانَ اللهِ',
    leadInLatin: 'Ilaahanaa robbanaa anta maulaanaa subhaanalloh',
    leadInTranslation: 'Wahai Tuhan kami, Engkaulah penolong kami, Maha Suci Allah.',
    arabic: 'سُبْحَانَ اللهِ',
    arabicNote: '٣٣×',
    latin: 'Subhaanalloh (Dibaca 33×)',
    translation: 'Maha Suci Allah.',
    targetCount: 33,
  },
  {
    id: 'wirid-9',
    section: 'wirid',
    number: 9,
    title: 'Tahmid',
    sourceLabel: 'Dibaca 33×',
    leadInArabic: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ دَائِمًا أَبَدًا اَلْحَمْدُ لِلَّهِ',
    leadInLatin: "Subhaanallohi wa bihamdihi daa-iman abadan alhamdulillah",
    leadInTranslation: 'Maha Suci Allah dan segala puji bagi-Nya kekal selamanya, segala puji bagi Allah.',
    arabic: 'اَلْحَمْدُ لِلَّهِ',
    arabicNote: '٣٣×',
    latin: 'Alhamdulillah (Dibaca 33×)',
    translation: 'Segala puji bagi Allah.',
    targetCount: 33,
  },
  {
    id: 'wirid-10',
    section: 'wirid',
    number: 10,
    title: 'Takbir',
    sourceLabel: 'Dibaca 33×',
    leadInArabic: 'اَلْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ وَفِيْ كُلِّ حَالٍ وَبِنِعْمَةٍ يَا كَرِيْمُ',
    leadInLatin: "Alhamdulillaahi 'alaa kulli haalin wa fii kulli haalin wa bini'matin yaa kariim",
    leadInTranslation:
      'Segala puji bagi Allah atas setiap keadaan dan di dalam setiap keadaan, serta dengan segala kenikmatan wahai Dzat Yang Maha Pemurah.',
    arabic: 'اَللهُ أَكْبَرُ',
    arabicNote: '٣٣×',
    latin: 'Allohu Akbar (Dibaca 33×)',
    translation: 'Allah Maha Besar.',
    targetCount: 33,
  },
  {
    id: 'wirid-11',
    section: 'wirid',
    number: 11,
    title: 'Penggenap Takbir, Tahmid & Hauqalah',
    sourceLabel: 'Dibaca 1×',
    arabic:
      'اَللهُ أَكْبَرُ كَبِيْرًا وَالْحَمْدُ لِلَّهِ كَثِيْرًا وَسُبْحَانَ اللهِ بُكْرَةً وَأَصِيْلًا، لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِيْ وَيُمِيْتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ. وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ',
    latin:
      "Allohu akbaru kabiiron walhamdulillaahi katsiiron wa subhaanallohi bukrotan wa ashiilan, laa ilaaha illallohu wahdahu laa syariikalahu, lahul mulku walahul hamdu yuhyii wa yumiitu wahuwa 'alaa kulli syai-in qodiir. Wa laa haula wa laa quwwata illaa billaahil 'aliyyil 'adzhiim.",
    translation:
      'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, Maha Suci Allah pada waktu pagi dan petang. Tiada Tuhan selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya segala kerajaan dan bagi-Nya segala pujian. Dia yang menghidupkan dan mematikan, dan Dia Maha Kuasa atas segala sesuatu. Tiada daya dan tiada upaya kecuali dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung.',
    targetCount: 1,
  },
  {
    id: 'wirid-12',
    section: 'wirid',
    number: 12,
    title: 'Istighfar & Pengharapan Ampunan',
    sourceLabel: 'Istighfar 3× · Dibaca 1× Rangkaian',
    arabic: 'أَسْتَغْفِرُ اللهَ الْعَظِيْمَ (ثَلَاثَ مَرَّاتٍ)، إِنَّ اللهَ غَفُوْرٌ رَحِيْمٌ',
    arabicNote: '٣×',
    latin: "Astaghfirullohal 'adzhiim (Dibaca 3×), innalloha ghofuururrohiim.",
    translation:
      'Aku memohon ampun kepada Allah Yang Maha Agung (3×), sesungguhnya Allah Maha Pengampun lagi Maha Penyayang.',
    targetCount: 3,
  },
  {
    id: 'wirid-13',
    section: 'wirid',
    number: 13,
    title: 'Pembuka Tahlil (Afdhaludz-Dzikri)',
    sourceLabel: 'Dibaca 1×',
    arabic: 'أَفْضَلُ الذِّكْرِ فَاعْلَمْ أَنَّهُ...',
    latin: "Afdholudz-dzikri fa'lam annahu...",
    translation: 'Sebaik-baik dzikir maka ketahuilah bahwasanya ia adalah...',
    targetCount: 1,
  },
  {
    id: 'wirid-14',
    section: 'wirid',
    number: 14,
    title: 'Tahlil',
    sourceLabel: 'Dibaca 33×',
    arabic: 'لَا إِلَهَ إِلَّا اللهُ',
    arabicNote: '٣٣×',
    latin: 'Laa ilaaha illalloh (Dibaca 33×)',
    translation: 'Tiada Tuhan selain Allah.',
    targetCount: 33,
  },
  {
    id: 'wirid-15',
    section: 'wirid',
    number: 15,
    title: 'Penutup Kalimat Syahadat',
    sourceLabel: 'Dibaca 1×',
    arabic:
      'لَا إِلَهَ إِلَّا اللهُ مُحَمَّدٌ رَسُوْلُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، كَلِمَةُ حَقٍّ عَلَيْهَا نَحْيَا وَعَلَيْهَا نَمُوْتُ وَبِهَا نُبْعَثُ إِنْ شَاءَ اللهُ مِنَ الْآمِنِيْنَ',
    latin:
      "Laa ilaaha illallohu muhammadur rosuulullohi shollallohu 'alaihi wa sallam, kalimatu haqqin 'alaihaa nahyaa wa 'alaihaa namuutu wa bihaa nub'atsu in syaa-allohu minal aaminiin.",
    translation:
      'Tiada Tuhan selain Allah, Nabi Muhammad adalah utusan Allah semoga rahmat dan salam tercurah kepadanya. Kalimat yang benar, dengannya kami hidup, dengannya kami mati, dan dengannya pula kami dibangkitkan insya Allah termasuk golongan orang-orang yang aman.',
    targetCount: 1,
  },
];

export const DOA_ITEMS: PrayerItem[] = [
  {
    id: 'doa-1',
    section: 'doa',
    number: 1,
    title: 'Pembukaan & Pujian Kepada Allah',
    sourceLabel: 'Doa 01 · Pembuka',
    arabic:
      'أَعُوْذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ. بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ. اَلْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ. حَمْدًا يُوَافِيْ نِعَمَهُ وَيُكَافِئُ مَزِيْدَهُ. يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِيْ لِجَلَالِ وَجْهِكَ الْكَرِيْمِ وَعَظِيْمِ سُلْطَانِكَ',
    latin:
      "A'uudzu billaahi minasy-syaithoonir rojiim. Bismillaahir rohmaanir rohiim. Alhamdulillaahi robbil 'aalamiin. Hamdan yuwaafii ni'amahu wa yukaafi-u maziidah. Yaa robbanaa lakal hamdu kamaa yanbaghii lijalaali wajhikal kariim wa 'azhiimi sulthoonik.",
    translation:
      'Aku berlindung kepada Allah dari godaan syaitan yang terkutuk. Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah Tuhan semesta alam, pujian yang sebanding dengan nikmat-nikmat-Nya dan mencukupi tambahan-Nya. Wahai Tuhan kami, bagi-Mu segala puji sebagaimana yang layak bagi keagungan Dzat-Mu yang mulia dan kebesaran kekuasaan-Mu.',
    targetCount: 1,
  },
  {
    id: 'doa-2',
    section: 'doa',
    number: 2,
    title: 'Shalawat Atas Nabi Muhammad SAW',
    sourceLabel: 'Doa 02 · Shalawat',
    arabic: 'اَللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ',
    latin: "Alloohumma sholli 'alaa sayyidinaa Muhammad wa 'alaa aali sayyidinaa Muhammad.",
    translation:
      'Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad dan kepada keluarga junjungan kami Nabi Muhammad.',
    targetCount: 1,
  },
  {
    id: 'doa-3',
    section: 'doa',
    number: 3,
    title: 'Permohonan Diterimanya Ibadah',
    sourceLabel: 'Doa 03 · Penerimaan Amal',
    arabic:
      'اَللَّهُمَّ رَبَّنَا تَقَبَّلْ مِنَّا صَلَاتَنَا وَصِيَامَنَا وَرُكُوْعَنَا وَسُجُوْدَنَا وَقُعُوْدَنَا وَتَضَرُّعَنَا وَتَخَشُّعَنَا وَتَعَبُّدَنَا وَتَمِّمْ تَقْصِيْرَنَا يَا اَللهُ يَا رَبَّ الْعَالَمِيْنَ',
    latin:
      "Alloohumma robbanaa taqobbal minnaa sholaatanaa wa shiyaamanaa wa rukuu'anaa wa sujuudanaa wa qu'uudanaa wa tadhorru'anaa wa takhosysyu'anaa wa ta'abbudanaa wa tammim taqshiironaa yaa Alloohu yaa robbal 'aalamiin.",
    translation:
      'Ya Allah Tuhan kami, terimalah shalat kami, puasa kami, rukuk kami, sujud kami, duduk kami, kerendahan hati kami, kekhusyukan kami, dan ibadah kami, serta sempurnakanlah kekurangan kami, ya Allah Tuhan semesta alam.',
    targetCount: 1,
  },
  {
    id: 'doa-4',
    section: 'doa',
    number: 4,
    title: 'Doa Pengakuan Dosa & Mohon Rahmat',
    sourceLabel: 'Doa 04 · QS. Al-A’raf: 23',
    arabic: 'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُوْنَنَّ مِنَ الْخَاسِرِيْنَ',
    latin:
      'Robbanaa zholamnaa anfusanaa wa in lam taghfir lanaa wa tarhamnaa lanakuunanna minal khoosiriin.',
    translation:
      'Ya Tuhan kami, kami telah menzhalimi diri kami sendiri. Jika Engkau tidak mengampuni kami dan memberi rahmat kepada kami, niscaya kami termasuk orang-orang yang merugi.',
    targetCount: 1,
  },
  {
    id: 'doa-5',
    section: 'doa',
    number: 5,
    title: 'Mohon Pengampunan Atas Lupa & Khilaf',
    sourceLabel: 'Doa 05 · QS. Al-Baqarah: 286',
    arabic: 'رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِيْنَا أَوْ أَخْطَأْنَا',
    latin: "Robbanaa laa tu-aakhidznaa in nasiinaa au akhtho'naa.",
    translation: 'Ya Tuhan kami, janganlah Engkau hukum kami jika kami lupa atau kami melakukan kesalahan.',
    targetCount: 1,
  },
  {
    id: 'doa-6',
    section: 'doa',
    number: 6,
    title: 'Mohon Keringanan Beban Hidup',
    sourceLabel: 'Doa 06 · QS. Al-Baqarah: 286',
    arabic: 'رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِيْنَ مِنْ قَبْلِنَا',
    latin: "Robbanaa wa laa tahmil 'alainaa ishron kamaa hamaltahu 'alal ladziina min qoblinaa.",
    translation:
      'Ya Tuhan kami, janganlah Engkau bebankan kepada kami beban yang berat sebagaimana Engkau bebankan kepada orang-orang sebelum kami.',
    targetCount: 1,
  },
  {
    id: 'doa-7',
    section: 'doa',
    number: 7,
    title: 'Mohon Kekuatan, Ampunan & Pertolongan',
    sourceLabel: 'Doa 07 · QS. Al-Baqarah: 286',
    arabic:
      'رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِيْنَ',
    latin:
      "Robbanaa wa laa tuhammilnaa maa laa thooqota lanaa bih, wa'fu 'annaa waghfir lanaa warhamnaa, anta maulaanaa fanshurnaa 'alal qoumil kaafiriin.",
    translation:
      'Ya Tuhan kami, janganlah Engkau pikulkan kepada kami apa yang tak sanggup kami memikulnya. Maafkanlah kami, ampunilah kami, dan rahmatilah kami. Engkaulah penolong kami, maka tolonglah kami menghadapi kaum yang kafir.',
    targetCount: 1,
  },
  {
    id: 'doa-8',
    section: 'doa',
    number: 8,
    title: 'Doa Keselamatan Dunia & Akhirat',
    sourceLabel: 'Doa 08 · Doa Selamat',
    arabic:
      'اَللَّهُمَّ إِنَّا نَسْأَلُكَ سَلَامَةً فِي الدِّيْنِ، وَعَافِيَةً فِي الْجَسَدِ، وَزِيَادَةً فِي الْعِلْمِ، وَبَرَكَةً فِي الرِّزْقِ، وَتَوْبَةً قَبْلَ الْمَوْتِ، وَرَحْمَةً عِنْدَ الْمَوْتِ، وَمَغْفِرَةً بَعْدَ الْمَوْتِ. اَللَّهُمَّ هَوِّنْ عَلَيْنَا فِيْ سَكَرَاتِ الْمَوْتِ، وَالنَّجَاةَ مِنَ النَّارِ، وَالْعَفْوَ عِنْدَ الْحِسَابِ',
    latin:
      "Alloohumma innaa nas-aluka salaamatan fid-diin, wa 'aafiyatan fil jasad, wa ziyaadatan fil 'ilmi, wa barokatan fir-rizqi, wa taubatan qoblal maut, wa rohmatan 'indal maut, wa maghfirotan ba'dal maut. Alloohumma hawwin 'alainaa fii sakarootil maut, wan-najaata minan-naar, wal 'afwa 'indal hisaab.",
    translation:
      'Ya Allah, sesungguhnya kami memohon kepada-Mu keselamatan dalam agama, kesehatan pada jasad, bertambahnya ilmu, keberkahan dalam rezeki, taubat sebelum mati, rahmat ketika mati, dan ampunan setelah mati. Ya Allah, mudahkanlah kami saat sakaratul maut, selamatkanlah dari api neraka, dan berilah pemaafan ketika hari perhitungan.',
    targetCount: 1,
  },
  {
    id: 'doa-9',
    section: 'doa',
    number: 9,
    title: 'Doa Ketetapan Hati di Atas Hidayah',
    sourceLabel: 'Doa 09 · QS. Ali Imran: 8',
    arabic: 'رَبَّنَا لَا تُزِغْ قُلُوْبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ',
    latin:
      "Robbanaa laa tuzigh quluubanaa ba'da idz hadaitanaa wa hab lanaa min ladunka rohmah, innaka antal wahhaab.",
    translation:
      'Ya Tuhan kami, janganlah Engkau condongkan hati kami kepada kesesatan setelah Engkau beri petunjuk kepada kami, dan karuniakanlah kepada kami rahmat dari sisi-Mu, karena sesungguhnya Engkau Maha Pemberi.',
    targetCount: 1,
  },
  {
    id: 'doa-10',
    section: 'doa',
    number: 10,
    title: 'Doa Ampunan Orang Tua & Kaum Muslimin',
    sourceLabel: 'Doa 10 · Birrul Walidain',
    arabic:
      'رَبَّنَا اغْفِرْ لَنَا وَلِوَالِدَيْنَا وَلِجَمِيْعِ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ الْأَحْيَاءِ مِنْهُمْ وَالْأَمْوَاتِ إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ',
    latin:
      "Robbanaghfir lanaa wa liwaalidainaa wa lijamii'il muslimiina wal muslimaat wal mu'miniina wal mu'minaat al-ahyaa-i minhum wal amwaat, innaka 'alaa kulli syai-in qodiir.",
    translation:
      'Ya Tuhan kami, ampunilah dosa-dosa kami, dosa kedua orang tua kami, dan dosa seluruh kaum muslimin dan muslimat, mukminin dan mukminat, baik yang masih hidup maupun yang telah wafat. Sesungguhnya Engkau Maha Kuasa atas segala sesuatu.',
    targetCount: 1,
  },
  {
    id: 'doa-11',
    section: 'doa',
    number: 11,
    title: 'Doa Keluarga & Keturunan Shalih',
    sourceLabel: 'Doa 11 · QS. Al-Furqan: 74',
    arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِيْنَ إِمَامًا',
    latin: "Robbanaa hab lanaa min azwaajinaa wa dzurriyyaatinaa qurrota a'yun waj'alnaa lil muttaqiina imaamaa.",
    translation:
      'Ya Tuhan kami, anugerahkanlah kepada kami pasangan kami dan keturunan kami sebagai penyenang hati kami, dan jadikanlah kami pemimpin bagi orang-orang yang bertakwa.',
    targetCount: 1,
  },
  {
    id: 'doa-12',
    section: 'doa',
    number: 12,
    title: 'Doa Kebaikan Dunia Akhirat & Penjagaan',
    sourceLabel: 'Doa 12 · Sapu Jagat & Istighfar',
    arabic:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ. اَللَّهُمَّ اغْفِرْ لَنَا ذُنُوْبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ',
    latin:
      "Robbanaa aatinaa fid-dun-yaa hasanah wa fil aakhiroti hasanah wa qinaa 'adzaaban-naar. Alloohummaghfir lanaa dzunuubanaa wa kaffir 'annaa sayyi-aatinaa wa tawaffanaa ma'al abroor.",
    translation:
      'Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari siksa api neraka. Ya Allah, ampunilah dosa-dosa kami, hapuskanlah kesalahan-kesalahan kami, dan wafatkanlah kami bersama orang-orang yang berbuat kebajikan.',
    targetCount: 1,
  },
  {
    id: 'doa-13',
    section: 'doa',
    number: 13,
    title: 'Penutup Doa (Tasbih & Tahmid)',
    sourceLabel: 'Doa 13 · QS. Ash-Shaffat: 180–182',
    arabic: 'سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَ وَسَلَامٌ عَلَى الْمُرْسَلِيْنَ وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ',
    latin:
      "Subhaana robbika robbil 'izzati 'ammaa yashifuun, wa salaamun 'alal mursaliin, walhamdulillaahi robbil 'aalamiin.",
    translation:
      'Maha Suci Tuhanmu, Tuhan Pemilik kemuliaan dari apa yang mereka sifatkan. Dan kesejahteraan dilimpahkan atas para rasul. Dan segala puji bagi Allah, Tuhan semesta alam.',
    targetCount: 1,
  },
];

export const TAHLIL_ITEMS: PrayerItem[] = [
  {
    id: 'tahlil-1',
    section: 'tahlil',
    number: 1,
    title: 'Tawasul Kepada Nabi Muhammad ﷺ',
    sourceLabel: 'Tawasul 01 · Al-Fatihah',
    arabic:
      'إِلَى حَضْرَةِ النَّبِيِّ الْمُصْطَفَى سَيِّدِنَا مُحمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَاٰلِهِ وَأَزْوَاجِهِ وَأَوْلَادِهِ وَذُرِّيَّاتِهِ الْفَــاتِحَةُ',
    latin:
      'Ila ḫadlratin-nabiyyil-musthafâ sayyidinâ Muḫammadin shallallahu ‘alaihi wa sallama wa âlihi wa azwâjihi wa awlâdihi wa dzurriyyâtihi al-fâtiḫah',
    translation:
      'Kepada yang terhormat Nabi Muhammad ﷺ, segenap keluarga, istri-istrinya, anak-anaknya, dan keturunannya. Bacaan Al-Fatihah ini kami tujukan kepada Allah dan pahalanya untuk mereka semua. Al-Fatihah…',
    targetCount: 1,
  },
  {
    id: 'tahlil-2',
    section: 'tahlil',
    number: 2,
    title: 'Tawasul Para Nabi, Wali, Ulama & Pendiri NU',
    sourceLabel: 'Tawasul 02 · Al-Fatihah',
    arabic:
      'ثُمَّ إِلَى حَضْرَةِ إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِيْنَ وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِيْنَ وَالصَّحَابَةِ وَالتَّابِعِيْنَ وَالْعُلَمَاءِ الْعَامِلِيْنَ وَالْمُصَنِّفِيْنَ الْمُخْلِصِيْنَ وَجَمِيْعِ الْمَلَائِكَةِ الْمُقَرَّبِيْنَ، خُصُوْصًا إِلَى سَيِّدِنَا الشَّيْخِ عَبْدِ الْقَادِرِ الْجِيْلَانِي وَخُصُوْصًا إِلَى مُؤَسِّسِيْ جَمْعِيَّةِ نَهْضَةِ الْعُلَمَاءِ الْفَــاتِحَةُ',
    latin:
      'Tsumma ilâ ḫadlrati ikhwânihi minal-anbiya’i wal-mursalîn wal-auliya’i wasy-syuhadâ’i wash-shâlihîn wash-shaḫâbati wat tâbi‘în wal-‘ulamâ’il-‘âmilîn wal-mushannifînal-mukhlishîn wa jamî‘il-malâikatil-muqarrabîn, khusûshan ilâ sayyidinâsy-syaikh ‘abdil qâdir al-jîlânî wa khushûshan ilâ muassisî jam‘iyyah Nahdlatil Ulama, al-fâtiḫah',
    translation:
      'Lalu kepada segenap saudara beliau dari kalangan para nabi, rasul, wali, syuhada, orang-orang saleh, sahabat, tabi‘in, ulama al-amilin (yang mengamalkan ilmunya), ulama penulis yang ikhlas, semua malaikat Muqarrabin, terkhusus kepada Syekh Abdul Qadir al-Jilani dan para pendiri organisasi Nahdlatul Ulama. Bacaan Al-Fatihah ini kami tujukan kepada Allah dan pahalanya untuk mereka semua. Al-Fatihah.',
    targetCount: 1,
  },
  {
    id: 'tahlil-3',
    section: 'tahlil',
    number: 3,
    title: 'Tawasul Seluruh Ahli Kubur & Leluhur',
    sourceLabel: 'Tawasul 03 · Al-Fatihah',
    arabic:
      'ثُمَّ إِلَى جَمِيْعِ أَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ مِنْ مَشَارِقِ الْأَرْضِ إِلَى مَغَارِبِهَا بَرِّهَا وَبَحْرِهَا خُصُوْصًا إِلَى اٰبَائِنَا وَأُمَّهَاتِنَا وَأَجْدَادِنَا وَجَدَّاتِنَا وَمَشَايِخِنَا وَمَشَايِخِ مَشَايِخِنَا وَأَسَاتِذَةِ أَسَاتِذَتِنَا وَلِمَنْ أَحْسَنَ إِلَيْنَا وَلِمَنِ اجْتَمَعْنَا هٰهُنَا بِسَبَبِهِ الْفَاتِحَةُ',
    latin:
      'Tsumma ilâ jamî‘i ahlil-qubûri minal-muslimîna wal-muslimâti wal-mu’minîna wal-mu’minâti min masyâriqil-ardli ilâ maghâribihâ barrihâ wa baḫrihâ khushushan ilâ abâ’inâ wa ummahâtinâ wa ajdâdinâ wa jaddâtina wa masyâkhinâ wa masyâyikhi masyâyikhinâ wa asâtidzati asâtidzatinâ wa liman aḫsana ilainâ wa liman ijtama‘nâ hâhunâ bisababihi, al-fâtiḫah',
    translation:
      'Kemudian kepada semua ahli kubur Muslimin, Muslimat, Mukminin, Mukminat dari Timur ke Barat, baik di laut dan di darat, khususnya bapak kami, ibu kami, kakek kami, nenek kami, guru kami, pengajar dari guru kami, mereka yang telah berbuat baik kepada kami, dan bagi ahli kubur/arwah yang menjadi sebab kami berkumpul di sini. Bacaan Al-Fatihah ini kami tujukan kepada Allah dan pahalanya untuk mereka semua. Al-Fatihah.',
    targetCount: 1,
  },
  {
    id: 'tahlil-4',
    section: 'tahlil',
    number: 4,
    title: 'Tawasul Khusus Arwah yang Disebutkan',
    sourceLabel: 'Tawasul 04 · Al-Fatihah',
    arabic:
      'ثُمَّ إِلَى جَمِيْعِ أهْلِ الْقُبُوْرِ مِمَّنْ ذُكِرَتْ أَسْمَاؤُهُ فِيْ هٰذِهِ الرِّسَالَةِ حَضْرَةِ رُوْحِ … وَحَضْرَةِ رُوْحِ … وَحَضْرَةِ رُوْحِ … رَحِمَهُمُ اللهُ وَغَفَرَهُمْ، الْفَاتِحَةُ',
    latin:
      'Tsumma ilâ jamî‘i ahlil-qubûri mimman dzukirot asmâ’uhu fi hâdzihir risâlati, ḫadlrati rûhi…, wa ḫadlrati rûhi…, wa ḫadlrati rûhi…, roḫimahumullâhu wa ghafarahum, al-fâtiḫah',
    translation:
      'Kemudian kepada semua ahli kubur, yang namanya disebutkan dalam risalah ini. Kepada…, dan kepada…, dan kepada…. Semoga Allah merahmati dan mengampuni mereka. Bacaan Al-Fatihah ini kami tujukan kepada Allah dan pahalanya untuk mereka semua. Al-Fatihah.',
    targetCount: 1,
  },
  {
    id: 'tahlil-5',
    section: 'tahlil',
    number: 5,
    title: 'Surat Al-Ikhlas',
    sourceLabel: 'Dibaca 3×',
    arabic:
      'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ قُلْ هُوَ اللّٰهُ اَحَدٌ ۚ، اَللّٰهُ الصَّمَدُ ۚ، لَمْ يَلِدْ وَلَمْ يُوْلَدْ ۙ، وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَـــــدٌ',
    arabicNote: '×٣',
    latin:
      'Bismillâhir-raḫmânir-raḫîm(i), Qul huwallâhu aḫad, Allâhush-shamad, lam yalid wa lam yûlad, wa lam yakul lahû kufuwan aḫad 3x',
    translation:
      'Dengan menyebut nama Allah yang maha pengasih lagi maha penyayang. Katakanlah (Muhammad), “Dialah Allah, Yang Maha Esa. Allah tempat meminta segala sesuatu. (Allah) tidak beranak dan tidak pula diperanakkan. Dan tidak ada sesuatu yang setara dengan Dia.” (3 kali).',
    targetCount: 3,
  },
  {
    id: 'tahlil-6',
    section: 'tahlil',
    number: 6,
    title: 'Tahlil & Takbir',
    sourceLabel: 'Bacaan Antara Surat · 1×',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ',
    latin: 'Lâ ilâha illâllâhu wallâhu akbar',
    translation: 'Tiada tuhan yang layak disembah kecuali Allah. Allah maha besar.',
    targetCount: 1,
  },
  {
    id: 'tahlil-7',
    section: 'tahlil',
    number: 7,
    title: 'Surat Al-Falaq',
    sourceLabel: 'Dibaca 1×',
    arabic:
      'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ قُلْ اَعُوْذُ بِرَبِّ الْفَلَقِ ۙ، مِنْ شَرِّ مَـــا خَلَقَ ۙ، وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَ ۙ، وَمِنْ شَرِّ النَّفّٰثٰتِ فِى الْعُقَدِ ۙ، وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ',
    latin:
      'Bismillâhir-raḫmânir-raḫîm(i), Qul a‘udzu bi rabbil-falaq, min syarri mâ khalaq, wa min syarri ghâsiqin idzâ waqab, wa min syarrin-naffâtsâti fîl-‘uqad, wa min syarri ḫâsidin idzâ ḫasad',
    translation:
      'Dengan menyebut nama Allah yang maha pengasih lagi maha penyayang. Katakanlah, “Aku berlindung kepada Tuhan yang menguasai subuh (fajar), dari kejahatan (makhluk yang) Dia ciptakan, dan dari kejahatan malam apabila telah gelap gulita, dan dari kejahatan (perempuan-perempuan) penyihir yang meniup pada buhul-buhul (talinya), dan dari kejahatan orang yang dengki apabila dia dengki.”',
    targetCount: 1,
  },
  {
    id: 'tahlil-8',
    section: 'tahlil',
    number: 8,
    title: 'Tahlil & Takbir',
    sourceLabel: 'Bacaan Antara Surat · 1×',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ',
    latin: 'Lâ ilâha illâllâhu wallâhu akbar',
    translation: 'Tiada tuhan yang layak disembah kecuali Allah. Allah maha besar.',
    targetCount: 1,
  },
  {
    id: 'tahlil-9',
    section: 'tahlil',
    number: 9,
    title: 'Surat An-Nas',
    sourceLabel: 'Dibaca 1×',
    arabic:
      'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ قُلْ اَعُوْذُ بِرَبِّ النَّاسِ ۙ، مَلِكِ النَّـــاسِ ۙ، اِلٰهِ النَّاسِ ۙ، مِنْ شَرِّ الْوَسْوَاسِ ەۙ الْخَنَّاسِ ۖ، الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِ ۙ، مِنَ الْجِنَّةِ وَالنَّــاسِ',
    latin:
      'Bismillâhir-raḫmânir-raḫîm(i), Qul a‘udzû bi rabbin-nâs, malikin-nâs, ilahin-nâs, min syarril-waswâsil khannâs, alladzi yuwaswisu fî shudûrin-nâs, minal-jinnati wan-nâs.',
    translation:
      'Dengan menyebut nama Allah yang maha pengasih lagi maha penyayang. Katakanlah, “Aku berlindung kepada Tuhannya manusia, raja manusia, sembahan manusia, dari kejahatan (bisikan) setan yang bersembunyi, yang membisikkan (kejahatan) ke dalam dada manusia, dari (golongan) jin dan manusia.”',
    targetCount: 1,
  },
  {
    id: 'tahlil-10',
    section: 'tahlil',
    number: 10,
    title: 'Tahlil & Takbir',
    sourceLabel: 'Bacaan Antara Surat · 1×',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ',
    latin: 'Lâ ilâha illâllâhu wa Allâhu Akbar',
    translation: 'Tiada tuhan yang layak disembah kecuali Allah. Allah maha besar.',
    targetCount: 1,
  },
  {
    id: 'tahlil-11',
    section: 'tahlil',
    number: 11,
    title: 'Surat Al-Fatihah',
    sourceLabel: 'Dibaca 1×',
    arabic:
      'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ، اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ ۙ، الرَّحْمٰنِ الرَّحِيْمِ ۙ، مٰلِكِ يَوْمِ الدِّيْنِ ۗ، اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ ۗ، اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ ۙ، صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ ەۙ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّاۤلِّيْنَ',
    latin:
      'Bismillâhir-raḫmânir-raḫîm(i), al-ḫamdu lillâhi rabbil-‘âlamîn, Ar-raḫmânir-raḫîm, mâliki yaumid-dîn, iyyâka na‘budu wa iyyâka nasta‘în, ihdinâsh-shirâthal-mustaqîm, shirâtal ladzîna an‘amta ‘alaihim ghairil-maghdlûbi ‘alaihim wa lâdl-dlâllîn. Âmîn',
    translation:
      'Dengan menyebut nama Allah yang maha pengasih lagi maha penyayang. Segala puji bagi Allah, Tuhan semesta alam. Yang maha pengasih lagi maha penyayang. Yang menguasai hari pembalasan. Hanya kepada-Mu kami menyembah. Hanya kepada-Mu pula kami memohon pertolongan. Tunjukkanlah kami ke jalan yang lurus, yaitu jalan orang-orang yang telah Kauanugerahi nikmat kepada mereka, bukan jalan mereka yang dimurkai dan bukan pula jalan mereka yang sesat. Semoga Kaukabulkan permohonan kami.',
    targetCount: 1,
  },
  {
    id: 'tahlil-12',
    section: 'tahlil',
    number: 12,
    title: 'Awal Surat Al-Baqarah (Ayat 1–5)',
    sourceLabel: 'QS. Al-Baqarah: 1–5 · Dibaca 1×',
    arabic:
      'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ، الۤــــــمّۤ ۚ، ذٰلِكَ الْكِتٰبُ لَا رَيْبَ ۛ فِيْهِ ۛ هُدًى لِّلْمُتَّقِيْنَ ۙ، الَّذِيْنَ يُؤْمِنُوْنَ بِالْغَيْبِ وَيُقِيْمُوْنَ الصَّلٰوةَ وَمِمَّا رَزَقْنٰهُمْ يُنْفِقُوْنَ ۙ، وَالَّذِيْنَ يُؤْمِنُوْنَ بِمَآ اُنْزِلَ اِلَيْكَ وَمَآ اُنْزِلَ مِنْ قَبْلِكَ ۚ وَبِالْاٰخِرَةِ هُمْ يُوْقِنُوْنَ ۗ، اُولٰۤىِٕكَ عَلٰى هُدًى مِّنْ رَّبِّهِمْ ۙ وَاُولٰۤىِٕكَ هُمُ الْمُفْلِحُوْنَ',
    latin:
      'Bismillâhir-rahmânir-rahîm(i), Alif Lâm Mîm, dzâlikal-kitâbu lâ raiba fîhi, hudal-lilmuttaqîn, al-ladzîna yu’minûna bil-ghaibi wa yuqîmûnash-shalâta wa mimmâ razaqnâhum yunfiqûn, wal-ladzîna yu’minûna bimâ unzila ilaika wa mâ unzila min qablika, wa bil-âkhirati hum yûqinûn, ulâ’ika ‘alâ hudam mir rabbihim wa ulâ’ika humul-mufliḫûn.',
    translation:
      'Dengan menyebut nama Allah yang maha pengasih lagi maha penyayang. Alif lam mim. Demikian itu kitab ini tidak ada keraguan padanya. Sebagai petunjuk bagi mereka yang bertakwa. Yaitu mereka yang beriman kepada yang ghaib, yang mendirikan shalat, dan menafkahkan sebagian rezeki yang kami anugerahkan kepada mereka. Dan mereka yang beriman kepada kitab Al-Qur’an yang telah diturunkan kepadamu (Muhammad ﷺ) dan kitab-kitab yang telah diturunkan sebelumnya, serta mereka yakin akan adanya kehidupan akhirat. Mereka itulah yang tetap mendapat petunjuk dari tuhannya. Merekalah orang orang yang beruntung.',
    targetCount: 1,
  },
  {
    id: 'tahlil-13',
    section: 'tahlil',
    number: 13,
    title: 'Ayat Ke-Esaan Allah',
    sourceLabel: 'QS. Al-Baqarah: 163 · Dibaca 1×',
    arabic: 'وَإِلٰهُكُمْ إِلٰهٌ وَّاحِدٌ لَا إِلٰهَ إِلَّا هُوَ الرَّحْمٰنُ الرَّحِيمُ',
    latin: 'Wa ilâhukum ilâhuw wâḫidul lâ ilâha illa Huwar-raḫmânur-raḫîm.',
    translation:
      'Dan Tuhan kalian adalah Tuhan yang maha esa. Tiada tuhan yang layak disembah kecuali Dia yang maha pengasih lagi maha penyayang.',
    targetCount: 1,
  },
  {
    id: 'tahlil-14',
    section: 'tahlil',
    number: 14,
    title: 'Ayat Kursi',
    sourceLabel: 'QS. Al-Baqarah: 255 · Dibaca 1×',
    arabic:
      'اَللّٰهُ لَآ اِلٰهَ اِلَّا هُوَ ۚ اَلْحَيُّ الْقَيُّوْمُ ەۚ لَا تَأْخُذُهٗ سِنَةٌ وَّلَا نَوْمٌ ۗ لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِ ۗ مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهٗٓ اِلَّا بِاِذْنِهٖ ۗ يَعْلَمُ مَا بَيْنَ اَيْدِيْهِمْ وَمَا خَلْفَهُمْ ۚ وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِّنْ عِلْمِهٖٓ اِلَّا بِمَا شَاۤءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْاَرْضَ ۚ وَلَا يَـُٔوْدُهٗ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيْمُ',
    latin:
      'Allahu lâ ilâha illa huwal-ḫayyul-qayyûm(u). Lâ ta’khudzuhû sinatuw wa lâ naûm(u). Lahû mâ fis-samâwâti wa mâ fil-ardl. Man dzal ladzî yasyfa’u ‘indahû illâ bi idznih(i). Ya’lamu mâ baina aidîhim wa mâ khalfahum. Wa lâ yuḫithûna bi syai’in min ‘ilmihî illâ bimâ syâ’a wasi’a kursiyyuhus-samawâti wal-ardl. Wa lâ ya’ûduhu ḫifdhuhumâ wahuwal-‘aliyyul-adhîm.',
    translation:
      'Allah, tiada yang layak disembah kecuali Dia yang hidup kekal lagi berdiri sendiri. Tidak mengantuk dan tidak tidur. Milik-Nya apa yang ada di langit dan di bumi. Tiada yang dapat memberikan syafaat di sisi-Nya kecuali dengan izin-Nya. Dia mengetahui apa yang ada di hadapan dan di belakang mereka. Mereka tidak mengetahui sesuatu dari ilmu-Nya kecuali apa yang dikehendaki-Nya. Kursi Allah meliputi langit dan bumi. Dia tidak merasa berat menjaga keduanya. Dia maha tinggi lagi maha agung.',
    targetCount: 1,
  },
  {
    id: 'tahlil-15',
    section: 'tahlil',
    number: 15,
    title: 'Istighfar',
    sourceLabel: 'Dibaca 3×',
    arabic: 'أَسْتَغْفِرُ اللهَ الْعَـــظِيْمَ',
    arabicNote: '×٣',
    latin: 'Astaghfirullâhal-‘adhîm 3x',
    translation: 'Saya mohon ampun kepada Allah yang maha agung (3 kali).',
    targetCount: 3,
  },
  {
    id: 'tahlil-16',
    section: 'tahlil',
    number: 16,
    title: 'Afdhaludz-Dzikri (Hayyun Maujûd)',
    sourceLabel: 'Dibaca 1×',
    arabic: 'أَفْضَلُ الذِّكْرِ فَاعْلَمْ أَنَّهُ لَا إِلٰهَ إِلَّا اللهُ، حَيٌّ مَوْجُوْدٌ',
    latin: 'Afdlaludz dzikri fa‘lam annahu lâ ilâha illallâhu ḫayyun maujûd(un)',
    translation:
      'Sebaik-baik dzikir–ketahuilah–adalah lafal ‘Lâ ilâha illallâh’, tiada tuhan selain Allah, Dzat yang Mahahidup dan Wujud.',
    targetCount: 1,
  },
  {
    id: 'tahlil-17',
    section: 'tahlil',
    number: 17,
    title: 'Kalimat Tahlil (Hayyun Ma‘bûd)',
    sourceLabel: 'Dibaca 1×',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ، حَيٌّ مَعْبُوْدٌ',
    latin: 'La ilâha illâllâhu ḫayyun ma‘bûd',
    translation: 'Tiada tuhan selain Allah, Dzat yang mahahidup dan disembah.',
    targetCount: 1,
  },
  {
    id: 'tahlil-18',
    section: 'tahlil',
    number: 18,
    title: 'Kalimat Tahlil (Hayyun Bâq)',
    sourceLabel: 'Dibaca 1×',
    arabic: 'لَاَ إِلٰهَ إِلَّا اللهُ، حَيٌّ بَاقٍ',
    latin: 'La ilâha illâllâhu ḫayyun bâq',
    translation: 'Tiada tuhan selain Allah, Dzat yang Mahahidup dan kekal.',
    targetCount: 1,
  },
  {
    id: 'tahlil-19',
    section: 'tahlil',
    number: 19,
    title: 'Dzikir Tahlil',
    sourceLabel: 'Dibaca 100×',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ',
    arabicNote: '×١٠٠',
    latin: 'La ilâha illâllâh 100x',
    translation: 'Tiada tuhan selain Allah (100 kali).',
    targetCount: 100,
  },
  {
    id: 'tahlil-20',
    section: 'tahlil',
    number: 20,
    title: 'Shalawat Nabi',
    sourceLabel: 'Dibaca 2×',
    arabic: 'اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ اَللّٰهُمَّ صَلِّ عَلَيْهِ وَسَلِّمْ',
    arabicNote: '×٢',
    latin: 'Allâhumma shalli ‘alâ sayyidinâ Muḫammadin, Allâhumma shalli ‘alaihi wa sallim 2x',
    translation:
      'Ya Allah, limpahkan rahmat takzim dan keselamatan kepada pemimpin kami, Nabi Muhammad (2 kali).',
    targetCount: 2,
  },
  {
    id: 'tahlil-21',
    section: 'tahlil',
    number: 21,
    title: 'Tasbih Kemuliaan Ciptaan',
    sourceLabel: 'Dibaca 7×',
    arabic: 'سُبْحَــانَ اللهِ عَدَدَ مَـــا خَلَقَ اللهُ',
    arabicNote: '×٧',
    latin: 'Subḫânallâhi ‘adada mâ khalaqallâhu 7x',
    translation: 'Mahasuci Allah sebanyak makhluk yang Allah ciptakan (7 kali).',
    targetCount: 7,
  },
  {
    id: 'tahlil-22',
    section: 'tahlil',
    number: 22,
    title: 'Tasbih & Tahmid Agung',
    sourceLabel: 'Dibaca 33×',
    arabic: 'سُبحَانَ اللهِ وَبِحَمْدِهِ سُبْحَانَ اللهِ الْعَظِيْمِ',
    arabicNote: '×٣٣',
    latin: 'Subḫânallâhi wa biḫamdihi subḫânallâhil ‘adhîm 33x',
    translation:
      'Mahasuci Allah dengan segala pujian untuk-Nya. Mahasuci Allah yang Mahaagung (33 kali).',
    targetCount: 33,
  },
  {
    id: 'tahlil-23',
    section: 'tahlil',
    number: 23,
    title: 'Shalawat Keluarga & Sahabat',
    sourceLabel: 'Dibaca 2×',
    arabic: 'اَللّٰهُمَّ صَلِّ عَلَى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى اٰلِهِ وَصَحْبِهِ وَسَلِّمْ',
    arabicNote: '×٢',
    latin: 'Allâhumma shalli ‘alâ ḫabîbika sayyidinâ Muḫammadin wa âlihi wa shaḫbihi wa sallim 2x',
    translation:
      'Ya Allah, limpahkan rahmat takzim dan keselamatan kepada kekasih-Mu, pemimpin kami, Nabi Muhammad, berikut keluarga dan sahabatnya (2 kali).',
    targetCount: 2,
  },
  {
    id: 'tahlil-24',
    section: 'tahlil',
    number: 24,
    title: 'Shalawat Penutup Dzikir',
    sourceLabel: 'Dibaca 1×',
    arabic:
      'اَللّٰهُمَّ صَلِّ عَلَى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى اٰلِهِ وَصَحْبِهِ وَبَارِكْ وَسَلِّمْ أَجْمَعِيْنَ',
    latin:
      'Allâhumma shalli ‘alâ ḫabîbika sayyidinâ Muḫammadin wa ‘alâ âlihi wa shaḫbihi wa bârik wa sallim ajma‘în',
    translation:
      'Ya Allah, limpahkanlah rahmat kepada kekasih-Mu, pemimpin kami, Nabi Muhammad, berikut keluarga dan sahabatnya. Limpahkanlah pula berkah dan keselamatan kepada mereka semua.',
    targetCount: 1,
  },
  {
    id: 'tahlil-25',
    section: 'tahlil',
    number: 25,
    title: 'Doa Tahlil (Pembukaan & Hamdalah)',
    sourceLabel: 'Doa Tahlil 01',
    arabic:
      '﴿الدعاء﴾ أَعُوْذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ، بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ، الْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ، حَمْدَ الشَّاكِرِيْنَ حَمْدَ النَّاعِمِيْنَ، حَمْدًا يُّوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيْدَهُ، يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِيْ لِجَلَالِ وَجْهِكَ وَعَظِيْمِ سُلْطَانِكَ، اللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَّعَلَى اٰلِ سَيِّدِنَا مُحِمَّدٍ',
    latin:
      'A‘ûdzubillâhi minasy-syaithâr-rajîm, bismillâhir-raḫmânir-raḫîm, al-ḫamdulillâhi rabbil-‘alamîn, ḫamdasy syâkirin, ḫamdan nâ‘imîn, ḫamdan yuwâfî ni‘amahu wa yukâfî’u mazîdah(u), yâ rabbanâ lakal-ḫamdu kamâ yanbaghî lijalâli wajhika wa ‘adhîmi sulthânika, allâhumma shalli ‘alâ sayyidinâ Muḫammadin wa ‘alâ âli sayyidinâ Muḫammadin.',
    translation:
      'Aku berlindung diri kepada Engkau dari setan yang dirajam. Dengan nama Allah yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah, Tuhan seru sekalian alam, sebagaimana orang-orang yang bersyukur dan orang yang memperoleh nikmat sama memuji, dengan pujian yang sesuai dengan nikmatnya dan memungkinkan ditambah nikmatnya. Tuhan kami, hanya Engkau segala puji, sebagaimana yang patut terhadap kemuliaan Engkau dan keagungan Engkau. Ya Allah tambahkanlah kesejahteraan dan keselamatan kepada penghulu kami Nabi Muhammad dan kepada keluarganya.',
    targetCount: 1,
  },
  {
    id: 'tahlil-26',
    section: 'tahlil',
    number: 26,
    title: 'Doa Tahlil (Penyampaian Pahala)',
    sourceLabel: 'Doa Tahlil 02',
    arabic:
      'اَللّٰهُمَّ تَقَبَّلْ وَأَوْصِلْ ثَوَابَ مَا قَرَاْنَاهُ مِنَ الْقُرْآنِ الْعَظِيْمِ وَمَا هَلَّلْنَا وَمَا سَبَّحْنَا وَمَا اسْتَغْفَرْنَا وَمَا صَلَّيْنَا عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ هَدِيَّةً وَاصِلَةً وَرَحْمَةً نَازِلَةً وَبَرَكَةً شَامِلَةً إِلَى حَضَرَةِ حَبِيْبِنَا وَشَفِيْعِنَا وَقُرَّةِ أَعْيُنِنَا سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، وَإِلَى جَمِيْعِ إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِيْنَ وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِيْنَ وَالصَّحَابَةِ وَالتَّابِعِيْنَ وَالْعُلَمَاءِ الْعَامِلِيْنَ وَالْمُصَنِّفِيْنَ الْمُخْلِصِيْنَ وَجَمِيْعِ الْمُجَاهِدِيْنَ فِي سَبِيْلِ اللهِ رَبِّ الْعَلَمِيْنَ وَالْمَلَائِكَةِ الْمُقَرَّبِيْن، خُصُوْصًا إِلَى سَيِّدِنَا الشَّيْخِ عَبْدِ الْقَادِرِ الْجِيْلَانِيّ، ثُمَّ إِلَى أَرْوَاحِ جَمِيْعِ أَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ مِنْ مَشَارِقِ الْأَرْضِ وَمَغَارِبِهَا بَرِّهَا وَبَحْرِهَا خُصُوْصًا إِلَى آبَائِنَا وَاُمَّهَاتِنَا وَأَجْدَادِنَا وَجَدَّاتِنَا، وَنَخَصُّ خَصُوْصًا إِلَى مَنِ اجْتَمَعْنَا هٰهُنَا بِسَبَبِهِ وَلِأَجْلِهِ',
    latin:
      'Allâhumma taqabbal wa aushil tsawâba mâ qara’nâhu minal-qur’anil-‘adhîmi wa mâ hallalnâ wamâ sabbaḫnâ wamâstaghfarnâ wamâ shallainâ ‘alâ sayyidinâ Muḫammadin shallallâhu ‘alaihi wa sallamâ hadiyyatan wâshilatan wa raḫmatan nâzilatan wa barakatan syâmilatan ilâ ḫadlrati ḫabîbinâ wa syafî‘nâ wa qurrati a‘yuninâ sayyidinâ wa maulana Muḫammadin shallallâhu ‘alaihi wa sallamâ, wa ilâ jamî‘i ikhwânihi minal-anbiyâ’i wal mursalîna wal-auliyâ’i wasy-syuhadâ’i wash-shaliḫina wash-shaḫâbati wat-tâbi‘înâ wal-‘ulamâ’il-‘âmilîna wal-mushannifînal-mukhlashîna wa jamî‘il-mujâhidînâ fî sabîlillâhi rabbil-‘âlamîna wal-malâ’ikatil-muqarrabîna, khusûshan ilâ sayyidinâsy-Syaikhi Abdil Qâdir al-Jîlâni, tsumma ilâ arwâhi jami‘i ahlil-qubûri minal-muslimînâ wal-muslimâti wal-mu’minînâ wal-mu’minâti min masyâriqil-ardli wa maghâribihâ barrihâ wa baḫrihâ khusushan ilâ âbâ’inâ wa ummahâtinâ wa ajdâdinâ wa jaddâtinâ, wa nakhushshu khusûshan ilâ man ijtama‘nâ hahunâ bisababihi wa liajlihi.',
    translation:
      'Ya Allah, terimalah dan sampaikanlah pahala ayat-ayat Quranul ‘adhim yang telah kami baca, tahlil kami, tasbih dan istighfar kami, dan bacaan shalawat kami kepada penghulu kami Nabi Muhammad dan kepada keluarganya. Sebagai hadiah yang bisa sampai, rahmat yang turun, dan berkah yang cukup kepada kekasih kami, penolong dan buah mata kami, penghulu dan pemimpin kami, yaitu Nabi Muhammad ﷺ, kepada semua temannya dari para Nabi dan para Utusan, kepada para wali, pahlawan yang gugur (Syuhada), orang-orang yang salih, para sahabat, dan tabi’in (para pengikutnya); kepada para ulama yang mengamalkan ilmunya, para pengarang yang ikhlas, kepada semua pejuang di jalan Allah (membela agama-Nya), Allah raja seru sekalian alam; dan kepada para Malaikat muqarrabin, terutama Syekh Abdul Qadir al-Jilani, kemudian kepada ahli kubur, muslim yang laki-laki dan yang perempuan, mukmin yang laki-laki dan yang perempuan, dari dunia timur dan barat di darat dan di laut, terutama lagi kepada bapak-bapak kami, ibu-ibu kami, nenek-nenek kami yang laki-laki dan yang perempuan, lebih terutama lagi kepada orang yang menyebabkan kami sekalian berkumpul di sini dan untuk keperluannya.',
    targetCount: 1,
  },
  {
    id: 'tahlil-27',
    section: 'tahlil',
    number: 27,
    title: 'Doa Tahlil (Ampunan & Rahmat Ahli Kubur)',
    sourceLabel: 'Doa Tahlil 03',
    arabic:
      'اَللّٰهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ، اَللّٰهُمَّ أَنْزِلِ الرَّحْمَةَ وَالْمَغْفِرَةَ عَلَى أَهْلِ الْقُبُوْرِ مِنْ أَهْلِ لَا إِلٰهَ إِلَّا اللهُ مُحَمَّدٌ رَّسُوْلُ اللهِ',
    latin:
      'Allâhummaghfirlahum warḫamhum wa ‘âfihim wa‘fu ‘anhum, allâhumma anzilir-raḫmata wal-maghfirata ‘alâ ahlil-qubûri min ahli lâ ilâha illallâhu muḫammadur-rasûlullahi',
    translation:
      'Ya Allah ampunilah mereka, kasihanilah mereka, dan maafkanlah mereka. Ya Allah turunkanlah rahmat, dan ampunan kepada ahlul kubur yang ahli mengucapkan “Laa ilaaha illaallah, Muhammadur rasulullah” (Tidak ada tuhan selain Allah, Muhammad Utusan Allah).',
    targetCount: 1,
  },
  {
    id: 'tahlil-28',
    section: 'tahlil',
    number: 28,
    title: 'Doa Tahlil (Penutup & Sapu Jagat)',
    sourceLabel: 'Doa Tahlil 04 · Al-Fatihah',
    arabic:
      'رَبَّنَا أَرِنَا الْحَقَّ حَقًّا وَّارْزُقْنَا اتِّبَاعَهُ، وَأَرِنَا الْبَاطِلَ بَاطِلًا وَّارْزُقْنَا اجْتِنَابَهُ، رَبَّنَا اٰتِنَا فِي الدُّنْيَا حَسَنَةً وَّفِي الْآخِرَةِ حَسَنَةً وَّقِنَا عَذَابَ النَّارِ، سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَ وَسَلَامٌ عَلَى الْمُرْسَلِيْنَ وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَلَمِيْنَ، اَلْفَاتِحَة',
    latin:
      'Rabbanâ arinâl-ḫaqqa ḫaqqan warzuqnât-tibâ‘ah, wa arinâl-bâthila bâthilan warzuqnâj tinâbah. Rabbanâ âtinâ fid-dunyâ ḫasanatan wa fil-âkhirati ḫasanatan wa qinâ ‘adzaban-nâr. Subḫâna rabbika rabbil-‘izzati ‘ammâ yashifun, wa salamun ‘alal-mursalîn, wal-ḫamdulillâhi rabbil-‘âlamîn. Al-fâtiḫah..',
    translation:
      'Tuhan kami, tunjukkanlah kami kebenaran dengan jelas, jadikanlah kami pengikutnya, tunjukkanlah kami perkara batil dengan jelas, dan jadikanlah kami menjauhinya. Tuhan kami, berikanlah kami kebaikan di dunia dan kebaikan di akhirat, dan jagalah kami dari siksa api neraka. Maha Suci Tuhanku, Tuhan yang bersih dari sifat yang diberikan oleh orang-orang kafir, semoga keselamatan tetap melimpah kepada para Utusan-Nya dan segala puji bagi Allah Tuhan seru sekalian alam. Al-Fatihah.',
    targetCount: 1,
  },
];

export const QUNUT_ITEMS: PrayerItem[] = [
  {
    id: 'qunut-1',
    section: 'qunut',
    number: 1,
    title: 'Doa Qunut',
    sourceLabel: 'Qunut Subuh / Witir · 1×',
    arabic:
      'اَللَّهُمَّ اهْدِنِيْ فِيْمَنْ هَدَيْتَ وَعَافِنِيْ فِيْمَنْ عَافَيْتَ وَتَوَلَّنِيْ فِيْمَنْ تَوَلَّيْتَ وَبَارِكْ لِيْ فِيْمَا أَعْطَيْتَ وَقِنِيْ شَرَّ مَا قَضَيْتَ إِنَّكَ تَقْضِيْ وَلَا يُقْضَى عَلَيْكَ وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ وَلَا يَعِزُّ مَنْ عَادَيْتَ تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ فَلَكَ الْحَمْدُ عَلَى مَا قَضَيْتَ أَسْتَغْفِرُكَ وَأَتُوْبُ إِلَيْكَ وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ',
    latin:
      "Alloohummahdinii fiiman hadait, wa 'aafinii fiiman 'aafait, wa tawallanii fiiman tawallait, wa baarik lii fiimaa a'thoit, wa qinii syarro maa qodhoit, innaka taqdhii wa laa yuqdhoo 'alaik, wa innahu laa yadzillu man waalait, wa laa ya'izzu man 'aadait, tabaarokta robbanaa wa ta'aalait, falakal hamdu 'alaa maa qodhoit, astaghfiruka wa atuubu ilaik, wa shollalloohu 'alaa sayyidinaa Muhammadin-nabiyyil ummiyyi wa 'alaa aalihi wa shohbihi wa sallam.",
    translation:
      'Ya Allah, berilah aku petunjuk di antara orang-orang yang Engkau beri petunjuk, berilah aku kesehatan di antara orang-orang yang Engkau beri kesehatan, lindungilah aku di antara orang-orang yang Engkau lindungi, berkahilah aku dalam apa yang telah Engkau berikan, dan peliharalah aku dari keburukan apa yang telah Engkau tetapkan. Sesungguhnya Engkaulah yang menetapkan dan tidak ada yang dapat menetapkan atas-Mu. Sesungguhnya tidak akan hina orang yang Engkau pimpin, dan tidak akan mulia orang yang Engkau musuhi. Maha Berkah Engkau wahai Tuhan kami dan Maha Tinggi Engkau. Maka bagi-Mu segala puji atas apa yang telah Engkau tetapkan, aku memohon ampun kepada-Mu dan bertaubat kepada-Mu. Semoga Allah mencurahkan rahmat dan salam kepada junjungan kami Nabi Muhammad, nabi yang ummi, beserta keluarga dan para sahabatnya.',
    targetCount: 1,
  },
];

export const ALL_PRAYERS: PrayerItem[] = [
  ...WIRID_ITEMS,
  ...DOA_ITEMS,
  ...QUNUT_ITEMS,
  ...TAHLIL_ITEMS,
];

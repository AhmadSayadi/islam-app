import type { PrayerItem } from './prayers';
import { TAHLIL_ITEMS } from './prayers';

function sharedFromNu(
  nuIndex: number,
  number: number,
  id: string,
  overrides?: Partial<PrayerItem>,
): PrayerItem {
  const base = TAHLIL_ITEMS[nuIndex];
  return {
    ...base,
    id,
    number,
    ...overrides,
  };
}

const TAHLIL_TAKBIR_TAHMID: Omit<PrayerItem, 'id' | 'number'> = {
  section: 'tahlil',
  title: 'Tahlil, Takbir & Tahmid',
  sourceLabel: 'Bacaan Antara Surat · 1×',
  arabic: 'لَا إِلٰهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ وَلِلّٰهِ الْحَمْدُ',
  latin: 'Lâ ilâha illallâhu wallâhu akbar wa lillâhil-ḫamd.',
  translation:
    'Tiada tuhan selain Allah, Allah Maha Besar, dan segala puji bagi Allah.',
  targetCount: 1,
};

export const TAHLIL_MADURA_ITEMS: PrayerItem[] = [
  {
    id: 'tahlil-madura-1',
    section: 'tahlil',
    number: 1,
    title: 'Tawasul Nabi Muhammad ﷺ & Para Anbiya',
    sourceLabel: 'Tawasul 01 · Al-Fatihah',
    arabic:
      'اَلْفَاتِحَةُ إِلَى حَضْرَةِ النَّبِيِّ الْمُصْطَفَى مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَكَآفَّةِ الْأَنْبِيَآءِ وَالْأَوْلِيَآءِ وَالْعُلَمَآءِ وَالْفُقَهَآءِ وَالشُّهَدَآءِ وَالصَّالِحِيْنَ وَالْعَابِدِيْنَ أَيْنَمَا كَانُوْا مِنْ مَشَارِقِ الْأَرْضِ إِلَى مَغَارِبِهَا وَعَنْ يَمِيْنِهَا إِلَى شِمَالِهَا شَيْئٌ لِلّٰهِ لَهُمُ الْفَاتِحَةُ',
    latin:
      'Al-fâtiḫatu ilâ ḫadlratin-nabiyyil-musthafâ Muḫammadin shallallâhu ‘alaihi wa sallama wa kâffatil-anbiyâ’i wal-auliyâ’i wal-‘ulamâ’i wal-fuqahâ’i wasy-syuhadâ’i wash-shâliḫîna wal-‘âbidîna ainamâ kânû min masyâriqil-ardli ilâ maghâribihâ wa ‘an yamînihâ ilâ syimâlihâ syai’un lillâhi lahumul-fâtiḫah.',
    translation:
      'Bacaan Al-Fatihah ditujukan kepada Nabi Muhammad ﷺ, serta segenap para nabi, wali, ulama, ahli fikih, syuhada, orang-orang saleh, dan ahli ibadah di mana pun mereka berada dari timur bumi hingga baratnya dan dari sisi kanannya hingga kirinya. Segala sesuatu karena Allah, untuk mereka Al-Fatihah.',
    targetCount: 1,
  },
  {
    id: 'tahlil-madura-2',
    section: 'tahlil',
    number: 2,
    title: 'Tawasul Khususan Sahabat, Auliya & Masyayikh',
    sourceLabel: 'Tawasul 02 · Al-Fatihah',
    arabic:
      'ثُمَّ الْفَاتِحَةُ خُصُوْصًا إِلَى رُوْحِ سَيِّدِنَا أَبِيْ بَكْرٍ الصِّدِّيْقِ وَسَيِّدِنَا عُمَرَ وَسَيِّدِنَا عُثْمَانَ وَسَيِّدِنَا عَلِيٍّ وَسَيِّدَتِنَا فَاطِمَةَ بِنْتِ سَيِّدِنَا رَسُوْلِ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَالشَّيْخِ سُلْطَانِ الْأَوْلِيَآءِ الشَّيْخِ عَبْدِ الْقَادِرِ الْجَيْلَانِيْ وَإِلَى رُوْحِ إِمَامِ الْغَزَالِيْ وَإِلَى رُوْحِ بُوْجُوْءْ تَكْرِيْنِهْ، كِيَاهِيْ مَحْفُوْظْ زِيَادِيْ، كِيَاهِيْ حَاجْ فَخْرِيْ، يَاهِيْ حَاجَة سِتِّيْ رُقَيَّةَ، كِيَاهِيْ أَحْمَدْ جَزُوْلِيْ، كِيَاهِيْ حَسَنْ بَيْسُوْنِيْ، الشَّيْخِ عَبْدِ الْجَلِيْلِ، الشَّيْخِ عَبْدِ الْكَرِيْمِ وَأُصُوْلِهِمْ وَفُرُوْعِهِمْ وَأَزْوَاجِهِمْ وَذُرِّيَّاتِهِمْ وَأَهْلِ بَيْتِهِمْ وَأَقْرِبَآئِهِمْ وَأَحِبَّآئِهِمْ وَتَلَامِذِهِمْ وَشُيُوْخِهِمْ وَأُسْتَاذِهِمْ قَدَّسَ اللهُ وَنَوَّرَ ضَرِيْحَهُمْ شَيْئٌ لِلّٰهِ لَهُمُ الْفَاتِحَةُ',
    latin:
      'Tsummal-fâtiḫatu khushûshan ilâ rûḫi sayyidinâ Abî Bakrinish-Shiddîq wa sayyidinâ ‘Umar wa sayyidinâ ‘Utsmân wa sayyidinâ ‘Alî wa sayyidatinâ Fâthimata binti sayyidinâ Rasûlillâhi shallallâhu ‘alaihi wa sallam, wasy-syaikhi sulthânil-auliyâ’isy-Syaikh ‘Abdil Qâdiril-Jailânî, wa ilâ rûḫi Imâmil-Ghazâlî, wa ilâ rûḫi Bûjû’ Takrîneh, Kiyâhî Maḫfûzh Ziyâdî, Kiyâhî Ḫâj Fakhrî, Yâhî Ḫâjah Sittî Ruqayyah, Kiyâhî Aḫmad Jazûlî, Kiyâhî Ḫasan Baisûnî, asy-Syaikh ‘Abdil Jalîl, asy-Syaikh ‘Abdil Karîm, wa ushûlihim wa furû‘ihim wa azwâjihim wa dzurriyyâtihim wa ahli baitihim wa aqribâ’ihim wa aḫibbâ’ihim wa talâmidzihim wa syuyûkhihim wa ustâdzihim qaddasallâhu wa nawwara dlarîḫahum syai’un lillâhi lahumul-fâtiḫah.',
    translation:
      'Kemudian Al-Fatihah dikhususkan kepada ruh Sayyidina Abu Bakar ash-Shiddiq, Umar, Utsman, Ali, Sayyidah Fatimah binti Rasulullah ﷺ, Syekh Abdul Qadir al-Jailani, Imam al-Ghazali, serta Bujuk Takrine, Kiai Mahfudz Ziyadi, Kiai Haji Fakhri, Nyai Hajah Siti Ruqayyah, Kiai Ahmad Jazuli, Kiai Hasan Baisuni, Syekh Abdul Jalil, Syekh Abdul Karim beserta leluhur, keturunan, keluarga, kerabat, murid, dan guru mereka. Semoga Allah menyucikan dan menerangi makam mereka. Al-Fatihah.',
    targetCount: 1,
  },
  {
    id: 'tahlil-madura-3',
    section: 'tahlil',
    number: 3,
    title: 'Tawasul Almarhum & Seluruh Ahli Kubur',
    sourceLabel: 'Tawasul 03 · Al-Fatihah',
    arabic:
      'ثُمَّ الْفَاتِحَةُ إِلَى الْمَرْحُوْمِ / الْمَرْحُوْمَةِ ( ......... ) وَإِلَى أَرْوَاحِ آبَآئِنَا وَأُمَّهَاتِنَا وَأَجْدَادِنَا وَجَدَّاتِنَا وَشَيْخِنَا وَأُسْتَاذِنَا وَأَوْلَادِنَا وَأَزْوَاجِنَا وَذُرِّيَّاتِنَا وَأَهْلِ بَيْتِنَا وَأَقْرِبَآئِنَا وَأَحِبَّآئِنَا وَتَلَامِذَتِنَا وَلِجَمِيْعِ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ صَغِيْرًا وَكَبِيْرًا ذَكَرًا وَأُنْثَى أَيْنَمَا كَانُوْا مِنْ مَشَارِقِ الْأَرْضِ إِلَى مَغَارِبِهَا وَعَنْ يَمِيْنِهَا إِلَى شِمَالِهَا شَيْئٌ لِلّٰهِ لَهُمُ الْفَاتِحَةُ',
    latin:
      'Tsummal-fâtiḫatu ilal-marḫûm / al-marḫûmah (...), wa ilâ arwâḫi âbâ’inâ wa ummahâtinâ wa ajdâdinâ wa jaddâtinâ wa syaikhinâ wa ustâdzinâ wa aulâdinâ wa azwâjinâ wa dzurriyyâtinâ wa ahli baitinâ wa aqribâ’inâ wa aḫibbâ’inâ wa talâmidzatinâ wa lijamî‘il-muslimîna wal-muslimâti wal-mu’minîna wal-mu’minâti shaghîran wa kabîran dzakaran wa untsâ ainamâ kânû min masyâriqil-ardli ilâ maghâribihâ wa ‘an yamînihâ ilâ syimâlihâ syai’un lillâhi lahumul-fâtiḫah.',
    translation:
      'Kemudian Al-Fatihah ditujukan kepada almarhum/almarhumah (...), serta ruh bapak, ibu, kakek, nenek, guru, anak, pasangan, keturunan, keluarga, kerabat, murid kami, dan seluruh kaum muslimin-muslimat mukminin-mukminat baik kecil maupun besar, laki-laki maupun perempuan di mana pun berada dari timur hingga barat bumi. Al-Fatihah.',
    targetCount: 1,
  },
  {
    id: 'tahlil-madura-4',
    section: 'tahlil',
    number: 4,
    title: 'Tawasul Keselamatan & Hajat Hadirin',
    sourceLabel: 'Tawasul 04 · Al-Fatihah',
    arabic:
      'ثُمَّ الْفَاتِحَةُ لِسَلَامَتِنَا وَسَلَامَةِ جَمِيْعِ الْحَاضِرِيْنَ وَعَافِيَتِنَا وَعَافِيَتِهِمْ وَصِحَّتِنَا وَصِحَّتِهِمْ وَقُوَّةِ إِيْمَانِنَا وَقُوَّةِ إِيْمَانِهِمْ وَقَضَآءِ حَاجَاتِنَا وَقَضَآءِ حَاجَاتِهِمْ بِأَسْرَارِ الْفَاتِحَةِ',
    latin:
      'Tsummal-fâtiḫatu lisalâmatinâ wa salâmati jamî‘il-ḫâdlirîna wa ‘âfiyatinâ wa ‘âfiyatihim wa shiḫḫatinâ wa shiḫḫatihim wa quwwati îmâninâ wa quwwati îmânihim wa qadlâ’i ḫâjâtinâ wa qadlâ’i ḫâjâtihim bi’asrâril-fâtiḫah.',
    translation:
      'Kemudian Al-Fatihah untuk keselamatan kami dan seluruh hadirin, kesejahteraan kami dan mereka, kesehatan kami dan mereka, kekuatan iman kami dan mereka, serta terkabulnya hajat-hajat kami dan mereka dengan rahasia surat Al-Fatihah.',
    targetCount: 1,
  },
  sharedFromNu(4, 5, 'tahlil-madura-5'),
  {
    id: 'tahlil-madura-6',
    number: 6,
    ...TAHLIL_TAKBIR_TAHMID,
  },
  sharedFromNu(6, 7, 'tahlil-madura-7'),
  {
    id: 'tahlil-madura-8',
    number: 8,
    ...TAHLIL_TAKBIR_TAHMID,
  },
  sharedFromNu(8, 9, 'tahlil-madura-9'),
  {
    id: 'tahlil-madura-10',
    number: 10,
    ...TAHLIL_TAKBIR_TAHMID,
  },
  sharedFromNu(10, 11, 'tahlil-madura-11'),
  {
    id: 'tahlil-madura-12',
    number: 12,
    ...TAHLIL_TAKBIR_TAHMID,
  },
  sharedFromNu(11, 13, 'tahlil-madura-13'),
  sharedFromNu(12, 14, 'tahlil-madura-14'),
  sharedFromNu(13, 15, 'tahlil-madura-15'),
  {
    id: 'tahlil-madura-16',
    section: 'tahlil',
    number: 16,
    title: 'Akhir Surat Al-Baqarah (Ayat 284–286)',
    sourceLabel: 'QS. Al-Baqarah: 284–286 · Dibaca 1×',
    arabic:
      'لِلّٰهِ مَا فِي السَّمٰوَاتِ وَمَا فِي الْأَرْضِ وَإِنْ تُبْدُوْا مَا فِيْ أَنْفُسِكُمْ أَوْ تُخْفُوْهُ يُحَاسِبْكُمْ بِهِ اللهُ فَيَغْفِرُ لِمَنْ يَشَآءُ وَيُعَذِّبُ مَنْ يَشَآءُ وَاللهُ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ. آمَنَ الرَّسُوْلُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُوْنَ كُلٌّ آمَنَ بِاللهِ وَمَلَآئِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ وَقَالُوْا سَمِعْنَا وَأَطَعْنَا غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيْرُ. لَا يُكَلِّفُ اللهُ نَفْسًا إِلَّا وُسْعَهَا لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِيْنَا أَوْ أَخْطَأْنَا رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِيْنَ مِنْ قَبْلِنَا رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ.',
    latin:
      'Lillâhi mâ fis-samâwâti wa mâ fil-ardl, wa in tubdû mâ fî anfusikum au tukhfûhu yuḫâsibkum bihillâhu fayaghfiru liman yasyâ’u wa yu‘adzdzibu man yasyâ’u wallâhu ‘alâ kulli syai’in qadîr. Âmanar-rasûlu bimâ unzila ilaihi mir rabbihî wal-mu’minûn, kullun âmana billâhi wa malâ’ikatihî wa kutubihî wa rusulih, lâ nufarriqu baina aḫadim mir rusulih, wa qâlû sami‘nâ wa atha‘nâ ghufrânaka rabbanâ wa ilaikal-mashîr. Lâ yukallifullâhu nafsan illâ wus‘ahâ, lahâ mâ kasabat wa ‘alaihâ maktasabat, rabbanâ lâ tu’âkhidznâ in nasînâ au akhtha’nâ, rabbanâ wa lâ taḫmil ‘alainâ ishran kamâ ḫamaltahû ‘alalladzîna min qablinâ, rabbanâ wa lâ tuḫammilnâ mâ lâ thâqata lanâ bih.',
    translation:
      'Milik Allah-lah apa yang ada di langit dan di bumi. Jika kamu menyatakan atau menyembunyikan isi hatimu, Allah memperhitungkannya, lalu mengampuni siapa yang Dia kehendaki dan menyiksa siapa yang Dia kehendaki. Rasul beriman kepada apa yang diturunkan kepadanya dari Tuhannya, demikian pula orang-orang beriman. Mereka berkata: “Kami dengar dan kami taat, ampunilah kami ya Tuhan kami.” Allah tidak membebani seseorang melainkan sesuai kesanggupannya. Ya Tuhan kami, janganlah Engkau hukum kami jika kami lupa atau bersalah, janganlah Engkau bebani kami beban yang berat sebagaimana Engkau bebankan kepada orang-orang sebelum kami, dan janganlah Engkau pikulkan kepada kami apa yang tak sanggup kami memikulnya.',
    targetCount: 1,
  },
  {
    id: 'tahlil-madura-17',
    section: 'tahlil',
    number: 17,
    title: 'Mohon Maaf, Ampunan & Rahmat',
    sourceLabel: 'Dibaca 7×',
    arabic: 'وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا',
    arabicNote: '٧×',
    latin: 'Wa‘fu ‘annâ waghfir lanâ warḫamnâ (7×)',
    translation: 'Maafkanlah kami, ampunilah kami, dan rahmatilah kami.',
    targetCount: 7,
  },
  {
    id: 'tahlil-madura-18',
    section: 'tahlil',
    number: 18,
    title: 'Penutup Akhir Surat Al-Baqarah',
    sourceLabel: 'Dibaca 1×',
    arabic:
      'أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِيْنَ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِيْنَ',
    latin:
      'Anta maulânâ fanshurnâ ‘alal-qaumil-kâfirîna biraḫmatika yâ arḫamar-râḫimîn.',
    translation:
      'Engkaulah penolong kami, maka tolonglah kami menghadapi kaum yang kafir, dengan rahmat-Mu wahai Dzat Yang Maha Penyayang di antara para penyayang.',
    targetCount: 1,
  },
  {
    id: 'tahlil-madura-19',
    section: 'tahlil',
    number: 19,
    title: 'Irhamna Ya Arhamar Rahimin',
    sourceLabel: 'Dibaca 7×',
    arabic: 'اِرْحَمْنَا يَا أَرْحَمَ الرَّاحِمِيْنَ',
    arabicNote: '٧×',
    latin: 'Irḫamnâ yâ arḫamar-râḫimîn (7×)',
    translation:
      'Rahmatilah kami wahai Dzat Yang Maha Penyayang di antara para penyayang.',
    targetCount: 7,
  },
  {
    id: 'tahlil-madura-20',
    section: 'tahlil',
    number: 20,
    title: 'Doa Dijauhkan dari Keburukan',
    sourceLabel: 'Dibaca 3×',
    arabic:
      'اَللّٰهُمَّ اصْرِفْ عَنَّا السُّوْءَ بِمَا شِئْتَ وَكَيْفَ شِئْتَ إِنَّكَ عَلَى مَا تَشَآءُ قَدِيْرٌ',
    arabicNote: '٣×',
    latin:
      'Allâhummashrif ‘annas-sû’a bimâ syi’ta wa kaifa syi’ta innaka ‘alâ mâ tasyâ’u qadîr (3×)',
    translation:
      'Ya Allah, palingkanlah dari kami segala keburukan dengan apa pun yang Engkau kehendaki dan bagaimana pun Engkau kehendaki. Sesungguhnya Engkau Maha Kuasa atas segala sesuatu yang Engkau kehendaki.',
    targetCount: 3,
  },
  {
    id: 'tahlil-madura-21',
    section: 'tahlil',
    number: 21,
    title: 'Pujian Penolong & Hauqalah',
    sourceLabel: 'Dibaca 1×',
    arabic:
      'يَا نِعْمَ الْمَوْلَى وَيَا نِعْمَ النَّصِيْرُ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيْرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ',
    latin:
      'Yâ ni‘mal-maulâ wa yâ ni‘man-nashîr, ghufrânaka rabbanâ wa ilaikal-mashîr, wa lâ ḫaula wa lâ quwwata illâ billâhil-‘aliyyil-‘azhîm.',
    translation:
      'Wahai sebaik-baik Pelindung dan sebaik-baik Penolong, ampunan-Mu yang kami harapkan wahai Tuhan kami dan hanya kepada-Mu tempat kembali. Tiada daya dan upaya melainkan dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung.',
    targetCount: 1,
  },
  {
    id: 'tahlil-madura-22',
    section: 'tahlil',
    number: 22,
    title: 'Istighfar',
    sourceLabel: 'Dibaca 11×',
    arabic: 'أَسْتَغْفِرُ اللهَ الْعَظِيْمَ',
    arabicNote: '١١×',
    latin: 'Astaghfirullâhal-‘azhîm (11×)',
    translation: 'Aku memohon ampun kepada Allah Yang Maha Agung.',
    targetCount: 11,
  },
  {
    id: 'tahlil-madura-23',
    section: 'tahlil',
    number: 23,
    title: 'Istighfar Taubat & Afdhaludz-Dzikri',
    sourceLabel: 'Dibaca 1×',
    arabic:
      'أَسْتَغْفِرُ اللهَ الْعَظِيْمَ مِنْ كُلِّ ذَنْبٍ عَظِيْمٍ وَأَتُوْبُ إِلَيْهِ. أَفْضَلُ الذِّكْرِ فَاعْلَمْ أَنَّهُ قَوْلُ لَا إِلٰهَ إِلَّا اللهُ قَبْلَ كُلِّ شَيْءٍ، لَا إِلٰهَ إِلَّا اللهُ بَعْدَ كُلِّ شَيْءٍ، لَا إِلٰهَ إِلَّا اللهُ يَبْقَى رَبُّنَا وَيَفْنَى كُلُّ شَيْءٍ',
    latin:
      'Astaghfirullâhal-‘azhîm min kulli dzambin ‘azhîmin wa atûbu ilaih. Afdlaludz-dzikri fa‘lam annahû qaulu lâ ilâha illallâhu qabla kulli syai’in, lâ ilâha illallâhu ba‘da kulli syai’in, lâ ilâha illallâhu yabqâ rabbunâ wa yafnâ kullu syai’in.',
    translation:
      'Aku memohon ampun kepada Allah Yang Maha Agung dari segala dosa besar dan aku bertaubat kepada-Nya. Ketahuilah bahwa dzikir paling utama adalah ucapan Lâ ilâha illallâh sebelum segala sesuatu, Lâ ilâha illallâh sesudah segala sesuatu, dan Lâ ilâha illallâh Tuhan kita kekal sementara segala sesuatu akan sirna.',
    targetCount: 1,
  },
  {
    id: 'tahlil-madura-24',
    section: 'tahlil',
    number: 24,
    title: 'Dzikir Tahlil',
    sourceLabel: 'Dibaca 33×',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ',
    arabicNote: '٣٣×',
    latin: 'Lâ ilâha illallâh (33×)',
    translation: 'Tiada Tuhan selain Allah.',
    targetCount: 33,
  },
  {
    id: 'tahlil-madura-25',
    section: 'tahlil',
    number: 25,
    title: 'Kalimat Syahadat',
    sourceLabel: 'Dibaca 1×',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ مُحَمَّدٌ رَسُوْلُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ',
    latin: 'Lâ ilâha illallâhu Muḫammadur rasûlullâhi shallallâhu ‘alaihi wa sallam.',
    translation:
      'Tiada Tuhan selain Allah, Nabi Muhammad adalah utusan Allah, semoga rahmat dan salam tercurah kepadanya.',
    targetCount: 1,
  },
  {
    id: 'tahlil-madura-26',
    section: 'tahlil',
    number: 26,
    title: 'Tahlil Ganda',
    sourceLabel: 'Dibaca 2×',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ لَا إِلٰهَ إِلَّا اللهُ',
    arabicNote: '٢×',
    latin: 'Lâ ilâha illallâhu lâ ilâha illallâh (2×)',
    translation: 'Tiada Tuhan selain Allah, tiada Tuhan selain Allah.',
    targetCount: 2,
  },
  {
    id: 'tahlil-madura-27',
    section: 'tahlil',
    number: 27,
    title: 'Muhammad Rasulullah & Habibullah',
    sourceLabel: 'Masing-masing 1×',
    arabic:
      'لَا إِلٰهَ إِلَّا اللهُ مُحَمَّدٌ رَسُوْلُ اللهِ ۝ لَا إِلٰهَ إِلَّا اللهُ مُحَمَّدٌ حَبِيْبُ اللهِ',
    latin:
      'Lâ ilâha illallâhu Muḫammadur rasûlullâh. Lâ ilâha illallâhu Muḫammadun ḫabîbullâh.',
    translation:
      'Tiada Tuhan selain Allah, Muhammad utusan Allah. Tiada Tuhan selain Allah, Muhammad kekasih Allah.',
    targetCount: 1,
  },
  {
    id: 'tahlil-madura-28',
    section: 'tahlil',
    number: 28,
    title: 'Shalawat Nabi',
    sourceLabel: 'Dibaca 2×',
    arabic: 'اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ اَللّٰهُمَّ صَلِّ عَلَيْهِ وَسَلِّمْ',
    arabicNote: '٢×',
    latin: 'Allâhumma shalli ‘alâ Muḫammadin Allâhumma shalli ‘alaihi wa sallim (2×)',
    translation:
      'Ya Allah, limpahkanlah rahmat atas Nabi Muhammad. Ya Allah, limpahkanlah rahmat dan salam atas beliau.',
    targetCount: 2,
  },
  {
    id: 'tahlil-madura-29',
    section: 'tahlil',
    number: 29,
    title: 'Shalawat Ya Rabbi Shalli',
    sourceLabel: 'Dibaca 1×',
    arabic: 'اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ يَا رَبِّ صَلِّ عَلَيْهِ وَسَلِّمْ',
    latin: 'Allâhumma shalli ‘alâ Muḫammadin yâ rabbi shalli ‘alaihi wa sallim.',
    translation:
      'Ya Allah, limpahkanlah rahmat atas Nabi Muhammad. Wahai Tuhanku, limpahkanlah rahmat dan salam atas beliau.',
    targetCount: 1,
  },
  {
    id: 'tahlil-madura-30',
    section: 'tahlil',
    number: 30,
    title: 'Tasbih',
    sourceLabel: 'Dibaca 7×',
    arabic: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ سُبْحَانَ اللهِ الْعَظِيْمِ',
    arabicNote: '٧×',
    latin: 'Subḫânallâhi wa biḫamdihî subḫânallâhil-‘azhîm (7×)',
    translation:
      'Maha Suci Allah dan segala puji bagi-Nya, Maha Suci Allah Yang Maha Agung.',
    targetCount: 7,
  },
  {
    id: 'tahlil-madura-31',
    section: 'tahlil',
    number: 31,
    title: 'Shalawat Penutup Dzikir & Al-Fatihah',
    sourceLabel: 'Dibaca 1× Rangkaian',
    arabic:
      'اَللّٰهُمَّ صَلِّ عَلَى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ. اَللّٰهُمَّ صَلِّ عَلَى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَبَارِكْ وَسَلِّمْ. اَللّٰهُمَّ صَلِّ عَلَى حَبِيْبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَبَارِكْ وَسَلِّمْ أَجْمَعِيْنَ. رَبَّنَا تَقَبَّلْ مِنَّا بِحُرْمَةِ الْفَاتِحَةِ',
    latin:
      'Allâhumma shalli ‘alâ ḫabîbika sayyidinâ Muḫammadin wa ‘alâ âlihî wa shaḫbihî wa sallim. Allâhumma shalli ‘alâ ḫabîbika sayyidinâ Muḫammadin wa ‘alâ âlihî wa shaḫbihî wa bârik wa sallim. Allâhumma shalli ‘alâ ḫabîbika sayyidinâ Muḫammadin wa ‘alâ âlihî wa shaḫbihî wa bârik wa sallim ajma‘în. Rabbanâ taqabbal minnâ biḫurmatil-fâtiḫah.',
    translation:
      'Ya Allah, limpahkanlah rahmat, berkah, dan keselamatan kepada kekasih-Mu junjungan kami Nabi Muhammad beserta seluruh keluarga dan para sahabatnya. Wahai Tuhan kami, terimalah amalan kami berkat kemuliaan surat Al-Fatihah.',
    targetCount: 1,
  },
  {
    id: 'tahlil-madura-32',
    section: 'tahlil',
    number: 32,
    title: 'Doa Tahlil Madura (Pembuka & Pengiriman Pahala)',
    sourceLabel: 'Doa Tahlil 01 · Pembuka & Munjiyat',
    arabic:
      'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ وَالصَّلَاةُ وَالسَّلَامُ عَلَى أَشْرَفِ الْأَنْبِيَآءِ وَالْمُرْسَلِيْنَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِيْنَ، اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِيْنَا بِهَا مِنْ جَمِيْعِ الْأَهْوَالِ وَالْآفَاتِ وَتَقْضِيْ لَنَا بِهَا جَمِيْعَ الْحَاجَاتِ وَتُطَهِّرُنَا بِهَا مِنْ جَمِيْعِ السَّيِّئَاتِ وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيْعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ، اَللّٰهُمَّ أَوْصِلْ ثَوَابَ مَا قَرَأْنَاهُ مِنَ الْقُرْآنِ الْعَظِيْمِ وَمَا سَبَّحْنَا وَمَا هَلَّلْنَا وَمَا صَلَّيْنَا وَمَا اسْتَغْفَرْنَا وَمَا تَصَدَّقْنَا هَدِيَّةً وَاصِلَةً وَرَحْمَةً نَازِلَةً وَبَرَكَةً شَامِلَةً إِلَى حَضْرَةِ النَّبِيِّ الْمُصْطَفَى مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ زِيَادَةً فِيْ شَرَفِهِ وَكَرَمِهِ',
    latin:
      'Al-ḫamdulillâhi rabbil-‘âlamîna wash-shalâtu was-salâmu ‘alâ asyrafil-anbiyâ’i wal-mursalîna sayyidinâ Muḫammadin wa ‘alâ âlihî wa shaḫbihî ajma‘în. Allâhumma shalli ‘alâ sayyidinâ Muḫammadin shalâtan tunjînâ bihâ min jamî‘il-ahwâli wal-âfât, wa taqdlî lanâ bihâ jamî‘al-ḫâjât, wa tuthahhirunâ bihâ min jamî‘is-sayyi’ât, wa tarfa‘unâ bihâ ‘indaka a‘lad-darajât, wa tuballighunâ bihâ aqshal-ghâyâti min jamî‘il-khairâti fil-ḫayâti wa ba‘dal-mamât. Allâhumma aushil tsawâba mâ qara’nâhu minal-qur’ânil-‘azhîm wa mâ sabbaḫnâ wa mâ hallalnâ wa mâ shallainâ wa mastaghfarnâ wa mâ tashaddaqnâ hadiyyatan wâshilatan wa raḫmatan nâzilatan wa barakatan syâmilatan ilâ ḫadlratin-nabiyyil-musthafâ Muḫammadin shallallâhu ‘alaihi wa sallama ziyâdatan fî syarafihî wa karamih.',
    translation:
      'Segala puji bagi Allah Tuhan semesta alam, shalawat dan salam tercurah kepada semulia-mulia nabi dan rasul junjungan kami Nabi Muhammad beserta keluarga dan sahabatnya. Ya Allah, limpahkanlah shalawat atas Nabi Muhammad yang dengannya Engkau selamatkan kami dari segala ketakutan dan bencana, Engkau penuhi hajat kami, Engkau sucikan kami dari segala keburukan, Engkau angkat derajat kami, dan Engkau sampaikan kami pada puncak segala kebaikan di dunia dan setelah mati. Ya Allah, sampaikanlah pahala bacaan Al-Qur’an, tasbih, tahlil, shalawat, istighfar, dan sedekah kami sebagai hadiah yang sampai, rahmat yang turun, dan berkah yang meliputi kepada junjungan kami Nabi Muhammad ﷺ sebagai tambahan kemuliaan beliau.',
    targetCount: 1,
  },
  {
    id: 'tahlil-madura-33',
    section: 'tahlil',
    number: 33,
    title: 'Doa Tahlil Madura (Doa Arwah & Ampunan)',
    sourceLabel: 'Doa Tahlil 02 · Ampunan & Kubur',
    arabic:
      'وَإِلَى جَمِيْعِ إِخْوَانِهِ مِنَ الْأَنْبِيَآءِ وَالْمُرْسَلِيْنَ وَالصَّحَابَةِ وَالتَّابِعِيْنَ وَالْعُلَمَآءِ وَالشُّهَدَآءِ وَالصَّالِحِيْنَ وَالْمَلَآئِكَةِ الْمُقَرَّبِيْنَ وَإِلَى أَرْوَاحِ جَمِيْعِ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَخُصُوْصًا لِمَنْ خَصَصْنَا وَمَنْ قَصَدْنَا إِنَّكَ تَعْلَمُ بِأَسْمَآئِهِمْ ( وَخُصُوْصًا إِلَى رُوْحِ .... ) اَللّٰهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ وَأَدْخِلْهُمُ الْجَنَّةَ مَعَ الْأَبْرَارِ يَا عَزِيْزُ يَا غَفَّارُ يَا رَبَّ الْعَالَمِيْنَ. اَللّٰهُمَّ لَا تَحْرِمْنَا أَجْرَهُمْ وَلَا تَفْتِنَّا بَعْدَهُمْ وَشَفِّعْهُمْ فِيْنَا بِشَفَاعَةِ رَسُوْلِ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، اَللّٰهُمَّ اجْعَلْ قَبْرَهُمْ رَوْضَةً مِنْ رِيَاضِ الْجَنَّةِ وَلَا تَجْعَلْ قَبْرَهُمْ بُقْعَةً مِنْ بِقَاعِ النَّارِ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِيْنَ، اَللّٰهُمَّ إِنْ كَانُوْا مِنَ الْمُحْسِنِيْنَ فَزِدْ فِيْ إِحْسَانِهِمْ وَإِنْ كَانُوْا مِنَ الْمُسِيْئِيْنَ فَتَجَاوَزْ عَنْ سَيِّئَاتِهِمْ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِيْنَ',
    latin:
      'Wa ilâ jamî‘i ikhwânihî minal-anbiyâ’i wal-mursalîna wash-shaḫâbati wat-tâbi‘îna wal-‘ulamâ’i wasy-syuhadâ’i wash-shâliḫîna wal-malâ’ikatil-muqarrabîn, wa ilâ arwâḫi jamî‘il-muslimîna wal-muslimât, wa khushûshan liman khashashnâ wa man qashadnâ innaka ta‘lamu bi’asmâ’ihim (wa khushûshan ilâ rûḫi ...). Allâhummaghfir lahum warḫamhum wa ‘âfihim wa‘fu ‘anhum wa adkhilhumul-jannata ma‘al-abrâri yâ ‘Azîzu yâ Ghaffâru yâ Rabbal-‘âlamîn. Allâhumma lâ taḫrimnâ ajrahum wa lâ taftinnâ ba‘dahum wa syaffi‘hum fînâ bisyafâ‘ati rasûlillâhi shallallâhu ‘alaihi wa sallam. Allâhummaj‘al qabrahum raudlatan min riyâdlil-jannati wa lâ taj‘al qabrahum buq‘atan min biqâ‘in-nâri biraḫmatika yâ arḫamar-râḫimîn. Allâhumma in kânû minal-muḫsinîna fazid fî iḫsânihim wa in kânû minal-musî’îna fatajâwaz ‘an sayyi’âtihim biraḫmatika yâ arḫamar-râḫimîn.',
    translation:
      'Dan kepada seluruh saudara beliau dari para nabi, rasul, sahabat, tabi‘in, ulama, syuhada, orang-orang saleh, malaikat muqarrabin, serta arwah kaum muslimin dan muslimat, khususnya kepada siapa saja yang kami maksud dan Engkau ketahui nama-nama mereka (khususnya ruh ...). Ya Allah, ampunilah mereka, rahmatilah mereka, sejahterakan mereka, maafkan mereka, dan masukkan mereka ke surga bersama orang-orang saleh. Janganlah Engkau halangi pahala mereka bagi kami dan jangan fitnah kami sepeninggal mereka. Jadikanlah kubur mereka taman dari taman-taman surga dan jangan jadikan kubur mereka jurang dari jurang neraka. Jika mereka termasuk orang baik tambahkanlah kebaikannya, dan jika ada kesalahan ampunilah dengan rahmat-Mu.',
    targetCount: 1,
  },
  {
    id: 'tahlil-madura-34',
    section: 'tahlil',
    number: 34,
    title: 'Doa Tahlil Madura (Sapu Jagat & Penutup)',
    sourceLabel: 'Doa Tahlil 03 · Penutup',
    arabic:
      'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِيْنَ إِمَامًا. رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ. وَأَدْخِلْنَا الْجَنَّةَ مَعَ الْأَبْرَارِ يَا عَزِيْزُ يَا غَفَّارُ يَا رَبَّ الْعَالَمِيْنَ وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِيْنَ وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ. رَبَّنَا تَقَبَّلْ مِنَّا وَاسْتَجِبْ لَنَا دُعَآئَنَا بِأَسْرَارِ الْفَاتِحَةِ',
    latin:
      'Rabbanâ hab lanâ min azwâjinâ wa dzurriyyâtinâ qurrata a‘yunin waj‘alnâ lil-muttaqîna imâmâ. Rabbanâ âtinâ fid-dunyâ ḫasanatan wa fil-âkhirati ḫasanatan wa qinâ ‘adzâban-nâr. Wa adkhilnal-jannata ma‘al-abrâri yâ ‘Azîzu yâ Ghaffâru yâ Rabbal-‘âlamîn, wa shallallâhu ‘alâ sayyidinâ Muḫammadin wa ‘alâ âlihî wa shaḫbihî ajma‘în wal-ḫamdulillâhi rabbil-‘âlamîn. Rabbanâ taqabbal minnâ wastajib lanâ du‘â’anâ bi’asrâril-fâtiḫah.',
    translation:
      'Ya Tuhan kami, anugerahkanlah kepada kami pasangan dan keturunan sebagai penyejuk hati, dan jadikanlah kami pemimpin bagi orang-orang yang bertakwa. Berikanlah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari siksa api neraka. Masukkanlah kami ke dalam surga bersama orang-orang berbakti wahai Dzat Yang Maha Perkasa lagi Maha Pengampun, Tuhan semesta alam. Shalawat dan salam semoga tercurah kepada Nabi Muhammad, keluarga, dan sahabatnya, dan segala puji bagi Allah Tuhan semesta alam. Ya Tuhan kami, terimalah amal kami dan kabulkanlah doa kami dengan rahasia Al-Fatihah.',
    targetCount: 1,
  },
];

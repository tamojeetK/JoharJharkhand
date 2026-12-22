/* Everything you can edit without touching the design: places, trails, calendar, distances.

   To swap a photo, change img, alt and cr together.
   Set img and cr to null to show a labelled empty slot instead.
   made: true means the picture is a rendered view, not a photo, and the credit line says so.
   cr = [caption, photographer, licence key, file name on Wikimedia Commons]

   hi holds the Hindi wording. Anything missing there falls back to English. */

/* The scenes at the top, in playing order. Each is four files in film/: <id>.mp4, <id>.webm and the still <id>.webp for
   wide screens, and the same three ending in -tall for phones. To use real footage, replace those files and change the
   note in the bar in index.html (filmNote) and js/hi.js. Any length from about 4 seconds works.
   s is the numbered label the scene belongs to. */
export const SCENES = [['Highlands', 'पहाड़'], ['Waterfalls', 'झरने'], ['Valleys', 'घाटियाँ'], ['Saranda', 'सारंडा'], ['Forests', 'जंगल'], ['Lakes', 'झीलें']];
export const FILM = [
  { id: 'patratu', s: 2, n: 'Patratu Valley, Ramgarh', hi: 'पतरातू घाटी, रामगढ़' },
  { id: 'saranda', s: 3, n: 'Saranda forest, West Singhbhum', hi: 'सारंडा वन, पश्चिमी सिंहभूम', y: 'Land of seven hundred hills', yhi: 'सात सौ पहाड़ियों की धरती' },
  { id: 'betla', s: 4, n: 'Betla National Park, Latehar', hi: 'बेतला राष्ट्रीय उद्यान, लातेहार' },
  { id: 'dimna', s: 5, n: 'Dimna Lake, Jamshedpur', hi: 'डिमना झील, जमशेदपुर' },
  { id: 'parasnath', s: 0, n: 'Parasnath hill, Giridih', hi: 'पारसनाथ पहाड़ी, गिरिडीह' },
  { id: 'hundru', s: 1, n: 'Hundru Falls, Ranchi', hi: 'हुंडरू जलप्रपात, राँची' },
  { id: 'dassam', s: 1, n: 'Dassam Falls, Ranchi', hi: 'दशम जलप्रपात, राँची' },
];

export const PLACES = [
  {
    id: 'dassam', n: 'Dassam Falls', img: 'dassam', w: 1280, h: 960, k: ['falls'], pos: '42% 40%',
    alt: 'The Kanchi river falling over broad steps of rock at Dassam Falls, with visitors on the rocks below',
    d: 'The Kanchi river drops about 44\u00a0m over broken rock. It is roughly 40\u00a0km from Ranchi, and fullest from July to September.',
    cr: ['Dassam Falls, Ranchi district', 'Kingshuk Mondal', 'by4', 'Dassam Falls, Jharkhand, India 02.jpg'],
    hi: {
      n: 'दशम जलप्रपात', alt: 'दशम जलप्रपात पर चौड़ी चट्टानों से गिरती काँची नदी, नीचे चट्टानों पर लोग',
      d: 'काँची नदी यहाँ लगभग 44\u00a0मीटर नीचे टूटी चट्टानों पर गिरती है। यह राँची से क़रीब 40\u00a0किमी दूर है। जुलाई से सितंबर तक पानी सबसे ज़्यादा रहता है।',
      cap: 'दशम जलप्रपात, राँची ज़िला',
    },
  },
  {
    id: 'parasnath', n: 'Parasnath', img: 'parasnath', w: 1280, h: 960, k: ['hills'], pos: '50% 70%',
    alt: 'Cloud rolling over the forested slopes of Parasnath hill in the rainy season',
    d: 'Cloud drifts over these forested slopes in the rains. The top is about 1,375\u00a0m in the height data this page uses.',
    cr: ['Parasnath hill, Giridih', 'Shubham Jain', 'sa4', 'Shikharji 02.jpg'],
    hi: {
      n: 'पारसनाथ', alt: 'बरसात में पारसनाथ पहाड़ी की जंगल भरी ढलानों पर तैरते बादल',
      d: 'बरसात में इन जंगल भरी ढलानों पर बादल तैरते हैं। इस पेज के ऊँचाई के आँकड़ों में चोटी लगभग 1,375\u00a0मीटर है।',
      cap: 'पारसनाथ पहाड़ी, गिरिडीह',
    },
  },
  {
    id: 'hundru', n: 'Hundru Falls', img: 'hundru', w: 1080, h: 810, made: true, k: ['falls'], pos: '50% 50%',
    alt: 'A rendered view of Hundru Falls: white water dropping over a green, mossy rock wall, with forest along the top',
    d: 'The Subarnarekha river drops 98\u00a0m here, one of the tallest falls in Jharkhand.',
    cr: null,
    hi: {
      n: 'हुंडरू जलप्रपात', alt: 'हुंडरू जलप्रपात का कंप्यूटर से बना दृश्य: हरी काई वाली चट्टान से गिरता सफ़ेद पानी, ऊपर जंगल',
      d: 'यहाँ स्वर्णरेखा नदी 98\u00a0मीटर नीचे गिरती है। यह झारखंड के सबसे ऊँचे झरनों में है।',
      cap: 'हुंडरू जलप्रपात',
    },
  },
  {
    id: 'netarhat', n: 'Netarhat', img: 'netarhat', w: 1280, h: 720, k: ['hills'], pos: '44% 50%',
    alt: 'A painted statue of two seated figures against the setting sun at Netarhat',
    d: 'People call it the Queen of Chotanagpur. It sits at about 3,500\u00a0ft and stays cool all year. Be at Magnolia Point for sunset.',
    cr: ['Sunset at Netarhat', 'Noukayami', 'sa4', 'Sunsetttt.jpg'],
    hi: {
      n: 'नेतरहाट', alt: 'नेतरहाट में डूबते सूरज के सामने बैठी दो आकृतियों की रंगी हुई मूर्ति',
      d: 'लोग इसे छोटानागपुर की रानी कहते हैं। यह लगभग 3,500\u00a0फ़ीट की ऊँचाई पर है और साल भर ठंडा रहता है। सूर्यास्त के समय मैगनोलिया पॉइंट पर रहिए।',
      cap: 'नेतरहाट का सूर्यास्त',
    },
  },
  {
    id: 'betla', n: 'Betla', img: 'betla', w: 844, h: 606, k: ['wild'], pos: '49% 60%',
    alt: 'Two gaur, large wild oxen, in dry forest in Betla National Park',
    d: 'A national park of about 232\u00a0sq km, with elephants, sloth bears and more than 200 species of birds.',
    cr: ['Gaur in Betla National Park', 'Marian kispotta', 'sa4', 'Wild gaur.jpg'],
    hi: {
      n: 'बेतला', alt: 'बेतला राष्ट्रीय उद्यान के सूखे जंगल में दो गौर, यानी बड़े जंगली बैल',
      d: 'लगभग 232\u00a0वर्ग किमी का राष्ट्रीय उद्यान। यहाँ हाथी, भालू और पक्षियों की 200 से ज़्यादा प्रजातियाँ हैं।',
      cap: 'बेतला राष्ट्रीय उद्यान में गौर',
    },
  },
  {
    id: 'isko', n: 'Isko', img: 'isko', w: 960, h: 793, k: ['painted'],
    alt: 'Red and white leaves on a black stem, painted on a mud wall at Isko',
    d: 'Mud walls in this Hazaribagh village carry Munda Sohrai paintings. The painted rock shelter close by is a protected site.',
    cr: ['Sohrai painting at Isko village, Hazaribagh', 'Kingshuk Mondal', 'by4', 'A Munda tribesman sitting in front of wall decorated with Munda style Sohrai Painting at Isko Village, Hazaribagh.jpg'],
    hi: {
      n: 'इस्को', alt: 'इस्को की मिट्टी की दीवार पर काली डंडी और लाल-सफ़ेद पत्तियों का चित्र',
      d: 'हज़ारीबाग के इस गाँव की मिट्टी की दीवारों पर मुंडा सोहराई चित्र बने हैं। पास की चित्रित शैल गुफा एक संरक्षित स्थल है।',
      cap: 'इस्को गाँव, हज़ारीबाग में सोहराई चित्र',
    },
  },
  {
    id: 'maluti', n: 'Maluti', img: 'maluti', w: 1280, h: 857, k: ['temples'], pos: '22% 50%',
    alt: 'A cluster of small terracotta temples in Maluti village',
    d: 'This village in Dumka district once had 108 terracotta temples. 72 are still standing.',
    cr: ['Temples at Maluti, Dumka district', 'amitabho58', 'sa3', '"1. Cluster Of Temples in the village of Maluti in the Dumka district of Jharkhand.jpg'],
    hi: {
      n: 'मलूटी', alt: 'मलूटी गाँव में टेराकोटा के छोटे मंदिरों का समूह',
      d: 'दुमका ज़िले के इस गाँव में कभी टेराकोटा के 108 मंदिर थे। इनमें से 72 आज भी खड़े हैं।',
      cap: 'मलूटी के मंदिर, दुमका ज़िला',
    },
  },
  {
    id: 'patratu', n: 'Patratu', img: 'patratu', w: 1280, h: 960, k: ['hills'], pos: '40% 60%',
    alt: 'A road bending through forested hills at Patratu, with the reservoir beyond',
    d: 'The valley road folds back on itself through the forest, down towards the reservoir. It is about 40\u00a0km from Ranchi.',
    cr: ['Patratu Valley, Ramgarh district', 'TribhuwanKumar', 'sa4', 'Patratu valley.jpg'],
    hi: {
      n: 'पतरातू', alt: 'पतरातू की जंगल भरी पहाड़ियों में मुड़ती सड़क, पीछे जलाशय',
      d: 'घाटी की सड़क जंगल में बार-बार मुड़ती हुई जलाशय की ओर उतरती है। यह राँची से लगभग 40\u00a0किमी दूर है।',
      cap: 'पतरातू घाटी, रामगढ़ ज़िला',
    },
  },
  {
    id: 'dimna', n: 'Dimna Lake', img: 'dimna', w: 1080, h: 810, made: true, k: ['hills'], pos: '50% 50%',
    alt: 'A rendered view of Dimna lake under a pink evening sky, with the Dalma hills behind the still water',
    d: 'A man-made lake at the foot of the Dalma hills, 13\u00a0km from Jamshedpur. Fog settles here from November to February.',
    cr: null,
    hi: {
      n: 'डिमना झील', alt: 'साँझ के समय डिमना झील का कंप्यूटर से बना दृश्य, शांत पानी के पीछे दलमा की पहाड़ियाँ',
      d: 'दलमा की पहाड़ियों के नीचे बनाई गई झील, जमशेदपुर से 13\u00a0किमी दूर। नवंबर से फ़रवरी तक यहाँ कोहरा रहता है।',
      cap: 'डिमना झील',
    },
  },
  {
    id: 'dalma', n: 'Dalma', img: 'dalma', w: 1280, h: 848, k: ['wild', 'hills'], pos: '40% 45%',
    alt: 'An Indian giant squirrel feeding in a tree in Dalma Wildlife Sanctuary',
    d: 'An elephant sanctuary since 1975, about 30\u00a0km from Jamshedpur. Look up as well, because giant squirrels live in these trees.',
    cr: ['Indian giant squirrel in Dalma Wildlife Sanctuary', 'Joydeep 87', 'sa4', 'Time For Lunch.jpg'],
    hi: {
      n: 'दलमा', alt: 'दलमा वन्यजीव अभयारण्य के पेड़ पर खाती हुई भारतीय विशाल गिलहरी',
      d: '1975 से हाथियों का अभयारण्य, जमशेदपुर से लगभग 30\u00a0किमी दूर। ऊपर भी देखिए, इन पेड़ों पर विशाल गिलहरियाँ रहती हैं।',
      cap: 'दलमा वन्यजीव अभयारण्य में भारतीय विशाल गिलहरी',
    },
  },
];

/* The three photo windows in the opening sentence. */
export const WINDOWS = [
  ['Patratu', 'TribhuwanKumar', 'sa4', 'Patratu valley.jpg', 'पतरातू'],
  ['Dassam Falls', 'Kingshuk Mondal', 'by4', 'Dassam Falls, Jharkhand, India 02.jpg', 'दशम जलप्रपात'],
  ['painted house', 'Shreyashprashu', 'sa4', 'Sohrai wall painting jharkhand India.jpg', 'चित्रित घर'],
];

/* Map pins: [longitude, latitude, Hindi name]. See SOURCES.md for which ones are approximate. */
/* Travel passes. Each stop: [name, note, picture id from PLACES or null, words for the written side, motif, Hindi name, Hindi note, Hindi words].
   A stop with no picture shows the written side of its postcard. Give it a picture id and it turns over. */
export const TRAILS = [
  {
    n: 'The Waterfall & Valley Circuit', days: 3, hi: 'झरने और घाटी का चक्कर',
    s: [
      ['Ranchi', 'Use the city as your base.', null, 'Pack light, start early', 'flower', 'राँची', 'शहर में ठहरिए और यहीं से निकलिए।', 'सामान कम, सुबह जल्दी'],
      ['Patratu Valley', 'About 40\u00a0km from Ranchi, on a road that folds back on itself again and again.', 'patratu', '', '', 'पतरातू घाटी', 'राँची से लगभग 40\u00a0किमी, बार-बार मुड़ती सड़क पर।', ''],
      ['Hundru Falls', 'The Subarnarekha drops 98\u00a0m here.', 'hundru', '', '', 'हुंडरू जलप्रपात', 'स्वर्णरेखा नदी यहाँ 98\u00a0मीटर नीचे गिरती है।', ''],
      ['Dassam Falls', 'On the Kanchi river, and fullest from July to September.', 'dassam', '', '', 'दशम जलप्रपात', 'काँची नदी पर। जुलाई से सितंबर तक सबसे ज़्यादा पानी।', ''],
      ['Jonha Falls', 'About 40\u00a0km from Ranchi, so end here and be back in town by night.', null, 'One more, before home', 'falls', 'जोन्हा जलप्रपात', 'राँची से लगभग 40\u00a0किमी। यहाँ से रात तक शहर लौट आइए।', 'घर से पहले एक और'],
    ],
  },
  {
    n: 'Highlands, Pines & Wild Sal', days: 4, hi: 'ऊँचे पठार, चीड़ और साल के जंगल',
    s: [
      ['Netarhat', '150\u00a0km from Ranchi and about 3,500\u00a0ft up, so it stays cool all year.', null, 'Bring a shawl', 'pine', 'नेतरहाट', 'राँची से 150\u00a0किमी, लगभग 3,500\u00a0फ़ीट ऊपर, इसलिए साल भर ठंडा।', 'शॉल साथ रखिए'],
      ['Magnolia Point', 'Be here for sunset.', 'netarhat', '', '', 'मैगनोलिया पॉइंट', 'सूर्यास्त यहीं से देखिए।', ''],
      ['Lodh Falls', '60\u00a0km from Netarhat, in the forest.', null, 'You hear it first', 'falls', 'लोध जलप्रपात', 'नेतरहाट से 60\u00a0किमी, जंगल के बीच।', 'पहले आवाज़ आती है'],
      ['Betla National Park', 'About 232\u00a0sq\u00a0km of forest. Stop at Suga Bandh on the way.', 'betla', '', '', 'बेतला राष्ट्रीय उद्यान', 'लगभग 232\u00a0वर्ग\u00a0किमी का जंगल। रास्ते में सुगा बाँध पर रुकिए।', ''],
    ],
  },
  {
    n: 'The Cool Twin & Scroll Village', days: 3, hi: 'जमशेदपुर और चित्रकथाओं का गाँव',
    s: [
      ['Jamshedpur', 'The planned city built around a steelworks.', null, 'Meet me at the park', 'wheel', 'जमशेदपुर', 'इस्पात के कारख़ाने के चारों ओर बसा योजनाबद्ध शहर।', 'पार्क में मिलते हैं'],
      ['Dimna Lake', '13\u00a0km out of town, at the foot of the Dalma hills.', 'dimna', '', '', 'डिमना झील', 'शहर से 13\u00a0किमी, दलमा की पहाड़ियों के नीचे।', ''],
      ['Dalma Hills', 'A sanctuary for elephants since 1975.', 'dalma', '', '', 'दलमा की पहाड़ियाँ', '1975 से हाथियों का अभयारण्य।', ''],
      ['Ghatshila', 'A riverside town on the Subarnarekha.', null, 'Slow down here', 'river', 'घाटशिला', 'स्वर्णरेखा के किनारे बसा शहर।', 'यहाँ ज़रा ठहरिए'],
      ['Amadubi', 'The village of the Paitkar scroll painters.', null, 'Ask for the song', 'scroll', 'अमाडुबी', 'पाइटकर चित्रकथाएँ बनाने वालों का गाँव।', 'गीत भी सुनिए'],
    ],
  },
];

/* The two postcards beside the opening line: picture id and what is written on them. */
export const DAK = [['dassam', 'The Dassam cascades', 'दशम के झरने'], ['netarhat', 'Queen of Chotanagpur', 'छोटानागपुर की रानी']];

/* The year: [name, note, first month, last month, kind, Hindi name, Hindi note].
   kind 's' is a season, 'f' a festival. A run past December wraps round. */
export const YEAR = [
  ['Cool, clear days', 'Best for Ranchi, Deoghar and walking', 10, 3, 's', 'ठंडे, साफ़ दिन', 'राँची, देवघर और पैदल घूमने के लिए सबसे अच्छे'],
  ['Waterfalls at their fullest', 'Dassam and the falls around Ranchi', 7, 9, 's', 'झरनों में सबसे ज़्यादा पानी', 'दशम और राँची के आसपास के झरने'],
  ['Fog on the Dalma hills', 'Seen from Dimna lake', 11, 2, 's', 'दलमा की पहाड़ियों पर कोहरा', 'डिमना झील से दिखता है'],
  ['Sarhul', 'The festival of flowers, at the start of spring', 3, 4, 'f', 'सरहुल', 'वसंत की शुरुआत में फूलों का पर्व'],
  ['Chhau at Chaitra Parva', 'Masked dance in Seraikela', 3, 4, 'f', 'चैत्र पर्व का छऊ', 'सरायकेला में मुखौटों का नृत्य'],
  ['Shravani Mela', 'A month of pilgrims at Baidyanath temple, Deoghar', 7, 8, 'f', 'श्रावणी मेला', 'देवघर के बैद्यनाथ मंदिर में महीने भर तीर्थयात्री'],
  ['Karma', 'Late in the monsoon', 8, 9, 'f', 'करमा', 'बरसात के आख़िरी दिनों में'],
  ['Sohrai', 'After the harvest, when walls are painted', 10, 11, 'f', 'सोहराई', 'फ़सल के बाद, जब दीवारें रंगी जाती हैं'],
];

/* Distance from Ranchi in km. */
export const FAR = [
  ['Patratu Valley', 40, 'पतरातू घाटी'],
  ['Dassam Falls', 40, 'दशम जलप्रपात'],
  ['Jonha Falls', 40, 'जोन्हा जलप्रपात'],
  ['McCluskieganj', 60, 'मैक्लुस्कीगंज'],
  ['Dalma', 100, 'दलमा'],
  ['Netarhat', 150, 'नेतरहाट'],
  ['Deoghar', 240, 'देवघर'],
];

export const KINDS = [
  ['falls', 'Waterfalls', 'झरने'],
  ['hills', 'Hills and lakes', 'पहाड़ और झीलें'],
  ['wild', 'Wildlife', 'वन्यजीव'],
  ['temples', 'Temples', 'मंदिर'],
  ['painted', 'Painted villages', 'चित्रित गाँव'],
];

export const MONTHS = {
  en: 'January February March April May June July August September October November December'.split(' '),
  hi: 'जनवरी फ़रवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर'.split(' '),
};

export const LICENCES = {
  by4: ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0'],
  sa4: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'],
  sa3: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0'],
};

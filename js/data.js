/* Everything you can edit without touching the design: places, routes, calendar, distances.

   To swap a photo, change img, alt and cr together.
   Set img and cr to null to show a labelled empty slot instead.
   made: true means the picture is a rendered view, not a photo, and the credit line says so.
   cr = [caption, photographer, licence key, file name on Wikimedia Commons]

   hi holds the Hindi wording. Anything missing there falls back to English. */

/* The film at the top, in the order of the day. Each shot is four files in film/: <id>.mp4, <id>.webm and the still
   <id>.webp for wide screens, and the same three ending in -tall for phones. To use real footage, replace those files and
   change the note under the film in index.html (filmNote) and js/hi.js. Any length from about 4 seconds works. */
export const FILM = [
  { id: 'parasnath', n: 'Parasnath', t: 'Dawn', hi: ['पारसनाथ', 'भोर'] },
  { id: 'betla', n: 'Betla', t: 'Early morning', hi: ['बेतला', 'सुबह-सुबह'] },
  { id: 'hundru', n: 'Hundru Falls', t: 'Morning', hi: ['हुंडरू जलप्रपात', 'सुबह'] },
  { id: 'patratu', n: 'Patratu Valley', t: 'Late morning', hi: ['पतरातू घाटी', 'दोपहर से पहले'] },
  { id: 'dassam', n: 'Dassam Falls', t: 'Late afternoon', hi: ['दशम जलप्रपात', 'ढलती दोपहर'] },
  { id: 'dimna', n: 'Dimna Lake', t: 'Dusk', hi: ['डिमना झील', 'साँझ'] },
];

export const PLACES = [
  {
    id: 'dassam', n: 'Dassam Falls', img: 'dassam', w: 1280, h: 960, k: ['falls'], pos: '42% 40%', pin: 'Dassam Falls',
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
    id: 'parasnath', n: 'Parasnath', img: 'parasnath', w: 1280, h: 960, k: ['hills'], pos: '50% 70%', pin: 'Parasnath',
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
    id: 'hundru', n: 'Hundru Falls', img: 'hundru', w: 1280, h: 960, made: true, k: ['falls'], pos: '50% 50%', pin: 'Hundru Falls',
    alt: 'A rendered view of Hundru Falls: white water dropping over brown rock into a pool, with forest all round',
    d: 'The Subarnarekha river drops 98\u00a0m here, one of the tallest falls in Jharkhand.',
    cr: null,
    hi: {
      n: 'हुंडरू जलप्रपात', alt: 'हुंडरू जलप्रपात का कंप्यूटर से बना दृश्य: भूरी चट्टानों से कुंड में गिरता सफ़ेद पानी, चारों ओर जंगल',
      d: 'यहाँ स्वर्णरेखा नदी 98\u00a0मीटर नीचे गिरती है। यह झारखंड के सबसे ऊँचे झरनों में है।',
      cap: 'हुंडरू जलप्रपात',
    },
  },
  {
    id: 'netarhat', n: 'Netarhat', img: 'netarhat', w: 1280, h: 720, k: ['hills'], pos: '44% 50%', pin: 'Netarhat',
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
    id: 'betla', n: 'Betla', img: 'betla', w: 844, h: 606, k: ['wild'], pos: '49% 60%', pin: 'Betla',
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
    id: 'isko', n: 'Isko', img: 'isko', w: 960, h: 793, k: ['painted'], pin: 'Isko',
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
    id: 'maluti', n: 'Maluti', img: 'maluti', w: 1280, h: 857, k: ['temples'], pos: '22% 50%', pin: 'Maluti',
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
    id: 'patratu', n: 'Patratu', img: 'patratu', w: 1280, h: 960, k: ['hills'], pos: '40% 60%', pin: 'Patratu',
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
    id: 'dimna', n: 'Dimna Lake', img: 'dimna', w: 1280, h: 960, made: true, k: ['hills'], pos: '50% 50%', pin: 'Dimna Lake',
    alt: 'A rendered view of Dimna lake at dusk, with the Dalma hills behind the still water',
    d: 'A man-made lake at the foot of the Dalma hills, 13\u00a0km from Jamshedpur. Fog settles here from November to February.',
    cr: null,
    hi: {
      n: 'डिमना झील', alt: 'साँझ के समय डिमना झील का कंप्यूटर से बना दृश्य, शांत पानी के पीछे दलमा की पहाड़ियाँ',
      d: 'दलमा की पहाड़ियों के नीचे बनाई गई झील, जमशेदपुर से 13\u00a0किमी दूर। नवंबर से फ़रवरी तक यहाँ कोहरा रहता है।',
      cap: 'डिमना झील',
    },
  },
  {
    id: 'dalma', n: 'Dalma', img: 'dalma', w: 1280, h: 848, k: ['wild', 'hills'], pos: '40% 45%', pin: 'Dalma',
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
export const PINS = {
  Ranchi: [85.3094, 23.3432, 'राँची'],
  Netarhat: [84.27, 23.48, 'नेतरहाट'],
  Betla: [84.19, 23.89, 'बेतला'],
  'Hundru Falls': [85.65, 23.45, 'हुंडरू जलप्रपात'],
  'Dassam Falls': [85.4664, 23.1433, 'दशम जलप्रपात'],
  Hazaribagh: [85.36, 23.99, 'हज़ारीबाग'],
  Deoghar: [86.699, 24.4898, 'देवघर'],
  Jamshedpur: [86.1855, 22.8028, 'जमशेदपुर'],
  Dalma: [86.22, 22.89, 'दलमा'],
  'Dimna Lake': [86.2597, 22.8619, 'डिमना झील'],
  Seraikela: [85.9313, 22.6996, 'सरायकेला'],
  Dumka: [87.2486, 24.2678, 'दुमका'],
  Parasnath: [86.135, 23.963, 'पारसनाथ'],
  'Lodh Falls': [84.02, 23.48, 'लोध जलप्रपात'],
  Patratu: [85.2731, 23.5749, 'पतरातू'],
  Isko: [85.3274, 23.8085, 'इस्को'],
  Maluti: [87.675, 24.157, 'मलूटी'],
};

/* s = stops, d = one note per stop. The lines on the map join the stops directly, not by road. */
export const ROUTES = [
  {
    n: 'The high edge', s: ['Ranchi', 'Netarhat', 'Lodh Falls', 'Betla'],
    d: ['Start here by air, rail or road.', '150 km from Ranchi, 3,500 ft up. Watch the sun go down at Magnolia Point.', '60 km from Netarhat, in the forest.', 'A national park of about 232 sq km. Stop at Suga Bandh on the way.'],
    hi: { n: 'ऊँचा किनारा', d: ['यहाँ हवाई जहाज़, रेल या सड़क से पहुँचिए।', 'राँची से 150 किमी, 3,500 फ़ीट ऊपर। मैगनोलिया पॉइंट से सूर्यास्त देखिए।', 'नेतरहाट से 60 किमी, जंगल के बीच।', 'लगभग 232 वर्ग किमी का राष्ट्रीय उद्यान। रास्ते में सुगा बाँध पर रुकिए।'] },
  },
  {
    n: 'Falls around Ranchi', s: ['Ranchi', 'Hundru Falls', 'Dassam Falls'],
    d: ['Use the city as your base.', 'The Subarnarekha drops 98 m here.', 'About 40 km from Ranchi, on the Kanchi river. Fullest from July to September.'],
    hi: { n: 'राँची के आसपास के झरने', d: ['शहर में ठहरिए और यहीं से निकलिए।', 'स्वर्णरेखा नदी यहाँ 98 मीटर नीचे गिरती है।', 'राँची से लगभग 40 किमी, काँची नदी पर। जुलाई से सितंबर तक सबसे ज़्यादा पानी।'] },
  },
  {
    n: 'Elephants and masks', s: ['Ranchi', 'Dalma', 'Jamshedpur', 'Seraikela'],
    d: ['Leave from the capital.', '100 km from Ranchi. An elephant sanctuary since 1975.', '30 km from Dalma, with Dimna lake 13 km out of town.', 'Home of the masked Seraikela Chhau.'],
    hi: { n: 'हाथी और मुखौटे', d: ['राजधानी से निकलिए।', 'राँची से 100 किमी। 1975 से हाथियों का अभयारण्य।', 'दलमा से 30 किमी। डिमना झील शहर से 13 किमी दूर है।', 'मुखौटों वाले सरायकेला छऊ का घर।'] },
  },
];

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

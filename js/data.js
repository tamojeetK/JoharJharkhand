/* Everything you can edit without touching the design: photos, places, trails, calendar, distances.

   hi holds the Hindi wording. Anything missing there falls back to English. */

/* The scenes at the top, in playing order. Each is four files in film/: <id>.mp4, <id>.webm and the still <id>.webp for
   wide screens, and the same three ending in -tall for phones. Any length from about 4 seconds works.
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

/* The photographs. To swap one, change its line here and drop two files in img/: <id>.webp and <id>-720.webp.
   cap is the caption, by the photographer, lic a key from LICENCES, and src the file name on Wikimedia Commons or a full address. */
export const PHOTOS = {
  hundru: { w: 1080, h: 1440, pos: '50% 52%', alt: 'Two white falls dropping over a rock wall at Hundru into a green pool, with a bamboo raft and its coloured flags below', altHi: 'हुंडरू में चट्टान से हरे कुंड में गिरती दो सफ़ेद धाराएँ, नीचे रंगीन झंडियों वाला बाँस का बेड़ा', cap: 'Hundru Falls, Ranchi district', capHi: 'हुंडरू जलप्रपात, राँची ज़िला', by: 'Ravi Kant', lic: 'px', src: 'https://www.pexels.com/photo/scenic-waterfall-with-bamboo-raft-in-india-41010613/' },
  gorge: { file: 'hundru-gorge', w: 960, h: 1024, pos: '60% 60%', alt: 'Two falls side by side down a tall dark cliff at Hundru, under a clear sky', altHi: 'हुंडरू में साफ़ आसमान के नीचे ऊँची काली चट्टान से साथ-साथ गिरती दो धाराएँ', cap: 'Hundru Falls, Ranchi district', capHi: 'हुंडरू जलप्रपात, राँची ज़िला', by: 'Ravi Kant', lic: 'px', src: 'https://www.pexels.com/photo/picturesque-hundru-falls-in-jharkhand-india-41010573/' },
  pines: { file: 'netarhat-pines', w: 1440, h: 960, alt: 'Low sun through tall pine trunks at Netarhat, with long shadows on the forest floor', altHi: 'नेतरहाट में चीड़ के ऊँचे तनों के बीच से आती सुबह की धूप और ज़मीन पर लंबी छायाएँ', cap: 'Pine forest at Netarhat', capHi: 'नेतरहाट का चीड़ वन', by: 'Ethan Sarkar', lic: 'px', src: 'https://www.pexels.com/photo/serene-pine-forest-landscape-at-sunrise-in-netarhat-36068091/' },
  avenue: { file: 'netarhat-road', w: 1440, h: 960, pos: '55% 50%', alt: 'A sunlit road under tall trees in Netarhat', altHi: 'नेतरहाट में ऊँचे पेड़ों के नीचे धूप वाली सड़क', cap: 'Tree-lined road in Netarhat', capHi: 'नेतरहाट की पेड़ों वाली सड़क', by: 'Ethan Sarkar', lic: 'px', src: 'https://www.pexels.com/photo/scenic-tree-lined-road-in-netarhat-india-36061368/' },
  sunset: { file: 'netarhat', w: 1280, h: 720, pos: '44% 50%', alt: 'A painted statue of two seated figures against the setting sun at Netarhat', altHi: 'नेतरहाट में डूबते सूरज के सामने बैठी दो आकृतियों की रंगी हुई मूर्ति', cap: 'Sunset at Netarhat', capHi: 'नेतरहाट का सूर्यास्त', by: 'Noukayami', lic: 'sa4', src: 'Sunsetttt.jpg' },
  maithon: { w: 1440, h: 844, pos: '62% 60%', alt: 'Painted wooden boats with flower-decked arches drawn up on the shore of Maithon Lake', altHi: 'मैथन झील के किनारे खड़ी रंगीन लकड़ी की नावें, फूलों से सजी मेहराबों के साथ', cap: 'Boats on Maithon Lake', capHi: 'मैथन झील की नावें', by: 'Dibakar Roy', lic: 'px', src: 'https://www.pexels.com/photo/colorful-boats-on-tranquil-lake-in-maithon-india-35308761/' },
  boats: { file: 'maithon-boat', w: 1920, h: 1202, pos: '8% 100%', alt: 'A painted boat with blue curtains and flowers on the still blue water of Maithon Lake, more boats and a small island behind it', altHi: 'मैथन झील के शांत नीले पानी पर नीले पर्दों और फूलों वाली रंगीन नाव, पीछे और नावें और एक छोटा टापू', cap: 'Maithon Lake, Dhanbad district', capHi: 'मैथन झील, धनबाद ज़िला', by: 'Dibakar Roy', lic: 'px', src: 'https://www.pexels.com/photo/scenic-boat-ride-on-maithon-lake-jharkhand-35308778/' },
  patratu: { w: 1280, h: 806, pos: '40% 60%', alt: 'A road bending through forested hills at Patratu, with the reservoir beyond', altHi: 'पतरातू की जंगल भरी पहाड़ियों में मुड़ती सड़क, पीछे जलाशय', cap: 'Patratu Valley, Ramgarh district', capHi: 'पतरातू घाटी, रामगढ़ ज़िला', by: 'TribhuwanKumar', lic: 'sa4', src: 'Patratu valley.jpg' },
  lake: { file: 'patratu-lake', w: 1440, h: 949, pos: '34% 50%', alt: 'A small blue boat on the still, pale water of Patratu Lake, with yellow prows in front', altHi: 'पतरातू झील के शांत पानी पर एक छोटी नीली नाव, सामने पीली नावों के सिरे', cap: 'Patratu Lake', capHi: 'पतरातू झील', by: 'Shantum Singh', lic: 'px', src: 'https://www.pexels.com/photo/serene-view-of-patratu-lake-with-colorful-boats-41496877/' },
  dassam: { w: 1280, h: 960, pos: '42% 40%', alt: 'The Kanchi river falling over broad steps of rock at Dassam Falls, with visitors on the rocks below', altHi: 'दशम जलप्रपात पर चौड़ी चट्टानों से गिरती काँची नदी, नीचे चट्टानों पर लोग', cap: 'Dassam Falls, Ranchi district', capHi: 'दशम जलप्रपात, राँची ज़िला', by: 'Kingshuk Mondal', lic: 'by4', src: 'Dassam Falls, Jharkhand, India 02.jpg' },
  dalma: { w: 1280, h: 848, pos: '40% 45%', alt: 'An Indian giant squirrel feeding in a tree in Dalma Wildlife Sanctuary', altHi: 'दलमा वन्यजीव अभयारण्य के पेड़ पर खाती हुई भारतीय विशाल गिलहरी', cap: 'Indian giant squirrel in Dalma Wildlife Sanctuary', capHi: 'दलमा वन्यजीव अभयारण्य में भारतीय विशाल गिलहरी', by: 'Joydeep 87', lic: 'sa4', src: 'Time For Lunch.jpg' },
  track: { file: 'dalma-road', w: 1440, h: 960, pos: '52% 50%', alt: 'A red earth track running into green forest in Dalma Wildlife Sanctuary', altHi: 'दलमा वन्यजीव अभयारण्य के हरे जंगल में जाता लाल मिट्टी का रास्ता', cap: 'Forest road in Dalma Wildlife Sanctuary', capHi: 'दलमा वन्यजीव अभयारण्य का जंगल का रास्ता', by: 'Suman Boipai', lic: 'px', src: 'https://www.pexels.com/photo/dalma-wildlife-sanctuary-jharkhand-india-12601505/' },
  museum: { file: 'sanskriti', w: 1040, h: 780, pos: '22% 12%', alt: 'Rows of paintings hung in a museum room: striped beasts, coiled snakes, birds and fish in black, rust and ochre', altHi: 'संग्रहालय के कमरे में टँगे चित्रों की क़तारें: काले, गेरुए और पीले रंग में धारीदार पशु, कुंडली मारे साँप, पक्षी और मछलियाँ', cap: 'Sohrai and Khovar art, Sanskriti Museum, Hazaribagh', capHi: 'सोहराई और खोवर कला, संस्कृति संग्रहालय, हज़ारीबाग', by: 'Gustavimam', lic: 'sa4', src: 'Tribal Art Gallery.jpg' },
  /* drawn for this page by js/cave.js, so it carries its own credit line: from, fromHi and src */
  cave: { file: 'isko-cave', w: 1440, h: 1660, pos: '50% 42%', alt: 'Dark red and black figures with pale outlines on a sandstone wall: a deer, zigzags, a maze of bands and a box crossed with triangles', altHi: 'बलुआ पत्थर पर हल्की रेखाओं से घिरी गहरी लाल और काली आकृतियाँ: हिरण, लहरिया रेखाएँ, भूलभुलैया जैसी पट्टियाँ और त्रिकोणों वाला चौखटा', cap: 'Paintings in the Isko rock shelter', capHi: 'इस्को शैल गुफा के चित्र', from: 'Redrawn from photographs by the', fromHi: 'इन तस्वीरों को देखकर दोबारा बनाए गए:', by: 'Archaeological Survey of India', byHi: 'भारतीय पुरातत्व सर्वेक्षण', src: 'https://www.asiranchicircle.in/Attractions-Of-ASI/hazaribagh.html' },
  painting: { file: 'seraikela-wall', w: 1920, h: 1280, pos: '10% 14%', alt: 'A woman in a red headscarf paints a yellow, pink and violet pattern on the mud-brown wall of a house', altHi: 'लाल दुपट्टा बाँधे एक महिला भूरी दीवार पर पीले, गुलाबी और बैंगनी रंग का नमूना बना रही हैं', cap: 'Painting a wall in Seraikela, Jharkhand', capHi: 'सरायकेला, झारखंड में दीवार की रंगाई', by: 'Kumar Kranti Prasad', lic: 'px', src: 'https://www.pexels.com/photo/a-woman-wearing-headscarf-painting-on-a-wooden-wall-14382802/' },
  isko: { w: 1500, h: 1000, pos: '50% 30%', alt: 'A Munda man sits in front of a mud wall painted with red and white leaves on a black stem at Isko', altHi: 'इस्को में काली डंडी और लाल-सफ़ेद पत्तियों वाली मिट्टी की दीवार के सामने बैठे एक मुंडा व्यक्ति', cap: 'Sohrai painting at Isko village, Hazaribagh', capHi: 'इस्को गाँव, हज़ारीबाग में सोहराई चित्र', by: 'Kingshuk Mondal', lic: 'by4', src: 'A Munda tribesman sitting in front of wall decorated with Munda style Sohrai Painting at Isko Village, Hazaribagh.jpg' },
  maluti: { w: 1280, h: 857, pos: '22% 50%', alt: 'A cluster of small terracotta temples in Maluti village', altHi: 'मलूटी गाँव में टेराकोटा के छोटे मंदिरों का समूह', cap: 'Temples at Maluti, Dumka district', capHi: 'मलूटी के मंदिर, दुमका ज़िला', by: 'amitabho58', lic: 'sa3', src: '"1. Cluster Of Temples in the village of Maluti in the Dumka district of Jharkhand.jpg' },
  betla: { w: 1049, h: 751, pos: '49% 60%', alt: 'Two gaur, large wild oxen, in dry forest in Betla National Park', altHi: 'बेतला राष्ट्रीय उद्यान के सूखे जंगल में दो गौर, यानी बड़े जंगली बैल', cap: 'Gaur in Betla National Park', capHi: 'बेतला राष्ट्रीय उद्यान में गौर', by: 'Marian kispotta', lic: 'sa4', src: 'Wild gaur.jpg' },
  parasnath: { w: 1440, h: 908, pos: '50% 70%', alt: 'Cloud rolling over the forested slopes of Parasnath hill in the rainy season', altHi: 'बरसात में पारसनाथ पहाड़ी की जंगल भरी ढलानों पर तैरते बादल', cap: 'Parasnath hill, Giridih', capHi: 'पारसनाथ पहाड़ी, गिरिडीह', by: 'Shubham Jain', lic: 'sa4', src: 'Shikharji 02.jpg' },
  ghatshila: { w: 1080, h: 1393, pos: '50% 46%', alt: 'A thin waterfall slipping between boulders into a dark, leaf-strewn pool near Ghatshila', altHi: 'घाटशिला के पास पत्थरों के बीच से पत्तों भरे कुंड में गिरती पतली धारा', cap: 'Forest waterfall, Ghatshila', capHi: 'जंगल का झरना, घाटशिला', by: 'Swagoto Mondal', lic: 'px', src: 'https://www.pexels.com/photo/serene-waterfall-in-dense-forest-ghatshila-36606817/' },
  harvest: { w: 1000, h: 987, pos: '50% 60%', alt: 'A narrow path between two fields of ripe golden rice, with low hills far behind', altHi: 'पके सुनहरे धान के दो खेतों के बीच पतली पगडंडी, दूर नीची पहाड़ियाँ', cap: 'Rice fields in Jharkhand', capHi: 'झारखंड में धान के खेत', by: 'Krishna Kumar', lic: 'px', src: 'https://www.pexels.com/photo/golden-rice-fields-in-jh-india-at-sunrise-40965724/' },
  bend: { file: 'ranchi-road', w: 1440, h: 836, pos: '46% 50%', alt: 'A road curling round a forested hillside near Ranchi', altHi: 'राँची के पास जंगल वाली पहाड़ी पर मुड़ती सड़क', cap: 'Forest road, Ranchi', capHi: 'जंगल की सड़क, राँची', by: 'Ayan Roy', lic: 'px', src: 'https://www.pexels.com/photo/a-curvy-road-on-the-mountain-10387035/' },
};

/* The places, in the order they are listed. img is a key from PHOTOS, k the filters it answers to.
   The rest shows when a place is opened, and anything left out is not shown: when is the first and last good month and a
   sentence, far the distances by road in km, pair the places to go on to, more extra photos. Sources are in SOURCES.md. */
export const PLACES = [
  { id: 'hundru', n: 'Hundru Falls', img: 'hundru', k: ['falls'], d: 'The Subarnarekha river drops 98\u00a0m here, one of the tallest falls in Jharkhand.',
    when: [10, 3, 'Ranchi and the country around it are at their best from October to March.', 'राँची और आसपास का इलाक़ा अक्टूबर से मार्च तक सबसे अच्छा रहता है।'], far: [['Ranchi', 45, 'राँची']], pair: ['dassam', 'patratu'], more: ['gorge'],
    hi: { n: 'हुंडरू जलप्रपात', d: 'यहाँ स्वर्णरेखा नदी 98\u00a0मीटर नीचे गिरती है। यह झारखंड के सबसे ऊँचे झरनों में है।' } },
  { id: 'netarhat', n: 'Netarhat', img: 'pines', k: ['hills'], d: 'People call it the Queen of Chotanagpur. It sits at about 3,500\u00a0ft and stays cool all year. Be at Magnolia Point for sunset.',
    when: [1, 12, 'Any month. It stays cool all year up here.', 'किसी भी महीने। यहाँ साल भर ठंडक रहती है।'], far: [['Ranchi', 150, 'राँची']], pair: ['betla'], more: ['sunset', 'avenue'],
    hi: { n: 'नेतरहाट', d: 'लोग इसे छोटानागपुर की रानी कहते हैं। यह लगभग 3,500\u00a0फ़ीट की ऊँचाई पर है और साल भर ठंडा रहता है। सूर्यास्त के समय मैगनोलिया पॉइंट पर रहिए।' } },
  { id: 'maithon', n: 'Maithon Lake', img: 'maithon', k: ['hills'], d: 'The wide reservoir behind Maithon Dam, about 45\u00a0km from Dhanbad by road. Go out on a painted boat.',
    when: [10, 2, 'The winter months, October to February, are the pleasant ones.', 'सर्दियों के महीने, अक्टूबर से फ़रवरी, सबसे सुहाने रहते हैं।'], far: [['Dhanbad', 45, 'धनबाद']], pair: ['parasnath'], more: ['boats'],
    hi: { n: 'मैथन झील', d: 'मैथन बाँध के पीछे फैला बड़ा जलाशय, धनबाद से सड़क के रास्ते क़रीब 45\u00a0किमी। रंगीन नाव में सैर कीजिए।' } },
  { id: 'patratu', n: 'Patratu Valley', img: 'patratu', k: ['hills'], d: 'The valley road folds back on itself through the forest, down towards the reservoir. It is about 40\u00a0km from Ranchi.',
    when: [10, 3, 'Ranchi and the country around it are at their best from October to March.', 'राँची और आसपास का इलाक़ा अक्टूबर से मार्च तक सबसे अच्छा रहता है।'], far: [['Ranchi', 40, 'राँची']], pair: ['lake', 'hundru'],
    hi: { n: 'पतरातू घाटी', d: 'घाटी की सड़क जंगल में बार-बार मुड़ती हुई जलाशय की ओर उतरती है। यह राँची से लगभग 40\u00a0किमी दूर है।' } },
  { id: 'lake', n: 'Patratu Lake', img: 'lake', k: ['hills'], d: 'The reservoir at the foot of the valley road. Boats wait along the shore.',
    when: [10, 3, 'Ranchi and the country around it are at their best from October to March.', 'राँची और आसपास का इलाक़ा अक्टूबर से मार्च तक सबसे अच्छा रहता है।'], pair: ['patratu', 'hundru'],
    hi: { n: 'पतरातू झील', d: 'घाटी की सड़क के नीचे का जलाशय। किनारे पर नावें खड़ी रहती हैं।' } },
  { id: 'dassam', n: 'Dassam Falls', img: 'dassam', k: ['falls'], d: 'The Kanchi river drops about 44\u00a0m over broken rock. It is roughly 40\u00a0km from Ranchi, and fullest from July to September.',
    when: [7, 9, 'It is fullest in the monsoon, from July to September.', 'बरसात में, जुलाई से सितंबर तक, पानी सबसे ज़्यादा रहता है।'], far: [['Ranchi', 40, 'राँची']], pair: ['hundru', 'patratu'],
    hi: { n: 'दशम जलप्रपात', d: 'काँची नदी यहाँ लगभग 44\u00a0मीटर नीचे टूटी चट्टानों पर गिरती है। यह राँची से क़रीब 40\u00a0किमी दूर है। जुलाई से सितंबर तक पानी सबसे ज़्यादा रहता है।' } },
  { id: 'dalma', n: 'Dalma', img: 'dalma', k: ['wild', 'hills'], d: 'An elephant sanctuary since 1975, about 30\u00a0km from Jamshedpur. Look up as well, because giant squirrels live in these trees.',
    when: [10, 2, 'The Jamshedpur area is at its best from October to February.', 'जमशेदपुर का इलाक़ा अक्टूबर से फ़रवरी तक सबसे अच्छा रहता है।'], far: [['Jamshedpur', 30, 'जमशेदपुर'], ['Ranchi', 100, 'राँची']], pair: ['ghatshila'], more: ['track'],
    hi: { n: 'दलमा', d: '1975 से हाथियों का अभयारण्य, जमशेदपुर से लगभग 30\u00a0किमी दूर। ऊपर भी देखिए, इन पेड़ों पर विशाल गिलहरियाँ रहती हैं।' } },
  { id: 'maluti', n: 'Maluti', img: 'maluti', k: ['temples'], d: 'This village in Dumka district once had 108 terracotta temples. 72 are still standing.',
    far: [['Dumka', 55, 'दुमका']],
    hi: { n: 'मलूटी', d: 'दुमका ज़िले के इस गाँव में कभी टेराकोटा के 108 मंदिर थे। इनमें से 72 आज भी खड़े हैं।' } },
  { id: 'parasnath', n: 'Parasnath', img: 'parasnath', k: ['hills'], d: 'Cloud drifts over these forested slopes in the rains. Open terrain data puts the top at about 1,375\u00a0m.',
    when: [10, 3, 'October to March is the best time in this district.', 'इस ज़िले में घूमने का सबसे अच्छा समय अक्टूबर से मार्च है।'], far: [['Giridih', 35, 'गिरिडीह']], pair: ['maithon'],
    hi: { n: 'पारसनाथ', d: 'बरसात में इन जंगल भरी ढलानों पर बादल तैरते हैं। ऊँचाई के खुले आँकड़ों में चोटी लगभग 1,375\u00a0मीटर है।' } },
  { id: 'betla', n: 'Betla', img: 'betla', k: ['wild'], d: 'A national park of about 232\u00a0sq km, with elephants, sloth bears and more than 200 species of birds.',
    when: [11, 3, 'The park is at its best from November to March.', 'उद्यान नवंबर से मार्च तक सबसे अच्छा रहता है।'], far: [['Daltonganj', 25, 'डाल्टनगंज'], ['Ranchi', 170, 'राँची']], pair: ['netarhat'],
    hi: { n: 'बेतला', d: 'लगभग 232\u00a0वर्ग किमी का राष्ट्रीय उद्यान। यहाँ हाथी, भालू और पक्षियों की 200 से ज़्यादा प्रजातियाँ हैं।' } },
  { id: 'isko', n: 'Isko', img: 'museum', k: ['painted'], d: 'Ancient paintings cover 30\u00a0m of a rock shelter here: bison, deer, frogs and patterns no one has deciphered. Sohrai wall art is believed to have grown out of them.',
    when: [10, 11, 'Walls are painted again for Sohrai, in October and November.', 'सोहराई के लिए अक्टूबर और नवंबर में दीवारें फिर से रंगी जाती हैं।'], far: [['Hazaribagh', 32, 'हज़ारीबाग']], more: ['cave', 'isko', 'painting'],
    hi: { n: 'इस्को', d: 'यहाँ की शैल गुफा में 30\u00a0मीटर तक प्राचीन चित्र बने हैं: बाइसन, हिरण, मेंढक और ऐसी आकृतियाँ जिन्हें कोई पढ़ नहीं पाया। माना जाता है कि सोहराई कला इन्हीं से निकली।' } },
  { id: 'ghatshila', n: 'Ghatshila', img: 'ghatshila', k: ['falls'], d: 'A riverside town on the Subarnarekha, about 45\u00a0km from Jamshedpur by road. The forest hides small waterfalls like this one.',
    when: [10, 2, 'The Jamshedpur area is at its best from October to February.', 'जमशेदपुर का इलाक़ा अक्टूबर से फ़रवरी तक सबसे अच्छा रहता है।'], far: [['Jamshedpur', 45, 'जमशेदपुर']], pair: ['dalma'],
    hi: { n: 'घाटशिला', d: 'स्वर्णरेखा के किनारे बसा शहर, जमशेदपुर से सड़क के रास्ते क़रीब 45\u00a0किमी। यहाँ के जंगल में ऐसे छोटे झरने छिपे हैं।' } },
];

/* The three photo windows in the opening sentence. */
export const WINDOWS = [
  ['Patratu', 'TribhuwanKumar', 'sa4', 'Patratu valley.jpg', 'पतरातू'],
  ['Dassam Falls', 'Kingshuk Mondal', 'by4', 'Dassam Falls, Jharkhand, India 02.jpg', 'दशम जलप्रपात'],
  ['painted house', 'Shreyashprashu', 'sa4', 'Sohrai wall painting jharkhand India.jpg', 'चित्रित घर'],
];

/* Travel passes. Each stop: [name, note, photo key from PHOTOS or null, words for the written side, motif, Hindi name, Hindi note, Hindi words].
   A stop with no picture shows the written side of its postcard. Give it a photo key and it turns over. */
export const TRAILS = [
  {
    n: 'The Waterfall & Valley Circuit', days: 3, hi: 'झरने और घाटी का चक्कर',
    s: [
      ['Ranchi', 'Use the city as your base.', null, 'Pack light, start early', 'flower', 'राँची', 'शहर में ठहरिए और यहीं से निकलिए।', 'सामान कम, सुबह जल्दी'],
      ['Patratu Valley', 'About 40\u00a0km from Ranchi, on a road that folds back on itself again and again.', 'patratu', '', '', 'पतरातू घाटी', 'राँची से लगभग 40\u00a0किमी, बार-बार मुड़ती सड़क पर।', ''],
      ['Hundru Falls', 'The Subarnarekha drops 98\u00a0m here.', 'gorge', '', '', 'हुंडरू जलप्रपात', 'स्वर्णरेखा नदी यहाँ 98\u00a0मीटर नीचे गिरती है।', ''],
      ['Dassam Falls', 'On the Kanchi river, and fullest from July to September.', 'dassam', '', '', 'दशम जलप्रपात', 'काँची नदी पर। जुलाई से सितंबर तक सबसे ज़्यादा पानी।', ''],
      ['Jonha Falls', 'About 40\u00a0km from Ranchi, so end here and be back in town by night.', null, 'One more, before home', 'falls', 'जोन्हा जलप्रपात', 'राँची से लगभग 40\u00a0किमी। यहाँ से रात तक शहर लौट आइए।', 'घर से पहले एक और'],
    ],
  },
  {
    n: 'Highlands, Pines & Wild Sal', days: 4, hi: 'ऊँचे पठार, चीड़ और साल के जंगल',
    s: [
      ['Netarhat', '150\u00a0km from Ranchi and about 3,500\u00a0ft up, so it stays cool all year.', 'avenue', '', '', 'नेतरहाट', 'राँची से 150\u00a0किमी, लगभग 3,500\u00a0फ़ीट ऊपर, इसलिए साल भर ठंडा।', 'शॉल साथ रखिए'],
      ['Magnolia Point', 'Be here for sunset.', 'sunset', '', '', 'मैगनोलिया पॉइंट', 'सूर्यास्त यहीं से देखिए।', ''],
      ['Lodh Falls', '60\u00a0km from Netarhat, in the forest.', null, 'You hear it first', 'falls', 'लोध जलप्रपात', 'नेतरहाट से 60\u00a0किमी, जंगल के बीच।', 'पहले आवाज़ आती है'],
      ['Betla National Park', 'About 232\u00a0sq\u00a0km of forest. Stop at Suga Bandh on the way.', 'betla', '', '', 'बेतला राष्ट्रीय उद्यान', 'लगभग 232\u00a0वर्ग\u00a0किमी का जंगल। रास्ते में सुगा बाँध पर रुकिए।', ''],
    ],
  },
  {
    n: 'The Cool Twin & Scroll Village', days: 3, hi: 'जमशेदपुर और चित्रकथाओं का गाँव',
    s: [
      ['Jamshedpur', 'The planned city built around a steelworks.', null, 'Meet me at the park', 'wheel', 'जमशेदपुर', 'इस्पात के कारख़ाने के चारों ओर बसा योजनाबद्ध शहर।', 'पार्क में मिलते हैं'],
      ['Dimna Lake', '13\u00a0km out of town, at the foot of the Dalma hills.', null, 'Fog on the water, tea in hand', 'river', 'डिमना झील', 'शहर से 13\u00a0किमी, दलमा की पहाड़ियों के नीचे।', 'पानी पर कोहरा, हाथ में चाय'],
      ['Dalma Hills', 'A sanctuary for elephants since 1975.', 'track', '', '', 'दलमा की पहाड़ियाँ', '1975 से हाथियों का अभयारण्य।', ''],
      ['Ghatshila', 'A riverside town on the Subarnarekha.', 'ghatshila', '', '', 'घाटशिला', 'स्वर्णरेखा के किनारे बसा शहर।', 'यहाँ ज़रा ठहरिए'],
      ['Amadubi', 'The village of the Paitkar scroll painters.', null, 'Ask for the song', 'scroll', 'अमाडुबी', 'पाइटकर चित्रकथाएँ बनाने वालों का गाँव।', 'गीत भी सुनिए'],
    ],
  },
];

/* The two postcards beside the opening line: photo key and what is written on them. */
export const DAK = [['gorge', 'The Hundru cascades', 'हुंडरू के झरने'], ['sunset', 'Queen of Chotanagpur', 'छोटानागपुर की रानी']];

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
  px: ['Pexels', 'https://www.pexels.com/license/'],
  sa3: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0'],
};

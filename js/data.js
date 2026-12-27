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
  deoghar: { w: 1440, h: 960, pos: '78% 50%', alt: 'A steep green hill studded with pale boulders under a deep blue sky, with rice fields and palms at its foot', altHi: 'गहरे नीले आसमान के नीचे पत्थरों से भरी खड़ी हरी पहाड़ी, नीचे धान के खेत और ताड़ के पेड़', cap: 'A hill near Deoghar', capHi: 'देवघर के पास की एक पहाड़ी', by: 'Updesh Raj', lic: 'us', src: 'https://unsplash.com/photos/a-green-field-with-a-mountain-in-the-background-aeCC8dG48L0' },
  trikut: { w: 1440, h: 1252, pos: '62% 70%', alt: 'The rocky top of Trikut hill seen through thin branches with new leaves', altHi: 'नई पत्तियों वाली पतली डालियों के बीच से दिखती त्रिकूट पहाड़ी की पथरीली चोटी', cap: 'Trikut, near Deoghar', capHi: 'देवघर के पास त्रिकूट', by: 'Bipin', lic: 'us', src: 'https://unsplash.com/photos/a-view-of-a-mountain-range-from-a-forest-6d8PyQdw-gQ' },
  tiru: { w: 1440, h: 960, pos: '54% 60%', alt: 'A person stands with their back to us on red rocks at the top of Tiru Falls, looking out over a valley of thick green forest', altHi: 'तिरू फ़ॉल के ऊपर लाल चट्टानों पर पीठ किए खड़ा एक व्यक्ति, सामने घने हरे जंगल की घाटी', cap: 'The view from the top of Tiru Falls', capHi: 'तिरू फ़ॉल के ऊपर से दिखती घाटी', by: 'Shubham Rana', lic: 'us', src: 'https://unsplash.com/photos/a-man-standing-on-top-of-a-rock-next-to-a-river-JrXfLH0wg5M' },
  bhatinda: { w: 1080, h: 1239, pos: '50% 44%', alt: 'Bhatinda Falls spilling over a low shelf of rock, with the river running round dark boulders in front', altHi: 'चट्टान की नीची सीढ़ी से गिरता भटिंडा जलप्रपात, सामने काले पत्थरों के बीच से बहती नदी', cap: 'Bhatinda Falls, Dhanbad district', capHi: 'भटिंडा जलप्रपात, धनबाद ज़िला', by: 'Bitan Basak', lic: 'us', src: 'https://unsplash.com/photos/body-of-water-near-green-trees-under-white-clouds-during-daytime-k0m74KiUN4A' },
  flow: { file: 'bhatinda-flow', w: 1080, h: 1269, pos: '50% 60%', alt: 'The river at Bhatinda turned to white silk by a slow camera, sliding between banks of tall grass', altHi: 'धीमे कैमरे में रेशम जैसी सफ़ेद दिखती भटिंडा की धारा, ऊँची घास के बीच से फिसलती हुई', cap: 'The river at Bhatinda', capHi: 'भटिंडा में नदी', by: 'Bitan Basak', lic: 'us', src: 'https://unsplash.com/photos/green-grass-and-trees-near-river-_mORCo5GMQs' },
  jamshedpur: { w: 1080, h: 1126, pos: '50% 50%', alt: 'Two people walk down a quiet, tree-lined road in Jamshedpur, in soft morning light', altHi: 'जमशेदपुर की पेड़ों वाली शांत सड़क पर हल्की धूप में टहलते दो लोग', cap: 'A road in Jamshedpur', capHi: 'जमशेदपुर की एक सड़क', by: 'Nikhil Sahu', lic: 'us', src: 'https://unsplash.com/photos/two-people-walking-down-a-tree-lined-road-QPWu5nCXWXY' },
  hazaribagh: { w: 1080, h: 1443, pos: '50% 62%', alt: 'A tree leans low over the green water of the lake in Hazaribagh, with lily pads in front', altHi: 'हज़ारीबाग की झील के हरे पानी पर झुका एक पेड़, सामने तैरते कमल के पत्ते', cap: 'The lake in Hazaribagh', capHi: 'हज़ारीबाग की झील', by: 'Pranjal Kumar', lic: 'us', src: 'https://unsplash.com/photos/a-body-of-water-surrounded-by-trees-and-grass-KhsVUp3TzIE' },
  padma: { w: 1080, h: 1393, pos: '50% 66%', alt: 'Bright clouds seen through a dark scalloped arch at Padma fort', altHi: 'पदमा किले की नक़्क़ाशीदार मेहराब से दिखते चमकीले बादल', cap: 'An arch at Padma fort, Hazaribagh district', capHi: 'पदमा किले की मेहराब, हज़ारीबाग ज़िला', by: 'Ishh Kr', lic: 'us', src: 'https://unsplash.com/photos/a-view-of-the-sky-through-an-arch-in-a-building-9yZLjRwwXH8' },
  sanctuary: { file: 'hazaribagh-forest', w: 1080, h: 1440, pos: '50% 62%', alt: 'A sandy road bending through tall trees in the Hazaribagh forest', altHi: 'हज़ारीबाग के जंगल में ऊँचे पेड़ों के बीच मुड़ती कच्ची सड़क', cap: 'Forest road, Hazaribagh', capHi: 'जंगल की सड़क, हज़ारीबाग', by: 'Shubham Kumar', lic: 'us', src: 'https://unsplash.com/photos/a-dirt-road-in-the-middle-of-a-forest-ErTZgJRoo3c' },
  tenughat: { w: 1080, h: 942, pos: '56% 60%', alt: 'Water sliding down the long white face of Tenughat Dam and over the rocks below it', altHi: 'तेनुघाट बाँध की लंबी ढलान से उतरता सफ़ेद पानी, नीचे चट्टानों पर बहती धार', cap: 'Tenughat Dam, Bokaro district', capHi: 'तेनुघाट बाँध, बोकारो ज़िला', by: 'MD ARIF', lic: 'px', src: 'https://www.pexels.com/photo/dam-wall-near-river-6184014/' },
  /* No photo yet, so it is the written side of a postcard, drawn by js/post.js. Once there is a photo, give this line the same
     parts as the others (w, h, alt, cap, by, lic, src), drop the two files in img/, and delete everything from card to the end. */
  mccluskieganj: { w: 1440, h: 960, alt: 'A handwritten postcard from McCluskieganj, with a stamp showing a red-tiled bungalow, hibiscus and butterflies', altHi: 'मैक्लुस्कीगंज से हाथ से लिखा एक पोस्टकार्ड, डाक टिकट पर लाल खपरैल का बंगला, गुड़हल और तितलियाँ', cap: 'A postcard from McCluskieganj', capHi: 'मैक्लुस्कीगंज से एक पोस्टकार्ड',
    card: { stamp: 'img/stamp-ganj.svg', from: 'McCluskieganj', say: 'The hibiscus does as it likes here, and so do the butterflies. Nobody is in a hurry. Nights are cold, so bring a jumper. Come soon.', to: ['You,', 'wherever it is', 'too loud today'],
      hi: { from: 'मैक्लुस्कीगंज', say: 'गुड़हल यहाँ अपनी मर्ज़ी से खिलता है, और तितलियाँ किसी की नहीं सुनतीं। किसी को जल्दी नहीं है। रातें ठंडी हैं, स्वेटर साथ लाना। जल्दी आना।', to: ['आपके नाम,', 'जहाँ भी आज', 'बहुत शोर है'] } } },
};

/* The places, in the order they are listed. img is a key from PHOTOS, k the filters it answers to.
   The rest shows when a place is opened, and anything left out is not shown: when is the first and last good month and a
   sentence, tip the slow-life tip, far the distances by road in km, pair the places to go on to, more extra photos.
   The first filter in k is also the label on the photograph. Sources are in SOURCES.md. */
export const PLACES = [
  { id: 'hundru', n: 'Hundru Falls', img: 'hundru', k: ['must', 'falls'], d: 'The Subarnarekha runs out of plateau here. Next stop, 98\u00a0m down. It is one of the tallest falls in Jharkhand.',
    when: [10, 3, 'October to March, when Ranchi and the country around it are at their best.', 'अक्टूबर से मार्च, जब राँची और आसपास का इलाक़ा सबसे अच्छा रहता है।'], far: [['Ranchi', 45, 'राँची']], pair: ['dassam', 'patratu'], more: ['gorge'],
    tip: 'Stay longer than the photo takes. Find a flat rock, sit down, and let the river do the talking.',
    hi: { n: 'हुंडरू जलप्रपात', d: 'यहाँ पठार ख़त्म हो जाता है, स्वर्णरेखा नहीं रुकती। वह सीधे 98\u00a0मीटर नीचे उतरती है। यह झारखंड के सबसे ऊँचे झरनों में है।', tip: 'फ़ोटो खींचकर मत लौटिए। कोई सपाट चट्टान ढूँढिए, बैठिए, और नदी को बोलने दीजिए।' } },
  { id: 'mccluskieganj', n: 'McCluskieganj', img: 'mccluskieganj', k: ['must', 'slow'], d: 'They call it Little England, though the butterflies are all local. It was founded in 1933 as a home for Anglo-Indians, and about 400 families came within ten years. Some of their old bungalows will put you up for the night.',
    when: [7, 2, 'July to September for the greenest hills, November to February for cold nights and bonfires.', 'हरियाली के लिए जुलाई से सितंबर, ठंडी रातों और अलाव के लिए नवंबर से फ़रवरी।'], far: [['Ranchi', 60, 'राँची']], pair: ['tiru', 'patratu'],
    by: [
      ['Degadegi River', 'A long sandbank, a small broken bridge and hills behind it. Come at sunrise or sunset.', 'डेगाडेगी नदी', 'दूर तक फैली रेत, एक छोटा टूटा पुल और पीछे पहाड़ियाँ। सूर्योदय या सूर्यास्त के समय आइए।'],
      ['Sarva Dharma Sthal', 'At Dulli, about 5\u00a0km out, a temple and a mosque share one small plot of land.', 'सर्व धर्म स्थल', 'क़रीब 5\u00a0किमी दूर दुल्ली में, ज़मीन के एक छोटे से टुकड़े पर मंदिर भी है और मस्जिद भी।'],
      ['Sita Kund', 'A short walk from there. Spring water that never stops, and ponds full of lotuses.', 'सीता कुंड', 'वहाँ से थोड़ी ही दूर। सोते का लगातार बहता पानी, और कमल से भरे तालाब।'],
      ['Kuwaarpatraa river canyon', 'A Grand Canyon in miniature. The way down is steep, so take a guide.', 'कुवारपतरा नदी की घाटी', 'ग्रैंड कैन्यन का छोटा रूप। नीचे का रास्ता खड़ा है, इसलिए गाइड साथ रखिए।'],
    ],
    tip: 'Stay the night in an old bungalow, and order dinner by lunchtime, because the kitchen cooks only what you ask for. If the lanes look familiar, you may have seen A Death in the Gunj.',
    hi: { n: 'मैक्लुस्कीगंज', d: 'लोग इसे “लिटिल इंग्लैंड” कहते हैं, पर तितलियाँ पक्की झारखंडी हैं। 1933 में यह एंग्लो-इंडियन परिवारों के घर के रूप में बसा, और दस साल में क़रीब 400 परिवार आ गए। उनके कुछ पुराने बंगलों में आज आप रात बिता सकते हैं।', tip: 'रात किसी पुराने बंगले में बिताइए, और रात का खाना दोपहर तक बता दीजिए, क्योंकि रसोई में वही बनता है जो आप कहें। गलियाँ जानी-पहचानी लगें, तो शायद आपने “ए डेथ इन द गंज” देखी है।' } },
  { id: 'netarhat', n: 'Netarhat', img: 'pines', k: ['must', 'slow'], d: 'At about 3,500\u00a0ft, the Queen of Chotanagpur keeps her cool all year. Sunset is at Magnolia Point. Don’t be late.',
    when: [1, 12, 'Any month you like. It stays cool all year up here, so pack a shawl.', 'जिस महीने मन करे। यहाँ साल भर ठंडक रहती है, शॉल साथ रखिए।'], far: [['Ranchi', 150, 'राँची']], pair: ['betla'], more: ['sunset', 'avenue'],
    by: [
      ['Koel View Point', 'At dawn the river far below turns gold between the pines. About 3\u00a0km from the bus stand.', 'कोयल व्यू पॉइंट', 'भोर में चीड़ के बीच से दिखती नीचे की नदी सुनहरी हो जाती है। बस स्टैंड से क़रीब 3\u00a0किमी।'],
      ['Upper Ghaghri Falls', 'A small one, about 4\u00a0km from Netarhat, and an easy first stop.', 'अपर घाघरी जलप्रपात', 'छोटा सा झरना, नेतरहाट से क़रीब 4\u00a0किमी। शुरुआत के लिए आसान पड़ाव।'],
      ['Lower Ghaghri Falls', 'You come out at the top of this one, with the whole valley laid out in front of you.', 'लोअर घाघरी जलप्रपात', 'यहाँ आप झरने के ऊपर निकलते हैं, और पूरी घाटी सामने बिछी होती है।'],
    ],
    tip: 'Set the alarm. Watch the sun come up from Hotel Prabhat Vihar with a hot masala chai, then take a slow walk through the pear orchards.',
    hi: { n: 'नेतरहाट', d: 'छोटानागपुर की रानी लगभग 3,500\u00a0फ़ीट की ऊँचाई पर बैठी है, और मिज़ाज साल भर ठंडा रहता है। सूर्यास्त मैगनोलिया पॉइंट पर है। देर मत कीजिएगा।', tip: 'अलार्म लगाइए। होटल प्रभात विहार से गरम मसाला चाय के साथ सूरज को निकलते देखिए, फिर नाशपाती के बाग़ों में आराम से टहलिए।' } },
  { id: 'maithon', n: 'Maithon Lake', img: 'maithon', k: ['slow'], d: 'First came the dam, then the wide lake behind it, then the painted boats. Go out on one. It is about 45\u00a0km from Dhanbad by road.',
    when: [10, 2, 'October to February. Winter is the pleasant time to be out on the water.', 'अक्टूबर से फ़रवरी। पानी पर निकलने के लिए सर्दियाँ सबसे सुहानी हैं।'], far: [['Dhanbad', 45, 'धनबाद']], pair: ['parasnath'], more: ['boats'],
    tip: 'Pick the boat with the most flowers on it, and ask to go the long way round.',
    hi: { n: 'मैथन झील', d: 'पहले बाँध बना, फिर उसके पीछे यह बड़ी झील, और फिर आईं रंगीन नावें। एक में बैठकर देखिए। धनबाद से सड़क के रास्ते क़रीब 45\u00a0किमी।', tip: 'वह नाव चुनिए जिस पर सबसे ज़्यादा फूल हों, और कहिए कि लंबा चक्कर लगाए।' } },
  { id: 'patratu', n: 'Patratu Valley', img: 'patratu', k: ['falls'], d: 'This road refuses to go straight. It folds back on itself through the forest, all the way down to the reservoir. About 40\u00a0km from Ranchi.',
    when: [10, 3, 'October to March, windows down. Ranchi and the country around it are at their best then.', 'अक्टूबर से मार्च, गाड़ी की खिड़कियाँ खोलकर। राँची और आसपास का इलाक़ा तब सबसे अच्छा रहता है।'], far: [['Ranchi', 40, 'राँची']], pair: ['lake', 'hundru'],
    tip: 'Leave Ranchi around four with some hot dhuska, the city’s fried snack of rice and lentils. Then let the evening come down over the reservoir.',
    hi: { n: 'पतरातू घाटी', d: 'इस सड़क को सीधा चलना पसंद नहीं। जंगल के बीच बार-बार मुड़ती हुई यह जलाशय तक उतरती है। राँची से लगभग 40\u00a0किमी।', tip: 'शाम चार बजे के आसपास राँची से गरम धुस्का साथ लेकर निकलिए। यह चावल और दाल से बना वहाँ का मशहूर तला नाश्ता है। फिर जलाशय पर शाम को उतरते देखिए।' } },
  { id: 'deoghar', n: 'Deoghar', img: 'deoghar', k: ['must', 'art'], d: 'One of the twelve Jyotirlingas is here. The Baidyanath temple stands 72\u00a0ft tall, shaped like a lotus in bloom. About 15\u00a0km out of town, the three peaks of Trikut are named after Brahma, Vishnu and Mahesh.',
    when: [10, 3, 'October to March, the easy months for walking. In Shravan, the line of pilgrims carrying Ganga water from Sultanganj is said to stretch 108\u00a0km.', 'अक्टूबर से मार्च, जब पैदल घूमना आसान रहता है। सावन में सुल्तानगंज से गंगाजल लाने वालों की क़तार 108\u00a0किमी लंबी बताई जाती है।'], far: [['Ranchi', 240, 'राँची']], pair: ['maluti', 'parasnath'], more: ['trikut'],
    by: [
      ['Naulakha Temple', 'It cost nine lakh rupees, and the name has never let anyone forget. Rani Charushila gave it all, after losing her husband and her son.', 'नौलखा मंदिर', 'नौ लाख रुपये लगे थे, और नाम आज भी यही याद दिलाता है। पति और बेटे को खोने के बाद रानी चारुशीला ने यह सारा धन दिया था।'],
      ['Nandan Pahar', 'The little hill at the edge of town, for sunrise, sunset and a boat ride with the children.', 'नंदन पहाड़', 'शहर के किनारे की छोटी पहाड़ी। सूर्योदय, सूर्यास्त और बच्चों के साथ नाव की सैर के लिए।'],
      ['Tapovan', 'Sages are said to have meditated on this hill. Its caves are still there, and so is the temple of Taponath Mahadev.', 'तपोवन', 'कहते हैं इस पहाड़ी पर ऋषि तप करते थे। गुफाएँ आज भी हैं, और तपोनाथ महादेव का मंदिर भी।'],
      ['Basukinath', 'The pilgrimage is not over at Deoghar. It ends here, 43\u00a0km on.', 'बासुकीनाथ', 'तीर्थयात्रा देवघर में ख़त्म नहीं होती। वह 43\u00a0किमी आगे, यहाँ आकर पूरी होती है।'],
    ],
    tip: 'Climb Trikut with a local guide, because only two of the three peaks are thought safe to trek. It is about two hours to the top, and nobody is timing you.',
    hi: { n: 'देवघर', d: 'बारह ज्योतिर्लिंगों में से एक यहाँ है। बाबा बैद्यनाथ का मंदिर 72\u00a0फ़ीट ऊँचा है और खिलते कमल जैसा दिखता है। शहर से क़रीब 15\u00a0किमी दूर त्रिकूट की तीन चोटियाँ ब्रह्मा, विष्णु और महेश के नाम पर हैं।', tip: 'त्रिकूट पर किसी स्थानीय गाइड के साथ चढ़िए, क्योंकि तीन में से दो ही चोटियाँ चढ़ने के लिए सुरक्षित मानी जाती हैं। ऊपर तक क़रीब दो घंटे लगते हैं, और कोई घड़ी नहीं देख रहा।' } },
  { id: 'bhatinda', n: 'Bhatinda Falls', img: 'bhatinda', k: ['falls'], d: 'Here the river takes the stairs. They are made of rock, and they come down about 10\u00a0m. Dhanbad is only 14 or 15\u00a0km away, and in winter it brings its picnics here.',
    when: [8, 3, 'August to March, from nine in the morning to five. November to January is picnic season.', 'अगस्त से मार्च, सुबह नौ से शाम पाँच बजे तक। नवंबर से जनवरी पिकनिक का मौसम है।'], far: [['Dhanbad', 15, 'धनबाद']], pair: ['maithon', 'tenughat'], more: ['flow'],
    tip: 'Everyone comes for Christmas and New Year. Pick a quieter week, bring lunch, and keep off the wet rocks.',
    hi: { n: 'भटिंडा जलप्रपात', d: 'यहाँ नदी सीढ़ियों से उतरती है। सीढ़ियाँ पत्थर की हैं, कुल मिलाकर लगभग 10\u00a0मीटर। धनबाद बस 14–15\u00a0किमी दूर है, और सर्दियों में वहाँ के लोग पिकनिक के लिए यहीं आते हैं।', tip: 'क्रिसमस और नए साल पर सब यहीं आते हैं। कोई शांत हफ़्ता चुनिए, खाना साथ लाइए, और गीली चट्टानों से दूर रहिए।' } },
  { id: 'lake', n: 'Patratu Lake', img: 'lake', k: ['slow'], d: 'This is where all those bends were taking you. The reservoir sits at the foot of the valley road, and boats wait along the shore.',
    when: [10, 3, 'October to March, like the valley above it.', 'अक्टूबर से मार्च, ऊपर वाली घाटी की तरह।'], pair: ['patratu', 'hundru'],
    tip: 'Take the bends first and the boat second. The lake is your reward for the driving.',
    hi: { n: 'पतरातू झील', d: 'वे सारे मोड़ आपको यहीं ला रहे थे। घाटी की सड़क के नीचे यह जलाशय है, और किनारे पर नावें इंतज़ार करती हैं।', tip: 'पहले मोड़, फिर नाव। इतनी ड्राइव के बाद झील आपका इनाम है।' } },
  { id: 'dassam', n: 'Dassam Falls', img: 'dassam', k: ['falls'], d: 'The Kanchi river takes the rocky way down, about 44\u00a0m of it. It is roughly 40\u00a0km from Ranchi, and at its fullest from July to September.',
    when: [7, 9, 'July to September. The monsoon fills it up, and loud is the whole point.', 'जुलाई से सितंबर। बरसात इसे भर देती है, और असली मज़ा इसी शोर में है।'], far: [['Ranchi', 40, 'राँची']], pair: ['hundru', 'patratu'],
    tip: 'Come in the rains, keep well back from the edge, and just listen.',
    hi: { n: 'दशम जलप्रपात', d: 'काँची नदी ने नीचे जाने के लिए पथरीला रास्ता चुना, लगभग 44\u00a0मीटर का। यह राँची से क़रीब 40\u00a0किमी दूर है, और जुलाई से सितंबर तक सबसे भरा रहता है।', tip: 'बरसात में आइए, किनारे से दूर रहिए, और बस सुनिए।' } },
  { id: 'dalma', n: 'Dalma', img: 'dalma', k: ['wild'], d: 'You came for the elephants. The giant squirrels upstairs would like a word. A sanctuary since 1975, about 30\u00a0km from Jamshedpur.',
    when: [10, 2, 'October to February, when the Jamshedpur area is at its best.', 'अक्टूबर से फ़रवरी, जब जमशेदपुर का इलाक़ा सबसे अच्छा रहता है।'], far: [['Jamshedpur', 30, 'जमशेदपुर'], ['Ranchi', 100, 'राँची']], pair: ['ghatshila'], more: ['track'],
    tip: 'Walk slowly and keep looking up. End the day at Dimna Lake, at the foot of these hills, with nothing planned after it.',
    hi: { n: 'दलमा', d: 'आप हाथी देखने आए हैं, पर ऊपर पेड़ों पर विशाल गिलहरियाँ भी रहती हैं। उनसे भी मिलिए। 1975 से अभयारण्य, जमशेदपुर से लगभग 30\u00a0किमी।', tip: 'धीरे चलिए और ऊपर देखते रहिए। शाम इन्हीं पहाड़ियों के नीचे डिमना झील पर बिताइए, और उसके बाद का कोई काम मत रखिए।' } },
  { id: 'tiru', n: 'Tiru Falls', img: 'tiru', k: ['falls', 'wild'], d: 'Even Jharkhand Tourism calls it one of Ranchi’s best kept secrets. You are looking at the view from the top. From here the water drops roughly 300\u00a0ft into the forest.',
    when: [7, 2, 'July to February. The rains fill the falls, and they make the rocks slippery too.', 'जुलाई से फ़रवरी। बरसात झरने को भर देती है, और चट्टानों को फिसलन भरा भी बना देती है।'], pair: ['mccluskieganj', 'patratu'],
    tip: 'Stay well back from the wet rocks and the deep pools. The valley looks just as good from a dry, safe seat.',
    hi: { n: 'तिरू फ़ॉल', d: 'झारखंड पर्यटन भी इसे राँची के सबसे छिपे हुए ठिकानों में गिनता है। यह नज़ारा झरने के ऊपर से है। यहाँ से पानी लगभग 300\u00a0फ़ीट नीचे जंगल में गिरता है।', tip: 'गीली चट्टानों और गहरे कुंडों से दूर रहिए। सूखी, सुरक्षित जगह से भी घाटी उतनी ही सुंदर दिखती है।' } },
  { id: 'hazaribagh', n: 'Hazaribagh', img: 'hazaribagh', k: ['slow'], d: 'In the middle of town there is a lake in seven parts, each one spilling into the next. The third is the biggest, and the best seat for sunrise and sunset.',
    when: [1, 12, 'Any month. Canary Hill, about 3\u00a0km from town, is open to you in every season.', 'किसी भी महीने। शहर से क़रीब 3\u00a0किमी दूर कैनरी हिल हर मौसम में देखी जा सकती है।'], far: [['Ranchi', 93, 'राँची']], pair: ['isko', 'sanctuary'], more: ['padma'],
    tip: 'Take a boat out, then find a chair at the lakeside cafeteria. Save Canary Hill for last, when you can see the whole town from above.',
    hi: { n: 'हज़ारीबाग', d: 'शहर के बीचोंबीच सात हिस्सों वाली एक झील है, जिसका पानी एक से दूसरे में उतरता जाता है। तीसरा हिस्सा सबसे बड़ा है, और सूरज का निकलना और डूबना वहीं से सबसे अच्छा दिखता है।', tip: 'पहले नाव से झील घूमिए, फिर किनारे के कैफ़ेटेरिया में बैठ जाइए। कैनरी हिल आख़िर के लिए रखिए, वहाँ से पूरा शहर दिखता है।' } },
  { id: 'maluti', n: 'Maluti', img: 'maluti', k: ['art'], d: 'This one village in Dumka district once had 108 terracotta temples. 72 are still holding on.',
    far: [['Dumka', 55, 'दुमका']],
    tip: 'Skip the route. With 72 temples in one village, just wander. The next one will find you.',
    hi: { n: 'मलूटी', d: 'दुमका ज़िले के इस एक गाँव में कभी टेराकोटा के 108 मंदिर थे। 72 आज भी डटे हुए हैं।', tip: 'रास्ता तय मत कीजिए। एक ही गाँव में 72 मंदिर हैं, बस घूमते रहिए। अगला मंदिर ख़ुद मिल जाएगा।' } },
  { id: 'parasnath', n: 'Parasnath', img: 'parasnath', k: ['art'], d: 'In the rains, the clouds climb this one too. Forest covers the slopes, and open terrain data puts the top at about 1,375\u00a0m.',
    when: [10, 3, 'October to March is the best time in this district. Come in the rains if it is clouds you want.', 'इस ज़िले में अक्टूबर से मार्च सबसे अच्छा समय है। बादल देखने हों तो बरसात में आइए।'], far: [['Giridih', 35, 'गिरिडीह']], pair: ['maithon'],
    by: [
      ['Jain Museum, Madhuban', 'At the foot of the hill. Look for the telescope on the balcony, for finding the temple on the summit.', 'जैन संग्रहालय, मधुबन', 'पहाड़ के नीचे। बालकनी पर दूरबीन ढूँढिए, जिससे चोटी का मंदिर दिखता है।'],
      ['Surya Mandir, Giridih', 'A temple to the sun, shaped like a lotus, in the middle of a lake.', 'सूर्य मंदिर, गिरिडीह', 'झील के बीचोंबीच, कमल के आकार का सूर्य मंदिर।'],
    ],
    tip: 'Start early, walk slowly, and dress for cloud if you come in the rains.',
    hi: { n: 'पारसनाथ', d: 'बरसात में बादल भी इस पहाड़ी पर चढ़ते हैं। ढलानों पर जंगल है, और ऊँचाई के खुले आँकड़ों में चोटी लगभग 1,375\u00a0मीटर है।', tip: 'सुबह जल्दी निकलिए, धीरे चलिए, और बरसात में आएँ तो बादलों की तैयारी रखिए।' } },
  { id: 'betla', n: 'Betla', img: 'betla', k: ['wild'], d: 'About 232\u00a0sq\u00a0km where the elephants have right of way. Sloth bears and more than 200 species of birds share it with them.',
    when: [11, 3, 'November to March, when the park is at its best.', 'नवंबर से मार्च, जब उद्यान सबसे अच्छा रहता है।'], far: [['Daltonganj', 25, 'डाल्टनगंज'], ['Ranchi', 170, 'राँची']], pair: ['netarhat'],
    tip: 'Take the morning jeep safari, then see the ruined Palamu forts, about 3\u00a0km away. Stay the night nearby and listen to the forest after dark.',
    hi: { n: 'बेतला', d: 'लगभग 232\u00a0वर्ग\u00a0किमी का जंगल, जहाँ रास्ते पर पहला हक़ हाथियों का है। भालू और पक्षियों की 200 से ज़्यादा प्रजातियाँ भी यहीं रहती हैं।', tip: 'सुबह की जीप सफ़ारी लीजिए, फिर क़रीब 3\u00a0किमी दूर पलामू के क़िलों के खंडहर देखिए। रात पास ही रुकिए, और अँधेरे में जंगल को सुनिए।' } },
  { id: 'isko', n: 'Isko', img: 'museum', k: ['art', 'must'], d: 'People were painting this rock long before they painted these houses. It carries 30\u00a0m of bison, deer, frogs and patterns no one has deciphered. Sohrai wall art is believed to have grown out of them.',
    when: [10, 11, 'October and November, when the walls are painted again for Sohrai.', 'अक्टूबर और नवंबर, जब सोहराई के लिए दीवारें फिर से रंगी जाती हैं।'], far: [['Hazaribagh', 32, 'हज़ारीबाग']], more: ['cave', 'isko', 'painting'],
    tip: 'Come right after Diwali, when Sohrai begins and the women of these villages paint their walls. They are people’s homes, so ask before you take a picture.',
    hi: { n: 'इस्को', d: 'घरों की दीवारों से बहुत पहले लोगों ने इस चट्टान पर चित्र बनाए। 30\u00a0मीटर तक बाइसन, हिरण, मेंढक और ऐसी आकृतियाँ हैं जिन्हें कोई पढ़ नहीं पाया। माना जाता है कि सोहराई कला इन्हीं से निकली।', tip: 'दिवाली के ठीक बाद आइए, जब सोहराई आता है और इन गाँवों की महिलाएँ अपनी दीवारें रंगती हैं। ये लोगों के घर हैं, इसलिए तस्वीर लेने से पहले पूछ लीजिए।' } },
  { id: 'sanctuary', n: 'Hazaribagh Wildlife Sanctuary', img: 'sanctuary', k: ['wild'], d: 'The kings of Ramgarh once hunted here. Since 1955 it has belonged to the animals: sambar, sloth bears, nilgai, chital and wild boar, in about 184\u00a0sq\u00a0km of sal forest.',
    far: [['Ranchi', 135, 'राँची']], pair: ['hazaribagh', 'isko'],
    tip: 'Climb a watchtower, sit still, and wait. If one evening is not enough, ask about the Forest Rest House.',
    hi: { n: 'हज़ारीबाग वन्यजीव अभयारण्य', d: 'कभी रामगढ़ के राजा यहाँ शिकार करते थे। 1955 से यह जंगल जानवरों का है: सांभर, भालू, नीलगाय, चीतल और जंगली सूअर, लगभग 184\u00a0वर्ग\u00a0किमी के साल वन में।', tip: 'किसी वॉचटावर पर चढ़िए, चुपचाप बैठिए और इंतज़ार कीजिए। एक शाम कम लगे, तो वन विश्राम गृह के बारे में पूछ लीजिए।' } },
  { id: 'ghatshila', n: 'Ghatshila', img: 'ghatshila', k: ['slow', 'falls'], d: 'A riverside town on the Subarnarekha, made for doing very little. The forest hides small waterfalls like this one. About 45\u00a0km from Jamshedpur by road.',
    when: [10, 2, 'October to February, the best months for the Jamshedpur area.', 'अक्टूबर से फ़रवरी, जमशेदपुर के इलाक़े के सबसे अच्छे महीने।'], far: [['Jamshedpur', 45, 'जमशेदपुर']], pair: ['dalma'],
    by: [
      ['Gouri Kunj', 'The red-tiled house of Bibhutibhushan Bandopadhyay, who wrote Pather Panchali. He named it after his wife.', 'गौरी कुंज', '“पथेर पांचाली” के लेखक विभूतिभूषण बंद्योपाध्याय का लाल खपरैल वाला घर। नाम उन्होंने अपनी पत्नी के नाम पर रखा।'],
      ['Rankini Temple', 'Travellers once stopped here to ask for safe passage through the forest. About 35\u00a0km from Jamshedpur.', 'रंकिणी मंदिर', 'पुराने समय में राहगीर जंगल पार करने से पहले यहाँ अपनी सलामती माँगते थे। जमशेदपुर से क़रीब 35\u00a0किमी।'],
    ],
    tip: 'Save an evening for Burudih Lake, 9\u00a0km away, with hills all round it and pedal boats if you feel like it.',
    hi: { n: 'घाटशिला', d: 'स्वर्णरेखा के किनारे बसा शहर, जहाँ आराम ही सबसे बड़ा काम है। जंगल में ऐसे छोटे झरने छिपे हैं। जमशेदपुर से सड़क के रास्ते क़रीब 45\u00a0किमी।', tip: 'एक शाम बुरुडीह झील के नाम रखिए। 9\u00a0किमी दूर, चारों ओर पहाड़ियाँ, और मन हो तो पैडल बोट।' } },
  { id: 'tenughat', n: 'Tenughat Dam', img: 'tenughat', k: ['slow'], d: 'The Damodar was in a hurry until it met this wall. The dam is 166\u00a0ft high, and behind it lie 30\u00a0sq\u00a0km of calm water with boats on it.',
    when: [10, 3, 'October to March, the best time to visit.', 'अक्टूबर से मार्च, घूमने का सबसे अच्छा समय।'], far: [['Bokaro', 54, 'बोकारो']], pair: ['bhatinda', 'parasnath'],
    tip: 'Come early or come late, because morning and evening are when the view is at its best. Then ask for a boat.',
    hi: { n: 'तेनुघाट बाँध', d: 'दामोदर नदी बड़ी जल्दी में थी, फिर उसे यह दीवार मिली। बाँध 166\u00a0फ़ीट ऊँचा है, और उसके पीछे 30\u00a0वर्ग\u00a0किमी में ठहरा पानी है, जिस पर नावें चलती हैं।', tip: 'सुबह जल्दी आइए या शाम को, नज़ारा तभी सबसे सुंदर होता है। फिर एक नाव ले लीजिए।' } },
];

/* The short list under the gallery, for places that have no photo here yet: [name, filters, line, Hindi name, Hindi line].
   The name opens in Google Maps. To give one a photo and a story, move it up into PLACES. */
/* the top spots inside the two cities: name, line, Hindi name, Hindi line */
export const TOWN = {
  ranchi: [
    ['Pahari Mandir', '468 steps up, and then the whole city at your feet. Ranchi Lake waits below, with boats.', 'पहाड़ी मंदिर', '468 सीढ़ियाँ, और फिर पूरा शहर आपके क़दमों में। नीचे राँची झील है, नावों के साथ।'],
    ['Jagannath Temple', 'On its hill since 1691. Come for Rath Yatra, when the chariot rolls out and the fair begins.', 'जगन्नाथ मंदिर', '1691 से अपनी पहाड़ी पर। रथ यात्रा में आइए, जब रथ निकलता है और मेला लगता है।'],
    ['St. Mary’s Cathedral', 'Modelled on a church in Arlon, Belgium. It opened to worshippers on 3 October 1909.', 'सेंट मेरीज़ कैथेड्रल', 'बेल्जियम के आर्लों शहर के एक गिरजाघर की तर्ज़ पर बना। इसके दरवाज़े 3 अक्टूबर 1909 को खुले।'],
    ['Tribal Research Institute and Museum', 'Start here, with the heritage and traditions of Jharkhand’s tribal communities. The villages will mean more after it.', 'जनजातीय शोध संस्थान और संग्रहालय', 'शुरुआत यहीं से कीजिए। झारखंड के आदिवासी समाजों की विरासत और परंपराएँ यहाँ मिलती हैं।'],
    ['State Museum', 'Seven galleries, from old sculpture to the everyday life of the state’s tribes.', 'राज्य संग्रहालय', 'सात दीर्घाएँ, पुरानी मूर्तियों से लेकर यहाँ की जनजातियों के रोज़ के जीवन तक।'],
    ['Rock Garden', 'They took the rocks of Gonda Hill and made a garden out of them. Good for a picnic.', 'रॉक गार्डन', 'गोंडा पहाड़ी की चट्टानों से बना एक पूरा बाग़। पिकनिक के लिए बढ़िया।'],
  ],
  jamshedpur: [
    ['Jubilee Park', 'Tata Steel turned fifty and gave the city a park, modelled on the Vrindavan Gardens of Mysore.', 'जुबिली पार्क', 'टाटा स्टील पचास की हुई, तो उसने शहर को यह पार्क दिया, मैसूर के वृंदावन गार्डन की तर्ज़ पर।'],
    ['Tata Steel Zoological Park', 'Tigers, lions and leopards on 62 acres beside Jayanti Sarovar lake.', 'टाटा स्टील ज़ूलॉजिकल पार्क', 'जयंती सरोवर के किनारे 62 एकड़ में बाघ, शेर और तेंदुए।'],
    ['Bhuvaneshwari Temple', 'A South Indian gateway, 64 feet tall, standing over Telco. Stay a minute for the view of the town.', 'भुवनेश्वरी मंदिर', 'टेल्को में खड़ा 64 फ़ीट ऊँचा दक्षिण भारतीय गोपुरम। शहर का नज़ारा देखे बिना मत लौटिए।'],
    ['Jamshedpur Coin Museum', 'Money made of gold, and money made of stone. Both are in here.', 'जमशेदपुर सिक्का संग्रहालय', 'सोने के सिक्के भी, और पत्थर के सिक्के भी। दोनों यहीं मिलेंगे।'],
    ['Gopal Maidan flower show', 'In the last days of December, the steel city shows off its roses, dahlias and bonsai.', 'गोपाल मैदान की पुष्प प्रदर्शनी', 'दिसंबर के आख़िरी दिनों में इस्पात का शहर अपने गुलाब, डहेलिया और बोनसाई सजाता है।'],
    ['Bistupur and Sakchi markets', 'Bistupur for clothes and souvenirs, Sakchi for spices and crafts, and litti chokha for you.', 'बिष्टुपुर और साकची बाज़ार', 'कपड़ों और निशानियों के लिए बिष्टुपुर, मसालों और हस्तशिल्प के लिए साकची, और आपके लिए लिट्टी चोखा।'],
  ],
};
export const MORE = [
  ['Jonha Falls', 'falls', 'Around 500 steps down to the water, with a Buddha temple for company. About 40\u00a0km from Ranchi.', 'जोन्हा जलप्रपात', 'पानी तक क़रीब 500 सीढ़ियाँ, और साथ में बुद्ध का मंदिर। राँची से लगभग 40\u00a0किमी।'],
  ['Lodh Falls', 'falls wild', 'You hear it well before you see it. Deep in the forest, about 60\u00a0km from Netarhat.', 'लोध जलप्रपात', 'दिखने से बहुत पहले इसकी आवाज़ आती है। घने जंगल में, नेतरहाट से लगभग 60\u00a0किमी।'],
  ['Nakta Hill', 'art slow', 'Green hills on every side and McCluskieganj’s old bungalows close by.', 'नकटा पहाड़', 'चारों ओर हरी पहाड़ियाँ, और पास ही मैक्लुस्कीगंज के पुराने बंगले।'],
  ['Suga Bandh', 'falls', 'A waterfall right on the way from Netarhat to Betla, so there is no excuse to drive past.', 'सुगा बाँध', 'नेतरहाट से बेतला के रास्ते में ही पड़ने वाला झरना, इसलिए न रुकने का कोई बहाना नहीं।'],
  ['Panchghagh Falls', 'falls', 'The Banai river splits into five and falls five times. About 50\u00a0km from Ranchi.', 'पंचघाघ जलप्रपात', 'बनई नदी पाँच धाराओं में बँटकर पाँच बार गिरती है। राँची से लगभग 50\u00a0किमी।'],
  ['Deori Temple', 'art', 'A goddess with sixteen arms, in a temple whose stones lock together without cement. About 60\u00a0km from Ranchi.', 'देवड़ी मंदिर', 'सोलह भुजाओं वाली देवी, और बिना सीमेंट के आपस में जुड़े पत्थरों का मंदिर। राँची से लगभग 60\u00a0किमी।'],
  ['Dimna Lake', 'slow', 'Fog on the hills from November to February, and boats when it lifts. 13\u00a0km from Jamshedpur.', 'डिमना झील', 'नवंबर से फ़रवरी तक पहाड़ियों पर कोहरा, और छँटे तो नावें। जमशेदपुर से 13\u00a0किमी।'],
  ['Topchanchi Lake', 'slow wild', 'Green hillocks, palash forest and a great many birds. About 37\u00a0km from Dhanbad.', 'तोपचांची झील', 'हरी पहाड़ियाँ, पलाश के जंगल और ढेर सारे पक्षी। धनबाद से लगभग 37\u00a0किमी।'],
  ['Massanjore Dam', 'slow', 'They also call it the Canada Dam, because Lester Pearson of Canada opened it. About 30\u00a0km from Dumka.', 'मसानजोर बाँध', 'इसे कनाडा डैम भी कहते हैं, क्योंकि इसका उद्घाटन कनाडा के लेस्टर पियर्सन ने किया था। दुमका से लगभग 30\u00a0किमी।'],
  ['Usri Falls', 'falls', 'A picnic favourite in the forest, 13\u00a0km from Giridih on the road to Tundi.', 'उसरी जलप्रपात', 'जंगल के बीच पिकनिक की पसंदीदा जगह, टुंडी के रास्ते पर गिरिडीह से 13\u00a0किमी।'],
  ['Moti Jharna', 'falls', 'Three cascades, one after another, 50\u00a0m in all. Near Maharajpur in Sahibganj.', 'मोती झरना', 'एक के बाद एक तीन धाराएँ, कुल 50\u00a0मीटर। साहिबगंज में महाराजपुर के पास।'],
  ['Tagore Hill', 'art slow', 'Rabindranath’s elder brother Jyotirindranath settled here in 1912. It is in Morabadi, inside Ranchi.', 'टैगोर हिल', 'रवींद्रनाथ के बड़े भाई ज्योतिरिंद्रनाथ 1912 में यहीं बस गए थे। राँची के मोरहाबादी में।'],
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
      ['Ranchi', 'Your basecamp. Sleep here, wander out, and be back in time for chai.', null, 'Pack light, start early', 'flower', 'राँची', 'आपका ठिकाना। यहीं ठहरिए, घूमने निकलिए और चाय तक लौट आइए।', 'सामान कम, सुबह जल्दी'],
      ['Patratu Valley', 'About 40\u00a0km from Ranchi, on a road that has never met a straight line.', 'patratu', '', '', 'पतरातू घाटी', 'राँची से लगभग 40\u00a0किमी, ऐसी सड़क पर जो सीधी चलना नहीं जानती।', ''],
      ['Hundru Falls', 'The Subarnarekha takes a 98\u00a0m leap here.', 'gorge', '', '', 'हुंडरू जलप्रपात', 'यहाँ स्वर्णरेखा 98\u00a0मीटर की छलाँग लगाती है।', ''],
      ['Dassam Falls', 'The Kanchi river in a hurry. Fullest from July to September.', 'dassam', '', '', 'दशम जलप्रपात', 'यहाँ काँची नदी जल्दी में है। जुलाई से सितंबर तक सबसे ज़्यादा पानी।', ''],
      ['Jonha Falls', 'About 40\u00a0km from Ranchi. End here and you can still be in town by night.', null, 'One more, before home', 'falls', 'जोन्हा जलप्रपात', 'राँची से लगभग 40\u00a0किमी। आख़िरी झरना देखिए और रात तक शहर लौट आइए।', 'घर से पहले एक और'],
    ],
  },
  {
    n: 'Highlands, Pines & Wild Sal', days: 4, hi: 'ऊँचे पठार, चीड़ और साल के जंगल',
    s: [
      ['Netarhat', 'About 3,500\u00a0ft up and cool all year, so the shawl comes along. 150\u00a0km from Ranchi.', 'avenue', '', '', 'नेतरहाट', 'लगभग 3,500\u00a0फ़ीट ऊपर और साल भर ठंडा, इसलिए शॉल साथ चलेगी। राँची से 150\u00a0किमी।', 'शॉल साथ रखिए'],
      ['Magnolia Point', 'Front-row seats for the sunset.', 'sunset', '', '', 'मैगनोलिया पॉइंट', 'सूर्यास्त के लिए सबसे आगे की सीट।', ''],
      ['Lodh Falls', '60\u00a0km from Netarhat, in the forest.', null, 'You hear it first', 'falls', 'लोध जलप्रपात', 'नेतरहाट से 60\u00a0किमी, जंगल के बीच।', 'पहले आवाज़ आती है'],
      ['Betla National Park', 'Elephant country, about 232\u00a0sq\u00a0km of it. Stop at Suga Bandh on the way.', 'betla', '', '', 'बेतला राष्ट्रीय उद्यान', 'हाथियों का इलाक़ा, लगभग 232\u00a0वर्ग\u00a0किमी। रास्ते में सुगा बाँध पर रुकिए।', ''],
    ],
  },
  {
    n: 'The Cool Twin & Scroll Village', days: 3, hi: 'जमशेदपुर और चित्रकथाओं का गाँव',
    s: [
      ['Jamshedpur', 'The cool twin. A planned city built around a steelworks, and greener than that sounds.', null, 'Meet me at the park', 'wheel', 'जमशेदपुर', 'ज़िंदादिल जुड़वाँ। इस्पात के कारख़ाने के चारों ओर योजना से बसा शहर, और सोच से ज़्यादा हरा।', 'पार्क में मिलते हैं'],
      ['Dimna Lake', '13\u00a0km out of town, at the foot of the Dalma hills. Nothing to rush for, which is the point.', null, 'Fog on the water, tea in hand', 'river', 'डिमना झील', 'शहर से 13\u00a0किमी, दलमा की पहाड़ियों के नीचे। यहाँ किसी बात की जल्दी नहीं, और यही इसकी ख़ूबी है।', 'पानी पर कोहरा, हाथ में चाय'],
      ['Dalma Hills', 'A sanctuary for elephants since 1975. Go slowly. They live here.', 'track', '', '', 'दलमा की पहाड़ियाँ', '1975 से हाथियों का अभयारण्य। धीरे चलिए, यह उनका घर है।', ''],
      ['Ghatshila', 'A riverside town on the Subarnarekha that will not hurry you.', 'ghatshila', '', '', 'घाटशिला', 'स्वर्णरेखा के किनारे बसा शहर, जहाँ किसी को जल्दी नहीं।', 'यहाँ ज़रा ठहरिए'],
      ['Amadubi', 'The village of the Paitkar scroll painters, where every scroll has a song.', null, 'Ask for the song', 'scroll', 'अमाडुबी', 'पाइटकर चित्रकथाएँ बनाने वालों का गाँव, जहाँ हर चित्रकथा का अपना गीत है।', 'गीत भी सुनिए'],
    ],
  },
];

/* The two postcards beside the opening line: photo key and what is written on them. */
export const DAK = [['gorge', 'The Hundru cascades', 'हुंडरू के झरने'], ['sunset', 'Queen of Chotanagpur', 'छोटानागपुर की रानी']];

/* The year: [name, note, first month, last month, kind, Hindi name, Hindi note].
   kind 's' is a season, 'f' a festival. A run past December wraps round. */
export const YEAR = [
  ['Cool, clear days', 'Shawl weather. Best for Ranchi, Deoghar and walking', 10, 3, 's', 'ठंडे, साफ़ दिन', 'शॉल का मौसम। राँची, देवघर और पैदल घूमने के लिए सबसे अच्छे'],
  ['Waterfalls at their fullest', 'Dassam and the falls around Ranchi, showing off', 7, 9, 's', 'झरनों में सबसे ज़्यादा पानी', 'दशम और राँची के आसपास के झरने, पूरे ज़ोर पर'],
  ['Fog on the Dalma hills', 'Seen from Dimna Lake, tea in hand', 11, 2, 's', 'दलमा की पहाड़ियों पर कोहरा', 'डिमना झील से देखिए, हाथ में चाय लेकर'],
  ['Sarhul', 'The festival of flowers, at the start of spring', 3, 4, 'f', 'सरहुल', 'वसंत की शुरुआत में फूलों का पर्व'],
  ['Chhau at Chaitra Parva', 'Masked dance in Seraikela', 3, 4, 'f', 'चैत्र पर्व का छऊ', 'सरायकेला में मुखौटों का नृत्य'],
  ['Shravani Mela', 'A month of pilgrims at Baidyanath temple, Deoghar', 7, 8, 'f', 'श्रावणी मेला', 'देवघर के बैद्यनाथ मंदिर में महीने भर तीर्थयात्री'],
  ['Karma', 'Late in the monsoon', 8, 9, 'f', 'करमा', 'बरसात के आख़िरी दिनों में'],
  ['Sohrai', 'After the harvest, when the walls get their colour back', 10, 11, 'f', 'सोहराई', 'फ़सल के बाद, जब दीवारों पर रंग लौटते हैं'],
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

/* The filters: [key, name, Hindi name, how the trip finder says it, the same in Hindi].
   The names come from the first version of this site. */
export const KINDS = [
  ['must', 'Not to miss', 'ज़रूर देखें', 'the must-sees', 'सबसे ख़ास'],
  ['falls', 'Waterfalls & valleys', 'झरने और घाटियाँ', 'falls & valleys'],
  ['wild', 'Deep wilds', 'घने जंगल'],
  ['slow', 'Slow life', 'फ़ुर्सत के ठिकाने'],
  ['art', 'Art & peaks', 'कला और पहाड़'],
];

export const MONTHS = {
  en: 'January February March April May June July August September October November December'.split(' '),
  hi: 'जनवरी फ़रवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर'.split(' '),
};

export const LICENCES = {
  by4: ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0'],
  sa4: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'],
  px: ['Pexels', 'https://www.pexels.com/license/'],
  us: ['Unsplash', 'https://unsplash.com/license'],
  sa3: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0'],
};

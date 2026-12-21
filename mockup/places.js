/* Places shown in "Where to go". Swap a photo by changing img, alt and cr together. Set img and cr to null to show a labelled empty slot.
   cr = [caption, photographer, licence key, file name on Wikimedia Commons] */
const PLACES = [
  {
    n: 'Dassam Falls', img: 'dassam.jpg', c: 'var(--red)', k: ['Waterfalls'], pos: '42% 40%',
    alt: 'The Kanchi river falling over broad steps of rock at Dassam Falls, with visitors on the rocks below',
    d: 'The Kanchi river drops about 44\u00a0m over broken rock. It is roughly 40\u00a0km from Ranchi, and fullest from July to September.',
    cr: ['Dassam Falls, Ranchi district', 'Kingshuk Mondal', 'by4', 'Dassam Falls, Jharkhand, India 02.jpg'],
  },
  {
    n: 'Netarhat', img: 'netarhat.jpg', c: 'var(--lime)', t: 'var(--maroon)', k: ['Hills'], pos: '44% 50%',
    alt: 'A painted statue of two seated figures against the setting sun at Netarhat',
    d: 'People call it the Queen of Chotanagpur. It sits at about 3,500\u00a0ft and stays cool all year. Be at Magnolia Point for sunset.',
    cr: ['Sunset at Netarhat', 'Noukayami', 'sa4', 'Sunsetttt.jpg'],
  },
  {
    n: 'Betla', img: 'betla.jpg', c: 'var(--sal)', k: ['Wildlife'], pos: '49% 60%',
    alt: 'Two gaur, large wild oxen, in dry forest in Betla National Park',
    d: 'A national park of about 232\u00a0sq km, with elephants, sloth bears and more than 200 species of birds.',
    cr: ['Gaur in Betla National Park', 'Marian kispotta', 'sa4', 'Wild gaur.jpg'],
  },
  {
    n: 'Isko', img: 'isko.jpg', c: 'var(--maroon)', k: ['Painted villages'],
    alt: 'Red and white leaves on a black stem, painted on a mud wall at Isko',
    d: 'Mud walls in this Hazaribagh village carry Munda Sohrai paintings. The painted rock shelter close by is a protected site.',
    cr: ['Sohrai painting at Isko village, Hazaribagh', 'Kingshuk Mondal', 'by4', 'A Munda tribesman sitting in front of wall decorated with Munda style Sohrai Painting at Isko Village, Hazaribagh.jpg'],
  },
  {
    n: 'Maluti', img: 'maluti.jpg', c: 'var(--red)', k: ['Temples'], pos: '22% 50%',
    alt: 'A cluster of small terracotta temples in Maluti village',
    d: 'This village in Dumka district once had 108 terracotta temples. 72 are still standing.',
    cr: ['Temples at Maluti, Dumka district', 'amitabho58', 'sa3', '"1. Cluster Of Temples in the village of Maluti in the Dumka district of Jharkhand.jpg'],
  },
  {
    n: 'Patratu', img: 'patratu.jpg', c: 'var(--sal)', k: ['Hills'], pos: '40% 60%',
    alt: 'A road bending through forested hills at Patratu, with the reservoir beyond',
    d: 'The valley road folds back on itself through the forest, down towards the reservoir. It is about 40\u00a0km from Ranchi.',
    cr: ['Patratu Valley, Ramgarh district', 'TribhuwanKumar', 'sa4', 'Patratu valley.jpg'],
  },
  {
    n: 'Dalma', img: 'dalma.jpg', c: 'var(--lime)', t: 'var(--maroon)', k: ['Wildlife', 'Hills'], pos: '40% 45%',
    alt: 'An Indian giant squirrel feeding in a tree in Dalma Wildlife Sanctuary',
    d: 'An elephant sanctuary since 1975, about 30\u00a0km from Jamshedpur. Look up as well, because giant squirrels live in these trees.',
    cr: ['Indian giant squirrel in Dalma Wildlife Sanctuary', 'Joydeep 87', 'sa4', 'Time For Lunch.jpg'],
  },
];

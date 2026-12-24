// Kotha word bank, year 1 part 10. word|part of speech|Bangla|example sentence
const VOCAB10 = {
'Cooking': { A2: `
chop|verb|কুচি কুচি করে কাটা|Chop the onions.
stir|verb|নাড়া|Stir the curry slowly.
pour|verb|ঢালা|Pour the tea into cups.
peel|verb|খোসা ছাড়ানো|Peel the potatoes.
pan|noun|কড়াই, প্যান|Heat the pan first.
pot|noun|হাঁড়ি|Cook the rice in a pot.
knife|noun|ছুরি|Be careful with the knife.`, B1: `
grill|verb|ঝলসানো|Grill the chicken.
sour|adj|টক|Tamarind is sour.
bitter|adj|তেতো|Bitter gourd is healthy.
mash|verb|ভর্তা করা|Mash the potatoes with mustard oil.
grind|verb|বাটা|Grind the spices.`, B2: `
marinate|verb|মশলা মাখিয়ে রাখা|Marinate the meat overnight.
simmer|verb|মৃদু আঁচে ফোটানো|Let the dal simmer.
garnish|verb|সাজানো|Garnish with coriander.
bland|adj|স্বাদহীন|The soup is bland.
savoury|adj|নোনতা|I prefer savoury snacks.
homemade|adj|ঘরে তৈরি|Homemade food is healthier.` },
'Hospital and body': { A2: `
`, B1: `
bleed|verb|রক্তপাত হওয়া|My finger is bleeding.
bruise|noun|কালশিটে দাগ|I have a bruise on my arm.
sprain|verb|মচকানো|I sprained my ankle.
ambulance|noun|অ্যাম্বুলেন্স|Call an ambulance!
allergy|noun|অ্যালার্জি|I have a dust allergy.
dizzy|adj|মাথা ঘোরা|I feel dizzy.`, B2: `
surgeon|noun|শল্যচিকিৎসক|The surgeon operated quickly.
`, C1: `
outpatient|noun|বহির্বিভাগের রোগী|She is an outpatient.
preventive care|noun|প্রতিরোধমূলক চিকিৎসা|Preventive care saves money.` },
'Home and household': { A1: `
`, A2: `
sofa|noun|সোফা|We sat on the sofa.
`, B1: `
tidy|adj|গোছানো|Keep your room tidy.
messy|adj|অগোছালো|My desk is messy.
sweep|verb|ঝাড়ু দেওয়া|Sweep the floor.
mop|verb|মোছা|Mop the kitchen floor.
`, B2: `
cramped|adj|ঠাসাঠাসি|The room is cramped.
household chores|noun|ঘরের কাজ|Share the household chores.
` },
'Nature and landscape': { A2: `
island|noun|দ্বীপ|Saint Martin's is an island.
lake|noun|হ্রদ|Kaptai Lake is beautiful.
hill|noun|টিলা|Tea grows on the hills.
`, B1: `
valley|noun|উপত্যকা|The village is in a valley.
waterfall|noun|জলপ্রপাত|We visited a waterfall.
desert|noun|মরুভূমি|The Sahara is a desert.
sunrise|noun|সূর্যোদয়|We watched the sunrise.
sunset|noun|সূর্যাস্ত|The sunset was amazing.
landscape|noun|ভূদৃশ্য|The landscape is flat.`, B2: `
cliff|noun|খাড়া পাহাড়|Don't go near the cliff.
riverbank|noun|নদীর তীর|We sat on the riverbank.
mangrove|noun|ম্যানগ্রোভ|Mangroves protect the coast.
wetland|noun|জলাভূমি|Haors are large wetlands.
unspoilt|adj|অক্ষত, অবিকৃত|The island is unspoilt.`, C1: `
estuary|noun|মোহনা|The river meets the sea at the estuary.
terrain|noun|ভূখণ্ড|The terrain is hilly.
silt|noun|পলি|Silt makes the soil fertile.` },
'Sports and games': { A2: `
football|noun|ফুটবল|We play football after school.
cricket|noun|ক্রিকেট|Cricket is very popular here.
badminton|noun|ব্যাডমিন্টন|We play badminton in winter.
score|verb|গোল/রান করা|He scored a goal.
`, B1: `
stadium|noun|স্টেডিয়াম|The stadium was full.
referee|noun|রেফারি|The referee blew the whistle.
champion|noun|চ্যাম্পিয়ন|They are the champions.
compete|verb|প্রতিযোগিতা করা|Ten teams compete.
draw|noun|ড্র|The match ended in a draw.`, B2: `
tournament|noun|টুর্নামেন্ট|We won the tournament.
opponent|noun|প্রতিপক্ষ|Respect your opponent.
fitness level|noun|শারীরিক সক্ষমতা|Improve your fitness level.
extreme sports|noun|বিপজ্জনক খেলা|Extreme sports are risky.` },
'Music and art': { A2: `
sing|verb|গাওয়া|She sings beautifully.
guitar|noun|গিটার|I'm learning the guitar.
drawing|noun|আঁকা ছবি|I like drawing.`, B1: `
band|noun|ব্যান্ড|My favourite band is from Dhaka.
lyrics|noun|গানের কথা|The lyrics are beautiful.
melody|noun|সুর|I love the melody.
instrument|noun|বাদ্যযন্ত্র|Do you play an instrument?`, B2: `
folk music|noun|লোকসংগীত|Baul is a kind of folk music.
classical music|noun|উচ্চাঙ্গ সংগীত|He studies classical music.
sculpture|noun|ভাস্কর্য|There's a sculpture in the park.
creativity|noun|সৃজনশীলতা|Art builds creativity.
`, C1: `
contemporary art|noun|সমকালীন শিল্প|Contemporary art is hard to understand.
patron|noun|পৃষ্ঠপোষক|Kings were patrons of art.
` }
};
for (const [topic, lv] of Object.entries(VOCAB10)) { VOCAB_SRC[topic] = VOCAB_SRC[topic] || {}; for (const [level, txt] of Object.entries(lv)) { VOCAB_SRC[topic][level] = (VOCAB_SRC[topic][level] || '') + '\n' + txt; for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) VOCAB.push([p[0].trim(), p[1].trim(), p[2].trim(), p[3].trim(), level, topic]); } } }

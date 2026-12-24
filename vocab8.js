// Kotha word bank, year 1 part 8. word|part of speech|Bangla|example sentence
const VOCAB8 = {
'Bangladesh life': { A2: `
rickshaw|noun|রিকশা|We took a rickshaw to the market.
river|noun|নদী|The Padma is a huge river.
village|noun|গ্রাম|My grandparents live in a village.
festival|noun|উৎসব|Pohela Boishakh is a big festival.
crowded|adj|ভিড়পূর্ণ|Dhaka is very crowded.
monsoon|noun|বর্ষাকাল|The monsoon brings heavy rain.
boat|noun|নৌকা|We crossed the river by boat.
fish|noun|মাছ|Hilsa is our national fish.`, B1: `
traffic jam|noun|যানজট|I was stuck in a traffic jam for two hours.
garment factory|noun|পোশাক কারখানা|She works in a garment factory.
remittance|noun|প্রবাসী আয়|Remittance helps many families.
flood-prone|adj|বন্যাপ্রবণ|Many areas are flood-prone.
rural|adj|গ্রামীণ|Rural life is quieter.
urban|adj|শহুরে|Urban areas are growing fast.
heritage site|noun|ঐতিহ্যবাহী স্থান|Paharpur is a heritage site.
mother tongue|noun|মাতৃভাষা|Bangla is my mother tongue.` },
'Clothes and fashion': { A1: `
shirt|noun|শার্ট|He wears a white shirt.
dress|noun|পোশাক, জামা|She bought a new dress.
shoes|noun|জুতা|My shoes are old.
hat|noun|টুপি|Wear a hat in the sun.
coat|noun|কোট|It's cold; take your coat.`, A2: `
trousers|noun|প্যান্ট|These trousers are too long.
jacket|noun|জ্যাকেট|I need a warm jacket.
wear|verb|পরা|What will you wear?
try on|verb|পরে দেখা|Can I try this on?
fit|verb|মাপে হওয়া|The shirt doesn't fit.
size|noun|মাপ|What size are you?
cotton|noun|সুতি|Cotton is good for hot weather.`, B1: `
fashionable|adj|ফ্যাশনেবল|She is very fashionable.
casual|adj|সাধারণ, ঘরোয়া|I prefer casual clothes.
formal|adj|আনুষ্ঠানিক|Wear formal clothes to the interview.
second-hand|adj|পুরোনো, ব্যবহৃত|I buy second-hand books.
brand|noun|ব্র্যান্ড|Which brand is this?
trend|noun|প্রবণতা|Fashion trends change quickly.`, B2: `
fast fashion|noun|দ্রুত বদলানো ফ্যাশন|Fast fashion harms the environment.
textile waste|noun|বস্ত্র বর্জ্য|Textile waste is a big problem.
handloom|noun|তাঁত|Jamdani is woven on a handloom.
outdated|adj|সেকেলে|That style is outdated.` },
'Personality': { A2: `
kind|adj|দয়ালু|My teacher is very kind.
funny|adj|মজার|He is really funny.
shy|adj|লাজুক|She is shy with new people.
lazy|adj|অলস|Don't be lazy.
polite|adj|ভদ্র|Be polite to everyone.
rude|adj|অভদ্র|That was rude.
clever|adj|চালাক, বুদ্ধিমান|She's a clever student.`, B1: `
confident|adj|আত্মবিশ্বাসী|Be confident in the exam.
honest|adj|সৎ|He is an honest man.
patient|adj|ধৈর্যশীল|Teachers must be patient.
generous|adj|উদার|My uncle is very generous.
selfish|adj|স্বার্থপর|Don't be selfish.
hard-working|adj|পরিশ্রমী|She is hard-working.
reliable|adj|নির্ভরযোগ্য|He is reliable.
easy-going|adj|সহজ স্বভাবের|My father is easy-going.`, B2: `
ambitious|adj|উচ্চাকাঙ্ক্ষী|She is very ambitious.
stubborn|adj|একগুঁয়ে|He's too stubborn to change.
outgoing|adj|মিশুক|Outgoing people make friends fast.
sensitive|adj|সংবেদনশীল|She is sensitive to criticism.
determined|adj|দৃঢ়প্রতিজ্ঞ|I'm determined to pass.
down-to-earth|adj|সাদামাটা, বাস্তববাদী|She's famous but down-to-earth.
modest|adj|বিনয়ী|He is modest about his success.`, C1: `
conscientious|adj|কর্তব্যনিষ্ঠ|A conscientious worker checks everything.
introverted|adj|অন্তর্মুখী|Introverted people enjoy quiet time.
resilient|adj|সহনশীল|Children are resilient.
compassionate|adj|সহানুভূতিশীল|Nurses are compassionate.
arrogant|adj|অহংকারী|He sounds arrogant.` },
'Crime and law': { B1: `
crime|noun|অপরাধ|Crime is rising in the city.
police|noun|পুলিশ|Call the police!
steal|verb|চুরি করা|Someone stole my phone.
thief|noun|চোর|The thief ran away.
arrest|verb|গ্রেপ্তার করা|The police arrested him.
law|noun|আইন|Everyone must follow the law.
fine|noun|জরিমানা|He paid a fine for speeding.
prison|noun|কারাগার|He was sent to prison.`, B2: `
court|noun|আদালত|The case went to court.
judge|noun|বিচারক|The judge gave a decision.
witness|noun|সাক্ষী|Was there a witness?
evidence|noun|প্রমাণ|There was not enough evidence.
punishment|noun|শাস্তি|The punishment was too harsh.
victim|noun|ভুক্তভোগী|Help the victims.
fraud|noun|প্রতারণা|Online fraud is common.
bribery|noun|ঘুষ|Bribery is illegal.`, C1: `
deterrent|noun|প্রতিরোধক|Is prison a deterrent?
rehabilitation|noun|পুনর্বাসন|Rehabilitation helps prisoners change.
offender|noun|অপরাধী|Young offenders need support.
legislation|noun|আইন প্রণয়ন|New legislation protects workers.
cybercrime|noun|সাইবার অপরাধ|Cybercrime is growing fast.
enforce|verb|প্রয়োগ করা|The police must enforce the law.` },
'Space and science': { B1: `
planet|noun|গ্রহ|Earth is a planet.
moon|noun|চাঁদ|The moon is full tonight.
star|noun|তারা|I can see many stars.
experiment|noun|পরীক্ষা|We did an experiment in class.
scientist|noun|বিজ্ঞানী|She wants to be a scientist.
discover|verb|আবিষ্কার করা|Who discovered gravity?`, B2: `
astronaut|noun|নভোচারী|Astronauts live on the space station.
satellite|noun|উপগ্রহ|Bangabandhu-1 is a satellite.
orbit|verb|প্রদক্ষিণ করা|The moon orbits the Earth.
gravity|noun|মাধ্যাকর্ষণ|Gravity keeps us on the ground.
laboratory|noun|গবেষণাগার|The laboratory is on the second floor.
hypothesis|noun|অনুমান|Test your hypothesis.
breakthrough|noun|যুগান্তকারী আবিষ্কার|It was a medical breakthrough.`, C1: `
space exploration|noun|মহাকাশ অনুসন্ধান|Space exploration is very expensive.
colonise|verb|উপনিবেশ স্থাপন করা|Could humans colonise Mars?
telescope|noun|দূরবীক্ষণ যন্ত্র|The telescope shows distant galaxies.
galaxy|noun|ছায়াপথ|Our galaxy is the Milky Way.
peer review|noun|সমকক্ষ পর্যালোচনা|Studies need peer review.` },
'Advertising and shopping': { B1: `
advertisement|noun|বিজ্ঞাপন|I saw an advertisement on TV.
customer|noun|ক্রেতা|The customer is always right.
discount|noun|ছাড়|There's a 20% discount.
receipt|noun|রসিদ|Keep your receipt.
refund|noun|টাকা ফেরত|Can I get a refund?
bargain|noun|সস্তায় ভালো জিনিস|This shirt was a bargain.
online shopping|noun|অনলাইন কেনাকাটা|Online shopping is popular.`, B2: `
consumer|noun|ভোক্তা|Consumers want lower prices.
persuade|verb|রাজি করানো|Adverts persuade us to buy.
target audience|noun|লক্ষ্য দর্শক|Children are the target audience.
impulse buying|noun|হঠাৎ কেনাকাটা|Sales cause impulse buying.
loyal customer|noun|বিশ্বস্ত ক্রেতা|Shops reward loyal customers.
commercial|adj|বাণিজ্যিক|It's a commercial success.
consumerism|noun|ভোগবাদ|Consumerism is growing fast.`, C1: `
endorse|verb|প্রচার করা, সমর্থন দেওয়া|Cricketers endorse many products.
misleading|adj|বিভ্রান্তিকর|The advert was misleading.
materialistic|adj|বস্তুবাদী|Society is becoming materialistic.
gimmick|noun|চমক|It's just a marketing gimmick.` },
'Feelings 2': { B1: `
proud|adj|গর্বিত|I'm proud of you.
grateful|adj|কৃতজ্ঞ|I'm grateful for your help.
jealous|adj|ঈর্ষান্বিত|He was jealous of his brother.
embarrassed|adj|লজ্জিত|I felt embarrassed.
lonely|adj|একাকী|She feels lonely in the city.
relieved|adj|স্বস্তি পাওয়া|I was relieved to pass.
disappointed|adj|হতাশ|I'm disappointed with my score.
confused|adj|বিভ্রান্ত|I'm confused about the rules.`, B2: `
overwhelmed|adj|অভিভূত|I felt overwhelmed by work.
frustrated|adj|বিরক্ত, হতাশ|I get frustrated in traffic.
anxious|adj|উদ্বিগ্ন|I'm anxious about the exam.
thrilled|adj|অত্যন্ত আনন্দিত|I was thrilled with the news.
homesick|adj|বাড়ির জন্য মন খারাপ|Students abroad get homesick.
nostalgic|adj|স্মৃতিকাতর|Old songs make me nostalgic.`, C1: `
apprehensive|adj|শঙ্কিত|I'm apprehensive about moving.
elated|adj|উল্লসিত|She was elated by her result.
indifferent|adj|উদাসীন|He was indifferent to the news.
resentful|adj|বিরক্ত, ক্ষুব্ধ|Workers felt resentful.` }
};
for (const [topic, lv] of Object.entries(VOCAB8)) { VOCAB_SRC[topic] = VOCAB_SRC[topic] || {}; for (const [level, txt] of Object.entries(lv)) { VOCAB_SRC[topic][level] = (VOCAB_SRC[topic][level] || '') + '\n' + txt; for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) VOCAB.push([p[0].trim(), p[1].trim(), p[2].trim(), p[3].trim(), level, topic]); } } }

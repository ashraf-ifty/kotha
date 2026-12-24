// Kotha word bank, year 1 part 5. word|part of speech|Bangla|example sentence
const VOCAB5 = {
'Body and senses': { A1: `
head|noun|মাথা|My head hurts.
eye|noun|চোখ|She has brown eyes.
ear|noun|কান|I hurt my ear.
mouth|noun|মুখ|Open your mouth, please.
hand|noun|হাত|Wash your hands.
leg|noun|পা|I broke my leg.
back|noun|পিঠ|My back hurts after work.
tooth|noun|দাঁত|I have a bad tooth.
face|noun|মুখমণ্ডল|Wash your face.
arm|noun|বাহু|He hurt his arm.`, A2: `
shoulder|noun|কাঁধ|My shoulder is sore.
knee|noun|হাঁটু|She fell and hurt her knee.
stomach|noun|পেট|I have a stomach ache.
skin|noun|ত্বক|Use sunscreen to protect your skin.
smell|verb|গন্ধ পাওয়া|I can smell rice cooking.
touch|verb|স্পর্শ করা|Don't touch the wire.
blood|noun|রক্ত|He gave blood at the hospital.
heart|noun|হৃদয়|Exercise is good for your heart.` },
'Family (more)': { A1: `
son|noun|ছেলে|They have one son.
daughter|noun|মেয়ে|Her daughter is a doctor.
husband|noun|স্বামী|Her husband works abroad.
wife|noun|স্ত্রী|His wife is a teacher.
uncle|noun|চাচা/মামা|My uncle lives in Rajshahi.
aunt|noun|চাচি/খালা|My aunt makes great pitha.
family|noun|পরিবার|I have a big family.
home|noun|বাড়ি|I go home at six.`, A2: `
nephew|noun|ভাতিজা/ভাগ্নে|My nephew is five.
niece|noun|ভাতিজি/ভাগ্নি|My niece loves drawing.
twins|noun|যমজ|They are twins.
in-laws|noun|শ্বশুরবাড়ির লোক|We visited my in-laws at Eid.
only child|noun|একমাত্র সন্তান|I am an only child.
wedding|noun|বিয়ে|The wedding was in December.
divorce|noun|বিবাহবিচ্ছেদ|Divorce is rising in cities.
get married|phrase|বিয়ে করা|They got married last year.` },
'Communication': { B1: `
conversation|noun|কথোপকথন|We had a long conversation.
discuss|verb|আলোচনা করা|Let's discuss the plan.
mention|verb|উল্লেখ করা|She mentioned your name.
suggest|verb|প্রস্তাব করা|I suggest we leave early.
complain|verb|অভিযোগ করা|He complained about the noise.
persuade|verb|রাজি করানো|I persuaded my father to buy a laptop.
announce|verb|ঘোষণা করা|They announced the results.
gossip|noun|পরচর্চা|Don't listen to gossip.
misunderstanding|noun|ভুল বোঝাবুঝি|It was a misunderstanding.
body language|noun|অঙ্গভঙ্গি|Body language says a lot.`, B2: `
articulate|adj|স্পষ্টভাষী|She is very articulate.
convey|verb|প্রকাশ করা|It's hard to convey feelings in English.
emphasise|verb|জোর দেওয়া|He emphasised the need for safety.
clarify|verb|স্পষ্ট করা|Could you clarify that point?
interrupt|verb|কথার মাঝে বাধা দেওয়া|Please don't interrupt.
fluency|noun|সাবলীলতা|Fluency comes with practice.
feedback|noun|মতামত|Thanks for the feedback.
eloquent|adj|বাগ্মী|He gave an eloquent speech.`, C1: `
rhetoric|noun|বাগাড়ম্বর|Political rhetoric often hides facts.
ambiguity|noun|অস্পষ্টতা|Avoid ambiguity in your essay.
concise|adj|সংক্ষিপ্ত|Keep your answers concise.
persuasive|adj|প্ররোচনামূলক|She wrote a persuasive essay.` },
'Business and economy': { B1: `
company|noun|কোম্পানি|He works for a big company.
business|noun|ব্যবসা|She runs a small business.
customer service|noun|গ্রাহক সেবা|The customer service was excellent.
product|noun|পণ্য|This product is made in Bangladesh.
export|verb|রপ্তানি করা|Bangladesh exports clothes.
import|verb|আমদানি করা|We import oil.
market|noun|বাজার (অর্থনীতি)|The phone market is growing.
income|noun|আয়|Their income has doubled.`, B2: `
economy|noun|অর্থনীতি|The economy grew by six percent.
investment|noun|বিনিয়োগ|Foreign investment creates jobs.
competitor|noun|প্রতিযোগী|Our competitors are cheaper.
revenue|noun|রাজস্ব, আয়|Tourism brings revenue.
recession|noun|মন্দা|Many lost jobs during the recession.
start-up|noun|নতুন উদ্যোগ|Dhaka has many tech start-ups.
supply chain|noun|সরবরাহ শৃঙ্খল|The supply chain was disrupted.
remittance|noun|প্রবাসী আয়|Remittances support many families.
small and medium enterprises|noun|ক্ষুদ্র ও মাঝারি উদ্যোগ|Small and medium enterprises need loans.
profitable|adj|লাভজনক|The shop is very profitable.`, C1: `
monopoly|noun|একচেটিয়া|One company has a monopoly.
fluctuation|noun|ওঠানামা|There are fluctuations in prices.
gross domestic product|noun|মোট দেশজ উৎপাদন|GDP measures the size of an economy.
austerity|noun|কৃচ্ছ্রসাধন|Austerity led to protests.
tariff|noun|শুল্ক|New tariffs hurt exporters.` },
'Agriculture and villages': { A2: `
farm|noun|খামার|My grandfather has a farm.
field|noun|মাঠ|The rice fields are green.
cow|noun|গরু|We have two cows.
pond|noun|পুকুর|Children swim in the pond.
crop|noun|ফসল|Rice is the main crop.
harvest|noun|ফসল কাটা|The harvest is in November.`, B1: `
fertiliser|noun|সার|Farmers use fertiliser.
irrigation|noun|সেচ|Irrigation is needed in the dry season.
livestock|noun|গবাদি পশু|Floods kill livestock.
rural life|noun|গ্রামীণ জীবন|Rural life is peaceful.
landowner|noun|জমির মালিক|The landowner rents out his fields.
seasonal|adj|মৌসুমি|Many farm jobs are seasonal.`, B2: `
yield|noun|ফলন|The new seeds increased the yield.
pesticide|noun|কীটনাশক|Pesticides harm bees.
self-sufficient|adj|স্বয়ংসম্পূর্ণ|Bangladesh is almost self-sufficient in rice.
rural-urban migration|noun|গ্রাম থেকে শহরে অভিবাসন|Rural-urban migration is rising.
mechanisation|noun|যান্ত্রিকীকরণ|Mechanisation reduced farm jobs.`, C1: `
arable land|noun|চাষযোগ্য জমি|Arable land is shrinking.
subsistence farming|noun|জীবিকাভিত্তিক কৃষি|Many families rely on subsistence farming.
agrarian|adj|কৃষিভিত্তিক|It was an agrarian society.` },
'Space and science': { B1: `
planet|noun|গ্রহ|Mars is a red planet.
satellite|noun|উপগ্রহ|Bangladesh launched a satellite.
space|noun|মহাকাশ|I want to travel to space.
astronaut|noun|নভোচারী|The astronaut lived in space for a year.
gravity|noun|মাধ্যাকর্ষণ|Gravity keeps us on the ground.
energy|noun|শক্তি|The sun gives us energy.`, B2: `
exploration|noun|অনুসন্ধান|Space exploration is very expensive.
telescope|noun|দূরবীক্ষণ যন্ত্র|We saw Saturn through a telescope.
orbit|verb|কক্ষপথে ঘোরা|The moon orbits the Earth.
atmosphere|noun|বায়ুমণ্ডল|The atmosphere protects us.
genetic|adj|জিনগত|Some diseases are genetic.
microscope|noun|অণুবীক্ষণ যন্ত্র|Look at the cells under a microscope.`, C1: `
colonise|verb|উপনিবেশ স্থাপন করা|Could humans colonise Mars?
cosmos|noun|মহাবিশ্ব|The cosmos is vast.
genome|noun|জিনোম|Scientists mapped the human genome.
quantum|adj|কোয়ান্টাম|Quantum computers are very fast.` },
'Arts and entertainment': { A2: `
film|noun|চলচ্চিত্র|Let's watch a film tonight.
actor|noun|অভিনেতা|He is my favourite actor.
singer|noun|গায়ক|She is a famous singer.
concert|noun|কনসার্ট|We went to a concert.
cartoon|noun|কার্টুন|Children love cartoons.
drama|noun|নাটক|I watch Bangla dramas.`, B1: `
plot|noun|কাহিনি|The plot was exciting.
character|noun|চরিত্র|The main character is a doctor.
director|noun|পরিচালক|The director won an award.
series|noun|ধারাবাহিক|I'm watching a new series.
review|noun|সমালোচনা|The film got good reviews.
theatre|noun|থিয়েটার|We saw a play at the theatre.
poetry|noun|কবিতা|Tagore wrote beautiful poetry.
novel|noun|উপন্যাস|I'm reading a novel.`, B2: `
genre|noun|ধরন|What genre of film do you like?
soundtrack|noun|সাউন্ডট্র্যাক|The soundtrack was amazing.
plot twist|noun|কাহিনির মোড়|The ending had a big plot twist.
critically acclaimed|adj|সমালোচকদের প্রশংসিত|It was a critically acclaimed film.
box office|noun|বক্স অফিস|The film was a box office hit.
fiction|noun|কথাসাহিত্য|I prefer fiction to history.
biography|noun|জীবনী|I read a biography of Mandela.`, C1: `
cinematography|noun|চিত্রগ্রহণ|The cinematography was stunning.
thought-provoking|adj|চিন্তা জাগানো|It was a thought-provoking film.
escapism|noun|বাস্তব থেকে পলায়ন|Films offer escapism.` },
'Values and beliefs': { B1: `
respect|noun|সম্মান|Show respect to older people.
honesty|noun|সততা|Honesty is the best policy.
kindness|noun|দয়া|Small acts of kindness matter.
belief|noun|বিশ্বাস|People have different beliefs.
fair|adj|ন্যায্য|It's not fair!
duty|noun|কর্তব্য|It's my duty to help my parents.`, B2: `
tolerance|noun|সহনশীলতা|Tolerance is important in a diverse society.
moral|adj|নৈতিক|It's a moral question.
integrity|noun|সততা, নৈতিকতা|She is a person of integrity.
generosity|noun|উদারতা|Thank you for your generosity.
prejudice|noun|কুসংস্কার, পূর্বধারণা|We must fight prejudice.
compassion|noun|সমবেদনা|Doctors need compassion.`, C1: `
altruism|noun|পরার্থপরতা|Volunteering is a form of altruism.
dogma|noun|গোঁড়া মতবাদ|Avoid dogma; think for yourself.
secular|adj|ধর্মনিরপেক্ষ|It is a secular state.
virtue|noun|গুণ|Patience is a virtue.` },
'World and globalisation': { B1: `
foreign|adj|বিদেশি|I want to learn a foreign language.
international|adj|আন্তর্জাতিক|It's an international company.
border|noun|সীমান্ত|We crossed the border.
immigrant|noun|অভিবাসী|Immigrants often send money home.
worldwide|adv|বিশ্বব্যাপী|The app is used worldwide.
abroad|adv|বিদেশে|My cousin studies abroad.`, B2: `
multinational|adj|বহুজাতিক|Multinational companies employ many people.
developing country|noun|উন্নয়নশীল দেশ|Bangladesh is a developing country.
brain drain|noun|মেধা পাচার|Brain drain is a problem for poor countries.
cultural exchange|noun|সাংস্কৃতিক বিনিময়|Students join cultural exchange programmes.
global citizen|noun|বিশ্ব নাগরিক|Schools should create global citizens.
trade|noun|বাণিজ্য|Trade between the two countries grew.`, C1: `
interdependence|noun|পারস্পরিক নির্ভরশীলতা|Globalisation increases interdependence.
cultural imperialism|noun|সাংস্কৃতিক সাম্রাজ্যবাদ|Some see Hollywood as cultural imperialism.
cross-cultural|adj|আন্তঃসাংস্কৃতিক|Cross-cultural skills are valuable.
diaspora|noun|প্রবাসী সম্প্রদায়|The Bangladeshi diaspora is large.` },
'Common idioms': { B2: `
a piece of cake|idiom|খুব সহজ|The test was a piece of cake.
break the ice|idiom|জড়তা ভাঙা|He told a joke to break the ice.
hit the books|idiom|মন দিয়ে পড়া|I need to hit the books tonight.
once in a blue moon|idiom|কালেভদ্রে|I eat fast food once in a blue moon.
under the weather|idiom|অসুস্থ বোধ করা|I'm feeling under the weather.
on the same page|idiom|একমত হওয়া|Let's make sure we're on the same page.
cost an arm and a leg|idiom|অনেক দামি হওয়া|That phone cost an arm and a leg.
the best of both worlds|idiom|দুই দিকের সুবিধা|Living near the city gives the best of both worlds.
keep an eye on|idiom|নজর রাখা|Keep an eye on the time.
get the hang of|idiom|রপ্ত করা|I'm getting the hang of it.
in the long term|idiom|দীর্ঘমেয়াদে|In the long term, it will save money.
a blessing in disguise|idiom|আড়ালে আশীর্বাদ|Failing was a blessing in disguise.`, C1: `
cut corners|idiom|কাজ ফাঁকি দেওয়া|Don't cut corners on safety.
the tip of the iceberg|idiom|সমস্যার সামান্য অংশ|This is only the tip of the iceberg.
a double-edged sword|idiom|দুধারী তলোয়ার|Technology is a double-edged sword.
go the extra mile|idiom|বাড়তি চেষ্টা করা|Good teachers go the extra mile.
bite off more than you can chew|idiom|সাধ্যের বেশি দায়িত্ব নেওয়া|I bit off more than I could chew.` },
'Useful verbs (B2)': { B2: `
acknowledge|verb|স্বীকার করা|He acknowledged his mistake.
adapt|verb|খাপ খাওয়ানো|It's hard to adapt to a new city.
anticipate|verb|পূর্বানুমান করা|We didn't anticipate the delay.
attribute|verb|কারণ হিসেবে ধরা|She attributes her success to hard work.
cope with|verb|সামলানো|How do you cope with stress?
demonstrate|verb|প্রদর্শন করা|The study demonstrates a clear link.
enhance|verb|উন্নত করা|Reading enhances vocabulary.
facilitate|verb|সহজ করা|Technology facilitates learning.
highlight|verb|গুরুত্ব দিয়ে দেখানো|The report highlights the problem.
justify|verb|ন্যায্যতা প্রমাণ করা|Can you justify the cost?
neglect|verb|অবহেলা করা|Don't neglect your health.
overcome|verb|কাটিয়ে ওঠা|She overcame many difficulties.
promote|verb|প্রচার করা|The campaign promotes healthy eating.
pursue|verb|অনুসরণ করা|He wants to pursue a career in law.
restrict|verb|সীমিত করা|Parents should restrict screen time.
tackle|verb|মোকাবিলা করা|We must tackle poverty.
thrive|verb|উন্নতি করা|Small businesses thrive here.
witness|verb|প্রত্যক্ষ করা|We are witnessing rapid change.` }
};
for (const [topic, lv] of Object.entries(VOCAB5)) { VOCAB_SRC[topic] = VOCAB_SRC[topic] || {}; for (const [level, txt] of Object.entries(lv)) { VOCAB_SRC[topic][level] = (VOCAB_SRC[topic][level] || '') + '\n' + txt; for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) VOCAB.push([p[0].trim(), p[1].trim(), p[2].trim(), p[3].trim(), level, topic]); } } }

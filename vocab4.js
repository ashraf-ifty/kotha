// Kotha word bank, year 1 part 4. word|part of speech|Bangla|example sentence
const VOCAB4 = {
'Home and objects': { A1: `
table|noun|টেবিল|The keys are on the table.
chair|noun|চেয়ার|Please take a chair.
window|noun|জানালা|Open the window, please.
floor|noun|মেঝে|The floor is wet.
wall|noun|দেয়াল|There is a clock on the wall.
bathroom|noun|বাথরুম|The bathroom is next to my room.
fridge|noun|ফ্রিজ|Put the milk in the fridge.
fan|noun|পাখা|Turn on the fan, it's hot.
light|noun|বাতি|The light is too bright.
key|noun|চাবি|I lost my key.
clock|noun|ঘড়ি|The clock is five minutes fast.
cup|noun|কাপ|Would you like a cup of tea?
plate|noun|থালা|Put the rice on the plate.
spoon|noun|চামচ|I need a spoon for the soup.
pillow|noun|বালিশ|This pillow is soft.`, A2: `
stairs|noun|সিঁড়ি|Take the stairs to the third floor.
roof|noun|ছাদ|We grow plants on the roof.
balcony|noun|বারান্দা|I drink tea on the balcony.
cupboard|noun|আলমারি|The plates are in the cupboard.
mirror|noun|আয়না|She looked in the mirror.
blanket|noun|কম্বল|It's cold, so I need a blanket.
shelf|noun|তাক|Put the books on the shelf.
tap|noun|কল|The tap is dripping.
sink|noun|সিংক|Wash the dishes in the sink.
socket|noun|প্লাগ পয়েন্ট|Is there a socket near the bed?
iron|noun|ইস্ত্রি|I need an iron for my shirt.
broom|noun|ঝাড়ু|Sweep the floor with a broom.` },
'Clothes and appearance': { A1: `
shirt|noun|শার্ট|He wears a white shirt.
dress|noun|জামা|She bought a red dress.
shoes|noun|জুতা|My shoes are new.
hat|noun|টুপি|Wear a hat in the sun.
coat|noun|কোট|Take a coat; it's cold.
trousers|noun|প্যান্ট|These trousers are too long.
tall|adj|লম্বা|My brother is very tall.
hair|noun|চুল|She has long black hair.`, A2: `
sari|noun|শাড়ি|My mother wears a sari at weddings.
jacket|noun|জ্যাকেট|I need a warm jacket.
glasses|noun|চশমা|I wear glasses for reading.
cotton|noun|সুতি|Cotton clothes are cool in summer.
fashionable|adj|ফ্যাশনেবল|She always looks fashionable.
casual|adj|সাধারণ, অনানুষ্ঠানিক|I wear casual clothes at home.
smart|adj|পরিপাটি|Wear something smart for the interview.
try on|phrasal verb|পরে দেখা|Can I try on this shirt?
fit|verb|মাপে ঠিক হওয়া|These shoes don't fit.
slim|adj|পাতলা|He is tall and slim.`, B1: `
outfit|noun|পোশাক|I love your outfit!
appearance|noun|চেহারা|Don't judge people by their appearance.
good-looking|adj|সুদর্শন|He is a good-looking actor.
well-dressed|adj|সুসজ্জিত|She is always well-dressed.
handmade|adj|হাতে তৈরি|This is a handmade bag.
designer|adj|নামকরা ব্র্যান্ডের|Designer clothes are expensive.` },
'Places in town': { A1: `
market|noun|বাজার|We buy vegetables at the market.
park|noun|পার্ক|Children play in the park.
bank|noun|ব্যাংক|The bank opens at ten.
restaurant|noun|রেস্তোরাঁ|Let's eat at a restaurant.
cinema|noun|সিনেমা হল|We went to the cinema.
mosque|noun|মসজিদ|The mosque is near my house.
post office|noun|ডাকঘর|The post office is closed today.`, A2: `
bakery|noun|বেকারি|I buy bread at the bakery.
shopping centre|noun|শপিং সেন্টার|The shopping centre is very busy.
petrol station|noun|পেট্রোল পাম্প|Stop at the petrol station.
police station|noun|থানা|He went to the police station.
corner|noun|মোড়|The shop is on the corner.
opposite|prep|বিপরীতে|The bank is opposite the school.
next to|prep|পাশে|The café is next to the bookshop.
crossroads|noun|চৌরাস্তা|Turn left at the crossroads.` },
'Food and cooking': { A1: `
bread|noun|রুটি|I eat bread for breakfast.
chicken|noun|মুরগির মাংস|We had chicken curry.
dinner|noun|রাতের খাবার|Dinner is at nine.
lunch|noun|দুপুরের খাবার|What's for lunch?
salt|noun|লবণ|Add some salt.
sugar|noun|চিনি|No sugar in my tea, please.
tea|noun|চা|I drink tea every day.
lentils|noun|ডাল|Rice and lentils are my favourite.`, A2: `
fry|verb|ভাজা|Fry the onions until brown.
boil|verb|সিদ্ধ করা|Boil the eggs for ten minutes.
bake|verb|বেক করা|She baked a cake.
delicious|adj|সুস্বাদু|The biryani was delicious.
snack|noun|হালকা খাবার|Chips are a popular snack.
dessert|noun|মিষ্টান্ন|We had firni for dessert.
spices|noun|মসলা|Bangladeshi food uses many spices.
raw|adj|কাঁচা|Don't eat raw chicken.`, B1: `
flavour|noun|স্বাদ|This tea has a nice flavour.
portion|noun|পরিমাণ, ভাগ|The portions here are huge.
vegetarian|adj|নিরামিষ|Do you have vegetarian food?
home-cooked|adj|ঘরে রান্না|Nothing beats home-cooked food.
takeaway|noun|কিনে নিয়ে যাওয়া খাবার|Let's get a takeaway tonight.
leftovers|noun|বেঁচে যাওয়া খাবার|We ate the leftovers for lunch.
cuisine|noun|রন্ধনপ্রণালী|I love Thai cuisine.`, B2: `
processed food|noun|প্রক্রিয়াজাত খাবার|Processed food contains a lot of salt.
food security|noun|খাদ্য নিরাপত্তা|Floods threaten food security.
organic|adj|জৈব|Organic vegetables are more expensive.
staple|noun|প্রধান খাদ্য|Rice is the staple food of Bangladesh.
calorie|noun|ক্যালরি|This drink is full of calories.
food waste|noun|খাবারের অপচয়|Restaurants produce a lot of food waste.` },
'Weather and climate': { A2: `
sunny|adj|রৌদ্রোজ্জ্বল|It's sunny today.
cloudy|adj|মেঘলা|The sky is cloudy.
windy|adj|বাতাসযুক্ত|It's very windy by the sea.
foggy|adj|কুয়াশাচ্ছন্ন|It's foggy in winter mornings.
temperature|noun|তাপমাত্রা|The temperature is 35 degrees.
monsoon|noun|বর্ষাকাল|The monsoon starts in June.
humid|adj|আর্দ্র|Dhaka is very humid in summer.
thunder|noun|বজ্রধ্বনি|The thunder woke me up.`, B1: `
forecast|noun|পূর্বাভাস|The forecast says it will rain.
heatwave|noun|তাপপ্রবাহ|There was a heatwave last April.
mild|adj|মৃদু|Winters are mild here.
freezing|adj|জমাট ঠান্ডা|It's freezing outside.
shower|noun|অল্প সময়ের বৃষ্টি|There may be a few showers.
lightning|noun|বিদ্যুৎ চমক|Lightning hit the tree.`, B2: `
extreme weather|noun|চরম আবহাওয়া|Extreme weather is becoming common.
rising sea levels|noun|সমুদ্রপৃষ্ঠের উচ্চতা বৃদ্ধি|Rising sea levels threaten coastal areas.
greenhouse gas|noun|গ্রিনহাউস গ্যাস|Cars release greenhouse gases.
climate refugee|noun|জলবায়ু উদ্বাস্তু|Many climate refugees move to cities.
erosion|noun|ভাঙন|River erosion destroys villages.
salinity|noun|লবণাক্ততা|Salinity harms crops in the south.` },
'Jobs and professions': { A1: `
nurse|noun|নার্স|The nurse is very kind.
driver|noun|চালক|My uncle is a bus driver.
farmer|noun|কৃষক|Farmers grow rice.
student|noun|ছাত্র|I am a university student.
engineer|noun|প্রকৌশলী|She is an engineer.`, A2: `
lawyer|noun|আইনজীবী|He wants to be a lawyer.
accountant|noun|হিসাবরক্ষক|My sister is an accountant.
pilot|noun|বৈমানিক|The pilot spoke to the passengers.
shopkeeper|noun|দোকানদার|The shopkeeper gave me a discount.
receptionist|noun|অভ্যর্থনাকারী|Ask the receptionist.
electrician|noun|ইলেকট্রিশিয়ান|We called an electrician.
tailor|noun|দর্জি|The tailor made my suit.`, B1: `
architect|noun|স্থপতি|An architect designed the building.
pharmacist|noun|ফার্মাসিস্ট|Ask the pharmacist about side effects.
software developer|noun|সফটওয়্যার ডেভেলপার|He works as a software developer.
civil servant|noun|সরকারি কর্মচারী|My father is a civil servant.
freelancer|noun|ফ্রিল্যান্সার|Many young people work as freelancers.
garment worker|noun|পোশাক শ্রমিক|Garment workers want better wages.
self-employed|adj|স্বনিযুক্ত|She is self-employed.` },
'Emotions': { B1: `
calm|adj|শান্ত|Stay calm during the exam.
jealous|adj|ঈর্ষান্বিত|He was jealous of his brother.
embarrassed|adj|লজ্জিত|I felt embarrassed when I fell.
homesick|adj|বাড়ির জন্য মন কেমন করা|I felt homesick in London.
confused|adj|বিভ্রান্ত|I'm confused by this question.
upset|adj|মন খারাপ|She was upset about the result.
delighted|adj|আনন্দিত|I was delighted with my score.
terrified|adj|আতঙ্কিত|I'm terrified of snakes.
curious|adj|কৌতূহলী|Children are curious about everything.
fed up|adj|বিরক্ত|I'm fed up with the traffic.`, B2: `
thrilled|adj|অত্যন্ত আনন্দিত|We were thrilled to win.
devastated|adj|বিধ্বস্ত, ভেঙে পড়া|She was devastated by the news.
anxious|adj|উদ্বিগ্ন|I feel anxious before speaking tests.
content|adj|সন্তুষ্ট|He is content with a simple life.
furious|adj|প্রচণ্ড রাগান্বিত|My father was furious.
overjoyed|adj|আনন্দে আত্মহারা|She was overjoyed to see her son.
resentful|adj|ক্ষুব্ধ|He felt resentful about the decision.
motivated|adj|অনুপ্রাণিত|I feel motivated to study.`, C1: `
apprehension|noun|আশঙ্কা|I felt some apprehension before the trip.
euphoric|adj|উচ্ছ্বসিত|Fans were euphoric after the win.
disillusioned|adj|মোহভঙ্গ হওয়া|Many young people are disillusioned with politics.
melancholy|noun|বিষণ্ণতা|The song has a sense of melancholy.` },
'Graphs and numbers (Task 1)': { B1: `
percentage|noun|শতাংশ|The percentage of smokers fell.
proportion|noun|অনুপাত|A large proportion of people use phones.
average|noun|গড়|The average age is 25.
total|noun|মোট|The total was 500 people.
figure|noun|সংখ্যা, পরিমাণ|The figure rose to 60%.
double|verb|দ্বিগুণ হওয়া|Sales doubled in ten years.
half|noun|অর্ধেক|Half of the students passed.
quarter|noun|এক-চতুর্থাংশ|A quarter of homes have cars.`, B2: `
gradual|adj|ধীরে ধীরে|There was a gradual increase.
steady|adj|স্থির, অবিচল|Prices showed a steady rise.
dramatic|adj|নাটকীয়|There was a dramatic fall in 2020.
slight|adj|সামান্য|There was a slight drop in May.
level off|phrasal verb|স্থিতিশীল হওয়া|Sales levelled off in July.
account for|phrasal verb|অংশ গঠন করা|Women accounted for 40% of workers.
respectively|adv|যথাক্রমে|The figures were 20% and 30% respectively.
overall|adv|সার্বিকভাবে|Overall, prices increased.
peak|noun|সর্বোচ্চ বিন্দু|Visitors reached a peak in December.
trough|noun|সর্বনিম্ন বিন্দু|Sales hit a trough in March.
approximately|adv|প্রায়|Approximately 30% of people agreed.
the majority of|phrase|অধিকাংশ|The majority of students live at home.
a minority of|phrase|সংখ্যালঘু অংশ|A minority of people disagreed.`, C1: `
surge|noun|হঠাৎ বৃদ্ধি|There was a surge in online sales.
plateau|verb|স্থিতিশীল হয়ে যাওয়া|Numbers plateaued after 2015.
marginally|adv|সামান্য|Prices rose marginally.
negligible|adj|নগণ্য|The change was negligible.
outstrip|verb|ছাড়িয়ে যাওয়া|Demand outstripped supply.` },
'Useful adverbs for writing': { B2: `
consequently|adv|ফলস্বরূপ|Prices rose; consequently, sales fell.
particularly|adv|বিশেষ করে|This is particularly true in cities.
increasingly|adv|ক্রমবর্ধমানভাবে|People are increasingly working online.
largely|adv|মূলত|The problem is largely due to traffic.
undoubtedly|adv|নিঃসন্দেহে|Education is undoubtedly important.
relatively|adv|অপেক্ষাকৃত|The course is relatively cheap.
significantly|adv|উল্লেখযোগ্যভাবে|Crime fell significantly.
essentially|adv|মূলত|It is essentially a question of money.
ultimately|adv|শেষ পর্যন্ত|Ultimately, it is the parents' choice.
arguably|adv|তর্কসাপেক্ষে|It is arguably the best solution.`, C1: `
inevitably|adv|অনিবার্যভাবে|Prices will inevitably rise.
paradoxically|adv|আপাতবিরোধীভাবে|Paradoxically, more choice makes people less happy.
conversely|adv|বিপরীতভাবে|Conversely, rural areas lost people.
invariably|adv|সর্বদা|He is invariably late.
predominantly|adv|প্রধানত|The workers are predominantly women.
notably|adv|উল্লেখযোগ্যভাবে|Several countries, notably Japan, have ageing populations.` },
'Technology (more)': { B1: `
charger|noun|চার্জার|I forgot my phone charger.
app store|noun|অ্যাপ স্টোর|Download it from the app store.
log in|phrasal verb|লগ ইন করা|Log in with your email.
upload|verb|আপলোড করা|I uploaded the photos.
offline|adj|অফলাইন|The app works offline.
smart phone|noun|স্মার্টফোন|Almost everyone has a smartphone.
storage|noun|সংরক্ষণ জায়গা|My phone is out of storage.
virus|noun|ভাইরাস|The computer got a virus.`, B2: `
cybersecurity|noun|সাইবার নিরাপত্তা|Banks spend a lot on cybersecurity.
data breach|noun|তথ্য ফাঁস|The company suffered a data breach.
digital literacy|noun|ডিজিটাল সাক্ষরতা|Digital literacy is a key skill.
screen time|noun|স্ক্রিনে কাটানো সময়|Children's screen time has increased.
e-commerce|noun|ই-কমার্স|E-commerce is growing in Bangladesh.
streaming|noun|স্ট্রিমিং|Streaming has changed how we watch films.
cloud storage|noun|ক্লাউড স্টোরেজ|I keep my files in cloud storage.
virtual reality|noun|ভার্চুয়াল রিয়েলিটি|Virtual reality is used in training.`, C1: `
machine learning|noun|মেশিন লার্নিং|Machine learning powers many apps.
encryption|noun|এনক্রিপশন|Encryption protects your messages.
obsolescence|noun|অচল হয়ে পড়া|Phones are designed for quick obsolescence.
digital footprint|noun|ডিজিটাল পদচিহ্ন|Be careful about your digital footprint.` },
'Education (more)': { A2: `
pencil|noun|পেনসিল|Write your name in pencil.
desk|noun|ডেস্ক|Sit at your desk.
class|noun|ক্লাস|My class starts at eight.
test|noun|পরীক্ষা|We have a test on Monday.
mark|noun|নম্বর|I got good marks in maths.`, B1: `
term|noun|সেমিস্টার, টার্ম|The new term starts in January.
timetable|noun|সময়সূচি|Check the class timetable.
graduate|verb|স্নাতক হওয়া|She graduated last year.
tutor|noun|গৃহশিক্ষক|I have a maths tutor.
coaching centre|noun|কোচিং সেন্টার|Many students go to coaching centres.
certificate|noun|সনদপত্র|I got a certificate for the course.
attendance|noun|উপস্থিতি|Attendance is compulsory.
presentation|noun|উপস্থাপনা|I gave a presentation in English.`, B2: `
dropout rate|noun|ঝরে পড়ার হার|The dropout rate has fallen.
extracurricular|adj|পাঠ্যক্রম বহির্ভূত|Sports are an extracurricular activity.
academic pressure|noun|পড়াশোনার চাপ|Academic pressure causes stress.
distance learning|noun|দূরশিক্ষণ|Distance learning grew during the pandemic.
mentor|noun|পরামর্শদাতা|A mentor can guide your career.
gap year|noun|বিরতি বছর|Some students take a gap year.
memorisation|noun|মুখস্থ করা|Exams often reward memorisation.`, C1: `
pedagogical|adj|শিক্ষণ-সংক্রান্ত|New pedagogical methods are needed.
standardised testing|noun|মানসম্মত পরীক্ষা|Standardised testing has critics.
meritocratic|adj|মেধাভিত্তিক|Admissions should be meritocratic.
literacy rate|noun|সাক্ষরতার হার|The literacy rate has risen.` }
};
for (const [topic, lv] of Object.entries(VOCAB4)) { VOCAB_SRC[topic] = VOCAB_SRC[topic] || {}; for (const [level, txt] of Object.entries(lv)) { VOCAB_SRC[topic][level] = (VOCAB_SRC[topic][level] || '') + '\n' + txt; for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) VOCAB.push([p[0].trim(), p[1].trim(), p[2].trim(), p[3].trim(), level, topic]); } } }

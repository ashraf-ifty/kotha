// Kotha word bank. Each topic has words by level: word|part of speech|Bangla|example sentence
const VOCAB_SRC = {
'Everyday life': { A2: `
busy|adj|ব্যস্ত|I am very busy on weekdays.
borrow|verb|ধার নেওয়া|Can I borrow your pen for a minute?
lend|verb|ধার দেওয়া|My brother lent me some money.
crowded|adj|ভিড়পূর্ণ|The bus was so crowded that I had to stand.
neighbour|noun|প্রতিবেশী|Our neighbour often helps us.
appointment|noun|সাক্ষাতের সময়|I have a doctor's appointment at five.
queue|noun|সারি, লাইন|There was a long queue at the bank.
receipt|noun|রসিদ|Keep the receipt in case you need to return it.
laundry|noun|কাপড় ধোয়ার কাজ|I do my laundry on Saturdays.
errand|noun|ছোটখাটো কাজ|I need to run a few errands this afternoon.`, B1: `
routine|noun|নিয়মিত কাজের ধারা|My morning routine starts with a cup of tea.
commute|verb|যাতায়াত করা|She commutes to work by train.
punctual|adj|সময়নিষ্ঠ|Please be punctual for the meeting.
convenient|adj|সুবিধাজনক|Is Friday convenient for you?
household|noun|পরিবার, গৃহস্থালি|Every household needs clean water.
leisure|noun|অবসর|What do you do in your leisure time?
chore|noun|ঘরের কাজ|Washing dishes is my least favourite chore.
reliable|adj|নির্ভরযোগ্য|I need a reliable internet connection.
schedule|noun|সময়সূচি|My schedule is full this week.
budget|noun|বাজেট, খরচের পরিকল্পনা|We are on a tight budget this month.`, B2: `
hectic|adj|অত্যন্ত ব্যস্ত ও এলোমেলো|It was a hectic day at the office.
procrastinate|verb|কাজ ফেলে রাখা|I tend to procrastinate when a task is boring.
spontaneous|adj|স্বতঃস্ফূর্ত|We made a spontaneous decision to visit the beach.
cluttered|adj|অগোছালো, জিনিসে ভরা|My desk is always cluttered with papers.
unwind|verb|মন হালকা করা, বিশ্রাম নেওয়া|I unwind by listening to music.
mundane|adj|একঘেয়ে, সাধারণ|Most of my daily tasks are fairly mundane.`, C1: `
meticulous|adj|অতি যত্নশীল|She keeps meticulous records of her spending.
frugal|adj|মিতব্যয়ী|My grandparents lived a frugal life.
idle|adj|অলস, কর্মহীন|I hate sitting idle at weekends.` },

'Home and family': { A2: `
relative|noun|আত্মীয়|Many relatives came to the wedding.
cousin|noun|চাচাতো/মামাতো ভাই-বোন|My cousin lives in Sylhet.
grow up|verb|বড় হওয়া|I grew up in a small village.
look after|verb|দেখাশোনা করা|She looks after her younger sister.
get on with|verb|মিলেমিশে থাকা|I get on well with my parents.
furniture|noun|আসবাবপত্র|We bought new furniture for the living room.
rent|noun|ভাড়া|The rent is due on the first day of the month.
spacious|adj|প্রশস্ত|Their new flat is bright and spacious.`, B1: `
sibling|noun|ভাই বা বোন|I have two siblings.
upbringing|noun|লালন-পালন|My upbringing taught me to respect elders.
generation|noun|প্রজন্ম|Three generations live in our house.
extended family|noun|যৌথ/বৃহৎ পরিবার|In Bangladesh, the extended family is very important.
independent|adj|স্বাধীন, আত্মনির্ভর|Young people want to become independent.
support|verb|সমর্থন করা, সাহায্য করা|My family supports my decision to study abroad.
tradition|noun|ঐতিহ্য|It is a family tradition to eat together on Fridays.
argue|verb|তর্ক করা|My brothers argue about football.`, B2: `
nuclear family|noun|একক পরিবার|Nuclear families are more common in cities.
bond|noun|বন্ধন|There is a strong bond between my mother and me.
discipline|noun|শৃঙ্খলা|Parents should teach children discipline.
resemble|verb|দেখতে মিল থাকা|He resembles his father.
overprotective|adj|অতিরিক্ত আগলে রাখা|Some parents are overprotective of their children.
cosy|adj|আরামদায়ক, উষ্ণ|Our living room is small but cosy.`, C1: `
cohesive|adj|ঐক্যবদ্ধ|A cohesive family helps children feel secure.
nurture|verb|লালন করা|Parents nurture their children's talents.
sibling rivalry|noun|ভাই-বোনের মধ্যে প্রতিযোগিতা|Sibling rivalry is normal in large families.` },

'Food and health': { A2: `
healthy|adj|স্বাস্থ্যকর|Fruit is a healthy snack.
recipe|noun|রান্নার প্রণালী|This is my mother's recipe for biryani.
spicy|adj|ঝাল|I love spicy food.
tasty|adj|সুস্বাদু|The street food was very tasty.
medicine|noun|ওষুধ|Take this medicine twice a day.
headache|noun|মাথাব্যথা|I have a terrible headache.
fever|noun|জ্বর|He stayed at home because of a fever.
exercise|noun|ব্যায়াম|I take exercise three times a week.`, B1: `
diet|noun|খাদ্যাভ্যাস|A balanced diet includes vegetables.
nutritious|adj|পুষ্টিকর|Lentils are cheap and nutritious.
ingredient|noun|উপকরণ|What are the main ingredients of this dish?
symptom|noun|রোগের লক্ষণ|A cough is a common symptom of a cold.
recover|verb|সেরে ওঠা|It took me a week to recover from the flu.
obesity|noun|স্থূলতা|Obesity is rising among children.
fitness|noun|শারীরিক সুস্থতা|Swimming improves your fitness.
junk food|noun|অস্বাস্থ্যকর খাবার|Teenagers eat too much junk food.
prescription|noun|ব্যবস্থাপত্র|The doctor gave me a prescription.
balanced|adj|ভারসাম্যপূর্ণ|Try to eat a balanced meal.`, B2: `
sedentary|adj|বসে থাকার মতো, কম চলাফেরা|A sedentary lifestyle can cause health problems.
well-being|noun|সুস্থতা ও ভালো থাকা|Exercise is good for mental well-being.
immune system|noun|রোগ প্রতিরোধ ব্যবস্থা|Sleep helps your immune system.
consumption|noun|ভোগ, গ্রহণ|Sugar consumption has increased.
deficiency|noun|ঘাটতি|Vitamin D deficiency is common.
chronic|adj|দীর্ঘস্থায়ী|He suffers from chronic back pain.
preventive|adj|প্রতিরোধমূলক|Preventive care is cheaper than treatment.`, C1: `
epidemic|noun|মহামারি|Experts warn of an obesity epidemic.
detrimental|adj|ক্ষতিকর|Smoking is detrimental to health.
holistic|adj|সামগ্রিক|A holistic approach treats the whole person.
longevity|noun|দীর্ঘায়ু|Diet is linked to longevity.` },

'Work and money': { A2: `
salary|noun|বেতন|She earns a good salary.
interview|noun|সাক্ষাৎকার|I have a job interview tomorrow.
colleague|noun|সহকর্মী|My colleagues are very friendly.
earn|verb|উপার্জন করা|He earns money by teaching.
save|verb|সঞ্চয় করা|I save some money every month.
afford|verb|সামর্থ্য থাকা|I can't afford a new phone.
customer|noun|ক্রেতা|The customer asked for a refund.
part-time|adj|খণ্ডকালীন|She has a part-time job in a café.`, B1: `
career|noun|পেশাজীবন|He wants a career in medicine.
promotion|noun|পদোন্নতি|She got a promotion last year.
deadline|noun|নির্ধারিত শেষ সময়|The deadline for the report is Friday.
employer|noun|নিয়োগকর্তা|My employer pays for my training.
unemployment|noun|বেকারত্ব|Unemployment is high among young people.
experience|noun|অভিজ্ঞতা|Do you have any work experience?
skill|noun|দক্ষতা|Communication is an important skill.
loan|noun|ঋণ|They took a loan to buy a house.
profit|noun|মুনাফা|The company made a large profit.
responsible|adj|দায়িত্বশীল|I am responsible for training new staff.`, B2: `
qualification|noun|যোগ্যতা|You need a qualification in accounting.
productivity|noun|উৎপাদনশীলতা|Working from home can increase productivity.
negotiate|verb|দর কষাকষি করা|She negotiated a higher salary.
workload|noun|কাজের চাপ|My workload has doubled this year.
entrepreneur|noun|উদ্যোক্তা|Many young entrepreneurs start online businesses.
incentive|noun|প্রণোদনা|Bonuses are an incentive to work harder.
recruit|verb|নিয়োগ দেওয়া|The firm plans to recruit fifty new workers.
job security|noun|চাকরির নিশ্চয়তা|Government jobs offer job security.`, C1: `
lucrative|adj|লাভজনক|Software engineering is a lucrative career.
remuneration|noun|পারিশ্রমিক|The remuneration package includes health insurance.
burnout|noun|অতিরিক্ত কাজে অবসাদ|Long hours can lead to burnout.
fiscal|adj|রাজস্ব সংক্রান্ত|The government announced new fiscal policies.` },

'Travel and places': { A2: `
journey|noun|যাত্রা|The journey takes three hours.
luggage|noun|মালপত্র|Don't forget your luggage.
abroad|adv|বিদেশে|I want to study abroad.
passport|noun|পাসপোর্ট|Check that your passport is valid.
sightseeing|noun|দর্শনীয় স্থান ঘোরা|We went sightseeing in Cox's Bazar.
destination|noun|গন্তব্য|Bali is a popular destination.
delay|noun|বিলম্ব|There was a two-hour delay at the airport.
village|noun|গ্রাম|My grandparents live in a village.`, B1: `
accommodation|noun|থাকার ব্যবস্থা|We booked accommodation near the beach.
landmark|noun|বিখ্যাত স্থাপনা|The National Parliament is a famous landmark.
souvenir|noun|স্মারক উপহার|I bought a souvenir for my friend.
itinerary|noun|ভ্রমণসূচি|Our itinerary includes three cities.
local|adj|স্থানীয়|Try the local food when you travel.
explore|verb|ঘুরে দেখা|We spent a day exploring the old town.
scenery|noun|প্রাকৃতিক দৃশ্য|The scenery in Bandarban is beautiful.
remote|adj|দূরবর্তী, প্রত্যন্ত|They live in a remote area.
traffic jam|noun|যানজট|I was stuck in a traffic jam for an hour.
public transport|noun|গণপরিবহন|Public transport in Dhaka is very crowded.`, B2: `
breathtaking|adj|শ্বাসরুদ্ধকর সুন্দর|The view from the hill was breathtaking.
off the beaten track|phrase|জনপ্রিয় জায়গা থেকে দূরে|I prefer places off the beaten track.
bustling|adj|কর্মচঞ্চল|Old Dhaka is a bustling area.
picturesque|adj|ছবির মতো সুন্দর|Sajek is a picturesque hill station.
tourism|noun|পর্যটন|Tourism brings money to local people.
infrastructure|noun|অবকাঠামো|The city needs better infrastructure.
urban|adj|শহুরে|Urban areas are growing fast.
rural|adj|গ্রামীণ|Many people move from rural areas to cities.`, C1: `
cosmopolitan|adj|বহুসাংস্কৃতিক|London is a cosmopolitan city.
congestion|noun|যানজট, জট|Congestion is a serious problem in big cities.
wanderlust|noun|ভ্রমণের তীব্র ইচ্ছা|Her wanderlust took her to thirty countries.
urbanisation|noun|নগরায়ণ|Rapid urbanisation puts pressure on housing.` },

'Study and education': { A2: `
subject|noun|বিষয়|Maths is my favourite subject.
homework|noun|বাড়ির কাজ|I do my homework after dinner.
exam|noun|পরীক্ষা|I have an English exam next week.
pass|verb|পাস করা|She passed all her exams.
fail|verb|ফেল করা|He failed his driving test.
classmate|noun|সহপাঠী|My classmates are very helpful.
library|noun|গ্রন্থাগার|I study in the library.
improve|verb|উন্নতি করা|I want to improve my English.`, B1: `
degree|noun|ডিগ্রি|She has a degree in economics.
lecture|noun|বক্তৃতা, ক্লাস|The lecture lasted two hours.
assignment|noun|অ্যাসাইনমেন্ট|I have to submit my assignment today.
revise|verb|পুনরায় পড়া|I revise for exams in the library.
scholarship|noun|বৃত্তি|He won a scholarship to study in Canada.
knowledge|noun|জ্ঞান|Reading increases your knowledge.
concentrate|verb|মনোযোগ দেওয়া|I can't concentrate when it's noisy.
memorise|verb|মুখস্থ করা|Don't just memorise answers.
tuition fees|noun|শিক্ষার খরচ|Tuition fees are very high in the UK.
curriculum|noun|পাঠ্যক্রম|The school changed its curriculum.`, B2: `
critical thinking|noun|বিশ্লেষণী চিন্তা|University develops critical thinking.
academic|adj|শিক্ষা সংক্রান্ত|Her academic results are excellent.
vocational|adj|বৃত্তিমূলক|Vocational training prepares students for jobs.
literacy|noun|সাক্ষরতা|Literacy rates have improved.
compulsory|adj|বাধ্যতামূলক|English is a compulsory subject.
rote learning|noun|মুখস্থবিদ্যা|Rote learning does not build understanding.
tertiary|adj|উচ্চশিক্ষা স্তরের|Tertiary education is expensive.
self-study|noun|নিজে নিজে পড়া|Self-study requires discipline.`, C1: `
pedagogy|noun|শিক্ষাদান পদ্ধতি|Modern pedagogy encourages group work.
erudite|adj|পণ্ডিত, বিদ্বান|He is an erudite professor.
holistic education|noun|সামগ্রিক শিক্ষা|Holistic education develops the whole child.
plagiarism|noun|লেখা চুরি|Plagiarism is a serious offence at university.` },

'Technology': { A2: `
download|verb|ডাউনলোড করা|You can download the app for free.
device|noun|যন্ত্র|Phones and tablets are mobile devices.
password|noun|পাসওয়ার্ড|Never share your password.
online|adj|অনলাইনে|I buy most things online.
screen|noun|পর্দা|My phone screen is broken.
charge|verb|চার্জ দেওয়া|I need to charge my laptop.`, B1: `
social media|noun|সামাজিক মাধ্যম|Young people spend hours on social media.
addicted|adj|আসক্ত|Some children are addicted to games.
invention|noun|আবিষ্কার|The internet is a great invention.
update|verb|হালনাগাদ করা|Update your phone regularly.
convenient|adj|সুবিধাজনক|Online banking is very convenient.
privacy|noun|গোপনীয়তা|Social media can threaten our privacy.
gadget|noun|ছোট যন্ত্র|He loves the latest gadgets.
artificial intelligence|noun|কৃত্রিম বুদ্ধিমত্তা|Artificial intelligence is changing many jobs.`, B2: `
innovation|noun|উদ্ভাবন|Innovation drives economic growth.
automation|noun|স্বয়ংক্রিয়করণ|Automation may replace some factory jobs.
cutting-edge|adj|সর্বাধুনিক|The lab uses cutting-edge technology.
obsolete|adj|অপ্রচলিত|Fax machines are almost obsolete.
cyberbullying|noun|অনলাইনে হয়রানি|Schools must deal with cyberbullying.
digital divide|noun|ডিজিটাল বৈষম্য|The digital divide affects rural students.
breakthrough|noun|যুগান্তকারী আবিষ্কার|Scientists made a breakthrough in cancer research.
user-friendly|adj|ব্যবহারে সহজ|The app is very user-friendly.`, C1: `
ubiquitous|adj|সর্বত্র বিরাজমান|Smartphones have become ubiquitous.
disruptive|adj|প্রচলিত ধারা বদলে দেয় এমন|Online shopping is a disruptive technology.
surveillance|noun|নজরদারি|Surveillance cameras are everywhere.
dependence|noun|নির্ভরতা|Our dependence on technology is growing.` },

'Environment': { A2: `
pollution|noun|দূষণ|Air pollution is bad in Dhaka.
recycle|verb|পুনর্ব্যবহার করা|We recycle paper and plastic.
rubbish|noun|আবর্জনা|Don't throw rubbish in the river.
flood|noun|বন্যা|The flood destroyed many homes.
weather|noun|আবহাওয়া|The weather is hot and humid.
plant|verb|রোপণ করা|We planted trees in the school garden.`, B1: `
climate change|noun|জলবায়ু পরিবর্তন|Climate change affects Bangladesh badly.
environment|noun|পরিবেশ|We must protect the environment.
wildlife|noun|বন্যপ্রাণী|The Sundarbans is home to rich wildlife.
waste|noun|বর্জ্য|Factories produce a lot of waste.
energy|noun|শক্তি|Solar energy is clean.
protect|verb|রক্ষা করা|Laws protect endangered animals.
cyclone|noun|ঘূর্ণিঝড়|The cyclone hit the coast at night.
global warming|noun|বৈশ্বিক উষ্ণায়ন|Global warming is melting the ice.`, B2: `
renewable|adj|নবায়নযোগ্য|Wind is a renewable energy source.
deforestation|noun|বন উজাড়|Deforestation causes soil erosion.
emission|noun|নির্গমন|Cars produce harmful emissions.
sustainable|adj|টেকসই|We need sustainable farming.
endangered|adj|বিপন্ন|The Bengal tiger is an endangered species.
conservation|noun|সংরক্ষণ|Conservation projects protect forests.
carbon footprint|noun|কার্বন পদচিহ্ন|Flying increases your carbon footprint.
drought|noun|খরা|The drought ruined the crops.`, C1: `
biodiversity|noun|জীববৈচিত্র্য|Wetlands support rich biodiversity.
mitigate|verb|প্রশমিত করা|Trees help mitigate flooding.
irreversible|adj|অপরিবর্তনীয়|Some damage to the ocean is irreversible.
ecosystem|noun|বাস্তুতন্ত্র|Plastic harms the marine ecosystem.` },

'Society and people': { A2: `
friendly|adj|বন্ধুত্বপূর্ণ|People in my town are friendly.
poor|adj|গরিব|Many poor families need help.
rich|adj|ধনী|He comes from a rich family.
law|noun|আইন|Everyone must obey the law.
safe|adj|নিরাপদ|Is it safe to walk here at night?
crime|noun|অপরাধ|Crime has fallen in our area.`, B1: `
community|noun|সম্প্রদায়, সমাজ|Our community organised a clean-up.
volunteer|verb|স্বেচ্ছাসেবা দেওয়া|I volunteer at a local school.
equality|noun|সমতা|We believe in equality for women.
population|noun|জনসংখ্যা|Bangladesh has a large population.
government|noun|সরকার|The government built a new bridge.
poverty|noun|দারিদ্র্য|Education helps reduce poverty.
elderly|adj|বয়স্ক|We should respect elderly people.
charity|noun|দাতব্য প্রতিষ্ঠান|She gives money to charity.`, B2: `
inequality|noun|বৈষম্য|Income inequality is growing.
diversity|noun|বৈচিত্র্য|Cities benefit from cultural diversity.
discrimination|noun|বৈষম্যমূলক আচরণ|Discrimination at work is illegal.
welfare|noun|কল্যাণ|The state should protect the welfare of children.
migration|noun|অভিবাসন|Migration to cities is increasing.
crime rate|noun|অপরাধের হার|The crime rate has fallen.
peer pressure|noun|সমবয়সীদের চাপ|Teenagers often face peer pressure.
role model|noun|আদর্শ ব্যক্তি|Teachers can be good role models.`, C1: `
marginalised|adj|প্রান্তিক|Marginalised groups need more support.
integration|noun|একীভূতকরণ|Integration of immigrants takes time.
deterrent|noun|নিরুৎসাহিতকারী|Heavy fines act as a deterrent.
rehabilitation|noun|পুনর্বাসন|Prisons should focus on rehabilitation.` },

'Feelings and opinions': { A2: `
worried|adj|চিন্তিত|I am worried about my exam.
excited|adj|উত্তেজিত|I am excited about the trip.
bored|adj|বিরক্ত, একঘেয়ে লাগা|I get bored at home.
proud|adj|গর্বিত|My parents are proud of me.
angry|adj|রাগান্বিত|He was angry about the delay.
agree|verb|একমত হওয়া|I agree with you.`, B1: `
confident|adj|আত্মবিশ্বাসী|I feel confident about speaking English.
disappointed|adj|হতাশ|I was disappointed with my score.
grateful|adj|কৃতজ্ঞ|I am grateful for your help.
anxious|adj|উদ্বিগ্ন|She feels anxious before tests.
opinion|noun|মতামত|In my opinion, school should start later.
prefer|verb|বেশি পছন্দ করা|I prefer tea to coffee.
satisfied|adj|সন্তুষ্ট|Are you satisfied with your job?
frustrated|adj|হতাশ, বিরক্ত|I get frustrated when the internet is slow.`, B2: `
overwhelmed|adj|দিশেহারা, অভিভূত|I felt overwhelmed by the amount of work.
enthusiastic|adj|উৎসাহী|She is enthusiastic about learning.
optimistic|adj|আশাবাদী|I am optimistic about the future.
reluctant|adj|অনিচ্ছুক|He was reluctant to speak in public.
content|adj|তৃপ্ত|She is content with a simple life.
apprehensive|adj|আশঙ্কিত|I was apprehensive about moving abroad.
strongly believe|phrase|দৃঢ়ভাবে বিশ্বাস করা|I strongly believe that education should be free.`, C1: `
ambivalent|adj|দ্বিধাগ্রস্ত|I feel ambivalent about social media.
elated|adj|অত্যন্ত আনন্দিত|She was elated when she got the scholarship.
indifferent|adj|উদাসীন|Many people are indifferent to politics.
resilient|adj|সহজে ঘুরে দাঁড়াতে পারে এমন|Children are often very resilient.` },

'IELTS linking and academic': { B1: `
however|adv|তবে, যাহোক|It is cheap. However, it is not very good.
although|conj|যদিও|Although it rained, we went out.
for example|phrase|উদাহরণস্বরূপ|Many sports, for example cricket, are popular here.
in addition|phrase|এছাড়াও|In addition, it saves time.
therefore|adv|তাই, সুতরাং|It was late; therefore, we took a taxi.
on the other hand|phrase|অন্যদিকে|On the other hand, cities offer more jobs.
in conclusion|phrase|উপসংহারে|In conclusion, both views have merit.
because of|phrase|এর কারণে|The match was cancelled because of rain.`, B2: `
furthermore|adv|তদুপরি|Furthermore, it reduces pollution.
whereas|conj|অথচ, যেখানে|Some prefer cities, whereas others like villages.
nevertheless|adv|তবুও|It was difficult; nevertheless, she finished it.
as a result|phrase|ফলে|As a result, prices increased.
moreover|adv|তাছাড়া|Moreover, the plan is cheap.
in contrast|phrase|বিপরীতে|In contrast, rural areas are quiet.
due to|phrase|কারণে|Delays were due to heavy traffic.
contribute|verb|অবদান রাখা|Cars contribute to air pollution.
factor|noun|কারণ, উপাদান|Cost is an important factor.
approach|noun|পদ্ধতি|We need a new approach to this problem.
trend|noun|প্রবণতা|There is a growing trend towards online shopping.
fluctuate|verb|ওঠানামা করা|Prices fluctuated throughout the year.`, C1: `
notwithstanding|prep|সত্ত্বেও|Notwithstanding the cost, the project went ahead.
thereby|adv|এর মাধ্যমে|Prices fell, thereby increasing demand.
albeit|conj|যদিও|It was a success, albeit a small one.
to a large extent|phrase|অনেকাংশে|I agree with this view to a large extent.
substantial|adj|উল্লেখযোগ্য পরিমাণ|There was a substantial rise in sales.
plummet|verb|হঠাৎ অনেক কমে যাওয়া|Sales plummeted in 2020.
paramount|adj|সর্বাধিক গুরুত্বপূর্ণ|Safety is paramount.
inevitable|adj|অনিবার্য|Change is inevitable.
exacerbate|verb|আরও খারাপ করা|Traffic exacerbates air pollution.
undeniable|adj|অনস্বীকার্য|The benefits of exercise are undeniable.` }
};
// VOCAB: [word, pos, bangla, example, level, topic]
const VOCAB = [];
for (const [topic, lv] of Object.entries(VOCAB_SRC)) for (const [level, txt] of Object.entries(lv)) for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) VOCAB.push([p[0].trim(), p[1], p[2], p[3], level, topic]); }

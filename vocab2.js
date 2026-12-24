// Kotha word bank, year 1 part 2. Same format: word|part of speech|Bangla|example sentence
const VOCAB2 = {
'Health and body': { A2: `
headache|noun|মাথাব্যথা|I have a terrible headache today.
fever|noun|জ্বর|The child has had a fever since Monday.
cough|noun|কাশি|He has a bad cough because of the dust.
medicine|noun|ওষুধ|Take this medicine twice a day.
pharmacy|noun|ওষুধের দোকান|The pharmacy closes at ten.
injury|noun|আঘাত|He missed the match because of an injury.
rest|verb|বিশ্রাম নেওয়া|The doctor told me to rest for a week.
healthy|adj|স্বাস্থ্যকর|Fruit is a healthy snack.
tired|adj|ক্লান্ত|I was too tired to cook dinner.
weight|noun|ওজন|She lost weight by walking every day.`, B1: `
symptom|noun|লক্ষণ|A high temperature is a common symptom of flu.
treatment|noun|চিকিৎসা|The treatment worked very quickly.
recover|verb|সেরে ওঠা|It took him a month to recover.
prescription|noun|ব্যবস্থাপত্র|You need a prescription for these tablets.
infection|noun|সংক্রমণ|Wash your hands to prevent infection.
diet|noun|খাদ্যাভ্যাস|A balanced diet keeps you strong.
fitness|noun|শারীরিক সক্ষমতা|Swimming is great for fitness.
stress|noun|মানসিক চাপ|Exams cause a lot of stress.
vaccine|noun|টিকা|The vaccine protects against measles.
patient|noun|রোগী|The nurse checked on every patient.
surgery|noun|অস্ত্রোপচার|My father needs surgery on his knee.
allergic|adj|এলার্জিযুক্ত|I am allergic to peanuts.`, B2: `
obesity|noun|স্থূলতা|Obesity is rising among children.
sedentary|adj|বসে থাকা ধরনের|A sedentary lifestyle harms the heart.
well-being|noun|সুস্থতা, কল্যাণ|Sleep is vital for mental well-being.
diagnose|verb|রোগ নির্ণয় করা|The doctor diagnosed a minor infection.
nutrition|noun|পুষ্টি|Good nutrition helps children learn.
epidemic|noun|মহামারী|The city faced a dengue epidemic.
life expectancy|noun|গড় আয়ু|Life expectancy has risen in Bangladesh.
preventive|adj|প্রতিরোধমূলক|Preventive care saves money later.
side effect|noun|পার্শ্বপ্রতিক্রিয়া|Tiredness is a side effect of this drug.
hygiene|noun|পরিচ্ছন্নতা|Poor hygiene spreads disease.`, C1: `
debilitating|adj|দুর্বল করে দেয় এমন|Migraines can be debilitating.
chronic illness|noun|দীর্ঘমেয়াদি রোগ|Diabetes is a chronic illness.
holistic|adj|সামগ্রিক|A holistic approach treats mind and body.
susceptible|adj|সহজে আক্রান্ত হয় এমন|Older people are more susceptible to flu.
alleviate|verb|লাঘব করা|Exercise can alleviate anxiety.` },
'Shopping and money': { A2: `
price|noun|দাম|The price of rice has gone up.
discount|noun|ছাড়|Students get a ten percent discount.
expensive|adj|দামি|That watch is too expensive for me.
change|noun|ভাংতি টাকা|Here is your change.
wallet|noun|মানিব্যাগ|I left my wallet at home.
size|noun|মাপ|Do you have this shirt in a bigger size?
order|verb|অর্ডার করা|I ordered a book online.
deliver|verb|পৌঁছে দেওয়া|They deliver food until midnight.
pay|verb|পরিশোধ করা|Can I pay by card?
sale|noun|মূল্যছাড়ের বিক্রি|Shoes are on sale this week.`, B1: `
bargain|noun|সস্তায় ভালো জিনিস|This jacket was a real bargain.
refund|noun|টাকা ফেরত|I asked for a refund because it was broken.
customer|noun|ক্রেতা|The shop has many loyal customers.
brand|noun|ব্র্যান্ড|Which brand of phone do you use?
afford|verb|সামর্থ্য থাকা|I can't afford a car yet.
savings|noun|সঞ্চয়|She spent her savings on a course.
loan|noun|ঋণ|He took a loan to start a business.
quality|noun|মান|The quality of this bag is excellent.
compare|verb|তুলনা করা|Compare prices before you buy.
advertisement|noun|বিজ্ঞাপন|I saw an advertisement on YouTube.
waste|verb|অপচয় করা|Don't waste money on things you don't need.
online shopping|noun|অনলাইন কেনাকাটা|Online shopping saves time.`, B2: `
consumer|noun|ভোক্তা|Consumers want cheaper products.
impulse buying|noun|হঠাৎ ইচ্ছায় কেনা|Sales encourage impulse buying.
materialistic|adj|বস্তুবাদী|Some say society is too materialistic.
debt|noun|দেনা|Many students are in debt.
inflation|noun|মুদ্রাস্ফীতি|Inflation makes food more expensive.
financial|adj|আর্থিক|She has financial problems.
luxury|noun|বিলাসিতা|A holiday abroad is a luxury for many.
second-hand|adj|পুরোনো, ব্যবহৃত|I bought a second-hand bicycle.
budget-friendly|adj|খরচে সাশ্রয়ী|This is a budget-friendly restaurant.
transaction|noun|লেনদেন|Mobile banking makes transactions easy.`, C1: `
frugal|adj|মিতব্যয়ী|My grandmother lived a frugal life.
extravagant|adj|অমিতব্যয়ী|The wedding was extravagant.
disposable income|noun|খরচযোগ্য আয়|Young people have more disposable income now.
consumerism|noun|ভোগবাদ|Consumerism harms the environment.
lucrative|adj|লাভজনক|IT is a lucrative career.` },
'Media and news': { A2: `
news|noun|খবর|I watch the news every evening.
newspaper|noun|সংবাদপত্র|My father reads the newspaper daily.
channel|noun|চ্যানেল|Which channel shows the cricket?
programme|noun|অনুষ্ঠান|My favourite programme is on Friday.
post|verb|পোস্ট করা|She posted a photo online.
famous|adj|বিখ্যাত|He is a famous singer.`, B1: `
journalist|noun|সাংবাদিক|The journalist interviewed the minister.
headline|noun|শিরোনাম|The headline was about the floods.
article|noun|প্রবন্ধ, প্রতিবেদন|I read an interesting article about space.
social media|noun|সামাজিক মাধ্যম|Teenagers spend hours on social media.
celebrity|noun|তারকা|Celebrities often advertise products.
audience|noun|দর্শক|The film attracted a large audience.
documentary|noun|প্রামাণ্যচিত্র|We watched a documentary about tigers.
influence|verb|প্রভাবিত করা|Adverts influence what we buy.
viral|adj|দ্রুত ছড়িয়ে পড়া|The video went viral overnight.
reliable|adj|নির্ভরযোগ্য|Is this website reliable?`, B2: `
misinformation|noun|ভুল তথ্য|Misinformation spreads quickly online.
bias|noun|পক্ষপাত|The report showed clear bias.
coverage|noun|সংবাদ প্রচার|The election got wide coverage.
censorship|noun|সেন্সরশিপ|Censorship limits free speech.
privacy|noun|গোপনীয়তা|Celebrities deserve some privacy.
broadcast|verb|সম্প্রচার করা|The match was broadcast live.
sensational|adj|চাঞ্চল্যকর|Some papers prefer sensational stories.
platform|noun|প্ল্যাটফর্ম|YouTube is a popular platform for learning.
mainstream|adj|মূলধারার|Mainstream media ignored the story.
editorial|noun|সম্পাদকীয়|The editorial criticised the plan.`, C1: `
propaganda|noun|অপপ্রচার|War often brings propaganda.
scrutiny|noun|সূক্ষ্ম পরীক্ষা|Politicians are under constant scrutiny.
credibility|noun|বিশ্বাসযোগ্যতা|The newspaper lost its credibility.
echo chamber|noun|একই মতের বৃত্ত|Social media can become an echo chamber.
sway|verb|প্রভাবিত করা|Adverts can sway voters.` },
'Crime and law': { B1: `
crime|noun|অপরাধ|Crime has fallen in our area.
criminal|noun|অপরাধী|The criminal was caught at the border.
steal|verb|চুরি করা|Someone stole my bicycle.
arrest|verb|গ্রেপ্তার করা|The police arrested two men.
law|noun|আইন|The new law bans plastic bags.
court|noun|আদালত|The case went to court.
fine|noun|জরিমানা|He paid a fine for speeding.
witness|noun|সাক্ষী|A witness saw the accident.
prison|noun|কারাগার|He spent two years in prison.
illegal|adj|বেআইনি|It is illegal to drive without a licence.`, B2: `
punishment|noun|শাস্তি|Should punishment be harsher?
deterrent|noun|নিবৃত্তকারী|Cameras act as a deterrent.
offender|noun|অপরাধকারী|Young offenders need education.
rehabilitation|noun|পুনর্বাসন|Prisons should focus on rehabilitation.
justice|noun|ন্যায়বিচার|The family wants justice.
evidence|noun|প্রমাণ|There was no evidence against him.
enforce|verb|কার্যকর করা|The rules are not enforced.
corruption|noun|দুর্নীতি|Corruption slows development.
victim|noun|ভুক্তভোগী|The victim was taken to hospital.
sentence|noun|দণ্ডাদেশ|He received a five-year sentence.`, C1: `
legislation|noun|আইন প্রণয়ন|New legislation protects workers.
reoffend|verb|আবার অপরাধ করা|Many prisoners reoffend after release.
lenient|adj|নরম, শিথিল|The judge was too lenient.
juvenile|adj|কিশোর|Juvenile crime is a growing concern.
accountable|adj|জবাবদিহিমূলক|Leaders must be held accountable.` },
'Sport and leisure': { A2: `
team|noun|দল|Our team won the match.
match|noun|খেলা, ম্যাচ|The match starts at three.
hobby|noun|শখ|My hobby is painting.
gym|noun|ব্যায়ামাগার|I go to the gym after work.
win|verb|জেতা|Bangladesh won by five wickets.
lose|verb|হারা|We lost the final.
player|noun|খেলোয়াড়|He is the best player on the team.
relax|verb|বিশ্রাম নেওয়া|I relax by listening to music.`, B1: `
competition|noun|প্রতিযোগিতা|She entered a drawing competition.
championship|noun|চ্যাম্পিয়নশিপ|They won the national championship.
coach|noun|প্রশিক্ষক|The coach trains us every morning.
spectator|noun|দর্শক|Thousands of spectators filled the stadium.
leisure|noun|অবসর|What do you do in your leisure time?
outdoor|adj|বাইরের|I prefer outdoor activities.
challenging|adj|চ্যালেঞ্জিং|Climbing is challenging but fun.
amateur|adj|শৌখিন|He plays in an amateur league.
take up|phrasal verb|নতুন কিছু শুরু করা|I took up swimming last year.
energetic|adj|উদ্যমী|Children are very energetic.`, B2: `
sportsmanship|noun|খেলোয়াড়সুলভ আচরণ|He showed great sportsmanship.
professional|adj|পেশাদার|She became a professional athlete.
endurance|noun|সহনশক্তি|Marathons test your endurance.
sponsorship|noun|পৃষ্ঠপোষকতা|The team lost its sponsorship.
pastime|noun|বিনোদন|Reading is my favourite pastime.
spectacular|adj|চমৎকার|The final was spectacular.
participate|verb|অংশগ্রহণ করা|Everyone can participate in the race.
unwind|verb|মানসিক চাপ কমানো|I unwind with a long walk.`, C1: `
grassroots|adj|তৃণমূল|Grassroots football needs more money.
adrenaline|noun|অ্যাড্রেনালিন|Skydiving gives an adrenaline rush.
camaraderie|noun|সহমর্মিতা, বন্ধুত্ব|I love the camaraderie of team sports.
recreational|adj|বিনোদনমূলক|The park has recreational facilities.` },
'Science and research': { B1: `
experiment|noun|পরীক্ষা|We did an experiment in the lab.
scientist|noun|বিজ্ঞানী|Scientists study the ocean.
discover|verb|আবিষ্কার করা|Who discovered penicillin?
result|noun|ফলাফল|The results were surprising.
data|noun|তথ্য-উপাত্ত|We collected data from 200 people.
evidence|noun|প্রমাণ|There is evidence that exercise helps memory.
laboratory|noun|গবেষণাগার|The laboratory is on the third floor.
invention|noun|উদ্ভাবন|The printing press was a great invention.`, B2: `
hypothesis|noun|অনুমান|The results supported our hypothesis.
analyse|verb|বিশ্লেষণ করা|We need to analyse the figures.
significant|adj|উল্লেখযোগ্য|There was a significant difference.
conduct|verb|পরিচালনা করা|They conducted a survey of students.
findings|noun|গবেষণার ফল|The findings were published in May.
theory|noun|তত্ত্ব|Darwin's theory changed biology.
innovation|noun|নতুন উদ্ভাবন|Innovation drives economic growth.
breakthrough|noun|বড় সাফল্য|Scientists made a breakthrough in cancer research.
sample|noun|নমুনা|The sample included 500 adults.
ethical|adj|নৈতিক|Testing on animals raises ethical questions.`, C1: `
empirical|adj|অভিজ্ঞতাভিত্তিক|We need empirical evidence.
peer review|noun|সমকক্ষ পর্যালোচনা|The study passed peer review.
replicate|verb|পুনরায় করা|Other teams could not replicate the result.
correlation|noun|পারস্পরিক সম্পর্ক|There is a correlation between sleep and grades.
methodology|noun|পদ্ধতি|The methodology was clearly explained.
inconclusive|adj|অমীমাংসিত|The results were inconclusive.` },
'Culture and arts': { A2: `
music|noun|সংগীত|I listen to music on the bus.
festival|noun|উৎসব|Pohela Boishakh is a colourful festival.
painting|noun|চিত্রকর্ম|There is a painting on the wall.
dance|verb|নাচা|She loves to dance at weddings.
museum|noun|জাদুঘর|We visited the National Museum.
song|noun|গান|This song is very popular.`, B1: `
tradition|noun|ঐতিহ্য|It is a tradition to eat sweets at Eid.
culture|noun|সংস্কৃতি|I want to learn about Japanese culture.
artist|noun|শিল্পী|The artist painted the river.
exhibition|noun|প্রদর্শনী|There is a photo exhibition this week.
performance|noun|পরিবেশনা|The performance was amazing.
custom|noun|প্রথা|Taking off shoes indoors is a local custom.
celebrate|verb|উদযাপন করা|We celebrate Victory Day in December.
heritage|noun|ঐতিহ্য|The mosque is part of our heritage.`, B2: `
diversity|noun|বৈচিত্র্য|Cities are known for cultural diversity.
preserve|verb|সংরক্ষণ করা|We must preserve old buildings.
contemporary|adj|সমসাময়িক|I enjoy contemporary art.
craftsmanship|noun|কারিগরি দক্ষতা|Jamdani shows fine craftsmanship.
identity|noun|পরিচয়|Language is part of our identity.
globalisation|noun|বিশ্বায়ন|Globalisation affects local cultures.
masterpiece|noun|শ্রেষ্ঠ কর্ম|The novel is a masterpiece.
indigenous|adj|আদিবাসী|Indigenous languages are disappearing.`, C1: `
assimilate|verb|আত্মীকরণ করা|Immigrants often assimilate quickly.
homogeneous|adj|একরূপ|Culture is becoming more homogeneous.
patronage|noun|পৃষ্ঠপোষকতা|The arts need government patronage.
aesthetic|adj|নান্দনিক|The building has great aesthetic value.` },
'Housing and cities': { A2: `
flat|noun|ফ্ল্যাট|We live in a small flat.
rent|noun|ভাড়া|The rent is due on the first.
building|noun|ভবন|It is the tallest building in town.
street|noun|রাস্তা|Our street is quiet at night.
village|noun|গ্রাম|My grandparents live in a village.
bridge|noun|সেতু|The bridge crosses the river.`, B1: `
suburb|noun|শহরতলি|They moved to a suburb.
landlord|noun|বাড়িওয়ালা|The landlord fixed the tap.
traffic jam|noun|যানজট|I was stuck in a traffic jam.
public transport|noun|গণপরিবহন|Public transport is cheap here.
pollution|noun|দূষণ|Air pollution is high in winter.
facilities|noun|সুবিধাসমূহ|The area has good facilities.
residential|adj|আবাসিক|This is a quiet residential area.
noisy|adj|কোলাহলপূর্ণ|The road outside is noisy.`, B2: `
urbanisation|noun|নগরায়ণ|Urbanisation is happening fast in Asia.
infrastructure|noun|অবকাঠামো|The city needs better infrastructure.
overcrowded|adj|অতিরিক্ত ভিড়|Schools are overcrowded.
congestion|noun|যানজট|Congestion costs the economy money.
affordable housing|noun|সাশ্রয়ী আবাসন|There is not enough affordable housing.
green space|noun|সবুজ জায়গা|Cities need more green space.
slum|noun|বস্তি|Many families live in slums.
commute|noun|যাতায়াত|My commute takes an hour.`, C1: `
gentrification|noun|পুরনো এলাকা অভিজাতকরণ|Gentrification pushes poor people out.
sprawl|noun|অনিয়ন্ত্রিত বিস্তার|Urban sprawl destroys farmland.
amenities|noun|সুযোগ-সুবিধা|The flat is close to all amenities.
dilapidated|adj|জরাজীর্ণ|The old house was dilapidated.` },
'Jobs and workplace': { A2: `
job|noun|চাকরি|She found a new job.
office|noun|অফিস|I work in an office.
salary|noun|বেতন|He gets his salary every month.
colleague|noun|সহকর্মী|My colleagues are friendly.
meeting|noun|সভা|We have a meeting at ten.
interview|noun|সাক্ষাৎকার|I have a job interview tomorrow.`, B1: `
apply|verb|আবেদন করা|I applied for three jobs.
experience|noun|অভিজ্ঞতা|Do you have any work experience?
skill|noun|দক্ষতা|Computer skills are important.
deadline|noun|শেষ সময়সীমা|The deadline is Friday.
manager|noun|ব্যবস্থাপক|My manager gave me a new task.
promotion|noun|পদোন্নতি|She got a promotion last year.
part-time|adj|খণ্ডকালীন|I have a part-time job.
responsible|adj|দায়িত্বশীল|I am responsible for training staff.
teamwork|noun|দলগত কাজ|Teamwork is important here.
qualification|noun|যোগ্যতা|What qualifications do you need?`, B2: `
workload|noun|কাজের চাপ|My workload has doubled.
job satisfaction|noun|কাজে সন্তুষ্টি|Job satisfaction matters more than salary.
flexible|adj|নমনীয়|I want flexible working hours.
remote work|noun|দূর থেকে কাজ|Remote work saves travel time.
productive|adj|উৎপাদনশীল|I am more productive in the morning.
employer|noun|নিয়োগকর্তা|Employers value good communication.
resign|verb|পদত্যাগ করা|He resigned to start a business.
negotiate|verb|দর কষাকষি করা|She negotiated a higher salary.
recruit|verb|নিয়োগ দেওয়া|The company is recruiting engineers.
work-life balance|noun|কাজ ও জীবনের ভারসাম্য|A good work-life balance reduces stress.`, C1: `
entrepreneur|noun|উদ্যোক্তা|He is a young entrepreneur.
incentive|noun|প্রণোদনা|Bonuses are an incentive to work harder.
redundant|adj|ছাঁটাই হওয়া|Many workers were made redundant.
delegate|verb|দায়িত্ব অর্পণ করা|Good managers delegate tasks.
meritocracy|noun|মেধাতন্ত্র|A meritocracy rewards ability.` },
'Nature and animals': { A2: `
river|noun|নদী|The river floods every year.
forest|noun|বন|Tigers live in the Sundarbans forest.
bird|noun|পাখি|Many birds visit in winter.
weather|noun|আবহাওয়া|The weather is hot today.
season|noun|ঋতু|Spring is my favourite season.
flower|noun|ফুল|She grows flowers on her roof.`, B1: `
wildlife|noun|বন্যপ্রাণী|The park protects wildlife.
species|noun|প্রজাতি|Many species are in danger.
habitat|noun|আবাসস্থল|Cutting trees destroys habitats.
flood|noun|বন্যা|The flood damaged many homes.
drought|noun|খরা|The drought ruined the crops.
coast|noun|উপকূল|The cyclone hit the coast.
cyclone|noun|ঘূর্ণিঝড়|People moved to cyclone shelters.
protect|verb|রক্ষা করা|We must protect our rivers.`, B2: `
endangered|adj|বিপন্ন|The Bengal tiger is endangered.
extinction|noun|বিলুপ্তি|Some birds face extinction.
conservation|noun|সংরক্ষণ|Conservation projects need funding.
deforestation|noun|বন উজাড়|Deforestation causes floods.
ecosystem|noun|বাস্তুতন্ত্র|Mangroves are a rich ecosystem.
natural disaster|noun|প্রাকৃতিক দুর্যোগ|Bangladesh faces many natural disasters.
poaching|noun|অবৈধ শিকার|Poaching threatens elephants.
renewable|adj|নবায়নযোগ্য|Solar power is renewable.`, C1: `
biodiversity loss|noun|জীববৈচিত্র্য হ্রাস|Biodiversity loss is a global problem.
mitigate|verb|প্রশমিত করা|Trees mitigate flooding.
resilient|adj|সহনশীল|Coastal people are very resilient.
encroach|verb|অবৈধভাবে দখল করা|Farms encroach on the forest.` },
'Transport': { A2: `
train|noun|ট্রেন|The train leaves at seven.
ticket|noun|টিকিট|I bought a return ticket.
station|noun|স্টেশন|Meet me at the station.
drive|verb|গাড়ি চালানো|Can you drive?
late|adj|দেরি|The bus was late again.
road|noun|সড়ক|The road to Sylhet is busy.`, B1: `
passenger|noun|যাত্রী|The bus had forty passengers.
journey|noun|যাত্রা|The journey took six hours.
delay|noun|বিলম্ব|There was a delay because of fog.
fare|noun|ভাড়া|The bus fare has gone up.
rush hour|noun|ব্যস্ত সময়|Avoid travelling at rush hour.
vehicle|noun|যানবাহন|Old vehicles cause pollution.
metro|noun|মেট্রো রেল|The metro has made travel faster.
accident|noun|দুর্ঘটনা|Two people were hurt in the accident.`, B2: `
emissions|noun|নির্গমন|Cars produce harmful emissions.
pedestrian|noun|পথচারী|Roads should be safe for pedestrians.
fuel|noun|জ্বালানি|Fuel prices rose again.
electric vehicle|noun|বৈদ্যুতিক যান|Electric vehicles are becoming cheaper.
road safety|noun|সড়ক নিরাপত্তা|Road safety must improve.
carpool|verb|একসাথে গাড়িতে যাওয়া|We carpool to work.`, C1: `
gridlock|noun|সম্পূর্ণ যানজট|The city was in gridlock for hours.
sustainable transport|noun|টেকসই পরিবহন|Cycling is sustainable transport.
toll|noun|টোল|Drivers pay a toll on the bridge.` },
'Personality and relationships': { A2: `
friendly|adj|বন্ধুত্বপূর্ণ|Our neighbours are very friendly.
kind|adj|দয়ালু|She is kind to everyone.
funny|adj|মজার|My uncle is very funny.
shy|adj|লাজুক|He was shy as a child.
lazy|adj|অলস|I feel lazy on Fridays.
honest|adj|সৎ|An honest person tells the truth.`, B1: `
confident|adj|আত্মবিশ্বাসী|She is confident when she speaks.
patient|adj|ধৈর্যশীল|Teachers must be patient.
generous|adj|উদার|He is generous with his time.
reliable|adj|নির্ভরযোগ্য|I need a reliable friend.
ambitious|adj|উচ্চাকাঙ্ক্ষী|She is ambitious about her career.
get on with|phrasal verb|ভালো সম্পর্ক রাখা|I get on well with my sister.
argue|verb|তর্ক করা|My brothers argue about football.
trust|verb|বিশ্বাস করা|I trust my best friend.`, B2: `
easy-going|adj|সহজ-সরল|My father is very easy-going.
stubborn|adj|জেদি|He is too stubborn to say sorry.
supportive|adj|সহায়ক|My family is very supportive.
outgoing|adj|মিশুক|Outgoing people make friends easily.
considerate|adj|বিবেচক|It was considerate of you to call.
role model|noun|আদর্শ ব্যক্তি|My teacher is my role model.
bond|noun|বন্ধন|There is a strong bond between us.
peer pressure|noun|সমবয়সীদের চাপ|Teenagers face peer pressure.`, C1: `
conscientious|adj|কর্তব্যপরায়ণ|She is a conscientious student.
introverted|adj|অন্তর্মুখী|Introverted people need quiet time.
empathetic|adj|সহানুভূতিশীল|Nurses must be empathetic.
compatible|adj|সামঞ্জস্যপূর্ণ|We are very compatible as friends.` }
};
for (const [topic, lv] of Object.entries(VOCAB2)) for (const [level, txt] of Object.entries(lv)) for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) VOCAB.push([p[0].trim(), p[1].trim(), p[2].trim(), p[3].trim(), level, topic]); }
for (const [t, lv] of Object.entries(VOCAB2)) { VOCAB_SRC[t] = VOCAB_SRC[t] || {}; for (const [l, s] of Object.entries(lv)) VOCAB_SRC[t][l] = (VOCAB_SRC[t][l] || '') + '\n' + s; }

// Kotha word bank, year 1 part 3. word|part of speech|Bangla|example sentence
const VOCAB3 = {
'Everyday verbs': { A1: `
bring|verb|নিয়ে আসা|Please bring your book tomorrow.
carry|verb|বহন করা|Can you carry this bag for me?
cook|verb|রান্না করা|My mother cooks every evening.
find|verb|খুঁজে পাওয়া|I can't find my keys.
give|verb|দেওয়া|She gave me a pen.
go|verb|যাওয়া|We go to the market on Fridays.
hear|verb|শোনা|Did you hear that noise?
know|verb|জানা|I know the answer.
leave|verb|চলে যাওয়া|The bus leaves at eight.
listen|verb|মনোযোগ দিয়ে শোনা|Listen to the teacher.
make|verb|তৈরি করা|I make tea in the morning.
meet|verb|দেখা করা|Let's meet at the station.
need|verb|প্রয়োজন হওয়া|I need some water.
put|verb|রাখা|Put your phone on the table.
say|verb|বলা|What did he say?
see|verb|দেখা|I can see the river from here.
sell|verb|বিক্রি করা|They sell fresh fish.
sit|verb|বসা|Please sit down.
start|verb|শুরু করা|The class starts at nine.
stop|verb|থামা|The bus stops here.
take|verb|নেওয়া|Take an umbrella with you.
tell|verb|বলা, জানানো|Tell me about your family.
try|verb|চেষ্টা করা|Try this cake.
use|verb|ব্যবহার করা|I use my phone for everything.
walk|verb|হাঁটা|I walk to school.
wash|verb|ধোয়া|Wash your hands before eating.
watch|verb|দেখা (টিভি ইত্যাদি)|We watch films at the weekend.
wear|verb|পরা|She wears a blue dress.`, A2: `
arrive|verb|পৌঁছানো|We arrived late at night.
choose|verb|বেছে নেওয়া|Choose one colour.
decide|verb|সিদ্ধান্ত নেওয়া|I decided to stay home.
describe|verb|বর্ণনা করা|Describe your best friend.
enjoy|verb|উপভোগ করা|I enjoy long walks.
finish|verb|শেষ করা|Finish your homework first.
invite|verb|আমন্ত্রণ জানানো|They invited us to dinner.
join|verb|যোগ দেওয়া|I joined a football club.
keep|verb|রাখা|Keep the change.
mean|verb|বোঝানো|What does this word mean?
plan|verb|পরিকল্পনা করা|We planned a trip to Sylhet.
prepare|verb|প্রস্তুত করা|I prepared for the test all week.
repeat|verb|পুনরাবৃত্তি করা|Could you repeat that?
reply|verb|উত্তর দেওয়া|Please reply to my email.
spell|verb|বানান করা|How do you spell your name?
travel|verb|ভ্রমণ করা|I love to travel by train.
turn off|phrasal verb|বন্ধ করা|Turn off the lights, please.
worry|verb|দুশ্চিন্তা করা|Don't worry about the exam.` },
'Describing things': { A1: `
big|adj|বড়|They live in a big house.
small|adj|ছোট|I have a small room.
new|adj|নতুন|I bought new shoes.
long|adj|লম্বা|It was a long day.
short|adj|ছোট, খাটো|The film was short.
beautiful|adj|সুন্দর|What a beautiful view!
cheap|adj|সস্তা|Vegetables are cheap in summer.
full|adj|পূর্ণ|The bus is full.
empty|adj|খালি|The room was empty.
fast|adj|দ্রুত|This train is very fast.
slow|adj|ধীর|The internet is slow today.
heavy|adj|ভারী|This box is heavy.`, A2: `
comfortable|adj|আরামদায়ক|This chair is very comfortable.
dangerous|adj|বিপজ্জনক|It is dangerous to swim here.
different|adj|ভিন্ন|Every city is different.
important|adj|গুরুত্বপূর্ণ|Sleep is important.
modern|adj|আধুনিক|They live in a modern flat.
popular|adj|জনপ্রিয়|Cricket is popular in Bangladesh.
similar|adj|একই রকম|Our ideas are similar.
traditional|adj|ঐতিহ্যবাহী|We wore traditional clothes.
useful|adj|উপকারী|This app is very useful.
wonderful|adj|চমৎকার|We had a wonderful time.`, B1: `
ancient|adj|প্রাচীন|We visited an ancient temple.
annoying|adj|বিরক্তিকর|The noise is really annoying.
convenient|adj|সুবিধাজনক|The shop is in a convenient place.
impressive|adj|চিত্তাকর্ষক|Her speech was impressive.
peaceful|adj|শান্তিপূর্ণ|The village is very peaceful.
practical|adj|ব্যবহারিক|We need a practical solution.
rare|adj|বিরল|This bird is very rare.
unusual|adj|অস্বাভাবিক|It was an unusual day.
valuable|adj|মূল্যবান|Time is valuable.
fascinating|adj|মুগ্ধকর|History is fascinating.` },
'Time and frequency': { A1: `
always|adv|সবসময়|I always drink tea in the morning.
never|adv|কখনো না|I never eat meat.
often|adv|প্রায়ই|We often go to the park.
early|adv|তাড়াতাড়ি|I get up early.
week|noun|সপ্তাহ|I study five days a week.
month|noun|মাস|My birthday is next month.
year|noun|বছর|I started English last year.
hour|noun|ঘণ্টা|The class lasts an hour.`, A2: `
rarely|adv|কদাচিৎ|I rarely watch TV.
recently|adv|সম্প্রতি|I recently moved house.
already|adv|ইতিমধ্যে|I have already eaten.
yet|adv|এখনও|I haven't finished yet.
soon|adv|শীঘ্রই|See you soon.
once|adv|একবার|I have been there once.
twice|adv|দুবার|I call my mother twice a week.
weekend|noun|সপ্তাহান্ত|What did you do at the weekend?`, B1: `
occasionally|adv|মাঝে মাঝে|I occasionally eat fast food.
nowadays|adv|আজকাল|Nowadays, everyone has a phone.
eventually|adv|অবশেষে|Eventually, we found the hotel.
immediately|adv|সঙ্গে সঙ্গে|Call me immediately.
in the long run|phrase|দীর্ঘমেয়াদে|Saving money helps in the long run.
these days|phrase|আজকাল|These days I read more.` },
'Phrasal verbs': { B1: `
look for|phrasal verb|খোঁজা|I'm looking for my glasses.
look forward to|phrasal verb|অধীর আগ্রহে অপেক্ষা করা|I look forward to hearing from you.
give up|phrasal verb|ছেড়ে দেওয়া|Don't give up learning English.
find out|phrasal verb|জানতে পারা|I found out the truth.
set up|phrasal verb|প্রতিষ্ঠা করা|She set up her own business.
turn down|phrasal verb|প্রত্যাখ্যান করা|He turned down the job offer.
put off|phrasal verb|পিছিয়ে দেওয়া|Don't put off your homework.
come up with|phrasal verb|ধারণা বের করা|We came up with a plan.
run out of|phrasal verb|ফুরিয়ে যাওয়া|We ran out of milk.
get over|phrasal verb|কাটিয়ে ওঠা|It took weeks to get over the flu.
pick up|phrasal verb|তুলে নেওয়া, শিখে ফেলা|I picked up some Hindi from films.
carry on|phrasal verb|চালিয়ে যাওয়া|Carry on with your work.
fill in|phrasal verb|পূরণ করা|Fill in this form, please.
go on|phrasal verb|চলতে থাকা|The meeting went on for hours.
bring up|phrasal verb|লালনপালন করা; প্রসঙ্গ তোলা|My grandmother brought me up.
call off|phrasal verb|বাতিল করা|They called off the match.
cut down on|phrasal verb|কমানো|I'm cutting down on sugar.
deal with|phrasal verb|সামলানো|How do you deal with stress?`, B2: `
account for|phrasal verb|ব্যাখ্যা করা; অংশ হওয়া|Rice accounts for half of the farm output.
break down|phrasal verb|নষ্ট হওয়া; ভেঙে পড়া|The car broke down on the highway.
catch up on|phrasal verb|পিছিয়ে পড়া কাজ করে ফেলা|I need to catch up on sleep.
figure out|phrasal verb|বুঝে বের করা|I can't figure out this problem.
keep up with|phrasal verb|তাল মিলিয়ে চলা|It's hard to keep up with technology.
point out|phrasal verb|দেখিয়ে দেওয়া|She pointed out my mistake.
rule out|phrasal verb|বাদ দেওয়া|We can't rule out rain.
stand out|phrasal verb|আলাদা হয়ে চোখে পড়া|Her essay stood out.
take over|phrasal verb|নিয়ন্ত্রণ নেওয়া|Robots may take over some jobs.
phase out|phrasal verb|ধীরে ধীরে বন্ধ করা|Plastic bags are being phased out.
bring about|phrasal verb|ঘটানো|Technology brought about big changes.
look into|phrasal verb|তদন্ত করা|The police are looking into it.` },
'IELTS collocations': { B1: `
make progress|phrase|অগ্রগতি করা|I am making progress in English.
make a decision|phrase|সিদ্ধান্ত নেওয়া|It's time to make a decision.
take part in|phrase|অংশ নেওয়া|I took part in a debate.
pay attention|phrase|মনোযোগ দেওয়া|Pay attention to the instructions.
do research|phrase|গবেষণা করা|I did research on climate.
have an effect on|phrase|প্রভাব ফেলা|Music has an effect on mood.
save time|phrase|সময় বাঁচানো|Online banking saves time.
spend time|phrase|সময় কাটানো|I spend time with my family.`, B2: `
play a key role|phrase|গুরুত্বপূর্ণ ভূমিকা রাখা|Parents play a key role in education.
raise awareness|phrase|সচেতনতা বাড়ানো|The campaign raised awareness of dengue.
meet the needs|phrase|চাহিদা পূরণ করা|Schools must meet the needs of all students.
pose a threat|phrase|হুমকি সৃষ্টি করা|Plastic poses a threat to sea life.
take measures|phrase|ব্যবস্থা নেওয়া|The government took measures to cut pollution.
reach a conclusion|phrase|সিদ্ধান্তে পৌঁছানো|We reached a conclusion after a long talk.
draw attention to|phrase|দৃষ্টি আকর্ষণ করা|The report drew attention to child labour.
bear in mind|phrase|মনে রাখা|Bear in mind that prices change.
gain experience|phrase|অভিজ্ঞতা অর্জন করা|Internships help students gain experience.
widen the gap|phrase|ব্যবধান বাড়ানো|Technology may widen the gap between rich and poor.
a wide range of|phrase|বিভিন্ন ধরনের|The shop sells a wide range of goods.
have a negative impact|phrase|নেতিবাচক প্রভাব ফেলা|Noise has a negative impact on health.`, C1: `
a growing body of evidence|phrase|ক্রমবর্ধমান প্রমাণ|A growing body of evidence links sleep and memory.
strike a balance|phrase|ভারসাম্য রাখা|We must strike a balance between work and rest.
come under fire|phrase|সমালোচনার মুখে পড়া|The plan came under fire from experts.
address the issue|phrase|সমস্যাটির সমাধানে কাজ করা|Leaders must address the issue of poverty.
pave the way for|phrase|পথ তৈরি করা|The discovery paved the way for new drugs.` },
'Academic words': { B2: `
assess|verb|মূল্যায়ন করা|Teachers assess students every term.
benefit|noun|উপকার|Exercise has many benefits.
concept|noun|ধারণা|The concept is easy to understand.
consist of|verb|গঠিত হওয়া|The test consists of four parts.
context|noun|প্রেক্ষাপট|Read the word in context.
create|verb|সৃষ্টি করা|The project created many jobs.
define|verb|সংজ্ঞায়িত করা|How do you define success?
distribute|verb|বিতরণ করা|Food was distributed to families.
establish|verb|প্রতিষ্ঠা করা|The school was established in 1950.
estimate|verb|আনুমানিক হিসাব করা|Experts estimate that prices will rise.
identify|verb|শনাক্ত করা|Can you identify the problem?
indicate|verb|নির্দেশ করা|The graph indicates a rise in sales.
interpret|verb|ব্যাখ্যা করা|It is hard to interpret the data.
involve|verb|জড়িত থাকা|The job involves a lot of travel.
issue|noun|সমস্যা, বিষয়|Pollution is a serious issue.
major|adj|প্রধান|Traffic is a major problem.
method|noun|পদ্ধতি|What method do you use to study?
occur|verb|ঘটা|Floods occur every year.
policy|noun|নীতি|The new policy helps farmers.
principle|noun|নীতি, মূলনীতি|Honesty is an important principle.
process|noun|প্রক্রিয়া|Learning is a slow process.
require|verb|প্রয়োজন হওয়া|The job requires good English.
role|noun|ভূমিকা|Teachers play an important role.
section|noun|অংশ|Read the first section.
sector|noun|খাত|The garment sector employs millions.
source|noun|উৎস|Rice is a main source of energy.
specific|adj|নির্দিষ্ট|Give a specific example.
structure|noun|কাঠামো|The essay has a clear structure.
achieve|verb|অর্জন করা|She achieved a band 7.
affect|verb|প্রভাবিত করা|Weather affects our mood.
available|adj|সহজলভ্য|Free books are available online.
aware|adj|সচেতন|Are you aware of the risks?
challenge|noun|চ্যালেঞ্জ|Climate change is a global challenge.
community|noun|সম্প্রদায়|The community built a school.
consequence|noun|পরিণাম|Every choice has consequences.
encourage|verb|উৎসাহিত করা|Parents should encourage reading.
ensure|verb|নিশ্চিত করা|We must ensure everyone is safe.
feature|noun|বৈশিষ্ট্য|The phone has many features.
impact|noun|প্রভাব|Social media has a big impact.
maintain|verb|বজায় রাখা|Maintain a healthy weight.
obtain|verb|অর্জন করা, পাওয়া|You must obtain a visa first.
potential|adj|সম্ভাব্য|There are potential risks.
previous|adj|পূর্ববর্তী|My previous job was in Dhaka.
range|noun|পরিসর|Prices range from 100 to 500 taka.
reduce|verb|কমানো|We should reduce plastic use.
rely on|verb|নির্ভর করা|Many people rely on public transport.
resource|noun|সম্পদ|Water is a precious resource.
strategy|noun|কৌশল|What is your study strategy?
sufficient|adj|যথেষ্ট|There is not sufficient evidence.
transfer|verb|স্থানান্তর করা|I transferred money to my brother.`, C1: `
allocate|verb|বরাদ্দ করা|The government allocated more money to health.
coherent|adj|সুসংগত|Your argument must be coherent.
comprehensive|adj|ব্যাপক|We need a comprehensive plan.
constrain|verb|সীমাবদ্ধ করা|Lack of money constrains growth.
contradict|verb|বিরোধিতা করা|The two reports contradict each other.
derive|verb|উৎপন্ন হওয়া|Many English words derive from Latin.
diminish|verb|কমে যাওয়া|His influence diminished over time.
discrete|adj|পৃথক|The course has three discrete parts.
explicit|adj|স্পষ্ট|Give explicit instructions.
implement|verb|বাস্তবায়ন করা|The plan was implemented last year.
implication|noun|তাৎপর্য, প্রভাব|Think about the implications of this law.
inherent|adj|অন্তর্নিহিত|There are inherent risks in any business.
integrate|verb|একীভূত করা|Technology should be integrated into teaching.
intrinsic|adj|সহজাত|Learning has intrinsic value.
notion|noun|ধারণা|I reject the notion that money is everything.
paradox|noun|আপাতবিরোধ|It is a paradox that richer people are often busier.
predominantly|adv|প্রধানত|The area is predominantly rural.
prospect|noun|সম্ভাবনা|Job prospects are good for nurses.
subsequent|adj|পরবর্তী|Subsequent studies confirmed the result.
underlying|adj|অন্তর্নিহিত|What is the underlying cause?
viable|adj|বাস্তবসম্মত|Solar power is a viable option.
whereby|conj|যার মাধ্যমে|A system whereby students learn online.` },
'Government and society': { B1: `
election|noun|নির্বাচন|The election is next year.
vote|verb|ভোট দেওয়া|Young people should vote.
citizen|noun|নাগরিক|Every citizen has rights.
tax|noun|কর|We pay tax on our income.
rights|noun|অধিকার|Children have the right to education.
public|adj|সরকারি, জনসাধারণের|Public hospitals are free.
private|adj|বেসরকারি|She works for a private company.
minister|noun|মন্ত্রী|The minister opened the bridge.`, B2: `
authority|noun|কর্তৃপক্ষ|The local authority repaired the road.
campaign|noun|প্রচারণা|They started a campaign against smoking.
democracy|noun|গণতন্ত্র|Democracy depends on free elections.
funding|noun|অর্থায়ন|The project needs more funding.
regulation|noun|বিধিমালা|New regulations protect workers.
subsidy|noun|ভর্তুকি|Farmers receive a fertiliser subsidy.
welfare state|noun|কল্যাণ রাষ্ট্র|Some countries have a strong welfare state.
priority|noun|অগ্রাধিকার|Education should be a priority.
intervene|verb|হস্তক্ষেপ করা|Should the government intervene?
reform|noun|সংস্কার|The country needs education reform.`, C1: `
bureaucracy|noun|আমলাতন্ত্র|Bureaucracy slows down business.
transparency|noun|স্বচ্ছতা|We need transparency in spending.
mandatory|adj|বাধ্যতামূলক|Wearing a helmet is mandatory.
infringe|verb|লঙ্ঘন করা|Cameras may infringe on privacy.
disparity|noun|বৈষম্য|There is a disparity between rich and poor areas.
civic|adj|নাগরিক|Voting is a civic duty.` },
'Energy and resources': { B1: `
electricity|noun|বিদ্যুৎ|We lost electricity during the storm.
solar panel|noun|সৌর প্যানেল|Many villages use solar panels.
gas|noun|গ্যাস|We cook with gas.
oil|noun|তেল|Oil prices went up.
power cut|noun|লোডশেডিং|There was a power cut last night.
save energy|phrase|শক্তি সাশ্রয় করা|Turn off lights to save energy.`, B2: `
fossil fuels|noun|জীবাশ্ম জ্বালানি|Fossil fuels cause climate change.
wind farm|noun|বায়ু বিদ্যুৎ কেন্দ্র|A wind farm was built on the coast.
efficient|adj|দক্ষ, কার্যকর|LED bulbs are more efficient.
shortage|noun|ঘাটতি|There is a water shortage in summer.
consume|verb|ব্যবহার/ভোগ করা|Air conditioners consume a lot of power.
generate|verb|উৎপাদন করা|The dam generates electricity.
supply|noun|সরবরাহ|The gas supply is limited.
demand|noun|চাহিদা|Demand for energy is rising.`, C1: `
finite|adj|সীমিত|Oil is a finite resource.
deplete|verb|নিঃশেষ করা|We are depleting groundwater.
carbon-neutral|adj|কার্বন নিরপেক্ষ|The company aims to be carbon-neutral.
viable alternative|phrase|বাস্তবসম্মত বিকল্প|Solar is a viable alternative to coal.` },
'Childhood and growing up': { A2: `
toy|noun|খেলনা|My favourite toy was a red car.
playground|noun|খেলার মাঠ|Children play in the playground.
childhood|noun|শৈশব|I had a happy childhood.
teenager|noun|কিশোর-কিশোরী|Teenagers love their phones.
adult|noun|প্রাপ্তবয়স্ক|Adults need eight hours of sleep.`, B1: `
behaviour|noun|আচরণ|Good behaviour should be praised.
strict|adj|কড়া|My father was very strict.
spoil|verb|আদর দিয়ে নষ্ট করা|Grandparents often spoil children.
independent|adj|স্বনির্ভর|Children should learn to be independent.
responsibility|noun|দায়িত্ব|Pets teach children responsibility.
memories|noun|স্মৃতি|I have good memories of my village.`, B2: `
upbringing|noun|লালনপালন|My upbringing was quite traditional.
role reversal|noun|ভূমিকা বদল|Some fathers now stay at home: a role reversal.
generation gap|noun|প্রজন্মের ব্যবধান|There is a generation gap in music taste.
discipline|verb|শৃঙ্খলা শেখানো|How should parents discipline children?
self-esteem|noun|আত্মসম্মান|Praise builds self-esteem.
mature|adj|পরিণত|She is mature for her age.`, C1: `
formative years|noun|গঠনের বছরগুলো|Our formative years shape our values.
adolescence|noun|কৈশোর|Adolescence can be a difficult time.
impressionable|adj|সহজে প্রভাবিত হয় এমন|Children are impressionable.` },
'Ageing and older people': { B1: `
retirement|noun|অবসর|My father enjoys his retirement.
pension|noun|পেনশন|She lives on a small pension.
grandparents|noun|দাদা-দাদি, নানা-নানি|My grandparents live with us.
care home|noun|বৃদ্ধাশ্রম|Care homes are rare in Bangladesh.
wisdom|noun|প্রজ্ঞা|Older people share their wisdom.`, B2: `
ageing population|noun|বয়স্ক জনগোষ্ঠী বৃদ্ধি|Japan has an ageing population.
dependent|adj|নির্ভরশীল|Many old people are dependent on their children.
lifelong learning|noun|আজীবন শিক্ষা|Lifelong learning keeps the mind active.
healthcare costs|noun|স্বাস্থ্যসেবা ব্যয়|Healthcare costs rise with age.
isolation|noun|নিঃসঙ্গতা|Isolation is common among the elderly.`, C1: `
demographic|adj|জনসংখ্যাগত|Demographic change affects the economy.
burden|noun|বোঝা|Caring for parents can be a burden.
intergenerational|adj|প্রজন্মের মধ্যে|Intergenerational living has benefits.` }
};
for (const [topic, lv] of Object.entries(VOCAB3)) { VOCAB_SRC[topic] = VOCAB_SRC[topic] || {}; for (const [level, txt] of Object.entries(lv)) { VOCAB_SRC[topic][level] = (VOCAB_SRC[topic][level] || '') + '\n' + txt; for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) VOCAB.push([p[0].trim(), p[1].trim(), p[2].trim(), p[3].trim(), level, topic]); } } }

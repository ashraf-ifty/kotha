// Kotha word bank, year 1 part 7. word|part of speech|Bangla|example sentence
const VOCAB7 = {
'Colours, shapes and sizes': { A1: `
red|adj|লাল|She has a red bag.
blue|adj|নীল|The sky is blue.
green|adj|সবুজ|The fields are green.
yellow|adj|হলুদ|Mangoes are yellow when ripe.
black|adj|কালো|He wears black shoes.
white|adj|সাদা|The wall is white.
circle|noun|বৃত্ত|Draw a circle.
square|noun|বর্গক্ষেত্র|The table is a square.
round|adj|গোল|The plate is round.
wide|adj|চওড়া|The river is very wide.`, A2: `
narrow|adj|সরু|The street is narrow.
deep|adj|গভীর|The lake is deep.
shallow|adj|অগভীর|The water is shallow here.
bright|adj|উজ্জ্বল|The room is bright.
pale|adj|ফ্যাকাশে|You look pale.
striped|adj|ডোরাকাটা|He wore a striped shirt.
tiny|adj|অতি ক্ষুদ্র|The baby has tiny hands.
enormous|adj|বিশাল|The elephant was enormous.` },
'Animals': { A1: `
dog|noun|কুকুর|The dog is barking.
cat|noun|বিড়াল|Our cat sleeps all day.
horse|noun|ঘোড়া|He rides a horse.
chicken|noun|মুরগি|We keep chickens.
goat|noun|ছাগল|The goat eats grass.
duck|noun|হাঁস|Ducks swim in the pond.`, A2: `
tiger|noun|বাঘ|The Bengal tiger is famous.
elephant|noun|হাতি|Elephants are very big.
monkey|noun|বানর|Monkeys live in the forest.
snake|noun|সাপ|Be careful of snakes.
insect|noun|পোকামাকড়|Insects are everywhere in summer.
mosquito|noun|মশা|Mosquitoes spread dengue.
pet|noun|পোষা প্রাণী|Do you have a pet?
zoo|noun|চিড়িয়াখানা|We went to the zoo.`, B1: `
crocodile|noun|কুমির|Crocodiles live in the Sundarbans.
dolphin|noun|ডলফিন|We saw dolphins in the river.
feed|verb|খাওয়ানো|Don't feed the animals.
wild|adj|বন্য|Wild animals need space.
cruelty|noun|নিষ্ঠুরতা|Animal cruelty is a crime.
breed|verb|প্রজনন করা|Turtles breed on this beach.` },
'Movement and actions': { A2: `
climb|verb|আরোহণ করা|We climbed the hill.
jump|verb|লাফানো|The children jumped into the pond.
throw|verb|ছুড়ে মারা|Throw the ball to me.
catch|verb|ধরা|Catch the ball!
pull|verb|টানা|Pull the door.
push|verb|ঠেলা|Push the button.
fall|verb|পড়ে যাওয়া|Be careful, don't fall.
hold|verb|ধরে রাখা|Hold my hand.
lift|verb|তোলা|Can you lift this box?
drop|verb|ফেলে দেওয়া|I dropped my phone.
follow|verb|অনুসরণ করা|Follow me.
cross|verb|পার হওয়া|Cross the road carefully.` },
'Question words and connectors': { A1: `
who|pron|কে|Who is that man?
what|pron|কী|What is your name?
where|adv|কোথায়|Where do you live?
when|adv|কখন|When is your birthday?
why|adv|কেন|Why are you late?
how|adv|কীভাবে|How do you go to work?
which|pron|কোনটি|Which bag is yours?
or|conj|অথবা|Tea or coffee?`, A2: `
if|conj|যদি|If it rains, I'll stay home.
until|conj|যতক্ষণ না|Wait until I come.
while|conj|যখন, যতক্ষণ|I listen to music while I cook.
unless|conj|যদি না|You'll fail unless you study.
both|det|উভয়|Both answers are correct.
either|det|যেকোনো একটি|You can take either bus.
neither|det|কোনোটিই নয়|Neither of us knew.
instead|adv|পরিবর্তে|Let's walk instead.` },
'Academic words 2': { B2: `
accurate|adj|নির্ভুল|Make sure the data is accurate.
adequate|adj|পর্যাপ্ত|There is no adequate housing.
alternative|noun|বিকল্প|Is there an alternative?
annual|adj|বার্ষিক|The annual report is out.
apparent|adj|স্পষ্ট|It became apparent that he was lying.
aspect|noun|দিক|Consider every aspect of the problem.
category|noun|শ্রেণি|Put the words into categories.
component|noun|উপাদান|Each component is important.
consent|noun|সম্মতি|You need your parents' consent.
considerable|adj|উল্লেখযোগ্য|It took considerable effort.
constant|adj|স্থির, অবিরাম|There is constant noise.
contribute|verb|অবদান রাখা|Everyone can contribute.
convert|verb|রূপান্তর করা|Convert dollars to taka.
criteria|noun|মানদণ্ড|What are the criteria for marking?
domestic|adj|অভ্যন্তরীণ|Domestic flights are cheap.
emphasis|noun|জোর|There is a strong emphasis on grammar.
equivalent|adj|সমতুল্য|One dollar is equivalent to about 120 taka.
evaluate|verb|মূল্যায়ন করা|We need to evaluate the results.
exclude|verb|বাদ দেওয়া|Prices exclude tax.
expansion|noun|সম্প্রসারণ|The company plans expansion.
framework|noun|কাঠামো|We need a legal framework.
fundamental|adj|মৌলিক|Education is a fundamental right.
generate|verb|সৃষ্টি করা|Tourism generates income.
initial|adj|প্রাথমিক|My initial reaction was surprise.
instance|noun|দৃষ্টান্ত|For instance, rice prices rose.
investigate|verb|তদন্ত করা|Police investigated the crime.
labour|noun|শ্রম|Labour costs are low.
locate|verb|অবস্থান খুঁজে বের করা|Can you locate the city on the map?
objective|noun|উদ্দেশ্য|What is the objective of the study?
participate|verb|অংশ নেওয়া|Everyone should participate.
perceive|verb|উপলব্ধি করা|How do people perceive the problem?
primary|adj|প্রাথমিক|The primary cause is poverty.
purchase|verb|ক্রয় করা|You can purchase tickets online.
regulate|verb|নিয়ন্ত্রণ করা|The government regulates prices.
reliance|noun|নির্ভরতা|Reliance on oil is risky.
resolve|verb|সমাধান করা|We resolved the problem.
retain|verb|ধরে রাখা|Companies want to retain good staff.
stability|noun|স্থিতিশীলতা|The economy needs stability.
sustain|verb|টিকিয়ে রাখা|We cannot sustain this growth.
technique|noun|কৌশল|Learn a new memory technique.
temporary|adj|অস্থায়ী|It's a temporary job.
ultimate|adj|চূড়ান্ত|The ultimate goal is to pass.
vary|verb|ভিন্ন হওয়া|Prices vary from shop to shop.
volume|noun|পরিমাণ|The volume of traffic has grown.` },
'Academic words 3': { C1: `
abstract|adj|বিমূর্ত|Love is an abstract idea.
accumulate|verb|জমা হওয়া|Plastic accumulates in the sea.
advocate|noun|সমর্থক|She is an advocate of free education.
ambiguous|adj|দ্ব্যর্থক|The question was ambiguous.
anticipate|verb|পূর্বাভাস করা|We anticipate higher prices.
arbitrary|adj|খেয়ালখুশিমতো|The rule seems arbitrary.
coincide|verb|একই সময়ে ঘটা|My exam coincides with Eid.
commodity|noun|পণ্য|Rice is an important commodity.
compile|verb|সংকলন করা|We compiled a list of words.
comprise|verb|গঠিত হওয়া|The test comprises four parts.
concurrent|adj|একযোগে|There were concurrent events.
deviate|verb|বিচ্যুত হওয়া|Don't deviate from the plan.
differentiate|verb|পার্থক্য করা|Can you differentiate the two sounds?
discriminate|verb|বৈষম্য করা|It is illegal to discriminate.
eliminate|verb|দূর করা|We must eliminate poverty.
empirical evidence|noun|অভিজ্ঞতামূলক প্রমাণ|There is empirical evidence for this.
exploit|verb|শোষণ করা|Some companies exploit workers.
facilitate|verb|সহজতর করা|Apps facilitate learning.
hierarchy|noun|ক্রমোচ্চ শ্রেণিবিন্যাস|Companies have a clear hierarchy.
ideology|noun|মতাদর্শ|Political ideology shapes policy.
incidence|noun|ঘটনার হার|The incidence of malaria has fallen.
infrastructure investment|noun|অবকাঠামো বিনিয়োগ|Infrastructure investment creates jobs.
manipulate|verb|কারসাজি করা|Adverts manipulate our desires.
mediate|verb|মধ্যস্থতা করা|A teacher mediated the argument.
nonetheless|adv|তা সত্ত্বেও|It was hard; nonetheless, we finished.
offset|verb|পূরণ করা|Trees can offset carbon emissions.
precede|verb|পূর্বে ঘটা|A storm preceded the flood.
proportionate|adj|আনুপাতিক|The punishment should be proportionate.
rationale|noun|যুক্তি|What is the rationale behind the plan?
scenario|noun|পরিস্থিতি|In the worst scenario, prices double.
simulate|verb|অনুকরণ করা|The software simulates a real exam.
subsidise|verb|ভর্তুকি দেওয়া|The government subsidises fertiliser.
supplement|noun|সম্পূরক|Vitamin supplements are popular.
terminate|verb|সমাপ্ত করা|The contract was terminated.
thereby|adv|এর ফলে|Prices fell, thereby helping families.
undergo|verb|ভোগ করা, পার হওয়া|The city is undergoing rapid change.
utilise|verb|ব্যবহার করা|We should utilise solar energy.
widespread concern|noun|ব্যাপক উদ্বেগ|There is widespread concern about air quality.` },
'Speaking words: opinions': { B1: `
opinion|noun|মতামত|In my opinion, it's a good idea.
point of view|noun|দৃষ্টিকোণ|From my point of view, it's fair.
disagree|verb|দ্বিমত পোষণ করা|I disagree with you.
definitely|adv|অবশ্যই|I definitely want to go.
probably|adv|সম্ভবত|It will probably rain.
personally|adv|ব্যক্তিগতভাবে|Personally, I prefer tea.
actually|adv|আসলে|Actually, I've never been there.
honestly|adv|সত্যি বলতে|Honestly, I don't know.`, B2: `
convinced|adj|নিশ্চিত, বিশ্বাসী|I'm convinced it's true.
doubtful|adj|সন্দিহান|I'm doubtful it will work.
in favour of|phrase|পক্ষে|I'm in favour of free education.
opposed to|phrase|বিপক্ষে|I'm opposed to the new rule.
debatable|adj|বিতর্কসাপেক্ষ|That's debatable.
controversial|adj|বিতর্কিত|It's a controversial topic.
justified|adj|যুক্তিসঙ্গত|Your anger is justified.
outweigh the benefits|phrase|সুবিধার চেয়ে বেশি হওয়া|The risks outweigh the benefits.` },
'Work and study habits': { B1: `
concentrate|verb|মনোযোগ দেওয়া|I can't concentrate with music on.
motivation|noun|অনুপ্রেরণা|I lost my motivation.
goal|noun|লক্ষ্য|My goal is band 7.
routine|noun|দৈনন্দিন রুটিন|A good routine helps.
distraction|noun|মনোযোগ বিক্ষেপ|My phone is a big distraction.
effort|noun|প্রচেষ্টা|Success takes effort.
target|noun|লক্ষ্যমাত্রা|I set a daily target.
review|verb|পর্যালোচনা করা|Review your notes every week.`, B2: `
time management|noun|সময় ব্যবস্থাপনা|Good time management reduces stress.
self-discipline|noun|আত্মনিয়ন্ত্রণ|Online study needs self-discipline.
consistent|adj|ধারাবাহিক|Be consistent with your practice.
burnout|noun|অবসাদ|Too much work leads to burnout.
productivity tool|noun|উৎপাদনশীলতা টুল|I use a productivity tool to plan.
multitask|verb|একসাথে অনেক কাজ করা|I can't multitask well.
prioritise tasks|phrase|কাজের অগ্রাধিকার ঠিক করা|Prioritise tasks every morning.` }
};
for (const [topic, lv] of Object.entries(VOCAB7)) { VOCAB_SRC[topic] = VOCAB_SRC[topic] || {}; for (const [level, txt] of Object.entries(lv)) { VOCAB_SRC[topic][level] = (VOCAB_SRC[topic][level] || '') + '\n' + txt; for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) VOCAB.push([p[0].trim(), p[1].trim(), p[2].trim(), p[3].trim(), level, topic]); } } }

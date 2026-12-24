// Kotha weekly tests 41 to 46. Original texts written for Kotha.
TESTS.push(
{ reading: { title: 'Solar homes in rural Bangladesh', text: `Twenty years ago, millions of rural homes in Bangladesh had no electricity. Families used kerosene lamps, which were smoky, expensive and a fire risk. Then a large programme began to install small solar systems on village roofs.

A typical system has one panel, a battery and enough power for a few lights, a phone charger and sometimes a fan or small television. Families paid in small monthly instalments, often over two or three years.

The impact was significant. Children could study after dark, shops stayed open longer, and families saved money on kerosene. Women, who often did household work in the evening, benefited from brighter, cleaner light.

By the late 2010s, more than four million systems had been installed, making it one of the largest home solar programmes in the world. However, as the national grid reached more villages, demand for home systems fell, and some old batteries were not recycled properly.

The next step, experts say, is larger solar mini-grids and solar irrigation pumps, which can power farms as well as homes.`,
  qs: [['Kerosene lamps were a fire risk.', TF, 0], ['Families paid the full price at once.', TF, 1], ['More than four million systems were installed.', TF, 0], ['Solar systems are now required by law.', TF, 2],
   ['Why did demand for home systems fall?', ['Prices rose', 'The national grid reached more villages', 'Panels stopped working', 'People preferred kerosene'], 1], ['What is the next step, according to experts?', ['More kerosene', 'Solar mini-grids and irrigation pumps', 'Bigger batteries only', 'Diesel generators'], 1]] },
  listening: { title: 'A phone call to an internet provider', script: `Thank you for calling FastNet. How can I help? My internet has been very slow for three days. I'm sorry about that. Can I have your customer ID? It's 5-5-0-2-8-1. Thank you, Mr Hasan. I can see a problem in your area. Our engineers are working on it and it should be fixed by Thursday evening. In the meantime, please restart your router. As an apology, we'll add five days free to your account. Is there anything else? Yes, can I upgrade to the faster package? Sure, the 50 megabit package is one thousand five hundred taka a month.`,
  qs: [['The internet has been slow for ______ days.', '3|three'], ['Customer ID: ______', '550281'], ['It should be fixed by ______ evening.', 'thursday'], ['Free days added: ______', '5|five'], ['How much is the faster package?', ['1,000 taka', '1,200 taka', '1,500 taka', '2,000 taka'], 2]] },
  cue: 5, prompt: 18 },
{ reading: { title: 'Why people move to cities', text: `For the first time in history, more than half of the world's population lives in cities, and the share is still rising. In Bangladesh, Dhaka alone grows by hundreds of thousands of people every year.

The main reason is work. Cities offer jobs in factories, offices, construction and services that do not exist in villages. Wages are usually higher, even if living costs are too.

Education and health care are other attractions. Universities, specialist hospitals and training centres are mostly in cities. Some people also move because of disasters such as river erosion, which destroys farmland and homes.

But fast urban growth brings problems: traffic, pollution, poor housing and pressure on water and electricity. Many newcomers end up in informal settlements with few services.

Planners suggest developing secondary cities and towns, so that jobs and services are spread more evenly. Better transport links between towns and villages could also allow people to work in cities without moving there permanently.`,
  qs: [['More than half the world now lives in cities.', TF, 0], ['Wages are usually lower in cities.', TF, 1], ['River erosion can force people to move.', TF, 0], ['Most newcomers to Dhaka come from Sylhet.', TF, 2],
   ['Where do many newcomers end up living?', ['Luxury flats', 'Informal settlements', 'Villages', 'Hotels'], 1], ['What do planners suggest?', ['Stopping migration', 'Developing secondary cities and towns', 'Building more roads in Dhaka only', 'Closing factories'], 1]] },
  listening: { title: 'A talk on exam preparation', script: `Good morning, everyone. With exams four weeks away, here are my top tips. First, make a timetable and study in blocks of forty-five minutes with short breaks. Second, practise with past papers under timed conditions at least twice a week. Third, sleep at least seven hours, especially the night before the exam. Fourth, don't just read your notes: test yourself with flashcards. Finally, on the day, arrive thirty minutes early and bring two pens and your admit card. Good luck!`,
  qs: [['Exams are ______ weeks away.', '4|four'], ['Study in blocks of ______ minutes.', '45|fortyfive'], ['Practise past papers at least ______ a week.', 'twice|2'], ['Sleep at least ______ hours.', '7|seven'], ['What should students bring?', ['A calculator', 'Two pens and an admit card', 'Notes', 'A phone'], 1]] },
  cue: 32, prompt: 1 },
{ reading: { title: 'The benefits of bilingualism', text: `More than half of the world's people speak at least two languages. Researchers have long asked whether being bilingual changes the way the brain works.

Some studies suggest that bilingual people are better at switching between tasks and ignoring distractions, because they constantly manage two languages. Other research has found that bilingualism may delay the symptoms of dementia by several years.

However, not all studies agree. Some larger studies found little difference in thinking skills between bilinguals and people who speak one language. Scientists now think any advantages may depend on how often people use both languages and how well they know them.

What is clear are the practical benefits. Bilingual people can communicate with more people, access more information and often have better job opportunities. They may also understand other cultures more deeply.

For children, experts say learning two languages does not cause confusion, although they may mix words for a while. Exposure to rich language in both is what matters most.`,
  qs: [['More than half the world speaks two or more languages.', TF, 0], ['All studies agree bilinguals think better.', TF, 1], ['Bilingualism may delay dementia symptoms.', TF, 0], ['Bilingual children always learn to read earlier.', TF, 2],
   ['What might advantages depend on?', ['Age only', 'How often and how well both languages are used', 'Country of birth', 'Gender'], 1], ['What do experts say about children learning two languages?', ['It causes confusion', 'It does not cause confusion', 'It should wait until age ten', 'It slows speech forever'], 1]] },
  listening: { title: 'Ordering office supplies', script: `Hello, Office Plus. Hi, I'd like to place an order for our office. Certainly. What do you need? Ten boxes of A4 paper, twenty blue pens and five whiteboard markers. Anything else? Yes, two printer cartridges for an HP LaserJet. Let me check... we have them in stock. The total is eight thousand seven hundred taka. Delivery is free for orders over five thousand. Can you deliver tomorrow? Yes, between ten and twelve. The company name? Delta Consulting, Gulshan Avenue, floor seven.`,
  qs: [['Boxes of A4 paper: ______', '10|ten'], ['Number of blue pens: ______', '20|twenty'], ['Total: ______ taka', '8700|eightthousandsevenhundred'], ['Free delivery for orders over ______ taka', '5000|fivethousand'], ['Which floor is the office on?', ['Fifth', 'Sixth', 'Seventh', 'Eighth'], 2]] },
  cue: 1, prompt: 0 },
{ reading: { title: 'Ice cream and the cold chain', text: `Ice cream, vaccines and fresh fish have something in common: they all depend on the cold chain, a series of refrigerated stores and vehicles that keep products cold from producer to consumer.

In hot countries, the cold chain is especially important. Without it, a large share of fruit, vegetables and fish is wasted before it reaches markets. Farmers are forced to sell quickly at low prices.

Building a cold chain is expensive. It needs reliable electricity, refrigerated trucks and trained staff. In rural areas, these are often missing.

New ideas are helping. Solar-powered cold rooms allow farmers to store vegetables for several days. Insulated boxes with ice packs carry vaccines to remote villages. Mobile apps connect farmers with buyers, so produce is sold before it spoils.

Experts say improving the cold chain could reduce food waste, raise farmers' incomes and improve public health. However, refrigeration also uses energy, so efficient and clean technologies are needed.`,
  qs: [['The cold chain keeps products cold from producer to consumer.', TF, 0], ['Without a cold chain, little food is wasted in hot countries.', TF, 1], ['Solar-powered cold rooms help farmers store vegetables.', TF, 0], ['Most vaccines in Bangladesh are carried by drones.', TF, 2],
   ['Why must farmers sell quickly without a cold chain?', ['Prices rise', 'Produce spoils', 'Markets close', 'Trucks are fast'], 1], ['What concern is mentioned about refrigeration?', ['It is too cold', 'It uses energy', 'It is illegal', 'It harms vaccines'], 1]] },
  listening: { title: 'A school sports day', script: `Good morning, parents and students! Sports day begins at eight thirty with the opening march. Races for the youngest classes start at nine. The tug of war, which is always popular, will be at eleven. Lunch will be served in the school hall at one. In the afternoon, there are relay races, and the prize-giving ceremony starts at three thirty. Parents are asked to sit in the shaded area on the east side. Please bring water and hats; it will be hot. Cars cannot park inside the school today.`,
  qs: [['The opening march starts at ______.', '830|eightthirty|8:30'], ['The tug of war is at ______.', '11|eleven'], ['Lunch is in the school ______.', 'hall'], ['Prize-giving starts at ______.', '330|threethirty|3:30'], ['Where should parents sit?', ['West side', 'East side', 'In the hall', 'Near the gate'], 1]] },
  cue: 16, prompt: 3 },
{ reading: { title: 'The rise of e-sports', text: `Competitive video gaming, known as e-sports, has grown from a hobby into a global industry. Top players compete in packed stadiums and online tournaments watched by millions, and the biggest prizes run into millions of dollars.

Supporters say e-sports require quick reactions, strategy and teamwork, just like traditional sports. Some universities now offer e-sports scholarships, and the games have been included in events such as the Asian Games.

Critics point to health concerns, such as lack of physical activity, eye strain and poor sleep. Parents worry that young people may neglect school or become addicted. There are also questions about gambling linked to matches.

Professional teams increasingly employ coaches, nutritionists and psychologists, and set limits on practice hours to protect players' health.

In South Asia, e-sports are growing fast thanks to cheaper smartphones and mobile games. Whether they will be accepted as "real" sport remains a matter of debate.`,
  qs: [['E-sports are watched by millions.', TF, 0], ['No universities offer e-sports scholarships.', TF, 1], ['E-sports have been included in the Asian Games.', TF, 0], ['Most professional players are under eighteen.', TF, 2],
   ['Who do professional teams employ?', ['Only players', 'Coaches, nutritionists and psychologists', 'Doctors only', 'Teachers'], 1], ['Why are e-sports growing in South Asia?', ['Bigger stadiums', 'Cheaper smartphones and mobile games', 'Government money', 'Fewer other sports'], 1]] },
  listening: { title: 'Booking a hall for an event', script: `Hello, Green Garden Convention Centre. Hi, I'd like to book a hall for a wedding reception. What date? The fourteenth of February. For how many guests? About three hundred. Our Rose Hall fits up to three hundred and fifty. The price is one hundred and twenty thousand taka for six hours, including chairs, tables and lighting. Food is extra; our catering starts at eight hundred taka per person. We need a deposit of thirty percent to confirm. Parking is available for eighty cars.`,
  qs: [['Event date: ______ February', '14|fourteenth|14th'], ['Number of guests: about ______', '300|threehundred'], ['Hall name: ______ Hall', 'rose'], ['Catering from ______ taka per person', '800|eighthundred'], ['How much deposit is needed?', ['10%', '20%', '30%', '50%'], 2]] },
  cue: 33, prompt: 6 },
{ reading: { title: 'Kindness at work', text: `Many people think success at work depends on being competitive. Yet research suggests that kindness can be good for business.

Teams in which members help each other, share information and show respect tend to perform better. Workers in such teams report less stress and are less likely to leave their jobs, which saves companies the cost of hiring and training new staff.

Small acts make a difference. Thanking a colleague, listening carefully in meetings and giving credit for good ideas all build trust. Leaders who show interest in their staff's well-being often earn greater loyalty.

Some argue that kindness can be exploited, with helpful employees given too much extra work. Experts recommend that kindness be balanced with clear boundaries and fair sharing of tasks.

In customer service, kindness also pays. Customers who feel respected are more likely to return and recommend a business to others, even if prices are slightly higher.`,
  qs: [['Research suggests kindness can benefit business.', TF, 0], ['Workers in kind teams are more likely to leave.', TF, 1], ['Thanking colleagues helps build trust.', TF, 0], ['Kind companies always have lower prices.', TF, 1],
   ['What risk of kindness is mentioned?', ['Customers leave', 'Helpful employees may get too much work', 'Leaders lose power', 'Meetings get longer'], 1], ['What do experts recommend?', ['Avoid kindness', 'Balance kindness with clear boundaries', 'Only leaders should be kind', 'Reward competition'], 1]] },
  listening: { title: 'Registering for a marathon', script: `Thanks for calling the Dhaka City Run. How can I help? I'd like to register for the race. Which distance? We have five kilometres, ten kilometres and the half marathon. Ten kilometres, please. The fee is one thousand taka, and you'll get a T-shirt and a medal. What size T-shirt? Medium. The race starts at six a.m. on the twenty-eighth at Hatirjheel. You'll need to collect your race number on the day before, between three and seven p.m. Water stations are every two and a half kilometres.`,
  qs: [['Chosen distance: ______ kilometres', '10|ten'], ['Fee: ______ taka', '1000|onethousand'], ['T-shirt size: ______', 'medium'], ['Race location: ______', 'hatirjheel'], ['How often are water stations?', ['Every 1 km', 'Every 2.5 km', 'Every 5 km', 'Only at the end'], 1]] },
  cue: 35, prompt: 12 }
);

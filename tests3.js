// Kotha weekly tests 17 to 24. Original texts written for Kotha.
TESTS.push(
{ reading: { title: 'The four-day working week', text: `Several companies around the world have tested a four-day working week, in which staff work four days but keep their full salary. The idea sounds surprising, but early results have been positive.

In one large trial, most companies reported that productivity stayed the same or even rose. Workers said they felt less tired and took fewer sick days. Many used the extra day for family, exercise or study.

Supporters argue that people waste a lot of time at work, in long meetings and with unnecessary emails. When the week is shorter, teams plan better and focus on what matters.

However, the model does not suit every job. Hospitals, shops and factories need staff every day, so a shorter week can mean hiring more people, which costs money. Some workers also found that their four days became longer and more stressful.

Experts say the results depend on careful planning. Companies that cut meetings and set clear goals had the most success.`,
  qs: [['Workers in the trial earned less money.', TF, 1], ['Most companies saw productivity stay the same or rise.', TF, 0], ['All workers used the extra day for study.', TF, 1], ['The trial took place only in Europe.', TF, 2],
   ['Why is a four-day week harder for hospitals?', ['Doctors dislike it', 'They need staff every day', 'Meetings are longer', 'Salaries are lower'], 1], ['Which companies had the most success?', ['Those with more meetings', 'Those that cut meetings and set clear goals', 'Those that hired fewer people', 'Those with longer days'], 1]] },
  listening: { title: 'Joining a gym', script: `Hi, welcome to FitZone. I'd like some information about membership. Sure. We have two options: off-peak, which is fifteen hundred taka a month and lets you come before four in the afternoon, and full membership at two thousand two hundred taka, which lets you come any time. Is there a joining fee? Yes, five hundred taka, but this month it's free. Do you have classes? Yes, yoga on Monday and Wednesday evenings, and boxing on Saturdays. Do I need to bring anything? Just a towel and a padlock for the locker. Can I have your name? Imran Chowdhury. And your phone number? 0 1 7 1 1, 3 4 2, 9 0 6. Great, Imran.`,
  qs: [['Off-peak members must come before ______ p.m.', '4|four'], ['Full membership: ______ taka', '2200|twothousandtwohundred'], ['Yoga is on Monday and ______ evenings.', 'wednesday'], ['Bring a towel and a ______.', 'padlock'], ['What is special this month?', ['Free classes', 'No joining fee', 'Half-price membership', 'A free towel'], 1]] },
  cue: 21, prompt: 11 },
{ reading: { title: 'Tea in Bangladesh', text: `Tea is one of Bangladesh's oldest industries. The first commercial tea garden opened in Sylhet in the 1850s, and today there are more than 160 gardens, mostly in the north-east of the country.

Tea plants grow best on gentle hills with plenty of rain and good drainage, which is why Sylhet and Moulvibazar are ideal. The leaves are picked by hand, mainly by women, who can collect more than twenty kilograms a day in the busy season.

For many years, much of the tea was exported. Today, however, Bangladeshis drink most of it themselves. As the population and incomes have grown, so has the habit of drinking tea at roadside stalls and at home.

The industry faces challenges. Wages for tea workers are low, and many workers' families have lived on the gardens for generations without owning land. Climate change is also bringing longer dry periods, which reduce the harvest.

Some gardens are trying new ideas, such as tea tourism, organic farming and smaller gardens in the northern district of Panchagarh.`,
  qs: [['The first tea garden opened in the 1850s.', TF, 0], ['Most tea gardens are in the south of Bangladesh.', TF, 1], ['Tea leaves are mostly picked by machines.', TF, 1], ['Tea tourism is the most profitable new idea.', TF, 2],
   ['Why is less tea exported today?', ['The quality is lower', 'Bangladeshis drink more of it', 'Prices are too high', 'There are fewer gardens'], 1], ['What problem does climate change bring?', ['More floods in Sylhet', 'Longer dry periods', 'Colder winters', 'New insects'], 1]] },
  listening: { title: 'A museum tour', script: `Good morning and welcome to the Liberation War Museum. Our tour will take about ninety minutes. We'll start on the ground floor, where you can see photographs from 1971. Then we'll go up to the first floor to see letters and personal objects donated by families. Please don't take photographs with flash, as it can damage the documents. The museum shop is next to the main entrance and sells books and postcards. There is also a small café on the top floor, open until five o'clock. If you have any questions during the tour, just ask me. My name is Shirin.`,
  qs: [['The tour lasts about ______ minutes.', '90|ninety'], ['Photographs from ______ are on the ground floor.', '1971'], ['Do not use ______ when taking photos.', 'flash'], ['The café closes at ______ o\'clock.', '5|five'], ['What is on the first floor?', ['A café', 'Letters and personal objects', 'The shop', 'Maps'], 1]] },
  cue: 18, prompt: 9 },
{ reading: { title: 'Learning a second language as an adult', text: `Many people believe that only children can learn a new language well. Research suggests the picture is more complicated.

Young children are very good at copying sounds, so they often develop a natural accent. Adults, however, have important advantages. They already understand grammar in their first language, they can use dictionaries and apps, and they can plan their own study.

Studies show that adults often make faster progress than children in the first months. Children catch up over many years because they spend so much time hearing the language.

The biggest factor for adults is not age but practice. Learners who speak every day, even for ten minutes, improve far more than those who only study grammar. Fear of making mistakes is another barrier: adults often feel embarrassed and stay silent.

Teachers recommend setting small goals, such as learning five useful phrases a day, and finding a regular speaking partner.`,
  qs: [['Children are good at copying sounds.', TF, 0], ['Adults usually make slower progress in the first months.', TF, 1], ['Age is the biggest factor for adult learners.', TF, 1], ['Most adult learners prefer grammar books.', TF, 2],
   ['Why do adults stay silent?', ['They are tired', 'They are afraid of mistakes', 'They have no partner', 'They prefer reading'], 1], ['What do teachers recommend?', ['Studying only grammar', 'Small daily goals and a speaking partner', 'Waiting until you are confident', 'Learning many words at once'], 1]] },
  listening: { title: 'Ordering a birthday cake', script: `Good afternoon, Sweet Treats Bakery. Hello, I'd like to order a birthday cake for Saturday. Of course. What size? Big enough for about twenty people. Then I'd suggest the two-kilo cake. What flavour would you like? Chocolate, please. And would you like a message on top? Yes, please write Happy Birthday Mitu. M-I-T-U. The price is two thousand four hundred taka. You can pay half now and half when you collect it. What time can I collect it? Any time after eleven a.m. on Saturday. Great, thank you.`,
  qs: [['The cake is for about ______ people.', '20|twenty'], ['Cake size: ______ kilo', '2|two'], ['Flavour: ______', 'chocolate'], ['Name on the cake: ______', 'mitu'], ['When can the cake be collected?', ['Friday evening', 'After 11 a.m. on Saturday', 'Before 11 a.m. on Saturday', 'Sunday morning'], 1]] },
  cue: 13, prompt: 0 },
{ reading: { title: 'Plastic in the oceans', text: `Every year, millions of tonnes of plastic enter the world's oceans. Much of it comes from rivers, which carry rubbish from cities to the sea.

Plastic does not disappear. Sunlight and waves break it into tiny pieces called microplastics, which are now found in fish, salt and even drinking water. Sea birds and turtles often mistake plastic bags for food.

Bangladesh was one of the first countries to ban thin plastic bags, in 2002, after they blocked drains and made floods worse. However, the ban has been difficult to enforce, and plastic bags are still common in markets.

Solutions include better rubbish collection, recycling and replacing plastic with materials such as jute. Some companies now make bags and packaging from jute, a fibre that Bangladesh has grown for centuries.

Experts say that individuals can help by carrying their own bags and bottles, but they stress that governments and companies must take the biggest steps.`,
  qs: [['Rivers carry much of the plastic that reaches the sea.', TF, 0], ['Plastic disappears completely after a few years.', TF, 1], ['Bangladesh banned thin plastic bags in 2002.', TF, 0], ['Jute bags are cheaper than plastic bags.', TF, 2],
   ['Why did Bangladesh ban plastic bags?', ['They harmed turtles', 'They blocked drains and worsened floods', 'They were expensive', 'Companies asked for it'], 1], ['Who must take the biggest steps, according to experts?', ['Individuals', 'Tourists', 'Governments and companies', 'Fishermen'], 2]] },
  listening: { title: 'A university open day', script: `Welcome to the university open day. Here's the plan for today. At ten o'clock there is a welcome talk in the main hall. After that, from half past ten, you can join subject talks: business is in room 12, engineering in room 20, and English literature in the library. Lunch is served in the student canteen from one until two. In the afternoon there are campus tours every thirty minutes, starting from the front gate. Applications for next year close on the thirtieth of June. If you need help, look for students in green T-shirts.`,
  qs: [['The welcome talk is in the main ______.', 'hall'], ['Engineering talk: room ______', '20|twenty'], ['Lunch is in the student ______.', 'canteen'], ['Applications close on ______ June.', '30|thirtieth|30th'], ['How often are campus tours?', ['Every hour', 'Every 30 minutes', 'Every 15 minutes', 'Twice a day'], 1]] },
  cue: 26, prompt: 7 },
{ reading: { title: 'Why people queue', text: `Queuing, or waiting in line, is part of daily life. People queue for buses, at banks and in shops. Psychologists have studied why queues feel so frustrating and how they can be improved.

One finding is that waiting feels longer when people have nothing to do. That is why some airports put mirrors or screens near lifts. Uncertain waits also feel longer than known waits, so many services now show how long people will wait.

Fairness matters most of all. People become angry when someone pushes in, even if it only adds a minute. A single line that feeds several counters is often seen as fairer than separate lines, because no one is unlucky.

Technology is changing queues. Many banks and hospitals give out numbers, and some use apps so people can wait at home. Online booking has removed queues entirely for some services.

Still, some researchers believe queues have a social value: they teach patience and respect for others.`,
  qs: [['Waiting feels shorter when people have nothing to do.', TF, 1], ['Showing the waiting time can make waits feel shorter.', TF, 0], ['People do not mind if someone pushes in.', TF, 1], ['Most banks in Bangladesh use queue apps.', TF, 2],
   ['Why is one line for several counters seen as fairer?', ['It is faster', 'No one is unlucky', 'It needs fewer staff', 'It is shorter'], 1], ['What social value of queues do some researchers mention?', ['They create jobs', 'They teach patience and respect', 'They reduce costs', 'They improve health'], 1]] },
  listening: { title: 'Reporting a lost bag', script: `Lost property office, how can I help? Hi, I left my bag on a bus this morning. Which bus was it? Number 27, from Mirpur to Motijheel, at about eight fifteen. Can you describe the bag? It's a black backpack with a red stripe. What was inside? A laptop, two books and a blue water bottle. Was there anything with your name on it? Yes, my student card. My name is Sabbir Ahmed. Let me check... Yes, we have it. You can collect it from our office at the main bus terminal. Please bring some ID. We're open until seven.`,
  qs: [['Bus number: ______', '27|twentyseven'], ['The bag is a black backpack with a ______ stripe.', 'red'], ['Inside: a laptop, two ______ and a water bottle.', 'books'], ['The office is open until ______.', '7|seven|7pm'], ['What must he bring?', ['A receipt', 'Some ID', 'His laptop', 'A friend'], 1]] },
  cue: 22, prompt: 17 },
{ reading: { title: 'Street food', text: `From fuchka in Dhaka to tacos in Mexico City, street food is loved around the world. It is quick, cheap and often delicious, and for millions of people it is a daily meal.

Street food also matters to the economy. In many Asian cities, a large number of families earn their living by selling food from carts and small stalls. Because it needs little money to start, it is often the first business for people moving from villages to cities.

However, there are concerns about hygiene. Clean water is not always available, and food may sit in the heat for hours. Some cities have responded by training vendors and providing clean water points.

Singapore took a different approach decades ago. It moved street vendors into hawker centres: covered areas with water, electricity and regular inspections. These centres are now famous and attract tourists.

Food experts say the best solution keeps the character of street food while making it safer, rather than banning it.`,
  qs: [['Street food is often cheap.', TF, 0], ['Starting a street food business needs a lot of money.', TF, 1], ['Singapore moved vendors into hawker centres.', TF, 0], ['Hawker centres are the cleanest places in Singapore.', TF, 2],
   ['How have some cities improved hygiene?', ['By banning street food', 'By training vendors and providing clean water', 'By raising prices', 'By closing markets at night'], 1], ['What do food experts recommend?', ['Banning street food', 'Making it safer while keeping its character', 'Moving it to restaurants', 'Selling only cooked food'], 1]] },
  listening: { title: 'Planning a picnic', script: `So, are we still going to the botanical garden on Friday? Yes. Let's meet at the main gate at nine. How are we getting there? Rafi will drive, and he has space for four people. The rest can take the metro to Mirpur 10. What should we bring? I'll bring sandwiches and fruit. Can you bring drinks? Sure, I'll bring water and juice. Don't forget a mat to sit on. And the entry ticket is fifty taka per person. If it rains, we'll go to the National Museum instead.`,
  qs: [['Meeting time: ______', '9|nine|9am'], ['Rafi has space for ______ people.', '4|four'], ['Take the metro to Mirpur ______.', '10|ten'], ['Entry ticket: ______ taka', '50|fifty'], ['What is the plan if it rains?', ['Stay home', 'Go to the National Museum', 'Go to a café', 'Go on Saturday'], 1]] },
  cue: 24, prompt: 12 }
);

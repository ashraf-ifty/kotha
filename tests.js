// Kotha weekly tests: original passages and scripts, written for Kotha.
// Reading q: [question, options, answerIndex]. TFNG options are ['True','False','Not given'].
// Listening q: [question, answer] for a gap (one or two words / a number), or [question, options, answerIndex].
const TF = ['True', 'False', 'Not given'];
const TESTS = [
{
 reading: { title: 'The return of the city bicycle', text: `Fifty years ago, bicycles filled the streets of many Asian cities. As incomes rose, people replaced them with motorbikes and cars, and cycling came to be seen as a sign of poverty. Today, however, a growing number of city governments are trying to bring the bicycle back.

The reasons are partly practical. A bicycle takes up about one tenth of the road space of a car, produces no exhaust and costs very little to maintain. In crowded city centres, short trips are often faster by bicycle than by car, because cyclists do not have to search for parking.

Health is another argument. Studies in several countries have found that people who cycle to work take fewer sick days than those who drive. Doctors also point out that regular, moderate exercise is easier to keep up when it is part of a daily journey rather than a separate activity.

Yet persuading people to cycle is not simple. Many riders say they feel unsafe sharing the road with buses and trucks. Cities that have succeeded, such as those that built separate, protected lanes, found that the number of cyclists rose sharply within two years. Where only painted lines were added, the change was much smaller.

Bike-sharing schemes have also helped. Users unlock a bicycle with a phone, ride it across town and leave it at another station. Critics note that some early schemes failed because bicycles were stolen or left blocking pavements, but newer systems with fixed docking stations have proved more reliable.`,
  qs: [
   ['In the past, cycling was linked with being poor in many Asian cities.', TF, 0],
   ['A bicycle needs about half the road space of a car.', TF, 1],
   ['People who cycle to work are sick less often than drivers, according to studies.', TF, 0],
   ['Most cyclists prefer riding in the rain.', TF, 2],
   ['What made the biggest difference to cyclist numbers?', ['Painted lines on roads', 'Protected, separate lanes', 'Cheaper bicycles', 'Free parking'], 1],
   ['Why did some early bike-sharing schemes fail?', ['They were too expensive', 'Phones could not unlock the bikes', 'Bikes were stolen or left in the way', 'There were too few users'], 2]
  ] },
 listening: { title: 'Joining a sports centre', script: `Good morning, Riverside Sports Centre, how can I help? Hello, I would like to become a member. Certainly. Can I take your surname, please? It is Rahman, R A H M A N. Thank you. We have two kinds of membership. The standard membership is twenty-five pounds a month and includes the gym and the swimming pool. The premium membership is forty pounds a month and also includes all fitness classes. I think the standard one is fine for me. Very good. The centre opens at six in the morning on weekdays and closes at ten at night. At the weekend we open at eight. Please bring a passport photo when you come for your first visit, so we can make your membership card. And one more thing: towels are not provided, so remember to bring your own.`,
  qs: [
   ['Caller\'s surname: ______', 'rahman'],
   ['Standard membership costs £______ a month.', '25'],
   ['The premium membership also includes all fitness ______.', 'classes'],
   ['On weekdays the centre opens at ______ a.m.', '6'],
   ['What must the caller bring on the first visit?', ['A bank card', 'A passport photo', 'A towel from the centre', 'A doctor\'s letter'], 1]
  ] },
 cue: 0, prompt: 1
},
{
 reading: { title: 'Why we forget new words', text: `Anyone who has learned a foreign language knows the frustration of meeting a word, understanding it perfectly, and then forgetting it a few days later. In the late nineteenth century, the German researcher Hermann Ebbinghaus studied this problem by testing his own memory. He found that most new information is lost within the first day unless it is reviewed.

Ebbinghaus also discovered that each review makes a memory last longer. If a word is reviewed after one day, then after three days, then after a week, it is far more likely to be remembered a month later. This idea, now called spaced repetition, is the basis of many modern flashcard apps.

Researchers have since added another finding: it is not enough simply to look at a word again. Memory becomes stronger when learners try to recall the word before seeing the answer. This effort, sometimes called retrieval practice, seems to signal to the brain that the information is important.

Context matters too. A word learned in a real sentence, or connected to a personal experience, is usually remembered better than one learned from a list. For this reason, teachers often advise students to write their own example sentences.

Finally, sleep plays a role. Several experiments suggest that the brain organises new memories during the night. Students who study vocabulary in the evening and sleep well afterwards often perform better the next morning than those who study at the same time but sleep badly.`,
  qs: [
   ['Ebbinghaus carried out memory tests on himself.', TF, 0],
   ['Ebbinghaus invented the first flashcard app.', TF, 1],
   ['Reviewing a word at growing intervals helps long-term memory.', TF, 0],
   ['Retrieval practice works better for children than for adults.', TF, 2],
   ['What do teachers often advise students to do?', ['Learn words from long lists', 'Write their own example sentences', 'Study only in the morning', 'Avoid using apps'], 1],
   ['According to the passage, sleep helps because the brain…', ['forgets unimportant words', 'organises new memories', 'repeats words aloud', 'becomes more relaxed'], 1]
  ] },
 listening: { title: 'A talk about a city museum', script: `Welcome, everyone, to the City History Museum. Before you start, let me tell you a little about the building. It was built in eighteen ninety as a railway office and became a museum in nineteen seventy-two. The museum has three floors. On the ground floor you will find the shop and the café. The first floor is about the history of the river and the old port, and the second floor has our new exhibition on traditional crafts, which opened last month. Photography is allowed everywhere except in the crafts exhibition, because some of the items are borrowed from private collections. There is a free guided tour every day at two o\'clock, starting from the main entrance. If you need a quiet place to sit, there is a garden behind the café.`,
  qs: [
   ['The building was first used as a railway ______.', 'office'],
   ['It became a museum in ______.', '1972'],
   ['The first floor is about the river and the old ______.', 'port'],
   ['Where are photos NOT allowed?', ['The café', 'The river gallery', 'The crafts exhibition', 'The garden'], 2],
   ['The free guided tour starts at ______ o\'clock.', '2']
  ] },
 cue: 1, prompt: 0
},
{
 reading: { title: 'Rooftop farms', text: `In many large cities, land is too expensive to use for farming. Some city residents have found an unexpected solution: growing food on the roofs of buildings. Rooftop farms now exist in cities as different as New York, Singapore and Dhaka.

Supporters say these farms bring several benefits. Vegetables grown on a roof can be sold in the same neighbourhood, so they travel a short distance and arrive fresher. Plants also help to cool buildings in hot weather by absorbing sunlight that would otherwise heat the roof. In one study, the top floor of a building with a green roof was up to four degrees cooler in summer.

Rooftop farms can also catch rainwater. During heavy storms, city drains are often overloaded, causing floods. Soil and plants on roofs hold some of this water and release it slowly.

However, there are limits. Not every roof is strong enough to carry the weight of wet soil, and checking or strengthening a building can be costly. Rooftop farms also produce only a small share of the food a city needs, so they cannot replace traditional farms in the countryside.

Many projects therefore focus on education as much as on food. Schools use rooftop gardens to teach children where vegetables come from, and some companies give staff time to work on the roof, believing it reduces stress.`,
  qs: [
   ['Rooftop farms exist in Dhaka.', TF, 0],
   ['A green roof can make the top floor cooler in summer.', TF, 0],
   ['Rooftop farms can produce most of the food a large city needs.', TF, 1],
   ['Rooftop vegetables are cheaper than vegetables from the countryside.', TF, 2],
   ['How do rooftop farms help during heavy storms?', ['They stop all floods', 'They hold water and release it slowly', 'They clean the drains', 'They make rain lighter'], 1],
   ['Why do some companies let staff work on rooftop gardens?', ['To sell more vegetables', 'To save on electricity', 'To reduce stress', 'To train new farmers'], 2]
  ] },
 listening: { title: 'Booking a study room', script: `Hi, I would like to book a study room in the library for my group. Of course. How many people are in your group? There are five of us. Okay, the small rooms hold four people, so I will give you a medium room. Which day do you need it? Thursday, please, from three until five. Let me check. Room twelve is free on Thursday at that time. It is on the second floor, next to the computer area. Does it have a screen we can connect a laptop to? Yes, all medium rooms have a screen, but you will need to bring your own cable. Please also note that food is not allowed in the study rooms, although you may bring water. If you cannot come, please cancel at least two hours before, or you will not be able to book again for one week.`,
  qs: [
   ['Number of people in the group: ______', '5'],
   ['They book room number ______.', '12'],
   ['The room is next to the ______ area.', 'computer'],
   ['What must the students bring?', ['A laptop screen', 'Their own cable', 'Food for the group', 'A library card photo'], 1],
   ['They must cancel at least ______ hours before.', '2']
  ] },
 cue: 2, prompt: 2
},
{
 reading: { title: 'The science of a good night\'s sleep', text: `Most adults need between seven and nine hours of sleep a night, yet surveys suggest that a large number regularly get fewer than six. Scientists are increasingly worried about the effects of this.

Sleep is not simply rest. During deep sleep, the body repairs muscles and the immune system becomes more active. During a lighter stage known as REM sleep, the brain is highly active, and this is when most dreams occur. Both stages appear to be important for memory and mood.

One major cause of poor sleep is light in the evening. Screens on phones and laptops give off blue light, which tells the brain that it is still daytime and delays the release of melatonin, the hormone that makes us feel sleepy. Experts recommend switching off screens at least an hour before bed.

Caffeine is another problem. Its effects can last for six hours or more, so a cup of tea or coffee in the late afternoon may still affect sleep at night. Regular exercise, on the other hand, usually improves sleep, as long as it does not take place just before going to bed.

Perhaps the simplest advice is to keep a regular timetable. Going to bed and waking up at the same time every day, including at weekends, helps the body clock stay steady. Many people find that after a few weeks of this, they fall asleep more quickly and wake up feeling more refreshed.`,
  qs: [
   ['Most adults need seven to nine hours of sleep.', TF, 0],
   ['Most dreams happen during deep sleep.', TF, 1],
   ['Blue light helps the body produce melatonin.', TF, 1],
   ['Green tea has less caffeine than coffee.', TF, 2],
   ['When is exercise likely to harm sleep?', ['In the morning', 'At lunchtime', 'Just before bed', 'At weekends'], 2],
   ['What is described as the simplest advice?', ['Drink warm milk', 'Keep a regular timetable', 'Sleep in the afternoon', 'Use a sleep app'], 1]
  ] },
 listening: { title: 'Planning a college trip', script: `Okay, everyone, here are the details of next month\'s trip. We are visiting the national tea garden in Sylhet. The bus leaves from the college car park at seven thirty in the morning, so please arrive by seven fifteen. The trip costs eight hundred taka, which includes the bus and lunch. Please pay at the student office by Friday the tenth. During the morning we will have a tour of the garden with a local guide, and in the afternoon there will be a short talk about how tea is processed. It may rain, so bring an umbrella or a raincoat, and wear comfortable shoes because there is a lot of walking. We expect to be back at the college at about eight in the evening.`,
  qs: [
   ['The trip is to a tea garden in ______.', 'sylhet'],
   ['Students should arrive by ______ a.m.', '7:15'],
   ['The cost of the trip is ______ taka.', '800'],
   ['What does the price include?', ['Bus and lunch', 'Bus only', 'Lunch and a gift', 'A hotel night'], 0],
   ['The afternoon talk is about how tea is ______.', 'processed']
  ] },
 cue: 3, prompt: 3
},
{
 reading: { title: 'The rise of online learning', text: `Twenty years ago, studying for a university degree usually meant moving to a campus and attending lectures in person. Today, millions of people take courses online, often from home and sometimes from another country.

The main attraction is flexibility. Online students can watch recorded lectures at any time, which allows people with jobs or young children to study. Costs can also be lower, since students do not have to pay for travel or accommodation.

However, completion rates for some free online courses are very low. One large study found that fewer than one in ten people who signed up for a free course finished it. Researchers believe that the lack of a fixed timetable and of contact with classmates makes it easy to give up.

Courses that combine online study with some live contact appear to work better. When students meet a tutor by video once a week, or work on projects in small groups, they are more likely to keep going.

Employers' attitudes are also changing. In the past, many companies doubted the value of online qualifications. Now, especially in technology, a growing number say they care more about what a candidate can actually do than about where they studied.`,
  qs: [
   ['Online students can watch lectures whenever they like.', TF, 0],
   ['Most people who start a free online course finish it.', TF, 1],
   ['Online courses are more popular with women than men.', TF, 2],
   ['Employers in technology increasingly value skills over place of study.', TF, 0],
   ['According to researchers, why do many students give up?', ['Courses are too expensive', 'No fixed timetable or classmates', 'Lectures are too long', 'Poor internet'], 1],
   ['What helps students continue?', ['Longer videos', 'Weekly live contact or group work', 'Harder exams', 'Free textbooks'], 1]
  ] },
 listening: { title: 'Renting a flat', script: `Hello, I am calling about the flat on Lake Road. Yes, it is still available. It has two bedrooms and a small balcony. The rent is fifteen thousand taka a month, and electricity is not included. Is water included? Yes, water and gas are included. When can I see it? You can visit on Saturday afternoon at four. The building has a lift, and the flat is on the sixth floor. You would need to pay two months' rent as a deposit. Please bring a copy of your national ID card when you come.`,
  qs: [
   ['The flat has ______ bedrooms.', '2'],
   ['Rent: ______ taka a month.', '15000'],
   ['Which bill is NOT included?', ['Water', 'Gas', 'Electricity', 'Internet and gas'], 2],
   ['The flat is on the ______ floor.', 'sixth|6th|6'],
   ['The deposit is ______ months\' rent.', '2']
  ] },
 cue: 4, prompt: 4
},
{
 reading: { title: 'Plastic in the oceans', text: `Every year, several million tonnes of plastic enter the world's oceans. Much of it comes from rivers that carry rubbish from cities to the sea. Once in the water, plastic does not disappear; it slowly breaks into smaller and smaller pieces.

These tiny pieces, known as microplastics, are now found almost everywhere, from Arctic ice to the deepest ocean trenches. Fish and seabirds often mistake them for food. Scientists are still studying whether microplastics in seafood are harmful to humans.

Some countries have tried to reduce the problem by banning plastic bags. Bangladesh was one of the first, introducing a ban in 2002 after plastic bags blocked drains and worsened floods in Dhaka. However, enforcing such bans has proved difficult.

Clean-up projects collect floating rubbish, but experts say it is far more effective to stop plastic reaching the sea in the first place. Better waste collection and recycling in fast-growing cities would make the biggest difference.

Some companies are also developing packaging made from plants or seaweed, which breaks down naturally. At present, though, these materials are usually more expensive than ordinary plastic.`,
  qs: [
   ['Plastic in the sea breaks into smaller pieces over time.', TF, 0],
   ['Microplastics have been found in Arctic ice.', TF, 0],
   ['Scientists have proved that microplastics in seafood harm humans.', TF, 1],
   ['Bangladesh banned plastic bags partly because they blocked drains.', TF, 0],
   ['According to experts, what is most effective?', ['Ocean clean-up boats', 'Stopping plastic reaching the sea', 'Eating less fish', 'Banning all packaging'], 1],
   ['What is a problem with plant-based packaging?', ['It is weak', 'It is usually more expensive', 'It harms fish', 'It cannot be printed on'], 1]
  ] },
 listening: { title: 'A phone call to a dentist', script: `Good afternoon, Smile Dental Clinic. Hello, I have a toothache and I would like an appointment, please. Of course. Are you a new patient? Yes, I am. Then I will need your date of birth. It is the fourteenth of March, two thousand and two. Thank you. The earliest appointment is tomorrow at eleven fifteen with Doctor Hasan. That is fine. The first check-up costs one thousand two hundred taka. Please arrive ten minutes early to fill in a form. And if you take any medicine, bring the names with you.`,
  qs: [
   ['The caller has a ______.', 'toothache'],
   ['Date of birth: 14 ______ 2002', 'march'],
   ['Appointment time: ______', '11:15'],
   ['The first check-up costs ______ taka.', '1200'],
   ['What should the caller bring?', ['A photo', 'Names of any medicine', 'An X-ray', 'A friend'], 1]
  ] },
 cue: 5, prompt: 5
},
{
 reading: { title: 'Working from home', text: `Before 2020, working from home was unusual in most offices. During the pandemic, millions of employees suddenly had no choice, and many discovered that they could do their jobs well without commuting.

Surveys since then show that most office workers would like to work from home at least part of the week. They mention saving time and money on travel, and having more time with their families. Some also say they concentrate better without the noise of an open-plan office.

Managers are less united. Some report that productivity has stayed the same or even improved. Others worry that teamwork, training and new ideas suffer when people rarely meet. Young employees, in particular, may miss the chance to learn by watching experienced colleagues.

As a result, many companies have chosen a hybrid model, in which staff come to the office on certain days and work at home on others. This approach is now common in banking and technology.

Working from home is not possible for everyone, however. Nurses, shop workers and factory staff must be present in person, and in some homes there is no quiet space to work.`,
  qs: [
   ['Working from home was common in offices before 2020.', TF, 1],
   ['Most office workers want to work from home at least some of the time.', TF, 0],
   ['All managers agree that productivity has improved.', TF, 1],
   ['Hybrid working is common in banking.', TF, 0],
   ['Who may lose out most when people rarely meet?', ['Senior managers', 'Young employees', 'Factory workers', 'Customers'], 1],
   ['Which group cannot usually work from home?', ['Programmers', 'Bank staff', 'Nurses', 'Writers'], 2]
  ] },
 listening: { title: 'A cooking class', script: `Welcome to the evening cooking class. Today we are making a simple vegetable curry and fresh chapati. Please wash your hands first; the sinks are at the back of the room. You will work in pairs, and each pair has one cooker. The ingredients are already on your table, except for the spices, which I will give out later. We will start with the chapati dough, because it needs to rest for thirty minutes. At the end, you can take your food home, so please write your name on one of the boxes by the door. Next week's class is on Bangladeshi sweets.`,
  qs: [
   ['Today they will make vegetable curry and ______.', 'chapati'],
   ['The sinks are at the ______ of the room.', 'back'],
   ['Students will work in ______.', 'pairs'],
   ['The dough needs to rest for ______ minutes.', '30'],
   ['Next week\'s class is about…', ['Fish dishes', 'Bangladeshi sweets', 'Bread', 'Rice dishes'], 1]
  ] },
 cue: 6, prompt: 6
},
{
 reading: { title: 'Honeybees under pressure', text: `Honeybees do much more than make honey. As they move from flower to flower, they carry pollen, which allows many plants to produce fruit and seeds. About a third of the food that people eat depends, at least partly, on this process of pollination.

In recent decades, beekeepers in many countries have reported large losses of bees. Several causes have been identified. Some farm chemicals that kill insect pests can also harm bees. A small parasite called the varroa mite attacks colonies and spreads disease. Loss of wild flowers reduces the variety of food available to bees.

Climate also plays a part. Warmer winters can cause plants to flower earlier, before bees are active, so the two no longer meet at the right time.

There are signs of hope. Some countries have limited the use of the most harmful chemicals, and farmers are being paid to plant strips of wild flowers along their fields. In cities, rooftop beehives have become popular, although experts warn that wild bees, which receive less attention, also need protection.`,
  qs: [
   ['About a third of human food depends partly on pollination.', TF, 0],
   ['The varroa mite is a type of chemical.', TF, 1],
   ['Warmer winters can make plants flower before bees are active.', TF, 0],
   ['Honey prices have doubled in the last ten years.', TF, 2],
   ['What are some farmers paid to do?', ['Keep more bees', 'Plant strips of wild flowers', 'Stop growing fruit', 'Use new chemicals'], 1],
   ['What do experts warn about city beehives?', ['They are dangerous', 'Wild bees also need protection', 'They make poor honey', 'They are too expensive'], 1]
  ] },
 listening: { title: 'Library opening times', script: `Thank you for calling the Central Library. Our opening hours have changed this month. From Sunday to Thursday, we are open from nine in the morning until eight in the evening. On Friday the library is closed, and on Saturday we open from ten until five. Members can borrow up to six books at a time for three weeks. If you return a book late, the fine is five taka a day. Our new study area on the third floor has free wifi; the password is available at the front desk. To join the library, please bring one photo and proof of your address.`,
  qs: [
   ['Sunday to Thursday, the library closes at ______ p.m.', '8'],
   ['On which day is the library closed?', ['Thursday', 'Friday', 'Saturday', 'Sunday'], 1],
   ['Members can borrow up to ______ books.', '6'],
   ['The late fine is ______ taka a day.', '5'],
   ['The study area is on the ______ floor.', 'third|3rd|3']
  ] },
 cue: 7, prompt: 7
},
{
 reading: { title: 'Learning a second language as a child', text: `It is widely believed that children learn languages more easily than adults. Research suggests that this is partly true, but the full picture is more complicated.

Young children who grow up hearing two languages usually learn to speak both with native-like pronunciation. Adults rarely achieve this, even after many years. This may be because the brain becomes less flexible in recognising new sounds after early childhood.

In a classroom, however, older learners often make faster progress at first. Teenagers and adults can understand grammar rules, use dictionaries and plan their study. Several studies found that students who began English at age eleven caught up quickly with those who had started at age six.

What seems to matter most is the amount of real exposure. A child who has two short lessons a week may learn less than an adult who lives and works in the language every day.

For parents, the message is encouraging but realistic: an early start can help, especially with pronunciation, but regular practice and genuine use of the language are more important than age alone.`,
  qs: [
   ['Children growing up with two languages often have native-like pronunciation in both.', TF, 0],
   ['Adults usually learn perfect pronunciation after many years.', TF, 1],
   ['Older learners often progress faster at the start of classroom study.', TF, 0],
   ['Children learn grammar rules more quickly than adults.', TF, 2],
   ['According to the passage, what matters most?', ['Starting age', 'The amount of real exposure', 'The teacher', 'The textbook'], 1],
   ['What is the message for parents?', ['Age is all that matters', 'Practice and real use matter more than age', 'Start only after age eleven', 'Avoid two languages'], 1]
  ] },
 listening: { title: 'Lost property at the station', script: `Hello, lost property office. Hi, I left my bag on the train yesterday. Can you describe it? It is a black backpack with a red stripe. What was inside? A laptop, a blue water bottle and some books. Which train were you on? The five forty from Chattogram to Dhaka. Let me check. Yes, we have a backpack like that. You can collect it from office number three, next to platform one. We are open until seven tonight. Please bring a photo ID, and you will need to tell us the colour of the laptop.`,
  qs: [
   ['The bag is a black backpack with a ______ stripe.', 'red'],
   ['Which item was NOT in the bag?', ['A laptop', 'A water bottle', 'Books', 'A wallet'], 3],
   ['The train left Chattogram at ______.', '5:40'],
   ['Collect it from office number ______.', '3'],
   ['The office is open until ______ tonight.', '7']
  ] },
 cue: 8, prompt: 0
},
{
 reading: { title: 'Electric cars', text: `Electric cars were once a curiosity. Now they are among the fastest-growing parts of the car industry. In some countries, more than half of new cars sold are electric.

Supporters point out that electric cars produce no exhaust fumes in the street, which improves air quality in cities. They are also cheaper to run, because electricity usually costs less than petrol, and they have fewer moving parts that need repair.

Critics raise several concerns. Batteries require metals such as lithium and cobalt, and mining these can damage the environment and, in some places, involves poor working conditions. In addition, an electric car is only as clean as the electricity it uses; if that comes mainly from coal, the benefit is smaller.

Charging is another challenge. People who live in flats without a parking space may find it hard to charge at home, and public chargers are still limited in many regions.

Battery technology is improving quickly, however. Prices have fallen sharply over the past decade, and newer cars can travel much further on a single charge than early models.`,
  qs: [
   ['In some countries, most new cars sold are electric.', TF, 0],
   ['Electric cars have more moving parts than petrol cars.', TF, 1],
   ['Mining battery metals can harm the environment.', TF, 0],
   ['Electric cars are more popular with young drivers.', TF, 2],
   ['When is the environmental benefit of electric cars smaller?', ['When roads are busy', 'When electricity comes mainly from coal', 'In cold weather', 'When cars are small'], 1],
   ['What has happened to battery prices over the past decade?', ['They have risen', 'They have stayed the same', 'They have fallen sharply', 'They change every month'], 2]
  ] },
 listening: { title: 'Joining a volunteer group', script: `Thanks for your interest in the Green Hands volunteer group. We meet every second Saturday of the month. Our next activity is planting trees in the park beside the river. We start at eight thirty and finish at around twelve. You don't need any experience, but please wear old clothes and strong shoes. We provide gloves and tools. Lunch is not provided, but we do give everyone tea and biscuits. To register, please send a message to our coordinator, whose name is Nadia, N A D I A. We usually have about forty volunteers.`,
  qs: [
   ['The group meets every ______ Saturday of the month.', 'second|2nd|2'],
   ['Next activity: planting ______.', 'trees'],
   ['The activity starts at ______.', '8:30'],
   ['What does the group provide?', ['Lunch', 'Clothes and shoes', 'Gloves and tools', 'Transport'], 2],
   ['Coordinator\'s name: ______', 'nadia']
  ] },
 cue: 9, prompt: 1
},
{
 reading: { title: 'The value of boredom', text: `Most people try to avoid boredom. With a phone in every pocket, it has never been easier to fill every empty moment with messages, videos or games. Some psychologists, however, argue that boredom has a useful purpose.

In one experiment, participants were first asked to do a dull task, copying numbers from a phone book. They were then asked to think of as many uses as possible for a pair of plastic cups. Those who had been bored first produced more creative ideas than a group who had not.

Researchers suggest that when the mind has nothing to focus on, it begins to wander, and this daydreaming allows new connections between ideas. Boredom may also act as a signal that we need to change what we are doing and look for something more meaningful.

This does not mean that all boredom is good. Long-term boredom at work or school is linked to low mood and poor performance.

Still, some experts recommend allowing short periods without screens, for example while waiting for a bus, to give the mind space to wander.`,
  qs: [
   ['Phones make it easier to avoid empty moments.', TF, 0],
   ['In the experiment, bored participants were less creative.', TF, 1],
   ['The experiment took place in a university in Japan.', TF, 2],
   ['Long-term boredom is linked to low mood.', TF, 0],
   ['What task made participants bored?', ['Watching a film', 'Copying numbers from a phone book', 'Reading a novel', 'Washing cups'], 1],
   ['What do some experts recommend?', ['Using phones while waiting', 'Short periods without screens', 'Longer working days', 'Avoiding daydreams'], 1]
  ] },
 listening: { title: 'Planning a birthday party', script: `Hi Sara, it's Tom. About Mum's birthday party: I have booked a table at the Garden Restaurant for Friday the twenty-first. There will be twelve of us. The restaurant asked us to arrive at seven thirty. I've ordered the cake from the bakery on Station Street; it's chocolate with orange. Could you collect it on Friday morning? It costs two thousand five hundred taka, and I've already paid half. Also, please don't tell Mum, it's a surprise. Let's buy her a scarf as a present.`,
  qs: [
   ['The party is on Friday the ______.', '21st|21'],
   ['Number of people: ______', '12'],
   ['The cake is chocolate with ______.', 'orange'],
   ['The cake costs ______ taka.', '2500'],
   ['What present will they buy?', ['A book', 'A scarf', 'Flowers', 'A watch'], 1]
  ] },
 cue: 10, prompt: 2
},
{
 reading: { title: 'Street food and city life', text: `In many Asian cities, street food is not just a quick meal but an important part of daily life. In Dhaka, sellers offer fuchka, jhalmuri and hot tea from small carts, often at prices far below those of restaurants.

Street food provides work for large numbers of people. Many sellers have no formal education, and a cart requires little money to start. For city workers on low wages, it offers affordable meals close to their workplaces.

Food safety is the main concern. Clean water is not always available, and food may be left uncovered near busy roads. Some city authorities have introduced training for sellers on hygiene, and in a few places they have built covered markets with running water.

Tourism has added a new dimension. Visitors increasingly seek out local street food as an authentic experience, and some cities now promote it in their advertising.

Planners therefore face a balance: they want roads and pavements to be clear and food to be safe, but they also recognise that removing street sellers would harm livelihoods and change the character of the city.`,
  qs: [
   ['Street food in Dhaka is usually cheaper than restaurant food.', TF, 0],
   ['Starting a food cart needs a lot of money.', TF, 1],
   ['All street sellers in Dhaka have received hygiene training.', TF, 1],
   ['Fuchka is the most popular street food among tourists.', TF, 2],
   ['What have some authorities built?', ['New roads', 'Covered markets with running water', 'Cooking schools', 'Restaurants'], 1],
   ['What balance do planners face?', ['Price and taste', 'Safety and clear roads against livelihoods', 'Tourism and education', 'Restaurants and hotels'], 1]
  ] },
 listening: { title: 'A university orientation talk', script: `Good morning and welcome to your first day. My name is Doctor Karim, and I am your course leader. Classes begin next Monday. Your timetable will be emailed to you this afternoon. Every student will have a personal tutor, and you should meet them in the first two weeks. The library tour starts at eleven today, outside the main hall. Please collect your student card from the office on the ground floor; you need it to enter the computer rooms. If you have any problems, my office hours are on Wednesdays from two to four.`,
  qs: [
   ['The course leader is Doctor ______.', 'karim'],
   ['Classes begin next ______.', 'monday'],
   ['The timetable will be sent by ______.', 'email'],
   ['The library tour starts at ______ o\'clock.', '11'],
   ['Why is the student card needed?', ['To borrow money', 'To enter the computer rooms', 'To eat in the café', 'To meet the tutor'], 1]
  ] },
 cue: 11, prompt: 3
}
];

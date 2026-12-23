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
}
];

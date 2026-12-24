// Kotha weekly tests 29 to 34. Original texts written for Kotha.
TESTS.push(
{ reading: { title: 'The Sundarbans', text: `The Sundarbans, on the coast of Bangladesh and India, is the largest mangrove forest in the world. Its name is often said to mean "beautiful forest". Mangroves are trees that can grow in salty water, and their roots rise above the mud like fingers.

The forest is home to the Bengal tiger, as well as spotted deer, crocodiles and hundreds of bird species. It also protects millions of people. During cyclones, the trees reduce the force of wind and waves before they reach villages.

Many local people depend on the forest. They collect honey, catch fish and crabs, and cut leaves for roofs. This work can be dangerous, and every year some honey collectors are attacked by tigers.

The Sundarbans faces serious threats. Rising sea levels increase salinity, which harms some tree species. Upstream dams reduce the flow of fresh water. Ships carrying oil and coal also pose a risk of pollution.

The forest is a UNESCO World Heritage Site, and conservation groups are working with communities to protect both people and wildlife.`,
  qs: [['The Sundarbans is the largest mangrove forest in the world.', TF, 0], ['Mangroves cannot grow in salty water.', TF, 1], ['The forest reduces the force of cyclones.', TF, 0], ['The number of tigers has doubled in ten years.', TF, 2],
   ['What harms some tree species?', ['Too much fresh water', 'Higher salinity', 'Cold winters', 'Tourists'], 1], ['What risk do ships bring?', ['Noise only', 'Pollution from oil and coal', 'More tigers', 'Fewer birds'], 1]] },
  listening: { title: 'Booking a boat trip', script: `Hello, Mangrove Tours. Hi, I'd like to book a trip to the Sundarbans. We have a three-day trip leaving from Khulna every Friday. The price is fourteen thousand taka per person, including meals and a guide. How many people are in a group? A maximum of twenty. What should we bring? Light cotton clothes, a hat, mosquito spray and your passport or national ID for the forest permit. Is there electricity on the boat? Only in the evening, from six until midnight. Great. I'll book for two people. Your name? Laila Begum.`,
  qs: [['The trip lasts ______ days.', '3|three'], ['Trips leave from ______.', 'khulna'], ['Price: ______ taka per person', '14000|fourteenthousand'], ['Maximum group size: ______', '20|twenty'], ['When is there electricity?', ['All day', 'In the morning', 'From 6 pm to midnight', 'Never'], 2]] },
  cue: 27, prompt: 7 },
{ reading: { title: 'Why some cities are cycling cities', text: `In Copenhagen and Amsterdam, more people cycle to work than drive. This was not always the case. In the 1960s and 70s, both cities were filling with cars.

The change came from a mix of protests and planning. Residents, worried about traffic deaths and pollution, demanded safer streets. City leaders responded by building separated bicycle lanes, lowering speed limits and making some central streets car-free.

Cost was also important. Cycling is cheap, and the cities made parking for cars more expensive. Over time, cycling became normal for everyone: students, business people and grandparents.

Other cities have tried to copy this success. Paris and Bogotá have added hundreds of kilometres of lanes. However, experts say painted lines are not enough; people need lanes physically separated from cars to feel safe.

Hot climates can be a challenge, but cities such as Seville in Spain show that cycling can grow quickly when safe lanes and shade are provided.`,
  qs: [['Copenhagen always had more cyclists than drivers.', TF, 1], ['Protests helped bring change.', TF, 0], ['Car parking became cheaper.', TF, 1], ['Bogotá now has more cyclists than Amsterdam.', TF, 2],
   ['What do experts say people need to feel safe?', ['Painted lines', 'Physically separated lanes', 'Faster bikes', 'More cars'], 1], ['What does Seville show?', ['Cycling fails in hot places', 'Cycling can grow quickly with safe lanes and shade', 'Only students cycle', 'Cycling is expensive'], 1]] },
  listening: { title: 'A talk about saving money', script: `Today I want to share three simple ways to save money. First, the fifty-thirty-twenty rule: spend fifty percent of your income on needs, thirty percent on wants, and save twenty percent. Second, track your spending for one month. Most people are surprised by how much they spend on small things like snacks and mobile data. Third, set up an automatic transfer to a savings account on the day you get paid, so you save before you spend. If you can save just two hundred taka a day, that's over seventy thousand taka in a year.`,
  qs: [['Spend ______ percent on needs.', '50|fifty'], ['Save ______ percent.', '20|twenty'], ['Track your spending for one ______.', 'month'], ['Small costs include snacks and mobile ______.', 'data'], ['How much do you save in a year at 200 taka a day?', ['About 7,000 taka', 'Over 70,000 taka', 'About 20,000 taka', 'Over 700,000 taka'], 1]] },
  cue: 8, prompt: 2 },
{ reading: { title: 'The history of the bicycle rickshaw', text: `The cycle rickshaw is a symbol of Dhaka. Brightly painted, with decorated hoods and pictures of film stars or landscapes, rickshaws once carried most of the city's short trips.

Cycle rickshaws first appeared in Asia in the 1920s and 30s, replacing rickshaws pulled by people on foot. They reached Dhaka in the late 1930s, and their numbers grew quickly after independence. At their peak, there were hundreds of thousands in the city.

Rickshaw art is now recognised as part of Bangladesh's cultural heritage. Painters decorate the vehicles with bright colours and detailed scenes, and some of their work is shown in galleries abroad.

However, the trade is changing. Many main roads now ban rickshaws to reduce traffic jams, and battery-powered rickshaws are replacing pedal ones in many areas. Pulling a rickshaw is also very hard work, and pullers usually earn low incomes.

Some people believe rickshaws should be protected as a clean, affordable form of transport for short trips, while others see them as a cause of congestion.`,
  qs: [['Rickshaws pulled on foot came before cycle rickshaws.', TF, 0], ['Cycle rickshaws reached Dhaka in the 1970s.', TF, 1], ['Rickshaw art has been shown abroad.', TF, 0], ['Battery rickshaws are cheaper to buy.', TF, 2],
   ['Why are rickshaws banned on many main roads?', ['They are too slow at night', 'To reduce traffic jams', 'They are too colourful', 'They are expensive'], 1], ['What do some people believe about rickshaws?', ['They should be banned everywhere', 'They are clean, affordable transport for short trips', 'They cause pollution', 'They are only for tourists'], 1]] },
  listening: { title: 'Returning a faulty phone', script: `Hi, I bought this phone here last week, but the screen keeps freezing. I'm sorry to hear that. Do you have the receipt? Yes, here it is. Thank you. You bought it on the third. Since it's within fourteen days, you can choose a replacement or a refund. I'd prefer a replacement, please. Of course. We have the same model in black or silver. Black, please. Let me check stock... Yes, we have one. I'll also transfer your data for free, which takes about twenty minutes. Can I wait here? Yes, there's a seat by the window.`,
  qs: [['Problem: the screen keeps ______.', 'freezing'], ['The phone was bought on the ______.', '3|third|3rd'], ['Returns are possible within ______ days.', '14|fourteen'], ['The customer chooses a ______ phone.', 'black'], ['How long will the data transfer take?', ['5 minutes', '20 minutes', 'An hour', 'A day'], 1]] },
  cue: 10, prompt: 16 },
{ reading: { title: 'Libraries in the digital age', text: `With so much information online, some people ask whether public libraries are still needed. Yet in many countries, libraries are busier than ever, although the way people use them has changed.

Modern libraries lend e-books and audiobooks as well as paper books. They offer free internet and computers, which are essential for people who cannot afford them at home. Many run classes in digital skills, job applications and languages.

Libraries are also community spaces. Parents bring young children to story sessions, students find quiet places to study, and older people meet for clubs. For some, the library is one of the few free, safe indoor places in the city.

However, funding is a constant problem. In some countries, libraries have closed or reduced their hours as governments cut spending. Supporters argue that libraries save money in the long run by improving literacy and helping people find work.

In Bangladesh, community libraries and mobile library vans are helping to bring books to areas without a library.`,
  qs: [['Some people question whether libraries are still needed.', TF, 0], ['Modern libraries lend only paper books.', TF, 1], ['Libraries provide free internet.', TF, 0], ['Most libraries in Bangladesh are mobile vans.', TF, 2],
   ['What problem do libraries face?', ['Too many books', 'Lack of funding', 'No visitors', 'Too much noise'], 1], ['What do supporters argue?', ['Libraries should charge fees', 'Libraries save money in the long run', 'Libraries are only for children', 'Libraries should close at night'], 1]] },
  listening: { title: 'Joining a library', script: `Good morning. I'd like to join the library. Certainly. Are you a student? Yes, at Dhaka College. Then membership is free. I just need your student ID and a passport photo. You can borrow four books at a time for two weeks, and renew them online once. If a book is late, the fine is five taka per day. Our e-book service is also free for members; you'll get a password by email. The study room is on the third floor and opens at eight a.m.`,
  qs: [['You need a student ID and a ______ photo.', 'passport'], ['Members can borrow ______ books.', '4|four'], ['Loan period: ______ weeks', '2|two'], ['Late fine: ______ taka per day', '5|five'], ['Where is the study room?', ['Ground floor', 'First floor', 'Second floor', 'Third floor'], 3]] },
  cue: 24, prompt: 5 },
{ reading: { title: 'Why we love stories', text: `Every human culture tells stories. Parents tell them to children, friends share them over tea, and companies use them in advertising. Scientists have tried to understand why stories are so powerful.

One explanation is that stories help us remember. Facts presented in a story are easier to recall than a list of facts. This is because stories connect events with causes and emotions.

Stories may also help us understand other people. When we follow a character's thoughts and feelings, the brain appears to practise empathy. Some studies suggest that people who read fiction regularly are better at understanding others' emotions, although researchers still debate this.

Stories also hold communities together. Folk tales pass on values and warnings from one generation to the next. In Bangladesh, stories such as those in Thakurmar Jhuli have been shared for generations.

Teachers use stories too. A lesson that begins with a story often captures students' attention better than one that begins with definitions.`,
  qs: [['Every culture tells stories.', TF, 0], ['Facts in a list are easier to remember than facts in a story.', TF, 1], ['All researchers agree that reading fiction improves empathy.', TF, 1], ['Thakurmar Jhuli is the oldest book in Bangladesh.', TF, 2],
   ['Why are facts in stories easier to remember?', ['They are shorter', 'Stories connect events with causes and emotions', 'They use pictures', 'They are repeated'], 1], ['How do teachers use stories?', ['To end lessons', 'To capture attention at the start', 'Only for young children', 'As homework'], 1]] },
  listening: { title: 'Planning a group presentation', script: `Okay, let's divide the work for our presentation on renewable energy. It's due on Monday the ninth, and we have fifteen minutes. Nabil, can you research solar power? Sure. Priya, you take wind power. And I'll do the introduction and conclusion. We need about twelve slides in total. Let's meet in the library on Saturday at two to practise. Please send your slides to me by Friday night so I can put them together. Remember, the teacher said we lose marks if we go over time.`,
  qs: [['Topic: ______ energy', 'renewable'], ['Due date: Monday the ______', '9|ninth|9th'], ['Nabil will research ______ power.', 'solar'], ['Total slides: about ______', '12|twelve'], ['When will they practise?', ['Friday at two', 'Saturday at two', 'Sunday at two', 'Monday morning'], 1]] },
  cue: 15, prompt: 8 },
{ reading: { title: 'Noise in cities', text: `Cities are noisy places. Traffic horns, construction, loudspeakers and generators combine to create a constant background of sound. In some busy areas of Dhaka, noise levels regularly exceed the limits recommended by the World Health Organization.

Noise is more than an annoyance. Long-term exposure is linked to sleep problems, stress, high blood pressure and hearing loss. Children in noisy schools may find it harder to concentrate and learn to read.

Horns are a major source of noise in South Asian cities. Many drivers use them constantly, even when there is no danger. Campaigns have encouraged drivers to use horns only when necessary, and some areas near hospitals and schools have been declared silent zones.

Other solutions include better road surfaces, quieter vehicles and planting trees, which absorb some sound. Electric vehicles are much quieter at low speeds.

Experts say that enforcing existing rules would make a big difference, but this requires political will and public support.`,
  qs: [['Noise in some areas of Dhaka exceeds recommended limits.', TF, 0], ['Noise has no effect on health.', TF, 1], ['Some areas near hospitals are silent zones.', TF, 0], ['Electric vehicles are banned in Dhaka.', TF, 2],
   ['What is a major source of noise in South Asian cities?', ['Trains', 'Horns', 'Aircraft', 'Music'], 1], ['What do experts say would make a big difference?', ['New laws', 'Enforcing existing rules', 'Banning cars', 'Moving schools'], 1]] },
  listening: { title: 'A health centre announcement', script: `Attention, please. The free health camp will take place this Sunday at the community centre from nine a.m. to three p.m. Doctors will check blood pressure, blood sugar and eyesight. Children under five can receive vaccinations. Please bring your vaccination card. There will also be a talk on healthy eating at eleven o'clock. Free water and snacks will be available. Volunteers are still needed to help with registration, so if you can help, please speak to Mr Kamal at the front desk.`,
  qs: [['The health camp is on ______.', 'sunday'], ['It finishes at ______ p.m.', '3|three'], ['Children under ______ can be vaccinated.', '5|five'], ['The talk on healthy eating starts at ______.', '11|eleven'], ['Who should volunteers speak to?', ['Dr Kamal', 'Mr Kamal', 'The nurse', 'The driver'], 1]] },
  cue: 39, prompt: 4 }
);

// Kotha weekly tests 47 to 52. Original texts written for Kotha.
TESTS.push(
{ reading: { title: 'Mangoes of Rajshahi', text: `Every summer, markets across Bangladesh fill with mangoes, and many of the best come from Rajshahi and Chapainawabganj in the north-west. Varieties such as Himsagar, Langra and Fazli are famous for their sweetness and smell.

Mango farming supports hundreds of thousands of families. Orchards need care all year: pruning, watering and protection from insects. The harvest lasts only a few weeks, so prices change quickly.

In the past, some traders used chemicals to ripen fruit faster, which damaged trust. The government introduced harvest calendars stating the earliest date each variety can be picked, helping ensure mangoes are ripe naturally.

Exports have grown in recent years, with Bangladeshi mangoes sold in Europe and the Middle East. To export, farmers must meet strict standards, such as using fruit bags that protect mangoes from insects and reduce the need for pesticides.

Climate change is a concern. Unusual heat, storms and early rain can damage flowers and fruit, reducing the harvest.`,
  qs: [['Rajshahi is famous for mangoes.', TF, 0], ['The mango harvest lasts for most of the year.', TF, 1], ['Harvest calendars state the earliest picking dates.', TF, 0], ['Most exported mangoes go to Japan.', TF, 2],
   ['What do fruit bags do?', ['Make mangoes sweeter', 'Protect mangoes from insects', 'Ripen fruit faster', 'Keep mangoes cold'], 1], ['How can climate change hurt the harvest?', ['By making mangoes cheaper', 'Heat, storms and early rain damage flowers and fruit', 'By increasing exports', 'By shortening trees'], 1]] },
  listening: { title: 'Ordering mangoes online', script: `Hello, Mango Bari online shop. Hi, I want to order some mangoes. Which variety? Himsagar, please. They come in boxes of ten kilos for one thousand eight hundred taka. I'll take two boxes. Delivery to Dhaka is three hundred taka per box. When will they arrive? We pick them on Monday and deliver on Wednesday. Can I pay on delivery? Yes, cash on delivery is fine. Your address? Flat 4B, Road 11, Uttara Sector 7.`,
  qs: [['Variety: ______', 'himsagar'], ['Box size: ______ kilos', '10|ten'], ['Price per box: ______ taka', '1800|onethousandeighthundred'], ['Delivery day: ______', 'wednesday'], ['How will the customer pay?', ['By card', 'Bank transfer', 'Cash on delivery', 'bKash in advance'], 2]] },
  cue: 12, prompt: 9 },
{ reading: { title: 'Teaching critical thinking', text: `In a world full of online information, the ability to think critically is more important than ever. Critical thinking means questioning information, checking evidence and considering other points of view before forming an opinion.

Many education systems have traditionally focused on memorising facts for exams. Employers, however, increasingly say they need people who can solve problems and make decisions.

Teachers can encourage critical thinking in simple ways. Instead of asking "What is the answer?", they can ask "How do you know?" or "What would happen if…?". Debates, group projects and analysing news stories all give students practice.

Some worry that critical thinking may make students disrespectful of teachers or parents. Supporters respond that questioning ideas is different from being rude, and that good critical thinkers also listen carefully.

Research suggests critical thinking improves when it is taught within subjects, such as science or history, rather than as a separate lesson.`,
  qs: [['Critical thinking includes checking evidence.', TF, 0], ['Employers say they do not need problem solvers.', TF, 1], ['Debates can help students practise critical thinking.', TF, 0], ['Most schools in Asia have critical thinking classes.', TF, 2],
   ['Which question encourages critical thinking?', ['What is the answer?', 'How do you know?', 'Did you memorise it?', 'What page is it on?'], 1], ['Where is critical thinking best taught, according to research?', ['In separate lessons', 'Within subjects like science or history', 'Only at university', 'At home'], 1]] },
  listening: { title: 'A job interview arrangement', script: `Hello, is that Sadia Rahman? Yes, speaking. This is Karim from Brightline Marketing. Thank you for your application. We'd like to invite you for an interview. Great! It will be on Tuesday the sixteenth at eleven a.m. at our office in Banani, Road 27. Please bring your CV, certificates and two photos. The interview will be with our manager, Ms Tahmina, and will last about forty minutes. There will also be a short writing test. If you can't come, please call us by Monday.`,
  qs: [['Interview day: Tuesday the ______', '16|sixteenth|16th'], ['Time: ______ a.m.', '11|eleven'], ['Office location: ______, Road 27', 'banani'], ['Interviewer: Ms ______', 'tahmina'], ['What else will happen at the interview?', ['A group task', 'A short writing test', 'A tour', 'A lunch'], 1]] },
  cue: 21, prompt: 5 },
{ reading: { title: 'Fishing communities and the sea', text: `Along Bangladesh's southern coast, millions of people depend on fishing. Hilsa, the national fish, is especially important, both as food and as a source of income.

In the past, overfishing caused hilsa numbers to fall. Young fish, called jatka, were caught before they could grow and breed. To protect the fish, the government introduced bans on catching hilsa during breeding seasons and on catching jatka.

During the bans, fishing families lose their main income. To help, the government provides rice and other support, and some families receive training in alternative work such as tailoring or raising ducks.

The results have been encouraging. Hilsa production has increased significantly over the past two decades, and Bangladesh now produces most of the world's hilsa.

Challenges remain. Some fishermen break the rules because support is not enough, and pollution and climate change affect rivers and the sea. Experts say that fair support and community involvement are key to long-term success.`,
  qs: [['Hilsa is the national fish of Bangladesh.', TF, 0], ['Jatka are fully grown hilsa.', TF, 1], ['Families receive rice during fishing bans.', TF, 0], ['Hilsa is now cheaper than other fish.', TF, 2],
   ['What has happened to hilsa production?', ['It has fallen', 'It has increased significantly', 'It has stayed the same', 'It has stopped'], 1], ['Why do some fishermen break the rules?', ['They dislike hilsa', 'Support is not enough', 'The bans are too short', 'They have new boats'], 1]] },
  listening: { title: 'Visiting a friend in hospital', script: `Good afternoon, Square Hospital information desk. Hi, I'd like to visit a friend who had an operation yesterday. What's the patient's name? Rafiq Islam. He's in ward 5B, bed 12. Visiting hours are from four to seven p.m. Only two visitors are allowed at a time. Please don't bring flowers into the ward, but fruit is fine. The ward is on the fifth floor; take lift C. Please wash your hands at the entrance to the ward.`,
  qs: [['Ward: ______', '5b'], ['Bed number: ______', '12|twelve'], ['Visiting ends at ______ p.m.', '7|seven'], ['Use lift ______.', 'c'], ['What should visitors not bring?', ['Fruit', 'Flowers', 'Books', 'Water'], 1]] },
  cue: 0, prompt: 14 },
{ reading: { title: 'Older workers', text: `In many countries, people are working longer than ever before. Rising life expectancy, pension changes and personal choice all play a part.

Older workers bring experience, reliability and strong networks. Studies show they are often less likely to change jobs and can be valuable mentors for younger colleagues.

However, they may face discrimination. Some employers assume older people cannot learn new technology or are more expensive to employ. In reality, many older workers adapt well when given training.

Flexible working, such as part-time hours or phased retirement, can help older people stay in work. Companies that offer these options often keep skilled staff for longer.

In Bangladesh, where the population is still young, the issue is less urgent than in Japan or Europe. But as life expectancy rises, experts say the country should prepare policies for an older workforce.`,
  qs: [['People are working longer in many countries.', TF, 0], ['Older workers are more likely to change jobs.', TF, 1], ['Many older workers adapt well when trained.', TF, 0], ['Bangladesh has an older population than Japan.', TF, 1],
   ['What can help older people stay in work?', ['Higher taxes', 'Flexible working', 'Longer hours', 'Less training'], 1], ['What do experts say Bangladesh should do?', ['Nothing', 'Prepare policies for an older workforce', 'Lower retirement age', 'Stop hiring young people'], 1]] },
  listening: { title: 'A language exchange meeting', script: `Hi everyone, welcome to our language exchange. Here's how it works. You'll sit in pairs: one English speaker and one Bangla speaker. You'll talk for fifteen minutes in English, then fifteen minutes in Bangla. After that, we'll change partners. Tonight's topic is food and festivals. Tea and singara are on the table at the back. We meet every Thursday at six thirty here at the café. It's free, but please buy a drink to support the café. Our WhatsApp group shares the topic each week.`,
  qs: [['Each language is spoken for ______ minutes.', '15|fifteen'], ['Tonight\'s topic: food and ______', 'festivals'], ['Snack on the table: ______', 'singara'], ['Meetings are every ______.', 'thursday'], ['What are people asked to do?', ['Pay a fee', 'Buy a drink', 'Bring food', 'Bring a book'], 1]] },
  cue: 18, prompt: 9 },
{ reading: { title: 'Why handwriting still matters', text: `With keyboards and touchscreens everywhere, some schools have reduced the time spent teaching handwriting. Yet researchers argue that writing by hand still has important benefits.

Studies suggest that students who take notes by hand often remember information better than those who type. Because handwriting is slower, people cannot copy everything and must summarise in their own words, which helps understanding.

For young children, learning to form letters by hand appears to help them recognise letters and learn to read. Brain scans show more activity in areas linked to learning when children write by hand than when they type.

Typing has clear advantages: it is faster, easier to edit and essential for many jobs. Most experts do not suggest abandoning keyboards, but recommend that children learn both skills.

For IELTS candidates taking the paper-based test, handwriting matters in a practical way: examiners must be able to read your answers.`,
  qs: [['Some schools teach less handwriting now.', TF, 0], ['Students who type usually remember more.', TF, 1], ['Handwriting may help young children learn to read.', TF, 0], ['IELTS no longer has a paper-based test.', TF, 2],
   ['Why does handwriting help understanding?', ['It is faster', 'People must summarise in their own words', 'It uses more paper', 'It is neater'], 1], ['What do most experts recommend?', ['Abandon keyboards', 'Children learn both skills', 'Only typing', 'Only handwriting'], 1]] },
  listening: { title: 'Returning a library book late', script: `Hello, I'm returning these books, but I'm afraid they're a week late. Let me check. Yes, three books, seven days late. The fine is five taka per book per day, so that's one hundred and five taka. Can I pay by bKash? Yes, use the number on the counter. By the way, you can renew books online up to two times, so next time you can avoid a fine. Also, the library will be closed next Monday for a public holiday.`,
  qs: [['Number of books: ______', '3|three'], ['Days late: ______', '7|seven'], ['Total fine: ______ taka', '105|onehundredandfive|onehundredfive'], ['Books can be renewed online up to ______ times.', '2|two'], ['When will the library be closed?', ['This Friday', 'Next Monday', 'Next Sunday', 'Tomorrow'], 1]] },
  cue: 17, prompt: 16 },
{ reading: { title: 'Looking back on a year of learning', text: `A year ago, many learners set goals: to speak more confidently, to understand films without subtitles or to reach a particular IELTS band. Looking back on progress is an important part of learning.

Research on motivation shows that people who notice their progress are more likely to continue. Small achievements, such as understanding a song or chatting with a tourist, count as much as test scores.

A useful exercise is to compare early work with recent work. Listening to a recording from the first month, or reading an early essay, often shows clear improvement that is hard to notice day by day.

It is also important to be honest about weak areas. A learner whose speaking has improved but whose writing has not might change their study plan for the coming year.

Finally, experts recommend setting new goals that are specific and realistic, such as "learn ten words a day" or "write one essay a week", rather than vague goals like "get better at English".`,
  qs: [['Noticing progress helps people continue learning.', TF, 0], ['Only test scores count as achievements.', TF, 1], ['Comparing early and recent work can show improvement.', TF, 0], ['Most learners reach their goals in one year.', TF, 2],
   ['What kind of goals do experts recommend?', ['Vague goals', 'Specific and realistic goals', 'Very difficult goals', 'No goals'], 1], ['What should learners do about weak areas?', ['Ignore them', 'Be honest and change the study plan', 'Stop studying', 'Focus only on strengths'], 1]] },
  listening: { title: 'An end-of-course ceremony', script: `Good evening, everyone, and congratulations! Tonight we celebrate forty-two students who completed our one-year English programme. Certificates will be given out in alphabetical order, so please wait for your name. After the ceremony, there will be dinner in the garden. Photographs will be taken by the stage, and you can download them from our website next week. Next year's advanced course starts on the tenth of January, and graduates get a fifteen percent discount. Well done, all of you!`,
  qs: [['Number of students: ______', '42|fortytwo'], ['Certificates are given in ______ order.', 'alphabetical'], ['Dinner is in the ______.', 'garden'], ['The advanced course starts on the ______ of January.', '10|tenth|10th'], ['What discount do graduates get?', ['5%', '10%', '15%', '20%'], 2]] },
  cue: 19, prompt: 19 }
);

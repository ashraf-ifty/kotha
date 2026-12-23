// Kotha everyday speaking phrases: phrase|Bangla|when to use it|level
const PHRASE_SRC = {
'Meeting people': `
Hi, I'm Rahim. Nice to meet you.|হাই, আমি রহিম। আপনার সাথে পরিচিত হয়ে ভালো লাগলো।|When you meet someone for the first time.|A1
How are you doing?|আপনি কেমন আছেন?|A friendly greeting with people you know.|A1
Where are you from?|আপনি কোথা থেকে এসেছেন?|To ask about someone's home town or country.|A1
What do you do?|আপনি কী করেন?|To ask about someone's job or studies.|A2
I'm a student at Dhaka University.|আমি ঢাকা বিশ্ববিদ্যালয়ের ছাত্র।|To talk about your studies.|A1
It was nice talking to you.|আপনার সাথে কথা বলে ভালো লাগলো।|At the end of a conversation.|A2
Let's keep in touch.|যোগাযোগ রাখা যাক।|When you want to stay friends after meeting.|B1
Long time no see!|অনেক দিন দেখা নেই!|When you meet a friend after a long time.|A2
How's everything going?|সব কিছু কেমন চলছে?|An informal way to ask how someone is.|B1
I've heard a lot about you.|আপনার সম্পর্কে অনেক শুনেছি।|When you meet someone your friends talk about.|B1
Please, call me Ashraf.|দয়া করে আমাকে আশরাফ বলে ডাকুন।|To tell someone to use your first name.|A2
See you later!|পরে দেখা হবে!|To say goodbye to a friend.|A1`,
"When you don't understand": `
Sorry, could you say that again?|দুঃখিত, আবার বলবেন কি?|When you did not hear or understand.|A1
Could you speak a little more slowly, please?|একটু ধীরে বলবেন কি?|When someone speaks too fast.|A2
What does that word mean?|এই শব্দটির মানে কী?|When you don't know a word.|A1
How do you spell that?|এটি কীভাবে বানান করে?|To ask for the spelling of a name or word.|A1
Sorry, I didn't catch that.|দুঃখিত, বুঝতে পারিনি।|A natural way to say you didn't hear.|B1
Do you mean that…?|আপনি কি বোঝাতে চাইছেন যে…?|To check you understood correctly.|B1
Could you give me an example?|একটি উদাহরণ দিতে পারবেন?|When an idea is not clear.|A2
I'm not sure I follow you.|আমি ঠিক বুঝতে পারছি না।|Politely saying you are confused.|B2
Sorry, what was the question?|দুঃখিত, প্রশ্নটি কী ছিল?|In an exam or meeting when you lose the question.|A2
Let me check I've understood.|আমি ঠিক বুঝেছি কিনা দেখে নিই।|Before you repeat what someone said.|B1`,
'Shopping and food': `
How much is this?|এটার দাম কত?|To ask the price of something.|A1
Can I try this on?|এটা পরে দেখতে পারি?|In a clothes shop.|A2
Do you have this in a bigger size?|এটা কি বড় সাইজে আছে?|When something is too small.|A2
Could you give me a discount?|একটু ছাড় দিতে পারবেন?|When you want a lower price.|A2
I'm just looking, thanks.|আমি শুধু দেখছি, ধন্যবাদ।|When a shop assistant offers help.|A2
Can I pay by card?|কার্ডে টাকা দিতে পারি?|At the counter.|A1
I'd like a cup of tea, please.|আমি এক কাপ চা চাই।|Ordering a drink politely.|A1
Could I see the menu, please?|মেনুটা দেখতে পারি?|In a restaurant.|A1
What do you recommend?|আপনি কোনটা খেতে বলবেন?|Asking the waiter for advice.|A2
Can we have the bill, please?|বিলটা দেবেন?|At the end of a meal.|A2
Is this spicy?|এটা কি ঝাল?|Asking about food.|A1
It's a bit too expensive for me.|এটা আমার জন্য একটু বেশি দামি।|Saying no politely to a price.|A2`,
'Travel and directions': `
How do I get to the station?|স্টেশনে কীভাবে যাব?|Asking for directions.|A1
Is it far from here?|এটা কি এখান থেকে দূরে?|To ask about distance.|A1
Which bus goes to Mirpur?|কোন বাস মিরপুর যায়?|At a bus stop.|A1
Could you tell me where the toilet is?|টয়লেট কোথায় বলতে পারবেন?|A polite way to ask for a place.|A2
I'd like a return ticket to Sylhet.|সিলেটের একটি যাওয়া-আসার টিকিট চাই।|Buying a ticket.|A2
What time does the train leave?|ট্রেন কখন ছাড়বে?|At the station.|A1
I think I'm lost.|মনে হচ্ছে আমি পথ হারিয়েছি।|When you don't know where you are.|A2
Go straight and turn left at the corner.|সোজা গিয়ে মোড়ে বাঁয়ে ঘুরুন।|Giving directions to someone.|A2
I have a booking under the name Rahman.|রহমান নামে আমার বুকিং আছে।|At a hotel reception.|B1
Could you take a photo of us?|আমাদের একটা ছবি তুলে দেবেন?|When you travel with friends.|A2
Is breakfast included?|নাস্তা কি এর মধ্যে আছে?|At a hotel.|B1`,
'Phone and work': `
Can I call you back later?|আমি পরে আপনাকে ফোন করতে পারি?|When you are busy.|A2
Could I speak to Mr Karim, please?|জনাব করিমের সাথে কথা বলতে পারি?|On a formal phone call.|A2
Who's calling, please?|কে বলছেন?|Answering the phone politely.|A2
Sorry, the line is bad.|দুঃখিত, লাইন খারাপ।|When you can't hear on the phone.|A2
I'll send you an email about it.|আমি এ বিষয়ে আপনাকে ইমেইল পাঠাব।|To follow up at work.|A2
Could we reschedule the meeting?|মিটিংটা কি অন্য সময়ে করা যায়?|When you need to change a time.|B1
I'll get back to you on that.|এ বিষয়ে আমি পরে জানাব।|When you need time to find an answer.|B1
Sorry I'm late. The traffic was terrible.|দেরির জন্য দুঃখিত। যানজট ভয়াবহ ছিল।|Apologising for being late.|A2
Could you help me with this?|এটাতে একটু সাহায্য করবেন?|Asking a colleague for help.|A1
I'm looking forward to it.|আমি এর জন্য অপেক্ষায় আছি।|When you are excited about something coming.|B1
Thanks for your help. I really appreciate it.|সাহায্যের জন্য ধন্যবাদ। সত্যিই কৃতজ্ঞ।|Thanking someone warmly.|B1
Let me know if you need anything.|কিছু লাগলে জানাবেন।|Offering help.|A2`,
'Feelings and small talk': `
I'm so happy for you!|তোমার জন্য আমি খুব খুশি!|When a friend shares good news.|A2
That's a shame.|এটা দুঃখজনক।|When you hear small bad news.|B1
Don't worry about it.|এ নিয়ে চিন্তা করো না।|When someone apologises.|A2
It's really hot today, isn't it?|আজ খুব গরম, তাই না?|Small talk about the weather.|A1
What did you do at the weekend?|সপ্তাহান্তে কী করলে?|Starting a friendly chat.|A2
I can't wait!|আর তর সইছে না!|When you are very excited.|A2
I'm a bit nervous about the exam.|পরীক্ষা নিয়ে একটু নার্ভাস।|Talking about your feelings.|A2
Congratulations on your new job!|নতুন চাকরির জন্য অভিনন্দন!|Celebrating someone's success.|A2
I'm sorry to hear that.|এটা শুনে খারাপ লাগলো।|When someone shares sad news.|A2
That sounds great!|দারুণ শোনাচ্ছে!|Showing interest in a plan.|A1
Take care!|ভালো থেকো!|Saying goodbye kindly.|A1`,
'Giving opinions (IELTS)': `
In my opinion, it's a good idea.|আমার মতে, এটা ভালো ধারণা।|Starting your opinion.|A2
I strongly believe that education should be free.|আমি দৃঢ়ভাবে বিশ্বাস করি শিক্ষা বিনামূল্যে হওয়া উচিত।|A strong opinion in IELTS speaking or writing.|B1
I see your point, but I don't completely agree.|আপনার কথা বুঝি, তবে পুরোপুরি একমত নই।|Disagreeing politely.|B1
I couldn't agree more.|আমি পুরোপুরি একমত।|Strong agreement.|B2
It depends on the situation.|এটা পরিস্থিতির উপর নির্ভর করে।|When the answer is not simple.|A2
On the one hand… on the other hand…|একদিকে… অন্যদিকে…|Comparing two sides in IELTS Part 3.|B1
From my point of view, cities are too crowded.|আমার দৃষ্টিতে শহরগুলো অনেক ভিড়।|Another way to give your opinion.|B1
There are pros and cons.|এর ভালো ও মন্দ দুই দিকই আছে।|Before discussing advantages and disadvantages.|B1
The main reason is that…|প্রধান কারণ হলো…|Giving a clear reason.|A2
For instance, in Bangladesh…|উদাহরণস্বরূপ, বাংলাদেশে…|Adding an example from your country.|B1
I'm in two minds about it.|এ নিয়ে আমি দ্বিধায় আছি।|When you are not sure what you think.|B2
It's widely believed that…|এটা ব্যাপকভাবে বিশ্বাস করা হয় যে…|Talking about common opinions in IELTS.|B2
To be honest, I've never thought about it.|সত্যি বলতে, এ নিয়ে কখনো ভাবিনি।|Honest start to a hard question.|B1`,
'Time to think (IELTS)': `
That's an interesting question. Let me think.|এটা আকর্ষণীয় প্রশ্ন। একটু ভাবি।|To get a few seconds to think.|B1
Well, let me see…|আচ্ছা, দেখি…|A short natural pause.|A2
I've never really thought about that before, but…|আগে এ নিয়ে সেভাবে ভাবিনি, তবে…|When the question surprises you.|B1
That's a difficult question to answer.|এটার উত্তর দেওয়া কঠিন।|Before answering a hard Part 3 question.|B1
How can I put it?|কীভাবে বলি?|When you are looking for the right words.|B1
What I mean is…|আমি যা বোঝাতে চাইছি তা হলো…|To explain your idea again more clearly.|B1
Let me give you an example.|একটি উদাহরণ দিই।|To make your answer longer and clearer.|A2
As far as I know…|আমি যতটুকু জানি…|When you are not 100% sure.|B1
Off the top of my head…|এই মুহূর্তে মনে পড়ছে…|Giving a quick answer without preparing.|B2
Going back to what I said earlier…|আগে যা বলছিলাম সেখানে ফিরে যাই…|Linking ideas in a long answer.|B2`,
'Describing (IELTS Part 2)': `
I'd like to talk about my best friend.|আমি আমার সবচেয়ে কাছের বন্ধুর কথা বলতে চাই।|Starting your Part 2 talk.|A2
It all started when I was ten.|সব শুরু হয়েছিল যখন আমার বয়স দশ।|Beginning a story.|B1
What I like most about it is…|এর মধ্যে আমার সবচেয়ে ভালো লাগে…|Explaining why you like something.|B1
It's located in the north of the city.|এটি শহরের উত্তরে অবস্থিত।|Describing a place.|B1
It made a big difference to my life.|এটি আমার জীবনে বড় পরিবর্তন এনেছিল।|Explaining why something mattered.|B1
I'll never forget the day when…|সেই দিনটি কখনো ভুলব না যখন…|Telling a memorable story.|B1
Looking back, I think…|পেছন ফিরে তাকালে মনে হয়…|Reflecting at the end of your talk.|B2
That's why it means so much to me.|এই কারণেই এটা আমার কাছে এত গুরুত্বপূর্ণ।|Ending your Part 2 talk.|B1
It reminds me of my childhood.|এটা আমাকে আমার শৈশবের কথা মনে করিয়ে দেয়।|Adding feeling to a description.|B1
To sum up,…|সংক্ষেপে বলতে গেলে,…|Finishing your answer.|B1`
};
// PHRASES: [phrase, bangla, note, level, group]
const PHRASES = [];
for (const [g, txt] of Object.entries(PHRASE_SRC)) for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) PHRASES.push([p[0], p[1], p[2], p[3].trim(), g]); }

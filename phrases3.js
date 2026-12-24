// Kotha speaking phrases, year 1 part 3. phrase|Bangla|when to use it|level
const PHRASE3 = {
'Small talk': `
Lovely weather today, isn't it?|আজকের আবহাওয়া চমৎকার, তাই না?|Start a friendly chat.|A2
How was your weekend?|তোমার সপ্তাহান্ত কেমন কাটল?|Monday small talk.|A2
Have you been busy lately?|ইদানীং কি খুব ব্যস্ত ছিলে?|Show interest.|B1
What do you do for fun?|অবসরে কী করো?|Ask about hobbies.|A2
Have you seen any good films recently?|ইদানীং ভালো কোনো সিনেমা দেখেছ?|Find a common topic.|B1
How's work going?|কাজ কেমন চলছে?|Ask a colleague or friend.|A2
It's been a long day.|আজকের দিনটা লম্বা ছিল।|Share how you feel.|B1
I know what you mean.|তুমি কী বোঝাতে চাইছ বুঝি।|Show you agree or understand.|B1
Anyway, I'd better get going.|যাই হোক, এখন আমাকে যেতে হবে।|End a conversation.|B1
It was nice talking to you.|তোমার সাথে কথা বলে ভালো লাগল।|Say goodbye politely.|A2`,
'Showing interest': `
Really? Tell me more.|সত্যি? আরও বলো।|Encourage someone to continue.|A2
That sounds interesting!|শুনে আকর্ষণীয় মনে হচ্ছে!|Show interest.|A2
What happened next?|তারপর কী হলো?|Ask about a story.|A2
How did you feel about that?|সে ব্যাপারে তোমার কেমন লেগেছিল?|Ask about feelings.|B1
You must be really proud.|তুমি নিশ্চয়ই খুব গর্বিত।|React to good news.|B1
Oh no, I'm sorry to hear that.|ওহ, শুনে খারাপ লাগল।|React to bad news.|A2
No way! That's amazing.|অসম্ভব! দারুণ ব্যাপার।|Show surprise.|B1
I had no idea.|আমার কোনো ধারণাই ছিল না।|New information.|B1
Good for you!|তোমার জন্য খুশি হলাম!|Congratulate.|B1
That must have been difficult.|নিশ্চয়ই কঠিন ছিল।|Show empathy.|B1`,
'At the hotel': `
I have a reservation under the name Karim.|করিম নামে আমার বুকিং আছে।|Check in.|A2
What time is check-out?|চেক-আউট কখন?|Ask about times.|A2
Is breakfast included?|নাস্তা কি অন্তর্ভুক্ত?|Ask about the price.|A2
Could I have a room with a view?|ভালো দৃশ্যসহ একটা রুম পেতে পারি?|Make a request.|B1
The air conditioner isn't working.|এসি কাজ করছে না।|Report a problem.|A2
Could I have an extra towel, please?|একটা বাড়তি তোয়ালে পাওয়া যাবে?|Ask for something.|A2
Is there free Wi-Fi?|ফ্রি ওয়াই-ফাই আছে?|Ask about services.|A1
Could you call a taxi for me?|আমার জন্য একটা ট্যাক্সি ডেকে দেবেন?|Ask reception.|B1
Can I leave my luggage here?|আমার মালপত্র কি এখানে রাখতে পারি?|Before or after check-out.|B1
I'd like to extend my stay by one night.|আমি আরও এক রাত থাকতে চাই।|Change a booking.|B1`,
'On the phone': `
Hello, this is Nadia speaking.|হ্যালো, আমি নাদিয়া বলছি।|Introduce yourself on the phone.|A2
Could I speak to Mr Rahman, please?|জনাব রহমানের সাথে কথা বলতে পারি?|Ask for someone.|A2
Hold on a moment, please.|একটু ধরুন।|Ask someone to wait.|A2
Sorry, the line is bad.|দুঃখিত, লাইনটা খারাপ।|Bad connection.|B1
Could you call me back later?|পরে কি ফোন দিতে পারবেন?|You are busy.|B1
Can I leave a message?|একটা মেসেজ রেখে যেতে পারি?|The person is not there.|B1
I'm calling about the job advert.|আমি চাকরির বিজ্ঞাপনটি নিয়ে ফোন করছি।|Say why you are calling.|B1
Let me just write that down.|একটু লিখে নিই।|Take notes.|B1
Thanks for calling.|ফোন করার জন্য ধন্যবাদ।|End a call.|A2
I'll text you the details.|বিস্তারিত তোমাকে মেসেজ করে দেব।|Follow up.|A2`,
'In class and study': `
Could you explain that again, please?|আবার একটু বুঝিয়ে বলবেন?|In class.|A2
What does this word mean?|এই শব্দের মানে কী?|Ask about a word.|A1
How do you pronounce this?|এটা কীভাবে উচ্চারণ করে?|Ask about sound.|A2
When is the assignment due?|অ্যাসাইনমেন্ট কবে জমা দিতে হবে?|Ask about deadlines.|B1
Can we work in pairs?|আমরা কি জোড়ায় কাজ করতে পারি?|Ask about group work.|A2
I'm stuck on question five.|পাঁচ নম্বর প্রশ্নে আটকে গেছি।|Ask for help.|B1
Could you check my answer?|আমার উত্তরটা দেখে দেবেন?|Ask for feedback.|A2
I didn't quite catch that.|ঠিক ধরতে পারিনি।|You missed something.|B1
Let's revise together.|চলো একসাথে রিভিশন দিই।|Study with friends.|B1
I need to brush up on my grammar.|আমার গ্রামারটা একটু ঝালিয়ে নিতে হবে।|Talk about weak points.|B2`,
'Health and feelings': `
I'm not feeling very well.|আমার শরীরটা ভালো লাগছে না।|Say you feel ill.|A2
I think I'm coming down with a cold.|মনে হচ্ছে ঠান্ডা লাগছে।|Early signs of illness.|B2
I've been feeling stressed lately.|ইদানীং মানসিক চাপে আছি।|Talk about stress.|B1
I'm exhausted.|আমি একেবারে ক্লান্ত।|Very tired.|B1
I'm over the moon!|আমি খুশিতে আত্মহারা!|Very happy.|B2
I'm a bit down today.|আজ মনটা একটু খারাপ।|Feeling sad.|B1
It's getting on my nerves.|এটা আমাকে বিরক্ত করছে।|Something annoys you.|B2
I'm really looking forward to it.|আমি সত্যিই এর অপেক্ষায় আছি।|Excited about the future.|B1
I'm relieved it's over.|শেষ হয়েছে বলে হাঁফ ছেড়ে বাঁচলাম।|After something hard.|B1
Take care of yourself.|নিজের যত্ন নিও।|Wish someone well.|A2`,
'Giving advice': `
If I were you, I'd…|আমি তোমার জায়গায় থাকলে…|Give advice.|B1
You should definitely try it.|তোমার অবশ্যই চেষ্টা করা উচিত।|Strong advice.|A2
Have you thought about…?|তুমি কি … নিয়ে ভেবেছ?|Gentle advice.|B1
Why don't you ask your teacher?|তোমার শিক্ষককে জিজ্ঞেস করছ না কেন?|Suggest an action.|A2
It might be a good idea to…|… করা হয়তো ভালো হবে।|Polite advice.|B1
I wouldn't do that if I were you.|আমি তোমার জায়গায় থাকলে এটা করতাম না।|Warn someone.|B1
The best thing to do is…|সবচেয়ে ভালো হবে…|Clear advice.|B1
Make sure you…|নিশ্চিত করো যে তুমি…|Important point.|B1
Don't forget to…|… করতে ভুলো না।|Remind someone.|A2
It's worth a try.|চেষ্টা করে দেখা যায়।|Encourage someone.|B1`,
'Explaining reasons (IELTS)': `
The main reason is that…|প্রধান কারণ হলো…|Give your main reason.|B1
This is mainly because…|এটা মূলত এই কারণে যে…|Explain a cause.|B1
One reason for this is…|এর একটি কারণ হলো…|Add a reason.|B1
That's why I think…|সেজন্যই আমি মনে করি…|Link reason and opinion.|B1
Another thing is that…|আরেকটা ব্যাপার হলো…|Add a second point.|B1
For instance,…|যেমন,…|Give an example.|B1
Take my brother, for example.|যেমন ধরো আমার ভাইয়ের কথা।|Personal example.|B2
As a result,…|ফলে,…|Show a result.|B1
This leads to…|এর ফলে … হয়।|Show a chain of effects.|B2
That's largely due to…|এটা মূলত … এর কারণে।|Academic-sounding reason.|B2`,
'Buying tickets and travel': `
A single ticket to Chattogram, please.|চট্টগ্রামের একটা একমুখী টিকিট দিন।|At the counter.|A2
What time does the next train leave?|পরের ট্রেন কখন ছাড়বে?|Ask about times.|A2
Which platform is it?|কোন প্ল্যাটফর্ম?|At the station.|A2
Is this seat taken?|এই সিটে কি কেউ বসেছে?|On the bus or train.|A2
How long does the journey take?|যাত্রায় কত সময় লাগে?|Ask about time.|A2
Do I need to change trains?|ট্রেন কি বদলাতে হবে?|Ask about connections.|B1
My flight has been delayed.|আমার ফ্লাইট দেরি হচ্ছে।|Report a delay.|B1
Where is the baggage claim?|লাগেজ কোথায় পাব?|At the airport.|B1
I'd like a window seat, please.|জানালার পাশের সিট চাই।|Ask for a seat.|A2
Could you let me know when we get there?|পৌঁছালে আমাকে জানাবেন?|Ask the driver.|B1`,
'Talking about the past': `
When I was a child, I used to…|ছোটবেলায় আমি … করতাম।|Talk about old habits.|B1
I'll never forget…|আমি কখনো … ভুলব না।|A strong memory.|B1
It happened a few years ago.|কয়েক বছর আগের ঘটনা।|Set the time.|A2
Back then, things were different.|তখন সবকিছু আলাদা ছিল।|Compare past and now.|B1
I remember it as if it were yesterday.|মনে হয় যেন গতকালের ঘটনা।|Very clear memory.|B2
At that time, I was living in…|সেই সময় আমি … থাকতাম।|Background.|B1
It turned out that…|পরে দেখা গেল যে…|A surprise result.|B2
In the end,…|শেষ পর্যন্ত,…|Finish a story.|A2
Before I knew it,…|বুঝে ওঠার আগেই,…|Something happened fast.|B2
Those were the days.|সেই দিনগুলো ছিল দারুণ।|Nostalgia.|B2`,
'Polite requests at work': `
Could you send me the file, please?|ফাইলটা কি পাঠাতে পারবেন?|Ask a colleague.|A2
Would you mind looking at this?|এটা একটু দেখবেন?|Ask for a review.|B1
I was wondering if you could help me.|ভাবছিলাম আপনি যদি একটু সাহায্য করতেন।|Very polite request.|B2
Can we schedule a meeting?|আমরা কি একটা মিটিং ঠিক করতে পারি?|Arrange a meeting.|B1
I'll get back to you by Friday.|শুক্রবারের মধ্যে জানাব।|Promise a reply.|B1
Just a quick reminder about…|… বিষয়ে একটা ছোট্ট মনে করিয়ে দেওয়া।|Polite reminder.|B2
Sorry for the late reply.|দেরিতে উত্তর দেওয়ার জন্য দুঃখিত।|Start an email or message.|B1
Could we push the deadline back?|সময়সীমা কি একটু পেছানো যায়?|Ask for more time.|B2
Let me know if you have any questions.|কোনো প্রশ্ন থাকলে জানাবেন।|End an email.|B1
Thanks in advance.|আগাম ধন্যবাদ।|End a request.|B1`,
'Speculating (IELTS Part 3)': `
I'd imagine that…|আমার ধারণা…|Guess politely.|B2
It's hard to say, but perhaps…|বলা কঠিন, তবে হয়তো…|Not sure.|B2
I suppose it depends on…|মনে হয় এটা … এর উপর নির্ভর করে।|Balanced guess.|B1
There's a good chance that…|… হওয়ার ভালো সম্ভাবনা আছে।|Likely future.|B2
I can't imagine that…|আমি কল্পনা করতে পারি না যে…|Unlikely idea.|B2
In the future, we might see…|ভবিষ্যতে হয়তো আমরা … দেখব।|Predict.|B1
It's quite possible that…|এটা বেশ সম্ভব যে…|Possible idea.|B2
I'm not an expert, but…|আমি বিশেষজ্ঞ নই, তবে…|Before giving an idea.|B1
I'd say that's unlikely.|আমার মনে হয় সেটা অসম্ভাব্য।|Doubt.|B2
Who knows? Maybe…|কে জানে? হয়তো…|Open answer.|B1`,
'Celebrations and wishes': `
Happy birthday! Have a great day.|শুভ জন্মদিন! দিনটি দারুণ কাটুক।|Birthday wish.|A1
Congratulations on your new job!|নতুন চাকরির জন্য অভিনন্দন!|Congratulate.|A2
Eid Mubarak to you and your family.|তোমাকে ও তোমার পরিবারকে ঈদ মোবারক।|Eid wish.|A1
Best of luck in your exam!|পরীক্ষার জন্য শুভকামনা!|Wish luck.|A2
Get well soon.|তাড়াতাড়ি সুস্থ হয়ে ওঠো।|Someone is ill.|A2
I'm so happy for you.|তোমার জন্য খুব খুশি।|Share joy.|A2
Thanks for having me.|আমাকে আমন্ত্রণ জানানোর জন্য ধন্যবাদ।|After a party.|B1
Let's raise a glass to…|চলো … এর উদ্দেশে শুভেচ্ছা জানাই।|A toast (with any drink).|B2
You deserve it.|তুমি এর যোগ্য।|Praise.|B1
Wishing you all the best.|তোমার জন্য রইল সব শুভকামনা।|Card or message.|B1`,
'Asking about opinions': `
What do you think about…?|… নিয়ে তোমার কী মনে হয়?|Ask an opinion.|A2
How do you feel about…?|… নিয়ে তোমার অনুভূতি কী?|Ask about feelings.|B1
Do you agree that…?|তুমি কি একমত যে…?|Ask for agreement.|B1
What's your take on this?|এ ব্যাপারে তোমার মত কী?|Informal question.|B2
Would you say that…?|তুমি কি বলবে যে…?|Check an idea.|B2
Are you for or against…?|তুমি কি … এর পক্ষে না বিপক্ষে?|Ask for a side.|B1
Which do you prefer?|তুমি কোনটা পছন্দ করো?|Compare choices.|A2
Is it true that…?|এটা কি সত্য যে…?|Check a fact.|A2
In your experience,…?|তোমার অভিজ্ঞতায়,…?|Ask about experience.|B2
What makes you say that?|কেন এমন বলছ?|Ask for a reason.|B1`
};
for (const [g, txt] of Object.entries(PHRASE3)) for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) PHRASES.push([p[0], p[1], p[2], p[3].trim(), g]); }

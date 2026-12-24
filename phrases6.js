// Kotha speaking phrases, year 1 part 6. phrase|Bangla|when to use it|level
const PHRASE6 = {
'Inviting and accepting': `
Would you like to come to dinner on Friday?|শুক্রবার রাতের খাবারে আসবে?|Invite someone.|A2
I'd love to come.|আসতে খুব ভালো লাগবে।|Accept.|A2
Thanks for inviting me.|আমন্ত্রণের জন্য ধন্যবাদ।|Thank.|A2
I'm afraid I can't make it.|দুঃখিত, আসতে পারব না।|Decline.|B1
Can I bring anything?|কিছু নিয়ে আসব?|Offer help.|A2
What time should I come?|কখন আসব?|Ask time.|A1
Feel free to bring a friend.|চাইলে একজন বন্ধু নিয়ে এসো।|Extend invite.|B1
Let me know by Wednesday.|বুধবারের মধ্যে জানিও।|Ask for a reply.|B1
Maybe another time.|হয়তো অন্য কোনো সময়।|Decline softly.|A2
Count me in!|আমি আছি!|Join happily.|B2`,
'Talking about weather': `
It's boiling today!|আজ ভীষণ গরম!|Very hot.|B1
It looks like rain.|মনে হচ্ছে বৃষ্টি হবে।|Predict rain.|A2
It's pouring down.|মুষলধারে বৃষ্টি হচ্ছে।|Heavy rain.|B1
I can't stand the humidity.|এই আর্দ্রতা সহ্য করতে পারছি না।|Complain.|B1
The weather's been strange lately.|ইদানীং আবহাওয়া অদ্ভুত।|Small talk.|B1
It's nice and cool this morning.|আজ সকালটা বেশ ঠান্ডা আর সুন্দর।|Pleasant weather.|A2
There's a storm coming.|ঝড় আসছে।|Warning.|A2
I love the smell of rain.|বৃষ্টির গন্ধ আমার খুব ভালো লাগে।|Feeling.|B1
Winter is my favourite season.|শীতকাল আমার প্রিয় ঋতু।|Preference.|A2
Don't forget your umbrella.|ছাতা নিতে ভুলো না।|Advice.|A2`,
'Talking about plans for study': `
I'm planning to take IELTS in March.|মার্চে আইইএলটিএস দেওয়ার পরিকল্পনা করছি।|Exam plan.|B1
I need a 6.5 for my university.|আমার বিশ্ববিদ্যালয়ের জন্য ৬.৫ দরকার।|Score need.|B1
I'm applying for a scholarship.|আমি একটা বৃত্তির জন্য আবেদন করছি।|Scholarship.|B1
I want to study computer science.|আমি কম্পিউটার সায়েন্স পড়তে চাই।|Subject.|A2
I'm torn between two universities.|দুটি বিশ্ববিদ্যালয়ের মধ্যে দ্বিধায় আছি।|Hard choice.|B2
The deadline is coming up fast.|সময়সীমা দ্রুত এগিয়ে আসছে।|Deadline.|B1
I've been studying for three months.|তিন মাস ধরে পড়ছি।|Duration.|B1
My weakest skill is writing.|আমার সবচেয়ে দুর্বল দক্ষতা লেখা।|Weakness.|B1
I'm doing a practice test every week.|প্রতি সপ্তাহে একটা অনুশীলন পরীক্ষা দিচ্ছি।|Routine.|B1
Wish me luck!|আমার জন্য দোয়া কোরো!|Before an exam.|A2`,
'Talking about the news': `
Did you hear about…?|… এর কথা শুনেছ?|Start a news talk.|A2
I saw it on the news.|খবরে দেখেছি।|Source.|A2
According to the report,…|প্রতিবেদন অনুযায়ী,…|Cite a source.|B2
It's all over social media.|এটা সামাজিক মাধ্যমে ছড়িয়ে পড়েছে।|Viral news.|B1
I'm not sure if it's true.|সত্য কিনা নিশ্চিত নই।|Doubt.|B1
It's shocking, isn't it?|অবাক করার মতো, তাই না?|React.|B1
I try to check more than one source.|একাধিক সূত্র দেখার চেষ্টা করি।|Media habit.|B2
It affects everyone.|এটা সবাইকে প্রভাবিত করে।|Impact.|B1
I'd rather not talk about politics.|রাজনীতি নিয়ে কথা না বলাই ভালো।|Avoid a topic.|B1
Let's wait and see what happens.|দেখা যাক কী হয়।|Uncertain.|B1`,
'Describing a process': `
First of all,…|প্রথমত,…|Start steps.|A2
The next step is to…|পরবর্তী ধাপ হলো…|Next step.|B1
Once that's done,…|এটা হয়ে গেলে,…|Sequence.|B1
After a while,…|কিছুক্ষণ পরে,…|Time passes.|B1
At this stage,…|এই পর্যায়ে,…|Process (Task 1).|B2
It's then sent to…|এরপর এটা … পাঠানো হয়।|Passive process.|B2
Finally,…|শেষে,…|Last step.|A2
Make sure you don't…|খেয়াল রাখবেন যেন … না করেন।|Warning in steps.|B1
The whole process takes about an hour.|পুরো প্রক্রিয়ায় প্রায় এক ঘণ্টা লাগে।|Duration.|B1
It's easier than it sounds.|যতটা শোনায় তার চেয়ে সহজ।|Encourage.|B1`,
'Expressing preferences': `
I'd rather stay at home.|আমি বরং বাসায় থাকব।|Preference.|B1
I prefer tea to coffee.|কফির চেয়ে চা পছন্দ করি।|Compare.|A2
I'm not a big fan of…|আমি … এর বড় ভক্ত নই।|Dislike softly.|B1
I'm keen on…|আমি … এ আগ্রহী।|Like.|B1
Either is fine with me.|যেকোনোটাই আমার জন্য ঠিক।|No preference.|B1
It's not really my thing.|এটা আসলে আমার পছন্দের নয়।|Dislike.|B1
Given the choice, I'd…|বেছে নেওয়ার সুযোগ পেলে আমি…|IELTS answer.|B2
I can take it or leave it.|থাকলেও চলে, না থাকলেও চলে।|Neutral.|B2
Nothing beats…|… এর তুলনা হয় না।|Strong like.|B2
I've always preferred…|আমি সবসময় … পছন্দ করেছি।|Long-term preference.|B1`,
'Telling stories': `
You won't believe what happened.|কী হয়েছে বিশ্বাস করবে না।|Start a story.|B1
So there I was,…|তো আমি সেখানে,…|Set the scene.|B2
Suddenly,…|হঠাৎ,…|Sudden event.|A2
Out of nowhere,…|কোথা থেকে যেন,…|Surprise.|B2
To cut a long story short,…|সংক্ষেপে বলতে গেলে,…|Shorten a story.|B2
Luckily,…|সৌভাগ্যবশত,…|Good luck.|A2
Unfortunately,…|দুর্ভাগ্যবশত,…|Bad luck.|A2
In the end, everything was fine.|শেষে সব ঠিক হয়ে গেল।|Happy ending.|A2
I'll never do that again!|আর কখনো এটা করব না!|Lesson.|B1
It was a day to remember.|মনে রাখার মতো একটা দিন ছিল।|End a story.|B1`,
'Talking about technology problems': `
My laptop has frozen.|আমার ল্যাপটপ আটকে গেছে।|Computer problem.|B1
I forgot my password.|পাসওয়ার্ড ভুলে গেছি।|Login problem.|A2
The app keeps crashing.|অ্যাপটা বারবার বন্ধ হয়ে যাচ্ছে।|App problem.|B1
My screen is cracked.|আমার স্ক্রিন ফেটে গেছে।|Broken phone.|B1
Can you hear me now?|এখন শুনতে পাচ্ছ?|Video call.|A2
You're on mute.|তুমি মিউটে আছ।|Online meeting.|B1
I'll share my screen.|আমি আমার স্ক্রিন শেয়ার করছি।|Online meeting.|B1
The file is too big to send.|ফাইলটা পাঠানোর জন্য খুব বড়।|File problem.|B1
Did you back it up?|ব্যাকআপ রেখেছিলে?|Data safety.|B1
Have you tried turning it off and on again?|বন্ধ করে আবার চালু করে দেখেছ?|Classic advice.|B1`,
'Part 3: giving balanced views': `
There are arguments on both sides.|দুই দিকেই যুক্তি আছে।|Balanced start.|B2
Some people would say…, while others…|কেউ বলবে…, আবার অন্যরা…|Two views.|B2
It's a double-edged sword.|এটা দুধারী তলোয়ার।|Pros and cons.|B2
To some extent, I agree.|কিছুটা একমত।|Partial agreement.|B2
It's not black and white.|ব্যাপারটা সাদা-কালো নয়।|Complex.|B2
In some cases,…|কিছু ক্ষেত্রে,…|Limit.|B1
It varies from person to person.|মানুষভেদে ভিন্ন হয়।|Depends.|B1
The government has a role to play.|সরকারের ভূমিকা আছে।|Responsibility.|B2
In the long run,…|দীর্ঘমেয়াদে,…|Future effect.|B2
On balance, I think…|সব দিক বিবেচনায় মনে করি…|Final view.|B2`,
'Friendship': `
We've been friends since school.|আমরা স্কুল থেকে বন্ধু।|History.|A2
We hit it off straight away.|প্রথম দেখাতেই আমাদের মিল হয়ে যায়।|Quick friendship.|B2
She's always there for me.|সে সবসময় আমার পাশে থাকে।|Support.|B1
We've drifted apart.|আমরা দূরে সরে গেছি।|Lost touch.|B2
Let's keep in touch.|যোগাযোগ রাখি।|Stay connected.|A2
I haven't seen him for ages.|অনেকদিন ওকে দেখিনি।|Long time.|B1
We have a lot in common.|আমাদের অনেক মিল।|Similar.|B1
I can tell her anything.|ওকে সব বলতে পারি।|Trust.|B1
A friend in need is a friend indeed.|বিপদের বন্ধুই প্রকৃত বন্ধু।|Proverb.|B2
We catch up every weekend.|প্রতি সপ্তাহান্তে আমরা আড্ডা দিই।|Routine.|B1`
};
for (const [g, txt] of Object.entries(PHRASE6)) for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) PHRASES.push([p[0], p[1], p[2], p[3].trim(), g]); }

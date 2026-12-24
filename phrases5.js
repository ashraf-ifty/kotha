// Kotha speaking phrases, year 1 part 5. phrase|Bangla|when to use it|level
const PHRASE5 = {
'Asking for directions (more)': `
Excuse me, how do I get to the museum?|মাফ করবেন, জাদুঘরে কীভাবে যাব?|Ask the way.|A2
Is it within walking distance?|হেঁটে যাওয়া যায়?|Ask about distance.|B1
Go straight on until the traffic lights.|ট্রাফিক লাইট পর্যন্ত সোজা যান।|Give directions.|A2
Take the second turning on the left.|বাম দিকের দ্বিতীয় রাস্তায় ঢুকুন।|Give directions.|B1
You can't miss it.|আপনি ঠিকই খুঁজে পাবেন।|It's easy to find.|B1
It's just around the corner.|মোড় ঘুরলেই।|Very close.|A2
Could you show me on the map?|ম্যাপে দেখিয়ে দেবেন?|Ask for help.|A2
Am I going the right way?|আমি কি ঠিক পথে যাচ্ছি?|Check the way.|A2
I think I'm lost.|মনে হয় পথ হারিয়েছি।|You are lost.|A2
How long does it take on foot?|হেঁটে কত সময় লাগে?|Ask about time.|A2`,
'Food talk': `
I'm starving!|আমি খুব ক্ষুধার্ত!|Very hungry.|B1
This is absolutely delicious.|এটা অসাধারণ সুস্বাদু।|Praise food.|B1
I'm full, thank you.|পেট ভরে গেছে, ধন্যবাদ।|Refuse more food.|A2
I'm trying to eat healthily.|স্বাস্থ্যকর খাওয়ার চেষ্টা করছি।|Diet talk.|B1
Could you pass the salt, please?|লবণটা দেবেন?|At the table.|A2
What's in it?|এতে কী কী আছে?|Ask about ingredients.|A2
It's a bit too spicy for me.|আমার জন্য একটু বেশি ঝাল।|Food is too hot.|A2
My mouth is watering.|জিভে জল আসছে।|Food looks good.|B2
I have a sweet tooth.|আমি মিষ্টি খেতে ভালোবাসি।|Love sweets.|B2
Home-made food is the best.|ঘরের রান্নাই সেরা।|Opinion.|B1`,
'At work': `
I'm working from home today.|আজ বাসা থেকে কাজ করছি।|Work location.|A2
I'm snowed under with work.|কাজের চাপে ডুবে আছি।|Very busy.|B2
Let's touch base next week.|আগামী সপ্তাহে আবার কথা বলি।|Follow up.|B2
Could you give me an update?|একটা আপডেট দেবেন?|Ask for news.|B1
I'm running late for a meeting.|মিটিংয়ে দেরি হয়ে যাচ্ছে।|Late.|B1
I'll take care of it.|আমি দেখে নিচ্ছি।|Take responsibility.|B1
That's not my area, but I can ask.|এটা আমার বিষয় নয়, তবে জিজ্ঞেস করতে পারি।|Help anyway.|B1
I've got a lot on my plate.|আমার অনেক দায়িত্ব।|Busy.|B2
Let's call it a day.|আজকের মতো শেষ করি।|Stop work.|B2
Good job, everyone.|সবাই ভালো কাজ করেছেন।|Praise a team.|A2`,
'Describing objects (IELTS Part 2)': `
It's made of wood.|এটা কাঠের তৈরি।|Material.|A2
It's about the size of a book.|এটা মোটামুটি একটা বইয়ের সমান।|Size.|B1
It's quite old, but it still works.|বেশ পুরোনো, তবে এখনও কাজ করে।|Condition.|B1
I use it almost every day.|প্রায় প্রতিদিন ব্যবহার করি।|Frequency.|A2
It was given to me by my grandfather.|এটা আমাকে দাদা দিয়েছিলেন।|Origin.|B1
It has a lot of sentimental value.|এর অনেক আবেগগত মূল্য আছে।|Why it matters.|B2
It's nothing special to look at, but…|দেখতে বিশেষ কিছু নয়, তবে…|Modest description.|B2
It comes in handy when…|এটা কাজে লাগে যখন…|Useful.|B2
I wouldn't swap it for anything.|কোনো কিছুর বিনিময়ে এটা দেব না।|Very valuable.|B2
It reminds me of…|এটা আমাকে … মনে করিয়ে দেয়।|Memory.|B1`,
'Talking about change': `
Things have changed a lot.|অনেক কিছু বদলে গেছে।|General change.|A2
It used to be much quieter.|আগে অনেক শান্ত ছিল।|Past state.|B1
Nowadays, people tend to…|আজকাল মানুষ সাধারণত…|Present trend.|B1
Over the last decade,…|গত দশকে,…|Time period.|B2
There's been a big shift towards…|… এর দিকে বড় পরিবর্তন হয়েছে।|Trend.|B2
It's changed beyond recognition.|এটা চেনার অযোগ্য হয়ে গেছে।|Huge change.|C1
Some things never change.|কিছু জিনিস কখনো বদলায় না।|No change.|B1
It's getting better and better.|দিন দিন ভালো হচ্ছে।|Improving.|A2
It's not what it used to be.|আগের মতো আর নেই।|Worse than before.|B2
I think this trend will continue.|আমার মনে হয় এই ধারা চলবে।|Prediction.|B1`,
'Making suggestions': `
Let's grab a coffee.|চলো একটা কফি খাই।|Casual idea.|A2
How about meeting tomorrow?|কাল দেখা করলে কেমন হয়?|Suggest time.|A2
Maybe we could try…|হয়তো আমরা … চেষ্টা করতে পারি।|Soft suggestion.|B1
I suggest that we…|আমি প্রস্তাব করি যে আমরা…|Formal.|B1
What about asking someone?|কাউকে জিজ্ঞেস করলে কেমন হয়?|Idea.|A2
It might be worth checking first.|আগে একবার দেখে নেওয়া ভালো।|Careful idea.|B2
Shall we go?|যাবো?|Ready to leave.|A2
If you ask me, we should…|আমাকে জিজ্ঞেস করলে, আমাদের উচিত…|Opinion.|B1
One option would be to…|একটা উপায় হতে পারে…|Present choices.|B2
Why not give it a go?|একবার চেষ্টা করে দেখো না কেন?|Encourage.|B1`,
'Responding to news': `
That's great news!|দারুণ খবর!|Good news.|A2
I'm so sorry for your loss.|আপনার ক্ষতির জন্য আমি খুব দুঃখিত।|Someone died.|B1
What a shame!|কী আফসোস!|Bad luck.|B1
You're kidding!|মজা করছ!|Surprise.|B1
I can't believe it!|বিশ্বাস করতে পারছি না!|Shock.|A2
That's a relief.|যাক, স্বস্তি পেলাম।|Worry is over.|B1
Fingers crossed!|শুভকামনা রইল!|Hope for luck.|B1
Well done!|দারুণ করেছ!|Praise.|A2
That's tough. How are you coping?|কঠিন সময়। কীভাবে সামলাচ্ছ?|Support.|B2
Let me know if there's anything I can do.|কিছু করার থাকলে জানিও।|Offer help.|B1`,
'Talking about routines': `
I usually get up at six.|আমি সাধারণত ছয়টায় উঠি।|Daily routine.|A1
First, I have breakfast.|প্রথমে নাস্তা করি।|Order of events.|A1
After that, I go to work.|তারপর কাজে যাই।|Order.|A2
I hardly ever skip breakfast.|আমি প্রায় কখনোই নাস্তা বাদ দিই না।|Frequency.|B1
On weekdays I'm always rushing.|সপ্তাহের দিনগুলোতে সবসময় তাড়াহুড়ো।|Busy days.|B1
I try to go to bed before eleven.|এগারোটার আগে ঘুমাতে চেষ্টা করি।|Sleep habit.|A2
It depends on the day.|দিনের উপর নির্ভর করে।|Varies.|A2
I've got into the habit of…|আমার … করার অভ্যাস হয়েছে।|New habit.|B2
My weekends are more relaxed.|আমার সপ্তাহান্ত বেশি আরামের।|Weekend.|A2
I'm a morning person.|আমি সকালে বেশি সক্রিয়।|Personality.|B1`,
'Talking about your country': `
Bangladesh is known for its rivers.|বাংলাদেশ নদীর জন্য পরিচিত।|Introduce your country.|A2
People here are very hospitable.|এখানকার মানুষ খুব অতিথিপরায়ণ।|Describe people.|B1
The most popular sport is cricket.|সবচেয়ে জনপ্রিয় খেলা ক্রিকেট।|Sport.|A2
Rice and fish are our staple foods.|ভাত আর মাছ আমাদের প্রধান খাবার।|Food.|B1
The biggest festival is Eid.|সবচেয়ে বড় উৎসব ঈদ।|Festivals.|A2
Family is very important in our culture.|আমাদের সংস্কৃতিতে পরিবার খুব গুরুত্বপূর্ণ।|Values.|B1
Dhaka is one of the most crowded cities in the world.|ঢাকা বিশ্বের অন্যতম জনবহুল শহর।|Cities.|B1
The economy has grown a lot recently.|সম্প্রতি অর্থনীতি অনেক বেড়েছে।|Economy.|B1
Many young people want to study abroad.|অনেক তরুণ বিদেশে পড়তে চায়।|Youth.|B1
It's a beautiful country, especially in autumn.|এটা সুন্দর দেশ, বিশেষ করে শরতে।|Opinion.|B1`,
'Linking ideas when speaking': `
And another thing,…|আর একটা বিষয়,…|Add a point.|B1
Not only that, but…|শুধু তাই নয়,…|Add a stronger point.|B1
Apart from that,…|এছাড়া,…|Add something else.|B1
Having said that,…|তবে এটা বলার পরও,…|Contrast.|B2
Even so,…|তবুও,…|Contrast.|B2
That's why…|সেজন্যই…|Result.|A2
Which means that…|যার মানে…|Explain result.|B1
As I said before,…|যেমন আগে বললাম,…|Refer back.|B1
Speaking of…,|… এর কথা বলতে গেলে,…|Change topic smoothly.|B2
Anyway, going back to the question,…|যাই হোক, প্রশ্নে ফিরে আসি,…|Return to the topic.|B2`
};
for (const [g, txt] of Object.entries(PHRASE5)) for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) PHRASES.push([p[0], p[1], p[2], p[3].trim(), g]); }

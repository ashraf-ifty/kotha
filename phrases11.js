// Kotha speaking phrases, year 1 part 11. phrase|Bangla|when to use it|level
const PHRASE11 = {
'Apologising 2': `
I owe you an apology.|তোমার কাছে আমার ক্ষমা চাওয়া উচিত।|Formal apology.|B2
It won't happen again.|আর এমন হবে না।|Promise.|B1
I didn't mean to upset you.|তোমাকে কষ্ট দিতে চাইনি।|Hurt feelings.|B1
That was my fault.|এটা আমার দোষ ছিল।|Accept blame.|A2
Please accept my apologies.|দয়া করে আমার ক্ষমা গ্রহণ করুন।|Formal.|B2
No hard feelings?|মনে কিছু রাখোনি তো?|Make peace.|B2
Don't worry about it.|এ নিয়ে চিন্তা কোরো না।|Accept apology.|A2
It's not a big deal.|এটা বড় কোনো ব্যাপার না।|Accept apology.|B1`,
'Thanking 2': `
I really appreciate it.|সত্যিই কৃতজ্ঞ।|Thanks.|B1
You've been a great help.|তুমি অনেক সাহায্য করেছ।|Thanks.|B1
I don't know how to thank you.|কীভাবে ধন্যবাদ দেব জানি না।|Big thanks.|B1
That's so kind of you.|তুমি খুব দয়ালু।|Kindness.|A2
I owe you one.|তোমার কাছে ঋণী রইলাম।|Informal.|B2
It's my pleasure.|আমার আনন্দ।|Reply to thanks.|A2
Anytime!|যখন খুশি!|Reply to thanks.|B1
Thanks a million!|অনেক অনেক ধন্যবাদ!|Informal.|B1`,
'Part 1: daily routine': `
I'm a morning person.|আমি সকালে চনমনে থাকি।|Personality.|B1
I'm more of a night owl.|আমি বরং রাতজাগা মানুষ।|Personality.|B2
My day starts at around six.|আমার দিন প্রায় ছয়টায় শুরু হয়।|Start.|A2
I have breakfast on the go.|তাড়াহুড়ো করে নাস্তা করি।|Busy morning.|B2
The commute takes about an hour.|যাতায়াতে প্রায় এক ঘণ্টা লাগে।|Commute.|B1
I try to stick to a routine.|রুটিন মেনে চলার চেষ্টা করি।|Routine.|B1
Weekends are completely different.|সপ্তাহান্ত একেবারে আলাদা।|Contrast.|B1
I usually wind down by watching TV.|সাধারণত টিভি দেখে বিশ্রাম নিই।|Evening.|B2`,
'Part 1: likes and dislikes': `
I'm really into…|আমি … খুব পছন্দ করি।|Like.|B1
I'm crazy about…|আমি … এর পাগল।|Strong like.|B1
I can't get enough of…|… যত পাই তত চাই।|Strong like.|B2
I'm not really into…|… তেমন পছন্দ করি না।|Dislike.|B1
I can't stand…|… সহ্য করতে পারি না।|Strong dislike.|B1
It's not my cup of tea.|এটা আমার পছন্দের বিষয় নয়।|Idiom dislike.|B2
I've gone off…|… এর প্রতি আগ্রহ হারিয়েছি।|Changed taste.|C1
It grew on me.|ধীরে ধীরে ভালো লাগতে শুরু করে।|Changed taste.|B2`,
'Comparing things': `
It's much better than before.|আগের চেয়ে অনেক ভালো।|Compare.|A2
It's not as good as I expected.|যতটা আশা করেছিলাম ততটা ভালো না।|Compare.|B1
They're quite similar.|এগুলো বেশ একই রকম।|Similar.|B1
There's a big difference between…|… এর মধ্যে বড় পার্থক্য আছে।|Contrast.|B1
Compared to my city, it's quieter.|আমার শহরের তুলনায় এটা শান্ত।|Compare.|B1
It's by far the best.|এটাই সবচেয়ে সেরা।|Superlative.|B2
The more you practise, the better you get.|যত অনুশীলন, তত উন্নতি।|Double comparative.|B2
Neither is better than the other.|কোনোটাই অন্যটার চেয়ে ভালো নয়।|Equal.|B2`,
'Talking about the future': `
I'm going to study abroad.|আমি বিদেশে পড়তে যাব।|Plan.|A2
I'm hoping to get a scholarship.|বৃত্তি পাওয়ার আশা করছি।|Hope.|B1
I'll probably stay in Dhaka.|সম্ভবত ঢাকায় থাকব।|Probability.|B1
I might change my job.|হয়তো চাকরি বদলাব।|Possibility.|B1
By this time next year, I'll have finished.|আগামী বছর এই সময়ে শেষ করে ফেলব।|Future perfect.|B2
I'd like to settle down one day.|একদিন থিতু হতে চাই।|Long-term.|B2
Who knows what the future holds?|কে জানে ভবিষ্যতে কী আছে?|Uncertain.|B2
I'm keeping my options open.|সব পথ খোলা রাখছি।|Flexible.|B2`,
'Describing a photo or graph': `
In this picture, I can see…|এই ছবিতে দেখতে পাচ্ছি…|Describe photo.|A2
In the background, there's…|পেছনে আছে…|Position.|B1
In the foreground,…|সামনের দিকে,…|Position.|B2
It looks like a market.|দেখে বাজারের মতো মনে হচ্ছে।|Guess.|B1
The graph shows a steady rise.|গ্রাফে ধারাবাহিক বৃদ্ধি দেখা যাচ্ছে।|Task 1.|B2
Sales peaked in July.|জুলাইয়ে বিক্রি সর্বোচ্চ ছিল।|Task 1.|B2
The figure dropped sharply.|সংখ্যাটা হঠাৎ কমে যায়।|Task 1.|B2
Overall, there was an upward trend.|সামগ্রিকভাবে ঊর্ধ্বমুখী প্রবণতা ছিল।|Task 1 overview.|B2`,
'Checking you understand': `
Do you mean…?|তুমি কি … বোঝাচ্ছ?|Check meaning.|B1
So, what you're saying is…|তাহলে তুমি বলছ যে…|Summarise.|B2
Have I got that right?|ঠিক বুঝেছি?|Confirm.|B1
Sorry, I didn't catch that.|দুঃখিত, শুনতে পাইনি।|Didn't hear.|B1
Could you say that again more slowly?|আরেকবার ধীরে বলবেন?|Slow down.|A2
What do you mean by…?|… বলতে কী বোঝাচ্ছ?|Clarify.|B1
Does that make sense?|বোঝা গেল?|Check listener.|B1
Let me make sure I understand.|নিশ্চিত হই যে আমি বুঝেছি।|Confirm.|B2`,
'Weddings and celebrations': `
Congratulations on your wedding!|বিয়ের জন্য অভিনন্দন!|Wedding.|A2
Wishing you a lifetime of happiness.|সারাজীবন সুখী থাকো।|Wedding wish.|B1
Happy birthday! Many happy returns.|শুভ জন্মদিন! দিনটা বারবার ফিরে আসুক।|Birthday.|B1
Eid Mubarak to you and your family!|তোমাকে আর তোমার পরিবারকে ঈদ মোবারক!|Eid.|A2
Shubho Noboborsho!|শুভ নববর্ষ!|Bangla New Year.|A1
Well done on your new job!|নতুন চাকরির জন্য অভিনন্দন!|Achievement.|A2
Let's celebrate!|চলো উদযাপন করি!|Celebrate.|A2
You deserve it.|তুমি এর যোগ্য।|Praise.|B1`
};
for (const [g, txt] of Object.entries(PHRASE11)) for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) PHRASES.push([p[0], p[1], p[2], p[3].trim(), g]); }

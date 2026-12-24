// Kotha speaking phrases, year 1 part 12. phrase|Bangla|when to use it|level
const PHRASE12 = {
'Part 3: crime and safety': `
Crime is often linked to poverty.|অপরাধ প্রায়ই দারিদ্র্যের সাথে যুক্ত।|Cause.|B2
Prison alone doesn't solve the problem.|শুধু কারাগার সমস্যার সমাধান করে না।|Opinion.|B2
Young offenders deserve a second chance.|তরুণ অপরাধীরা দ্বিতীয় সুযোগ পাওয়ার যোগ্য।|Opinion.|B2
Better street lighting makes people feel safer.|ভালো রাস্তার আলো মানুষকে নিরাপদ বোধ করায়।|Solution.|B2
Online scams are on the rise.|অনলাইন প্রতারণা বাড়ছে।|Trend.|B2
People should be careful with personal data.|ব্যক্তিগত তথ্যের ব্যাপারে সতর্ক থাকা উচিত।|Advice.|B2
The police need more resources.|পুলিশের আরও সম্পদ দরকার।|Policy.|B2
Education is the best way to prevent crime.|শিক্ষাই অপরাধ প্রতিরোধের সেরা উপায়।|Solution.|B2`,
'Part 3: health': `
People are more health-conscious now.|মানুষ এখন বেশি স্বাস্থ্যসচেতন।|Trend.|B2
Fast food is cheap and convenient.|ফাস্ট ফুড সস্তা ও সহজলভ্য।|Reason.|B2
Hospitals in cities are overcrowded.|শহরের হাসপাতালগুলোতে ভিড় বেশি।|Problem.|B2
Mental health is finally being discussed.|অবশেষে মানসিক স্বাস্থ্য নিয়ে আলোচনা হচ্ছে।|Change.|B2
Schools should teach children about nutrition.|স্কুলে পুষ্টি নিয়ে শেখানো উচিত।|Suggestion.|B2
Exercise doesn't have to be expensive.|ব্যায়াম ব্যয়বহুল হতে হবে এমন নয়।|Opinion.|B2
People are living longer than ever.|মানুষ আগের চেয়ে বেশি দিন বাঁচছে।|Trend.|B2
Health care should be affordable for all.|স্বাস্থ্যসেবা সবার সামর্থ্যের মধ্যে থাকা উচিত।|Fairness.|B2`,
'Part 3: shopping and consumerism': `
People buy things they don't really need.|মানুষ প্রয়োজন ছাড়াই জিনিস কেনে।|Criticism.|B2
Online shopping is killing small shops.|অনলাইন কেনাকাটা ছোট দোকানগুলোকে শেষ করে দিচ্ছে।|Concern.|B2
Bargaining is part of our culture.|দরদাম আমাদের সংস্কৃতির অংশ।|Culture.|B2
Brands matter a lot to teenagers.|কিশোরদের কাছে ব্র্যান্ড অনেক গুরুত্বপূর্ণ।|Trend.|B2
Buying local helps the economy.|স্থানীয় পণ্য কেনা অর্থনীতিকে সাহায্য করে।|Opinion.|B2
Shopping malls have become social places.|শপিং মল সামাজিক মিলনস্থল হয়ে উঠেছে।|Change.|B2
Credit cards make it easy to overspend.|ক্রেডিট কার্ড বেশি খরচ করা সহজ করে।|Risk.|B2
Quality is more important than price.|দামের চেয়ে মান বেশি গুরুত্বপূর্ণ।|Opinion.|B1`,
'Asking for help': `
Could you give me a hand?|একটু সাহায্য করবে?|Ask help.|B1
Would you mind helping me with this?|এটায় একটু সাহায্য করতে আপত্তি আছে?|Polite ask.|B1
I'm stuck. Can you help?|আটকে গেছি। সাহায্য করবে?|Problem.|B1
Do you have a minute?|এক মিনিট সময় হবে?|Start ask.|A2
I hate to ask, but…|জিজ্ঞেস করতে খারাপ লাগছে, তবে…|Polite ask.|B2
Sure, what do you need?|অবশ্যই, কী লাগবে?|Offer.|A2
I'd be happy to help.|সাহায্য করতে পারলে খুশি হব।|Offer.|B1
Sorry, I'm a bit busy right now.|দুঃখিত, এখন একটু ব্যস্ত।|Decline.|A2`,
'Writing and speaking linkers': `
In addition,…|এছাড়াও,…|Add a point.|B1
Moreover,…|তদুপরি,…|Add a point.|B2
As a result,…|ফলে,…|Result.|B1
For this reason,…|এই কারণে,…|Reason.|B1
Despite this,…|তা সত্ত্বেও,…|Contrast.|B2
In contrast,…|বিপরীতে,…|Contrast.|B2
Similarly,…|একইভাবে,…|Similar.|B2
To illustrate,…|দৃষ্টান্ত দিতে গেলে,…|Example.|B2
In conclusion,…|উপসংহারে,…|End essay.|B1
All in all,…|সব মিলিয়ে,…|Sum up.|B2`,
'Showing interest': `
That sounds interesting!|শুনে আগ্রহজনক মনে হচ্ছে!|Interest.|A2
Tell me more.|আরও বলো।|Ask more.|A2
What happened next?|তারপর কী হলো?|Story.|A2
How did you feel about that?|তখন তোমার কেমন লাগছিল?|Feelings.|B1
Oh, I see.|ও, বুঝেছি।|Listening.|A2
That makes sense.|এটা যুক্তিসঙ্গত।|Agree.|B1
I've always wanted to try that.|এটা সবসময় চেষ্টা করতে চেয়েছি।|Interest.|B1
How interesting!|কী মজার!|Interest.|A2`,
'Cause and effect': `
This is mainly due to…|এটা মূলত … এর কারণে।|Cause.|B2
One reason for this is…|এর একটা কারণ হলো…|Cause.|B1
This leads to…|এর ফলে … হয়।|Effect.|B1
As a consequence,…|পরিণামে,…|Effect.|B2
This has a knock-on effect on…|এর ধারাবাহিক প্রভাব পড়ে … এর ওপর।|Chain effect.|C1
It's partly because…|আংশিকভাবে এর কারণ…|Partial cause.|B2
That's why…|এজন্যই…|Result.|A2
It boils down to…|আসল কথা হলো…|Main cause.|C1`,
'Talking about change': `
Things have changed a lot since I was a child.|ছোটবেলার পর থেকে অনেক কিছু বদলেছে।|Change.|B1
It used to be much quieter here.|এখানে আগে অনেক শান্ত ছিল।|Past.|B1
Nowadays, almost everyone has a smartphone.|আজকাল প্রায় সবার স্মার্টফোন আছে।|Now.|B1
The biggest change has been…|সবচেয়ে বড় পরিবর্তন হলো…|Main change.|B2
Some changes are for the better.|কিছু পরিবর্তন ভালোর জন্য।|Positive.|B2
I miss the old days sometimes.|মাঝে মাঝে পুরোনো দিনের কথা মনে পড়ে।|Nostalgia.|B1
Change is inevitable.|পরিবর্তন অনিবার্য।|Opinion.|B2
It's hard to keep up with all the changes.|সব পরিবর্তনের সাথে তাল মেলানো কঠিন।|Difficulty.|B2`,
'Ending a conversation': `
Anyway, I should get going.|যাই হোক, আমার যাওয়া উচিত।|Leave.|B1
It was great to catch up.|কথা বলে খুব ভালো লাগল।|Goodbye.|B1
Let's do this again soon.|আবার শীঘ্রই এমন করি।|Future meet.|B1
Say hi to your family for me.|তোমার পরিবারকে আমার সালাম দিও।|Goodbye.|B1
I'll see you around.|দেখা হবে।|Informal goodbye.|B1
Take it easy!|ভালো থেকো!|Informal goodbye.|B1
Keep me posted.|আমাকে জানিয়ো।|Ask for updates.|B2
Have a safe trip!|নিরাপদে যেও!|Travel goodbye.|A2`
};
for (const [g, txt] of Object.entries(PHRASE12)) for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) PHRASES.push([p[0], p[1], p[2], p[3].trim(), g]); }

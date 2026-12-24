// Kotha speaking phrases, year 1 part 8. phrase|Bangla|when to use it|level
const PHRASE8 = {
'At the post office and courier': `
I'd like to send this parcel to London.|এই পার্সেলটা লন্ডনে পাঠাতে চাই।|Send a parcel.|A2
How long will it take to arrive?|পৌঁছাতে কতদিন লাগবে?|Delivery time.|A2
Can I track it online?|অনলাইনে ট্র্যাক করতে পারব?|Tracking.|B1
It's fragile, so please be careful.|এটা ভঙ্গুর, তাই সাবধানে রাখবেন।|Fragile item.|B1
My parcel hasn't arrived yet.|আমার পার্সেল এখনও আসেনি।|Missing parcel.|B1
Do I need to fill in a customs form?|কাস্টমস ফর্ম পূরণ করতে হবে?|International post.|B2`,
'Hotel': `
I have a reservation under the name…|… নামে আমার বুকিং আছে।|Check in.|B1
What time is check-out?|চেক আউট কখন?|Check-out time.|A2
Is breakfast included?|নাস্তা কি এর মধ্যে আছে?|Breakfast.|A2
Could I have a room with a view?|দৃশ্যসহ একটা রুম পেতে পারি?|Room request.|B1
The air conditioner isn't working.|এসিটা কাজ করছে না।|Room problem.|B1
Could I have some extra towels?|আরও কয়েকটা তোয়ালে পাওয়া যাবে?|Request.|A2
Can you call a taxi for me?|আমার জন্য একটা ট্যাক্সি ডেকে দেবেন?|Ask reception.|A2
Can I leave my luggage here?|আমার মালপত্র এখানে রাখতে পারি?|Luggage.|B1`,
'Asking for directions 2': `
Excuse me, is this the way to the station?|মাফ করবেন, স্টেশনে যাওয়ার পথ কি এটা?|Check direction.|A2
Go straight ahead and turn left.|সোজা গিয়ে বাঁয়ে ঘুরুন।|Give directions.|A1
It's just around the corner.|মোড়ের ঠিক পাশেই।|Very near.|B1
You can't miss it.|ভুল করার উপায় নেই।|Easy to find.|B1
It's about a ten-minute walk.|হেঁটে প্রায় দশ মিনিট।|Distance.|A2
Take the second turning on the right.|ডানে দ্বিতীয় মোড় নিন।|Directions.|B1
Is it far from here?|এখান থেকে কি দূরে?|Distance.|A1
I think I'm lost.|মনে হয় আমি পথ হারিয়েছি।|Lost.|A2`,
'Talking about food': `
I'm starving!|খুব খিদে পেয়েছে!|Very hungry.|B1
This is delicious.|এটা খুবই সুস্বাদু।|Praise food.|A2
It's a bit too spicy for me.|আমার জন্য একটু বেশি ঝাল।|Spicy.|A2
I'm a vegetarian.|আমি নিরামিষাশী।|Diet.|A2
I'm allergic to nuts.|বাদামে আমার অ্যালার্জি।|Allergy.|B1
Could I have the bill, please?|বিলটা দেবেন?|Restaurant.|A2
What do you recommend?|আপনি কী সুপারিশ করবেন?|Ask the waiter.|B1
My mouth is watering.|জিভে পানি এসে গেছে।|Food looks good.|B2
I couldn't eat another bite.|আর এক কামড়ও খেতে পারব না।|Full.|B2
Home-cooked food is the best.|ঘরের রান্নাই সেরা।|Opinion.|B1`,
'Part 1: hometown': `
I come from a small town in the north.|উত্তরের একটা ছোট শহর থেকে এসেছি।|Hometown.|B1
I've lived there all my life.|সারাজীবন সেখানেই থেকেছি।|Duration.|B1
It's known for its sweets.|এটা মিষ্টির জন্য পরিচিত।|Famous for.|B1
It's changed a lot in recent years.|সাম্প্রতিক বছরগুলোতে অনেক বদলেছে।|Change.|B2
There isn't much to do for young people.|তরুণদের জন্য তেমন কিছু করার নেই।|Downside.|B1
It's a great place to raise a family.|পরিবার নিয়ে থাকার জন্য দারুণ জায়গা।|Upside.|B2
I'd like to see more parks there.|সেখানে আরও পার্ক দেখতে চাই।|Improvement.|B1
The people there are very warm.|সেখানকার মানুষ খুব আন্তরিক।|People.|B1`,
'Part 1: work or study': `
I'm a full-time student.|আমি পূর্ণকালীন শিক্ষার্থী।|Status.|A2
I'm majoring in economics.|আমি অর্থনীতিতে পড়ছি।|Subject.|B1
I'm in my final year.|আমি শেষ বর্ষে আছি।|Year.|B1
I chose it because…|আমি এটা বেছেছি কারণ…|Reason.|B1
I work for a software company.|আমি একটা সফটওয়্যার কোম্পানিতে কাজ করি।|Job.|A2
I'm in charge of…|আমি … এর দায়িত্বে আছি।|Responsibility.|B2
The best part of my job is…|আমার চাকরির সেরা দিক হলো…|Like.|B1
The hours can be long.|কাজের সময় কখনো দীর্ঘ হয়।|Downside.|B1`,
'Part 3: technology and society': `
Technology has made our lives easier in many ways.|প্রযুক্তি অনেকভাবে জীবন সহজ করেছে।|Positive.|B2
On the downside, people are less active.|অন্যদিকে, মানুষ কম সক্রিয়।|Negative.|B2
Older people may find it hard to adapt.|বয়স্কদের মানিয়ে নিতে কষ্ট হতে পারে।|Groups.|B2
It depends on how we use it.|এটা নির্ভর করে আমরা কীভাবে ব্যবহার করি।|Balanced.|B2
I can see both sides.|দুই দিকই বুঝতে পারি।|Balanced.|B2
There's no going back.|আর পেছনে ফেরার উপায় নেই।|Future.|B2
It will probably replace many jobs.|সম্ভবত অনেক চাকরি দখল করবে।|Prediction.|B2
Governments need to keep up with these changes.|সরকারকে এই পরিবর্তনের সাথে তাল মেলাতে হবে।|Policy.|C1`,
'Phone calls 2': `
Hi, it's Rafi here.|হ্যালো, আমি রাফি বলছি।|Introduce on phone.|A2
Is this a good time to talk?|এখন কথা বলার সময় আছে?|Polite check.|B1
Sorry, you're breaking up.|দুঃখিত, তোমার কথা কেটে কেটে যাচ্ছে।|Bad line.|B1
Could you speak up a bit?|একটু জোরে বলবে?|Can't hear.|B1
I'll text you the details.|বিস্তারিত মেসেজ করে দিচ্ছি।|Follow-up.|A2
Sorry, I missed your call.|দুঃখিত, তোমার কল ধরতে পারিনি।|Missed call.|A2
I'll let you go now.|এখন রাখছি।|End a call.|B2
Talk to you soon.|শীঘ্রই কথা হবে।|Goodbye.|A2`,
'Agreeing and disagreeing 2': `
I couldn't agree more.|একদম একমত।|Strong agree.|B2
That's exactly what I think.|আমিও ঠিক এটাই ভাবি।|Agree.|B1
You've got a point.|তোমার কথায় যুক্তি আছে।|Partly agree.|B1
I see what you mean, but…|তোমার কথা বুঝলাম, তবে…|Polite disagree.|B1
I'm not so sure about that.|এ ব্যাপারে আমি অতটা নিশ্চিত নই।|Doubt.|B1
I take your point, however…|তোমার যুক্তি মানছি, তবে…|Formal disagree.|B2
That's not always the case.|সবসময় তেমন হয় না।|Disagree.|B2
I beg to differ.|আমি ভিন্নমত পোষণ করি।|Formal disagree.|C1`,
'Time and plans': `
I'm running late.|আমার দেরি হচ্ছে।|Late.|B1
I'll be there in five minutes.|পাঁচ মিনিটে আসছি।|Arrival.|A2
Something came up.|হঠাৎ একটা কাজ পড়ে গেছে।|Cancel.|B1
Can we reschedule?|সময়টা বদলাতে পারি?|Change plans.|B1
Let's play it by ear.|পরিস্থিতি দেখে ঠিক করা যাবে।|Flexible plan.|B2
I'm free on Saturday afternoon.|শনিবার বিকেলে আমি ফাঁকা।|Availability.|A2
I've got a lot on my plate.|আমার হাতে অনেক কাজ।|Busy.|B2
Better late than never.|না হওয়ার চেয়ে দেরিতে হওয়া ভালো।|Proverb.|B1`
};
for (const [g, txt] of Object.entries(PHRASE8)) for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) PHRASES.push([p[0], p[1], p[2], p[3].trim(), g]); }

// Kotha speaking phrases, year 1 part 2. phrase|Bangla|when to use it|level
const PHRASE2 = {
'At the doctor': `
I've had a sore throat for three days.|তিন দিন ধরে আমার গলা ব্যথা।|Say how long you have had a problem.|A2
It hurts when I swallow.|ঢোক গিলতে গেলে ব্যথা লাগে।|Describe when the pain happens.|A2
I feel dizzy when I stand up.|দাঁড়ালে মাথা ঘোরে।|Describe a symptom.|B1
Do I need to take this with food?|এটা কি খাবারের সাথে খেতে হবে?|Ask about medicine.|B1
How often should I take it?|কতবার খেতে হবে?|Ask about the dose.|A2
Is it anything serious?|এটা কি গুরুতর কিছু?|Ask the doctor to reassure you.|B1
I'm allergic to penicillin.|আমার পেনিসিলিনে এলার্জি আছে।|Tell the doctor important information.|B1
Could you write that down for me?|আমার জন্য কি লিখে দিতে পারবেন?|Ask for written instructions.|B1
I'd like to make an appointment.|আমি একটি অ্যাপয়েন্টমেন্ট নিতে চাই।|Book a visit.|A2
When should I come back for a check-up?|আবার কবে দেখাতে আসব?|Ask about the follow-up.|B1`,
'At the bank and offices': `
I'd like to open an account.|আমি একটি অ্যাকাউন্ট খুলতে চাই।|At the bank counter.|A2
What documents do I need to bring?|কী কী কাগজপত্র আনতে হবে?|Ask about requirements.|B1
How long will it take to process?|প্রক্রিয়া করতে কত সময় লাগবে?|Ask about time.|B1
Is there a fee for this service?|এই সেবার জন্য কি কোনো ফি আছে?|Ask about cost.|B1
I think there's a mistake on my statement.|আমার স্টেটমেন্টে মনে হয় একটা ভুল আছে।|Report a problem politely.|B1
Could you tell me which counter to go to?|কোন কাউন্টারে যেতে হবে বলবেন?|Ask for directions inside an office.|B1
I've filled in the form. What's next?|ফর্ম পূরণ করেছি। এরপর কী?|Move the process forward.|A2
Can I do this online instead?|এটা কি অনলাইনে করা যায়?|Ask for an easier way.|B1
I'm afraid I've lost my card.|দুঃখিত, আমি আমার কার্ড হারিয়ে ফেলেছি।|Report a lost card.|B1
Would you mind checking that again?|আরেকবার একটু দেখবেন?|Politely ask someone to check.|B2`,
'Restaurants and cafés': `
Could we have a table for two, please?|দুজনের জন্য একটা টেবিল পাওয়া যাবে?|When you arrive.|A2
Could I see the menu, please?|মেনুটা দেখতে পারি?|Ask for the menu.|A1
What would you recommend?|আপনি কী খেতে বলবেন?|Ask the waiter for advice.|A2
I'll have the chicken curry, please.|আমি চিকেন কারি নেব।|Order food.|A1
Is this dish very spicy?|এই খাবারটা কি খুব ঝাল?|Ask about the food.|A2
Could I have it without onions?|পেঁয়াজ ছাড়া দেওয়া যাবে?|Ask for a change.|B1
Excuse me, this isn't what I ordered.|মাফ করবেন, আমি এটা অর্ডার করিনি।|Politely complain.|B1
Could we have the bill, please?|বিলটা দেবেন?|At the end of the meal.|A2
Can we split the bill?|বিল কি ভাগ করে দেওয়া যাবে?|Each person pays their part.|B1
It was delicious, thank you.|খুব সুস্বাদু ছিল, ধন্যবাদ।|Thank the staff.|A1`,
'Making plans': `
Are you free this weekend?|এই সপ্তাহান্তে কি তুমি ফ্রি?|Start making plans.|A2
How about going to the cinema?|সিনেমায় গেলে কেমন হয়?|Suggest an idea.|A2
Why don't we meet at six?|ছয়টায় দেখা করলে কেমন হয়?|Suggest a time.|A2
That sounds great!|দারুণ শোনাচ্ছে!|Accept happily.|A1
I'd love to, but I'm busy that day.|খুব ইচ্ছে, কিন্তু সেদিন আমি ব্যস্ত।|Refuse politely.|B1
Can we make it another day?|অন্য কোনো দিন করা যায়?|Suggest a new day.|B1
Let me check and get back to you.|দেখে তোমাকে জানাচ্ছি।|You are not sure yet.|B1
Something has come up. Can we reschedule?|একটা কাজ পড়ে গেছে। সময় বদলানো যায়?|Change a plan.|B2
Shall I book the tickets?|আমি কি টিকিট বুক করব?|Offer to help.|A2
See you there!|ওখানে দেখা হবে!|End the plan.|A1`,
'Agreeing and disagreeing': `
I completely agree with you.|আমি পুরোপুরি একমত।|Strong agreement.|A2
That's a good point.|ভালো কথা বলেছেন।|Agree with an idea.|B1
I see what you mean, but…|আপনি কী বোঝাচ্ছেন বুঝতে পারছি, কিন্তু…|Polite disagreement.|B1
I'm not so sure about that.|এ ব্যাপারে আমি অতটা নিশ্চিত নই।|Soft disagreement.|B1
I'm afraid I disagree.|দুঃখিত, আমি একমত নই।|Polite but clear.|B1
You may be right, but have you considered…?|আপনি হয়তো ঠিক, কিন্তু কি ভেবেছেন…?|Add another view.|B2
That's partly true.|এটা আংশিক সত্য।|Agree only a little.|B2
I couldn't agree more.|এর চেয়ে বেশি একমত হওয়া যায় না।|Very strong agreement.|B2
Let's agree to disagree.|আমরা ভিন্নমতে থাকি, সমস্যা নেই।|End a friendly argument.|B2
Fair enough.|ঠিক আছে, যুক্তিসঙ্গত।|Accept someone's reason.|B1`,
'Asking for help and clarifying': `
Sorry, could you say that again?|দুঃখিত, আবার বলবেন?|You did not hear.|A1
Could you speak a bit more slowly?|একটু আস্তে বলবেন?|Someone speaks too fast.|A2
What do you mean by…?|… বলতে আপনি কী বোঝাচ্ছেন?|Ask about a word or idea.|B1
Do you mean…?|আপনি কি … বোঝাচ্ছেন?|Check you understood.|B1
Could you give me an example?|একটা উদাহরণ দেবেন?|Ask for help to understand.|B1
How do you spell that?|এটার বানান কী?|Ask for spelling.|A1
Could you give me a hand with this?|এটায় একটু সাহায্য করবেন?|Ask for help.|B1
Sorry to bother you, but…|বিরক্ত করার জন্য দুঃখিত, কিন্তু…|Start a polite request.|B1
Just to make sure I understand…|ঠিক বুঝেছি কিনা নিশ্চিত হতে…|Check details.|B2
Would it be possible to…?|… করা কি সম্ভব হবে?|A very polite request.|B2`,
'Apologising and thanking': `
I'm really sorry I'm late.|দেরি হওয়ার জন্য সত্যিই দুঃখিত।|Apologise for being late.|A2
Sorry, it was my fault.|দুঃখিত, দোষটা আমার।|Accept blame.|A2
I didn't mean to upset you.|তোমাকে কষ্ট দিতে চাইনি।|Apologise to a friend.|B1
I apologise for the inconvenience.|অসুবিধার জন্য দুঃখিত।|Formal apology.|B2
Don't worry about it.|চিন্তা করো না।|Accept an apology.|A2
Thanks a lot for your help.|সাহায্যের জন্য অনেক ধন্যবাদ।|Thank someone.|A1
I really appreciate it.|আমি সত্যিই কৃতজ্ঞ।|Stronger thanks.|B1
That's very kind of you.|আপনি খুব দয়ালু।|Thank someone for a kind act.|B1
You're welcome.|স্বাগতম।|Reply to thanks.|A1
It was my pleasure.|এটা আমার আনন্দ।|Polite reply to thanks.|B1`,
'Job interview': `
Thank you for inviting me.|আমাকে ডাকার জন্য ধন্যবাদ।|Start the interview well.|B1
I have three years of experience in sales.|বিক্রয়ে আমার তিন বছরের অভিজ্ঞতা আছে।|Talk about experience.|B1
I'm good at working under pressure.|চাপের মধ্যে কাজ করতে আমি দক্ষ।|Talk about strengths.|B1
One of my strengths is…|আমার একটি শক্তি হলো…|Introduce a strength.|B1
I'm working on improving my…|আমি আমার … উন্নত করার চেষ্টা করছি।|Talk about a weakness positively.|B2
I'm looking for a new challenge.|আমি নতুন চ্যালেঞ্জ খুঁজছি।|Say why you want a change.|B1
I'd like to grow with the company.|আমি প্রতিষ্ঠানের সাথে এগিয়ে যেতে চাই।|Show commitment.|B2
Could you tell me more about the role?|পদটি সম্পর্কে আরও বলবেন?|Ask a question at the end.|B1
When can I expect to hear from you?|কবে আপনাদের কাছ থেকে জানতে পারব?|Ask about next steps.|B2
I'm a quick learner.|আমি দ্রুত শিখতে পারি।|Describe yourself.|B1`,
'Describing experiences (IELTS)': `
I'll never forget the time when…|সেই সময়টা আমি কখনো ভুলব না যখন…|Start a story in Part 2.|B1
It all started when…|সব শুরু হয়েছিল যখন…|Begin a story.|B1
At first I was nervous, but…|প্রথমে নার্ভাস ছিলাম, কিন্তু…|Show change of feelings.|B1
To my surprise,…|অবাক হয়ে দেখলাম,…|Add a surprising detail.|B2
Looking back, I realise that…|পেছন ফিরে দেখলে বুঝি যে…|Reflect at the end.|B2
It was a turning point in my life.|এটা আমার জীবনের মোড় ঘোরানো মুহূর্ত ছিল।|Show importance.|B2
What made it special was…|যেটা এটাকে বিশেষ করেছিল তা হলো…|Explain why.|B2
I remember it vividly.|আমার পরিষ্কার মনে আছে।|Show a strong memory.|B2
It taught me a valuable lesson.|এটা আমাকে একটা মূল্যবান শিক্ষা দিয়েছে।|End with meaning.|B1
If I had the chance, I'd do it again.|সুযোগ পেলে আবার করতাম।|Finish your answer.|B2`,
'Comparing and contrasting (IELTS)': `
On the one hand,… on the other hand,…|একদিকে,… অন্যদিকে,…|Give both sides.|B1
Compared to the past, people now…|অতীতের তুলনায় এখন মানুষ…|Compare then and now.|B1
There's a big difference between…|… এর মধ্যে বড় পার্থক্য আছে।|Show contrast.|B1
Both have their pros and cons.|দুটোরই ভালো-মন্দ আছে।|Balanced answer.|B1
Whereas older people…, younger people…|যেখানে বয়স্করা…, তরুণরা…|Contrast two groups.|B2
It depends on the situation.|এটা পরিস্থিতির উপর নির্ভর করে।|Avoid a one-sided answer.|B1
In my country, things are quite different.|আমার দেশে ব্যাপারটা বেশ আলাদা।|Talk about Bangladesh.|B1
Generally speaking,…|সাধারণভাবে বলতে গেলে,…|Make a general statement.|B2
That's not always the case.|সবসময় এমন হয় না।|Add a limitation.|B2
The main advantage is…, while the drawback is…|প্রধান সুবিধা হলো…, আর অসুবিধা হলো…|Weigh both sides.|B2`,
'Talking about the future': `
I'm planning to study abroad.|আমি বিদেশে পড়তে যাওয়ার পরিকল্পনা করছি।|Talk about plans.|B1
I'm hoping to get a band 7.|আমি ব্যান্ড ৭ পাওয়ার আশা করছি।|Talk about hopes.|B1
In five years' time, I'd like to…|পাঁচ বছর পরে আমি … চাই।|Talk about goals.|B1
I'm thinking of changing jobs.|চাকরি বদলানোর কথা ভাবছি।|An idea, not decided.|B1
I'm bound to miss my family.|আমি নিশ্চিত পরিবারকে মিস করব।|Something certain.|B2
It's likely that…|সম্ভবত…|Make a prediction.|B2
I doubt that will happen.|আমার মনে হয় না সেটা হবে।|Doubtful prediction.|B2
Who knows what the future holds?|ভবিষ্যতে কী আছে কে জানে?|End softly.|B2
My dream is to…|আমার স্বপ্ন হলো…|Talk about a dream.|A2
I've made up my mind to…|আমি … করার সিদ্ধান্ত নিয়েছি।|A firm decision.|B2`,
'Making complaints': `
I'd like to make a complaint.|আমি একটি অভিযোগ করতে চাই।|Start a complaint.|B1
I'm not happy with the service.|সেবায় আমি সন্তুষ্ট নই।|Say what is wrong.|B1
This doesn't work properly.|এটা ঠিকমতো কাজ করছে না।|Describe a faulty item.|A2
I've been waiting for over an hour.|এক ঘণ্টার বেশি অপেক্ষা করছি।|Complain about waiting.|B1
Could I speak to the manager, please?|ম্যানেজারের সাথে কথা বলতে পারি?|Ask for someone senior.|B1
I'd like a refund, please.|আমি টাকা ফেরত চাই।|Ask for your money back.|B1
Could you exchange it for another one?|অন্য একটার সাথে বদলে দেবেন?|Ask for a replacement.|B1
This is the second time this has happened.|এটা দ্বিতীয়বার ঘটল।|Show it is a repeated problem.|B2
I expect this to be sorted out today.|আশা করি আজই এর সমাধান হবে।|Firm but polite.|B2
Thank you for sorting it out.|সমাধান করার জন্য ধন্যবাদ।|End politely.|B1`
};
for (const [g, txt] of Object.entries(PHRASE2)) for (const line of txt.trim().split('\n')) { const p = line.split('|'); if (p.length === 4) PHRASES.push([p[0], p[1], p[2], p[3].trim(), g]); }

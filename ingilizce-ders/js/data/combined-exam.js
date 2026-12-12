(function (global) {
  'use strict';

  const questions = [
    // ===== UNIT 3 (1–30) =====
    {
      number: 1,
      sectionBanner: 'BÖLÜM 1 – UNIT 3: IN THE KITCHEN (1–30)',
      stem: 'Sarah is using a grater to make small pieces of cheese for her pizza.\nWhich sentence describes what Sarah is doing?',
      options: { A: 'She is frying the cheese.', B: 'She is grating the cheese.', C: 'She is boiling the cheese.', D: 'She is pouring the cheese.' },
      answer: 'B',
      explanation: '"Grater" (rende) ile yapılan işlem "grating" (rendelemek) fiiliyle anlatılır.'
    },
    {
      number: 2,
      stem: 'Elif: Grandma, how do you make Turkish coffee?\nGrandma: First, put cold water and coffee into the cezve. ________. Then, cook it on low heat. Finally, pour it into the cups.\nWhich of the following completes the dialogue?',
      options: { A: 'Next, add sugar if you like and stir it', B: 'Finally, serve it with a glass of water', C: 'Bake it in the oven for 20 minutes', D: 'First, chop the coffee beans' },
      answer: 'A',
      explanation: 'İlk adımdan sonra şeker ekleyip karıştırmak tarifin mantıklı ikinci adımıdır.'
    },
    {
      number: 3,
      groupVisual: {
        type: 'recipe',
        title: '3., 4. ve 5. soruları aşağıdaki tarife göre cevaplayınız — MENEMEN',
        ingredients: '3 tomatoes, 2 green peppers, 3 eggs, 1 tablespoon of butter, a pinch of salt',
        steps: [
          'Wash and chop the peppers and the tomatoes.',
          'Melt the butter in a pan.',
          'Fry the peppers for 3 minutes.',
          'Add the tomatoes and cook them for 5 minutes.',
          'Break the eggs into the pan and stir.',
          'Add the salt and serve hot.'
        ]
      },
      stem: 'According to the recipe, which of the following is TRUE?',
      options: { A: 'The peppers are added after the tomatoes.', B: 'The eggs are boiled in water.', C: 'The butter is melted before the vegetables are fried.', D: 'The salt is added at the beginning.' },
      answer: 'C',
      explanation: '2. adımda tereyağı eritilir, 3. ve 4. adımlarda sebzeler pişirilir.'
    },
    {
      number: 4,
      stem: 'Which of the following is NOT necessary to make this menemen?',
      options: { A: 'a pan', B: 'a knife', C: 'an oven', D: 'a spoon' },
      answer: 'C',
      explanation: 'Menemen tavada (pan) pişirilir, fırına (oven) gerek yoktur.'
    },
    {
      number: 5,
      visual: {
        type: 'picture-steps',
        title: 'Tarif Görselleri',
        tiles: [
          { icon: '🥚', label: 'I', caption: 'Eggs are broken into the pan.' },
          { icon: '🧈', label: 'II', caption: 'Butter is melted in the pan.' },
          { icon: '🫑', label: 'III', caption: 'Peppers are chopped.' },
          { icon: '🍅', label: 'IV', caption: 'Tomatoes are added to the pan.' }
        ]
      },
      stem: 'Which is the correct order of the pictures according to the recipe?',
      options: { A: 'II – III – I – IV', B: 'III – I – II – IV', C: 'III – II – IV – I', D: 'II – III – IV – I' },
      answer: 'C',
      explanation: 'Tarifteki sıra: biberleri doğrama (III), tereyağını eritme (II), domates ekleme (IV), yumurta kırma (I).'
    },
    {
      number: 6,
      stem: 'The cake ________ in the oven for 40 minutes.',
      options: { A: 'bake', B: 'is baked', C: 'are baked', D: 'baking' },
      answer: 'B',
      explanation: '"The cake" tekil özne olduğu için edilgen yapıda "is + V3 (is baked)" kullanılır.'
    },
    {
      number: 7,
      stem: '"We serve Turkish coffee with a glass of water."\nWhich sentence has the same meaning?',
      options: { A: 'Turkish coffee is served with a glass of water.', B: 'A glass of water serves Turkish coffee.', C: 'Turkish coffee serves with a glass of water.', D: 'Turkish coffee are served with water.' },
      answer: 'A',
      explanation: 'Etken cümlenin doğru edilgen karşılığı tekil özneyle "Turkish coffee is served..." şeklindedir.'
    },
    {
      number: 8,
      groupVisual: {
        type: 'table',
        title: '8. ve 9. soruları aşağıdaki tabloya göre cevaplayınız',
        headers: ['Name', 'Prefers 😊', "Doesn't prefer 🙁"],
        rows: [
          ['Can', 'baked chicken', 'fried chicken'],
          ['Ece', 'ayran', 'cola'],
          ['Mert', 'soup', 'salad'],
          ['Zeynep', 'homemade food', 'fast food']
        ]
      },
      stem: 'Which of the following is CORRECT according to the table?',
      options: { A: 'Can prefers fried chicken to baked chicken.', B: 'Ece would rather drink cola than ayran.', C: 'Mert prefers soup to salad.', D: 'Zeynep would rather eat fast food than homemade food.' },
      answer: 'C',
      explanation: 'Tabloya göre Mert çorbayı (soup) salataya (salad) tercih etmektedir.'
    },
    {
      number: 9,
      stem: 'Who would say: "I\'d rather drink something traditional than a fizzy drink."?',
      options: { A: 'Can', B: 'Ece', C: 'Mert', D: 'Zeynep' },
      answer: 'B',
      explanation: 'Ece geleneksel bir içecek olan ayranı gazlı içecek olan kolaya tercih eder.'
    },
    {
      number: 10,
      stem: 'Waiter: Would you like tea or coffee?\nAyşe: ________',
      options: { A: "I'd rather have tea, please.", B: 'Yes, I like it.', C: 'It is boiled for ten minutes.', D: "No, I don't cook." },
      answer: 'A',
      explanation: 'İki seçenek sorulduğunda tercih belirten en uygun yanıt "I\'d rather have tea, please." olur.'
    },
    {
      number: 11,
      stem: 'Lemon juice tastes very ________, but honey tastes sweet.',
      options: { A: 'sour', B: 'crispy', C: 'salty', D: 'spicy' },
      answer: 'A',
      explanation: 'Limon suyunun tadı ekşidir ("sour").'
    },
    {
      number: 12,
      stem: 'Put the dialogue in the correct order.\nI. Sure. First, slice the bread and spread some butter on it.\nII. Can you tell me how to make a cheese toast?\nIII. Finally, toast it for three minutes. That\'s all!\nIV. Then, put some cheese on it.',
      options: { A: 'I – II – III – IV', B: 'II – IV – I – III', C: 'IV – II – I – III', D: 'II – I – IV – III' },
      answer: 'D',
      explanation: 'Önce soru sorulur (II), ardından First (I), Then (IV) ve Finally (III) sırası gelir.'
    },
    {
      number: 13,
      groupVisual: {
        type: 'passage',
        title: '13., 14. ve 15. soruları aşağıdaki metne göre cevaplayınız',
        text: "Hi, I'm Defne! I love cooking with my mum on Sundays. Last week we made gözleme. First, the dough is prepared with flour, water and a pinch of salt. Then, it is rolled out very thin. Next, cheese and spinach are spread on it. After that, it is folded and cooked on a hot sac. My little brother prefers potato gözleme to spinach gözleme, but I'd rather eat the spinach one because it's healthier. We usually serve it with ayran."
      },
      stem: 'What is the text mainly about?',
      options: { A: "Defne's favourite restaurant", B: "How gözleme is made at Defne's home", C: "Why Defne's brother doesn't like cooking", D: 'The history of Turkish food' },
      answer: 'B',
      explanation: 'Metin temel olarak Defne\'nin evinde gözlemenin nasıl yapıldığını anlatır.'
    },
    {
      number: 14,
      stem: 'Which of the following is TRUE according to the text?',
      options: { A: 'Defne prefers potato gözleme.', B: 'Gözleme is baked in the oven.', C: "Defne's brother would rather eat potato gözleme than spinach gözleme.", D: 'They usually serve gözleme with tea.' },
      answer: 'C',
      explanation: 'Metinde Defne\'nin küçük erkek kardeşinin patatesli gözlemeyi ıspanaklıya tercih ettiği yazar.'
    },
    {
      number: 15,
      stem: 'Which question is NOT answered in the text?',
      options: { A: 'Who does Defne cook with?', B: 'What do they put on the dough?', C: 'What do they drink with gözleme?', D: 'How long is the gözleme cooked?' },
      answer: 'D',
      explanation: 'Metinde gözlemenin kaç dakika pişirildiği (how long) bilgisi yer almaz.'
    },
    {
      number: 16,
      stem: 'Mix two ________ of flour with one glass of milk.',
      options: { A: 'slices', B: 'pinches', C: 'pieces', D: 'cups' },
      answer: 'D',
      explanation: 'Un miktarı "cup" (su bardağı) ölçüsüyle ifade edilir.'
    },
    {
      number: 17,
      stem: 'The onions ________ into small pieces.',
      options: { A: 'is chopped', B: 'chops', C: 'are chopped', D: 'chopping' },
      answer: 'C',
      explanation: '"The onions" çoğul özne olduğu için "are chopped" kullanılır.'
    },
    {
      number: 18,
      stem: 'Which of the following sentences is grammatically NOT correct?',
      options: { A: 'The eggs are boiled for eight minutes.', B: 'The carrots is peeled.', C: 'Milk is poured into the bowl.', D: 'The pizza is cut into slices.' },
      answer: 'B',
      explanation: '"The carrots" çoğul olduğu için "is" değil "are peeled" olmalıdır.'
    },
    {
      number: 19,
      visual: {
        type: 'passage',
        title: 'Pancake Recipe',
        text: 'To make pancakes, mix two eggs, one cup of milk and one cup of flour in a bowl. Heat a little oil in a pan. Pour some of the mixture into the pan and cook each side for one minute. Serve with honey or jam.'
      },
      stem: 'Which of the following is NOT a step in the recipe?',
      options: { A: 'Mixing eggs, milk and flour in a bowl', B: 'Heating oil in a pan', C: 'Serving the pancakes with honey', D: 'Baking the mixture in the oven' },
      answer: 'D',
      explanation: 'Pankekler fırında değil tavada pişirilir.'
    },
    {
      number: 20,
      stem: 'TV Chef: Hello, everyone! Today we are making cacık. ________\nWhich sentence is the best first step?',
      options: { A: 'Finally, it is served cold.', B: 'First, the cucumbers are washed and grated.', C: 'Then, the cake is baked.', D: "I'd rather drink tea." },
      answer: 'B',
      explanation: 'Cacık yapımında ilk adım salatalıkların yıkanıp rendelenmesidir.'
    },
    {
      number: 21,
      groupVisual: {
        type: 'barchart',
        title: "21. ve 22. soruları aşağıdaki grafiğe göre cevaplayınız — Our Class's Breakfast Preferences (30 students)",
        items: [
          { label: 'Toast', value: 12 },
          { label: 'Menemen', value: 9 },
          { label: 'Simit', value: 6 },
          { label: 'Cereal', value: 3 }
        ]
      },
      stem: 'Which of the following is CORRECT according to the chart?',
      options: { A: 'Toast is the most popular breakfast in the class.', B: 'Menemen is less popular than simit.', C: 'Cereal is more popular than simit.', D: 'Nobody prefers cereal.' },
      answer: 'A',
      explanation: '12 öğrenci ile en popüler kahvaltı tosttur.'
    },
    {
      number: 22,
      stem: "Which student's sentence matches the chart?",
      options: { A: '"Simit is preferred more than menemen."', B: '"Half of the students prefer toast."', C: '"Cereal is as popular as simit."', D: '"Three times as many students prefer menemen as cereal."' },
      answer: 'D',
      explanation: 'Menemen (9), mısır gevreğinin (3) tam üç katıdır.'
    },
    {
      number: 23,
      stem: 'Which kitchen tool do you need to boil pasta?',
      options: { A: 'a grater', B: 'a pot', C: 'a fork', D: 'a plate' },
      answer: 'B',
      explanation: 'Makarna haşlamak için tencere ("a pot") gerekir.'
    },
    {
      number: 24,
      stem: '"I like reading recipes more than watching cooking shows."\nWhich sentence has the same meaning?',
      options: { A: "I'd rather watch cooking shows than read recipes.", B: 'I prefer watching cooking shows to reading recipes.', C: 'I prefer reading recipes to watching cooking shows.', D: "I don't like reading recipes at all." },
      answer: 'C',
      explanation: '"like X more than Y" ifadesi "prefer X to Y" ile aynı anlamdadır.'
    },
    {
      number: 25,
      stem: 'Kerem: Shall we order pizza or make it at home?\nNil: ________. Homemade pizza is healthier and more fun.',
      options: { A: "I'd rather order it", B: 'I prefer fast food', C: "I don't know how to order", D: "I'd rather make it at home" },
      answer: 'D',
      explanation: 'Nil ev yapımı pizzanın daha sağlıklı olduğunu söylediğine göre evde yapmayı tercih eder.'
    },
    {
      number: 26,
      groupVisual: {
        type: 'passage',
        title: '26., 27. ve 28. soruları aşağıdaki metne göre cevaplayınız — AŞURE',
        text: 'Aşure is a traditional Turkish dessert. It is usually made in the month of Muharram and shared with neighbours. To make aşure, wheat, chickpeas and beans are soaked in water the night before. The next day, they are boiled for a long time. Then, sugar, dried apricots, figs and raisins are added. When it is ready, it is poured into bowls and decorated with walnuts, pomegranate seeds and cinnamon.'
      },
      stem: 'Which of the following is TRUE according to the text?',
      options: { A: 'Wheat, chickpeas and beans are prepared a day before.', B: 'Aşure is eaten alone and not shared.', C: 'Walnuts are boiled with the wheat.', D: 'Aşure is a kind of soup.' },
      answer: 'A',
      explanation: 'Buğday, nohut ve fasulye bir gece önceden suda bekletilir.'
    },
    {
      number: 27,
      stem: 'Which ingredient is used for decoration?',
      options: { A: 'wheat', B: 'chickpeas', C: 'raisins', D: 'pomegranate seeds' },
      answer: 'D',
      explanation: 'Metinde süsleme (decoration) için ceviz, nar taneleri (pomegranate seeds) ve tarçın kullanıldığı belirtilir.'
    },
    {
      number: 28,
      stem: 'The word "soaked" in the text means ________.',
      options: { A: 'cooked in oil', B: 'cut into small pieces', C: 'left in water', D: 'mixed with sugar' },
      answer: 'C',
      explanation: '"Soaked in water" ifadesi suda bekletilmek ("left in water") anlamına gelir.'
    },
    {
      number: 29,
      stem: 'Put the steps of the lemonade recipe in the correct order.\nI. Then, add sugar and stir well.\nII. Finally, add some ice and serve it cold.\nIII. First, squeeze the lemons.\nIV. Next, pour the lemon juice and water into a jug.',
      options: { A: 'III – I – IV – II', B: 'III – IV – I – II', C: 'IV – III – I – II', D: 'I – III – IV – II' },
      answer: 'B',
      explanation: 'Doğru sıra: limonları sık (III), sürahiye dök (IV), şeker ekleyip karıştır (I), buzla servis et (II).'
    },
    {
      number: 30,
      stem: 'Ahmet is at a restaurant. The waiter asks him, "Grilled fish or fried fish?" Ahmet doesn\'t like oily food.\nWhat does Ahmet probably say?',
      options: { A: "I'd rather have fried fish.", B: 'I prefer fried fish to grilled fish.', C: "I'd prefer grilled fish, please.", D: 'I never eat at restaurants.' },
      answer: 'C',
      explanation: 'Ahmet yağlı yiyecek sevmediği için kızartma yerine ızgara balığı (grilled fish) seçer.'
    },

    // ===== UNIT 4 (31–60) =====
    {
      number: 31,
      sectionBanner: 'BÖLÜM 2 – UNIT 4: ON THE PHONE (31–60)',
      stem: 'Receptionist: Good morning, Star Dental Clinic. How can I help you?\nMr. Kaya: ________',
      options: { A: "I'd like to make an appointment with Dr. Er, please.", B: 'Hold on, please.', C: 'Sorry, wrong number.', D: "Who's calling, please?" },
      answer: 'A',
      explanation: 'Diş kliniğini arayan kişi randevu almak ("make an appointment") ister.'
    },
    {
      number: 32,
      stem: "Ali: Hello, can I speak to Burak, please?\nBurak's mother: ________ I'll get him.",
      options: { A: 'Sorry, wrong number.', B: 'Hang up, please.', C: 'Hold on a second.', D: 'Can I take a message?' },
      answer: 'C',
      explanation: 'Burak\'ı çağırmadan önce hattı bekletmek için "Hold on a second." denir.'
    },
    {
      number: 33,
      stem: 'Hello, ________ Selin. Is Deniz there?',
      options: { A: "I'm calling", B: 'this is', C: 'it is me', D: 'speak' },
      answer: 'B',
      explanation: 'Telefonda kendini tanıtırken "This is..." kalıbı kullanılır.'
    },
    {
      number: 34,
      groupVisual: {
        type: 'phone-note',
        title: '34. ve 35. soruları aşağıdaki telefon notuna göre cevaplayınız — 📞 TELEPHONE MESSAGE',
        fields: [
          { label: 'To', value: 'Mrs. Demir' },
          { label: 'From', value: 'Mr. Arslan' },
          { label: 'Time', value: '10:30 a.m.' },
          { label: 'Message', value: 'The meeting is moved to Friday at 2 p.m. Please call him back before 5 p.m.' },
          { label: 'Phone', value: '0532 111 22 33' }
        ]
      },
      stem: 'Which of the following is TRUE according to the note?',
      options: { A: 'Mrs. Demir called Mr. Arslan at 10:30.', B: 'The meeting is on Friday afternoon.', C: 'Mr. Arslan will call again at 5 p.m.', D: 'The meeting is cancelled.' },
      answer: 'B',
      explanation: 'Toplantı Cuma saat 14:00\'e (Friday afternoon) alınmıştır.'
    },
    {
      number: 35,
      stem: 'What should Mrs. Demir do?',
      options: { A: 'She should go to the meeting on Thursday.', B: 'She should wait for another call.', C: 'She should send an e-mail to Mr. Arslan.', D: 'She should phone Mr. Arslan before 5 p.m.' },
      answer: 'D',
      explanation: 'Mesajda saat 17:00\'den önce Mr. Arslan\'ı geri araması istenmektedir.'
    },
    {
      number: 36,
      stem: "A: Hello, may I speak to Mr. Yılmaz?\nB: I'm sorry, he is in a meeting now. ________\nA: Yes, please. Tell him Ece from the bank called.",
      options: { A: 'Would you like to leave a message?', B: "Who's calling?", C: 'Can you speak up?', D: 'Is the line busy?' },
      answer: 'A',
      explanation: 'A kişisi "Evet, lütfen..." diyerek mesaj bıraktığına göre B kişisi mesaj bırakmak isteyip istemediğini sormuştur.'
    },
    {
      number: 37,
      stem: "I can't hear you very well. Could you ________, please?",
      options: { A: 'hang up', B: 'speak up', C: 'call back', D: 'cut off' },
      answer: 'B',
      explanation: 'Karşı tarafı duyamadığımızda sesini yükseltmesi için "speak up" kullanılır.'
    },
    {
      number: 38,
      stem: "A: Hello, is that Mehmet's Pizza?\nB: No, I'm afraid ________.\nA: Oh, sorry to bother you.",
      options: { A: 'you have the wrong number', B: 'the line is busy', C: 'he is out', D: "I'll put you through" },
      answer: 'A',
      explanation: 'A kişisi özür dileyip kapattığına göre yanlış numarayı ("wrong number") aramıştır.'
    },
    {
      number: 39,
      stem: '"Sorry, my phone ran out of battery and the call was cut off."\nWhat happened to the call?',
      options: { A: 'It ended suddenly.', B: 'She hung up angrily.', C: "She didn't answer it.", D: 'She left a voice message.' },
      answer: 'A',
      explanation: '"Cut off" ifadesi görüşmenin aniden kesilmesi anlamındadır.'
    },
    {
      number: 40,
      groupVisual: {
        type: 'agenda',
        title: "40., 41. ve 42. soruları Melis'in ajandasına göre cevaplayınız",
        headers: ['Day', "Melis's Plans"],
        rows: [
          ['Monday', 'visiting grandparents'],
          ['Tuesday', 'free'],
          ['Wednesday', 'having a guitar lesson'],
          ['Thursday', 'studying for the maths exam'],
          ['Friday', 'free'],
          ['Saturday', 'going to the cinema with Ece'],
          ['Sunday', 'having a picnic with family']
        ]
      },
      stem: 'Kerem calls Melis: "Do you want to play tennis on Thursday?"\nWhat does Melis probably say?',
      options: { A: "Sure, I'm free that day.", B: "Sorry, I can't. I'm studying for my maths exam.", C: "Sorry, I'm having a guitar lesson.", D: "I'd love to, but I'm going to the cinema." },
      answer: 'B',
      explanation: 'Melis Perşembe günü matematik sınavına çalışmaktadır.'
    },
    {
      number: 41,
      stem: 'On which day can Melis accept an invitation?',
      options: { A: 'Monday', B: 'Wednesday', C: 'Friday', D: 'Saturday' },
      answer: 'C',
      explanation: 'Ajandaya göre Melis Salı ve Cuma günleri boştur (free).'
    },
    {
      number: 42,
      stem: 'Which of the following is CORRECT?',
      options: { A: 'Melis is having a guitar lesson on Monday.', B: 'Melis is going to the cinema alone.', C: 'Melis is busy on Tuesday.', D: 'Melis is having a picnic with her family on Sunday.' },
      answer: 'D',
      explanation: 'Pazar günü ailesiyle piknik yapacağı ajandada açıkça yazılıdır.'
    },
    {
      number: 43,
      stem: 'Can: How about going to the concert tomorrow night?\nAda: ________ What time does it start?',
      options: { A: "I'd love to!", B: "Sorry, I'm busy.", C: 'Maybe another time.', D: "I'm afraid I can't." },
      answer: 'A',
      explanation: 'Ada başlangıç saatini sorduğuna göre daveti kabul etmiştir ("I\'d love to!").'
    },
    {
      number: 44,
      stem: "Zeynep: Would you like to come to my birthday party on Saturday?\nEce: ________ I'm visiting my aunt in İzmir this weekend.",
      options: { A: 'Sure, why not?', B: 'That sounds great!', C: "Sorry, I can't make it.", D: "I'd love to." },
      answer: 'C',
      explanation: 'Ece mazeret bildirdiğine göre daveti reddeden "Sorry, I can\'t make it." ifadesi uygundur.'
    },
    {
      number: 45,
      groupVisual: {
        type: 'voicemail',
        title: '45., 46. ve 47. soruları aşağıdaki sesli mesaja göre cevaplayınız — 🔊 VOICEMAIL',
        text: "Hi Emre, it's Kaan. I'm calling about our science project. We're meeting at the library tomorrow at 3 p.m., not at 2. Please bring your laptop and the photos. Call me back when you get this message. Bye!"
      },
      stem: 'Why did Kaan call Emre?',
      options: { A: 'To invite him to a birthday party', B: 'To tell him about a change in the meeting time', C: 'To borrow his laptop for the weekend', D: 'To ask him to go to the library alone' },
      answer: 'B',
      explanation: 'Kaan buluşma saatinin 2\'den 3\'e değiştiğini haber vermek için aramıştır.'
    },
    {
      number: 46,
      stem: 'Which of the following is NOT mentioned in the message?',
      options: { A: 'the place of the meeting', B: 'what Emre should bring', C: 'the new time of the meeting', D: 'how long the meeting will take' },
      answer: 'D',
      explanation: 'Buluşmanın ne kadar süreceği (how long) mesajda geçmemektedir.'
    },
    {
      number: 47,
      stem: 'Emre listens to the message and tells his mother about it. Which sentence is correct?',
      options: { A: '"Kaan wants me to go to the cinema."', B: '"Kaan asked me to bring his laptop."', C: '"Kaan asked me to call him back."', D: '"Kaan said the meeting was cancelled."' },
      answer: 'C',
      explanation: 'Kaan mesajın sonunda Emre\'den kendisini geri aramasını ("Call me back") istemiştir.'
    },
    {
      number: 48,
      stem: "Put the phone conversation in the correct order.\nI. Hi Murat, it's Tuna. Are you free on Sunday?\nII. Hello?\nIII. Great! Let's meet at the park at 10.\nIV. Yes, I am. Why?\nV. I'm planning to play football. Would you like to join us?\nVI. Sure, I'd love to.",
      options: { A: 'II – I – IV – V – VI – III', B: 'I – II – IV – V – III – VI', C: 'II – IV – I – V – VI – III', D: 'II – I – V – IV – VI – III' },
      answer: 'A',
      explanation: 'Telefon "Hello?" (II) ile açılır, davet sorulur (I-IV-V), kabul edilir (VI) ve saat belirlenir (III).'
    },
    {
      number: 49,
      stem: 'Which expression is the MOST formal?',
      options: { A: 'Hang on!', B: 'Is Ali there?', C: 'Bye for now.', D: 'Could I speak to Ms. Bulut, please?' },
      answer: 'D',
      explanation: '"Could I speak to Ms. Bulut, please?" en resmî telefon ifadesidir.'
    },
    {
      number: 50,
      stem: "I called Ayşe three times, but I couldn't ________. Her line was busy.",
      options: { A: 'get through', B: 'hang up', C: 'put through', D: 'speak up' },
      answer: 'A',
      explanation: 'Hat meşgul olduğu için ulaşamamak "couldn\'t get through" ile anlatılır.'
    },
    {
      number: 51,
      stem: "Your friend calls you while you are in class. You can't talk now. What do you text him?",
      options: { A: 'Hold on, please.', B: 'Can I take a message?', C: 'Sorry, wrong number.', D: "I'm in class now. I'll call you back later." },
      answer: 'D',
      explanation: 'Derste olduğumuzda daha sonra geri arayacağımızı belirten mesaj D şıkkıdır.'
    },
    {
      number: 52,
      groupVisual: {
        type: 'poster',
        title: '52. ve 53. soruları aşağıdaki afişe göre cevaplayınız — 🏛️ CITY MUSEUM',
        lines: [
          'Open: Tuesday – Sunday, 09:00 – 17:00',
          'Closed: Mondays',
          'Tickets: Adults 50 TL | Students 25 TL',
          'Call: 0212 555 44 33'
        ]
      },
      stem: 'Which question can NOT be answered with the information on the poster?',
      options: { A: 'What time does the museum open?', B: 'How much is a student ticket?', C: 'Is the museum open on Mondays?', D: 'Is there a café in the museum?' },
      answer: 'D',
      explanation: 'Afişte müzede kafe olup olmadığına dair bir bilgi yoktur.'
    },
    {
      number: 53,
      stem: "Teacher: Hello, I'd like to visit the museum with my class on ________.\nReceptionist: I'm sorry, but we are closed on that day.",
      options: { A: 'Monday', B: 'Tuesday', C: 'Friday', D: 'Sunday' },
      answer: 'A',
      explanation: 'Müze yalnızca Pazartesi günleri ("Mondays") kapalıdır.'
    },
    {
      number: 54,
      stem: "A: Good afternoon, Sunny Travel.\nB: Hello, could I speak to Mr. Ateş?\nA: I'm afraid he's out of the office. Can I take a message?\nB: Yes, ________",
      options: { A: 'please tell him that Mrs. Koç called about the hotel booking.', B: 'hold on, please.', C: 'the line is busy.', D: "I'm Mr. Ateş." },
      answer: 'A',
      explanation: 'Mesaj bırakmak için "please tell him that..." ifadesiyle devam edilir.'
    },
    {
      number: 55,
      stem: 'Deniz (on the phone): "Please tell Ece to bring my book tomorrow."\nEce\'s brother gives the message to Ece. What does he say?',
      options: { A: '"Deniz will bring your book tomorrow."', B: '"Deniz asked you to bring her book tomorrow."', C: '"Deniz wants to buy a new book."', D: '"Deniz brought your book yesterday."' },
      answer: 'B',
      explanation: 'Doğrudan istek cümlesi "asked you to bring..." yapısıyla doğru biçimde aktarılır.'
    },
    {
      number: 56,
      groupVisual: {
        type: 'passage',
        title: '56. ve 57. soruları aşağıdaki metne göre cevaplayınız',
        text: "Mobile phones are a big part of teenagers' lives today. However, we should use them politely. For example, we shouldn't talk loudly on the phone in public places like buses or libraries. When we are in the cinema, we should turn our phones off or put them on silent mode. Also, it is not polite to check messages while someone is talking to us. If we miss a call, we should call back as soon as possible."
      },
      stem: 'What is the main idea of the text?',
      options: { A: 'Teenagers use phones too much.', B: 'Mobile phones are very expensive.', C: 'We should follow some rules when we use our phones.', D: 'Libraries are quiet places.' },
      answer: 'C',
      explanation: 'Metnin ana fikri telefon kullanırken belirli görgü kurallarına uymamız gerektiğidir.'
    },
    {
      number: 57,
      stem: 'According to the text, which of the following is NOT polite?',
      options: { A: 'Calling back after missing a call', B: 'Putting the phone on silent mode in the cinema', C: 'Talking quietly on the bus', D: 'Reading messages while a friend is talking to you' },
      answer: 'D',
      explanation: 'Metinde biri bizimle konuşurken mesajlara bakmanın kibar olmadığı belirtilir.'
    },
    {
      number: 58,
      visual: {
        type: 'phone-screen',
        title: "Selin's Phone Screen",
        signal: 'No Service 📵',
        time: '15:10',
        battery: '78%',
        icon: '📵',
        heading: 'No Service',
        body: 'Cannot connect to mobile network.'
      },
      stem: "Why can't Selin make a call?",
      options: { A: 'Her phone is out of battery.', B: 'There is no signal.', C: 'She has the wrong number.', D: 'The line is busy.' },
      answer: 'B',
      explanation: 'Ekranda "No Service" yazdığı için telefon sinyali yoktur ("no signal").'
    },
    {
      number: 59,
      stem: "Emma: Hi, Jack! Are you doing anything this evening?\nJack: Not really. (1) ________?\nEmma: I'm going to the new pizza restaurant. Do you want to come?\nJack: (2) ________ What time?",
      options: { A: "(1) Who's calling / (2) I'm afraid not.", B: '(1) Can I take a message / (2) Hold on.', C: '(1) Why do you ask / (2) That sounds great!', D: '(1) Is the line busy / (2) Maybe another time.' },
      answer: 'C',
      explanation: 'Jack önce "Neden sordun?" (Why do you ask), ardından daveti beğenip saat sorarak "That sounds great!" der.'
    },
    {
      number: 60,
      stem: 'Which sentence talks about a future arrangement?',
      options: { A: 'I usually call my grandma on Sundays.', B: 'She is talking on the phone right now.', C: 'He called me yesterday evening.', D: 'We are meeting at the café tomorrow at 4 p.m.' },
      answer: 'D',
      explanation: '"tomorrow at 4 p.m." zaman ifadesiyle Present Continuous gelecek planını anlatır.'
    }
  ];

  const combinedExam = {
    id: 'combinedExam',
    title: 'Büyük LGS Denemesi (60 Soru)',
    subtitle: 'Unit 3 (1–30) & Unit 4 (31–60) — LGS 2027 Formatı',
    durationMinutes: 80,
    questions
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = combinedExam;
  }
  if (global) {
    global.IngilizceApp = global.IngilizceApp || {};
    global.IngilizceApp.Data = global.IngilizceApp.Data || {};
    global.IngilizceApp.Data.combinedExam = combinedExam;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';

  const sections = [
    {
      id: 'unit4-sec3',
      shortTitle: '3. Mesaj Bırakma',
      title: 'BÖLÜM 3 – MESAJ BIRAKMA VE ALMA (Leaving & Taking Messages)',
      subtitle: 'Mesaj bırakma ve alma kalıpları, telefon notu doldurma, telesekreter (voicemail) dinleme ve basit dolaylı anlatım.',
      lesson: {
        title: 'Mesaj Bırakma, Mesaj Alma ve Mesaj Aktarma',
        intro: 'Aradığımız kişi müsait olmadığında mesaj bırakabilir veya karşı tarafın mesajını not alabiliriz. Aldığımız mesajı başkasına aktarırken basit dolaylı anlatım (reported messages) kalıpları kullanılır.',
        bullets: [
          'Mesaj Alma Teklifi: "Would you like to leave a message?", "Can I take a message?", "Shall I tell him you called?"',
          'Mesaj Bırakma: "Can I leave a message, please?", "Could you tell her that I called?", "Please ask him to call me back."',
          'Emir / Rica Aktarma (ask / tell + kişi + to V1): "Call me back." → "He asked you to call him back." / "Don’t forget the tickets." → "She told you not to forget the tickets."',
          'Bilgi Aktarma (said + past/would): "I will be late." → "He said he would be late." / "The meeting is at 4." → "She said the meeting was at 4."'
        ],
        tables: [
          {
            title: 'Mesaj Bırakma ve Aktarma Kalıpları',
            headers: ['Doğrudan İfade (Direct)', 'Aktarılan Mesaj (Reported)', 'Türkçe Açıklama'],
            rows: [
              ['"Please call me back."', 'He asked you to call him back.', 'Seni geri aramanı istedi.'],
              ['"Bring your science notes."', 'She told you to bring your science notes.', 'Fen notlarını getirmeni söyledi.'],
              ['"Don’t be late for practice."', 'He told us not to be late for practice.', 'Antrenmana geç kalmamamızı söyledi.'],
              ['"I will arrive at 6 p.m."', 'She said she would arrive at 6 p.m.', 'Saat 18.00’de varacağını söyledi.'],
              ['"I can’t come today."', 'He said he couldn’t come today.', 'Bugün gelemeyeceğini söyledi.']
            ]
          }
        ],
        visuals: [
          {
            type: 'phone-note',
            title: 'Örnek Telefon Notu (Phone Message Memo)',
            fields: [
              { label: 'For', value: 'Mr. Hakan Yılmaz' },
              { label: 'From', value: 'Ms. Derya Çelik (City Library)' },
              { label: 'Date / Time', value: 'Tuesday, 10:45 a.m.' },
              { label: 'Phone', value: '0212 555 48 90' },
              { label: 'Message', value: 'Your reserved history books have arrived. Please pick them up before Friday at 5 p.m.' }
            ]
          },
          {
            type: 'voicemail',
            title: 'Örnek Sesli Mesaj (Voicemail)',
            lines: [
              '“Hi Kerem, this is Arda calling at 3:15 p.m. I tried calling you twice, but your phone was off.',
              'Our basketball coach changed the training time from 5:00 to 6:30 tomorrow because of the school concert.',
              'Please text me or call me back before 8 p.m. so I know you got this message. Thanks!”'
            ]
          }
        ],
        tip: 'Telefon notu (phone-note) sorularında "From" (arayan kişi), "For" (mesajın kime bırakıldığı) ve "Message" (istenilen eylem) alanlarını mutlaka birbirinden ayırın.',
        commonMistakes: [
          'Yanlış: "Can I take a message?" (Arayan kişi mesaj bırakmak istiyorsa) → Doğru: "Can I leave a message?"',
          'Yanlış: "He asked you call him back." → Doğru: "He asked you to call him back." ("to" unutulmaz.)',
          'Yanlış: "She said she will come." (Geçmiş aktarımda) → Doğru: "She said she would come."'
        ]
      },
      exercises: [
        {
          id: 'unit4:ex11',
          number: 11,
          type: 'fill-blank',
          title: 'Telefon Notu Doldurma (3 Kısa Diyalog)',
          instruction: 'Aşağıdaki 3 kısa telefon görüşmesini okuyun ve her görüşme için bırakılan telefon notundaki boşlukları (toplam 9 alan) doldurun.',
          hint: 'Diyaloglardaki isim, saat, telefon numarası ve temel mesaj bilgisini tam olarak yazın.',
          visual: {
            type: 'passage',
            title: 'Üç Kısa Telefon Görüşmesi',
            lines: [
              'Call 1 — Secretary: "Hello, Star Clinic." / Caller: "Hi, this is Ebru Kaya. Please tell Dr. Demir that I need to move my appointment to Thursday at 11:00. My number is 555-3210."',
              'Call 2 — Mom: "Hello?" / Caller: "Hello Mrs. Aydın, this is Emre from Can’s class. Could you tell Can to bring his guitar to school tomorrow? Call time is 4:20 p.m."',
              'Call 3 — Reception: "Good afternoon, Art Museum." / Caller: "Hello, this is Mr. Tan. Please ask Ms. Öz to send the ticket list before 6:00 p.m. She can reach me at 555-7744."'
            ]
          },
          items: [
            { prompt: '[Not 1 – From]: ________', answer: ['Ebru Kaya', 'Ebru'] },
            { prompt: '[Not 1 – Message]: Move appointment to ________ at 11:00.', answer: 'Thursday' },
            { prompt: '[Not 1 – Phone]: ________', answer: '555-3210' },
            { prompt: '[Not 2 – From]: ________', answer: 'Emre' },
            { prompt: '[Not 2 – Message]: Bring his ________ to school tomorrow.', answer: 'guitar' },
            { prompt: '[Not 2 – Time]: ________', answer: ['4:20 p.m.', '4:20 pm', '4:20'] },
            { prompt: '[Not 3 – From]: ________', answer: ['Mr. Tan', 'Tan'] },
            { prompt: '[Not 3 – Message]: Send the ________ before 6:00 p.m.', answer: 'ticket list' },
            { prompt: '[Not 3 – Phone]: ________', answer: '555-7744' }
          ]
        },
        {
          id: 'unit4:ex12',
          number: 12,
          type: 'transform',
          title: 'Doğrudan Mesajı Dolaylı Mesaja Çevir (Reported Messages)',
          instruction: 'Aşağıdaki telefon mesajlarını parantez içindeki ipucuna göre dolaylı anlatıma (reported message) dönüştürün.',
          hint: 'Rica/emirlerde "asked/told + kişi + to + V1", bilgi cümlelerinde "said + özne + would/couldn’t/was" kullanın.',
          items: [
            { prompt: 'Ali: "Please call me back." → Ali asked you ________.', answer: ['to call him back', 'Ali asked you to call him back'] },
            { prompt: 'Ece: "I will be late." → Ece said she ________.', answer: ['would be late', 'Ece said she would be late'] },
            { prompt: 'Mom: "Bring some bread." → Mom told me ________.', answer: ['to bring some bread', 'Mom told me to bring some bread'] },
            { prompt: 'Mert: "Don’t forget the match tickets." → Mert told you ________.', answer: ['not to forget the match tickets', 'Mert told you not to forget the match tickets'] },
            { prompt: 'Teacher: "Send the project email today." → The teacher asked us ________.', answer: ['to send the project email today', 'The teacher asked us to send the project email today'] },
            { prompt: 'Selin: "I can’t join the study group." → Selin said she ________.', answer: ['couldn’t join the study group', "couldn't join the study group", 'Selin said she couldn’t join the study group', "Selin said she couldn't join the study group"] },
            { prompt: 'Dad: "Wait for me at the gate." → Dad told us ________.', answer: ['to wait for him at the gate', 'Dad told us to wait for him at the gate'] },
            { prompt: 'Bora: "The bus leaves at 8:30." → Bora said the bus ________.', answer: ['left at 8:30', 'leaves at 8:30', 'Bora said the bus left at 8:30'] }
          ]
        },
        {
          id: 'unit4:ex13',
          number: 13,
          type: 'reading',
          title: 'Sesli Mesaj Okuma ve Anlama (Voicemail Comprehension)',
          instruction: 'Aşağıdaki sesli mesajı dikkatlice okuyun; 3 çoktan seçmeli ve 2 açık uçlu soruyu (toplam 5 soru) yanıtlayın.',
          hint: 'Mesajı kimin bıraktığına, değişen saat ve yere, bir de neyi unutmaması gerektiğine dikkat edin.',
          passage: {
            type: 'voicemail',
            title: 'Voicemail – Recorded at 14:35 (From: Defne)',
            lines: [
              '“Hey Zeynep, it’s Defne! I called your mobile twice, but it went straight to voicemail. I guess your phone is out of battery or you’re still in piano class.',
              'I’m calling about our science club meeting tomorrow afternoon. Mr. Kara sent an email just ten minutes ago: the lab is being painted, so we are meeting in Room 204 instead of the science lab.',
              'The time is still 3:30 p.m., right after the last lesson. Also, please don’t forget to bring the posters we printed yesterday. Call me back or text me when you listen to this. See you tomorrow!”'
            ]
          },
          mcQuestions: [
            {
              prompt: 'Why did Defne leave a voicemail for Zeynep?',
              options: [
                { key: 'A', text: 'Because Zeynep didn’t answer her phone.' },
                { key: 'B', text: 'Because Defne lost Zeynep’s email address.' },
                { key: 'C', text: 'Because Mr. Kara cancelled the science club.' },
                { key: 'D', text: 'Because the school is closed tomorrow.' }
              ],
              answer: 'A'
            },
            {
              prompt: 'Where will the science club meet tomorrow?',
              options: [
                { key: 'A', text: 'In the piano classroom' },
                { key: 'B', text: 'In the science lab' },
                { key: 'C', text: 'In Room 204' },
                { key: 'D', text: 'In the school library' }
              ],
              answer: 'C'
            },
            {
              prompt: 'What does Defne ask Zeynep to bring?',
              options: [
                { key: 'A', text: 'Her phone charger' },
                { key: 'B', text: 'The printed posters' },
                { key: 'C', text: 'Some paint brushes' },
                { key: 'D', text: 'Her piano notebook' }
              ],
              answer: 'B'
            }
          ],
          openQuestions: [
            {
              prompt: 'Why can’t the students use the science lab tomorrow?',
              sample: 'Because the science lab is being painted.'
            },
            {
              prompt: 'What time is the science club meeting tomorrow?',
              sample: 'It is at 3:30 p.m. (right after the last lesson).'
            }
          ]
        },
        {
          id: 'unit4:ex14',
          number: 14,
          type: 'open-prompt',
          title: 'Gerçekçi SMS / Sesli Mesaj Yazma',
          instruction: 'Aşağıdaki 4 durum için kısa, kibar ve anlaşılır bir İngilizce SMS veya sesli mesaj yazın.',
          hint: 'Her mesajda kim olduğunu, neden yazdığını ve karşı taraftan ne istediğini belirt.',
          prompts: [
            '1. Otobüsü kaçırdın ve arkadaşınla buluşmaya 15 dakika geç kalacaksın. Ona kısa bir SMS yaz.',
            '2. Öğretmenin müsait değil. Sekretere proje ödevini yarın teslim edeceğini söyleyen bir mesaj bırak.',
            '3. Kuzenini aradın ama telesekretere düştü. Cumartesi günkü doğum günü partisi saatini (15:00) hatırlatan bir sesli mesaj yaz.',
            '4. Arkadaşın senin İngilizce defterini okulda unuttu. Yarın dersten önce getirip getiremeyeceğini soran bir SMS yaz.'
          ],
          sampleAnswer: '1. Hi Kerem, I missed the bus, so I will be 15 minutes late. Please wait for me at the café!\n2. Hello, this is Elif. Could you please tell Mr. Kaya that I will hand in my project tomorrow?\n3. Hi Can, it’s Mert. Just a quick reminder: the birthday party on Saturday starts at 3:00 p.m. Call me back if you need directions!\n4. Hey Ece, you left my English notebook in class today. Could you bring it before the first lesson tomorrow? Thanks!'
        },
        {
          id: 'unit4:ex15',
          number: 15,
          type: 'fill-blank',
          title: 'Boşluk Doldurma – leave / take / call back / tell / ask',
          instruction: 'Aşağıdaki 10 cümleyi kutudaki doğru fiillerle (gerekirse uygun zamanda) tamamlayın.',
          hint: 'Arayan kişi "leave", telefonu açan kişi "take" kullanır. "tell/ask + kişi + to V1" yapısına dikkat et.',
          wordBank: ['leave', 'take', 'call back', 'tell', 'ask'],
          items: [
            { prompt: 'He is not in his office right now. Would you like to ________ a message?', answer: 'leave' },
            { prompt: 'Good afternoon! She is busy at the moment. Can I ________ a message for her?', answer: 'take' },
            { prompt: 'I’m in a meeting now. Please wait; I will ________ in half an hour.', answer: 'call back' },
            { prompt: 'Could you ________ Ali that the football match starts at five?', answer: 'tell' },
            { prompt: 'Please ________ your brother to call me when he gets home.', answer: ['ask', 'tell'] },
            { prompt: 'Wait a second, let me get a pen so I can ________ your message.', answer: 'take' },
            { prompt: 'Nobody answered the phone, so I decided to ________ a voice message.', answer: 'leave' },
            { prompt: 'Did you ________ Mrs. Demir why you were absent yesterday?', answer: 'tell' },
            { prompt: 'My friend wasn’t available, so I asked his sister to ________ him to text me.', answer: ['ask', 'tell'] },
            { prompt: 'Thank you for calling. Mr. Aydın will ________ as soon as he returns.', answer: 'call back' }
          ]
        }
      ]
    },
    {
      id: 'unit4-sec4',
      shortTitle: '4. Plan ve Davetler',
      title: 'BÖLÜM 4 – BİLGİ İSTEME, PLAN YAPMA, KABUL VE RET (Inquiries & Arrangements)',
      subtitle: 'Bilgi sorma, davet etme, kabul etme, mazeret bildirerek reddetme ve gelecek planları için Present Continuous kullanımı.',
      lesson: {
        title: 'Davet Etme, Kabul / Ret ve Gelecek Planları (Present Continuous)',
        intro: 'Telefonda sıkça etkinlik bilgisi sorar, arkadaşlarımızı bir yere davet eder veya planlarımızı paylaşırız. Kesinleşmiş yakın gelecek planlarını anlatırken Present Continuous Tense (am/is/are + V-ing) kullanılır.',
        bullets: [
          'Bilgi İsteme (Inquiries): "What time does the film start?", "How much is a student ticket?", "Where is the exhibition?"',
          'Davet Etme (Invitations): "Would you like to go to the cinema?" / "How about going bowling?" / "Let’s meet at the park!" / "Shall we study together?"',
          'Kabul Etme (Accepting): "Sure, that sounds great!", "I’d love to!", "Yes, why not?", "Awesome! Count me in."',
          'Reddetme ve Mazeret (Refusing with Excuses): "I’d love to, but I’m visiting my grandparents.", "Sorry, I can’t. I have a piano lesson.", "Maybe another time, I’m busy."',
          'Gelecek Planları (Present Continuous for Future): "I’m meeting my friends on Saturday." / "We are flying to İzmir tomorrow morning." / "She is seeing the dentist at 4 p.m."'
        ],
        tables: [
          {
            title: 'Davet, Kabul, Ret ve Gelecek Planı Özeti',
            headers: ['İşlev', 'Kalıp / Örnek'],
            rows: [
              ['Davet Etme', 'Would you like to + V1? / How about + V-ing? / Let’s + V1!'],
              ['Kabul Etme', 'Sure! / I’d love to. / That sounds awesome! / Why not?'],
              ['Mazeretli Ret', 'I’m sorry, I can’t. I’m studying for my math test.'],
              ['Bilgi Sorma', 'What time does it open? / How much does it cost? / Is it free?'],
              ['Kesin Plan (Future)', 'I’m going to the museum on Sunday. / Are you doing anything tonight?']
            ]
          }
        ],
        visuals: [
          {
            type: 'dialogue',
            title: 'Örnek Diyalog – Hafta Sonu Planı Yapma',
            lines: [
              { speaker: 'Tuna', text: 'Hi Pelin! Are you doing anything on Saturday afternoon?' },
              { speaker: 'Pelin', text: 'Let me check my planner. I’m having a guitar lesson at 11 a.m., but I’m free after 2 p.m.' },
              { speaker: 'Tuna', text: 'Great! Would you like to go to the new science exhibition with me?' },
              { speaker: 'Pelin', text: 'I’d love to! What time does it open and how much are the tickets?' },
              { speaker: 'Tuna', text: 'It’s open until 6 p.m. and student tickets are only 40 TL. Let’s meet at the entrance at 2:30.' },
              { speaker: 'Pelin', text: 'That sounds awesome! See you on Saturday!' }
            ]
          }
        ],
        tip: '"How about / What about" yapısından sonra fiil mutlaka "-ing" alır (How about going...?). "Would you like to" ve "Let’s" yapılarından sonra ise fiil yalın (V1) gelir.',
        commonMistakes: [
          'Yanlış: "How about go to the cinema?" → Doğru: "How about going to the cinema?"',
          'Yanlış: "Would you like going?" → Doğru: "Would you like to go?"',
          'Yanlış: "I meet my friends tomorrow." (Kesin randevu/plan için) → Doğru: "I’m meeting my friends tomorrow."'
        ]
      },
      exercises: [
        {
          id: 'unit4:ex16',
          number: 16,
          type: 'choice',
          title: 'Davet, Kabul ve Ret Soruları',
          instruction: 'Her diyalog veya soru için dil bilgisi ve anlam bakımından en doğru seçeneği işaretleyin.',
          hint: 'Davet kalıplarının fiil şekillerine (-ing / to V1 / V1) ve kabul-ret mantığına dikkat edin.',
          items: [
            {
              id: 'inv1',
              prompt: 'A: "Would you like ________ to the jazz concert on Friday?" — B: "Sure, I’d love to!"',
              options: ['to come', 'coming', 'come', 'came'],
              answer: 'to come'
            },
            {
              id: 'inv2',
              prompt: 'A: "How about ________ a movie at my house tonight?"',
              options: ['watch', 'to watch', 'watching', 'watched'],
              answer: 'watching'
            },
            {
              id: 'inv3',
              prompt: 'A: "Let’s play tennis after school!" — B: "________ I have to finish my history project."',
              options: ['That sounds great!', 'I’d love to, but I can’t.', 'Sure, why not?', 'Awesome, count me in!'],
              answer: 'I’d love to, but I can’t.'
            },
            {
              id: 'inv4',
              prompt: 'A: "Are you doing anything on Sunday?" — B: "________ Why do you ask?"',
              options: ['No, nothing at all.', 'Yes, it costs 50 TL.', 'Hold the line, please.', 'It’s a wrong number.'],
              answer: 'No, nothing at all.'
            },
            {
              id: 'inv5',
              prompt: 'A: "Shall we meet at the bookshop at 4 o’clock?" — B: "________ See you there!"',
              options: ['I’m afraid I’m busy.', 'Sorry, maybe next time.', 'Yes, that’s a great idea!', 'I can’t make it.'],
              answer: 'Yes, that’s a great idea!'
            },
            {
              id: 'inv6',
              prompt: 'A: "Why don’t we ________ cycling in the park?"',
              options: ['go', 'going', 'to go', 'went'],
              answer: 'go'
            },
            {
              id: 'inv7',
              prompt: 'A: "I’m having a barbecue on Saturday. Would you like to join us?" — B: "________ What time does it start?"',
              options: ['Certainly! I’d love to.', 'Sorry, I’m visiting my aunt.', 'No, thanks. I’m full.', 'I’m afraid I can’t.'],
              answer: 'Certainly! I’d love to.'
            },
            {
              id: 'inv8',
              prompt: 'Hangisi kibar bir ret ve mazeret (refusal with excuse) ifadesidir?',
              options: ['No, I hate parks.', 'I’d love to, but I’m seeing the dentist.', 'Sure, let’s go!', 'What time does it start?'],
              answer: 'I’d love to, but I’m seeing the dentist.'
            },
            {
              id: 'inv9',
              prompt: 'A: "________ is a student ticket for the museum?" — B: "It’s 30 TL."',
              options: ['How many', 'How much', 'What time', 'Where'],
              answer: 'How much'
            },
            {
              id: 'inv10',
              prompt: 'A: "What are you doing tomorrow evening?" — B: "I ________ dinner with my grandparents."',
              options: ['am having', 'had', 'have had', 'was having'],
              answer: 'am having'
            }
          ]
        },
        {
          id: 'unit4:ex17',
          number: 17,
          type: 'fill-blank',
          title: 'Haftalık Ajanda – Present Continuous ile Gelecek Planları',
          instruction: 'Aşağıdaki haftalık ajandayı inceleyin ve 8 cümleyi Present Continuous (am / is / are + V-ing) kullanarak tamamlayın.',
          hint: 'Özne "he/she" ise "is + V-ing", "they/we" ise "are + V-ing", "I" ise "am + V-ing" kullanın.',
          visual: {
            type: 'agenda',
            title: 'Kaan’ın Haftalık Ajandası (Weekly Planner)',
            headers: ['Gün', 'Saat', 'Plan / Etkinlik'],
            rows: [
              ['Monday', '16:00', 'have a guitar lesson'],
              ['Tuesday', '17:30', 'play basketball with teammates'],
              ['Wednesday', '15:00', 'see the dentist'],
              ['Thursday', '18:00', 'study English with Ece'],
              ['Friday', '19:00', 'go to the cinema with family'],
              ['Saturday', '11:00', 'visit grandparents'],
              ['Saturday', '15:30', 'meet Mert at the café'],
              ['Sunday', '13:00', 'attend a robotics workshop']
            ]
          },
          items: [
            { prompt: 'On Monday at 16:00, Kaan ________ a guitar lesson. (have)', answer: ['is having', "'s having"] },
            { prompt: 'On Tuesday at 17:30, Kaan and his teammates ________ basketball. (play)', answer: 'are playing' },
            { prompt: 'On Wednesday afternoon, he ________ the dentist. (see)', answer: ['is seeing', "'s seeing"] },
            { prompt: 'On Thursday evening, Kaan and Ece ________ English together. (study)', answer: 'are studying' },
            { prompt: 'On Friday at 19:00, Kaan ________ to the cinema with his family. (go)', answer: ['is going', "'s going"] },
            { prompt: 'On Saturday morning, he ________ his grandparents. (visit)', answer: ['is visiting', "'s visiting"] },
            { prompt: 'On Saturday at 15:30, Kaan ________ Mert at the café. (meet)', answer: ['is meeting', "'s meeting"] },
            { prompt: 'On Sunday at 13:00, he ________ a robotics workshop. (attend)', answer: ['is attending', "'s attending"] }
          ]
        },
        {
          id: 'unit4:ex18',
          number: 18,
          type: 'open-prompt',
          title: 'Kabul Et ve Mazeretle Reddet (Accept & Refuse)',
          instruction: 'Aşağıdaki 8 davetin her biri için hem bir KABUL (Accept) hem de mazeretli kibar bir RET (Refuse + Excuse) cümlesi yazın.',
          hint: 'Kabul için "Sure, I’d love to!" / "That sounds great!", ret için "I’d love to, but I’m..." kalıbını kullanabilirsiniz.',
          prompts: [
            '1. "Would you like to go to the new amusement park on Saturday?"',
            '2. "How about studying for the science quiz together this afternoon?"',
            '3. "Let’s go bowling after school tomorrow!"',
            '4. "Shall we visit the Modern Art Museum on Sunday?"',
            '5. "Would you like to come to my birthday party at 5 p.m.?"',
            '6. "How about eating pizza at the mall tonight?"',
            '7. "Why don’t we watch the basketball final at my place?"',
            '8. "Let’s join the school coding club this Friday!"'
          ],
          sampleAnswer: '1. Accept: Sure, that sounds awesome! / Refuse: I’d love to, but I’m visiting my cousins on Saturday.\n2. Accept: Yes, that’s a great idea! / Refuse: Sorry, I can’t. I’m going to the dentist this afternoon.\n3. Accept: Awesome! Count me in. / Refuse: I’m afraid I can’t. I have basketball training tomorrow.\n4. Accept: I’d love to! What time should we meet? / Refuse: Maybe another time; I’m studying for my math exam.\n5. Accept: Certainly! Thanks for inviting me. / Refuse: Sorry, I can’t make it because we’re having a family dinner.\n6. Accept: Yum! Why not? / Refuse: I’d love to, but I’m finishing my English project tonight.\n7. Accept: Great idea! I’ll bring some snacks. / Refuse: I’m sorry, I have a guitar lesson at that time.\n8. Accept: Sure, let’s sign up together! / Refuse: I’d like to, but I’m attending the chess club on Fridays.'
        },
        {
          id: 'unit4:ex19',
          number: 19,
          type: 'fill-blank',
          title: 'Etkinlik Afişinden Bilgi İsteme ve Yanıtlama',
          instruction: 'Aşağıdaki sinema ve müze etkinlik afişini inceleyin; bilgi isteme diyaloglarındaki 6 boşluğu afişe göre doldurun.',
          hint: 'Afişteki gün, saat, ücret, telefon numarası ve yer bilgilerini dikkatlice okuyun.',
          visual: {
            type: 'poster',
            title: 'CITY SCIENCE & SPACE MUSEUM — SPECIAL WEEKEND SHOW',
            lines: [
              'Event: "Journey to Mars" 3D Planetarium Film & Robotics Exhibition',
              'Days: Saturday & Sunday (Closed on Mondays)',
              'Opening Hours: 10:00 a.m. – 6:00 p.m.',
              '3D Film Showtimes: 11:30 a.m. | 2:00 p.m. | 4:30 p.m.',
              'Tickets: Students 45 TL | Adults 90 TL (Free for children under 7)',
              'Location: Cumhuriyet Avenue, No: 24 (Next to Central Park)',
              'Info & Booking Line: 0216 555 80 90'
            ]
          },
          items: [
            { prompt: 'Caller: "What is the name of the 3D film?" — Staff: "It is called ________."', answer: ['Journey to Mars', '"Journey to Mars"'] },
            { prompt: 'Caller: "Is the museum open on Mondays?" — Staff: "No, we are ________ on Mondays."', answer: 'closed' },
            { prompt: 'Caller: "What time does the museum open?" — Staff: "It opens at ________."', answer: ['10:00 a.m.', '10:00 am', '10:00'] },
            { prompt: 'Caller: "How much is a student ticket?" — Staff: "It is ________."', answer: ['45 TL', '45'] },
            { prompt: 'Caller: "Where is the museum located?" — Staff: "On Cumhuriyet Avenue, next to ________."', answer: 'Central Park' },
            { prompt: 'Caller: "What time is the last 3D film show?" — Staff: "The last show is at ________."', answer: ['4:30 p.m.', '4:30 pm', '4:30'] }
          ]
        },
        {
          id: 'unit4:ex20',
          number: 20,
          type: 'roleplay',
          title: 'İkili Telefon Görüşmesi Rol Yapma (Pair Roleplay)',
          instruction: 'Bir arkadaşınızla (veya kendi kendinize iki rolü sırayla okuyarak) aşağıdaki 4 telefon senaryosunu canlandırın.',
          hint: 'Konuşmayı açarken "Hello, this is...", bekletirken "Hold on...", kapatırken "Talk to you later / Goodbye" kullanmayı unutmayın.',
          cards: [
            {
              title: 'Hafta Sonu Sinema Daveti',
              roleA: 'Arkadaşını arayıp Cumartesi saat 15:00’te yeni bilim kurgu filmine davet et. Bilet fiyatını ve buluşma yerini söyle.',
              roleB: 'Cumartesi 15:00’te piyano dersin olduğu için kibar bir mazeretle reddet; Pazar günü 14:00 için yeni bir öneri sun.'
            },
            {
              title: 'Doktor Randevusu Alma (Resmi)',
              roleA: 'Klinik sekreterisin. Telefonu resmi şekilde aç, arayanın adını ve telefon numarasını al, Çarşamba 16:30 için randevu öner.',
              roleB: 'Diş hekimi Dr. Kaya’dan randevu almak istiyorsun. Kendini "This is..." ile tanıt ve önerilen saati kabul et.'
            },
            {
              title: 'Mesaj Bırakma (Ev Telefonu)',
              roleA: 'Arkadaşının evini arıyorsun ama kardeşi açıyor. Arkadaşın dışarıda. Ona yarınki proje sunumu için sunum kartlarını getirmesini söyleyen bir mesaj bırak.',
              roleB: 'Telefonu aç, kardeşinin şu an evde olmadığını söyle, mesajı ve arayanın telefon numarasını not al.'
            },
            {
              title: 'Müze Hakkında Bilgi İsteme',
              roleA: 'Şehir Tarih Müzesi’ni arıyorsun. Açılış saatlerini, öğrenci bilet ücretini ve rehberli tur olup olmadığını sor.',
              roleB: 'Müze görevlisisin. Müzenin 09:30–17:30 arası açık olduğunu, öğrenci biletinin 40 TL olduğunu ve her saat başı ücretsiz tur olduğunu söyle.'
            }
          ]
        }
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sections };
  }
  if (global) {
    global.IngilizceApp = global.IngilizceApp || {};
    global.IngilizceApp.Data = global.IngilizceApp.Data || {};
    global.IngilizceApp.Data.unit4 = global.IngilizceApp.Data.unit4 || {
      id: 'unit4',
      title: 'Unit 4: On the Phone',
      subtitle: 'Telefonda – Görüşmeler, Mesajlar ve Planlar',
      sections: []
    };
    global.IngilizceApp.Data.unit4.sections.push(...sections);
  }
})(typeof window !== 'undefined' ? window : globalThis);

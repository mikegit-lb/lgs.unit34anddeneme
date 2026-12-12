(function (global) {
  'use strict';

  const sections = [
    {
      id: 'unit4-sec1',
      shortTitle: '1. Kelimeler',
      title: 'BÖLÜM 1 – KELİMELER (Vocabulary)',
      subtitle: 'Telefon fiilleri, deyimsel fiiller (phrasal verbs), telefonla ilgili isimler ve durum ifadeleri.',
      lesson: {
        title: 'Unit 4: On the Phone – Temel Kelime Listesi',
        intro: 'Bu bölümde telefon görüşmelerinde en sık kullanılan fiilleri, phrasal verb yapılarını, isimleri ve hat/cihaz durum ifadelerini öğreneceğiz. LGS sorularında özellikle phrasal verb anlamları ve telefon ekranı durum ifadeleri sıkça sorulur.',
        tables: [
          {
            title: 'A) Telefon Fiilleri ve Deyimsel Fiiller (Verbs & Phrasal Verbs)',
            headers: ['İngilizce', 'Türkçe', 'Örnek Cümle'],
            rows: [
              ['call', 'aramak', 'I will call you after school.'],
              ['ring', 'çalmak (telefon)', 'My phone is ringing in the living room.'],
              ['dial', 'numara çevirmek / tuşlamak', 'Please dial 112 in an emergency.'],
              ['answer', 'cevaplamak / açmak', 'Can you answer the phone, please?'],
              ['hang up', 'telefonu kapatmak', 'Don’t hang up! I have one more question.'],
              ['hold on', 'hatta beklemek', 'Hold on a second, I’ll get my notebook.'],
              ['hang on', 'beklemek (hatta kalmak)', 'Hang on! Let me check if Deniz is here.'],
              ['call back', 'geri aramak', 'She is busy now; she will call you back later.'],
              ['pick up', 'telefonu açmak / kaldırmak', 'I called him twice, but he didn’t pick up.'],
              ['speak up', 'sesli konuşmak / sesini yükseltmek', 'Could you speak up? I can’t hear you well.'],
              ['cut off', 'hattı kesmek / bağlantıyı koparmak', 'The signal was weak and we got cut off.'],
              ['get through', 'bağlanmak / ulaşmak', 'I tried calling the clinic, but I couldn’t get through.'],
              ['put through', 'başka bir hatta bağlamak', 'Hold the line, please. I’ll put you through to Mr. Kaya.'],
              ['text', 'mesaj yazmak / göndermek', 'Text me when you arrive at the station.']
            ]
          },
          {
            title: 'B) Telefonla İlgili İsimler (Nouns)',
            headers: ['İngilizce', 'Türkçe', 'Örnek Cümle'],
            rows: [
              ['mobile phone', 'cep telefonu', 'Don’t forget to turn off your mobile phone in class.'],
              ['landline', 'sabit hat / ev telefonu', 'My grandmother still uses a landline at home.'],
              ['phone number', 'telefon numarası', 'Could you give me your new phone number?'],
              ['area code', 'alan kodu', 'What is the area code for Ankara?'],
              ['message', 'mesaj / ileti', 'Can I leave a message for Mrs. Demir?'],
              ['text message', 'kısa mesaj (SMS)', 'I sent you a text message about the project.'],
              ['voice message', 'sesli mesaj', 'He left a short voice message on my phone.'],
              ['voicemail', 'sesli posta (telesekreter)', 'You have two new messages in your voicemail.'],
              ['phone booth', 'telefon kulübesi', 'There is an old red phone booth near the square.'],
              ['operator', 'santral görevlisi / operatör', 'Press zero to speak to the operator.'],
              ['receiver', 'ahize', 'She picked up the receiver and said hello.'],
              ['battery', 'pil / batarya', 'My phone battery is very low today.'],
              ['signal', 'sinyal / çekim gücü', 'There is no signal in the elevator.']
            ]
          },
          {
            title: 'C) Durum İfadeleri (Status Expressions)',
            headers: ['İngilizce', 'Türkçe', 'Örnek Cümle'],
            rows: [
              ['busy / engaged', 'meşgul (hat)', 'I tried to call the doctor, but the line was engaged.'],
              ['out of order', 'bozuk / çalışmıyor', 'The public phone is out of order.'],
              ['wrong number', 'yanlış numara', 'I’m sorry, I think you have the wrong number.'],
              ['out of battery', 'şarjı bitmiş', 'My phone is out of battery; I need a charger.'],
              ['no signal', 'sinyal yok / çekmiyor', 'We are in the mountains and there is no signal.'],
              ['bad line', 'kötü hat / parazitli hat', 'Sorry, it’s a bad line. Can you repeat that?']
            ]
          },
          {
            title: 'D) Phrasal Verbs Hızlı Özet Tablosu',
            headers: ['Phrasal Verb', 'Eş / Yakın Anlam', 'Türkçe Anlamı'],
            rows: [
              ['hold on / hang on', 'wait a moment', 'hatta beklemek'],
              ['pick up', 'answer the phone', 'telefonu açmak'],
              ['hang up', 'end the call', 'telefonu kapatmak'],
              ['call back', 'return a call', 'geri aramak'],
              ['put through', 'connect to someone', 'başka birine bağlamak'],
              ['get through', 'reach by phone', 'ulaşmak / bağlanmak'],
              ['speak up', 'talk louder', 'daha yüksek sesle konuşmak'],
              ['cut off', 'disconnect', 'hattın kesilmesi']
            ]
          }
        ],
        tip: 'LGS sorularında "engaged" kelimesi "busy" ile, "hang on" ise "hold on" ile eş anlamlı kullanılır. Ayrıca "pick up" (açmak) ve "hang up" (kapatmak) zıt anlamlıdır.',
        commonMistakes: [
          'Yanlış: "Close the phone." → Doğru: "Hang up the phone." (Görüşmeyi bitirmek için "hang up" kullanılır.)',
          'Yanlış: "Open the phone." → Doğru: "Answer the phone." veya "Pick up the phone."',
          'Yanlış: "Wait on the phone." → Doğru: "Hold on." / "Hang on." / "Hold the line."'
        ]
      },
      exercises: [
        {
          id: 'unit4:ex1',
          number: 1,
          type: 'matching',
          title: 'Phrasal Verbs Eşleştirme',
          instruction: 'Soldaki telefonla ilgili deyimsel fiilleri (phrasal verbs) sağdaki doğru Türkçe anlamlarıyla eşleştirin.',
          hint: 'Zıt anlamlıları birlikte düşün: pick up ↔ hang up, get through ↔ cut off.',
          pairs: [
            { id: 'p1', left: 'hang up', rightKey: 'D', right: 'telefonu kapatmak' },
            { id: 'p2', left: 'hold on', rightKey: 'G', right: 'hatta beklemek' },
            { id: 'p3', left: 'call back', rightKey: 'A', right: 'geri aramak' },
            { id: 'p4', left: 'pick up', rightKey: 'J', right: 'telefonu açmak' },
            { id: 'p5', left: 'speak up', rightKey: 'C', right: 'yüksek sesle konuşmak' },
            { id: 'p6', left: 'cut off', rightKey: 'I', right: 'hattı kesmek / bağlantı kopmak' },
            { id: 'p7', left: 'get through', rightKey: 'B', right: 'ulaşmak / bağlanmak' },
            { id: 'p8', left: 'put through', rightKey: 'F', right: 'başka bir hatta bağlamak' },
            { id: 'p9', left: 'hang on', rightKey: 'E', right: 'bir saniye beklemek' },
            { id: 'p10', left: 'dial a number', rightKey: 'H', right: 'numara çevirmek' }
          ],
          rightOrder: [
            { key: 'A', text: 'geri aramak' },
            { key: 'B', text: 'ulaşmak / bağlanmak' },
            { key: 'C', text: 'yüksek sesle konuşmak' },
            { key: 'D', text: 'telefonu kapatmak' },
            { key: 'E', text: 'bir saniye beklemek' },
            { key: 'F', text: 'başka bir hatta bağlamak' },
            { key: 'G', text: 'hatta beklemek' },
            { key: 'H', text: 'numara çevirmek' },
            { key: 'I', text: 'hattı kesmek / bağlantı kopmak' },
            { key: 'J', text: 'telefonu açmak' }
          ]
        },
        {
          id: 'unit4:ex2',
          number: 2,
          type: 'fill-blank',
          title: 'Boşluk Doldurma – Telefon Kelimeleri',
          instruction: 'Kelime kutusundaki ifadeleri kullanarak aşağıdaki cümleleri tamamlayın.',
          hint: 'Cümlenin anlamından bir cihaz mı, hat durumu mu yoksa eylem mi gerektiğini belirleyin.',
          wordBank: [
            'engaged',
            'voicemail',
            'speak up',
            'wrong number',
            'put through',
            'out of order',
            'dial',
            'battery',
            'cut off',
            'signal'
          ],
          items: [
            { prompt: 'Please ________ the area code before the phone number.', answer: 'dial' },
            { prompt: 'I called the ticket office three times, but the line was always ________.', answer: ['engaged', 'busy'] },
            { prompt: 'Sorry, I can barely hear you. Could you ________, please?', answer: 'speak up' },
            { prompt: 'My mobile phone is almost out of ________, so I must charge it soon.', answer: 'battery' },
            { prompt: 'Hold the line, please. Ask the operator to ________ the call to the manager.', answer: 'put through' },
            { prompt: 'There is no ________ in this underground tunnel, so I cannot call anyone.', answer: 'signal' },
            { prompt: 'We were talking about the trip when the line suddenly got ________.', answer: 'cut off' },
            { prompt: 'The payphone at the corner is ________; it doesn’t work at all.', answer: 'out of order' },
            { prompt: 'She didn’t answer, so I left a short message on her ________.', answer: 'voicemail' },
            { prompt: 'There is no one named Kerem here. I think you dialled the ________.', answer: 'wrong number' }
          ]
        },
        {
          id: 'unit4:ex3',
          number: 3,
          type: 'odd-one-out',
          title: 'Farklı Olanı Bul (Odd One Out)',
          instruction: 'Her satırda anlam veya tür bakımından diğerlerinden farklı olan kelimeyi seçin.',
          hint: 'Kelimelerin cihaz, fiil, durum ifadesi veya mesaj türü olup olmadığına dikkat edin.',
          items: [
            { id: 'o1', prompt: 'Hangisi diğerlerinden farklıdır?', options: ['mobile phone', 'landline', 'phone booth', 'speak up'], answer: 'speak up' },
            { id: 'o2', prompt: 'Hangisi diğerlerinden farklıdır?', options: ['busy', 'engaged', 'out of order', 'receiver'], answer: 'receiver' },
            { id: 'o3', prompt: 'Hangisi diğerlerinden farklıdır?', options: ['text message', 'voice message', 'voicemail', 'area code'], answer: 'area code' },
            { id: 'o4', prompt: 'Hangisi diğerlerinden farklıdır?', options: ['hold on', 'hang on', 'wait a moment', 'hang up'], answer: 'hang up' },
            { id: 'o5', prompt: 'Hangisi diğerlerinden farklıdır?', options: ['call', 'dial', 'ring', 'battery'], answer: 'battery' },
            { id: 'o6', prompt: 'Hangisi diğerlerinden farklıdır?', options: ['no signal', 'bad line', 'out of battery', 'operator'], answer: 'operator' },
            { id: 'o7', prompt: 'Hangisi diğerlerinden farklıdır?', options: ['pick up', 'answer', 'put through', 'wrong number'], answer: 'wrong number' },
            { id: 'o8', prompt: 'Hangisi diğerlerinden farklıdır?', options: ['caller', 'operator', 'receiver', 'customer'], answer: 'receiver' }
          ]
        },
        {
          id: 'unit4:ex4',
          number: 4,
          type: 'crossword',
          title: 'Telefon Kelime Bulmacası (Crossword)',
          instruction: 'İngilizce ipuçlarını okuyun ve her biri tek kelimeden oluşan doğru karşılığı yazın.',
          hint: 'Tüm cevaplar tek kelimedir (boşluk içermez).',
          items: [
            { id: 'c1', clue: 'To press the numbers on a phone to make a call.', answer: 'dial' },
            { id: 'c2', clue: 'A phone connected by wires inside a house or office.', answer: 'landline' },
            { id: 'c3', clue: 'Another word for "busy" when a phone line is in use.', answer: 'engaged' },
            { id: 'c4', clue: 'The power source inside a mobile phone.', answer: 'battery' },
            { id: 'c5', clue: 'An electronic system that records spoken messages when you cannot answer.', answer: 'voicemail' },
            { id: 'c6', clue: 'The sound a telephone makes when someone is calling you.', answer: 'ring' },
            { id: 'c7', clue: 'The person who connects calls at a company or switchboard.', answer: 'operator' },
            { id: 'c8', clue: 'The part of a traditional telephone that you hold to your ear.', answer: 'receiver' },
            { id: 'c9', clue: 'To send a written message using a mobile phone.', answer: 'text' },
            { id: 'c10', clue: 'The connection bars on your mobile screen showing network strength.', answer: 'signal' },
            { id: 'c11', clue: 'Information or a note left for someone who is not available.', answer: 'message' },
            { id: 'c12', clue: 'To pick up the phone and speak when it rings.', answer: 'answer' }
          ]
        },
        {
          id: 'unit4:ex5',
          number: 5,
          type: 'visual-choice',
          title: 'Telefon Ekranını Oku (Visual Choice)',
          instruction: 'Her telefon ekranındaki görseli inceleyin ve durumu en doğru ifade eden seçeneği işaretleyin.',
          hint: 'Üstteki sinyal çubuğu, pil yüzdesi ve ekrandaki uyarı metnine dikkat edin.',
          items: [
            {
              id: 'v1',
              prompt: 'Bu telefon ekranı hangi durumu göstermektedir?',
              visual: {
                type: 'phone-screen',
                signal: '4G',
                time: '10:15',
                battery: '78%',
                icon: '🔴',
                heading: 'Line Busy',
                body: 'User is on another call. Please try again later.'
              },
              options: ['The line is engaged.', 'There is no signal.', 'It is a wrong number.', 'The phone is out of battery.'],
              answer: 'The line is engaged.'
            },
            {
              id: 'v2',
              prompt: 'Bu telefon ekranına göre sorun nedir?',
              visual: {
                type: 'phone-screen',
                signal: 'No Service',
                time: '13:40',
                battery: '62%',
                icon: '📵',
                heading: 'No Signal',
                body: 'Cannot connect to the mobile network.'
              },
              options: ['The caller hung up.', 'There is no signal.', 'The line is busy.', 'A new message arrived.'],
              answer: 'There is no signal.'
            },
            {
              id: 'v3',
              prompt: 'Bu ekranda telefonun durumu nedir?',
              visual: {
                type: 'phone-screen',
                signal: '4G',
                time: '19:05',
                battery: '1%',
                icon: '🪫',
                heading: 'Battery Critically Low',
                body: 'Shutting down in 5 seconds...'
              },
              options: ['The phone is out of battery.', 'The phone is out of order.', 'The line is engaged.', 'You have a voicemail.'],
              answer: 'The phone is out of battery.'
            },
            {
              id: 'v4',
              prompt: 'Ekrandaki bildirim ne anlama geliyor?',
              visual: {
                type: 'phone-screen',
                signal: '5G',
                time: '16:22',
                battery: '90%',
                icon: '📞',
                heading: '2 Missed Calls',
                body: 'Mom (15:50) • Can (16:10)'
              },
              options: ['You didn’t pick up two calls.', 'Your phone has no signal.', 'You dialled the wrong number.', 'The operator put you through.'],
              answer: 'You didn’t pick up two calls.'
            },
            {
              id: 'v5',
              prompt: 'Bu ekranda kullanıcıya ne bildiriliyor?',
              visual: {
                type: 'phone-screen',
                signal: '4G',
                time: '11:30',
                battery: '54%',
                icon: '🎙️',
                heading: '1 New Voicemail',
                body: 'From: Dr. Yılmaz’s Office (0:28)'
              },
              options: ['Someone left a voice message.', 'The phone booth is broken.', 'The call was cut off.', 'The battery is full.'],
              answer: 'Someone left a voice message.'
            },
            {
              id: 'v6',
              prompt: 'Aşağıdaki ekranda yaşanan problem hangisidir?',
              visual: {
                type: 'phone-screen',
                signal: '4G',
                time: '09:12',
                battery: '81%',
                icon: '❓',
                heading: 'Unknown Number',
                body: '“Sorry, there is no Ahmet here.”'
              },
              options: ['It is a wrong number.', 'There is no signal.', 'The line is engaged.', 'The phone is out of battery.'],
              answer: 'It is a wrong number.'
            }
          ]
        }
      ]
    },
    {
      id: 'unit4-sec2',
      shortTitle: '2. Telefon İfadeleri',
      title: 'BÖLÜM 2 – TELEFON KONUŞMASI BAŞLATMA VE BİTİRME (Phone Expressions)',
      subtitle: 'Telefonu açma, kendini tanıtma, birini isteme, bekletme, müsait olmama durumları ve resmi/günlük ifadeler.',
      lesson: {
        title: 'Telefon Görüşmesi Kalıpları (Formal & Informal)',
        intro: 'İngilizcede telefon konuşmalarının kendine özgü kalıpları vardır. Özellikle kendini tanıtırken "I am..." yerine "This is..." kullanmak ve resmi (formal) ile günlük (informal) ifadeleri ayırt etmek LGS’de çok önemlidir.',
        bullets: [
          'Telefonu Açma: "Hello!", "Good morning, Star Clinic. How can I help you?", "Ali speaking."',
          'Kendini Tanıtma: "Hello, this is Ali." / "Hi, it’s Elif." / "This is Mr. Kaya calling." (Telefonda "I am Ali" DENMEZ!)',
          'Birini İsteme: "May I speak to Mr. Demir, please?" (Formal) / "Can I talk to Ece?" / "Is Mert there?" (Informal)',
          'Kimin Aradığını Sorma: "Who is calling, please?" (Formal) / "May I ask who is calling?" / "Who’s this?" (Informal)',
          'Hatta Bekletme: "Hold on a moment, please." / "Hold the line, please. I’ll put you through." / "Hang on a second."',
          'Kişi Müsait Değilse: "I’m afraid he is not available at the moment." / "She is out right now." / "He is in a meeting."',
          'Görüşmeyi Bitirme: "Thank you for calling. Goodbye." (Formal) / "Talk to you later. Bye!" / "See you soon!" (Informal)'
        ],
        tables: [
          {
            title: 'Resmi (Formal) ve Günlük (Informal) Telefon İfadeleri Karşılaştırması',
            headers: ['Durum', 'Resmi (Formal)', 'Günlük (Informal)'],
            rows: [
              ['Açılış', 'Good morning, Atlas Hotel. How may I help you?', 'Hello? / Hi there!'],
              ['Kendini Tanıtma', 'This is Zeynep Arslan calling.', 'Hi, it’s Zeynep.'],
              ['Birini İsteme', 'Could I speak to Mr. Yılmaz, please?', 'Is Kerem in? / Can I talk to Kerem?'],
              ['Arayanı Sorma', 'May I ask who is calling, please?', 'Who’s calling? / Who’s this?'],
              ['Bekletme', 'One moment, please. I’ll put you through.', 'Hang on a sec!'],
              ['Müsait Değil', 'I’m afraid she is not available right now.', 'Sorry, she’s out at the moment.'],
              ['Vedalaşma', 'Thank you for calling. Have a nice day.', 'Bye! Talk to you later!']
            ]
          }
        ],
        visuals: [
          {
            type: 'dialogue',
            title: 'Örnek Diyalog 1 – Resmi Görüşme (Formal Call)',
            lines: [
              { speaker: 'Secretary', text: 'Good afternoon, Green Tech Office. How may I help you?' },
              { speaker: 'Mr. Aydın', text: 'Good afternoon. This is Murat Aydın calling. May I speak to Ms. Korkmaz, please?' },
              { speaker: 'Secretary', text: 'Hold the line a moment, please. I’ll check if she is available.' },
              { speaker: 'Mr. Aydın', text: 'Thank you.' },
              { speaker: 'Secretary', text: 'I’m afraid she is in a meeting right now. Would you like to leave a message?' },
              { speaker: 'Mr. Aydın', text: 'Yes, please. Could you tell her to call me back this afternoon?' },
              { speaker: 'Secretary', text: 'Certainly, Mr. Aydın. I’ll give her your message. Goodbye.' }
            ]
          },
          {
            type: 'dialogue',
            title: 'Örnek Diyalog 2 – Günlük Görüşme (Informal Call)',
            lines: [
              { speaker: 'Beren', text: 'Hello?' },
              { speaker: 'Kaan', text: 'Hi Beren! It’s Kaan. Is your brother there?' },
              { speaker: 'Beren', text: 'Hang on a second, Kaan. I’ll get him. ... Sorry, he’s taking a shower right now.' },
              { speaker: 'Kaan', text: 'No problem. Tell him to text me when he’s free, okay?' },
              { speaker: 'Beren', text: 'Sure! Talk to you later, Kaan.' },
              { speaker: 'Kaan', text: 'Thanks, Beren. Bye!' }
            ]
          }
        ],
        tip: '"May I / Could I speak to...?" ve "I’m afraid..." kalıpları daima resmi (formal) ve kibar ifadelerdir. Arkadaşlarla konuşurken "Hi, it’s...", "Hang on a sec" ve "Talk to you later" kullanılır.',
        commonMistakes: [
          'Yanlış: "Hello, I am Ayşe." → Doğru: "Hello, this is Ayşe." / "Hi, it’s Ayşe."',
          'Yanlış: "Who are you?" → Doğru: "Who is calling, please?" (Telefonda "Who are you?" kaba kabul edilir.)',
          'Yanlış: "Can I speak with Ali?" yerine en doğal kalıp: "Can I speak to Ali, please?"'
        ]
      },
      exercises: [
        {
          id: 'unit4:ex6',
          number: 6,
          type: 'choice',
          title: 'En Uygun Yanıtı Seç (Best Reply)',
          instruction: 'Her telefon konuşması durumuna en uygun cevabı seçin.',
          hint: 'Karşı tarafın ne sorduğuna (kim arıyor, biri orada mı, bekletme mi) dikkat edin.',
          items: [
            {
              id: 'r1',
              prompt: 'Caller: "Hello, may I speak to Mrs. Kaya, please?" — Secretary: "________"',
              options: ['Hold on a moment, I’ll put you through.', 'Yes, I am a student.', 'Hang up the phone, please.', 'See you tomorrow!'],
              answer: 'Hold on a moment, I’ll put you through.'
            },
            {
              id: 'r2',
              prompt: 'Receiver: "Hello, who is calling, please?" — Caller: "________"',
              options: ['This is Selin Demir.', 'I am fine, thank you.', 'She is not available.', 'Hold the line, please.'],
              answer: 'This is Selin Demir.'
            },
            {
              id: 'r3',
              prompt: 'Caller: "Is Tuna there?" — Sister: "________ He went to the library."',
              options: ['I’m sorry, he is out at the moment.', 'Yes, speaking.', 'Hold on, I’ll call him.', 'You have the wrong area code.'],
              answer: 'I’m sorry, he is out at the moment.'
            },
            {
              id: 'r4',
              prompt: 'Caller: "Could you speak up, please? ________"',
              options: ['It’s a very bad line.', 'I’ll put you through.', 'This is Berk calling.', 'Thank you for calling.'],
              answer: 'It’s a very bad line.'
            },
            {
              id: 'r5',
              prompt: 'Caller: "Hello, can I speak to Dr. Arslan?" — Receptionist: "________ Would you like to leave a message?"',
              options: ['I’m afraid he is busy right now.', 'Yes, I’ll get him now.', 'Hi, it’s Dr. Arslan.', 'Wait a minute, he is coming.'],
              answer: 'I’m afraid he is busy right now.'
            },
            {
              id: 'r6',
              prompt: 'Caller: "Hello, is this 555-2341? Can I talk to Emre?" — Receiver: "________ There is no Emre here."',
              options: ['I think you have the wrong number.', 'Hold on, I’ll get him.', 'He will call you back.', 'May I ask who is calling?'],
              answer: 'I think you have the wrong number.'
            },
            {
              id: 'r7',
              prompt: 'Friend: "Thanks for the info, Defne! Talk to you later." — Defne: "________"',
              options: ['You’re welcome! Bye!', 'Hold the line, please.', 'May I ask who is calling?', 'This is Defne speaking.'],
              answer: 'You’re welcome! Bye!'
            },
            {
              id: 'r8',
              prompt: 'Secretary: "Good morning, City Dental Clinic. ________"',
              options: ['How may I help you?', 'Who are you?', 'Hang on a sec!', 'Call me back!'],
              answer: 'How may I help you?'
            },
            {
              id: 'r9',
              prompt: 'Caller: "Can I speak to Yiğit, please?" — Yiğit (picking up): "________"',
              options: ['Speaking! How are you?', 'He is not here right now.', 'I’ll put you through.', 'Please leave a message.'],
              answer: 'Speaking! How are you?'
            },
            {
              id: 'r10',
              prompt: 'Caller: "I’m sorry to call so late, but it’s urgent." — Friend: "________ What happened?"',
              options: ['Don’t worry, it’s totally fine.', 'The line is out of order.', 'Wrong number, goodbye.', 'I’m afraid I’m out.'],
              answer: 'Don’t worry, it’s totally fine.'
            }
          ]
        },
        {
          id: 'unit4:ex7',
          number: 7,
          type: 'ordering',
          title: 'Karışık Telefon Diyaloglarını Sırala',
          instruction: 'Aşağıdaki 3 karışık telefon görüşmesinin satırlarını yukarı/aşağı oklarla doğru sıraya dizin.',
          hint: 'Önce açılış ve selamlama, sonra kimin istendiği, ardından durum/cevap ve en son vedalaşma gelir.',
          sets: [
            {
              id: 'ord1',
              title: 'Diyalog 1 – Arkadaşı Arama (6 Satır)',
              steps: [
                { id: 'a1', text: 'Ece: Hello?' },
                { id: 'a2', text: 'Mert: Hi Ece, it’s Mert. Is Arda there?' },
                { id: 'a3', text: 'Ece: Hang on a second, Mert. Let me check.' },
                { id: 'a4', text: 'Ece: Sorry, he’s walking the dog right now.' },
                { id: 'a5', text: 'Mert: Okay, please tell him to call me back.' },
                { id: 'a6', text: 'Ece: Sure, I will. Bye, Mert!' }
              ],
              initialOrder: ['a3', 'a1', 'a5', 'a2', 'a6', 'a4'],
              expectedOrder: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6']
            },
            {
              id: 'ord2',
              title: 'Diyalog 2 – Ofisi Arama (7 Satır)',
              steps: [
                { id: 'b1', text: 'Secretary: Good morning, Star Travel. How may I help you?' },
                { id: 'b2', text: 'Ms. Aksoy: Good morning. This is Leyla Aksoy. May I speak to Mr. Tan?' },
                { id: 'b3', text: 'Secretary: Hold the line, please. I’ll put you through.' },
                { id: 'b4', text: 'Secretary: I’m sorry, Ms. Aksoy. His line is engaged at the moment.' },
                { id: 'b5', text: 'Ms. Aksoy: Oh, I see. Could you ask him to call me at 3 p.m.?' },
                { id: 'b6', text: 'Secretary: Certainly. I’ll leave a note on his desk.' },
                { id: 'b7', text: 'Ms. Aksoy: Thank you very much. Goodbye.' }
              ],
              initialOrder: ['b2', 'b4', 'b1', 'b6', 'b3', 'b7', 'b5'],
              expectedOrder: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7']
            },
            {
              id: 'ord3',
              title: 'Diyalog 3 – Kötü Hat Sorunu (6 Satır)',
              steps: [
                { id: 'c1', text: 'Deniz: Hello, Deniz speaking.' },
                { id: 'c2', text: 'Cem: Hi Deniz, this is Cem. Are we meeting at four?' },
                { id: 'c3', text: 'Deniz: Sorry, it’s a bad line. Could you speak up, please?' },
                { id: 'c4', text: 'Cem: I said, are we meeting at four o’clock at the café?' },
                { id: 'c5', text: 'Deniz: Oh, yes! Four o’clock is great for me.' },
                { id: 'c6', text: 'Cem: Awesome! See you there, bye!' }
              ],
              initialOrder: ['c4', 'c1', 'c6', 'c3', 'c2', 'c5'],
              expectedOrder: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']
            }
          ]
        },
        {
          id: 'unit4:ex8',
          number: 8,
          type: 'categorize',
          title: 'Formal mı Informal mı? (Sınıflandırma)',
          instruction: 'Aşağıdaki 10 telefon ifadesini Resmi (Formal) veya Günlük (Informal) kategorisine yerleştirin.',
          hint: '"May I", "Could I", "I’m afraid", "Certainly" gibi ifadeler Formal; kısaltmalar ("sec", "Hi", "Who’s this") Informal’dır.',
          categories: ['Formal', 'Informal'],
          items: [
            { word: 'May I speak to Mr. Kaya, please?', category: 'Formal' },
            { word: 'Hi, it’s Emre!', category: 'Informal' },
            { word: 'I’m afraid she is not available right now.', category: 'Formal' },
            { word: 'Hang on a sec!', category: 'Informal' },
            { word: 'Could you hold the line, please?', category: 'Formal' },
            { word: 'Is Defne there?', category: 'Informal' },
            { word: 'May I ask who is calling?', category: 'Formal' },
            { word: 'Talk to you later, bye!', category: 'Informal' },
            { word: 'Thank you for calling. Have a nice day.', category: 'Formal' },
            { word: 'Who’s this?', category: 'Informal' }
          ]
        },
        {
          id: 'unit4:ex9',
          number: 9,
          type: 'error-correction',
          title: 'Telefon İngilizcesi Hatalarını Düzelt (Error Correction)',
          instruction: 'Aşağıdaki cümlelerde yapılan yaygın telefon İngilizcesi hatalarını düzelterek doğru cümleyi yazın.',
          hint: 'Telefonda "I am..." yerine "This is...", "close the phone" yerine "hang up", "Who are you?" yerine "Who is calling?" kullanılır.',
          items: [
            { prompt: 'Hatalı: "Hello, I am Ayşe." (Kendini telefonda tanıtırken)', answer: ['Hello, this is Ayşe', 'Hello, this is Ayşe.', 'This is Ayşe', 'This is Ayşe.'] },
            { prompt: 'Hatalı: "Who are you?" (Arayanın kim olduğunu kibar sorarken)', answer: ['Who is calling, please?', 'Who is calling?', 'May I ask who is calling?', 'Who is calling'] },
            { prompt: 'Hatalı: "Don’t close the phone!" (Telefonu kapatma derken)', answer: ['Don’t hang up!', 'Do not hang up!', 'Don’t hang up the phone!', 'Don\'t hang up'] },
            { prompt: 'Hatalı: "Please open the phone, it’s ringing." (Telefonu aç derken)', answer: ['Please answer the phone, it’s ringing.', 'Please pick up the phone, it’s ringing.', 'Please answer the phone', 'Please pick up the phone'] },
            { prompt: 'Hatalı: "Wait a second on the line." (Hatta bekle derken – hold on kullan)', answer: ['Hold on a second.', 'Hold on a second', 'Please hold on a second.'] },
            { prompt: 'Hatalı: "I will connect you to the manager." (put through kullan)', answer: ['I will put you through to the manager.', 'I\'ll put you through to the manager.', 'I will put you through to the manager'] },
            { prompt: 'Hatalı: "Talk louder, please." (speak up kullan)', answer: ['Speak up, please.', 'Could you speak up, please?', 'Please speak up.'] },
            { prompt: 'Hatalı: "He will phone me again later." (call back kullan)', answer: ['He will call me back later.', 'He\'ll call me back later.', 'He will call me back later'] }
          ]
        },
        {
          id: 'unit4:ex10',
          number: 10,
          type: 'fill-blank',
          title: 'İki Telefon Diyaloğunu Tamamla',
          instruction: 'Aşağıdaki iki telefon görüşmesindeki toplam 10 boşluğu kelime kutusundaki uygun ifadelerle doldurun.',
          hint: 'Diyalog 1 günlük (iki arkadaş), Diyalog 2 ise resmidir (klinik resepsiyonisti).',
          wordBank: [
            'speaking',
            'it’s',
            'there',
            'hang on',
            'available',
            'help',
            'this is',
            'put you through',
            'engaged',
            'call back'
          ],
          items: [
            { prompt: '[Diyalog 1] Selin: Hello, Selin ________.', answer: 'speaking' },
            { prompt: '[Diyalog 1] Bora: Hi Selin, ________ Bora. How are you?', answer: ['it’s', "it's", 'this is'] },
            { prompt: '[Diyalog 1] Bora: Is your sister ________? I need to ask her about the science homework.', answer: 'there' },
            { prompt: '[Diyalog 1] Selin: ________ a second, Bora. Let me check her room.', answer: ['hang on', 'hold on'] },
            { prompt: '[Diyalog 1] Selin: Sorry, she isn’t ________ right now. She is studying for her exam.', answer: 'available' },
            { prompt: '[Diyalog 2] Receptionist: Good morning, Sunny Clinic. How can I ________ you?', answer: 'help' },
            { prompt: '[Diyalog 2] Mr. Öz: Good morning. ________ Tarık Öz calling. May I speak to Dr. Eren?', answer: ['this is', 'This is'] },
            { prompt: '[Diyalog 2] Receptionist: One moment, please. I will ________ to his office.', answer: 'put you through' },
            { prompt: '[Diyalog 2] Receptionist: I’m sorry, Mr. Öz. His line is ________ right now.', answer: ['engaged', 'busy'] },
            { prompt: '[Diyalog 2] Mr. Öz: No problem. I will ________ in ten minutes. Goodbye.', answer: 'call back' }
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

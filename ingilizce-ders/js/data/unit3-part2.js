(function (global) {
  'use strict';

  const sections = [
    {
      id: 'unit3-sec3',
      shortTitle: '3. Edilgen Yapı',
      title: 'BÖLÜM 3 – EDİLGEN YAPI (Simple Present Passive)',
      subtitle: 'am / is / are + V3 yapısı, etken–edilgen dönüşümü ve düzensiz fiillerin 3. hâlleri',
      lesson: {
        title: 'Geniş Zamanda Edilgen Yapı (Simple Present Passive)',
        intro: 'İşi yapan kişiden çok yapılan işin veya işlemin kendisi önemli olduğunda (özellikle yemek tariflerinde ve üretim süreçlerinde) Simple Present Passive kullanılır. Formül: Özne + am / is / are + Fiilin 3. hâli (V3).',
        bullets: [
          'Tekil özneler ve sayılamayan isimler (salt, sugar, milk, water, bread, soup, butter, coffee) ile "is + V3" kullanılır: "Milk is boiled."',
          'Çoğul özneler (onions, potatoes, eggs, vegetables, slices) ile "are + V3" kullanılır: "The potatoes are peeled."',
          'Olumsuz cümlelerde "is not (isn\'t) / are not (aren\'t) + V3" kullanılır: "Sugar isn\'t added to this tea."',
          'Soru cümlelerinde "Is / Are" başa gelir: "Is Turkish coffee served with water?"',
          'Düzenli fiillerin 3. hâli "-ed" alır (wash → washed, chop → chopped, fry → fried, bake → baked).'
        ],
        tables: [
          {
            title: 'Etken (Active) → Edilgen (Passive) Dönüşüm Tablosu',
            headers: ['Etken Cümle (Active)', 'Edilgen Cümle (Passive)', 'Türkçe Anlamı'],
            rows: [
              ['People drink Turkish tea every day.', 'Turkish tea is drunk every day.', 'Türk çayı her gün içilir.'],
              ['Chefs bake bread in this oven.', 'Bread is baked in this oven.', 'Ekmek bu fırında pişirilir.'],
              ['They peel the potatoes first.', 'The potatoes are peeled first.', 'Patatesler önce soyulur.'],
              ['We serve cacık cold.', 'Cacık is served cold.', 'Cacık soğuk servis edilir.'],
              ['People do not add sugar to ayran.', 'Sugar is not added to ayran.', 'Ayrana şeker eklenmez.']
            ]
          },
          {
            title: 'Mutfakta Sık Kullanılan Düzensiz Fiiller (Irregular V3)',
            headers: ['V1 (Yalın)', 'V3 (Past Participle)', 'Örnek Edilgen Cümle'],
            rows: [
              ['cut', 'cut', 'The bread is cut into thin slices.'],
              ['put', 'put', 'The spices are put into a small bowl.'],
              ['make', 'made', 'Baklava is made with thin dough and pistachios.'],
              ['eat', 'eaten', 'Simit is eaten for breakfast in Türkiye.'],
              ['take', 'taken', 'The cake is taken out of the oven after 30 minutes.'],
              ['break', 'broken', 'Three eggs are broken into a glass bowl.'],
              ['drink', 'drunk', 'Ayran is drunk with kebab.'],
              ['give', 'given', 'A glass of water is given with Turkish coffee.'],
              ['grow', 'grown', 'Olives are grown in the Aegean region.'],
              ['sell', 'sold', 'Fresh vegetables are sold at the local market.']
            ]
          }
        ],
        tip: 'Sayılamayan (uncountable) yiyecek ve içecekler — water, milk, oil, flour, sugar, salt, butter, cheese, bread, soup, coffee, tea — HER ZAMAN tekil kabul edilir ve "is" alır!',
        commonMistakes: [
          '"The milk are boiled." (YANLIŞ) → "The milk is boiled." (DOĞRU — milk sayılamaz, tekildir).',
          '"The cake is bake in the oven." (YANLIŞ) → "The cake is baked in the oven." (DOĞRU — mutlaka V3 kullanılmalı).',
          '"The eggs are break." (YANLIŞ) → "The eggs are broken." (DOĞRU — düzensiz fiillerin V3 hâline dikkat!).'
        ]
      },
      exercises: [
        {
          id: 'unit3:ex11',
          number: 11,
          title: 'Tekil / Çoğul Seçimi: is / are',
          instruction: 'Aşağıdaki 10 edilgen cümlede özneye göre doğru yardımcı fiili (is veya are) seç.',
          hint: 'Sayılamayan isimler (flour, butter, soup, coffee, salt, bread) "is", çoğul isimler (-s) "are" alır.',
          type: 'choice',
          items: [
            { id: 'c1', prompt: 'The onions ________ chopped into small pieces.', options: ['is', 'are'], answer: 'are' },
            { id: 'c2', prompt: 'Turkish coffee ________ cooked in a cezve.', options: ['is', 'are'], answer: 'is' },
            { id: 'c3', prompt: 'The potatoes ________ peeled and sliced before frying.', options: ['is', 'are'], answer: 'are' },
            { id: 'c4', prompt: 'Fresh bread ________ baked early every morning.', options: ['is', 'are'], answer: 'is' },
            { id: 'c5', prompt: 'Two tablespoons of olive oil ________ added to the salad.', options: ['is', 'are'], answer: 'are' },
            { id: 'c6', prompt: 'Butter ________ melted slowly in a small pan.', options: ['is', 'are'], answer: 'is' },
            { id: 'c7', prompt: 'The eggs ________ broken into a large glass bowl.', options: ['is', 'are'], answer: 'are' },
            { id: 'c8', prompt: 'Lentil soup ________ served hot with lemon slices.', options: ['is', 'are'], answer: 'is' },
            { id: 'c9', prompt: 'All the vegetables ________ washed under cold water.', options: ['is', 'are'], answer: 'are' },
            { id: 'c10', prompt: 'A pinch of salt ________ sprinkled over the omelette.', options: ['is', 'are'], answer: 'is' }
          ]
        },
        {
          id: 'unit3:ex12',
          number: 12,
          title: 'Edilgen Fiil Tamamlama (is/are + V3)',
          instruction: 'Parantez içindeki fiilleri kullanarak boşlukları "is/are + V3" şeklinde tamamla.',
          hint: 'Önce öznenin tekil mi çoğul mu olduğuna bak (is/are), sonra fiilin 3. hâlini (V3) yaz.',
          type: 'fill-blank',
          items: [
            { prompt: 'The carrots ________ (grate) before they are added to the salad.', answer: 'are grated' },
            { prompt: 'The chocolate ________ (melt) in a bowl over hot water.', answer: 'is melted' },
            { prompt: 'Baklava ________ (make) with walnuts or pistachios.', answer: 'is made' },
            { prompt: 'The tomatoes ________ (cut) into small cubes.', answer: 'are cut' },
            { prompt: 'Cold water ________ (pour) into the cezve first.', answer: 'is poured' },
            { prompt: 'Fresh herbs ________ (put) on top of the pizza.', answer: 'are put' },
            { prompt: 'This delicious cake ________ (bake) at 180°C for 35 minutes.', answer: 'is baked' },
            { prompt: 'Menemen ________ (eat) for breakfast in many Turkish homes.', answer: 'is eaten' },
            { prompt: 'The eggs ________ (break) into a bowl and mixed with milk.', answer: 'are broken' },
            { prompt: 'Ayran ________ (drink) cold with grilled meat.', answer: 'is drunk' }
          ]
        },
        {
          id: 'unit3:ex13',
          number: 13,
          title: 'Etken Cümleyi Edilgen Yap (Active → Passive)',
          instruction: 'Verilen 10 etken cümleyi Simple Present Passive (Geniş Zaman Edilgen) yapısına dönüştür.',
          hint: 'Nesneyi cümle başına al, is/are + V3 ekle. "People/They/We" gibi genel özneleri "by ..." şeklinde yazmana gerek yok.',
          type: 'transform',
          items: [
            { prompt: 'People grow olives in İzmir.', answer: ['Olives are grown in İzmir', 'Olives are grown in Izmir'] },
            { prompt: 'Chefs bake fresh bread every morning.', answer: ['Fresh bread is baked every morning'] },
            { prompt: 'They serve lentil soup with lemon.', answer: ['Lentil soup is served with lemon'] },
            { prompt: 'People drink Turkish tea after dinner.', answer: ['Turkish tea is drunk after dinner'] },
            { prompt: 'We wash the vegetables in cold water.', answer: ['The vegetables are washed in cold water'] },
            { prompt: 'People make ayran from yoghurt and water.', answer: ['Ayran is made from yoghurt and water'] },
            { prompt: 'They sell fresh strawberries at this market.', answer: ['Fresh strawberries are sold at this market'] },
            { prompt: 'We slice the cheese into thin pieces.', answer: ['The cheese is sliced into thin pieces'] },
            { prompt: 'People eat simit for breakfast.', answer: ['Simit is eaten for breakfast'] },
            { prompt: 'They roast the chicken in the oven.', answer: ['The chicken is roasted in the oven'] }
          ]
        },
        {
          id: 'unit3:ex14',
          number: 14,
          title: 'Emir Cümlesini Edilgen Tarife Çevir (Imperative → Passive)',
          instruction: 'Aşağıdaki 8 emir kipindeki tarif cümlesini edilgen yapıya çevir (Örnek: Peel the potatoes. → The potatoes are peeled.).',
          hint: 'Nesneyi başa al, tekilse "is", çoğulsa "are" ve fiilin 3. hâlini ekle.',
          type: 'transform',
          items: [
            { prompt: 'Peel the potatoes.', answer: ['The potatoes are peeled'] },
            { prompt: 'Chop the onions.', answer: ['The onions are chopped'] },
            { prompt: 'Boil the water.', answer: ['The water is boiled'] },
            { prompt: 'Grate the cheese.', answer: ['The cheese is grated'] },
            { prompt: 'Mix the flour and sugar.', answer: ['The flour and sugar are mixed'] },
            { prompt: 'Heat the olive oil.', answer: ['The olive oil is heated'] },
            { prompt: 'Fry the peppers.', answer: ['The peppers are fried'] },
            { prompt: 'Serve the soup hot.', answer: ['The soup is served hot'] }
          ]
        },
        {
          id: 'unit3:ex15',
          number: 15,
          title: 'Okuma Parçası: How Turkish Coffee Is Made',
          instruction: 'Edilgen yapıyla yazılmış Türk kahvesi metnini oku ve 6 çoktan seçmeli soruyu yanıtla.',
          hint: 'Metindeki "is/are + V3" adımlarına, sıraya ve servis detaylarına dikkat et.',
          type: 'reading',
          passage: {
            type: 'passage',
            title: 'How Traditional Turkish Coffee Is Made',
            lines: [
              'Turkish coffee is one of the most famous drinks in the world, and it is prepared in a very special way. First, cold water is measured with a small coffee cup and poured into a copper pot called a cezve. Next, two teaspoons of finely ground Turkish coffee are added for each cup. If the guest likes sweet coffee, sugar is also put into the cezve at this stage because sugar is never added after cooking.',
              'After that, the mixture is stirred gently until the coffee dissolves, and the cezve is placed over very low heat. The coffee is not stirred while it is cooking. When thick foam rises to the top, the foam is spooned into the cups carefully. Then the coffee is heated again for a few seconds and poured slowly into the cups. Finally, Turkish coffee is served hot with a glass of cold water and a piece of Turkish delight.'
            ]
          },
          mcQuestions: [
            {
              prompt: 'What kind of water is poured into the cezve first?',
              options: [
                { key: 'A', text: 'Boiling water' },
                { key: 'B', text: 'Cold water' },
                { key: 'C', text: 'Warm milk' },
                { key: 'D', text: 'Salty water' }
              ],
              answer: 'B'
            },
            {
              prompt: 'How much coffee is added for each cup?',
              options: [
                { key: 'A', text: 'Two tablespoons' },
                { key: 'B', text: 'One cup' },
                { key: 'C', text: 'Two teaspoons' },
                { key: 'D', text: 'A pinch' }
              ],
              answer: 'C'
            },
            {
              prompt: 'When is sugar put into the cezve?',
              options: [
                { key: 'A', text: 'Before the coffee is cooked' },
                { key: 'B', text: 'After the coffee is poured into the cup' },
                { key: 'C', text: 'While the foam is rising' },
                { key: 'D', text: 'Only when the coffee gets cold' }
              ],
              answer: 'A'
            },
            {
              prompt: 'What should NOT be done while the coffee is cooking over low heat?',
              options: [
                { key: 'A', text: 'Watching the foam' },
                { key: 'B', text: 'Using a copper cezve' },
                { key: 'C', text: 'Stirring the coffee' },
                { key: 'D', text: 'Preparing the cups' }
              ],
              answer: 'C'
            },
            {
              prompt: 'What is done with the thick foam when it rises?',
              options: [
                { key: 'A', text: 'It is thrown away.' },
                { key: 'B', text: 'It is mixed with cold water.' },
                { key: 'C', text: 'It is boiled for five minutes.' },
                { key: 'D', text: 'It is spooned into the cups carefully.' }
              ],
              answer: 'D'
            },
            {
              prompt: 'What is Turkish coffee served with at the end?',
              options: [
                { key: 'A', text: 'A slice of lemon and mint' },
                { key: 'B', text: 'Cold water and Turkish delight' },
                { key: 'C', text: 'Hot milk and honey' },
                { key: 'D', text: 'Fresh bread and butter' }
              ],
              answer: 'B'
            }
          ]
        }
      ]
    },
    {
      id: 'unit3-sec4',
      shortTitle: '4. Tercih Belirtme',
      title: 'BÖLÜM 4 – TERCİH BELİRTME (Expressing Preferences)',
      subtitle: 'prefer ... to ..., would rather ... than ..., Would you like ...? ve restoran diyalogları',
      lesson: {
        title: 'Tercih İfadeleri: prefer & would rather',
        intro: 'İngilizcede bir yiyeceği, içeceği veya pişirme yöntemini diğerine tercih ettiğimizi belirtmek için en çok "prefer ... to ..." ve "would rather ... than ..." kalıpları kullanılır.',
        bullets: [
          'prefer + İsim + to + İsim: "I prefer homemade soup to fast food." (Ev çorbasını fast fooda tercih ederim.)',
          'prefer + V-ing + to + V-ing: "She prefers baking potatoes to frying them." (Patatesleri kızartmak yerine fırınlamayı tercih eder.)',
          'would rather (\'d rather) + V1 + than + V1: "I would rather eat grilled fish than fried chicken." (Kızarmış tavuk yerine ızgara balık yemeyi tercih ederim.)',
          'Kibarca ikram etmek için: "Would you like some lentil soup?" — Kabul: "Yes, please." / Ret: "No, thanks. I\'m full."',
          'Tercih sormak için: "Which do you prefer, spicy food or sweet desserts?" / "Would you rather have tea or coffee?"'
        ],
        tables: [
          {
            title: 'prefer vs. would rather Karşılaştırma Tablosu',
            headers: ['Yapı', 'Fiil Şekli', 'Bağlaç', 'Örnek Cümle'],
            rows: [
              ['prefer (isim)', 'İsim / İsim', 'to', 'Emir prefers ayran to fizzy drinks.'],
              ['prefer (fiil)', 'V-ing / V-ing', 'to', 'We prefer eating healthy food to eating junk food.'],
              ['would rather', 'V1 (yalın) / V1 (yalın)', 'than', 'I would rather drink lemonade than drink cola.'],
              ['prefer (olumsuz)', 'don\'t / doesn\'t prefer', 'to', 'He doesn\'t prefer spicy food to mild dishes.'],
              ['would rather (olumsuz)', 'would rather not + V1', '—', 'I would rather not eat salty snacks at night.']
            ]
          }
        ],
        visuals: [
          {
            type: 'dialogue',
            title: 'Örnek Diyalog: At a Restaurant',
            lines: [
              { speaker: 'Waiter', text: 'Good evening! Would you like to order now?' },
              { speaker: 'Selin', text: 'Yes, please. I prefer healthy food to fried meals, so I would like grilled chicken and a green salad.' },
              { speaker: 'Waiter', text: 'Would you rather have lentil soup or tomato soup as a starter?' },
              { speaker: 'Selin', text: 'I\'d rather have lentil soup than tomato soup, please.' },
              { speaker: 'Waiter', text: 'And would you like anything to drink?' },
              { speaker: 'Selin', text: 'Just a glass of cold ayran, thank you.' }
            ]
          }
        ],
        tip: 'LGS\'de en büyük tuzak bağlaç eşleşmesidir: "prefer" daima "to" ile (ve fiil varsa -ing ile), "would rather" ise daima "than" ile (ve yalın fiil V1 ile) kullanılır!',
        commonMistakes: [
          '"I prefer tea than coffee." (YANLIŞ) → "I prefer tea to coffee." (DOĞRU).',
          '"I would rather eating soup than salad." (YANLIŞ) → "I would rather eat soup than salad." (DOĞRU).',
          '"She prefer baking to frying." (YANLIŞ) → "She prefers baking to frying." (DOĞRU — he/she/it ile -s unutulmaz).'
        ]
      },
      exercises: [
        {
          id: 'unit3:ex16',
          number: 16,
          title: 'Doğru Kalıbı Seç (prefer / rather / to / than)',
          instruction: 'Aşağıdaki 10 cümlede dilbilgisi kurallarına uygun doğru seçeneği işaretle.',
          hint: 'prefer + V-ing + to | would rather + V1 + than kuralını uygula.',
          type: 'choice',
          items: [
            { id: 'pr1', prompt: 'I ________ homemade lemonade to fizzy drinks.', options: ['prefer', 'rather'], answer: 'prefer' },
            { id: 'pr2', prompt: 'My sister would ________ eat baked potatoes than fried chips.', options: ['prefer', 'rather'], answer: 'rather' },
            { id: 'pr3', prompt: 'We prefer roasting vegetables ________ boiling them.', options: ['to', 'than'], answer: 'to' },
            { id: 'pr4', prompt: 'Kerem would rather drink Turkish tea ________ drink coffee.', options: ['to', 'than'], answer: 'than' },
            { id: 'pr5', prompt: 'Does your mother prefer ________ cakes or buying them?', options: ['baking', 'bake'], answer: 'baking' },
            { id: 'pr6', prompt: 'I\'d rather ________ fresh fruit for dessert tonight.', options: ['having', 'have'], answer: 'have' },
            { id: 'pr7', prompt: 'Which do you ________, spicy kebab or mild pasta?', options: ['prefer', 'rather'], answer: 'prefer' },
            { id: 'pr8', prompt: 'Ece prefers sour salads ________ sweet sauces.', options: ['to', 'than'], answer: 'to' },
            { id: 'pr9', prompt: 'They would rather ________ at home than go to a fast-food restaurant.', options: ['cook', 'cooking'], answer: 'cook' },
            { id: 'pr10', prompt: 'Ali ________ eating lentil soup to eating tomato soup.', options: ['prefers', 'prefer'], answer: 'prefers' }
          ]
        },
        {
          id: 'unit3:ex17',
          number: 17,
          title: 'Cümle Dönüşümü (prefer ↔ would rather)',
          instruction: 'Verilen 8 cümleyi parantez içindeki kalıbı kullanarak anlamı bozmadan yeniden yaz.',
          hint: 'prefer + V-ing + to ↔ would rather + V1 + than dönüşümünde fiil ekini ve bağlacı mutlaka değiştir.',
          type: 'transform',
          items: [
            { prompt: 'I prefer drinking ayran to drinking cola. (would rather)', answer: ['I would rather drink ayran than drink cola', "I'd rather drink ayran than drink cola", 'I would rather drink ayran than cola', "I'd rather drink ayran than cola"] },
            { prompt: 'I would rather eat grilled fish than eat fried chicken. (prefer)', answer: ['I prefer eating grilled fish to eating fried chicken', 'I prefer eating grilled fish to fried chicken'] },
            { prompt: 'She prefers baking cookies to buying them. (would rather)', answer: ['She would rather bake cookies than buy them', "She'd rather bake cookies than buy them"] },
            { prompt: 'We would rather cook at home than eat out. (prefer)', answer: ['We prefer cooking at home to eating out'] },
            { prompt: 'He prefers having menemen to having cereal. (would rather)', answer: ['He would rather have menemen than have cereal', "He'd rather have menemen than have cereal", 'He would rather have menemen than cereal', "He'd rather have menemen than cereal"] },
            { prompt: 'They would rather roast vegetables than fry them. (prefer)', answer: ['They prefer roasting vegetables to frying them'] },
            { prompt: 'I prefer making fresh soup to ordering pizza. (would rather)', answer: ['I would rather make fresh soup than order pizza', "I'd rather make fresh soup than order pizza"] },
            { prompt: 'My brother would rather drink tea than drink coffee. (prefer)', answer: ['My brother prefers drinking tea to drinking coffee', 'My brother prefers tea to coffee'] }
          ]
        },
        {
          id: 'unit3:ex18',
          number: 18,
          title: 'Tabloya Göre Tercih Cümlelerini Tamamla',
          instruction: '4 öğrencinin yemek tercihleri tablosunu incele ve aşağıdaki 8 boşluğu uygun kelimelerle doldur.',
          hint: 'Tablodaki ✔ (tercih eder) ve ✘ (tercih etmez) işaretlerine ve prefer/would rather kurallarına dikkat et.',
          type: 'fill-blank',
          visual: {
            type: 'table',
            title: 'Students\' Food Preferences',
            headers: ['Student', 'Main Dish', 'Cooking Method', 'Drink', 'Dessert'],
            rows: [
              ['Defne', 'Grilled fish (✔) / Burger (✘)', 'Baking (✔) / Frying (✘)', 'Ayran (✔) / Cola (✘)', 'Fruit salad (✔) / Baklava (✘)'],
              ['Mert', 'Spicy kebab (✔) / Pasta (✘)', 'Grilling (✔) / Boiling (✘)', 'Lemonade (✔) / Tea (✘)', 'Künefe (✔) / Pudding (✘)'],
              ['Zeynep', 'Vegetable soup (✔) / Pizza (✘)', 'Boiling (✔) / Frying (✘)', 'Turkish tea (✔) / Coffee (✘)', 'Apple pie (✔) / Ice cream (✘)'],
              ['Kaan', 'Pasta (✔) / Fish (✘)', 'Frying (✔) / Steaming (✘)', 'Orange juice (✔) / Ayran (✘)', 'Chocolate cake (✔) / Fruit (✘)']
            ]
          },
          items: [
            { prompt: 'Defne prefers grilled fish ________ burgers.', answer: 'to' },
            { prompt: 'Mert would rather eat spicy kebab ________ pasta.', answer: 'than' },
            { prompt: 'Zeynep prefers ________ vegetables to frying them.', answer: 'boiling' },
            { prompt: 'Kaan prefers ________ to fish as a main dish.', answer: 'pasta' },
            { prompt: 'Defne would rather ________ ayran than cola.', answer: 'drink' },
            { prompt: 'Mert prefers ________ to tea when he is thirsty.', answer: 'lemonade' },
            { prompt: 'Zeynep prefers Turkish tea to ________.', answer: 'coffee' },
            { prompt: 'Kaan prefers ________ to fruit for dessert.', answer: 'chocolate cake' }
          ]
        },
        {
          id: 'unit3:ex19',
          number: 19,
          title: 'Restoran ve Mutfak Diyaloglarını Tamamla',
          instruction: 'İki kısa diyalogdaki toplam 10 boşluğu kelime kutusundaki ifadelerle tamamla.',
          hint: 'Teklif (Would you like), tercih (prefer / rather / to / than) ve sipariş kalıplarına dikkat et.',
          type: 'fill-blank',
          wordBank: ['Would you like', 'prefer', 'to', 'rather', 'than', 'spicy', 'ingredients', 'delicious', 'full', 'order'],
          items: [
            { prompt: '[Diyalog 1 — Restoranda] Waiter: Welcome! Are you ready to ________?', answer: 'order' },
            { prompt: 'Waiter: ________ some soup as a starter?', answer: 'Would you like' },
            { prompt: 'Customer: Yes, please! Your lentil soup is always very ________.', answer: 'delicious' },
            { prompt: 'Customer: For the main course, I ________ grilled fish to fried chicken.', answer: 'prefer' },
            { prompt: 'Waiter: Would you ________ have ayran or lemonade with your meal?', answer: 'rather' },
            { prompt: 'Customer: I\'d rather have ayran ________ lemonade, please.', answer: 'than' },
            { prompt: '[Diyalog 2 — Mutfakta] Mom: Let\'s cook dinner! Do we have all the ________ for menemen?', answer: 'ingredients' },
            { prompt: 'Emir: Yes, Mom! Should we add red pepper? Dad loves ________ food.', answer: 'spicy' },
            { prompt: 'Mom: Just a little. I prefer mild dishes ________ very hot ones.', answer: 'to' },
            { prompt: 'Emir: Okay! After dinner, I won\'t eat cake because I will be ________.', answer: 'full' }
          ]
        },
        {
          id: 'unit3:ex20',
          number: 20,
          title: 'Kendi Tercihlerini Yaz (Open-Ended Prompts)',
          instruction: 'Aşağıdaki 5 soruya kendi yemek ve mutfak tercihlerine göre "prefer ... to ..." veya "would rather ... than ..." kullanarak tam İngilizce cümlelerle cevap ver.',
          hint: 'Cevaplarında mutlaka "to" (prefer ile) veya "than" (would rather ile) kullanmayı unutma.',
          type: 'open-prompt',
          prompts: [
            'Which do you prefer for breakfast: menemen or pancakes? Why?',
            'Would you rather eat spicy food or sweet desserts?',
            'Which cooking method do you think is healthier: baking or frying? Express your preference.',
            'What drink do you prefer with your dinner?',
            'Would you rather cook at home with your family or eat at a restaurant?'
          ],
          sampleAnswer: '1. I prefer menemen to pancakes for breakfast because it is healthy and delicious.\n2. I would rather eat sweet desserts than spicy food because I love chocolate cake.\n3. I prefer baking potatoes to frying them because baked food is healthier.\n4. I prefer drinking cold ayran to fizzy drinks with my dinner.\n5. I would rather cook at home with my family than eat at a restaurant because it is fun and clean.'
        }
      ]
    }
  ];

  if (global) {
    global.IngilizceApp = global.IngilizceApp || {};
    global.IngilizceApp.Data = global.IngilizceApp.Data || {};
    global.IngilizceApp.Data.unit3 = global.IngilizceApp.Data.unit3 || {
      id: 'unit3',
      title: 'Unit 3: In the Kitchen',
      subtitle: 'Mutfakta – Tarifler, Edilgen Yapı ve Tercihler',
      sections: []
    };
    global.IngilizceApp.Data.unit3.sections.push(...sections);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sections };
  }
})(typeof window !== 'undefined' ? window : globalThis);

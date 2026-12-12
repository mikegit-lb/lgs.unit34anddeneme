(function (global) {
  'use strict';

  const sections = [
    {
      id: 'unit3-sec1',
      shortTitle: '1. Kelimeler',
      title: 'BÖLÜM 1 – KELİMELER (Vocabulary)',
      subtitle: 'Pişirme fiilleri, malzemeler, ölçüler, mutfak eşyaları ve tat/doku sıfatları',
      lesson: {
        title: 'Mutfak Kelimeleri ve Kullanımları',
        intro: 'LGS 8. sınıf 3. ünitesinde tarifleri anlamak, pişirme yöntemlerini ayırt etmek ve yemeklerle ilgili tercihleri ifade etmek için aşağıdaki dört kelime grubunu iyi bilmek gerekir.',
        tables: [
          {
            title: 'a) Pişirme Fiilleri (Cooking Verbs — 20 Fiil)',
            headers: ['İngilizce', 'Türkçe', 'Örnek Cümle'],
            rows: [
              ['boil', 'kaynatmak, haşlamak', 'Boil the water for five minutes before adding the pasta.'],
              ['chop', 'doğramak (küçük parçalara)', 'Chop the onions and green peppers into small pieces.'],
              ['slice', 'dilimlemek', 'Slice the bread and put some butter on it.'],
              ['peel', 'kabuğunu soymak', 'Peel the potatoes carefully with a sharp knife.'],
              ['grate', 'rendelemek', 'Grate some cheddar cheese over the hot soup.'],
              ['pour', 'dökmek (sıvı)', 'Pour a glass of milk into the large bowl.'],
              ['stir', 'karıştırmak (kaşıkla)', 'Stir the Turkish coffee slowly over low heat.'],
              ['mix', 'karıştırmak (malzemeleri)', 'Mix the flour, sugar, and eggs well.'],
              ['fry', 'yağda kızartmak', 'Fry the potatoes in hot oil until they are golden.'],
              ['bake', 'fırında pişirmek (hamur işi)', 'Bake the chocolate cake at 180°C for 30 minutes.'],
              ['add', 'eklemek', 'Add a pinch of salt and black pepper to the salad.'],
              ['serve', 'servis etmek', 'Serve the soup hot with fresh lemon slices.'],
              ['melt', 'eritmek, erimek', 'Melt two tablespoons of butter in the pan.'],
              ['spread', 'sürmek (ekmeğe)', 'Spread some strawberry jam on the toast.'],
              ['cut', 'kesmek', 'Cut the tomatoes in half before roasting them.'],
              ['put', 'koymak', 'Put the minced meat into a medium pot.'],
              ['heat', 'ısıtmak', 'Heat the olive oil in a frying pan first.'],
              ['wash', 'yıkamak', 'Wash all the vegetables under cold water.'],
              ['cook', 'pişirmek', 'Cook the lentils for twenty minutes until soft.'],
              ['roast', 'fırında kızartmak (et/sebze)', 'Roast the chicken with herbs in the oven.']
            ]
          },
          {
            title: 'b) Malzemeler ve Ölçüler (Ingredients & Measurements — 12 Kelime)',
            headers: ['İngilizce', 'Türkçe', 'Örnek Cümle'],
            rows: [
              ['ingredients', 'malzemeler', 'Prepare all the ingredients before you start cooking.'],
              ['recipe', 'yemek tarifi', 'My grandmother shared her secret baklava recipe with me.'],
              ['tablespoon', 'yemek kaşığı', 'Add two tablespoons of olive oil to the salad.'],
              ['teaspoon', 'çay kaşığı', 'Put a teaspoon of sugar into the coffee pot.'],
              ['cup', 'fincan / su bardağı (ölçü)', 'We need two cups of flour for the pancakes.'],
              ['glass', 'bardak', 'Pour a glass of cold water into the saucepan.'],
              ['pinch', 'bir tutam', 'Sprinkle a pinch of salt over the omelette.'],
              ['slice', 'dilim', 'Would you like a slice of homemade apple pie?'],
              ['piece', 'parça', 'Add a small piece of butter to the rice.'],
              ['kilo', 'kilogram', 'Buy a kilo of fresh tomatoes from the market.'],
              ['gram', 'gram', 'Melt 100 grams of dark chocolate in a bowl.'],
              ['litre', 'litre', 'Pour one litre of hot water into the soup pot.']
            ]
          },
          {
            title: 'c) Mutfak Eşyaları (Kitchen Utensils — 11 Kelime)',
            headers: ['İngilizce', 'Türkçe', 'Örnek Cümle'],
            rows: [
              ['bowl', 'kâse', 'Crack three eggs into a clean glass bowl.'],
              ['pan', 'tava', 'Heat the frying pan before pouring the batter.'],
              ['pot', 'tencere', 'Boil the pasta in a big pot of salted water.'],
              ['oven', 'fırın', 'Preheat the oven to 200 degrees Celsius.'],
              ['plate', 'tabak', 'Put the grilled vegetables on a warm plate.'],
              ['knife', 'bıçak', 'Use a sharp knife to dice the carrots.'],
              ['fork', 'çatal', 'Beat the eggs gently with a fork.'],
              ['spoon', 'kaşık', 'Stir the lentil soup with a wooden spoon.'],
              ['cooker', 'ocak', 'Turn off the cooker when the water boils.'],
              ['grater', 'rende', 'Use a grater to grate the cucumber for cacık.'],
              ['cezve', 'cezve', 'Traditional Turkish coffee is always cooked in a cezve.']
            ]
          },
          {
            title: 'd) Tat ve Doku Sıfatları (Taste & Texture Adjectives — 8 Sıfat)',
            headers: ['İngilizce', 'Türkçe', 'Örnek Cümle'],
            rows: [
              ['delicious', 'lezzetli', 'This homemade lentil soup tastes delicious!'],
              ['spicy', 'baharatlı, acılı', 'Adana kebab is famous for its spicy flavour.'],
              ['salty', 'tuzlu', 'The cheese was too salty, so I drank a lot of water.'],
              ['sweet', 'tatlı', 'I love sweet desserts like künefe and baklava.'],
              ['sour', 'ekşi', 'Fresh lemons make the salad pleasantly sour.'],
              ['bitter', 'acı (kahve/bitter tat)', 'Dark chocolate is a bit bitter without sugar.'],
              ['crispy', 'çıtır çıtır', 'These baked potato wedges are really crispy.'],
              ['healthy', 'sağlıklı', 'Steamed vegetables are a very healthy dinner choice.']
            ]
          }
        ],
        tip: 'LGS sorularında "bake" (kek, ekmek, börek gibi hamur işlerini fırınlamak) ile "roast" (tavuk, et, sebze fırınlamak) ve "fry" (yağda kızartmak) sıkça karşılaştırılır.',
        commonMistakes: [
          '"Cooker" aşçı değil, "ocak" demektir. Aşçı için "cook" veya "chef" kullanılır.',
          '"Spicy" baharatlı/biberli acı iken "bitter" kahve veya kakaonun acı tadıdır.',
          '"Slice" hem fiil (dilimlemek) hem isim (dilim) olarak kullanılabilir.'
        ]
      },
      exercises: [
        {
          id: 'unit3:ex1',
          number: 1,
          title: 'Pişirme Fiillerini Eşleştir (Matching)',
          instruction: 'Soldaki 10 pişirme fiilini sağdaki doğru açıklamalarıyla eşleştir.',
          hint: 'Sıvılar için "pour", kabuk için "peel", rende için "grate", ekmek üzeri için "spread" kullanılır.',
          type: 'matching',
          pairs: [
            { id: 'p1', left: 'boil', rightKey: 'D', right: 'cook in very hot bubbling water (100°C)' },
            { id: 'p2', left: 'peel', rightKey: 'G', right: 'remove the outer skin of a fruit or vegetable' },
            { id: 'p3', left: 'grate', rightKey: 'A', right: 'rub cheese or carrots into tiny strips using a grater' },
            { id: 'p4', left: 'pour', rightKey: 'J', right: 'make a liquid flow from a bottle or glass into a bowl' },
            { id: 'p5', left: 'fry', rightKey: 'B', right: 'cook food in hot oil in a pan' },
            { id: 'p6', left: 'bake', rightKey: 'H', right: 'cook cakes, bread or cookies inside an oven' },
            { id: 'p7', left: 'melt', rightKey: 'E', right: 'turn solid butter or chocolate into liquid with heat' },
            { id: 'p8', left: 'spread', rightKey: 'C', right: 'put butter, jam or honey evenly over bread' },
            { id: 'p9', left: 'chop', rightKey: 'I', right: 'cut onions or herbs into small pieces with a knife' },
            { id: 'p10', left: 'stir', rightKey: 'F', right: 'move a spoon around in a liquid or soup to blend it' }
          ],
          rightOrder: [
            { key: 'A', text: 'rub cheese or carrots into tiny strips using a grater' },
            { key: 'B', text: 'cook food in hot oil in a pan' },
            { key: 'C', text: 'put butter, jam or honey evenly over bread' },
            { key: 'D', text: 'cook in very hot bubbling water (100°C)' },
            { key: 'E', text: 'turn solid butter or chocolate into liquid with heat' },
            { key: 'F', text: 'move a spoon around in a liquid or soup to blend it' },
            { key: 'G', text: 'remove the outer skin of a fruit or vegetable' },
            { key: 'H', text: 'cook cakes, bread or cookies inside an oven' },
            { key: 'I', text: 'cut onions or herbs into small pieces with a knife' },
            { key: 'J', text: 'make a liquid flow from a bottle or glass into a bowl' }
          ]
        },
        {
          id: 'unit3:ex2',
          number: 2,
          title: 'Boşluk Doldurma (Vocabulary in Context)',
          instruction: 'Kelime kutusundaki sözcükleri kullanarak aşağıdaki 10 cümleyi tamamla.',
          hint: 'Cümledeki ipucu kelimelere (pan, oven, lemon, salt, coffee gibi) dikkat et.',
          type: 'fill-blank',
          wordBank: ['pinch', 'cezve', 'spicy', 'slice', 'ingredients', 'sour', 'grater', 'crispy', 'recipe', 'bowl'],
          items: [
            { prompt: 'Before making pancakes, put all the ________ on the kitchen counter.', answer: 'ingredients' },
            { prompt: 'My mother always uses a copper ________ to make traditional Turkish coffee.', answer: 'cezve' },
            { prompt: 'Can I have a ________ of bread with my lentil soup, please?', answer: 'slice' },
            { prompt: 'Add just a ________ of salt; too much salt is unhealthy.', answer: 'pinch' },
            { prompt: 'This lemonade is very ________ because there is a lot of lemon juice in it.', answer: 'sour' },
            { prompt: 'Use a ________ to shred the carrots for the salad.', answer: 'grater' },
            { prompt: 'Crack three eggs into a large ________ and whisk them well.', answer: 'bowl' },
            { prompt: 'I love ________ fried potatoes that crunch when you bite them.', answer: 'crispy' },
            { prompt: 'Can you give me the ________ for this delicious chocolate cake?', answer: 'recipe' },
            { prompt: 'He does not like ________ food because red pepper burns his mouth.', answer: 'spicy' }
          ]
        },
        {
          id: 'unit3:ex3',
          number: 3,
          title: 'Farklı Olanı Bul (Odd One Out)',
          instruction: 'Her satırda anlam veya kategori bakımından diğer üçünden farklı olan kelimeyi seç.',
          hint: 'Kelimelerin fiil, mutfak eşyası, ölçü birimi veya tat sıfatı olup olmadığını kontrol et.',
          type: 'odd-one-out',
          items: [
            { id: 'o1', prompt: 'Farklı olanı seç:', options: ['boil', 'fry', 'roast', 'spoon'], answer: 'spoon' },
            { id: 'o2', prompt: 'Farklı olanı seç:', options: ['salty', 'sour', 'sweet', 'oven'], answer: 'oven' },
            { id: 'o3', prompt: 'Farklı olanı seç:', options: ['knife', 'fork', 'plate', 'peel'], answer: 'peel' },
            { id: 'o4', prompt: 'Farklı olanı seç:', options: ['tablespoon', 'teaspoon', 'gram', 'stir'], answer: 'stir' },
            { id: 'o5', prompt: 'Farklı olanı seç:', options: ['chop', 'slice', 'cut', 'pour'], answer: 'pour' },
            { id: 'o6', prompt: 'Farklı olanı seç:', options: ['pan', 'pot', 'bowl', 'bitter'], answer: 'bitter' },
            { id: 'o7', prompt: 'Farklı olanı seç:', options: ['delicious', 'healthy', 'crispy', 'grater'], answer: 'grater' },
            { id: 'o8', prompt: 'Farklı olanı seç:', options: ['litre', 'kilo', 'cup', 'melt'], answer: 'melt' }
          ]
        },
        {
          id: 'unit3:ex4',
          number: 4,
          title: 'İngilizce Kelime Bulmacası (Crossword Clues)',
          instruction: 'Verilen İngilizce açıklamalara göre doğru tek kelimelik mutfak sözcüğünü yaz.',
          hint: 'Harf sayısını kontrol ederek ünite kelimelerini hatırla.',
          type: 'crossword',
          items: [
            { id: '1', clue: 'A set of instructions telling you how to prepare a dish.', answer: 'recipe' },
            { id: '2', clue: 'A kitchen appliance used for baking cakes and roasting meat.', answer: 'oven' },
            { id: '3', clue: 'To remove the skin of a banana, apple, or potato.', answer: 'peel' },
            { id: '4', clue: 'Having a strong taste of sugar, like honey or cake.', answer: 'sweet' },
            { id: '5', clue: 'A sharp tool used for cutting vegetables and meat.', answer: 'knife' },
            { id: '6', clue: 'To heat water until bubbles rise to the surface.', answer: 'boil' },
            { id: '7', clue: 'A deep round dish used for soup, salad, or mixing eggs.', answer: 'bowl' },
            { id: '8', clue: 'Having a sharp, acidic taste like lemon or vinegar.', answer: 'sour' },
            { id: '9', clue: 'To make solid butter turn into liquid by heating it.', answer: 'melt' },
            { id: '10', clue: 'A flat dish that you serve food on.', answer: 'plate' },
            { id: '11', clue: 'To put a thin layer of butter or jam onto bread.', answer: 'spread' },
            { id: '12', clue: 'Food that tastes extremely good and enjoyable.', answer: 'delicious' }
          ]
        },
        {
          id: 'unit3:ex5',
          number: 5,
          title: 'Kelimeleri Kategorize Et (Categorize)',
          instruction: 'Aşağıdaki 15 kelimeyi Verbs (Fiiller), Ingredients (Malzemeler) ve Kitchen Utensils (Mutfak Eşyaları) gruplarına ayır.',
          hint: 'Eylem bildirenler Verbs, yemek yapımında kullanılan besinler Ingredients, araç-gereçler Kitchen Utensils grubuna gider.',
          type: 'categorize',
          categories: ['Verbs', 'Ingredients', 'Kitchen Utensils'],
          items: [
            { word: 'chop', category: 'Verbs' },
            { word: 'flour', category: 'Ingredients' },
            { word: 'pan', category: 'Kitchen Utensils' },
            { word: 'grate', category: 'Verbs' },
            { word: 'olive oil', category: 'Ingredients' },
            { word: 'bowl', category: 'Kitchen Utensils' },
            { word: 'bake', category: 'Verbs' },
            { word: 'butter', category: 'Ingredients' },
            { word: 'knife', category: 'Kitchen Utensils' },
            { word: 'pour', category: 'Verbs' },
            { word: 'sugar', category: 'Ingredients' },
            { word: 'grater', category: 'Kitchen Utensils' },
            { word: 'roast', category: 'Verbs' },
            { word: 'garlic', category: 'Ingredients' },
            { word: 'pot', category: 'Kitchen Utensils' }
          ]
        }
      ]
    },
    {
      id: 'unit3-sec2',
      shortTitle: '2. Süreç Anlatma',
      title: 'BÖLÜM 2 – SÜREÇ ANLATMA (Describing Processes)',
      subtitle: 'Sıralama bağlaçları (Sequencing Linkers) ve emir kipi ile yemek tarifi anlatımı',
      lesson: {
        title: 'Sıralama Bağlaçları ve Emir Kipi (Imperatives)',
        intro: 'Bir yemeğin nasıl yapıldığını adım adım anlatırken sıralama bağlaçları (Sequencing Linkers) ve fiilin yalın hâliyle kurulan emir cümleleri (Imperatives) kullanılır.',
        bullets: [
          'First, ... (İlk olarak): Tarifin her zaman 1. adımında kullanılır.',
          'Second, ... (İkinci olarak): İkinci adımı belirtmek için kullanılır.',
          'Then, ... / Next, ... / After that, ... (Sonra / Ardından / Ondan sonra): Ara adımlarda birbirinin yerine kullanılabilir.',
          'Finally, ... (Son olarak): Tarifin en son adımında, genellikle servis aşamasında kullanılır.',
          'Olumlu Emir Cümlesi: Fiil yalın hâlde cümle başında yer alır. Örnek: "Chop the onions." / "Heat the oil."',
          'Olumsuz Emir Cümlesi: Cümle başına "Don\'t" getirilir. Örnek: "Don\'t add too much salt." / "Don\'t boil the coffee too long."'
        ],
        visuals: [
          {
            type: 'recipe',
            title: 'Örnek Tarif: Traditional Turkish Menemen',
            ingredients: '2 tablespoons of olive oil, 3 green peppers, 3 ripe tomatoes, 3 eggs, a pinch of salt and black pepper',
            steps: [
              'First, wash and chop the green peppers into small pieces.',
              'Second, peel and dice the tomatoes.',
              'Next, heat the olive oil in a frying pan and fry the peppers for two minutes.',
              'Then, add the tomatoes and cook them until they get soft.',
              'After that, crack the eggs into the pan, add salt, and stir gently.',
              'Finally, serve the menemen hot with fresh bread.'
            ]
          }
        ],
        tip: 'Sıralama sorularında "First" daima ilk cümle, "Finally" ise daima son cümledir. Ara adımlarda mantıksal sırayı (önce yıka/soy → doğra → pişir → servis et) takip et!',
        commonMistakes: [
          'Emir cümlelerinde özne (You) veya fiile -s/-ing eki yazılmaz: "Chopping the onions" (YANLIŞ) → "Chop the onions." (DOĞRU).',
          'Sıralama bağlaçlarından sonra virgül koymayı unutma: "First, boil the water."'
        ]
      },
      exercises: [
        {
          id: 'unit3:ex6',
          number: 6,
          title: 'Tarif Adımlarını Sırala (Recipe Ordering)',
          instruction: 'Aşağıdaki 3 farklı tarifin karışık verilmiş adımlarını ▲ / ▼ butonlarıyla doğru sıraya koy.',
          hint: 'First ile başlayıp Finally ile bitir; hazırlık adımları pişirme adımlarından önce gelmelidir.',
          type: 'ordering',
          sets: [
            {
              id: 'ord_menemen',
              title: 'Tarif 1: Menemen Yapımı (5 Adım)',
              steps: [
                { id: 'm1', text: 'First, wash the peppers and tomatoes, then chop them.' },
                { id: 'm2', text: 'Second, heat two tablespoons of olive oil in a pan.' },
                { id: 'm3', text: 'Next, fry the peppers and add the chopped tomatoes.' },
                { id: 'm4', text: 'After that, crack three eggs into the pan and stir them.' },
                { id: 'm5', text: 'Finally, sprinkle some salt and serve hot.' }
              ],
              initialOrder: ['m3', 'm1', 'm5', 'm2', 'm4'],
              expectedOrder: ['m1', 'm2', 'm3', 'm4', 'm5']
            },
            {
              id: 'ord_coffee',
              title: 'Tarif 2: Türk Kahvesi Yapımı (5 Adım)',
              steps: [
                { id: 'c1', text: 'First, pour a cup of cold water into a cezve.' },
                { id: 'c2', text: 'Second, add two teaspoons of Turkish coffee and some sugar.' },
                { id: 'c3', text: 'Then, stir the mixture well before turning on the cooker.' },
                { id: 'c4', text: 'After that, cook it over low heat until foam rises.' },
                { id: 'c5', text: 'Finally, pour the coffee into a cup and serve with water.' }
              ],
              initialOrder: ['c4', 'c2', 'c1', 'c5', 'c3'],
              expectedOrder: ['c1', 'c2', 'c3', 'c4', 'c5']
            },
            {
              id: 'ord_lentil',
              title: 'Tarif 3: Mercimek Çorbası (6 Adım)',
              steps: [
                { id: 'l1', text: 'First, wash a cup of red lentils and peel one onion and a carrot.' },
                { id: 'l2', text: 'Second, chop the onion and carrot into small pieces.' },
                { id: 'l3', text: 'Next, heat some oil in a pot and fry the vegetables for three minutes.' },
                { id: 'l4', text: 'Then, add the lentils and five glasses of hot water.' },
                { id: 'l5', text: 'After that, boil the soup for twenty minutes and blend it until smooth.' },
                { id: 'l6', text: 'Finally, serve the lentil soup with a slice of lemon.' }
              ],
              initialOrder: ['l2', 'l5', 'l1', 'l4', 'l6', 'l3'],
              expectedOrder: ['l1', 'l2', 'l3', 'l4', 'l5', 'l6']
            }
          ]
        },
        {
          id: 'unit3:ex7',
          number: 7,
          title: 'Sıralama Bağlaçları ile Tarif Tamamlama (Sequencing Linkers)',
          instruction: 'Muzlu pankek (Banana Pancakes) tarifindeki 8 boşluğu uygun sıralama bağlacı veya emir fiiliyle doldur.',
          hint: 'Kelime kutusundaki bağlaçları ve pişirme fiillerini cümlenin sırasına göre yerleştir.',
          type: 'fill-blank',
          wordBank: ['First', 'Second', 'Then', 'Next', 'After that', 'Finally', 'Heat', 'Pour'],
          items: [
            { prompt: '________, peel two ripe bananas and mash them in a large bowl.', answer: 'First' },
            { prompt: '________, crack two eggs into the bowl and mix them with the bananas.', answer: 'Second' },
            { prompt: '________, add a cup of flour and a cup of milk to the mixture.', answer: ['Then', 'Next', 'After that'] },
            { prompt: '________, stir everything until you get a smooth batter.', answer: ['Next', 'Then', 'After that'] },
            { prompt: '________ a little butter in a non-stick frying pan over medium heat.', answer: 'Heat' },
            { prompt: '________ a small ladle of batter into the hot pan.', answer: 'Pour' },
            { prompt: '________, cook each side for two minutes until golden brown.', answer: ['After that', 'Then', 'Next'] },
            { prompt: '________, serve the warm pancakes with honey and sliced strawberries.', answer: 'Finally' }
          ]
        },
        {
          id: 'unit3:ex8',
          number: 8,
          title: 'Görsel Adımlardan Tarif Cümlesi Yaz (Picture Steps)',
          instruction: 'Aşağıdaki 6 görsel adıma bakarak verilen ipucu kelimelerle emir kipi cümleleri yaz.',
          hint: 'Cümleye sıralama bağlacı olmadan doğrudan fiilin yalın hâliyle başlayabilirsin (ör: Wash the potatoes.).',
          type: 'transform',
          visual: {
            type: 'picture-steps',
            title: 'Baked Crispy Potato Wedges — 6 Adım',
            tiles: [
              { icon: '🚿', label: 'Step 1', caption: 'wash / the potatoes' },
              { icon: '🔪', label: 'Step 2', caption: 'peel / the potatoes' },
              { icon: '🥔', label: 'Step 3', caption: 'slice / the potatoes' },
              { icon: '🫒', label: 'Step 4', caption: 'add / olive oil and salt' },
              { icon: '🔥', label: 'Step 5', caption: 'bake / for 30 minutes' },
              { icon: '🍽️', label: 'Step 6', caption: 'serve / hot' }
            ]
          },
          items: [
            { prompt: 'Step 1 (wash / the potatoes):', answer: ['Wash the potatoes', 'First, wash the potatoes'] },
            { prompt: 'Step 2 (peel / the potatoes):', answer: ['Peel the potatoes', 'Second, peel the potatoes'] },
            { prompt: 'Step 3 (slice / the potatoes):', answer: ['Slice the potatoes', 'Next, slice the potatoes', 'Then, slice the potatoes'] },
            { prompt: 'Step 4 (add / olive oil and salt):', answer: ['Add olive oil and salt', 'Then, add olive oil and salt', 'Next, add olive oil and salt'] },
            { prompt: 'Step 5 (bake / for 30 minutes):', answer: ['Bake for 30 minutes', 'Bake them for 30 minutes', 'After that, bake for 30 minutes', 'After that, bake them for 30 minutes'] },
            { prompt: 'Step 6 (serve / hot):', answer: ['Serve hot', 'Serve them hot', 'Finally, serve hot', 'Finally, serve them hot'] }
          ]
        },
        {
          id: 'unit3:ex9',
          number: 9,
          title: 'Tarifi Oku: Doğru mu Yanlış mı? (True / False)',
          instruction: 'Aşağıdaki Cacık tarifini dikkatlice oku ve 8 ifadenin True (Doğru) veya False (Yanlış) olduğunu işaretle.',
          hint: 'Malzeme listesine, pişirme gerektirip gerektirmediğine ve servis sıcaklığına dikkat et.',
          type: 'true-false',
          visual: {
            type: 'recipe',
            title: 'Refreshing Turkish Cacık',
            ingredients: '2 cups of yoghurt, 2 cucumbers, 1 clove of garlic, 1 glass of cold water, 1 teaspoon of dried mint, a pinch of salt, 1 tablespoon of olive oil',
            steps: [
              'First, wash and peel the cucumbers, then grate them into a large bowl.',
              'Second, crush the garlic with a pinch of salt.',
              'Next, put the yoghurt and crushed garlic into the bowl and stir well.',
              'Then, pour a glass of cold water slowly and mix until smooth.',
              'After that, add the grated cucumbers and dried mint.',
              'Finally, pour a tablespoon of olive oil on top and serve cold.'
            ]
          },
          items: [
            { id: 'tf1', prompt: 'You need two cucumbers to make this cacık.', options: ['True', 'False'], answer: 'True' },
            { id: 'tf2', prompt: 'You should boil the cucumbers before grating them.', options: ['True', 'False'], answer: 'False' },
            { id: 'tf3', prompt: 'Garlic is crushed with a pinch of salt in the second step.', options: ['True', 'False'], answer: 'True' },
            { id: 'tf4', prompt: 'Hot water is poured into the yoghurt mixture.', options: ['True', 'False'], answer: 'False' },
            { id: 'tf5', prompt: 'You do not need an oven or a cooker for this recipe.', options: ['True', 'False'], answer: 'True' },
            { id: 'tf6', prompt: 'Dried mint is added before the yoghurt.', options: ['True', 'False'], answer: 'False' },
            { id: 'tf7', prompt: 'Olive oil is poured on top at the end.', options: ['True', 'False'], answer: 'True' },
            { id: 'tf8', prompt: 'Cacık should be served hot.', options: ['True', 'False'], answer: 'False' }
          ]
        },
        {
          id: 'unit3:ex10',
          number: 10,
          title: 'Hata Düzeltme (Error Correction)',
          instruction: 'Aşağıdaki 8 tarif cümlesindeki dilbilgisi veya kelime hatalarını bularak cümleyi doğru hâliyle yeniden yaz.',
          hint: 'Emir kipinde fiil yalın olur, olumsuz emir "Don\'t + V1" ile yapılır, sıralama bağlaçları doğru yerde kullanılmalıdır.',
          type: 'error-correction',
          items: [
            { prompt: 'Chopping the onions into small pieces.', answer: ['Chop the onions into small pieces'] },
            { prompt: 'Not add too much salt to the soup.', answer: ["Don't add too much salt to the soup", 'Do not add too much salt to the soup'] },
            { prompt: 'Finally, wash the tomatoes before you slice them. (İlk adım)', answer: ['First, wash the tomatoes before you slice them'] },
            { prompt: 'Boils the water in a large pot.', answer: ['Boil the water in a large pot'] },
            { prompt: 'You pouring the milk into the bowl.', answer: ['Pour the milk into the bowl'] },
            { prompt: 'Peel the cheese with a grater.', answer: ['Grate the cheese with a grater'] },
            { prompt: 'Dont forgetting to preheat the oven.', answer: ["Don't forget to preheat the oven", 'Do not forget to preheat the oven'] },
            { prompt: 'Bake the potatoes in hot oil in a frying pan.', answer: ['Fry the potatoes in hot oil in a frying pan'] }
          ]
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

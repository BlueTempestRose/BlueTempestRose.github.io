(() => {
  'use strict';

  const STORAGE = {
    pantry: 'omakase-pantry-v1',
    favorites: 'omakase-favorites-v1',
    steps: 'omakase-steps-v1'
  };

  const CATEGORIES = ['All', 'Protein', 'Vegetables', 'Grains', 'Pantry', 'Fats'];

  const INGREDIENTS = [
    { id: 'salmon', name: 'Salmon', category: 'Protein', emoji: '🐟', aliases: ['salmon fillet', 'sashimi'] },
    { id: 'tuna', name: 'Tuna', category: 'Protein', emoji: '🐟', aliases: ['ahi tuna', 'sashimi'] },
    { id: 'chicken', name: 'Chicken', category: 'Protein', emoji: '🍗', aliases: ['chicken breast', 'chicken thigh'] },
    { id: 'shrimp', name: 'Shrimp', category: 'Protein', emoji: '🍤', aliases: ['prawns'] },
    { id: 'beef', name: 'Beef', category: 'Protein', emoji: '🥩', aliases: ['steak', 'sirloin'] },
    { id: 'tofu', name: 'Tofu', category: 'Protein', emoji: '🧈', aliases: ['firm tofu', 'extra firm tofu'] },
    { id: 'egg', name: 'Eggs', category: 'Protein', emoji: '🥚', aliases: ['egg'] },
    { id: 'bacon', name: 'Bacon', category: 'Protein', emoji: '🥓', aliases: [] },

    { id: 'cucumber', name: 'Cucumber', category: 'Vegetables', emoji: '🥒', aliases: [] },
    { id: 'tomato', name: 'Tomato', category: 'Vegetables', emoji: '🍅', aliases: ['tomatoes'] },
    { id: 'mushroom', name: 'Mushrooms', category: 'Vegetables', emoji: '🍄', aliases: ['shiitake', 'cremini'] },
    { id: 'onion', name: 'Onion', category: 'Vegetables', emoji: '🧅', aliases: ['yellow onion', 'white onion'] },
    { id: 'carrot', name: 'Carrot', category: 'Vegetables', emoji: '🥕', aliases: ['carrots'] },
    { id: 'broccoli', name: 'Broccoli', category: 'Vegetables', emoji: '🥦', aliases: [] },
    { id: 'eggplant', name: 'Eggplant', category: 'Vegetables', emoji: '🍆', aliases: ['aubergine', 'nasu'] },
    { id: 'scallion', name: 'Scallion', category: 'Vegetables', emoji: '🌿', aliases: ['green onion', 'spring onion'] },
    { id: 'garlic', name: 'Garlic', category: 'Vegetables', emoji: '🧄', aliases: ['garlic cloves'] },
    { id: 'ginger', name: 'Ginger', category: 'Vegetables', emoji: '🫚', aliases: ['fresh ginger'] },
    { id: 'lemon', name: 'Lemon', category: 'Vegetables', emoji: '🍋', aliases: ['lemons'] },
    { id: 'avocado', name: 'Avocado', category: 'Vegetables', emoji: '🥑', aliases: [] },
    { id: 'edamame', name: 'Edamame', category: 'Vegetables', emoji: '🫛', aliases: ['soybeans'] },
    { id: 'mango', name: 'Mango', category: 'Vegetables', emoji: '🥭', aliases: [] },
    { id: 'kimchi', name: 'Kimchi', category: 'Vegetables', emoji: '🥬', aliases: [] },
    { id: 'peas', name: 'Peas', category: 'Vegetables', emoji: '🫛', aliases: ['green peas', 'frozen peas'] },
    { id: 'parsley', name: 'Parsley', category: 'Vegetables', emoji: '🌿', aliases: ['flat leaf parsley'] },

    { id: 'rice', name: 'Rice', category: 'Grains', emoji: '🍚', aliases: ['white rice', 'jasmine rice', 'short grain rice'] },
    { id: 'noodles', name: 'Noodles', category: 'Grains', emoji: '🍜', aliases: ['egg noodles', 'wheat noodles'] },
    { id: 'ramen-noodles', name: 'Ramen noodles', category: 'Grains', emoji: '🍜', aliases: ['ramen', 'noodle cakes'] },
    { id: 'panko', name: 'Panko', category: 'Grains', emoji: '🍞', aliases: ['breadcrumbs', 'bread crumbs'] },

    { id: 'soy-sauce', name: 'Soy sauce', category: 'Pantry', emoji: '🍶', aliases: ['soy', 'shoyu', 'tamari'] },
    { id: 'miso', name: 'Miso', category: 'Pantry', emoji: '🥣', aliases: ['miso paste', 'white miso', 'red miso'] },
    { id: 'mirin', name: 'Mirin', category: 'Pantry', emoji: '🍶', aliases: ['sweet rice wine'] },
    { id: 'sesame-oil', name: 'Sesame oil', category: 'Pantry', emoji: '🫗', aliases: ['toasted sesame oil'] },
    { id: 'sesame-seeds', name: 'Sesame seeds', category: 'Pantry', emoji: '🌱', aliases: ['sesame'] },
    { id: 'chili-flakes', name: 'Chili flakes', category: 'Pantry', emoji: '🌶️', aliases: ['red pepper flakes', 'chilli flakes'] },
    { id: 'curry-powder', name: 'Curry powder', category: 'Pantry', emoji: '🍛', aliases: ['japanese curry powder'] },
    { id: 'flour', name: 'Flour', category: 'Pantry', emoji: '🌾', aliases: ['all purpose flour', 'plain flour'] },
    { id: 'mayo', name: 'Mayo', category: 'Pantry', emoji: '🥄', aliases: ['mayonnaise', 'kewpie'] },
    { id: 'sriracha', name: 'Sriracha', category: 'Pantry', emoji: '🌶️', aliases: ['hot sauce', 'chili sauce'] },
    { id: 'brown-sugar', name: 'Brown sugar', category: 'Pantry', emoji: '🍬', aliases: ['sugar'] },
    { id: 'oil', name: 'Cooking oil', category: 'Pantry', emoji: '🫗', aliases: ['vegetable oil', 'canola oil'] },
    { id: 'salt', name: 'Salt', category: 'Pantry', emoji: '🧂', aliases: ['kosher salt'] },

    { id: 'butter', name: 'Butter', category: 'Fats', emoji: '🧈', aliases: ['unsalted butter'] }
  ];

  const STAPLES = ['rice', 'egg', 'garlic', 'ginger', 'scallion', 'soy-sauce', 'sesame-oil', 'sesame-seeds', 'oil', 'salt'];

  const RECIPES = [
    {
      id: 'salmon-bowl',
      name: 'Salmon Soy Butter Donburi',
      description: 'Crisp edged salmon, soy butter glaze, cool cucumber, and rice. Fast, rich, and hard to mess up.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.9,
      tags: ['One bowl', 'High protein'],
      ingredients: ['salmon', 'rice', 'soy-sauce', 'butter', 'scallion', 'sesame-seeds', 'cucumber'],
      qty: { salmon: '6 oz', rice: '1 cup', 'soy-sauce': '1 tbsp', butter: '1 tbsp', scallion: '2 tbsp', 'sesame-seeds': '1 tsp', cucumber: '1/2 cup' },
      steps: [
        'Cook the rice according to the package. Keep it warm and fluff it with a fork.',
        'Pat the salmon dry and season lightly with salt. Sear skin side down in a hot pan until crisp, about 4 minutes.',
        'Flip the salmon, lower the heat, and add butter plus soy sauce. Spoon the foaming glaze over the fish for 1 to 2 minutes.',
        'Slice the cucumber thin and chop the scallion.',
        'Pile rice into bowls, add salmon, then spoon over the pan sauce.',
        'Finish with cucumber, scallion, and sesame seeds. Serve immediately.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Rice_bowl_topped_with_salmon_and_salmon_egg_%2814904439935%29.jpg/960px-Rice_bowl_topped_with_salmon_and_salmon_egg_%2814904439935%29.jpg',
      alt: 'Rice bowl topped with salmon and salmon egg',
      credit: { title: 'Rice bowl topped with salmon and salmon egg', artist: 'pelican', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Rice_bowl_topped_with_salmon_and_salmon_egg_(14904439935).jpg' }
    },
    {
      id: 'katsu-curry',
      name: 'Chicken Katsu Curry',
      description: 'A golden panko cutlet, gentle curry sauce, and rice. The kind of dinner that feels like a treat.',
      minutes: 30,
      difficulty: 'Medium',
      score: 4.8,
      tags: ['Crispy', 'Comfort'],
      ingredients: ['chicken', 'panko', 'egg', 'flour', 'curry-powder', 'onion', 'carrot', 'rice', 'oil'],
      qty: { chicken: '2 cutlets', panko: '1 cup', egg: '1', flour: '1/2 cup', 'curry-powder': '2 tbsp', onion: '1', carrot: '1', rice: '1 cup', oil: 'For frying' },
      steps: [
        'Cook the rice. Dice the onion and carrot into small pieces.',
        'Flatten the chicken slightly, then season with salt. Dredge in flour, dip in beaten egg, and press into panko.',
        'Heat oil in a pan. Fry the cutlets until deeply golden and cooked through, about 4 minutes per side. Drain on a rack.',
        'In a separate pot, soften onion and carrot in a little oil. Stir in curry powder and cook for 1 minute.',
        'Add water gradually, stirring until the sauce turns smooth and thick enough to coat a spoon.',
        'Slice the cutlet and serve over rice with curry sauce poured around it.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg/960px-Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg',
      alt: 'Chicken katsu curry with rice',
      credit: { title: 'Chicken katsu curry rice - Korpan 2023-08-23', artist: 'Andy Li', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg' }
    },
    {
      id: 'miso-ramen',
      name: 'Miso Mushroom Ramen',
      description: 'A quick broth with miso, garlic, ginger, and mushrooms. Add a jammy egg and it feels complete.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.9,
      tags: ['Brothy', 'One pot'],
      ingredients: ['ramen-noodles', 'mushroom', 'miso', 'egg', 'scallion', 'garlic', 'ginger', 'soy-sauce', 'sesame-oil'],
      qty: { 'ramen-noodles': '2 packs', mushroom: '1 cup', miso: '1 tbsp', egg: '2', scallion: '2 tbsp', garlic: '2 cloves', ginger: '1 tsp', 'soy-sauce': '1 tsp', 'sesame-oil': '1 tsp' },
      steps: [
        'Soft boil the eggs for 7 minutes, then cool them in cold water and peel.',
        'Slice the mushrooms. Mince garlic and ginger.',
        'Warm sesame oil in a pot and cook mushrooms until browned. Add garlic and ginger for 30 seconds.',
        'Add water and bring to a simmer. Whisk miso and soy sauce with a ladle of hot broth, then stir it back in.',
        'Cook the ramen noodles in the broth until just tender.',
        'Divide into bowls and top with halved eggs, scallion, and a final drop of sesame oil.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Ramen_Bowl_2.jpg/960px-Ramen_Bowl_2.jpg',
      alt: 'Ramen bowl with noodles and toppings',
      credit: { title: 'Ramen Bowl 2', artist: 'Shisma', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Ramen_Bowl_2.jpg' }
    },
    {
      id: 'spicy-tuna',
      name: 'Spicy Tuna Rice Bites',
      description: 'Cool spicy tuna over crisp rice squares. Small, sharp, and dangerous if you are sharing.',
      minutes: 25,
      difficulty: 'Medium',
      score: 4.8,
      tags: ['Party food', 'No cook fish'],
      ingredients: ['tuna', 'rice', 'sriracha', 'mayo', 'cucumber', 'sesame-oil', 'scallion', 'panko'],
      qty: { tuna: '8 oz', rice: '1 cup', sriracha: '1 tbsp', mayo: '2 tbsp', cucumber: '1/2 cup', 'sesame-oil': '1 tsp', scallion: '1 tbsp', panko: '2 tbsp' },
      steps: [
        'Cook the rice, then press it into a shallow tray and chill until firm.',
        'Cut the chilled rice into small squares.',
        'Toss the squares with a little sesame oil and panko, then bake or pan sear until the edges crisp.',
        'Mix tuna with mayo, sriracha, and chopped scallion.',
        'Dice the cucumber small for freshness.',
        'Spoon spicy tuna onto each rice square and top with cucumber. Serve right away.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_%282839860268%29.jpg/960px-Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_%282839860268%29.jpg',
      alt: 'Spicy tuna sushi rolls on a plate',
      credit: { title: 'Chilli Mussels and Spicy Tuna Sushi Rolls - Diane Sushi special', artist: 'Alpha', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_(2839860268).jpg' }
    },
    {
      id: 'shrimp-rice',
      name: 'Garlic Shrimp Fried Rice',
      description: 'Day old rice, plump shrimp, egg ribbons, and garlic. The fastest way to make leftovers feel planned.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.7,
      tags: ['One pan', 'Leftover friendly'],
      ingredients: ['shrimp', 'rice', 'egg', 'garlic', 'peas', 'soy-sauce', 'scallion', 'sesame-oil'],
      qty: { shrimp: '8 oz', rice: '2 cups cooked', egg: '2', garlic: '3 cloves', peas: '1/2 cup', 'soy-sauce': '1 tbsp', scallion: '2 tbsp', 'sesame-oil': '1 tsp' },
      steps: [
        'Use cold cooked rice if you have it. Break up any clumps with your hands.',
        'Scramble the eggs in a hot oiled pan and set them aside.',
        'Sear the shrimp until pink, then remove them so they do not overcook.',
        'Add garlic to the pan for 20 seconds, then add rice and peas. Toss until hot.',
        'Return egg and shrimp. Add soy sauce and sesame oil.',
        'Toss for 1 minute, then finish with scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Shrimp_Fried_Rice_%28Taiwan%29.jpg/960px-Shrimp_Fried_Rice_%28Taiwan%29.jpg',
      alt: 'Shrimp fried rice in a bowl',
      credit: { title: 'Shrimp Fried Rice (Taiwan)', artist: 'Ralff Nestor Nacor', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Shrimp_Fried_Rice_(Taiwan).jpg' }
    },
    {
      id: 'scallion-noodles',
      name: 'Ginger Scallion Noodles',
      description: 'A bowl of glossy noodles with the sharp freshness of ginger, scallion, and chili.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.7,
      tags: ['Vegetarian', 'Pantry meal'],
      ingredients: ['noodles', 'ginger', 'scallion', 'soy-sauce', 'sesame-oil', 'garlic', 'chili-flakes'],
      qty: { noodles: '2 portions', ginger: '1 tbsp', scallion: '1/4 cup', 'soy-sauce': '1 tbsp', 'sesame-oil': '1 tbsp', garlic: '1 clove', 'chili-flakes': '1/2 tsp' },
      steps: [
        'Finely chop the scallion and grate the ginger. Mince the garlic.',
        'Boil the noodles until just tender, then drain well.',
        'Put noodles in a bowl with soy sauce and sesame oil. Toss while warm.',
        'Add ginger, garlic, scallion, and chili flakes.',
        'Toss again until every strand looks glossy.',
        'Taste and add more soy sauce only if it needs salt.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg/960px-Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg',
      alt: 'Ginger scallion noodles with vegetables',
      credit: { title: 'Ginger Scallion Noodles, pickled shiitake, cucumber, wakame', artist: 'T.Tseng', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake,_cucumber,_wakame.jpg' }
    },
    {
      id: 'tomato-egg',
      name: 'Tomato Egg Donburi',
      description: 'Soft eggs, glossy tomato sauce, and rice. Simple comfort food that takes almost no planning.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.6,
      tags: ['Vegetarian', 'Comfort'],
      ingredients: ['tomato', 'egg', 'rice', 'scallion', 'soy-sauce', 'sesame-oil'],
      qty: { tomato: '2', egg: '3', rice: '1 cup', scallion: '1 tbsp', 'soy-sauce': '1 tsp', 'sesame-oil': '1 tsp' },
      steps: [
        'Cook or reheat the rice.',
        'Chop the tomatoes into small pieces. Beat the eggs lightly.',
        'Scramble the eggs softly in an oiled pan, then set them aside while still glossy.',
        'Add tomatoes to the same pan and cook until they collapse into a sauce.',
        'Return the eggs and fold them through. Add soy sauce.',
        'Serve over rice with scallion and a small drizzle of sesame oil.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Chicken_Leg_Rice_with_Fried_Egg_%26_Tomato_Sauce.jpg/960px-Chicken_Leg_Rice_with_Fried_Egg_%26_Tomato_Sauce.jpg',
      alt: 'Rice with fried egg and tomato sauce',
      credit: { title: 'Chicken Leg Rice with Fried Egg and Tomato Sauce', artist: 'Ceeseven', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Chicken_Leg_Rice_with_Fried_Egg_%26_Tomato_Sauce.jpg' }
    },
    {
      id: 'beef-teriyaki',
      name: 'Beef Teriyaki Rice Bowl',
      description: 'Sweet soy glazed beef with broccoli and sesame over rice. A reliable dinner for a hungry night.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.8,
      tags: ['High protein', 'Skillet'],
      ingredients: ['beef', 'rice', 'soy-sauce', 'mirin', 'brown-sugar', 'garlic', 'broccoli', 'sesame-seeds'],
      qty: { beef: '10 oz', rice: '1 cup', 'soy-sauce': '2 tbsp', mirin: '1 tbsp', 'brown-sugar': '1 tsp', garlic: '2 cloves', broccoli: '1 cup', 'sesame-seeds': '1 tsp' },
      steps: [
        'Cook the rice and cut the broccoli into small florets.',
        'Whisk soy sauce, mirin, brown sugar, and minced garlic in a small bowl.',
        'Sear the beef in a hot pan until browned on both sides.',
        'Add broccoli to the pan with a splash of water and cover for 2 minutes to steam.',
        'Pour in the teriyaki sauce and toss until it coats the beef and broccoli.',
        'Serve over rice and finish with sesame seeds.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg/960px-Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg',
      alt: 'Teriyaki beef and chicken rice bowl',
      credit: { title: 'Bowl of Teriyaki chicken and beef YakinikuCNE', artist: 'CNEcija12345', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg' }
    },
    {
      id: 'miso-eggplant',
      name: 'Miso Glazed Eggplant',
      description: 'Nasu dengaku energy, made at home. Caramelized miso on soft eggplant with rice on the side.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.6,
      tags: ['Vegetarian', 'Sweet savory'],
      ingredients: ['eggplant', 'miso', 'mirin', 'soy-sauce', 'sesame-oil', 'scallion', 'sesame-seeds', 'rice'],
      qty: { eggplant: '1 large', miso: '1 tbsp', mirin: '1 tbsp', 'soy-sauce': '1 tsp', 'sesame-oil': '1 tbsp', scallion: '1 tbsp', 'sesame-seeds': '1 tsp', rice: '1 cup' },
      steps: [
        'Cook the rice. Halve the eggplant lengthwise and score the flesh in a crosshatch.',
        'Brush eggplant with sesame oil and roast or pan cook cut side down until soft and browned.',
        'Mix miso, mirin, and soy sauce into a smooth glaze.',
        'Spread glaze over the eggplant and cook for another 2 to 3 minutes until bubbling.',
        'Scatter with scallion and sesame seeds.',
        'Serve with rice and spoon any extra glaze over the top.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Jin_Kichi%2C_Hampstead%2C_London_%283955079167%29.jpg/960px-Jin_Kichi%2C_Hampstead%2C_London_%283955079167%29.jpg',
      alt: 'Miso glazed eggplant at a Japanese restaurant',
      credit: { title: 'Jin Kichi, Hampstead, London, nasu dengaku', artist: 'Ewan Munro', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Jin_Kichi,_Hampstead,_London_(3955079167).jpg' }
    },
    {
      id: 'tofu-poke',
      name: 'Crispy Tofu Poke Bowl',
      description: 'Cold, colorful, and balanced. Crispy tofu with cucumber, edamame, mango, and sesame rice.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.7,
      tags: ['Vegetarian', 'Fresh'],
      ingredients: ['tofu', 'rice', 'cucumber', 'avocado', 'edamame', 'mango', 'soy-sauce', 'sesame-oil', 'sesame-seeds', 'scallion'],
      qty: { tofu: '8 oz', rice: '1 cup', cucumber: '1/2 cup', avocado: '1/2', edamame: '1/2 cup', mango: '1/2 cup', 'soy-sauce': '1 tbsp', 'sesame-oil': '1 tsp', 'sesame-seeds': '1 tsp', scallion: '1 tbsp' },
      steps: [
        'Cook the rice and let it cool slightly.',
        'Press the tofu, cube it, and sear in a hot pan until all sides are crisp.',
        'Dice cucumber, avocado, and mango. Warm the edamame if frozen.',
        'Toss the rice with soy sauce and sesame oil.',
        'Build the bowl with rice, tofu, and all the prepared toppings.',
        'Finish with sesame seeds and scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Fried_Tofu_Poke_Bowl_%28M%29_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg/960px-Fried_Tofu_Poke_Bowl_%28M%29_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg',
      alt: 'Fried tofu poke bowl with rice and vegetables',
      credit: { title: 'Fried Tofu Poke Bowl with Wasabi Soy sauce - Kitokito', artist: 'Andy Li', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Fried_Tofu_Poke_Bowl_(M)_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg' }
    },
    {
      id: 'kimchi-rice',
      name: 'Bacon Kimchi Fried Rice',
      description: 'Smoky bacon, tangy kimchi, and a runny egg. Loud flavors, very little effort.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.8,
      tags: ['One pan', 'Bold'],
      ingredients: ['bacon', 'kimchi', 'rice', 'egg', 'scallion', 'soy-sauce', 'sesame-oil'],
      qty: { bacon: '4 slices', kimchi: '1 cup', rice: '2 cups cooked', egg: '2', scallion: '1 tbsp', 'soy-sauce': '1 tsp', 'sesame-oil': '1 tsp' },
      steps: [
        'Cook the bacon in a pan until crisp, then chop it and keep the rendered fat.',
        'Add chopped kimchi to the pan and fry until it darkens slightly.',
        'Add cold cooked rice and press it into the pan so it heats evenly.',
        'Stir in soy sauce and sesame oil.',
        'Fry the eggs separately until the whites set and the yolks stay soft.',
        'Serve the rice in bowls with bacon, scallion, and an egg on top.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Kimchi_Fried_Rice%2C_Farm_Egg.jpg/960px-Kimchi_Fried_Rice%2C_Farm_Egg.jpg',
      alt: 'Kimchi fried rice topped with a farm egg',
      credit: { title: 'Kimchi Fried Rice, Farm Egg', artist: 'T.Tseng', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Kimchi_Fried_Rice,_Farm_Egg.jpg' }
    },
    {
      id: 'lemon-chicken',
      name: 'Lemon Garlic Chicken Rice',
      description: 'Golden chicken thighs with a bright butter pan sauce. Simple, reliable, and good with rice.',
      minutes: 25,
      difficulty: 'Easy',
      score: 4.7,
      tags: ['Skillet', 'Weeknight'],
      ingredients: ['chicken', 'lemon', 'garlic', 'butter', 'soy-sauce', 'rice', 'parsley'],
      qty: { chicken: '2 thighs', lemon: '1', garlic: '3 cloves', butter: '1 tbsp', 'soy-sauce': '1 tsp', rice: '1 cup', parsley: '1 tbsp' },
      steps: [
        'Cook the rice. Season the chicken with salt and pepper.',
        'Sear chicken skin side down in a hot pan until deeply golden, then flip and finish through.',
        'Remove the chicken to rest. Add butter, smashed garlic, soy sauce, and lemon juice to the pan.',
        'Simmer the pan sauce until it slightly thickens.',
        'Slice the chicken and spoon the lemon garlic sauce over it.',
        'Serve with rice and chopped parsley.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Chinese_fried_chicken_%286822571449%29.jpg/960px-Chinese_fried_chicken_%286822571449%29.jpg',
      alt: 'Garlic chicken with lemon and lettuce',
      credit: { title: 'Chinese fried chicken', artist: 'pelican', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Chinese_fried_chicken_(6822571449).jpg' }
    }
  ];

  const ingredientById = new Map(INGREDIENTS.map(item => [item.id, item]));
  const recipeById = new Map(RECIPES.map(item => [item.id, item]));

  const el = {
    selectedCount: document.getElementById('selectedCount'),
    readyCount: document.getElementById('readyCount'),
    categoryTabs: document.getElementById('categoryTabs'),
    ingredientGrid: document.getElementById('ingredientGrid'),
    ingredientSearch: document.getElementById('ingredientSearch'),
    staplesBtn: document.getElementById('staplesBtn'),
    clearBtn: document.getElementById('clearBtn'),
    selectedChips: document.getElementById('selectedChips'),
    trayCount: document.getElementById('trayCount'),
    sortSelect: document.getElementById('sortSelect'),
    readyOnly: document.getElementById('readyOnly'),
    resultSummary: document.getElementById('resultSummary'),
    recipeGrid: document.getElementById('recipeGrid'),
    emptyState: document.getElementById('emptyState'),
    resetFilterBtn: document.getElementById('resetFilterBtn'),
    surpriseBtn: document.getElementById('surpriseBtn'),
    toast: document.getElementById('toast'),
    recipeDialog: document.getElementById('recipeDialog'),
    dialogContent: document.getElementById('dialogContent'),
    helpDialog: document.getElementById('helpDialog'),
    helpBtn: document.getElementById('helpBtn'),
    helpClose: document.getElementById('helpClose'),
    helpGotIt: document.getElementById('helpGotIt'),
    creditsDialog: document.getElementById('creditsDialog'),
    creditsBtn: document.getElementById('creditsBtn'),
    creditsClose: document.getElementById('creditsClose'),
    creditsList: document.getElementById('creditsList')
  };

  const state = {
    selected: loadSet(STORAGE.pantry),
    favorites: loadSet(STORAGE.favorites),
    completed: loadSet(STORAGE.steps),
    category: 'All',
    query: '',
    sort: 'best',
    readyOnly: false,
    currentRecipe: null,
    servings: 2,
    cooking: false,
    focusIndex: 0
  };

  let toastTimer = null;

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      return new Set();
    }
  }

  function saveSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (error) {
      /* Local storage can be unavailable in some private contexts. */
    }
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.toast.classList.remove('show'), 1900);
  }

  function ingredientLabel(id, qty) {
    const ingredient = ingredientById.get(id);
    if (!ingredient) return id;
    const amount = qty || '';
    return amount ? `${amount} ${ingredient.name}` : ingredient.name;
  }

  function formatFraction(value) {
    const whole = Math.floor(value);
    const fraction = Math.round((value - whole) * 4) / 4;
    const labels = { 0.25: '1/4', 0.5: '1/2', 0.75: '3/4' };
    if (labels[fraction]) return whole ? `${whole} ${labels[fraction]}` : labels[fraction];
    return String(Number(value.toFixed(2)));
  }

  function scaleQty(qty, factor) {
    if (!qty) return '';
    const match = qty.match(/^(\d+(?:\.\d+)?|\d+\/\d+)\s*(.*)$/);
    if (!match) return qty;
    let base;
    if (match[1].includes('/')) {
      const parts = match[1].split('/');
      base = Number(parts[0]) / Number(parts[1]);
    } else {
      base = Number(match[1]);
    }
    const scaled = Math.round(base * factor * 4) / 4;
    const rest = match[2].trim();
    return rest ? `${formatFraction(scaled)} ${rest}` : formatFraction(scaled);
  }

  function statusFor(recipe) {
    const have = [];
    const missing = [];
    recipe.ingredients.forEach(id => {
      if (state.selected.has(id)) have.push(id);
      else missing.push(id);
    });
    const coverage = recipe.ingredients.length ? have.length / recipe.ingredients.length : 0;
    const speed = Math.max(0, 1 - Math.max(0, recipe.minutes - 10) / 30);
    const rank = coverage * 62 + (recipe.score / 5) * 23 + speed * 15;
    return {
      have,
      missing,
      coverage,
      match: Math.round(coverage * 100),
      rank,
      ready: missing.length === 0
    };
  }

  function rankedItems() {
    const items = RECIPES.map(recipe => ({ recipe, status: statusFor(recipe) }));
    const visible = state.readyOnly ? items.filter(item => item.status.ready) : items;
    visible.sort((a, b) => {
      if (state.sort === 'fast') return a.recipe.minutes - b.recipe.minutes || b.status.rank - a.status.rank;
      if (state.sort === 'missing') return a.status.missing.length - b.status.missing.length || b.status.rank - a.status.rank;
      if (state.sort === 'rating') return b.recipe.score - a.recipe.score || b.status.rank - a.status.rank;
      return b.status.rank - a.status.rank;
    });
    return visible;
  }

  function matchesQuery(ingredient) {
    if (!state.query) return true;
    const haystack = [ingredient.name, ingredient.category, ...ingredient.aliases].join(' ').toLowerCase();
    return haystack.includes(state.query.toLowerCase());
  }

  function renderCategories() {
    el.categoryTabs.innerHTML = CATEGORIES.map(category => `
      <button type="button" data-category="${category}" aria-pressed="${category === state.category}">${category}</button>
    `).join('');
  }

  function renderIngredients() {
    const visible = INGREDIENTS.filter(ingredient => {
      const inCategory = state.category === 'All' || ingredient.category === state.category;
      return inCategory && matchesQuery(ingredient);
    });

    if (!visible.length) {
      el.ingredientGrid.innerHTML = '<p class="no-ingredients">No ingredient matched that search. Try rice, chicken, or green onion.</p>';
      return;
    }

    el.ingredientGrid.innerHTML = visible.map(ingredient => {
      const selected = state.selected.has(ingredient.id);
      return `
        <button type="button" class="ingredient-chip${selected ? ' selected' : ''}" data-ingredient="${ingredient.id}" aria-pressed="${selected}">
          <span class="emoji" aria-hidden="true">${ingredient.emoji}</span>
          <span class="chip-label">${ingredient.name}</span>
          <span class="chip-check" aria-hidden="true">${selected ? '✓' : ''}</span>
        </button>
      `;
    }).join('');
  }

  function renderSelected() {
    const selectedIngredients = INGREDIENTS.filter(ingredient => state.selected.has(ingredient.id));
    el.trayCount.textContent = String(selectedIngredients.length);
    el.selectedCount.textContent = String(selectedIngredients.length);

    if (!selectedIngredients.length) {
      el.selectedChips.innerHTML = '<p class="tray-empty">Nothing selected yet. Start with a protein or a grain.</p>';
      return;
    }

    el.selectedChips.innerHTML = selectedIngredients.map(ingredient => `
      <span class="selected-chip">${ingredient.name}<button type="button" data-remove="${ingredient.id}" aria-label="Remove ${ingredient.name}">&times;</button></span>
    `).join('');
  }

  function cardHTML(item, index) {
    const { recipe, status } = item;
    const saved = state.favorites.has(recipe.id);
    const missingCopy = status.missing.length ? `${status.missing.length} missing` : 'Ready now';
    return `
      <article class="recipe-card">
        <button type="button" class="card-image" data-open="${recipe.id}" aria-label="Open ${recipe.name} recipe">
          <img src="${recipe.image}" alt="${recipe.alt}" loading="lazy">
          ${index === 0 ? '<span class="top-badge">TOP PICK</span>' : ''}
          <span class="score-badge">★ ${recipe.score.toFixed(1)}</span>
          <span class="match-badge">${status.match}% match</span>
        </button>
        <div class="card-body">
          <div class="card-kicker"><span>${recipe.minutes} min</span><span>${recipe.difficulty}</span></div>
          <h3>${recipe.name}</h3>
          <p>${recipe.description}</p>
          <div class="card-ingredients">
            <span class="mini-pill">${status.have.length} have</span>
            <span class="mini-pill${status.missing.length ? ' need' : ''}">${missingCopy}</span>
          </div>
          <div class="card-foot">
            <button type="button" class="card-btn" data-open="${recipe.id}">View recipe &#8594;</button>
            <button type="button" class="fav-btn${saved ? ' saved' : ''}" data-fav="${recipe.id}" aria-label="${saved ? 'Remove saved recipe' : 'Save recipe'}: ${recipe.name}">${saved ? '♥' : '♡'}</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderResults() {
    const items = rankedItems();
    const allItems = RECIPES.map(recipe => ({ recipe, status: statusFor(recipe) }));
    const readyTotal = allItems.filter(item => item.status.ready).length;

    el.readyCount.textContent = String(readyTotal);
    el.emptyState.hidden = items.length > 0;
    el.recipeGrid.innerHTML = items.map(cardHTML).join('');

    if (!state.selected.size) {
      el.resultSummary.textContent = 'These are the house favorites. Add a few ingredients to see personalized matches.';
    } else if (readyTotal > 0) {
      el.resultSummary.textContent = `${readyTotal} of ${RECIPES.length} recipes are ready now. The rest show the smallest gaps first.`;
    } else {
      el.resultSummary.textContent = 'Nothing is fully stocked yet. These are the closest fits, sorted by what you already have.';
    }
  }

  function render() {
    renderCategories();
    renderIngredients();
    renderSelected();
    renderResults();
  }

  function ingredientLine(id, factor) {
    const qty = state.currentRecipe.qty[id];
    return ingredientLabel(id, scaleQty(qty, factor));
  }

  function renderDialog(recipe) {
    const status = statusFor(recipe);
    const factor = state.servings / 2;
    const haveLines = status.have.map(id => `<li><span>${ingredientLine(id, factor)}</span><span>have</span></li>`).join('');
    const missingLines = status.missing.map(id => `<li><span>${ingredientLine(id, factor)}</span><span>need</span></li>`).join('');
    const stepLines = recipe.steps.map((step, index) => {
      const key = `${recipe.id}:${index}`;
      const done = state.completed.has(key);
      return `<li data-step="${index}" class="${done ? 'done' : ''}"><span class="step-num">${done ? '✓' : String(index + 1).padStart(2, '0')}</span><span class="step-text">${step}</span></li>`;
    }).join('');

    el.dialogContent.innerHTML = `
      <button class="dialog-close" type="button" data-close aria-label="Close recipe">&times;</button>
      <section class="recipe-hero">
        <img src="${recipe.image}" alt="${recipe.alt}">
        <div class="recipe-hero-copy">
          <p class="section-label">Chef's pick / House score ${recipe.score.toFixed(1)}</p>
          <h2 id="dialogTitle">${recipe.name}</h2>
          <div class="recipe-meta">
            <span>${recipe.minutes} minutes</span><span class="meta-divider"></span>
            <span>${recipe.difficulty}</span><span class="meta-divider"></span>
            <span>${status.match}% match</span><span class="meta-divider"></span>
            <span class="serving-control">
              <button type="button" data-serving="-1" aria-label="Decrease servings">&minus;</button>
              <span>Serves ${state.servings}</span>
              <button type="button" data-serving="1" aria-label="Increase servings">+</button>
            </span>
          </div>
        </div>
      </section>

      <section class="recipe-body">
        <div class="ingredient-columns">
          <div class="ingredient-box">
            <h3>You have <span>${status.have.length}</span></h3>
            <ul>${haveLines || '<li class="empty-line">None selected yet. Add ingredients to see them here.</li>'}</ul>
          </div>
          <div class="ingredient-box need">
            <h3>Need to grab <span>${status.missing.length}</span></h3>
            <ul>${missingLines || '<li class="empty-line">Nothing. You can start cooking.</li>'}</ul>
          </div>
        </div>

        <div class="steps-head">
          <h3>Method</h3>
          <div class="steps-head-actions">
            <button class="mini-btn" type="button" id="copyMissing">Copy missing list</button>
            <button class="mini-btn primary" type="button" id="startCook">Start cooking mode</button>
          </div>
        </div>
        <ol class="steps">${stepLines}</ol>
        <p class="photo-note">Photo: ${recipe.credit.title} by ${recipe.credit.artist}, ${recipe.credit.license}. Full source links are in Photo credits.</p>
      </section>

      <section class="cook-mode" hidden>
        <p class="cook-progress" id="cookProgress"></p>
        <div class="cook-progress-bar"><span id="cookBar"></span></div>
        <div class="cook-step-card">
          <span class="big-num" id="focusNum"></span>
          <p id="focusText"></p>
        </div>
        <div class="cook-actions">
          <button class="mini-btn" type="button" id="backToRecipe">Recipe details</button>
          <button class="mini-btn" type="button" id="prevStep">Back</button>
          <button class="mini-btn primary" type="button" id="nextStep">Next step</button>
        </div>
        <p class="cook-finish">Steps stay checked when you come back to the recipe.</p>
      </section>
    `;

    el.recipeDialog.classList.toggle('cooking', state.cooking);
    el.dialogContent.querySelector('.recipe-body').hidden = state.cooking;
    el.dialogContent.querySelector('.cook-mode').hidden = !state.cooking;
    updateCookMode();
  }

  function updateCookMode() {
    const recipe = state.currentRecipe;
    if (!recipe) return;
    const progress = document.getElementById('cookProgress');
    if (!progress) return;
    const total = recipe.steps.length;
    state.focusIndex = Math.max(0, Math.min(total - 1, state.focusIndex));
    progress.textContent = `Step ${state.focusIndex + 1} of ${total}`;
    document.getElementById('cookBar').style.width = `${((state.focusIndex + 1) / total) * 100}%`;
    document.getElementById('focusNum').textContent = String(state.focusIndex + 1).padStart(2, '0');
    document.getElementById('focusText').textContent = recipe.steps[state.focusIndex];
    const prev = document.getElementById('prevStep');
    const next = document.getElementById('nextStep');
    prev.disabled = state.focusIndex === 0;
    next.textContent = state.focusIndex === total - 1 ? 'Finish' : 'Next step';
  }

  function openDialog(dialog) {
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
  }

  function closeDialog(dialog) {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
    document.body.style.overflow = '';
  }

  function openRecipe(id) {
    const recipe = recipeById.get(id);
    if (!recipe) return;
    state.currentRecipe = recipe;
    state.servings = 2;
    state.cooking = false;
    state.focusIndex = 0;
    renderDialog(recipe);
    openDialog(el.recipeDialog);
  }

  async function copyText(text, message) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(message);
    } catch (error) {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand('copy');
        showToast(message);
      } catch (fallbackError) {
        showToast('Copy is unavailable in this browser.');
      }
      helper.remove();
    }
  }

  function renderCredits() {
    el.creditsList.innerHTML = RECIPES.map(recipe => `
      <div><b>${recipe.name}</b><br>${recipe.credit.title} by ${recipe.credit.artist}, ${recipe.credit.license}. <a href="${recipe.credit.url}" target="_blank" rel="noopener noreferrer">View source</a></div>
    `).join('');
  }

  el.categoryTabs.addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    state.category = button.dataset.category;
    renderCategories();
    renderIngredients();
  });

  el.ingredientGrid.addEventListener('click', event => {
    const button = event.target.closest('[data-ingredient]');
    if (!button) return;
    const id = button.dataset.ingredient;
    if (state.selected.has(id)) state.selected.delete(id);
    else state.selected.add(id);
    saveSet(STORAGE.pantry, state.selected);
    renderIngredients();
    renderSelected();
    renderResults();
  });

  el.selectedChips.addEventListener('click', event => {
    const button = event.target.closest('[data-remove]');
    if (!button) return;
    state.selected.delete(button.dataset.remove);
    saveSet(STORAGE.pantry, state.selected);
    renderIngredients();
    renderSelected();
    renderResults();
  });

  el.ingredientSearch.addEventListener('input', event => {
    state.query = event.target.value.trim();
    renderIngredients();
  });

  el.staplesBtn.addEventListener('click', () => {
    const allSelected = STAPLES.every(id => state.selected.has(id));
    STAPLES.forEach(id => {
      if (allSelected) state.selected.delete(id);
      else state.selected.add(id);
    });
    saveSet(STORAGE.pantry, state.selected);
    renderIngredients();
    renderSelected();
    renderResults();
    showToast(allSelected ? 'Pantry staples removed' : 'Pantry staples added');
  });

  el.clearBtn.addEventListener('click', () => {
    state.selected.clear();
    saveSet(STORAGE.pantry, state.selected);
    render();
    showToast('Pantry cleared');
  });

  el.sortSelect.addEventListener('change', event => {
    state.sort = event.target.value;
    renderResults();
  });

  el.readyOnly.addEventListener('change', event => {
    state.readyOnly = event.target.checked;
    renderResults();
  });

  el.resetFilterBtn.addEventListener('click', () => {
    state.readyOnly = false;
    el.readyOnly.checked = false;
    renderResults();
  });

  el.surpriseBtn.addEventListener('click', () => {
    const items = rankedItems();
    if (!items.length) {
      showToast('Turn off Ready now first');
      return;
    }
    openRecipe(items[0].recipe.id);
    showToast(`Tonight: ${items[0].recipe.name}`);
  });

  el.recipeGrid.addEventListener('click', event => {
    const open = event.target.closest('[data-open]');
    if (open) {
      openRecipe(open.dataset.open);
      return;
    }
    const fav = event.target.closest('[data-fav]');
    if (!fav) return;
    const id = fav.dataset.fav;
    if (state.favorites.has(id)) state.favorites.delete(id);
    else state.favorites.add(id);
    saveSet(STORAGE.favorites, state.favorites);
    renderResults();
    showToast(state.favorites.has(id) ? 'Recipe saved' : 'Recipe removed');
  });

  el.dialogContent.addEventListener('click', event => {
    const recipe = state.currentRecipe;
    if (!recipe) return;

    if (event.target.closest('[data-close]')) {
      closeDialog(el.recipeDialog);
      return;
    }

    const serving = event.target.closest('[data-serving]');
    if (serving) {
      const delta = Number(serving.dataset.serving);
      state.servings = Math.max(1, Math.min(8, state.servings + delta));
      renderDialog(recipe);
      return;
    }

    const step = event.target.closest('[data-step]');
    if (step) {
      const key = `${recipe.id}:${step.dataset.step}`;
      if (state.completed.has(key)) state.completed.delete(key);
      else state.completed.add(key);
      saveSet(STORAGE.steps, state.completed);
      step.classList.toggle('done', state.completed.has(key));
      step.querySelector('.step-num').textContent = state.completed.has(key) ? '✓' : String(Number(step.dataset.step) + 1).padStart(2, '0');
      return;
    }

    if (event.target.closest('#copyMissing')) {
      const status = statusFor(recipe);
      const factor = state.servings / 2;
      const lines = status.missing.map(id => `- ${ingredientLine(id, factor)}`);
      copyText(lines.length ? lines.join('\n') : 'Nothing missing. Ready to cook.', lines.length ? 'Missing list copied' : 'Nothing missing');
      return;
    }

    if (event.target.closest('#startCook')) {
      state.cooking = true;
      state.focusIndex = 0;
      renderDialog(recipe);
      return;
    }

    if (event.target.closest('#backToRecipe')) {
      state.cooking = false;
      renderDialog(recipe);
      return;
    }

    if (event.target.closest('#prevStep')) {
      state.focusIndex = Math.max(0, state.focusIndex - 1);
      updateCookMode();
      return;
    }

    if (event.target.closest('#nextStep')) {
      const total = recipe.steps.length;
      const key = `${recipe.id}:${state.focusIndex}`;
      state.completed.add(key);
      saveSet(STORAGE.steps, state.completed);
      if (state.focusIndex === total - 1) {
        showToast('Dinner done');
        closeDialog(el.recipeDialog);
      } else {
        state.focusIndex += 1;
        updateCookMode();
      }
    }
  });

  el.helpBtn.addEventListener('click', () => openDialog(el.helpDialog));
  el.helpClose.addEventListener('click', () => closeDialog(el.helpDialog));
  el.helpGotIt.addEventListener('click', () => closeDialog(el.helpDialog));
  el.creditsBtn.addEventListener('click', () => openDialog(el.creditsDialog));
  el.creditsClose.addEventListener('click', () => closeDialog(el.creditsDialog));

  [el.recipeDialog, el.helpDialog, el.creditsDialog].forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener('close', () => {
      document.body.style.overflow = '';
    });
  });

  renderCredits();
  render();
})();

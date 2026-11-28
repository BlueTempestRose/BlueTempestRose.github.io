(() => {
  'use strict';

  const STORAGE = {
    pantry: 'omakase-pantry-v1',
    favorites: 'omakase-favorites-v1',
    steps: 'omakase-steps-v1'
  };

  const CATEGORIES = ['All', 'Protein', 'Vegetables', 'Grains', 'Pantry', 'Global', 'Dairy', 'Fats'];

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
    { id: 'honey', name: 'Honey', category: 'Pantry', emoji: '🍯', aliases: ['honey sauce'] },
    { id: 'black-pepper', name: 'Black pepper', category: 'Pantry', emoji: '🧂', aliases: ['pepper', 'ground black pepper'] },
    { id: 'oil', name: 'Cooking oil', category: 'Pantry', emoji: '🫗', aliases: ['vegetable oil', 'canola oil'] },
    { id: 'salt', name: 'Salt', category: 'Pantry', emoji: '🧂', aliases: ['kosher salt'] },

    { id: 'butter', name: 'Butter', category: 'Fats', emoji: '🧈', aliases: ['unsalted butter'] },

    { id: 'ground-beef', name: 'Ground beef', category: 'Protein', emoji: '🥩', aliases: ['beef mince', 'hamburger meat'] },
    { id: 'spam', name: 'Spam', category: 'Protein', emoji: '🥓', aliases: ['luncheon meat', 'spam musubi'] },
    { id: 'ham', name: 'Ham', category: 'Protein', emoji: '🍖', aliases: ['sliced ham', 'cooked ham'] },
    { id: 'sausage', name: 'Sausage', category: 'Protein', emoji: '🌭', aliases: ['hot dogs', 'frankfurters'] },

    { id: 'lettuce', name: 'Lettuce', category: 'Vegetables', emoji: '🥬', aliases: ['romaine', 'iceberg lettuce'] },
    { id: 'napa-cabbage', name: 'Napa cabbage', category: 'Vegetables', emoji: '🥬', aliases: ['napa', 'chinese cabbage'] },
    { id: 'bok-choy', name: 'Bok choy', category: 'Vegetables', emoji: '🥬', aliases: ['pak choi', 'baby bok choy'] },
    { id: 'cabbage', name: 'Cabbage', category: 'Vegetables', emoji: '🥬', aliases: ['green cabbage'] },
    { id: 'daikon', name: 'Daikon radish', category: 'Vegetables', emoji: '🥗', aliases: ['daikon', 'white radish'] },
    { id: 'bean-sprouts', name: 'Bean sprouts', category: 'Vegetables', emoji: '🌱', aliases: ['sprouts', 'mung bean sprouts'] },
    { id: 'bell-pepper', name: 'Bell pepper', category: 'Vegetables', emoji: '🫑', aliases: ['capsicum', 'sweet pepper'] },
    { id: 'snow-peas', name: 'Snow peas', category: 'Vegetables', emoji: '🫛', aliases: ['snow pea', 'mangetout'] },
    { id: 'green-beans', name: 'Green beans', category: 'Vegetables', emoji: '🫘', aliases: ['string beans'] },
    { id: 'potato', name: 'Potato', category: 'Vegetables', emoji: '🥔', aliases: ['potatoes'] },
    { id: 'corn', name: 'Corn', category: 'Vegetables', emoji: '🌽', aliases: ['sweet corn'] },
    { id: 'pineapple', name: 'Pineapple', category: 'Vegetables', emoji: '🍍', aliases: ['pineapple chunks'] },
    { id: 'lime', name: 'Lime', category: 'Vegetables', emoji: '🍋', aliases: ['limes'] },
    { id: 'cilantro', name: 'Cilantro', category: 'Vegetables', emoji: '🌿', aliases: ['coriander leaves'] },
    { id: 'perilla', name: 'Perilla leaves', category: 'Vegetables', emoji: '🍃', aliases: ['sesame leaves', 'shiso'] },
    { id: 'taro', name: 'Taro root', category: 'Vegetables', emoji: '🥔', aliases: ['taro'] },
    { id: 'seaweed', name: 'Seaweed', category: 'Vegetables', emoji: '🌊', aliases: ['gim', 'wakame', 'kelp'] },

    { id: 'rice-noodles', name: 'Rice noodles', category: 'Grains', emoji: '🍜', aliases: ['vermicelli', 'rice vermicelli'] },
    { id: 'macaroni', name: 'Macaroni', category: 'Grains', emoji: '🍝', aliases: ['macaroni pasta', 'elbow pasta'] },
    { id: 'bread', name: 'Bread', category: 'Grains', emoji: '🍞', aliases: ['sandwich bread', 'toast'] },
    { id: 'burger-buns', name: 'Burger buns', category: 'Grains', emoji: '🍔', aliases: ['buns', 'hamburger buns'] },
    { id: 'tortillas', name: 'Tortillas', category: 'Grains', emoji: '🫓', aliases: ['flour tortillas', 'corn tortillas'] },
    { id: 'nori', name: 'Nori', category: 'Grains', emoji: '🍙', aliases: ['seaweed sheets', 'roasted seaweed'] },

    { id: 'ketchup', name: 'Ketchup', category: 'Pantry', emoji: '🍅', aliases: ['tomato ketchup'] },
    { id: 'mustard', name: 'Mustard', category: 'Pantry', emoji: '🥄', aliases: ['yellow mustard', 'dijon mustard'] },
    { id: 'bbq-sauce', name: 'BBQ sauce', category: 'Pantry', emoji: '🍖', aliases: ['barbecue sauce'] },
    { id: 'taco-seasoning', name: 'Taco seasoning', category: 'Pantry', emoji: '🌮', aliases: ['taco spice'] },

    { id: 'gochujang', name: 'Gochujang', category: 'Global', emoji: '🌶️', aliases: ['korean chili paste', 'red chili paste'] },
    { id: 'doenjang', name: 'Doenjang', category: 'Global', emoji: '🥣', aliases: ['korean soybean paste', 'soybean paste'] },
    { id: 'gochugaru', name: 'Gochugaru', category: 'Global', emoji: '🌶️', aliases: ['korean chili flakes', 'red pepper powder'] },
    { id: 'fish-sauce', name: 'Fish sauce', category: 'Global', emoji: '🐟', aliases: ['nam pla'] },
    { id: 'oyster-sauce', name: 'Oyster sauce', category: 'Global', emoji: '🦪', aliases: ['oyster sauce'] },
    { id: 'hoisin', name: 'Hoisin sauce', category: 'Global', emoji: '🥄', aliases: ['hoisin'] },
    { id: 'black-vinegar', name: 'Black vinegar', category: 'Global', emoji: '🍶', aliases: ['chinkiang vinegar', 'zhenjiang vinegar'] },
    { id: 'rice-vinegar', name: 'Rice vinegar', category: 'Global', emoji: '🍶', aliases: ['rice wine vinegar'] },
    { id: 'shaoxing', name: 'Shaoxing wine', category: 'Global', emoji: '🍶', aliases: ['chinese cooking wine'] },
    { id: 'five-spice', name: 'Five spice', category: 'Global', emoji: '🧂', aliases: ['five spice powder'] },
    { id: 'white-pepper', name: 'White pepper', category: 'Global', emoji: '🧂', aliases: ['ground white pepper'] },
    { id: 'chili-oil', name: 'Chili oil', category: 'Global', emoji: '🫗', aliases: ['chili crisp', 'sichuan chili oil'] },
    { id: 'sesame-paste', name: 'Sesame paste', category: 'Global', emoji: '🥜', aliases: ['tahini', 'sesame butter'] },
    { id: 'salsa', name: 'Salsa', category: 'Global', emoji: '🍅', aliases: ['tomato salsa'] },
    { id: 'black-beans', name: 'Black beans', category: 'Global', emoji: '🫘', aliases: ['canned black beans'] },
    { id: 'coconut-milk', name: 'Coconut milk', category: 'Global', emoji: '🥥', aliases: ['canned coconut milk'] },

    { id: 'cheddar', name: 'Cheddar cheese', category: 'Dairy', emoji: '🧀', aliases: ['cheddar', 'sharp cheddar'] },
    { id: 'cream-cheese', name: 'Cream cheese', category: 'Dairy', emoji: '🧀', aliases: ['cream cheese'] },
    { id: 'milk', name: 'Milk', category: 'Dairy', emoji: '🥛', aliases: ['whole milk'] },
    { id: 'sour-cream', name: 'Sour cream', category: 'Dairy', emoji: '🥄', aliases: ['sour cream'] },
    { id: 'queso', name: 'Queso cheese sauce', category: 'Dairy', emoji: '🧀', aliases: ['queso dip', 'cheese sauce'] },
    { id: 'feta', name: 'Feta', category: 'Dairy', emoji: '🧀', aliases: ['feta cheese'] },
    { id: 'cottage-cheese', name: 'Cottage cheese', category: 'Dairy', emoji: '🥣', aliases: ['cottage cheese'] },
    { id: 'parmesan', name: 'Parmesan', category: 'Dairy', emoji: '🧀', aliases: ['parmigiano', 'grated parmesan'] },

    { id: 'coconut-oil', name: 'Coconut oil', category: 'Fats', emoji: '🥥', aliases: ['coconut oil'] }
  ];

  const STAPLES = ['rice', 'egg', 'garlic', 'ginger', 'scallion', 'soy-sauce', 'sesame-oil', 'sesame-seeds', 'oil', 'salt'];

  const PANTRY_FREEBIES = new Set(['salt', 'oil']);

  const PHOTOS = {
    rice: {
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Rice_bowl_topped_with_salmon_and_salmon_egg_%2814904439935%29.jpg/960px-Rice_bowl_topped_with_salmon_and_salmon_egg_%2814904439935%29.jpg',
      alt: 'Rice bowl topped with salmon and salmon egg',
      credit: { title: 'Rice bowl topped with salmon and salmon egg', artist: 'pelican', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Rice_bowl_topped_with_salmon_and_salmon_egg_(14904439935).jpg' }
    },
    noodles: {
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg/960px-Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg',
      alt: 'Ginger scallion noodles with vegetables',
      credit: { title: 'Ginger Scallion Noodles, pickled shiitake, cucumber, wakame', artist: 'T.Tseng', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake,_cucumber,_wakame.jpg' }
    },
    friedRice: {
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Shrimp_Fried_Rice_%28Taiwan%29.jpg/960px-Shrimp_Fried_Rice_%28Taiwan%29.jpg',
      alt: 'Shrimp fried rice in a bowl',
      credit: { title: 'Shrimp Fried Rice (Taiwan)', artist: 'Ralff Nestor Nacor', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Shrimp_Fried_Rice_(Taiwan).jpg' }
    },
    chicken: {
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Chinese_fried_chicken_%286822571449%29.jpg/960px-Chinese_fried_chicken_%286822571449%29.jpg',
      alt: 'Garlic chicken with lemon and lettuce',
      credit: { title: 'Chinese fried chicken', artist: 'pelican', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Chinese_fried_chicken_(6822571449).jpg' }
    },
    curry: {
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg/960px-Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg',
      alt: 'Chicken katsu curry with rice',
      credit: { title: 'Chicken katsu curry rice - Korpan 2023-08-23', artist: 'Andy Li', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg' }
    },
    ramen: {
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Ramen_Bowl_2.jpg/960px-Ramen_Bowl_2.jpg',
      alt: 'Ramen bowl with noodles and toppings',
      credit: { title: 'Ramen Bowl 2', artist: 'Shisma', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Ramen_Bowl_2.jpg' }
    },
    bowl: {
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Fried_Tofu_Poke_Bowl_%28M%29_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg/960px-Fried_Tofu_Poke_Bowl_%28M%29_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg',
      alt: 'Fried tofu poke bowl with rice and vegetables',
      credit: { title: 'Fried Tofu Poke Bowl with Wasabi Soy sauce - Kitokito', artist: 'Andy Li', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Fried_Tofu_Poke_Bowl_(M)_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg' }
    },
    teriyaki: {
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg/960px-Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg',
      alt: 'Teriyaki beef and chicken rice bowl',
      credit: { title: 'Bowl of Teriyaki chicken and beef YakinikuCNE', artist: 'CNEcija12345', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg' }
    },
    kimchi: {
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Kimchi_Fried_Rice%2C_Farm_Egg.jpg/960px-Kimchi_Fried_Rice%2C_Farm_Egg.jpg',
      alt: 'Kimchi fried rice topped with a farm egg',
      credit: { title: 'Kimchi Fried Rice, Farm Egg', artist: 'T.Tseng', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Kimchi_Fried_Rice,_Farm_Egg.jpg' }
    },
    eggplant: {
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Jin_Kichi%2C_Hampstead%2C_London_%283955079167%29.jpg/960px-Jin_Kichi%2C_Hampstead%2C_London_%283955079167%29.jpg',
      alt: 'Miso glazed eggplant at a Japanese restaurant',
      credit: { title: 'Jin Kichi, Hampstead, London, nasu dengaku', artist: 'Ewan Munro', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Jin_Kichi,_Hampstead,_London_(3955079167).jpg' }
    }
  };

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
    },
    {
      id: 'salmon-avocado-bowl',
      name: 'Salmon Avocado Rice Bowl',
      description: 'Silky avocado, cool cucumber, and soy salmon over warm rice. Fresh, filling, and fast.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.9,
      tags: ['Fresh', 'High protein'],
      ingredients: ['salmon', 'rice', 'avocado', 'cucumber', 'soy-sauce', 'sesame-seeds', 'scallion'],
      qty: { salmon: '6 oz', rice: '1 cup', avocado: '1/2', cucumber: '1/2 cup', 'soy-sauce': '1 tbsp', 'sesame-seeds': '1 tsp', scallion: '1 tbsp' },
      steps: [
        'Cook the rice and keep it warm.',
        'Season the salmon and sear until just cooked, about 3 minutes per side.',
        'Brush the salmon with soy sauce while it finishes.',
        'Slice the avocado and cucumber.',
        'Pile rice into a bowl and add the salmon and vegetables.',
        'Finish with sesame seeds and scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Rice_bowl_topped_with_salmon_and_salmon_egg_%2814904439935%29.jpg/960px-Rice_bowl_topped_with_salmon_and_salmon_egg_%2814904439935%29.jpg',
      alt: 'Rice bowl topped with salmon and salmon egg',
      credit: { title: 'Rice bowl topped with salmon and salmon egg', artist: 'pelican', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Rice_bowl_topped_with_salmon_and_salmon_egg_(14904439935).jpg' }
    },
    {
      id: 'miso-salmon-noodles',
      name: 'Miso Salmon Noodles',
      description: 'Glossy noodles with flaky salmon, white miso, ginger, and scallion in a quick bowl.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.8,
      tags: ['One bowl', 'Weeknight'],
      ingredients: ['salmon', 'noodles', 'miso', 'ginger', 'scallion', 'sesame-oil', 'garlic'],
      qty: { salmon: '6 oz', noodles: '2 portions', miso: '1 tbsp', ginger: '1 tsp', scallion: '2 tbsp', 'sesame-oil': '1 tsp', garlic: '1 clove' },
      steps: [
        'Cook the noodles until just tender, then drain.',
        'Sear the salmon until cooked through and break it into large flakes.',
        'Whisk miso with a splash of hot noodle water.',
        'Toss noodles with miso, sesame oil, grated ginger, and minced garlic.',
        'Fold in the salmon gently so the flakes stay intact.',
        'Serve with plenty of scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg/960px-Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg',
      alt: 'Ginger scallion noodles with vegetables',
      credit: { title: 'Ginger Scallion Noodles, pickled shiitake, cucumber, wakame', artist: 'T.Tseng', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake,_cucumber,_wakame.jpg' }
    },
    {
      id: 'soy-ginger-tuna-bowl',
      name: 'Soy Ginger Tuna Bowl',
      description: 'Cool tuna, crisp cucumber, avocado, and rice with a bright soy ginger finish.',
      minutes: 10,
      difficulty: 'Easy',
      score: 4.7,
      tags: ['No cook fish', 'Fresh'],
      ingredients: ['tuna', 'rice', 'cucumber', 'avocado', 'soy-sauce', 'ginger', 'sesame-seeds', 'scallion'],
      qty: { tuna: '8 oz', rice: '1 cup', cucumber: '1/2 cup', avocado: '1/2', 'soy-sauce': '1 tbsp', ginger: '1 tsp', 'sesame-seeds': '1 tsp', scallion: '1 tbsp' },
      steps: [
        'Cook the rice, then spread it on a tray to cool slightly.',
        'Dice the cucumber and avocado.',
        'Slice the tuna into thin pieces.',
        'Mix soy sauce with grated ginger.',
        'Build a bowl with rice, tuna, cucumber, and avocado.',
        'Spoon over the soy ginger sauce and finish with sesame seeds and scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_%282839860268%29.jpg/960px-Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_%282839860268%29.jpg',
      alt: 'Spicy tuna sushi rolls on a plate',
      credit: { title: 'Chilli Mussels and Spicy Tuna Sushi Rolls - Diane Sushi special', artist: 'Alpha', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_(2839860268).jpg' }
    },
    {
      id: 'tuna-mayo-onigiri',
      name: 'Tuna Mayo Onigiri',
      description: 'Compact rice triangles with creamy tuna, scallion, and sesame. Great for lunch or a snack.',
      minutes: 20,
      difficulty: 'Medium',
      score: 4.6,
      tags: ['Lunch', 'Make ahead'],
      ingredients: ['tuna', 'rice', 'mayo', 'scallion', 'soy-sauce', 'sesame-seeds'],
      qty: { tuna: '6 oz', rice: '2 cups cooked', mayo: '2 tbsp', scallion: '1 tbsp', 'soy-sauce': '1 tsp', 'sesame-seeds': '1 tsp' },
      steps: [
        'Mix tuna with mayo, chopped scallion, and soy sauce.',
        'Warm the cooked rice so it holds together.',
        'Wet your hands and press a small handful of rice into a triangle.',
        'Add a spoonful of tuna mayo in the center and cover with more rice.',
        'Press firmly and sprinkle with sesame seeds.',
        'Repeat with the remaining rice and filling.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_%282839860268%29.jpg/960px-Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_%282839860268%29.jpg',
      alt: 'Spicy tuna sushi rolls on a plate',
      credit: { title: 'Chilli Mussels and Spicy Tuna Sushi Rolls - Diane Sushi special', artist: 'Alpha', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_(2839860268).jpg' }
    },
    {
      id: 'katsu-sandwich',
      name: 'Chicken Katsu Sandwich',
      description: 'Crisp chicken cutlet, soft bread, tangy mayo, and tomato. A Japanese deli classic at home.',
      minutes: 25,
      difficulty: 'Medium',
      score: 4.8,
      tags: ['Sandwich', 'Crispy'],
      ingredients: ['chicken', 'panko', 'egg', 'flour', 'mayo', 'tomato', 'onion', 'oil'],
      qty: { chicken: '2 cutlets', panko: '1 cup', egg: '1', flour: '1/2 cup', mayo: '2 tbsp', tomato: '1', onion: '1/4', oil: 'For frying' },
      steps: [
        'Flatten the chicken and season it with salt.',
        'Dredge in flour, dip in beaten egg, then press into panko.',
        'Fry the cutlets until golden and cooked through, then drain.',
        'Slice the tomato and onion thin.',
        'Spread mayo on the bread and layer with cutlet, tomato, and onion.',
        'Close the sandwich, press lightly, and cut in half.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg/960px-Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg',
      alt: 'Chicken katsu curry with rice',
      credit: { title: 'Chicken katsu curry rice - Korpan 2023-08-23', artist: 'Andy Li', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg' }
    },
    {
      id: 'chicken-curry-rice',
      name: 'Chicken Curry Rice',
      description: 'Tender chicken simmered with onion, carrot, and curry powder until the sauce turns rich.',
      minutes: 30,
      difficulty: 'Medium',
      score: 4.7,
      tags: ['Comfort', 'One pot'],
      ingredients: ['chicken', 'curry-powder', 'onion', 'carrot', 'rice', 'oil', 'garlic'],
      qty: { chicken: '12 oz', 'curry-powder': '2 tbsp', onion: '1', carrot: '1', rice: '1 cup', oil: '1 tbsp', garlic: '2 cloves' },
      steps: [
        'Cook the rice. Dice the onion and carrot.',
        'Brown the chicken in oil, then set it aside.',
        'Soften onion, carrot, and garlic in the same pot.',
        'Stir in curry powder and cook for 1 minute.',
        'Add water and the chicken, then simmer until the sauce thickens.',
        'Slice the chicken and serve with the sauce over rice.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg/960px-Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg',
      alt: 'Chicken katsu curry with rice',
      credit: { title: 'Chicken katsu curry rice - Korpan 2023-08-23', artist: 'Andy Li', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg' }
    },
    {
      id: 'lemon-shrimp-noodles',
      name: 'Lemon Butter Shrimp Noodles',
      description: 'Twirlable noodles with garlic shrimp, lemon, butter, and a little chili.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.8,
      tags: ['Skillet', 'Bright'],
      ingredients: ['shrimp', 'noodles', 'lemon', 'butter', 'garlic', 'parsley', 'chili-flakes'],
      qty: { shrimp: '8 oz', noodles: '2 portions', lemon: '1', butter: '1 tbsp', garlic: '3 cloves', parsley: '1 tbsp', 'chili-flakes': '1/2 tsp' },
      steps: [
        'Cook the noodles and reserve a splash of the cooking water.',
        'Sear the shrimp in a hot pan until pink, then set aside.',
        'Add butter, garlic, lemon juice, and chili flakes to the pan.',
        'Swirl the pan until the butter turns glossy.',
        'Return the shrimp and add the noodles with a splash of noodle water.',
        'Toss to coat and finish with parsley.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg/960px-Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg',
      alt: 'Ginger scallion noodles with vegetables',
      credit: { title: 'Ginger Scallion Noodles, pickled shiitake, cucumber, wakame', artist: 'T.Tseng', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake,_cucumber,_wakame.jpg' }
    },
    {
      id: 'shrimp-rice-salad',
      name: 'Shrimp Cucumber Rice Salad',
      description: 'Cold rice, lemony shrimp, cucumber, and avocado in a light mayo dressing.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.5,
      tags: ['Cold bowl', 'Fresh'],
      ingredients: ['shrimp', 'rice', 'cucumber', 'avocado', 'lemon', 'mayo', 'scallion'],
      qty: { shrimp: '8 oz', rice: '1 cup', cucumber: '1/2 cup', avocado: '1/2', lemon: '1', mayo: '2 tbsp', scallion: '1 tbsp' },
      steps: [
        'Cook the rice and let it cool.',
        'Cook the shrimp until pink, then chill briefly.',
        'Dice the cucumber and avocado.',
        'Mix mayo with lemon juice.',
        'Fold the rice, shrimp, cucumber, and avocado through the dressing.',
        'Scatter scallion over the top before serving.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Shrimp_Fried_Rice_%28Taiwan%29.jpg/960px-Shrimp_Fried_Rice_%28Taiwan%29.jpg',
      alt: 'Shrimp fried rice in a bowl',
      credit: { title: 'Shrimp Fried Rice (Taiwan)', artist: 'Ralff Nestor Nacor', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Shrimp_Fried_Rice_(Taiwan).jpg' }
    },
    {
      id: 'beef-broccoli-noodles',
      name: 'Beef Broccoli Noodles',
      description: 'Soy glazed beef and crisp broccoli tangled with noodles. Fast enough for a weeknight.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.7,
      tags: ['One pan', 'High protein'],
      ingredients: ['beef', 'noodles', 'broccoli', 'soy-sauce', 'garlic', 'sesame-oil', 'scallion'],
      qty: { beef: '10 oz', noodles: '2 portions', broccoli: '1 cup', 'soy-sauce': '2 tbsp', garlic: '2 cloves', 'sesame-oil': '1 tsp', scallion: '1 tbsp' },
      steps: [
        'Cook the noodles and cut the broccoli into small florets.',
        'Sear the beef in a hot pan until browned, then set aside.',
        'Add broccoli and a splash of water, then cover for 2 minutes.',
        'Return the beef with garlic, soy sauce, and sesame oil.',
        'Add the noodles and toss until glossy.',
        'Serve with scallion on top.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg/960px-Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg',
      alt: 'Teriyaki beef and chicken rice bowl',
      credit: { title: 'Bowl of Teriyaki chicken and beef YakinikuCNE', artist: 'CNEcija12345', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg' }
    },
    {
      id: 'garlic-beef-rice',
      name: 'Garlic Beef Rice Bowl',
      description: 'Buttery garlic beef, a soft egg, and rice. Simple, rich, and very satisfying.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.6,
      tags: ['Skillet', 'Comfort'],
      ingredients: ['beef', 'rice', 'garlic', 'butter', 'soy-sauce', 'egg', 'scallion'],
      qty: { beef: '10 oz', rice: '1 cup', garlic: '3 cloves', butter: '1 tbsp', 'soy-sauce': '1 tbsp', egg: '2', scallion: '1 tbsp' },
      steps: [
        'Cook the rice.',
        'Fry the eggs until the whites set and set them aside.',
        'Sear the beef in a hot pan, then add butter and smashed garlic.',
        'Add soy sauce and toss until the beef is glossy.',
        'Spoon the beef and pan sauce over rice.',
        'Top with the eggs and scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg/960px-Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg',
      alt: 'Teriyaki beef and chicken rice bowl',
      credit: { title: 'Bowl of Teriyaki chicken and beef YakinikuCNE', artist: 'CNEcija12345', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg' }
    },
    {
      id: 'tofu-miso-soup',
      name: 'Tofu Miso Soup',
      description: 'A light bowl with soft tofu, mushrooms, ginger, and scallion in a gentle miso broth.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.6,
      tags: ['Vegetarian', 'One pot'],
      ingredients: ['tofu', 'miso', 'mushroom', 'scallion', 'ginger', 'sesame-oil'],
      qty: { tofu: '8 oz', miso: '1 tbsp', mushroom: '1 cup', scallion: '2 tbsp', ginger: '1 tsp', 'sesame-oil': '1 tsp' },
      steps: [
        'Cube the tofu and slice the mushrooms.',
        'Warm sesame oil in a pot and cook mushrooms until soft.',
        'Add water and grated ginger, then bring to a gentle simmer.',
        'Whisk miso with a ladle of hot broth and stir it back in.',
        'Add tofu and warm it through without boiling.',
        'Finish with scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Ramen_Bowl_2.jpg/960px-Ramen_Bowl_2.jpg',
      alt: 'Ramen bowl with noodles and toppings',
      credit: { title: 'Ramen Bowl 2', artist: 'Shisma', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Ramen_Bowl_2.jpg' }
    },
    {
      id: 'tofu-curry-bowl',
      name: 'Crispy Tofu Curry Bowl',
      description: 'Golden tofu with onion, carrot, and curry sauce over rice. Hearty without any meat.',
      minutes: 25,
      difficulty: 'Medium',
      score: 4.7,
      tags: ['Vegetarian', 'Comfort'],
      ingredients: ['tofu', 'curry-powder', 'onion', 'carrot', 'rice', 'oil', 'garlic'],
      qty: { tofu: '10 oz', 'curry-powder': '2 tbsp', onion: '1', carrot: '1', rice: '1 cup', oil: '1 tbsp', garlic: '2 cloves' },
      steps: [
        'Cook the rice. Press and cube the tofu.',
        'Sear the tofu in oil until crisp on all sides.',
        'Soften onion, carrot, and garlic in the same pan.',
        'Stir in curry powder and cook for 1 minute.',
        'Add water and simmer until the sauce thickens.',
        'Return the tofu and serve over rice.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg/960px-Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg',
      alt: 'Chicken katsu curry with rice',
      credit: { title: 'Chicken katsu curry rice - Korpan 2023-08-23', artist: 'Andy Li', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg' }
    },
    {
      id: 'eggplant-sesame-noodles',
      name: 'Eggplant Sesame Noodles',
      description: 'Soft eggplant, garlic, and scallion tossed with noodles in a sesame soy sauce.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.6,
      tags: ['Vegetarian', 'One bowl'],
      ingredients: ['eggplant', 'noodles', 'soy-sauce', 'sesame-oil', 'garlic', 'scallion', 'chili-flakes'],
      qty: { eggplant: '1', noodles: '2 portions', 'soy-sauce': '1 tbsp', 'sesame-oil': '1 tbsp', garlic: '2 cloves', scallion: '2 tbsp', 'chili-flakes': '1/2 tsp' },
      steps: [
        'Cube the eggplant and cook it in a hot oiled pan until soft and browned.',
        'Boil the noodles until just tender, then drain.',
        'Add garlic to the eggplant for 30 seconds.',
        'Toss the noodles with soy sauce, sesame oil, and chili flakes.',
        'Fold in the eggplant and garlic.',
        'Serve with scallion on top.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg/960px-Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg',
      alt: 'Ginger scallion noodles with vegetables',
      credit: { title: 'Ginger Scallion Noodles, pickled shiitake, cucumber, wakame', artist: 'T.Tseng', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake,_cucumber,_wakame.jpg' }
    },
    {
      id: 'miso-mushroom-rice',
      name: 'Miso Mushroom Rice',
      description: 'Buttery mushrooms folded into rice with miso and scallion. A quiet, dependable bowl.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.5,
      tags: ['Vegetarian', 'Side or main'],
      ingredients: ['mushroom', 'rice', 'miso', 'butter', 'garlic', 'scallion', 'sesame-seeds'],
      qty: { mushroom: '1 cup', rice: '1 cup', miso: '1 tbsp', butter: '1 tbsp', garlic: '2 cloves', scallion: '1 tbsp', 'sesame-seeds': '1 tsp' },
      steps: [
        'Cook the rice.',
        'Slice the mushrooms and mince the garlic.',
        'Melt butter in a pan and brown the mushrooms well.',
        'Add garlic and cook for 30 seconds.',
        'Whisk miso with a little hot water and stir it into the mushrooms.',
        'Fold through the rice and finish with scallion and sesame seeds.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Jin_Kichi%2C_Hampstead%2C_London_%283955079167%29.jpg/960px-Jin_Kichi%2C_Hampstead%2C_London_%283955079167%29.jpg',
      alt: 'Miso glazed eggplant at a Japanese restaurant',
      credit: { title: 'Jin Kichi, Hampstead, London, nasu dengaku', artist: 'Ewan Munro', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Jin_Kichi,_Hampstead,_London_(3955079167).jpg' }
    },
    {
      id: 'kimchi-tofu-stew',
      name: 'Kimchi Tofu Stew',
      description: 'Tangy kimchi, soft tofu, and mushrooms in a small bubbling pot. Rice goes on the side.',
      minutes: 22,
      difficulty: 'Easy',
      score: 4.8,
      tags: ['One pot', 'Bold'],
      ingredients: ['kimchi', 'tofu', 'mushroom', 'scallion', 'garlic', 'soy-sauce', 'sesame-oil'],
      qty: { kimchi: '1 cup', tofu: '8 oz', mushroom: '1 cup', scallion: '2 tbsp', garlic: '2 cloves', 'soy-sauce': '1 tsp', 'sesame-oil': '1 tsp' },
      steps: [
        'Cube the tofu and slice the mushrooms.',
        'Warm sesame oil in a pot and fry the kimchi for 2 minutes.',
        'Add garlic and mushrooms, then pour in water.',
        'Simmer for 8 minutes so the broth turns tangy and rich.',
        'Add tofu and soy sauce, then warm through.',
        'Finish with scallion and serve with rice if you have it.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Kimchi_Fried_Rice%2C_Farm_Egg.jpg/960px-Kimchi_Fried_Rice%2C_Farm_Egg.jpg',
      alt: 'Kimchi fried rice topped with a farm egg',
      credit: { title: 'Kimchi Fried Rice, Farm Egg', artist: 'T.Tseng', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Kimchi_Fried_Rice,_Farm_Egg.jpg' }
    },
    {
      id: 'bacon-egg-noodles',
      name: 'Bacon Egg Noodles',
      description: 'Crispy bacon, a soft egg, garlic, and scallion make noodles feel like dinner.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.6,
      tags: ['Weeknight', 'One pan'],
      ingredients: ['bacon', 'noodles', 'egg', 'garlic', 'scallion', 'soy-sauce', 'sesame-oil'],
      qty: { bacon: '4 slices', noodles: '2 portions', egg: '2', garlic: '2 cloves', scallion: '1 tbsp', 'soy-sauce': '1 tbsp', 'sesame-oil': '1 tsp' },
      steps: [
        'Cook the noodles and drain.',
        'Cook the bacon until crisp, then chop it and keep the fat.',
        'Fry the eggs in the bacon fat until the whites set.',
        'Add garlic to the pan for 20 seconds.',
        'Toss the noodles with soy sauce and sesame oil.',
        'Top with bacon, egg, and scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Ramen_Bowl_2.jpg/960px-Ramen_Bowl_2.jpg',
      alt: 'Ramen bowl with noodles and toppings',
      credit: { title: 'Ramen Bowl 2', artist: 'Shisma', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Ramen_Bowl_2.jpg' }
    },
    {
      id: 'tomato-egg-noodles',
      name: 'Tomato Egg Noodles',
      description: 'Soft scrambled eggs and glossy tomato sauce wrapped around warm noodles.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.7,
      tags: ['Vegetarian', 'Fast'],
      ingredients: ['tomato', 'egg', 'noodles', 'scallion', 'soy-sauce', 'sesame-oil'],
      qty: { tomato: '2', egg: '3', noodles: '2 portions', scallion: '1 tbsp', 'soy-sauce': '1 tsp', 'sesame-oil': '1 tsp' },
      steps: [
        'Cook the noodles and drain.',
        'Chop the tomatoes and beat the eggs.',
        'Scramble the eggs softly and set them aside.',
        'Cook the tomatoes until they turn into a loose sauce.',
        'Return the eggs and add soy sauce.',
        'Toss with the noodles and finish with sesame oil and scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Chicken_Leg_Rice_with_Fried_Egg_%26_Tomato_Sauce.jpg/960px-Chicken_Leg_Rice_with_Fried_Egg_%26_Tomato_Sauce.jpg',
      alt: 'Rice with fried egg and tomato sauce',
      credit: { title: 'Chicken Leg Rice with Fried Egg and Tomato Sauce', artist: 'Ceeseven', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Chicken_Leg_Rice_with_Fried_Egg_%26_Tomato_Sauce.jpg' }
    },
    {
      id: 'edamame-rice-bowl',
      name: 'Edamame Rice Bowl',
      description: 'Green edamame, cucumber, avocado, and sesame rice. Simple, fresh, and easy to scale.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.5,
      tags: ['Vegetarian', 'Fresh'],
      ingredients: ['edamame', 'rice', 'cucumber', 'avocado', 'sesame-seeds', 'soy-sauce', 'sesame-oil', 'scallion'],
      qty: { edamame: '1 cup', rice: '1 cup', cucumber: '1/2 cup', avocado: '1/2', 'sesame-seeds': '1 tsp', 'soy-sauce': '1 tbsp', 'sesame-oil': '1 tsp', scallion: '1 tbsp' },
      steps: [
        'Cook the rice and warm the edamame if frozen.',
        'Toss the rice with soy sauce and sesame oil.',
        'Dice the cucumber and avocado.',
        'Build a bowl with rice, edamame, cucumber, and avocado.',
        'Scatter sesame seeds and scallion over the top.',
        'Add more soy sauce only if it needs salt.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Fried_Tofu_Poke_Bowl_%28M%29_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg/960px-Fried_Tofu_Poke_Bowl_%28M%29_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg',
      alt: 'Fried tofu poke bowl with rice and vegetables',
      credit: { title: 'Fried Tofu Poke Bowl with Wasabi Soy sauce - Kitokito', artist: 'Andy Li', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Fried_Tofu_Poke_Bowl_(M)_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg' }
    },
    {
      id: 'salmon-cucumber-salad',
      name: 'Salmon Cucumber Salad',
      description: 'Flaky salmon, cool cucumber, edamame, and lemon in a light sesame dressing.',
      minutes: 10,
      difficulty: 'Easy',
      score: 4.7,
      tags: ['Cold bowl', 'Low effort'],
      ingredients: ['salmon', 'cucumber', 'edamame', 'lemon', 'mayo', 'sesame-seeds', 'scallion'],
      qty: { salmon: '6 oz', cucumber: '1 cup', edamame: '1/2 cup', lemon: '1', mayo: '2 tbsp', 'sesame-seeds': '1 tsp', scallion: '1 tbsp' },
      steps: [
        'Cook the salmon until just done, then let it cool.',
        'Slice the cucumber and warm the edamame if frozen.',
        'Mix mayo with lemon juice.',
        'Flake the salmon into a bowl.',
        'Add cucumber, edamame, and the lemon dressing.',
        'Finish with sesame seeds and scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Rice_bowl_topped_with_salmon_and_salmon_egg_%2814904439935%29.jpg/960px-Rice_bowl_topped_with_salmon_and_salmon_egg_%2814904439935%29.jpg',
      alt: 'Rice bowl topped with salmon and salmon egg',
      credit: { title: 'Rice bowl topped with salmon and salmon egg', artist: 'pelican', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Rice_bowl_topped_with_salmon_and_salmon_egg_(14904439935).jpg' }
    },
    {
      id: 'spicy-salmon-rice',
      name: 'Spicy Salmon Rice',
      description: 'Warm rice with spicy mayo salmon, cucumber, and scallion. Built for a quick lunch.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.8,
      tags: ['Spicy', 'Lunch'],
      ingredients: ['salmon', 'rice', 'sriracha', 'mayo', 'cucumber', 'scallion', 'sesame-seeds'],
      qty: { salmon: '6 oz', rice: '1 cup', sriracha: '1 tbsp', mayo: '2 tbsp', cucumber: '1/2 cup', scallion: '1 tbsp', 'sesame-seeds': '1 tsp' },
      steps: [
        'Cook the rice and keep it warm.',
        'Cook the salmon until flaky, then break it into pieces.',
        'Mix sriracha and mayo in a small bowl.',
        'Dice the cucumber.',
        'Fold the salmon into the spicy mayo.',
        'Spoon everything over rice and finish with scallion and sesame seeds.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Rice_bowl_topped_with_salmon_and_salmon_egg_%2814904439935%29.jpg/960px-Rice_bowl_topped_with_salmon_and_salmon_egg_%2814904439935%29.jpg',
      alt: 'Rice bowl topped with salmon and salmon egg',
      credit: { title: 'Rice bowl topped with salmon and salmon egg', artist: 'pelican', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Rice_bowl_topped_with_salmon_and_salmon_egg_(14904439935).jpg' }
    },
    {
      id: 'chicken-teriyaki-bento',
      name: 'Chicken Teriyaki Bento',
      description: 'Glazed chicken, broccoli, and rice packed like a bento box with sesame on top.',
      minutes: 25,
      difficulty: 'Easy',
      score: 4.8,
      tags: ['Lunch', 'High protein'],
      ingredients: ['chicken', 'rice', 'broccoli', 'soy-sauce', 'mirin', 'brown-sugar', 'sesame-seeds'],
      qty: { chicken: '2 thighs', rice: '1 cup', broccoli: '1 cup', 'soy-sauce': '2 tbsp', mirin: '1 tbsp', 'brown-sugar': '1 tsp', 'sesame-seeds': '1 tsp' },
      steps: [
        'Cook the rice and steam the broccoli until bright green.',
        'Whisk soy sauce, mirin, and brown sugar.',
        'Sear the chicken until golden and cooked through.',
        'Pour in the teriyaki sauce and spoon it over the chicken until glossy.',
        'Slice the chicken.',
        'Pack with rice and broccoli, then finish with sesame seeds.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg/960px-Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg',
      alt: 'Teriyaki beef and chicken rice bowl',
      credit: { title: 'Bowl of Teriyaki chicken and beef YakinikuCNE', artist: 'CNEcija12345', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg' }
    },
    {
      id: 'miso-chicken-soup',
      name: 'Miso Chicken Noodle Soup',
      description: 'A gentle bowl with chicken, mushrooms, noodles, ginger, and scallion in miso broth.',
      minutes: 22,
      difficulty: 'Easy',
      score: 4.7,
      tags: ['One pot', 'Brothy'],
      ingredients: ['chicken', 'miso', 'noodles', 'mushroom', 'ginger', 'scallion', 'garlic'],
      qty: { chicken: '8 oz', miso: '1 tbsp', noodles: '2 portions', mushroom: '1 cup', ginger: '1 tsp', scallion: '2 tbsp', garlic: '2 cloves' },
      steps: [
        'Slice the chicken and mushrooms.',
        'Simmer chicken, mushrooms, garlic, and ginger in water until the chicken is cooked.',
        'Whisk miso with a ladle of hot broth and stir it back in.',
        'Add the noodles and cook until tender.',
        'Slice the chicken and return it to the bowls.',
        'Finish with scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Ramen_Bowl_2.jpg/960px-Ramen_Bowl_2.jpg',
      alt: 'Ramen bowl with noodles and toppings',
      credit: { title: 'Ramen Bowl 2', artist: 'Shisma', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Ramen_Bowl_2.jpg' }
    },
    {
      id: 'shrimp-egg-rice',
      name: 'Shrimp Egg Fried Rice',
      description: 'A small pan fried rice with shrimp, silky egg ribbons, peas, and garlic.',
      minutes: 14,
      difficulty: 'Easy',
      score: 4.7,
      tags: ['One pan', 'Leftover friendly'],
      ingredients: ['shrimp', 'rice', 'egg', 'garlic', 'peas', 'soy-sauce', 'scallion'],
      qty: { shrimp: '8 oz', rice: '2 cups cooked', egg: '2', garlic: '2 cloves', peas: '1/2 cup', 'soy-sauce': '1 tbsp', scallion: '1 tbsp' },
      steps: [
        'Break up the cold cooked rice.',
        'Scramble the eggs and set them aside.',
        'Sear the shrimp until pink, then remove them.',
        'Cook garlic and peas for 1 minute.',
        'Add rice and toss until hot, then return egg and shrimp.',
        'Add soy sauce and scallion, then toss once more.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Shrimp_Fried_Rice_%28Taiwan%29.jpg/960px-Shrimp_Fried_Rice_%28Taiwan%29.jpg',
      alt: 'Shrimp fried rice in a bowl',
      credit: { title: 'Shrimp Fried Rice (Taiwan)', artist: 'Ralff Nestor Nacor', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Shrimp_Fried_Rice_(Taiwan).jpg' }
    },
    {
      id: 'panko-eggplant-bites',
      name: 'Panko Eggplant Bites',
      description: 'Crisp eggplant coins with a soft center and a simple mayo dip.',
      minutes: 25,
      difficulty: 'Medium',
      score: 4.5,
      tags: ['Vegetarian', 'Crispy'],
      ingredients: ['eggplant', 'panko', 'egg', 'flour', 'mayo', 'parsley', 'oil'],
      qty: { eggplant: '1', panko: '1 cup', egg: '1', flour: '1/2 cup', mayo: '3 tbsp', parsley: '1 tbsp', oil: 'For frying' },
      steps: [
        'Slice the eggplant into thick rounds and season with salt.',
        'Dredge each round in flour, then beaten egg, then panko.',
        'Fry until golden on both sides and tender in the middle.',
        'Drain on a rack so the coating stays crisp.',
        'Mix mayo with chopped parsley.',
        'Serve the eggplant with the dip.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Jin_Kichi%2C_Hampstead%2C_London_%283955079167%29.jpg/960px-Jin_Kichi%2C_Hampstead%2C_London_%283955079167%29.jpg',
      alt: 'Miso glazed eggplant at a Japanese restaurant',
      credit: { title: 'Jin Kichi, Hampstead, London, nasu dengaku', artist: 'Ewan Munro', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Jin_Kichi,_Hampstead,_London_(3955079167).jpg' }
    },
    {
      id: 'gochujang-chicken',
      name: 'Gochujang Chicken Rice',
      description: 'Sticky Korean chili glaze on tender chicken with rice and sesame. Sweet, spicy, and fast.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.9,
      cuisine: 'korean',
      tags: ['Spicy', 'High protein'],
      ingredients: ['chicken', 'rice', 'gochujang', 'soy-sauce', 'garlic', 'scallion', 'sesame-seeds'],
      qty: { chicken: '12 oz', rice: '1 cup', gochujang: '1 tbsp', 'soy-sauce': '1 tbsp', garlic: '2 cloves', scallion: '1 tbsp', 'sesame-seeds': '1 tsp' },
      steps: [
        'Cook the rice.',
        'Whisk gochujang, soy sauce, and minced garlic.',
        'Sear the chicken until golden and cooked through.',
        'Pour in the sauce and toss until the chicken is glossy.',
        'Serve over rice with scallion and sesame seeds.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg/960px-Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg',
      alt: 'Teriyaki chicken and beef rice bowl',
      credit: { title: 'Bowl of Teriyaki chicken and beef YakinikuCNE', artist: 'CNEcija12345', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg' }
    },
    {
      id: 'kimchi-bokchoy-noodles',
      name: 'Kimchi Bok Choy Noodles',
      description: 'Tangy kimchi, crisp bok choy, and bean sprouts tossed through warm noodles.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'korean',
      tags: ['Vegetable forward', 'Spicy'],
      ingredients: ['kimchi', 'bok-choy', 'bean-sprouts', 'noodles', 'gochugaru', 'garlic', 'sesame-oil', 'scallion'],
      qty: { kimchi: '1 cup', 'bok-choy': '2 leaves', 'bean-sprouts': '1/2 cup', noodles: '2 portions', gochugaru: '1 tsp', garlic: '2 cloves', 'sesame-oil': '1 tsp', scallion: '1 tbsp' },
      steps: [
        'Cook the noodles and drain.',
        'Chop the bok choy and rinse the bean sprouts.',
        'Fry kimchi and garlic in sesame oil for 2 minutes.',
        'Add bok choy and bean sprouts and stir until wilted.',
        'Toss with noodles, gochugaru, and scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg/960px-Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg',
      alt: 'Ginger scallion noodles with vegetables',
      credit: { title: 'Ginger Scallion Noodles, pickled shiitake, cucumber, wakame', artist: 'T.Tseng', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake,_cucumber,_wakame.jpg' }
    },
    {
      id: 'doenjang-tofu-soup',
      name: 'Doenjang Tofu Soup',
      description: 'A savory Korean soybean paste soup with tofu, napa cabbage, mushroom, and daikon.',
      minutes: 22,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'korean',
      tags: ['One pot', 'Brothy'],
      ingredients: ['doenjang', 'tofu', 'napa-cabbage', 'daikon', 'mushroom', 'garlic', 'scallion'],
      qty: { doenjang: '1 tbsp', tofu: '8 oz', 'napa-cabbage': '2 cups', daikon: '1/2 cup', mushroom: '1 cup', garlic: '2 cloves', scallion: '2 tbsp' },
      steps: [
        'Cube the tofu and slice the vegetables.',
        'Simmer napa cabbage, daikon, mushroom, and garlic in water for 10 minutes.',
        'Whisk doenjang with a ladle of hot broth.',
        'Stir the doenjang back into the pot and add tofu.',
        'Warm through and finish with scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Ramen_Bowl_2.jpg/960px-Ramen_Bowl_2.jpg',
      alt: 'Ramen bowl with noodles and toppings',
      credit: { title: 'Ramen Bowl 2', artist: 'Shisma', license: 'CC BY 4.0', url: 'https://commons.wikimedia.org/wiki/File:Ramen_Bowl_2.jpg' }
    },
    {
      id: 'beef-lettuce-wraps',
      name: 'Korean Beef Lettuce Wraps',
      description: 'Savory spicy beef spooned into cool lettuce leaves with a rice vinegar bite.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'korean',
      tags: ['Handheld', 'Fresh'],
      ingredients: ['beef', 'lettuce', 'gochujang', 'soy-sauce', 'rice-vinegar', 'garlic', 'sesame-oil'],
      qty: { beef: '10 oz', lettuce: '6 leaves', gochujang: '1 tbsp', 'soy-sauce': '1 tbsp', 'rice-vinegar': '1 tsp', garlic: '2 cloves', 'sesame-oil': '1 tsp' },
      steps: [
        'Whisk gochujang, soy sauce, rice vinegar, garlic, and sesame oil.',
        'Slice the beef into thin strips.',
        'Sear the beef in a hot pan until browned.',
        'Pour in the sauce and toss for 1 minute.',
        'Spoon the beef into lettuce leaves and eat right away.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg/960px-Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg',
      alt: 'Teriyaki beef and chicken rice bowl',
      credit: { title: 'Bowl of Teriyaki chicken and beef YakinikuCNE', artist: 'CNEcija12345', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg' }
    },
    {
      id: 'spam-kimchi-rice',
      name: 'Spam Kimchi Fried Rice',
      description: 'Crispy Spam, tangy kimchi, rice, and a soft egg. A Hawaiian and Korean pantry mashup.',
      minutes: 16,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'korean',
      tags: ['One pan', 'Bold'],
      ingredients: ['spam', 'kimchi', 'rice', 'egg', 'gochugaru', 'scallion', 'soy-sauce'],
      qty: { spam: '4 slices', kimchi: '1 cup', rice: '2 cups cooked', egg: '2', gochugaru: '1 tsp', scallion: '1 tbsp', 'soy-sauce': '1 tsp' },
      steps: [
        'Cube the Spam and fry until the edges crisp.',
        'Add chopped kimchi and gochugaru and fry for 2 minutes.',
        'Add cold cooked rice and press it into the pan.',
        'Stir in soy sauce and scallion.',
        'Fry the eggs separately and place one on each bowl.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Kimchi_Fried_Rice%2C_Farm_Egg.jpg/960px-Kimchi_Fried_Rice%2C_Farm_Egg.jpg',
      alt: 'Kimchi fried rice topped with a farm egg',
      credit: { title: 'Kimchi Fried Rice, Farm Egg', artist: 'T.Tseng', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Kimchi_Fried_Rice,_Farm_Egg.jpg' }
    },
    {
      id: 'gochugaru-cucumber',
      name: 'Gochugaru Cucumber Salad',
      description: 'Cold, crisp cucumber with Korean chili flakes, garlic, rice vinegar, and sesame.',
      minutes: 8,
      difficulty: 'Easy',
      score: 4.5,
      cuisine: 'korean',
      tags: ['No cook', 'Side dish'],
      ingredients: ['cucumber', 'gochugaru', 'garlic', 'rice-vinegar', 'sesame-oil', 'sesame-seeds'],
      qty: { cucumber: '2', gochugaru: '1 tsp', garlic: '1 clove', 'rice-vinegar': '1 tbsp', 'sesame-oil': '1 tsp', 'sesame-seeds': '1 tsp' },
      steps: [
        'Slice the cucumber thin and sprinkle with salt.',
        'Let it sit for 5 minutes, then drain the liquid.',
        'Mix gochugaru, grated garlic, rice vinegar, and sesame oil.',
        'Toss the cucumber with the dressing.',
        'Finish with sesame seeds and serve cold.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Fried_Tofu_Poke_Bowl_%28M%29_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg/960px-Fried_Tofu_Poke_Bowl_%28M%29_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg',
      alt: 'Fried tofu poke bowl with rice and vegetables',
      credit: { title: 'Fried Tofu Poke Bowl with Wasabi Soy sauce - Kitokito', artist: 'Andy Li', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Fried_Tofu_Poke_Bowl_(M)_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg' }
    },
    {
      id: 'hoisin-chicken-noodles',
      name: 'Hoisin Chicken Noodles',
      description: 'Chinese style noodles with hoisin chicken, bok choy, garlic, and scallion.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'chinese',
      tags: ['One bowl', 'Savory'],
      ingredients: ['chicken', 'noodles', 'hoisin', 'bok-choy', 'garlic', 'sesame-oil', 'scallion'],
      qty: { chicken: '10 oz', noodles: '2 portions', hoisin: '2 tbsp', 'bok-choy': '2 leaves', garlic: '2 cloves', 'sesame-oil': '1 tsp', scallion: '1 tbsp' },
      steps: [
        'Cook the noodles and drain.',
        'Slice the chicken and chop the bok choy.',
        'Sear the chicken in sesame oil until cooked through.',
        'Add garlic and bok choy and stir until wilted.',
        'Toss with hoisin and noodles, then finish with scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg/960px-Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg',
      alt: 'Ginger scallion noodles with vegetables',
      credit: { title: 'Ginger Scallion Noodles, pickled shiitake, cucumber, wakame', artist: 'T.Tseng', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake,_cucumber,_wakame.jpg' }
    },
    {
      id: 'oyster-beef-broccoli',
      name: 'Oyster Sauce Beef Broccoli',
      description: 'A Chinese takeout style skillet with seared beef, crisp broccoli, and oyster sauce.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'chinese',
      tags: ['Skillet', 'High protein'],
      ingredients: ['beef', 'broccoli', 'oyster-sauce', 'garlic', 'rice', 'sesame-oil', 'scallion'],
      qty: { beef: '10 oz', broccoli: '2 cups', 'oyster-sauce': '2 tbsp', garlic: '2 cloves', rice: '1 cup', 'sesame-oil': '1 tsp', scallion: '1 tbsp' },
      steps: [
        'Cook the rice and cut the broccoli into florets.',
        'Sear the beef in a hot pan, then set it aside.',
        'Steam the broccoli with a splash of water until bright green.',
        'Return the beef with garlic, oyster sauce, and sesame oil.',
        'Toss to coat and serve over rice with scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg/960px-Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg',
      alt: 'Teriyaki beef and chicken rice bowl',
      credit: { title: 'Bowl of Teriyaki chicken and beef YakinikuCNE', artist: 'CNEcija12345', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg' }
    },
    {
      id: 'black-vinegar-noodles',
      name: 'Black Vinegar Cold Noodles',
      description: 'Cool noodles with black vinegar, chili oil, cucumber, and sesame. Sharp and refreshing.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'chinese',
      tags: ['No cook sauce', 'Cold bowl'],
      ingredients: ['noodles', 'black-vinegar', 'soy-sauce', 'chili-oil', 'cucumber', 'sesame-seeds', 'scallion'],
      qty: { noodles: '2 portions', 'black-vinegar': '1 tbsp', 'soy-sauce': '1 tbsp', 'chili-oil': '1 tsp', cucumber: '1/2 cup', 'sesame-seeds': '1 tsp', scallion: '1 tbsp' },
      steps: [
        'Cook the noodles, then rinse them under cold water.',
        'Julienne the cucumber.',
        'Mix black vinegar, soy sauce, and chili oil.',
        'Toss the cold noodles with the sauce.',
        'Top with cucumber, sesame seeds, and scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg/960px-Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg',
      alt: 'Ginger scallion noodles with vegetables',
      credit: { title: 'Ginger Scallion Noodles, pickled shiitake, cucumber, wakame', artist: 'T.Tseng', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake,_cucumber,_wakame.jpg' }
    },
    {
      id: 'shaoxing-shrimp-rice',
      name: 'Shaoxing Shrimp Fried Rice',
      description: 'Fried rice with shrimp, egg, peas, and a splash of Chinese cooking wine.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'chinese',
      tags: ['One pan', 'Leftover friendly'],
      ingredients: ['shrimp', 'rice', 'egg', 'shaoxing', 'garlic', 'peas', 'scallion'],
      qty: { shrimp: '8 oz', rice: '2 cups cooked', egg: '2', shaoxing: '1 tbsp', garlic: '2 cloves', peas: '1/2 cup', scallion: '1 tbsp' },
      steps: [
        'Break up the cold cooked rice.',
        'Scramble the eggs and set them aside.',
        'Sear the shrimp until pink, then remove them.',
        'Cook garlic and peas for 1 minute, then add rice.',
        'Return egg and shrimp, add Shaoxing wine, and toss until hot.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Shrimp_Fried_Rice_%28Taiwan%29.jpg/960px-Shrimp_Fried_Rice_%28Taiwan%29.jpg',
      alt: 'Shrimp fried rice in a bowl',
      credit: { title: 'Shrimp Fried Rice (Taiwan)', artist: 'Ralff Nestor Nacor', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Shrimp_Fried_Rice_(Taiwan).jpg' }
    },
    {
      id: 'five-spice-beef-rice',
      name: 'Five Spice Beef Rice',
      description: 'Warm five spice beef with broccoli and rice. Deep flavor with a short ingredient list.',
      minutes: 24,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'chinese',
      tags: ['Skillet', 'Weeknight'],
      ingredients: ['beef', 'five-spice', 'soy-sauce', 'brown-sugar', 'rice', 'broccoli', 'garlic'],
      qty: { beef: '10 oz', 'five-spice': '1 tsp', 'soy-sauce': '2 tbsp', 'brown-sugar': '1 tsp', rice: '1 cup', broccoli: '1 cup', garlic: '2 cloves' },
      steps: [
        'Cook the rice and cut the broccoli into florets.',
        'Mix five spice, soy sauce, brown sugar, and garlic.',
        'Sear the beef until browned.',
        'Add the sauce and toss until the beef is coated.',
        'Steam the broccoli and serve everything over rice.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg/960px-Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg',
      alt: 'Teriyaki beef and chicken rice bowl',
      credit: { title: 'Bowl of Teriyaki chicken and beef YakinikuCNE', artist: 'CNEcija12345', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg' }
    },
    {
      id: 'sesame-noodle-salad',
      name: 'Sesame Noodle Salad',
      description: 'Cold noodles with sesame paste, rice vinegar, cucumber, and carrot. Creamy and bright.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'chinese',
      tags: ['Cold bowl', 'Vegetarian'],
      ingredients: ['noodles', 'sesame-paste', 'soy-sauce', 'rice-vinegar', 'cucumber', 'carrot', 'sesame-seeds'],
      qty: { noodles: '2 portions', 'sesame-paste': '2 tbsp', 'soy-sauce': '1 tbsp', 'rice-vinegar': '1 tbsp', cucumber: '1/2 cup', carrot: '1', 'sesame-seeds': '1 tsp' },
      steps: [
        'Cook the noodles and rinse them cool.',
        'Julienne the cucumber and carrot.',
        'Whisk sesame paste, soy sauce, and rice vinegar with a splash of water.',
        'Toss the noodles with the dressing.',
        'Top with cucumber, carrot, and sesame seeds.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg/960px-Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake%2C_cucumber%2C_wakame.jpg',
      alt: 'Ginger scallion noodles with vegetables',
      credit: { title: 'Ginger Scallion Noodles, pickled shiitake, cucumber, wakame', artist: 'T.Tseng', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Ginger_Scallion_Noodles_%E2%80%93_pickled_shiitake,_cucumber,_wakame.jpg' }
    },
    {
      id: 'cheeseburger-rice',
      name: 'Cheeseburger Rice Bowl',
      description: 'All the burger flavors you want, served over rice with lettuce, tomato, and sauce.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'american',
      tags: ['Comfort', 'High protein'],
      ingredients: ['ground-beef', 'rice', 'cheddar', 'tomato', 'onion', 'lettuce', 'ketchup', 'mustard'],
      qty: { 'ground-beef': '10 oz', rice: '1 cup', cheddar: '2 slices', tomato: '1', onion: '1/4', lettuce: '4 leaves', ketchup: '1 tbsp', mustard: '1 tsp' },
      steps: [
        'Cook the rice.',
        'Brown the ground beef with diced onion.',
        'Lay cheddar over the beef and let it melt.',
        'Chop the tomato and lettuce.',
        'Spoon the beef over rice and add tomato, lettuce, ketchup, and mustard.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg/960px-Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg',
      alt: 'Teriyaki beef and chicken rice bowl',
      credit: { title: 'Bowl of Teriyaki chicken and beef YakinikuCNE', artist: 'CNEcija12345', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg' }
    },
    {
      id: 'loaded-potato-bowl',
      name: 'Loaded Baked Potato Bowl',
      description: 'Fluffy potato with cheddar, sour cream, bacon, and scallion. A classic American side becomes dinner.',
      minutes: 30,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'american',
      tags: ['Comfort', 'Vegetarian option'],
      ingredients: ['potato', 'cheddar', 'sour-cream', 'bacon', 'scallion', 'butter'],
      qty: { potato: '2', cheddar: '1/2 cup', 'sour-cream': '3 tbsp', bacon: '4 slices', scallion: '1 tbsp', butter: '1 tbsp' },
      steps: [
        'Bake the potatoes until tender, about 25 minutes.',
        'Cook the bacon until crisp and chop it.',
        'Split the potatoes and fluff the insides with butter.',
        'Add cheddar, sour cream, bacon, and scallion.',
        'Serve while the potatoes are hot.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg/960px-Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg',
      alt: 'Chicken katsu curry with rice',
      credit: { title: 'Chicken katsu curry rice - Korpan 2023-08-23', artist: 'Andy Li', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg' }
    },
    {
      id: 'bbq-chicken-sandwich',
      name: 'BBQ Chicken Sandwich',
      description: 'Smoky barbecue chicken with onion, cheddar, and lettuce on a soft bun.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'american',
      tags: ['Sandwich', 'Weeknight'],
      ingredients: ['chicken', 'burger-buns', 'bbq-sauce', 'onion', 'cheddar', 'lettuce'],
      qty: { chicken: '2 thighs', 'burger-buns': '2', 'bbq-sauce': '3 tbsp', onion: '1/4', cheddar: '2 slices', lettuce: '2 leaves' },
      steps: [
        'Sear the chicken until cooked through.',
        'Brush with barbecue sauce and let it caramelize.',
        'Toast the buns lightly.',
        'Add chicken, sliced onion, cheddar, and lettuce.',
        'Close the sandwiches and serve with extra sauce.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg/960px-Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg',
      alt: 'Chicken katsu curry with rice',
      credit: { title: 'Chicken katsu curry rice - Korpan 2023-08-23', artist: 'Andy Li', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg' }
    },
    {
      id: 'taco-rice-skillet',
      name: 'Taco Rice Skillet',
      description: 'Seasoned beef, black beans, corn, rice, cheese, salsa, and sour cream in one bowl.',
      minutes: 22,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'american',
      tags: ['One pan', 'Bold'],
      ingredients: ['ground-beef', 'rice', 'taco-seasoning', 'black-beans', 'corn', 'cheddar', 'salsa', 'sour-cream'],
      qty: { 'ground-beef': '10 oz', rice: '1 cup', 'taco-seasoning': '1 packet', 'black-beans': '1/2 cup', corn: '1/2 cup', cheddar: '1/2 cup', salsa: '3 tbsp', 'sour-cream': '3 tbsp' },
      steps: [
        'Cook the rice.',
        'Brown the ground beef and stir in taco seasoning.',
        'Add black beans and corn and warm through.',
        'Sprinkle cheddar over the skillet and let it melt.',
        'Serve over rice with salsa and sour cream.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Shrimp_Fried_Rice_%28Taiwan%29.jpg/960px-Shrimp_Fried_Rice_%28Taiwan%29.jpg',
      alt: 'Shrimp fried rice in a bowl',
      credit: { title: 'Shrimp Fried Rice (Taiwan)', artist: 'Ralff Nestor Nacor', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Shrimp_Fried_Rice_(Taiwan).jpg' }
    },
    {
      id: 'mac-and-cheese',
      name: 'Stovetop Mac and Cheese',
      description: 'Creamy cheddar sauce clinging to macaroni. No oven, no fuss, pure American comfort.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'american',
      tags: ['Vegetarian', 'Comfort'],
      ingredients: ['macaroni', 'cheddar', 'milk', 'butter', 'flour'],
      qty: { macaroni: '8 oz', cheddar: '1 cup', milk: '1 cup', butter: '1 tbsp', flour: '1 tbsp' },
      steps: [
        'Cook the macaroni until just tender and drain.',
        'Melt butter in a pot and whisk in flour for 1 minute.',
        'Slowly whisk in milk until smooth and lightly thick.',
        'Add cheddar and stir until melted.',
        'Fold in the macaroni and serve hot.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg/960px-Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg',
      alt: 'Chicken katsu curry with rice',
      credit: { title: 'Chicken katsu curry rice - Korpan 2023-08-23', artist: 'Andy Li', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Chicken_katsu_curry_rice_-_Korpan_2023-08-23.jpg' }
    },
    {
      id: 'chicken-pot-pie-bowl',
      name: 'Chicken Pot Pie Bowl',
      description: 'Chicken, potato, carrot, and peas in a creamy sauce with bread on the side.',
      minutes: 30,
      difficulty: 'Medium',
      score: 4.6,
      cuisine: 'american',
      tags: ['Comfort', 'One pot'],
      ingredients: ['chicken', 'potato', 'carrot', 'peas', 'milk', 'flour', 'butter', 'bread'],
      qty: { chicken: '10 oz', potato: '1', carrot: '1', peas: '1/2 cup', milk: '1 cup', flour: '1 tbsp', butter: '1 tbsp', bread: '2 slices' },
      steps: [
        'Cube the potato and carrot.',
        'Simmer chicken, potato, and carrot until tender, about 15 minutes.',
        'Melt butter in a pan, whisk in flour, then slowly add milk.',
        'Stir the creamy sauce into the chicken and vegetables with the peas.',
        'Serve with bread for dipping.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Chinese_fried_chicken_%286822571449%29.jpg/960px-Chinese_fried_chicken_%286822571449%29.jpg',
      alt: 'Garlic chicken with lemon and lettuce',
      credit: { title: 'Chinese fried chicken', artist: 'pelican', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Chinese_fried_chicken_(6822571449).jpg' }
    },
    {
      id: 'spam-musubi',
      name: 'Spam Musubi',
      description: 'Hawaiian icon: a block of rice, glazed Spam, and a clean belt of nori.',
      minutes: 20,
      difficulty: 'Medium',
      score: 4.9,
      cuisine: 'hawaiian',
      tags: ['Snack', 'Lunch'],
      ingredients: ['spam', 'rice', 'nori', 'soy-sauce', 'mirin', 'brown-sugar'],
      qty: { spam: '4 slices', rice: '2 cups cooked', nori: '2 sheets', 'soy-sauce': '1 tbsp', mirin: '1 tbsp', 'brown-sugar': '1 tsp' },
      steps: [
        'Cook the rice and keep it warm.',
        'Mix soy sauce, mirin, and brown sugar.',
        'Sear the Spam until browned, then brush with the sauce.',
        'Press a small block of rice with a slice of Spam on top.',
        'Wrap each block with a strip of nori and press firmly.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_%282839860268%29.jpg/960px-Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_%282839860268%29.jpg',
      alt: 'Spicy tuna sushi rolls on a plate',
      credit: { title: 'Chilli Mussels and Spicy Tuna Sushi Rolls - Diane Sushi special', artist: 'Alpha', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_(2839860268).jpg' }
    },
    {
      id: 'pineapple-fried-rice',
      name: 'Pineapple Fried Rice',
      description: 'Sweet pineapple, ham, egg, and peas make a bright Hawaiian style fried rice.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'hawaiian',
      tags: ['One pan', 'Sweet savory'],
      ingredients: ['pineapple', 'rice', 'ham', 'egg', 'peas', 'garlic', 'soy-sauce', 'scallion'],
      qty: { pineapple: '1 cup', rice: '2 cups cooked', ham: '4 slices', egg: '2', peas: '1/2 cup', garlic: '2 cloves', 'soy-sauce': '1 tbsp', scallion: '1 tbsp' },
      steps: [
        'Dice the pineapple and ham.',
        'Scramble the eggs and set them aside.',
        'Cook ham and garlic in a hot pan for 1 minute.',
        'Add rice, pineapple, and peas and toss until hot.',
        'Return the eggs, add soy sauce, and finish with scallion.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Shrimp_Fried_Rice_%28Taiwan%29.jpg/960px-Shrimp_Fried_Rice_%28Taiwan%29.jpg',
      alt: 'Shrimp fried rice in a bowl',
      credit: { title: 'Shrimp Fried Rice (Taiwan)', artist: 'Ralff Nestor Nacor', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Shrimp_Fried_Rice_(Taiwan).jpg' }
    },
    {
      id: 'hawaiian-mac-salad',
      name: 'Hawaiian Mac Salad',
      description: 'Cold macaroni in a creamy mayo dressing with egg, carrot, and a little rice vinegar.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'hawaiian',
      tags: ['Cold side', 'Make ahead'],
      ingredients: ['macaroni', 'mayo', 'carrot', 'egg', 'milk', 'rice-vinegar', 'salt'],
      qty: { macaroni: '8 oz', mayo: '1/2 cup', carrot: '1', egg: '2', milk: '2 tbsp', 'rice-vinegar': '1 tsp', salt: 'To taste' },
      steps: [
        'Cook the macaroni, rinse it cool, and drain well.',
        'Hard boil the eggs, then chop them.',
        'Grate the carrot.',
        'Mix mayo, milk, rice vinegar, and salt.',
        'Fold the macaroni, egg, and carrot into the dressing and chill.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Fried_Tofu_Poke_Bowl_%28M%29_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg/960px-Fried_Tofu_Poke_Bowl_%28M%29_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg',
      alt: 'Fried tofu poke bowl with rice and vegetables',
      credit: { title: 'Fried Tofu Poke Bowl with Wasabi Soy sauce - Kitokito', artist: 'Andy Li', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:Fried_Tofu_Poke_Bowl_(M)_with_Wasabi_Soy_sauce_-_Kitokito_2023-06-09.jpg' }
    },
    {
      id: 'shoyu-chicken',
      name: 'Shoyu Chicken',
      description: 'Hawaiian style soy braised chicken with garlic, ginger, brown sugar, and rice.',
      minutes: 28,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'hawaiian',
      tags: ['One pot', 'Sweet savory'],
      ingredients: ['chicken', 'soy-sauce', 'brown-sugar', 'garlic', 'ginger', 'rice', 'pineapple'],
      qty: { chicken: '4 thighs', 'soy-sauce': '1/3 cup', 'brown-sugar': '2 tbsp', garlic: '3 cloves', ginger: '1 tbsp', rice: '1 cup', pineapple: '1/2 cup' },
      steps: [
        'Cook the rice.',
        'Mix soy sauce, brown sugar, garlic, and ginger.',
        'Sear the chicken in a pot, then pour in the sauce.',
        'Simmer covered for 15 minutes, turning once.',
        'Serve with rice and pineapple on the side.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Chinese_fried_chicken_%286822571449%29.jpg/960px-Chinese_fried_chicken_%286822571449%29.jpg',
      alt: 'Garlic chicken with lemon and lettuce',
      credit: { title: 'Chinese fried chicken', artist: 'pelican', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Chinese_fried_chicken_(6822571449).jpg' }
    },
    {
      id: 'coconut-lime-shrimp',
      name: 'Coconut Lime Shrimp',
      description: 'Shrimp in a light coconut and lime sauce with rice, cilantro, and a little chili.',
      minutes: 16,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'hawaiian',
      tags: ['Skillet', 'Bright'],
      ingredients: ['shrimp', 'coconut-milk', 'lime', 'garlic', 'rice', 'cilantro', 'chili-flakes'],
      qty: { shrimp: '10 oz', 'coconut-milk': '1/2 cup', lime: '1', garlic: '2 cloves', rice: '1 cup', cilantro: '1 tbsp', 'chili-flakes': '1/2 tsp' },
      steps: [
        'Cook the rice.',
        'Sear the shrimp until pink, then set aside.',
        'Add garlic and chili flakes to the pan for 20 seconds.',
        'Pour in coconut milk and lime juice and simmer for 3 minutes.',
        'Return the shrimp and serve over rice with cilantro.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Shrimp_Fried_Rice_%28Taiwan%29.jpg/960px-Shrimp_Fried_Rice_%28Taiwan%29.jpg',
      alt: 'Shrimp fried rice in a bowl',
      credit: { title: 'Shrimp Fried Rice (Taiwan)', artist: 'Ralff Nestor Nacor', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Shrimp_Fried_Rice_(Taiwan).jpg' }
    },
    {
      id: 'pineapple-teriyaki-chicken',
      name: 'Pineapple Teriyaki Chicken',
      description: 'Island style teriyaki with pineapple, soy, mirin, and sesame over warm rice.',
      minutes: 22,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'hawaiian',
      tags: ['Sweet savory', 'Weeknight'],
      ingredients: ['chicken', 'pineapple', 'soy-sauce', 'mirin', 'brown-sugar', 'rice', 'sesame-seeds'],
      qty: { chicken: '2 thighs', pineapple: '1 cup', 'soy-sauce': '2 tbsp', mirin: '1 tbsp', 'brown-sugar': '1 tsp', rice: '1 cup', 'sesame-seeds': '1 tsp' },
      steps: [
        'Cook the rice.',
        'Sear the chicken until golden and cooked through.',
        'Add pineapple, soy sauce, mirin, and brown sugar.',
        'Simmer until the sauce is glossy and slightly thick.',
        'Slice the chicken and serve over rice with sesame seeds.'
      ],
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg/960px-Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg',
      alt: 'Teriyaki beef and chicken rice bowl',
      credit: { title: 'Bowl of Teriyaki chicken and beef YakinikuCNE', artist: 'CNEcija12345', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Bowl_of_Teriyaki_chicken_and_beef_YakinikuCNE.jpg' }
    },
    {
      id: 'quick-garlic-chicken-rice',
      name: 'Garlic Chicken Rice',
      description: 'Onion, rice, garlic, and chicken are genuinely enough. One pan, no special sauce, real dinner.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'One pan'],
      ingredients: ['chicken', 'rice', 'onion', 'garlic', 'salt', 'oil'],
      qty: { chicken: '12 oz', rice: '1 cup', onion: '1/2', garlic: '2 cloves', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Cook the rice and keep it warm.',
        'Dice the onion and mince the garlic.',
        'Season the chicken with salt and sear until browned and cooked through.',
        'Add the onion and garlic to the same pan and soften.',
        'Slice the chicken, spoon it over the rice, and serve hot.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-soy-garlic-chicken',
      name: 'Soy Garlic Chicken Rice',
      description: 'The default chicken and rice when soy sauce is in the door. Savory, fast, and hard to ruin.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Simple', 'High protein'],
      ingredients: ['chicken', 'rice', 'garlic', 'soy-sauce', 'oil'],
      qty: { chicken: '12 oz', rice: '1 cup', garlic: '3 cloves', 'soy-sauce': '2 tbsp', oil: '1 tbsp' },
      steps: [
        'Cook the rice and keep it warm.',
        'Mince the garlic and cut the chicken into bite-size pieces.',
        'Sear the chicken in oil until golden and cooked through.',
        'Add garlic and soy sauce, then toss until the pan sauce clings.',
        'Serve over rice with any pan juices spooned on top.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-honey-oyster-chicken',
      name: 'Honey Oyster Garlic Chicken',
      description: 'Soy, honey, oyster sauce, garlic, and chicken. Sticky, glossy, and better than takeout.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.9,
      cuisine: 'simple',
      tags: ['Simple', 'Sticky'],
      ingredients: ['chicken', 'soy-sauce', 'honey', 'oyster-sauce', 'garlic', 'oil'],
      qty: { chicken: '12 oz', 'soy-sauce': '1 tbsp', honey: '1 tbsp', 'oyster-sauce': '1 tbsp', garlic: '2 cloves', oil: '1 tbsp' },
      steps: [
        'Cut the chicken into bite-size pieces and mince the garlic.',
        'Whisk soy sauce, honey, and oyster sauce in a small bowl.',
        'Sear the chicken in oil until browned and cooked through.',
        'Add garlic for 30 seconds, then pour in the sauce.',
        'Toss until the chicken is glossy and slightly sticky.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-salt-chicken',
      name: 'Simple Salt Chicken',
      description: 'Chicken, salt, and hot oil. Crisp skin, juicy middle, no recipe required.',
      minutes: 16,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Two ingredients'],
      ingredients: ['chicken', 'salt', 'oil'],
      qty: { chicken: '2 thighs or 1 breast', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Pat the chicken dry and salt it on both sides.',
        'Heat the oil in a skillet until it shimmers.',
        'Place the chicken skin side down and leave it undisturbed.',
        'Flip once and cook until the inside is fully done.',
        'Rest for 3 minutes before slicing.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-black-pepper-chicken',
      name: 'Black Pepper Chicken',
      description: 'Seasoned chicken with a sharp black pepper crust. Simple, fragrant, and fast.',
      minutes: 16,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Peppery'],
      ingredients: ['chicken', 'black-pepper', 'salt', 'oil'],
      qty: { chicken: '12 oz', 'black-pepper': '1 tsp', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Cut the chicken into thin strips and pat it dry.',
        'Mix salt and black pepper, then sprinkle it over the chicken.',
        'Sear the chicken in hot oil until browned on all sides.',
        'Cook until the thickest pieces are done through.',
        'Serve immediately with rice, noodles, or on its own.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-onion-chicken-skillet',
      name: 'Onion Chicken Skillet',
      description: 'Onion and chicken carry this whole skillet. Sweet onion, browned meat, minimal cleanup.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'One pan'],
      ingredients: ['chicken', 'onion', 'salt', 'oil'],
      qty: { chicken: '12 oz', onion: '1', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Slice the onion thin and cut the chicken into strips.',
        'Season the chicken with salt.',
        'Sear the chicken in oil until browned, then set it aside.',
        'Cook the onion in the same pan until soft and sweet.',
        'Return the chicken and toss once before serving.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-garlic-chicken-egg-rice',
      name: 'Garlic Chicken Egg Rice',
      description: 'Chicken, egg, garlic, and rice turned into a full bowl with almost no shopping.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Complete meal'],
      ingredients: ['chicken', 'egg', 'rice', 'garlic', 'oil', 'salt'],
      qty: { chicken: '8 oz', egg: '2', rice: '1 cup', garlic: '2 cloves', oil: '1 tbsp', salt: 'To taste' },
      steps: [
        'Cook the rice and keep it warm.',
        'Beat the eggs with a pinch of salt and mince the garlic.',
        'Scramble the eggs softly and set them aside.',
        'Sear the chicken with garlic until cooked through.',
        'Pile rice into bowls and add chicken and egg.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-chicken-soy-noodles',
      name: 'Chicken Soy Noodles',
      description: 'Noodles, chicken, garlic, and soy sauce. The fastest real meal in the catalog.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Weeknight'],
      ingredients: ['chicken', 'noodles', 'soy-sauce', 'garlic', 'oil'],
      qty: { chicken: '8 oz', noodles: '2 portions', 'soy-sauce': '2 tbsp', garlic: '2 cloves', oil: '1 tbsp' },
      steps: [
        'Boil the noodles until tender, then drain.',
        'Slice the chicken thin and mince the garlic.',
        'Sear the chicken in oil until cooked through.',
        'Add garlic and soy sauce, then toss for 1 minute.',
        'Add the noodles and toss until every strand is coated.'
      ],
      ...PHOTOS.noodles
    },
    {
      id: 'quick-chicken-mayo-sandwich',
      name: 'Chicken Mayo Sandwich',
      description: 'Cooked chicken, mayo, and bread. A quiet lunch that fixes the problem immediately.',
      minutes: 10,
      difficulty: 'Easy',
      score: 4.5,
      cuisine: 'simple',
      tags: ['Simple', 'Lunch'],
      ingredients: ['chicken', 'bread', 'mayo', 'salt'],
      qty: { chicken: '6 oz cooked', bread: '2 slices', mayo: '2 tbsp', salt: 'To taste' },
      steps: [
        'Slice or shred the cooked chicken.',
        'Toast the bread only if you want it crisp.',
        'Mix the chicken with mayo and a pinch of salt.',
        'Spread the filling onto one slice and close the sandwich.',
        'Cut in half and eat.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-chicken-curry-rice',
      name: 'Simple Chicken Curry Rice',
      description: 'Chicken, onion, curry powder, and rice. Pantry curry that tastes like you tried harder.',
      minutes: 25,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Comfort'],
      ingredients: ['chicken', 'rice', 'curry-powder', 'onion', 'oil'],
      qty: { chicken: '12 oz', rice: '1 cup', 'curry-powder': '2 tbsp', onion: '1', oil: '1 tbsp' },
      steps: [
        'Cook the rice and dice the onion.',
        'Brown the chicken in oil, then set it aside.',
        'Cook the onion until soft, then stir in curry powder for 1 minute.',
        'Add water and the chicken, then simmer until the sauce thickens.',
        'Serve the curry over rice.'
      ],
      ...PHOTOS.curry
    },
    {
      id: 'quick-lemon-chicken-rice',
      name: 'Lemon Chicken Rice',
      description: 'Bright lemon, garlic, chicken, and rice. Clean flavor from a very short list.',
      minutes: 22,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Bright'],
      ingredients: ['chicken', 'rice', 'lemon', 'garlic', 'oil', 'salt'],
      qty: { chicken: '12 oz', rice: '1 cup', lemon: '1', garlic: '2 cloves', oil: '1 tbsp', salt: 'To taste' },
      steps: [
        'Cook the rice and keep it warm.',
        'Juice the lemon and mince the garlic.',
        'Season and sear the chicken until cooked through.',
        'Add garlic, lemon juice, and a splash of water to the pan.',
        'Spoon the pan sauce over the chicken and rice.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-egg-fried-rice',
      name: 'Egg Fried Rice',
      description: 'Rice and eggs become dinner. This is the baseline every fried rice should know.',
      minutes: 10,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Simple', 'Leftover friendly'],
      ingredients: ['rice', 'egg', 'oil', 'salt'],
      qty: { rice: '2 cups cooked', egg: '2', oil: '1 tbsp', salt: 'To taste' },
      steps: [
        'Break up the cold cooked rice with a fork.',
        'Beat the eggs with a pinch of salt.',
        'Scramble the eggs in hot oil until just set.',
        'Add the rice and press it into the pan until hot.',
        'Toss everything together and season to taste.'
      ],
      ...PHOTOS.friedRice
    },
    {
      id: 'quick-garlic-egg-rice',
      name: 'Garlic Egg Rice',
      description: 'Garlic makes plain rice and eggs taste intentional. Fast, cheap, and filling.',
      minutes: 10,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Fast'],
      ingredients: ['rice', 'egg', 'garlic', 'oil', 'salt'],
      qty: { rice: '1 cup', egg: '2', garlic: '2 cloves', oil: '1 tbsp', salt: 'To taste' },
      steps: [
        'Cook the rice and beat the eggs.',
        'Mince the garlic.',
        'Scramble the eggs in oil and set them aside.',
        'Fry the garlic for 20 seconds, then add the rice.',
        'Return the eggs and toss until hot.'
      ],
      ...PHOTOS.friedRice
    },
    {
      id: 'quick-onion-egg-rice',
      name: 'Onion Egg Rice',
      description: 'Onion brings sweetness, eggs bring protein, rice brings it home.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Pantry meal'],
      ingredients: ['rice', 'egg', 'onion', 'oil', 'salt'],
      qty: { rice: '1 cup', egg: '2', onion: '1/2', oil: '1 tbsp', salt: 'To taste' },
      steps: [
        'Cook the rice and beat the eggs.',
        'Dice the onion small.',
        'Cook the onion in oil until soft and lightly golden.',
        'Push the onion aside and scramble the eggs in the same pan.',
        'Add the rice, toss everything, and season with salt.'
      ],
      ...PHOTOS.friedRice
    },
    {
      id: 'quick-soy-egg-rice',
      name: 'Soy Egg Rice',
      description: 'A tiny ingredient list with a big savory payoff. Good when the fridge is nearly empty.',
      minutes: 10,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Fast'],
      ingredients: ['rice', 'egg', 'soy-sauce', 'oil'],
      qty: { rice: '1 cup', egg: '2', 'soy-sauce': '1 tbsp', oil: '1 tbsp' },
      steps: [
        'Cook the rice and beat the eggs.',
        'Scramble the eggs in oil until softly set.',
        'Add the rice and soy sauce.',
        'Toss until the rice is hot and evenly colored.',
        'Serve right away.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-egg-noodles',
      name: 'Egg Soy Noodles',
      description: 'Noodles, egg, and soy sauce in the time it takes to boil water.',
      minutes: 10,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Fast'],
      ingredients: ['noodles', 'egg', 'soy-sauce', 'oil'],
      qty: { noodles: '2 portions', egg: '2', 'soy-sauce': '1 tbsp', oil: '1 tbsp' },
      steps: [
        'Boil the noodles until tender, then drain.',
        'Beat the eggs and scramble them in oil.',
        'Add the hot noodles to the pan.',
        'Pour in soy sauce and toss until coated.',
        'Serve in a warm bowl.'
      ],
      ...PHOTOS.noodles
    },
    {
      id: 'quick-simple-scrambled-eggs',
      name: 'Plain Scrambled Eggs',
      description: 'Just eggs, salt, and oil. Low heat, constant stirring, soft curds.',
      minutes: 6,
      difficulty: 'Easy',
      score: 4.5,
      cuisine: 'simple',
      tags: ['Simple', 'Six minutes'],
      ingredients: ['egg', 'salt', 'oil'],
      qty: { egg: '3', salt: 'To taste', oil: '1 tsp' },
      steps: [
        'Crack the eggs into a bowl and beat until uniform.',
        'Add a pinch of salt.',
        'Warm oil in a pan over low heat.',
        'Pour in the eggs and stir slowly with a spatula.',
        'Stop while the eggs still look glossy and soft.'
      ],
      ...PHOTOS.bowl
    },
    {
      id: 'quick-egg-toast',
      name: 'Egg Toast',
      description: 'Bread and egg, cooked in one pan. The fastest real breakfast in the tool.',
      minutes: 8,
      difficulty: 'Easy',
      score: 4.5,
      cuisine: 'simple',
      tags: ['Simple', 'Breakfast'],
      ingredients: ['bread', 'egg', 'salt', 'oil'],
      qty: { bread: '2 slices', egg: '2', salt: 'To taste', oil: '1 tsp' },
      steps: [
        'Heat a little oil in a skillet.',
        'Crack the eggs into the pan and season with salt.',
        'Lay the bread on top of the eggs once the whites set.',
        'Flip the whole stack and cook until the bread is golden.',
        'Serve hot with the egg side facing up.'
      ],
      ...PHOTOS.bowl
    },
    {
      id: 'quick-tomato-egg-rice',
      name: 'Tomato Egg Rice',
      description: 'Tomato, egg, and rice. A classic home bowl with almost no prep.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Comfort'],
      ingredients: ['rice', 'egg', 'tomato', 'oil', 'salt'],
      qty: { rice: '1 cup', egg: '2', tomato: '1', oil: '1 tbsp', salt: 'To taste' },
      steps: [
        'Cook the rice and beat the eggs.',
        'Chop the tomato into small pieces.',
        'Scramble the eggs softly and set them aside.',
        'Cook the tomato until it turns into a loose sauce.',
        'Return the eggs and serve everything over rice.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-garlic-rice',
      name: 'Garlic Rice',
      description: 'Rice, garlic, and oil. The side dish that quietly steals the plate.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.5,
      cuisine: 'simple',
      tags: ['Simple', 'Side or main'],
      ingredients: ['rice', 'garlic', 'oil', 'salt'],
      qty: { rice: '1 cup', garlic: '3 cloves', oil: '1 tbsp', salt: 'To taste' },
      steps: [
        'Cook the rice and keep it warm.',
        'Mince the garlic fine.',
        'Fry the garlic in oil for 30 seconds, just until fragrant.',
        'Add the rice and toss until hot.',
        'Season with salt and serve.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-onion-rice',
      name: 'Onion Rice',
      description: 'Rice and onion cooked until the onion turns sweet. Proof that simple works.',
      minutes: 14,
      difficulty: 'Easy',
      score: 4.5,
      cuisine: 'simple',
      tags: ['Simple', 'Side or main'],
      ingredients: ['rice', 'onion', 'oil', 'salt'],
      qty: { rice: '1 cup', onion: '1', oil: '1 tbsp', salt: 'To taste' },
      steps: [
        'Cook the rice and keep it warm.',
        'Slice the onion into thin half moons.',
        'Cook the onion in oil until soft and lightly golden.',
        'Add the rice and toss until hot.',
        'Season with salt and serve.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-soy-rice',
      name: 'Soy Rice',
      description: 'Rice, soy sauce, and oil. A three ingredient bowl that never disappoints.',
      minutes: 10,
      difficulty: 'Easy',
      score: 4.5,
      cuisine: 'simple',
      tags: ['Simple', 'Three ingredients'],
      ingredients: ['rice', 'soy-sauce', 'oil'],
      qty: { rice: '1 cup', 'soy-sauce': '1 tbsp', oil: '1 tsp' },
      steps: [
        'Cook the rice and keep it hot.',
        'Warm the oil in a small pan.',
        'Add soy sauce and swirl for 20 seconds.',
        'Pour the sauce over the rice and fold gently.',
        'Serve while warm.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-sesame-rice',
      name: 'Sesame Rice',
      description: 'Toasty sesame seeds and warm rice. A tiny upgrade with almost no work.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.5,
      cuisine: 'simple',
      tags: ['Simple', 'Side'],
      ingredients: ['rice', 'sesame-seeds', 'salt', 'oil'],
      qty: { rice: '1 cup', 'sesame-seeds': '1 tbsp', salt: 'To taste', oil: '1 tsp' },
      steps: [
        'Cook the rice and keep it warm.',
        'Toast the sesame seeds in a dry pan until fragrant.',
        'Add the oil and salt to the pan.',
        'Fold in the rice until everything is evenly mixed.',
        'Serve hot.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-kimchi-rice',
      name: 'Kimchi Egg Rice',
      description: 'Kimchi, rice, and an egg. Tangy, rich, and done before delivery arrives.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Spicy'],
      ingredients: ['rice', 'kimchi', 'egg', 'oil'],
      qty: { rice: '1 cup', kimchi: '1/2 cup', egg: '1', oil: '1 tbsp' },
      steps: [
        'Cook the rice and keep it warm.',
        'Chop the kimchi into small pieces.',
        'Fry the kimchi in oil for 2 minutes.',
        'Fry the egg separately until the white is set.',
        'Serve the kimchi over rice with the egg on top.'
      ],
      ...PHOTOS.kimchi
    },
    {
      id: 'quick-scallion-rice',
      name: 'Scallion Soy Rice',
      description: 'Rice, scallion, and soy sauce. Clean, fast, and good beside anything.',
      minutes: 10,
      difficulty: 'Easy',
      score: 4.5,
      cuisine: 'simple',
      tags: ['Simple', 'Side'],
      ingredients: ['rice', 'scallion', 'soy-sauce', 'oil'],
      qty: { rice: '1 cup', scallion: '2 tbsp', 'soy-sauce': '1 tbsp', oil: '1 tsp' },
      steps: [
        'Cook the rice and keep it warm.',
        'Slice the scallion thin.',
        'Warm the oil and soy sauce in a small pan.',
        'Fold the rice and scallion into the pan.',
        'Toss until hot and serve.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-chicken-fried-rice',
      name: 'Chicken Fried Rice',
      description: 'The fried rice you can actually make tonight. Chicken, egg, onion, garlic, and rice.',
      minutes: 16,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Simple', 'One pan'],
      ingredients: ['chicken', 'rice', 'egg', 'onion', 'garlic', 'soy-sauce', 'oil'],
      qty: { chicken: '8 oz', rice: '2 cups cooked', egg: '2', onion: '1/2', garlic: '2 cloves', 'soy-sauce': '1 tbsp', oil: '1 tbsp' },
      steps: [
        'Break up the cold cooked rice.',
        'Dice the onion, mince the garlic, and beat the eggs.',
        'Scramble the eggs and set them aside.',
        'Sear the chicken until cooked through, then add onion and garlic.',
        'Add rice, egg, and soy sauce, then toss until hot.'
      ],
      ...PHOTOS.friedRice
    },
    {
      id: 'quick-shrimp-fried-rice',
      name: 'Shrimp Fried Rice',
      description: 'Shrimp, egg, garlic, rice, and soy. A complete fried rice from the basics.',
      minutes: 14,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Simple', 'One pan'],
      ingredients: ['shrimp', 'rice', 'egg', 'garlic', 'soy-sauce', 'oil'],
      qty: { shrimp: '8 oz', rice: '2 cups cooked', egg: '2', garlic: '2 cloves', 'soy-sauce': '1 tbsp', oil: '1 tbsp' },
      steps: [
        'Break up the cold cooked rice and mince the garlic.',
        'Scramble the eggs and set them aside.',
        'Sear the shrimp until pink, then remove them.',
        'Fry the garlic for 20 seconds and add the rice.',
        'Return shrimp and egg, add soy sauce, and toss until hot.'
      ],
      ...PHOTOS.friedRice
    },
    {
      id: 'quick-soy-noodles',
      name: 'Soy Noodles',
      description: 'Noodles, soy sauce, and oil. The emergency noodles that still taste like food.',
      minutes: 10,
      difficulty: 'Easy',
      score: 4.5,
      cuisine: 'simple',
      tags: ['Simple', 'Three ingredients'],
      ingredients: ['noodles', 'soy-sauce', 'oil'],
      qty: { noodles: '2 portions', 'soy-sauce': '1 tbsp', oil: '1 tsp' },
      steps: [
        'Boil the noodles until tender, then drain.',
        'Warm the oil and soy sauce in a bowl or pan.',
        'Add the hot noodles.',
        'Toss until every strand is glossy.',
        'Serve immediately.'
      ],
      ...PHOTOS.noodles
    },
    {
      id: 'quick-garlic-noodles',
      name: 'Garlic Soy Noodles',
      description: 'Garlic gives plain noodles a real personality. Five ingredients, one bowl.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Fast'],
      ingredients: ['noodles', 'garlic', 'soy-sauce', 'oil'],
      qty: { noodles: '2 portions', garlic: '2 cloves', 'soy-sauce': '1 tbsp', oil: '1 tbsp' },
      steps: [
        'Boil the noodles until tender, then drain.',
        'Mince the garlic fine.',
        'Fry the garlic in oil for 30 seconds.',
        'Add soy sauce and the hot noodles.',
        'Toss until coated and serve.'
      ],
      ...PHOTOS.noodles
    },
    {
      id: 'quick-egg-scallion-noodles',
      name: 'Egg Scallion Noodles',
      description: 'Noodles with soft egg and scallion. Cheap, quick, and secretly comforting.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Comfort'],
      ingredients: ['noodles', 'egg', 'scallion', 'soy-sauce', 'oil'],
      qty: { noodles: '2 portions', egg: '2', scallion: '2 tbsp', 'soy-sauce': '1 tbsp', oil: '1 tbsp' },
      steps: [
        'Boil the noodles until tender, then drain.',
        'Beat the eggs and slice the scallion.',
        'Scramble the eggs in oil until just set.',
        'Add the noodles and soy sauce.',
        'Toss everything and finish with scallion.'
      ],
      ...PHOTOS.noodles
    },
    {
      id: 'quick-sesame-noodles',
      name: 'Sesame Scallion Noodles',
      description: 'Sesame oil, soy sauce, scallion, and noodles. Cold or hot, both work.',
      minutes: 10,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'No chopping'],
      ingredients: ['noodles', 'sesame-oil', 'soy-sauce', 'scallion'],
      qty: { noodles: '2 portions', 'sesame-oil': '1 tbsp', 'soy-sauce': '1 tbsp', scallion: '2 tbsp' },
      steps: [
        'Boil the noodles until tender, then drain.',
        'Slice the scallion thin.',
        'Whisk sesame oil and soy sauce in a bowl.',
        'Add the hot noodles and toss until coated.',
        'Finish with scallion and serve.'
      ],
      ...PHOTOS.noodles
    },
    {
      id: 'quick-spicy-noodles',
      name: 'Spicy Garlic Noodles',
      description: 'Sriracha, garlic, and soy sauce turn plain noodles into a real craving.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Spicy'],
      ingredients: ['noodles', 'sriracha', 'soy-sauce', 'garlic', 'oil'],
      qty: { noodles: '2 portions', sriracha: '1 tbsp', 'soy-sauce': '1 tbsp', garlic: '2 cloves', oil: '1 tbsp' },
      steps: [
        'Boil the noodles until tender, then drain.',
        'Mince the garlic.',
        'Fry the garlic in oil for 30 seconds.',
        'Whisk in sriracha and soy sauce.',
        'Add the noodles and toss until fiery and glossy.'
      ],
      ...PHOTOS.noodles
    },
    {
      id: 'quick-chicken-noodle-soup',
      name: 'Chicken Noodle Soup',
      description: 'Chicken, noodles, garlic, and salt simmered into a clean, healing bowl.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Simple', 'Brothy'],
      ingredients: ['noodles', 'chicken', 'garlic', 'salt', 'oil'],
      qty: { noodles: '2 portions', chicken: '8 oz', garlic: '2 cloves', salt: 'To taste', oil: '1 tsp' },
      steps: [
        'Slice the chicken thin and mince the garlic.',
        'Warm the oil in a pot and add the garlic.',
        'Add water and the chicken, then simmer until cooked through.',
        'Add the noodles and cook until tender.',
        'Season with salt and serve in deep bowls.'
      ],
      ...PHOTOS.ramen
    },
    {
      id: 'quick-salt-salmon',
      name: 'Salt Salmon',
      description: 'Salmon, salt, and a hot pan. Crisp edges, soft center, nothing extra.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'High protein'],
      ingredients: ['salmon', 'salt', 'oil'],
      qty: { salmon: '2 fillets', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Pat the salmon dry and salt both sides.',
        'Heat the oil until it shimmers.',
        'Place the salmon skin side down and leave it alone.',
        'Flip once and cook until the center just flakes.',
        'Rest for 2 minutes before serving.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-garlic-shrimp',
      name: 'Garlic Shrimp',
      description: 'Shrimp and garlic in a hot pan. Fast enough for the busiest night.',
      minutes: 8,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Fast'],
      ingredients: ['shrimp', 'garlic', 'oil', 'salt'],
      qty: { shrimp: '10 oz', garlic: '3 cloves', oil: '1 tbsp', salt: 'To taste' },
      steps: [
        'Peel and devein the shrimp, then pat dry.',
        'Mince the garlic.',
        'Heat the oil and fry the garlic for 30 seconds.',
        'Add the shrimp in one layer and sear until pink.',
        'Salt lightly and serve immediately.'
      ],
      ...PHOTOS.friedRice
    },
    {
      id: 'quick-soy-beef-rice',
      name: 'Soy Beef Rice',
      description: 'Beef, rice, garlic, and soy. Browned beef and pan sauce over plain rice.',
      minutes: 16,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'High protein'],
      ingredients: ['beef', 'rice', 'soy-sauce', 'garlic', 'oil'],
      qty: { beef: '10 oz', rice: '1 cup', 'soy-sauce': '2 tbsp', garlic: '2 cloves', oil: '1 tbsp' },
      steps: [
        'Cook the rice and slice the beef thin.',
        'Mince the garlic.',
        'Sear the beef in hot oil until browned.',
        'Add garlic and soy sauce, then toss for 1 minute.',
        'Serve the beef and pan sauce over rice.'
      ],
      ...PHOTOS.teriyaki
    },
    {
      id: 'quick-tofu-soy-bowl',
      name: 'Tofu Soy Bowl',
      description: 'Tofu, rice, garlic, and soy. Crisp edges, soft middle, very little effort.',
      minutes: 16,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Vegetarian'],
      ingredients: ['tofu', 'rice', 'soy-sauce', 'garlic', 'oil'],
      qty: { tofu: '10 oz', rice: '1 cup', 'soy-sauce': '1 tbsp', garlic: '2 cloves', oil: '1 tbsp' },
      steps: [
        'Cook the rice and press the tofu.',
        'Cube the tofu and mince the garlic.',
        'Sear the tofu in oil until golden on all sides.',
        'Add garlic and soy sauce, then toss gently.',
        'Serve over rice while hot.'
      ],
      ...PHOTOS.bowl
    },
    {
      id: 'quick-simple-roasted-potato',
      name: 'Simple Roasted Potato',
      description: 'Potato, salt, and oil. High heat does all the work for you.',
      minutes: 30,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Oven'],
      ingredients: ['potato', 'salt', 'oil'],
      qty: { potato: '2', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Heat the oven to 425°F / 220°C.',
        'Cut the potato into even chunks and pat it dry.',
        'Toss the potato with oil and salt on a tray.',
        'Roast until the edges are crisp and the centers are tender.',
        'Turn once halfway through for even browning.'
      ],
      ...PHOTOS.curry
    },
    {
      id: 'quick-garlic-broccoli',
      name: 'Garlic Broccoli',
      description: 'Broccoli, garlic, and oil. The side dish that takes six minutes and actually gets eaten.',
      minutes: 8,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Vegetable'],
      ingredients: ['broccoli', 'garlic', 'oil', 'salt'],
      qty: { broccoli: '2 cups', garlic: '2 cloves', oil: '1 tbsp', salt: 'To taste' },
      steps: [
        'Cut the broccoli into even florets and mince the garlic.',
        'Heat the oil in a wide pan.',
        'Add the broccoli and a splash of water, then cover.',
        'Steam until bright green, then uncover.',
        'Add garlic and salt, then toss for 30 seconds.'
      ],
      ...PHOTOS.bowl
    },
    {
      id: 'quick-mushroom-rice',
      name: 'Mushroom Rice',
      description: 'Mushrooms, rice, garlic, and oil. Savory, soft, and good as a full bowl.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Vegetarian'],
      ingredients: ['mushroom', 'rice', 'garlic', 'oil', 'salt'],
      qty: { mushroom: '1 cup', rice: '1 cup', garlic: '2 cloves', oil: '1 tbsp', salt: 'To taste' },
      steps: [
        'Cook the rice and keep it warm.',
        'Slice the mushrooms and mince the garlic.',
        'Brown the mushrooms well in hot oil.',
        'Add garlic for 30 seconds, then fold in the rice.',
        'Season with salt and serve hot.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'viral-hot-honey-chicken',
      name: 'Hot Honey Chicken Rice',
      description: 'The sweet heat bowl everyone keeps remaking. Honey, sriracha, soy, and chicken.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.9,
      cuisine: 'simple',
      tags: ['Viral style', 'Spicy'],
      ingredients: ['chicken', 'honey', 'sriracha', 'soy-sauce', 'rice', 'oil'],
      qty: { chicken: '12 oz', honey: '2 tbsp', sriracha: '1 tbsp', 'soy-sauce': '1 tbsp', rice: '1 cup', oil: '1 tbsp' },
      steps: [
        'Cook the rice and cut the chicken into bite-size pieces.',
        'Whisk honey, sriracha, and soy sauce in a small bowl.',
        'Sear the chicken in oil until browned and cooked through.',
        'Pour in the hot honey sauce and toss until sticky.',
        'Serve over rice with extra sauce from the pan.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'viral-honey-butter-chicken',
      name: 'Honey Butter Chicken',
      description: 'Buttery, glossy chicken with honey and soy. The pan sauce is the whole point.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Viral style', 'Sticky'],
      ingredients: ['chicken', 'honey', 'butter', 'soy-sauce', 'rice'],
      qty: { chicken: '12 oz', honey: '1 tbsp', butter: '2 tbsp', 'soy-sauce': '1 tbsp', rice: '1 cup' },
      steps: [
        'Cook the rice and pat the chicken dry.',
        'Melt the butter in a skillet over medium heat.',
        'Add the chicken and sear until browned and cooked through.',
        'Stir in honey and soy sauce until the sauce turns glossy.',
        'Spoon the chicken and sauce over rice.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'viral-miso-butter-ramen',
      name: 'Miso Butter Ramen',
      description: 'The ramen upgrade that went everywhere. Miso, butter, egg, and scallion.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Viral style', 'Comfort'],
      ingredients: ['ramen-noodles', 'miso', 'butter', 'egg', 'scallion'],
      qty: { 'ramen-noodles': '2 cakes', miso: '1 tbsp', butter: '1 tbsp', egg: '2', scallion: '2 tbsp' },
      steps: [
        'Boil the ramen noodles until just tender and keep a mug of the cooking water.',
        'Whisk miso with a splash of the hot noodle water.',
        'Stir the miso and butter into the pot until smooth.',
        'Fry the eggs separately until the whites are set.',
        'Divide into bowls and top with egg and sliced scallion.'
      ],
      ...PHOTOS.ramen
    },
    {
      id: 'viral-baked-feta-pasta',
      name: 'Baked Feta Tomato Pasta',
      description: 'The famous block of feta and tomatoes, turned into a glossy pasta sauce.',
      minutes: 30,
      difficulty: 'Easy',
      score: 4.9,
      cuisine: 'simple',
      tags: ['Viral style', 'Oven'],
      ingredients: ['macaroni', 'feta', 'tomato', 'butter', 'garlic', 'oil'],
      qty: { macaroni: '8 oz', feta: '6 oz', tomato: '2', butter: '2 tbsp', garlic: '3 cloves', oil: '1 tbsp' },
      steps: [
        'Heat the oven to 425°F / 220°C.',
        'Place the feta and halved tomatoes in a baking dish with oil.',
        'Roast until the tomatoes burst and the feta is soft.',
        'Boil the macaroni until just tender and reserve a cup of water.',
        'Mash the feta and tomatoes, add butter and garlic, then fold in the pasta with a splash of pasta water.'
      ],
      ...PHOTOS.curry
    },
    {
      id: 'viral-garlic-butter-noodles',
      name: 'Garlic Butter Parmesan Noodles',
      description: 'Rich, glossy noodles with garlic butter and parmesan. A fifteen minute craving.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Viral style', 'Comfort'],
      ingredients: ['noodles', 'butter', 'garlic', 'parmesan', 'soy-sauce'],
      qty: { noodles: '2 portions', butter: '2 tbsp', garlic: '3 cloves', parmesan: '2 tbsp', 'soy-sauce': '1 tsp' },
      steps: [
        'Boil the noodles until tender and reserve a splash of cooking water.',
        'Melt the butter in a wide pan over medium heat.',
        'Add minced garlic and cook until fragrant but not brown.',
        'Add the noodles, parmesan, soy sauce, and a splash of noodle water.',
        'Toss vigorously until the sauce coats every strand.'
      ],
      ...PHOTOS.noodles
    },
    {
      id: 'viral-spicy-salmon-rice',
      name: 'Spicy Salmon Rice Bowl',
      description: 'The viral salmon rice pattern. Warm rice, spicy mayo salmon, cucumber, and scallion.',
      minutes: 14,
      difficulty: 'Easy',
      score: 4.9,
      cuisine: 'simple',
      tags: ['Viral style', 'Spicy'],
      ingredients: ['salmon', 'rice', 'mayo', 'sriracha', 'cucumber', 'scallion'],
      qty: { salmon: '6 oz', rice: '1 cup', mayo: '2 tbsp', sriracha: '1 tbsp', cucumber: '1/2 cup', scallion: '1 tbsp' },
      steps: [
        'Cook the rice and keep it warm.',
        'Cook the salmon until flaky, then break it into small pieces.',
        'Mix mayo and sriracha in a bowl.',
        'Dice the cucumber and slice the scallion.',
        'Fold the salmon into the spicy mayo and spoon it over rice with the vegetables.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'viral-sushi-bake',
      name: 'Salmon Sushi Bake',
      description: 'All the sushi flavors baked into a scoopable rice tray. Rich, spicy, and shareable.',
      minutes: 25,
      difficulty: 'Medium',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Viral style', 'Oven'],
      ingredients: ['salmon', 'rice', 'mayo', 'sriracha', 'nori'],
      qty: { salmon: '8 oz', rice: '2 cups cooked', mayo: '3 tbsp', sriracha: '1 tbsp', nori: '2 sheets' },
      steps: [
        'Heat the oven to 400°F / 205°C.',
        'Spread the warm rice into a small baking dish.',
        'Mix chopped salmon with mayo and sriracha.',
        'Spread the salmon mixture over the rice and bake until bubbly and lightly browned.',
        'Crumble nori over the top before serving.'
      ],
      ...PHOTOS.bowl
    },
    {
      id: 'viral-spicy-tuna-rice',
      name: 'Spicy Tuna Rice Bowl',
      description: 'Tuna, mayo, sriracha, and rice. The cold bowl that takes five minutes.',
      minutes: 8,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Viral style', 'No cook'],
      ingredients: ['tuna', 'rice', 'mayo', 'sriracha', 'cucumber', 'scallion'],
      qty: { tuna: '6 oz', rice: '1 cup', mayo: '2 tbsp', sriracha: '1 tbsp', cucumber: '1/2 cup', scallion: '1 tbsp' },
      steps: [
        'Cook the rice, then let it cool slightly.',
        'Drain the tuna and flake it into a bowl.',
        'Mix tuna with mayo and sriracha.',
        'Dice the cucumber and slice the scallion.',
        'Spoon the spicy tuna over rice and finish with the vegetables.'
      ],
      ...PHOTOS.bowl
    },
    {
      id: 'viral-pink-sauce-chicken',
      name: 'Pink Sauce Chicken Rice',
      description: 'Mayo, sriracha, and honey become a creamy pink sauce for crispy chicken.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Viral style', 'Creamy'],
      ingredients: ['chicken', 'mayo', 'sriracha', 'honey', 'rice', 'oil'],
      qty: { chicken: '12 oz', mayo: '3 tbsp', sriracha: '1 tbsp', honey: '1 tsp', rice: '1 cup', oil: '1 tbsp' },
      steps: [
        'Cook the rice and cut the chicken into strips.',
        'Whisk mayo, sriracha, and honey into a pink sauce.',
        'Sear the chicken in oil until crisp and cooked through.',
        'Turn off the heat and fold the chicken through the sauce.',
        'Serve over rice with extra sauce.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'viral-cottage-cheese-pancakes',
      name: 'Cottage Cheese Pancakes',
      description: 'The high protein pancake trend. Cottage cheese, egg, and flour, cooked in a pan.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Viral style', 'Breakfast'],
      ingredients: ['cottage-cheese', 'egg', 'flour', 'oil', 'salt'],
      qty: { 'cottage-cheese': '1/2 cup', egg: '2', flour: '1/4 cup', oil: '1 tsp', salt: 'To taste' },
      steps: [
        'Whisk the cottage cheese, eggs, flour, and salt into a loose batter.',
        'Let the batter rest for 5 minutes so the flour hydrates.',
        'Warm a little oil in a nonstick pan over medium heat.',
        'Spoon in small circles and flip once they bubble on top.',
        'Cook until both sides are golden and the centers are set.'
      ],
      ...PHOTOS.bowl
    },
    {
      id: 'viral-parmesan-chicken',
      name: 'Parmesan Panko Chicken',
      description: 'Crisp chicken with parmesan in the coating. A viral style shortcut to a classic.',
      minutes: 22,
      difficulty: 'Medium',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Viral style', 'Crispy'],
      ingredients: ['chicken', 'parmesan', 'panko', 'egg', 'flour', 'oil'],
      qty: { chicken: '2 cutlets', parmesan: '2 tbsp', panko: '3/4 cup', egg: '1', flour: '1/4 cup', oil: 'For frying' },
      steps: [
        'Flatten the chicken cutlets and pat them dry.',
        'Mix panko and parmesan on a plate.',
        'Dredge the chicken in flour, then beaten egg, then the panko mixture.',
        'Fry in hot oil until deeply golden and cooked through.',
        'Drain on a rack so the coating stays crisp.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'viral-queso-taco-rice',
      name: 'Queso Taco Rice',
      description: 'Seasoned beef, rice, and warm queso. A viral style bowl with very little chopping.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Viral style', 'Cheesy'],
      ingredients: ['ground-beef', 'rice', 'queso', 'taco-seasoning', 'salsa'],
      qty: { 'ground-beef': '10 oz', rice: '1 cup', queso: '1/2 cup', 'taco-seasoning': '1 packet', salsa: '3 tbsp' },
      steps: [
        'Cook the rice and keep it warm.',
        'Brown the ground beef in a skillet, breaking it up as it cooks.',
        'Stir in taco seasoning and a splash of water.',
        'Warm the queso gently and spoon it over the beef.',
        'Serve over rice with salsa on the side.'
      ],
      ...PHOTOS.friedRice
    },
    {
      id: 'viral-pineapple-chicken-bowl',
      name: 'Pineapple Chicken Rice Bowl',
      description: 'Sweet pineapple, soy chicken, and rice. A bright bowl inspired by the endless reposts.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Viral style', 'Sweet savory'],
      ingredients: ['pineapple', 'chicken', 'rice', 'soy-sauce', 'garlic'],
      qty: { pineapple: '1 cup', chicken: '12 oz', rice: '1 cup', 'soy-sauce': '2 tbsp', garlic: '2 cloves' },
      steps: [
        'Cook the rice and chop the pineapple.',
        'Cut the chicken into cubes and mince the garlic.',
        'Sear the chicken until browned and cooked through.',
        'Add pineapple, garlic, and soy sauce, then toss until glossy.',
        'Serve over rice with the pan juices.'
      ],
      ...PHOTOS.teriyaki
    },
    {
      id: 'viral-coconut-lime-noodles',
      name: 'Coconut Lime Shrimp Noodles',
      description: 'Coconut milk, lime, shrimp, and rice noodles. Bright, creamy, and very repeatable.',
      minutes: 16,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Viral style', 'Bright'],
      ingredients: ['rice-noodles', 'coconut-milk', 'lime', 'shrimp', 'cilantro'],
      qty: { 'rice-noodles': '2 portions', 'coconut-milk': '1/2 cup', lime: '1', shrimp: '8 oz', cilantro: '1 tbsp' },
      steps: [
        'Soak the rice noodles until pliable, then boil until tender.',
        'Sear the shrimp until pink and set them aside.',
        'Pour coconut milk and lime juice into the pan.',
        'Simmer until slightly thick, then return the shrimp.',
        'Add the noodles and toss, then finish with chopped cilantro.'
      ],
      ...PHOTOS.noodles
    },
    {
      id: 'viral-garlic-parmesan-rice',
      name: 'Garlic Parmesan Rice',
      description: 'Rice with garlic butter and parmesan. The side dish people keep screenshotting.',
      minutes: 14,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Viral style', 'Side'],
      ingredients: ['rice', 'parmesan', 'garlic', 'butter'],
      qty: { rice: '1 cup', parmesan: '2 tbsp', garlic: '2 cloves', butter: '1 tbsp' },
      steps: [
        'Cook the rice and keep it hot.',
        'Melt the butter in a pan and add minced garlic.',
        'Cook the garlic for 30 seconds until fragrant.',
        'Add the rice and parmesan, then toss until hot.',
        'Serve immediately while the cheese is soft.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'viral-butter-soy-eggs',
      name: 'Butter Soy Eggs',
      description: 'Eggs fried in butter with a soy glaze, piled on rice. A tiny bowl with a big reputation.',
      minutes: 10,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Viral style', 'Fast'],
      ingredients: ['egg', 'butter', 'soy-sauce', 'rice'],
      qty: { egg: '3', butter: '1 tbsp', 'soy-sauce': '1 tbsp', rice: '1 cup' },
      steps: [
        'Cook the rice and keep it warm.',
        'Melt the butter in a skillet over medium heat.',
        'Crack in the eggs and fry until the whites are set.',
        'Add soy sauce to the pan and spoon it over the eggs.',
        'Slide the eggs onto the rice with all the pan sauce.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'viral-crispy-tofu-bowl',
      name: 'Crispy Tofu Spicy Mayo Bowl',
      description: 'Panko tofu, rice, and spicy mayo. The crunchy bowl that keeps showing up everywhere.',
      minutes: 22,
      difficulty: 'Medium',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Viral style', 'Vegetarian'],
      ingredients: ['tofu', 'panko', 'rice', 'mayo', 'sriracha', 'soy-sauce'],
      qty: { tofu: '10 oz', panko: '3/4 cup', rice: '1 cup', mayo: '2 tbsp', sriracha: '1 tbsp', 'soy-sauce': '1 tsp' },
      steps: [
        'Cook the rice and press the tofu well.',
        'Cube the tofu and toss it with soy sauce.',
        'Coat the tofu in panko and pan fry until crisp on all sides.',
        'Mix mayo and sriracha into spicy mayo.',
        'Serve the tofu over rice with the spicy mayo drizzled on top.'
      ],
      ...PHOTOS.bowl
    },
    {
      id: 'viral-sesame-chicken-cucumber',
      name: 'Sesame Chicken Cucumber Bowl',
      description: 'Chicken, cucumber, and sesame soy dressing. Cold, crisp, and very snackable.',
      minutes: 14,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Viral style', 'Fresh'],
      ingredients: ['chicken', 'cucumber', 'sesame-oil', 'soy-sauce', 'sesame-seeds'],
      qty: { chicken: '10 oz', cucumber: '1', 'sesame-oil': '1 tbsp', 'soy-sauce': '1 tbsp', 'sesame-seeds': '1 tsp' },
      steps: [
        'Cook and slice the chicken, then let it cool slightly.',
        'Slice the cucumber thin.',
        'Whisk sesame oil and soy sauce together.',
        'Toss the chicken and cucumber with the dressing.',
        'Finish with sesame seeds before serving.'
      ],
      ...PHOTOS.bowl
    },
    {
      id: 'viral-noodle-egg-cake',
      name: 'Noodle Egg Cake',
      description: 'Ramen noodles bound with egg and scallion, pan fried into a crisp cake.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Viral style', 'Crispy'],
      ingredients: ['ramen-noodles', 'egg', 'scallion', 'oil'],
      qty: { 'ramen-noodles': '2 cakes', egg: '2', scallion: '2 tbsp', oil: '1 tbsp' },
      steps: [
        'Boil the ramen noodles until just tender, then drain well.',
        'Beat the eggs and mix in the sliced scallion.',
        'Fold the noodles into the egg mixture.',
        'Press into a hot oiled pan and flatten into a cake.',
        'Fry until crisp, flip once, and cut into wedges.'
      ],
      ...PHOTOS.noodles
    },
    {
      id: 'viral-honey-shrimp-rice',
      name: 'Honey Garlic Shrimp Rice',
      description: 'Shrimp with honey, garlic, and soy over rice. Sweet, savory, and extremely fast.',
      minutes: 14,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Viral style', 'Fast'],
      ingredients: ['shrimp', 'rice', 'honey', 'soy-sauce', 'garlic'],
      qty: { shrimp: '10 oz', rice: '1 cup', honey: '1 tbsp', 'soy-sauce': '1 tbsp', garlic: '2 cloves' },
      steps: [
        'Cook the rice and keep it warm.',
        'Peel the shrimp and mince the garlic.',
        'Whisk honey and soy sauce together.',
        'Sear the shrimp until pink, then add garlic for 30 seconds.',
        'Pour in the sauce and toss until the shrimp is glossy, then serve over rice.'
      ],
      ...PHOTOS.friedRice
    },
    {
      id: 'quick-chicken-rice-congee',
      name: 'Chicken Rice Congee',
      description: 'Chicken, rice, garlic, and water become a soft, savory porridge. Gentle and filling.',
      minutes: 30,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'One pot'],
      ingredients: ['chicken', 'rice', 'garlic', 'salt', 'oil'],
      qty: { chicken: '8 oz', rice: '1/2 cup', garlic: '2 cloves', salt: 'To taste', oil: '1 tsp' },
      steps: [
        'Rinse the rice and slice the chicken thin.',
        'Warm the oil and garlic in a pot for 30 seconds.',
        'Add rice and water, then simmer until the grains burst.',
        'Add the chicken and simmer until cooked through.',
        'Season with salt and serve in warm bowls.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-chicken-rice-soup',
      name: 'Chicken Rice Soup',
      description: 'A clean soup from chicken, rice, onion, and garlic. No stock needed.',
      minutes: 25,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Brothy'],
      ingredients: ['chicken', 'rice', 'onion', 'garlic', 'salt', 'oil'],
      qty: { chicken: '10 oz', rice: '1/2 cup', onion: '1/2', garlic: '2 cloves', salt: 'To taste', oil: '1 tsp' },
      steps: [
        'Dice the onion, mince the garlic, and slice the chicken.',
        'Warm the oil in a pot and soften onion and garlic.',
        'Add water, rice, and chicken.',
        'Simmer until the rice is tender and the chicken is cooked.',
        'Salt the broth and serve hot.'
      ],
      ...PHOTOS.ramen
    },
    {
      id: 'quick-onion-chicken-rice',
      name: 'Onion Chicken Rice',
      description: 'Onion, chicken, and rice. Sweet onion does most of the seasoning work.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Three ingredients'],
      ingredients: ['chicken', 'rice', 'onion', 'salt', 'oil'],
      qty: { chicken: '10 oz', rice: '1 cup', onion: '1', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Cook the rice and slice the onion thin.',
        'Season and sear the chicken in oil, then set it aside.',
        'Cook the onion in the same pan until soft and golden.',
        'Return the chicken and toss once.',
        'Serve everything over the rice.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-garlic-chicken-rice-bowl',
      name: 'Garlic Chicken Rice Bowl',
      description: 'Garlic and chicken over rice. The plain bowl that quietly solves dinner.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Bowl'],
      ingredients: ['chicken', 'rice', 'garlic', 'salt', 'oil'],
      qty: { chicken: '10 oz', rice: '1 cup', garlic: '3 cloves', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Cook the rice and mince the garlic.',
        'Season the chicken with salt.',
        'Sear the chicken in oil until browned and done.',
        'Add garlic to the pan for 30 seconds.',
        'Slice the chicken and serve over rice with pan juices.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-chicken-rice-skillet',
      name: 'Chicken Rice Skillet',
      description: 'One pan, chicken and rice together. The onion melts into the grains.',
      minutes: 25,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'One pan'],
      ingredients: ['chicken', 'rice', 'onion', 'salt', 'oil'],
      qty: { chicken: '12 oz', rice: '1 cup', onion: '1', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Dice the onion and cut the chicken into pieces.',
        'Brown the chicken in oil, then set it aside.',
        'Soften the onion in the same pan.',
        'Add rice and water, then simmer covered until tender.',
        'Return the chicken and season with salt.'
      ],
      ...PHOTOS.friedRice
    },
    {
      id: 'quick-garlic-onion-chicken',
      name: 'Garlic Onion Chicken',
      description: 'Chicken with garlic and onion, no rice required. Good with whatever is on the side.',
      minutes: 16,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'One pan'],
      ingredients: ['chicken', 'onion', 'garlic', 'salt', 'oil'],
      qty: { chicken: '12 oz', onion: '1', garlic: '3 cloves', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Slice the onion and mince the garlic.',
        'Season the chicken with salt and sear until browned.',
        'Add onion to the pan and cook until soft.',
        'Add garlic for 30 seconds.',
        'Toss once and serve hot.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-chicken-rice-stew',
      name: 'Chicken Rice Stew',
      description: 'Soft rice, chicken, onion, and garlic in a loose stew. Simple food, done well.',
      minutes: 28,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'One pot'],
      ingredients: ['chicken', 'rice', 'onion', 'garlic', 'salt', 'oil'],
      qty: { chicken: '12 oz', rice: '1/2 cup', onion: '1', garlic: '2 cloves', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Dice the onion, mince the garlic, and cube the chicken.',
        'Soften onion and garlic in oil.',
        'Add chicken, rice, and water to the pot.',
        'Simmer until the rice is very tender.',
        'Season with salt and serve in bowls.'
      ],
      ...PHOTOS.ramen
    },
    {
      id: 'quick-steamed-chicken-rice',
      name: 'Steamed Chicken Rice',
      description: 'Chicken steamed over rice with garlic. Tender, clean, and low effort.',
      minutes: 28,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'One pot'],
      ingredients: ['chicken', 'rice', 'garlic', 'salt', 'oil'],
      qty: { chicken: '2 thighs', rice: '1 cup', garlic: '2 cloves', salt: 'To taste', oil: '1 tsp' },
      steps: [
        'Rinse the rice and salt the chicken.',
        'Place rice, water, oil, and smashed garlic in a pot.',
        'Set the chicken on top of the rice.',
        'Cover and simmer until the rice and chicken are done.',
        'Slice the chicken and serve over the rice.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-chicken-rice-pilaf',
      name: 'Chicken Rice Pilaf',
      description: 'Onion and garlic toasted with rice, then chicken simmered on top.',
      minutes: 25,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'One pot'],
      ingredients: ['chicken', 'rice', 'onion', 'garlic', 'salt', 'oil'],
      qty: { chicken: '12 oz', rice: '1 cup', onion: '1/2', garlic: '2 cloves', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Dice the onion and mince the garlic.',
        'Fry the rice in oil with onion and garlic for 2 minutes.',
        'Add water and nestle the chicken on top.',
        'Cover and simmer until the rice is tender.',
        'Fluff the rice and slice the chicken.'
      ],
      ...PHOTOS.friedRice
    },
    {
      id: 'quick-chicken-pan-juice-rice',
      name: 'Chicken Pan Juice Rice',
      description: 'Browned chicken and onion, with the pan juices spooned over plain rice.',
      minutes: 18,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Bowl'],
      ingredients: ['chicken', 'rice', 'onion', 'salt', 'oil'],
      qty: { chicken: '12 oz', rice: '1 cup', onion: '1/2', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Cook the rice and slice the onion.',
        'Sear the chicken in oil until browned and done.',
        'Add onion to the pan and soften it.',
        'Add a splash of water to lift the browned bits.',
        'Spoon the chicken and pan juices over rice.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-crispy-chicken-rice-cake',
      name: 'Crispy Chicken Rice Cake',
      description: 'Press cooked rice and chicken into a pan until the bottom turns crisp.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Crispy'],
      ingredients: ['chicken', 'rice', 'garlic', 'salt', 'oil'],
      qty: { chicken: '8 oz cooked', rice: '2 cups cooked', garlic: '2 cloves', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Shred the cooked chicken and mince the garlic.',
        'Mix the chicken, rice, garlic, and salt.',
        'Press the mixture into a hot oiled pan.',
        'Fry until the bottom is crisp and golden.',
        'Flip once, then cut into wedges.'
      ],
      ...PHOTOS.friedRice
    },
    {
      id: 'quick-onion-garlic-rice',
      name: 'Onion Garlic Rice',
      description: 'Rice with onion and garlic. The most reliable side dish from the basics.',
      minutes: 14,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Side'],
      ingredients: ['rice', 'onion', 'garlic', 'salt', 'oil'],
      qty: { rice: '1 cup', onion: '1/2', garlic: '2 cloves', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Cook the rice and keep it warm.',
        'Dice the onion and mince the garlic.',
        'Soften onion in oil, then add garlic for 30 seconds.',
        'Fold in the rice and toss until hot.',
        'Season with salt and serve.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-chicken-onion-stirfry',
      name: 'Chicken Onion Stir Fry',
      description: 'Chicken and onion in a hot pan. Eat it with rice or on its own.',
      minutes: 14,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'One pan'],
      ingredients: ['chicken', 'onion', 'salt', 'oil'],
      qty: { chicken: '12 oz', onion: '1', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Slice the chicken thin and the onion into half moons.',
        'Sear the chicken in hot oil until browned.',
        'Add the onion and stir constantly.',
        'Cook until the onion softens and the chicken is done.',
        'Season with salt and serve.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-one-pot-chicken-rice',
      name: 'One Pot Chicken Rice',
      description: 'Everything goes in one pot. Chicken, rice, onion, and garlic come out together.',
      minutes: 28,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Simple', 'One pot'],
      ingredients: ['chicken', 'rice', 'onion', 'garlic', 'salt', 'oil'],
      qty: { chicken: '12 oz', rice: '1 cup', onion: '1/2', garlic: '2 cloves', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Dice the onion and mince the garlic.',
        'Warm the oil and soften onion and garlic.',
        'Add rice, water, and the chicken.',
        'Cover and simmer until the rice is tender and chicken is done.',
        'Season with salt and fluff before serving.'
      ],
      ...PHOTOS.rice
    },
    {
      id: 'quick-chicken-garlic-broth',
      name: 'Chicken Garlic Broth',
      description: 'Chicken and garlic simmered into a clean broth. Salt makes it complete.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Brothy'],
      ingredients: ['chicken', 'garlic', 'salt', 'oil'],
      qty: { chicken: '10 oz', garlic: '4 cloves', salt: 'To taste', oil: '1 tsp' },
      steps: [
        'Slice the chicken and lightly crush the garlic.',
        'Warm the oil in a pot and add garlic.',
        'Add water and the chicken.',
        'Simmer until the chicken is cooked and the broth smells rich.',
        'Salt the broth and serve as is.'
      ],
      ...PHOTOS.ramen
    },
    {
      id: 'quick-chicken-rice-hash',
      name: 'Chicken Rice Hash',
      description: 'Cooked chicken and rice fried with onion until the edges get crisp.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Crispy'],
      ingredients: ['chicken', 'rice', 'onion', 'salt', 'oil'],
      qty: { chicken: '8 oz cooked', rice: '2 cups cooked', onion: '1/2', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Shred the cooked chicken and dice the onion.',
        'Cook the onion in oil until soft.',
        'Add rice and press it into the pan.',
        'Fold in the chicken and cook until hot and crisp.',
        'Season with salt and serve.'
      ],
      ...PHOTOS.friedRice
    },
    {
      id: 'quick-honey-oyster-chicken-bites',
      name: 'Honey Oyster Chicken Bites',
      description: 'No rice, no extras. Chicken, honey, oyster sauce, and garlic turn sticky in one pan.',
      minutes: 14,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Simple', 'Sticky'],
      ingredients: ['chicken', 'honey', 'oyster-sauce', 'garlic', 'oil'],
      qty: { chicken: '12 oz', honey: '1 tbsp', 'oyster-sauce': '1 tbsp', garlic: '2 cloves', oil: '1 tbsp' },
      steps: [
        'Cut the chicken into bite-size pieces and mince the garlic.',
        'Whisk honey and oyster sauce together.',
        'Sear the chicken in oil until browned and cooked through.',
        'Add garlic for 30 seconds, then pour in the sauce.',
        'Toss until the bites are glossy and sticky.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-sticky-garlic-chicken',
      name: 'Sticky Garlic Chicken',
      description: 'Honey, soy sauce, and garlic make a fast glaze for pan chicken.',
      minutes: 16,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Simple', 'Glazed'],
      ingredients: ['chicken', 'honey', 'soy-sauce', 'garlic', 'oil'],
      qty: { chicken: '12 oz', honey: '1 tbsp', 'soy-sauce': '1 tbsp', garlic: '3 cloves', oil: '1 tbsp' },
      steps: [
        'Slice the chicken and mince the garlic fine.',
        'Mix honey and soy sauce in a small bowl.',
        'Sear the chicken in oil until golden and done.',
        'Add garlic and the sauce to the pan.',
        'Toss until the glaze bubbles and coats everything.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-oyster-soy-chicken',
      name: 'Oyster Soy Chicken',
      description: 'Two sauces and garlic turn plain chicken into a real dinner.',
      minutes: 15,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Savory'],
      ingredients: ['chicken', 'oyster-sauce', 'soy-sauce', 'garlic', 'oil'],
      qty: { chicken: '12 oz', 'oyster-sauce': '1 tbsp', 'soy-sauce': '1 tbsp', garlic: '2 cloves', oil: '1 tbsp' },
      steps: [
        'Cut the chicken into strips and mince the garlic.',
        'Whisk oyster sauce and soy sauce together.',
        'Sear the chicken in hot oil until browned.',
        'Add garlic for 30 seconds.',
        'Pour in the sauces and toss until coated.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-honey-oyster-glaze',
      name: 'Honey Oyster Glazed Chicken',
      description: 'Sweet and salty glaze with no extra vegetables or sides required.',
      minutes: 16,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Glazed'],
      ingredients: ['chicken', 'honey', 'oyster-sauce', 'soy-sauce', 'oil'],
      qty: { chicken: '12 oz', honey: '1 tbsp', 'oyster-sauce': '1 tbsp', 'soy-sauce': '1 tsp', oil: '1 tbsp' },
      steps: [
        'Pat the chicken dry and cut it into pieces.',
        'Whisk honey, oyster sauce, and soy sauce.',
        'Sear the chicken in oil until browned and cooked through.',
        'Pour the glaze into the pan.',
        'Bubble until the chicken turns glossy.'
      ],
      ...PHOTOS.teriyaki
    },
    {
      id: 'quick-garlic-honey-chicken-pan',
      name: 'Garlic Honey Chicken Pan',
      description: 'Honey and garlic are enough when the chicken gets a hard sear first.',
      minutes: 14,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Fast'],
      ingredients: ['chicken', 'honey', 'garlic', 'oil'],
      qty: { chicken: '12 oz', honey: '1 tbsp', garlic: '3 cloves', oil: '1 tbsp' },
      steps: [
        'Season and slice the chicken.',
        'Mince the garlic.',
        'Sear the chicken in oil until browned and done.',
        'Add garlic for 30 seconds, then drizzle in honey.',
        'Toss until the pan sauce turns glossy.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-oyster-garlic-skillet',
      name: 'Oyster Garlic Chicken Skillet',
      description: 'Oyster sauce and garlic only. Deep savory flavor from a very short list.',
      minutes: 14,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'One pan'],
      ingredients: ['chicken', 'oyster-sauce', 'garlic', 'oil'],
      qty: { chicken: '12 oz', 'oyster-sauce': '2 tbsp', garlic: '3 cloves', oil: '1 tbsp' },
      steps: [
        'Cut the chicken into strips and mince the garlic.',
        'Sear the chicken in oil until browned.',
        'Add garlic and cook for 30 seconds.',
        'Pour in oyster sauce and toss well.',
        'Cook until the chicken is glazed and done through.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-soy-honey-chicken-strips',
      name: 'Soy Honey Chicken Strips',
      description: 'Strips of chicken with a quick soy honey pan sauce. No marinade needed.',
      minutes: 14,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Fast'],
      ingredients: ['chicken', 'soy-sauce', 'honey', 'oil'],
      qty: { chicken: '12 oz', 'soy-sauce': '1 tbsp', honey: '1 tbsp', oil: '1 tbsp' },
      steps: [
        'Slice the chicken into thin strips.',
        'Mix soy sauce and honey.',
        'Sear the chicken in oil until browned and cooked.',
        'Pour in the sauce and let it bubble.',
        'Toss until the strips are evenly coated.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-sticky-chicken-tray',
      name: 'Sticky Chicken Tray',
      description: 'All three sauces with garlic, baked until the edges caramelize.',
      minutes: 25,
      difficulty: 'Easy',
      score: 4.8,
      cuisine: 'simple',
      tags: ['Simple', 'Oven'],
      ingredients: ['chicken', 'soy-sauce', 'honey', 'oyster-sauce', 'garlic', 'oil'],
      qty: { chicken: '1 lb thighs', 'soy-sauce': '1 tbsp', honey: '1 tbsp', 'oyster-sauce': '1 tbsp', garlic: '3 cloves', oil: '1 tbsp' },
      steps: [
        'Heat the oven to 425°F / 220°C.',
        'Mix soy sauce, honey, oyster sauce, garlic, and oil.',
        'Coat the chicken in the sauce and place it on a tray.',
        'Bake until browned and cooked through.',
        'Spoon the pan sauce over the chicken before serving.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-simple-roast-chicken',
      name: 'Simple Roast Chicken',
      description: 'Chicken, salt, and oil in a hot oven. The most basic good dinner there is.',
      minutes: 35,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Oven'],
      ingredients: ['chicken', 'salt', 'oil'],
      qty: { chicken: '4 thighs or 2 breasts', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Heat the oven to 425°F / 220°C.',
        'Pat the chicken dry and salt it well.',
        'Rub with oil and place on a tray.',
        'Roast until the skin is browned and the inside is done.',
        'Rest for 5 minutes before serving.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-chicken-cutlets',
      name: 'Pan Chicken Cutlets',
      description: 'Thin chicken, salt, and a hot pan. Crisp edges in a few minutes.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Fast'],
      ingredients: ['chicken', 'salt', 'oil'],
      qty: { chicken: '2 cutlets', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Pound the chicken cutlets to an even thickness.',
        'Salt both sides and pat them dry.',
        'Heat the oil until it shimmers.',
        'Fry the cutlets until browned on both sides and done.',
        'Rest briefly before slicing.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-shredded-chicken',
      name: 'Shredded Chicken',
      description: 'A plain batch of cooked chicken ready for rice, noodles, or sandwiches.',
      minutes: 20,
      difficulty: 'Easy',
      score: 4.5,
      cuisine: 'simple',
      tags: ['Simple', 'Meal prep'],
      ingredients: ['chicken', 'salt', 'oil'],
      qty: { chicken: '1 lb', salt: 'To taste', oil: '1 tsp' },
      steps: [
        'Place the chicken in a pot with water, salt, and oil.',
        'Simmer until the chicken is cooked through.',
        'Lift the chicken out and let it cool slightly.',
        'Pull the meat apart with two forks.',
        'Use it immediately or save it for another meal.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-chicken-broth',
      name: 'Plain Chicken Broth',
      description: 'Chicken, water, and salt. The base that makes everything else taste better.',
      minutes: 30,
      difficulty: 'Easy',
      score: 4.5,
      cuisine: 'simple',
      tags: ['Simple', 'One pot'],
      ingredients: ['chicken', 'salt', 'oil'],
      qty: { chicken: '1 lb', salt: 'To taste', oil: '1 tsp' },
      steps: [
        'Add the chicken to a pot with water and oil.',
        'Bring it to a gentle simmer.',
        'Skim the surface if needed.',
        'Simmer until the chicken is tender and the broth tastes full.',
        'Salt the broth and strain if you want it clear.'
      ],
      ...PHOTOS.ramen
    },
    {
      id: 'quick-salt-baked-chicken',
      name: 'Salt Baked Chicken',
      description: 'A dry salt rub and high heat give the chicken crisp skin and juicy meat.',
      minutes: 35,
      difficulty: 'Easy',
      score: 4.7,
      cuisine: 'simple',
      tags: ['Simple', 'Oven'],
      ingredients: ['chicken', 'salt', 'oil'],
      qty: { chicken: '4 thighs', salt: 'To taste', oil: '1 tbsp' },
      steps: [
        'Heat the oven to 425°F / 220°C.',
        'Rub the chicken with oil and a generous salt coating.',
        'Place the pieces on a rack over a tray.',
        'Bake until the skin is crisp and the meat is done.',
        'Rest for 5 minutes before eating.'
      ],
      ...PHOTOS.chicken
    },
    {
      id: 'quick-crispy-chicken-slices',
      name: 'Crispy Chicken Slices',
      description: 'Thin chicken slices fried until the edges are lacy and crisp. Salt is enough.',
      minutes: 12,
      difficulty: 'Easy',
      score: 4.6,
      cuisine: 'simple',
      tags: ['Simple', 'Crispy'],
      ingredients: ['chicken', 'salt', 'oil'],
      qty: { chicken: '12 oz', salt: 'To taste', oil: 'For shallow frying' },
      steps: [
        'Slice the chicken very thin against the grain.',
        'Salt the slices and pat them dry.',
        'Heat a shallow layer of oil until it shimmers.',
        'Fry the slices in batches until crisp and browned.',
        'Drain briefly and serve hot.'
      ],
      ...PHOTOS.chicken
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
    cuisineSelect: document.getElementById('cuisineSelect'),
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
    cuisine: 'all',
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
      if (PANTRY_FREEBIES.has(id) || state.selected.has(id)) have.push(id);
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
    const allItems = RECIPES.map(recipe => ({ recipe, status: statusFor(recipe) }));
    const byKitchen = state.cuisine === 'all'
      ? allItems
      : allItems.filter(item => (item.recipe.cuisine || 'japanese') === state.cuisine);
    const visible = state.readyOnly ? byKitchen.filter(item => item.status.ready) : byKitchen;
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
          <div class="card-kicker"><span>${recipe.minutes} min</span><span>${recipe.difficulty}</span><span>${recipe.cuisine ? recipe.cuisine.charAt(0).toUpperCase() + recipe.cuisine.slice(1) : 'Japanese'}</span></div>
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
    const kitchenItems = state.cuisine === 'all'
      ? allItems
      : allItems.filter(item => (item.recipe.cuisine || 'japanese') === state.cuisine);
    const readyTotal = kitchenItems.filter(item => item.status.ready).length;
    const kitchenLabel = state.cuisine === 'all' ? 'recipes' : `${state.cuisine} recipes`;

    el.readyCount.textContent = String(readyTotal);
    el.emptyState.hidden = items.length > 0;
    el.recipeGrid.innerHTML = items.map(cardHTML).join('');

    if (!state.selected.size) {
      el.resultSummary.textContent = `These are the house favorites. Add a few ingredients to see personalized matches across ${kitchenLabel}.`;
    } else if (readyTotal > 0) {
      el.resultSummary.textContent = `${readyTotal} of ${kitchenItems.length} ${kitchenLabel} are ready now. The rest show the smallest gaps first.`;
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

  const PREP_GUIDE = {
    chicken: 'Pat the chicken dry, trim excess fat, and cut into even pieces.',
    salmon: 'Pat the salmon dry and season both sides.',
    tuna: 'Pat the tuna dry and slice against the grain.',
    shrimp: 'Peel and devein the shrimp, then pat dry.',
    beef: 'Slice the beef thin against the grain and pat dry.',
    tofu: 'Press the tofu 10 minutes, then cut into cubes.',
    egg: 'Crack the eggs into a bowl and beat until smooth.',
    bacon: 'Slice the bacon into short strips.',
    spam: 'Cut the Spam into thick slices or cubes.',
    ham: 'Dice the ham into small pieces.',
    sausage: 'Slice the sausage into coins.',
    'ground-beef': 'Break the ground beef into a bowl and loosen it with a fork.',
    rice: 'Rinse the rice until the water runs clear, then drain well.',
    noodles: 'Separate the noodles into portions and loosen them.',
    'ramen-noodles': 'Break the noodle cakes apart into a bowl.',
    'rice-noodles': 'Soak the rice noodles in warm water until pliable.',
    macaroni: 'Measure the macaroni and set a pot of water to boil.',
    bread: 'Slice the bread and toast it only if you want it crisp.',
    'burger-buns': 'Split the buns and toast the cut sides lightly.',
    tortillas: 'Warm the tortillas in a dry pan for 30 seconds.',
    panko: 'Spread the panko on a shallow plate.',
    flour: 'Measure the flour into a shallow bowl.',
    onion: 'Peel the onion, halve it, and dice it fine.',
    garlic: 'Peel the garlic and mince it fine.',
    ginger: 'Peel the ginger and grate it fine.',
    scallion: 'Trim the scallion and slice it thin.',
    mushroom: 'Wipe the mushrooms clean and slice them.',
    carrot: 'Peel the carrot and cut it into small dice.',
    broccoli: 'Cut the broccoli into small, even florets.',
    cabbage: 'Core the cabbage and shred it fine.',
    'napa-cabbage': 'Separate the leaves and chop them into ribbons.',
    'bok-choy': 'Separate the leaves and slice the stalks thin.',
    lettuce: 'Wash the lettuce and pat the leaves completely dry.',
    cucumber: 'Wash the cucumber and slice or julienne it.',
    tomato: 'Core the tomato and chop it into small pieces.',
    potato: 'Peel the potato and cut it into even chunks.',
    corn: 'Drain the corn if canned, or cut the kernels off the cob.',
    pineapple: 'Drain the pineapple and cut it into small chunks.',
    eggplant: 'Trim the eggplant and cut it into even pieces.',
    avocado: 'Pit the avocado and slice or dice the flesh.',
    lemon: 'Roll the lemon on the counter, then halve and juice it.',
    lime: 'Roll the lime on the counter, then halve and juice it.',
    edamame: 'Warm the edamame if frozen and drain it well.',
    peas: 'Thaw the peas in a colander if frozen.',
    kimchi: 'Drain the kimchi lightly and chop it small.',
    parsley: 'Wash the parsley, dry it well, and chop it.',
    cilantro: 'Wash the cilantro, dry it well, and chop it.',
    'bean-sprouts': 'Rinse the bean sprouts and drain them well.',
    'bell-pepper': 'Seed the bell pepper and cut it into thin strips.',
    'snow-peas': 'Trim the snow peas and remove the strings.',
    'green-beans': 'Trim the green beans and cut them into short lengths.',
    queso: 'Warm the cheese sauce gently and stir before using.',
    feta: 'Keep the feta cold and break it into rough chunks.',
    'cottage-cheese': 'Drain the cottage cheese briefly if it looks watery.',
    parmesan: 'Grate the parmesan fine so it melts evenly.'
  };

  function detailedStep(step, recipe) {
    if (/\d/.test(step)) return step;
    const text = step.toLowerCase();
    let hint = '';
    if (text.includes('cook the rice')) hint = 'Rinse first, then simmer covered 12 minutes and rest 5 minutes off heat.';
    else if (text.includes('noodles')) hint = 'Boil 8 to 10 minutes, then drain and reserve a splash of cooking water.';
    else if (text.includes('chicken') && (text.includes('sear') || text.includes('brown') || text.includes('cook'))) hint = 'Cook over medium-high heat 4 to 5 minutes per side, until the thickest part reaches 165°F / 74°C.';
    else if (text.includes('salmon')) hint = 'Cook skin side down over medium-high heat 4 minutes, then 2 to 3 minutes, until flaky and 145°F / 63°C.';
    else if (text.includes('shrimp')) hint = 'Cook over high heat 1 to 2 minutes per side, until pink, opaque, and firm.';
    else if (text.includes('beef')) hint = 'Sear over high heat 2 to 3 minutes per side until deeply browned.';
    else if (text.includes('scramble')) hint = 'Cook over low heat, stirring constantly 2 to 3 minutes, and stop while still glossy.';
    else if (text.includes('egg') && (text.includes('fry') || text.includes('fried'))) hint = 'Fry over medium heat 2 to 3 minutes, until the white is set.';
    else if (text.includes('bake') || text.includes('roast')) hint = 'Use 425°F / 220°C and cook until tender and browned, about 25 to 30 minutes.';
    else if (text.includes('simmer')) hint = 'Keep it at a gentle bubble, not a hard boil, for 8 to 12 minutes.';
    else if (text.includes('steam')) hint = 'Cover with a splash of water for 3 to 4 minutes, until bright green.';
    else if (text.includes('whisk')) hint = 'Whisk for 30 seconds until smooth.';
    else if (text.includes('toss')) hint = 'Toss over medium heat 1 to 2 minutes until coated and hot.';
    else if (text.includes('soften') || text.includes('onion')) hint = 'Cook over medium heat 4 to 5 minutes, until soft and translucent.';
    if (!hint) return step;
    return `${step} ${hint}`;
  }

  function prepLinesFor(recipe) {
    return recipe.ingredients
      .filter(id => !PANTRY_FREEBIES.has(id))
      .map(id => {
        const known = PREP_GUIDE[id];
        const name = ingredientById.get(id)?.name.toLowerCase() || id;
        return `<li>${known || `Measure the ${name} and keep it ready.`}</li>`;
      })
      .join('');
  }

  function renderDialog(recipe) {
    const status = statusFor(recipe);
    const factor = state.servings / 2;
    const haveLines = status.have.map(id => `<li><span>${ingredientLine(id, factor)}</span><span>have</span></li>`).join('');
    const missingLines = status.missing.map(id => `<li><span>${ingredientLine(id, factor)}</span><span>need</span></li>`).join('');
    const stepLines = recipe.steps.map((step, index) => {
      const key = `${recipe.id}:${index}`;
      const done = state.completed.has(key);
      return `<li data-step="${index}" class="${done ? 'done' : ''}"><span class="step-num">${done ? '✓' : String(index + 1).padStart(2, '0')}</span><span class="step-text">${detailedStep(step, recipe)}</span></li>`;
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

        <div class="prep-guide">
          <h3>Prep first</h3>
          <ul>${prepLinesFor(recipe)}</ul>
          <p>Doneness cues: chicken 165°F / 74°C, salmon 145°F / 63°C, beef 130°F / 54°C for medium rare, shrimp opaque and firm, eggs set to your liking.</p>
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
    document.getElementById('focusText').textContent = detailedStep(recipe.steps[state.focusIndex], recipe);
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
    const seen = new Set();
    const uniquePhotos = RECIPES.filter(recipe => {
      if (seen.has(recipe.image)) return false;
      seen.add(recipe.image);
      return true;
    });
    el.creditsList.innerHTML = uniquePhotos.map(recipe => `
      <div><b>${recipe.credit.title}</b><br>By ${recipe.credit.artist}, ${recipe.credit.license}. <a href="${recipe.credit.url}" target="_blank" rel="noopener noreferrer">View source</a></div>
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

  el.cuisineSelect.addEventListener('change', event => {
    state.cuisine = event.target.value;
    renderResults();
  });

  el.readyOnly.addEventListener('change', event => {
    state.readyOnly = event.target.checked;
    renderResults();
  });

  el.resetFilterBtn.addEventListener('click', () => {
    state.readyOnly = false;
    state.cuisine = 'all';
    el.readyOnly.checked = false;
    el.cuisineSelect.value = 'all';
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

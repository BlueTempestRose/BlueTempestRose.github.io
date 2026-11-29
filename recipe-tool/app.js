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
    },
    sushi: {
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_%282839860268%29.jpg/960px-Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_%282839860268%29.jpg',
      alt: 'Spicy tuna sushi rolls on a plate',
      credit: { title: 'Chilli Mussels and Spicy Tuna Sushi Rolls - Diane Sushi special', artist: 'Alpha', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:Chilli_Mussels_and_Spicy_Tuna_Sushi_Rolls_-_Diane_Sushi_special_(2839860268).jpg' }
    },
    chickenRice: {
      image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Chicken_Leg_Rice_with_Fried_Egg_%26_Tomato_Sauce.jpg/960px-Chicken_Leg_Rice_with_Fried_Egg_%26_Tomato_Sauce.jpg',
      alt: 'Rice with fried egg and tomato sauce',
      credit: { title: 'Chicken Leg Rice with Fried Egg and Tomato Sauce', artist: 'Ceeseven', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Chicken_Leg_Rice_with_Fried_Egg_%26_Tomato_Sauce.jpg' }
    }
  };

  const RECIPES = [
    {
      id: "KiEErvcX_qo",
      name: "Kid Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.8,
      tags: ["One pan", "Leftovers"],
      cuisine: "simple",
      ingredients: ["rice", "egg", "onion", "garlic", "soy-sauce", "oil", "salt"],
      qty: {"rice":"1 cup","egg":"2","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp","oil":"For cooking","salt":"To taste"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften onion and garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Kid Fried Rice",
        creator: "Uncle Roger Shorts",
        url: "https://www.youtube.com/shorts/KiEErvcX_qo",
        creatorUrl: "https://www.youtube.com/@unclerogershorts"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "L2uo3zqRrZc",
      name: "Ten Second Sandwich",
      description: "A stacked lunch that comes together with bread, a few fillings, and one pan. Inspired by a verified Shorts post.",
      minutes: 8,
      difficulty: "Easy",
      score: 4.7,
      tags: ["No cook", "Lunch"],
      cuisine: "american",
      ingredients: ["bread", "mayo", "ham", "lettuce", "tomato"],
      qty: {"bread":"4 slices","mayo":"1 tbsp","ham":"2 slices","lettuce":"2 leaves","tomato":"1"},
      steps: ["Wash and slice lettuce and tomato and pat the leaves dry.", "Toast 4 slices of bread in a dry pan over medium heat 1 to 2 minutes per side.", "Spread mayo over the warm bread.", "Stack the fillings, close the sandwich, and press gently in the pan 1 minute per side before slicing."],
      source: {
        platform: 'YouTube Shorts',
        title: "How To Make A Perfect Sandwich Under 10 Seconds",
        creator: "ArS",
        url: "https://www.youtube.com/shorts/L2uo3zqRrZc",
        creatorUrl: "https://www.youtube.com/@ARS_21"
      },
      ...PHOTOS.chicken
    },
    {
      id: "R8NwHhV8Hi0",
      name: "Steak Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Beef", "Leftovers"],
      cuisine: "chinese",
      ingredients: ["rice", "beef", "egg", "onion", "garlic", "soy-sauce", "oil"],
      qty: {"rice":"1 cup","beef":"8 oz","egg":"2","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Slice 8 oz beef thin against the grain and sear over high heat 2 to 3 minutes until browned.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften onion and garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Steak Fried Rice?!",
        creator: "Uncle Roger Shorts",
        url: "https://www.youtube.com/shorts/R8NwHhV8Hi0",
        creatorUrl: "https://www.youtube.com/@unclerogershorts"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "LxloDLRflHs",
      name: "Simple Chinese Lo Mein",
      description: "Slippery noodles, a quick pan sauce, and dinner in the time it takes to boil water. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Noodles", "Weeknight"],
      cuisine: "chinese",
      ingredients: ["noodles", "garlic", "scallion", "soy-sauce", "sesame-oil", "oil"],
      qty: {"noodles":"6 oz","garlic":"2 cloves","scallion":"2 tbsp","soy-sauce":"1 tbsp","sesame-oil":"1 tsp","oil":"For cooking"},
      steps: ["Boil the noodles 8 to 10 minutes until just tender. Reserve 1/4 cup cooking water, then drain.", "Mince or slice garlic and scallion and keep it ready.", "Warm 1 tbsp oil in a pan over medium heat for 30 seconds. Add the aromatics and stir 30 seconds until fragrant.", "Stir in soy-sauce and cook 30 seconds to bloom the flavor.", "Add the noodles and toss 1 to 2 minutes, loosening with a splash of the reserved cooking water.", "Serve immediately."],
      source: {
        platform: 'YouTube Shorts',
        title: "Grandma's Secret: Simple Chinese \"Lòu Miàn\" Summer Cure! #food #cooking #streetfood",
        creator: "Zhenzhen Handmade Pastries",
        url: "https://www.youtube.com/shorts/LxloDLRflHs",
        creatorUrl: "https://www.youtube.com/@ZhenzhenDough"
      },
      ...PHOTOS.noodles
    },
    {
      id: "fzucN0zYpZ0",
      name: "Viral Potato Bites",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Crispy", "Snack"],
      cuisine: "american",
      ingredients: ["potato", "flour", "oil", "salt"],
      qty: {"potato":"1 large","flour":"1/2 cup","oil":"For cooking","salt":"To taste"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Toss the pieces with 1/2 cup flour and a pinch of salt, shaking off the excess.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Viral Potato Bites #shorts #recipe #food #snacks",
        creator: "Crispy Bites India",
        url: "https://www.youtube.com/shorts/fzucN0zYpZ0",
        creatorUrl: "https://www.youtube.com/@CrispyBitesIndia"
      },
      ...PHOTOS.chicken
    },
    {
      id: "otO593Iyelo",
      name: "Thick Potato Noodles",
      description: "Chewy potato noodles with a simple garlic soy finish. Inspired by a verified Shorts post.",
      minutes: 30,
      difficulty: "Medium",
      score: 4.6,
      tags: ["Chewy", "Pantry"],
      cuisine: "chinese",
      ingredients: ["potato", "flour", "garlic", "soy-sauce", "oil", "scallion"],
      qty: {"potato":"1 large","flour":"1/2 cup","garlic":"2 cloves","soy-sauce":"1 tbsp","oil":"For cooking","scallion":"2 tbsp"},
      steps: ["Peel 1 large potato, grate it fine, and squeeze out as much water as possible.", "Mix the potato with 1/2 cup flour and a pinch of salt until a soft dough forms.", "Roll the dough into a thick log on a floured counter, then cut it into 1/2 inch pieces.", "Boil the pieces in salted water 6 to 8 minutes, until they float and turn glossy.", "Drain well, then toss with minced garlic, soy sauce, and oil over medium heat for 1 minute.", "Finish with sliced scallion and serve warm."],
      source: {
        platform: 'YouTube Shorts',
        title: "THICK Potato Noodles",
        creator: "Two Plaid Aprons",
        url: "https://www.youtube.com/shorts/otO593Iyelo",
        creatorUrl: "https://www.youtube.com/@TwoPlaidAprons"
      },
      ...PHOTOS.noodles
    },
    {
      id: "LV3mChwupF8",
      name: "Shallot Garlic Bread",
      description: "Crisp bread and a fast topping for a no-fuss breakfast or side. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Side", "Garlic"],
      cuisine: "american",
      ingredients: ["bread", "butter", "onion", "garlic", "parsley"],
      qty: {"bread":"4 slices","butter":"1 tbsp","onion":"1","garlic":"2 cloves","parsley":"1 tbsp"},
      steps: ["Toast 2 slices of bread until golden and crisp, about 2 minutes.", "Mince garlic and onion and soften in butter over low heat for 2 minutes.", "Spread or scatter butter and parsley over the hot toast.", "Add the egg or avocado, season, and serve right away."],
      source: {
        platform: 'YouTube Shorts',
        title: "My MOST VIRAL video Shallot & Garlic Bread",
        creator: "butterhand",
        url: "https://www.youtube.com/shorts/LV3mChwupF8",
        creatorUrl: "https://www.youtube.com/@Butt.erhand"
      },
      ...PHOTOS.chicken
    },
    {
      id: "jBDUv_R48gI",
      name: "Mini Potato Balls",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Party", "Crispy"],
      cuisine: "american",
      ingredients: ["potato", "flour", "egg", "oil", "salt"],
      qty: {"potato":"1 large","flour":"1/2 cup","egg":"2","oil":"For cooking","salt":"To taste"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Toss the pieces with 1/2 cup flour and a pinch of salt, shaking off the excess.", "Beat 2 eggs and dip the floured pieces briefly so the coating sticks.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Trending recipe of mini potato balls #shorts #recipe #potato #snacks #viral #shortsfeed #trending",
        creator: "Ghar ka khana vlog",
        url: "https://www.youtube.com/shorts/jBDUv_R48gI",
        creatorUrl: "https://www.youtube.com/@Gharkakhanavlog"
      },
      ...PHOTOS.chicken
    },
    {
      id: "3SVi80fjs7U",
      name: "Homemade Cheese Puffs",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Medium",
      score: 4.5,
      tags: ["Snack", "Cheesy"],
      cuisine: "american",
      ingredients: ["cheddar", "flour", "egg", "oil", "salt"],
      qty: {"cheddar":"1/2 cup","flour":"1/2 cup","egg":"2","oil":"For cooking","salt":"To taste"},
      steps: ["Measure the cheddar and flour and keep them ready in separate bowls.", "Toss the pieces with 1/2 cup flour and a pinch of salt, shaking off the excess.", "Beat 2 eggs and dip the floured pieces briefly so the coating sticks.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Sprinkle with cheddar while hot and let it melt for 30 seconds.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Homemade Cheetos🥔 #asmr #shorts",
        creator: "not a cook",
        url: "https://www.youtube.com/shorts/3SVi80fjs7U",
        creatorUrl: "https://www.youtube.com/@notacookofficial"
      },
      ...PHOTOS.chicken
    },
    {
      id: "rfYtSoCfmb4",
      name: "Milk Toast",
      description: "Crisp bread and a fast topping for a no-fuss breakfast or side. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Breakfast", "Pantry"],
      cuisine: "simple",
      ingredients: ["bread", "milk", "butter"],
      qty: {"bread":"4 slices","milk":"1/2 cup","butter":"1 tbsp"},
      steps: ["Toast 2 slices of bread until golden and crisp, about 2 minutes.", "Warm 1/2 cup milk until steaming but not boiling, then pour it over the toast.", "Spread or scatter butter over the hot toast.", "Add the egg or avocado, season, and serve right away."],
      source: {
        platform: 'YouTube Shorts',
        title: "EASY AND QUICK MILK TOAST RECIPE #recipe #cooking #foodlover #lifehacks #foodie #toast #frenchtoast",
        creator: "foodiechina888",
        url: "https://www.youtube.com/shorts/rfYtSoCfmb4",
        creatorUrl: "https://www.youtube.com/@foodiechina888"
      },
      ...PHOTOS.rice
    },
    {
      id: "zQhjxZhIgG8",
      name: "Healthy Vegetable Soup",
      description: "A gentle one-pot soup with softened aromatics and a clean finish. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Soup", "Vegetable"],
      cuisine: "simple",
      ingredients: ["carrot", "onion", "tomato", "potato", "garlic", "oil", "salt"],
      qty: {"carrot":"1","onion":"1","tomato":"1","potato":"1 large","garlic":"2 cloves","oil":"For cooking","salt":"To taste"},
      steps: ["Dice onion and garlic and soften in 1 tbsp butter or oil over medium heat 4 to 5 minutes.", "Chop carrot and potato and tomato into small pieces and add them to the pot.", "Add 4 cups water or stock, bring to a gentle bubble, and simmer 8 to 12 minutes.", "Season with salt, ladle into bowls, and finish with scallion if available."],
      source: {
        platform: 'YouTube Shorts',
        title: "Healthy Vegetables Soup #shorts",
        creator: "Great Indian Asmr",
        url: "https://www.youtube.com/shorts/zQhjxZhIgG8",
        creatorUrl: "https://www.youtube.com/@GreatIndianAsmr"
      },
      ...PHOTOS.ramen
    },
    {
      id: "AB4kYl2GSfk",
      name: "Healthy Sandwich",
      description: "A stacked lunch that comes together with bread, a few fillings, and one pan. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Lunch", "No cook"],
      cuisine: "american",
      ingredients: ["bread", "egg", "lettuce", "tomato", "mayo"],
      qty: {"bread":"4 slices","egg":"2","lettuce":"2 leaves","tomato":"1","mayo":"1 tbsp"},
      steps: ["Fry 2 eggs over medium heat 2 to 3 minutes until the whites are set, then season with salt.", "Wash and slice lettuce and tomato and pat the leaves dry.", "Toast 4 slices of bread in a dry pan over medium heat 1 to 2 minutes per side.", "Spread mayo over the warm bread.", "Stack the fillings, close the sandwich, and press gently in the pan 1 minute per side before slicing."],
      source: {
        platform: 'YouTube Shorts',
        title: "Healthy sandwich 🥪 recipe for weight loss #shorts",
        creator: "Eat Delicious",
        url: "https://www.youtube.com/shorts/AB4kYl2GSfk",
        creatorUrl: "https://www.youtube.com/@EatDelicious"
      },
      ...PHOTOS.chicken
    },
    {
      id: "ymg3Y2d5C-4",
      name: "Chili Oil Egg Avocado Toast",
      description: "Crisp bread and a fast topping for a no-fuss breakfast or side. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Breakfast", "Spicy"],
      cuisine: "simple",
      ingredients: ["bread", "egg", "avocado", "chili-oil", "salt"],
      qty: {"bread":"4 slices","egg":"2","avocado":"1","chili-oil":"1 tbsp","salt":"To taste"},
      steps: ["Toast 2 slices of bread until golden and crisp, about 2 minutes.", "Fry 2 eggs over medium heat 2 to 3 minutes until the whites are set.", "Mash half an avocado with a pinch of salt.", "Spread or scatter chili-oil over the hot toast.", "Add the egg or avocado, season, and serve right away."],
      source: {
        platform: 'YouTube Shorts',
        title: "Simple Breakfast Ideas #82: Chili Oil Egg Avocado Toast #shorts #avocadotoast #breakfastideas",
        creator: "BC Kitchen",
        url: "https://www.youtube.com/shorts/ymg3Y2d5C-4",
        creatorUrl: "https://www.youtube.com/@bckitchen_"
      },
      ...PHOTOS.rice
    },
    {
      id: "qUT4yT1uqJM",
      name: "Simple Chicken Fry",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Crispy", "Chicken"],
      cuisine: "simple",
      ingredients: ["chicken", "flour", "egg", "oil", "salt", "black-pepper"],
      qty: {"chicken":"10 oz","flour":"1/2 cup","egg":"2","oil":"For cooking","salt":"To taste","black-pepper":"1/2 tsp"},
      steps: ["Pat 10 oz chicken dry, season with salt, and sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Coat the protein lightly in flour just before searing for a crisp edge.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Chicken fry recipe",
        creator: "Spoon & Knife",
        url: "https://www.youtube.com/shorts/qUT4yT1uqJM",
        creatorUrl: "https://www.youtube.com/@spoonknife124"
      },
      ...PHOTOS.chicken
    },
    {
      id: "rbjDdBuMHVI",
      name: "Vegetable Pulao",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Rice", "Vegetable"],
      cuisine: "simple",
      ingredients: ["rice", "onion", "carrot", "peas", "oil", "salt"],
      qty: {"rice":"1 cup","onion":"1","carrot":"1","peas":"1/2 cup","oil":"For cooking","salt":"To taste"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Dice and soften onion in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Veg Pulao Asmr #shorts",
        creator: "Mr Bajji",
        url: "https://www.youtube.com/shorts/rbjDdBuMHVI",
        creatorUrl: "https://www.youtube.com/@mrbajji"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "4h4nP40C0io",
      name: "15 Minute Tomato Pasta",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Pasta", "Fast"],
      cuisine: "simple",
      ingredients: ["macaroni", "tomato", "garlic", "oil", "parmesan"],
      qty: {"macaroni":"8 oz","tomato":"1","garlic":"2 cloves","oil":"For cooking","parmesan":"2 tbsp"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Mince or dice garlic and soften in 1 tbsp oil or butter over medium heat for 2 minutes.", "Chop 1 tomato and cook it in the same pan 3 to 4 minutes until it collapses into a sauce.", "Lower the heat and stir in parmesan until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Easy Pasta Recipe | 15-Minute Pasta Recipe 🍝",
        creator: "FoodArt",
        url: "https://www.youtube.com/shorts/4h4nP40C0io",
        creatorUrl: "https://www.youtube.com/@FoodArt4U"
      },
      ...PHOTOS.noodles
    },
    {
      id: "sGFxHqs3TUY",
      name: "Lazy Pasta",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Pasta", "Pantry"],
      cuisine: "simple",
      ingredients: ["macaroni", "tomato", "garlic", "butter", "parmesan"],
      qty: {"macaroni":"8 oz","tomato":"1","garlic":"2 cloves","butter":"1 tbsp","parmesan":"2 tbsp"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Mince or dice garlic and soften in 1 tbsp oil or butter over medium heat for 2 minutes.", "Chop 1 tomato and cook it in the same pan 3 to 4 minutes until it collapses into a sauce.", "Lower the heat and stir in parmesan until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Lazy pasta 😎",
        creator: "Fitgreenmind",
        url: "https://www.youtube.com/shorts/sGFxHqs3TUY",
        creatorUrl: "https://www.youtube.com/@Fitgreenmind"
      },
      ...PHOTOS.noodles
    },
    {
      id: "EYvM3BVgAgw",
      name: "Mapo Tofu",
      description: "Crisp edged tofu with a quick pan sauce and pantry aromatics. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Medium",
      score: 4.8,
      tags: ["Spicy", "Tofu"],
      cuisine: "chinese",
      ingredients: ["tofu", "ground-beef", "soy-sauce", "chili-oil", "garlic", "scallion", "oil"],
      qty: {"tofu":"7 oz","ground-beef":"6 oz","soy-sauce":"1 tbsp","chili-oil":"1 tbsp","garlic":"2 cloves","scallion":"2 tbsp","oil":"For cooking"},
      steps: ["Press 7 oz tofu 10 minutes under a weight, then cut it into even cubes.", "Heat 2 tbsp oil in a pan over medium-high heat and sear the tofu 3 to 4 minutes per side until crisp.", "Mince 2 cloves garlic and stir it into the pan for 30 seconds.", "Add soy-sauce and chili-oil and toss 1 minute until the tofu is glossy.", "Slice the scallion thin and scatter it over the top.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "mapo tofu 😮‍💨",
        creator: "kennysong",
        url: "https://www.youtube.com/shorts/EYvM3BVgAgw",
        creatorUrl: "https://www.youtube.com/@kennylsong"
      },
      ...PHOTOS.bowl
    },
    {
      id: "-3bG5bzUKmI",
      name: "Crispy Potato Triangles",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Crispy", "Snack"],
      cuisine: "american",
      ingredients: ["potato", "flour", "oil", "salt"],
      qty: {"potato":"1 large","flour":"1/2 cup","oil":"For cooking","salt":"To taste"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Toss the pieces with 1/2 cup flour and a pinch of salt, shaking off the excess.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Instant Crispy Potato Triangles Recipe | Party Snack in 10 Mins! 🤤",
        creator: "Avani Anuradha Ki Rasoi",
        url: "https://www.youtube.com/shorts/-3bG5bzUKmI",
        creatorUrl: "https://www.youtube.com/@AvaniAnuradhaKiRasoi"
      },
      ...PHOTOS.chicken
    },
    {
      id: "SiSPzu9Kf1E",
      name: "Onion Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.7,
      tags: ["One pan", "Pantry"],
      cuisine: "simple",
      ingredients: ["rice", "onion", "egg", "soy-sauce", "oil"],
      qty: {"rice":"1 cup","onion":"1","egg":"2","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften onion in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Viral Onion Fried Rice🔥",
        creator: "Crispy Hut",
        url: "https://www.youtube.com/shorts/SiSPzu9Kf1E",
        creatorUrl: "https://www.youtube.com/@CrispyHut"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "UwyVWj4Zzcs",
      name: "Healthy Veg Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Vegetable", "Leftovers"],
      cuisine: "simple",
      ingredients: ["rice", "carrot", "peas", "egg", "garlic", "oil"],
      qty: {"rice":"1 cup","carrot":"1","peas":"1/2 cup","egg":"2","garlic":"2 cloves","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "HEALTHY VEG FRIED RICE | VEG FRIED RICE WITHOUT SAUCE | VEG FRIED RICE RECIPE | SHORTS",
        creator: "Mysuru Ruchi",
        url: "https://www.youtube.com/shorts/UwyVWj4Zzcs",
        creatorUrl: "https://www.youtube.com/@mysururuchi"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "ZjEL_bLSRlY",
      name: "Egg Fried Rice Like Takeout",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.9,
      tags: ["Takeout style", "Fast"],
      cuisine: "chinese",
      ingredients: ["rice", "egg", "onion", "garlic", "soy-sauce", "oil"],
      qty: {"rice":"1 cup","egg":"2","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften onion and garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "EGG FRIED RICE Just like Chinese Takeout! #friedrice #chinesetakeout #recipe",
        creator: "Two Plaid Aprons",
        url: "https://www.youtube.com/shorts/ZjEL_bLSRlY",
        creatorUrl: "https://www.youtube.com/@TwoPlaidAprons"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "NmdOlb4UqpE",
      name: "Chicken and Rice",
      description: "Protein, rice, and pantry seasonings cooked in one pot with minimal cleanup. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.8,
      tags: ["One pot", "Comfort"],
      cuisine: "simple",
      ingredients: ["chicken", "rice", "onion", "garlic", "soy-sauce", "oil"],
      qty: {"chicken":"10 oz","rice":"1 cup","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Rinse 1 cup rice until the water runs clear, then drain it well.", "Season 10 oz chicken and sear in an oiled pot over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add onion and garlic to the same pot and soften over medium heat for 2 minutes.", "Add the rice and 1 1/2 cups water, then bring it to a boil over high heat.", "Stir in soy-sauce, lower the heat, cover, and simmer gently for 12 minutes.", "Rest covered off the heat 5 minutes, then fluff with a fork and serve."],
      source: {
        platform: 'YouTube Shorts',
        title: "Chicken & Rice",
        creator: "Nick DiGiovanni",
        url: "https://www.youtube.com/shorts/NmdOlb4UqpE",
        creatorUrl: "https://www.youtube.com/@NickDiGiovanni"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "fLCWMxfNIvg",
      name: "Cheesy Macaroni",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Cheesy", "Comfort"],
      cuisine: "american",
      ingredients: ["macaroni", "cheddar", "milk", "butter"],
      qty: {"macaroni":"8 oz","cheddar":"1/2 cup","milk":"1/2 cup","butter":"1 tbsp"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Lower the heat and stir in milk and cheddar until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Cheesy macaroni recipe😋#ytshorts #food #recipe #cooking #pasta #shorts #viralvideo #youtube #yt",
        creator: "Nita Home kitchen",
        url: "https://www.youtube.com/shorts/fLCWMxfNIvg",
        creatorUrl: "https://www.youtube.com/@SunitaBhardwaj8282"
      },
      ...PHOTOS.noodles
    },
    {
      id: "bjn-DJ3VpNU",
      name: "Crispy Kimchi Dumplings",
      description: "Crisp pan-fried dumplings with a savory filling and a soft center. Inspired by a verified Shorts post.",
      minutes: 30,
      difficulty: "Medium",
      score: 4.7,
      tags: ["Crispy", "Kimchi"],
      cuisine: "korean",
      ingredients: ["kimchi", "flour", "egg", "scallion", "oil"],
      qty: {"kimchi":"1 cup","flour":"1/2 cup","egg":"2","scallion":"2 tbsp","oil":"For cooking"},
      steps: ["Chop 1 cup kimchi finely and squeeze out the excess liquid.", "Mix the kimchi with 1 beaten egg and 2 tbsp flour until it holds together.", "Roll the remaining flour with water into a soft dough, then rest it 10 minutes.", "Divide the dough into small rounds and spoon in the filling, sealing each one well.", "Pan fry the dumplings in oil over medium heat 3 to 4 minutes per side until crisp and golden.", "Add 2 tbsp water, cover, and steam 4 minutes so the centers cook through."],
      source: {
        platform: 'YouTube Shorts',
        title: "Korean Crispy Honeycomb Kimchi Dumplings",
        creator: "Kimchi Boy's Table",
        url: "https://www.youtube.com/shorts/bjn-DJ3VpNU",
        creatorUrl: "https://www.youtube.com/@KimchiBoysTable"
      },
      ...PHOTOS.kimchi
    },
    {
      id: "l_kVTJGdrfQ",
      name: "Korean Drug Eggs",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Eggs", "Spicy"],
      cuisine: "korean",
      ingredients: ["egg", "soy-sauce", "honey", "garlic", "chili-flakes"],
      qty: {"egg":"2","soy-sauce":"1 tbsp","honey":"1 tbsp","garlic":"2 cloves","chili-flakes":"1/2 tsp"},
      steps: ["Beat 2 eggs and scramble over low heat 2 to 3 minutes, stopping while still glossy.", "Add garlic to the pan and cook over medium heat 2 minutes until fragrant.", "Stir in honey and soy-sauce and chili-flakes with 2 tbsp water and simmer 1 minute until glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "They call this drug eggs in Korea because these are so addictive!! 😳🥚🔥 Day 10 of Korean food",
        creator: "Chef Chris Cho",
        url: "https://www.youtube.com/shorts/l_kVTJGdrfQ",
        creatorUrl: "https://www.youtube.com/@ChefChrisCho"
      },
      ...PHOTOS.rice
    },
    {
      id: "cG3wm5u8m_Q",
      name: "Chicken Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Chicken", "Leftovers"],
      cuisine: "simple",
      ingredients: ["chicken", "rice", "egg", "onion", "garlic", "soy-sauce", "oil"],
      qty: {"chicken":"10 oz","rice":"1 cup","egg":"2","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Season 10 oz chicken with salt. Sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C, then slice small.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften onion and garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Chicken Fried Rice #friedrice #chickenfriedrice #chickenrecipe",
        creator: "Ashus Delicacies",
        url: "https://www.youtube.com/shorts/cG3wm5u8m_Q",
        creatorUrl: "https://www.youtube.com/@AshusDelicacies"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "Ww5E1QDEh3I",
      name: "Crispy Potato",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Crispy", "Side"],
      cuisine: "american",
      ingredients: ["potato", "oil", "salt", "chili-flakes"],
      qty: {"potato":"1 large","oil":"For cooking","salt":"To taste","chili-flakes":"1/2 tsp"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Dust with chili flakes and salt while the steam is still rising."],
      source: {
        platform: 'YouTube Shorts',
        title: "Crispy Potato recipe",
        creator: "ALOi",
        url: "https://www.youtube.com/shorts/Ww5E1QDEh3I",
        creatorUrl: "https://www.youtube.com/@ALOi23"
      },
      ...PHOTOS.chicken
    },
    {
      id: "R2ThwCF82CY",
      name: "Veg Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Vegetable", "Fast"],
      cuisine: "simple",
      ingredients: ["rice", "carrot", "peas", "egg", "garlic", "soy-sauce", "oil"],
      qty: {"rice":"1 cup","carrot":"1","peas":"1/2 cup","egg":"2","garlic":"2 cloves","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Veg Fried Rice #shorts #asmr #vegfriedrice #friedrice #chinesefriedrice #vegfriedricerecipe",
        creator: "Bitani's Kitchen",
        url: "https://www.youtube.com/shorts/R2ThwCF82CY",
        creatorUrl: "https://www.youtube.com/@BitanisKitchen"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "CJauy8hpANQ",
      name: "10 Minute Egg Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Fast", "Pantry"],
      cuisine: "simple",
      ingredients: ["rice", "egg", "garlic", "soy-sauce", "oil"],
      qty: {"rice":"1 cup","egg":"2","garlic":"2 cloves","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "10 min Egg Fried Rice 🍚#easyrecipe",
        creator: "Takes Two Eggs",
        url: "https://www.youtube.com/shorts/CJauy8hpANQ",
        creatorUrl: "https://www.youtube.com/@TakesTwoEggs"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "lHLJHItutnM",
      name: "Easy Egg Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Eggs", "Leftovers"],
      cuisine: "simple",
      ingredients: ["rice", "egg", "onion", "garlic", "oil"],
      qty: {"rice":"1 cup","egg":"2","onion":"1","garlic":"2 cloves","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften onion and garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Easy Egg Fried Rice😍 #shorts #egg #trending",
        creator: "Foodies Food Court",
        url: "https://www.youtube.com/shorts/lHLJHItutnM",
        creatorUrl: "https://www.youtube.com/@foodiesfood_courtt"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "qikrT755-x4",
      name: "Crispy Potato Fry",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Fries", "Snack"],
      cuisine: "american",
      ingredients: ["potato", "oil", "salt"],
      qty: {"potato":"1 large","oil":"For cooking","salt":"To taste"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "𝗢𝗠𝗚! 𝗖𝗥𝗜𝗦𝗣𝗬 𝗣𝗢𝗧𝗔𝗧𝗢 𝗙𝗥𝗬 #shorts",
        creator: "Love With Recipes",
        url: "https://www.youtube.com/shorts/qikrT755-x4",
        creatorUrl: "https://www.youtube.com/@love.with.recipes"
      },
      ...PHOTOS.chicken
    },
    {
      id: "tILLLt0rzcQ",
      name: "One Pot Veggie Pasta Soup",
      description: "A gentle one-pot soup with softened aromatics and a clean finish. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.7,
      tags: ["One pot", "Soup"],
      cuisine: "simple",
      ingredients: ["macaroni", "carrot", "onion", "tomato", "parmesan", "oil"],
      qty: {"macaroni":"8 oz","carrot":"1","onion":"1","tomato":"1","parmesan":"2 tbsp","oil":"For cooking"},
      steps: ["Dice onion and soften in 1 tbsp butter or oil over medium heat 4 to 5 minutes.", "Chop carrot and tomato into small pieces and add them to the pot.", "Add 4 cups water or stock, bring to a gentle bubble, and simmer 8 to 12 minutes.", "Add the noodles during the last 8 minutes of simmering and cook until tender.", "Season with salt, ladle into bowls, and finish with scallion if available."],
      source: {
        platform: 'YouTube Shorts',
        title: "My family goes crazy over this One Pot Veggie Tortellini Soup #shorts",
        creator: "HungryHappens",
        url: "https://www.youtube.com/shorts/tILLLt0rzcQ",
        creatorUrl: "https://www.youtube.com/@hungry.happens"
      },
      ...PHOTOS.ramen
    },
    {
      id: "h6VO3aXOHd8",
      name: "Chili Garlic Noodles",
      description: "Slippery noodles, a quick pan sauce, and dinner in the time it takes to boil water. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Spicy", "Noodles"],
      cuisine: "chinese",
      ingredients: ["noodles", "garlic", "chili-oil", "soy-sauce", "scallion"],
      qty: {"noodles":"6 oz","garlic":"2 cloves","chili-oil":"1 tbsp","soy-sauce":"1 tbsp","scallion":"2 tbsp"},
      steps: ["Boil the noodles 8 to 10 minutes until just tender. Reserve 1/4 cup cooking water, then drain.", "Mince or slice garlic and scallion and keep it ready.", "Warm 1 tbsp oil in a pan over medium heat for 30 seconds. Add the aromatics and stir 30 seconds until fragrant.", "Stir in soy-sauce and chili-oil and cook 30 seconds to bloom the flavor.", "Add the noodles and toss 1 to 2 minutes, loosening with a splash of the reserved cooking water.", "Serve immediately."],
      source: {
        platform: 'YouTube Shorts',
        title: "“Wife me up” Chili Garlic Noodles",
        creator: "Ian Fujimoto",
        url: "https://www.youtube.com/shorts/h6VO3aXOHd8",
        creatorUrl: "https://www.youtube.com/@IanKyo"
      },
      ...PHOTOS.noodles
    },
    {
      id: "zjsXUaVz9Mw",
      name: "10 Minute Spicy Garlic Noodles",
      description: "Slippery noodles, a quick pan sauce, and dinner in the time it takes to boil water. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Fast", "Garlic"],
      cuisine: "chinese",
      ingredients: ["noodles", "garlic", "chili-flakes", "soy-sauce", "oil"],
      qty: {"noodles":"6 oz","garlic":"2 cloves","chili-flakes":"1/2 tsp","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Boil the noodles 8 to 10 minutes until just tender. Reserve 1/4 cup cooking water, then drain.", "Mince or slice garlic and keep it ready.", "Warm 1 tbsp oil in a pan over medium heat for 30 seconds. Add the aromatics and stir 30 seconds until fragrant.", "Stir in soy-sauce and chili-flakes and cook 30 seconds to bloom the flavor.", "Add the noodles and toss 1 to 2 minutes, loosening with a splash of the reserved cooking water.", "Serve immediately."],
      source: {
        platform: 'YouTube Shorts',
        title: "Do you crave noodles? 10 minute spicy garlic noodles",
        creator: "TIFFYCOOKS",
        url: "https://www.youtube.com/shorts/zjsXUaVz9Mw",
        creatorUrl: "https://www.youtube.com/@tiffyycooks"
      },
      ...PHOTOS.noodles
    },
    {
      id: "a7VGomOSJuk",
      name: "Egg and Potato Skillet",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Breakfast", "One pan"],
      cuisine: "simple",
      ingredients: ["potato", "egg", "oil", "salt"],
      qty: {"potato":"1 large","egg":"2","oil":"For cooking","salt":"To taste"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Beat 2 eggs and dip the floured pieces briefly so the coating sticks.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Just add Egg with Potato! It’s so delicious |Easy breakfast #shorts #recipe",
        creator: "AP Cooks",
        url: "https://www.youtube.com/shorts/a7VGomOSJuk",
        creatorUrl: "https://www.youtube.com/@apcooks"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "GJHh7UH4luE",
      name: "Honey Garlic Crispy Chicken",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.9,
      tags: ["Sticky", "Chicken"],
      cuisine: "simple",
      ingredients: ["chicken", "honey", "garlic", "soy-sauce", "oil"],
      qty: {"chicken":"10 oz","honey":"1 tbsp","garlic":"2 cloves","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Pat 10 oz chicken dry, season with salt, and sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add garlic to the pan and cook over medium heat 2 minutes until fragrant.", "Stir in honey and soy-sauce with 2 tbsp water and simmer 1 minute until glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Easy Lazy Hoeny Garlic Crispy Chicken   so good you have to try it!",
        creator: "The Crystal Cookbook",
        url: "https://www.youtube.com/shorts/GJHh7UH4luE",
        creatorUrl: "https://www.youtube.com/@TheCrystalCookbook"
      },
      ...PHOTOS.chicken
    },
    {
      id: "AUl2YbCQSQU",
      name: "Spicy Garlic Noodles",
      description: "Slippery noodles, a quick pan sauce, and dinner in the time it takes to boil water. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Spicy", "Noodles"],
      cuisine: "simple",
      ingredients: ["ramen-noodles", "garlic", "chili-flakes", "soy-sauce", "egg"],
      qty: {"ramen-noodles":"2 packs","garlic":"2 cloves","chili-flakes":"1/2 tsp","soy-sauce":"1 tbsp","egg":"2"},
      steps: ["Boil the ramen noodles 8 to 10 minutes until just tender. Reserve 1/4 cup cooking water, then drain.", "Mince or slice garlic and keep it ready.", "Beat and scramble 2 eggs over low heat 2 minutes, then set aside.", "Warm 1 tbsp oil in a pan over medium heat for 30 seconds. Add the aromatics and stir 30 seconds until fragrant.", "Stir in soy-sauce and chili-flakes and cook 30 seconds to bloom the flavor.", "Add the noodles and toss 1 to 2 minutes, loosening with a splash of the reserved cooking water.", "Serve immediately."],
      source: {
        platform: 'YouTube Shorts',
        title: "Spicy Garlic Maggi Recipe 🌶️🥵 #shorts #maggi #viral #recipe #shortsfeed",
        creator: "Zesty Cookeries",
        url: "https://www.youtube.com/shorts/AUl2YbCQSQU",
        creatorUrl: "https://www.youtube.com/@zestycookeries"
      },
      ...PHOTOS.noodles
    },
    {
      id: "_m6mFdYA_Bk",
      name: "Egg Fried Rice Better Than Takeout",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Takeout style", "Eggs"],
      cuisine: "chinese",
      ingredients: ["rice", "egg", "garlic", "scallion", "soy-sauce", "oil"],
      qty: {"rice":"1 cup","egg":"2","garlic":"2 cloves","scallion":"2 tbsp","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften garlic and scallion in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Finish with the remaining scallion or sesame seeds, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "WAYYY better than takeout Egg Fried Rice!",
        creator: "TIFFYCOOKS",
        url: "https://www.youtube.com/shorts/_m6mFdYA_Bk",
        creatorUrl: "https://www.youtube.com/@tiffyycooks"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "WwSJhSpdnr0",
      name: "Garlic Butter Pasta",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Garlic", "Fast"],
      cuisine: "simple",
      ingredients: ["macaroni", "butter", "garlic", "parmesan"],
      qty: {"macaroni":"8 oz","butter":"1 tbsp","garlic":"2 cloves","parmesan":"2 tbsp"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Mince or dice garlic and soften in 1 tbsp oil or butter over medium heat for 2 minutes.", "Lower the heat and stir in parmesan until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Garlic Butter Pasta 🔥 (Full recipe pinned in the comments)",
        creator: "Ben Chelin",
        url: "https://www.youtube.com/shorts/WwSJhSpdnr0",
        creatorUrl: "https://www.youtube.com/@recipeincaption"
      },
      ...PHOTOS.noodles
    },
    {
      id: "Wbmg-O0mHMM",
      name: "Crunchy Potato Balls",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Party", "Crispy"],
      cuisine: "american",
      ingredients: ["potato", "flour", "oil", "salt"],
      qty: {"potato":"1 large","flour":"1/2 cup","oil":"For cooking","salt":"To taste"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Toss the pieces with 1/2 cup flour and a pinch of salt, shaking off the excess.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "crunchy potato balls | #potatorecipes #potato #snacks #potatosnacks #shorts",
        creator: "SYourAsmr",
        url: "https://www.youtube.com/shorts/Wbmg-O0mHMM",
        creatorUrl: "https://www.youtube.com/@SYourAsmr"
      },
      ...PHOTOS.chicken
    },
    {
      id: "T7ZnLtpk0bk",
      name: "Nashville Hot Chicken",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Medium",
      score: 4.8,
      tags: ["Spicy", "Crispy"],
      cuisine: "american",
      ingredients: ["chicken", "flour", "chili-flakes", "oil", "salt"],
      qty: {"chicken":"10 oz","flour":"1/2 cup","chili-flakes":"1/2 tsp","oil":"For cooking","salt":"To taste"},
      steps: ["Pat 10 oz chicken dry, season with salt, and sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Coat the protein lightly in flour just before searing for a crisp edge.", "Stir in chili-flakes with 2 tbsp water and simmer 1 minute until glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Nashville Hot Chicken🍗 #shorts",
        creator: "Crispy Hut",
        url: "https://www.youtube.com/shorts/T7ZnLtpk0bk",
        creatorUrl: "https://www.youtube.com/@CrispyHut"
      },
      ...PHOTOS.chicken
    },
    {
      id: "V7K-4aNKJE4",
      name: "Korean Spicy Chicken Candy",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Sticky", "Spicy"],
      cuisine: "korean",
      ingredients: ["chicken", "gochujang", "honey", "soy-sauce", "garlic"],
      qty: {"chicken":"10 oz","gochujang":"1 tbsp","honey":"1 tbsp","soy-sauce":"1 tbsp","garlic":"2 cloves"},
      steps: ["Pat 10 oz chicken dry, season with salt, and sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add garlic to the pan and cook over medium heat 2 minutes until fragrant.", "Stir in honey and soy-sauce and gochujang with 2 tbsp water and simmer 1 minute until glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Spicy Chicken Korean Candy Recipe #shorts",
        creator: "COOK KING ASMR",
        url: "https://www.youtube.com/shorts/V7K-4aNKJE4",
        creatorUrl: "https://www.youtube.com/@COOK.KING1307"
      },
      ...PHOTOS.chicken
    },
    {
      id: "scyA6EDBKqc",
      name: "Roasted Veggie Sandwich",
      description: "A stacked lunch that comes together with bread, a few fillings, and one pan. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Vegetable", "Lunch"],
      cuisine: "american",
      ingredients: ["bread", "tomato", "bell-pepper", "lettuce", "cream-cheese"],
      qty: {"bread":"4 slices","tomato":"1","bell-pepper":"1","lettuce":"2 leaves","cream-cheese":"2 tbsp"},
      steps: ["Wash and slice lettuce and tomato and bell-pepper and pat the leaves dry.", "Toast 4 slices of bread in a dry pan over medium heat 1 to 2 minutes per side.", "Spread cream-cheese over the warm bread.", "Stack the fillings, close the sandwich, and press gently in the pan 1 minute per side before slicing."],
      source: {
        platform: 'YouTube Shorts',
        title: "Roasted Veggie & Burrata Sandwich #shorts",
        creator: "Yarin Danieli",
        url: "https://www.youtube.com/shorts/scyA6EDBKqc",
        creatorUrl: "https://www.youtube.com/@yarindanieli"
      },
      ...PHOTOS.chicken
    },
    {
      id: "IkMnFLemqoY",
      name: "Loaded Baked Potato Soup",
      description: "A gentle one-pot soup with softened aromatics and a clean finish. Inspired by a verified Shorts post.",
      minutes: 35,
      difficulty: "Medium",
      score: 4.8,
      tags: ["Comfort", "Soup"],
      cuisine: "american",
      ingredients: ["potato", "bacon", "cheddar", "milk", "onion"],
      qty: {"potato":"1 large","bacon":"3 strips","cheddar":"1/2 cup","milk":"1/2 cup","onion":"1"},
      steps: ["Dice onion and soften in 1 tbsp butter or oil over medium heat 4 to 5 minutes.", "Chop potato into small pieces and add them to the pot.", "Add 4 cups water or stock, bring to a gentle bubble, and simmer 8 to 12 minutes.", "Stir in 1/2 cup milk over low heat until warm, without boiling.", "Stir in cheddar a handful at a time until the soup turns creamy.", "Season with salt, ladle into bowls, and finish with scallion if available."],
      source: {
        platform: 'YouTube Shorts',
        title: "Loaded baked potato SOUP  #cooking #soup #cozy",
        creator: "Owen Han",
        url: "https://www.youtube.com/shorts/IkMnFLemqoY",
        creatorUrl: "https://www.youtube.com/@owen.han"
      },
      ...PHOTOS.ramen
    },
    {
      id: "4vwLHaijMxs",
      name: "Cheesy Tomato Egg Breakfast",
      description: "A simple egg forward breakfast with clear doneness cues. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Breakfast", "One pan"],
      cuisine: "simple",
      ingredients: ["egg", "tomato", "cheddar", "oil", "salt"],
      qty: {"egg":"2","tomato":"1","cheddar":"1/2 cup","oil":"For cooking","salt":"To taste"},
      steps: ["Chop 1 tomato and warm it in an oiled pan over medium heat for 3 minutes until saucy.", "Crack 2 eggs into the pan and fry over medium heat 2 to 3 minutes, until the whites are set.", "Scatter cheddar over the hot eggs and cover the pan for 30 seconds to melt.", "Season with salt and serve right away."],
      source: {
        platform: 'YouTube Shorts',
        title: "One Pan Cheesy Tomato & Egg Breakfast 🍅🍳 #breakfast #egg #shorts",
        creator: "SimpleCooking",
        url: "https://www.youtube.com/shorts/4vwLHaijMxs",
        creatorUrl: "https://www.youtube.com/@SimpleCookingD"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "lr7r8u9yJlM",
      name: "Spicy Chicken Joy",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Chicken", "Spicy"],
      cuisine: "simple",
      ingredients: ["chicken", "flour", "chili-flakes", "oil", "salt"],
      qty: {"chicken":"10 oz","flour":"1/2 cup","chili-flakes":"1/2 tsp","oil":"For cooking","salt":"To taste"},
      steps: ["Pat 10 oz chicken dry, season with salt, and sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Coat the protein lightly in flour just before searing for a crisp edge.", "Stir in chili-flakes with 2 tbsp water and simmer 1 minute until glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Spicy Chicken Joy #shorts #jollibee",
        creator: "Derek Chen",
        url: "https://www.youtube.com/shorts/lr7r8u9yJlM",
        creatorUrl: "https://www.youtube.com/@derekkchen"
      },
      ...PHOTOS.chicken
    },
    {
      id: "wXrTrRwl0pA",
      name: "Salt Baked Chicken",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 30,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Two ingredients", "Juicy"],
      cuisine: "simple",
      ingredients: ["chicken", "salt", "oil"],
      qty: {"chicken":"10 oz","salt":"To taste","oil":"For cooking"},
      steps: ["Pat 10 oz chicken dry, season with salt, and sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Salt Baked Chicken 🐓 #salt #asmrcooking #chicken #recipe #cooking #asmr #food #chickenrecipe #usa",
        creator: "Tarif Tube",
        url: "https://www.youtube.com/shorts/wXrTrRwl0pA",
        creatorUrl: "https://www.youtube.com/@Tariftubetr"
      },
      ...PHOTOS.chicken
    },
    {
      id: "Acpv5KdC9Fo",
      name: "Easy Egg Sandwich",
      description: "A stacked lunch that comes together with bread, a few fillings, and one pan. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Breakfast", "Fast"],
      cuisine: "american",
      ingredients: ["bread", "egg", "mayo", "salt"],
      qty: {"bread":"4 slices","egg":"2","mayo":"1 tbsp","salt":"To taste"},
      steps: ["Fry 2 eggs over medium heat 2 to 3 minutes until the whites are set, then season with salt.", "Toast 4 slices of bread in a dry pan over medium heat 1 to 2 minutes per side.", "Spread mayo over the warm bread.", "Stack the fillings, close the sandwich, and press gently in the pan 1 minute per side before slicing."],
      source: {
        platform: 'YouTube Shorts',
        title: "Easy and tasty egg sandwich #shorts",
        creator: "susmitar rannaghor",
        url: "https://www.youtube.com/shorts/Acpv5KdC9Fo",
        creatorUrl: "https://www.youtube.com/@susmitarrannaghor24"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "LwksxC5OXF0",
      name: "Best Tomato Soup",
      description: "A gentle one-pot soup with softened aromatics and a clean finish. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Soup", "Pantry"],
      cuisine: "simple",
      ingredients: ["tomato", "onion", "garlic", "milk", "butter"],
      qty: {"tomato":"1","onion":"1","garlic":"2 cloves","milk":"1/2 cup","butter":"1 tbsp"},
      steps: ["Dice onion and garlic and soften in 1 tbsp butter or oil over medium heat 4 to 5 minutes.", "Chop tomato into small pieces and add them to the pot.", "Add 4 cups water or stock, bring to a gentle bubble, and simmer 8 to 12 minutes.", "Stir in 1/2 cup milk over low heat until warm, without boiling.", "Season with salt, ladle into bowls, and finish with scallion if available."],
      source: {
        platform: 'YouTube Shorts',
        title: "This is the Best Tomato Soup | Quick and Easy Tomato Soup",
        creator: "Bowl To Soul",
        url: "https://www.youtube.com/shorts/LwksxC5OXF0",
        creatorUrl: "https://www.youtube.com/@Bowl2Soul"
      },
      ...PHOTOS.ramen
    },
    {
      id: "Uo5oDEBiZec",
      name: "Asian Garlic Noodles",
      description: "Slippery noodles, a quick pan sauce, and dinner in the time it takes to boil water. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Garlic", "Noodles"],
      cuisine: "chinese",
      ingredients: ["noodles", "garlic", "butter", "parmesan", "soy-sauce"],
      qty: {"noodles":"6 oz","garlic":"2 cloves","butter":"1 tbsp","parmesan":"2 tbsp","soy-sauce":"1 tbsp"},
      steps: ["Boil the noodles 8 to 10 minutes until just tender. Reserve 1/4 cup cooking water, then drain.", "Mince or slice garlic and keep it ready.", "Warm 1 tbsp butter in a pan over medium heat for 30 seconds. Add the aromatics and stir 30 seconds until fragrant.", "Stir in soy-sauce and cook 30 seconds to bloom the flavor.", "Add the noodles and toss 1 to 2 minutes, loosening with a splash of the reserved cooking water.", "Serve immediately."],
      source: {
        platform: 'YouTube Shorts',
        title: "Make Asian style garlic noodles using Italian pasta part 1 of 2",
        creator: "Alissa Nguyen",
        url: "https://www.youtube.com/shorts/Uo5oDEBiZec",
        creatorUrl: "https://www.youtube.com/@alissanguyen_"
      },
      ...PHOTOS.noodles
    },
    {
      id: "rH6bfi2SR0M",
      name: "Creamy Tomato Pasta",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Creamy", "Pasta"],
      cuisine: "simple",
      ingredients: ["macaroni", "tomato", "cream-cheese", "garlic", "parmesan"],
      qty: {"macaroni":"8 oz","tomato":"1","cream-cheese":"2 tbsp","garlic":"2 cloves","parmesan":"2 tbsp"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Mince or dice garlic and soften in 1 tbsp oil or butter over medium heat for 2 minutes.", "Chop 1 tomato and cook it in the same pan 3 to 4 minutes until it collapses into a sauce.", "Lower the heat and stir in cream-cheese and parmesan until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Creamy Tomato Pasta Recipe👆💫😍 #shorts #ytshorts #youtubeshorts #shortsfeed #shortsvideo #pasta",
        creator: "The Artistic Cook",
        url: "https://www.youtube.com/shorts/rH6bfi2SR0M",
        creatorUrl: "https://www.youtube.com/@theartisticcook"
      },
      ...PHOTOS.noodles
    },
    {
      id: "th8BcsT27yk",
      name: "Japanese Style Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Rice", "Japanese"],
      cuisine: "japanese",
      ingredients: ["rice", "egg", "onion", "garlic", "soy-sauce", "scallion"],
      qty: {"rice":"1 cup","egg":"2","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp","scallion":"2 tbsp"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften onion and garlic and scallion in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Finish with the remaining scallion or sesame seeds, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Japanese style fried rice 🌾 #shorts",
        creator: "Andy Cooks",
        url: "https://www.youtube.com/shorts/th8BcsT27yk",
        creatorUrl: "https://www.youtube.com/@andy_cooks"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "9eEr3_lxsxw",
      name: "Salmon Pot Rice",
      description: "Protein, rice, and pantry seasonings cooked in one pot with minimal cleanup. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.8,
      tags: ["One pot", "Salmon"],
      cuisine: "japanese",
      ingredients: ["salmon", "rice", "soy-sauce", "scallion", "butter"],
      qty: {"salmon":"6 oz","rice":"1 cup","soy-sauce":"1 tbsp","scallion":"2 tbsp","butter":"1 tbsp"},
      steps: ["Rinse 1 cup rice until the water runs clear, then drain it well.", "Pat 6 oz salmon dry and sear skin side down 4 minutes, then flip 2 minutes, until 145°F / 63°C.", "Add scallion to the same pot and soften over medium heat for 2 minutes.", "Add the rice and 1 1/2 cups water, then bring it to a boil over high heat.", "Stir in soy-sauce, lower the heat, cover, and simmer gently for 12 minutes.", "Rest covered off the heat 5 minutes, then fluff with a fork and serve."],
      source: {
        platform: 'YouTube Shorts',
        title: "I'll make you Salmon pot rice 🍣",
        creator: "유메 YUME",
        url: "https://www.youtube.com/shorts/9eEr3_lxsxw",
        creatorUrl: "https://www.youtube.com/@rubyumee"
      },
      ...PHOTOS.rice
    },
    {
      id: "vzwHNLxB8iI",
      name: "Italian Sandwich",
      description: "A stacked lunch that comes together with bread, a few fillings, and one pan. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Deli style", "Lunch"],
      cuisine: "american",
      ingredients: ["bread", "ham", "lettuce", "tomato", "mayo", "parmesan"],
      qty: {"bread":"4 slices","ham":"2 slices","lettuce":"2 leaves","tomato":"1","mayo":"1 tbsp","parmesan":"2 tbsp"},
      steps: ["Wash and slice lettuce and tomato and pat the leaves dry.", "Toast 4 slices of bread in a dry pan over medium heat 1 to 2 minutes per side.", "Spread mayo over the warm bread.", "Add parmesan while the bread is hot so it softens.", "Stack the fillings, close the sandwich, and press gently in the pan 1 minute per side before slicing."],
      source: {
        platform: 'YouTube Shorts',
        title: "Craving an insane Italian sandwich… #cooking #cookingshorts #shorts #asmr #sandwich #recipe",
        creator: "theredbowl",
        url: "https://www.youtube.com/shorts/vzwHNLxB8iI",
        creatorUrl: "https://www.youtube.com/@theredbowlofficial"
      },
      ...PHOTOS.chicken
    },
    {
      id: "MZyURCylDec",
      name: "Baked Salmon Bowl",
      description: "A balanced rice bowl with protein, crunch, and a simple sauce. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.8,
      tags: ["High protein", "Bowl"],
      cuisine: "simple",
      ingredients: ["salmon", "rice", "cucumber", "soy-sauce", "butter"],
      qty: {"salmon":"6 oz","rice":"1 cup","cucumber":"1/2 cup","soy-sauce":"1 tbsp","butter":"1 tbsp"},
      steps: ["Cook 1 cup rice according to the package, then fluff and keep it warm.", "Pat 6 oz salmon dry and sear skin side down 4 minutes, then flip 2 minutes, until 145°F / 63°C.", "Slice or chop cucumber into bite size pieces.", "Pile the warm rice into bowls and arrange the protein and vegetables on top.", "Drizzle with soy-sauce and sprinkle with sesame seeds if using."],
      source: {
        platform: 'YouTube Shorts',
        title: "Baked Salmon Bowl #shorts",
        creator: "albert_cancook",
        url: "https://www.youtube.com/shorts/MZyURCylDec",
        creatorUrl: "https://www.youtube.com/@albert_cancook"
      },
      ...PHOTOS.rice
    },
    {
      id: "AdrDNhsh9Iw",
      name: "One Pot Pasta",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.7,
      tags: ["One pot", "Pasta"],
      cuisine: "simple",
      ingredients: ["macaroni", "tomato", "garlic", "onion", "parmesan"],
      qty: {"macaroni":"8 oz","tomato":"1","garlic":"2 cloves","onion":"1","parmesan":"2 tbsp"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Mince or dice garlic and onion and soften in 1 tbsp oil or butter over medium heat for 2 minutes.", "Chop 1 tomato and cook it in the same pan 3 to 4 minutes until it collapses into a sauce.", "Lower the heat and stir in parmesan until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "30 minute One pot pasta easy recipe for dinner 🥗🍝 #quickmeal #onepotmeal #brainrot #usa #dinner",
        creator: "That Foodie Girl",
        url: "https://www.youtube.com/shorts/AdrDNhsh9Iw",
        creatorUrl: "https://www.youtube.com/@Thatfoodiegirll"
      },
      ...PHOTOS.noodles
    },
    {
      id: "N-CNFrS8ARQ",
      name: "Spam Musubi",
      description: "Hawaiian style rice and Spam with a crisp nori wrap. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Hawaiian", "Lunch"],
      cuisine: "hawaiian",
      ingredients: ["spam", "rice", "nori", "soy-sauce", "sesame-seeds"],
      qty: {"spam":"4 slices","rice":"1 cup","nori":"2 sheets","soy-sauce":"1 tbsp","sesame-seeds":"1 tsp"},
      steps: ["Cook 1 cup short grain rice according to the package, then let it steam covered 5 minutes.", "Slice Spam into 1/2 inch rectangles and sear in a dry pan over medium heat 2 minutes per side until browned.", "Wet your hands and press the warm rice into a small block the same size as the Spam.", "Wrap a strip of nori around the rice and Spam, pressing lightly so it seals.", "Brush with a little soy sauce and sprinkle with sesame seeds.", "Serve immediately, or chill 10 minutes for a cleaner slice."],
      source: {
        platform: 'YouTube Shorts',
        title: "Spam Musubi!?!",
        creator: "Cooking With Lynja",
        url: "https://www.youtube.com/shorts/N-CNFrS8ARQ",
        creatorUrl: "https://www.youtube.com/@cookingwithlynja"
      },
      ...PHOTOS.rice
    },
    {
      id: "PYgo-L-NVyg",
      name: "Egg Sandwich Hack",
      description: "A stacked lunch that comes together with bread, a few fillings, and one pan. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Breakfast", "Fast"],
      cuisine: "american",
      ingredients: ["bread", "egg", "cheddar", "butter"],
      qty: {"bread":"4 slices","egg":"2","cheddar":"1/2 cup","butter":"1 tbsp"},
      steps: ["Fry 2 eggs over medium heat 2 to 3 minutes until the whites are set, then season with salt.", "Toast 4 slices of bread in a dry pan over medium heat 1 to 2 minutes per side.", "Spread butter over the warm bread.", "Add cheddar while the bread is hot so it softens.", "Stack the fillings, close the sandwich, and press gently in the pan 1 minute per side before slicing."],
      source: {
        platform: 'YouTube Shorts',
        title: "Breakfast Egg Sandwich Hack | One Pan Egg Toast | Healthy Egg sandwich #shorts #eggsandwich",
        creator: "Pakladies",
        url: "https://www.youtube.com/shorts/PYgo-L-NVyg",
        creatorUrl: "https://www.youtube.com/@Pakladies"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "J6kVBk7B0G0",
      name: "Cheesy Garlic Potato Bites",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Cheesy", "Snack"],
      cuisine: "american",
      ingredients: ["potato", "cheddar", "garlic", "flour", "oil"],
      qty: {"potato":"1 large","cheddar":"1/2 cup","garlic":"2 cloves","flour":"1/2 cup","oil":"For cooking"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Toss the pieces with 1/2 cup flour and a pinch of salt, shaking off the excess.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Mince the garlic and toss it with the hot pieces off the heat for 30 seconds.", "Sprinkle with cheddar while hot and let it melt for 30 seconds.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Cheesy Garlic Potato Bites Fried #recipe #easyrecipe #food",
        creator: "Kelsey Deleshaw",
        url: "https://www.youtube.com/shorts/J6kVBk7B0G0",
        creatorUrl: "https://www.youtube.com/@KelseyDeleshaw"
      },
      ...PHOTOS.chicken
    },
    {
      id: "jBW2BZg88C4",
      name: "Street Style Egg Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Street style", "Eggs"],
      cuisine: "chinese",
      ingredients: ["rice", "egg", "onion", "garlic", "soy-sauce", "oil"],
      qty: {"rice":"1 cup","egg":"2","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften onion and garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Street style Egg Fried Rice Recipe #shorts #food #recipe",
        creator: "Crispy Bites India",
        url: "https://www.youtube.com/shorts/jBW2BZg88C4",
        creatorUrl: "https://www.youtube.com/@CrispyBitesIndia"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "GNiHfKCdyis",
      name: "Leftover Rice Recipe",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Leftovers", "Fast"],
      cuisine: "simple",
      ingredients: ["rice", "egg", "garlic", "soy-sauce", "scallion"],
      qty: {"rice":"1 cup","egg":"2","garlic":"2 cloves","soy-sauce":"1 tbsp","scallion":"2 tbsp"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften garlic and scallion in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Finish with the remaining scallion or sesame seeds, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Leftover Rice Recipe #shorts #recipe #asmr",
        creator: "The Flavour Studio",
        url: "https://www.youtube.com/shorts/GNiHfKCdyis",
        creatorUrl: "https://www.youtube.com/@TheFlavrStudio"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "o49lFmAwR9o",
      name: "Potato Pillow",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Medium",
      score: 4.5,
      tags: ["Crispy", "Snack"],
      cuisine: "american",
      ingredients: ["potato", "bread", "egg", "oil"],
      qty: {"potato":"1 large","bread":"4 slices","egg":"2","oil":"For cooking"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Beat 2 eggs and dip the floured pieces briefly so the coating sticks.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Potato Pillow #shorts #potato #snacks #viral #viralrecipe",
        creator: "Homestyle Cuisine with Ritu",
        url: "https://www.youtube.com/shorts/o49lFmAwR9o",
        creatorUrl: "https://www.youtube.com/@homestylecuisinewithritu"
      },
      ...PHOTOS.chicken
    },
    {
      id: "3xZcU5EgWXs",
      name: "Two Ingredient Potato Sticks",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Two ingredients", "Crispy"],
      cuisine: "simple",
      ingredients: ["potato", "oil", "salt"],
      qty: {"potato":"1 large","oil":"For cooking","salt":"To taste"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "2 ingredient Crispy Potato Sticks by @ALOi23 #shorts",
        creator: "Shunkiwii",
        url: "https://www.youtube.com/shorts/3xZcU5EgWXs",
        creatorUrl: "https://www.youtube.com/@Shunkiwii"
      },
      ...PHOTOS.chicken
    },
    {
      id: "bTrwNU7eYeI",
      name: "Okonomiyaki",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Medium",
      score: 4.7,
      tags: ["Japanese", "Savory pancake"],
      cuisine: "japanese",
      ingredients: ["cabbage", "egg", "flour", "bacon", "scallion", "soy-sauce"],
      qty: {"cabbage":"2 cups","egg":"2","flour":"1/2 cup","bacon":"3 strips","scallion":"2 tbsp","soy-sauce":"1 tbsp"},
      steps: ["Beat 2 eggs and scramble over low heat 2 to 3 minutes, stopping while still glossy.", "Coat the protein lightly in flour just before searing for a crisp edge.", "Add scallion to the pan and cook over medium heat 2 minutes until fragrant.", "Stir in soy-sauce with 2 tbsp water and simmer 1 minute until glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Okonomiyaki! One of my favorite snacks/meals. So good!! #okonomiyaki #japanesefood #japan #recipe",
        creator: "Mama Lyd",
        url: "https://www.youtube.com/shorts/bTrwNU7eYeI",
        creatorUrl: "https://www.youtube.com/@MamaLydx4"
      },
      ...PHOTOS.bowl
    },
    {
      id: "eZ_FeVl8fpE",
      name: "Chicken Bhuna Masala",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 30,
      difficulty: "Medium",
      score: 4.7,
      tags: ["Spiced", "Chicken"],
      cuisine: "simple",
      ingredients: ["chicken", "onion", "tomato", "curry-powder", "garlic", "ginger", "oil"],
      qty: {"chicken":"10 oz","onion":"1","tomato":"1","curry-powder":"1 tbsp","garlic":"2 cloves","ginger":"1 tsp","oil":"For cooking"},
      steps: ["Pat 10 oz chicken dry, season with salt, and sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add garlic and onion and ginger to the pan and cook over medium heat 2 minutes until fragrant.", "Stir in curry-powder with 2 tbsp water and simmer 1 minute until glossy.", "Chop 1 tomato and simmer it in the pan sauce for 3 minutes until soft.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Chicken Bhuna Masala Recipe ⬆️💫😍 #shorts #youtubeshorts",
        creator: "The Artistic Cook",
        url: "https://www.youtube.com/shorts/eZ_FeVl8fpE",
        creatorUrl: "https://www.youtube.com/@theartisticcook"
      },
      ...PHOTOS.curry
    },
    {
      id: "mbIBtj0L_qU",
      name: "Skillet Potato Wrap",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.5,
      tags: ["Wrap", "Vegan"],
      cuisine: "simple",
      ingredients: ["tortillas", "potato", "tofu", "bell-pepper", "oil"],
      qty: {"tortillas":"2","potato":"1 large","tofu":"7 oz","bell-pepper":"1","oil":"For cooking"},
      steps: ["Press 7 oz tofu 10 minutes, cube it, and sear over medium-high heat 3 to 4 minutes per side until crisp.", "Add bell-pepper to the pan and cook over medium heat 2 minutes until fragrant.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Vegan Skillet Potato Wrap with Pesto and Smoked Tofu #easyvegan #lunch #shorts",
        creator: "Ahmad Noori",
        url: "https://www.youtube.com/shorts/mbIBtj0L_qU",
        creatorUrl: "https://www.youtube.com/@dr.vegann"
      },
      ...PHOTOS.chicken
    },
    {
      id: "6cnidYvaYYI",
      name: "One Pot Chicken and Rice",
      description: "Protein, rice, and pantry seasonings cooked in one pot with minimal cleanup. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.8,
      tags: ["One pot", "Low dishes"],
      cuisine: "simple",
      ingredients: ["chicken", "rice", "onion", "garlic", "oil", "salt"],
      qty: {"chicken":"10 oz","rice":"1 cup","onion":"1","garlic":"2 cloves","oil":"For cooking","salt":"To taste"},
      steps: ["Rinse 1 cup rice until the water runs clear, then drain it well.", "Season 10 oz chicken and sear in an oiled pot over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add onion and garlic to the same pot and soften over medium heat for 2 minutes.", "Add the rice and 1 1/2 cups water, then bring it to a boil over high heat.", "Stir in salt, lower the heat, cover, and simmer gently for 12 minutes.", "Rest covered off the heat 5 minutes, then fluff with a fork and serve."],
      source: {
        platform: 'YouTube Shorts',
        title: "One Pot Chicken & Rice for those that hate doing dishes",
        creator: "TIFFYCOOKS",
        url: "https://www.youtube.com/shorts/6cnidYvaYYI",
        creatorUrl: "https://www.youtube.com/@tiffyycooks"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "rJOT2017z6Q",
      name: "15 Minute Pasta",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Fast", "Pasta"],
      cuisine: "simple",
      ingredients: ["macaroni", "tomato", "garlic", "parmesan", "oil"],
      qty: {"macaroni":"8 oz","tomato":"1","garlic":"2 cloves","parmesan":"2 tbsp","oil":"For cooking"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Mince or dice garlic and soften in 1 tbsp oil or butter over medium heat for 2 minutes.", "Chop 1 tomato and cook it in the same pan 3 to 4 minutes until it collapses into a sauce.", "Lower the heat and stir in parmesan until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "The BEST 15 minutes PASTA  😍 #Shorts",
        creator: "amateurprochef",
        url: "https://www.youtube.com/shorts/rJOT2017z6Q",
        creatorUrl: "https://www.youtube.com/@AmateurProChef"
      },
      ...PHOTOS.noodles
    },
    {
      id: "vn-Z1C8yHrA",
      name: "Cheesy Breadsticks",
      description: "Crisp bread and a fast topping for a no-fuss breakfast or side. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Cheesy", "Side"],
      cuisine: "american",
      ingredients: ["bread", "cheddar", "garlic", "butter", "parsley"],
      qty: {"bread":"4 slices","cheddar":"1/2 cup","garlic":"2 cloves","butter":"1 tbsp","parsley":"1 tbsp"},
      steps: ["Toast 2 slices of bread until golden and crisp, about 2 minutes.", "Mince garlic and soften in butter over low heat for 2 minutes.", "Spread or scatter butter and cheddar and parsley over the hot toast.", "Add the egg or avocado, season, and serve right away."],
      source: {
        platform: 'YouTube Shorts',
        title: "viral cheesy breadsticks recipe 🧀🥖 #cooking #recipe #food #cheese #easyrecipe #shorts #asmrfood",
        creator: "Ashley Markle Eats",
        url: "https://www.youtube.com/shorts/vn-Z1C8yHrA",
        creatorUrl: "https://www.youtube.com/@ashleymarkleeats"
      },
      ...PHOTOS.noodles
    },
    {
      id: "uBHBicklO2M",
      name: "15 Minute Crispy Fried Tofu",
      description: "Crisp edged tofu with a quick pan sauce and pantry aromatics. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Crispy", "Tofu"],
      cuisine: "simple",
      ingredients: ["tofu", "flour", "oil", "salt"],
      qty: {"tofu":"7 oz","flour":"1/2 cup","oil":"For cooking","salt":"To taste"},
      steps: ["Press 7 oz tofu 10 minutes under a weight, then cut it into even cubes.", "Toss the tofu with 1/2 cup flour and shake off the excess.", "Heat 2 tbsp oil in a pan over medium-high heat and sear the tofu 3 to 4 minutes per side until crisp.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "15 Minute Crispy Fried Tofu",
        creator: "Thee Burger Dude",
        url: "https://www.youtube.com/shorts/uBHBicklO2M",
        creatorUrl: "https://www.youtube.com/@TheeBurgerDude"
      },
      ...PHOTOS.bowl
    },
    {
      id: "XW-7uW8xb80",
      name: "Easy Chicken Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Chicken", "Leftovers"],
      cuisine: "simple",
      ingredients: ["chicken", "rice", "egg", "onion", "garlic", "soy-sauce", "oil"],
      qty: {"chicken":"10 oz","rice":"1 cup","egg":"2","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Season 10 oz chicken with salt. Sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C, then slice small.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften onion and garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Easy Chicken Fried Rice 😍#shorts #trending #chicken",
        creator: "Foodies Food Court",
        url: "https://www.youtube.com/shorts/XW-7uW8xb80",
        creatorUrl: "https://www.youtube.com/@foodiesfood_courtt"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "FElNspivFdI",
      name: "Viral Salmon Bowl",
      description: "A balanced rice bowl with protein, crunch, and a simple sauce. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.8,
      tags: ["High protein", "Bowl"],
      cuisine: "simple",
      ingredients: ["salmon", "rice", "cucumber", "avocado", "soy-sauce"],
      qty: {"salmon":"6 oz","rice":"1 cup","cucumber":"1/2 cup","avocado":"1","soy-sauce":"1 tbsp"},
      steps: ["Cook 1 cup rice according to the package, then fluff and keep it warm.", "Pat 6 oz salmon dry and sear skin side down 4 minutes, then flip 2 minutes, until 145°F / 63°C.", "Slice or chop cucumber and avocado into bite size pieces.", "Pile the warm rice into bowls and arrange the protein and vegetables on top.", "Drizzle with soy-sauce and sprinkle with sesame seeds if using."],
      source: {
        platform: 'YouTube Shorts',
        title: "My VIRAL salmon bowl",
        creator: "Parsley & Prosecco",
        url: "https://www.youtube.com/shorts/FElNspivFdI",
        creatorUrl: "https://www.youtube.com/@Parsleyandprosecco"
      },
      ...PHOTOS.rice
    },
    {
      id: "OFYQNGIUdTI",
      name: "Garlic Butter Potato Pops",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Garlic", "Snack"],
      cuisine: "american",
      ingredients: ["potato", "butter", "garlic", "parmesan", "oil"],
      qty: {"potato":"1 large","butter":"1 tbsp","garlic":"2 cloves","parmesan":"2 tbsp","oil":"For cooking"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Mince the garlic and toss it with the hot pieces off the heat for 30 seconds.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "GARLIC BUTTER POTATO POPS #recipe #recipes #food #potato #potatoes #garlic #butter #snack #snacks",
        creator: "Jacob King",
        url: "https://www.youtube.com/shorts/OFYQNGIUdTI",
        creatorUrl: "https://www.youtube.com/@_jacobking"
      },
      ...PHOTOS.chicken
    },
    {
      id: "obN1Ie5r9gU",
      name: "Healthy Rice Bowl",
      description: "A balanced rice bowl with protein, crunch, and a simple sauce. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Vegetable", "Lunch"],
      cuisine: "simple",
      ingredients: ["rice", "tofu", "cucumber", "carrot", "sesame-seeds", "soy-sauce"],
      qty: {"rice":"1 cup","tofu":"7 oz","cucumber":"1/2 cup","carrot":"1","sesame-seeds":"1 tsp","soy-sauce":"1 tbsp"},
      steps: ["Cook 1 cup rice according to the package, then fluff and keep it warm.", "Slice or chop cucumber and carrot into bite size pieces.", "Pile the warm rice into bowls and arrange the protein and vegetables on top.", "Drizzle with soy-sauce and sprinkle with sesame seeds if using."],
      source: {
        platform: 'YouTube Shorts',
        title: "Quick & Healthy Rice Bowl Recipe | 15-Min Lunch Idea | Veg + High Protein 🌱🍚",
        creator: "Home Cook Diary | Easy Recipes & Cooking Tips !",
        url: "https://www.youtube.com/shorts/obN1Ie5r9gU",
        creatorUrl: "https://www.youtube.com/@LatikaPalashJadhav"
      },
      ...PHOTOS.bowl
    },
    {
      id: "l0hKaoOIXyA",
      name: "Kimchi Jjigae",
      description: "A gentle one-pot soup with softened aromatics and a clean finish. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Korean", "One pot"],
      cuisine: "korean",
      ingredients: ["kimchi", "tofu", "onion", "garlic", "gochujang", "scallion"],
      qty: {"kimchi":"1 cup","tofu":"7 oz","onion":"1","garlic":"2 cloves","gochujang":"1 tbsp","scallion":"2 tbsp"},
      steps: ["Dice onion and garlic and scallion and soften in 1 tbsp butter or oil over medium heat 4 to 5 minutes.", "Chop 1 cup kimchi and stir it into the pot for 2 minutes.", "Cube 7 oz tofu and add it near the end so it stays tender.", "Add 4 cups water or stock, bring to a gentle bubble, and simmer 8 to 12 minutes.", "Season with salt, ladle into bowls, and finish with scallion if available."],
      source: {
        platform: 'YouTube Shorts',
        title: "Learning Asian Dishes: Kimchi Jjigae #shorts #sundubujjigae #tofu #kimchi #koreanfood #foodie",
        creator: "Aleisha Hander",
        url: "https://www.youtube.com/shorts/l0hKaoOIXyA",
        creatorUrl: "https://www.youtube.com/@Aleisha.Yanning"
      },
      ...PHOTOS.kimchi
    },
    {
      id: "hvZs62R3VQg",
      name: "Creamy Tomato Cheese Pasta",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Creamy", "Pasta"],
      cuisine: "simple",
      ingredients: ["macaroni", "tomato", "cream-cheese", "parmesan", "garlic"],
      qty: {"macaroni":"8 oz","tomato":"1","cream-cheese":"2 tbsp","parmesan":"2 tbsp","garlic":"2 cloves"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Mince or dice garlic and soften in 1 tbsp oil or butter over medium heat for 2 minutes.", "Chop 1 tomato and cook it in the same pan 3 to 4 minutes until it collapses into a sauce.", "Lower the heat and stir in cream-cheese and parmesan until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "The ultimate Creamy tomato & mozzarella pasta recipe",
        creator: "Cooking shorts",
        url: "https://www.youtube.com/shorts/hvZs62R3VQg",
        creatorUrl: "https://www.youtube.com/@cookingishorts"
      },
      ...PHOTOS.noodles
    },
    {
      id: "NarYaExBW-k",
      name: "Ground Beef Rice Bowls",
      description: "A balanced rice bowl with protein, crunch, and a simple sauce. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.7,
      tags: ["High protein", "Bowl"],
      cuisine: "simple",
      ingredients: ["ground-beef", "rice", "onion", "egg", "soy-sauce"],
      qty: {"ground-beef":"6 oz","rice":"1 cup","onion":"1","egg":"2","soy-sauce":"1 tbsp"},
      steps: ["Cook 1 cup rice according to the package, then fluff and keep it warm.", "Brown 6 oz ground beef over medium-high heat 5 minutes, then break it into small pieces.", "Fry 2 eggs over medium heat 2 to 3 minutes until the whites are set.", "Pile the warm rice into bowls and arrange the protein and vegetables on top.", "Drizzle with soy-sauce and sprinkle with sesame seeds if using."],
      source: {
        platform: 'YouTube Shorts',
        title: "Easy & Healthy Ground Beef Rice Bowls",
        creator: "Kwokspots",
        url: "https://www.youtube.com/shorts/NarYaExBW-k",
        creatorUrl: "https://www.youtube.com/@kwokspots"
      },
      ...PHOTOS.teriyaki
    },
    {
      id: "kGey3ib2u9U",
      name: "Garlic Basil Pasta",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Garlic", "Fast"],
      cuisine: "simple",
      ingredients: ["macaroni", "garlic", "oil", "parmesan", "parsley"],
      qty: {"macaroni":"8 oz","garlic":"2 cloves","oil":"For cooking","parmesan":"2 tbsp","parsley":"1 tbsp"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Mince or dice garlic and soften in 1 tbsp oil or butter over medium heat for 2 minutes.", "Lower the heat and stir in parmesan until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Simple yet incredible pasta recipe - olive oil infused with Garlic and basil#shorts#shortsfeed",
        creator: "Let's Cook & Stir Stories",
        url: "https://www.youtube.com/shorts/kGey3ib2u9U",
        creatorUrl: "https://www.youtube.com/@letscook_4you"
      },
      ...PHOTOS.noodles
    },
    {
      id: "oN1JUEtTSUo",
      name: "Shakshuka",
      description: "A simple egg forward breakfast with clear doneness cues. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Eggs", "One pan"],
      cuisine: "simple",
      ingredients: ["egg", "tomato", "onion", "bell-pepper", "oil"],
      qty: {"egg":"2","tomato":"1","onion":"1","bell-pepper":"1","oil":"For cooking"},
      steps: ["Chop 1 tomato and warm it in an oiled pan over medium heat for 3 minutes until saucy.", "Dice half an onion and soften it with the tomato or in a separate pan for 3 minutes.", "Crack 2 eggs into the pan and fry over medium heat 2 to 3 minutes, until the whites are set.", "Season with salt and serve right away."],
      source: {
        platform: 'YouTube Shorts',
        title: "Shakshuka | Easy Quick Healthy Breakfast Recipe👆💫😍 #ytshorts #shortsfeed #shorts #youtubeshorts",
        creator: "The Artistic Cook",
        url: "https://www.youtube.com/shorts/oN1JUEtTSUo",
        creatorUrl: "https://www.youtube.com/@theartisticcook"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "YVLFOAs-E7A",
      name: "Four Ingredient Egg Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Four ingredients", "Fast"],
      cuisine: "simple",
      ingredients: ["rice", "egg", "garlic", "oil", "salt"],
      qty: {"rice":"1 cup","egg":"2","garlic":"2 cloves","oil":"For cooking","salt":"To taste"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "EASY Egg Fried Rice | ONLY 4 INGREDIENTS 🔥",
        creator: "Katz Kitchen",
        url: "https://www.youtube.com/shorts/YVLFOAs-E7A",
        creatorUrl: "https://www.youtube.com/@katz__kitchen"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "pmzQH4NoUJI",
      name: "Crispy Cheesy Hashbrowns",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Breakfast", "Crispy"],
      cuisine: "american",
      ingredients: ["potato", "cheddar", "egg", "flour", "oil"],
      qty: {"potato":"1 large","cheddar":"1/2 cup","egg":"2","flour":"1/2 cup","oil":"For cooking"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Toss the pieces with 1/2 cup flour and a pinch of salt, shaking off the excess.", "Beat 2 eggs and dip the floured pieces briefly so the coating sticks.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Sprinkle with cheddar while hot and let it melt for 30 seconds.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "The Ultimate Crispy Cheesy Hashbrowns 🔥 (Full recipe in description & comments)",
        creator: "Ben Chelin",
        url: "https://www.youtube.com/shorts/pmzQH4NoUJI",
        creatorUrl: "https://www.youtube.com/@recipeincaption"
      },
      ...PHOTOS.chicken
    },
    {
      id: "6CgdhD_NSbk",
      name: "Spicy Fried Chicken",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 22,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Spicy", "Crispy"],
      cuisine: "simple",
      ingredients: ["chicken", "flour", "chili-flakes", "oil", "salt"],
      qty: {"chicken":"10 oz","flour":"1/2 cup","chili-flakes":"1/2 tsp","oil":"For cooking","salt":"To taste"},
      steps: ["Pat 10 oz chicken dry, season with salt, and sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Coat the protein lightly in flour just before searing for a crisp edge.", "Stir in chili-flakes with 2 tbsp water and simmer 1 minute until glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Spicy Fried Chicken 🥵 #friedchicken #spicy",
        creator: "Patrick Zeinali",
        url: "https://www.youtube.com/shorts/6CgdhD_NSbk",
        creatorUrl: "https://www.youtube.com/@patrickzeinali"
      },
      ...PHOTOS.chicken
    },
    {
      id: "qZ-rT0A7MgM",
      name: "Potato Net Cut Fry",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Medium",
      score: 4.5,
      tags: ["Fries", "Crispy"],
      cuisine: "american",
      ingredients: ["potato", "oil", "salt"],
      qty: {"potato":"1 large","oil":"For cooking","salt":"To taste"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Potato Net Cut Fry 🍟 #asmr #shorts #cooking",
        creator: "not a cook",
        url: "https://www.youtube.com/shorts/qZ-rT0A7MgM",
        creatorUrl: "https://www.youtube.com/@notacookofficial"
      },
      ...PHOTOS.chicken
    },
    {
      id: "9Yc5q3zoYhc",
      name: "One Pot Rice Cooker Meal",
      description: "Protein, rice, and pantry seasonings cooked in one pot with minimal cleanup. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.7,
      tags: ["One pot", "Rice cooker"],
      cuisine: "simple",
      ingredients: ["chicken", "rice", "onion", "garlic", "soy-sauce"],
      qty: {"chicken":"10 oz","rice":"1 cup","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp"},
      steps: ["Rinse 1 cup rice until the water runs clear, then drain it well.", "Season 10 oz chicken and sear in an oiled pot over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add onion and garlic to the same pot and soften over medium heat for 2 minutes.", "Add the rice and 1 1/2 cups water, then bring it to a boil over high heat.", "Stir in soy-sauce, lower the heat, cover, and simmer gently for 12 minutes.", "Rest covered off the heat 5 minutes, then fluff with a fork and serve."],
      source: {
        platform: 'YouTube Shorts',
        title: "One-Pot Rice Cooker Meal",
        creator: "Bento Club",
        url: "https://www.youtube.com/shorts/9Yc5q3zoYhc",
        creatorUrl: "https://www.youtube.com/@Bento_Club"
      },
      ...PHOTOS.rice
    },
    {
      id: "mdP-JfdgxMc",
      name: "10 Minute Miso Soup",
      description: "A gentle one-pot soup with softened aromatics and a clean finish. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Japanese", "Fast"],
      cuisine: "japanese",
      ingredients: ["miso", "tofu", "seaweed", "scallion"],
      qty: {"miso":"1 tbsp","tofu":"7 oz","seaweed":"1 sheet","scallion":"2 tbsp"},
      steps: ["Dice scallion and soften in 1 tbsp butter or oil over medium heat 4 to 5 minutes.", "Cube 7 oz tofu and add it near the end so it stays tender.", "Add 4 cups water or stock, bring to a gentle bubble, and simmer 8 to 12 minutes.", "Turn off the heat, then whisk 1 tbsp miso with a ladle of hot broth and stir it back in.", "Season with salt, ladle into bowls, and finish with scallion if available."],
      source: {
        platform: 'YouTube Shorts',
        title: "10 MINUTE MISO SOUP Anyone Can Make!",
        creator: "Two Plaid Aprons",
        url: "https://www.youtube.com/shorts/mdP-JfdgxMc",
        creatorUrl: "https://www.youtube.com/@TwoPlaidAprons"
      },
      ...PHOTOS.ramen
    },
    {
      id: "onoOH4xVJZ0",
      name: "Creamy Chicken Pasta",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Chicken", "Creamy"],
      cuisine: "simple",
      ingredients: ["chicken", "macaroni", "cream-cheese", "garlic", "parmesan"],
      qty: {"chicken":"10 oz","macaroni":"8 oz","cream-cheese":"2 tbsp","garlic":"2 cloves","parmesan":"2 tbsp"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Mince or dice garlic and soften in 1 tbsp oil or butter over medium heat for 2 minutes.", "Slice 10 oz chicken and sear over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C, then slice small.", "Lower the heat and stir in cream-cheese and parmesan until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Creamy Chicken Pasta Recipe | Easy & Delicious!!😋 #shorts #asmr #pastarecipe #food",
        creator: "Kitchen Chord",
        url: "https://www.youtube.com/shorts/onoOH4xVJZ0",
        creatorUrl: "https://www.youtube.com/@KitchenChord"
      },
      ...PHOTOS.noodles
    },
    {
      id: "E7mqDpHk3A0",
      name: "Garlic Noodles on Repeat",
      description: "Slippery noodles, a quick pan sauce, and dinner in the time it takes to boil water. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Garlic", "Noodles"],
      cuisine: "chinese",
      ingredients: ["noodles", "garlic", "butter", "soy-sauce", "scallion"],
      qty: {"noodles":"6 oz","garlic":"2 cloves","butter":"1 tbsp","soy-sauce":"1 tbsp","scallion":"2 tbsp"},
      steps: ["Boil the noodles 8 to 10 minutes until just tender. Reserve 1/4 cup cooking water, then drain.", "Mince or slice garlic and scallion and keep it ready.", "Warm 1 tbsp butter in a pan over medium heat for 30 seconds. Add the aromatics and stir 30 seconds until fragrant.", "Stir in soy-sauce and cook 30 seconds to bloom the flavor.", "Add the noodles and toss 1 to 2 minutes, loosening with a splash of the reserved cooking water.", "Serve immediately."],
      source: {
        platform: 'YouTube Shorts',
        title: "Garlic Noodles You'll Make on Repeat!",
        creator: "Alissa Nguyen",
        url: "https://www.youtube.com/shorts/E7mqDpHk3A0",
        creatorUrl: "https://www.youtube.com/@alissanguyen_"
      },
      ...PHOTOS.noodles
    },
    {
      id: "gAzxKqNe1rc",
      name: "Hawaiian Garlic Shrimp",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Hawaiian", "Garlic"],
      cuisine: "hawaiian",
      ingredients: ["shrimp", "butter", "garlic", "lemon", "oil"],
      qty: {"shrimp":"8 oz","butter":"1 tbsp","garlic":"2 cloves","lemon":"1","oil":"For cooking"},
      steps: ["Peel 8 oz shrimp and cook over high heat 1 to 2 minutes per side until pink and firm.", "Add garlic to the pan and cook over medium heat 2 minutes until fragrant.", "Finish with 1 tbsp butter, swirling until the sauce looks glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Hawaiian Garlic Shrimp #recipe #cooking #shorts #30minutemeals",
        creator: "Derek Chen",
        url: "https://www.youtube.com/shorts/gAzxKqNe1rc",
        creatorUrl: "https://www.youtube.com/@derekkchen"
      },
      ...PHOTOS.chicken
    },
    {
      id: "pNGrkoCQqDg",
      name: "Breakfast Potatoes",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Breakfast", "Skillet"],
      cuisine: "american",
      ingredients: ["potato", "onion", "bell-pepper", "oil", "salt"],
      qty: {"potato":"1 large","onion":"1","bell-pepper":"1","oil":"For cooking","salt":"To taste"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "How to Make $1 Breakfast Potatoes #shorts",
        creator: "ChefRonCooks",
        url: "https://www.youtube.com/shorts/pNGrkoCQqDg",
        creatorUrl: "https://www.youtube.com/@Chefroncooks"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "k6eL7fN3Gzw",
      name: "Onion Potato Sandwich",
      description: "A stacked lunch that comes together with bread, a few fillings, and one pan. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Vegetarian", "Lunch"],
      cuisine: "american",
      ingredients: ["bread", "potato", "onion", "cheddar", "butter"],
      qty: {"bread":"4 slices","potato":"1 large","onion":"1","cheddar":"1/2 cup","butter":"1 tbsp"},
      steps: ["Boil 1 large diced potato 8 minutes until tender, then drain and pat dry.", "Slice half an onion and soften it in a lightly oiled pan over medium heat 4 minutes.", "Toast 4 slices of bread in a dry pan over medium heat 1 to 2 minutes per side.", "Spread butter over the warm bread.", "Add cheddar while the bread is hot so it softens.", "Stack the fillings, close the sandwich, and press gently in the pan 1 minute per side before slicing."],
      source: {
        platform: 'YouTube Shorts',
        title: "Caramelised onion & potato sandwich 🥪 easy vegetarian sandwich recipe",
        creator: "Dining with Dhoot",
        url: "https://www.youtube.com/shorts/k6eL7fN3Gzw",
        creatorUrl: "https://www.youtube.com/@diningwithdhoot"
      },
      ...PHOTOS.chicken
    },
    {
      id: "yXvJW2Wn9Us",
      name: "Best Way To Make Shrimp",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Shrimp", "Fast"],
      cuisine: "simple",
      ingredients: ["shrimp", "butter", "garlic", "lemon", "black-pepper"],
      qty: {"shrimp":"8 oz","butter":"1 tbsp","garlic":"2 cloves","lemon":"1","black-pepper":"1/2 tsp"},
      steps: ["Peel 8 oz shrimp and cook over high heat 1 to 2 minutes per side until pink and firm.", "Add garlic to the pan and cook over medium heat 2 minutes until fragrant.", "Finish with 1 tbsp butter, swirling until the sauce looks glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "The Best Way To Make Shrimp",
        creator: "The Golden Balance",
        url: "https://www.youtube.com/shorts/yXvJW2Wn9Us",
        creatorUrl: "https://www.youtube.com/@thegoldenbalance"
      },
      ...PHOTOS.chicken
    },
    {
      id: "W3kraFogn5A",
      name: "Vegetable Pulao",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Rice", "Vegetable"],
      cuisine: "simple",
      ingredients: ["rice", "onion", "carrot", "peas", "oil", "salt"],
      qty: {"rice":"1 cup","onion":"1","carrot":"1","peas":"1/2 cup","oil":"For cooking","salt":"To taste"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Dice and soften onion in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Vegetable Rice Recipe| Simple Veg Pulao #shorts",
        creator: "Cook with Shadab Arif",
        url: "https://www.youtube.com/shorts/W3kraFogn5A",
        creatorUrl: "https://www.youtube.com/@cookwithshadabarif"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "K_XxyBj4ixg",
      name: "Shrimp Pasta",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Shrimp", "Pasta"],
      cuisine: "simple",
      ingredients: ["shrimp", "macaroni", "garlic", "butter", "parmesan"],
      qty: {"shrimp":"8 oz","macaroni":"8 oz","garlic":"2 cloves","butter":"1 tbsp","parmesan":"2 tbsp"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Mince or dice garlic and soften in 1 tbsp oil or butter over medium heat for 2 minutes.", "Peel 8 oz shrimp and cook over high heat 1 to 2 minutes per side until pink and firm.", "Lower the heat and stir in parmesan until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Shrimp pasta 🦐✨ #shrimppasta #pasta #pastarecipe #easypasta #cookingpasta #cooking",
        creator: "Miranda",
        url: "https://www.youtube.com/shorts/K_XxyBj4ixg",
        creatorUrl: "https://www.youtube.com/@foodierandy"
      },
      ...PHOTOS.noodles
    },
    {
      id: "GIFiQR9tVFQ",
      name: "Restaurant Style Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Takeout style", "Fast"],
      cuisine: "chinese",
      ingredients: ["rice", "egg", "onion", "garlic", "soy-sauce", "oil"],
      qty: {"rice":"1 cup","egg":"2","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften onion and garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "FRIED RICE EXACTLY LIKE A RESTAURANT #SHORTS #FRIEDRICE",
        creator: "dimsimlim",
        url: "https://www.youtube.com/shorts/GIFiQR9tVFQ",
        creatorUrl: "https://www.youtube.com/@wokgod"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "g3sPQqd40E8",
      name: "Healthy Vegetable Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Vegetable", "Leftovers"],
      cuisine: "simple",
      ingredients: ["rice", "broccoli", "carrot", "egg", "garlic", "oil"],
      qty: {"rice":"1 cup","broccoli":"1 cup","carrot":"1","egg":"2","garlic":"2 cloves","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Healthy vegetable Fried Rice #shorts #friedrice #rice #healthy",
        creator: "khana peena recipe",
        url: "https://www.youtube.com/shorts/g3sPQqd40E8",
        creatorUrl: "https://www.youtube.com/@khanaPeenaRecipes"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "3g8bF-Afb_I",
      name: "One Pot Chicken and Rice",
      description: "Protein, rice, and pantry seasonings cooked in one pot with minimal cleanup. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.8,
      tags: ["One pot", "Comfort"],
      cuisine: "simple",
      ingredients: ["chicken", "rice", "onion", "garlic", "oil", "salt"],
      qty: {"chicken":"10 oz","rice":"1 cup","onion":"1","garlic":"2 cloves","oil":"For cooking","salt":"To taste"},
      steps: ["Rinse 1 cup rice until the water runs clear, then drain it well.", "Season 10 oz chicken and sear in an oiled pot over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add onion and garlic to the same pot and soften over medium heat for 2 minutes.", "Add the rice and 1 1/2 cups water, then bring it to a boil over high heat.", "Stir in salt, lower the heat, cover, and simmer gently for 12 minutes.", "Rest covered off the heat 5 minutes, then fluff with a fork and serve."],
      source: {
        platform: 'YouTube Shorts',
        title: "Make This Delicious Chicken & Rice in Just ONE Pot!",
        creator: "That Savage Kitchen",
        url: "https://www.youtube.com/shorts/3g8bF-Afb_I",
        creatorUrl: "https://www.youtube.com/@ThatSavageKitchen"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "KhPi6-zh7eY",
      name: "Five Minute Butter Garlic Pasta",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Fast", "Garlic"],
      cuisine: "simple",
      ingredients: ["macaroni", "butter", "garlic", "parmesan"],
      qty: {"macaroni":"8 oz","butter":"1 tbsp","garlic":"2 cloves","parmesan":"2 tbsp"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Mince or dice garlic and soften in 1 tbsp oil or butter over medium heat for 2 minutes.", "Lower the heat and stir in parmesan until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "5 Mins Butter Garlic Pasta Recipe 🫶🏻✨",
        creator: "Robin Rawat",
        url: "https://www.youtube.com/shorts/KhPi6-zh7eY",
        creatorUrl: "https://www.youtube.com/@robin_rawatt"
      },
      ...PHOTOS.noodles
    },
    {
      id: "5RsgecgOIv8",
      name: "Spam Musubi I Always Make",
      description: "Hawaiian style rice and Spam with a crisp nori wrap. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Hawaiian", "Lunch"],
      cuisine: "hawaiian",
      ingredients: ["spam", "rice", "nori", "soy-sauce", "sesame-seeds"],
      qty: {"spam":"4 slices","rice":"1 cup","nori":"2 sheets","soy-sauce":"1 tbsp","sesame-seeds":"1 tsp"},
      steps: ["Cook 1 cup short grain rice according to the package, then let it steam covered 5 minutes.", "Slice Spam into 1/2 inch rectangles and sear in a dry pan over medium heat 2 minutes per side until browned.", "Wet your hands and press the warm rice into a small block the same size as the Spam.", "Wrap a strip of nori around the rice and Spam, pressing lightly so it seals.", "Brush with a little soy sauce and sprinkle with sesame seeds.", "Serve immediately, or chill 10 minutes for a cleaner slice."],
      source: {
        platform: 'YouTube Shorts',
        title: "The SPAM Musubi I ALWAYS Make",
        creator: "Jeanelleats",
        url: "https://www.youtube.com/shorts/5RsgecgOIv8",
        creatorUrl: "https://www.youtube.com/@Jeanelleats"
      },
      ...PHOTOS.rice
    },
    {
      id: "sew6BNhyuRc",
      name: "Honey Garlic Chicken Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.8,
      tags: ["High protein", "Sticky"],
      cuisine: "simple",
      ingredients: ["chicken", "rice", "honey", "garlic", "egg", "soy-sauce"],
      qty: {"chicken":"10 oz","rice":"1 cup","honey":"1 tbsp","garlic":"2 cloves","egg":"2","soy-sauce":"1 tbsp"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Season 10 oz chicken with salt. Sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C, then slice small.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and honey and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Healthy High Protein Honey Garlic Chicken Fried Rice #highprotein #mealprep #healthyrecipes #foodie",
        creator: "Aussie Fitness",
        url: "https://www.youtube.com/shorts/sew6BNhyuRc",
        creatorUrl: "https://www.youtube.com/@_aussiefitness"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "KJnIbl8TMAY",
      name: "Chicken Noodle Soup",
      description: "A gentle one-pot soup with softened aromatics and a clean finish. Inspired by a verified Shorts post.",
      minutes: 30,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Soup", "Comfort"],
      cuisine: "simple",
      ingredients: ["chicken", "noodles", "carrot", "onion", "garlic", "ginger"],
      qty: {"chicken":"10 oz","noodles":"6 oz","carrot":"1","onion":"1","garlic":"2 cloves","ginger":"1 tsp"},
      steps: ["Dice onion and garlic and ginger and soften in 1 tbsp butter or oil over medium heat 4 to 5 minutes.", "Chop carrot into small pieces and add them to the pot.", "Add 10 oz chopped chicken and cook 4 minutes, until no pink remains.", "Add 4 cups water or stock, bring to a gentle bubble, and simmer 8 to 12 minutes.", "Add the noodles during the last 8 minutes of simmering and cook until tender.", "Season with salt, ladle into bowls, and finish with scallion if available."],
      source: {
        platform: 'YouTube Shorts',
        title: "The best Chicken Noodle Soup Recipe!!  #easyrecipes #soupseason",
        creator: "Chef Dwight Smith",
        url: "https://www.youtube.com/shorts/KJnIbl8TMAY",
        creatorUrl: "https://www.youtube.com/@ChefDwightSmith"
      },
      ...PHOTOS.ramen
    },
    {
      id: "c6KofJ1-eqk",
      name: "Kung Pao Chicken",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Medium",
      score: 4.8,
      tags: ["Chinese", "Spicy"],
      cuisine: "chinese",
      ingredients: ["chicken", "bell-pepper", "onion", "soy-sauce", "chili-flakes", "sesame-seeds"],
      qty: {"chicken":"10 oz","bell-pepper":"1","onion":"1","soy-sauce":"1 tbsp","chili-flakes":"1/2 tsp","sesame-seeds":"1 tsp"},
      steps: ["Pat 10 oz chicken dry, season with salt, and sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add onion and bell-pepper to the pan and cook over medium heat 2 minutes until fragrant.", "Stir in soy-sauce and chili-flakes with 2 tbsp water and simmer 1 minute until glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Kung Pao Chicken! | yummyrecipes | Chinese cuisine |",
        creator: "Yummy Recipes",
        url: "https://www.youtube.com/shorts/c6KofJ1-eqk",
        creatorUrl: "https://www.youtube.com/@yummyrecipes2055"
      },
      ...PHOTOS.chicken
    },
    {
      id: "I8tS2z_PCM0",
      name: "Chicken Fried Rice Better Than Takeout",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Takeout style", "Chicken"],
      cuisine: "chinese",
      ingredients: ["chicken", "rice", "egg", "onion", "garlic", "soy-sauce"],
      qty: {"chicken":"10 oz","rice":"1 cup","egg":"2","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Season 10 oz chicken with salt. Sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C, then slice small.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften onion and garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "CHICKEN FRIED RICE (better than takeout 🥡)",
        creator: "TIFFYCOOKS",
        url: "https://www.youtube.com/shorts/I8tS2z_PCM0",
        creatorUrl: "https://www.youtube.com/@tiffyycooks"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "_wisPmH0cpE",
      name: "Perfect Egg Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Eggs", "Leftovers"],
      cuisine: "simple",
      ingredients: ["rice", "egg", "garlic", "soy-sauce", "oil"],
      qty: {"rice":"1 cup","egg":"2","garlic":"2 cloves","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "This is how you make the perfect egg fried rice",
        creator: "Bit&Bunker",
        url: "https://www.youtube.com/shorts/_wisPmH0cpE",
        creatorUrl: "https://www.youtube.com/@BitandBunker"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "sQbdEy6lgas",
      name: "One Pot Chicken and Rice",
      description: "Protein, rice, and pantry seasonings cooked in one pot with minimal cleanup. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.7,
      tags: ["One pot", "Low dishes"],
      cuisine: "simple",
      ingredients: ["chicken", "rice", "onion", "garlic", "oil", "salt"],
      qty: {"chicken":"10 oz","rice":"1 cup","onion":"1","garlic":"2 cloves","oil":"For cooking","salt":"To taste"},
      steps: ["Rinse 1 cup rice until the water runs clear, then drain it well.", "Season 10 oz chicken and sear in an oiled pot over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add onion and garlic to the same pot and soften over medium heat for 2 minutes.", "Add the rice and 1 1/2 cups water, then bring it to a boil over high heat.", "Stir in salt, lower the heat, cover, and simmer gently for 12 minutes.", "Rest covered off the heat 5 minutes, then fluff with a fork and serve."],
      source: {
        platform: 'YouTube Shorts',
        title: "One Pot Chicken & Rice @nikhil.kamath",
        creator: "Rohit Ghosh",
        url: "https://www.youtube.com/shorts/sQbdEy6lgas",
        creatorUrl: "https://www.youtube.com/@RohitGhosh"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "W-vtL0VkfeE",
      name: "Garlic Butter Shrimp",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Shrimp", "Garlic"],
      cuisine: "simple",
      ingredients: ["shrimp", "butter", "garlic", "lemon", "parsley"],
      qty: {"shrimp":"8 oz","butter":"1 tbsp","garlic":"2 cloves","lemon":"1","parsley":"1 tbsp"},
      steps: ["Peel 8 oz shrimp and cook over high heat 1 to 2 minutes per side until pink and firm.", "Add garlic to the pan and cook over medium heat 2 minutes until fragrant.", "Finish with 1 tbsp butter, swirling until the sauce looks glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "How to make garlic butter shrimp #garlicbutter #shrimp",
        creator: "Kelly’s Clean Kitchen",
        url: "https://www.youtube.com/shorts/W-vtL0VkfeE",
        creatorUrl: "https://www.youtube.com/@kellyscleankitchenchef"
      },
      ...PHOTOS.chicken
    },
    {
      id: "XbpDPKnnFas",
      name: "Tortilla Egg Breakfast",
      description: "A simple egg forward breakfast with clear doneness cues. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Breakfast", "Fast"],
      cuisine: "simple",
      ingredients: ["tortillas", "egg", "cheddar", "onion"],
      qty: {"tortillas":"2","egg":"2","cheddar":"1/2 cup","onion":"1"},
      steps: ["Warm 2 tortillas in a dry pan for 30 seconds per side.", "Dice half an onion and soften it with the tomato or in a separate pan for 3 minutes.", "Crack 2 eggs into the pan and fry over medium heat 2 to 3 minutes, until the whites are set.", "Scatter cheddar over the hot eggs and cover the pan for 30 seconds to melt.", "Season with salt and serve right away."],
      source: {
        platform: 'YouTube Shorts',
        title: "Easy Tortilla Egg Breakfast #shorts",
        creator: "Toubkal",
        url: "https://www.youtube.com/shorts/XbpDPKnnFas",
        creatorUrl: "https://www.youtube.com/@toubkalco"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "xMbyBLbZotA",
      name: "Crispy Sauted Potatoes",
      description: "Crisp potato pieces with a short ingredient list and big texture. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Crispy", "Side"],
      cuisine: "simple",
      ingredients: ["potato", "oil", "garlic", "salt"],
      qty: {"potato":"1 large","oil":"For cooking","garlic":"2 cloves","salt":"To taste"},
      steps: ["Peel 1 large potato and cut it into even 1/2 inch pieces, then pat completely dry.", "Heat oil to 350°F / 175°C, or use a wide pan over medium-high heat with 1/2 inch of oil.", "Cook the pieces in batches 12 to 15 minutes, turning once, until deeply golden and crisp.", "Mince the garlic and toss it with the hot pieces off the heat for 30 seconds.", "Drain briefly on a rack, season with salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "The Best Crispy Sautéed Potatoes ! #shorts",
        creator: "Dished",
        url: "https://www.youtube.com/shorts/xMbyBLbZotA",
        creatorUrl: "https://www.youtube.com/@dishedit"
      },
      ...PHOTOS.chicken
    },
    {
      id: "2cttwUYt6d0",
      name: "Veg Cheese Grilled Sandwich",
      description: "A stacked lunch that comes together with bread, a few fillings, and one pan. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Cheesy", "Lunch"],
      cuisine: "american",
      ingredients: ["bread", "cheddar", "tomato", "onion", "butter"],
      qty: {"bread":"4 slices","cheddar":"1/2 cup","tomato":"1","onion":"1","butter":"1 tbsp"},
      steps: ["Slice half an onion and soften it in a lightly oiled pan over medium heat 4 minutes.", "Wash and slice tomato and pat the leaves dry.", "Toast 4 slices of bread in a dry pan over medium heat 1 to 2 minutes per side.", "Spread butter over the warm bread.", "Add cheddar while the bread is hot so it softens.", "Stack the fillings, close the sandwich, and press gently in the pan 1 minute per side before slicing."],
      source: {
        platform: 'YouTube Shorts',
        title: "Veg Cheese Grilled Sandwich 🥪 #shorts #sandwich #recipe #shortsfeed #viral",
        creator: "Zesty Cookeries",
        url: "https://www.youtube.com/shorts/2cttwUYt6d0",
        creatorUrl: "https://www.youtube.com/@zestycookeries"
      },
      ...PHOTOS.chicken
    },
    {
      id: "itjND3UDKAw",
      name: "Roast Beef Breakfast Sandwich",
      description: "A stacked lunch that comes together with bread, a few fillings, and one pan. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Beef", "Breakfast"],
      cuisine: "american",
      ingredients: ["bread", "beef", "egg", "cheddar", "mayo"],
      qty: {"bread":"4 slices","beef":"8 oz","egg":"2","cheddar":"1/2 cup","mayo":"1 tbsp"},
      steps: ["Fry 2 eggs over medium heat 2 to 3 minutes until the whites are set, then season with salt.", "Sear 8 oz beef over high heat 2 to 3 minutes per side until browned, then rest 3 minutes and slice.", "Toast 4 slices of bread in a dry pan over medium heat 1 to 2 minutes per side.", "Spread mayo over the warm bread.", "Add cheddar while the bread is hot so it softens.", "Stack the fillings, close the sandwich, and press gently in the pan 1 minute per side before slicing."],
      source: {
        platform: 'YouTube Shorts',
        title: "Simple Sandwich Series #54: Roast beef breakfast sando #shorts",
        creator: "Owen Han",
        url: "https://www.youtube.com/shorts/itjND3UDKAw",
        creatorUrl: "https://www.youtube.com/@owen.han"
      },
      ...PHOTOS.chicken
    },
    {
      id: "dOaG8UuuHvg",
      name: "Salmon Teriyaki Bowl",
      description: "A balanced rice bowl with protein, crunch, and a simple sauce. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Hawaiian", "High protein"],
      cuisine: "hawaiian",
      ingredients: ["salmon", "rice", "soy-sauce", "honey", "scallion", "sesame-seeds"],
      qty: {"salmon":"6 oz","rice":"1 cup","soy-sauce":"1 tbsp","honey":"1 tbsp","scallion":"2 tbsp","sesame-seeds":"1 tsp"},
      steps: ["Cook 1 cup rice according to the package, then fluff and keep it warm.", "Pat 6 oz salmon dry and sear skin side down 4 minutes, then flip 2 minutes, until 145°F / 63°C.", "Pile the warm rice into bowls and arrange the protein and vegetables on top.", "Drizzle with soy-sauce and honey and sprinkle with sesame seeds if using."],
      source: {
        platform: 'YouTube Shorts',
        title: "Salmon Teriyaki Bowl",
        creator: "TOMO | Easy Japanese Cooking Lab",
        url: "https://www.youtube.com/shorts/dOaG8UuuHvg",
        creatorUrl: "https://www.youtube.com/@daicook503"
      },
      ...PHOTOS.rice
    },
    {
      id: "sN3m-f5eUyU",
      name: "Honey Soy Chicken",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Sticky", "Pantry"],
      cuisine: "simple",
      ingredients: ["chicken", "honey", "soy-sauce", "oyster-sauce", "garlic", "oil", "salt"],
      qty: {"chicken":"10 oz","honey":"1 tbsp","soy-sauce":"1 tbsp","oyster-sauce":"1 tbsp","garlic":"2 cloves","oil":"For cooking","salt":"To taste"},
      steps: ["Pat 10 oz chicken dry, season with salt, and sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add garlic to the pan and cook over medium heat 2 minutes until fragrant.", "Stir in honey and soy-sauce and oyster-sauce with 2 tbsp water and simmer 1 minute until glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Is this 20 minute Honey Soy Chicken going to save your dinner?",
        creator: "Drew Eats",
        url: "https://www.youtube.com/shorts/sN3m-f5eUyU",
        creatorUrl: "https://www.youtube.com/@drew_eats"
      },
      ...PHOTOS.chicken
    },
    {
      id: "TsLY9slDl4o",
      name: "One Pot Tandoori Chicken Rice",
      description: "Protein, rice, and pantry seasonings cooked in one pot with minimal cleanup. Inspired by a verified Shorts post.",
      minutes: 30,
      difficulty: "Medium",
      score: 4.6,
      tags: ["Spiced", "One pot"],
      cuisine: "simple",
      ingredients: ["chicken", "rice", "curry-powder", "onion", "garlic", "oil", "salt"],
      qty: {"chicken":"10 oz","rice":"1 cup","curry-powder":"1 tbsp","onion":"1","garlic":"2 cloves","oil":"For cooking","salt":"To taste"},
      steps: ["Rinse 1 cup rice until the water runs clear, then drain it well.", "Season 10 oz chicken and sear in an oiled pot over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add onion and garlic to the same pot and soften over medium heat for 2 minutes.", "Add the rice and 1 1/2 cups water, then bring it to a boil over high heat.", "Stir in curry-powder and salt, lower the heat, cover, and simmer gently for 12 minutes.", "Rest covered off the heat 5 minutes, then fluff with a fork and serve."],
      source: {
        platform: 'YouTube Shorts',
        title: "If you want dinner ASAP why not make this one pot tandoori chicken and",
        creator: "Noorain Huma",
        url: "https://www.youtube.com/shorts/TsLY9slDl4o",
        creatorUrl: "https://www.youtube.com/@Cookwithnoorain1"
      },
      ...PHOTOS.curry
    },
    {
      id: "JSoafpimzSE",
      name: "Homemade Poke Bowl",
      description: "A balanced rice bowl with protein, crunch, and a simple sauce. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Hawaiian", "No cook"],
      cuisine: "hawaiian",
      ingredients: ["tuna", "rice", "cucumber", "avocado", "soy-sauce", "sesame-seeds"],
      qty: {"tuna":"6 oz","rice":"1 cup","cucumber":"1/2 cup","avocado":"1","soy-sauce":"1 tbsp","sesame-seeds":"1 tsp"},
      steps: ["Cook 1 cup rice according to the package, then fluff and keep it warm.", "Slice 6 oz tuna into thin strips and keep it cold while you prep the bowl.", "Slice or chop cucumber and avocado into bite size pieces.", "Pile the warm rice into bowls and arrange the protein and vegetables on top.", "Drizzle with soy-sauce and sprinkle with sesame seeds if using."],
      source: {
        platform: 'YouTube Shorts',
        title: "homemade poke bowls || save $$, make it at home! #shorts",
        creator: "jasmineandtea",
        url: "https://www.youtube.com/shorts/JSoafpimzSE",
        creatorUrl: "https://www.youtube.com/@jasmineandtea"
      },
      ...PHOTOS.sushi
    },
    {
      id: "fU2r1TdyV00",
      name: "Chicken Melt Sandwich",
      description: "A stacked lunch that comes together with bread, a few fillings, and one pan. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Cheesy", "Lunch"],
      cuisine: "american",
      ingredients: ["bread", "chicken", "cheddar", "onion", "butter"],
      qty: {"bread":"4 slices","chicken":"10 oz","cheddar":"1/2 cup","onion":"1","butter":"1 tbsp"},
      steps: ["Sear 10 oz chicken in an oiled pan over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C, then slice.", "Slice half an onion and soften it in a lightly oiled pan over medium heat 4 minutes.", "Toast 4 slices of bread in a dry pan over medium heat 1 to 2 minutes per side.", "Spread butter over the warm bread.", "Add cheddar while the bread is hot so it softens.", "Stack the fillings, close the sandwich, and press gently in the pan 1 minute per side before slicing."],
      source: {
        platform: 'YouTube Shorts',
        title: "Chicken melt sandwich🥪 #shorts #cooking",
        creator: "The Short Chef",
        url: "https://www.youtube.com/shorts/fU2r1TdyV00",
        creatorUrl: "https://www.youtube.com/@TheShortestChef"
      },
      ...PHOTOS.chicken
    },
    {
      id: "7tObWdkoMRk",
      name: "Korean Cucumber Salad",
      description: "A bright vegetable side that takes minutes and uses little more than pantry seasoning. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Korean", "Fresh"],
      cuisine: "korean",
      ingredients: ["cucumber", "garlic", "chili-flakes", "sesame-oil", "rice-vinegar", "sesame-seeds"],
      qty: {"cucumber":"1/2 cup","garlic":"2 cloves","chili-flakes":"1/2 tsp","sesame-oil":"1 tsp","rice-vinegar":"1 tbsp","sesame-seeds":"1 tsp"},
      steps: ["Wash 1 cucumber, slice it thin, and sprinkle with a pinch of salt. Rest 5 minutes, then drain.", "Mince garlic and keep it ready.", "Heat 1 tbsp oil in a pan over medium-high heat for 30 seconds.", "Stir in rice-vinegar and chili-flakes and sesame-oil and cook 30 seconds until fragrant.", "Add the vegetables and toss over high heat 2 to 3 minutes, just until bright and tender.", "Sprinkle with sesame seeds and serve warm or cool."],
      source: {
        platform: 'YouTube Shorts',
        title: "Korean Cooking 101: Korean Cucumber Salad 🥒 | Easy Recipe for a Refreshing Side Dish",
        creator: "Dou DN",
        url: "https://www.youtube.com/shorts/7tObWdkoMRk",
        creatorUrl: "https://www.youtube.com/@DouDou-Cooking"
      },
      ...PHOTOS.bowl
    },
    {
      id: "QM9jfV1sC80",
      name: "Spicy Chicken Drumsticks",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 30,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Spicy", "Chicken"],
      cuisine: "simple",
      ingredients: ["chicken", "chili-flakes", "garlic", "oil", "salt"],
      qty: {"chicken":"10 oz","chili-flakes":"1/2 tsp","garlic":"2 cloves","oil":"For cooking","salt":"To taste"},
      steps: ["Pat 10 oz chicken dry, season with salt, and sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add garlic to the pan and cook over medium heat 2 minutes until fragrant.", "Stir in chili-flakes with 2 tbsp water and simmer 1 minute until glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Spicy Chicken Drumsticks #shorts #trending",
        creator: "South & North Cooking",
        url: "https://www.youtube.com/shorts/QM9jfV1sC80",
        creatorUrl: "https://www.youtube.com/@South_North_Cooking"
      },
      ...PHOTOS.chicken
    },
    {
      id: "KsRMK0fjKiE",
      name: "Chinese Egg Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Street style", "Eggs"],
      cuisine: "chinese",
      ingredients: ["rice", "egg", "scallion", "soy-sauce", "oil"],
      qty: {"rice":"1 cup","egg":"2","scallion":"2 tbsp","soy-sauce":"1 tbsp","oil":"For cooking"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften scallion in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Finish with the remaining scallion or sesame seeds, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "easy chinese egg rice 😊 street fried rice #making #rice #shorts #chefwire",
        creator: "Chef Ak",
        url: "https://www.youtube.com/shorts/KsRMK0fjKiE",
        creatorUrl: "https://www.youtube.com/@chefwires"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "7EXssoAx3Us",
      name: "One Pan Chicken Over Rice",
      description: "Protein, rice, and pantry seasonings cooked in one pot with minimal cleanup. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.8,
      tags: ["One pan", "Pantry"],
      cuisine: "simple",
      ingredients: ["chicken", "rice", "onion", "garlic", "oil", "salt"],
      qty: {"chicken":"10 oz","rice":"1 cup","onion":"1","garlic":"2 cloves","oil":"For cooking","salt":"To taste"},
      steps: ["Rinse 1 cup rice until the water runs clear, then drain it well.", "Season 10 oz chicken and sear in an oiled pot over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add onion and garlic to the same pot and soften over medium heat for 2 minutes.", "Add the rice and 1 1/2 cups water, then bring it to a boil over high heat.", "Stir in salt, lower the heat, cover, and simmer gently for 12 minutes.", "Rest covered off the heat 5 minutes, then fluff with a fork and serve."],
      source: {
        platform: 'YouTube Shorts',
        title: "One Pan Chicken Over Rice",
        creator: "The Golden Balance",
        url: "https://www.youtube.com/shorts/7EXssoAx3Us",
        creatorUrl: "https://www.youtube.com/@thegoldenbalance"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "M6h3wEw4NSo",
      name: "Oyakodon Chicken Egg Rice",
      description: "Protein, rice, and pantry seasonings cooked in one pot with minimal cleanup. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.9,
      tags: ["Japanese", "Bowl"],
      cuisine: "japanese",
      ingredients: ["chicken", "egg", "rice", "onion", "soy-sauce", "scallion"],
      qty: {"chicken":"10 oz","egg":"2","rice":"1 cup","onion":"1","soy-sauce":"1 tbsp","scallion":"2 tbsp"},
      steps: ["Rinse 1 cup rice until the water runs clear, then drain it well.", "Season 10 oz chicken and sear in an oiled pot over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add onion and scallion to the same pot and soften over medium heat for 2 minutes.", "Add the rice and 1 1/2 cups water, then bring it to a boil over high heat.", "Stir in soy-sauce, lower the heat, cover, and simmer gently for 12 minutes.", "Rest covered off the heat 5 minutes, then fluff with a fork and serve."],
      source: {
        platform: 'YouTube Shorts',
        title: "15 min Oyakodon (EASY Japanese chicken egg rice) #easyrecipe",
        creator: "Takes Two Eggs",
        url: "https://www.youtube.com/shorts/M6h3wEw4NSo",
        creatorUrl: "https://www.youtube.com/@TakesTwoEggs"
      },
      ...PHOTOS.rice
    },
    {
      id: "9-KjH4WIRCs",
      name: "Marry Me Shrimp",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Creamy", "Shrimp"],
      cuisine: "simple",
      ingredients: ["shrimp", "macaroni", "tomato", "cream-cheese", "garlic", "parmesan"],
      qty: {"shrimp":"8 oz","macaroni":"8 oz","tomato":"1","cream-cheese":"2 tbsp","garlic":"2 cloves","parmesan":"2 tbsp"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Mince or dice garlic and soften in 1 tbsp oil or butter over medium heat for 2 minutes.", "Chop 1 tomato and cook it in the same pan 3 to 4 minutes until it collapses into a sauce.", "Peel 8 oz shrimp and cook over high heat 1 to 2 minutes per side until pink and firm.", "Lower the heat and stir in cream-cheese and parmesan until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "I can’t stop making this Marry Me Shrimp #shorts",
        creator: "HungryHappens",
        url: "https://www.youtube.com/shorts/9-KjH4WIRCs",
        creatorUrl: "https://www.youtube.com/@hungry.happens"
      },
      ...PHOTOS.noodles
    },
    {
      id: "6ZPfR3S9Rw8",
      name: "Beef Bulgogi",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Korean", "Sweet savory"],
      cuisine: "korean",
      ingredients: ["beef", "soy-sauce", "honey", "garlic", "onion", "sesame-oil"],
      qty: {"beef":"8 oz","soy-sauce":"1 tbsp","honey":"1 tbsp","garlic":"2 cloves","onion":"1","sesame-oil":"1 tsp"},
      steps: ["Slice 8 oz beef thin against the grain and sear over high heat 2 to 3 minutes until browned.", "Add garlic and onion to the pan and cook over medium heat 2 minutes until fragrant.", "Stir in honey and soy-sauce with 2 tbsp water and simmer 1 minute until glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Homemade Beef Bulgogi (EASY) 🤤",
        creator: "Takes Two Eggs",
        url: "https://www.youtube.com/shorts/6ZPfR3S9Rw8",
        creatorUrl: "https://www.youtube.com/@TakesTwoEggs"
      },
      ...PHOTOS.teriyaki
    },
    {
      id: "r6-UT44zNEg",
      name: "Omurice Japanese Omelette",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Medium",
      score: 4.7,
      tags: ["Japanese", "Eggs"],
      cuisine: "japanese",
      ingredients: ["egg", "rice", "tomato", "onion", "soy-sauce"],
      qty: {"egg":"2","rice":"1 cup","tomato":"1","onion":"1","soy-sauce":"1 tbsp"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften onion in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Japanese Omelette Omurice Style  So Challangeing 😭 #japan #egg#recipe #shorts #homemade",
        creator: "MaxsKitchen",
        url: "https://www.youtube.com/shorts/r6-UT44zNEg",
        creatorUrl: "https://www.youtube.com/@MaxsCelebSphere"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "XjRQzU_ckb4",
      name: "One Pot Chicken Rice",
      description: "Protein, rice, and pantry seasonings cooked in one pot with minimal cleanup. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.7,
      tags: ["One pot", "Weeknight"],
      cuisine: "simple",
      ingredients: ["chicken", "rice", "onion", "garlic", "soy-sauce"],
      qty: {"chicken":"10 oz","rice":"1 cup","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp"},
      steps: ["Rinse 1 cup rice until the water runs clear, then drain it well.", "Season 10 oz chicken and sear in an oiled pot over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Add onion and garlic to the same pot and soften over medium heat for 2 minutes.", "Add the rice and 1 1/2 cups water, then bring it to a boil over high heat.", "Stir in soy-sauce, lower the heat, cover, and simmer gently for 12 minutes.", "Rest covered off the heat 5 minutes, then fluff with a fork and serve."],
      source: {
        platform: 'YouTube Shorts',
        title: "One Pot Chicken Rice in less than 30 minutes | Work from Lunch #shorts #youtubeshorts",
        creator: "VLOGETARIAN",
        url: "https://www.youtube.com/shorts/XjRQzU_ckb4",
        creatorUrl: "https://www.youtube.com/@lipideb"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "aBEHrSdOc6A",
      name: "Cheesy One Pot Macaroni",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Cheesy", "One pot"],
      cuisine: "american",
      ingredients: ["macaroni", "cheddar", "milk", "butter"],
      qty: {"macaroni":"8 oz","cheddar":"1/2 cup","milk":"1/2 cup","butter":"1 tbsp"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Lower the heat and stir in milk and cheddar until the sauce turns smooth, about 1 minute.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Try this Cheesy Onepot Macaroni Recipe #trending #pasta #foodvideo #vlog #shorts #tasty #foodblogger",
        creator: "Foodklick",
        url: "https://www.youtube.com/shorts/aBEHrSdOc6A",
        creatorUrl: "https://www.youtube.com/@foodklick"
      },
      ...PHOTOS.noodles
    },
    {
      id: "QES4zpvF_h4",
      name: "Chicken Lo Mein",
      description: "Slippery noodles, a quick pan sauce, and dinner in the time it takes to boil water. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Takeout style", "Noodles"],
      cuisine: "chinese",
      ingredients: ["noodles", "chicken", "onion", "garlic", "soy-sauce", "oyster-sauce"],
      qty: {"noodles":"6 oz","chicken":"10 oz","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp","oyster-sauce":"1 tbsp"},
      steps: ["Boil the noodles 8 to 10 minutes until just tender. Reserve 1/4 cup cooking water, then drain.", "Mince or slice garlic and onion and keep it ready.", "Slice 10 oz chicken and sear in an oiled pan over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C.", "Warm 1 tbsp oil in a pan over medium heat for 30 seconds. Add the aromatics and stir 30 seconds until fragrant.", "Stir in soy-sauce and oyster-sauce and cook 30 seconds to bloom the flavor.", "Add the noodles and toss 1 to 2 minutes, loosening with a splash of the reserved cooking water.", "Serve immediately."],
      source: {
        platform: 'YouTube Shorts',
        title: "CHICKEN LO MEIN just like Chinese Takeout!",
        creator: "Two Plaid Aprons",
        url: "https://www.youtube.com/shorts/QES4zpvF_h4",
        creatorUrl: "https://www.youtube.com/@TwoPlaidAprons"
      },
      ...PHOTOS.noodles
    },
    {
      id: "1BUO-ZoSUJo",
      name: "Viral Salmon and Rice Bowl",
      description: "A balanced rice bowl with protein, crunch, and a simple sauce. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Japanese", "High protein"],
      cuisine: "japanese",
      ingredients: ["salmon", "rice", "cucumber", "avocado", "soy-sauce"],
      qty: {"salmon":"6 oz","rice":"1 cup","cucumber":"1/2 cup","avocado":"1","soy-sauce":"1 tbsp"},
      steps: ["Cook 1 cup rice according to the package, then fluff and keep it warm.", "Pat 6 oz salmon dry and sear skin side down 4 minutes, then flip 2 minutes, until 145°F / 63°C.", "Slice or chop cucumber and avocado into bite size pieces.", "Pile the warm rice into bowls and arrange the protein and vegetables on top.", "Drizzle with soy-sauce and sprinkle with sesame seeds if using."],
      source: {
        platform: 'YouTube Shorts',
        title: "Finally trying the viral salmon and rice bowl",
        creator: "Lisa Nguyen",
        url: "https://www.youtube.com/shorts/1BUO-ZoSUJo",
        creatorUrl: "https://www.youtube.com/@LisaNguyen"
      },
      ...PHOTOS.rice
    },
    {
      id: "tL6Eask_qaE",
      name: "Crispy Tofu Recipe",
      description: "Crisp edged tofu with a quick pan sauce and pantry aromatics. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Crispy", "Tofu"],
      cuisine: "simple",
      ingredients: ["tofu", "flour", "oil", "garlic", "soy-sauce"],
      qty: {"tofu":"7 oz","flour":"1/2 cup","oil":"For cooking","garlic":"2 cloves","soy-sauce":"1 tbsp"},
      steps: ["Press 7 oz tofu 10 minutes under a weight, then cut it into even cubes.", "Toss the tofu with 1/2 cup flour and shake off the excess.", "Heat 2 tbsp oil in a pan over medium-high heat and sear the tofu 3 to 4 minutes per side until crisp.", "Mince 2 cloves garlic and stir it into the pan for 30 seconds.", "Add soy-sauce and toss 1 minute until the tofu is glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Tofu Haters Will Be Obsessed With This Recipe",
        creator: "Sweet Simple Vegan",
        url: "https://www.youtube.com/shorts/tL6Eask_qaE",
        creatorUrl: "https://www.youtube.com/@Sweetsimplevegan"
      },
      ...PHOTOS.bowl
    },
    {
      id: "JF_Whk6sgTE",
      name: "Mapo Tofu Thirty Minutes",
      description: "Crisp edged tofu with a quick pan sauce and pantry aromatics. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Medium",
      score: 4.8,
      tags: ["Chinese", "Spicy"],
      cuisine: "chinese",
      ingredients: ["tofu", "ground-beef", "chili-oil", "soy-sauce", "garlic", "scallion"],
      qty: {"tofu":"7 oz","ground-beef":"6 oz","chili-oil":"1 tbsp","soy-sauce":"1 tbsp","garlic":"2 cloves","scallion":"2 tbsp"},
      steps: ["Press 7 oz tofu 10 minutes under a weight, then cut it into even cubes.", "Heat 2 tbsp oil in a pan over medium-high heat and sear the tofu 3 to 4 minutes per side until crisp.", "Mince 2 cloves garlic and stir it into the pan for 30 seconds.", "Add soy-sauce and chili-oil and toss 1 minute until the tofu is glossy.", "Slice the scallion thin and scatter it over the top.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Mapo Tofu #30minutemeals #mapotofu #shorts",
        creator: "Derek Chen",
        url: "https://www.youtube.com/shorts/JF_Whk6sgTE",
        creatorUrl: "https://www.youtube.com/@derekkchen"
      },
      ...PHOTOS.bowl
    },
    {
      id: "Uz8i-QT4N6g",
      name: "Tamagoyaki",
      description: "A simple egg forward breakfast with clear doneness cues. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Medium",
      score: 4.7,
      tags: ["Japanese", "Eggs"],
      cuisine: "japanese",
      ingredients: ["egg", "soy-sauce", "mirin", "oil"],
      qty: {"egg":"2","soy-sauce":"1 tbsp","mirin":"1 tsp","oil":"For cooking"},
      steps: ["Crack 2 eggs into the pan and fry over medium heat 2 to 3 minutes, until the whites are set.", "Finish with soy-sauce and serve right away."],
      source: {
        platform: 'YouTube Shorts',
        title: "Tamagoyaki | Japanese omelette #shorts #omelette",
        creator: "Maple Kitchen",
        url: "https://www.youtube.com/shorts/Uz8i-QT4N6g",
        creatorUrl: "https://www.youtube.com/@MapleKitchen"
      },
      ...PHOTOS.rice
    },
    {
      id: "rWl9ioEoDrk",
      name: "Honey Garlic Chicken Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Chicken", "Sticky"],
      cuisine: "simple",
      ingredients: ["chicken", "rice", "honey", "garlic", "egg", "soy-sauce"],
      qty: {"chicken":"10 oz","rice":"1 cup","honey":"1 tbsp","garlic":"2 cloves","egg":"2","soy-sauce":"1 tbsp"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Season 10 oz chicken with salt. Sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C, then slice small.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and honey and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "NO REASON to eat plain chicken & rice! Try this honey garlic chicken fried rice ONLY 550 calories",
        creator: "Jalalsamfit",
        url: "https://www.youtube.com/shorts/rWl9ioEoDrk",
        creatorUrl: "https://www.youtube.com/@Jalalsamfit"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "bPL_Xwa6BG0",
      name: "Salmon Sushi Bake",
      description: "A balanced rice bowl with protein, crunch, and a simple sauce. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Medium",
      score: 4.8,
      tags: ["Japanese", "Crowd pleaser"],
      cuisine: "japanese",
      ingredients: ["salmon", "rice", "mayo", "cucumber", "soy-sauce", "sesame-seeds"],
      qty: {"salmon":"6 oz","rice":"1 cup","mayo":"1 tbsp","cucumber":"1/2 cup","soy-sauce":"1 tbsp","sesame-seeds":"1 tsp"},
      steps: ["Cook 1 cup rice according to the package, then fluff and keep it warm.", "Pat 6 oz salmon dry and sear skin side down 4 minutes, then flip 2 minutes, until 145°F / 63°C.", "Slice or chop cucumber into bite size pieces.", "Pile the warm rice into bowls and arrange the protein and vegetables on top.", "Drizzle with soy-sauce and mayo and sprinkle with sesame seeds if using."],
      source: {
        platform: 'YouTube Shorts',
        title: "Salmon Sushi Bake - perfect meal for the whole family or for friend gatherings. Make this to save $$",
        creator: "One Happy Bite",
        url: "https://www.youtube.com/shorts/bPL_Xwa6BG0",
        creatorUrl: "https://www.youtube.com/@OneHappyBite"
      },
      ...PHOTOS.sushi
    },
    {
      id: "4jX6gR4V8Ao",
      name: "Healthy Salmon Bowl",
      description: "A balanced rice bowl with protein, crunch, and a simple sauce. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.8,
      tags: ["High protein", "Bowl"],
      cuisine: "simple",
      ingredients: ["salmon", "rice", "broccoli", "soy-sauce", "sesame-seeds"],
      qty: {"salmon":"6 oz","rice":"1 cup","broccoli":"1 cup","soy-sauce":"1 tbsp","sesame-seeds":"1 tsp"},
      steps: ["Cook 1 cup rice according to the package, then fluff and keep it warm.", "Pat 6 oz salmon dry and sear skin side down 4 minutes, then flip 2 minutes, until 145°F / 63°C.", "Slice or chop broccoli into bite size pieces.", "Pile the warm rice into bowls and arrange the protein and vegetables on top.", "Drizzle with soy-sauce and sprinkle with sesame seeds if using."],
      source: {
        platform: 'YouTube Shorts',
        title: "How To Make Healthy Salmon Bowl with 42g Protein! #salmon #recipe #protein",
        creator: "Jalalsamfit",
        url: "https://www.youtube.com/shorts/4jX6gR4V8Ao",
        creatorUrl: "https://www.youtube.com/@Jalalsamfit"
      },
      ...PHOTOS.rice
    },
    {
      id: "diGg3dNPqDs",
      name: "Honey Garlic Shrimp",
      description: "A glossy skillet meal with pantry sauces and a proper protein sear. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Shrimp", "Sticky"],
      cuisine: "simple",
      ingredients: ["shrimp", "honey", "garlic", "soy-sauce", "butter"],
      qty: {"shrimp":"8 oz","honey":"1 tbsp","garlic":"2 cloves","soy-sauce":"1 tbsp","butter":"1 tbsp"},
      steps: ["Peel 8 oz shrimp and cook over high heat 1 to 2 minutes per side until pink and firm.", "Add garlic to the pan and cook over medium heat 2 minutes until fragrant.", "Stir in honey and soy-sauce with 2 tbsp water and simmer 1 minute until glossy.", "Finish with 1 tbsp butter, swirling until the sauce looks glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "under 30 min recipe: HONEY GARLIC SHRIMP 🤤 #recipe #shrimp #easyrecipe #shorts",
        creator: "yummyeats 🧸",
        url: "https://www.youtube.com/shorts/diGg3dNPqDs",
        creatorUrl: "https://www.youtube.com/@yummyeats13"
      },
      ...PHOTOS.chicken
    },
    {
      id: "WkT_eMU9i44",
      name: "Korean Beef Bowls",
      description: "A balanced rice bowl with protein, crunch, and a simple sauce. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Korean", "High protein"],
      cuisine: "korean",
      ingredients: ["beef", "rice", "onion", "garlic", "soy-sauce", "sesame-oil"],
      qty: {"beef":"8 oz","rice":"1 cup","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp","sesame-oil":"1 tsp"},
      steps: ["Cook 1 cup rice according to the package, then fluff and keep it warm.", "Slice 8 oz beef thin and sear over high heat 2 to 3 minutes until browned.", "Pile the warm rice into bowls and arrange the protein and vegetables on top.", "Drizzle with soy-sauce and sesame-oil and sprinkle with sesame seeds if using."],
      source: {
        platform: 'YouTube Shorts',
        title: "Recipes Every Home Cook Should Know Ep 12 | Korean Beef Bowls #cooking #recipe",
        creator: "Foodiligence",
        url: "https://www.youtube.com/shorts/WkT_eMU9i44",
        creatorUrl: "https://www.youtube.com/@Foodiligence"
      },
      ...PHOTOS.teriyaki
    },
    {
      id: "M914w4TfINo",
      name: "Tomato Omelette",
      description: "A simple egg forward breakfast with clear doneness cues. Inspired by a verified Shorts post.",
      minutes: 12,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Eggs", "Fast"],
      cuisine: "simple",
      ingredients: ["egg", "tomato", "parsley", "oil", "salt"],
      qty: {"egg":"2","tomato":"1","parsley":"1 tbsp","oil":"For cooking","salt":"To taste"},
      steps: ["Chop 1 tomato and warm it in an oiled pan over medium heat for 3 minutes until saucy.", "Crack 2 eggs into the pan and fry over medium heat 2 to 3 minutes, until the whites are set.", "Season with salt and serve right away."],
      source: {
        platform: 'YouTube Shorts',
        title: "Easy Spinach & Tomato Omelette #breakfast #breakfastrecipes #food #eggrecipes #homemadefood #shorts",
        creator: "KenCooksFaster",
        url: "https://www.youtube.com/shorts/M914w4TfINo",
        creatorUrl: "https://www.youtube.com/@KenCooksFaster"
      },
      ...PHOTOS.chickenRice
    },
    {
      id: "XYFK83vC3vE",
      name: "Italian Deli Sandwich",
      description: "A stacked lunch that comes together with bread, a few fillings, and one pan. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Deli style", "No cook"],
      cuisine: "american",
      ingredients: ["bread", "ham", "parmesan", "parsley", "oil", "garlic"],
      qty: {"bread":"4 slices","ham":"2 slices","parmesan":"2 tbsp","parsley":"1 tbsp","oil":"For cooking","garlic":"2 cloves"},
      steps: ["Toast 4 slices of bread in a dry pan over medium heat 1 to 2 minutes per side.", "Add parmesan while the bread is hot so it softens.", "Stack the fillings, close the sandwich, and press gently in the pan 1 minute per side before slicing."],
      source: {
        platform: 'YouTube Shorts',
        title: "ITALIAN MORTADELLA, PESTO & MOZZARELLA SANDWICH 🇮🇹 #yummy #cooking #recipe #food",
        creator: "Victoria Minell",
        url: "https://www.youtube.com/shorts/XYFK83vC3vE",
        creatorUrl: "https://www.youtube.com/@recipesbyvictoria"
      },
      ...PHOTOS.chicken
    },
    {
      id: "ZX7GEmb0BRQ",
      name: "Bok Choy with Oyster Sauce",
      description: "A bright vegetable side that takes minutes and uses little more than pantry seasoning. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Vegetable", "Fast"],
      cuisine: "chinese",
      ingredients: ["bok-choy", "oyster-sauce", "garlic", "oil", "soy-sauce"],
      qty: {"bok-choy":"2 heads","oyster-sauce":"1 tbsp","garlic":"2 cloves","oil":"For cooking","soy-sauce":"1 tbsp"},
      steps: ["Separate 2 heads bok choy and slice the stalks thin.", "Mince garlic and keep it ready.", "Heat 1 tbsp oil in a pan over medium-high heat for 30 seconds.", "Stir in soy-sauce and oyster-sauce and cook 30 seconds until fragrant.", "Add the vegetables and toss over high heat 2 to 3 minutes, just until bright and tender.", "Serve warm or cool."],
      source: {
        platform: 'YouTube Shorts',
        title: "BOK CHOY With OYSTER SAUCE is the Best Vegetable Dish!",
        creator: "Two Plaid Aprons",
        url: "https://www.youtube.com/shorts/ZX7GEmb0BRQ",
        creatorUrl: "https://www.youtube.com/@TwoPlaidAprons"
      },
      ...PHOTOS.bowl
    },
    {
      id: "8ILZMMTpRug",
      name: "30 Minute Chicken Fried Rice",
      description: "A fast one-pan fried rice built for leftover rice and a small pantry. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Chicken", "Takeout style"],
      cuisine: "chinese",
      ingredients: ["chicken", "rice", "egg", "onion", "garlic", "soy-sauce"],
      qty: {"chicken":"10 oz","rice":"1 cup","egg":"2","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp"},
      steps: ["Cook 1 cup rice according to the package, then spread it on a plate and cool it 5 minutes so the grains stay separate.", "Season 10 oz chicken with salt. Sear in an oiled skillet over medium-high heat 4 to 5 minutes per side, until 165°F / 74°C, then slice small.", "Beat 2 eggs and scramble over low heat 2 minutes, stopping while still glossy. Set aside.", "Dice and soften onion and garlic in 1 tbsp oil over medium heat for 2 minutes, just until fragrant.", "Raise the heat to medium-high. Add the cooled rice and toss 2 minutes, breaking up clumps with the back of a spatula.", "Add soy-sauce and toss 1 minute until the rice is evenly coated.", "Return the cooked protein to the pan and toss 1 minute until hot.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "This 30-min. Chicken Fried Rice is my kind of comfort food 🥰 #chinesefood",
        creator: "Christie at Home",
        url: "https://www.youtube.com/shorts/8ILZMMTpRug",
        creatorUrl: "https://www.youtube.com/@ChristieatHome"
      },
      ...PHOTOS.friedRice
    },
    {
      id: "M6n31FgoJnc",
      name: "Korean Braised Tofu",
      description: "Crisp edged tofu with a quick pan sauce and pantry aromatics. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Korean", "Tofu"],
      cuisine: "korean",
      ingredients: ["tofu", "soy-sauce", "garlic", "onion", "sesame-oil", "chili-flakes"],
      qty: {"tofu":"7 oz","soy-sauce":"1 tbsp","garlic":"2 cloves","onion":"1","sesame-oil":"1 tsp","chili-flakes":"1/2 tsp"},
      steps: ["Press 7 oz tofu 10 minutes under a weight, then cut it into even cubes.", "Heat 2 tbsp oil in a pan over medium-high heat and sear the tofu 3 to 4 minutes per side until crisp.", "Mince 2 cloves garlic and stir it into the pan for 30 seconds.", "Add soy-sauce and sesame-oil and toss 1 minute until the tofu is glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Easy 20-min. Korean Braised Tofu #koreanfood",
        creator: "Christie at Home",
        url: "https://www.youtube.com/shorts/M6n31FgoJnc",
        creatorUrl: "https://www.youtube.com/@ChristieatHome"
      },
      ...PHOTOS.bowl
    },
    {
      id: "SNMP-6ZvhOo",
      name: "Bibimguksu Cold Noodles",
      description: "Slippery noodles, a quick pan sauce, and dinner in the time it takes to boil water. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Korean", "Cold noodles"],
      cuisine: "korean",
      ingredients: ["noodles", "gochujang", "garlic", "sesame-oil", "cucumber", "sesame-seeds"],
      qty: {"noodles":"6 oz","gochujang":"1 tbsp","garlic":"2 cloves","sesame-oil":"1 tsp","cucumber":"1/2 cup","sesame-seeds":"1 tsp"},
      steps: ["Boil the noodles 8 to 10 minutes until just tender. Reserve 1/4 cup cooking water, then drain.", "Mince or slice garlic and keep it ready.", "Warm 1 tbsp oil in a pan over medium heat for 30 seconds. Add the aromatics and stir 30 seconds until fragrant.", "Stir in gochujang and cook 30 seconds to bloom the flavor.", "Add the noodles and toss 1 to 2 minutes, loosening with a splash of the reserved cooking water.", "Slice the cucumber thin and use it as a cool, crisp finish.", "Sprinkle with sesame seeds and serve immediately."],
      source: {
        platform: 'YouTube Shorts',
        title: "Bibimguksu - Spicy Korean Cold Noodles || EASY KOREAN RECIPES",
        creator: "jasmineandtea",
        url: "https://www.youtube.com/shorts/SNMP-6ZvhOo",
        creatorUrl: "https://www.youtube.com/@jasmineandtea"
      },
      ...PHOTOS.noodles
    },
    {
      id: "R7Z7M_kEAIg",
      name: "Spicy Vegetable Pasta",
      description: "A short sauce pasta that leans on pantry staples and starchy pasta water. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Vegetable", "Spicy"],
      cuisine: "simple",
      ingredients: ["macaroni", "tomato", "bell-pepper", "chili-flakes", "garlic", "parmesan"],
      qty: {"macaroni":"8 oz","tomato":"1","bell-pepper":"1","chili-flakes":"1/2 tsp","garlic":"2 cloves","parmesan":"2 tbsp"},
      steps: ["Bring a large pot of salted water to a boil. Cook 8 oz macaroni 8 to 10 minutes, then reserve 1/2 cup pasta water and drain.", "Mince or dice garlic and soften in 1 tbsp oil or butter over medium heat for 2 minutes.", "Chop 1 tomato and cook it in the same pan 3 to 4 minutes until it collapses into a sauce.", "Lower the heat and stir in parmesan until the sauce turns smooth, about 1 minute.", "Add chili flakes and stir 30 seconds to bring the heat forward.", "Add the macaroni and toss 1 to 2 minutes, using pasta water to loosen the sauce.", "Serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Spicy Vegetable Pasta Recipe #shorts #viral #pasta #healthypasta #food #newrevipe",
        creator: "FoodiesRecipes",
        url: "https://www.youtube.com/shorts/R7Z7M_kEAIg",
        creatorUrl: "https://www.youtube.com/@FoodiesRecipes321"
      },
      ...PHOTOS.noodles
    },
    {
      id: "-4D4_8gwtOg",
      name: "Creamy Mushroom Soup",
      description: "A gentle one-pot soup with softened aromatics and a clean finish. Inspired by a verified Shorts post.",
      minutes: 25,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Soup", "Creamy"],
      cuisine: "simple",
      ingredients: ["mushroom", "onion", "garlic", "milk", "butter"],
      qty: {"mushroom":"1 cup","onion":"1","garlic":"2 cloves","milk":"1/2 cup","butter":"1 tbsp"},
      steps: ["Dice onion and garlic and soften in 1 tbsp butter or oil over medium heat 4 to 5 minutes.", "Chop mushroom into small pieces and add them to the pot.", "Add 4 cups water or stock, bring to a gentle bubble, and simmer 8 to 12 minutes.", "Stir in 1/2 cup milk over low heat until warm, without boiling.", "Season with salt, ladle into bowls, and finish with scallion if available."],
      source: {
        platform: 'YouTube Shorts',
        title: "This Easy Creamy Mushroom Soup helps me lose weight #shorts",
        creator: "HungryHappens",
        url: "https://www.youtube.com/shorts/-4D4_8gwtOg",
        creatorUrl: "https://www.youtube.com/@hungry.happens"
      },
      ...PHOTOS.ramen
    },
    {
      id: "YL5DWctTW2s",
      name: "Korean Steamed Eggs",
      description: "A simple egg forward breakfast with clear doneness cues. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Korean", "Fast"],
      cuisine: "korean",
      ingredients: ["egg", "scallion", "soy-sauce", "sesame-oil"],
      qty: {"egg":"2","scallion":"2 tbsp","soy-sauce":"1 tbsp","sesame-oil":"1 tsp"},
      steps: ["Crack 2 eggs into the pan and fry over medium heat 2 to 3 minutes, until the whites are set.", "Slice the scallion thin and sprinkle it over the top.", "Finish with soy-sauce and sesame-oil and serve right away."],
      source: {
        platform: 'YouTube Shorts',
        title: "Quick & Fluffy Korean Steamed Eggs in 5 Min – Microwave Only! ⏱️🍳",
        creator: "The Simple Basket",
        url: "https://www.youtube.com/shorts/YL5DWctTW2s",
        creatorUrl: "https://www.youtube.com/@TheSimpleBasket"
      },
      ...PHOTOS.rice
    },
    {
      id: "C_WGnSVa9Vs",
      name: "Spam Musubi Bowl",
      description: "A balanced rice bowl with protein, crunch, and a simple sauce. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Hawaiian", "Bowl"],
      cuisine: "hawaiian",
      ingredients: ["spam", "rice", "cucumber", "soy-sauce", "sesame-seeds"],
      qty: {"spam":"4 slices","rice":"1 cup","cucumber":"1/2 cup","soy-sauce":"1 tbsp","sesame-seeds":"1 tsp"},
      steps: ["Cook 1 cup rice according to the package, then fluff and keep it warm.", "Slice Spam into 1/2 inch pieces and sear in a dry pan 2 minutes per side.", "Slice or chop cucumber into bite size pieces.", "Pile the warm rice into bowls and arrange the protein and vegetables on top.", "Drizzle with soy-sauce and sprinkle with sesame seeds if using."],
      source: {
        platform: 'YouTube Shorts',
        title: "Spam Musubi Bowl",
        creator: "Kwokspots",
        url: "https://www.youtube.com/shorts/C_WGnSVa9Vs",
        creatorUrl: "https://www.youtube.com/@kwokspots"
      },
      ...PHOTOS.rice
    },
    {
      id: "ADaV-arTNOQ",
      name: "Five Minute Tofu",
      description: "Crisp edged tofu with a quick pan sauce and pantry aromatics. Inspired by a verified Shorts post.",
      minutes: 10,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Fast", "Tofu"],
      cuisine: "simple",
      ingredients: ["tofu", "garlic", "soy-sauce", "sesame-oil", "scallion"],
      qty: {"tofu":"7 oz","garlic":"2 cloves","soy-sauce":"1 tbsp","sesame-oil":"1 tsp","scallion":"2 tbsp"},
      steps: ["Press 7 oz tofu 10 minutes under a weight, then cut it into even cubes.", "Heat 2 tbsp oil in a pan over medium-high heat and sear the tofu 3 to 4 minutes per side until crisp.", "Mince 2 cloves garlic and stir it into the pan for 30 seconds.", "Add soy-sauce and sesame-oil and toss 1 minute until the tofu is glossy.", "Slice the scallion thin and scatter it over the top.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "5 MINUTE TOFU RECIPE",
        creator: "Two Plaid Aprons",
        url: "https://www.youtube.com/shorts/ADaV-arTNOQ",
        creatorUrl: "https://www.youtube.com/@TwoPlaidAprons"
      },
      ...PHOTOS.bowl
    },
    {
      id: "-stdwPGqHxw",
      name: "Cashew Tofu Stir Fry",
      description: "Crisp edged tofu with a quick pan sauce and pantry aromatics. Inspired by a verified Shorts post.",
      minutes: 18,
      difficulty: "Easy",
      score: 4.6,
      tags: ["Stir fry", "Tofu"],
      cuisine: "simple",
      ingredients: ["tofu", "broccoli", "bell-pepper", "soy-sauce", "garlic", "oil"],
      qty: {"tofu":"7 oz","broccoli":"1 cup","bell-pepper":"1","soy-sauce":"1 tbsp","garlic":"2 cloves","oil":"For cooking"},
      steps: ["Press 7 oz tofu 10 minutes under a weight, then cut it into even cubes.", "Heat 2 tbsp oil in a pan over medium-high heat and sear the tofu 3 to 4 minutes per side until crisp.", "Chop broccoli and bell-pepper and stir fry in the same pan for 2 minutes.", "Mince 2 cloves garlic and stir it into the pan for 30 seconds.", "Add soy-sauce and toss 1 minute until the tofu is glossy.", "Taste, adjust salt, and serve hot."],
      source: {
        platform: 'YouTube Shorts',
        title: "Cashew Tofu Stir Fry Recipe",
        creator: "Tess Begg",
        url: "https://www.youtube.com/shorts/-stdwPGqHxw",
        creatorUrl: "https://www.youtube.com/@TessBegg"
      },
      ...PHOTOS.bowl
    },
    {
      id: "ikgOf0qIq9Y",
      name: "Korean Cabbage Beef Soup",
      description: "A gentle one-pot soup with softened aromatics and a clean finish. Inspired by a verified Shorts post.",
      minutes: 30,
      difficulty: "Easy",
      score: 4.7,
      tags: ["Korean", "Soup"],
      cuisine: "korean",
      ingredients: ["beef", "napa-cabbage", "onion", "garlic", "soy-sauce", "scallion"],
      qty: {"beef":"8 oz","napa-cabbage":"2 cups","onion":"1","garlic":"2 cloves","soy-sauce":"1 tbsp","scallion":"2 tbsp"},
      steps: ["Dice onion and garlic and scallion and soften in 1 tbsp butter or oil over medium heat 4 to 5 minutes.", "Chop napa-cabbage into small pieces and add them to the pot.", "Add 8 oz sliced beef and brown it 2 minutes before adding liquid.", "Add 4 cups water or stock, bring to a gentle bubble, and simmer 8 to 12 minutes.", "Season with salt, ladle into bowls, and finish with scallion if available."],
      source: {
        platform: 'YouTube Shorts',
        title: "Korean cabbage n beef soup #shorts",
        creator: "Basic Sunday Cooking",
        url: "https://www.youtube.com/shorts/ikgOf0qIq9Y",
        creatorUrl: "https://www.youtube.com/@basicsunday_cooking"
      },
      ...PHOTOS.ramen
    },
    {
      id: "P9J-x3ODFxA",
      name: "Salmon Poke Bowl",
      description: "A balanced rice bowl with protein, crunch, and a simple sauce. Inspired by a verified Shorts post.",
      minutes: 15,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Hawaiian", "No cook"],
      cuisine: "hawaiian",
      ingredients: ["salmon", "rice", "cucumber", "avocado", "soy-sauce", "sesame-seeds"],
      qty: {"salmon":"6 oz","rice":"1 cup","cucumber":"1/2 cup","avocado":"1","soy-sauce":"1 tbsp","sesame-seeds":"1 tsp"},
      steps: ["Cook 1 cup rice according to the package, then fluff and keep it warm.", "Pat 6 oz salmon dry and sear skin side down 4 minutes, then flip 2 minutes, until 145°F / 63°C.", "Slice or chop cucumber and avocado into bite size pieces.", "Pile the warm rice into bowls and arrange the protein and vegetables on top.", "Drizzle with soy-sauce and sprinkle with sesame seeds if using."],
      source: {
        platform: 'YouTube Shorts',
        title: "Salmon poke bowl #shorts",
        creator: "Owen Han",
        url: "https://www.youtube.com/shorts/P9J-x3ODFxA",
        creatorUrl: "https://www.youtube.com/@owen.han"
      },
      ...PHOTOS.sushi
    },
    {
      id: "GBfjMckKVaU",
      name: "Spam Musubi Recipe",
      description: "Hawaiian style rice and Spam with a crisp nori wrap. Inspired by a verified Shorts post.",
      minutes: 20,
      difficulty: "Easy",
      score: 4.8,
      tags: ["Hawaiian", "Pantry"],
      cuisine: "hawaiian",
      ingredients: ["spam", "rice", "nori", "soy-sauce", "sesame-seeds"],
      qty: {"spam":"4 slices","rice":"1 cup","nori":"2 sheets","soy-sauce":"1 tbsp","sesame-seeds":"1 tsp"},
      steps: ["Cook 1 cup short grain rice according to the package, then let it steam covered 5 minutes.", "Slice Spam into 1/2 inch rectangles and sear in a dry pan over medium heat 2 minutes per side until browned.", "Wet your hands and press the warm rice into a small block the same size as the Spam.", "Wrap a strip of nori around the rice and Spam, pressing lightly so it seals.", "Brush with a little soy sauce and sprinkle with sesame seeds.", "Serve immediately, or chill 10 minutes for a cleaner slice."],
      source: {
        platform: 'YouTube Shorts',
        title: "SPAM Musubi | Recipes Jordan Should Know Ep. 2 #cooking #recipe",
        creator: "Da LumpiaBros",
        url: "https://www.youtube.com/shorts/GBfjMckKVaU",
        creatorUrl: "https://www.youtube.com/@lumpiabros"
      },
      ...PHOTOS.rice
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
    creditsList: document.getElementById('creditsList'),
    sourcesBtn: document.getElementById('sourcesBtn'),
    sourcesDialog: document.getElementById('sourcesDialog'),
    sourcesClose: document.getElementById('sourcesClose'),
    sourceList: document.getElementById('sourceList')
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
          <a class="source-link" href="${recipe.source.url}" target="_blank" rel="noopener noreferrer">YouTube Shorts source &#8599;</a>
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
      el.resultSummary.textContent = `These are source linked Shorts recipes. Add a few ingredients to see personalized matches across ${kitchenLabel}.`;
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
          <p class="section-label">Shorts find / House score ${recipe.score.toFixed(1)}</p>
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
        <p class="photo-note">Photo: ${recipe.credit.title} by ${recipe.credit.artist}, ${recipe.credit.license}. Visual reference only; it may not show the exact dish.</p>
        <p class="source-note">Recipe source: <a href="${recipe.source.url}" target="_blank" rel="noopener noreferrer">${recipe.source.title}</a> by ${recipe.source.creator} on YouTube Shorts. The method below is a simple home-kitchen adaptation, not a transcript of the post.</p>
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

  function renderSources() {
    el.sourceList.innerHTML = RECIPES.map((recipe, index) => `
      <div><b>${String(index + 1).padStart(2, '0')}. ${recipe.name}</b><br><a href="${recipe.source.url}" target="_blank" rel="noopener noreferrer">${recipe.source.title}</a> by ${recipe.source.creator}</div>
    `).join('');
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
  el.sourcesBtn.addEventListener('click', () => openDialog(el.sourcesDialog));
  el.sourcesClose.addEventListener('click', () => closeDialog(el.sourcesDialog));

  [el.recipeDialog, el.helpDialog, el.creditsDialog, el.sourcesDialog].forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener('close', () => {
      document.body.style.overflow = '';
    });
  });

  renderCredits();
  renderSources();
  render();
})();

(function () {
  'use strict';

  const HERO_IMAGE = 'src/assets/images/hero_campus_dining_1796052642805.jpg';
  const IMG_SOUTH_INDIAN = 'src/assets/images/dish_south_indian_1796052644152.jpg';
  const IMG_RICE_MEALS = 'src/assets/images/dish_rice_meals_1796052643748.jpg';
  const IMG_WRAPS_SANDWICHES = 'src/assets/images/dish_wraps_sandwiches_1796052644305.jpg';
  const IMG_HEALTHY_BEVERAGES = 'src/assets/images/dish_healthy_beverages_1796052645383.jpg';
  const IMG_BURGERS_COMBOS = 'src/assets/images/dish_burgers_combos_1796052645282.jpg';

  const CAMPUS_LOCATIONS = [
    {
      id: 'campus-south',
      name: 'South Tech University (Demo Campus)',
      area: 'Main Hostel & Academic Block',
    },
    {
      id: 'campus-north',
      name: 'North Ridge College (Demo Zone)',
      area: 'Library Gate & Student Union',
    },
    {
      id: 'campus-east',
      name: 'Eastside Engineering Hub (Demo)',
      area: 'Block C Canteen Road',
    },
    {
      id: 'campus-west',
      name: 'Metro Arts & Science Campus (Demo)',
      area: 'Banyan Courtyard',
    },
  ];

  const DEMO_RESTAURANTS = [
    {
      id: 'rest-tiffin',
      name: 'Madras Tiffin Express',
      cuisineType: 'South Indian',
      priceRange: '₹30 – ₹90',
      distance: '0.2 km from Hostel Gate',
      description:
        'Demo campus tiffin counter known for quick morning idli plates, crisp dosas, and light breakfast staples.',
      image: IMG_SOUTH_INDIAN,
      categories: ['Budget-friendly', 'Vegetarian', 'South Indian'],
      isPureVeg: true,
    },
    {
      id: 'rest-quad',
      name: 'The Quad Grill & Wraps',
      cuisineType: 'Fast Food & Wraps',
      priceRange: '₹60 – ₹150',
      distance: '0.4 km from Lecture Hall',
      description:
        'Demo student hangout serving grilled wraps, toasted club sandwiches, and classic burger combos between classes.',
      image: IMG_WRAPS_SANDWICHES,
      categories: ['Budget-friendly', 'Fast food', 'Cafes'],
      isPureVeg: false,
    },
    {
      id: 'rest-mess',
      name: 'Spice Route Student Bowl',
      cuisineType: 'North Indian & Rice Bowls',
      priceRange: '₹90 – ₹170',
      distance: '0.5 km from Main Gate',
      description:
        'Demo meal spot offering generous fried rice bowls, rajma chawal, and balanced veg and chicken thali combos.',
      image: IMG_RICE_MEALS,
      categories: ['Budget-friendly', 'North Indian'],
      isPureVeg: false,
    },
    {
      id: 'rest-green',
      name: 'GreenBowl Campus Bar',
      cuisineType: 'Healthy Bowls & Juices',
      priceRange: '₹40 – ₹120',
      distance: '0.3 km from Sports Complex',
      description:
        'Demo juice and salad bar serving seasonal fruit bowls, sprout salads, and fresh cold-pressed beverages.',
      image: IMG_HEALTHY_BEVERAGES,
      categories: ['Budget-friendly', 'Vegetarian', 'Cafes'],
      isPureVeg: true,
    },
    {
      id: 'rest-chai',
      name: 'Chai & Bun Study Cafe',
      cuisineType: 'Cafe & Light Bites',
      priceRange: '₹35 – ₹110',
      distance: '0.3 km from Central Library',
      description:
        'Demo quiet study cafe with cold coffee, toasted sandwiches, masala poha, and affordable evening snacks.',
      image: IMG_BURGERS_COMBOS,
      categories: ['Budget-friendly', 'Cafes', 'Fast food'],
      isPureVeg: true,
    },
    {
      id: 'rest-dhaba',
      name: 'Annapurna Campus Kitchen',
      cuisineType: 'North Indian Meals',
      priceRange: '₹80 – ₹180',
      distance: '0.7 km from PG Lane',
      description:
        'Demo homestyle dining room serving budget thalis, chole bhature, and wholesome dinner combos for hostelers.',
      image: IMG_RICE_MEALS,
      categories: ['Vegetarian', 'North Indian', 'Budget-friendly'],
      isPureVeg: true,
    },
  ];

  const FOOD_ITEMS = [
    {
      id: 'food-idli',
      name: 'Steamed Idli (2 pcs)',
      category: 'Breakfast',
      cuisineLabel: 'South Indian',
      restaurantId: 'rest-tiffin',
      restaurantName: 'Madras Tiffin Express',
      price: 30,
      isVeg: true,
      prepTime: '8 mins',
      description: 'Soft steamed rice cakes served with warm sambar and fresh coconut chutney.',
      image: IMG_SOUTH_INDIAN,
      isPopular: true,
      isStudentFavourite: true,
      tags: ['Vegetarian', 'Healthy', 'Less spicy', 'Budget-friendly'],
      filterTags: ['Vegetarian', 'Healthy', 'Popular'],
    },
    {
      id: 'food-juice',
      name: 'Fresh Seasonal Juice',
      category: 'Beverages',
      cuisineLabel: 'Fresh Pressed',
      restaurantId: 'rest-green',
      restaurantName: 'GreenBowl Campus Bar',
      price: 40,
      isVeg: true,
      prepTime: '5 mins',
      description: 'Chilled freshly pressed orange and sweet lime juice without added syrup.',
      image: IMG_HEALTHY_BEVERAGES,
      isPopular: true,
      tags: ['Vegetarian', 'Healthy', 'Less spicy', 'Budget-friendly'],
      filterTags: ['Vegetarian', 'Healthy', 'Popular'],
    },
    {
      id: 'food-poha',
      name: 'Kanda Masala Poha',
      category: 'Breakfast',
      cuisineLabel: 'Light Breakfast',
      restaurantId: 'rest-chai',
      restaurantName: 'Chai & Bun Study Cafe',
      price: 35,
      isVeg: true,
      prepTime: '10 mins',
      description: 'Flattened rice tossed with mustard seeds, roasted peanuts, coriander, and lemon.',
      image: IMG_SOUTH_INDIAN,
      tags: ['Vegetarian', 'Healthy', 'Less spicy', 'Budget-friendly'],
      filterTags: ['Vegetarian', 'Healthy', 'Snacks'],
    },
    {
      id: 'food-maggi',
      name: 'Classic Masala Noodles',
      category: 'Snacks',
      cuisineLabel: 'Hostel Classic',
      restaurantId: 'rest-chai',
      restaurantName: 'Chai & Bun Study Cafe',
      price: 45,
      isVeg: true,
      prepTime: '8 mins',
      description: 'Hot spiced campus-style vegetable noodles cooked with peas and sweet corn.',
      image: IMG_WRAPS_SANDWICHES,
      isPopular: true,
      isStudentFavourite: true,
      tags: ['Vegetarian', 'Budget-friendly'],
      filterTags: ['Vegetarian', 'Snacks', 'Popular'],
    },
    {
      id: 'food-dosa',
      name: 'Crispy Masala Dosa',
      category: 'Breakfast',
      cuisineLabel: 'South Indian',
      restaurantId: 'rest-tiffin',
      restaurantName: 'Madras Tiffin Express',
      price: 50,
      isVeg: true,
      prepTime: '10 mins',
      description: 'Golden roasted dosa filled with mildly spiced potato masala and chutneys.',
      image: IMG_SOUTH_INDIAN,
      isPopular: true,
      isStudentFavourite: true,
      tags: ['Vegetarian', 'Less spicy', 'Budget-friendly'],
      filterTags: ['Vegetarian', 'Popular'],
    },
    {
      id: 'food-cold-coffee',
      name: 'Iced Campus Cold Coffee',
      category: 'Beverages',
      cuisineLabel: 'Cafe Beverage',
      restaurantId: 'rest-chai',
      restaurantName: 'Chai & Bun Study Cafe',
      price: 55,
      isVeg: true,
      prepTime: '5 mins',
      description: 'Blended chilled milk coffee with light cocoa dust for afternoon study sessions.',
      image: IMG_BURGERS_COMBOS,
      isPopular: true,
      tags: ['Vegetarian', 'Less spicy', 'Budget-friendly'],
      filterTags: ['Vegetarian', 'Popular'],
    },
    {
      id: 'food-sandwich',
      name: 'Grilled Veg Sandwich',
      category: 'Snacks',
      cuisineLabel: 'Cafe Snack',
      restaurantId: 'rest-quad',
      restaurantName: 'The Quad Grill & Wraps',
      price: 60,
      isVeg: true,
      prepTime: '10 mins',
      description: 'Toasted multigrain bread layered with cucumber, bell pepper, tomato, and mint spread.',
      image: IMG_WRAPS_SANDWICHES,
      isPopular: true,
      tags: ['Vegetarian', 'Less spicy', 'Budget-friendly'],
      filterTags: ['Vegetarian', 'Snacks', 'Popular'],
    },
    {
      id: 'food-uttapam',
      name: 'Onion Tomato Uttapam',
      category: 'Breakfast',
      cuisineLabel: 'South Indian',
      restaurantId: 'rest-tiffin',
      restaurantName: 'Madras Tiffin Express',
      price: 65,
      isVeg: true,
      prepTime: '12 mins',
      description: 'Thick savoury rice-lentil pancake topped with diced onions, tomatoes, and herbs.',
      image: IMG_SOUTH_INDIAN,
      tags: ['Vegetarian', 'Healthy', 'Less spicy', 'Budget-friendly'],
      filterTags: ['Vegetarian', 'Healthy'],
    },
    {
      id: 'food-sprout-salad',
      name: 'Protein Sprouts & Peanut Salad',
      category: 'Healthy',
      cuisineLabel: 'Healthy Bowl',
      restaurantId: 'rest-green',
      restaurantName: 'GreenBowl Campus Bar',
      price: 70,
      isVeg: true,
      prepTime: '7 mins',
      description: 'Steamed moong sprouts, roasted peanuts, cucumber, and tangy lime dressing.',
      image: IMG_HEALTHY_BEVERAGES,
      tags: ['Vegetarian', 'Healthy', 'High-protein', 'Less spicy', 'Budget-friendly'],
      filterTags: ['Vegetarian', 'Healthy', 'Snacks'],
    },
    {
      id: 'food-egg-toast',
      name: 'Egg Bhurji & Toasted Pav',
      category: 'Breakfast',
      cuisineLabel: 'Quick Protein',
      restaurantId: 'rest-quad',
      restaurantName: 'The Quad Grill & Wraps',
      price: 75,
      isVeg: false,
      prepTime: '10 mins',
      description: 'Scrambled spiced eggs cooked with onions and coriander, served with buttered pav.',
      image: IMG_WRAPS_SANDWICHES,
      tags: ['Non-vegetarian', 'High-protein', 'Budget-friendly'],
      filterTags: ['Non-Vegetarian', 'Snacks'],
    },
    {
      id: 'food-fruit-bowl',
      name: 'Fresh Fruit & Granola Bowl',
      category: 'Healthy',
      cuisineLabel: 'Healthy Bowl',
      restaurantId: 'rest-green',
      restaurantName: 'GreenBowl Campus Bar',
      price: 80,
      isVeg: true,
      prepTime: '6 mins',
      description: 'Seasonal diced mango, kiwi, pomegranate pearls, and crunchy toasted oat granola.',
      image: IMG_HEALTHY_BEVERAGES,
      isPopular: true,
      tags: ['Vegetarian', 'Healthy', 'Less spicy', 'Budget-friendly'],
      filterTags: ['Vegetarian', 'Healthy', 'Popular'],
    },
    {
      id: 'food-paneer-wrap',
      name: 'Grilled Paneer Wrap',
      category: 'Snacks',
      cuisineLabel: 'Wraps & Rolls',
      restaurantId: 'rest-quad',
      restaurantName: 'The Quad Grill & Wraps',
      price: 90,
      isVeg: true,
      prepTime: '12 mins',
      description: 'Char-grilled cottage cheese cubes wrapped in whole wheat roti with crisp veggies.',
      image: IMG_WRAPS_SANDWICHES,
      isPopular: true,
      isStudentFavourite: true,
      tags: ['Vegetarian', 'High-protein', 'Budget-friendly'],
      filterTags: ['Vegetarian', 'Snacks', 'Popular'],
    },
    {
      id: 'food-rajma-chawal',
      name: 'Homestyle Rajma Chawal Bowl',
      category: 'Lunch',
      cuisineLabel: 'North Indian',
      restaurantId: 'rest-dhaba',
      restaurantName: 'Annapurna Campus Kitchen',
      price: 95,
      isVeg: true,
      prepTime: '14 mins',
      description: 'Slow-simmered red kidney bean curry served over steamed basmati rice with pickle.',
      image: IMG_RICE_MEALS,
      isStudentFavourite: true,
      tags: ['Vegetarian', 'High-protein', 'Less spicy', 'Budget-friendly'],
      filterTags: ['Vegetarian', 'Popular'],
    },
    {
      id: 'food-veg-fried-rice',
      name: 'Veg Fried Rice Bowl',
      category: 'Lunch',
      cuisineLabel: 'Rice Bowl',
      restaurantId: 'rest-mess',
      restaurantName: 'Spice Route Student Bowl',
      price: 100,
      isVeg: true,
      prepTime: '12 mins',
      description: 'Wok-tossed basmati rice with crunchy carrots, beans, spring onion, and mild soy.',
      image: IMG_RICE_MEALS,
      isPopular: true,
      isStudentFavourite: true,
      tags: ['Vegetarian', 'Less spicy', 'Budget-friendly'],
      filterTags: ['Vegetarian', 'Popular'],
    },
    {
      id: 'food-burger',
      name: 'Crispy Veggie Burger',
      category: 'Snacks',
      cuisineLabel: 'Fast Food',
      restaurantId: 'rest-quad',
      restaurantName: 'The Quad Grill & Wraps',
      price: 110,
      isVeg: true,
      prepTime: '12 mins',
      description: 'Herb potato-pea patty with melted cheese slice, crisp lettuce, and toasted brioche bun.',
      image: IMG_BURGERS_COMBOS,
      isPopular: true,
      isStudentFavourite: true,
      tags: ['Vegetarian', 'Less spicy'],
      filterTags: ['Vegetarian', 'Snacks', 'Popular'],
    },
    {
      id: 'food-chicken-roll',
      name: 'Herb Chicken Roll',
      category: 'Dinner',
      cuisineLabel: 'Wraps & Rolls',
      restaurantId: 'rest-quad',
      restaurantName: 'The Quad Grill & Wraps',
      price: 115,
      isVeg: false,
      prepTime: '14 mins',
      description: 'Tender roasted chicken strips tossed with onions and garlic yogurt dressing in a wrap.',
      image: IMG_WRAPS_SANDWICHES,
      tags: ['Non-vegetarian', 'High-protein'],
      filterTags: ['Non-Vegetarian', 'Snacks'],
    },
    {
      id: 'food-chicken-rice',
      name: 'Spiced Chicken Rice Bowl',
      category: 'Lunch',
      cuisineLabel: 'Rice Bowl',
      restaurantId: 'rest-mess',
      restaurantName: 'Spice Route Student Bowl',
      price: 120,
      isVeg: false,
      prepTime: '15 mins',
      description: 'Aromatic fried rice topped with seared pepper chicken and crisp cucumber salad.',
      image: IMG_RICE_MEALS,
      isPopular: true,
      isStudentFavourite: true,
      tags: ['Non-vegetarian', 'High-protein'],
      filterTags: ['Non-Vegetarian', 'Popular'],
    },
    {
      id: 'food-chole-bhature',
      name: 'Chole Bhature Plate',
      category: 'Dinner',
      cuisineLabel: 'North Indian',
      restaurantId: 'rest-dhaba',
      restaurantName: 'Annapurna Campus Kitchen',
      price: 130,
      isVeg: true,
      prepTime: '15 mins',
      description: 'Spiced chickpea curry paired with two fluffy golden bhaturas and sliced onions.',
      image: IMG_RICE_MEALS,
      isStudentFavourite: true,
      tags: ['Vegetarian'],
      filterTags: ['Vegetarian'],
    },
    {
      id: 'food-veg-combo',
      name: 'Veg Meal Combo',
      category: 'Dinner',
      cuisineLabel: 'Full Meal',
      restaurantId: 'rest-dhaba',
      restaurantName: 'Annapurna Campus Kitchen',
      price: 150,
      isVeg: true,
      prepTime: '16 mins',
      description: 'Complete student meal with paneer curry, dal tadka, 2 rotis, steamed rice, and salad.',
      image: IMG_RICE_MEALS,
      isPopular: true,
      isStudentFavourite: true,
      tags: ['Vegetarian', 'High-protein', 'Less spicy'],
      filterTags: ['Vegetarian', 'Popular'],
    },
    {
      id: 'food-chicken-combo',
      name: 'High-Protein Chicken Meal Box',
      category: 'Dinner',
      cuisineLabel: 'Full Meal',
      restaurantId: 'rest-mess',
      restaurantName: 'Spice Route Student Bowl',
      price: 185,
      isVeg: false,
      prepTime: '18 mins',
      description: 'Grilled herb chicken breast, jeera rice, sautéed greens, and light yogurt dip.',
      image: IMG_RICE_MEALS,
      tags: ['Non-vegetarian', 'Healthy', 'High-protein', 'Less spicy'],
      filterTags: ['Non-Vegetarian', 'Healthy'],
    },
  ];

  const SAMPLE_DEALS = [
    {
      id: 'deal-morning',
      title: '8 AM Lecture Breakfast Combo',
      offerPrice: 60,
      originalPrice: 75,
      discountLabel: 'Sample Save ₹15',
      categoryLabel: 'Breakfast Combo',
      description:
        'Illustrative sample morning bundle pairing crispy masala dosa with a refreshing fresh juice.',
      includedItems: ['Crispy Masala Dosa (1)', 'Half Fresh Orange Juice (1)'],
      restaurantName: 'Madras Tiffin Express',
      image: IMG_SOUTH_INDIAN,
      suggestedFoodId: 'food-dosa',
    },
    {
      id: 'deal-snack',
      title: 'Library Break Wrap & Coffee Bundle',
      offerPrice: 120,
      originalPrice: 145,
      discountLabel: 'Sample Save ₹25',
      categoryLabel: 'Snack Offer',
      description:
        'Illustrative sample evening study break deal with a filling paneer wrap and chilled cold coffee.',
      includedItems: ['Grilled Paneer Wrap (1)', 'Iced Campus Cold Coffee (1)'],
      restaurantName: 'The Quad Grill & Wraps',
      image: IMG_WRAPS_SANDWICHES,
      suggestedFoodId: 'food-paneer-wrap',
    },
    {
      id: 'deal-group',
      title: 'Hostel Squad 4-Bowl Rice Pack',
      offerPrice: 360,
      originalPrice: 440,
      discountLabel: 'Sample ₹90 / student',
      categoryLabel: 'Group Meal Offer',
      description:
        'Illustrative sample group bundle designed for 4 friends sharing dinner after late labs.',
      includedItems: ['Veg Fried Rice Bowls (2)', 'Spiced Chicken Rice Bowls (2)'],
      restaurantName: 'Spice Route Student Bowl',
      image: IMG_RICE_MEALS,
      suggestedFoodId: 'food-veg-fried-rice',
    },
    {
      id: 'deal-healthy',
      title: 'Post-Sports Fresh Recharge Bundle',
      offerPrice: 105,
      originalPrice: 120,
      discountLabel: 'Sample Save ₹15',
      categoryLabel: 'Student Meal Bundle',
      description:
        'Illustrative sample healthy pick combining seasonal fresh fruits with cold-pressed citrus juice.',
      includedItems: ['Fresh Fruit & Granola Bowl (1)', 'Fresh Seasonal Juice (1)'],
      restaurantName: 'GreenBowl Campus Bar',
      image: IMG_HEALTHY_BEVERAGES,
      suggestedFoodId: 'food-fruit-bowl',
    },
    {
      id: 'deal-weekend',
      title: 'Weekend Burger & Wedges Meal',
      offerPrice: 140,
      originalPrice: 165,
      discountLabel: 'Limited-Time Demo Deal',
      categoryLabel: 'Combo Meal',
      description:
        'Illustrative sample weekend treat pairing a crispy veggie burger with seasoned potato wedges.',
      includedItems: ['Crispy Veggie Burger (1)', 'Spiced Potato Wedges & Iced Tea'],
      restaurantName: 'Chai & Bun Study Cafe',
      image: IMG_BURGERS_COMBOS,
      suggestedFoodId: 'food-burger',
    },
  ];

  const DEFAULT_PROFILE = {
    name: 'Sreenithi V',
    college: 'National Institute of Campus Studies',
    locationId: 'campus-south',
    preferences: ['Vegetarian', 'Budget-friendly'],
    budgetPreference: 150,
  };

  const PRESET_BUDGETS = [50, 100, 150, 200, 300];
  const BUDGET_FILTERS = ['Vegetarian', 'Non-Vegetarian', 'Healthy', 'Snacks', 'Popular'];
  const PREFERENCE_OPTIONS = [
    'Vegetarian',
    'Non-vegetarian',
    'Healthy',
    'High-protein',
    'Less spicy',
    'Budget-friendly',
  ];
  const RESTAURANT_FILTERS = [
    'All',
    'Budget-friendly',
    'Vegetarian',
    'Cafes',
    'Fast food',
    'South Indian',
    'North Indian',
  ];
  const FOOD_CATEGORIES = [
    { id: 'All', label: 'All Cravings', sub: 'Full demo menu' },
    { id: 'Breakfast', label: 'Breakfast', sub: 'Idli, Dosa, Poha' },
    { id: 'Lunch', label: 'Lunch', sub: 'Rice Bowls & Meals' },
    { id: 'Dinner', label: 'Dinner', sub: 'Thalis & Rolls' },
    { id: 'Snacks', label: 'Snacks', sub: 'Wraps & Burgers' },
    { id: 'Beverages', label: 'Beverages', sub: 'Juice & Cold Coffee' },
    { id: 'Healthy', label: 'Healthy Food', sub: 'Fruit & Sprout Bowls' },
  ];

  function readStored(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStored(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [key, val] of Object.entries(attrs)) {
        if (val === null || val === undefined || val === false) continue;
        if (key === 'className') {
          node.className = val;
        } else if (key === 'text') {
          node.textContent = String(val);
        } else if (key.startsWith('on') && typeof val === 'function') {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else if (key === 'dataset' && typeof val === 'object') {
          for (const [dKey, dVal] of Object.entries(val)) {
            node.dataset[dKey] = String(dVal);
          }
        } else if (val === true) {
          node.setAttribute(key, '');
        } else {
          node.setAttribute(key, String(val));
        }
      }
    }
    if (children !== undefined && children !== null) {
      const list = Array.isArray(children) ? children : [children];
      for (const child of list) {
        if (child === null || child === undefined || child === false) continue;
        if (typeof child === 'string' || typeof child === 'number') {
          node.appendChild(document.createTextNode(String(child)));
        } else {
          node.appendChild(child);
        }
      }
    }
    return node;
  }

  function createImageWithFallback(src, alt, fallbackTitle) {
    const wrapper = el('div', { className: 'card-media' });
    const img = el('img', {
      src,
      alt,
      referrerpolicy: 'no-referrer',
      loading: 'lazy',
    });
    img.addEventListener('error', () => {
      wrapper.textContent = '';
      wrapper.appendChild(
        el('div', { className: 'image-fallback', role: 'img', 'aria-label': alt }, [
          el('span', { text: fallbackTitle }),
        ])
      );
    });
    wrapper.appendChild(img);
    return wrapper;
  }

  const state = {
    activeTab: 'home',
    searchQuery: '',
    selectedCategory: 'All',
    shelfMode: 'popular',
    selectedBudget: readStored('campusbite_budget', DEFAULT_PROFILE.budgetPreference),
    budgetFilters: [],
    budgetError: '',
    restaurantFilter: 'All',
    profile: (function () {
      const stored = readStored('campusbite_profile', DEFAULT_PROFILE);
      if (
        stored &&
        (stored.name === 'Aarav Sharma (Demo Student)' || stored.name === 'Aarav Sharma')
      ) {
        return { ...stored, name: DEFAULT_PROFILE.name };
      }
      return stored;
    })(),
    isEditingProfile: false,
    profileSavedBanner: false,
    profileError: '',
    basket: readStored('campusbite_basket', []),
    isBasketOpen: false,
    simulatedSummaryVisible: false,
    groupName: readStored('campusbite_group_name', 'Hostel Wing 4 Dinner'),
    studentCount: readStored('campusbite_group_count', 4),
    groupItems: readStored('campusbite_group_items', [
      { foodId: 'food-veg-fried-rice', quantity: 2 },
      { foodId: 'food-paneer-wrap', quantity: 1 },
      { foodId: 'food-burger', quantity: 1 },
    ]),
    groupCatalogQuery: '',
    showGroupShare: false,
    groupCopied: false,
    groupCreatedBanner: false,
    activeDealModal: null,
    dealNotice: '',
    activeRestaurantModal: null,
    toastMessage: '',
  };

  let toastTimer = null;

  function persistAll() {
    saveStored('campusbite_profile', state.profile);
    saveStored('campusbite_budget', state.selectedBudget);
    saveStored('campusbite_basket', state.basket);
    saveStored('campusbite_group_name', state.groupName);
    saveStored('campusbite_group_count', state.studentCount);
    saveStored('campusbite_group_items', state.groupItems);
  }

  function showToast(message) {
    state.toastMessage = message;
    renderToast();
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      state.toastMessage = '';
      renderToast();
    }, 2400);
  }

  function renderToast() {
    const root = document.getElementById('toast-root');
    if (!root) return;
    root.textContent = '';
    if (state.toastMessage) {
      root.appendChild(el('div', { className: 'toast-pill', text: state.toastMessage }));
    }
  }

  function getFoodById(id) {
    return FOOD_ITEMS.find((f) => f.id === id);
  }

  function getCurrentLocation() {
    return (
      CAMPUS_LOCATIONS.find((l) => l.id === state.profile.locationId) || CAMPUS_LOCATIONS[0]
    );
  }

  function getBasketQty(foodId) {
    const found = state.basket.find((b) => b.foodId === foodId);
    return found ? found.quantity : 0;
  }

  function getBasketCount() {
    return state.basket.reduce((sum, entry) => sum + entry.quantity, 0);
  }

  function addToBasket(food) {
    const existing = state.basket.find((b) => b.foodId === food.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      state.basket.push({ foodId: food.id, quantity: 1 });
    }
    persistAll();
    showToast(`Added "${food.name}" to basket`);
    renderHeaderCounts();
    renderMain();
    if (state.isBasketOpen) renderBasketDrawer();
  }

  function decrementBasket(foodId) {
    state.basket = state.basket
      .map((b) => (b.foodId === foodId ? { ...b, quantity: b.quantity - 1 } : b))
      .filter((b) => b.quantity > 0);
    persistAll();
    renderHeaderCounts();
    renderMain();
    if (state.isBasketOpen) renderBasketDrawer();
  }

  function removeFromBasket(foodId) {
    state.basket = state.basket.filter((b) => b.foodId !== foodId);
    persistAll();
    renderHeaderCounts();
    renderMain();
    if (state.isBasketOpen) renderBasketDrawer();
  }

  function addToGroup(food) {
    const existing = state.groupItems.find((g) => g.foodId === food.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      state.groupItems.push({ foodId: food.id, quantity: 1 });
    }
    persistAll();
    showToast(`Added "${food.name}" to Group Plan`);
    if (state.activeTab === 'group') renderMain();
  }

  function decrementGroupItem(foodId) {
    state.groupItems = state.groupItems
      .map((g) => (g.foodId === foodId ? { ...g, quantity: g.quantity - 1 } : g))
      .filter((g) => g.quantity > 0);
    persistAll();
    renderMain();
  }

  function removeGroupItem(foodId) {
    state.groupItems = state.groupItems.filter((g) => g.foodId !== foodId);
    persistAll();
    renderMain();
  }

  function navigateTo(tab) {
    state.activeTab = tab;
    state.searchQuery = '';
    const searchInput = document.getElementById('global-search-input');
    const clearBtn = document.getElementById('clear-search-btn');
    if (searchInput) searchInput.value = '';
    if (clearBtn) clearBtn.classList.add('hidden');
    updateNavActiveStates();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateNavActiveStates() {
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      const target = btn.getAttribute('data-nav');
      if (btn.classList.contains('nav-link')) {
        btn.classList.toggle('is-active', target === state.activeTab);
      }
      if (btn.classList.contains('mobile-tab')) {
        const isActive =
          target === state.activeTab ||
          (target === 'budget' && state.activeTab === 'restaurants');
        btn.classList.toggle('is-active', isActive);
      }
    });
  }

  function renderHeaderCounts() {
    const countEl = document.getElementById('header-basket-count');
    if (countEl) {
      countEl.textContent = `(${getBasketCount()})`;
    }
  }

  function createFoodCard(food) {
    const qty = getBasketQty(food.id);
    const dietBox = el(
      'span',
      {
        className: `diet-box ${food.isVeg ? '' : 'is-nonveg'}`,
        'aria-hidden': 'true',
      },
      el('span', { className: 'diet-dot' })
    );

    const meta = el('div', { className: 'card-meta' }, [
      el('span', { className: 'diet-marker' }, [dietBox, food.isVeg ? 'Veg' : 'Non-Veg']),
      el('span', { 'aria-hidden': 'true', text: '·' }),
      el('span', { text: food.category }),
      el('span', { 'aria-hidden': 'true', text: '·' }),
      el('span', { text: food.prepTime }),
    ]);

    const actions = el('div', { className: 'card-actions' });

    actions.appendChild(
      el(
        'button',
        {
          type: 'button',
          className: 'icon-btn',
          title: 'Add to Group Order Planner',
          'aria-label': `Add ${food.name} to Group Order`,
          onclick: () => addToGroup(food),
        },
        el('span', { className: 'group-chip-label', text: '+Grp' })
      )
    );

    if (qty === 0) {
      actions.appendChild(
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          text: 'Add to Basket',
          onclick: () => addToBasket(food),
        })
      );
    } else {
      actions.appendChild(
        el('div', { className: 'stepper', 'aria-label': `Quantity of ${food.name}` }, [
          el('button', {
            type: 'button',
            className: 'stepper-btn',
            'aria-label': `Decrease ${food.name} quantity`,
            text: '−',
            onclick: () => decrementBasket(food.id),
          }),
          el('span', { className: 'stepper-val tabular-nums', text: qty }),
          el('button', {
            type: 'button',
            className: 'stepper-btn',
            'aria-label': `Increase ${food.name} quantity`,
            text: '+',
            onclick: () => addToBasket(food),
          }),
        ])
      );
    }

    return el('article', { className: 'food-card' }, [
      createImageWithFallback(food.image, `${food.name} from ${food.restaurantName}`, food.name),
      el('div', { className: 'card-body' }, [
        el('div', {}, [
          meta,
          el('h3', { className: 'card-title', text: food.name }),
          el('p', { className: 'card-subtitle', text: food.restaurantName }),
          el('p', { className: 'card-desc', text: food.description }),
        ]),
        el('div', { className: 'card-footer' }, [
          el('span', { className: 'price-tag tabular-nums', text: `₹${food.price}` }),
          actions,
        ]),
      ]),
    ]);
  }

  function renderHomeView() {
    const loc = getCurrentLocation();
    const frag = document.createDocumentFragment();

    const heroMedia = el('div', { className: 'hero-media' });
    const heroImg = el('img', {
      src: HERO_IMAGE,
      alt: 'Illustrative campus canteen spread with masala dosa, paneer wrap, fried rice, samosas, and fresh juice',
      referrerpolicy: 'no-referrer',
    });
    heroImg.addEventListener('error', () => {
      heroMedia.textContent = '';
      heroMedia.appendChild(
        el('div', { className: 'image-fallback', text: 'CampusBite Dining Spread' })
      );
    });
    heroMedia.appendChild(heroImg);
    heroMedia.appendChild(
      el('div', { className: 'hero-scrim' }, [
        el('p', {
          className: 'hero-scrim-kicker',
          text: 'Illustrative Demo Selection · Smart Choices. Happy Bites. Student Life.',
        }),
        el('p', {
          className: 'hero-scrim-title',
          text: 'Compare campus meals from ₹30 to ₹185 and split group orders in seconds',
        }),
      ])
    );

    const heroSection = el('section', { className: 'container section-block' }, [
      el('div', { className: 'hero-grid' }, [
        el('div', { className: 'hero-copy' }, [
          el('p', {
            className: 'kicker',
            text: `CampusBite Student Concept · ${loc.area}`,
          }),
          el('h1', {
            className: 'hero-headline',
            text: 'Good Food. Smart Budget. Better Campus Life.',
          }),
          el('p', {
            className: 'hero-text',
            text: 'CampusBite helps college students explore affordable meals around campus, match dishes to dietary preferences, and split group orders cleanly with friends — built as an interactive prototype by Culinary Catalysts.',
          }),
          el('div', { className: 'hero-cta-row' }, [
            el('button', {
              type: 'button',
              className: 'btn btn-lg btn-primary',
              text: 'Explore Food →',
              onclick: () => navigateTo('budget'),
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-lg btn-secondary',
              text: 'Plan a Group Order',
              onclick: () => navigateTo('group'),
            }),
          ]),
        ]),
        heroMedia,
      ]),
      el('div', { className: 'hero-strip' }, [
        el('div', {}, [
          el('p', { className: 'strip-value tabular-nums', text: '₹30 – ₹185' }),
          el('p', { className: 'strip-label', text: '20 illustrative student meals' }),
        ]),
        el('div', {}, [
          el('p', { className: 'strip-value', text: '5 Tiers' }),
          el('p', { className: 'strip-label', text: 'Quick budgets + custom ₹ input' }),
        ]),
        el('div', {}, [
          el('p', { className: 'strip-value', text: 'Per-Student' }),
          el('p', { className: 'strip-label', text: 'Live group order cost splitter' }),
        ]),
        el('div', {}, [
          el('p', { className: 'strip-value', text: '6 Demo Spots' }),
          el('p', { className: 'strip-label', text: 'Fictional campus dining places' }),
        ]),
      ]),
    ]);
    frag.appendChild(heroSection);

    const categoryGrid = el('div', { className: 'category-grid' });
    FOOD_CATEGORIES.forEach((cat) => {
      const active = state.selectedCategory === cat.id;
      categoryGrid.appendChild(
        el(
          'button',
          {
            type: 'button',
            className: `category-card ${active ? 'is-active' : ''}`,
            'aria-pressed': String(active),
            onclick: () => {
              state.selectedCategory = cat.id;
              renderMain();
            },
          },
          [
            el('span', { className: 'category-card-title', text: cat.label }),
            el('span', { className: 'category-card-sub', text: cat.sub }),
          ]
        )
      );
    });

    frag.appendChild(
      el('section', { className: 'container section-block' }, [
        el('h2', { className: 'section-title', text: "What's your food mood today?" }),
        el('p', {
          className: 'section-subtitle',
          text: 'Pick a meal mood to filter illustrative dishes around your campus.',
        }),
        categoryGrid,
      ])
    );

    let shelfFoods;
    let shelfHeading;
    if (state.selectedCategory !== 'All') {
      shelfFoods = FOOD_ITEMS.filter((f) => f.category === state.selectedCategory);
      shelfHeading = `${state.selectedCategory} Picks Near Your Campus`;
    } else if (state.shelfMode === 'popular') {
      shelfFoods = FOOD_ITEMS.filter((f) => f.isPopular).slice(0, 6);
      shelfHeading = 'Popular Near Your Campus';
    } else if (state.shelfMode === 'budget') {
      shelfFoods = [...FOOD_ITEMS]
        .filter((f) => f.price <= 100)
        .sort((a, b) => a.price - b.price)
        .slice(0, 6);
      shelfHeading = 'Budget-Friendly Picks (₹100 or Less)';
    } else {
      shelfFoods = FOOD_ITEMS.filter((f) => f.isStudentFavourite).slice(0, 6);
      shelfHeading = 'Student Favourite Meals';
    }

    const segmented = el('div', { className: 'segmented-group' }, [
      el('button', {
        type: 'button',
        className: `segmented-btn ${state.selectedCategory === 'All' && state.shelfMode === 'popular' ? 'is-active' : ''}`,
        text: 'Popular Near Campus',
        onclick: () => {
          state.selectedCategory = 'All';
          state.shelfMode = 'popular';
          renderMain();
        },
      }),
      el('button', {
        type: 'button',
        className: `segmented-btn ${state.selectedCategory === 'All' && state.shelfMode === 'budget' ? 'is-active' : ''}`,
        text: 'Budget-Friendly Picks',
        onclick: () => {
          state.selectedCategory = 'All';
          state.shelfMode = 'budget';
          renderMain();
        },
      }),
      el('button', {
        type: 'button',
        className: `segmented-btn ${state.selectedCategory === 'All' && state.shelfMode === 'favourites' ? 'is-active' : ''}`,
        text: 'Student Favourites',
        onclick: () => {
          state.selectedCategory = 'All';
          state.shelfMode = 'favourites';
          renderMain();
        },
      }),
    ]);

    frag.appendChild(
      el('section', { className: 'container section-block' }, [
        el('div', { className: 'section-header-row' }, [
          el('div', {}, [
            el('h2', { className: 'section-title', text: shelfHeading }),
            el('p', {
              className: 'section-subtitle',
              text: `Illustrative demo items available around ${loc.name}.`,
            }),
          ]),
          segmented,
        ]),
        el('div', { className: 'cards-grid' }, shelfFoods.map(createFoodCard)),
        el('div', { className: 'shelf-cta-footer' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-secondary',
            text: 'Open Budget-Based Food Finder →',
            onclick: () => navigateTo('budget'),
          }),
        ]),
      ])
    );

    const dealsPreview = el('div', { className: 'surface-panel' }, [
      el('div', { className: 'panel-row-between' }, [
        el('div', {}, [
          el('p', { className: 'kicker', text: 'Illustrative Combos' }),
          el('h2', { className: 'section-title section-title-sm', text: 'Exclusive Student Deals' }),
        ]),
        el('button', {
          type: 'button',
          className: 'footer-link text-link-accent',
          text: 'View all deals →',
          onclick: () => navigateTo('deals'),
        }),
      ]),
      el(
        'div',
        { className: 'preview-list' },
        SAMPLE_DEALS.slice(0, 3).map((deal) =>
          el(
            'button',
            {
              type: 'button',
              className: 'preview-item',
              onclick: () => navigateTo('deals'),
            },
            [
              el('div', { className: 'preview-thumb' }, [
                el('img', { src: deal.image, alt: deal.title, referrerpolicy: 'no-referrer' }),
              ]),
              el('div', { className: 'preview-item-info' }, [
                el('p', {
                  className: 'kicker kicker-tight',
                  text: `${deal.discountLabel} · Sample Offer`,
                }),
                el('p', { className: 'card-title card-title-sm', text: deal.title }),
              ]),
              el('span', { className: 'price-tag tabular-nums', text: `₹${deal.offerPrice}` }),
            ]
          )
        )
      ),
    ]);

    const restPreview = el('div', { className: 'surface-panel' }, [
      el('div', { className: 'panel-row-between' }, [
        el('div', {}, [
          el('p', { className: 'kicker', text: 'Fictional Campus Spots' }),
          el('h2', { className: 'section-title section-title-sm', text: 'Explore Restaurants' }),
        ]),
        el('button', {
          type: 'button',
          className: 'footer-link text-link-accent',
          text: 'Explore all places →',
          onclick: () => navigateTo('restaurants'),
        }),
      ]),
      el(
        'div',
        { className: 'preview-list' },
        DEMO_RESTAURANTS.slice(0, 3).map((rest) =>
          el(
            'button',
            {
              type: 'button',
              className: 'preview-item',
              onclick: () => navigateTo('restaurants'),
            },
            [
              el('div', { className: 'preview-thumb' }, [
                el('img', { src: rest.image, alt: rest.name, referrerpolicy: 'no-referrer' }),
              ]),
              el('div', { className: 'preview-item-info' }, [
                el('p', {
                  className: 'card-subtitle card-subtitle-flush',
                  text: `${rest.cuisineType} · ${rest.distance}`,
                }),
                el('p', { className: 'card-title card-title-sm', text: rest.name }),
              ]),
              el('span', {
                className: 'price-tag price-tag-sm tabular-nums',
                text: rest.priceRange,
              }),
            ]
          )
        )
      ),
    ]);

    frag.appendChild(
      el('section', { className: 'container section-block' }, [
        el('div', { className: 'two-col-grid' }, [dealsPreview, restPreview]),
      ])
    );

    return frag;
  }

  function renderBudgetView() {
    const customInput = el('input', {
      id: 'custom-budget-input',
      type: 'number',
      min: 10,
      max: 5000,
      value: state.selectedBudget,
      className: 'input-field input-budget-custom tabular-nums',
      placeholder: 'e.g. 120',
    });

    const budgetForm = el(
      'form',
      {
        className: 'budget-form',
        onsubmit: (e) => {
          e.preventDefault();
          const val = Number(customInput.value);
          if (!Number.isFinite(val) || val < 10 || val > 5000) {
            state.budgetError = 'Enter a valid demo budget between ₹10 and ₹5,000.';
            renderMain();
            return;
          }
          state.budgetError = '';
          state.selectedBudget = Math.round(val);
          persistAll();
          renderMain();
        },
      },
      [
        customInput,
        el('button', { type: 'submit', className: 'btn btn-dark', text: 'Apply Budget' }),
      ]
    );

    const filtered = FOOD_ITEMS.filter((item) => item.price <= state.selectedBudget)
      .filter((item) =>
        state.budgetFilters.length === 0
          ? true
          : state.budgetFilters.every((f) => item.filterTags.includes(f))
      )
      .sort((a, b) => a.price - b.price);

    const panel = el('div', { className: 'surface-panel' }, [
      el('div', { className: 'section-header-row panel-divider-header' }, [
        el('div', {}, [
          el('p', { className: 'kicker', text: 'Budget-Based Food Finder' }),
          el('h1', { className: 'section-title', text: 'Find Food Within Your Budget' }),
          el('p', {
            className: 'section-subtitle',
            text: 'Select a quick budget tier or enter a custom amount. Only illustrative dishes at or below your limit are shown.',
          }),
        ]),
        el('div', { className: 'stat-tile stat-tile-compact' }, [
          el('span', { className: 'active-limit-label', text: 'Active limit: ' }),
          el('strong', { className: 'tabular-nums', text: `₹${state.selectedBudget}` }),
        ]),
      ]),

      el('div', { className: 'budget-controls-row' }, [
        el('div', {}, [
          el('p', { className: 'field-label', text: 'Quick Budget Tiers' }),
          el(
            'div',
            { className: 'filter-row' },
            PRESET_BUDGETS.map((amt) =>
              el('button', {
                type: 'button',
                className: `budget-tier-btn tabular-nums ${state.selectedBudget === amt ? 'is-active' : ''}`,
                'aria-pressed': String(state.selectedBudget === amt),
                text: `Under ₹${amt}`,
                onclick: () => {
                  state.selectedBudget = amt;
                  state.budgetError = '';
                  persistAll();
                  renderMain();
                },
              })
            )
          ),
        ]),
        el('div', {}, [
          el('label', { for: 'custom-budget-input', className: 'field-label', text: 'Custom Budget (₹)' }),
          budgetForm,
          state.budgetError
            ? el('p', { className: 'notice-error', role: 'alert', text: state.budgetError })
            : null,
        ]),
      ]),

      el('div', { className: 'budget-filters-bar' }, [
        el('div', { className: 'filter-row' }, [
          el('span', { className: 'filter-label-inline', text: 'Filters:' }),
          ...BUDGET_FILTERS.map((f) => {
            const active = state.budgetFilters.includes(f);
            return el('button', {
              type: 'button',
              className: `filter-btn ${active ? 'is-active' : ''}`,
              'aria-pressed': String(active),
              text: f,
              onclick: () => {
                state.budgetFilters = active
                  ? state.budgetFilters.filter((x) => x !== f)
                  : [...state.budgetFilters, f];
                renderMain();
              },
            });
          }),
        ]),
        el('div', { className: 'budget-count-group' }, [
          el('span', {
            className: 'budget-count-text tabular-nums',
            text: `Showing ${filtered.length} ${filtered.length === 1 ? 'item' : 'items'} ≤ ₹${state.selectedBudget}`,
          }),
          state.budgetFilters.length > 0 || state.selectedBudget !== 150
            ? el('button', {
                type: 'button',
                className: 'filter-btn',
                text: 'Reset',
                onclick: () => {
                  state.budgetFilters = [];
                  state.selectedBudget = 150;
                  state.budgetError = '';
                  persistAll();
                  renderMain();
                },
              })
            : null,
        ]),
      ]),

      filtered.length === 0
        ? el('div', { className: 'empty-state' }, [
            el('p', {
              className: 'empty-state-title',
              text: `No demo items match ₹${state.selectedBudget} with the selected filters.`,
            }),
            el('p', {
              className: 'empty-state-desc',
              text: 'Our lowest-priced sample dishes start at ₹30 (Steamed Idli) and ₹40 (Fresh Juice).',
            }),
            el('div', { className: 'empty-state-actions' }, [
              el('button', {
                type: 'button',
                className: 'btn btn-primary',
                text: 'Try ₹100 Budget',
                onclick: () => {
                  state.selectedBudget = 100;
                  persistAll();
                  renderMain();
                },
              }),
              state.budgetFilters.length > 0
                ? el('button', {
                    type: 'button',
                    className: 'btn btn-secondary',
                    text: 'Clear Dietary Filters',
                    onclick: () => {
                      state.budgetFilters = [];
                      renderMain();
                    },
                  })
                : null,
            ]),
          ])
        : el('div', { className: 'cards-grid cards-grid-mt' }, filtered.map(createFoodCard)),
    ]);

    return el('section', { className: 'container section-block' }, panel);
  }

  function buildGroupShareText() {
    const totalItems = state.groupItems.reduce((sum, g) => sum + g.quantity, 0);
    const totalAmount = state.groupItems.reduce((sum, g) => {
      const food = getFoodById(g.foodId);
      return sum + (food ? food.price * g.quantity : 0);
    }, 0);
    const perStudent = state.studentCount > 0 ? Math.round(totalAmount / state.studentCount) : 0;

    return [
      `CampusBite Group Plan: ${state.groupName.trim() || 'CampusBite Group Plan'}`,
      `Students sharing: ${state.studentCount}`,
      `Items (${totalItems}):`,
      ...(state.groupItems.length > 0
        ? state.groupItems.map((g) => {
            const f = getFoodById(g.foodId);
            return f ? `- ${f.name} x${g.quantity} (₹${f.price * g.quantity})` : '';
          })
        : ['- No food items added yet']),
      `Total Order: ₹${totalAmount}`,
      `Estimated Cost Per Student: ₹${perStudent}`,
      `(Prototype simulation by CampusBite — not a live order)`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  function renderGroupCatalogRow(food) {
    const found = state.groupItems.find((g) => g.foodId === food.id);
    const qty = found ? found.quantity : 0;
    return el('div', { className: 'catalog-row' }, [
      el('div', { className: 'catalog-row-info' }, [
        el('div', { className: 'preview-thumb preview-thumb-md' }, [
          el('img', { src: food.image, alt: food.name, referrerpolicy: 'no-referrer' }),
        ]),
        el('div', { className: 'catalog-row-text' }, [
          el('p', {
            className: 'card-subtitle card-subtitle-flush',
            text: `${food.isVeg ? 'Veg' : 'Non-Veg'} · ${food.restaurantName}`,
          }),
          el('p', { className: 'card-title card-title-sm', text: food.name }),
          el('p', { className: 'price-tag price-tag-sm tabular-nums', text: `₹${food.price}` }),
        ]),
      ]),
      qty === 0
        ? el('button', {
            type: 'button',
            className: 'filter-btn',
            text: '+ Add',
            onclick: () => addToGroup(food),
          })
        : el('div', { className: 'stepper' }, [
            el('button', {
              type: 'button',
              className: 'stepper-btn',
              'aria-label': `Decrease ${food.name}`,
              text: '−',
              onclick: () => decrementGroupItem(food.id),
            }),
            el('span', { className: 'stepper-val tabular-nums', text: qty }),
            el('button', {
              type: 'button',
              className: 'stepper-btn',
              'aria-label': `Increase ${food.name}`,
              text: '+',
              onclick: () => addToGroup(food),
            }),
          ]),
    ]);
  }

  function renderGroupView() {
    const totalItems = state.groupItems.reduce((sum, g) => sum + g.quantity, 0);
    const totalAmount = state.groupItems.reduce((sum, g) => {
      const food = getFoodById(g.foodId);
      return sum + (food ? food.price * g.quantity : 0);
    }, 0);
    const perStudent = state.studentCount > 0 ? Math.round(totalAmount / state.studentCount) : 0;

    const q = state.groupCatalogQuery.trim().toLowerCase();
    const catalogItems = q
      ? FOOD_ITEMS.filter(
          (f) =>
            f.name.toLowerCase().includes(q) ||
            f.restaurantName.toLowerCase().includes(q) ||
            f.category.toLowerCase().includes(q)
        )
      : FOOD_ITEMS;

    const shareText = buildGroupShareText();

    const selectedList =
      state.groupItems.length === 0
        ? el('div', { className: 'empty-state empty-state-compact' }, [
            el('p', {
              className: 'summary-label-muted',
              text: 'No items in your group plan yet. Add dishes from the left list.',
            }),
          ])
        : el(
            'div',
            { className: 'group-selected-list' },
            state.groupItems.map((g) => {
              const food = getFoodById(g.foodId);
              if (!food) return null;
              return el('div', { className: 'group-selected-row' }, [
                el('div', { className: 'preview-item-info' }, [
                  el('p', { className: 'group-selected-name', text: food.name }),
                  el('p', {
                    className: 'group-selected-sub tabular-nums',
                    text: `₹${food.price} × ${g.quantity} = ₹${food.price * g.quantity}`,
                  }),
                ]),
                el('div', { className: 'mini-actions-row' }, [
                  el('button', {
                    type: 'button',
                    className: 'icon-btn icon-btn-sm',
                    'aria-label': `Decrease ${food.name}`,
                    text: '−',
                    onclick: () => decrementGroupItem(food.id),
                  }),
                  el('span', { className: 'mini-qty tabular-nums', text: g.quantity }),
                  el('button', {
                    type: 'button',
                    className: 'icon-btn icon-btn-sm',
                    'aria-label': `Increase ${food.name}`,
                    text: '+',
                    onclick: () => addToGroup(food),
                  }),
                  el('button', {
                    type: 'button',
                    className: 'icon-btn icon-btn-sm icon-btn-danger',
                    'aria-label': `Remove ${food.name}`,
                    text: '×',
                    onclick: () => removeGroupItem(food.id),
                  }),
                ]),
              ]);
            })
          );

    const summaryPanel = el('div', { className: 'surface-panel' }, [
      el('h2', { className: 'group-summary-heading', text: 'Group Plan Summary' }),
      el('div', { className: 'group-form-stack' }, [
        el('div', {}, [
          el('label', { for: 'group-name-input', className: 'field-label', text: 'Group Name' }),
          el('input', {
            id: 'group-name-input',
            type: 'text',
            className: 'input-field',
            value: state.groupName,
            placeholder: 'e.g. Hostel Wing 4 Dinner',
            oninput: (e) => {
              state.groupName = e.target.value;
              persistAll();
              const preEl = document.getElementById('group-share-pre');
              if (preEl) {
                preEl.textContent = buildGroupShareText();
              }
            },
          }),
        ]),
        el('div', {}, [
          el('label', {
            for: 'student-count-input',
            className: 'field-label',
            text: 'Number of Students / Friends',
          }),
          el('div', { className: 'group-count-controls' }, [
            el('button', {
              type: 'button',
              className: 'icon-btn',
              'aria-label': 'Decrease number of friends',
              text: '−',
              onclick: () => {
                state.studentCount = Math.max(1, state.studentCount - 1);
                persistAll();
                renderMain();
              },
            }),
            el('input', {
              id: 'student-count-input',
              type: 'number',
              min: 1,
              max: 30,
              className: 'input-field input-count-center tabular-nums',
              value: state.studentCount,
              onchange: (e) => {
                const val = Number(e.target.value);
                if (Number.isFinite(val)) {
                  state.studentCount = Math.max(1, Math.min(30, Math.round(val)));
                  persistAll();
                  renderMain();
                }
              },
            }),
            el('button', {
              type: 'button',
              className: 'icon-btn',
              'aria-label': 'Increase number of friends',
              text: '+',
              onclick: () => {
                state.studentCount = Math.min(30, state.studentCount + 1);
                persistAll();
                renderMain();
              },
            }),
          ]),
        ]),
      ]),

      el('div', { className: 'group-selected-section' }, [
        el('div', { className: 'group-selected-header' }, [
          el('span', { text: 'Selected Items' }),
          el('span', { className: 'tabular-nums', text: `${totalItems} items` }),
        ]),
        selectedList,
      ]),

      el('div', { className: 'summary-box' }, [
        el('div', { className: 'summary-line' }, [
          el('span', { text: 'Total Items' }),
          el('strong', { className: 'tabular-nums', text: totalItems }),
        ]),
        el('div', { className: 'summary-line' }, [
          el('span', { text: 'Total Order' }),
          el('strong', { className: 'tabular-nums', text: `₹${totalAmount}` }),
        ]),
        el('div', { className: 'summary-line' }, [
          el('span', { text: 'Number of Students' }),
          el('strong', { className: 'tabular-nums', text: state.studentCount }),
        ]),
        el('div', { className: 'summary-total' }, [
          el('span', { text: 'Estimated Cost Per Student' }),
          el('span', { className: 'summary-per-student tabular-nums', text: `₹${perStudent}` }),
        ]),
      ]),

      el('button', {
        type: 'button',
        className: 'btn btn-lg btn-primary btn-full group-share-btn',
        disabled: state.groupItems.length === 0,
        text: 'Share Group Plan',
        onclick: () => {
          state.showGroupShare = !state.showGroupShare;
          renderMain();
        },
      }),

      state.showGroupShare && state.groupItems.length > 0
        ? el('div', { className: 'share-box' }, [
            el('div', { className: 'share-box-header' }, [
              el('span', { className: 'share-box-label', text: 'Simulated Shareable Summary' }),
              el('button', {
                type: 'button',
                className: 'btn btn-primary btn-sm',
                text: state.groupCopied ? 'Copied!' : 'Copy Details',
                onclick: async () => {
                  try {
                    await navigator.clipboard.writeText(shareText);
                  } catch {
                    // Ignore clipboard restrictions
                  }
                  state.groupCopied = true;
                  renderMain();
                  setTimeout(() => {
                    state.groupCopied = false;
                    renderMain();
                  }, 2200);
                },
              }),
            ]),
            el('pre', { id: 'group-share-pre', text: shareText }),
          ])
        : null,
    ]);

    return el('section', { className: 'container section-block' }, [
      el('div', { className: 'section-header-row' }, [
        el('div', {}, [
          el('p', { className: 'kicker', text: 'Group Order Planner' }),
          el('h1', { className: 'section-title', text: 'Food is Better Together' }),
          el('p', {
            className: 'section-subtitle',
            text: 'Build a shared meal plan with hostel mates or classmates and calculate estimated per-student costs automatically. Prototype planning only — no real orders are placed.',
          }),
        ]),
        el('button', {
          type: 'button',
          className: 'btn btn-dark',
          text: 'Create Group Order',
          onclick: () => {
            state.groupName = 'New Campus Group Plan';
            state.studentCount = 4;
            state.groupItems = [];
            state.showGroupShare = false;
            state.groupCreatedBanner = true;
            persistAll();
            renderMain();
            setTimeout(() => {
              state.groupCreatedBanner = false;
              renderMain();
            }, 3000);
          },
        }),
      ]),
      state.groupCreatedBanner
        ? el('div', { className: 'notice-box notice-success notice-box-spaced', role: 'status' }, [
            el('span', {
              text: 'Started a fresh demo group order plan. Adjust group name, friend count, and add dishes below.',
            }),
          ])
        : null,
      el('div', { className: 'group-layout' }, [
        el('div', { className: 'surface-panel' }, [
          el('div', { className: 'panel-row-between panel-divider-header-sm' }, [
            el('div', {}, [
              el('h2', { className: 'section-heading-md', text: 'Add Food Items to Plan' }),
              el('p', {
                className: 'card-subtitle',
                text: 'Click + to add items directly into your shared group order',
              }),
            ]),
            el('input', {
              type: 'search',
              className: 'input-field input-catalog-filter',
              placeholder: 'Filter dishes...',
              value: state.groupCatalogQuery,
              oninput: (e) => {
                state.groupCatalogQuery = e.target.value;
                const list = document.getElementById('group-catalog-container');
                if (list) {
                  const nextQ = state.groupCatalogQuery.trim().toLowerCase();
                  const items = nextQ
                    ? FOOD_ITEMS.filter(
                        (f) =>
                          f.name.toLowerCase().includes(nextQ) ||
                          f.restaurantName.toLowerCase().includes(nextQ) ||
                          f.category.toLowerCase().includes(nextQ)
                      )
                    : FOOD_ITEMS;
                  list.textContent = '';
                  items.forEach((food) => list.appendChild(renderGroupCatalogRow(food)));
                }
              },
            }),
          ]),
          el('div', { id: 'group-catalog-container', className: 'catalog-list' }, catalogItems.map(renderGroupCatalogRow)),
        ]),
        summaryPanel,
      ]),
    ]);
  }

  function renderDealsView() {
    const cards = SAMPLE_DEALS.map((deal) =>
      el('article', { className: 'food-card' }, [
        createImageWithFallback(deal.image, deal.title, deal.title),
        el('div', { className: 'card-body' }, [
          el('div', {}, [
            el('div', { className: 'card-meta' }, [
              el('span', { className: 'meta-highlight', text: deal.discountLabel }),
              el('span', { 'aria-hidden': 'true', text: '·' }),
              el('span', { text: deal.categoryLabel }),
              el('span', { 'aria-hidden': 'true', text: '·' }),
              el('span', { text: 'Demo' }),
            ]),
            el('h3', { className: 'card-title', text: deal.title }),
            el('p', { className: 'card-subtitle', text: deal.restaurantName }),
            el('p', { className: 'card-desc', text: deal.description }),
          ]),
          el('div', { className: 'card-footer' }, [
            el('div', { className: 'tabular-nums' }, [
              el('span', { className: 'price-tag', text: `₹${deal.offerPrice}` }),
              el('span', { className: 'strike-price', text: `₹${deal.originalPrice}` }),
            ]),
            el('button', {
              type: 'button',
              className: 'btn btn-dark',
              text: 'Explore Offer',
              onclick: () => {
                state.activeDealModal = deal;
                renderModals();
              },
            }),
          ]),
        ]),
      ])
    );

    return el('section', { className: 'container section-block' }, [
      el('div', { className: 'header-block-spaced' }, [
        el('p', { className: 'kicker', text: 'Illustrative Student Offers' }),
        el('h1', { className: 'section-title', text: 'Smart Deals for Students' }),
        el('p', {
          className: 'section-subtitle',
          text: 'Example combo concepts and group bundles designed to show how student-targeted deals could work. All offers below are illustrative prototype concepts, not real redeemable coupons.',
        }),
      ]),
      el('div', { className: 'notice-box notice-box-spaced' }, [
        el('span', {
          text: 'Prototype Note: Prices, discounts, and combo bundles shown here are illustrative sample offers created by Culinary Catalysts — not live Swiggy promotions.',
        }),
      ]),
      state.dealNotice
        ? el('div', { className: 'notice-box notice-success notice-box-spaced', role: 'status' }, [
            el('span', { text: state.dealNotice }),
          ])
        : null,
      el('div', { className: 'cards-grid' }, cards),
    ]);
  }

  function renderRestaurantsView() {
    const filtered =
      state.restaurantFilter === 'All'
        ? DEMO_RESTAURANTS
        : DEMO_RESTAURANTS.filter((r) => r.categories.includes(state.restaurantFilter));

    const filterButtons = el(
      'div',
      { className: 'filter-row filter-row-section' },
      RESTAURANT_FILTERS.map((f) =>
        el('button', {
          type: 'button',
          className: `filter-btn ${state.restaurantFilter === f ? 'is-active' : ''}`,
          'aria-pressed': String(state.restaurantFilter === f),
          text: f,
          onclick: () => {
            state.restaurantFilter = f;
            renderMain();
          },
        })
      )
    );

    const cards = filtered.map((rest) =>
      el('article', { className: 'food-card' }, [
        createImageWithFallback(rest.image, `${rest.name} sample dining showcase`, rest.name),
        el('div', { className: 'card-body' }, [
          el('div', {}, [
            el('div', { className: 'card-meta' }, [
              el('span', { className: 'meta-cuisine', text: rest.cuisineType }),
              el('span', { 'aria-hidden': 'true', text: '·' }),
              el('span', { text: rest.isPureVeg ? 'Pure Veg' : 'Veg & Non-Veg' }),
              el('span', { 'aria-hidden': 'true', text: '·' }),
              el('span', { text: 'Demo' }),
            ]),
            el('h3', { className: 'card-title', text: rest.name }),
            el('p', { className: 'card-subtitle', text: rest.distance }),
            el('p', { className: 'card-desc', text: rest.description }),
          ]),
          el('div', { className: 'card-footer' }, [
            el('span', { className: 'price-tag price-tag-md tabular-nums', text: rest.priceRange }),
            el('button', {
              type: 'button',
              className: 'btn btn-primary',
              text: 'Explore Restaurant',
              onclick: () => {
                state.activeRestaurantModal = rest;
                renderModals();
              },
            }),
          ]),
        ]),
      ])
    );

    return el('section', { className: 'container section-block' }, [
      el('div', { className: 'header-block-spaced' }, [
        el('p', { className: 'kicker', text: 'Campus Dining Directory (Demo Data)' }),
        el('h1', { className: 'section-title', text: 'Discover Places Around Your Campus' }),
        el('p', {
          className: 'section-subtitle',
          text: 'Browse fictional sample cafes, tiffin counters, and student dining spots near campus. All venues and distances are demonstration data.',
        }),
      ]),
      el('div', { className: 'notice-box notice-box-spaced' }, [
        el('span', {
          text: 'Fictional Demo Directory: Restaurant names, distances, and price ranges are sample prototype placeholders and do not represent live restaurant partnerships.',
        }),
      ]),
      filterButtons,
      el('div', { className: 'cards-grid' }, cards),
    ]);
  }

  function renderProfileView() {
    const loc = getCurrentLocation();
    const prefs = state.profile.preferences;
    let matchedFoods;
    if (prefs.length === 0) {
      matchedFoods = FOOD_ITEMS.slice(0, 6);
    } else {
      const vegOnly = prefs.includes('Vegetarian') && !prefs.includes('Non-vegetarian');
      matchedFoods = FOOD_ITEMS.map((item) => {
        if (vegOnly && !item.isVeg) return { item, score: 0 };
        const score = prefs.filter((p) => item.tags.includes(p)).length;
        return { item, score };
      })
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score || a.item.price - b.item.price)
        .slice(0, 6)
        .map((x) => x.item);
    }

    const prefMessage =
      prefs.length === 0
        ? 'Select one or more food preferences below to see tailored student meal suggestions from our demo catalog.'
        : `Showing illustrative picks matched to ${prefs.join(', ')} (${matchedFoods.length} recommendations).`;

    let profileCardContent;
    if (!state.isEditingProfile) {
      profileCardContent = el('div', { className: 'profile-stats-grid' }, [
        el('div', { className: 'stat-tile' }, [
          el('p', { className: 'field-label', text: 'College Name' }),
          el('p', { className: 'stat-tile-value', text: state.profile.college }),
        ]),
        el('div', { className: 'stat-tile' }, [
          el('p', { className: 'field-label', text: 'Selected Location' }),
          el('p', { className: 'stat-tile-value', text: loc.name }),
        ]),
        el('div', { className: 'stat-tile' }, [
          el('p', { className: 'field-label', text: 'Budget Preference' }),
          el('p', {
            className: 'stat-tile-value tabular-nums',
            text: `Up to ₹${state.profile.budgetPreference} per meal`,
          }),
        ]),
        el('div', { className: 'stat-tile' }, [
          el('p', { className: 'field-label', text: 'Food Preferences' }),
          el('p', {
            className: 'stat-tile-value',
            text: prefs.length > 0 ? prefs.join(' · ') : 'No preferences selected',
          }),
        ]),
      ]);
    } else {
      let draftPrefs = [...prefs];
      const nameInput = el('input', {
        type: 'text',
        className: 'input-field',
        value: state.profile.name,
      });
      const collegeInput = el('input', {
        type: 'text',
        className: 'input-field',
        value: state.profile.college,
      });
      const locSelect = el(
        'select',
        { className: 'input-field' },
        CAMPUS_LOCATIONS.map((l) =>
          el('option', { value: l.id, selected: l.id === state.profile.locationId, text: l.name })
        )
      );
      const budgetInput = el('input', {
        type: 'number',
        min: 30,
        max: 2000,
        className: 'input-field tabular-nums',
        value: state.profile.budgetPreference,
      });

      const prefBtnWrap = el('div', { className: 'filter-row' });
      PREFERENCE_OPTIONS.forEach((opt) => {
        const btn = el('button', {
          type: 'button',
          className: `filter-btn ${draftPrefs.includes(opt) ? 'is-active' : ''}`,
          text: opt,
          onclick: () => {
            if (draftPrefs.includes(opt)) {
              draftPrefs = draftPrefs.filter((p) => p !== opt);
              btn.classList.remove('is-active');
            } else {
              draftPrefs.push(opt);
              btn.classList.add('is-active');
            }
          },
        });
        prefBtnWrap.appendChild(btn);
      });

      profileCardContent = el(
        'form',
        {
          className: 'profile-edit-form',
          onsubmit: (e) => {
            e.preventDefault();
            const bVal = Number(budgetInput.value);
            if (!nameInput.value.trim() || !collegeInput.value.trim()) {
              state.profileError = 'Please enter both a demo student name and college name.';
              renderMain();
              return;
            }
            if (!Number.isFinite(bVal) || bVal < 30 || bVal > 2000) {
              state.profileError = 'Please enter a daily budget preference between ₹30 and ₹2,000.';
              renderMain();
              return;
            }
            state.profile = {
              name: nameInput.value.trim(),
              college: collegeInput.value.trim(),
              locationId: locSelect.value,
              preferences: draftPrefs,
              budgetPreference: Math.round(bVal),
            };
            state.selectedBudget = state.profile.budgetPreference;
            state.profileError = '';
            state.isEditingProfile = false;
            state.profileSavedBanner = true;
            persistAll();
            syncLocationSelect();
            renderMain();
            setTimeout(() => {
              state.profileSavedBanner = false;
              renderMain();
            }, 3000);
          },
        },
        [
          el('div', { className: 'two-col-grid two-col-grid-compact' }, [
            el('div', {}, [el('label', { className: 'field-label', text: 'Demo Student Name' }), nameInput]),
            el('div', {}, [el('label', { className: 'field-label', text: 'College Name' }), collegeInput]),
            el('div', {}, [el('label', { className: 'field-label', text: 'Demo Campus Location' }), locSelect]),
            el('div', {}, [el('label', { className: 'field-label', text: 'Preferred Meal Budget (₹)' }), budgetInput]),
          ]),
          el('div', {}, [el('p', { className: 'field-label', text: 'Food Preferences' }), prefBtnWrap]),
          state.profileError
            ? el('p', { className: 'notice-error', role: 'alert', text: state.profileError })
            : null,
          el('div', { className: 'profile-form-actions' }, [
            el('button', { type: 'submit', className: 'btn btn-primary', text: 'Save Preferences' }),
            el('button', {
              type: 'button',
              className: 'btn btn-secondary',
              text: 'Cancel',
              onclick: () => {
                state.isEditingProfile = false;
                state.profileError = '';
                renderMain();
              },
            }),
          ]),
        ]
      );
    }

    return el('div', { className: 'container section-block' }, [
      el('div', { className: 'surface-panel surface-panel-spaced' }, [
        el('div', { className: 'panel-row-between panel-divider-header' }, [
          el('div', {}, [
            el('p', { className: 'kicker', text: 'Demo Student Profile · No Real Account Required' }),
            el('h1', { className: 'section-title', text: state.profile.name }),
          ]),
          !state.isEditingProfile
            ? el('button', {
                type: 'button',
                className: 'btn btn-dark',
                text: 'Edit Preferences',
                onclick: () => {
                  state.isEditingProfile = true;
                  renderMain();
                },
              })
            : null,
        ]),
        state.profileSavedBanner
          ? el('div', { className: 'notice-box notice-success notice-box-mt', role: 'status' }, [
              el('span', { text: 'Demo student profile and budget preferences updated locally.' }),
            ])
          : null,
        profileCardContent,
      ]),

      el('div', { className: 'surface-panel' }, [
        el('p', { className: 'kicker', text: 'Food Preference Suggestions' }),
        el('h2', { className: 'section-title', text: 'Food That Matches You' }),
        el(
          'div',
          { className: 'filter-row filter-row-spaced' },
          PREFERENCE_OPTIONS.map((opt) => {
            const active = prefs.includes(opt);
            return el('button', {
              type: 'button',
              className: `filter-btn ${active ? 'is-active' : ''}`,
              'aria-pressed': String(active),
              text: opt,
              onclick: () => {
                state.profile.preferences = active
                  ? prefs.filter((p) => p !== opt)
                  : [...prefs, opt];
                persistAll();
                renderMain();
              },
            });
          })
        ),
        el('div', { className: 'notice-box notice-box-mt' }, [
          el('span', { text: prefMessage }),
        ]),
        matchedFoods.length === 0
          ? el('div', { className: 'empty-state' }, [
              el('p', {
                className: 'empty-state-title',
                text: 'No single dish matched every selected combination.',
              }),
              el('p', {
                className: 'empty-state-desc',
                text: 'Try deselecting one preference to broaden your suggestions.',
              }),
            ])
          : el('div', { className: 'cards-grid cards-grid-mt' }, matchedFoods.map(createFoodCard)),
      ]),
    ]);
  }

  function renderSearchResultsView() {
    const q = state.searchQuery.trim().toLowerCase();
    const matchedFoods = FOOD_ITEMS.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.restaurantName.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.cuisineLabel.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q)
    );
    const matchedRestaurants = DEMO_RESTAURANTS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.cuisineType.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
    );
    const matchedDeals = SAMPLE_DEALS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.categoryLabel.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.restaurantName.toLowerCase().includes(q)
    );
    const total = matchedFoods.length + matchedRestaurants.length + matchedDeals.length;

    const container = el('section', { className: 'container section-block' }, [
      el('div', { className: 'section-header-row panel-divider-header-sm' }, [
        el('div', {}, [
          el('h2', {
            className: 'section-title',
            text: `Search results for "${state.searchQuery.trim()}"`,
          }),
          el('p', {
            className: 'section-subtitle tabular-nums',
            text: `Found ${total} matching demo ${total === 1 ? 'entry' : 'entries'}`,
          }),
        ]),
        el('button', {
          type: 'button',
          className: 'btn btn-secondary',
          text: 'Clear Search',
          onclick: () => navigateTo(state.activeTab),
        }),
      ]),
    ]);

    if (total === 0) {
      container.appendChild(
        el('div', { className: 'empty-state' }, [
          el('h3', { className: 'empty-state-title', text: 'No matching results found' }),
          el('p', {
            className: 'empty-state-desc',
            text: 'Try searching for dishes like "Dosa", "Paneer Wrap", "Rice", or campus spots like "Tiffin" or "Cafe".',
          }),
          el('div', { className: 'empty-state-actions' }, [
            el('button', {
              type: 'button',
              className: 'btn btn-primary',
              text: 'Browse Full Catalog',
              onclick: () => navigateTo(state.activeTab),
            }),
          ]),
        ])
      );
      return container;
    }

    if (matchedFoods.length > 0) {
      container.appendChild(
        el('div', { className: 'search-section-block' }, [
          el('h3', {
            className: 'search-group-heading',
            text: `Matching Dishes (${matchedFoods.length})`,
          }),
          el('div', { className: 'cards-grid' }, matchedFoods.map(createFoodCard)),
        ])
      );
    }

    if (matchedRestaurants.length > 0) {
      container.appendChild(
        el('div', { className: 'search-section-block-lg' }, [
          el('h3', {
            className: 'search-group-heading',
            text: `Matching Demo Restaurants (${matchedRestaurants.length})`,
          }),
          el(
            'div',
            { className: 'cards-grid' },
            matchedRestaurants.map((r) =>
              el('div', { className: 'surface-panel surface-panel-compact' }, [
                el('p', {
                  className: 'card-subtitle card-subtitle-flush',
                  text: `${r.cuisineType} · ${r.distance}`,
                }),
                el('p', { className: 'card-title card-title-mt', text: r.name }),
                el('p', { className: 'card-desc', text: r.description }),
                el('p', {
                  className: 'price-tag price-tag-sm price-tag-mt tabular-nums',
                  text: r.priceRange,
                }),
              ])
            )
          ),
        ])
      );
    }

    if (matchedDeals.length > 0) {
      container.appendChild(
        el('div', { className: 'search-section-block-lg' }, [
          el('h3', {
            className: 'search-group-heading',
            text: `Matching Sample Deals (${matchedDeals.length})`,
          }),
          el(
            'div',
            { className: 'two-col-grid two-col-grid-compact' },
            matchedDeals.map((d) =>
              el('div', { className: 'surface-panel search-deal-card' }, [
                el('div', {}, [
                  el('p', {
                    className: 'kicker kicker-tight',
                    text: `${d.discountLabel} · Illustrative Demo`,
                  }),
                  el('p', { className: 'card-title', text: d.title }),
                  el('p', { className: 'card-subtitle', text: d.restaurantName }),
                ]),
                el('span', { className: 'price-tag tabular-nums', text: `₹${d.offerPrice}` }),
              ])
            )
          ),
        ])
      );
    }

    return container;
  }

  function renderMain() {
    const main = document.getElementById('main-content');
    if (!main) return;
    main.textContent = '';

    if (state.searchQuery.trim().length > 0) {
      main.appendChild(renderSearchResultsView());
      return;
    }

    if (state.activeTab === 'home') {
      main.appendChild(renderHomeView());
    } else if (state.activeTab === 'budget') {
      main.appendChild(renderBudgetView());
    } else if (state.activeTab === 'group') {
      main.appendChild(renderGroupView());
    } else if (state.activeTab === 'deals') {
      main.appendChild(renderDealsView());
    } else if (state.activeTab === 'restaurants') {
      main.appendChild(renderRestaurantsView());
    } else if (state.activeTab === 'profile') {
      main.appendChild(renderProfileView());
    }
  }

  function renderModals() {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.textContent = '';

    if (state.activeDealModal) {
      const deal = state.activeDealModal;
      const modal = el(
        'div',
        {
          className: 'overlay-backdrop',
          role: 'dialog',
          'aria-modal': 'true',
          onclick: (e) => {
            if (e.target === modal) {
              state.activeDealModal = null;
              renderModals();
            }
          },
        },
        [
          el('div', { className: 'modal-card' }, [
            el('div', { className: 'modal-hero-media' }, [
              el('img', {
                src: deal.image,
                alt: deal.title,
                referrerpolicy: 'no-referrer',
              }),
              el('button', {
                type: 'button',
                className: 'icon-btn icon-btn-round modal-close-floating',
                'aria-label': 'Close offer details',
                text: '×',
                onclick: () => {
                  state.activeDealModal = null;
                  renderModals();
                },
              }),
            ]),
            el('div', { className: 'modal-body-pad' }, [
              el('p', {
                className: 'kicker',
                text: `Illustrative Sample Offer · ${deal.discountLabel}`,
              }),
              el('h3', { className: 'modal-title', text: deal.title }),
              el('p', { className: 'card-subtitle', text: deal.restaurantName }),
              el('p', { className: 'card-desc', text: deal.description }),
              el('div', { className: 'summary-box notice-box-mt' }, [
                el('p', { className: 'field-label', text: 'Included Sample Items:' }),
                ...deal.includedItems.map((item) =>
                  el('p', { className: 'modal-item-line', text: `• ${item}` })
                ),
                el('div', { className: 'summary-total' }, [
                  el('span', { className: 'summary-label-muted', text: 'Illustrative Bundle Price' }),
                  el('div', { className: 'tabular-nums' }, [
                    el('span', { className: 'price-tag', text: `₹${deal.offerPrice}` }),
                    el('span', { className: 'strike-price', text: `₹${deal.originalPrice}` }),
                  ]),
                ]),
              ]),
              el('div', { className: 'modal-actions-row' }, [
                el('button', {
                  type: 'button',
                  className: 'btn btn-primary btn-flex-1',
                  text: 'Add Sample Dish to Basket',
                  onclick: () => {
                    const matched = getFoodById(deal.suggestedFoodId);
                    if (matched) {
                      addToBasket(matched);
                      state.dealNotice = `Added "${matched.name}" (representative dish from "${deal.title}") to your demo basket.`;
                    }
                    state.activeDealModal = null;
                    renderModals();
                    renderMain();
                  },
                }),
                el('button', {
                  type: 'button',
                  className: 'btn btn-secondary',
                  text: 'Add to Group Plan',
                  onclick: () => {
                    const matched = getFoodById(deal.suggestedFoodId);
                    if (matched) addToGroup(matched);
                    state.activeDealModal = null;
                    renderModals();
                  },
                }),
              ]),
            ]),
          ]),
        ]
      );
      root.appendChild(modal);
    }

    if (state.activeRestaurantModal) {
      const rest = state.activeRestaurantModal;
      const menu = FOOD_ITEMS.filter((f) => f.restaurantId === rest.id);
      const modal = el(
        'div',
        {
          className: 'overlay-backdrop',
          role: 'dialog',
          'aria-modal': 'true',
          onclick: (e) => {
            if (e.target === modal) {
              state.activeRestaurantModal = null;
              renderModals();
            }
          },
        },
        [
          el('div', { className: 'modal-card modal-card-wide' }, [
            el('div', { className: 'modal-header-bar' }, [
              el('div', {}, [
                el('p', {
                  className: 'kicker',
                  text: `Fictional Demo Venue · ${rest.cuisineType}`,
                }),
                el('h3', { className: 'modal-title-lg', text: rest.name }),
                el('p', {
                  className: 'card-subtitle',
                  text: `${rest.distance} · Typical range ${rest.priceRange}`,
                }),
              ]),
              el('button', {
                type: 'button',
                className: 'icon-btn icon-btn-round',
                'aria-label': 'Close restaurant menu',
                text: '×',
                onclick: () => {
                  state.activeRestaurantModal = null;
                  renderModals();
                },
              }),
            ]),
            el('div', { className: 'modal-body-pad' }, [
              el('p', { className: 'modal-rest-desc', text: rest.description }),
              el('div', { className: 'two-col-grid two-col-grid-menu' }, menu.map(createFoodCard)),
            ]),
          ]),
        ]
      );
      root.appendChild(modal);
    }
  }

  function renderBasketDrawer() {
    const root = document.getElementById('basket-root');
    if (!root) return;
    root.textContent = '';
    if (!state.isBasketOpen) return;

    const totalCount = getBasketCount();
    const subtotal = state.basket.reduce((sum, entry) => {
      const f = getFoodById(entry.foodId);
      return sum + (f ? f.price * entry.quantity : 0);
    }, 0);
    const withinBudget = subtotal <= state.selectedBudget;

    const body = el('div', { className: 'drawer-body' });
    if (state.basket.length === 0) {
      body.appendChild(
        el('div', { className: 'empty-state' }, [
          el('p', { className: 'empty-state-title', text: 'Your basket is empty' }),
          el('p', {
            className: 'empty-state-desc',
            text: 'Add sample meals from the dashboard or Budget Finder to estimate your meal total.',
          }),
        ])
      );
    } else {
      state.basket.forEach((entry) => {
        const food = getFoodById(entry.foodId);
        if (!food) return;
        body.appendChild(
          el('div', { className: 'catalog-row' }, [
            el('div', { className: 'catalog-row-info' }, [
              el('div', { className: 'preview-thumb preview-thumb-lg' }, [
                el('img', { src: food.image, alt: food.name, referrerpolicy: 'no-referrer' }),
              ]),
              el('div', { className: 'catalog-row-text' }, [
                el('p', { className: 'card-title card-title-sm', text: food.name }),
                el('p', {
                  className: 'card-subtitle card-subtitle-flush',
                  text: food.restaurantName,
                }),
                el('p', {
                  className: 'price-tag price-tag-md price-tag-row-mt tabular-nums',
                  text: `₹${food.price * entry.quantity}`,
                }),
              ]),
            ]),
            el('div', { className: 'mini-actions-row' }, [
              el('button', {
                type: 'button',
                className: 'icon-btn icon-btn-sm',
                'aria-label': `Decrease ${food.name}`,
                text: '−',
                onclick: () => decrementBasket(food.id),
              }),
              el('span', { className: 'mini-qty tabular-nums', text: entry.quantity }),
              el('button', {
                type: 'button',
                className: 'icon-btn icon-btn-sm',
                'aria-label': `Increase ${food.name}`,
                text: '+',
                onclick: () => addToBasket(food),
              }),
              el('button', {
                type: 'button',
                className: 'icon-btn icon-btn-sm icon-btn-danger',
                'aria-label': `Remove ${food.name}`,
                text: '×',
                onclick: () => removeFromBasket(food.id),
              }),
            ]),
          ])
        );
      });

      if (state.simulatedSummaryVisible) {
        body.appendChild(
          el('div', { className: 'notice-box notice-success notice-box-mt notice-box-col' }, [
            el('strong', { text: 'Prototype Meal Plan Summary Ready' }),
            el('span', {
              text: `Estimated total: ₹${subtotal} for ${totalCount} items. This is a concept prototype — no real order or payment has been processed.`,
            }),
          ])
        );
      }
    }

    const drawer = el(
      'div',
      {
        className: 'drawer-backdrop',
        role: 'dialog',
        'aria-modal': 'true',
        onclick: (e) => {
          if (e.target === drawer) {
            state.isBasketOpen = false;
            renderBasketDrawer();
          }
        },
      },
      [
        el('div', { className: 'drawer-panel' }, [
          el('div', { className: 'drawer-header' }, [
            el('h2', { className: 'drawer-title', text: `Your Demo Basket (${totalCount})` }),
            el('button', {
              type: 'button',
              className: 'icon-btn icon-btn-round',
              'aria-label': 'Close basket drawer',
              text: '×',
              onclick: () => {
                state.isBasketOpen = false;
                renderBasketDrawer();
              },
            }),
          ]),
          body,
          state.basket.length > 0
            ? el('div', { className: 'drawer-footer' }, [
                el('div', { className: 'drawer-total-row' }, [
                  el('span', { className: 'drawer-total-label', text: 'Estimated Total' }),
                  el('strong', { className: 'price-tag-lg tabular-nums', text: `₹${subtotal}` }),
                ]),
                el(
                  'div',
                  {
                    className: `notice-box notice-box-tight ${withinBudget ? 'notice-success' : ''}`,
                  },
                  [
                    el('span', {
                      text: withinBudget
                        ? `Within your selected ₹${state.selectedBudget} budget (₹${state.selectedBudget - subtotal} remaining).`
                        : `₹${subtotal - state.selectedBudget} above your ₹${state.selectedBudget} target — or split via Group Order.`,
                    }),
                  ]
                ),
                el('button', {
                  type: 'button',
                  className: 'btn btn-primary btn-full',
                  text: 'Review Simulated Meal Summary',
                  onclick: () => {
                    state.simulatedSummaryVisible = true;
                    renderBasketDrawer();
                  },
                }),
                el('div', { className: 'drawer-secondary-actions' }, [
                  el('button', {
                    type: 'button',
                    className: 'btn btn-secondary btn-flex-1',
                    text: 'Plan as Group Order',
                    onclick: () => {
                      state.basket.forEach((b) => {
                        const existing = state.groupItems.find((g) => g.foodId === b.foodId);
                        if (existing) {
                          existing.quantity += b.quantity;
                        } else {
                          state.groupItems.push({ ...b });
                        }
                      });
                      persistAll();
                      state.isBasketOpen = false;
                      renderBasketDrawer();
                      navigateTo('group');
                      showToast('Moved basket items into Group Order Planner');
                    },
                  }),
                  el('button', {
                    type: 'button',
                    className: 'btn btn-secondary',
                    text: 'Clear',
                    onclick: () => {
                      state.basket = [];
                      state.simulatedSummaryVisible = false;
                      persistAll();
                      renderHeaderCounts();
                      renderBasketDrawer();
                      renderMain();
                    },
                  }),
                ]),
              ])
            : null,
        ]),
      ]
    );

    root.appendChild(drawer);
  }

  function syncLocationSelect() {
    const select = document.getElementById('campus-location-select');
    if (!select) return;
    select.textContent = '';
    CAMPUS_LOCATIONS.forEach((loc) => {
      select.appendChild(
        el('option', {
          value: loc.id,
          selected: loc.id === state.profile.locationId,
          text: loc.name,
        })
      );
    });
  }

  function init() {
    syncLocationSelect();
    const select = document.getElementById('campus-location-select');
    if (select) {
      select.addEventListener('change', (e) => {
        state.profile.locationId = e.target.value;
        persistAll();
        renderMain();
      });
    }

    const searchInput = document.getElementById('global-search-input');
    const clearBtn = document.getElementById('clear-search-btn');
    if (searchInput && clearBtn) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        clearBtn.classList.toggle('hidden', state.searchQuery.trim().length === 0);
        renderMain();
      });
      clearBtn.addEventListener('click', () => {
        state.searchQuery = '';
        searchInput.value = '';
        clearBtn.classList.add('hidden');
        renderMain();
      });
    }

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-nav');
        if (target) navigateTo(target);
      });
    });

    const openBasketBtn = document.getElementById('open-basket-btn');
    if (openBasketBtn) {
      openBasketBtn.addEventListener('click', () => {
        state.isBasketOpen = true;
        renderBasketDrawer();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        let changed = false;
        if (state.activeDealModal || state.activeRestaurantModal) {
          state.activeDealModal = null;
          state.activeRestaurantModal = null;
          renderModals();
          changed = true;
        }
        if (state.isBasketOpen) {
          state.isBasketOpen = false;
          renderBasketDrawer();
          changed = true;
        }
        if (changed) e.preventDefault();
      }
    });

    renderHeaderCounts();
    updateNavActiveStates();
    renderMain();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

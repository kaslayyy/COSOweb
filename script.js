// ==========================================================================
// CO.SO — Cocktails & Socials (Nagpur)
// Vanilla JavaScript: Data Arrays/Objects, Functions & DOM Manipulation
// ==========================================================================

const BUSINESS_ADDRESS =
  '8th Floor, Sardar, Plot No. 8, Mount Rd, above Max Showroom, Mohan Nagar, Nagpur, Maharashtra 440001';

const SPACES_DATA = {
  indoor: {
    index: '01',
    name: 'Indoor Dining Room',
    tagline: 'Natural wood, marble tables & sunlit botanical warmth',
    capacity: 'Up to 56 Guests',
    ambience: 'Warm · Contemporary Organic',
    description:
      'Framed by curved walnut armchairs, veined marble tables, slatted wood shelving, and a lush greenery chandelier opening onto the terrace. Designed for unhurried lunches, date nights, and attentive table service.',
    highlights: [
      'Curved natural timber seating & veined stone tables',
      'Backlit slatted shelves & botanical brass chandelier',
      'Seamless indoor-to-terrace daylight flow',
    ],
    image: './assets/aistudio/IMG_6341_2e3a72a8.jpeg',
    imageAlt:
      'CO.SO indoor dining room featuring curved walnut chairs, round marble table, slatted wood shelving, and hanging greenery chandelier',
  },
  terrace: {
    index: '02',
    name: 'Outdoor Sky Terrace',
    tagline: '8th-floor flagstone deck beneath the iconic lotus canopy',
    capacity: 'Up to 80 Guests',
    ambience: 'Open-Air · Twilight Skyline',
    description:
      'Set eight floors above Mount Road, our signature sky terrace centres around the illuminated sculptural canopy and spiral staircase, surrounded by flagstone paving, lattice screens, and candlelit tables.',
    highlights: [
      'Signature illuminated floral canopy & spiral deck',
      'Panoramic evening skyline over Mohan Nagar',
      'Candlelit al-fresco dining & weekend social energy',
    ],
    image: './assets/aistudio/IMG_6339_208bee12.jpeg',
    imageAlt:
      'CO.SO outdoor sky terrace at dusk with glowing floral canopy, spiral staircase, flagstone floor, and city lights',
  },
  private: {
    index: '03',
    name: 'Private Dining Salon',
    tagline: 'Moss-stone architecture, crystal light & communal hosting',
    capacity: '10 – 18 Guests',
    ambience: 'Exclusive · Celebratory',
    description:
      'An intimate private dining room anchored by a long timber communal table, moss-inlaid white stone wall, emerald-trimmed crystal chandeliers, and draped linen curtains for milestone dinners.',
    highlights: [
      'Long communal table set for 12–18 guests',
      'Draped linen privacy & emerald crystal chandeliers',
      'Custom multi-course menus & cocktail pairings',
    ],
    image: './assets/aistudio/IMG_6340_5918a42c.jpeg',
    imageAlt:
      'CO.SO private dining salon with long communal wood table, moss-inlaid stone wall, and crystal chandeliers',
  },
};

const MENU_CATEGORIES = {
  cocktails: {
    label: 'Cocktails & Bar',
    subtitle: 'Handcrafted signature infusions, classics & zero-proof pours',
    image: './assets/aistudio/IMG_6342_cdc1bdb8.jpeg',
    imageAlt:
      'Handcrafted citrus coupe cocktail paired with steamed bamboo dimsum and pesto skewers at CO.SO',
    items: [
      {
        name: 'Chandni Cocktail',
        price: '₹675',
        dietary: 'bar',
        description:
          'House-favorite signature botanical pour balanced with bright citrus aromatics, silky floral notes, and crisp chilled glassware.',
        note: 'CO.SO Signature',
      },
      {
        name: 'Mount Road Reserve',
        price: '₹725',
        dietary: 'bar',
        description:
          'Small-batch bourbon infused with roasted walnut, charred orange peel, spiced fig bitters, and smoked cedar essence.',
        note: 'Spirit-Forward',
      },
      {
        name: 'Botanical Cucumber & Gin',
        price: '₹650',
        dietary: 'bar',
        description:
          'London dry gin shaken with garden cucumber ribbons, elderflower cordial, fresh lime, and aromatic herb mist.',
        note: 'Refreshing',
      },
      {
        name: 'Citrus Coupe Spritz',
        price: '₹685',
        dietary: 'bar',
        description:
          'Vibrant blood-orange aperitivo, botanical distillate, crisp prosecco, and dehydrated citrus crisp.',
        note: 'Golden Hour Favorite',
      },
      {
        name: 'Zero-Proof Hibiscus Spritz',
        price: '₹425',
        dietary: 'veg',
        description:
          'House-brewed hibiscus reduction, blood orange shrub, ginger botanical distillate, and sparkling mineral water.',
        note: 'Mocktail · Zero Proof',
      },
    ],
  },
  'small-plates': {
    label: 'Small Plates & Bowls',
    subtitle: 'Signature starters, gourmet bowls & artisanal tartines',
    image: './assets/aistudio/IMG_6345_f347c7d0.jpeg',
    imageAlt:
      'CO.SO Sunset Burrata Bowl with roasted beetroot, avocado, segmented orange, and pistachio over the Co.So menu',
    items: [
      {
        name: 'Sunset Bowl',
        price: '₹546',
        dietary: 'veg',
        description:
          'Creamy burrata, sundried tomato, roasted beetroot, segmented orange, ripe avocado, rocket greens, and toasted pistachio.',
        note: 'Vegetarian · Signature Bowl',
      },
      {
        name: 'The Wholesome Bowl',
        price: '₹546',
        dietary: 'veg',
        description:
          'Tri-color organic quinoa, seasonal mixed berries, crisp garden greens, and house citrus-herb vinaigrette.',
        note: 'Vegetarian · Gourmet Bowl',
      },
      {
        name: 'Honey Chilli Lotus Stem',
        price: '₹545',
        dietary: 'veg',
        description:
          'Crisp thinly sliced golden lotus root wok-tossed in toasted sesame, burnt garlic, and aged soy-honey glaze.',
        note: 'Vegetarian · Guest Favorite',
      },
      {
        name: 'Burrata Chaat',
        price: '₹595',
        dietary: 'veg',
        description:
          'Creamy fresh burrata paired with modern Indian spiced chutneys, crisp textures, and pomegranate garnish.',
        note: 'Vegetarian · CO.SO Signature',
      },
      {
        name: 'Smashed Avocado & Mushroom Tartines',
        price: '₹565',
        dietary: 'veg',
        description:
          'Toasted sourdough topped with smashed avocado, cherry tomatoes & feta, or truffle-seared mushrooms and soft scramble.',
        note: 'Vegetarian · Brunch & All-Day',
      },
      {
        name: 'Charred Chicken Tikka Skewers',
        price: '₹645',
        dietary: 'non-veg',
        description:
          'Smoky tandoor-roasted chicken morsels glazed with aromatic spices, microgreens, and pickled masala onion rings.',
        note: 'Signature Grill',
      },
      {
        name: 'Bang Bang Chicken & Shanghai Chicken',
        price: '₹625',
        dietary: 'non-veg',
        description:
          'Crisp chicken bites tossed in sweet-heat chili emulsion or wok-seared Shanghai red chili oil and crushed peppercorn.',
        note: 'Guest Favorite',
      },
    ],
  },
  'sushi-bao': {
    label: 'Sushi, Bao & Dimsum',
    subtitle: 'Artisan maki rolls, bamboo dimsum & coastal Asian plates',
    image: './assets/aistudio/IMG_6346_ea90fd20.jpeg',
    imageAlt:
      'Mango maki sushi roll on black slate, cast-iron mutton curry with paratha, salad, and Co.So tiramisu',
    items: [
      {
        name: 'Dragon Roll Prawns Tempura Sushi',
        price: '₹795',
        dietary: 'non-veg',
        description:
          'Crisp tempura king prawns, creamy avocado, cucumber, spicy togarashi emulsion, and golden tobiko crunch.',
        note: 'Signature Maki · Guest Favorite',
      },
      {
        name: 'Fresh Mango & Avocado Maki',
        price: '₹695',
        dietary: 'veg',
        description:
          'Seasoned sushi rice rolled with crisp cucumber and cream cheese, draped in ripe Alphonso mango and citrus cream.',
        note: 'Vegetarian · Seasonal Maki',
      },
      {
        name: 'Thai Style Fish',
        price: '₹745',
        dietary: 'non-veg',
        description:
          'Delicate wok-tossed fish fillets finished in fragrant coconut-galangal reduction, birds-eye chili, and sweet Thai basil.',
        note: 'Signature Coastal Asian',
      },
      {
        name: 'Artisanal Dimsum Platter',
        price: '₹725',
        dietary: 'veg',
        description:
          'Bamboo steamer selection featuring truffle edamame, wild mushroom, and water chestnut crystal dumplings with chili oil.',
        note: 'Vegetarian · Steamed Fresh',
      },
      {
        name: 'Korean Cottage Cheese Bao',
        price: '₹575',
        dietary: 'veg',
        description:
          'Pillowy steamed gua bao stuffed with crispy gochujang-glazed paneer, pickled radish slaw, and sesame crunch.',
        note: 'Vegetarian · Soft Bao',
      },
    ],
  },
  'pizza-pasta': {
    label: 'Pizza, Pasta & Burgers',
    subtitle: '12-inch thin-crust pies, handmade pasta & gourmet bites',
    image: './assets/aistudio/IMG_6343_45b03aaa.jpeg',
    imageAlt:
      'Two 12-inch thin crust pizzas served on rustic wood risers with garlic crostini over the Co.So menu',
    items: [
      {
        name: 'Wild Mushroom & Rocket Pizza (12")',
        price: '₹695',
        dietary: 'veg',
        description:
          'Crisp thin-crust 12-inch pie layered with garlic-roasted mushrooms, caramelized onions, melted mozzarella, and fresh arugula.',
        note: 'Vegetarian · 12-Inch Thin Crust',
      },
      {
        name: 'Farmhouse Thin Crust Pizza (12")',
        price: '₹675',
        dietary: 'veg',
        description:
          'Hand-stretched crisp thin crust topped with San Marzano tomato sauce, roasted peppers, olives, zucchini, and fresh mozzarella.',
        note: 'Vegetarian · 12-Inch',
      },
      {
        name: 'Paneer Tikka Thin Crust Pizza (12")',
        price: '₹695',
        dietary: 'veg',
        description:
          'Charred tandoori paneer cubes, makhani-spiced tomato base, red onions, coriander, and melted mozzarella.',
        note: 'Vegetarian · Indian Fusion',
      },
      {
        name: 'Handcrafted Herb & Ricotta Ravioli',
        price: '₹685',
        dietary: 'veg',
        description:
          'Delicate pasta parcels filled with whipped ricotta and spinach, finished in brown butter sage or roasted tomato cream.',
        note: 'Vegetarian · Continental',
      },
      {
        name: 'Artisanal Veg Patty Burger',
        price: '₹525',
        dietary: 'veg',
        description:
          'Toasted brioche bun with crisp spiced vegetable patty, aged cheddar melt, house pickles, and truffle fries.',
        note: 'Vegetarian · Rapid Bites',
      },
    ],
  },
  mains: {
    label: 'Mains & Biryani',
    subtitle: 'Burmese bowls, modern Indian heritage plates & wok classics',
    image: './assets/aistudio/IMG_6347_00222f84.jpeg',
    imageAlt:
      'Creamy Burmese Khao Suey noodle bowl with lime, roasted peanuts, fried garlic, and crispy toppings at CO.SO',
    items: [
      {
        name: 'Burmese Khao Suey',
        price: '₹675',
        dietary: 'veg',
        description:
          'Velvety spiced coconut-turmeric curry broth poured over silky noodles, served with crispy fried garlic, peanuts, lime, and crunch.',
        note: 'Vegetarian / Chicken Option · House Favorite',
      },
      {
        name: 'Mutton Ghee Roast',
        price: '₹690',
        dietary: 'non-veg',
        description:
          'Slow-braised tender lamb morsels roasted in clarified butter, Kundapur spices, and curry leaves, served with flaky Malabar paratha.',
        note: 'House Signature · Served with Paratha',
      },
      {
        name: 'CO.SO Butter Chicken',
        price: '₹660',
        dietary: 'non-veg',
        description:
          'Char-grilled spicy chicken tikka simmered in rich heirloom tomato and fenugreek makhani gravy finished with smoked butter.',
        note: 'Guest Favorite',
      },
      {
        name: 'Coriander Murgh Korma',
        price: '₹660',
        dietary: 'non-veg',
        description:
          'Succulent chicken cooked in a velvety fresh coriander, toasted cashew, and fragrant green cardamom korma gravy.',
        note: 'Modern Indian',
      },
      {
        name: 'Dal Kolhapuri (Serves 2)',
        price: '₹395',
        dietary: 'veg',
        description:
          'Slow-simmered yellow lentils tempered with fiery Kolhapuri red chilies, roasted garlic, and whole cumin.',
        note: 'Vegetarian · Maharashtrian Classic',
      },
      {
        name: 'Javanese Nasi Goreng & Chicken Biryani',
        price: '₹725',
        dietary: 'non-veg',
        description:
          'Choice of fragrant Indonesian wok-tossed rice with satay skewers or aged saffron basmati Chicken Biryani (serves 2).',
        note: 'Main Course Selection',
      },
    ],
  },
  desserts: {
    label: 'Desserts',
    subtitle: 'Signature CO.SO sweet finishes & brunch plates',
    image: './assets/aistudio/IMG_6348_9f7d6c5e.jpeg',
    imageAlt: 'Fluffy berry pancakes, eggs benedict, tartines, and spritz cocktails at CO.SO',
    items: [
      {
        name: 'CO.SO Classic Tiramisu',
        price: '₹495',
        dietary: 'veg',
        description:
          'Served in a ribbed coupe glass — espresso-soaked savoiardi layered with whipped mascarpone zabaglione and Co.So cocoa dust.',
        note: 'Guest Favorite · Must-Try',
      },
      {
        name: 'Warm Berry Stack Pancakes',
        price: '₹475',
        dietary: 'veg',
        description:
          'Three fluffy buttermilk pancakes crowned with whipped vanilla cream, fresh dragonfruit, blueberries, and maple drizzle.',
        note: 'Vegetarian · All-Day Sweet',
      },
      {
        name: 'Warm Dark Chocolate Tart',
        price: '₹525',
        dietary: 'veg',
        description:
          '70% single-origin dark chocolate ganache in crisp pastry shell, flaky sea salt, and roasted hazelnut gelato.',
        note: 'Chef Selection',
      },
    ],
  },
};

const GALLERY_ITEMS = [
  {
    title: 'Sky Terrace & Floral Canopy',
    category: '8th Floor Rooftop',
    image: './assets/aistudio/IMG_6339_208bee12.jpeg',
    alt: 'CO.SO rooftop terrace at twilight with glowing lotus canopy and spiral staircase',
  },
  {
    title: 'Timber & Botanical Lounge',
    category: 'Indoor Dining',
    image: './assets/aistudio/IMG_6341_2e3a72a8.jpeg',
    alt: 'Indoor dining room with walnut chairs, marble table, and botanical chandelier',
  },
  {
    title: 'Moss-Stone Private Salon',
    category: 'Private Dining',
    image: './assets/aistudio/IMG_6340_5918a42c.jpeg',
    alt: 'Private dining salon with communal timber table and crystal chandeliers',
  },
  {
    title: 'Citrus Coupe & Bamboo Dimsum',
    category: 'Cocktails & Bar',
    image: './assets/aistudio/IMG_6342_cdc1bdb8.jpeg',
    alt: 'Citrus coupe cocktail beside bamboo dimsum baskets and herb skewers',
  },
  {
    title: 'Sunset Burrata Bowl',
    category: 'Small Plates',
    image: './assets/aistudio/IMG_6345_f347c7d0.jpeg',
    alt: 'Fresh burrata bowl with citrus, avocado, and roasted beetroot on Co.So menu',
  },
  {
    title: 'Co.So Tiramisu, Sushi & Mutton Curry',
    category: 'Signature Spread',
    image: './assets/aistudio/IMG_6346_ea90fd20.jpeg',
    alt: 'Co.So cocoa-dusted tiramisu, mango sushi roll, and mutton curry with paratha',
  },
  {
    title: 'Burmese Khao Suey on Rattan',
    category: 'Mains',
    image: './assets/aistudio/IMG_6347_00222f84.jpeg',
    alt: 'Khao Suey noodle bowl with lime and condiments on woven rattan table',
  },
  {
    title: '12-Inch Thin Crust Pizzas',
    category: 'Wood-Fired Style',
    image: './assets/aistudio/IMG_6343_45b03aaa.jpeg',
    alt: 'Thin crust mushroom and herb pizzas on rustic wood risers over Co.So menu',
  },
  {
    title: 'Candlelit Skewers & Gin Botanical',
    category: 'Evening Service',
    image: './assets/aistudio/IMG_6344_6e5b9dd1.jpeg',
    alt: 'Charred tikka skewers and cucumber cocktail by candlelight',
  },
  {
    title: 'Brunch, Tartines & Spritz Socials',
    category: 'Daytime Socials',
    image: './assets/aistudio/IMG_6348_9f7d6c5e.jpeg',
    alt: 'Guests enjoying eggs benedict, berry pancakes, avocado tartines, and spritzes',
  },
];

const GUEST_REVIEWS = [
  {
    author: 'Ananya Deshmukh',
    context: 'Evening Terrace Dinner · Couple',
    rating: '5.0 / 5',
    platform: 'Google Reviews',
    quote:
      'Finally a destination in Nagpur that gets both spatial design and culinary precision right. The 8th-floor breeze beneath the lotus canopy, warm lighting, and Dragon Roll sushi feel worlds away from the street below.',
    highlight: 'Rooftop Ambience & Sushi',
  },
  {
    author: 'Rohan & Meera Kulkarni',
    context: 'Anniversary Celebration · Indoor Dining',
    rating: '4.8 / 5',
    platform: 'Zomato Verified',
    quote:
      'The rattan and marble dining room feels effortlessly warm rather than loud. We paired our cocktails with the Sunset Burrata Bowl, Mutton Ghee Roast, and Khao Suey—every course arrived balanced and unhurried.',
    highlight: 'Indoor Sanctuary & Mixology',
  },
  {
    author: 'Siddharth Joshi',
    context: 'Group Socials · Private Salon',
    rating: '4.7 / 5',
    platform: 'Swiggy Dineout',
    quote:
      'Hands down one of the finest cocktail programs in central India. Courteous hospitality even on a busy Saturday evening, standout Thai Style Fish, and the signature Co.So Tiramisu worth saving room for.',
    highlight: 'Service & Cocktail Program',
  },
];

// ---------- State ----------
let activeMenuCategory = 'cocktails';
let activeDietaryFilter = 'all';
let currentLightboxIndex = 0;
let reservationState = {
  space: 'terrace',
  party: '2 Guests',
  time: '8:30 PM',
  refCode: '',
};

// ---------- 1. Header Scroll & Parallax ----------
function initHeaderAndParallax() {
  const header = document.getElementById('site-header');
  const parallaxEl = document.getElementById('hero-parallax');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function onScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 40);
    }
    if (parallaxEl && !prefersReduced && y < 800) {
      const scale = 1 + (y / 700) * 0.08;
      const offsetY = (y / 700) * 56;
      parallaxEl.style.transform = `translate3d(0, ${offsetY}px, 0) scale(${scale})`;
    }
  }

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ---------- 2. Scroll Reveal Observer ----------
function initScrollReveal() {
  const sections = document.querySelectorAll('.reveal-on-scroll');
  if (!('IntersectionObserver' in window)) {
    sections.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  sections.forEach((el) => observer.observe(el));
}

// ---------- 3. Mobile Drawer ----------
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  function setDrawerOpen(open) {
    drawer.hidden = !open;
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  toggleBtn.addEventListener('click', () => {
    setDrawerOpen(drawer.hidden);
  });

  drawer.querySelectorAll('a, button').forEach((item) => {
    item.addEventListener('click', () => setDrawerOpen(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) setDrawerOpen(false);
  });
}

// ---------- 4. Interactive Spaces Switcher ----------
function initSpacesSection() {
  const tabs = document.querySelectorAll('[data-space-tab]');
  const imageEl = document.getElementById('space-image');
  const metaEl = document.getElementById('space-meta');
  const nameEl = document.getElementById('space-name');
  const taglineEl = document.getElementById('space-tagline');
  const descEl = document.getElementById('space-description');
  const highlightsEl = document.getElementById('space-highlights');
  const bookBtn = document.getElementById('book-active-space-btn');

  function renderSpace(spaceKey) {
    const space = SPACES_DATA[spaceKey] || SPACES_DATA.indoor;

    tabs.forEach((tab) => {
      const isMatch = tab.getAttribute('data-space-tab') === spaceKey;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    if (imageEl) {
      imageEl.setAttribute('src', space.image);
      imageEl.setAttribute('alt', space.imageAlt);
    }
    if (nameEl) nameEl.textContent = space.name;
    if (taglineEl) taglineEl.textContent = space.tagline;
    if (descEl) descEl.textContent = space.description;
    if (bookBtn) bookBtn.setAttribute('data-space', spaceKey);

    if (metaEl) {
      metaEl.innerHTML = '';
      const idxSpan = document.createElement('span');
      idxSpan.className = 'meta-index tabular-nums';
      idxSpan.textContent = space.index;

      const dot1 = document.createElement('span');
      dot1.setAttribute('aria-hidden', 'true');
      dot1.textContent = '·';

      const capSpan = document.createElement('span');
      capSpan.textContent = space.capacity;

      const dot2 = document.createElement('span');
      dot2.setAttribute('aria-hidden', 'true');
      dot2.textContent = '·';

      const ambSpan = document.createElement('span');
      ambSpan.textContent = space.ambience;

      metaEl.append(idxSpan, dot1, capSpan, dot2, ambSpan);
    }

    if (highlightsEl) {
      highlightsEl.innerHTML = '';
      space.highlights.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        highlightsEl.appendChild(li);
      });
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-space-tab') || 'indoor';
      renderSpace(key);
    });
  });
}

// ---------- 5. Interactive Menu Renderer ----------
function renderMenu() {
  const category = MENU_CATEGORIES[activeMenuCategory] || MENU_CATEGORIES.cocktails;
  const listEl = document.getElementById('menu-items-list');
  const imgEl = document.getElementById('menu-category-image');
  const titleEl = document.getElementById('menu-cat-title');
  const subEl = document.getElementById('menu-cat-subtitle');

  if (imgEl) {
    imgEl.setAttribute('src', category.image);
    imgEl.setAttribute('alt', category.imageAlt);
  }
  if (titleEl) titleEl.textContent = category.label;
  if (subEl) subEl.textContent = category.subtitle;

  const filteredItems =
    activeDietaryFilter === 'veg'
      ? category.items.filter((item) => item.dietary === 'veg')
      : category.items;

  if (!listEl) return;
  listEl.innerHTML = '';

  if (filteredItems.length === 0) {
    const emptyLi = document.createElement('li');
    emptyLi.className = 'menu-empty';
    emptyLi.innerHTML =
      '<p class="menu-dish-name">No vegetarian-tagged items in this bar category</p><p class="menu-dish-desc" style="margin: 8px auto 0;">Switch to All Selections to explore handcrafted cocktails and zero-proof pours.</p>';
    listEl.appendChild(emptyLi);
    return;
  }

  filteredItems.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'menu-row';

    const topRow = document.createElement('div');
    topRow.className = 'menu-row-top';

    const h3 = document.createElement('h3');
    h3.className = 'menu-dish-name';
    h3.textContent = item.name;

    const price = document.createElement('span');
    price.className = 'menu-dish-price tabular-nums';
    price.textContent = item.price;

    topRow.append(h3, price);
    li.appendChild(topRow);

    const desc = document.createElement('p');
    desc.className = 'menu-dish-desc';
    desc.textContent = item.description;
    li.appendChild(desc);

    if (item.note) {
      const note = document.createElement('p');
      note.className = 'menu-dish-note';
      note.textContent = item.note;
      li.appendChild(note);
    }

    listEl.appendChild(li);
  });
}

function initMenuSection() {
  const menuTabs = document.querySelectorAll('[data-menu-tab]');
  const dietaryBtns = document.querySelectorAll('[data-dietary]');

  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeMenuCategory = tab.getAttribute('data-menu-tab') || 'cocktails';
      if (activeMenuCategory === 'cocktails' && activeDietaryFilter === 'veg') {
        activeDietaryFilter = 'all';
        dietaryBtns.forEach((btn) =>
          btn.classList.toggle('is-active', btn.getAttribute('data-dietary') === 'all')
        );
      }

      menuTabs.forEach((t) => {
        const active = t.getAttribute('data-menu-tab') === activeMenuCategory;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderMenu();
    });
  });

  dietaryBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDietaryFilter = btn.getAttribute('data-dietary') || 'all';
      dietaryBtns.forEach((b) =>
        b.classList.toggle('is-active', b.getAttribute('data-dietary') === activeDietaryFilter)
      );
      renderMenu();
    });
  });

  renderMenu();
}

// ---------- 6. Gallery Lightbox ----------
function initGalleryLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const imgEl = document.getElementById('lightbox-img');
  const counterEl = document.getElementById('lightbox-counter');
  const titleEl = document.getElementById('lightbox-title');
  const catEl = document.getElementById('lightbox-category');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!modal || !imgEl) return;

  function showSlide(index) {
    currentLightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[currentLightboxIndex];
    imgEl.setAttribute('src', item.image);
    imgEl.setAttribute('alt', item.alt);
    if (counterEl) {
      counterEl.textContent = `${String(currentLightboxIndex + 1).padStart(2, '0')} / ${String(
        GALLERY_ITEMS.length
      ).padStart(2, '0')}`;
    }
    if (titleEl) titleEl.textContent = item.title;
    if (catEl) catEl.textContent = `${item.category} · CO.SO Nagpur`;
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
  }

  document.querySelectorAll('[data-gallery-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-gallery-index') || 0);
      showSlide(idx);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentLightboxIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentLightboxIndex + 1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') showSlide(currentLightboxIndex - 1);
    if (e.key === 'ArrowRight') showSlide(currentLightboxIndex + 1);
  });
}

// ---------- 7. Render Guest Reviews ----------
function renderReviews() {
  const grid = document.getElementById('reviews-grid');
  if (!grid) return;
  grid.innerHTML = '';

  GUEST_REVIEWS.forEach((review) => {
    const article = document.createElement('article');
    article.className = 'review-card';

    const top = document.createElement('div');
    top.className = 'review-top';
    top.innerHTML = `<span>${review.highlight}</span><span class="review-rating tabular-nums">${review.rating}</span>`;

    const quote = document.createElement('blockquote');
    quote.className = 'review-quote';
    quote.textContent = `“${review.quote}”`;

    const footer = document.createElement('footer');
    footer.className = 'review-footer';
    footer.innerHTML = `<p class="review-author">${review.author}</p><p class="review-context">${review.context} &middot; ${review.platform}</p>`;

    article.append(top, quote, footer);
    grid.appendChild(article);
  });
}

// ---------- 8. Reservation Modal & Validation ----------
function initReservationModal() {
  const modal = document.getElementById('reserve-modal');
  const closeBtn = document.getElementById('reserve-close');
  const form = document.getElementById('reserve-form');
  const confirmation = document.getElementById('reserve-confirmation');
  const modalTitle = document.getElementById('reserve-modal-title');
  const dateInput = document.getElementById('reserve-date');
  const nameInput = document.getElementById('reserve-name');
  const phoneInput = document.getElementById('reserve-phone');
  const notesInput = document.getElementById('reserve-notes');
  const errorEl = document.getElementById('reserve-error');

  if (!modal || !form || !confirmation) return;

  const todayStr = new Date().toISOString().split('T')[0];
  if (dateInput instanceof HTMLInputElement) {
    dateInput.value = todayStr;
    dateInput.min = todayStr;
  }

  function syncSpaceButtons(spaceKey) {
    reservationState.space = spaceKey;
    document.querySelectorAll('[data-reserve-space]').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.getAttribute('data-reserve-space') === spaceKey);
    });
  }

  function openModal(spaceKey) {
    syncSpaceButtons(spaceKey || 'terrace');
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
  }

  document.querySelectorAll('.open-reserve-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-space') || 'terrace');
    });
  });

  document.querySelectorAll('[data-reserve-space]').forEach((btn) => {
    btn.addEventListener('click', () => {
      syncSpaceButtons(btn.getAttribute('data-reserve-space') || 'terrace');
    });
  });

  document.querySelectorAll('[data-party]').forEach((btn) => {
    btn.addEventListener('click', () => {
      reservationState.party = btn.getAttribute('data-party') || '2 Guests';
      document.querySelectorAll('[data-party]').forEach((b) => {
        b.classList.toggle('is-selected', b.getAttribute('data-party') === reservationState.party);
      });
    });
  });

  document.querySelectorAll('[data-time]').forEach((btn) => {
    btn.addEventListener('click', () => {
      reservationState.time = btn.getAttribute('data-time') || '8:30 PM';
      document.querySelectorAll('[data-time]').forEach((b) => {
        b.classList.toggle('is-selected', b.getAttribute('data-time') === reservationState.time);
      });
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const guestName = nameInput instanceof HTMLInputElement ? nameInput.value.trim() : '';
    const guestPhone = phoneInput instanceof HTMLInputElement ? phoneInput.value.trim() : '';
    const digitsOnly = guestPhone.replace(/\D/g, '');

    if (guestName.length < 2) {
      if (errorEl) {
        errorEl.textContent = 'Please enter the reservation name.';
        errorEl.hidden = false;
      }
      return;
    }

    if (digitsOnly.length < 10) {
      if (errorEl) {
        errorEl.textContent = 'Please enter a valid 10-digit contact number.';
        errorEl.hidden = false;
      }
      return;
    }

    if (errorEl) errorEl.hidden = true;
    reservationState.refCode = `COSO-${Math.floor(1000 + Math.random() * 9000)}`;

    const spaceObj = SPACES_DATA[reservationState.space] || SPACES_DATA.terrace;
    const selectedDate = dateInput instanceof HTMLInputElement ? dateInput.value : todayStr;

    const refEl = document.getElementById('confirm-ref-code');
    const cName = document.getElementById('confirm-name');
    const cParty = document.getElementById('confirm-party');
    const cSpace = document.getElementById('confirm-space');
    const cDate = document.getElementById('confirm-datetime');

    if (refEl) refEl.textContent = reservationState.refCode;
    if (cName) cName.textContent = guestName;
    if (cParty) cParty.textContent = reservationState.party;
    if (cSpace) cSpace.textContent = spaceObj.name;
    if (cDate) cDate.textContent = `${selectedDate} · ${reservationState.time}`;

    if (modalTitle) modalTitle.textContent = 'Reservation Confirmed';
    form.hidden = true;
    confirmation.hidden = false;
  });

  const copyBookingBtn = document.getElementById('copy-booking-btn');
  if (copyBookingBtn) {
    copyBookingBtn.addEventListener('click', async () => {
      const guestName = nameInput instanceof HTMLInputElement ? nameInput.value.trim() : '';
      const guestPhone = phoneInput instanceof HTMLInputElement ? phoneInput.value.trim() : '';
      const notes = notesInput instanceof HTMLInputElement ? notesInput.value.trim() : '';
      const selectedDate = dateInput instanceof HTMLInputElement ? dateInput.value : todayStr;
      const spaceObj = SPACES_DATA[reservationState.space] || SPACES_DATA.terrace;

      const summary = `CO.SO Nagpur Reservation (${reservationState.refCode})\nName: ${guestName}\nPhone: ${guestPhone}\nEnvironment: ${spaceObj.name}\nParty: ${reservationState.party}\nDate & Time: ${selectedDate} at ${reservationState.time}${
        notes ? `\nNotes: ${notes}` : ''
      }`;

      try {
        await navigator.clipboard.writeText(summary);
        copyBookingBtn.textContent = 'Summary Copied';
        window.setTimeout(() => {
          copyBookingBtn.textContent = 'Copy Details';
        }, 2200);
      } catch {
        copyBookingBtn.textContent = 'Copy Details';
      }
    });
  }

  const newBookingBtn = document.getElementById('new-booking-btn');
  if (newBookingBtn) {
    newBookingBtn.addEventListener('click', () => {
      if (nameInput instanceof HTMLInputElement) nameInput.value = '';
      if (phoneInput instanceof HTMLInputElement) phoneInput.value = '';
      if (notesInput instanceof HTMLInputElement) notesInput.value = '';
      if (modalTitle) modalTitle.textContent = 'Reserve Your Table';
      confirmation.hidden = true;
      form.hidden = false;
    });
  }

  const doneBtn = document.getElementById('done-booking-btn');
  if (doneBtn) doneBtn.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

// ---------- 9. Copy Address & Year ----------
function initFooterUtilities() {
  const copyAddrBtn = document.getElementById('copy-address-btn');
  const yearEl = document.getElementById('current-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (copyAddrBtn) {
    copyAddrBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(BUSINESS_ADDRESS);
        copyAddrBtn.textContent = 'Address copied to clipboard';
        window.setTimeout(() => {
          copyAddrBtn.textContent = 'Copy full address';
        }, 2400);
      } catch {
        copyAddrBtn.textContent = 'Copy full address';
      }
    });
  }
}

// ---------- Initialize All Modules ----------
document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndParallax();
  initScrollReveal();
  initMobileDrawer();
  initSpacesSection();
  initMenuSection();
  initGalleryLightbox();
  renderReviews();
  initReservationModal();
  initFooterUtilities();
});

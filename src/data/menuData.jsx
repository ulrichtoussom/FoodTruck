
/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {number} price
 * @property {string} imageURL
 * @property {boolean} isVegetarian
 * @property {boolean} isNew
 */

/** @type {Product[]} */

export const menuItems = [

    // --- ENTRÉES ---
  {
    id: 'e1',
    name: 'Salade César',
    description: 'Salade fraîche avec poulet grillé, parmesan et croûtons.',
    price: 7.5,
    category:'entrées',
    imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349',
    isVegetarian: false,
    isNew: false,
  },
  {
    id: 'e2',
    name: 'Soupe du jour',
    description: 'Soupe maison préparée avec des légumes frais.',
    price: 5.0,
    category: 'entrées',
    imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349',
    isVegetarian: true,
  },
  {
    id: 'e3',
    name: 'Nachos au fromage',
    description: 'Tortillas croustillantes nappées de cheddar et jalapeños.',
    price: 6.5,
    category: 'entrées',
    imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349',
    isVegetarian: true,
    isNew: true,
  },

  // --- PLATS ---
  {
    id: 'p1',
    name: 'Tacos mexicains',
    description: 'Tacos garnis de viande hachée, fromage et légumes frais.',
    price: 10,
    category: 'plats',
    imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349',
    isVegetarian: false,
  },
  {
    id: 'p2',
    name: 'Burger classique',
    description: 'Steak juteux, cheddar fondant, salade et tomate.',
    price: 12,
    category: 'plats',
    imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349',
    isVegetarian: false,
  },
  {
    id: 'p3',
    name: 'Pizza Margherita',
    description: 'Base tomate, mozzarella et basilic frais.',
    price: 11,
    category: 'plats',
    imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092',
    isVegetarian: true,
    isNew: false,
  },
  {
    id: 'p4',
    name: 'Wrap poulet',
    description: 'Poulet grillé, légumes croquants et sauce maison.',
    price: 9,
    category: 'plats',
    imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092',
    isVegetarian: false,
  },

  // --- DESSERTS ---
  {
    id: 'd1',
    name: 'Brownie chocolat',
    description: 'Brownie moelleux au chocolat noir.',
    price: 4.5,
    category: 'desserts',
    imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092',
    isVegetarian: true,
  },
  {
    id: 'd2',
    name: 'Glace vanille',
    description: 'Double boule de glace vanille artisanale.',
    price: 3.5,
    category: 'desserts',
    imageUrl: 'https://images.unsplash.com/photo-1589712233869-fc981a899a2c',
    isVegetarian: true,
  },
  {
    id: 'd3',
    name: 'Churros',
    description: 'Churros croustillants avec sauce chocolat.',
    price: 5,
    category: 'desserts',
    imageUrl: 'https://images.unsplash.com/photo-1619546813926-eb8eaa7c8ad7',
    isVegetarian: true,
    isNew: true,
  },

  // --- BOISSONS ---
  {
    id: 'b1',
    name: 'Soda cola',
    description: 'Boisson gazeuse rafraîchissante.',
    price: 2.5,
    category: 'boissons',
    imageUrl: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5',
    isVegetarian: true,
  },
  {
    id: 'b2',
    name: 'Jus d’orange',
    description: 'Jus d’orange pressé 100% naturel.',
    price: 3,
    category: 'boissons',
    imageUrl: 'https://images.unsplash.com/photo-1558386984-77a7d47c27a7',
    isVegetarian: true,
  },
  {
    id: 'b3',
    name: 'Thé glacé maison',
    description: 'Thé noir infusé avec citron et miel.',
    price: 3.5,
    category: 'boissons',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
    isVegetarian: true,
  }
]


import type { IngredientKey, L } from './ingredients';

/**
 * THE MENU. This is the only file to edit for prices, availability and featured items.
 *
 *  price      number in US dollars
 *  available  set to false to mark an item as sold out (it stays listed, ordering is hidden)
 *  featured   true shows the item in "Customer favorites" and adds a badge
 *  photo      cut-out in /public/img/prod/<photo>.webp. Leave out to show the ingredients instead
 *  art        ingredient pictures to use when there is no photo yet (/public/img/ing)
 */
export type CategoryId = 'juices' | 'smoothies' | 'bowls' | 'toast' | 'bagels' | 'waffles' | 'desserts' | 'extras';

export type MenuItem = {
  id: string;
  category: CategoryId;
  name: L;
  ingredients: IngredientKey[];
  price: number;
  available: boolean;
  featured?: boolean;
  photo?: string;
  art?: string[];
};

export const categories: { id: CategoryId; name: L; wash: string; field: string }[] = [
  { id: 'juices', name: { en: 'Raw juices', es: 'Jugos naturales' }, wash: '#fff0d6', field: '#f7a13c' },
  { id: 'smoothies', name: { en: 'Smoothies', es: 'Smoothies' }, wash: '#eef4dc', field: '#a9c46c' },
  { id: 'bowls', name: { en: 'Açaí bowls', es: 'Bowls de açaí' }, wash: '#f8e6ee', field: '#c98bb0' },
  { id: 'toast', name: { en: 'Avocado toast', es: 'Tostadas de aguacate' }, wash: '#edf2df', field: '#a9bc94' },
  { id: 'bagels', name: { en: 'Bagel sandwiches', es: 'Sándwiches de bagel' }, wash: '#fbeadb', field: '#dc9468' },
  { id: 'waffles', name: { en: 'Waffles', es: 'Waffles' }, wash: '#fff3cd', field: '#f5cf5b' },
  { id: 'desserts', name: { en: 'Desserts', es: 'Postres' }, wash: '#fde8e4', field: '#ee9c92' },
  { id: 'extras', name: { en: 'Extras and add-ons', es: 'Extras' }, wash: '#f4f1e2', field: '#a9bc94' },
];

const same = (s: string): L => ({ en: s, es: s });

export const menu: MenuItem[] = [
  // Raw juices
  { id: 'sol-shine', category: 'juices', name: same('Sol Shine'), ingredients: ['pineapple', 'celery', 'apple', 'ginger', 'lemon'], price: 9.5, available: true, art: ['pineapple', 'lemon', 'apple', 'ginger'] },
  { id: 'tahoe-blue', category: 'juices', name: same('Tahoe Blue'), ingredients: ['spirulina', 'pineapple', 'apple', 'lemon'], price: 9.5, available: true, photo: 'tahoe' },
  { id: 'morning-bliss', category: 'juices', name: same('Morning Bliss'), ingredients: ['orange', 'pineapple', 'carrot', 'ginger', 'lemon'], price: 9.5, available: true, photo: 'bliss' },
  { id: 'aurora-glow', category: 'juices', name: same('Aurora Glow'), ingredients: ['beet', 'orange', 'apple', 'carrot', 'lemon'], price: 9.5, available: true, art: ['beet', 'orange', 'carrot', 'lemon'] },
  { id: 'orange-juice', category: 'juices', name: { en: 'Orange Juice', es: 'Jugo de naranja' }, ingredients: ['freshOrange'], price: 8, available: true, photo: 'orange' },
  { id: 'apple-juice', category: 'juices', name: { en: 'Apple Juice', es: 'Jugo de manzana' }, ingredients: ['freshApple'], price: 4, available: true, art: ['apple', 'apple'] },
  { id: 'sunrise', category: 'juices', name: same('Sunrise'), ingredients: ['carrot', 'orange', 'apple', 'turmeric', 'ginger', 'lemon'], price: 9.5, available: true, art: ['orange', 'carrot', 'ginger', 'apple'] },
  { id: 'flash-greens', category: 'juices', name: same('Flash Greens'), ingredients: ['celery', 'cucumber', 'apple', 'spinach', 'kale', 'lemon'], price: 9.5, available: true, art: ['cucumber', 'kale', 'lemon', 'spinach'] },

  // Smoothies
  { id: 'daily-greens', category: 'smoothies', name: same('Daily Greens'), ingredients: ['kale', 'spinach', 'mango', 'pineapple', 'banana', 'appleJuice'], price: 9, available: true, featured: true, photo: 'green' },
  { id: 'strawberry-yogurt', category: 'smoothies', name: { en: 'Strawberry & Yogurt', es: 'Fresa y yogur' }, ingredients: ['yogurt', 'strawberries', 'milk', 'agave'], price: 9, available: true, photo: 'strawsmoothie' },
  { id: 'mangonada', category: 'smoothies', name: same('Mangonada'), ingredients: ['mango', 'agave', 'appleJuice', 'chamoy', 'tajin'], price: 9, available: true, photo: 'mangonada' },
  { id: 'tropical-paradise', category: 'smoothies', name: same('Tropical Paradise'), ingredients: ['coconutMilk', 'mango', 'peaches', 'pineapple', 'banana', 'agave'], price: 9, available: true, featured: true, photo: 'tropical' },
  { id: 'berry-burst', category: 'smoothies', name: same('Berry Burst'), ingredients: ['spinach', 'mixedBerries', 'agave', 'appleJuice'], price: 9, available: true, art: ['blueberry', 'strawberry', 'spinach'] },

  // Bowls
  { id: 'morning-bowl', category: 'bowls', name: same('Morning Bowl'), ingredients: ['acaiBase', 'banana', 'granola', 'blueberries', 'strawberries', 'almonds', 'honey'], price: 11, available: true, photo: 'morningbowl' },
  { id: 'glory-bowl', category: 'bowls', name: same('Glory Bowl'), ingredients: ['mangoStrawberryBase', 'pineapple', 'banana', 'granola', 'strawberries', 'coconut', 'honey'], price: 11, available: true, featured: true, photo: 'glorybowl' },
  { id: 'coconut-chia', category: 'bowls', name: { en: 'Coconut Chia Pudding', es: 'Pudín de coco y chía' }, ingredients: ['chia', 'coconut', 'strawberries', 'banana', 'almonds', 'hemp', 'agave'], price: 8, available: true, art: ['coconut', 'strawberry', 'banana', 'almond'] },
  { id: 'fruit-cup', category: 'bowls', name: { en: 'Fruit Cup', es: 'Vaso de fruta' }, ingredients: ['seasonalFruit'], price: 6, available: true, art: ['pineapple', 'strawberry', 'blueberry'] },

  // Avocado toast
  { id: 'plain-toast', category: 'toast', name: { en: 'Plain Toast', es: 'Tostada sencilla' }, ingredients: ['sourdough', 'avocado', 'microgreens', 'everythingSeasoning'], price: 8, available: true, art: ['avocado', 'spinach'] },
  { id: 'pb-banana-toast', category: 'toast', name: { en: 'Peanut Butter Banana Toast', es: 'Tostada de cacahuate y plátano' }, ingredients: ['sourdough', 'banana', 'peanutButter', 'cinnamon', 'honey'], price: 8, available: true, art: ['banana', 'banana', 'banana'] },
  { id: 'spicy-toast', category: 'toast', name: { en: 'Spicy Toast', es: 'Tostada picante' }, ingredients: ['avocado', 'sourdough', 'quesoFresco', 'tomatoes', 'greens', 'chili', 'chipotle'], price: 11, available: true, featured: true, photo: 'toast' },
  { id: 'fresh-mozzarella', category: 'toast', name: { en: 'Fresh Mozzarella', es: 'Mozzarella fresca' }, ingredients: ['avocado', 'sourdough', 'mozzarella', 'cucumber', 'tomatoes', 'pesto', 'greens'], price: 11, available: true, art: ['avocado', 'tomato', 'cucumber', 'spinach'] },

  // Bagel sandwiches
  { id: 'sausage-delight', category: 'bagels', name: same('Sausage Delight'), ingredients: ['toastedBagel', 'sausage', 'cheese', 'egg'], price: 8, available: true, art: ['bagel'] },
  { id: 'turkey-blt', category: 'bagels', name: same('Turkey BLT'), ingredients: ['bagel', 'turkey', 'bacon', 'tomato', 'greens', 'creamCheese'], price: 11, available: true, art: ['bagel', 'tomato', 'spinach'] },
  { id: 'everything-bacon', category: 'bagels', name: same('Everything Bacon'), ingredients: ['bagel', 'bacon', 'ham', 'egg', 'cheese', 'avocado'], price: 10, available: true, featured: true, art: ['bagel', 'avocado'] },
  { id: 'turkey-pesto', category: 'bagels', name: same('Turkey Pesto'), ingredients: ['bagel', 'turkey', 'pesto', 'cheese', 'greens'], price: 10, available: true, featured: true, photo: 'bagel' },

  // Waffles
  { id: 'berries-waffle', category: 'waffles', name: { en: 'Berries Waffle', es: 'Waffle de frutos rojos' }, ingredients: ['proteinWaffle', 'mixedBerries', 'banana', 'whippedCream', 'syrup'], price: 14, available: true, art: ['strawberry', 'blueberry', 'banana'] },

  // Desserts
  { id: 'fresas-con-crema', category: 'desserts', name: same('Fresas Con Crema'), ingredients: ['strawberries', 'sweetCream', 'whippedCream'], price: 10, available: true, photo: 'fresas' },

  // Extras
  { id: 'extra-bacon', category: 'extras', name: { en: 'Bacon', es: 'Tocino' }, ingredients: [], price: 2, available: true },
  { id: 'extra-protein', category: 'extras', name: { en: 'Protein (10g)', es: 'Proteína (10g)' }, ingredients: [], price: 2, available: true },
  { id: 'extra-egg', category: 'extras', name: { en: 'Fried Egg', es: 'Huevo frito' }, ingredients: [], price: 2, available: true },
  { id: 'extra-avocado', category: 'extras', name: { en: 'Avocado', es: 'Aguacate' }, ingredients: [], price: 2, available: true },
];

export const favoriteOrder = ['everything-bacon', 'glory-bowl', 'daily-greens', 'turkey-pesto', 'tropical-paradise', 'spicy-toast'];
export const itemById = (id: string) => menu.find((m) => m.id === id)!;
export const money = (n: number) => `$${n.toFixed(2)}`;
/** Pixel sizes of the cut-outs, so images reserve their space. */
export const photoSize: Record<string, [number, number]> = {
  bagel: [676, 512],
  bliss: [472, 1100],
  choc: [733, 967],
  fresas: [556, 914],
  glorybowl: [908, 1100],
  green: [522, 1031],
  mangonada: [662, 1100],
  morningbowl: [1010, 940],
  orange: [483, 1100],
  strawsmoothie: [432, 862],
  tahoe: [451, 1100],
  toast: [1100, 953],
  tropical: [607, 1100],
};

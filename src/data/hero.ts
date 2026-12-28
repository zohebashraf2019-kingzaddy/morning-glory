import type { L } from './ingredients';

export type HeroSlide = {
  id: string; // menu item id: name, price and ingredients are read from the menu
  words: [string, string];
  headline: L;
  bg: string;
  glow: string;
  word: string;
  ink: string;
  dark: boolean; // light text on a dark field
  size: number; // display size in vw
  shape: 'tall' | 'wide';
  pieces: string[];
};

export const heroSlides: HeroSlide[] = [
  { id: 'morning-bliss', words: ['MORNING', 'BLISS'], headline: { en: 'A brighter way to start your day.', es: 'Una forma más brillante de empezar el día.' }, bg: '#ef7a14', glow: '#ffb547', word: '#ffe3a6', ink: '#10251e', dark: false, size: 17, shape: 'tall', pieces: ['orange', 'pineapple', 'lemon', 'carrot', 'ginger', 'orange', 'carrot', 'lemon'] },
  { id: 'tahoe-blue', words: ['TAHOE', 'BLUE'], headline: { en: 'Inspired by nature. Bursting with color.', es: 'Inspirado en la naturaleza. Lleno de color.' }, bg: '#0b63b8', glow: '#22b7d4', word: '#8fe6ee', ink: '#fffefa', dark: true, size: 20, shape: 'tall', pieces: ['pineapple', 'lemon', 'apple', 'pineapple', 'lemon', 'apple', 'pineapple', 'lemon'] },
  { id: 'daily-greens', words: ['DAILY', 'GREENS'], headline: { en: 'Your daily dose of freshness.', es: 'Tu dosis diaria de frescura.' }, bg: '#173f2a', glow: '#4c8a3f', word: '#a9cf6d', ink: '#fffefa', dark: true, size: 19, shape: 'tall', pieces: ['kale', 'mango', 'spinach', 'pineapple', 'banana', 'spinach', 'mango', 'kale'] },
  { id: 'tropical-paradise', words: ['TROPICAL', 'PARADISE'], headline: { en: 'A little taste of paradise.', es: 'Un pedacito de paraíso.' }, bg: '#f7b521', glow: '#ffe07a', word: '#d9541e', ink: '#10251e', dark: false, size: 15, shape: 'tall', pieces: ['coconut', 'mango', 'peach', 'pineapple', 'banana', 'peach', 'mango', 'coconut'] },
  { id: 'morning-bowl', words: ['MORNING', 'BOWL'], headline: { en: 'Beautiful mornings begin here.', es: 'Las mañanas bonitas empiezan aquí.' }, bg: '#54194f', glow: '#c2407f', word: '#f39ab6', ink: '#fffefa', dark: true, size: 17, shape: 'wide', pieces: ['strawberry', 'blueberry', 'banana', 'granola', 'almond', 'blueberry', 'strawberry', 'blueberry'] },
  { id: 'spicy-toast', words: ['SPICY', 'TOAST'], headline: { en: 'Fresh ingredients. Bold flavors.', es: 'Ingredientes frescos. Sabores atrevidos.' }, bg: '#e4e3ae', glow: '#f8f3d6', word: '#6e8f35', ink: '#10251e', dark: false, size: 20, shape: 'wide', pieces: ['avocado', 'tomato', 'chili', 'spinach', 'tomato', 'spinach', 'avocado', 'tomato'] },
];

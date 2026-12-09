import behindScenes from '@/assets/photographs/behind_scenes_1.webp.asset.json';
import dish9 from '@/assets/photographs/dish_9.webp.asset.json';
import dish3 from '@/assets/photographs/dish_3.webp.asset.json';
import dish5 from '@/assets/photographs/dish_5.webp.asset.json';
import dish11 from '@/assets/photographs/dish_11.webp.asset.json';
import dish13 from '@/assets/photographs/dish_13.webp.asset.json';
import dish14 from '@/assets/photographs/dish_14.webp.asset.json';
import dish18 from '@/assets/photographs/dish_18.webp.asset.json';
import portrait from '@/assets/photographs/portrait.webp.asset.json';
import portrait2 from '@/assets/photographs/portrait_2.webp.asset.json';

export type Photograph = {
  id: string;
  src: string;
  title: string;
  description: string;
  category: 'Dish' | 'Portrait' | 'Process';
};

// Add the chef's verified content and CDN-hosted photographs here.
// Empty career values are deliberate: no professional history is fabricated.
export const portfolio = {
  biography: '',
  philosophy: '',
  restaurant: '',
  location: '',
  position: '',
  period: '',
  achievements: '',
  email: 'ademjmel198@gmail.com',
  instagram: 'https://www.instagram.com/adem_jmel1/',
  whatsapp: '+21621346674',
};

export type PortfolioContent = typeof portfolio;
// Dish names as supplied by Adem; descriptions stay empty until he writes them.
export const photographs: Photograph[] = [
  { id: 'dish-5', src: dish5.url, title: 'Vegetable Tagliatelle', description: '', category: 'Dish' },
  { id: 'dish-13', src: dish13.url, title: 'Creamy Avocado Dip', description: '', category: 'Dish' },
  { id: 'dish-3', src: dish3.url, title: 'Duck Fillet with Creamy Mashed Potatoes', description: '', category: 'Dish' },
  { id: 'dish-11', src: dish11.url, title: 'Sautéed Shrimp', description: '', category: 'Dish' },
  { id: 'dish-18', src: dish18.url, title: 'Beef Fillet with Ratatouille', description: '', category: 'Dish' },
  { id: 'dish-9', src: dish9.url, title: 'Stuffed Fish with Creamy Risotto', description: '', category: 'Dish' },
  { id: 'dish-14', src: dish14.url, title: 'Couscous with Chicken', description: '', category: 'Dish' },
  { id: 'portrait', src: portrait.url, title: 'Adem Jmel — portrait', description: '', category: 'Portrait' },
  { id: 'portrait-2', src: portrait2.url, title: 'Adem Jmel — by the sea', description: '', category: 'Portrait' },
  { id: 'behind-scenes-1', src: behindScenes.url, title: 'Behind the scenes', description: '', category: 'Process' },
];
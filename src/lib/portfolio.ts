export type Photograph = {
  id: string;
  src: string;
  title: string;
  description: string;
  category: 'Dish' | 'Portrait' | 'Process';
};

// Add the chef's verified content and CDN-hosted photographs here.
// Empty values are deliberate: no career or contact facts are fabricated.
export const portfolio = {
  biography: '',
  philosophy: '',
  restaurant: '',
  location: '',
  position: '',
  period: '',
  achievements: '',
  email: '',
  instagram: '',
  whatsapp: '',
};

export type PortfolioContent = typeof portfolio;
export const photographs: Photograph[] = [];
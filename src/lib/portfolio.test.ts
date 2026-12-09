import { describe, expect, it } from 'vitest';
import { portfolio, photographs } from './portfolio';

describe('Authentic portfolio content', () => {
  it('does not fabricate professional history or qualifications', () => {
    expect([portfolio.biography, portfolio.restaurant, portfolio.location, portfolio.position, portfolio.period, portfolio.achievements]).toEqual(['', '', '', '', '', '']);
  });
  it('uses only the contact details Adem supplied', () => {
    expect(portfolio.email).toBe('ademjmel198@gmail.com');
    expect(portfolio.instagram).toBe('https://www.instagram.com/adem_jmel1/');
    expect(portfolio.whatsapp).toBe('+21621346674');
  });
  it('does not substitute stock or generated photographs for real work', () => {
    expect(photographs.map(photo => photo.id)).toEqual(['dish-5', 'dish-13', 'dish-3', 'dish-11', 'dish-18', 'dish-9', 'dish-14', 'portrait', 'portrait-2', 'behind-scenes-1']);
    expect(photographs.every(photo => photo.src.startsWith('/__l5e/assets-v1/'))).toBe(true);
  });
  it('names the seven dishes exactly as Adem supplied them', () => {
    expect(photographs.filter(photo => photo.category === 'Dish').map(photo => photo.title)).toEqual([
      'Vegetable Tagliatelle',
      'Creamy Avocado Dip',
      'Duck Fillet with Creamy Mashed Potatoes',
      'Sautéed Shrimp',
      'Beef Fillet with Ratatouille',
      'Stuffed Fish with Creamy Risotto',
      'Couscous with Chicken',
    ]);
  });
  it('places seven dishes, two portraits and one process photograph in their collections', () => {
    expect(photographs.filter(photo => photo.category === 'Dish')).toHaveLength(7);
    expect(photographs.filter(photo => photo.category === 'Portrait')).toHaveLength(2);
    expect(photographs.filter(photo => photo.category === 'Process')).toHaveLength(1);
  });
});
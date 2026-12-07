import { describe, expect, it } from 'vitest';
import { portfolio, photographs } from './portfolio';

describe('Authentic portfolio content', () => {
  it('does not fabricate professional history or qualifications', () => {
    expect([portfolio.biography, portfolio.restaurant, portfolio.location, portfolio.position, portfolio.period, portfolio.achievements]).toEqual(['', '', '', '', '', '']);
  });
  it('does not fabricate contact details', () => {
    expect([portfolio.email, portfolio.instagram, portfolio.whatsapp]).toEqual(['', '', '']);
  });
  it('does not substitute stock or generated photographs for real work', () => {
    expect(photographs).toEqual([]);
  });
});
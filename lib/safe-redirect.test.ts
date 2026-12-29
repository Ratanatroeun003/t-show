import { describe, expect, it } from 'vitest';
import { DEFAULT_DESTINATION, getSafeDestination } from './safe-redirect';

describe('getSafeDestination', () => {
  it('returns default destination when url is missing', () => {
    expect(getSafeDestination()).toBe(DEFAULT_DESTINATION);
    expect(getSafeDestination(null)).toBe(DEFAULT_DESTINATION);
    expect(getSafeDestination('')).toBe(DEFAULT_DESTINATION);
  });

  it('allows relative internal paths with query and hash', () => {
    expect(getSafeDestination('/admin/menu?page=2#top')).toBe(
      '/admin/menu?page=2#top'
    );
  });

  it('blocks external origins and protocol-relative URLs', () => {
    expect(getSafeDestination('https://evil.com/phish')).toBe(
      DEFAULT_DESTINATION
    );
    expect(getSafeDestination('//evil.com/phish')).toBe(DEFAULT_DESTINATION);
  });

  it('blocks /sign-in redirect loops', () => {
    expect(getSafeDestination('/sign-in')).toBe(DEFAULT_DESTINATION);
    expect(getSafeDestination('/sign-in/reset')).toBe(DEFAULT_DESTINATION);
  });
});

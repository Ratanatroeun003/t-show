import { describe, expect, it } from 'vitest';
import { createStoreSchema, updateStoreSchema } from './store';

describe('createStoreSchema', () => {
  const baseStore = {
    name: 'Khmer Coffee',
    slug: 'khmer-coffee',
  };

  it('accepts a valid minimal store', () => {
    const result = createStoreSchema.safeParse(baseStore);
    expect(result.success).toBe(true);
  });

  it('rejects invalid slugs with uppercase or spaces', () => {
    const result = createStoreSchema.safeParse({
      ...baseStore,
      slug: 'Khmer Coffee!',
    });
    expect(result.success).toBe(false);
  });

  it('accepts valid Google Maps, phone, Telegram, and Facebook links', () => {
    const result = createStoreSchema.safeParse({
      ...baseStore,
      locationUrl: 'https://maps.app.goo.gl/abc123',
      phone: '+855 12 345 678',
      telegramUrl: 'https://t.me/khmercoffee',
      facebookUrl: 'https://www.facebook.com/khmercoffee',
      logoUrl: 'https://res.cloudinary.com/demo/image/upload/sample.png',
    });
    expect(result.success).toBe(true);
  });

  it('accepts empty strings for optional contact fields', () => {
    const result = createStoreSchema.safeParse({
      ...baseStore,
      locationUrl: '',
      phone: '',
      telegramUrl: '',
      facebookUrl: '',
      logoUrl: '',
    });
    expect(result.success).toBe(true);
  });

  it('rejects non-HTTPS or non-Google Maps locationUrl', () => {
    expect(
      createStoreSchema.safeParse({
        ...baseStore,
        locationUrl: 'http://maps.app.goo.gl/abc123',
      }).success
    ).toBe(false);

    expect(
      createStoreSchema.safeParse({
        ...baseStore,
        locationUrl: 'https://evil.example.com/maps',
      }).success
    ).toBe(false);
  });

  it('rejects invalid Telegram or Facebook hosts', () => {
    expect(
      createStoreSchema.safeParse({
        ...baseStore,
        telegramUrl: 'https://example.com/khmercoffee',
      }).success
    ).toBe(false);

    expect(
      createStoreSchema.safeParse({
        ...baseStore,
        facebookUrl: 'https://example.com/khmercoffee',
      }).success
    ).toBe(false);
  });

  it('rejects invalid phone numbers', () => {
    const result = createStoreSchema.safeParse({
      ...baseStore,
      phone: 'abc',
    });
    expect(result.success).toBe(false);
  });
});

describe('updateStoreSchema', () => {
  it('does not require slug', () => {
    const result = updateStoreSchema.safeParse({
      name: 'Updated Coffee',
      phone: '012 345 678',
    });
    expect(result.success).toBe(true);
  });
});

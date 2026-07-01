'use strict';
module.exports = {
  up: async (queryInterface) => {
    const now = new Date();
    await queryInterface.bulkInsert('styles', [
      {
        name: 'Modern',
        slug: 'modern',
        description: 'Clean lines, neutral tones, statement furniture.',
        thumbnail_url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400',
        sort_order: 1,
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Scandinavian',
        slug: 'scandinavian',
        description: 'Light woods, soft textiles, calm and functional.',
        thumbnail_url: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=400',
        sort_order: 2,
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Boho',
        slug: 'boho',
        description: 'Layered textures, warm earth tones, eclectic decor.',
        thumbnail_url: 'https://images.unsplash.com/photo-1522444195799-478538b28823?w=400',
        sort_order: 3,
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Minimalist',
        slug: 'minimalist',
        description: 'Negative space, restrained palette, quiet luxury.',
        thumbnail_url: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=400',
        sort_order: 4,
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Industrial',
        slug: 'industrial',
        description: 'Exposed materials, dark metals, raw textures.',
        thumbnail_url: 'https://images.unsplash.com/photo-1505873242700-f289a29e1e0f?w=400',
        sort_order: 5,
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Luxury',
        slug: 'luxury',
        description: 'Rich materials, gold accents, dramatic lighting.',
        thumbnail_url: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=400',
        sort_order: 6,
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Coastal',
        slug: 'coastal',
        description: 'Airy blues and whites, natural light, relaxed feel.',
        thumbnail_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400',
        sort_order: 7,
        created_at: now,
        updated_at: now,
      },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('styles', null, {});
  },
};

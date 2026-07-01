const USE_MOCK_AI = process.env.USE_MOCK_AI !== 'false';

/**
 * Generates a redesigned room image for a given style.
 * Swap the body of the `else` branch for a real call to Replicate/Stability
 * once you're ready to go live — the calling code never needs to change.
 */
async function generateRoomImage({ originalImageUrl, styleName }) {
  if (USE_MOCK_AI) {
    // Mock: just return a relevant stock photo for that style so the UI
    // flow can be built/tested with zero API cost.
    const mockImages = {
      modern: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200',
      scandinavian: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1200',
      boho: 'https://images.unsplash.com/photo-1522444195799-478538b28823?w=1200',
      minimalist: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200',
      industrial: 'https://images.unsplash.com/photo-1505873242700-f289a29e1e0f?w=1200',
      luxury: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200',
      coastal: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
    };
    await new Promise((r) => setTimeout(r, 800)); // simulate latency
    return mockImages[styleName.toLowerCase()] || originalImageUrl;
  }

  // --- REAL IMPLEMENTATION (uncomment + configure when going live) ---
  // const Replicate = require('replicate');
  // const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });
  // const output = await replicate.run('<model-version-id>', {
  //   input: { image: originalImageUrl, style: styleName },
  // });
  // return output[0];

  throw new Error('Real AI image generation is not configured yet.');
}

/**
 * Generates a color palette + shopping suggestions using Claude.
 */
async function generateDesignDetails({ styleName, roomType }) {
  if (USE_MOCK_AI) {
    await new Promise((r) => setTimeout(r, 400));
    return {
      color_palette: [
        { name: 'Warm Clay', hex: '#C76B4A' },
        { name: 'Soft Linen', hex: '#F2EDE4' },
        { name: 'Deep Olive', hex: '#5B5B3F' },
        { name: 'Charcoal', hex: '#26241F' },
      ],
      shopping_suggestions: [
        { category: 'Sofa', description: `A ${styleName.toLowerCase()}-style sofa in a neutral linen weave.` },
        { category: 'Lighting', description: 'A statement floor lamp with a warm-toned shade.' },
        { category: 'Rug', description: 'A textured wool rug to anchor the seating area.' },
        { category: 'Decor', description: 'Ceramic vases and woven baskets for texture.' },
      ],
    };
  }

  // --- REAL IMPLEMENTATION ---
  // const Anthropic = require('@anthropic-ai/sdk');
  // const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  // const message = await client.messages.create({
  //   model: 'claude-sonnet-4-6',
  //   max_tokens: 800,
  //   messages: [{
  //     role: 'user',
  //     content: `Suggest a color palette (4 colors with names + hex codes) and
  //       4 furniture/decor shopping suggestions for a ${roomType || 'room'} in
  //       ${styleName} style. Respond ONLY as JSON: { "color_palette": [...],
  //       "shopping_suggestions": [...] }`,
  //   }],
  // });
  // return JSON.parse(message.content[0].text);

  throw new Error('Real AI text generation is not configured yet.');
}

module.exports = { generateRoomImage, generateDesignDetails };

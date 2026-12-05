// Central, server-side configuration for AI image generation.
// Every value can be overridden with an environment variable, so models,
// qualities and dimensions change without touching the generation code.
const env = process.env;

export const imageConfig = {
  endpoint: env.OPENAI_IMAGE_ENDPOINT || 'https://api.openai.com/v1/images',
  models: {
    flare: env.IMAGE_MODEL_FLARE || 'gpt-image-2.5-flare',
    sunburst: env.IMAGE_MODEL_SUNBURST || 'gpt-image-2.5-sunburst',
  },
  quality: {
    standard: env.IMAGE_QUALITY_STANDARD || 'medium',
    premium: env.IMAGE_QUALITY_PREMIUM || 'high',
  },
  sizes: {
    square: env.IMAGE_SIZE_SQUARE || '1024x1024',
    landscape: env.IMAGE_SIZE_LANDSCAPE || '1536x1024',
    portrait: env.IMAGE_SIZE_PORTRAIT || '1024x1536',
  },
  // Web output: WebP at these widths (full + small) and this quality.
  output: {
    dir: 'public/site/media/ai',
    rawDir: 'image-gen/raw',
    webpQuality: Number(env.IMAGE_WEBP_QUALITY || 80),
    smallWidth: { square: 560, landscape: 768, portrait: 600 },
  },
  timeoutMs: Number(env.IMAGE_TIMEOUT_MS || 240000),
};

// Task traits that justify the premium (Sunburst) model.
export const PREMIUM_TRAITS = new Set([
  'photoreal-people', 'multi-subject', 'product-consistency', 'reference-image',
  'architecture', 'interior', 'complex-lighting', 'detailed-commercial',
]);

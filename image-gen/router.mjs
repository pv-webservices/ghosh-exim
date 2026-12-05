import { imageConfig, PREMIUM_TRAITS } from './config.mjs';

/**
 * Picks model, quality and size for an image task.
 * Flare is the default; Sunburst only when the task genuinely needs it.
 */
export function routeTask(task) {
  const traits = task.traits ?? [];
  const usesReferences = (task.references?.length ?? 0) > 0;
  const premiumModel = task.forceModel === 'sunburst'
    || task.priority === 'hero'
    || usesReferences
    || traits.some(trait => PREMIUM_TRAITS.has(trait));
  const model = task.forceModel === 'flare' ? 'flare' : premiumModel ? 'sunburst' : 'flare';
  const premiumQuality = ['hero', 'key'].includes(task.priority);

  return {
    modelKey: model,
    model: imageConfig.models[model],
    quality: premiumQuality ? imageConfig.quality.premium : imageConfig.quality.standard,
    size: imageConfig.sizes[task.orientation],
    mode: usesReferences ? 'edits' : 'generations',
  };
}

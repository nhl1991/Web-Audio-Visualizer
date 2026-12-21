interface GradientCache {
  gradient: CanvasGradient;
  height: number;
  intensity: number;
}
const gradientCache = new WeakMap<CanvasRenderingContext2D, GradientCache>();

function getGradient(
  ctx: CanvasRenderingContext2D,
  height: number,
  intensity: number,
): CanvasGradient {
  const cached = gradientCache.get(ctx);
  // 그라데이션 객체를 생성했을 당시의 canvas.height 값
  if (cached && cached.height === height && cached.intensity === intensity) {
    return cached.gradient;
  }
  const hue = 240 + intensity * 120;

  const gradient = ctx.createLinearGradient(0, height, 0, 0);

  gradient.addColorStop(0, `hsl(${hue}, 90%, 30%)`);
  gradient.addColorStop(0.5, `hsl(${hue}, 90%, 50%)`);
  gradient.addColorStop(1, `hsl(${hue}, 90%, 75%)`);

  gradientCache.set(ctx, { gradient, height, intensity });

  return gradient;
}

export default getGradient;

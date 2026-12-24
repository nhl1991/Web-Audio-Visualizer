import removeDeadParticles from "./removeDeadParticles";
import type { Particle, VisualizerRenderer } from "../types";
import updateAndDrawParticles from "./updateAndDrawParticles";
import createParticle from "./createParticle";
import type { ParticleConfig } from "./types";
import {
  MAX_PARTICLE_SIZE,
  MAX_RADIAL_PARTICLES,
  MAX_SPEED,
  MIN_SPEED,
  PEAK_INTENSITY,
  SILENCE_THRESHOLD,
} from "./config";
import getBassIntensity from "../../lib/getBassIntensity";

const SPAWN_RATE = 16;
const particleStore = new WeakMap<HTMLCanvasElement, Particle[]>();
const spawnAccumulatorStore = new WeakMap<HTMLCanvasElement, number>();
export const renderRadial: VisualizerRenderer = ({
  ctx,
  canvas,
  data,
  isPlaying,
  frameScale,
}) => {
  let particles = particleStore.get(canvas);
  let accumulator = spawnAccumulatorStore.get(canvas) ?? 0;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const bassIntensity = getBassIntensity(data);

  const radius = 60;

  if (!particles) {
    particles = [];
    particleStore.set(canvas, particles);
  }

  // 파티클 생성 정규화 값에 따라 변화하되, MAX_PARTICLES를 넘기지 않음.

  const scaledIntensity = Math.min(bassIntensity / PEAK_INTENSITY, 1);
  const speed = Math.max(MIN_SPEED, MAX_SPEED * scaledIntensity);
  const size = MAX_PARTICLE_SIZE * scaledIntensity;
  const hue = 240 + scaledIntensity * 120;
  const color = `hsl(${hue}, 90%, 60%)`;
  /** 분리 */

  if (isPlaying && bassIntensity >= SILENCE_THRESHOLD) {
    accumulator += SPAWN_RATE * scaledIntensity * frameScale;
    const remainingCapacity = Math.max(
      0,
      MAX_RADIAL_PARTICLES - particles.length,
    );
    const spawnCount = Math.floor(accumulator);
    const actualSpawnCount = Math.min(spawnCount, remainingCapacity);
    if (actualSpawnCount > 0) {
      const angleStep = (Math.PI * 2) / actualSpawnCount;
      const config: ParticleConfig = {
        centerX,
        centerY,
        radius,
        speed,
        size,
        color,
      };
      for (let i = 0; i < actualSpawnCount; i++) {
        const angle = angleStep * i;

        particles.push(createParticle(angle, config));
      }
    }
    accumulator -= spawnCount;
    spawnAccumulatorStore.set(canvas, accumulator);
  }

  updateAndDrawParticles(particles, ctx, frameScale);
  removeDeadParticles(particles, canvas.width, canvas.height);
};

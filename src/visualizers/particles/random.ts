import type { Particle, VisualizerRenderer } from "../types";
import {
  BASS_BIN_COUNT,
  MAX_PARTICLE_SIZE,
  MAX_RANDOM_PARTICLES,
  MAX_SPEED,
  MIN_SPEED,
  PEAK_INTENSITY,
  SILENCE_THRESHOLD,
} from "./config";
import createParticle from "./createParticle";
import removeDeadParticles from "./removeDeadParticles";
import type { ParticleConfig } from "./types";
import updateAndDrawParticles from "./updateAndDrawParticles";

const SPAWN_RATE = 5;
const particleStore = new WeakMap<HTMLCanvasElement, Particle[]>();
const spawnAccumulatorStore = new WeakMap<HTMLCanvasElement, number>();
export const renderRandom: VisualizerRenderer = ({
  ctx,
  canvas,
  data,
  frameScale,
  isPlaying,
}) => {
  let accumulator = spawnAccumulatorStore.get(canvas) ?? 0;
  let particles = particleStore.get(canvas);

  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const bassData = data.slice(0, BASS_BIN_COUNT);
  const bassSum = bassData.reduce((sum, value) => sum + value, 0);
  const bassAverage = bassSum / bassData.length;
  const bassIntensity = bassAverage / 255;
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
  if (isPlaying && bassIntensity >= SILENCE_THRESHOLD) {
    accumulator += SPAWN_RATE * scaledIntensity * frameScale;
    const spawnCount = Math.floor(accumulator);
    const remainingCapacity = Math.max(
      0,
      MAX_RANDOM_PARTICLES - particles.length,
    );
    const actualSpawnCount = Math.min(spawnCount, remainingCapacity);
    const config: ParticleConfig = {
        centerX,
        centerY,
        radius,
        speed,
        size,
        color,
      };
    for (let i = 0; i < actualSpawnCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      
      particles.push(createParticle(angle, config));
    }
    accumulator -= spawnCount;
    spawnAccumulatorStore.set(canvas, accumulator);
  }

  updateAndDrawParticles(particles, ctx, frameScale);

  removeDeadParticles(particles, canvas.width, canvas.height);
};

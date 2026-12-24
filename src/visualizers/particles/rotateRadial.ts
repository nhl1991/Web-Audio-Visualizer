/**
 * 추후 개선 후 추가.
 */
import removeDeadParticles from "./removeDeadParticles";
import type { Particle, VisualizerRenderer } from "../types";
import updateAndDrawParticles from "./updateAndDrawParticles";
import createParticle from "./createParticle";
import type { ParticleConfig } from "./types";
import {
  BASS_BIN_COUNT,
  MAX_PARTICLE_SIZE,
  MAX_PARTICLES,
  MAX_SPEED,
  MIN_SPEED,
  PEAK_INTENSITY,
  SILENCE_THRESHOLD,
} from "./config";

const particleStore = new WeakMap<HTMLCanvasElement, Particle[]>();
const rotationStore = new WeakMap<HTMLCanvasElement, number>();
const ANGULAR_VELOCITY = 0.05;

export const renderRotateRadial: VisualizerRenderer = ({ ctx, canvas, frameScale, data }) => {
  let particles = particleStore.get(canvas);
  let rotation = rotationStore.get(canvas);
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const bassData = data.slice(0, BASS_BIN_COUNT);
  const bassSum = bassData.reduce((sum, value) => sum + value, 0);
  const bassAverage = bassSum / bassData.length;
  const bassIntensity = bassAverage / 255;
  const spawnCount = Math.ceil(bassIntensity * 30);
  const radius = 60;
  if (!rotation) rotation = 0;
  if (!particles) {
    particles = [];
    particleStore.set(canvas, particles);
  }

  // 파티클 생성 정규화 값에 따라 변화하되, MAX_PARTICLES를 넘기지 않음.
  if (particles.length < MAX_PARTICLES && bassIntensity >= SILENCE_THRESHOLD) {
    const scaledIntensity = Math.min(bassIntensity / PEAK_INTENSITY, 1);
    const speed = Math.max(MIN_SPEED, MAX_SPEED * scaledIntensity);
    const remainingCapacity = MAX_PARTICLES - particles.length;
    const actualSpawnCount = Math.min(spawnCount, remainingCapacity) * 5;
    const angleStep = (Math.PI * 2) / actualSpawnCount;
    const size = MAX_PARTICLE_SIZE * scaledIntensity;
    const hue = 240 + scaledIntensity * 120;
    const color = `hsl(${hue}, 90%, 60%)`;

    const config: ParticleConfig = {
      centerX,
      centerY,
      radius,
      speed,
      size,
      color,
    };
    /** 분리 */
    for (let i = 0; i < actualSpawnCount; i++) {
      const angle = angleStep * i + rotation;

      particles.push(createParticle(angle, config));
      rotationStore.set(canvas, angle + ANGULAR_VELOCITY);
    }
  }
  updateAndDrawParticles(particles, ctx, frameScale);
  removeDeadParticles(particles, canvas.width, canvas.height);
};

import createParticle from "./particles/createParticle";
import shouldRemoveParticle from "./particles/shouldRemoveParticle";
import type { ParticleConfig } from "./particles/types";
import updateAndDrawParticles from "./particles/updateAndDrawParticles";
import type { Particle, VisualizerRenderer } from "./types";

const particleStore = new WeakMap<HTMLCanvasElement, Particle[]>();

const BASS_BIN_COUNT = 64;
const MIN_SPEED = 1;
const MAX_SPEED = 4;
const MAX_PARTICLE_SIZE = 10;
const MAX_PARTICLES = 100;
const PEAK_INTENSITY = 0.7;
const SILENCE_THRESHOLD = 0.1; // 거의 무음
export const renderParticle: VisualizerRenderer = ({ ctx, canvas, data }) => {
  let particles = particleStore.get(canvas);

  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const bassData = data.slice(0, BASS_BIN_COUNT);
  const bassSum = bassData.reduce((sum, value) => sum + value, 0);
  const bassAverage = bassSum / bassData.length;
  const bassIntensity = bassAverage / 255;
  const spawnCount = Math.ceil(bassIntensity * 30);
  const radius = 60;

  if (!particles) {
    particles = [];
    particleStore.set(canvas, particles);
  }

  // 파티클 생성 정규화 값에 따라 변화하되, MAX_PARTICLES를 넘기지 않음.
  if (particles.length < MAX_PARTICLES && bassIntensity >= SILENCE_THRESHOLD) {
    const scaledIntensity = Math.min(bassIntensity / PEAK_INTENSITY, 1);
    const speed = Math.max(MIN_SPEED, MAX_SPEED * scaledIntensity);
    const remainingCapacity = MAX_PARTICLES - particles.length;
    const actualSpawnCount = Math.min(spawnCount, remainingCapacity);
    const size = MAX_PARTICLE_SIZE * scaledIntensity;
    const hue = 240 + scaledIntensity * 120;
    const color = `hsl(${hue}, 90%, 60%)`;

    for (let i = 0; i < actualSpawnCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const config: ParticleConfig = {
        centerX,
        centerY,
        radius,
        speed,
        size,
        color,
      };
      particles.push(createParticle(angle, config));
    }
  }
  updateAndDrawParticles(particles, ctx);

  shouldRemoveParticle(particles, canvas.width, canvas.height);
};

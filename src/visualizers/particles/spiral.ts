import removeDeadParticles from "./removeDeadParticles";
import type { Particle, VisualizerRenderer } from "../types";
import updateAndDrawParticles from "./updateAndDrawParticles";
import createParticle from "./createParticle";
import type { ParticleConfig } from "./types";
import getSteppedIntensity from "../../lib/getSteppedIntensity";
import getBassIntensity from "../../lib/getBassIntensity";
import { MAX_SPIRAL_PARTICLES } from "./config";

const particleStore = new WeakMap<HTMLCanvasElement, Particle[]>();
const rotationStore = new WeakMap<HTMLCanvasElement, number>();
const spawnAccumulatorStore = new WeakMap<HTMLCanvasElement, number>();

const ANGULAR_VELOCITY = 0.1;
const SPAWN_RATE = 1; // 60 FPS 기준 프레임당 생성량

export const renderSpiral: VisualizerRenderer = ({
  ctx,
  canvas,
  data,
  frameScale,
  isPlaying,
}) => {
  let accumulator = spawnAccumulatorStore.get(canvas) ?? 0;
  let particles = particleStore.get(canvas);
  let rotation = rotationStore.get(canvas) ?? 0;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  if (!particles) {
    particles = [];
    particleStore.set(canvas, particles);
  }
  const bassIntensity = getBassIntensity(data);
  const scaledIntensity = getSteppedIntensity(bassIntensity);
  const speed = 2;
  const size = 8;
  const radius = 30;
  const hue = 240 + scaledIntensity * 120 * 1.5;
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
  if (isPlaying) {
    accumulator += SPAWN_RATE * frameScale;
    const spawnCount = Math.floor(accumulator);
    const remainingCapacity = Math.max(0, MAX_SPIRAL_PARTICLES - particles.length);
    const actualSpawnCount = Math.min(spawnCount, remainingCapacity);
    for (let i = 0; i < actualSpawnCount; i++) {
      particles.push(createParticle(rotation, config));

      rotation = (rotation + ANGULAR_VELOCITY) % (Math.PI * 2);
    }

    rotationStore.set(canvas, rotation);

    accumulator -= spawnCount;
    spawnAccumulatorStore.set(canvas, accumulator);
  }

  updateAndDrawParticles(particles, ctx, frameScale);
  removeDeadParticles(particles, canvas.width, canvas.height);
};

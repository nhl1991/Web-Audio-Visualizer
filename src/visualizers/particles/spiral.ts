import shouldRemoveParticle from "./shouldRemoveParticle";
import type { Particle, VisualizerRenderer } from "../types";
import updateAndDrawParticles from "./updateAndDrawParticles";
import createParticle from "./createParticle";
import type { ParticleConfig } from "./types";
import getSteppedIntensity from "../../lib/getSteppedIntensity";
import getBassIntensity from "../../lib/getBassIntensity";

const particleStore = new WeakMap<HTMLCanvasElement, Particle[]>();
const rotationStore = new WeakMap<HTMLCanvasElement, number>();


export const renderSpiral: VisualizerRenderer = ({
  ctx,
  canvas,
  data,
  isPlaying,
}) => {
  if (!isPlaying) return;

  let particles = particleStore.get(canvas);
  let rotation = rotationStore.get(canvas);
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  if (!rotation) rotation = 0;
  if (!particles) {
    particles = [];
    particleStore.set(canvas, particles);
  }
  const bassIntensity = getBassIntensity(data);
  const scaledIntensity = getSteppedIntensity(bassIntensity);
  const ANGULAR_VELOCITY = 0.1;
  const speed = 2;
  const size = 8;
  const radius = 30;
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
  particles.push(createParticle(rotation, config));

  rotationStore.set(canvas, (rotation + ANGULAR_VELOCITY) % (Math.PI * 2));

  updateAndDrawParticles(particles, ctx);
  shouldRemoveParticle(particles, canvas.width, canvas.height);
};

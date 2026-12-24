import type { Particle } from "../types";
import { LIFE_DECAY } from "./config";

export default function updateAndDrawParticles(
  particles: Particle[],
  ctx: CanvasRenderingContext2D,
  frameScale: number,
) {
  particles.forEach((particle) => {
    // TODO 4. 파티클 좌표 갱신
    particle.x += particle.vx * frameScale;
    particle.y += particle.vy * frameScale;
    particle.life = particle.life - LIFE_DECAY * frameScale;

    // TODO 5. arc()를 이용해 원 그리기
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.globalAlpha = Math.max(particle.life, 0);

    ctx.fillStyle = particle.color;
    ctx.fill();
  });
}

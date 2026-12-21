import type { Particle } from "../types";
const LIFE_DECAY = 0.001;

export default function updateAndDrawParticles(
  particles: Particle[],
  ctx: CanvasRenderingContext2D,
) {
  particles.forEach((particle) => {
    // TODO 4. 파티클 좌표 갱신
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.life = particle.life - LIFE_DECAY;

    // TODO 5. arc()를 이용해 원 그리기
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.globalAlpha = Math.max(particle.life, 0);

    ctx.fillStyle = particle.color;
    ctx.fill();
  });
}

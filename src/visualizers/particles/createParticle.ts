import type { Particle } from "../types";
import type { ParticleConfig } from "./types";

export default function createParticle(angle: number, config: ParticleConfig): Particle {
  const sin = Math.sin(angle);
  const cos = Math.cos(angle);

  const startX = config.centerX + config.radius * cos;
  const startY = config.centerY + config.radius * sin;
  // 좌표 및 속도 계산
  // Particle 객체 반환

  return {
        x: startX,
        y: startY,
        vx: cos * config.speed,
        vy: sin * config.speed,
        size: config.size,
        life: 1,
        color: config.color,
      }
}

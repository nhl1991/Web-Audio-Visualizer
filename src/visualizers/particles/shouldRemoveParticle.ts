import type { Particle } from "../types";

export default function shouldRemoveParticle(
  particles: Particle[],
  width: number,    //Canvas.width
  height: number,   //Canvas.height
) {
  for (let i = particles.length - 1; i >= 0; i--) {
    /**
     * splice 사용 시 인덱스 밀림으로 검사 누락 방지 차원에서 역순으로 검색.
     */
    const particle = particles[i];
    if (
      particle.x < -particle.size ||
      particle.x > width + particle.size ||
      particle.y < -particle.size ||
      particle.y > height + particle.size ||
      particle.life <= 0
    )
      particles.splice(i, 1);
  }
}

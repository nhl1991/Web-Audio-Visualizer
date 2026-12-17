import type { VisualizerRenderer } from "./types";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  color: string;
}

const particleStore = new WeakMap<HTMLCanvasElement, Particle[]>();

const BASS_BIN_COUNT = 64;
const MIN_SPEED = 1;
const MAX_SPEED = 4;
const MAX_PARTICLE_SIZE = 10;
const MAX_PARTICLES = 100;
const PEAK_INTENSITY = 0.7;
const SILENCE_THRESHOLD = 0.1; // 거의 무음
const LIFE_DECAY = 0.001;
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

    for (let i = 0; i < actualSpawnCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const sin = Math.sin(angle);
      const cos = Math.cos(angle);

      const size = MAX_PARTICLE_SIZE * scaledIntensity;
      const startX = centerX + radius * cos;
      const startY = centerY + radius * sin;
      const hue = 240 + scaledIntensity * 120;
      const color = `hsl(${hue}, 90%, 60%)`;

      particles.push({
        x: startX,
        y: startY,
        vx: cos * speed,
        vy: sin * speed,
        size: size,
        life: 1,
        color: color,
      });
    }
  }
  // TODO 3. 배열 순회

  particles.forEach((particle) => {
    // TODO 4. 파티클 좌표 갱신
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.life = particle.life - LIFE_DECAY;

    // TODO 5. arc()를 이용해 원 그리기
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.globalAlpha = Math.max(particle.life,0);
    ctx.fillStyle = particle.color;
    ctx.fill();
  });
  for (let i = particles.length - 1; i >= 0; i--) {
    /**
     * splice 사용 시 인덱스 밀림으로 검사 누락 방지 차원에서 역순으로 검색.
     */
    const particle = particles[i];
    if (
      particle.x < -particle.size ||
      particle.x > canvas.width + particle.size ||
      particle.y < -particle.size ||
      particle.y > canvas.height + particle.size ||
      particle.life === 0
    )
      particles.splice(i, 1);
  }
};

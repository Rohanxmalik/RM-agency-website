import { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  // Velocity for drifting movement
  vx: number;
  vy: number;
  // Base speed multiplier (each node drifts at its own pace)
  speed: number;
  // Organic motion offsets
  phaseX: number;
  phaseY: number;
  freqX: number;
  freqY: number;
  radius: number;
  alpha: number;
  colorIndex: number;
  // Pulse phase for "alive" effect
  pulsePhase: number;
  pulseSpeed: number;
}

const COLORS = [
  { r: 99, g: 102, b: 241 },   // Indigo
  { r: 139, g: 92, b: 246 },   // Violet
  { r: 129, g: 140, b: 248 },  // Light indigo
  { r: 34, g: 211, b: 238 },   // Cyan
];

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const nodesRef = useRef<Node[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const initNodes = () => {
      const nodes: Node[] = [];
      // Scale node count by viewport area for consistent density
      const area = width * height;
      const count = Math.min(Math.floor(area / 8000), 180);

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.15 + Math.random() * 0.35;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          speed,
          phaseX: Math.random() * Math.PI * 2,
          phaseY: Math.random() * Math.PI * 2,
          freqX: 0.2 + Math.random() * 0.4,
          freqY: 0.2 + Math.random() * 0.4,
          radius: 1.2 + Math.random() * 2,
          alpha: 0.3 + Math.random() * 0.5,
          colorIndex: Math.floor(Math.random() * COLORS.length),
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.5 + Math.random() * 1.5,
        });
      }

      nodesRef.current = nodes;
    };

    initNodes();

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const handleMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const CONNECTION_DIST = 160;
    const MOUSE_RADIUS = 200;

    const animate = () => {
      if (!ctx) return;

      timeRef.current += 0.008;
      const t = timeRef.current;

      // Clear
      ctx.fillStyle = '#050510';
      ctx.fillRect(0, 0, width, height);

      // Subtle background gradient that follows time for a living feel
      const bgCx = width * (0.4 + Math.sin(t * 0.15) * 0.15);
      const bgCy = height * (0.4 + Math.cos(t * 0.12) * 0.15);
      const bgGrad = ctx.createRadialGradient(bgCx, bgCy, 0, bgCx, bgCy, width * 0.55);
      bgGrad.addColorStop(0, 'rgba(99, 102, 241, 0.025)');
      bgGrad.addColorStop(0.5, 'rgba(139, 92, 246, 0.01)');
      bgGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      const nodes = nodesRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Update node positions — organic drifting
      for (const node of nodes) {
        // Organic sine-wave wandering layered on top of linear drift
        const waveX = Math.sin(t * node.freqX + node.phaseX) * 0.3;
        const waveY = Math.cos(t * node.freqY + node.phaseY) * 0.3;

        node.x += node.vx + waveX;
        node.y += node.vy + waveY;

        // Mouse repulsion — nodes gently push away
        const dmx = node.x - mx;
        const dmy = node.y - my;
        const mouseDist = Math.sqrt(dmx * dmx + dmy * dmy);
        if (mouseDist < MOUSE_RADIUS && mouseDist > 0) {
          const force = (1 - mouseDist / MOUSE_RADIUS) * 1.5;
          node.x += (dmx / mouseDist) * force;
          node.y += (dmy / mouseDist) * force;
        }

        // Wrap around edges with padding so nodes don't pop
        const pad = 60;
        if (node.x < -pad) node.x = width + pad;
        if (node.x > width + pad) node.x = -pad;
        if (node.y < -pad) node.y = height + pad;
        if (node.y > height + pad) node.y = -pad;

        // Slowly rotate drift direction for organic paths
        const turnRate = 0.002;
        const angle = Math.atan2(node.vy, node.vx) + (Math.sin(t * 0.3 + node.phaseX) * turnRate);
        node.vx = Math.cos(angle) * node.speed;
        node.vy = Math.sin(angle) * node.speed;
      }

      // Draw connections (neural network web)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DIST) {
            const strength = 1 - dist / CONNECTION_DIST;
            // Pulse the connection alpha for a "data flowing" effect
            const pulse = 0.7 + 0.3 * Math.sin(t * 2 + i * 0.1 + j * 0.07);
            const alpha = strength * 0.12 * pulse;

            // Blend colors of connected nodes
            const ca = COLORS[a.colorIndex];
            const cb = COLORS[b.colorIndex];
            const r = Math.round((ca.r + cb.r) / 2);
            const g = Math.round((ca.g + cb.g) / 2);
            const bl = Math.round((ca.b + cb.b) / 2);

            ctx.strokeStyle = `rgba(${r}, ${g}, ${bl}, ${alpha})`;
            ctx.lineWidth = strength * 1.2;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw mouse connection web — connect nearby nodes to cursor
      if (mx > 0 && my > 0) {
        for (const node of nodes) {
          const dx = node.x - mx;
          const dy = node.y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MOUSE_RADIUS) {
            const strength = 1 - dist / MOUSE_RADIUS;
            const alpha = strength * 0.2;
            ctx.strokeStyle = `rgba(129, 140, 248, ${alpha})`;
            ctx.lineWidth = strength * 1.5;
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(node.x, node.y);
            ctx.stroke();
          }
        }

        // Mouse cursor glow
        const cursorGlow = ctx.createRadialGradient(mx, my, 0, mx, my, 80);
        cursorGlow.addColorStop(0, 'rgba(99, 102, 241, 0.06)');
        cursorGlow.addColorStop(0.5, 'rgba(139, 92, 246, 0.02)');
        cursorGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = cursorGlow;
        ctx.beginPath();
        ctx.arc(mx, my, 80, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw nodes
      for (const node of nodes) {
        const c = COLORS[node.colorIndex];
        const pulse = 0.7 + 0.3 * Math.sin(t * node.pulseSpeed + node.pulsePhase);
        const alpha = node.alpha * pulse;
        const r = node.radius * (0.9 + pulse * 0.1);

        // Outer glow
        const glow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, r * 5);
        glow.addColorStop(0, `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha * 0.5})`);
        glow.addColorStop(0.3, `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha * 0.1})`);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r * 5, 0, Math.PI * 2);
        ctx.fill();

        // Bright core
        ctx.fillStyle = `rgba(${Math.min(c.r + 60, 255)}, ${Math.min(c.g + 60, 255)}, ${Math.min(c.b + 60, 255)}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

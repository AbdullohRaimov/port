import React, { useEffect, useRef } from 'react';

export const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const resize = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);

    const mouse = { x: w / 2, y: h / 2, targetX: w / 2, targetY: h / 2 };
    const onMouse = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', onMouse);

    const COLORS = ['#39ff14', '#00f2fe', '#4facfe', '#10b981', '#a78bfa', '#f472b6', '#fbbf24'];

    // Interactive 3D Geometric Nodes Floating in Space
    class Node3D {
      x: number; y: number; z: number;
      vx: number; vy: number; vz: number;
      baseR: number; color: string; pulseSpeed: number; pulseOffset: number;
      constructor() {
        this.x = (Math.random() - 0.5) * w * 1.5;
        this.y = (Math.random() - 0.5) * h * 1.5;
        this.z = Math.random() * 800 + 100;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.vz = (Math.random() - 0.5) * 0.5;
        this.baseR = Math.random() * 3 + 1.2;
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.pulseSpeed = Math.random() * 0.03 + 0.01;
        this.pulseOffset = Math.random() * Math.PI * 2;
      }
      update(t: number) {
        this.x += this.vx; this.y += this.vy; this.z += this.vz;
        if (Math.abs(this.x) > w) this.vx *= -1;
        if (Math.abs(this.y) > h) this.vy *= -1;
        if (this.z < 50 || this.z > 1000) this.vz *= -1;
      }
      project(t: number) {
        const fov = 400;
        const scale = fov / (fov + this.z);
        const px = this.x * scale + w / 2;
        const py = this.y * scale + h / 2;
        const pr = this.baseR * scale * (1 + 0.3 * Math.sin(t * this.pulseSpeed + this.pulseOffset));
        const alpha = Math.min(1, Math.max(0.1, scale * 1.2));
        return { px, py, pr, scale, alpha };
      }
    }

    // Dynamic Electric Energy Rays around mouse cursor
    class CosmicRay {
      angle: number; speed: number; len: number; color: string; alpha: number;
      constructor() {
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 4 + 2;
        this.len = Math.random() * 120 + 40;
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.alpha = Math.random() * 0.7 + 0.3;
      }
      draw(c: CanvasRenderingContext2D, mx: number, my: number) {
        const ex = mx + Math.cos(this.angle) * this.len;
        const ey = my + Math.sin(this.angle) * this.len;
        c.save(); c.globalAlpha = this.alpha * 0.3;
        const g = c.createLinearGradient(mx, my, ex, ey);
        g.addColorStop(0, '#39ff14'); g.addColorStop(1, 'transparent');
        c.strokeStyle = g; c.lineWidth = 1;
        c.beginPath(); c.moveTo(mx, my); c.lineTo(ex, ey); c.stroke();
        c.restore();
      }
    }

    const nodeCount = Math.min(110, Math.floor((w * h) / 10000));
    const nodes: Node3D[] = Array.from({ length: nodeCount }, () => new Node3D());
    const rays: CosmicRay[] = Array.from({ length: 12 }, () => new CosmicRay());

    const render = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      // Smooth lerp mouse movement
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Project & update nodes
      const projected = nodes.map(n => {
        n.update(t);
        return { node: n, ...n.project(t) };
      });

      // Draw constellation connections between close 3D nodes
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];
          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.save();
            const alpha = (1 - dist / 130) * 0.15 * Math.min(p1.alpha, p2.alpha);
            ctx.globalAlpha = alpha;
            const grad = ctx.createLinearGradient(p1.px, p1.py, p2.px, p2.py);
            grad.addColorStop(0, p1.node.color);
            grad.addColorStop(1, p2.node.color);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.8 * Math.min(p1.scale, p2.scale);
            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Draw connections to mouse cursor with magnetic tension
      projected.forEach(p => {
        const dx = mouse.x - p.px;
        const dy = mouse.y - p.py;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 220) {
          ctx.save();
          const alpha = (1 - dist / 220) * 0.35 * p.alpha;
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = '#39ff14';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
          ctx.restore();
        }
      });

      // Render 3D glowing nodes
      projected.forEach(p => {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.pr, 0, Math.PI * 2);
        ctx.fillStyle = p.node.color;
        ctx.shadowBlur = 20 * p.scale;
        ctx.shadowColor = p.node.color;
        ctx.fill();
        ctx.restore();
      });

      // Render cosmic energy aura around mouse
      ctx.save();
      ctx.globalAlpha = 0.15;
      const mouseGlow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 250);
      mouseGlow.addColorStop(0, 'rgba(57,255,20,0.4)');
      mouseGlow.addColorStop(0.5, 'rgba(0,242,254,0.15)');
      mouseGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = mouseGlow;
      ctx.beginPath(); ctx.arc(mouse.x, mouse.y, 250, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Render rays around mouse
      rays.forEach(r => r.draw(ctx, mouse.x, mouse.y));

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="block w-full h-full" />
      {/* Ultra Vibrant Aurora Mesh Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[65vw] h-[65vw] bg-gradient-to-tr from-emerald-500/10 via-teal-400/5 to-cyan-500/10 rounded-full blur-[220px] animate-aurora-1 pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[60vw] h-[60vw] bg-gradient-to-tr from-cyan-500/10 via-blue-500/5 to-purple-500/10 rounded-full blur-[240px] animate-aurora-2 pointer-events-none" />
      <div className="absolute top-[40%] right-[10%] w-[40vw] h-[40vw] bg-emerald-400/5 rounded-full blur-[180px] animate-aurora-3 pointer-events-none" />
      <div className="absolute top-[65%] left-[5%] w-[35vw] h-[35vw] bg-indigo-500/5 rounded-full blur-[160px] animate-aurora-2 pointer-events-none" />
      {/* High-tech Cyber Grid Lines Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#39ff14_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03] pointer-events-none" />
    </div>
  );
};

"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export default function BackgroundEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current as HTMLCanvasElement | null;
    if (!canvas) return; // ✅ Ensure canvas is not null

    const ctx = canvas.getContext("2d") as CanvasRenderingContext2D | null;
    if (!ctx) return; // ✅ Ensure context is not null

    let animationFrameId: number;
    let particles: Particle[] = [];

    const resizeCanvas = () => {
      if (!canvas) return; // ✅ Double-check
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas!.width; // ✅ Non-null assertion (!)
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.color =
          theme === "dark"
            ? "rgba(255, 255, 255, 0.1)"
            : "rgba(0, 0, 0, 0.05)";
      }

      update() {
        this.x = (this.x + this.speedX + canvas!.width) % canvas!.width;
        this.y = (this.y + this.speedY + canvas!.height) % canvas!.height;
      }

      draw() {
        ctx!.fillStyle = this.color; // ✅ Non-null assertion
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    const initParticles = () => {
      particles = Array.from(
        { length: Math.min(window.innerWidth * 0.1, 100) },
        () => new Particle()
      );
    };

    const connectParticles = () => {
      if (!ctx) return;
      const maxDistance = 150;
      particles.forEach((p1, i) => {
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = 1 - distance / maxDistance;
            ctx!.strokeStyle =
              theme === "dark"
                ? `rgba(255, 255, 255, ${opacity * 0.1})`
                : `rgba(0, 0, 0, ${opacity * 0.05})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(p1.x, p1.y);
            ctx!.lineTo(p2.x, p2.y);
            ctx!.stroke();
          }
        }
      });
    };

    const animate = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      connectParticles();
      animationFrameId = requestAnimationFrame(animate);
    };

    const observer = new MutationObserver(() => initParticles());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10"
    />
  );
}

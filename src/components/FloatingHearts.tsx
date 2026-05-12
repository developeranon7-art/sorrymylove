"use client";

import { useEffect, useRef } from "react";

interface Heart {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  hue: number;
}

export default function FloatingHearts() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let hearts: Heart[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createHeart = (): Heart => ({
      x: Math.random() * canvas.width,
      y: canvas.height + 50,
      size: 8 + Math.random() * 20,
      speedX: (Math.random() - 0.5) * 1.5,
      speedY: -(2 + Math.random() * 3),
      rotation: 0,
      rotationSpeed: (Math.random() - 0.5) * 0.03,
      opacity: 0.3 + Math.random() * 0.5,
      hue: 340 + Math.random() * 20,
    });

    const drawHeart = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      opacity: number,
      hue: number,
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = `hsla(${hue}, 80%, 65%, 0.6)`;
      ctx.beginPath();
      ctx.moveTo(0, size * 0.3);
      ctx.bezierCurveTo(
        -size * 0.5,
        -size * 0.3,
        -size,
        size * 0.1,
        0,
        size * 0.8,
      );
      ctx.bezierCurveTo(
        size,
        size * 0.1,
        size * 0.5,
        -size * 0.3,
        0,
        size * 0.3,
      );
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (hearts.length < 25 && Math.random() < 0.05) {
        hearts.push(createHeart());
      }

      hearts = hearts.filter((h) => {
        h.x += h.speedX;
        h.y += h.speedY;
        h.rotation += h.rotationSpeed;
        return h.y > -100;
      });

      hearts.forEach((h) => {
        drawHeart(ctx, h.x, h.y, h.size, h.rotation, h.opacity, h.hue);
      });

      animationId = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}

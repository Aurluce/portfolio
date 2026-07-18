'use client';

import { useEffect, useRef } from 'react';

export const AnimatedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      drawGrid();
    };

    const drawGrid = () => {
      ctx.clearRect(0, 0, width, height);
      
      const spacing = 50;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;

      for (let x = 0; x <= width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y <= height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let time = 0;
    const animate = () => {
      time += 0.005;
      drawGrid();
      
      const points = [
        { x: width * 0.2, y: height * 0.3 },
        { x: width * 0.8, y: height * 0.7 },
        { x: width * 0.5, y: height * 0.5 },
      ];

      points.forEach((point, i) => {
        const glow = ctx.createRadialGradient(
          point.x + Math.sin(time + i) * 50,
          point.y + Math.cos(time + i * 2) * 50,
          0,
          point.x + Math.sin(time + i) * 50,
          point.y + Math.cos(time + i * 2) * 50,
          200
        );
        glow.addColorStop(0, 'rgba(59, 130, 246, 0.05)');
        glow.addColorStop(1, 'rgba(59, 130, 246, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
      style={{ pointerEvents: 'none' }}
    />
  );
};
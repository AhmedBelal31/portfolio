import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface HeroBackgroundProps {
  hoveredPhone: string | null;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  baseAlpha: number;
}

export default function HeroBackground({ hoveredPhone }: HeroBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const [scrollY, setScrollY] = useState(0);

  // Mouse coordinates
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const isHoveredRef = useRef(false);

  useEffect(() => {
    // Scroll listener for parallax
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Mouse listeners
    const handleMouseMove = (e: MouseEvent) => {
      if (reducedMotion || matchMedia('(pointer:coarse)').matches) return;
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseRef.current.targetX = e.clientX - rect.left;
      mouseRef.current.targetY = e.clientY - rect.top;
      isHoveredRef.current = true;
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const isMobile = matchMedia('(max-width: 768px)').matches;
    const isTablet = matchMedia('(max-width: 1024px)').matches;

    // Adjust settings based on responsive modes
    const particleCount = isMobile ? 15 : isTablet ? 30 : 60;
    const connectionDistance = isMobile ? 0 : 90; // Disable lines on mobile for speed
    const baseSpeed = reducedMotion ? 0 : 0.35;

    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * baseSpeed,
        vy: (Math.random() - 0.5) * baseSpeed,
        size: Math.random() * 2 + 0.8,
        baseAlpha: Math.random() * 0.35 + 0.15,
        alpha: 0,
      });
    }

    // Set initial mouse position in center
    mouseRef.current.x = width / 2;
    mouseRef.current.y = height / 2;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      // Clear with dark base color
      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, width, height);

      // 1. Draw Subtle Grid (Layer 2)
      ctx.strokeStyle = 'rgba(0, 218, 239, 0.02)';
      ctx.lineWidth = 1;
      const gridSize = 100;
      // Scroll parallax shifts the grid vertically
      const gridOffsetY = (scrollY * 0.12) % gridSize;

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = gridOffsetY; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Mouse spotlight lighting (Layer 6)
      if (isHoveredRef.current && !reducedMotion) {
        // Interpolate mouse with lag/spring effect
        const dx = mouseRef.current.targetX - mouseRef.current.x;
        const dy = mouseRef.current.targetY - mouseRef.current.y;
        
        // When a phone is hovered, shift mouse reactive light subtly toward it
        let targetXOffset = 0;
        let targetYOffset = 0;
        if (hoveredPhone === 'achievers') {
          targetXOffset = -120;
          targetYOffset = 60;
        } else if (hoveredPhone === 'cic') {
          targetXOffset = 0;
          targetYOffset = -40;
        } else if (hoveredPhone === 'cadeau') {
          targetXOffset = 120;
          targetYOffset = 80;
        }

        mouseRef.current.x += (dx + targetXOffset) * 0.08;
        mouseRef.current.y += (dy + targetYOffset) * 0.08;

        const gradient = ctx.createRadialGradient(
          mouseRef.current.x,
          mouseRef.current.y,
          0,
          mouseRef.current.x,
          mouseRef.current.y,
          240
        );
        gradient.addColorStop(0, 'rgba(0, 218, 239, 0.04)');
        gradient.addColorStop(0.5, 'rgba(0, 218, 239, 0.015)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(mouseRef.current.x, mouseRef.current.y, 240, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Draw & update particles & connections (Layer 3 & 4)
      ctx.fillStyle = 'rgba(0, 218, 239, 0.5)';
      const scrollParallaxY = scrollY * 0.08;

      particles.forEach((p, index) => {
        // Drift / move particles
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          // Boundary wraps
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        // Apply scroll parallax offset to render coordinates
        const renderY = (p.y - scrollParallaxY + height) % height;

        // Pulse alpha gently
        p.alpha += (Math.random() - 0.5) * 0.02;
        p.alpha = Math.max(0.1, Math.min(p.alpha, p.baseAlpha));

        ctx.beginPath();
        ctx.arc(p.x, renderY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 218, 239, ${p.alpha})`;
        ctx.fill();

        // Connect points
        if (connectionDistance > 0) {
          for (let j = index + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const renderY2 = (p2.y - scrollParallaxY + height) % height;
            const dist = Math.hypot(p.x - p2.x, renderY - renderY2);

            if (dist < connectionDistance) {
              const alpha = (1 - dist / connectionDistance) * 0.07;
              ctx.strokeStyle = `rgba(0, 218, 239, ${alpha})`;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(p.x, renderY);
              ctx.lineTo(p2.x, renderY2);
              ctx.stroke();
            }
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [scrollY, reducedMotion, hoveredPhone]);

  // Interpolate glows with scroll out of view (contract/fade)
  const fadeOutOnScroll = Math.max(0, 1 - scrollY / 500);

  return (
    <div ref={containerRef} className="hero-bg-container">
      {/* Canvas Mesh & Particle environment */}
      <canvas ref={canvasRef} className="hero-bg-canvas" />

      {/* Futuristic Edge Tech Details (Layer 7) */}
      <div className="hero-tech-details" style={{ opacity: fadeOutOnScroll }}>
        <div className="tech-coord-left">[ 30.0444° N, 31.2357° E ]</div>
        <div className="tech-sys-name">FLUTTER // MOBILE // EXPERIENCE</div>
        <div className="tech-index">01 / 05</div>
      </div>
    </div>
  );
}

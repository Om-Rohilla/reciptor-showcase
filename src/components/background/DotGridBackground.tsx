'use client';

import { useEffect, useRef } from 'react';

interface Dot {
  x: number;
  y: number;
  radius: number;
  highlighted: boolean;
  pulsing: boolean;
  pulseValue: number;
  pulseDirection: number;
}

interface Line {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  opacity: number;
  fadeDirection: number;
}

export const DotGridBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const linesRef = useRef<Line[]>([]);

  // Set up canvas and draw grid
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Make canvas responsive
    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      generateGrid();
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // Generate the initial grid
    function generateGrid() {
      if (!canvas) return;
      const dotSpacing = 30;
      const dots: Dot[] = [];
      const lines: Line[] = [];

      // Calculate grid dimensions
      const columns = Math.ceil(canvas.width / dotSpacing) + 1;
      const rows = Math.ceil(canvas.height / dotSpacing) + 1;

      // Create dots
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < columns; x++) {
          const isHighlighted = Math.random() < 0.05; // 5% chance to be red
          const isPulsing = Math.random() < 0.2; // 20% chance to pulse

          dots.push({
            x: x * dotSpacing,
            y: y * dotSpacing,
            radius: isHighlighted ? 2 : 1,
            highlighted: isHighlighted,
            pulsing: isPulsing,
            pulseValue: 0,
            pulseDirection: 1,
          });
        }
      }

      // Create lines between some dots (about 20% of possible connections)
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dot1 = dots[i];
          const dot2 = dots[j];
          
          // Calculate distance between dots
          const dx = dot1.x - dot2.x;
          const dy = dot1.y - dot2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          // Only connect dots that are close to each other (within 2x dot spacing)
          if (distance < dotSpacing * 2 && Math.random() < 0.2) {
            lines.push({
              startX: dot1.x,
              startY: dot1.y,
              endX: dot2.x,
              endY: dot2.y,
              opacity: Math.random() * 0.15 + 0.05, // Random opacity between 0.05 and 0.2
              fadeDirection: Math.random() < 0.5 ? 1 : -1,
            });
          }
        }
      }

      dotsRef.current = dots;
      linesRef.current = lines;
    }

    // Animation loop
    let animationFrameId: number;
    const animate = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Fill background
      ctx.fillStyle = '#F8F9FB';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw lines
      linesRef.current.forEach(line => {
        // Animate line opacity
        line.opacity += line.fadeDirection * 0.002;
        if (line.opacity > 0.2) {
          line.opacity = 0.2;
          line.fadeDirection = -1;
        } else if (line.opacity < 0.05) {
          line.opacity = 0.05;
          line.fadeDirection = 1;
        }
        
        ctx.beginPath();
        ctx.moveTo(line.startX, line.startY);
        ctx.lineTo(line.endX, line.endY);
        ctx.strokeStyle = `rgba(102, 102, 102, ${line.opacity})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });

      // Draw dots
      dotsRef.current.forEach(dot => {
        // Animate pulsing dots
        if (dot.pulsing) {
          dot.pulseValue += 0.03 * dot.pulseDirection;
          if (dot.pulseValue > 1) {
            dot.pulseValue = 1;
            dot.pulseDirection = -1;
          } else if (dot.pulseValue < 0) {
            dot.pulseValue = 0;
            dot.pulseDirection = 1;
          }
        }

        // Calculate dot radius with pulse effect
        const pulseEffect = dot.pulsing ? dot.pulseValue * 0.5 : 0;
        const currentRadius = dot.radius + pulseEffect;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, currentRadius, 0, Math.PI * 2);
        
        if (dot.highlighted) {
          // Red dots with varying opacity for highlighted ones
          const opacity = dot.pulsing ? 0.5 + dot.pulseValue * 0.5 : 1;
          ctx.fillStyle = `rgba(255, 59, 48, ${opacity})`;
        } else {
          ctx.fillStyle = '#666666';
        }
        
        ctx.fill();
      });

      animationFrameId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 h-full w-full overflow-hidden">
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
};

export default DotGridBackground; 
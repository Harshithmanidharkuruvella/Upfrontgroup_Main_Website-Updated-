import React, { useRef, useEffect } from 'react';

interface SilkProps {
  speed?: number;
  scale?: number;
  color?: string;
  noiseIntensity?: number;
  rotation?: number;
  className?: string;
}

export const Silk: React.FC<SilkProps> = ({
  speed = 13.6,
  scale = 1,
  color = '#1e4855',
  noiseIntensity = 0,
  rotation = 1.1,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { 
      alpha: true,
      desynchronized: true,
      willReadFrequently: false
    });
    if (!ctx) return;

    let currentWidth = 0;
    let currentHeight = 0;

    // Set canvas size with stable dimensions
    const updateSize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        const rect = parent.getBoundingClientRect();
        const width = Math.floor(rect.width);
        const height = Math.floor(rect.height);
        
        // Only update if size actually changed
        if (width !== currentWidth || height !== currentHeight) {
          currentWidth = width;
          currentHeight = height;
          canvas.width = width;
          canvas.height = height;
          canvas.style.width = `${width}px`;
          canvas.style.height = `${height}px`;
        }
      }
    };
    updateSize();
    
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(updateSize, 150);
    };
    window.addEventListener('resize', handleResize);

    let time = 0;
    let lastFrameTime = performance.now();
    const targetFPS = 60;
    const frameInterval = 1000 / targetFPS;

    // Parse color once
    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result
        ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16),
          }
        : { r: 30, g: 72, b: 85 };
    };

    const rgb = hexToRgb(color);

    const drawSilk = (currentTime: number) => {
      if (!ctx || !canvas) return;

      // Throttle to target FPS
      const elapsed = currentTime - lastFrameTime;
      if (elapsed < frameInterval) {
        animationRef.current = requestAnimationFrame(drawSilk);
        return;
      }
      lastFrameTime = currentTime - (elapsed % frameInterval);

      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      // Draw diagonal silk fabric folds
      const numFolds = 10;
      const diagonalAngle = -25;
      const angleRad = (diagonalAngle * Math.PI) / 180;
      
      const diagonal = Math.sqrt(width ** 2 + height ** 2);
      const foldWidth = diagonal / numFolds;

      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(angleRad);
      ctx.translate(-diagonal / 2, -diagonal / 2);

      for (let i = 0; i < numFolds + 2; i++) {
        const xOffset = i * foldWidth;
        const timeOffset = time * (speed / 100) + i * 0.2;
        
        // Calculate brightness variation
        const brightness = 0.5 + Math.sin(timeOffset * rotation) * 0.45;
        const shadowBrightness = Math.max(0.15, brightness - 0.35);
        const highlightBrightness = Math.min(1.8, brightness + 0.8);
        
        // Create gradient for each fold
        const gradient = ctx.createLinearGradient(xOffset, 0, xOffset + foldWidth, 0);
        
        gradient.addColorStop(0, `rgba(${Math.floor(rgb.r * shadowBrightness)}, ${Math.floor(rgb.g * shadowBrightness)}, ${Math.floor(rgb.b * shadowBrightness)}, 0.95)`);
        gradient.addColorStop(0.15, `rgba(${Math.floor(rgb.r * brightness)}, ${Math.floor(rgb.g * brightness)}, ${Math.floor(rgb.b * brightness)}, 1)`);
        gradient.addColorStop(0.35, `rgba(${Math.floor(rgb.r * highlightBrightness)}, ${Math.floor(rgb.g * highlightBrightness)}, ${Math.floor(rgb.b * highlightBrightness)}, 1)`);
        gradient.addColorStop(0.5, `rgba(${Math.min(255, Math.floor(rgb.r * 2.2))}, ${Math.min(255, Math.floor(rgb.g * 2.2))}, ${Math.min(255, Math.floor(rgb.b * 2.2))}, 1)`);
        gradient.addColorStop(0.65, `rgba(${Math.floor(rgb.r * highlightBrightness)}, ${Math.floor(rgb.g * highlightBrightness)}, ${Math.floor(rgb.b * highlightBrightness)}, 1)`);
        gradient.addColorStop(0.85, `rgba(${Math.floor(rgb.r * brightness)}, ${Math.floor(rgb.g * brightness)}, ${Math.floor(rgb.b * brightness)}, 1)`);
        gradient.addColorStop(1, `rgba(${Math.floor(rgb.r * shadowBrightness)}, ${Math.floor(rgb.g * shadowBrightness)}, ${Math.floor(rgb.b * shadowBrightness)}, 0.9)`);

        ctx.fillStyle = gradient;
        
        // Draw fold with slight wave - use rounded values
        ctx.beginPath();
        const amplitude = 15 * scale;
        const frequency = 0.005;
        
        ctx.moveTo(Math.round(xOffset), 0);
        
        for (let y = 0; y <= diagonal; y += 30) {
          const wave = Math.sin((y * frequency + timeOffset) * rotation) * amplitude;
          ctx.lineTo(Math.round(xOffset + wave), Math.round(y));
        }
        
        ctx.lineTo(Math.round(xOffset + foldWidth), Math.round(diagonal));
        ctx.lineTo(Math.round(xOffset + foldWidth), 0);
        ctx.closePath();
        ctx.fill();

        // Add highlights
        if (brightness > 0.5) {
          const highlightGradient = ctx.createLinearGradient(
            xOffset + foldWidth * 0.3, 0,
            xOffset + foldWidth * 0.6, 0
          );
          const shineIntensity = (brightness - 0.5) * 0.8;
          highlightGradient.addColorStop(0, `rgba(255, 255, 255, 0)`);
          highlightGradient.addColorStop(0.3, `rgba(${Math.min(255, Math.floor(rgb.r * 2.5))}, ${Math.min(255, Math.floor(rgb.g * 2.5))}, ${Math.min(255, Math.floor(rgb.b * 2.5))}, ${shineIntensity * 0.6})`);
          highlightGradient.addColorStop(0.5, `rgba(255, 255, 255, ${shineIntensity})`);
          highlightGradient.addColorStop(0.7, `rgba(${Math.min(255, Math.floor(rgb.r * 2.5))}, ${Math.min(255, Math.floor(rgb.g * 2.5))}, ${Math.min(255, Math.floor(rgb.b * 2.5))}, ${shineIntensity * 0.6})`);
          highlightGradient.addColorStop(1, `rgba(255, 255, 255, 0)`);
          
          ctx.fillStyle = highlightGradient;
          ctx.fillRect(
            Math.round(xOffset + foldWidth * 0.3), 
            0, 
            Math.round(foldWidth * 0.3), 
            Math.round(diagonal)
          );
        }

        // Simplified shine lines
        if (i % 3 === 0) {
          const shineLineOpacity = 0.2 + Math.sin(timeOffset * rotation) * 0.15;
          ctx.strokeStyle = `rgba(255, 255, 255, ${shineLineOpacity})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          
          for (let y = 0; y <= diagonal; y += 40) {
            const wave = Math.sin((y * frequency + timeOffset) * rotation) * amplitude;
            const x = xOffset + foldWidth * 0.45 + wave;
            
            if (y === 0) {
              ctx.moveTo(Math.round(x), 0);
            } else {
              ctx.lineTo(Math.round(x), Math.round(y));
            }
          }
          ctx.stroke();
        }
      }

      ctx.restore();

      time += 0.055;
      animationRef.current = requestAnimationFrame(drawSilk);
    };

    animationRef.current = requestAnimationFrame(drawSilk);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [speed, scale, color, noiseIntensity, rotation]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ pointerEvents: 'none', willChange: 'auto' }}
    />
  );
};

import { useEffect, useRef } from "react";
import { ART_PALETTES } from "./constants";

export default function GenerativeArt({ seed, size = 180 }) {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    const s = seed || 1;
    const palette = ART_PALETTES[s % ART_PALETTES.length];
    
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = "#0f0f1a";
    ctx.fillRect(0, 0, size, size);
    
    const pseudo = (n) => ((Math.sin(n * 9301 + 49297) * 233280) % 1 + 1) % 1;
    
    // Draw shapes
    for (let i = 0; i < 12; i++) {
      const x = pseudo(s + i * 3) * size;
      const y = pseudo(s + i * 3 + 1) * size;
      const r = 20 + pseudo(s + i * 3 + 2) * 55;
      const color = palette[i % palette.length];
      
      ctx.globalAlpha = 0.55 + pseudo(s + i) * 0.4;
      ctx.fillStyle = color;
      ctx.beginPath();
      
      if (pseudo(s + i * 7) > 0.5) {
        ctx.arc(x, y, r, 0, Math.PI * 2);
      } else {
        ctx.rect(x - r / 2, y - r / 2, r, r);
      }
      ctx.fill();
    }
    
    // Draw curves
    for (let i = 0; i < 6; i++) {
      ctx.globalAlpha = 0.3 + pseudo(s + i * 2) * 0.4;
      ctx.strokeStyle = palette[(i + 1) % palette.length];
      ctx.lineWidth = 1 + pseudo(s + i) * 3;
      ctx.beginPath();
      ctx.moveTo(pseudo(s + i * 5) * size, pseudo(s + i * 5 + 1) * size);
      ctx.bezierCurveTo(
        pseudo(s + i * 5 + 2) * size, pseudo(s + i * 5 + 3) * size,
        pseudo(s + i * 5 + 4) * size, pseudo(s + i * 5 + 5) * size,
        pseudo(s + i * 5 + 6) * size, pseudo(s + i * 5 + 7) * size
      );
      ctx.stroke();
    }
    
    ctx.globalAlpha = 1;
  }, [seed, size]);
  
  return (
    <canvas 
      ref={canvasRef} 
      width={size} 
      height={size} 
      style={{ borderRadius: 12, display: "block" }} 
    />
  );
}

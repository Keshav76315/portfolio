import React, { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

const RING_TEXT = "KESHAV GHAI  •  SOFTWARE & MACHINE LEARNING ENGINEER  •  ";

interface ProjectedChar {
  char: string;
  x: number;
  y: number;
  z: number;
  scale: number;
  angle: number;
  isBack: boolean;
  isAccent: boolean;
}

export const CyberneticGlobeCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.parentElement?.clientWidth || 660;
    let height = canvas.parentElement?.clientHeight || 660;
    let radius = Math.min(width, height) * 0.3;

    const setupSize = () => {
      if (!canvas.parentElement) return;
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      radius = Math.min(width, height) * 0.3;
    };

    setupSize();
    window.addEventListener("resize", setupSize);

    // Tilt angles for smooth physics
    let targetRotationX = 0;
    let targetRotationY = 0;
    let rotationX = 0;
    let rotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - width / 2;
      const y = e.clientY - rect.top - height / 2;
      targetRotationY = (x / width) * 0.85;
      targetRotationX = (-y / height) * 0.65;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 3D Sphere Unit Particle Points Generator
    const count = 440;
    const unitPoints: Array<{ ux: number; uy: number; uz: number }> = [];

    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < count; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);

      unitPoints.push({
        ux: Math.sin(phi) * Math.cos(theta),
        uy: Math.sin(phi) * Math.sin(theta),
        uz: Math.cos(phi),
      });
    }

    let globalRotation = 0;
    let ringOrbitAngle = Math.PI * 0.9;
    const chars = Array.from(RING_TEXT);

    const projectRingPoint = (
      theta: number,
      ringR: number,
      fov: number,
      tiltX: number,
      tiltZ: number
    ) => {
      // Base equatorial circle in XZ plane
      const lx = ringR * Math.cos(theta);
      const lz0 = ringR * Math.sin(theta);

      // Tilt ring so front (lz0 > 0) dips gently across the front-lower face of the planet
      const cosTX = Math.cos(tiltX);
      const sinTX = Math.sin(tiltX);
      const y1 = lz0 * sinTX;
      const z1 = lz0 * cosTX;

      // Subtle diagonal Saturn tilt around Z axis
      const cosTZ = Math.cos(tiltZ);
      const sinTZ = Math.sin(tiltZ);
      const x2 = lx * cosTZ - y1 * sinTZ;
      const y2 = lx * sinTZ + y1 * cosTZ;

      // z1 > 0 is FRONT (closer to viewer), z1 < 0 is BACK (behind planet)
      const scale = fov / Math.max(120, fov - z1);
      return {
        x: width / 2 + x2 * scale,
        y: height / 2 + y2 * scale,
        z: z1,
        scale,
      };
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth inertia interpolation
      rotationX += (targetRotationX - rotationX) * 0.05;
      rotationY += (targetRotationY - rotationY) * 0.05;
      globalRotation += 0.0026;
      ringOrbitAngle += 0.0036;

      const currentAngleY = rotationY + globalRotation;
      const currentAngleX = rotationX;

      const cosY = Math.cos(currentAngleY);
      const sinY = Math.sin(currentAngleY);
      const cosX = Math.cos(currentAngleX);
      const sinX = Math.sin(currentAngleX);

      const fov = Math.max(520, radius * 3.2);
      const isDark = document.documentElement.classList.contains("dark");
      const basePointColor = isDark ? "244, 244, 243" : "28, 29, 32";
      const lineGridColor = isDark ? "255, 255, 255" : "28, 29, 32";
      const frontTextColor = isDark ? "244, 244, 243" : "28, 29, 32";

      // 1. Project Orbital Text Ring Characters
      const ringRadius = radius * 1.38;
      const tiltX = 0.46 + rotationX * 0.3;
      const tiltZ = -0.14 + rotationY * 0.1;
      const backChars: ProjectedChar[] = [];
      const frontChars: ProjectedChar[] = [];

      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        if (ch === " ") continue;

        const theta = ringOrbitAngle - (i / chars.length) * Math.PI * 2;
        const p = projectRingPoint(theta, ringRadius, fov, tiltX, tiltZ);
        const pPrev = projectRingPoint(theta + 0.03, ringRadius, fov, tiltX, tiltZ);
        const pNext = projectRingPoint(theta - 0.03, ringRadius, fov, tiltX, tiltZ);

        const tx = pNext.x - pPrev.x;
        const ty = pNext.y - pPrev.y;
        const isBack = p.z < 0;
        const angle = isBack ? Math.atan2(-ty, -tx) : Math.atan2(ty, tx);

        const item: ProjectedChar = {
          char: ch,
          x: p.x,
          y: p.y,
          z: p.z,
          scale: p.scale,
          angle,
          isBack,
          isAccent: ch === "•" || ch === "&",
        };

        if (isBack) {
          backChars.push(item);
        } else {
          frontChars.push(item);
        }
      }

      // Sort back-to-front within each pass
      backChars.sort((a, b) => a.z - b.z);
      frontChars.sort((a, b) => a.z - b.z);

      const baseFontSize = Math.max(11, Math.min(20, radius * 0.102));
      const cx = width / 2;
      const cy = height / 2;

      const drawChars = (list: ProjectedChar[]) => {
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        for (let i = 0; i < list.length; i++) {
          const item = list[i];
          const depthFactor = Math.max(0, Math.min(1, (item.z + ringRadius) / (2 * ringRadius)));

          let alpha = item.isBack
            ? 0.08 + depthFactor * 0.24
            : 0.72 + depthFactor * 0.28;

          // Occlude back-half letters that pass directly behind the planet sphere body
          if (item.isBack) {
            const distFromCenter = Math.hypot(item.x - cx, item.y - cy);
            if (distFromCenter < radius * 0.94) {
              alpha *= 0.22;
            }
          }

          const fontSize = baseFontSize * item.scale;

          ctx.save();
          ctx.translate(item.x, item.y);
          ctx.rotate(item.angle);
          if (item.isBack) {
            ctx.scale(-1, 1);
          }
          ctx.font = `700 ${fontSize.toFixed(1)}px "Space Grotesk", Arial, sans-serif`;
          ctx.fillStyle = item.isAccent
            ? `rgba(69, 92, 233, ${alpha})`
            : `rgba(${frontTextColor}, ${alpha})`;
          ctx.fillText(item.char, 0, 0);
          ctx.restore();
        }
      };

      // Pass 1: Back half of the revolving text ring (behind the planet)
      drawChars(backChars);

      // 2. Project & Draw 3D Planet Sphere (z2 > 0 is FRONT, z2 < 0 is BACK)
      const projectedPoints: Array<{ x: number; y: number; z: number; scale: number; alpha: number }> = [];

      for (let i = 0; i < unitPoints.length; i++) {
        const up = unitPoints[i];
        const px = up.ux * radius;
        const py = up.uy * radius;
        const pz = up.uz * radius;

        // Rotate Y
        const x1 = px * cosY - pz * sinY;
        const z1 = pz * cosY + px * sinY;

        // Rotate X
        const y2 = py * cosX - z1 * sinX;
        const z2 = z1 * cosX + py * sinX;

        const scale = fov / Math.max(120, fov - z2);
        const projectedX = cx + x1 * scale;
        const projectedY = cy + y2 * scale;
        const alpha = Math.max(0.14, Math.min(1, (z2 + radius) / (2 * radius)));

        projectedPoints.push({ x: projectedX, y: projectedY, z: z2, scale, alpha });
      }

      // Draw interconnecting grid lines for front/mid nodes
      ctx.lineWidth = 0.6;
      const maxLinkDist = Math.max(30, radius * 0.28);
      for (let i = 0; i < projectedPoints.length; i += 3) {
        const p1 = projectedPoints[i];
        for (let j = i + 1; j < projectedPoints.length; j += 5) {
          const p2 = projectedPoints[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxLinkDist && p1.z > -radius * 0.4 && p2.z > -radius * 0.4) {
            const lineAlpha = (1 - dist / maxLinkDist) * 0.2 * p1.alpha;
            ctx.strokeStyle = `rgba(${lineGridColor}, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw particle nodes
      for (let i = 0; i < projectedPoints.length; i++) {
        const p = projectedPoints[i];
        const pointSize = Math.max(1.0, (radius * 0.0115) * p.scale);
        const isAccent = i % 10 === 0;

        ctx.fillStyle = isAccent
          ? `rgba(69, 92, 233, ${p.alpha * 0.95})`
          : `rgba(${basePointColor}, ${p.alpha * 0.72})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, pointSize, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pass 3: Front half of the revolving text ring (passes cleanly in front of the planet)
      drawChars(frontChars);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", setupSize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full object-contain pointer-events-none"
      style={{ touchAction: "none" }}
    />
  );
};

export default CyberneticGlobeCanvas;

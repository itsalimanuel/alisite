"use client";
import { useEffect, useRef } from "react";

function polar2cart(x: number, y: number, length: number, rad: number) {
  return [x + length * Math.cos(rad), y + length * Math.sin(rad)];
}

function BranchCanvas({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const width = canvas.width;
    const height = canvas.height;

    const { random } = Math;
    const r15 = (Math.PI / 180) * 15;

    let steps: (() => void)[] = [];
    let prevSteps: (() => void)[] = [];
    let iterations = 0;
    const init = 6;
    const len = 18;
    const maxIterations = 20;

    const step = (x: number, y: number, rad: number) => {
      const length = random() * len;
      const [nx, ny] = polar2cart(x, y, length, rad);

      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      const rad1 = rad + random() * r15;
      const rad2 = rad - random() * r15;

      if (nx < -20 || nx > width + 20 || ny < -20 || ny > height + 20) return;
      if (iterations > maxIterations) return;

      if (iterations <= init || random() > 0.5)
        steps.push(() => step(nx, ny, rad1));
      if (iterations <= init || random() > 0.5)
        steps.push(() => step(nx, ny, rad2));
    };

    const frame = () => {
      iterations++;
      prevSteps = steps;
      steps = [];

      if (!prevSteps.length) return; // stop animation
      prevSteps.forEach((fn) => fn());

      // slow it down by waiting ~150ms between growth steps
      setTimeout(() => requestAnimationFrame(frame), 150);
    };

    // setup
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(180,180,180,0.5)";

    const diagonalAngles = {
      tl: (45 * Math.PI) / 180, // ↘
      tr: (135 * Math.PI) / 180, // ↙
      bl: (-45 * Math.PI) / 180, // ↗
      br: (-135 * Math.PI) / 180, // ↖
    };

    const startAngle = diagonalAngles[position];
    const startPoints = {
      tl: [0, 0],
      tr: [width, 0],
      bl: [0, height],
      br: [width, height],
    };

    const [sx, sy] = startPoints[position];
    steps = [() => step(sx, sy, startAngle)];

    requestAnimationFrame(frame);
  }, [position]);

  const posClass =
    position === "tl"
      ? "top-0 left-0"
      : position === "tr"
        ? "top-0 right-0"
        : position === "bl"
          ? "bottom-0 left-0"
          : "bottom-0 right-0";

  return (
    <canvas
      ref={canvasRef}
      width={220}
      height={220}
      className={`absolute ${posClass} pointer-events-none`}
    />
  );
}

export default function BranchCorners() {
  return (
    <div className="fixed inset-0 z-0">
      <BranchCanvas position="tl" />
      <BranchCanvas position="tr" />
      <BranchCanvas position="bl" />
      <BranchCanvas position="br" />
    </div>
  );
}

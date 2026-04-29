"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  r: number;
  color: string;
  ringColor: string;
  label: string;
  speed: number;
  phase: number;
}

export default function NetworkGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx!.scale(dpr, dpr);
    }

    resize();
    window.addEventListener("resize", resize);

    const w = () => canvas!.getBoundingClientRect().width;
    const h = () => canvas!.getBoundingClientRect().height;

    const contacts = [
      { name: "Alex", ring: "#86d391" },
      { name: "Jordan", ring: "#86d391" },
      { name: "Sam", ring: "#f0a85c" },
      { name: "Taylor", ring: "#e57373" },
      { name: "Morgan", ring: "#7dc8b8" },
      { name: "Casey", ring: "#86d391" },
      { name: "Riley", ring: "#f0a85c" },
    ];

    const nodes: Node[] = [];

    function initNodes() {
      nodes.length = 0;
      const cx = w() / 2;
      const cy = h() / 2;
      const radius = Math.min(cx, cy) * 0.6;

      nodes.push({
        x: cx,
        y: cy,
        baseX: cx,
        baseY: cy,
        r: 28,
        color: "#e8a155",
        ringColor: "#e8a155",
        label: "You",
        speed: 0.3,
        phase: 0,
      });

      contacts.forEach((c, i) => {
        const angle = (Math.PI * 2 * i) / contacts.length - Math.PI / 2;
        const dist = radius + (i % 2 === 0 ? 0 : radius * 0.15);
        const nx = cx + Math.cos(angle) * dist;
        const ny = cy + Math.sin(angle) * dist;
        nodes.push({
          x: nx,
          y: ny,
          baseX: nx,
          baseY: ny,
          r: 16 + Math.random() * 6,
          color: "#1c1a23",
          ringColor: c.ring,
          label: c.name,
          speed: 0.2 + Math.random() * 0.3,
          phase: Math.random() * Math.PI * 2,
        });
      });
    }

    initNodes();
    window.addEventListener("resize", initNodes);

    let t = 0;
    function draw() {
      if (!ctx || !canvas) return;
      const cw = canvas.getBoundingClientRect().width;
      const ch = canvas.getBoundingClientRect().height;
      ctx.clearRect(0, 0, cw, ch);
      t += 0.01;

      // Update positions (gentle floating)
      nodes.forEach((n) => {
        n.x = n.baseX + Math.sin(t * n.speed + n.phase) * 6;
        n.y = n.baseY + Math.cos(t * n.speed * 0.8 + n.phase) * 6;
      });

      const center = nodes[0];
      for (let i = 1; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.beginPath();
        ctx.moveTo(center.x, center.y);
        ctx.lineTo(n.x, n.y);
        ctx.strokeStyle = "rgba(232, 161, 85, 0.22)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      const pairs = [
        [1, 2],
        [2, 3],
        [4, 5],
        [6, 7],
        [1, 5],
      ];
      pairs.forEach(([a, b]) => {
        if (nodes[a] && nodes[b]) {
          ctx.beginPath();
          ctx.moveTo(nodes[a].x, nodes[a].y);
          ctx.lineTo(nodes[b].x, nodes[b].y);
          ctx.strokeStyle = "rgba(240, 236, 228, 0.06)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      nodes.forEach((n, idx) => {
        const isCenter = idx === 0;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 3, 0, Math.PI * 2);
        ctx.strokeStyle = n.ringColor;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.globalAlpha = isCenter ? 0.95 : 1;
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.fillStyle = isCenter ? "#0b0a0e" : "#f0ece4";
        ctx.font = `${isCenter ? 600 : 500} ${
          n.r > 20 ? 13 : 11
        }px var(--font-geist-sans), system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(n.label, n.x, n.y);
      });

      animRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", initNodes);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[350px] sm:h-[420px] md:h-[460px]"
      style={{ display: "block" }}
    />
  );
}

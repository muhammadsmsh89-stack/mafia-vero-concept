import * as THREE from "three";

/**
 * Procedurally paints the chip faces so no external brand artwork is used —
 * engraved wordmark + original ring pattern, drawn straight to canvas.
 */
export function generateChipFaceTexture(variant: "front" | "back" = "front") {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const center = size / 2;
  const gold = "#c9a15a";
  const goldDim = "#8a6f45";
  const charcoal = "#100e0c";

  // Base
  const base = ctx.createRadialGradient(center, center, size * 0.1, center, center, size * 0.5);
  base.addColorStop(0, "#17140f");
  base.addColorStop(1, charcoal);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Outer ring band
  ctx.lineWidth = size * 0.02;
  ctx.strokeStyle = gold;
  ctx.beginPath();
  ctx.arc(center, center, size * 0.46, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = size * 0.006;
  ctx.strokeStyle = goldDim;
  ctx.beginPath();
  ctx.arc(center, center, size * 0.41, 0, Math.PI * 2);
  ctx.stroke();

  // Dashed inner ring (chip-like ticks)
  const ticks = 40;
  ctx.strokeStyle = gold;
  ctx.lineWidth = size * 0.004;
  for (let i = 0; i < ticks; i++) {
    const a0 = (i / ticks) * Math.PI * 2;
    const r1 = size * 0.365;
    const r2 = size * 0.385;
    ctx.beginPath();
    ctx.moveTo(center + Math.cos(a0) * r1, center + Math.sin(a0) * r1);
    ctx.lineTo(center + Math.cos(a0) * r2, center + Math.sin(a0) * r2);
    ctx.stroke();
  }

  // Curved wordmark
  ctx.save();
  ctx.translate(center, center);
  ctx.fillStyle = gold;
  ctx.font = `700 ${size * 0.052}px Georgia, "Playfair Display", serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const word = variant === "front" ? "MAFIA VERO" : "EST 2011 — MINSK";
  const startAngle = -Math.PI / 2 - (word.length * 0.09) / 2;
  for (let i = 0; i < word.length; i++) {
    const angle = startAngle + i * 0.09;
    ctx.save();
    ctx.rotate(angle);
    ctx.translate(0, -size * 0.32);
    ctx.fillText(word[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();

  // Emblem
  ctx.save();
  ctx.translate(center, center);
  ctx.strokeStyle = gold;
  ctx.fillStyle = gold;
  ctx.lineWidth = size * 0.008;
  drawSpade(ctx, size * 0.11);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function drawSpade(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo(s * 0.9, -s * 0.35, s * 0.9, s * 0.35, 0, s * 0.55);
  ctx.bezierCurveTo(-s * 0.9, s * 0.35, -s * 0.9, -s * 0.35, 0, -s);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, s * 0.4);
  ctx.lineTo(-s * 0.22, s * 0.85);
  ctx.lineTo(s * 0.22, s * 0.85);
  ctx.closePath();
  ctx.fill();
}

export function generateChipEdgeTexture() {
  const width = 1024;
  const height = 96;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.fillStyle = "#100e0c";
  ctx.fillRect(0, 0, width, height);

  const bands = 16;
  const bandWidth = width / bands;
  for (let i = 0; i < bands; i++) {
    ctx.fillStyle = i % 2 === 0 ? "#c9a15a" : "#171310";
    ctx.fillRect(i * bandWidth, 0, bandWidth * 0.55, height);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.repeat.set(4, 1);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

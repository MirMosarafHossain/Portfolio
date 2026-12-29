import React, { useEffect, useRef, useState } from 'react';

/**
 * ============================================================================
 * EXACT SOURCE CODE FOR THE 4 ANIMATED 3D FEATURED PROJECT VISUALS
 * Extracted unmodified from App.jsx for direct integration into any React/Vite
 * portfolio.
 *
 * Included Project IDs:
 * 1. 'jarvis-ai'    -> JARVIS AI Assistant
 * 2. 'cert-manager' -> Certificate Manager
 * 3. 'eda-viz'      -> EDA Visualization
 * 4. 'student-mgmt' -> Student Management System
 * ============================================================================
 */

export const PROJECTS_VISUAL_CONFIG = [
  {
    id: 'trial-room',
    category: 'VIRTUAL TRY-ON / AI WEB APP',
    title: 'Trial Room — AI Virtual Try-On Web App',
    image: '/projects/trial-room.webp'
  },
  {
    id: 'jarvis-ai',
    category: 'ARTIFICIAL INTELLIGENCE',
    title: 'JARVIS AI Assistant',
    image: '/projects/jarvis-ai.webp'
  },
  {
    id: 'cert-manager',
    category: 'WEB / SOFTWARE PROJECT',
    title: 'Certificate Manager',
    image: '/projects/certificate-manager.webp'
  },
  {
    id: 'eda-viz',
    category: 'DATA ANALYTICS',
    title: 'EDA Visualization',
    image: '/projects/eda-visualization.webp'
  },
  {
    id: 'phishguard-ai',
    category: 'CYBERSECURITY / WEB APP',
    title: 'PhishGuard AI — Phishing & QR Scam Detector',
    image: '/projects/phishguard-ai.webp'
  },
  {    id: 'handsign-ai',
    category: 'COMPUTER VISION / AI WEB APP',
    title: 'HandSign AI — ASL Recognition System',
    image: '/projects/handsign-ai.webp'
  },
  // ... existing code ...
  {    id: 'handsign-ai',
    category: 'COMPUTER VISION / AI WEB APP',
    title: 'HandSign AI — ASL Recognition System',
    image: '/projects/handsign-ai.webp'
  },
  {
    id: 'scamshield-jobs',
    category: 'CYBERSECURITY / AI WEB APP',
    title: 'ScamShield Jobs — Job Scam & Offer Letter Analyzer',
    image: '/projects/scamshield-jobs.webp'
  },
  {    id: 'student-mgmt',
    category: 'SOFTWARE ENGINEERING',
// ... existing code ...
        ctx.fillStyle = '#CFFAFE';
        ctx.font = 'bold 13px Arial';
        ctx.fillText('HAND LANDMARK TRACKING ACTIVE', 342, 488);

      } else if (projectId === 'scamshield-jobs') {
        // SCAMSHIELD JOBS - FINAL SELECTED 3-PANEL 3D VERIFICATION VISUAL
        const bg = ctx.createRadialGradient(W * 0.5, H * 0.46, 25, W * 0.5, H * 0.5, W * 0.68);
        bg.addColorStop(0, '#16202C');
        bg.addColorStop(0.55, '#0B1219');
        bg.addColorStop(1, '#05080D');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        const pulse = 0.5 + Math.sin(time * 2.1) * 0.5;
        const floatY = Math.sin(time * 1.4) * 5;

        ctx.strokeStyle = 'rgba(245, 166, 35, 0.08)';
        ctx.lineWidth = 1;
        for (let x = 0; x <= W; x += 48) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
        }
        for (let y = 0; y <= H; y += 48) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        }

        ctx.save();
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.35 + pulse * 0.4})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(285, 260); ctx.lineTo(375, 260);
        ctx.moveTo(585, 260); ctx.lineTo(675, 260);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.translate(175, 258 + floatY * 0.6);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-110, -135, 220, 270, 16);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#7DD3FC';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('OFFER & OCR SCAN', -86, -100);

        ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
        ctx.beginPath();
        ctx.roundRect(-88, -80, 176, 30, 8);
        ctx.fill();
        ctx.fillStyle = '#BAE6FD';
        ctx.font = '11px Arial';
        ctx.fillText('email / screenshot.png', -74, -61);

        ctx.strokeStyle = '#F5A623';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(-38, -22, 76, 98, 10);
        ctx.stroke();
        ctx.strokeStyle = '#34D399';
        ctx.beginPath();
        ctx.arc(14, 34, 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(27, 47); ctx.lineTo(42, 62);
        ctx.stroke();

        ctx.fillStyle = '#94A3B8';
        ctx.font = '11px Arial';
        ctx.fillText('PII MASK + DOMAIN CHECK', -72, 110);
        ctx.restore();

        ctx.save();
        ctx.translate(480, 255 + floatY);
        ctx.save();
        ctx.rotate(time * 0.45);
        ctx.setLineDash([24, 14]);
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.72)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 126, 52, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        const mirrorGrad = ctx.createLinearGradient(-88, -138, 88, 138);
        mirrorGrad.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
        mirrorGrad.addColorStop(0.5, 'rgba(18, 22, 30, 0.92)');
        mirrorGrad.addColorStop(1, 'rgba(245, 166, 35, 0.16)');
        ctx.fillStyle = mirrorGrad;
        ctx.strokeStyle = '#F5A623';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(-88, -138, 176, 276, 24);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = 'rgba(2, 132, 199, 0.28)';
        ctx.strokeStyle = '#67E8F9';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, -76);
        ctx.lineTo(54, -50);
        ctx.lineTo(46, 16);
        ctx.quadraticCurveTo(0, 82, 0, 82);
        ctx.quadraticCurveTo(0, 82, -46, 16);
        ctx.lineTo(-54, -50);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        const scanY = -120 + ((time * 92) % 240);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.85)';
        ctx.fillRect(-74, scanY, 148, 3);
        ctx.restore();

        ctx.save();
        ctx.translate(785, 258 - floatY * 0.6);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-110, -135, 220, 270, 16);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#F5A623';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('AI VERDICT ENGINE', -86, -100);

        ctx.fillStyle = 'rgba(245, 166, 35, 0.14)';
        ctx.beginPath();
        ctx.roundRect(-88, -80, 176, 32, 8);
        ctx.fill();
        ctx.fillStyle = '#FDE68A';
        ctx.font = 'bold 12px Arial';
        ctx.fillText('GEMINI COPILOT', -56, -60);

        // Final Selected Right Gauge: #6 Gold-to-Cyan Gradient Trust Arc
        ctx.save();
        ctx.translate(0, 26);
        const r = 62;
        const start = Math.PI * 0.85;
        const end = Math.PI * 2.15;
        const span = end - start;
        const pct = 0.88 + Math.sin(time * 1.4) * 0.03;

        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(0, 0, r, start, end);
        ctx.stroke();

        const grad = ctx.createLinearGradient(-r, 0, r, 0);
        grad.addColorStop(0, '#F5A623');
        grad.addColorStop(0.5, '#34D399');
        grad.addColorStop(1, '#22D3EE');
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, r, start, start + span * pct);
        ctx.stroke();

        ctx.fillStyle = '#FDE68A';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('91%', 0, 6);
        ctx.fillStyle = '#CBD5E1';
        ctx.font = '10px Arial';
        ctx.fillText('TRUST INDEX', 0, 26);
        ctx.textAlign = 'left';
        ctx.restore();

        ctx.fillStyle = '#94A3B8';
        ctx.font = '11px Arial';
        ctx.fillText('06 · GOLD-TO-CYAN ARC', -72, 112);
        ctx.restore();
      } else if (projectId === 'student-mgmt') {
// ... existing code ...
  {    id: 'student-mgmt',
    category: 'SOFTWARE ENGINEERING',
    title: 'Student Management System',
    image: '/projects/student-management.webp'
  }
];

/**
 * Renders the exact real-time 16:9 HTML5 Canvas 3D animation for each project.
 * Pass projectId: 'jarvis-ai' | 'cert-manager' | 'eda-viz' | 'student-mgmt'
 */
export function Project3DCanvas({ projectId }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId;

    const W = 960;
    const H = 540;
    canvas.width = W;
    canvas.height = H;

    // Precompute deterministic 3D geometry per project
    const jarvisNodes = Array.from({ length: 42 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 42);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi),
        phase: i * 0.45
      };
    });

    const edaPoints = Array.from({ length: 64 }, (_, i) => {
      const gx = (i % 8) - 3.5;
      const gz = Math.floor(i / 8) - 3.5;
      return { gx, gz, phase: gx * 0.7 + gz * 0.5 };
    });

    const draw = (t) => {
      const time = t * 0.001;
      ctx.clearRect(0, 0, W, H);

      if (projectId === 'jarvis-ai') {
        // ------------------------------------------------------------------
        // 1. JARVIS AI ASSISTANT
        // ------------------------------------------------------------------
        const bg = ctx.createRadialGradient(W * 0.5, H * 0.48, 30, W * 0.5, H * 0.5, W * 0.65);
        bg.addColorStop(0, '#1B1610');
        bg.addColorStop(0.45, '#0D111A');
        bg.addColorStop(1, '#06070A');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // Reflective floor perspective plane
        const floorGrad = ctx.createLinearGradient(0, H * 0.68, 0, H);
        floorGrad.addColorStop(0, 'rgba(56, 189, 248, 0.06)');
        floorGrad.addColorStop(0.4, 'rgba(245, 166, 35, 0.08)');
        floorGrad.addColorStop(1, 'rgba(6, 7, 10, 0.95)');
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, H * 0.68, W, H * 0.32);

        // Perspective grid lines on reflective surface
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.1)';
        ctx.lineWidth = 1;
        for (let i = -8; i <= 8; i++) {
          ctx.beginPath();
          ctx.moveTo(W / 2 + i * 24, H * 0.68);
          ctx.lineTo(W / 2 + i * 115, H);
          ctx.stroke();
        }
        for (let r = 0; r < 6; r++) {
          const y = H * 0.68 + Math.pow(r / 5, 1.7) * (H * 0.32);
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(W, y);
          ctx.stroke();
        }

        // Cinematic volumetric core glow
        const cx = W * 0.5;
        const cy = H * 0.46;
        const aura = ctx.createRadialGradient(cx, cy, 10, cx, cy, 210);
        aura.addColorStop(0, 'rgba(255, 195, 85, 0.48)');
        aura.addColorStop(0.35, 'rgba(245, 166, 35, 0.16)');
        aura.addColorStop(0.7, 'rgba(56, 189, 248, 0.11)');
        aura.addColorStop(1, 'rgba(6, 7, 10, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, 210, 0, Math.PI * 2);
        ctx.fill();

        // 3D Gyroscopic Metallic Gold & Electric-Blue Rings
        const drawRing = (rx, ry, rot, color, width, dash = []) => {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(rot);
          ctx.setLineDash(dash);
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        };
        drawRing(172, 62, time * 0.35, 'rgba(56, 189, 248, 0.48)', 2.2, [34, 14]);
        drawRing(152, 118, -time * 0.28 + 0.6, 'rgba(245, 166, 35, 0.72)', 2.6, [68, 18, 12, 16]);
        drawRing(116, 116, time * 0.45, 'rgba(255, 206, 107, 0.85)', 2, [20, 10]);

        // 3D Neural Sphere Lattice
        const rotY = time * 0.4;
        const rotX = 0.35 + Math.sin(time * 0.5) * 0.15;
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        const proj = jarvisNodes.map((n) => {
          const x1 = n.x * cosY - n.z * sinY;
          const z1 = n.z * cosY + n.x * sinY;
          const y2 = n.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + n.y * sinX;
          const s = 2.6 / (2.6 - z2 * 0.65);
          return { px: cx + x1 * 92 * s, py: cy + y2 * 92 * s, z: z2, s };
        });

        for (let i = 0; i < proj.length; i++) {
          for (let j = i + 1; j < proj.length; j++) {
            const d = Math.hypot(proj[i].px - proj[j].px, proj[i].py - proj[j].py);
            if (d < 62) {
              ctx.strokeStyle =
                (i + j) % 3 === 0
                  ? `rgba(56, 189, 248, ${(1 - d / 62) * 0.42})`
                  : `rgba(245, 166, 35, ${(1 - d / 62) * 0.5})`;
              ctx.lineWidth = 1.1;
              ctx.beginPath();
              ctx.moveTo(proj[i].px, proj[i].py);
              ctx.lineTo(proj[j].px, proj[j].py);
              ctx.stroke();
            }
          }
        }
        proj.forEach((p, idx) => {
          ctx.beginPath();
          ctx.arc(p.px, p.py, 2.4 * p.s, 0, Math.PI * 2);
          ctx.fillStyle = idx % 4 === 0 ? '#38BDF8' : '#FFB84D';
          ctx.fill();
        });

        // Symmetrical 3D Holographic Voice-Wave Streams (Left & Right)
        for (const side of [-1, 1]) {
          for (let i = 0; i < 16; i++) {
            const x = cx + side * (195 + i * 16);
            const amp = (Math.sin(time * 2.8 + i * 0.55) * 0.5 + 0.5) * 76 + 14;
            const barGrad = ctx.createLinearGradient(x, cy - amp, x, cy + amp);
            barGrad.addColorStop(0, 'rgba(56, 189, 248, 0.1)');
            barGrad.addColorStop(
              0.5,
              i % 3 === 0 ? 'rgba(56, 189, 248, 0.85)' : 'rgba(245, 166, 35, 0.88)'
            );
            barGrad.addColorStop(1, 'rgba(245, 166, 35, 0.08)');
            ctx.fillStyle = barGrad;
            ctx.fillRect(x - 3, cy - amp / 2, 6, amp);
          }
        }
      } else if (projectId === 'cert-manager') {
        // ------------------------------------------------------------------
        // 2. CERTIFICATE MANAGER
        // ------------------------------------------------------------------
        const bg = ctx.createRadialGradient(W * 0.45, H * 0.42, 40, W * 0.5, H * 0.5, W * 0.65);
        bg.addColorStop(0, '#221B12');
        bg.addColorStop(0.5, '#110E0B');
        bg.addColorStop(1, '#070605');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // Background cryptographic connection web
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.14)';
        ctx.lineWidth = 1.2;
        const nodes = [
          [140, 120],
          [260, 420],
          [740, 110],
          [830, 390],
          [640, 460],
          [180, 290]
        ];
        nodes.forEach(([nx, ny], i) => {
          const ox = nx + Math.sin(time + i) * 10;
          const oy = ny + Math.cos(time * 0.8 + i) * 10;
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(W * 0.5, H * 0.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(ox, oy, 5, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? '#F5A623' : '#38BDF8';
          ctx.fill();
        });

        const floatY = Math.sin(time * 1.4) * 8;

        // 3D Tilted Transparent Glass Certificate Slab
        ctx.save();
        ctx.translate(W * 0.43, H * 0.5 + floatY);
        ctx.transform(1, -0.1, 0.14, 0.94, 0, 0);

        // Soft ambient drop shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.beginPath();
        ctx.roundRect(-210, -110, 440, 250, 22);
        ctx.fill();

        // Frosted optical glass body
        const glass = ctx.createLinearGradient(-220, -130, 220, 130);
        glass.addColorStop(0, 'rgba(255, 232, 194, 0.16)');
        glass.addColorStop(0.5, 'rgba(28, 23, 17, 0.84)');
        glass.addColorStop(1, 'rgba(245, 166, 35, 0.14)');
        ctx.fillStyle = glass;
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.68)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(-220, -130, 440, 250, 22);
        ctx.fill();
        ctx.stroke();

        // Inner metallic gold hairline frame
        ctx.strokeStyle = 'rgba(255, 210, 128, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(-202, -112, 404, 214, 14);
        ctx.stroke();

        // Abstract embossed credential bars
        ctx.fillStyle = 'rgba(245, 166, 35, 0.85)';
        ctx.beginPath();
        ctx.roundRect(-175, -80, 120, 12, 6);
        ctx.fill();

        ctx.fillStyle = 'rgba(247, 244, 239, 0.72)';
        ctx.beginPath();
        ctx.roundRect(-175, -46, 255, 14, 7);
        ctx.fill();

        ctx.fillStyle = 'rgba(163, 154, 142, 0.38)';
        ctx.beginPath();
        ctx.roundRect(-175, -16, 210, 9, 4.5);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(-175, 4, 170, 9, 4.5);
        ctx.fill();

        // Holographic signature wave
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-175, 62);
        ctx.bezierCurveTo(-140, 35, -115, 82, -75, 54);
        ctx.stroke();

        // Specular diagonal glass reflection streak
        const sheen = ctx.createLinearGradient(-220, -130, 80, 130);
        sheen.addColorStop(0, 'rgba(255,255,255,0.14)');
        sheen.addColorStop(0.35, 'rgba(255,255,255,0.02)');
        sheen.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sheen;
        ctx.beginPath();
        ctx.roundRect(-220, -130, 440, 250, 22);
        ctx.fill();
        ctx.restore();

        // 3D Metallic Gold Verification Shield (Foreground Right)
        ctx.save();
        ctx.translate(W * 0.69, H * 0.54 - floatY * 0.8);
        const shieldGlow = ctx.createRadialGradient(0, 0, 10, 0, 0, 125);
        shieldGlow.addColorStop(0, 'rgba(245, 166, 35, 0.4)');
        shieldGlow.addColorStop(1, 'rgba(245, 166, 35, 0)');
        ctx.fillStyle = shieldGlow;
        ctx.beginPath();
        ctx.arc(0, 0, 125, 0, Math.PI * 2);
        ctx.fill();

        const metal = ctx.createLinearGradient(-65, -80, 65, 85);
        metal.addColorStop(0, '#FFE08A');
        metal.addColorStop(0.45, '#F5A623');
        metal.addColorStop(1, '#8C5308');
        ctx.fillStyle = metal;
        ctx.strokeStyle = '#FFF0C2';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, -84);
        ctx.lineTo(68, -56);
        ctx.lineTo(68, 6);
        ctx.quadraticCurveTo(68, 64, 0, 92);
        ctx.quadraticCurveTo(-68, 64, -68, 6);
        ctx.lineTo(-68, -56);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Dark graphite inner shield face + crisp checkmark
        ctx.fillStyle = '#120E09';
        ctx.beginPath();
        ctx.moveTo(0, -68);
        ctx.lineTo(54, -45);
        ctx.lineTo(54, 4);
        ctx.quadraticCurveTo(54, 52, 0, 74);
        ctx.quadraticCurveTo(-54, 52, -54, 4);
        ctx.lineTo(-54, -45);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#FFB84D';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-24, 4);
        ctx.lineTo(-6, 22);
        ctx.lineTo(28, -18);
        ctx.stroke();
        ctx.restore();
      } else if (projectId === 'eda-viz') {
        // ------------------------------------------------------------------
        // 3. EDA VISUALIZATION
        // ------------------------------------------------------------------
        const bg = ctx.createRadialGradient(W * 0.52, H * 0.45, 30, W * 0.5, H * 0.5, W * 0.7);
        bg.addColorStop(0, '#0C1E38');
        bg.addColorStop(0.55, '#071122');
        bg.addColorStop(1, '#04070E');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // 3D Isometric Projection Helper
        const iso = (x, y, z) => ({
          px: W * 0.5 + (x - z) * 56,
          py: H * 0.62 + (x + z) * 26 - y * 48
        });

        // Isometric glowing floor grid
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
        ctx.lineWidth = 1;
        for (let i = -4; i <= 4; i++) {
          const a = iso(i, 0, -4);
          const b = iso(i, 0, 4);
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);
          ctx.stroke();
          const c = iso(-4, 0, i);
          const d = iso(4, 0, i);
          ctx.beginPath();
          ctx.moveTo(c.px, c.py);
          ctx.lineTo(d.px, d.py);
          ctx.stroke();
        }

        // 3D Volumetric Data Bars + Floating Glowing Statistical Nodes
        const sorted = [...edaPoints].sort((a, b) => a.gx + a.gz - (b.gx + b.gz));
        sorted.forEach((pt, idx) => {
          const hVal =
            (Math.sin(time * 1.3 + pt.phase) * 0.5 + 0.5) * 1.9 +
            (Math.cos(pt.gx * 0.8) * Math.sin(pt.gz * 0.8) + 1) * 0.7;
          const base = iso(pt.gx, 0, pt.gz);
          const top = iso(pt.gx, hVal, pt.gz);
          const isPeak = hVal > 2.25;

          const colGrad = ctx.createLinearGradient(base.px, base.py, top.px, top.py);
          colGrad.addColorStop(0, 'rgba(14, 165, 233, 0.08)');
          colGrad.addColorStop(
            1,
            isPeak
              ? 'rgba(245, 166, 35, 0.92)'
              : idx % 2 === 0
              ? 'rgba(34, 211, 238, 0.78)'
              : 'rgba(59, 130, 246, 0.72)'
          );
          ctx.strokeStyle = colGrad;
          ctx.lineWidth = 10;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(base.px, base.py);
          ctx.lineTo(top.px, top.py);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(top.px, top.py, isPeak ? 5.5 : 3.5, 0, Math.PI * 2);
          ctx.fillStyle = isPeak ? '#FFD166' : '#67E8F9';
          ctx.fill();
        });

        // Sweeping 3D Gold Trend Trajectory Ribbon
        ctx.strokeStyle = '#F5A623';
        ctx.lineWidth = 3.2;
        ctx.shadowColor = '#F5A623';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        for (let i = 0; i <= 32; i++) {
          const x = -3.6 + (i / 32) * 7.2;
          const z = Math.sin(i * 0.25 + time * 0.8) * 1.8;
          const y = 2.6 + Math.sin(i * 0.35 - time) * 0.55;
          const p = iso(x, y, z);
          if (i === 0) ctx.moveTo(p.px, p.py);
          else ctx.lineTo(p.px, p.py);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      } else if (projectId === 'phishguard-ai') {
        // PHISHGUARD AI - CYBERSECURITY VISUAL
        const bg = ctx.createRadialGradient(480, 270, 20, 480, 270, 650);
        bg.addColorStop(0, '#14232A');
        bg.addColorStop(0.55, '#0B1219');
        bg.addColorStop(1, '#05080D');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        const pulse = 0.5 + Math.sin(time * 2.2) * 0.5;

        // Cyber grid
        ctx.strokeStyle = 'rgba(56,189,248,0.08)';
        ctx.lineWidth = 1;
        for (let x = 0; x <= W; x += 48) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
        }
        for (let y = 0; y <= H; y += 48) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        }

        // Floating particles
        for (let i = 0; i < 24; i++) {
          const x = (i * 137 + time * (12 + i % 4)) % W;
          const y = (i * 83) % H;
          ctx.fillStyle = `rgba(34,211,238,${0.2 + pulse * 0.3})`;
          ctx.beginPath(); ctx.arc(x, y, 2 + (i % 2), 0, Math.PI * 2); ctx.fill();
        }

        // Central glowing shield
        ctx.save();
        ctx.translate(480, 263 + Math.sin(time * 1.5) * 7);
        ctx.shadowColor = '#22D3EE';
        ctx.shadowBlur = 25 + pulse * 12;
        const shield = ctx.createLinearGradient(-80, -100, 80, 110);
        shield.addColorStop(0, '#164E63');
        shield.addColorStop(0.5, '#0E7490');
        shield.addColorStop(1, '#102B3A');
        ctx.fillStyle = shield;
        ctx.strokeStyle = '#67E8F9';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, -110); ctx.lineTo(85, -75); ctx.lineTo(75, 25);
        ctx.quadraticCurveTo(55, 85, 0, 115);
        ctx.quadraticCurveTo(-55, 85, -75, 25);
        ctx.lineTo(-85, -75); ctx.closePath();
        ctx.fill(); ctx.stroke();

        ctx.shadowBlur = 15;
        ctx.strokeStyle = '#A7F3D0';
        ctx.lineWidth = 9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-30, 0); ctx.lineTo(-8, 25); ctx.lineTo(38, -28);
        ctx.stroke();
        ctx.restore();

        // Suspicious message panel
        ctx.save();
        ctx.translate(185, 260 + Math.sin(time * 1.2) * 5);
        ctx.fillStyle = 'rgba(15,23,42,0.92)';
        ctx.strokeStyle = 'rgba(248,113,113,0.7)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(-112, -112, 224, 224, 15);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FCA5A5';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('SUSPICIOUS MESSAGE', -91, -80);
        ctx.fillStyle = 'rgba(248,113,113,0.16)';
        ctx.beginPath(); ctx.roundRect(-91, -62, 182, 48, 8); ctx.fill();
        ctx.fillStyle = '#FECACA';
        ctx.font = '12px Arial';
        ctx.fillText('Urgent account alert!', -78, -42);
        ctx.fillText('Verify your account now.', -78, -25);
        ctx.fillStyle = '#F87171';
        ctx.beginPath(); ctx.arc(-78, 12, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#E2E8F0';
        ctx.fillText('Suspicious URL detected', -64, 16);
        ctx.fillStyle = 'rgba(248,113,113,0.15)';
        ctx.beginPath(); ctx.roundRect(-90, 38, 180, 32, 7); ctx.fill();
        ctx.fillStyle = '#FCA5A5';
        ctx.font = 'bold 12px Arial';
        ctx.fillText('HIGH RISK INDICATOR', -75, 59);
        ctx.restore();

        // QR scanner panel
        ctx.save();
        ctx.translate(775, 260 + Math.sin(time * 1.4 + 1) * 5);
        ctx.fillStyle = 'rgba(15,23,42,0.92)';
        ctx.strokeStyle = 'rgba(34,211,238,0.7)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(-104, -112, 208, 224, 15);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#67E8F9';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('QR SCANNER', -75, -82);

        const qrSize = 9;
        for (let row = 0; row < 13; row++) {
          for (let col = 0; col < 13; col++) {
            const finder = (row < 3 && col < 3) ||
              (row < 3 && col > 9) || (row > 9 && col < 3);
            if (finder || ((row * 7 + col * 11) % 5 < 2)) {
              ctx.fillStyle = finder ? '#67E8F9' : '#A5F3FC';
              ctx.fillRect(-72 + col * qrSize, -61 + row * qrSize, 6, 6);
            }
          }
        }

        ctx.shadowColor = '#22D3EE';
        ctx.shadowBlur = 14;
        ctx.fillStyle = 'rgba(34,211,238,0.8)';
        ctx.fillRect(-78, -61 + ((time * 45) % 112), 130, 2);
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#A5F3FC';
        ctx.font = '12px Arial';
        ctx.fillText('LOCAL QR ANALYSIS', -75, 83);
        ctx.restore();

        // Scanning connection beams
        ctx.save();
        ctx.strokeStyle = `rgba(34,211,238,${0.35 + pulse * 0.45})`;
        ctx.lineWidth = 2;
        ctx.shadowColor = '#22D3EE';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(300, 260); ctx.lineTo(390, 260 + Math.sin(time * 2) * 8);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(560, 260); ctx.lineTo(670, 260 + Math.cos(time * 2) * 8);
        ctx.stroke();
        ctx.restore();

        // Scan status bar
        ctx.fillStyle = 'rgba(8,20,29,0.9)';
        ctx.strokeStyle = 'rgba(34,211,238,0.5)';
        ctx.beginPath(); ctx.roundRect(285, 455, 390, 42, 12);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#34D399';
        ctx.beginPath(); ctx.arc(310, 476, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#CFFAFE';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('SECURITY SCAN ACTIVE', 327, 481);
      
        } else if (projectId === 'trial-room') {
        // ------------------------------------------------------------------
        // TRIAL ROOM — VIRTUAL TRY-ON & AI STYLIST 3D VISUAL
        // ------------------------------------------------------------------
        const bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 25, W * 0.5, H * 0.5, W * 0.68);
        bg.addColorStop(0, '#1B1610');
        bg.addColorStop(0.5, '#0B1219');
        bg.addColorStop(1, '#05080D');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        const pulse = 0.5 + Math.sin(time * 2.1) * 0.5;
        const floatY = Math.sin(time * 1.4) * 6;

        // Subtle perspective grid
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.08)';
        ctx.lineWidth = 1;
        for (let x = 0; x <= W; x += 48) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
        }
        for (let y = 0; y <= H; y += 48) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        }

        // Connecting energy beams
        ctx.save();
        ctx.strokeStyle = `rgba(34, 211, 238, ${0.35 + pulse * 0.4})`;
        ctx.lineWidth = 2;
        ctx.shadowColor = '#22D3EE';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(285, 260); ctx.lineTo(368, 260 + Math.sin(time * 2) * 6);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(592, 260); ctx.lineTo(675, 260 + Math.cos(time * 2) * 6);
        ctx.stroke();
        ctx.restore();

        // Left panel: Shopping Link Garment Extractor
        ctx.save();
        ctx.translate(175, 258 + floatY * 0.7);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-110, -135, 220, 270, 16);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#7DD3FC';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('LINK EXTRACTOR', -86, -100);

        ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
        ctx.beginPath();
        ctx.roundRect(-88, -80, 176, 30, 8);
        ctx.fill();
        ctx.fillStyle = '#BAE6FD';
        ctx.font = '11px Arial';
        ctx.fillText('https://shop.link/item', -74, -61);

        // Stylized hanger + shirt wireframe
        ctx.strokeStyle = '#F5A623';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(0, -18, 9, Math.PI, 0);
        ctx.lineTo(0, -4);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.lineTo(-44, 18);
        ctx.lineTo(-28, 36);
        ctx.lineTo(-18, 28);
        ctx.lineTo(-18, 78);
        ctx.lineTo(18, 78);
        ctx.lineTo(18, 28);
        ctx.lineTo(28, 36);
        ctx.lineTo(44, 18);
        ctx.closePath();
        ctx.fillStyle = 'rgba(245, 166, 35, 0.16)';
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94A3B8';
        ctx.font = '11px Arial';
        ctx.fillText('AUTO FABRIC & PHOTO', -64, 110);
        ctx.restore();

        // Center holographic 3D Virtual Fitting Portal
        ctx.save();
        ctx.translate(480, 255 + Math.sin(time * 1.3) * 5);

        // Volumetric portal aura
        const aura = ctx.createRadialGradient(0, 0, 12, 0, 0, 165);
        aura.addColorStop(0, 'rgba(245, 166, 35, 0.35)');
        aura.addColorStop(0.55, 'rgba(34, 211, 238, 0.14)');
        aura.addColorStop(1, 'rgba(5, 8, 13, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, 0, 165, 0, Math.PI * 2);
        ctx.fill();

        // Rotating 3D orbital rings
        ctx.save();
        ctx.rotate(time * 0.45);
        ctx.setLineDash([28, 14]);
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.72)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 128, 48, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.rotate(-time * 0.35 + 0.5);
        ctx.setLineDash([18, 12]);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 114, 72, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Smart mirror glass frame
        const mirrorGrad = ctx.createLinearGradient(-88, -138, 88, 138);
        mirrorGrad.addColorStop(0, 'rgba(255, 232, 194, 0.16)');
        mirrorGrad.addColorStop(0.5, 'rgba(18, 22, 30, 0.9)');
        mirrorGrad.addColorStop(1, 'rgba(34, 211, 238, 0.16)');
        ctx.fillStyle = mirrorGrad;
        ctx.strokeStyle = '#F5A623';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(-88, -138, 176, 276, 24);
        ctx.fill(); ctx.stroke();

        // Stylized avatar silhouette inside mirror
        ctx.fillStyle = 'rgba(103, 232, 249, 0.25)';
        ctx.strokeStyle = '#67E8F9';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -68, 24, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = 'rgba(245, 166, 35, 0.32)';
        ctx.strokeStyle = '#FFB84D';
        ctx.beginPath();
        ctx.roundRect(-38, -32, 76, 98, 22);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = 'rgba(103, 232, 249, 0.22)';
        ctx.strokeStyle = '#67E8F9';
        ctx.beginPath();
        ctx.roundRect(-30, 68, 22, 48, 8);
        ctx.roundRect(8, 68, 22, 48, 8);
        ctx.fill(); ctx.stroke();

        // Animated laser scan bar across mirror
        const scanY = -124 + ((time * 95) % 248);
        ctx.shadowColor = '#22D3EE';
        ctx.shadowBlur = 14;
        ctx.fillStyle = 'rgba(34, 211, 238, 0.9)';
        ctx.fillRect(-76, scanY, 152, 3);
        ctx.shadowBlur = 0;
        ctx.restore();

        // Right panel: Gemini Vision AI Stylist
        ctx.save();
        ctx.translate(785, 258 - floatY * 0.7);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-110, -135, 220, 270, 16);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#F5A623';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('AI STYLIST REVIEW', -86, -100);

        ctx.fillStyle = 'rgba(245, 166, 35, 0.14)';
        ctx.beginPath();
        ctx.roundRect(-88, -80, 176, 32, 8);
        ctx.fill();
        ctx.fillStyle = '#FDE68A';
        ctx.font = 'bold 12px Arial';
        ctx.fillText('GEMINI VISION AI', -62, -60);

        // Animated fit bars
        const metrics = [
          { label: 'VIBE', y: -14, pct: 0.86, col: '#F5A623' },
          { label: 'QUALITY', y: 30, pct: 0.78, col: '#22D3EE' },
          { label: 'COMFORT', y: 74, pct: 0.9, col: '#34D399' }
        ];
        metrics.forEach((m, i) => {
          ctx.fillStyle = '#CBD5E1';
          ctx.font = '11px Arial';
          ctx.fillText(m.label, -86, m.y - 8);
          ctx.fillStyle = 'rgba(148, 163, 184, 0.2)';
          ctx.beginPath();
          ctx.roundRect(-86, m.y, 172, 10, 5);
          ctx.fill();
          const w = 172 * (m.pct + Math.sin(time * 2 + i) * 0.04);
          ctx.fillStyle = m.col;
          ctx.beginPath();
          ctx.roundRect(-86, m.y, w, 10, 5);
          ctx.fill();
        });

        ctx.fillStyle = '#94A3B8';
        ctx.font = '11px Arial';
        ctx.fillText('BEFORE / AFTER READY', -70, 112);
        ctx.restore();

        // Bottom status pill
        ctx.fillStyle = 'rgba(8, 20, 29, 0.9)';
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(305, 458, 350, 38, 12);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#34D399';
        ctx.beginPath();
        ctx.arc(330, 477, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FDE68A';
        ctx.font = 'bold 13px Arial';
        ctx.fillText('LIVE VIRTUAL TRY-ON ACTIVE', 348, 482);
        } else if (projectId === 'handsign-ai') {
        // HANDSIGN AI - ASL COMPUTER VISION VISUAL
        const bg = ctx.createRadialGradient(480, 260, 20, 480, 270, 650);
        bg.addColorStop(0, '#172B32');
        bg.addColorStop(0.55, '#0B131B');
        bg.addColorStop(1, '#05080D');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        const pulse = 0.5 + Math.sin(time * 2) * 0.5;

        // Digital grid
        ctx.strokeStyle = 'rgba(56,189,248,0.08)';
        ctx.lineWidth = 1;
        for (let x = 0; x < W; x += 48) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
        }
        for (let y = 0; y < H; y += 48) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        }

        // Recognition panel
        ctx.fillStyle = 'rgba(15,23,42,0.9)';
        ctx.strokeStyle = 'rgba(56,189,248,0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(55, 85, 235, 345, 18);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#7DD3FC';
        ctx.font = 'bold 16px Arial';
        ctx.fillText('LIVE RECOGNITION', 78, 120);

        ctx.fillStyle = '#CBD5E1';
        ctx.font = '13px Arial';
        ctx.fillText('ASL ALPHABET DETECTION', 78, 151);

        ctx.fillStyle = 'rgba(56,189,248,0.13)';
        ctx.beginPath();
        ctx.roundRect(78, 175, 188, 125, 12);
        ctx.fill();

        ctx.fillStyle = '#F5A623';
        ctx.font = 'bold 76px Arial';
        ctx.fillText('A–Z', 111, 258);

        ctx.fillStyle = '#94A3B8';
        ctx.font = '12px Arial';
        ctx.fillText('21 HAND LANDMARKS', 80, 340);
        ctx.fillText('REAL-TIME TRACKING', 80, 370);

        // Central stylized 3D hand
        ctx.save();
        ctx.translate(480, 270 + Math.sin(time * 1.4) * 5);
        ctx.shadowColor = '#22D3EE';
        ctx.shadowBlur = 22;

        ctx.fillStyle = 'rgba(14,116,144,0.45)';
        ctx.strokeStyle = '#67E8F9';
        ctx.lineWidth = 3;

        // Palm
        ctx.beginPath();
        ctx.roundRect(-58, -22, 116, 125, 32);
        ctx.fill(); ctx.stroke();

        // Fingers
        const fingers = [
          { x: -47, y: -105, w: 25, h: 100 },
          { x: -16, y: -145, w: 25, h: 135 },
          { x: 15, y: -137, w: 25, h: 127 },
          { x: 46, y: -102, w: 25, h: 92 }
        ];

        fingers.forEach((f) => {
          ctx.beginPath();
          ctx.roundRect(f.x, f.y, f.w, f.h, 13);
          ctx.fill(); ctx.stroke();
        });

        // Thumb
        ctx.save();
        ctx.translate(-53, 12);
        ctx.rotate(-0.72);
        ctx.beginPath();
        ctx.roundRect(-14, -5, 29, 85, 14);
        ctx.fill(); ctx.stroke();
        ctx.restore();

        // Wrist
        ctx.fillStyle = 'rgba(14,116,144,0.35)';
        ctx.beginPath();
        ctx.roundRect(-36, 88, 72, 65, 15);
        ctx.fill(); ctx.stroke();

        // Landmark skeleton
        const joints = [
          [-35, 8], [-35, -35], [-35, -75], [-35, -105],
          [-5, -5], [-5, -55], [-5, -105], [-5, -145],
          [27, -5], [27, -55], [27, -100], [27, -137],
          [58, 5], [58, -40], [58, -75], [58, -102],
          [-55, 25], [-75, 0], [-92, -18], [-105, -35],
          [0, 85]
        ];

        ctx.strokeStyle = 'rgba(103,232,249,0.65)';
        ctx.lineWidth = 2;
        const links = [
          [0,1],[1,2],[2,3],[4,5],[5,6],[6,7],
          [8,9],[9,10],[10,11],[12,13],[13,14],[14,15],
          [16,17],[17,18],[18,19],[0,4],[4,8],[8,12],[0,20],[12,20]
        ];

        links.forEach(([a,b]) => {
          ctx.beginPath();
          ctx.moveTo(joints[a][0], joints[a][1]);
          ctx.lineTo(joints[b][0], joints[b][1]);
          ctx.stroke();
        });

        joints.forEach(([x,y], i) => {
          ctx.fillStyle = i % 3 === 0 ? '#F5A623' : '#A5F3FC';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(x, y, 4 + pulse * 1.2, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.restore();

        // Sentence output panel
        ctx.fillStyle = 'rgba(15,23,42,0.92)';
        ctx.strokeStyle = 'rgba(245,166,35,0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(690, 105, 220, 310, 17);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#F5A623';
        ctx.font = 'bold 15px Arial';
        ctx.fillText('SENTENCE OUTPUT', 715, 145);

        ctx.fillStyle = '#CBD5E1';
        ctx.font = '13px Arial';
        ctx.fillText('Recognized text', 715, 185);

        ctx.fillStyle = 'rgba(245,166,35,0.12)';
        ctx.beginPath();
        ctx.roundRect(710, 205, 180, 75, 10);
        ctx.fill();

        ctx.fillStyle = '#FDE68A';
        ctx.font = 'bold 21px Arial';
        ctx.fillText('HELLO!', 745, 250);

        ctx.fillStyle = '#67E8F9';
        ctx.font = '12px Arial';
        ctx.fillText('SMART FORMATTING', 715, 325);
        ctx.fillText('OFFLINE TEXT TO SPEECH', 715, 350);

        // Bottom status
        ctx.fillStyle = 'rgba(8,20,29,0.9)';
        ctx.strokeStyle = 'rgba(34,211,238,0.45)';
        ctx.beginPath();
        ctx.roundRect(300, 465, 360, 36, 10);
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#34D399';
        ctx.beginPath(); ctx.arc(325, 483, 5, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#CFFAFE';
        ctx.font = 'bold 13px Arial';
        ctx.fillText('HAND LANDMARK TRACKING ACTIVE', 342, 488);

       } else if (projectId === 'student-mgmt') {
        // ------------------------------------------------------------------
        // 4. STUDENT MANAGEMENT SYSTEM — MODERN ACADEMIC CONSOLE (AUTO-FIT)
        // ------------------------------------------------------------------
        const bg = ctx.createRadialGradient(W * 0.5, H * 0.46, 20, W * 0.5, H * 0.5, W * 0.68);
        bg.addColorStop(0, '#111E2D');
        bg.addColorStop(0.5, '#080F18');
        bg.addColorStop(1, '#04060A');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.07)';
        ctx.lineWidth = 1;
        for (let x = 0; x <= W; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
        for (let y = 0; y <= H; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

        // Scale down slightly so top, bottom & pill fit 100% inside card frame
        ctx.save();
        ctx.translate(W / 2, H / 2 - 4);
        ctx.scale(0.66, 0.66);
        ctx.translate(-W / 2, -H / 2 - 12);

        const fx = 130, fy = 78, fw = 700, fh = 348;
        ctx.fillStyle = 'rgba(14, 20, 30, 0.95)';
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.55)';
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, 22); ctx.fill(); ctx.stroke();

        // Top tech status chips
        ['C# BACKEND', 'SQL DATABASE', 'GIT SYNCED'].forEach((c, i) => {
          const col = i === 0 ? '#38BDF8' : i === 1 ? '#F5A623' : '#34D399';
          ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.strokeStyle = col;
          ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.roundRect(fx + 32 + i * 190, fy + 26, 170, 38, 10); ctx.fill(); ctx.stroke();
          ctx.fillStyle = col;
          ctx.font = 'bold 12px Arial';
          ctx.fillText(c, fx + 62 + i * 190, fy + 50);
        });

        // Left circular GPA gauge
        ctx.fillStyle = 'rgba(10, 16, 25, 0.9)';
        ctx.strokeStyle = 'rgba(255, 232, 194, 0.16)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(fx + 32, fy + 90, 260, 224, 16); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
        ctx.lineWidth = 14;
        ctx.beginPath(); ctx.arc(fx + 162, fy + 204, 68, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#F5A623';
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(fx + 162, fy + 204, 68, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (0.84 + Math.sin(time * 1.2) * 0.03)); ctx.stroke();
        ctx.fillStyle = '#F7F4EF';
        ctx.font = 'bold 26px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('8.14', fx + 162, fy + 208);
        ctx.fillStyle = '#34D399';
        ctx.font = 'bold 11px Arial';
        ctx.fillText('AVG SGPA', fx + 162, fy + 232);
        ctx.textAlign = 'left';

        // Right animated bar chart
        ctx.fillStyle = 'rgba(10, 16, 25, 0.9)';
        ctx.strokeStyle = 'rgba(255, 232, 194, 0.16)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(fx + 320, fy + 90, 348, 224, 16); ctx.fill(); ctx.stroke();
        [78, 125, 104, 148, 132, 162].forEach((h, i) => {
          const bx = fx + 356 + i * 48;
          const ah = h + Math.sin(time * 2 + i) * 8;
          const g = ctx.createLinearGradient(bx, fy + 290 - ah, bx, fy + 290);
          g.addColorStop(0, i === 5 ? '#F5A623' : '#22D3EE');
          g.addColorStop(1, 'rgba(15, 23, 42, 0.25)');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.roundRect(bx, fy + 290 - ah, 28, ah, 7); ctx.fill();
        });

        // Bottom status pill
        ctx.fillStyle = 'rgba(8, 20, 29, 0.92)';
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.5)';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.roundRect(295, 456, 370, 38, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#34D399';
        ctx.beginPath(); ctx.arc(321, 475, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FDE68A';
        ctx.font = 'bold 13px Arial';
        ctx.fillText('ACADEMIC ANALYTICS CONSOLE', 338, 480);

        ctx.restore();
      } else {
        // ------------------------------------------------------------------
        // 4. STUDENT MANAGEMENT SYSTEM
        // ------------------------------------------------------------------
        const bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 30, W * 0.5, H * 0.5, W * 0.68);
        bg.addColorStop(0, '#101C2C');
        bg.addColorStop(0.5, '#0B1018');
        bg.addColorStop(1, '#06070A');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        const floatY = Math.sin(time * 1.2) * 6;

        // Left 3D Stacked Relational Database Cylinders
        const drawCylinder = (cx, cy, rx, ry, h, accent) => {
          const bodyGrad = ctx.createLinearGradient(cx - rx, cy, cx + rx, cy);
          bodyGrad.addColorStop(0, '#0F172A');
          bodyGrad.addColorStop(0.45, accent);
          bodyGrad.addColorStop(1, '#090D16');
          ctx.fillStyle = bodyGrad;
          ctx.beginPath();
          ctx.ellipse(cx, cy + h, rx, ry, 0, 0, Math.PI);
          ctx.lineTo(cx - rx, cy);
          ctx.ellipse(cx, cy, rx, ry, 0, Math.PI, 0, true);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = 'rgba(56, 189, 248, 0.24)';
          ctx.strokeStyle = 'rgba(103, 232, 249, 0.72)';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        };

        drawCylinder(210, 340 + floatY * 0.4, 78, 22, 46, '#1E3A5F');
        drawCylinder(210, 274 + floatY * 0.6, 78, 22, 46, '#1B4B72');
        drawCylinder(210, 208 + floatY * 0.8, 78, 22, 46, '#235B88');

        // Luminous data pipes linking DB to floating 3D academic glass panel
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.65)';
        ctx.lineWidth = 2.2;
        [225, 290, 355].forEach((py, idx) => {
          ctx.beginPath();
          ctx.moveTo(290, py);
          ctx.bezierCurveTo(345, py, 355, 210 + idx * 55, 400, 210 + idx * 55);
          ctx.stroke();
        });

        // Right 3D Floating Glass Academic Dashboard Panel
        ctx.save();
        ctx.translate(615, 268 - floatY * 0.7);
        ctx.transform(1, -0.06, -0.05, 0.96, 0, 0);

        const panelGrad = ctx.createLinearGradient(-220, -160, 220, 160);
        panelGrad.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
        panelGrad.addColorStop(0.5, 'rgba(17, 22, 31, 0.88)');
        panelGrad.addColorStop(1, 'rgba(245, 166, 35, 0.16)');
        ctx.fillStyle = panelGrad;
        ctx.strokeStyle = 'rgba(103, 232, 249, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-220, -160, 440, 310, 20);
        ctx.fill();
        ctx.stroke();

        // Top Student Profile Cards inside Glass UI
        [0, 1, 2].forEach((c) => {
          const x = -195 + c * 136;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
          ctx.strokeStyle =
            c === 1 ? 'rgba(245, 166, 35, 0.65)' : 'rgba(56, 189, 248, 0.35)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(x, -135, 122, 92, 12);
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(x + 26, -104, 13, 0, Math.PI * 2);
          ctx.fillStyle = c === 1 ? '#F5A623' : '#38BDF8';
          ctx.fill();

          ctx.fillStyle = 'rgba(248, 250, 252, 0.75)';
          ctx.beginPath();
          ctx.roundRect(x + 48, -112, 58, 7, 3.5);
          ctx.fill();
          ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
          ctx.beginPath();
          ctx.roundRect(x + 48, -98, 42, 5, 2.5);
          ctx.fill();
          ctx.fillStyle =
            c === 1 ? 'rgba(245, 166, 35, 0.5)' : 'rgba(56, 189, 248, 0.4)';
          ctx.beginPath();
          ctx.roundRect(x + 14, -72, 94, 10, 5);
          ctx.fill();
        });

        // Bottom Academic Performance Bar Graph
        ctx.fillStyle = 'rgba(11, 16, 26, 0.85)';
        ctx.strokeStyle = 'rgba(255, 232, 194, 0.14)';
        ctx.beginPath();
        ctx.roundRect(-195, -22, 250, 148, 14);
        ctx.fill();
        ctx.stroke();

        [54, 86, 72, 104, 92, 116].forEach((bh, idx) => {
          const bx = -172 + idx * 36;
          const animH = bh + Math.sin(time * 2 + idx) * 6;
          const bGrad = ctx.createLinearGradient(bx, 112 - animH, bx, 112);
          bGrad.addColorStop(0, idx === 5 ? '#F5A623' : '#38BDF8');
          bGrad.addColorStop(1, 'rgba(15, 23, 42, 0.3)');
          ctx.fillStyle = bGrad;
          ctx.beginPath();
          ctx.roundRect(bx, 112 - animH, 20, animH, 5);
          ctx.fill();
        });

        // Circular Progress Ring Card
        ctx.fillStyle = 'rgba(11, 16, 26, 0.85)';
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.35)';
        ctx.beginPath();
        ctx.roundRect(72, -22, 128, 148, 14);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(136, 52, 38, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#F5A623';
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(136, 52, 38, -Math.PI / 2, Math.PI * 1.15);
        ctx.stroke();
        ctx.restore();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [projectId]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={`${projectId} 3D visualization`}
      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
    />
  );
}

/**
 * Drop-in wrapper used in the Featured Projects cards.
 */
export function ProjectThumbnail({ project }) {
  const [imgFailed, setImgFailed] = useState(true);

  if (project.image && !imgFailed) {
    return (
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0A0806] border-b border-[rgba(255,232,194,0.09)]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0806]/75 via-transparent to-transparent pointer-events-none" />
        <span className="absolute top-3.5 right-3.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#0A0806]/85 text-[#F5A623] border border-[#F5A623]/35 backdrop-blur-sm">
          {project.category}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#07080B] border-b border-[rgba(255,232,194,0.09)]">
      <Project3DCanvas projectId={project.id} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0806]/70 via-transparent to-transparent pointer-events-none" />
      <span className="absolute top-3.5 right-3.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#0A0806]/85 text-[#F5A623] border border-[#F5A623]/35 backdrop-blur-sm">
        {project.category}
      </span>
    </div>
  );
}

/**
 * Preview Grid showing all 4 exact animated 3D visuals.
 */
export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0806] text-[#F7F4EF] p-6 sm:p-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="space-y-1">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#F5A623]">
            EXACT EXTRACTED VISUAL SOURCE CODE
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            4 Animated 3D Project Visuals (HTML5 Canvas)
          </h1>
          <p className="text-sm text-[#A39A8E]">
            Live interactive preview of the exact code-generated visuals from App.jsx.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS_VISUAL_CONFIG.map((project) => (
            <div
              key={project.id}
              className="group rounded-2xl overflow-hidden bg-[#120F0B] border border-[rgba(255,232,194,0.12)]"
            >
              <ProjectThumbnail project={project} />
              <div className="p-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-[#F7F4EF]">{project.title}</h2>
                <code className="text-xs font-mono text-[#F5A623] bg-[#1A1510] px-2.5 py-1 rounded-md">
                  projectId=&quot;{project.id}&quot;
                </code>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

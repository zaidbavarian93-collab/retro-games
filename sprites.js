// 16-bit Pixel-Art Sprite & 8-College Campus Scenery Renderer for "الطريق إلى السراج"

const zaidHeadImg = new Image();
zaidHeadImg.src = 'assets/zaid-head.png';

const Sprites = {
  // Draw Hero: Zaid (Larger, super-clear real face + maroon leather biker jacket, black turtleneck, jeans, optional PhD cap)
  drawZaid(ctx, p, time) {
    ctx.save();
    const cx = Math.round(p.x + p.w / 2);
    const cy = Math.round(p.y + p.h);

    if (p.invuln > 0 && Math.floor(time * 20) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }

    ctx.translate(cx, cy);
    if (p.facing < 0) ctx.scale(-1, 1);

    const walk = Math.abs(p.vx) > 20 && p.onGround ? Math.sin(time * 16) : 0;
    const legA = Math.round(walk * 6);
    const legB = -legA;
    const bob = p.onGround ? Math.abs(Math.round(walk * 2)) : -2;

    // Ground shadow
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.fillRect(-18, -3, 36, 6);

    // PhD Aura glow
    if (p.hasPhd) {
      ctx.save();
      ctx.globalAlpha = 0.22 + 0.1 * Math.sin(time * 6);
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.ellipse(0, -38, 28, 40, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Legs (Dark blue jeans)
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(-11 + legA, -22, 9, 16);
    ctx.fillRect(2 + legB, -22, 9, 16);
    // Jean highlights
    ctx.fillStyle = '#2b5282';
    ctx.fillRect(-9 + legA, -20, 3, 12);
    ctx.fillRect(4 + legB, -20, 3, 12);
    // Sneakers (Black with grey sole)
    ctx.fillStyle = '#111827';
    ctx.fillRect(-13 + legA, -7, 12, 7);
    ctx.fillRect(2 + legB, -7, 12, 7);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(-12 + legA, -2, 10, 2);
    ctx.fillRect(3 + legB, -2, 10, 2);

    // Torso: Burgundy/Maroon Leather Biker Jacket + Black Turtleneck
    const ty = -48 - bob;
    ctx.fillStyle = '#7f1d2d';
    ctx.fillRect(-17, ty, 34, 27);
    // Quilted leather shoulder ribs
    ctx.fillStyle = '#9f2a3c';
    ctx.fillRect(-17, ty, 9, 7);
    ctx.fillRect(8, ty, 9, 7);
    ctx.fillStyle = '#5c121e';
    ctx.fillRect(-17, ty + 2, 9, 2);
    ctx.fillRect(8, ty + 2, 9, 2);
    // Black turtleneck center
    ctx.fillStyle = '#14171f';
    ctx.fillRect(-6, ty - 2, 12, 29);
    // Silver diagonal chest zippers
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(-13, ty + 8, 6, 2);
    ctx.fillRect(7, ty + 8, 6, 2);

    // Back arm
    ctx.fillStyle = '#6b1725';
    ctx.fillRect(-20, ty + 5, 5, 14);

    // Front arm holding weapon
    const recoil = p.shootTimer > 0 ? -4 : 0;
    ctx.fillStyle = '#7f1d2d';
    ctx.fillRect(9 + recoil, ty + 6, 13, 8);
    ctx.fillStyle = '#9f2a3c';
    ctx.fillRect(10 + recoil, ty + 6, 11, 3);
    // Hand
    ctx.fillStyle = '#e6b18a';
    ctx.fillRect(21 + recoil, ty + 7, 6, 6);

    // Equipped weapon in hand (with HIGH-CONTRAST glowing aura!)
    ctx.save();
    if (p.weapon === 'truth') {
      ctx.fillStyle = 'rgba(255, 46, 136, 0.35)';
      ctx.beginPath(); ctx.arc(31 + recoil, ty + 7, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#05060a';
      ctx.fillRect(24 + recoil, ty + 3, 14, 9);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(25 + recoil, ty + 4, 12, 7);
      ctx.fillStyle = '#ff2e88';
      ctx.fillRect(28 + recoil, ty + 5, 7, 4);
    } else if (p.weapon === 'slipper') {
      const col = p.hasPhd ? '#ffd000' : '#00e5ff';
      ctx.fillStyle = p.hasPhd ? 'rgba(255, 208, 0, 0.35)' : 'rgba(0, 229, 255, 0.35)';
      ctx.beginPath(); ctx.arc(31 + recoil, ty + 6, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#05060a';
      ctx.fillRect(23 + recoil, ty + 1, 15, 10);
      ctx.fillStyle = col;
      ctx.fillRect(24 + recoil, ty + 2, 13, 8);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(26 + recoil, ty + 4, 9, 4);
    } else if (p.weapon === 'money') {
      ctx.fillStyle = 'rgba(0, 255, 102, 0.35)';
      ctx.beginPath(); ctx.arc(31 + recoil, ty + 6, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#05060a';
      ctx.fillRect(23 + recoil, ty + 2, 15, 10);
      ctx.fillStyle = '#00ff66';
      ctx.fillRect(24 + recoil, ty + 3, 13, 8);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(29 + recoil, ty + 3, 3, 8);
    }
    ctx.restore();

    // Head: Crisp, unmistakable real face of Zaid!
    const headW = 30;
    const headH = 34;
    const hx = -headW / 2;
    const hy = ty - headH + 4;

    if (zaidHeadImg.complete && zaidHeadImg.naturalWidth > 0) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(zaidHeadImg, hx, hy, headW, headH);
      ctx.restore();
    } else {
      // Fallback pixel face
      ctx.fillStyle = '#eab68d';
      ctx.fillRect(-11, hy + 4, 22, 24);
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(-11, hy + 2, 22, 6);
      ctx.fillStyle = '#292524';
      ctx.fillRect(-11, hy + 20, 22, 8);
    }

    // PhD Graduation Cap on top of Zaid's real head!
    if (p.hasPhd) {
      ctx.fillStyle = '#111827';
      ctx.fillRect(-18, hy - 5, 36, 5);
      ctx.fillRect(-10, hy - 1, 20, 4);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-17, hy, 3, 10);
      ctx.fillRect(-18, hy + 9, 5, 4);
    }

    // Dizzy stars when knocked down waiting for Saif Qasim!
    if (p.isDown) {
      for (let s = 0; s < 3; s++) {
        const ang = time * 6 + s * ((Math.PI * 2) / 3);
        const sx = Math.cos(ang) * 18;
        const sy = hy - 12 + Math.sin(ang) * 5;
        ctx.fillStyle = '#facc15';
        ctx.fillRect(sx - 2, sy - 2, 5, 5);
      }
    }

    ctx.restore();
  },

  // Draw Saif Qasim (Heroic friend running in with a steaming hot meal from "مطعم النادي"!)
  drawSaifQasim(ctx, s, time) {
    ctx.save();
    const cx = Math.round(s.x);
    const cy = Math.round(s.y);
    ctx.translate(cx, cy);

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.fillRect(-18, -3, 36, 6);

    const walk = Math.abs(s.vx) > 10 ? Math.sin(time * 20) * 6 : 0;
    const dir = s.facing >= 0 ? 1 : -1;

    ctx.save();
    ctx.scale(dir, 1);

    // Legs (dark trousers + white sneakers)
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-10 + walk, -22, 8, 16);
    ctx.fillRect(2 - walk, -22, 8, 16);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-11 + walk, -7, 10, 7);
    ctx.fillRect(2 - walk, -7, 10, 7);

    // Torso (Sharp royal-blue jacket + white shirt)
    const ty = -48;
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(-15, ty, 30, 27);
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(-15, ty, 8, 7);
    ctx.fillRect(7, ty, 8, 7);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-5, ty, 10, 26);

    // Arm holding the steaming Al-Nadi Restaurant Meal Tray!
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(10, ty + 6, 13, 8);
    ctx.fillStyle = '#e6b18a';
    ctx.fillRect(22, ty + 7, 6, 6);

    if (s.hasMeal) {
      // Golden Silver Tray + Hot Meal Box from "مطعم النادي"
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(18, ty + 3, 28, 4);
      // Meal box / Grilled kebab & rice platter
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(20, ty - 11, 24, 14);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(22, ty - 9, 20, 4);
      ctx.fillStyle = '#78350f'; // grilled skewers
      ctx.fillRect(23, ty - 4, 18, 3);
      // Animated rising pixel steam!
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      const st1 = Math.floor(time * 12) % 8;
      ctx.fillRect(25, ty - 16 - st1, 3, 5);
      ctx.fillRect(32, ty - 19 - ((st1 + 4) % 8), 3, 5);
      ctx.fillRect(38, ty - 15 - st1, 3, 5);
    }

    // Head (Friendly smiling 16-bit portrait)
    const hy = ty - 22;
    ctx.fillStyle = '#eab68d';
    ctx.fillRect(-11, hy, 22, 22);
    // Stylish dark hair
    ctx.fillStyle = '#18181b';
    ctx.fillRect(-12, hy - 3, 24, 7);
    ctx.fillRect(-12, hy, 3, 8);
    // Neat beard
    ctx.fillStyle = '#27272a';
    ctx.fillRect(-11, hy + 15, 22, 7);
    // Eyes
    ctx.fillStyle = '#111827';
    ctx.fillRect(-5, hy + 8, 3, 3);
    ctx.fillRect(4, hy + 8, 3, 3);
    // Big heroic smile
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-3, hy + 16, 8, 3);

    ctx.restore();

    // Name Tag Badge
    ctx.font = 'bold 12px Cairo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(29, 78, 216, 0.95)';
    ctx.fillRect(-44, -92, 88, 19);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-44, -92, 88, 19);
    ctx.fillStyle = '#fef08a';
    ctx.fillText('سيف قاسم 🍽️', 0, -78);

    // Speech Bubble
    if (s.speech) {
      ctx.font = 'bold 13px Cairo, sans-serif';
      const tw = ctx.measureText(s.speech).width + 18;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 2;
      ctx.fillRect(-tw / 2, -122, tw, 23);
      ctx.strokeRect(-tw / 2, -122, tw, 23);
      ctx.fillStyle = '#0f172a';
      ctx.fillText(s.speech, 0, -106);
    }

    ctx.restore();
  },

  // Draw the 3 Projectiles + Enemy Waves
  drawProjectile(ctx, b, time) {
    ctx.save();
    ctx.translate(Math.round(b.x), Math.round(b.y));

    if (b.kind === 'truth') {
      const flap = Math.sin(time * 28) * 5;
      // Luminous high-contrast rose-white beacon glow against dark noir world
      ctx.fillStyle = 'rgba(255, 46, 136, 0.42)';
      ctx.beginPath();
      ctx.arc(0, 0, 21, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.stroke();

      // White Angel Wings with crisp dark outline
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.lineTo(-19, -11 + flap);
      ctx.lineTo(-16, 4 + flap * 0.5);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(4, 0);
      ctx.lineTo(19, -11 + flap);
      ctx.lineTo(16, 4 + flap * 0.5);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-14, -5 + flap * 0.6, 6, 2);
      ctx.fillRect(8, -5 + flap * 0.6, 6, 2);

      // Crisp outlined Pixel Heart
      ctx.fillStyle = '#ff2e88';
      ctx.fillRect(-7, -6, 6, 6);
      ctx.fillRect(1, -6, 6, 6);
      ctx.fillRect(-8, -2, 16, 6);
      ctx.fillRect(-6, 4, 12, 3);
      ctx.fillRect(-2, 7, 4, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-5, -4, 2, 2);
    } else if (b.kind === 'slipper') {
      const golden = b.powered;
      // High-contrast kinetic halo ring
      ctx.fillStyle = golden ? 'rgba(255, 208, 0, 0.35)' : 'rgba(0, 229, 255, 0.35)';
      ctx.beginPath();
      ctx.arc(0, 0, 19, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(time * 24 * (b.vx >= 0 ? 1 : -1));
      // Bold black border for razor-sharp readability
      ctx.fillStyle = '#05060a';
      ctx.fillRect(-16, -8, 32, 16);
      ctx.fillStyle = golden ? '#ffd000' : '#00e5ff';
      ctx.fillRect(-14, -6, 28, 12);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-11, -4, 22, 8);
      ctx.fillStyle = golden ? '#92400e' : '#0f172a';
      ctx.fillRect(4, -1, 6, 2);
      ctx.fillRect(-5, -5, 10, 2);
      ctx.fillRect(-5, 3, 10, 2);
      ctx.fillRect(-7, -4, 3, 8);
    } else if (b.kind === 'money') {
      // Neon-green high-contrast money glow
      ctx.fillStyle = 'rgba(0, 255, 102, 0.35)';
      ctx.beginPath();
      ctx.arc(0, 0, 19, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(Math.sin(time * 18) * 0.25);
      ctx.fillStyle = '#05060a';
      ctx.fillRect(-14, -9, 28, 18);
      ctx.fillStyle = '#00ff66';
      ctx.fillRect(-12, -7, 24, 14);
      ctx.fillStyle = '#14532d';
      ctx.fillRect(-10, -5, 20, 10);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-2, -7, 4, 14);
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('$', -6, 4);
      ctx.fillText('$', 6, 4);
    } else if (b.kind === 'enemy_wave') {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(0, 0, 9 + Math.sin(time * 20) * 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 12px Cairo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('!', 0, 4);
    }

    ctx.restore();
  },

  // Draw NPCs, Regular Enemies, College Dean Bosses, and Final Dictator Boss
  drawEntity(ctx, e, time) {
    ctx.save();
    const cx = Math.round(e.x + e.w / 2);
    const cy = Math.round(e.y + e.h);

    if (e.flash > 0) ctx.globalAlpha = 0.6;

    ctx.translate(cx, cy);
    const dir = e.facing >= 0 ? 1 : -1;
    const isBig = e.isBoss;

    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(isBig ? -24 : -15, -3, isBig ? 48 : 30, 5);

    const walk = Math.abs(e.vx) > 10 ? Math.sin(time * 12 + e.seed) * 4 : 0;
    const tremble = (e.type === 'oppressed' || e.type === 'dean_oppressed') && !e.rescued
      ? Math.sin(time * 35 + e.seed) * 1.8 : 0;

    ctx.save();
    ctx.translate(tremble, 0);
    ctx.scale(dir, 1);

    if (e.type === 'oppressed') {
      ctx.fillStyle = '#334155';
      ctx.fillRect(-8 + walk, -16, 6, 14);
      ctx.fillRect(2 - walk, -16, 6, 14);
      ctx.fillStyle = e.rescued ? '#38bdf8' : '#64748b';
      ctx.fillRect(-11, -34, 22, 19);
      ctx.fillStyle = e.rescued ? '#facc15' : '#475569';
      ctx.fillRect(-2, -33, 4, 11);
      ctx.fillStyle = '#e7b58c';
      ctx.fillRect(-8, -49, 16, 15);
      ctx.fillStyle = '#3f3f46';
      ctx.fillRect(-8, -51, 16, 4);
      ctx.fillStyle = '#111827';
      ctx.fillRect(-4, -44, 3, 3);
      ctx.fillRect(3, -44, 3, 3);
      if (e.rescued) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-3, -38, 7, 3);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, -56, 9, 3, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#111827';
        ctx.fillRect(-3, -38, 6, 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(9, -48 + (Math.floor(time * 8) % 4), 3, 5);
      }
    } else if (e.type === 'oppressor') {
      ctx.fillStyle = '#18181b';
      ctx.fillRect(-9 + walk, -17, 7, 15);
      ctx.fillRect(2 - walk, -17, 7, 15);
      ctx.fillStyle = '#27272a';
      ctx.fillRect(-12, -37, 24, 21);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-12, -32, 24, 4);
      ctx.fillStyle = '#52525b';
      ctx.fillRect(11, -34, 4, 16);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(11, -36, 4, 4);
      ctx.fillStyle = '#d9a077';
      ctx.fillRect(-8, -52, 16, 15);
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(-10, -56, 20, 5);
      ctx.fillStyle = '#111827';
      ctx.fillRect(-8, -52, 19, 3);
      ctx.fillStyle = '#09090b';
      ctx.fillRect(-7, -47, 15, 4);
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(-3, -40, 7, 2);
    } else if (e.type === 'mercenary') {
      const ally = e.converted;
      ctx.fillStyle = ally ? '#14532d' : '#1e1b4b';
      ctx.fillRect(-8 + walk, -17, 6, 15);
      ctx.fillRect(2 - walk, -17, 6, 15);
      ctx.fillStyle = ally ? '#16a34a' : '#312e81';
      ctx.fillRect(-12, -37, 24, 21);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-4, -36, 8, 4);
      ctx.fillRect(-2, -32, 4, 9);
      ctx.fillStyle = ally ? '#facc15' : '#78350f';
      ctx.fillRect(11, -24, 10, 9);
      ctx.fillStyle = '#e5b186';
      ctx.fillRect(-8, -52, 16, 15);
      ctx.fillStyle = '#18181b';
      ctx.fillRect(-9, -55, 18, 5);
      ctx.fillStyle = ally ? '#14532d' : '#15803d';
      ctx.fillRect(-5, -47, 4, 4);
      ctx.fillRect(2, -47, 4, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-3, -40, 7, 2);
    } else if (e.isBoss && e.type !== 'boss') {
      // COLLEGE DEAN BOSSES (Large 16-bit Bosses themed to their college!)
      const stomp = Math.sin(time * 7) * 2;
      const coatColor =
        e.type === 'dean_good' ? '#1e3a8a' :
        e.type === 'dean_oppressed' ? (e.rescued ? '#0ea5e9' : '#f1f5f9') :
        e.type === 'dean_mercenary' ? (e.converted ? '#16a34a' : '#4c1d95') :
        '#18181b'; // dean_loyalist (Law judge robe)

      // Legs
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-15 + stomp, -24, 11, 22);
      ctx.fillRect(4 - stomp, -24, 11, 22);
      // Robe / Suit / Medical Lab Coat
      ctx.fillStyle = coatColor;
      ctx.fillRect(-23, -64, 46, 42);
      // Specialty Accents
      if (e.type === 'dean_good') {
        // Gold tie & warm aura
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-4, -62, 8, 22);
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, -96, 16, 4, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (e.type === 'dean_oppressed') {
        // Medical/Pharmacy/Dental white coat + blue stethoscope
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(-10, -62, 4, 18);
        ctx.fillRect(6, -62, 4, 18);
        ctx.fillRect(-10, -46, 20, 4);
      } else if (e.type === 'dean_mercenary') {
        // Gold chain + giant briefcase
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-10, -60, 20, 5);
        ctx.fillRect(-4, -55, 8, 12);
        ctx.fillStyle = '#b45309';
        ctx.fillRect(22, -40, 14, 12);
      } else if (e.type === 'dean_loyalist') {
        // Law crimson sash + giant Judge Gavel!
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-23, -64, 46, 9);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(22, -56, 6, 26);
        ctx.fillStyle = '#b45309';
        ctx.fillRect(16, -62, 18, 9);
      }

      // Head
      ctx.fillStyle = '#e5b186';
      ctx.fillRect(-14, -86, 28, 22);
      // Hair / Hardhat (Engineering) / Judge Cap
      if (e.collegeTheme === 'engineering') {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-17, -94, 34, 10);
      } else if (e.type === 'dean_loyalist') {
        ctx.fillStyle = '#7f1d1d';
        ctx.fillRect(-17, -94, 34, 9);
      } else {
        ctx.fillStyle = '#334155';
        ctx.fillRect(-14, -91, 28, 7);
      }
      // Eyes
      ctx.fillStyle = e.type === 'dean_mercenary' ? '#16a34a' : '#111827';
      ctx.fillRect(-8, -79, 5, 5);
      ctx.fillRect(3, -79, 5, 5);
      // Expression
      if (e.type === 'dean_good' || e.rescued || e.converted) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-6, -70, 12, 4);
      } else if (e.type === 'dean_oppressed') {
        ctx.fillStyle = '#111827';
        ctx.fillRect(-5, -70, 10, 3);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(15, -82 + (Math.floor(time * 8) % 5), 4, 7);
      } else {
        ctx.fillStyle = '#7f1d1d';
        ctx.fillRect(-6, -70, 12, 3);
      }
    } else if (e.type === 'boss') {
      // STAGE 8 FINAL BOSS: THE DICTATOR
      const stomp = Math.sin(time * 8) * 3;
      ctx.fillStyle = '#18181b';
      ctx.fillRect(-20 + stomp, -26, 14, 24);
      ctx.fillRect(6 - stomp, -26, 14, 24);
      ctx.fillStyle = '#3f3f46';
      ctx.fillRect(-28, -68, 56, 44);
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(-28, -68, 56, 10);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-20, -54, 6, 6);
      ctx.fillRect(-11, -54, 6, 6);
      ctx.fillRect(-2, -54, 6, 6);
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(24, -52);
      ctx.lineTo(44, -62);
      ctx.lineTo(44, -40);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(42, -62, 4, 22);
      ctx.fillStyle = '#d99b72';
      ctx.fillRect(-16, -92, 32, 24);
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(-22, -104, 44, 12);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-4, -101, 8, 6);
      ctx.fillStyle = '#111827';
      ctx.fillRect(-18, -92, 38, 4);
      ctx.fillStyle = '#09090b';
      ctx.fillRect(-13, -84, 26, 6);
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(-8, -74, 16, 5);
    }

    ctx.restore();

    // Overhead Role Tag
    if (!e.rescued) {
      const bobIcon = Math.sin(time * 5 + e.seed) * 3;
      const topY = isBig ? -108 : -64;
      ctx.font = 'bold 12px Cairo, sans-serif';
      ctx.textAlign = 'center';

      let bg = null, fg = '#ffffff', txt = '';
      if (e.type === 'oppressed') { bg = 'rgba(14,165,233,0.92)'; txt = 'مغلوب 💧'; }
      else if (e.type === 'oppressor') { bg = 'rgba(220,38,38,0.92)'; txt = 'ظالم 😠'; }
      else if (e.type === 'mercenary') {
        bg = e.converted ? 'rgba(22,163,74,0.95)' : 'rgba(202,138,4,0.95)';
        fg = e.converted ? '#fef08a' : '#111827';
        txt = e.converted ? 'حليف! 🤝' : 'كلب فلوس $';
      } else if (e.type === 'dean_good') { bg = 'rgba(22,163,74,0.95)'; txt = 'زعيم طيّب ♥'; }
      else if (e.type === 'dean_oppressed') { bg = 'rgba(14,165,233,0.95)'; txt = 'زعيم مغلوب 💧'; }
      else if (e.type === 'dean_mercenary') {
        bg = e.converted ? 'rgba(22,163,74,0.95)' : 'rgba(202,138,4,0.95)';
        fg = e.converted ? '#fef08a' : '#111827';
        txt = e.converted ? 'زعيم حليف! 🤝' : 'زعيم كلب فلوس $';
      } else if (e.type === 'dean_loyalist') { bg = 'rgba(185,28,28,0.95)'; txt = 'زعيم تابع للديكتاتور ⚖️'; }

      if (bg) {
        const w = Math.max(64, ctx.measureText(txt).width + 14);
        ctx.fillStyle = bg;
        ctx.fillRect(-w / 2, topY - 14 + bobIcon, w, 18);
        ctx.fillStyle = fg;
        ctx.fillText(txt, 0, topY - 1 + bobIcon);
      }
    }

    // Mini HP bar for regular enemies
    if (e.hp < e.maxHp && e.hp > 0 && !e.isBoss) {
      const bw = 34;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-bw / 2, -57, bw, 5);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-bw / 2 + 1, -56, Math.max(0, (bw - 2) * (e.hp / e.maxHp)), 3);
    }

    // Speech bubble
    if (e.speech && e.speechTimer > 0) {
      ctx.font = 'bold 12px Cairo, sans-serif';
      const tw = ctx.measureText(e.speech).width + 16;
      const by = isBig ? -136 : -88;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.fillRect(-tw / 2, by - 16, tw, 21);
      ctx.strokeRect(-tw / 2, by - 16, tw, 21);
      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.fillText(e.speech, 0, by - 1);
    }

    ctx.restore();
  },

  // Draw Collectibles
  drawPickup(ctx, item, time) {
    ctx.save();
    const bob = Math.sin(time * 5 + item.x * 0.05) * 4;
    const cx = Math.round(item.x);
    const cy = Math.round(item.y + bob);
    ctx.translate(cx, cy);

    if (item.kind === 'phd_scroll') {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.28)';
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(-12, -8, 24, 16);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-3, -9, 6, 18);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-14, -9, 4, 18);
      ctx.fillRect(10, -9, 4, 18);
      ctx.font = 'bold 11px Cairo, sans-serif';
      ctx.fillStyle = '#fef08a';
      ctx.textAlign = 'center';
      ctx.fillText('بحث دكتوراه 🎓', 0, -16);
    } else if (item.kind === 'investor_share') {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.beginPath();
      ctx.arc(0, -10, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-10, -16, 20, 20);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-3, -15, 6, 12);
      ctx.fillStyle = '#eab68d';
      ctx.fillRect(-7, -30, 14, 14);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(10, -20, 12, 14);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(12, -17, 8, 2);
      ctx.fillRect(12, -13, 8, 2);
      ctx.font = 'bold 12px Cairo, sans-serif';
      ctx.fillStyle = '#7dd3fc';
      ctx.textAlign = 'center';
      ctx.fillText(`مستثمر (+${item.shareGain}% / $${item.cost})`, 0, -36);
    } else if (item.kind === 'cash') {
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(-10, -6, 20, 12);
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(-8, -4, 16, 8);
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('$', 0, 3);
    } else if (item.kind === 'tea') {
      ctx.fillStyle = 'rgba(248, 113, 113, 0.25)';
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-6, -8, 12, 14);
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(-4, -5, 8, 9);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-9, 6, 18, 3);
      ctx.font = 'bold 10px Cairo, sans-serif';
      ctx.fillStyle = '#fecaca';
      ctx.textAlign = 'center';
      ctx.fillText('شاي عراقي ♥', 0, -13);
    }

    ctx.restore();
  },

  // 16-bit Pixel-Art Logo of Al-Siraj Private University
  drawAlSirajLogo16Bit(ctx, cx, cy, scale = 1) {
    ctx.save();
    ctx.translate(Math.round(cx), Math.round(cy));
    ctx.scale(scale, scale);

    const gold = '#c6a273';
    const goldLight = '#e5c799';
    const outline = '#5c4427';
    const white = '#f8fafc';

    const rows = [
      [-26, 2], [-24, 4], [-22, 6], [-20, 8], [-18, 12],
      [-16, 16], [-14, 20], [-12, 22], [-10, 22], [-8, 22],
      [-6, 22], [-4, 22], [-2, 22], [0, 22], [2, 22], [4, 22]
    ];

    ctx.fillStyle = outline;
    for (const [ry, hw] of rows) ctx.fillRect(-hw - 2, ry - 1, (hw + 2) * 2, 4);
    ctx.fillStyle = gold;
    for (const [ry, hw] of rows) ctx.fillRect(-hw, ry, hw * 2, 2);

    ctx.fillStyle = goldLight;
    ctx.fillRect(-4, -22, 2, 10);
    ctx.fillRect(2, -22, 2, 10);

    ctx.fillStyle = white;
    ctx.fillRect(-1, -26, 2, 16);
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(-6 - i * 2, -14 - i, 2, 2);
      ctx.fillRect(4 + i * 2, -14 - i, 2, 2);
      ctx.fillRect(-10 - i * 2, -6 - i, 2, 2);
      ctx.fillRect(8 + i * 2, -6 - i, 2, 2);
      ctx.fillRect(-12 - i * 2, 0 - Math.floor(i * 0.5), 2, 2);
      ctx.fillRect(10 + i * 2, 0 - Math.floor(i * 0.5), 2, 2);
    }

    ctx.fillStyle = white;
    ctx.fillRect(-12, -8, 24, 12);
    ctx.fillRect(-10, -11, 20, 4);
    ctx.fillRect(-6, -13, 12, 2);

    ctx.fillStyle = gold;
    ctx.fillRect(-10, -6, 20, 10);
    ctx.fillRect(-8, -9, 16, 4);
    ctx.fillRect(-5, -11, 10, 2);
    ctx.fillStyle = goldLight;
    ctx.fillRect(-6, -8, 6, 3);

    ctx.fillStyle = outline;
    ctx.fillRect(-23, 5, 46, 10);
    ctx.fillStyle = white;
    ctx.fillRect(-21, 7, 19, 3);
    ctx.fillRect(-19, 6, 13, 2);
    ctx.fillRect(-21, 11, 19, 2);
    ctx.fillRect(2, 7, 19, 3);
    ctx.fillRect(6, 6, 13, 2);
    ctx.fillRect(2, 11, 19, 2);
    ctx.fillStyle = outline;
    ctx.fillRect(-2, 8, 4, 8);
    ctx.fillStyle = gold;
    ctx.fillRect(-1, 12, 2, 3);

    ctx.restore();
  },

  // 8 Distinct DARK NOIR College-Themed 16-bit Parallax Backgrounds!
  drawBackground(ctx, stageIdx, camX, W, H, time) {
    const THEMES = [
      // 0: Admin & Economics (Dark Emerald Noir)
      { name: 'كلية الإدارة والاقتصاد', sky: ['#050c0a', '#0f241d', '#1d3a2f'], wall: '#4d4a43', trim: '#a16207', glass: '#071c16', glassLight: '#10b981', lawn: '#132a1c', prop: 'econ', weather: 'rain' },
      // 1: Engineering Tech (Smoky Industrial Steel Noir)
      { name: 'كلية التقنيات الهندسية', sky: ['#060b14', '#101f36', '#1e2f4a'], wall: '#474f5c', trim: '#b45309', glass: '#0b162b', glassLight: '#38bdf8', lawn: '#1b202b', prop: 'eng', weather: 'rain' },
      // 2: Health & Medical Tech (Cold Midnight Hospital Noir)
      { name: 'كلية التقنيات الصحية والطبية', sky: ['#050e14', '#0d2633', '#163b4d'], wall: '#55606b', trim: '#0284c7', glass: '#091b24', glassLight: '#22d3ee', lawn: '#112921', prop: 'health', weather: 'rain' },
      // 3: College of Science (Shadow Lab Indigo Noir)
      { name: 'كلية العلوم', sky: ['#070514', '#161033', '#261b52'], wall: '#4b4657', trim: '#6d28d9', glass: '#110c29', glassLight: '#a855f7', lawn: '#14241c', prop: 'science', weather: 'rain' },
      // 4: College of Pharmacy (Dark Apothecary Noir)
      { name: 'كلية الصيدلة', sky: ['#040f0b', '#0b291e', '#144030'], wall: '#4d5953', trim: '#047857', glass: '#061f16', glassLight: '#34d399', lawn: '#10291c', prop: 'pharmacy', weather: 'rain' },
      // 5: College of Dentistry (Stark Moonlight Clinic Noir)
      { name: 'كلية طب الأسنان', sky: ['#060d17', '#11253d', '#1d3a59'], wall: '#5b6470', trim: '#0369a1', glass: '#0a1829', glassLight: '#7dd3fc', lawn: '#15291e', prop: 'dentistry', weather: 'rain' },
      // 6: College of Law (Blood-Crimson Courtroom Noir)
      { name: 'كلية القانون', sky: ['#0f0507', '#2b0d12', '#4a151c'], wall: '#574a3e', trim: '#991b1b', glass: '#1f070a', glassLight: '#f59e0b', lawn: '#1c2414', prop: 'law', weather: 'embers' },
      // 7: Presidency Building (Dystopian Storm & Crimson Dusk)
      { name: 'رئاسة جامعة السراج', sky: ['#07040d', '#1e0b1f', '#4c1118'], wall: '#635847', trim: '#7f1d1d', glass: '#0e131f', glassLight: '#facc15', lawn: '#172614', prop: 'presidency', weather: 'embers' }
    ];

    const th = THEMES[stageIdx] || THEMES[0];

    // 1. Sky
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, th.sky[0]);
    sky.addColorStop(0.58, th.sky[1]);
    sky.addColorStop(1, th.sky[2]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Clouds / Tech Grid
    if (th.prop === 'eng' || th.prop === 'science') {
      ctx.strokeStyle = 'rgba(255,255,255,0.09)';
      ctx.lineWidth = 1;
      for (let gx = -(camX * 0.15) % 40; gx < W; gx += 40) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 260); ctx.stroke();
      }
      for (let gy = 20; gy < 260; gy += 40) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }
    } else {
      ctx.fillStyle = stageIdx === 7 ? 'rgba(255,220,180,0.45)' : 'rgba(255,255,255,0.68)';
      for (let i = 0; i < 6; i++) {
        const cx = ((i * 230 - camX * 0.12) % (W + 180) + (W + 180)) % (W + 180) - 90;
        const cy = 38 + (i % 3) * 28;
        ctx.fillRect(cx, cy, 72, 15);
        ctx.fillRect(cx + 14, cy - 9, 44, 11);
      }
    }

    // 2. Stage 8 Presidency Building OR Stages 1-7 Specialty College Buildings
    if (th.prop === 'presidency') {
      const px = W / 2 - 260;
      const py = 185;
      ctx.fillStyle = '#d4c3a3';
      ctx.fillRect(px - 100, py + 45, 720, 195);
      ctx.fillStyle = '#e2d2b5';
      ctx.fillRect(px + 130, py, 260, 240);
      // 16-bit Al-Siraj Crest
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(px + 216, py + 6, 88, 60);
      ctx.strokeStyle = '#5c4427';
      ctx.lineWidth = 2;
      ctx.strokeRect(px + 216, py + 6, 88, 60);
      this.drawAlSirajLogo16Bit(ctx, px + 260, py + 37, 0.95);
      ctx.fillStyle = '#5c4427';
      ctx.font = 'bold 11px Cairo, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('رئاسة جامعة السراج الأهلية', px + 260, py + 81);

      ctx.fillStyle = '#c4b08b';
      [148, 182, 318, 352].forEach(ox => ctx.fillRect(px + ox, py + 35, 18, 200));
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(px + 225, py + 105, 70, 130);
      ctx.beginPath();
      ctx.arc(px + 260, py + 105, 35, Math.PI, 0);
      ctx.fill();
      for (let a = 0; a < 3; a++) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(px - 75 + a * 62, py + 120, 38, 110);
        ctx.fillRect(px + 415 + a * 62, py + 120, 38, 110);
      }
      // 3 Waving Iraqi Flags
      [180, 480, 780].forEach((fx, idx) => {
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(fx, 85, 5, 340);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(fx - 2, 80, 9, 7);
        for (let s = 0; s < 8; s++) {
          const wave = Math.sin(time * 7 + s * 0.6 + idx) * 3;
          const sx = fx + 5 + s * 8;
          const sy = 90 + wave;
          ctx.fillStyle = '#ce1126'; ctx.fillRect(sx, sy, 9, 11);
          ctx.fillStyle = '#ffffff'; ctx.fillRect(sx, sy + 11, 9, 11);
          ctx.fillStyle = '#000000'; ctx.fillRect(sx, sy + 22, 9, 11);
          if (s >= 2 && s <= 5) { ctx.fillStyle = '#007a3d'; ctx.fillRect(sx + 1, sy + 14, 7, 4); }
        }
      });
    } else {
      // College Campus Buildings with Al-Siraj 16-bit Crest + Specialty Theme Props!
      const bShift = -(camX * 0.35) % 440;
      for (let bx = bShift - 440; bx < W + 440; bx += 440) {
        const by = 185;
        ctx.fillStyle = th.wall;
        ctx.fillRect(bx, by, 380, 235);
        ctx.fillStyle = th.trim;
        ctx.fillRect(bx, by, 380, 8);
        for (let r = 0; r < 3; r++) ctx.fillRect(bx, by + 68 * r + 62, 380, 3);

        // Center Glass Curtain Wall
        ctx.fillStyle = th.glass;
        ctx.fillRect(bx + 150, by + 6, 80, 229);
        ctx.fillStyle = th.glassLight;
        for (let gy = by + 72; gy < by + 220; gy += 28) {
          ctx.fillRect(bx + 156, gy, 28, 19);
          ctx.fillRect(bx + 196, gy, 28, 19);
        }

        // 16-bit Al-Siraj Crest Plaque at top of facade
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(bx + 150, by + 6, 80, 60);
        ctx.strokeStyle = '#5c4427';
        ctx.lineWidth = 2;
        ctx.strokeRect(bx + 150, by + 6, 80, 60);
        this.drawAlSirajLogo16Bit(ctx, bx + 190, by + 38, 0.90);

        // College Name Sign
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(bx + 126, by + 146, 128, 26);
        ctx.strokeStyle = th.trim;
        ctx.lineWidth = 2;
        ctx.strokeRect(bx + 126, by + 146, 128, 26);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 10px Cairo, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(th.name, bx + 190, by + 163);

        // Windows
        for (let row = 0; row < 3; row++) {
          for (let col = 0; col < 3; col++) {
            const wxL = bx + 18 + col * 40;
            const wxR = bx + 248 + col * 40;
            const wy = by + 18 + row * 68;
            ctx.fillStyle = th.glass;
            ctx.fillRect(wxL, wy, 24, 38);
            ctx.fillRect(wxR, wy, 24, 38);
            ctx.fillStyle = th.glassLight;
            ctx.fillRect(wxL + 3, wy + 3, 18, 30);
            ctx.fillRect(wxR + 3, wy + 3, 18, 30);
          }
        }

        // SPECIALTY ROOFTOP / FACADE 16-BIT PROPS PER COLLEGE!
        this.drawCollegeSpecialtyProp(ctx, th.prop, bx, by, time);
      }
    }

    // Palm Trees
    const pShift = -(camX * 0.55) % 340;
    for (let tx = pShift - 160; tx < W + 160; tx += 340) {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(tx, 355, 10, 70);
      ctx.fillStyle = '#15803d';
      ctx.fillRect(tx - 24, 345, 58, 10);
      ctx.fillRect(tx - 16, 336, 42, 10);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(tx - 28, 353, 20, 6);
      ctx.fillRect(tx + 18, 353, 20, 6);
    }

    ctx.fillStyle = th.lawn;
    ctx.fillRect(0, 420, W, 30);

    // Atmospheric Noir Weather (Moody 16-bit rain or drifting embers + occasional distant lightning!)
    if (th.weather === 'rain') {
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 42; i++) {
        const rx = ((i * 73 + time * 180) % (W + 80)) - 40;
        const ry = ((i * 97 + time * 420) % H);
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 7, ry + 16);
      }
      ctx.stroke();
    } else if (th.weather === 'embers') {
      for (let i = 0; i < 28; i++) {
        const ex = ((i * 89 + Math.sin(time + i) * 30 - time * 24) % W + W) % W;
        const ey = ((H - ((i * 61 + time * 45) % H)));
        ctx.fillStyle = i % 2 === 0 ? 'rgba(249, 115, 22, 0.55)' : 'rgba(250, 204, 21, 0.45)';
        ctx.fillRect(ex, ey, 3, 3);
      }
      // Subtle distant lightning flash on Stage 7 & 8
      if (Math.sin(time * 1.9) > 0.985) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.fillRect(0, 0, W, H);
      }
    }
  },

  drawCollegeSpecialtyProp(ctx, prop, bx, by, time) {
    ctx.save();
    if (prop === 'econ') {
      // Rising Financial Bar Chart + Gold Coin on roof
      ctx.fillStyle = '#064e3b';
      ctx.fillRect(bx + 24, by - 44, 96, 42);
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2;
      ctx.strokeRect(bx + 24, by - 44, 96, 42);
      const bars = [12, 20, 16, 28, 34];
      bars.forEach((bh, i) => {
        ctx.fillStyle = i === 4 ? '#facc15' : '#34d399';
        ctx.fillRect(bx + 32 + i * 16, by - 6 - bh, 10, bh);
      });
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('$', bx + 310, by - 14);
    } else if (prop === 'eng') {
      // Rotating 16-bit Pixel Gear on rooftop!
      ctx.save();
      ctx.translate(bx + 70, by - 24);
      ctx.rotate(time * 1.4);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-16, -16, 32, 32);
      ctx.fillRect(-22, -5, 44, 10);
      ctx.fillRect(-5, -22, 10, 44);
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(-7, -7, 14, 14);
      ctx.restore();
      // Crane beam on right
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(bx + 290, by - 44, 8, 44);
      ctx.fillRect(bx + 260, by - 44, 70, 7);
    } else if (prop === 'health') {
      // Red Medical Cross + Animated ECG Heartbeat Monitor!
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx + 42, by - 42, 42, 42);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(bx + 57, by - 36, 12, 30);
      ctx.fillRect(bx + 48, by - 27, 30, 12);
      // ECG screen
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(bx + 255, by - 38, 92, 34);
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      const pulse = Math.sin(time * 8) * 9;
      ctx.moveTo(bx + 260, by - 20);
      ctx.lineTo(bx + 285, by - 20);
      ctx.lineTo(bx + 295, by - 20 - Math.abs(pulse) - 6);
      ctx.lineTo(bx + 305, by - 12);
      ctx.lineTo(bx + 340, by - 20);
      ctx.stroke();
    } else if (prop === 'science') {
      // Glowing Neon Flask & Atom
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(bx + 56, by - 38, 12, 14);
      ctx.fillRect(bx + 44, by - 24, 36, 22);
      ctx.fillStyle = '#a855f7';
      ctx.fillRect(bx + 48, by - 14, 28, 10);
      // Bubbles
      const bY = (time * 24) % 18;
      ctx.fillStyle = '#f0abfc';
      ctx.fillRect(bx + 58, by - 20 - bY, 5, 5);
      // Atom rings
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(bx + 305, by - 24, 24, 9, 0.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(bx + 305, by - 24, 24, 9, -0.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(bx + 302, by - 27, 6, 6);
    } else if (prop === 'pharmacy') {
      // Glowing Green Pharmacy Cross + Giant Capsule
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx + 42, by - 42, 42, 42);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(bx + 57, by - 36, 12, 30);
      ctx.fillRect(bx + 48, by - 27, 30, 12);
      // Red/White Pill Capsule
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(bx + 275, by - 26, 22, 16);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(bx + 297, by - 26, 22, 16);
    } else if (prop === 'dentistry') {
      // Giant Sparkling Pixel Tooth!
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(bx + 48, by - 42, 32, 22);
      ctx.fillRect(bx + 48, by - 20, 12, 16);
      ctx.fillRect(bx + 68, by - 20, 12, 16);
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(bx + 52, by - 38, 6, 8);
      // Sparkle star
      if (Math.floor(time * 4) % 2 === 0) {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(bx + 84, by - 44, 6, 2);
        ctx.fillRect(bx + 86, by - 46, 2, 6);
      }
    } else if (prop === 'law') {
      // Golden Scales of Justice (الميزان)!
      ctx.fillStyle = '#facc15';
      ctx.fillRect(bx + 62, by - 46, 4, 44);
      ctx.fillRect(bx + 36, by - 40, 56, 4);
      ctx.fillRect(bx + 32, by - 24, 16, 6);
      ctx.fillRect(bx + 80, by - 24, 16, 6);
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(bx + 38, by - 36, 2, 12);
      ctx.fillRect(bx + 88, by - 36, 2, 12);
    }
    ctx.restore();
  }
};

window.Sprites = Sprites;

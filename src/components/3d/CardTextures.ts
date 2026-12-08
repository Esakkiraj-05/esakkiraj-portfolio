import * as THREE from 'three';

interface CardTextureOptions {
  themeColor: string;
  themeBg: string;
  photoUrl?: string;
  name: string;
  role: string;
  idNumber: string;
}

export function createCardTextures(options: CardTextureOptions): {
  frontTexture: THREE.CanvasTexture;
  backTexture: THREE.CanvasTexture;
  strapTexture: THREE.CanvasTexture;
} {
  const { themeColor, themeBg, photoUrl = '/photo.jpg', name, role, idNumber } = options;

  // 1. FRONT TEXTURE
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = 1024;
  frontCanvas.height = 1536;
  const ctx = frontCanvas.getContext('2d')!;

  // Background
  ctx.fillStyle = themeBg || '#0B1120';
  ctx.fillRect(0, 0, 1024, 1536);

  // Subtle metallic texture / noise gradient
  const grad = ctx.createLinearGradient(0, 0, 1024, 1536);
  grad.addColorStop(0, 'rgba(255,255,255,0.06)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0.01)');
  grad.addColorStop(1, 'rgba(0,0,0,0.4)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1536);

  // Top Header Band
  ctx.fillStyle = themeColor;
  ctx.fillRect(0, 0, 1024, 180);

  // Top Header Text
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 44px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('QUALITY ASSURANCE', 512, 85);
  ctx.font = '600 26px "Inter", sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.fillText('MANUAL • AUTOMATION • API TESTING', 512, 135);

  // Lanyard clip slot hole indicator at very top
  ctx.fillStyle = '#05070A';
  ctx.beginPath();
  ctx.roundRect(432, 25, 160, 24, 12);
  ctx.fill();

  // Photo Frame
  const photoX = 512 - 220;
  const photoY = 240;
  const photoW = 440;
  const photoH = 480;

  // Outer border with theme accent
  ctx.fillStyle = themeColor;
  ctx.beginPath();
  ctx.roundRect(photoX - 8, photoY - 8, photoW + 16, photoH + 16, 28);
  ctx.fill();

  // Inner background
  ctx.fillStyle = '#152136';
  ctx.beginPath();
  ctx.roundRect(photoX, photoY, photoW, photoH, 24);
  ctx.fill();

  // Load photo onto canvas
  const photoImg = new Image();
  photoImg.crossOrigin = 'anonymous';
  photoImg.src = photoUrl;
  photoImg.onload = () => {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(photoX, photoY, photoW, photoH, 24);
    ctx.clip();
    try {
      ctx.drawImage(photoImg, photoX, photoY, photoW, photoH);
    } catch {
      // Fallback initial
    }
    ctx.restore();
    frontTexture.needsUpdate = true;
  };

  // Fallback stylish initials if photo doesn't load immediately
  ctx.fillStyle = '#E2E8F0';
  ctx.font = 'bold 140px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ES', 512, 530);

  // Status Badge: OPEN TO WORK
  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.roundRect(512 - 160, 755, 320, 60, 30);
  ctx.fill();

  ctx.fillStyle = '#042F2E';
  ctx.font = 'bold 26px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('● OPEN TO WORK', 512, 796);

  // Name & Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 64px "Outfit", sans-serif';
  ctx.fillText(name.toUpperCase(), 512, 885);

  ctx.fillStyle = themeColor;
  ctx.font = 'bold 34px "JetBrains Mono", monospace';
  ctx.fillText(role.toUpperCase(), 512, 945);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 26px "Inter", sans-serif';
  ctx.fillText('Manual • Playwright • Appium • Postman', 512, 995);

  // Divider
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(120, 1035);
  ctx.lineTo(904, 1035);
  ctx.stroke();

  // Skill Chips Row
  const chips = ['PLAYWRIGHT', 'APPIUM', 'POSTMAN', 'JIRA', 'STLC'];
  let startX = 140;
  chips.forEach((chip) => {
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.strokeStyle = themeColor;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(startX, 1065, 136, 50, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 20px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(chip, startX + 68, 1098);
    startX += 150;
  });

  // Employee ID & Location Area
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('ID: ' + idNumber, 120, 1180);
  ctx.textAlign = 'right';
  ctx.fillText('CHENNAI, TAMIL NADU', 904, 1180);

  // Draw Realistic Barcode
  const barcodeY = 1220;
  const barcodeH = 120;
  const barcodeX = 120;
  const barcodeW = 784;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(barcodeX - 10, barcodeY - 10, barcodeW + 20, barcodeH + 50);

  ctx.fillStyle = '#000000';
  let curX = barcodeX;
  const seed = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8, 9, 7, 9, 3, 2, 3, 8, 4, 6, 2, 6, 4, 3, 3, 8, 3, 2, 7, 9, 5, 0, 2, 8, 8, 4, 1, 9, 7, 1];
  let i = 0;
  while (curX < barcodeX + barcodeW) {
    const barWidth = (seed[i % seed.length] % 5) + 2;
    const spaceWidth = (seed[(i + 3) % seed.length] % 4) + 2;
    ctx.fillRect(curX, barcodeY, barWidth, barcodeH);
    curX += barWidth + spaceWidth;
    i++;
  }

  ctx.fillStyle = '#000000';
  ctx.font = 'bold 24px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('* ' + idNumber + ' * BREAK IT BEFORE USERS DO *', 512, barcodeY + barcodeH + 30);

  // Holographic overlay highlight
  const holoGrad = ctx.createLinearGradient(0, 0, 1024, 1536);
  holoGrad.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
  holoGrad.addColorStop(0.3, 'rgba(255, 215, 0, 0.08)');
  holoGrad.addColorStop(0.5, 'rgba(0, 255, 255, 0.10)');
  holoGrad.addColorStop(0.7, 'rgba(255, 0, 255, 0.08)');
  holoGrad.addColorStop(1, 'rgba(255, 255, 255, 0.05)');
  ctx.fillStyle = holoGrad;
  ctx.fillRect(0, 0, 1024, 1536);

  // 2. BACK TEXTURE
  const backCanvas = document.createElement('canvas');
  backCanvas.width = 1024;
  backCanvas.height = 1536;
  const bCtx = backCanvas.getContext('2d')!;

  bCtx.fillStyle = '#080C14';
  bCtx.fillRect(0, 0, 1024, 1536);

  // Top Bar on Back
  bCtx.fillStyle = themeColor;
  bCtx.fillRect(0, 0, 1024, 140);

  bCtx.fillStyle = '#FFFFFF';
  bCtx.font = 'bold 44px "Outfit", sans-serif';
  bCtx.textAlign = 'center';
  bCtx.fillText('FOUND A BUG? REPORT TO ME', 512, 90);

  // QR Code Box in Center
  const qrSize = 420;
  const qrX = 512 - qrSize / 2;
  const qrY = 240;

  bCtx.fillStyle = '#FFFFFF';
  bCtx.beginPath();
  bCtx.roundRect(qrX - 20, qrY - 20, qrSize + 40, qrSize + 40, 24);
  bCtx.fill();

  // Simulated Clean Crisp QR Code
  bCtx.fillStyle = '#000000';
  const qrGrid = 21;
  const cellSize = qrSize / qrGrid;

  for (let r = 0; r < qrGrid; r++) {
    for (let c = 0; c < qrGrid; c++) {
      // Corner Finder Patterns
      const isCorner1 = r < 7 && c < 7;
      const isCorner2 = r < 7 && c >= qrGrid - 7;
      const isCorner3 = r >= qrGrid - 7 && c < 7;

      if (isCorner1 || isCorner2 || isCorner3) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6 ||
          r === 0 || r === 6 || c === qrGrid - 7 || c === qrGrid - 1 ||
          r === qrGrid - 7 || r === qrGrid - 1 || c === 0 || c === 6;
        const isCenter = (r >= 2 && r <= 4 && c >= 2 && c <= 4) ||
          (r >= 2 && r <= 4 && c >= qrGrid - 5 && c <= qrGrid - 3) ||
          (r >= qrGrid - 5 && r <= qrGrid - 3 && c >= 2 && c <= 4);
        if (isBorder || isCenter) {
          bCtx.fillRect(qrX + c * cellSize, qrY + r * cellSize, cellSize, cellSize);
        }
      } else {
        // Random deterministic modules
        const hash = (r * 37 + c * 19 + 7) % 11;
        if (hash > 4) {
          bCtx.fillRect(qrX + c * cellSize, qrY + r * cellSize, cellSize, cellSize);
        }
      }
    }
  }

  // QR Label
  bCtx.fillStyle = '#94A3B8';
  bCtx.font = '600 24px "JetBrains Mono", monospace';
  bCtx.textAlign = 'center';
  bCtx.fillText('SCAN TO CONNECT ON LINKEDIN', 512, 740);

  // Contact Info Cards on Back
  const contactItems = [
    { label: 'EMAIL', val: 'esakkirajraj2005@gmail.com' },
    { label: 'GITHUB', val: 'github.com/Esakkiraj-05' },
    { label: 'LINKEDIN', val: 'linkedin.com/in/esakkiraj05' },
    { label: 'PORTFOLIO', val: 'esakkiraj-portfolio.vercel.app' },
  ];

  let cY = 820;
  contactItems.forEach((ci) => {
    bCtx.fillStyle = 'rgba(255,255,255,0.04)';
    bCtx.strokeStyle = 'rgba(255,255,255,0.12)';
    bCtx.lineWidth = 1.5;
    bCtx.beginPath();
    bCtx.roundRect(120, cY, 784, 90, 16);
    bCtx.fill();
    bCtx.stroke();

    bCtx.fillStyle = themeColor;
    bCtx.font = 'bold 20px "JetBrains Mono", monospace';
    bCtx.textAlign = 'left';
    bCtx.fillText(ci.label, 150, cY + 36);

    bCtx.fillStyle = '#F8FAFC';
    bCtx.font = '500 26px "Inter", sans-serif';
    bCtx.fillText(ci.val, 150, cY + 70);

    cY += 115;
  });

  // Footer on Back
  bCtx.fillStyle = '#64748B';
  bCtx.font = '500 22px "JetBrains Mono", monospace';
  bCtx.textAlign = 'center';
  bCtx.fillText('CLICK OR DOUBLE-CLICK TO FLIP BACK • PROPERTY OF ESAKKIRAJ S', 512, 1450);

  // 3. STRAP TEXTURE (Repeated text on lanyard)
  const strapCanvas = document.createElement('canvas');
  strapCanvas.width = 2048;
  strapCanvas.height = 128;
  const sCtx = strapCanvas.getContext('2d')!;

  // Strap base color
  sCtx.fillStyle = themeColor;
  sCtx.fillRect(0, 0, 2048, 128);

  // Subtle fabric weave texture
  sCtx.fillStyle = 'rgba(0,0,0,0.2)';
  for (let x = 0; x < 2048; x += 8) {
    sCtx.fillRect(x, 0, 4, 128);
  }

  // Repeating text
  sCtx.fillStyle = '#FFFFFF';
  sCtx.font = 'bold 42px "JetBrains Mono", monospace';
  sCtx.textAlign = 'left';
  const textPattern = " ★ QA ENGINEER • BREAK IT BEFORE USERS DO • AUTOMATION & MANUAL TESTING ";
  for (let x = 0; x < 2048; x += 1000) {
    sCtx.fillText(textPattern, x, 82);
  }

  // Create Three.js Textures
  const frontTexture = new THREE.CanvasTexture(frontCanvas);
  frontTexture.colorSpace = THREE.SRGBColorSpace;
  frontTexture.anisotropy = 16;

  const backTexture = new THREE.CanvasTexture(backCanvas);
  backTexture.colorSpace = THREE.SRGBColorSpace;
  backTexture.anisotropy = 16;

  const strapTexture = new THREE.CanvasTexture(strapCanvas);
  strapTexture.colorSpace = THREE.SRGBColorSpace;
  strapTexture.wrapS = THREE.RepeatWrapping;
  strapTexture.wrapT = THREE.RepeatWrapping;
  strapTexture.repeat.set(4, 1);
  strapTexture.anisotropy = 16;

  return { frontTexture, backTexture, strapTexture };
}

import type { CardConfig } from '../types/card';
import { CARD_TEMPLATES, getBackdropById, getFontById } from '../data/presets';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
  position: CardConfig['bgSettings']['position']
) {
  const imgRatio = img.width / img.height;
  const canvasRatio = w / h;
  let drawW = w;
  let drawH = h;
  let offsetX = 0;
  let offsetY = 0;

  if (imgRatio > canvasRatio) {
    drawW = h * imgRatio;
    if (position === 'left') offsetX = 0;
    else if (position === 'right') offsetX = -(drawW - w);
    else offsetX = -(drawW - w) / 2;
  } else {
    drawH = w / imgRatio;
    if (position === 'top') offsetY = 0;
    else if (position === 'bottom') offsetY = -(drawH - h);
    else offsetY = -(drawH - h) / 2;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i += 1) {
      const candidate = `${current} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }
  return lines;
}

function paintFallbackAtmosphere(
  ctx: CanvasRenderingContext2D,
  backdropId: string,
  w: number,
  h: number
) {
  const grad = ctx.createRadialGradient(
    w * 0.5,
    h * 0.32,
    w * 0.05,
    w * 0.5,
    h * 0.5,
    w * 0.8
  );

  if (backdropId === 'emerald-velvet' || backdropId === 'fireside-gold') {
    grad.addColorStop(0, '#18513e');
    grad.addColorStop(0.55, '#0a261d');
    grad.addColorStop(1, '#04100c');
  } else if (backdropId === 'crimson-hearth') {
    grad.addColorStop(0, '#5c1b29');
    grad.addColorStop(0.55, '#2b0e15');
    grad.addColorStop(1, '#110508');
  } else if (backdropId === 'aurora-frost') {
    grad.addColorStop(0, '#1f5a6e');
    grad.addColorStop(0.52, '#0b2136');
    grad.addColorStop(1, '#050c15');
  } else if (backdropId === 'obsidian-gala' || backdropId === 'champagne-new-year') {
    grad.addColorStop(0, '#2c2419');
    grad.addColorStop(0.52, '#0e141c');
    grad.addColorStop(1, '#040609');
  } else {
    grad.addColorStop(0, '#1d4060');
    grad.addColorStop(0.54, '#0c1d30');
    grad.addColorStop(1, '#050b12');
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

/**
 * Renders the greeting card (including custom bg settings, typography,
 * extra draggable text layers, and decorative stickers) to a high-res PNG.
 */
export async function exportCardAsPng(
  config: CardConfig,
  orientation: 'landscape' | 'portrait' = 'landscape',
  side: 'front' | 'inside' = 'front'
): Promise<{ ok: boolean; filename: string }> {
  const w = orientation === 'portrait' ? 1080 : 1600;
  const h = orientation === 'portrait' ? 1620 : 1000;

  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Safe fallback
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context is not available');
  }

  const backdrop = getBackdropById(config.backdrop);
  const font = getFontById(config.fontFamily);
  const template = config.templateId
    ? CARD_TEMPLATES.find((t) => t.id === config.templateId)
    : undefined;

  ctx.save();
  ctx.filter = `brightness(${config.bgSettings.brightness}%) blur(${config.bgSettings.blur * 1.4}px)`;
  paintFallbackAtmosphere(ctx, backdrop.id, w, h);
  if (backdrop.imageUrl) {
    const img = await loadImage(backdrop.imageUrl);
    if (img) {
      drawCoverImage(ctx, img, w, h, config.bgSettings.position);
    }
  }
  ctx.restore();

  if (template?.overlayTint) {
    ctx.fillStyle = template.overlayTint;
    ctx.fillRect(0, 0, w, h);
  }

  // User-controlled overlay darkness
  ctx.fillStyle = `rgba(5, 11, 18, ${config.bgSettings.overlayOpacity / 100})`;
  ctx.fillRect(0, 0, w, h);

  // Subtle aurora tint if enabled
  if (config.aurora) {
    const auroraGrad = ctx.createLinearGradient(0, 0, w, h * 0.55);
    auroraGrad.addColorStop(0, 'rgba(38, 152, 130, 0.22)');
    auroraGrad.addColorStop(0.5, 'rgba(54, 116, 168, 0.16)');
    auroraGrad.addColorStop(1, 'rgba(18, 70, 62, 0.12)');
    ctx.fillStyle = auroraGrad;
    ctx.fillRect(0, 0, w, h);
  }

  if (config.glow) {
    const halo = ctx.createRadialGradient(
      w * 0.5,
      h * 0.48,
      20,
      w * 0.5,
      h * 0.48,
      Math.max(w, h) * 0.42
    );
    halo.addColorStop(0, `${config.accentColor}26`);
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);
  }

  // Draped fairy lights
  if (config.lights && side === 'front') {
    ctx.save();
    ctx.strokeStyle = `${config.accentColor}58`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, h * 0.02);
    ctx.quadraticCurveTo(w * 0.2, h * 0.11, w * 0.36, h * 0.025);
    ctx.quadraticCurveTo(w * 0.5, h * 0.13, w * 0.64, h * 0.025);
    ctx.quadraticCurveTo(w * 0.8, h * 0.11, w + 10, h * 0.02);
    ctx.stroke();

    const bulbs = 16;
    for (let i = 0; i < bulbs; i += 1) {
      const t = (i + 0.5) / bulbs;
      const x = t * w;
      const wave =
        t < 0.36
          ? Math.sin((t / 0.36) * Math.PI) * h * 0.055 + h * 0.02
          : t < 0.64
            ? Math.sin(((t - 0.36) / 0.28) * Math.PI) * h * 0.068 + h * 0.025
            : Math.sin(((t - 0.64) / 0.36) * Math.PI) * h * 0.055 + h * 0.02;
      const color = backdrop.bulbPalette[i % backdrop.bulbPalette.length];

      const bgGlow = ctx.createRadialGradient(x, wave, 1, x, wave, 22);
      bgGlow.addColorStop(0, `${color}CC`);
      bgGlow.addColorStop(1, `${color}00`);
      ctx.fillStyle = bgGlow;
      ctx.beginPath();
      ctx.arc(x, wave, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, wave, 5.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Snow & sparkles
  const snowCount =
    side === 'inside'
      ? 24
      : config.snow === 'heavy'
        ? 120
        : config.snow === 'gentle'
          ? 56
          : 0;
  for (let i = 0; i < snowCount; i += 1) {
    const sx = (((i * 197 + 43) % 1000) / 1000) * w;
    const sy = (((i * 313 + 71) % 1000) / 1000) * h;
    const r = 1.4 + ((i * 17) % 10) * 0.32;
    const a = 0.22 + ((i * 29) % 10) * 0.055;
    ctx.fillStyle = `rgba(248, 246, 240, ${a.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  if (config.sparkles) {
    for (let i = 0; i < 34; i += 1) {
      const gx = (((i * 251 + 113) % 1000) / 1000) * w;
      const gy = (((i * 409 + 29) % 1000) / 1000) * h;
      const r = 1.4 + ((i * 13) % 6) * 0.45;
      ctx.fillStyle = `${config.accentColor}99`;
      ctx.beginPath();
      ctx.arc(gx, gy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (config.fireworks && side === 'front') {
    const centers = [
      { cx: w * 0.16, cy: h * 0.22, r: 95 },
      { cx: w * 0.84, cy: h * 0.24, r: 108 },
    ];
    for (const c of centers) {
      for (let i = 0; i < 24; i += 1) {
        const ang = (Math.PI * 2 * i) / 24;
        const len = c.r * (0.45 + (i % 3) * 0.25);
        ctx.strokeStyle = `${config.accentColor}90`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(c.cx + Math.cos(ang) * 14, c.cy + Math.sin(ang) * 14);
        ctx.lineTo(c.cx + Math.cos(ang) * len, c.cy + Math.sin(ang) * len);
        ctx.stroke();
      }
    }
  }

  // Gold corner frame
  const inset = orientation === 'portrait' ? 62 : 76;
  const corner = 40;
  ctx.strokeStyle = `${config.accentColor}80`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(inset, inset + corner);
  ctx.lineTo(inset, inset);
  ctx.lineTo(inset + corner, inset);
  ctx.moveTo(w - inset - corner, inset);
  ctx.lineTo(w - inset, inset);
  ctx.lineTo(w - inset, inset + corner);
  ctx.moveTo(inset, h - inset - corner);
  ctx.lineTo(inset, h - inset);
  ctx.lineTo(inset + corner, h - inset);
  ctx.moveTo(w - inset - corner, h - inset);
  ctx.lineTo(w - inset, h - inset);
  ctx.lineTo(w - inset, h - inset - corner);
  ctx.stroke();

  // Main text block with rotation
  const sizeScale =
    config.fontSize === 'compact'
      ? 0.84
      : config.fontSize === 'large'
        ? 1.12
        : config.fontSize === 'grand'
          ? 1.24
          : 1;

  const padX = orientation === 'portrait' ? 110 : 170;
  const maxTextW = w - padX * 2;
  const anchorX =
    config.textAlign === 'left'
      ? padX
      : config.textAlign === 'right'
        ? w - padX
        : w / 2;

  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate((config.textRotation * Math.PI) / 180);
  ctx.translate(-w / 2, -h / 2);

  ctx.textAlign = config.textAlign;
  ctx.textBaseline = 'middle';

  if (config.textShadow) {
    ctx.shadowColor = 'rgba(0,0,0,0.58)';
    ctx.shadowBlur = 24;
  }

  if (side === 'inside') {
    const insideLines = wrapText(
      ctx,
      config.insideNote.trim() || config.message.trim(),
      Math.min(maxTextW, 920)
    );
    const bodySz = 44;
    const lh = bodySz * 1.56;
    let iy = h / 2 - (insideLines.length * lh) / 2 - 20;

    ctx.font = '500 24px "DM Sans", Arial, sans-serif';
    ctx.fillStyle = config.accentColor;
    ctx.fillText(`Dearest ${config.recipient.trim() || 'Friend'},`, anchorX, iy - 54);

    ctx.font = `italic 400 ${bodySz}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillStyle = config.textColor;
    for (const line of insideLines) {
      ctx.fillText(line, anchorX, iy);
      iy += lh;
    }

    if (config.sender.trim()) {
      iy += 48;
      ctx.font = `italic 500 40px "Cormorant Garamond", Georgia, serif`;
      ctx.fillStyle = config.accentColor;
      ctx.fillText(`— ${config.sender.trim()}`, anchorX, iy);
    }
  } else {
    const occasionFontSize = Math.round(
      (orientation === 'portrait' ? 76 : 86) * sizeScale
    );
    const recipientFontSize = Math.round(
      (config.fontFamily === 'great-vibes'
        ? orientation === 'portrait'
          ? 112
          : 122
        : orientation === 'portrait'
          ? 86
          : 98) * sizeScale
    );
    const bodyFontSize = Math.round(
      (orientation === 'portrait' ? 36 : 38) * Math.min(sizeScale, 1.1)
    );

    ctx.font = `400 ${bodyFontSize}px "Cormorant Garamond", Georgia, serif`;
    const messageLines = wrapText(
      ctx,
      config.message.trim() ||
        'Wishing you warmth, quiet snowfall, and joy throughout the coming year.',
      Math.min(maxTextW, 920)
    );

    const lineHeight = bodyFontSize * 1.48;
    const subtitleH = config.subtitle.trim() ? 46 : 0;
    const totalBlockH =
      subtitleH +
      occasionFontSize * 1.1 +
      recipientFontSize * 1.12 +
      64 +
      messageLines.length * lineHeight +
      (config.sender.trim() ? 102 : 0);

    let y = (h - totalBlockH) / 2 + 24;

    if (config.subtitle.trim()) {
      ctx.font = '500 24px "DM Sans", Arial, sans-serif';
      ctx.fillStyle = config.accentColor;
      ctx.fillText(config.subtitle.trim(), anchorX, y);
      y += subtitleH + occasionFontSize * 0.42;
    } else {
      y += occasionFontSize * 0.42;
    }

    ctx.font = `${config.fontWeight} ${occasionFontSize}px ${font.canvasFamily}`;
    ctx.fillStyle = config.textColor;
    ctx.fillText(`${config.occasion.trim() || 'Merry Christmas'},`, anchorX, y);
    y += occasionFontSize * 1.08;

    const recipientStyle =
      config.fontFamily === 'great-vibes' ? '400' : `italic ${config.fontWeight}`;
    ctx.font = `${recipientStyle} ${recipientFontSize}px ${font.canvasFamily}`;
    ctx.fillStyle = config.accentColor;
    ctx.fillText(config.recipient.trim() || 'Emma', anchorX, y);
    y += recipientFontSize * 0.72;

    const dividerW = 140;
    const divStart =
      config.textAlign === 'left'
        ? anchorX
        : config.textAlign === 'right'
          ? anchorX - dividerW
          : anchorX - dividerW / 2;
    const divGrad = ctx.createLinearGradient(divStart, y, divStart + dividerW, y);
    divGrad.addColorStop(0, `${config.accentColor}00`);
    divGrad.addColorStop(0.5, `${config.accentColor}CC`);
    divGrad.addColorStop(1, `${config.accentColor}00`);
    ctx.shadowBlur = 0;
    ctx.fillStyle = divGrad;
    ctx.fillRect(divStart, y, dividerW, 2);
    y += 50;

    if (config.textShadow) {
      ctx.shadowColor = 'rgba(0,0,0,0.52)';
      ctx.shadowBlur = 16;
    }
    ctx.font = `400 ${bodyFontSize}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillStyle = config.textColor;
    for (const line of messageLines) {
      ctx.fillText(line, anchorX, y);
      y += lineHeight;
    }

    if (config.sender.trim()) {
      y += 32;
      ctx.font = '500 20px "DM Sans", Arial, sans-serif';
      ctx.fillStyle = 'rgba(220, 216, 206, 0.88)';
      ctx.fillText('With warm wishes', anchorX, y);
      y += 42;
      ctx.font = `italic 500 ${Math.round(38 * Math.min(sizeScale, 1.08))}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillStyle = config.textColor;
      ctx.fillText(config.sender.trim(), anchorX, y);
    }
  }

  ctx.restore();

  // Render extra draggable text boxes
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const box of config.extraTexts) {
    if (!box.text.trim()) continue;
    const bf = getFontById(box.fontFamily);
    ctx.save();
    ctx.translate((box.x / 100) * w, (box.y / 100) * h);
    ctx.rotate((box.rotation * Math.PI) / 180);
    ctx.font = `500 ${Math.round(box.fontSize * (w / 760))}px ${bf.canvasFamily}`;
    ctx.fillStyle = box.color;
    ctx.shadowColor = 'rgba(0,0,0,0.6)';
    ctx.shadowBlur = 14;
    ctx.fillText(box.text, 0, 0);
    ctx.restore();
  }

  // Render simple vector-drawn sticker emblems on PNG export
  for (const st of config.stickers) {
    const sx = (st.x / 100) * w;
    const sy = (st.y / 100) * h;
    const sr = (st.size * (w / 760)) / 2;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate((st.rotation * Math.PI) / 180);
    ctx.fillStyle = st.color;
    ctx.strokeStyle = st.color;
    ctx.lineWidth = Math.max(2, sr * 0.14);

    if (st.stickerId === 'wax-seal' || st.stickerId === 'ornament') {
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.arc(0, 0, sr * 0.85, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#F2D9A2';
      ctx.stroke();
    } else if (st.stickerId === 'snowflake') {
      for (let i = 0; i < 6; i += 1) {
        const a = (Math.PI / 3) * i;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * sr, Math.sin(a) * sr);
        ctx.stroke();
      }
    } else {
      ctx.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const rad = i % 2 === 0 ? sr : sr * 0.35;
        const a = (Math.PI / 4) * i - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  const slug = (config.recipient.trim() || 'holiday-card')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const filename = `noel-atelier-${slug || 'card'}-${side}.png`;

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Could not generate PNG image.'));
          return;
        }
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
        resolve({ ok: true, filename });
      },
      'image/png',
      0.95
    );
  });
}

"use strict";

/* =====================================================================
 *  5. SVG & ICON RENDERERS
 * ===================================================================== */
function renderOreSVG(id) { const o = ORES[id]; return o ? `<img class="ore-img" src="${o.img}" alt="${o.name}" draggable="false" />` : ""; }
function renderIngotSVG(id, size = 32) {
  const ig = INGOTS[id]; if (!ig) return "";
  const url = INGOT_IMAGES[id];
  if (url) {
    return `<img src="${url}" alt="${ig.name}" width="${size}" height="${size}" style="width:${size}px;height:${size}px;object-fit:contain;pointer-events:none;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.55));" draggable="false" />`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48"><path d="M8 32 L15 18 L33 18 L40 32 Z" fill="${ig.color}" stroke="#1f140a" stroke-width="3" stroke-linejoin="round"/><path d="M15 18 L20 26 L38 26 L33 18 Z" fill="#fff" opacity="0.32"/></svg>`;
}
function renderPotionSVG(pid, size = 36) {
  const p = POTIONS[pid] || POTIONS.small;
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48"><rect x="19" y="6" width="10" height="8" rx="2" fill="#d6b48a" stroke="#3b2313" stroke-width="2"/><path d="M18 14 L30 14 L30 20 Q39 25 39 34 Q39 42 24 42 Q9 42 9 34 Q9 25 18 20 Z" fill="${p.color}" stroke="#3b0c18" stroke-width="2.5"/><ellipse cx="18" cy="29" rx="3.5" ry="6" fill="#fff" opacity="0.4" transform="rotate(15 18 29)"/></svg>`;
}
function renderHerbSVG(hid, size = 36) {
  const h = HERBS[hid] || HERBS.small;
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48"><path d="M24 42 C24 31 24 23 24 14" stroke="#14532d" stroke-width="3.2" stroke-linecap="round"/><path d="M24 34 Q10 32 8 18 Q20 18 24 34 Z" fill="${h.color}" stroke="#14532d" stroke-width="2"/><path d="M24 30 Q38 28 40 14 Q28 14 24 30 Z" fill="${h.color}" stroke="#14532d" stroke-width="2"/><path d="M24 20 Q16 10 24 5 Q32 10 24 20 Z" fill="#86efac" stroke="#14532d" stroke-width="2"/></svg>`;
}
function renderGoldBagSVG(size = 36) {
  return `<img src="${UI_ICONS.goldBag}" alt="金幣" width="${size}" height="${size}" style="width:${size}px;height:${size}px;object-fit:contain;pointer-events:none;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.55));" draggable="false" />`;
}
function renderKeySVG(size = 38) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 56 56"><defs><linearGradient id="kg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8c4"/><stop offset="0.5" stop-color="#facc15"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs><g transform="rotate(-38 28 28)"><circle cx="17" cy="28" r="10" fill="url(#kg)" stroke="#78350f" stroke-width="2.5"/><circle cx="17" cy="28" r="4.2" fill="#451a03"/><circle cx="17" cy="18" r="2.6" fill="#f43f5e" stroke="#78350f" stroke-width="1"/><rect x="25" y="25" width="24" height="6" rx="2.5" fill="url(#kg)" stroke="#78350f" stroke-width="2"/><rect x="38" y="30" width="4" height="8" rx="1" fill="url(#kg)" stroke="#78350f" stroke-width="1.5"/><rect x="44" y="30" width="4" height="10" rx="1" fill="url(#kg)" stroke="#78350f" stroke-width="1.5"/></g></svg>`;
}
function renderChestSVG(isOpen = false) {
  if (isOpen) {
    return `<svg viewBox="0 0 64 64"><defs><radialGradient id="clight" cx="50%" cy="48%" r="48%"><stop offset="0" stop-color="#fff"/><stop offset="0.5" stop-color="#fde047" stop-opacity="0.85"/><stop offset="1" stop-color="#f59e0b" stop-opacity="0"/></radialGradient></defs><ellipse cx="32" cy="30" rx="28" ry="20" fill="url(#clight)"/><path d="M10 26 L16 10 Q32 4 48 10 L54 26 Z" fill="#7c2d12" stroke="#facc15" stroke-width="3"/><rect x="10" y="28" width="44" height="26" rx="5" fill="#9a3412" stroke="#facc15" stroke-width="3"/><rect x="10" y="26" width="44" height="7" fill="#451a03"/><rect x="26" y="36" width="12" height="10" rx="2" fill="#facc15" stroke="#78350f" stroke-width="2"/><circle cx="32" cy="41" r="2.6" fill="#f43f5e"/></svg>`;
  }
  return `<svg viewBox="0 0 64 64"><defs><linearGradient id="cbwood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b45309"/><stop offset="1" stop-color="#6b2712"/></linearGradient><linearGradient id="cbgold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fef08a"/><stop offset="0.5" stop-color="#f59e0b"/><stop offset="1" stop-color="#92400e"/></linearGradient></defs><path d="M8 28 Q8 14 32 14 Q56 14 56 28 Z" fill="url(#cbwood)" stroke="#3b1506" stroke-width="2.6"/><rect x="8" y="28" width="48" height="26" rx="4" fill="url(#cbwood)" stroke="#3b1506" stroke-width="2.6"/><rect x="15" y="16" width="6" height="38" fill="url(#cbgold)" stroke="#451a03" stroke-width="1.2"/><rect x="43" y="16" width="6" height="38" fill="url(#cbgold)" stroke="#451a03" stroke-width="1.2"/><rect x="6" y="27" width="52" height="6" rx="2" fill="url(#cbgold)" stroke="#451a03" stroke-width="1.5"/><rect x="24" y="25" width="16" height="15" rx="3" fill="url(#cbgold)" stroke="#451a03" stroke-width="1.8"/><polygon points="32,27 36,32 32,37 28,32" fill="#e11d48" stroke="#fff" stroke-width="0.9"/></svg>`;
}
function renderDynamiteSVG() {
  return `<svg width="82%" height="82%" viewBox="0 0 64 64"><rect x="18" y="20" width="10" height="32" rx="4" fill="#dc2626" stroke="#450a0a" stroke-width="2.5"/><rect x="27" y="18" width="10" height="34" rx="4" fill="#ef4444" stroke="#450a0a" stroke-width="2.5"/><rect x="36" y="20" width="10" height="32" rx="4" fill="#b91c1c" stroke="#450a0a" stroke-width="2.5"/><rect x="16" y="30" width="32" height="7" rx="2" fill="#1e293b"/><path d="M32 18 Q36 8 44 10" fill="none" stroke="#d97706" stroke-width="3" stroke-linecap="round"/><circle cx="45" cy="10" r="5" fill="#fde047"/></svg>`;
}
const RELIC_IMG = "https://i.ibb.co/JwZJYkZQ/image.png";
function renderRelicSVG(size = 38) {
  const sz = Math.round(size * 1.5);
  return `<img class="relic-icon-img" src="${RELIC_IMG}" alt="遠古遺物" width="${sz}" height="${sz}" style="width:${sz}px;height:${sz}px;object-fit:contain;pointer-events:none;" draggable="false" onerror="this.outerHTML='🏺'" />`;
}
function renderRecipeSVG(size = 36) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48"><rect x="11" y="9" width="26" height="30" rx="4" fill="#fde68a" stroke="#78350f" stroke-width="2.5"/><line x1="17" y1="18" x2="31" y2="18" stroke="#92400e" stroke-width="2.5"/><line x1="17" y1="25" x2="29" y2="25" stroke="#92400e" stroke-width="2.5"/><circle cx="32" cy="32" r="4" fill="#dc2626"/></svg>`;
}
function renderEquipSVG(eq, size = 40) {
  const c = RARITIES[eq.rarity]?.color || "#e2e8f0";
  const iconHtml = renderEquipIconHTML(eq, "equip-badge-img", Math.round(size * 0.64));
  return `<div style="width:${size}px;height:${size}px;border-radius:11px;border:2px solid ${c};background:rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;padding:3px;box-shadow:0 0 10px ${c}66;"><style>.equip-badge-img{width:100%;height:100%;object-fit:contain;pointer-events:none;}</style>${iconHtml}</div>`;
}
function renderStarSVG(color = "#fff7b0") { return `<svg viewBox="0 0 24 24" fill="${color}"><path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"/></svg>`; }

/* Regal Ancient Relic SVG Helpers */
function renderCornerFiligreeSVG() {
  return `<svg viewBox="0 0 36 36" fill="none">
    <path d="M2 30 L2 8 Q2 2 8 2 L30 2" stroke="#f5d07a" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M6 22 L6 10 Q6 6 10 6 L22 6" stroke="#fde68a" stroke-width="1" opacity="0.72"/>
    <polygon points="8,8 13,6 10,10 6,13" fill="#fef08a"/>
    <circle cx="2" cy="32" r="2" fill="#f5d07a"/>
    <circle cx="32" cy="2" r="2" fill="#f5d07a"/>
  </svg>`;
}
function renderAstrolabeSVG(isInner = false) {
  if (isInner) {
    return `<svg viewBox="0 0 160 160" width="100%" height="100%" fill="none">
      <circle cx="80" cy="80" r="70" stroke="#fb7185" stroke-width="1.2" stroke-dasharray="5 5" opacity="0.85"/>
      <polygon points="80,14 137,113 23,113" stroke="#fde68a" stroke-width="1.1" opacity="0.65"/>
      <polygon points="80,146 23,47 137,47" stroke="#f5d07a" stroke-width="1.1" opacity="0.65"/>
      <circle cx="80" cy="80" r="52" stroke="#fef3c7" stroke-width="0.9" opacity="0.5"/>
    </svg>`;
  }
  const ticks = Array.from({ length: 24 }, (_, i) => {
    const a = (i * 15 * Math.PI) / 180;
    const r1 = i % 2 === 0 ? 84 : 88, r2 = 95;
    return `<line x1="${(100 + Math.cos(a) * r1).toFixed(1)}" y1="${(100 + Math.sin(a) * r1).toFixed(1)}" x2="${(100 + Math.cos(a) * r2).toFixed(1)}" y2="${(100 + Math.sin(a) * r2).toFixed(1)}" stroke="#f5d07a" stroke-width="${i % 2 === 0 ? 1.8 : 1}"/>`;
  }).join("");
  return `<svg viewBox="0 0 200 200" width="100%" height="100%" fill="none">
    <circle cx="100" cy="100" r="96" stroke="#fde68a" stroke-width="1.4" opacity="0.82"/>
    <circle cx="100" cy="100" r="82" stroke="#f5d07a" stroke-width="1" stroke-dasharray="3 4" opacity="0.72"/>
    ${ticks}
    <polygon points="100,4 104,13 100,18 96,13" fill="#fff3c4"/>
    <polygon points="100,196 104,187 100,182 96,187" fill="#fff3c4"/>
    <polygon points="4,100 13,96 18,100 13,104" fill="#fff3c4"/>
    <polygon points="196,100 187,96 182,100 187,104" fill="#fff3c4"/>
  </svg>`;
}
function renderCrownSVG() {
  return `<svg width="44" height="28" viewBox="0 0 64 40">
    <defs><linearGradient id="crg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf0"/><stop offset="0.48" stop-color="#fde047"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs>
    <path d="M6 32 L10 10 L24 21 L32 4 L40 21 L54 10 L58 32 Z" fill="url(#crg)" stroke="#683604" stroke-width="2" stroke-linejoin="round"/>
    <rect x="8" y="30" width="48" height="6" rx="3" fill="url(#crg)" stroke="#683604" stroke-width="1.8"/>
    <circle cx="32" cy="4" r="3" fill="#fef9c3"/>
    <circle cx="10" cy="10" r="2.6" fill="#fef9c3"/>
    <circle cx="54" cy="10" r="2.6" fill="#fef9c3"/>
    <polygon points="32,19 36,24 32,29 28,24" fill="#e11d48" stroke="#fff3c4" stroke-width="1"/>
  </svg>`;
}

function renderMonsterSVG(id, tier = "normal", isMiniBoss = false) {
  const tint = tier === "elite" ? "#c084fc" : tier === "rare" ? "#38bdf8" : null;
  if (isMiniBoss) {
    const mb = WILD_MINIBOSSES[id] || WILD_MINIBOSSES.mineBehemoth;
    return `<svg viewBox="0 0 72 72"><path d="M16 20 L22 6 L31 16 L36 3 L41 16 L50 6 L56 20 Z" fill="#facc15" stroke="#78350f" stroke-width="2.5"/><ellipse cx="36" cy="42" rx="26" ry="22" fill="${mb.color}" stroke="#1f0b10" stroke-width="3"/><ellipse cx="26" cy="40" rx="5.5" ry="6.5" fill="#18070d"/><circle cx="26" cy="40" r="2.8" fill="#fef08a"/><ellipse cx="46" cy="40" rx="5.5" ry="6.5" fill="#18070d"/><circle cx="46" cy="40" r="2.8" fill="#fef08a"/><path d="M24 53 Q36 47 48 53 L44 59 Q36 55 28 59 Z" fill="#fff"/></svg>`;
  }
  const m = MONSTERS[id] || MONSTERS.slime, col = tint || m.color;
  if (id === "spiderling") return `<img src="https://i.ibb.co/sdJ8nwJX/image.png" alt="小蜘蛛" style="width:100%;height:100%;object-fit:contain;pointer-events:none;" draggable="false" />`;
  switch (id) {
    case "slime": return `<svg viewBox="0 0 64 64"><path d="M12 46 Q10 16 32 16 Q54 16 52 46 Q48 54 32 54 Q16 54 12 46 Z" fill="${col}" stroke="#142914" stroke-width="3"/><circle cx="24" cy="39" r="4" fill="#111"/><circle cx="40" cy="39" r="4" fill="#111"/></svg>`;
    case "bat": return `<svg viewBox="0 0 64 64"><path d="M4 22 Q16 14 26 28 L38 28 Q48 14 60 22 Q54 38 44 38 L38 46 L26 46 L20 38 Q10 38 4 22 Z" fill="${col}" stroke="#1e1033" stroke-width="2.5"/><circle cx="27" cy="34" r="3" fill="#fde047"/><circle cx="37" cy="34" r="3" fill="#fde047"/></svg>`;
    case "thief": return `<svg viewBox="0 0 64 64">
      <circle cx="48" cy="28" r="10.5" fill="#d97706" stroke="#78350f" stroke-width="2.4"/>
      <text x="48" y="32" font-size="11" font-weight="900" fill="#fef08a" text-anchor="middle">$</text>
      <path d="M6 26 L16 20 L19 32 Z M44 26 L38 22 L39 31 Z" fill="#65a30d" stroke="#1a2e05" stroke-width="2"/>
      <circle cx="26" cy="34" r="15" fill="#84cc16" stroke="#1a2e05" stroke-width="2.8"/>
      <path d="M12 24 Q26 14 40 24 L38 18 Q26 10 14 18 Z" fill="#dc2626" stroke="#450a0a" stroke-width="2"/>
      <rect x="13" y="27" width="26" height="9" rx="4.5" fill="#18181b" stroke="#000" stroke-width="1.5"/>
      <circle cx="20" cy="31.5" r="2.8" fill="#fef08a"/>
      <circle cx="32" cy="31.5" r="2.8" fill="#fef08a"/>
      <path d="M18 41 Q26 46 34 40" stroke="#1a2e05" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <!-- Dagger -->
      <g transform="rotate(-18 14 46)">
        <polygon points="3,49 16,42 18,46 5,51" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
        <rect x="16" y="40" width="3.5" height="9" rx="1" fill="#facc15" stroke="#78350f" stroke-width="1"/>
        <rect x="19.5" y="42.5" width="7" height="4" rx="1.2" fill="#7c2d12"/>
      </g>
    </svg>`;
    case "goblin": return `<svg viewBox="0 0 64 64"><path d="M8 28 L18 24 L20 34 Z M56 28 L46 24 L44 34 Z" fill="${col}" stroke="#1f2e0d" stroke-width="2"/><circle cx="32" cy="32" r="16" fill="${col}" stroke="#1f2e0d" stroke-width="3"/><circle cx="26" cy="30" r="3.5" fill="#facc15"/><circle cx="38" cy="30" r="3.5" fill="#facc15"/></svg>`;
    case "beetle": return `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="36" rx="18" ry="18" fill="${col}" stroke="#3b1d0b" stroke-width="3"/><line x1="32" y1="18" x2="32" y2="54" stroke="#3b1d0b" stroke-width="2.5"/><circle cx="24" cy="28" r="3" fill="#fff"/><circle cx="40" cy="28" r="3" fill="#fff"/></svg>`;
    case "wraith": return `<svg viewBox="0 0 64 64"><path d="M16 52 L16 28 Q16 10 32 10 Q48 10 48 28 L48 52 L40 46 L32 54 L24 46 Z" fill="${col}" stroke="#082f49" stroke-width="2.8" opacity="0.92"/><circle cx="26" cy="28" r="4" fill="#082f49"/><circle cx="38" cy="28" r="4" fill="#082f49"/></svg>`;
    case "arcMage": return `<svg viewBox="0 0 64 64">
      <!-- Arcane hood & robe -->
      <path d="M14 54 L18 28 Q32 8 46 28 L50 54 Z" fill="${col}" stroke="#1e3a8a" stroke-width="2.8"/>
      <ellipse cx="32" cy="28" rx="11" ry="9" fill="#0f172a"/>
      <circle cx="28" cy="28" r="2.8" fill="#e0f2fe"/><circle cx="36" cy="28" r="2.8" fill="#e0f2fe"/>
      <!-- Staff -->
      <line x1="51" y1="56" x2="54" y2="14" stroke="#78350f" stroke-width="3.2" stroke-linecap="round"/>
      <polygon points="54,4 59,12 54,19 49,12" fill="#7dd3fc" stroke="#0369a1" stroke-width="1.5"/>
      <circle cx="54" cy="12" r="2.4" fill="#fff"/>
    </svg>`;
    case "pyroMage": return `<svg viewBox="0 0 64 64">
      <path d="M14 54 L18 28 Q32 8 46 28 L50 54 Z" fill="${col}" stroke="#7c2d12" stroke-width="2.8"/>
      <ellipse cx="32" cy="28" rx="11" ry="9" fill="#431407"/>
      <circle cx="28" cy="28" r="2.8" fill="#fef08a"/><circle cx="36" cy="28" r="2.8" fill="#fef08a"/>
      <!-- Flame Staff -->
      <line x1="51" y1="56" x2="54" y2="16" stroke="#451a03" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M54 3 Q61 10 58 17 Q54 20 50 17 Q47 10 54 3 Z" fill="#f97316" stroke="#fef08a" stroke-width="1.3"/>
      <circle cx="54" cy="13" r="3" fill="#fef08a"/>
    </svg>`;
    case "hexWitch": return `<svg viewBox="0 0 64 64">
      <!-- Ghost wisps -->
      <g class="witch-wisp"><circle cx="11" cy="22" r="5" fill="#e879f9" opacity="0.85"/><circle cx="11" cy="22" r="2.2" fill="#fff"/></g>
      <g class="witch-wisp" style="animation-delay:0.6s"><circle cx="54" cy="20" r="4.5" fill="#c084fc" opacity="0.85"/><circle cx="54" cy="20" r="2" fill="#fff"/></g>
      <path d="M16 54 L20 28 Q32 10 44 28 L48 54 Z" fill="${col}" stroke="#3b0764" stroke-width="2.8"/>
      <path d="M16 26 L32 6 L48 26 Z" fill="#581c87" stroke="#facc15" stroke-width="1.6"/>
      <circle cx="28" cy="31" r="2.8" fill="#f0abfc"/><circle cx="36" cy="31" r="2.8" fill="#f0abfc"/>
    </svg>`;
    case "frostWitch": return `<svg viewBox="0 0 64 64">
      <!-- Frost wisps -->
      <g class="witch-wisp"><circle cx="11" cy="24" r="5" fill="#7dd3fc" opacity="0.85"/><circle cx="11" cy="24" r="2.2" fill="#fff"/></g>
      <g class="witch-wisp" style="animation-delay:0.7s"><circle cx="54" cy="22" r="4.5" fill="#38bdf8" opacity="0.85"/><circle cx="54" cy="22" r="2" fill="#fff"/></g>
      <path d="M16 54 L20 28 Q32 10 44 28 L48 54 Z" fill="${col}" stroke="#082f49" stroke-width="2.8"/>
      <path d="M18 26 L32 7 L46 26 Z" fill="#0284c7" stroke="#e0f2fe" stroke-width="1.6"/>
      <circle cx="28" cy="31" r="2.8" fill="#e0f2fe"/><circle cx="36" cy="31" r="2.8" fill="#e0f2fe"/>
    </svg>`;
    case "ironGuard": return `<svg viewBox="0 0 64 64">
      <rect x="16" y="16" width="32" height="36" rx="10" fill="${col}" stroke="#1e293b" stroke-width="3"/>
      <rect x="20" y="25" width="24" height="6" rx="2" fill="#0f172a"/>
      <circle cx="27" cy="28" r="2.2" fill="#fde047"/><circle cx="37" cy="28" r="2.2" fill="#fde047"/>
      <path d="M8 22 L18 24 L18 44 Q12 48 8 40 Z" fill="#64748b" stroke="#0f172a" stroke-width="2.2"/>
    </svg>`;
    case "speedImp": return `<svg viewBox="0 0 64 64">
      <path d="M12 38 L22 14 L32 28 L42 12 L52 38 L38 54 L26 54 Z" fill="${col}" stroke="#115e59" stroke-width="2.6"/>
      <circle cx="26" cy="34" r="3" fill="#fef08a"/><circle cx="38" cy="34" r="3" fill="#fef08a"/>
    </svg>`;
    case "emberGolem": return `<svg viewBox="0 0 64 64"><polygon points="32,6 54,20 48,54 16,54 10,20" fill="${col}" stroke="#450a0a" stroke-width="3"/><circle cx="24" cy="30" r="4.5" fill="#fef08a"/><circle cx="40" cy="30" r="4.5" fill="#fef08a"/><path d="M22 44 L32 39 L42 44" stroke="#fef08a" stroke-width="3" fill="none"/></svg>`;
    case "frostWraith": return `<svg viewBox="0 0 64 64"><path d="M16 54 L14 26 Q32 4 50 26 L48 54 L38 44 L32 56 L26 44 Z" fill="${col}" stroke="#082f49" stroke-width="2.8"/><polygon points="22,28 28,25 26,33" fill="#fff"/><polygon points="42,28 36,25 38,33" fill="#fff"/></svg>`;
    case "voidHunter": return `<svg viewBox="0 0 64 64"><polygon points="32,6 56,30 42,56 22,56 8,30" fill="${col}" stroke="#1e1b4b" stroke-width="3"/><circle cx="32" cy="30" r="7" fill="#fef08a"/><circle cx="32" cy="30" r="3" fill="#1e1b4b"/></svg>`;
    case "chaosFiend": return `<svg viewBox="0 0 64 64"><path d="M12 20 L20 6 L28 18 L36 18 L44 6 L52 20 L54 48 Q32 60 10 48 Z" fill="${col}" stroke="#1c020a" stroke-width="3"/><circle cx="24" cy="32" r="4.5" fill="#fef08a"/><circle cx="40" cy="32" r="4.5" fill="#fef08a"/><path d="M20 44 Q32 52 44 44" stroke="#fda4af" stroke-width="3" fill="none"/></svg>`;
    default: return `<svg viewBox="0 0 64 64"><polygon points="32,8 52,22 46,52 18,52 12,22" fill="${col}" stroke="#2f0a21" stroke-width="3"/><circle cx="24" cy="32" r="4" fill="#fef08a"/><circle cx="40" cy="32" r="4" fill="#fef08a"/></svg>`;
  }
}

function renderBossSVG() {
  return `<svg class="boss-art" viewBox="0 0 120 120"><path d="M10 48 Q2 18 34 32 L46 46 L74 46 L86 32 Q118 18 110 48 Q98 70 82 68 L38 68 Q22 70 10 48 Z" fill="#4c1d95" stroke="#1e1038" stroke-width="3"/><path d="M28 24 L42 6 L50 28 Z M92 24 L78 6 L70 28 Z" fill="#fbbf24" stroke="#78350f" stroke-width="2.5"/><ellipse cx="60" cy="64" rx="34" ry="34" fill="#6b21a8" stroke="#1e0a32" stroke-width="4"/><path d="M36 52 L54 58 L38 64 Z M84 52 L66 58 L82 64 Z" fill="#fef08a" stroke="#7c2d12" stroke-width="1.5"/><circle cx="45" cy="58" r="3" fill="#ef4444"/><circle cx="75" cy="58" r="3" fill="#ef4444"/><path d="M40 78 Q60 66 80 78 L75 89 Q60 80 45 89 Z" fill="#180524"/></svg><svg class="boss-electric" viewBox="0 0 120 120"><polyline points="14,34 34,26 28,44 50,36 42,58 62,50" fill="none" stroke="#7dd3fc" stroke-width="2.8" stroke-linecap="round"/><polyline points="102,28 84,40 94,54 74,64 88,82 66,94" fill="none" stroke="#e879f9" stroke-width="2.8" stroke-linecap="round"/></svg>`;
}

/* =====================================================================
 *  6. HELPERS: TOAST, BANNER, LvUp, WEIGHTED ROLLS, LOOT & RELICS
 * ===================================================================== */
function nextUid() { return "u_" + (state.uidCounter++); }
function showToast(msg) {
  const el = document.getElementById("toast"); if (!el) return;
  el.textContent = msg; el.classList.remove("hidden");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
}
function setTicker(msg) { const el = document.getElementById("ticker-bar"); if (el) el.textContent = msg; }
function showFloorBanner(title, sub) {
  const layer = document.getElementById("banner-layer"); if (!layer) return;
  layer.innerHTML = `<div id="floor-banner"><div class="b-title">${title}</div><div class="b-sub">${sub}</div></div>`;
  clearTimeout(activeBannerTimer); activeBannerTimer = setTimeout(() => { layer.innerHTML = ""; }, 2300);
}
function showLvUpVfx(newLv, hpGain, atkGain, unlockedSkills) {
  const ov = document.getElementById("lvup-overlay"); if (!ov) return;
  ov.innerHTML = `<div class="lvup-burst-card"><div class="lvup-rays"></div><div class="lvup-ring"></div><div class="lvup-word">LvUp</div><div class="lvup-sub">Lv.${newLv}　HP +${hpGain}　ATK +${atkGain}</div>${unlockedSkills ? `<div class="lvup-unlock">✨ 解鎖技能：旋風斬 / 一文字斬 / 招架</div>` : ""}</div>`;
  ov.classList.remove("hidden");
  clearTimeout(lvupTimer); lvupTimer = setTimeout(() => { ov.classList.add("hidden"); ov.innerHTML = ""; }, 2400);
}

function gainExp(amt) {
  if (state.level >= MAX_PLAYER_LEVEL) { state.level = MAX_PLAYER_LEVEL; state.exp = 0; return; }
  state.exp += Math.round(amt);
  let leveled = false, hpG = 0, atkG = 0, unlocked = false;
  while (state.level < MAX_PLAYER_LEVEL && state.exp >= state.expNeed) {
    state.exp -= state.expNeed; state.level++;

    state.expNeed = calcExpNeed(state.level);
    hpG += 18; atkG += 3;
    const st = getHeroStats(); state.maxHp = st.maxHp; state.hp = state.maxHp; leveled = true;
  }
  if (leveled) { AudioEngine.playLevelUp(); showLvUpVfx(state.level, hpG, atkG, unlocked); }
  if (inGame) updateHUD(); else renderLobby();
  saveState();
}

function addRage(amt) {
  if (!Number.isFinite(amt) || amt <= 0) return;
  const prev = getNormalizedRage(); state.rage = normalizeRage(prev + amt);
  if (prev < PARRY_RAGE_COST && state.rage >= PARRY_RAGE_COST) setTicker("🛡️ 怒氣達 30！畫倒 V 施放「招架」(0.5s 減傷 70%)");
  if (prev < CYCLONE_RAGE_COST && state.rage >= CYCLONE_RAGE_COST) setTicker("🌀 怒氣達 40！畫圈施放「旋風斬」(1.5×)");
  if (prev < ICHIMONJI_RAGE_COST && state.rage >= ICHIMONJI_RAGE_COST) setTicker("⚡ 怒氣達 50！水平橫斬施放「一文字斬」(2.0×)");
  if (prev < MAX_RAGE && state.rage >= MAX_RAGE) setTicker("🔥 怒氣全滿 100！可連放兩招技能！");
  updateRageAndHpAuras(); updateHUD();
}

function weightedPick(weights) {
  let sum = 0; for (const v of Object.values(weights)) sum += v;
  let r = Math.random() * sum;
  for (const [k, v] of Object.entries(weights)) { r -= v; if (r <= 0) return k; }
  return Object.keys(weights)[0];
}
function applyQualityPenaltyToEquipWeights(baseWeights) {
  const out = Object.assign({}, baseWeights); let shifted = 0;
  const order = ["common", "uncommon", "rare", "epic", "legendary", "ancient"];
  const lowest = order.find(k => k in out) || "common";
  for (const k of Object.keys(out)) {
    if (k !== lowest) { const red = out[k] * ITEM_QUALITY_MULT; shifted += (out[k] - red); out[k] = red; }
  }
  out[lowest] = (out[lowest] || 0) + shifted; return out;
}
function rollOreForFloor(floorIdx, isSpecial = false, linkCount = 1) {
  const theme = FLOOR_THEMES[Math.max(0, Math.min(FLOOR_THEMES.length - 1, floorIdx))];
  const w = Object.assign({}, theme.oreWeights);
  const boost = (1 + (isSpecial ? 0.25 : 0) + Math.max(0, linkCount - 1) * 0.14) * ITEM_QUALITY_MULT;
  for (const k of Object.keys(w)) {
    const r = ORES[k].rarity;
    const sc = floorIdx >= 4 ? (r === "rare" || r === "epic" || r === "legendary") : (r === "uncommon" || r === "rare" || r === "epic" || r === "legendary");
    if (sc) w[k] *= boost;
  }
  return weightedPick(w);
}
function rollDungeonPortalTier() {
  const w = {}; for (const [k, v] of Object.entries(DUNGEON_TIERS)) w[k] = v.weight;
  return weightedPick(w);
}
function getRelicRepairCost(itemLevel) {
  if (itemLevel <= 5)  return { gold: 45 + itemLevel * 10,  mats: { copperIngot: 3 } };
  if (itemLevel <= 10) return { gold: 95 + itemLevel * 12,  mats: { ironIngot: 3, copperIngot: 2 } };
  if (itemLevel <= 16) return { gold: 180 + itemLevel * 15, mats: { silverIngot: 3, goldIngot: 2 } };
  if (itemLevel <= 24) return { gold: 310 + itemLevel * 18, mats: { goldIngot: 3, bloodIngot: 3 } };
  return { gold: 480 + itemLevel * 22, mats: { mithrilIngot: 4, bloodIngot: 3, goldIngot: 2 } };
}

const EQUIP_TIER_BASE_NAMES = {
  weapon: ["礦刃","長劍","重斧","裂地戟","巨刃"],
  helmet: ["礦帽","鐵盔","鋼冠","戰盔","皇冠"],
  armor: ["皮甲","鎖甲","胸甲","板甲","皇家之鎧"],
  gloves: ["皮套","護手","戰爪","臂甲","神拳"],
  pants: ["護腿","鐵褲","脛甲","戰腿","龍鱗腿"],
  boots: ["礦靴","疾靴","鐵靴","影靴","穹空靴"],
  ring: ["銅戒","銀戒","曜金戒","血晶戒","星穹戒"],
};
const EQUIP_ADJECTIVES = {
  common: ["粗製","斑駁","簡陋","沉穩","樸實","舊式","厚木","鈍鐵"],
  uncommon: ["鋒利","堅固","耐磨","靈巧","精工","紮實","銳角","護身"],
  rare: ["淬火","秘紋","銳利","厚重","寒芒","裂石","銀光","破風"],
  epic: ["狂怒","破軍","耀金","凜冽","噬鋼","震岳","霜刃","鎮魂"],
  legendary: ["滅世","熾焰","裁決","神鑄","雷鳴","天罰","星裂","焚界"],
  ancient: ["殘忍","勇猛","霸王","噬淵","不朽","皇權","寂滅","萬劫","天穹","逆命"],
};
const recentAdjHistory = [];
function pickEquipmentAdjective(rarity) {
  const pool = EQUIP_ADJECTIVES[rarity] || EQUIP_ADJECTIVES.common;
  const avail = pool.filter(a => !recentAdjHistory.includes(a));
  const pickFrom = avail.length ? avail : pool;
  const adj = pickFrom[Math.floor(Math.random() * pickFrom.length)];
  recentAdjHistory.push(adj);
  if (recentAdjHistory.length > 4) recentAdjHistory.shift();
  return adj;
}
function buildEquipmentName(type, tier, rarity, customName = null) {
  const baseNames = EQUIP_TIER_BASE_NAMES[type] || EQUIP_TIER_BASE_NAMES.weapon;
  let base = baseNames[Math.max(0, Math.min(4, (tier || 1) - 1))];
  if (customName) {
    const cleaned = String(customName).replace(/^遠古[•・]/, "").trim();
    if (rarity === "ancient" && cleaned && !baseNames.includes(cleaned)) base = cleaned;
    else if (rarity !== "ancient" && cleaned) return cleaned;
  }
  const adj = pickEquipmentAdjective(rarity);
  return rarity === "ancient" ? `遠古•${adj}${base}` : `${adj}${base}`;
}

function createEquipmentItem(rawSlot, itemLevel, rarity, customName = null, bonusMult = 1.0) {
  itemLevel = Math.max(1, Math.min(MAX_PLAYER_LEVEL, Math.round(Number(itemLevel) || 1)));
  const type = slotToType(rawSlot), r = RARITIES[rarity] || RARITIES.common;
  const tier = getEquipTierForLevel(itemLevel);
  const tierMult = [0, 1.0, 1.38, 1.85, 2.45, 3.20][tier] || 1.0;
  const m = r.mult * tierMult * (1 + (itemLevel - 1) * 0.14) * bonusMult;
  const names = {
    weapon: ["礦刃","長劍","重斧","裂地戟","戰鎚"], helmet: ["礦帽","鐵盔","鋼冠","戰盔","聖冠"],
    armor: ["皮甲","鎖甲","胸甲","板甲","聖鎧"], gloves: ["皮套","護手","戰爪","臂甲","神拳"],
    pants: ["護腿","鐵褲","脛甲","戰腿","龍鱗腿"], boots: ["礦靴","疾靴","鐵靴","影靴","穹空靴"],
    ring: ["銅戒","銀戒","曜金戒","血晶戒","星穹戒"],
  };
  const pool = names[type] || names.weapon;
  const eq = { uid: nextUid(), slot: type, name: buildEquipmentName(type, tier, rarity, customName), level: itemLevel, rarity, atk: 0, def: 0, hp: 0, aspd: 0 };
  if (type === "weapon") { eq.atk = Math.round(7 * m); eq.aspd = Number((0.03 * r.mult).toFixed(2)); }
  else if (type === "helmet") { eq.def = Math.round(2.5 * m); eq.hp = Math.round(16 * m); }
  else if (type === "armor")  { eq.def = Math.round(4 * m);   eq.hp = Math.round(28 * m); }
  else if (type === "gloves") { eq.atk = Math.round(3 * m);   eq.aspd = Number((0.04 * r.mult).toFixed(2)); eq.def = Math.round(1.5 * m); }
  else if (type === "pants")  { eq.def = Math.round(3 * m);   eq.hp = Math.round(20 * m); }
  else if (type === "boots")  { eq.def = Math.round(2 * m);   eq.aspd = Number((0.05 * r.mult).toFixed(2)); eq.hp = Math.round(10 * m); }
  else { eq.atk = Math.round(2.5 * m); eq.def = Math.round(1.5 * m); eq.hp = Math.round(12 * m); eq.aspd = Number((0.02 * r.mult).toFixed(2)); }
  eq.affixes = rollEquipAffixes(rarity, tier, itemLevel, rawSlot);
  return eq;
}
function rollEquipAffixes(rarity, tier, itemLevel, rawSlot) {
  const appearChance = { common: 0.15, uncommon: 0.30, rare: 0.50, epic: 0.70, legendary: 0.85, ancient: 1.0 }[rarity] ?? 0.15;
  if (Math.random() >= appearChance) return [];
  const maxCount = { common: 1, uncommon: 1, rare: 2, epic: 2, legendary: 3, ancient: 3 }[rarity] || 1;
  const count = 1 + Math.floor(Math.random() * maxCount);
  const slotType = slotToType(rawSlot);
  const slotPool = {
    critRate: ["weapon", "helmet", "armor", "ring"],
    lifesteal: ["weapon", "ring"],
    dmgReduce: ["helmet", "armor", "pants", "boots"],
    rageOnHit: ["helmet", "armor", "pants", "boots"],
    weaponDmgPct: ["gloves"],
  };
  const clamp01 = v => Math.max(0, Math.min(1, v));
  const lvT = clamp01(((itemLevel || 1) - 1) / 49);
  const tierT = clamp01(((tier || 1) - 1) / 4);
  const scaleT = lvT * 0.65 + tierT * 0.35;
  const lerp = (a, b) => a + (b - a) * scaleT;
  const defs = [
    { key: "critRate", label: "爆擊率", unit: "%", lo: lerp(1, 5), hi: lerp(2, 9) },
    { key: "lifesteal", label: "傷害吸血", unit: "%", lo: lerp(1, 3), hi: lerp(1, 5) },
    { key: "dmgReduce", label: "人物減傷", unit: "%", lo: lerp(1, 4), hi: lerp(2, 7) },
    { key: "rageOnHit", label: "受傷增怒", unit: "", lo: lerp(1, 2), hi: lerp(1, 4) },
    { key: "weaponDmgPct", label: "武器傷害", unit: "%", lo: lerp(3, 12), hi: lerp(5, 20) },
  ].filter(a => (slotPool[a.key] || []).includes(slotType))
   .sort(() => Math.random() - 0.5);
  return defs.slice(0, count).map(a => ({
    key: a.key, label: a.label, unit: a.unit,
    value: Math.max(1, Math.round(a.lo + Math.random() * (a.hi - a.lo))),
  }));
}
function getDungeonChestRarityWeights() {
  if (dungeonTier === "abyss") return { common: 6, uncommon: 14, rare: 24, epic: 28, legendary: 19, ancient: 9 };
  if (dungeonTier === "elite") return { common: 16, uncommon: 24, rare: 28, epic: 20, legendary: 9, ancient: 3 };
  return { common: 30, uncommon: 34, rare: 24, epic: 9, legendary: 3 };
}
function rollEquipmentDrop(sourceKind, floorIdx) {
  // Rarity pool depends only on monster type, field and dungeon alike.
  // Chest keeps its own weights. Relics stay on their separate track.
  let w;
  if (sourceKind === "boss") w = { uncommon: 16, rare: 24, epic: 26, legendary: 20, ancient: 14 };
  else if (sourceKind === "chest") w = getDungeonChestRarityWeights();
  else if (sourceKind === "elite" || sourceKind === "elite_dungeon" || sourceKind === "miniboss")
    w = { common: 18, uncommon: 32, rare: 28, epic: 16, legendary: 6 };
  else if (sourceKind === "rare" || sourceKind === "rare_dungeon")
    w = { common: 30, uncommon: 38, rare: 24, epic: 8 };
  else w = { common: 52, uncommon: 34, rare: 14 };
  w = applyQualityPenaltyToEquipWeights(w);
  const rarity = weightedPick(w);
  const types = Object.keys(ITEM_TYPES), type = types[Math.floor(Math.random() * types.length)];
  const baseLv = inDungeon ? Math.max(1, dungeonLevel + Math.floor(Math.random() * 3) - 1)
    : Math.max(1, state.level + Math.floor(Math.random() * 4) - 1);
  return createEquipmentItem(type, baseLv, rarity);
}
function createAncientRelic(floorIdx) {
  const itemLevel = inDungeon ? Math.max(1, dungeonLevel + Math.floor(Math.random() * 2)) : Math.max(1, Math.min(state.level + 5, floorIdx * 4 + 2));
  const types = Object.keys(ITEM_TYPES), type = types[Math.floor(Math.random() * types.length)];
  const titles = ["古龍遺骸","失落星核","遠古王印","深淵秘典","時光聖器"];
  return { uid: nextUid(), name: `${titles[Math.floor(Math.random() * titles.length)]}（${ITEM_TYPES[type]}）`, slot: type, itemLevel, repairCost: getRelicRepairCost(itemLevel) };
}
function rollRecipeDrop() { return null; }

/* =====================================================================
 *  7. GRID & TILE CREATION
 * ===================================================================== */
function createEmptyTile() { return { type: "empty", id: nextUid() }; }
function createVeinTile(floorIdx, forcedLv = null) {
  const theme = FLOOR_THEMES[Math.max(0, Math.min(FLOOR_THEMES.length - 1, floorIdx))];
  const lv = forcedLv != null ? forcedLv : theme.veinLv[Math.floor(Math.random() * theme.veinLv.length)];
  const isSpecial = Math.random() < (inDungeon ? Math.min(0.22, theme.specialRate + 0.03) : theme.specialRate);
  const baseHp = [0, 20, 48, 105, 195, 320][lv] || 24;
  const hp = Math.round(baseHp * (isSpecial ? 1.3 : 1));
  return { type: "vein", id: nextUid(), lv, hp, maxHp: hp, isSpecial, lockedGroupSize: 1, hasStairs: false, hasKey: false };
}
function rollMonsterLevel(floorIdx) {
  if (inDungeon) return dungeonLevel;
  const [minL, maxL] = FLOOR_THEMES[floorIdx].monsterLv;
  return minL + Math.floor(Math.random() * (maxL - minL + 1));
}

function trySpawn2x2Monster(r, c, tile) {
  const br = Math.min(ROWS - 2, r), bc = Math.min(COLS - 2, c);
  // Protect critical tiles
  for (let dr = 0; dr < 2; dr++) for (let dc = 0; dc < 2; dc++) {
    const nt = grid[br + dr]?.[bc + dc];
    if (nt && (nt.type === "portal" || nt.type === "chest" || nt.isBossAnchor || nt.isBossPart || (nt.type === "vein" && (nt.hasStairs || nt.hasKey)))) {
      return false;
    }
  }
  tile.w = 2; tile.h = 2;
  tile.isBig2x2 = true;
  tile.isBossAnchor = true; // reuse multi-tile overlay renderer
  tile.hp = Math.round(tile.hp * 2.0);
  tile.maxHp = tile.hp;
  tile.atk = Math.round(tile.atk * 2.0);
  tile.exp = Math.round(tile.exp * 2.0);
  tile.gold = Math.round(tile.gold * 2.0);
  for (let dr = 0; dr < 2; dr++) for (let dc = 0; dc < 2; dc++) {
    const rr = br + dr, cc = bc + dc;
    const nt = grid[rr]?.[cc];
    if (nt && nt.type === "vein") {
      spawnOreShatterFx(rr, cc, nt.lv);
      if (inDungeon) dungeonVeinsBroken++;
    }
    if (dr === 0 && dc === 0) grid[rr][cc] = tile;
    else grid[rr][cc] = { type: "monster", isBossPart: true, anchorRow: br, anchorCol: bc, id: tile.id };
  }
  spawnBurst(br, bc, "merge-elite", 2.0);
  spawnFloatText(br, bc, "巨型2×2現身！", "crit", 0, -14);
  return true;
}

function createMonsterTile(floorIdx, forcedTier = null, forcedId = null, forceMiniBoss = false, forceFlameCharge = false) {
  const theme = FLOOR_THEMES[Math.max(0, Math.min(FLOOR_THEMES.length - 1, floorIdx))];
  const dt = inDungeon ? DUNGEON_TIERS[dungeonTier] : null;
  const mLv = rollMonsterLevel(floorIdx);

  if (forceMiniBoss) {
    const mb = WILD_MINIBOSSES[theme.miniBoss] || WILD_MINIBOSSES.mineBehemoth;
    const scale = 1 + Math.max(0, state.level - 1) * 0.08;
    const maxHp = Math.round(mb.hp * scale * theme.hpScale * MONSTER_STRENGTH_MULT);
    return {
      type: "monster", id: nextUid(), monsterId: mb.id, name: mb.name, lv: mLv + 2,
      tier: "miniboss", isMiniBoss: true, isBoss: false, hp: maxHp, maxHp,
      atk: Math.round(mb.atk * (1 + Math.max(0, state.level - 1) * 0.06) * theme.atkScale * MONSTER_STRENGTH_MULT * BOSS_DMG_MULT),
      atkCd: mb.atkCd, atkTimer: mb.atkCd * (0.5 + Math.random() * 0.5),
      exp: Math.round(mb.exp * (1 + floorIdx * 0.15)), gold: Math.round(mb.gold * (1 + floorIdx * 0.15)),
      merging: false, hasFlameCharge: false, atkCount: 0,
    };
  }
  const mId = forcedId || theme.monsters[Math.floor(Math.random() * theme.monsters.length)];
  const base = MONSTERS[mId] || MONSTERS.slime;
  const eliteChance = inDungeon ? (dungeonTier === "abyss" ? 0.36 : dungeonTier === "elite" ? 0.30 : 0.24) : 0.16;
  const tier = forcedTier || (Math.random() < eliteChance ? "elite" : "normal");
  const hpMult = tier === "elite" ? 2.6 : tier === "rare" ? 1.85 : 1.0;
  const atkMult = tier === "elite" ? 1.7 : tier === "rare" ? 1.35 : 1.0;
  const cdMult = tier === "elite" ? 0.85 : tier === "rare" ? 0.92 : 1.0;
  const rewardMult = tier === "elite" ? 3.1 : tier === "rare" ? 2.0 : 1.0;
  const WARRIOR_FLAME_IDS = new Set(["ironGuard", "beetle", "emberGolem", "golem"]);
  const hasFlameCharge = (tier === "elite") && WARRIOR_FLAME_IDS.has(mId) && (forceFlameCharge || Math.random() < ELITE_FLAME_CHARGE_RATE);
  const dHp = dt ? dt.hpMult * 1.25 : 1.0, dAtk = dt ? dt.atkMult * 1.25 : 1.0, dExp = dt ? dt.expMult : 1.0, dGold = dt ? dt.goldMult : 1.0;
  const maxHp = Math.round(base.hp * hpMult * dHp * theme.hpScale * (1 + floorIdx * 0.18) * MONSTER_STRENGTH_MULT);
  return {
    type: "monster", id: nextUid(), monsterId: mId,
    name: (tier === "elite" ? "菁英・" : tier === "rare" ? "稀有・" : "") + base.name,
    lv: mLv + (tier === "elite" ? 1 : 0),
    tier, isMiniBoss: false, isBoss: false, hp: maxHp, maxHp,
    atk: Math.round(base.atk * atkMult * dAtk * theme.atkScale * (1 + floorIdx * 0.12) * (1 + mLv * 0.03) * MONSTER_STRENGTH_MULT),
    atkCd: Number((base.atkCd * cdMult).toFixed(2)),
    atkTimer: base.atkCd * (0.45 + Math.random() * 0.55),
    exp: Math.round(base.exp * rewardMult * dExp * (1 + floorIdx * 0.16)),
    gold: Math.round(base.gold * rewardMult * dGold * (1 + floorIdx * 0.16)),
    merging: false, hasFlameCharge, atkCount: 0, chargingDir: null,
  };
}
function createBossAnchorTile(floorIdx) {
  const dt = DUNGEON_TIERS[dungeonTier] || DUNGEON_TIERS.normal;
  const theme = FLOOR_THEMES[Math.max(0, Math.min(FLOOR_THEMES.length - 1, floorIdx))];
  const scale = (1 + floorIdx * 0.35 + Math.max(0, dungeonLevel - 1) * 0.10) * theme.hpScale;
  const maxHp = Math.round(BOSS_TEMPLATE.baseHp * scale * dt.hpMult * MONSTER_STRENGTH_MULT);
  return {
    type: "monster", id: nextUid(), monsterId: BOSS_TEMPLATE.id, name: BOSS_TEMPLATE.name, lv: dungeonLevel + 3,
    tier: "boss", isBoss: true, isBossAnchor: true, isMiniBoss: false, w: 2, h: 2, hp: maxHp, maxHp,
    atk: Math.round(BOSS_TEMPLATE.baseAtk * (1 + floorIdx * 0.25) * theme.atkScale * dt.atkMult * MONSTER_STRENGTH_MULT * BOSS_DMG_MULT),
    atkCd: BOSS_TEMPLATE.atkCd, atkTimer: BOSS_TEMPLATE.atkCd * 0.85,
    exp: Math.round(BOSS_TEMPLATE.exp * (1 + floorIdx * 0.3) * dt.expMult),
    gold: Math.round(BOSS_TEMPLATE.gold * (1 + floorIdx * 0.3) * dt.goldMult),
    merging: false, atkCount: 0, skillCycle: 0, skillTelegraphed: false, leapTelegraphed: false, leapTarget: null,
  };
}

// Gate bosses (batch 1): single-phase only, no Phase 2 yet.
// Every board advances 10m; reaching 90/190/290m always spawns the gate
// boss, every time the player arrives at that layer again.
const GATE_BOSSES = {
  90:  { depth: 90,  floorIdx: 0, name: "裂岩巨像",   w: 3, h: 3, cssClass: "gate-boss-90",  skill: "slam",   skillName: "碎地重錘", img: "https://i.ibb.co/rKQkqfvc/image.png" },
  190: { depth: 190, floorIdx: 1, name: "熔鐵看守者", w: 3, h: 3, cssClass: "gate-boss-190", skill: "charge", skillName: "火焰衝鋒", img: "https://i.ibb.co/wr25HL3c/image.png" },
  290: { depth: 290, floorIdx: 2, name: "掘墓織網者", w: 2, h: 2, cssClass: "gate-boss-290", skill: "web",    skillName: "蛛網纏繞", img: "https://i.ibb.co/b5kqdLTr/image.png" },
  390: { depth: 390, floorIdx: 3, name: "血咒審判官", w: 2, h: 2, cssClass: "gate-boss-390", skill: "curse",  skillName: "血咒審判", img: "https://i.ibb.co/Lz48Pfj6/ezgif-com-apng-maker.png", skillImg: "https://i.ibb.co/ycnpyqtc/image.png" },
};
const gateBossImgReady = {};
function preloadGateBossImages() {
  if (typeof Image === "undefined") return;
  for (const gate of Object.values(GATE_BOSSES)) {
    if (!gate.img || gateBossImgReady[gate.depth]) continue;
    const im = new Image();
    im.onload = () => { gateBossImgReady[gate.depth] = true; renderBossOverlay(); };
    im.onerror = () => { gateBossImgReady[gate.depth] = false; };
    im.src = gate.img;
    if (gate.skillImg) { const si = new Image(); si.src = gate.skillImg; }
  }
}
preloadGateBossImages();
function gateBossForFloor(floorIdx) {
  return Object.values(GATE_BOSSES).find(g => g.floorIdx === floorIdx) || null;
}
function milestoneDepthForFloor(floorIdx) {
  // Every board advances 10m; the 90/190/290m board is the gate boss.
  // Killing it lets the next push reach the next hundred (100/200/300m).
  return floorIdx * 100 + 90;
}
function createWorldBossTile(floorIdx) {
  const theme = FLOOR_THEMES[Math.max(0, Math.min(FLOOR_THEMES.length - 1, floorIdx))];
  const gate = gateBossForFloor(floorIdx);
  const milestoneDepth = milestoneDepthForFloor(floorIdx);
  const scale = (2.6 + floorIdx * 0.85) * theme.hpScale;
  const maxHp = Math.round(BOSS_TEMPLATE.baseHp * scale * MONSTER_STRENGTH_MULT * 1.4);
  return {
    type: "monster", id: nextUid(), monsterId: BOSS_TEMPLATE.id,
    name: gate ? gate.name : `世界王・${theme.name}霸主`, lv: theme.monsterLv[1] + 5,
    tier: "boss", isBoss: true, isBossAnchor: true, isWorldBoss: true,
    gateBossDepth: gate ? gate.depth : null, gatePhase: 1, gateSkillCount: 0,
    worldBossFloorIdx: floorIdx, worldBossDepth: milestoneDepth,
    isMiniBoss: false, w: gate ? gate.w : 3, h: gate ? gate.h : 3, hp: maxHp, maxHp,
    atk: Math.round(Math.max(
      Math.round(BOSS_TEMPLATE.baseAtk * (1.45 + floorIdx * 0.35) * theme.atkScale * MONSTER_STRENGTH_MULT * BOSS_DMG_MULT),
      Math.round(((WILD_MINIBOSSES[theme.miniBoss] || {}).atk || 15) * 2.0 * 1.25 * theme.atkScale)
    ) * 1.4),
    atkCd: 2.1, atkTimer: 1.8,
    exp: Math.round(BOSS_TEMPLATE.exp * (2.2 + floorIdx * 0.6)),
    gold: Math.round(BOSS_TEMPLATE.gold * (2.5 + floorIdx * 0.7)),
    merging: false, atkCount: 0, skillCycle: 0, skillTelegraphed: false, leapTelegraphed: false, leapTarget: null,
  };
}
function createDynamiteTile() { return { type: "dynamite", id: nextUid(), armed: false }; }
function createPortalTile(kind, tier = null, lv = null) { return { type: "portal", id: nextUid(), kind, tier, lv }; }
function createChestTile() { return { type: "chest", id: nextUid(), opened: false, opening: false }; }
function createLootTile(lootKind, payload) {
  let rarity = "common";
  if (lootKind === "ore") rarity = ORES[payload.oreId]?.rarity || "common";
  else if (lootKind === "potion") rarity = POTIONS[payload.potionId]?.rarity || "common";
  else if (lootKind === "herb") rarity = HERBS[payload.herbId]?.rarity || "common";
  else if (lootKind === "equip") rarity = payload.equip?.rarity || "common";
  else if (lootKind === "relic") rarity = "ancient";
  else if (lootKind === "recipe") rarity = "legendary";
  else if (lootKind === "key") rarity = "key";
  else if (lootKind === "pet") rarity = payload.pet?.rarity || "common";
  return { type: "loot", id: nextUid(), lootKind, rarity, ...payload };
}

function countActiveEnemiesAll() {
  let c = 0;
  for (let r = 0; r < ROWS; r++) for (let col = 0; col < COLS; col++) { const t = grid[r]?.[col]; if (t && t.type === "monster" && !t.isBossPart) c++; }
  return c;
}
function hasWildMiniBossOnGrid() {
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r]?.[c]?.isMiniBoss) return true;
  return false;
}
function hasPortalOnGrid(kind) {
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const t = grid[r]?.[c]; if (t && t.type === "portal" && t.kind === kind) return true; }
  return false;
}
function hasChestOnGrid() {
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r]?.[c]?.type === "chest") return true;
  return false;
}
function listActiveEnemies() {
  const res = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const t = grid[r]?.[c]; if (t && t.type === "monster" && !t.isBossPart) res.push({ row: r, col: c, tile: t }); }
  return res;
}

function applyFloorThemeClass() {
  const mc = document.getElementById("mine-container"); if (!mc) return;
  mc.className = "";
  mc.classList.add(inDungeon ? (DUNGEON_TIERS[dungeonTier]?.themeClass || "theme-dungeon-normal") : FLOOR_THEMES[currentFloorIdx].themeClass);
}
function clearLinkedGlowOverlay() {
  const gl = document.getElementById("linked-glow-layer"), bl = document.getElementById("linked-badge-layer");
  if (gl) gl.innerHTML = ""; if (bl) bl.innerHTML = "";
  lastLinkSig = ""; cachedLinkedGroups = [];
}
function clearGroundFlames() {
  flameTimers.forEach(clearTimeout); flameTimers = [];
  const fl = document.getElementById("ground-flame-layer"); if (fl) fl.innerHTML = "";
}
function resetPushUpVisuals() {
  pushUpTimers.forEach(clearTimeout); pushUpTimers = [];
  pushUpLock = false; pushUpReadyAt = 0; wasPushUpReady = false; pushUpColsSig = "";
  const al = document.getElementById("pushup-arrow-layer"), st = document.getElementById("pushup-stage");
  if (al) al.innerHTML = ""; if (st) st.innerHTML = "";
}

let gateKillDepth = null; // depth whose gate boss was just killed on this board
function showBossIntro(name, lv) {
  document.querySelectorAll(".boss-intro").forEach(el => el.remove());
  const el = document.createElement("div");
  el.className = "boss-intro";
  el.innerHTML = `<div class="boss-intro-name">${name}</div>`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1550);
}
function spawnGateBossBoard(floorIdx) {
  gateKillDepth = null;
  const milestoneDepth = milestoneDepthForFloor(floorIdx);
  currentDepth = milestoneDepth;
  if (currentDepth > state.maxDepth) state.maxDepth = currentDepth;
  state.floorProgress[floorIdx] = Math.max(state.floorProgress[floorIdx] || 0, 90);
  grid = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) grid[r][c] = createVeinTile(floorIdx);
  const br = 2, bc = 1;
  preloadGateBossImages();
  const wb = createWorldBossTile(floorIdx);
  grid[br][bc] = wb;
  for (let dr = 0; dr < wb.h; dr++) for (let dc = 0; dc < wb.w; dc++) {
    if (dr === 0 && dc === 0) continue;
    grid[br + dr][bc + dc] = { type: "monster", isBossPart: true, anchorRow: br, anchorCol: bc, id: wb.id };
  }
  applyFloorThemeClass(); renderMineGrid(true); updateHUD(); saveState();
  setTicker(`👑 抵達 ${milestoneDepth}m 守門層！擊敗 ${wb.w}×${wb.h}「${wb.name}」後即可推進至 ${(floorIdx + 1) * 100}m 並開放該層傳送點。`);
  showBossIntro(wb.name, wb.lv);
  syncCombatBgm();
  return wb;
}
function maybeSpawnGateBossOnBoard() {
  if (inDungeon || isDead) return false;
  const gate = gateBossForFloor(currentFloorIdx);
  if (!gate) return false;
  if (currentDepth < gate.depth || currentDepth >= gate.depth + 10) return false;
  if (currentDepth === gateKillDepth) return false; // just killed here; next push advances
  if (grid.flat().some(t => t && t.isBossAnchor)) return false;
  spawnGateBossBoard(currentFloorIdx);
  return true;
}
function generateMineGrid(forceChest = false) {
  commitPendingChestRewardIfAny();
  resetPushUpVisuals();
  resetBossLeapState();
  clearPlayerDebuffs();
  clearPlayerStun();
  clearParry();
  mergeSessionId++; mergeLock = false; chargeLock = false;
  if (mergeTimer) { clearTimeout(mergeTimer); mergeTimer = null; }
  clearLinkedGlowOverlay(); clearGroundFlames();
  autoTarget = null;
  dungeonFloorTotalVeins = 0; dungeonVeinsBroken = 0;
  dungeonStairsSpawned = false; dungeonPortalSpawned = false; dungeonStairsVeinIndex = -1;
  dungeonHasChest = false; dungeonChestOpened = false; dungeonKeyVeinIndex = -1; dungeonKeySpawned = false; dungeonFloorHasKey = false;

  grid = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  const theme = FLOOR_THEMES[Math.max(0, Math.min(FLOOR_THEMES.length - 1, currentFloorIdx))];

  if (!inDungeon) {
    if (maybeSpawnGateBossOnBoard()) return;
    const minLv = Math.min(...theme.veinLv);
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) grid[r][c] = createVeinTile(currentFloorIdx, minLv);
    applyFloorThemeClass(); renderMineGrid(true); updateHUD();
    return;
  }

  let initialMonsterBudget = DUNGEON_INIT_MONSTER_CAP;
  if (isDungeonBossFloor(dungeonTier, dungeonFloor)) {
    const br = 2, bc = 1;
    const boss = createBossAnchorTile(currentFloorIdx);
    grid[br][bc] = boss;
    grid[br][bc + 1] = { type: "monster", isBossPart: true, anchorRow: br, anchorCol: bc, id: boss.id };
    grid[br + 1][bc] = { type: "monster", isBossPart: true, anchorRow: br, anchorCol: bc, id: boss.id };
    grid[br + 1][bc + 1] = { type: "monster", isBossPart: true, anchorRow: br, anchorCol: bc, id: boss.id };
    initialMonsterBudget = Math.max(0, DUNGEON_INIT_MONSTER_CAP - 1);
    showBossIntro("!!!!!", boss.lv);
  }

  const freeCells = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (!grid[r][c]) freeCells.push([r, c]);
  for (let i = freeCells.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [freeCells[i], freeCells[j]] = [freeCells[j], freeCells[i]]; }

  if (forceChest || Math.random() < DUNGEON_CHEST_SPAWN_RATE) {
    dungeonHasChest = true;
    const midIdx = freeCells.findIndex(([r]) => r >= 2 && r <= 6);
    const [cr, cc] = midIdx >= 0 ? freeCells.splice(midIdx, 1)[0] : freeCells.shift();
    grid[cr][cc] = createChestTile();
  }

  const extraMonsters = Math.min(initialMonsterBudget, dungeonFloor === 3 ? 2 : (2 + (Math.random() < 0.55 ? 1 : 0)));
  for (let i = 0; i < extraMonsters && freeCells.length; i++) {
    const [mr, mc] = freeCells.shift();
    grid[mr][mc] = createMonsterTile(currentFloorIdx);
  }

  const veinCoords = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (!grid[r][c]) { grid[r][c] = createVeinTile(currentFloorIdx); veinCoords.push([r, c]); }
  }
  dungeonFloorTotalVeins = veinCoords.length;

  for (let i = veinCoords.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [veinCoords[i], veinCoords[j]] = [veinCoords[j], veinCoords[i]]; }
  if (dungeonFloor < getDungeonMaxFloors(dungeonTier) && freeCells.length) {
    const [er, ec] = freeCells.shift();
    grid[er][ec] = createPortalTile("exit");
    dungeonPortalSpawned = true;
  }
  if (dungeonFloor < getDungeonMaxFloors(dungeonTier) && veinCoords.length) {
    const [sr, sc] = veinCoords.shift();
    grid[sr][sc].hasStairs = true;
    dungeonStairsVeinIndex = 1;
  }
  if (dungeonHasChest && veinCoords.length) {
    const [kr, kc] = veinCoords.shift();
    grid[kr][kc].hasKey = true;
    dungeonKeyVeinIndex = 1;
  }

  applyFloorThemeClass(); renderMineGrid(true); updateHUD();
  scheduleMergeCheck(650);
}

/* =====================================================================
 *  8. SIZING, RENDERING, PUSH-UP ARROWS & ADVANCE
 * ===================================================================== */
function syncMineGridSize() {
  const wrap = document.getElementById("mine-area-wrap"); if (!wrap || !inGame) return;
  const availW = Math.min(wrap.clientWidth - 18, 444), availH = Math.max(250, wrap.clientHeight - 18), gap = 4;
  cellSize = Math.max(40, Math.min(72, Math.min(Math.floor((availW - gap * (COLS - 1)) / COLS), Math.floor((availH - gap * (ROWS - 1)) / ROWS))));
  cellGap = gap;
  document.documentElement.style.setProperty("--cell-size", cellSize + "px");
  document.documentElement.style.setProperty("--cell-gap", cellGap + "px");
  const mc = document.getElementById("mine-container");
  if (mc) { mc.style.width = (cellSize * COLS + cellGap * (COLS - 1)) + "px"; mc.style.height = (cellSize * ROWS + cellGap * (ROWS - 1)) + "px"; }
  updateLinkedGlowOverlay(true); renderBossOverlay(); updatePushUpArrows(); renderPetCompanion(true);
}
function getCellRect(r, c) { return { x: c * (cellSize + cellGap), y: r * (cellSize + cellGap), w: cellSize, h: cellSize }; }

function computeLinkedGroups() {
  const vis = Array.from({ length: ROWS }, () => Array(COLS).fill(false)), groups = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (vis[r][c]) continue;
    const t = grid[r]?.[c]; if (!t || t.type !== "vein" || !t.isSpecial) continue;
    const q = [[r, c]], cells = []; vis[r][c] = true;
    while (q.length) {
      const [cr, cc] = q.shift(); cells.push([cr, cc]);
      for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
        const nr = cr + dr, nc = cc + dc;
        if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || vis[nr][nc]) continue;
        const nt = grid[nr]?.[nc];
        if (nt && nt.type === "vein" && nt.isSpecial) { vis[nr][nc] = true; q.push([nr, nc]); }
      }
    }
    if (cells.length >= 2) groups.push(cells);
  }
  return groups;
}
function getLinkedGroupAt(r, c) { return cachedLinkedGroups.find(g => g.some(([gr, gc]) => gr === r && gc === c)) || null; }

function updateLinkedGlowOverlay(force = false) {
  const gl = document.getElementById("linked-glow-layer"), bl = document.getElementById("linked-badge-layer");
  if (!gl || !bl) return;
  const groups = computeLinkedGroups(); cachedLinkedGroups = groups;
  const sig = groups.map(g => g.map(([r, c]) => r + "," + c).sort().join("|")).sort().join(";");
  if (!force && sig === lastLinkSig) return; lastLinkSig = sig;
  if (!groups.length) { gl.innerHTML = ""; bl.innerHTML = ""; return; }
  let gHtml = "", bHtml = ""; const bleed = Math.round(cellSize * 0.24);
  for (const g of groups) {
    const set = new Set(g.map(([r, c]) => r + "_" + c)); let minR = 99, minC = 99;
    for (const [r, c] of g) {
      if (r < minR || (r === minR && c < minC)) { minR = r; minC = c; }
      const rc = getCellRect(r, c);
      gHtml += `<div class="link-leak-cell" style="left:${rc.x}px;top:${rc.y}px;width:${rc.w}px;height:${rc.h}px;"></div>`;
      if (!set.has((r-1)+"_"+c)) gHtml += `<div class="link-leak-edge top" style="left:${rc.x-2}px;top:${rc.y-bleed}px;width:${rc.w+4}px;height:${bleed+2}px;"></div>`;
      if (!set.has((r+1)+"_"+c)) gHtml += `<div class="link-leak-edge bottom" style="left:${rc.x-2}px;top:${rc.y+rc.h-2}px;width:${rc.w+4}px;height:${bleed+2}px;"></div>`;
      if (!set.has(r+"_"+(c-1))) gHtml += `<div class="link-leak-edge left" style="left:${rc.x-bleed}px;top:${rc.y-2}px;width:${bleed+2}px;height:${rc.h+4}px;"></div>`;
      if (!set.has(r+"_"+(c+1))) gHtml += `<div class="link-leak-edge right" style="left:${rc.x+rc.w-2}px;top:${rc.y-2}px;width:${bleed+2}px;height:${rc.h+4}px;"></div>`;
    }
    const anc = getCellRect(minR, minC);
    bHtml += `<div class="link-badge" style="left:${anc.x+2}px;top:${Math.max(0, anc.y-4)}px;">連×${g.length}</div>`;
  }
  gl.innerHTML = gHtml; bl.innerHTML = bHtml;
}

// Leap/charge/merge lock generations + start times, for watchdog recovery.
// A generation bump invalidates any stale landing/unlock callback.
let bossLeapGeneration = 0, bossLeapStartedAt = 0;
let chargeLockGeneration = 0, chargeLockStartedAt = 0;
let mergeLockGeneration = 0, mergeLockStartedAt = 0;
// Set only while a leap landing smashes veins, so breakTile cannot spawn a
// fresh 2x2 footprint underneath (and tearing) the landing boss.
let suppressBig2x2Spawn = false;

function resolveMonsterAt(r, c) {
  const t = grid[r]?.[c];
  if (!t || t.type !== "monster") return null;
  if (!t.isBossPart) return { row: r, col: c, tile: t };
  const a = grid[t.anchorRow]?.[t.anchorCol];
  if (a && a.type === "monster" && a.isBossAnchor && a.id === t.id) return { row: t.anchorRow, col: t.anchorCol, tile: a };
  // Stale anchorRow/anchorCol (e.g. footprint was moved): find the real anchor.
  for (let rr = 0; rr < ROWS; rr++) for (let cc = 0; cc < COLS; cc++) {
    const cell = grid[rr]?.[cc];
    if (cell && cell.isBossAnchor && cell.id === t.id) return { row: rr, col: cc, tile: cell };
  }
  return null;
}

function restoreHiddenLeapCells(m) {
  if (!m || !Array.isArray(m._hiddenLootCells) || !m._hiddenLootCells.length) return;
  const remaining = [];
  for (const h of m._hiddenLootCells) {
    const tile = h.tile;
    if (tile && tile.isBossAnchor && ((tile.w || 1) > 1 || (tile.h || 1) > 1)) {
      const w = tile.w || 2, hgt = tile.h || 2;
      let ok = h.r + hgt <= ROWS && h.c + w <= COLS;
      if (ok) for (let dr = 0; dr < hgt && ok; dr++) for (let dc = 0; dc < w; dc++) {
        if (grid[h.r + dr]?.[h.c + dc]?.type !== "empty") { ok = false; break; }
      }
      if (ok) {
        for (let dr = 0; dr < hgt; dr++) for (let dc = 0; dc < w; dc++) {
          grid[h.r + dr][h.c + dc] = (dr === 0 && dc === 0)
            ? tile
            : { type: "monster", isBossPart: true, anchorRow: h.r, anchorCol: h.c, id: tile.id };
        }
        continue;
      }
      remaining.push(h);
      continue;
    }
    if (grid[h.r]?.[h.c]?.type === "empty") grid[h.r][h.c] = tile;
    else remaining.push(h);
  }
  m._hiddenLootCells = remaining;
}

function renderBossOverlay() {
  if (bossLeapLock) return;
  const layer = document.getElementById("boss-overlay-layer"); if (!layer) return;
  // Render every multi-tile anchor (dungeon/world boss AND 2x2 elite/miniboss).
  // Rendering only the first made any additional anchor invisible while its
  // grid footprint still occupied cells, so clicks landed on "empty" visuals.
  const anchors = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r]?.[c]?.isBossAnchor) anchors.push({ r, c, t: grid[r][c] });
  if (!anchors.length) { layer.innerHTML = ""; return; }
  layer.innerHTML = anchors.map((anc) => {
  const _bwTiles = anc.t.w || 2, _bhTiles = anc.t.h || 2;
  const rc = getCellRect(anc.r, anc.c), bw = cellSize * _bwTiles + cellGap * (_bwTiles - 1), bh = cellSize * _bhTiles + cellGap * (_bhTiles - 1);
  const pct = Math.max(0, Math.min(100, (anc.t.hp / anc.t.maxHp) * 100));
  const atkPct = Math.max(0, Math.min(100, (1 - anc.t.atkTimer / anc.t.atkCd) * 100));
  const isTgt = autoTarget && autoTarget.id === anc.t.id;
  const isSkillNext = ((anc.t.atkCount || 0) % 3) === 2, pipCount = (anc.t.atkCount || 0) % 3;
  const nextIsLeap = ((anc.t.skillCycle || 0) % 2) === 0;
  const pipCls = nextIsLeap ? "boss-leap-on" : "boss-on";
  const barCls = isSkillNext ? (nextIsLeap ? "leap-ready" : "skill-ready") : "";
  let targetHtml = "";
  if (anc.t.leapTelegraphed && anc.t.leapTarget) {
    const trc = getCellRect(anc.t.leapTarget.r, anc.t.leapTarget.c);
    targetHtml = `<div class="boss-leap-target" id="boss-leap-target-${anc.t.id}" style="left:${trc.x}px;top:${trc.y}px;width:${bw}px;height:${bh}px;">
      <div class="boss-leap-target-cross">◎</div>
      <div class="boss-leap-target-tag">⚠️ 躍擊落點・暈2秒</div>
    </div>`;
  }
  const _gate = anc.t.gateBossDepth ? GATE_BOSSES[anc.t.gateBossDepth] : null;
  if (_gate && anc.t.hp > 0 && anc.t.hp < anc.t.maxHp * 0.5 && anc.t.gatePhase !== 2) {
    anc.t.gatePhase = 2; anc.t.atk = Math.round(anc.t.atk * 1.3);
    setTicker(`🩸「${anc.t.name}」進入 Phase 2，攻擊力提升！`); document.body.classList.add("phase2-flash"); setTimeout(() => document.body.classList.remove("phase2-flash"), 600);
  }
  const _sizeCls = `boss-${_bwTiles}x${_bhTiles}`;
  const _artHtml = _gate
    ? `<div class="gate-boss-art boss-tier-gate ${_sizeCls} ${_gate.cssClass} ${gateBossImgReady[_gate.depth] ? "has-img" : ""}" aria-hidden="true"><span class="gate-boss-core"></span><img class="gate-boss-img" src="${(anc.t.isCastingSkill && _gate.skillImg) ? _gate.skillImg : _gate.img}" alt="" draggable="false" onload="this.parentElement.classList.add('has-img')" onerror="this.remove()" /></div>`
    : anc.t.isBig2x2
    ? `<div class="monster-wrap" style="width:86%;height:86%;">${renderMonsterSVG(anc.t.monsterId, anc.t.tier, !!anc.t.isMiniBoss)}</div>`
    : `<img class="gate-boss-img" src="https://i.ibb.co/LXksR1ZL/image.png" alt="" draggable="false" style="width:100%;height:100%;object-fit:contain;" onerror="this.remove()" />`;
  return `${targetHtml}<div id="boss-dom-${anc.t.id}" class="boss-entity ${_gate ? "boss-tier-gate" : "boss-tier-world"} ${_sizeCls} ${isTgt ? "is-targeted" : ""} ${anc.t.leapTelegraphed ? "is-leap-crouch" : ""} ${anc.t.gatePhase === 2 ? "is-phase2 boss-phase-2" : ""}" style="left:${rc.x}px;top:${rc.y}px;width:${bw}px;height:${bh}px;">
    ${(!inDungeon && !anc.t.isWorldBoss && !anc.t.gateBossDepth && (anc.t.isMiniBoss || anc.t.isBig2x2)) ? `<div class="boss-corner-crown">${renderCrownSVG()}</div>` : ""}
    ${anc.t.skillTelegraphed ? `<div class="boss-charge-ring"></div>` : anc.t.leapTelegraphed ? `<div class="boss-charge-ring leap"></div>` : ""}${_artHtml}
    <div class="tile-hp-bar" style="height:6px;bottom:6px;left:8px;right:8px;"><div class="tile-hp-fill boss" style="width:${pct}%"></div></div>
    <div class="tile-atk-bar" style="bottom:2px;left:10px;right:10px;height:2.5px;"><div class="tile-atk-fill ${barCls}" id="atkbar-${anc.t.id}" style="width:${atkPct}%"></div></div>
  </div>`;
  }).join("");
}

function clearBossLeapFx() {
  document.querySelectorAll(".boss-leap-target, .boss-air-shadow").forEach(el => el.remove());
}

function resetBossLeapState(m = null) {
  bossLeapGeneration++;
  bossLeapTimers.forEach(clearTimeout);
  bossLeapTimers = [];
  bossLeapLock = false;
  bossLeapStartedAt = 0;
  if (m) { m.leapTelegraphed = false; m.leapTarget = null; }
  clearBossLeapFx();
}

// Last-resort recovery if a leap/charge/merge lock somehow outlives its
// animation (interrupted callback, background throttling, exception).
// Normal completion is via the scheduled callbacks; this only fires when a
// lock is far older than its animation, and invalidates stale callbacks.
function recoverStuckMonsterLocks(nowMs) {
  if (!inGame || isDead) return;
  if (bossLeapLock && bossLeapStartedAt && nowMs - bossLeapStartedAt > 2000) {
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const t = grid[r]?.[c];
      if (t && t.isBossAnchor) { t.leapTelegraphed = false; t.leapTarget = null; }
    }
    resetBossLeapState();
    renderMineGrid(true);
  }
  if (chargeLock && chargeLockStartedAt && nowMs - chargeLockStartedAt > 1400) {
    chargeLockGeneration++;
    chargeLock = false; chargeLockStartedAt = 0;
    applyColumnGravity();
  }
  if (mergeLock && mergeLockStartedAt && nowMs - mergeLockStartedAt > 1800) {
    mergeLockGeneration++;
    mergeLock = false; mergeLockStartedAt = 0;
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const t = grid[r]?.[c];
      if (t && t.type === "monster") t.merging = false;
    }
    document.querySelectorAll(".merge-jumper").forEach(el => el.remove());
    renderMineGrid(true);
    scheduleMergeCheck(600);
  }
}


function updateDebuffOverlays() {
  const b = document.getElementById("burn-overlay");
  if (b) b.classList.toggle("active", playerBurnMs > 0);
  const sl = document.getElementById("slow-overlay");
  if (sl) sl.classList.toggle("active", playerSlowMs > 0);
  const si = document.getElementById("silence-overlay");
  if (si) si.classList.toggle("active", playerSilenceMs > 0);
}

function spawnSpellToCameraFx(kind, r, c) {
  const fx = document.getElementById("fx-layer");
  if (!fx) return;
  const rc = getCellRect(r, c);
  const sx = rc.x + rc.w / 2, sy = rc.y + rc.h / 2;
  const gridW = cellSize * COLS + cellGap * (COLS - 1);
  const gridH = cellSize * ROWS + cellGap * (ROWS - 1);
  const tx = gridW / 2, ty = gridH / 2;

  const el = document.createElement("div");
  el.className = "spell-cam-proj";
  el.style.left = sx + "px";
  el.style.top = sy + "px";

  let flashColor = "rgba(255,255,255,0.55)";
  let endScale = 4.2;
  let ringColor = "#fde047";

  if (kind === "flame") {
    flashColor = "rgba(251,146,60,0.72)";
    ringColor = "#f97316";
    endScale = 4.6;
    el.innerHTML = `<svg viewBox="0 0 96 96" width="92" height="92" style="filter:drop-shadow(0 0 18px #ef4444) drop-shadow(0 0 32px #fde047);">
      <defs><radialGradient id="fg1" cx="50%" cy="58%" r="52%"><stop offset="0%" stop-color="#fffef0"/><stop offset="42%" stop-color="#fde047"/><stop offset="76%" stop-color="#f97316"/><stop offset="100%" stop-color="#dc2626"/></radialGradient></defs>
      <path d="M48 6 C66 26 78 46 72 68 C68 82 56 90 48 90 C36 90 24 80 24 64 C24 48 34 36 38 26 C32 38 34 46 40 48 C36 32 42 16 48 6 Z" fill="url(#fg1)"/>
      <circle cx="48" cy="64" r="14" fill="#fff7ed" opacity="0.85"/>
    </svg>`;
  } else if (kind === "arcane") {
    flashColor = "rgba(56,189,248,0.72)";
    ringColor = "#38bdf8";
    endScale = 4.4;
    el.innerHTML = `<svg viewBox="0 0 96 96" width="90" height="90" style="filter:drop-shadow(0 0 18px #38bdf8) drop-shadow(0 0 34px #e0f2fe);">
      <circle cx="48" cy="48" r="36" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-dasharray="10 6"/>
      <polygon points="48,6 62,34 90,48 62,62 48,90 34,62 6,48 34,34" fill="#0284c7" stroke="#e0f2fe" stroke-width="3.5"/>
      <polygon points="48,22 74,48 48,74 22,48" fill="#7dd3fc" opacity="0.82"/>
      <circle cx="48" cy="48" r="13" fill="#ffffff"/>
    </svg>`;
  } else if (kind === "curse") {
    flashColor = "rgba(192,132,252,0.58)";
    ringColor = "#e879f9";
    endScale = 3.9;
    el.innerHTML = `<svg viewBox="0 0 72 96" width="64" height="84" style="filter:drop-shadow(0 0 16px #c084fc);">
      <rect x="8" y="6" width="56" height="84" rx="8" fill="rgba(126,34,206,0.92)" stroke="#fde047" stroke-width="3.5"/>
      <text x="36" y="58" font-size="28" font-weight="900" fill="#fef08a" text-anchor="middle">封</text>
    </svg>`;
  } else if (kind === "frost") {
    flashColor = "rgba(125,211,252,0.70)";
    ringColor = "#67e8f9";
    endScale = 4.5;
    el.innerHTML = `<svg viewBox="0 0 96 96" width="90" height="90" style="filter:drop-shadow(0 0 18px #38bdf8) drop-shadow(0 0 28px #cffafe);">
      <polygon points="48,4 58,38 92,48 58,58 48,92 38,58 4,48 38,38" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
      <polygon points="48,16 80,48 48,80 16,48" fill="none" stroke="#ffffff" stroke-width="2.5"/>
      <circle cx="48" cy="48" r="10" fill="#ffffff"/>
    </svg>`;
  }

  fx.appendChild(el);
  if (el.animate) {
    el.animate([
      { transform: "translate(0px, 0px) scale(0.28) rotate(0deg)", opacity: 0.85 },
      { transform: `translate(${(tx - sx) * 0.42}px, ${(ty - sy) * 0.42 - 26}px) scale(1.45) rotate(140deg)`, opacity: 1, offset: 0.44 },
      { transform: `translate(${tx - sx}px, ${ty - sy}px) scale(${endScale}) rotate(260deg)`, opacity: 0.98 }
    ], { duration: 480, easing: "cubic-bezier(0.22, 0.04, 0.75, 0.16)", fill: "forwards" });
  }
  triggerShake(kind === "flame" || kind === "arcane");

  setTimeout(() => {
    el.remove();
    const fl = document.createElement("div");
    fl.className = "spell-cam-flash";
    fl.style.background = `radial-gradient(circle, ${flashColor} 0%, rgba(0,0,0,0) 76%)`;
    fx.appendChild(fl);
    setTimeout(() => fl.remove(), 520);

    const ring = document.createElement("div");
    ring.className = "boss-slam-crater";
    ring.style.cssText = `left:${tx}px;top:${ty}px;width:${Math.round(cellSize * 2.2)}px;height:${Math.round(cellSize * 2.2)}px;border-color:${ringColor};`;
    fx.appendChild(ring);
    setTimeout(() => ring.remove(), 680);

    // Flying sparks on impact
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const dist = cellSize * (1.1 + Math.random() * 1.25);
      const sp = document.createElement("div");
      sp.className = "fx-chip";
      sp.style.cssText = `left:${tx}px;top:${ty}px;width:6px;height:6px;border-radius:50%;background:${ringColor};box-shadow:0 0 10px ${ringColor};`;
      sp.style.setProperty("--dx", (Math.cos(ang) * dist).toFixed(1) + "px");
      sp.style.setProperty("--dy", (Math.sin(ang) * dist).toFixed(1) + "px");
      fx.appendChild(sp);
      setTimeout(() => sp.remove(), 560);
    }
  }, 465);
}

function clearPlayerDebuffs() {
  if (typeof clearGroundFlames === 'function') clearGroundFlames();
  if (typeof clearScarletMark === 'function') clearScarletMark();
  playerBurnMs = 0; playerBurnTick = 0;
  if (typeof playerBurnDmg !== "undefined") playerBurnDmg = 0;
  if (typeof clearWebSeal === "function") clearWebSeal();
  playerPoisonMs = 0; playerPoisonTick = 0;
  playerSilenceMs = 0; playerSlowMs = 0;
  updateDebuffOverlays();
}
function clearPlayerStun() {
  playerStunMs = 0;
  const ov = document.getElementById("stun-overlay"); if (ov) ov.classList.add("hidden");
  const mf = document.getElementById("mine-frame"); if (mf) mf.classList.remove("is-stunned");
  const hb = document.getElementById("hud-hero-btn"); if (hb) hb.classList.remove("is-stunned");
  const qp = document.getElementById("quick-potion-btn"); if (qp) qp.classList.remove("is-stunned");
}

function applyPlayerStun(ms = BOSS_LEAP_STUN_MS) {
  playerStunTotalMs = Math.max(1, ms);
  playerStunMs = Math.max(playerStunMs, ms);
  autoTarget = null;
  lastAtkTime = performance.now();
  pointerActive = false; strokePoints = []; drawSwipeTrail();
  renderMineGrid(true);
  updateStunUI();
  showToast(`💫 你被擊暈了 ${(ms / 1000).toFixed(0)} 秒！`);
}

function updateStunUI() { return; // stun overlay removed
  const ov = document.getElementById("stun-overlay");
  const mf = document.getElementById("mine-frame");
  const hb = document.getElementById("hud-hero-btn");
  const qp = document.getElementById("quick-potion-btn");
  if (!ov) return;
  if (playerStunMs <= 0) { clearPlayerStun(); return; }
  ov.classList.remove("hidden");
  if (mf) mf.classList.add("is-stunned");
  if (hb) hb.classList.add("is-stunned");
  if (qp) qp.classList.add("is-stunned");
  const fill = document.getElementById("stun-bar-fill");
  const txt = document.getElementById("stun-timer-text");
  if (fill) fill.style.width = Math.max(0, Math.min(100, (playerStunMs / playerStunTotalMs) * 100)) + "%";
  if (txt) txt.textContent = (Math.max(0, playerStunMs) / 1000).toFixed(1) + "s";
}

function chooseBossLeapTarget(br, bc, bossId, bwTiles = 2, bhTiles = 2) {
  const tier0 = [], tier1 = [], tier2 = [], tier3 = [];
  const oldSet = new Set();
  for (let dr = 0; dr < bhTiles; dr++) for (let dc = 0; dc < bwTiles; dc++) oldSet.add(`${br + dr}_${bc + dc}`);
  for (let tr = 0; tr <= ROWS - bhTiles; tr++) for (let tc = 0; tc <= COLS - bwTiles; tc++) {
    if (tr === br && tc === bc) continue;
    const newOnly = [];
    for (let dr = 0; dr < bhTiles; dr++) for (let dc = 0; dc < bwTiles; dc++) {
      const rr = tr + dr, cc = tc + dc;
      if (!oldSet.has(`${rr}_${cc}`)) newOnly.push([rr, cc]);
    }
    let hasCritical = false, hasSpecial = false, overlapsOtherAnchor = false;
    for (const [rr, cc] of newOnly) {
      const nt = grid[rr]?.[cc];
      if (!nt || nt.id === bossId || nt.type === "empty") continue;
      // Never land on another multi-tile monster: overwriting part of its
      // footprint would tear it apart and desync its click cells.
      if (nt.isBossAnchor || nt.isBossPart) { overlapsOtherAnchor = true; break; }
      if (nt.type === "chest" || nt.type === "portal" || nt.type === "monster" || (nt.type === "loot" && (nt.lootKind === "key" || nt.lootKind === "relic" || nt.lootKind === "equip"))) {
        hasCritical = true; hasSpecial = true; break;
      }
      if ((nt.type === "vein" && (nt.hasStairs || nt.hasKey)) || nt.type === "loot" || nt.type === "dynamite") hasSpecial = true;
    }
    if (overlapsOtherAnchor) continue;
    const dist = Math.abs(tr - br) + Math.abs(tc - bc);
    if (!hasSpecial && dist >= 2) tier0.push({ r: tr, c: tc });
    else if (!hasSpecial) tier1.push({ r: tr, c: tc });
    else if (!hasCritical) tier2.push({ r: tr, c: tc });
    else tier3.push({ r: tr, c: tc });
  }
  const pool = tier0.length ? tier0 : tier1.length ? tier1 : tier2.length ? tier2 : tier3;
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
}

function spawnBossSlamVfx(tr, tc, bwTiles = 2, bhTiles = 2) {
  const fx = document.getElementById("fx-layer"); if (!fx) return;
  const rc = getCellRect(tr, tc);
  const cx = rc.x + (cellSize * bwTiles + cellGap * (bwTiles - 1)) / 2;
  const cy = rc.y + (cellSize * bhTiles + cellGap * (bhTiles - 1)) / 2;
  const cr1 = document.createElement("div"); cr1.className = "boss-slam-crater"; cr1.style.pointerEvents = "none";
  cr1.style.cssText = `left:${cx}px;top:${cy}px;width:${Math.round(cellSize * 2.1)}px;height:${Math.round(cellSize * 2.1)}px;pointer-events:none;`;
  fx.appendChild(cr1); setTimeout(() => cr1.remove(), 660);
  const cr2 = document.createElement("div"); cr2.className = "boss-slam-crater"; cr2.style.pointerEvents = "none";
  cr2.style.cssText = `left:${cx}px;top:${cy}px;width:${Math.round(cellSize * 1.5)}px;height:${Math.round(cellSize * 1.5)}px;border-color:#fb7185;animation-delay:0.09s;pointer-events:none;`;
  fx.appendChild(cr2); setTimeout(() => cr2.remove(), 740);
  const colors = ["#fde047", "#fb923c", "#f43f5e", "#cbd5e1"];
  for (let i = 0; i < 18; i++) {
    const ang = (i / 18) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
    const dist = cellSize * (1.2 + Math.random() * 1.15);
    const sp = document.createElement("div"); sp.className = "fx-chip"; sp.style.pointerEvents = "none";
    sp.style.cssText = `left:${cx}px;top:${cy}px;width:${5 + Math.random() * 5}px;height:${5 + Math.random() * 5}px;border-radius:3px;background:${colors[i % colors.length]};box-shadow:0 0 8px ${colors[i % colors.length]};pointer-events:none;`;
    sp.style.setProperty("--dx", (Math.cos(ang) * dist).toFixed(1) + "px");
    sp.style.setProperty("--dy", (Math.sin(ang) * dist).toFixed(1) + "px");
    fx.appendChild(sp); setTimeout(() => sp.remove(), 580);
  }
  triggerShake(true);
}

// Single landing-restore path for every leaping monster (2x2 dungeon boss,
// 3x3 world boss, 2x2 elite/miniboss). Runs at the normal landing time, or
// from the watchdog timer if that callback was ever lost; the generation
// token makes whichever runs second a no-op. The finally block guarantees
// the lock, telegraph flags and FX are reset and the grid re-rendered, so
// the monster always returns to a clickable state.
function finishBossLeapLanding(br, bc, tr, tc, m, gen) {
  if (gen !== bossLeapGeneration) return;
  bossLeapGeneration++;
  bossLeapTimers.forEach(clearTimeout);
  bossLeapTimers = [];

  if (!inGame || isDead) { resetBossLeapState(m); return; }

  // Locate the anchor where it actually is now (gravity/merge may have
  // moved it while airborne) instead of trusting the take-off cell.
  let curR = br, curC = bc;
  if (grid[curR]?.[curC]?.id !== m.id || !grid[curR][curC].isBossAnchor) {
    let found = null;
    for (let r = 0; r < ROWS && !found; r++) for (let c = 0; c < COLS; c++) {
      const cell = grid[r]?.[c];
      if (cell && cell.isBossAnchor && cell.id === m.id) { found = { r, c }; break; }
    }
    if (!found) {
      m.leapTelegraphed = false; m.leapTarget = null;
      bossLeapLock = false; bossLeapStartedAt = 0;
      clearBossLeapFx();
      renderMineGrid(true);
      return;
    }
    curR = found.r; curC = found.c;
  }

  const bwTiles = m.w || 2, bhTiles = m.h || 2;
  const safeTr = Math.max(0, Math.min(ROWS - bhTiles, tr));
  const safeTc = Math.max(0, Math.min(COLS - bwTiles, tc));

  try {
    const oldCells = [], newCells = [];
    for (let dr = 0; dr < bhTiles; dr++) for (let dc = 0; dc < bwTiles; dc++) oldCells.push([curR + dr, curC + dc]);
    for (let dr = 0; dr < bhTiles; dr++) for (let dc = 0; dc < bwTiles; dc++) newCells.push([safeTr + dr, safeTc + dc]);
    const oldSet = new Set(oldCells.map(([r, c]) => `${r}_${c}`));
    const newSet = new Set(newCells.map(([r, c]) => `${r}_${c}`));
    const oldOnly = oldCells.filter(([r, c]) => !newSet.has(`${r}_${c}`));
    const newOnly = newCells.filter(([r, c]) => !oldSet.has(`${r}_${c}`));

    // Only clear cells that still belong to this monster; never wipe a
    // different tile that moved into the old footprint meanwhile.
    oldOnly.forEach(([r, c]) => {
      if (grid[r]?.[c]?.id === m.id) grid[r][c] = createEmptyTile();
    });
    restoreHiddenLeapCells(m);

    // Smash veins under the landing zone. Suppress fresh 2x2 spawns during
    // the smash so breakTile cannot create a footprint under the boss, and
    // hide (instead of deleting) anything left in the landing cells so it
    // is restored on the next leap/kill and never fights for clicks.
    let smashedCount = 0;
    suppressBig2x2Spawn = true;
    try {
      newOnly.forEach(([r, c]) => {
        let nt = grid[r]?.[c];
        if (!nt || nt.type === "empty" || nt.id === m.id) return;
        if (nt.type === "vein") {
          breakTile(r, c, 1.0, nt.lockedGroupSize || 1, true, true);
          smashedCount++;
          nt = grid[r]?.[c];
        }
        if (nt && nt.id !== m.id && nt.type !== "empty" &&
            (nt.type === "loot" || nt.type === "chest" || nt.type === "portal" || nt.type === "dynamite" ||
             (nt.type === "monster" && !nt.isBossAnchor && !nt.isBossPart))) {
          if (!Array.isArray(m._hiddenLootCells)) m._hiddenLootCells = [];
          m._hiddenLootCells.push({ r, c, tile: nt });
        }
      });
    } finally {
      suppressBig2x2Spawn = false;
    }

    for (let dr = 0; dr < bhTiles; dr++) for (let dc = 0; dc < bwTiles; dc++) {
      const rr = safeTr + dr, cc = safeTc + dc;
      if (dr === 0 && dc === 0) grid[rr][cc] = m;
      else grid[rr][cc] = { type: "monster", isBossPart: true, anchorRow: safeTr, anchorCol: safeTc, id: m.id };
    }
    if (smashedCount > 0) spawnFloatText(safeTr, safeTc, `撞碎 ${smashedCount} 礦脈！`, "crit", 0, -18);
  } finally {
    // Reset every interaction/collision flag so the landed 3x3 boss /
    // 2x2 elite is immediately clickable again.
    m.leapTelegraphed = false;
    m.leapTarget = null;
    m.merging = false;
    m.chargingDir = null;
    bossLeapLock = false;
    bossLeapStartedAt = 0;
    clearBossLeapFx();
    updateAutoTargetPosition();
    renderBossOverlay();
    renderMineGrid(true);
  }

  const curStats = getHeroStats();
  const res = applyIncomingDamage(m.atk * BOSS_LEAP_DMG_MULT - curStats.def, 10, safeTr, safeTc, m, "躍擊·暈眩", true);
  const dmg = res.finalDmg;
  AudioEngine.playBossSlam();
  spawnBossSlamVfx(safeTr, safeTc, bwTiles, bhTiles);
  if (res.parried) setTicker(`🛡️ 完美招架「${m.name}」躍擊落下！減傷 70%（受 ${dmg} 傷）＋10 怒氣`);
  else setTicker(`💥 ${m.name} 躍擊落下造成 ${dmg} 點傷害，並擊暈你 2 秒！`);
  updateHUD(); updateRageAndHpAuras();
  if (state.hp <= 0) triggerPlayerDeath();
  else if (!res.parried) applyPlayerStun(BOSS_LEAP_STUN_MS);
  scheduleMergeCheck(550);
}

function executeBossLeap(br, bc, m, stats) {
  if (bossLeapLock) return;
  const bwTiles = m.w || 2, bhTiles = m.h || 2;
  const overlapsOtherAnchor = (tr, tc) => {
    for (let dr = 0; dr < bhTiles; dr++) for (let dc = 0; dc < bwTiles; dc++) {
      const nt = grid[tr + dr]?.[tc + dc];
      if (nt && nt.id !== m.id && (nt.isBossAnchor || nt.isBossPart)) return true;
    }
    return false;
  };
  let tgt = (m.leapTarget && (m.leapTarget.r !== br || m.leapTarget.c !== bc)) ? m.leapTarget : null;
  if (tgt) {
    // Clamp the telegraphed target to this monster's real footprint (the
    // old 2x2-only target math let a 3x3 boss telegraph one cell past its
    // actual landing cell), and re-pick if it is no longer valid.
    tgt = {
      r: Math.max(0, Math.min(ROWS - bhTiles, tgt.r)),
      c: Math.max(0, Math.min(COLS - bwTiles, tgt.c)),
    };
    if ((tgt.r === br && tgt.c === bc) || overlapsOtherAnchor(tgt.r, tgt.c)) tgt = null;
  }
  if (!tgt) tgt = chooseBossLeapTarget(br, bc, m.id, bwTiles, bhTiles);
  if (!tgt) {
    m.leapTelegraphed = false; m.leapTarget = null;
    clearBossLeapFx();
    const res = applyIncomingDamage(m.atk * BOSS_LEAP_DMG_MULT - stats.def, 10, br, bc, m, "躍擊·暈眩", true);
    const dmg = res.finalDmg;
    AudioEngine.playBossSlam(); spawnBossSlamVfx(br, bc, bwTiles, bhTiles);
    if (res.parried) setTicker(`🛡️ 招架「${m.name}」原地深淵躍擊！減傷 70%（受 ${dmg} 傷）＋10 怒氣`);
    else setTicker(`💥 ${m.name} 原地「深淵躍擊」重創 ${dmg} 傷害並擊暈你 2 秒！`);
    updateHUD(); updateRageAndHpAuras(); renderBossOverlay();
    if (state.hp <= 0) triggerPlayerDeath(); else if (!res.parried) applyPlayerStun(BOSS_LEAP_STUN_MS);
    return;
  }

  const tr = tgt.r, tc = tgt.c;
  const sRc = getCellRect(br, bc), dRc = getCellRect(tr, tc);
  const bw = cellSize * bwTiles + cellGap * (bwTiles - 1);
  const bh = cellSize * bhTiles + cellGap * (bhTiles - 1);
  const dx = dRc.x - sRc.x, dy = dRc.y - sRc.y;

  // Lock and schedule landing + watchdog BEFORE any visual work, so an
  // animation/audio exception can never leave bossLeapLock stuck on.
  bossLeapLock = true;
  bossLeapStartedAt = performance.now();
  const gen = ++bossLeapGeneration;
  bossLeapTimers.push(setTimeout(() => finishBossLeapLanding(br, bc, tr, tc, m, gen), 590));
  bossLeapTimers.push(setTimeout(() => finishBossLeapLanding(br, bc, tr, tc, m, gen), 1600));

  try {
    const bossEl = document.getElementById("boss-dom-" + m.id);
    const layer = document.getElementById("boss-overlay-layer");
    const targetEl = document.getElementById("boss-leap-target-" + m.id);
    if (targetEl) targetEl.style.opacity = "0.55";

    // Growing ground shadow under the target landing zone.
    if (layer) {
      const shadowEl = document.createElement("div");
      shadowEl.id = "boss-air-shadow"; shadowEl.className = "boss-air-shadow";
      shadowEl.style.cssText = `left:${dRc.x}px;top:${dRc.y}px;width:${bw}px;height:${bh}px;transform:scale(0.32);opacity:0.25;pointer-events:none;`;
      layer.appendChild(shadowEl);
      if (shadowEl.animate) {
        shadowEl.animate([
          { transform: "scale(0.30)", opacity: 0.22 },
          { transform: "scale(0.55)", opacity: 0.45, offset: 0.45 },
          { transform: "scale(1.06)", opacity: 0.90 }
        ], { duration: 580, easing: "ease-in", fill: "forwards" });
      }
    }

    AudioEngine.playBossLeapJump();
    if (bossEl) {
      bossEl.classList.remove("is-leap-crouch");
      bossEl.style.zIndex = "26";
      bossEl.style.pointerEvents = "none";
      const apexLift = Math.max(125, cellSize * 2.1);
      if (bossEl.animate) {
        bossEl.animate([
          { transform: "translate(0px, 0px) scale(1.12, 0.84)" },
          { transform: `translate(${(dx * 0.28).toFixed(1)}px, ${(dy * 0.25 - apexLift).toFixed(1)}px) scale(0.94, 1.16)`, offset: 0.30 },
          { transform: `translate(${(dx * 0.90).toFixed(1)}px, ${(dy - apexLift * 0.88).toFixed(1)}px) scale(1.26, 1.26)`, offset: 0.68 },
          { transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(1.22, 0.80)` }
        ], { duration: 580, easing: "cubic-bezier(0.30, 0.05, 0.68, 0.22)", fill: "forwards" });
      } else {
        bossEl.style.transition = "transform 560ms cubic-bezier(0.30, 0.05, 0.68, 0.22)";
        bossEl.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      }
    }
  } catch (_) {
    // Visual/audio only: the landing timers above still restore the grid,
    // flags and lock even if the animation could not start.
  }
}


function buildCrackSVG(pct) {
  if (pct >= 0.99) return "";
  let p = "";
  if (pct < 0.85) p += `<path d="M18 14 L26 28 L22 38" stroke="#180e07" stroke-width="2.2" fill="none"/>`;
  if (pct < 0.6) p += `<path d="M26 28 L42 24 M42 12 L34 26" stroke="#180e07" stroke-width="2.2" fill="none"/>`;
  if (pct < 0.35) p += `<path d="M22 38 L38 46 M34 26 L46 40 M14 34 L26 28" stroke="#180e07" stroke-width="2.4" fill="none"/>`;
  return `<svg class="crack-svg" viewBox="0 0 60 60">${p}</svg>`;
}

function buildTileInnerHTML(t) {
  if (!t || t.type === "empty" || t.isBossPart || t.isBossAnchor) return "";
  if (t.type === "vein") {
    const pct = t.hp / t.maxHp;
    return `<img class="tile-img" src="${VEIN_IMAGES[t.lv] || VEIN_IMAGES[1]}" alt="Lv.${t.lv}礦脈" draggable="false" />
      ${t.isSpecial ? `<div class="special-sheen"></div><div class="sparkle-star s1">${renderStarSVG()}</div><div class="sparkle-star s2">${renderStarSVG("#fde047")}</div><div class="sparkle-star s3">${renderStarSVG("#fff")}</div>` : ""}
      ${buildCrackSVG(pct)}
      ${pct < 0.999 ? `<div class="tile-hp-bar"><div class="tile-hp-fill vein" style="width:${Math.max(0, pct * 100)}%"></div></div>` : ""}`;
  }
  if (t.type === "chest") {
    const canOpen = dungeonFloorHasKey && !t.opened && !t.opening;
    return `<div class="chest-wrap ${t.opening ? "chest-opening-anim" : ""}" id="chest-wrap-${t.id}"><div class="chest-aura-bg ${canOpen ? "ready" : ""}"></div>${renderChestSVG(t.opened)}</div>
      ${t.opened ? "" : `<div class="chest-badge ${canOpen ? "ready" : "locked"}">${canOpen ? "點擊開啟!" : "🔒需鑰匙"}</div>`}`;
  }
  if (t.type === "monster") {
    const hpPct = Math.max(0, (t.hp / t.maxHp) * 100), atkPct = Math.max(0, Math.min(100, (1 - t.atkTimer / t.atkCd) * 100));
    const isFlameNext = t.hasFlameCharge && ((t.atkCount || 0) % 3 === 2), fcPips = (t.atkCount || 0) % 3;
    const _busy = !!(t.chargingDir || t.merging || t.leapTelegraphed || t.skillTelegraphed);
    return `<div class="monster-wrap ${_busy ? "" : "monster-breathing"}" id="mon-wrap-${t.id}">
      ${t.tier === "rare" ? `<div class="rare-ring"></div>` : ""}
      ${t.tier === "elite" ? `<div class="elite-rune-ring ${t.hasFlameCharge ? "flame" : ""}"></div>` : ""}
      ${t.isMiniBoss ? `<div class="miniboss-ring"></div>` : ""}
      ${(!inDungeon && t.isMiniBoss) ? `<div class="boss-corner-crown is-tile">${renderCrownSVG()}</div>` : ""}
      ${renderMonsterSVG(t.monsterId, t.tier, t.isMiniBoss)}
    </div>
    ${t.isThief ? `<div class="tier-badge" style="background:linear-gradient(90deg,#991b1b,#b45309);color:#fef08a;border:1px solid #fde047;">盜賊</div>` : (t.tier === "rare" ? `<div class="tier-badge rare">稀有</div>` : "")}
    ${t.tier === "elite" ? `<div class="tier-badge ${t.hasFlameCharge ? "elite-flame" : "elite"}">${t.hasFlameCharge ? "🔥菁英" : "菁英"}</div>` : ""}
    ${t.hasFlameCharge ? `<div class="skill-pips"><span class="skill-pip ${fcPips >= 1 || isFlameNext ? "on" : ""}"></span><span class="skill-pip ${fcPips >= 2 || isFlameNext ? "on" : ""}"></span><span class="skill-pip ${isFlameNext ? "on" : ""}"></span></div>` : ""}
    ${t.chargingDir ? `<div class="charge-telegraph-arrow" style="top:50%;left:50%;">${t.chargingDir.arrow}</div>` : ""}
    ${t.isBossAnchor || t.isMiniBoss ? "" : `<div class="monster-lv-tag">Lv.${t.lv || 1}</div>`}
    <div class="tile-hp-bar"><div class="tile-hp-fill ${t.isMiniBoss ? "boss" : ""}" style="width:${hpPct}%"></div></div>
    <div class="tile-atk-bar"><div class="tile-atk-fill ${isFlameNext ? "flame-ready" : ""}" id="atkbar-${t.id}" style="width:${atkPct}%"></div></div>`;
  }
  if (t.type === "loot") {
    const isAncient = t.lootKind === "relic" || t.rarity === "ancient", isKey = t.lootKind === "key";
    let icon = "";
    if (t.lootKind === "ore") icon = renderOreSVG(t.oreId);
    else if (t.lootKind === "potion") icon = renderPotionSVG(t.potionId, Math.round(cellSize * 0.62));
    else if (t.lootKind === "herb") icon = renderHerbSVG(t.herbId, Math.round(cellSize * 0.64));
    else if (t.lootKind === "equip") icon = renderEquipSVG(t.equip, Math.round(cellSize * 0.80));
    else if (t.lootKind === "relic") icon = renderRelicSVG(Math.round(cellSize * 0.66));
    else if (t.lootKind === "recipe") icon = renderRecipeSVG(Math.round(cellSize * 0.62));
    else if (t.lootKind === "key") icon = renderKeySVG(Math.round(cellSize * 0.72));
    else if (t.lootKind === "pet" && t.pet) {
      const _sz = Math.round(cellSize * 0.80);
      const _first = !animatedPetLootIds.has(t.id);
      if (_first) { animatedPetLootIds.add(t.id); setTimeout(() => animatedPetLootIds.delete(t.id), 60000); }
      icon = `<span class="loot-pet-circle${_first ? " is-dropping" : ""}" data-loot-id="${t.id}" data-pet-type="${t.pet.type}" data-rarity="${t.pet.rarity}" style="width:${_sz}px;height:${_sz}px;">${petMagicCircleSVG()}<span class="loot-pet-icon">${petIconHtml(t.pet.type)}</span></span>`;
    }
    const pillar = (isAncient || isKey) ? `<div class="ancient-light-pillar ${isKey ? "key" : ""}"></div><div class="ancient-aura-ring"></div><div class="ancient-mote" style="left:24%;bottom:22%;--mx:-7px;--mdur:1.6s;--mdelay:0s;"></div><div class="ancient-mote" style="left:70%;bottom:26%;--mx:8px;--mdur:1.8s;--mdelay:0.7s;"></div>` : "";
    return `${pillar}<div class="loot-rarity-glow ${t.rarity || "common"}"></div><div class="loot-bob${t.lootKind === "pet" ? " is-static" : ""}">${icon}</div>${t.qty && t.qty > 1 ? `<div class="loot-qty">×${t.qty}</div>` : ""}${isKey ? `<div class="chest-badge ready" style="top:-3px;">🔑鑰匙</div>` : ""}${t.lootKind === "pet" ? `<div class="chest-badge pet-drop-badge" style="top:-3px;">🐾寵物</div>` : ""}`;
  }
  if (t.type === "cocoon") return `<img class="gate-cocoon-img ${t.hatching ? "cocoon-fade" : ""}" src="${t.hatching ? "https://i.ibb.co/7JwbnZB3/image.png" : "https://i.ibb.co/9979kCZH/image.png"}" alt="蜘蛛繭" draggable="false" />`;
  if (t.type === "dynamite") return `<div class="${t.armed ? "dyn-armed" : ""}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${renderDynamiteSVG()}</div>`;
  if (t.type === "portal") {
    if (t.kind === "enter") {
      const tier = t.tier || "normal", tName = DUNGEON_TIERS[tier]?.name || "一般";
      return `<div class="portal-wrap">${tier === "elite" ? `<div class="portal-ring-outer"></div>` : tier === "abyss" ? `<div class="portal-ring-outer abyss"></div>` : ""}<div class="portal-oval tier-${tier}"></div><div class="portal-tier-tag ${tier}">${tName}Lv.${t.lv || dungeonLevel}</div></div>`;
    }
    if (t.kind === "exit") return `<div class="portal-wrap"><div class="portal-blue-ring"></div></div>`;
    return `<div class="portal-wrap"><div class="stairs-wrap"><svg width="32" height="32" viewBox="0 0 36 36"><path d="M4 6 H10 V14 H18 V22 H26 V30 H4 Z" fill="#fde047" stroke="#78350f" stroke-width="2"/><path d="M22 8 L31 17 M31 17 L31 11 M31 17 L25 17" stroke="#fde047" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div></div>`;
  }
  return "";
}

function buildGridSnapshotHTML(targetGrid) {
  let out = "";
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const t = targetGrid[r]?.[c];
    let cls = "tile";
    if (t && t.type === "vein" && t.isSpecial) cls += " special-vein";
    if (t && t.type === "monster") {
      if (t.tier === "rare") cls += " monster-rare";
      else if (t.tier === "elite") cls += " monster-elite";
      else if (t.isMiniBoss) cls += " monster-miniboss";
    }
    if (t && t.type === "loot") cls += " loot-tile";
    out += `<div class="${cls}">${buildTileInnerHTML(t)}</div>`;
  }
  return out;
}

function renderMineGrid(skipAnim = false) {
  const mg = document.getElementById("mine-grid"); if (!mg) return;
  mg.innerHTML = "";
  const falling = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const t = grid[r][c];
    const cell = document.createElement("div");
    cell.className = "tile"; cell.dataset.r = r; cell.dataset.c = c;
    if (t) cell.dataset.id = t.id;
    if (!t || t.type === "empty" || t.isBossPart || t.isBossAnchor) { mg.appendChild(cell); continue; }
    if (autoTarget && autoTarget.id === t.id && !t.isBossAnchor && !t.isBossPart) cell.classList.add("is-targeted");
    if (t.type === "vein" && t.isSpecial) cell.classList.add("special-vein");
    if (t.type === "monster") {
      if (t.tier === "rare") cell.classList.add("monster-rare");
      else if (t.tier === "elite") cell.classList.add("monster-elite");
      else if (t.isMiniBoss) cell.classList.add("monster-miniboss");
      if (t.chargingDir) cell.classList.add("flame-charging");
    }
    if (t.type === "loot") {
      cell.classList.add("loot-tile");
      if (t.lootKind === "relic" || t.rarity === "ancient") cell.classList.add("is-ancient-drop");
      if (t.lootKind === "key") cell.classList.add("is-key-drop");
      if (t.lootKind === "pet") cell.classList.add("is-pet-drop");
    }
    cell.innerHTML = buildTileInnerHTML(t);
    if (t.type === "monster" && t._justPopped) { cell.classList.add("merge-transform-pop"); delete t._justPopped; }
    if (!skipAnim && t._fallDist > 0) {
      const distPx = -t._fallDist * (cellSize + cellGap);
      const dur = Math.min(480, 185 + t._fallDist * 58);
      cell.style.transition = "none"; cell.style.transform = `translate3d(0,${distPx}px,0)`;
      cell.classList.add("is-falling"); falling.push({ el: cell, dur, tile: t });
    }
    mg.appendChild(cell);
  }
  if (falling.length) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      for (const it of falling) {
        it.el.style.transition = `transform ${it.dur}ms cubic-bezier(0.32, 0.05, 0.52, 1)`;
        it.el.style.transform = "translate3d(0,0,0)";
        delete it.tile._fallDist;
        setTimeout(() => {
          it.el.classList.remove("is-falling"); it.el.style.transition = ""; it.el.style.transform = "";
          it.el.classList.add("just-landed"); setTimeout(() => it.el.classList.remove("just-landed"), 240);
        }, it.dur + 20);
      }
    }));
  }
  updateLinkedGlowOverlay(true); renderBossOverlay(); updatePushUpArrows();
}

function getPushUpState() {
  if (inDungeon || pushUpLock || !inGame || isDead) return { ready: false, emptyCols: [], monsterCount: 0 };
  const emptyCols = [];
  for (let c = 0; c < COLS; c++) {
    let allEmpty = true;
    for (let r = 0; r < ROWS; r++) {
      const t = grid[r]?.[c];
      if (t && t.type !== "empty") { allEmpty = false; break; }
    }
    if (allEmpty) emptyCols.push(c);
  }
  const monsterCount = countActiveEnemiesAll();
  return { ready: emptyCols.length > 0 && monsterCount === 0, emptyCols, monsterCount };
}

function updatePushUpArrows() {
  const layer = document.getElementById("pushup-arrow-layer"); if (!layer) return;
  const st = getPushUpState();
  if (!st.ready) { layer.innerHTML = ""; wasPushUpReady = false; pushUpColsSig = ""; return; }
  const justBecameReady = !wasPushUpReady;
  wasPushUpReady = true;
  if (justBecameReady) {
    pushUpReadyAt = performance.now() + PUSH_UP_GUARD_MS;
    showToast("⬇️ 直排已淨空！點擊下方「下一層」箭頭前往 +10m");
  }
  const now = performance.now(), isEntering = justBecameReady || now < pushUpReadyAt;
  const colsSig = st.emptyCols.join(","), gridH = cellSize * ROWS + cellGap * (ROWS - 1);
  if (!justBecameReady && colsSig === pushUpColsSig && layer.children.length === st.emptyCols.length) {
    st.emptyCols.forEach((c, idx) => {
      const btn = layer.children[idx], rc = getCellRect(0, c);
      if (btn) { btn.style.left = rc.x + "px"; btn.style.width = rc.w + "px"; btn.style.height = gridH + "px"; }
    });
    return;
  }
  pushUpColsSig = colsSig;
  layer.innerHTML = st.emptyCols.map(c => {
    const rc = getCellRect(0, c);
    return `<button type="button" class="pushup-col-btn ${isEntering ? "is-entering" : ""}" style="left:${rc.x}px;top:0;width:${rc.w}px;height:${gridH}px;" aria-label="推升新岩層前進10m" onpointerdown="event.stopPropagation();" onclick="event.stopPropagation();triggerPushUpAdvance();">
      <div class="pushup-arrow-chip"><span class="pa-sym">↓</span><span class="pa-lbl">下一層</span><span class="pa-sub">+10m</span></div>
    </button>`;
  }).join("");
  if (isEntering) {
    const waitMs = Math.max(40, Math.ceil(pushUpReadyAt - now) + 20);
    pushUpTimers.push(setTimeout(() => {
      const al = document.getElementById("pushup-arrow-layer");
      if (al) al.querySelectorAll(".pushup-col-btn.is-entering").forEach(btn => btn.classList.remove("is-entering"));
    }, waitMs));
  }
}

function createNewNormalMineBoard(floorIdx) {
  const newGrid = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  const spawnedMonsters = [], veinCoords = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (Math.random() < PUSH_UP_MONSTER_RATE) { newGrid[r][c] = createMonsterTile(floorIdx); spawnedMonsters.push([r, c]); }
    else { newGrid[r][c] = createVeinTile(floorIdx); veinCoords.push([r, c]); }
  }
  let spawnedPortal = null;
  if (veinCoords.length > 0 && Math.random() < PUSH_UP_PORTAL_RATE) {
    const [pr, pc] = veinCoords[Math.floor(Math.random() * veinCoords.length)];
    const pTier = rollDungeonPortalTier(), pLv = FLOOR_THEMES[floorIdx].monsterLv[0] + DUNGEON_TIERS[pTier].lvAdd;
    newGrid[pr][pc] = createPortalTile("enter", pTier, pLv);
    spawnedPortal = { r: pr, c: pc, tier: pTier, lv: pLv };
  }
  return { newGrid, spawnedMonsters, spawnedPortal };
}

function triggerPushUpAdvance() {
  const st = getPushUpState();
  if (!st.ready) {
    if (st.emptyCols.length > 0 && st.monsterCount > 0) showToast(`場上還有 ${st.monsterCount} 隻怪物，消滅後才可推升！`);
    return;
  }
  const nowMs = performance.now();
  if (nowMs < pushUpReadyAt || (nowMs - lastGridPointerUpAt) < PUSH_UP_GUARD_MS) return;
  if (modalOpen) return;

  executePushUpAdvance();
}
function executePushUpAdvance() {
  const st = getPushUpState();
  if (!st.ready) return;
  AudioEngine.ensure(); AudioEngine.playPushUp();
  pushUpLock = true; wasPushUpReady = false; pushUpColsSig = ""; autoTarget = null;
  clearGroundFlames(); clearLinkedGlowOverlay();
  const arrowLayer = document.getElementById("pushup-arrow-layer"); if (arrowLayer) arrowLayer.innerHTML = "";
  const prevFloorIdx = currentFloorIdx;
  const rawNextDepth = currentDepth + PUSH_UP_DEPTH_STEP;
  const milestoneDepth = milestoneDepthForFloor(prevFloorIdx);
  const _gateHere = gateBossForFloor(prevFloorIdx);
  // Gate bosses respawn every time the player reaches their layer again.
  const unclearedBoss = (prevFloorIdx < FLOOR_THEMES.length - 1) &&
    (_gateHere ? true
               : !(state.worldBossCleared && state.worldBossCleared[prevFloorIdx]));
  const hitMilestone = unclearedBoss &&
    rawNextDepth >= milestoneDepth &&
    currentDepth < milestoneDepth + PUSH_UP_DEPTH_STEP &&
    currentDepth !== gateKillDepth;
  if (hitMilestone) {
    pushUpLock = false;
    spawnGateBossBoard(prevFloorIdx);
    return;
  }
  const nextDepth = rawNextDepth;
  const nextFloorIdx = Math.min(FLOOR_THEMES.length - 1, Math.floor(nextDepth / 100));
  const { newGrid, spawnedMonsters, spawnedPortal } = createNewNormalMineBoard(nextFloorIdx);
  const stage = document.getElementById("pushup-stage"), gridH = cellSize * ROWS + cellGap * (ROWS - 1);
  if (stage) {
    stage.innerHTML = `<div class="pushup-track" id="pushup-track" style="height:${gridH * 2}px;transform:translate3d(0,0,0);">
      <div class="pushup-snapshot-grid" style="top:0;height:${gridH}px;">${buildGridSnapshotHTML(grid)}</div>
      <div class="pushup-seam" style="top:${gridH - 5}px;"></div>
      <div class="pushup-snapshot-grid" style="top:${gridH}px;height:${gridH}px;">${buildGridSnapshotHTML(newGrid)}</div>
    </div>`;
    const mg = document.getElementById("mine-grid"); if (mg) mg.style.visibility = "hidden";
    const track = document.getElementById("pushup-track");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (track) { track.style.transition = "transform 640ms cubic-bezier(0.22, 0.72, 0.28, 1)"; track.style.transform = `translate3d(0, -${gridH}px, 0)`; }
    }));
  }
  pushUpTimers.push(setTimeout(() => {
    currentDepth = nextDepth;
    if (currentDepth > state.maxDepth) state.maxDepth = currentDepth;
    if (prevFloorIdx < FLOOR_THEMES.length - 1) {
      const reachedInFloor = Math.max(0, Math.min(100, nextDepth - prevFloorIdx * 100));
      state.floorProgress[prevFloorIdx] = Math.max(state.floorProgress[prevFloorIdx] || 0, reachedInFloor);
    }
    currentFloorIdx = nextFloorIdx; grid = newGrid; pushUpLock = false;
    if (stage) stage.innerHTML = "";
    const mg = document.getElementById("mine-grid"); if (mg) mg.style.visibility = "";
    applyFloorThemeClass(); renderMineGrid(true); updateHUD(); saveState();
    spawnedMonsters.forEach(([mr, mc]) => spawnBurst(mr, mc, "monster", 0.95));
    if (spawnedPortal) spawnBurst(spawnedPortal.r, spawnedPortal.c, "stairs", 1.55);
    if (nextFloorIdx > prevFloorIdx) {
      const th = FLOOR_THEMES[nextFloorIdx];
      showFloorBanner(th.bannerTitle, th.bannerSub);
      setTicker(`⬇️ 深入推進至 ${currentDepth}m・抵達「${th.name}」！`);
    } else {
      const parts = [`推進 +${PUSH_UP_DEPTH_STEP}m（目前 ${currentDepth}m）`];
      if (spawnedMonsters.length) parts.push(`冒出 ${spawnedMonsters.length} 隻怪`);
      if (spawnedPortal) parts.push(`出現「${DUNGEON_TIERS[spawnedPortal.tier].name} Lv.${spawnedPortal.lv}」副本`);
      setTicker("⬆️ " + parts.join("・"));
    }
    syncCombatBgm(); scheduleMergeCheck(550);
  }, 670));
}

function updateAutoTargetPosition() {
  if (!autoTarget) return;
  let found = false;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const t = grid[r]?.[c];
    if (t && t.id === autoTarget.id && !t.isBossPart) {
      if (autoTarget.kind === "monster" && (autoTarget.row !== r || autoTarget.col !== c)) {
        autoTarget = null;
        return;
      }
      autoTarget.row = r; autoTarget.col = c; found = true; break;
    }
  }
  if (!found) autoTarget = null;
}

/* =====================================================================
 *  9. GRAVITY
 * ===================================================================== */
function applyColumnGravity() {
  if (inDungeon) { updateAutoTargetPosition(); renderMineGrid(true); updateHUD(); syncCombatBgm(); scheduleMergeCheck(480); return; }
  for (let c = 0; c < COLS; c++) {
    // Multi-tile monsters (2x2 / 3x3 anchors and their parts) are fixed
    // obstacles: compact each column segment above/below them instead of
    // letting anchor and parts fall by different amounts, which tore the
    // footprint apart and left stale anchorRow/anchorCol click cells.
    let segStart = 0;
    while (segStart < ROWS) {
      const head = grid[segStart][c];
      if (head && (head.isBossAnchor || head.isBossPart)) { segStart++; continue; }
      let segEnd = segStart;
      while (segEnd < ROWS) {
        const t = grid[segEnd][c];
        if (t && (t.isBossAnchor || t.isBossPart)) break;
        segEnd++;
      }
      const survivors = [];
      for (let r = segStart; r < segEnd; r++) { const t = grid[r][c]; if (t && t.type !== "empty") survivors.push({ tile: t, oldRow: r }); }
      const emptyCount = (segEnd - segStart) - survivors.length; let writeR = segStart;
      for (let i = 0; i < emptyCount; i++) grid[writeR++][c] = createEmptyTile();
      for (const s of survivors) { const fd = writeR - s.oldRow; if (fd > 0) s.tile._fallDist = fd; grid[writeR++][c] = s.tile; }
      segStart = segEnd;
    }
  }
  updateAutoTargetPosition(); renderMineGrid(false); updateHUD(); syncCombatBgm();
  const pu = getPushUpState();
  if (pu.emptyCols.length > 0 && pu.monsterCount > 0) setTicker(`⚠️ 直排已挖空！需先消滅場上 ${pu.monsterCount} 隻怪物才可推升 +10m`);
  else if (pu.ready) setTicker("⬇️ 缺口已開啟！點擊下方「下一層」箭頭推升新岩層 (+10m)");
  scheduleMergeCheck(480);
}

/* =====================================================================
 *  10. CHEST OPENING & TOPMOST-LAYER AUTO-PICKUP
 * ===================================================================== */
function handleChestTap(r, c, t) {
  if (!t || t.type !== "chest" || t.opening || t.opened) return;
  if (!dungeonFloorHasKey) {
    AudioEngine.playChestLock();
    const wrap = document.getElementById("chest-wrap-" + t.id);
    if (wrap) { wrap.classList.remove("chest-locked-shake"); void wrap.offsetWidth; wrap.classList.add("chest-locked-shake"); }
    spawnFloatText(r, c, "需要寶箱鑰匙！", "bonus", 0, -14);
    setTicker("🔒 尚未取得本層的華麗寶箱鑰匙！繼續挖開礦脈尋找吧。");
    return;
  }
  openOrnateChest(r, c, t);
}
function generateChestRewards() {
  const dt = DUNGEON_TIERS[dungeonTier] || DUNGEON_TIERS.normal, items = [];
  const eq1 = rollEquipmentDrop("chest", currentFloorIdx);
  items.push({ kind: "equip", equip: eq1, label: eq1.name, rarity: eq1.rarity, qty: 1 });
  if (dt.bonusEqChance > 0 && Math.random() < dt.bonusEqChance) {
    const eq2 = rollEquipmentDrop("chest", currentFloorIdx);
    items.push({ kind: "equip", equip: eq2, label: eq2.name, rarity: eq2.rarity, qty: 1 });
  }
  const goldAmt = Math.round((85 + dungeonLevel * 18 + currentFloorIdx * 35) * dt.goldMult * (0.88 + Math.random() * 0.28));
  items.push({ kind: "gold", amount: goldAmt, label: `+${goldAmt} 金幣`, rarity: "epic", qty: 1 });
  if (Math.random() < 0.5) {
    const oreId = rollOreForFloor(currentFloorIdx, true, 2), qty = 2 + Math.floor(Math.random() * 3);
    items.push({ kind: "ore", oreId, qty, label: `${ORES[oreId].name} ×${qty}`, rarity: ORES[oreId].rarity });
  } else {
    const pid = (currentFloorIdx >= 3 || dungeonTier === "abyss") ? "large" : (currentFloorIdx >= 1 || dungeonTier === "elite") ? "med" : "small";
    const qty = 1 + (Math.random() < 0.45 ? 1 : 0);
    items.push({ kind: "potion", potionId: pid, qty, label: `${POTIONS[pid].name} ×${qty}`, rarity: POTIONS[pid].rarity });
  }
  return items;
}
function commitChestItems(items) {
  const summaryParts = []; let routedToWh = 0;
  let skippedFull = 0;
  for (const it of items) {
    if (it.kind === "equip") {
      if (canAddToBag("equip")) {
        it.equip.isNew = true;
        state.bagEquip.push(it.equip);
        state.unreadBag = (state.unreadBag || 0) + 1;
        summaryParts.push(it.equip.name);
      } else {
        skippedFull++;
      }
    } else if (it.kind === "gold") {
      state.gold += it.amount;
      summaryParts.push(`${it.amount}金`);
    } else if (it.kind === "ore") {
      state.ores[it.oreId] = (state.ores[it.oreId] || 0) + it.qty;
      summaryParts.push(`${ORES[it.oreId].name}×${it.qty}`);
    } else if (it.kind === "potion") {
      const remCap = Math.max(0, POTION_MAX_CARRY - getTotalBagPotions());
      const addQty = Math.min(it.qty, remCap);
      if (addQty > 0 && canAddToBag("potion", it.potionId)) {
        state.potions[it.potionId] = (state.potions[it.potionId] || 0) + addQty;
        summaryParts.push(`${POTIONS[it.potionId].name}×${addQty}`);
      }
      if (addQty < it.qty) skippedFull += (it.qty - addQty);
    }
  }
  if (skippedFull > 0) {
    showBagFullCenterToast("背包已滿");
  }
  AudioEngine.playPickup();
  const bagBtn = document.getElementById("hud-bag-btn"); if (bagBtn) { bagBtn.classList.remove("bag-bump"); void bagBtn.offsetWidth; bagBtn.classList.add("bag-bump"); }
  const goldPill = document.getElementById("hud-gold-pill"); if (goldPill) { goldPill.classList.remove("pop"); void goldPill.offsetWidth; goldPill.classList.add("pop"); }
  const whNote = routedToWh > 0 ? `（滿包自動轉存倉庫 ${routedToWh} 項）` : "";
  setTicker("🎁 寶箱已自動拾取：" + summaryParts.join("、") + whNote);
  showToast("🎁 已拾取：" + summaryParts.join("、") + whNote);
  updateHUD(); saveState();
}
function commitPendingChestRewardIfAny() {
  if (!pendingChestReward) return;
  pendingChestReward.timers.forEach(clearTimeout); pendingChestReward.timers = [];
  if (!pendingChestReward.committed) { pendingChestReward.committed = true; commitChestItems(pendingChestReward.items); }
  pendingChestReward = null;
  const layer = document.getElementById("chest-burst-layer"); if (layer) { layer.innerHTML = ""; layer.classList.add("hidden"); }
}
function openOrnateChest(r, c, t) {
  t.opening = true; dungeonFloorHasKey = false; dungeonChestOpened = true;
  const items = generateChestRewards(), hasAncient = items.some(x => x.kind === "equip" && x.equip.rarity === "ancient");
  const cellEl = document.querySelector(`.tile[data-id="${t.id}"]`);
  const mcRect = document.getElementById("mine-container").getBoundingClientRect();
  const rc = cellEl ? cellEl.getBoundingClientRect() : { left: mcRect.left + mcRect.width / 2 - cellSize / 2, top: mcRect.top + mcRect.height / 2 - cellSize / 2, width: cellSize, height: cellSize };
  AudioEngine.playChestOpen(); if (hasAncient) setTimeout(() => AudioEngine.playHolyDrop(), 180);
  renderMineGrid(true);
  const rewardObj = { items, committed: false, timers: [] }; pendingChestReward = rewardObj;
  rewardObj.timers.push(setTimeout(() => { t.opened = true; renderMineGrid(true); playChestBurstTopmostOverlay(rc.left + rc.width / 2, rc.top + rc.height / 2, items, rewardObj, t.id); }, 260));
}
function playChestBurstTopmostOverlay(originX, originY, items, rewardObj, chestTileId) {
  const layer = document.getElementById("chest-burst-layer"); if (!layer) { commitPendingChestRewardIfAny(); return; }
  layer.classList.remove("hidden");
  layer.innerHTML = `<div class="chest-burst-dim" style="--bx:${originX.toFixed(0)}px;--by:${originY.toFixed(0)}px;"></div><div class="chest-burst-rays" style="left:${originX.toFixed(0)}px;top:${originY.toFixed(0)}px;"></div>`;
  const vw = window.innerWidth, vh = window.innerHeight, n = items.length, spreadRadius = Math.min(130, Math.max(92, vw * 0.25)), els = [];
  items.forEach((it, idx) => {
    const angle = n === 1 ? -Math.PI / 2 : n === 2 ? (-Math.PI * 0.72 + idx * Math.PI * 0.44) : (-Math.PI * 0.85 + (idx / (n - 1)) * Math.PI * 0.70);
    const tx = Math.max(58, Math.min(vw - 58, originX + Math.cos(angle) * spreadRadius));
    const ty = Math.max(105, Math.min(vh - 135, originY + Math.sin(angle) * (spreadRadius * 0.78) - 24));
    const rCol = RARITIES[it.rarity]?.color || "#facc15";
    const iconHtml = it.kind === "equip" ? renderEquipSVG(it.equip, 58) : it.kind === "gold" ? renderGoldBagSVG(46) : it.kind === "ore" ? `<img src="${ORES[it.oreId].img}" style="width:46px;height:46px;object-fit:contain;" />` : renderPotionSVG(it.potionId, 46);
    const wrap = document.createElement("div"); wrap.className = "burst-reward-item";
    wrap.style.transform = `translate(${originX}px, ${originY}px) translate(-50%, -50%) scale(0.2)`; wrap.style.opacity = "0";
    wrap.innerHTML = `<div class="burst-reward-card" style="border-color:${rCol};box-shadow:0 0 22px ${rCol}aa, 0 8px 20px rgba(0,0,0,0.8);">${iconHtml}${it.qty > 1 ? `<span class="burst-reward-qty">×${it.qty}</span>` : ""}</div><div class="burst-reward-label" style="color:${rCol};border-color:${rCol}88;">${it.label}</div>`;
    layer.appendChild(wrap); els.push({ el: wrap, card: wrap.querySelector(".burst-reward-card"), item: it });
    requestAnimationFrame(() => requestAnimationFrame(() => { wrap.style.transition = `transform 360ms cubic-bezier(0.2, 1.38, 0.36, 1), opacity 200ms ease-out`; wrap.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%) scale(1)`; wrap.style.opacity = "1"; }));
  });
  rewardObj.timers.push(setTimeout(() => { for (const o of els) o.card.classList.add("bob"); }, 360));
  rewardObj.timers.push(setTimeout(() => {
    const bagRect = document.getElementById("hud-bag-btn")?.getBoundingClientRect() || { left: vw - 60, top: 70, width: 40, height: 40 };
    const goldRect = document.getElementById("hud-gold-pill")?.getBoundingClientRect() || bagRect;
    els.forEach((o, idx) => {
      o.card.classList.remove("bob"); const d = o.item.kind === "gold" ? goldRect : bagRect;
      setTimeout(() => { o.el.style.transition = `transform 360ms cubic-bezier(0.55, 0.04, 0.85, 0.35), opacity 340ms ease-in`; o.el.style.transform = `translate(${d.left + d.width / 2}px, ${d.top + d.height / 2}px) translate(-50%, -50%) scale(0.18)`; o.el.style.opacity = "0"; }, idx * 55);
    });
  }, 1360));
  rewardObj.timers.push(setTimeout(() => {
    if (!rewardObj.committed) { rewardObj.committed = true; commitChestItems(items); }
    if (pendingChestReward === rewardObj) pendingChestReward = null;
    layer.innerHTML = ""; layer.classList.add("hidden");
    for (let rr = 0; rr < ROWS; rr++) for (let cc = 0; cc < COLS; cc++) if (grid[rr]?.[cc]?.id === chestTileId) { grid[rr][cc] = createEmptyTile(); break; }
    applyColumnGravity();
  }, 1820 + items.length * 55));
}

/* =====================================================================
 *  11. VFX HELPERS
 * ===================================================================== */
function spawnFloatText(r, c, text, cls = "dmg", dx = 0, dy = 0) {
  const fx = document.getElementById("fx-layer"); if (!fx) return;
  const rc = getCellRect(r, c), el = document.createElement("div"); el.className = "float-txt " + cls; if (text.startsWith("<svg")) el.innerHTML = text; else el.textContent = text;
  el.style.left = Math.max(26, Math.min(cellSize * COLS + cellGap * (COLS - 1) - 26, rc.x + rc.w / 2 + dx)) + "px";
  el.style.top = Math.max(12, rc.y + rc.h * 0.4 + dy) + "px";
  fx.appendChild(el); setTimeout(() => el.remove(), 950);
}
function spawnBurst(r, c, kind = "portal-blue", scale = 1.0) {
  const fx = document.getElementById("fx-layer"); if (!fx) return;
  const rc = getCellRect(r, c), el = document.createElement("div"); el.className = "spawn-burst " + kind;
  el.style.cssText = `left:${rc.x + rc.w / 2}px;top:${rc.y + rc.h / 2}px;width:${rc.w * scale}px;height:${rc.h * scale}px;`;
  fx.appendChild(el); setTimeout(() => el.remove(), 500);
}
let groundBurnSeq = 0;
function spawnGroundFlame(r, c, burnMs) {
  const fl = document.getElementById("ground-flame-layer"); if (!fl) return;
  const rc = getCellRect(r, c), el = document.createElement("div"); el.className = "ground-flame";
  const burnId = ++groundBurnSeq;
  el.dataset.burnId = burnId; el.dataset.burnOwner = "gate190"; el.dataset.burnUntil = Date.now() + (burnMs || playerBurnMs || 3500);
  el.style.cssText = `left:${rc.x}px;top:${rc.y}px;width:${rc.w}px;height:${rc.h}px;`;
  fl.appendChild(el);
  flameTimers.push(setTimeout(() => { if (playerBurnMs <= 0) el.remove(); }, burnMs || 3500));
}
function clearGroundFlames() {
  document.querySelectorAll(".ground-flame").forEach(el => el.remove());
}
function spawnChargeFlameFx(row, col, m) {
  const fx = document.getElementById("fx-layer"); if (!fx) return;
  const rc = getCellRect(row + 1, col + 1);
  for (let i = 0; i < 18; i++) {
    const el = document.createElement("div"); el.className = "charge-flame-particle";
    el.style.left = (rc.x + (Math.random() - 0.5) * rc.w * 2.4) + "px";
    el.style.top = (rc.y + rc.h * 0.6) + "px";
    el.style.setProperty("--fx", ((Math.random() - 0.5) * 40) + "px");
    el.style.animationDelay = (Math.random() * 0.35) + "s";
    fx.appendChild(el); setTimeout(() => el.remove(), 1100);
  }
}
function triggerShake(heavy = false) {
  const mf = document.getElementById("mine-frame"); if (!mf) return;
  const cls = heavy ? "screen-shake-heavy" : "screen-shake";
  mf.classList.remove("screen-shake", "screen-shake-heavy"); void mf.offsetWidth; mf.classList.add(cls);
  setTimeout(() => mf.classList.remove(cls), 500);
}
function queueHolyDropFx(lootTile, fr, fc) {
  if (!lootTile || lootTile._holyQueued) return;
  lootTile._holyQueued = true; AudioEngine.playHolyDrop();
  setTimeout(() => spawnHolyDropFx(lootTile.id, fr, fc), 110);
}
function spawnHolyDropFx(tileId, fr, fc) {
  const fx = document.getElementById("fx-layer"); if (!fx || !inGame) return;
  let tr = fr, tc = fc;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r]?.[c]?.id === tileId) { tr = r; tc = c; break; }
  const rc = getCellRect(tr, tc), cx = rc.x + rc.w / 2, cy = rc.y + rc.h * 0.56;
  const w = cellSize * COLS + cellGap * (COLS - 1), h = cellSize * ROWS + cellGap * (ROWS - 1);
  const tint = document.createElement("div"); tint.className = "holy-sky-tint";
  tint.style.setProperty("--hx", (cx / Math.max(1, w) * 100) + "%"); tint.style.setProperty("--hy", (cy / Math.max(1, h) * 100) + "%");
  fx.appendChild(tint); setTimeout(() => tint.remove(), 1000);
  const beam = document.createElement("div"); beam.className = "holy-drop-beam";
  beam.style.cssText = `left:${cx}px;top:-14px;width:${Math.round(cellSize * 1.18)}px;height:${Math.round(cy + 22)}px;`;
  beam.innerHTML = `<div class="holy-drop-beam-outer"></div><div class="holy-drop-beam-core"></div>`;
  fx.appendChild(beam); setTimeout(() => beam.remove(), 1320);
  const fl = document.createElement("div"); fl.className = "holy-ground-flash";
  fl.style.cssText = `left:${cx}px;top:${cy}px;width:${Math.round(cellSize * 1.25)}px;height:${Math.round(cellSize * 1.25)}px;`;
  fx.appendChild(fl); setTimeout(() => fl.remove(), 780);
  const r1 = document.createElement("div"); r1.className = "holy-impact-ring"; r1.style.cssText = `left:${cx}px;top:${cy}px;width:${cellSize}px;height:${cellSize}px;`; fx.appendChild(r1); setTimeout(() => r1.remove(), 1020);
  const r2 = document.createElement("div"); r2.className = "holy-impact-ring r2"; r2.style.cssText = `left:${cx}px;top:${cy}px;width:${Math.round(cellSize * 1.15)}px;height:${Math.round(cellSize * 1.15)}px;`; fx.appendChild(r2); setTimeout(() => r2.remove(), 1220);
}
function spawnOreShatterFx(r, c, veinLv) {
  const fx = document.getElementById("fx-layer"); if (!fx) return;
  const rc = getCellRect(r, c), src = VEIN_IMAGES[veinLv] || VEIN_IMAGES[1];
  const box = document.createElement("div"); box.style.cssText = `position:absolute;left:${rc.x}px;top:${rc.y}px;width:${rc.w}px;height:${rc.h}px;pointer-events:none;`;
  [{ x:0,y:0,bp:"0% 0%",tx:"-16px",ty:"-18px",rot:"-34deg" },{ x:50,y:0,bp:"100% 0%",tx:"16px",ty:"-16px",rot:"32deg" },
   { x:0,y:50,bp:"0% 100%",tx:"-15px",ty:"20px",rot:"-26deg" },{ x:50,y:50,bp:"100% 100%",tx:"18px",ty:"22px",rot:"40deg" }].forEach(q => {
    const p = document.createElement("div"); p.className = "shatter-piece";
    p.style.cssText = `left:${q.x}%;top:${q.y}%;background-image:url('${src}');background-position:${q.bp};`;
    p.style.setProperty("--tx", q.tx); p.style.setProperty("--ty", q.ty); p.style.setProperty("--rot", q.rot); box.appendChild(p);
  });
  fx.appendChild(box); setTimeout(() => box.remove(), 520);
}
function spawnSlashFx(r, c, heavy = false, isBoss = false) {
  const fx = document.getElementById("fx-layer"); if (!fx) return;
  const rc = getCellRect(r, c), cx = rc.x + (isBoss ? cellSize + cellGap / 2 : rc.w / 2), cy = rc.y + (isBoss ? cellSize + cellGap / 2 : rc.h / 2);
  const sz = Math.round((isBoss ? cellSize * 1.9 : cellSize * 1.15) * (heavy ? 1.25 : 1)), ang = slashFlip > 0 ? -28 : 28; slashFlip *= -1;
  const el = document.createElement("div"); el.className = "slash-fx";
  el.style.cssText = `left:${cx}px;top:${cy}px;width:${sz}px;height:${sz}px;`; el.style.setProperty("--ang", ang + "deg");
  el.innerHTML = `<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M12 72 Q50 8 88 28 Q56 26 12 72 Z" fill="rgba(249,115,22,0.72)"/><path d="M16 68 Q52 14 86 30 Q54 30 16 68 Z" fill="#fef08a"/></svg>`;
  fx.appendChild(el); setTimeout(() => el.remove(), 260);
}
function spawnIchimonjiFx(row) {
  const fx = document.getElementById("fx-layer"); if (!fx) return;
  const cy = getCellRect(row, 0).y + cellSize / 2;
  const beam = document.createElement("div"); beam.className = "ichimonji-beam"; beam.style.top = cy + "px";
  beam.innerHTML = `<svg viewBox="0 0 360 44" width="100%" height="100%" preserveAspectRatio="none"><defs><linearGradient id="igb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgba(56,189,248,0)"/><stop offset="0.18" stop-color="#38bdf8"/><stop offset="0.52" stop-color="#ffffff"/><stop offset="0.88" stop-color="#7dd3fc"/><stop offset="1" stop-color="rgba(255,255,255,0)"/></linearGradient></defs><path d="M0 22 Q180 2 360 22 Q180 42 0 22 Z" fill="url(#igb)"/><rect x="0" y="19.5" width="360" height="5" fill="#fff"/></svg>`;
  const crack = document.createElement("div"); crack.className = "ichimonji-afterimage"; crack.style.top = cy + "px";
  fx.appendChild(crack); fx.appendChild(beam);
  setTimeout(() => beam.remove(), 480); setTimeout(() => crack.remove(), 660);
  const w = cellSize * COLS + cellGap * (COLS - 1);
  for (let i = 0; i < 14; i++) {
    const sp = document.createElement("div"); sp.className = "fx-chip";
    sp.style.cssText = `left:${Math.random() * w}px;top:${cy + (Math.random() - 0.5) * 16}px;width:${3 + Math.random() * 5}px;height:3px;background:${i % 2 ? "#fff" : "#38bdf8"};box-shadow:0 0 8px #7dd3fc;`;
    sp.style.setProperty("--dx", ((Math.random() - 0.3) * 48).toFixed(1) + "px"); sp.style.setProperty("--dy", ((Math.random() - 0.5) * 44).toFixed(1) + "px");
    fx.appendChild(sp); setTimeout(() => sp.remove(), 550);
  }
  triggerShake(false);
}
function spawnCycloneFx(r, c) {
  const fx = document.getElementById("fx-layer"); if (!fx) return;
  const rc = getCellRect(r, c), cx = rc.x + rc.w / 2, cy = rc.y + rc.h / 2, sz = cellSize * 3.1;
  const v = document.createElement("div"); v.className = "cyclone-vortex"; v.style.cssText = `left:${cx}px;top:${cy}px;width:${sz}px;height:${sz}px;`;
  v.innerHTML = `<svg viewBox="0 0 120 120" width="100%" height="100%"><path d="M60 6 A54 54 0 0 1 112 68 Q94 40 60 30 Z" fill="rgba(253,224,71,0.75)"/><path d="M60 114 A54 54 0 0 1 8 52 Q26 80 60 90 Z" fill="rgba(249,115,22,0.72)"/></svg><div class="cyclone-vortex-inner"><svg viewBox="0 0 120 120" width="100%" height="100%"><path d="M60 14 A46 46 0 0 1 104 64 Q80 44 60 38 Z" fill="rgba(255,255,255,0.9)"/><path d="M60 106 A46 46 0 0 1 16 56 Q40 76 60 82 Z" fill="rgba(254,240,138,0.85)"/></svg></div>`;
  fx.appendChild(v); setTimeout(() => v.remove(), 600);
  spawnBurst(r, c, "merge-elite", 2.6);
  for (let i = 0; i < 14; i++) {
    const ang = (i / 14) * Math.PI * 2, sp = document.createElement("div"); sp.className = "fx-chip";
    sp.style.cssText = `left:${cx}px;top:${cy}px;width:5px;height:5px;border-radius:50%;background:${i % 2 ? "#fef08a" : "#fb923c"};box-shadow:0 0 8px #f59e0b;`;
    sp.style.setProperty("--dx", (Math.cos(ang) * cellSize * 1.65).toFixed(1) + "px"); sp.style.setProperty("--dy", (Math.sin(ang) * cellSize * 1.65).toFixed(1) + "px");
    fx.appendChild(sp); setTimeout(() => sp.remove(), 550);
  }
  triggerShake(false);
}
function spawnBossThunderVfx() {
  const fx = document.getElementById("fx-layer"); if (!fx) return;
  const fl = document.createElement("div"); fl.className = "boss-thunder-flash"; fx.appendChild(fl); setTimeout(() => fl.remove(), 580);
  const w = cellSize * COLS + cellGap * (COLS - 1), h = cellSize * ROWS + cellGap * (ROWS - 1);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.style.cssText = `position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:26;`;
  for (let b = 0; b < 5; b++) {
    let x = w * (0.15 + b * 0.17 + (Math.random() - 0.5) * 0.08), y = 0, pts = `${x},${y}`;
    while (y < h) { x += (Math.random() - 0.5) * 42; y += 34 + Math.random() * 26; pts += ` ${x},${Math.min(h, y)}`; }
    const pl = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    pl.setAttribute("points", pts); pl.setAttribute("fill", "none"); pl.setAttribute("stroke", b % 2 ? "#e879f9" : "#7dd3fc"); pl.setAttribute("stroke-width", "4"); pl.setAttribute("stroke-linecap", "round");
    svg.appendChild(pl);
  }
  fx.appendChild(svg); setTimeout(() => svg.remove(), 460);
  triggerShake(true);
}
function flashEnemyTile(t) {
  const el = t.isBossAnchor ? document.getElementById("boss-dom-" + t.id) : document.getElementById("mon-wrap-" + t.id);
  if (!el) return; el.classList.remove("hit-flash"); void el.offsetWidth; el.classList.add("hit-flash");
}
function triggerMonsterAttackVisual(r, c, t, dmg, label = "受傷") {
  const isBoss = !!t.isBossAnchor, el = isBoss ? document.getElementById("boss-dom-" + t.id) : document.getElementById("mon-wrap-" + t.id);
  if (el) {
    el.style.setProperty("--atk-nx", (c === 0 ? 12 : c === COLS - 1 ? -12 : 0) + "px");
    el.style.setProperty("--atk-ny", (r === 0 ? 12 : r === ROWS - 1 ? -12 : 0) + "px");
    el.classList.remove("monster-attacking"); void el.offsetWidth; el.classList.add("monster-attacking");
    setTimeout(() => el.classList.remove("monster-attacking"), 390);
  }
  spawnFloatText(r, c, `-${dmg}`, "hurt", -cellSize * 0.28, -cellSize * 0.30);
}

function updateRageAndHpAuras() {
  const rL = document.getElementById("aura-rage-layer"), fL = document.getElementById("rage-flame-layer"), hL = document.getElementById("aura-hp-layer");
  if (!rL || !fL || !hL) return;
  const rage = getNormalizedRage(); rL.classList.remove("rage-mid", "rage-full");
  if (rage >= MAX_RAGE) { rL.classList.add("rage-full"); fL.classList.add("active"); startEmberLoop(); }
  else if (rage >= CYCLONE_RAGE_COST) { rL.classList.add("rage-mid"); fL.classList.remove("active"); stopEmberLoop(); }
  else { fL.classList.remove("active"); stopEmberLoop(); }
  hL.classList.toggle("low-hp", state.hp > 0 && state.hp / state.maxHp < 0.30);
}
function startEmberLoop() {
  if (emberTimer) return;
  emberTimer = setInterval(() => {
    if (!inGame || isDead || getNormalizedRage() < MAX_RAGE) { stopEmberLoop(); return; }
    const fl = document.getElementById("rage-flame-layer"); if (!fl) return;
    const em = document.createElement("div"); em.className = "rage-ember";
    const e = Math.floor(Math.random() * 4);
    if (e === 0) { em.style.left = (8 + Math.random() * 84) + "%"; em.style.top = "4px"; em.style.setProperty("--dx", (Math.random()*16-8)+"px"); em.style.setProperty("--dy", "-28px"); }
    else if (e === 1) { em.style.left = (8 + Math.random() * 84) + "%"; em.style.bottom = "4px"; em.style.setProperty("--dx", (Math.random()*16-8)+"px"); em.style.setProperty("--dy", "28px"); }
    else if (e === 2) { em.style.left = "4px"; em.style.top = (8 + Math.random() * 84) + "%"; em.style.setProperty("--dx", "-24px"); em.style.setProperty("--dy", "-10px"); }
    else { em.style.right = "4px"; em.style.top = (8 + Math.random() * 84) + "%"; em.style.setProperty("--dx", "24px"); em.style.setProperty("--dy", "-10px"); }
    fl.appendChild(em); setTimeout(() => em.remove(), 1100);
  }, 160);
}
function stopEmberLoop() { if (emberTimer) { clearInterval(emberTimer); emberTimer = null; } }

/* =====================================================================
 *  12. MONSTER MERGE & ELITE FLAME CHARGE
 * ===================================================================== */
function canMonsterMerge(t) {
  return !!(t && t.type === "monster" && !t.isBoss && !t.isBossPart && !t.isMiniBoss && !t.merging && !t.chargingDir && (t.tier === "normal" || t.tier === "rare"));
}
function scheduleMergeCheck(delayMs = 460) {
  if (mergeTimer) clearTimeout(mergeTimer);
  const sid = mergeSessionId;
  mergeTimer = setTimeout(() => { if (sid === mergeSessionId && inGame && !isDead && !modalOpen && !mergeLock && !chargeLock && !bossLeapLock && !pushUpLock) checkMonsterMerges(sid); }, delayMs);
}
function checkMonsterMerges(sid) {
  const rarePairs = [], normalPairs = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const a = grid[r]?.[c]; if (!canMonsterMerge(a)) continue;
    for (const [dr, dc] of [[0,1],[1,0]]) {
      const nr = r + dr, nc = c + dc; if (nr >= ROWS || nc >= COLS) continue;
      const b = grid[nr]?.[nc]; if (!canMonsterMerge(b) || a.tier !== b.tier) continue;
      (a.tier === "rare" ? rarePairs : normalPairs).push({ ar:r, ac:c, br:nr, bc:nc });
    }
  }
  const p = rarePairs[0] || normalPairs[0]; if (p) executeMonsterMerge(p.ar, p.ac, p.br, p.bc, sid);
}
function executeMonsterMerge(ar, ac, br, bc, sid) {
  if (mergeLock) return;
  const src = grid[ar]?.[ac], dst = grid[br]?.[bc];
  if (!canMonsterMerge(src) || !canMonsterMerge(dst)) return;
  mergeLock = true; mergeLockStartedAt = performance.now();
  const gen = ++mergeLockGeneration;
  src.merging = true; dst.merging = true;
  const nextTier = src.tier === "normal" ? "rare" : "elite";
  const fx = document.getElementById("fx-layer"), sr = getCellRect(ar, ac);
  const jp = document.createElement("div"); jp.className = "merge-jumper";
  jp.style.cssText = `left:${sr.x}px;top:${sr.y}px;width:${sr.w}px;height:${sr.h}px;pointer-events:none;`;
  jp.innerHTML = renderMonsterSVG(src.monsterId, src.tier, false);
  if (fx) fx.appendChild(jp); AudioEngine.playMergeJump();
  setTimeout(() => {
    jp.remove();
    if (gen !== mergeLockGeneration) return;
    mergeLockGeneration++; mergeLockStartedAt = 0;
    if (sid !== mergeSessionId || !inGame || isDead) {
      mergeLock = false; src.merging = false; dst.merging = false;
      if (inGame && !isDead) renderMineGrid(true);
      return;
    }
    try {
      const pool = FLOOR_THEMES[currentFloorIdx].monsters, alt = pool.filter(m => m !== dst.monsterId);
      const evolved = createMonsterTile(currentFloorIdx, nextTier, alt[Math.floor(Math.random() * alt.length)] || pool[0], false);
      evolved._justPopped = true; grid[br][bc] = evolved; grid[ar][ac] = createEmptyTile();
      AudioEngine.playMergeTransform(nextTier);
      spawnBurst(br, bc, nextTier === "elite" ? "merge-elite" : "merge", 1.55);
      spawnFloatText(br, bc, nextTier === "elite" ? "進化！菁英" : "合體！稀有", nextTier === "elite" ? "merge-elite" : "merge", 0, -14);
      applyColumnGravity();
    } finally {
      mergeLock = false; src.merging = false; dst.merging = false;
      scheduleMergeCheck(600);
    }
  }, 440);
  // Watchdog: if the landing callback above is ever lost, restore both
  // monsters to a normal clickable state instead of leaving mergeLock on.
  setTimeout(() => {
    if (gen !== mergeLockGeneration || !mergeLock) return;
    mergeLockGeneration++; mergeLock = false; mergeLockStartedAt = 0;
    src.merging = false; dst.merging = false;
    jp.remove();
    if (inGame && !isDead) { renderMineGrid(true); scheduleMergeCheck(600); }
  }, 1600);
}

function chooseValidChargeDir(r, c) {
  const valid = [];
  for (const d of CHARGE_DIRS) {
    const nr = r + d.dr, nc = c + d.dc;
    if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
    const nt = grid[nr]?.[nc];
    if (nt && (nt.type === "portal" || nt.type === "monster" || nt.type === "chest" || (nt.type === "loot" && nt.lootKind === "key"))) continue;
    valid.push(d);
  }
  return valid.length ? valid[Math.floor(Math.random() * valid.length)] : null;
}
function executeFlameCharge(r, c, m, stats) {
  if (chargeLock) return;
  const dir = m.chargingDir; m.chargingDir = null;
  const res = applyIncomingDamage(m.atk * 1.5 - stats.def, 9, r, c, m, "火焰衝撞", true, true);
  const dmg = res.finalDmg;
  const fcTag = res.parried ? "格擋·" : "";
  AudioEngine.playFlameCharge(); triggerShake(true); updateHUD(); updateRageAndHpAuras();
  if (!dir) {
    spawnGroundFlame(r, c); spawnBurst(r, c, "merge-elite", 1.9); spawnFloatText(r, c, `${fcTag}火焰爆裂 -${dmg}`, res.parried ? "parry" : "crit");
    setTicker(res.parried ? `🛡️ 招架「${m.name}」火焰爆裂！減傷 70%（受 ${dmg} 傷）＋10 怒氣` : `🔥 ${m.name} 原地引爆「火焰衝撞」造成 ${dmg} 傷害！`); renderMineGrid(true);
    if (state.hp <= 0) triggerPlayerDeath(); return;
  }
  chargeLock = true; chargeLockStartedAt = performance.now();
  const chargeGen = ++chargeLockGeneration;
  const finishCharge = () => {
    if (chargeGen !== chargeLockGeneration) return;
    chargeLockGeneration++; chargeLock = false; chargeLockStartedAt = 0;
    applyColumnGravity();
    if (state.hp <= 0) triggerPlayerDeath();
  };
  // Schedule the unlock (and a watchdog) before moving, so an exception in
  // the charge loop can never leave chargeLock stuck on.
  setTimeout(finishCharge, 220);
  setTimeout(finishCharge, 1400);
  let cr = r, cc = c, snatched = 0, burned = 0; spawnGroundFlame(cr, cc);
  while (true) {
    const nr = cr + dir.dr, nc = cc + dir.dc;
    if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) break;
    const nt = grid[nr]?.[nc];
    if (nt && (nt.type === "portal" || nt.type === "monster" || nt.type === "chest" || (nt.type === "loot" && nt.lootKind === "key"))) break;
    if (nt && nt.type === "vein") {
      if (inDungeon && nt.hasStairs && !dungeonStairsSpawned) {
        dungeonStairsSpawned = true; grid[nr][nc] = createPortalTile("stairs");
        spawnBurst(nr, nc, "stairs", 1.5); setTicker("🪜 火焰衝撞燒出了金光樓梯！"); break;
      }
      if (inDungeon && nt.hasKey && !dungeonKeySpawned) {
        dungeonKeySpawned = true; grid[nr][nc] = createLootTile("key", {});
        spawnBurst(nr, nc, "stairs", 1.5); setTicker("🔑 火焰衝撞燒出了寶箱鑰匙！"); break;
      }
      spawnOreShatterFx(nr, nc, nt.lv); spawnFloatText(nr, nc, "焚毀", "nodrop"); burned++;
      if (inDungeon) dungeonVeinsBroken++; grid[nr][nc] = createEmptyTile();
    } else if (nt && (nt.type === "loot" || nt.type === "dynamite")) {
      AudioEngine.playSnatch(); spawnFloatText(nr, nc, nt.type === "dynamite" ? "奪取 炸藥" : "奪取!", "hurt");
      snatched++; grid[nr][nc] = createEmptyTile();
    }
    grid[cr][cc] = createEmptyTile(); grid[nr][nc] = m; cr = nr; cc = nc; spawnGroundFlame(cr, cc);
  }
  if (autoTarget && autoTarget.id === m.id) { autoTarget.row = cr; autoTarget.col = cc; }
  // Render the already-moved grid immediately so the visual position and
  // the click cells never disagree while chargeLock is still on.
  renderMineGrid(true);
  spawnFloatText(cr, cc, `${fcTag}火焰衝撞 -${dmg}`, res.parried ? "parry" : "crit");
  setTicker((res.parried ? `🛡️ 招架「${m.name}」火焰衝撞！受 ${dmg} 傷＋10 怒氣` : `🔥 ${m.name} 向${dir.name}衝撞造成 ${dmg} 傷害`) + (burned ? `（焚毀${burned}礦）` : "") + (snatched ? `（奪取${snatched}物）` : ""));
}

/* =====================================================================
 *  13. COMBAT, MINING, LOOT & TWO PLAYER SKILLS
 * ===================================================================== */
function placeLootOrFallbackToBag(r, c, lootTile) {
  if (!grid[r]?.[c] || grid[r][c].type === "empty") { grid[r][c] = lootTile; return true; }
  for (let rr = 0; rr < ROWS; rr++) for (let cc = 0; cc < COLS; cc++) if (!grid[rr][cc] || grid[rr][cc].type === "empty") { grid[rr][cc] = lootTile; return true; }
  if (!collectLootTile(lootTile, r, c, true)) {
    showBagFullCenterToast("背包已滿");
    saveState(); updateHUD();
  }
  return false;
}

let pendingPetDrop = null; // { r, c, pet, linkCount } — that cell drops only the pet
function breakTile(r, c, bonusQtyMult = 1.0, bonusLinkSize = 1, fromExplosion = false, skipRage = false) {
  const t = grid[r]?.[c]; if (!t || t.type !== "vein") return;
  const effLink = Math.max(bonusLinkSize, t.lockedGroupSize || 1);
  const mat = t.lv >= 4 ? "crystal" : t.lv === 3 ? "metal" : "stone";
  if (!fromExplosion) AudioEngine.playBreak(mat);
  spawnOreShatterFx(r, c, t.lv);
  if (!skipRage) addRage(t.isSpecial ? 4 : 2);
  if (inDungeon) dungeonVeinsBroken++;
  if (pendingPetDrop && pendingPetDrop.r === r && pendingPetDrop.c === c) {
    // Pet drop cell is mutually exclusive: no ore/gold/equip/scroll/relic/
    // monster/portal from this cell — the pet object stays here to pick up.
    const { pet, linkCount } = pendingPetDrop;
    pendingPetDrop = null;
    grid[r][c] = createLootTile("pet", { pet });
    spawnPetDropFx(r, c, pet);
    spawnBurst(r, c, "stairs", 1.5);
    const def = PET_TYPES[pet.type], rar = RARITIES[pet.rarity];
    spawnFloatText(r, c, `${def.icon} ${rar.name}寵物！`, "crit", 0, -16);
    setTicker(`🐾 連結×${linkCount}！${rar.name}・${def.name}寵物「${pet.name}」掉落在場上，點擊拾取（裝備後生效）`);
    return;
  }

  if (inDungeon && t.hasStairs && !dungeonStairsSpawned) {
    dungeonStairsSpawned = true; grid[r][c] = createPortalTile("stairs");
    spawnBurst(r, c, "stairs", 1.6); setTicker("🪜 挖出了通往下一層的金光樓梯！"); return;
  }
  if (inDungeon && t.hasKey && !dungeonKeySpawned) {
    dungeonKeySpawned = true; grid[r][c] = createLootTile("key", {});
    AudioEngine.playKeyPickup(); spawnBurst(r, c, "stairs", 1.6); spawnFloatText(r, c, "寶箱鑰匙！", "crit", 0, -12);
    setTicker("🔑 挖出了本層的「華麗寶箱鑰匙」！拾取後點擊寶箱開啟。"); return;
  }
  if (!inDungeon && !hasPortalOnGrid("enter") && Math.random() < DUNGEON_PORTAL_RATE) {
    const pTier = rollDungeonPortalTier(), pLv = FLOOR_THEMES[currentFloorIdx].monsterLv[0] + DUNGEON_TIERS[pTier].lvAdd;
    grid[r][c] = createPortalTile("enter", pTier, pLv);
    spawnBurst(r, c, "stairs", 1.45); setTicker(`🌀 挖出了「${DUNGEON_TIERS[pTier].name}・Lv.${pLv}」深淵裂隙副本入口！`); return;
  }
  const theme = FLOOR_THEMES[Math.max(0, Math.min(FLOOR_THEMES.length - 1, currentFloorIdx))];
  const mRate = inDungeon ? (dungeonFloor === 3 ? 0.09 : 0.16) : theme.monsterRate;
  if (!inDungeon && !hasWildMiniBossOnGrid() && Math.random() < WILD_MINIBOSS_SPAWN_RATE) {
    const mb = createMonsterTile(currentFloorIdx, null, null, true);
    if (!suppressBig2x2Spawn && Math.random() < 0.35 && trySpawn2x2Monster(r, c, mb)) {
      setTicker("💥 巨型 2×2 BOSS 撞破四格礦脈現身（強度+100%）！");
    } else {
      grid[r][c] = mb;
      spawnBurst(r, c, "merge-elite", 1.5); spawnFloatText(r, c, "BOSS現身！", "crit");
    }
    return;
  }
  if (Math.random() < mRate && countActiveEnemiesAll() < 12) {
    const mon = createMonsterTile(currentFloorIdx);
    if (mon.tier === "elite" && !suppressBig2x2Spawn && Math.random() < 0.28 && trySpawn2x2Monster(r, c, mon)) {
      setTicker("💥 巨型 2×2 菁英怪撞破四格礦脈現身（強度+100%）！");
    } else {
      grid[r][c] = mon;
      spawnBurst(r, c, "monster", 1.15);
    }
    return;
  }
  if (Math.random() < 0.06 && !hasGoblinThiefOnGrid()) {
    grid[r][c] = createGoblinThiefTile(currentFloorIdx);
    spawnBurst(r, c, "merge-elite", 1.35); spawnFloatText(r, c, "地精盜賊出現！", "crit");
    setTicker("💰 敲破礦脈驚動了「地精盜賊」！牠會遊走並偷走掉落物，快點擊擊殺！"); return;
  }
  if (Math.random() < VEIN_DYNAMITE_DROP_RATE) { grid[r][c] = createDynamiteTile(); spawnFloatText(r, c, "發現炸藥！", "bonus"); return; }

  const dt = inDungeon ? DUNGEON_TIERS[dungeonTier] : null;
  if (inDungeon && Math.random() < RELIC_DROP_RATE_BASE * (dt ? dt.relicMult : 1.0) * (1 + Math.max(0, effLink - 1) * 0.25)) {
    const rel = createAncientRelic(currentFloorIdx), lt = createLootTile("relic", { relic: rel });
    grid[r][c] = lt; spawnFloatText(r, c, "古代遺物！", "crit", 0, -10); queueHolyDropFx(lt, r, c); return;
  }
  const dropRate = Math.min(0.88, (1 - VEIN_NO_DROP_RATE_BASE) * ITEM_DROP_RATE_MULT + (t.isSpecial ? 0.12 : 0) + Math.max(0, effLink - 1) * 0.06);
  if (Math.random() >= dropRate) { grid[r][c] = createEmptyTile(); return; }
  const oreId = rollOreForFloor(currentFloorIdx, t.isSpecial, effLink);
  const baseQty = Math.max(1, Math.round((1 + (t.isSpecial ? 1 : 0) + (t.lv >= 3 && Math.random() < 0.45 ? 1 : 0)) * bonusQtyMult));
  const qty = effLink >= 2 ? Math.max(1, Math.floor(baseQty * 0.5)) : baseQty;
  grid[r][c] = createLootTile("ore", { oreId, qty });
  if (effLink >= 2) spawnFloatText(r, c, `連×${effLink} +${Math.round((bonusQtyMult - 1) * 100)}%量`, "bonus", 0, -14);
}

function hitVeinAt(r, c, dmgMult = 1.0, skipRage = false, skipRender = false) {
  const t = grid[r]?.[c]; if (!t || t.type !== "vein") return false;
  if (!Number.isFinite(t.hp) || t.hp <= 0) t.hp = 24;
  if (!Number.isFinite(t.maxHp) || t.maxHp <= 0) t.maxHp = Math.max(24, t.hp);
  const _atk = getHeroStats().atk;
  const dmg = Math.max(1, Math.round((Number.isFinite(_atk) && _atk > 0 ? _atk : 10) * dmgMult));
  const group = (!skipRage && t.isSpecial) ? getLinkedGroupAt(r, c) : null;
  if (group && group.length >= 2) {
    // Linked group shares one life pool. Baseline = highest current hp in
    // the group (maxHp synced separately to the highest cap), written back
    // to every cell, so the chain takes damage and breaks together and
    // residual hp can never get stuck.
    let groupHp = 0, groupMaxHp = 0;
    for (const [gr, gc] of group) {
      const gt = grid[gr]?.[gc];
      if (gt && gt.type === "vein") {
        groupHp = Math.max(groupHp, gt.hp || 0);
        groupMaxHp = Math.max(groupMaxHp, gt.maxHp || 0, gt.hp || 0);
      }
    }
    const nextHp = Math.max(0, groupHp - dmg);
    const bonusMult = 1 + (group.length - 1) * 0.22;
    let broke = false, firstBroken = null;
    for (const [gr, gc] of group) {
      const gt = grid[gr]?.[gc]; if (!gt || gt.type !== "vein") continue;
      gt.hp = nextHp; gt.maxHp = groupMaxHp;
      gt.lockedGroupSize = Math.max(gt.lockedGroupSize || 1, group.length);
      spawnFloatText(gr, gc, `-${dmg}`, "dmg");
    }
    if (nextHp <= 0) {
      if (group.length >= 4) {
        const droppedPet = rollPetDropPet(group.length);
        if (droppedPet) pendingPetDrop = { r: group[0][0], c: group[0][1], pet: droppedPet, linkCount: group.length };
      }
      for (const [gr, gc] of group) {
        const gt = grid[gr]?.[gc]; if (!gt || gt.type !== "vein") continue;
        gt.lockedGroupSize = group.length;
        breakTile(gr, gc, bonusMult, group.length, false, skipRage);
        broke = true; if (!firstBroken) firstBroken = [gr, gc];
      }
      cachedLinkedGroups = [];
      pendingPetDrop = null; // safety: never leak a reservation across hits
    }
    AudioEngine.playHit(t.lv >= 4 ? "crystal" : t.lv === 3 ? "metal" : "stone");
    if (!skipRage) addRage(3);
    if (!skipRender) renderMineGrid(!broke);
    if (broke) scheduleMergeCheck(480);
    return broke;
  }
  t.hp -= dmg;
  AudioEngine.playHit(t.lv >= 4 ? "crystal" : t.lv === 3 ? "metal" : "stone");
  spawnFloatText(r, c, `-${dmg}`, dmgMult > 1 ? "crit" : "dmg");
  if (!skipRage) addRage(2);
  if (t.hp <= 0) {
    const lk = t.lockedGroupSize || 1;
    breakTile(r, c, lk >= 2 ? 1 + (lk - 1) * 0.22 : 1.0, lk, false, skipRage);
    if (!skipRender) renderMineGrid(false);
    scheduleMergeCheck(480);
    return true;
  }
  if (!skipRender) renderMineGrid(true); return false;
}

function handleEnemyKilled(r, c, t) {
  const isBoss = !!t.isBossAnchor, isMini = !!t.isMiniBoss;
  const dt = inDungeon ? DUNGEON_TIERS[dungeonTier] : null;
  state.gold += t.gold; gainExp(t.exp);
  setTicker(`⚔️ 擊敗「${t.name}」 +${t.gold}金幣 +${t.exp}EXP`);
  if (isBoss) {
    const _bw = t.w || 2, _bh = t.h || 2;
    for (let rr = r; rr < r + _bh; rr++) for (let cc = c; cc < c + _bw; cc++) if (grid[rr]?.[cc]) grid[rr][cc] = createEmptyTile();
    restoreHiddenLeapCells(t);
    if (t.isWorldBoss) {
      if (!state.worldBossCleared) state.worldBossCleared = {};
      state.worldBossCleared[t.worldBossFloorIdx] = true;
      if (t.gateBossDepth) {
        gateKillDepth = t.gateBossDepth;
        const nextHundred = (t.worldBossFloorIdx + 1) * 100;
        showToast(`👑 已擊敗守門 BOSS「${t.name}」！推進至 ${nextHundred}m 開放傳送點！`);
        setTicker(`👑 守門 BOSS「${t.name}」已被擊敗！推升至 ${nextHundred}m 後開放該層傳送點；再次到達本層時牠會再次出現。`);
      } else {
        showToast(`👑 已擊敗 ${t.worldBossDepth}m 世界級 BOSS！解鎖下一階層！`);
        setTicker(`👑 世界級 BOSS「${t.name}」已被擊敗！現在可推進至下一個階層。`);
      }
    }
  }
  else grid[r][c] = createEmptyTile();
  if (isBoss) resetBossLeapState(t);
  if (t.gateBossDepth) clearGateBossEffects(t.id);
  const baseEq = isBoss ? 0.325 : 0;
  const eqRate = baseEq * ITEM_DROP_RATE_MULT * (dt ? dt.eqMult : 1.0);
  const srcKind = isBoss ? "boss" : isMini ? "miniboss" : t.tier === "elite" ? (inDungeon ? "elite_dungeon" : "elite") : t.tier === "rare" ? (inDungeon ? "rare_dungeon" : "rare") : (inDungeon ? "dungeon" : "normal");

  const isWorldBoss = !!t.isWorldBoss;
  const worldBossRelicMult = 1.35 + currentFloorIdx * 0.15;
  const rMult = isWorldBoss ? worldBossRelicMult : (dt ? dt.relicMult : 1.0);
  if (isBoss) {
    // 副本 BOSS 與階層世界 BOSS 皆必定掉落 2 件裝備與 3 樣道具（世界王額外提升遺物與高階礦石/金幣回饋）
    const bossSlots = [[r, c + 1], [r + 1, c], [r + 1, c + 1], [r, c], [r, c]];
    for (let i = 0; i < 2; i++) {
      const eq = rollEquipmentDrop("boss", currentFloorIdx);
      if (isWorldBoss && i === 1 && (eq.rarity === "common" || eq.rarity === "uncommon")) {
        const boostedRarity = currentFloorIdx >= 3 ? "legendary" : "epic";
        const boostedEq = createEquipmentItem(slotToType(eq.slot), Math.max(eq.level, state.level + 1), boostedRarity);
        eq.rarity = boostedEq.rarity;
        eq.name = boostedEq.name;
        eq.atk = boostedEq.atk;
        eq.def = boostedEq.def;
        eq.hp = boostedEq.hp;
        eq.aspd = boostedEq.aspd;
        eq.affixes = boostedEq.affixes;
      }
      const lt = createLootTile("equip", { equip: eq });
      const [br, bc] = bossSlots[i];
      const placed = placeLootOrFallbackToBag(br, bc, lt);
      if (eq.rarity === "ancient") {
        if (placed) queueHolyDropFx(lt, br, bc); else AudioEngine.playHolyDrop();
        setTicker(`✨ 聖光降臨！${isWorldBoss ? "世界級 BOSS" : "BOSS"} 掉落遠古裝備「${eq.name}」！`);
      }
    }
    const bossItems = [];
    const relicChance = Math.min(0.95, BOSS_RELIC_DROP_RATE * rMult * (isWorldBoss ? 1.45 : 1.0));
    if (Math.random() < relicChance) {
      bossItems.push(createLootTile("relic", { relic: createAncientRelic(currentFloorIdx) }));
    }
    if (isWorldBoss) {
      const bonusGold = Math.round((160 + currentFloorIdx * 120) * (0.9 + Math.random() * 0.3));
      state.gold += bonusGold;
      spawnFloatText(r, c, `世界王加碼 +${bonusGold}金`, "crit", 0, -24);
    }
    const pid = currentFloorIdx >= 3 ? "large" : currentFloorIdx >= 1 ? "med" : "small";
    while (bossItems.length < 3) {
      const roll = Math.random();
      if (roll < (isWorldBoss ? 0.65 : 0.45)) {
        const oreId = rollOreForFloor(currentFloorIdx, true, isWorldBoss ? 3 : 2);
        const qty = (isWorldBoss ? 4 : 2) + Math.floor(Math.random() * 3);
        bossItems.push(createLootTile("ore", { oreId, qty }));
      } else if (roll < 0.84) {
        bossItems.push(createLootTile("potion", { potionId: pid, qty: isWorldBoss ? 2 : 1 }));
      } else {
        bossItems.push(createLootTile("herb", { herbId: pid, qty: isWorldBoss ? 2 : 1 }));
      }
    }
    for (let i = 0; i < bossItems.length; i++) {
      const lt = bossItems[i];
      const [ir, ic] = bossSlots[2 + i] || [r, c];
      const placed = placeLootOrFallbackToBag(ir, ic, lt);
      if (lt.lootKind === "relic" && placed) queueHolyDropFx(lt, ir, ic);
    }
  } else {
    if (Math.random() < eqRate) {
      const eq = rollEquipmentDrop(srcKind, currentFloorIdx), lt = createLootTile("equip", { equip: eq });
      const placed = placeLootOrFallbackToBag(r, c, lt);
      if (eq.rarity === "ancient") { if (placed) queueHolyDropFx(lt, r, c); else AudioEngine.playHolyDrop(); setTicker(`✨ 聖光降臨！掉落遠古裝備「${eq.name}」！`); }
    } else {
      const hr = Math.random();
      if (hr < POTION_DROP_RATE) placeLootOrFallbackToBag(r, c, createLootTile("potion", { potionId: currentFloorIdx >= 3 ? "large" : currentFloorIdx >= 1 ? "med" : "small", qty: 1 }));
      else if (hr < POTION_DROP_RATE + HERB_DROP_RATE) placeLootOrFallbackToBag(r, c, createLootTile("herb", { herbId: currentFloorIdx >= 3 ? "large" : currentFloorIdx >= 1 ? "med" : "small", qty: 1 }));
    }
    if (isMini && Math.random() < WILD_MINIBOSS_RELIC_RATE) {
      const lt = createLootTile("relic", { relic: createAncientRelic(currentFloorIdx) });
      if (placeLootOrFallbackToBag(r, c, lt)) queueHolyDropFx(lt, r, c);
    }
    }
  if (inDungeon && isBoss && !t.isWorldBoss && !hasPortalOnGrid("exit")) {
    dungeonPortalSpawned = true;
    // Don't overwrite a restored hidden tile / boss loot at the anchor cell.
    let exitR = r, exitC = c;
    if (grid[exitR]?.[exitC]?.type !== "empty") {
      outer: for (let rr = 0; rr < ROWS; rr++) for (let cc = 0; cc < COLS; cc++) {
        if (grid[rr]?.[cc]?.type === "empty") { exitR = rr; exitC = cc; break outer; }
      }
    }
    grid[exitR][exitC] = createPortalTile("exit");
    spawnBurst(r, c, "portal-blue", 1.8); setTicker("🔵 BOSS 已擊敗！出現返回採礦區的藍色傳送門！");
  }
  if (autoTarget && autoTarget.id === t.id) autoTarget = null;
  saveState(); updateHUD(); syncCombatBgm();
}

function hitEnemyAt(r, c, dmgMult = 1.0, skipRage = false, skipRender = false, txtCls = null) {
  const resolved = resolveMonsterAt(r, c); if (!resolved) return false;
  r = resolved.row; c = resolved.col;
  const t = resolved.tile;
  const _stats = getHeroStats();
  const isCrit = Math.random() < (_stats.critRate || 0.14);
  const _heroAtk = getHeroStats().atk;
  let dmg = Math.max(1, Math.round((Number.isFinite(_heroAtk) && _heroAtk > 0 ? _heroAtk : 10) * dmgMult * (isCrit ? 1.65 : 1.0)));
  t.hp -= dmg;
  if (_stats.lifesteal > 0 && !isDead && state.hp > 0) {
    state.hp = Math.min(state.maxHp, state.hp + Math.max(1, Math.round(dmg * _stats.lifesteal)));
  }
  if (isCrit) AudioEngine.playCritSlash();
  else if (!skipRage) AudioEngine.playSlash(false);
  spawnSlashFx(r, c, dmgMult > 1 || isCrit, !!t.isBossAnchor); flashEnemyTile(t);
  spawnFloatText(r + ((t.h || 1) - 1), c + ((t.w || 1) - 1), (isCrit ? "暴擊" : "") + dmg, txtCls || (isCrit ? "crit" : "dmg"), cellSize * 0.30, cellSize * 0.32);
  if (!skipRage) addRage(4);
  if (t.hp <= 0) { handleEnemyKilled(r, c, t); return true; }
  if (!skipRender) renderMineGrid(true); return false;
}

function collectLootTile(t, r, c, silent = false) {
  if (t.lootKind === "key") {
    dungeonFloorHasKey = true; AudioEngine.playKeyPickup();
    if (!silent) { spawnFloatText(r, c, "獲得鑰匙！", "crit"); spawnBurst(r, c, "stairs", 1.4); }
    setTicker("🔑 已取得華麗寶箱鑰匙！點擊發光的寶箱開啟吧。");
    showToast("🔑 已取得本層寶箱鑰匙！點擊寶箱開啟");
    updateHUD(); return true;
  }
  if (t.lootKind === "herb") {
    const h = HERBS[t.herbId] || HERBS.small, prev = state.hp;
    state.hp = Math.min(state.maxHp, state.hp + h.heal);
    const actual = Math.round(state.hp - prev);
    if (!silent) { spawnFloatText(r, c, actual > 0 ? `+${actual} HP` : `${h.name}(已滿)`, "heal"); spawnBurst(r, c, "heal", 1.1); }
    AudioEngine.playHeal(); updateRageAndHpAuras(); updateHUD(); saveState(); return true;
  }
  if (t.lootKind === "ore") {
    if (!canAddToBag("ore", t.oreId)) { if (!silent) showBagFullCenterToast("礦物欄已滿"); return false; }
    state.ores[t.oreId] = (state.ores[t.oreId] || 0) + (t.qty || 1);
    if (!silent) { spawnFloatText(r, c, `+${t.qty || 1} ${ORES[t.oreId].name}`, "loot"); AudioEngine.playPickup(); }
    updateHUD(); saveState(); return true;
  }
  
  if (t.lootKind === "potion") {
    const reqQty = t.qty || 1;
    const remCap = Math.max(0, POTION_MAX_CARRY - getTotalBagPotions());
    if (remCap <= 0) { if (!silent) showToast(`🧪 藥水已達攜帶上限（${POTION_MAX_CARRY}/${POTION_MAX_CARRY} 瓶）！`); return false; }
    if (!canAddToBag("potion", t.potionId)) { if (!silent) showBagFullCenterToast("道具欄已滿"); return false; }
    const addQty = Math.min(reqQty, remCap);
    state.potions[t.potionId] = (state.potions[t.potionId] || 0) + addQty;
    if (!silent) { spawnFloatText(r, c, `+${addQty} ${POTIONS[t.potionId].name}`, "loot"); AudioEngine.playPickup(); }
    updateHUD(); saveState(); return true;
  }
  if (t.lootKind === "equip") {
    if (!canAddToBag("equip")) { if (!silent) showBagFullCenterToast("裝備欄已滿"); return false; }
    t.equip.isNew = true;
    state.bagEquip.push(t.equip); state.unreadBag = (state.unreadBag || 0) + 1;
    if (!silent) { spawnFloatText(r, c, `獲得 ${t.equip.name}`, t.equip.rarity === "ancient" ? "crit" : "bonus"); AudioEngine.playPickup(); }
    updateHUD(); saveState(); return true;
  }
  if (t.lootKind === "pet" && t.pet) {
    if (!addPetToBag(t.pet)) { if (!silent) showBagFullCenterToast("道具欄已滿"); return false; }
    const def = PET_TYPES[t.pet.type], rar = RARITIES[t.pet.rarity];
    state.unreadBag = (state.unreadBag || 0) + 1;
    if (!silent) {
      spawnFloatText(r, c, `${def.icon} 獲得${rar.name}寵物！`, "crit");
      spawnBurst(r, c, "stairs", 1.3);
      AudioEngine.playPickup();
    }
    setTicker(`🐾 已拾取${rar.name}・${def.name}寵物「${t.pet.name}」，放入道具欄（至人物欄寵物槽裝備後生效）`);
    showToast(`${def.icon} 獲得${rar.name}寵物「${t.pet.name}」，已放入道具欄`);
    updateHUD(); saveState(); return true;
  }
  if (t.lootKind === "relic") {
    if (!canAddToBag("relic")) { if (!silent) showBagFullCenterToast("遺物欄已滿"); return false; }
    state.relics.push(t.relic); state.unreadBag = (state.unreadBag || 0) + 1;
    if (!silent) { spawnFloatText(r, c, "古代遺物！", "crit"); AudioEngine.playPickup(); }
    updateHUD(); saveState(); return true;
  }
  return true;
}

function triggerDynamite(r, c) {
  const t = grid[r]?.[c]; if (!t || t.type !== "dynamite" || t.armed) return;
  t.armed = true; renderMineGrid(true); setTimeout(() => detonateDynamiteById(t.id), 520);
}
function detonateDynamiteById(id) {
  if (bossLeapLock) { setTimeout(() => detonateDynamiteById(id), 220); return; }
  let dr = -1, dc = -1;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r]?.[c]?.id === id) { dr = r; dc = c; break; }
  if (dr < 0 || !inGame || isDead) return;
  grid[dr][dc] = createEmptyTile(); AudioEngine.playExplosion(); spawnBurst(dr, dc, "merge-elite", 2.3);
  const hitIds = new Set();
  for (let rr = dr - 1; rr <= dr + 1; rr++) for (let cc = dc - 1; cc <= dc + 1; cc++) {
    if (rr < 0 || rr >= ROWS || cc < 0 || cc >= COLS) continue;
    const nt = grid[rr][cc]; if (!nt || nt.type === "empty") continue;
    if (nt.type === "vein") breakTile(rr, cc, 1.0, nt.lockedGroupSize || 1, true);
    else if (nt.type === "dynamite" && !nt.armed) triggerDynamite(rr, cc);
    else if (nt.type === "monster") {
      const resolved = resolveMonsterAt(rr, cc);
      if (!resolved || hitIds.has(resolved.tile.id)) continue;
      const mr = resolved.row, mc = resolved.col, mt = resolved.tile;
      hitIds.add(mt.id);
      const dmg = Math.max(1, Math.round(mt.maxHp * 0.5)); mt.hp -= dmg;
      spawnFloatText(mr, mc, `爆破 -${dmg}`, "crit"); flashEnemyTile(mt);
      if (mt.hp <= 0) handleEnemyKilled(mr, mc, mt);
    }
  }
  applyColumnGravity();
}

function castCycloneAt(r, c) {
  if (isWebSealed("cyclone")) { showToast("🕸️ 旋風斬被蛛網封住了！"); return false; }
  if (playerSilenceMs > 0) { showToast(`🚫 技能封鎖中（剩 ${(playerSilenceMs/1000).toFixed(1)}s）`); return false; }
  if (!hasSkill('cyclone')) return false;
  const curRage = getNormalizedRage();
  if (curRage < CYCLONE_RAGE_COST) { showToast(`怒氣不足（旋風斬需 ${CYCLONE_RAGE_COST}）`); return false; }
  state.rage = normalizeRage(curRage - CYCLONE_RAGE_COST);
  updateRageAndHpAuras(); updateHUD(); AudioEngine.playCyclone(); spawnCycloneFx(r, c);
  setTicker(`🌀 釋放「旋風斬」(1.5×) 橫掃 3×3！剩餘怒氣 ${state.rage}`);
  const hitMonsterIds = new Set();
  for (let rr = r - 1; rr <= r + 1; rr++) for (let cc = c - 1; cc <= c + 1; cc++) {
    if (rr < 0 || rr >= ROWS || cc < 0 || cc >= COLS) continue;
    const t = grid[rr]?.[cc]; if (!t || t.type === "empty") continue;
    if (t.type === "vein") hitVeinAt(rr, cc, 1.5, true, true);
    else if (t.type === "monster") {
      const resolved = resolveMonsterAt(rr, cc);
      if (!resolved || hitMonsterIds.has(resolved.tile.id)) continue;
      hitMonsterIds.add(resolved.tile.id); hitEnemyAt(resolved.row, resolved.col, 1.5, true, true);
    }
  }
  applyColumnGravity(); saveState(); return true;
}

function castIchimonjiAtRow(row) {
  if (isWebSealed("ichimonji")) { showToast("🕸️ 一文字斬被蛛網封住了！"); return false; }
  if (playerSilenceMs > 0) { showToast(`🚫 技能封鎖中（剩 ${(playerSilenceMs/1000).toFixed(1)}s）`); return false; }
  if (!hasSkill('ichimonji')) return false;
  const curRage = getNormalizedRage();
  if (curRage < ICHIMONJI_RAGE_COST) { showToast(`怒氣不足（一文字斬需 ${ICHIMONJI_RAGE_COST}）`); return false; }
  state.rage = normalizeRage(curRage - ICHIMONJI_RAGE_COST);
  updateRageAndHpAuras(); updateHUD(); AudioEngine.playIchimonji(); spawnIchimonjiFx(row);
  setTicker(`⚡ 釋放「一文字斬」(2.0×) 貫穿第 ${row + 1} 排！剩餘怒氣 ${state.rage}`);
  const hitMonsterIds = new Set();
  for (let c = 0; c < COLS; c++) {
    const t = grid[row]?.[c]; if (!t || t.type === "empty") continue;
    if (t.type === "vein") hitVeinAt(row, c, 2.0, true, true);
    else if (t.type === "monster") {
      const resolved = resolveMonsterAt(row, c);
      if (!resolved || hitMonsterIds.has(resolved.tile.id)) continue;
      hitMonsterIds.add(resolved.tile.id); hitEnemyAt(resolved.row, resolved.col, 2.0, true, true, "ichi");
    }
  }
  applyColumnGravity(); saveState(); return true;
}

function isParryActive() { return parryEndAt > performance.now(); }

function clearParry() {
  parryEndAt = 0;
  const ov = document.getElementById("parry-shield-overlay"); if (ov) ov.classList.add("hidden");
  const mf = document.getElementById("mine-frame"); if (mf) mf.classList.remove("is-parrying");
}

function updateParryUI() {
  if (parryEndAt <= 0) return;
  const rem = parryEndAt - performance.now();
  if (rem <= 0) { clearParry(); return; }
  const fill = document.getElementById("parry-bar-fill");
  if (fill) fill.style.width = Math.max(0, Math.min(100, (rem / PARRY_DURATION_MS) * 100)) + "%";
  const txt = document.getElementById("parry-timer-text");
  if (txt) txt.textContent = `招架 ${(rem / 1000).toFixed(2)}s`;
}

function triggerParryBlockFx() {
  const s = document.getElementById("parry-shield-svg");
  if (s) { s.classList.remove("is-blocking"); void s.offsetWidth; s.classList.add("is-blocking"); }
  const ring = document.getElementById("parry-impact-ring");
  if (ring) { ring.classList.remove("pulse"); void ring.offsetWidth; ring.classList.add("pulse"); }
  AudioEngine.playParryBlock();
  triggerShake(false);
}

function castParry() {
  if (playerSilenceMs > 0) { showToast(`🚫 技能封鎖中（剩 ${(playerSilenceMs/1000).toFixed(1)}s）`); return false; }
  if (!hasSkill('parry')) return false;
  if (playerStunMs > 0) { showToast(`💫 暈眩中，無法施放招架！`); return false; }
  if (isParryActive()) return false;
  const curRage = getNormalizedRage();
  if (curRage < PARRY_RAGE_COST) { showToast(`怒氣不足（招架需 ${PARRY_RAGE_COST}）`); return false; }
  state.rage = normalizeRage(curRage - PARRY_RAGE_COST);
  parryEndAt = performance.now() + PARRY_DURATION_MS;
  const ov = document.getElementById("parry-shield-overlay"); if (ov) ov.classList.remove("hidden");
  const mf = document.getElementById("mine-frame"); if (mf) mf.classList.add("is-parrying");
  updateParryUI();
  if (potionCdEndAt > now) updateQuickPotionBtn(); updateRageAndHpAuras(); updateHUD();
  AudioEngine.playParryCast();
  setTicker("🛡️ 舉盾招架中（0.5s 減傷 70%＋被擊中回 10 怒氣）！");
  saveState();
  return true;
}

let playerBurnDmg = 0; // gate-boss burn tick damage; 0 = legacy %maxHp burn
let webSeal = null; // { target, label, until, timer }
function clearWebSeal() {
  if (webSeal && webSeal.timer) { clearInterval(webSeal.timer); clearTimeout(webSeal.timer); }
  webSeal = null;
  document.getElementById("web-seal-overlay")?.remove(); document.getElementById("web-root-countdown")?.remove();
  const qp = document.getElementById("quick-potion-btn");
  if (qp) qp.classList.remove("is-web-sealed");
}
function isWebSealed(target) {
  return !!(webSeal && webSeal.target === target && performance.now() < webSeal.until);
}
function applyWebSeal() {
  clearWebSeal();
  const host = document.getElementById("mine-container") || document.getElementById("mine-frame") || document.body;
  const ov = document.createElement("img");
  ov.id = "web-seal-overlay"; ov.className = "web-camera-overlay";
  ov.src = "https://i.ibb.co/W4r799zL/image.png";
  host.appendChild(ov);
  const label = document.createElement("div");
  label.id = "web-root-countdown"; label.className = "web-root-countdown";
  host.appendChild(label);
  setTimeout(() => {
    playerStunMs = Math.max(playerStunMs, 3000);
    const endAt = performance.now() + 3000;
    const tick = () => {
      const remain = Math.max(0, endAt - performance.now());
      label.textContent = "定身 " + (remain / 1000).toFixed(1) + "s";
      if (remain <= 0) { clearWebSeal(); setTicker("🕸️ 蛛網鬆脫，定身解除！"); }
    };
    tick();
    webSeal = { target: "root", label: "定身", until: endAt, timer: setInterval(tick, 100) };
    setTicker("🕸️ 蛛網封鎖！被定身 3 秒無法攻擊！");
  }, 450);
}
function gateCocoonsAlive(bossId) {
  let n = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const t = grid[r]?.[c];
    if (t && t.type === "cocoon" && t.bossId === bossId) n++;
  }
  return n;
}
function clearGateBossEffects(bossId) {
  clearWebSeal();
  playerBurnMs = 0; playerBurnTick = 0; playerBurnDmg = 0;
  updateDebuffOverlays();
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const t = grid[r]?.[c];
    if (t && t.type === "cocoon" && (!bossId || t.bossId === bossId)) grid[r][c] = createEmptyTile();
  }
}
function spawnGateCocoons(boss) {
  const spots = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const t = grid[r]?.[c];
    if (t && (t.type === "empty" || t.type === "vein") && !t.hasStairs && !t.hasKey) spots.push([r, c]);
  }
  spots.sort(() => Math.random() - 0.5);
  let placed = 0;
  for (const [r, c] of spots) {
    if (placed >= 5) break;
    const cocoon = { type: "cocoon", id: nextUid(), bossId: boss.id, bossRef: boss };
    grid[r][c] = cocoon;
    cocoon.hatchTimer = setTimeout(() => hatchCocoon(r, c), 3000);
    placed++;
  }
  if (placed) setTicker(`🕸️ 召喚蜘蛛繭！場上生成 ${placed} 顆繭，3 秒後孵化！`);
  renderMineGrid(true);
  return placed;
}
function hatchCocoon(r, c) {
  const t = grid[r]?.[c];
  if (!t || t.type !== "cocoon" || t.hatching) return;
  t.hatching = true; renderMineGrid(true);
  setTimeout(() => {
    const cur = grid[r]?.[c];
    if (!cur || cur.type !== "cocoon") return;
    let spiders = 0;
    for (let rr = 0; rr < ROWS; rr++) for (let cc = 0; cc < COLS; cc++) { const x = grid[rr]?.[cc]; if (x && x.isSpider) spiders++; }
    if (spiders >= 6) { grid[r][c] = createEmptyTile(); renderMineGrid(true); return; }
    const boss = t.bossRef || {};
    const hp = Math.max(30, Math.round((boss.maxHp || 200) * 0.14));
    grid[r][c] = { type: "monster", id: nextUid(), monsterId: "spiderling", name: "小蜘蛛", isSpider: true,
      img: "https://i.ibb.co/sdJ8nwJX/image.png", hp, maxHp: hp,
      atk: Math.max(1, Math.round((boss.atk || 10) * 0.42)), atkCd: 2.4, atkTimer: 2.4, atkCount: 0,
      exp: 5, gold: 5, tier: "normal", w: 1, h: 1, lv: 13, level: 13 };
    renderMineGrid(true);
  }, 500);
}
function breakCocoonAt(r, c) {
  const t = grid[r]?.[c];
  if (!t || t.type !== "cocoon" || t.hatching) return;
  if (t.hatchTimer) clearTimeout(t.hatchTimer);
  t.hatching = true; renderMineGrid(true);
  AudioEngine.playBreak("stone");
  setTimeout(() => {
    const cur = grid[r]?.[c];
    if (cur && cur.type === "cocoon") { grid[r][c] = createEmptyTile(); renderMineGrid(true); applyColumnGravity(); }
  }, 500);
  setTicker("🕸️ 點破一顆蜘蛛繭！");
}
function pulseMonsterAttack(r, c, m) {
  try {
    const cell = document.querySelector(`.tile[data-r="${r}"][data-c="${c}"]`);
    const bossEl = m && m.isBossAnchor ? document.getElementById("boss-dom-" + m.id) : null;
    const target = bossEl ? (bossEl.querySelector(".gate-boss-img") || bossEl.querySelector(".gate-boss-art") || bossEl) : ((m && document.getElementById("mon-wrap-" + m.id)) || cell);
    if (!target) return;
    target.classList.remove("monster-atk-pulse");
    void target.offsetWidth;
    target.classList.add("monster-atk-pulse");
    setTimeout(() => target.classList.remove("monster-atk-pulse"), 280);
  } catch (_) {}
}
function executeMiniBossSkill(row, col, m, stats) {
  m.miniSkillCount = (m.miniSkillCount || 0) + 1;
  if (m.miniSkillCount % 2 === 1) {
    // Shockwave: telegraphed ring burst, no stun on parry.
    const res = applyIncomingDamage(m.atk * 1.35 - stats.def, 10, row, col, m, "震波衝擊", true);
    spawnBurst(row, col, "merge-elite", 2.0);
    setTicker(res.parried ? `🛡️ 招架「${m.name}」震波衝擊！減傷 70%（受 ${res.finalDmg} 傷）＋10 怒氣` : `💢 ${m.name}「震波衝擊」造成 ${res.finalDmg} 點傷害！`);
  } else {
    // Ember brand: ground flames + burn/slow, cleansable.
    for (let dc = 0; dc < (m.w || 2); dc++) spawnGroundFlame(row + (m.h || 2) - 1, col + dc);
    const res = applyIncomingDamage(m.atk * 1.1 - stats.def, 8, row, col, m, "餘燼烙印", true);
    if (!res.parried) {
      playerBurnMs = Math.max(playerBurnMs, 3000);
      playerSlowMs = Math.max(playerSlowMs, 2500);
      updateDebuffOverlays();
    }
    setTicker(res.parried ? `🛡️ 招架「${m.name}」餘燼烙印！免除燃燒與緩速（受 ${res.finalDmg} 傷）` : `🔥 ${m.name}「餘燼烙印」留下餘燼，你陷入燃燒與緩速！`);
  }
  renderBossOverlay();
  return true;
}
window.playerDefDownStacks = 0; window.playerDefDownUntil = 0;
let scarletBleedTimer = null;
function applyScarletMark(m) {
  document.querySelectorAll(".scarlet-vignette").forEach(el => el.remove());
  const vg = document.createElement("div"); vg.className = "scarlet-vignette";
  document.body.appendChild(vg); setTimeout(() => vg.remove(), 2400);
  const host = document.getElementById("mine-container") || document.getElementById("mine-frame");
  if (host) {
    const mark = document.createElement("img");
    mark.className = "scarlet-mark-img"; mark.src = "https://i.ibb.co/zVXVTJXw/image.png";
    host.appendChild(mark); setTimeout(() => mark.remove(), 2600);
  }
  window.playerDefDownStacks = Math.min(2, (window.playerDefDownStacks || 0) + 1);
  window.playerDefDownUntil = Date.now() + 6000;
  clearInterval(scarletBleedTimer);
  let ticks = 4;
  const dps = Math.max(1, Math.round(m.atk * 0.25));
  scarletBleedTimer = setInterval(() => {
    if (!inGame || isDead || ticks-- <= 0) { clearInterval(scarletBleedTimer); scarletBleedTimer = null; return; }
    state.hp = Math.max(0, state.hp - dps); updateHUD();
    triggerDotTickFx("bleed", dps); setTicker(`🩸 流血${dps}`);
    if (state.hp <= 0) triggerPlayerDeath();
  }, 1000);
}
function clearScarletMark() {
  clearInterval(scarletBleedTimer); scarletBleedTimer = null;
  window.playerDefDownStacks = 0; window.playerDefDownUntil = 0;
  document.querySelectorAll(".talisman-particle,.talisman-big,.scarlet-vignette,.scarlet-mark-img").forEach(el => el.remove());
}
function spawnTalismanBurst(row, col, m, stats) {
  const host = document.getElementById("boss-dom-" + m.id);
  const layer = document.getElementById("mine-container") || document.getElementById("mine-frame") || document.body;
  const SRC = "https://i.ibb.co/HL524x1c/Gemini-Generated-Image-27.png";
  AudioEngine.playBossCharge();
  for (let i = 0; i < 3; i++) {
    const el = document.createElement("img");
    el.className = "talisman-particle"; el.src = SRC;
    el.style.left = "46%"; el.style.top = "42%";
    el.style.setProperty("--tmid", (i - 1) * 90 + "px");
    el.style.setProperty("--tdx", (i - 1) * 60 + "px");
    el.style.setProperty("--trot", (Math.atan2(16 - (-30), (i - 1) * 60 - (i - 1) * 90) - Math.PI / 2) * 180 / Math.PI + "deg");
    el.style.animationDuration = (280 + i * 40) + "ms"; el.style.animationDelay = (i * 60) + "ms";
    layer.appendChild(el);
    const _ang = (Math.atan2(46, (i - 1) * -30) - Math.PI / 2) * 180 / Math.PI;
    el.animate([
      { transform: `translate(0,0) rotate(${_ang}deg) scale(1.0)`, opacity: 0 },
      { opacity: 1, offset: 0.25 },
      { transform: `translate(${(i-1)*90}px,-30px) rotate(${_ang}deg) scale(1.5)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${(i-1)*60}px,16px) rotate(${_ang}deg) scale(2.0)`, opacity: 0 }
    ], { duration: 280 + i * 40, delay: i * 60, easing: "ease-out", fill: "forwards" });
    setTimeout(() => el.remove(), 500 + i * 60);
    for (let g = 1; g <= 3; g++) {
      const ghost = document.createElement("img");
      ghost.className = "talisman-ghost"; ghost.src = SRC;
      ghost.style.left = "46%"; ghost.style.top = "42%";
      ghost.style.setProperty("--tmid", (i - 1) * 90 + "px");
      ghost.style.setProperty("--tdx", (i - 1) * 60 + "px");
      ghost.style.setProperty("--trot", (Math.atan2(46, (i - 1) * -30) - Math.PI / 2) * 180 / Math.PI + "deg");
      ghost.style.animationDuration = (280 + i * 40) + "ms";
      ghost.style.animationDelay = (i * 60 + g * 45) + "ms";
      layer.appendChild(ghost);
      ghost.animate([
        { transform: `translate(0,0) rotate(${_ang}deg) scale(1.0)`, opacity: 0.35 },
        { transform: `translate(${(i-1)*60}px,16px) rotate(${_ang}deg) scale(2.0)`, opacity: 0 }
      ], { duration: 280 + i * 40, delay: i * 60 + g * 45, easing: "ease-out", fill: "forwards" });
      setTimeout(() => ghost.remove(), 650 + i * 60);
    }
  }
  if (host) { host.classList.remove("boss-shake"); void host.offsetWidth; host.classList.add("boss-shake"); }
  const angles = [-18, 5, 21], spots = [[30, 32], [52, 48], [68, 30]];
  angles.forEach((ang, i) => {
    setTimeout(() => {
      const big = document.createElement("img");
      big.className = "talisman-big"; big.src = SRC;
      big.style.left = spots[i][0] + "%"; big.style.top = spots[i][1] + "%";
      big.style.setProperty("--bang", ang + "deg");
      layer.appendChild(big);
      AudioEngine.playExplosion(); triggerShake(false);
      if (stats) {
        const res = applyIncomingDamage(m.atk * 1.7 / 3 - stats.def / 3, 4, row, col, m, "符咒衝擊", true);
        spawnFloatText(row, col, "-" + res.finalDmg, "boss-skill", (i - 1) * 30, -40 - i * 10);
      }
      setTimeout(() => { big.classList.add("talisman-fade"); setTimeout(() => big.remove(), 400); }, 900);
    }, 420 + i * 180);
  });
}
function executeGateBossSkill(row, col, m, stats) {
  const gate = GATE_BOSSES[m.gateBossDepth];
  if (!gate) return false;
  m.gateSkillCount = (m.gateSkillCount || 0) + 1;
  if (gate.skill === "slam") {
    const res = applyIncomingDamage(m.atk * 1.6 - stats.def, 12, row, col, m, "碎地重錘", true);
    spawnBurst(row + 1, col + 1, "merge-elite", 2.2);
    spawnFloatText(row, col, "碎地重錘！", "crit", 0, -30);
    AudioEngine.playExplosion();
    if (!res.parried) setTicker(`🪨 ${m.name}「碎地重錘」震碎礦渣，造成 ${res.finalDmg} 點傷害！`);
    return true;
  }
  if (gate.skill === "charge") {
    m.isCharging = true;
    if (autoTarget && autoTarget.id === m.id) autoTarget = null;
    setTimeout(() => { m.isCharging = false; }, 900);
    spawnChargeFlameFx(row, col, m);
    const bossDom = document.getElementById("boss-dom-" + m.id);
    if (bossDom) { bossDom.classList.add("gate190-charging"); setTimeout(() => bossDom.classList.remove("gate190-charging"), 900); }
    const dirs = [[-1,0],[1,0],[0,-1],[0,1]].filter(([dr,dc]) => {
      const nr = row + dr, nc = col + dc;
      return nr >= 0 && nr <= ROWS - m.h && nc >= 0 && nc <= COLS - m.w;
    });
    let destR = row, destC = col;
    if (dirs.length) {
      const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
      let steps = 1 + Math.floor(Math.random() * 3);
      while (steps > 0) {
        const nr = destR + dr, nc = destC + dc;
        if (nr < 0 || nr > ROWS - m.h || nc < 0 || nc > COLS - m.w) break;
        destR = nr; destC = nc; steps--;
      }
    } else {
      destR = Math.floor(Math.random() * (ROWS - m.h + 1));
      destC = Math.floor(Math.random() * (COLS - m.w + 1));
    }
    // break veins under destination footprint, flame the swept cells
    for (let rr = destR; rr < destR + m.h; rr++) for (let cc = destC; cc < destC + m.w; cc++) {
      const cell = grid[rr] && grid[rr][cc];
      if (cell && cell.type === "vein") breakTile(rr, cc, 1.0, 1, true, true);
      spawnGroundFlame(rr, cc, 3500);
    }
    // clear old footprint, place anchor + parts at destination
    for (let rr = row; rr < row + m.h; rr++) for (let cc = col; cc < col + m.w; cc++) {
      const cell = grid[rr] && grid[rr][cc];
      if (cell && (cell.isBossAnchor || cell.isBossPart) && cell.id === m.id) grid[rr][cc] = createEmptyTile();
    }
    for (let rr = destR; rr < destR + m.h; rr++) for (let cc = destC; cc < destC + m.w; cc++) {
      if (rr === destR && cc === destC) grid[rr][cc] = m;
      else grid[rr][cc] = { type: "monster", isBossPart: true, anchorRow: destR, anchorCol: destC, id: m.id };
    }
    renderMineGrid(true); renderBossOverlay();
    const res = applyIncomingDamage(m.atk * 1.5 - stats.def, 12, row, col, m, "火焰衝鋒", true);
    playerBurnMs = Math.max(playerBurnMs, 3500);
    playerBurnDmg = Math.max(1, Math.round(m.atk * 0.30));
    playerBurnTick = 0;
    updateDebuffOverlays();
    AudioEngine.playFlameCharge();
    setTicker(`🔥 ${m.name}「火焰衝鋒」命中！餘燼灼燒 3.5 秒（每秒 ${playerBurnDmg} 傷）！`);
    return true;
  }
  if (gate.skill === "curse") {
    const p2 = m.gatePhase === 2;
    if (p2 && m.gateSkillCount % 2 === 0 && Date.now() > (m.talismanCdUntil || 0)) {
      m.talismanCdUntil = Date.now() + 9000;
      spawnTalismanBurst(row, col, m, stats);
      setTicker(`🧧 ${m.name}「符咒衝擊」三張符咒依序貼屏！`);
      return true;
    }
    const res = applyIncomingDamage(m.atk * 1.4 - stats.def, 12, row, col, m, "猩紅印記", true);
    if (!res.parried) {
      applyScarletMark(m);
      setTicker(`🩸 ${m.name}「猩紅印記」命中！流血 4 秒＋降防（${window.playerDefDownStacks} 層）！`);
    }
    return true;
  }
  // 290 web: alternate web seal / cocoon shield
  if (m.gateSkillCount % 2 === 1) {
    applyWebSeal();
    AudioEngine.playBossCharge();
  } else {
    spawnGateCocoons(m);
    AudioEngine.playBossCharge();
  }
  return true;
}
function applyIncomingDamage(rawDmg, baseRageGain, r, c, m, label = "受傷", isSkill = false, skipVisual = false) {
  const parried = isParryActive();
  const supportPet = getEquippedPet();
  const shieldMult = (supportPet && supportPet.type === "support") ? 0.80 : 1.0;
  const defDownMult = (window.playerDefDownStacks > 0 && Date.now() < window.playerDefDownUntil) ? 1 + 0.2 * window.playerDefDownStacks : 1.0;
  const _drMult = 1 - (getHeroStats().dmgReduce || 0);
  let finalDmg = parried
    ? Math.max(1, Math.round(Math.max(1, rawDmg) * shieldMult * defDownMult * _drMult * (1 - PARRY_REDUCTION)))
    : Math.max(1, Math.round(Math.max(1, rawDmg) * shieldMult * defDownMult * _drMult));
  if (m && (m.isWorldBoss || m.gateBossDepth)) {
    const floorDmg = Math.max(1, Math.round(m.atk * 0.25 * shieldMult * defDownMult * (parried ? (1 - PARRY_REDUCTION) : 1)));
    finalDmg = Math.max(finalDmg, floorDmg);
  }
  state.hp = Math.max(0, state.hp - finalDmg);
  const _gs = document.getElementById("game-screen");
  if (_gs) { _gs.classList.remove("screen-shake"); void _gs.offsetWidth; _gs.classList.add("screen-shake"); setTimeout(() => _gs.classList.remove("screen-shake"), 220); }
  if (parried) {
    const reflectDmg = Math.max(1, Math.round(Math.max(1, rawDmg) * 0.50));
    addRage(PARRY_REFUND_RAGE);
    triggerParryBlockFx();
    if (m && m.hp > 0) {
      m.hp = Math.max(0, m.hp - reflectDmg);
      flashEnemyTile(m);
      spawnFloatText(r + (m.isBossAnchor ? 0.5 : 0), c + (m.isBossAnchor ? 0.5 : 0), `反彈 -${reflectDmg}`, "crit", 0, -48);
      if (m.hp <= 0) {
        setTimeout(() => {
          if (!inGame || isDead) return;
          for (let rr = 0; rr < ROWS; rr++) for (let cc = 0; cc < COLS; cc++) {
            const cell = grid[rr]?.[cc];
            if (cell && cell.id === m.id && !cell.isBossPart) { handleEnemyKilled(rr, cc, m); applyColumnGravity(); return; }
          }
        }, 60);
      }
    }
    if (!skipVisual) triggerMonsterAttackVisual(r, c, m, finalDmg, `格擋·${label}`);
    spawnFloatText(r + (m.isBossAnchor ? 0.5 : 0), c + (m.isBossAnchor ? 0.5 : 0), `招架 +${PARRY_REFUND_RAGE}怒`, "parry", 0, -28);
    setTicker(`🛡️ 完美招架「${m.name}」！減傷 70%（受 ${finalDmg} 傷）、反彈 ${reflectDmg} 傷＋${PARRY_REFUND_RAGE} 怒氣`);
  } else {
    addRage(baseRageGain + (getHeroStats().rageOnHit || 0));
    if (!skipVisual) triggerMonsterAttackVisual(r, c, m, finalDmg, label);
    if (isSkill && m && (m.isBossAnchor || m.isMiniBoss)) spawnFloatText(r, c, `-${finalDmg}`, "boss-skill", cellSize * 0.15, -cellSize * 0.72);
    setTicker(`${isSkill ? "⚡" : "💥"} ${m.name} 攻擊造成 ${finalDmg} 點傷害！`);
  }
  return { finalDmg, parried };
}

/* =====================================================================
 *  14. MAIN TICK LOOP
 * ===================================================================== */
function startMainLoop() { if (!mainLoopTimer) { lastTickMs = performance.now(); mainLoopTimer = setInterval(gameTick, 33); } }
function stopMainLoop() { if (mainLoopTimer) { clearInterval(mainLoopTimer); mainLoopTimer = null; } }


function hasGoblinThiefOnGrid() {
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r]?.[c]?.isThief) return true;
  return false;
}
function createGoblinThiefTile(floorIdx) {
  const mLv = rollMonsterLevel(floorIdx);
  const maxHp = Math.max(40, Math.round((48 + mLv * 14) * MONSTER_STRENGTH_MULT));
  return {
    type: "monster", id: nextUid(), monsterId: "thief", name: "地精盜賊", lv: mLv,
    tier: "rare", isMiniBoss: false, isBoss: false, isThief: true,
    hp: maxHp, maxHp, atk: Math.max(1, Math.round(4 + mLv * 1.2)),
    atkCd: 3.2, atkTimer: 3.2, moveTimer: 1.15,
    exp: Math.round(40 + mLv * 10), gold: Math.round(60 + mLv * 18),
    merging: false, hasFlameCharge: false, atkCount: 0, stolenCount: 0,
  };
}
function spawnThiefTrailFx(path) {
  const fx = document.getElementById("fx-layer");
  if (!fx || !path || path.length < 2) return;
  const w = cellSize * COLS + cellGap * (COLS - 1);
  const h = cellSize * ROWS + cellGap * (ROWS - 1);
  const pts = path.map(([pr, pc]) => {
    const rc = getCellRect(pr, pc);
    return [rc.x + rc.w / 2, rc.y + rc.h / 2];
  });
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("class", "thief-trail-line");
  const pl = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
  pl.setAttribute("points", pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "));
  pl.setAttribute("fill", "none");
  pl.setAttribute("stroke", "#fde047");
  pl.setAttribute("stroke-width", "5");
  pl.setAttribute("stroke-dasharray", "8 6");
  pl.setAttribute("stroke-linecap", "round");
  pl.setAttribute("stroke-linejoin", "round");
  svg.appendChild(pl);
  fx.appendChild(svg);
  setTimeout(() => svg.remove(), 880);

  pts.forEach(([px, py], i) => {
    const dot = document.createElement("div");
    dot.className = "thief-trail-dot";
    const sz = i === pts.length - 1 ? 18 : 12;
    dot.style.cssText = `left:${px}px;top:${py}px;width:${sz}px;height:${sz}px;animation-delay:${i * 55}ms;`;
    fx.appendChild(dot);
    setTimeout(() => dot.remove(), 950 + i * 55);
    if (i < pts.length - 1) {
      const ghost = document.createElement("div");
      ghost.className = "thief-afterimage";
      ghost.style.cssText = `left:${px - cellSize / 2}px;top:${py - cellSize / 2}px;width:${cellSize}px;height:${cellSize}px;animation-delay:${i * 45}ms;`;
      ghost.innerHTML = renderMonsterSVG("thief", "rare", false);
      fx.appendChild(ghost);
      setTimeout(() => ghost.remove(), 620 + i * 45);
    }
  });
}

function spawnThiefStealFx(r, c, label) {
  const fx = document.getElementById("fx-layer");
  if (!fx) return;
  const rc = getCellRect(r, c);
  const cx = rc.x + rc.w / 2, cy = rc.y + rc.h / 2;
  const ring = document.createElement("div");
  ring.className = "thief-steal-ring";
  ring.style.cssText = `left:${cx}px;top:${cy}px;width:${cellSize}px;height:${cellSize}px;`;
  fx.appendChild(ring);
  setTimeout(() => ring.remove(), 750);

  const colors = ["#fde047", "#fb923c", "#ef4444", "#ffffff"];
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
    const dist = 28 + Math.random() * 44;
    const sp = document.createElement("div");
    sp.className = "fx-chip";
    sp.style.cssText = `left:${cx}px;top:${cy}px;width:5px;height:5px;border-radius:50%;background:${colors[i % colors.length]};box-shadow:0 0 8px ${colors[i % colors.length]};`;
    sp.style.setProperty("--dx", (Math.cos(ang) * dist).toFixed(1) + "px");
    sp.style.setProperty("--dy", (Math.sin(ang) * dist).toFixed(1) + "px");
    fx.appendChild(sp);
    setTimeout(() => sp.remove(), 580);
  }

  const el = document.createElement("div");
  el.className = "float-txt steal";
  el.textContent = label;
  el.style.left = Math.max(46, Math.min(cellSize * COLS + cellGap * (COLS - 1) - 46, cx)) + "px";
  el.style.top = Math.max(18, rc.y + rc.h * 0.35) + "px";
  fx.appendChild(el);
  setTimeout(() => el.remove(), 2500);
}

function getThiefLootLabel(nt) {
  if (!nt || nt.type !== "loot") return "道具";
  if (nt.lootKind === "ore") return ORES[nt.oreId]?.name || "礦石";
  if (nt.lootKind === "potion") return POTIONS[nt.potionId]?.name || "藥水";
  if (nt.lootKind === "herb") return HERBS[nt.herbId]?.name || "藥草";
  if (nt.lootKind === "equip") return nt.equip?.name || "裝備";
  return "道具";
}

function findThiefPath(sr, sc, maxSteps = 4) {
  const dirs = [[-1,0],[1,0],[0,-1],[0,1]];
  const key = (r, c) => r + "_" + c;
  const visited = new Set([key(sr, sc)]);
  const queue = [{ r: sr, c: sc, path: [[sr, sc]] }];
  let bestLoot = null;
  const allReachable = [];

  while (queue.length) {
    const cur = queue.shift();
    const depth = cur.path.length - 1;
    if (depth >= 1) {
      allReachable.push(cur);
      const t = grid[cur.r]?.[cur.c];
      if (t && t.type === "loot" && t.lootKind !== "key" && t.lootKind !== "relic") {
        if (!bestLoot || depth < bestLoot.path.length - 1) {
          bestLoot = cur;
        }
      }
    }
    if (depth >= maxSteps) continue;
    // Shuffle dirs slightly for natural movement
    const sDirs = dirs.slice().sort(() => Math.random() - 0.5);
    for (const [dr, dc] of sDirs) {
      const nr = cur.r + dr, nc = cur.c + dc;
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      const k = key(nr, nc);
      if (visited.has(k)) continue;
      const nt = grid[nr]?.[nc];
      const passable = !nt || nt.type === "empty" || (nt.type === "loot" && nt.lootKind !== "key" && nt.lootKind !== "relic");
      if (!passable) continue;
      visited.add(k);
      queue.push({ r: nr, c: nc, path: cur.path.concat([[nr, nc]]) });
    }
  }

  // Always prefer random wandering so the thief is unpredictable
  if (!allReachable.length) return null;
  // Prefer moving further (up to 4 tiles) when wandering
  const farthest = allReachable.filter(x => x.path.length - 1 >= Math.min(2, maxSteps));
  const pool = farthest.length ? farthest : allReachable;
  return pool[Math.floor(Math.random() * pool.length)].path;
}

function stepGoblinThief(r, c, m, dt) {
  m.moveTimer = (m.moveTimer ?? 1.25) - dt;
  if (m.moveTimer > 0) return false;
  m.moveTimer = 2.1 + Math.random() * 0.5;

  const path = findThiefPath(r, c, 4);
  if (!path || path.length < 2) return false;

  const [tr, tc] = path[path.length - 1];
  const destTile = grid[tr]?.[tc];
  const stole = !!(destTile && destTile.type === "loot" && destTile.lootKind !== "key" && destTile.lootKind !== "relic");
  const stolenName = stole ? getThiefLootLabel(destTile) : "";

  grid[r][c] = createEmptyTile();
  grid[tr][tc] = m;

  if (autoTarget && autoTarget.id === m.id) {
    autoTarget = null;
    setTicker("💨 地精盜賊移動了！已解除自動攻擊，請重新點擊目標。");
  }

  renderMineGrid(true);
  spawnThiefTrailFx(path);

  if (stole) {
    m.stolenCount = (m.stolenCount || 0) + 1;
    AudioEngine.playSnatch();
    spawnThiefStealFx(tr, tc, `偷走「${stolenName}」!`);
    setTicker(`💨 地精盜賊沿軌跡偷走了「${stolenName}」！（已偷 ${m.stolenCount} 件）`);
  }
  return true;
}


function triggerDotTickFx(kind, dmg) {
  const mf = document.getElementById("mine-frame");
  if (mf) {
    const cls = kind === "poison" ? "dot-poison-flash" : "dot-burn-flash";
    mf.classList.remove("dot-burn-flash", "dot-poison-flash");
    void mf.offsetWidth;
    mf.classList.add(cls);
    setTimeout(() => mf.classList.remove(cls), 260);
  }
  const fx = document.getElementById("fx-layer");
  if (fx) {
    const el = document.createElement("div");
    el.className = "dot-big-num " + kind;
    el.textContent = (kind === "poison" ? "中毒" : kind === "bleed" ? "流血" : "燃燒") + dmg;
    fx.appendChild(el);
    setTimeout(() => el.remove(), 800);
  }
  AudioEngine.playHurt();
}


/* =====================================================================
 *  TEST COMPANION PET (patrols empty cells, picks up ORE loot only)
 *  - Whitelist is strict: lootKind === "ore" is the only pickup.
 *    Equipment / potions / scrolls / relics / herbs / keys / recipes
 *    are never touched and never stepped on.
 *  - Movement is BFS over empty cells (+ the target ore cell), so veins,
 *    monsters (incl. 2x2 / 3x3 boss footprints), chests and portals are
 *    always avoided. Gravity / leap / charge / merge locks make it wait.
 *  - Pickup reuses collectLootTile + canAddToBag("ore", id): same-stack
 *    counts as one slot, full mineral tab leaves the ore on the ground.
 * ===================================================================== */
const petState = {
  r: -1, c: -1, path: [], face: 1, nextStepAt: 0, waitUntil: 0, fullToastAt: 0,
  mode: "patrol",            // "patrol" | "collect" | "cast"
  castKind: null, castUntil: 0,
  nextHealAt: 0, nextCleanseAt: 0, nextAttackAt: 0, buffBarKey: "",
};
const PET_STEP_MS = 380;

function petTileAt(r, c) { return grid[r]?.[c] || null; }
function petIsOreLoot(t) { return !!t && t.type === "loot" && t.lootKind === "ore"; }
function petPassable(r, c) {
  const t = petTileAt(r, c);
  return !!t && (t.type === "empty" || petIsOreLoot(t));
}
function petBfs(sr, sc, isGoal) {
  // Returns { path, reachable } where path excludes the start cell.
  const key = (r, c) => r * COLS + c;
  const prev = new Map(), seen = new Set([key(sr, sc)]), queue = [{ r: sr, c: sc }];
  const reachable = [];
  while (queue.length) {
    const cur = queue.shift();
    if (!(cur.r === sr && cur.c === sc)) reachable.push(cur);
    if (isGoal && isGoal(cur.r, cur.c) && !(cur.r === sr && cur.c === sc)) {
      const path = [];
      let node = cur;
      while (node && !(node.r === sr && node.c === sc)) { path.unshift(node); node = prev.get(key(node.r, node.c)); }
      return { path, reachable };
    }
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (let i = dirs.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [dirs[i], dirs[j]] = [dirs[j], dirs[i]]; }
    for (const [dr, dc] of dirs) {
      const nr = cur.r + dr, nc = cur.c + dc;
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      if (seen.has(key(nr, nc)) || !petPassable(nr, nc)) continue;
      seen.add(key(nr, nc)); prev.set(key(nr, nc), cur); queue.push({ r: nr, c: nc });
    }
  }
  return { path: null, reachable };
}
function petFindSpawnCell() {
  const empties = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++)
    if (petTileAt(r, c)?.type === "empty") empties.push({ r, c });
  if (!empties.length) return null;
  empties.sort((a, b) => b.r - a.r);
  const bottom = empties.filter(e => e.r === empties[0].r);
  return bottom[Math.floor(Math.random() * bottom.length)];
}
function ensurePetPosition() {
  const cur = petTileAt(petState.r, petState.c);
  if (cur && (cur.type === "empty" || petIsOreLoot(cur))) return true;
  // Cell was filled (gravity drop, boss landing, floor change): relocate
  // to the nearest empty cell instead of getting stuck inside a tile.
  let best = null, bestDist = Infinity;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (petTileAt(r, c)?.type !== "empty") continue;
    const d = Math.abs(r - petState.r) + Math.abs(c - petState.c);
    if (d < bestDist) { bestDist = d; best = { r, c }; }
  }
  if (!best) best = petFindSpawnCell();
  if (!best) return false;
  petState.r = best.r; petState.c = best.c; petState.path = [];
  renderPetCompanion(true);
  return true;
}
function hidePetCompanion() {
  const el = document.getElementById("pet-companion");
  if (el) el.classList.add("is-hidden");
}
function renderPetCompanion(snap = false) {
  const layer = document.getElementById("pet-layer");
  if (!layer) return;
  let el = document.getElementById("pet-companion");
  if (!el) {
    el = document.createElement("div");
    el.id = "pet-companion";
    el.className = "pet-companion";
    layer.appendChild(el);
  }
  const pet = getEquippedPet();
  if (!pet || !inGame || petState.r < 0) { el.classList.add("is-hidden"); return; }
  const petKey = pet.type + "_" + pet.rarity;
  if (el.dataset.petKey !== petKey) {
    el.dataset.petKey = petKey;
    el.dataset.rarity = pet.rarity;
    el.innerHTML = `<span class="pet-flip"><span class="pet-body">${petIconHtml(pet.type, "pet-icon-img pet-field-img")}</span></span>`;
  }
  el.classList.remove("is-hidden");
  el.classList.toggle("is-casting", petState.mode === "cast");
  el.classList.toggle("no-transition", !!snap);
  const rc = getCellRect(petState.r, petState.c);
  el.style.width = cellSize + "px";
  el.style.height = cellSize + "px";
  el.style.transform = `translate(${rc.x}px, ${rc.y}px)`;
  const flip = el.querySelector ? el.querySelector(".pet-flip") : null;
  if (flip) flip.style.transform = `scaleX(${petState.face})`;
  if (snap && typeof requestAnimationFrame === "function")
    requestAnimationFrame(() => el.classList.remove("no-transition"));
}
function petTryPickupOre(now) {
  const t = petTileAt(petState.r, petState.c);
  if (!petIsOreLoot(t)) return false;
  if (!canAddToBag("ore", t.oreId)) {
    // Mineral tab full: leave the ore untouched, hint at most every 4s,
    // then patrol away and retry later.
    if (now - petState.fullToastAt > 4000) {
      petState.fullToastAt = now;
      showBagFullCenterToast("礦物欄已滿");
    }
    petState.path = [];
    petState.waitUntil = now + 3000;
    return true;
  }
  if (collectLootTile(t, petState.r, petState.c)) {
    grid[petState.r][petState.c] = createEmptyTile();
    petState.waitUntil = now + 260;
    applyColumnGravity();
    renderMineGrid(true);
  }
  return true;
}


let bagFullToastTimers = [];
let bagFullToastLastAt = 0;
function showBagFullCenterToast(label = "背包已滿") {
  const now = performance.now();
  let el = document.getElementById("bag-full-center-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "bag-full-center-toast";
    document.body.appendChild(el);
  }
  // Single instance: rapid repeats just reset the hold timer (anti-spam).
  bagFullToastTimers.forEach(clearTimeout);
  bagFullToastTimers = [];
  el.textContent = `📦 ${label}（${BAG_MAX_SLOTS}/${BAG_MAX_SLOTS}）`;
  el.classList.remove("is-fading");
  void el.offsetWidth;
  el.classList.add("is-visible");
  bagFullToastLastAt = now;
  bagFullToastTimers.push(setTimeout(() => {
    el.classList.add("is-fading");
    el.classList.remove("is-visible");
  }, 1050));
}
function updatePetBuffBar(force = false) {
  const bar = document.getElementById("pet-buff-bar");
  if (!bar) return;
  const pet = getEquippedPet();
  const key = pet ? pet.type + "_" + pet.rarity : "";
  if (!force && key === petState.buffBarKey) return;
  petState.buffBarKey = key;
  if (!pet) { bar.innerHTML = ""; bar.classList.add("is-empty"); return; }
  bar.classList.remove("is-empty");
  const def = PET_TYPES[pet.type], rar = RARITIES[pet.rarity];
  const fx = pet.type === "buff" ? "⚔️ 傷害 +20%"
    : pet.type === "support" ? "🛡️ 減少人物所受傷害 20%"
    : "💚 每秒回復 5%";
  bar.innerHTML = `<span class="pet-buff-pill" data-rarity="${pet.rarity}"><b style="color:${rar.color};">${pet.name}</b><span>${fx}</span><span class="pet-buff-dmg">寵傷 ${(petDamagePct(pet) * 100).toFixed(1)}%</span></span>`;
}
function petDropChance(linkCount) {
  // Stage 1: link-size drop chance. 4->0.4%, 5->1.0%, 6->2.5%, then a
  // smooth exponential climb to 40% at 40 links.
  let baseChance;
  if (linkCount < 4) baseChance = 0;
  else if (linkCount === 4) baseChance = 0.004;
  else if (linkCount === 5) baseChance = 0.010;
  else if (linkCount >= 40) baseChance = 0.40;
  else baseChance = 0.025 * Math.pow(0.40 / 0.025, (linkCount - 6) / 34);
  const chance = Math.min(1, baseChance * 2) * 0.5;
  return Math.max(0, Math.min(1, linkCount >= 5 ? chance * 1.5 : chance));
}
const PET_RARITY_BY_DEPTH = [
  // [minDepth, common, uncommon, rare, legendary, ancient]  (percent)
  [700, 12, 18, 22, 24, 24],
  [500, 18, 22, 24, 21, 15],
  [300, 26, 25, 24, 16, 9],
  [200, 38, 28, 22, 9, 3],
  [100, 50, 30, 20, 0, 0],
  [0,   63, 27, 10, 0, 0],
];
function rollPetRarityByDepth(depth) {
  // Stage 2: rarity by depth. depth < 200 hard-locks legendary/ancient out.
  const d = Math.max(0, Number(depth) || 0);
  const row = PET_RARITY_BY_DEPTH.find(r => d >= r[0]);
  const rarities = ["common", "uncommon", "rare", "legendary", "ancient"];
  let roll = Math.random() * 100;
  for (let i = 0; i < rarities.length; i++) {
    roll -= row[i + 1];
    if (roll < 0) return rarities[i];
  }
  return "common";
}
function currentPetDropDepth() {
  const floorDepth = FLOOR_THEMES[Math.max(0, Math.min(FLOOR_THEMES.length - 1, currentFloorIdx))]?.startDepth || 0;
  return Math.max(currentDepth || 0, floorDepth);
}

const animatedPetLootIds = new Set();
function petMagicCircleSVG(cls = "pet-magic-circle") {
  return `<svg class="${cls}" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="36" stroke-dasharray="5 4"/><polygon points="50,14 81,68 19,68"/><polygon points="50,86 19,32 81,32"/><circle cx="50" cy="50" r="7"/></svg>`;
}
function spawnPetDropFx(r, c, pet) {
  const fx = document.getElementById("fx-layer");
  if (!fx) return;
  const rc = getCellRect(r, c);
  const def = PET_TYPES[pet.type], rar = RARITIES[pet.rarity];
  const el = document.createElement("div");
  el.className = "pet-drop-fx";
  el.dataset.rarity = pet.rarity;
  el.style.cssText = `left:${rc.x + rc.w / 2}px;top:${rc.y + rc.h / 2}px;width:${rc.w}px;height:${rc.h}px;`;
  let particles = "";
  for (let i = 0; i < 12; i++) {
    const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.35;
    const dist = 34 + Math.random() * 30;
    particles += `<span class="pet-drop-particle" style="--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist - 14}px;animation-delay:${Math.random() * 90}ms"></span>`;
  }
  el.dataset.petType = pet.type;
  el.innerHTML = `${petMagicCircleSVG("pet-magic-circle pet-drop-circle")}<span class="pet-drop-beam"></span><span class="pet-drop-ring"></span><span class="pet-drop-ring is-late"></span>${particles}<span class="pet-drop-pop">${petIconHtml(pet.type, "pet-icon-img pet-drop-pop-img")}</span><span class="pet-drop-label">獲得寵物！${rar.name}</span>`;
  fx.appendChild(el);
  setTimeout(() => el.remove(), 1600);
}
function grantPetToBag(pet, r, c, sourceLabel) {
  // Dropped pets go to the pet bag and do NOT take effect until equipped.
  // A full pet bag (25 stacks) never swallows the drop silently.
  const def = PET_TYPES[pet.type], rar = RARITIES[pet.rarity];
  if (!addPetToBag(pet)) {
    showBagFullCenterToast("道具欄已滿");
    setTicker(`📦 道具欄已滿，${rar.name}・${def.name}寵物「${pet.name}」未能收下，請先整理道具欄`);
    return null;
  }
  state.unreadBag = (state.unreadBag || 0) + 1;
  saveState();
  if (r !== undefined && c !== undefined) {
    spawnPetDropFx(r, c, pet);
    spawnBurst(r, c, "stairs", 1.5);
    spawnFloatText(r, c, `${def.icon} ${rar.name}寵物！`, "crit", 0, -16);
  }
  setTicker(`🐾 ${sourceLabel}獲得${rar.name}・${def.name}寵物「${pet.name}」，已放入道具欄（至人物欄寵物槽裝備後生效）`);
  showToast(`${def.icon} 獲得${rar.name}寵物「${pet.name}」，已放入道具欄`);
  return pet;
}
function rollPetDropPet(linkCount) {
  // Two independent stages: (1) link-size chance, (2) depth rarity + type.
  // Returns the pet to place as a field object, or null.
  if (Math.random() >= petDropChance(linkCount)) return null;
  const types = Object.keys(PET_TYPES);
  return makePet(
    types[Math.floor(Math.random() * types.length)],
    rollPetRarityByDepth(currentPetDropDepth()));
}
function grantTestPet(returnTo = "petModal") {
  const types = Object.keys(PET_TYPES);
  const pet = makePet(types[Math.floor(Math.random() * types.length)], rollPetRarityByDepth(currentPetDropDepth()));
  grantPetToBag(pet, undefined, undefined, "測試發放：");
  if (returnTo === "bag" && typeof openBagModal === "function") openBagModal("props");
  else if (typeof openPetModal === "function") openPetModal();
}
function petHasDebuff() {
  return playerStunMs > 0 || playerSilenceMs > 0 || playerSlowMs > 0 || playerBurnMs > 0 || playerPoisonMs > 0;
}
function petStartCast(kind, now) {
  petState.mode = "cast"; petState.castKind = kind; petState.castUntil = now + 650;
  petState.path = [];
  renderPetCompanion();
}
function petFinishCast(now) {
  const kind = petState.castKind;
  petState.mode = "patrol"; petState.castKind = null;
  if (kind === "heal") {
    const stats = getHeroStats();
    const amount = Math.max(1, Math.round(stats.maxHp * 0.05));
    const prev = state.hp;
    state.hp = Math.min(stats.maxHp, state.hp + amount);
    if (state.hp > prev) {
      spawnFloatText(petState.r, petState.c, `💚 +${Math.round(state.hp - prev)}`, "heal", 0, -14);
      updateHUD(); updateRageAndHpAuras();
    }
  } else if (kind === "cleanse") {
    clearPlayerDebuffs(); clearPlayerStun(); updateDebuffOverlays();
    spawnFloatText(petState.r, petState.c, "🛡️ 淨化！", "bonus", 0, -14);
    setTicker("🐢 水水淨化了所有負面狀態！");
  }
  renderPetCompanion();
}
function applyPetMagicBoltHit(targetId, dmg, icon) {
  const target = listActiveEnemies().find(e => e.tile.id === targetId);
  if (!target) return false;
  const m = target.tile;
  // Impact moment: effect + sound first, then damage and floating number.
  spawnBurst(target.row, target.col, "merge", 0.9);
  AudioEngine.playPetBoltHit();
  m.hp -= dmg;
  flashEnemyTile(m);
  spawnFloatText(target.row, target.col, `<svg class="paw-icon" viewBox="0 0 24 24"><ellipse cx="12" cy="15.5" rx="5.2" ry="4.4" fill="#fbbf24"/><ellipse cx="4.6" cy="10" rx="2" ry="2.8" fill="#fbbf24" transform="rotate(-18 4.6 10)"/><ellipse cx="8.8" cy="6.4" rx="2.1" ry="3" fill="#fbbf24" transform="rotate(-6 8.8 6.4)"/><ellipse cx="14.6" cy="6.2" rx="2.1" ry="3" fill="#fbbf24" transform="rotate(6 14.6 6.2)"/><ellipse cx="19.2" cy="9.8" rx="2" ry="2.8" fill="#fbbf24" transform="rotate(18 19.2 9.8)"/></svg> ${dmg}`, "bonus pet-dmg", cellSize * 0.22, -cellSize * 0.52);
  if (m.hp <= 0) { handleEnemyKilled(target.row, target.col, m); applyColumnGravity(); renderMineGrid(true); }
  return true;
}
const petBolts = [];
function petBoltTargetCenter(target) {
  return {
    r: target.row + ((target.tile.h || 1) - 1) / 2,
    c: target.col + ((target.tile.w || 1) - 1) / 2,
  };
}
function nearestPetBoltTarget(fromR, fromC, excludeId) {
  const enemies = listActiveEnemies().filter(e => e.tile.id !== excludeId);
  if (!enemies.length) return null;
  enemies.sort((a, b) =>
    (Math.abs(a.row - fromR) + Math.abs(a.col - fromC)) -
    (Math.abs(b.row - fromR) + Math.abs(b.col - fromC)));
  return enemies[0];
}
function stepPetBolt(bolt, now) {
  // Returns false when the bolt is done (impacted or dissipated).
  let target = listActiveEnemies().find(e => e.tile.id === bolt.targetId) || null;
  if (!target) {
    // Target died mid-flight: retarget nearest survivor, else dissipate.
    target = nearestPetBoltTarget(bolt.r, bolt.c, bolt.targetId);
    if (!target) { bolt.el.remove(); return false; }
    bolt.targetId = target.tile.id;
    bolt.fromR = bolt.r; bolt.fromC = bolt.c;
    bolt.startAt = now; bolt.duration = Math.max(180, bolt.duration * 0.7);
  }
  const center = petBoltTargetCenter(target);
  const t = Math.min(1, Math.max(0, (now - bolt.startAt) / bolt.duration));
  const eased = t * t; // ease-in: slow launch, smooth acceleration
  bolt.r = bolt.fromR + (center.r - bolt.fromR) * eased;
  bolt.c = bolt.fromC + (center.c - bolt.fromC) * eased;
  // Heading: bolt artwork points +x (right) by default, so no angle offset.
  // Recomputed every frame from current pos to target, so a moving target
  // naturally bends the trajectory and the trail stays behind the head.
  const angle = Math.atan2(center.r - bolt.r, center.c - bolt.c);
  bolt.angle = angle;
  bolt.el.style.transform = `translate(${bolt.c * 100}%, ${bolt.r * 100}%) rotate(${angle}rad) scale(${0.8 + 0.45 * eased})`;
  if (now - bolt.lastTrailAt >= 42 && bolt.layer) {
    bolt.lastTrailAt = now;
    const ghost = document.createElement("div");
    ghost.className = "pet-bolt-trail";
    ghost.style.transform = `translate(${bolt.c * 100}%, ${bolt.r * 100}%) rotate(${angle}rad)`;
    bolt.layer.appendChild(ghost);
    setTimeout(() => ghost.remove(), 240);
  }
  if (t >= 1) {
    bolt.el.remove();
    applyPetMagicBoltHit(bolt.targetId, bolt.dmg, bolt.icon);
    return false;
  }
  return true;
}
function firePetMagicBolt(pet, target, dmg) {
  const layer = document.getElementById("pet-layer");
  const bolt = {
    targetId: target.tile.id, dmg, icon: PET_TYPES[pet.type].icon,
    fromR: petState.r, fromC: petState.c, r: petState.r, c: petState.c,
    startAt: performance.now(),
    duration: 460,
    lastTrailAt: 0, layer, el: null,
  };
  const el = document.createElement("div");
  el.className = "pet-magic-bolt";
  el.dataset.rarity = pet.rarity;
  el.innerHTML = `<span class="pet-bolt-core"></span>`;
  const startCenter = petBoltTargetCenter(target);
  bolt.angle = Math.atan2(startCenter.r - bolt.r, startCenter.c - bolt.c);
  el.style.transform = `translate(${bolt.c * 100}%, ${bolt.r * 100}%) rotate(${bolt.angle}rad) scale(0.8)`;
  bolt.el = el;
  if (layer) layer.appendChild(el);
  petBolts.push(bolt);
  const tick = () => {
    const idx = petBolts.indexOf(bolt);
    if (idx < 0) return;
    if (stepPetBolt(bolt, performance.now())) requestAnimationFrame(tick);
    else petBolts.splice(idx, 1);
  };
  requestAnimationFrame(tick);
  return bolt;
}
function petAttack(now, pet) {
  if (now < petState.nextAttackAt) return;
  const enemies = listActiveEnemies();
  if (!enemies.length) return; // no target: no queue builds up
  petState.nextAttackAt = now + 1000;
  enemies.sort((a, b) =>
    (Math.abs(a.row - petState.r) + Math.abs(a.col - petState.c)) -
    (Math.abs(b.row - petState.r) + Math.abs(b.col - petState.c)));
  const dmg = Math.max(1, Math.round(getHeroStats().atk * petDamagePct(pet)));
  firePetMagicBolt(pet, enemies[0], dmg);
}
function updatePetCompanion(now) {
  const pet = getEquippedPet();
  updatePetBuffBar();
  if (!pet || !inGame || isDead) { hidePetCompanion(); return; }
  if (modalOpen || pendingChestReward || pushUpLock || bossLeapLock || chargeLock || mergeLock) return;
  if (!ensurePetPosition()) { hidePetCompanion(); petState.waitUntil = now + 800; return; }
  renderPetCompanion();
  if (petState.mode === "cast") {
    if (now >= petState.castUntil) petFinishCast(now);
    return;
  }
  const inCombat = listActiveEnemies().length > 0;
  if (pet.type === "heal" && inCombat && now >= petState.nextHealAt && state.hp < getHeroStats().maxHp) {
    petState.nextHealAt = now + 1000;
    petStartCast("heal", now);
    return;
  }
  if (pet.type === "support" && now >= petState.nextCleanseAt) {
    petState.nextCleanseAt = now + 3000;
    if (petHasDebuff()) { petStartCast("cleanse", now); return; }
  }
  petAttack(now, pet);
  if (now < petState.waitUntil || now < petState.nextStepAt) return;
  if (petIsOreLoot(petTileAt(petState.r, petState.c))) petState.mode = "collect";
  if (petTryPickupOre(now)) return;
  if (!petState.path.length) {
    const toOre = petBfs(petState.r, petState.c, (r, c) => petIsOreLoot(petTileAt(r, c)));
    if (toOre.path && toOre.path.length) { petState.path = toOre.path; petState.mode = "collect"; }
    else {
      const spots = toOre.reachable.filter(e => petTileAt(e.r, e.c)?.type === "empty");
      if (!spots.length) { petState.waitUntil = now + 800; return; }
      const dest = spots[Math.floor(Math.random() * spots.length)];
      const patrol = petBfs(petState.r, petState.c, (r, c) => r === dest.r && c === dest.c);
      if (!patrol.path || !patrol.path.length) { petState.waitUntil = now + 600; return; }
      petState.path = patrol.path; petState.mode = "patrol";
    }
  }
  const step = petState.path.shift();
  if (!step || !petPassable(step.r, step.c)) { petState.path = []; petState.waitUntil = now + 200; return; }
  if (step.c !== petState.c) petState.face = step.c > petState.c ? 1 : -1;
  petState.r = step.r; petState.c = step.c;
  petState.nextStepAt = now + PET_STEP_MS;
  renderPetCompanion();
}

function gameTick() {
  const now = performance.now();
  const dt = Math.min(0.15, Math.max(0, (now - lastTickMs) / 1000)); lastTickMs = now;
  recoverStuckMonsterLocks(now);
  if (!inGame || isDead || modalOpen || pendingChestReward || pushUpLock) return;
  updatePetCompanion(now);

  if (playerStunMs > 0) {
    playerStunMs = Math.max(0, playerStunMs - dt * 1000);
    updateStunUI();
    if (playerStunMs <= 0) {
      clearPlayerStun();
      setTicker("💫 暈眩狀態已解除，恢復行動！");
    }
  }
  if (playerSilenceMs > 0) playerSilenceMs = Math.max(0, playerSilenceMs - dt * 1000);
  if (playerSlowMs > 0) playerSlowMs = Math.max(0, playerSlowMs - dt * 1000);
  updateDebuffOverlays();
  if (playerBurnMs > 0) {
    playerBurnMs = Math.max(0, playerBurnMs - dt * 1000);
    if (playerBurnMs <= 0) { playerBurnDmg = 0; clearGroundFlames(); }
    playerBurnTick += dt;
    if (playerBurnTick >= 1.0) {
      playerBurnTick = 0;
      const bDmg = playerBurnDmg > 0 ? playerBurnDmg : Math.max(2, Math.round(state.maxHp * 0.03));
      state.hp = Math.max(0, state.hp - bDmg);
      triggerDotTickFx("burn", bDmg);
      updateHUD(); updateRageAndHpAuras();
      if (state.hp <= 0) { triggerPlayerDeath(); return; }
    }
  }
  if (playerPoisonMs > 0) {
    playerPoisonMs = Math.max(0, playerPoisonMs - dt * 1000);
    playerPoisonTick += dt;
    if (playerPoisonTick >= 1.0) {
      playerPoisonTick = 0;
      const pDmg = Math.max(2, Math.round(state.maxHp * 0.035));
      state.hp = Math.max(0, state.hp - pDmg);
      triggerDotTickFx("poison", pDmg);
      updateHUD(); updateRageAndHpAuras();
      if (state.hp <= 0) { triggerPlayerDeath(); return; }
    }
  }

  const stats = getHeroStats(), cdMs = stats.cd * 1000;
  const elapsed = lastAtkTime > 0 ? now - lastAtkTime : cdMs;
  const cdWrap = document.getElementById("cd-bar-wrap"), cdFill = document.getElementById("cd-bar-fill");
  if (cdWrap && cdFill) {
    if (lastAtkTime > 0 && elapsed < cdMs) { cdWrap.style.opacity = "1"; cdFill.style.width = Math.min(100, elapsed / cdMs * 100) + "%"; }
    else { cdWrap.style.opacity = "0"; cdFill.style.width = "0%"; }
  }
  if (autoTarget && elapsed >= cdMs && !chargeLock && !bossLeapLock && playerStunMs <= 0) {
    const t = grid[autoTarget.row]?.[autoTarget.col];
    if (!t || t.id !== autoTarget.id) autoTarget = null;
    else if (autoTarget.kind === "vein" && t.type === "vein") {
      lastAtkTime = now; hitVeinAt(autoTarget.row, autoTarget.col, 1.0, false, false);
      if (!grid[autoTarget.row]?.[autoTarget.col] || grid[autoTarget.row][autoTarget.col].type !== "vein") { autoTarget = null; applyColumnGravity(); }
    } else if (autoTarget.kind === "monster" && t.type === "monster") {
      const _tgtTile = grid[autoTarget.row] && grid[autoTarget.row][autoTarget.col];
      if (_tgtTile && _tgtTile.isCharging) { /* charging boss: skip auto attack */ }
      else { lastAtkTime = now; if (hitEnemyAt(autoTarget.row, autoTarget.col, 1.0, false, false)) applyColumnGravity(); else renderMineGrid(true); }
    } else autoTarget = null;
  }
  updateParryUI();
  if (mergeLock || chargeLock || bossLeapLock) return;
  for (const e of listActiveEnemies()) {
    const m = e.tile; if (m.merging) continue;
    if (m.gateBossDepth === 190 || m.gateBossDepth === 290 || m.gateBossDepth === 390) { m.leapTelegraphed = false; m.leapTarget = null; document.getElementById("boss-leap-target-" + m.id)?.remove(); }
    if (m.gateBossDepth === 290) {
      m.leapTelegraphed = false; m.leapTarget = null;
      m.moveTimer = (m.moveTimer == null ? 2.8 : m.moveTimer) - dt;
      if (m.moveTimer <= 0) {
        m.moveTimer = 2.4 + Math.random() * 0.8;
        const spots = [];
        for (let rr = 0; rr <= ROWS - 2; rr++) for (let cc = 0; cc <= COLS - 2; cc++) {
          if (rr === e.row && cc === e.col) continue;
          let ok = true;
          for (let dr = 0; dr < 2 && ok; dr++) for (let dc = 0; dc < 2; dc++) {
            const cell = grid[rr+dr]?.[cc+dc];
            if (!cell || !(cell.type === "empty" || (cell.id === m.id))) ok = false;
          }
          if (ok) spots.push([rr, cc]);
        }
        if (spots.length) {
          const [nr, nc] = spots[Math.floor(Math.random() * spots.length)];
          for (let rr = e.row; rr < e.row + 2; rr++) for (let cc = e.col; cc < e.col + 2; cc++) {
            const cell = grid[rr]?.[cc];
            if (cell && cell.id === m.id) grid[rr][cc] = createEmptyTile();
          }
          for (let rr = nr; rr < nr + 2; rr++) for (let cc = nc; cc < nc + 2; cc++) {
            grid[rr][cc] = (rr === nr && cc === nc) ? m : { type: "monster", isBossPart: true, anchorRow: nr, anchorCol: nc, id: m.id };
          }
          if (autoTarget && autoTarget.id === m.id) { autoTarget.row = nr; autoTarget.col = nc; }
          renderMineGrid(true); renderBossOverlay();
        }
      }
    }
    if (m.gateBossDepth === 390) { m.leapTelegraphed = false; m.leapTarget = null; if (m.isCastingSkill && Date.now() > (m.skillImgUntil || 0)) { m.isCastingSkill = false; renderBossOverlay(); } }
    if (m.isThief && stepGoblinThief(e.row, e.col, m, dt)) return;
    m.atkTimer -= dt;
    const bar = document.getElementById("atkbar-" + m.id);
    if (bar) bar.style.width = Math.max(0, Math.min(100, (1 - m.atkTimer / m.atkCd) * 100)) + "%";
    if (m.isBossAnchor && (m.atkCount % 3 === 2) && !m.skillTelegraphed && !m.leapTelegraphed && m.atkTimer <= 0.9) {
      const nextIsLeap = (m.gateBossDepth === 190 || m.gateBossDepth === 290 || m.gateBossDepth === 390) ? false : ((m.skillCycle || 0) % 2) === 0;
      if (nextIsLeap) {
        m.leapTelegraphed = true;
        m.leapTarget = chooseBossLeapTarget(e.row, e.col, m.id, m.w || 2, m.h || 2);
        AudioEngine.playBossLeapWarn();
        setTicker(`⚠️ 警告！${m.name} 蓄力準備「深淵躍擊」（落下重擊＋擊暈2秒）！`);
      } else {
        m.skillTelegraphed = true; AudioEngine.playBossCharge();
        const _gateTel = m.gateBossDepth ? GATE_BOSSES[m.gateBossDepth] : null;
        setTicker(_gateTel ? `⚠️ 警告！${m.name} 正在蓄力「${_gateTel.skillName}」！` : `⚡ 警告！${m.name} 正在蓄力「雷霆滅世息」(2×傷害)！`);
      }
      renderBossOverlay();
    }
    if (m.hasFlameCharge && (m.atkCount % 3 === 2) && !m.chargingDir && m.atkTimer <= 0.8) {
      m.chargingDir = chooseValidChargeDir(e.row, e.col); AudioEngine.playBossCharge();
      setTicker(m.chargingDir ? `🔥 警告！${m.name} 蓄力準備向${m.chargingDir.name}「火焰衝撞」！` : `🔥 警告！${m.name} 正在蓄力發動火焰衝撞！`);
      renderMineGrid(true);
    }
    if (m.atkTimer <= 0) {
      m.atkTimer = m.atkCd;
      const isSkillHit = (m.isBossAnchor || m.hasFlameCharge) && (m.atkCount % 3 === 2);
      m.atkCount = (m.atkCount || 0) + 1;
      if (m.isBossAnchor && isSkillHit) {
        if (m.gateBossDepth === 390) {
          m.isCastingSkill = true;
          clearTimeout(m.skillImgTimer);
          m.skillImgUntil = Date.now() + 1600; m.skillImgTimer = setTimeout(() => { m.isCastingSkill = false; m.leapTelegraphed = false; renderBossOverlay(); }, 1600);
          renderBossOverlay();
        }
        const useLeap = (m.gateBossDepth === 190 || m.gateBossDepth === 290 || m.gateBossDepth === 390) ? false : (m.leapTelegraphed || (((m.skillCycle || 0) % 2) === 0 && !m.skillTelegraphed));
        m.skillCycle = (m.skillCycle || 0) + 1;
        if (useLeap) {
          executeBossLeap(e.row, e.col, m, stats);
          return;
        }
        m.skillTelegraphed = false;
        if (m.isMiniBoss && executeMiniBossSkill(e.row, e.col, m, stats)) {
        } else if (m.gateBossDepth && executeGateBossSkill(e.row, e.col, m, stats)) {
          renderBossOverlay();
        } else {
        const res = applyIncomingDamage(m.atk * 2.0 - stats.def, 12, e.row, e.col, m, "雷霆滅世息", true);
        AudioEngine.playBossThunder(); spawnBossThunderVfx();
        if (res.parried) setTicker(`🛡️ 完美招架「${m.name}」雷霆滅世息！減傷 70%（受 ${res.finalDmg} 傷）＋10 怒氣`);
        else setTicker(`⚡ ${m.name} 釋放「雷霆滅世息」造成 ${res.finalDmg} 點巨額傷害！`); renderBossOverlay();
        }
      } else if (m.hasFlameCharge && isSkillHit) { executeFlameCharge(e.row, e.col, m, stats); return; }
      else {
        pulseMonsterAttack(e.row, e.col, m);
        const baseM = MONSTERS[m.monsterId];
        const arch = baseM ? baseM.archetype : null;
        if (arch === "mage") {
          spawnSpellToCameraFx("arcane", e.row, e.col);
          const res = applyIncomingDamage(m.atk * 1.45 - stats.def, 8, e.row, e.col, m, "奧術重擊", true);
          if (!res.parried) AudioEngine.playBossThunder();
        } else if (arch === "flameMage") {
          spawnSpellToCameraFx("flame", e.row, e.col);
          const res = applyIncomingDamage(m.atk * 1.05 - stats.def, 7, e.row, e.col, m, "烈焰術", true);
          playerBurnMs = Math.max(playerBurnMs, 4000);
          updateDebuffOverlays();
          setTicker(`🔥 ${m.name} 施放「烈焰術」，你陷入 4 秒燃燒！`);
          if (!res.parried) AudioEngine.playFlameCharge();
                } else if (arch === "curser") {
          if (Math.random() < 0.5) {
            spawnSpellToCameraFx("curse", e.row, e.col);
            const res = applyIncomingDamage(m.atk - stats.def, 6, e.row, e.col, m, "封魔詛咒", true);
            playerSilenceMs = Math.max(playerSilenceMs, 3000);
            updateDebuffOverlays();
            setTicker(`🚫 ${m.name} 施放「封魔詛咒」，3 秒內無法使用技能！`);
            if (!res.parried) AudioEngine.playHurt();
          } else {
            const res = applyIncomingDamage(m.atk - stats.def, 6, e.row, e.col, m, "受傷");
            if (!res.parried) AudioEngine.playHurt();
          }
        } else if (arch === "slower") {
          spawnSpellToCameraFx("frost", e.row, e.col);
          const res = applyIncomingDamage(m.atk - stats.def, 6, e.row, e.col, m, "遲緩術", true);
          playerSlowMs = Math.max(playerSlowMs, 4000);
          updateDebuffOverlays();
          setTicker(`❄️ ${m.name} 施放「遲緩術」，4 秒內攻擊速度大幅減緩！`);
          if (!res.parried) AudioEngine.playHurt();
        } else {
          const res = applyIncomingDamage(m.atk - stats.def, 6, e.row, e.col, m, "受傷");
          if (!res.parried) AudioEngine.playHurt();
        }
      }
      updateHUD(); updateRageAndHpAuras();
      if (state.hp <= 0) { triggerPlayerDeath(); return; }
    }
  }
}


function clearTransitionOverlayImmediate() {
  transitionBusy = false;
  const ov = document.getElementById("transition-overlay");
  if (ov) {
    ov.className = "hidden";
    ov.innerHTML = "";
  }
}
function triggerPlayerDeath() {
  if (window.__bossTestActive && typeof window.endBossTest === "function") window.endBossTest();
  commitPendingChestRewardIfAny();
  clearRelicRevealOverlay();
  clearTransitionOverlayImmediate();
  resetBossLeapState();
  clearGateBossEffects();
  clearPlayerDebuffs();
  clearPlayerStun();
  clearParry();
  isDead = true; inGame = false; inDungeon = false; autoTarget = null;
  mergeSessionId++; mergeLock = false; chargeLock = false;
  stopMainLoop();
  resetPushUpVisuals(); stopEmberLoop(); clearGroundFlames(); document.body.classList.add("is-dead");
  AudioEngine.playDeathMusic(); closeModal(true);
  const ov = document.getElementById("death-overlay");
  if (ov) {
    ov.querySelectorAll(".death-ash").forEach(x => x.remove());
    for (let i = 0; i < 18; i++) {
      const ash = document.createElement("div"); ash.className = "death-ash";
      ash.style.left = Math.random() * 100 + "%";
      ash.style.setProperty("--dur", (3 + Math.random() * 3.5) + "s");
      ash.style.setProperty("--dx", (Math.random() * 60 - 30) + "px");
      ash.style.animationDelay = (Math.random() * 2) + "s"; ov.appendChild(ash);
    }
    ov.classList.remove("hidden");
  }
}
function reviveToLobby() {
  isDead = false; inGame = false; inDungeon = false; autoTarget = null;
  mergeSessionId++; mergeLock = false; chargeLock = false;
  clearTransitionOverlayImmediate();
  resetPushUpVisuals(); resetBossLeapState(); clearPlayerStun(); clearParry();
  stopMainLoop(); stopEmberLoop(); clearLinkedGlowOverlay(); clearGroundFlames();
  AudioEngine.stopDeathMusic();
  document.body.classList.remove("is-dead");
  document.getElementById("death-overlay")?.classList.add("hidden");
  const st = getHeroStats();
  state.maxHp = st.maxHp;
  state.hp = st.maxHp;
  saveState();
  document.getElementById("leave-dungeon-btn")?.classList.add("hidden");
  document.getElementById("game-screen")?.classList.add("hidden");
  document.getElementById("lobby-screen")?.classList.remove("hidden");
  renderLobby();
  AudioEngine.setBgm("lobby");
  showToast("🏡 已返回村莊，生命值已恢復");
}
function syncCombatBgm() {
  if (!inGame || isDead) return;
  if (listActiveEnemies().some(e => e.tile.isBossAnchor)) AudioEngine.setBgm("boss");
  else if (listActiveEnemies().length > 0) AudioEngine.setBgm("combat");
  else AudioEngine.setBgm("mine");
}

/* =====================================================================
 *  15. POINTER, CIRCLE (CYCLONE) & HORIZONTAL (ICHIMONJI)
 * ===================================================================== */
function getCellFromPoint(cx, cy) {
  const el = document.getElementById("mine-container"); if (!el) return null;
  const rect = el.getBoundingClientRect(), lx = cx - rect.left, ly = cy - rect.top;
  if (lx < 0 || ly < 0 || lx > rect.width || ly > rect.height) return null;
  const c = Math.floor(lx / (cellSize + cellGap)), r = Math.floor(ly / (cellSize + cellGap));
  if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return null;
  return { r, c, lx, ly };
}
function detectInvertedVGesture(pts) {
  if (pts.length < 5) return false;
  const n = pts.length, start = pts[0], end = pts[n - 1];
  const baseSpanX = Math.abs(end.lx - start.lx);
  if (baseSpanX < Math.max(cellSize * 0.90, 54)) return false;

  let apexIdx = 0;
  for (let i = 1; i < n; i++) if (pts[i].ly < pts[apexIdx].ly) apexIdx = i;
  const rel = apexIdx / (n - 1);
  if (apexIdx < 1 || apexIdx > n - 2 || rel < 0.14 || rel > 0.86) return false;

  const apex = pts[apexIdx];
  const minEndX = Math.min(start.lx, end.lx), maxEndX = Math.max(start.lx, end.lx);
  if (apex.lx <= minEndX + baseSpanX * 0.12 || apex.lx >= maxEndX - baseSpanX * 0.12) return false;

  const leftDrop = start.ly - apex.ly, rightDrop = end.ly - apex.ly;
  const minDrop = Math.max(cellSize * 0.65, 40);
  if (leftDrop < minDrop || rightDrop < minDrop) return false;
  if (Math.abs(start.ly - end.ly) > Math.max(leftDrop, rightDrop) * 0.72) return false;

  const ratio = Math.max(leftDrop, rightDrop) / baseSpanX;
  if (ratio < 0.24 || ratio > 3.2) return false;

  const dirX = end.lx > start.lx ? 1 : -1;
  for (let i = 1; i <= apexIdx; i++) {
    if ((pts[i].lx - pts[i - 1].lx) * dirX < -20 || (pts[i].ly - pts[i - 1].ly) > 20) return false;
  }
  for (let i = apexIdx + 1; i < n; i++) {
    if ((pts[i].lx - pts[i - 1].lx) * dirX < -20 || (pts[i - 1].ly - pts[i].ly) > 20) return false;
  }

  const distPt = (a, b) => Math.hypot(b.lx - a.lx, b.ly - a.ly);
  const ptSegDist = (p, a, b) => {
    const dx = b.lx - a.lx, dy = b.ly - a.ly, l2 = dx * dx + dy * dy;
    if (l2 === 0) return distPt(p, a);
    const t = Math.max(0, Math.min(1, ((p.lx - a.lx) * dx + (p.ly - a.ly) * dy) / l2));
    return Math.hypot(p.lx - (a.lx + t * dx), p.ly - (a.ly + t * dy));
  };
  const leg1 = distPt(start, apex), leg2 = distPt(apex, end);
  for (let i = 0; i <= apexIdx; i++) if (ptSegDist(pts[i], start, apex) > Math.max(18, leg1 * 0.24)) return false;
  for (let i = apexIdx; i < n; i++) if (ptSegDist(pts[i], apex, end) > Math.max(18, leg2 * 0.24)) return false;

  let pathLen = 0;
  for (let i = 1; i < n; i++) pathLen += distPt(pts[i - 1], pts[i]);
  if (pathLen / Math.max(1, leg1 + leg2) > 1.25) return false;

  return true;
}
function detectHorizontalSlash(pts) {
  if (pts.length < 5) return null;
  const start = pts[0], end = pts[pts.length - 1], dx = Math.abs(end.lx - start.lx);
  let minY = Infinity, maxY = -Infinity, avgY = 0;
  for (const p of pts) { if (p.ly < minY) minY = p.ly; if (p.ly > maxY) maxY = p.ly; avgY += p.ly; }
  avgY /= pts.length;
  const minSpan = Math.max(cellSize * 1.9, 108);
  if (dx >= minSpan && (maxY - minY) <= Math.max(46, dx * 0.30)) return { row: Math.max(0, Math.min(ROWS - 1, Math.floor(avgY / (cellSize + cellGap)))) };
  return null;
}
function detectCircleGesture(points) {
  if (points.length < 10) return null;
  for (const ws of [Math.min(points.length, 64), Math.min(points.length, 120), points.length]) {
    const slice = points.slice(-ws); if (slice.length < 10) continue;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of slice) { if (p.lx < minX) minX = p.lx; if (p.lx > maxX) maxX = p.lx; if (p.ly < minY) minY = p.ly; if (p.ly > maxY) maxY = p.ly; }
    if ((maxX - minX) < 44 || (maxY - minY) < 44) continue;
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2; let totalA = 0, posW = 0, negW = 0;
    for (let i = 1; i < slice.length; i++) {
      let da = Math.atan2(slice[i].ly - cy, slice[i].lx - cx) - Math.atan2(slice[i-1].ly - cy, slice[i-1].lx - cx);
      if (da > Math.PI) da -= Math.PI * 2; if (da < -Math.PI) da += Math.PI * 2;
      totalA += da; if (da > 0) posW += da; else negW += Math.abs(da);
    }
    if (Math.abs(totalA) * 180 / Math.PI >= 245 && ((posW + negW) > 0 ? Math.max(posW, negW) / (posW + negW) : 0) >= 0.68) {
      return { r: Math.max(0, Math.min(ROWS - 1, Math.floor(cy / (cellSize + cellGap)))), c: Math.max(0, Math.min(COLS - 1, Math.floor(cx / (cellSize + cellGap)))) };
    }
  }
  return null;
}
function drawSwipeTrail() {
  const svg = document.getElementById("swipe-svg-layer"); if (!svg) return;
  if (strokePoints.length < 2) { svg.innerHTML = ""; return; }
  const isV = hasSkill('parry') && detectInvertedVGesture(strokePoints);
  const isH = !isV && hasSkill('ichimonji') && !!detectHorizontalSlash(strokePoints);
  const outerCol = isV ? "rgba(103,232,249,0.62)" : isH ? "rgba(56,189,248,0.52)" : "rgba(250,204,21,0.42)";
  const innerCol = isV ? "#ffffff" : isH ? "#e0f2fe" : "#fef9c3";
  const sw = isV ? 14 : isH ? 13 : 11;
  svg.innerHTML = `<polyline points="${strokePoints.map(p => `${p.lx.toFixed(1)},${p.ly.toFixed(1)}`).join(" ")}" fill="none" stroke="${outerCol}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${strokePoints.map(p => `${p.lx.toFixed(1)},${p.ly.toFixed(1)}`).join(" ")}" fill="none" stroke="${innerCol}" stroke-width="${isV || isH ? 4.5 : 3.5}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function setupMinePointerHandlers() {
  const mc = document.getElementById("mine-container"); if (!mc) return;
  mc.addEventListener("pointerdown", (e) => {
    AudioEngine.ensure(); if (!inGame || isDead || modalOpen || pendingChestReward || pushUpLock) return;
    if (playerStunMs > 0) { showToast(`💫 暈眩中，剩餘 ${(playerStunMs / 1000).toFixed(1)}s 無法操作！`); return; }
    const hit = getCellFromPoint(e.clientX, e.clientY); if (!hit) return;
    pointerActive = true; pointerId = e.pointerId; pointerStart = hit;
    strokePoints = [{ lx: hit.lx, ly: hit.ly }];
    const t = grid[hit.r]?.[hit.c]; strokePortalId = (t && t.type === "portal") ? t.id : null;
    try { mc.setPointerCapture(e.pointerId); } catch (_) {}
  });
  mc.addEventListener("pointermove", (e) => {
    if (!pointerActive || e.pointerId !== pointerId || !inGame || isDead || modalOpen) return;
    if (playerStunMs > 0) { pointerActive = false; strokePoints = []; drawSwipeTrail(); return; }
    const rect = mc.getBoundingClientRect();
    const lx = Math.max(0, Math.min(rect.width, e.clientX - rect.left)), ly = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    const last = strokePoints[strokePoints.length - 1];
    if (!last || Math.hypot(lx - last.lx, ly - last.ly) >= 5) {
      strokePoints.push({ lx, ly }); if (strokePoints.length > 220) strokePoints.shift(); drawSwipeTrail();
    }
  });
  const endStroke = (e) => {
    if (!pointerActive || (pointerId !== null && e.pointerId !== pointerId)) return;
    pointerActive = false; try { mc.releasePointerCapture(e.pointerId); } catch (_) {}
    lastGridPointerUpAt = performance.now();
    const locked = chargeLock || bossLeapLock;
    const parryHit = hasSkill('parry') ? detectInvertedVGesture(strokePoints) : false;
    const circleHit = (!parryHit && !locked && hasSkill('cyclone')) ? detectCircleGesture(strokePoints) : null;
    const horizHit = (!parryHit && !circleHit && !locked && hasSkill('ichimonji')) ? detectHorizontalSlash(strokePoints) : null;
    const start = pointerStart, portalId = strokePortalId;
    const totalMove = strokePoints.reduce((acc, p, i) => i ? acc + Math.hypot(p.lx - strokePoints[i-1].lx, p.ly - strokePoints[i-1].ly) : 0, 0);
    strokePoints = []; drawSwipeTrail();

    if (parryHit) { castParry(); return; }
    if (circleHit) {
      if (getNormalizedRage() >= CYCLONE_RAGE_COST) { castCycloneAt(circleHit.r, circleHit.c); return; }
      showToast(`怒氣不足（旋風斬需 ${CYCLONE_RAGE_COST}）`); return;
    }
    if (horizHit) {
      if (getNormalizedRage() >= ICHIMONJI_RAGE_COST) { castIchimonjiAtRow(horizHit.row); return; }
      showToast(`怒氣不足（一文字斬需 ${ICHIMONJI_RAGE_COST}）`); return;
    }
    if (!locked && start && totalMove <= 28) {
      const t = grid[start.r]?.[start.c]; if (!t || t.type === "empty") return;
      if (t.type === "chest") handleChestTap(start.r, start.c, t);
      else if (t.type === "portal" && (!portalId || t.id === portalId)) handlePortalTap(start.r, start.c, t);
      else if (t.type === "loot") { if (collectLootTile(t, start.r, start.c)) { grid[start.r][start.c] = createEmptyTile(); applyColumnGravity(); } }
      else if (t.type === "cocoon") breakCocoonAt(start.r, start.c);
      else if (t.type === "dynamite") triggerDynamite(start.r, start.c);
      else if (t.type === "vein") { autoTarget = { kind: "vein", row: start.r, col: start.c, id: t.id }; renderMineGrid(true); }
      else if (t.type === "monster") {
        const resolved = resolveMonsterAt(start.r, start.c);
        if (resolved) { autoTarget = { kind: "monster", row: resolved.row, col: resolved.col, id: resolved.tile.id }; renderMineGrid(true); }
      }
    }
  };
  mc.addEventListener("pointerup", endStroke); mc.addEventListener("pointercancel", endStroke);
}

/* =====================================================================
 *  16. PORTALS, DUNGEON, NAVIGATION, HUD & QUICK POTION
 * ===================================================================== */
function handlePortalTap(r, c, t) {
  if (isInCombat()) {
    showToast("⚔️ 戰鬥中無法進入任何傳送門或樓梯！");
    setTicker("⚔️ 戰鬥中無法進入傳送門或樓梯，請先清除敵人。");
    return;
  }
  if (t.kind === "enter") {
    const tier = t.tier || "normal", dt = DUNGEON_TIERS[tier] || DUNGEON_TIERS.normal;
    const pLv = t.lv || (FLOOR_THEMES[currentFloorIdx].monsterLv[0] + dt.lvAdd);
    showModal(`🌀 深淵裂隙`,
      `<div style="font-size:14px;line-height:1.8;color:#f3e4d0;text-align:center;padding:8px 0;">
        <div><b>副本難度：</b><span style="color:#fde047;">${dt.name}</span></div>
        <div><b>副本等級：</b><span style="color:#7dd3fc;">Lv.${pLv}</span></div>
      </div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:8px;">
        <button class="btn-danger" onclick="closeDungeonPortal(${r},${c},'${t.id}')">關閉</button>
        <button class="btn-primary" onclick="enterDungeon('${tier}',${pLv})">進入</button>
      </div>`);
  } else if (t.kind === "stairs") {
    const nextF = Math.min(getDungeonMaxFloors(dungeonTier), dungeonFloor + 1);
    showModal("🪜 往下一層", `<div style="font-size:13px;line-height:1.65;color:#f3e4d0;">確定要前往副本第 <b>${nextF}/${getDungeonMaxFloors(dungeonTier)} 層</b>嗎？<br/><span style="color:#fcd34d;font-size:11.5px;">（本層未開啟的寶箱與未拾取的掉落物將不會保留）</span></div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:10px;">
        <button class="btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn-primary" onclick="confirmDescendDungeonFloor()">確認前往</button>
      </div>`);
  } else if (t.kind === "exit") {
    confirmLeaveDungeon();
  }
}

function confirmDescendDungeonFloor() {
  closeModal(true);
  commitPendingChestRewardIfAny();
  dungeonFloor = Math.min(getDungeonMaxFloors(dungeonTier), dungeonFloor + 1);
  generateMineGrid();
  if (!isDungeonBossFloor(dungeonTier, dungeonFloor)) showFloorBanner(`【${DUNGEON_TIERS[dungeonTier].name}】第 ${dungeonFloor}/${getDungeonMaxFloors(dungeonTier)} 層`, "靜止 40 格・挖出樓梯前進");
  updateHUD(); syncCombatBgm();
}

function closeDungeonPortal(r, c, id) {
  closeModal(); const t = grid[r]?.[c];
  if (t && t.id === id) { AudioEngine.playPortalClose(); spawnBurst(r, c, "close", 1.5); grid[r][c] = createEmptyTile(); applyColumnGravity(); }
}
let transitionBusy = false;
function runScreenTransition(mode, title, sub, durationMs, onMidpoint, onDone) {
  const ov = document.getElementById("transition-overlay");
  if (!ov) { if (onMidpoint) onMidpoint(); if (onDone) onDone(); return; }
  transitionBusy = true;
  ov.className = "mode-" + mode + " active";
  if (mode === "village") {
    ov.innerHTML = `
      <div class="trans-cart-track"><div class="trans-cart-mover"><div class="trans-goblin-hop"><svg viewBox="0 0 48 48" width="32" height="32"><polygon points="24,4 36,16 32,38 16,38 12,16" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.5"/><polygon points="24,8 31,17 24,28 17,17" fill="#bae6fd" opacity="0.8"/><circle cx="19" cy="24" r="2.8" fill="#0f172a"/><circle cx="29" cy="24" r="2.8" fill="#0f172a"/><circle cx="19" cy="23" r="1" fill="#fff"/><circle cx="29" cy="23" r="1" fill="#fff"/><path d="M18 38 L16 44 M30 38 L32 44" stroke="#0c4a6e" stroke-width="3" stroke-linecap="round"/></svg></div><img class="trans-hero-walk" src="${UI_ICONS.heroWalk}" alt="主角" /></div></div>
      <div class="trans-title">${title}</div>
      <div class="trans-sub">${sub}</div>
      <div class="trans-progress-track"><div class="trans-progress-fill" id="trans-prog-fill"></div></div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const pf = document.getElementById("trans-prog-fill");
      if (pf) pf.style.width = "100%";
    }));
  } else {
    const icon = mode === "dungeon" ? "🌀" : "⛏️";
    ov.innerHTML = `
      <div class="trans-ring"><span style="font-size:48px;">${icon}</span></div>
      <div class="trans-title">${title}</div>
      <div class="trans-sub">${sub}</div>`;
  }
  const midDelay = Math.max(120, Math.round(durationMs * 0.45));
  setTimeout(() => { if (onMidpoint) onMidpoint(); }, midDelay);
  setTimeout(() => {
    ov.classList.remove("active");
    setTimeout(() => {
      ov.className = "hidden";
      ov.innerHTML = "";
      transitionBusy = false;
      if (onDone) onDone();
    }, 280);
  }, durationMs);
}

function enterDungeon(tier = "normal", lv = null, forceChest = false) {
  if (transitionBusy) return;
  closeModal(true); commitPendingChestRewardIfAny();
  const dt = DUNGEON_TIERS[tier] || DUNGEON_TIERS.normal;
  const targetLv = lv || (FLOOR_THEMES[currentFloorIdx].monsterLv[0] + dt.lvAdd);
  AudioEngine.playPortalClose();
  runScreenTransition("dungeon", `踏入深淵裂隙・${dt.name}`, `副本等級 Lv.${targetLv}・準備迎戰`, 900, () => {
    dungeonReturnFloor = currentFloorIdx; dungeonReturnDepth = currentDepth;
    inDungeon = true; inGame = true; dungeonTier = tier;
    dungeonLevel = targetLv; dungeonFloor = 1;
    document.getElementById("lobby-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");
    document.getElementById("leave-dungeon-btn").classList.remove("hidden");
    syncMineGridSize(); generateMineGrid(forceChest);
    showFloorBanner(`【${dt.name} Lv.${dungeonLevel}】1/${getDungeonMaxFloors(tier)}層`, dungeonHasChest ? "靜止40格・本層有華麗寶箱！" : "靜止40格・尋找樓梯");
    startMainLoop(); updateHUD(); syncCombatBgm();
  });
}
function confirmLeaveDungeon() {
  showModal("🚪 離開副本", `<div style="font-size:13px;line-height:1.65;color:#f3e4d0;">確定要離開副本返回採礦區嗎？<br/><span style="color:#fcd34d;font-size:11.5px;">（本層未拾取的掉落物與寶箱進度將不會保留）</span></div>
    <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:10px;"><button class="btn-secondary" onclick="closeModal()">取消</button><button class="btn-primary" onclick="leaveDungeon()">確認離開</button></div>`);
}
function leaveDungeon() {
  closeModal(true); commitPendingChestRewardIfAny();
  inDungeon = false; currentFloorIdx = dungeonReturnFloor; currentDepth = dungeonReturnDepth;
  document.getElementById("leave-dungeon-btn").classList.add("hidden");
  syncMineGridSize(); generateMineGrid();
  const th = FLOOR_THEMES[currentFloorIdx]; showFloorBanner(`${currentDepth}m ${th.name}`, th.bannerSub);
  updateHUD(); syncCombatBgm();
}
function enterFloor(floorIdx) {
  if (transitionBusy) return;
  AudioEngine.ensure();
  if (floorIdx > 0 && (state.floorProgress[floorIdx - 1] || 0) < 100 && state.maxDepth < FLOOR_THEMES[floorIdx].startDepth) {
    showToast("需先於前一層推進滿 100m 才能解鎖！"); return;
  }
  commitPendingChestRewardIfAny();
  const th = FLOOR_THEMES[floorIdx];
  AudioEngine.playPushUp();
  runScreenTransition("village", "前進深淵", rollVillageReturnTip(), 2000, () => {
    isDead = false; inGame = true; inDungeon = false; currentFloorIdx = floorIdx;
    currentDepth = FLOOR_THEMES[floorIdx].startDepth;
    document.getElementById("lobby-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");
    document.getElementById("leave-dungeon-btn").classList.add("hidden");
    syncMineGridSize(); generateMineGrid(); updateHUD(); updateRageAndHpAuras();
    showFloorBanner(th.bannerTitle, th.bannerSub);
    startMainLoop(); syncCombatBgm();
  });
}
function isInCombat() {
  return !!(inGame && !isDead && listActiveEnemies().length > 0);
}
function syncVillageBtnState() {
  const btn = document.getElementById("hud-village-btn");
  if (!btn) return;
  const blocked = inDungeon || isInCombat();
  btn.disabled = blocked;
  btn.style.opacity = blocked ? "0.42" : "";
  btn.style.filter = blocked ? "grayscale(0.75)" : "";
  btn.title = inDungeon ? "副本中無法直接返回村莊，請由出口離開副本" : (isInCombat() ? "戰鬥中無法返回村莊" : "返回村莊");
}

const VILLAGE_RETURN_TIPS = [
  "礦脈連鎖時能增加掉落稀有度",
  "寵物只有在礦物連結時機會掉落",
  "技能卷軸可以在商人處取得",
  "注意！你永遠不知道礦脈裡藏著什麼",
  '裝備等級分為：<span style="color:#e2e8f0">一般</span>→<span style="color:#4ade80">精良</span>→<span style="color:#38bdf8">稀有</span>→<span style="color:#facc15">史詩</span>→<span style="color:#fb923c">傳奇</span>→<span style="color:#fb7185">遠古</span>',
  "礦脈連鎖 4 以上有機會掉落寵物，連鎖越多機率越高",
];
let lastVillageTipIdx = -1;
function rollVillageReturnTip() {
  let idx = Math.floor(Math.random() * VILLAGE_RETURN_TIPS.length);
  if (idx === lastVillageTipIdx) idx = (idx + 1) % VILLAGE_RETURN_TIPS.length;
  lastVillageTipIdx = idx;
  return VILLAGE_RETURN_TIPS[idx];
}
function returnToLobby() {
  if (transitionBusy) return;
  if (window.__bossTestActive && typeof window.endBossTest === "function") window.endBossTest();
  if (inDungeon) { showToast("副本中無法直接返回村莊，請使用出口離開副本！"); return; }
  if (isInCombat() && !window.__bossTestJustEnded) { showToast("⚔️ 戰鬥中無法返回村莊！"); return; }
  window.__bossTestJustEnded = false;
  commitPendingChestRewardIfAny(); resetPushUpVisuals(); resetBossLeapState(); clearPlayerStun(); clearParry();
  inGame = false; inDungeon = false; autoTarget = null;
  mergeSessionId++; mergeLock = false; chargeLock = false;
  stopMainLoop(); stopEmberLoop(); clearLinkedGlowOverlay(); clearGroundFlames();
  runScreenTransition("village", "返回村莊中", rollVillageReturnTip(), 2000, () => {
    const st = getHeroStats();
    const healed = Math.max(0, Math.round(st.maxHp - (state.hp || 0)));
    state.maxHp = st.maxHp;
    state.hp = st.maxHp;
    saveState();
    document.getElementById("game-screen").classList.add("hidden");
    document.getElementById("lobby-screen").classList.remove("hidden");
    renderLobby(); AudioEngine.setBgm("lobby");
    if (healed > 0) showToast(`🏡 返回村莊，生命值已恢復 +${healed} HP`);
  });
}

function renderLobby() {
  const st = getHeroStats(); state.maxHp = st.maxHp; if (!inGame) state.hp = st.maxHp;
  const curFloorTheme = getCurrentProgressFloor();
  const depthEl = document.getElementById("lobby-depth-badge");
  if (depthEl) depthEl.innerHTML = `<div class="lobby-depth-num">${state.maxDepth}<span class="lobby-depth-unit">M</span></div><div class="lobby-depth-floor">${curFloorTheme.name}</div>`;
  const lvEl = document.getElementById("lobby-hero-lv");
  if (lvEl) lvEl.innerHTML = `<div class="lv-layer lv-back" aria-hidden="true"><span class="lv-prefix">Lv.</span><span class="lv-num">${state.level}</span></div><div class="lv-layer lv-front"><span class="lv-prefix">Lv.</span><span class="lv-num">${state.level}</span></div>`;
  document.getElementById("lobby-summary").innerHTML = `
    <span class="lobby-stat-pill">❤️ ${Math.round(state.hp)}/${st.maxHp}</span>
    <span class="lobby-stat-pill">⚔️ ${st.atk}</span>
    <span class="lobby-stat-pill">⚡ ${st.cd.toFixed(2)}s</span>
    <span class="lobby-stat-pill">⛏️ Lv.${state.pickaxeLv}</span>
    <span class="lobby-stat-pill" style="color:#fde047;">💰 ${state.gold}</span>`;
  const b = document.getElementById("lobby-bag-badge");
  if (state.unreadBag > 0) { b.textContent = state.unreadBag; b.classList.remove("hidden"); } else b.classList.add("hidden");
  const fd = document.getElementById("lobby-forge-dot");
  if (fd) fd.classList.toggle("hidden", !hasRepairableRelic());
  document.getElementById("floor-list").innerHTML = FLOOR_THEMES.map((th, i) => {
    const unlocked = i === 0 || (state.floorProgress[i - 1] || 0) >= 100 || state.maxDepth >= th.startDepth;
    const prog = Math.min(100, state.floorProgress[i] || 0);
    return `<button class="floor-card" ${unlocked ? "" : "disabled"} onclick="enterFloor(${i})"><div class="floor-left"><div class="floor-title">${th.bannerTitle}</div><div class="floor-desc">礦脈：Lv.${Math.min(...th.veinLv)}~Lv.${Math.max(...th.veinLv)} 怪物：Lv.${th.monsterLv[0]}~Lv.${th.monsterLv[1]}</div></div><div class="floor-right">${unlocked ? `<div class="floor-prog">${i < 8 ? `進度 ${prog}/100m` : "終極深淵"}</div><div class="floor-enter-tag">進入開採</div>` : `<div class="floor-lock-tag">🔒 需前層 100m</div>`}</div></button>`;
  }).join("");
}

function getBestQuickPotionId() {
  const missing = state.maxHp - state.hp, avail = ["small", "med", "large"].filter(id => (state.potions[id] || 0) > 0);
  if (!avail.length) return null;
  if (missing > 0) { const fit = avail.find(id => POTIONS[id].heal >= missing); if (fit) return fit; }
  return avail[avail.length - 1];
}
function updateQuickPotionBtn() {
  const btn = document.getElementById("quick-potion-btn"); if (!btn) return;
  const total = getTotalBagPotions();
  const pid = getBestQuickPotionId();
  btn.classList.toggle("empty", total <= 0);
  btn.classList.toggle("low-hp", total > 0 && state.hp / state.maxHp < 0.35);
  const cdRem = Math.max(0, potionCdEndAt - performance.now());
  const cdPct = Math.min(100, (cdRem / POTION_CD_MS) * 100);
  const cdOverlay = cdRem > 0 ? `<div style="position:absolute;inset:0;border-radius:999px;background:rgba(12,10,16,0.68);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;color:#fef08a;pointer-events:none;box-shadow:inset 0 0 12px rgba(250,204,21,0.55);">${(cdRem/1000).toFixed(1)}s</div>` : "";
  btn.innerHTML = (!pid
    ? `${renderPotionSVG("small", 26)}<div class="qp-meta"><span class="qp-sub">0/${POTION_MAX_CARRY}</span></div><span class="qp-cnt">0</span>`
    : `${renderPotionSVG(pid, 26)}<div class="qp-meta"><span class="qp-sub">+40% HP</span></div><span class="qp-cnt">${total}/${POTION_MAX_CARRY}</span>`) + cdOverlay;
}
function useQuickPotion() {
  AudioEngine.ensure(); if (!inGame || isDead) return;
  if (isWebSealed("potion")) { showToast("🕸️ 藥水按鈕被蛛網封住了！"); return; }
  const now = performance.now();
  if (now < potionCdEndAt) {
    showToast(`⏳ 藥水冷卻中（${((potionCdEndAt - now) / 1000).toFixed(1)}s）`);
    return;
  }
  if (playerStunMs > 0) { showToast(`💫 暈眩中，剩餘 ${(playerStunMs / 1000).toFixed(1)}s 無法使用藥水！`); return; }
  const pid = getBestQuickPotionId(); if (!pid) { showToast("沒有可用的生命藥水！"); return; }
  if (state.hp >= state.maxHp) { showToast("生命值已滿，不需要使用藥水。"); return; }
  potionCdEndAt = now + POTION_CD_MS;
  const p = POTIONS[pid]; state.potions[pid]--;
  const prev = state.hp; state.hp = Math.min(state.maxHp, state.hp + getPotionHealAmount());
  AudioEngine.playHeal();
  const mf = document.getElementById("mine-frame"); if (mf) { mf.classList.add("heal-flash"); setTimeout(() => mf.classList.remove("heal-flash"), 420); }
  showToast(`🧪 使用 ${p.name}，恢復 +${Math.round(state.hp - prev)} HP (40%)`);
  updateHUD(); updateRageAndHpAuras(); saveState();
}

function updateHUD() {
  const st = getHeroStats(); state.maxHp = st.maxHp; if (state.hp > state.maxHp) state.hp = state.maxHp;
  document.getElementById("hud-lv-pill").textContent = "Lv." + state.level;
  document.getElementById("hud-hp-fill").style.width = Math.max(0, Math.min(100, (state.hp / state.maxHp) * 100)) + "%";
  document.getElementById("hud-hp-text").textContent = `${Math.round(state.hp)} / ${state.maxHp}`;
  const rage = getNormalizedRage(), rf = document.getElementById("hud-rage-fill");
  rf.style.width = rage + "%"; rf.classList.toggle("ready", rage >= CYCLONE_RAGE_COST && rage < MAX_RAGE); rf.classList.toggle("full", rage >= MAX_RAGE);
  document.getElementById("hud-rage-text").textContent = `怒氣 ${rage} / ${MAX_RAGE}`;
  document.getElementById("hud-exp-fill").style.width = Math.max(0, Math.min(100, (state.exp / state.expNeed) * 100)) + "%";
  document.getElementById("hud-exp-text").textContent = `EXP ${state.exp} / ${state.expNeed}`;

  const th = FLOOR_THEMES[currentFloorIdx];
  document.getElementById("hud-floor-name").textContent = inDungeon
    ? `【${DUNGEON_TIERS[dungeonTier].name}】Lv.${dungeonLevel}・${dungeonFloor}/${getDungeonMaxFloors(dungeonTier)}層`
    : `${currentDepth}m ${th.name}`;
  document.getElementById("hud-gold").textContent = state.gold;
  document.getElementById("hud-cd").textContent = `CD ${st.cd.toFixed(2)}s`;

  if (inDungeon) {
    const rem = Math.max(0, dungeonFloorTotalVeins - dungeonVeinsBroken);
    document.getElementById("hud-next").textContent = (dungeonStairsSpawned ? "🪜已現・" : "") + `靜止礦${rem}/${dungeonFloorTotalVeins}`;
  } else {
    const pu = getPushUpState();
    document.getElementById("hud-next").textContent = pu.ready ? "⬇️點箭頭+10m" : (pu.emptyCols.length > 0 ? `需清${pu.monsterCount}怪` : `直排空→+10m`);
  }

  const cs = document.getElementById("hud-chest-status");
  if (inDungeon && dungeonHasChest) {
    cs.classList.remove("hidden", "unlocked");
    if (dungeonChestOpened) cs.textContent = "🎁 本層寶箱已開啟";
    else if (dungeonFloorHasKey) { cs.textContent = "🔑 已持鑰匙・點擊寶箱開啟!"; cs.classList.add("unlocked"); }
    else cs.textContent = dungeonKeySpawned ? "🔑 鑰匙已現身，快拾取!" : "🔒 本層有華麗寶箱（尋鑰匙中）";
  } else cs.classList.add("hidden");

  const used = countBagUsedSlots(), capEl = document.getElementById("hud-bag-cap");
  if (capEl) { capEl.textContent = `${used}/${BAG_MAX_SLOTS}`; capEl.classList.toggle("full", used >= BAG_MAX_SLOTS); }
  const b = document.getElementById("hud-bag-badge");
  if (state.unreadBag > 0) { b.textContent = state.unreadBag; b.classList.remove("hidden"); } else b.classList.add("hidden");
  updateQuickPotionBtn();
  syncVillageBtnState();
}


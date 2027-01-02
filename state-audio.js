"use strict";
const MAX_PLAYER_LEVEL = 60;

/* =====================================================================
 *  1. ASSETS & CONSTANTS
 * ===================================================================== */
const SAVE_KEY = "abyss_rising_release_v1_save";
const START_LEVEL = 1;
const ROWS = 8;
const COLS = 5;

const BAG_MAX_SLOTS = 25;
const WAREHOUSE_MAX_SLOTS = 40;
const POTION_MAX_CARRY = 10;
const POTION_HEAL_PCT = 0.40;

const SKILL_SCROLLS = {
  cyclone:   { id: "cyclone",   name: "技能卷：旋風斬", skillKey: "cyclone",   reqLv: 5,  rageCost: 40, price: 1000,  color: "#fde047", desc: "橫掃 3×3 範圍，造成 1.5 倍攻擊力傷害（畫圈施放）。" },
  ichimonji: { id: "ichimonji", name: "技能卷：一文字斬", skillKey: "ichimonji", reqLv: 10, rageCost: 50, price: 5000,  color: "#7dd3fc", desc: "貫穿整排 5 格，造成 2.0 倍攻擊力傷害（水平橫斬施放）。" },
  parry:     { id: "parry",     name: "技能卷：招架",     skillKey: "parry",     reqLv: 15, rageCost: 30, price: 20000, color: "#67e8f9", desc: "0.5 秒內減傷 70% 並於受擊時回復 10 怒氣（畫倒 V 施放）。" },
};
const SKILL_UNLOCK_LV = { cyclone: 5, ichimonji: 10, parry: 15 };
const PICKAXE_TIERS = {
  1: { tier: 1, name: "銅礦十字鎬", atk: 0,  aspd: 0,    price: 0,    rarity: "common",    color: "#e2e8f0" },
  2: { tier: 2, name: "精鐵十字鎬", atk: 8,  aspd: 0.06, price: 5000,  rarity: "uncommon",  color: "#4ade80" },
  3: { tier: 3, name: "銀紋十字鎬", atk: 18, aspd: 0.13, price: 20000, rarity: "rare",      color: "#38bdf8" },
  4: { tier: 4, name: "血鋼十字鎬", atk: 32, aspd: 0.21, price: 0,    rarity: "legendary", color: "#fb923c" },
  5: { tier: 5, name: "秘銀聖鎬",   atk: 50, aspd: 0.30, price: 0,    rarity: "ancient",   color: "#fb7185" },
};


const MAX_RAGE = 100;
const CYCLONE_RAGE_COST = 40;
const ICHIMONJI_RAGE_COST = 50;
const PARRY_RAGE_COST = 30;
const PARRY_DURATION_MS = 500;
const PARRY_REDUCTION = 0.70;
const PARRY_REFUND_RAGE = 10;

const PUSH_UP_DEPTH_STEP = 10;
const PUSH_UP_MONSTER_RATE = 0.08;
const PUSH_UP_PORTAL_RATE = 0.10;
const PUSH_UP_GUARD_MS = 450;

const VEIN_NO_DROP_RATE_BASE = 0.50;
const VEIN_DYNAMITE_DROP_RATE = 0.025;
const ITEM_DROP_RATE_MULT = 0.45;
const ITEM_QUALITY_MULT = 0.70;
const ELITE_MINIBOSS_EQUIP_DROP_MULT = 1.20;
const MONSTER_STRENGTH_MULT = 1.50;
const BOSS_DMG_MULT = 1.20;

const DUNGEON_PORTAL_RATE = (1 / 300) * 1.3 * 1.2 * 1.5;
const DUNGEON_INIT_MONSTER_CAP = 3;
const DUNGEON_CHEST_SPAWN_RATE = 0.65;

const RELIC_DROP_RATE_BASE = 0.003 * ITEM_DROP_RATE_MULT;
const BOSS_RELIC_DROP_RATE = 0.28 * ITEM_DROP_RATE_MULT;
const WILD_MINIBOSS_SPAWN_RATE = 0.0055;
const WILD_MINIBOSS_EQUIP_RATE = 0.14 * ITEM_DROP_RATE_MULT * ELITE_MINIBOSS_EQUIP_DROP_MULT;
const WILD_MINIBOSS_RELIC_RATE = 0.09 * ITEM_DROP_RATE_MULT;
const WILD_MINIBOSS_RECIPE_RATE = 0.10 * ITEM_DROP_RATE_MULT;
const RECIPE_DROP_RATE = 0.05 * ITEM_DROP_RATE_MULT;
const POTION_DROP_RATE = 0.09 * ITEM_DROP_RATE_MULT;
const HERB_DROP_RATE = 0.36 * ITEM_DROP_RATE_MULT;
const ELITE_FLAME_CHARGE_RATE = 0.55;
const CHARGE_DIRS = [
  { dr: 1, dc: 0, arrow: "↓", name: "下方" },
  { dr: 0, dc: -1, arrow: "←", name: "左方" },
  { dr: 0, dc: 1, arrow: "→", name: "右方" },
];

const VEIN_IMAGES = {
  1: "https://i.ibb.co/3mGdrMw1/1.png",
  2: "https://i.ibb.co/dJDfwpvS/2.png",
  3: "https://i.ibb.co/zTKgy2G1/3.png",
  4: "https://i.ibb.co/DfDBWJ54/4.png",
  5: "https://i.ibb.co/SwLZNrzg/5.png",
};

const ORE_IMAGES = {
  dirt:    "https://i.ibb.co/BvBZVqn/image.png",
  stone:   "https://i.ibb.co/WNv697V2/image.png",
  copper:  "https://i.ibb.co/p6jSgwHk/image.png",
  iron:    "https://i.ibb.co/jZqMhK6b/image.png",
  silver:  "https://i.ibb.co/8g0CDBq6/image.png",
  gold:    "https://i.ibb.co/cXkXCBMr/image.png",
  blood:   "https://i.ibb.co/BHMP4YLj/image.png",
  mithril: "https://i.ibb.co/VYj189QX/image.png",
  diamond: "https://i.ibb.co/6JNfLqZt/image.png",
};

function svgDataUri(svg) {
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const FALLBACK_BAG_SVG = svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect x="4" y="4" width="88" height="88" rx="18" fill="#efe0c6" stroke="#7a5230" stroke-width="3"/><rect x="20" y="28" width="56" height="50" rx="14" fill="#8b5229" stroke="#4a2810" stroke-width="3"/><rect x="34" y="54" width="28" height="16" rx="5" fill="#eab308"/></svg>`);
const FALLBACK_FORGE_SVG = svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect x="4" y="4" width="88" height="88" rx="18" fill="#ebd9be" stroke="#7a5230" stroke-width="3"/><path d="M16 56 H80 L70 66 H58 L62 78 H34 L38 66 H26 Z" fill="#475569" stroke="#1e293b" stroke-width="3"/></svg>`);
const FALLBACK_WAREHOUSE_SVG = svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect x="12" y="34" width="72" height="48" rx="7" fill="#6b3d1e" stroke="#2d1709" stroke-width="3.5"/><path d="M12 36 Q12 18 48 18 Q84 18 84 36 Z" fill="#8c5025" stroke="#2d1709" stroke-width="3.5"/><rect x="12" y="36" width="72" height="7" fill="#f59e0b" stroke="#451a03" stroke-width="2"/><rect x="40" y="39" width="16" height="16" rx="3" fill="#fde047" stroke="#78350f" stroke-width="2"/></svg>`);
const FALLBACK_MERCHANT_SVG = svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect x="14" y="42" width="68" height="40" rx="6" fill="#5b3419" stroke="#2d1709" stroke-width="3"/><path d="M8 42 L18 22 H78 L88 42 Z" fill="#dc2626" stroke="#450a0a" stroke-width="3"/><circle cx="48" cy="64" r="9" fill="#facc15" stroke="#78350f" stroke-width="2"/></svg>`);
const FALLBACK_VILLAGE_SVG = svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect x="4" y="4" width="88" height="88" rx="18" fill="#dff3ff" stroke="#7a5230" stroke-width="3"/><rect x="24" y="48" width="48" height="28" fill="#f5e6ca" stroke="#5e3a1c" stroke-width="2.5"/><path d="M16 50 L48 24 L80 50 Z" fill="#c2410c"/></svg>`);
const FALLBACK_LOBBY_BG_SVG = svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 960" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b263b"/><stop offset="0.6" stop-color="#4e3928"/><stop offset="1" stop-color="#1b130d"/></linearGradient></defs><rect width="600" height="960" fill="url(#g)"/><ellipse cx="300" cy="480" rx="110" ry="125" fill="#120c09" stroke="#6c4d35" stroke-width="18"/></svg>`);

const INGOT_IMAGES = {
  copperIngot:  "https://i.ibb.co/q3hTv7pb/image.png",
  ironIngot:    "https://i.ibb.co/hxZBtGcm/image-3f3e9155.png",
  silverIngot:  "https://i.ibb.co/WpgR5jdk/image-bb4df9d4.png",
  goldIngot:    "https://i.ibb.co/N6gnbFBc/image-5ffd9839.png",
  bloodIngot:   "https://i.ibb.co/QjcPZwzZ/image-87bcc993.png",
  mithrilIngot: "https://i.ibb.co/8gty6TKX/image-f84faae.png",
};

const UI_ICONS = {
  heroWalk:   "https://i.ibb.co/Hfb0rdg3/image.png",
  heroStatic: "https://i.ibb.co/Y4kggR0g/image.png",
  bag:        "https://i.ibb.co/RG9trKSV/image.png",
  forge:      "https://i.ibb.co/Ps2ncC1X/image.png",
  warehouse:  "https://i.ibb.co/SDSrzsT3/image.png",
  merchant:   "https://i.ibb.co/gbqj3S60/image.png",
  village:    "https://i.ibb.co/d0KvRLRj/image.png",
  goldBag:    "https://i.ibb.co/0yWctRPn/image.png",
  lobbyBg:    "https://i.ibb.co/Tq8YZckN/1080.png",
  lobbyLogo:  "https://i.ibb.co/LzkHbdMJ/LOGO.png",
  gameLogo:   "https://i.ibb.co/TBWDVRtS/LOGO.png",
  titleBg:    "https://i.ibb.co/sJkjt61N/image.jpg",
};

const ORES = {
  dirt:    { id: "dirt",    name: "泥土", rarity: "common",    value: 2,  mat: "dirt",    img: ORE_IMAGES.dirt },
  stone:   { id: "stone",   name: "石礦", rarity: "common",    value: 3,  mat: "stone",   img: ORE_IMAGES.stone },
  copper:  { id: "copper",  name: "銅礦", rarity: "common",    value: 6,  mat: "metal",   img: ORE_IMAGES.copper },
  iron:    { id: "iron",    name: "鐵礦", rarity: "uncommon",  value: 10, mat: "metal",   img: ORE_IMAGES.iron },
  silver:  { id: "silver",  name: "銀礦", rarity: "rare",      value: 18, mat: "metal",   img: ORE_IMAGES.silver },
  gold:    { id: "gold",    name: "金礦", rarity: "rare",      value: 28, mat: "metal",   img: ORE_IMAGES.gold },
  blood:   { id: "blood",   name: "血礦", rarity: "ancient", value: 90, mat: "crystal", img: ORE_IMAGES.blood },
  mithril: { id: "mithril", name: "秘銀", rarity: "legendary",      value: 52, mat: "metal",   img: ORE_IMAGES.mithril },
  diamond: { id: "diamond", name: "鑽石", rarity: "legendary", value: 90, mat: "crystal", img: ORE_IMAGES.diamond },
};

const INGOTS = {
  copperIngot:  { id: "copperIngot",  name: "銅錠",   value: 22,  color: "#d97745", req: { copper: 2, stone: 1 } },
  ironIngot:    { id: "ironIngot",    name: "鐵錠",   value: 36,  color: "#94a3b8", req: { iron: 2, copper: 1 } },
  silverIngot:  { id: "silverIngot",  name: "銀錠",   value: 62,  color: "#e2e8f0", req: { silver: 2, iron: 1 } },
  goldIngot:    { id: "goldIngot",    name: "金錠",   value: 95,  color: "#facc15", req: { gold: 3 } },
  mithrilIngot: { id: "mithrilIngot", name: "秘銀錠", value: 110, color: "#67e8f9", req: { mithril: 3, diamond: 1 } },
  bloodIngot:   { id: "bloodIngot",   name: "血鋼錠", value: 245, color: "#e11d48", req: { blood: 4, diamond: 2 } },
};

const POTIONS = {
  small: { id: "small", name: "小型生命藥水", heal: 45,  value: 15, rarity: "common",   color: "#fb7185" },
  med:   { id: "med",   name: "中型生命藥水", heal: 110, value: 38, rarity: "uncommon", color: "#f43f5e" },
  large: { id: "large", name: "高級生命藥水", heal: 260, value: 85, rarity: "rare",     color: "#e11d48" },
};

const HERBS = {
  small: { id: "small", name: "止血藥草", heal: 30,  rarity: "common",   color: "#4ade80" },
  med:   { id: "med",   name: "癒合藥草", heal: 75,  rarity: "uncommon", color: "#22c55e" },
  large: { id: "large", name: "聖療藥草", heal: 170, rarity: "rare",     color: "#10b981" },
};

const RARITIES = {
  common:    { id: "common",    name: "普通", order: 0, mult: 1.0,  color: "#e2e8f0" },
  uncommon:  { id: "uncommon",  name: "精良", order: 1, mult: 1.25, color: "#4ade80" },
  rare:      { id: "rare",      name: "稀有", order: 2, mult: 1.55, color: "#38bdf8" },
  epic:      { id: "epic",      name: "史詩", order: 3, mult: 1.95, color: "#facc15" },
  legendary: { id: "legendary", name: "傳奇", order: 4, mult: 2.5,  color: "#fb923c" },
  ancient:   { id: "ancient",   name: "遠古", order: 5, mult: 3.15, color: "#fb7185" },
};

/* Companion pets: 3 types. Pets live in the props ("道具") bag tab, each
   pet takes 1 slot and never stacks; only the pet equipped in the
   character pet slot is active. Pet damage is rolled per pet inside its
   rarity range with a weighted die biased toward the low end. */
const PET_TYPES = {
  buff:    { id: "buff",    name: "強化型", icon: "🐲", img: "https://i.ibb.co/LdxdMD0Z/image.png", petName: "熊太", effect: "人物傷害 +20%" },
  heal:    { id: "heal",    name: "回復型", icon: "🦌", img: "https://i.ibb.co/1GYyJbQr/image.png", petName: "綠靈", effect: "戰鬥時每秒回復 5% 血量" },
  support: { id: "support", name: "輔助型", icon: "🐢", img: "https://i.ibb.co/HDnfBLY6/image.png", petName: "水水", effect: "減少人物所受傷害 20%" },
};
function petIconHtml(type, cls = "pet-icon-img") {
  const def = PET_TYPES[type] || PET_TYPES.buff;
  return `<img class="${cls}" src="${def.img}" alt="" draggable="false" onerror="this.outerHTML='<span class=\'pet-icon-fallback\'>${def.icon}</span>'" />`;
}
const PET_DMG_RANGE_BY_RARITY = {
  common: [0.10, 0.15], uncommon: [0.16, 0.23], rare: [0.24, 0.32],
  epic: [0.29, 0.37], legendary: [0.33, 0.41], ancient: [0.42, 0.50],
};
function rollPetDamagePct(rarity) {
  const [lo, hi] = PET_DMG_RANGE_BY_RARITY[rarity] || PET_DMG_RANGE_BY_RARITY.common;
  // Weighted die: values near the top of the range are rarer.
  return lo + (hi - lo) * Math.pow(Math.random(), 1.6);
}
function petDamagePct(pet) {
  if (!pet) return 0;
  if (Number.isFinite(pet.dmgPct)) return pet.dmgPct;
  const range = PET_DMG_RANGE_BY_RARITY[pet.rarity] || PET_DMG_RANGE_BY_RARITY.common;
  return range[0];
}
function makePet(type, rarity, dmgPct) {
  const def = PET_TYPES[type] || PET_TYPES.buff;
  const rar = RARITIES[rarity] ? rarity : "common";
  return { type: def.id, rarity: rar, name: def.petName,
           dmgPct: Number.isFinite(dmgPct) ? dmgPct : rollPetDamagePct(rar) };
}
function getEquippedPet() {
  const pet = state.equippedPet;
  return (pet && PET_TYPES[pet.type] && RARITIES[pet.rarity]) ? pet : null;
}
function petBagList() { return Array.isArray(state.petBag) ? state.petBag : (state.petBag = []); }
function canAddPetToBag() {
  // Pets share the props tab capacity; each pet is its own slot.
  return countBagTabUsedSlots("props") < BAG_MAX_SLOTS;
}
function addPetToBag(pet) {
  if (!pet || !canAddPetToBag()) return false;
  petBagList().push(makePet(pet.type, pet.rarity, pet.dmgPct));
  return true;
}
function removePetFromBagAt(index) {
  const list = petBagList();
  if (index < 0 || index >= list.length) return null;
  return list.splice(index, 1)[0];
}

const ITEM_TYPES = {
  weapon: "武器", helmet: "頭盔", armor: "護甲", gloves: "手套",
  pants: "護腿", boots: "鞋子", ring: "戒指",
};
const WEAR_SLOT_NAMES = {
  weapon: "武器", helmet: "頭盔", armor: "護甲", gloves: "手套",
  pants: "護腿", boots: "鞋子", ring1: "戒指1", ring2: "戒指2",
};
const SLOT_LINE_SVGS = {
  weapon: `<svg class="empty-slot-svg" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M38 10 L18 30"/><path d="M38 10 L35 16 L21 30"/><path d="M38 10 L32 13 L18 27"/><path d="M13 25 L23 35"/><path d="M16 32 L10 38"/><circle cx="9.5" cy="38.5" r="1.8"/></svg>`,
  helmet: `<svg class="empty-slot-svg" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 26 C11 16 16.8 10 24 10 C31.2 10 37 16 37 26 L37 33 L29 33 L29 27 C29 24.5 26.8 23 24 23 C21.2 23 19 24.5 19 27 L19 33 L11 33 Z"/><path d="M24 10 L24 23"/><path d="M11 26 L37 26"/></svg>`,
  armor:  `<svg class="empty-slot-svg" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 10 L10 14 L12 22 L16 20 L16 38 L32 38 L32 20 L36 22 L38 14 L32 10 L28 13 C26.8 14.2 25.4 14.8 24 14.8 C22.6 14.8 21.2 14.2 20 13 Z"/><path d="M16 24 L32 24"/><path d="M24 15 L24 38"/></svg>`,
  gloves: `<svg class="empty-slot-svg" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 24 L17 13 C17 11.3 19.5 11.3 19.5 13 L19.5 21"/><path d="M19.5 20 L19.5 10.5 C19.5 8.8 22.5 8.8 22.5 10.5 L22.5 20"/><path d="M22.5 20 L22.5 11 C22.5 9.3 25.5 9.3 25.5 11 L25.5 21"/><path d="M25.5 21 L25.5 13.5 C25.5 11.8 28.5 11.8 28.5 13.5 L28.5 24"/><path d="M28.5 24 L31.5 21 C32.8 19.8 34.8 21.6 33.4 23.2 L29 29 L29 36 C29 37.2 28 38 26.8 38 L18.2 38 C17 38 16 37.2 16 36 L16 24 C16 23 16.5 22.4 17 22"/></svg>`,
  pants:  `<svg class="empty-slot-svg" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 10 L34 10 L36 38 L27 38 L24 22 L21 38 L12 38 Z"/><path d="M14 15 L34 15"/></svg>`,
  boots:  `<svg class="empty-slot-svg" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 11 L26 11 L26 27 L36 30 C37.8 30.6 38.5 32.2 38 34 L37.5 36 L14 36 L14 29 L16 26 Z"/><path d="M14 32.5 L38 32.5"/><path d="M16 17 L26 17"/></svg>`,
  ring:   `<svg class="empty-slot-svg" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="27" r="10.5"/><circle cx="24" cy="27" r="7.2"/><polygon points="24,9 29,14 24,18.5 19,14"/></svg>`,
};
SLOT_LINE_SVGS.ring1 = SLOT_LINE_SVGS.ring;
SLOT_LINE_SVGS.ring2 = SLOT_LINE_SVGS.ring;

const SLOT_ICONS = {
  weapon: "⚔️", helmet: "🪖", armor: "🦺", gloves: "🧤",
  pants: "👖", boots: "🥾", ring: "💍", ring1: "💍", ring2: "💍",
};
const RELIC_LORE = {
  weapon: "「歷經千載沉睡的王權之刃，鋒芒重現，萬邪辟易。」",
  helmet: "「曾為古國統御者加冕的聖冠，餘暉至今令群星低首。」",
  armor:  "「銘刻失落誓言的皇家重鎧，不朽輝光守護著承繼之人。」",
  gloves: "「執掌深淵秘力的遠古護手，每一擊皆迴盪著王者號令。」",
  pants:  "「穿越漫長歲月的殿堂脛甲，穩如磐石，氣度凜然。」",
  boots:  "「踏碎虛空塵埃的疾影聖靴，行過之處金輝留痕。」",
  ring:   "「封印著古代王室誓約的星辰戒，於此刻再度為你而耀。」",
};
function slotToType(slot) {
  return (slot === "ring1" || slot === "ring2" || slot === "ring") ? "ring" : slot;
}

const EQUIP_TIER_IMAGES = {
  gloves: {
    1: "https://i.ibb.co/1YPpL12q/1.png",
    2: "https://i.ibb.co/V0MYKwNK/2.png",
    3: "https://i.ibb.co/MkczkMZD/3.png",
    4: "https://i.ibb.co/fdWf5dnf/4.png",
    5: "https://i.ibb.co/GwTzdd6/5.png",
  },
  ring: {
    1: "https://i.ibb.co/rKJ9ffCf/1.png",
    2: "https://i.ibb.co/HL8L47Vw/2.png",
    3: "https://i.ibb.co/kg0NGgkX/3.png",
    4: "https://i.ibb.co/wTv4V6b/4.png",
    5: "https://i.ibb.co/5xFsK2vy/5.png",
  },
  shield: {
    1: "https://i.ibb.co/HLKBdSnR/1.png",
    2: "https://i.ibb.co/ynRnVn02/2.png",
    3: "https://i.ibb.co/WvkmsYjf/3.png",
    4: "https://i.ibb.co/yFdtThFg/4.png",
    5: "https://i.ibb.co/NndjbDzr/5.png",
  },
  armor: {
    1: "https://i.ibb.co/hxrM5kK2/1.png",
    2: "https://i.ibb.co/c9T04V6/2.png",
    3: "https://i.ibb.co/Qjbj6hk0/3.png",
    4: "https://i.ibb.co/b5SM1rqS/4.png",
    5: "https://i.ibb.co/Kc7vFVNh/5.png",
  },
  boots: {
    1: "https://i.ibb.co/5dhbpWj/1.png",
    2: "https://i.ibb.co/sBSkCz2/2.png",
    3: "https://i.ibb.co/W98pMpX/3.png",
    4: "https://i.ibb.co/LDQ6xnW3/4.png",
    5: "https://i.ibb.co/jvzYTQwm/5.png",
  },
  pants: {
    1: "https://i.ibb.co/xKF1gG0G/1.png",
    2: "https://i.ibb.co/JF8wj4n1/2.png",
    3: "https://i.ibb.co/KjhmvMLp/3.png",
    4: "https://i.ibb.co/qL183Qqq/4.png",
    5: "https://i.ibb.co/S7Ddgmsh/5.png",
  },
  helmet: {
    1: "https://i.ibb.co/PvByymqv/1.png",
    2: "https://i.ibb.co/ksds2zGC/2.png",
    3: "https://i.ibb.co/4nZp7P9g/3.png",
    4: "https://i.ibb.co/4RNP8dL4/4.png",
    5: "https://i.ibb.co/3ynHNnjj/5.png",
  },
  weapon: {
    1: "https://i.ibb.co/jP7dfrR2/1.png",
    2: "https://i.ibb.co/62z7Wz8/2.png",
    3: "https://i.ibb.co/rRZg1kLx/3.png",
    4: "https://i.ibb.co/99bfL9Ny/4.png",
    5: "https://i.ibb.co/8LQPLp6Q/5.png",
  },
  amulet: {
    1: "https://i.ibb.co/GQwgp5vm/1.png",
    2: "https://i.ibb.co/TxBS1T6k/2.png",
    3: "https://i.ibb.co/kVYstvsx/3.png",
    4: "https://i.ibb.co/q3ghPjqS/4.png",
    5: "https://i.ibb.co/B2H4WFsW/5.png",
  },
};


const EQUIP_TIER_REQ_LV = { 1: 1, 2: 11, 3: 21, 4: 31, 5: 41 };
const EQUIP_TIER_BASE_LV = { 1: 5, 2: 15, 3: 25, 4: 35, 5: 45 };
const EQUIP_RARITY_REQ_OFFSET = { common: 0, uncommon: 1, rare: 2, epic: 3, legendary: 5, ancient: 7 };
function getEquipTierReqLv(eqOrTier) {
  if (eqOrTier && typeof eqOrTier === "object" && Number(eqOrTier.reqLv) > 0) return Math.max(1, Math.min(50, Math.round(eqOrTier.reqLv)));
  const tier = typeof eqOrTier === "number" ? eqOrTier : (eqOrTier?.stage || getEquipTierForLevel(eqOrTier?.level || 1));
  const base = EQUIP_TIER_REQ_LV[Math.max(1, Math.min(5, tier))] || 1;
  if (typeof eqOrTier === "number" || !eqOrTier) return base;
  const offset = EQUIP_RARITY_REQ_OFFSET[eqOrTier.rarity] || 0;
  return Math.max(1, Math.min(50, base + offset));
}
function getEquipTier(eq) {
  if (!eq) return 1;
  return eq.stage || getEquipTierForLevel(eq.level || 1);
}

function renderEquipReqLvHTML(eq, prefix = "需 Lv.") {
  const reqLv = getEquipTierReqLv(eq);
  const ok = state.level >= reqLv;
  return `<span style="color:${ok ? '#86efac' : '#f87171'};font-weight:900;">${prefix}${reqLv}${ok ? '' : '（等級不足）'}</span>`;
}

function getEquipTierForLevel(level) {
  const lv = Math.max(1, Number(level) || 1);
  if (lv <= 10) return 1;
  if (lv <= 20) return 2;
  if (lv <= 30) return 3;
  if (lv <= 40) return 4;
  return 5;
}

function getEquipImageUrl(eq) {
  if (!eq) return null;
  const rawSlot = eq.slot || "";
  const type = slotToType(rawSlot);
  const tier = getEquipTierForLevel(eq.level);
  if (type === "armor" && (rawSlot === "shield" || (eq.atk || 0) === 0 && (eq.def || 0) > 0 && (eq.hp || 0) === 0)) {
    return EQUIP_TIER_IMAGES.shield[tier];
  }
  const pool = EQUIP_TIER_IMAGES[type] || EQUIP_TIER_IMAGES[rawSlot];
  return pool ? pool[tier] : null;
}

function renderEquipIconHTML(eq, imgClass = "inv-slot-img", fallbackSize = 30) {
  const type = slotToType(eq.slot);
  const fb = SLOT_ICONS[type] || "⚔️";
  const url = getEquipImageUrl(eq);
  if (!url) return `<span class="inv-slot-emoji" style="font-size:${fallbackSize}px;">${fb}</span>`;
  return `<img class="${imgClass}" src="${url}" alt="${eq.name || ITEM_TYPES[type] || "裝備"}" draggable="false" onerror="this.onerror=null;this.replaceWith(Object.assign(document.createElement('span'),{className:'inv-slot-emoji',textContent:'${fb}'}));" />`;
}


const DUNGEON_TIERS = {
  normal: { id: "normal", name: "一般", maxFloors: 3, bossFloors: [3],       lvAdd: 2, weight: 60, hpMult: 1.0,  atkMult: 1.0,  expMult: 1.0,  goldMult: 1.0,  eqMult: 1.0,  relicMult: 1.0,  bonusEqChance: 0.00, themeClass: "theme-dungeon-normal" },
  elite:  { id: "elite",  name: "菁英", maxFloors: 5, bossFloors: [5],       lvAdd: 5, weight: 28, hpMult: 1.35, atkMult: 1.25, expMult: 1.55, goldMult: 1.55, eqMult: 1.32, relicMult: 1.50, bonusEqChance: 0.22, themeClass: "theme-dungeon-elite" },
  abyss:  { id: "abyss",  name: "深淵", maxFloors: 7, bossFloors: [3, 5, 7], lvAdd: 8, weight: 12, hpMult: 1.85, atkMult: 1.55, expMult: 2.35, goldMult: 2.35, eqMult: 1.65, relicMult: 2.15, bonusEqChance: 0.38, themeClass: "theme-dungeon-abyss" },
};
function getDungeonMaxFloors(tier = dungeonTier) { return (DUNGEON_TIERS[tier] && DUNGEON_TIERS[tier].maxFloors) || 3; }
function isDungeonBossFloor(tier = dungeonTier, floor = dungeonFloor) {
  const bf = (DUNGEON_TIERS[tier] && DUNGEON_TIERS[tier].bossFloors) || [3];
  return bf.includes(floor);
}

const FLOOR_4_ORE_WEIGHTS = { iron: 14, silver: 14, gold: 16, mithril: 20, diamond: 16, blood: 10 };
const FLOOR_THEMES = [
  { idx: 0, startDepth: 0,   name: "地表淺層", themeClass: "theme-0", bannerTitle: "0M 地表淺層", bannerSub: "礦脈 Lv.1～2・怪 Lv.1～2", veinLv: [1,1,2], monsterLv: [1,2], hpScale: 1.00, atkScale: 1.00, oreWeights: { dirt: 34, stone: 34, copper: 26, iron: 6 }, monsterRate: 0.12, specialRate: 0.16, monsters: ["slime","bat"], miniBoss: "mineBehemoth" },
  { idx: 1, startDepth: 100, name: "銅鐵礦道", themeClass: "theme-1", bannerTitle: "100M 銅鐵礦道", bannerSub: "礦脈 Lv.1～3・怪 Lv.3～4", veinLv: [1,2,2,3], monsterLv: [3,4], hpScale: 1.06, atkScale: 1.04, oreWeights: { dirt: 16, stone: 28, copper: 28, iron: 16, silver: 8, gold: 4 }, monsterRate: 0.144, specialRate: 0.16, monsters: ["slime","goblin","beetle","speedImp"], miniBoss: "copperGolem" },
  { idx: 2, startDepth: 200, name: "赤血深窟", themeClass: "theme-2", bannerTitle: "200M 赤血深窟", bannerSub: "礦脈 Lv.2～4・怪 Lv.5～7", veinLv: [2,3,3,4], monsterLv: [5,7], hpScale: 1.18, atkScale: 1.12, oreWeights: { stone: 24, copper: 18, iron: 24, silver: 12, gold: 10, mithril: 9, blood: 3 }, monsterRate: 0.168, specialRate: 0.17, monsters: ["goblin","beetle","wraith","speedImp","ironGuard","pyroMage"], miniBoss: "bloodLord" },
  { idx: 3, startDepth: 300, name: "秘銀晶層", themeClass: "theme-3", bannerTitle: "300M 秘銀晶層", bannerSub: "礦脈 Lv.3～5・怪 Lv.10～13", veinLv: [3,3,4,4,5], monsterLv: [10,13], hpScale: 1.32, atkScale: 1.24, oreWeights: { stone: 14, iron: 22, silver: 16, gold: 14, mithril: 14, diamond: 12, blood: 8 }, monsterRate: 0.18, specialRate: 0.18, monsters: ["beetle","wraith","golem","ironGuard","arcMage","hexWitch"], miniBoss: "mithrilSentinel" },
  { idx: 4, startDepth: 400, name: "深淵聖核", themeClass: "theme-4", bannerTitle: "400M 深淵聖核", bannerSub: "礦脈 Lv.4～5・怪 Lv.17～22", veinLv: [4,4,5,5], monsterLv: [17,22], hpScale: 1.52, atkScale: 1.38, oreWeights: FLOOR_4_ORE_WEIGHTS, monsterRate: 0.204, specialRate: 0.19, monsters: ["wraith","golem","pyroMage","hexWitch","frostWitch"], miniBoss: "abyssWarden" },
  { idx: 5, startDepth: 500, name: "燼火熔層", themeClass: "theme-5", bannerTitle: "500M 燼火熔層", bannerSub: "礦脈 Lv.4～5・怪 Lv.28～31", veinLv: [4,4,5,5], monsterLv: [28,31], hpScale: 1.78, atkScale: 1.56, oreWeights: { iron: 12, silver: 12, gold: 16, mithril: 18, diamond: 18, blood: 12 }, monsterRate: 0.21, specialRate: 0.19, monsters: ["emberGolem","wraith","golem"], miniBoss: "emberColossus" },
  { idx: 6, startDepth: 600, name: "冥淵凍域", themeClass: "theme-6", bannerTitle: "600M 冥淵凍域", bannerSub: "礦脈 Lv.4～5・怪 Lv.35～39", veinLv: [4,4,5,5], monsterLv: [35,39], hpScale: 2.38, atkScale: 2.02, oreWeights: { iron: 10, silver: 10, gold: 16, mithril: 16, diamond: 20, blood: 14 }, monsterRate: 0.215, specialRate: 0.19, monsters: ["frostWraith","emberGolem"], miniBoss: "frostScythe" },
  { idx: 7, startDepth: 700, name: "虛空星廊", themeClass: "theme-7", bannerTitle: "700M 虛空星廊", bannerSub: "礦脈 Lv.4～5・怪 Lv.43～47", veinLv: [4,4,5,5], monsterLv: [43,47], hpScale: 2.95, atkScale: 2.42, oreWeights: { iron: 8, silver: 8, gold: 14, mithril: 14, diamond: 22, blood: 16 }, monsterRate: 0.22, specialRate: 0.19, monsters: ["voidHunter","frostWraith"], miniBoss: "voidArchon" },
  { idx: 8, startDepth: 800, name: "混沌終焉", themeClass: "theme-8", bannerTitle: "800M 混沌終焉", bannerSub: "礦脈 Lv.4～5・怪 Lv.52～58", veinLv: [4,4,5,5], monsterLv: [52,58], hpScale: 3.65, atkScale: 2.90, oreWeights: { iron: 6, silver: 6, gold: 12, mithril: 12, diamond: 24, blood: 18 }, monsterRate: 0.225, specialRate: 0.19, monsters: ["chaosFiend","voidHunter"], miniBoss: "chaosOverlord" },
];

const MONSTERS = {
  slime:       { id: "slime",       name: "岩泥史萊姆", hp: 28,  atk: 5,  atkCd: 2.90, exp: 16,  gold: 12,  color: "#4ade80" },
  bat:         { id: "bat",         name: "穴影蝠",     hp: 24,  atk: 6,  atkCd: 1.70, exp: 18,  gold: 14,  color: "#a78bfa" },
  goblin:      { id: "goblin",      name: "礦坑哥布林", hp: 56,  atk: 11, atkCd: 1.95, exp: 32,  gold: 24,  color: "#84cc16" },
  beetle:      { id: "beetle",      name: "銅甲蟲",     hp: 78,  atk: 14, atkCd: 2.55, exp: 42,  gold: 32,  color: "#d97745" },
  wraith:      { id: "wraith",      name: "深層怨靈",   hp: 105, atk: 19, atkCd: 2.00, exp: 58,  gold: 46,  color: "#38bdf8" },
  golem:       { id: "golem",       name: "晶石魔像",   hp: 155, atk: 24, atkCd: 3.15, exp: 78,  gold: 66,  color: "#f472b6" },
  emberGolem:  { id: "emberGolem",  name: "燼火魔傀",   hp: 185, atk: 29, atkCd: 2.55, exp: 98,  gold: 82,  color: "#f97316" },
  frostWraith: { id: "frostWraith", name: "冥淵冰靈",   hp: 225, atk: 34, atkCd: 2.05, exp: 125, gold: 105, color: "#38bdf8" },
  voidHunter:  { id: "voidHunter",  name: "虛空獵手",   hp: 270, atk: 40, atkCd: 1.85, exp: 158, gold: 132, color: "#a855f7" },
  chaosFiend:  { id: "chaosFiend",  name: "混沌古魔",   hp: 340, atk: 48, atkCd: 2.25, exp: 205, gold: 175, color: "#e11d48" },
  speedImp:    { id: "speedImp",    name: "疾影刺妖",   hp: 44,  atk: 8,  atkCd: 1.25, exp: 30,  gold: 22,  color: "#2dd4bf", archetype: "speed" },
  ironGuard:   { id: "ironGuard",   name: "重鎧戰兵",   hp: 150, atk: 13, atkCd: 2.85, exp: 48,  gold: 36,  color: "#94a3b8", archetype: "warrior" },
  arcMage:     { id: "arcMage",     name: "奧術法師",   hp: 72,  atk: 15, atkCd: 2.60, exp: 52,  gold: 40,  color: "#60a5fa", archetype: "mage" },
  pyroMage:    { id: "pyroMage",    name: "炎爆術士",   hp: 74,  atk: 14, atkCd: 2.75, exp: 56,  gold: 42,  color: "#fb923c", archetype: "flameMage" },
  hexWitch:    { id: "hexWitch",    name: "封魔巫師",   hp: 68,  atk: 11, atkCd: 2.95, exp: 58,  gold: 44,  color: "#c084fc", archetype: "curser" },
  frostWitch:  { id: "frostWitch",  name: "遲緩術靈",   hp: 70,  atk: 10, atkCd: 2.85, exp: 54,  gold: 42,  color: "#38bdf8", archetype: "slower" },
};

const WILD_MINIBOSSES = {
  mineBehemoth:    { id: "mineBehemoth",    name: "礦脈巨獸",   hp: 180,  atk: 15, atkCd: 2.50, exp: 120,  gold: 95,   color: "#f59e0b" },
  copperGolem:     { id: "copperGolem",     name: "熔銅戰傀",   hp: 310,  atk: 23, atkCd: 2.40, exp: 210,  gold: 160,  color: "#ea580c" },
  bloodLord:       { id: "bloodLord",       name: "血晶獵主",   hp: 490,  atk: 32, atkCd: 2.20, exp: 330,  gold: 240,  color: "#e11d48" },
  mithrilSentinel: { id: "mithrilSentinel", name: "秘銀守望者", hp: 720,  atk: 42, atkCd: 2.15, exp: 480,  gold: 360,  color: "#38bdf8" },
  abyssWarden:     { id: "abyssWarden",     name: "深淵督軍",   hp: 1050, atk: 54, atkCd: 2.05, exp: 680,  gold: 520,  color: "#c084fc" },
  emberColossus:   { id: "emberColossus",   name: "燼火巨像",   hp: 1380, atk: 64, atkCd: 2.10, exp: 860,  gold: 660,  color: "#f97316" },
  frostScythe:     { id: "frostScythe",     name: "冥淵冰鐮",   hp: 1750, atk: 74, atkCd: 1.95, exp: 1080, gold: 820,  color: "#06b6d4" },
  voidArchon:      { id: "voidArchon",      name: "虛空執政官", hp: 2200, atk: 86, atkCd: 1.90, exp: 1350, gold: 1020, color: "#9333ea" },
  chaosOverlord:   { id: "chaosOverlord",   name: "混沌霸主",   hp: 2900, atk: 102,atkCd: 1.80, exp: 1750, gold: 1350, color: "#be123c" },
};

const BOSS_TEMPLATE = { id: "abyssBoss", name: "雷霆深淵魔龍", baseHp: 460, baseAtk: 26, atkCd: 2.25, exp: 420, gold: 350 };
const BOSS_LEAP_DMG_MULT = 1.65;
const BOSS_LEAP_STUN_MS = 2000;

const FORGE_RECIPES = [
  { id: "r_copper_blade",  name: "銅礦短劍",   slot: "weapon",  reqLv: 1,  baseLv: 3,  rarity: "uncommon",  atk: 9,  def: 0,  hp: 0,   aspd: 0.04, gold: 35,  successRate: 0.88, mats: { copperIngot: 3 }, unlockedByDefault: true },
  { id: "r_iron_helm",     name: "石鐵頭盔",   slot: "helmet",  reqLv: 2,  baseLv: 5,  rarity: "uncommon",  atk: 0,  def: 5,  hp: 26,  aspd: 0,    gold: 55,  successRate: 0.84, mats: { ironIngot: 3, copperIngot: 1 }, unlockedByDefault: true },
  { id: "r_iron_blade",    name: "精鐵長劍",   slot: "weapon",  reqLv: 3,  baseLv: 7,  rarity: "rare",      atk: 18, def: 0,  hp: 0,   aspd: 0.08, gold: 95,  successRate: 0.78, mats: { ironIngot: 4, copperIngot: 2 }, unlockedByDefault: true },
  { id: "r_silver_armor",  name: "銀紋胸甲",   slot: "armor",   reqLv: 4,  baseLv: 10, rarity: "rare",      atk: 0,  def: 12, hp: 65,  aspd: 0,    gold: 150, successRate: 0.74, mats: { silverIngot: 3, ironIngot: 3 }, unlockedByDefault: false },
  { id: "r_gold_ring",     name: "曜金誓戒",   slot: "ring",    reqLv: 5,  baseLv: 12, rarity: "rare",      atk: 8,  def: 4,  hp: 32,  aspd: 0.12, gold: 180, successRate: 0.70, mats: { goldIngot: 3, silverIngot: 2 }, unlockedByDefault: false },
  { id: "r_blood_cleaver", name: "赤血斬刃",   slot: "weapon",  reqLv: 7,  baseLv: 15, rarity: "epic",      atk: 34, def: 2,  hp: 28,  aspd: 0.14, gold: 280, successRate: 0.64, mats: { bloodIngot: 4, goldIngot: 2 }, unlockedByDefault: false },
  { id: "r_mithril_boots", name: "秘銀疾靴",   slot: "boots",   reqLv: 9,  baseLv: 18, rarity: "epic",      atk: 4,  def: 12, hp: 48,  aspd: 0.22, gold: 340, successRate: 0.60, mats: { mithrilIngot: 3, silverIngot: 3 }, unlockedByDefault: false },
  { id: "r_diamond_crown", name: "鑽晶聖冠",   slot: "helmet",  reqLv: 12, baseLv: 22, rarity: "legendary", atk: 12, def: 24, hp: 130, aspd: 0.10, gold: 520, successRate: 0.52, mats: { mithrilIngot: 4, bloodIngot: 3, goldIngot: 2 }, unlockedByDefault: false },
  { id: "r_pickaxe_t4",    name: "血鋼十字鎬", slot: "pickaxe", pickaxeTier: 4, reqLv: 10, baseLv: 16, rarity: "legendary", atk: 32, def: 0, hp: 0, aspd: 0.21, gold: 450, successRate: 0.62, mats: { bloodIngot: 4, goldIngot: 3, silverIngot: 2 }, unlockedByDefault: false },
  { id: "r_pickaxe_t5",    name: "秘銀聖鎬",   slot: "pickaxe", pickaxeTier: 5, reqLv: 15, baseLv: 22, rarity: "ancient",   atk: 50, def: 0, hp: 0, aspd: 0.30, gold: 880, successRate: 0.50, mats: { mithrilIngot: 5, bloodIngot: 4, goldIngot: 3 }, unlockedByDefault: false },
];

/* =====================================================================
 *  2. GAME STATE, CAPACITY HELPERS & DEMO STARTER
 * ===================================================================== */
function normalizeRage(v) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.min(MAX_RAGE, Math.round(n))) : 0;
}
function getNormalizedRage() { state.rage = normalizeRage(state.rage); return state.rage; }
function calcExpNeed(lv) { return Math.round(105 * Math.pow(lv, 1.58)); }

function defaultState() {
  const lv = START_LEVEL;
  const uidRef = { n: 1 };
  const makeUid = () => "u_" + (uidRef.n++);
  const mkEq = (slot, name, itemLv, rarity, stats) => Object.assign({ uid: makeUid(), slot: slotToType(slot), name, level: itemLv, rarity, atk: 0, def: 0, hp: 0, aspd: 0 }, stats);
  const starterSword = mkEq("weapon", "新手礦鎬短劍", 1, "common", { atk: 4, aspd: 0.02 });
  const starterArmor = mkEq("armor", "新手皮甲", 1, "common", { def: 3, hp: 15 });
  const equipped = { weapon: starterSword, helmet: null, armor: starterArmor, gloves: null, pants: null, boots: null, ring1: null, ring2: null };
  let maxHp = 120 + (lv - 1) * 18;
  for (const eq of Object.values(equipped)) if (eq && Number.isFinite(eq.hp)) maxHp += eq.hp;
  maxHp = Math.round(maxHp);

  return {
    level: lv,
    exp: 0,
    expNeed: calcExpNeed(lv),
    hp: maxHp,
    maxHp,
    rage: 0,
    gold: 150,
    pickaxeLv: 1,
    floorProgress: [0, 0, 0, 0, 0, 0, 0, 0, 0],
    maxDepth: 0,
    worldBossCleared: {},
    ores: { dirt: 0, stone: 0, copper: 0, iron: 0, silver: 0, gold: 0, blood: 0, mithril: 0, diamond: 0 },
    ingots: { copperIngot: 0, ironIngot: 0, silverIngot: 0, goldIngot: 0, bloodIngot: 0, mithrilIngot: 0 },
    potions: { small: 3, med: 0, large: 0 },
    skillScrolls: { cyclone: 0, ichimonji: 0, parry: 0 },
    unlockedSkills: { cyclone: false, ichimonji: false, parry: false },
    purchasedSkillScrolls: { cyclone: false, ichimonji: false, parry: false },
    bagEquip: [],
    relics: [],
    petBag: [],
    equippedPet: null,
    warehouseEquip: [],
    warehouseRelics: [],
    warehousePotions: { small: 0, med: 0, large: 0 },
    equipped,
    unlockedRecipes: FORGE_RECIPES.filter(r => r.unlockedByDefault).map(r => r.id),
    unreadBag: 0,
    muted: false,
    mineBgmStyle: "lofi",
    lobbyBgmStyle: "campfire",
    uidCounter: uidRef.n + 5,
  };
}

let state = defaultState();

function saveState() { if (typeof window !== "undefined" && window.__bossTestActive) return; try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (_) {} }
function migrateEquipItem(eq) {
  if (!eq) return null;
  if (eq.slot === "ring1" || eq.slot === "ring2") eq.slot = "ring";
  return eq;
}
function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) { state = defaultState(); return; }
    const parsed = JSON.parse(raw);
    const def = defaultState();
    state = Object.assign({}, def, parsed);
    state.ores = Object.assign({}, def.ores, parsed.ores || {});
    state.ingots = Object.assign({}, def.ingots, parsed.ingots || {});
    state.potions = Object.assign({}, def.potions, parsed.potions || {});
    state.warehousePotions = Object.assign({ small: 0, med: 0, large: 0 }, parsed.warehousePotions || {});
    state.equipped = Object.assign({}, def.equipped, parsed.equipped || {});
    state.bagEquip = Array.isArray(parsed.bagEquip) ? parsed.bagEquip.map(migrateEquipItem) : [];
    state.warehouseEquip = Array.isArray(parsed.warehouseEquip) ? parsed.warehouseEquip.map(migrateEquipItem) : [];
    state.relics = Array.isArray(parsed.relics) ? parsed.relics.map(r => { if (r.slot === "ring1" || r.slot === "ring2") r.slot = "ring"; return r; }) : [];
    state.warehouseRelics = Array.isArray(parsed.warehouseRelics) ? parsed.warehouseRelics.map(r => { if (r.slot === "ring1" || r.slot === "ring2") r.slot = "ring"; return r; }) : [];
    for (const k of Object.keys(state.equipped)) state.equipped[k] = migrateEquipItem(state.equipped[k]);
    delete state.gateBossCleared;
    if (!state.worldBossCleared || typeof state.worldBossCleared !== "object") state.worldBossCleared = {};
    if (!Array.isArray(state.floorProgress)) state.floorProgress = def.floorProgress.slice();
    while (state.floorProgress.length < FLOOR_THEMES.length) state.floorProgress.push(0);
    if (!Array.isArray(state.unlockedRecipes)) state.unlockedRecipes = def.unlockedRecipes.slice();
    state.skillScrolls = Object.assign({ cyclone: 0, ichimonji: 0, parry: 0 }, parsed.skillScrolls || {});
    state.unlockedSkills = Object.assign({ cyclone: false, ichimonji: false, parry: false }, parsed.unlockedSkills || {});
    state.purchasedSkillScrolls = Object.assign({ cyclone: false, ichimonji: false, parry: false }, parsed.purchasedSkillScrolls || {});
    state.pickaxeLv = Math.max(1, Math.min(5, Math.round(Number(state.pickaxeLv) || 1)));
    // Companion pets (added later): old saves start with no pets.
    // Previous stack format ({type,rarity,qty}) expands to individuals.
    state.petBag = [];
    if (Array.isArray(parsed.petBag)) {
      for (const x of parsed.petBag) {
        if (!x || !PET_TYPES[x.type] || !RARITIES[x.rarity]) continue;
        const n = Math.max(1, Math.round(x.qty || 1));
        for (let i = 0; i < n; i++) state.petBag.push(makePet(x.type, x.rarity, x.dmgPct));
      }
    }
    state.equippedPet = (parsed.equippedPet && PET_TYPES[parsed.equippedPet.type] && RARITIES[parsed.equippedPet.rarity])
      ? makePet(parsed.equippedPet.type, parsed.equippedPet.rarity, parsed.equippedPet.dmgPct) : null;
    // Migrate the short-lived pets/equippedPetUid format if present.
    if (Array.isArray(parsed.pets) && parsed.pets.length) {
      for (const old of parsed.pets) {
        if (!old || !PET_TYPES[old.type] || !RARITIES[old.rarity]) continue;
        if (parsed.equippedPetUid && old.uid === parsed.equippedPetUid && !state.equippedPet)
          state.equippedPet = makePet(old.type, old.rarity, old.dmgPct);
        else state.petBag.push(makePet(old.type, old.rarity, old.dmgPct));
      }
    }
    delete state.pets; delete state.equippedPetUid;
    state.mineBgmStyle = "lofi";
    state.lobbyBgmStyle = "campfire";
    let boosted = false;
    state.rage = normalizeRage(state.rage);
    const stats = getHeroStats();
    state.maxHp = stats.maxHp;
    state.hp = (boosted || !Number.isFinite(state.hp) || state.hp <= 0)
      ? state.maxHp
      : Math.max(1, Math.min(state.maxHp, state.hp));
    if (boosted) saveState();
  } catch (_) {
    state = defaultState();
  }
}

function resetDemoSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
  closeModal(true);
  state = defaultState();
  saveState();
  if (inGame) returnToLobby(); else renderLobby();
  showToast("已重設存檔並回到 Lv.1 起始狀態！");
}

function openTestResetModal() {
  showModal("🧪 測試版進度與重置", `
    <div style="font-size:12px;color:#e6cfa8;line-height:1.6;">選擇要快速套用的測試等級與資源進度，或完全重置存檔回到 Lv.1 起始狀態。</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
      <button class="btn-demo" onclick="applyTestPreset(2)">🚀 套用 Lv.2 進度</button>
      <button class="btn-demo" onclick="applyTestPreset(12)">🚀 套用 Lv.12 進度</button>
      <button class="btn-demo" onclick="applyTestPreset(22)">🚀 套用 Lv.22 進度</button>
      <button class="btn-demo" onclick="applyTestPreset(32)">🚀 套用 Lv.32 進度</button>
    </div>
    <div style="margin-top:12px;padding-top:10px;border-top:1px solid #4e3928;display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">關閉</button>
      <button class="btn-danger" onclick="resetDemoSave()">🔄 完全重置 (Lv.1)</button>
    </div>
  `);
}

function applyTestPreset(lv) {
  closeModal(true);
  state = defaultState();
  state.level = lv;
  state.exp = 0;
  state.expNeed = calcExpNeed(lv);
  state.gold = lv * 5000;
  state.pickaxeLv = lv >= 42 ? 5 : lv >= 32 ? 4 : lv >= 22 ? 3 : 2;
  state.unlockedSkills = { cyclone: lv >= 5, ichimonji: lv >= 10, parry: lv >= 15 };
  state.purchasedSkillScrolls = { cyclone: lv >= 5, ichimonji: lv >= 10, parry: lv >= 15 };
  const floorUnlockIdx = Math.min(FLOOR_THEMES.length - 1, Math.floor((lv - 1) / 6));
  state.maxDepth = FLOOR_THEMES[floorUnlockIdx].startDepth;
  for (let i = 0; i < floorUnlockIdx; i++) state.floorProgress[i] = 100;
  state.ores = { dirt: 50, stone: 50, copper: 50, iron: 50, silver: 40, gold: 40, blood: 30, mithril: 30, diamond: 20 };
  state.ingots = { copperIngot: 30, ironIngot: 30, silverIngot: 25, goldIngot: 25, bloodIngot: 20, mithrilIngot: 20 };
  state.potions = { small: 5, med: 5, large: 0 };
  const tierRarity = lv >= 42 ? "ancient" : lv >= 32 ? "legendary" : lv >= 22 ? "epic" : "rare";
  state.equipped.weapon = createEquipmentItem("weapon", lv, tierRarity);
  state.equipped.armor = createEquipmentItem("armor", lv, tierRarity);
  state.equipped.helmet = createEquipmentItem("helmet", lv, "rare");
  state.bagEquip = [
    createEquipmentItem("weapon", Math.min(50, lv + 1), "epic"),
    createEquipmentItem("armor", Math.min(50, lv + 10), "legendary")
  ];
  const st = getHeroStats();
  state.maxHp = st.maxHp;
  state.hp = st.maxHp;
  saveState();
  if (inGame) returnToLobby(); else renderLobby();
  showToast(`🧪 已套用 Lv.${lv} 測試進度！`);
}

function hasSkill(key) {
  return !!(state.unlockedSkills && state.unlockedSkills[key]);
}
function getSkillScrollCount(key) {
  return (state.skillScrolls && state.skillScrolls[key]) || 0;
}
function countBagTabUsedSlots(tab = "equip") {
  if (tab === "equip") return state.bagEquip.length;
  if (tab === "relics" || tab === "relic") return state.relics.length;
  if (tab === "ores" || tab === "ore" || tab === "ingot") {
    const oreTypes = Object.values(state.ores || {}).filter(c => c > 0).length;
    const ingotTypes = Object.values(state.ingots || {}).filter(c => c > 0).length;
    return oreTypes + ingotTypes;
  }
  if (tab === "props" || tab === "items" || tab === "potion" || tab === "scroll") {
    const potTypes = Object.values(state.potions || {}).filter(c => c > 0).length;
    const scrollTypes = Object.values(state.skillScrolls || {}).filter(c => c > 0).length;
    const petCount = Array.isArray(state.petBag) ? state.petBag.length : 0;
    return potTypes + scrollTypes + petCount;
  }
  return state.bagEquip.length;
}
function countBagUsedSlots() {
  return countBagTabUsedSlots("equip");
}
function countWarehouseUsedSlots() {
  const potTypes = Object.values(state.warehousePotions).filter(c => c > 0).length;
  return state.warehouseEquip.length + state.warehouseRelics.length + potTypes;
}
function canAddToBag(kind = "equip", itemId = null) {
  if (kind === "equip") return countBagTabUsedSlots("equip") < BAG_MAX_SLOTS;
  if (kind === "relic" || kind === "relics") return countBagTabUsedSlots("relics") < BAG_MAX_SLOTS;
  if (kind === "ore") {
    if (itemId && (state.ores[itemId] || 0) > 0) return true;
    return countBagTabUsedSlots("ores") < BAG_MAX_SLOTS;
  }
  if (kind === "ingot") {
    if (itemId && (state.ingots[itemId] || 0) > 0) return true;
    return countBagTabUsedSlots("ores") < BAG_MAX_SLOTS;
  }
  if (kind === "potion") {
    if (getTotalBagPotions() >= POTION_MAX_CARRY) return false;
    if (itemId && (state.potions[itemId] || 0) > 0) return true;
    return countBagTabUsedSlots("props") < BAG_MAX_SLOTS;
  }
  if (kind === "scroll") {
    if (itemId && getSkillScrollCount(itemId) > 0) return true;
    return countBagTabUsedSlots("props") < BAG_MAX_SLOTS;
  }
  return countBagTabUsedSlots("equip") < BAG_MAX_SLOTS;
}
function canAddToWarehouse(kind = "equip", potionId = null) {
  if (kind === "potion" && potionId && (state.warehousePotions[potionId] || 0) > 0) return true;
  return countWarehouseUsedSlots() < WAREHOUSE_MAX_SLOTS;
}
function getTotalBagPotions() {
  return (state.potions.small || 0) + (state.potions.med || 0) + (state.potions.large || 0);
}
function getPotionHealAmount() {
  return Math.max(1, Math.round(state.maxHp * POTION_HEAL_PCT));
}

function getPickaxeBonus(lv = state.pickaxeLv) {
  const t = Math.max(1, Math.min(5, Math.round(lv || 1)));
  const info = PICKAXE_TIERS[t] || PICKAXE_TIERS[1];
  return { atk: info.atk, aspd: info.aspd };
}
function canUpgradePickaxe() {
  return false;
}
function hasRepairableRelic() {
  return state.relics.some(rel => {
    const cost = rel.repairCost || getRelicRepairCost(rel.itemLevel);
    return state.gold >= cost.gold && Object.entries(cost.mats).every(([k, v]) => getMatCount(k) >= v);
  });
}

function getHeroStats() {
  let maxHp = 120 + (state.level - 1) * 18;
  let atk = 10 + (state.level - 1) * 3;
  let def = 1 + Math.floor((state.level - 1) * 0.8);
  let aspd = 0;
  const pick = getPickaxeBonus();
  atk += pick.atk; aspd += pick.aspd;
  let critRate = 0.14, lifesteal = 0, rageOnHit = 0, dmgReduce = 0, weaponDmgPct = 0;
  for (const eq of Object.values(state.equipped)) {
    if (!eq) continue;
    maxHp += eq.hp || 0; atk += eq.atk || 0; def += eq.def || 0; aspd += eq.aspd || 0;
    for (const af of (eq.affixes || [])) {
      if (af.key === "critRate") critRate += af.value / 100;
      else if (af.key === "lifesteal") lifesteal += af.value / 100;
      else if (af.key === "rageOnHit") rageOnHit += af.value;
      else if (af.key === "dmgReduce") dmgReduce += af.value / 100;
      else if (af.key === "weaponDmgPct") weaponDmgPct += af.value / 100;
    }
  }
  critRate = Math.min(0.65, critRate);
  lifesteal = Math.min(0.20, lifesteal);
  dmgReduce = Math.min(0.50, dmgReduce);
  atk += Math.round((state.equipped.weapon?.atk || 0) * weaponDmgPct);
  const equippedPet = getEquippedPet();
  if (equippedPet && equippedPet.type === "buff") atk *= 1.20;
  const baseCd = Math.max(0.28, Math.min(1.0, 0.90 / (1 + aspd)));
  const cd = (typeof playerSlowMs !== "undefined" && playerSlowMs > 0) ? Math.min(1.8, baseCd * 1.45) : baseCd;
  return { maxHp: Math.round(maxHp), atk: Math.round(atk), def: Math.round(def), aspd, cd, critRate, lifesteal, rageOnHit, dmgReduce, weaponDmgPct };
}
function getCurrentProgressFloor() {
  let best = 0;
  for (let i = 1; i < FLOOR_THEMES.length; i++) {
    if ((state.floorProgress[i - 1] || 0) >= 100 || state.maxDepth >= FLOOR_THEMES[i].startDepth) best = i;
  }
  return FLOOR_THEMES[best];
}
function getMatCount(k) { return ORES[k] ? (state.ores[k] || 0) : INGOTS[k] ? (state.ingots[k] || 0) : 0; }
function getMatName(k) { return ORES[k]?.name || INGOTS[k]?.name || k; }
function consumeMat(k, n) {
  if (ORES[k]) state.ores[k] = Math.max(0, (state.ores[k] || 0) - n);
  else if (INGOTS[k]) state.ingots[k] = Math.max(0, (state.ingots[k] || 0) - n);
}

/* =====================================================================
 *  3. RUNTIME VARIABLES
 * ===================================================================== */
let grid = [];
let inGame = false, isDead = false;
let currentFloorIdx = 0, currentDepth = 0;

let inDungeon = false, dungeonTier = "normal", dungeonLevel = 3, dungeonFloor = 1;
let dungeonReturnFloor = 0, dungeonReturnDepth = 0;
let dungeonFloorTotalVeins = 0, dungeonVeinsBroken = 0;
let dungeonStairsVeinIndex = -1, dungeonStairsSpawned = false, dungeonPortalSpawned = false;

let dungeonHasChest = false, dungeonChestOpened = false;
let dungeonKeyVeinIndex = -1, dungeonKeySpawned = false, dungeonFloorHasKey = false;
let pendingChestReward = null;

let cellSize = 64, cellGap = 4;
let autoTarget = null, lastAtkTime = 0, slashFlip = 1;
let modalOpen = false, modalOpenedAt = 0, modalPauseStart = 0;

let lastBagFilter = "all";
let selectedBagKey = null;
let selectedWhKey = null;
let whQuickTransfer = false;
let selectedMerchKey = null;
let merchantSellRarityMax = -1;
let selectedForgeKey = null;
let selectedEquipCandUid = null;

let lastLinkSig = "", cachedLinkedGroups = [];
let emberTimer = null, mainLoopTimer = null, lastTickMs = 0;
let mergeLock = false, mergeSessionId = 0, mergeTimer = null;
let chargeLock = false;
let pushUpLock = false, pushUpTimers = [], pushUpReadyAt = 0, wasPushUpReady = false, pushUpColsSig = "";
let lastGridPointerUpAt = 0;
let flameTimers = [];
let bossLeapLock = false, bossLeapTimers = [];
let playerStunMs = 0, playerStunTotalMs = BOSS_LEAP_STUN_MS;
let playerBurnMs = 0, playerBurnTick = 0;
let playerPoisonMs = 0, playerPoisonTick = 0;
let playerSilenceMs = 0;
let playerSlowMs = 0;
let parryEndAt = 0;
let potionCdEndAt = 0;
const POTION_CD_MS = 500;

let pointerActive = false, pointerId = null, pointerStart = null;
let strokePoints = [], strokePortalId = null;

let activeBannerTimer = null, toastTimer = null, lvupTimer = null;
let forgeAnimating = false, forgeTimers = [];
let relicRevealAnimating = false, relicRevealTimers = [], relicRevealOpenedAt = 0;
let deathMusicTimer = null;

/* =====================================================================
 *  4. AUDIO ENGINE (WITH CATHEDRAL HALL ECHO FOR ANCIENT RELIC REVEAL)
 * ===================================================================== */
const AudioEngine = (() => {
  let ctx = null, comp = null, master = null, noiseBuf = null, hallBus = null;
  let bgmTimer = null, bgmMode = "none", bgmStep = 0;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.knee.value = 18; comp.ratio.value = 6;
      master = ctx.createGain();
      master.gain.value = state.muted ? 0 : 1.15;
      comp.connect(master); master.connect(ctx.destination);

      // Cathedral echo send bus exclusively for regal ancient relic audio
      hallBus = ctx.createGain();
      hallBus.gain.value = 0.42;
      const dly1 = ctx.createDelay(0.6); dly1.delayTime.value = 0.21;
      const dly2 = ctx.createDelay(0.6); dly2.delayTime.value = 0.34;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2800;
      const fb = ctx.createGain(); fb.gain.value = 0.38;
      hallBus.connect(dly1); hallBus.connect(dly2);
      dly1.connect(lp); dly2.connect(lp);
      lp.connect(comp);
      lp.connect(fb);
      fb.connect(dly1);

      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }
  function setMuted(m) {
    state.muted = !!m;
    if (master && ctx) master.gain.setTargetAtTime(state.muted ? 0 : 1.15, ctx.currentTime, 0.02);
    saveState();
  }
  function makeNoise(dur, filterType, f1, f2, gainPeak, q = 1.2, delay = 0, useHall = false) {
    const c = ensure(); if (!c || !noiseBuf || state.muted) return;
    const t = c.currentTime + delay;
    const src = c.createBufferSource(); src.buffer = noiseBuf;
    const flt = c.createBiquadFilter(); flt.type = filterType;
    flt.frequency.setValueAtTime(f1, t);
    if (f2 !== f1) flt.frequency.exponentialRampToValueAtTime(Math.max(40, f2), t + dur);
    flt.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gainPeak, t + Math.min(0.015, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt); flt.connect(g); g.connect(comp);
    if (useHall && hallBus) g.connect(hallBus);
    src.start(t); src.stop(t + dur + 0.03);
  }
  function tone(type, f1, f2, dur, vol, delay = 0, useHall = false) {
    const c = ensure(); if (!c || state.muted) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator(); osc.type = type;
    osc.frequency.setValueAtTime(f1, t);
    if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(comp);
    if (useHall && hallBus) g.connect(hallBus);
    osc.start(t); osc.stop(t + dur + 0.03);
  }
  function hallPad(freq, dur, vol, delay = 0, cutoff = 1150, attack = 0.22) {
    const c = ensure(); if (!c || state.muted) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator(); osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, t);
    const flt = c.createBiquadFilter(); flt.type = "lowpass";
    flt.frequency.setValueAtTime(cutoff * 0.55, t);
    flt.frequency.linearRampToValueAtTime(cutoff, t + attack * 1.4);
    flt.frequency.exponentialRampToValueAtTime(Math.max(240, cutoff * 0.5), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.setValueAtTime(vol * 0.85, t + dur * 0.52);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(flt); flt.connect(g); g.connect(comp);
    if (hallBus) g.connect(hallBus);
    osc.start(t); osc.stop(t + dur + 0.05);
  }
  function spawnPebbles(count, baseDelay, vol) {
    for (let i = 0; i < count; i++) {
      const d = baseDelay + i * 0.035 + Math.random() * 0.03;
      const freq = 900 + Math.random() * 1800;
      makeNoise(0.038, "bandpass", freq, freq * 0.55, vol * (0.7 + Math.random() * 0.5), 2.8, d);
    }
  }
  function playSlash(heavy = false) {
    if (!ensure() || state.muted) return;
    const sc = heavy ? 1.25 : 1.0;
    makeNoise(0.14 * sc, "bandpass", heavy ? 2200 : 2800, 520, 0.34 * sc, 1.3);
    makeNoise(0.11 * sc, "highpass", 4200, 1800, 0.22 * sc, 0.9, 0.015);
    tone("triangle", heavy ? 2240 : 2680, 1460, 0.13 * sc, 0.11, 0.008);
    tone("sine", heavy ? 3190 : 3820, 2110, 0.11 * sc, 0.08, 0.012);
    tone("sine", heavy ? 175 : 210, 55, heavy ? 0.13 : 0.09, heavy ? 0.30 : 0.22, 0.014);
  }
  let lastCritSlashAt = 0;
  function playCritSlash() {
    // Crit "會心一擊" double tone: (1) bright short metallic bite, then
    // ~60ms later (2) a tight low-mid heavy thump to close. Throttled so
    // same-frame multi-target crits cannot stack into clipping.
    const now = performance.now();
    if (now - lastCritSlashAt < 70) return;
    lastCritSlashAt = now;
    if (!ensure() || state.muted) return;
    // First tone: metallic cut-in / bite.
    makeNoise(0.055, "bandpass", 4600, 2400, 0.34, 2.2);
    makeNoise(0.045, "highpass", 6800, 3600, 0.22, 1.0, 0.004);
    tone("square", 5230, 3490, 0.05, 0.06);
    tone("sine", 7840, 5230, 0.06, 0.08, 0.003);
    // Second tone (+60ms): compact low-mid heavy strike.
    tone("sine", 196, 52, 0.20, 0.52, 0.060);
    tone("triangle", 131, 65, 0.17, 0.32, 0.064);
    makeNoise(0.11, "bandpass", 1500, 420, 0.30, 1.2, 0.060);
    tone("sine", 2620, 1560, 0.08, 0.07, 0.062);
  }
  function playPetBoltHit() {
    if (!ensure() || state.muted) return;
    makeNoise(0.09, "bandpass", 1900, 640, 0.20, 1.4);
    tone("sine", 880, 330, 0.10, 0.14);
    tone("sine", 220, 88, 0.11, 0.18, 0.006);
  }
  function playIchimonji() {
    if (!ensure() || state.muted) return;
    makeNoise(0.24, "highpass", 5200, 1200, 0.34, 1.1);
    makeNoise(0.18, "bandpass", 3400, 620, 0.38, 1.6, 0.02);
    tone("triangle", 3200, 980, 0.22, 0.18);
    tone("sine", 4600, 1820, 0.16, 0.14, 0.015);
    tone("sine", 220, 52, 0.18, 0.32, 0.025);
  }
  let parryClipCurve = null;
  function getParryClipCurve() {
    if (!parryClipCurve) {
      const n = 256;
      parryClipCurve = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const x = (i * 2) / (n - 1) - 1;
        parryClipCurve[i] = Math.tanh(x * 2.1);
      }
    }
    return parryClipCurve;
  }
  function playParryCast() {
    if (!ensure() || state.muted) return;
    tone("triangle", 640, 1240, 0.14, 0.22);
    makeNoise(0.11, "highpass", 3000, 1500, 0.18, 1.0);
  }
  function playParryBlock() {
    const c = ensure(); if (!c || state.muted) return;
    const now = c.currentTime;
    // Bypass comp compressor -> warm soft-clip shaper -> master for unmistakably loud, punchy metallic clang
    const out = c.createGain();
    out.gain.value = 1.25;
    const shaper = c.createWaveShaper();
    shaper.curve = getParryClipCurve();
    shaper.oversample = "2x";
    const post = c.createGain();
    post.gain.value = 0.768; // -20% volume
    out.connect(shaper); shaper.connect(post); post.connect(master);

    // Metallic burst transient
    const ns = c.createBufferSource(); ns.buffer = noiseBuf;
    const flt = c.createBiquadFilter(); flt.type = "bandpass";
    flt.frequency.setValueAtTime(2450, now); flt.Q.value = 1.15;
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.linearRampToValueAtTime(0.85, now + 0.005);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.20);
    ns.connect(flt); flt.connect(ng); ng.connect(out);
    ns.start(now); ns.stop(now + 0.22);

    // Heavy sub thud + high-steel ringing harmonics
    [[150, 52, "sine", 0.78, 0.26],
     [960, 915, "triangle", 0.50, 0.52],
     [1540, 1490, "sine", 0.42, 0.60],
     [2320, 2240, "sine", 0.30, 0.68],
     [3180, 3040, "sine", 0.18, 0.56]].forEach(([f1, f2, type, vol, dur]) => {
      const o = c.createOscillator(); o.type = type;
      o.frequency.setValueAtTime(f1, now);
      o.frequency.exponentialRampToValueAtTime(f2, now + dur);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      o.connect(g); g.connect(out);
      o.start(now); o.stop(now + dur + 0.05);
    });
  }
  function playCyclone() {
    if (!ensure() || state.muted) return;
    makeNoise(0.38, "bandpass", 1400, 3200, 0.34, 1.0);
    makeNoise(0.32, "highpass", 3600, 1200, 0.26, 0.9, 0.08);
    tone("triangle", 980, 2240, 0.24, 0.14);
    tone("triangle", 2240, 1080, 0.26, 0.14, 0.12);
    tone("sine", 190, 62, 0.28, 0.28, 0.04);
  }
  function playPushUp() {
    if (!ensure() || state.muted) return;
    makeNoise(0.56, "lowpass", 640, 120, 0.42, 0.8);
    tone("sine", 78, 150, 0.50, 0.30);
    tone("triangle", 220, 440, 0.36, 0.10, 0.18);
    spawnPebbles(6, 0.08, 0.14);
  }
  function playHit(mat = "stone") {
    if (!ensure() || state.muted) return;
    if (mat === "dirt") { makeNoise(0.085, "lowpass", 920, 260, 0.30, 0.9); tone("sine", 145, 58, 0.085, 0.22); spawnPebbles(2, 0.02, 0.08); }
    else if (mat === "metal") { makeNoise(0.045, "highpass", 2600, 900, 0.22, 1.4); tone("triangle", 2180, 1980, 0.14, 0.16); tone("sine", 3410, 3220, 0.18, 0.11, 0.004); }
    else if (mat === "crystal") { makeNoise(0.04, "highpass", 3400, 1800, 0.16, 1.6); tone("sine", 2950, 2820, 0.20, 0.15); tone("sine", 4420, 4180, 0.24, 0.10, 0.006); }
    else { makeNoise(0.06, "bandpass", 1900, 620, 0.28, 1.6); tone("triangle", 620, 220, 0.05, 0.14); tone("sine", 195, 72, 0.075, 0.24); spawnPebbles(2, 0.025, 0.10); }
  }
  function playBreak(mat = "stone") {
    if (!ensure() || state.muted) return;
    makeNoise(0.18, "bandpass", mat === "dirt" ? 720 : 1400, 280, 0.34, 1.1);
    tone("sine", 150, 44, 0.17, 0.28); spawnPebbles(5, 0.03, 0.15);
    if (mat === "metal") tone("triangle", 1840, 1740, 0.22, 0.12, 0.02);
    else if (mat === "crystal") { tone("sine", 2640, 2580, 0.25, 0.12, 0.02); tone("sine", 3520, 3400, 0.28, 0.10, 0.06); }
  }
  function playPickup() { tone("sine", 740, 1180, 0.09, 0.14); tone("triangle", 1180, 1560, 0.08, 0.08, 0.04); }
  function playEquip() {
    if (!ensure() || state.muted) return;
    // Crisp metallic buckle / armor equip clink
    makeNoise(0.032, "bandpass", 3200, 1400, 0.22, 1.8, 0);
    tone("triangle", 480, 760, 0.08, 0.18, 0);
    tone("sine", 1120, 1480, 0.11, 0.14, 0.035);
  }
  function playKeyPickup() {
    [659.25, 880, 1174.66, 1567.98].forEach((f, i) => {
      tone("triangle", f, f * 1.01, 0.30, 0.14, i * 0.055);
      tone("sine", f * 2, f * 2, 0.18, 0.05, i * 0.055 + 0.02);
    });
  }
  function playChestLock() { tone("triangle", 320, 240, 0.08, 0.16); tone("triangle", 260, 190, 0.10, 0.15, 0.09); makeNoise(0.05, "bandpass", 1600, 800, 0.12, 2.0); }
  function playChestOpen() {
    tone("triangle", 440, 620, 0.12, 0.15); makeNoise(0.28, "highpass", 2800, 1200, 0.16, 1.0, 0.10);
    [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((f, i) => { tone("triangle", f, f, 0.55, 0.14, 0.16 + i * 0.055); tone("sine", f * 2, f * 2, 0.35, 0.05, 0.18 + i * 0.055); });
  }
  function playHeal() { tone("sine", 587.33, 783.99, 0.14, 0.14); tone("triangle", 880, 1174.66, 0.18, 0.12, 0.05); tone("sine", 1174.66, 1567.98, 0.22, 0.08, 0.11); }
  function playHolyDrop() {
    makeNoise(0.52, "highpass", 4200, 1600, 0.12, 0.8);
    [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((f, i) => tone("sine", f, f * 1.005, 0.72, 0.12 - i * 0.008, i * 0.048));
  }

  /* 遠古遺物修復專用音效：階段 1 古紋共振甦醒（管風琴低鳴 + 豎琴升音） */
  function playRelicRitual() {
    if (!ensure() || state.muted) return;
    // Warm cathedral organ swell (D3 - A3 - D4)
    hallPad(146.83, 1.45, 0.075, 0.0, 680, 0.36);
    hallPad(220.00, 1.40, 0.055, 0.08, 860, 0.34);
    hallPad(293.66, 1.35, 0.048, 0.14, 1050, 0.32);
    // Ascending celestial harp / celesta glissando
    [293.66, 369.99, 440.00, 554.37, 587.33, 739.99, 880.00, 1108.73].forEach((f, i) => {
      tone("sine", f, f * 1.003, 0.72, 0.085, 0.08 + i * 0.115, true);
      tone("triangle", f * 2, f * 2, 0.34, 0.025, 0.09 + i * 0.115, true);
    });
    // Rising golden air shimmer
    makeNoise(1.15, "bandpass", 1200, 4800, 0.11, 1.8, 0.05, true);
  }

  /* 遠古遺物修復專用音效：階段 2 王室榮光揭曉（號角大九和弦 + 殿堂鐘琴 + 餘音） */
  function playRelicFanfare() {
    if (!ensure() || state.muted) return;
    // Soft velvet royal impact boom
    tone("sine", 86, 40, 0.78, 0.34, 0.0, true);
    makeNoise(0.45, "highpass", 4400, 1800, 0.14, 0.9, 0.0, true);
    // Majestic brass-pad chord (Dmaj9: D4 - A4 - D5 - F#5 - E5)
    hallPad(146.83, 2.35, 0.075, 0.02, 1300, 0.12);
    hallPad(293.66, 2.25, 0.068, 0.03, 1850, 0.10);
    hallPad(440.00, 2.20, 0.058, 0.04, 2100, 0.12);
    hallPad(587.33, 2.15, 0.050, 0.08, 2250, 0.14);
    hallPad(739.99, 2.10, 0.048, 0.12, 2400, 0.15);
    hallPad(659.25, 2.05, 0.036, 0.18, 2200, 0.18);
    // Sovereign tubular bell / crown chime overtones
    [587.33, 880.00, 1174.66, 1479.98, 1760.00, 2217.46].forEach((f, i) => {
      tone("sine", f, f * 1.001, 1.85 - i * 0.12, 0.095 - i * 0.009, 0.03 + i * 0.085, true);
      tone("triangle", f * 2, f * 2, 0.85, 0.024, 0.04 + i * 0.085, true);
    });
    // Royal harp flourish finish
    [1318.51, 1479.98, 1760.00, 2349.32].forEach((f, i) => {
      tone("sine", f, f, 1.25, 0.058, 0.62 + i * 0.11, true);
    });
  }

  function playHurt() { tone("sawtooth", 180, 68, 0.16, 0.22); makeNoise(0.08, "lowpass", 680, 220, 0.2, 0.9); }
  function playExplosion() { makeNoise(0.42, "lowpass", 920, 90, 0.55, 0.8); tone("sine", 115, 28, 0.42, 0.45); spawnPebbles(7, 0.08, 0.14); }
  function playPortalClose() { tone("sine", 540, 160, 0.28, 0.16); makeNoise(0.24, "bandpass", 1200, 280, 0.14, 1.8); }
  function playMergeJump() { tone("sine", 320, 640, 0.16, 0.14); }
  function playMergeTransform(tier) {
    (tier === "elite" ? [523,659,784,1046,1318] : [440,554,659,880]).forEach((f, i) => tone("triangle", f, f * 1.02, 0.24, 0.14, i * 0.05));
    makeNoise(0.18, "highpass", 2800, 1200, 0.14, 1.2);
  }
  function playLevelUp() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) => { tone("triangle", n, n, 0.36, 0.18, i * 0.065); tone("sine", n * 2, n * 2, 0.26, 0.06, i * 0.065 + 0.02); });
  }
  function playAnvil(strike = 0) {
    const pitch = [1840, 2120, 2480][strike] || 2040, vol = [0.16, 0.20, 0.26][strike] || 0.18;
    tone("triangle", pitch, pitch * 0.88, 0.18 + strike * 0.06, vol);
    tone("sine", pitch * 1.56, pitch * 1.42, 0.24 + strike * 0.08, vol * 0.72);
    makeNoise(0.06 + strike * 0.03, "highpass", 2400, 900, vol);
    if (strike === 2) tone("sine", 140, 42, 0.22, 0.30);
  }
  function playForgeFail() { tone("sawtooth", 210, 110, 0.35, 0.18); tone("triangle", 155, 82, 0.42, 0.16, 0.12); makeNoise(0.45, "bandpass", 3600, 820, 0.20, 1.0, 0.10); }
  function playBossCharge() { tone("sawtooth", 140, 480, 0.75, 0.08); tone("sine", 420, 980, 0.75, 0.10); }
  function playBossThunder() { makeNoise(0.55, "lowpass", 1800, 80, 0.52, 0.7); makeNoise(0.35, "highpass", 3200, 900, 0.28, 1.0); tone("sawtooth", 260, 48, 0.45, 0.22); }
  function playBossLeapWarn() {
    if (!ensure() || state.muted) return;
    tone("sawtooth", 96, 220, 0.65, 0.10);
    makeNoise(0.55, "lowpass", 420, 1200, 0.16, 1.1);
  }
  function playBossLeapJump() {
    if (!ensure() || state.muted) return;
    makeNoise(0.32, "bandpass", 280, 1900, 0.30, 1.2);
    tone("sine", 95, 340, 0.28, 0.22);
    spawnPebbles(4, 0.02, 0.10);
  }
  function playBossSlam() {
    if (!ensure() || state.muted) return;
    // Heavy seismic crash + stun ringing chime
    makeNoise(0.58, "lowpass", 1200, 58, 0.62, 0.7);
    tone("sine", 132, 26, 0.56, 0.50);
    tone("sawtooth", 92, 34, 0.36, 0.22);
    spawnPebbles(8, 0.04, 0.16);
    // Dizzy stun bell overtone
    tone("sine", 1396.91, 1318.51, 0.68, 0.09, 0.06, true);
    tone("sine", 1864.66, 1760.00, 0.58, 0.065, 0.12, true);
  }
  function playFlameCharge() { makeNoise(0.35, "bandpass", 1200, 420, 0.32, 1.2); tone("sawtooth", 180, 95, 0.32, 0.18); }
  function playSnatch() { tone("sine", 540, 260, 0.12, 0.14); }
  function playCoin() {
    if (!ensure() || state.muted) return;
    // Crisp metallic coin clink (high-frequency dual ring + transient strike)
    makeNoise(0.022, "highpass", 6500, 4200, 0.20, 1.8, 0);
    tone("sine", 2480, 2460, 0.11, 0.22, 0);
    tone("triangle", 3720, 3690, 0.09, 0.13, 0.002);
    tone("sine", 4960, 4920, 0.16, 0.11, 0.004);
    // Quick second clink
    tone("sine", 2820, 2800, 0.14, 0.18, 0.055);
    tone("sine", 5640, 5600, 0.20, 0.10, 0.058);
  }
  function playCoinCascade() {
    if (!ensure() || state.muted) return;
    // Rapid metallic coins clinking together on buy/sell
    const hits = [
      [0.00, 2480, 0.20],
      [0.05, 2960, 0.18],
      [0.10, 2640, 0.21],
      [0.16, 3320, 0.17],
    ];
    hits.forEach(([d, f, v]) => {
      makeNoise(0.018, "highpass", 6200, 4000, v * 0.6, 2.0, d);
      tone("sine", f, f * 0.992, 0.11, v, d);
      tone("sine", f * 2.01, f * 1.995, 0.16, v * 0.5, d + 0.002);
    });
  }

  function setBgm(mode) {
    if (bgmMode === mode) return;
    bgmMode = mode;
    if (bgmTimer) { clearInterval(bgmTimer); clearTimeout(bgmTimer); bgmTimer = null; }
    if (mode === "none" || isDead) return;
    bgmStep = 0;

    if (mode === "lobby") {
      const ocarinaTone = (freq, dur, vol, delay = 0) => {
        const c = ensure(); if (!c || state.muted) return;
        const t = c.currentTime + delay;
        const osc = c.createOscillator(); osc.type = "sine";
        osc.frequency.setValueAtTime(freq * 0.985, t);
        osc.frequency.exponentialRampToValueAtTime(freq, t + 0.045);
        const vib = c.createOscillator(); vib.type = "sine"; vib.frequency.value = 4.8;
        const vibGain = c.createGain(); vibGain.gain.value = freq * 0.008;
        vib.connect(vibGain); vibGain.connect(osc.frequency);
        const over = c.createOscillator(); over.type = "triangle"; over.frequency.setValueAtTime(freq * 2, t);
        const overGain = c.createGain(); overGain.gain.setValueAtTime(0.0001, t);
        overGain.gain.linearRampToValueAtTime(vol * 0.14, t + 0.04);
        overGain.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.65);
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + 0.055);
        g.gain.setValueAtTime(vol * 0.85, t + dur * 0.65);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(g); over.connect(overGain); overGain.connect(g); g.connect(comp);
        osc.start(t); over.start(t); vib.start(t + 0.14);
        osc.stop(t + dur + 0.04); over.stop(t + dur + 0.04); vib.stop(t + dur + 0.04);
      };
      const lStyle = "campfire";
      if (lStyle === "ocarina_meadow") {
        // 陶笛・晨曦牧歌：舒展長句、氣息感、像 Zelda 村莊的陶笛
        const seq = [
          [587.33, 1.05], [0, 0.25], [659.25, 0.85], [783.99, 1.35],
          [659.25, 0.90], [587.33, 1.45], [0, 0.35],
          [523.25, 0.95], [587.33, 0.85], [659.25, 1.40],
          [587.33, 0.85], [493.88, 1.50], [0, 0.40],
          [440.00, 0.95], [523.25, 0.85], [587.33, 1.25],
          [659.25, 0.95], [587.33, 1.65], [0, 0.55],
        ];
        const bass = [293.66, 261.63, 220.00, 196.00];
        const playNext = () => {
          if (bgmMode !== "lobby" || state.lobbyBgmStyle !== "ocarina_meadow") return;
          const idx = bgmStep % seq.length;
          const [f, dur] = seq[idx];
          if (f > 0) {
            ocarinaTone(f, dur * 0.96, 0.058);
            if (idx % 4 === 0) tone("sine", bass[Math.floor(idx / 4) % bass.length], bass[Math.floor(idx / 4) % bass.length], dur * 1.4, 0.036);
          }
          bgmStep++;
          bgmTimer = setTimeout(playNext, dur * 1000);
        };
        playNext();
      } else if (lStyle === "ocarina_sunset") {
        // 陶笛・黃昏風車：溫柔三拍感、尾音微顫、適合看裝備與倉庫
        const seq = [
          [493.88, 1.15], [587.33, 0.95], [659.25, 1.55],
          [587.33, 0.95], [493.88, 1.05], [440.00, 1.60],
          [392.00, 1.10], [493.88, 0.95], [587.33, 1.45],
          [523.25, 1.05], [493.88, 1.75], [0, 0.55],
        ];
        const playNext = () => {
          if (bgmMode !== "lobby" || state.lobbyBgmStyle !== "ocarina_sunset") return;
          const idx = bgmStep % seq.length;
          const [f, dur] = seq[idx];
          if (f > 0) {
            ocarinaTone(f, dur * 0.98, 0.055);
            if (idx % 3 === 0) tone("sine", f * 0.5, f * 0.5, dur * 1.3, 0.028);
          }
          bgmStep++;
          bgmTimer = setTimeout(playNext, dur * 1000);
        };
        playNext();
      } else if (lStyle === "ocarina_lullaby") {
        // 陶笛・山谷迴聲：留白最長、像遠山回音的治癒旋律
        const seq = [
          [783.99, 1.40], [659.25, 1.15], [587.33, 1.85], [0, 0.50],
          [659.25, 1.25], [783.99, 1.10], [880.00, 1.95], [0, 0.55],
          [659.25, 1.30], [587.33, 1.15], [523.25, 1.75], [0, 0.50],
          [587.33, 1.20], [493.88, 1.90], [0, 0.65],
        ];
        const playNext = () => {
          if (bgmMode !== "lobby" || state.lobbyBgmStyle !== "ocarina_lullaby") return;
          const idx = bgmStep % seq.length;
          const [f, dur] = seq[idx];
          if (f > 0) {
            ocarinaTone(f, dur * 1.02, 0.050, 0, true);
          }
          bgmStep++;
          bgmTimer = setTimeout(playNext, dur * 1000);
        };
        playNext();
      } else if (lStyle === "campfire") {
        // 溫暖營火：84 BPM，Cmaj7 → Am7 → Fmaj7 → G6 和弦墊底 + 上下琶音爬音
        const LOBBY_CAMPFIRE_BGM = {
          bpm: 84,
          chords: [
            [130.81, 164.81, 196.00, 246.94], // Cmaj7
            [110.00, 130.81, 164.81, 196.00], // Am7
            [87.31, 110.00, 130.81, 164.81],  // Fmaj7
            [98.00, 123.47, 146.83, 164.81],  // G6
          ],
        };
        const stepMs = Math.round(60000 / LOBBY_CAMPFIRE_BGM.bpm / 2); // eighth note
        bgmTimer = setInterval(() => {
          if (!ctx || state.muted || isDead || bgmMode !== "lobby") return;
          const bar = Math.floor(bgmStep / 8) % 4;
          const pos = bgmStep % 8;
          const chord = LOBBY_CAMPFIRE_BGM.chords[bar];
          if (pos === 0) chord.forEach(f => tone("sine", f, f, stepMs / 1000 * 8, 0.028));
          const arp = [0, 1, 2, 3, 2, 1, 2, 3][pos];
          const n = chord[arp] * 2;
          tone("triangle", n, n * 1.001, 0.42, 0.05);
          tone("sine", n * 0.5, n * 0.5, 0.42, 0.016);
          bgmStep++;
        }, stepMs);
      } else if (lStyle === "market") {
        // 晨間市集輕快：彈跳五聲音階＋木琴點綴，活潑不刺耳
        const notes = [
          523.25, 659.25, 783.99, 659.25, 880.00, 783.99, 659.25, 587.33,
          523.25, 587.33, 659.25, 783.99, 1046.50, 880.00, 783.99, 0,
          659.25, 783.99, 880.00, 1046.50, 880.00, 783.99, 659.25, 523.25,
          587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 0, 0,
        ];
        const bass = [261.63, 196.00, 220.00, 196.00];
        bgmTimer = setInterval(() => {
          if (!ctx || state.muted || isDead) return;
          const idx = bgmStep % notes.length;
          const n = notes[idx];
          if (n) {
            tone("triangle", n, n, 0.22, 0.056);
            if (idx % 2 === 0) tone("sine", n * 1.5, n * 1.5, 0.14, 0.014, 0.03);
          }
          if (idx % 4 === 0) {
            const b = bass[Math.floor(idx / 4) % bass.length];
            tone("sine", b, b, 0.45, 0.048);
          }
          bgmStep++;
        }, 195);
      } else {
        // 村莊微風 Breeze（預設）：比原本更輕快舒展的 RPG 村莊旋律
        const mel = [523.25, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 659.25, 523.25, 659.25, 783.99, 1046.50, 880.00, 783.99, 659.25, 587.33];
        const bas = [261.63, 220.00, 174.61, 196.00];
        bgmTimer = setInterval(() => {
          if (!ctx || state.muted || isDead) return;
          const idx = bgmStep % mel.length;
          const m = mel[idx];
          if (m) tone("triangle", m, m, 0.26, 0.058);
          if (idx % 4 === 0) {
            const b = bas[Math.floor(idx / 4) % bas.length];
            tone("sine", b, b, 0.72, 0.052);
          }
          bgmStep++;
        }, 220);
      }
    } else if (mode === "mine") {
      const style = "lofi";
      if (style === "cave") {
        // 洞穴滴水輕快版：24 步循環、節奏更明朗、帶清脆鐘琴與低頻律動
        const bass = [146.83, 146.83, 130.81, 110.00, 130.81, 146.83];
        const chimes = {
          0: 587.33, 2: 783.99, 4: 880.00, 6: 659.25,
          8: 523.25, 10: 659.25, 12: 783.99, 14: 987.77,
          16: 880.00, 18: 783.99, 20: 659.25, 22: 587.33,
        };
        bgmTimer = setInterval(() => {
          if (!ctx || state.muted || isDead) return;
          const idx = bgmStep % 24;
          if (idx % 4 === 0) {
            const b = bass[Math.floor(idx / 4) % bass.length];
            tone("sine", b, b, 0.65, 0.045);
          }
          const ch = chimes[idx];
          if (ch) {
            tone("triangle", ch, ch * 1.001, 0.42, 0.032);
            tone("sine", ch * 1.5, ch * 1.5, 0.25, 0.010, 0.03);
          }
          if (idx % 2 === 1) makeNoise(0.035, "bandpass", 1600, 900, 0.012, 2.0);
          bgmStep++;
        }, 280);
      } else if (style === "lofi") {
        // 輕快 Lo-Fi 礦坑：24 步循環、柔和電鋼琴走音＋輕拍律動
        const prog = [
          { bass: 130.81, notes: [261.63, 329.63, 392.00, 493.88, 587.33, 523.25] },
          { bass: 110.00, notes: [220.00, 261.63, 329.63, 440.00, 392.00, 329.63] },
          { bass: 87.31,  notes: [174.61, 220.00, 261.63, 349.23, 440.00, 392.00] },
          { bass: 98.00,  notes: [196.00, 246.94, 293.66, 392.00, 493.88, 440.00] },
        ];
        bgmTimer = setInterval(() => {
          if (!ctx || state.muted || isDead) return;
          const idx = bgmStep % 24;
          const bar = Math.floor(idx / 6);
          const beat = idx % 6;
          const cur = prog[bar];
          if (beat === 0) tone("sine", cur.bass, cur.bass, 0.9, 0.052);
          tone("triangle", cur.notes[beat], cur.notes[beat], 0.34, 0.028);
          if (beat === 2 || beat === 5) makeNoise(0.04, "lowpass", 1100, 380, 0.016, 1.1);
          bgmStep++;
        }, 265);
      } else {
        // 暖木地底輕快版（預設）：24 步循環、明快木琴走句＋溫潤貝斯
        const pads = [
          [146.83, 293.66],
          [130.81, 261.63],
          [110.00, 220.00],
          [196.00, 293.66],
        ];
        const riff = [
          440.00, 587.33, 659.25, 587.33, 523.25, 659.25,
          587.33, 493.88, 440.00, 587.33, 659.25, 783.99,
          659.25, 587.33, 523.25, 440.00, 493.88, 587.33,
          523.25, 440.00, 392.00, 440.00, 523.25, 587.33,
        ];
        bgmTimer = setInterval(() => {
          if (!ctx || state.muted || isDead) return;
          const idx = bgmStep % 24;
          if (idx % 6 === 0) {
            const p = pads[Math.floor(idx / 6) % pads.length];
            tone("sine", p[0], p[0], 1.3, 0.048);
            tone("sine", p[1], p[1], 1.1, 0.016, 0.05);
          }
          const n = riff[idx];
          tone("triangle", n, n, 0.28, 0.036);
          bgmStep++;
        }, 275);
      }
    } else if (mode === "combat") {
      const arp = [220,261,330,440,233,293,349,466,220,261,330,440,196,247,293,392], bas = [110,110,116,116,110,110,98,98];
      bgmTimer = setInterval(() => {
        if (!ctx || state.muted || isDead) return;
        tone("sawtooth", arp[bgmStep % arp.length], arp[bgmStep % arp.length], 0.14, 0.032);
        if (bgmStep % 2 === 0) tone("square", bas[Math.floor(bgmStep / 2) % bas.length], bas[Math.floor(bgmStep / 2) % bas.length], 0.18, 0.036);
        if (bgmStep % 4 === 0) makeNoise(0.06, "lowpass", 600, 180, 0.09);
        bgmStep++;
      }, 165);
    } else if (mode === "boss") {
      const lead = [587,0,587,698,659,0,554,587, 740,0,784,698,659,587,554,0, 880,0,831,784,698,659,587,554, 659,0,554,440,587,0,0,0];
      const bass = [146,293,146,293,146,293,138,277, 155,311,155,311,146,293,130,261];
      const chord = [293, 349, 440, 277, 329, 440];
      bgmTimer = setInterval(() => {
        if (!ctx || state.muted || isDead) return;
        const l = lead[bgmStep % lead.length]; if (l) tone("sawtooth", l, l, 0.11, 0.048);
        const b = bass[bgmStep % bass.length]; tone("square", b, b * 0.99, 0.10, 0.045);
        if (bgmStep % 8 === 0) {
          const base = (bgmStep % 16 === 0) ? 0 : 3;
          tone("sawtooth", chord[base], chord[base], 0.45, 0.025);
          tone("sawtooth", chord[base+1], chord[base+1], 0.45, 0.022);
          tone("sawtooth", chord[base+2], chord[base+2], 0.45, 0.022);
        }
        if (bgmStep % 4 === 0) tone("sine", 110, 38, 0.11, 0.16);
        if (bgmStep % 4 === 2) makeNoise(0.06, "bandpass", 2400, 900, 0.13, 1.0);
        if (bgmStep % 2 === 1) makeNoise(0.025, "highpass", 6500, 4000, 0.05, 1.2);
        bgmStep++;
      }, 125);
    }
  }
  function playDeathMusic() {
    setBgm("none");
    if (deathMusicTimer) clearInterval(deathMusicTimer);
    const seq = [[440,220],[392,0],[349,174],[330,0],[293,146],[261,0],[247,164],[220,110]];
    let i = 0;
    const step = () => {
      if (!isDead || state.muted) return;
      const [m, b] = seq[i % seq.length];
      if (m) tone("sine", m, m * 0.992, 1.05, 0.14);
      if (b) tone("triangle", b, b * 0.99, 1.35, 0.10);
      i++;
    };
    step(); deathMusicTimer = setInterval(step, 760);
  }
  function stopDeathMusic() { if (deathMusicTimer) { clearInterval(deathMusicTimer); deathMusicTimer = null; } }

  return {
    ensure, setMuted, playSlash, playCritSlash, playPetBoltHit, playIchimonji, playParryCast, playParryBlock, playCyclone, playPushUp, playHit, playBreak,
    playPickup, playKeyPickup, playChestLock, playChestOpen, playHeal, playHolyDrop,
    playRelicRitual, playRelicFanfare,
    playHurt, playExplosion, playPortalClose, playMergeJump, playMergeTransform,
    playLevelUp, playAnvil, playForgeFail, playBossCharge, playBossThunder,
    playBossLeapWarn, playBossLeapJump, playBossSlam,
    playFlameCharge, playSnatch, playCoin, playCoinCascade, playEquip, setBgm, playDeathMusic, stopDeathMusic,
  };
})();

function renderMuteIcons() {
  const on = `<svg viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="#fde68a" fill-opacity="0.25"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  const off = `<svg viewBox="0 0 24 24" fill="none" stroke="#f87171" stroke-width="2" stroke-linecap="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="#f87171" fill-opacity="0.2"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
  const gb = document.getElementById("game-mute-btn");
  if (gb) gb.innerHTML = state.muted ? off : on;
  renderMineBgmBtn();
  renderLobbyBgmBtn();
}
const MINE_BGM_META = {
  ambient: { label: "🎵 暖木", name: "暖木地底 Ambient" },
  cave:    { label: "💧 洞穴", name: "洞穴滴水 Minimalist" },
  lofi:    { label: "🎹 Lo-Fi", name: "慢速 Lo-Fi 礦坑" },
};
function renderMineBgmBtn() {
  const btn = document.getElementById("game-bgm-btn");
  if (!btn) return;
  const meta = MINE_BGM_META[state.mineBgmStyle] || MINE_BGM_META.ambient;
  btn.textContent = meta.label;
  btn.title = "切換採礦音樂：" + meta.name;
}
const LOBBY_BGM_META = {
  ocarina_meadow:  { label: "🪈 牧歌", name: "陶笛・晨曦牧歌" },
  ocarina_sunset:  { label: "🪈 黃昏", name: "陶笛・黃昏風車" },
  ocarina_lullaby: { label: "🪈 迴聲", name: "陶笛・山谷迴聲" },
  breeze:          { label: "🏡 微風", name: "村莊微風 Breeze" },
  campfire:        { label: "🔥 篝火", name: "村莊篝火民謠" },
  market:          { label: "🧺 市集", name: "晨間市集輕快" },
};
function renderLobbyBgmBtn() {
  const btn = document.getElementById("lobby-bgm-btn");
  if (!btn) return;
  const meta = LOBBY_BGM_META[state.lobbyBgmStyle] || LOBBY_BGM_META.breeze;
  btn.textContent = meta.label;
  btn.title = "切換村莊音樂：" + meta.name;
}
function cycleLobbyBgmStyle() {
  AudioEngine.ensure();
  const order = ["ocarina_meadow", "ocarina_sunset", "ocarina_lullaby", "breeze", "campfire", "market"];
  const curIdx = order.indexOf(state.lobbyBgmStyle);
  state.lobbyBgmStyle = order[(curIdx + 1) % order.length];
  renderLobbyBgmBtn();
  saveState();
  const meta = LOBBY_BGM_META[state.lobbyBgmStyle];
  if (!inGame && !isDead) {
    AudioEngine.setBgm("none");
    AudioEngine.setBgm("lobby");
  }
  showToast("村莊音樂：" + meta.name);
}

function cycleMineBgmStyle() {
  AudioEngine.ensure();
  const order = ["ambient", "cave", "lofi"];
  const curIdx = order.indexOf(state.mineBgmStyle);
  state.mineBgmStyle = order[(curIdx + 1) % order.length];
  renderMineBgmBtn();
  saveState();
  const meta = MINE_BGM_META[state.mineBgmStyle];
  if (inGame && !isDead && listActiveEnemies().length === 0) {
    // Force restart mine loop with new style
    AudioEngine.setBgm("none");
    AudioEngine.setBgm("mine");
  }
  showToast("採礦音樂：" + meta.name);
}

function toggleMute() { AudioEngine.ensure(); AudioEngine.setMuted(!state.muted); renderMuteIcons(); showToast(state.muted ? "已靜音" : "音效已開啟"); }


"use strict";

/* =====================================================================
 *  17. MODALS + REGAL ANCIENT RELIC RESTORATION SHOWCASE
 * ===================================================================== */
let _modalScrollCache = {};
function showModal(title, bodyHtml, tabsHtml = "", onClose = null, extraBoxClass = "", bgHtml = "") {
  closeEquippedItemCard();
  const _prevBody = document.querySelector(".modal-body");
  const _prevTitle = document.querySelector(".modal-title")?.textContent;
  if (modalOpen && _prevBody && _prevTitle === title) {
    _modalScrollCache[title] = {
      body: _prevBody.scrollTop,
      wraps: [...document.querySelectorAll(".inv-scroll-wrap")].map(el => el.scrollTop),
    };
  }
  const root = document.getElementById("modal-root");
  if (!modalOpen) modalPauseStart = performance.now();
  modalOpen = true; modalOpenedAt = performance.now();
  root.classList.remove("hidden");
  root.innerHTML = `<div class="modal-backdrop" id="active-modal-backdrop"><div class="modal-box ${extraBoxClass}" onclick="event.stopPropagation()">${bgHtml}<div class="modal-head"><h3 class="modal-title">${title}</h3><button class="modal-close" id="active-modal-close">×</button></div>${tabsHtml}<div class="modal-body">${bodyHtml}</div></div></div>`;
  document.getElementById("active-modal-backdrop").onclick = () => { if (performance.now() - modalOpenedAt < 400) return; onClose ? onClose() : closeModal(); };
  document.getElementById("active-modal-close").onclick = () => { onClose ? onClose() : closeModal(); };
  const _saved = _modalScrollCache[title];
  if (_saved) {
    const _restore = () => {
      const b = document.querySelector(".modal-body"); if (b) b.scrollTop = _saved.body;
      document.querySelectorAll(".inv-scroll-wrap").forEach((el, i) => { if (_saved.wraps[i] != null) el.scrollTop = _saved.wraps[i]; });
    };
    _restore(); requestAnimationFrame(_restore);
  }
}
function closeModal(force = false) {
  closeEquippedItemCard();
  if (!force && performance.now() - modalOpenedAt < 400) return;
  if (force) clearRelicRevealOverlay();
  if (modalOpen && modalPauseStart > 0 && inGame) { const pausedMs = Math.max(0, performance.now() - modalPauseStart); if (lastAtkTime > 0) lastAtkTime += pausedMs; if (parryEndAt > modalPauseStart) parryEndAt += pausedMs; modalPauseStart = 0; }
  modalOpen = false;
  const root = document.getElementById("modal-root"); root.classList.add("hidden"); root.innerHTML = "";
  if (inGame) updateHUD(); else renderLobby();
}

function renderEquipReqLvHTML(eq) {
  const ok = state.level >= getEquipTierReqLv(eq);
  return `<span style="color:${ok ? '#86efac' : '#f87171'};font-weight:900;">Lv.${eq.level}${ok ? '' : '・等級不足'}</span>`;
}
function formatEquipStats(eq) {
  const parts = [eq.atk ? `攻+${eq.atk}` : "", eq.def ? `防+${eq.def}` : "", eq.hp ? `血+${eq.hp}` : "", eq.aspd ? `速+${Math.round(eq.aspd * 100)}%` : ""];
  for (const af of (eq.affixes || [])) parts.push(`${af.label}+${af.value}${af.unit || ""}`);
  return parts.filter(Boolean).join("・") || "無額外屬性";
}
function calcEquipSellPrice(eq) { return Math.max(8, Math.round(eq.level * 12 * (RARITIES[eq.rarity]?.mult || 1))); }
function calcEquipPower(eq) { return eq ? Math.round((eq.atk || 0) * 3 + (eq.def || 0) * 2 + (eq.hp || 0) * 0.2 + (eq.aspd || 0) * 80) : 0; }

function buildEquipCompareSubcard(newEq, curEq, slotLabel) {
  const mkChip = (lbl, nVal, cVal, isPct = false) => {
    if (!nVal && !cVal) return "";
    const d = isPct ? Math.round((nVal - cVal) * 100) : Math.round(nVal - cVal);
    const cls = d > 0 ? "up" : d < 0 ? "down" : "same", arrow = d > 0 ? "▲" : d < 0 ? "▼" : "＝";
    return `<span class="cmp-chip ${cls}">${lbl} ${d > 0 ? "+" : ""}${d}${isPct ? "%" : ""} ${arrow}</span>`;
  };
  const chips = [mkChip("攻", newEq.atk || 0, curEq?.atk || 0), mkChip("防", newEq.def || 0, curEq?.def || 0), mkChip("血", newEq.hp || 0, curEq?.hp || 0), mkChip("速", newEq.aspd || 0, curEq?.aspd || 0, true)].filter(Boolean);
  const pDiff = calcEquipPower(newEq) - calcEquipPower(curEq);
  const pCls = pDiff > 0 ? "up" : pDiff < 0 ? "down" : "same";
  const pText = pDiff > 0 ? `戰力 +${pDiff} ▲` : pDiff < 0 ? `戰力 ${pDiff} ▼` : "戰力持平";
  const curTitleHtml = curEq ? `<span class="eq-cmp-cur-name r-${curEq.rarity}">目前${slotLabel}：${curEq.name}</span>` : `<span class="eq-cmp-cur-name" style="color:#94a3b8;">目前${slotLabel}：未裝備（空槽）</span>`;
  return `<div class="eq-cmp-subcard"><div class="eq-cmp-head">${curTitleHtml}<span class="eq-cmp-score ${pCls}">${pText}</span></div>${curEq ? `<div class="eq-cmp-cur-stats">穿戴中數值：${formatEquipStats(curEq)}</div>` : ""}<div class="eq-cmp-chips">${chips.length ? chips.join("") : `<span class="cmp-chip same">無屬性差異</span>`}</div></div>`;
}
function renderEquipCompareHTML(newEq, specificWearSlot = null) {
  if (!newEq) return "";
  const type = slotToType(newEq.slot);
  if (type === "ring" && !specificWearSlot) {
    const r1 = state.equipped.ring1 || null, r2 = state.equipped.ring2 || null;
    if (!r1 && !r2) return `<div class="eq-cmp-wrap"><div class="eq-cmp-head"><span style="color:#fde68a;">⚖️ 與目前穿戴比對（雙戒槽皆空）</span></div>${buildEquipCompareSubcard(newEq, null, "戒指")}</div>`;
    return `<div class="eq-cmp-wrap"><div class="eq-cmp-head"><span style="color:#fde68a;">⚖️ 與目前穿戴比對（可選任一戒槽替換）</span></div>${buildEquipCompareSubcard(newEq, r1, "戒槽1")}${buildEquipCompareSubcard(newEq, r2, "戒槽2")}</div>`;
  }
  const wearSlot = specificWearSlot || type;
  return `<div class="eq-cmp-wrap"><div class="eq-cmp-head"><span style="color:#fde68a;">⚖️ 與目前穿戴裝備比對</span></div>${buildEquipCompareSubcard(newEq, state.equipped[wearSlot] || null, specificWearSlot ? WEAR_SLOT_NAMES[specificWearSlot] : ITEM_TYPES[type])}</div>`;
}

function padEmptySlotsHtml(usedCount, fixedTotal) {
  const rem = Math.max(0, fixedTotal - usedCount);
  return rem > 0 ? Array.from({ length: rem }, () => `<div class="inv-slot is-empty"></div>`).join("") : "";
}
function renderBagSlotEntries(filterTab = "all") {
  const entries = [];
  if (filterTab === "all" || filterTab === "equip") {
    for (const eq of state.bagEquip) {
      if (filterTab === "equip" && lastBagFilter !== "all" && slotToType(eq.slot) !== lastBagFilter) continue;
      entries.push({ key: "eq_" + eq.uid, kind: "equip", equip: eq });
    }
  }
  if (filterTab === "items") {
    for (const p of Object.values(POTIONS)) { const cnt = state.potions[p.id] || 0; if (cnt > 0) entries.push({ key: "pot_" + p.id, kind: "potion", potion: p, qty: cnt }); }
  }
  if (filterTab === "all" || filterTab === "relics") {
    for (const rel of state.relics) entries.push({ key: "rel_" + rel.uid, kind: "relic", relic: rel });
  }
  if (filterTab === "all" || filterTab === "scrolls") {
    for (const sc of Object.values(SKILL_SCROLLS)) {
      const cnt = getSkillScrollCount(sc.skillKey);
      if (cnt > 0) entries.push({ key: "scr_" + sc.skillKey, kind: "scroll", scroll: sc, qty: cnt });
    }
  }
  return entries;
}
function renderSlotButtonHTML(entry, isSelected, onClickExpr) {
  if (entry.kind === "equip") {
    const eq = entry.equip;
    const _reqOk = state.level >= getEquipTierReqLv(eq);
    return `<button type="button" class="inv-slot r-border-${eq.rarity} ${isSelected ? "is-selected" : ""}" data-rarity="${eq.rarity}" onclick="${onClickExpr}">${renderEquipIconHTML(eq, "inv-slot-img", 30)}${!_reqOk ? `<span class="inv-lv" style="color:#f87171;border:1px solid rgba(248,113,113,0.7);">L${getEquipTierReqLv(eq)}</span>` : ""}${eq.isNew ? `<span class="inv-new-badge">NEW</span>` : ""}</button>`;
  }
  if (entry.kind === "potion") {
    return `<button type="button" class="inv-slot r-border-${entry.potion.rarity} ${isSelected ? "is-selected" : ""}" onclick="${onClickExpr}">${renderPotionSVG(entry.potion.id, 34)}<span class="inv-qty">×${entry.qty}</span></button>`;
  }
  if (entry.kind === "relic") {
    const cost = entry.relic.repairCost || getRelicRepairCost(entry.relic.itemLevel);
    const canR = state.gold >= cost.gold && Object.entries(cost.mats).every(([k, v]) => getMatCount(k) >= v);
    return `<button type="button" class="inv-slot r-border-ancient ${isSelected ? "is-selected" : ""}" onclick="${onClickExpr}">${renderRelicSVG(34)}<span class="inv-lv">L${entry.relic.itemLevel}</span>${canR ? `<span class="inv-dot"></span>` : ""}</button>`;
  }
  if (entry.kind === "pet") {
    const def = PET_TYPES[entry.pet.type];
    return `<button type="button" class="inv-slot pet-bag-slot ${isSelected ? "is-selected" : ""}" data-rarity="${entry.pet.rarity}" title="${def.petName}" onclick="${onClickExpr}"><span class="pet-bag-icon">${petIconHtml(entry.pet.type)}</span><span class="inv-lv">${def.name}</span></button>`;
  }
  if (entry.kind === "scroll") {
    return `<button type="button" class="inv-slot ${isSelected ? "is-selected" : ""}" style="border-color:${entry.scroll.color};" onclick="${onClickExpr}"><span class="inv-slot-emoji" style="font-size:26px;">📜</span><span class="inv-lv">L${entry.scroll.reqLv}</span><span class="inv-qty">×${entry.qty}</span></button>`;
  }
  return "";
}


/* ---- Equipped Item Card (Diablo-style overlay tooltip) ---- */
function closeEquippedItemCard() {
  const ov = document.getElementById("equipped-item-overlay");
  if (ov) ov.remove();
}

function openEquipItemCard(eq, opts = {}) {
  if (!eq) return;
  closeEquippedItemCard();
  const rarity = RARITIES[eq.rarity] || RARITIES.common;
  const lines = [
    eq.atk ? `攻擊力：${eq.atk}` : "", eq.def ? `防禦力：${eq.def}` : "",
    eq.hp ? `生命值：${eq.hp}` : "", eq.aspd ? `攻擊速度：${Math.round(eq.aspd * 100)}%` : "",
    ...(eq.affixes || []).map(af => `+${af.value}${af.unit || ""} ${af.label}`),
  ].filter(Boolean);
  const unmet = state.level < getEquipTierReqLv(eq);
  const ov = document.createElement("div");
  ov.id = "equipped-item-overlay"; ov.className = "eq-card-overlay";
  ov.innerHTML = `<div class="eq-card" data-rarity="${eq.rarity}" style="--eq-rarity-color:${rarity.color};">
    <button type="button" class="eq-card-close" onclick="closeEquippedItemCard()">×</button>
    <div class="eq-card-art">${renderEquipIconHTML(eq, "eq-card-img", 128)}</div>
    <div class="eq-card-name r-${eq.rarity}">${eq.name}</div>
    <div style="text-align:center;font-weight:900;color:${unmet ? '#f87171' : '#d8c4b0'};">Lv.${eq.level}${unmet ? '・等級不足' : ''}</div>
    <div class="eq-card-affixes">${lines.map(t => `<div class="eq-card-line">${t}</div>`).join("") || '<div class="eq-card-line">無額外屬性</div>'}
      <div class="eq-card-line eq-card-power">戰力評分 ${calcEquipPower(eq)}</div>
    </div>
    ${opts.extraHtml || ""}
    ${opts.showCompare ? renderEquipCompareHTML(eq) : ""}
    <div class="eq-card-actions">${opts.actionsHtml || '<button type="button" class="btn-secondary" onclick="closeEquippedItemCard()">關閉</button>'}</div>
  </div>`;
  ov.addEventListener("click", e => { if (e.target === ov) closeEquippedItemCard(); });
  document.body.appendChild(ov);
}
function openBagEquipCard(uid, tab) {
  const eq = state.bagEquip.find(x => x.uid === uid); if (!eq) return;
  if (eq.isNew) { delete eq.isNew; saveState(); }
  const isRing = slotToType(eq.slot) === "ring";
  const wearBtns = isRing
    ? `<button type="button" class="btn-primary" onclick="closeEquippedItemCard();quickEquipFromBag('${uid}','${tab}','ring1')">左戒</button><button type="button" class="btn-primary" onclick="closeEquippedItemCard();quickEquipFromBag('${uid}','${tab}','ring2')">右戒</button>`
    : `<button type="button" class="btn-primary" onclick="closeEquippedItemCard();quickEquipFromBag('${uid}','${tab}')">穿戴</button>`;
  openEquipItemCard(eq, { showCompare: true, actionsHtml: wearBtns +
    (!inGame ? `<button type="button" class="btn-secondary" onclick="closeEquippedItemCard();sellEquip('${uid}',true)">出售</button>` : "") +
    `<button type="button" class="btn-secondary" onclick="closeEquippedItemCard()">關閉</button>` });
}
function openSelectEquipCard(uid, wearSlot) {
  selectedEquipCandUid = uid;
  const eq = state.bagEquip.find(x => x.uid === uid); if (!eq) return;
  if (eq.isNew) { delete eq.isNew; saveState(); }
  openEquipItemCard(eq, { showCompare: true, wearSlot, actionsHtml:
    `<button type="button" class="btn-primary" onclick="closeEquippedItemCard();equipItem('${uid}','${wearSlot}')">穿戴此裝備</button><button type="button" class="btn-secondary" onclick="closeEquippedItemCard()">關閉</button>` });
}
function openMerchantEquipCard(uid) {
  const eq = state.bagEquip.find(x => x.uid === uid); if (!eq) return;
  openEquipItemCard(eq, { showCompare: true, actionsHtml:
    `<button type="button" class="btn-primary" onclick="closeEquippedItemCard();sellEquip('${uid}',true)">販賣此裝備</button><button type="button" class="btn-secondary" onclick="closeEquippedItemCard()">關閉</button>` });
}
function openSalvageEquipCard(uid) {
  const eq = state.bagEquip.find(x => x.uid === uid); if (!eq) return;
  const y = getEquipSalvageYield(eq);
  const yieldTxt = (y.yields || []).map(v => `${getMatName(v.ingotId)}×${v.qty}`).join("、");
  openEquipItemCard(eq, { showCompare: true,
    extraHtml: `<div class="eq-card-line">分解可得：${yieldTxt}</div>`,
    actionsHtml: `<button type="button" class="btn-primary" onclick="salvageEquip('${uid}','salvage');closeEquippedItemCard()">${eq.rarity === "ancient" ? "⚠️ 確認拆解遠古裝備" : "拆解此裝備"}</button><button type="button" class="btn-secondary" onclick="closeEquippedItemCard()">關閉</button>` });
}
function openWarehouseEquipCard(src, uid) {
  const list = src === "bag" ? state.bagEquip : (state.warehouseEquip || []);
  const eq = list.find(x => x.uid === uid); if (!eq) return;
  openEquipItemCard(eq, { showCompare: true, actionsHtml:
    `<button type="button" class="btn-primary" onclick="closeEquippedItemCard();transferWarehouseItem('${src}','equip','${uid}',1)">${src === "bag" ? "存入倉庫" : "領取至背包"}</button><button type="button" class="btn-secondary" onclick="closeEquippedItemCard()">關閉</button>` });
}

function openEquippedItemCard(wearSlot) {
  const eq = state.equipped[wearSlot];
  if (!eq) { selectedEquipCandUid = null; openEquipSelectModal(wearSlot); return; }
  openEquipItemCard(eq, { wearSlot, actionsHtml:
    `<button type="button" class="btn-secondary" onclick="closeEquippedItemCard();unequipSlot('${wearSlot}')">卸下</button><button type="button" class="btn-primary" onclick="closeEquippedItemCard();selectedEquipCandUid=null;openEquipSelectModal('${wearSlot}')">更換裝備</button><button type="button" class="btn-secondary" onclick="closeEquippedItemCard()">關閉</button>` });
}

/* ---- Character Modal ---- */
function openCharModal(tab = "equip") {
  const tabsHtml = `<div class="modal-tabs"><button class="modal-tab ${tab === "equip" ? "active" : ""}" onclick="openCharModal('equip')">裝備</button><button class="modal-tab ${tab === "skill" ? "active" : ""}" onclick="openCharModal('skill')">技能</button></div>`;
  if (tab === "skill") {
    const cards = [];
    if (hasSkill("cyclone")) {
      cards.push(`<div class="skill-card">
        <div style="display:flex;justify-content:space-between;align-items:center;"><b style="font-size:15px;color:#ffe69c;">🌀 旋風斬</b><span style="font-size:11px;font-weight:900;padding:2px 8px;border-radius:999px;background:#15803d;">已習得</span></div>
        <div style="font-size:12px;color:#e6d5bf;line-height:1.5;">消耗 <b>${CYCLONE_RAGE_COST} 怒氣</b>，造成總攻擊力 <b>1.5 倍</b> 傷害，橫掃周圍 <b>3×3 範圍</b>。</div>
        <div class="skill-demo-box"><svg width="74" height="74" viewBox="0 0 100 100" style="flex-shrink:0;"><rect x="8" y="8" width="84" height="84" rx="14" fill="rgba(0,0,0,0.4)" stroke="#5c432e" stroke-width="2"/><path class="circle-demo-path" d="M50 20 A30 30 0 1 1 49.9 20" fill="none" stroke="#fde047" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="20" r="5" fill="#fff"/></svg><div style="font-size:11.5px;color:#f3e4d0;line-height:1.55;">於礦區<b>畫一個圓圈</b><br/>順／逆時針皆可釋放！</div></div>
      </div>`);
    }
    if (hasSkill("ichimonji")) {
      cards.push(`<div class="skill-card">
        <div style="display:flex;justify-content:space-between;align-items:center;"><b style="font-size:15px;color:#7dd3fc;">⚡ 一文字斬</b><span style="font-size:11px;font-weight:900;padding:2px 8px;border-radius:999px;background:#0369a1;">已習得</span></div>
        <div style="font-size:12px;color:#e6d5bf;line-height:1.5;">消耗 <b>${ICHIMONJI_RAGE_COST} 怒氣</b>，造成總攻擊力 <b>2.0 倍</b> 傷害，貫穿整排 <b>5 格</b>。</div>
        <div class="skill-demo-box" style="background:radial-gradient(circle at 30% 50%,rgba(56,189,248,0.16),rgba(0,0,0,0.28));border-color:#0284c7;"><svg width="74" height="74" viewBox="0 0 100 100" style="flex-shrink:0;"><rect x="8" y="8" width="84" height="84" rx="14" fill="rgba(0,0,0,0.4)" stroke="#0369a1" stroke-width="2"/><line class="ichi-demo-path" x1="14" y1="50" x2="86" y2="50" stroke="#7dd3fc" stroke-width="6" stroke-linecap="round"/><circle cx="16" cy="50" r="5" fill="#fff"/></svg><div style="font-size:11.5px;color:#f3e4d0;line-height:1.55;">於礦區<b>水平單筆劃線</b><br/>左→右／右→左皆可釋放！</div></div>
      </div>`);
    }
    if (hasSkill("parry")) {
      cards.push(`<div class="skill-card">
        <div style="display:flex;justify-content:space-between;align-items:center;"><b style="font-size:15px;color:#67e8f9;">🛡️ 招架</b><span style="font-size:11px;font-weight:900;padding:2px 8px;border-radius:999px;background:#0e7490;">已習得</span></div>
        <div style="font-size:12px;color:#e6d5bf;line-height:1.5;">消耗 <b>${PARRY_RAGE_COST} 怒氣</b>，<b>0.5 秒內</b>被擊中減少 <b>70%</b> 傷害並增加 <b>+${PARRY_REFUND_RAGE} 怒氣</b>。</div>
        <div class="skill-demo-box" style="background:radial-gradient(circle at 30% 50%,rgba(103,232,249,0.16),rgba(0,0,0,0.28));border-color:#0891b2;"><svg width="74" height="74" viewBox="0 0 100 100" style="flex-shrink:0;"><rect x="8" y="8" width="84" height="84" rx="14" fill="rgba(0,0,0,0.4)" stroke="#0891b2" stroke-width="2"/><polyline class="v-demo-path" points="18,74 50,24 82,74" fill="none" stroke="#67e8f9" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18" cy="74" r="5" fill="#fff"/></svg><div style="font-size:11.5px;color:#f3e4d0;line-height:1.55;">於礦區<b>畫倒 V（^）</b><br/>左→上→右／右→上→左皆可！</div></div>
      </div>`);
    }
    const emptyMsg = `<div class="inv-detail-empty">尚未習得任何技能。可至村莊「商人 → 技能卷」購買技能卷，於背包中使用解鎖。</div>`;
    showModal("人物・技能", cards.length ? cards.join("") : emptyMsg, tabsHtml); return;
  }
  const st = getHeroStats(), canUp = canUpgradePickaxe(), pb = getPickaxeBonus(); state.maxHp = st.maxHp;
  const slotCard = (wearSlot) => {
    const eq = state.equipped[wearSlot], lbl = WEAR_SLOT_NAMES[wearSlot];
    if (!eq) return `<button class="equip-slot" onclick="selectedEquipCandUid=null;openEquipSelectModal('${wearSlot}')">${SLOT_LINE_SVGS[wearSlot] || ""}<div class="s-label" style="opacity:0.65;">${lbl}</div><div class="s-lv" style="opacity:0.42;">未裝備</div></button>`;
    return `<button class="equip-slot" data-rarity="${eq.rarity}" aria-label="查看${lbl}：${eq.name}" onclick="openEquippedItemCard('${wearSlot}')">${renderEquipIconHTML(eq, "equip-slot-img", 42)}<div class="s-name r-${eq.rarity}">${eq.name}</div><div class="s-lv" style="color:${state.level < getEquipTierReqLv(eq) ? '#f87171' : '#d8c4b0'};">Lv.${eq.level}</div></button>`;
  };
  const petSlotCard = () => {
    const pet = getEquippedPet();
    if (!pet) return `<button class="equip-slot pet-slot" onclick="openPetModal()" aria-label="寵物裝備欄（未裝備）"><div class="pet-slot-egg">🥚</div><div class="s-label">寵物</div><div class="s-lv" style="opacity:0.55;">未裝備</div></button>`;
    const def = PET_TYPES[pet.type];
    return `<button class="equip-slot pet-slot" data-rarity="${pet.rarity}" onclick="openPetModal()" aria-label="寵物：${pet.name}"><div class="pet-slot-icon">${petIconHtml(pet.type)}</div><div class="s-name r-${pet.rarity}">${pet.name}</div><div class="s-lv">${def.name}</div></button>`;
  };
  showModal("人物・裝備", `
    <div class="char-hero-row">
      <div class="char-stats-grid">
        <div>等級：<b style="color:#fde68a;">Lv.${state.level}</b></div><div>生命：<b style="color:#fb7185;">${Math.round(state.hp)}/${state.maxHp}</b></div>
        <div>攻擊：<b style="color:#fbbf24;">${st.atk}</b></div><div>防禦：<b style="color:#93c5fd;">${st.def}</b></div>
        <div>攻速CD：<b style="color:#86efac;">${st.cd.toFixed(2)}s</b></div><div>怒氣：<b style="color:#f59e0b;">${getNormalizedRage()}/${MAX_RAGE}</b></div>
        <div>最深深度：<b style="color:#7dd3fc;">${state.maxDepth}m</b></div><div>寵物：<b style="color:#fde68a;">${getEquippedPet() ? getEquippedPet().name : "未裝備"}</b></div>
      </div>
    </div>
    <div class="equip-grid-3x4">
      <div class="equip-slot center-spacer"><div class="s-label">深淵冒險者</div></div>${slotCard("helmet")}<div class="equip-slot center-spacer"><div class="s-label">戰力總評</div><div class="s-name" style="color:#fde047;">${Math.round(st.atk * 3 + st.def * 2 + st.maxHp * 0.2)}</div></div>
      ${slotCard("weapon")}${slotCard("armor")}${slotCard("gloves")}
      ${slotCard("ring1")}${slotCard("pants")}${slotCard("ring2")}
      <button class="equip-slot pickaxe-slot" onclick="openPickaxeUpgradeModal()"><div style="font-size:32px;">⛏️</div><div class="s-name" style="color:${(PICKAXE_TIERS[state.pickaxeLv]||PICKAXE_TIERS[1]).color};">${(PICKAXE_TIERS[state.pickaxeLv]||PICKAXE_TIERS[1]).name}</div><div class="s-lv">第${state.pickaxeLv}階・攻+${pb.atk}</div></button>${slotCard("boots")}${petSlotCard()}
    </div>`, tabsHtml);
}


function petCardHtml(pet, actionHtml) {
  const def = PET_TYPES[pet.type], rar = RARITIES[pet.rarity];
  return `<div class="pet-card" data-rarity="${pet.rarity}">
    <div class="pet-card-icon">${petIconHtml(pet.type)}</div>
    <div class="pet-card-info">
      <div class="pet-card-name r-${pet.rarity}">${def.petName} <span class="pet-card-rarity">${rar.name}・${def.name}</span></div>
      <div class="pet-card-effect pet-card-effect-gold">${pet.type === "buff" ? "增加人物攻擊力20%" : def.effect}</div>
      <div class="pet-card-effect">寵物攻擊力：人物攻擊力的${(petDamagePct(pet) * 100).toFixed(1).replace(/\.0$/, "")}%傷害</div>
      <div class="pet-card-effect">自動拾取礦物</div>
    </div>
    ${actionHtml}
  </div>`;
}
function sortedPetEntries() {
  return petBagList().map((pet, index) => ({ pet, index }))
    .sort((a, b) => (RARITIES[b.pet.rarity]?.order || 0) - (RARITIES[a.pet.rarity]?.order || 0));
}
function openPetModal() {
  const equipped = getEquippedPet();
  const entries = sortedPetEntries();
  const equippedHtml = equipped
    ? petCardHtml(equipped, `<button class="btn-secondary" onclick="unequipPet('petModal')">卸下</button>`)
    : `<div class="pet-empty"><div class="pet-slot-egg pet-empty-egg">🥚</div><div>寵物裝備欄未裝備</div>
       <div class="pet-empty-hint">寵物先放入背包「道具」欄，不會自動生效；<br>從下方或道具欄裝備後才會生效。</div></div>`;
  const cards = entries.map(({ pet, index }) =>
    petCardHtml(pet, `<button class="btn-primary" onclick="equipPetAt(${index},'petModal')">裝備</button>`)).join("");
  showModal("🐾 寵物裝備欄", `
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <button class="btn-secondary" style="padding:5px 11px;" onclick="openCharModal('equip')">← 返回人物欄</button>
      <span style="font-size:11.5px;color:#d8c4b0;">道具欄 <b>${countBagTabUsedSlots("props")} / ${BAG_MAX_SLOTS}</b> 格</span>
    </div>
    <div class="inv-section-lbl"><span>裝備中（生效）</span></div>
    ${equippedHtml}
    <div class="inv-section-lbl"><span>道具欄寵物（未生效，每隻佔 1 格）</span></div>
    ${entries.length ? `<div class="pet-card-list">${cards}</div>`
      : `<div class="inv-detail-empty">道具欄裡沒有寵物。冒險中連結 4 個以上同種礦物並敲破時，有機率掉落寵物；連結越多機率越高，樓層越深稀有度越好。</div>`}
    <div class="pet-test-row"><button class="btn-secondary" onclick="grantTestPet()">🧪 測試：隨機獲得一隻寵物（進道具欄）</button></div>
  `, "", () => openCharModal("equip"));
}
function refreshAfterPetChange(returnTo) {
  petState.mode = "patrol"; petState.path = []; petState.castKind = null;
  saveState(); updatePetBuffBar(true);
  if (returnTo === "bag") openBagModal("props");
  else openPetModal();
}
function equipPetAt(index, returnTo = "petModal") {
  const pet = petBagList()[index];
  if (!pet) return;
  const old = getEquippedPet();
  // Taking this pet out frees its props slot, so the old pet always fits back.
  removePetFromBagAt(index);
  if (old) petBagList().push(old);
  state.equippedPet = pet;
  AudioEngine.playEquip();
  refreshAfterPetChange(returnTo);
}
function unequipPet(returnTo = "petModal") {
  const old = getEquippedPet();
  if (!old) return;
  if (!canAddPetToBag()) {
    showBagFullCenterToast("道具欄已滿");
    return;
  }
  petBagList().push(old);
  state.equippedPet = null;
  hidePetCompanion();
  showToast(`🐾 已卸下「${old.name}」，回到道具欄並停用效果`);
  refreshAfterPetChange(returnTo);
}

function openEquipSelectModal(wearSlot) {
  const reqType = slotToType(wearSlot), cur = state.equipped[wearSlot];
  const cands = state.bagEquip.filter(x => slotToType(x.slot) === reqType);
  if (!selectedEquipCandUid || !cands.some(x => x.uid === selectedEquipCandUid)) selectedEquipCandUid = cands[0]?.uid || null;
  const selEq = cands.find(x => x.uid === selectedEquipCandUid) || null;
  if (selEq && selEq.isNew) { delete selEq.isNew; saveState(); }
  const gridHtml = cands.map(eq => renderSlotButtonHTML({ kind: "equip", equip: eq }, eq.uid === selectedEquipCandUid, `selectedEquipCandUid='${eq.uid}';openSelectEquipCard('${eq.uid}','${wearSlot}')`)).join("") + padEmptySlotsHtml(cands.length, Math.max(5, Math.ceil(cands.length / 5) * 5));
  const detailHtml = !selEq
    ? `<div class="inv-detail-empty">背包內無可裝備的「${ITEM_TYPES[reqType]}」。</div>`
    : `<div class="inv-detail-top"><div class="inv-detail-icon r-border-${selEq.rarity}">${renderEquipIconHTML(selEq, "inv-slot-img", 30)}</div><div class="inv-detail-info"><div class="inv-detail-title r-${selEq.rarity}">${selEq.name}${state.level < getEquipTierReqLv(selEq) ? ` <span style="color:#f87171;font-size:11px;font-weight:900;">(需Lv.${getEquipTierReqLv(selEq)})</span>` : ""}</div><div class="inv-detail-sub">${RARITIES[selEq.rarity]?.name || ""}・${ITEM_TYPES[reqType]}・${renderEquipReqLvHTML(selEq)}・${formatEquipStats(selEq)}</div></div></div>
      ${renderEquipCompareHTML(selEq, wearSlot)}
      <div class="inv-detail-actions"><button class="btn-primary" onclick="equipItem('${selEq.uid}','${wearSlot}')">穿戴此裝備</button></div>`;
  const curBar = cur ? `<div class="inv-detail-panel" style="border-color:${RARITIES[cur.rarity]?.color || "#6b4e34"};"><div class="inv-detail-top"><div class="inv-detail-icon r-border-${cur.rarity}">${renderEquipIconHTML(cur, "inv-slot-img", 30)}</div><div class="inv-detail-info"><div class="inv-detail-title r-${cur.rarity}">[穿戴中] ${cur.name}</div><div class="inv-detail-sub">${renderEquipReqLvHTML(cur)}・${formatEquipStats(cur)}</div></div><button class="btn-secondary" onclick="unequipSlot('${wearSlot}')">卸下</button></div></div>` : "";
  showModal(`更換裝備・${ITEM_TYPES[reqType]}`, `
    <div style="display:flex;justify-content:space-between;align-items:center;"><button class="btn-secondary" style="padding:5px 11px;" onclick="openCharModal('equip')">← 返回</button><span style="font-size:11.5px;color:#d8c4b0;">欄位：<b>${WEAR_SLOT_NAMES[wearSlot]}${reqType === "ring" ? "（不分左右）" : ""}</b></span></div>
    ${curBar}
    <div class="inv-section-lbl"><span>背包可替換裝備 (${cands.length})</span></div>
    <div class="inv-grid">${gridHtml}</div>
    <div class="inv-detail-panel">${detailHtml}</div>`, "", () => openCharModal("equip"));
}
function equipItem(uid, wearSlot, silentReturn = false) {
  const idx = state.bagEquip.findIndex(x => x.uid === uid); if (idx < 0) return;
  const peekItem = state.bagEquip[idx];
  const reqLv = getEquipTierReqLv(peekItem);
  if (state.level < reqLv) {
    showToast(`⚠️ 需角色達 Lv.${reqLv} 才能穿戴此階裝備（目前 Lv.${state.level}）`);
    return;
  }
  const item = state.bagEquip.splice(idx, 1)[0];
  delete item.isNew;
  let targetSlot = wearSlot;
  if (!targetSlot) {
    if (slotToType(item.slot) === "ring") targetSlot = !state.equipped.ring1 ? "ring1" : !state.equipped.ring2 ? "ring2" : "ring1";
    else targetSlot = slotToType(item.slot);
  }
  if (state.equipped[targetSlot]) state.bagEquip.push(state.equipped[targetSlot]);
  state.equipped[targetSlot] = item;
  const prevHp = state.hp, st = getHeroStats(); state.maxHp = st.maxHp;
  if (!inGame) { state.hp = state.maxHp; renderLobby(); }
  else { state.hp = Math.min(state.maxHp, state.hp); updateHUD(); updateRageAndHpAuras(); }
  AudioEngine.playEquip();
  saveState();
  showToast(!inGame && state.hp > prevHp ? `已穿戴「${item.name}」（生命已補滿）` : `已穿戴「${item.name}」`);
  if (!silentReturn) openCharModal("equip");
}
function unequipSlot(wearSlot) {
  if (!state.equipped[wearSlot]) return;
  if (!canAddToBag("equip")) { showToast(`📦 背包已滿（${BAG_MAX_SLOTS}/${BAG_MAX_SLOTS}），無法卸下裝備！`); return; }
  const prevHp = state.hp;
  state.bagEquip.push(state.equipped[wearSlot]); state.equipped[wearSlot] = null;
  const st = getHeroStats(); state.maxHp = st.maxHp;
  if (!inGame) { state.hp = state.maxHp; renderLobby(); }
  else { state.hp = Math.min(state.maxHp, state.hp); updateHUD(); updateRageAndHpAuras(); }
  saveState();
  if (!inGame && state.hp > prevHp) showToast("已卸下裝備（生命已補滿）");
  openCharModal("equip");
}

function openPickaxeUpgradeModal() {
  const t = Math.max(1, Math.min(5, Math.round(state.pickaxeLv || 1)));
  const info = PICKAXE_TIERS[t] || PICKAXE_TIERS[1];
  showModal("目前十字鎬", `<div style="text-align:center;font-size:42px;">⛏️</div>
    <div style="text-align:center;font-size:16px;font-weight:900;color:${info.color};">第 ${t} 階・${info.name}</div>
    <div style="background:#17110d;border:1px solid #4e3928;border-radius:12px;padding:10px;font-size:12.5px;text-align:center;">攻擊加成：<b style="color:#fbbf24;">+${info.atk}</b>　攻速加成：<b style="color:#86efac;">+${Math.round(info.aspd * 100)}%</b></div>
    <div style="font-size:12px;color:#e6cfa8;line-height:1.6;">• <b>第 1～3 階十字鎬</b>：可至村莊 <b>商人 → 十字鎬</b> 直接購買。<br/>• <b>第 4 階（傳奇）／第 5 階（遠古）十字鎬</b>：僅能透過掉落取得鍛造配方後，於 <b>鍛造 → 打造</b> 製作。</div>
    `, "", () => openCharModal("equip"));
}

/* ---- Bag Modal ---- */

function getEquipSalvageYield(eq) {
  const tier = Math.max(1, Math.min(5, getEquipTier(eq)));
  const rOrder = (RARITIES[eq.rarity] && RARITIES[eq.rarity].order) || 0;
  const ingotOrder = ["copperIngot", "ironIngot", "silverIngot", "goldIngot", "mithrilIngot", "bloodIngot"];
  const idx = Math.max(0, Math.min(ingotOrder.length - 1, rOrder));
  const ingotId = ingotOrder[idx];
  const qty = Math.max(1, tier + Math.floor(rOrder / 2));
  const yields = [{ ingotId, qty }];
  const bonusChance = [0.10, 0.15, 0.20, 0.25, 0.30, 0.35][idx] || 0.10;
  if (idx < ingotOrder.length - 1 && Math.random() < bonusChance) yields.push({ ingotId: ingotOrder[idx + 1], qty: 1 });
  return { ingotId, qty, yields };
}

function salvageEquip(uid, returnTab = "all") {
  if (Object.values(state.equipped || {}).some(x => x && x.uid === uid)) {
    showToast("已穿戴中的裝備無法分解，請先卸下"); return;
  }
  if ((state.warehouseEquip || []).some(x => x && x.uid === uid)) {
    showToast("倉庫內裝備無法拆解，請先取出至背包"); return;
  }
  const list = state.bagEquip;
  const idx = list.findIndex(x => x.uid === uid);
  if (idx < 0) { showToast("僅能分解背包內的裝備"); return; }
  const eq = list[idx];
  const { yields } = getEquipSalvageYield(eq);
  list.splice(idx, 1);
  salvageConfirmUid = null;
  yields.forEach(y => { state.ingots[y.ingotId] = (state.ingots[y.ingotId] || 0) + y.qty; });
  const igName = yields.map(y => `${(INGOTS[y.ingotId] && INGOTS[y.ingotId].name) || y.ingotId} ×${y.qty}`).join("、");
  selectedBagKey = null;
  AudioEngine.playAnvil(1);
  showToast(`🔨 分解「${eq.name}」獲得 ${igName}`);
  saveState();
  if (inGame) updateHUD(); else renderLobby();
  if (returnTab === "salvage") openForgeModal("salvage");
  else openBagModal(returnTab);
}

function openBagModal(tab = "all") {
  state.unreadBag = 0; saveState();
  const used = countBagUsedSlots();
  const tabsHtml = `<div class="modal-tabs">
    <button class="modal-tab ${tab==="all"?"active":""}" onclick="selectedBagKey=null;openBagModal('all')">全部</button>
    <button class="modal-tab ${tab==="equip"?"active":""}" onclick="selectedBagKey=null;openBagModal('equip')">裝備(${state.bagEquip.length})</button>
    <button class="modal-tab ${tab==="items"?"active":""}" onclick="selectedBagKey=null;openBagModal('items')">藥水</button>
    <button class="modal-tab ${tab==="relics"?"active":""}" onclick="selectedBagKey=null;openBagModal('relics')">遺物(${state.relics.length})</button>
    <button class="modal-tab ${tab==="scrolls"?"active":""}" onclick="selectedBagKey=null;openBagModal('scrolls')">技能卷</button>
  </div>`;
  const entries = renderBagSlotEntries(tab);
  const sel = entries.find(e => String(e.key) === String(selectedBagKey)) || (entries.length ? entries[0] : null);
  if (sel && String(sel.key) !== String(selectedBagKey)) selectedBagKey = sel.key;
  if (sel && sel.kind === "equip" && sel.equip && sel.equip.isNew) { delete sel.equip.isNew; saveState(); }
  const filterRow = tab === "equip"
    ? `<div class="chip-row">${[["all","全部"], ...Object.entries(ITEM_TYPES)].map(([k, lbl]) => `<button class="filter-chip ${lastBagFilter===k?"active":""}" onclick="lastBagFilter='${k}';selectedBagKey=null;openBagModal('equip')">${lbl}</button>`).join("")}</div>`
    : tab === "relics"
    ? `<div style="font-size:11px;color:#e9d5ff;background:rgba(168,85,247,0.14);border:1px solid #7e22ce;border-radius:9px;padding:6px 9px;">ℹ️ 遺物欄僅供檢視；如需修復古代遺物，請前往村莊 <b>鍛造 → 修復</b> 分頁。</div>` : "";
  const totalShow = tab === "all" ? BAG_MAX_SLOTS : Math.max(10, Math.ceil(entries.length / 5) * 5);
  const gridHtml = entries.map(e => renderSlotButtonHTML(e, String(e.key) === String(selectedBagKey), e.kind === "equip" ? `openBagEquipCard('${e.equip.uid}','${tab}')` : "selectedBagKey='" + String(e.key).replace(/'/g, "\\'") + "';openBagModal('" + tab + "')")).join("") + padEmptySlotsHtml(entries.length, totalShow);

  let detailHtml = `<div class="inv-detail-empty">點選上方格子查看物品資訊與操作</div>`;
  if (sel) {
    if (sel.kind === "equip") {
      const eq = sel.equip, bothRings = slotToType(eq.slot) === "ring" && !!(state.equipped.ring1 && state.equipped.ring2);
      const reqLv = getEquipTierReqLv(eq);
      const canEquip = state.level >= reqLv;
      const disAttr = canEquip ? "" : 'disabled title="等級不足，無法裝備"';
      const equipBtns = bothRings
        ? `<button class="btn-primary" ${disAttr} onclick="quickEquipFromBag('${eq.uid}','${tab}','ring1')">${canEquip ? "換到戒槽1" : `Lv.${reqLv}・等級不足`}</button><button class="btn-primary" ${disAttr} onclick="quickEquipFromBag('${eq.uid}','${tab}','ring2')">${canEquip ? "換到戒槽2" : `Lv.${reqLv}・等級不足`}</button>`
        : `<button class="btn-primary" ${disAttr} onclick="quickEquipFromBag('${eq.uid}','${tab}')">${canEquip ? "裝備" : `Lv.${reqLv}・等級不足`}</button>`;
      const sellActionHtml = inGame
        ? ""
        : `<button class="btn-secondary" onclick="sellEquip('${eq.uid}',false,'${tab}')">出售</button>`;
      detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon r-border-${eq.rarity}">${renderEquipIconHTML(eq, "inv-slot-img", 30)}</div><div class="inv-detail-info"><div class="inv-detail-title r-${eq.rarity}">${eq.name} <span style="color:${state.level < getEquipTierReqLv(eq) ? '#f87171' : '#86efac'};font-size:12px;font-weight:900;margin-left:4px;">Lv.${eq.level}${state.level < getEquipTierReqLv(eq) ? '・等級不足' : ''}</span></div><div class="inv-detail-sub">${RARITIES[eq.rarity]?.name || ""}・${ITEM_TYPES[slotToType(eq.slot)]}・${renderEquipReqLvHTML(eq)}・${formatEquipStats(eq)}</div>${inGame ? "" : `<div class="inv-detail-sub" style="color:#fde047;">出售價格：💰 ${calcEquipSellPrice(eq)}</div>`}</div></div>${renderEquipCompareHTML(eq)}<div class="inv-detail-actions">${equipBtns}${sellActionHtml}</div>`;
    } else if (sel.kind === "potion") {
      const p = sel.potion;
      detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon r-border-${p.rarity}">${renderPotionSVG(p.id, 36)}</div><div class="inv-detail-info"><div class="inv-detail-title r-${p.rarity}">${p.name} ×${sel.qty}</div><div class="inv-detail-sub">立即恢復 40% 生命（${getPotionHealAmount()} HP・上限 ${POTION_MAX_CARRY} 瓶）</div></div></div><div class="inv-detail-actions"><button class="btn-primary" onclick="usePotionFromBag('${p.id}','${tab}')">使用 1 瓶</button></div>`;
    } else if (sel.kind === "relic") {
      const rel = sel.relic, cost = rel.repairCost || getRelicRepairCost(rel.itemLevel);
      const matsStr = Object.entries(cost.mats).map(([k, v]) => `<span style="color:${getMatCount(k) >= v ? "#86efac" : "#fca5a5"};">${getMatName(k)} ${getMatCount(k)}/${v}</span>`).join("・");
      detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon r-border-ancient">${renderRelicSVG(36)}</div><div class="inv-detail-info"><div class="inv-detail-title r-ancient">${rel.name} (Lv.${rel.itemLevel})</div><div class="inv-detail-sub">修復需求：${state.gold}/${cost.gold}金・${matsStr}</div></div></div><div style="font-size:11px;color:#fcd34d;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.45);border-radius:8px;padding:6px 8px;">🔒 此欄位不可直接修復，請前往村莊 <b>鍛造 → 修復</b> 進行修復。</div>`;
    } else if (sel.kind === "scroll") {
      const sc = sel.scroll, already = hasSkill(sc.skillKey), lvOk = state.level >= sc.reqLv;
      const statusNote = already
        ? `<div style="font-size:11px;color:#86efac;">✓ 已習得此技能</div>`
        : !lvOk
        ? `<div style="font-size:11px;color:#fca5a5;">需達 Lv.${sc.reqLv} 才可使用（目前 Lv.${state.level}）</div>`
        : `<div style="font-size:11px;color:#fde68a;">可使用並解鎖「${sc.name.replace("技能卷：","")}」</div>`;
      detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon" style="border-color:${sc.color};font-size:28px;">📜</div><div class="inv-detail-info"><div class="inv-detail-title" style="color:${sc.color};">${sc.name} ×${sel.qty}</div><div class="inv-detail-sub">需求 Lv.${sc.reqLv}・${sc.desc}</div>${statusNote}</div></div><div class="inv-detail-actions"><button class="btn-primary" ${(already || !lvOk) ? "disabled" : ""} onclick="useSkillScroll('${sc.skillKey}','${tab}')">${already ? "已習得" : "使用解鎖"}</button></div>`;
    }
  }

  showModal("人物背包", `<div class="inv-cap-bar ${used >= BAG_MAX_SLOTS ? "is-full" : ""}"><span>🎒 背包容量</span><span><b>${used} / ${BAG_MAX_SLOTS}</b> 格（原礦/礦錠存鍛造台）</span></div>${filterRow}<div class="inv-grid">${gridHtml}</div><div class="inv-detail-panel">${detailHtml}</div>`, tabsHtml);
}
function usePotionFromBag(pid, returnTab = "items") {
  const now = performance.now();
  if (now < potionCdEndAt) {
    showToast(`⏳ 藥水冷卻中（${((potionCdEndAt - now) / 1000).toFixed(1)}s）`);
    return;
  }
  if ((state.potions[pid] || 0) <= 0) return;
  potionCdEndAt = now + POTION_CD_MS;
  state.potions[pid]--; state.hp = Math.min(state.maxHp, state.hp + getPotionHealAmount());
  AudioEngine.playHeal(); saveState(); updateHUD(); updateRageAndHpAuras(); openBagModal(returnTab);
}
function useSkillScroll(skillKey, returnTab = "scrolls") {
  const sc = SKILL_SCROLLS[skillKey]; if (!sc) return;
  if (hasSkill(skillKey)) { showToast("已習得此技能！"); return; }
  if (state.level < sc.reqLv) { showToast(`需達 Lv.${sc.reqLv} 才能使用此技能卷！`); return; }
  if (getSkillScrollCount(skillKey) <= 0) return;
  state.skillScrolls[skillKey]--;
  state.unlockedSkills[skillKey] = true;
  AudioEngine.playLevelUp();
  saveState();
  showToast(`✨ 已解鎖技能「${sc.name.replace("技能卷：","")}」！`);
  openBagModal(returnTab);
}

function quickEquipFromBag(uid, returnTab = "equip", wearSlot = null) {
  const eq = state.bagEquip.find(x => x.uid === uid);
  const reqLv = eq ? getEquipTierReqLv(eq) : 1;
  if (eq && state.level < reqLv) {
    showToast(`⚠️ 需角色達 Lv.${reqLv} 才能穿戴此階裝備（目前 Lv.${state.level}）`);
    return;
  }
  equipItem(uid, wearSlot, true);
  selectedBagKey = null;
  openBagModal(returnTab);
}
function sellEquip(uid, fromMerchant = false, returnTab = "equip") {
  if (inGame && !fromMerchant) { showToast("採礦中無法出售物品，請返回村莊！"); return; }
  const idx = state.bagEquip.findIndex(x => x.uid === uid); if (idx < 0) return;
  const eq = state.bagEquip.splice(idx, 1)[0], pr = calcEquipSellPrice(eq);
  state.gold += pr; AudioEngine.playCoinCascade(); saveState(); showToast(`出售「${eq.name}」+${pr} 金幣`);
  if (fromMerchant) { selectedMerchKey = null; openMerchantModal("equip"); } else { selectedBagKey = null; openBagModal(returnTab); }
}

/* ---- Warehouse Modal ---- */
function buildContainerEntries(isWh) {
  const entries = [];
  const equips = isWh ? state.warehouseEquip : state.bagEquip, relics = isWh ? state.warehouseRelics : state.relics;
  const pots = isWh ? state.warehousePotions : state.potions, pfx = isWh ? "wh_" : "bg_";
  for (const eq of equips) entries.push({ key: pfx + "eq_" + eq.uid, src: isWh ? "wh" : "bag", kind: "equip", equip: eq });
  for (const rel of relics) entries.push({ key: pfx + "rel_" + rel.uid, src: isWh ? "wh" : "bag", kind: "relic", relic: rel });
  for (const p of Object.values(POTIONS)) { const cnt = pots[p.id] || 0; if (cnt > 0) entries.push({ key: pfx + "pot_" + p.id, src: isWh ? "wh" : "bag", kind: "potion", potion: p, qty: cnt }); }
  return entries;
}
function openWarehouseModal() {
  const whEntries = buildContainerEntries(true), bagEntries = buildContainerEntries(false), allEntries = [...whEntries, ...bagEntries];
  if (selectedWhKey && !allEntries.some(e => e.key === selectedWhKey)) selectedWhKey = null;
  if (!selectedWhKey && allEntries.length) selectedWhKey = allEntries[0].key;
  const sel = allEntries.find(e => e.key === selectedWhKey) || null;
  const whUsed = countWarehouseUsedSlots(), bagUsed = countBagUsedSlots();
  const whGrid = whEntries.map(e => renderSlotButtonHTML(e, e.key === selectedWhKey, `onWarehouseSlotClick('${e.key}')`)).join("") + padEmptySlotsHtml(whEntries.length, WAREHOUSE_MAX_SLOTS);
  const bagGrid = bagEntries.map(e => renderSlotButtonHTML(e, e.key === selectedWhKey, `onWarehouseSlotClick('${e.key}')`)).join("") + padEmptySlotsHtml(bagEntries.length, Math.max(BAG_MAX_SLOTS, Math.ceil(bagEntries.length / 5) * 5));
  let detailHtml = `<div class="inv-detail-empty">點選倉庫或背包格子進行存取</div>`;
  if (sel) {
    const toWh = sel.src === "bag", dirTxt = toWh ? "存入倉庫" : "領取至背包";
    if (sel.kind === "equip") detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon r-border-${sel.equip.rarity}">${renderEquipIconHTML(sel.equip, "inv-slot-img", 30)}</div><div class="inv-detail-info"><div class="inv-detail-title r-${sel.equip.rarity}">${sel.equip.name}</div><div class="inv-detail-sub">${toWh ? "位於背包" : "位於倉庫"}・${formatEquipStats(sel.equip)}</div></div></div><div class="inv-detail-actions"><button class="btn-primary" onclick="transferWarehouseItem('${sel.src}','equip','${sel.equip.uid}',1)">${dirTxt}</button></div>`;
    else if (sel.kind === "relic") detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon r-border-ancient">${renderRelicSVG(34)}</div><div class="inv-detail-info"><div class="inv-detail-title r-ancient">${sel.relic.name} (Lv.${sel.relic.itemLevel})</div><div class="inv-detail-sub">${toWh ? "位於背包" : "位於倉庫"}・古代遺物</div></div></div><div class="inv-detail-actions"><button class="btn-primary" onclick="transferWarehouseItem('${sel.src}','relic','${sel.relic.uid}',1)">${dirTxt}</button></div>`;
    else if (sel.kind === "potion") detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon r-border-${sel.potion.rarity}">${renderPotionSVG(sel.potion.id, 34)}</div><div class="inv-detail-info"><div class="inv-detail-title r-${sel.potion.rarity}">${sel.potion.name} ×${sel.qty}</div><div class="inv-detail-sub">${toWh ? "位於背包" : "位於倉庫"}・恢復 40% 生命（${getPotionHealAmount()} HP）</div></div></div><div class="inv-detail-actions"><button class="btn-secondary" onclick="transferWarehouseItem('${sel.src}','potion','${sel.potion.id}',1)">${dirTxt}×1</button><button class="btn-primary" onclick="transferWarehouseItem('${sel.src}','potion','${sel.potion.id}',${sel.qty})">全部${toWh ? "存入" : "領取"}</button></div>`;
  }
  showModal("村莊倉庫", `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;"><span style="font-size:11.5px;color:#d6c3af;">點擊物品於背包與倉庫間搬移</span><button class="quick-toggle-btn ${whQuickTransfer ? "active" : ""}" onclick="whQuickTransfer=!whQuickTransfer;openWarehouseModal()">${whQuickTransfer ? "⚡ 快速移轉：開" : "⚡ 快速移轉：關"}</button></div>
    <div class="inv-detail-panel">${detailHtml}</div>
    <div class="inv-section-lbl"><span>📦 倉庫容量</span><span style="color:${whUsed >= WAREHOUSE_MAX_SLOTS ? "#fb7185" : "#fde047"};">${whUsed} / ${WAREHOUSE_MAX_SLOTS}</span></div>
    <div class="inv-scroll-wrap"><div class="inv-grid">${whGrid}</div></div>
    <div class="inv-section-lbl"><span>🎒 背包（各欄獨立 ${BAG_MAX_SLOTS} 格）</span><span style="color:#7dd3fc;">裝${state.bagEquip.length} / 遺${state.relics.length} / 道${countBagTabUsedSlots("props")}</span></div>
    <div class="inv-scroll-wrap"><div class="inv-grid">${bagGrid}</div></div>`);
}
function onWarehouseSlotClick(key) {
  if (!whQuickTransfer) { selectedWhKey = key; const _e = [...buildContainerEntries(true), ...buildContainerEntries(false)].find(x => x.key === key); if (_e && _e.kind === "equip") { openWarehouseEquipCard(_e.src, _e.equip.uid); return; } openWarehouseModal(); return; }
  const entry = [...buildContainerEntries(true), ...buildContainerEntries(false)].find(e => e.key === key); if (!entry) return;
  if (entry.kind === "equip") transferWarehouseItem(entry.src, "equip", entry.equip.uid, 1);
  else if (entry.kind === "relic") transferWarehouseItem(entry.src, "relic", entry.relic.uid, 1);
  else transferWarehouseItem(entry.src, "potion", entry.potion.id, entry.qty);
}
function transferWarehouseItem(src, kind, id, qty) {
  const toWh = src === "bag";
  if (kind === "equip") {
    const fromArr = toWh ? state.bagEquip : state.warehouseEquip, toArr = toWh ? state.warehouseEquip : state.bagEquip;
    const idx = fromArr.findIndex(x => x.uid === id); if (idx < 0) return;
    if (toWh ? !canAddToWarehouse("equip") : !canAddToBag("equip")) { showToast(toWh ? `倉庫已滿 (${WAREHOUSE_MAX_SLOTS}/${WAREHOUSE_MAX_SLOTS})` : `背包已滿 (${BAG_MAX_SLOTS}/${BAG_MAX_SLOTS})`); return; }
    const [item] = fromArr.splice(idx, 1); toArr.push(item); AudioEngine.playPickup(); showToast(toWh ? `存入「${item.name}」` : `領取「${item.name}」`);
  } else if (kind === "relic") {
    const fromArr = toWh ? state.relics : state.warehouseRelics, toArr = toWh ? state.warehouseRelics : state.relics;
    const idx = fromArr.findIndex(x => x.uid === id); if (idx < 0) return;
    if (toWh ? !canAddToWarehouse("relic") : !canAddToBag("relic")) { showToast(toWh ? `倉庫已滿 (${WAREHOUSE_MAX_SLOTS}/${WAREHOUSE_MAX_SLOTS})` : `背包已滿 (${BAG_MAX_SLOTS}/${BAG_MAX_SLOTS})`); return; }
    const [rel] = fromArr.splice(idx, 1); toArr.push(rel); AudioEngine.playPickup(); showToast(toWh ? `存入「${rel.name}」` : `領取「${rel.name}」`);
  } else if (kind === "potion") {
    const fromMap = toWh ? state.potions : state.warehousePotions, toMap = toWh ? state.warehousePotions : state.potions;
    let moveQty = Math.min(qty, fromMap[id] || 0); if (moveQty <= 0) return;
    if (!toWh) {
      const remCap = Math.max(0, POTION_MAX_CARRY - getTotalBagPotions());
      if (remCap <= 0) { showToast(`🧪 藥水已達攜帶上限 (${POTION_MAX_CARRY}/${POTION_MAX_CARRY} 瓶)`); return; }
      moveQty = Math.min(moveQty, remCap);
    }
    if (toWh ? !canAddToWarehouse("potion", id) : !canAddToBag("potion", id)) { showToast(toWh ? `倉庫已滿 (${WAREHOUSE_MAX_SLOTS}/${WAREHOUSE_MAX_SLOTS})` : `背包已滿 (${BAG_MAX_SLOTS}/${BAG_MAX_SLOTS})`); return; }
    fromMap[id] -= moveQty; toMap[id] = (toMap[id] || 0) + moveQty; AudioEngine.playPickup(); showToast(`${toWh ? "存入" : "領取"} ${POTIONS[id].name} ×${moveQty}`);
  }
  selectedWhKey = null; saveState(); openWarehouseModal();
}

/* ---- Merchant Modal ---- */
const PET_SELL_BASE_BY_RARITY = { common: 60, uncommon: 140, rare: 320, epic: 650, legendary: 1400, ancient: 3000 };
function calcPetSellPrice(pet) {
  const basePrice = PET_SELL_BASE_BY_RARITY[pet.rarity] || PET_SELL_BASE_BY_RARITY.common;
  return Math.max(1, Math.round(basePrice * (0.75 + petDamagePct(pet))));
}
function sellPetAt(index) {
  const pet = petBagList()[index];
  if (!pet) return;
  const price = calcPetSellPrice(pet);
  removePetFromBagAt(index);
  state.gold += price;
  selectedMerchKey = null;
  AudioEngine.playCoinCascade();
  saveState();
  updatePetBuffBar(true);
  showToast(`出售${RARITIES[pet.rarity].name}寵物「${pet.name}」+${price} 金幣`);
  openMerchantModal("misc");
}
function openMerchantModal(tab = "equip") {
  const tabsHtml = `<div class="modal-tabs"><button class="modal-tab ${tab==="equip"?"active":""}" onclick="selectedMerchKey=null;openMerchantModal('equip')">裝備</button><button class="modal-tab ${tab==="ores"?"active":""}" onclick="selectedMerchKey=null;openMerchantModal('ores')">礦產</button><button class="modal-tab ${tab==="misc"?"active":""}" onclick="selectedMerchKey=null;openMerchantModal('misc')">雜貨</button><button class="modal-tab ${tab==="scrolls"?"active":""}" onclick="selectedMerchKey=null;openMerchantModal('scrolls')">技能卷</button><button class="modal-tab ${tab==="pickaxes"?"active":""}" onclick="selectedMerchKey=null;openMerchantModal('pickaxes')">十字鎬</button></div>`;
  if (tab === "ores") {
    const list = [...Object.values(ORES).map(o => ({ key: "o_" + o.id, kind: "ore", obj: o, cnt: state.ores[o.id] || 0 })), ...Object.values(INGOTS).map(ig => ({ key: "i_" + ig.id, kind: "ingot", obj: ig, cnt: state.ingots[ig.id] || 0 }))];
    if (!selectedMerchKey || !list.some(x => x.key === selectedMerchKey)) selectedMerchKey = list[0]?.key || null;
    const sel = list.find(x => x.key === selectedMerchKey);
    const gridHtml = list.map(x => `<button type="button" class="inv-slot ${x.kind==="ore" ? "r-border-"+x.obj.rarity : ""} ${x.cnt<=0?"is-disabled":""} ${x.key===selectedMerchKey?"is-selected":""}" onclick="selectedMerchKey='${x.key}';openMerchantModal('ores')">${x.kind === "ore" ? `<img src="${x.obj.img}" alt="${x.obj.name}" />` : renderIngotSVG(x.obj.id, 34)}<span class="inv-qty">${x.cnt}</span></button>`).join("");
    const detailHtml = !sel ? "" : `<div class="inv-detail-top"><div class="inv-detail-icon">${sel.kind==="ore"?`<img src="${sel.obj.img}"/>`:renderIngotSVG(sel.obj.id,34)}</div><div class="inv-detail-info"><div class="inv-detail-title ${sel.kind==="ore"?"r-"+sel.obj.rarity:""}" style="${sel.kind==="ingot"?"color:"+sel.obj.color:""}">${sel.obj.name} ×${sel.cnt}</div><div class="inv-detail-sub">收購單價 <b style="color:#fde047;">${sel.obj.value}</b> 金幣</div></div></div><div class="inv-detail-actions"><button class="btn-secondary" ${sel.cnt>=1?"":"disabled"} onclick="sellMat('${sel.kind}','${sel.obj.id}',1)">賣 1</button><button class="btn-secondary" ${sel.cnt>=10?"":"disabled"} onclick="sellMat('${sel.kind}','${sel.obj.id}',10)">賣 10</button><button class="btn-primary" ${sel.cnt>=1?"":"disabled"} onclick="sellMat('${sel.kind}','${sel.obj.id}',${sel.cnt})">全賣</button></div>`;
    showModal("村莊商人・礦產收購", `<div class="inv-grid">${gridHtml}</div><div class="inv-detail-panel">${detailHtml}</div>`, tabsHtml); return;
  }
  if (tab === "misc") {
    const equippedPet = getEquippedPet();
    const list = [...Object.values(POTIONS).map(p => ({ key: "p_" + p.id, kind: "potion", obj: p, cnt: state.potions[p.id] || 0 })),
      ...petBagList().map((pet, index) => ({ key: "pet_" + index, kind: "pet", obj: pet, index, cnt: 1 })),
      ...(equippedPet ? [{ key: "pet_equipped", kind: "petEquipped", obj: equippedPet, cnt: 1 }] : []),
      ...state.relics.map(r => ({ key: "r_" + r.uid, kind: "relic", obj: r, cnt: 1 }))];
    if (!selectedMerchKey || !list.some(x => x.key === selectedMerchKey)) selectedMerchKey = list[0]?.key || null;
    const sel = list.find(x => x.key === selectedMerchKey);
    const gridHtml = list.map(x => {
      if (x.kind === "pet" || x.kind === "petEquipped") {
        const def = PET_TYPES[x.obj.type];
        return `<button type="button" class="inv-slot pet-bag-slot ${x.key===selectedMerchKey?"is-selected":""}" data-rarity="${x.obj.rarity}" title="${def.petName}" onclick="selectedMerchKey='${x.key}';openMerchantModal('misc')"><span class="pet-bag-icon">${petIconHtml(x.obj.type)}</span><span class="inv-lv">${x.kind === "petEquipped" ? "裝備中" : def.name}</span></button>`;
      }
      return `<button type="button" class="inv-slot ${x.kind==="relic"?"r-border-ancient":"r-border-"+x.obj.rarity} ${x.cnt<=0?"is-disabled":""} ${x.key===selectedMerchKey?"is-selected":""}" onclick="selectedMerchKey='${x.key}';openMerchantModal('misc')">${x.kind === "potion" ? renderPotionSVG(x.obj.id, 34) : renderRelicSVG(34)}${x.kind==="potion"?`<span class="inv-qty">${x.cnt}</span>`:`<span class="inv-lv">L${x.obj.itemLevel}</span>`}</button>`;
    }).join("") + padEmptySlotsHtml(list.length, Math.max(5, Math.ceil(list.length / 5) * 5));
    let detailHtml = `<div class="inv-detail-empty">點選上方藥水、寵物或遺物販賣</div>`;
    if (sel?.kind === "potion") detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon">${renderPotionSVG(sel.obj.id,32)}</div><div class="inv-detail-info"><div class="inv-detail-title">${sel.obj.name} ×${sel.cnt}</div><div class="inv-detail-sub">收購價 ${sel.obj.value} 金幣 / 瓶</div></div></div><div class="inv-detail-actions"><button class="btn-secondary" ${sel.cnt>=1?"":"disabled"} onclick="sellMat('potion','${sel.obj.id}',1)">賣 1</button><button class="btn-primary" ${sel.cnt>=1?"":"disabled"} onclick="sellMat('potion','${sel.obj.id}',${sel.cnt})">全賣</button></div>`;
    else if (sel?.kind === "pet") {
      const def = PET_TYPES[sel.obj.type], pr = calcPetSellPrice(sel.obj);
      detailHtml = petCardHtml(sel.obj, `<button class="btn-danger" onclick="sellPetAt(${sel.index})">出售寵物 +${pr} 金幣</button>`);
    }
    else if (sel?.kind === "petEquipped") {
      detailHtml = petCardHtml(sel.obj, `<button class="btn-secondary" disabled>裝備中・請先卸下再販賣</button>`);
    }
    else if (sel?.kind === "relic") { const pr = 120 + sel.obj.itemLevel * 28; detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon r-border-ancient">${renderRelicSVG(32)}</div><div class="inv-detail-info"><div class="inv-detail-title r-ancient">${sel.obj.name} (Lv.${sel.obj.itemLevel})</div><div class="inv-detail-sub">收購價 <b style="color:#fde047;">${pr}</b> 金幣</div></div></div><div class="inv-detail-actions"><button class="btn-danger" onclick="sellRelic('${sel.obj.uid}',${pr})">出售遺物</button></div>`; }
    showModal("村莊商人・雜貨收購", `<div class="inv-grid">${gridHtml}</div><div class="inv-detail-panel">${detailHtml}</div>`, tabsHtml); return;
  }
  if (tab === "scrolls") {
    const scrolls = Object.values(SKILL_SCROLLS);
    if (!selectedMerchKey || !scrolls.some(s => s.skillKey === selectedMerchKey)) selectedMerchKey = scrolls[0].skillKey;
    const sel = scrolls.find(s => s.skillKey === selectedMerchKey) || scrolls[0];
    const gridHtml = scrolls.map(sc => {
      const bought = hasPurchasedSkillScroll(sc.skillKey);
      return `<button type="button" class="inv-slot ${bought?"is-bought":""} ${sc.skillKey===selectedMerchKey?"is-selected":""}" style="border-color:${sc.color};" onclick="selectedMerchKey='${sc.skillKey}';openMerchantModal('scrolls')"><span class="inv-slot-emoji" style="font-size:26px;">📜</span><span class="inv-lv">L${sc.reqLv}</span>${bought?`<span class="inv-bought-tag">已購買</span>`:""}</button>`;
    }).join("") + padEmptySlotsHtml(scrolls.length, 5);
    const alreadyBought = hasPurchasedSkillScroll(sel.skillKey);
    const canBuy = !alreadyBought && state.gold >= sel.price;
    const btnLabel = alreadyBought ? "已購買" : `購買技能卷（${sel.price} 金幣）`;
    const detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon" style="border-color:${sel.color};font-size:28px;">📜</div><div class="inv-detail-info"><div class="inv-detail-title" style="color:${sel.color};">${sel.name}</div><div class="inv-detail-sub">需求 Lv.${sel.reqLv}・價格 <b style="color:#fde047;">💰 ${sel.price}</b></div><div class="inv-detail-sub">${sel.desc}</div></div></div><div class="inv-detail-actions"><button class="btn-primary" ${canBuy?"":"disabled"} onclick="buySkillScroll('${sel.skillKey}')">${btnLabel}</button></div>`;
    showModal("村莊商人・技能卷販售", `<div class="inv-grid">${gridHtml}</div><div class="inv-detail-panel">${detailHtml}</div>`, tabsHtml); return;
  }
  if (tab === "pickaxes") {
    const picks = [1, 2, 3].map(t => PICKAXE_TIERS[t]);
    if (!selectedMerchKey || !picks.some(p => ("pk_" + p.tier) === selectedMerchKey)) selectedMerchKey = "pk_2";
    const sel = picks.find(p => ("pk_" + p.tier) === selectedMerchKey) || picks[0];
    const gridHtml = picks.map(p => {
      const owned = state.pickaxeLv >= p.tier;
      return `<button type="button" class="inv-slot r-border-${p.rarity} ${("pk_" + p.tier) === selectedMerchKey ? "is-selected" : ""}" onclick="selectedMerchKey='pk_${p.tier}';openMerchantModal('pickaxes')"><span class="inv-slot-emoji" style="font-size:26px;">⛏️</span><span class="inv-lv">T${p.tier}</span>${owned ? `<span class="inv-dot"></span>` : ""}</button>`;
    }).join("") + padEmptySlotsHtml(picks.length, 5);
    const owned = state.pickaxeLv >= sel.tier;
    const canBuy = !owned && sel.price > 0 && state.gold >= sel.price;
    const detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon r-border-${sel.rarity}" style="font-size:28px;">⛏️</div><div class="inv-detail-info"><div class="inv-detail-title" style="color:${sel.color};">第 ${sel.tier} 階・${sel.name}</div><div class="inv-detail-sub">攻擊 +${sel.atk}・攻速 +${Math.round(sel.aspd * 100)}%・售價 <b style="color:#fde047;">${sel.price === 0 ? "初始裝備" : "💰 " + sel.price}</b></div></div></div><div style="font-size:11px;color:#e6cfa8;">商人僅販售前三階十字鎬；第四、五階十字鎬需取得掉落配方後於鍛造台打造。</div><div class="inv-detail-actions"><button class="btn-primary" ${canBuy ? "" : "disabled"} onclick="buyPickaxe(${sel.tier})">${owned ? "已擁有" : (sel.price === 0 ? "初始裝備" : `購買（${sel.price} 金幣）`)}</button></div>`;
    showModal("村莊商人・十字鎬販售", `<div class="inv-grid">${gridHtml}</div><div class="inv-detail-panel">${detailHtml}</div>`, tabsHtml); return;
  }
  const bulkTiers = [[0,"普通以下"],[1,"精良以下"],[2,"稀有以下"],[3,"史詩以下"],[4,"傳奇以下"]];
  const matched = merchantSellRarityMax >= 0 ? state.bagEquip.filter(eq => eq.rarity !== "ancient" && (RARITIES[eq.rarity]?.order ?? 99) <= merchantSellRarityMax) : [];
  const totalGold = matched.reduce((s, eq) => s + calcEquipSellPrice(eq), 0);
  if (!selectedMerchKey || !state.bagEquip.some(x => x.uid === selectedMerchKey)) selectedMerchKey = state.bagEquip[0]?.uid || null;
  const selEq = state.bagEquip.find(x => x.uid === selectedMerchKey) || null;
  const gridHtml = state.bagEquip.map(eq => renderSlotButtonHTML({ kind: "equip", equip: eq }, eq.uid === selectedMerchKey, `selectedMerchKey='${eq.uid}';openMerchantEquipCard('${eq.uid}')`)).join("") + padEmptySlotsHtml(state.bagEquip.length, BAG_MAX_SLOTS);
  const detailHtml = !selEq ? `<div class="inv-detail-empty">背包內沒有可販賣的裝備。</div>` : `<div class="inv-detail-top"><div class="inv-detail-icon r-border-${selEq.rarity}">${renderEquipIconHTML(selEq, "inv-slot-img", 30)}</div><div class="inv-detail-info"><div class="inv-detail-title r-${selEq.rarity}">${selEq.name}</div><div class="inv-detail-sub">收購價 <b style="color:#fde047;">${calcEquipSellPrice(selEq)}</b> 金幣・${formatEquipStats(selEq)}</div></div></div>${renderEquipCompareHTML(selEq)}<div class="inv-detail-actions"><button class="btn-primary" onclick="sellEquip('${selEq.uid}',true)">販賣此裝備</button></div>`;
  showModal("村莊商人・裝備收購", `<div style="background:rgba(127,29,29,0.22);border:1px solid #9f1239;border-radius:12px;padding:9px;display:flex;flex-direction:column;gap:7px;"><div style="font-size:11.5px;font-weight:800;color:#fecdd3;">⚡ 一鍵販賣某品質以下（不含穿戴中與遠古裝備）</div><div class="chip-row">${bulkTiers.map(([ord, lbl]) => `<button class="filter-chip sell-chip ${merchantSellRarityMax===ord?"active":""}" onclick="merchantSellRarityMax=${ord};openMerchantModal('equip')">${lbl}</button>`).join("")}</div>${merchantSellRarityMax >= 0 ? `<button class="btn-danger" ${matched.length?"":"disabled"} onclick="confirmBulkSell(${merchantSellRarityMax})">一鍵販賣 ${matched.length} 件（+${totalGold} 金幣）</button>` : ""}</div><div class="inv-grid">${gridHtml}</div><div class="inv-detail-panel">${detailHtml}</div>`, tabsHtml);
}
function sellMat(kind, id, qty) {
  let pr = 0;
  if (kind === "ore") { state.ores[id] = Math.max(0, (state.ores[id] || 0) - qty); pr = ORES[id].value * qty; }
  else if (kind === "ingot") { state.ingots[id] = Math.max(0, (state.ingots[id] || 0) - qty); pr = INGOTS[id].value * qty; }
  else { state.potions[id] = Math.max(0, (state.potions[id] || 0) - qty); pr = POTIONS[id].value * qty; }
  state.gold += pr; AudioEngine.playCoinCascade(); saveState(); showToast(`已售出獲得 +${pr} 金幣`); openMerchantModal(kind === "potion" ? "misc" : "ores");
}
function sellRelic(uid, pr) {
  const idx = state.relics.findIndex(r => r.uid === uid); if (idx < 0) return;
  state.relics.splice(idx, 1); state.gold += pr; selectedMerchKey = null; AudioEngine.playCoinCascade(); saveState(); showToast(`出售遺物獲得 +${pr} 金幣`); openMerchantModal("misc");
}
function buyPickaxe(tier) {
  const p = PICKAXE_TIERS[tier];
  if (!p || tier > 3 || p.price <= 0) return;
  if (state.pickaxeLv >= tier) { showToast("你已擁有同階或更高階的十字鎬！"); return; }
  if (state.gold < p.price) { showToast("金幣不足！"); return; }
  state.gold -= p.price;
  state.pickaxeLv = tier;
  AudioEngine.playCoinCascade();
  saveState();
  updateHUD();
  showToast(`⛏️ 已購買並裝備「${p.name}」（第 ${tier} 階）！`);
  openMerchantModal("pickaxes");
}
function hasPurchasedSkillScroll(skillKey) {
  return !!(hasSkill(skillKey) || getSkillScrollCount(skillKey) > 0 || (state.purchasedSkillScrolls && state.purchasedSkillScrolls[skillKey]));
}
function buySkillScroll(skillKey) {
  const sc = SKILL_SCROLLS[skillKey]; if (!sc) return;
  if (hasPurchasedSkillScroll(skillKey)) { showToast("此技能卷軸每人限購一次！"); return; }
  if (state.gold < sc.price) { showToast("金幣不足！"); return; }
  if (!canAddToBag("scroll", skillKey)) { showToast(`📦 道具欄已滿（${BAG_MAX_SLOTS}/${BAG_MAX_SLOTS}）！`); return; }
  state.gold -= sc.price;
  state.skillScrolls[skillKey] = 1;
  state.purchasedSkillScrolls = Object.assign({ cyclone: false, ichimonji: false, parry: false }, state.purchasedSkillScrolls || {});
  state.purchasedSkillScrolls[skillKey] = true;
  AudioEngine.playCoinCascade();
  saveState();
  showToast(`已購買「${sc.name}」（限購一次），請至背包使用解鎖！`);
  openMerchantModal("scrolls");
}
function confirmBulkSell(maxOrd) {
  const targets = state.bagEquip.filter(eq => eq.rarity !== "ancient" && (RARITIES[eq.rarity]?.order ?? 99) <= maxOrd); if (!targets.length) return;
  const total = targets.reduce((s, eq) => s + calcEquipSellPrice(eq), 0);
  if (maxOrd >= 2) showModal("確認一鍵販賣", `<div style="font-size:13px;line-height:1.6;">確定一次賣出 <b>${targets.length}</b> 件裝備（含稀有以上品質），換取 <b style="color:#fde047;">${total} 金幣</b> 嗎？</div><div style="display:flex;gap:10px;justify-content:flex-end;"><button class="btn-secondary" onclick="openMerchantModal('equip')">取消</button><button class="btn-danger" onclick="executeBulkSell(${maxOrd})">確認販賣</button></div>`);
  else executeBulkSell(maxOrd);
}
function executeBulkSell(maxOrd) {
  const kept = []; let soldCnt = 0, gold = 0;
  for (const eq of state.bagEquip) {
    if (eq.rarity !== "ancient" && (RARITIES[eq.rarity]?.order ?? 99) <= maxOrd) { soldCnt++; gold += calcEquipSellPrice(eq); } else kept.push(eq);
  }
  state.bagEquip = kept; state.gold += gold; merchantSellRarityMax = -1; selectedMerchKey = null;
  AudioEngine.playCoinCascade(); saveState(); showToast(`一鍵售出 ${soldCnt} 件，獲得 +${gold} 金幣！`); openMerchantModal("equip");
}

/* ---- Forge Modal (4 Tabs: 礦物 / 熔煉 / 打造 / 修復) ---- */
function getForgeBgSvg() {
  return `<div class="forge-bg-art"><svg viewBox="0 0 440 600" width="100%" height="100%" preserveAspectRatio="xMidYMax slice"><defs><radialGradient id="fglow" cx="50%" cy="76%" r="54%"><stop offset="0" stop-color="#f97316" stop-opacity="0.34"/><stop offset="0.5" stop-color="#9a3412" stop-opacity="0.12"/><stop offset="1" stop-color="#180d09" stop-opacity="0"/></radialGradient></defs><rect width="440" height="600" fill="url(#fglow)"/><path d="M90 420 L350 420 L320 455 L268 455 L286 520 L154 520 L172 455 L120 455 Z" fill="rgba(18,12,10,0.68)" stroke="rgba(251,146,60,0.28)" stroke-width="2"/><path d="M52 420 L105 398 L338 398 L385 416 Z" fill="rgba(30,20,16,0.72)"/><rect x="275" y="290" width="14" height="108" rx="4" transform="rotate(-24 282 344)" fill="rgba(45,25,15,0.65)"/><rect x="246" y="274" width="60" height="28" rx="5" transform="rotate(-24 276 288)" fill="rgba(55,45,42,0.72)"/></svg></div>`;
}
function getMaxSmeltCount(id) {
  const ig = INGOTS[id]; let m = Infinity;
  for (const [k, v] of Object.entries(ig.req)) m = Math.min(m, Math.floor((state.ores[k] || 0) / v));
  return m === Infinity ? 0 : m;
}

/* ---- Slot-Based Forge State (No Recipes) ---- */
const FORGE_SLOTS = [
  { id: "weapon", name: "武器", icon: "⚔️", img: "https://i.ibb.co/whxSKY61/image.png" },
  { id: "helmet", name: "頭盔", icon: "🪖", img: "https://i.ibb.co/9myXcjSB/image.png" },
  { id: "armor",  name: "護甲", icon: "🦺", img: "https://i.ibb.co/CprfX8hZ/image.png" },
  { id: "gloves", name: "手套", icon: "🧤", img: "https://i.ibb.co/3m0tvTjt/image.png" },
  { id: "pants",  name: "護腿", icon: "👖", img: "https://i.ibb.co/rGqMXK17/image.png" },
  { id: "boots",  name: "鞋子", icon: "🥾", img: "https://i.ibb.co/gb7vHBwT/image.png" },
  { id: "ring",   name: "戒指", icon: "💍", img: "https://i.ibb.co/Y7cWTy3p/image.png" },
];
function forgeSlotIconHtml(slot) {
  return slot.img ? `<img class="forge-slot-icon" src="${slot.img}" alt="${slot.name}" draggable="false" onerror="this.outerHTML='${slot.icon}'" />` : slot.icon;
}
const FORGE_MIN_MATS = 2;
const FORGE_MAX_MATS = 12;
const INGOT_RARITY_META = {
  copperIngot:  { rank: 1, name: "銅錠",   rarity: "common",    color: "#d97745", lvBase: 1 },
  ironIngot:    { rank: 2, name: "鐵錠",   rarity: "uncommon",  color: "#94a3b8", lvBase: 4 },
  silverIngot:  { rank: 3, name: "銀錠",   rarity: "rare",      color: "#e2e8f0", lvBase: 8 },
  goldIngot:    { rank: 4, name: "金錠",   rarity: "epic",      color: "#facc15", lvBase: 12 },
  mithrilIngot: { rank: 5, name: "秘銀錠", rarity: "legendary", color: "#67e8f9", lvBase: 16 },
  bloodIngot:   { rank: 6, name: "血鋼錠", rarity: "ancient",   color: "#e11d48", lvBase: 20 },
};
let forgeSlot = "weapon";
let forgeIngotId = "copperIngot";
let forgeMatQty = 4;

function getForgeSuccessRate(qty) {
  const clamped = Math.max(FORGE_MIN_MATS, Math.min(FORGE_MAX_MATS, qty));
  const t = (clamped - FORGE_MIN_MATS) / (FORGE_MAX_MATS - FORGE_MIN_MATS);
  return Math.min(0.96, Math.max(0.25, 0.25 + t * 0.71));
}
function getForgeResultLevel(ingotId, qty) {
  const meta = INGOT_RARITY_META[ingotId] || INGOT_RARITY_META.copperIngot;
  const bonusLv = Math.floor((Math.max(FORGE_MIN_MATS, Math.min(FORGE_MAX_MATS, qty)) - FORGE_MIN_MATS) / 2);
  return Math.max(1, meta.lvBase + bonusLv);
}
function getForgeGoldCost(ingotId, qty) {
  const meta = INGOT_RARITY_META[ingotId] || INGOT_RARITY_META.copperIngot;
  return Math.max(20, meta.rank * 18 + qty * 10);
}
function setForgeIngot(id) {
  forgeIngotId = id;
  const owned = state.ingots[id] || 0;
  forgeMatQty = owned >= FORGE_MIN_MATS ? Math.min(FORGE_MAX_MATS, Math.max(FORGE_MIN_MATS, forgeMatQty)) : FORGE_MIN_MATS;
  openForgeModal("craft");
}
function adjustForgeQty(delta) {
  const owned = state.ingots[forgeIngotId] || 0;
  const maxAllowed = Math.min(FORGE_MAX_MATS, owned);
  if (maxAllowed < FORGE_MIN_MATS) { forgeMatQty = FORGE_MIN_MATS; openForgeModal("craft"); return; }
  forgeMatQty = Math.max(FORGE_MIN_MATS, Math.min(maxAllowed, forgeMatQty + delta));
  openForgeModal("craft");
}
function startSlotForge() {
  if (forgeAnimating || relicRevealAnimating) return;
  const owned = state.ingots[forgeIngotId] || 0;
  const qty = Math.max(FORGE_MIN_MATS, Math.min(FORGE_MAX_MATS, forgeMatQty));
  if (owned < qty) { showToast(`礦錠不足（需 ${qty} 個）`); return; }
  const goldCost = getForgeGoldCost(forgeIngotId, qty);
  if (state.gold < goldCost) { showToast(`金幣不足（需 ${goldCost} 金）`); return; }
  if (!canAddToBag("equip")) { showToast("背包已滿，請先清理背包"); return; }

  const meta = INGOT_RARITY_META[forgeIngotId] || INGOT_RARITY_META.copperIngot;
  const rate = getForgeSuccessRate(qty);
  const success = Math.random() < rate;
  const eqLv = getForgeResultLevel(forgeIngotId, qty);

  state.ingots[forgeIngotId] = owned - qty;
  state.gold -= goldCost;

  let eq = null;
  if (success) {
    eq = createEquipmentItem(forgeSlot, eqLv, meta.rarity);
    eq.isNew = true;
    state.bagEquip.push(eq);
    state.unreadBag = (state.unreadBag || 0) + 1;
  }
  saveState();
  openForgeModal("craft");
  runSlotForgeAnimation(success, eq, meta, qty, rate);
}
let slotForgeClickState = null;

let forgeProgressRaf = null;
function stopForgeAutoFx() {
  if (forgeProgressRaf) cancelAnimationFrame(forgeProgressRaf);
  forgeProgressRaf = null;
}
function startForgeAutoFx(barId, hitFn, needed = 5, durationMs = 2200) {
  stopForgeAutoFx();
  const t0 = performance.now();
  const step = (now) => {
    const bar = document.getElementById(barId);
    const pct = Math.min(100, ((now - t0) / durationMs) * 100);
    if (bar) bar.style.width = pct.toFixed(2) + "%";
    if (pct < 100) forgeProgressRaf = requestAnimationFrame(step);
    else forgeProgressRaf = null;
  };
  forgeProgressRaf = requestAnimationFrame(step);
  for (let i = 0; i < needed; i++) {
    forgeTimers.push(setTimeout(hitFn, 260 + i * ((durationMs - 520) / Math.max(1, needed - 1))));
  }
}
function runSlotForgeAnimation(success, eq, meta, qty, rate) {
  forgeAnimating = true;
  forgeTimers.forEach(clearTimeout); forgeTimers = []; if (typeof stopForgeAutoFx === 'function') stopForgeAutoFx();
  const ov = document.getElementById("forge-anim-overlay");
  if (!ov) { forgeAnimating = false; return; }
  slotForgeClickState = {
    hits: 0,
    needed: 5,
    resolving: false,
    success,
    eq,
    meta,
    qty,
    rate
  };
  ov.classList.remove("hidden");
  ov.innerHTML = `<div class="forge-stage" id="forge-stage" style="user-select:none;">
    <div style="position:relative;width:min(92vw,400px);height:264px;display:flex;align-items:flex-end;justify-content:center;margin:4px 0;">
      <img class="forge-hammer-img" id="forge-hammer" src="https://i.ibb.co/tMzgpRVt/image.png" alt="鍛造錘" draggable="false" onerror="this.outerHTML='🔨'" />
      <div style="position:absolute;bottom:34px;left:50%;transform:translateX(-50%);z-index:2;filter:drop-shadow(0 0 10px #fb923c);">${renderIngotSVG(forgeIngotId, 48)}</div>
      <img class="forge-anvil-img" src="https://i.ibb.co/gBGwc35/image.png" alt="鍛造鐵砧" draggable="false" onerror="this.style.display='none'" />
    </div>
    <div class="forge-progress-track">
      <div id="forge-hit-bar" class="forge-progress-fill"></div>
    </div>
  </div>`;
  startForgeAutoFx("forge-hit-bar", () => onSlotForgeHammerClick(), slotForgeClickState.needed);
}

function onSlotForgeHammerClick() {
  if (!slotForgeClickState || slotForgeClickState.resolving) return;
  const stObj = slotForgeClickState;
  stObj.hits++;
  const h = stObj.hits;
  AudioEngine.playAnvil(Math.min(2, Math.floor((h - 1) / 2)));
  const st = document.getElementById("forge-stage");
  const hm = document.getElementById("forge-hammer");
  const tx = document.getElementById("forge-strike-txt");
  const bar = document.getElementById("forge-hit-bar");
  if (tx) tx.textContent = `${h} / ${stObj.needed} 下`;
  if (hm) { hm.classList.remove("strike"); void hm.offsetWidth; hm.classList.add("strike"); setTimeout(() => hm.classList.remove("strike"), 340); }
  if (st) {
    st.classList.remove("shake"); void st.offsetWidth; st.classList.add("shake");
    for (let i = 0; i < 14; i++) {
      const sp = document.createElement("div");
      sp.className = "forge-spark";
      sp.style.left = "145px";
      sp.style.top = "128px";
      const ang = -Math.PI * (0.1 + Math.random() * 0.8);
      const dist = 42 + Math.random() * 78;
      sp.style.setProperty("--dx", (Math.cos(ang) * dist).toFixed(1) + "px");
      sp.style.setProperty("--dy", (Math.sin(ang) * dist).toFixed(1) + "px");
      st.appendChild(sp);
      setTimeout(() => sp.remove(), 580);
    }
  }
  if (h >= stObj.needed) {
    stObj.resolving = true;
    forgeTimers.push(setTimeout(() => {
      const ov = document.getElementById("forge-anim-overlay");
      if (!ov) { forgeAnimating = false; slotForgeClickState = null; return; }
      if (stObj.success && stObj.eq) {
        const eq = stObj.eq;
        if (eq.rarity === "legendary" || eq.rarity === "ancient") {
          ov.classList.add("hidden");
          ov.innerHTML = "";
          forgeAnimating = false;
          slotForgeClickState = null;
          showRegalRelicShowcase(eq);
          return;
        }
        const rCol = RARITIES[eq.rarity]?.color || "#facc15";
        ov.innerHTML = `<div class="forge-result-card" style="border-color:${rCol};--rc:${rCol}44;">
          <div class="forge-result-rays"></div>
          <div class="bs-badge" style="color:${rCol};border-color:${rCol};">🔥 ${forgeBadgeText(eq.rarity)}</div>
          <div style="position:relative;margin:8px 0;">${renderEquipSVG(eq, 112)}</div>
          <div style="font-size:17px;font-weight:900;color:${rCol};position:relative;">${eq.name}</div>
          <div style="font-size:12.5px;color:#f3e4d0;position:relative;">${formatEquipStats(eq)}</div>
          <button class="btn-primary" style="position:relative;margin-top:8px;padding:9px 28px;" onclick="closeForgeAnimOverlay()">收下裝備</button>
        </div>`;
      } else {
        AudioEngine.playForgeFail();
        ov.innerHTML = `<div class="forge-result-card fail">
          <div style="font-size:18px;font-weight:900;color:#fca5a5;">💥 鍛造失敗</div>
          <div style="font-size:12.5px;color:#fecdd3;line-height:1.55;">投入 ${stObj.meta.name} ×${stObj.qty} 未能凝鍊成型<br/>（成功率 ${Math.round(stObj.rate*100)}%）</div>
          <button class="btn-danger" style="margin-top:6px;padding:9px 26px;" onclick="closeForgeAnimOverlay()">確定</button>
        </div>`;
      }
      slotForgeClickState = null;
    }, 340));
  }
}
function forgeBadgeText(rarity) {
  if (rarity === "common" || rarity === "uncommon") return "淬火初造";
  if (rarity === "legendary" || rarity === "ancient") return "神鑄甦醒";
  return "名匠精煉";
}
function closeForgeAnimOverlay() {
  forgeTimers.forEach(clearTimeout); forgeTimers = [];
  if (typeof stopForgeAutoFx === 'function') stopForgeAutoFx();
  forgeAnimating = false; slotForgeClickState = null;
  if (typeof window !== "undefined") window.__forge4Reset && window.__forge4Reset();
  const ov = document.getElementById("forge-anim-overlay");
  if (ov) { ov.onclick = null; ov.classList.add("hidden"); ov.innerHTML = ""; }
  if (typeof updateHUD === "function") updateHUD();
}

function forgeTabIcon(kind) {
  const paths = {
    ores: '<path d="M12 3 L20 9 L12 21 L4 9 Z"/><path d="M4 9 H20 M12 3 L8.5 9 L12 21 L15.5 9"/>',
    smelt: '<path d="M12 3 C12 8 6 10 6 15 a6 6 0 0 0 12 0 C18 10 12 8 12 3 Z"/>',
    craft: '<path d="M14 4 L20 10 L11 19 L5 19 L5 13 Z"/><path d="M12.5 6.5 L17.5 11.5"/>',
    repair: '<path d="M14.5 6.5 a4 4 0 1 0 3 5.6 L21 15.6 a2.1 2.1 0 0 1-3 3 L14.5 15 a4 4 0 0 1-5.6-3 L12 9 Z" transform="scale(0.92) translate(1 1)"/>',
    salvage: '<path d="M4 7 H20 M9 7 V4 H15 V7 M6 7 L7 20 H17 L18 7 M10 11 V16 M14 11 V16"/>',
  };
  return `<svg class="forge-tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[kind] || ""}</svg>`;
}
let salvageConfirmUid = null;
function openForgeModal(tab = "ores") {
  const repReady = hasRepairableRelic();
  const tabsHtml = `<div class="modal-tabs">
    <button class="modal-tab ${tab==="ores"?"active":""}" onclick="selectedForgeKey=null;openForgeModal('ores')">${forgeTabIcon('ores')}礦物</button>
    <button class="modal-tab ${tab==="smelt"?"active":""}" onclick="selectedForgeKey=null;openForgeModal('smelt')">${forgeTabIcon('smelt')}熔煉</button>
    <button class="modal-tab ${tab==="craft"?"active":""}" onclick="selectedForgeKey=null;openForgeModal('craft')">${forgeTabIcon('craft')}打造</button>
    <button class="modal-tab ${tab==="salvage"?"active":""}" onclick="selectedForgeKey=null;openForgeModal('salvage')">拆解(${state.bagEquip.length})</button>
    <button class="modal-tab ${tab==="repair"?"active":""}" onclick="selectedForgeKey=null;openForgeModal('repair')">${forgeTabIcon('repair')}修復(${state.relics.length})${repReady?`<span class="pick-dot" style="top:3px;right:4px;width:8px;height:8px;"></span>`:""}</button>
  </div>`;
  if (tab === "ores") {
    const oH = Object.values(ORES).map(o => `<div class="inv-slot r-border-${o.rarity}"><img src="${o.img}" alt="${o.name}"/><span class="inv-qty">${state.ores[o.id]||0}</span></div>`).join("") + padEmptySlotsHtml(9, 10);
    const iH = Object.values(INGOTS).map(ig => `<div class="inv-slot" style="border-color:${ig.color};">${renderIngotSVG(ig.id, 34)}<span class="inv-qty">${state.ingots[ig.id]||0}</span></div>`).join("") + padEmptySlotsHtml(6, 10);
    showModal("鍛造台・礦物庫存", `<div class="inv-section-lbl"><span>原礦（9種）</span></div><div class="inv-grid">${oH}</div><div class="inv-section-lbl"><span>礦錠（6種）</span></div><div class="inv-grid">${iH}</div>`, tabsHtml, null, "forge-themed", getForgeBgSvg()); return;
  }
  if (tab === "smelt") {
    const ingots = Object.values(INGOTS);
    if (!selectedForgeKey || !ingots.some(x => x.id === selectedForgeKey)) selectedForgeKey = ingots[0].id;
    const sel = ingots.find(x => x.id === selectedForgeKey), tot = ingots.reduce((s, ig) => s + getMaxSmeltCount(ig.id), 0), cnt = getMaxSmeltCount(sel.id);
    const gridHtml = ingots.map(ig => { const mc = getMaxSmeltCount(ig.id); return `<button type="button" class="inv-slot ${mc>0?"can-craft":"is-disabled"} ${ig.id===selectedForgeKey?"is-selected":""}" style="border-color:${ig.color};" onclick="selectedForgeKey='${ig.id}';openForgeModal('smelt')">${renderIngotSVG(ig.id, 34)}<span class="inv-qty">${state.ingots[ig.id]||0}</span>${mc>0?`<span class="inv-dot"></span>`:""}</button>`; }).join("") + padEmptySlotsHtml(ingots.length, 10);
    showModal("鍛造台・熔煉", `<button class="btn-primary" style="width:100%;" ${tot>0?"":"disabled"} onclick="smeltAllIngots()">🔥 一鍵全部熔煉（共 ${tot} 錠・免金幣）</button><div class="inv-grid">${gridHtml}</div><div class="inv-detail-panel"><div class="inv-detail-top"><div class="inv-detail-icon">${renderIngotSVG(sel.id,34)}</div><div class="inv-detail-info"><div class="inv-detail-title" style="color:${sel.color};">${sel.name} (持有 ${state.ingots[sel.id]||0})</div><div class="inv-detail-sub">${Object.entries(sel.req).map(([k,v])=>`${ORES[k].name} ${state.ores[k]||0}/${v}`).join(" + ")}</div></div></div><div class="inv-detail-actions"><button class="btn-primary" ${cnt>0?"":"disabled"} onclick="smeltSingleAll('${sel.id}')">熔煉 ${sel.name} ×${cnt}</button></div></div>`, tabsHtml, null, "forge-themed", getForgeBgSvg()); return;
  }
  if (tab === "repair") {
    if (!selectedForgeKey || !state.relics.some(r => r.uid === selectedForgeKey)) selectedForgeKey = state.relics[0]?.uid || null;
    const sel = state.relics.find(r => r.uid === selectedForgeKey) || null;
    const gridHtml = state.relics.map(rel => renderSlotButtonHTML({ kind: "relic", relic: rel }, rel.uid === selectedForgeKey, `selectedForgeKey='${rel.uid}';openForgeModal('repair')`)).join("") + padEmptySlotsHtml(state.relics.length, Math.max(5, Math.ceil(state.relics.length / 5) * 5));
    let detailHtml = `<div class="inv-detail-empty">背包內尚無古代遺物可修復。</div>`;
    if (sel) {
      const cost = sel.repairCost || getRelicRepairCost(sel.itemLevel);
      const canR = state.gold >= cost.gold && Object.entries(cost.mats).every(([k, v]) => getMatCount(k) >= v);
      detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon r-border-ancient">${renderRelicSVG(34)}</div><div class="inv-detail-info"><div class="inv-detail-title r-ancient">${sel.name} (Lv.${sel.itemLevel})</div><div class="inv-detail-sub">${state.gold}/${cost.gold}金・${Object.entries(cost.mats).map(([k,v])=>`<span style="color:${getMatCount(k)>=v?"#86efac":"#fca5a5"};">${getMatName(k)}${getMatCount(k)}/${v}</span>`).join("・")}</div></div></div><div class="inv-detail-actions"><button class="btn-primary" ${canR?"":"disabled"} onclick="repairRelicFromForge('${sel.uid}')">♛ 進行遠古修復（甦醒傳承裝備）</button></div>`;
    }
    showModal("鍛造台・遺物修復", `<div class="inv-grid">${gridHtml}</div><div class="inv-detail-panel">${detailHtml}</div>`, tabsHtml, null, "forge-themed", getForgeBgSvg()); return;
  }
  const slotBtns = FORGE_SLOTS.map(s => `<button type="button" class="filter-chip ${forgeSlot===s.id?"active":""}" onclick="forgeSlot='${s.id}';openForgeModal('craft')">${forgeSlotIconHtml(s)} ${s.name}</button>`).join("");
  const ingotEntries = Object.entries(INGOT_RARITY_META);
  if (!INGOT_RARITY_META[forgeIngotId]) forgeIngotId = ingotEntries[0][0];
  const meta = INGOT_RARITY_META[forgeIngotId];
  const ownedIngot = state.ingots[forgeIngotId] || 0;
  const maxQty = Math.min(FORGE_MAX_MATS, ownedIngot);
  const effectiveQty = maxQty >= FORGE_MIN_MATS ? Math.max(FORGE_MIN_MATS, Math.min(maxQty, forgeMatQty)) : FORGE_MIN_MATS;
  forgeMatQty = effectiveQty;
  const rate = getForgeSuccessRate(effectiveQty);
  const outLv = getForgeResultLevel(forgeIngotId, effectiveQty);
  const goldCost = getForgeGoldCost(forgeIngotId, effectiveQty);
  const canForge = ownedIngot >= effectiveQty && state.gold >= goldCost && canAddToBag("equip");
  const ingotGrid = ingotEntries.map(([id, m]) => {
    const cnt = state.ingots[id] || 0;
    return `<button type="button" class="inv-slot r-border-${m.rarity} ${cnt>=FORGE_MIN_MATS?"can-craft":"is-disabled"} ${id===forgeIngotId?"is-selected":""}" onclick="setForgeIngot('${id}')">${renderIngotSVG(id, 34)}<span class="inv-lv">${RARITIES[m.rarity].name}</span><span class="inv-qty">${cnt}</span></button>`;
  }).join("") + padEmptySlotsHtml(ingotEntries.length, 10);
  const slotName = FORGE_SLOTS.find(s => s.id === forgeSlot)?.name || "裝備";
  showModal("鍛造台・自由打造（已移除配方）", `
    <div class="inv-section-lbl"><span>1. 選擇鍛造部位</span></div>
    <div class="chip-row">${slotBtns}</div>
    <div class="inv-section-lbl"><span>2. 選擇礦錠稀有度（決定裝備品質與基礎等級）</span></div>
    <div class="inv-grid">${ingotGrid}</div>
    <div class="inv-detail-panel">
      <div class="inv-detail-top">
        <div class="inv-detail-icon r-border-${meta.rarity}">${renderIngotSVG(forgeIngotId, 34)}</div>
        <div class="inv-detail-info">
          <div class="inv-detail-title r-${meta.rarity}">${slotName}・${RARITIES[meta.rarity].name}級（預估 Lv.${outLv}）</div>
          <div class="inv-detail-sub">成功率：<b style="color:#4ade80;">${Math.round(rate*100)}%</b>（${FORGE_MIN_MATS}～${FORGE_MAX_MATS} 錠區間）・費用：<b style="color:${state.gold>=goldCost?"#fde047":"#fca5a5"};">${state.gold}/${goldCost} 金</b></div>
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <button class="btn-secondary" style="padding:6px 12px;" ${effectiveQty<=FORGE_MIN_MATS?"disabled":""} onclick="adjustForgeQty(-1)">－</button>
        <div style="font-size:12.5px;font-weight:900;color:#fef08a;">投入 ${meta.name}：${effectiveQty} / ${ownedIngot}（最低${FORGE_MIN_MATS}・最高${FORGE_MAX_MATS}）</div>
        <button class="btn-secondary" style="padding:6px 12px;" ${effectiveQty>=maxQty?"disabled":""} onclick="adjustForgeQty(1)">＋</button>
      </div>
      <div class="inv-detail-actions"><button class="btn-primary" ${canForge?"":"disabled"} onclick="startSlotForge()">🔥 敲擊打造（${Math.round(rate*100)}%）</button></div>
    </div>`, tabsHtml, null, "forge-themed", getForgeBgSvg());
    return;
  if (tab === "salvage") {
    const list = [...(state.bagEquip || [])];
    if (!selectedForgeKey || !list.some(x => "eq_" + x.uid === selectedForgeKey)) {
      selectedForgeKey = list[0] ? ("eq_" + list[0].uid) : null;
    }
    const selEq = list.find(x => "eq_" + x.uid === selectedForgeKey) || null;
    const gridHtml = list.map(eq => {
      const key = "eq_" + eq.uid;
      const tier = getEquipTier(eq);
      return `<button type="button" class="inv-slot r-border-${eq.rarity} ${key === selectedForgeKey ? "is-selected" : ""}" data-rarity="${eq.rarity}" onclick="selectedForgeKey='${key}';openSalvageEquipCard('${eq.uid}')">${renderEquipIconHTML(eq, "inv-slot-img", 30)}<span class="inv-lv">T${tier}</span></button>`;
    }).join("") + padEmptySlotsHtml(list.length, Math.max(10, Math.ceil(list.length / 5) * 5));

    let detailHtml = `<div class="inv-detail-empty">背包內沒有可分解的裝備。</div>`;
    if (selEq) {
      const tier = getEquipTier(selEq);
      const { ingotId, qty } = getEquipSalvageYield(selEq);
      const igName = (INGOTS[ingotId] && INGOTS[ingotId].name) || ingotId;
      detailHtml = `<div class="inv-detail-top">
        <div class="inv-detail-icon r-border-${selEq.rarity}">${renderEquipIconHTML(selEq, "inv-slot-img", 30)}</div>
        <div class="inv-detail-info">
          <div class="inv-detail-title r-${selEq.rarity}">${selEq.name} <span style="font-size:11px;color:#fde68a;">(第${tier}階・${RARITIES[selEq.rarity]?.name || ""})</span></div>
          <div class="inv-detail-sub">${formatEquipStats(selEq)}</div>
          <div class="inv-detail-sub" style="color:#86efac;font-weight:800;">分解可獲得：${renderIngotSVG(ingotId, 18)} <b>${igName} ×${qty}</b></div>
        </div>
      </div>
      <div class="inv-detail-actions">
        ${selEq.rarity === "ancient" && salvageConfirmUid !== selEq.uid
          ? `<button class="btn-primary" onclick="salvageConfirmUid='${selEq.uid}';openForgeModal('salvage')">⚠️ 遠古裝備：點擊後再次確認拆解</button>`
          : `<button class="btn-primary" onclick="salvageEquip('${selEq.uid}','salvage')">${selEq.rarity === "ancient" ? "⚠️ 確認拆解遠古裝備（無法復原）" : "拆解此裝備"}</button>`}
      </div>`;
    }
    showModal("鍛造台・裝備拆解", `
      <div style="font-size:11.5px;color:#e6cfa8;line-height:1.5;">• <b>稀有度</b>越高，分解出的礦錠越稀有（普通→秘銀錠）。<br/>• <b>階級（T1～T5）</b>越高，分解出的礦錠數量越多。</div>
      <div class="inv-grid">${gridHtml}</div>
      <div class="inv-detail-panel">${detailHtml}</div>
    `, tabsHtml, null, "forge-themed", getForgeBgSvg());
    return;
  }
}

function smeltSingleAll(id) {
  const c = getMaxSmeltCount(id); if (c <= 0) return; const ig = INGOTS[id];
  for (const [k, v] of Object.entries(ig.req)) state.ores[k] -= v * c;
  state.ingots[id] = (state.ingots[id] || 0) + c; AudioEngine.playAnvil(1); saveState(); showToast(`獲得 ${ig.name} ×${c}`); openForgeModal("smelt");
}
function smeltAllIngots() {
  const sum = []; for (const ig of Object.values(INGOTS)) { const c = getMaxSmeltCount(ig.id); if (c > 0) { for (const [k, v] of Object.entries(ig.req)) state.ores[k] -= v * c; state.ingots[ig.id] = (state.ingots[ig.id] || 0) + c; sum.push(`${ig.name}×${c}`); } }
  if (!sum.length) return; AudioEngine.playAnvil(2); saveState(); showToast("全部熔煉：" + sum.join("、")); openForgeModal("smelt");
}

/* ---- Regal Ancient Relic Restoration Ritual & Showcase ---- */
function clearRelicRevealOverlay() {
  relicRevealTimers.forEach(clearTimeout);
  relicRevealTimers = [];
  relicRevealAnimating = false;
  const ov = document.getElementById("relic-reveal-overlay");
  if (ov) { ov.classList.add("hidden"); ov.innerHTML = ""; ov.onclick = null; }
}
function buildRelicAmbientParticlesHTML() {
  let html = `<div class="rr-pillar"></div>`;
  for (let i = 0; i < 18; i++) {
    const l = (6 + Math.random() * 88).toFixed(1);
    const t = (16 + Math.random() * 76).toFixed(1);
    const sz = (3 + Math.random() * 5).toFixed(1);
    const dx = ((Math.random() - 0.5) * 34).toFixed(1);
    const dur = (3.4 + Math.random() * 3.0).toFixed(2);
    const dl = (Math.random() * 2.8).toFixed(2);
    html += `<div class="rr-ambient-star" style="left:${l}%;top:${t}%;--sz:${sz}px;--dx:${dx}px;--dur:${dur}s;--dl:${dl}s;"></div>`;
  }
  const diaSpots = [[14,20,0],[82,18,0.6],[18,74,1.1],[84,70,0.3],[28,44,1.4],[74,40,0.9],[50,12,0.5]];
  diaSpots.forEach(([x, y, dl]) => {
    html += `<div class="rr-ambient-diamond" style="left:${x}%;top:${y}%;--dur:${(2.1 + Math.random()*1.2).toFixed(2)}s;--dl:${dl}s;">${renderStarSVG("#fff4c4")}</div>`;
  });
  return `<div class="rr-ambient-layer">${html}</div>`;
}

function repairRelicFromForge(uid) {
  if (relicRevealAnimating || forgeAnimating) return;
  const idx = state.relics.findIndex(r => r.uid === uid); if (idx < 0) return;
  const rel = state.relics[idx], cost = rel.repairCost || getRelicRepairCost(rel.itemLevel);
  if (state.gold < cost.gold || Object.entries(cost.mats).some(([k, v]) => getMatCount(k) < v)) return;

  AudioEngine.ensure();
  state.gold -= cost.gold;
  for (const [k, v] of Object.entries(cost.mats)) consumeMat(k, v);
  state.relics.splice(idx, 1);

  const eq = createEquipmentItem(slotToType(rel.slot), rel.itemLevel, "ancient", rel.name.split("（")[0]);
  // 遠古遺物修復數值總幅 30% 浮動（±15%，即 85%～115%），每項屬性獨立隨機
  const rollAncientVariance = () => 0.85 + Math.random() * 0.30;
  if (eq.atk > 0) eq.atk = Math.max(1, Math.round(eq.atk * rollAncientVariance()));
  if (eq.def > 0) eq.def = Math.max(1, Math.round(eq.def * rollAncientVariance()));
  if (eq.hp > 0) eq.hp = Math.max(1, Math.round(eq.hp * rollAncientVariance()));
  if (eq.aspd > 0) eq.aspd = Math.max(0.01, Number((eq.aspd * rollAncientVariance()).toFixed(2)));
  eq.isNew = true;
  state.bagEquip.push(eq);
  state.unreadBag = (state.unreadBag || 0) + 1;
  selectedForgeKey = null;
  saveState();
  // Refresh underlying Forge repair modal immediately so material/relic counts are up to date
  openForgeModal("repair");
  startRelicRevealSequence(eq, rel.name);
}

function startRelicRevealSequence(eq, relicName) {
  clearRelicRevealOverlay();
  relicRevealAnimating = true;
  const ov = document.getElementById("relic-reveal-overlay");
  if (!ov) { relicRevealAnimating = false; return; }
  ov.classList.remove("hidden");
  ov.onclick = null;

  // Phase 1: Converging sacred awakening ritual
  const motes = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    const rad = 98 + (i % 3) * 18;
    return `<div class="rr-ritual-mote" style="--ox:${Math.round(Math.cos(a) * rad)}px;--oy:${Math.round(Math.sin(a) * rad)}px;--dl:${(i * 0.055).toFixed(2)}s;"></div>`;
  }).join("");

  ov.innerHTML = `
    ${buildRelicAmbientParticlesHTML()}
    <div class="rr-ritual-stage">
      <div class="rr-ritual-circle-wrap">
        <div class="rr-astrolabe-outer">${renderAstrolabeSVG(false)}</div>
        <div class="rr-astrolabe-inner">${renderAstrolabeSVG(true)}</div>
        ${motes}
        <div class="rr-relic-core">${renderRelicSVG(78)}</div>
      </div>
      <div class="rr-ritual-caption" id="rr-ritual-caption">古紋共振・甦醒「${relicName.split("（")[0]}」…</div>
    </div>`;

  AudioEngine.playRelicRitual();

  relicRevealTimers.push(setTimeout(() => {
    const cap = document.getElementById("rr-ritual-caption");
    if (cap) cap.textContent = "封印瓦解・王室輝光降臨！";
  }, 620));

  relicRevealTimers.push(setTimeout(() => {
    showRegalRelicShowcase(eq);
  }, 1260));
}

function showRegalRelicShowcase(eq) {
  const ov = document.getElementById("relic-reveal-overlay");
  if (!ov) return;
  relicRevealAnimating = false;
  relicRevealOpenedAt = performance.now();
  AudioEngine.playRelicFanfare();

  const eqType = slotToType(eq.slot);
  const power = calcEquipPower(eq);
  const statTiles = [
    eq.atk  ? `<div class="rr-stat-tile">⚔️ 攻擊 <span style="color:#fde68a;">+${eq.atk}</span></div>` : "",
    eq.def  ? `<div class="rr-stat-tile">🛡️ 防禦 <span style="color:#bae6fd;">+${eq.def}</span></div>` : "",
    eq.hp   ? `<div class="rr-stat-tile">❤️ 生命 <span style="color:#fda4af;">+${eq.hp}</span></div>` : "",
    eq.aspd ? `<div class="rr-stat-tile">⚡ 攻速 <span style="color:#86efac;">+${Math.round(eq.aspd * 100)}%</span></div>` : "",
  ].filter(Boolean).join("");
  const lore = RELIC_LORE[eqType] || RELIC_LORE.relic || "「沉睡千年的王室輝光，於此刻重臨塵世。」";

  ov.innerHTML = `
    ${buildRelicAmbientParticlesHTML()}
    <div class="rr-shockwave"></div>
    <div class="rr-shockwave w2"></div>
    <div class="rr-flash-burst"></div>

    <div class="rr-showcase-card" onclick="event.stopPropagation()">
      <div class="rr-corner tl">${renderCornerFiligreeSVG()}</div>
      <div class="rr-corner tr">${renderCornerFiligreeSVG()}</div>
      <div class="rr-corner bl">${renderCornerFiligreeSVG()}</div>
      <div class="rr-corner br">${renderCornerFiligreeSVG()}</div>

      <div class="rr-crown-head">
        ${renderCrownSVG()}
        <div class="rr-sovereign-title">遠古遺產・甦醒</div>
      </div>

      <div class="rr-prestige-badge">✦ 尊榮古器・王室傳承 ✦</div>

      <div class="rr-altar-stage">
        <div class="rr-halo-ring">${renderAstrolabeSVG(false)}</div>
        <div class="rr-halo-ring-inner">${renderAstrolabeSVG(true)}</div>
        <div class="rr-item-pedestal-float">${renderEquipSVG(eq, 118)}</div>
        <div class="rr-pedestal-disc"></div>
        <div class="rr-pedestal-base"></div>
      </div>

      <div class="rr-item-name">${eq.name}</div>
      <div class="rr-divider">◆</div>

      <div class="rr-meta-line">
        <span style="color:#fda4af;">遠古階級</span>
        <span>・</span>
        <span>${ITEM_TYPES[eqType]}</span>
        <span>・</span>
        <span>Lv.${eq.level}</span>
        <span class="rr-power-pill">戰力 ${power}</span>
      </div>

      <div class="rr-stats-grid">${statTiles || `<div class="rr-stat-tile">至高傳承</div>`}</div>
      <div class="rr-lore-text">${lore}</div>

      <div class="rr-actions">
        <button type="button" class="rr-btn-equip" onclick="equipFromRelicShowcase('${eq.uid}')">立即穿戴</button>
        <button type="button" class="rr-btn-accept" onclick="closeRelicReveal()">恭迎入囊</button>
      </div>
    </div>`;

  ov.onclick = () => {
    if (performance.now() - relicRevealOpenedAt >= 520) closeRelicReveal();
  };
}

function equipFromRelicShowcase(uid) {
  if (performance.now() - relicRevealOpenedAt < 450) return;
  equipItem(uid, null, true);
  clearRelicRevealOverlay();
  if (modalOpen) openForgeModal("repair"); else renderLobby();
}
function closeRelicReveal() {
  if (performance.now() - relicRevealOpenedAt < 450) return;
  clearRelicRevealOverlay();
  showToast("♛ 遠古裝備已尊榮納入背包！");
  if (modalOpen) openForgeModal("repair"); else renderLobby();
}

function craftRecipe(recipeId) {
  if (forgeAnimating || relicRevealAnimating) return;
  if (!canAddToBag("equip")) { showToast("背包已滿，請先清理背包"); return; }
  const r = FORGE_RECIPES.find(x => x.id === recipeId); if (!r) return;
  if (state.gold < r.gold || Object.entries(r.mats).some(([k, v]) => getMatCount(k) < v)) return;
  state.gold -= r.gold; for (const [k, v] of Object.entries(r.mats)) consumeMat(k, v);
  forgeAnimating = true; forgeTimers.forEach(clearTimeout); forgeTimers = []; if (typeof stopForgeAutoFx === 'function') stopForgeAutoFx();
  const ov = document.getElementById("forge-anim-overlay"); ov.classList.remove("hidden");
  ov.innerHTML = `<div class="forge-stage" id="forge-stage"><div style="font-size:15px;font-weight:900;color:#ffe7a0;" id="forge-step-lbl">準備鐵砧…</div><svg viewBox="0 0 220 150" width="220" height="150" style="overflow:visible;"><path d="M20 112 L200 112 L180 128 L145 128 L156 146 L64 146 L75 128 L40 128 Z" fill="#475569" stroke="#1e293b" stroke-width="3"/><rect id="forge-embryo" x="62" y="96" width="96" height="15" rx="6" fill="#ea580c" stroke="#fef08a" stroke-width="2"/><g class="forge-hammer-svg" id="forge-hammer"><rect x="138" y="34" width="12" height="72" rx="4" transform="rotate(38 144 70)" fill="#92400e" stroke="#451a03" stroke-width="2.5"/><rect x="96" y="18" width="52" height="24" rx="5" transform="rotate(38 122 30)" fill="#64748b" stroke="#0f172a" stroke-width="2.5"/></g></svg><div style="font-size:12px;color:#fdba74;">正在鍛造「${r.name}」</div></div>`;
  const strike = (idx, lbl, heatCol, sparkCnt) => {
    const hm = document.getElementById("forge-hammer"), stg = document.getElementById("forge-stage"), emb = document.getElementById("forge-embryo"), txt = document.getElementById("forge-step-lbl");
    if (!hm || !stg) return; if (txt) txt.textContent = lbl; if (emb) emb.setAttribute("fill", heatCol);
    hm.classList.add("strike"); stg.classList.remove("shake"); void stg.offsetWidth; stg.classList.add("shake"); AudioEngine.playAnvil(idx);
    for (let i = 0; i < sparkCnt; i++) {
      const sp = document.createElement("div"); sp.className = "forge-spark"; sp.style.cssText = `left:140px;top:110px;background:${i%3?"#fef08a":"#fb923c"};`;
      const ang = -Math.PI * (0.1 + Math.random() * 0.8), dist = 42 + Math.random() * 88;
      sp.style.setProperty("--dx", (Math.cos(ang) * dist).toFixed(1) + "px"); sp.style.setProperty("--dy", (Math.sin(ang) * dist).toFixed(1) + "px");
      stg.appendChild(sp); setTimeout(() => sp.remove(), 580);
    }
    setTimeout(() => hm.classList.remove("strike"), 170);
  };
  forgeTimers.push(setTimeout(() => strike(0, "第一錘・塑形 噹！", "#f97316", 10), 220));
  forgeTimers.push(setTimeout(() => strike(1, "第二錘・淬鍊 鏘！", "#fde047", 15), 700));
  forgeTimers.push(setTimeout(() => strike(2, "第三錘・定音 轟！！", "#ffffff", 22), 1180));
  forgeTimers.push(setTimeout(() => {
    forgeAnimating = false;
    if (Math.random() <= r.successRate) {
      if (r.slot === "pickaxe") {
        const pt = r.pickaxeTier || 4;
        state.pickaxeLv = Math.max(state.pickaxeLv, pt);
        saveState(); updateHUD(); AudioEngine.playLevelUp();
        const rc = RARITIES[r.rarity]?.color || "#fb923c";
        ov.innerHTML = `<div class="forge-result-card" style="border-color:${rc};--rc:${rc}55;"><div class="forge-result-rays"></div><div style="position:relative;font-size:58px;">⛏️</div><div class="r-${r.rarity}" style="position:relative;font-size:19px;font-weight:900;">第 ${pt} 階・${r.name}</div><div style="position:relative;font-size:12.5px;color:#f3e4d0;">攻擊 +${r.atk}・攻速 +${Math.round(r.aspd*100)}%（已自動裝備）</div><button class="btn-primary" style="position:relative;margin-top:6px;padding:10px 28px;" onclick="closeForgeResult('craft')">太棒了！</button></div>`;
      } else {
        const qr = Math.random(); let qName = "良品", qMult = 1.0, qCol = "#e2e8f0";
        if (qr < 0.04) { qName = "神鑄"; qMult = 1.45; qCol = "#fb7185"; } else if (qr < 0.17) { qName = "精良"; qMult = 1.26; qCol = "#facc15"; } else if (qr < 0.45) { qName = "優良"; qMult = 1.12; qCol = "#4ade80"; }
        const eq = createEquipmentItem(slotToType(r.slot), r.baseLv, r.rarity, `[${qName}] ${r.name}`, qMult);
        eq.isNew = true;
        state.bagEquip.push(eq); state.unreadBag = (state.unreadBag || 0) + 1; saveState(); AudioEngine.playLevelUp();
        const rc = RARITIES[eq.rarity]?.color || "#facc15";
        ov.innerHTML = `<div class="forge-result-card" style="border-color:${rc};--rc:${rc}55;"><div class="forge-result-rays"></div><div style="position:relative;font-size:13px;font-weight:900;color:${qCol};border:1.5px solid ${qCol};background:rgba(0,0,0,0.6);padding:2px 12px;border-radius:999px;">品質：${qName}${qMult>1?` (+${Math.round((qMult-1)*100)}%)`:""}</div><div style="position:relative;">${renderEquipSVG(eq, 88)}</div><div class="r-${eq.rarity}" style="position:relative;font-size:19px;font-weight:900;">${eq.name}</div><div style="position:relative;font-size:12.5px;color:#f3e4d0;">Lv.${eq.level}・${ITEM_TYPES[eq.slot]}・${formatEquipStats(eq)}</div><button class="btn-primary" style="position:relative;margin-top:6px;padding:10px 28px;" onclick="closeForgeResult('craft')">收入背包</button></div>`;
      }
    } else {
      AudioEngine.playForgeFail(); gainExp(10); saveState();
      ov.innerHTML = `<div class="forge-result-card fail"><svg viewBox="0 0 120 76" width="120" height="76"><path d="M12 46 L52 34 L48 48 L18 58 Z" fill="#7f1d1d" stroke="#fca5a5" stroke-width="2"/><path d="M62 28 L108 18 L104 32 L66 42 Z" fill="#7f1d1d" stroke="#fca5a5" stroke-width="2"/></svg><div style="font-size:20px;font-weight:900;color:#fca5a5;">💔 鍛造失敗</div><div style="font-size:12.5px;color:#fecaca;">胚體淬火碎裂，材料已損耗。<br/>獲得鍛造經驗 <b>+10</b></div><button class="btn-secondary" style="margin-top:6px;padding:10px 26px;" onclick="closeForgeResult('craft')">確認</button></div>`;
    }
  }, 1680));
}
function closeForgeResult(tab = "craft") { closeForgeAnimOverlay(); openForgeModal(tab); }

/* =====================================================================
 *  18. INITIALIZATION & ASSET BINDING
 * ===================================================================== */
function bindStaticAssets() {
  const bgSvg = document.getElementById("lobby-bg-svg"), bgImg = document.getElementById("lobby-bg-img");
  const titleBgImg = document.getElementById("title-bg-img");
  bgSvg.src = FALLBACK_LOBBY_BG_SVG;
  bgImg.onload = () => { bgImg.classList.remove("hidden"); bgSvg.classList.add("hidden"); };
  bgImg.onerror = () => { bgImg.classList.add("hidden"); bgSvg.classList.remove("hidden"); };
  bgImg.src = UI_ICONS.lobbyBg;
  if (titleBgImg) {
    titleBgImg.onerror = () => { titleBgImg.onerror = null; titleBgImg.src = UI_ICONS.lobbyBg; };
    titleBgImg.src = UI_ICONS.titleBg;
  }
  const titleLogoImg = document.getElementById("title-logo-img");
  if (titleLogoImg) titleLogoImg.src = UI_ICONS.gameLogo;


  const bind = (id, src, fb) => {
    const el = document.getElementById(id); if (!el) return;
    if (fb) el.onerror = () => { el.onerror = null; el.src = fb; };
    el.src = src;
  };
  bind("lobby-hero-img", UI_ICONS.heroWalk, UI_ICONS.heroStatic);
  bind("lobby-bag-img", UI_ICONS.bag, FALLBACK_BAG_SVG);
  bind("lobby-warehouse-img", UI_ICONS.warehouse, FALLBACK_WAREHOUSE_SVG);
  bind("lobby-forge-img", UI_ICONS.forge, FALLBACK_FORGE_SVG);
  bind("lobby-merchant-img", UI_ICONS.merchant, FALLBACK_MERCHANT_SVG);
  bind("hud-hero-img", "https://i.ibb.co/Q7WnwdXG/image.gif", UI_ICONS.heroStatic);
  bind("hud-bag-img", UI_ICONS.bag, FALLBACK_BAG_SVG);
  bind("hud-village-img", UI_ICONS.village, FALLBACK_VILLAGE_SVG);
}

function enterFullscreenSafe() {
  const el = document.documentElement;
  const req = el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || el.msRequestFullscreen;
  if (req) {
    try {
      const p = req.call(el);
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {}
  }
}
function startGameFromTitle() {
  AudioEngine.ensure();
  if (!state.muted) AudioEngine.setBgm("lobby");
  enterFullscreenSafe();
  const ts = document.getElementById("title-screen");
  const ls = document.getElementById("lobby-screen");
  if (ts) ts.classList.add("hidden");
  if (ls) ls.classList.remove("hidden");
  renderLobby();
}

function init() {
  try {
    loadState(); bindStaticAssets(); renderMuteIcons(); renderLobby(); setupMinePointerHandlers();
    window.addEventListener("resize", () => { if (inGame) syncMineGridSize(); });
    document.addEventListener("fullscreenchange", () => { if (inGame) setTimeout(syncMineGridSize, 80); });
    document.addEventListener("webkitfullscreenchange", () => { if (inGame) setTimeout(syncMineGridSize, 80); });
  } catch (err) {
    const be = document.getElementById("boot-error"); be.classList.remove("hidden");
    be.innerHTML = `<h2 style="margin:0;">啟動錯誤</h2><pre style="white-space:pre-wrap;">${err.stack || err.message}</pre><button class="btn-primary" onclick="resetDemoSave()">重設存檔並重試</button>`;
  }
}
init();

window.addEventListener("error", function(e) {
  console.error("Runtime error:", e.message || e);
});


(function() {
  // 1. Ore rarity order (high to low): blood > mithril > gold > silver > iron > copper
  const ORE_ORDER = ["blood", "mithril", "gold", "silver", "iron", "copper", "diamond", "stone", "dirt"];
  const INGOT_ORDER = ["bloodIngot", "mithrilIngot", "goldIngot", "silverIngot", "ironIngot", "copperIngot"];
  const INGOT_META = {
    bloodIngot:   { name: "血鋼錠", color: "#fb7185", power: 6, tierBias: 0.95 },
    mithrilIngot: { name: "秘銀錠", color: "#67e8f9", power: 5, tierBias: 0.80 },
    goldIngot:    { name: "金錠",   color: "#facc15", power: 4, tierBias: 0.62 },
    silverIngot:  { name: "銀錠",   color: "#38bdf8", power: 3, tierBias: 0.44 },
    ironIngot:    { name: "鐵錠",   color: "#4ade80", power: 2, tierBias: 0.26 },
    copperIngot:  { name: "銅錠",   color: "#e2e8f0", power: 1, tierBias: 0.12 },
  };
  if (typeof ORES !== "undefined") {
    if (ORES.blood)   ORES.blood.rarity = "ancient";
    if (ORES.mithril) ORES.mithril.rarity = "legendary";
    if (ORES.gold)    ORES.gold.rarity = "epic";
    if (ORES.silver)  ORES.silver.rarity = "rare";
    if (ORES.iron)    ORES.iron.rarity = "uncommon";
    if (ORES.copper)  ORES.copper.rarity = "common";
  }

  // 2. Forge 4-circle state (max 4 distinct ingots, total 6..32, success 30%..90%)
  let fSlot = "weapon";
  let fCircles = []; // [{ ingotId, qty }]
  let fTab = "craft";

  function totalForgeQty() {
    return fCircles.reduce((s, x) => s + x.qty, 0);
  }
  function calcForgeSuccessRate(total) {
    if (total < 6) return 12;
    const clamped = Math.min(32, total);
    const t = (clamped - 6) / (32 - 6); // 0..1
    return Math.round(12 + Math.pow(t, 1.35) * 83); // 6 -> 12%, 12 -> 24%, 20 -> 49%, 28 -> 78%, 32 -> 95%
  }
  function calcForgeMinRarityTier() {
    if (!fCircles.length) return "common";
    let totalPower = 0, totalCnt = 0;
    for (const c of fCircles) {
      const m = INGOT_META[c.ingotId] || INGOT_META.copperIngot;
      totalPower += m.power * c.qty;
      totalCnt += c.qty;
    }
    const avg = totalPower / Math.max(1, totalCnt);
    if (avg >= 5.5) return "ancient";
    if (avg >= 4.5) return "legendary";
    if (avg >= 3.6) return "epic";
    if (avg >= 2.7) return "rare";
    if (avg >= 1.8) return "uncommon";
    return "common";
  }
  const INGOT_STAGE_MAP = {
    copperIngot: 1,
    ironIngot: 2,
    silverIngot: 3,
    goldIngot: 3,
    mithrilIngot: 4,
    bloodIngot: 5,
  };
  function clampForgeLevel(baseLv = state.level) {
    const effLv = Math.max(1, Math.min(MAX_PLAYER_LEVEL, Number(baseLv) || 1));
    const lo = Math.max(1, effLv - 3), hi = Math.min(MAX_PLAYER_LEVEL, effLv + 3);
    return Math.round(lo + Math.random() * (hi - lo));
  }
  window.clampForgeLevel = clampForgeLevel;
  window.getForgeRarityWeights = function(circles = fCircles) {
    const RANK = { copperIngot:1, ironIngot:2, silverIngot:3, goldIngot:4, mithrilIngot:5, bloodIngot:6 };
    const avgRank = Math.max(0, Math.min(1, ((circles.reduce((a,c)=>a+(RANK[c.ingotId]||1),0)/Math.max(1,circles.length)) - 1) / 5));
    const ANCHORS = [
      {common:60,uncommon:30,rare:10,epic:0,legendary:0,ancient:0},
      {common:35,uncommon:35,rare:20,epic:8,legendary:2,ancient:0},
      {common:15,uncommon:30,rare:30,epic:18,legendary:7,ancient:0},
      {common:5,uncommon:15,rare:35,epic:30,legendary:14,ancient:1},
      {common:0,uncommon:5,rare:20,epic:35,legendary:32,ancient:8},
      {common:0,uncommon:0,rare:5,epic:20,legendary:45,ancient:30}];
    const pos = avgRank * 5, lo = Math.floor(pos), hi = Math.min(5, lo + 1), fr = pos - lo;
    const weights = {};
    for (const k of Object.keys(ANCHORS[0])) weights[k] = ANCHORS[lo][k] + (ANCHORS[hi][k] - ANCHORS[lo][k]) * fr;
    return weights;
  };
  function rollForgeStageAndRarity() {
    let weightedStage = 0, totalCnt = 0, bloodCnt = 0, mithrilCnt = 0;
    for (const c of fCircles) {
      const st = INGOT_STAGE_MAP[c.ingotId] || 1;
      weightedStage += st * c.qty;
      totalCnt += c.qty;
      if (c.ingotId === "bloodIngot") bloodCnt += c.qty;
      if (c.ingotId === "mithrilIngot") mithrilCnt += c.qty;
    }
    const avgStage = totalCnt ? (weightedStage / totalCnt) : 1;
    const qtyRatio = Math.max(0, Math.min(1, (totalCnt - 6) / 26)); // 6 -> 0, 32 -> 1
    // Stage is determined directly by material source difficulty
    let stage = Math.max(1, Math.min(5, Math.round(avgStage)));
    const isFullHigh = (totalCnt >= 30) && (bloodCnt + mithrilCnt >= totalCnt * 0.75);
    if (isFullHigh && stage < 4) stage = 4;

    const RANK = { copperIngot:1, ironIngot:2, silverIngot:3, goldIngot:4, mithrilIngot:5, bloodIngot:6 };
    const avgRank = Math.max(0, Math.min(1, ((fCircles.reduce((a,c)=>a+(RANK[c.ingotId]||1),0)/Math.max(1,fCircles.length)) - 1) / 5));
    const ANCHORS = [
      {common:60,uncommon:30,rare:10,epic:0,legendary:0,ancient:0},
      {common:35,uncommon:35,rare:20,epic:8,legendary:2,ancient:0},
      {common:15,uncommon:30,rare:30,epic:18,legendary:7,ancient:0},
      {common:5,uncommon:15,rare:35,epic:30,legendary:14,ancient:1},
      {common:0,uncommon:5,rare:20,epic:35,legendary:32,ancient:8},
      {common:0,uncommon:0,rare:5,epic:20,legendary:45,ancient:30}];
    const pos = avgRank * 5, lo = Math.floor(pos), hi = Math.min(5, lo + 1), fr = pos - lo;
    const weights = {}; let wsum = 0;
    for (const k of Object.keys(ANCHORS[0])) { weights[k] = ANCHORS[lo][k] + (ANCHORS[hi][k] - ANCHORS[lo][k]) * fr; wsum += weights[k]; }
    let roll = Math.random() * wsum, rarity = "common";
    for (const k of ["ancient","legendary","epic","rare","uncommon","common"]) { if (roll < weights[k]) { rarity = k; break; } roll -= weights[k]; }
    const itemLv = clampForgeLevel(state.level);
    const eq = createEquipmentItem(fSlot, itemLv, rarity); eq.level = itemLv;
    // Higher quantity adds a slight refine bonus (0.90 .. 1.15)
    const refineFactor = 0.90 + qtyRatio * 0.20 + Math.random() * 0.12 + (rarity === "ancient" ? 0.12 : 0);
    if (eq.def) eq.def = Math.max(1, Math.round(eq.def * refineFactor));
    if (eq.atk) eq.atk = Math.max(1, Math.round(eq.atk * refineFactor));
    if (eq.hp)  eq.hp  = Math.max(1, Math.round(eq.hp * refineFactor));
    eq.stage = stage;
    eq.reqLv = eq.level;
    return eq;
  }

  window.forgePickIngot = function(ingotId) {
    const owned = state.ingots[ingotId] || 0;
    if (fCircles.length >= 4) { showToast("4 槽已滿"); return; }
    if (owned < 4) { showToast("此礦錠不足 4 顆"); return; }
    fCircles.push({ ingotId, qty: 4 });
    state.ingots[ingotId] = owned - 4;
    saveState(); openForgeModal("craft");
  };
  window.forgeRemoveCircle = function(idx) {
    const c = fCircles[idx]; if (!c) return;
    state.ingots[c.ingotId] = (state.ingots[c.ingotId] || 0) + c.qty;
    fCircles.splice(idx, 1);
    saveState(); openForgeModal("craft");
  };
  window.forgeSelectSlot = function(slotId) {
    fSlot = slotId;
    openForgeModal("craft");
  };

    const FORGE_GOLD_PER_INGOT = {
    copperIngot: 15,
    ironIngot: 35,
    silverIngot: 80,
    goldIngot: 150,
    mithrilIngot: 320,
    bloodIngot: 650,
  };
  function calcForgeGoldCost4C() {
    return fCircles.reduce((sum, c) => sum + (FORGE_GOLD_PER_INGOT[c.ingotId] || 15) * c.qty, 0);
  }
  let forge4ClickState = null;
  window.__forge4Reset = function() { forge4ClickState = null; };

  window.startForge4Circle = function() {
    if (forgeAnimating || relicRevealAnimating) return;
    if (!canAddToBag("equip")) { showToast("背包已滿，請先清理背包"); return; }
    const total = totalForgeQty();
    if (total !== 16 || fCircles.length !== 4) {
      showToast(`需 4 槽皆滿共 16 顆礦錠（目前 ${total}/16）`);
      return;
    }
    const forgeGoldCost = calcForgeGoldCost4C();
    if (state.gold < forgeGoldCost) {
      showToast(`金幣不足（鍛造需 ${forgeGoldCost} 金幣，目前 ${state.gold}）`);
      return;
    }
    state.gold -= forgeGoldCost;
    AudioEngine.playCoinCascade();
    const successRate = 100;
    const succeeded = (Math.random() * 100) < successRate;
    const snapshot = fCircles.map(x => Object.assign({}, x));
    const eq = succeeded ? rollForgeStageAndRarity() : null;
    const slotLabel = ITEM_TYPES[fSlot] || fSlot;
    const firstIngotId = fCircles[0]?.ingotId || "ironIngot";

    // Clear circles after consuming
    fCircles = [];
    saveState();

    const ov = document.getElementById("forge-anim-overlay");
    if (!ov) return;
    forgeAnimating = true;
    forge4ClickState = {
      hits: 0,
      needed: 5,
      resolving: false,
      succeeded,
      eq,
      snapshot,
      total,
      successRate
    };
    ov.classList.remove("hidden");
    ov.innerHTML = `<div class="forge-stage" id="forge-stage-box" style="user-select:none;">
      <div style="position:relative;width:min(92vw,400px);height:264px;display:flex;align-items:flex-end;justify-content:center;margin:2px 0;">
        <img class="forge-hammer-img" id="forge-hammer-4c" src="https://i.ibb.co/tMzgpRVt/image.png" alt="鍛造錘" draggable="false" onerror="this.outerHTML='🔨'" />
        <div style="position:absolute;bottom:34px;left:50%;transform:translateX(-50%);z-index:2;filter:drop-shadow(0 0 10px #fb923c);">${renderIngotSVG(firstIngotId, 48)}</div>
        <img class="forge-anvil-img" src="https://i.ibb.co/gBGwc35/image.png" alt="鍛造鐵砧" draggable="false" onerror="this.style.display='none'" />
      </div>
      <div class="forge-progress-track">
        <div id="forge-hit-bar-4c" class="forge-progress-fill"></div>
      </div>
    </div>`;
    startForgeAutoFx("forge-hit-bar-4c", () => onForge4CircleHammerClick(), forge4ClickState.needed);
  };

  window.onForge4CircleHammerClick = function() {
    if (!forge4ClickState || forge4ClickState.resolving) return;
    const stObj = forge4ClickState;
    stObj.hits++;
    const h = stObj.hits;
    AudioEngine.playAnvil(Math.min(2, Math.floor((h - 1) / 2)));
    const sb = document.getElementById("forge-stage-box");
    const hm = document.getElementById("forge-hammer-4c");
    const bar = document.getElementById("forge-hit-bar-4c");
    const txt = document.getElementById("forge-hit-txt-4c");
    if (txt) txt.textContent = `${h} / ${stObj.needed} 下`;
    if (hm) { hm.classList.remove("strike"); void hm.offsetWidth; hm.classList.add("strike"); setTimeout(() => hm.classList.remove("strike"), 340); }
    if (sb) {
      sb.classList.remove("shake"); void sb.offsetWidth; sb.classList.add("shake");
      for (let i = 0; i < 16; i++) {
        const sp = document.createElement("div");
        sp.className = "forge-spark";
        sp.style.left = "145px";
        sp.style.top = "138px";
        const ang = -Math.PI * (0.1 + Math.random() * 0.8);
        const dist = 42 + Math.random() * 82;
        sp.style.setProperty("--dx", (Math.cos(ang) * dist).toFixed(1) + "px");
        sp.style.setProperty("--dy", (Math.sin(ang) * dist).toFixed(1) + "px");
        sb.appendChild(sp);
        setTimeout(() => sp.remove(), 580);
      }
    }
    if (h >= stObj.needed) {
      stObj.resolving = true;
      forgeTimers.push(setTimeout(() => {
        forgeAnimating = false;
        const ov = document.getElementById("forge-anim-overlay");
        if (!ov) { forge4ClickState = null; return; }
        if (stObj.succeeded && stObj.eq) {
          const eq = stObj.eq;
          const lockedLv = Math.max(1, Math.min(MAX_PLAYER_LEVEL, Math.min(state.level + 3, Math.max(state.level - 3, Number(eq.level) || state.level))));
          eq.level = lockedLv;
          eq.reqLv = lockedLv;
          console.log("[forge] state.level=" + state.level + " lockedLv=" + lockedLv + " rarity=" + eq.rarity);
          eq.isNew = true;
          state.bagEquip.push(eq);
          state.unreadBag = (state.unreadBag || 0) + 1;
          saveState();
          updateHUD();
          AudioEngine.playLevelUp();
          const rObj = RARITIES[eq.rarity] || RARITIES.common;
          const rCol = rObj.color || "#f59e0b";
          const reqLv = getEquipTierReqLv(eq);
          const canEq = state.level >= reqLv;
          const statTiles = [
            eq.atk ? `<div class="bs-stat-tile">⚔️ 攻擊 +${eq.atk}</div>` : "",
            eq.def ? `<div class="bs-stat-tile">🛡️ 防禦 +${eq.def}</div>` : "",
            eq.hp  ? `<div class="bs-stat-tile">❤️ 生命 +${eq.hp}</div>` : "",
            eq.aspd ? `<div class="bs-stat-tile">⚡ 攻速 +${Math.round(eq.aspd * 100)}%</div>` : "",
          ].filter(Boolean).join("") || `<div class="bs-stat-tile">無額外屬性</div>`;
          const embers = Array.from({ length: 14 }, (_, i) => {
            const left = (8 + (i * 6.8) % 84).toFixed(1);
            const sz = (4 + (i % 4) * 2);
            const dur = (2.6 + (i % 5) * 0.45).toFixed(2);
            const dl = (-(i % 4) * 0.6).toFixed(2);
            return `<div class="bs-ember" style="left:${left}%;bottom:${(6 + (i % 3) * 8)}%;--sz:${sz}px;--dur:${dur}s;--dl:${dl}s;"></div>`;
          }).join("");
          ov.innerHTML = `${embers}<div class="bs-showcase-card" style="--bs-accent:${rCol};--bs-glow:${rCol}88;">
            <span class="bs-rivet tl"></span><span class="bs-rivet tr"></span>
            <span class="bs-rivet bl"></span><span class="bs-rivet br"></span>
            <div class="bs-badge" style="color:${rCol};border-color:${rCol};">🔥 ${forgeBadgeText(eq.rarity)}</div>
            <div class="bs-anvil-stage">
              <div class="bs-heat-glow"></div>
              <div class="bs-item-float">${renderEquipSVG(eq, 108)}</div>
              <svg width="136" height="44" viewBox="0 0 160 56" style="position:relative;z-index:2;margin-top:-10px;filter:drop-shadow(0 4px 10px rgba(0,0,0,0.85));">
                <path d="M12 16 H148 L130 28 H108 L116 50 H44 L52 28 H30 Z" fill="#334155" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
                <path d="M20 18 H140 L132 24 H28 Z" fill="#f97316" opacity="0.45"/>
              </svg>
            </div>
            <div class="bs-item-name" style="color:${rCol};">${eq.name}</div>
            <div style="font-size:11.5px;color:#fed7aa;font-weight:800;">${rObj.name}品質・${renderEquipReqLvHTML(eq)}</div>
            <div class="bs-stats-grid">${statTiles}</div>
            <div style="display:flex;gap:8px;width:100%;margin-top:6px;position:relative;z-index:3;">
              <button class="btn-secondary" style="flex:1;padding:10px;" ${canEq ? "" : "disabled"} onclick="equipItem('${eq.uid}',null,true);closeForgeAnimOverlay()">${canEq ? "立即穿戴" : `Lv.${reqLv}・等級不足`}</button>
              <button class="btn-primary" style="flex:1.15;padding:10px;" onclick="closeForgeAnimOverlay()">收入背包</button>
            </div>
          </div>`;
        } else {
          AudioEngine.playForgeFail();
          ov.innerHTML = `<div class="forge-result-card fail">
            <div style="font-size:18px;font-weight:900;color:#fca5a5;">💥 鍛造失敗</div>
            <div style="font-size:12px;color:#fecdd3;">投入的 ${stObj.snapshot.reduce((s,x)=>s+x.qty,0)} 顆礦錠已損耗。</div>
            <button class="btn-danger" style="margin-top:6px;padding:9px 26px;" onclick="closeForgeAnimOverlay()">確定</button>
          </div>`;
          saveState();
          updateHUD();
        }
        forge4ClickState = null;
      }, 340));
    }
  };
  window.closeForgeAnimOverlay = function() {
    forgeTimers.forEach(clearTimeout); forgeTimers = []; if (typeof stopForgeAutoFx === 'function') stopForgeAutoFx();
    forgeAnimating = false;
    const ov = document.getElementById("forge-anim-overlay");
    if (ov) { ov.classList.add("hidden"); ov.innerHTML = ""; }
    if (modalOpen) openForgeModal("craft");
  };

  // 3. Override openForgeModal with Ore Name Labels & 4-Circle Forge UI
  window.openForgeModal = function(tab = fTab) {
    fTab = tab;
    const tabsHtml = `<div class="modal-tabs">
      <button class="modal-tab ${tab==="ores"?"active":""}" onclick="openForgeModal('ores')">礦物</button>
      <button class="modal-tab ${tab==="smelt"?"active":""}" onclick="openForgeModal('smelt')">熔煉</button>
      <button class="modal-tab ${tab==="craft"?"active":""}" onclick="openForgeModal('craft')">打造</button>
      <button class="modal-tab ${tab==="salvage"?"active":""}" onclick="selectedForgeKey=null;salvageConfirmUid=null;openForgeModal('salvage')">拆解</button>
      <button class="modal-tab ${tab==="repair"?"active":""}" onclick="openForgeModal('repair')">修復</button>
    </div>`;

    if (tab === "ores") {
      const tiles = ORE_ORDER.map(id => {
        const o = ORES[id]; if (!o) return "";
        const cnt = state.ores[id] || 0;
        return `<div class="inv-slot r-border-${o.rarity}">
          <div class="ore-labeled-tile">
            <img src="${o.img}" alt="${o.name}" />
            <span class="ore-name-tag r-${o.rarity}">${o.name}</span>
          </div>
          <span class="inv-qty">${cnt}</span>
        </div>`;
      }).join("");
      showModal("鍛造台・礦物庫存", `<div class="inv-grid">${tiles}</div>`, tabsHtml, null, "forge-themed", getForgeBgSvg());
      return;
    }

    if (tab === "smelt") {
      const cards = INGOT_ORDER.map(id => {
        const ig = INGOTS[id]; if (!ig) return "";
        const maxN = getMaxSmeltCount(id);
        const reqTxt = Object.entries(ig.req).map(([k, v]) => `${ORES[k]?.name || k} ${state.ores[k] || 0}/${v}`).join("・");
        return `<div class="inv-detail-panel" style="border-color:${INGOT_META[id]?.color || ig.color};">
          <div class="inv-detail-top">
            <div class="inv-detail-icon">${renderIngotSVG(id, 36)}</div>
            <div class="inv-detail-info">
              <div class="inv-detail-title" style="color:${INGOT_META[id]?.color || ig.color};">${ig.name}（持有 ${state.ingots[id] || 0}）</div>
              <div class="inv-detail-sub">${reqTxt}</div>
            </div>
          </div>
          <div class="inv-detail-actions">
            <button class="btn-secondary" ${maxN>=1?"":"disabled"} onclick="smeltIngot('${id}',1)">熔煉 1</button>
            <button class="btn-primary" ${maxN>=1?"":"disabled"} onclick="smeltIngot('${id}',${maxN})">全部 (${maxN})</button>
          </div>
        </div>`;
      }).join("");
      showModal("鍛造台・礦錠熔煉", cards, tabsHtml, null, "forge-themed", getForgeBgSvg());
      return;
    }

    if (tab === "salvage") {
      const equippedUids = new Set(Object.values(state.equipped || {}).filter(Boolean).map(x => x.uid));
      const list = [...(state.bagEquip || [])].filter(eq => !equippedUids.has(eq.uid));
      const salvageNote = `背包可拆解：${list.length} 件（倉庫裝備不列入）`;
      if (!selectedForgeKey || !list.some(x => "eq_" + x.uid === selectedForgeKey)) {
        selectedForgeKey = list[0] ? ("eq_" + list[0].uid) : null;
      }
      const selEq = list.find(x => "eq_" + x.uid === selectedForgeKey) || null;
      const gridHtml = list.map(eq => {
        const key = "eq_" + eq.uid;
        return `<button type="button" class="inv-slot r-border-${eq.rarity} ${key === selectedForgeKey ? "is-selected" : ""}" data-rarity="${eq.rarity}" onclick="selectedForgeKey='${key}';salvageConfirmUid=null;openSalvageEquipCard('${eq.uid}')">${renderEquipIconHTML(eq, "inv-slot-img", 30)}<span class="inv-lv">T${getEquipTier(eq)}</span></button>`;
      }).join("") + padEmptySlotsHtml(list.length, Math.max(10, Math.ceil(list.length / 5) * 5));
      let detailHtml = `<div class="inv-detail-empty">沒有可拆解的未穿戴裝備。</div>`;
      if (selEq) {
        const { ingotId, qty } = getEquipSalvageYield(selEq);
        const igName = (INGOTS[ingotId] && INGOTS[ingotId].name) || ingotId;
        detailHtml = `<div class="inv-detail-top">
          <div class="inv-detail-icon r-border-${selEq.rarity}">${renderEquipIconHTML(selEq, "inv-slot-img", 30)}</div>
          <div class="inv-detail-info">
            <div class="inv-detail-title r-${selEq.rarity}">${selEq.name} <span style="font-size:11px;color:#fde68a;">(第${getEquipTier(selEq)}階・${RARITIES[selEq.rarity]?.name || ""})</span></div>
            <div class="inv-detail-sub">${formatEquipStats(selEq)}</div>
            <div class="inv-detail-sub" style="color:#86efac;font-weight:800;">拆解可獲得：${renderIngotSVG(ingotId, 18)} <b>${igName} ×${qty}</b></div>
          </div>
        </div>
        <div class="inv-detail-actions">
          ${selEq.rarity === "ancient" && salvageConfirmUid !== selEq.uid
            ? `<button class="btn-primary" onclick="salvageConfirmUid='${selEq.uid}';openForgeModal('salvage')">⚠️ 遠古裝備：點擊後再次確認拆解</button>`
            : `<button class="btn-primary" onclick="salvageEquip('${selEq.uid}','salvage')">${selEq.rarity === "ancient" ? "⚠️ 確認拆解遠古裝備（無法復原）" : "拆解此裝備"}</button>`}
        </div>`;
      }
      showModal("鍛造台・裝備拆解", `
        <div style="font-size:11.5px;color:#e6cfa8;line-height:1.5;">• ${salvageNote}，僅列出未穿戴裝備，拆解不受使用等級限制。<br/>• <b>稀有度</b>越高，拆解出的礦錠越稀有；<b>階級</b>越高數量越多。</div>
        <div class="inv-grid">${gridHtml}</div>
        <div class="inv-detail-panel">${detailHtml}</div>
      `, tabsHtml, null, "forge-themed", getForgeBgSvg());
      return;
    }

    if (tab === "repair") {
      if (!state.relics.length) {
        showModal("鍛造台・遺物修復", `<div class="inv-detail-empty">目前沒有可修復的古代遺物。</div>`, tabsHtml, null, "forge-themed", getForgeBgSvg());
        return;
      }
      const list = state.relics.map(rel => {
        const cost = rel.repairCost || getRelicRepairCost(rel.itemLevel);
        const ok = state.gold >= cost.gold && Object.entries(cost.mats).every(([k,v]) => getMatCount(k) >= v);
        const matTxt = Object.entries(cost.mats).map(([k,v]) => `${getMatName(k)} ${getMatCount(k)}/${v}`).join("・");
        return `<div class="inv-detail-panel r-border-ancient">
          <div class="inv-detail-top">
            <div class="inv-detail-icon r-border-ancient">${renderRelicSVG(34)}</div>
            <div class="inv-detail-info">
              <div class="inv-detail-title r-ancient">${rel.name} (Lv.${rel.itemLevel})</div>
              <div class="inv-detail-sub">需求：${cost.gold}金・${matTxt}</div>
            </div>
          </div>
          <div class="inv-detail-actions"><button class="btn-primary" ${ok?"":"disabled"} onclick="repairRelicFromForge('${rel.uid}')">修復遺物</button></div>
        </div>`;
      }).join("");
      showModal("鍛造台・遺物修復", list, tabsHtml, null, "forge-themed", getForgeBgSvg());
      return;
    }

    // Craft tab (4-circle slot forge, no rarity text on ingots, button color by min rarity tier)
    const slotBar = `<div class="forge-slot-bar">${FORGE_SLOTS.map(s => `<button type="button" class="forge-slot-btn ${fSlot===s.id?"active":""}" onclick="forgeSelectSlot('${s.id}')">${forgeSlotIconHtml(s)} ${s.name}</button>`).join("")}</div>`;
    const matGrid = `<div class="forge-mat-grid">${INGOT_ORDER.map(id => {
      const m = INGOT_META[id];
      const cnt = state.ingots[id] || 0;
      return `<button type="button" class="forge-mat-card ${cnt<=0?"is-empty":""}" style="border-color:${m.color};" onclick="forgePickIngot('${id}')">
        <div class="forge-mat-icon-wrap">
          ${renderIngotSVG(id, 32)}
          <span class="forge-mat-cnt">${cnt}</span>
        </div>
        <span class="forge-mat-name" style="color:${m.color};">${m.name}</span>
      </button>`;
    }).join("")}</div>`;

    const circlesHtml = `<div class="forge-trough-wrap">
      <div class="forge-trough-rail"></div>
      <div class="forge-trough-glow"></div>
      <div class="forge-4circles">${[0,1,2,3].map(i => {
        const c = fCircles[i];
        if (!c) return `<div class="forge-circle"></div>`;
        const m = INGOT_META[c.ingotId] || INGOT_META.copperIngot;
        return `<button type="button" class="forge-circle filled" style="border-color:${m.color};" onclick="forgeRemoveCircle(${i})" title="點擊整組退回 4 顆">
          <div class="forge-circle-img-box">${renderIngotSVG(c.ingotId, 60)}</div>
          <span class="forge-circle-name" style="color:${m.color};">${m.name}</span>
          <span class="forge-circle-qty">${c.qty}</span>
          <span class="forge-circle-rm">-4</span>
        </button>`;
      }).join("")}</div>
    </div>`;

    const total = totalForgeQty();
    const rate = calcForgeSuccessRate(total);
    const btnTier = calcForgeMinRarityTier();
    const canForge = total === 16 && fCircles.length === 4;

    showModal("鍛造台・自由打造", `
      ${slotBar}
      <div class="inv-section-lbl"><span>選擇礦錠（點選以 4 顆填入一槽）</span><span>共 4 槽</span></div>
      ${matGrid}
      ${circlesHtml}
      <div class="forge-counter-row"><span><b>${total}/16</b></span></div>
      <button type="button" class="forge-submit-btn tier-${btnTier}" ${canForge?"":"disabled"} onclick="startForge4Circle()">
        <span>開始打造</span>
      </button>
    `, tabsHtml, null, "forge-themed", getForgeBgSvg());
  };

  window.smeltIngot = function(id, count) {
    const ig = INGOTS[id]; if (!ig || count <= 0) return;
    const maxN = getMaxSmeltCount(id);
    const n = Math.min(count, maxN);
    if (n <= 0) return;
    const prevBody = document.querySelector("#modal-root .modal-body");
    const savedScroll = prevBody ? prevBody.scrollTop : 0;
    for (const [k, v] of Object.entries(ig.req)) state.ores[k] = Math.max(0, (state.ores[k] || 0) - v * n);
    state.ingots[id] = (state.ingots[id] || 0) + n;
    AudioEngine.playAnvil(1);
    saveState();
    showToast(`熔煉獲得 ${ig.name} ×${n}`);
    openForgeModal("smelt");
    requestAnimationFrame(() => {
      const nextBody = document.querySelector("#modal-root .modal-body");
      if (nextBody) nextBody.scrollTop = savedScroll;
    });
  };

  // 4. Override Bag Modal: 1.裝備 2.礦物 3.道具(含技能卷) 4.遺物
  let bagMode = "equip";
  
  window.dropEquipFromBag = function(uid, returnTab = "equip") {
    const idx = state.bagEquip.findIndex(x => x.uid === uid);
    if (idx < 0) return;
    const eq = state.bagEquip[idx];
    const rCol = RARITIES[eq.rarity]?.color || "#fde68a";
    showModal("🗑️ 確認丟棄", `<div style="font-size:13.5px;line-height:1.7;color:#f3e4d0;text-align:center;padding:8px 0;">
        確定要丟棄裝備 <b style="color:${rCol};">「${eq.name}」</b> 嗎？<br/>
        <span style="color:#fca5a5;font-size:11.5px;">（丟棄後將永久消失，無法復原）</span>
      </div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:10px;">
        <button class="btn-secondary" onclick="openBagModal('${returnTab}')">取消</button>
        <button class="btn-danger" onclick="confirmDropEquipFromBag('${uid}','${returnTab}')">確認丟棄</button>
      </div>`, "", () => openBagModal(returnTab));
  };
  window.confirmDropEquipFromBag = function(uid, returnTab = "equip") {
    const idx = state.bagEquip.findIndex(x => x.uid === uid);
    if (idx < 0) { openBagModal(returnTab); return; }
    const eq = state.bagEquip.splice(idx, 1)[0];
    selectedBagKey = null;
    saveState();
    showToast(`已丟棄「${eq.name}」`);
    openBagModal(returnTab);
  };
  window.dropPotionFromBag = function(pid, qty = 1, returnTab = "props") {
    const cur = state.potions[pid] || 0;
    if (cur <= 0) return;
    const p = POTIONS[pid];
    const n = Math.min(cur, qty);
    showModal("🗑️ 確認丟棄", `<div style="font-size:13.5px;line-height:1.7;color:#f3e4d0;text-align:center;padding:8px 0;">
        確定要丟棄 <b>「${p ? p.name : pid}」×${n}</b> 嗎？<br/>
        <span style="color:#fca5a5;font-size:11.5px;">（丟棄後將永久消失，無法復原）</span>
      </div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:10px;">
        <button class="btn-secondary" onclick="openBagModal('${returnTab}')">取消</button>
        <button class="btn-danger" onclick="confirmDropPotionFromBag('${pid}',${qty},'${returnTab}')">確認丟棄</button>
      </div>`, "", () => openBagModal(returnTab));
  };
  window.confirmDropPotionFromBag = function(pid, qty = 1, returnTab = "props") {
    const cur = state.potions[pid] || 0;
    if (cur <= 0) { openBagModal(returnTab); return; }
    const p = POTIONS[pid];
    state.potions[pid] = Math.max(0, cur - qty);
    if (state.potions[pid] === 0) selectedBagKey = null;
    saveState();
    showToast(`已丟棄「${p ? p.name : pid}」×${Math.min(cur, qty)}`);
    openBagModal(returnTab);
  };
  window.dropScrollFromBag = function(skillKey, returnTab = "props") {
    const cur = (state.skillScrolls && state.skillScrolls[skillKey]) || 0;
    if (cur <= 0) return;
    const sc = SKILL_SCROLLS[skillKey];
    showModal("🗑️ 確認丟棄", `<div style="font-size:13.5px;line-height:1.7;color:#f3e4d0;text-align:center;padding:8px 0;">
        確定要丟棄 <b style="color:${sc ? sc.color : "#fde68a"};">「${sc ? sc.name : skillKey}」</b> 嗎？<br/>
        <span style="color:#fca5a5;font-size:11.5px;">（丟棄後將永久消失，無法復原）</span>
      </div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:10px;">
        <button class="btn-secondary" onclick="openBagModal('${returnTab}')">取消</button>
        <button class="btn-danger" onclick="confirmDropScrollFromBag('${skillKey}','${returnTab}')">確認丟棄</button>
      </div>`, "", () => openBagModal(returnTab));
  };
  window.confirmDropScrollFromBag = function(skillKey, returnTab = "props") {
    const cur = (state.skillScrolls && state.skillScrolls[skillKey]) || 0;
    if (cur <= 0) { openBagModal(returnTab); return; }
    const sc = SKILL_SCROLLS[skillKey];
    state.skillScrolls[skillKey] = Math.max(0, cur - 1);
    if (state.skillScrolls[skillKey] === 0) selectedBagKey = null;
    saveState();
    showToast(`已丟棄「${sc ? sc.name : skillKey}」`);
    openBagModal(returnTab);
  };
  window.dropRelicFromBag = function(uid, returnTab = "relics") {
    const idx = state.relics.findIndex(x => x.uid === uid);
    if (idx < 0) return;
    const rel = state.relics[idx];
    showModal("🗑️ 確認丟棄", `<div style="font-size:13.5px;line-height:1.7;color:#f3e4d0;text-align:center;padding:8px 0;">
        確定要丟棄古代遺物 <b style="color:#fb7185;">「${rel.name}」</b> 嗎？<br/>
        <span style="color:#fca5a5;font-size:11.5px;">（丟棄後將永久消失，無法復原）</span>
      </div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:10px;">
        <button class="btn-secondary" onclick="openBagModal('${returnTab}')">取消</button>
        <button class="btn-danger" onclick="confirmDropRelicFromBag('${uid}','${returnTab}')">確認丟棄</button>
      </div>`, "", () => openBagModal(returnTab));
  };
  window.confirmDropRelicFromBag = function(uid, returnTab = "relics") {
    const idx = state.relics.findIndex(x => x.uid === uid);
    if (idx < 0) { openBagModal(returnTab); return; }
    const rel = state.relics.splice(idx, 1)[0];
    selectedBagKey = null;
    saveState();
    showToast(`已丟棄遺物「${rel.name}」`);
    openBagModal(returnTab);
  };

  window.openBagModal = function(tab = bagMode) {
    if (tab === "all") tab = "equip";
    if (tab === "items") tab = "props";
    bagMode = tab;
    state.unreadBag = 0; saveState();
    const eqUsed = countBagTabUsedSlots("equip");
    const oreUsed = countBagTabUsedSlots("ores");
    const propUsed = countBagTabUsedSlots("props");
    const relUsed = countBagTabUsedSlots("relics");
    const tabsHtml = `<div class="modal-tabs">
      <button class="modal-tab ${tab==="equip"?"active":""}" onclick="selectedBagKey=null;openBagModal('equip')">裝備(${eqUsed})</button>
      <button class="modal-tab ${tab==="ores"?"active":""}" onclick="selectedBagKey=null;openBagModal('ores')">礦物(${oreUsed})</button>
      <button class="modal-tab ${tab==="props"?"active":""}" onclick="selectedBagKey=null;openBagModal('props')">道具(${propUsed})</button>
      <button class="modal-tab ${tab==="relics"?"active":""}" onclick="selectedBagKey=null;openBagModal('relics')">遺物(${relUsed})</button>
    </div>`;

    if (tab === "ores") {
      const oreGrid = ORE_ORDER.map(id => {
        const o = ORES[id]; if (!o) return "";
        const cnt = state.ores[id] || 0;
        return `<div class="inv-slot r-border-${o.rarity}"><div class="ore-labeled-tile"><img src="${o.img}" alt="${o.name}" /><span class="ore-name-tag r-${o.rarity}">${o.name}</span></div><span class="inv-qty">${cnt}</span></div>`;
      }).join("");
      const ingotGrid = INGOT_ORDER.map(id => {
        const m = INGOT_META[id];
        const cnt = state.ingots[id] || 0;
        return `<div class="inv-slot" style="border-color:${m.color};"><div class="ore-labeled-tile">${renderIngotSVG(id, 44)}<span class="ore-name-tag" style="color:${m.color};">${m.name}</span></div><span class="inv-qty">${cnt}</span></div>`;
      }).join("");
      showModal("人物背包", `
        <div class="inv-cap-bar ${oreUsed >= BAG_MAX_SLOTS ? "is-full" : ""}"><span>⛏️ 礦物容量</span><span><b>${oreUsed} / ${BAG_MAX_SLOTS}</b> 格（同種堆疊算1格）</span></div>
        <div class="inv-section-lbl"><span>原礦</span></div>
        <div class="inv-grid">${oreGrid}</div>
        <div class="inv-section-lbl"><span>礦錠</span></div>
        <div class="inv-grid">${ingotGrid}</div>`, tabsHtml);
      return;
    }


    const entries = [];
    if (tab === "equip") {
      for (const eq of state.bagEquip) entries.push({ key: "eq_" + eq.uid, kind: "equip", equip: eq });
    } else if (tab === "props") {
      for (const p of Object.values(POTIONS)) { const cnt = state.potions[p.id] || 0; if (cnt > 0) entries.push({ key: "pot_" + p.id, kind: "potion", potion: p, qty: cnt }); }
      for (const sc of Object.values(SKILL_SCROLLS)) { const cnt = getSkillScrollCount(sc.skillKey); if (cnt > 0) entries.push({ key: "scr_" + sc.skillKey, kind: "scroll", scroll: sc, qty: cnt }); }
      petBagList().forEach((pet, index) => entries.push({ key: "pet_" + index, kind: "pet", pet, index }));
    } else if (tab === "relics") {
      for (const rel of state.relics) entries.push({ key: "rel_" + rel.uid, kind: "relic", relic: rel });
    }

    if (!selectedBagKey || !entries.some(e => e.key === selectedBagKey)) selectedBagKey = entries[0]?.key || null;
    const sel = entries.find(e => e.key === selectedBagKey) || null;
    if (sel && sel.kind === "equip" && sel.equip && sel.equip.isNew) { delete sel.equip.isNew; saveState(); }

    const tabUsed = countBagTabUsedSlots(tab);
    const tabCapTitle = tab === "equip" ? "⚔️ 裝備容量" : tab === "props" ? "🧪 道具容量" : "🏺 遺物容量";
    const totalShow = Math.max(BAG_MAX_SLOTS, Math.ceil(entries.length / 5) * 5);
    const gridHtml = entries.map(e => renderSlotButtonHTML(e, e.key === selectedBagKey, e.kind === "equip" ? `selectedBagKey='${e.key}';openBagEquipCard('${e.equip.uid}','${tab}')` : `selectedBagKey='${e.key}';openBagModal('${tab}')`)).join("") + padEmptySlotsHtml(entries.length, totalShow);

    let detailHtml = `<div class="inv-detail-empty">點選上方格子查看物品資訊與操作</div>`;
    if (sel) {
      if (sel.kind === "equip") {
        const eq = sel.equip;
        const reqLv = getEquipTierReqLv(eq);
        const lvOk = state.level >= reqLv;
        const reqLvTag = `<span style="color:${lvOk ? '#d8c4b0' : '#f87171'};font-size:12px;font-weight:900;margin-left:6px;">Lv.${reqLv}</span>`;
        const isRing = slotToType(eq.slot) === "ring";
        const equipActionHtml = isRing
          ? `<button class="btn-primary" onclick="quickEquipFromBag('${eq.uid}','equip','ring1')">左戒</button><button class="btn-primary" onclick="quickEquipFromBag('${eq.uid}','equip','ring2')">右戒</button>`
          : `<button class="btn-primary" onclick="quickEquipFromBag('${eq.uid}','equip')">穿戴</button>`;
        const sellActionHtml = inGame ? "" : `<button class="btn-secondary" onclick="sellEquip('${eq.uid}',false,'equip')">出售</button>`;
        const dropActionHtml = `<button class="btn-danger" onclick="dropEquipFromBag('${eq.uid}','equip')">丟棄</button>`;
        detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon r-border-${eq.rarity}">${renderEquipIconHTML(eq, "inv-slot-img", 30)}</div><div class="inv-detail-info"><div class="inv-detail-title r-${eq.rarity}">${eq.name}${reqLvTag}</div><div class="inv-detail-sub">${formatEquipStats(eq)}</div></div></div>${renderEquipCompareHTML(eq)}<div class="inv-detail-actions">${equipActionHtml}${sellActionHtml}${dropActionHtml}</div>`;
      } else if (sel.kind === "potion") {
        const p = sel.potion;
        detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon r-border-${p.rarity}">${renderPotionSVG(p.id, 36)}</div><div class="inv-detail-info"><div class="inv-detail-title r-${p.rarity}">${p.name} ×${sel.qty}</div><div class="inv-detail-sub">恢復 40% 生命（${getPotionHealAmount()} HP）</div></div></div><div class="inv-detail-actions"><button class="btn-primary" onclick="usePotionFromBag('${p.id}','props')">使用 1 瓶</button><button class="btn-danger" onclick="dropPotionFromBag('${p.id}',1,'props')">丟棄 1 瓶</button></div>`;
      } else if (sel.kind === "scroll") {
        const sc = sel.scroll, already = hasSkill(sc.skillKey), lvOk = state.level >= sc.reqLv;
        detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon" style="border-color:${sc.color};font-size:28px;">📜</div><div class="inv-detail-info"><div class="inv-detail-title" style="color:${sc.color};">${sc.name} ×${sel.qty}</div><div class="inv-detail-sub">${sc.desc}</div></div></div><div class="inv-detail-actions"><button class="btn-primary" ${(already||!lvOk)?"disabled":""} onclick="useSkillScroll('${sc.skillKey}','props')">${already?"已習得":"使用解鎖"}</button><button class="btn-danger" onclick="dropScrollFromBag('${sc.skillKey}','props')">丟棄</button></div>`;
      } else if (sel.kind === "pet") {
        const equipped = getEquippedPet();
        const equippedBar = equipped
          ? petCardHtml(equipped, `<button class="btn-secondary" onclick="unequipPet('bag')">卸下</button>`)
          : `<div class="inv-detail-empty">🥚 寵物裝備欄未裝備，道具欄中的寵物不會生效</div>`;
        detailHtml = `<div class="inv-section-lbl"><span>裝備中（生效）</span></div>${equippedBar}
          <div class="inv-section-lbl"><span>選取寵物（未生效）</span></div>
          ${petCardHtml(sel.pet, `<button class="btn-primary" onclick="equipPetAt(${sel.index},'bag')">裝備</button>`)}`;
      } else if (sel.kind === "relic") {
        const rel = sel.relic;
        detailHtml = `<div class="inv-detail-top"><div class="inv-detail-icon r-border-ancient">${renderRelicSVG(36)}</div><div class="inv-detail-info"><div class="inv-detail-title r-ancient">${rel.name} (Lv.${rel.itemLevel})</div><div class="inv-detail-sub">請至村莊「鍛造 → 修復」進行修復</div></div></div><div class="inv-detail-actions"><button class="btn-danger" onclick="dropRelicFromBag('${rel.uid}','relics')">丟棄</button></div>`;
      }
    }
    showModal("人物背包", `<div class="inv-cap-bar ${tabUsed >= BAG_MAX_SLOTS ? "is-full" : ""}"><span>${tabCapTitle}</span><span><b>${tabUsed} / ${BAG_MAX_SLOTS}</b> 格</span></div><div class="inv-scroll-wrap"><div class="inv-grid">${gridHtml}</div></div><div class="inv-detail-panel">${detailHtml}</div>`, tabsHtml);
  };
})();


(function() {
  // === UI Audio: Crisp Button Click & Soft Paper Page Flip ===
  let uiAudioCtx = null;
  function getUiAudioCtx() {
    if (typeof state !== "undefined" && state.muted) return null;
    if (!uiAudioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      uiAudioCtx = new AC();
    }
    if (uiAudioCtx.state === "suspended") uiAudioCtx.resume().catch(() => {});
    return uiAudioCtx;
  }
  window.playUiClick = function() {
    const c = getUiAudioCtx(); if (!c) return;
    const t = c.currentTime;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(920, t);
    o.frequency.exponentialRampToValueAtTime(420, t + 0.045);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.11, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + 0.06);
  };
  window.playPageFlip = function() {
    const c = getUiAudioCtx(); if (!c) return;
    const t = c.currentTime;
    const dur = 0.14;
    const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src = c.createBufferSource(); src.buffer = buf;
    const flt = c.createBiquadFilter();
    flt.type = "bandpass";
    flt.frequency.setValueAtTime(1400, t);
    flt.frequency.exponentialRampToValueAtTime(3200, t + dur * 0.45);
    flt.frequency.exponentialRampToValueAtTime(1100, t + dur);
    flt.Q.value = 1.6;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.16, t + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt); flt.connect(g); g.connect(c.destination);
    src.start(t); src.stop(t + dur + 0.02);
  };

  // Global delegated sound listener for buttons & tabs/chips
  document.addEventListener("pointerdown", function(e) {
    const target = e.target;
    if (!target || !target.closest) return;
    const tabBtn = target.closest(".modal-tab, .filter-chip, .forge-slot-btn");
    if (tabBtn && !tabBtn.disabled) {
      window.playPageFlip();
      return;
    }
    const btn = target.closest("button, [role='button']");
    if (btn && !btn.disabled) {
      window.playUiClick();
    }
  }, true);
})();


/* ===== Boss test interface (temporary loadout, snapshot restore) ===== */
const BOSS_TEST_LIST = [
  { depth: 99,  name: "裂岩巨像" }, { depth: 199, name: "熔鐵看守者" },
  { depth: 299, name: "掘墓織網者" }, { depth: 399, name: "血咒審判官" },
  { depth: 499, name: "鏡像核心體" }, { depth: 599, name: "深淵吞噬獸" },
  { depth: 699, name: "雷鳴古龍骸" }, { depth: 799, name: "無盡守門人" },
];
let bossTestSnapshot = null;
function openBossTestModal() {
  const rows = BOSS_TEST_LIST.map((b, i) =>
    `<button class="btn-secondary" style="width:100%;margin:4px 0;text-align:left;" onclick="startBossTest(${i})">👑 ${b.depth}m ${b.name}（暫時同階配裝）</button>`).join("");
  showModal("Boss 測試", `<div style="font-size:11.5px;color:#e6cfa8;line-height:1.5;">進入測試戰會暫時套用同階等級與配裝，結束後完整還原，不寫入存檔。</div>${rows}`, "", null);
}
function startBossTest(idx) {
  const entry = BOSS_TEST_LIST[idx]; if (!entry) return;
  const floorIdx = Math.floor(entry.depth / 100);
  bossTestSnapshot = JSON.parse(JSON.stringify({
    level: state.level, exp: state.exp, hp: state.hp, maxHp: state.maxHp,
    equipped: state.equipped, gold: state.gold, maxDepth: state.maxDepth,
    floorProgress: state.floorProgress, bagEquip: state.bagEquip,
    equippedPet: state.equippedPet, petBag: state.petBag,
  }));
  window.__bossTestActive = true;
  const lv = Math.max(1, Math.min(50, -2 + floorIdx * 6));
  state.level = lv;
  const rarity = floorIdx >= 4 ? "legendary" : "epic";
  for (const slot of ["weapon", "helmet", "armor", "gloves", "pants", "boots", "ring1", "ring2"]) {
    state.equipped[slot] = createEquipmentItem(slot === "ring1" || slot === "ring2" ? "ring" : slot, lv, rarity);
  }
  state.hp = getHeroStats().maxHp; state.maxHp = state.hp;
  closeModal(true);
  // Bypass floor-unlock: temporarily mark progress (restored after, never saved).
  for (let i = 0; i < floorIdx; i++) state.floorProgress[i] = 100;
  enterFloor(floorIdx);
  setTimeout(() => {
    const wb = spawnGateBossBoard(floorIdx);
    if (wb && floorIdx > 2) { wb.name = entry.name; renderBossOverlay(); showBossIntro(entry.name, wb.lv); }
    updateHUD();
  }, 2150);
}
window.endBossTest = function() {
  if (!bossTestSnapshot) { window.__bossTestActive = false; return; }
  const snap = bossTestSnapshot; bossTestSnapshot = null;
  state.level = snap.level; state.exp = snap.exp; state.hp = snap.hp; state.maxHp = snap.maxHp;
  state.equipped = snap.equipped; state.gold = snap.gold; state.maxDepth = snap.maxDepth;
  state.floorProgress = snap.floorProgress; state.bagEquip = snap.bagEquip;
  state.equippedPet = snap.equippedPet ?? null; state.petBag = snap.petBag ?? [];
  window.__bossTestActive = false;
  window.__bossTestJustEnded = true;
  saveState();
  if (typeof updateHUD === "function") updateHUD();
};
(function injectBossTestEntry() {
  const add = () => {
    const actions = document.querySelector(".lobby-actions");
    if (!actions || document.getElementById("boss-test-btn")) return;
    const btn = document.createElement("button");
    btn.id = "boss-test-btn"; btn.className = "btn-secondary";
    btn.textContent = "🧪 Boss 測試";
    btn.onclick = () => openBossTestModal();
    actions.appendChild(btn);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add);
  else add();
})();

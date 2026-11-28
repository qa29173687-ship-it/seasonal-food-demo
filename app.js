/* 當季不踩雷 DEMO */
(() => {
  const DATA = window.DEMO_DATA;
  const CAT_LABEL = { 蔬: "蔬菜", 果: "水果", 海: "海鮮" };
  const WEEK = "日一二三四五六";
  const LS_KEY = "seasonal-food-demo:v1";
  const TABS = [
    { id: "market", label: "買菜", ico: "🧺" },
    { id: "season", label: "當季", ico: "🥬" },
    { id: "solar", label: "節氣", ico: "🌾" },
    { id: "forme", label: "適合我", ico: "💚" },
    { id: "list", label: "清單", ico: "☑️" },
    { id: "widget", label: "小工具", ico: "📱" }
  ];

  const state = {
    tab: "market",
    month: null,
    q: "",
    cat: "全部",
    health: [],
    detailId: null,
    detailFrom: "market",
    priceMode: "snapshot",
    prices: {},
    list: loadList()
  };

  function today() {
    const d = new Date();
    return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate(), date: d, dow: d.getDay() };
  }

  function pad(n) { return String(n).padStart(2, "0"); }
  function iso(y, m, d) { return `${y}-${pad(m)}-${pad(d)}`; }
  function fmtDate(isoStr) {
    if (!isoStr) return "";
    const [y, m, d] = isoStr.split("-").map(Number);
    return `${m}月${d}日`;
  }
  function fmtDateLong(isoStr) {
    if (!isoStr) return "";
    const [y, m, d] = isoStr.split("-").map(Number);
    return `${y}年${m}月${d}日`;
  }
  function escapeHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function inSeason(item, month) {
    return item.months.includes(month);
  }

  function getPrice(id) {
    return state.prices[id] || null;
  }

  function badgeEl(kind, text) {
    return `<span class="badge ${kind}">${escapeHtml(text)}</span>`;
  }

  function seasonBadge(item, month) {
    return inSeason(item, month)
      ? badgeEl("in", "當季")
      : badgeEl("out", "非產季");
  }

  function priceBadge(p) {
    if (!p || !p.badge) return "";
    if (p.badge === "cheap") return badgeEl("cheap", "便宜");
    if (p.badge === "fair") return badgeEl("fair", "正常");
    if (p.badge === "dear") return badgeEl("dear", "偏貴");
    return "";
  }

  function emojiClass(cat) {
    return cat === "果" ? "fruit" : cat === "海" ? "sea" : "";
  }

  function currentSolar(dateObj) {
    const terms = DATA.solar.map((t, i) => ({ ...t, i, tdate: new Date(t.date + "T00:00:00") }));
    const now = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
    let cur = terms[terms.length - 1];
    for (const t of terms) {
      if (t.tdate <= now) cur = t;
    }
    const next = terms[(cur.i + 1) % terms.length];
    return { cur, next };
  }

  function priceSourceLine() {
    const snap = window.PRICE_SNAP || {};
    if (state.priceMode === "live") {
      return "已嘗試更新農業部開放資料；以下為批發市場平均價。批發價，零售通常較高。";
    }
    const fetched = snap.fetchedAt ? fmtDateLong(snap.fetchedAt.slice(0, 10)) : "";
    const from = snap.windowStart ? fmtDate(snap.windowStart) : "";
    const to = snap.windowEnd ? fmtDate(snap.windowEnd) : "";
    return `批發價擷取自農業部開放資料快照（${fetched}，交易日約 ${from}－${to}）。批發價，零售通常較高。`;
  }

  /* ---------- list ---------- */
  function loadList() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_KEY) || "null");
      if (raw && Array.isArray(raw.items)) return raw;
    } catch (_) {}
    return { items: [] };
  }
  function saveList() {
    localStorage.setItem(LS_KEY, JSON.stringify(state.list));
  }
  function addIngredients(ings, dishName) {
    let added = 0;
    for (const ing of ings) {
      const key = ing.itemId || ing.name;
      const exists = state.list.items.some(x => x.key === key && !x.checked);
      if (exists) continue;
      state.list.items.push({
        key,
        itemId: ing.itemId || null,
        name: ing.name,
        qty: ing.qty || "",
        from: dishName || "",
        checked: false
      });
      added++;
    }
    saveList();
    return added;
  }

  /* ---------- clock ---------- */
  function tickClock() {
    const d = new Date();
    const hm = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    document.querySelectorAll("[data-clock=hm]").forEach(el => { el.textContent = hm; });
    document.querySelectorAll("[data-clock=date]").forEach(el => {
      el.textContent = `${d.getMonth() + 1}月${d.getDate()}日 星期${WEEK[d.getDay()]}`;
    });
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.hidden = true; }, 2200);
  }

  /* ---------- render ---------- */
  const screens = document.getElementById("screens");
  const tabbar = document.getElementById("tabbar");
  const phone = document.getElementById("app");

  function renderTabs() {
    tabbar.innerHTML = TABS.map(t => `
      <button type="button" data-tab="${t.id}" class="${state.tab === t.id && !state.detailId ? "on" : ""}" aria-current="${state.tab === t.id && !state.detailId ? "page" : "false"}">
        <span class="ico-wrap"><span class="ico">${t.ico}</span></span>
        ${t.label}
      </button>`).join("");
  }

  function render() {
    phone.classList.toggle("is-home", state.tab === "widget" && !state.detailId);
    renderTabs();
    if (state.detailId) {
      screens.innerHTML = renderDetail(state.detailId);
    } else if (state.tab === "market") screens.innerHTML = renderMarket();
    else if (state.tab === "season") screens.innerHTML = renderSeason();
    else if (state.tab === "solar") screens.innerHTML = renderSolar();
    else if (state.tab === "forme") screens.innerHTML = renderForMe();
    else if (state.tab === "list") screens.innerHTML = renderList();
    else if (state.tab === "widget") screens.innerHTML = renderWidget();
    const chip = screens.querySelector(".month-chip.on");
    if (chip) chip.scrollIntoView({ inline: "center", block: "nearest", behavior: "instant" });
    tickClock();
  }

  function itemCard(item, month, extra = "") {
    const p = getPrice(item.id);
    return `
      <button type="button" class="item-row" data-open="${item.id}">
        <span class="emoji ${emojiClass(item.cat)}" aria-hidden="true">${item.emoji}</span>
        <span class="item-main">
          <span class="item-name">${escapeHtml(item.name)}</span>
          <span class="item-meta">${escapeHtml(CAT_LABEL[item.cat])} · ${p ? `${p.latest.price} 元／公斤` : "暫無批發價"}${extra}</span>
        </span>
        <span class="item-side">
          ${seasonBadge(item, month)}
          ${priceBadge(p)}
        </span>
      </button>`;
  }

  function recommendLists(month) {
    const all = DATA.items;
    const buy = all.filter(it => inSeason(it, month) && getPrice(it.id)?.badge === "cheap");
    const skipDear = all.filter(it => getPrice(it.id)?.badge === "dear");
    const skipOff = all.filter(it => !inSeason(it, month) && (getPrice(it.id)?.badge === "dear" || ["mango", "lychee", "watermelon", "luffa", "bitter-melon", "water-spinach", "longan"].includes(it.id)));
    const skipMap = new Map();
    [...skipDear, ...skipOff].forEach(it => skipMap.set(it.id, it));
    const skip = [...skipMap.values()].slice(0, 8);

    const buyHtml = buy.length ? buy.map(it => {
      const p = getPrice(it.id);
      return `<button type="button" class="mini-card" data-open="${it.id}">
        ${seasonBadge(it, month)} ${priceBadge(p)}
        <div class="nm">${escapeHtml(it.name)}</div>
        <div class="why">${p ? `${p.latest.price} 元／公斤，低於近${p.avg.days}日均價 ${p.avg.price}` : ""}</div>
      </button>`;
    }).join("") : `<p class="sub">目前沒有同時「當季」又比近期均價明顯便宜的品項。可以改看下方清單，或到「當季」分頁逛逛。</p>`;

    const skipHtml = skip.length ? skip.map(it => {
      const p = getPrice(it.id);
      const off = !inSeason(it, month);
      const why = [
        off ? "非產季，可能較貴或來自進口" : "",
        p?.badge === "dear" ? `批發價 ${p.latest.price} 元／公斤，高於近${p.avg.days}日均價 ${p.avg.price}` : ""
      ].filter(Boolean).join("。");
      return `<button type="button" class="mini-card avoid" data-open="${it.id}">
        ${seasonBadge(it, month)} ${priceBadge(p)}
        <div class="nm">${escapeHtml(it.name)}</div>
        <div class="why">${escapeHtml(why)}</div>
      </button>`;
    }).join("") : `<p class="sub">目前沒有特別標示要先別買的品項。</p>`;

    return { buyHtml, skipHtml, buyN: buy.length, skipN: skip.length };
  }

  function renderMarket() {
    const t = today();
    const month = t.m;
    const q = state.q.trim();
    const rec = recommendLists(month);
    let list = DATA.items;
    if (state.cat !== "全部") list = list.filter(it => it.cat === state.cat);
    if (q) {
      const nq = q.toLowerCase();
      list = list.filter(it => it.name.includes(q) || (it.aliases || []).some(a => a.includes(q)) || it.name.toLowerCase().includes(nq));
    }
    const cats = ["全部", "蔬", "果", "海"];
    return `<section class="screen is-on" aria-label="逛菜市場">
      <div class="screen-body">
        <p class="kicker">當季不踩雷</p>
        <h2 class="page-title">逛菜市場先看這裡</h2>
        <p class="sub">${t.m}月${t.d}日 · 先看產季、批發行情和挑法</p>
        <div class="demo-banner">示範資料。價格為批發市場行情，不是零售標價。便宜／正常／偏貴只在有真實近期均價時顯示。</div>
        <input class="search" type="search" enterkeyhint="search" placeholder="搜尋菜名，例如 高麗菜、釋迦" value="${escapeHtml(state.q)}" data-search>
        <div class="section-label">今日推薦買 <span class="hint">${rec.buyN ? rec.buyN + " 項，當季且批發價偏低" : "依真實行情篩選"}</span></div>
        <div class="list-h">${rec.buyHtml}</div>
        <div class="section-label">今日先別買 <span class="hint">偏貴或非產季</span></div>
        <div class="list-h">${rec.skipHtml}</div>
        <div class="section-label">瀏覽品項 <span class="hint">點進去看挑法、保存和料理</span></div>
        <div class="filter-cats">
          ${cats.map(c => `<button type="button" data-cat="${c}" class="${state.cat === c ? "on" : ""}">${c === "全部" ? "全部" : CAT_LABEL[c]}</button>`).join("")}
        </div>
        ${list.length ? list.map(it => itemCard(it, month)).join("") : `<p class="empty">找不到「${escapeHtml(q)}」。試試其他名稱。</p>`}
        <p class="price-note">${escapeHtml(priceSourceLine())}</p>
      </div>
    </section>`;
  }

  function renderSeason() {
    const month = state.month || today().m;
    const groups = [
      { cat: "蔬", title: "蔬菜" },
      { cat: "果", title: "水果" },
      { cat: "海", title: "海鮮" }
    ];
    const chips = Array.from({ length: 12 }, (_, i) => i + 1);
    return `<section class="screen is-on" aria-label="本月當季">
      <div class="screen-body">
        <p class="kicker">示範資料</p>
        <h2 class="page-title">${month}月當季</h2>
        <p class="sub">依台灣常見產季整理，實際會因氣候與產地略有差異。</p>
        <div class="month-bar">
          <button type="button" class="nav-m" data-month-step="-1" aria-label="上個月">‹</button>
          <div class="month-scroll">
            ${chips.map(m => `<button type="button" class="month-chip ${m === month ? "on" : ""}" data-month="${m}">${m}月</button>`).join("")}
          </div>
          <button type="button" class="nav-m" data-month-step="1" aria-label="下個月">›</button>
        </div>
        ${groups.map(g => {
          const items = DATA.items.filter(it => it.cat === g.cat && inSeason(it, month));
          if (!items.length) return `<h3 class="cat-h">${g.title}</h3><p class="sub">這個月沒有列出特別當令的${g.title}。</p>`;
          return `<h3 class="cat-h">${g.title}</h3>${items.map(it => `
            <button type="button" class="item-row" data-open="${it.id}">
              <span class="emoji ${emojiClass(it.cat)}" aria-hidden="true">${it.emoji}</span>
              <span class="item-main">
                <span class="item-name">${escapeHtml(it.name)}</span>
                <span class="item-meta">${escapeHtml(it.pick)}</span>
              </span>
              <span class="item-side">${priceBadge(getPrice(it.id))}</span>
            </button>`).join("")}`;
        }).join("")}
        <p class="price-note">${escapeHtml(priceSourceLine())}</p>
      </div>
    </section>`;
  }

  function renderSolar() {
    const t = today();
    const { cur, next } = currentSolar(t.date);
    return `<section class="screen is-on" aria-label="節氣">
      <div class="screen-body">
        <p class="kicker">二十四節氣 · 示範資料</p>
        <h2 class="page-title">現在是${cur.name}</h2>
        <div class="solar-now">
          <div class="when">${fmtDateLong(cur.date)}前後（日期為大約，可能相差一日）</div>
          <h3>${cur.name}</h3>
          <p>${escapeHtml(cur.tip)}</p>
          <div class="food-tags" style="margin-top:10px">${cur.foods.map(f => `<span>${escapeHtml(f)}</span>`).join("")}</div>
          <p style="margin-top:10px;font-size:13px">下一節氣是 ${next.name}（約 ${fmtDate(next.date)}）</p>
        </div>
        ${DATA.solar.map(term => {
          const isCur = term.id === cur.id;
          const isNext = term.id === next.id;
          return `<button type="button" class="term ${isCur ? "is-cur" : ""} ${isNext ? "is-next" : ""}" data-term="${term.id}">
            <span class="dot"></span>
            <span class="item-main">
              <span class="nm">${escapeHtml(term.name)} ${isCur ? "· 現在" : isNext ? "· 下一個" : ""}</span>
              <span class="dt">${fmtDate(term.date)}前後</span>
              <span class="food-tags">${term.foods.map(f => `<span>${escapeHtml(f)}</span>`).join("")}</span>
            </span>
          </button>`;
        }).join("")}
        <p class="price-note">節氣習俗與當令食物為示範整理，不是醫療或進補建議。</p>
      </div>
    </section>`;
  }

  function renderForMe() {
    const month = today().m;
    const hs = state.health;
    const healthOn = (it, dish) => {
      const tags = (dish || it).health || [];
      if (!hs.length) return true;
      return hs.every(h => tags.includes(h));
    };
    const ings = DATA.items.filter(it => inSeason(it, month) && healthOn(it));
    const dishes = DATA.dishes.filter(d => d.months.includes(month) && healthOn(null, d));
    const fallbackDishes = dishes.length ? dishes : DATA.dishes.filter(d => healthOn(null, d)).slice(0, 4);
    return `<section class="screen is-on" aria-label="適合我">
      <div class="screen-body">
        <p class="kicker">個人化建議 · 示範資料</p>
        <h2 class="page-title">適合我的當季吃法</h2>
        <p class="sub">依一般飲食原則整理，偏高纖、高蛋白、少油。</p>
        <div class="filters">
          <button type="button" class="filter ${hs.includes("chol") ? "on" : ""}" data-health="chol">控制膽固醇</button>
          <button type="button" class="filter ${hs.includes("cut") ? "on" : ""}" data-health="cut">減脂增肌</button>
        </div>
        <p class="disclaimer">這不是醫療建議，也不能取代醫師或營養師的指示。若正在用藥、有慢性病或特殊飲食限制，請先詢問專業人員。</p>
        <div class="section-label">${month}月當季食材</div>
        ${ings.length ? ings.map(it => itemCard(it, month)).join("") : `<p class="sub">這個篩選在本月沒有對應的食材，可先取消篩選或改看下方菜色。</p>`}
        <div class="section-label">簡單家常菜</div>
        ${fallbackDishes.map(d => `
          <div class="card dish-card" style="margin-bottom:10px">
            <h3>${escapeHtml(d.name)}</h3>
            <p>${escapeHtml(d.why)}</p>
            <p class="ings">材料：${d.ingredients.map(i => escapeHtml(i.name) + (i.qty ? ` ${i.qty}` : "")).join("、")}</p>
            <p class="ings">${escapeHtml(d.steps)}</p>
            <button type="button" class="btn" data-add-dish="${d.id}">加入買菜清單</button>
          </div>`).join("")}
      </div>
    </section>`;
  }

  function renderList() {
    const items = state.list.items;
    const left = items.filter(x => !x.checked).length;
    return `<section class="screen is-on" aria-label="買菜清單">
      <div class="screen-body">
        <p class="kicker">只存在這台裝置</p>
        <h2 class="page-title">買菜清單</h2>
        <p class="sub">${items.length ? `共 ${items.length} 項，還有 ${left} 項沒勾。` : "把菜色或單品加進來，去市場時就不用再想。"}</p>
        ${items.length ? items.map((it, i) => `
          <button type="button" class="check ${it.checked ? "on" : ""}" data-toggle="${i}">
            <span class="box" aria-hidden="true"></span>
            <span>
              <span class="lab">${escapeHtml(it.name)}${it.qty ? ` · ${escapeHtml(it.qty)}` : ""}</span>
              ${it.from ? `<div class="from">來自「${escapeHtml(it.from)}」</div>` : ""}
            </span>
          </button>`).join("") : `<p class="empty">清單還是空的。<br>可到「適合我」把家常菜加進來，或在品項頁按加入清單。</p>`}
        ${items.length ? `<div class="btn-row">
          <button type="button" class="btn ghost" data-clear="checked">清除已勾選</button>
          <button type="button" class="btn ghost" data-clear="all">全部清空</button>
        </div>` : ""}
      </div>
    </section>`;
  }

  function renderWidget() {
    const t = today();
    const { cur, next } = currentSolar(t.date);
    const monthItems = DATA.items.filter(it => inSeason(it, t.m)).slice(0, 6);
    const rec = DATA.items.filter(it => inSeason(it, t.m) && getPrice(it.id)?.badge === "cheap").slice(0, 3);
    return `<section class="screen screen-widget is-on" aria-label="桌面小工具示意">
      <div class="wallpaper" aria-hidden="true"></div>
      <div class="widget-body">
        <div class="big-time" data-clock="hm">14:00</div>
        <div class="date-line" data-clock="date">${t.m}月${t.d}日 星期${WEEK[t.dow]}</div>
        <div class="demo-banner home-banner" style="margin-bottom:12px">桌面小工具示意，正式 App 可加到桌面</div>
        <button type="button" class="widget" data-tab-jump="market">
          <div class="w-top">
            <span class="w-name">當季不踩雷</span>
            <span class="w-term">${escapeHtml(cur.name)} · 下一個 ${escapeHtml(next.name)}</span>
          </div>
          <h3>本月當季</h3>
          <div class="w-items">${monthItems.map(it => `<span>${escapeHtml(it.name)}</span>`).join("")}</div>
          ${rec.length ? `<p class="sub" style="margin-top:10px">今日行情較便宜：${rec.map(it => it.name).join("、")}</p>` : ""}
        </button>
        <p class="widget-hint">點小工具會打開買菜頁。這頁只是 ColorOS 桌面的示意，不會真的安裝到手機桌面。</p>
      </div>
    </section>`;
  }

  function renderDetail(id) {
    const item = DATA.items.find(it => it.id === id);
    if (!item) return renderMarket();
    const month = today().m;
    const p = getPrice(item.id);
    const off = !inSeason(item, month);
    const importHint = p?.latest?.crop && /進口|日本/.test(p.latest.crop)
      ? `<p class="cmp">此筆批發品項名稱為「${escapeHtml(p.latest.crop)}」，可能是進口貨，僅供參考。</p>`
      : "";
    const frozenHint = p?.latest?.crop && /凍/.test(p.latest.crop)
      ? `<p class="cmp">此筆為冷凍批發品項「${escapeHtml(p.latest.crop)}」。</p>`
      : "";
    let priceHtml;
    if (p && p.latest) {
      const cmp = p.avg
        ? `近 ${p.avg.days} 個交易日均價 ${p.avg.price} 元／公斤（${fmtDate(p.avg.from)}－${fmtDate(p.avg.to)}，數量加權）。`
        : "";
      priceHtml = `<div class="price-box">
        <div>${priceBadge(p) || (p.badge ? "" : badgeEl("demo", "僅供參考，樣本不足，不標便宜或偏貴"))}</div>
        <div class="big">${p.latest.price} <span class="unit">元／公斤</span></div>
        <div class="cmp">${escapeHtml(p.latest.market)} · ${fmtDate(p.latest.date)} · ${escapeHtml(p.latest.crop)}</div>
        <div class="cmp">${escapeHtml(cmp)}</div>
        ${importHint}${frozenHint}
        <p class="price-note">批發價，零售通常較高。這裡不另推估零售倍數，以免把估計當成事實。</p>
      </div>`;
    } else {
      priceHtml = `<div class="price-box">
        <div>${badgeEl("demo", "暫無批發價")}</div>
        <div class="cmp">農業部開放資料在這段期間沒有對應到可靠的批發紀錄，因此不顯示價格，也不標示便宜或偏貴。</div>
        <p class="price-note">批發價，零售通常較高。</p>
      </div>`;
    }
    return `<section class="screen is-on" aria-label="${escapeHtml(item.name)}">
      <div class="screen-body">
        <div class="back-row"><button type="button" data-back>‹ 返回</button></div>
        <div class="detail-hero">
          <span class="emoji ${emojiClass(item.cat)}">${item.emoji}</span>
          <div>
            <h2>${escapeHtml(item.name)}</h2>
            <div class="pills">
              ${badgeEl("cat", CAT_LABEL[item.cat])}
              ${seasonBadge(item, month)}
              ${priceBadge(p)}
            </div>
          </div>
        </div>
        ${off ? `<div class="tip-box warn">現在不是產季（示範資料）。非產季可能較貴，或來自進口與冷藏存貨，買之前先看新鮮度和產地。</div>` : ""}
        <h3 class="block-title">近期批發價</h3>
        ${priceHtml}
        <h3 class="block-title">怎麼挑新鮮</h3>
        <div class="tip-box">${escapeHtml(item.pick)}</div>
        <h3 class="block-title">避雷重點</h3>
        <div class="tip-box">${escapeHtml(item.avoid)}</div>
        <h3 class="block-title">保存方法 · 示範資料</h3>
        <div class="tip-box"><strong>${escapeHtml(item.store.way)}</strong> · ${escapeHtml(item.store.days)}<br>${escapeHtml(item.store.tip)}</div>
        <h3 class="block-title">烹調方法 · 示範資料</h3>
        <ul class="cook-list">${item.cook.map(c => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
        <div class="btn-row">
          <button type="button" class="btn" data-add-item="${item.id}">加入買菜清單</button>
        </div>
        <p class="price-note">${escapeHtml(priceSourceLine())}</p>
      </div>
    </section>`;
  }

  /* ---------- events ---------- */
  document.addEventListener("click", ev => {
    const tabBtn = ev.target.closest("[data-tab]");
    if (tabBtn) {
      state.tab = tabBtn.getAttribute("data-tab");
      state.detailId = null;
      render();
      return;
    }
    const jump = ev.target.closest("[data-tab-jump]");
    if (jump) {
      state.tab = jump.getAttribute("data-tab-jump");
      state.detailId = null;
      render();
      return;
    }
    const open = ev.target.closest("[data-open]");
    if (open) {
      state.detailFrom = state.tab;
      state.detailId = open.getAttribute("data-open");
      render();
      return;
    }
    if (ev.target.closest("[data-back]")) {
      state.detailId = null;
      render();
      return;
    }
    const cat = ev.target.closest("[data-cat]");
    if (cat) {
      state.cat = cat.getAttribute("data-cat");
      render();
      return;
    }
    const month = ev.target.closest("[data-month]");
    if (month) {
      state.month = Number(month.getAttribute("data-month"));
      render();
      return;
    }
    const step = ev.target.closest("[data-month-step]");
    if (step) {
      const cur = state.month || today().m;
      let n = cur + Number(step.getAttribute("data-month-step"));
      if (n < 1) n = 12;
      if (n > 12) n = 1;
      state.month = n;
      render();
      return;
    }
    const hf = ev.target.closest("[data-health]");
    if (hf) {
      const v = hf.getAttribute("data-health");
      state.health = state.health.includes(v) ? state.health.filter(x => x !== v) : [...state.health, v];
      render();
      return;
    }
    const addDish = ev.target.closest("[data-add-dish]");
    if (addDish) {
      const dish = DATA.dishes.find(d => d.id === addDish.getAttribute("data-add-dish"));
      if (dish) {
        const n = addIngredients(dish.ingredients, dish.name);
        toast(n ? `已把「${dish.name}」的材料加入清單` : "這些材料已經在清單裡了");
      }
      return;
    }
    const addItem = ev.target.closest("[data-add-item]");
    if (addItem) {
      const item = DATA.items.find(it => it.id === addItem.getAttribute("data-add-item"));
      if (item) {
        const n = addIngredients([{ itemId: item.id, name: item.name, qty: "" }], "");
        toast(n ? `已加入「${item.name}」` : "清單裡已經有了");
      }
      return;
    }
    const tog = ev.target.closest("[data-toggle]");
    if (tog) {
      const i = Number(tog.getAttribute("data-toggle"));
      if (state.list.items[i]) {
        state.list.items[i].checked = !state.list.items[i].checked;
        saveList();
        render();
      }
      return;
    }
    const clear = ev.target.closest("[data-clear]");
    if (clear) {
      const mode = clear.getAttribute("data-clear");
      if (mode === "all") state.list.items = [];
      else state.list.items = state.list.items.filter(x => !x.checked);
      saveList();
      render();
    }
  });

  document.addEventListener("input", ev => {
    if (ev.target.matches("[data-search]")) {
      state.q = ev.target.value;
      const body = ev.target.closest(".screen-body");
      const filtered = renderMarket();
      // keep cursor: only refresh lists below search by re-render, restore focus/value/caret
      const start = ev.target.selectionStart;
      screens.innerHTML = filtered;
      const input = screens.querySelector("[data-search]");
      if (input) {
        input.focus();
        input.setSelectionRange(start, start);
      }
    }
  });

  /* ---------- live prices ---------- */
  function rocToIso(s) {
    if (!s) return null;
    s = String(s);
    if (/^\d{7}$/.test(s)) {
      const y = +s.slice(0, 3), m = +s.slice(3, 5), d = +s.slice(5, 7);
      return iso(y + 1911, m, d);
    }
    const m = s.match(/^(\d{2,3})\.(\d{1,2})\.(\d{1,2})$/);
    if (m) return iso(+m[1] + 1911, +m[2], +m[3]);
    return null;
  }

  function cropMatches(rule, name) {
    if (!name || !rule) return false;
    if ((rule.exclude || []).some(x => x && name.includes(x))) return false;
    if ((rule.names || []).includes(name)) return true;
    return (rule.prefixes || []).some(p => name.startsWith(p));
  }

  function normLive(rows, src) {
    const out = [];
    for (const x of rows || []) {
      const name = src === "farm" ? x["作物名稱"] : x["魚貨名稱"];
      const market = x["市場名稱"];
      const price = Number(x["平均價"]);
      const qty = Number(x["交易量"]);
      const date = rocToIso(x["交易日期"]);
      if (!date || !(price > 0) || !(qty > 0) || !name || name === "休市") continue;
      out.push({ name, market, price, qty, date, src });
    }
    return out;
  }

  function summarize(item, recs) {
    if (!recs.length) return null;
    const daily = {};
    recs.forEach(r => { daily[r.date] = (daily[r.date] || 0) + r.qty; });
    const dates = Object.keys(daily).sort();
    const vals = dates.map(d => daily[d]).sort((a, b) => a - b);
    const med = vals[Math.floor(vals.length / 2)];
    const floor = Math.max(30, 0.2 * med);
    let latestD = dates[dates.length - 1];
    for (let i = dates.length - 1; i >= 0; i--) {
      if (daily[dates[i]] >= floor) { latestD = dates[i]; break; }
    }
    const day = recs.filter(r => r.date === latestD);
    const top = day.reduce((a, b) => a.qty >= b.qty ? a : b);
    const tq = recs.reduce((s, r) => s + r.qty, 0);
    const avg = recs.reduce((s, r) => s + r.price * r.qty, 0) / tq;
    const ratio = avg ? top.price / avg : null;
    let badge = null;
    if (dates.length >= 3 && ratio != null) {
      if (ratio <= 0.85) badge = "cheap";
      else if (ratio >= 1.15) badge = "dear";
      else badge = "fair";
    }
    return {
      latest: { price: Math.round(top.price * 10) / 10, unit: "元/公斤", market: top.market, date: top.date, crop: top.name, volume: Math.round(top.qty * 10) / 10 },
      avg: { price: Math.round(avg * 10) / 10, days: dates.length, from: dates[0], to: dates[dates.length - 1] },
      badge, ratio: ratio == null ? null : Math.round(ratio * 1000) / 1000,
      src: item.match.src
    };
  }

  function applySnapshot() {
    const snap = window.PRICE_SNAP || { items: {} };
    state.prices = { ...(snap.items || {}) };
    state.priceMode = "snapshot";
  }

  async function tryLive() {
    const snap = window.PRICE_SNAP || {};
    if (!snap.liveFarm) return;
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 12000);
    try {
      const [fr, ar] = await Promise.all([
        fetch(snap.liveFarm, { signal: ctrl.signal }),
        fetch(snap.liveAqua, { signal: ctrl.signal })
      ]);
      if (!fr.ok || !ar.ok) throw new Error("http");
      const [farm, aqua] = await Promise.all([fr.json(), ar.json()]);
      const farmN = normLive(farm, "farm");
      const aquaN = normLive(aqua, "aqua");
      if (!farmN.length && !aquaN.length) throw new Error("empty");
      let updated = 0;
      for (const item of DATA.items) {
        const src = item.match && item.match.src;
        const liveRecs = (src === "farm" ? farmN : src === "aqua" ? aquaN : []).filter(r => cropMatches(item.match, r.name));
        if (!liveRecs.length) continue;
        const snapP = (snap.items || {})[item.id];
        // Use live for latest if it has a date; keep snapshot window for average if live window is shorter
        const liveSum = summarize(item, liveRecs);
        if (!liveSum) continue;
        if (snapP && snapP.avg && liveSum.avg.days < 7 && snapP.avg.days >= liveSum.avg.days) {
          const ratio = snapP.avg.price ? liveSum.latest.price / snapP.avg.price : null;
          let badge = null;
          if (snapP.avg.days >= 3 && ratio != null) {
            if (ratio <= 0.85) badge = "cheap";
            else if (ratio >= 1.15) badge = "dear";
            else badge = "fair";
          }
          state.prices[item.id] = {
            latest: liveSum.latest,
            avg: snapP.avg,
            badge, ratio,
            src: liveSum.src
          };
        } else {
          state.prices[item.id] = liveSum;
        }
        updated++;
      }
      if (updated) {
        state.priceMode = "live";
        if (!state.detailId && (state.tab === "market" || state.tab === "season" || state.tab === "widget")) {
          render();
        }
      }
    } catch (_) {
      // keep snapshot
    } finally {
      clearTimeout(t);
    }
  }

  /* init */
  state.month = today().m;
  applySnapshot();
  tabbar.innerHTML = "";
  render();
  tickClock();
  setInterval(tickClock, 30000);
  tryLive();
})();

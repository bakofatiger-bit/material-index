const icons = {
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
  bookmark: '<path d="M6 4h12v16l-6-4-6 4V4Z"/>',
  link: '<path d="M10 13.5a3.5 3.5 0 0 0 5 .5l4-4a3.5 3.5 0 0 0-5-5l-2 2M14 10.5a3.5 3.5 0 0 0-5-.5l-4 4a3.5 3.5 0 0 0 5 5l2-2"/>',
  database: '<ellipse cx="12" cy="5" rx="7.5" ry="3"/><path d="M4.5 5v14c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V5M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
  external: '<path d="M13 4h7v7M20 4l-9 9M10 5H5v14h14v-5"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  list: '<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
  sort: '<path d="M7 20V4M4 7l3-3 3 3m7 13V4m-3 13 3 3 3-3"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>'
};
function addIcons(root) {
  root.querySelectorAll("[data-icon]").forEach(element => {
    element.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[element.dataset.icon] + '</svg>';
  });
}
const get = id => document.getElementById(id);
const allMaterials = [...greenMaterials, ...tainanMaterials, ...materials.map(item => ({
  ...item, kind: "model", source: sourceUrl, sourceLabel: "EnergyPlus v25.2.0"
}))];
const budgetArchive = "https://publicworks.tainan.gov.tw/News.aspx?n=47148&sms=27389";
const kindLabels = { green: "綠建材標章", budget: "臺南營建預算", model: "EnergyPlus 物性" };
const state = { category: "all", savedOnly: false, visible: [], favorites: new Set() };
const storageKey = "material-index-favorites";
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) state.favorites = new Set(saved);
} catch {
  // 收藏仍可在目前開啟的頁面使用。
}
const properties = [
  ["density", "密度", "kg/m³"],
  ["conductivity", "導熱係數", "W/(m·K)"],
  ["heat", "比熱", "J/(kg·K)"],
  ["thickness", "模型厚度", "mm"]
];
const format = new Intl.NumberFormat("zh-TW", { maximumFractionDigits: 4 });

function renderMetrics(container, material, detailed = false) {
  let fields;
  if (material.kind === "green") {
    fields = [
      [material.scheduled ? "預定啟用" : "標章啟用", material.date],
      ["標章截止", material.expires]
    ];
  } else if (material.kind === "budget") {
    fields = [
      ["預算單價", format.format(material.price), "NT$/" + material.unit],
      ["報表日期", material.date]
    ];
    if (detailed && material.specification) fields.push(["規格", material.specification]);
  } else {
    fields = properties.slice(0, detailed ? properties.length : 2).map(([key, label, unit]) => [
      label, format.format(material[key] * (key === "thickness" ? 1000 : 1)), unit
    ]);
  }
  fields.forEach(([label, amount, unit]) => {
    const group = document.createElement("div");
    const term = document.createElement("dt");
    const value = document.createElement("dd");
    term.textContent = label;
    value.textContent = amount;
    if (unit) {
      const units = document.createElement("small");
      units.textContent = unit;
      value.append(" ", units);
    }
    group.append(term, value);
    container.append(group);
  });
}

function updateBookmark(button, material) {
  const active = state.favorites.has(material.id);
  button.setAttribute("aria-pressed", String(active));
  button.setAttribute("aria-label", (active ? "取消收藏 " : "收藏 ") + material.name);
}

function createCard(material) {
  const fragment = get("card-template").content.cloneNode(true);
  const photo = fragment.querySelector("img");
  if (material.kind === "model") {
    photo.src = "textures/" + (material.texture || material.category) + ".jpg";
  } else {
    photo.parentElement.classList.add("no-texture");
    photo.remove();
  }
  fragment.querySelector(".badge").textContent = categories[material.category];
  fragment.querySelector(".material-code").textContent = material.id + " · " + kindLabels[material.kind];
  fragment.querySelector("h3").textContent = material.name;
  fragment.querySelector(".material-english").textContent = material.company || material.english || material.scope;
  renderMetrics(fragment.querySelector(".metrics"), material);
  const details = fragment.querySelector(".details");
  details.setAttribute("aria-label", "查看材料 " + material.name);
  details.addEventListener("click", () => openMaterial(material));
  const save = fragment.querySelector(".save");
  updateBookmark(save, material);
  save.addEventListener("click", () => {
    if (state.favorites.has(material.id)) state.favorites.delete(material.id);
    else state.favorites.add(material.id);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...state.favorites]));
    } catch {
      // 瀏覽器可能限制本機儲存。
    }
    if (state.savedOnly) {
      render();
      (get("cards").querySelector(".save") || get("reset")).focus();
    } else {
      updateBookmark(save, material);
    }
  });
  addIcons(fragment);
  return fragment;
}

function render() {
  const query = get("search").value.normalize("NFKC").toLowerCase().trim();
  const terms = query.split(/\s+/).filter(Boolean);
  const sort = get("sort").value;
  const dataset = get("dataset").value;
  state.visible = allMaterials.filter(item => {
    const searchable = [item.name, item.english, item.id, item.sourceName, item.company, item.specification,
      categories[item.category], kindLabels[item.kind]].join(" ").normalize("NFKC").toLowerCase();
    return (!state.savedOnly || state.favorites.has(item.id))
      && (dataset === "all" || item.kind === dataset)
      && (state.category === "all" || item.category === state.category)
      && terms.every(term => searchable.includes(term));
  });
  if (sort === "name") state.visible.sort((a, b) => a.name.localeCompare(b.name, "zh-TW"));
  if (sort === "date") state.visible.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  if (sort === "density" || sort === "conductivity") {
    state.visible.sort((a, b) => (a[sort] ?? Number.MAX_VALUE) - (b[sort] ?? Number.MAX_VALUE));
  }
  get("cards").replaceChildren(...state.visible.map(createCard));
  get("results").textContent = "顯示 " + state.visible.length + " 筆材料";
  get("export").disabled = state.visible.length === 0;
  get("empty").hidden = state.visible.length !== 0;
  const emptyCollection = state.savedOnly && state.favorites.size === 0;
  get("empty-title").textContent = emptyCollection ? "尚未收藏材料" : "找不到符合條件的材料";
  get("reset").textContent = emptyCollection ? "探索材料" : "清除搜尋與篩選";
  get("filters").querySelectorAll("button").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.category === state.category));
  });
}

function showCollection(savedOnly) {
  state.savedOnly = savedOnly;
  state.category = "all";
  get("search").value = "";
  get("dataset").value = "all";
  get("crumb").textContent = savedOnly ? "我的收藏" : "材料總覽";
  get("catalog-title").textContent = savedOnly ? "我的收藏" : "探索材料";
  get("total").textContent = savedOnly ? "儲存在此瀏覽器的材料" :
    "收錄 " + allMaterials.length + " 筆，含 " + (greenMaterials.length + tainanMaterials.length) + " 筆台灣公開資料";
  [get("browse"), get("favorites")].forEach(button => {
    const active = (button.id === "favorites") === savedOnly;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  render();
}

function selectView(list) {
  get("cards").classList.toggle("is-list", list);
  get("grid").setAttribute("aria-pressed", String(!list));
  get("list").setAttribute("aria-pressed", String(list));
}

function openDialog(title) {
  const heading = document.createElement("h2");
  heading.id = "dialog-title";
  heading.textContent = title;
  get("dialog-body").replaceChildren(heading);
  get("dialog").showModal();
  return get("dialog-body");
}

function appendParagraph(container, message) {
  const paragraph = document.createElement("p");
  paragraph.textContent = message;
  container.append(paragraph);
}

function appendSource(container, href, title) {
  const paragraph = document.createElement("p");
  const link = document.createElement("a");
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = title + " ↗";
  paragraph.append(link);
  container.append(paragraph);
}

function openMaterial(material) {
  const body = openDialog(material.name);
  appendParagraph(body, categories[material.category] + " · " + (material.company || material.english || material.scope));
  const data = document.createElement("dl");
  data.className = "metrics";
  renderMetrics(data, material, true);
  body.append(data);
  appendParagraph(body, "原始項目 " + (material.sourceName || material.id));
  if (material.kind === "model") {
    appendParagraph(body, "數值供建築熱傳模擬參考。實際產品請查閱製造商規格。");
  } else if (material.kind === "green") {
    appendParagraph(body, "查核日 " + taiwanAsOf + "。請以原始系統的核定範圍及最新狀態為準。可用標章編號查詢。");
  } else {
    appendParagraph(body, "臺南市公共工程預算編列參考。工程工項單價依報表計價範圍，實際價格依個案調整。");
  }
  appendSource(body, material.source, material.sourceLabel);
}

function exportResults() {
  const rows = [
    ["索引代碼", "中文名稱", "英文名稱", "類別", "密度 (kg/m³)", "導熱係數 (W/(m·K))", "比熱 (J/(kg·K))", "模型厚度 (m)", "原始資料識別", "來源",
      "資料類型", "機構或公司", "報表日期或標章啟用日", "標章截止日", "查核日時程狀態", "預算單價 (NT$)", "計價單位", "計價範圍", "規格", "來源名稱"],
    ...state.visible.map(item => [
      item.id, item.name, item.english, categories[item.category],
      item.density, item.conductivity, item.heat, item.thickness, item.sourceName || item.id, item.source,
      kindLabels[item.kind], item.company || (item.kind === "budget" ? "臺南市政府工務局" : ""),
      item.date, item.expires, item.kind === "green" ? (item.scheduled ? "預定啟用" : "已到啟用日期") : "",
      item.price, item.unit, item.scope, item.specification, item.sourceLabel
    ])
  ];
  const csv = rows.map(row => row.map(value => '"' + String(value ?? "").replaceAll('"', '""') + '"').join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.download = "建材索引.csv";
  link.href = url;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

Object.entries({ all: "全部材料", ...categories }).forEach(([key, name]) => {
  const button = document.createElement("button");
  button.textContent = name;
  button.dataset.category = key;
  button.addEventListener("click", () => {
    state.category = key;
    render();
  });
  get("filters").append(button);
});
get("browse").addEventListener("click", () => showCollection(false));
get("favorites").addEventListener("click", () => showCollection(true));
function openSources() {
  const body = openDialog("資料來源");
  appendParagraph(body, "台灣資料查核日 " + taiwanAsOf + "。匯入採購指南公開的標章與產品資訊，以及臺南市 12 月營建預算參考。");
  appendSource(body, greenGuide, "台灣建築中心｜綠建材採購指南");
  appendSource(body, tainanPdf, "臺南市政府工務局｜2026 年 12 月大宗資材參考價格");
  appendSource(body, budgetArchive, "臺南市政府工務局｜歷月參考價格");
  appendParagraph(body, "EnergyPlus v25.2.0 收錄 ASHRAE 2005 Handbook of Fundamentals 的建材熱性質資料。站內整理中文名稱與材料分類，保留原始 SI 數值。");
  appendSource(body, sourceUrl, "EnergyPlus v25.2.0｜GitHub 原始資料");
}
get("sources").addEventListener("click", openSources);
get("top-source").addEventListener("click", openSources);
get("close-dialog").addEventListener("click", () => get("dialog").close());
get("search").addEventListener("input", render);
get("sort").addEventListener("change", render);
get("dataset").addEventListener("change", () => {
  state.category = "all";
  render();
});
get("grid").addEventListener("click", () => selectView(false));
get("list").addEventListener("click", () => selectView(true));
get("export").addEventListener("click", exportResults);
get("reset").addEventListener("click", () => showCollection(state.savedOnly && state.favorites.size > 0));
addIcons(document);
showCollection(false);

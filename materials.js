const sourceUrl = "https://github.com/NatLabRockies/EnergyPlus/blob/v25.2.0/datasets/ASHRAE_2005_HOF_Materials.idf";
const categories = {
  concrete: "混凝土", wood: "木材", brick: "磚材", gypsum: "板材與面材",
  metal: "金屬", insulation: "隔熱與隔音", stone: "石材", roofing: "屋面材料",
  paving: "鋪面", cement: "水泥", aggregate: "砂石粒料", waterproof: "防水材",
  flooring: "地坪與地板", coatings: "塗料", tile: "陶瓷面磚", adhesive: "接著與填縫", glass: "玻璃"
};

// 原始物性值與厚度皆沿用 EnergyPlus 的 SI 單位。
const materials = [
  { id: "M14a", name: "重質混凝土", english: "Heavyweight concrete", category: "concrete", thickness: 0.1016, conductivity: 1.95, density: 2240, heat: 900 },
  { id: "G02", name: "合板", english: "Plywood", category: "wood", thickness: 0.0159, conductivity: 0.12, density: 544, heat: 1210 },
  { id: "M01", name: "磚", english: "Brick", category: "brick", thickness: 0.1016, conductivity: 0.89, density: 1920, heat: 790 },
  { id: "G01", name: "石膏板", english: "Gypsum board", category: "gypsum", thickness: 0.0159, conductivity: 0.16, density: 800, heat: 1090 },
  { id: "F08", name: "金屬面層", english: "Metal surface", category: "metal", thickness: 0.0008, conductivity: 45.28, density: 7824, heat: 500 },
  { id: "I04", name: "毯狀隔熱材", english: "Batt insulation", category: "insulation", thickness: 0.0894, conductivity: 0.05, density: 19, heat: 960 },
  { id: "F12", name: "瀝青瓦", english: "Asphalt shingles", category: "roofing", thickness: 0.0032, conductivity: 0.04, density: 1120, heat: 1260 },
  { id: "F14", name: "板岩或屋瓦", english: "Slate or tile", category: "roofing", texture: "tile", thickness: 0.0127, conductivity: 1.59, density: 1920, heat: 1260 },
  { id: "F18", name: "磨石子", english: "Terrazzo", category: "gypsum", texture: "stone", thickness: 0.0254, conductivity: 1.8, density: 2560, heat: 790 },
  { id: "I02", name: "隔熱板", english: "Insulation board", category: "insulation", thickness: 0.0508, conductivity: 0.03, density: 43, heat: 1210 },
  { id: "G03", name: "纖維護面板", english: "Fiberboard sheathing", category: "wood", thickness: 0.0127, conductivity: 0.07, density: 400, heat: 1300 },
  { id: "M02", name: "輕質混凝土砌塊", english: "Lightweight concrete block", category: "concrete", thickness: 0.1524, conductivity: 0.49, density: 512, heat: 880 },
  { id: "M11", name: "輕質混凝土", english: "Lightweight concrete", category: "concrete", thickness: 0.1016, conductivity: 0.53, density: 1280, heat: 840 },
  { id: "F16", name: "吸音板", english: "Acoustic tile", category: "gypsum", texture: "tile", thickness: 0.0191, conductivity: 0.06, density: 368, heat: 590 },
  { id: "STONE-2880", sourceName: "Calcitic - dolomitic - limestone - marble - and granite - 2880 kg/m3 - 13mm", name: "天然石材（高密度組）", english: "Natural stone, high-density group", category: "stone", thickness: 0.013, conductivity: 4.3, density: 2880, heat: 790 }
];

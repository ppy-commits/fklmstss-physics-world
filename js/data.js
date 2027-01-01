// 1. 課題分類清單（每個課題都有中文 zh 和英文 en）
const TOPICS = [
  { id: "all", zh: "全部課題", en: "All Topics" },
  { id: "dse-analysis", zh: "1) DSE 題目分析", en: "1) DSE Analysis" },
  { id: "heat", zh: "2) 熱學與氣體", en: "2) Heat and Gases" },
  { id: "mechanics", zh: "3) 力與運動", en: "3) Force and Motion" },
  { id: "optics", zh: "4) 波動學：光學", en: "4) Wave Motion: Optics" },
  { id: "em", zh: "5) 電磁學", en: "5) Electricity & Magnetism" },
  { id: "radioactivity", zh: "6) 放射現象與核能", en: "6) Radioactivity & Nuclear Energy" },
  { id: "astronomy", zh: "7) 選修：天文學與航天科學", en: "7) Elective: Astronomy & Space" },
  { id: "energy", zh: "8) 選修：能量和能源的使用", en: "8) Elective: Energy & Use of Energy" },
  { id: "medical", zh: "9) 選修：醫學物理學", en: "9) Elective: Medical Physics" },
  // 預留 2 個位子給你隨時填寫：
 { id: "wave-motion", zh: "10) 波動學：波的性質與聲波", en: "10) Wave Motion: Properties & Sound" },
  // { id: "sba-skills", zh: "11) 實驗技巧與 SBA", en: "11) Experimental Skills & SBA" }
];

// 2. 模擬實驗清單（每個實驗都有中英文標題與簡介）
const SIMULATIONS = [
  {
    id: "projectile",
    titleZh: "拋體運動",
    titleEn: "Projectile Motion",
    category: "mechanics",
    descZh: "探索初速度與發射角度對射程、最大高度及飛行時間的影響。",
    descEn: "Explore how initial velocity and launch angle affect range, maximum height, and time of flight.",
    file: "sims/projectile.html"
  },
  {
    id: "refraction",
    titleZh: "光的折射與全內反射",
    titleEn: "Refraction & Total Internal Reflection",
    category: "optics",
    descZh: "調整入射角與折射率，即時觀察斯涅爾定律與臨界角現象。",
    descEn: "Adjust the angle of incidence and refractive index to observe Snell's Law and the critical angle.",
    file: "sims/refraction.html"
  },
  {
    id: "longitudinal-wave",
    titleZh: "縱波模擬",
    titleEn: "Longitudinal Wave Simulation",
    category: "wave-motion",
    descZh: "觀察縱波中粒子的振動方向、密部與疏部的變化。（來源：ppy-commits）",
    descEn: "Observe particle oscillation, compressions, and rarefactions in a longitudinal wave. (Source: ppy-commits)",
    file: "https://ppy-commits.github.io/hkdse-longitudinal-wave/"
  }
];

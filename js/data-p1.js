window.STYLES_P1 = [
  {
    id: "minimalism-and-swiss-style", no: 1, name: "Minimalism & Swiss Style", zh: "极简主义 / 瑞士风格",
    cat: "general", status: "active",
    desc: "大留白、严格网格与无衬线字体构成的高对比排版，只保留必要元素，以清晰与功能为先。",
    keywords: ["留白", "网格", "高对比", "无衬线", "功能性"],
    colors: ["#000000", "#FFFFFF", "#F5F1E8", "#808080"],
    era: "1950s Swiss", bestFor: "企业应用、仪表盘、文档站、SaaS", avoid: "创意作品集、娱乐与活泼品牌",
    vars: { "--bg": "#FFFFFF", "--bg2": "#F6F6F3", "--card": "#FFFFFF", "--fg": "#0A0A0A", "--muted": "#6B7280", "--border": "#E4E4DE", "--accent": "#0A0A0A", "--accent-fg": "#FFFFFF", "--accent2": "#2F6FED", "--radius": "2px", "--radius-lg": "4px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "none", "--shadow-lg": "0 10px 24px rgba(0,0,0,0.06)" },
    css: `.display{letter-spacing:-.035em}.icon{border-radius:4px}`
  },
  {
    id: "neumorphism", no: 2, name: "Neumorphism", zh: "新拟态 / 柔性 UI",
    cat: "general", status: "active",
    desc: "柔和双阴影营造的浮雕质感，同色系浅底上元素仿佛从表面凸起或凹陷，触感温柔圆润。",
    keywords: ["柔和", "浮雕", "双阴影", "同色系", "圆润"],
    colors: ["#E8E8E8", "#C8E0F4", "#F5E0E8", "#6C7EE1"],
    era: "2020s Modern", bestFor: "健康冥想、健身追踪、低频交互工具", avoid: "数据密集仪表盘、高对比要求场景",
    vars: { "--bg": "#E6E9F0", "--bg2": "#DEE3EC", "--card": "#E6E9F0", "--fg": "#3D4852", "--muted": "#7A8698", "--border": "#D4DAE4", "--accent": "#6C7EE1", "--accent-fg": "#FFFFFF", "--accent2": "#8FA3EE", "--radius": "14px", "--radius-lg": "20px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "-5px -5px 12px rgba(255,255,255,.9), 6px 6px 14px rgba(163,177,198,.55)", "--shadow-lg": "-8px -8px 18px rgba(255,255,255,.9), 10px 10px 22px rgba(163,177,198,.6)" },
    css: `.card{border:0;box-shadow:-6px -6px 14px rgba(255,255,255,.92),8px 8px 18px rgba(163,177,198,.55)}
.btn{background:#E6E9F0;color:#5B6BD6;box-shadow:-5px -5px 12px rgba(255,255,255,.9),6px 6px 14px rgba(163,177,198,.55)}
.btn.ghost{background:#E6E9F0;color:#3D4852;border:0;box-shadow:inset -3px -3px 8px rgba(255,255,255,.85),inset 4px 4px 9px rgba(163,177,198,.6)}
.btn:hover{transform:none;filter:none;box-shadow:inset -4px -4px 10px rgba(255,255,255,.85),inset 5px 5px 12px rgba(163,177,198,.65)}
.icon{background:#C8E0F4;box-shadow:inset -2px -2px 6px rgba(255,255,255,.9),inset 3px 3px 8px rgba(140,160,190,.55)}`
  },
  {
    id: "glassmorphism", no: 3, name: "Glassmorphism", zh: "玻璃拟态",
    cat: "general", status: "active",
    desc: "半透明磨砂玻璃卡片悬浮于鲜艳渐变背景之上，背景模糊与微光边框营造通透的层次深度。",
    keywords: ["磨砂玻璃", "半透明", "模糊背景", "层次感", "通透"],
    colors: ["#0080FF", "#8B00FF", "#FF1493", "#20B2AA"],
    era: "2020s Modern", bestFor: "现代 SaaS、金融面板、弹窗与导航", avoid: "低对比背景、性能受限场景",
    vars: { "--bg": "#0F1E5E", "--bg2": "rgba(255,255,255,.08)", "--card": "rgba(255,255,255,.14)", "--fg": "#FFFFFF", "--muted": "rgba(255,255,255,.78)", "--border": "rgba(255,255,255,.32)", "--accent": "#FFFFFF", "--accent-fg": "#241A6E", "--accent2": "#FF1493", "--radius": "14px", "--radius-lg": "20px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 8px 28px rgba(4,10,40,.28)", "--shadow-lg": "0 18px 44px rgba(4,10,40,.38)" },
    css: `body.demo{background:linear-gradient(130deg,#0F2BD6 0%,#7B2FF7 34%,#C4379B 66%,#12B2A6 100%);background-attachment:fixed}
body.demo::before{content:"";position:fixed;width:430px;height:430px;border-radius:50%;background:rgba(255,255,255,.16);filter:blur(72px);top:-90px;right:6%}
body.demo::after{content:"";position:fixed;width:380px;height:380px;border-radius:50%;background:rgba(0,229,255,.18);filter:blur(66px);bottom:-120px;left:-80px}
.top,.hero,.cards,.foot{position:relative;z-index:1}
.card{backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.35);box-shadow:0 14px 38px rgba(4,10,40,.3),inset 0 1px 0 rgba(255,255,255,.4)}
.card:hover{transform:translateY(-4px)}
.btn{backdrop-filter:blur(10px);box-shadow:0 10px 26px rgba(4,10,40,.32)}`
  },
  {
    id: "brutalism", no: 4, name: "Brutalism", zh: "野兽派 / 粗野主义",
    cat: "general", status: "active",
    desc: "反设计的极致：原始粗粝的边框、默认字体、原色色块与零过渡动画，故意打破常规审美。",
    keywords: ["粗粝", "原色", "直角", "无过渡", "反设计"],
    colors: ["#FF0000", "#0000FF", "#FFFF00", "#000000", "#FFFFFF"],
    era: "1950s Brutalist", bestFor: "设计作品集、独立刊物、先锋品牌", avoid: "金融、医疗等严肃行业",
    vars: { "--bg": "#FFFFFF", "--bg2": "#F2F2F2", "--card": "#FFFFFF", "--fg": "#000000", "--muted": "#444444", "--border": "#000000", "--accent": "#FF0000", "--accent-fg": "#FFFFFF", "--accent2": "#0000FF", "--radius": "0px", "--radius-lg": "0px", "--font": "'JetBrains Mono', Consolas, monospace", "--font-display": "'JetBrains Mono', Consolas, monospace", "--shadow": "6px 6px 0 #000000", "--shadow-lg": "8px 8px 0 #000000" },
    css: `*{transition:none!important;animation:none!important}
.top,.card,.foot{border:3px solid #000;border-radius:0}
.display{font-weight:700;text-transform:uppercase}
.kicker{color:#0000FF}.kicker::before{background:#0000FF}
.btn{border:3px solid #000;border-radius:0;box-shadow:5px 5px 0 #000;background:#FFFF00;color:#000;font-weight:700;text-transform:uppercase}
.btn.ghost{background:#fff;color:#000}
.btn:hover{transform:translate(2px,2px);box-shadow:3px 3px 0 #000;filter:none}
.icon{background:#FF0000;border-radius:0;border:3px solid #000}
.nav a{font-weight:700;text-transform:uppercase;font-size:12px}`
  },
  {
    id: "3d-and-hyperrealism", no: 5, name: "3D & Hyperrealism", zh: "3D 与超写实",
    cat: "general", status: "active",
    desc: "以 WebGL 级质感与真实光影构建沉浸式空间，多层视差与物理动效带来电影般的纵深感。",
    keywords: ["3D", "沉浸", "真实光影", "视差", "质感"],
    colors: ["#001F3F", "#FFD700", "#C0C0C0", "#228B22"],
    era: "2020s Modern", bestFor: "游戏、产品展示、沉浸式体验", avoid: "低端设备、数据表格页面",
    vars: { "--bg": "#001F3F", "--bg2": "#0A2B52", "--card": "#0B2B52", "--fg": "#F2F7FF", "--muted": "#9FB8D8", "--border": "rgba(255,215,0,.35)", "--accent": "#FFD700", "--accent-fg": "#231A00", "--accent2": "#C0C0C0", "--radius": "12px", "--radius-lg": "18px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 18px 40px rgba(0,0,0,.55)", "--shadow-lg": "0 26px 56px rgba(0,0,0,.65)" },
    css: `body.demo{background:radial-gradient(1200px 620px at 50% -10%,#0A3564 0%,#001F3F 55%,#000C1C 100%)}
.display{background:linear-gradient(180deg,#FFF3C4,#FFD700 55%,#8A6A00);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 18px rgba(255,215,0,.25))}
.card{background:linear-gradient(160deg,#0B2B52,#061A35);border:1px solid rgba(255,215,0,.35);transform:perspective(900px) rotateX(2deg)}
.card:hover{transform:perspective(900px) translateY(-6px) rotateX(0)}
.icon{background:linear-gradient(145deg,#FFF3C4,#C0C0C0 60%,#5A5A5A);box-shadow:inset 0 2px 4px rgba(255,255,255,.7),0 10px 22px rgba(0,0,0,.5)}
.btn{background:linear-gradient(180deg,#FFF3C4,#FFD700 60%,#C9A300);box-shadow:0 12px 26px rgba(255,215,0,.28),inset 0 1px 0 rgba(255,255,255,.8)}`
  },
  {
    id: "vibrant-and-block-based", no: 6, name: "Vibrant & Block-based", zh: "活力色块风",
    cat: "general", status: "active",
    desc: "高饱和撞色与几何色块拼出旺盛能量，超大字号与超宽间隙让页面像海报一样充满张力。",
    keywords: ["高饱和", "色块", "活力", "海报感", "几何"],
    colors: ["#39FF14", "#BF00FF", "#FF1493", "#00FFFF", "#FFAA00"],
    era: "2020s Modern", bestFor: "初创品牌、创意机构、游戏娱乐", avoid: "金融、医疗、政府等保守行业",
    vars: { "--bg": "#0E0E10", "--bg2": "#16161A", "--card": "#1C1C22", "--fg": "#FFFFFF", "--muted": "rgba(255,255,255,.82)", "--border": "#2A2A32", "--accent": "#39FF14", "--accent-fg": "#08280A", "--accent2": "#FF1493", "--radius": "0px", "--radius-lg": "0px", "--font": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--shadow": "none", "--shadow-lg": "0 16px 40px rgba(0,0,0,.45)" },
    css: `.top{border-bottom:0}
.hero{background:linear-gradient(135deg,#BF00FF,#FF1493 55%,#FFAA00);max-width:none;padding:110px 40px 84px}
.display{font-size:58px;font-weight:700;text-transform:uppercase;letter-spacing:-.02em}
.kicker{color:#FFFF00}.kicker::before{background:#39FF14}
.lead{color:rgba(255,255,255,.92)}
.btn{font-weight:700;box-shadow:0 0 0 4px #0E0E10,0 0 34px rgba(57,255,20,.5)}
.btn.ghost{background:#00FFFF;color:#00343A;border:0}
.cards{gap:0;max-width:none;padding:0;margin-top:0}
.card{border:0;padding:38px 28px;transform:none!important}
.card:nth-child(1){background:#BF00FF}.card:nth-child(2){background:#FF1493}.card:nth-child(3){background:#00FFFF}
.card h3{color:#fff;font-size:20px}.card p{color:rgba(255,255,255,.88)}
.card:nth-child(3) h3,.card:nth-child(3) p{color:#00343A}
.stats b{color:#39FF14}
.foot{background:#0E0E10;border:0}`
  },
  {
    id: "dark-mode-oled", no: 7, name: "Dark Mode (OLED)", zh: "OLED 纯黑暗色",
    cat: "general", status: "active",
    desc: "纯黑底色搭配霓虹点缀，为 OLED 屏省电护眼而生的暗色主题，微光效果克制而高级。",
    keywords: ["纯黑", "OLED", "霓虹点缀", "暗色", "护眼"],
    colors: ["#000000", "#121212", "#39FF14", "#0080FF", "#FFD700"],
    era: "2020s Modern", bestFor: "夜间应用、编程平台、影视娱乐", avoid: "强光户外、印刷内容",
    vars: { "--bg": "#000000", "--bg2": "#0A0A0C", "--card": "#121212", "--fg": "#F5F5F5", "--muted": "#9CA3AF", "--border": "#1F2937", "--accent": "#39FF14", "--accent-fg": "#04270A", "--accent2": "#0080FF", "--radius": "12px", "--radius-lg": "16px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 2px 8px rgba(0,0,0,.6)", "--shadow-lg": "0 14px 34px rgba(0,0,0,.7)" },
    css: `.display{text-shadow:0 0 24px rgba(57,255,20,.32)}
.kicker{color:#39FF14}.kicker::before{background:#39FF14}
.card{border-color:#232B36}
.logo{box-shadow:0 0 18px rgba(0,128,255,.8)}
.btn{box-shadow:0 0 18px rgba(57,255,20,.3)}
.stats b{color:#39FF14}`
  },
  {
    id: "accessible-and-ethical", no: 8, name: "Accessible & Ethical", zh: "无障碍与伦理设计",
    cat: "general", status: "active",
    desc: "以 7:1 高对比、可见焦点环与 44px 触控目标践行无障碍标准，让每个人都能顺畅使用。",
    keywords: ["高对比", "焦点可见", "键盘导航", "大字号", "包容"],
    colors: ["#003DA5", "#FFFFFF", "#FFD200", "#0B7285"],
    era: "Universal", bestFor: "政务、医疗、教育与大众产品", avoid: "无（普适性强）",
    vars: { "--bg": "#FFFFFF", "--bg2": "#F1F5FB", "--card": "#FFFFFF", "--fg": "#101418", "--muted": "#334155", "--border": "#94A3B8", "--accent": "#003DA5", "--accent-fg": "#FFFFFF", "--accent2": "#B45309", "--radius": "8px", "--radius-lg": "12px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 2px 6px rgba(15,23,42,.1)", "--shadow-lg": "0 12px 28px rgba(15,23,42,.16)" },
    css: `.lead{font-size:18px;color:#334155}
.nav a{font-size:15px;font-weight:600;color:#1F2937}
.btn{font-size:16px;padding:14px 26px}
.btn:focus-visible,a:focus-visible,.card:focus-visible{outline:4px solid #B45309;outline-offset:3px}
.card p{font-size:14.5px;color:#374151}
.stats span{font-size:13px;color:#374151}`
  },
  {
    id: "claymorphism", no: 9, name: "Claymorphism", zh: "黏土拟态",
    cat: "general", status: "active",
    desc: "糖果色厚边框与双重阴影塑造出玩具般的蓬松立体感，圆润 bubbly 的元素可爱又友好。",
    keywords: ["黏土", "厚边框", "双阴影", "糖果色", "蓬松"],
    colors: ["#FDBCB4", "#ADD8E6", "#98FF98", "#E6E6FA", "#7C5CFF"],
    era: "2020s Modern", bestFor: "儿童教育、创意工具、新手引导", avoid: "严肃金融、法律、医疗场景",
    vars: { "--bg": "#F1EDFB", "--bg2": "#E9E3F8", "--card": "#FFFFFF", "--fg": "#3A3153", "--muted": "#7A7095", "--border": "#E0D8F5", "--accent": "#8B5CF6", "--accent-fg": "#FFFFFF", "--accent2": "#F472B6", "--radius": "18px", "--radius-lg": "26px", "--font": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--shadow": "0 14px 30px rgba(124,92,255,.16)", "--shadow-lg": "0 20px 40px rgba(124,92,255,.24)" },
    css: `.display{background:linear-gradient(120deg,#7C5CFF,#FF7EB6);-webkit-background-clip:text;background-clip:text;color:transparent}
.card{border:3px solid rgba(124,92,255,.16);box-shadow:0 18px 36px rgba(124,92,255,.16),inset 0 -8px 14px rgba(124,92,255,.07)}
.card:hover{transform:translateY(-4px) scale(1.01)}
.icon{border-radius:16px;background:linear-gradient(135deg,#A78BFA,#F9A8D4);box-shadow:inset 0 -5px 9px rgba(0,0,0,.09),inset 0 3px 6px rgba(255,255,255,.65)}
.btn{border-radius:999px;padding:13px 26px;background:linear-gradient(135deg,#8B5CF6,#EC4899);box-shadow:0 12px 24px rgba(139,92,246,.35),inset 0 2px 0 rgba(255,255,255,.5)}
.btn.ghost{background:#fff;color:#7C5CFF;border:3px solid #E3DBF8}`
  },
  {
    id: "aurora-ui", no: 10, name: "Aurora UI", zh: "极光 UI",
    cat: "general", status: "active",
    desc: "北极光般流动的多彩渐变在页面上缓慢呼吸，mesh 光晕营造梦幻而高级的氛围感。",
    keywords: ["极光渐变", "流动", "光晕", "梦幻", "氛围"],
    colors: ["#0080FF", "#FF1493", "#00FFFF", "#A78BFA"],
    era: "2020s Modern", bestFor: "SaaS 首屏、品牌官网、音乐平台", avoid: "数据密集仪表盘",
    vars: { "--bg": "#070B1A", "--bg2": "rgba(13,20,44,.6)", "--card": "rgba(13,20,44,.55)", "--fg": "#EAF2FF", "--muted": "rgba(234,240,255,.75)", "--border": "rgba(255,255,255,.14)", "--accent": "#0080FF", "--accent-fg": "#FFFFFF", "--accent2": "#FF1493", "--radius": "16px", "--radius-lg": "20px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 10px 30px rgba(2,6,20,.5)", "--shadow-lg": "0 20px 48px rgba(2,6,20,.6)" },
    css: `body.demo::before{content:"";position:fixed;inset:-30%;z-index:0;pointer-events:none;background:radial-gradient(38% 42% at 18% 28%,rgba(0,128,255,.5),transparent 70%),radial-gradient(34% 40% at 78% 22%,rgba(255,20,147,.42),transparent 70%),radial-gradient(40% 44% at 60% 78%,rgba(0,255,255,.32),transparent 70%),radial-gradient(30% 34% at 30% 80%,rgba(167,139,250,.35),transparent 70%);filter:blur(46px) saturate(1.25);animation:auroraFlow 11s ease-in-out infinite alternate}
@keyframes auroraFlow{from{transform:translate3d(-3%,-2%,0) scale(1)}to{transform:translate3d(3%,2%,0) scale(1.08)}}
.top,.hero,.cards,.foot{position:relative;z-index:1}
.card{backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.14)}
.display{background:linear-gradient(100deg,#8BE9FF,#C084FC 45%,#FF9AD5 75%,#7EF29D);-webkit-background-clip:text;background-clip:text;color:transparent}
.btn{background:linear-gradient(120deg,#0080FF,#8B5CF6 60%,#FF1493);box-shadow:0 10px 30px rgba(56,130,246,.4)}`
  },
  {
    id: "retro-futurism", no: 11, name: "Retro-Futurism", zh: "复古未来主义",
    cat: "general", status: "active",
    desc: "80 年代科幻美学回潮：霓虹辉光、CRT 扫描线与故障艺术，赛博朋克的怀旧未来感。",
    keywords: ["霓虹", "扫描线", "故障艺术", "80年代", "赛博"],
    colors: ["#0080FF", "#FF006E", "#00FFFF", "#1A1A2E", "#5D34D0"],
    era: "1980s Retro", bestFor: "游戏、音乐、科技潮牌", avoid: "政企、法律、金融严肃场景",
    vars: { "--bg": "#0B0714", "--bg2": "#120B20", "--card": "rgba(20,10,40,.72)", "--fg": "#FFE9FF", "--muted": "rgba(255,233,255,.68)", "--border": "rgba(0,255,255,.4)", "--accent": "#FF006E", "--accent-fg": "#FFFFFF", "--accent2": "#00FFFF", "--radius": "4px", "--radius-lg": "8px", "--font": "'JetBrains Mono', Consolas, monospace", "--font-display": "'JetBrains Mono', Consolas, monospace", "--shadow": "0 0 20px rgba(93,52,208,.4)", "--shadow-lg": "0 0 34px rgba(93,52,208,.55)" },
    css: `body.demo::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:9;background:repeating-linear-gradient(0deg,rgba(0,255,255,.05) 0 1px,transparent 2px 4px)}
.display{color:#fff;text-shadow:0 0 8px #FF10F0,0 0 28px rgba(255,16,240,.6),0 0 64px rgba(0,255,255,.4);letter-spacing:.02em}
.kicker{color:#00FFFF}.kicker::before{background:#00FFFF}
.btn{background:linear-gradient(90deg,#FF006E,#5D34D0);box-shadow:0 0 18px rgba(255,0,110,.6),0 0 42px rgba(93,52,208,.5);border:1px solid rgba(0,255,255,.5)}
.btn.ghost{background:transparent;color:#00FFFF;border-color:#00FFFF;box-shadow:0 0 12px rgba(0,255,255,.45)}
.card{backdrop-filter:blur(6px);box-shadow:0 0 22px rgba(93,52,208,.4),inset 0 0 26px rgba(255,16,240,.08)}
.card h3{color:#00FFFF;text-shadow:0 0 10px rgba(0,255,255,.75)}
.icon{background:linear-gradient(135deg,#FF10F0,#00FFFF);box-shadow:0 0 18px rgba(255,16,240,.7)}
.stats b{color:#FF71CE;text-shadow:0 0 12px rgba(255,113,206,.8)}`
  },
  {
    id: "flat-design", no: 12, name: "Flat Design", zh: "扁平化设计",
    cat: "general", status: "active",
    desc: "彻底抹平阴影与渐变，用明快纯色、简洁几何和图标说话，轻快高效的现代扁平语言。",
    keywords: ["扁平", "纯色", "无阴影", "几何", "图标化"],
    colors: ["#3B82F6", "#F59E0B", "#EF4444", "#10B981", "#111827"],
    era: "2010s Modern", bestFor: "Web 与移动应用、MVP、企业系统", avoid: "奢侈品、沉浸式 3D 体验",
    vars: { "--bg": "#FFFFFF", "--bg2": "#F3F4F6", "--card": "#FFFFFF", "--fg": "#111827", "--muted": "#6B7280", "--border": "#E5E7EB", "--accent": "#3B82F6", "--accent-fg": "#FFFFFF", "--accent2": "#F59E0B", "--radius": "4px", "--radius-lg": "6px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "none", "--shadow-lg": "none" },
    css: `.card{transform:none!important}
.card:hover{border-color:#3B82F6}
.btn:hover{transform:none;filter:brightness(1.08)}
.icon{border-radius:6px}`
  },
  {
    id: "skeuomorphism", no: 13, name: "Skeuomorphism", zh: "拟物化设计",
    cat: "general", status: "active",
    desc: "皮革、金属与真实材质的数字复刻，多层渐变与纹理细节还原物理世界的触感记忆。",
    keywords: ["拟物", "材质", "纹理", "写实", "怀旧"],
    colors: ["#4A3A2C", "#FFD700", "#C0C0C0", "#8B5A2B"],
    era: "2007-2012 iOS", bestFor: "奢华品牌、沉浸叙事、复古产品", avoid: "现代企业应用、性能敏感场景",
    vars: { "--bg": "#2C2118", "--bg2": "#241B12", "--card": "#EFE4C8", "--fg": "#3B2F1D", "--muted": "#6B5A3F", "--border": "rgba(0,0,0,.5)", "--accent": "#D9BD7A", "--accent-fg": "#2E2306", "--accent2": "#8B6914", "--radius": "10px", "--radius-lg": "14px", "--font": "'Playfair Display', Georgia, 'Times New Roman', serif", "--font-display": "'Playfair Display', Georgia, 'Times New Roman', serif", "--shadow": "0 12px 26px rgba(0,0,0,.5), inset 0 1px 2px rgba(255,255,255,.6)", "--shadow-lg": "0 20px 40px rgba(0,0,0,.6)" },
    css: `body.demo{background:radial-gradient(120% 90% at 50% 0%,#4A3A2C 0%,#2C2118 55%,#171009 100%);color:#F2E3C8}
body.demo::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.5;background:repeating-conic-gradient(rgba(255,255,255,.015) 0 .6deg,transparent .6deg 1.2deg)}
.top{border-color:rgba(0,0,0,.55);background:linear-gradient(180deg,#5A4634,#3C2E20);box-shadow:inset 0 1px 0 rgba(255,235,200,.25),0 4px 14px rgba(0,0,0,.5)}
.brand,.nav a{color:#F2E3C8}
.card{background:linear-gradient(165deg,#FDF6E8,#E8DCC3 70%,#CDBF9F);border:1px solid rgba(90,70,40,.55);box-shadow:0 14px 30px rgba(0,0,0,.55),inset 0 2px 2px rgba(255,255,255,.75),inset 0 -10px 18px rgba(120,90,40,.28)}
.card h3{color:#332814}.card p{color:#6B5A3F}
.icon{background:linear-gradient(145deg,#FFD700,#8A6914 70%);box-shadow:inset 0 2px 3px rgba(255,255,255,.8),inset 0 -3px 6px rgba(90,60,0,.55),0 8px 16px rgba(0,0,0,.45);border-radius:10px}
.btn{background:linear-gradient(180deg,#F7E7BD,#D9BD7A 48%,#A8873E);color:#2E2306;border:1px solid #6D5626;text-shadow:0 1px 0 rgba(255,255,255,.4);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 10px 20px rgba(0,0,0,.5)}
.btn.ghost{background:linear-gradient(180deg,#EFE4C8,#D9C9A2);color:#3B2F18}
.btn:hover{transform:translateY(1px);filter:none}
.lead{color:#D8C9A8}.stats b{color:#F5E6C4}.stats span{color:#C9B795}
.foot{color:#B9A887;border-color:rgba(0,0,0,.5)}`
  },
  {
    id: "liquid-glass", no: 14, name: "Liquid Glass", zh: "液态玻璃（Apple）",
    cat: "general", status: "active",
    desc: "苹果 2025 的动态玻璃材质：折射、透镜光效与自适应半透明，系统级的通透与流动感。",
    keywords: ["液态玻璃", "折射", "半透明", "苹果", "自适应"],
    colors: ["#5EB2FF", "#B47CFF", "#FFAAC8", "#E8E4F5"],
    era: "Apple 2025", bestFor: "苹果生态导航、系统控件", avoid: "密集阅读界面、无降级方案",
    vars: { "--bg": "#E4E9F5", "--bg2": "#EDEAF6", "--card": "rgba(255,255,255,.44)", "--fg": "#16233F", "--muted": "#4B5A75", "--border": "rgba(255,255,255,.65)", "--accent": "rgba(255,255,255,.55)", "--accent-fg": "#1C2B4A", "--accent2": "#B47CFF", "--radius": "16px", "--radius-lg": "24px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 14px 34px rgba(70,90,140,.16)", "--shadow-lg": "0 22px 48px rgba(70,90,140,.2)" },
    css: `body.demo{background:linear-gradient(160deg,#DFE9F7 0%,#E8E4F5 45%,#F6E7EE 100%)}
body.demo::before{content:"";position:fixed;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle at 30% 30%,rgba(120,180,255,.55),rgba(180,120,255,.25) 60%,transparent 75%);filter:blur(52px);top:-140px;right:-100px}
body.demo::after{content:"";position:fixed;width:460px;height:460px;border-radius:50%;background:radial-gradient(circle at 60% 40%,rgba(255,170,200,.5),transparent 70%);filter:blur(56px);bottom:-160px;left:-120px}
.top,.card,.foot{position:relative;z-index:1}
.card{backdrop-filter:blur(28px) saturate(1.5);-webkit-backdrop-filter:blur(28px) saturate(1.5);border:1px solid rgba(255,255,255,.65);box-shadow:0 20px 45px rgba(70,90,140,.18),inset 0 1px 0 rgba(255,255,255,.9)}
.btn{backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.7);box-shadow:0 12px 28px rgba(70,90,140,.22)}
.btn:hover{filter:none;background:rgba(255,255,255,.72)}
.btn.ghost{background:rgba(255,255,255,.3)}
.icon{background:linear-gradient(135deg,#5EB2FF,#B47CFF);box-shadow:inset 0 1px 1px rgba(255,255,255,.8),0 10px 20px rgba(94,178,255,.35)}`
  },
  {
    id: "motion-driven", no: 15, name: "Motion-Driven", zh: "动效驱动",
    cat: "general", status: "active",
    desc: "以动效为叙事主角：滚动触发、微交互与流畅过渡贯穿全局，让界面随指尖起舞。",
    keywords: ["动效", "滚动触发", "微交互", "过渡", "叙事"],
    colors: ["#2563EB", "#8B5CF6", "#EC4899", "#F59E0B"],
    era: "2020s Modern", bestFor: "作品集、故事型营销页、互动体验", avoid: "数据后台、动晕敏感用户",
    vars: { "--bg": "#FFFFFF", "--bg2": "#F5F7FF", "--card": "#FFFFFF", "--fg": "#111827", "--muted": "#6B7280", "--border": "#E5E7EB", "--accent": "#2563EB", "--accent-fg": "#FFFFFF", "--accent2": "#EC4899", "--radius": "14px", "--radius-lg": "18px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 6px 18px rgba(37,99,235,.12)", "--shadow-lg": "0 18px 40px rgba(37,99,235,.18)" },
    css: `.display{background:linear-gradient(100deg,#2563EB,#8B5CF6 50%,#EC4899);-webkit-background-clip:text;background-clip:text;color:transparent}
.card{transition:transform .35s cubic-bezier(.34,1.56,.64,1),box-shadow .35s}
.card:hover{transform:translateY(-8px) scale(1.02)}
.btn{transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
.btn:hover{transform:translateY(-3px) scale(1.05)}
.icon{transition:transform .4s}
.card:hover .icon{transform:rotate(-8deg) scale(1.08)}
.stats b{animation:floatY 3.2s ease-in-out infinite}
@keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}`
  },
  {
    id: "micro-interactions", no: 16, name: "Micro-interactions", zh: "微交互",
    cat: "general", status: "active",
    desc: "50-100ms 的细腻反馈遍布每个触点：按压、加载、成功与错误状态都有恰到好处的回应。",
    keywords: ["微交互", "即时反馈", "状态动画", "手势", "细节"],
    colors: ["#0EA5E9", "#22C55E", "#F59E0B", "#EF4444"],
    era: "2020s Modern", bestFor: "移动应用、生产力工具、消费产品", avoid: "纯展示型官网",
    vars: { "--bg": "#FFFFFF", "--bg2": "#F6FAFD", "--card": "#FFFFFF", "--fg": "#0F172A", "--muted": "#64748B", "--border": "#E2E8F0", "--accent": "#0EA5E9", "--accent-fg": "#FFFFFF", "--accent2": "#6366F1", "--radius": "10px", "--radius-lg": "14px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 2px 6px rgba(2,132,199,.1)", "--shadow-lg": "0 12px 26px rgba(2,132,199,.16)" },
    css: `.btn{position:relative;overflow:hidden;transition:transform .08s ease}
.btn:active{transform:scale(.95)}
.card{transition:transform .12s ease,box-shadow .12s ease}
.card:hover{transform:translateY(-2px)}
.icon::after{transition:transform .15s ease}
.card:hover .icon::after{transform:scale(1.2) rotate(8deg)}
.nav a{position:relative}
.nav a::after{content:"";position:absolute;left:0;bottom:-4px;width:0;height:2px;background:var(--accent);transition:width .18s ease}
.nav a:hover::after{width:100%}
.kicker{color:#0EA5E9}.kicker::before{background:#0EA5E9}`
  },
  {
    id: "inclusive-design", no: 17, name: "Inclusive Design", zh: "包容性设计",
    cat: "general", status: "active",
    desc: "超越合规的包容设计：色盲友好、语音与触觉反馈、7:1 增强对比，为所有人而生。",
    keywords: ["包容", "色盲友好", "语音", "触觉", "增强对比"],
    colors: ["#0B3D91", "#FFFFFF", "#FFD600", "#16A34A"],
    era: "Universal", bestFor: "公共服务、教育、普惠金融", avoid: "无（普适性强）",
    vars: { "--bg": "#FFFFFF", "--bg2": "#F4F4F4", "--card": "#FFFFFF", "--fg": "#0A0A0A", "--muted": "#1F2937", "--border": "#4B5563", "--accent": "#0B3D91", "--accent-fg": "#FFFFFF", "--accent2": "#15803D", "--radius": "8px", "--radius-lg": "12px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 2px 4px rgba(0,0,0,.12)", "--shadow-lg": "0 10px 24px rgba(0,0,0,.18)" },
    css: `.lead{color:#1F2937;font-size:17.5px}
.card{border:2px solid #334155}
.card p{color:#111827;font-size:14.5px}
.nav a{color:#111827;font-weight:600}
.btn{font-size:16px;padding:14px 26px;border:2px solid #052E5C}
.btn:focus-visible,a:focus-visible{outline:4px solid #D97706;outline-offset:3px}
.stats span{color:#111827;font-weight:600;font-size:13px}`
  },
  {
    id: "zero-interface", no: 18, name: "Zero Interface", zh: "零界面",
    cat: "general", status: "active",
    desc: "界面退后一步：语音优先、手势驱动与渐进披露，让技术隐形、任务浮现。",
    keywords: ["零界面", "语音", "手势", "渐进披露", "无形"],
    colors: ["#FAFAF8", "#F0F0F0", "#8A9A7B", "#D8D8CC"],
    era: "2020s AI-Era", bestFor: "语音助手、智能家居、AI 交互", avoid: "复杂表单、数据录入系统",
    vars: { "--bg": "#FAFAF8", "--bg2": "#F1F1EC", "--card": "#FFFFFF", "--fg": "#1B1B18", "--muted": "#8A8A80", "--border": "#E8E8E0", "--accent": "#1C1C1A", "--accent-fg": "#FAFAF8", "--accent2": "#B5B5A8", "--radius": "14px", "--radius-lg": "20px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 1px 3px rgba(0,0,0,.04)", "--shadow-lg": "0 10px 24px rgba(0,0,0,.07)" },
    css: `.btn{border-radius:999px}
.btn.ghost{background:transparent;border:1px solid #DDD;color:#555}
.card{box-shadow:0 1px 2px rgba(0,0,0,.03);border-radius:18px;transform:none!important}
.card:hover{box-shadow:0 10px 24px rgba(0,0,0,.07)}
.icon{background:#EFEFEA;border-radius:50%}
.icon::after{border-color:#8A8A80}
.kicker{color:#B5B5A8}.kicker::before{background:#D8D8CC}`
  },
  {
    id: "soft-ui-evolution", no: 19, name: "Soft UI Evolution", zh: "软 UI 进化版",
    cat: "general", status: "active",
    desc: "新拟态的成熟进化：保留柔和立体感的同时补齐对比与焦点，气质轻盈现代。",
    keywords: ["软 UI", "柔和立体", "现代", "平衡", "轻盈"],
    colors: ["#F3F5FB", "#60A5FA", "#A78BFA", "#334155"],
    era: "2020s Modern", bestFor: "现代企业应用、健康工具、SaaS", avoid: "极端极简主义产品",
    vars: { "--bg": "#F3F5FB", "--bg2": "#EBEEF7", "--card": "#FFFFFF", "--fg": "#1E2637", "--muted": "#5B6478", "--border": "#E3E8F3", "--accent": "#6366F1", "--accent-fg": "#FFFFFF", "--accent2": "#A78BFA", "--radius": "12px", "--radius-lg": "16px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 2px 6px rgba(23,43,99,.06), 0 14px 32px rgba(23,43,99,.09)", "--shadow-lg": "0 20px 44px rgba(23,43,99,.14)" },
    css: `.card{border:0}
.icon{border-radius:12px;background:linear-gradient(135deg,#60A5FA,#A78BFA);box-shadow:0 8px 18px rgba(96,165,250,.35)}
.btn{border-radius:12px;background:linear-gradient(135deg,#3B82F6,#8B5CF6);box-shadow:0 10px 24px rgba(99,102,241,.32)}
.btn.ghost{background:#fff;color:#334155;border:1px solid #E2E8F0;box-shadow:0 2px 6px rgba(23,43,99,.07)}
.btn:focus-visible{outline:3px solid #60A5FA;outline-offset:2px}
.kicker{color:#6366F1}.kicker::before{background:#6366F1}`
  },
  {
    id: "neubrutalism", no: 38, name: "Neubrutalism", zh: "新粗野主义",
    cat: "general", status: "active",
    desc: "粗黑描边、硬偏移阴影与高饱和撞色的「丑得可爱」，Figma/Notion 式玩心十足的现代粗野。",
    keywords: ["粗黑描边", "硬阴影", "撞色", "玩心", "贴纸感"],
    colors: ["#FFEB3B", "#FF5252", "#2196F3", "#000000"],
    era: "2020s Modern", bestFor: "Gen-Z 品牌、创意工具、科技博客", avoid: "奢侈、金融、医疗稳重行业",
    vars: { "--bg": "#FFF7E0", "--bg2": "#FFF2C4", "--card": "#FFFFFF", "--fg": "#000000", "--muted": "#3F3F3F", "--border": "#000000", "--accent": "#FF5252", "--accent-fg": "#FFFFFF", "--accent2": "#2196F3", "--radius": "0px", "--radius-lg": "0px", "--font": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--shadow": "6px 6px 0 #000000", "--shadow-lg": "8px 8px 0 #000000" },
    css: `.top{border:3px solid #000;border-radius:0}
.card{border:3px solid #000;border-radius:0}
.display{font-weight:700;text-transform:uppercase;letter-spacing:-.02em}
.kicker{color:#000;background:#FFEB3B;padding:6px 12px;border:2px solid #000;box-shadow:4px 4px 0 #000}
.btn{border:3px solid #000;border-radius:0;box-shadow:5px 5px 0 #000;background:#FF5252;font-weight:700;text-transform:uppercase}
.btn.ghost{background:#fff;color:#000}
.btn:hover{transform:translate(2px,2px);box-shadow:3px 3px 0 #000;filter:none}
.icon{border:3px solid #000;border-radius:0;background:#2196F3;box-shadow:4px 4px 0 #000}
.card h3{font-weight:700;text-transform:uppercase}
.stats b{font-weight:700;color:#D81E05}
.foot{font-weight:700;border-top:3px solid #000}`
  },
  {
    id: "bento-box-grid", no: 39, name: "Bento Box Grid", zh: "便当盒网格",
    cat: "general", status: "active",
    desc: "Apple 式便当盒网格：不等大小的圆角卡片错落拼合，信息分区清晰又透气。",
    keywords: ["便当盒", "模块卡片", "不对称网格", "圆角", "分区"],
    colors: ["#F5F5F7", "#FFFFFF", "#0071E3", "#1D1D1F"],
    era: "2020s Apple", bestFor: "产品页、作品集、功能概览", avoid: "长文阅读、复杂数据表",
    vars: { "--bg": "#F5F5F7", "--bg2": "#EBEBEF", "--card": "#FFFFFF", "--fg": "#1D1D1F", "--muted": "#6E6E73", "--border": "#E5E5EA", "--accent": "#0071E3", "--accent-fg": "#FFFFFF", "--accent2": "#42A5F5", "--radius": "10px", "--radius-lg": "22px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 1px 2px rgba(0,0,0,.05)", "--shadow-lg": "0 14px 30px rgba(0,0,0,.1)" },
    css: `.cards{grid-template-columns:repeat(4,1fr);grid-auto-rows:118px;gap:16px;max-width:1120px}
.card{grid-column:span 1;display:flex;flex-direction:column;justify-content:flex-end}
.card:nth-child(1){grid-column:span 2;grid-row:span 2;justify-content:center}
.card:nth-child(2){grid-column:span 2}
.card:hover{transform:scale(1.015)}
.kicker{color:#0071E3}.kicker::before{background:#0071E3}
.lead{color:#6E6E73}`
  },
  {
    id: "y2k-aesthetic", no: 40, name: "Y2K Aesthetic", zh: "Y2K 千禧美学",
    cat: "general", status: "active",
    desc: "千禧年复古未来：霓虹粉与铬银金属光泽、泡泡造型与闪光装饰，Y2K 的乐观科技梦。",
    keywords: ["Y2K", "金属铬", "泡泡", "闪光", "千禧年"],
    colors: ["#FF69B4", "#00FFFF", "#C0C0C0", "#9400D3"],
    era: "Y2K 2000s", bestFor: "时尚、音乐、Gen-Z 品牌", avoid: "B2B、医疗、金融严肃产品",
    vars: { "--bg": "#FFD9F2", "--bg2": "#CFF2FF", "--card": "rgba(255,255,255,.8)", "--fg": "#4A0E63", "--muted": "#7A4E8F", "--border": "#FFFFFF", "--accent": "#FF2FB2", "--accent-fg": "#FFFFFF", "--accent2": "#00C2FF", "--radius": "18px", "--radius-lg": "26px", "--font": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--shadow": "0 12px 30px rgba(255,47,178,.2)", "--shadow-lg": "0 18px 44px rgba(255,47,178,.28)" },
    css: `body.demo{background:linear-gradient(135deg,#FFD1F0 0%,#C7F0FF 48%,#E4D7FF 100%)}
body.demo::before{content:"";position:fixed;inset:0;pointer-events:none;background-image:radial-gradient(rgba(255,255,255,.95) 1.6px,transparent 2px);background-size:26px 26px;opacity:.5}
.display{background:linear-gradient(100deg,#FF2FB2,#7A5CFF 50%,#00C2FF);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:700}
.card{border:2px solid #fff;box-shadow:0 14px 34px rgba(255,47,178,.2),inset 0 2px 3px #fff;backdrop-filter:blur(10px)}
.icon{border-radius:50%;background:conic-gradient(from 210deg,#FF69B4,#00FFFF,#C0C0C0,#FF69B4);box-shadow:0 0 0 3px #fff,0 0 22px rgba(0,255,255,.6)}
.btn{border-radius:999px;background:linear-gradient(180deg,#fff 0%,#FF9BD4 45%,#FF2FB2 100%);color:#5C0033;font-weight:700;border:2px solid #fff;box-shadow:0 0 18px rgba(255,47,178,.5),inset 0 2px 3px rgba(255,255,255,.9)}
.btn.ghost{background:rgba(255,255,255,.6);color:#7A00C2}
.kicker{color:#B0009E}.kicker::before{background:#FF2FB2}`
  },
  {
    id: "cyberpunk-ui", no: 41, name: "Cyberpunk UI", zh: "赛博朋克 UI",
    cat: "general", status: "active",
    desc: "霓虹矩阵绿配深空黑，终端 HUD 美学叠加故障与扫描线，数字朋克的冷峻张力。",
    keywords: ["赛博朋克", "终端", "矩阵绿", "故障", "HUD"],
    colors: ["#00FF00", "#FF00FF", "#00FFFF", "#0D0D0D"],
    era: "2020s Cyberpunk", bestFor: "游戏平台、加密应用、开发者工具", avoid: "企业官网、家庭应用",
    vars: { "--bg": "#0D0D0D", "--bg2": "#101312", "--card": "#101312", "--fg": "#E7F7E7", "--muted": "#79A98C", "--border": "rgba(0,255,136,.4)", "--accent": "#00FF88", "--accent-fg": "#04180B", "--accent2": "#FF00FF", "--radius": "0px", "--radius-lg": "0px", "--font": "'JetBrains Mono', Consolas, monospace", "--font-display": "'JetBrains Mono', Consolas, monospace", "--shadow": "0 0 18px rgba(0,255,136,.14)", "--shadow-lg": "0 0 30px rgba(0,255,136,.22)" },
    css: `body.demo::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:9;background:repeating-linear-gradient(0deg,rgba(0,255,136,.05) 0 1px,transparent 3px 5px)}
.display{color:#00FF88;text-shadow:0 0 10px rgba(0,255,136,.75),0 0 34px rgba(0,255,136,.35);font-weight:700;letter-spacing:.01em}
.kicker{color:#FF00FF}.kicker::before{background:#FF00FF}
.btn{background:transparent;color:#00FF88;border:1px solid #00FF88;box-shadow:0 0 14px rgba(0,255,136,.4),inset 0 0 12px rgba(0,255,136,.1);font-weight:700;text-transform:uppercase}
.btn.ghost{color:#00FFFF;border-color:#00FFFF;box-shadow:0 0 12px rgba(0,255,255,.35)}
.card{border:1px solid rgba(0,255,136,.4)}
.card h3{color:#00FF88;letter-spacing:.04em}
.icon{background:#00FF88;clip-path:polygon(12% 0,100% 0,100% 82%,88% 100%,0 100%,0 18%)}
.stats b{color:#00FFFF;text-shadow:0 0 12px rgba(0,255,255,.55)}
.foot{border-color:#123524;color:#57B57E}`
  },
  {
    id: "organic-biophilic", no: 42, name: "Organic Biophilic", zh: "有机自然仿生",
    cat: "general", status: "active",
    desc: "把森林搬进界面：大地色系、有机曲线与自然肌理，治愈系的生命气息扑面而来。",
    keywords: ["自然", "有机曲线", "大地色", "治愈", "植物"],
    colors: ["#228B22", "#8B4513", "#87CEEB", "#F5F5DC"],
    era: "2020s Sustainable", bestFor: "健康、可持续品牌、冥想应用", avoid: "电竞、工业、硬件科技",
    vars: { "--bg": "#F4F1E6", "--bg2": "#ECEADD", "--card": "#FFFFFF", "--fg": "#24421F", "--muted": "#6C7A5E", "--border": "#E4E0CE", "--accent": "#2F6B2F", "--accent-fg": "#FFFFFF", "--accent2": "#7CB77C", "--radius": "16px", "--radius-lg": "24px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 12px 28px rgba(60,90,50,.12)", "--shadow-lg": "0 18px 40px rgba(60,90,50,.16)" },
    css: `body.demo::before{content:"";position:fixed;width:60vw;height:60vw;right:-22vw;top:-28vw;border-radius:44% 56% 58% 42%/46% 42% 58% 54%;background:radial-gradient(circle at 35% 35%,#BFE3B4,#8FCB8F 55%,transparent 76%);opacity:.5;filter:blur(6px);pointer-events:none}
.card{border-radius:26px 18px 28px 16px}
.icon{border-radius:60% 40% 55% 45%/50% 60% 40% 50%;background:linear-gradient(135deg,#7CB77C,#4E8A4E)}
.btn{border-radius:999px}
.btn.ghost{background:transparent;color:#2F6B2F;border:1.5px solid #2F6B2F}
.kicker{color:#3E7C3E}.kicker::before{background:#3E7C3E}`
  },
  {
    id: "ai-native-ui", no: 43, name: "AI-Native UI", zh: "AI 原生界面",
    cat: "general", status: "active",
    desc: "为 AI 而生的界面：对话流、打字指示与流式文本，克制的紫色点缀智能的存在感。",
    keywords: ["AI", "对话式", "流式文本", "打字指示", "极简"],
    colors: ["#6366F1", "#10B981", "#F5F5F5", "#171B2E"],
    era: "2020s AI-Era", bestFor: "AI 助手、Copilot、对话产品", avoid: "传统表单、数据后台",
    vars: { "--bg": "#F7F8FB", "--bg2": "#EEF0F8", "--card": "#FFFFFF", "--fg": "#171B2E", "--muted": "#5A607A", "--border": "#E8EAF2", "--accent": "#6366F1", "--accent-fg": "#FFFFFF", "--accent2": "#A855F7", "--radius": "12px", "--radius-lg": "16px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 8px 24px rgba(99,102,241,.09)", "--shadow-lg": "0 16px 36px rgba(99,102,241,.14)" },
    css: `.icon{background:linear-gradient(135deg,#6366F1,#A855F7);box-shadow:0 8px 20px rgba(99,102,241,.32)}
.btn{box-shadow:0 10px 24px rgba(99,102,241,.32)}
.btn.ghost{color:#4F46E5;border:1px solid #E0E7FF}
.kicker{color:#6366F1}.kicker::before{background:#6366F1}
.stats b{color:#4F46E5}`
  },
  {
    id: "memphis-design", no: 44, name: "Memphis Design", zh: "孟菲斯设计",
    cat: "general", status: "active",
    desc: "80 年代后现代孟菲斯：几何图形、波浪线与大胆撞色，一场故意为之的优雅混乱。",
    keywords: ["孟菲斯", "几何图形", "撞色", "波普", "80年代"],
    colors: ["#FF71CE", "#FFCE5C", "#86CCCA", "#6A7BB4"],
    era: "1980s Postmodern", bestFor: "创意机构、活动宣传、青年品牌", avoid: "金融、法律、老年产品",
    vars: { "--bg": "#FFFDF4", "--bg2": "#FFF7E2", "--card": "#FFFFFF", "--fg": "#1B1B1B", "--muted": "#5A5550", "--border": "#1B1B1B", "--accent": "#6A7BB4", "--accent-fg": "#FFFFFF", "--accent2": "#FF71CE", "--radius": "0px", "--radius-lg": "0px", "--font": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--shadow": "8px 8px 0 #86CCCA", "--shadow-lg": "10px 10px 0 #86CCCA" },
    css: `body.demo::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.55;background:radial-gradient(circle at 12% 18%,#FF71CE 0 14px,transparent 15px),radial-gradient(circle at 88% 12%,#01CDFE 0 11px,transparent 12px),conic-gradient(from 45deg at 76% 80%,#FFCE5C 0 25%,transparent 0 50%,#86CCCA 0 75%,transparent 0)}
.display{font-weight:700;text-shadow:4px 4px 0 #FF71CE}
.kicker{color:#E4007C;background:#fff;border:2px dashed #E4007C;padding:6px 14px;border-radius:999px}
.kicker::before{display:none}
.btn{border:3px solid #1B1B1B;box-shadow:5px 5px 0 #1B1B1B;font-weight:700}
.btn.ghost{background:#FFCE5C;color:#1B1B1B}
.btn:hover{transform:translate(2px,2px) rotate(-1deg);box-shadow:3px 3px 0 #1B1B1B;filter:none}
.card{border:3px solid #1B1B1B}
.card:nth-child(2){box-shadow:8px 8px 0 #FF71CE}
.card:nth-child(3){box-shadow:8px 8px 0 #FFCE5C}
.icon{background:#01CDFE;border-radius:50% 0 50% 50%;border:3px solid #1B1B1B}
.foot{border-top:3px dashed #1B1B1B;font-weight:700}`
  },
  {
    id: "vaporwave", no: 45, name: "Vaporwave", zh: "蒸汽波",
    cat: "general", status: "supplemental",
    desc: "日落渐变、霓虹网格与 VHS 质感织出的复古迷梦，蒸汽波的美学乌托邦。",
    keywords: ["蒸汽波", "日落渐变", "VHS", "霓虹网格", "迷幻"],
    colors: ["#FF71CE", "#01CDFE", "#05FFA1", "#B967FF"],
    era: "1980s-90s Retro", bestFor: "音乐、游戏、创意作品集", avoid: "企业软件、严肃商务",
    vars: { "--bg": "#1A0B33", "--bg2": "rgba(30,12,60,.55)", "--card": "rgba(30,12,60,.55)", "--fg": "#FFF3FE", "--muted": "rgba(255,243,254,.7)", "--border": "rgba(1,205,254,.5)", "--accent": "#FF71CE", "--accent-fg": "#3A0B2E", "--accent2": "#01CDFE", "--radius": "6px", "--radius-lg": "12px", "--font": "'JetBrains Mono', Consolas, monospace", "--font-display": "'JetBrains Mono', Consolas, monospace", "--shadow": "0 0 22px rgba(93,52,208,.5)", "--shadow-lg": "0 0 40px rgba(93,52,208,.65)" },
    css: `body.demo{background:linear-gradient(180deg,#1A0B33 0%,#5D34D0 42%,#FF71CE 76%,#01CDFE 100%)}
body.demo::before{content:"";position:fixed;left:0;right:0;bottom:0;height:38vh;pointer-events:none;background:linear-gradient(transparent,rgba(255,113,206,.25)),repeating-linear-gradient(90deg,rgba(255,255,255,.16) 0 1px,transparent 1px 64px),repeating-linear-gradient(0deg,rgba(255,255,255,.14) 0 1px,transparent 1px 34px);transform:perspective(420px) rotateX(58deg);transform-origin:bottom}
.top,.hero,.cards,.foot{position:relative;z-index:1}
.top{backdrop-filter:blur(8px);border-color:rgba(255,113,206,.4)}
.display{color:#fff;text-shadow:0 0 12px #FF71CE,0 0 36px rgba(1,205,254,.8);letter-spacing:.03em;font-weight:700}
.card{backdrop-filter:blur(10px);border:1px solid rgba(1,205,254,.5)}
.card h3{color:#01CDFE;text-shadow:0 0 10px rgba(1,205,254,.7)}
.btn{background:linear-gradient(90deg,#FF71CE,#B967FF);border:1px solid rgba(255,255,255,.55);box-shadow:0 0 22px rgba(255,113,206,.65)}
.btn.ghost{background:transparent;color:#01CDFE;border-color:#01CDFE}
.stats b{color:#05FFA1;text-shadow:0 0 12px rgba(5,255,161,.75)}`
  },
  {
    id: "dimensional-layering", no: 46, name: "Dimensional Layering", zh: "维度分层",
    cat: "general", status: "active",
    desc: "用四层海拔阴影与 z 轴叠放构建清晰的空间层级，浮起的卡片讲述界面深度的语言。",
    keywords: ["层级", "海拔阴影", "叠加", "空间", "立体"],
    colors: ["#EEF1F6", "#FFFFFF", "#0EA5E9", "#6366F1"],
    era: "2020s Modern", bestFor: "仪表盘、卡片流、弹窗导航", avoid: "纯平面印刷风设计",
    vars: { "--bg": "#EEF1F6", "--bg2": "#E4E9F1", "--card": "#FFFFFF", "--fg": "#1E2637", "--muted": "#5B6478", "--border": "#E1E6EF", "--accent": "#0EA5E9", "--accent-fg": "#FFFFFF", "--accent2": "#6366F1", "--radius": "14px", "--radius-lg": "16px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 1px 3px rgba(15,23,42,.1), 0 10px 20px rgba(15,23,42,.08)", "--shadow-lg": "0 10px 20px rgba(15,23,42,.1), 0 26px 48px rgba(15,23,42,.18)" },
    css: `.card{border:0}
.card:nth-child(2){transform:translateY(-8px);box-shadow:0 4px 6px rgba(15,23,42,.08),0 16px 32px rgba(15,23,42,.14);z-index:2}
.card:nth-child(3){transform:translateY(-16px);box-shadow:0 10px 20px rgba(15,23,42,.1),0 26px 48px rgba(15,23,42,.2);z-index:3}
.card:hover{transform:translateY(-22px)!important}
.icon{background:linear-gradient(135deg,#0EA5E9,#6366F1);box-shadow:0 8px 16px rgba(14,165,233,.35)}`
  },
  {
    id: "exaggerated-minimalism", no: 47, name: "Exaggerated Minimalism", zh: "夸张极简主义",
    cat: "general", status: "active",
    desc: "把极简推到戏剧化的极限：巨型字号、极端留白与单一强调色，安静却震耳欲聋。",
    keywords: ["超大字号", "留白", "单一强调", "极简", "宣言式"],
    colors: ["#000000", "#FFFFFF", "#FF3B00"],
    era: "2020s Modern", bestFor: "时尚、建筑、编辑类作品集", avoid: "表单、数据后台、电商列表",
    vars: { "--bg": "#FFFFFF", "--bg2": "#F7F7F5", "--card": "#FFFFFF", "--fg": "#000000", "--muted": "#000000", "--border": "#000000", "--accent": "#FF3B00", "--accent-fg": "#FFFFFF", "--accent2": "#FF3B00", "--radius": "0px", "--radius-lg": "0px", "--font": "'Inter', system-ui, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "none", "--shadow-lg": "none" },
    css: `.hero{text-align:left;padding:120px 40px 60px;max-width:1180px}
.display{font-size:clamp(64px,9vw,110px);font-weight:900;letter-spacing:-.05em;line-height:.98}
.lead{margin:26px 0 0;font-size:18px;max-width:460px;color:#000}
.cta{justify-content:flex-start}
.btn{font-weight:700;text-transform:uppercase;letter-spacing:.04em}
.btn.ghost{background:transparent;color:#000;border:2px solid #000}
.kicker{color:#FF3B00}.kicker::before{background:#FF3B00}
.stats{justify-content:flex-start;gap:70px}
.stats b{font-size:44px;font-weight:900;letter-spacing:-.03em}
.card{border:0;border-bottom:3px solid #000;padding:26px 4px;transform:none!important}
.cards{gap:34px}
.card h3{font-weight:900;text-transform:uppercase;letter-spacing:.02em}
.foot{border-top:3px solid #000;font-weight:700;text-transform:uppercase;justify-content:space-between}`
  },
  {
    id: "kinetic-typography", no: 48, name: "Kinetic Typography", zh: "动态排版",
    cat: "general", status: "active",
    desc: "文字即动画主角：逐字入场、渐变流动与滚动驱动的字体编排，让标题自己会表演。",
    keywords: ["动态文字", "逐字动画", "渐变文字", "打字机", "滚动驱动"],
    colors: ["#111111", "#7C3AED", "#DB2777", "#F5F5F5"],
    era: "2020s Modern", bestFor: "Hero 区、营销首屏、创意页", avoid: "长文阅读、无障碍强需求",
    vars: { "--bg": "#FAFAFA", "--bg2": "#F0EEFB", "--card": "#FFFFFF", "--fg": "#111111", "--muted": "#5B5B66", "--border": "#E7E5F2", "--accent": "#7C3AED", "--accent-fg": "#FFFFFF", "--accent2": "#DB2777", "--radius": "999px", "--radius-lg": "18px", "--font": "'Inter', system-ui, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 6px 18px rgba(124,58,237,.12)", "--shadow-lg": "0 16px 38px rgba(124,80,237,.18)" },
    css: `.display{background:linear-gradient(95deg,#111 18%,#7C3AED 45%,#DB2777 65%,#111 90%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:kineticShift 5.5s ease-in-out infinite}
@keyframes kineticShift{0%,100%{background-position:0% 0}50%{background-position:100% 0}}
.kicker{font-family:var(--font);letter-spacing:.3em;color:#7C3AED}
.card h3{background:linear-gradient(90deg,#7C3AED,#DB2777);-webkit-background-clip:text;background-clip:text;color:transparent}
.stats b{animation:kineticPulse 2.6s ease-in-out infinite}
@keyframes kineticPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.btn.ghost{background:#fff;color:#111;border:2px solid #111}`
  },
  {
    id: "parallax-storytelling", no: 49, name: "Parallax Storytelling", zh: "视差叙事",
    cat: "general", status: "active",
    desc: "滚动即叙事：多层视差与全屏章节随指尖推进，电影级的沉浸式故事版面。",
    keywords: ["视差滚动", "叙事", "分层", "电影感", "章节式"],
    colors: ["#0F2027", "#2C5364", "#FF7A59", "#7FD1C0"],
    era: "2020s Modern", bestFor: "品牌故事、年度报告、产品发布", avoid: "电商、移动端为主的产品",
    vars: { "--bg": "#0F2027", "--bg2": "rgba(15,32,39,.5)", "--card": "rgba(15,32,39,.5)", "--fg": "#F2F7F7", "--muted": "rgba(242,247,247,.72)", "--border": "rgba(255,255,255,.16)", "--accent": "#FF7A59", "--accent-fg": "#2A0E06", "--accent2": "#7FD1C0", "--radius": "14px", "--radius-lg": "18px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 14px 34px rgba(0,0,0,.35)", "--shadow-lg": "0 22px 50px rgba(0,0,0,.45)" },
    css: `body.demo{background:linear-gradient(180deg,#0F2027 0%,#203A43 45%,#2C5364 100%)}
.display{text-shadow:0 4px 30px rgba(0,0,0,.5)}
.card{backdrop-filter:blur(8px)}
.card:nth-child(1){transform:translateY(6px)}
.card:nth-child(3){transform:translateY(-6px)}
.icon{background:linear-gradient(135deg,#00B4A0,#3E7CB1)}
.stats b{color:#7FD1C0}
.kicker{color:#7FD1C0}.kicker::before{background:#7FD1C0}`
  },
  {
    id: "swiss-modernism-2-0", no: 50, name: "Swiss Modernism 2.0", zh: "瑞士现代主义 2.0",
    cat: "general", status: "supplemental",
    desc: "瑞士国际主义遇上现代排版系统：严格栅格、数学化间距与单一强调色的理性秩序。",
    keywords: ["栅格", "Helvetica", "数学间距", "不对称", "理性"],
    colors: ["#000000", "#FFFFFF", "#F5F5F5", "#E30613"],
    era: "1950s Swiss + 2020s", bestFor: "企业官网、建筑、编辑设计", avoid: "儿童、娱乐、情感化品牌",
    vars: { "--bg": "#F5F5F5", "--bg2": "#EBEBEB", "--card": "#FFFFFF", "--fg": "#000000", "--muted": "#444444", "--border": "#000000", "--accent": "#E30613", "--accent-fg": "#FFFFFF", "--accent2": "#E30613", "--radius": "0px", "--radius-lg": "0px", "--font": "'Inter', system-ui, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "none", "--shadow-lg": "none" },
    css: `.hero{text-align:left;max-width:1180px}
.display{font-weight:800;letter-spacing:-.04em}
.lead{margin-left:0;color:#444}
.cta{justify-content:flex-start}
.stats{justify-content:flex-start;gap:56px;border-top:2px solid #000;padding-top:26px}
.stats b{font-weight:800}
.cards{gap:1px;background:#000;border:2px solid #000;max-width:1180px;padding:0;margin-top:0}
.card{border-radius:0;border:0;box-shadow:none;transform:none!important}
.card:hover{background:#EFEFEF}
.icon{background:#E30613;border-radius:0}
.foot{border-top:2px solid #000}`
  },
  {
    id: "hud-sci-fi-fui", no: 51, name: "HUD / Sci-Fi FUI", zh: "HUD / 科幻 FUI",
    cat: "general", status: "active",
    desc: "钢铁侠式抬头显示：1px 细线、霓虹青辉光与等宽字，科幻电影里的操作界面。",
    keywords: ["HUD", "细线", "霓虹青", "等宽字", "科幻"],
    colors: ["#00FFFF", "#0080FF", "#FF0000", "#021018"],
    era: "2010s Sci-Fi", bestFor: "科幻游戏、太空科技、安防监控", avoid: "政府门户、重阅读内容",
    vars: { "--bg": "#021018", "--bg2": "rgba(2,20,28,.6)", "--card": "rgba(2,20,28,.6)", "--fg": "#EAFBFF", "--muted": "#8FC7D8", "--border": "rgba(0,229,255,.45)", "--accent": "#00E5FF", "--accent-fg": "#021018", "--accent2": "#0080FF", "--radius": "0px", "--radius-lg": "0px", "--font": "'JetBrains Mono', Consolas, monospace", "--font-display": "'JetBrains Mono', Consolas, monospace", "--shadow": "0 0 14px rgba(0,229,255,.3)", "--shadow-lg": "0 0 26px rgba(0,229,255,.4)" },
    css: `body.demo{background:radial-gradient(120% 100% at 50% 0%,#03222E 0%,#021018 58%,#000507 100%)}
body.demo::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:8;opacity:.5;background:repeating-linear-gradient(90deg,rgba(0,255,255,.05) 0 1px,transparent 1px 90px),repeating-linear-gradient(0deg,rgba(0,255,255,.04) 0 1px,transparent 1px 90px)}
.top{border-color:rgba(0,255,255,.35)}
.brand{color:#7FF7FF;letter-spacing:.14em}
.nav a{color:#5FB8C9;letter-spacing:.1em;text-transform:uppercase;font-size:11px}
.display{color:#EAFBFF;letter-spacing:.06em;text-shadow:0 0 14px rgba(0,229,255,.7)}
.kicker{color:#00E5FF;letter-spacing:.34em}.kicker::before{background:#00E5FF;height:1px}
.btn{background:rgba(0,229,255,.08);color:#7FF7FF;border:1px solid rgba(0,229,255,.6);letter-spacing:.18em;text-transform:uppercase;box-shadow:0 0 14px rgba(0,229,255,.3),inset 0 0 10px rgba(0,229,255,.12)}
.btn.ghost{color:#FF5A5A;border-color:rgba(255,90,90,.7);box-shadow:0 0 12px rgba(255,90,90,.25)}
.card{position:relative}
.card::before,.card::after{content:"";position:absolute;width:12px;height:12px;border:1.5px solid #00E5FF}
.card::before{top:-1px;left:-1px;border-right:0;border-bottom:0}
.card::after{bottom:-1px;right:-1px;border-left:0;border-top:0}
.icon{background:transparent;border:1px solid #00E5FF;box-shadow:0 0 10px rgba(0,229,255,.35)}
.icon::after{border-color:#7FF7FF}
.stats b{color:#7FF7FF;text-shadow:0 0 12px rgba(0,229,255,.55)}
.foot{letter-spacing:.12em;color:#5FB8C9}`
  },
  {
    id: "pixel-art", no: 52, name: "Pixel Art", zh: "像素艺术",
    cat: "general", status: "active",
    desc: "8-bit 像素字体、硬边框与有限调色板，把网页带回街机厅的复古游戏时代。",
    keywords: ["像素", "8-bit", "街机", "硬边", "复古游戏"],
    colors: ["#1A1C2C", "#FFCD75", "#EF476F", "#41EAD4"],
    era: "1980s Arcade", bestFor: "独立游戏、复古工具、怀旧营销", avoid: "企业 SaaS、摄影类网站",
    vars: { "--bg": "#1A1C2C", "--bg2": "#29366F", "--card": "#333C57", "--fg": "#F4F4F4", "--muted": "#94B0C2", "--border": "#29366F", "--accent": "#41EAD4", "--accent-fg": "#1A1C2C", "--accent2": "#EF476F", "--radius": "0px", "--radius-lg": "0px", "--font": "'Press Start 2P', 'Courier New', monospace", "--font-display": "'Press Start 2P', 'Courier New', monospace", "--shadow": "5px 5px 0 #29366F", "--shadow-lg": "7px 7px 0 #29366F" },
    css: `.top{border-bottom:4px solid #29366F}
.display{font-size:40px;line-height:1.4;text-shadow:3px 3px 0 #29366F;color:#FFCD75;letter-spacing:0}
.lead{font-size:12px;line-height:1.9}
.brand{color:#FFCD75;text-shadow:2px 2px 0 #29366F;font-size:13px}
.logo{border-radius:0;background:#EF476F;box-shadow:3px 3px 0 #29366F}
.nav a{font-size:10px;text-shadow:2px 2px 0 #29366F}
.btn{font-size:10px;text-transform:uppercase;box-shadow:4px 4px 0 #29366F}
.btn.ghost{background:#F4F4F4}
.btn:hover{transform:translate(2px,2px);box-shadow:2px 2px 0 #29366F;filter:none}
.card{border:4px solid #29366F;box-shadow:6px 6px 0 #1A1C2C}
.card h3{font-size:12px;color:#FFCD75;text-transform:uppercase}
.card p{font-size:10px;color:#B5C7D3;line-height:1.8}
.icon{border-radius:0;box-shadow:3px 3px 0 #29366F;background:#EF476F}
.icon::after{border-radius:0;border-width:3px}
.stats b{font-size:18px;color:#41EAD4}
.stats span{font-size:9px}
.foot{border-top:4px solid #29366F;font-size:8px}`
  },
  {
    id: "bento-grids", no: 53, name: "Bento Grids (Legacy)", zh: "便当盒网格（旧版）",
    cat: "general", status: "deprecated",
    desc: "Bento 网格的早期形态：模块化圆角卡片、柔和投影与内容优先的 Apple 式秩序。",
    keywords: ["便当格", "模块化", "柔和投影", "内容优先"],
    colors: ["#F5F5F7", "#FFFFFF", "#1D1D1F", "#0071E3"],
    era: "2020s Apple/Linear", bestFor: "产品特性页、个人站点", avoid: "长文阅读、数据表格",
    vars: { "--bg": "#F5F5F7", "--bg2": "#EDEDF0", "--card": "#FFFFFF", "--fg": "#1D1D1F", "--muted": "#6E6E73", "--border": "#E5E5EA", "--accent": "#0071E3", "--accent-fg": "#FFFFFF", "--accent2": "#5AC8FA", "--radius": "12px", "--radius-lg": "24px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 2px 10px rgba(0,0,0,.05)", "--shadow-lg": "0 16px 36px rgba(0,0,0,.1)" },
    css: `.cards{grid-template-columns:repeat(3,1fr);grid-auto-rows:150px;gap:18px;max-width:1120px}
.card{grid-column:span 1;display:flex;flex-direction:column;justify-content:flex-end}
.card:nth-child(1){grid-column:span 2;grid-row:span 2;justify-content:center}
.kicker{color:#0071E3}.kicker::before{background:#0071E3}
.icon{border-radius:14px}`
  },
  {
    id: "spatial-ui-visionos", no: 55, name: "Spatial UI (VisionOS)", zh: "空间计算 UI（VisionOS）",
    cat: "general", status: "active",
    desc: "VisionOS 的空间玻璃面板：深度模糊、悬浮视窗与目光悬停，为三维空间而生的 UI。",
    keywords: ["空间计算", "毛玻璃", "深度", "悬浮窗", "VisionOS"],
    colors: ["#3A3F5C", "#FFFFFF", "#7DD3FC", "#F9A8D4"],
    era: "2024 Spatial Era", bestFor: "空间计算、VR/AR、沉浸媒体", avoid: "纯文字阅读场景",
    vars: { "--bg": "#23263B", "--bg2": "rgba(255,255,255,.16)", "--card": "rgba(255,255,255,.16)", "--fg": "#FFFFFF", "--muted": "rgba(255,255,255,.72)", "--border": "rgba(255,255,255,.3)", "--accent": "#FFFFFF", "--accent-fg": "#1C2030", "--accent2": "#F9A8D4", "--radius": "18px", "--radius-lg": "26px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 18px 40px rgba(0,0,0,.35)", "--shadow-lg": "0 26px 56px rgba(0,0,0,.45)" },
    css: `body.demo{background:radial-gradient(130% 110% at 20% 0%,#3A3F5C 0%,#23263B 45%,#14161F 100%)}
body.demo::before{content:"";position:fixed;width:480px;height:480px;border-radius:50%;background:radial-gradient(circle,rgba(255,150,190,.4),transparent 70%);filter:blur(60px);top:-120px;left:10%}
body.demo::after{content:"";position:fixed;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(120,180,255,.35),transparent 70%);filter:blur(64px);bottom:-160px;right:6%}
.top,.card,.foot{position:relative;z-index:1}
.card{backdrop-filter:blur(36px) saturate(1.7);-webkit-backdrop-filter:blur(36px) saturate(1.7);border:1px solid rgba(255,255,255,.3);box-shadow:0 22px 48px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.35)}
.btn{background:rgba(255,255,255,.9);border-radius:999px;box-shadow:0 14px 30px rgba(0,0,0,.4)}
.btn.ghost{background:rgba(255,255,255,.18);color:#fff;border:1px solid rgba(255,255,255,.4)}
.icon{background:linear-gradient(135deg,#7DD3FC,#F9A8D4);box-shadow:inset 0 1px 1px rgba(255,255,255,.85)}`
  },
  {
    id: "e-ink-paper", no: 56, name: "E-Ink / Paper", zh: "电子墨水 / 纸质",
    cat: "general", status: "active",
    desc: "纸面质感的慢科技：高对比墨色、无动画的瞬时反馈与阅读优先的排版，安静专注。",
    keywords: ["纸感", "墨水屏", "无动画", "阅读优先", "安静"],
    colors: ["#FDFBF7", "#1A1A1A", "#4A4A4A", "#E0E0DC"],
    era: "2020s Digital Well-being", bestFor: "阅读应用、电子报纸、写作工具", avoid: "游戏、视频、高能量营销",
    vars: { "--bg": "#FDFBF7", "--bg2": "#F4F2EB", "--card": "#FFFFFF", "--fg": "#1A1A1A", "--muted": "#4A4A4A", "--border": "#E0E0DC", "--accent": "#1A1A1A", "--accent-fg": "#FDFBF7", "--accent2": "#8B8677", "--radius": "2px", "--radius-lg": "2px", "--font": "'Playfair Display', Georgia, 'Times New Roman', serif", "--font-display": "'Playfair Display', Georgia, 'Times New Roman', serif", "--shadow": "none", "--shadow-lg": "none" },
    css: `*{transition:none!important;animation:none!important}
.nav a{font-family:var(--font)}
.btn{font-family:var(--font)}
.btn:hover{transform:none;box-shadow:none;filter:none}
.card{transform:none!important}
.card:hover{border-color:#1A1A1A}
.icon{background:#EDEBE3;border:1px solid #D8D6CC}
.icon::after{border-color:#4A4A4A}`
  },
  {
    id: "gen-z-chaos-maximalism", no: 57, name: "Gen Z Chaos / Maximalism", zh: "Z 世代混乱极繁主义",
    cat: "general", status: "active",
    desc: "撞色、贴纸与旋转元素堆出的可控混乱，互联网原生的极繁主义，越乱越上头。",
    keywords: ["混乱", "贴纸", "撞色", "拼贴", "极繁"],
    colors: ["#FF00FF", "#00FF00", "#FFFF00", "#0000FF"],
    era: "2023+ Internet Core", bestFor: "Gen-Z 品牌、音乐人、病毒营销", avoid: "企业、政府、医疗、金融",
    vars: { "--bg": "#FF00A8", "--bg2": "#E536C4", "--card": "#FFFFFF", "--fg": "#111111", "--muted": "#3A3A3A", "--border": "#000000", "--accent": "#00FF00", "--accent-fg": "#00280A", "--accent2": "#00E5FF", "--radius": "0px", "--radius-lg": "0px", "--font": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--shadow": "7px 7px 0 #000000", "--shadow-lg": "9px 9px 0 #000000" },
    css: `body.demo::before{content:"";position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(45deg,rgba(0,255,0,.12) 0 22px,transparent 22px 44px),repeating-linear-gradient(-45deg,rgba(0,0,255,.1) 0 30px,transparent 30px 60px)}
.top,.hero,.cards,.foot{position:relative;z-index:1}
.top{background:#FFFF00;border-bottom:4px solid #000}
.brand{font-weight:700;text-transform:uppercase;transform:rotate(-2deg);color:#000}
.nav a{color:#000;font-weight:700;text-transform:uppercase}
.nav a:nth-child(odd){display:inline-block;transform:rotate(2deg)}
.display{font-weight:700;text-transform:uppercase;color:#fff;text-shadow:5px 5px 0 #000,-2px -2px 0 #00E5FF;transform:rotate(-1.5deg)}
.lead{color:#111;font-weight:600;background:#fff;display:inline;padding:6px 10px;box-shadow:6px 6px 0 #00E5FF;transform:rotate(1deg)}
.kicker{display:none}
.btn{border:4px solid #000;box-shadow:6px 6px 0 #000;font-weight:700;text-transform:uppercase}
.btn.ghost{background:#FF6B6B;color:#fff}
.btn:hover{transform:translate(3px,3px) rotate(-2deg);box-shadow:3px 3px 0 #000;filter:none}
.card{border:4px solid #000}
.card:nth-child(1){transform:rotate(-2deg)}
.card:nth-child(2){transform:rotate(1.6deg)}
.card:nth-child(3){transform:rotate(-1deg)}
.card h3{font-weight:700;text-transform:uppercase}
.icon{background:#7B2FFF;border:3px solid #000;border-radius:0}
.foot{background:#00E5FF;border-top:4px solid #000;font-weight:700;color:#000}
.stats b{font-weight:700;color:#fff;text-shadow:3px 3px 0 #000}`
  },
  {
    id: "biomimetic-organic-2-0", no: 58, name: "Biomimetic / Organic 2.0", zh: "仿生有机 2.0",
    cat: "general", status: "active",
    desc: "会呼吸的界面：细胞状形态、生物荧光与生成式律动，数字生命的有机美学。",
    keywords: ["仿生", "呼吸动画", "生物荧光", "生成艺术", "有机"],
    colors: ["#00FF41", "#FF9999", "#00FFFF", "#03121F"],
    era: "2024+ Generative", bestFor: "生物科技、健康监测、生成艺术平台", avoid: "记账表格、严格企业风",
    vars: { "--bg": "#03121F", "--bg2": "rgba(8,32,48,.62)", "--card": "rgba(8,32,48,.62)", "--fg": "#DFF7EE", "--muted": "#9CC9B8", "--border": "rgba(0,255,65,.28)", "--accent": "#00FF41", "--accent-fg": "#032015", "--accent2": "#00E5FF", "--radius": "20px", "--radius-lg": "30px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 14px 34px rgba(0,20,10,.45)", "--shadow-lg": "0 22px 48px rgba(0,20,10,.55)" },
    css: `body.demo::before{content:"";position:fixed;width:56vw;height:56vw;left:-18vw;top:-24vw;border-radius:52% 48% 60% 40%/55% 45% 55% 45%;background:radial-gradient(circle at 40% 40%,rgba(0,255,65,.34),rgba(255,153,153,.18) 55%,transparent 75%);filter:blur(42px);animation:breathe 4.5s ease-in-out infinite}
@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
.top,.card,.foot{position:relative;z-index:1}
.card{backdrop-filter:blur(12px);border-radius:34px 20px 32px 22px}
.lead{color:#9CC9B8}
.kicker{color:#00FF41}.kicker::before{background:#00FF41}
.btn{background:linear-gradient(120deg,#00FF41,#00E5FF);border-radius:999px;box-shadow:0 0 24px rgba(0,255,65,.4)}
.btn.ghost{background:transparent;color:#00FF41;border-color:rgba(0,255,65,.5)}
.icon{border-radius:58% 42% 55% 45%/52% 60% 40% 48%;background:linear-gradient(135deg,#FF9999,#00FF41 60%,#00E5FF)}
.stats b{color:#00FF41}`
  },
  {
    id: "anti-polish-raw-aesthetic", no: 59, name: "Anti-Polish / Raw Aesthetic", zh: "反精致 / 原始美学",
    cat: "general", status: "active",
    desc: "手绘、纸张肌理与刻意的不完美，拒绝过度修饰的粗粝人味与真实感。",
    keywords: ["手绘", "纸纹", "未完成感", "拼贴", "真实"],
    colors: ["#FAFAF6", "#4A4A44", "#1C1C1A", "#C4A77D"],
    era: "2025+ Anti-Digital", bestFor: "艺术家网站、手作品牌、独立刊物", avoid: "金融、政务、精密 SaaS",
    vars: { "--bg": "#FAFAF6", "--bg2": "#F1F0EA", "--card": "#FFFFFF", "--fg": "#1C1C1A", "--muted": "#4A4A44", "--border": "#1C1C1A", "--accent": "#1C1C1A", "--accent-fg": "#FAFAF6", "--accent2": "#C4A77D", "--radius": "6px", "--radius-lg": "10px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "5px 6px 0 rgba(28,28,26,.85)", "--shadow-lg": "7px 8px 0 rgba(28,28,26,.85)" },
    css: `body.demo::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.55;background:radial-gradient(rgba(90,80,60,.08) 1px,transparent 1.6px);background-size:7px 7px}
.top{border-bottom:2px solid #1C1C1A}
.brand{transform:rotate(-1deg)}
.display{font-weight:900;letter-spacing:-.03em;transform:rotate(-.6deg)}
.kicker{color:#8B5E34;display:inline-block;transform:rotate(-2deg);border-bottom:3px solid #C4A77D}
.kicker::before{display:none}
.btn{box-shadow:3px 3px 0 #C4A77D;transform:rotate(-.5deg)}
.btn.ghost{background:transparent;color:#1C1C1A;border:2px solid #1C1C1A}
.card{border:2px solid #1C1C1A;border-radius:6px 14px 8px 16px}
.card:nth-child(1){transform:rotate(-1.2deg)}
.card:nth-child(2){transform:rotate(1deg)}
.card:nth-child(3){transform:rotate(-.7deg)}
.icon{border-radius:50% 42% 55% 45%;background:#E8E4D8;border:2px solid #1C1C1A}
.foot{border-top:2px solid #1C1C1A}`
  },
  {
    id: "tactile-digital-deformable-ui", no: 60, name: "Tactile Digital / Deformable UI", zh: "触觉数字 / 可形变 UI",
    cat: "general", status: "active",
    desc: "果冻般的按压回弹与材质形变，每个交互都像捏到软糖，Q 弹手感成为主角。",
    keywords: ["果冻按钮", "回弹", "可形变", "Q弹", "物理手感"],
    colors: ["#7CB9FF", "#FF9ECD", "#6D8DFF", "#1E2340"],
    era: "2025+ Tactile Era", bestFor: "移动应用、娱乐、游戏 UI", avoid: "专业后台、无障碍关键场景",
    vars: { "--bg": "#EEF3FF", "--bg2": "#E4EAFB", "--card": "#FFFFFF", "--fg": "#1E2340", "--muted": "#5A6180", "--border": "rgba(120,130,255,.18)", "--accent": "#6D8DFF", "--accent-fg": "#FFFFFF", "--accent2": "#FF9ECD", "--radius": "18px", "--radius-lg": "24px", "--font": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--shadow": "0 14px 30px rgba(90,100,220,.16)", "--shadow-lg": "0 22px 44px rgba(90,100,220,.22)" },
    css: `body.demo{background:linear-gradient(150deg,#EEF3FF,#FDEFF6)}
.card{transition:transform .32s cubic-bezier(.34,1.8,.4,1)}
.card:hover{transform:translateY(-6px) scale(1.02)}
.card:active{transform:scale(.97)}
.icon{border-radius:30% 70% 62% 38%/45% 40% 60% 55%;background:linear-gradient(135deg,#7CB9FF,#FF9ECD);box-shadow:inset 0 3px 6px rgba(255,255,255,.75),inset 0 -5px 9px rgba(90,80,200,.22),0 12px 22px rgba(124,185,255,.35)}
.btn{background:linear-gradient(135deg,#6D8DFF,#B96BFF);box-shadow:0 14px 28px rgba(109,141,255,.4),inset 0 2px 2px rgba(255,255,255,.5);transition:transform .26s cubic-bezier(.34,1.8,.4,1)}
.btn:hover{transform:translateY(-3px) scale(1.04)}
.btn:active{transform:scale(.94)}
.kicker{color:#6D8DFF}.kicker::before{background:#6D8DFF}`
  },
  {
    id: "nature-distilled", no: 61, name: "Nature Distilled", zh: "自然萃取",
    cat: "general", status: "active",
    desc: "陶土、砂砾与橄榄色的手工温度，muted 大地色调里透出可持续的安定感。",
    keywords: ["大地色", "陶土", "温暖", "手作感", "可持续"],
    colors: ["#C67B5C", "#D4C4A8", "#B5651D", "#F5F0E1"],
    era: "2025+ Handmade Warmth", bestFor: "康养品牌、手作商品、有机食品", avoid: "电竞、夜生活、科技公司",
    vars: { "--bg": "#F5F0E1", "--bg2": "#EDE6D3", "--card": "#FDFAF2", "--fg": "#4A3320", "--muted": "#7A6A50", "--border": "#E4DCC8", "--accent": "#B5651D", "--accent-fg": "#FFF7EA", "--accent2": "#8B5E34", "--radius": "10px", "--radius-lg": "18px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 10px 26px rgba(120,90,50,.1)", "--shadow-lg": "0 16px 36px rgba(120,90,50,.14)" },
    css: `body.demo::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.4;background:radial-gradient(rgba(140,110,70,.09) 1px,transparent 1.5px);background-size:8px 8px}
.icon{border-radius:14px 20px 14px 20px;background:linear-gradient(135deg,#C67B5C,#8B5E34)}
.btn.ghost{background:transparent;color:#8B5E34;border:1.5px solid #B5651D}
.kicker{color:#9C6B3C}.kicker::before{background:#9C6B3C}
.stats b{color:#6B7B3C}`
  },
  {
    id: "interactive-cursor-design", no: 62, name: "Interactive Cursor Design", zh: "交互光标设计",
    cat: "general", status: "active",
    desc: "光标成为交互工具：磁性吸附、悬停变形与点击涟漪，让指针移动本身充满反馈。",
    keywords: ["自定义光标", "磁性吸附", "悬停变形", "跟随", "反馈"],
    colors: ["#0E0F13", "#4F8CFF", "#7FB0FF", "#9DB4D8"],
    era: "2025+ Interactive", bestFor: "创意机构、互动体验、作品集", avoid: "移动端为主、表单密集页面",
    vars: { "--bg": "#0E0F13", "--bg2": "#12141A", "--card": "#15171E", "--fg": "#F2F2F2", "--muted": "#9AA3B5", "--border": "#262A36", "--accent": "#4F8CFF", "--accent-fg": "#06122E", "--accent2": "#7FB0FF", "--radius": "16px", "--radius-lg": "18px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 10px 26px rgba(0,0,0,.4)", "--shadow-lg": "0 18px 40px rgba(0,0,0,.5)" },
    css: `.card{transition:transform .25s cubic-bezier(.2,.8,.3,1),border-color .25s}
.card:hover{transform:scale(1.035);border-color:#4F8CFF}
.icon{border-radius:50%;transition:box-shadow .3s,transform .3s}
.card:hover .icon{transform:scale(1.12);box-shadow:0 0 0 10px rgba(79,140,255,.18)}
.btn{transition:transform .2s cubic-bezier(.2,.8,.3,1)}
.btn:hover{transform:scale(1.07)}
.btn.ghost{background:transparent;color:#9DB4D8;border-color:#333B4C}
.kicker{color:#4F8CFF}.kicker::before{background:#4F8CFF}
.stats b{color:#7FB0FF}`
  },
  {
    id: "voice-first-multimodal", no: 63, name: "Voice-First Multimodal", zh: "语音优先多模态",
    cat: "general", status: "active",
    desc: "声波即界面：聆听脉冲、说话动画与极简操作，为解放双手而设计的对话式体验。",
    keywords: ["语音", "声波", "多模态", "免提", "聆听状态"],
    colors: ["#6B8FAF", "#9B8FBB", "#F7F9FB", "#4A7B5E"],
    era: "2025+ Voice Era", bestFor: "语音助手、无障碍应用、智能家居", avoid: "纯视觉内容、复杂表单",
    vars: { "--bg": "#F7F9FB", "--bg2": "#EDF2F6", "--card": "#FFFFFF", "--fg": "#22303E", "--muted": "#5F7182", "--border": "#E3E9EF", "--accent": "#5F87A8", "--accent-fg": "#FFFFFF", "--accent2": "#9B8FBB", "--radius": "14px", "--radius-lg": "20px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 10px 24px rgba(90,130,160,.1)", "--shadow-lg": "0 16px 36px rgba(90,130,160,.14)" },
    css: `.card::after{content:"";display:block;height:4px;margin-top:14px;border-radius:99px;background:repeating-linear-gradient(90deg,#BFD4E2 0 5px,transparent 5px 10px)}
.icon{border-radius:50%}
.stats b{color:#4A7B5E}
.kicker{color:#6B8FAF}.kicker::before{background:#6B8FAF}`
  },
  {
    id: "3d-product-preview", no: 64, name: "3D Product Preview", zh: "3D 商品预览",
    cat: "general", status: "active",
    desc: "360° 旋转、可拖拽缩放的商品三维视图，把「上手感受」搬进电商详情页。",
    keywords: ["3D 预览", "360 度", "可拖拽", "商品建模", "电商"],
    colors: ["#2E5BFF", "#F2F4F8", "#7E96D8", "#141821"],
    era: "2025+ E-commerce 3D", bestFor: "电商、家具、潮玩与数码产品页", avoid: "博客、内容资讯站",
    vars: { "--bg": "#F2F4F8", "--bg2": "#E8EBF2", "--card": "#FFFFFF", "--fg": "#141821", "--muted": "#5A6478", "--border": "#E2E6EE", "--accent": "#2E5BFF", "--accent-fg": "#FFFFFF", "--accent2": "#7E96D8", "--radius": "14px", "--radius-lg": "18px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 16px 34px rgba(20,30,60,.12)", "--shadow-lg": "0 24px 48px rgba(20,30,60,.18)" },
    css: `.icon{width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff 0 12%,#C9D6F2 30%,#7E96D8 68%,#5470B8 100%);box-shadow:0 18px 30px rgba(70,100,190,.35),inset 0 2px 3px rgba(255,255,255,.9);animation:spin3d 7s linear infinite}
@keyframes spin3d{from{transform:rotate(0)}to{transform:rotate(360deg)}}
.btn{border-radius:999px}
.kicker{color:#2E5BFF}.kicker::before{background:#2E5BFF}
.stats b{color:#2E5BFF}`
  },
  {
    id: "chromatic-aberration-rgb-split", no: 67, name: "Chromatic Aberration / RGB Split", zh: "色差 / RGB 分离",
    cat: "general", status: "supplemental",
    desc: "红蓝通道错位形成的色彩故障感，VHS 失真与镜头色差，数字错误的美学再利用。",
    keywords: ["RGB 分离", "色差", "故障", "VHS", "镜头色散"],
    colors: ["#FF003C", "#00DCFF", "#0A0A0C", "#EDEDF2"],
    era: "2020s Retro-Tech", bestFor: "音乐、夜生活、游戏与视频平台", avoid: "医疗、金融、无障碍关键页",
    vars: { "--bg": "#0A0A0C", "--bg2": "#101014", "--card": "#101014", "--fg": "#EDEDF2", "--muted": "#A8A8BC", "--border": "#232330", "--accent": "#16161C", "--accent-fg": "#EDEDF2", "--accent2": "#00DCFF", "--radius": "6px", "--radius-lg": "10px", "--font": "'JetBrains Mono', Consolas, monospace", "--font-display": "'JetBrains Mono', Consolas, monospace", "--shadow": "-4px 0 0 rgba(255,0,60,.2), 4px 0 0 rgba(0,220,255,.2)", "--shadow-lg": "-6px 0 0 rgba(255,0,60,.3), 6px 0 0 rgba(0,220,255,.3)" },
    css: `.display{color:#F2F2F7;text-shadow:-3px 0 rgba(255,0,60,.7),3px 0 rgba(0,220,255,.7)}
.kicker{color:#FF3B5C}.kicker::before{background:#00DCFF}
.card{box-shadow:-4px 0 0 rgba(255,0,60,.2),4px 0 0 rgba(0,220,255,.2)}
.btn{box-shadow:-3px 0 0 rgba(255,0,60,.45),3px 0 0 rgba(0,220,255,.45)}
.btn.ghost{color:#00DCFF}
.icon{background:linear-gradient(90deg,#FF003C 33%,#00FF41 33% 66%,#00DCFF 66%)}
.stats b{color:#fff;text-shadow:-2px 0 rgba(255,0,60,.75),2px 0 rgba(0,220,255,.75)}`
  },
  {
    id: "vintage-analog-retro-film", no: 68, name: "Vintage Analog / Retro Film", zh: "复古胶片 / 老式模拟",
    cat: "general", status: "active",
    desc: "胶片颗粒、暖褪色与漏光晕影，宝丽来式的 analog 怀旧，把时光洗进像素里。",
    keywords: ["胶片颗粒", "漏光", "暖褪色", "宝丽来", "怀旧"],
    colors: ["#F5E6C8", "#D4A574", "#4A7B7C", "#E8B4B8"],
    era: "1970s-90s Analog Revival", bestFor: "摄影、黑胶、咖啡馆与复古时尚", avoid: "现代科技 SaaS、儿童应用",
    vars: { "--bg": "#F1E5CC", "--bg2": "#EADCC0", "--card": "#FBF3E0", "--fg": "#46362A", "--muted": "#6B5844", "--border": "#DECBA5", "--accent": "#8B5E34", "--accent-fg": "#F5EBD8", "--accent2": "#D4A574", "--radius": "8px", "--radius-lg": "10px", "--font": "'Playfair Display', Georgia, 'Times New Roman', serif", "--font-display": "'Playfair Display', Georgia, 'Times New Roman', serif", "--shadow": "0 12px 26px rgba(110,85,45,.16)", "--shadow-lg": "0 18px 38px rgba(110,85,45,.22)" },
    css: `body.demo::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.5;background:radial-gradient(rgba(120,90,40,.1) 1px,transparent 1.5px);background-size:6px 6px}
body.demo::after{content:"";position:fixed;top:-10%;right:-8%;width:44vw;height:60vw;pointer-events:none;background:radial-gradient(closest-side,rgba(255,180,90,.35),transparent 72%);filter:blur(30px)}
.top,.hero,.cards,.foot{position:relative;z-index:1}
.brand{color:#5A4530}
.nav a{color:#7A6248}
.lead{color:#6B5844}
.kicker{color:#9C6B3C;letter-spacing:.2em}
.card:nth-child(2){transform:rotate(.8deg)}
.icon{background:linear-gradient(135deg,#E8B4B8,#B5838D);filter:sepia(.25) saturate(.9)}
.stats b{color:#8B5E34}
.foot{border-color:#D9C9A6;color:#8A745A}`
  }
];

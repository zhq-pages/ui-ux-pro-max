window.STYLES_P3 = [
  {
    id: "hero-centric-design",
    no: 20,
    name: "Hero-Centric Design",
    zh: "英雄式落地页",
    cat: "landing",
    status: "deprecated",
    desc: "满屏渐变 Hero 承载震撼大标题与发光 CTA，滚动渐显与微视差营造仪式感，首屏即讲清价值主张，适合产品发布页与 SaaS 官网首屏。",
    keywords: ["满屏Hero", "高对比CTA", "渐变背景", "滚动渐显", "价值主张"],
    colors: ["#2563EB", "#1D4ED8", "#7C3AED", "#FFFFFF", "#F8FAFC", "#0F172A"],
    era: "2020s Modern",
    bestFor: "产品发布页与 SaaS 官网",
    avoid: "复杂导航与数据密集应用",
    vars: {
      "--bg": "#FFFFFF", "--bg2": "#F8FAFC", "--card": "#FFFFFF",
      "--fg": "#0F172A", "--muted": "#64748B", "--border": "#E2E8F0",
      "--accent": "#2563EB", "--accent-fg": "#FFFFFF", "--accent2": "#7C3AED",
      "--radius": "12px", "--radius-lg": "20px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif",
      "--shadow": "0 4px 12px rgba(15, 23, 42, 0.08)", "--shadow-lg": "0 24px 48px rgba(15, 23, 42, 0.16)"
    },
    css: `.hero { min-height: 92vh; justify-content: center; text-align: center; background: radial-gradient(120% 90% at 50% 0%, rgba(124, 58, 237, 0.16), transparent 60%), linear-gradient(180deg, #EFF4FF 0%, #FFFFFF 80%); }
.display { letter-spacing: -0.03em; }
.cta { box-shadow: 0 0 0 6px rgba(37, 99, 235, 0.14), 0 12px 28px rgba(37, 99, 235, 0.40); animation: p3-hero-glow 2.8s ease-in-out infinite; }
@keyframes p3-hero-glow { 0%, 100% { box-shadow: 0 0 0 6px rgba(37, 99, 235, 0.14), 0 12px 28px rgba(37, 99, 235, 0.40); } 50% { box-shadow: 0 0 0 12px rgba(37, 99, 235, 0.08), 0 16px 40px rgba(37, 99, 235, 0.55); } }`
  },
  {
    id: "conversion-optimized",
    no: 21,
    name: "Conversion-Optimized",
    zh: "转化优化型落地页",
    cat: "landing",
    status: "deprecated",
    desc: "以单一 CTA 与表单卡片为绝对主角，输入聚焦态与信任徽章降低犹豫，紧迫感文案配合成功反馈，为注册与下单持续提升转化。",
    keywords: ["转化优先", "表单聚焦", "信任徽章", "紧迫感", "单一CTA"],
    colors: ["#2563EB", "#22C55E", "#EF4444", "#FFFFFF", "#F8FAFC", "#0F172A"],
    era: "2020s Modern",
    bestFor: "试用注册与电商转化页",
    avoid: "复杂功能说明与技术文档",
    vars: {
      "--bg": "#FFFFFF", "--bg2": "#F8FAFC", "--card": "#FFFFFF",
      "--fg": "#0F172A", "--muted": "#64748B", "--border": "#E2E8F0",
      "--accent": "#2563EB", "--accent-fg": "#FFFFFF", "--accent2": "#22C55E",
      "--radius": "10px", "--radius-lg": "16px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Inter', system-ui, sans-serif",
      "--shadow": "0 4px 14px rgba(15, 23, 42, 0.08)", "--shadow-lg": "0 16px 40px rgba(15, 23, 42, 0.14)"
    },
    css: `.kicker { color: #B91C1C; background: #FEF2F2; border: 1px solid rgba(239, 68, 68, 0.35); }
.hero { text-align: center; }
.cta { width: 100%; max-width: 460px; margin-left: auto; margin-right: auto; }
.card { border: 1px solid #E2E8F0; }
.card:first-child { border: 2px solid #2563EB; position: relative; }
.card:first-child::after { content: "最受欢迎"; position: absolute; top: -12px; right: 16px; background: #22C55E; color: #FFFFFF; font-size: 12px; font-weight: 700; padding: 2px 12px; border-radius: 9999px; }
.foot::before { content: "✓ 30天退款保证 · ✓ SSL 加密 · ✓ 12,000+ 团队在用"; display: block; color: #16A34A; font-weight: 600; margin-bottom: 10px; }`
  },
  {
    id: "feature-rich-showcase",
    no: 22,
    name: "Feature-Rich Showcase",
    zh: "功能丰富展示页",
    cat: "landing",
    status: "deprecated",
    desc: "三卡功能网格配合图标微动效与悬停抬升，交替分区讲述从问题到方案的收益，信息量大而层次清晰，适合企业级产品功能展示。",
    keywords: ["功能网格", "三卡布局", "悬停抬升", "图标动效", "对比分区"],
    colors: ["#3B82F6", "#8B5CF6", "#10B981", "#F59E0B", "#FFFFFF", "#111827"],
    era: "2020s Modern",
    bestFor: "企业级产品功能展示页",
    avoid: "功能单一的简单产品页",
    vars: {
      "--bg": "#FFFFFF", "--bg2": "#F8FAFC", "--card": "#FFFFFF",
      "--fg": "#111827", "--muted": "#6B7280", "--border": "#E5E7EB",
      "--accent": "#3B82F6", "--accent-fg": "#FFFFFF", "--accent2": "#8B5CF6",
      "--radius": "12px", "--radius-lg": "16px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif",
      "--shadow": "0 6px 16px rgba(17, 24, 39, 0.08)", "--shadow-lg": "0 20px 44px rgba(17, 24, 39, 0.14)"
    },
    css: `.cards { grid-template-columns: repeat(3, 1fr); }
.card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
.card:hover { transform: translateY(-4px); box-shadow: 0 16px 32px rgba(17, 24, 39, 0.12); }
.card:nth-child(1) .icon { background: #DBEAFE; color: #3B82F6; }
.card:nth-child(2) .icon { background: #EDE9FE; color: #8B5CF6; }
.card:nth-child(3) .icon { background: #D1FAE5; color: #10B981; }`
  },
  {
    id: "minimal-and-direct",
    no: 23,
    name: "Minimal & Direct",
    zh: "极简直接型落地页",
    cat: "landing",
    status: "deprecated",
    desc: "单栏窄幅排版，大量留白与直白文案，只保留一个 CTA 与干净的字体层级，页面轻盈加载极快，适合独立产品与咨询服务落地页。",
    keywords: ["单栏窄幅", "大量留白", "极简文案", "单一CTA", "轻量快速"],
    colors: ["#FFFFFF", "#FAFAFA", "#1A1A1A", "#737373", "#2563EB"],
    era: "2020s Modern",
    bestFor: "独立产品与咨询服务页",
    avoid: "功能繁多的复杂产品页",
    vars: {
      "--bg": "#FFFFFF", "--bg2": "#FAFAFA", "--card": "#FFFFFF",
      "--fg": "#1A1A1A", "--muted": "#737373", "--border": "#E5E5E5",
      "--accent": "#1A1A1A", "--accent-fg": "#FFFFFF", "--accent2": "#2563EB",
      "--radius": "4px", "--radius-lg": "8px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Inter', system-ui, sans-serif",
      "--shadow": "none", "--shadow-lg": "none"
    },
    css: `.hero, .cards, .stats, .foot { max-width: 680px; margin-left: auto; margin-right: auto; }
.hero { text-align: center; }
.lead { font-size: 19px; line-height: 1.7; }
.cta { border-radius: 9999px; padding-left: 40px; padding-right: 40px; }
.card { box-shadow: none; border: 1px solid #E5E5E5; border-radius: 0; }`
  },
  {
    id: "social-proof-focused",
    no: 24,
    name: "Social Proof-Focused",
    zh: "社会证明型落地页",
    cat: "landing",
    status: "deprecated",
    desc: "客户 Logo 墙、五星评分与数字计数构建信任场，评价卡片带头像轮播，用他人之声证明实力，适合成熟品牌与 B2B 转化页。",
    keywords: ["Logo墙", "五星评价", "数据计数", "案例背书", "信任感"],
    colors: ["#2563EB", "#16A34A", "#FBBF24", "#F9FAFB", "#FFFFFF", "#111827"],
    era: "2020s Modern",
    bestFor: "成熟品牌与 B2B 转化页",
    avoid: "尚无用户案例的早期产品",
    vars: {
      "--bg": "#FFFFFF", "--bg2": "#F9FAFB", "--card": "#FFFFFF",
      "--fg": "#111827", "--muted": "#6B7280", "--border": "#E5E7EB",
      "--accent": "#2563EB", "--accent-fg": "#FFFFFF", "--accent2": "#16A34A",
      "--radius": "12px", "--radius-lg": "16px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Inter', system-ui, sans-serif",
      "--shadow": "0 4px 12px rgba(17, 24, 39, 0.07)", "--shadow-lg": "0 18px 40px rgba(17, 24, 39, 0.12)"
    },
    css: `.hero { text-align: center; }
.hero::after { content: "TRUSTED BY — ACME · NOVA · HEXA · PULSE · ORBIT · KITE"; display: block; margin-top: 28px; font-size: 12px; font-weight: 700; letter-spacing: 0.22em; color: #9CA3AF; }
.card { border-top: 4px solid #2563EB; }
.card:nth-child(2) { border-top-color: #16A34A; }
.card:nth-child(3) { border-top-color: #FBBF24; }
.card::after { content: "★★★★★"; display: block; margin-top: 12px; color: #FBBF24; letter-spacing: 3px; }`
  },
  {
    id: "interactive-product-demo",
    no: 25,
    name: "Interactive Product Demo",
    zh: "互动演示型落地页",
    cat: "landing",
    status: "deprecated",
    desc: "内嵌产品演示与编号步骤引导，悬停即揭示功能细节，配合播放按钮与截图轮播，让访客上手前先体验产品，适合工具类软件平台。",
    keywords: ["产品演示", "步骤引导", "悬停揭示", "播放按钮", "交互体验"],
    colors: ["#3B82F6", "#6366F1", "#22D3EE", "#0F172A", "#F8FAFC"],
    era: "2020s Modern",
    bestFor: "工具类产品演示页",
    avoid: "非数字化产品与咨询服务",
    vars: {
      "--bg": "#FFFFFF", "--bg2": "#F8FAFC", "--card": "#FFFFFF",
      "--fg": "#0F172A", "--muted": "#64748B", "--border": "#E2E8F0",
      "--accent": "#3B82F6", "--accent-fg": "#FFFFFF", "--accent2": "#22D3EE",
      "--radius": "14px", "--radius-lg": "20px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif",
      "--shadow": "0 6px 18px rgba(15, 23, 42, 0.10)", "--shadow-lg": "0 24px 48px rgba(15, 23, 42, 0.16)"
    },
    css: `.hero { text-align: center; }
.cards { counter-reset: p3step; }
.card { counter-increment: p3step; position: relative; padding-top: 36px; }
.card::before { content: counter(p3step); position: absolute; top: -18px; left: 50%; transform: translateX(-50%); width: 36px; height: 36px; border-radius: 9999px; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #3B82F6, #22D3EE); color: #FFFFFF; font-weight: 700; box-shadow: 0 8px 18px rgba(59, 130, 246, 0.35); }
.card::after { content: "观看演示 →"; display: inline-block; margin-top: 14px; color: #3B82F6; font-weight: 600; }
.icon { transition: transform 0.3s ease; }
.card:hover .icon { transform: scale(1.1); }`
  },
  {
    id: "trust-and-authority",
    no: 26,
    name: "Trust & Authority",
    zh: "信任权威型落地页",
    cat: "landing",
    status: "deprecated",
    desc: "认证徽章、安全标识与金色点缀构筑权威感，指标卡注明来源增强可信度，蓝灰基调冷静专业，适合医疗金融与企业软件落地页。",
    keywords: ["认证徽章", "安全合规", "金色点缀", "数据实证", "权威专业"],
    colors: ["#1E40AF", "#059669", "#F59E0B", "#F8FAFC", "#334155", "#FFFFFF"],
    era: "2020s Modern",
    bestFor: "医疗金融等权威行业页",
    avoid: "娱乐化与社交优先的产品",
    vars: {
      "--bg": "#FFFFFF", "--bg2": "#F8FAFC", "--card": "#FFFFFF",
      "--fg": "#1E293B", "--muted": "#64748B", "--border": "#CBD5E1",
      "--accent": "#1E40AF", "--accent-fg": "#FFFFFF", "--accent2": "#F59E0B",
      "--radius": "8px", "--radius-lg": "12px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Playfair Display', Georgia, 'Times New Roman', serif",
      "--shadow": "0 4px 10px rgba(30, 64, 175, 0.08)", "--shadow-lg": "0 16px 36px rgba(30, 64, 175, 0.14)"
    },
    css: `.kicker { color: #B45309; background: #FFFBEB; border: 1px solid rgba(245, 158, 11, 0.45); }
.card { border: 1px solid #CBD5E1; border-top: 3px solid #1E40AF; }
.card:nth-child(1)::after { content: "ISO 27001 认证"; display: block; margin-top: 12px; color: #B45309; font-weight: 700; font-size: 13px; }
.card:nth-child(2)::after { content: "SOC 2 Type II"; display: block; margin-top: 12px; color: #B45309; font-weight: 700; font-size: 13px; }
.card:nth-child(3)::after { content: "GDPR 合规"; display: block; margin-top: 12px; color: #B45309; font-weight: 700; font-size: 13px; }
.stat { color: #1E40AF; }`
  },
  {
    id: "storytelling-driven",
    no: 27,
    name: "Storytelling-Driven",
    zh: "叙事驱动型落地页",
    cat: "landing",
    status: "deprecated",
    desc: "章节编号与渐变分隔引导滚动叙事，情感化配色随情节推进层层展开，视差与渐显让品牌旅程徐徐展开，适合使命型与生活方式品牌。",
    keywords: ["章节叙事", "渐变分隔", "情感配色", "视差滚动", "品牌旅程"],
    colors: ["#6D28D9", "#F97316", "#EC4899", "#1E1B4B", "#FFF7ED"],
    era: "2020s Modern",
    bestFor: "品牌故事与使命型产品",
    avoid: "纯技术型传统企业软件",
    vars: {
      "--bg": "#FFF9F2", "--bg2": "#FFF1E4", "--card": "#FFFFFF",
      "--fg": "#1E1B4B", "--muted": "#6B6480", "--border": "#EADFD2",
      "--accent": "#6D28D9", "--accent-fg": "#FFFFFF", "--accent2": "#F97316",
      "--radius": "14px", "--radius-lg": "24px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Playfair Display', Georgia, 'Times New Roman', serif",
      "--shadow": "0 8px 20px rgba(30, 27, 75, 0.10)", "--shadow-lg": "0 24px 50px rgba(30, 27, 75, 0.18)"
    },
    css: `.hero { background: linear-gradient(180deg, #FFF9F2 0%, #FFFFFF 85%); }
.cards { counter-reset: p3ch; }
.card { counter-increment: p3ch; }
.card::before { content: "第 " counter(p3ch) " 章"; display: block; margin-bottom: 10px; color: #EC4899; font-weight: 700; letter-spacing: 0.12em; }
.foot { position: relative; padding-top: 28px; }
.foot::before { content: ""; position: absolute; top: 0; left: 20%; right: 20%; height: 2px; background: linear-gradient(90deg, transparent, #6D28D9, #EC4899, #F97316, transparent); }`
  },
  {
    id: "bauhaus",
    no: 69,
    name: "Bauhaus (包豪斯)",
    zh: "包豪斯",
    cat: "mobile",
    status: "active",
    desc: "几何色块、三原色与 4px 硬偏移阴影构成的海报式界面，机械按压反馈，功能与形式统一。",
    keywords: ["几何", "三原色", "硬阴影", "构成主义", "海报感"],
    colors: ["#D02020", "#1040C0", "#F0C020", "#F0F0F0", "#121212"],
    era: "1919 Bauhaus Movement",
    bestFor: "个性化移动应用、引导流程、品牌页",
    avoid: "企业仪表盘、数据密集与保守行业",
    vars: {
      "--bg": "#F0F0F0", "--bg2": "#E0E0E0", "--card": "#F0F0F0",
      "--fg": "#121212", "--muted": "#525252", "--border": "#121212",
      "--accent": "#D02020", "--accent-fg": "#FFFFFF", "--accent2": "#1040C0",
      "--radius": "0px", "--radius-lg": "0px",
      "--font": "'Space Grotesk', 'IBM Plex Sans', sans-serif",
      "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif",
      "--shadow": "4px 4px 0 0 #121212", "--shadow-lg": "6px 6px 0 0 #121212"
    },
    css: `.phone{border-radius:0;border-color:#121212;box-shadow:12px 12px 0 #121212}
.notch{border-radius:0;width:120px}
.app-title{font-weight:700;text-transform:uppercase;letter-spacing:-.02em}
.avatar{border-radius:0;border:2px solid #121212;background:#F0C020}
.balance{background:#D02020;color:#fff;border:2px solid #121212;border-radius:0;box-shadow:5px 5px 0 #121212}
.balance b{font-weight:700}
.mini i{border-radius:0;background:rgba(255,255,255,.85)}
.q{background:#F0F0F0;border:2px solid #121212;border-radius:0;box-shadow:4px 4px 0 #121212}
.q i{border-radius:0;background:#1040C0;border:2px solid #121212}
.q small{color:#121212;font-weight:700}
.list{background:#F0F0F0;border:2px solid #121212;border-radius:0;box-shadow:4px 4px 0 #121212}
.row+.row{border-top:2px solid #121212}
.row .ic{border:2px solid #121212;border-radius:0;background:#F0C020}
.row b{font-weight:700}
.tabbar{background:#F0F0F0;border-top:2px solid #121212}
.tab{color:#121212;font-weight:600}
.tab::before{border:2px solid #121212;border-radius:0;background:#F0F0F0}
.tab.on{color:#D02020;font-weight:700}
.tab.on::before{background:#F0C020}`
  },
  {
    id: "minimalist-monochrome",
    no: 70,
    name: "Minimalist Monochrome",
    zh: "极简单色",
    cat: "mobile",
    status: "supplemental",
    desc: "纯黑白编辑式排版，零圆角与 4px 黑色分隔线撑起版面骨架，衬线大标题配纸张噪点，点按即时反色，口袋里的高级杂志。",
    keywords: ["黑白", "编辑排版", "零圆角", "硬分隔线", "衬线标题"],
    colors: ["#000000", "#FFFFFF", "#F5F5F5", "#525252", "#E5E5E5"],
    era: "2020s Editorial Mobile",
    bestFor: "奢侈品电商与编辑类应用",
    avoid: "娱乐应用与活泼消费品牌",
    vars: {
      "--bg": "#FFFFFF", "--bg2": "#F5F5F5", "--card": "#FFFFFF",
      "--fg": "#000000", "--muted": "#525252", "--border": "#000000",
      "--accent": "#000000", "--accent-fg": "#FFFFFF", "--accent2": "#525252",
      "--radius": "0px", "--radius-lg": "0px",
      "--font": "'Playfair Display', Georgia, 'Times New Roman', serif",
      "--font-display": "'Playfair Display', Georgia, 'Times New Roman', serif",
      "--shadow": "none", "--shadow-lg": "none"
    },
    css: `.scr { background-image: repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.02) 0 1px, transparent 1px 3px); }
.appbar { border-bottom: 4px solid #000000; border-radius: 0; background: #FFFFFF; }
.list { border-top: 4px solid #000000; }
.balance { background: #FFFFFF; border: 0; border-radius: 0; box-shadow: none; padding-left: 0; }
.row { border-radius: 0; box-shadow: none; }
.row:active { background: #000000; color: #FFFFFF; transition: none; }
.row:active .tt, .row:active .ic { color: #FFFFFF; }
.tab.on { color: #000000; }
.tab.on::before { background: #000000; }`
  },
  {
    id: "modern-dark-cinema-mobile",
    no: 71,
    name: "Modern Dark (Cinema Mobile)",
    zh: "现代深色影院",
    cat: "mobile",
    status: "supplemental",
    desc: "深空黑基底上靛蓝光晕缓慢漂浮，毛玻璃导航与弹簧动效营造影院级氛围，微弱边光划分层级，适合开发者工具与金融仪表。",
    keywords: ["深空黑", "靛蓝光晕", "毛玻璃", "氛围光", "影院感"],
    colors: ["#5E6AD2", "#050506", "#0A0A0C", "#EDEDEF", "#8A8F98"],
    era: "2020s Cinematic Mobile",
    bestFor: "开发者工具与金融仪表盘",
    avoid: "儿童应用与需要暖感的场景",
    vars: {
      "--bg": "#050506", "--bg2": "#020203", "--card": "#0A0A0C",
      "--fg": "#EDEDEF", "--muted": "#8A8F98", "--border": "rgba(255, 255, 255, 0.08)",
      "--accent": "#5E6AD2", "--accent-fg": "#FFFFFF", "--accent2": "#8B93F8",
      "--radius": "16px", "--radius-lg": "20px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Inter', system-ui, sans-serif",
      "--shadow": "0 8px 24px rgba(0, 0, 0, 0.55)", "--shadow-lg": "0 20px 48px rgba(0, 0, 0, 0.65)"
    },
    css: `.scr { position: relative; overflow: hidden; background: linear-gradient(180deg, #0A0A0F 0%, #020203 100%); }
.scr::before { content: ""; position: absolute; top: -30%; left: -20%; right: -20%; height: 55%; background: radial-gradient(closest-side, rgba(94, 106, 210, 0.30), transparent); filter: blur(28px); pointer-events: none; animation: p3-ambient 9s ease-in-out infinite alternate; }
@keyframes p3-ambient { from { transform: translateX(-4%); } to { transform: translateX(5%); } }
.appbar { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255, 255, 255, 0.08); }
.balance { background: linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.02)); border: 1px solid rgba(255, 255, 255, 0.08); }
.q { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.08); }
.q:active { transform: scale(0.97); }
.tab.on { color: #A5ACF5; }`
  },
  {
    id: "saas-mobile-high-tech-boutique",
    no: 72,
    name: "SaaS Mobile (High-Tech Boutique)",
    zh: "SaaS 移动精品",
    cat: "mobile",
    status: "supplemental",
    desc: "电蓝渐变按钮与弹簧动效带来轻盈节奏，玻璃导航与错落入场强化精品感，数据卡片清晰有序，适合 B2B SaaS 与金融科技移动端。",
    keywords: ["电蓝渐变", "弹簧动效", "玻璃导航", "数据卡片", "精品感"],
    colors: ["#0052FF", "#4D7CFF", "#FFFFFF", "#FAFAFA", "#0F172A", "#E2E8F0"],
    era: "2020s SaaS Mobile",
    bestFor: "B2B SaaS 与金融科技应用",
    avoid: "儿童娱乐与重装饰生活应用",
    vars: {
      "--bg": "#FAFAFA", "--bg2": "#F1F5F9", "--card": "#FFFFFF",
      "--fg": "#0F172A", "--muted": "#64748B", "--border": "#E2E8F0",
      "--accent": "#0052FF", "--accent-fg": "#FFFFFF", "--accent2": "#4D7CFF",
      "--radius": "12px", "--radius-lg": "16px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif",
      "--shadow": "0 4px 12px rgba(15, 23, 42, 0.06)", "--shadow-lg": "0 16px 36px rgba(0, 82, 255, 0.14)"
    },
    css: `.app-title { background: linear-gradient(90deg, #0052FF, #4D7CFF); -webkit-background-clip: text; background-clip: text; color: transparent; }
.balance { border: 1px solid #E2E8F0; box-shadow: 0 10px 26px rgba(0, 82, 255, 0.10); }
.q { transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1); }
.q:active { transform: scale(0.94); }
.row .ic { background: linear-gradient(135deg, #EAF0FF, #F5F8FF); color: #0052FF; }
.tab.on { color: #0052FF; }
.tab.on::before { background: linear-gradient(90deg, #0052FF, #4D7CFF); }`
  },
  {
    id: "terminal-cli-mobile",
    no: 73,
    name: "Terminal CLI (Mobile)",
    zh: "终端命令行",
    cat: "mobile",
    status: "supplemental",
    desc: "纯黑屏上矩阵绿字符与闪烁光标流动，ASCII 边框与扫描线营造终端氛围，按下即时反色干脆利落，适合开发者与极客向应用。",
    keywords: ["矩阵绿", "等宽字体", "光标闪烁", "扫描线", "黑客终端"],
    colors: ["#33FF00", "#050505", "#FFB000", "#1A3D1A", "#FF3333"],
    era: "Retro-Future 1980s–2020s",
    bestFor: "开发者工具与极客社区应用",
    avoid: "大众消费与健康类应用",
    vars: {
      "--bg": "#050505", "--bg2": "#020402", "--card": "#0A0F0A",
      "--fg": "#33FF00", "--muted": "#3F9A35", "--border": "#33FF00",
      "--accent": "#33FF00", "--accent-fg": "#050505", "--accent2": "#FFB000",
      "--radius": "0px", "--radius-lg": "0px",
      "--font": "'JetBrains Mono', Consolas, monospace",
      "--font-display": "'JetBrains Mono', Consolas, monospace",
      "--shadow": "0 0 12px rgba(51, 255, 0, 0.25)", "--shadow-lg": "0 0 24px rgba(51, 255, 0, 0.35)"
    },
    css: `.scr { position: relative; background: #050505; }
.scr::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(0deg, rgba(51, 255, 0, 0.05) 0 1px, transparent 1px 3px); pointer-events: none; }
.appbar { background: transparent; border-bottom: 1px solid #33FF00; border-radius: 0; }
.app-title::before { content: "> "; }
.app-title::after { content: "▮"; margin-left: 4px; animation: p3-blink 1s steps(2, start) infinite; }
@keyframes p3-blink { 50% { opacity: 0; } }
.balance { background: transparent; border: 1px solid #33FF00; border-radius: 0; box-shadow: inset 0 0 16px rgba(51, 255, 0, 0.15); }
.row { background: transparent; border: 1px solid #1A3D1A; border-radius: 0; }
.row .ic { background: transparent; color: #FFB000; border: 1px solid #33FF00; border-radius: 0; }
.row:active { background: #33FF00; color: #050505; transition: none; }
.tab.on { color: #33FF00; }`
  },
  {
    id: "kinetic-brutalism-mobile",
    no: 74,
    name: "Kinetic Brutalism (Mobile)",
    zh: "动态粗野主义",
    cat: "mobile",
    status: "supplemental",
    desc: "酸性黄与超大写标题冲撞出街头张力，无限跑马灯与滚动视差注入动能，卡片点按瞬间色块淹没，街头杂志气质，适合潮流文化品牌。",
    keywords: ["酸性黄", "跑马灯", "超大写标题", "滚动视差", "街头感"],
    colors: ["#DFE104", "#09090B", "#FAFAFA", "#A1A1AA", "#3F3F46"],
    era: "2020s Mobile Brutalism",
    bestFor: "潮流品牌与文化音乐平台",
    avoid: "医疗金融等需要沉稳的场景",
    vars: {
      "--bg": "#09090B", "--bg2": "#27272A", "--card": "#18181B",
      "--fg": "#FAFAFA", "--muted": "#A1A1AA", "--border": "#3F3F46",
      "--accent": "#DFE104", "--accent-fg": "#09090B", "--accent2": "#FAFAFA",
      "--radius": "0px", "--radius-lg": "0px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif",
      "--shadow": "6px 6px 0 0 #000000", "--shadow-lg": "8px 8px 0 0 #000000"
    },
    css: `.appbar { background: #09090B; border-bottom: 2px solid #3F3F46; border-radius: 0; overflow: hidden; }
.appbar::after { content: "NEW DROP ✦ NEW DROP ✦ NEW DROP ✦ NEW DROP ✦ NEW DROP ✦"; display: block; white-space: nowrap; margin-top: 8px; padding: 2px 0; background: #DFE104; color: #09090B; font-size: 11px; font-weight: 800; letter-spacing: 0.08em; animation: p3-marquee 5s linear infinite; }
@keyframes p3-marquee { from { transform: translateX(0); } to { transform: translateX(-25%); } }
.app-title { text-transform: uppercase; letter-spacing: -0.02em; }
.balance { background: #DFE104; color: #09090B; border: 2px solid #09090B; border-radius: 0; box-shadow: 4px 4px 0 0 #000000; }
.q { background: #18181B; border: 2px solid #3F3F46; border-radius: 0; }
.q:active { background: #DFE104; color: #09090B; }
.tab.on { color: #DFE104; }`
  },
  {
    id: "flat-design-mobile-touch-first",
    no: 75,
    name: "Flat Design Mobile (Touch-First)",
    zh: "扁平移动",
    cat: "mobile",
    status: "supplemental",
    desc: "零阴影纯色块分区构建信息层级，实色图标容器与几何装饰保持轻快，按压即刻缩放反馈，跨平台一致性极佳，触控优先的扁平界面。",
    keywords: ["扁平色块", "零阴影", "触控优先", "几何装饰", "实色图标"],
    colors: ["#3B82F6", "#10B981", "#F59E0B", "#FFFFFF", "#F3F4F6", "#111827"],
    era: "2010s–2020s Flat Mobile",
    bestFor: "跨平台应用与信息仪表盘",
    avoid: "需要质感纵深的奢华品牌",
    vars: {
      "--bg": "#FFFFFF", "--bg2": "#F3F4F6", "--card": "#FFFFFF",
      "--fg": "#111827", "--muted": "#6B7280", "--border": "#E5E7EB",
      "--accent": "#3B82F6", "--accent-fg": "#FFFFFF", "--accent2": "#10B981",
      "--radius": "6px", "--radius-lg": "12px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Inter', system-ui, sans-serif",
      "--shadow": "none", "--shadow-lg": "none"
    },
    css: `.appbar { background: #3B82F6; color: #FFFFFF; border-radius: 0; box-shadow: none; }
.app-title { color: #FFFFFF; }
.balance { background: #3B82F6; color: #FFFFFF; border: 0; border-radius: 0 0 24px 24px; box-shadow: none; }
.mini { background: #F3F4F6; color: #111827; border: 0; box-shadow: none; }
.q { background: #F3F4F6; border: 0; box-shadow: none; }
.q:active { transform: scale(0.97); }
.row { background: #FFFFFF; border: 0; border-bottom: 1px solid #E5E7EB; border-radius: 0; box-shadow: none; }
.row .ic { background: #DBEAFE; color: #3B82F6; border-radius: 6px; }
.row:nth-child(2n) .ic { background: #D1FAE5; color: #10B981; }
.tab.on { color: #3B82F6; }
.tab.on::before { background: #3B82F6; }`
  },
  {
    id: "material-you-md3-mobile",
    no: 76,
    name: "Material 3 Expressive (Mobile)",
    zh: "Material 3 表现派",
    cat: "mobile",
    status: "active",
    desc: "紫色系令牌驱动柔和界面，全胶囊按钮与色调海拔替代硬阴影，状态层叠加传达按压反馈，强调曲线动效流畅，安卓原生气质十足。",
    keywords: ["紫色令牌", "胶囊按钮", "色调海拔", "状态层", "安卓原生"],
    colors: ["#6750A4", "#7D5260", "#E8DEF8", "#FFFBFE", "#1C1B1F", "#79747E"],
    era: "Google Material Design 3",
    bestFor: "Android 系统与原生应用",
    avoid: "极简粗野与终端美学品牌",
    vars: {
      "--bg": "#FFFBFE", "--bg2": "#F3EDF7", "--card": "#FFFBFE",
      "--fg": "#1C1B1F", "--muted": "#49454F", "--border": "#79747E",
      "--accent": "#6750A4", "--accent-fg": "#FFFFFF", "--accent2": "#7D5260",
      "--radius": "9999px", "--radius-lg": "24px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Inter', system-ui, sans-serif",
      "--shadow": "0 1px 3px rgba(28, 27, 31, 0.12)", "--shadow-lg": "0 4px 12px rgba(28, 27, 31, 0.18)"
    },
    css: `.q { position: relative; overflow: hidden; background: #E8DEF8; color: #4A4458; border-radius: 9999px; box-shadow: none; }
.q:active::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: rgba(103, 80, 164, 0.14); }
.row { border-radius: 24px; }
.balance { background: linear-gradient(135deg, #6750A4, #7D5260); color: #FFFFFF; border: 0; box-shadow: 0 6px 16px rgba(103, 80, 164, 0.35); }
.tab.on { color: #6750A4; }
.tab.on::before { background: #E8DEF8; }`
  },
  {
    id: "neo-brutalism-mobile",
    no: 77,
    name: "Neo Brutalism (Mobile)",
    zh: "新粗野主义",
    cat: "mobile",
    status: "supplemental",
    desc: "奶油底上黑粗边卡片配硬偏移阴影，红黄紫高饱和色块如贴纸微旋拼贴，按压下沉阴影消失，波普气质强烈，适合创意与年轻品牌。",
    keywords: ["奶油底", "黑粗边", "硬偏移阴影", "贴纸旋转", "波普撞色"],
    colors: ["#FF6B6B", "#FFD93D", "#C4B5FD", "#FFFDF5", "#000000"],
    era: "2020s Neo-Brutalism",
    bestFor: "创意工具与 Z 世代营销页",
    avoid: "严肃企业与保守金融行业",
    vars: {
      "--bg": "#FFFDF5", "--bg2": "#FFF8E7", "--card": "#FFFFFF",
      "--fg": "#000000", "--muted": "#6B7280", "--border": "#000000",
      "--accent": "#FF6B6B", "--accent-fg": "#000000", "--accent2": "#FFD93D",
      "--radius": "0px", "--radius-lg": "0px",
      "--font": "'Space Grotesk', 'IBM Plex Sans', sans-serif",
      "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif",
      "--shadow": "4px 4px 0 0 #000000", "--shadow-lg": "6px 6px 0 0 #000000"
    },
    css: `.scr { background: #FFFDF5; }
.balance { background: #FFD93D; color: #000000; border: 4px solid #000000; border-radius: 0; box-shadow: 6px 6px 0 0 #000000; transform: rotate(-1deg); }
.q { background: #FFFFFF; border: 4px solid #000000; border-radius: 0; box-shadow: 4px 4px 0 0 #000000; }
.q:nth-child(2) { background: #C4B5FD; }
.q:active { transform: translate(4px, 4px); box-shadow: 0 0 0 0 #000000; }
.row { background: #FFFFFF; border: 2px solid #000000; border-radius: 0; box-shadow: 4px 4px 0 0 #000000; }
.row:nth-child(odd) { transform: rotate(-0.6deg); }
.row:nth-child(even) { transform: rotate(0.6deg); }
.tab.on { color: #FF6B6B; }
.tab.on::before { background: #FFD93D; border: 2px solid #000000; }`
  },
  {
    id: "bold-typography-mobile-poster",
    no: 78,
    name: "Bold Typography (Mobile Poster)",
    zh: "海报粗字体",
    cat: "mobile",
    status: "supplemental",
    desc: "近黑底上超大标题贴边排布，朱红下划线即 CTA，巨大留白与 200ms 直给动效营造海报张力，适合品牌宣言与沉浸阅读场景。",
    keywords: ["超大标题", "朱红下划线", "负空间", "海报张力", "近黑底"],
    colors: ["#0A0A0A", "#FF3D00", "#FAFAFA", "#737373", "#262626"],
    era: "Editorial 2020s",
    bestFor: "品牌宣传与沉浸阅读应用",
    avoid: "工具仪表盘与儿童应用",
    vars: {
      "--bg": "#0A0A0A", "--bg2": "#111111", "--card": "#141414",
      "--fg": "#FAFAFA", "--muted": "#737373", "--border": "#262626",
      "--accent": "#FF3D00", "--accent-fg": "#FFFFFF", "--accent2": "#FAFAFA",
      "--radius": "0px", "--radius-lg": "0px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif",
      "--shadow": "none", "--shadow-lg": "none"
    },
    css: `.app-title { font-size: 30px; letter-spacing: -1.2px; text-transform: uppercase; }
.balance { background: transparent; border: 0; box-shadow: none; border-radius: 0; padding-left: 0; font-size: 42px; letter-spacing: -1.5px; color: #FAFAFA; }
.q { background: transparent; border: 0; border-bottom: 3px solid #FF3D00; border-radius: 0; color: #FAFAFA; }
.row { background: transparent; border: 0; border-bottom: 1px solid #262626; border-radius: 0; box-shadow: none; }
.row .tt { font-weight: 700; }
.tabbar { border-top: 1px solid #262626; }
.tab.on { color: #FAFAFA; }
.tab.on::before { background: #FF3D00; }`
  },
  {
    id: "academia-scholarly-mobile",
    no: 79,
    name: "Academia (Scholarly Mobile)",
    zh: "学院风",
    cat: "mobile",
    status: "supplemental",
    desc: "红木深底与橡木卡片如老图书馆，黄铜点缀可点元素，衬线首字下沉与拱顶意象交织羊皮纸质感，适合深度阅读与知识管理工具。",
    keywords: ["红木深底", "黄铜点缀", "衬线字体", "拱顶意象", "羊皮纸"],
    colors: ["#1C1714", "#C9A962", "#8B2635", "#E8DFD4", "#9C8B7A"],
    era: "Timeless Scholarly",
    bestFor: "知识管理与深度阅读工具",
    avoid: "现代科技风与 Z 世代品牌",
    vars: {
      "--bg": "#1C1714", "--bg2": "#251E19", "--card": "#251E19",
      "--fg": "#E8DFD4", "--muted": "#9C8B7A", "--border": "#4A3F35",
      "--accent": "#C9A962", "--accent-fg": "#1C1714", "--accent2": "#8B2635",
      "--radius": "4px", "--radius-lg": "8px",
      "--font": "'Playfair Display', Georgia, 'Times New Roman', serif",
      "--font-display": "'Playfair Display', Georgia, 'Times New Roman', serif",
      "--shadow": "0 6px 14px rgba(0, 0, 0, 0.45)", "--shadow-lg": "0 14px 30px rgba(0, 0, 0, 0.55)"
    },
    css: `.scr { position: relative; background: radial-gradient(120% 80% at 50% 0%, rgba(201, 169, 98, 0.10), transparent 55%), #1C1714; }
.scr::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: radial-gradient(140% 100% at 50% 50%, transparent 60%, rgba(0, 0, 0, 0.45) 100%); }
.app-title { letter-spacing: 0.06em; }
.balance { background: linear-gradient(180deg, #2B231C, #251E19); border: 1px solid #C9A962; border-radius: 120px 120px 8px 8px; color: #E8DFD4; }
.row { background: #251E19; border: 1px solid #4A3F35; border-radius: 4px; }
.row .ic { color: #C9A962; }
.tab.on { color: #C9A962; }`
  },
  {
    id: "cyberpunk-mobile-hud",
    no: 80,
    name: "Cyberpunk Mobile HUD",
    zh: "赛博朋克 HUD",
    cat: "mobile",
    status: "supplemental",
    desc: "虚空黑底上霓虹光晕与扫描线流动，切角面板与 HUD 角标构建军用界面，故障抖动与终端提示输入，适合游戏与赛博朋克应用。",
    keywords: ["霓虹光晕", "扫描线", "切角面板", "故障动效", "HUD角标"],
    colors: ["#00FF88", "#FF00FF", "#00D4FF", "#0A0A0F", "#12121A", "#E0E0E0"],
    era: "Cyber-Noir",
    bestFor: "游戏仪表与科幻伴生应用",
    avoid: "需要信赖感的金融医疗应用",
    vars: {
      "--bg": "#0A0A0F", "--bg2": "#07070C", "--card": "#12121A",
      "--fg": "#E0E0E0", "--muted": "#8A8FA3", "--border": "#2A2A3A",
      "--accent": "#00FF88", "--accent-fg": "#050508", "--accent2": "#FF00FF",
      "--radius": "0px", "--radius-lg": "0px",
      "--font": "'JetBrains Mono', Consolas, monospace",
      "--font-display": "'JetBrains Mono', Consolas, monospace",
      "--shadow": "0 0 14px rgba(0, 255, 136, 0.20)", "--shadow-lg": "0 0 28px rgba(0, 255, 136, 0.30)"
    },
    css: `.scr { position: relative; background: #0A0A0F; }
.scr::before { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(0deg, rgba(0, 255, 136, 0.04) 0 1px, transparent 1px 3px); pointer-events: none; }
.appbar { background: transparent; border-bottom: 1px solid #2A2A3A; border-radius: 0; }
.app-title { color: #00FF88; text-shadow: 0 0 8px rgba(0, 255, 136, 0.60); }
.balance { background: linear-gradient(135deg, #12121A, #0C0C14); border: 1px solid #00FF88; border-radius: 0; box-shadow: 0 0 18px rgba(0, 255, 136, 0.25), inset 0 0 12px rgba(0, 255, 136, 0.08); clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px)); }
.q { background: #12121A; border: 1px solid #2A2A3A; border-radius: 0; }
.q:active { border-color: #00FF88; }
.tab.on { color: #00FF88; }
.tab.on::before { background: #FF00FF; box-shadow: 0 0 8px rgba(255, 0, 255, 0.80); }`
  },
  {
    id: "bitcoin-defi-mobile",
    no: 81,
    name: "Bitcoin DeFi (Mobile)",
    zh: "比特币 DeFi",
    cat: "mobile",
    status: "supplemental",
    desc: "虚空黑与暗物质面板之上，比特币橙金渐变按钮发光，等宽数字与发丝级分隔线呈现账本精度，玻璃导航漂浮，适合钱包与 DeFi 应用。",
    keywords: ["虚空黑", "比特币橙", "金橙渐变", "等宽数字", "玻璃导航"],
    colors: ["#F7931A", "#EA580C", "#FFD600", "#030304", "#0F1115", "#94A3B8"],
    era: "Fintech/Web3",
    bestFor: "DeFi 钱包与 Web3 市场",
    avoid: "休闲轻量与传统低科技品牌",
    vars: {
      "--bg": "#030304", "--bg2": "#08090C", "--card": "#0F1115",
      "--fg": "#FFFFFF", "--muted": "#94A3B8", "--border": "#1E293B",
      "--accent": "#F7931A", "--accent-fg": "#0A0A0A", "--accent2": "#FFD600",
      "--radius": "16px", "--radius-lg": "24px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif",
      "--shadow": "0 8px 20px rgba(0, 0, 0, 0.50)", "--shadow-lg": "0 16px 40px rgba(247, 147, 26, 0.25)"
    },
    css: `.scr { background: radial-gradient(120% 70% at 50% 0%, rgba(247, 147, 26, 0.12), transparent 55%), #030304; }
.appbar { background: rgba(15, 17, 21, 0.60); backdrop-filter: blur(20px); border-bottom: 1px solid #1E293B; }
.balance { background: linear-gradient(135deg, rgba(247, 147, 26, 0.16), rgba(255, 214, 0, 0.05)); border: 1px solid rgba(247, 147, 26, 0.40); border-radius: 24px; color: #FFFFFF; font-family: 'JetBrains Mono', Consolas, monospace; box-shadow: 0 12px 30px rgba(247, 147, 26, 0.15); }
.q { background: #0F1115; border: 1px solid #1E293B; }
.tab.on { color: #F7931A; }
.tab.on::before { background: linear-gradient(90deg, #F7931A, #FFD600); }`
  },
  {
    id: "claymorphism-mobile",
    no: 82,
    name: "Claymorphism (Mobile)",
    zh: "黏土拟物",
    cat: "mobile",
    status: "supplemental",
    desc: "糖果色黏土元素以超大圆角与多层阴影堆叠出柔软体积，渐变按钮按压回弹，漂浮色块缓慢游动，童趣饱满，适合教育与社交应用。",
    keywords: ["黏土质感", "超大圆角", "多层阴影", "糖果色", "弹性按压"],
    colors: ["#7C3AED", "#DB2777", "#10B981", "#F4F1FA", "#332F3A"],
    era: "Consumer/Education",
    bestFor: "儿童教育与创意社交应用",
    avoid: "严肃企业与数据密集场景",
    vars: {
      "--bg": "#F4F1FA", "--bg2": "#ECE7F6", "--card": "#FFFFFF",
      "--fg": "#332F3A", "--muted": "#635F69", "--border": "#E4DDF2",
      "--accent": "#7C3AED", "--accent-fg": "#FFFFFF", "--accent2": "#DB2777",
      "--radius": "20px", "--radius-lg": "32px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Inter', system-ui, sans-serif",
      "--shadow": "6px 6px 14px rgba(124, 58, 237, 0.18), inset -4px -4px 10px rgba(124, 58, 237, 0.10)", "--shadow-lg": "10px 12px 26px rgba(124, 58, 237, 0.24), inset -6px -6px 14px rgba(124, 58, 237, 0.12)"
    },
    css: `.scr { position: relative; overflow: hidden; background: #F4F1FA; }
.scr::before { content: ""; position: absolute; top: -30px; right: -40px; width: 140px; height: 140px; border-radius: 9999px; background: rgba(167, 139, 250, 0.35); filter: blur(6px); animation: p3-drift 10s ease-in-out infinite alternate; }
@keyframes p3-drift { from { transform: translate(0, 0); } to { transform: translate(-20px, 20px); } }
.balance { background: linear-gradient(135deg, #A78BFA, #7C3AED); color: #FFFFFF; border: 0; border-radius: 32px; box-shadow: 8px 10px 22px rgba(124, 58, 237, 0.35), inset -6px -8px 16px rgba(76, 29, 149, 0.35), inset 4px 6px 12px rgba(255, 255, 255, 0.35); }
.q { background: #FFFFFF; border: 0; border-radius: 20px; box-shadow: 6px 8px 16px rgba(99, 95, 105, 0.18), inset -3px -4px 8px rgba(124, 58, 237, 0.08); }
.q:active { transform: scale(0.92); }
.row { background: #FFFFFF; border: 0; border-radius: 24px; box-shadow: 5px 6px 14px rgba(99, 95, 105, 0.15), inset -2px -3px 8px rgba(124, 58, 237, 0.06); }
.row .ic { background: linear-gradient(135deg, #DB2777, #7C3AED); color: #FFFFFF; border-radius: 14px; }
.tab.on { color: #7C3AED; }`
  },
  {
    id: "enterprise-saas-mobile",
    no: 83,
    name: "Enterprise SaaS (Mobile)",
    zh: "企业 SaaS",
    cat: "mobile",
    status: "supplemental",
    desc: "浅灰底上靛蓝紫渐变主按钮与彩色卡片阴影，悬浮标签输入与骨架屏细节周到，底部操作区与弹簧按压，专业而亲和的商务气质。",
    keywords: ["靛蓝紫渐变", "彩色阴影", "悬浮标签", "骨架屏", "商务亲和"],
    colors: ["#4F46E5", "#7C3AED", "#F8FAFC", "#FFFFFF", "#0F172A", "#64748B"],
    era: "Enterprise/SaaS",
    bestFor: "B2B 后台与企业办公应用",
    avoid: "游戏化与潮流消费应用",
    vars: {
      "--bg": "#F8FAFC", "--bg2": "#EEF2F7", "--card": "#FFFFFF",
      "--fg": "#0F172A", "--muted": "#64748B", "--border": "#E2E8F0",
      "--accent": "#4F46E5", "--accent-fg": "#FFFFFF", "--accent2": "#7C3AED",
      "--radius": "12px", "--radius-lg": "16px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Inter', system-ui, sans-serif",
      "--shadow": "0 4px 14px rgba(79, 70, 229, 0.10)", "--shadow-lg": "0 18px 40px rgba(79, 70, 229, 0.16)"
    },
    css: `.balance { background: linear-gradient(135deg, #4F46E5, #7C3AED); color: #FFFFFF; border: 0; box-shadow: 0 14px 30px rgba(79, 70, 229, 0.35); }
.q { background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 12px; box-shadow: 0 3px 10px rgba(79, 70, 229, 0.08); }
.q:active { transform: scale(0.97); }
.row { background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 16px; box-shadow: 0 4px 12px rgba(79, 70, 229, 0.08); }
.row .ic { background: #EEF2FF; color: #4F46E5; border-radius: 10px; }
.tab.on { color: #4F46E5; }
.tab.on::before { background: linear-gradient(90deg, #4F46E5, #7C3AED); }`
  },
  {
    id: "sketch-hand-drawn-mobile",
    no: 84,
    name: "Sketch Hand-Drawn (Mobile)",
    zh: "手绘涂鸦",
    cat: "mobile",
    status: "supplemental",
    desc: "暖纸底上手绘线条与不规则圆角歪歪扭扭，硬偏移阴影像剪纸叠放，胶带图钉贴纸点缀其间，出错轻轻抖动，适合教育与手账工具。",
    keywords: ["手绘线条", "纸底纹理", "胶带贴纸", "不规则圆角", "剪纸阴影"],
    colors: ["#FF4D4D", "#2D5DA1", "#FFF9C4", "#FDFBF7", "#E5E0D8", "#2D2D2D"],
    era: "Creative/Education",
    bestFor: "教育绘本与手账类应用",
    avoid: "数据密集与法律医疗应用",
    vars: {
      "--bg": "#FDFBF7", "--bg2": "#F7F2E8", "--card": "#FFFFFF",
      "--fg": "#2D2D2D", "--muted": "#8C867B", "--border": "#2D2D2D",
      "--accent": "#FF4D4D", "--accent-fg": "#FFFFFF", "--accent2": "#2D5DA1",
      "--radius": "18px", "--radius-lg": "24px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif",
      "--shadow": "4px 4px 0 0 #2D2D2D", "--shadow-lg": "5px 5px 0 0 #2D2D2D"
    },
    css: `.scr { background-image: repeating-linear-gradient(0deg, rgba(45, 45, 45, 0.025) 0 1px, transparent 1px 4px), #FDFBF7; }
.appbar { background: transparent; border-bottom: 2px dashed #2D2D2D; border-radius: 0; }
.balance { background: #FFF9C4; border: 2px solid #2D2D2D; border-radius: 24px 14px 26px 12px; box-shadow: 4px 4px 0 0 #2D2D2D; transform: rotate(-1deg); }
.q { background: #FFFFFF; border: 2px solid #2D2D2D; border-radius: 18px 10px 20px 14px; box-shadow: 4px 4px 0 0 #2D2D2D; }
.q:active { transform: translate(3px, 3px); box-shadow: 1px 1px 0 0 #2D2D2D; }
.row { background: #FFFFFF; border: 2px solid #2D2D2D; border-radius: 15px 25px 20px 10px; box-shadow: 4px 4px 0 0 #2D2D2D; }
.row:nth-child(odd) { transform: rotate(-0.8deg); }
.row:nth-child(even) { transform: rotate(0.8deg); }
.tab.on { color: #FF4D4D; }
.tab.on::before { background: #FFF9C4; border: 2px solid #2D2D2D; }`
  },
  {
    id: "neumorphism-mobile",
    no: 85,
    name: "Neumorphism (Mobile)",
    zh: "移动新拟物",
    cat: "mobile",
    status: "supplemental",
    desc: "冷灰单色基底上凸起卡片与凹陷输入槽由明暗双阴影塑形，按压时阴影内敛如陶瓷回弹，克制安静，适合智能家居与工具界面。",
    keywords: ["冷灰单色", "双凹凸阴影", "凹陷输入", "陶瓷质感", "柔和3D"],
    colors: ["#6C63FF", "#E0E5EC", "#D1D9E6", "#3D4852", "#6B7280"],
    era: "Tools/Lifestyle",
    bestFor: "智能家居与美学工具界面",
    avoid: "高密度数据与多彩应用",
    vars: {
      "--bg": "#E0E5EC", "--bg2": "#D6DDE7", "--card": "#E0E5EC",
      "--fg": "#3D4852", "--muted": "#6B7280", "--border": "#D1D9E6",
      "--accent": "#6C63FF", "--accent-fg": "#FFFFFF", "--accent2": "#9A90FF",
      "--radius": "16px", "--radius-lg": "32px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Inter', system-ui, sans-serif",
      "--shadow": "-6px -6px 12px rgba(255, 255, 255, 0.70), 6px 6px 12px rgba(163, 177, 198, 0.70)", "--shadow-lg": "-10px -10px 20px rgba(255, 255, 255, 0.80), 10px 12px 24px rgba(163, 177, 198, 0.80)"
    },
    css: `.scr { background: #E0E5EC; }
.appbar { background: #E0E5EC; border: 0; border-radius: 0 0 20px 20px; box-shadow: -6px -6px 12px rgba(255, 255, 255, 0.65), 6px 6px 12px rgba(163, 177, 198, 0.55); }
.balance { background: #E0E5EC; border: 0; border-radius: 24px; box-shadow: inset 4px 4px 8px rgba(163, 177, 198, 0.70), inset -4px -4px 8px rgba(255, 255, 255, 0.70); }
.q { background: #E0E5EC; border: 0; border-radius: 16px; box-shadow: -5px -5px 10px rgba(255, 255, 255, 0.70), 5px 5px 10px rgba(163, 177, 198, 0.70); }
.q:active { box-shadow: inset 4px 4px 8px rgba(163, 177, 198, 0.70), inset -4px -4px 8px rgba(255, 255, 255, 0.70); }
.row { background: #E0E5EC; border: 0; border-radius: 20px; box-shadow: -6px -6px 12px rgba(255, 255, 255, 0.65), 6px 6px 12px rgba(163, 177, 198, 0.60); }
.row .ic { background: #D1D9E6; color: #6C63FF; border-radius: 12px; box-shadow: inset 2px 2px 5px rgba(163, 177, 198, 0.70), inset -2px -2px 5px rgba(255, 255, 255, 0.80); }
.tab.on { color: #6C63FF; }`
  },
  {
    id: "fluent-2",
    no: 86,
    name: "Fluent 2",
    zh: "Fluent 2",
    cat: "platform",
    status: "active",
    desc: "浅色柔和的令牌化界面，语义色与标准化圆角传递平静层级，细微深度与克制动效贴合微软生态习惯，聚焦态清晰，适合企业办公与协作工具。",
    keywords: ["微软生态", "语义令牌", "柔和圆角", "平静动效", "企业级"],
    colors: ["#0F6CBD", "#2899F5", "#F5F5F5", "#FFFFFF", "#242424", "#D1D1D1"],
    era: "Microsoft Fluent 2, current",
    bestFor: "微软生态与企业办公工具",
    avoid: "不希望微软风格的产品",
    vars: {
      "--bg": "#F5F5F5", "--bg2": "#FAFAFA", "--card": "#FFFFFF",
      "--fg": "#242424", "--muted": "#616161", "--border": "#D1D1D1",
      "--accent": "#0F6CBD", "--accent-fg": "#FFFFFF", "--accent2": "#2899F5",
      "--radius": "6px", "--radius-lg": "8px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Inter', system-ui, sans-serif",
      "--shadow": "0 2px 6px rgba(0, 0, 0, 0.10)", "--shadow-lg": "0 8px 20px rgba(0, 0, 0, 0.14)"
    },
    css: `.btn, .cta { border-radius: 6px; }
.btn.ghost { border: 1px solid #D1D1D1; }
.hero { background: linear-gradient(180deg, #F0F7FC 0%, #F5F5F5 100%); }
.card { border: 1px solid #E0E0E0; border-radius: 8px; }
.card .icon { background: #EBF5FC; color: #0F6CBD; border-radius: 6px; }
.kicker { color: #0F6CBD; }
.stat { color: #0F6CBD; }
.nav a:focus-visible { outline: 2px solid #0F6CBD; outline-offset: 2px; }`
  },
  {
    id: "shopify-polaris",
    no: 87,
    name: "Shopify Polaris",
    zh: "Shopify Polaris",
    cat: "platform",
    status: "active",
    desc: "浅灰绿底承载白色卡片，深绿强调行动点，语义状态色反馈清晰，组件克制统一，为商家后台与结账流程提供熟悉的秩序感。",
    keywords: ["商家后台", "深绿强调", "浅灰绿底", "语义反馈", "组件克制"],
    colors: ["#008060", "#00A47C", "#F1F1F1", "#FFFFFF", "#1A1A1A", "#6D7175"],
    era: "Shopify Polaris, current",
    bestFor: "Shopify 商家后台与结账",
    avoid: "营销页与 Shopify 外产品",
    vars: {
      "--bg": "#F1F1F1", "--bg2": "#E3E3E3", "--card": "#FFFFFF",
      "--fg": "#1A1A1A", "--muted": "#6D7175", "--border": "#D5D9D9",
      "--accent": "#008060", "--accent-fg": "#FFFFFF", "--accent2": "#00A47C",
      "--radius": "8px", "--radius-lg": "12px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Inter', system-ui, sans-serif",
      "--shadow": "0 1px 4px rgba(26, 26, 26, 0.10)", "--shadow-lg": "0 8px 20px rgba(26, 26, 26, 0.12)"
    },
    css: `.btn, .cta { border-radius: 8px; }
.hero { background: linear-gradient(180deg, #EAF4F0 0%, #F1F1F1 100%); }
.card { border: 1px solid #D5D9D9; border-radius: 12px; }
.card .icon { background: #DFF5EC; color: #008060; }
.kicker { color: #008060; }
.stat { color: #008060; }
.nav a:hover { color: #008060; }`
  },
  {
    id: "spectrum-design-system",
    no: 88,
    name: "Adobe Spectrum",
    zh: "Adobe Spectrum",
    cat: "platform",
    status: "active",
    desc: "中性灰底配橙红强调，令牌化的紧凑控件与精确层级支撑专业创作流程，聚焦态明确密度高而不乱，适合创意工具与文档软件。",
    keywords: ["中性底", "橙红强调", "令牌化", "紧凑控件", "专业工具"],
    colors: ["#EB1000", "#1473E6", "#F5F5F5", "#FFFFFF", "#292929", "#E1E1E1"],
    era: "Adobe Spectrum",
    bestFor: "创意工具与专业文档软件",
    avoid: "轻量消费与营销类品牌",
    vars: {
      "--bg": "#F5F5F5", "--bg2": "#EAEAEA", "--card": "#FFFFFF",
      "--fg": "#292929", "--muted": "#6E6E6E", "--border": "#E1E1E1",
      "--accent": "#EB1000", "--accent-fg": "#FFFFFF", "--accent2": "#1473E6",
      "--radius": "4px", "--radius-lg": "6px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Inter', system-ui, sans-serif",
      "--shadow": "0 2px 8px rgba(0, 0, 0, 0.10)", "--shadow-lg": "0 10px 24px rgba(0, 0, 0, 0.14)"
    },
    css: `.btn, .cta { border-radius: 4px; }
.cta { box-shadow: 0 4px 12px rgba(235, 16, 0, 0.30); }
.hero { background: linear-gradient(180deg, #FFFFFF 0%, #F5F5F5 100%); }
.card { border: 1px solid #E1E1E1; border-radius: 6px; }
.card .icon { background: #FDEBEA; color: #EB1000; }
.kicker { color: #EB1000; letter-spacing: 0.08em; }
.nav a:hover { color: #EB1000; }`
  },
  {
    id: "spectrum-2",
    no: 89,
    name: "Spectrum 2",
    zh: "Spectrum 2",
    cat: "platform",
    status: "supplemental",
    desc: "在经典 Spectrum 基础上更圆润且更具表现力，渐变点缀与自适应主题增添亲和力，对比度与插画语言全面更新，面向新一代创意界面。",
    keywords: ["更圆润", "渐变点缀", "自适应主题", "表现力", "包容性"],
    colors: ["#EB1000", "#9256D9", "#F8F8F8", "#FFFFFF", "#292929", "#DADADA"],
    era: "Adobe Spectrum 2, 2023+",
    bestFor: "新一代创意与文档界面",
    avoid: "非专业创意工作流产品",
    vars: {
      "--bg": "#F8F8F8", "--bg2": "#EFEFEF", "--card": "#FFFFFF",
      "--fg": "#292929", "--muted": "#6E6E6E", "--border": "#DADADA",
      "--accent": "#EB1000", "--accent-fg": "#FFFFFF", "--accent2": "#9256D9",
      "--radius": "8px", "--radius-lg": "14px",
      "--font": "'Inter', system-ui, sans-serif",
      "--font-display": "'Inter', system-ui, sans-serif",
      "--shadow": "0 3px 10px rgba(41, 41, 41, 0.10)", "--shadow-lg": "0 14px 32px rgba(146, 86, 217, 0.18)"
    },
    css: `.btn, .cta { border-radius: 9999px; }
.cta { background: linear-gradient(135deg, #EB1000, #FF6A3D); box-shadow: 0 8px 20px rgba(235, 16, 0, 0.28); }
.hero { background: radial-gradient(100% 80% at 80% 0%, rgba(146, 86, 217, 0.12), transparent 60%), #F8F8F8; }
.card { border: 1px solid #E8E8E8; border-radius: 14px; transition: transform 0.25s ease, box-shadow 0.25s ease; }
.card:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(146, 86, 217, 0.16); }
.card .icon { background: linear-gradient(135deg, #FDEBEA, #F3EAFB); color: #EB1000; border-radius: 10px; }
.kicker { background: linear-gradient(90deg, #EB1000, #9256D9); -webkit-background-clip: text; background-clip: text; color: transparent; }`
  }
];

window.STYLES_P2 = [
  {
    id: "data-dense-dashboard", no: 28, name: "Data-Dense Dashboard", zh: "高密度数据仪表盘",
    cat: "bi", status: "active",
    desc: "小间距、12 列网格与紧凑组件承载最大信息量，KPI、图表与表格一屏尽览，为专业分析而生。",
    keywords: ["高密度", "网格", "KPI", "数据表格", "专业"],
    colors: ["#F4F5F7", "#2563EB", "#22C55E", "#F59E0B", "#EF4444"],
    era: "2020s Modern", bestFor: "BI 平台、企业报表、运营监控", avoid: "营销页、消费级分析、简单报表",
    vars: { "--bg": "#F4F5F7", "--bg2": "#FFFFFF", "--card": "#FFFFFF", "--fg": "#1F2937", "--muted": "#6B7280", "--border": "#E5E7EB", "--accent": "#2563EB", "--accent-fg": "#FFFFFF", "--accent2": "#7C3AED", "--radius": "4px", "--radius-lg": "8px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 1px 2px rgba(15,23,42,.06)", "--shadow-lg": "0 10px 24px rgba(15,23,42,.1)" },
    css: `.dmain{padding:18px 22px;gap:14px}
.side{width:190px;padding:16px 10px}
.menu a{padding:8px 10px;font-size:12.5px}
.kpis{gap:10px}
.kpi{padding:12px 14px}
.kpi b{font-size:20px}
.panels{gap:10px}
.bars{height:148px}`
  },
  {
    id: "heat-map-and-heatmap-style", no: 29, name: "Heat Map & Heatmap Style", zh: "热力图风格",
    cat: "bi", status: "supplemental",
    desc: "以冷暖色阶编码数据强度，矩阵热力图让密集数值一眼显形，温度即信息的可视化语言。",
    keywords: ["热力图", "色阶", "强度", "矩阵", "渐变编码"],
    colors: ["#0080FF", "#FF0000", "#FFFFFF", "#F59E0B"],
    era: "2020s Modern", bestFor: "地理分析、行为热区、相关性矩阵", avoid: "分类对比、小数据集",
    vars: { "--bg": "#F8FAFC", "--bg2": "#FFFFFF", "--card": "#FFFFFF", "--fg": "#1E293B", "--muted": "#64748B", "--border": "#E2E8F0", "--accent": "#0080FF", "--accent-fg": "#FFFFFF", "--accent2": "#FF0000", "--radius": "6px", "--radius-lg": "10px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 1px 3px rgba(15,23,42,.07)", "--shadow-lg": "0 10px 24px rgba(15,23,42,.12)" },
    css: `.bar i{background:linear-gradient(180deg,#FF0000,#FFB199 38%,#FFF6E8 52%,#9CC5FF 68%,#0080FF)}
.bars::after{content:"冷 ← 色温 → 热";display:block;text-align:center;color:var(--muted);font-size:10px;margin-top:8px}
.kpi:nth-child(2) b{color:#EA580C}
.kpi:nth-child(3) b{color:#0069C0}`
  },
  {
    id: "executive-dashboard", no: 30, name: "Executive Dashboard", zh: "高管驾驶舱",
    cat: "bi", status: "supplemental",
    desc: "为高管视角而生：超大 KPI、趋势箭头与红绿灯状态，细节退后、决策优先。",
    keywords: ["高管视图", "大字 KPI", "红绿灯", "趋势", "极简细节"],
    colors: ["#F8FAFC", "#0F172A", "#22C55E", "#F59E0B", "#EF4444"],
    era: "2020s Modern", bestFor: "经营决策、季度回顾、董事会汇报", avoid: "分析师深钻、运维级监控",
    vars: { "--bg": "#F8FAFC", "--bg2": "#FFFFFF", "--card": "#FFFFFF", "--fg": "#0F172A", "--muted": "#64748B", "--border": "#E2E8F0", "--accent": "#0F172A", "--accent-fg": "#FFFFFF", "--accent2": "#3B82F6", "--radius": "10px", "--radius-lg": "14px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 2px 6px rgba(15,23,42,.07)", "--shadow-lg": "0 14px 30px rgba(15,23,42,.12)" },
    css: `.kpis{grid-template-columns:repeat(2,1fr)}
.kpi{padding:24px 20px}
.kpi b{font-size:36px;letter-spacing:-.02em}
.kpi span{font-size:12px}
.bars{height:120px;gap:18px}
.panel h4{font-size:14px}`
  },
  {
    id: "real-time-monitoring", no: 31, name: "Real-Time Monitoring", zh: "实时监控",
    cat: "bi", status: "supplemental",
    desc: "为实时系统而生：脉冲状态灯、流式图表与醒目告警，数据像心电图一样持续跳动。",
    keywords: ["实时", "脉冲", "告警", "流式数据", "状态灯"],
    colors: ["#0B1220", "#22C55E", "#F59E0B", "#EF4444", "#38BDF8"],
    era: "2020s Modern", bestFor: "DevOps、IoT、行情与直播监控", avoid: "历史报表、归档分析",
    vars: { "--bg": "#0B1220", "--bg2": "#0F1B2E", "--card": "#101D33", "--fg": "#E2E8F0", "--muted": "#8CA3BF", "--border": "rgba(56,189,248,.22)", "--accent": "#22C55E", "--accent-fg": "#04220F", "--accent2": "#38BDF8", "--radius": "6px", "--radius-lg": "10px", "--font": "'JetBrains Mono', Consolas, monospace", "--font-display": "'JetBrains Mono', Consolas, monospace", "--shadow": "0 2px 10px rgba(2,8,20,.5)", "--shadow-lg": "0 14px 30px rgba(2,8,20,.6)" },
    css: `.pill::before{animation:pulseDot 1.6s infinite}
@keyframes pulseDot{0%{box-shadow:0 0 0 0 rgba(34,197,94,.55)}70%{box-shadow:0 0 0 9px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}
.bar i{animation:barLive 2.2s ease-in-out infinite alternate}
.bar:nth-child(odd) i{animation-delay:.7s}
@keyframes barLive{from{opacity:.7}to{opacity:1}}
.kpi i.up{color:#4ADE80}.kpi i.down{color:#F87171}
.menu a.on{background:rgba(34,197,94,.14);box-shadow:none}`
  },
  {
    id: "drill-down-analytics", no: 32, name: "Drill-Down Analytics", zh: "层级钻取分析",
    cat: "bi", status: "supplemental",
    desc: "层级钻取式分析：面包屑串起「总览 → 细分 → 明细」，层层下潜仍不迷失上下文。",
    keywords: ["下钻", "面包屑", "层级", "上下文", "探索"],
    colors: ["#F5F7FB", "#1D4ED8", "#7C3AED", "#1F2937", "#E5E7EB"],
    era: "2020s Modern", bestFor: "销售与产品分析、多维探索", avoid: "单指标看板、实时大屏",
    vars: { "--bg": "#F5F6FA", "--bg2": "#FFFFFF", "--card": "#FFFFFF", "--fg": "#1F2937", "--muted": "#6B7280", "--border": "#E5E7EB", "--accent": "#1D4ED8", "--accent-fg": "#FFFFFF", "--accent2": "#7C3AED", "--radius": "8px", "--radius-lg": "12px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 1px 3px rgba(15,23,42,.07)", "--shadow-lg": "0 10px 26px rgba(15,23,42,.12)" },
    css: `.dash-top h1::after{content:"  ›  华东区  ›  上海";font-size:12px;color:var(--muted);font-weight:500;letter-spacing:0}
.kpi{border-left:4px solid var(--accent2)}
.menu a.on{border-left:3px solid var(--accent)}`
  },
  {
    id: "comparative-analysis-dashboard", no: 33, name: "Comparative Analysis Dashboard", zh: "对比分析仪表盘",
    cat: "bi", status: "supplemental",
    desc: "并排对比一切：本期 vs 上期、A 组 vs B 组，涨跌徽章与基准线让差异无所遁形。",
    keywords: ["对比", "涨跌徽章", "基准线", "A/B", "并排"],
    colors: ["#F8FAFC", "#2563EB", "#F97316", "#22C55E", "#EF4444"],
    era: "2020s Modern", bestFor: "周期对比、A/B 结果、区域对标", avoid: "单指标看板、纯预测场景",
    vars: { "--bg": "#F8FAFC", "--bg2": "#FFFFFF", "--card": "#FFFFFF", "--fg": "#0F172A", "--muted": "#64748B", "--border": "#E2E8F0", "--accent": "#2563EB", "--accent-fg": "#FFFFFF", "--accent2": "#F97316", "--radius": "8px", "--radius-lg": "12px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 1px 3px rgba(15,23,42,.07)", "--shadow-lg": "0 10px 24px rgba(15,23,42,.11)" },
    css: `.bars .bar:nth-child(even) i{background:linear-gradient(180deg,#F97316,#FBBF24)}
.kpi:nth-child(even){border-top:3px solid #F97316}
.kpi:nth-child(odd){border-top:3px solid #2563EB}
.kpi i.up{color:#16A34A}.kpi i.down{color:#EF4444}`
  },
  {
    id: "predictive-analytics", no: 34, name: "Predictive Analytics", zh: "预测分析",
    cat: "bi", status: "supplemental",
    desc: "虚线预测延伸置信区间，异常点高亮告警，情景切换之间让数据看见未来。",
    keywords: ["预测", "置信区间", "异常检测", "虚线", "AI 洞察"],
    colors: ["#F8FAFC", "#8B5CF6", "#F59E0B", "#1F2937", "#E5E7EB"],
    era: "2020s Modern", bestFor: "预测看板、异常检测、预算规划", avoid: "纯历史报表、实时运维",
    vars: { "--bg": "#F8FAFC", "--bg2": "#FFFFFF", "--card": "#FFFFFF", "--fg": "#1F2937", "--muted": "#6B7280", "--border": "#E5E7EB", "--accent": "#8B5CF6", "--accent-fg": "#FFFFFF", "--accent2": "#6366F1", "--radius": "8px", "--radius-lg": "12px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 1px 3px rgba(15,23,42,.07)", "--shadow-lg": "0 10px 24px rgba(99,102,241,.12)" },
    css: `.bar:nth-child(6) i,.bar:nth-child(7) i{background:repeating-linear-gradient(180deg,rgba(139,92,246,.9) 0 7px,transparent 7px 12px)}
.panel h4::after{content:" · AI 预测";color:#8B5CF6;font-size:11px;font-weight:600}
.kpi:nth-child(4){border:1px solid rgba(139,92,246,.45);background:linear-gradient(180deg,#F5F3FF,#fff)}`
  },
  {
    id: "user-behavior-analytics", no: 35, name: "User Behavior Analytics", zh: "用户行为分析",
    cat: "bi", status: "supplemental",
    desc: "漏斗与旅程图透视用户行为：从进入到转化的每一步流失，都被精确度量与着色。",
    keywords: ["漏斗", "用户旅程", "留存", "参与度", "转化"],
    colors: ["#F8FAFC", "#3B82F6", "#22C55E", "#EF4444", "#1F2937"],
    era: "2020s Modern", bestFor: "增长分析、转化优化、留存研究", avoid: "系统监控、财务报表",
    vars: { "--bg": "#F8FAFC", "--bg2": "#FFFFFF", "--card": "#FFFFFF", "--fg": "#1F2937", "--muted": "#6B7280", "--border": "#E5E7EB", "--accent": "#3B82F6", "--accent-fg": "#FFFFFF", "--accent2": "#22C55E", "--radius": "8px", "--radius-lg": "12px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 1px 3px rgba(15,23,42,.07)", "--shadow-lg": "0 10px 24px rgba(15,23,42,.11)" },
    css: `.bar:nth-child(1) i{height:96%!important;background:linear-gradient(180deg,#3B82F6,#93C5FD)}
.bar:nth-child(2) i{height:78%!important}
.bar:nth-child(3) i{height:62%!important}
.bar:nth-child(4) i{height:44%!important;background:linear-gradient(180deg,#F59E0B,#FCD34D)}
.bar:nth-child(5) i{height:30%!important;background:linear-gradient(180deg,#EF4444,#FCA5A5)}
.bars::after{content:"漏斗：访问 → 注册 → 激活 → 付费";text-align:center;color:var(--muted);font-size:10px;margin-top:8px}`
  },
  {
    id: "financial-dashboard", no: 36, name: "Financial Dashboard", zh: "财务仪表盘",
    cat: "bi", status: "supplemental",
    desc: "利润绿、亏损红、等宽数字与审计线索，严谨的财务语法让每一分钱来去分明。",
    keywords: ["财务", "盈亏配色", "等宽数字", "现金流", "审计"],
    colors: ["#F5F7FA", "#0B3B66", "#22C55E", "#EF4444", "#1F2937"],
    era: "2020s Modern", bestFor: "财务报表、预算跟踪、投资组合", avoid: "娱乐社交、非金融产品",
    vars: { "--bg": "#F5F7FA", "--bg2": "#FFFFFF", "--card": "#FFFFFF", "--fg": "#16233B", "--muted": "#5A6B85", "--border": "#DDE4EE", "--accent": "#0B3D91", "--accent-fg": "#FFFFFF", "--accent2": "#15803D", "--radius": "6px", "--radius-lg": "10px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 1px 3px rgba(15,30,60,.08)", "--shadow-lg": "0 10px 24px rgba(15,30,60,.12)" },
    css: `.kpi b,.table td{font-variant-numeric:tabular-nums}
.kpi:nth-child(1) b,.kpi:nth-child(2) b{color:#15803D}
.kpi:nth-child(3) b{color:#B91C1C}
.kpi{border-top:3px solid #0B3D66}
.table th{color:#3A5A80;text-transform:uppercase;font-size:10px;letter-spacing:.08em}`
  },
  {
    id: "sales-intelligence-dashboard", no: 37, name: "Sales Intelligence Dashboard", zh: "销售智能仪表盘",
    cat: "bi", status: "supplemental",
    desc: "销售作战室：管道漏斗、配额仪表与排行榜，金银铜牌让团队目标一目了然。",
    keywords: ["销售管道", "排行榜", "配额", "赢单率", "作战室"],
    colors: ["#FFF9EF", "#FFD700", "#C0C0C0", "#CD7F32", "#1F2937"],
    era: "2020s Modern", bestFor: "CRM 看板、销售管理、业绩追踪", avoid: "客服与 HR 后台",
    vars: { "--bg": "#FFF9EF", "--bg2": "#FFFFFF", "--card": "#FFFFFF", "--fg": "#2A1F12", "--muted": "#7A6A50", "--border": "#EBDDC2", "--accent": "#D97706", "--accent-fg": "#FFFFFF", "--accent2": "#B45309", "--radius": "8px", "--radius-lg": "12px", "--font": "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", "--font-display": "'Inter', system-ui, sans-serif", "--shadow": "0 2px 6px rgba(120,80,20,.09)", "--shadow-lg": "0 12px 28px rgba(120,80,20,.13)" },
    css: `.bars .bar:nth-child(1) i{background:linear-gradient(180deg,#FFD700,#B8860B)}
.bars .bar:nth-child(2) i{background:linear-gradient(180deg,#C0C0C0,#8C8C8C)}
.bars .bar:nth-child(3) i{background:linear-gradient(180deg,#CD7F32,#9C6B32)}
.table tbody tr:first-child{background:linear-gradient(90deg,#FFF7DB,transparent)}
.kpi{border-left:4px solid #D9A509}`
  },
  {
    id: "gradient-mesh-aurora-evolved", no: 65, name: "Gradient Mesh / Aurora Evolved", zh: "网格渐变 / 极光进化",
    cat: "general", status: "supplemental",
    desc: "全息棱镜式的多色网格渐变在深色画布上缓慢流转，iridescent 的色彩折射实验场。",
    keywords: ["网格渐变", "全息", "棱镜", "多色混合", "流动"],
    colors: ["#00FFFF", "#FF00FF", "#FFFF00", "#00FF66"],
    era: "2025+ Gradient Evolution", bestFor: "潮流品牌、活动页、创意首屏", avoid: "文本密集页、无障碍关键场景",
    vars: { "--bg": "#05060E", "--bg2": "rgba(8,10,22,.55)", "--card": "rgba(8,10,22,.55)", "--fg": "#F2F4FF", "--muted": "rgba(242,244,255,.72)", "--border": "rgba(255,255,255,.16)", "--accent": "#FF00FF", "--accent-fg": "#0B0414", "--accent2": "#00FFFF", "--radius": "14px", "--radius-lg": "18px", "--font": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--font-display": "'Space Grotesk', 'IBM Plex Sans', sans-serif", "--shadow": "0 14px 36px rgba(2,4,18,.5)", "--shadow-lg": "0 22px 50px rgba(2,4,16,.55)" },
    css: `body.demo::before{content:"";position:fixed;inset:-25%;z-index:0;pointer-events:none;background:radial-gradient(34% 40% at 20% 30%,rgba(0,255,255,.4),transparent 70%),radial-gradient(30% 36% at 76% 20%,rgba(255,0,255,.35),transparent 70%),radial-gradient(36% 40% at 62% 76%,rgba(255,255,0,.26),transparent 70%),radial-gradient(28% 32% at 28% 82%,rgba(0,255,102,.3),transparent 70%);filter:blur(52px);animation:meshFlow 9s ease-in-out infinite alternate}
@keyframes meshFlow{from{transform:translate3d(-4%,-2%,0) scale(1.02)}to{transform:translate3d(4%,3%,0) scale(1.1)}}
.top,.hero,.cards,.foot{position:relative;z-index:1}
.card{backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.16)}
.display{background:linear-gradient(100deg,#00FFFF,#FF00FF 35%,#FFFF00 65%,#00FF66);-webkit-background-clip:text;background-clip:text;color:transparent}
.btn{background:linear-gradient(120deg,#00E5FF,#FF00E5 55%,#AAFF00);box-shadow:0 10px 30px rgba(0,229,255,.35)}`
  },
  {
    id: "editorial-grid-magazine", no: 66, name: "Editorial Grid / Magazine", zh: "编辑网格 / 杂志排版",
    cat: "general", status: "active",
    desc: "杂志式编辑排版：非对称栅格、衬线大标题、首字下沉与拉引文，纸刊气质搬上网页。",
    keywords: ["杂志", "编辑排版", "非对称", "衬线", "印刷感"],
    colors: ["#171512", "#FCFBF7", "#8C2F1B", "#5A544A"],
    era: "2020s Editorial Digital", bestFor: "新闻、博客、深度报道与刊物", avoid: "仪表盘、电商列表、实时数据",
    vars: { "--bg": "#FCFBF7", "--bg2": "#F4F1EA", "--card": "#FFFFFF", "--fg": "#171512", "--muted": "#5A544A", "--border": "#E2DDD2", "--accent": "#171512", "--accent-fg": "#FCFBF7", "--accent2": "#8C2F1B", "--radius": "0px", "--radius-lg": "0px", "--font": "'Playfair Display', Georgia, 'Times New Roman', serif", "--font-display": "'Playfair Display', Georgia, 'Times New Roman', serif", "--shadow": "none", "--shadow-lg": "none" },
    css: `.kicker{color:#8C2F1B;letter-spacing:.26em;text-transform:uppercase;font-family:'Inter',system-ui,sans-serif;font-size:11px}
.kicker::before{background:#8C2F1B}
.display{font-weight:900;letter-spacing:-.035em}
.lead{font-size:18px;color:#4A453C;max-width:640px}
.nav a{font-family:'Inter',system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;font-size:11px;color:#3A362E}
.btn{font-family:'Inter',system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;font-size:12px;border-radius:0}
.btn.ghost{background:transparent;color:#171512;border:1px solid #171512}
.card{border:0;border-top:3px solid #171512;border-radius:0;background:transparent;box-shadow:none;transform:none!important;padding:22px 2px}
.cards{gap:26px}
.card h3{font-size:19px;letter-spacing:-.01em}
.icon{border-radius:0;background:#8C2F1B}
.icon::after{display:none}
.foot{border-top:3px double #171512;font-family:'Inter',system-ui,sans-serif}`
  }
];

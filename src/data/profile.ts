export type Metric = {
  label: string;
  value: string;
  detail: string;
  project: string;
};

export type Experience = {
  period: string;
  organization: string;
  role: string;
  summary: string;
  highlights: string[];
};

export type CaseStudy = {
  id: string;
  title: string;
  subtitle: string;
  context: string;
  goal: string;
  actions: string[];
  results: Metric[];
  tags: string[];
};

export type SkillGroup = {
  name: string;
  scenario: string;
  skills: string[];
};

export type Capability = {
  name: string;
  score: number;
  proof: string;
};

export const profile = {
  name: "杨穗瑜",
  headline: "用户增长运营候选人",
  email: "sueyyang1@163.com",
  location: "广州 / 香港",
  summary:
    "具备海外广告投放、数据分析、产品项目与商业研究经验，擅长把目标拆成可验证指标，再通过素材、渠道、区域和用户洞察做持续优化。",
  education: [
    "香港大学 计算机科学与技术 硕士（已录取，2026.09-2027.11）",
    "广东外语外贸大学 软件工程 本科（GPA 3.81/4.0，排名 5/170）",
  ],
  honors:
    "校级一等奖学金、校级三好标兵、第十四届挑战杯广东省铜奖、第十八届挑战杯广东省铜奖、广东省大学生计算机设计大赛三等奖、国家级大创优秀结项",
};

export const heroMetrics: Metric[] = [
  {
    label: "出海产品",
    value: "18+",
    detail: "覆盖喜马拉雅国际版等多类出海 app",
    project: "网易海外广告投放",
  },
  {
    label: "广告账户",
    value: "50+",
    detail: "跨 Facebook、TikTok、Google 平台运营",
    project: "网易海外广告投放",
  },
  {
    label: "日均预算",
    value: "$2w+",
    detail: "负责预算管理、上线投放与数据追踪",
    project: "网易海外广告投放",
  },
  {
    label: "素材提需",
    value: "5000+",
    detail: "基于跑量版式持续迭代广告素材",
    project: "网易海外广告投放",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "bibo",
    title: "BIBO 南非广告代投 ROI 优化",
    subtitle: "从素材赛马到区域精细化投放，推动 ROI 达成并放大预算",
    context:
      "出海社交 App BIBO 接入网易广告效果投流业务组，广告主原自投效果不佳，需要在南非蓝海市场快速验证投放效率。",
    goal:
      "在保障回收目标的同时控制 CPI，关键指标为 D0-ROI > 30%、D7-ROI > 75%、CPI < $0.6。",
    actions: [
      "基于竞品调研和产品特性拆分多版式素材，小预算并行测试，快速定位有效创意。",
      "拉取近 7 至 14 天素材数据，围绕消耗、ROI、CPI 筛选跑量素材，并迭代文案、模特和内容结构。",
      "将混合国家投放拆为区域测试，降低低 ROI 区域预算，把资源集中到高 ROI 广告计划。",
      "增加斯瓦希里语素材版本，复用已验证跑量素材完成语言迁移和本地化适配。",
    ],
    results: [
      {
        label: "D0-ROI",
        value: "32% -> 41%",
        detail: "短期回收明显提升",
        project: "BIBO",
      },
      {
        label: "D7-ROI",
        value: "58% -> 82%",
        detail: "超额完成广告主 KPI",
        project: "BIBO",
      },
      {
        label: "日预算",
        value: "$500 -> $1500",
        detail: "预算规模提升 200%",
        project: "BIBO",
      },
    ],
    tags: ["海外投放", "素材测试", "ROI 优化", "区域策略", "本地化"],
  },
  {
    id: "qingqing",
    title: "“青青子勤”助农电商平台",
    subtitle: "从用户调研、产品搭建到校园运营的完整项目闭环",
    context:
      "项目围绕乡村振兴与勤工助学需求，连接地方特色手工艺品供给和大学生消费、送礼、体验需求。",
    goal:
      "打造电商平台、线下展销和校园运营结合的助农商业模式，提升产品销售渠道和学生实践机会。",
    actions: [
      "设计问卷并回收 650+ 样本，实地调研 10+ 乡村企业与手工艺点，形成用户画像和选品策略。",
      "主导小程序“守艺匠心”从需求分析、原型设计到开发完成，并联动线下展销空间。",
      "设计礼品化改造、个性化定制与 DIY 体验三类产品线，提升文化与情感附加值。",
      "统筹 5 场校园线下活动，结合社群运营与内容传播完成用户触达和转化。",
    ],
    results: [
      {
        label: "调研样本",
        value: "650+",
        detail: "支撑用户画像与产品策略",
        project: "青青子勤",
      },
      {
        label: "线下活动",
        value: "5 场",
        detail: "地推、沉浸体验与非遗推广",
        project: "青青子勤",
      },
      {
        label: "转化率",
        value: "10% -> 50%",
        detail: "活动现场转化提升",
        project: "青青子勤",
      },
    ],
    tags: ["用户调研", "产品原型", "校园运营", "社群转化", "项目管理"],
  },
  {
    id: "robotics",
    title: "人形机器人行业研究",
    subtitle: "用产业链框架支持投资研究和商业判断",
    context:
      "在私募基金行业研究实习期间，聚焦人形机器人赛道，追踪政策、技术、产业链和商业化路径。",
    goal:
      "形成系统研究框架、竞品对比矩阵和调研纪要，为投资决策提供及时信息支持。",
    actions: [
      "运用 BEAT 法则搭建产业链研究框架，每日追踪财联社、机器之心等信息源。",
      "围绕工业、特种作业、消费级场景和多模态感知、核心零部件、大模型等模块拆解产品能力。",
      "系统分析 16 家产业链公司在产品形态、应用场景与商业模式上的差异。",
      "参与产业链上下游调研，对接行业专家、上市公司高管及投资机构，独立撰写访谈纪要。",
    ],
    results: [
      {
        label: "行业日报",
        value: "60+ 篇",
        detail: "持续支持研究判断",
        project: "行业研究",
      },
      {
        label: "公司分析",
        value: "16 家",
        detail: "形成竞品对比矩阵",
        project: "行业研究",
      },
      {
        label: "访谈纪要",
        value: "15+ 篇",
        detail: "提炼技术趋势与商业化路径",
        project: "行业研究",
      },
    ],
    tags: ["行业研究", "竞品分析", "商业模式", "专家访谈", "结构化表达"],
  },
];

export const capabilities: Capability[] = [
  {
    name: "增长投放",
    score: 92,
    proof: "管理 50+ 广告账户，围绕 ROI、CPI、预算和素材效率做持续优化。",
  },
  {
    name: "数据分析",
    score: 88,
    proof: "使用 Python、SQL、Excel 做数据清洗、查询、特征分析和可视化表达。",
  },
  {
    name: "用户研究",
    score: 84,
    proof: "完成 650+ 问卷样本和 10+ 实地调研，沉淀用户画像与产品策略。",
  },
  {
    name: "项目管理",
    score: 86,
    proof: "统筹小程序、展销空间、校园活动、供应商与学生团队协同落地。",
  },
  {
    name: "产品理解",
    score: 82,
    proof: "具备软件工程背景，能从需求分析、原型设计到产品迭代理解业务闭环。",
  },
  {
    name: "内容运营",
    score: 78,
    proof: "使用 Canva、秀米、剪映完成公众号编辑、视觉素材和视频内容制作。",
  },
];

export const experiences: Experience[] = [
  {
    period: "2026.01 - 2026.05",
    organization: "广州网易计算机系统有限公司",
    role: "智能网络产品部 海外广告投放优化实习生",
    summary:
      "为出海 app 客户进行 Facebook、TikTok、Google 三大平台代投放运营，负责预算管理、素材迭代、上线投放和数据追踪。",
    highlights: [
      "累计负责 18+ 出海产品、50+ 广告账户投放。",
      "日均预算管理 $2w+，素材提需累计产出广告 5000+。",
      "针对欧美、东南亚及中东市场进行全链路投放优化。",
    ],
  },
  {
    period: "2025.03 - 2025.08",
    organization: "广州天证私募基金管理有限公司",
    role: "行业研究实习生",
    summary:
      "聚焦人形机器人赛道，搭建产业链研究框架，完成行业日报、产品研究、竞品矩阵和访谈纪要。",
    highlights: [
      "累计撰写行业日报 60+ 篇。",
      "系统分析 16 家产业链公司的产品形态、应用场景与商业模式。",
      "独立撰写 15+ 篇访谈纪要。",
    ],
  },
  {
    period: "国家级大创项目",
    organization: "“青青子勤”助农电商平台",
    role: "项目组长",
    summary:
      "以非遗手工艺和地方特色产业为切入点，打造电商平台、线下展销和校园运营结合的助农商业模式。",
    highlights: [
      "回收 650+ 问卷样本，实地调研 10+ 乡村企业与手工艺点。",
      "主导小程序从需求分析、原型设计到开发完成。",
      "组织 5 场线下活动，活动现场转化率从 10% 提升至 50%。",
    ],
  },
  {
    period: "2022.09 - 2027.11",
    organization: "广东外语外贸大学 / 香港大学",
    role: "软件工程本科 / 计算机科学与技术硕士",
    summary:
      "具备软件工程与计算机科学背景，能够把业务运营问题拆解为数据、产品与流程问题。",
    highlights: [
      "本科 GPA 3.81/4.0，排名 5/170。",
      "获校级一等奖学金、校级三好标兵等荣誉。",
      "已录取香港大学计算机科学与技术硕士。",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    name: "数据分析",
    scenario: "投放复盘、业务分析、指标追踪",
    skills: ["Python", "NumPy", "Pandas", "Matplotlib", "SQL", "MySQL"],
  },
  {
    name: "运营表达",
    scenario: "策略汇报、活动策划、内容制作",
    skills: ["Excel", "PPT", "Word", "Xmind", "幕布", "Canva"],
  },
  {
    name: "内容工具",
    scenario: "公众号编辑、视频剪辑、素材协作",
    skills: ["秀米", "剪映", "社群运营", "活动执行"],
  },
  {
    name: "语言与证书",
    scenario: "跨市场沟通、金融与商业理解",
    skills: ["雅思 6.5", "CET-6", "基金从业资格证", "普通话二级甲等"],
  },
];

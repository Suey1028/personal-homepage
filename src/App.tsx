import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  ChevronRight,
  Database,
  LineChart,
  Mail,
  MapPin,
  MousePointer2,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  capabilities,
  caseStudies,
  experiences,
  heroMetrics,
  profile,
  skillGroups,
  type CaseStudy,
  type Metric,
} from "./data/profile";

const navItems = [
  { href: "#battle", label: "增长战报" },
  { href: "#capabilities", label: "能力雷达" },
  { href: "#timeline", label: "项目时间线" },
  { href: "#skills", label: "工具栈" },
];

function MetricTile({ metric }: { metric: Metric }) {
  return (
    <article className="metric-tile">
      <span>{metric.label}</span>
      <strong>{metric.value}</strong>
      <p>{metric.detail}</p>
    </article>
  );
}

function CaseSelector({
  cases,
  active,
  onChange,
}: {
  cases: CaseStudy[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="case-selector" aria-label="案例选择">
      {cases.map((item) => (
        <button
          className={item.id === active ? "active" : ""}
          key={item.id}
          onClick={() => onChange(item.id)}
          type="button"
        >
          <span>{item.title}</span>
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

function CaseStudyPanel({ study }: { study: CaseStudy }) {
  return (
    <article className="case-panel">
      <div className="section-kicker">
        <Target size={17} aria-hidden="true" />
        Case Study
      </div>
      <h3>{study.title}</h3>
      <p className="case-subtitle">{study.subtitle}</p>

      <div className="case-grid">
        <div>
          <span className="mini-label">背景</span>
          <p>{study.context}</p>
        </div>
        <div>
          <span className="mini-label">目标</span>
          <p>{study.goal}</p>
        </div>
      </div>

      <div className="playbook">
        {study.actions.map((action, index) => (
          <div className="playbook-step" key={action}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p>{action}</p>
          </div>
        ))}
      </div>

      <div className="result-strip">
        {study.results.map((metric) => (
          <MetricTile key={`${study.id}-${metric.label}`} metric={metric} />
        ))}
      </div>

      <div className="tag-row">
        {study.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </article>
  );
}

function OperationsMap() {
  const steps = [
    { label: "目标拆解", value: "ROI / CPI / 预算", width: "95%" },
    { label: "素材测试", value: "版式 / 文案 / 模特", width: "86%" },
    { label: "区域精细化", value: "预算迁移 / 语言适配", width: "78%" },
    { label: "结果复盘", value: "D7-ROI 82%", width: "91%" },
  ];

  return (
    <div className="ops-map" aria-label="增长运营工作流">
      <div className="ops-map-header">
        <LineChart size={20} aria-hidden="true" />
        <span>Growth Operating System</span>
      </div>
      {steps.map((step) => (
        <div className="ops-row" key={step.label}>
          <div>
            <strong>{step.label}</strong>
            <span>{step.value}</span>
          </div>
          <div className="ops-bar" aria-hidden="true">
            <i style={{ width: step.width }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function App() {
  const [activeCaseId, setActiveCaseId] = useState(caseStudies[0].id);
  const activeCase = useMemo(
    () => caseStudies.find((item) => item.id === activeCaseId) ?? caseStudies[0],
    [activeCaseId],
  );

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="回到首页">
          <span>YSY</span>
          <strong>Growth Ops Portfolio</strong>
        </a>
        <nav aria-label="页面导航">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="mail-link" href={`mailto:${profile.email}`}>
          <Mail size={17} aria-hidden="true" />
          联系
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <BriefcaseBusiness size={17} aria-hidden="true" />
            用户 / 增长运营面试主页
          </div>
          <h1>{profile.name}</h1>
          <h2>{profile.headline}</h2>
          <p>{profile.summary}</p>
          <div className="hero-actions">
            <a className="primary-action" href="#battle">
              查看增长战报
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="secondary-action" href={`mailto:${profile.email}`}>
              <Mail size={18} aria-hidden="true" />
              {profile.email}
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <MapPin size={16} aria-hidden="true" />
              {profile.location}
            </span>
            <span>
              <Database size={16} aria-hidden="true" />
              软件工程 + 增长运营 + 数据分析
            </span>
          </div>
        </div>

        <div className="hero-dashboard">
          <OperationsMap />
          <div className="metric-grid">
            {heroMetrics.map((metric) => (
              <MetricTile key={metric.label} metric={metric} />
            ))}
          </div>
        </div>
      </section>

      <section className="education-band" aria-label="教育和荣誉">
        <div>
          <span className="mini-label">Education</span>
          {profile.education.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
        <div>
          <span className="mini-label">Honors</span>
          <p>{profile.honors}</p>
        </div>
      </section>

      <section className="section" id="battle">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              <TrendingUp size={17} aria-hidden="true" />
              Growth Battle Report
            </div>
            <h2>把投放目标拆成可验证的增长动作</h2>
          </div>
          <p>
            面试官可以从这里快速看到：如何理解目标、如何设计实验、如何复盘数据，以及结果是否能被指标证明。
          </p>
        </div>
        <div className="battle-layout">
          <CaseSelector cases={caseStudies} active={activeCaseId} onChange={setActiveCaseId} />
          <CaseStudyPanel study={activeCase} />
        </div>
      </section>

      <section className="section split-section" id="capabilities">
        <div className="section-heading compact">
          <div>
            <div className="section-kicker">
              <BarChart3 size={17} aria-hidden="true" />
              Capability Radar
            </div>
            <h2>能力雷达</h2>
          </div>
          <p>能力分布来自简历中的项目证据，用业务成果而不是空泛关键词来表达。</p>
        </div>
        <div className="capability-list">
          {capabilities.map((item) => (
            <article className="capability-item" key={item.name}>
              <div className="capability-top">
                <strong>{item.name}</strong>
                <span>{item.score}</span>
              </div>
              <div className="capability-bar" aria-label={`${item.name} ${item.score} 分`}>
                <i style={{ width: `${item.score}%` }} />
              </div>
              <p>{item.proof}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="timeline">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              <MousePointer2 size={17} aria-hidden="true" />
              Experience Timeline
            </div>
            <h2>项目时间线</h2>
          </div>
          <p>从广告投放、行业研究到助农电商项目，经历共同指向“数据驱动的增长运营”。</p>
        </div>
        <div className="timeline">
          {experiences.map((item) => (
            <article className="timeline-item" key={`${item.period}-${item.organization}`}>
              <div className="timeline-date">{item.period}</div>
              <div className="timeline-content">
                <span>{item.organization}</span>
                <h3>{item.role}</h3>
                <p>{item.summary}</p>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <div>
            <div className="section-kicker">
              <Database size={17} aria-hidden="true" />
              Tool Stack
            </div>
            <h2>技能工具栈</h2>
          </div>
          <p>按实际业务使用场景组织，方便快速判断上手岗位后的工作方式。</p>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.name}>
              <span>{group.name}</span>
              <h3>{group.scenario}</h3>
              <div className="tag-row">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <p>杨穗瑜 · 用户增长运营 · 海外投放 / 数据分析 / 项目管理</p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </footer>
    </main>
  );
}

export default App;

import React from 'react'
import { useParams, Link } from 'react-router-dom'
import './ProjectDetail.css'

function ProjectDetail() {
  const { slug } = useParams()

  // Mock project data - in real app, fetch based on slug
  const project = {
    title: '项目综合：重新定义账本。',
    heroImage: '[项目主视觉图占位]',
    overview: {
      background: '桌面移动横跨设备的复杂账单工具，用户埋怨着UI凌乱、重要数据碎片化深藏看板。历史数据成倍增 加，导致无效的操作模式，迫使管理者依赖 Excel 导出和手动分析。',
      goal: '创建一个流畅的、数据丰富的台账系统，将长期分析，实时警报和明晰的用户控制整合在一起。'
    },
    role: {
      title: '我的角色与挑战',
      myRole: '产品经理，主持',
      responsibilities: [
        '需求采集与精算分析',
        '构建信息架构和用户流程',
        '产品规格定义草案',
        '与工程和设计协作进行迭代',
        '成功指标定义'
      ]
    },
    approach: {
      title: '方法与洞察',
      phases: [
        {
          title: '发现阶段',
          description: '通过用户采访和会话记录分析，我们发现了一个共同的用户心智模型：用户需要一个 "仪表盘概览"，而不是多个碎片化的筛选器。我们绘制了关键的支付节点，识别了关键的疼痛点，然后绘制了用户旅程图来模拟关键任务流。'
        },
        {
          title: '定义阶段',
          description: '基于研究，我创建了信息架构蓝图，优先考虑可视化仪表板，关键指标前置，高级筛选器隐藏在需要时可访问的面板中。开发了分层导航方案，以适应休闲用户和高级用户。'
        }
      ]
    },
    deliverables: {
      title: '核心交付物',
      items: [
        { type: '用户研究报告', label: '[用户研究报告占位]' },
        { type: 'PRD 文档', label: '[PRD 文档占位]' },
        { type: '信息架构图', label: '[信息架构图占位]' },
        { type: '线框图', label: '[线框图占位]' },
        { type: '高保真原型', label: '[高保真原型占位]' },
        { type: '数据看板设计', label: '[数据看板设计占位]' }
      ]
    },
    outcomes: {
      title: '成果与反思',
      metrics: [
        { value: '85%', label: '用户满意度提升' },
        { value: '120万', label: '月活跃用户' }
      ],
      reflection: '通过这个项目，我深刻地理解了在密集数据的背景中，用户体验的一切都取决于信息层次结构。复杂不等于混乱，而需要深思熟虑的展示。每一次迭代都强化了产品思维的核心：倾听用户，映射他们的心智模型，然后用技术实现它们。'
    }
  }

  return (
    <div className="project-detail-page fade-in">
      {/* Back Button */}
      <div className="container">
        <Link to="/projects" className="back-button">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          返回项目
        </Link>
      </div>

      {/* Hero Section */}
      <section className="project-hero">
        <div className="container">
          <h1 className="project-detail-title">{project.title}</h1>
        </div>
      </section>

      {/* Hero Image */}
      <section className="project-hero-image-section">
        <div className="container">
          <div className="project-hero-image">
            <span>{project.heroImage}</span>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Background & Goal */}
      <section className="section">
        <div className="container">
          <div className="project-section">
            <div className="section-label">01 — 背景</div>
            <h2 className="section-heading">背景与目标</h2>
            <div className="two-column-grid">
              <div className="column">
                <h3 className="column-heading">背景</h3>
                <p>{project.overview.background}</p>
              </div>
              <div className="column">
                <h3 className="column-heading">目标</h3>
                <p>{project.overview.goal}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Role & Challenge */}
      <section className="section">
        <div className="container">
          <div className="project-section">
            <div className="section-label">02 — 角色</div>
            <h2 className="section-heading">{project.role.title}</h2>
            <div className="role-content">
              <div className="role-info">
                <strong>我的角色：</strong> {project.role.myRole}
              </div>
              <ul className="responsibilities-list">
                {project.role.responsibilities.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Approach */}
      <section className="section">
        <div className="container">
          <div className="project-section">
            <div className="section-label">03 — 方法</div>
            <h2 className="section-heading">{project.approach.title}</h2>
            <div className="approach-phases">
              {project.approach.phases.map((phase, index) => (
                <div key={index} className="phase-item">
                  <h3 className="phase-title">{phase.title}</h3>
                  <p className="phase-description">{phase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Deliverables */}
      <section className="section">
        <div className="container">
          <div className="project-section">
            <div className="section-label">04 — 交付</div>
            <h2 className="section-heading">{project.deliverables.title}</h2>
            <div className="deliverables-grid">
              {project.deliverables.items.map((item, index) => (
                <div key={index} className="deliverable-item">
                  <div className="deliverable-placeholder">
                    <span>{item.label}</span>
                  </div>
                  <div className="deliverable-type">{item.type}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Outcomes */}
      <section className="section section-inverted">
        <div className="container">
          <div className="project-section">
            <div className="section-label" style={{ color: 'var(--background)' }}>05 — 成果</div>
            <h2 className="section-heading" style={{ color: 'var(--background)' }}>{project.outcomes.title}</h2>
            
            <div className="outcomes-metrics">
              {project.outcomes.metrics.map((metric, index) => (
                <div key={index} className="metric-item">
                  <div className="metric-value">{metric.value}</div>
                  <div className="metric-label">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="reflection-box">
              <p>{project.outcomes.reflection}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProjectDetail

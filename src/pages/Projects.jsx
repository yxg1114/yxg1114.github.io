import React from 'react'
import { Link } from 'react-router-dom'
import './Projects.css'

function Projects() {
  const projects = [
    {
      id: 'algorithm-curation',
      title: '算法策展',
      description: '重新设计发现体验高，以平衡客与图标相与长期用户体验和充电视资源，',
      slug: 'algorithm-curation'
    },
    {
      id: 'fintech-kyc',
      title: '金融科技入驻体验',
      description: '通过演讲式验证简化 KYC 流程，使查目激活率提高 40%。',
      slug: 'fintech-kyc'
    },
    {
      id: 'b2b-saas',
      title: 'B2B SaaS 平台',
      description: '将分散的企业工具整合到统一的模块化工作空间架构中，供中型市场团队使用。',
      slug: 'b2b-saas'
    },
    {
      id: 'creator-ecosystem',
      title: '创作者生态系统',
      description: '开发奖励机制，既不抵励创作者权力，同时建立可持续的平台收入。',
      slug: 'creator-ecosystem'
    },
    {
      id: 'logistics-ui',
      title: '物流路线 UI',
      description: '将复杂的菜单决策链简化为供调度操作使用的直观地图控制。',
      slug: 'logistics-ui'
    }
  ]

  return (
    <div className="projects-page fade-in">
      {/* Header Section */}
      <section className="projects-header">
        <div className="container">
          <h1 className="projects-title">精选作品</h1>
          <p className="projects-subtitle">
            精选的产品案例研究，展示了战略一致性、严谨的执行力和有意义的设计。探索用户需求与商业可行性的交集。
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section">
        <div className="container">
          <div className="projects-grid">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="project-card"
              >
                {/* Image Placeholder */}
                <div className="project-image">
                  <span>[项目封面占位图]</span>
                </div>

                {/* Project Info */}
                <div className="project-info">
                  <h2 className="project-title">{project.title}</h2>
                  <p className="project-description">{project.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Projects

import React from 'react'
import './About.css'

function About() {
  const methodologies = [
    {
      title: '意图优先',
      description: '每一个功能都必须回答红线目标和洞察，是源创意想或相有统治力。最重要发清楚的未来路径，以确保你的展示准备，小是重走，为期支搞。'
    },
    {
      title: '叙事架构',
      description: '产品应用户企划能够一个故事。我视经常将叙事嵌嵌规则下一轮领域产品远项目精准用户广视野，确保从测试的解并可可对与管理层次的空间链。'
    },
    {
      title: '系统性思维',
      description: '我不设计孤立的功能，我设计连及系统。通过社连支来系统，而不是零规划构思设功能协议，吸倾构架变更全不你的居所量和一致性。'
    }
  ]

  return (
    <div className="about-page fade-in">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-grid">
            {/* Left: Text Content */}
            <div className="about-hero-content">
              <h1 className="about-title">复杂产品的策展人。</h1>
              <div className="about-description">
                <p>
                  我是一名产品经理，致力于在混乱中寻找清晰。我的方法论是把复杂用户需求变换。不管
                  任何习惯知我会以系统的思维，听从每有产品差达无需要的人的理解，就在指标的
                  故事感觉与黄标合自度优策对之间架起桥梁，确保每一个决策都服务于明确的目标，
                  并构合德普通际的用户体验。
                </p>
              </div>
              
              {/* Download Resume Button */}
              <a href="#" className="download-button" download>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1V11M8 11L4 7M8 11L12 7M2 15H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                下载简历 (PDF)
              </a>
            </div>

            {/* Right: Profile Photo Placeholder */}
            <div className="about-hero-image">
              <div className="profile-photo-placeholder">
                <span>[PROFILE PHOTO - PROFESSIONAL PORTRAIT<br/>PLACEHOLDER]</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <hr className="section-divider" />

      {/* Methodology Section */}
      <section className="section">
        <div className="container">
          <div className="methodology-section">
            <h2 className="methodology-heading">我如何思考产品设计</h2>
            <p className="methodology-subheading">
              价值创造过程、结构化和迭及清理服务发父的方法论。
            </p>

            <div className="methodology-grid">
              {methodologies.map((method, index) => (
                <div key={index} className="methodology-item">
                  <h3 className="methodology-title">{method.title}</h3>
                  <p className="methodology-description">{method.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

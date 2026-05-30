import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  const entryCards = [
    {
      id: '01',
      title: '关于我',
      description: '探索我背后的故事，理解用户产品思路，商业可行性和能力技术可行性的平衡。',
      link: '/about',
      buttonLabel: '阅读更多',
      variant: 'text'
    },
    {
      id: '02',
      title: '作品集',
      description: '在这中年展示我所涉猎的作品，深入查看我的问题空间，以及为解决它们创造的解决方案。',
      link: '/projects',
      buttonLabel: '查看我的研究项目',
      variant: 'text'
    },
    {
      id: '03',
      title: '联系我',
      description: '随时欢迎交流。无论您想谈论职业机会至是需设计，让我们开一起构开一些有意义的东西。',
      link: '/contact',
      buttonLabel: '发起对话',
      variant: 'text'
    }
  ]

  return (
    <div className="home-page fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            {/* Hero text */}
            <div className="hero-text">
              <h1 className="hero-title">
                你好，我是 Pyrrho。
              </h1>
              <p className="hero-subtitle">
                将意图构建为有影响力的产品叙事。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <hr className="section-divider" />

      {/* Entry Cards Section */}
      <section className="section">
        <div className="container">
          <div className="entry-cards">
            {entryCards.map((card) => (
              <div key={card.id} className="entry-card">
                <div className="entry-card-number">{card.id}</div>
                <h2 className="entry-card-title">{card.title}</h2>
                <p className="entry-card-description">{card.description}</p>
                <Link
                  to={card.link}
                  className={`entry-card-button entry-card-button-${card.variant}`}
                >
                  {card.buttonLabel}
                  {card.variant !== 'text' && (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

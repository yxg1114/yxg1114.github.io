import React from 'react'
import './Footer.css'

function Footer() {
  const socialLinks = [
    { name: 'Email', label: '邮箱', url: 'mailto:contact@example.com' },
    { name: 'GitHub', label: 'GitHub', url: 'https://github.com' },
    { name: '小红书', label: '小红书', url: '#' },
    { name: '微博', label: '微博微博', url: '#' }
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">Pyrrho</div>
            <div className="footer-copyright">
              © 2026 Pyrrho design
            </div>
          </div>

          {/* Social Links */}
          <div className="footer-links">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                className="footer-link"
                target={link.name !== 'Email' ? '_blank' : undefined}
                rel={link.name !== 'Email' ? 'noopener noreferrer' : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

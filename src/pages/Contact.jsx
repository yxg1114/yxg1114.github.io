import React, { useState } from 'react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('表单已提交！（这是一个演示）')
  }

  const contactMethods = [
    { label: 'Email', value: 'contact@example.com', href: 'mailto:contact@example.com' },
    { label: 'GitHub', value: 'github.com/username', href: 'https://github.com' },
    { label: '小红书', value: '@username', href: '#' }
  ]

  return (
    <div className="contact-page fade-in">
      {/* Header */}
      <section className="contact-header">
        <div className="container">
          <h1 className="contact-title">联系</h1>
          <p className="contact-subtitle">
            对有关产品策略、展望和架构设计什有意见开放态度。
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Left: Contact Form */}
            <div className="contact-form-section">
              <form className="contact-form" onSubmit={handleSubmit}>
                {/* Name Field */}
                <div className="form-group">
                  <label htmlFor="name" className="form-label">姓名</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    placeholder="张三"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Email Field */}
                <div className="form-group">
                  <label htmlFor="email" className="form-label">邮箱</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    placeholder="zhangsan@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Message Field */}
                <div className="form-group">
                  <label htmlFor="message" className="form-label">留言</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    placeholder="您的留言详情..."
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Submit Button */}
                <button type="submit" className="submit-button">
                  发送咨询
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>
            </div>

            {/* Right: Contact Methods */}
            <div className="contact-methods-section">
              <h3 className="methods-heading">直接联系</h3>
              
              <div className="contact-methods">
                {contactMethods.map((method, index) => (
                  <a
                    key={index}
                    href={method.href}
                    className="contact-method"
                    target={method.label !== 'Email' ? '_blank' : undefined}
                    rel={method.label !== 'Email' ? 'noopener noreferrer' : undefined}
                  >
                    <div className="method-label">{method.label}</div>
                    <div className="method-value">{method.value}</div>
                  </a>
                ))}
              </div>

              {/* WeChat QR Code Placeholder */}
              <div className="wechat-section">
                <h3 className="wechat-heading">微信</h3>
                <div className="wechat-qr-placeholder">
                  <span>[微信二维码占位图]</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact

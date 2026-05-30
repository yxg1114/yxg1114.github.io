import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './styles/App.css'

// 导入组件
import Header from './components/Header'
import Footer from './components/Footer'

// 导入页面组件
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Contact from './pages/Contact'

function App() {
  return (
    <Router>
      <div className="app">
        {/* 导航栏组件 */}
        <Header />
        
        {/* 主内容区域 */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        {/* 页脚组件 */}
        <Footer />
      </div>
    </Router>
  )
}

export default App

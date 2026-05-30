# Pyrrho - 产品经理个人网站

基于 React + Vite 构建的极简主义个人作品集网站，采用 Minimalist Monochrome 设计系统。

## 🎨 设计风格

**Minimalist Monochrome** - 纯黑白极简主义设计
- 纯黑 (#000000) 和纯白 (#FFFFFF) 配色
- 衬线字体 (Playfair Display) 的戏剧性排版
- 尖角几何 (0px border-radius)
- 线条结构而非阴影
- 编辑式高端视觉语言

## 📁 项目结构

```
personal_web/
├── public/                 # 静态资源目录
├── src/
│   ├── assets/            # 资源文件（图片、字体等）
│   ├── components/        # 可复用组件
│   │   ├── Header.jsx     # 导航栏组件
│   │   ├── Footer.jsx     # 页脚组件
│   │   └── Button.jsx     # 按钮组件
│   ├── pages/             # 页面组件
│   │   ├── Home.jsx       # 首页（Hero + 入口卡片）
│   │   ├── About.jsx      # 关于我页面
│   │   ├── Projects.jsx   # 项目列表页
│   │   ├── ProjectDetail.jsx  # 项目详情页
│   │   └── Contact.jsx    # 联系页面
│   ├── styles/            # 样式文件
│   │   ├── index.css      # 全局样式 + 设计系统变量
│   │   └── App.css        # App组件样式
│   ├── App.jsx            # 根组件 + 路由配置
│   └── main.jsx           # 应用入口
├── index.html             # HTML模板
├── package.json           # 项目配置
└── vite.config.js         # Vite配置
```

## 🚀 开始使用

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📄 页面说明

### 1. 首页 (`/`)
- Hero区域：大标题 + 副标题 + 装饰性几何图形
- 三个入口卡片：关于我、作品集、联系我

### 2. 关于我 (`/about`)
- 个人简介 + 照片占位符
- 下载简历按钮
- 方法论展示（意图优先、叙事架构、系统性思维）

### 3. 项目列表 (`/projects`)
- 网格布局展示项目卡片
- 项目预览图占位符
- 悬停效果：边框加粗 + 颜色反转

### 4. 项目详情 (`/projects/:slug`)
- 项目标题 + 主视觉图
- 背景与目标
- 角色与挑战
- 方法与洞察
- 核心交付物（占位符网格）
- 成果与反思（黑色反转区域）

### 5. 联系页 (`/contact`)
- 联系表单（姓名、邮箱、留言）
- 直接联系方式（Email、GitHub、小红书）
- 微信二维码占位符

## 🎨 设计系统

### 颜色变量
```css
--background: #FFFFFF        /* 纯白背景 */
--foreground: #000000        /* 纯黑前景 */
--muted: #F5F5F5            /* 浅灰背景 */
--muted-foreground: #525252  /* 深灰文字 */
--border: #000000           /* 黑色边框 */
--border-light: #E5E5E5     /* 浅灰边框 */
```

### 字体
- **Display/标题**: `Playfair Display` (衬线字体)
- **正文**: `Source Serif 4` (衬线字体)
- **等宽/标签**: `JetBrains Mono` (等宽字体)

### 排版尺寸
- Hero标题: 5rem - 8rem (响应式)
- 页面标题: 2.5rem - 4rem
- 章节标题: 1.75rem - 2.5rem
- 正文: 1rem - 1.125rem

### 间距
- 容器最大宽度: 72rem (1152px)
- 章节间距: 6rem 垂直padding
- 分隔线: 4px 黑色实线

## 🔧 技术栈

- **React 18** - UI框架
- **Vite** - 构建工具（快速热更新）
- **React Router v6** - 路由管理
- **CSS3** - 样式（CSS Variables + Flexbox + Grid）

## ✨ 交互特性

### 悬停效果
- 项目卡片: 边框加粗 (1px → 2px) + 颜色反转
- 按钮: 即时颜色反转 (100ms)
- 链接: 下划线加粗

### 焦点状态（无障碍）
- 所有交互元素: 3px黑色轮廓 + 3px偏移
- 表单输入: 底部边框加粗 (2px → 4px)

### 页面过渡
- Fade-in 效果 (0.6s)
- 平滑滚动

## 📱 响应式设计

### 断点
- 移动端: 320px - 767px
- 平板: 768px - 1023px
- 桌面: 1024px+

### 适配策略
- 单列布局（移动端）→ 多列网格（桌面）
- 字体缩放 (clamp)
- 导航折叠为汉堡菜单（移动端）

## 🎯 特色功能

1. **固定顶部导航** - 滚动时保持可见
2. **活动链接高亮** - 当前页面导航项加粗 + 下划线
3. **表单验证** - 必填字段验证
4. **占位符系统** - 图片位置使用带标签的边框框
5. **纹理叠加** - 全局细微横线纹理（0.015透明度）

## 📝 待开发功能

- [ ] 添加真实项目图片
- [ ] 实现表单提交功能（后端接口）
- [ ] 添加页面过渡动画
- [ ] 优化SEO元标签
- [ ] 添加暗色模式切换
- [ ] 集成CMS进行内容管理

## 🔗 相关文件

- `Stitch_prompt.md` - 原型图生成提示词（设计规范）
- `stitch_minimalist_pm_portfolio_wireframes/` - 原型图文件夹

## 📄 许可

MIT License

## 👤 作者

Pyrrho - 产品经理

---

**设计理念**: 复杂产品的策展人 · 将意图构建为有影响力的产品叙事


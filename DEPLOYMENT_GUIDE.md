# GitHub Pages 部署指南

## ✅ 已完成的工作

1. ✅ 配置Vite构建到docs文件夹
2. ✅ 构建项目（生成的文件在docs/文件夹中）
3. ✅ 创建.nojekyll文件
4. ✅ 提交所有更改到git

## 🔑 需要你完成：推送到GitHub

由于需要GitHub认证，你需要手动推送代码。有以下几种方式：

### 方式一：使用GitHub Desktop（推荐，最简单）

1. 打开GitHub Desktop应用
2. 添加这个仓库（如果还没添加）
3. 点击"Push origin"按钮

### 方式二：使用Personal Access Token

1. **获取Personal Access Token**：
   - 访问 https://github.com/settings/tokens
   - 点击"Generate new token" → "Generate new token (classic)"
   - 选择权限：`repo` (全部勾选)
   - 点击"Generate token"
   - **复制生成的token**（只会显示一次！）

2. **推送代码**：
   ```bash
   cd /Users/yangxingguo/Desktop/Ria/0530_project/personal_web
   
   # 方式A：在推送时输入凭证
   git push origin main
   # Username: yxg1114
   # Password: [粘贴你的token]
   
   # 方式B：使用token直接推送（一次性）
   git push https://yxg1114:[你的token]@github.com/yxg1114/yxg1114.github.io.git main
   ```

### 方式三：使用SSH（需要预先配置）

如果你已经配置了SSH密钥：

```bash
cd /Users/yangxingguo/Desktop/Ria/0530_project/personal_web

# 更改远程仓库URL为SSH
git remote set-url origin git@github.com:yxg1114/yxg1114.github.io.git

# 推送
git push origin main
```

## 📝 推送完成后：配置GitHub Pages

1. 访问你的GitHub仓库：https://github.com/yxg1114/yxg1114.github.io

2. 点击 **Settings** → **Pages**

3. 在"Build and deployment"下：
   - **Source**: 选择 "Deploy from a branch"
   - **Branch**: 选择 "main" 分支
   - **Folder**: 选择 "/docs" 文件夹
   - 点击 **Save**

4. 等待几分钟后，访问：
   - **https://yxg1114.github.io/**

## 🎉 完成！

你的个人网站将会发布在：**https://yxg1114.github.io/**

## 🔄 后续更新流程

每次修改代码后：

```bash
# 1. 重新构建
npm run build

# 2. 提交更改
git add .
git commit -m "Update website"

# 3. 推送
git push origin main
```

GitHub Pages会自动更新网站（通常需要1-2分钟）。

## 📊 当前项目状态

```
✅ 项目已构建到docs文件夹
✅ docs/.nojekyll 已创建
✅ vite.config.js 已配置base路径和输出目录
✅ 所有更改已提交到git
⏳ 待推送：等待你的GitHub认证并推送
```

## 🛠️ 项目文件说明

- `docs/` - GitHub Pages发布目录（已构建的静态文件）
- `docs/.nojekyll` - 告诉GitHub Pages不使用Jekyll处理
- `docs/index.html` - 网站入口文件
- `docs/assets/` - 所有CSS、JS和图片资源
- `vite.config.js` - 配置了base路径和输出目录

## ⚠️ 注意事项

1. **不要删除docs文件夹** - 这是GitHub Pages的发布源
2. **每次修改代码后记得重新构建** - `npm run build`
3. **推送后需要等待1-2分钟** - GitHub Pages需要时间处理
4. **首次部署可能需要更长时间** - 最多10分钟

---

**有问题吗？**请参考GitHub Pages官方文档：https://docs.github.com/en/pages

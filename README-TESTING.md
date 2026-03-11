# AI Companion App - 测试指南

## 当前状态
这是一个基础的React Native + Expo项目，目前显示简单的欢迎界面。

## 部署选项

### 1. Web版本（推荐用于远程测试）
由于你无法直接访问服务器，建议将此项目部署到Web平台：

**步骤：**
1. 安装web依赖：
   ```bash
   cd ai-companion-app
   npx expo install react-native-web react-dom @expo/metro-runtime
   ```

2. 构建静态文件：
   ```bash
   npx expo export --platform web
   ```

3. 部署到任何静态网站托管服务（如Vercel, Netlify, GitHub Pages等）

### 2. EAS Build（需要Expo账户）
如果你有Expo账户，可以使用EAS Build构建原生应用：

```bash
# 初始化EAS
npx eas-cli init

# 构建Android APK
npx eas build --platform android

# 构建iOS IPA  
npx eas build --platform ios
```

### 3. 直接代码审查
你可以直接查看源代码来了解当前实现：

- `src/screens/MainScreen.tsx` - 主要界面
- `App.tsx` - 应用入口
- `package.json` - 依赖配置

## 当前功能
- 基础UI界面
- 简单的文本显示
- 可运行的Expo项目结构

## 下一步开发
需要集成：
- OpenClaw Gateway API连接
- 实时对话功能
- 像素形象系统
- 情境环境切换
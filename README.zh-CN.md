# STEP 3D Viewer

> 🌐 基于 Three.js 和 OCCT（Open CASCADE Technology）的浏览器端 3D STEP/STP CAD 模型查看器。无需安装，直接在浏览器中查看 STEP 文件。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Three.js](https://img.shields.io/badge/Three.js-0.180-green.svg)](https://threejs.org/)
[![React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-purple.svg)](https://vitejs.dev/)

[🇺🇸 English](README.md)

---

## ✨ 功能特性

- 🔍 **在线 STEP/STP 查看器** — 在浏览器中直接上传并渲染 `.step` / `.stp` CAD 文件
- ⚡ **Web Worker 后台解析** — STEP 文件解析在 Web Worker 中运行，保持界面流畅不卡顿
- 🎨 **高质量渲染** — 基于 Three.js，使用 Phong 材质、边线和多方向光照
- 🖱️ **交互式控制** — 支持旋转、平移、缩放（OrbitControls，带阻尼平滑效果）
- 📐 **自动相机适配** — 自动缩放并调整相机位置，使模型完整呈现在视野中
- 🏗️ **OCCT 引擎** — 通过 `occt-import-js` 使用 Open CASCADE Technology (OCCT) 精确解析 STEP 几何
- 🎭 **面片颜色支持** — 保留 STEP B-Rep 数据中的面片颜色
- 📦 **无需服务端** — 所有处理在客户端完成，文件解析不需要后端
- 📱 **响应式设计** — 自动适应窗口大小变化

## 🚀 快速开始

### 环境要求

- Node.js 18+
- pnpm（推荐）或 npm

### 安装

```bash
# 克隆仓库
git clone https://github.com/your-username/step-3d-viewer.git
cd step-3d-viewer

# 安装依赖
pnpm install
```

### 开发模式

```bash
pnpm dev
```

然后在浏览器中打开 [http://localhost:5173](http://localhost:5173)。

### 生产构建

```bash
pnpm build
pnpm preview
```

## 📖 使用说明

1. 点击页面上的文件选择区域
2. 从电脑中选择一个 `.step` 或 `.stp` 文件
3. 等待模型解析和渲染完成（大文件可能需要几秒钟）
4. 使用鼠标与 3D 模型交互：
   - **左键拖拽** — 旋转/环绕
   - **右键拖拽** — 平移
   - **滚轮** — 缩放

## 🛠️ 技术栈

| 技术 | 用途 |
|------|------|
| [React 19](https://react.dev/) | UI 框架 |
| [TypeScript](https://www.typescriptlang.org/) | 类型安全 |
| [Vite](https://vitejs.dev/) | 构建工具与开发服务器 |
| [Three.js](https://threejs.org/) | 3D 渲染引擎 |
| [occt-import-js](https://github.com/kovacbv/occt-import-js) | STEP 文件解析器（OCCT WASM 移植版） |
| [Ant Design 5](https://ant.design/) | UI 组件（图标） |
| [Web Workers API](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API) | 后台文件解析 |

## 📁 项目结构

```
preview3DModel/
├── plugins/js/
│   └── occt/                    # OCCT WASM 模块，用于 STEP 解析
│       ├── occt-import-js.js
│       ├── occt-import-js.wasm
│       └── occt-import-js.d.ts
├── src/
│   ├── App.tsx                  # 主应用组件
│   ├── config.tsx               # 网格构建逻辑 (BuildMesh)
│   ├── myWorker.ts              # Web Worker，处理 STEP 文件解析
│   ├── type.ts                  # TypeScript 类型定义
│   ├── main.tsx                 # React 入口
│   └── App.module.less          # 样式文件
├── testFiles/                   # 测试用 STEP 样例文件
├── public/                      # 静态资源
├── index.html                   # HTML 入口
├── vite.config.ts               # Vite 配置
└── package.json
```

## 🔑 核心实现细节

### STEP 解析流程

1. 用户通过 `<input type="file">` 选择 `.stp` / `.step` 文件
2. 文件读取为 Blob 后传递给 Web Worker
3. 在 Worker 中，`occt-import-js`（WASM 编译的 OCCT）将 STEP 文件解析为网格结构
4. 解析后的几何数据发送回主线程
5. 从解析的顶点/索引/法线数据构建 Three.js `BufferGeometry`
6. 通过 `geometry.addGroup()` 和多材质网格保留 B-Rep 面片颜色
7. 使用 `EdgesGeometry` 生成边线，呈现工程制图效果
8. 相机自动适配模型包围盒，获得最佳视角

### 为什么使用 Web Worker？

STEP 文件可能很大（数十 MB），在主线程解析会阻塞 UI 导致卡顿。将解析任务分流到 Web Worker 中，可以保证文件处理过程中界面保持响应。

## 📄 开源协议

本项目采用 MIT 协议开源 — 详见 [LICENSE](LICENSE) 文件。

## 🤝 参与贡献

欢迎贡献！你可以：

- 提交 Bug 报告
- 提出新功能建议
- 提交 Pull Request

## 📬 相关链接

- [occt-import-js](https://github.com/kovacbv/occt-import-js) — 本项目使用的 WASM OCCT 导入器
- [Three.js](https://threejs.org/) — JavaScript 3D 库
- [Open CASCADE Technology](https://www.opencascade.com/) — 底层 CAD 内核

---

**关键词**：step查看器, stp查看器, cad查看器, 三维模型查看器, step文件预览, stp文件预览, three.js, occt, 开源cad, 浏览器3d查看器, webgl, step解析, 在线模型查看器, react三维, 3d模型预览

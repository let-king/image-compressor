# ImageCompressor - 无损图片压缩工具

> 🖼️ 一款基于 Tauri 2.0 + Vue 3 + Rust 构建的跨平台桌面应用

[![Tauri](https://img.shields.io/badge/Tauri-2.0-blue)](https://tauri.app)
[![Vue](https://img.shields.io/badge/Vue-3.4-green)](https://vuejs.org)
[![Rust](https://img.shields.io/badge/Rust-1.70-orange)](https://www.rust-lang.org)

---

## ✨ 核心特性

- 🚀 **极致性能**: Rust 后端，Rayon 多线程并行压缩
- 📦 **超小体积**: 安装包仅 5-10MB (相比 Electron 150MB+)
- 🔒 **本地处理**: 所有操作在本地完成，保护隐私
- 🎨 **现代界面**: 参考 InZOI 风格，温暖现实主义设计
- 📁 **批量处理**: 支持文件夹递归压缩
- 🖼️ **多格式**: PNG、JPG、WebP、GIF 等格式
- ↩️ **撤销功能**: 支持压缩后恢复原文件

---

## 🏗️ 技术架构

```
┌─────────────────────────────────────────────────────────────┐
│                      技术栈                                  │
├─────────────────────────────────────────────────────────────┤
│  前端层: Vue 3 + TypeScript + Tailwind CSS + Pinia         │
│  通信层: Tauri IPC (invoke / listen)                        │
│  后端层: Rust + Rayon 并行处理                              │
│  压缩层: oxipng (PNG) + image (JPEG) + libwebp (WebP)     │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 项目结构

```
image-compressor/
├── src-tauri/                     # Rust 后端
│   ├── Cargo.toml                 # Rust 依赖配置
│   ├── tauri.conf.json            # Tauri 配置
│   ├── build.rs                   # 构建脚本
│   └── src/
│       ├── main.rs                # 程序入口
│       ├── lib.rs                 # 库入口
│       ├── commands/              # Tauri 命令
│       │   ├── compress.rs        # 压缩命令
│       │   └── config.rs          # 配置命令
│       ├── compressors/           # 压缩引擎
│       │   ├── mod.rs             # 引擎管理
│       │   ├── png.rs             # PNG 压缩器
│       │   ├── jpeg.rs            # JPEG 压缩器
│       │   └── webp.rs            # WebP 压缩器
│       └── models/                # 数据模型
│           └── types.rs           # 类型定义
│
├── src/                           # Vue 3 前端
│   ├── main.ts                    # 入口文件
│   ├── App.vue                    # 根组件
│   ├── components/
│   │   ├── layout/
│   │   │   └── AppHeader.vue      # 头部组件
│   │   └── compress/
│   │       ├── DropZone.vue       # 拖拽区域
│   │       ├── FileList.vue       # 文件列表
│   │       ├── CompressSettings.vue # 压缩设置
│   │       ├── ProgressBar.vue    # 进度条
│   │       └── ResultSummary.vue  # 结果摘要
│   ├── views/
│   │   └── HomeView.vue           # 首页
│   ├── stores/
│   │   └── compress.ts            # Pinia 状态管理
│   ├── types/
│   │   └── index.ts               # TypeScript 类型
│   └── assets/
│       └── styles/
│           └── main.css           # 全局样式
│
├── docs/                          # 文档
│   └── roles/                     # 角色文档
│       ├── 01-产品经理-PRD.md
│       ├── 02-架构师-技术架构.md
│       ├── 03-前端开发-实现指南.md
│       ├── 04-后端开发-Rust实现.md
│       └── 05-测试工程师-测试计划.md
│
├── tests/                         # 测试
├── public/                        # 静态资源
├── package.json                   # Node 依赖
├── vite.config.ts                 # Vite 配置
├── tailwind.config.js             # Tailwind 配置
├── tsconfig.json                  # TypeScript 配置
├── INSTALL.md                     # 安装指南
└── README.md                      # 项目说明
```

---

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0.0
- Rust >= 1.70.0
- pnpm >= 8.0.0
- Visual Studio Build Tools (Windows)

### 安装依赖

```bash
# 安装 pnpm (如果没有)
npm install -g pnpm

# 安装 Node 依赖
pnpm install

# 安装 Rust 依赖
cd src-tauri && cargo build && cd ..
```

### 开发模式

```bash
pnpm tauri dev
```

### 构建发布

```bash
pnpm tauri build
```

---

## 📚 文档

| 文档 | 说明 |
|-----|------|
| [安装指南](INSTALL.md) | 环境配置和安装步骤 |
| [产品需求](docs/roles/01-产品经理-PRD.md) | 功能规划和用户需求 |
| [技术架构](docs/roles/02-架构师-技术架构.md) | 技术选型和架构设计 |
| [前端指南](docs/roles/03-前端开发-实现指南.md) | Vue 3 组件开发 |
| [后端指南](docs/roles/04-后端开发-Rust实现.md) | Rust 压缩引擎 |
| [测试计划](docs/roles/05-测试工程师-测试计划.md) | 测试用例和策略 |

---

## 🎯 功能列表

### P0 - 核心功能
- [x] 单图压缩 (拖拽/选择)
- [x] 批量压缩 (文件夹)
- [x] 多格式支持 (PNG/JPG/WebP/GIF)
- [x] 压缩预览对比
- [x] 保存设置

### P1 - 增强功能
- [x] 压缩质量调节 (1-100)
- [x] 压缩算法选择 (无损/有损/自动)
- [x] 输出目录设置
- [x] 进度显示
- [x] 撤销压缩

### P2 - 扩展功能
- [ ] 图片格式转换
- [ ] 图片尺寸调整
- [ ] 水印添加
- [ ] EXIF 信息编辑

---

## 📊 性能指标

| 指标 | 目标 |
|-----|------|
| 启动时间 | < 2秒 |
| 单图压缩 | < 1秒 (10MB) |
| 批量压缩 | 100张/分钟 |
| 内存占用 | < 200MB |
| 安装包大小 | < 10MB |

---

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/xxx`)
3. 提交更改 (`git commit -m 'Add xxx'`)
4. 推送到分支 (`git push origin feature/xxx`)
5. 创建 Pull Request

---

## 📄 许可证

MIT License

---

*项目由多角色协作开发，文档齐全，代码规范！*

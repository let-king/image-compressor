# 🛠️ 安装指南

## 环境要求

### 必需软件

1. **Node.js** (>= 18.0.0)
   - 下载: https://nodejs.org/
   - 验证: `node --version`

2. **Rust** (>= 1.70.0)
   - 下载: https://www.rust-lang.org/tools/install
   - 验证: `rustc --version`

3. **pnpm** (推荐)
   ```bash
   npm install -g pnpm
   ```

4. **Visual Studio Build Tools** (Windows)
   - 下载: https://visualstudio.microsoft.com/visual-cpp-build-tools/
   - 安装时选择 "Desktop development with C++"

### 可选软件

- **Git**: https://git-scm.com/
- **VS Code**: https://code.visualstudio.com/

## 安装步骤

### 1. 克隆项目 (或使用现有目录)

```bash
cd D:\fileManage\project\image-compressor
```

### 2. 安装 Node 依赖

```bash
pnpm install
```

### 3. 安装 Rust 依赖

```bash
cd src-tauri
cargo build
cd ..
```

### 4. 启动开发服务器

```bash
pnpm tauri dev
```

## 构建发布版本

```bash
pnpm tauri build
```

构建完成后，安装包位于:
- Windows: `src-tauri/target/release/bundle/msi/`
- macOS: `src-tauri/target/release/bundle/dmg/`
- Linux: `src-tauri/target/release/bundle/deb/`

## 常见问题

### Q: cargo build 失败

A: 确保安装了 Visual Studio Build Tools，并选择了 "Desktop development with C++" 工作负载。

### Q: pnpm install 失败

A: 尝试清除缓存后重试:
```bash
pnpm store prune
pnpm install
```

### Q: 启动时白屏

A: 检查控制台错误信息，通常是依赖问题。尝试:
```bash
rm -rf node_modules
pnpm install
```

## 开发工具推荐

- **VS Code 插件**:
  - Volar (Vue 语言支持)
  - rust-analyzer (Rust 语言支持)
  - Tailwind CSS IntelliSense

---

如有其他问题，请查看 [Tauri 官方文档](https://tauri.app/v2/guide/)

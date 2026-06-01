# 🛠️ ImageCompressor 环境安装指南

> 本文档详细说明如何在 Windows 上安装开发环境

---

## 📋 前置要求

| 软件 | 版本要求 | 用途 |
|-----|---------|------|
| Node.js | >= 18.0.0 | 前端构建 |
| pnpm | >= 8.0.0 | 包管理器 |
| Rust | >= 1.70.0 | 后端编译 |
| VS Build Tools | 最新版 | C++ 编译器 |

---

## 🚀 快速安装 (推荐)

### 方法一：使用 PowerShell 脚本

以 **管理员身份** 打开 PowerShell，依次运行以下命令：

```powershell
# 1. 安装 pnpm
irm https://get.pnpm.io/install.ps1 | iex

# 2. 安装 Rust
winget install Rustlang.Rustup

# 3. 安装 Visual Studio Build Tools
winget install Microsoft.VisualStudio.2022.BuildTools
```

### 方法二：手动下载安装

#### 1. 安装 pnpm

打开 PowerShell (管理员)，运行：

```powershell
# 方法 A: 使用官方脚本
iwr https://get.pnpm.io/install.ps1 -useb | iex

# 方法 B: 使用 npm (如果 npm 可用)
npm install -g pnpm

# 方法 C: 使用 Volta (如果有权限)
volta install pnpm
```

验证安装：
```powershell
pnpm --version
```

#### 2. 安装 Rust

**方式一：在线安装 (推荐)**

下载并运行: [rustup-init.exe](https://static.rust-lang.org/rustup/dist/x86_64-pc-windows-msvc/rustup-init.exe)

安装过程中选择默认选项即可。

**方式二：命令行安装**

```powershell
# 使用 winget
winget install Rustlang.Rustup

# 或使用 chocolatey
choco install rustup.install
```

验证安装：
```powershell
rustc --version
cargo --version
```

#### 3. 安装 Visual Studio Build Tools

**方式一：在线安装 (推荐)**

下载: [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)

安装时选择：
- ✅ "Desktop development with C++" 工作负载
- ✅ Windows 10/11 SDK
- ✅ C++ CMake tools

**方式二：命令行安装**

```powershell
# 使用 winget
winget install Microsoft.VisualStudio.2022.BuildTools

# 安装后需要手动选择 C++ 工作负载
```

---

## 🔧 环境配置

### 配置 Rust 镜像 (国内加速)

创建或编辑文件 `%USERPROFILE%\.cargo\config.toml`：

```toml
[source.crates-io]
replace-with = 'ustc'

[source.ustc]
registry = "sparse+https://mirrors.ustc.edu.cn/crates.io-index/"

[net]
git-fetch-with-cli = true
```

### 配置 npm/pnpm 镜像 (国内加速)

```bash
# npm 镜像
npm config set registry https://registry.npmmirror.com

# pnpm 镜像
pnpm config set registry https://registry.npmmirror.com
```

---

## ✅ 验证环境

运行以下命令验证所有工具已安装：

```powershell
# 检查 Node.js
node --version
# 预期输出: v18.x.x 或更高

# 检查 npm
npm --version
# 预期输出: 9.x.x 或更高

# 检查 pnpm
pnpm --version
# 预期输出: 8.x.x 或更高

# 检查 Rust
rustc --version
# 预期输出: rustc 1.70.0 或更高

# 检查 Cargo
cargo --version
# 预期输出: cargo 1.70.0 或更高
```

---

## 🏗️ 项目初始化

环境安装完成后，初始化项目：

```powershell
# 进入项目目录
cd D:\fileManage\project\image-compressor

# 安装前端依赖
pnpm install

# 安装后端依赖 (首次会下载 Rust crates，需要几分钟)
cd src-tauri
cargo build
cd ..

# 启动开发服务器
pnpm tauri dev
```

---

## ❓ 常见问题

### Q1: pnpm 安装失败

**问题**: Volta 权限错误

**解决**:
```powershell
# 方法 1: 以管理员身份运行 PowerShell
# 方法 2: 直接使用 npm 安装
npm install -g pnpm

# 方法 3: 修复 Volta 权限
icacls "$env:LOCALAPPDATA\Volta" /grant "$env:USERNAME:(OI)(CI)F" /T
```

### Q2: cargo build 失败

**问题**: 缺少 C++ 编译器

**解决**:
1. 安装 Visual Studio Build Tools
2. 选择 "Desktop development with C++" 工作负载
3. 重启终端后重试

### Q3: Rust 下载慢

**问题**: 网络问题导致 crates 下载慢

**解决**:
配置 Cargo 镜像 (见上方 "配置 Rust 镜像")

### Q4: pnpm install 失败

**问题**: 网络或权限问题

**解决**:
```powershell
# 清除缓存
pnpm store prune

# 重新安装
pnpm install

# 如果仍然失败，使用 --force
pnpm install --force
```

---

## 📚 相关资源

- [Node.js 下载](https://nodejs.org/)
- [pnpm 官方文档](https://pnpm.io/)
- [Rust 官方网站](https://www.rust-lang.org/)
- [Tauri 官方文档](https://tauri.app/v2/guide/)
- [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)

---

## 🎯 安装完成后

环境安装完成并验证通过后，运行：

```powershell
cd D:\fileManage\project\image-compressor
pnpm tauri dev
```

首次启动需要编译 Rust 代码，可能需要 2-5 分钟。后续启动会更快。

---

*如遇到其他问题，请查看 Tauri 官方文档或在 GitHub Issues 提问。*

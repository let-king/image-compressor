@echo off
echo ========================================
echo ImageCompressor 环境安装脚本 (无需管理员)
echo ========================================
echo.

echo [1/3] 检查 Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js 未安装，请先安装 Node.js
    echo 下载地址: https://nodejs.org/
    pause
    exit /b 1
)
echo ✅ Node.js 已安装

echo.
echo [2/3] 检查 Rust...
rustc --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ⚠️ Rust 未安装
    echo.
    echo 请手动安装 Rust:
    echo 1. 下载 rustup-init.exe:
    echo    https://static.rust-lang.org/rustup/dist/x86_64-pc-windows-msvc/rustup-init.exe
    echo.
    echo 2. 双击运行，选择选项 1 (默认安装)
    echo.
    echo 3. 安装完成后重启终端
    echo.
    pause
    exit /b 1
)
echo ✅ Rust 已安装

echo.
echo [3/3] 安装项目依赖...
echo 这可能需要几分钟时间...
echo.

npm install
if %errorlevel% neq 0 (
    echo ❌ npm install 失败
    pause
    exit /b 1
)

echo.
echo ✅ 依赖安装完成!
echo.
echo ========================================
echo 启动项目: npm run tauri dev
echo ========================================
echo.
pause

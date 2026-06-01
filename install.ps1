# ImageCompressor 环境安装脚本 (无需管理员权限)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "ImageCompressor 环境安装脚本" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 检查 Node.js
Write-Host "[1/3] 检查 Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js 已安装: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js 未安装" -ForegroundColor Red
    Write-Host "下载地址: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# 检查 Rust
Write-Host ""
Write-Host "[2/3] 检查 Rust..." -ForegroundColor Yellow
try {
    $rustVersion = rustc --version
    Write-Host "✅ Rust 已安装: $rustVersion" -ForegroundColor Green
} catch {
    Write-Host "⚠️ Rust 未安装" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "请手动安装 Rust:" -ForegroundColor Cyan
    Write-Host "1. 下载 rustup-init.exe:" -ForegroundColor White
    Write-Host "   https://static.rust-lang.org/rustup/dist/x86_64-pc-windows-msvc/rustup-init.exe" -ForegroundColor Blue
    Write-Host ""
    Write-Host "2. 双击运行，选择选项 1 (默认安装)" -ForegroundColor White
    Write-Host ""
    Write-Host "3. 安装完成后重启终端" -ForegroundColor White
    Write-Host ""
    Read-Host "按 Enter 退出"
    exit 1
}

# 安装依赖
Write-Host ""
Write-Host "[3/3] 安装项目依赖..." -ForegroundColor Yellow
Write-Host "这可能需要几分钟时间..." -ForegroundColor Gray
Write-Host ""

npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ npm install 失败" -ForegroundColor Red
    Read-Host "按 Enter 退出"
    exit 1
}

Write-Host ""
Write-Host "✅ 依赖安装完成!" -ForegroundColor Green
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "启动项目: npm run tauri dev" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Read-Host "按 Enter 退出"

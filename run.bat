@echo off
chcp 65001 >nul
echo ====================================
echo    PopCard - 开发模式
echo ====================================
echo.

echo 正在检查依赖...
call npm install --silent

echo.
echo 正在启动应用...
echo （首次运行会编译 Rust，需要等待几分钟）
echo.

npm run tauri dev

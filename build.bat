@echo off
chcp 65001 >nul
echo ====================================
echo    PopCard - 构建 EXE
echo ====================================
echo.

echo [1/3] 安装依赖...
call npm install --silent

echo.
echo [2/3] 开始构建（这需要几分钟）...
npm run tauri build

echo.
echo [3/3] 完成！
echo.

if exist "src-tauri\target\release\popcard.exe" (
    echo ====================================
    echo ✓ 构建成功！
    echo ====================================
    echo.
    echo 可执行文件: src-tauri\target\release\popcard.exe
    echo.
    echo 特性:
    echo   • 原生性能，丝滑流畅
    echo   • 体积仅 ~5MB
    echo   • CPU 占用极低
    echo   • 完美支持窗口调整，无闪烁
    echo.
    echo 使用方法:
    echo   1. 双击运行 popcard.exe
    echo   2. 按 Ctrl+Shift+Space 显示/隐藏
    echo   3. 按 Ctrl+Shift+N 创建新卡片
    echo.
) else (
    echo ====================================
    echo ✗ 构建失败！
    echo ====================================
    echo 请检查错误信息
)

pause

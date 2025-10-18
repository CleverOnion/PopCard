let invoke, appWindow;
let currentLang = "zh";
let fontSize = 20; // 默认字体大小
let cardContent = ""; // 保存卡片内容

const languages = {
  zh: {
    placeholder:
      "按 F1 查看帮助\n\nCtrl+Shift+N → 新建卡片\nCtrl + 滚轮 → 调整字体\n拖动顶部空白区域 → 移动窗口\n拖动边缘 → 调整大小",
    langSwitch: "中/EN",
  },
  en: {
    placeholder:
      "Press F1 for help\n\nCtrl+Shift+N → New card\nCtrl + Wheel → Font size\nDrag top bar → Move window\nDrag edges → Resize",
    langSwitch: "EN/中",
  },
};

// 元素引用
const textarea = document.getElementById("main-text");
const fontSizeDisplay = document.getElementById("font-size");
const langBtn = document.getElementById("lang-btn");
const increaseBtn = document.getElementById("increase-font");
const decreaseBtn = document.getElementById("decrease-font");
const closeBtn = document.getElementById("close-btn");

// 切换语言
function switchLanguage() {
  currentLang = currentLang === "zh" ? "en" : "zh";
  const lang = languages[currentLang];

  // 更新占位符
  textarea.placeholder = lang.placeholder;

  // 如果当前显示的是占位符，清空以显示新占位符
  if (!cardContent.trim()) {
    textarea.value = "";
  }

  langBtn.textContent = lang.langSwitch;
}

// 调整字体大小
function updateFontSize(delta) {
  fontSize = Math.max(8, Math.min(32, fontSize + delta));
  textarea.style.fontSize = fontSize + "px";
  fontSizeDisplay.textContent = fontSize;
}

function resetFontSize() {
  fontSize = 20;
  textarea.style.fontSize = fontSize + "px";
  fontSizeDisplay.textContent = fontSize;
}

// 初始化时绑定事件
function setupEventListeners() {
  console.log("设置事件监听器...");

  if (langBtn) {
    langBtn.onclick = () => {
      console.log("语言按钮点击");
      switchLanguage();
    };
  }

  if (increaseBtn) {
    increaseBtn.onclick = () => {
      console.log("增大字体");
      updateFontSize(1);
    };
  }

  if (decreaseBtn) {
    decreaseBtn.onclick = () => {
      console.log("减小字体");
      updateFontSize(-1);
    };
  }

  if (closeBtn) {
    closeBtn.onclick = async () => {
      console.log("关闭窗口", appWindow);
      try {
        if (appWindow) {
          await appWindow.hide();
          console.log("窗口已隐藏");
        } else {
          console.error("appWindow 未初始化");
        }
      } catch (e) {
        console.error("隐藏窗口失败:", e);
      }
    };
  }
}

// 键盘快捷键
document.addEventListener("keydown", async (e) => {
  // Ctrl + 鼠标滚轮在单独处理
  if (e.ctrlKey) {
    if (e.key === "=" || e.key === "+") {
      e.preventDefault();
      updateFontSize(1);
    } else if (e.key === "-") {
      e.preventDefault();
      updateFontSize(-1);
    } else if (e.key === "0") {
      e.preventDefault();
      resetFontSize();
    }
  }

  if (e.key === "Escape") {
    e.preventDefault();
    console.log("ESC 按下，隐藏窗口");
    try {
      if (appWindow) {
        await appWindow.hide();
      }
    } catch (err) {
      console.error("ESC 隐藏失败:", err);
    }
  }
});

// Ctrl + 鼠标滚轮调整字体
textarea.addEventListener(
  "wheel",
  (e) => {
    if (e.ctrlKey) {
      e.preventDefault();
      updateFontSize(e.deltaY > 0 ? -1 : 1);
    }
  },
  { passive: false }
);

// 拖拽直接使用顶部栏，不需要 JavaScript 实现

// 保存内容
textarea.addEventListener("input", () => {
  cardContent = textarea.value;
});

// 使用 -webkit-app-region 处理拖动，不需要额外的事件监听

// 初始化
window.addEventListener("DOMContentLoaded", async () => {
  console.log("PopCard Tauri 已启动！");

  // 等待 Tauri API 加载
  const waitForTauri = setInterval(() => {
    if (window.__TAURI__) {
      clearInterval(waitForTauri);
      invoke = window.__TAURI__.core.invoke;
      appWindow = window.__TAURI__.window.getCurrentWindow();
      console.log("Tauri API 已加载", appWindow);
    }
  }, 10);

  // 设置事件监听器
  setupEventListeners();

  // 设置初始占位符
  const lang = languages[currentLang];
  textarea.placeholder = lang.placeholder;

  console.log("初始化完成");
});

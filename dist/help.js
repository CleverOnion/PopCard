let appWindow;
let currentLang = "zh";

const languages = {
  zh: {
    title: "PopCard - 快速参考",
    langSwitch: "中/EN",
    sections: {
      window_mgmt: "▸ 窗口管理",
      font_adjust: "▸ 字体调整",
      window_ops: "▸ 窗口操作",
      tips: "▸ 使用技巧",
    },
    items: {
      show_hide: "显示/隐藏主窗口",
      new_card: "创建新卡片窗口",
      show_help: "显示/隐藏帮助窗口",
      hide_current: "隐藏当前窗口",
      font_wheel: "调整字体大小（推荐）",
      font_increase: "增大字体",
      font_decrease: "减小字体",
      font_reset: "重置字体大小",
      font_buttons: "使用右上角按钮调整",
      move_right: "移动窗口（推荐）",
      move_top: "拖动顶部栏移动窗口",
      move_alt: "移动窗口",
      resize_drag: "调整窗口大小",
      tip_1: "─ 所有内容保存在内存中",
      tip_2: "─ 每个卡片独立管理",
      tip_3: "─ 最小窗口: 300x200 像素",
      tip_4: "─ 推荐字体: JetBrains Mono",
      tip_5: "─ 以管理员身份运行以使用全局快捷键",
    },
  },
  en: {
    title: "PopCard - Quick Reference",
    langSwitch: "EN/中",
    sections: {
      window_mgmt: "▸ Window Management",
      font_adjust: "▸ Font Adjustment",
      window_ops: "▸ Window Operations",
      tips: "▸ Tips",
    },
    items: {
      show_hide: "Show/Hide main window",
      new_card: "Create new card window",
      show_help: "Show/Hide help window",
      hide_current: "Hide current window",
      font_wheel: "Adjust font size (recommended)",
      font_increase: "Increase font size",
      font_decrease: "Decrease font size",
      font_reset: "Reset font size to default",
      font_buttons: "Use buttons in top-right corner",
      move_right: "Move window (recommended)",
      move_top: "Drag top bar to move",
      move_alt: "Move window",
      resize_drag: "Resize window",
      tip_1: "─ All content is saved in memory",
      tip_2: "─ Each card is independent",
      tip_3: "─ Minimum window size: 300x200px",
      tip_4: "─ Recommended font: JetBrains Mono",
      tip_5: "─ Run as Administrator for global hotkeys",
    },
  },
};

function generateHelpContent() {
  const lang = languages[currentLang];
  const container = document.getElementById("scroll-container");

  const helpData = [
    {
      title: lang.sections.window_mgmt,
      items: [
        { shortcut: "Ctrl+Shift+Space", desc: lang.items.show_hide },
        { shortcut: "Ctrl+Shift+N", desc: lang.items.new_card },
        { shortcut: "F1", desc: lang.items.show_help },
        { shortcut: "Esc", desc: lang.items.hide_current },
      ],
    },
    {
      title: lang.sections.font_adjust,
      items: [
        { shortcut: "Ctrl + Mouse Wheel", desc: lang.items.font_wheel },
        { shortcut: "Ctrl + / Ctrl =", desc: lang.items.font_increase },
        { shortcut: "Ctrl -", desc: lang.items.font_decrease },
        { shortcut: "Ctrl 0", desc: lang.items.font_reset },
        { shortcut: "", desc: lang.items.font_buttons },
      ],
    },
    {
      title: lang.sections.window_ops,
      items: [
        { shortcut: "Right-Click & Drag", desc: lang.items.move_right },
        { shortcut: "Drag top bar", desc: lang.items.move_top },
        { shortcut: "Alt + Left-Click", desc: lang.items.move_alt },
        { shortcut: "Drag edges/corners", desc: lang.items.resize_drag },
      ],
    },
    {
      title: lang.sections.tips,
      items: [
        { shortcut: "", desc: lang.items.tip_1 },
        { shortcut: "", desc: lang.items.tip_2 },
        { shortcut: "", desc: lang.items.tip_3 },
        { shortcut: "", desc: lang.items.tip_4 },
        { shortcut: "", desc: lang.items.tip_5 },
      ],
    },
  ];

  container.innerHTML = "";

  helpData.forEach((section) => {
    const sectionDiv = document.createElement("div");
    sectionDiv.className = "section";

    const titleDiv = document.createElement("div");
    titleDiv.className = "section-title";
    titleDiv.textContent = section.title;
    sectionDiv.appendChild(titleDiv);

    section.items.forEach((item) => {
      const itemDiv = document.createElement("div");
      itemDiv.className = item.shortcut ? "help-item" : "tip-item";

      if (item.shortcut) {
        const shortcutSpan = document.createElement("span");
        shortcutSpan.className = "shortcut";
        shortcutSpan.textContent = item.shortcut;
        itemDiv.appendChild(shortcutSpan);
      }

      const descSpan = document.createElement("span");
      descSpan.className = "description";
      descSpan.textContent = item.desc;
      itemDiv.appendChild(descSpan);

      sectionDiv.appendChild(itemDiv);
    });

    container.appendChild(sectionDiv);
  });
}

function switchLanguage() {
  currentLang = currentLang === "zh" ? "en" : "zh";
  const lang = languages[currentLang];

  document.getElementById("help-title").textContent = lang.title;
  document.getElementById("lang-btn").textContent = lang.langSwitch;

  generateHelpContent();
}

// 事件监听
function setupEventListeners() {
  const langBtn = document.getElementById("lang-btn");
  const closeBtn = document.getElementById("close-btn");

  if (langBtn) {
    langBtn.onclick = () => {
      console.log("切换语言");
      switchLanguage();
    };
  }

  if (closeBtn) {
    closeBtn.onclick = async () => {
      console.log("关闭帮助", appWindow);
      try {
        if (appWindow) {
          await appWindow.hide();
          console.log("帮助窗口已隐藏");
        } else {
          console.error("appWindow 未初始化");
        }
      } catch (e) {
        console.error("隐藏帮助窗口失败:", e);
      }
    };
  }
}

// ESC 关闭
document.addEventListener("keydown", async (e) => {
  if (e.key === "Escape") {
    e.preventDefault();
    console.log("ESC 按下，隐藏帮助");
    try {
      if (appWindow) {
        await appWindow.hide();
      }
    } catch (err) {
      console.error("ESC 隐藏失败:", err);
    }
  }
});

// 初始化
window.addEventListener("DOMContentLoaded", () => {
  console.log("帮助窗口初始化");

  // 等待 Tauri API 加载
  const waitForTauri = setInterval(() => {
    if (window.__TAURI__) {
      clearInterval(waitForTauri);
      appWindow = window.__TAURI__.window.getCurrentWindow();
      console.log("Tauri API 已加载 (help)", appWindow);
    }
  }, 10);

  setupEventListeners();
  generateHelpContent();
  console.log("帮助内容已生成");
});

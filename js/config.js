(function () {
  const KEY = "imgocr.settings.v1";

  // 版本号规则：从 V0.0.1 开始，每次更新末位 +1；最后两位各自最大为 999，
  // 到 999 后再加 1 则归零并进位前一位（如 V0.0.999 → V0.1.0）。
  const VERSION = "0.0.6";

  // 版本更新说明（最新在前），与仓库根目录 CHANGELOG.md 保持同步
  const CHANGES = [
    {
      version: "0.0.6",
      date: "2026-12-03",
      notes: ["页面底部新增版本号显示与「更新说明」对话框", "新增 CHANGELOG.md 版本说明文档"]
    },
    {
      version: "0.0.5",
      date: "2026-12-01",
      notes: ["增强对比度预处理", "加入常见误识别词汇纠错（趋势 / 翻红）"]
    },
    {
      version: "0.0.4",
      date: "2026-12-01",
      notes: ["修复编号列表被误判为表格的问题", "表格单元格去除多余空格"]
    },
    {
      version: "0.0.3",
      date: "2026-11-24",
      notes: ["结果区新增原图预览、大图查看", "新增图像增强预处理（灰度 + 二值化）"]
    },
    {
      version: "0.0.2",
      date: "2026-11-24",
      notes: ["补充 Netlify Drop 部署说明与 OBS 限制（仅文档更新）"]
    },
    {
      version: "0.0.1",
      date: "2026-11-24",
      notes: ["初始版本：图片文字与表格提取网页（纯静态）"]
    }
  ];

  const DEFAULTS = {
    lang: "chi_sim+eng",
    enhance: true,
    cloudEnabled: false,
    baseUrl: "https://openrouter.ai/api/v1",
    apiKey: "",
    model: ""
  };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      const saved = raw ? JSON.parse(raw) : {};
      return Object.assign({}, DEFAULTS, saved || {});
    } catch (err) {
      return Object.assign({}, DEFAULTS);
    }
  }

  function save(settings) {
    const next = Object.assign({}, DEFAULTS, settings || {});
    localStorage.setItem(KEY, JSON.stringify(next));
    return next;
  }

  function isCloudConfigured(settings) {
    const s = settings || load();
    return Boolean(s.cloudEnabled && s.baseUrl && s.apiKey && s.model);
  }

  window.OCRConfig = {
    KEY: KEY,
    VERSION: VERSION,
    CHANGES: CHANGES,
    DEFAULTS: DEFAULTS,
    load: load,
    save: save,
    isCloudConfigured: isCloudConfigured
  };
})();
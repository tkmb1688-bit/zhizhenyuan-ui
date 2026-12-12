/* ==========================================================================
   智臻源 UI_Figma_Delivery · 在线可视化编辑、主题调色与打包下载工作台
   文件：studio-editor.js      入口：window.ZZY_STUDIO
   规范：100% 使用 theme.css var(--*) 变量，零硬编码色值，仅使用已校验离线图标
   ========================================================================== */
(function () {
  "use strict";
  if (window.__ZZY_STUDIO_LOADED__) { return; }
  window.__ZZY_STUDIO_LOADED__ = true;

  var DOC = document;
  var WIN = window;
  if (/[?&](?:noplay|raw)=1/.test(location.search)) {
    WIN.ZZY_STUDIO = { enabled: false, isOpen: function () { return false; } };
    return;
  }

  var REPO_URL = "https://github.com/tkmb1688-bit/zhizhenyuan-ui";
  var ZIP_URL = "https://github.com/tkmb1688-bit/zhizhenyuan-ui/archive/refs/heads/main.zip";
  var WEB_IDE_URL = "https://github.dev/tkmb1688-bit/zhizhenyuan-ui";
  var LIVE_URL = "https://tkmb1688-bit.github.io/zhizhenyuan-ui/";
  var THEME_KEY = "zzy.studio.theme.v1";
  var PAGE_KEY_PREFIX = "zzy.studio.page.";
  var HASH_CH = String.fromCharCode(35);

  var BODY_PAGE_ID = (DOC.body && DOC.body.getAttribute("data-page-id")) || "";
  var IS_PAGE = Boolean(BODY_PAGE_ID);

  var ROOT_URL = (function () {
    if (WIN.ZZY && WIN.ZZY.ROOT_URL) { return WIN.ZZY.ROOT_URL; }
    var s = DOC.currentScript;
    if (!s) {
      var all = DOC.getElementsByTagName("script");
      for (var i = all.length - 1; i >= 0; i--) {
        if (/studio-editor\.js/.test(all[i].src || "")) { s = all[i]; break; }
      }
    }
    if (s && s.src) { return s.src.replace(/studio-editor\.js.*$/, ""); }
    return IS_PAGE ? "../" : "./";
  })();

  var THEME_TOKENS = [
    { varName: "--bg-primary", label: "主画布底色", desc: "页面最底层画布" },
    { varName: "--bg-secondary", label: "次级背景色", desc: "搜索框/底槽/提示框" },
    { varName: "--surface-card", label: "卡片主底色", desc: "卡片/导航栏/底栏" },
    { varName: "--surface-tinted", label: "主色柔和底", desc: "图标底托/浅徽章" },
    { varName: "--surface-gold-soft", label: "暖金柔和底", desc: "优惠券/权益条底色" },
    { varName: "--color-primary", label: "主品牌钴蓝", desc: "主按钮/选中/高亮" },
    { varName: "--color-primary-start", label: "主渐变起点", desc: "Hero与按钮高亮起点" },
    { varName: "--color-primary-hover", label: "主色悬停深", desc: "按压与渐变终点" },
    { varName: "--color-accent", label: "香槟金点缀", desc: "皇冠/金币/权益锚点" },
    { varName: "--text-primary", label: "一级主文字", desc: "主标题/数值/正文" },
    { varName: "--text-secondary", label: "二级辅助字", desc: "说明/时间/数量" },
    { varName: "--text-gold-on-white", label: "白底价格金", desc: "价格/利率强调(AA)" }
  ];

  var QUICK_TEXT_SWATCHES = [
    { label: "主题蓝", val: "var(--color-primary)" },
    { label: "香槟金", val: "var(--color-accent)" },
    { label: "主正文", val: "var(--text-primary)" },
    { label: "次文字", val: "var(--text-secondary)" },
    { label: "白底金", val: "var(--text-gold-on-white)" },
    { label: "纯反白", val: "var(--text-inverse)" },
    { label: "告警红", val: "var(--color-error)" }
  ];

  var QUICK_BG_SWATCHES = [
    { label: "透明", val: "transparent" },
    { label: "纯白卡", val: "var(--surface-card)" },
    { label: "画布底", val: "var(--bg-primary)" },
    { label: "柔蓝底", val: "var(--surface-tinted)" },
    { label: "暖金底", val: "var(--surface-gold-soft)" },
    { label: "主钴蓝", val: "var(--color-primary)" },
    { label: "香槟金", val: "var(--color-accent)" }
  ];

  /* ------------------------------------------------------------------ 通用工具 */
  function lsGet(k) {
    try { return WIN.localStorage.getItem(k); } catch (e) { return null; }
  }
  function lsSet(k, v) {
    try { WIN.localStorage.setItem(k, v); return true; } catch (e) { return false; }
  }
  function lsDel(k) {
    try { WIN.localStorage.removeItem(k); } catch (e) {}
  }
  function pad3(n) {
    var s = String(n);
    while (s.length < 3) { s = "0" + s; }
    return s;
  }
  function pad2(n) {
    var s = Math.max(0, Math.min(255, n | 0)).toString(16);
    return s.length < 2 ? "0" + s : s;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function notify(msg, ms) {
    if (WIN.ZZY && typeof WIN.ZZY.toast === "function") {
      WIN.ZZY.toast(msg, ms || 1900);
      return;
    }
    var box = DOC.getElementById("zzy-st-toast");
    if (!box) {
      box = DOC.createElement("div");
      box.id = "zzy-st-toast";
      box.className = "zzy-st-toast zzy-ui";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      DOC.body.appendChild(box);
    }
    box.textContent = msg;
    box.setAttribute("data-show", "1");
    clearTimeout(box._t);
    box._t = setTimeout(function () { box.removeAttribute("data-show"); }, ms || 1900);
  }

  function anyColorToHex(str, fallback) {
    var s = String(str || "").trim();
    if (!s || s === "transparent" || s === "none") { return fallback || ""; }
    if (s.charAt(0) === HASH_CH) {
      var h = s.slice(1);
      if (h.length === 3) {
        return (HASH_CH + h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2)).toLowerCase();
      }
      if (h.length >= 6) {
        return (HASH_CH + h.slice(0, 6)).toLowerCase();
      }
    }
    var nums = s.match(/\d+(?:\.\d+)?/g);
    if (nums && nums.length >= 3) {
      if (nums.length >= 4 && parseFloat(nums[3]) === 0) { return fallback || ""; }
      return HASH_CH + pad2(Math.round(Number(nums[0]))) + pad2(Math.round(Number(nums[1]))) + pad2(Math.round(Number(nums[2])));
    }
    return fallback || "";
  }

  var probeEl = null;
  function resolveCssColorHex(expr, fallback) {
    if (!probeEl) {
      probeEl = DOC.createElement("span");
      probeEl.className = "zzy-ui";
      probeEl.style.cssText = "position:fixed;left:-9999px;top:-9999px;pointer-events:none;visibility:hidden";
      DOC.body.appendChild(probeEl);
    }
    probeEl.style.color = "";
    probeEl.style.color = expr;
    var computed = WIN.getComputedStyle(probeEl).color;
    return anyColorToHex(computed, fallback);
  }

  function resolveTokenHex(varName) {
    return resolveCssColorHex("var(" + varName + ")", "");
  }

  function copyText(txt, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        notify(okMsg || "已复制到剪贴板");
      }, function () {
        fallbackCopy(txt, okMsg);
      });
    } else {
      fallbackCopy(txt, okMsg);
    }
  }
  function fallbackCopy(txt, okMsg) {
    var ta = DOC.createElement("textarea");
    ta.className = "zzy-ui";
    ta.style.cssText = "position:fixed;left:-9999px;top:-9999px";
    ta.value = txt;
    DOC.body.appendChild(ta);
    ta.select();
    try {
      DOC.execCommand("copy");
      notify(okMsg || "已复制到剪贴板");
    } catch (e) {
      notify("复制失败，请手动全选复制");
    }
    ta.parentNode.removeChild(ta);
  }

  function downloadBlob(filename, blob) {
    var url = URL.createObjectURL(blob);
    var a = DOC.createElement("a");
    a.className = "zzy-ui";
    a.href = url;
    a.download = filename;
    a.style.display = "none";
    DOC.body.appendChild(a);
    a.click();
    setTimeout(function () {
      URL.revokeObjectURL(url);
      if (a.parentNode) { a.parentNode.removeChild(a); }
    }, 1200);
  }
  function downloadText(filename, text, mime) {
    downloadBlob(filename, new Blob([text], { type: mime || "text/plain;charset=utf-8" }));
  }

  /* ------------------------------------------------------------------ 纯 JS ZIP 打包器 (STORE + CRC32 + UTF-8) */
  var CRC_TABLE = (function () {
    var tbl = new Uint32Array(256);
    for (var i = 0; i < 256; i++) {
      var c = i;
      for (var k = 0; k < 8; k++) {
        c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      }
      tbl[i] = c >>> 0;
    }
    return tbl;
  })();

  function crc32(bytes) {
    var c = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    }
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function u16(v) { return [v & 0xFF, (v >>> 8) & 0xFF]; }
  function u32(v) { return [v & 0xFF, (v >>> 8) & 0xFF, (v >>> 16) & 0xFF, (v >>> 24) & 0xFF]; }

  function encodeUtf8(str) {
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(String(str));
    }
    var s = unescape(encodeURIComponent(String(str)));
    var arr = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) { arr[i] = s.charCodeAt(i); }
    return arr;
  }

  function buildZipBlob(files) {
    var now = new Date();
    var dosTime = ((now.getHours() & 0x1F) << 11) | ((now.getMinutes() & 0x3F) << 5) | ((now.getSeconds() >> 1) & 0x1F);
    var yr = Math.max(1980, now.getFullYear()) - 1980;
    var dosDate = ((yr & 0x7F) << 9) | (((now.getMonth() + 1) & 0x0F) << 5) | (now.getDate() & 0x1F);

    var localParts = [];
    var cdParts = [];
    var offset = 0;

    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      var nameBytes = encodeUtf8(f.name);
      var dataBytes = f.content instanceof Uint8Array ? f.content : encodeUtf8(f.content);
      var crc = crc32(dataBytes);
      var sz = dataBytes.length;

      var lh = new Uint8Array(30 + nameBytes.length);
      lh.set([0x50, 0x4B, 0x03, 0x04], 0);
      lh.set(u16(20), 4);
      lh.set(u16(0x0800), 6);
      lh.set(u16(0), 8);
      lh.set(u16(dosTime), 10);
      lh.set(u16(dosDate), 12);
      lh.set(u32(crc), 14);
      lh.set(u32(sz), 18);
      lh.set(u32(sz), 22);
      lh.set(u16(nameBytes.length), 26);
      lh.set(u16(0), 28);
      lh.set(nameBytes, 30);

      var ch = new Uint8Array(46 + nameBytes.length);
      ch.set([0x50, 0x4B, 0x01, 0x02], 0);
      ch.set(u16(20), 4);
      ch.set(u16(20), 6);
      ch.set(u16(0x0800), 8);
      ch.set(u16(0), 10);
      ch.set(u16(dosTime), 12);
      ch.set(u16(dosDate), 14);
      ch.set(u32(crc), 16);
      ch.set(u32(sz), 20);
      ch.set(u32(sz), 24);
      ch.set(u16(nameBytes.length), 28);
      ch.set(u16(0), 30);
      ch.set(u16(0), 32);
      ch.set(u16(0), 34);
      ch.set(u16(0), 36);
      ch.set(u32(0), 38);
      ch.set(u32(offset), 42);
      ch.set(nameBytes, 46);

      localParts.push(lh, dataBytes);
      cdParts.push(ch);
      offset += lh.length + dataBytes.length;
    }

    var cdSize = 0;
    for (var j = 0; j < cdParts.length; j++) { cdSize += cdParts[j].length; }
    var eocd = new Uint8Array(22);
    eocd.set([0x50, 0x4B, 0x05, 0x06], 0);
    eocd.set(u16(0), 4);
    eocd.set(u16(0), 6);
    eocd.set(u16(files.length), 8);
    eocd.set(u16(files.length), 10);
    eocd.set(u32(cdSize), 12);
    eocd.set(u32(offset), 16);
    eocd.set(u16(0), 20);

    var out = localParts.concat(cdParts);
    out.push(eocd);
    return new Blob(out, { type: "application/zip" });
  }

  /* ------------------------------------------------------------------ 主题管理 */
  function readThemeMap() {
    try {
      var raw = lsGet(THEME_KEY);
      if (!raw) { return {}; }
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) { return {}; }
  }
  function saveThemeMap(map) {
    var keys = Object.keys(map || {});
    if (!keys.length) { lsDel(THEME_KEY); return; }
    lsSet(THEME_KEY, JSON.stringify(map));
  }
  function applyThemeMap(map) {
    var rootStyle = DOC.documentElement.style;
    for (var i = 0; i < THEME_TOKENS.length; i++) {
      var v = THEME_TOKENS[i].varName;
      if (map && map[v]) {
        rootStyle.setProperty(v, map[v]);
      } else {
        rootStyle.removeProperty(v);
      }
    }
  }
  function buildThemeOverrideCss(map) {
    var m = map || readThemeMap();
    var lines = [];
    for (var i = 0; i < THEME_TOKENS.length; i++) {
      var vn = THEME_TOKENS[i].varName;
      if (m[vn]) { lines.push("  " + vn + ": " + m[vn] + ";"); }
    }
    if (!lines.length) { return ""; }
    return "\n/* 在线调色自定义覆写 (Cobalt & Champagne Gold Studio) */\n:root {\n" + lines.join("\n") + "\n}\n";
  }
  function fetchThemeCssWithOverrides(cb) {
    var over = buildThemeOverrideCss(readThemeMap());
    fetch(ROOT_URL + "theme.css").then(function (r) {
      if (!r.ok) { throw new Error("HTTP " + r.status); }
      return r.text();
    }).then(function (base) {
      cb(base + over);
    }, function () {
      var fallbackLines = [];
      for (var i = 0; i < THEME_TOKENS.length; i++) {
        var vn = THEME_TOKENS[i].varName;
        fallbackLines.push("  " + vn + ": " + resolveTokenHex(vn) + ";");
      }
      cb(":root {\n" + fallbackLines.join("\n") + "\n}\n" + over);
    });
  }

  /* ------------------------------------------------------------------ 本地编辑记录汇总 */
  function listEditedPages() {
    var list = [];
    try {
      for (var i = 0; i < WIN.localStorage.length; i++) {
        var k = WIN.localStorage.key(i);
        if (k && k.indexOf(PAGE_KEY_PREFIX) === 0) {
          var pid = pad3(k.slice(PAGE_KEY_PREFIX.length));
          try {
            var obj = JSON.parse(WIN.localStorage.getItem(k) || "{}");
            obj.pid = pid;
            list.push(obj);
          } catch (e) {}
        }
      }
    } catch (e) {}
    list.sort(function (a, b) { return a.pid < b.pid ? -1 : (a.pid > b.pid ? 1 : 0); });
    return list;
  }

  function buildHtmlFromTemplateText(templateText, entry) {
    var parser = new DOMParser();
    var d = parser.parseFromString(templateText, "text/html");
    var shell = d.querySelector(".phone-shell");
    if (shell && entry.shellHtml != null) { shell.innerHTML = entry.shellHtml; }
    var st = pickPageStyleEl(d);
    if (entry.pageStyle != null) {
      if (!st) {
        st = d.createElement("style");
        d.head.appendChild(st);
      }
      st.textContent = entry.pageStyle;
    }
    return "<!DOCTYPE html>\n" + d.documentElement.outerHTML;
  }

  function exportAllEditsZip() {
    var pages = listEditedPages();
    var themeMap = readThemeMap();
    var hasTheme = Object.keys(themeMap).length > 0;
    if (!pages.length && !hasTheme) {
      notify("当前尚未保存任何在线修改，请先进入页面点改或调整主题色", 2600);
      return;
    }
    notify("正在打包全部已修改文件...");
    var jobs = [];
    for (var i = 0; i < pages.length; i++) {
      (function (entry) {
        if (entry.fullHtml) {
          jobs.push(Promise.resolve({ name: "pages/frame_" + entry.pid + ".html", content: entry.fullHtml }));
        } else {
          jobs.push(
            fetch(ROOT_URL + "pages/frame_" + entry.pid + ".html").then(function (r) {
              return r.text();
            }).then(function (txt) {
              return { name: "pages/frame_" + entry.pid + ".html", content: buildHtmlFromTemplateText(txt, entry) };
            })
          );
        }
      })(pages[i]);
    }
    if (hasTheme) {
      jobs.push(new Promise(function (resolve) {
        fetchThemeCssWithOverrides(function (cssText) {
          resolve({ name: "theme.css", content: cssText });
        });
      }));
    }
    Promise.all(jobs).then(function (files) {
      var manifestNote = [
        "智臻源 UI · 在线修改导出清单",
        "导出时间：" + new Date().toLocaleString(),
        "已修改页面数：" + pages.length,
        "主题变量覆写数：" + Object.keys(themeMap).length,
        "覆盖指引：将本压缩包内的 pages/ 与 theme.css 直接覆盖至项目根目录或 Fork 仓库提交即可。",
        "原项目在线仓库：" + REPO_URL
      ].join("\n");
      files.push({ name: "EDITS_README.txt", content: manifestNote });
      var blob = buildZipBlob(files);
      downloadBlob("zhizhenyuan-ui-edits.zip", blob);
      notify("已打包导出 " + files.length + " 个文件 (zhizhenyuan-ui-edits.zip)", 2400);
    }, function () {
      notify("打包导出失败，请检查网络或重试");
    });
  }

  /* ------------------------------------------------------------------ 样式注入（100% var(--*)，零硬编码） */
  var STUDIO_CSS = [
    ".zzy-st-toast{position:fixed;left:50%;bottom:84px;transform:translate(-50%,12px);max-width:min(88vw,360px);",
    "padding:10px 18px;border-radius:var(--radius-full);background:var(--color-primary);color:var(--text-inverse);",
    "box-shadow:var(--shadow-pop);font:500 13px/18px var(--font-body);text-align:center;opacity:0;pointer-events:none;",
    "z-index:2147483620;transition:opacity var(--ease-fast),transform var(--ease-enter)}",
    ".zzy-st-toast[data-show]{opacity:1;transform:translate(-50%,0)}",

    ".zzy-ed-card-badge{position:absolute;left:8px;top:8px;z-index:3;display:inline-flex;align-items:center;gap:3px;",
    "padding:4px 8px;border-radius:var(--radius-full);background:var(--color-accent);color:var(--on-accent);",
    "font:700 11px/1 var(--font-body);box-shadow:var(--shadow-xs);pointer-events:none}",
    ".zzy-ed-card-badge .ms{font-size:12px}",

    ".zzy-st-modal-mask{position:fixed;inset:0;z-index:2147483500;background:var(--bg-mask);display:none;",
    "align-items:center;justify-content:center;padding:16px;box-sizing:border-box}",
    ".zzy-st-modal-mask[data-open=true]{display:flex}",
    ".zzy-st-modal{width:100%;max-width:520px;max-height:88vh;display:flex;flex-direction:column;",
    "background:var(--surface-card);border:1px solid var(--border-card);border-radius:var(--radius-lg);",
    "box-shadow:var(--shadow-pop);overflow:hidden;color:var(--text-primary);font:400 13px/19px var(--font-body)}",
    ".zzy-st-modal *{box-sizing:border-box}",
    ".zzy-st-mh{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;",
    "border-bottom:1px solid var(--border-bar);background:var(--surface-card)}",
    ".zzy-st-mh h3{margin:0;display:flex;align-items:center;gap:8px;font:700 15px/20px var(--font-display);color:var(--color-primary)}",
    ".zzy-st-mh h3 .ms{font-size:19px}",
    ".zzy-st-x{width:30px;height:30px;border-radius:var(--radius-full);border:1px solid var(--border-outline);",
    "background:var(--surface-card);color:var(--text-secondary);display:inline-flex;align-items:center;justify-content:center;cursor:pointer}",
    ".zzy-st-x:hover{border-color:var(--color-primary);color:var(--color-primary);background:var(--surface-tinted)}",
    ".zzy-st-mb{flex:1;overflow:auto;padding:14px 16px;background:var(--bg-primary);display:flex;flex-direction:column;gap:10px}",

    ".zzy-st-card{background:var(--surface-card);border:1px solid var(--border-card);border-radius:var(--radius-md);",
    "padding:12px 14px;display:flex;flex-direction:column;gap:8px}",
    ".zzy-st-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}",
    ".zzy-st-title{font:600 14px/20px var(--font-body);color:var(--text-primary);margin:0}",
    ".zzy-st-desc{font:400 12px/17px var(--font-body);color:var(--text-secondary);margin:0}",

    ".zzy-st-btn{height:34px;padding:0 14px;border-radius:var(--radius-full);border:1px solid var(--border-outline);",
    "background:var(--surface-card);color:var(--text-primary);font:600 12px/1 var(--font-body);cursor:pointer;",
    "display:inline-flex;align-items:center;justify-content:center;gap:5px;text-decoration:none;white-space:nowrap;",
    "transition:background var(--ease-fast),border-color var(--ease-fast),color var(--ease-fast)}",
    ".zzy-st-btn:hover{border-color:var(--color-primary);color:var(--color-primary);background:var(--surface-tinted)}",
    ".zzy-st-btn.primary{background:var(--gradient-primary);border-color:var(--color-primary);color:var(--text-inverse)}",
    ".zzy-st-btn.primary:hover{background:var(--color-primary-hover);color:var(--text-inverse)}",
    ".zzy-st-btn.gold{background:var(--color-accent);border-color:var(--color-accent);color:var(--on-accent)}",
    ".zzy-st-btn.gold:hover{filter:brightness(0.96)}",
    ".zzy-st-btn.danger{border-color:var(--color-error);color:var(--color-error);background:var(--surface-card)}",
    ".zzy-st-btn.danger:hover{background:var(--error-soft)}",
    ".zzy-st-btn .ms{font-size:16px}",
    ".zzy-st-btn[aria-pressed=true]{background:var(--color-primary);border-color:var(--color-primary);color:var(--text-inverse)}",

    ".zzy-st-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}",
    "@media (max-width:520px){.zzy-st-grid2{grid-template-columns:1fr}}",
    ".zzy-st-tok{background:var(--surface-card);border:1px solid var(--border-card);border-radius:var(--radius-md);",
    "padding:8px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px}",
    ".zzy-st-tok-meta{min-width:0}",
    ".zzy-st-tok-meta b{display:block;font:600 12px/16px var(--font-body);color:var(--text-primary)}",
    ".zzy-st-tok-meta small{display:block;font:500 11px/15px var(--font-mono);color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".zzy-st-color-pair{display:flex;align-items:center;gap:6px;flex:none}",
    ".zzy-st-color-pair input[type=color]{width:30px;height:26px;padding:0;border:1px solid var(--border-outline);border-radius:var(--radius-xs);background:var(--surface-card);cursor:pointer}",
    ".zzy-st-color-hex{font:600 11px/1 var(--font-mono);font-variant-numeric:tabular-nums;color:var(--text-secondary);width:54px;text-align:right}",

    /* Play 模式右侧在线编辑抽屉（复用 --zzy-cmp-w） */
    ".zzy-st-drawer{position:fixed;top:var(--zzy-bar-h);right:0;bottom:0;width:var(--zzy-cmp-w);z-index:2147482995;",
    "display:flex;flex-direction:column;background:var(--surface-card);border-left:1px solid var(--border-card);",
    "box-shadow:var(--shadow-pop);transform:translateX(105%);transition:transform var(--ease-enter);visibility:hidden;",
    "color:var(--text-primary);font:400 13px/19px var(--font-body)}",
    ".zzy-st-drawer *{box-sizing:border-box}",
    ".zzy-st-drawer[data-open=true]{transform:none;visibility:visible}",
    ".zzy-st-dh{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--border-bar);background:var(--surface-card)}",
    ".zzy-st-dh b{flex:1;min-width:0;font:700 14px/18px var(--font-display);color:var(--color-primary);display:flex;align-items:center;gap:6px}",
    ".zzy-st-dh b .ms{font-size:18px}",
    ".zzy-st-tabs{display:flex;gap:6px;padding:8px 14px;border-bottom:1px solid var(--border-bar);background:var(--bg-secondary)}",
    ".zzy-st-tab{flex:1;height:32px;border-radius:var(--radius-full);border:1px solid var(--border-base);background:var(--surface-card);",
    "color:var(--text-secondary);font:600 12px/1 var(--font-body);display:inline-flex;align-items:center;justify-content:center;gap:5px;cursor:pointer}",
    ".zzy-st-tab .ms{font-size:15px}",
    ".zzy-st-tab[aria-selected=true]{background:var(--color-primary);border-color:var(--color-primary);color:var(--text-inverse)}",
    ".zzy-st-db{flex:1;overflow:auto;padding:12px 14px;background:var(--bg-primary);display:flex;flex-direction:column;gap:10px}",
    ".zzy-st-pane{display:none;flex-direction:column;gap:10px}",
    ".zzy-st-pane[data-active=true]{display:flex}",

    ".zzy-st-field{display:flex;flex-direction:column;gap:4px}",
    ".zzy-st-field label{font:600 12px/16px var(--font-body);color:var(--text-secondary)}",
    ".zzy-st-input,.zzy-st-ta{width:100%;border-radius:var(--radius-md);border:1px solid var(--border-outline);background:var(--surface-card);",
    "color:var(--text-primary);font:400 13px/19px var(--font-body);padding:8px 10px;outline:none}",
    ".zzy-st-input{height:34px;padding:0 10px}",
    ".zzy-st-ta{min-height:84px;resize:vertical}",
    ".zzy-st-code{min-height:300px;font:400 12px/18px var(--font-mono);resize:vertical}",
    ".zzy-st-input:focus,.zzy-st-ta:focus{border-color:var(--color-primary)}",

    ".zzy-st-swatches{display:flex;flex-wrap:wrap;gap:5px}",
    ".zzy-st-sw{height:24px;padding:0 8px;border-radius:var(--radius-full);border:1px solid var(--border-outline);background:var(--surface-card);",
    "color:var(--text-secondary);font:500 11px/1 var(--font-body);cursor:pointer;display:inline-flex;align-items:center;gap:4px}",
    ".zzy-st-sw:hover{border-color:var(--color-primary);color:var(--color-primary)}",
    ".zzy-st-sw i{width:10px;height:10px;border-radius:var(--radius-full);border:1px solid var(--border-control);display:inline-block}",
    ".zzy-st-crumbs{font:600 12px/16px var(--font-mono);color:var(--color-primary);background:var(--surface-tinted);",
    "padding:6px 10px;border-radius:var(--radius-md);word-break:break-all}",

    /* 画布点改态选中与悬停轮廓 */
    "html.zzy-ed-mode .phone-shell{cursor:crosshair}",
    "html.zzy-ed-mode .zzy-ed-hover{outline:1.5px dashed var(--color-accent) !important;outline-offset:1px !important}",
    ".zzy-ed-sel{outline:2px solid var(--color-primary) !important;outline-offset:2px !important;box-shadow:var(--shadow-pop) !important}",
    "@media (max-width:900px){html.zzy-studio-on body{padding-right:0}html.zzy-studio-on [data-zzy-fixed]{left:50% !important}}"
  ].join("");

  function injectStudioCss() {
    if (DOC.getElementById("zzy-studio-style")) { return; }
    var st = DOC.createElement("style");
    st.id = "zzy-studio-style";
    st.textContent = STUDIO_CSS;
    (DOC.head || DOC.documentElement).appendChild(st);
  }

  /* ------------------------------------------------------------------ 通用弹窗辅助 */
  function createModal(id, iconName, titleText) {
    var existing = DOC.getElementById(id);
    if (existing) { return existing; }
    var mask = DOC.createElement("div");
    mask.id = id;
    mask.className = "zzy-st-modal-mask zzy-ui";
    mask.setAttribute("role", "dialog");
    mask.setAttribute("aria-modal", "true");
    mask.innerHTML = [
      '<div class="zzy-st-modal">',
      '  <div class="zzy-st-mh">',
      '    <h3><span class="ms" aria-hidden="true">' + esc(iconName) + "</span><span>" + esc(titleText) + "</span></h3>",
      '    <button type="button" class="zzy-st-x" aria-label="关闭"><span class="ms" aria-hidden="true">close</span></button>',
      "  </div>",
      '  <div class="zzy-st-mb"></div>',
      "</div>"
    ].join("");
    mask.addEventListener("click", function (e) {
      if (e.target === mask || e.target.closest(".zzy-st-x")) {
        mask.removeAttribute("data-open");
      }
    });
    DOC.body.appendChild(mask);
    return mask;
  }

  /* ------------------------------------------------------------------ 主题面板容器构建器 */
  function mountThemeEditorInto(container, onChangeCb) {
    container.innerHTML = "";
    var topCard = DOC.createElement("div");
    topCard.className = "zzy-st-card";
    topCard.innerHTML = [
      '<p class="zzy-st-desc">实时调节全站 <b>Cobalt &amp; Champagne Gold</b> 核心设计变量，自动保存至浏览器并可随时导出为 <code>theme.css</code>。</p>',
      '<div class="zzy-st-row">',
      '  <button type="button" class="zzy-st-btn" data-act="copy-css"><span class="ms" aria-hidden="true">content_copy</span><span>复制 :root CSS</span></button>',
      '  <button type="button" class="zzy-st-btn primary" data-act="dl-css"><span class="ms" aria-hidden="true">download</span><span>下载 theme.css</span></button>',
      '  <button type="button" class="zzy-st-btn danger" data-act="reset-theme"><span class="ms" aria-hidden="true">restart_alt</span><span>恢复默认配色</span></button>',
      "</div>"
    ].join("");
    container.appendChild(topCard);

    var grid = DOC.createElement("div");
    grid.className = "zzy-st-grid2";
    container.appendChild(grid);

    function renderTokens() {
      grid.innerHTML = "";
      var saved = readThemeMap();
      for (var i = 0; i < THEME_TOKENS.length; i++) {
        (function (tok) {
          var row = DOC.createElement("div");
          row.className = "zzy-st-tok";
          var curHex = anyColorToHex(saved[tok.varName], "") || resolveTokenHex(tok.varName);
          row.innerHTML = [
            '<div class="zzy-st-tok-meta"><b>' + esc(tok.label) + "</b><small>" + esc(tok.varName) + "</small></div>",
            '<div class="zzy-st-color-pair">',
            '  <span class="zzy-st-color-hex">' + esc(curHex.toUpperCase()) + "</span>",
            '  <input type="color" value="' + esc(curHex) + '" aria-label="' + esc(tok.label) + '">',
            "</div>"
          ].join("");
          var inp = row.querySelector("input[type=color]");
          var hexLab = row.querySelector(".zzy-st-color-hex");
          inp.addEventListener("input", function () {
            var m = readThemeMap();
            m[tok.varName] = inp.value.toUpperCase();
            saveThemeMap(m);
            applyThemeMap(m);
            hexLab.textContent = inp.value.toUpperCase();
            if (onChangeCb) { onChangeCb(); }
          });
          grid.appendChild(row);
        })(THEME_TOKENS[i]);
      }
    }
    renderTokens();

    topCard.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]");
      if (!b) { return; }
      var act = b.getAttribute("data-act");
      if (act === "copy-css") {
        var css = buildThemeOverrideCss(readThemeMap());
        if (!css) {
          var allLines = [];
          for (var i = 0; i < THEME_TOKENS.length; i++) {
            allLines.push("  " + THEME_TOKENS[i].varName + ": " + resolveTokenHex(THEME_TOKENS[i].varName).toUpperCase() + ";");
          }
          css = ":root {\n" + allLines.join("\n") + "\n}";
        }
        copyText(css.trim(), "已复制主题变量 CSS");
      } else if (act === "dl-css") {
        fetchThemeCssWithOverrides(function (cssText) {
          downloadText("theme.css", cssText, "text/css;charset=utf-8");
          notify("已下载自定义 theme.css");
        });
      } else if (act === "reset-theme") {
        saveThemeMap({});
        applyThemeMap({});
        renderTokens();
        if (onChangeCb) { onChangeCb(); }
        notify("已恢复默认 Cobalt & Champagne Gold 配色");
      }
    });

    return { refresh: renderTokens };
  }

  /* ------------------------------------------------------------------ 下载弹窗 */
  var dlModal = null;
  function refreshDownloadModal() {
    if (!dlModal) {
      dlModal = createModal("zzy-dl-modal", "download", "下载源码与导出修改");
    }
    var body = dlModal.querySelector(".zzy-st-mb");
    body.innerHTML = "";

    var edits = listEditedPages();
    var themeCount = Object.keys(readThemeMap()).length;
    var pid = IS_PAGE ? pad3(BODY_PAGE_ID) : "";

    if (IS_PAGE) {
      var curCard = DOC.createElement("div");
      curCard.className = "zzy-st-card";
      curCard.innerHTML = [
        '<div class="zzy-st-row"><p class="zzy-st-title">当前页面导出（第 ' + esc(pid) + ' 页）</p><span class="zzy-st-desc">保留全部在线文字/样式改动</span></div>',
        '<p class="zzy-st-desc">可下载纯净源码版覆盖仓库 <code>pages/frame_' + esc(pid) + '.html</code>，或下载内联全部样式的单文件独立版单独分享查看。</p>',
        '<div class="zzy-st-row">',
        '  <button type="button" class="zzy-st-btn primary" data-dl="cur-html"><span class="ms" aria-hidden="true">download</span><span>下载 frame_' + esc(pid) + '.html</span></button>',
        '  <button type="button" class="zzy-st-btn gold" data-dl="cur-standalone"><span class="ms" aria-hidden="true">description</span><span>下载单文件独立版</span></button>',
        "</div>"
      ].join("");
      body.appendChild(curCard);
    }

    var editsCard = DOC.createElement("div");
    editsCard.className = "zzy-st-card";
    editsCard.innerHTML = [
      '<div class="zzy-st-row"><p class="zzy-st-title">导出全部本地修改包 (.zip)</p><span class="zzy-st-desc">已修改 <b>' + edits.length + "</b> 页 · 主题调整 <b>" + themeCount + "</b> 项</span></div>",
      '<p class="zzy-st-desc">一键将所有在线编辑过的 HTML 页面与自定义 <code>theme.css</code> 打包成 <code>zhizhenyuan-ui-edits.zip</code> 下载到本地。</p>',
      '<div class="zzy-st-row">',
      '  <button type="button" class="zzy-st-btn primary" data-dl="edits-zip"><span class="ms" aria-hidden="true">folder_zip</span><span>打包导出全部已修改文件 (.zip)</span></button>',
      '  <button type="button" class="zzy-st-btn" data-dl="theme-css"><span class="ms" aria-hidden="true">palette</span><span>下载自定义 theme.css</span></button>',
      "</div>"
    ].join("");
    body.appendChild(editsCard);

    var fullCard = DOC.createElement("div");
    fullCard.className = "zzy-st-card";
    fullCard.innerHTML = [
      '<p class="zzy-st-title">全套 229 页完整工程源码与在线仓库修改</p>',
      '<p class="zzy-st-desc">包含全部 229 页 HTML、本地离线字体、105 张切图与 353 张原图切片；也可直接在网页版 VS Code 或 GitHub 中永久提交修改。</p>',
      '<div class="zzy-st-row">',
      '  <a class="zzy-st-btn gold" href="' + ZIP_URL + '" download="zhizhenyuan-ui-main.zip"><span class="ms" aria-hidden="true">cloud_download</span><span>下载全套 229 页源码包 (.zip)</span></a>',
      '  <a class="zzy-st-btn" href="' + WEB_IDE_URL + '" target="_blank" rel="noopener"><span class="ms" aria-hidden="true">code</span><span>GitHub.dev 在线改全站源码</span></a>',
      '  <a class="zzy-st-btn" href="' + (IS_PAGE ? REPO_URL + "/edit/main/pages/frame_" + pid + ".html" : REPO_URL) + '" target="_blank" rel="noopener"><span class="ms" aria-hidden="true">open_in_new</span><span>' + (IS_PAGE ? "GitHub 在线编辑本页" : "打开 GitHub 仓库") + "</span></a>",
      "</div>"
    ].join("");
    body.appendChild(fullCard);

    body.onclick = function (e) {
      var b = e.target.closest("[data-dl]");
      if (!b) { return; }
      var act = b.getAttribute("data-dl");
      if (act === "edits-zip") {
        exportAllEditsZip();
      } else if (act === "theme-css") {
        fetchThemeCssWithOverrides(function (cssText) {
          downloadText("theme.css", cssText, "text/css;charset=utf-8");
          notify("已下载自定义 theme.css");
        });
      } else if (act === "cur-html" && IS_PAGE) {
        var cleanHtml = buildCleanPageHtml();
        downloadText("frame_" + pid + ".html", cleanHtml, "text/html;charset=utf-8");
        notify("已下载 frame_" + pid + ".html");
      } else if (act === "cur-standalone" && IS_PAGE) {
        buildStandalonePageHtml(function (html) {
          downloadText("frame_" + pid + "_standalone.html", html, "text/html;charset=utf-8");
          notify("已下载单文件独立版 frame_" + pid + "_standalone.html");
        });
      }
    };
  }

  function openDownloadModal() {
    refreshDownloadModal();
    dlModal.setAttribute("data-open", "true");
  }

  /* ------------------------------------------------------------------ 清理与序列化当前页面 HTML */
  function pickPageStyleEl(docRoot) {
    var d = docRoot || DOC;
    var styles = d.head ? d.head.querySelectorAll("style") : [];
    for (var i = 0; i < styles.length; i++) {
      if (styles[i].id !== "zzy-engine-style" && styles[i].id !== "zzy-studio-style") {
        return styles[i];
      }
    }
    return null;
  }

  function sanitizeShellNode(node) {
    node.removeAttribute("contenteditable");
    node.removeAttribute("data-zzy-fixed");
    node.classList.remove("zzy-ed-sel", "zzy-ed-hover", "zzy-hot");
    var all = node.querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      el.removeAttribute("contenteditable");
      el.removeAttribute("data-zzy-fixed");
      el.classList.remove("zzy-ed-sel", "zzy-ed-hover", "zzy-hot");
    }
  }

  function getCleanShellHtml() {
    var shell = DOC.querySelector(".phone-shell");
    if (!shell) { return ""; }
    var clone = shell.cloneNode(true);
    sanitizeShellNode(clone);
    return clone.innerHTML;
  }

  function getCurPageStyleText() {
    var st = pickPageStyleEl(DOC);
    return st ? st.textContent : "";
  }

  function buildCleanPageHtml() {
    var cloneDoc = DOC.documentElement.cloneNode(true);
    cloneDoc.classList.remove("zzy-play", "zzy-cmp-on", "zzy-studio-on", "zzy-ed-mode");
    cloneDoc.removeAttribute("data-zzy");
    cloneDoc.removeAttribute("style");

    var head = cloneDoc.querySelector("head");
    if (head) {
      var rmHead = head.querySelectorAll("#zzy-engine-style, #zzy-studio-style, link[rel='prefetch'], script[src*='studio-editor']");
      for (var i = 0; i < rmHead.length; i++) { rmHead[i].parentNode.removeChild(rmHead[i]); }
    }
    var body = cloneDoc.querySelector("body");
    if (body) {
      var uiNodes = body.querySelectorAll(".zzy-ui, script[src*='studio-editor']");
      for (var j = 0; j < uiNodes.length; j++) { uiNodes[j].parentNode.removeChild(uiNodes[j]); }
      var shell = body.querySelector(".phone-shell");
      if (shell) { sanitizeShellNode(shell); }
    }
    return "<!DOCTYPE html>\n" + cloneDoc.outerHTML;
  }

  function buildStandalonePageHtml(cb) {
    var pid = pad3(BODY_PAGE_ID);
    var absBase = new URL("./", ROOT_URL || location.href).href;
    Promise.all([
      new Promise(function (res) { fetchThemeCssWithOverrides(res); }),
      fetch(ROOT_URL + "layout-components.css").then(function (r) { return r.ok ? r.text() : ""; }, function () { return ""; })
    ]).then(function (arr) {
      var themeCss = arr[0] || "";
      var compCss = arr[1] || "";
      var pageCss = getCurPageStyleText();

      var cloneDoc = DOC.documentElement.cloneNode(true);
      cloneDoc.classList.remove("zzy-play", "zzy-cmp-on", "zzy-studio-on", "zzy-ed-mode");
      cloneDoc.removeAttribute("data-zzy");
      cloneDoc.removeAttribute("style");

      var head = cloneDoc.querySelector("head");
      if (head) {
        var links = head.querySelectorAll("link[rel='stylesheet'], link[rel='prefetch'], #zzy-engine-style, #zzy-studio-style");
        for (var i = 0; i < links.length; i++) {
          var lk = links[i];
          var href = (lk.getAttribute && lk.getAttribute("href")) || "";
          if (href.indexOf("fonts.css") >= 0) {
            lk.setAttribute("href", absBase + "assets/fonts/fonts.css");
          } else {
            lk.parentNode.removeChild(lk);
          }
        }
        var oldPageStyle = pickPageStyleEl({ head: head });
        var combined = DOC.createElement("style");
        combined.textContent = "\n/* 内联 theme.css + layout-components.css + 第 " + pid + " 页样式 */\n" +
          themeCss + "\n" + compCss + "\n" + pageCss + "\n";
        if (oldPageStyle && oldPageStyle.parentNode === head) {
          head.replaceChild(combined, oldPageStyle);
        } else {
          head.appendChild(combined);
        }
      }

      var body = cloneDoc.querySelector("body");
      if (body) {
        var junk = body.querySelectorAll(".zzy-ui, script");
        for (var j = 0; j < junk.length; j++) { junk[j].parentNode.removeChild(junk[j]); }
        var imgs = body.querySelectorAll("img[src], source[src]");
        for (var k = 0; k < imgs.length; k++) {
          var s = imgs[k].getAttribute("src") || "";
          if (s.indexOf("../assets/") === 0) {
            imgs[k].setAttribute("src", absBase + s.slice(3));
          } else if (s.indexOf("assets/") === 0) {
            imgs[k].setAttribute("src", absBase + s);
          }
        }
        var shell = body.querySelector(".phone-shell");
        if (shell) { sanitizeShellNode(shell); }
      }
      cb("<!DOCTYPE html>\n" + cloneDoc.outerHTML);
    });
  }

  /* ------------------------------------------------------------------ 首页模式挂载 */
  function initIndexStudio() {
    applyThemeMap(readThemeMap());

    var edited = listEditedPages();
    var editedSet = {};
    for (var i = 0; i < edited.length; i++) { editedSet[edited[i].pid] = true; }
    var cards = DOC.querySelectorAll(".card[data-page]");
    for (var j = 0; j < cards.length; j++) {
      var pid = cards[j].getAttribute("data-page");
      if (editedSet[pid]) {
        var thumb = cards[j].querySelector(".thumb");
        if (thumb && !thumb.querySelector(".zzy-ed-card-badge")) {
          var b = DOC.createElement("span");
          b.className = "zzy-ed-card-badge";
          b.innerHTML = '<span class="ms" aria-hidden="true">edit</span><span>已修改</span>';
          thumb.appendChild(b);
        }
      }
    }

    var themeModal = null;
    var themeBtn = DOC.getElementById("zzyThemeBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        if (!themeModal) {
          themeModal = createModal("zzy-theme-modal", "palette", "全局主题调色板 (Cobalt & Champagne Gold)");
          mountThemeEditorInto(themeModal.querySelector(".zzy-st-mb"));
        }
        themeModal.setAttribute("data-open", "true");
      });
    }

    var dlBtn = DOC.getElementById("zzyDownloadBtn");
    if (dlBtn) {
      dlBtn.addEventListener("click", openDownloadModal);
    }

    DOC.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (themeModal) { themeModal.removeAttribute("data-open"); }
        if (dlModal) { dlModal.removeAttribute("data-open"); }
      }
    });

    WIN.ZZY_STUDIO = {
      enabled: true,
      isOpen: function () { return false; },
      openDownload: openDownloadModal,
      exportAllEditsZip: exportAllEditsZip
    };
  }

  /* ------------------------------------------------------------------ Play 单页工作台 */
  var drawer = null;
  var drawerOpen = false;
  var activeTab = "visual";
  var selectedEl = null;
  var hoverEl = null;
  var editMode = false;
  var undoStack = [];
  var themeApi = null;
  var origSnap = null;
  var pid = IS_PAGE ? pad3(BODY_PAGE_ID) : "";

  function captureOrigSnap() {
    if (origSnap) { return origSnap; }
    if (WIN.ZZY && typeof WIN.ZZY.origSnap === "function") {
      var s = WIN.ZZY.origSnap();
      if (s && s.shellHtml != null) {
        origSnap = s;
        return origSnap;
      }
    }
    origSnap = { shellHtml: getCleanShellHtml(), pageStyle: getCurPageStyleText() };
    return origSnap;
  }

  function updateEditBadgeState() {
    var has = Boolean(lsGet(PAGE_KEY_PREFIX + pid));
    if (WIN.ZZY && WIN.ZZY.btnEdit) {
      WIN.ZZY.btnEdit.classList.toggle("zzy-has-edit", has);
    }
  }

  function pushUndo() {
    undoStack.push({ shellHtml: getCleanShellHtml(), pageStyle: getCurPageStyleText() });
    if (undoStack.length > 30) { undoStack.shift(); }
  }

  function savePageEdits() {
    var snap = captureOrigSnap();
    var curShell = getCleanShellHtml();
    var curCss = getCurPageStyleText();
    if (curShell === snap.shellHtml && curCss === snap.pageStyle) {
      lsDel(PAGE_KEY_PREFIX + pid);
    } else {
      var meta = (WIN.ZZY && WIN.ZZY.PAGE_META && WIN.ZZY.PAGE_META[pid]) || {};
      lsSet(PAGE_KEY_PREFIX + pid, JSON.stringify({
        pid: pid,
        title: meta.t || DOC.title,
        family: meta.m || (DOC.body && DOC.body.getAttribute("data-family")) || "",
        shellHtml: curShell,
        pageStyle: curCss,
        fullHtml: buildCleanPageHtml(),
        updatedAt: Date.now()
      }));
    }
    updateEditBadgeState();
    syncCodeAreas();
  }

  function applySnapshot(snap) {
    var shell = DOC.querySelector(".phone-shell");
    if (shell && snap.shellHtml != null) { shell.innerHTML = snap.shellHtml; }
    var st = pickPageStyleEl(DOC);
    if (snap.pageStyle != null) {
      if (!st) {
        st = DOC.createElement("style");
        DOC.head.appendChild(st);
      }
      st.textContent = snap.pageStyle;
    }
    clearSelection();
    savePageEdits();
  }

  function clearSelection() {
    if (selectedEl) { selectedEl.classList.remove("zzy-ed-sel"); }
    if (hoverEl) { hoverEl.classList.remove("zzy-ed-hover"); }
    selectedEl = null;
    hoverEl = null;
    refreshInspector();
  }

  function setCanvasEditMode(on) {
    editMode = !!on;
    WIN.__ZZY_EDITING__ = editMode;
    DOC.documentElement.classList.toggle("zzy-ed-mode", editMode);
    if (!editMode && hoverEl) {
      hoverEl.classList.remove("zzy-ed-hover");
      hoverEl = null;
    }
    if (drawer) {
      var togBtn = drawer.querySelector("[data-act='toggle-pick']");
      if (togBtn) {
        togBtn.setAttribute("aria-pressed", editMode ? "true" : "false");
        togBtn.querySelector("span:last-child").textContent = editMode ? "画布点改已开启（点击画面元素编辑）" : "开启画布点改模式";
      }
    }
  }

  /* 文本节点识别：如果元素只有文字子节点或仅含内联装饰图标，不覆盖子节点结构 */
  function getEditableTextInfo(el) {
    if (!el) { return { mode: "none", text: "" }; }
    if (el.children.length === 0) {
      return { mode: "textContent", text: el.textContent };
    }
    var direct = [];
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 3 && n.nodeValue.trim().length > 0) {
        direct.push(n);
      }
    }
    if (direct.length === 1) {
      return { mode: "node", node: direct[0], text: direct[0].nodeValue };
    }
    return { mode: "container", text: "" };
  }

  function elementBreadcrumb(el) {
    if (!el) { return "未选中元素"; }
    var tag = el.tagName.toLowerCase();
    var cls = Array.prototype.filter.call(el.classList || [], function (c) {
      return c.indexOf("zzy-") !== 0;
    }).slice(0, 3);
    return "<" + tag + (cls.length ? "." + cls.join(".") : "") + ">";
  }

  function refreshInspector() {
    if (!drawer) { return; }
    var box = drawer.querySelector("#zzy-ed-inspector");
    if (!box) { return; }
    if (!selectedEl || !DOC.contains(selectedEl)) {
      box.innerHTML = [
        '<div class="zzy-st-card">',
        '  <p class="zzy-st-title">画布元素检查器</p>',
        '  <p class="zzy-st-desc">点击上方「开启画布点改模式」后，直接在左侧手机画布上单击任意标题、按钮、数字或卡片即可修改；双击文本元素还可直接打字改字。</p>',
        "</div>"
      ].join("");
      return;
    }

    var cs = WIN.getComputedStyle(selectedEl);
    var txtInfo = getEditableTextInfo(selectedEl);
    var fsVal = parseFloat(cs.fontSize) || 14;
    var radVal = parseFloat(cs.borderRadius) || 0;
    var padVal = parseFloat(cs.paddingTop) || 0;
    var fgHex = anyColorToHex(cs.color, "");
    var bgHex = anyColorToHex(cs.backgroundColor, "");
    var isHidden = selectedEl.style.display === "none";

    var textBlockHtml = txtInfo.mode === "container"
      ? '<p class="zzy-st-desc">当前为布局容器元素，请点击内层文字元素，或切换至「HTML 源码」标签修改结构。</p>'
      : '<div class="zzy-st-field"><label>文本内容</label><textarea class="zzy-st-ta" id="zzy-inp-text"></textarea></div>';

    function swatchesHtml(list, attrName) {
      return list.map(function (sw) {
        var dotBg = sw.val === "transparent" ? "var(--bg-secondary)" : sw.val;
        return '<button type="button" class="zzy-st-sw" data-' + attrName + '="' + esc(sw.val) + '"><i style="background:' + esc(dotBg) + '"></i>' + esc(sw.label) + "</button>";
      }).join("");
    }

    box.innerHTML = [
      '<div class="zzy-st-card">',
      '  <div class="zzy-st-row"><span class="zzy-st-crumbs">' + esc(elementBreadcrumb(selectedEl)) + "</span>",
      '    <button type="button" class="zzy-st-btn" id="zzy-btn-vis"><span class="ms" aria-hidden="true">' + (isHidden ? "visibility" : "visibility_off") + "</span><span>" + (isHidden ? "恢复显示" : "隐藏此块") + "</span></button>",
      "  </div>",
      textBlockHtml,
      '  <div class="zzy-st-grid2">',
      '    <div class="zzy-st-field"><label>字号 (px)</label><input class="zzy-st-input" type="number" min="9" max="72" id="zzy-inp-fs" value="' + Math.round(fsVal) + '"></div>',
      '    <div class="zzy-st-field"><label>圆角 (px)</label><input class="zzy-st-input" type="number" min="0" max="999" id="zzy-inp-rad" value="' + Math.round(radVal) + '"></div>',
      '    <div class="zzy-st-field"><label>统一内边距 (px)</label><input class="zzy-st-input" type="number" min="0" max="80" id="zzy-inp-pad" value="' + Math.round(padVal) + '"></div>',
      '    <div class="zzy-st-field"><label>显式行内色值</label><div class="zzy-st-row"><input type="color" id="zzy-inp-fg" value="' + esc(fgHex || resolveTokenHex("--text-primary")) + '" title="文字色"><input type="color" id="zzy-inp-bg" value="' + esc(bgHex || resolveTokenHex("--surface-card")) + '" title="背景色"></div></div>',
      "  </div>",
      '  <div class="zzy-st-field"><label>文字色（规范 Token 快捷切换）</label><div class="zzy-st-swatches">' + swatchesHtml(QUICK_TEXT_SWATCHES, "fg-sw") + "</div></div>",
      '  <div class="zzy-st-field"><label>背景色（规范 Token 快捷切换）</label><div class="zzy-st-swatches">' + swatchesHtml(QUICK_BG_SWATCHES, "bg-sw") + "</div></div>",
      "</div>"
    ].join("");

    var ta = box.querySelector("#zzy-inp-text");
    if (ta) {
      ta.value = txtInfo.text;
      var pushedText = false;
      ta.addEventListener("input", function () {
        if (!pushedText) { pushUndo(); pushedText = true; }
        if (txtInfo.mode === "textContent") {
          selectedEl.textContent = ta.value;
        } else if (txtInfo.mode === "node" && txtInfo.node) {
          txtInfo.node.nodeValue = ta.value;
        }
        savePageEdits();
      });
    }

    function bindNum(sel, prop, unit) {
      var el = box.querySelector(sel);
      if (!el) { return; }
      el.addEventListener("change", function () {
        pushUndo();
        selectedEl.style[prop] = el.value + (unit || "px");
        savePageEdits();
      });
    }
    bindNum("#zzy-inp-fs", "fontSize", "px");
    bindNum("#zzy-inp-rad", "borderRadius", "px");
    bindNum("#zzy-inp-pad", "padding", "px");

    var inpFg = box.querySelector("#zzy-inp-fg");
    if (inpFg) {
      inpFg.addEventListener("change", function () {
        pushUndo();
        selectedEl.style.color = inpFg.value;
        savePageEdits();
      });
    }
    var inpBg = box.querySelector("#zzy-inp-bg");
    if (inpBg) {
      inpBg.addEventListener("change", function () {
        pushUndo();
        selectedEl.style.background = inpBg.value;
        savePageEdits();
      });
    }

    var visBtn = box.querySelector("#zzy-btn-vis");
    if (visBtn) {
      visBtn.addEventListener("click", function () {
        pushUndo();
        selectedEl.style.display = selectedEl.style.display === "none" ? "" : "none";
        savePageEdits();
        refreshInspector();
      });
    }

    box.onclick = function (e) {
      var fgSw = e.target.closest("[data-fg-sw]");
      if (fgSw) {
        pushUndo();
        selectedEl.style.color = fgSw.getAttribute("data-fg-sw");
        savePageEdits();
        refreshInspector();
        return;
      }
      var bgSw = e.target.closest("[data-bg-sw]");
      if (bgSw) {
        pushUndo();
        selectedEl.style.background = bgSw.getAttribute("data-bg-sw");
        savePageEdits();
        refreshInspector();
      }
    };
  }

  function syncCodeAreas() {
    if (!drawer) { return; }
    var htmlTa = drawer.querySelector("#zzy-code-html");
    var cssTa = drawer.querySelector("#zzy-code-css");
    if (htmlTa && DOC.activeElement !== htmlTa) { htmlTa.value = getCleanShellHtml(); }
    if (cssTa && DOC.activeElement !== cssTa) { cssTa.value = getCurPageStyleText(); }
  }

  function switchTab(name) {
    activeTab = name;
    var tabs = drawer.querySelectorAll(".zzy-st-tab");
    var panes = drawer.querySelectorAll(".zzy-st-pane");
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].setAttribute("aria-selected", tabs[i].getAttribute("data-tab-name") === name ? "true" : "false");
    }
    for (var j = 0; j < panes.length; j++) {
      panes[j].setAttribute("data-active", panes[j].getAttribute("data-pane-name") === name ? "true" : "false");
    }
    if (name === "code") { syncCodeAreas(); }
    if (name === "theme" && themeApi) { themeApi.refresh(); }
  }

  function buildDrawer() {
    if (drawer) { return drawer; }
    drawer = DOC.createElement("aside");
    drawer.id = "zzy-studio-drawer";
    drawer.className = "zzy-st-drawer zzy-ui";
    drawer.setAttribute("aria-label", "在线编辑工作台");
    drawer.innerHTML = [
      '<div class="zzy-st-dh">',
      '  <b><span class="ms" aria-hidden="true">edit</span><span>在线编辑 · 第 ' + esc(pid) + ' 页</span></b>',
      '  <button type="button" class="zzy-st-btn" data-act="open-dl"><span class="ms" aria-hidden="true">download</span><span>导出</span></button>',
      '  <button type="button" class="zzy-st-x" data-act="close-drawer" aria-label="收起"><span class="ms" aria-hidden="true">close</span></button>',
      "</div>",
      '<div class="zzy-st-tabs" role="tablist">',
      '  <button type="button" class="zzy-st-tab" role="tab" data-tab-name="visual" aria-selected="true"><span class="ms" aria-hidden="true">touch_app</span><span>点选编辑</span></button>',
      '  <button type="button" class="zzy-st-tab" role="tab" data-tab-name="theme" aria-selected="false"><span class="ms" aria-hidden="true">palette</span><span>主题配色</span></button>',
      '  <button type="button" class="zzy-st-tab" role="tab" data-tab-name="code" aria-selected="false"><span class="ms" aria-hidden="true">code</span><span>HTML 源码</span></button>',
      "</div>",
      '<div class="zzy-st-db">',
      '  <div class="zzy-st-pane" data-pane-name="visual" data-active="true">',
      '    <div class="zzy-st-card">',
      '      <div class="zzy-st-row">',
      '        <button type="button" class="zzy-st-btn primary" data-act="toggle-pick" aria-pressed="false" style="flex:1"><span class="ms" aria-hidden="true">touch_app</span><span>开启画布点改模式</span></button>',
      "      </div>",
      '      <div class="zzy-st-row">',
      '        <button type="button" class="zzy-st-btn" data-act="undo"><span class="ms" aria-hidden="true">undo</span><span>撤销上一步</span></button>',
      '        <button type="button" class="zzy-st-btn danger" data-act="reset-page"><span class="ms" aria-hidden="true">restart_alt</span><span>重置还原原版</span></button>',
      "      </div>",
      "    </div>",
      '    <div id="zzy-ed-inspector"></div>',
      "  </div>",
      '  <div class="zzy-st-pane" data-pane-name="theme"></div>',
      '  <div class="zzy-st-pane" data-pane-name="code">',
      '    <div class="zzy-st-card">',
      '      <div class="zzy-st-row">',
      '        <button type="button" class="zzy-st-btn primary" data-act="apply-code"><span class="ms" aria-hidden="true">check</span><span>应用到预览并保存</span></button>',
      '        <button type="button" class="zzy-st-btn" data-act="copy-full-html"><span class="ms" aria-hidden="true">content_copy</span><span>复制完整单页 HTML</span></button>',
      '        <a class="zzy-st-btn" href="' + REPO_URL + '/edit/main/pages/frame_' + esc(pid) + '.html" target="_blank" rel="noopener"><span class="ms" aria-hidden="true">open_in_new</span><span>去 GitHub 提交</span></a>',
      "      </div>",
      '      <div class="zzy-st-field"><label>页内 CSS (&lt;style&gt;)</label><textarea class="zzy-st-ta zzy-st-code" id="zzy-code-css" spellcheck="false" style="min-height:140px"></textarea></div>',
      '      <div class="zzy-st-field"><label>HTML 结构 (.phone-shell)</label><textarea class="zzy-st-ta zzy-st-code" id="zzy-code-html" spellcheck="false"></textarea></div>',
      "    </div>",
      "  </div>",
      "</div>"
    ].join("");

    themeApi = mountThemeEditorInto(drawer.querySelector("[data-pane-name='theme']"));
    DOC.body.appendChild(drawer);
    refreshInspector();

    drawer.addEventListener("click", function (e) {
      var tab = e.target.closest(".zzy-st-tab");
      if (tab) {
        switchTab(tab.getAttribute("data-tab-name"));
        return;
      }
      var actEl = e.target.closest("[data-act]");
      if (!actEl) { return; }
      var act = actEl.getAttribute("data-act");
      if (act === "close-drawer") {
        toggleEditor(false);
      } else if (act === "open-dl") {
        openDownloadModal();
      } else if (act === "toggle-pick") {
        setCanvasEditMode(!editMode);
        notify(editMode ? "画布点改已开启：点击左侧元素即可实时编辑" : "已关闭画布点改，恢复正常交互演示");
      } else if (act === "undo") {
        if (!undoStack.length) { notify("没有可撤销的步骤"); return; }
        applySnapshot(undoStack.pop());
        notify("已撤销上一步");
      } else if (act === "reset-page") {
        pushUndo();
        applySnapshot(captureOrigSnap());
        notify("已还原当前页为 V3 终验原版");
      } else if (act === "apply-code") {
        pushUndo();
        var htmlTa = drawer.querySelector("#zzy-code-html");
        var cssTa = drawer.querySelector("#zzy-code-css");
        applySnapshot({ shellHtml: htmlTa.value, pageStyle: cssTa.value });
        notify("源码改动已实时应用并保存");
      } else if (act === "copy-full-html") {
        copyText(buildCleanPageHtml(), "已复制完整 frame_" + pid + ".html 源码");
      }
    });

    return drawer;
  }

  function bindCanvasListeners() {
    DOC.addEventListener("pointermove", function (e) {
      if (!editMode) { return; }
      var t = e.target;
      if (!t || (t.closest && t.closest(".zzy-ui"))) {
        if (hoverEl) { hoverEl.classList.remove("zzy-ed-hover"); hoverEl = null; }
        return;
      }
      var shell = DOC.querySelector(".phone-shell");
      if (!shell || !shell.contains(t) || t === shell) { return; }
      if (hoverEl && hoverEl !== t) { hoverEl.classList.remove("zzy-ed-hover"); }
      if (t !== selectedEl) {
        hoverEl = t;
        hoverEl.classList.add("zzy-ed-hover");
      }
    }, true);

    DOC.addEventListener("click", function (e) {
      if (!editMode) { return; }
      var t = e.target;
      if (!t || (t.closest && t.closest(".zzy-ui"))) { return; }
      var shell = DOC.querySelector(".phone-shell");
      if (!shell || !shell.contains(t) || t === shell) { return; }
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) { e.stopImmediatePropagation(); }
      if (selectedEl) { selectedEl.classList.remove("zzy-ed-sel"); }
      if (hoverEl) { hoverEl.classList.remove("zzy-ed-hover"); hoverEl = null; }
      selectedEl = t;
      selectedEl.classList.add("zzy-ed-sel");
      refreshInspector();
    }, true);

    DOC.addEventListener("dblclick", function (e) {
      if (!editMode) { return; }
      var t = e.target;
      if (!t || (t.closest && t.closest(".zzy-ui"))) { return; }
      var shell = DOC.querySelector(".phone-shell");
      if (!shell || !shell.contains(t) || t === shell) { return; }
      if (t.children.length > 0) { return; }
      e.preventDefault();
      e.stopPropagation();
      pushUndo();
      t.setAttribute("contenteditable", "true");
      t.focus();
      var onBlur = function () {
        t.removeAttribute("contenteditable");
        t.removeEventListener("blur", onBlur);
        savePageEdits();
        refreshInspector();
      };
      t.addEventListener("blur", onBlur);
    }, true);
  }

  function toggleEditor(forceOn) {
    captureOrigSnap();
    if (!drawer) { buildDrawer(); }
    var target = typeof forceOn === "boolean" ? forceOn : !drawerOpen;
    if (target && WIN.ZZY && typeof WIN.ZZY.setCompare === "function") {
      WIN.ZZY.setCompare(false);
    }
    drawerOpen = target;
    if (drawerOpen && WIN.ZZY && typeof WIN.ZZY.markFixed === "function") {
      WIN.ZZY.markFixed();
    }
    DOC.documentElement.classList.toggle("zzy-studio-on", drawerOpen);
    requestAnimationFrame(function () {
      drawer.setAttribute("data-open", drawerOpen ? "true" : "false");
    });
    if (WIN.ZZY && WIN.ZZY.btnEdit) {
      WIN.ZZY.btnEdit.setAttribute("aria-pressed", drawerOpen ? "true" : "false");
    }
    if (!drawerOpen && editMode) {
      setCanvasEditMode(false);
    }
  }

  function closeAllModals() {
    if (dlModal) { dlModal.removeAttribute("data-open"); }
    if (drawerOpen) { toggleEditor(false); }
  }

  /* ------------------------------------------------------------------ 启动分流 */
  injectStudioCss();
  if (IS_PAGE) {
    captureOrigSnap();
    bindCanvasListeners();
    updateEditBadgeState();
    WIN.ZZY_STUDIO = {
      enabled: true,
      isOpen: function () { return drawerOpen; },
      isDlOpen: function () { return Boolean(dlModal && dlModal.getAttribute("data-open") === "true"); },
      toggleEditor: toggleEditor,
      openDownload: openDownloadModal,
      closeOverlays: closeAllModals,
      exportAllEditsZip: exportAllEditsZip
    };
  } else {
    if (DOC.readyState === "loading") {
      DOC.addEventListener("DOMContentLoaded", initIndexStudio);
    } else {
      initIndexStudio();
    }
  }
})();

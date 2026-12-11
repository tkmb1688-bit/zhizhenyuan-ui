/* 智臻源原型 · 全局交互脚本 interaction.js（所有页面统一引入，不改变任何文案与布局）
 *
 * 约定的 data 属性：
 *   data-back[="frame_xxx.html"]     返回：有历史记录则后退，否则跳到给定页（缺省回总导航）
 *   data-href="frame_xxx.html"       让非 <a> 元素（卡片、列表行等）可点击跳转
 *   data-tabs                        Tab 容器；其中 [data-tab] 点击后获得 is-active，兄弟项移除；
 *                                    若 [data-tab] 带 href/data-href 则同时跳转到对应状态页
 *   data-panel-for="组名" + data-panel="键"  可选：同组的面板随 Tab 显示/隐藏（仅当原图确有多个面板时使用）
 *   data-open="弹层id"               打开页面内弹层（移除 hidden）
 *   data-close                       关闭最近的 [data-modal] 弹层；若带值则跳转到该页
 *   data-toggle                      点击切换 is-on（复选框、开关、单选、收藏等）
 *   data-radio="组名"                同组单选：点击项 is-on，同组其余移除
 *   data-toggle-password="输入框id"  明文/密文切换（同时切换自身 is-on）
 *   data-stepper                     数量加减容器：内含 [data-step="-1|1"] 与 [data-step-value]
 *   data-copy="文本"                 复制文本到剪贴板（不弹出任何新增文案）
 */
(function () {
  "use strict";
  var INDEX = "../overview.html";

  function go(url) { if (url) location.href = url; }

  document.addEventListener("click", function (e) {
    var t = e.target;
    var el;

    if ((el = t.closest("[data-back]"))) {
      e.preventDefault();
      var fb = el.getAttribute("data-back");
      if (history.length > 1 && document.referrer) history.back(); else go(fb || INDEX);
      return;
    }

    if ((el = t.closest("[data-close]"))) {
      e.preventDefault();
      var m = el.closest("[data-modal]");
      var to = el.getAttribute("data-close");
      if (to) { go(to); return; }
      if (m) m.hidden = true;
      return;
    }

    if ((el = t.closest("[data-open]"))) {
      e.preventDefault();
      var box = document.getElementById(el.getAttribute("data-open"));
      if (box) box.hidden = false;
      return;
    }

    if ((el = t.closest("[data-tab]"))) {
      var group = el.closest("[data-tabs]");
      if (group) {
        group.querySelectorAll("[data-tab]").forEach(function (x) { x.classList.toggle("is-active", x === el); });
        var name = group.getAttribute("data-tabs");
        if (name) {
          document.querySelectorAll('[data-panel-for="' + name + '"]').forEach(function (p) {
            p.hidden = p.getAttribute("data-panel") !== el.getAttribute("data-tab");
          });
        }
      }
      var th = el.getAttribute("data-href");
      if (th) { e.preventDefault(); go(th); }
      return; // <a href> 自然跳转
    }

    if ((el = t.closest("[data-step]"))) {
      var st = el.closest("[data-stepper]");
      var v = st && st.querySelector("[data-step-value]");
      if (v) {
        var n = parseInt(v.textContent || v.value, 10) || 0;
        n = Math.max(1, n + parseInt(el.getAttribute("data-step"), 10));
        if ("value" in v && v.tagName === "INPUT") v.value = n; else v.textContent = n;
      }
      return;
    }

    if ((el = t.closest("[data-toggle-password]"))) {
      var ip = document.getElementById(el.getAttribute("data-toggle-password"));
      if (ip) ip.type = ip.type === "password" ? "text" : "password";
      el.classList.toggle("is-on");
      return;
    }

    if ((el = t.closest("[data-radio]"))) {
      var g = el.getAttribute("data-radio");
      document.querySelectorAll('[data-radio="' + g + '"]').forEach(function (x) { x.classList.toggle("is-on", x === el); });
      var rh = el.getAttribute("data-href");
      if (rh) go(rh);
      return;
    }

    if ((el = t.closest("[data-toggle]"))) {
      el.classList.toggle("is-on");
      return;
    }

    if ((el = t.closest("[data-copy]"))) {
      if (navigator.clipboard) navigator.clipboard.writeText(el.getAttribute("data-copy")).catch(function () {});
      var ch = el.getAttribute("data-href");
      if (ch) go(ch);
      return;
    }

    if ((el = t.closest("[data-href]")) && !t.closest("a")) {
      go(el.getAttribute("data-href"));
    }
  });

  // 遮罩点击关闭（仅点到遮罩本身）
  document.addEventListener("click", function (e) {
    if (e.target.matches && e.target.matches("[data-modal][data-mask-close]")) e.target.hidden = true;
  });
})();

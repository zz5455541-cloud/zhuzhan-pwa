/* 逐站 PWA 特制版：首次打开时的「PWA 版功能说明」弹窗（仅 PWA 版包含，Android App 不含此文件） */
(function () {
  'use strict';
  try {
    var today = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem('travel-app-pwa-notice-date') === today) return; // 今天已提示过
  } catch (e) { /* 忽略 */ }

  function show() {
    if (document.getElementById('pwa-notice-mask')) return;
    var mask = document.createElement('div');
    mask.id = 'pwa-notice-mask';
    mask.style.cssText = 'position:fixed;inset:0;z-index:2147483600;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;';
    var ok = ['行程时间轴、地图（需联网）、离线示意图、行程长图、回忆册',
      '记账 / 预算环 / 月度账单 / 清单 / 预订条目',
      '旅行日记、按站照片打卡（存本机浏览器）',
      'AI 助手（自填 7 家 key：重排 / 体检 / 到站导览 / 对话 / 快速识别）',
      '离线 OCR、PDF、Word 文档识别（首次联网加载后离线可用）',
      '导出全部备份（改为浏览器下载文件）'].map(function (t) { return '<li>' + t + '</li>'; }).join('');
    var cut = ['本地通知提醒（购票 / 预约 / 出发前体检的提前提醒）',
      'WebDAV 云备份与恢复',
      '局域网同步（与电脑互传行程）',
      '语音输入（麦克风快速加站点）',
      '直接保存到相册 / 文件（改为浏览器下载）'].map(function (t) { return '<li>' + t + '</li>'; }).join('');
    mask.innerHTML = '<div style="background:#fff;border-radius:18px;max-width:420px;width:100%;max-height:86vh;overflow:auto;padding:18px 18px 14px;box-shadow:0 20px 50px rgba(0,0,0,.3);color:#1f2937;font-size:13.5px;line-height:1.6">' +
      '<div style="font-size:17px;font-weight:700;margin-bottom:2px">逐站 · PWA 网页版（iOS 阉割版）</div>' +
      '<div style="color:#6b7280;font-size:12px;margin-bottom:8px">版本 9.2.1 · 免安装、免签名 · 数据只存这台设备的浏览器</div>' +
      '<div style="font-weight:600;color:#0f766e;margin:8px 0 2px">✅ 可用功能</div><ul style="margin:0;padding-left:20px">' + ok + '</ul>' +
      '<div style="font-weight:600;color:#b45309;margin:10px 0 2px">❌ 本版阉割（需 Android 原生 App）</div><ul style="margin:0;padding-left:20px">' + cut + '</ul>' +
      '<div style="margin-top:10px;background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:8px 10px;font-size:12.5px;color:#7c2d12">提示：① 数据只在本机浏览器，<b>清除网站数据 / 卸载会丢失</b>——请定期「导出全部备份」存到「文件」App；② 首次打开需联网加载资源（约 31MB）；③ 地图需联网，离线只显示线路示意图。</div>' +
      '<label style="display:flex;gap:6px;align-items:center;margin:10px 0 8px;font-size:12.5px;color:#4b5563"><input type="checkbox" id="pwa-notice-today"> 今天不再提示</label>' +
      '<button type="button" id="pwa-notice-ok" style="width:100%;border:0;border-radius:12px;background:#0f766e;color:#fff;font-size:15px;font-weight:600;padding:11px 0;cursor:pointer">知道了，开始使用</button>' +
      '</div>';
    document.body.appendChild(mask);
    mask.querySelector('#pwa-notice-ok').onclick = function () {
      try {
        if (mask.querySelector('#pwa-notice-today').checked) localStorage.setItem('travel-app-pwa-notice-date', today);
        else localStorage.setItem('travel-app-pwa-notice-seen', '1');
      } catch (e) { /* 忽略 */ }
      mask.remove();
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(show, 350); });
  else setTimeout(show, 350);
})();

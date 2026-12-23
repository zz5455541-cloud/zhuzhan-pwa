# 逐站 PWA · iPhone「阉割版」部署说明（9.2.1）

> 这是 **网页版（PWA）**：把本目录整个上传到任意 **HTTPS 静态托管**（Cloudflare Pages / GitHub Pages / Vercel / Netlify / 自己的 https 服务器）→ iPhone 用 **Safari** 打开 → 分享 → **添加到主屏幕** → 之后像 App 一样全屏打开。
> 不走 App Store、不需要证书签名、不需要 Mac/Xcode。

## 一、目录里是什么（26 项 + fonts/vendor，约 31MB）
- 9.2.19 纯净版 Web 资源（app.js / map.js / store.js / ai-client.js / v7.css / style.css / data.js / kb-data.js / 图标 / manifest）
- `sw.js`：Service Worker（缓存版本 `travel-shell-v9.2.1`；预缓存核心 + OCR/PDF/docx vendor）
- `fonts/`、`vendor/`：字体与离线 OCR/PDF/Word 引擎
- `index.html` 里注入了一行 PWA 用的 shim：无原生桥时模拟客户模式（`AndroidApp.devMode() => false`，不暴露调试钩子）；各原生功能按「对应桥是否存在」自动降级

## 二、iPhone 上「能用 / 不能用」清单
| 功能 | 状态 | 说明 |
|---|---|---|
| 行程时间轴 / 记账 / 预算 / 提醒设置界面 / 清单 / 资料 | ✅ | 纯网页 |
| 地图（OSM / 天地图 / 自定义瓦片，需联网） | ✅ | 与 App 同逻辑；离线只显示线路示意图 |
| 离线示意图 / 行程长图 / 回忆册 | ⚠️ | 生成逻辑在；保存方式改为浏览器下载（iOS Safari 下载到「文件」App，图片长按保存） |
| 照片打卡（IndexedDB）/ 日记 / 回忆册 | ✅（数据在本机浏览器） | 首次打开后请「添加到主屏」再用，避免 Safari 清理存储导致丢数据 |
| AI 面板（重试/流式/重排/体检/导览） | ✅ 但有变化 | **AI Key 存在浏览器 localStorage**（本次为 PWA 加了持久化；注意别在公共设备用）；原生 App 仍走 Keychain/Keystore |
| 邀请 7 家供应商 | ✅ | 同 App |
| 本地通知提醒（购票/预约/体检提前） | ❌ | 依赖 Android 原生桥 `scheduleReminders`；PWA 无此桥，提醒只在 App 内显示 |
| WebDAV 云备份 | ❌ | 依赖原生 `webdav*` 桥（网页 fetch 有跨域限制）→ PWA 请用「导出全部备份」文件 |
| 局域网同步（电脑端） | ❌ | https 页面调 http://电脑IP 会被混合内容拦截 |
| 语音输入（快速加站点的麦克风） | ❌ | 依赖原生 `speechInput` 桥 |
| 离线 OCR / PDF / Word 识别 | ✅ | vendor 已进 SW 预缓存，首次联网加载后离线可用 |

## 二·B 首次打开的功能说明弹窗
- 本特制版含 `pwa-notice.js`：每次打开（同一天记住后不再弹）会弹「PWA 网页版（iOS 阉割版）」说明——列出 ✅ 可用功能 与 ❌ 阉割功能，并提示数据只存浏览器、请定期导出备份
- 当天勾选「今天不再提示」后当天不再弹；想再看清掉 localStorage `travel-app-pwa-notice-date` 即可

## 三、部署步骤
1. 把本目录（`travel-app-pwa-9.2.19`）全部内容上传到一个 HTTPS 静态站点（根目录）
2. iPhone Safari 打开 `https://你的域名/index.html` → 等页面加载完 → 分享按钮 → 「添加到主屏幕」
3. 从主屏图标打开（第一次打开后 SW 会缓存资源，之后可离线）
4. AI：设置 → AI 助手 → 填 key（保存在本机浏览器）；地图：设置 → 地图底图 → 天地图 tk 或自定义瓦片 URL

## 四、已知局限
- iOS 上 Service Worker / 存储隔离在「主屏 PWA」会话里；**清除 Safari 网站数据会清掉行程数据**——请定期「导出全部备份」（文件存 iCloud/文件 App）
- https 页面调外部地图瓦片没问题；但 http 局域网同步、WebDAV（跨域）不可用
- 无推送通知；无 iOS 原生提醒；无语音输入
- 首次加载要下 ~31MB 资源（字体+OCR/PDF vendor），建议 WiFi 下完成首次
- 没有 iOS 原生壳（6-4 已搁置），所以**不是 .ipa**，不用签名；「自带浏览器壳」的体验是 Safari 全屏

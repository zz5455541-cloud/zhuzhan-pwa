/* 逐站 · v0.2 · vanilla JS
   v0.2 新增：① 直接导入 行程.json（File API，替换 data.js 流程）
            ② 资料页接本地城市知识库检索（kb-data.js）
            ③ URL hash 定位 tab（方便截图/分享某个界面） */

(function () {
  'use strict';

  if(window.__bootFailed)return;
  const bootMark = window.__zzBootMark || (() => {});
  bootMark('app_start');
  // 集中维护界面文案。原有组合规则仍按原顺序应用，补缺项只匹配完整标签。
  const I18N = {
    labels: {
      '逐站': 'Travel Console',
      '记录': 'Record', '日程': 'Schedule', '地图': 'Map', '预订': 'Booking', '设置': 'Settings',
      '总览': 'Overview', '预算': 'Budget', '资料': 'Materials', '我的行程': 'My Trips',
      '功能': 'Features', '管理': 'Manage', '同步设置': 'Sync', '今天': 'Today', '更多': 'More',
      '行程加载中…': 'Loading…', '今天行程': 'Today',
      '天行程': ' days', '整体完成': 'Overall', '离线 · 本地数据': 'Offline · local data', '核对': 'Checked',
      '同步': 'Sync', '同步 · 未配置': 'Sync · not set', '同步 · 离线': 'Sync · offline', '同步 · 已连接': 'Sync · connected',
      '导入行程.json': 'Import trip.json', '导出行程.json': 'Export trip.json',
      '行前假设': 'Pre-trip assumptions', '行前检查': 'Pre-trip checklist',
      '出发前逐条过一遍': 'check before departure',
      '加一站': 'Add stop', '临时加一站': 'Add stop now', '撤销': 'Undo',
      '删除这一站': 'Delete stop', '编辑': 'Edit', '完成': 'Done', '保存': 'Save', '取消': 'Cancel',
      '改名': 'Rename', '删除': 'Delete', '确认删除': 'Confirm delete', '当前': 'Current',
      '从电脑拉取': 'Pull from PC', '推送到电脑': 'Push to PC',
      '导出全部备份': 'Export backup', '导入全部备份': 'Import backup',
      '到达': 'Arrive', '停留': 'Stay', '换场': 'Transfer', '方式': 'Mode', '名称': 'Name',
      '时间': 'Time', '金额': 'Amount', '地点': 'Place', '从日程选': 'Pick from itinerary',
      '备注': 'Note', '分类': 'Category', '今日流水': "Today's entries", '随手记': 'Quick notes',
      '全程流水': 'All entries', '记一笔': 'Add expense', '今日': 'Today',
      '今日还没记账。': 'No entries today yet.', '还没有记录。': 'No records yet.',
      '自动保存': 'auto-save', '已花': 'Spent', '剩余': 'Remaining', '超支': 'Over',
      '待订': 'To book', '已订': 'Booked', '票务': 'Tickets', '住宿': 'Stay', '大交通': 'Long-distance',
      '餐饮': 'Food', '交通': 'Transport', '门票': 'Tickets', '购物': 'Shopping', '其他': 'Other',
      '电脑同步': 'PC sync', '立即同步': 'Sync now', '拉取全部行程': 'Pull all trips',
      '推送全部行程': 'Push all trips',
      '外观': 'Appearance', '浅色': 'Light', '深色': 'Dark', '跟随系统': 'System',
      '字体': 'Font', '字体 · 常用字体': 'Font', '系统默认': 'System default', '苹方（苹果）': 'PingFang (Apple)',
      '思源黑体': 'Noto Sans SC', '微软雅黑': 'Microsoft YaHei',
      '语言': 'Language', '中文': '中文', 'English': 'English', '样式': 'Style', '界面样式': 'Appearance',
      '关于逐站': 'About Zhuzhan', '功能介绍': 'What’s new', '用户协议与隐私说明': 'Terms and Privacy', '联系方式': 'Contact',
      '返回设置': 'Back to settings', '返回关于逐站': 'Back to About', '已复制': 'Copied', '我知道了': 'Got it',
      '关于': 'About', '版本': 'Version', '本地离线运行': 'Offline on device',
      '行程地图': 'Trip map', '全部': 'All', '下载离线瓦片': 'Download offline tiles', '定位我': 'Locate me',
      '离线静态图': 'Static map', '各点位置': 'Stops', '还没有带坐标的点。': 'No coordinates yet.',
      '还没有带坐标的点': 'No coordinates yet',
      '已缓存…': 'Cached…', '已缓存': 'Cached', '张瓦片': ' tiles', '第': 'D',
      '高德静态地图（GCJ02）· 没网时看这个': 'AMap static map (GCJ02) · offline fallback',
      '各点位置': 'Stops', '这一天': 'This day', '这个行程': 'This trip',
      '还没有带坐标的点。': 'No coordinates yet.',
      '此设备不支持定位': 'Geolocation not supported', '定位失败': 'Locate failed',
      '预算': 'Budget', '每人': 'per person', '合计': 'Total', '目标': 'Target', '核对于': 'Checked',
      '实际花费': 'Actual spending', '实际': 'Actual', '科目': 'Item',
      '城市知识库': 'City knowledge', '本地检索': 'Local search', '搜：如': 'Search: e.g.',
      '行程': 'Trips', '行程名': 'Trip name', '当前行程': 'Current trip', '流程': 'How it works',
      '天气': 'Weather', '没有行程数据': 'No trip data',
      '英文': 'English', '中文（中国）': '中文',
      '周一': 'Mon', '周二': 'Tue', '周三': 'Wed', '周四': 'Thu', '周五': 'Fri', '周六': 'Sat', '周日': 'Sun',
      '详情': 'Details', '从电脑拉取': 'Pull from PC',
      '新建行程': '＋ New trip',
      '回到我的行程': 'Back to my trips',

      '现在': 'Now',
      '晴': 'Sunny',
      '基本晴': 'Mostly sunny',
      '多云': 'Cloudy',
      '阴': 'Overcast',
      '雾': 'Fog',
      '雾凇': 'Rime fog',
      '毛毛雨': 'Drizzle',
      '小雨': 'Light rain',
      '中雨': 'Rain',
      '大雨': 'Heavy rain',
      '冻雨': 'Freezing rain',
      '小雪': 'Light snow',
      '中雪': 'Snow',
      '大雪': 'Heavy snow',
      '雪粒': 'Snow grains',
      '阵雨': 'Showers',
      '强阵雨': 'Heavy showers',
      '阵雪': 'Snow showers',
      '雷雨': 'Thunderstorms',
      '雷雨冰雹': 'Thunder & hail',
      '未知': 'Unknown',
      '清单': 'List',
      '天气重核': 'Weather re-check',
      '预订确认': 'Booking confirm',
      '证件与订单': 'ID & orders',
      '出发前 1–3 天再跑 nmc_forecast（中央气象台）：看降水 / 降温': 'Re-check NMC 1–3 days before departure: rain / temperature',
      '出发前 1–3 天看下中央气象台最新预报：降水 / 降温': 'Check the latest NMC forecast 1–3 days ahead: rain / temperature',
      '身份证原件、订单截图（离线也查得到）': 'ID originals, order screenshots (work offline)',
      '充电宝 / 数据线': 'Power bank / cables',
      '坐飞机注意充电宝随身容量限制': 'Mind carry-on power bank limits when flying',
      '离线可用': 'Offline capable',
      '本 App 本身就是离线的：行程 / 资料都在本地': 'This app is offline-first: trips & materials stay local',
      '每天留一个雨天备选': 'Keep a rainy-day plan B',
      '看 7 天预报后，给每天定一个室内 B 计划': 'After the 7-day forecast, pick an indoor option for each day',
      '身份证 / 证件': 'ID / documents',
      '充电器 / 充电宝': 'Charger / power bank',
      '换洗衣物': 'Change of clothes',
      '洗漱用品': 'Toiletries',
      '雨伞': 'Umbrella',
      '常用药': 'Medication',
      '空': 'Empty',
      '预订清单': 'Booking list',
      'AI 不代订——按清单自己订，订好打个勾': 'Book yourself — tick when done',
      '入住': 'Check-in',
      '最晚入场': 'last entry',
      '往返': 'Round trip',
      '市内交通': 'City transport',
      '应急': 'Emergency',
      '不花完不算': 'Untouched buffer',
      '还没记账——去「记录」页记一笔。': 'No expenses yet — add some in Record.',
      '来自「记录」页记的账': 'Expenses logged in Record',
      '整数分（2 位）': 'cents (2 digits)',
      '深色模式 · 立即生效': 'Dark mode · instant',
      '4 款皮肤 · 点击即时切换': '4 skins · tap to switch',
      '融合': 'Fusion',
      '毛玻璃顶栏 + 极简白卡（推荐）': 'Frosted top bar + minimal white cards (recommended)',
      '玻璃': 'Glass',
      'iOS 玻璃拟态，通透有层次': 'iOS glassmorphism with layered translucency',
      '极简': 'Minimal',
      '高留白、细边框，冷静克制': 'Airy whitespace, thin borders, calm',
      '潮流': 'Vivid',
      '渐变 + 大色块，年轻活泼': 'Gradients + bold colors, playful',
      '常用字体 · 立即生效': 'Fonts · instant',
      '宋体·思源宋体': 'Songti · Noto Serif SC',
      '楷体·霞鹜文楷': 'Kaiti · LXGW WenKai',
      '基本信息': 'Basic info',
      '开始日期': 'Start date',
      '天数': 'Days',
      '人数': 'People',
      '填充行程': 'Fill itinerary',
      '可选：识别后自动生成每天站点；不填则生成空日程，之后手动加': 'Optional: auto-generate daily stops; blank = empty schedule, add manually later',
      '✍ 文字': '✍ Text',
      '📷 图片识别': '📷 Photo OCR',
      '📄 文档识别': '📄 Document',
      '选择截图/照片（可多张），自动 OCR 识别文字生成行程': 'Choose screenshots/photos (multi) — OCR into an itinerary',
      '📁 选择图片/文档': '📁 Choose photo / document',
      '识别生成': 'Parse & generate',
      '保存为新行程': 'Save as new trip',
      '添加': 'Add',
      '新建行程': 'New trip',
      '关于本行程': 'About this trip',
      '内置示例行程：总览 / 日程 / 地图 / 记录 / 预订 / 预算 / 资料全部功能都挂在这一个行程内，放心体验。': 'Built-in sample trip: Overview / Schedule / Map / Record / Booking / Budget / Materials all live in this one trip.',
      '手机与电脑同一 Wi-Fi 时使用（电脑端需另配同步服务，见使用说明）': 'Use when phone & PC share Wi-Fi (PC side needs the sync service, see guide)',
      '——这份资料不在内置资料库里。': ' — not in the built-in library.',
      '菜单': 'Menu',
      '关闭': 'Close',
      '点击切换行程': 'Tap to switch trip',
      '跳高德（有坐标导航，无坐标搜索）': 'Open AMap (navigate if coords, search if not)',
      '逐时温度曲线': 'Hourly temperature curve',
      '搜：如「南京博物院」「睡到自然醒」「观光电瓶车」…': 'Search: e.g. "Nanjing Museum", "sleep in", "shuttle bus"…',
      '如：成都 4 天 3 晚': 'e.g. Chengdu 4 days 3 nights',
      '可选，如 3000': 'Optional, e.g. 3000',
      '（家里 Wi-Fi）': '(home Wi-Fi)',
      '（家里 Wi-Fi，端口见使用说明）': '(home Wi-Fi, port in the guide)',
      '粘贴一段行程描述，例如：': 'Paste a trip description, e.g.',
      'D1 10:00 到酒店入住 12:00 两江四湖游船 18:00 东西巷晚餐': 'D1 10:00 check in 12:00 river cruise 18:00 dinner',
      'D2 08:30 漓江竹筏 13:00 遇龙河骑行 17:00 西街逛街': 'D2 08:30 bamboo raft 13:00 cycling 17:00 West Street',
      '行程与记录只存在本机和你的电脑': 'Trips & records stay on this device',
      '本地数据': 'local data',
      '＋ 继续添加': '＋ Add more',
      '预览区：选择截图/照片（可多张），自动 OCR 识别文字生成行程': 'Preview: choose screenshots/photos (multi) — OCR into an itinerary',
      '预览区：选择 txt / pdf / docx 文档（可多选），自动提取文字生成行程': 'Preview: choose txt / pdf / docx (multi) — extract into an itinerary',
      '识别完成，已填入文本框': 'Recognition done, text filled in',
      '提取完成，已填入文本框': 'Extraction done, text filled in',
      '文档格式支持：txt / pdf / docx': 'Supported formats: txt / pdf / docx',
      '识别失败：': 'Recognition failed: ',
      '由行程数据提供（示例行程已含预算）': 'Provided by trip data (the sample trip includes a budget)',
      '回到行程': 'Back to trip',
      '手输地点': 'Manual',
      '（电脑）': ' (PC)',
      '出稿时没确认的项': 'Unconfirmed at draft time',
      '打车': 'Taxi',
      '步行': 'Walk',
      '高铁': 'HSR',
      '地铁': 'Metro',
      '公交': 'Bus',
      '午餐': 'Lunch',
      '晚餐': 'Dinner',
      '普通轮渡': 'Ferry',
      '轮渡返程': 'Return ferry',
      '取行李': 'luggage',
      '24小时营业': '24h',
      '高德实测约': 'AMap ~',
      '使用帮助': 'Help',
      '厦门 · 城市知识库': 'Xiamen · City knowledge',
      '内置资料 · 示例': 'Built-in · sample',
      '酒店': 'Hotel',
      '火车站': 'Railway station',
      '机场': 'Airport',
      '选择地点': 'Choose place',
      '选择站点': 'Pick a stop',
      '（手输地点）': '(type manually)',
      '加到哪一天': 'Add to which day',
      '提前提醒': 'Remind ahead',
      '分类': 'Category',
      '交通方式': 'Transport mode',
      '步行 / 待定': 'Walk / TBD',
      '骑行': 'Cycling',
      '轮渡': 'Ferry',
      '飞机': 'Flight',
      '自驾': 'Drive',
      '公交': 'Bus',
      '分钟': 'min',
      '步行': 'Walk',
      '打车': 'Taxi',
      '在哪花的 · 点右侧 ▾ 从行程选（可留空）': 'Where (optional; tap ▾ to pick from trip)',
      '打勾 = 已订，自动按用到的当天记一笔开销到「记录」的流水；取消打勾会撤掉那笔（金额/分类可在记录页编辑）': 'Tick = booked: auto-logs an expense to that day in Record; untick removes it (edit amount/category in Record)',
      '这笔开销属于哪类？': 'Which category is this expense?',
      '预订 · ': 'Booking · ',
      '（待补金额）': ' (amount TBD)',
      '昨天': 'Yesterday',
      '今天': 'Today',
      '明天': 'Tomorrow',
      '总价未填': 'Total not set',
      '改房价（整段总价）': 'Edit room total (whole stay)',
      '填金额': 'Set amount',
      '住宿总价（': 'Room total (',
      ' 晚）': ' nights)',
      '入住→退房 ': 'Check-in → check-out ',
      '改金额 ¥': 'Edit amount ¥',
      '（大致位置）': '(approx.)',
      '正在自动定位行程地点，马上加载天气…': 'Locating trip places and loading weather…',
      '正在自动定位行程地点、加载天气…': 'Locating trip places and loading weather…',
      '定位中…': 'Locating…',
      '已定位（离线）': 'Located (offline)',
      '定位失败，点重试': 'Locate failed, tap to retry',
      '位置权限未开启': 'Location permission off',
      '票价 ¥': 'Ticket ¥',
      '门票 ¥': 'Ticket ¥',
      'AI 助手': 'AI Assistant',
      '接口地址 Base URL': 'Base URL',
      'API Key': 'API Key',
      '模型名': 'Model',
      '测试连接': 'Test connection',
      '连接成功：': 'Connected: ',
      '连接失败：': 'Failed: ',
      '已配置 · ': 'Configured · ',
      '未配置——填好点「保存」，再点「测试连接」': 'Not configured — fill, save, then test',
      '✨ AI 补全/润色': '✨ AI polish',
      'AI 整理中…': 'AI organizing…',
      '已用 AI 整理并识别，可点「保存为新行程」': 'AI organized & parsed — you may save',
      'AI 失败：': 'AI failed: ',
      '用 AI 识别': 'Use AI',
      'AI 识别中…': 'AI parsing…',
      'AI 识别失败，改用本地识别：': 'AI failed, using local parsing: ',
      '问 AI：如「厦门周末两天怎么玩」': 'Ask AI: e.g. "2-day Xiamen weekend"',
      '问 AI': 'Ask AI',
      '思考中…': 'Thinking…',
      'AI 总结': 'AI summary',
      '生成总结 / 风险建议': 'Generate summary / risks',
      '生成中…': 'Generating…',
      '未配置 AI（设置 → AI 助手）': 'AI not configured (Settings → AI Assistant)',
      '未配置 AI——先到设置里填接口与 Key，或取消勾选「用 AI 识别」走本地识别': 'AI not configured — fill key in Settings, or uncheck "Use AI"',
      '还没配置 AI——去「设置 → AI 助手」填接口地址、Key、模型名': 'AI not configured — go to Settings → AI Assistant',
      '当前行程：': 'Current trip: ',
      '我的问题：': 'My question: ',
      '先粘贴一点行程文字': 'Paste some itinerary text first',
      // ── v5 新增界面词 ──
      '快速识别': 'Quick add', '加到': 'Day', '替换整天': 'Replace whole day', '识别并加入': 'Parse & add',
      '语音说': 'Speak', '一句话记行程：如「8点去路口吃早餐，九点去一点点喝奶茶，10点到棋牌室打牌」': 'Describe your day, e.g. "8am breakfast at the corner, 9am milk tea, 10am cards"',
      '提醒': 'Reminders', '出发前通知（安卓）': 'Departure alerts (Android)', '开启提醒': 'Turn on',
      '✓ 已开启': '✓ On', '提前': 'Lead', '立即同步': 'Sync now',
      '关闭状态': 'Off', '已为未来 21 天内的站点设置提醒（开机自动恢复）': 'Reminders set for stops in the next 21 days (restored after reboot)',
      '（通知请使用 Android 或 iOS App）': ' (Notifications require the Android or iOS app)',
      '下一站': 'Next', '进行中': 'Ongoing', '还没开始': 'Not started', '今天最后一站了': 'Last stop today',
      '打开今天的日程': "Open today's schedule", '分钟': 'min', '分钟后': ' min later',
      '今天 ·': 'Today ·', '分类统计': 'Spending by category', '按类别汇总': 'grouped by category',
      '已用': 'Used', '快到预算了': 'Nearing budget', '⚠ 快到预算了': '⚠ Nearing budget',
      '行李 / 采购清单': 'Packing / Shopping list', '勾选着收拾 · ✕ 删除': 'tick as you pack · ✕ to remove',
      '行李': 'Packing', '采购': 'Shopping',
      '加一件行李（如 泳衣）': 'Add packing item (e.g. swimsuit)', '加一条采购（如 伴手礼）': 'Add shopping item (e.g. souvenirs)',
      '内置天气': 'Built-in weather', '更新': 'updated', '刷新': 'Refresh', '内置天气加载中…': 'Loading weather…',
      '这次行程已结束': 'This trip is over', '这次行程的日期没有预报数据': 'No forecast for these dates',
      '这份行程还没有坐标——补上坐标后自动取天气': 'No coordinates for this trip yet — add them to get weather',
      '访问密码': 'Access token', '设备码': 'Device code',
      '电脑跑 scripts\\travel_sync_server.js，手机与电脑同一 Wi-Fi（仅局域网）': 'Run scripts\\travel_sync_server.js on your PC and use the same Wi-Fi (LAN only)',
      '同步服务器': 'Sync server', 'AI 今日建议': 'Today with AI', '生成今日建议': 'Get today’s advice',
      '预算建议': 'Budget', '路线建议': 'Route', '今日建议': 'Today', '清空对话': 'Clear chat',
      '问问这次行程…': 'Ask about this trip…', '发送': 'Send', '重试': 'Retry', '停止': 'Stop',
      '对话保存在本机 · 追问携带最近 3 轮': 'Saved locally · Follow-ups include the last 3 turns',
      '访问密码（本次打开有效）': 'Access token (from sync\\token.txt on the PC)',
      '设备码（多人共用同一台电脑时填，互相隔离；留空=你自己的空间）': 'Device code (for sharing a PC; isolated spaces; empty = your own)',
      '排序': 'Sort', '最近出发在前': 'Newest first', '最早出发在前': 'Oldest first', '按名称': 'By name',
      '行程加载中…': 'Loading…', '日程 / 地图 / 预订 / 预算 都挂在具体行程底下': 'Schedule / map / booking / budget all belong to a trip',
      '我的行程': 'My trips', '流程': 'How it works',
      '今天': 'Today', '今天 · D': 'Today · D',
      '天气还没写入行程——出发前 1–3 天在 DSH 跑 nmc_forecast 重核，然后把 行程.json 重新导入': 'No weather data yet — check NMC 1–3 days before departure and re-import the trip',
      '天气': 'Weather', '行前假设': 'Pre-trip assumptions',
      '出行前逐条过一遍': 'go through before departure',
      '行程地图': 'Trip map',
      '拖动/缩放看路线；点标记看明细 → 🗺 跳高德导航': 'Drag/pinch to explore; tap a marker for details -> open in AMap',
      '带坐标的点才能在手机上直接导航': 'Only stops with coordinates can navigate on the phone',
      '还没有带坐标的点。': 'No stops with coordinates yet.',
      '已缓存…': 'Cached…', '已缓存': 'Cached', '张瓦片': ' tiles', '当前离线': ' · offline now',
      '下载离线瓦片': 'Download offline tiles', '定位我': 'Locate me', '离线静态图': 'Static map',
      '高德静态地图（GCJ02）· 没网时看这个': 'AMap static map (GCJ02) · offline fallback',
      '你在这里': "You're here", '最近：': 'nearest: ',
      '准备中…（再点一次可停止）': 'Preparing… (tap again to stop)', '停止下载': 'Stop',
      '下载中': 'Downloading', '正在停止…': 'Stopping…',
      '按类别汇总': 'by category',
      '记一笔': 'Add expense', '地点': 'Place', '金额': 'Amount', '元': 'CNY', '在哪花的（可留空）': 'Where did you spend? (optional)',
      '午饭 / 打车…': 'Lunch / taxi…', '保存': 'Save',
      '今日流水': "Today's entries", '随手记': 'Quick notes', '全程流水': 'All entries',
      '今天的感受、踩坑、想记住的事…': 'Feelings, pitfalls, things to remember…',
      '今天还没记账。': 'No entries today yet.', '还没有记录。': 'No records yet.',
      '今天': 'Today', '行程已结束': 'Trip ended',
    },
    exact: {
      // 行程和导航
      "没有行程": "No trips",
      "逐梦出发，站站抵达": "Follow your dreams, one stop at a time",
      "管理这个行程": "Manage this trip",
      "删除行程": "Delete trip",
      "会二次确认": "Confirmation required",
      "新的行程名": "New trip name",
      "排序方式": "Sort by",
      "排序：": "Sort:",
      "日程 / 地图 / 预订 / 预算都挂在具体行程底下": "Schedules, maps, bookings and budgets belong to individual trips",
      "还没有行程——点下面「导入行程.json」开始。": "No trips yet. Tap “Import trip.json” below to start.",
      "行程已恢复，对话恢复失败": "Trip restored. Chat could not be restored.",
      "行程已改名，对话迁移失败": "Trip renamed. Chat could not be moved.",
      "足迹地图": "Travel map",
      "行程长图": "Trip poster",
      "回忆册": "Trip album",
      "行程还没有坐标——先到「行程」页自动定位": "Open Trips to locate your stops first.",
      "先选一个行程": "Select a trip first",
      "图片生成失败": "Could not create image",
      "正在保存长图…": "Saving trip poster…",
      "正在生成回忆册…": "Creating trip album…",
      "回忆册已生成": "Trip album created",
      "旧版记录已迁入": "Previous records imported",
      "请核对行程、账单和清单，建议保存新版备份。": "Check your trips, expenses and lists, then save a new backup.",
      "已核对": "Checked",
      "手动添加": "Add manually",
      "填站名 · 时间 · 停留": "Stop name, time and duration",
      "文字 / 语音快速识别": "Quick text or voice entry",
      "一句话 → 自动加站": "Describe your stops to add them",
      "临时加一站，如：咖啡歇脚 / 改去…": "Add a stop, e.g. a coffee break",
      "没识别出内容——需要有日期、时间点或地点行": "No itinerary found. Include dates, times or places.",
      "提取完成，请核对后保存": "Extraction complete. Review before saving.",
      "未识别到有效行程，已保留草稿": "No valid trip found. Draft saved.",
      "请先填写行程名": "Enter a trip name first",
      "日期须有效，天数须为 1–60": "Enter a valid date and a duration of 1–60 days",
      "未设预算": "No budget set",
      "自由安排": "Free time",
      "请填名称": "Enter a name",
      "请检查时间与停留分钟数（0–1440）": "Check the time and duration (0–1440 min)",
      "本地识别组件加载失败，请重启 App": "Could not load local recognition tools. Restart the app.",
      "PDF 超过 100 页，请先拆分": "Split PDFs longer than 100 pages first",
      // 今天和天气
      "今日已完成": "Done for today",
      "行前检查清单": "Pre-trip checklist",
      "出发前体检": "Pre-trip review",
      "出发前体检：": "Pre-trip review:",
      "AI 检查": "AI review",
      "AI 正在检查…": "Reviewing your trip…",
      "AI 生成 · 出发前请逐项确认": "AI-generated. Check each item before departure.",
      "AI 未返回清单": "No checklist returned",
      "车票/机票": "Train and flight tickets",
      "酒店订单": "Hotel bookings",
      "证件": "Travel documents",
      "景点预约": "Attraction reservations",
      "疫苗": "Vaccinations",
      "保险": "Insurance",
      "常用药/装备": "Medication and gear",
      "票/酒店/证件/预约/保险，出发前逐项确认。": "Check tickets, hotels, documents, reservations and insurance before departure.",
      "行程日期超出 7 天预报范围——出发前 1–3 天再核": "Outside the 7-day forecast. Check again 1–3 days before departure.",
      "天气加载中…": "Loading weather…",
      "暂无预报": "No forecast",
      "无天气数据": "No weather data",
      "定位天气": "Local weather",
      "天气 · 行程城市": "Weather · Trip city",
      "天气 · 定位城市": "Weather · Current city",
      "天气 · 定位城市 + 行程城市": "Weather · Current and trip cities",
      "需定位权限": "Location permission required",
      "同城自动合并": "Combined when in the same city",
      "此设备不支持定位，已用行程城市天气": "Location unavailable. Showing weather for the trip city.",
      "定位未开启，已用行程城市天气": "Location is off. Showing weather for the trip city.",
      "今日进度": "Today’s progress",
      "完成了几站": "Stops completed",
      "预算余额": "Budget balance",
      "剩多少": "Amount left",
      "待订 / 已订": "To book / Booked",
      "已缓存张数": "Cached tiles",
      "切换 / 管理": "Switch / Manage",
      "知识库 / 问 AI": "Library / Ask AI",
      "同步 · 外观 · AI": "Sync · Appearance · AI",
      "添加新行程": "Add a trip",
      "隐藏此入口": "Hide shortcut",
      "右上角留空": "Leave the top right empty",
      "长按右上角，可换快捷入口": "Long-press the top right to change shortcuts",
      "顶栏快捷入口": "Top bar shortcut",
      "右上角那颗胶囊 · 单击跳转 / 长按换绑": "Top right · Tap to open or hold to change",
      "换个快捷方式…": "Change shortcut…",
      "选一个常驻右上角的快捷方式 · 单击跳转，长按可换": "Pin a shortcut at the top right. Tap to open or hold to change.",
      "快捷入口（长按可换）": "Shortcut (hold to change)",
      // 站点、导览与地图
      "购票/预约": "Tickets / Reservations",
      "购票/预约：": "Tickets / Reservations:",
      "天前提醒": "days in advance",
      "分": "min",
      "导览": "Guide",
      "相片": "Photos",
      "照片": "Photo",
      "删除这张": "Delete photo",
      "还没有照片——点上方「相片」选择。": "No photos yet. Tap Photos above to choose some.",
      "照片读取失败": "Could not load photo",
      "相片（处理中…）": "Photos (processing…)",
      "删除失败": "Delete failed",
      "需票": "Ticket required",
      "（价格未记）": "(price not recorded)",
      "⚠ 已过最晚入场": "⚠ Last entry time has passed",
      "⚠ 跨天": "⚠ Next day",
      "约": "Approx.",
      "＋ 加一站": "＋ Add stop",
      "加到哪天": "Choose a day",
      "改「到达」→ 本点定住、后面的点顺延；改「停留/换场」→ 后面的点顺延；「方式」可自由切换（机场路段有机场大巴/快线/专线等）": "Changing arrival fixes this stop and shifts later stops. Changing duration or transfer time shifts later stops. Choose any travel mode, including airport buses and express services.",
      "火车": "Train",
      "机场大巴": "Airport bus",
      "机场快线": "Airport express",
      "机场地铁": "Airport metro",
      "机场专线": "Airport shuttle",
      "网约车": "Ride-hailing",
      "高铁+打车": "High-speed rail + taxi",
      "高铁+地铁": "High-speed rail + metro",
      "AI 重排这一天": "Replan this day with AI",
      "先在顶部选一个日期": "Select a date at the top first",
      "下雨了，换成室内": "It’s raining. Switch to indoor stops.",
      "今天累了，轻松一点": "Take it easy today",
      "多睡两小时再出发": "Start two hours later",
      "顺路一点，少走回头路": "Reduce backtracking",
      "或自己说：如「下午 3 点前结束，晚上不加项目」": "Or describe your plans, e.g. “Finish by 3 pm, no evening activities”",
      "生成新方案": "Generate plan",
      "采纳新方案": "Use new plan",
      "放弃": "Discard",
      "先说一句要改什么": "Describe what to change first",
      "AI 正在重排…": "Replanning…",
      "AI 结果无法解析，请重试": "Could not read the AI plan. Try again.",
      "AI 重排行程": "AI trip planner",
      "已按 AI 重排，点此撤销": "Trip replanned. Tap to undo.",
      "正在生成导览…": "Creating guide…",
      "未配置 AI，且知识库没有该地点资料": "AI is not set up and the library has no information on this place.",
      "折叠/展开地图": "Collapse or expand map",
      "离线地图": "Offline map",
      "全部行程": "All days",
      "地图初始化失败": "Could not load map",
      "坐标：": "Coordinates:",
      "生成离线示意图": "Create offline route diagram",
      "保存为 PNG 图片": "Save as PNG",
      "地图库没加载（缺 leaflet.js）— 可看下方时间轴或离线静态图。": "Map library unavailable (leaflet.js missing). Use the timeline or static map below.",
      "重试定位": "Retry location",
      "我的位置": "My location",
      "我在这儿": "I’m here",
      "示意图生成失败": "Could not create route diagram",
      "正在保存示意图…": "Saving route diagram…",
      "底图加载失败 · 检查网络，或点「离线静态图」": "Map failed to load. Check the connection or tap Static map.",
      // 日记、记录与预订
      "旅行日记": "Travel journal",
      "今天的一句话…": "A sentence about today…",
      "开心": "Happy",
      "不错": "Good",
      "一般": "Okay",
      "有点累": "A little tired",
      "不好": "Not great",
      "月度账单": "Monthly statement",
      "导出 CSV · 含分类汇总": "Export CSV with category totals",
      "月份": "Month",
      "导出本月 CSV": "Export month as CSV",
      "该月还没有记账": "No expenses this month",
      "从行程选地点": "Choose a stop",
      "先填金额": "Enter an amount first",
      "金额要大于 0": "Amount must be greater than zero",
      "已超支！": "Over budget!",
      "免费/预约": "Free / Reservation",
      "总价（元）": "Total (CNY)",
      "这项预订金额": "Booking amount",
      "请输入正确的价格（元）": "Enter a valid price in CNY",
      "这份行程里没有识别到需要预订的项。": "No bookings needed for this trip.",
      "这份行程没有设置预算——新建行程时填「预算 ¥」即可；不填也能正常记账。": "No budget set. You can set one when creating a trip or track expenses without it.",
      "目标 / 人": "Target per person",
      "这是新建行程时填的「总预算」——没有分科目明细，实际花销见下方分类统计。": "This is the total budget set when you created the trip. See spending by category below.",
      // 问答和接口
      "资料 · 城市知识库": "Library · City guides",
      "问 AI（自动参考内置资料）：如「鼓浪屿怎么去」": "Ask AI using the built-in guides, e.g. “How do I get to Gulangyu?”",
      "我": "Me",
      "旅行问题": "Travel question",
      "对话保存在本机 · AI 内容仅供参考，出发前以官方信息为准": "Chats stay on this device. Check AI advice against official sources before travelling.",
      "本地对话无法读取": "Could not load local chat",
      "对话未能保存到本机": "Could not save chat on this device",
      "本机历史未能清除，请重试": "Could not clear local history. Try again.",
      "无法保存展开状态": "Could not save panel state",
      "收起": "Collapse",
      "生成中 · 展开": "Generating · Expand",
      "用你自己的 AI key": "Use your own AI key",
      "正在回复…": "Replying…",
      "AI 正在回复…": "AI is replying…",
      "停止生成": "Stop generating",
      "生成失败": "Generation failed",
      "先到「设置 → AI 助手」配置接口和 Key": "Set up your endpoint and key in Settings → AI Assistant first",
      "AI 接口与模型": "AI endpoint and model",
      "如何选择接口和模型": "Choosing an endpoint and model",
      "基本用法": "Getting started",
      "七家主流供应商": "Seven providers",
      "常见提示": "Tips",
      "接口地址": "Endpoint",
      "? 怎么选": "? How to choose",
      "删除 Key": "Delete key",
      "保存并测试": "Save and test",
      "连接记录": "Connection history",
      "展开 ▾": "Expand ▾",
      "收起 ▴": "Collapse ▴",
      "清空": "Clear",
      "暂无记录 —— 点「测试连接」或使用 AI 功能后，这里会显示每次请求": "No history yet. Requests appear here after a connection test or AI use.",
      "测试中…": "Testing…",
      "未配置 · 填好地址与 Key 后点右侧「测试连接」": "Not configured · Enter the endpoint and key, then test the connection",
      "未完成 · 请填写模型名后再测试": "Incomplete · Enter a model name before testing",
      "配置未保存，请核对输入": "Settings not saved. Check your entries.",
      "正在连接…": "Connecting…",
      "请核对接口、模型、权限与额度": "Check the endpoint, model, permissions and quota",
      "网络或响应异常": "Network or response error",
      "请求失败，请稍后再试": "Request failed. Try again later.",
      "Key 无效或已失效，请重新填写": "Invalid or expired key. Enter it again.",
      "当前 Key 无权限使用此模型或额度不足": "Model access denied or insufficient quota",
      "接口路径或模型名不匹配": "Endpoint path or model name mismatch",
      "请求过于频繁或额度不足，请稍后重试": "Too many requests or insufficient quota. Try again later.",
      "服务商内部错误": "Provider error",
      "服务商网关异常": "Provider gateway error",
      "服务商暂不可用": "Provider temporarily unavailable",
      "网络连接失败，请检查网络与接口地址": "Connection failed. Check your network and endpoint.",
      "服务商请求未成功": "Provider request failed",
      "请填写完整的 HTTPS 接口地址": "Enter the full HTTPS endpoint",
      "接口须为 HTTPS 地址，不能含账号、查询参数或片段": "Use an HTTPS URL without credentials, query parameters or fragments",
      "Key 保存失败": "Could not save key",
      "更换地址时须重新填写 Key": "Re-enter your key when changing endpoints",
      "请填写 Key": "Enter a key",
      "请先停止当前请求": "Stop the current request first",
      "请先填写接口、Key 和模型名": "Enter the endpoint, key and model name first",
      "此版本仅支持 HTTPS 接口，请在设置中更新地址": "Only HTTPS is supported. Update the endpoint in Settings.",
      "上下文过长，请清空对话或缩短内容": "Context too long. Clear the chat or shorten your message.",
      "已停止生成，行程未修改": "Generation stopped. Trip unchanged.",
      "响应过大": "Response too large",
      "响应内容为空或格式不兼容": "Empty or incompatible response",
      "AI 未返回正文": "No AI response text",
      "已停止或请求超时，行程未修改": "Request stopped or timed out. Trip unchanged.",
      // 同步与备份
      "保存同步设置": "Save sync settings",
      "已保存同步设置": "Sync settings saved",
      "同步设置保存失败": "Could not save sync settings",
      "电脑上还没有行程": "No trips on the computer yet",
      "未能从电脑读取行程": "Could not read trips from the computer",
      "同步设置已变化，已停止推送": "Sync settings changed. Upload stopped.",
      "请填写局域网 IP 地址，例如 http://192.168.1.2:8787": "Enter a LAN IP address, e.g. http://192.168.1.2:8787",
      "离线 / 连不上服务器": "Offline / Server unreachable",
      "已连接 · 手动同步": "Connected · Manual sync",
      "还没配置电脑地址": "Set the computer address first",
      "推送失败：服务器连不上": "Upload failed. Server unreachable.",
      "HTTP 会明文传输访问密码和行程，仅在可信 Wi-Fi 下使用。": "HTTP sends the access password and trip in plain text. Use only on trusted Wi-Fi.",
      "高级操作": "Advanced actions",
      "云端备份（WebDAV）": "Cloud backup (WebDAV)",
      "坚果云 / 群晖等 · 全量快照": "Nutstore, Synology and more · Full snapshot",
      "服务器地址": "Server URL",
      "账号（邮箱）": "Account (email)",
      "立即备份": "Back up now",
      "从云端恢复": "Restore from cloud",
      "未备份过": "No previous backup",
      "先填服务器地址": "Enter the server URL first",
      "先填应用密码": "Enter the app password first",
      "已保存": "Saved",
      "目录可访问": "Folder accessible",
      "正在上传备份…": "Uploading backup…",
      "已备份到云端": "Backed up to the cloud",
      "正在下载备份…": "Downloading backup…",
      "云端备份已恢复": "Cloud backup restored",
      "云备份请使用 Android 或 iOS App": "Cloud backup requires the Android or iOS app",
      "备份格式或版本不支持": "Unsupported backup format or version",
      "备份含重复行程名": "Duplicate trip names in backup",
      "导入备份": "Import backup",
      "备份不能超过 15 MB": "Backups must not exceed 15 MB",
      "备份已导入": "Backup imported",
      "文件读取失败": "Could not read file",
      "没有通知权限——请在系统设置里允许「逐站」发通知": "Allow notifications for Zhuzhan in system settings",
      "备份文件为「逐站-全部备份.json」（含行程、账单、清单、日记、体检和照片索引，不含照片与 AI Key）。照片原文件需另存。恢复会替换同名行程，可撤销。坚果云请在「账号信息 → 安全选项」生成应用密码。密码明文保存在本机。": "The backup file 逐站-全部备份.json contains trips, expenses, lists, journals, pre-trip checks and photo references. Save photos separately. AI keys are excluded. Restoring replaces trips with the same name and can be undone. For Nutstore, create an app password under Account information → Security options. The password is stored in plain text on this device.",
      // 外观与设置
      "暖调": "Warm",
      "暖灰底 + 陶土橘 · 默认": "Warm gray with terracotta · Default",
      "3 款 · 点击即时切换": "3 styles · Tap to switch",
      "浅色 / 深色在「外观」里调；保留「暖调」与「极简」两套。": "Choose light or dark mode under Appearance. Styles available: Warm and Minimal.",
      "宋体": "Song",
      "楷体 · 霞鹜文楷": "Kai · LXGW WenKai",
      "自定义…": "Custom…",
      "地图底图": "Base map",
      "合规默认 OpenStreetMap": "Default: OpenStreetMap",
      "OpenStreetMap（默认 · 开源）": "OpenStreetMap (default · open source)",
      "天地图（需自填 key）": "Tianditu (your own key required)",
      "自定义瓦片 URL（自备服务商与 key）": "Custom tile URL (your own provider and key)",
      "天地图 key（tk）": "Tianditu key (tk)",
      "地图数据版权归相应服务商。离线不再下载瓦片：行程页 → 离线地图 → 生成「线路示意图」。": "Map data belongs to its providers. Offline tile downloads are disabled. Go to Trips → Offline map to create a route diagram.",
      "为合规不再下载地图瓦片。离线时用「线路示意图」：点位、编号与按天路线都在，可保存成图片随时看。": "Tile downloads are disabled for compliance. Save a route diagram with numbered stops and daily routes for offline use.",
      "安卓 Key 使用系统 Keystore 加密保存。请求直连你指定的 HTTPS 服务商。更换地址需重填 Key。": "Android encrypts the key using the system Keystore. Requests go directly to your HTTPS provider. Re-enter the key when changing endpoints.",
      "逐站不提供模型、Key 或中转。识别内容将发往你选的服务商，费用和隐私规则请查看其控制台。": "Zhuzhan provides no models, keys or relay service. Content goes to your selected provider. Check its console for pricing and privacy terms.",
      "豆包：模型栏填「模型 ID」（带日期后缀，如 doubao-seed-2-1-lite-260915）或接入点 ep-…，不是展示名。": "Doubao: Enter a dated model ID such as doubao-seed-2-1-lite-260915 or an ep-… endpoint ID instead of the display name.",
      "Kimi k3 等推理模型不支持 temperature，App 会自动省略。": "The app omits temperature for reasoning models such as Kimi k3 that do not support it.",
      "全新界面与 AI 对话": "New interface and AI chat",
      "新版界面与功能合并": "Updated interface and features",
      "行程与地图融合": "Combined trips and maps",
      "v7 界面改版": "v7 interface update",
      "AI 助手四个入口": "Four ways to open the AI assistant",
      "AI 解析与知识库问答": "AI parsing and library Q&A",
      "开源许可": "Open-source licenses",
      "升级与迁移": "Upgrades and migration",
      "测试版 → 正式版": "Beta → Release",
      "请复制邮箱地址": "Copy this email address",
      "© 2026 逐站 · 本地优先 · 数据归你": "© 2026 Zhuzhan · Local first · Your data belongs to you",
      "出了点问题（详情已记录在本机日志）": "Something went wrong. Details were logged on this device.",
      "数据加载暂停": "Data loading paused",
      "为保留原有记录，暂不继续写入。请导出备份后重新打开。": "Writes are paused to protect your records. Export a backup and reopen the app.",
      "导出原始业务备份": "Export raw data backup",
    },
    rules: [
      [/(\d+)\s*天行程/g, '$1 days'],
      [/整体完成\s*(\d+)%/g, 'Overall $1%'],
      [/完成\s*(\d+)\/(\d+)/g, 'Done $1/$2'],
      [/^(\d+) 天$/, '$1 days'],
      [/已缓存\s*(\d+)\s*张瓦片/g, 'Cached $1 tiles'],
      [/你在这里 · 最近：(.+?) 约 (\d+) 米/g, "You're here · nearest: $1 ~$2 m"],
      [/内置天气 · Open-Meteo · (\d{1,2}:\d{2}) 更新/g, 'Built-in weather · Open-Meteo · updated $1'],
      [/已用 (\d+)%/g, 'Used $1%'],
      [/距下一站 (\d+) 分钟/g, 'Next stop in $1 min'],
      [/^今天 · D(\d+) (.+)$/g, 'Today · D$1 $2'],
      [/到达 (\d{1,2}:\d{2}) 还有/g, 'Arrive $1 in'],
      [/^(\d+) 分钟后$/g, '$1 min later'],
      [/^(\d+) 小时 (\d+) 分后$/g, '$1 h $2 min later'],
      [/已缓存 (\d+) 张瓦片/g, 'Cached $1 tiles'],
      [/新增 (\d+) · 已有 (\d+)/g, 'new $1 · existing $2'],
      [/(\d{2})时/g, '$1h'],
      [/日落 (.+)/g, 'sunset $1'],
      [/(\d+) 站/g, '$1 stops'],
      [/(\d+) 笔/g, '$1 entries'],
      [/(\d+) 天/g, '$1 days'],
      [/(\d+) 晚/g, '$1 nights'],
      [/CNY\/人\/天/g, 'CNY/person/day'],
      [/\/\s*人/g, '/person'],
      [/共 (\d+) 份/g, '$1 docs'],
      [/^· 全程$/g, '· all'],
      [/电脑IP/g, 'PC IP'],
      [/正在识别第 (\d+)\/(\d+) 张图片…/g, 'Recognizing image $1/$2…'],
      [/正在提取 (.+)…/g, 'Extracting $1…'],
      [/开发版 v([\d.]+) · 本地数据 · 离线可用/g, 'v$1 · local data · offline'],
      [/约 (\d+) 米/g, '~$1 m'],
      [/(\d+) 人合计/g, '$1 pax total'],
      [/(\d+) 人/g, '$1 pax'],
      [/person\/天/g, 'person/day'],
      [/· 全程/g, '· all'],
      [/份资料可能在 DSH 的 kb 里，回去用 kb.cmd search 查。$/g, ' not found in the built-in library.'],
    ],
    // 独立的动态标签。锚定整行，避免把行程名里的单字当成界面词替换。
    formatted: [
      [/^相片（(\d+)）$/, 'Photos ($1)'],
      [/^AI 重排 D(\d+) 行程$/, 'Replan day $1 with AI'],
      [/^新方案（(\d+) 站）$/, 'New plan ($1 stops)'],
      [/^已写 (\d+) 天$/, '$1 journal days'],
      [/^(\d+) 项$/, '$1 items'],
      [/^已导出 (\d{4}-\d{2}) 账单 CSV$/, 'Statement exported as CSV for $1'],
      [/^图片识别 (\d+)%$/, 'Recognizing image $1%'],
      [/^AI 检查失败 · (.+)$/, 'AI review failed · $1'],
      [/^重排失败 · (.+)$/, 'Replanning failed · $1'],
      [/^导览失败 · (.+)$/, 'Guide failed · $1'],
      [/^照片保存失败 · (.+)$/, 'Could not save photo · $1'],
      [/^回忆册生成失败 · (.+)$/, 'Could not create album · $1'],
    ],
    version: {
      zh: v => '开发版 v' + v + ' · 本地数据 · 离线可用',
      en: v => 'v' + v + ' · local data · offline'
    }
  };
  const I18N_KEYS = Object.keys(I18N.labels).sort((a, b) => b.length - a.length);

  const Core = window.TravelCore;
  const cores = Number(navigator.hardwareConcurrency), memoryGB = Number(navigator.deviceMemory);
  const lowEnd = (cores > 0 && cores <= 4) || (memoryGB > 0 && memoryGB <= 2);
  document.documentElement.classList.toggle('low-end', lowEnd);
  const weatherInterval = (lowEnd ? 6 : 3) * 3600 * 1000;
  const MapKit = window.MapKit.init(window.L, { lowEnd, consented, tileGet, itineraryOrder, trip: () => TRIP });
  const localStorage = Core.storage(window.localStorage, () => {
    window.__storageFailure?.();
  });
  bootMark('storage_ready');
  function activateTrip(t) {
    TRIP=t; tripsData.current=t?t.name:'';
    state.done={};state.exp=[];state.notes={};state.dayIdx=t?t.days.findIndex(d=>d.date===todayStr()):-1;
    state.quick=false;state.addingDay=state.quickDay=Math.max(0,state.dayIdx);state.mapFocusMe=false;
    state.editingKey=null;state.expEdit=null;state.liveWx=null;state.adding=false;
    loadDone();recordLoad();
  }
  function uniqueName(name) {
    let n=name,i=2;while(tripsData.items.some(t=>t.name===n))n=name+' ('+(i++)+')';return n;
  }
  function saveDownload(data,name) {
    const text=typeof data==='string'?data:JSON.stringify(data,null,2);
    if(window.AndroidApp&&AndroidApp.saveBackup){AndroidApp.saveBackup(name,text);return;}
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download=name;
    document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  }
  function stateFor(name) {
    return {done:readDoneFor(name),exp:readExpFor(name),notes:readNotesFor(name),list:JSON.parse(localStorage.getItem('travel-app-list-'+name)||'[]')};
  }
  function writeState(name,x) {
    for(const [k,v] of Object.entries({done:x.done,exp:x.exp,note:x.notes,list:x.list}))if(v!=null)localStorage.setItem('travel-app-'+k+'-'+name,JSON.stringify(v));
  }
  function reconcileReferences(old,t) {
    if(!old)return;
    const slots=new Map(),map=new Map();t.days.forEach((d,i)=>d.stops.forEach((st,j)=>slots.set(st.id,i+'-'+j)));
    old.days.forEach((d,i)=>d.stops.forEach((st,j)=>map.set(i+'-'+j,slots.get(st.id))));
    const remap=k=>{const m=/^(?:(bk:|bkp:)(tk-|tp-|ht-))?(\d+-\d+)$/.exec(k);if(!m)return k;const v=map.get(m[3]);return v==null?null:(m[1]||'')+(m[2]||'')+v;};
    const x=stateFor(t.name),done={};
    for(const [k,v] of Object.entries(x.done)){const n=remap(k);if(n!=null)done[n]=v;}
    x.done=done;
    x.exp.forEach(e=>{
      if(e.placeRef){const n=remap(e.placeRef);if(n==null){delete e.placeRef;e.reviewNeeded=true;}else e.placeRef=n;}
      if(e.bkKey){const n=remap('bk:'+e.bkKey);if(n==null){delete e.bkKey;e.auto=false;e.edited=true;e.reviewNeeded=true;}else e.bkKey=n.slice(3);}
    });
    writeState(t.name,x);
    if(TRIP&&TRIP.name===t.name){state.done=x.done;state.exp=x.exp;state.notes=x.notes;}
  }


  const WEEK = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  const KB = window.KB_DATA || [];

  const state = {
    hist: [],
    tab: 'overview',
    dayIdx: -1,
    done: {},
    now: new Date(),
    editingKey: null,
    adding: false,
    renaming: null,
    confirmDel: null,
    expEdit: null,
    myLoc: null,
    tripSort: 'recent',
    quick: false,
    tbMode: 'text',
    quickText: '',
    liveWx: null,
  };

  const $ = (sel) => document.querySelector(sel);
  const views = {
    trips: $('#view-trips'),
    overview: $('#view-overview'),
    schedule: $('#view-schedule'),
    map: $('#view-map'),
    record: $('#view-record'),
    booking: $('#view-booking'),
    budget: $('#view-budget'),
    materials: $('#view-materials'),
    settings: $('#view-settings'),
    about: $('#view-about'),
    changelog: $('#view-changelog'),
    new: $('#view-new'),
  };

  // ── 行程存储：多行程列表 + 当前行程（旧单行程数据自动迁移） ──
  const TRIPS_KEY = 'travel-app-trips';

  function tripsLoad() {
    const raw=localStorage.getItem(TRIPS_KEY);
    if(raw){const o=JSON.parse(raw);if(!o||!Array.isArray(o.items))throw Error('行程存档损坏，请导出原始备份');return o;}
    const items=Core.clone(window.BUNDLED_TRIPS|| (window.TRIP_DATA?[window.TRIP_DATA]:[]));
    return {items,current:items[0]?.name||''};
  }

  let wiping = false;
  let tripsData = tripsLoad();
  let TRIP = null;
  (function initCurrent() {
    const cur = tripsData.items.find((t) => t && t.name === tripsData.current) || tripsData.items[0] || null;
    tripsData.current = cur ? cur.name : '';
    TRIP = cur;
    tripsSave();
  })();
  bootMark('trip_ready');

  function tripsSave() {
    const old=JSON.parse(localStorage.getItem(TRIPS_KEY)||'{"items":[]}');
    localStorage.batch(()=>{
      tripsData.items.forEach(t=>{
        t.id=t.id||Core.uid();t.days.forEach(d=>d.stops.forEach(st=>{st.id=st.id||Core.uid();}));
        const prev=old.items.find(x=>x.id===t.id);
        if(prev&&prev.name===t.name&&JSON.stringify(prev.days)!==JSON.stringify(t.days))reconcileReferences(prev,t);
      });
      localStorage.setItem(TRIPS_KEY,JSON.stringify(tripsData));
    });
    try{syncReminders();}catch(e){}
  }
  function upsertTrip(trip) {
    const i = tripsData.items.findIndex((x) => x.name === trip.name);
    if (i >= 0) tripsData.items[i] = trip; else tripsData.items.push(trip);
    tripsData.current = trip.name;
    activateTrip(trip);
    tripsSave();
  }
  function setCurrentTrip(name) {
    const t = tripsData.items.find((x) => x.name === name);
    if (!t) return;
    tripsData.current = name;
    activateTrip(t);
    tripsSave();
    state.dayIdx = todayDayIdx();
    try { const ti = TRIP.days.findIndex((d) => d.date === todayStr()); if (ti >= 0) state.dayIdx = ti; } catch (e) { /* 忽略 */ }
    state.editingKey = null;
    loadDone();
    refreshAll();
    switchTab('overview');
    try { state.liveWx = null; } catch (e) { /* 忽略 */ }
    try { updateLiveWeather(); } catch (e) { /* 忽略 */ }
    try { ensureTripGeo(TRIP); } catch (e) { /* 忽略 */ }
  }

  // ── 撤销栈（编辑行程改动都能撤回） ─────────────
  const undoStack = [];
  function pushUndo(label, snapshot = localStorage.snapshot(), extras = null) {
    const entry={snapshot,extras,label:label||''};
    undoStack.push(entry);
    queueMicrotask(()=>{entry.after=localStorage.snapshot();});
    if(undoStack.length>20)undoStack.shift();
    queueMicrotask(()=>{if(!window.__storageBlocked)v7Snack('已'+(label||'修改'),'撤销',undo);});
  }
  let v7SnackEl = null; let v7SnackTimer = null;
  function v7Snack(msg, actLabel, fn) {
    try { if (v7SnackEl && v7SnackEl.parentNode) v7SnackEl.parentNode.removeChild(v7SnackEl); if (v7SnackTimer) clearTimeout(v7SnackTimer); } catch (e) { /* 忽略 */ }
    const d = document.createElement('div'); d.className = 'v7-snack'; d.innerHTML = '<span>' + esc(msg) + '</span><button type="button">' + esc(actLabel || '撤销') + '</button>';
    document.body.appendChild(d); v7SnackEl = d; requestAnimationFrame(() => d.classList.add('on'));
    d.querySelector('button').addEventListener('click', () => { d.classList.remove('on'); try { if (fn) fn(); } catch (e) { /* 忽略 */ } setTimeout(() => { if (d.parentNode) d.parentNode.removeChild(d); }, 260); });
    v7SnackTimer = setTimeout(() => { d.classList.remove('on'); setTimeout(() => { if (d.parentNode) d.parentNode.removeChild(d); }, 260); }, 5000);
  }
  async function undo() {
    if (restoring) return;
    const u=undoStack[undoStack.length-1];if(!u)return;
    undoStack.pop();
    const current=localStorage.snapshot();
    if(u.after&&Object.keys({...current,...u.after}).some(k=>current[k]!==u.after[k]&&!k.endsWith('trips'))&&
       !confirm('撤销会同时恢复当时的账本、清单及笔记。继续？')){undoStack.push(u);return;}
    try {
      if (u.extras) {
        if (!confirm('同时撤销导入的日记、体检和照片索引？导入后对这些记录的修改也会撤销。')) {
          undoStack.push(u); return;
        }
        await restoreRecords(u.extras, () => localStorage.restore(u.snapshot));
      } else localStorage.restore(u.snapshot);
    } catch (e) { undoStack.push(u); alert('撤销失败：' + e.message); return; }
    Object.assign(tripsData,tripsLoad());
    if(u.chatRename)moveTodayChat(u.chatRename.to,u.chatRename.from);
    if(u.chat?.raw!=null){
      try{localStorage.setItem(chatKey(u.chat.name),u.chat.raw);}
      catch(e){v7Toast('行程已恢复，对话恢复失败');}
    }
    activateTrip(tripsData.items.find(t=>t.name===tripsData.current)||tripsData.items[0]||null);
    refreshAll();switchTab(state.tab);try{syncReminders();}catch(e){}
  }

  // ── 同步（PC 端 scripts\travel_sync_server.js） ──
  const sync = { url:'', token:'', status:'none', lastOk:false };
  function lanOrigin(value) {
    const raw=String(value||'').trim();
    // Require a literal IP and a bare origin before URL canonicalization.
    const match=/^https?:\/\/(\d{1,3}(?:\.\d{1,3}){3}|\[[a-f\d:]+\])(?::\d{1,5})?\/?$/i.exec(raw);
    if(!match)return '';
    try{
      const u=new URL(raw),host=u.hostname;
      if(u.port==='0')return '';
      if(host.startsWith('[')){
        if(host!=='[::1]'&&!/^\[fe[89ab][0-9a-f]:/i.test(host))return '';
      }else{
        if(host!==match[1])return '';
        const [a,b]=host.split('.').map(Number);
        if(!(a===127||a===10||(a===172&&b>=16&&b<=31)||(a===192&&b===168)))return '';
      }
      return u.origin;
    }catch(e){return '';}
  }
  function syncLoadUrl() {
    sync.token='';
    try{
      sync.url=lanOrigin(localStorage.getItem('travel-app-sync-url'));
      localStorage.removeItem('travel-app-sync-token');
    }catch(e){sync.url='';}
  }
  function syncSetUrl(value) {
    const url=lanOrigin(value);
    if(value.trim()&&!url){v7Toast('请填写局域网 IP 地址，例如 http://192.168.1.2:8787');return false;}
    try{localStorage.setItem('travel-app-sync-url',url);}
    catch(e){v7Toast('同步设置保存失败');return false;}
    sync.url=url;sync.lastOk=false;
    return true;
  }
  const lanPending=new Map();
  window.__lanResult=event=>{
    const finish=lanPending.get(event?.id);
    if(finish)finish(event.text);
  };
  function nativeLanFetch(base,path,opts,token){
    return new Promise(resolve=>{
      const id='lan_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2);
      const finish=text=>{
        if(!lanPending.delete(id))return;
        clearTimeout(timer);
        try{resolve(text?JSON.parse(text):null);}catch(e){resolve(null);}
      };
      const timer=setTimeout(()=>{
        finish(null);
        try{window.AndroidApp.lanCancel(id);}catch(e){/* Activity closed */ }
      },6500);
      lanPending.set(id,finish);
      try{window.AndroidApp.lanRequest(id,base,path,opts.method||'GET',token,opts.body||'');}
      catch(e){finish(null);}
    });
  }
  async function syncFetch(path,opts={}) {
    if (!consented()) return null;
    const base=lanOrigin(sync.url),token=sync.token;
    if(!base||!path.startsWith('/api/'))return null;
    let data=null;
    try{
      if(base.startsWith('http://')&&window.AndroidApp){
        if(!window.AndroidApp.lanRequest)return null;
        data=await nativeLanFetch(base,path,opts,token);
      }else{
        const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),6000);
        try{
          const headers={...opts.headers};
          if(token)headers['x-token']=token;
          const r=await fetch(base+path,{...opts,headers,signal:ctl.signal,redirect:'error',credentials:'omit',cache:'no-store'});
          if(r.ok)data=await r.json();
        }finally{clearTimeout(timer);}
      }
      if(base!==sync.url||token!==sync.token)return null;
      return data;
    }catch(e){return null;}
    finally{
      if(base===sync.url&&token===sync.token){sync.lastOk=data!=null;syncBadge();}
    }
  }
  function syncBadge() {
    sync.status = sync.url ? (sync.lastOk ? 'on' : 'off') : 'none';
    const chip = $('#sync-chip');
    if (chip) {
      chip.textContent = sync.status === 'on' ? '同步 · 已连接' : sync.status === 'off' ? '同步 · 离线' : '同步 · 未配置';
      chip.classList.toggle('warn', sync.status !== 'on');
    }
    const st = $('#sync-status');
    if (st) {
      st.textContent = sync.status === 'on' ? '已连接 · 手动同步'
        : sync.status === 'off' ? '离线 / 连不上服务器'
        : '未配置（电脑上运行 scripts\\travel_sync_server.js，然后填电脑 IP）';
    }
    const dot = $('#sync-dot');
    if (dot) { dot.className = 'sync-dot ' + sync.status; }
  }
  async function syncPush() {
    if (!sync.url || !TRIP) return;
    const name=TRIP.name;
    const payload = { state: { done: state.done, exp: readExpFor(name), notes: readNotesFor(name), savedAt: new Date().toISOString() } };
    const put = await syncFetch('/api/trips/' + encodeURIComponent(TRIP.name) + '/state', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (put&&put.ok!==false&&TRIP?.name===name) {
      try { localStorage.setItem('travel-app-state-at-' + name, String(Date.parse(payload.state.savedAt))); } catch (e) { /* 忽略 */ }
    }
    syncBadge();
  }
  async function syncPull() {
    if(!sync.url)return;
    if(!TRIP){await syncFetch('/api/trips');return;}
    const name=TRIP.name,before=JSON.stringify(stateFor(name));
    const remote=await syncFetch('/api/trips/'+encodeURIComponent(name)+'/state');
    if(!TRIP||TRIP.name!==name||JSON.stringify(stateFor(name))!==before)return;
    if(!remote?.state)return;
    const at=Date.parse(remote.updatedAt||remote.state.savedAt||'')||0,localAt=Number(localStorage.getItem('travel-app-state-at-'+name)||0);
    if(at<=localAt)return;
    const x=Core.validateState({...stateFor(name),...remote.state});
    if(!confirm('发现电脑端记录更新，是否替换「'+name+'」的打卡、流水和笔记？'))return;
    pushUndo('同步记录');localStorage.batch(()=>{writeState(name,x);localStorage.setItem('travel-app-state-at-'+name,String(at));});
    activateTrip(TRIP);refreshAll();sync.lastOk=true;syncBadge();
  }
  function cleanTripOf(trip) {
    const copy = JSON.parse(JSON.stringify(trip));
    copy.days.forEach((d) => d.stops.forEach((s) => { delete s._overnight; }));
    return copy;
  }
  function cleanTrip() { return cleanTripOf(TRIP); }
  function readDoneFor(name) {
    try { return JSON.parse(localStorage.getItem('travel-app-done-' + name) || '{}'); } catch (e) { return {}; }
  }
  function readExpFor(name) {
    try { return JSON.parse(localStorage.getItem('travel-app-exp-' + name) || '[]'); } catch (e) { return []; }
  }
  function readNotesFor(name) {
    try { return JSON.parse(localStorage.getItem('travel-app-note-' + name) || '{}'); } catch (e) { return {}; }
  }
  async function syncPushTrip() {
    const ok = await syncFetch('/api/trips/' + encodeURIComponent(TRIP.name), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cleanTrip()) });
    alert(ok ? '已推送「' + TRIP.name + '」到电脑' : '推送失败：服务器连不上');
  }
  async function syncPullTrip() {
    const base=sync.url,token=sync.token;
    const result=await syncFetch('/api/trips');
    if(base!==sync.url||token!==sync.token)return;
    const list=Array.isArray(result)?{trips:result}:result;
    if(Array.isArray(list?.trips)&&!list.trips.length){v7Toast('电脑上还没有行程');return;}
    if (!list || !Array.isArray(list.trips) || !list.trips.length) {
      // 兼容旧接口
      const old = await syncFetch('/api/trip');
      if (old && old.trip && Array.isArray(old.trip.days)) {
        if(!confirm('导入电脑端行程？同名时另存副本。'))return;old.trip=Core.validateTrip(old.trip);old.trip.name=uniqueName(old.trip.name);pushUndo('拉取行程');upsertTrip(old.trip);
        state.done = {};
        loadDone();
        refreshAll();
        switchTab('overview');
        alert('已拉取服务器行程：' + old.trip.name);
        return;
      }
      alert('拉取失败：服务器上没有行程（或连不上）');
      return;
    }
    const pulled=[];
    for (const item of list.trips) {
      if(base!==sync.url||token!==sync.token)break;
      if(!item||typeof item.name!=='string'||!item.name.trim())continue;
      const raw=await syncFetch('/api/trips/'+encodeURIComponent(item.name));
      const one=Array.isArray(raw?.days)?{trip:raw}:raw;
      if (one && one.trip && Array.isArray(one.trip.days)) {
        one.trip=Core.validateTrip(one.trip);one.trip.name=uniqueName(one.trip.name);pushUndo('拉取行程');upsertTrip(one.trip);
        pulled.push(one.trip.name);
      }
    }
    if(!pulled.length){v7Toast('未能从电脑读取行程');return;}
    loadDone();
    refreshAll();
    switchTab(state.tab === 'trips' ? 'trips' : 'overview');
    alert('已从电脑拉取 ' + pulled.length + ' 个行程：' + pulled.join('、'));
  }
  async function syncPushAll() {
    if (!sync.url) { alert('还没配置电脑地址'); return; }
    let ok=0,fail=0;
    const base=sync.url,token=sync.token;
    for(const t of tripsData.items.slice()){
      if(base!==sync.url||token!==sync.token){v7Toast('同步设置已变化，已停止推送');return;}
      const name=t.name,path='/api/trips/'+encodeURIComponent(name);
      const put=await syncFetch(path,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(cleanTripOf(t))});
      if(!put||put.ok===false||t.name!==name||!tripsData.items.includes(t)){fail++;continue;}
      const savedAt=new Date().toISOString();
      const saved=await syncFetch(path+'/state',{
        method:'PUT',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({state:{done:readDoneFor(name),exp:readExpFor(name),notes:readNotesFor(name),savedAt}})
      });
      if(!saved||saved.ok===false){fail++;continue;}
      ok++;
      if(t.name===name&&tripsData.items.includes(t))localStorage.setItem('travel-app-state-at-'+name,String(Date.parse(savedAt)));
    }
    alert('已推送 ' + ok + ' 个行程到电脑' + (fail ? '，' + fail + ' 个失败' : ''));
  }
  async function exportAllBackup() {
    try { saveDownload(await backupJson(),'逐站-全部备份.json'); }
    catch (e) { alert('备份失败：' + e.message); }
  }

  // 断网/恢复时刷新同步状态显示
  try {
    window.addEventListener('offline', () => { sync.lastOk = false; syncBadge(); refreshSyncViews(); });
    window.addEventListener('online', () => { syncBadge(); syncPull(); try { updateLiveWeather(); } catch (e) { /* 忽略 */ } });
  } catch (e) { /* 忽略 */ }
  function refreshSyncViews() { try { renderSettings && renderSettings(); renderOverview && renderOverview(); } catch (e) { /* 忽略 */ } }

  const storeKey = () => 'travel-app-done-' + (TRIP ? TRIP.name : 'none');
  function loadDone() {
    try {
      const raw = localStorage.getItem(storeKey());
      state.done = raw ? JSON.parse(raw) : {};
    } catch (e) { state.done = {}; }
  }
  function saveDone() {
    localStorage.setItem(storeKey(),JSON.stringify(state.done));
    try{syncReminders();}catch(e){}
  }

  function todayStr() {
    try {
      const qs = new URLSearchParams(location.search).get('pretend');
      if (qs && /^\d{4}-\d{2}-\d{2}$/.test(qs)) return qs;
    } catch (e) { /* 忽略 */ }
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function dayProgress(i) {
    const day = TRIP.days[i];
    const n = day.stops.length;
    let doneCount = 0;
    for (let s = 0; s < n; s += 1) if (state.done[i + '-' + s]) doneCount += 1;
    return { done: doneCount, total: n, pct: n ? Math.round((doneCount / n) * 100) : 0 };
  }

  function tripDone() {
    let all = 0, doneAll = 0;
    TRIP.days.forEach((d, i) => d.stops.forEach((_, s) => {
      all += 1;
      if (state.done[i + '-' + s]) doneAll += 1;
    }));
    return { done: doneAll, total: all, pct: all ? Math.round((doneAll / all) * 100) : 0 };
  }

  function fmtTime(t) { return t || '--:--'; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  // ── 时间换算引擎（痛点：改一处，后面全部自动顺延） ──
  function toMin(t) {
    const m = String(t || '00:00').split(':');
    return (parseInt(m[0], 10) || 0) * 60 + (parseInt(m[1], 10) || 0);
  }
  function toHHMM(min) {
    const x = ((min % 1440) + 1440) % 1440;
    return String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0');
  }
  // 从第 stopIdx 个 stop 起顺延：前面保持不动，后面全部按「到达+停留+换场」重排
  function reflowFrom(dayIdx,stopIdx) {
    const d=TRIP.days[dayIdx];if(!d.stops.length)return;
    let raw=toMin(d.stops[0].arrive_at)+(d.stops[0].dayOffset||0)*1440;
    d.stops.forEach((st,i)=>{
      if(i>=stopIdx){st.arrive_at=toHHMM(raw);st.dayOffset=Math.floor(raw/1440);st._overnight=st.dayOffset>0;}
      else raw=toMin(st.arrive_at)+(st.dayOffset||0)*1440;
      raw+=Number(st.duration_min)||0;const leg=Core.legAfter(d,i);raw+=leg?Number(leg.minutes)||0:0;
    });
  }

  // ── 导入 行程.json ───────────────────────────
  function importFilePicker() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = () => {
      if (input.files && input.files[0]) importTripFile(input.files[0]);
    };
    input.click();
  }

  function importTripFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const json = Core.validateTrip(JSON.parse(reader.result));
        json.name=uniqueName(json.name);json.id=Core.uid();pushUndo('导入行程');
        if (!json || !Array.isArray(json.days) || json.days.length === 0) {
          alert('这不是有效的行程 JSON：缺少 days 数组');
          return;
        }
        upsertTrip(json);
        state.dayIdx = todayDayIdx();
        state.done = {};
        loadDone();
        refreshAll();
        switchTab('overview');
      } catch (e) {
        alert('解析失败：' + e.message);
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  function exportCurrentTrip() { saveDownload(cleanTrip(), '行程-已改.json'); }
  function bindImport() {
    document.querySelectorAll('.import-btn:not(.export-btn)').forEach(el=>el.addEventListener('click',importFilePicker));
    document.querySelectorAll('.export-btn').forEach(el=>el.addEventListener('click',exportCurrentTrip));
  }

  function navAnchor(st) {
    const app = encodeURIComponent('逐站');
    let href;
    if (st.geo && !st.geoApprox) {
      // 跳高德「路线规划」页（起点默认我的位置，终点=该站点）：到高德里自己选驾车/公交/步行等
      const parts = String(st.geo).split(',');
      href = 'androidamap://route?sourceApplication=' + app +
        '&dlat=' + encodeURIComponent((parts[1] || '').trim()) +
        '&dlon=' + encodeURIComponent((parts[0] || '').trim()) +
        '&dname=' + encodeURIComponent(st.name) + '&dev=0&t=0';
    } else {
      href = 'androidamap://search?keyword=' + encodeURIComponent(st.name) + '&sourceApplication=' + app;
    }
    return '<a class="nav-btn" href="' + href + '" title="跳高德（有坐标导航，无坐标搜索）">' +
      '<svg viewBox="0 0 24 24" width="14" height="14"><path d="M4 4.5l16 7.5-16 7.5 4-7.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none"/><path d="M8 12h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></a>';
  }

  // ── 快速识别：一句话 → 时间/地点/活动 ──
  function parseDayText(text) {
    return Core.dayText(text);
  }
  function poiLine(st) {
    try {
      const p = st && st.poi;
      if (!p) return '';
      const bits = [];
      if (p.hours) bits.push('🕒 ' + esc(p.hours));
      if (p.phone) bits.push('☎ ' + esc(p.phone));
      return bits.join(' · ');
    } catch (e) { return ''; }
  }

  // 交通方式选项：基础（地铁/公交/打车/步行/自驾/骑行…）；机场路段额外给机场专属方式
  function transportModes() {
    const base = ['地铁', '公交', '打车', '步行', '自驾', '骑行', '轮渡', '高铁', '火车', '飞机', '其他'];
    return { base: base, airport: ['机场大巴', '机场快线', '机场地铁', '机场专线', '网约车', '打车', '自驾'] };
  }
  function legIsAirport(i, s) {
    const d = TRIP.days[i];
    const st = d.stops[s] || {};
    const leg = (Core.legAfter(d,s)) || {};
    const nxt = d.stops[s + 1] || {};
    const all = [st.name, nxt.name, leg.from, leg.to, leg.mode].filter(Boolean).join(' ');
    return /机场|航站楼|航班|飞机|Airport/i.test(all);
  }
  function editPanelHtml(i, s, index) {
    const d = TRIP.days[i];
    const st = d.stops[s];
    const leg = Core.legAfter(d,s);
    const tp = transportModes();
    const modes = tp.base.slice();
    if (legIsAirport(i, s)) tp.airport.forEach((m) => { if (modes.indexOf(m) < 0) modes.push(m); });
    if (leg && leg.mode && modes.indexOf(leg.mode) < 0) modes.unshift(leg.mode);
    return '<div class="edit-panel">' +
      '<label>到达 <input type="time" class="ep-time" data-day="' + i + '" data-stop="' + s + '" value="' + fmtTime(st.arrive_at) + '"></label>' +
      '<label>停留 <input type="number" class="ep-dur" data-day="' + i + '" data-stop="' + s + '" value="' + (st.duration_min || 0) + '" min="0" step="5"> 分</label>' +
      (leg ? '<label>换场 <input type="number" class="ep-leg" data-day="' + i + '" data-stop="' + s + '" value="' + (leg.minutes || 0) + '" min="0" step="5"> 分</label>' : '') +
      (leg ? '<label>方式 <button type="button" class="pk-field ep-mode" data-day="' + i + '" data-stop="' + s + '" data-val="' + esc(leg.mode || '') + '"><span class="ep-mode-t">' + esc(leg.mode || modes[0] || '') + '</span><i class="pk-arrow">▾</i></button></label>' : '') +
      '<label>购票/预约 <input type="number" class="ep-adv" data-day="' + i + '" data-stop="' + s + '" value="' + (st.advance_days != null ? st.advance_days : '') + '" min="0" max="60" step="1" placeholder="0"> 天前提醒</label>' +
      '<span class="ep-hint">改「到达」→ 本点定住、后面的点顺延；改「停留/换场」→ 后面的点顺延；「方式」可自由切换（机场路段有机场大巴/快线/专线等）</span>' +
      (poiLine(st) ? '<span class="ep-hint" style="flex-basis:100%; color: var(--ink-2)">' + poiLine(st) + '</span>' : '') +
      '<button class="bk-tick ep-del" data-day="' + i + '" data-stop="' + s + '">删除这一站</button>' +
      '<button type="button" class="bk-tick ep-guide" data-day="' + i + '" data-stop="' + s + '">导览</button>' +
      '<button type="button" class="bk-tick ep-photo" data-day="' + i + '" data-stop="' + s + '">相片（' + photoCount(index, i, s) + '）</button>' +
      '<div class="ep-guide-box"></div>' +
      '<div class="ep-photos" data-day="' + i + '" data-stop="' + s + '"></div>' +
    '</div>';
  }

  // ── 手动加一站（临时变数：按当前时间往当天时间轴插一站） ──
  function addStopFormHtml(dayIdx) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    return '<div class="edit-panel add-panel">' +
      '<label>名称 <input type="text" class="add-name" placeholder="临时加一站，如：咖啡歇脚 / 改去…"></label>' +
      '<label>时间 <input type="time" class="add-time" value="' + hh + '"></label>' +
      '<label>停留 <input type="number" class="add-dur" value="30" min="0" step="5"> 分</label>' +
      '<span class="ep-hint">保存后按时间插进 ' + TRIP.days[dayIdx].date + ' 的时间轴；与后面冲突时自动顺延</span>' +
      '<div class="sync-row" style="margin-top:8px">' +
        '<button class="bk-tick add-save" data-day="' + dayIdx + '">保存</button>' +
        '<button class="bk-tick add-cancel">取消</button>' +
      '</div>' +
    '</div>';
  }

  function saveNewStop(dayIdx, panel) {
    const nameEl = panel.querySelector('.add-name');
    const timeEl = panel.querySelector('.add-time');
    const durEl = panel.querySelector('.add-dur');
    const name = (nameEl && nameEl.value || '').trim();
    if (!name) { alert('请填名称'); return; }
    const time = (timeEl && timeEl.value) || '12:00';
    const dur=Number(durEl?.value??30);
    if(!Core.timeOK(time)||!Number.isInteger(dur)||dur<0||dur>1440){alert('请检查时间与停留分钟数（0–1440）');return;}
    pushUndo('加一站');
    const d = TRIP.days[dayIdx];
    if (!Array.isArray(d.legs)) d.legs = [];
    let p = d.stops.length;
    for (let s = 0; s < d.stops.length; s += 1) {
      if (toMin(time) < toMin(d.stops[s].arrive_at)) { p = s; break; }
    }
    d.stops.splice(p, 0, {
      id:Core.uid(), name: name, arrive_at: time, duration_min: dur,
      ticket: { required: false, note: '临时添加' }, _temp: true,
    });
    d.legs.splice(p, 0, {
      from: name, to: (d.stops[p + 1] || {}).name || '',
      mode: '步行 / 待定', minutes: 0, note: '临时添加',
    });
    // 冲突顺延：新点之后若排不开，逐个后移（各自停留/换场不变）
    let t = toMin(time) + dur + ((d.legs[p] && d.legs[p].minutes) || 0);
    for (let s = p + 1; s < d.stops.length; s += 1) {
      const cur = d.stops[s];
      if (toMin(cur.arrive_at) >= t) break;
      cur.arrive_at = toHHMM(t);
      cur.dayOffset=Math.floor(t/1440);cur._overnight = t >= 1440;
      t = t + (cur.duration_min || 0) + ((d.legs[s] && d.legs[s].minutes) || 0);
    }
    state.adding = false;
    state.editingKey = null;
    tripsSave();
    refreshAll();
    switchTab('schedule');
  }

  function bindAddStop(root) {
    root.querySelectorAll('.add-save').forEach((el) => {
      el.addEventListener('click', () => {
        const panel = el.closest('.edit-panel');
        if (panel) saveNewStop(Number(el.dataset.day), panel);
      });
    });
    root.querySelectorAll('.add-cancel').forEach((el) => {
      el.addEventListener('click', () => {
        state.adding = false;
        if (state.tab === 'record') renderRecord(); else renderSchedule();
      });
    });
  }

  // ── 天气条 + 行前检查清单 ──────────────────────
  function weatherStripHtml() {
    const w = TRIP.weather;
    if (w && Array.isArray(w.days) && w.days.length) {
      const days = TRIP.days.map((d) => {
        const md = d.date.slice(5).replace('-', '/');
        const hit = w.days.find((x) => String(x.date).replace('-', '/') === md);
        if (!hit) return '';
        return '<span class="wx-day"><b>' + md + '</b> ' + esc(hit.desc || '') +
          (hit.min != null ? ' ' + hit.min + '~' + hit.max + '℃' : '') + '</span>';
      }).filter(Boolean).join('');
      return '<div class="wx-strip"><span class="wx-src">' + esc(w.city || '') + ' · ' + esc(w.source || '中央气象台') +
        '（' + esc(w.published || '') + '）</span>' +
        (days || '<span class="wx-day">行程日期超出 7 天预报范围——出发前 1–3 天再核</span>') + '</div>';
    }
    return ''; // 无静态天气时不再显示提醒条：实时天气块已覆盖，避免重复与内部术语
  }

  // ── 内置天气（Open-Meteo，无需 key；有网自动取，缓存 3 小时） ──
  const WX_CODES = { 0: ['晴', '☀️'], 1: ['基本晴', '🌤'], 2: ['多云', '⛅'], 3: ['阴', '☁️'], 45: ['雾', '🌫'], 48: ['雾凇', '🌫'], 51: ['毛毛雨', '🌦'], 53: ['毛毛雨', '🌦'], 55: ['毛毛雨', '🌦'], 56: ['冻雨', '🌧'], 57: ['冻雨', '🌧'], 61: ['小雨', '🌦'], 63: ['中雨', '🌧'], 65: ['大雨', '🌧'], 66: ['冻雨', '🌧'], 67: ['冻雨', '🌧'], 71: ['小雪', '🌨'], 73: ['中雪', '🌨'], 75: ['大雪', '❄️'], 77: ['雪粒', '🌨'], 80: ['阵雨', '🌦'], 81: ['阵雨', '🌧'], 82: ['强阵雨', '⛈'], 85: ['阵雪', '🌨'], 86: ['阵雪', '🌨'], 95: ['雷雨', '⛈'], 96: ['雷雨冰雹', '⛈'], 99: ['雷雨冰雹', '⛈'] };
  // ── 行程自动定位（新行程没有坐标 → 自动补 geo，供天气 / 地图使用） ──
  const GEO_TRIED = {};
  function tripCityName(trip) {
    let n = String((trip && trip.name) || '');
    n = n.replace(/[（(].*$/, '').trim();
    const first = (n.split(/[+＋·•,，、\/|｜\s\-—–~～]+/).filter(Boolean)[0] || n);
    return first.replace(/[0-9０-９]+.*$/, '').replace(/(自由行|跟团游|跟团|旅游|行程|日游|天|晚|日)/g, '').trim();
  }
  async function geoGetJson(url, ms) {
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), ms || 6000);
      try {
        const r = await fetch(url, { signal: ctl.signal });
        if (!r.ok) return null;
        return await r.json();
      } finally { clearTimeout(t); }
    } catch (e) { return null; }
  }
  async function geocodeCityName(name) {
    if (!name) return null;
    const j = await geoGetJson('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(name) + '&count=1&language=zh&format=json', 6000);
    const r = j && j.results && j.results[0];
    if (r && isFinite(Number(r.latitude)) && isFinite(Number(r.longitude))) return { lat: Number(r.latitude), lng: Number(r.longitude) };
    return null;
  }
  async function geocodeStopName(q) {
    if (!q) return null;
    const j = await geoGetJson('https://photon.komoot.io/api/?q=' + encodeURIComponent(q) + '&limit=1', 1500);
    const f = j && j.features && j.features[0];
    const co = f && f.geometry && f.geometry.coordinates;
    if (co && co.length === 2 && isFinite(Number(co[1])) && isFinite(Number(co[0]))) return { lat: Number(co[1]), lng: Number(co[0]) };
    return null;
  }
  function cleanStopQuery(name, city) {
    let n = String(name || '').replace(/[（(].*?[)）]/g, '').trim();
    n = n.replace(/^\d{1,2}[:：]\d{2}\s*/, '');
    n = n.replace(/^(到|去|回|返回|前往|抵达|入住|退房|取行李|拿行李|出发|返程)/, '');
    n = n.replace(/(酒店入住|办理入住|入住酒店|入住|退房|取行李|拿行李|午饭|午餐|晚饭|晚餐|早餐|早点|吃饭|用餐|休息|集合|自由活动|自由安排|逛街|返程|外观|校门|大门)$/, '').trim();
    if (n.length < 2 || /^(自由安排|休息|午餐|晚餐|早餐|午饭|晚饭|酒店|民宿|酒店入住|晚餐|午餐)$/.test(n)) return '';
    if (city && n.indexOf(city) < 0) return n + ' ' + city;
    return n;
  }
  async function autoLocateTrip(trip) {
    if (!trip || !Array.isArray(trip.days)) return false;
    const sig = trip.name + '|' + (trip.generatedAt || '');
    if (GEO_TRIED[sig] && Date.now() - GEO_TRIED[sig] < 30000) return false;   // v6.60：30 秒内不重复触发；超时可重试
    GEO_TRIED[sig] = Date.now();
    state.geoBusy = true;
    let changed = false;
    try {
      const city = tripCityName(trip);
      try { console.log('GEO start sig=' + sig + ' city=' + city); } catch (e) { /* 忽略 */ }
      let cityG = null;
      if (city) {
        const w = await geocodeCityName(city);
        try { console.log('GEO city ' + city + ' -> ' + JSON.stringify(w)); } catch (e) { /* 忽略 */ }
        if (w) {
          const g = wgs2gcj(w.lat, w.lng);
          cityG = { lat: Number(g[0]), lng: Number(g[1]) };
          if (!trip.geoCity) { trip.geoCity = cityG; trip.geoCityName = city; changed = true; }
          // 城市已定位：先拉天气（不阻塞在逐站地理编码上）
          if (TRIP === trip) {
            try { state.liveWx = null; updateLiveWeather(); } catch (e) { /* 忽略 */ }
          }
        }
      }
      // v7.1.1：并发 4 路地理编码，避免逐个串行等超时导致“卡很久”
      let idx = 0;
      const todo = [];
      for (const d of trip.days) for (const st of (d.stops || [])) if (st && !st.geo) todo.push(st);
      const processOne = async (st) => {
        let w = null;
        const q = cleanStopQuery(st.name, city);
        if (q) {
          w = await geocodeStopName(q);
          if (!w) {
            const q2 = cleanStopQuery(st.name, '');
            if (q2 && q2 !== q) w = await geocodeStopName(q2);
          }
        }
        try { console.log('GEO stop ' + q + ' -> ' + JSON.stringify(w)); } catch (e) { /* 忽略 */ }
        const myIdx = idx; idx += 1;
        if (w) {
          const g = wgs2gcj(w.lat, w.lng);
          st.geo = Number(g[1]).toFixed(5) + ',' + Number(g[0]).toFixed(5);
          delete st.geoApprox;
          changed = true;
        } else if (cityG) {
          const ang = (myIdx * 2.399963) % (Math.PI * 2);
          const rr = 0.012 + (myIdx % 5) * 0.006;
          st.geo = (cityG.lng + Math.cos(ang) * rr).toFixed(5) + ',' + (cityG.lat + Math.sin(ang) * rr).toFixed(5);
          st.geoApprox = true;
          changed = true;
        }
      };
      while (todo.length) {
        const batch = todo.splice(0, 4);
        await Promise.all(batch.map(processOne));
        if (changed) { try { tripsSave(); } catch (e) { /* 忽略 */ } }   // 每批落盘，防中断丢进度
      }
    } catch (e) { /* 忽略 */ }
    state.geoBusy = false;
    try { console.log('GEO done changed=' + changed + ' geoCity=' + JSON.stringify(trip.geoCity || null)); } catch (e) { /* 忽略 */ }
    if (changed) { try { tripsSave(); } catch (e) { /* 忽略 */ } }
    // v7.1.1：定位跑完立刻刷新当前页（不管谁触发的），避免地图/时间轴卡在“还没有坐标”的旧状态
    try { if (TRIP === trip) { if (state.tab === 'schedule') renderSchedule(); if (state.tab === 'overview') renderOverview(); } } catch (e) { /* 忽略 */ }
    return changed;
  }
  function ensureTripGeo(trip) {
    if (!consented()) return;
    if (!trip || !Array.isArray(trip.days)) return;
    const hasGeo = trip.days.some((d) => (d.stops || []).some((s) => s && s.geo));
    const missing = trip.days.some((d) => (d.stops || []).some((s) => s && !s.geo));
    try { console.log('GEO check trip=' + trip.name + ' hasGeo=' + hasGeo + ' missing=' + missing + ' geoCity=' + JSON.stringify(trip.geoCity || null)); } catch (e) { /* 忽略 */ }
    if (!missing) return;   // v6.60：只有“全部站点都有坐标”才算完成；以前只要 geoCity 有值就 return，导致中途断了以后永远补不齐
    const sig = trip.name + '|' + (trip.generatedAt || '');
    if (GEO_TRIED[sig] && Date.now() - GEO_TRIED[sig] < 30000) return;
    autoLocateTrip(trip).then((changed) => {
      if (TRIP !== trip) return;
      try { localStorage.removeItem('travel-app-wx-v3-' + trip.name); } catch (e) { /* 忽略 */ }
      try { state.liveWx = null; updateLiveWeather(); } catch (e) { /* 忽略 */ }
      try { if (state.tab === 'overview') renderOverview(); if (state.tab === 'schedule') renderSchedule(); } catch (e) { /* 忽略 */ }
    }).catch(() => { state.geoBusy = false; });
  }

  function wxDayCenter(d) {
    const pts = (d.stops || []).filter((s) => s.geo).map((s) => {
      const p = String(s.geo).split(',');
      return { lat: Number(p[1]), lng: Number(p[0]) };
    }).filter((p) => isFinite(p.lat) && isFinite(p.lng));
    if (!pts.length) {
      if (TRIP && TRIP.geoCity) return { lat: TRIP.geoCity.lat, lng: TRIP.geoCity.lng };
      return null;
    }
    return { lat: +(pts.reduce((a, p) => a + p.lat, 0) / pts.length).toFixed(2), lng: +(pts.reduce((a, p) => a + p.lng, 0) / pts.length).toFixed(2) };
  }
  function gcj2wgs(lat, lng) {
    const g = wgs2gcj(lat, lng);
    return [lat - (g[0] - lat), lng - (g[1] - lng)];
  }
  async function wxReverseGeo(lat, lng) {
    const w = gcj2wgs(lat, lng);
    const url = 'https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + w[0].toFixed(5) + '&longitude=' + w[1].toFixed(5) + '&localityLanguage=zh';
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 5000);
    try {
      const r = await fetch(url, { signal: ctl.signal });
      if (!r.ok) return '';
      const j = await r.json();
      const city = j.city || '';
      const loc = j.locality || '';
      const prov = j.principalSubdivision || '';
      const simp = { '區': '区', '島': '岛', '灣': '湾', '縣': '县', '鎮': '镇', '鄉': '乡', '裡': '里', '巿': '市', '園': '园', '東': '东', '門': '门', '廈': '厦', '蘇': '苏', '廣': '广', '慶': '庆', '長': '长', '鄭': '郑', '漢': '汉', '濟': '济', '馬': '马', '龍': '龙', '鳳': '凤', '橋': '桥', '場': '场', '館': '馆', '觀': '观', '親': '亲', '廣': '广' };
      const cn2 = (x) => String(x).replace(/[區島灣縣鎮鄉裡巿園東門廈蘇廣慶長鄭漢濟馬龍鳳橋場館觀親]/g, (m) => simp[m] || m);
      if (city && loc && loc !== city) return cn2(city) + ' · ' + cn2(loc);
      if (city) return cn2(city);
      if (prov) return cn2(prov) + (loc ? ' · ' + cn2(loc) : '');
      return '';
    } catch (e) { return ''; } finally { clearTimeout(t); }
  }
  async function wxFetchHourly(lat, lng) {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lng +
      '&hourly=temperature_2m,weather_code,precipitation_probability&timezone=Asia%2FShanghai&past_days=1&forecast_days=2';
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 6000);
    try {
      const r = await fetch(url, { signal: ctl.signal });
      if (!r.ok) return null;
      return await r.json();
    } catch (e) { return null; } finally { clearTimeout(t); }
  }
  async function wxFetchOpenMeteo(lat, lng, forecastDays) {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lng +
      '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FShanghai&past_days=1&forecast_days=' + forecastDays;
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 6000);
    try {
      const r = await fetch(url, { signal: ctl.signal });
      if (!r.ok) return null;
      return await r.json();
    } catch (e) { return null; } finally { clearTimeout(t); }
  }
  async function updateLiveWeather() {
    if (!consented()) return;
    if (!TRIP) return;
    const requestedTrip=TRIP;
    const key = 'travel-app-wx-v3-' + TRIP.name;
    const readCache = () => { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; } };
    if (navigator.onLine === false) { state.liveWx = readCache() || null; renderLiveWeather(); return; }
    const today = todayStr();
    const lastDate = TRIP.days.length ? TRIP.days[TRIP.days.length - 1].date : today;
    if (lastDate < today) { state.liveWx = { err: '这次行程已结束' }; renderLiveWeather(); return; }
    let span = 0;
    TRIP.days.forEach((d) => {
      const dd = new Date(d.date + 'T00:00:00');
      if (!isNaN(dd.getTime())) {
        const ds = Math.ceil((dd.getTime() - new Date(today + 'T00:00:00').getTime()) / 86400000);
        if (ds > span) span = ds;
      }
    });
    span = Math.max(span, 0);
    if (span > 15) { state.liveWx = { err: '这次行程距今天还有 ' + (span + 1) + ' 天' }; renderLiveWeather(); return; }
    const cache = readCache();
    if (cache && cache.at && !cache.noGeo && (Date.now() - cache.at) < weatherInterval) { state.liveWx = cache; renderLiveWeather(); return; }
    const forecastDays = Math.max(7, span + 1);
    const want = {};
    TRIP.days.forEach((d) => {
      const ctr = wxDayCenter(d);
      const k = ctr ? ctr.lat + ',' + ctr.lng : 'none';
      (want[k] = want[k] || []).push(d.date);
    });
    const days = {};
    for (const k of Object.keys(want)) {
      if (k === 'none') continue;
      const parts = k.split(',');
      const j = await wxFetchOpenMeteo(parts[0], parts[1], forecastDays);
      if (j && j.daily && Array.isArray(j.daily.time)) {
        j.daily.time.forEach((dt, i) => {
          if (days[dt]) return;
          days[dt] = {
            date: dt,
            code: j.daily.weather_code[i],
            tmax: Math.round(j.daily.temperature_2m_max[i]),
            tmin: Math.round(j.daily.temperature_2m_min[i]),
            rain: (j.daily.precipitation_probability_max && j.daily.precipitation_probability_max[i] != null) ? Math.round(j.daily.precipitation_probability_max[i]) : null,
          };
        });
      }
    }
    const list = Object.keys(days).sort().map((k) => days[k]);
    const noGeo = !Object.keys(want).some((k) => k !== 'none');
    const locByKey = {};
    for (const k of Object.keys(want)) {
      if (k === 'none') continue;
      const parts = k.split(',');
      locByKey[k] = await wxReverseGeo(Number(parts[0]), Number(parts[1]));
    }
    let hourly = null;
    try {
      // 逐时曲线：优先今天的行程日坐标；今天不在行程里就取行程第一个有坐标的站点
      let ctr = null;
      const ti = todayDayIdx();
      if (ti >= 0) ctr = wxDayCenter(TRIP.days[ti]);
      if (!ctr) { for (const dd of TRIP.days) { const c0 = wxDayCenter(dd); if (c0) { ctr = c0; break; } } }
      if (true) {
        if (ctr) {
          const hj = await wxFetchHourly(ctr.lat, ctr.lng);
          if (hj && hj.hourly && Array.isArray(hj.hourly.time)) {
            const l2 = [];
            hj.hourly.time.forEach((ts, i) => {
              if (String(ts).slice(0, 10) !== today) return;
              l2.push({
                t: String(ts).slice(11, 16),
                temp: Math.round(hj.hourly.temperature_2m[i]),
                code: hj.hourly.weather_code[i],
                rain: (hj.hourly.precipitation_probability && hj.hourly.precipitation_probability[i] != null) ? Math.round(hj.hourly.precipitation_probability[i]) : null,
              });
            });
            if (l2.length) hourly = { date: today, list: l2 };
          }
        }
      }
    } catch (e) { /* 忽略 */ }
    if(TRIP!==requestedTrip)return;
    state.liveWx = { at: Date.now(), days: list, noGeo: noGeo, locByKey: locByKey, hourly: hourly };
    try { localStorage.setItem(key, JSON.stringify(state.liveWx)); } catch (e) { /* 忽略 */ }
    try { console.log('LIVEWX days=' + list.length + ' noGeo=' + noGeo + ' hourly=' + (hourly ? hourly.list.length : 0) + ' locs=' + JSON.stringify(locByKey)); } catch (e) { /* 忽略 */ }
    renderLiveWeather();
    // v9.0.0 · DSH 修正：启动时把旧 localStorage 四类增长型数据迁入 kv（8.4.0 及更早升级不丢；幂等，kv 已有则跳过）
  try {
    (async () => {
      const prefixes = ['travel-app-guide-cache', 'travel-app-health-', 'travel-app-journal-', 'travel-app-photo-idx-'];
      const keys = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && prefixes.some((pp) => k.indexOf(pp) === 0)) keys.push(k);
      }
      for (const k of keys) {
        try {
          const has = await Store.kvGet(k);
          if (has && typeof has === 'object') continue;
          const v = JSON.parse(localStorage.getItem(k));
          if (v && typeof v === 'object' && !Array.isArray(v)) await Store.kvSet(k, v);
        } catch (e) { /* 忽略 */ }
      }
    })();
  } catch (e) { /* 忽略 */ }
  try { syncReminders(); } catch (e) { /* 忽略 */ }
  }
  // 天气图标（内联 SVG，颜色固定正确：太阳金、月亮紫蓝、云灰蓝、雨蓝、雪浅蓝、雾灰、雷紫+黄电）
  function wxIconSvg(code, hour) {
    const night = (typeof hour === 'number') && (hour < 6 || hour >= 19);
    let body = '';
    if (code === 0 || code === 1) {
      if (night) body = '<path d="M16.2 15.6A7 7 0 0 1 8.4 7.8a7.3 7.3 0 1 0 7.8 7.8z" fill="#6D7CF5"/>';
      else body = '<circle cx="12" cy="12" r="4.8" fill="#F5A623"/><g stroke="#F5A623" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.6v2.4M12 19v2.4M2.6 12H5M19 12h2.4M5.4 5.4l1.7 1.7M16.9 16.9l1.7 1.7M18.6 5.4l-1.7 1.7M7.1 16.9l-1.7 1.7"/></g>';
    } else if (code === 2) {
      body = (night ? '<path d="M14.5 9.5A4.5 4.5 0 0 1 9 4.2a5 5 0 1 0 5.5 5.3z" fill="#6D7CF5"/>' : '<circle cx="9" cy="9" r="3.4" fill="#F5A623"/>') +
        '<path d="M8 19h9a4 4 0 0 0 .4-7.97A5.2 5.2 0 0 0 7.3 10.6 3.6 3.6 0 0 0 8 19z" fill="#B0BEC5"/>';
    } else if (code === 3) {
      body = '<path d="M8 18.5h9a4.2 4.2 0 0 0 .4-8.4A5.5 5.5 0 0 0 7.2 9.6 3.8 3.8 0 0 0 8 18.5z" fill="#90A4AE"/>';
    } else if (code === 45 || code === 48) {
      body = '<path d="M8 16.5h9a3.8 3.8 0 0 0 .4-7.6A5 5 0 0 0 7.3 8.2 3.5 3.5 0 0 0 8 16.5z" fill="#B0BEC5"/><g stroke="#78909C" stroke-width="1.8" stroke-linecap="round"><path d="M4 19.5h16M6.5 22h11"/></g>';
    } else if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
      body = '<path d="M8 15h9a4 4 0 0 0 .4-7.9A5.3 5.3 0 0 0 7.3 6.7 3.6 3.6 0 0 0 8 15z" fill="#90A4AE"/><g fill="#38BDF8"><circle cx="8.5" cy="19" r="1.25"/><circle cx="12" cy="21" r="1.25"/><circle cx="15.5" cy="19" r="1.25"/></g>';
    } else if (code >= 95) {
      body = '<path d="M8 14.5h9a4 4 0 0 0 .4-7.9A5.3 5.3 0 0 0 7.3 6.2 3.6 3.6 0 0 0 8 14.5z" fill="#64748B"/><path d="M13.2 15l-3.4 4.6h2.6L11.6 23l4.2-5.6h-2.8z" fill="#FACC15"/>';
    } else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
      const drops = (code === 51 || code === 53 || code === 80) ? '<g stroke="#3B82F6" stroke-width="1.8" stroke-linecap="round"><path d="M10.5 17.5l-1 3M15 17.5l-1 3"/></g>'
        : '<g stroke="#2563EB" stroke-width="1.8" stroke-linecap="round"><path d="M8 17.5l-1.2 3.6M12.5 17.5l-1.2 3.6M17 17.5l-1.2 3.6"/></g>';
      body = '<path d="M8 15.5h9a4 4 0 0 0 .4-7.9A5.3 5.3 0 0 0 7.3 7.2 3.6 3.6 0 0 0 8 15.5z" fill="#90A4AE"/>' + drops;
    } else {
      body = '<path d="M8 18.5h9a4.2 4.2 0 0 0 .4-8.4A5.5 5.5 0 0 0 7.2 9.6 3.8 3.8 0 0 0 8 18.5z" fill="#90A4AE"/>';
    }
    return '<svg class="wx-ic" viewBox="0 0 24 24" aria-hidden="true">' + body + '</svg>';
  }
  function renderLiveWeather() {
    try { renderTopShortcut(); } catch (e) { /* 忽略 */ }
    const el = $('#wx-live');
    if (!el) return;
    const w = state.liveWx;
    if (!w) { el.innerHTML = '<div class="wx-strip wx-live"><span class="wx-day">天气加载中…</span></div>'; return; }
    if (w.err) { el.innerHTML = '<div class="wx-strip wx-live"><span class="wx-day">' + esc(w.err) + '——天气最多预报 16 天，出发前 1–3 天再打开看</span></div>'; return; }
    if (w.noGeo) { el.innerHTML = '<div class="wx-strip wx-live"><span class="wx-day">' + (state.geoBusy ? '正在自动定位行程地点，马上加载天气…' : '这份行程还没有坐标——补上坐标后自动取天气') + '</span></div>'; return; }
    const locs = {};
    TRIP.days.forEach((d) => {
      const ct = wxDayCenter(d);
      if (!ct) return;
      const k = ct.lat + ',' + ct.lng;
      if (w.locByKey && w.locByKey[k]) locs[k] = w.locByKey[k];
    });
    const uniq = Object.keys(locs).map((k) => locs[k]).filter((v, i, a) => a.indexOf(v) === i);
    const oneLoc = uniq.length === 1 ? uniq[0] : '';
    const today = todayStr();
    const dateAdd = (base, n) => {
      try { const dt = new Date(base + 'T00:00:00'); dt.setDate(dt.getDate() + n); return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0'); } catch (e) { return base; }
    };
    const hit = [[dateAdd(today, -1), '昨天'], [today, '今天'], [dateAdd(today, 1), '明天']].map((pair) => {
      const dt = pair[0], lbl = pair[1];
      const h = (w.days || []).find((x) => x.date === dt);
      const isToday = lbl === '今天';
      if (!h) return '<span class="wx-day' + (isToday ? ' wx-today' : '') + '"><b>' + lbl + ' ' + dt.slice(5).replace('-', '/') + '</b> <span class="wx-desc">暂无预报</span></span>';
      const wm = WX_CODES[h.code] || ['未知', '❓'];
      return '<span class="wx-day' + (isToday ? ' wx-today' : '') + '"><b>' + lbl + ' ' + dt.slice(5).replace('-', '/') + '</b> <span class="wx-desc">' + wxIconSvg(h.code) + esc(wm[0]) + '</span> <span class="wx-temp">' + h.tmin + '~' + h.tmax + '℃</span>' + (h.rain != null ? '<span class="wx-rain">💧' + h.rain + '%</span>' : '') + '</span>';
    }).join('');
    let hours = '';
    try {
      const hAll = (w.hourly && w.hourly.date === today && w.hourly.list) ? w.hourly.list : (w.hourly && w.hourly.list ? w.hourly.list : []);
      const list = hAll.slice(0, 24);
      if (list.length) {
        // 逐时温度曲线（SVG）：全天 0–24 时，平滑曲线 + 面积渐变 + 数据点 + 每 3 小时标注 + 现在时刻竖线
        const W = 340, H = 116, L = 20, R = 20, TOP = 42, BASE = 82;
        const n = list.length;
        const temps = list.map((h) => Number(h.temp));
        const mn = Math.min.apply(null, temps), mx = Math.max.apply(null, temps);
        const span = (mx - mn) || 1;
        const pts = list.map((h, i) => {
          const x = n === 1 ? W / 2 : L + i * ((W - L - R) / (n - 1));
          const y = BASE - ((Number(h.temp) - mn) / span) * (BASE - TOP);
          return { x: x, y: y, h: h, i: i };
        });
        let d = 'M' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
        for (let i = 0; i < n - 1; i += 1) {
          const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || pts[i + 1];
          const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
          const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
          d += ' C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ', ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ', ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
        }
        const area = d + ' L' + pts[pts.length - 1].x.toFixed(1) + ' ' + (H - 22) + ' L' + pts[0].x.toFixed(1) + ' ' + (H - 22) + ' Z';
        let svg = '<svg class="wx-chart" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet" aria-label="逐时温度曲线">' +
          '<defs><linearGradient id="wxAreaGrad" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#E4572E" stop-opacity="0.22"/><stop offset="100%" stop-color="#E4572E" stop-opacity="0"/>' +
          '</linearGradient></defs>';
        // 现在时刻竖线（虚线）
        try {
          const nowH = new Date().getHours();
          const nowHr = String(nowH).padStart(2, '0');
          const ni = list.findIndex((h) => String(h.t).slice(0, 2) === nowHr);
          if (ni >= 0) {
            const nx = pts[ni].x;
            svg += '<line class="wx-now-line" x1="' + nx.toFixed(1) + '" y1="' + (TOP - 4) + '" x2="' + nx.toFixed(1) + '" y2="' + (BASE + 6) + '"/>' +
              '<text class="wx-now-tag" x="' + nx.toFixed(1) + '" y="' + (TOP - 8) + '" text-anchor="middle">现在</text>';
          }
        } catch (e3) { /* 忽略 */ }
        svg += '<path class="wx-area" d="' + area + '" fill="url(#wxAreaGrad)"/>' +
          '<path class="wx-line" d="' + d + '"/>';
        pts.forEach((pt) => {
          svg += '<circle class="wx-dot" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="2.6"/>';
        });
        // 标注：每 3 小时一个（0/3/6/9/12/15/18/21 时）
        pts.forEach((pt) => {
          if (pt.i % 3 !== 0) return;
          const wm = WX_CODES[pt.h.code] || ['', ''];
          const tt = pt.h.t.slice(0, 2);
          const hh = parseInt(tt, 10);
          svg += '<text class="wx-pt-temp" x="' + pt.x.toFixed(1) + '" y="' + (pt.y - 8).toFixed(1) + '" text-anchor="middle">' + pt.h.temp + '°</text>' +
            '<text class="wx-pt-time" x="' + pt.x.toFixed(1) + '" y="' + (H - 4) + '" text-anchor="middle">' + tt + '时</text>';
          svg += '<g transform="translate(' + (pt.x - 8).toFixed(1) + ',' + (pt.y - 30).toFixed(1) + ')">' + wxIconSvg(pt.h.code, hh).replace('class="wx-ic"', 'class="wx-ic" width="16" height="16"') + '</g>';
        });
        svg += '</svg>';
        hours = svg;
      }
    } catch (e) { /* 忽略 */ }
    // 天气主题渐变：按「今天」（没有则行程内第一天）的天气代码 + 高温
    let wxBg = 'wx-bg-default';
    try {
      const fw = (w.days || []).find((x) => x.date === today) || (w.days || []).find((x) => TRIP.days.some((d) => d.date === x.date));
      if (fw) {
        const cd = fw.code;
        if (cd === 0 || cd === 1) wxBg = (fw.tmax != null && fw.tmax >= 30) ? 'wx-bg-hot' : 'wx-bg-clear';
        else if (cd === 2 || cd === 3) wxBg = 'wx-bg-cloud';
        else if (cd === 45 || cd === 48) wxBg = 'wx-bg-fog';
        else if ((cd >= 51 && cd <= 67) || (cd >= 80 && cd <= 82)) wxBg = 'wx-bg-rain';
        else if ((cd >= 71 && cd <= 77) || cd === 85 || cd === 86) wxBg = 'wx-bg-snow';
        else if (cd >= 95) wxBg = 'wx-bg-thunder';
        if (fw.tmax != null && fw.tmax >= 33 && wxBg === 'wx-bg-clear') wxBg = 'wx-bg-hot';
      }
    } catch (e) { /* 忽略 */ }
    el.innerHTML = '<div class="wx-strip wx-live wx-unified ' + wxBg + '">' +
      '<div class="wx-head"><span class="wx-title">天气</span>' +
        (oneLoc ? '<span class="wx-loc">📍 ' + esc(oneLoc) + '</span>' : '') +
        '</div>' +
      '<div class="wx-days">' + (hit || '<span class="wx-day">这次行程的日期没有预报数据</span>') + '</div>' +
      hours +
      '<div class="wx-live-src">Open-Meteo · ' + new Date(w.at).toTimeString().slice(0, 5) + ' 更新</div>' +
      '</div>';
    const rb = $('#wx-refresh');
    if (rb) rb.addEventListener('click', () => { state.liveWx = null; updateLiveWeather(); });
  }

  function checklistItems() {
    const bk = bookingItems();
    const tk = bk.filter((x) => x.kind === '票务').length;
    const tp = bk.filter((x) => x.kind === '大交通').length;
    const ht = bk.filter((x) => x.kind === '住宿').length;
    return [
      { key: 'wx', label: '天气重核', sub: '出发前 1–3 天再跑 nmc_forecast（中央气象台）：看降水 / 降温' },
      { key: 'book', label: '预订确认', sub: '票务 ' + tk + ' 项 · 大交通 ' + tp + ' 项 · 住宿 ' + ht + ' 项 → 到「预订」页逐项打勾' },
      { key: 'id', label: '证件与订单', sub: '身份证原件、订单截图（离线也查得到）' },
      { key: 'charge', label: '充电宝 / 数据线', sub: '坐飞机注意充电宝随身容量限制' },
      { key: 'offline', label: '离线可用', sub: '本 App 本身就是离线的：行程 / 资料都在本地' },
      { key: 'rain', label: '每天留一个雨天备选', sub: '看 7 天预报后，给每天定一个室内 B 计划' },
    ];
  }

  function renderChecklist() {
    const items = checklistItems();
    const done = items.filter((it) => state.done['ck:' + it.key]).length;
    return '<div class="card" id="checklist-card">' +
      '<h2>行前检查清单<span class="hint">' + done + '/' + items.length + ' 完成</span></h2>' +
      items.map((it) => {
        const isDone = !!state.done['ck:' + it.key];
        return '<div class="ck-item' + (isDone ? ' done' : '') + '">' +
          '<button class="ck-tick' + (isDone ? ' on' : '') + '" data-key="' + it.key + '">' + (isDone ? '✓' : '') + '</button>' +
          '<div><div class="ck-label">' + esc(it.label) + '</div><div class="ck-sub">' + esc(it.sub) + '</div></div>' +
        '</div>';
      }).join('') + '</div>';
  }

  // Each persistent view has one listener per event type. Repainting only
  // replaces the routing table and its current view-specific closures.
  const viewRoutes = new WeakMap();
  function delegate(view, type, routes) {
    let table = viewRoutes.get(view);
    if (!table) { table = new Map(); viewRoutes.set(view, table); }
    if (!table.has(type)) {
      view.addEventListener(type, event => {
        const {selector, handlers} = table.get(type);
        const el = event.target.closest(selector);
        if (!el || !view.contains(el)) return;
        for (const [match, handler] of handlers) {
          if (el.matches(match)) return handler(el, event);
        }
      });
    }
    table.set(type, {selector:Object.keys(routes).join(','), handlers:Object.entries(routes)});
  }
  function toggleCheck(el, done) {
    el.closest('.ck-item').classList.toggle('done', done);
    el.classList.toggle('on', done);
    el.textContent = done ? '✓' : '';
  }
  function bindChecklist() {
    delegate(views.overview, 'click', {
      '.ck-tick[data-key]': el => {
        const key = 'ck:' + el.dataset.key;
        state.done[key] = !state.done[key];
        saveDone(); buzz();
        toggleCheck(el, state.done[key]);
        const card = el.closest('#checklist-card');
        const total = card.querySelectorAll('.ck-tick').length;
        card.querySelector('.hint').textContent = card.querySelectorAll('.ck-tick.on').length + '/' + total + ' 完成';
      },
      '.v7-dseg': el => { state.dayIdx = Number(el.dataset.day); switchTab('schedule'); }
    });
  }

  // ── 行程排序（最近出发 / 最早出发 / 名称） ──
  function tripStartDate(t) {
    try {
      if (t && Array.isArray(t.days) && t.days.length && t.days[0].date) return String(t.days[0].date);
    } catch (e) { /* 忽略 */ }
    return '';
  }
  function sortedTrips() {
    const arr = tripsData.items.slice();
    const mode = state.tripSort || 'recent';
    if (mode === 'name') {
      arr.sort((a, b) => String(a.name).localeCompare(String(b.name), 'zh'));
    } else {
      arr.sort((a, b) => {
        const da = tripStartDate(a), db = tripStartDate(b);
        if (!da && !db) return 0;
        if (!da) return 1;
        if (!db) return -1;
        if (da === db) return 0;
        return (mode === 'oldest') ? (da < db ? -1 : 1) : (da > db ? -1 : 1);
      });
    }
    return arr;
  }

  // ── 行程列表（第一层：所有功能挂在其下） ────────
  function renderTripsNav() {
    const box = $('#side-current-trip');
    if (!box) return;
    if (!TRIP) { box.textContent = '没有行程'; box.classList.remove('has'); return; }
    const d0 = (TRIP.days && TRIP.days[0]) ? TRIP.days[0].date : '';
    const d1 = (TRIP.days && TRIP.days[TRIP.days.length - 1]) ? TRIP.days[TRIP.days.length - 1].date : '';
    box.classList.add('has');
    box.innerHTML = '<span class="side-cur-name">' + esc(TRIP.name) + '</span>' +
      (d0 ? '<span class="side-cur-dates">' + esc(d0.slice(5).replace('-', '/')) + ' – ' + esc(d1.slice(5).replace('-', '/')) + '</span>' : '');
  }

  function renameTrip(oldName,newName) {
    newName=String(newName||'').trim();if(!newName||newName===oldName)return;
    if(newName.length>120||tripsData.items.some(t=>t.name===newName)){alert('行程名过长或已存在');return;}
    const t=tripsData.items.find(t=>t.name===oldName);if(!t)return;pushUndo('改名');
    localStorage.batch(()=>{
      for(const k of ['done','exp','note','list','state-at']){const a='travel-app-'+k+'-'+oldName,b='travel-app-'+k+'-'+newName,v=localStorage.getItem(a);if(v!=null)localStorage.setItem(b,v);localStorage.removeItem(a);}
      t.name=newName;if(tripsData.current===oldName)tripsData.current=newName;tripsSave();
    });
    undoStack[undoStack.length-1].chatRename={from:oldName,to:newName};
    moveTodayChat(oldName,newName);
    state.renaming=null;refreshAll();return true;
  }
  function deleteTrip(name) {
    const removed=tripsData.items.find(t=>t.name===name);
    if(!removed)return;
    pushUndo('删除行程');
    const entry=undoStack[undoStack.length-1];
    entry.chat={name,raw:localStorage.getItem(chatKey(name))};
    localStorage.batch(()=>{
      tripsData.items=tripsData.items.filter(t=>t.name!==name);
      for(const k of ['done','exp','note','list','state-at'])localStorage.removeItem('travel-app-'+k+'-'+name);
      if(TRIP&&TRIP.name===name)activateTrip(tripsData.items[0]||null);
      tripsSave();
    });
    const chat=todayChats.get(name);
    if(chat?.pending){chat.pending.cancel?.();chat.pending=null;}
    todayChats.delete(name);
    localStorage.removeItem(chatKey(name));
    state.confirmDel=null;refreshAll();switchTab('trips');
  }

  function tripBudgetCents(t) {
    return Core.budgetOf(t);
  }
  function tripSpentCents(t) {
    try {
      const list = JSON.parse(localStorage.getItem('travel-app-exp-' + t.name) || '[]');
      return Math.round(list.reduce((a, x) => a + (Number(x.amt) || 0), 0) * 100);
    } catch (e) { return 0; }
  }

  // ── 新建行程（文字 / 图片 OCR / 文档提取 → 生成行程） ──
  let tbParsed = null;
  let tbFiles = [];
  let tbFileSeq = 0;
  function addDaysStr(dateStr,n) {
    return Core.addDays(dateStr,n);
  }
  function weekdayOf(dateStr) {
    try { return new Date(dateStr + 'T00:00:00').getDay() || 7; } catch (e) { return 1; }
  }
  function cnNum(s) {
    if (!s) return null;
    if (/^\d+$/.test(s)) return parseInt(s, 10);
    const map = { '一': 1, '二': 2, '两': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10, '十一': 11, '十二': 12, '十三': 13, '十四': 14, '十五': 15, '十六': 16 };
    if (map[s] != null) return map[s];
    return null;
  }
  // ── 蒸馏：把识别/手填生成的行程整理成"正常人安排"（参考内置行程的编排习惯） ──
  function distillTrip(trip) {
    try {
      if (!trip || !Array.isArray(trip.days)) return trip;
      const ATTR = /景区|景点|公园|植物园|动物园|寺|庙|宫|博物院|博物馆|美术馆|展览|馆$|古城|古镇|长城|胡同|园林|山|湖|海|岛|洞|林|塔|楼|墙|故居|旧址|遗址|乐园|水世界|海洋馆|科技馆|滑雪场|温泉|漂流|索道|观景台|广场|街区|步行街|外滩|风情街|大门|门$|城楼/;
      const MEAL = /午餐|午饭|晚餐|晚饭|早餐|早点|吃饭|用餐|餐|火锅|烤鸭|小吃|面馆|餐厅|饭馆|食堂|咖啡|茶|下午茶|夜宵|撸串|烧烤|美食/;
      const HOTEL = /酒店|民宿|客栈|宾馆|入住|住宿/;
      const TRANS = /高铁|火车|动车|飞机|航班|轮渡|码头|机场|车站|站$|打车|滴滴|地铁|公交|巴士|自驾|骑行|租车/;
      const priceOf = (s) => { const m = String(s || '').match(/¥\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*元/); if (!m) return null; const v = Number(m[1] != null ? m[1] : m[2]); return isFinite(v) && v > 0 ? v : null; };
      trip.days.forEach((d) => {
        const stops = [];
        (d.stops || []).forEach((st) => {
          if (!st) return;
          let nm = String(st.name || '').trim().replace(/\s+/g, ' ');
          nm = nm.replace(/^(到|去|回|返回|前往|抵达)\s*/, '');
          nm = nm.replace(/^(早上|上午|中午|下午|晚上|凌晨)/, '');
          if (!nm || /^(自由安排|休息)$/.test(nm)) return;
          st.name = nm;
          const prev = stops[stops.length - 1];
          if(prev && prev.name===nm && prev.arrive_at===st.arrive_at)return; // 相邻重复合并
          if (!st.ticket) st.ticket = {};
          const isHotel = HOTEL.test(nm), isMeal = MEAL.test(nm), isTrans = TRANS.test(nm);
          const pr = priceOf(nm);
          if (pr != null && st.ticket.price == null) st.ticket.price = pr;
          if (isHotel) st.ticket.required = false;
          else if (isMeal) st.ticket.required = false;
          else if (isTrans) st.ticket.required = false;
          else if (ATTR.test(nm)) st.ticket.required = true;
          if (!st.duration_min || st.duration_min < 10) {
            if (isMeal) st.duration_min = /早餐|早点/.test(nm) ? 40 : (/午餐|午饭/.test(nm) ? 75 : 90);
            else if (isTrans) st.duration_min = 30;
            else if (ATTR.test(nm)) st.duration_min = 150;
            else st.duration_min = 60;
          }
          stops.push(st);
        });
        if (!stops.length) stops.push({ name: '自由安排', arrive_at: '09:00', duration_min: 45, ticket: { required: false }, _quick: true });
        // 按时间排序（没时间的排在有时间的后面）
        stops.sort((a, b) => (String(a.arrive_at || '99:99').localeCompare(String(b.arrive_at || '99:99'))));
        d.stops = stops;
        // 重建交通：相邻站点连线，交通方式按语义推断
        const legs = [];
        for (let s = 0; s < stops.length; s += 1) {
          const cur = stops[s], nxt = stops[s + 1];
          const from = cur.name, to = nxt ? nxt.name : '';
          let mode = ''; let note = '';
          if (nxt) {
            const both = from + ' ' + to;
            if (/高铁|火车|动车/.test(both)) mode = '高铁';
            else if (/飞机|航班|机场|航站楼/.test(both)) mode = /机场大巴/.test(both) ? '机场大巴' : '机场快线';
            else if (/轮渡|码头|船票/.test(both)) mode = '轮渡';
            else if (/地铁/.test(both)) mode = '地铁';
            else if (/打车|滴滴/.test(both)) mode = '打车';
            else mode = '步行 / 待定';
            const pp = priceOf(from) != null ? priceOf(from) : priceOf(to);
            if (pp != null && /高铁|火车|动车|飞机|航班|轮渡/.test(mode)) note = '票价 ¥' + pp;
          }
          legs.push({ from: from, to: to, mode: mode, minutes: 0, note: note });
        }
        d.legs = legs;
      });
    } catch (e) { /* 忽略 */ }
    return trip;
  }

  function buildNewTrip() {
    const nameIn = $('#nw-name');
    const name = (nameIn && nameIn.value.trim()) || (tbParsed && tbParsed.name) || '';
    if (!name) { alert('请先填写行程名'); return null; }
    const dateIn = $('#nw-date');
    const daysIn = $('#nw-days');
    const budgetIn = $('#nw-budget');
    const partyIn = $('#nw-party');
    const startDate = (dateIn && dateIn.value) || todayStr();
    const daysN=Number(daysIn?.value||1);
    if(!Core.dateOK(startDate)||!Number.isInteger(daysN)||daysN<1||daysN>60){alert('日期须有效，天数须为 1–60');return null;}
    // 解析出的站点（若有）
    const parsedDays = tbParsed && tbParsed.days ? tbParsed.days : [];
    const days = [];
    for (let i = 0; i < Math.max(daysN, parsedDays.length); i += 1) {
      const date = addDaysStr(startDate, i);
      const src = parsedDays[i] || { stops: [] };
      days.push({
        date: date,
        weekday: weekdayOf(date),
        stops: (src.stops && src.stops.length) ? src.stops : [{ name: '自由安排', arrive_at: '09:00', duration_min: 45, ticket: { required: false }, _quick: true }],
        legs: (src.legs && src.legs.length) ? src.legs : [{ from: '自由安排', to: '', mode: '步行 / 待定', minutes: 0, note: '手动创建' }],
      });
    }
    let budget = null;
    let bv;try{bv=budgetIn?.value?Core.fen(budgetIn.value):null;}catch(e){alert(e.message);return null;}
    if (bv && bv > 0) {
      const party = Math.max(1, parseInt((partyIn && partyIn.value) || '1', 10) || 1);
      budget = party > 1 ? { basis: 'total', target_total: bv, currency: 'CNY', scale: 2, party_size: party } : { basis: 'total', target_total: bv, currency: 'CNY', scale: 2 };
    }
    const trip = {
      name: name, days: days, budget: budget,
      assumptions: ['由 App 手动创建 / 识别生成'],
      timezone: 'Asia/Shanghai', generatedAt: new Date().toISOString(), source: 'app-created',
    };
    try{return Core.validateTrip(distillTrip(trip));}catch(e){alert(e.message);return null;}
  }

  function buildTripFromText(raw) {
    const parsed=Core.parseText(raw,todayStr());return parsed?distillTrip(parsed):null;
  }
  function loadScript(src) {
    loadScript.pending=loadScript.pending||new Map();if(loadScript.pending.has(src))return loadScript.pending.get(src);
    const p=new Promise((resolve,reject)=>{const el=document.createElement('script');el.src=src;el.onload=resolve;el.onerror=()=>{el.remove();loadScript.pending.delete(src);reject(Error('本地识别组件加载失败，请重启 App'));};document.head.appendChild(el);});
    loadScript.pending.set(src,p);return p;
  }
  async function ocrImage(file) {
    await loadScript('vendor/tesseract.js/dist/tesseract.min.js');
    const worker=await Tesseract.createWorker('chi_sim',1,{workerPath:new URL('vendor/tesseract.js/dist/worker.min.js',location.href).href,
      corePath:new URL('vendor/tesseract.js-core/tesseract-core-lstm.wasm.js',location.href).href,
      langPath:new URL('vendor/chi_sim/4.0.0_best_int',location.href).href,logger:m=>{const el=$('#tb-status');if(el&&m.progress!=null)el.textContent='图片识别 '+Math.round(m.progress*100)+'%';}});
    try{return (await worker.recognize(file)).data.text||'';}finally{await worker.terminate();}
  }
  async function extractPdf(file) {
    const pdf=await import('./vendor/pdfjs-dist/legacy/build/pdf.mjs');
    pdf.GlobalWorkerOptions.workerSrc=new URL('vendor/pdfjs-dist/legacy/build/pdf.worker.mjs',location.href).href;
    const doc=await pdf.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise;
    try{if(doc.numPages>100)throw Error('PDF 超过 100 页，请先拆分');let out='';for(let p=1;p<=doc.numPages;p++){const page=await doc.getPage(p),tc=await page.getTextContent();out+=tc.items.map(it=>it.str+(it.hasEOL?'\n':' ')).join('')+'\n';}return out;}
    finally{await doc.destroy();}
  }
  async function extractDocx(file) {
    await loadScript('vendor/mammoth/mammoth.browser.min.js');
    const arr = await file.arrayBuffer();
    const r = await mammoth.extractRawText({ arrayBuffer: arr });
    return (r && r.value) || '';
  }
  function runTbParse() {
    const txt = ($('#tb-text') ? $('#tb-text').value : '') || '';
    try{tbParsed=buildTripFromText(txt);}catch(e){tbParsed=null;v7Toast(e.message);}
    if(tbParsed){for(const [id,v] of Object.entries({'nw-name':tbParsed.name,'nw-date':tbParsed.days[0].date,'nw-days':tbParsed.days.length,'nw-budget':Core.budgetOf(tbParsed)==null?'':Core.budgetOf(tbParsed)/100,'nw-party':tbParsed.budget?.party_size||1})){const el=$('#'+id);if(el&&!el.dataset.edited)el.value=String(v);}}
    const pv = $('#tb-preview'); const sv = $('#tb-save');
    if (!tbParsed) {
      if (pv) pv.innerHTML = '<div class="m-empty">没识别出内容——需要有日期、时间点或地点行</div>';
      if (sv) sv.style.display = 'none';
      return;
    }
    if (pv) pv.innerHTML = '<div class="bk-item" style="margin-top:10px"><div class="bk-body">' +
      '<div class="bk-label">' + esc(tbParsed.name) + '</div>' +
      '<div class="bk-sub">' + tbParsed.days.length + ' 天 · ' +
      tbParsed.days.map((d) => d.date.slice(5).replace('-', '/') + '（' + d.stops.length + ' 站）').join(' / ') +
      (tbParsed.budget ? ' · 预算 ¥' + ((tbParsed.budget.target_total || tbParsed.budget.target_per_person) / 100) : '') +
      '</div></div></div>';
    if (sv) sv.style.display = '';
  }
  function tbSetText(txt) {
    const ta = $('#tb-text');
    if (ta) ta.value = txt || '';
  }
  function renderTbZone() {
    const list = $('#tb-file-list');
    const pick = $('#tb-zone-pick');
    if (!list) return;
    list.innerHTML = tbFiles.map((it) => {
      const isImg = (it.file.type || '').indexOf('image/') === 0;
      if (isImg && !it.url) { try { it.url = URL.createObjectURL(it.file); } catch (e2) { /* 忽略 */ } }
      return '<div class="tb-file-item" data-id="' + it.id + '">' +
        (isImg ? '<img ' + (lowEnd ? 'loading="lazy" decoding="async" ' : '') + 'src="' + (it.url || '') + '" alt="">' : '<span class="fi-doc">📄</span>') +
        '<span class="fi-name">' + esc(it.file.name) + '（' + Math.round(it.file.size / 1024) + ' KB）</span>' +
        '<button class="fi-del" data-id="' + it.id + '">✕</button>' +
      '</div>';
    }).join('');
    if (pick) pick.textContent = tbFiles.length ? '＋ 继续添加' : '📁 选择图片/文档';
  }
  async function tbHandleFiles(files) {
    if(!files?.length)return;files=Array.from(files);
    if(tbFiles.length+files.length>20||files.some(f=>f.size>20*1024*1024)){alert('最多 20 个文件，单个文件不超过 20 MB');return;}
    const st=$('#tb-status'),mode=state.tbMode||'text';
    const added=files.map(file=>({id:++tbFileSeq,file,text:''}));tbFiles=tbFiles.concat(added);renderTbZone();
    for(const it of added){try{
      if(st)st.textContent='正在读取 '+it.file.name+'…';
      const nm=it.file.name.toLowerCase();
      it.text=mode==='image'?await ocrImage(it.file):nm.endsWith('.txt')?await it.file.text():nm.endsWith('.pdf')?await extractPdf(it.file):nm.endsWith('.docx')?await extractDocx(it.file):'';
      if(!it.text)throw Error('未提取到文字，请使用 TXT、PDF 或 DOCX');
    }catch(e){it.error=String(e.message);}}
    tbSetText(tbFiles.map(it=>it.text||'').filter(Boolean).join('\n'));
    const failed=tbFiles.filter(it=>it.error);if(st)st.textContent=failed.length?'部分文件读取失败：'+failed.map(it=>it.file.name+' '+it.error).join('；'):'提取完成，请核对后保存';
    runTbParse();
  }
  async function tbHandleFile(file) {
    if (!file) return;
    const st = $('#tb-status');
    const mode = state.tbMode || 'text';
    try {
      if (mode === 'image') {
        // 预览区先显示缩略图
        const img = $('#tb-preview-img');
        const nmEl = $('#tb-preview-name');
        if (img && (file.type.indexOf('image/') === 0)) {
          try { img.src = URL.createObjectURL(file); img.style.display = ''; } catch (e2) { /* 忽略 */ }
        }
        if (nmEl) nmEl.textContent = file.name + '（' + Math.round(file.size / 1024) + ' KB）';
        if (st) st.textContent = '正在识别图片（首次需下载 OCR 引擎约 15MB）…';
        const txt = await ocrImage(file);
        tbSetText(txt);
        if (st) st.textContent = '识别完成，已填入文本框';
        if (txt) runTbParse();
      } else if (mode === 'doc') {
        const nmEl2 = $('#tb-preview-name');
        if (nmEl2) nmEl2.textContent = file.name + '（' + Math.round(file.size / 1024) + ' KB）';
        const nm = String(file.name || '').toLowerCase();
        let txt = '';
        if (nm.endsWith('.txt')) txt = await file.text();
        else if (nm.endsWith('.pdf')) txt = await extractPdf(file);
        else if (nm.endsWith('.docx') || nm.endsWith('.doc')) txt = await extractDocx(file);
        else { alert('文档格式支持：txt / pdf / docx'); return; }
        tbSetText(txt);
        if (st) st.textContent = '提取完成，已填入文本框';
        if (txt) runTbParse();
      }
    } catch (e) {
      if (st) st.textContent = '识别失败：' + (e && e.message ? e.message : '未知');
    }
  }
  function openTripBuilder() {
    switchTab('new');
  }

  function renderNew() {
    const v = views.new;
    if (!v) return;
    const today = todayStr();
    v.innerHTML = '<div class="main">' +
      '<div class="card" style="margin-top:0"><h2>基本信息</h2>' +
        '<div class="nw-form">' +
          '<label class="nw-row"><span>行程名</span><input type="text" id="nw-name" class="kb-search" placeholder="如：成都 4 天 3 晚" style="flex:1"></label>' +
          '<label class="nw-row"><span>开始日期</span><input type="date" id="nw-date" class="kb-search" value="' + today + '" style="flex:1"></label>' +
          '<label class="nw-row"><span>天数</span><input type="number" id="nw-days" class="kb-search" value="3" min="1" max="60" style="flex:1"></label>' +
          '<label class="nw-row"><span>预算 ¥</span><input type="number" id="nw-budget" class="kb-search" placeholder="可选，如 3000" style="flex:1"></label>' +
          '<label class="nw-row"><span>人数</span><input type="number" id="nw-party" class="kb-search" value="1" min="1" max="20" style="flex:1"></label>' +
        '</div>' +
      '</div>' +
      '<div class="card"><h2>填充行程<span class="hint">可选：识别后自动生成每天站点；不填则生成空日程，之后手动加</span></h2>' +
        '<div class="cat-row">' +
          '<button class="bk-tick tb-mode on" data-tb="text">✍ 文字</button>' +
          '<button class="bk-tick tb-mode" data-tb="image">📷 图片识别</button>' +
          '<button class="bk-tick tb-mode" data-tb="doc">📄 文档识别</button>' +
        '</div>' +
        '<textarea id="tb-text" class="note-box" rows="6" style="margin-top:10px" placeholder="粘贴一段行程描述，例如：&#10;D1 10:00 到酒店入住 12:00 两江四湖游船 18:00 东西巷晚餐&#10;D2 08:30 漓江竹筏 13:00 遇龙河骑行 17:00 西街逛街"></textarea>' +
        '<div id="tb-zone" class="tb-preview-zone" style="display:none; margin-top:10px">' +
          '<div id="tb-zone-hint" class="m-sub">选择截图/照片（可多张），自动 OCR 识别文字生成行程</div>' +
          '<div id="tb-file-list" class="tb-file-list"></div>' +
          '<button class="bk-tick" id="tb-zone-pick">📁 选择图片/文档</button>' +
        '</div>' +
        '<input type="file" id="tb-file" style="display:none">' +
        '<div class="sync-row" style="margin-top:12px; flex-wrap:wrap">' +
          '<button class="bk-tick" id="tb-ai-polish">✨ AI 补全/润色</button>' +
          '<button class="bk-tick" id="tb-run">识别生成</button>' +
          '<button class="bk-tick" id="tb-save" style="display:none">保存为新行程</button>' +
        '</div>' +
        '<div class="m-sub" id="tb-status" style="margin-top:8px"></div>' +
        '<div id="tb-preview"></div>' +
      '</div></div>';
    bindTripBuilder(v);
  }

  function bindTripBuilder(root) {
    for(const id of ['nw-name','nw-date','nw-days','nw-budget','nw-party']){
      const input=$('#'+id);if(input)input.oninput=()=>{input.dataset.edited='1';};
    }
    root.querySelectorAll('.tb-mode').forEach((el) => el.addEventListener('click', () => {
      state.tbMode = el.dataset.tb;
      root.querySelectorAll('.tb-mode').forEach((b) => b.classList.toggle('on', b.dataset.tb === state.tbMode));
      const ta = $('#tb-text');
      const zone = $('#tb-zone');
      const hint = $('#tb-zone-hint');
      const img = $('#tb-preview-img');
      const nm = $('#tb-preview-name');
      tbFiles.forEach((it) => { if (it.url) { try { URL.revokeObjectURL(it.url); } catch (e2) { /* 忽略 */ } } });
      tbFiles = [];
      renderTbZone();
      if (state.tbMode === 'text') {
        if (ta) ta.style.display = '';
        if (zone) zone.style.display = 'none';
      } else {
        if (ta) ta.style.display = 'none';
        if (zone) zone.style.display = '';
        if (hint) hint.textContent = state.tbMode === 'image' ? '预览区：选择截图/照片（可多张），自动 OCR 识别文字生成行程' : '预览区：选择 txt / pdf / docx 文档（可多选），自动提取文字生成行程';
      }
    }));
    const runBtn = $('#tb-run');
    if (runBtn) runBtn.addEventListener('click', () => { runTbParse(); });
    const aiP = $('#tb-ai-polish');
    if (aiP) aiP.addEventListener('click', async () => {
      const ta2 = $('#tb-text'); const st = $('#tb-status');
      const raw = (ta2 && ta2.value || '').trim();
      if (!raw) { alert('先粘贴一点行程文字'); return; }
      if (!aiReady()) { alert('还没配置 AI——去「设置 → AI 助手」填接口地址、Key、模型名'); return; }
      if (st) st.textContent = 'AI 整理中…';
      aiP.disabled = true;
      try {
        const out = await aiChat([
          { role: 'system', content: '你是旅行行程整理助手。把用户给的散乱文字整理成标准行程：**每天只占一行**，行首写一次 D<天数>，同一天的各站写在同一行、用空格分隔，格式：D1 08:00 故宫 12:00 烤鸭 14:00 天坛（备注：价格/预约/闭馆等，可空）。不要每站换行、不要重复写 D 标记、不要解释；缺时间按 08:00-19:00 合理补全。' },
          { role: 'user', content: raw },
        ], { temperature: 0.2,anchor:aiP });
        // 规整：同一天被拆成多行的，合并回一行（本地解析按「一天一行」识别）
        let cleanOut = String(out || '').replace(/```[a-zA-Z]*|```/g, '').trim();
        const gl = cleanOut.split(/\n+/).map((x) => x.trim()).filter(Boolean);
        const groups = [];
        let curG = null;
        gl.forEach((ln) => {
          const gm = /^D\s*(\d+)\b/i.exec(ln);
          if (gm) {
            const body = ln.replace(/^D\s*\d+\s*/i, '').trim();
            if (curG && curG.n === gm[1]) { curG.parts.push(body); }
            else { curG = { n: gm[1], parts: [body] }; groups.push(curG); }
          } else if (curG) { curG.parts.push(ln); }
          else { groups.push({ n: null, parts: [ln] }); }
        });
        if (groups.some((g) => g.n && g.parts.length > 1)) {
          cleanOut = groups.map((g) => g.n ? ('D' + g.n + ' ' + g.parts.join(' ')) : g.parts.join(' ')).join('\n');
        }
        if(!ta2?.isConnected||ta2.value.trim()!==raw)return;
        const candidate=Core.parseText(cleanOut,todayStr());
        if(!candidate||!candidate.days.some(d=>d.stops.some(x=>!x.timeInferred)))throw Error('未识别到有效行程，已保留草稿');
        ta2.value=cleanOut;
        runTbParse();
        if (st) st.textContent = '已用 AI 整理并识别，可点「保存为新行程」';
      } catch (e) { if(st)st.textContent='';aiError(aiP,e); }
      finally { aiP.disabled = false; }
    });
    const saveBtn = $('#tb-save');
    if (saveBtn) saveBtn.addEventListener('click', () => {
      const trip = buildNewTrip();
      if (!trip) return;
      trip.name=uniqueName(trip.name);trip.id=Core.uid();
      pushUndo('新建行程');
      upsertTrip(trip);
      tbParsed = null;
      if (saveBtn) saveBtn.style.display = 'none';
      const ta = $('#tb-text');
      if (ta) ta.value = '';
      const pv = $('#tb-preview');
      if (pv) pv.innerHTML = '';
      renderTrips();
      renderTripsNav();
      state.hist = [];
      try { state.liveWx = null; } catch (e2) { /* 忽略 */ }
      switchTab('overview');
      try { renderOverview(); } catch (e2) { /* 忽略 */ }
      // 新行程没有坐标：自动定位城市+各站 → 自动加载天气、画出行程地图
      autoLocateTrip(trip).then(() => {
        if (TRIP !== trip) return;
        try { localStorage.removeItem('travel-app-wx-v3-' + trip.name); } catch (e2) { /* 忽略 */ }
        try { state.liveWx = null; updateLiveWeather(); } catch (e2) { /* 忽略 */ }
        try { if (state.tab === 'overview') renderOverview(); if (state.tab === 'schedule') renderSchedule(); } catch (e2) { /* 忽略 */ }
      }).catch(() => { state.geoBusy = false; });
    });
    const pickBtn = $('#tb-zone-pick');
    const fileIn = $('#tb-file');
    if (pickBtn && fileIn) {
      pickBtn.addEventListener('click', () => {
        const mode = state.tbMode || 'text';
        fileIn.accept = mode === 'image' ? 'image/*' : '.pdf,.docx,.txt,text/plain';
        fileIn.multiple = true;
        fileIn.value = '';
        fileIn.click();
      });
      fileIn.addEventListener('change', () => { if (fileIn.files && fileIn.files.length) tbHandleFiles(Array.from(fileIn.files)); });
    }
    const listEl = $('#tb-file-list');
    if (listEl) listEl.addEventListener('click', (e) => {
      const del = e.target.closest('.fi-del');
      if (!del) return;
      const id = Number(del.dataset.id);
      const it = tbFiles.find((x) => x.id === id);
      if (it && it.url) { try { URL.revokeObjectURL(it.url); } catch (e2) { /* 忽略 */ } }
      tbFiles = tbFiles.filter((x) => x.id !== id);
      tbSetText(tbFiles.map(it=>it.text||'').join('\n'));runTbParse();
      renderTbZone();
    });
  }

  function openTripMoreSheet(name) {
    const old = document.getElementById('v7-tripmore-mask'); if (old) old.parentNode.removeChild(old);
    const wrap = document.createElement('div'); wrap.id = 'v7-tripmore-mask'; wrap.className = 'v7-sheet-mask';
    wrap.innerHTML = '<div class="v7-sheet" role="dialog"><div class="v7-sheet-h"></div><div class="v7-sheet-title">' + esc(name) + '</div><div class="v7-sheet-sub">管理这个行程</div><div class="v7-opts">' +
      '<button type="button" class="v7-opt" data-a="rename">' + v7icon('edit', 'ic-18') + '<span class="v7-opt-t">改名</span></button>' +
      '<button type="button" class="v7-opt" data-a="del">' + v7icon('trash', 'ic-18') + '<span class="v7-opt-t">删除行程</span><span class="v7-opt-s">会二次确认</span></button>' +
      '</div></div>';
    document.body.appendChild(wrap); requestAnimationFrame(() => wrap.classList.add('open'));
    const close = () => { wrap.classList.remove('open'); setTimeout(() => { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 230); };
    wrap.addEventListener('click', (e) => { if (e.target === wrap) close(); });
    wrap.querySelectorAll('.v7-opt').forEach((b) => b.addEventListener('click', () => {
      const a = b.dataset.a; close();
      setTimeout(() => { if (a === 'rename') { state.renaming = name; state.confirmDel = null; } else if (a === 'del') { state.confirmDel = name; state.renaming = null; } renderTrips(); }, 140);
    }));
  }

  function renderTrips() {
    const cards = sortedTrips().map((t) => {
      const days = t.days || [];
      let done = 0, total = 0;
      try {
        const d = JSON.parse(localStorage.getItem('travel-app-done-' + t.name) || '{}');
        days.forEach((dd, di) => dd.stops.forEach((_, si) => { total += 1; if (d[di + '-' + si]) done += 1; }));
      } catch (e) { /* 忽略 */ }
      const pct = total ? Math.round((done / total) * 100) : 0;
      const first = days.length ? days[0].date : '—';
      const last = days.length ? days[days.length - 1].date : '';
      const active = TRIP && t.name === TRIP.name;
      if (state.renaming === t.name) {
        return '<div class="trip-card current" data-trip="' + esc(t.name) + '">' +
          '<div class="trip-name">改名</div>' +
          '<input type="text" class="trip-rename-input" value="' + esc(t.name) + '" placeholder="新的行程名">' +
          '<div class="sync-row" style="margin-top:8px">' +
            '<button class="bk-tick trip-rename-save" data-trip="' + esc(t.name) + '">保存</button>' +
            '<button class="bk-tick trip-rename-cancel">取消</button>' +
          '</div>' +
        '</div>';
      }
      return '<div class="trip-card' + (active ? ' current' : '') + '" data-trip="' + esc(t.name) + '">' +
        '<div class="trip-head"><span class="dnum">' + days.length + ' 天</span>' + (active ? '<span class="trip-cur">当前</span>' : '') + '</div>' +
        '<div class="trip-name">' + esc(t.name) + '</div>' +
        '<div class="trip-dates">' + first + (last && last !== first ? ' → ' + last : '') + '</div>' +
        '<div class="trip-budget">' +
          (tripBudgetCents(t) != null ? '预算 ' + money(tripBudgetCents(t)) : '未设预算') +
          ' · 已花 ' + money(tripSpentCents(t)) +
        '</div>' +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="pct">' + done + '/' + total + ' · ' + pct + '%</div>' +
        '<div class="sync-row trip-ops" style="justify-content:flex-end">' +
          (state.confirmDel === t.name
            ? '<button class="bk-tick trip-del-confirm" data-trip="' + esc(t.name) + '">确认删除</button><button class="bk-tick trip-del-cancel">取消</button>'
            : '<button class="bk-tick trip-more" data-trip="' + esc(t.name) + '" aria-label="更多">···</button>') +
        '</div>' +
      '</div>';
    }).join('');
    views.trips.innerHTML =
      '<div class="card" style="margin-top:0"><h2>我的行程<span class="hint">日程 / 地图 / 预订 / 预算都挂在具体行程底下</span></h2>' +
        '<div class="sync-row" style="margin:6px 0 12px"><button class="bk-tick" id="trips-sort-btn">排序：' + ({ recent: '最近出发在前', oldest: '最早出发在前', name: '按名称' }[state.tripSort || 'recent'] || '最近出发在前') + ' ▾</button></div>' +
        '<div class="trip-grid">' + (cards || '<div class="m-empty">还没有行程——点下面「导入行程.json」开始。</div>') + '</div>' +
        '<div class="sync-row" style="margin-top:14px; flex-wrap:wrap">' +
          '<button class="bk-tick" id="trips-new">新建行程</button>' +
          '<button class="bk-tick" id="trips-import">导入行程.json</button>' +
          '<button class="bk-tick" id="trips-pull">从电脑拉取</button>' +
          '<button class="bk-tick" id="trips-push">推送到电脑</button>' +
          '<button class="bk-tick" id="trips-backup">导出全部备份</button>' +
          '<button class="bk-tick" id="trips-foot">足迹地图</button>' +
          '<button class="bk-tick" id="trips-longimg">行程长图</button>' +
          '<button class="bk-tick" id="trips-album">回忆册</button>' +
          '<button class="bk-tick" id="trips-restore">导入全部备份</button>' +
        '</div>' +
      '</div>' +
      '<div class="card"><h2>流程</h2><div class="m-sub">行程由 DSH 生成（travel-plan 技能 + 核实子代理 + check_itinerary.py），导入这里执行：总览 / 日程 / 地图 / 今天 / 预订 / 预算 / 资料 全部挂在单个行程内。</div></div>';

    views.trips.querySelectorAll('.trip-card[data-trip]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('button') || e.target.closest('input')) return;
        setCurrentTrip(el.dataset.trip);
      });
    });
    const sortBtn = $('#trips-sort-btn');
    if (sortBtn) sortBtn.addEventListener('click', () => {
      openPicker('排序方式', [['recent', '最近出发在前'], ['oldest', '最早出发在前'], ['name', '按名称']].map((sk) => ({ label: sk[1], value: sk[0], active: (state.tripSort || 'recent') === sk[0] })), (it) => {
        state.tripSort = it.value;
        try { localStorage.setItem('travel-app-trip-sort', state.tripSort); } catch (e) { /* 忽略 */ }
        renderTrips();
        renderTripsNav();
      });
    });
    views.trips.querySelectorAll('.trip-more').forEach((el) => {
      el.addEventListener('click', (e) => { e.stopPropagation(); openTripMoreSheet(el.dataset.trip); });
    });
    const nb = $('#trips-new');
    if (nb) nb.addEventListener('click', () => switchTab('new'));
    const ib = $('#trips-import');
    if (ib) ib.addEventListener('click', () => importFilePicker());
    const pb = $('#trips-pull');
    if (pb) pb.addEventListener('click', () => syncPullTrip());
    const ps = $('#trips-push');
    if (ps) ps.addEventListener('click', () => syncPushAll());
    const bk = $('#trips-backup');
    if (bk) bk.addEventListener('click', () => exportAllBackup());
    const trs = $('#trips-restore');
    if (trs) trs.addEventListener('click', () => {
      const input = document.createElement('input');
      input.type = 'file'; input.accept = '.json,application/json';
      input.onchange = () => { if (input.files && input.files[0]) importAllBackup(input.files[0]); };
      input.click();
    });

    $('#trips-foot')?.addEventListener('click', openFootMap);
    $('#trips-longimg')?.addEventListener('click', makeLongImage);
    $('#trips-album')?.addEventListener('click', makeAlbum);
    views.trips.querySelectorAll('.trip-rename').forEach((el) => {
      el.addEventListener('click', (e) => { e.stopPropagation(); state.renaming = el.dataset.trip; state.confirmDel = null; renderTrips(); });
    });
    views.trips.querySelectorAll('.trip-rename-save').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const inp = views.trips.querySelector('.trip-rename-input');
        if (inp && renameTrip(el.dataset.trip, inp.value)) {
          state.renaming = null;
          refreshAll();
          renderTrips();
        }
      });
    });
    views.trips.querySelectorAll('.trip-rename-cancel').forEach((el) => {
      el.addEventListener('click', (e) => { e.stopPropagation(); state.renaming = null; renderTrips(); });
    });
    views.trips.querySelectorAll('.trip-del').forEach((el) => {
      el.addEventListener('click', (e) => { e.stopPropagation(); state.confirmDel = el.dataset.trip; renderTrips(); });
    });
    views.trips.querySelectorAll('.trip-del-confirm').forEach((el) => {
      el.addEventListener('click', (e) => { e.stopPropagation(); deleteTrip(el.dataset.trip); });
    });
    views.trips.querySelectorAll('.trip-del-cancel').forEach((el) => {
      el.addEventListener('click', (e) => { e.stopPropagation(); state.confirmDel = null; renderTrips(); });
    });
  }

  // ── 总览 ─────────────────────────────────────
  // ── 行李 / 采购清单（按行程存） ──
  function listLoad() {
    try { return JSON.parse(localStorage.getItem('travel-app-list-' + TRIP.name) || 'null'); } catch (e) { return null; }
  }
  function listSave(items) {
    try { localStorage.setItem('travel-app-list-' + TRIP.name, JSON.stringify(items || [])); } catch (e) { /* 忽略 */ }
  }
  function defaultList() {
    return [
      { id: 'd1', group: '行李', text: '身份证 / 证件', done: false },
      { id: 'd2', group: '行李', text: '充电器 / 充电宝', done: false },
      { id: 'd3', group: '行李', text: '换洗衣物', done: false },
      { id: 'd4', group: '行李', text: '洗漱用品', done: false },
      { id: 'd5', group: '行李', text: '雨伞', done: false },
      { id: 'd6', group: '行李', text: '常用药', done: false },
    ];
  }
  function renderListCard() {
    let items = listLoad();
    if (!items) { items = defaultList(); listSave(items); }
    const grp = (g) => items.filter((x) => x.group === g).map((x) =>
      '<div class="ck-item' + (x.done ? ' done' : '') + '"><button class="ck-tick' + (x.done ? ' on' : '') + '" data-lid="' + esc(x.id) + '">' + (x.done ? '✓' : '') + '</button>' +
      '<div class="ck-label" style="flex:1">' + esc(x.text) + '</div>' +
      '<button class="exp-del" data-ldel="' + esc(x.id) + '">✕</button></div>').join('');
    return '<div class="card" id="list-card"><h2>行李 / 采购清单<span class="hint">勾选着收拾 · ✕ 删除</span></h2>' +
      '<div class="m-sub" style="margin-bottom:2px">行李</div>' + (grp('行李') || '<div class="m-empty">空</div>') +
      '<div class="sync-row" style="margin:6px 0 12px"><input type="text" class="kb-search" id="list-add-lug" placeholder="加一件行李（如 泳衣）" style="flex:1"><button class="bk-tick" data-ladd="行李">＋</button></div>' +
      '<div class="m-sub" style="margin-bottom:2px">采购</div>' + (grp('采购') || '<div class="m-empty">空</div>') +
      '<div class="sync-row" style="margin:6px 0 2px"><input type="text" class="kb-search" id="list-add-buy" placeholder="加一条采购（如 伴手礼）" style="flex:1"><button class="bk-tick" data-ladd="采购">＋</button></div>' +
      '</div>';
  }
  function bindListCard(root) {
    root.querySelectorAll('[data-lid]').forEach((el) => el.addEventListener('click', () => {
      const items = listLoad() || [];
      const it = items.find((x) => x.id === el.dataset.lid);
      if (it) { it.done = !it.done; listSave(items); buzz(); toggleCheck(el, it.done); }
    }));
    root.querySelectorAll('[data-ldel]').forEach((el) => el.addEventListener('click', () => {
      listSave((listLoad() || []).filter((x) => x.id !== el.dataset.ldel));
      renderOverview();
    }));
    root.querySelectorAll('[data-ladd]').forEach((el) => el.addEventListener('click', () => {
      const g = el.dataset.ladd;
      const inp = g === '行李' ? $('#list-add-lug') : $('#list-add-buy');
      const txt = inp ? String(inp.value || '').trim() : '';
      if (!txt) return;
      const items = listLoad() || [];
      items.push({ id: String(Date.now()) + Math.random().toString(36).slice(2, 6), group: g, text: txt, done: false });
      listSave(items);
      renderOverview();
    }));
  }

  // ── 今天模式 ──
  function todayDayIdx() {
    const t = todayStr();
    for (let i = 0; i < TRIP.days.length; i += 1) if (TRIP.days[i].date === t) return i;
    return -1;
  }
  function renderTodayCard(idx) {
    const d = TRIP.days[idx];
    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const stops = d.stops || [];
    let cur = -1, next = -1;
    for (let si = 0; si < stops.length; si += 1) {
      const t = toMin(stops[si].arrive_at || '00:00');
      if (t <= nowMin) cur = si;
    }
    for (let si = 0; si < stops.length; si += 1) {
      const t = toMin(stops[si].arrive_at || '00:00');
      if (t > nowMin) { next = si; break; }
    }
    const doneN = stops.filter((_, si) => state.done[idx + '-' + si]).length;
    const pct = stops.length ? Math.round(doneN / stops.length * 100) : 0;
    const target = next >= 0 ? stops[next] : (cur >= 0 ? stops[cur] : (stops[0] || null));
    let cd = '';
    if (next >= 0 && target) {
      const diff = toMin(target.arrive_at) - nowMin;
      cd = diff >= 60 ? ('距出发 ' + Math.floor(diff / 60) + ' 小时 ' + (diff % 60) + ' 分') : ('距出发 ' + diff + ' 分钟');
    } else if (cur >= 0) cd = '今天最后一站了';
    const wk = WEEK[(d.weekday || 0) % 7] || '';
    const md = d.date.slice(5).split('-');
    return '<div class="v7-hero" id="today-open" role="button" aria-label="打开今天的日程">' +
      '<div class="v7-hero-top"><span class="v7-hero-trip">' + v7icon('pin', 'ic-16') + esc(TRIP.name) + '</span><span>D' + (idx + 1) + ' / ' + TRIP.days.length + '</span></div>' +
      '<div class="v7-hero-date">' + Number(md[0]) + ' 月 ' + Number(md[1]) + ' 日<small>' + wk + '</small></div>' +
      (target ? '<div class="v7-hero-next"><div><div class="v7-hero-lab">' + v7icon('clock', 'ic-16') + (next >= 0 ? '下一站' : (cur >= 0 ? '进行中' : '今天')) + '</div><div class="v7-hero-stname">' + esc(target.name) + '</div></div><div class="v7-hero-right"><div class="v7-hero-time">' + esc((target.arrive_at || '').slice(0, 5)) + '</div>' + (cd ? '<div class="v7-hero-cd">' + esc(cd) + '</div>' : '') + '</div></div>' : '') +
      '<div class="v7-hero-prog"><div class="v7-hero-prow"><span>今日已完成 ' + doneN + ' / ' + stops.length + ' 站</span><span>' + pct + '%</span></div><div class="v7-hero-bar"><i style="width:' + pct + '%"></i></div></div>' +
    '</div>';
  }

  const panelKey='travel-app-ai-panel-open';
  const chatKey=name=>'travel-app-ai-chat-'+name;
  const todayChats=new Map();
  let panelOpen=localStorage.getItem(panelKey)==='1';
  const prompts={
    'ai-budget-advice':'请结合预算提出节省费用的建议，标清哪些价格需要核实。',
    'ai-route-advice':'请检查线路折返、时间冲突与过密安排，给出可选的重排建议。',
    'ai-summary-btn':'生成今日建议'
  };
  function moveTodayChat(from,to){
    const chat=todayChats.get(from);
    todayChats.delete(from);
    todayChats.delete(to);
    if(chat){chat.name=to;todayChats.set(to,chat);}
    try{
      const raw=localStorage.getItem(chatKey(from));
      if(raw!=null)localStorage.setItem(chatKey(to),raw);
      else localStorage.removeItem(chatKey(to));
      localStorage.removeItem(chatKey(from));
    }catch(e){v7Toast('行程已改名，对话迁移失败');}
  }
  function todayChat(trip){
    if(todayChats.has(trip.name))return todayChats.get(trip.name);
    const c={name:trip.name,history:[],draft:'',pending:null,error:'',retry:null,warning:''};
    try{
      const items=JSON.parse(localStorage.getItem(chatKey(trip.name))||'[]');
      c.history=items.filter(m=>m&&['user','assistant'].includes(m.role)&&typeof m.content==='string')
        .slice(-60).map(({role,content})=>({role,content}));
    }catch(e){c.warning='本地对话无法读取';}
    todayChats.set(c.name,c);
    return c;
  }
  function persistChat(c,name){
    try{
      if(c.history.length)localStorage.setItem(chatKey(name),JSON.stringify(c.history));
      else localStorage.removeItem(chatKey(name));
      c.warning='';
    }catch(e){c.warning=c.history.length?'对话未能保存到本机':'本机历史未能清除，请重试';}
  }
  function setChatOpen(open){
    panelOpen=open;
    try{localStorage.setItem(panelKey,open?'1':'0');}catch(e){v7Toast('无法保存展开状态');}
  }
  function renderAiMarkdown(text) {
    const lines = esc(text).replace(/\r\n?/g, '\n').split('\n');
    const inline = line => line.replace(/`([^`]+)`|\*\*([^*]+)\*\*/g,
      (_, code, bold) => code != null ? '<code>' + code + '</code>' : '<strong>' + bold + '</strong>');
    let html = '', list = false;
    lines.forEach((line, i) => {
      const bullet = /^\s*[-•]\s+(.+)$/.exec(line);
      if (bullet) {
        if (!list) html += '<ul>';
        html += '<li>' + inline(bullet[1]) + '</li>';
      } else {
        if (list) html += '</ul>';
        else if (i) html += '<br>';
        html += inline(line);
      }
      list = !!bullet;
    });
    return html + (list ? '</ul>' : '');
  }
  function renderTodayChat(c){
    const card=$('#ai-chat-panel');
    if(!card||TRIP?.name!==c.name||todayChats.get(c.name)!==c)return;
    const busy=!!c.pending,disabled=busy?' disabled':'';
    const title='<h2><button type="button" id="ai-chat-toggle" aria-expanded="'+panelOpen+'">AI 今日建议<span class="hint">'+
      (panelOpen?'收起':busy?'生成中 · 展开':'用你自己的 AI key')+'</span></button></h2>';
    if(!panelOpen){
      card.innerHTML=title+'<div class="sync-row"><button class="bk-tick" id="ai-summary-btn">生成今日建议</button></div>';
    }else{
      const rows=c.history.map(m=>'<div class="v7-ai-message v7-ai-'+(m.role==='user'?'user':'assistant')+'"><b>'+(m.role==='user'?'我':'AI')+'</b>'+(m.role==='assistant'?renderAiMarkdown(m.content):esc(m.content))+'</div>').join('');
      card.innerHTML=title+
        '<div class="v7-ai-chips">'+[['ai-budget-advice','预算建议'],['ai-route-advice','路线建议'],['ai-summary-btn','今日建议']].map(([id,label])=>
          '<button type="button" id="'+id+'"'+disabled+'>'+label+'</button>').join('')+'</div>'+
        '<div id="ai-summary-out" class="v7-ai-log" role="log">'+rows+
        (busy?'<div class="v7-ai-message v7-ai-user"><b>我</b>'+esc(c.pending.question)+'</div><div class="v7-ai-message v7-ai-assistant"><b>AI</b><span id="ai-chat-stream">'+esc(c.pending.text||'正在回复…')+'</span></div>':'')+'</div>'+
        (c.error?'<div class="v7-ai-error" role="alert"><span>'+esc(c.error)+'</span><button class="bk-tick" id="ai-chat-retry">重试</button></div>':'')+
        (c.warning?'<p class="v7-ai-warning" role="status">'+esc(c.warning)+'</p>':'')+
        '<div class="v7-ai-compose"><textarea id="ai-chat-input" rows="2" maxlength="4000" aria-label="旅行问题" placeholder="问问这次行程…"'+disabled+'></textarea>'+
        (busy?'<button type="button" id="ai-chat-stop" class="v7-btn-primary">'+v7icon('stop','ic-16')+'停止</button>':
        '<button type="button" id="ai-chat-send" class="v7-btn-primary">发送</button>')+'</div>'+
        '<div class="v7-ai-footer"><span>对话保存在本机 · AI 内容仅供参考，出发前以官方信息为准</span><button type="button" id="ai-chat-clear"'+disabled+'>清空对话</button></div>';
      const log=$('#ai-summary-out'),input=$('#ai-chat-input');
      log.scrollTop=log.scrollHeight;
      input.value=c.draft;
      input.oninput=()=>{c.draft=input.value;};
      input.onkeydown=e=>{
        if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('#ai-chat-send')?.click();}
      };
    }
    card.onclick=e=>{
      const button=e.target.closest('button');
      const id=button?.id;
      if(id==='ai-chat-toggle'||(!panelOpen&&!button)){
        setChatOpen(!panelOpen);renderTodayChat(c);return;
      }
      if(id==='ai-chat-stop'){c.pending?.cancel?.();return;}
      if(busy){if(!panelOpen){setChatOpen(true);renderTodayChat(c);}return;}
      if(id==='ai-chat-clear'){
        c.history=[];c.retry=null;c.error='';c.draft='';
        persistChat(c,TRIP.name);renderTodayChat(c);return;
      }
      if(id==='ai-chat-retry'&&c.retry){
        if(c.retry.typed&&c.draft===c.retry.question)c.draft='';
        sendTodayChat(c,c.retry);return;
      }
      if(id==='ai-chat-send'){
        const question=$('#ai-chat-input').value.trim();
        if(!question){$('#ai-chat-input').focus();return;}
        c.draft='';sendTodayChat(c,{question,typed:true});return;
      }
      if(Object.prototype.hasOwnProperty.call(prompts,id)){
        if(!panelOpen)setChatOpen(true);
        sendTodayChat(c,{question:prompts[id],daily:id==='ai-summary-btn'});
      }
    };
  }
  async function sendTodayChat(c,turn){
    if(c.pending||TRIP?.name!==c.name||todayChats.get(c.name)!==c)return;
    const trip=TRIP,run={...turn,text:'',cancel:null};
    c.pending=run;c.error='';c.retry=null;renderTodayChat(c);
    try{
      const brief={name:trip.name,budget:trip.budget,today:todayStr(),days:trip.days.map(d=>({
        date:d.date,stops:d.stops.map(st=>({name:st.name,time:st.arrive_at,duration:st.duration_min}))
      }))};
      let messages;
      if(turn.daily){
        messages=[{role:'system',content:'你是资深旅行规划师。用中文，200 字内：总结行程要点，指出安排不合理处、风险点与优化建议。优先说明今天的安排。'},
          {role:'user',content:JSON.stringify(brief)}];
      }else{
        let kb='';
        try{kb=kbRetrieve(turn.question,2)||'';}catch(e){/* 无内置资料时只使用行程 */ }
        messages=[{role:'system',content:'你是旅行助手，用中文简洁回答，多给可执行建议。若给了「参考内置资料」，请优先依据资料作答，并注明出自哪份资料；资料没覆盖的再用常识补充。'},
          ...c.history.slice(-6),
          {role:'user',content:JSON.stringify(brief).slice(0,24000)+(kb?'\n参考内置资料：\n'+kb+'\n':'')+'\n我的问题：'+turn.question}];
      }
      const reply=await aiChat(messages,{stream:true,progress:cancel=>{
        run.cancel=cancel;
        return {update(text){
          run.text=text;
          if(c.pending!==run||TRIP?.name!==c.name||todayChats.get(c.name)!==c)return;
          const line=$('#ai-chat-stream'),log=$('#ai-summary-out');
          if(!line||!log)return;
          const follow=log.scrollHeight-log.scrollTop-log.clientHeight<48;
          line.textContent=text;
          if(follow)log.scrollTop=log.scrollHeight;
        },remove(){run.cancel=null;}};
      }});
      const owner=tripsData.items.find(t=>t.name===c.name);
      if(!owner||todayChats.get(c.name)!==c||c.pending!==run)return;
      if(!reply?.trim())throw Error('AI 未返回正文');
      c.history.push({role:'user',content:turn.question},{role:'assistant',content:reply});
      c.history=c.history.slice(-60);
      persistChat(c,owner.name);
    }catch(e){
      if(c.pending===run){
        c.error=e.message||'生成失败';c.retry=turn;
        if(turn.typed&&!c.draft)c.draft=turn.question;
      }
    }finally{
      if(c.pending===run){c.pending=null;renderTodayChat(c);}
    }
  }

  function renderOverview() {
    return withTripData(views.overview, healthGet, paintOverview);
  }
  function paintOverview(health) {
    const today = todayStr();
    const t = tripDone();
    const daysHtml = TRIP.days.map((d, i) => {
      const p = dayProgress(i);
      const isToday = d.date === today;
      return (
        '<div class="day-card' + (isToday ? ' today' : '') + '" data-day="' + i + '">' +
          '<span class="dnum">D' + (i + 1) + '</span>' +
          '<div class="date">' + d.date.slice(5) + '</div>' +
          '<div class="wk">' + WEEK[(d.weekday || 0) % 7] + (isToday ? ' · 今天' : '') + '</div>' +
          '<div class="stop-count">' + d.stops.length + ' 站 · 日落 ' + esc(d.sunset || '—') + '</div>' +
          '<div class="bar"><i style="width:' + p.pct + '%"></i></div>' +
          '<div class="pct">' + p.done + '/' + p.total + ' · ' + p.pct + '%</div>' +
        '</div>'
      );
    }).join('');

    const assumes = (TRIP.assumptions || []).map((a) => '<li>' + esc(a) + '</li>').join('');

    const tdIdx = todayDayIdx();
    const strip = '<div class="card tight v7-daystrip"><div class="v7-days">' + TRIP.days.map((d, i) => {
      const p = dayProgress(i);
      return '<div class="v7-dseg' + (d.date === today ? ' cur' : '') + '" data-day="' + i + '"><i><b style="width:' + p.pct + '%"></b></i><span>D' + (i + 1) + ' · ' + d.date.slice(8) + '</span></div>';
    }).join('') + '</div></div>';
    // v8.1 · 预算进度环（今天页顶部）
    const budgetRingHtml = (() => {
      try { recordLoad(); } catch (e) { /* 忽略 */ }
      const b = budgetTotalCents();
      if (b == null) return '';
      const exps = Array.isArray(state.exp) ? state.exp : [];
      const spent = Math.round(exps.reduce((a, x) => a + (Number(x.amt) || 0), 0) * 100);
      const pct = Math.min(100, Math.round(spent / b * 100));
      const over = spent > b;
      const cls = over ? 'br-over' : (pct >= 80 ? 'br-warn' : '');
      const R = 26, C = 2 * Math.PI * R;
      const off = C * (1 - Math.min(1, spent / b));
      const tday = todayStr();
      const left = Math.max(1, TRIP.days.filter((d) => String(d.date) >= tday).length);
      const perDay = Math.max(0, Math.round((b - spent) / left));
      return '<div class="card v8-budget-ring ' + cls + '" id="v8-budget-ring" role="button" tabindex="0">' +
        '<div class="br-svg"><svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">' +
        '<circle cx="32" cy="32" r="' + R + '" fill="none" stroke="var(--surface-2)" stroke-width="7"/>' +
        '<circle cx="32" cy="32" r="' + R + '" fill="none" stroke="var(--br-color)" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 32 32)"/></svg>' +
        '<div class="br-num"><b>' + pct + '%</b></div></div>' +
        '<div class="br-txt"><b>' + (over ? '预算超支' : '预算进度') + '</b>' +
        '<span>已花 <b>' + money(spent) + '</b> / 预算 <b>' + money(b) + '</b></span>' +
        '<span class="' + (over ? 'br-over-t' : '') + '">' + (over ? '已超支 ' : '剩余 ') + '<b>' + money(Math.abs(b - spent)) + '</b>' + (over ? '' : ' · 剩 ' + left + ' 天 · 每天 ≤ ' + money(perDay)) + '</span></div>' +
        '</div>';
    })();
    const migration=localStorage.getItem('travel-app-migration-notice');
    views.overview.innerHTML =
      (migration?'<section id="v7-migration" role="status"><strong>旧版记录已迁入</strong><p>请核对行程、账单和清单，建议保存新版备份。</p><button class="v7-btn-primary" id="v7-migration-export">导出全部备份</button> <button class="bk-tick" id="v7-migration-dismiss">已核对</button></section>':'') +
      (tdIdx >= 0 ? renderTodayCard(tdIdx) : '') +
      budgetRingHtml +
      healthCardHtml(health) +
      '<div id="wx-live"></div>' +
      strip +
      renderChecklist() +
      '<div class="card v7-ai-panel" id="ai-chat-panel"></div>';
    renderTodayChat(todayChat(TRIP));

    renderLiveWeather();
    bindListCard(views.overview);
    const brCard = $('#v8-budget-ring');
    if (brCard) {
      const goBudget = () => switchTab('budget');
      brCard.addEventListener('click', goBudget);
      brCard.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goBudget(); } });
    }
    bindHealthCard(health);
    $('#v7-migration-export')?.addEventListener('click',exportAllBackup);
    $('#v7-migration-dismiss')?.addEventListener('click',()=>{
      localStorage.removeItem('travel-app-migration-notice');$('#v7-migration')?.remove();
    });
    const todayOpen = $('#today-open');
    if (todayOpen) todayOpen.addEventListener('click', () => { state.dayIdx = todayDayIdx(); switchTab('schedule'); });
    bindImport();
    bindChecklist();
    syncBadge();
  }

  // ── 日程 ─────────────────────────────────────
  function openAddStopSheet(dayI) {
    const old = document.getElementById('v7-addstop-mask'); if (old) old.parentNode.removeChild(old);
    const wrap = document.createElement('div'); wrap.id = 'v7-addstop-mask'; wrap.className = 'v7-sheet-mask';
    wrap.innerHTML = '<div class="v7-sheet" role="dialog"><div class="v7-sheet-h"></div><div class="v7-sheet-title">加一站</div><div class="v7-sheet-sub">D' + (dayI + 1) + ' ' + TRIP.days[dayI].date.slice(5) + ' · 选一种方式</div><div class="v7-opts">' +
      '<button type="button" class="v7-opt" data-act="manual">' + v7icon('plus', 'ic-18') + '<span class="v7-opt-t">手动添加</span><span class="v7-opt-s">填站名 · 时间 · 停留</span></button>' +
      '<button type="button" class="v7-opt" data-act="quick">' + v7icon('sparkle', 'ic-18') + '<span class="v7-opt-t">文字 / 语音快速识别</span><span class="v7-opt-s">一句话 → 自动加站</span></button>' +
      '</div></div>';
    document.body.appendChild(wrap); requestAnimationFrame(() => wrap.classList.add('open'));
    const close = () => { wrap.classList.remove('open'); setTimeout(() => { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 230); };
    wrap.addEventListener('click', (e) => { if (e.target === wrap) close(); });
    wrap.querySelectorAll('.v7-opt').forEach((b) => b.addEventListener('click', () => {
      const act = b.dataset.act; close();
      setTimeout(() => { state.addingDay = dayI; state.quickDay = dayI; state.adding = act === 'manual'; state.quick = act === 'quick'; state.editingKey = null; renderSchedule(); }, 120);
    }));
  }
  // ── v7.1 行程（日程 × 地图 合并页） ──────────────────────────
  function itineraryOrder() {
    const out = []; let seq = 0;
    (TRIP ? TRIP.days : []).forEach((d, di) => {
      const arr = (d.stops || []).map((st, si) => ({ st: st, si: si, t: st.arrive_at ? toMin(st.arrive_at) : 1440 }));
      arr.sort((a, b) => (a.t - b.t) || (a.si - b.si));
      arr.forEach((x) => { seq += 1; out.push({ di: di, si: x.si, st: x.st, n: seq }); });
    });
    return out;
  }

  // ── v8.2 · AI 一键重排当天行程 ─────────────────────────
  function dayBrief(i) {
    const d = TRIP.days[i];
    const stops = (d.stops || []).map((s, k) => ({ no: k + 1, at: s.arrive_at || '', name: s.name, dur: s.duration_min || 0, adv: s.advance_days != null ? '提前' + s.advance_days + '天' : '' }));
    let wxTxt = '无天气数据';
    try {
      const lw = state.liveWx;
      if (lw && Array.isArray(lw.days)) { const h = lw.days.find((x) => x.date === d.date); if (h) { const wm = WX_CODES[h.code] || ['', '']; wxTxt = wm[1] + wm[0] + ' ' + h.tmin + '~' + h.tmax + '℃' + (h.rain != null && h.rain >= 40 ? ' 降雨' + h.rain + '%' : ''); } }
    } catch (e) { /* 忽略 */ }
    return { date: d.date, city: TRIP.geoCityName || '', weather: wxTxt, stops: stops };
  }
  function openReorderSheet() {
    if (!aiReady()) { v7Toast('先到「设置 → AI 助手」配置接口和 Key'); return; }
    if (!(state.dayIdx >= 0)) { v7Toast('先在顶部选一个日期'); return; }
    const i = state.dayIdx;
    const old = document.getElementById('v7-reorder-mask'); if (old) old.parentNode.removeChild(old);
    const wrap = document.createElement('div'); wrap.id = 'v7-reorder-mask'; wrap.className = 'v7-sheet-mask';
    wrap.innerHTML = '<div class="v7-sheet" role="dialog"><div class="v7-sheet-h"></div><div class="v7-sheet-title">AI 重排 D' + (i + 1) + ' 行程</div>' +
      '<div class="v7-opts">' + ['下雨了，换成室内', '今天累了，轻松一点', '多睡两小时再出发', '顺路一点，少走回头路'].map((x, i2) => '<button type="button" class="v7-opt" data-i="' + i2 + '"><span class="v7-opt-t">' + x + '</span></button>').join('') + '</div>' +
      '<textarea id="v7-reorder-q" class="note-box" rows="2" placeholder="或自己说：如「下午 3 点前结束，晚上不加项目」"></textarea>' +
      '<div class="sync-row" style="margin-top:8px"><button class="v7-btn-primary" id="v7-reorder-go">生成新方案</button><button class="bk-tick" id="v7-reorder-close">取消</button></div>' +
      '<div class="m-sub" id="v7-reorder-status" style="margin-top:8px"></div>' +
      '<div id="v7-reorder-preview"></div>' +
      '<div class="sync-row" id="v7-reorder-actions" style="display:none;margin-top:8px"><button class="v7-btn-primary" id="v7-reorder-apply">采纳新方案</button><button class="bk-tick" id="v7-reorder-discard">放弃</button></div></div>';
    document.body.appendChild(wrap); requestAnimationFrame(() => wrap.classList.add('open'));
    const close = () => { wrap.classList.remove('open'); setTimeout(() => { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 230); };
    wrap.addEventListener('click', (e) => { if (e.target === wrap) close(); });
    $('#v7-reorder-close')?.addEventListener('click', close);
    const presets = ['下雨了，换成室内，注意门票和闭馆时间', '今天节奏放慢，减少项目、每站多留时间', '上午顺延 2 小时出发，整体往后挪', '按地理顺路重排，减少折返'];
    wrap.querySelectorAll('.v7-opt').forEach((b) => b.addEventListener('click', () => { const q = $('#v7-reorder-q'); if (q) q.value = presets[Number(b.dataset.i)] || ''; }));
    $('#v7-reorder-go')?.addEventListener('click', async () => {
      const stEl = $('#v7-reorder-status'), pv = $('#v7-reorder-preview'), acts = $('#v7-reorder-actions');
      const q = ($('#v7-reorder-q').value || '').trim();
      if (!q) { v7Toast('先说一句要改什么'); return; }
      stEl.textContent = 'AI 正在重排…'; pv.innerHTML = ''; acts.style.display = 'none';
      try {
        const out = await aiChat([
          { role: 'system', content: '你是行程重排助手。把当天行程重排成「一天一行」标准格式：行首写 D1，同一天各站写在同一行、用空格分隔，每站格式「HH:MM 站名（备注可空）」。要求：①保留用户列出的全部站点名，一个不删 ②时间为 5 分钟倍数、顺序合理 ③考虑用户要求和天气 ④只输出这一行，不要解释。' },
          { role: 'user', content: '用户要求：' + q + '\n当天信息：' + JSON.stringify(dayBrief(i)) }], { max_tokens: 800, temperature: 0.3, anchor: $('#v7-reorder-go') });
        const items = parseDayText(String(out || ''));
        if (!items || !items.length) throw Error('AI 结果无法解析，请重试');
        const names0 = (TRIP.days[i].stops || []).map((s) => s.name);
        const names1 = items.map((s) => s.name);
        const missed = names0.filter((n) => names1.indexOf(n) < 0);
        if (missed.length) throw Error('AI 结果漏掉了站点：' + missed.join('、') + '，请重试');
        window.__reorderItems = items;
        pv.innerHTML = '<div class="m-sub">新方案（' + items.length + ' 站）：</div><div class="v7-reorder-list">' + items.map((s, k) => '<div class="v7-reorder-row"><b>' + (k + 1) + '</b><span>' + (s.time || '').slice(0, 5) + '</span><span>' + esc(s.name) + '</span></div>').join('') + '</div>';
        stEl.textContent = ''; acts.style.display = '';
      } catch (e) { stEl.textContent = '重排失败 · ' + e.message; }
    });
    $('#v7-reorder-apply')?.addEventListener('click', () => {
      const items = window.__reorderItems; if (!items) return;
      pushUndo('AI 重排行程');
      const d = TRIP.days[i];
      const oldStops = (d.stops || []).slice();
      d.stops = items.map((it) => {
        const o = oldStops.find((x) => x.name === it.name) || {};
        const ns = { name: it.name, arrive_at: it.time || '09:00', duration_min: o.duration_min || 45, ticket: o.ticket || { required: false } };
        if (o.geo) ns.geo = o.geo; if (o.geoApprox) ns.geoApprox = o.geoApprox;
        if (o.advance_days != null) ns.advance_days = o.advance_days; if (o.poi) ns.poi = o.poi;
        return ns;
      });
      d.legs = d.stops.map((s2, k2) => ({ from: s2.name, to: (d.stops[k2 + 1] || {}).name || '', mode: '步行 / 待定', minutes: 0 }));
      tripsSave(); state.editingKey = null; renderSchedule(); renderOverview();
      v7Snack('已按 AI 重排，点此撤销', undo);
      window.__reorderItems = null; close();
    });
    $('#v7-reorder-discard')?.addEventListener('click', () => { window.__reorderItems = null; close(); });
  }
  // Keep just the current trip's data per view. Repeated renders share an
  // in-flight read; a late result can never paint over another trip.
  const viewReads = new Map();
  function invalidateViewData(view) {
    const slot = viewReads.get(view);
    if (!slot) return;
    slot.dirty = true;
  }
  Store.onKvChange(key => {
    if (!TRIP) return;
    if (key === 'travel-app-journal-' + TRIP.name) invalidateViewData(views.record);
    if (key === 'travel-app-health-' + TRIP.name) invalidateViewData(views.overview);
    if (key === photoIdxKey(TRIP.name) || key === 'travel-app-guide-cache') invalidateViewData(views.schedule);
  });
  // The business storage facade does not enumerate native localStorage keys.
  // Kick off the same idempotent import even on an offline cold start.
  async function migrateLegacyKv() {
    const native = window.localStorage, keys = [];
    for (let i = 0; i < native.length; i++) {
      const key = native.key(i);
      if (/^travel-app-(guide-cache$|health-|journal-|photo-idx-)/.test(key)) keys.push(key);
    }
    for (const key of keys) {
      try { await Store.kvGet(key); } catch (_) { /* readObject retains the legacy fallback */ }
    }
  }
  function withTripData(view, load, paint) {
    const owner = TRIP;
    if (!owner) return;
    const name = owner.name;
    const prior = viewReads.get(view);
    if (prior && prior.owner === owner && prior.name === name && (!prior.ready || !prior.dirty)) {
      if (prior.ready) return paint(prior.value);
      return prior.pending;
    }
    const slot = {owner, name};
    viewReads.set(view, slot);
    if (prior && (prior.owner !== owner || prior.name !== name)) view.replaceChildren();
    slot.pending = load(name).then(value => {
      if (viewReads.get(view) !== slot || TRIP !== owner || owner.name !== name) {
        if (viewReads.get(view) === slot) viewReads.delete(view);
        return;
      }
      if (slot.dirty) {
        viewReads.delete(view);
        return withTripData(view, load, paint);
      }
      slot.value = value;
      slot.ready = true;
      try { paint(value); }
      catch (error) {
        // Do not strand an active, empty page if its initial asynchronous paint fails.
        if (view.classList.contains('active') && !view.childElementCount) switchTab('trips', true);
        throw error;
      }
    });
    return slot.pending;
  }
  async function readObject(key) {
    try {
      const value = await Store.kvGet(key);
      if (value && typeof value === 'object' && !Array.isArray(value)) return value;
    } catch (_) { /* 忽略 */ }
    // v9.0.0 · DSH 修正：kv 无值时从旧 localStorage 迁移一次（8.4.0 及更早数据不丢）
    try {
      const legacy = localStorage.getItem(key);
      if (legacy != null) {
        const v = JSON.parse(legacy);
        if (v && typeof v === 'object' && !Array.isArray(v)) { try { Store.kvSet(key, v); } catch (_) { /* 忽略 */ } return v; }
      }
    } catch (_) { /* 忽略 */ }
    return {};
  }
  async function saveObject(key, value) {
    try { await Store.kvSet(key, value); }
    catch (_) {
      if (key.startsWith('travel-app-health-') || key.startsWith('travel-app-journal-'))
        alert('日记或体检未能保存，本次修改不会进入备份。请检查存储空间并重试。');
    }
  }

  // ── v8.2 · 出发前体检 ─────────────────────────────────
  async function healthGet(name) {
    const def = { at: '', note: '', list: ['车票/机票', '酒店订单', '证件', '景点预约', '疫苗', '保险', '常用药/装备'].map((n) => ({ name: n, done: false, why: '' })) };
    const raw = await readObject('travel-app-health-' + name);
    return Array.isArray(raw.list) ? raw : def;
  }
  function healthSave(name, h) { return saveObject('travel-app-health-' + name, h); }
  // ── 8.4.0 · 合规：同意门禁 ─────────────────────────
  function consented() { try { return localStorage.getItem('travel-app-consent') === '1'; } catch (e) { return false; } }
  function showConsent() {
    const m = document.getElementById('consent-mask');
    if (!m || m.dataset.done) return;
    m.style.display = '';
    requestAnimationFrame(() => m.classList.add('open'));
    const agree = document.getElementById('consent-agree'), decline = document.getElementById('consent-decline');
    if (agree) agree.onclick = () => {
      try { localStorage.setItem('travel-app-consent', '1'); } catch (e) { /* 忽略 */ }
      m.classList.remove('open'); setTimeout(() => { m.style.display = 'none'; }, 230);
      if (typeof window.__deferredNet === 'function') { try { window.__deferredNet(); } catch (e) { /* 忽略 */ } window.__deferredNet = null; }
    };
    if (decline) decline.onclick = () => {
      if (window.AndroidApp && AndroidApp.exitApp) { AndroidApp.exitApp(); return; }
      m.innerHTML = '<div class="v7-sheet"><div class="v7-sheet-h"></div><div class="v7-sheet-title">需要同意后才能使用</div><p>不同意将无法继续使用逐站。</p></div>';
    };
    m.dataset.done = '1';
  }
  async function wipeLocalData() {
    if (wiping) return;
    wiping = true;
    const status = document.createElement('div');
    status.setAttribute('role', 'alert');
    status.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:grid;place-content:center;padding:24px;background:var(--bg);color:var(--ink)';
    status.textContent = '正在清空本机数据…';
    for (const el of document.body.children) el.inert = true;
    document.body.appendChild(status);
    function dropDatabase(name) {
      return new Promise((resolve, reject) => {
        const req = window.indexedDB.deleteDatabase(name);
        req.onblocked = () => { status.textContent = '数据正在使用，请关闭其他逐站页面，清空会自动继续。'; };
        req.onerror = () => reject(req.error);
        req.onsuccess = () => resolve();
      });
    }
    try {
      const native = window.localStorage; // 同名局部变量是 Core.storage，不能对它调用 clear()
      Store.beginWipe();
      await dropDatabase('zhuzhan-v8');
      await dropDatabase(TILE_DB);
      if (window.AndroidApp?.clearLocalSettings) {
        if (!AndroidApp.clearLocalSettings()) throw Error('原生设置清除失败');
      } else {
        window.AndroidApp?.cancelReminders?.();
        window.AndroidApp?.aiClear?.();
      }
      // 最后同步移除逐站的业务封装、旧键、同意记录和设置，保留同源其他应用的键。
      const keys = [];
      for (let i = 0; i < native.length; i++) {
        const key = native.key(i);
        if (key?.startsWith('travel-app-')) keys.push(key);
      }
      keys.forEach(key => native.removeItem(key));
      location.reload();
    } catch (_) {
      status.textContent = '清空未完成，部分数据可能已删除。请重新打开逐站后重试。';
      const retry = document.createElement('button');
      retry.className = 'v7-btn-primary';
      retry.textContent = '重新打开';
      retry.onclick = () => location.reload();
      status.appendChild(retry);
    }
  }
  // 照片原图和索引分开存入 IndexedDB
  function photoIdxKey(name) { return 'travel-app-photo-idx-' + name; }
  function photoIdx(name) { return readObject(photoIdxKey(name)); }
  function photoIdxSave(name, idx) { return Store.kvSet(photoIdxKey(name), idx); }
  // Serialize index mutations, including overlapping imports and deletes.
  let photoWrites = Promise.resolve();
  function updatePhotoIdx(name, change) {
    const job = photoWrites.then(async () => {
      const idx = await Store.kvGet(photoIdxKey(name)) || {};
      change(idx);
      await photoIdxSave(name, idx);
    });
    photoWrites = job.catch(() => {});
    return job;
  }
  function photoTk(di, si) { return TRIP.name + '|' + di + '-' + si; }
  function photoCount(idx, di, si) { const arr = idx[photoTk(di, si)] || []; return arr.length; }
  function resizeImage(file, max, q) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          let w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
          if (Math.max(w, h) > max) { const r = max / Math.max(w, h); w = Math.round(w * r); h = Math.round(h * r); }
          const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
          cv.getContext('2d').drawImage(img, 0, 0, w, h);
          cv.toBlob((b) => { URL.revokeObjectURL(url); b ? resolve({ blob: b, w: w, h: h }) : reject(new Error('图片压缩失败')); }, 'image/jpeg', q || 0.75);
        } catch (e) { URL.revokeObjectURL(url); reject(e); }
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('图片读取失败')); };
      img.src = url;
    });
  }
  function photoAddFiles(di, si, files) {
    const name = TRIP.name, tk = name + '|' + di + '-' + si;
    const arr = [];
    const jobs = [];
    for (const f of files) {
      jobs.push(resizeImage(f, 1600, 0.75).then((r) => {
        const id = tk + '|' + Date.now() + '_' + Math.random().toString(36).slice(2);
        return Store.put({ id: id, tk: tk, trip: name, key: di + '-' + si, name: (f.name || '').slice(0, 80), at: Date.now(), w: r.w, h: r.h, blob: r.blob }).then(() => { arr.push(id); });
      }));
    }
    return Promise.all(jobs).then(() => updatePhotoIdx(name, idx => {
      idx[tk] = (idx[tk] || []).concat(arr);
    }));
  }
  function openPhotoViewer(id) {
    Store.get(id).then((rec) => {
      if (!rec || !rec.blob) { v7Toast('照片读取失败'); return; }
      const mask = document.createElement('div'); mask.className = 'v7-sheet-mask'; mask.id = 'v7-photo-mask';
      const url = URL.createObjectURL(rec.blob);
      mask.innerHTML = '<div class="v7-sheet v7-photo-sheet" role="dialog"><div class="v7-sheet-h"></div><div class="v7-sheet-title">' + esc(rec.name || '照片') + '</div>' +
        '<img class="v7-photo-img" src="' + url + '" alt="照片">' +
        '<div class="sync-row" style="margin-top:10px"><button class="bk-tick" id="v7-photo-del">删除这张</button><button class="v7-btn-primary" id="v7-photo-close">关闭</button></div></div>';
      document.body.appendChild(mask); requestAnimationFrame(() => mask.classList.add('open'));
      const close = () => { URL.revokeObjectURL(url); mask.classList.remove('open'); setTimeout(() => { if (mask.parentNode) mask.parentNode.removeChild(mask); }, 230); };
      mask.addEventListener('click', (e) => { if (e.target === mask) close(); });
      $('#v7-photo-close')?.addEventListener('click', close);
      $('#v7-photo-del')?.addEventListener('click', () => {
        if (!confirm('删除这张照片？')) return;
        const name = rec.trip || TRIP.name, tk = rec.tk || '';
        Store.del(id).then(() => updatePhotoIdx(name, idx => {
          if (idx[tk]) idx[tk] = idx[tk].filter(x => x !== id);
        })).then(() => {
          close(); if (TRIP?.name === name) renderSchedule();
        }).catch(() => v7Toast('删除失败'));
      });
    }).catch(() => v7Toast('照片读取失败'));
  }
  const lazyPhotos = lowEnd && window.IntersectionObserver ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      lazyPhotos.unobserve(entry.target);
      loadThumb(entry.target);
    }
  }) : null;
  function loadThumb(img) {
    const id = img.dataset.photoId;
    Store.get(id).then(rec => {
      if (!img.isConnected) return;
      if (!rec?.blob) {
        const box = img.parentElement;
        img.remove();
        if (box && !box.querySelector('.photo-missing')) {
          const hint = document.createElement('span');
          hint.className = 'm-sub photo-missing';
          hint.textContent = '部分照片仅有索引，请另行添加原图。';
          box.appendChild(hint);
        }
        return;
      }
      const url = URL.createObjectURL(rec.blob);
      img.onload = img.onerror = () => URL.revokeObjectURL(url);
      img.src = url;
    }).catch(() => img.remove());
  }
  async function renderPhotoThumbs(rootEl) {
    if (!TRIP) return;
    const name = TRIP.name;
    const boxes = rootEl ? rootEl.querySelectorAll('.ep-photos') : document.querySelectorAll('.ep-photos');
    if (!boxes.length) return;
    const slot = viewReads.get(views.schedule);
    const idx = slot?.ready && !slot.dirty && slot.name === name ? slot.value : await photoIdx(name);
    if (TRIP?.name !== name) return;
    boxes.forEach((box) => {
      if (!box.isConnected || box.dataset.rendered) return;
      const di = Number(box.dataset.day), si = Number(box.dataset.stop);
      const tk = name + '|' + di + '-' + si;
      const arr = idx[tk] || [];
      box.dataset.rendered = '1';
      if (!arr.length) { box.innerHTML = '<span class="m-sub">还没有照片——点上方「相片」选择。</span>'; return; }
      box.innerHTML = '';
      arr.slice().reverse().forEach((id) => {
        const img = document.createElement('img');
        img.className = 'ep-photo-thumb'; img.alt = '照片'; img.dataset.photoId = id;
        if (lowEnd) { img.loading = 'lazy'; img.decoding = 'async'; }
        box.appendChild(img);
        if (lazyPhotos) lazyPhotos.observe(img); else loadThumb(img);
      });
    });
  }
  // ── v8.3 · 旅行日记 ────────────────────────────────────
  function journalGet(name) { return readObject('travel-app-journal-' + name); }
  function journalSave(name, j) { return saveObject('travel-app-journal-' + name, j); }
  // ── v8.3 · 足迹地图 ──────────────────────────────────
  function openFootMap() {
    const pts = [];
    tripsData.items.forEach((t, ti) => {
      let geo = null, sourceStop = null;
      if (t.geoCity && isFinite(Number(t.geoCity.lat)) && isFinite(Number(t.geoCity.lng))) geo = t.geoCity.lng + ',' + t.geoCity.lat;
      if (!geo) { for (const d of t.days || []) for (const s of d.stops || []) if (s.geo) { sourceStop = s; geo = String(s.geo).split(',').slice(0, 2).join(','); break; } if (!geo) return; }
      pts.push({ trip: t, ti: ti, geo: geo, sourceStop });
    });
    if (!pts.length) { v7Toast('行程还没有坐标——先到「行程」页自动定位'); return; }
    const mask = document.createElement('div'); mask.className = 'v7-sheet-mask'; mask.id = 'v7-foot-mask';
    mask.innerHTML = '<div class="v7-sheet v7-foot-sheet" role="dialog"><div class="v7-sheet-h"></div><div class="v7-sheet-title">足迹地图<span class="hint">' + pts.length + ' 段行程</span></div><div id="foot-map"></div><button class="v7-btn-primary" id="v7-foot-close" style="margin-top:10px">关闭</button></div>';
    document.body.appendChild(mask); requestAnimationFrame(() => mask.classList.add('open'));
    const close = () => { try { if (window.__footMap) { window.__footMap.remove(); window.__footMap = null; } } catch (e) { /* 忽略 */ } mask.classList.remove('open'); setTimeout(() => { if (mask.parentNode) mask.parentNode.removeChild(mask); }, 230); };
    mask.addEventListener('click', (e) => { if (e.target === mask) close(); });
    $('#v7-foot-close')?.addEventListener('click', close);
    setTimeout(() => {
      const box = document.getElementById('foot-map'); if (!box) return;
      try {
        const map = L.map(box, { ...MapKit.mapOptions, center: [35, 105], zoom: 4, zoomControl: false });
        window.__footMap = map;
        // Leaflet takes a template string; resolve the configured source per tile.
        const footTiles = L.tileLayer('', { subdomains: 'abc', maxZoom: 18, attribution: MapKit.tileAttribution() });
        MapKit.addLabelLayer(map);
        footTiles.getTileUrl = coords => MapKit.tileUrl(coords.z, coords.x, coords.y);
        footTiles.addTo(map);
        const marks = [];
        pts.forEach((p) => {
          const parts = String(p.geo).split(',');
          const lng = Number(parts[0]), lat = Number(parts[1]);
          if (!isFinite(lat) || !isFinite(lng)) return;
          const ic = L.divIcon({ className: 'v7-foot-mk', html: '<span>' + (p.ti + 1) + '</span>', iconSize: [26, 26], iconAnchor: [13, 13] });
          const point = MapKit.stopProjector(p.trip)(p.sourceStop, lat, lng);
          const m = L.marker(point, { icon: ic }).addTo(map);
          m.bindPopup('<b>' + esc(p.trip.name) + '</b><br>' + (p.trip.days || []).length + ' 天 · ' + (p.trip.days || []).reduce((a, d) => a + (d.stops || []).length, 0) + ' 站');
          marks.push(point);
        });
        if (marks.length > 1) map.fitBounds(marks, { padding: [24, 24], ...(lowEnd ? {animate:false} : {}) }); else if (marks.length === 1) map.setView(marks[0], 10, lowEnd ? {animate:false} : undefined);
        setTimeout(() => { try { map.invalidateSize(); } catch (e) { /* 忽略 */ } }, 300);
      } catch (e) { box.innerHTML = '<div class="m-empty">地图初始化失败</div>'; }
    }, 250);
  }
  // ── v8.3 · 行程长图（Canvas 导出 PNG） ──────────────
  function makeLongImage() {
    if (!TRIP) { v7Toast('先选一个行程'); return; }
    const W = 750, pad = 40;
    const days = TRIP.days || [];
    const exps = Array.isArray(state.exp) ? state.exp : [];
    const spent = exps.reduce((a, x) => a + (Number(x.amt) || 0), 0);
    const b = budgetTotalCents();
    const H = 150 + days.length * 66 + 70;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#0f766e'; g.fillRect(0, 0, W, 8);
    g.fillStyle = '#111827'; g.font = 'bold 30px sans-serif'; g.fillText(String(TRIP.name || '行程').slice(0, 26), pad, 58);
    g.fillStyle = '#6b7280'; g.font = '18px sans-serif';
    const d0 = days[0] && days[0].date, d1 = days[days.length - 1] && days[days.length - 1].date;
    g.fillText((d0 || '') + ' → ' + (d1 || '') + ' · ' + days.length + ' 天', pad, 90);
    let y = 132;
    days.forEach((d, di) => {
      g.fillStyle = '#0f766e'; g.font = 'bold 17px sans-serif';
      g.fillText('D' + (di + 1) + ' · ' + String(d.date || '').slice(5), pad, y);
      g.font = '15px sans-serif'; g.fillStyle = '#1f2937';
      const line = (d.stops || []).map((s) => (s.arrive_at || '').slice(0, 5) + ' ' + s.name).join(' ｜ ');
      const segs = String(line).match(/.{1,44}/g) || [];
      segs.slice(0, 2).forEach((seg, k) => { g.fillText(seg, pad + 76, y + (k === 0 ? 20 : 38)); });
      y += 66;
    });
    g.fillStyle = '#0f766e'; g.fillRect(pad, y - 22, W - pad * 2, 3);
    g.fillStyle = '#111827'; g.font = 'bold 18px sans-serif';
    const totalStops = days.reduce((a, d) => a + (d.stops || []).length, 0);
    g.fillText('共 ' + totalStops + ' 站 · 已花 ¥' + spent.toFixed(2) + (b != null ? ' / 预算 ¥' + (b / 100).toFixed(2) : ''), pad, y + 16);
    g.fillStyle = '#9ca3af'; g.font = '13px sans-serif';
    g.fillText('由 逐站 生成 · ' + new Date().toLocaleString(), pad, y + 42);
    cv.toBlob((blob) => {
      if (!blob) { v7Toast('图片生成失败'); return; }
      const fr = new FileReader();
      fr.onload = () => {
        const b64 = String(fr.result || '').split(',')[1] || '';
        if (window.AndroidApp && AndroidApp.saveImage) { AndroidApp.saveImage('逐站-长图-' + String(TRIP.name).slice(0, 20) + '.png', b64); v7Toast('正在保存长图…'); }
        else { const a = document.createElement('a'); a.href = fr.result; a.download = '逐站-长图.png'; a.click(); }
      };
      fr.readAsDataURL(blob);
    }, 'image/png');
  }
  // ── v8.3 · 旅行回忆册（单文件 HTML，照片内嵌 base64） ──
  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(String(fr.result || ''));
      fr.onerror = () => reject(new Error('读取失败'));
      fr.readAsDataURL(blob);
    });
  }
  function makeAlbum() {
    if (!TRIP) { v7Toast('先选一个行程'); return; }
    const name = TRIP.name;
    v7Toast('正在生成回忆册…');
    Store.all().then(async (recs) => {
      const photos = (recs || []).filter((r) => r.trip === name).slice(0, 120);
      const urls = {};
      for (const r of photos) { try { urls[r.id] = await blobToDataUrl(r.blob); } catch (e) { /* 忽略 */ } }
      const byKey = {};
      photos.forEach((r) => { (byKey[r.key] = byKey[r.key] || []).push(r); });
      const journal = await journalGet(name);
      if (TRIP?.name !== name) return;
      const exps = Array.isArray(state.exp) ? state.exp : [];
      const spent = exps.reduce((a, x) => a + (Number(x.amt) || 0), 0);
      const P = [];
      P.push('<!doctype html><html lang="zh"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(name) + ' · 旅行回忆册</title><style>body{font-family:system-ui,sans-serif;max-width:860px;margin:0 auto;padding:20px;color:#111}img{max-width:100%;border-radius:8px}.day{border-top:2px solid #0f766e;padding:10px 0}.ph{display:flex;flex-wrap:wrap;gap:8px}.ph img{width:120px;height:120px;object-fit:cover}li{line-height:1.7}</style></head><body>');
      P.push('<h1>' + esc(name) + '</h1><p>' + esc((TRIP.days && TRIP.days[0] && TRIP.days[0].date) || '') + ' → ' + esc((TRIP.days && TRIP.days[TRIP.days.length - 1] && TRIP.days[TRIP.days.length - 1].date) || '') + ' · ' + (TRIP.days || []).length + ' 天 · 已花 ¥' + spent.toFixed(2) + '</p>');
      (TRIP.days || []).forEach((d, di) => {
        P.push('<div class="day"><h3>D' + (di + 1) + ' · ' + esc(d.date || '') + '</h3><ul>');
        (d.stops || []).forEach((s, si) => {
          P.push('<li>' + esc((s.arrive_at || '').slice(0, 5) + ' ' + s.name) + (state.done[di + '-' + si] ? ' ✓' : '') + '</li>');
          const pk = byKey[di + '-' + si] || [];
          if (pk.length) P.push('<div class="ph">' + pk.map((r) => '<img src="' + (urls[r.id] || '') + '" alt="照片">').join('') + '</div>');
        });
        P.push('</ul></div>');
      });
      const jkeys = Object.keys(journal).sort();
      if (jkeys.length) P.push('<h3>旅行日记</h3><ul>' + jkeys.map((k) => '<li>' + esc(k + '：' + ((journal[k] && journal[k].text) || '')) + '</li>').join('') + '</ul>');
      P.push('</body></html>');
      saveDownload(P.join('\\n'), '逐站-回忆册-' + name.slice(0, 20) + '.html');
      v7Toast('回忆册已生成');
    }).catch((e) => v7Toast('回忆册生成失败 · ' + e.message));
  }
  function bindHealthCard(health) {
    const owner = TRIP, ownerName = owner.name;
    const hc = $('#v8-health-card');
    if (hc) {
      hc.querySelectorAll('.v8-health-row input').forEach((inp) => inp.addEventListener('change', async () => {
        const h = health; const it = h.list[Number(inp.dataset.k)];
        if (it) {
          it.done = inp.checked;
          const row = inp.closest('.v8-health-row');
          if (row) { row.classList.toggle('done', it.done); const nm = row.querySelector('.v8-health-name'); if (nm) nm.classList.toggle('v8-health-done', it.done); }
          try {
            const done = h.list.filter((x) => x.done).length, total = h.list.length;
            const t = hc.querySelector('#health-prog-t'); if (t) t.textContent = done + ' / ' + total + ' 已完成';
            const f = hc.querySelector('#health-prog-fill'); if (f) f.style.width = (total ? Math.round(done / total * 100) : 0) + '%';
          } catch (e2) { /* 忽略 */ }
          await healthSave(ownerName, h);
        }
      }));
      const hg = $('#health-gen');
      if (hg) hg.addEventListener('click', async () => {
        if (!aiReady()) { v7Toast('先到「设置 → AI 助手」配置接口和 Key'); return; }
        const note = $('#health-note'); if (note) note.textContent = 'AI 正在检查…';
        try {
          const brief = { name: TRIP.name, dates: (TRIP.days || []).map((d) => d.date), city: TRIP.geoCityName || tripCityName(TRIP) || '', party: (TRIP.budget || {}).party_size || 1, stops: (TRIP.days || []).slice(0, 14).map((d) => (d.stops || []).map((s) => s.name + (s.advance_days != null ? '(提前' + s.advance_days + '天)' : '')).join('、')).join(' | ') };
          const out = await aiChat([
            { role: 'system', content: '你是出行检查助手。根据行程列出出发前需要办理/携带的 5~8 项清单。只输出 JSON 数组：[{"name":"事项","why":"一句话原因"}]，不要解释。' },
            { role: 'user', content: JSON.stringify(brief).slice(0, 6000) }], { max_tokens: 500, temperature: 0.2, anchor: hg });
          const arr = JSON.parse(String(out || '').replace(/```json|```/g, '').trim());
          if (!Array.isArray(arr) || !arr.length) throw Error('AI 未返回清单');
          if (TRIP !== owner || owner.name !== ownerName) return;
          const h = health;
          const oldDone = Object.create(null); h.list.forEach((it) => { oldDone[it.name] = it.done; });
          h.list = arr.slice(0, 10).map((it) => ({ name: String(it.name || '').slice(0, 60), why: String(it.why || '').slice(0, 120), done: !!oldDone[it.name] }));
          h.at = new Date().toLocaleString(); h.note = 'AI 生成 · 出发前请逐项确认';
          await healthSave(ownerName, h);
          if (hc.isConnected && TRIP === owner && owner.name === ownerName) {
            hc.outerHTML = healthCardHtml(h);
            bindHealthCard(h);
          }
        } catch (e) { if (TRIP !== owner || owner.name !== ownerName) return; const note = $('#health-note'); if (note) note.textContent = 'AI 检查失败 · ' + e.message; }
      });
    }
  }
  function healthCardHtml(h) {
    const t = TRIP; if (!t) return '';
    const tday = todayStr();
    if (!(t.days || []).some((d) => String(d.date) >= tday)) return '';
    const doneN = h.list.filter((x) => x.done).length; const totalN = h.list.length; const pct = totalN ? Math.round(doneN / totalN * 100) : 0;
    const rows = h.list.map((it, k) => '<label class="v8-health-row' + (it.done ? ' done' : '') + '"><input type="checkbox" data-k="' + k + '"' + (it.done ? ' checked' : '') + '><span class="v8-health-txt"><span class="v8-health-name' + (it.done ? ' v8-health-done' : '') + '">' + esc(it.name) + '</span>' + (it.why ? '<small>' + esc(it.why) + '</small>' : '') + '</span></label>').join('');
    const last = h.at ? (' · 上次 AI 检查 ' + esc(String(h.at).slice(5, 16))) : '';
    return '<div class="card" id="v8-health-card"><h2>出发前体检<span class="hint">' + h.list.length + ' 项' + last + '</span><button type="button" class="bk-tick ai-mini" id="health-gen">AI 检查</button></h2><div class="v8-health-prog"><div class="v8-health-bar"><i id="health-prog-fill" style="width:' + pct + '%"></i></div><span class="v8-health-prog-t" id="health-prog-t">' + doneN + ' / ' + totalN + ' 已完成</span></div>' + rows + '<div class="m-sub" id="health-note" style="margin-top:8px">' + esc(h.note || '票/酒店/证件/预约/保险，出发前逐项确认。') + '</div></div>';
  }
  function renderSchedule() {
    return withTripData(views.schedule, photoIdx, paintSchedule);
  }
  function paintSchedule(index) {
    if (!TRIP) return;
    const dayIdx = (typeof state.dayIdx === 'number') ? state.dayIdx : -1;
    const today = todayStr();
    const owner = TRIP;
    let order = itineraryOrder();
    const spentAt = new Map();
    for (const exp of readExpFor(TRIP.name)) {
      if (exp.placeRef) spentAt.set(exp.placeRef, (spentAt.get(exp.placeRef) || 0) + (Number(exp.amt) || 0));
    }
    const chips = '<div class="day-chips">' +
      '<button class="day-chip' + (dayIdx < 0 ? ' active' : '') + '" data-day="-1">全部</button>' +
      TRIP.days.map((dd, x) => '<button class="day-chip' + (x === dayIdx ? ' active' : '') + '" data-day="' + x + '">D' + (x + 1) + ' ' + dd.date.slice(5) + '</button>').join('') +
      '</div>';

    const buildDay = (i) => {
      const d = TRIP.days[i];
      const list = order.filter((o) => o.di === i);
      const todayD = d.date === today;
      let nowHHMM = null;
      if (todayD) nowHHMM = String(state.now.getHours()).padStart(2, '0') + ':' + String(state.now.getMinutes()).padStart(2, '0');
      let out = '';
      list.forEach((o, idx) => {
        const s = o.si; const st = o.st;
        const isDone = !!state.done[i + '-' + s];
        const nxt = (list[idx + 1] || {}).st;
        const isNow = todayD && nowHHMM && nowHHMM >= (st.arrive_at || '00:00') && (nxt ? nowHHMM < (nxt.arrive_at || '24:00') : true);
        const meta = [];
        if (st.duration_min) meta.push('停留 ' + st.duration_min + ' 分钟');
        if (st.ticket && st.ticket.required) meta.push('<b>需票' + (st.ticket.price != null ? ' ¥' + st.ticket.price : '（价格未记）') + '</b>');
        if (st.last_entry) meta.push('最晚入场 ' + st.last_entry);
        if (st.open_days && !st.open_days.includes(d.weekday)) meta.push('<span class="badge bad">⚠ ' + WEEK[(d.weekday || 0) % 7] + '闭馆</span>');
        if (st.last_entry && toMin(st.arrive_at) >= toMin(st.last_entry)) meta.push('<span class="badge bad">⚠ 已过最晚入场</span>');
        if (st._overnight) meta.push('<span class="badge bad">⚠ 跨天</span>');
        const spentHere = spentAt.get(i + '-' + s) || 0;
        if (spentHere > 0) meta.push('<span class="badge ok">已花 ¥' + spentHere.toFixed(2) + '</span>');
        const count = photoCount(index, i, s);
        if (count > 0) meta.push('<span class="badge ok">相片 ' + count + '</span>');
        if (poiLine(st)) meta.push(poiLine(st));
        const editing = state.editingKey === i + '-' + s;
        out += '<div class="stop' + (isDone ? ' done' : '') + (isNow ? ' now' : '') + '" data-ed="' + i + '-' + s + '" style="animation-delay:' + (idx * 40) + 'ms">' +
          '<div class="row">' +
            '<span class="stop-seq' + (isDone ? ' done' : '') + '">' + o.n + '</span>' +
            '<div class="time">' + fmtTime(st.arrive_at) + '</div>' +
            '<div class="body"><div class="nm">' + esc(st.name) + '</div>' + (meta.length ? '<div class="meta">' + meta.join(' · ') + '</div>' : '') + '</div>' +
            navAnchor(st) +
            '<button class="tick" data-day="' + i + '" data-stop="' + s + '" aria-label="完成">✓</button>' +
          '</div>' + (editing ? editPanelHtml(i, s, index) : '') + '</div>';
        const leg = Core.legAfter(d,s);
        if (leg && leg !== st.toNext) out += '<div class="leg"><span class="lg-ic">→</span><b>' + esc(leg.mode) + '</b> 约 ' + leg.minutes + ' 分钟' + (leg.note ? ' · ' + esc(leg.note) : '') + '</div>';
        if (leg && leg === st.toNext) out += '<div class="leg amap-leg"><span class="lg-ic">→</span><b>' + esc(st.toNext.mode) + '</b> 高德实测约 ' + st.toNext.minutes + ' 分钟' + (st.toNext.km ? ' · ' + st.toNext.km + ' km' : '') + '</div>';
      });
      return out;
    };

    const quickPanel = (function (qi) {
      if (!state.quick) return '';
      return '<div class="edit-panel">' +
        '<textarea id="quick-text" class="note-box" rows="2" style="flex-basis:100%" placeholder="一句话记行程：如「8点去路口吃早餐，九点去一点点喝奶茶，10点到棋牌室打牌」">' + esc(state.quickText || '') + '</textarea>' +
        '<div class="sync-row" style="flex-wrap:wrap; flex-basis:100%">' +
          '<button class="bk-tick" id="quick-mic">语音说</button>' +
          '<label class="hint" style="margin:0">加到</label>' +
          '<button type="button" class="pk-field" id="quick-day-btn"><span id="quick-day-t">D' + (qi + 1) + ' ' + TRIP.days[qi].date.slice(5) + '</span><i class="pk-arrow">▾</i></button>' +
          '<input type="hidden" id="quick-day" value="' + qi + '">' +
          '<label class="hint" style="margin:0"><input type="checkbox" id="quick-ai"> 用 AI 识别</label>' +
          '<label class="hint" style="margin:0"><input type="checkbox" id="quick-replace"> 替换整天</label>' +
          '<button class="bk-tick" id="quick-run">识别并加入</button>' +
        '</div>' +
        '<div class="m-sub" id="quick-result" style="flex-basis:100%"></div>' +
      '</div>';
    })(dayIdx >= 0 ? dayIdx : (typeof state.quickDay === 'number' ? state.quickDay : 0));

    const addingDay = dayIdx >= 0 ? dayIdx : (typeof state.addingDay === 'number' ? state.addingDay : 0);
    const addForm = state.adding ? addStopFormHtml(addingDay) : '';
    const addRow = '<div class="sync-row" style="margin-bottom:12px; flex-wrap:wrap"><button class="v7-btn-primary" id="sched-add">＋ 加一站</button>' + (dayIdx >= 0 ? '<button class="bk-tick" id="sched-ai-reorder">AI 重排这一天</button>' : '') + '</div>';

    const staticHtml = TRIP.mapImage
      ? '<div class="map-static" id="map-static" style="display:none"><img class="map-img" alt="行程地图" src="' + TRIP.mapImage + '"><div class="m-sub" style="margin-top:6px">高德静态地图（GCJ02）· 没网时看这个</div></div>'
      : '';
    let mapOpen = true;
    try { const mv = localStorage.getItem('travel-app-itin-map-open'); if (mv === '0') mapOpen = false; } catch (e) { /* 忽略 */ }
    const mapCard = '<div class="card v7-itin-mapcard" id="itin-map-card">' +
      '<div class="v7-itin-maphead"><h2>行程地图</h2><button type="button" class="v7-itin-toggle" id="itin-map-toggle" aria-label="折叠/展开地图" aria-expanded="' + (mapOpen ? 'true' : 'false') + '">' + v7icon('chev', 'ic-20') + '</button></div>' +
      '<div class="map-wrap' + (mapOpen ? '' : ' collapsed') + '" id="itin-map-body">' +
        '<div class="map-canvas" id="map-canvas"></div>' +
        '<div class="map-floats">' +
          '<button class="map-fab map-fitpill" id="map-fit-trip" aria-label="回到行程" title="回到行程">' + v7icon('map', 'ic-20') + '</button>' +
          '<button class="map-fab" id="map-locate" aria-label="定位我" title="定位我">' + v7icon('pin', 'ic-20') + '</button>' +
          '<button class="map-fab" id="map-offline-dl" aria-label="离线地图" title="离线地图">' + v7icon('download', 'ic-20') + '</button>' +
        '</div>' +
      '</div>' + staticHtml + '</div>';

    let singleCard = '';
    if (dayIdx >= 0) {
      const d = TRIP.days[dayIdx];
      const p = dayProgress(dayIdx);
      const isToday = d.date === today;
      singleCard = '<div class="card">' +
        '<h2>' + d.date + ' · ' + WEEK[(d.weekday || 0) % 7] + (isToday ? ' · 今天' : '') + '<span class="hint">完成 ' + p.done + '/' + p.total + '</span></h2>' +
        '<div class="pbar" style="margin-bottom:12px"><div class="bar"><i style="width:' + p.pct + '%"></i></div><div class="pct">' + p.pct + '%</div></div>' +
        addRow + quickPanel + addForm +
        '<div class="timeline" data-timeline="' + dayIdx + '">' + buildDay(dayIdx) + '</div>' +
      '</div>';
    }
    let allCard = '';
    if (dayIdx < 0) {
      let total = 0; let done = 0;
      TRIP.days.forEach((d, i) => { const p = dayProgress(i); total += p.total; done += p.done; });
      let groups = '';
      TRIP.days.forEach((d, i) => {
        const p = dayProgress(i);
        const isToday = d.date === today;
        groups += '<div class="v7-dayhead"><b>D' + (i + 1) + ' · ' + d.date.slice(5) + ' ' + WEEK[(d.weekday || 0) % 7] + (isToday ? ' · 今天' : '') + '</b><span class="hint">完成 ' + p.done + '/' + p.total + '</span></div>' +
          '<div class="timeline" data-timeline="' + i + '">' + buildDay(i) + '</div>';
      });
      allCard = '<div class="card v7-itin-allcard"><h2>全部行程<span class="hint">' + total + ' 站 · 完成 ' + done + '/' + total + '</span></h2>' + addRow + quickPanel + addForm + groups + '</div>';
    }
    lazyPhotos?.disconnect();
    views.schedule.innerHTML = chips + mapCard + (dayIdx < 0 ? allCard : singleCard);

    const mapToggle = $('#itin-map-toggle');
    if (mapToggle) mapToggle.addEventListener('click', () => {
      const body = $('#itin-map-body'); if (!body) return;
      const willOpen = body.classList.contains('collapsed');
      body.classList.toggle('collapsed', !willOpen);
      mapToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      try { localStorage.setItem('travel-app-itin-map-open', willOpen ? '1' : '0'); } catch (e) { /* 忽略 */ }
      if (willOpen) { try { renderMap(); } catch (e) { /* 忽略 */ } }
    });
    function timeline(i) {
      return views.schedule.querySelector('[data-timeline="' + i + '"]');
    }
    function refreshProgress(i) {
      const p = dayProgress(i);
      const line = timeline(i);
      if (!line) return;
      const summary = '完成 ' + p.done + '/' + p.total;
      if (dayIdx < 0) {
        line.previousElementSibling.querySelector('.hint').textContent = summary;
        const all = tripDone();
        line.parentNode.querySelector('h2 .hint').textContent = all.total + ' 站 · 完成 ' + all.done + '/' + all.total;
      } else {
        const card = line.parentNode;
        card.querySelector('h2 .hint').textContent = summary;
        card.querySelector('.pbar i').style.width = p.pct + '%';
        card.querySelector('.pbar .pct').textContent = p.pct + '%';
      }
    }
    function refreshDay(i, timing = false) {
      const line = timeline(i);
      if (!line || TRIP !== owner || state.dayIdx !== dayIdx) return;
      if (timing) {
        const next = itineraryOrder();
        const changed = next.some((o,k) => o.di !== order[k]?.di || o.si !== order[k]?.si);
        order = next;
        if (changed) renderMap();
        else if (window.__itinMap === markerMap) {
          for (const o of order) {
            if (o.di !== i) continue;
            const marker = stopMarkers.get(i + '-' + o.si);
            if (marker) marker.setPopupContent(stopPopup(o.n, o.st));
          }
        }
      }
      line.querySelectorAll('.ep-photo-thumb').forEach(img => lazyPhotos?.unobserve(img));
      line.innerHTML = buildDay(i);
      if (state.editingKey) renderPhotoThumbs(line);
    }
    async function refreshDayPhotos(i) {
      const latest = await photoIdx(owner.name);
      if (TRIP !== owner || !timeline(i) || state.dayIdx !== dayIdx) return;
      index = latest;
      refreshDay(i);
    }
    delegate(views.schedule, 'click', {
      '.day-chip': el => { state.dayIdx = Number(el.dataset.day); renderSchedule(); },
      '.tick': (el, ev) => {
        ev.stopPropagation();
        const key = el.dataset.day + '-' + el.dataset.stop;
        const done = state.done[key] = !state.done[key];
        saveDone(); buzz();
        const row = el.closest('.stop');
        row.classList.toggle('done', done);
        row.querySelector('.stop-seq').classList.toggle('done', done);
        refreshProgress(Number(el.dataset.day));
        if (window.__itinMap === markerMap) stopMarkers.get(key)?.getElement()?.querySelector('.v7-num-mk')?.classList.toggle('done', done);
      },
      '.stop[data-ed]': (el, ev) => {
        if (ev.target.closest('button,a,input,textarea,select,.edit-panel')) return;
        const key = el.dataset.ed;
        const old = views.schedule.querySelector('.stop > .edit-panel');
        if (old) { lazyPhotos?.disconnect(); old.remove(); }
        state.editingKey = state.editingKey === key ? null : key;
        if (!state.editingKey) return;
        const [di,si] = key.split('-').map(Number);
        el.insertAdjacentHTML('beforeend', editPanelHtml(di, si, index));
        renderPhotoThumbs(el);
      },
      '.ep-photo-thumb': img => openPhotoViewer(img.dataset.photoId),
      '.ep-photo': el => {
        const i2 = Number(el.dataset.day), s2 = Number(el.dataset.stop);
        const inp = document.createElement('input');
        inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = true;
        inp.onchange = () => {
          const files = Array.from(inp.files || []);
          if (!files.length || !el.isConnected || TRIP !== owner) return;
          el.disabled = true; el.textContent = '相片（处理中…）';
          photoAddFiles(i2, s2, files).then(() => {
            if (el.isConnected && TRIP === owner) refreshDayPhotos(i2);
          }).catch((e) => { el.disabled = false; v7Toast('照片保存失败 · ' + e.message); });
        };
        inp.click();
      },
      '.ep-guide': async el => {
        const i2 = Number(el.dataset.day), s2 = Number(el.dataset.stop);
        const st2 = TRIP.days[i2].stops[s2];
        const box = el.closest('.edit-panel')?.querySelector('.ep-guide-box');
        if (!box) return;
        if (box.dataset.open) { box.innerHTML = ''; box.dataset.open = ''; return; }
        box.dataset.open = '1'; box.innerHTML = '<div class="m-sub">正在生成导览…</div>';
        try {
          const key = (st2.name || '') + '|' + (TRIP.geoCityName || tripCityName(TRIP) || '');
          const guideKey = 'travel-app-guide-cache';
          const cache = await readObject(guideKey);
          if (!box.isConnected || !box.dataset.open) return;
          let text = cache[key];
          if (!text) {
            if (!aiReady()) {
              const kb = kbRetrieve(st2.name, 1) || '';
              if (kb) text = kb.slice(0, 1500) + '\n\n（内置资料 · 出发前请核实官方信息）';
              else throw Error('未配置 AI，且知识库没有该地点资料');
            } else {
              const kb = kbRetrieve(st2.name, 1) || '';
              text = await aiChat([
                { role: 'system', content: '你是当地导游。给一个景点的简洁导览：开放时间、门票/预约、交通（从市中心怎么去）、避坑提示、最佳时段。200 字以内，短句分点。信息可能过时，结尾加一句「出发前请以官方最新信息为准」。' },
                { role: 'user', content: '城市：' + (TRIP.geoCityName || tripCityName(TRIP) || '') + '\n景点：' + st2.name + '\n参考内置资料：\n' + (kb || '（无）') }], { max_tokens: 600, anchor: el });
              cache[key] = text;
              const keys = Object.keys(cache); if (keys.length > 10) delete cache[keys[0]];
              await saveObject(guideKey, cache);
            }
          }
          if (!box.isConnected || !box.dataset.open) return;
          box.innerHTML = '<div class="ep-guide-text">' + esc(text) + '</div>';
        } catch (e) { box.innerHTML = '<div class="m-sub">导览失败 · ' + esc(e.message) + '</div>'; }
      },
      '.ep-mode': el => {
        const i3 = Number(el.dataset.day), s3 = Number(el.dataset.stop);
        const leg3 = Core.legAfter(TRIP.days[i3],s3);
        const mlist = [];
        const curM = leg3 && leg3.mode ? leg3.mode : '';
        mlist.push(curM || '步行 / 待定');
        (TRIP.days[i3].legs || []).forEach((lg) => { if (lg && lg.mode && mlist.indexOf(lg.mode) < 0) mlist.push(lg.mode); });
        ['步行', '步行 / 待定', '打车', '公交', '地铁', '高铁', '高铁+打车', '高铁+地铁', '自驾', '骑行', '轮渡', '飞机'].forEach((m) => { if (mlist.indexOf(m) < 0) mlist.push(m); });
        openPicker('交通方式', mlist.map((m) => ({ label: m, value: m, active: m === curM })), (it) => {
          const i2 = Number(el.dataset.day), s2 = Number(el.dataset.stop);
          const leg = Core.legAfter(TRIP.days[i2],s2);
          if (leg) { pushUndo('改交通方式'); leg.mode = it.value; tripsSave(); state.editingKey = null; refreshDay(i2); }
        });
      },
      '.ep-del': el => {
        const i2 = Number(el.dataset.day), s2 = Number(el.dataset.stop);
        pushUndo('删除一站');
        const d2 = TRIP.days[i2];
        d2.stops.splice(s2, 1);
        if (Array.isArray(d2.legs)) d2.legs.splice(s2, 1);
        state.editingKey = null;
        if (d2.stops.length) reflowFrom(i2, s2);
        tripsSave(); refreshAll(); switchTab('schedule');
      }
    });
    delegate(views.schedule, 'change', {
      '.ep-time': el => {
        const i2 = Number(el.dataset.day), s2 = Number(el.dataset.stop);
        pushUndo('改到达时间');
        TRIP.days[i2].stops[s2].arrive_at = el.value || '00:00';
        reflowFrom(i2, s2 + 1);
        tripsSave(); state.editingKey = null; refreshDay(i2, true);
      },
      '.ep-dur': el => {
        const i2 = Number(el.dataset.day), s2 = Number(el.dataset.stop);
        pushUndo('改停留');
        TRIP.days[i2].stops[s2].duration_min = Math.max(0, Number(el.value) || 0);
        reflowFrom(i2, s2 + 1);
        tripsSave(); state.editingKey = null; refreshDay(i2, true);
      },
      '.ep-adv': el => {
        const i2 = Number(el.dataset.day), s2 = Number(el.dataset.stop);
        const st2 = TRIP.days[i2].stops[s2];
        const v = el.value === '' ? null : Math.max(0, Math.min(60, Number(el.value) || 0));
        pushUndo('改购票提醒');
        if (v == null) delete st2.advance_days; else st2.advance_days = v;
        tripsSave(); state.editingKey = null; refreshDay(i2);
        try { syncReminders(); } catch (e) { /* 忽略 */ }
      },
      '.ep-leg': el => {
        const i2 = Number(el.dataset.day), s2 = Number(el.dataset.stop);
        const leg = Core.legAfter(TRIP.days[i2],s2);
        if (leg) { pushUndo('改换场'); leg.minutes = Math.max(0, Number(el.value) || 0); reflowFrom(i2, s2 + 1); tripsSave(); state.editingKey = null; refreshDay(i2, true); }
      },
    });

    const qDayBtn = $('#quick-day-btn');
    if (qDayBtn) qDayBtn.addEventListener('click', () => {
      const curV = $('#quick-day') ? Number($('#quick-day').value) : 0;
      openPicker('加到哪一天', TRIP.days.map((dd, x) => ({ label: 'D' + (x + 1) + ' ' + dd.date.slice(5), value: String(x), active: x === curV })), (it) => {
        const inp = $('#quick-day'); if (inp) inp.value = it.value;
        const t = $('#quick-day-t'); if (t) t.textContent = it.label;
      });
    });
    const schedAdd = $('#sched-add');
    if (schedAdd) schedAdd.addEventListener('click', () => {
      if (dayIdx >= 0) { state.addingDay = dayIdx; openAddStopSheet(dayIdx); return; }
      openPicker('加到哪天', TRIP.days.map((dd, x) => ({ label: 'D' + (x + 1) + ' ' + dd.date.slice(5), value: String(x), active: false })), (it) => {
        const di = Number(it.value); state.addingDay = di; openAddStopSheet(di);
      });
    });
    window.__speech = function (text, err) {
      if (err) { alert('语音不可用：' + err + '（可以用键盘上的麦克风）'); return; }
      if (!text) return;
      const ta = $('#quick-text');
      if (ta) { ta.value = (ta.value ? ta.value + ' ' : '') + text; state.quickText = ta.value; }
      else { state.quickText = (state.quickText ? state.quickText + ' ' : '') + text; }
    };
    const qMic = $('#quick-mic');
    if (qMic) qMic.addEventListener('click', () => {
      if (window.AndroidApp && window.AndroidApp.speechInput) {
        try { window.AndroidApp.speechInput(); } catch (e) { alert('语音启动失败：' + e.message); }
      } else {
        const ta2 = $('#quick-text'); if (ta2) ta2.focus();
        alert('这个环境没有内置语音——点一下输入框，用键盘上的麦克风说话就行');
      }
    });
    const qRun = $('#quick-run');
    if (qRun) qRun.addEventListener('click', async () => {
      const txt = ($('#quick-text') ? $('#quick-text').value : '') || '';
      const qr = $('#quick-result');
      const dayN = Number(($('#quick-day') ? $('#quick-day').value : 0));
      const replace = $('#quick-replace') ? $('#quick-replace').checked : false;
      const d = TRIP.days[dayN]; if (!d) return;const before=JSON.stringify(d);
      const useAI = $('#quick-ai') ? $('#quick-ai').checked : false;
      let items = null;
      if (useAI) {
        if (!aiReady()) { if (qr) qr.textContent = '未配置 AI——先到设置里填接口与 Key，或取消勾选「用 AI 识别」走本地识别'; return; }
        if (qr) qr.textContent = 'AI 识别中…';
        try {
          const out = await aiChat([{ role: 'system', content: '把下面内容解析成 JSON 数组，每项 {"time":"HH:MM","name":"地点或活动"}，24 小时制；只输出 JSON，不要任何解释。' }, { role: 'user', content: txt }], { temperature: 0,anchor:qRun });
          const arr = JSON.parse(out.replace(/```json|```/g, '').trim());
          if(!Array.isArray(arr)||!arr.length||arr.length>300)throw Error('未识别出有效站点');
          items=arr.map(it=>({time:it.time,name:String(it.name||it.place||'').trim()}));
          if(items.some(it=>!Core.timeOK(it.time)||!it.name||it.name.length>400))throw Error('请检查站点名称和时间');
        }catch(e){if(qr)qr.textContent='';aiError(qRun,e);return;}
      }
      if(!qRun.isConnected||TRIP?.days[dayN]!==d||JSON.stringify(d)!==before||$('#quick-text').value!==txt)return;
      try{if(!items)items=parseDayText(txt);}catch(e){aiError(qRun,e);return;}
      if(replace&&!confirm('确认替换第 '+(dayN+1)+' 天的全部站点？'))return;
      if (!items.length) { if (qr) qr.textContent = '没识别到时间——试试「8点去… / 下午3点到…」这样的写法'; return; }
      pushUndo('快速识别');
      const newStops = items.map((it) => ({ name: it.name, arrive_at: it.time, duration_min: 45, ticket: { required: false }, _quick: true }));
      d.stops = replace ? newStops : d.stops.concat(newStops).sort((a, b) => toMin(a.arrive_at) - toMin(b.arrive_at));
      d.legs = d.stops.map((st, si) => ({ from: st.name, to: (d.stops[si + 1] || {}).name || '', mode: '步行 / 待定', minutes: 0, note: '快速识别' }));
      tripsSave(); state.quick = false; refreshAll(); switchTab('schedule'); buzz();
    });
    const reorderBtn = $('#sched-ai-reorder');
    if (reorderBtn) reorderBtn.addEventListener('click', openReorderSheet);
    bindAddStop(views.schedule);
    if (state.editingKey) renderPhotoThumbs(views.schedule);
    try { renderMap(); } catch (e) { /* 忽略 */ }
  }

  function haversine(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(a));
  }
  function wgs2gcj(lat, lng) {
    return MapKit.wgs84ToGcj02(lat, lng);
  }
  function locateMe() {
    const info = $('#map-locate-info');
    if (!navigator.geolocation) { alert('此设备不支持定位'); return; }
    if (info) info.textContent = '定位中…';
    navigator.geolocation.getCurrentPosition((pos) => {
      const g = wgs2gcj(pos.coords.latitude, pos.coords.longitude);
      state.myLoc = { lat: g[0], lng: g[1], acc: pos.coords.accuracy || 0 };
      state.mapFocusMe = true;   // v6.61：只有用户主动点「定位我」时才把“我在这儿”框进视野
      try { console.log('LOCFIX ' + g[0].toFixed(5) + ',' + g[1].toFixed(5) + ' acc=' + Math.round(pos.coords.accuracy || 0)); } catch (e) { /* 忽略 */ }
      renderMap();
    }, (err) => {
      if (info) info.textContent = '';
      try { console.log('LOCFAIL code=' + (err && err.code) + ' msg=' + (err && err.message)); } catch (e) { /* 忽略 */ }
      const code = err && err.code;
      alert(code === 1 ? '定位权限被拒绝——到 手机设置 → 应用 → 逐站 → 权限 → 位置 允许后重试' : ('定位失败：' + (err && err.message ? err.message : '请检查定位权限')));
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
  }
  window.locateMe = locateMe; // 供安卓壳调用
  // ── 提醒（安卓通知：把未来 21 天内的站点出发时间排进 AlarmManager） ──
  function remindCfg() {
    try {
      const r = JSON.parse(localStorage.getItem('travel-app-remind') || 'null');
      return r || { on: false, advance: 15 };
    } catch (e) { return { on: false, advance: 15 }; }
  }
  function remindSave(cfg) {
    try { localStorage.setItem('travel-app-remind', JSON.stringify(cfg)); } catch (e) { /* 忽略 */ }
  }
  function remindIsAndroid() {
    return !!(window.AndroidApp && window.AndroidApp.scheduleReminders);
  }
  function syncReminders() {
    if (wiping) return;
    if (!remindIsAndroid()) return;
    const cfg = remindCfg();
    if (!cfg.on) { try { window.AndroidApp.cancelReminders(); } catch (e) { /* 忽略 */ } return; }
    const events = [];
    const now = Date.now();
    const horizon = now + 21 * 24 * 3600 * 1000;
    tripsData.items.forEach((t) => {
      const done = readDoneFor(t.name);
      (t.days || []).forEach((d, di) => {
        const date = String(d.date || '');
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
        (d.stops || []).forEach((st, si) => {
          if (done[di + '-' + si]) return;
          const at = String(st.arrive_at || '');
          if (!/^\d{2}:\d{2}/.test(at)) return;
          const dt = new Date(Core.addDays(date,st.dayOffset||0) + 'T' + at.slice(0, 5) + ':00');
          if (isNaN(dt.getTime())) return;
          const ms = dt.getTime();
          if (ms <= now || ms > horizon) return;
          let wxTxt = '';
          try {
            const lw = TRIP&&TRIP.name===t.name?state.liveWx:null;
            if (lw && Array.isArray(lw.days)) {
              const hit = lw.days.find((x) => x.date === date);
              if (hit) {
                const wm = WX_CODES[hit.code] || ['', ''];
                wxTxt = ' · ' + wm[1] + wm[0] + ' ' + hit.tmin + '~' + hit.tmax + '℃' + (hit.rain != null && hit.rain >= 40 ? ' 💧' + hit.rain + '%' : '');
              }
            }
          } catch (e3) { /* 忽略 */ }
          events.push({ id: t.name + '|' + di + '-' + si, at: ms, title: st.name, text: date + ' · ' + at.slice(0, 5) + ' · ' + t.name + wxTxt });
          // v8.1 · 购票/预约提前提醒（站点自带 advance_days）
          const adv = Number(st.advance_days);
          if (st.advance_days != null && isFinite(adv) && adv >= 0 && adv <= 60) {
            const bday = adv > 0 ? Core.addDays(date, -adv) : date;
            const bms = new Date(bday + 'T09:00:00').getTime();
            if (isFinite(bms) && bms > now && bms <= horizon) {
              events.push({ id: t.name + '|book|' + di + '-' + si, at: bms, title: '购票/预约：' + st.name, text: date + ' 出发 · 提前 ' + adv + ' 天提醒购票/预约' });
            }
          }
        });
      });
    });
    // v8.2 · 出发前体检提醒（行程开始前一天 20:00）
    tripsData.items.forEach((t) => {
      const d0 = (t.days || [])[0];
      const date = d0 && String(d0.date || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
      const bms = new Date(Core.addDays(date, -1) + 'T20:00:00').getTime();
      if (isFinite(bms) && bms > now && bms <= horizon) {
        events.push({ id: t.name + '|health', at: bms, title: '出发前体检：' + t.name, text: '明天出发 · 检查车票/机票、酒店、证件、预约、保险等' });
      }
    });
    events.sort((a,b)=>a.at-b.at);
    if (events.length > 60) events.length = 60;
    try { window.AndroidApp.scheduleReminders(JSON.stringify(events), Number(cfg.advance) || 15); } catch (e) { /* 忽略 */ }
  }
  // ── 离线地图瓦片（只读旧缓存） ───────
  const TILE_DB = 'travel-tiles';
  const TILE_STORE = 'tiles';
  let tileConnection;
  function tileDb() {
    if (wiping) return Promise.reject(new Error('正在清空本机数据'));
    if (!tileConnection) {
      tileConnection = new Promise((resolve, reject) => {
        const req = indexedDB.open(TILE_DB, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(TILE_STORE)) req.result.createObjectStore(TILE_STORE);
        };
        req.onsuccess = () => {
          const db = req.result;
          db.onversionchange = () => { db.close(); tileConnection = null; };
          db.onclose = () => { tileConnection = null; };
          resolve(db);
        };
        req.onerror = () => reject(req.error);
      }).catch(error => { tileConnection = null; throw error; });
    }
    return tileConnection;
  }
  async function readTiles(key) {
    const fallback = key == null ? 0 : null;
    try {
      const db = await tileDb();
      return await new Promise(resolve => {
        const store = db.transaction(TILE_STORE, 'readonly').objectStore(TILE_STORE);
        const req = key == null ? store.count() : store.get(key);
        req.onsuccess = () => resolve(req.result || fallback);
        req.onerror = () => resolve(fallback);
      });
    } catch (_) { return fallback; }
  }
  function tileGet(key) { return readTiles(key); }
  function tileCount() { return readTiles(null); }

  let markerMap = null;
  const stopMarkers = new Map();
  function stopPopup(number, stop) {
    const op = String(stop.geo).split(',');
    return '<b>第 ' + number + ' 站 · ' + esc((stop.arrive_at || '').slice(0, 5) + ' ' + stop.name) + '</b><br>坐标：' +
      Number(op[1]).toFixed(6) + ', ' + Number(op[0]).toFixed(6) +
      (poiLine(stop) ? '<br>' + poiLine(stop) : '') + '<br>' + navAnchor(stop);
  }
  function renderMap() {
    stopMarkers.clear();
    markerMap = null;
    const locateBtn = $('#map-locate');
    if(locateBtn)locateBtn.onclick=()=>locateMe();
    const dlBtn = $('#map-offline-dl');
    if (state.offlineCount == null) tileCount().then(n => { state.offlineCount = n; });
    if(dlBtn&&!dlBtn.dataset.bound){dlBtn.dataset.bound='1';dlBtn.addEventListener('click', () => {
      const old = document.getElementById('v7-offsheet'); if (old) old.parentNode.removeChild(old);
      const wrap = document.createElement('div'); wrap.id = 'v7-offsheet'; wrap.className = 'v7-sheet-mask';
      wrap.innerHTML = '<div class="v7-sheet"><div class="v7-sheet-h"></div><div class="v7-sheet-title">离线地图</div><div class="v7-sheet-sub">为合规不再下载地图瓦片。离线时用「线路示意图」：点位、编号与按天路线都在，可保存成图片随时看。</div><div class="v7-opts"><button type="button" class="v7-opt" id="v7-off-go">' + v7icon('map', 'ic-18') + '<span class="v7-opt-t">生成离线示意图</span><span class="v7-opt-s">保存为 PNG 图片</span></button></div></div>';
      document.body.appendChild(wrap); requestAnimationFrame(() => wrap.classList.add('open'));
      const close = () => { wrap.classList.remove('open'); setTimeout(() => { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 230); };
      wrap.addEventListener('click', (e) => { if (e.target === wrap) close(); });
      wrap.querySelector('#v7-off-go').addEventListener('click', () => {
        close();
        const cv = document.createElement('canvas');
        MapKit.drawSchematic(cv);
        cv.toBlob((blob) => {
          if (!blob) { v7Toast('示意图生成失败'); return; }
          const fr = new FileReader();
          fr.onload = () => {
            const b64 = String(fr.result || '').split(',')[1] || '';
            if (window.AndroidApp && AndroidApp.saveImage) { AndroidApp.saveImage('逐站-离线示意图-' + String(TRIP ? TRIP.name : '行程').slice(0, 20) + '.png', b64); v7Toast('正在保存示意图…'); }
            else { const a = document.createElement('a'); a.href = fr.result; a.download = '逐站-离线示意图.png'; a.click(); }
          };
          fr.readAsDataURL(blob);
        }, 'image/png');
      });
    });}


    if(state.tab!=='schedule'||$('#itin-map-body')?.classList.contains('collapsed')){
      if(window.__itinMap){window.__itinMap.remove();window.__itinMap=null;}
      return;
    }
    const canvas = $('#map-canvas');
    if (!canvas) return;
    if (!window.L) {
      canvas.innerHTML = '<div class="m-empty" style="padding:20px">地图库没加载（缺 leaflet.js）— 可看下方时间轴或离线静态图。</div>';
      return;
    }
    try { if (window.__itinMap) { window.__itinMap.remove(); window.__itinMap = null; } } catch (e) { /* 忽略 */ }
    const dayIdx = (typeof state.dayIdx === 'number') ? state.dayIdx : -1;
    const order = itineraryOrder();
    const project = MapKit.stopProjector(TRIP);
    const geo = [];
    order.forEach((o) => {
      if (dayIdx >= 0 && o.di !== dayIdx) return;
      const st = o.st; if (!st.geo) return;
      const p = String(st.geo).split(','); const lng = Number(p[0]), lat = Number(p[1]);
      if (!isFinite(lat) || !isFinite(lng)) return;
      const [displayLat, displayLng] = project(st, lat, lng);
      geo.push({ di: o.di, si: o.si, st, n: o.n, lat: displayLat, lng: displayLng });
    });
    // 同坐标组：确定性小偏移（显示层，不改数据）
    (function () {
      const byKey = {};
      geo.forEach((x) => { const k = x.lat.toFixed(5) + ',' + x.lng.toFixed(5); (byKey[k] = byKey[k] || []).push(x); });
      Object.keys(byKey).forEach((k) => {
        const g = byKey[k]; if (g.length < 2) return;
        g.forEach((x, idx) => { const ang = (idx / g.length) * Math.PI * 2 - Math.PI / 2; x.plat = x.lat + Math.sin(ang) * 0.0008; x.plng = x.lng + Math.cos(ang) * 0.0008; });
      });
    })();
    const stops = geo.map((x) => ({ di: x.di, si: x.si, st: x.st, n: x.n, lat: x.lat, lng: x.lng, plat: x.plat != null ? x.plat : x.lat, plng: x.plng != null ? x.plng : x.lng, name: x.st.name, time: x.st.arrive_at || '' }));

    try { ensureTripGeo(TRIP); } catch (e) { /* 忽略 */ }
    if (!stops.length) {
      const missing = order.filter((o) => !o.st.geo).length;
      const gc = TRIP.geoCity;
      if (state.geoBusy) {
        canvas.innerHTML = '<div class="m-empty" style="padding:20px">正在自动定位 ' + missing + ' 个地点（首次约 1–2 分钟，完成后自动出点）…</div>';
        const box = $('#map-static');
        if (box) box.style.display = 'block';
        return;
      }
      if (gc && isFinite(Number(gc.lat)) && isFinite(Number(gc.lng))) {
        const map0 = L.map(canvas, { ...MapKit.mapOptions, center: [Number(gc.lat), Number(gc.lng)], zoom: 11, zoomControl: true, attributionControl: false });
        window.__itinMap = map0;
        new MapKit.CachedTileLayer('', { maxZoom: 18, attribution: MapKit.tileAttribution() }).addTo(map0);
        MapKit.addLabelLayer(map0);
        const hint = document.createElement('div');
        hint.className = 'map-empty-hint';
        hint.textContent = (dayIdx >= 0 ? '这一天' : '这个行程') + '还没有带坐标的点——正在自动定位，先显示城市中心';
        canvas.appendChild(hint);
        return;
      }
      if (missing > 0) {
        canvas.innerHTML = '<div class="m-empty" style="padding:20px">' + missing + ' 个地点还没定位成功——检查网络后重试</div><div style="padding:0 20px 14px;text-align:center"><button class="v7-btn-primary" id="map-geo-retry">重试定位</button></div>';
        const rb2 = $('#map-geo-retry');
        if (rb2) rb2.addEventListener('click', () => {
          try { const sig = TRIP.name + '|' + (TRIP.generatedAt || ''); GEO_TRIED[sig] = 0; } catch (e) { /* 忽略 */ }
          state.geoBusy = false;
          ensureTripGeo(TRIP);
          renderSchedule();
        });
        const box = $('#map-static');
        if (box) box.style.display = 'block';
        return;
      }
      canvas.innerHTML = '<div class="m-empty" style="padding:20px">' + (dayIdx >= 0 ? '这一天' : '这个行程') + '还没有带坐标的点。</div>';
      const box = $('#map-static');
      if (box) box.style.display = 'block';
      return;
    }
    const map = L.map(canvas, { ...MapKit.mapOptions, center: [stops[0].plat, stops[0].plng], zoom: 12, zoomControl: true, attributionControl: false });
    window.__itinMap = map;
    markerMap = map;
    try { map.on('dragstart', () => { const f = document.getElementById('map-fit-trip'); if (f) f.classList.add('show'); }); } catch (e) { /* 忽略 */ }
    let tileErrors = 0, tileLoads = 0;
    function showTileFailHint() {
      if (window.__itinMap !== map) return;
      const c2 = canvas;
      if (!c2 || c2.querySelector('.map-net-hint')) return;
      const h = document.createElement('div');
      h.className = 'map-net-hint';
      h.textContent = '底图加载失败 · 检查网络，或点「离线静态图」';
      c2.appendChild(h);
    }
    new MapKit.CachedTileLayer('', { maxZoom: 18, attribution: MapKit.tileAttribution(),
      onTileLoad: () => {
        if (window.__itinMap !== map) return;
        tileLoads += 1;
        tileErrors = 0;
        canvas.querySelector('.map-net-hint')?.remove();
      },
      onTileError: () => { tileErrors += 1; if (tileLoads === 0 && tileErrors >= 6) showTileFailHint(); }
    }).addTo(map);
    MapKit.addLabelLayer(map);
    // 路线：按天分段折线（不跨天）
    const byDayG = {};
    stops.forEach((s2) => { (byDayG[s2.di] = byDayG[s2.di] || []).push(s2); });
    Object.keys(byDayG).forEach((k) => {
      const arr = byDayG[k].slice().sort((a, b) => a.n - b.n).map((s2) => [s2.plat, s2.plng]);
      if (arr.length > 1) L.polyline(arr, { color: '#E4572E', weight: 3, opacity: 0.65, dashArray: '6 6' }).addTo(map);
    });
    const labels=[];
    const pts = stops.map((s2) => [s2.plat, s2.plng]);
    stops.forEach((s2) => {
      const isDone = !!state.done[s2.di + '-' + s2.si];
      const icon = L.divIcon({ className: 'v7-num-mk-holder', html: '<div class="v7-num-mk' + (isDone ? ' done' : '') + '"><span>' + s2.n + '</span></div>', iconSize: [26, 26], iconAnchor: [13, 13], popupAnchor: [0, -14] });
      const m = L.marker([s2.plat, s2.plng], { icon: icon }).addTo(map);
      labels.push(m);
      stopMarkers.set(s2.di + '-' + s2.si, m);
      m.bindPopup(stopPopup(s2.n, s2.st));
    });
    map.fitBounds(pts, { padding: [32, 32], maxZoom: 14, animate: false });
    // Move only the printed badge, keeping the route and navigation coordinates intact.
    function spreadLabels(){
      const occupied=new Map(),size=map.getSize();
      labels.forEach(marker=>{
        const badge=marker.getElement()?.firstElementChild;if(!badge)return;
        const p=map.latLngToContainerPoint(marker.getLatLng());
        badge.style.transform='';
        if(p.x<0||p.y<0||p.x>size.x||p.y>size.y)return;
        for(let k=0;k<=48;k++){
          const r=30*Math.ceil(k/8),angle=k*Math.PI/4;
          const dx=Math.round(r*Math.cos(angle)),dy=Math.round(r*Math.sin(angle));
          const x=p.x+dx,y=p.y+dy;
          if(k&&(x<14||y<14||x>size.x-14||y>size.y-14))continue;
          const col=Math.floor(x/28),row=Math.floor(y/28);
          let overlap=false;
          for(let i=col-1;i<=col+1;i++)for(let j=row-1;j<=row+1;j++){
            const q=occupied.get(i+','+j);
            if(q&&Math.abs(q.x-x)<28&&Math.abs(q.y-y)<28)overlap=true;
          }
          if(overlap)continue;
          occupied.set(col+','+row,{x,y});
          badge.style.transform='translate('+dx+'px,'+dy+'px)';
          break;
        }
      });
    }
    map.on('zoomend moveend',spreadLabels);spreadLabels();
    const fitTripBtn = $('#map-fit-trip');
    if (fitTripBtn) fitTripBtn.onclick=()=>{
      map.fitBounds(pts, { padding: [32, 32], maxZoom: 14, animate: false });
    };
    if (state.myLoc) {
      const me = state.myLoc;
      const meLat = Number(me.lat), meLng = Number(me.lng);
      const dot = L.circleMarker([meLat, meLng], { radius: 8, color: '#1D4ED8', weight: 3, fillColor: '#3B82F6', fillOpacity: 1 }).addTo(map);
      dot.bindPopup('<b>我的位置</b><br>坐标：' + meLat.toFixed(6) + ', ' + meLng.toFixed(6) + '（GCJ02）' + (me.acc ? '<br>精度 ±' + Math.round(me.acc) + ' 米' : ''));
      dot.bindTooltip('我在这儿', { permanent: true, direction: 'top', offset: [0, -8], className: 'me-tip' });
      if (me.acc) L.circle([meLat, meLng], { radius: Math.max(5, me.acc), color: '#3B82F6', weight: 1, opacity: 0.4, fillOpacity: 0.08 }).addTo(map);
      let best = null;
      TRIP.days.forEach((d) => d.stops.forEach((st) => {
        if (!st.geo) return;
        const p3 = String(st.geo).split(',');
        const iLat = Number(p3[1]), iLng = Number(p3[0]);
        if (!isFinite(iLat) || !isFinite(iLng)) return;
        const [lat,lng] = project(st, iLat, iLng);
        const dist = haversine(meLat, meLng, lat, lng);
        if (!best || dist < best.dist) best = { dist, name: st.name, lat, lng };
      }));
      if (best) {
        L.polyline([[meLat, meLng], [best.lat || meLat, best.lng || meLng]], { color: '#3B82F6', weight: 2, opacity: 0.55, dashArray: '4 4' }).addTo(map);
        const li = $('#map-locate-info');
        if (li) li.textContent = '你在这里（' + meLat.toFixed(5) + ', ' + meLng.toFixed(5) + '）· 最近：' + best.name + ' 约 ' + Math.round(best.dist) + ' 米';
      }
      if (state.mapFocusMe) {
        const allPts = pts.concat([[meLat, meLng]]);
        map.fitBounds(allPts, { padding: [40, 40], maxZoom: 14, animate: false });
        state.mapFocusMe = false;
      }
    }
  }

  function recordLoad() {
    try { state.exp = JSON.parse(localStorage.getItem('travel-app-exp-' + TRIP.name) || '[]'); } catch (e) { state.exp = []; }
    try { state.notes = JSON.parse(localStorage.getItem('travel-app-note-' + TRIP.name) || '{}'); } catch (e) { state.notes = {}; }
  }
  function recordSave() {
    if(!TRIP)return;
    localStorage.batch(()=>{
      localStorage.setItem('travel-app-exp-'+TRIP.name,JSON.stringify(state.exp||[]));
      localStorage.setItem('travel-app-note-'+TRIP.name,JSON.stringify(state.notes||{}));
    });
  }

  // ── 记录：记一笔 + 今日流水 + 随手记 + 全程流水（取代原「今天」页，避免与日程重复） ──
  // ── 统一底部选择器（替代原生 <select>/<datalist> 下拉：现代底部抽屉） ──
  function closePicker() {
    const m = document.getElementById('pk-mask');
    if (!m) return;
    m.classList.remove('show');
    setTimeout(() => { try { m.remove(); } catch (e) { /* 忽略 */ } }, 240);
  }
  function openPicker(title, items, onPick) {
    const old = document.getElementById('pk-mask');
    if (old) old.remove();
    const mask = document.createElement('div');
    mask.id = 'pk-mask';
    mask.className = 'picker-mask';
    const sheet = document.createElement('div');
    sheet.className = 'picker-sheet';
    let html = '<div class="pk-bar"><span class="pk-drag"></span><span class="pk-title">' + esc(title) + '</span><button class="pk-close" id="pk-close" aria-label="关闭">✕</button></div><div class="pk-list">';
    let lastG = null;
    items.forEach((it, idx) => {
      if (it.group && it.group !== lastG) { html += '<div class="pk-group">' + esc(it.group) + '</div>'; lastG = it.group; }
      html += '<button type="button" class="pk-item' + (it.active ? ' on' : '') + '" data-i="' + idx + '"><span class="pk-label">' + esc(it.label) + (it.sub ? '<em class="pk-sub">' + esc(it.sub) + '</em>' : '') + '</span><span class="pk-check">✓</span></button>';
    });
    html += '</div>';
    sheet.innerHTML = html;
    mask.appendChild(sheet);
    document.body.appendChild(mask);
    try { applyLang(mask); } catch (e) { /* 忽略 */ }
    mask.classList.add('show');
    sheet.querySelectorAll('.pk-item').forEach((el) => el.addEventListener('click', () => {
      const it = items[Number(el.dataset.i)];
      closePicker();
      try { onPick(it); } catch (e) { /* 忽略 */ }
    }));
    const cb = sheet.querySelector('#pk-close');
    if (cb) cb.addEventListener('click', () => closePicker());
    mask.addEventListener('click', (e) => { if (e.target === mask) closePicker(); });
  }

  // ── 原地展开下拉菜单（不贴底部；用于设置里的接口/模型选择） ──
  let pkmCloseHandler = null;
  function closeMenuPop() {
    const m = document.getElementById('pkm-menu');
    if (m) {
      m.classList.remove('show');
      setTimeout(() => { try { m.remove(); } catch (e) { /* 忽略 */ } }, 160);
    }
    if (pkmCloseHandler) { try { document.removeEventListener('click', pkmCloseHandler); } catch (e) { /* 忽略 */ } pkmCloseHandler = null; }
  }
  function openMenuPop(anchorEl, items, onPick) {
    const oldMenu = document.getElementById('pkm-menu');
    if (oldMenu) oldMenu.remove();
    closeMenuPop();
    const r = anchorEl.getBoundingClientRect();
    const m = document.createElement('div');
    m.id = 'pkm-menu';
    m.className = 'pkm-menu';
    let html = '';
    items.forEach((it, idx) => {
      html += '<button type="button" class="pkm-item' + (it.active ? ' on' : '') + '" data-i="' + idx + '">' + esc(it.label) + (it.active ? '<span class="pkm-check">✓</span>' : '') + '</button>';
    });
    m.innerHTML = html;
    document.body.appendChild(m);
    const mw = m.offsetWidth, mh = m.offsetHeight;
    let top = r.bottom + 6;
    const left = Math.min(window.innerWidth - mw - 8, Math.max(8, r.left));
    if (top + mh > window.innerHeight - 8) top = r.top - mh - 6;
    if (top < 8) top = 8;
    m.style.top = top + 'px';
    m.style.left = left + 'px';
    requestAnimationFrame(() => { try { m.classList.add('show'); } catch (e) { m.classList.add('show'); } });
    m.querySelectorAll('.pkm-item').forEach((el) => el.addEventListener('click', () => {
      const it = items[Number(el.dataset.i)];
      closeMenuPop();
      try { onPick(it); } catch (e) { /* 忽略 */ }
    }));
    pkmCloseHandler = function h(e) {
      if (!m.contains(e.target) && e.target !== anchorEl) { closeMenuPop(); }
    };
    setTimeout(() => { try { document.addEventListener('click', pkmCloseHandler); } catch (e) { /* 忽略 */ } }, 0);
  }

  function renderRecord() {
    recordLoad();
    return withTripData(views.record, journalGet, paintRecord);
  }
  function expenseSum(list) { return list.reduce((a, x) => a + (Number(x.amt) || 0), 0); }
  function ledgerParts(today) {
    const CATS = BK_CATS;
    const exps = Array.isArray(state.exp) ? state.exp : [];
    const todayExps = exps.filter((x) => x.date === today);
    const allSum = expenseSum(exps);
    const todaySum = expenseSum(todayExps);
    const rows = (list) => list.slice().reverse().map((x) => {
      if (state.expEdit === x.id) {
        return '<div class="exp-row exp-edit-row">' +
          '<button type="button" class="pk-chip exp-cat-sel" data-val="' + esc(x.cat || '其他') + '">' + esc(x.cat || '其他') + ' ▾</button>' +
          '<input type="number" class="exp-edit-amt" step="0.01" min="0" value="' + (Number(x.amt) || 0) + '">' +
          '<input type="text" class="exp-edit-place" value="' + esc(x.place || '') + '" placeholder="地点">' +
          '<input type="text" class="exp-edit-note" value="' + esc(x.note || '') + '" placeholder="备注">' +
          '<button class="bk-tick exp-edit-save" data-id="' + esc(x.id) + '">保存</button>' +
          '<button class="bk-tick exp-edit-cancel">取消</button>' +
          '<button class="bk-tick exp-edit-del" data-id="' + esc(x.id) + '">删除</button>' +
        '</div>';
      }
      return '<div class="exp-row" data-exp="' + esc(x.id) + '">' +
        '<span class="exp-cat">' + esc(x.cat || '其他') + '</span>' +
        '<span class="exp-note">' + esc(x.note || x.cat || '') + '<small>' + (x.date === today ? (x.time || '') : x.date.slice(5) + ' ' + (x.time || '')) + (x.place ? ' · ' + esc(x.place) : '') + '</small></span>' +
        '<span class="exp-amt">¥' + (Number(x.amt) || 0).toFixed(2) + '</span>' +
      '</div>';
    }).join('');
    // 预算条：实时显示剩余
    const budget = budgetTotalCents();
    const spentCents = Math.round(allSum * 100);
    const remain = budget != null ? budget - spentCents : null;
    const overBudget = budget != null && spentCents > budget;
    const pctUsed = budget ? Math.round(spentCents / budget * 100) : 0;
    const budgetHtml = budget != null
      ? '<div class="rec-budget' + (overBudget ? ' rb-over' : (pctUsed >= 80 ? ' rb-warn' : '')) + '">' +
          '<span>预算 <b>' + money(budget) + '</b></span>' +
          '<span>已花 <b>' + money(spentCents) + '</b></span>' +
          '<span class="' + (overBudget ? 'rb-over' : '') + '">' + (overBudget ? '超支 ' : '剩余 ') + '<b>' + money(Math.abs(remain)) + '</b></span>' +
          '<span class="rb-pct">已用 ' + pctUsed + '%</span>' +
          (pctUsed >= 80 && !overBudget ? '<span class="rb-warn-tag">⚠ 快到预算了</span>' : '') +
        '</div>'
      : '';
    const catSums = CATS.map((c2) => ({ cat: c2, sum: exps.filter((x) => (x.cat || '其他') === c2).reduce((a, x) => a + (Number(x.amt) || 0), 0) }))
      .filter((x) => x.sum > 0).sort((a, b) => b.sum - a.sum);
    const catMax = catSums.length ? catSums[0].sum : 0;
    const catStatsHtml = catSums.length
      ? '<div class="cat-stats">' + catSums.map((x) =>
          '<div class="cat-stat"><span class="cs-name">' + esc(x.cat) + '</span>' +
          '<span class="cs-bar"><i style="width:' + Math.max(4, Math.round(x.sum / catMax * 100)) + '%"></i></span>' +
          '<span class="cs-amt">¥' + x.sum.toFixed(2) + '</span></div>').join('') + '</div>'
      : '';
    const todayHtml = '<div class="card" data-ledger="today"><h2>今日流水<span class="hint">' + todayExps.length + ' 笔 · ¥' + todaySum.toFixed(2) + '</span></h2>' +
        (rows(todayExps) || '<div class="m-empty">今天还没记账。</div>') +
      '</div>';
    const allHtml = '<div class="card" data-ledger="all"><h2>全程流水<span class="hint">' + exps.length + ' 笔 · ¥' + allSum.toFixed(2) + '</span></h2>' +
        (rows(exps) || '<div class="m-empty">还没有记录。</div>') +
      '</div>';
    const statsHtml = (catStatsHtml ? '<div class="card" data-ledger="stats"><h2>分类统计<span class="hint">按类别汇总</span></h2>' + catStatsHtml + '</div>' : '');
    const hintHtml = '<span class="ep-hint">今日 <b>¥' + todaySum.toFixed(2) + '</b> · 全程 <b>¥' + allSum.toFixed(2) + '</b></span>';
    return {budgetHtml, todayHtml, allHtml, statsHtml, hintHtml};
  }

  function paintRecord(journal) {
    const journalOwner = TRIP.name;
    const today = todayStr();
    const CATS = BK_CATS;
    const initial = ledgerParts(today);
    const noteText = (state.notes && state.notes[today]) || '';
    // v8.3 · 旅行日记
    const jEntry = journal[today] || { mood: -1, text: '' };
    const journalDays = Object.keys(journal).length;
    // v8.1 · 月度账单导出
    const monthCardHtml = '<div class="card"><h2>月度账单<span class="hint">导出 CSV · 含分类汇总</span></h2>' +
      '<div class="add-row"><label>月份 <input type="month" id="exp-month" value="' + today.slice(0, 7) + '"></label>' +
      '<button class="bk-tick" id="exp-export-month">导出本月 CSV</button></div>' +
      '<div class="m-sub" id="exp-month-sum"></div></div>';
    views.record.innerHTML =
      '<div class="card" style="margin-top:0"><h2>记一笔<span class="hint">' + today + '</span></h2>' +
        initial.budgetHtml +
        '<div class="add-row">' +
          '<label>金额 <input type="number" id="exp-amt" min="0" step="1" placeholder="0" style="width:90px"> 元</label>' +
          '<label style="flex:1">备注 <input type="text" id="exp-note" placeholder="午饭 / 打车…" style="flex:1;min-width:110px"></label>' +
        '</div>' +
        '<div class="add-row" style="margin-top:8px">' +
          '<label style="flex:1">地点 <input type="text" id="exp-place" placeholder="在哪花的 · 点右侧 ▾ 从行程选（可留空）" style="flex:1;min-width:120px"><button type="button" class="pk-pick-btn" id="exp-place-pick" aria-label="从行程选地点">▾</button></label>' +
        '</div>' +
        '<div class="cat-row" id="exp-cats">' +
          CATS.map((c, i) => '<button class="bk-tick cat-btn' + (i === 0 ? ' on' : '') + '" data-cat="' + c + '">' + c + '</button>').join('') +
        '</div>' +
        '<div class="sync-row" style="margin-top:10px">' +
          '<button class="bk-tick" id="exp-save">保存</button>' +
          initial.hintHtml +
        '</div>' +
      '</div>' +
      initial.todayHtml +
      '<div class="card"><h2>随手记<span class="hint">' + today + ' · 自动保存</span></h2>' +
        '<textarea id="note-box" class="note-box" rows="4" placeholder="今天的感受、踩坑、想记住的事…">' + esc(noteText) + '</textarea>' +
      '</div>' +
      '<div class="card"><h2>旅行日记<span class="hint">' + today + ' · 一句话 + 心情</span></h2>' +
        '<div class="v8-moods" id="v8-moods">' + ['开心', '不错', '一般', '有点累', '不好'].map((m2, k2) => '<button type="button" class="v8-mood' + (jEntry.mood === k2 ? ' on' : '') + '" data-m="' + k2 + '">' + m2 + '</button>').join('') + '</div>' +
        '<textarea id="v8-journal" class="note-box" rows="2" placeholder="今天的一句话…">' + esc(jEntry.text) + '</textarea>' +
        '<div class="m-sub" id="v8-journal-hint" style="margin-top:6px">' + (journalDays > 0 ? '已写 ' + journalDays + ' 天' : '') + '</div></div>' +
      initial.allHtml + monthCardHtml + initial.statsHtml;

    function pickStopPlace(cb) {
      const items = [{ label: '（手输地点）', value: '' }];
      TRIP.days.forEach((dd, di) => {
        let first = true;
        dd.stops.forEach((st) => {
          items.push({ label: (st.arrive_at || '').slice(0, 5) + ' ' + st.name, value: st.name, group: first ? ('D' + (di + 1) + ' ' + dd.date.slice(5)) : null });
          first = false;
        });
      });
      openPicker('选择地点', items, cb);
    }
    const placePick = $('#exp-place-pick');
    if (placePick) placePick.addEventListener('click', () => {
      pickStopPlace((it) => {
        const pi = $('#exp-place');
        if (pi && it.value) pi.value = it.value;
      });
    });
    let cat = '餐饮';
    const jEl = $('#v8-journal'), jHint = $('#v8-journal-hint'), jMoods = $('#v8-moods');
    let jMood = jEntry.mood;
    const jPersist = async () => {
      const j = journal;
      const txt = (jEl ? jEl.value : '').trim();
      const e = j[today] || { mood: -1, text: '' };
      e.mood = jMood; e.text = txt;
      if (!txt && jMood < 0) delete j[today]; else j[today] = e;
      await journalSave(journalOwner, j);
      if (jHint) jHint.textContent = Object.keys(j).length > 0 ? '已写 ' + Object.keys(j).length + ' 天' : '';
    };
    if (jMoods) jMoods.querySelectorAll('.v8-mood').forEach((b) => b.addEventListener('click', () => {
      jMood = Number(b.dataset.m);
      jMoods.querySelectorAll('.v8-mood').forEach((x) => x.classList.toggle('on', x === b));
      jPersist();
    }));
    if (jEl) jEl.addEventListener('change', jPersist);
    const monthEl = $('#exp-month'), monthSumEl = $('#exp-month-sum'), expExport = $('#exp-export-month');
    const renderMonthSum = () => {
      const m = monthEl ? monthEl.value : today.slice(0, 7);
      const list = (state.exp || []).filter((x) => String(x.date || '').startsWith(m));
      const sum = expenseSum(list);
      const parts = CATS.map((c2) => { const s2 = list.filter((x) => (x.cat || '其他') === c2).reduce((a, x) => a + (Number(x.amt) || 0), 0); return s2 > 0 ? c2 + ' ¥' + s2.toFixed(2) : ''; }).filter(Boolean);
      if (monthSumEl) monthSumEl.textContent = m + '：' + list.length + ' 笔 · ¥' + sum.toFixed(2) + (parts.length ? ' · ' + parts.join('，') : '');
    };
    renderMonthSum();
    if (monthEl) monthEl.addEventListener('change', renderMonthSum);
    if (expExport) expExport.addEventListener('click', () => {
      const m = monthEl ? monthEl.value : today.slice(0, 7);
      const list = (state.exp || []).filter((x) => String(x.date || '').startsWith(m)).slice().reverse();
      if (!list.length) { v7Toast('该月还没有记账'); return; }
      const q = (v) => { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
      const lines = ['日期,时间,分类,金额,地点,备注'];
      list.forEach((x) => lines.push([x.date || '', x.time || '', x.cat || '其他', (Number(x.amt) || 0).toFixed(2), x.place || '', x.note || ''].map(q).join(',')));
      lines.push('', '合计,,,' + expenseSum(list).toFixed(2) + ',,共 ' + list.length + ' 笔');
      saveDownload(lines.join('\n') + '\n', '逐站-账单-' + m + '.csv');
      v7Toast('已导出 ' + m + ' 账单 CSV');
    });
    function refreshLedger() {
      if (today !== todayStr() || journalOwner !== TRIP.name) return renderRecord();
      const next = ledgerParts(today);
      const root = views.record;
      const bar = root.querySelector('.rec-budget');
      if (bar) bar.outerHTML = next.budgetHtml;
      else if (next.budgetHtml) root.querySelector('h2').insertAdjacentHTML('afterend', next.budgetHtml);
      root.querySelector('#exp-save + .ep-hint').outerHTML = next.hintHtml;
      root.querySelector('[data-ledger="today"]').outerHTML = next.todayHtml;
      root.querySelector('[data-ledger="all"]').outerHTML = next.allHtml;
      const stats = root.querySelector('[data-ledger="stats"]');
      if (stats) stats.outerHTML = next.statsHtml;
      else if (next.statsHtml) root.insertAdjacentHTML('beforeend', next.statsHtml);
      renderMonthSum();
    }
    function selectCategory(value) {
      cat = value;
      views.record.querySelectorAll('.cat-btn').forEach(b => b.classList.toggle('on', b.dataset.cat === cat));
    }
    function saveExpense() {
      let amt;try{amt=Core.fen($('#exp-amt').value).valueOf()/100;}catch(e){v7Toast(e.message);return;}
      if (!(amt > 0)) { alert('先填金额'); return; }
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      const place = ($('#exp-place').value || '').trim();
      let placeRef = null;
      if (place) {
        for (let di = 0; di < TRIP.days.length && !placeRef; di += 1) {
          for (let si = 0; si < TRIP.days[di].stops.length; si += 1) {
            if (TRIP.days[di].stops[si].name === place) { placeRef = di + '-' + si; break; }
          }
        }
      }
      const allSum = expenseSum(state.exp || []);
      (state.exp || (state.exp = [])).push({
        id: String(Date.now()), date: today, time: hh,
        amt: Math.round(amt * 100) / 100, cat: cat,
        note: ($('#exp-note').value || '').trim(),
        place: place, placeRef: placeRef,
      });
      recordSave();
      $('#exp-amt').value = $('#exp-note').value = $('#exp-place').value = '';
      selectCategory(CATS[0]);
      refreshLedger();
      const b0 = budgetTotalCents();
      if (b0) {
        const p0 = Math.round(allSum * 100) / b0 * 100;
        const p1 = Math.round((allSum + Math.round(amt * 100) / 100) * 100) / b0 * 100;
        if ((p1>=80&&p0<80)||(p1>=100&&p0<100)) alert((p1 > 100 ? '已超支！' : '预算已用 ' + Math.round(p1) + '%') + '，注意控制花费');
      }
    }
    delegate(views.record, 'click', {
      '#exp-save': saveExpense,
      '.cat-btn': el => selectCategory(el.dataset.cat),
      '.pk-chip.exp-cat-sel': el => {
        openPicker('分类', CATS.map(cc => ({label:cc, value:cc, active:cc === el.dataset.val})), it => {
          el.dataset.val = it.value; el.textContent = it.value + ' ▾';
        });
      },
      '.exp-row[data-exp],.exp-edit': el => {
        state.expEdit = el.dataset.exp || el.dataset.id;
        refreshLedger();
      },
      '.exp-edit-cancel': () => { state.expEdit = null; refreshLedger(); },
      '.exp-edit-del,.exp-del': (el, ev) => {
        ev.stopPropagation();
        if (el.classList.contains('exp-edit-del')) pushUndo('删除流水');
        state.exp = (state.exp || []).filter(x => x.id !== el.dataset.id);
        state.expEdit = null;
        recordSave();
        refreshLedger();
      },
      '.exp-edit-save': el => {
        const row = el.closest('.exp-edit-row');
        if (!row) return;
        let amt;try{amt=Core.fen(row.querySelector('.exp-edit-amt').value).valueOf()/100;}catch(e){v7Toast(e.message);return;}
        if (!(amt > 0)) { alert('金额要大于 0'); return; }
        const x = (state.exp || []).find((e2) => e2.id === el.dataset.id);
        if (!x) return;
        x.amt = Math.round(amt * 100) / 100;
        x.cat = row.querySelector('.exp-cat-sel').dataset.val || '其他';
        x.note = (row.querySelector('.exp-edit-note').value || '').trim();
        x.place = (row.querySelector('.exp-edit-place').value || '').trim();
        x.placeRef = null;
        x.edited = true;
        if (x.place) {
          for (let di = 0; di < TRIP.days.length && !x.placeRef; di += 1) {
            for (let si = 0; si < TRIP.days[di].stops.length; si += 1) {
              if (TRIP.days[di].stops[si].name === x.place) { x.placeRef = di + '-' + si; break; }
            }
          }
        }
        state.expEdit = null;
        recordSave();
        refreshLedger();
      }
    });
    const note = $('#note-box');
    if (note) {
      const owner=TRIP.name;
      note.addEventListener('input',()=>{
        const notes=readNotesFor(owner);notes[today]=note.value;
        localStorage.setItem('travel-app-note-'+owner,JSON.stringify(notes));
        if(TRIP&&TRIP.name===owner)state.notes=notes;
      });
    }
  }

  // ── 预订清单（基础：该订/该约的，一样别漏） ──
  const BK_CATS = ['餐饮', '交通', '门票', '住宿', '购物', '其他'];
  function isHotelStayStop(n) {
    if (!/入住|酒店|民宿|客栈|宾馆/.test(n)) return false;
    if (/取行李|拿行李|退房|寄存|前台|回酒店|返回酒店|回宾馆|洗澡|轻装|放行李|放东西|早餐|午饭|午餐|晚饭|晚餐/.test(n)) return false;
    return true;
  }
  function hotelBaseName(n) {
    let s = String(n || '');
    const i = s.search(/[:：]/);
    if (i >= 0) s = s.slice(i + 1);
    s = s.replace(/[（(].*$/, '').trim();
    return s || n;
  }
  // 把同一家酒店的多天停靠合并成一次住宿：入住日 → 退房日（下一家入住日或行程末日），含晚数
  function hotelStays() {
    const raw = [];
    TRIP.days.forEach((d, i) => {
      (d.stops || []).forEach((st, s) => {
        const nm = st.name || '';
        if (!isHotelStayStop(nm)) return;
        if (raw.some((x) => x.day === i)) return; // 同一天多个酒店相关停靠只取第一个
        raw.push({ day: i, stop: s, label: nm, base: hotelBaseName(nm), arrive: st.arrive_at || '', st: st });
      });
    });
    raw.forEach((h, k) => {
      const nxt = raw[k + 1];
      const inDate = TRIP.days[h.day].date;
      const outDate = nxt ? TRIP.days[nxt.day].date : (TRIP.days[TRIP.days.length - 1] || {}).date;
      let nights = 1;
      try { nights = Math.round((new Date(outDate + 'T00:00:00') - new Date(inDate + 'T00:00:00')) / 86400000); } catch (e) { nights = 1; }
      h.checkIn = inDate; h.checkOut = outDate; h.nights = Math.max(1, nights || 1);
    });
    return raw;
  }
  // 酒店总价：改价覆盖 → 入住站 ticket.price → note 里解析 → 这段住宿期间同酒店任一停靠点的 ticket/note 里找
  function hotelBasePrice(h) {
    const t = h.st && h.st.ticket;
    if (t && t.price != null && isFinite(Number(t.price))) return Number(t.price);
    let p0 = bkParsePrice(t && t.note);
    if (p0 != null) return p0;
    try {
      for (let i = h.day; i < TRIP.days.length; i += 1) {
        const d = TRIP.days[i];
        if (d.date >= h.checkOut && i > h.day) break;
        for (const st of (d.stops || [])) {
          if (!st.ticket) continue;
          if (hotelBaseName(st.name) !== h.base && (st.name || '').indexOf(h.base) < 0) continue;
          if (st.ticket.price != null && isFinite(Number(st.ticket.price))) return Number(st.ticket.price);
          const pp = bkParsePrice(st.ticket.note);
          if (pp != null) return pp;
        }
      }
    } catch (e) { /* 忽略 */ }
    return null;
  }
  function bkParsePrice(txt) {
    const m = String(txt || '').match(/¥\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*元/);
    if (!m) return null;
    const v = Number(m[1] != null ? m[1] : m[2]);
    return isFinite(v) && v > 0 ? v : null;
  }
  // 预订项 → 开销分类（识别不了返回 null，让用户选）
  function bkClassify(it) {
    if(it.kind==='大交通')return '交通';if(it.kind==='住宿')return '住宿';
    const text = (it.label || '') + ' ' + (it.note || '');
    if (/餐|饭|火锅|小吃|夜宵|烧烤|甜品|咖啡|茶馆|喝茶/.test(text)) return '餐饮';
    if (/门票|景区|景点|公园|植物园|寺|游船|索道|观光|演出|博物馆|岛/.test(text)) return '门票';
    if (/高铁|火车|动车|飞机|航班|轮渡|码头|巴士|地铁|打车|接机|送机|租车|船票/.test(text)) return '交通';
    if (/酒店|民宿|客栈|入住|住宿|宾馆/.test(text)) return '住宿';
    if (/购物|伴手礼|特产|商场|免税|超市/.test(text)) return '购物';
    if (it.kind === '大交通') return '交通';
    if (it.kind === '住宿') return '住宿';
    if (it.kind === '票务') return '门票';
    if (BK_CATS.indexOf(it.kind) >= 0) return it.kind;
    return null;
  }
  function bookingItems() {
    const items = [];
    const seenTp = new Set();
    const isHotelName = (n) => /入住/.test(n) ||
      (/酒店|民宿|客栈/.test(n) && !/取行李|退房|寄存|前台|回酒店|返回酒店|拿行李/.test(n));
    const isTransportName = (n) => /高铁|飞机|航班|轮渡|火车|动车/.test(n) || /(^|[^0-9A-Z])(G|MU|HU|CZ|ZH|KN)[0-9]{2,}/.test(n);

    TRIP.days.forEach((d, i) => {
      // 1) 大交通：先收 leg（高铁/飞机/轮渡等），再收交通类 stop（按班次号去重）
      (d.legs || []).forEach((lg) => {
        if (!/高铁|飞机|航班|轮渡|火车|动车|巴士/.test(lg.mode)) return;
        const key = lg.mode + '|' + lg.from + '|' + lg.to;
        seenTp.add(key);
        items.push({
          key: 'tp-leg-' + i + '-' + lg.from + lg.to, day: i, kind: '大交通',
          label: lg.from + ' → ' + lg.to + '（' + lg.mode + '）',
          date: d.date, time: '', note: lg.note || '',
          price: lg.price != null ? Number(lg.price) : bkParsePrice(lg.note),
        });
      });
      d.stops.forEach((st, s) => {
        // 住宿类 stop 交给 hotelStays() 统一合并成「入住→退房」一条，这里跳过
        if (isHotelName(st.name)) return;
        // 交通类 stop → 归大交通；与 leg 重复（同班次号 / 同站同价）就跳过
        if (isTransportName(st.name)) {
          const m = st.name.match(/(G|MU|HU|CZ|ZH|KN)([0-9]{2,})/);
          const dupF = m && [...seenTp].some((k) => k.includes(m[1] + m[2]));
          const stationBase = (n) => String(n || '').replace(/[（(].*$/, '').trim();
          const pr = (st.ticket && st.ticket.price != null) ? Number(st.ticket.price) : null;
          const effPrice = (x) => {
            const ov = state.done && state.done['bkp:' + x.key];
            return (typeof ov === 'number' && isFinite(ov)) ? ov : x.price;
          };
          const dupS = items.some((x) => {
            if (x.kind !== '大交通' || x.day !== i || pr == null) return false;
            const xp = effPrice(x);
            if (xp == null || Math.abs(xp - pr) >= 0.01) return false;
            const L = String(x.label).split('（')[0].split(' → ');
            return L.some((t) => stationBase(t) === stationBase(st.name));
          });
          const dup = dupF || dupS;
          if (!dup) {
            items.push({
              key: 'tp-' + i + '-' + s, day: i, kind: '大交通', label: st.name,
              date: d.date, time: st.arrive_at,
              note: (st.ticket && st.ticket.note ? st.ticket.note + ' · ' : '') +
                (st.ticket && st.ticket.price != null ? '¥' + st.ticket.price : ''),
              price: (st.ticket && st.ticket.price != null) ? Number(st.ticket.price) : bkParsePrice(st.ticket && st.ticket.note),
            });
          }
          return;
        }
        if (st.ticket && st.ticket.required) {
          items.push({
            key: 'tk-' + i + '-' + s, day: i, kind: '票务', label: st.name,
            date: d.date, time: st.arrive_at,
            note: (st.last_entry ? '最晚入场 ' + st.last_entry + ' · ' : '') +
              (st.ticket.price != null ? '¥' + st.ticket.price : '免费/预约'),
            price: st.ticket.price != null ? Number(st.ticket.price) : bkParsePrice(st.ticket.note),
          });
        }
      });
    });
    // 住宿：每段住宿一条（入住日 → 退房日 · N 晚 · 总价；"每晚/晚"标价按晚数折算总价）
    hotelStays().forEach((h) => {
      let hp = hotelBasePrice(h);
      const perNight = /[\/／]\s*晚|每晚|元[\/／]晚|元每晚/.test(h.label + ' ' + ((h.st && h.st.ticket && h.st.ticket.note) || ''));
      if (hp != null && perNight) hp = Math.round(hp * h.nights * 100) / 100;
      items.push({
        key: 'ht-' + h.day + '-' + h.stop, day: h.day, kind: '住宿', label: h.label,
        date: h.checkIn, time: h.arrive,
        note: '入住→退房 ' + h.nights + ' 晚' + (perNight && hp != null ? ' · 总价 ¥' + hp : ''), isHotel: true,
        checkIn: h.checkIn, checkOut: h.checkOut, nights: h.nights,
        price: hp,
      });
    });
    // 用户改过价（state.done['bkp:'+key]）优先
    items.forEach((it) => {
      const ov = state.done && state.done['bkp:' + it.key];
      if (typeof ov === 'number' && isFinite(ov)) it.price = ov;
    });
    items.sort((a, b) => (a.day - b.day) || 0);
    return items;
  }

  // 数字输入底部面板（改价用）
  function openPriceEditor(title, cur, onOk) {
    const old = document.getElementById('pk-price-mask');
    if (old) old.remove();
    const m = document.createElement('div');
    m.id = 'pk-price-mask';
    m.className = 'picker-mask';
    m.innerHTML = '<div class="picker-sheet" style="max-height:52vh"><div class="pk-bar"><span class="pk-title">' + esc(title) + '</span><button type="button" class="pk-close" id="pkp-close" aria-label="关闭">✕</button></div>' +
      '<div style="padding:4px 18px 20px"><input id="pkp-input" type="number" inputmode="decimal" step="0.01" min="0" placeholder="总价（元）" value="' + (cur != null ? cur : '') + '" style="width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface-2);color:var(--ink);font-size:17px">' +
      '<div style="display:flex;gap:10px;margin-top:12px"><button type="button" class="bk-tick" id="pkp-save" style="flex:1;padding:11px">保存</button><button type="button" class="bk-tick" id="pkp-cancel" style="flex:1;padding:11px">取消</button></div></div></div>';
    document.body.appendChild(m);
    requestAnimationFrame(() => { try { m.classList.add('show'); } catch (e) { m.classList.add('show'); } });
    const close = () => { m.classList.remove('show'); setTimeout(() => { try { m.remove(); } catch (e) { /* 忽略 */ } }, 220); };
    m.addEventListener('click', (e) => { if (e.target === m) close(); });
    const q = (sel) => m.querySelector(sel);
    q('#pkp-close').addEventListener('click', close);
    q('#pkp-cancel').addEventListener('click', close);
    q('#pkp-save').addEventListener('click', () => {
      const raw = q('#pkp-input').value;
      if (raw === '' || !isFinite(Number(raw)) || Number(raw) < 0) { alert('请输入正确的价格（元）'); return; }
      const v = Math.round(Number(raw) * 100) / 100;
      close();
      try { onOk(v); } catch (e) { /* 忽略 */ }
    });
    try { applyLang(m); } catch (e) { /* 忽略 */ }
  }

  // 预订打勾 = 已订 → 自动按「用到的当天」记一笔开销到流水；取消打勾则撤掉那笔
  function bkExpOf(key) {
    return (state.exp || []).find((e) => e.bkKey === key);
  }
  function syncBookingExpenses(allowPrompt) {
    if (!TRIP) return false;
    const items = bookingItems();
    const validKeys = {};
    items.forEach((it) => { validKeys[it.key] = it; });
    let changed = false;
    // 1) 不再勾选的 → 删掉对应的自动流水
    const before = (state.exp || []).length;
    state.exp = (state.exp || []).filter(e=>{
      if(!e.bkKey)return true;
      if(!validKeys[e.bkKey]||(!state.done['bk:'+e.bkKey]&&e.edited)){
        delete e.bkKey;e.auto=false;e.reviewNeeded=true;changed=true;return true;
      }
      return !!state.done['bk:'+e.bkKey];
    });
    if ((state.exp || []).length !== before) changed = true;
    // 2) 已勾选但还没有流水的 → 补记
    let promptItem = null;
    items.forEach((it) => {
      if (!state.done['bk:' + it.key]) return;
      const cat0 = bkClassify(it);
      const amt0 = it.price != null ? Number(it.price) : 0;
      const ex = bkExpOf(it.key);
      if (ex) {
        if (ex.auto && !ex.edited) {
          const nAmt = Math.round(amt0 * 100) / 100;
          const nNote = '预订 · ' + it.label + (nAmt > 0 ? '' : '（待补金额）');
          if (ex.amt !== nAmt || ex.date !== it.date || ex.time !== (it.time || '12:00') || ex.note !== nNote || (ex.catAuto && cat0 && ex.cat !== cat0)) {
            ex.amt = nAmt; ex.date = it.date; ex.time = it.time || '12:00'; ex.note = nNote;
            if (cat0) { ex.cat = cat0; ex.catAuto = true; }
            changed = true;
          }
        }
        if (!cat0 && !promptItem && allowPrompt && !ex.catAuto) promptItem = { key: it.key, label: it.label };
        return;
      }
      const cat = cat0;
      const amt = amt0;
      state.exp = state.exp || [];
      state.exp.push({
        id: 'bk-' + it.key + '-' + Date.now(),
        date: it.date || todayStr(), time: it.time || '12:00',
        amt: Math.round(amt * 100) / 100, cat: cat || '其他',
        note: '预订 · ' + it.label + (amt > 0 ? '' : '（待补金额）'),
        place: '', placeRef: null, bkKey: it.key, auto: true, catAuto: !!cat,
      });
      changed = true;
      if (!cat && !promptItem) promptItem = { key: it.key, label: it.label };
    });
    if (changed) recordSave();
    // 3) 自动识别不了分类 → 弹底部选择器让用户选
    if (allowPrompt && promptItem) {
      setTimeout(() => {
        openPicker('这笔开销属于哪类？', BK_CATS.map((cc) => ({ label: cc, value: cc })), (pick) => {
          const e = bkExpOf(promptItem.key);
          if (e) { e.cat = pick.value; e.catAuto = true; recordSave(); }
          try { syncBookingExpenses(true); } catch (e2) { /* 忽略 */ }
          if (state.tab === 'booking') renderBooking();
          if (state.tab === 'record') renderRecord();
        });
      }, 80);
    }
    return changed;
  }

  function renderBooking() {
    recordLoad();
    try { syncBookingExpenses(false); } catch (e) { /* 忽略 */ }
    const items = bookingItems();
    const done = items.filter((it) => state.done['bk:' + it.key]).length;
    const byDay = {};
    items.forEach((it) => {
      (byDay[it.day] = byDay[it.day] || []).push(it);
    });

    const html = Object.keys(byDay).map((di) => {
      const d = TRIP.days[Number(di)];
      const rows = byDay[di].map((it) => {
        const isDone = !!state.done['bk:' + it.key];
        let sub = d.date + (it.time ? ' · ' + it.time : '');
        if (it.isHotel) {
          sub = it.checkIn.slice(5).replace('-', '/') + ' 入住 → ' + it.checkOut.slice(5).replace('-', '/') + ' 退房 · ' + it.nights + ' 晚';
          sub += ' · <b class="bk-price">' + (it.price != null ? '总价 ¥' + it.price : '总价未填') + '</b>';
        } else if (it.note) {
          sub += ' · ' + esc(it.note);
        }
        return '<div class="bk-item' + (isDone ? ' done' : '') + '" data-bkey="' + esc(it.key) + '">' +
          '<span class="bk-kind k-' + (it.kind === '票务' ? 'ticket' : it.kind === '大交通' ? 'tp' : 'hotel') + '">' + it.kind + '</span>' +
          '<div class="bk-body">' +
            '<div class="bk-label">' + esc(it.label) + '</div>' +
            '<div class="bk-sub">' + sub + '</div>' +
          '</div>' +
          '<button class="bk-tick' + (isDone ? ' on' : '') + '" data-key="' + it.key + '">' + (isDone ? '✓ 已订' : '待订') + '</button>' +
        '</div>';
      }).join('');
      return '<div class="bk-day"><div class="bk-day-title">' + d.date + ' · D' + (Number(di) + 1) + '</div>' + rows + '</div>';
    }).join('');

    views.booking.innerHTML =
      '<div class="card" style="margin-top:0"><h2>预订清单<span class="hint">AI 不代订——按清单自己订，订好打个勾 · ' + done + '/' + items.length + '</span></h2>' +
        '<div class="m-sub" style="margin:2px 0 8px">打勾 = 已订，自动按用到的当天记一笔开销到「记录」的流水；取消打勾会撤掉那笔（金额/分类可在记录页编辑）</div>' +
        (items.length ? html : '<div class="m-empty">这份行程里没有识别到需要预订的项。</div>') +
      '</div>';

    // v7：整行点击 → 改金额/房价（原来每行一个「改金额」文字链已删）；点右侧「待订/已订」不触发
    views.booking.querySelectorAll('.bk-item[data-bkey]').forEach((el) => {
      el.addEventListener('click', (ev) => {
        if (ev.target.closest('.bk-tick')) return;
        const bkey = el.dataset.bkey;
        const it = bookingItems().find((x) => x.key === bkey);
        if (!it) return;
        const title = (it.isHotel ? '住宿总价（' + it.nights + ' 晚）' : '这项预订金额') + ' · ' + it.label;
        openPriceEditor(title, it.price, (v) => {
          state.done['bkp:' + bkey] = v;
          saveDone();
          try { syncBookingExpenses(false); } catch (e) { /* 忽略 */ }
          renderBooking();
        });
      });
    });
    views.booking.querySelectorAll('.bk-tick').forEach((el) => {
      el.addEventListener('click', () => {
        const bkey = el.dataset.key;
        const key = 'bk:' + bkey;
        state.done[key] = !state.done[key];
        saveDone();
        buzz();
        try { syncBookingExpenses(true); } catch (e) { /* 忽略 */ }
        renderBooking();
      });
    });
  }

  // ── 预算（整数分 + 每人/合计分开） ─────────────
  function money(cents) {
    if (cents == null) return '—';
    const n = cents / 100;
    return '¥' + n.toLocaleString('zh-CN', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  }
  // 行程总预算（整数分）：优先各科目合计 → target_total → target_per_person×人数
  function budgetTotalCents() {
    return Core.budgetOf(TRIP);
  }

  function renderBudget() {
    const b = TRIP.budget;
    if (!b) {
      views.budget.innerHTML = '<div class="card" style="margin-top:0"><h2>预算</h2><div class="m-empty">这份行程没有设置预算——新建行程时填「预算 ¥」即可；不填也能正常记账。</div></div>';
      return;
    }
    const party = b.party_size || 1;
    const bItems = Array.isArray(b.items) ? b.items : [];   // 新建行程的预算只有总额（没有分科目 items）
    const rows = bItems.map((it) => {
      const per = it.per_person != null ? money(it.per_person) : '—';
      const tot = it.total != null ? money(it.total) : (it.per_person != null ? money(it.per_person * party) : '—');
      return '<tr><td><b>' + esc(it.cat) + '</b><div class="bk-sub">' + esc(it.note || '') + '</div></td>' +
        '<td class="num">' + per + '</td><td class="num">' + tot + '</td></tr>';
    }).join('');
    views.budget.innerHTML =
      '<div class="card" style="margin-top:0">' +
        '<h2>预算<span class="hint">' + esc(b.currency || 'CNY') + ' · 整数分（' + (b.scale || 2) + ' 位） · ' + party + ' 人</span></h2>' +
        '<div class="bk-summary">' +
          (b.target_per_person != null ? '<div class="bk-stat"><b>' + money(b.target_per_person) + '</b><span>目标 / 人</span></div>' : '') +
          (b.target_total != null ? '<div class="bk-stat"><b>' + money(b.target_total) + '</b><span>目标 / ' + party + ' 人合计</span></div>' : '') +
        '</div>' +
        (bItems.length
          ? ('<table class="bk-table"><thead><tr><th>科目</th><th class="num">每人</th><th class="num">' + party + ' 人合计</th></tr></thead><tbody>' + rows + '</tbody></table>')
          : '<div class="m-sub" style="margin-top:6px">这是新建行程时填的「总预算」——没有分科目明细，实际花销见下方分类统计。</div>') +
        (b.actual_note ? '<div class="bk-note">⚠ ' + esc(b.actual_note) + '</div>' : '') +
        (b.checkedAt ? '<div class="m-sub" style="margin-top:8px">核对于 ' + esc(b.checkedAt) + '</div>' : '') +
        '<div class="m-sub" style="margin-top:6px">' + esc(b.note || '') + '</div>' +
      '</div>' +
      (function () {
        const exps = readExpFor(TRIP.name);
        const totalExp = exps.reduce((a, x) => a + (Number(x.amt) || 0), 0);
        const byCat = {};
        exps.forEach((x) => { const cc = x.cat || '其他'; byCat[cc] = (byCat[cc] || 0) + (Number(x.amt) || 0); });
        const catRows = Object.keys(byCat).map((cc) => '<tr><td>' + esc(cc) + '</td><td class="num">¥' + byCat[cc].toFixed(2) + '</td></tr>').join('');
        let budgetTotal = null;
        try {
          const bt = budgetTotalCents();
          if (bt != null && isFinite(bt)) budgetTotal = bt / 100;
        } catch (e4) { /* 忽略 */ }
        let gap = '';
        if (budgetTotal != null) {
          const diff = totalExp - budgetTotal;
          gap = '<div class="bk-note" style="margin-top:8px">实际记账 ¥' + totalExp.toFixed(2) + ' / 预算合计 ¥' + budgetTotal.toFixed(2) + ' → ' +
            (diff >= 0 ? '超 ¥' : '剩 ¥') + Math.abs(diff).toFixed(2) + '</div>';
        }
        return '<div class="card"><h2>实际花费<span class="hint">来自「记录」页记的账 · ' + exps.length + ' 笔</span></h2>' +
          (catRows ? '<table class="bk-table"><thead><tr><th>分类</th><th class="num">实际</th></tr></thead><tbody>' + catRows + '</tbody></table>' : '<div class="m-empty">还没记账——去「记录」页记一笔。</div>') +
          gap + (exps.length ? '<div class="m-sub" style="margin-top:6px">合计 <b>¥' + totalExp.toFixed(2) + '</b></div>' : '') +
        '</div>';
      })();
  }

  // ── 资料（本地知识库检索） ───────────────────
  // 资料检索：给「问 AI」提供内置资料片段作依据
  function kbRetrieve(q, topN) {
    const kw = String(q || '').toLowerCase();
    const grams = [];
    for (let i = 0; i < kw.length - 1; i += 1) {
      const g = kw.slice(i, i + 2);
      if (/[\u4e00-\u9fa5a-z0-9]{2}/.test(g) && !/[\s，。？！；：、,.?!;:（）()「」『』"'\-]/.test(g)) grams.push(g);
    }
    const scored = [];
    for (const doc of (typeof KB !== 'undefined' && KB ? KB : [])) {
      const text = (doc.name + '\n' + (doc.text || '')).toLowerCase();
      let sc = 0;
      for (const g of grams) { if (text.indexOf(g) >= 0) sc += 1; }
      if (sc > 0) scored.push({ doc: doc, sc: sc });
    }
    scored.sort((a, b) => b.sc - a.sc);
    return scored.slice(0, topN || 2).map((x) => '【' + x.doc.name + '】\n' + String(x.doc.text || '').slice(0, 700)).join('\n\n');
  }

  function renderMaterials() {
    views.materials.innerHTML =
      '<div class="card" style="margin-top:0"><h2>资料 · 城市知识库<span class="hint">本地检索，共 ' + KB.length + ' 份</span></h2>' +
        '<input type="search" id="kb-search" class="kb-search" placeholder="搜：如「南京博物院」「睡到自然醒」「观光电瓶车」…">' +
        '<div id="kb-results"></div>' +
        '<div class="sync-row" style="margin-top:12px"><input type="text" id="kb-ai-q" class="kb-search" style="flex:1" placeholder="问 AI（自动参考内置资料）：如「鼓浪屿怎么去」"><button class="bk-tick" id="kb-ai-go">问 AI</button></div>' +
        '<div class="m-sub" id="kb-ai-out" style="margin-top:8px;white-space:pre-wrap"></div>' +
      '</div>';
    const box = $('#kb-search');
    const results = $('#kb-results');
    syncBadge();
    function renderResults(q) {
      const kw = (q || '').trim();
      const out = [];
      for (const doc of KB) {
        if (!kw) {
          out.push('<div class="mat-item"><span class="m-ic">📘</span><div><div>' + esc(doc.name) + '</div><div class="m-sub">' + esc(doc.sub || '') + '</div></div></div>');
          continue;
        }
        const idx = (doc.name + '\n' + doc.text).toLowerCase().indexOf(kw.toLowerCase());
        if (idx < 0) continue;
        const text = doc.name + '\n' + doc.text;
        let st = Math.max(0, idx - 40);
        let en = Math.min(text.length, idx + kw.length + 120);
        let snippet = text.slice(st, en);
        if (st > 0) snippet = '…' + snippet;
        if (en < text.length) snippet = snippet + '…';
        const parts = snippet.toLowerCase().split(kw.toLowerCase());
        const joined = parts.join('<mark>' + esc(kw) + '</mark>');
        out.push('<div class="mat-item"><span class="m-ic">📘</span><div><div>' + esc(doc.name) + '</div><div class="m-sub">' + joined.replace(/\n/g, ' ⏎ ') + '</div></div></div>');
      }
      results.innerHTML = out.length
        ? out.join('')
        : '<div class="m-empty">没有命中「' + esc(kw) + '」——这份资料可能在 DSH 的 kb 里，回去用 kb.cmd search 查。</div>';
    }
    box.addEventListener('input', () => renderResults(box.value));
    renderResults('');
    const aiGo = $('#kb-ai-go');
    if (aiGo) aiGo.addEventListener('click', async () => {
      const q = ($('#kb-ai-q') ? $('#kb-ai-q').value : '') || ''; const out = $('#kb-ai-out');
      if (!q) return;
      if (!aiReady()) { if (out) out.textContent = '未配置 AI（设置 → AI 助手）'; return; }
      if (out) out.textContent = '思考中…';
      aiGo.disabled = true;
      try {
        const ctx = TRIP ? ('当前行程：' + TRIP.name + '，' + TRIP.days.length + ' 天。') : '';
        let kbCtx = '';
        try { kbCtx = kbRetrieve(q, 2); } catch (e2) { /* 忽略 */ }
        const reply = await aiChat([
          { role: 'system', content: '你是旅行助手，用中文简洁回答，多给可执行建议。若给了「参考内置资料」，请优先依据资料作答，并注明出自哪份资料；资料没覆盖的再用常识补充。' },
          { role: 'user', content: ctx + (kbCtx ? ('参考内置资料：\n' + kbCtx + '\n\n') : '') + '我的问题：' + q },
        ],{anchor:aiGo});
        if (out) out.textContent = reply;
      } catch (e) { if(out)out.textContent='';aiError(aiGo,e); }
      finally { aiGo.disabled = false; }
    });
  }

  // ── 设置（同步 / 外观 / 关于） ─────────────────
  // ── AI 助手（用户自填 OpenAI 兼容接口；逐站不提供任何模型/中转服务） ──
  const AI_BASE_PRESETS = ['https://api.deepseek.com/v1', 'https://dashscope.aliyuncs.com/compatible-mode/v1', 'https://api.moonshot.cn/v1', 'https://ark.cn-beijing.volces.com/api/v3', 'https://open.bigmodel.cn/api/paas/v4', 'https://api.openai.com/v1', 'https://generativelanguage.googleapis.com/v1beta/openai/'];
  const AI_MODEL_PRESETS = ['deepseek-chat', 'deepseek-reasoner', 'qwen-plus', 'qwen-max', 'qwen-turbo', 'kimi-k3', 'kimi-latest', 'moonshot-v1-8k', 'moonshot-v1-32k', 'doubao-seed-2-1-lite-260915', 'glm-4-flash', 'glm-4-plus', 'glm-4-air', 'gpt-4o-mini', 'gpt-4o', 'gemini-2.0-flash', 'gemini-2.5-flash', 'gemini-2.5-pro'];
  // v7.0.0-p11：七家主流供应商（使用说明/预设对照）
  const AI_PROVIDERS = [
    {name:'DeepSeek', url:'https://api.deepseek.com/v1', models:'deepseek-chat / deepseek-reasoner'},
    {name:'通义千问', url:'https://dashscope.aliyuncs.com/compatible-mode/v1', models:'qwen-plus / qwen-max / qwen-turbo'},
    {name:'Kimi', url:'https://api.moonshot.cn/v1', models:'kimi-k3 / kimi-latest'},
    {name:'豆包（火山方舟）', url:'https://ark.cn-beijing.volces.com/api/v3', models:'doubao-seed-2-1-lite-260915 或接入点 ep-…'},
    {name:'智谱 GLM', url:'https://open.bigmodel.cn/api/paas/v4', models:'glm-4-flash / glm-4-plus / glm-4-air'},
    {name:'OpenAI GPT', url:'https://api.openai.com/v1', models:'gpt-4o-mini / gpt-4o'},
    {name:'Google Gemini', url:'https://generativelanguage.googleapis.com/v1beta/openai/', models:'gemini-2.0-flash / gemini-2.5-flash / gemini-2.5-pro'},
  ];
  // 展示名（官网写法/大小写）；请求时仍用 API ID（值）
  const AI_MODEL_LABELS = {
    'deepseek-chat': 'DeepSeek-Chat', 'deepseek-reasoner': 'DeepSeek-Reasoner',
    'qwen-plus': 'Qwen-Plus', 'qwen-max': 'Qwen-Max', 'qwen-turbo': 'Qwen-Turbo',
    'glm-4-flash': 'GLM-4-Flash', 'glm-4-plus': 'GLM-4-Plus', 'glm-4-air': 'GLM-4-Air',
    'moonshot-v1-8k': 'Moonshot-v1-8K', 'moonshot-v1-32k': 'Moonshot-v1-32K', 'kimi-latest': 'Kimi-Latest',
    'gpt-4o-mini': 'GPT-4o-mini', 'gpt-4o': 'GPT-4o',
    'kimi-k3': 'Kimi-K3', 'doubao-seed-2-1-lite-260915': '豆包-Seed-2.1-Lite',
    'gemini-2.0-flash': 'Gemini-2.0-Flash', 'gemini-2.5-flash': 'Gemini-2.5-Flash', 'gemini-2.5-pro': 'Gemini-2.5-Pro',
  };
  function aiModelLabel(id) { return AI_MODEL_LABELS[id] || id; }
  function aiError(anchor,err){
    if(!anchor?.isConnected)return;
    const host=anchor.closest('.card')||anchor.parentElement;
    host.querySelector('.v7-ai-error')?.remove();
    const bar=document.createElement('div');bar.className='v7-ai-error';bar.setAttribute('role','alert');
    const label=document.createElement('span');label.textContent=err.message||'请求失败，请稍后再试';
    const retry=document.createElement('button');retry.type='button';retry.className='bk-tick';retry.textContent='重试';
    retry.onclick=()=>{bar.remove();anchor.click();};bar.append(label,retry);anchor.after(bar);
  }
  function aiCfg() {
    return window.TravelAI.config();
  }
  function aiSave(cfg) { try{window.TravelAI.save(cfg);const el=$('#ai-key');if(el)el.value='';return true;}catch(e){aiError($('#ai-save-test'),e);return false;} }
  function aiReady() { const c=aiCfg();return !!(c.hasKey&&c.base_url&&c.model); }
  let aiTestingFlag = false;
  function aiSig(cfg) { cfg = cfg || aiCfg(); return (cfg.base_url || '') + '|' + (cfg.model || '') + '|' + String(cfg.revision||0); }
  function aiStatusGet() { try { return JSON.parse(localStorage.getItem('travel-app-ai-status') || 'null'); } catch (e) { return null; } }
  function aiStatusSet(s) { try { if (s) localStorage.setItem('travel-app-ai-status', JSON.stringify(s)); else localStorage.removeItem('travel-app-ai-status'); } catch (e) { /* 忽略 */ } }
  function aiDotState() {
    if (aiTestingFlag) return 'wait';
    const cfg = aiCfg();
    if (!cfg.base_url || !cfg.hasKey || !cfg.model) return 'idle';
    const s = aiStatusGet();
    if (!s || s.sig !== aiSig(cfg)) return 'idle';
    return s.ok ? 'ok' : 'bad';
  }
  function aiStatusText() {
    if (aiTestingFlag) return '测试中…';
    const cfg = aiCfg();
    if (!cfg.base_url || !cfg.hasKey) return '未配置 · 填好地址与 Key 后点右侧「测试连接」';
    if (!cfg.model) return '未完成 · 请填写模型名后再测试';
    const s = aiStatusGet();
    if (!s || s.sig !== aiSig(cfg)) return '已配置 · ' + esc(aiModelLabel(cfg.model)) + ' · 未测试';
    if (s.ok) return '已连接 · ' + esc(aiModelLabel(cfg.model)) + (s.msg ? ' · ' + esc(s.msg) : '');
    return '连接失败 · ' + esc((s.msg || '').slice(0, 64));
  }
  async function aiChatCore(messages,opts) {
    return window.TravelAI.chat(messages,opts||{});
  }

  // ── AI 连接记录（请求日志，供「连接记录」框展示） ──
  function aiLogGet() { try { const a = JSON.parse(localStorage.getItem('travel-app-ai-log') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function aiLogSave(a) { try { localStorage.setItem('travel-app-ai-log', JSON.stringify(a.slice(-20))); } catch (e) { /* 忽略 */ } }
  let aiLogExpanded = false;
  function aiLogRender() {
    const box = document.getElementById('ai-log'); if (!box) return;
    const a = aiLogGet().slice(-20);
    const nm = document.getElementById('ai-log-name');
    if (nm) nm.textContent = a.length ? ('连接记录 · ' + a.length + '/20') : '连接记录';
    const tg = document.getElementById('ai-log-toggle');
    if (!a.length) {
      box.innerHTML = '<div class="ai-log-empty">暂无记录 —— 点「测试连接」或使用 AI 功能后，这里会显示每次请求</div>';
      box.classList.remove('expanded');
      if (tg) tg.style.display = 'none';
      return;
    }
    const p2 = (n) => (n < 10 ? '0' : '') + n;
    box.innerHTML = a.slice().reverse().map((x) => {
      const d = new Date(x.t);
      const ts = p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds());
      return '<div class="ai-log-row ' + (x.ok ? 'ok' : 'bad') + '"><span class="ai-log-t">' + ts + '</span><span class="ai-log-dot"></span><span class="ai-log-h">' + esc(x.host || '') + '</span><span class="ai-log-s">' + (x.ok ? '200 OK' : ('失败' + (x.code ? ' ' + x.code : ''))) + ' · ' + (x.ms || 0) + 'ms</span><span class="ai-log-n">' + esc((x.note || '').slice(0, 60)) + '</span></div>';
    }).join('');
    box.classList.toggle('expanded', aiLogExpanded);
    box.scrollTop = 0;
    if (tg) {
      tg.style.display = a.length > 5 ? '' : 'none';
      tg.textContent = aiLogExpanded ? '收起 ▴' : '展开 ▾';
    }
  }
  function aiLogAdd(e) { const a = aiLogGet(); a.push(e); aiLogSave(a); try { aiLogRender(); } catch (x) { /* 忽略 */ } }
  async function aiChat(messages, opts) {
    if (!consented()) throw Error('请先同意《隐私政策》后再使用 AI');
    const cfg = aiCfg();
    let host = '';
    try { let u = String(cfg.base_url || '').replace(/\/+$/, ''); if (!/\/chat\/completions$/.test(u)) u += '/chat/completions'; host = u.replace(/^https?:\/\//, '').split('/')[0]; } catch (e) { /* 忽略 */ }
    const t0 = Date.now();
    try {
      const r = await aiChatCore(messages, opts);
      aiLogAdd({ t: Date.now(), ok: true, host: host, ms: Date.now() - t0, note: cfg.model||'' });
      return r;
    } catch (e) {
      const msg = (e && e.message ? e.message : String(e));
      let code = '';
      const m = /^HTTP (\d{3})/.exec(msg); if (m) code = m[1];
      aiLogAdd({ t: Date.now(), ok: false, host: host, ms: Date.now() - t0, code: code, note: code?'请核对接口、模型、权限与额度':'网络或响应异常' });
      throw e;
    }
  }

  // ── AI 接口/模型 选择说明弹窗 ──
  function closeAiHelp() { const m = document.getElementById('ai-help-mask'); if (m) { m.classList.remove('show'); setTimeout(() => { try { m.remove(); } catch (e) { /* 忽略 */ } }, 160); } }
  function openAiHelp() {
    $('#ai-help-mask')?.remove();
    const mask=document.createElement('div');
    mask.id='ai-help-mask';mask.className='ai-help-mask';
    mask.setAttribute('role','dialog');mask.setAttribute('aria-label','AI 接口与模型');
    mask.innerHTML='<div class="ai-help-card"><div class="ai-help-head"><b>如何选择接口和模型</b><button type="button" class="ai-help-close" id="ai-help-close">关闭</button></div>'+
      '<div class="ai-help-sub">逐站不提供模型、Key 或中转。识别内容将发往你选的服务商，费用和隐私规则请查看其控制台。</div>'+
      '<div class="ai-help-sec">基本用法</div><div class="ai-help-desc">接口地址选下面任一家的 Base URL → 填该家的 API Key → 模型名可下拉选或手填 → 点「保存并测试」。只支持 https 的 OpenAI 兼容接口（/chat/completions）。更换地址后须重新填 Key。</div>'+
      '<div class="ai-help-sec">七家主流供应商</div><div class="ai-help-list">'+AI_PROVIDERS.map(p=>'<div class="ai-help-item"><div class="ai-help-url">'+esc(p.name)+' · '+esc(p.url)+'</div><div class="ai-help-models">'+esc(p.models)+'</div></div>').join('')+'</div>'+
      '<div class="ai-help-sec">常见提示</div><div class="ai-help-desc">401 = Key 无效或过期 · 404 = 接口地址或模型名不对 · 400 = 参数/模型不兼容（App 会自动修正并重试一次）· 超时 = 检查网络。<br>豆包：模型栏填「模型 ID」（带日期后缀，如 doubao-seed-2-1-lite-260915）或接入点 ep-…，不是展示名。<br>Kimi k3 等推理模型不支持 temperature，App 会自动省略。</div></div></div>';
    document.body.appendChild(mask);
    mask.onclick=e=>{if(e.target===mask||e.target.id==='ai-help-close')closeAiHelp();};
    requestAnimationFrame(()=>mask.classList.add('show'));
  }

  const aboutEmail = '2570400276@qq.com';
  const releases = [
    {ver:'9.2.19',date:'2026-12-24',plat:'通用',title:'日记与体检备份 · AI 排版',detail:'全部备份增加日记、体检和照片索引，照片原文件需另存。AI 回复支持粗体、列表和行内代码。自定义高德底图可按行程开启 WGS-84 站点校正。'},
{ver:'9.2.18',date:'2026-12-24',title:'iOS 适配 · 体验修复',detail:'iOS：键盘弹起自动隐藏底部栏、调整 iPad 键盘快捷按钮；文本输入框新增一键清除 ×，玻璃侧栏加模糊、底栏下移放大，浅色模式降白。通用：暖调和极简去掉玻璃模糊，暗色站点卡不再白底；出发前体检卡片全新样式（圆角勾选框 + 进度条）；AI 对话滚动条不压气泡；地图缩放按钮改圆角、底图加载成功即清除误报。'},
{ver:'9.2.17',date:'2026-12-23',title:'启动提速 · 数据安全',detail:'取消开屏 2.1 秒强制等待，首屏就绪即进入；新增启动耗时日志；修复「清空全部数据」调用报错并等待数据库删除；修复低端机玻璃模糊降级被覆盖。'},
{ver:'9.2.16',date:'2026-12-23',title:'玻璃 · 选中态修复',detail:'设置页选中的选项恢复绿底白字可读，分类按钮/皮肤卡强调环恢复。'},
{ver:'9.2.15',date:'2026-12-23',title:'底部栏更透',detail:'玻璃底部 tab 栏再通透一点（渐变 .46→.26），模糊 36px 不变。'},
{ver:'9.2.14',date:'2026-12-23',title:'底部栏玻璃模糊',detail:'底部 tab 栏改半透明玻璃 + 36px 模糊，选中药丸玻璃化。'},
{ver:'9.2.13',date:'2026-12-23',plat:'Android',title:'状态栏真正统一',detail:'Android 11+ edge-to-edge：WebView 画到状态栏/导航栏下、系统栏透明，界面渐变延伸到状态栏；安全区桥按密度换算 CSS px。'},
{ver:'9.2.12',date:'2026-12-23',plat:'Android',title:'全面屏适配',detail:'edge-to-edge 初版：顶栏/抽屉/底栏/弹层加安全区；状态栏/导航栏透明。'},
{ver:'9.2.11',date:'2026-12-23',plat:'Android',title:'状态栏配色统一',detail:'玻璃皮肤的系统状态栏/导航栏颜色改为与渐变呼应（#F2EEF1/#F2F3FD），深色 #14171F/#12151D。'},
{ver:'9.2.10',date:'2026-12-23',title:'体检标题贴合修复',detail:'「出发前体检」标题里 AI 检查胶囊与「7 项」文字拉开间距。'},
{ver:'9.2.9',date:'2026-12-23',title:'清单行「框中框」修复',detail:'卡片内的行前检查清单/预订等条目不再各自成框，改透明行；只外层卡片是玻璃。'},
{ver:'9.2.8',date:'2026-12-23',title:'玻璃渲染优化',detail:'嵌套在已模糊容器里的子元素取消二次 backdrop-filter；固定背景改伪元素层；视图 contain 隔离，滚动更流畅（观感保持 9.2.5）。'},
{ver:'9.2.7',date:'2026-12-23',title:'玻璃观感回退',detail:'恢复全站毛玻璃观感（回退 9.2.6 的减模糊调优）。'},
{ver:'9.2.6',date:'2026-12-23',title:'玻璃性能调优',detail:'减少模糊层、blur 27→18px；底部岛 blur 34→20px；去掉 fixed 背景（观感变轻，随后 9.2.7 回退）。'},
{ver:'9.2.5',date:'2026-12-23',title:'底栏磨砂修复',detail:'底部 tab 栏加强模糊与底色，防止页面文字透出与 tab 重叠。'},
{ver:'9.2.4',date:'2026-12-23',title:'玻璃 3.0 · 全站画风',detail:'全站玻璃化：卡片/条目/输入框/按钮/顶栏/悬浮底栏/抽屉/弹层统一毛玻璃。'},
{ver:'9.2.3',date:'2026-12-23',title:'玻璃 2.0',detail:'彩色光斑背景 + 更透卡片 + 内外描边高光 + 彩色软阴影，深色暗玻璃。'},
{ver:'9.2.2',date:'2026-12-23',title:'界面皮肤新增「玻璃」',detail:'设置 → 界面皮肤新增第三款「玻璃」（手动开启，默认暖调）；低端机自动关模糊。'},
    {ver:'9.2.1',date:'2026-12-22',title:'天地图注记 + 简介补全',detail:'天地图底图补上注记层（街道名/地名）；「功能介绍」补全 1.0 网页版至今的完整历程。'},
    {ver:'9.2.0',date:'2026-12-22',title:'架构收官 · 地基',detail:'翻译表集中、样式分层；构建前自动校验（语法/版本/敏感项门禁）；调试入口统一。'},
    {ver:'9.1.0',date:'2026-12-22',title:'性能与渲染纪律',detail:'列表局部更新、事件委托统一；低端机自动降级：关动画、地图无动画、天气降频。'},
    {ver:'9.0.0',date:'2026-12-22',title:'底层重构：存储与模块化',detail:'照片与增长型数据迁入 IndexedDB 统一存储；地图逻辑拆为独立模块；全局错误边界不再白屏。'},
    {ver:'8.4.0',date:'2026-12-22',title:'隐私与合规',detail:'首次启动同意页、完整隐私政策/用户协议/开源许可；地图源改为 OpenStreetMap（可选天地图/自定义），离线用线路示意图。'},
    {ver:'7.3.0',date:'2026-12-22',title:'回忆簇',detail:'每站照片打卡、旅行日记、足迹地图、行程长图分享与单文件回忆册。'},
    {ver:'7.2.0',date:'2026-12-22',title:'AI 行程大脑',detail:'AI 一键重排当天行程（可撤销）、出发前体检提醒、到站导览（离线知识库兜底）。'},
    {ver:'7.1.0',date:'2026-12-22',title:'保命与钱',detail:'WebDAV 云端备份与恢复、预算环、月度账单 CSV、购票/预约提前提醒。'},
    {ver:'7.0.0-p11',date:'2026-12-22',title:'AI 多供应商连通',detail:'7 家主流供应商预设、最小参数请求、400 自适应重试、错误原因直显。'},
    {ver:'7.0.0-p10',date:'2026-12-21',title:'v7 基线版',detail:'v7 界面与 AI 面板稳定基线：局域网同步、关于与功能介绍完善。'},
    {ver:'v7.0.0-p9',date:'2026-12-21',title:'全新界面与 AI 对话',detail:'四页签布局，行程和地图共用站点编号。新增 AI 对话、流式回复与停止，支持局域网同步、事务存储和离线图片及文档识别。'},
    {ver:'v7.0.0-p8',date:'2026-12-21',title:'新版界面与功能合并',detail:'今天页增加旧数据迁移提示，Android 端使用系统密钥库保护 AI Key。'},
    {ver:'v7.0.0-p7',date:'2026-12-21',title:'行程与地图融合',detail:'可查看全部行程或单天安排。站点编号全程一致，路线按天分段绘制。'},
    {ver:'v7.0.0-p6',date:'2026-12-21',title:'v7 界面改版',detail:'底栏改为今天、行程、记录和预订。顶栏新增可自定义的快捷入口胶囊。'},
    {ver:'v6.56',date:'2026-12-21',title:'界面打磨',detail:'样式层打磨：色彩层次、数字对齐等 CSS-only 调整。'},
    {ver:'v6.55',date:'2026-12-20',title:'AI 助手四个入口',detail:'模型显示官网名称，增加连接状态灯和接口选择帮助弹窗。'},
    {ver:'v6.53',date:'2026-12-20',title:'AI 解析与知识库问答',detail:'修复 AI 解析问题，预算识别忽略人均金额。向 AI 提问时可引用内置知识库。'},
    {ver:'v6.27–v6.52',date:'—',title:'早期版本 · v6.27–v6.52',detail:'中间迭代期（存档有 v6.33 / v6.36 / v6.37 / v6.38 客户版），其余记录由于开发者失误已无法找回。'},
    {ver:'v6.26',date:'2026-12-20',title:'开屏 LOGO 与图标统一',detail:'开屏动画里的 LOGO 换成与桌面图标完全一致（日落渐变 + 白色路线 + 定位钉打勾 + 星芒），原生冷启动启动图同步。'},
    {ver:'v6.25',date:'2026-12-20',title:'图标定稿',detail:'图标换回日落渐变 + 白路线 + 定位钉打勾 + 星芒；客户版体检 0 开发词残留。'},
    {ver:'v6.18–v6.24',date:'2026-12-20',title:'开屏动画',detail:'回退到初始「路线点亮」版，显示「逐站」+ 新标语「逐梦出发，站站抵达」。'},
    {ver:'v6.17',date:'2026-12-19',title:'更名「逐站」',detail:'「旅行执行台」正式更名「逐站」。'},
    {ver:'v6.16',date:'2026-12-19',title:'顶栏行程胶囊',detail:'顶栏行程胶囊完整显示 + ▾ 常显。'},
    {ver:'v6.15',date:'2026-12-19',title:'底部 5 个 tab 新图标',detail:'底部 5 个 tab 换新图标。'},
    {ver:'v6.14',date:'2026-12-19',title:'记一笔 · 地点整合',detail:'记一笔「地点 / 从日程选」整合。'},
    {ver:'v6.13',date:'2026-12-19',title:'底部选择器',detail:'原生下拉全部换成现代「底部选择器」。'},
    {ver:'v6.12',date:'2026-12-19',title:'英文语言模块完善',detail:'英文语言模块完善（110+ 词条）+ 语言切换修复。'},
    {ver:'v6.11',date:'2026-12-19',title:'朋友测试版 v6.11',detail:'旅行执行台朋友测试版（细节未核实，有存档）。'},
    {ver:'v6.9',date:'2026-12-19',title:'PWA 网页版',detail:'旅行执行台-PWA-v6.9 站点包：网页版上传静态托管后 iPhone 用 Safari 打开可添加到主屏当 App 用。'},
    {ver:'v6.8',date:'2026-12-19',title:'新图标 + 开屏动画',detail:'换新图标并加入开屏动画。'},
    {ver:'v6.6',date:'2026-12-19',title:'添加页去重',detail:'添加/新建页去重优化。'},
    {ver:'v6.5',date:'2026-12-19',title:'顶栏改版',detail:'顶栏改版。'},
    {ver:'v6.4',date:'2026-12-19',title:'旅行执行台 朋友测试版',detail:'首次打包「旅行执行台」朋友测试版 APK（18.3MB）：完全离线，行程/记账/清单/记录存本机，内置示例行程。'},
    {ver:'v6.0–v6.3',date:'—',title:'早期版本 · v6.0–v6.3（记录遗失）',detail:'由于开发者失误，部分数据已无法找回——该阶段的更新记录已遗失。'},
    {ver:'v2.x–v5.x',date:'—',title:'网页版迭代期 · v2.x–v5.x（记录遗失）',detail:'由于开发者失误，部分数据已无法找回——网页版迭代期（v2.x–v5.x）的更新记录已遗失。'},
    {ver:'1.0',date:'2026-12-18',title:'网页版 · 一切的开始',detail:'最初是一个网页版：单文件 HTML 的旅行行程/攻略页（「旅行执行台-单文件版.html」，约 301KB 预渲染单文件，v1.0 视觉改版），浏览器打开就能看行程（离线优先的种子）。后来才封成安卓 App——所以 1.0 是网页版。'},
  ];
  function aboutRow(id,label,value='') {
    return '<button type="button" id="'+id+'" class="v7-about-row"><span>'+esc(label)+'</span>'+
      '<small>'+esc(value)+'</small>'+v7icon('chev','ic-16')+'</button>';
  }
  async function copyAboutEmail() {
    try {
      await navigator.clipboard.writeText(aboutEmail);
      v7Toast('已复制');
    } catch(e) {
      const field=document.createElement('textarea');
      field.className='v7-about-copy';
      field.readOnly=true;field.value=aboutEmail;
      document.body.appendChild(field);
      let copied=false;
      try {
        field.focus();field.select();field.setSelectionRange(0,aboutEmail.length);
        copied=document.execCommand('copy');
      } catch(ignore) {} finally { field.remove(); }
      if(copied)v7Toast('已复制');
      else window.prompt('请复制邮箱地址',aboutEmail);
    }
  }
  function closeAboutPrivacy() {
    const mask=$('#about-privacy-mask');
    if(!mask||mask.dataset.closing)return false;
    mask.dataset.closing='1';
    mask.classList.remove('open');
    mask.onkeydown=null;
    if(state.tab==='about')$('#about-privacy')?.focus({preventScroll:true});
    setTimeout(()=>mask.remove(),240);
    return true;
  }
  function openAboutPrivacy() {
    if($('#about-privacy-mask'))return;
    const mask=document.createElement('div');
    mask.id='about-privacy-mask';mask.className='v7-sheet-mask';
    mask.innerHTML='<section class="v7-sheet v7-about-sheet" role="dialog" aria-modal="true" aria-labelledby="about-privacy-title">'+
      '<div class="v7-sheet-h"></div><div class="v7-sheet-title" id="about-privacy-title">隐私政策</div>'+
      '<div class="v7-about-body"><p><b>逐站是本地优先的离线应用</b>：无需注册账号；行程、账单、清单、日记、照片默认仅保存在本机（localStorage / IndexedDB），卸载应用即清除。</p>'+
      '<p><b>我们收集/使用的信息</b>（仅在对应功能使用时）：①位置（天气与地图定位，发送到天气/逆地理服务）②网络状态 ③通知（本地闹钟）④照片（仅存本机）⑤AI 对话内容（发送到你自填的 AI 服务商）⑥同步数据（局域网电脑同步时发送到你指定的电脑）⑦WebDAV 备份（发送到你填写的云盘）。</p>'+
      '<p><b>第三方服务</b>：天气与地理编码 Open-Meteo；逆地理编码 BigDataCloud；地址地理编码 Photon（Komoot 公共实例）；地图底图（默认 OpenStreetMap，可自配天地图/自定义源）；AI 接口（你自填的 OpenAI 兼容服务商）；WebDAV 云盘（你自填）。以上仅传输实现功能所需的最小数据。</p>'+
      '<p><b>数据留存与删除</b>：数据存本机；可随时「导出全部备份」带走；可在本页「删除本机全部数据」一键清除（含照片、行程、设置）。照片原文件需另存。' + (window.__IS_IOS__ ? 'AI Key 保存在系统 Keychain。' : window.AndroidApp ? 'AI Key 用系统 Keystore 加密保存。' : 'AI Key 保存在本机浏览器。') + '</p>'+
      '<p><b>未成年人</b>：本应用供成年人使用；未成年人使用 AI 功能需监护人同意。</p>'+
      '<p><b>联系我们</b>：'+esc(aboutEmail||'')+'。</p></div>'+
      '<div class="sync-row" style="margin-top:10px;flex-wrap:wrap"><button type="button" class="v7-btn-primary" id="about-privacy-ok">我知道了</button><button type="button" class="bk-tick" id="about-terms-btn">用户协议</button><button type="button" class="bk-tick" id="about-wipe">删除本机全部数据</button><button type="button" class="bk-tick" id="about-wipe-consent">撤回同意并清空</button></div></section>';
    const done=mask.querySelector('button');
    done.onclick=closeAboutPrivacy;
    mask.querySelector('#about-privacy-ok').onclick=closeAboutPrivacy;
    mask.querySelector('#about-terms-btn').onclick=()=>{closeAboutPrivacy();setTimeout(openAboutTerms,260);};
    mask.querySelector('#about-wipe').onclick=()=>{if(confirm('删除本机全部数据（含行程、账单、日记、照片、设置、AI Key 和提醒，不可恢复）？'))wipeLocalData();};
    mask.querySelector('#about-wipe-consent').onclick=()=>{if(confirm('撤回同意并清空本机全部数据（含照片、AI Key 和提醒，不可恢复）？'))wipeLocalData();};
    mask.onclick=e=>{if(e.target===mask)closeAboutPrivacy();};
    mask.onkeydown=e=>{
      if(e.key==='Escape')closeAboutPrivacy();
      if(e.key==='Tab'){e.preventDefault();done.focus();}
    };
    document.body.appendChild(mask);
    requestAnimationFrame(()=>{if(!mask.dataset.closing){mask.classList.add('open');done.focus({preventScroll:true});}});
  }
  function openAboutTerms() {
    if($('#about-terms-mask'))return;
    const mask=document.createElement('div');
    mask.id='about-terms-mask';mask.className='v7-sheet-mask';
    mask.innerHTML='<section class="v7-sheet v7-about-sheet" role="dialog" aria-modal="true"><div class="v7-sheet-h"></div><div class="v7-sheet-title">用户协议</div>'+
      '<div class="v7-about-body"><p><b>1. 服务说明</b>：逐站是本地行程管理工具，不提供预订、交易或任何付费服务。</p>'+
      '<p><b>2. AI 功能</b>：AI 由你自填的第三方服务商提供；AI 生成内容仅供参考，不构成任何专业建议，出发前请以官方最新信息为准；因 AI 内容造成的损失，逐站不承担责任。</p>'+
      '<p><b>3. 第三方内容与链接</b>：地图、天气、知识库等信息来自第三方，版权归原作者；调起高德等外部应用导航由你自行决定。</p>'+
      '<p><b>4. 数据责任</b>：数据存本机，请自行使用导出/备份功能；卸载应用将丢失本机数据。</p>'+
      '<p><b>5. 协议变更</b>：版本更新时本协议可能调整，继续使用即视为同意。</p></div>'+
      '<button type="button" class="v7-btn-primary" id="about-terms-ok">我知道了</button></section>';
    document.body.appendChild(mask);
    const close=()=>{mask.classList.remove('open');setTimeout(()=>{if(mask.parentNode)mask.parentNode.removeChild(mask);},230);};
    requestAnimationFrame(()=>mask.classList.add('open'));
    mask.addEventListener('click',e=>{if(e.target===mask)close();});
    $('#about-terms-ok')?.addEventListener('click',close);
  }
  function openAboutLicenses() {
    if($('#about-lic-mask'))return;
    const mask=document.createElement('div');
    mask.id='about-lic-mask';mask.className='v7-sheet-mask';
    mask.innerHTML='<section class="v7-sheet v7-about-sheet" role="dialog" aria-modal="true"><div class="v7-sheet-h"></div><div class="v7-sheet-title">开源许可</div>'+
      '<div class="v7-about-body"><p>逐站随附以下开源组件（完整文本见 THIRD-PARTY-LICENSES.md）：</p>'+
      '<p>Leaflet（BSD-2）· tesseract.js（Apache-2.0）· pdfjs-dist（Apache-2.0）· mammoth（BSD-2）· chi_sim 训练数据（Apache-2.0）· Noto Serif SC 与 LXGW WenKai 字体（SIL OFL 1.1）。</p>'+
      '<p>地图数据 © OpenStreetMap 贡献者（默认源，按 ODbL 使用）。</p></div>'+
      '<button type="button" class="v7-btn-primary" id="about-lic-ok">我知道了</button></section>';
    document.body.appendChild(mask);
    const close=()=>{mask.classList.remove('open');setTimeout(()=>{if(mask.parentNode)mask.parentNode.removeChild(mask);},230);};
    requestAnimationFrame(()=>mask.classList.add('open'));
    mask.addEventListener('click',e=>{if(e.target===mask)close();});
    $('#about-lic-ok')?.addEventListener('click',close);
  }
  function platformLabel(){ try { if (window.__IS_IOS__) return 'iOS 版'; if (window.AndroidApp && typeof window.AndroidApp.insets === 'function') return 'Android 版'; return '网页 / PWA 版'; } catch (e) { return '逐站'; } }
function renderAbout() {
    const version=esc(window.APP_VERSION||'—'),build=esc(window.APP_BUILD||'');
    views.about.innerHTML='<div class="v7-about-page">'+
      '<div class="v7-about-hero"><img src="icon-192.png" width="88" height="88" alt=""><h1>逐站</h1>'+
      '<div><span>'+platformLabel()+'</span> · 版本 '+version+'</div>'+(build?'<small>Build '+build+'</small>':'')+'</div>'+
      '<div class="card v7-about-list">'+aboutRow('about-changelog','功能介绍')+
      aboutRow('about-privacy','隐私政策')+aboutRow('about-terms','用户协议')+aboutRow('about-licenses','开源许可')+aboutRow('about-contact','联系方式',aboutEmail)+'</div>'+
      '<div class="card"><h2>升级与迁移<span class="hint">测试版 → 正式版</span></h2><div class="m-sub">旧测试版升级正式版（签名不同，不能覆盖安装）：先在旧版「我的行程 → 导出全部备份」，卸载旧版，安装正式版后「导入全部备份」。照片请一并手动留存。</div></div>'+
      '<footer>© 2026 逐站 · 本地优先 · 数据归你<br>v'+version+'</footer></div>';
    $('#about-changelog').onclick=()=>switchTab('changelog');
    $('#about-privacy').onclick=openAboutPrivacy;
    $('#about-terms').onclick=openAboutTerms;
    $('#about-licenses').onclick=openAboutLicenses;
    $('#about-contact').onclick=copyAboutEmail;
  }
  function renderChangelog() {
    const head='<div class="m-sub" style="padding:10px 2px 4px">当前：'+platformLabel()+' · 版本 '+esc(window.APP_VERSION||'—')+'（跨平台通用更新；标注 Android 专属 / iOS 专属的条目只对对应平台生效）</div>';
  views.changelog.innerHTML=head+'<div class="card v7-chlog-list">'+releases.map(r=>
      '<details class="v7-chlog-item"><summary><span class="v7-chlog-label"><strong>'+esc(r.title)+'</strong>'+
      '<small>'+esc(r.ver)+' · <time datetime="'+r.date+'">'+r.date+'</time>' + (r.plat === '通用' ? ' · 通用' : r.plat ? ' · ' + esc(r.plat) + ' 专属' : '') + '</small></span>'+
      v7icon('chev','ic-16')+'</summary><p>'+esc(r.detail)+'</p></details>').join('')+'</div>';
  }
  const aboutParents={about:'settings',changelog:'about'};
  function backFromAbout() {
    const parent=aboutParents[state.tab];
    if(!parent)return false;
    const stack=state.hist||[];
    if(stack[stack.length-1]===parent)stack.pop();
    switchTab(parent,true);
    return true;
  }

  function renderSettings() {
    const mcfg = MapKit.mapCfg();
    const mapOwner = TRIP;
    const correctionKey = mapOwner && 'travel-app-map-wgs-' + mapOwner.id;
    views.settings.innerHTML =
      '<div class="card" style="margin-top:0"><h2>电脑同步<span class="hint">电脑跑 scripts\\travel_sync_server.js，手机与电脑同一 Wi-Fi（仅局域网）</span></h2>' +
        '<label for="sync-url">同步服务器</label>' +
        '<div class="m-sub">HTTP 会明文传输访问密码和行程，仅在可信 Wi-Fi 下使用。</div>' +
        '<div class="sync-row"><input type="url" id="sync-url" class="kb-search" style="flex:1" placeholder="http://电脑IP:8787" value="' + esc(sync.url) + '"></div>' +
        '<div class="sync-row" style="margin-top:8px"><input type="password" autocomplete="off" id="sync-token" class="kb-search" style="flex:1" placeholder="访问密码（本次打开有效）"></div>' +
        '<div class="sync-row" style="margin-top:8px"><button class="v7-btn-primary" id="sync-save-all">保存同步设置</button></div>' +
        '<div class="m-sub" id="sync-status" style="margin-top:8px">…</div>' +
        '<details class="v7-adv" style="margin-top:10px"><summary>高级操作</summary>' +
        '<div class="sync-row" style="margin-top:8px; flex-wrap:wrap">' +
          '<button class="bk-tick" id="sync-now">立即同步</button>' +
          '<button class="bk-tick" id="sync-pull-trip">拉取全部行程</button>' +
          '<button class="bk-tick" id="sync-push-trip">推送全部行程</button>' +
        '</div></details>' +
      '</div>' +
      '<div class="card"><h2>外观<span class="hint">深色模式 · 立即生效</span></h2>' +
        '<div class="sync-row">' +
          ['light', 'dark', 'auto'].map((v) => {
            const label = v === 'light' ? '浅色' : v === 'dark' ? '深色' : '跟随系统';
            return '<button class="bk-tick theme-btn' + (curTheme() === v ? ' on' : '') + '" data-theme="' + v + '">' + label + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="card"><h2>界面样式<span class="hint">' + SKINS.length + ' 款 · 点击即时切换</span></h2>' +
        skinGridHtml() +
        '<div class="m-sub" style="margin-top:10px">浅色 / 深色在「外观」里调；保留「暖调」与「极简」两套。</div>' +
      '</div>' +
      '<div class="card"><h2>字体<span class="hint">常用字体 · 立即生效</span></h2>' +
        '<div class="sync-row" style="flex-wrap:wrap">' +
          [['system', '系统默认'], ['serif', '宋体'], ['wenkai', '楷体 · 霞鹜文楷']].map((fv) =>
            '<button class="bk-tick font-btn' + (curFont() === fv[0] ? ' on' : '') + '" data-font="' + fv[0] + '">' + fv[1] + '</button>').join('') +
        '</div>' +
      '</div>' +
      '<div class="card"><h2>语言<span class="hint">中文 / English</span></h2>' +
        '<div class="sync-row">' +
          '<button class="bk-tick lang-btn' + (curLang() === 'zh' ? ' on' : '') + '" data-lang="zh">中文</button>' +
          '<button class="bk-tick lang-btn' + (curLang() === 'en' ? ' on' : '') + '" data-lang="en">English</button>' +
        '</div>' +
      '</div>' +
      '<div class="card"><h2>提醒<span class="hint">出发前通知（安卓）</span></h2>' +
        '<div class="sync-row" style="flex-wrap:wrap">' +
          '<button class="bk-tick remind-on' + (remindCfg().on ? ' on' : '') + '" id="remind-on">' + (remindCfg().on ? '✓ 已开启' : '开启提醒') + '</button>' +
          '<label class="hint" style="margin:0">提前</label>' +
          '<button type="button" class="pk-field" id="remind-adv-btn"><span id="remind-adv-t">' + (remindCfg().advance || 15) + ' 分钟</span><i class="pk-arrow">▾</i></button>' +
          '<input type="hidden" id="remind-adv" value="' + (remindCfg().advance || 15) + '">' +
        '</div>' +
        '<div class="m-sub" id="remind-status" style="margin-top:8px">' + (remindCfg().on ? '已为未来 21 天内的站点设置提醒（开机自动恢复）' : '关闭状态') +
          (window.AndroidApp ? '' : '（通知请使用 Android 或 iOS App）') + '</div>' +
      '</div>' +
      '<div class="card"><h2>云端备份（WebDAV）<span class="hint">坚果云 / 群晖等 · 全量快照</span></h2>' +
        '<label for="wd-url">服务器地址</label>' +
        '<div class="sync-row"><input type="url" id="wd-url" class="kb-search" style="flex:1 1 100%" placeholder="https://dav.jianguoyun.com/dav/" value="' + esc(wdCfg().url || '') + '"></div>' +
        '<div class="sync-row" style="margin-top:8px"><input type="text" id="wd-user" class="kb-search" style="flex:1" placeholder="账号（邮箱）" value="' + esc(wdCfg().user || '') + '"><input type="password" id="wd-pass" class="kb-search" style="flex:1" placeholder="' + (wdCfg().pass ? '已保存，留空沿用' : '应用密码') + '" autocomplete="off"></div>' +
        '<div class="sync-row" style="margin-top:8px;flex-wrap:wrap"><button class="bk-tick" id="wd-save">保存</button><button class="bk-tick" id="wd-test">测试连接</button><button class="v7-btn-primary" id="wd-backup">立即备份</button><button class="bk-tick" id="wd-restore">从云端恢复</button></div>' +
        '<div class="m-sub" id="wd-status" style="margin-top:8px">' + (wdCfg().last ? '上次备份：' + esc(wdCfg().last) : '未备份过') + '</div>' +
        '<div class="m-sub" style="margin-top:6px">备份文件为「逐站-全部备份.json」（含行程、账单、清单、日记、体检和照片索引，不含照片与 AI Key）。照片原文件需另存。恢复会替换同名行程，可撤销。坚果云请在「账号信息 → 安全选项」生成应用密码。密码明文保存在本机。</div></div>' +
      '<div class="card"><h2>地图底图<span class="hint">合规默认 OpenStreetMap</span></h2>' +
        '<div class="sync-row" style="flex-wrap:wrap"><select id="map-src" class="kb-search" style="flex:1">' +
          '<option value="osm"' + (mcfg.src === 'osm' ? ' selected' : '') + '>OpenStreetMap（默认 · 开源）</option>' +
          '<option value="tianditu"' + (mcfg.src === 'tianditu' ? ' selected' : '') + '>天地图（需自填 key）</option>' +
          '<option value="custom"' + (mcfg.src === 'custom' ? ' selected' : '') + '>自定义瓦片 URL（自备服务商与 key）</option></select></div>' +
        '<div class="sync-row" id="map-tk-row" style="margin-top:8px;' + (mcfg.src === 'tianditu' ? '' : 'display:none') + '"><input type="text" id="map-tk" class="kb-search" style="flex:1" placeholder="天地图 key（tk）" value="' + esc(mcfg.tk) + '"></div>' +
        '<div class="sync-row" id="map-tpl-row" style="margin-top:8px;' + (mcfg.src === 'custom' ? '' : 'display:none') + '"><input type="text" id="map-tpl" class="kb-search" style="flex:1" placeholder="https://…/{z}/{x}/{y}（{s} 可选）" value="' + esc(mcfg.tpl) + '"></div>' +
        (mapOwner ? '<label class="m-sub" id="map-wgs-row" style="display:' + (MapKit.isAmap(mcfg) ? 'block' : 'none') + ';margin-top:8px"><input type="checkbox" id="map-wgs"' +
          (localStorage.getItem(correctionKey) ? ' checked' : '') + '> 高德坐标校正 · ' + esc(mapOwner.name) +
          '（仅当已有站点均为 WGS-84 时开启，自动定位或 GCJ-02 请保持关闭）</label>' : '') +
        '<div class="m-sub" style="margin-top:6px">地图数据版权归相应服务商。离线不再下载瓦片：行程页 → 离线地图 → 生成「线路示意图」。</div></div>' +
      '<div class="card"><h2 class="ai-h">AI 助手<span class="ai-dot ' + aiDotState() + '" id="ai-dot"></span><span class="hint ai-state ' + aiDotState() + '" id="ai-status">' + aiStatusText() + '</span><button type="button" class="ai-help-btn" id="ai-help-btn">? 怎么选</button></h2>' +
        '<div class="sync-row" style="flex-wrap:wrap"><label class="hint" style="margin:0;flex-basis:100%">接口地址 Base URL</label>' +
          '<button type="button" class="pk-field" id="ai-url-btn" style="flex:1"><span id="ai-url-t">' + (AI_BASE_PRESETS.indexOf(aiCfg().base_url) < 0 ? (aiCfg().base_url ? esc(aiCfg().base_url) : '自定义…') : esc(aiCfg().base_url)) + '</span><i class="pk-arrow">▾</i></button>' +
          '<input type="text" id="ai-url" class="kb-search" style="flex:1 1 100%;max-width:100%;min-width:0;' + (AI_BASE_PRESETS.indexOf(aiCfg().base_url) < 0 ? '' : 'display:none') + '" placeholder="https://…/v1" value="' + esc(aiCfg().base_url) + '"></div>' +
        '<div class="sync-row" style="margin-top:8px;flex-wrap:wrap"><label class="hint" style="margin:0;flex-basis:100%">API Key</label>' +
          '<input type="password" id="ai-key" class="kb-search" style="flex:1" autocomplete="off" placeholder="' + (aiCfg().hasKey?'已保存，留空沿用':'输入 API Key') + '" ></div>' +
        '<div class="sync-row" style="margin-top:8px;flex-wrap:wrap"><label class="hint" style="margin:0;flex-basis:100%">模型名</label>' +
          '<button type="button" class="pk-field" id="ai-model-btn" style="flex:0 1 auto;min-width:148px;max-width:58%"><span id="ai-model-t">' + (AI_MODEL_PRESETS.indexOf(aiCfg().model) < 0 ? (aiCfg().model ? esc(aiCfg().model) : '自定义…') : esc(aiModelLabel(aiCfg().model))) + '</span><i class="pk-arrow">▾</i></button>' +
          '<input type="text" id="ai-model" class="kb-search" style="flex:1 1 100%;max-width:100%;min-width:0;' + (AI_MODEL_PRESETS.indexOf(aiCfg().model) < 0 ? '' : 'display:none') + '" placeholder="模型名" value="' + esc(aiCfg().model) + '">' +
          '<button class="bk-tick ai-mini" id="ai-save" style="display:none">保存</button>' +
          '<button class="bk-tick ai-mini" id="ai-test" style="display:none">测试连接</button>' +
          '<button type="button" class="bk-tick ai-mini" id="ai-clear">删除 Key</button><button class="bk-tick ai-mini" id="ai-save-test">保存并测试</button></div>' +
        '<div class="ai-log-head"><span id="ai-log-name">连接记录</span><span class="ai-log-tools"><button type="button" class="ai-log-toggle" id="ai-log-toggle" style="display:none">展开 ▾</button><button type="button" class="ai-log-clear" id="ai-log-clear">清空</button></span></div>' +
        '<div id="ai-log" class="ai-log"></div>' +
        '<div class="m-sub ai-note" style="margin-top:6px">' + (window.__IS_IOS__ ? 'iOS 版：Key 保存在系统 Keychain（仅本机）。请求直连你指定的 HTTPS 服务商。更换地址需重填 Key。' : (window.AndroidApp ? '安卓 Key 使用系统 Keystore 加密保存。请求直连你指定的 HTTPS 服务商。更换地址需重填 Key。' : '网页 / PWA 版：Key 保存在本机浏览器（仅本设备）。请求直连你指定的 HTTPS 服务商。更换地址需重填 Key。')) + '</div>' +
      '</div>' +
      '<div class="card"><h2>顶栏快捷入口<span class="hint">右上角那颗胶囊 · 单击跳转 / 长按换绑</span></h2>' +
        '<div class="sync-row"><button class="bk-tick" id="settings-topsc">换个快捷方式…</button></div>' +
      '</div>' +
      '<div class="card v7-about-list">'+aboutRow('settings-about','关于逐站',window.APP_VERSION||'—')+'</div>';
    $('#map-src')?.addEventListener('change', (e) => {
      const v = e.target.value; localStorage.setItem('travel-app-map-src', v);
      const tkRow = $('#map-tk-row'), tplRow = $('#map-tpl-row');
      if (tkRow) tkRow.style.display = v === 'tianditu' ? '' : 'none';
      if (tplRow) tplRow.style.display = v === 'custom' ? '' : 'none';
      renderSettings();
    });
    $('#map-tk')?.addEventListener('change', (e) => { localStorage.setItem('travel-app-map-tk', e.target.value.trim()); });
    $('#map-tpl')?.addEventListener('input', e => {
      const row = $('#map-wgs-row');
      if (row) row.style.display = MapKit.isAmap({src:mcfg.src,tpl:e.target.value}) ? 'block' : 'none';
    });
    $('#map-wgs')?.addEventListener('change', e => {
      try {
        if (!e.target.checked) { localStorage.removeItem(correctionKey); return; }
        const ids = [];
        for (const day of mapOwner.days) for (const stop of day.stops)
          if (stop.geo && !stop.geoApprox && stop.id) ids.push(stop.id);
        if (!ids.length) throw Error('暂无可校正的站点');
        localStorage.setItem(correctionKey, JSON.stringify(ids));
      } catch (err) { e.target.checked = !e.target.checked; v7Toast(err.message); }
    });
    $('#map-tpl')?.addEventListener('change', (e) => { localStorage.setItem('travel-app-map-tpl', e.target.value.trim()); });
    const wdRead = () => ({ url: ($('#wd-url').value || '').trim(), user: ($('#wd-user').value || '').trim(), pass: ($('#wd-pass').value || '').trim() });
    const wdStatus = (msg) => { const s = $('#wd-status'); if (s) s.textContent = msg; };
    $('#wd-save')?.addEventListener('click', () => {
      const v = wdRead();
      if (!v.url) { v7Toast('先填服务器地址'); return; }
      const cfg = wdCfg(); cfg.url = v.url; cfg.user = v.user; if (v.pass) cfg.pass = v.pass;
      wdSave(cfg); wdStatus('已保存' + (cfg.pass ? '' : '（未更新密码）')); renderSettings();
    });
    $('#wd-test')?.addEventListener('click', async () => {
      const v = wdRead(); const cfg = wdCfg();
      if (!v.url) { v7Toast('先填服务器地址'); return; }
      const pass = v.pass || cfg.pass;
      if (!pass) { v7Toast('先填应用密码'); return; }
      wdStatus('正在连接…');
      try { const r = await webdavCall('webdavTest', [v.url, v.user, pass]); wdStatus('连接成功 · ' + (r.text || '目录可访问') + ' · ' + new Date().toLocaleString()); }
      catch (e) { wdStatus('连接失败 · ' + e.message); }
    });
    $('#wd-backup')?.addEventListener('click', async () => {
      const v = wdRead(); const cfg = wdCfg();
      if (!v.url) { v7Toast('先填服务器地址'); return; }
      const pass = v.pass || cfg.pass;
      if (!pass) { v7Toast('先填应用密码'); return; }
      if (v.pass || v.user !== (cfg.user || '')) { cfg.url = v.url; cfg.user = v.user; if (v.pass) cfg.pass = v.pass; wdSave(cfg); }
      wdStatus('正在上传备份…');
      try {
        await webdavCall('webdavPut', [v.url, v.user, pass, '逐站-全部备份.json', await backupJson()]);
        const now = new Date().toLocaleString();
        const c2 = wdCfg(); c2.last = now; wdSave(c2);
        wdStatus('备份成功 · ' + now);
        v7Toast('已备份到云端');
      } catch (e) { wdStatus('备份失败 · ' + e.message); }
    });
    $('#wd-restore')?.addEventListener('click', async () => {
      const v = wdRead(); const cfg = wdCfg();
      if (!v.url) { v7Toast('先填服务器地址'); return; }
      const pass = v.pass || cfg.pass;
      if (!pass) { v7Toast('先填应用密码'); return; }
      if (!confirm('从云端恢复「逐站-全部备份.json」？将替换同名行程及其记录（可以撤销）。')) return;
      wdStatus('正在下载备份…');
      try {
        const r = await webdavCall('webdavGet', [v.url, v.user, pass, '逐站-全部备份.json']);
        await applyBackupText(r.text);
        wdStatus('恢复成功 · ' + new Date().toLocaleString());
        v7Toast('云端备份已恢复');
      } catch (e) { wdStatus('恢复失败 · ' + e.message); }
    });
    $('#settings-about').onclick=()=>switchTab('about');
    syncBadge();

    views.settings.querySelectorAll('.theme-btn').forEach((el) => {
      el.addEventListener('click', () => setTheme(el.dataset.theme));
    });
    views.settings.querySelectorAll('.font-btn').forEach((el) => {
      el.addEventListener('click', () => setFont(el.dataset.font));
    });
    views.settings.querySelectorAll('.lang-btn').forEach((el) => {
      el.addEventListener('click', () => setLang(el.dataset.lang));
    });
    bindSkinCards(views.settings);
    function bindAiPicker(btnSel, labelSel, inpSel, presets, title, labelFn) {
      const btn = $(btnSel); if (!btn) return;
      btn.addEventListener('click', () => {
        const cur = ($(inpSel) ? $(inpSel).value : '') || '';
        openMenuPop(btn, presets.map((v) => ({ label: labelFn ? labelFn(v) : v, value: v, active: v === cur })).concat([{ label: '自定义…', value: '__custom__', active: false }]), (it) => {
          const inp = $(inpSel); const lab = $(labelSel);
          if (it.value === '__custom__') {
            if (inp) { inp.style.display = ''; inp.value = ''; inp.focus(); }
            if (lab) lab.textContent = '自定义…';
          } else {
            if (inp) { inp.style.display = 'none'; inp.value = it.value; }
            if (lab) lab.textContent = it.label || it.value;
          }
        });
      });
    }
    bindAiPicker('#ai-url-btn', '#ai-url-t', '#ai-url', AI_BASE_PRESETS, '接口地址');
    bindAiPicker('#ai-model-btn', '#ai-model-t', '#ai-model', AI_MODEL_PRESETS, '模型名', aiModelLabel);
    ['#ai-url', '#ai-model'].forEach((id) => {
      const el = $(id); if (!el) return;
      el.addEventListener('input', () => {
        const lab = $(id === '#ai-url' ? '#ai-url-t' : '#ai-model-t');
        if (lab && el.style.display !== 'none') lab.textContent = el.value || '自定义…';
      });
    });
    const readAIForm=()=>({base_url:$('#ai-url').value.trim(),api_key:$('#ai-key').value.trim(),model:$('#ai-model').value.trim()});
    $('#ai-clear')?.addEventListener('click',()=>{
      if(!aiTestingFlag&&confirm('删除本机 AI Key？')){window.TravelAI.clear();aiStatusSet(null);renderSettings();}
    });
    const saveOnly=$('#ai-save'),test=$('#ai-test'),combined=$('#ai-save-test');
    if(saveOnly)saveOnly.onclick=()=>{if(aiSave(readAIForm())){aiStatusSet(null);renderSettings();}};
    async function saveAndTest(){
      if(aiTestingFlag)return;
      const dot=$('#ai-dot'),status=$('#ai-status');
      const show=(kind,msg)=>{dot.className='ai-dot '+kind;status.className='hint ai-state '+kind;status.textContent=msg;};
      if(!aiSave(readAIForm())){show('bad','配置未保存，请核对输入');return;}
      const sig=aiSig();aiStatusSet(null);aiTestingFlag=true;combined.disabled=true;show('wait','正在连接…');
      try{
        await aiChat([{role:'user',content:'请回复 OK'}],{timeout:45000,max_tokens:512,anchor:combined});
        if(sig!==aiSig())return;
        aiStatusSet({ok:true,at:Date.now(),sig});show('ok','已连接 · '+aiModelLabel(aiCfg().model));
      }catch(e){
        if(sig!==aiSig())return;
        show('bad',e.message);aiStatusSet({ok:false,at:Date.now(),sig,msg:e.message});
        aiError(combined,e);
      }finally{aiTestingFlag=false;combined.disabled=false;if(!combined.isConnected&&state.tab==='settings')renderSettings();}
    }
    test.onclick=combined.onclick=saveAndTest;
    const aiHelpBtn = $('#ai-help-btn');
    if (aiHelpBtn) aiHelpBtn.addEventListener('click', openAiHelp);
    const aiLogClr = $('#ai-log-clear');
    if (aiLogClr) aiLogClr.addEventListener('click', () => { aiLogSave([]); aiLogRender(); });
    const aiLogTg = $('#ai-log-toggle');
    if (aiLogTg) aiLogTg.addEventListener('click', () => { aiLogExpanded = !aiLogExpanded; aiLogRender(); });
    try { aiLogRender(); } catch (e) { /* 忽略 */ }
    const rOn = $('#remind-on');
    if (rOn) rOn.addEventListener('click', () => {
      const cfg = remindCfg();
      if (!cfg.on) {
        if (window.AndroidApp && !window.AndroidApp.remindersEnabled()) {
          window.__notifPerm = (granted) => {
            if (granted) {
              const c2 = remindCfg(); c2.on = true; remindSave(c2); syncReminders(); renderSettings();
            } else {
              alert('没有通知权限——请在系统设置里允许「逐站」发通知');
            }
          };
          window.AndroidApp.requestReminders();
          return;
        }
        cfg.on = true;
      } else {
        cfg.on = false;
        if (window.AndroidApp) window.AndroidApp.cancelReminders();
      }
      remindSave(cfg);
      syncReminders();
      renderSettings();
    });
    const rAdvBtn = $('#remind-adv-btn');
    if (rAdvBtn) rAdvBtn.addEventListener('click', () => {
      const curA = remindCfg().advance || 15;
      openPicker('提前提醒', [5, 10, 15, 30, 60].map((m) => ({ label: m + ' 分钟', value: String(m), active: m === curA })), (it) => {
        const cfg = remindCfg();
        cfg.advance = Number(it.value);
        remindSave(cfg);
        syncReminders();
        const t = $('#remind-adv-t');
        if (t) t.textContent = it.label;
      });
    });
    const rNow = $('#remind-now');
    if (rNow) rNow.addEventListener('click', () => { syncReminders(); renderSettings(); });
    const saveAllBtn = $('#sync-save-all');
    if (saveAllBtn) saveAllBtn.addEventListener('click', () => {
      if(!syncSetUrl($('#sync-url').value))return;
      $('#sync-url').value=sync.url;
      sync.token=sync.url?$('#sync-token').value.trim():'';
      $('#sync-token').value='';
      syncBadge();syncPull();
      v7Toast('已保存同步设置');
    });
    const stTopsc = $('#settings-topsc');
    if (stTopsc) stTopsc.addEventListener('click', () => { try { openTopScSheet(); } catch (e) { /* 忽略 */ } });
    const nowBtn = $('#sync-now');
    if (nowBtn) nowBtn.addEventListener('click', () => syncPull());
    const pullTripBtn = $('#sync-pull-trip');
    if (pullTripBtn) pullTripBtn.addEventListener('click', () => syncPullTrip());
    const pushTripBtn = $('#sync-push-trip');
    if (pushTripBtn) pushTripBtn.addEventListener('click', () => syncPushAll());
    const bkBtn = $('#settings-backup');
    if (bkBtn) bkBtn.addEventListener('click', () => exportAllBackup());
    const rsBtn = $('#settings-restore');
    if (rsBtn) rsBtn.addEventListener('click', () => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.json,application/json';
      input.onchange = () => { if (input.files && input.files[0]) importAllBackup(input.files[0]); };
      input.click();
    });
  }

  // v8.1 · WebDAV 原生桥（测试连接 / 上传备份 / 下载备份）
  const wdPending = new Map();
  window.__webdav = (e) => {
    const pr = wdPending.get(e.id); if (!pr) return; wdPending.delete(e.id);
    if (e.ok) pr.resolve(e); else pr.reject(new Error(e.error || ('HTTP ' + (e.status || 0) + ' · ' + (e.text || '服务商请求未成功'))));
  };
  function webdavCall(method, args) {
    if (!window.AndroidApp || !AndroidApp[method]) return Promise.reject(new Error('云备份请使用 Android 或 iOS App'));
    return new Promise((resolve, reject) => {
      const id = 'wd_' + Date.now() + '_' + Math.random().toString(36).slice(2);
      wdPending.set(id, { resolve, reject });
      try { AndroidApp[method](id, ...args); } catch (e) { wdPending.delete(id); reject(e); }
    });
  }
  function wdCfg() { try { return JSON.parse(localStorage.getItem('travel-app-webdav') || 'null') || {}; } catch (e) { return {}; } }
  function wdSave(cfg) { try { localStorage.setItem('travel-app-webdav', JSON.stringify(cfg)); } catch (e) { /* 忽略 */ } }
  const backupFields = {journals:'travel-app-journal-', health:'travel-app-health-', photoIndex:'travel-app-photo-idx-'};
  const recordObject = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  function checkBackupRecord(field, name, v) {
    const valid = recordObject(v) && (
      field === 'journals' ? Object.entries(v).every(([date, e]) =>
        Core.dateOK(date) && recordObject(e) && typeof e.text === 'string' &&
        Number.isInteger(e.mood) && e.mood >= -1 && e.mood <= 4) :
      field === 'health' ? (!Object.keys(v).length || (Array.isArray(v.list) &&
        [v.at,v.note].every(x => x == null || typeof x === 'string') &&
        v.list.every(x => recordObject(x) && typeof x.name === 'string' &&
          typeof x.done === 'boolean' && (x.why == null || typeof x.why === 'string')))) :
      Object.entries(v).every(([tk, ids]) => tk.startsWith(name + '|') &&
        /^\d+-\d+$/.test(tk.slice(name.length + 1)) && Array.isArray(ids) &&
        ids.every(id => typeof id === 'string' && id.startsWith(tk + '|'))));
    if (!valid) throw Error('备份记录格式无效：' + name + ' / ' + field);
    return v;
  }
  async function backupJson() {
    await photoWrites;
    if (restoring) throw Error('正在恢复备份');
    const data = {schema:3, version:window.APP_VERSION, exportedAt:new Date().toISOString(),
      current:tripsData.current, trips:Core.clone(tripsData.items), states:Object.create(null)};
    if (data.trips.length > 200) throw Error('全部备份最多支持 200 个行程');
    const keys = [];
    for (const field of Object.keys(backupFields)) data[field] = Object.create(null);
    for (const t of data.trips) {
      data.states[t.name] = stateFor(t.name);
      for (const prefix of Object.values(backupFields)) keys.push(prefix + t.name);
    }
    const records = await Store.kvSnapshot(keys);
    for (const t of data.trips) for (const [field,prefix] of Object.entries(backupFields)) {
      const value = records.get(prefix + t.name);
      data[field][t.name] = checkBackupRecord(field, t.name, value === undefined ? {} : value);
    }
    const text = JSON.stringify(data);
    if (new Blob([text]).size > 15*1024*1024) throw Error('备份不能超过 15 MB');
    return text;
  }
  let restoring = false;
  async function restoreRecords(records, commit) {
    if (restoring) throw Error('正在恢复备份');
    restoring = true;
    try {
      await photoWrites;
      const before = records.size ? await Store.kvSnapshot(records.keys(), records) : null;
      try { commit(); }
      catch (error) {
        if (before) {
          try { await Store.kvSnapshot(before.keys(), before); }
          catch (_) { throw Error('恢复失败且附加记录未能回滚，请保留备份并核对数据'); }
        }
        throw error;
      }
      return before;
    } finally { restoring = false; }
  }
  async function applyBackupText(text) {
    if (new Blob([text]).size > 15*1024*1024) throw Error('备份不能超过 15 MB');
    const b = JSON.parse(text);
    if (!recordObject(b) || (b.schema != null && ![1,2,3].includes(b.schema)) ||
        !Array.isArray(b.trips) || b.trips.length > 200) throw Error('备份格式或版本不支持');
    const items = b.trips.map(Core.validateTrip), names = new Set(), states = Object.create(null);
    const records = new Map();
    for (const t of items) {
      if (names.has(t.name)) throw Error('备份含重复行程名');
      names.add(t.name);
      states[t.name] = Core.validateState({list:stateFor(t.name).list, ...(b.states?.[t.name] || {})});
      if (b.schema === 3) for (const [field,prefix] of Object.entries(backupFields)) {
        const group = b[field];
        if (!recordObject(group) || !Object.prototype.hasOwnProperty.call(group,t.name))
          throw Error('备份缺少记录：' + field);
        records.set(prefix + t.name, checkBackupRecord(field,t.name,group[t.name]));
      }
    }
    let snapshot;
    const before = await restoreRecords(records, () => {
      snapshot = localStorage.snapshot();
      const next = {...tripsData, items:tripsData.items.slice()};
      localStorage.batch(() => {
        for (const t of items) {
          const i = next.items.findIndex(x => x.name === t.name);
          if (i < 0) next.items.push(t); else next.items[i] = t;
          writeState(t.name, states[t.name]);
        }
        next.current = names.has(b.current) ? b.current : (items[0]?.name || next.current);
        localStorage.setItem(TRIPS_KEY, JSON.stringify(next));
      });
      Object.assign(tripsData,next);
    });
    pushUndo('导入备份', snapshot, before);
    activateTrip(tripsData.items.find(t => t.name === tripsData.current) || null);
    refreshAll(); switchTab('overview');
  }

  // ── 导入全部备份（导出备份的反向恢复） ─────────
  function importAllBackup(file) {
    if(file.size>15*1024*1024){alert('备份不能超过 15 MB');return;}
    const r=new FileReader();r.onload=async()=>{try{
      if(!confirm('将替换同名行程及其记录。可以撤销。继续导入？'))return;
      await applyBackupText(r.result);
      alert('备份已导入');
    }catch(e){alert('导入失败：'+e.message);}};
    r.onerror=()=>alert('文件读取失败');r.readAsText(file);
  }

  // ── tab 切换 / 抽屉 ─────────────────────────
  // 优先级（出行场景打开频率）：今天 > 日程 > 地图 > 预订 >（预算 > 总览 > 资料 收进抽屉/侧栏）
  const SECONDARY_TABS = ['budget', 'overview', 'materials'];

  function openDrawer() {
    const nav = $('#side-nav');
    if (nav) nav.classList.add('open');
    const mask = $('#drawer-mask');
    if (mask) mask.classList.add('show');
  }
  function closeDrawer() {
    const nav = $('#side-nav');
    if (nav) nav.classList.remove('open');
    const mask = $('#drawer-mask');
    if (mask) mask.classList.remove('show');
  }

  function buzz() {
    try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) { /* 忽略 */ }
  }

  // 原生返回键桥（APK 里 onBackPressed 调用）：抽屉开→关；不在今天→回今天；否则退出
  window.appBack = function () {
    if (wiping) return true;
    if(closeAboutPrivacy())return true;
    const ah = document.getElementById('ai-help-mask');
    if (ah) { closeAiHelp(); return true; }
    const pk = document.getElementById('pk-mask');
    if (pk) { closePicker(); return true; }
    const pkm = document.getElementById('pkm-menu');
    if (pkm) { closeMenuPop(); return true; }
    const nav = $('#side-nav');
    if (nav && nav.classList.contains('open')) { closeDrawer(); return true; }
    if(aboutParents[state.tab]&&$('#v7-sc-mask')?.classList.contains('open')){closeTopScSheet();return true;}
    if(backFromAbout())return true;
    if (state.hist && state.hist.length) {
      while (state.hist.length) {
        const prev = state.hist.pop();
        if (prev && views[prev] && prev !== state.tab) { switchTab(prev, true); return true; }
      }
    }
    if (TRIP && state.tab !== 'record') { switchTab('record', true); return true; }
    if (!TRIP && state.tab !== 'trips') { switchTab('trips', true); return true; }
    return false;
  };

  // ── 主题（深色 / 浅色 / 跟随系统） ─────────────
  function curTheme() {
    try { return localStorage.getItem('travel-app-theme') || 'auto'; } catch (e) { return 'auto'; }
  }
  let themeUrlDone = false;
  function applyTheme() {
    let t = curTheme();
    try {
      const qs = new URLSearchParams(location.search).get('theme');
      if (qs && !themeUrlDone) t = qs;
    } catch (e) { /* 忽略 */ }
    const dark = t === 'dark' || (t === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    applySystemBars();
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      let sb = '';
      try { sb = (getComputedStyle(document.documentElement).getPropertyValue('--sbar') || '').trim(); } catch (e2) { /* 忽略 */ }
      meta.setAttribute('content', sb || (dark ? '#171310' : '#F4F1EA'));
    }
  }
  // 状态栏/导航栏颜色同步给原生（AndroidApp.setBars）；网页/PWA 无此桥则跳过
  function applySystemBars() {
    try {
      if (!window.AndroidApp || !window.AndroidApp.setBars) return;
      const cs = getComputedStyle(document.documentElement);
      const s = (cs.getPropertyValue('--sbar') || '').trim();
      const n = (cs.getPropertyValue('--nbar') || '').trim();
      if (!/^#[0-9a-fA-F]{6}$/.test(s) || !/^#[0-9a-fA-F]{6}$/.test(n)) return;
      const darkIcons = document.documentElement.getAttribute('data-theme') !== 'dark';
      window.AndroidApp.setBars(s, n, darkIcons);
      try { console.log('BARS ' + s + ' ' + n + ' lightIcons=' + darkIcons); } catch (e3) { /* 忽略 */ }
    } catch (e) { /* 忽略 */ }
  }
  function setTheme(t) {
    themeUrlDone = true;
    try { localStorage.setItem('travel-app-theme', t); } catch (e) { /* 忽略 */ }
    applyTheme();
    if (state.tab === 'settings') renderSettings();
  }

  // ── 界面皮肤（4 款样式，并入设置页切换） ──
  const SKINS = [
    { id: 'blend', name: '暖调', en: I18N.exact['暖调'], desc: '暖灰底 + 陶土橘 · 默认', colors: ['#E0512A', '#FFFFFF', '#F6F4EF'] },
    { id: 'minimal', name: '极简', en: I18N.labels['极简'], desc: '高留白、细边框，冷静克制', colors: ['#E0512A', '#FFFFFF', '#FAFAF8'] },
    { id: 'glass', name: '玻璃', desc: '毛玻璃浮层 · 手动开启，建议中高端机（小米13 等）', colors: ['#E0512A', 'rgba(255,255,255,.55)', '#EEF2F4'] },
  ];   // v7：暖调 + 极简；v9.2.2 新增「玻璃」手动皮肤（默认不启用） */

  let skinUrlDone = false;
  let __skinMem = '';
  function curSkin() {
    try { const s = __skinMem || localStorage.getItem('travel-app-skin') || 'blend'; return (s === 'minimal' || s === 'glass') ? s : 'blend'; } catch (e) { return (__skinMem === 'minimal' || __skinMem === 'glass') ? __skinMem : 'blend'; }
  }
  function applySkin() {
    let s = curSkin();
    try { const q = new URLSearchParams(location.search).get('skin'); if (q && !skinUrlDone) s = q; } catch (e) { /* 忽略 */ }
    document.documentElement.setAttribute('data-skin', s);
    try { if (!localStorage.getItem('travel-app-skin')) localStorage.setItem('travel-app-skin', s); } catch (e) { /* 忽略 */ }
    applySystemBars();
  }
  function setSkin(id) {
    skinUrlDone = true; // 用户手选优先，URL 里的启动皮肤不再覆盖
    __skinMem = id; // 内存兜底：iOS file:// 下 localStorage 若不可写，皮肤切换仍即时生效
    try { localStorage.setItem('travel-app-skin', id); } catch (e) { /* 忽略 */ }
    applySkin();
    if (state.tab === 'settings') renderSettings();
  }
  function skinGridHtml() {
    const cur = curSkin();
    return '<div class="skin-grid">' + SKINS.map((sk) =>
      '<button class="skin-card' + (sk.id === cur ? ' on' : '') + '" data-skin="' + sk.id + '">' +
        '<span class="skin-prev"><i style="background:' + sk.colors[0] + '"></i><i style="background:' + sk.colors[1] + '"></i><i style="background:' + sk.colors[2] + '"></i></span>' +
        '<b>' + sk.name + (sk.en ? ' · ' + sk.en : '') + '</b>' +
        '<span class="skin-desc">' + sk.desc + '</span>' +
      '</button>').join('') + '</div>';
  }
  function bindSkinCards(root) {
    root.querySelectorAll('.skin-card').forEach((el) => el.addEventListener('click', () => setSkin(el.dataset.skin)));
  }

  // ── 字体（3 种常用 + 系统默认；苹方=苹果字体） ──
  const FONTS = {
    system: '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Segoe UI", "Noto Sans SC", sans-serif',
    pingfang: '"PingFang SC", "Hiragino Sans GB", "苹方", -apple-system, "Microsoft YaHei", sans-serif',
    serif: '"Noto Serif SC", "Songti SC", "SimSun", serif',
    wenkai: '"LXGW WenKai", "Kaiti SC", "KaiTi", serif',
    yahei: '"Microsoft YaHei", "微软雅黑", "PingFang SC", sans-serif',
  };
  function curFont() {
    try { return localStorage.getItem('travel-app-font') || 'system'; } catch (e) { return 'system'; }
  }
  function applyFont() {
    document.documentElement.style.setProperty('--font', FONTS[curFont()] || FONTS.system);
    try {
      const fam = FONTS[curFont()] || FONTS.system;
      const loaded = document.fonts && document.fonts.check ? document.fonts.check('16px ' + fam) : 'n/a';
      console.log('FONT ' + curFont() + ' loaded=' + loaded + ' fam=' + fam);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          console.log('FONTREADY ' + curFont() + ' loaded=' + document.fonts.check('16px ' + fam));
        }).catch(() => {});
      }
    } catch (e) { /* 忽略 */ }
  }
  function setFont(f) {
    try { localStorage.setItem('travel-app-font', f); } catch (e) { /* 忽略 */ }
    applyFont();
    if (state.tab === 'settings') renderSettings();
  }

  // ── 语言：中文 / English（界面标签翻译；行程数据与长说明保持原文） ──
  let langUrlDone = false;
  function curLang() {
    try {
      const q = new URLSearchParams(location.search).get('lang');
      if (q && !langUrlDone) return q; // 启动参数只作初始语言，用户手选后不再覆盖
    } catch (e) { /* 忽略 */ }
    try { return localStorage.getItem('travel-app-lang') || 'zh'; } catch (e) { return 'zh'; }
  }
  function tText(s) {
    if (curLang() !== 'en' || !s) return s;
    let out = String(s);
    if (Object.prototype.hasOwnProperty.call(I18N.labels, out)) return I18N.labels[out];
    const label = out.trim();
    if (Object.prototype.hasOwnProperty.call(I18N.exact, label)) {
      return out.replace(label, () => I18N.exact[label]);
    }
    for (const [pattern, translation] of I18N.formatted) {
      if (pattern.test(out)) return out.replace(pattern, translation);
    }
    for (const [pattern, translation] of I18N.rules) out = out.replace(pattern, translation);
    for (const k of I18N_KEYS) {
      if (k === '中文' || k === 'English') continue;
      if (out.indexOf(k) >= 0) out = out.split(k).join(I18N.labels[k]);
    }
    return out;
  }
  function applyLangNode(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      const v = tText(node.nodeValue);
      if (v !== node.nodeValue) node.nodeValue = v;
      return;
    }
    if (node.nodeType !== 1) return;
    ['placeholder', 'title', 'aria-label'].forEach((a) => {
      const val = node.getAttribute && node.getAttribute(a);
      if (val) { const tv = tText(val); if (tv !== val) node.setAttribute(a, tv); }
    });
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null);
    let n;
    while ((n = walker.nextNode())) {
      const v = tText(n.nodeValue);
      if (v !== n.nodeValue) n.nodeValue = v;
    }
    // 子元素的 placeholder / title / aria-label 也要翻
    try {
      const wEl = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT, null);
      let el;
      while ((el = wEl.nextNode())) {
        ['placeholder', 'title', 'aria-label'].forEach((a) => {
          const val = el.getAttribute && el.getAttribute(a);
          if (val) { const tv = tText(val); if (tv !== val) el.setAttribute(a, tv); }
        });
      }
    } catch (e2) { /* 忽略 */ }
  }
  function applyLang(root) {
    if (curLang() !== 'en') return;
    applyLangNode(root || document.body);
  }
  let langObserver = null;
  function installLangObserver() {
    if (!window.MutationObserver || langObserver) return;
    langObserver = new MutationObserver((muts) => {
      if (curLang() !== 'en') return;
      muts.forEach((m) => {
        if (m.type === 'childList') {
          m.addedNodes.forEach((n) => applyLangNode(n));
        } else if (m.type === 'characterData') {
          const node = m.target;
          const v = tText(node.nodeValue);
          if (v !== node.nodeValue) node.nodeValue = v;
        } else if (m.type === 'attributes') {
          const el = m.target;
          const a = m.attributeName;
          const val = el.getAttribute(a);
          if (val) { const tv = tText(val); if (tv !== val) el.setAttribute(a, tv); }
        }
      });
    });
    try {
      langObserver.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title', 'aria-label'] });
    } catch (e) { /* 忽略 */ }
  }
  function setLang(l) {
    langUrlDone = true; // 用户手选语言优先
    try { localStorage.setItem('travel-app-lang', l); } catch (e) { /* 忽略 */ }
    if (l === 'en') {
      applyLang(document.body);
      installLangObserver();
      if (state.tab === 'settings') renderSettings();
      applyLang(document.body);
    } else {
      try {
        const u = new URL(location.href);
        u.searchParams.delete('lang');
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      } catch (e2) { /* 忽略 */ }
      location.reload();
    }
  }

  // v9.2.12：Android 11+ edge-to-edge 时，用原生返回的系统栏高度（px）设 --safe-top / --safe-bottom，
  // 供 CSS 给顶栏、抽屉、底栏、弹层、主区留出安全区（WebView 里 env(safe-area-inset-*) 不可靠）
  function applySafeInsets() {
    try {
      if (!window.AndroidApp || typeof window.AndroidApp.insets !== 'function') return;
      const v = JSON.parse(window.AndroidApp.insets());
      const top = Math.max(0, Number(v.top) || 0);
      const bottom = Math.max(0, Number(v.bottom) || 0);
      const r = document.documentElement;
      r.style.setProperty('--safe-top', top + 'px');
      r.style.setProperty('--safe-bottom', bottom + 'px');
    } catch (e) { /* 忽略 */ }
  }
  applySafeInsets();
  if (window.addEventListener) {
    window.addEventListener('resize', applySafeInsets);
  }
  // 修正：部分 Android WebView 的布局视口比可视视口高（innerHeight > visualViewport.height），
  // 导致 position:fixed;bottom:0 的元素落到屏幕外 → 用差值补偿
  function fixFixedBottom() {
    try {
      // v9.2.18 iOS：iOS 键盘只缩 visualViewport，不能拿它抬高底栏（会把底栏顶到页面中间盖住输入框）
      if (window.__IS_IOS__) { document.documentElement.style.setProperty('--fixed-bottom', '0px'); return; }
      const vv = window.visualViewport;
      const h = vv ? vv.height : window.innerHeight;
      const diff = Math.max(0, Math.round(window.innerHeight - h));
      document.documentElement.style.setProperty('--fixed-bottom', diff + 'px');
    } catch (e) { /* 忽略 */ }
  }
  if (window.addEventListener) {
    window.addEventListener('resize', fixFixedBottom);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', fixFixedBottom);
  }
  // v9.2.18 iOS：键盘弹起时给 html 加 kb-open → CSS 隐藏底部 tab 栏（弹出输入法时底部栏上移盖住输入框的 bug）
  function updateIosKeyboardClass() {
    try {
      if (!window.__IS_IOS__) return;
      const vv = window.visualViewport;
      const kb = vv ? (window.innerHeight - vv.height > 120) : false;
      document.documentElement.classList.toggle('kb-open', kb);
    } catch (e) { /* 忽略 */ }
  }
  if (window.__IS_IOS__ && window.addEventListener) {
    window.addEventListener('resize', updateIosKeyboardClass);
    window.addEventListener('focusin', function () { setTimeout(updateIosKeyboardClass, 350); });
    window.addEventListener('focusout', function () { setTimeout(updateIosKeyboardClass, 350); });
    if (window.visualViewport) window.visualViewport.addEventListener('resize', updateIosKeyboardClass);
  }

  // ── 顶栏 v7：标题=当前页名；右侧=可自定义「快捷入口胶囊」（单击跳转 / 长按换绑） ──
  const TAB_TITLES = { trips: '我的行程', overview: '今天', schedule: '行程', map: '地图', record: '记录', booking: '预订', budget: '预算', materials: '资料', settings: '设置', about: '关于逐站', changelog: '功能介绍', new: '新建行程' };
  const TOPSC_KEY = 'travel-app-topshortcut';
  function topScGet() { try { const v = JSON.parse(localStorage.getItem(TOPSC_KEY) || 'null'); if (v && v.type) { if (v.type === 'weather' && !v.city) v.city = 'trip'; return v; } } catch (e) { /* 忽略 */ } return { type: 'weather', city: 'trip' }; }
  function wxShortTemp() {
    try {
      const w = state.liveWx; if (!w || !Array.isArray(w.days) || !w.days.length) return null;
      const t = todayStr(); const d = w.days.find((x) => x.date === t) || w.days[0];
      if (w.hourly && Array.isArray(w.hourly.list) && w.hourly.list.length) {
        const now = new Date(); const hm = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2);
        let best = null;
        w.hourly.list.forEach((x) => { if (!best || Math.abs(x.t.localeCompare(hm)) < Math.abs(best.t.localeCompare(hm))) best = x; });
        if (best && best.temp != null) return best.temp;
      }
      return d && d.tmax != null ? d.tmax : null;
    } catch (e) { return null; }
  }
  function topScWxText(mode) {
    const parts = [];
    const tripName = TRIP ? (tripCityName(TRIP) || TRIP.geoCityName || '').replace(/市$/, '') : '';
    const tt = wxShortTemp();
    if ((mode === 'trip' || mode === 'both') && TRIP) parts.push((tripName ? tripName + ' ' : '') + (tt != null ? tt + '°' : '--°'));
    const lw = state.locWx;
    if ((mode === 'loc' || mode === 'both') && lw && lw.temp != null) {
      const lc = (lw.city || '').replace(/市$/, '');
      if (!(lc && tripName && lc === tripName)) parts.push((lc ? lc + ' ' : '') + lw.temp + '°');
      else if (mode === 'loc' && !parts.length) parts.push((lc ? lc + ' ' : '') + lw.temp + '°');
    }
    if (!parts.length) return mode === 'trip' ? (tripName ? tripName + ' --°' : '天气') : '定位天气';
    return parts.join(' · ');
  }
  function topScModel() {
    const o = topScGet();
    switch (o.type) {
      case 'weather': return { icon: 'sun', text: topScWxText(o.city || 'trip') };
      case 'progress': {
        try {
          const dn = readDoneFor(TRIP.name) || {}; const di = todayDayIdx(); let total = 0; let done = 0;
          if (di >= 0) { const st = TRIP.days[di].stops || []; total = st.length; st.forEach((s, i) => { if (dn[di + '-' + i]) done++; }); }
          else TRIP.days.forEach((d, x) => { (d.stops || []).forEach((s, i) => { total++; if (dn[x + '-' + i]) done++; }); });
          if (total) return { icon: 'check', text: '完成 ' + done + '/' + total };
        } catch (e) { /* 忽略 */ }
        return { icon: 'check', text: '今日进度' };
      }
      case 'budget': {
        try {
          const exps = readExpFor(TRIP.name) || []; const spent = exps.reduce((a, x) => a + (Number(x.amt) || 0), 0); const bt = budgetTotalCents();
          if (bt != null && isFinite(bt)) { const left = bt / 100 - spent; return { icon: 'wallet', text: (left >= 0 ? '剩 ¥' : '超 ¥') + Math.abs(left).toFixed(0) }; }
        } catch (e) { /* 忽略 */ }
        return { icon: 'wallet', text: '预算' };
      }
      case 'pending': return { icon: 'ticket', text: '预订' };
      case 'offline': {
        if (state.offlineCount == null) { try { tileCount().then((n) => { state.offlineCount = n; renderTopShortcut(); }).catch(() => { /* 忽略 */ }); } catch (e) { /* 忽略 */ } return { icon: 'download', text: '离线地图' }; }
        return { icon: 'download', text: '离线 ' + state.offlineCount + ' 张' };
      }
      case 'trips': return { icon: 'folder', text: '我的行程' };
      case 'materials': return { icon: 'book', text: '资料' };
      case 'settings': return { icon: 'settings', text: '设置' };
      case 'new': return { icon: 'plus', text: '新建行程' };
      default: return null;
    }
  }
  function v7Toast(msg) { const d = document.createElement('div'); d.className = 'v7-toast'; d.textContent = msg; document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('on')); setTimeout(() => { d.classList.remove('on'); setTimeout(() => { if (d.parentNode) d.parentNode.removeChild(d); }, 260); }, 2200); }
  let v7LocWxLoading = false;
  async function loadLocWx() {
    if (!state.myLoc || v7LocWxLoading) return;
    if (state.locWx && Date.now() - state.locWx.at < 15 * 60 * 1000) return;
    v7LocWxLoading = true;
    try {
      const u = 'https://api.open-meteo.com/v1/forecast?latitude=' + state.myLoc.lat + '&longitude=' + state.myLoc.lng + '&current=temperature_2m&timezone=auto';
      const j = await geoGetJson(u, 6000);
      let txt = ''; try { txt = await wxReverseGeo(state.myLoc.lat, state.myLoc.lng); } catch (e) { /* 忽略 */ }
      const temp = j && j.current && isFinite(Number(j.current.temperature_2m)) ? Math.round(Number(j.current.temperature_2m)) : null;
      state.locWx = { temp: temp, city: String(txt || '').split('·')[0], at: Date.now() };
    } catch (e) { state.locWx = { temp: null, city: '', at: Date.now() }; }
    v7LocWxLoading = false;
    renderTopShortcut();
  }
  function ensureLocForShortcut() {
    if (state.myLoc) { loadLocWx(); return; }
    if (!navigator.geolocation) { v7Toast('此设备不支持定位，已用行程城市天气'); topScSet({ type: 'weather', city: 'trip' }); return; }
    try {
      navigator.geolocation.getCurrentPosition((pos) => {
        const g = wgs2gcj(pos.coords.latitude, pos.coords.longitude);
        state.myLoc = { lat: g[0], lng: g[1], acc: pos.coords.accuracy || 0 };
        loadLocWx();
      }, () => { v7Toast('定位未开启，已用行程城市天气'); topScSet({ type: 'weather', city: 'trip' }); }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 });
    } catch (e) { /* 忽略 */ }
  }
  function topScSet(v) { try { localStorage.setItem(TOPSC_KEY, JSON.stringify(v)); } catch (e) { /* 忽略 */ } closeTopScSheet(); renderTopShortcut(); if (v.type === 'weather' && (v.city === 'loc' || v.city === 'both')) ensureLocForShortcut(); }
  function topScAct() {
    const o = topScGet();
    if (o.type === 'weather' || o.type === 'progress') switchTab('overview');
    else if (o.type === 'budget') switchTab('budget');
    else if (o.type === 'pending') switchTab('booking');
    else if (o.type === 'offline') switchTab('map');
    else if (o.type === 'trips') switchTab('trips');
    else if (o.type === 'materials') switchTab('materials');
    else if (o.type === 'settings') switchTab('settings');
    else if (o.type === 'new') switchTab('new');
  }
  function closeTopScSheet() { const m = document.getElementById('v7-sc-mask'); if (!m) return; m.classList.remove('open'); setTimeout(() => { if (m.parentNode) m.parentNode.removeChild(m); }, 230); }
  function openTopScSheet() {
    if (document.getElementById('v7-sc-mask')) return;
    const cur = topScGet();
    const opts = [
      { key: 'w:trip', type: 'weather', city: 'trip', icon: 'sun', label: '天气 · 行程城市', sub: topScWxText('trip') },
      { key: 'w:loc', type: 'weather', city: 'loc', icon: 'sun', label: '天气 · 定位城市', sub: '需定位权限' },
      { key: 'w:both', type: 'weather', city: 'both', icon: 'sun', label: '天气 · 定位城市 + 行程城市', sub: '同城自动合并' },
      { key: 'progress', type: 'progress', icon: 'check', label: '今日进度', sub: '完成了几站' },
      { key: 'budget', type: 'budget', icon: 'wallet', label: '预算余额', sub: '剩多少' },
      { key: 'pending', type: 'pending', icon: 'ticket', label: '预订', sub: '待订 / 已订' },
      { key: 'offline', type: 'offline', icon: 'download', label: '离线地图', sub: '已缓存张数' },
      { key: 'trips', type: 'trips', icon: 'folder', label: '我的行程', sub: '切换 / 管理' },
      { key: 'materials', type: 'materials', icon: 'book', label: '资料', sub: '知识库 / 问 AI' },
      { key: 'settings', type: 'settings', icon: 'settings', label: '设置', sub: '同步 · 外观 · AI' },
      { key: 'new', type: 'new', icon: 'plus', label: '新建行程', sub: '添加新行程' },
      { key: 'hide', type: 'hide', icon: 'eyeoff', label: '隐藏此入口', sub: '右上角留空' }
    ];
    const rows = opts.map((o) => {
      const on = cur.type === o.type && (o.type !== 'weather' || (cur.city || 'trip') === o.city);
      return '<button type="button" class="v7-opt' + (on ? ' on' : '') + '" data-k="' + o.key + '">' + v7icon(o.icon, 'ic-18') + '<span class="v7-opt-t">' + o.label + '</span><span class="v7-opt-s">' + esc(o.sub) + '</span>' + (on ? v7icon('check', 'ic-18 v7-opt-check') : '') + '</button>';
    }).join('');
    const wrap = document.createElement('div'); wrap.id = 'v7-sc-mask'; wrap.className = 'v7-sheet-mask';
    wrap.innerHTML = '<div class="v7-sheet" role="dialog" aria-label="顶栏快捷入口"><div class="v7-sheet-h"></div><div class="v7-sheet-title">顶栏快捷入口</div><div class="v7-sheet-sub">选一个常驻右上角的快捷方式 · 单击跳转，长按可换</div><div class="v7-opts">' + rows + '</div></div>';
    document.body.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add('open'));
    wrap.addEventListener('click', (e) => { if (e.target === wrap) closeTopScSheet(); });
    wrap.querySelectorAll('.v7-opt').forEach((b) => {
      b.addEventListener('click', () => {
        const o = opts.find((x) => x.key === b.dataset.k); if (!o) return;
        if (o.type === 'hide') topScSet({ type: 'hide' });
        else if (o.type === 'weather') topScSet({ type: 'weather', city: o.city });
        else topScSet({ type: o.type });
      });
    });
  }
  function renderTopShortcut() {
    const el = $('#topbar-trip'); if (!el) return;
    const m = topScModel();
    if (!m) { el.innerHTML = ''; el.style.display = 'none'; return; }
    el.style.display = '';
    el.innerHTML = '<button type="button" class="v7-cap" aria-label="快捷入口（长按可换）">' + v7icon(m.icon, 'ic-16') + '<span>' + esc(m.text) + '</span>' + v7icon('chev', 'ic-16 v7-cap-chev') + '</button>';
    const btn = el.querySelector('.v7-cap'); if (!btn) return;
    let timer = null; let lp = false;
    btn.addEventListener('pointerdown', () => { lp = false; timer = setTimeout(() => { lp = true; try { if (navigator.vibrate) navigator.vibrate(10); } catch (e) { /* 忽略 */ } openTopScSheet(); }, 450); });
    const cancel = () => { if (timer) { clearTimeout(timer); timer = null; } };
    btn.addEventListener('pointerup', () => { cancel(); if (!lp) { try { buzz(); } catch (e) { /* 忽略 */ } topScAct(); } });
    btn.addEventListener('pointercancel', cancel);
    btn.addEventListener('pointerleave', cancel);
    btn.addEventListener('contextmenu', (e) => { e.preventDefault(); openTopScSheet(); });
    const o = topScGet();
    if (o.type === 'weather' && (o.city === 'loc' || o.city === 'both')) { if (state.myLoc) loadLocWx(); }
    try { if (!window.__v7TopscHint && !localStorage.getItem('travel-app-topsc-hint')) { window.__v7TopscHint = true; localStorage.setItem('travel-app-topsc-hint', '1'); setTimeout(() => { try { v7Toast('长按右上角，可换快捷入口'); } catch (e) { /* 忽略 */ } }, 1600); } } catch (e) { /* 忽略 */ }
  }
  function updateTopbar(tab) {
    const subpage=!!aboutParents[tab];
    $('.topbar').classList.toggle('v7-about-top',subpage);
    $('#about-back').hidden=tab!=='about';
    $('#changelog-back').hidden=tab!=='changelog';
    const tt = $('#topbar-title');
    if(subpage)tt.removeAttribute('title');
    else tt.title='回到我的行程';
    if (tt) tt.textContent = TAB_TITLES[tab] || '逐站';
    renderTopShortcut();
  }

  function switchTab(tab, fromBack) {
    if(!TRIP&&!['new','settings','trips','about','changelog'].includes(tab))tab='trips';
    const previousTab=state.tab;
    if(previousTab==='about'&&tab!=='about')closeAboutPrivacy();
    if (tab === 'map') tab = 'schedule';   // v7.1：地图并入「行程」页
    if (!views[tab]) return;
    if(!fromBack&&tab==='settings'&&aboutParents[previousTab]){
      const stack=state.hist||[];
      if(stack[stack.length-1]==='about')stack.pop();
      if(stack[stack.length-1]==='settings')stack.pop();
      fromBack=true;
    }
    if (!fromBack && state.tab && state.tab !== tab && views[state.tab]) {
      state.hist = state.hist || [];
      state.hist.push(state.tab);
      if (state.hist.length > 30) state.hist.shift();
    }
    if (state.tab !== tab) state.adding = false;
    state.tab = tab;
    Object.keys(views).forEach((k) => views[k].classList.toggle('active', k === tab));
    document.querySelectorAll('.side-item[data-tab]').forEach((el) => {
      el.classList.toggle('active', el.dataset.tab === tab);
    });
    document.querySelectorAll('.bottom-tabs .tab').forEach((el) => {
      el.classList.toggle('active', el.dataset.tab === tab);
    });
    try { buzz(); } catch (e) { /* 忽略 */ }
    if (tab === 'trips') renderTrips();
    if (tab === 'overview') renderOverview();
    if (tab === 'schedule') renderSchedule();
    if (tab === 'record') renderRecord();
    if (tab === 'booking') renderBooking();
    if (tab === 'budget') renderBudget();
    if (tab === 'materials') renderMaterials();
    // Returning from About should preserve any unsubmitted settings fields.
    if (tab === 'settings' && !(aboutParents[previousTab]&&$('#settings-about'))) renderSettings();
    if (tab === 'about') renderAbout();
    if (tab === 'changelog') renderChangelog();
    if (tab === 'new') renderNew();
    updateTopbar(tab);
    closeDrawer();
    if(aboutParents[tab])window.scrollTo(0,0);
    if(fromBack&&previousTab==='about'&&tab==='settings'){
      $('#settings-about')?.scrollIntoView({block:'nearest'});
    }
    try { history.replaceState(null, '', '#' + tab); } catch (e) { /* file:// 下无碍 */ }
  }

  function refreshAll(startup = false) {
    $('#brand-trip').textContent = TRIP ? TRIP.name : '没有行程';
    try { renderTopShortcut(); } catch (e) { /* 忽略 */ }
    document.title = '逐站' + (TRIP ? ' · ' + TRIP.name : '');
    const sideVer = $('#side-ver');
    if (sideVer) sideVer.textContent = I18N.version[curLang() === 'en' ? 'en' : 'zh'](window.APP_VERSION || '');
    renderTripsNav();
    if (!startup) renderTrips();
    if (!TRIP) return;
    loadDone();recordLoad();
    try { syncBookingExpenses(false); } catch (e) { /* 忽略 */ }
    // Cold start dispatches once through switchTab after resolving the URL.
    if (startup) return;
    renderOverview();
    renderSchedule();
    renderRecord();
    renderBooking();
    renderBudget();
    renderMaterials();
    renderSettings();
  }

  document.querySelectorAll('.side-item').forEach((el) => {
    el.addEventListener('click', () => switchTab(el.dataset.tab));
  });
  document.querySelectorAll('.bottom-tabs .tab').forEach((el) => {
    el.addEventListener('click', () => { switchTab(el.dataset.tab); });
  });
  const fabNew = $('#fab-new-trip');
  if (fabNew) fabNew.addEventListener('click', openTripBuilder);
  $('#about-back').onclick=backFromAbout;
  $('#changelog-back').onclick=backFromAbout;
  const menuBtn = $('#menu-btn');
  if (menuBtn) menuBtn.addEventListener('click', (e) => { e.stopPropagation(); openDrawer(); });
  const sideClose = $('#side-close');
  if (sideClose) sideClose.addEventListener('click', () => closeDrawer());
  const drawerMask = $('#drawer-mask');
  if (drawerMask) drawerMask.addEventListener('click', () => closeDrawer());
  document.addEventListener('click', (e) => {
    const nav = $('#side-nav');
    if (nav && nav.classList.contains('open') && !nav.contains(e.target)) closeDrawer();
  });

  // 日程页左右滑切换天
  let swipeX0 = null;
  const schedView = $('#view-schedule');
  if (schedView) {
    schedView.addEventListener('pointerdown', (e) => { swipeX0 = e.clientX; });
    schedView.addEventListener('pointerup', (e) => {
      if (swipeX0 == null || state.tab !== 'schedule' || !TRIP) { swipeX0 = null; return; }
      const dx = e.clientX - swipeX0;
      swipeX0 = null;
      if (Math.abs(dx) < 60) return;
      const nd = state.dayIdx + (dx < 0 ? 1 : -1);
      if (nd < 0 || nd >= TRIP.days.length) return;
      state.dayIdx = nd;
      renderSchedule();
    });
  }

  // ── 启动 ─────────────────────────────────────
  function reportBoot(stages) {
    try {
      if (!window.AndroidApp?.startupPerf) return;
      const times = {};
      for (const name of stages) {
        const mark = performance.getEntriesByName('ZZPerf:' + name, 'mark')[0];
        if (mark) times[name] = Math.round(mark.startTime);
      }
      AndroidApp.startupPerf(JSON.stringify(times));
    } catch (_) { /* 老壳或计时接口不可用时仍可启动 */ }
  }

  function revealFirstView() {
    if (window.__bootFailed) return;
    bootMark('view_ready');
    const sp = document.getElementById('app-splash');
    let ended = false;
    function finishFade() {
      if (ended) return;
      ended = true;
      sp?.remove();
      bootMark('splash_end');
      reportBoot(['splash_end']);
    }
    bootMark('splash_out');
    if (!sp || lowEnd || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      finishFade();
    } else {
      sp.addEventListener('transitionend', e => {
        if (e.target === sp && e.propertyName === 'opacity') finishFade();
      });
      sp.classList.add('out'); // 立即停止拦截点击
      setTimeout(finishFade, 260); // 首次绘制前已切换样式时不会触发 transitionend
    }
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (window.__bootFailed) return;
      bootMark('interactive');
      reportBoot(['boot_start', 'app_start', 'storage_ready', 'trip_ready', 'theme_ready',
        'refresh_start', 'refresh_end', 'app_ready', 'view_fallback', 'view_ready', 'splash_out', 'interactive']);
    }));
  }

  function waitForFirstView() {
    // overview / schedule / record 复用 withTripData 已在执行的读取，其余页面同步完成。
    const view = views[state.tab];
    const pending = viewReads.get(view)?.pending;
    if (!pending) return revealFirstView();
    let done = false;
    function finish() {
      if (done || window.__bootFailed) return;
      done = true;
      clearTimeout(watchdog);
      if (views[state.tab] !== view || !view.childElementCount) {
        bootMark('view_fallback');
        if (views[state.tab] === view) switchTab('trips', true);
      }
      revealFirstView();
    }
    // 数据库异常挂起时仍能进入已渲染的行程列表，不给正常启动增加最短等待。
    const watchdog = setTimeout(finish, 4000);
    pending.finally(finish);
  }

  localStorage.removeItem('travel-app-update');
  try { state.tripSort = localStorage.getItem('travel-app-trip-sort') || 'recent'; } catch (e) { /* 忽略 */ }
  applyTheme();
  applyFont();
  installLangObserver();
  if (curLang() === 'en') applyLang(document.body);
  if (window.matchMedia) {
    try { window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme); } catch (e) { /* 忽略 */ }
  }
  try { applySkin(); } catch (e) { /* 忽略 */ }
  bootMark('theme_ready');
  syncLoadUrl();
  bootMark('refresh_start');
  refreshAll(true);
  migrateLegacyKv().catch(() => {});
  const initial = (location.hash || '').replace('#', '');
  if (!TRIP && !['about','changelog'].includes(initial)) {
    state.tab = 'trips';
  } else if (views[initial]) {
    state.tab = initial;
  } else {
    state.tab = 'overview';   // v7：打开 App 默认首屏 = 今天
  }
  try { const ti = todayDayIdx(); state.dayIdx = ti >= 0 ? ti : -1; } catch (e) { /* 忽略 */ }
  switchTab(state.tab);
  bootMark('refresh_end');
  fixFixedBottom();
  localStorage.markReady();
  if(window.AndroidApp?.finishUpgrade&&!AndroidApp.finishUpgrade())throw Error('升级未保存');
  window.__appReady=true;
  document.body.classList.add('loaded');

  bootMark('app_ready');
  waitForFirstView();

  // 调试入口集中在这里。原生回调、授权和页面状态不依赖调试开关。
  function registerDevHooks() {
    try {
      if (window.AndroidApp && !window.AndroidApp.devMode?.()) return;
    } catch (_) { return; }
    window.__parseDayText = parseDayText; // 调试
    window.__quicktest = function () {
      const sample = '我今天八点去路口吃了早餐 九点去一点点喝了奶茶 10点到棋牌室打牌了 11点到家做饭';
      const r = parseDayText(sample);
      console.log('QUICKTEST ' + JSON.stringify(r));
      return r;
    };
    window.__buildTripFromText = buildTripFromText; // 调试
    window.__distillTrip = distillTrip; // 调试
    window.__bookingItems = bookingItems; // 调试
    window.__ocrImage = ocrImage; // 调试
      // ── 自检（模拟器走查：逻辑全过一遍，logcat 里看 SELFTEST 行） ──
    

    
    window.__zt = { state: state, trips: tripsData, trip: () => TRIP, switchTab: switchTab, save: tripsSave, importJson: function (text) { try { importTripFile(new File([text], 'import-test.json', { type: 'application/json' })); return true; } catch (e) { return false; } } };
  }
  registerDevHooks();

  try { syncReminders(); } catch (e) { /* 忽略 */ }
  setInterval(() => { try { syncReminders(); } catch (e) { /* 忽略 */ } }, 6 * 3600 * 1000);
  const noWx = (() => { try { return new URLSearchParams(location.search).get('nowx') === '1'; } catch (e) { return false; } })();
  if (!noWx) {
    if (consented()) {
      try { updateLiveWeather(); } catch (e) { /* 忽略 */ }
      try { ensureTripGeo(TRIP); } catch (e) { /* 忽略 */ }
      setInterval(() => { try { if (consented()) updateLiveWeather(); } catch (e) { /* 忽略 */ } }, weatherInterval);
    } else {
      window.__deferredNet = function () { try { updateLiveWeather(); } catch (e) { /* 忽略 */ } try { ensureTripGeo(TRIP); } catch (e) { /* 忽略 */ } };
      try { showConsent(); } catch (e) { /* 忽略 */ }
    }
  }

})();

/* 由 scripts\build_app_data.py 自动生成，勿手改 */
window.BUNDLED_TRIPS = [
 {
  "source": "E:\\deepseek harness\\workspace\\travel\\厦门-20261225\\行程.json",
  "generatedAt": "2026-12-19 16:02",
  "name": "厦门 3 天 2 晚 · 2 人 · 人均 1500 元目标",
  "assumptions": [
   "出发地假设为南京（用户此前查询南京博物院，未确认常住地）",
   "日期假设为 2026-12-25（周五）至 2026-12-27（周日）",
   "2 人合住一间双床房，预算按人均计",
   "1500 元优先理解为含往返大交通；若含大交通则大交通需 ≤685 元/人，否则只能按不含大交通理解"
  ],
  "days": [
   {
    "date": "2026-12-25",
    "weekday": 5,
    "minutes": 825,
    "sunset": "17:26",
    "stops": [
     {
      "name": "酒店入住（中山路 / 镇海路一带）",
      "arrive_at": "15:36",
      "duration_min": 34,
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "geo": "118.082837,24.450496",
      "geo_source": "amap_geocode·镇海路地铁站（区域近似）",
      "geo_kind": "area",
      "geo_crs": "gcj02",
      "toNext": {
       "mode": "打车",
       "minutes": 12,
       "km": 1.9
      }
     },
     {
      "name": "八市（第八市场）",
      "arrive_at": "16:25",
      "duration_min": 60,
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "ticket": {
       "required": false
      },
      "geo": "118.075017,24.457902",
      "geo_source": "amap_geocode",
      "geo_kind": "poi",
      "geo_crs": "gcj02",
      "poi": {
       "hours": "10:30-22:30",
       "phone": "13395021772"
      },
      "toNext": {
       "mode": "步行",
       "minutes": 13,
       "km": 1.0
      }
     },
     {
      "name": "中山路步行街 + 晚餐",
      "arrive_at": "17:35",
      "duration_min": 175,
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "ticket": {
       "required": false
      },
      "geo": "118.081903,24.454104",
      "geo_source": "amap_geocode",
      "geo_kind": "poi",
      "geo_crs": "gcj02",
      "poi": {
       "hours": "24小时营业"
      }
     }
    ],
    "legs": [
     {
      "from": "南京南",
      "to": "厦门北",
      "mode": "G3331 高铁",
      "minutes": 340,
      "note": "08:56-14:36，二等座 546.5 元（12306 2026-12-17 查）"
     },
     {
      "from": "厦门北",
      "to": "酒店",
      "mode": "地铁 1 号线 + 步行",
      "minutes": 60,
      "note": "镇海路站，约 7 元（L6 推断，以站内为准）"
     },
     {
      "from": "酒店",
      "to": "八市",
      "mode": "打车",
      "minutes": 15
     },
     {
      "from": "八市",
      "to": "中山路",
      "mode": "步行",
      "minutes": 10
     },
     {
      "from": "中山路",
      "to": "酒店",
      "mode": "步行",
      "minutes": 15
     }
    ]
   },
   {
    "date": "2026-12-26",
    "weekday": 6,
    "minutes": 715,
    "sunset": "17:26",
    "stops": [
     {
      "name": "东渡客运码头候船",
      "arrive_at": "08:15",
      "duration_min": 35,
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "ticket": {
       "required": false
      },
      "geo": "118.075088,24.482244",
      "geo_source": "amap_geocode",
      "geo_kind": "poi",
      "geo_crs": "gcj02",
      "poi": {
       "hours": "07:10-18:30"
      }
     },
     {
      "name": "鼓浪屿 · 最美转角",
      "arrive_at": "09:00",
      "duration_min": 15,
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "ticket": {
       "required": false
      },
      "geo": "118.068211,24.449353",
      "geo_source": "amap_poi",
      "geo_kind": "poi",
      "geo_crs": "gcj02",
      "poi": {
       "hours": "24小时营业"
      },
      "toNext": {
       "mode": "步行",
       "minutes": 19,
       "km": 1.4
      }
     },
     {
      "name": "鼓浪屿 · 日光岩",
      "arrive_at": "09:30",
      "duration_min": 90,
      "last_entry": "17:00",
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "ticket": {
       "required": true,
       "price": 50
      },
      "geo": "118.067310,24.442228",
      "geo_source": "amap_geocode",
      "geo_kind": "poi",
      "geo_crs": "gcj02",
      "toNext": {
       "mode": "步行",
       "minutes": 10,
       "km": 0.7
      }
     },
     {
      "name": "鼓浪屿 · 菽庄花园",
      "arrive_at": "11:10",
      "duration_min": 60,
      "last_entry": "17:00",
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "ticket": {
       "required": true,
       "price": 30
      },
      "geo": "118.069520,24.439035",
      "geo_source": "amap_geocode",
      "geo_kind": "poi",
      "geo_crs": "gcj02",
      "toNext": {
       "mode": "步行",
       "minutes": 13,
       "km": 1.0
      }
     },
     {
      "name": "龙头路午餐",
      "arrive_at": "12:25",
      "duration_min": 75,
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "ticket": {
       "required": false
      },
      "geo": "118.071297,24.444976",
      "geo_source": "amap_geocode",
      "geo_kind": "poi",
      "geo_crs": "gcj02",
      "toNext": {
       "mode": "步行",
       "minutes": 12,
       "km": 0.9
      }
     },
     {
      "name": "港仔后沙滩",
      "arrive_at": "13:50",
      "duration_min": 45,
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "ticket": {
       "required": false
      },
      "geo": "118.066849,24.439277",
      "geo_source": "amap_poi·港仔后海滨沙滩",
      "geo_kind": "poi",
      "geo_crs": "gcj02",
      "poi": {
       "hours": "24小时营业"
      },
      "toNext": {
       "mode": "步行",
       "minutes": 19,
       "km": 1.4
      }
     },
     {
      "name": "三丘田码头候船",
      "arrive_at": "14:50",
      "duration_min": 30,
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "ticket": {
       "required": false
      },
      "geo": "118.069014,24.449775",
      "geo_source": "amap_geocode",
      "geo_kind": "poi",
      "geo_crs": "gcj02",
      "poi": {
       "hours": "24小时营业"
      },
      "toNext": {
       "mode": "轮渡+步行",
       "minutes": 58,
       "km": 4.4
      }
     },
     {
      "name": "中山路晚餐",
      "arrive_at": "18:15",
      "duration_min": 90,
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "ticket": {
       "required": false
      },
      "geo": "118.081903,24.454104",
      "geo_source": "amap_geocode",
      "geo_kind": "poi",
      "geo_crs": "gcj02",
      "poi": {
       "hours": "24小时营业"
      }
     }
    ],
    "legs": [
     {
      "from": "酒店",
      "to": "东渡客运码头",
      "mode": "打车",
      "minutes": 25
     },
     {
      "from": "东渡客运码头",
      "to": "三丘田码头",
      "mode": "普通轮渡",
      "minutes": 10,
      "note": "普通往返 35 元/人；返程 20 天内免费一次"
     },
     {
      "from": "三丘田码头",
      "to": "岛内各点",
      "mode": "步行串游（各点间合计）",
      "minutes": 90
     },
     {
      "from": "三丘田码头",
      "to": "东渡客运码头",
      "mode": "轮渡返程",
      "minutes": 10
     },
     {
      "from": "东渡客运码头",
      "to": "酒店",
      "mode": "打车（含晚间中山路步行）",
      "minutes": 40
     }
    ]
   },
   {
    "date": "2026-12-27",
    "weekday": 7,
    "minutes": 936,
    "sunset": "17:27",
    "stops": [
     {
      "name": "厦门园林植物园",
      "arrive_at": "07:15",
      "duration_min": 150,
      "last_entry": "17:30",
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "ticket": {
       "required": true,
       "price": 30
      },
      "geo": "118.109277,24.447728",
      "geo_source": "amap_geocode",
      "geo_kind": "poi",
      "geo_crs": "gcj02",
      "poi": {
       "hours": "06:30-18:00",
       "phone": "0592-2985935"
      },
      "toNext": {
       "mode": "步行",
       "minutes": 38,
       "km": 2.9
      }
     },
     {
      "name": "南普陀寺",
      "arrive_at": "10:00",
      "duration_min": 60,
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "ticket": {
       "required": false
      },
      "geo": "118.095336,24.440836",
      "geo_source": "amap_geocode·西南门",
      "geo_kind": "poi",
      "geo_crs": "gcj02",
      "poi": {
       "hours": "08:00-16:00（旺季至 18:00）",
       "phone": "0592-2087282"
      }
     },
     {
      "name": "午餐 + 回酒店取行李",
      "arrive_at": "11:20",
      "duration_min": 100,
      "open_days": [
       1,
       2,
       3,
       4,
       5,
       6,
       7
      ],
      "ticket": {
       "required": false
      }
     }
    ],
    "legs": [
     {
      "from": "酒店",
      "to": "厦门园林植物园",
      "mode": "打车",
      "minutes": 15
     },
     {
      "from": "厦门园林植物园",
      "to": "南普陀寺",
      "mode": "步行",
      "minutes": 15
     },
     {
      "from": "南普陀寺",
      "to": "酒店",
      "mode": "打车",
      "minutes": 20
     },
     {
      "from": "酒店",
      "to": "厦门北站",
      "mode": "地铁 1 号线 + 步行",
      "minutes": 70
     },
     {
      "from": "厦门北",
      "to": "南京南",
      "mode": "G1656 高铁",
      "minutes": 413,
      "note": "15:43-22:36，二等座 634 元（12306 2026-12-17 查）"
     }
    ]
   }
  ],
  "timezone": "Asia/Shanghai",
  "dataCheckedAt": "2026-12-18",
  "geoNote": "坐标均为 GCJ02（高德），来源 amap_geocode / amap_poi，查于 2026-12-18；已固化，不重复查。区域近似的 geo_kind=area，不能用于步行时间。",
  "budget": {
   "currency": "CNY",
   "scale": 2,
   "note": "金额为整数分（100 = ¥1.00）；分项按每人 / 2 人合计分别存，不混算",
   "basis": "per_person",
   "party_size": 2,
   "target_per_person": 150000,
   "target_total": 300000,
   "items": [
    {
     "cat": "往返大交通",
     "per_person": 68500,
     "total": 137000,
     "note": "目标临界值 ¥685/人；实际高铁 546.5 + 634 = ¥1,180.5/人（12306 12/17 查）"
    },
    {
     "cat": "住宿 2 晚",
     "per_person": 28000,
     "total": 56000,
     "note": "双床房 280/晚目标；区间约 ¥250–400/人；酒店实时价未逐店核实（L5）"
    },
    {
     "cat": "门票",
     "per_person": 15500,
     "total": 31000,
     "note": "船票 35 + 鼓浪屿联票 90 + 植物园 30；只买单票可降到 145"
    },
    {
     "cat": "餐饮 3 天",
     "per_person": 22000,
     "total": 44000,
     "note": "约 73 元/人/天；区间约 200–280"
    },
    {
     "cat": "市内交通",
     "per_person": 6000,
     "total": 12000,
     "note": "地铁 + 公交 + 少量打车；区间约 50–90"
    },
    {
     "cat": "应急",
     "per_person": 10000,
     "total": 20000,
     "note": "不花完不算"
    }
   ],
   "actual_note": "按 12/17 实际高铁：往返 ¥1,180.5/人 + 当地 ¥815 = ¥1,995.5/人（2 人 ¥3,991），超 1,500 约 ¥495.5/人；往返 ≤ ¥685/人 才压进 1,500；若抢到往返 ¥850 特价机票，合计约 ¥1,665/人（仍超 ¥165）。住宿若要两间房，每人再加约 ¥280。手信不进预算，另留 ¥100–200/人。",
   "checkedAt": "2026-12-17"
  },
  "mapImage": "data:image/png;base64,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"
 },
 {
  "source": "E:\\deepseek harness\\workspace\\travel\\南京-20261210\\行程.json",
  "generatedAt": "2026-12-19 16:02",
  "name": "南京+上海 6 天 5 晚 · 2 人（2026-12-10~15 已走完）",
  "assumptions": [
   "以下全部为 12-10~12-15 的实际记录（来源：实地反馈-逐日.md，2026-12-16 定稿口径），不是计划",
   "两人：郑梓才 + 兄弟；12-15 只有郑一人（兄弟当天飞广州）",
   "总流水 ¥6209.69 = 郑 ¥5063.69 + 兄弟自付机票 ¥1146；个人实际自出 ¥3579.45"
  ],
  "timezone": "Asia/Shanghai",
  "dataCheckedAt": "2026-12-16",
  "days": [
   {
    "date": "2026-12-10",
    "weekday": 4,
    "stops": [
     {
      "name": "MU2878 深圳宝安 → 南京禄口（22:45 登机，深夜航班）",
      "arrive_at": "22:45",
      "duration_min": 150,
      "ticket": {
       "required": true,
       "price": 660,
       "note": "单人机票；兄弟 MU9768 ¥566"
      },
      "geo": "118.871181,31.731634",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "机场大巴 1 号线 → 秦虹桥（¥25/人）",
      "arrive_at": "24:00",
      "duration_min": 60,
      "ticket": {
       "required": false,
       "note": "原计划深夜打车 ¥130/车，实际大巴+打车合计 ¥61，省 ¥69"
      }
     },
     {
      "name": "酒店入住：如家精选（夫子庙白下路店）",
      "arrive_at": "01:30",
      "duration_min": 20,
      "ticket": {
       "required": true,
       "price": 866,
       "note": "02:59 前台现付 ¥866（平台原订单 ¥901.39 已退，省 ¥35.39）；评价：环境一般，不好不差"
      },
      "geo": "118.793564,32.027887",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "宵夜：天天大碗皮肚面（¥36 两碗）",
      "arrive_at": "03:29",
      "duration_min": 40,
      "ticket": {
       "required": false,
       "note": "皮肚肉丝面 ¥17 + 大肉面 ¥19；不错、都是本地人；店内可吸烟易吸二手烟"
      },
      "geo": "118.794740,32.023484",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     }
    ],
    "legs": [
     {
      "from": "深圳宝安",
      "to": "南京禄口",
      "mode": "MU2878",
      "minutes": 150
     },
     {
      "from": "禄口机场",
      "to": "酒店",
      "mode": "机场大巴 1 号线 + 打车",
      "minutes": 70,
      "note": "秦虹桥下车打车 ¥11（两人）"
     },
     {
      "from": "酒店",
      "to": "面馆",
      "mode": "步行",
      "minutes": 8
     }
    ]
   },
   {
    "date": "2026-12-11",
    "weekday": 5,
    "stops": [
     {
      "name": "午餐：鸡鸣汤包（紫金坊中山陵店）",
      "arrive_at": "12:30",
      "duration_min": 35,
      "ticket": {
       "required": false,
       "note": "团购实付 ¥59（原价 ¥72）；金牌鸭血粉丝汤×2+鸡汁汤包+饮品；店铺 3.7 分；分量不错，中评"
      },
      "geo": "118.834355,32.040394",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "中山陵（观光车上山，392 级台阶）",
      "arrive_at": "13:03",
      "duration_min": 80,
      "ticket": {
       "required": true,
       "price": 98,
       "note": "钟山四景联票 98×2（明孝陵+美龄宫+音乐台+灵谷），两天有效；观光车通票 30×2"
      },
      "geo": "118.854097,32.054508",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "音乐台",
      "arrive_at": "14:23",
      "duration_min": 60,
      "geo": "118.855382,32.055096",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "灵谷景区（临时加，联票含）",
      "arrive_at": "15:23",
      "duration_min": 37,
      "ticket": {
       "required": false,
       "note": "37 分钟够逛"
      },
      "geo": "118.866392,32.056287",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "明孝陵",
      "arrive_at": "16:25",
      "duration_min": 41,
      "ticket": {
       "required": false,
       "note": "41 分钟走完核心段；从 1 号门出来——踩坑：观光车站在园内，出门就没了；末班实际 17:00 收班（订单写 18:00 不可信），17:06 出来已无车，步行去地铁"
      },
      "geo": "118.840463,32.051926",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "晚饭：科巷 K14 石锅轩",
      "arrive_at": "17:58",
      "duration_min": 60,
      "ticket": {
       "required": false,
       "note": "番茄牛肉石锅饭 ¥35（1 人）"
      },
      "geo": "118.795760,32.039240",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "新街口 → 秦淮河",
      "arrive_at": "19:35",
      "duration_min": 100,
      "ticket": {
       "required": false,
       "note": "19:35 新街口，20:25 秦淮河"
      },
      "geo": "118.792026,32.021196",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "回酒店",
      "arrive_at": "22:48",
      "duration_min": 5,
      "geo": "118.793564,32.027887",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     }
    ],
    "legs": [
     {
      "from": "酒店",
      "to": "中山陵",
      "mode": "地铁 3 号线转 2 号线 + 观光车",
      "minutes": 45,
      "note": "常府街→大行宫→苜蓿园；观光车「苜蓿园游览线」直达中山陵南站（音乐台同站），约 43 分钟"
     },
     {
      "from": "明孝陵 1 号门",
      "to": "地铁站",
      "mode": "步行",
      "minutes": 20,
      "note": "错过末班观光车（17:00 收班）只能步行"
     },
     {
      "from": "地铁站",
      "to": "科巷",
      "mode": "地铁",
      "minutes": 25
     }
    ]
   },
   {
    "date": "2026-12-12",
    "weekday": 6,
    "stops": [
     {
      "name": "茶南大街早午餐：吉记七家湾牛肉锅贴",
      "arrive_at": "11:39",
      "duration_min": 50,
      "ticket": {
       "required": false,
       "note": "牛肉汤+牛杂汤+锅贴 ¥47；本人好评；11:06 打车去（比计划晚）"
      },
      "geo": "118.748700,32.030605",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "陈记蛋卷（莫愁湖街道兆园 38 号）",
      "arrive_at": "11:56",
      "duration_min": 10,
      "ticket": {
       "required": false,
       "note": "¥15，闻着香就买了"
      },
      "geo": "118.749333,32.030466",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "总统府",
      "arrive_at": "14:00",
      "duration_min": 110,
      "ticket": {
       "required": true,
       "price": 35,
       "note": "¥35×2；票面时段 12:00–16:00，12:00 才能检票、16:00 截止"
      },
      "geo": "118.797398,32.044228",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "鸡鸣寺",
      "arrive_at": "16:00",
      "duration_min": 40,
      "ticket": {
       "required": true,
       "price": 10,
       "note": "¥10×2"
      },
      "geo": "118.795246,32.061061",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "台城城墙",
      "arrive_at": "16:40",
      "duration_min": 30,
      "ticket": {
       "required": true,
       "price": 30,
       "note": "¥30×2；上了，确认"
      },
      "geo": "118.803085,32.061269",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "玄武湖（下很大雨）",
      "arrive_at": "17:10",
      "duration_min": 40,
      "geo": "118.812688,32.069455",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "晚饭：南京大牌档（玄武湖金茂览秀城店）",
      "arrive_at": "16:54",
      "duration_min": 70,
      "ticket": {
       "required": false,
       "note": "金陵文武鸭 2-3 人套餐 原价 ¥202 实付 ¥180.9；店铺 4.1；顺路就在玄武湖边"
      },
      "geo": "118.783394,32.072671",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "科巷蜂蜜小面包 ¥17 → 回酒店",
      "arrive_at": "18:50",
      "duration_min": 5
     }
    ],
    "legs": [
     {
      "from": "酒店",
      "to": "茶南大街",
      "mode": "打车",
      "minutes": 20
     },
     {
      "from": "茶南",
      "to": "总统府",
      "mode": "打车/地铁",
      "minutes": 25
     },
     {
      "from": "鸡鸣寺",
      "to": "台城",
      "mode": "步行",
      "minutes": 10
     }
    ]
   },
   {
    "date": "2026-12-13",
    "weekday": 7,
    "stops": [
     {
      "name": "起床（比计划晚 1 小时）",
      "arrive_at": "11:37",
      "duration_min": 20
     },
     {
      "name": "茶南大街午餐（第二次来）",
      "arrive_at": "12:13",
      "duration_min": 50,
      "ticket": {
       "required": false,
       "note": "鸭血粉丝 + 安家汤圆 ¥13.5，两笔合计 ¥35.5（2 人）；两天两次，这条街对味"
      },
      "geo": "118.747856,32.032784",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "明故宫",
      "arrive_at": "14:00",
      "duration_min": 60,
      "geo": "118.817968,32.041450",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "南京博物院",
      "arrive_at": "15:00",
      "duration_min": 70,
      "ticket": {
       "required": false,
       "note": "16:00 停止检票前进场；16:07 逛完——实际 1.5-2 小时就够，计划给 3h40m 偏长"
      },
      "geo": "118.825064,32.040802",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "晚饭：多哩小馆（大行宫店）",
      "arrive_at": "17:07",
      "duration_min": 80,
      "ticket": {
       "required": false,
       "note": "¥170（茶香鸡双人餐 ¥148 + 蛋炒饭 ¥22）；下单备注「不放葱」"
      },
      "geo": "118.796947,32.039098",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     }
    ],
    "legs": [
     {
      "from": "酒店",
      "to": "茶南大街",
      "mode": "打车",
      "minutes": 20
     },
     {
      "from": "明故宫",
      "to": "南京博物院",
      "mode": "步行/地铁",
      "minutes": 15
     }
    ]
   },
   {
    "date": "2026-12-14",
    "weekday": 1,
    "stops": [
     {
      "name": "早餐：天天大碗皮肚面（第二次）",
      "arrive_at": "08:35",
      "duration_min": 30,
      "ticket": {
       "required": false,
       "note": "两人吃一碗皮肚全家福 ¥23"
      },
      "geo": "118.794740,32.023484",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "瞻园（想拍雪景 → 周一闭馆，白跑）",
      "arrive_at": "09:30",
      "duration_min": 20,
      "ticket": {
       "required": false,
       "note": "⚠ 周一闭馆；南京早上实际下雪（预报小雨 0-5℃）"
      },
      "geo": "118.785163,32.021034",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "秦淮河商业街买特产 ≈¥400",
      "arrive_at": "10:00",
      "duration_min": 50,
      "ticket": {
       "required": false,
       "note": "特产不进共同账，各付各的"
      },
      "geo": "118.792026,32.021196",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "G1715 南京 → 上海虹桥",
      "arrive_at": "11:20",
      "duration_min": 100,
      "ticket": {
       "required": true,
       "price": 141,
       "note": "两人合计 ¥282；A12 检票，11:20/12:06 出发"
      }
     },
     {
      "name": "到上海酒店（14:28）",
      "arrive_at": "14:28",
      "duration_min": 10
     },
     {
      "name": "晚饭：姐妹餐厅（临沂路店）¥130",
      "arrive_at": "16:32",
      "duration_min": 70,
      "ticket": {
       "required": false,
       "note": "浦东新区南码头路街道临沂路 387 号"
      },
      "geo": "121.509336,31.190752",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "外滩夜景 → Manner 北外滩（去了，没按原计划线路，走得更完整）",
      "arrive_at": "18:30",
      "duration_min": 120,
      "ticket": {
       "required": false,
       "note": "Manner 北外滩国客滨江店：三面玻璃看东方明珠+三件套，人均 ¥15-20，周一 7:30-22:00"
      },
      "geo": "121.492127,31.233516",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "城隍庙溜达",
      "arrive_at": "20:40",
      "duration_min": 60,
      "geo": "121.492466,31.225879",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     }
    ],
    "legs": [
     {
      "from": "南京",
      "to": "上海虹桥",
      "mode": "G1715 高铁",
      "minutes": 100,
      "note": "武康路未去（没提到的就是没去）"
     }
    ]
   },
   {
    "date": "2026-12-15",
    "weekday": 2,
    "stops": [
     {
      "name": "G94 上海虹桥 → 南京南（路上开始下雪）",
      "arrive_at": "08:55",
      "duration_min": 80,
      "ticket": {
       "required": true,
       "price": 162,
       "note": "单人票 ¥162"
      },
      "geo": "121.320081,31.193964",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "明孝陵（雪中重看）",
      "arrive_at": "11:34",
      "duration_min": 90,
      "ticket": {
       "required": true,
       "price": 70,
       "note": "钟山联票 12/11-12/12 已过期，补买 ¥70；梧桐大道一路走到明孝陵再走回来"
      },
      "geo": "118.840463,32.051926",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "鸡鸣汤包（中山陵店）¥9",
      "arrive_at": "10:43",
      "duration_min": 15,
      "geo": "118.834355,32.040394",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "烤肠（石柱子味觉店）¥10",
      "arrive_at": "12:49",
      "duration_min": 10
     },
     {
      "name": "午餐：拉面（鼓楼区西北桥头餐饮店）¥27",
      "arrive_at": "14:12",
      "duration_min": 40,
      "geo": "118.777301,32.070904",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "瑞幸 ¥11.9 → 玄武湖（下大雪）",
      "arrive_at": "14:53",
      "duration_min": 90,
      "ticket": {
       "required": false,
       "note": "玄武湖大雪；傍晚夫子庙小雪"
      },
      "geo": "118.812688,32.069455",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "回酒店拿行李 → 禄口 T1",
      "arrive_at": "17:43",
      "duration_min": 90,
      "ticket": {
       "required": false,
       "note": "滴滴 ¥11.8"
      },
      "geo": "118.870471,31.733010",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "HU7356 南京禄口 21:15 → 深圳 23:40",
      "arrive_at": "21:15",
      "duration_min": 145,
      "ticket": {
       "required": true,
       "price": 500
      },
      "geo": "118.871181,31.731634",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "到深圳：打车 ¥12.2 → 宵夜 ¥38.3",
      "arrive_at": "24:00",
      "duration_min": 40
     }
    ],
    "legs": [
     {
      "from": "上海虹桥",
      "to": "南京南",
      "mode": "G94 高铁",
      "minutes": 80
     },
     {
      "from": "南京南",
      "to": "明孝陵",
      "mode": "地铁",
      "minutes": 40
     }
    ]
   }
  ],
  "budget": {
   "currency": "CNY",
   "scale": 2,
   "party_size": 2,
   "note": "真实账单（2026-12-16 定口径）：两人总流水 ¥6209.69；个人实际自出 = 专属 2095.20 + AA 一半 1484.25 = ¥3579.45；兄弟 2630.25。金额为整数分。",
   "actual_total": 620969,
   "actual_mine": 357945,
   "actual_brother": 263025,
   "items": [
    {
     "cat": "机票",
     "total": 230600,
     "note": "郑 MU2878 660 + HU7356 500；兄弟 MU9768 566 + ZH9534 580"
    },
    {
     "cat": "高铁",
     "total": 44400,
     "note": "G1715 两人 282 + G94 162"
    },
    {
     "cat": "住宿",
     "total": 115665,
     "note": "南京 866（前台现付，平台价 901.39 退）+ 上海 290.65"
    },
    {
     "cat": "吃住玩（12/14 前）",
     "total": 152984,
     "note": "吃饭 748.40 + 门票 406 + 打车奶茶 375.44"
    },
    {
     "cat": "特产",
     "total": 40000,
     "note": "12/14 秦淮河，郑自购，不进 AA"
    },
    {
     "cat": "12/15 当天",
     "total": 21320,
     "note": "汤包 9 + 明孝陵票 70 + 烤肠 10 + 拉面 27 + 瑞幸 11.9 + 滴滴 11.8 + 霸王茶姬 23 + 深圳宵夜 38.3 + 深圳打车 12.2"
    },
    {
     "cat": "退票损失",
     "total": 16000,
     "note": "CZ3567 退款 590 扣 160"
    }
   ],
   "checkedAt": "2026-12-16"
  },
  "mapImage": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAoAAAAHgCAMAAAACDyzWAAADAFBMVEXqyJH167f0lk726bDwwobpwoD39vH29fDw4K/++/19f4DyiSb2hjD49ezptmDz8u7zgSjzfSJ8gYP3/OHqxIMBc9Tr1KPy8Ozz8+P8yZRtl2n2iTTsx4PqpHT279clm/zU5/fx4rLovHH369P1hi/s6+n8+/rr0sz0kUP59fDf2db8YFTpvzrsz6P16N3luSnry23s4Nrq6ePu3KHuzJH16sr08Oi+35J21cHZs0DsyVlIOznz5brlvDn17OLZ5Lf5kkP1lEr369SCgX7ktiKQ3c31iDPqoEP1kEHV1dT2xpX27tjreUbt1K/w36T469Tsx4fjuLPiqxi01Pr4jj3mumvu15e0499Uy7Pn5uP3yaP4zamjpaX0hzH0mU/k5tzt2LjbtK7x26Orzvr479vz5bv07Obz5dztyYtYWlPt0nr048Lqw0b2jDqqkH/y4dvLhCnc6OVtka3t2dPh39v0jDnt8drovTHapaC8zsbU57DkvLf9sRLZnJXgrQr2iDPKysnszZrz47v49vDuz4v29/XW2J4qvqDoyMPjtBru0J7Cw8Px2avz27T18+/oxL731rb4kkLszJn3wpbx4KqkoqD35czosVTq6ejovTDt17XlwLrns1svKintyVHrz8nsypPmqlpybGf8n1br9PT23cHAurX2q3Dt1rD4lkmdnJr2t4LLy8rJqJb40a6CgX7ks532oVv34Mv2dzr2sXfZ2dbqv3O9vrylqq3379bR0tCVlZSPj4zN4fj2mFf3u4vrwnr1pWTotV7d48f3iTO71/nh6/Sqqqissbe0tbT46tn05r3pu2vz5Lr27ND27dL+UUvqu2vqvXL3hjD59u/08ez5kkLrxILt0qr59evpuGP8nFPrwXr6lUjv25votFvx1KH7mEyDgoD69/D16sv1gyr19PH4jDn69+7y4rH09PH8/Pv59vDv25z38Nv8nFLx4Kv1gyvy4rDrxojYlZD8/Pz1fyT69evw3aIYupn58uP16cTH45z+oluiy/77+PFh7z1FAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAgAElEQVR42sS9DVAUWZ7oS3TMREx0zKvZmdhwjN5xw2fIYLy5xN11Mca49mOB2PbpuIswrd2Nch0JQy2DYehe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"
 },
 {
  "source": "E:\\deepseek harness\\workspace\\travel\\长沙-20260522\\行程.json",
  "generatedAt": "2026-12-19 16:02",
  "name": "长沙 4 天 3 晚 · 2 人（2026-05-22~25 已走完）",
  "assumptions": [
   "数据来源：travel\\知识\\长沙-20260522.md（2026-05 实测）+ 圆周旅迹导出的 PDF 原文（_长沙PDF原文.txt）",
   "原 PDF 封面写「5天4晚」，用户确认实际 4 天 3 晚（05-26 为 App 空占位，不记）",
   "2 人同行；住宿 ¥895.9（2 人 3 晚）；本人往返高铁约 ¥900",
   "各站顺序为实测顺序；括号里的时间来自 PDF，未标的时间原文未给"
  ],
  "timezone": "Asia/Shanghai",
  "dataCheckedAt": "2026-12-19",
  "days": [
   {
    "date": "2026-05-22",
    "weekday": 5,
    "stops": [
     {
      "name": "深圳北站 出发（10:30 乘高铁约 2.5h 到长沙南）",
      "arrive_at": "10:30",
      "geo": "114.029506,22.609878",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "长沙南站（13:01 到）",
      "arrive_at": "13:01",
      "duration_min": 15,
      "note": "出站乘地铁 2 号线到酒店",
      "geo": "113.065510,28.147093",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "酒店：朵兰达V PLUS酒店（长沙五一广场东塘地铁站店）",
      "arrive_at": "13:30",
      "duration_min": 30,
      "note": "雨天排水差；可从底下人行道直达 4 号口（导航会让去 5 号口）",
      "ticket": {
       "required": false
      },
      "geo": "112.997073,28.170655",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "米鲜剁椒米线（解放西路店）",
      "note": "好吃，分量一般",
      "geo": "112.977482,28.191302",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "九龙仓长沙国金中心",
      "arrive_at": "16:20",
      "duration_min": 50,
      "note": "到地铁站别跟导航，看见 IFS 直接进电梯上顶楼",
      "geo": "112.978726,28.192457",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "坡子街",
      "note": "小吃街；坡子街派出所很多人排队拍照",
      "geo": "112.972580,28.190339",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "茶颜悦色（7mall LM层塞外游园会店）",
      "note": "百步以内必有茶颜；到店扫码点"
     },
     {
      "name": "太平老街历史文化街区",
      "note": "商业街，一般",
      "geo": "112.972071,28.193573",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "喜妹坨长沙妈妈菜（坡子街店）",
      "note": "晚 7 点多过去不用排队",
      "geo": "112.972580,28.190339",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "杜甫江阁",
      "note": "第一晚去了；拍照机位在马路对面",
      "ticket": {
       "required": true
      },
      "geo": "112.968624,28.184442",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "酒店：朵兰达V PLUS酒店（长沙五一广场东塘地铁站店）",
      "note": "回酒店",
      "geo": "112.997073,28.170655",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     }
    ],
    "legs": [
     {
      "from": "深圳北站",
      "to": "长沙南站",
      "mode": "高铁",
      "minutes": 150,
      "note": "约 2.5 小时"
     },
     {
      "from": "长沙南站",
      "to": "酒店",
      "mode": "地铁 2 号线",
      "minutes": 41,
      "note": "9.8 公里"
     }
    ]
   },
   {
    "date": "2026-05-23",
    "weekday": 6,
    "stops": [
     {
      "name": "酒店：朵兰达V PLUS酒店（长沙五一广场东塘地铁站店）",
      "arrive_at": "08:00",
      "duration_min": 15,
      "note": "08:00 起",
      "geo": "112.997073,28.170655",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "岳麓书院",
      "arrive_at": "08:45",
      "duration_min": 90,
      "note": "值得看；现场买票；约 1.5 小时",
      "ticket": {
       "required": true
      },
      "geo": "112.940805,28.180397",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "岳麓山长沙之眼观景平台",
      "note": "从南门坐观光车上山顶，再一路走下山",
      "geo": "112.936861,28.186892",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "云麓宫",
      "arrive_at": "10:45",
      "duration_min": 30,
      "note": "每个路牌都要看，少看一个直接迷路",
      "geo": "112.933872,28.177348",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "古麓山寺",
      "arrive_at": "11:30",
      "duration_min": 30,
      "note": "路过没看（在山脚），建议先来这里再上山",
      "geo": "112.934364,28.180301",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "穿石坡湖",
      "note": "天气不好不值",
      "geo": "112.936233,28.175984",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "爱晚亭",
      "arrive_at": "12:15",
      "duration_min": 20,
      "note": "人超级多，机位多但要自己发掘",
      "geo": "112.937564,28.180437",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "湖南大学",
      "arrive_at": "12:45",
      "duration_min": 40,
      "note": "没啥好逛",
      "geo": "112.945185,28.177932",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "酒店：朵兰达V PLUS酒店（太热回来洗澡）",
      "note": "太热回来洗澡/换衣服（天气原因）",
      "geo": "112.997073,28.170655",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "恰同学少年广场",
      "note": "隔岸看毛泽东青年雕像",
      "geo": "112.965425,28.164342",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "橘子洲·青莲站",
      "note": "入园坐小火车直达毛泽东雕像区",
      "geo": "112.960976,28.184095",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "柑橘文化园（路过没进）"
     },
     {
      "name": "毛泽东青年艺术雕塑",
      "note": "去望江亭拍侧脸人少",
      "geo": "112.960324,28.167602",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "问天台",
      "duration_min": 15,
      "note": "紧邻雕像的观景平台",
      "geo": "112.960084,28.165482",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "望江亭",
      "note": "亭柱门框是拍雕塑的经典取景框",
      "geo": "112.960304,28.166012",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "长沙湘江风光带",
      "arrive_at": "21:30",
      "duration_min": 40,
      "note": "21:30-22:10 灵官渡站旁，赛博朋克工业霓虹",
      "geo": "112.968025,28.179060",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "酒店：朵兰达V PLUS酒店",
      "geo": "112.997073,28.170655",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "正此埘·宝藏酒馆",
      "note": "两杯 40，便宜座位少"
     },
     {
      "name": "黄兴南路步行商业街",
      "note": "吃完饭没事过来逛",
      "geo": "112.975908,28.184013",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "酒店：朵兰达V PLUS酒店",
      "note": "23 日 22:45 回到酒店（3 号线约 27 分钟）",
      "geo": "112.997073,28.170655",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     }
    ],
    "legs": [
     {
      "from": "酒店",
      "to": "岳麓书院",
      "mode": "地铁 3/4 号线",
      "minutes": 41,
      "note": "8.2 公里"
     }
    ]
   },
   {
    "date": "2026-05-24",
    "weekday": 7,
    "stops": [
     {
      "name": "酒店：朵兰达V PLUS酒店（长沙五一广场东塘地铁站店）",
      "geo": "112.997073,28.170655",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "荣康小饭局（长沙建安大楼店）",
      "note": "菜挺好吃，本地人多；早午餐一起吃",
      "geo": "112.982979,28.226430",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "古开福寺",
      "note": "一般，寺庙小，看看就行",
      "geo": "112.978340,28.224436",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "湖南博物院",
      "note": "值得看；想完整看完预留约 4 小时",
      "ticket": {
       "required": true
      },
      "geo": "112.993499,28.211876",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "茶颜家族"
     },
     {
      "name": "湖南烈士公园",
      "note": "本地人多，天气好容易出片",
      "geo": "112.996432,28.209521",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "笨罗卜浏阳菜馆（黄兴铜像育英街店）",
      "note": "一肉一菜 60；饭点排队 100 桌起，晚 8 点去约 20 桌",
      "geo": "112.977668,28.190549",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "黄兴南路步行商业街",
      "geo": "112.975908,28.184013",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "湘湖令长沙文创伴手礼",
      "note": "⚠ 不明码标价；花茶刺客（巴掌大一小包 200+）"
     },
     {
      "name": "潮宗街区",
      "note": "范围大，留意营业时间",
      "geo": "112.974319,28.202487",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "酒店：朵兰达V PLUS酒店",
      "geo": "112.997073,28.170655",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     }
    ],
    "legs": []
   },
   {
    "date": "2026-05-25",
    "weekday": 1,
    "stops": [
     {
      "name": "酒店：朵兰达V PLUS酒店（行李留酒店，轻装）",
      "geo": "112.997073,28.170655",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "麓山南路小吃街",
      "note": "建议晚点去，10 点多好多店没开门",
      "geo": "112.938490,28.165692",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "公交新村粉店（赤岗冲店）",
      "note": "一份 12；只有风扇没空调；室内没信号",
      "geo": "113.002607,28.166671",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "酒店取行李退房"
     },
     {
      "name": "长沙南站（12:15–13:00 到站）",
      "arrive_at": "12:15",
      "note": "酒店打车约 20 元",
      "ticket": {
       "required": true
      },
      "geo": "113.065510,28.147093",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "深圳北站（返深）",
      "geo": "114.029506,22.609878",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     }
    ],
    "legs": [
     {
      "from": "酒店",
      "to": "长沙南站",
      "mode": "打车",
      "minutes": 25,
      "note": "约 20 元"
     }
    ]
   }
  ],
  "budget": {
   "currency": "CNY",
   "scale": 2,
   "party_size": 2,
   "note": "已走完行程；仅记录知识库明确给出的金额（其余未记录）",
   "items": [
    {
     "cat": "住宿",
     "total": 89590,
     "note": "朵兰达V PLUS 酒店 2 人 3 晚（¥895.9）"
    },
    {
     "cat": "大交通",
     "per_person": 90000,
     "note": "本人往返高铁约 ¥900（只算自己那张）"
    }
   ],
   "checkedAt": "2026-12-19"
  },
  "mapImage": "data:image/png;base64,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"
 },
 {
  "source": "E:\\deepseek harness\\workspace\\travel\\呼伦贝尔-20260924\\行程.json",
  "generatedAt": "2026-12-19 16:02",
  "name": "呼伦贝尔+大兴安岭 6 天 5 晚 · 跟团（2026-09-23~29 已走完）",
  "assumptions": [
   "数据来源：travel\\知识\\呼伦贝尔-大兴安岭-20260924.md（2026-09 实测 + 2026-12-17 口述确认）",
   "跟团 6 天 5 晚（海拉尔起止 09-24~09-29）；09-23 为深圳→哈尔滨→K7091 夜火车转场",
   "团费 ¥3299/人 + 补房差 ¥1200 = ¥4499；含 5 晚住宿、用车、门票、骑马等（不含午晚餐）",
   "用户确认实际与行程表大致无出入；人流大时导游会调景点先后顺序",
   "9 月下旬草原防火期，篝火晚会取消"
  ],
  "timezone": "Asia/Shanghai",
  "dataCheckedAt": "2026-12-19",
  "days": [
   {
    "date": "2026-09-23",
    "weekday": 3,
    "stops": [
     {
      "name": "深圳宝安 CZ6274（14:35 起飞）",
      "arrive_at": "14:35",
      "ticket": {
       "required": true
      },
      "geo": "113.808156,22.636116",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "哈尔滨太平机场（19:00 到）→ 哈尔滨站",
      "arrive_at": "19:00",
      "geo": "126.241474,45.611938",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "K7091 夜火车 20:55 → 次日 06:15 海拉尔",
      "arrive_at": "20:55",
      "note": "夜车",
      "ticket": {
       "required": true
      }
     }
    ],
    "legs": [
     {
      "from": "深圳宝安",
      "to": "哈尔滨太平",
      "mode": "CZ6274",
      "minutes": 265
     },
     {
      "from": "哈尔滨站",
      "to": "海拉尔",
      "mode": "K7091 夜火车",
      "minutes": 560
     }
    ]
   },
   {
    "date": "2026-09-24",
    "weekday": 4,
    "stops": [
     {
      "name": "海拉尔站（06:15 到）",
      "arrive_at": "06:15",
      "geo": "119.743707,49.229736",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "酒店入住（海拉尔）",
      "note": "跟团 D1 酒店",
      "ticket": {
       "required": true
      }
     },
     {
      "name": "成吉思汗广场",
      "geo": "119.771065,49.207192",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "呼伦贝尔历史博物馆",
      "geo": "119.770625,49.190206",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "海拉尔古城（自由活动推荐）",
      "note": "自由活动，不含用车",
      "geo": "119.744477,49.208766",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "东西山夜市（自由活动推荐）"
     }
    ],
    "legs": []
   },
   {
    "date": "2026-09-25",
    "weekday": 5,
    "stops": [
     {
      "name": "8:30 出发 → 莫尔格勒河",
      "arrive_at": "08:30",
      "duration_min": 150,
      "note": "含门票；行车 40 分钟；游览约 2.5h；赠航拍小视频",
      "ticket": {
       "required": true
      },
      "geo": "119.709888,49.461573",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "额尔古纳湿地景区",
      "arrive_at": "11:30",
      "duration_min": 150,
      "note": "含门票+电瓶车；行车 1h；午饭后再游 1.5h",
      "ticket": {
       "required": true
      },
      "geo": "120.148865,50.249200",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "根河 入住",
      "arrive_at": "16:00",
      "note": "16:00 出发，2h 到根河",
      "geo": "121.520165,50.779758",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     }
    ],
    "legs": [
     {
      "from": "海拉尔",
      "to": "莫尔格勒河",
      "mode": "旅游大巴",
      "minutes": 40
     },
     {
      "from": "莫尔格勒河",
      "to": "额尔古纳湿地",
      "mode": "旅游大巴",
      "minutes": 60
     },
     {
      "from": "额尔古纳湿地",
      "to": "根河",
      "mode": "旅游大巴",
      "minutes": 120
     }
    ]
   },
   {
    "date": "2026-09-26",
    "weekday": 6,
    "stops": [
     {
      "name": "9:00 出发 → 敖鲁古雅使鹿部落",
      "arrive_at": "09:00",
      "duration_min": 90,
      "note": "含门票+电瓶车；行车 10 分钟；驯鹿互动赠苔藓",
      "ticket": {
       "required": true
      },
      "geo": "121.479454,50.776185",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "莫尔道嘎国家森林公园",
      "arrive_at": "10:30",
      "duration_min": 150,
      "note": "含森林小火车（约 1.5h）；行车 2.5h；途经太平村、老鹰嘴、白桦林",
      "ticket": {
       "required": true
      },
      "geo": "120.673537,51.337518",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "室韦（边陲小镇）",
      "arrive_at": "16:00",
      "note": "16:00 出发，1.7h 到；途经临江村；三套马车、口岸",
      "geo": "119.895746,51.334108",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     }
    ],
    "legs": [
     {
      "from": "根河",
      "to": "敖鲁古雅",
      "mode": "旅游大巴",
      "minutes": 10
     },
     {
      "from": "敖鲁古雅",
      "to": "莫尔道嘎",
      "mode": "旅游大巴",
      "minutes": 150
     },
     {
      "from": "莫尔道嘎",
      "to": "室韦",
      "mode": "旅游大巴",
      "minutes": 102,
      "note": "途经临江村"
     }
    ]
   },
   {
    "date": "2026-09-27",
    "weekday": 7,
    "stops": [
     {
      "name": "8:30 出发 → 黑山头",
      "arrive_at": "08:30",
      "note": "3h 车程；边防公路穿越（途经一至九卡，停车拍照）",
      "geo": "119.541564,50.220851",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "探访牧民之家",
      "duration_min": 60,
      "note": "喂小羊、挤牛奶、草原射箭、勒勒车、蒙古服饰拍照",
      "ticket": {
       "required": true
      }
     },
     {
      "name": "mini 草原小火车（赠）"
     },
     {
      "name": "骑马体验 1 小时（赠）",
      "duration_min": 60,
      "note": "儿童牵马费自理",
      "ticket": {
       "required": true
      }
     },
     {
      "name": "草原日落"
     },
     {
      "name": "草原篝火晚会（赠；防火期可能取消）",
      "note": "9 月下旬防火期取消"
     }
    ],
    "legs": [
     {
      "from": "室韦",
      "to": "黑山头",
      "mode": "旅游大巴",
      "minutes": 180,
      "note": "边防公路"
     }
    ]
   },
   {
    "date": "2026-09-28",
    "weekday": 1,
    "stops": [
     {
      "name": "186 彩带河",
      "duration_min": 60,
      "note": "门票+滑草含，约 1h",
      "ticket": {
       "required": true
      },
      "geo": "119.034798,49.962573",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "国门景区（外观）",
      "note": "进入自费 ¥70",
      "geo": "117.353708,49.630182",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "套娃广场（外观）",
      "note": "不含",
      "geo": "117.399369,49.612651",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "满洲里 入住",
      "geo": "117.379134,49.598620",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     }
    ],
    "legs": [
     {
      "from": "黑山头",
      "to": "满洲里",
      "mode": "旅游大巴",
      "minutes": 180,
      "note": "约 198km，途经 186 彩带河"
     }
    ]
   },
   {
    "date": "2026-09-29",
    "weekday": 2,
    "stops": [
     {
      "name": "9:00 出发 → 呼和诺尔湖 / 呼伦湖（二选一）",
      "arrive_at": "09:00",
      "duration_min": 60,
      "note": "含门票+电瓶车；1.5h 车程",
      "ticket": {
       "required": true
      },
      "geo": "119.280282,49.337621",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "神崎咖啡（水岸壹号店）",
      "note": "转场路上的咖啡店",
      "geo": "119.760726,49.197778",
      "geo_source": "amap",
      "geo_kind": "poi",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "海拉尔站（送站）",
      "arrive_at": "11:30",
      "duration_min": 90,
      "note": "11:30 出发，1h 到海拉尔",
      "geo": "119.743707,49.229736",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     },
     {
      "name": "齐齐哈尔站（当晚）",
      "note": "转场，当晚到齐齐哈尔",
      "geo": "123.995988,47.340409",
      "geo_source": "amap",
      "geo_kind": "area",
      "geo_checked": "2026-12-19"
     }
    ],
    "legs": [
     {
      "from": "满洲里",
      "to": "呼伦湖",
      "mode": "旅游大巴",
      "minutes": 90
     },
     {
      "from": "呼伦湖",
      "to": "海拉尔",
      "mode": "旅游大巴",
      "minutes": 60
     },
     {
      "from": "海拉尔",
      "to": "齐齐哈尔",
      "mode": "火车",
      "minutes": 0,
      "note": "当晚"
     }
    ]
   }
  ],
  "budget": {
   "currency": "CNY",
   "scale": 2,
   "party_size": 1,
   "note": "跟团费用（含房差）；不含午晚餐及自费项目",
   "items": [
    {
     "cat": "跟团费",
     "per_person": 329900,
     "note": "6 天 5 晚 北线行程（含用车/住宿/门票/骑马等）"
    },
    {
     "cat": "房差",
     "per_person": 120000,
     "note": "补房差 ¥1200（一个人住一间）"
    }
   ],
   "checkedAt": "2026-12-19"
  },
  "mapImage": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAoAAAAKACAMAAAA7EzkRAAADAFBMVEXy5sz69e/z9P7x9eP69OjLysj18/GDgX3+/vf4+PT19vrv38lPMS749vP9/f37+vb4++H24M349vH49OqBgH0Aac+11frw38f14czr7fDmxLmurar91jyHh4b57eCcoqTj7fn69ezKd4R5l7fd3t/Ozsz35NL48ujg5+7b2tjv3sW2t7bw7ej48ebv4c7U0szO0M/X1c/yy620tLL6+PSQjozNgInm492ssLLpzsLv3MHt1dPHbnzNTkTy69by4swAjv1WrvyBjZlEh8yKjY369/Jiksnw2L339fHCxMPNfIn08u3v3cLj4+LNz8337+Pw8O3oxsfh4N3NfonpyspSUlL3593z5dHuv5nrtotJSUiorK/wyqry4863trPq6eXt0tG8ra7z5tPOzcne08Tt7OjvvZbr6+vDzNb9z4jCwsLutYn37+nm5eLGyMfT09F+f3/j5OLY2NawsK708/DGann48OShoZ+HhoOdV1HR0Mzy7+ny4cvz59Tx4cr27d9cUlD17N738uhpaWimutvx2sHNfYni39ruvosWCgnExsZ2PTglGBcGAgJhYF/z7ePz0bQ5GRZ1dHLy5M/V1dL58uleKSX27uDb29nw3cOVODHw497Me4fS09L06NbMycS7urh6enz04tfQ2eLr6+jKdYLxfGeRsdWXl5Q0NDLGx8X6+vj69/HoVU7r6OOkoqDut4zz8ezCv7vn5eDMeYX29fKWmpvy07nm5uXy8/OmpqXwxqPs0tD07Nu9vr7Gw76Kion46dqQk5PW19Xx4Mjw38arq6mSlo1DQ0P49O7OgYzv3cSpwZSfnpv59u/HcoHHxKvy8vD13cifmJT69u7hs7frz87psp6mpaHSoqLRj5nvwp3f3tr49Ozj1tC3ubewtLWDgn/z5dFIfsDKy8qCgX769u/a29n16tr58+v19fLx3MP19fPO4ffKy8v59vD29/f16dj48OT59OuDgoD09PKlqq2iy/78/Pv8YFT8/Prus4X59u/69/DGaXj7+PHJ9VHEAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAgAElEQVR42u29C1hTV97/2zPv2/+8523PdOzp2/7VIqWjohZbFXlkUKed51gdvBuljyNVqCJ0qlAB+2it4lgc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"
 }
];
window.TRIP_DATA = {
 "source": "E:\\deepseek harness\\workspace\\travel\\厦门-20261225\\行程.json",
 "generatedAt": "2026-12-19 16:02",
 "name": "厦门 3 天 2 晚 · 2 人 · 人均 1500 元目标",
 "assumptions": [
  "出发地假设为南京（用户此前查询南京博物院，未确认常住地）",
  "日期假设为 2026-12-25（周五）至 2026-12-27（周日）",
  "2 人合住一间双床房，预算按人均计",
  "1500 元优先理解为含往返大交通；若含大交通则大交通需 ≤685 元/人，否则只能按不含大交通理解"
 ],
 "days": [
  {
   "date": "2026-12-25",
   "weekday": 5,
   "minutes": 825,
   "sunset": "17:26",
   "stops": [
    {
     "name": "酒店入住（中山路 / 镇海路一带）",
     "arrive_at": "15:36",
     "duration_min": 34,
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "geo": "118.082837,24.450496",
     "geo_source": "amap_geocode·镇海路地铁站（区域近似）",
     "geo_kind": "area",
     "geo_crs": "gcj02",
     "toNext": {
      "mode": "打车",
      "minutes": 12,
      "km": 1.9
     }
    },
    {
     "name": "八市（第八市场）",
     "arrive_at": "16:25",
     "duration_min": 60,
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "ticket": {
      "required": false
     },
     "geo": "118.075017,24.457902",
     "geo_source": "amap_geocode",
     "geo_kind": "poi",
     "geo_crs": "gcj02",
     "poi": {
      "hours": "10:30-22:30",
      "phone": "13395021772"
     },
     "toNext": {
      "mode": "步行",
      "minutes": 13,
      "km": 1.0
     }
    },
    {
     "name": "中山路步行街 + 晚餐",
     "arrive_at": "17:35",
     "duration_min": 175,
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "ticket": {
      "required": false
     },
     "geo": "118.081903,24.454104",
     "geo_source": "amap_geocode",
     "geo_kind": "poi",
     "geo_crs": "gcj02",
     "poi": {
      "hours": "24小时营业"
     }
    }
   ],
   "legs": [
    {
     "from": "南京南",
     "to": "厦门北",
     "mode": "G3331 高铁",
     "minutes": 340,
     "note": "08:56-14:36，二等座 546.5 元（12306 2026-12-17 查）"
    },
    {
     "from": "厦门北",
     "to": "酒店",
     "mode": "地铁 1 号线 + 步行",
     "minutes": 60,
     "note": "镇海路站，约 7 元（L6 推断，以站内为准）"
    },
    {
     "from": "酒店",
     "to": "八市",
     "mode": "打车",
     "minutes": 15
    },
    {
     "from": "八市",
     "to": "中山路",
     "mode": "步行",
     "minutes": 10
    },
    {
     "from": "中山路",
     "to": "酒店",
     "mode": "步行",
     "minutes": 15
    }
   ]
  },
  {
   "date": "2026-12-26",
   "weekday": 6,
   "minutes": 715,
   "sunset": "17:26",
   "stops": [
    {
     "name": "东渡客运码头候船",
     "arrive_at": "08:15",
     "duration_min": 35,
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "ticket": {
      "required": false
     },
     "geo": "118.075088,24.482244",
     "geo_source": "amap_geocode",
     "geo_kind": "poi",
     "geo_crs": "gcj02",
     "poi": {
      "hours": "07:10-18:30"
     }
    },
    {
     "name": "鼓浪屿 · 最美转角",
     "arrive_at": "09:00",
     "duration_min": 15,
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "ticket": {
      "required": false
     },
     "geo": "118.068211,24.449353",
     "geo_source": "amap_poi",
     "geo_kind": "poi",
     "geo_crs": "gcj02",
     "poi": {
      "hours": "24小时营业"
     },
     "toNext": {
      "mode": "步行",
      "minutes": 19,
      "km": 1.4
     }
    },
    {
     "name": "鼓浪屿 · 日光岩",
     "arrive_at": "09:30",
     "duration_min": 90,
     "last_entry": "17:00",
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "ticket": {
      "required": true,
      "price": 50
     },
     "geo": "118.067310,24.442228",
     "geo_source": "amap_geocode",
     "geo_kind": "poi",
     "geo_crs": "gcj02",
     "toNext": {
      "mode": "步行",
      "minutes": 10,
      "km": 0.7
     }
    },
    {
     "name": "鼓浪屿 · 菽庄花园",
     "arrive_at": "11:10",
     "duration_min": 60,
     "last_entry": "17:00",
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "ticket": {
      "required": true,
      "price": 30
     },
     "geo": "118.069520,24.439035",
     "geo_source": "amap_geocode",
     "geo_kind": "poi",
     "geo_crs": "gcj02",
     "toNext": {
      "mode": "步行",
      "minutes": 13,
      "km": 1.0
     }
    },
    {
     "name": "龙头路午餐",
     "arrive_at": "12:25",
     "duration_min": 75,
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "ticket": {
      "required": false
     },
     "geo": "118.071297,24.444976",
     "geo_source": "amap_geocode",
     "geo_kind": "poi",
     "geo_crs": "gcj02",
     "toNext": {
      "mode": "步行",
      "minutes": 12,
      "km": 0.9
     }
    },
    {
     "name": "港仔后沙滩",
     "arrive_at": "13:50",
     "duration_min": 45,
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "ticket": {
      "required": false
     },
     "geo": "118.066849,24.439277",
     "geo_source": "amap_poi·港仔后海滨沙滩",
     "geo_kind": "poi",
     "geo_crs": "gcj02",
     "poi": {
      "hours": "24小时营业"
     },
     "toNext": {
      "mode": "步行",
      "minutes": 19,
      "km": 1.4
     }
    },
    {
     "name": "三丘田码头候船",
     "arrive_at": "14:50",
     "duration_min": 30,
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "ticket": {
      "required": false
     },
     "geo": "118.069014,24.449775",
     "geo_source": "amap_geocode",
     "geo_kind": "poi",
     "geo_crs": "gcj02",
     "poi": {
      "hours": "24小时营业"
     },
     "toNext": {
      "mode": "轮渡+步行",
      "minutes": 58,
      "km": 4.4
     }
    },
    {
     "name": "中山路晚餐",
     "arrive_at": "18:15",
     "duration_min": 90,
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "ticket": {
      "required": false
     },
     "geo": "118.081903,24.454104",
     "geo_source": "amap_geocode",
     "geo_kind": "poi",
     "geo_crs": "gcj02",
     "poi": {
      "hours": "24小时营业"
     }
    }
   ],
   "legs": [
    {
     "from": "酒店",
     "to": "东渡客运码头",
     "mode": "打车",
     "minutes": 25
    },
    {
     "from": "东渡客运码头",
     "to": "三丘田码头",
     "mode": "普通轮渡",
     "minutes": 10,
     "note": "普通往返 35 元/人；返程 20 天内免费一次"
    },
    {
     "from": "三丘田码头",
     "to": "岛内各点",
     "mode": "步行串游（各点间合计）",
     "minutes": 90
    },
    {
     "from": "三丘田码头",
     "to": "东渡客运码头",
     "mode": "轮渡返程",
     "minutes": 10
    },
    {
     "from": "东渡客运码头",
     "to": "酒店",
     "mode": "打车（含晚间中山路步行）",
     "minutes": 40
    }
   ]
  },
  {
   "date": "2026-12-27",
   "weekday": 7,
   "minutes": 936,
   "sunset": "17:27",
   "stops": [
    {
     "name": "厦门园林植物园",
     "arrive_at": "07:15",
     "duration_min": 150,
     "last_entry": "17:30",
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "ticket": {
      "required": true,
      "price": 30
     },
     "geo": "118.109277,24.447728",
     "geo_source": "amap_geocode",
     "geo_kind": "poi",
     "geo_crs": "gcj02",
     "poi": {
      "hours": "06:30-18:00",
      "phone": "0592-2985935"
     },
     "toNext": {
      "mode": "步行",
      "minutes": 38,
      "km": 2.9
     }
    },
    {
     "name": "南普陀寺",
     "arrive_at": "10:00",
     "duration_min": 60,
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "ticket": {
      "required": false
     },
     "geo": "118.095336,24.440836",
     "geo_source": "amap_geocode·西南门",
     "geo_kind": "poi",
     "geo_crs": "gcj02",
     "poi": {
      "hours": "08:00-16:00（旺季至 18:00）",
      "phone": "0592-2087282"
     }
    },
    {
     "name": "午餐 + 回酒店取行李",
     "arrive_at": "11:20",
     "duration_min": 100,
     "open_days": [
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "ticket": {
      "required": false
     }
    }
   ],
   "legs": [
    {
     "from": "酒店",
     "to": "厦门园林植物园",
     "mode": "打车",
     "minutes": 15
    },
    {
     "from": "厦门园林植物园",
     "to": "南普陀寺",
     "mode": "步行",
     "minutes": 15
    },
    {
     "from": "南普陀寺",
     "to": "酒店",
     "mode": "打车",
     "minutes": 20
    },
    {
     "from": "酒店",
     "to": "厦门北站",
     "mode": "地铁 1 号线 + 步行",
     "minutes": 70
    },
    {
     "from": "厦门北",
     "to": "南京南",
     "mode": "G1656 高铁",
     "minutes": 413,
     "note": "15:43-22:36，二等座 634 元（12306 2026-12-17 查）"
    }
   ]
  }
 ],
 "timezone": "Asia/Shanghai",
 "dataCheckedAt": "2026-12-18",
 "geoNote": "坐标均为 GCJ02（高德），来源 amap_geocode / amap_poi，查于 2026-12-18；已固化，不重复查。区域近似的 geo_kind=area，不能用于步行时间。",
 "budget": {
  "currency": "CNY",
  "scale": 2,
  "note": "金额为整数分（100 = ¥1.00）；分项按每人 / 2 人合计分别存，不混算",
  "basis": "per_person",
  "party_size": 2,
  "target_per_person": 150000,
  "target_total": 300000,
  "items": [
   {
    "cat": "往返大交通",
    "per_person": 68500,
    "total": 137000,
    "note": "目标临界值 ¥685/人；实际高铁 546.5 + 634 = ¥1,180.5/人（12306 12/17 查）"
   },
   {
    "cat": "住宿 2 晚",
    "per_person": 28000,
    "total": 56000,
    "note": "双床房 280/晚目标；区间约 ¥250–400/人；酒店实时价未逐店核实（L5）"
   },
   {
    "cat": "门票",
    "per_person": 15500,
    "total": 31000,
    "note": "船票 35 + 鼓浪屿联票 90 + 植物园 30；只买单票可降到 145"
   },
   {
    "cat": "餐饮 3 天",
    "per_person": 22000,
    "total": 44000,
    "note": "约 73 元/人/天；区间约 200–280"
   },
   {
    "cat": "市内交通",
    "per_person": 6000,
    "total": 12000,
    "note": "地铁 + 公交 + 少量打车；区间约 50–90"
   },
   {
    "cat": "应急",
    "per_person": 10000,
    "total": 20000,
    "note": "不花完不算"
   }
  ],
  "actual_note": "按 12/17 实际高铁：往返 ¥1,180.5/人 + 当地 ¥815 = ¥1,995.5/人（2 人 ¥3,991），超 1,500 约 ¥495.5/人；往返 ≤ ¥685/人 才压进 1,500；若抢到往返 ¥850 特价机票，合计约 ¥1,665/人（仍超 ¥165）。住宿若要两间房，每人再加约 ¥280。手信不进预算，另留 ¥100–200/人。",
  "checkedAt": "2026-12-17"
 },
 "mapImage": "data:image/png;base64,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"
};

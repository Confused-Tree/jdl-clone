/* 京东物流官网复刻 —— 页面文案 / 服务与行业数据（课程作业，非官方） */
window.SITE_DATA = {
  nav: [
  {
    "name": "首页",
    "href": "index.html",
    "active": true
  },
  {
    "name": "服务与产品",
    "href": "services/",
    "menu": "services"
  },
  {
    "name": "解决方案",
    "href": "solutions/",
    "menu": "industries"
  },
  {
    "name": "服务支持",
    "href": "support/"
  },
  {
    "name": "可持续发展",
    "href": "esg/"
  },
  {
    "name": "APP下载",
    "href": "app/"
  },
  {
    "name": "关于京东物流",
    "href": "about/"
  }
],
  services: [
  {
    "key": "express",
    "slug": "express",
    "path": "express/",
    "name": "快递快运服务",
    "desc": "向企业及个人客户提供安全可靠、时效领先、专业贴心的快递及快运服务，以及在此基础上的多种增值服务",
    "img": "assets/img/svc-express.webp",
    "columns": [
      {
        "title": "快递",
        "links": [
          {
            "title": "京东特快",
            "link": "/express/jdFastest"
          },
          {
            "title": "京东标快",
            "link": "/express/jdStandard"
          },
          {
            "title": "增值服务",
            "link": "/express/addValueService"
          },
          {
            "title": "查看更多",
            "link": "/express"
          }
        ]
      },
      {
        "title": "快运",
        "links": [
          {
            "title": "重货标快",
            "link": "/freight/fastCargo"
          },
          {
            "title": "整车直达",
            "link": "/freight/completeVehicle"
          },
          {
            "title": "增值服务",
            "link": "/freight/addValueService"
          }
        ]
      }
    ],
    "single": false
  },
  {
    "key": "supplyChain",
    "slug": "supplyChain",
    "path": "supplyChain/",
    "name": "仓配一体服务",
    "desc": "以京仓/云仓+京配/云配服务不同需求的客户，为电商仓平台商家提供高品质以及性价比仓配一体物流服务",
    "img": "assets/img/svc-supplyChain.webp",
    "columns": [
      {
        "title": "",
        "links": [
          {
            "title": "商务仓",
            "link": "/supplyChain/businessWarehouse"
          },
          {
            "title": "电商仓",
            "link": "/supplyChain/eWarehouse"
          },
          {
            "title": "更多",
            "link": "/supplyChain"
          }
        ]
      }
    ],
    "single": true
  },
  {
    "key": "bulky",
    "slug": "bulky",
    "path": "bulky/",
    "name": "大件服务",
    "desc": "面向家电、家居、电动车、健身器材行业，为客户提供全渠道正、逆向全链路一体化的仓&配供应链服务。",
    "img": "assets/img/svc-bulky.webp",
    "columns": [
      {
        "title": "",
        "links": [
          {
            "title": "大件商务仓",
            "link": "/bulky/business"
          },
          {
            "title": "大件备件仓",
            "link": "/bulky/spare"
          },
          {
            "title": "更多",
            "link": "/bulky"
          }
        ]
      }
    ],
    "single": true
  },
  {
    "key": "warehouse",
    "slug": "reachWarehouse",
    "path": "reachWarehouse/",
    "name": "送仓服务",
    "desc": "为企业客户提供从货源地到收货仓之间的收货、暂存、分仓调度、运输、送仓、退仓的一体化供应链物流服务。",
    "img": "assets/img/svc-warehouse.webp",
    "columns": [
      {
        "title": "",
        "links": [
          {
            "title": "特快到仓",
            "link": "/reachWarehouse/fast"
          },
          {
            "title": "极速到仓",
            "link": "/reachWarehouse/top"
          },
          {
            "title": "更多",
            "link": "/reachWarehouse"
          }
        ]
      }
    ],
    "single": true
  },
  {
    "key": "coldChain",
    "slug": "coldChain",
    "path": "coldChain/",
    "name": "冷链服务",
    "desc": "专注于生鲜食品，通过构建社会化冷链协同网络，打造全流程、全场景的F2B2C一体化供应链服务平台，实现对商家与消费终端的安心交付",
    "img": "assets/img/svc-coldChain.webp",
    "columns": [
      {
        "title": "",
        "links": [
          {
            "title": "生鲜商务仓",
            "link": "/coldChain/bizWarehouse"
          },
          {
            "title": "冷链卡班",
            "link": "/coldChain/truckService"
          },
          {
            "title": "更多",
            "link": "/coldChain"
          }
        ]
      }
    ],
    "single": true
  },
  {
    "key": "medicine",
    "slug": "medicine",
    "path": "medicine/",
    "name": "医药服务",
    "desc": "面向受国家药监监管的医药行业，以覆盖全国的仓&配资源，全程追溯控温的数字化能力，为客户提供合规专业、安全高效的多温层履约服务",
    "img": "assets/img/svc-medicine.webp",
    "columns": [
      {
        "title": "",
        "links": [
          {
            "title": "医药商务仓",
            "link": "/medicine/business"
          },
          {
            "title": "医冷快递",
            "link": "/medicine/coldExpress"
          },
          {
            "title": "更多",
            "link": "/medicine"
          }
        ]
      }
    ],
    "single": true
  },
  {
    "key": "serviceplus",
    "slug": "servicePlus",
    "path": "servicePlus/",
    "name": "京东服务",
    "desc": "京东物流旗下行业领先的一站式服务平台",
    "img": "assets/img/svc-serviceplus.webp",
    "columns": [
      {
        "title": "",
        "links": [
          {
            "title": "安装",
            "link": "/servicePlus/install"
          },
          {
            "title": "维修",
            "link": "/servicePlus/repair"
          },
          {
            "title": "机器人服务",
            "link": "/servicePlus/robot"
          }
        ]
      }
    ],
    "single": true
  },
  {
    "key": "capacity",
    "slug": "capacity",
    "path": "capacity/",
    "name": "运力服务",
    "desc": "整合公路、铁路、航空、基础设施设备等资源，提供全方位、多层次的物流运输服务",
    "img": "assets/img/svc-capacity.webp",
    "columns": [
      {
        "title": "",
        "links": [
          {
            "title": "专线包仓",
            "link": "/capacity/dedicatedLine"
          },
          {
            "title": "全货机包机",
            "link": "/capacity/fullCargo"
          },
          {
            "title": "更多",
            "link": "/capacity"
          }
        ]
      }
    ],
    "single": true
  },
  {
    "key": "inter",
    "slug": "crossBorder",
    "path": "crossBorder/",
    "name": "国际物流",
    "desc": "助力中国制造和中国品牌一站出海，并为全球客户提供优质、高效全面的一体化供应链解决方案",
    "img": "assets/img/svc-inter.webp",
    "columns": [
      {
        "title": "",
        "links": [
          {
            "title": "跨境端到端",
            "link": "/crossBorder/crossBorderEnd"
          },
          {
            "title": "国际运输",
            "link": "/crossBorder/internationalTrans"
          },
          {
            "title": "更多",
            "link": "/crossBorder"
          }
        ]
      }
    ],
    "single": true
  },
  {
    "key": "technology",
    "slug": "technology",
    "path": "technology/",
    "name": "物流科技",
    "desc": "致力于创新技术服务与多元场景的有机结合，通过自动化、数字化、智能化的物流科技产品和解决方案，推动高效协同的生态赋能和多元价值的共赢共创",
    "img": "assets/img/svc-technology.webp",
    "columns": [
      {
        "title": "",
        "links": [
          {
            "title": "智能仓储",
            "link": "/technology/intelligentWarehouse"
          },
          {
            "title": "智能物流园区",
            "link": "/technology/intelligentPark"
          },
          {
            "title": "更多",
            "link": "/technology"
          }
        ]
      }
    ],
    "single": true
  }
],
  industries: [
  {
    "key": "consumer",
    "slug": "consumerGoods",
    "path": "consumerGoods/",
    "name": "快消",
    "desc": "为消费品行业客户提供数字化、可视化、智能化的一体解决方案，向客户提供全渠道 E2E 服务，实现供应链升级",
    "overview": "结合行业发展趋势和龙头企业最佳实践，为快消行业（食品、酒水、美妆、母婴、日用家清等）的商家提供标准化产品+定制化服务内容的供应链一体化服务方案，内容从供应链现状诊断，到供应链结构设计和基础物流运营，帮助商家在供应链变革和渠道变革过程中降本增效，进而达到提升消费体验的目标。",
    "features": [
      "多渠道多场景的供应链服务能力",
      "广泛的物流网络覆盖能力"
    ],
    "bg": "assets/img/industry-consumer.webp",
    "icon": "assets/img/ind-icon-consumer.png"
  },
  {
    "key": "dress",
    "slug": "dress",
    "path": "dress/",
    "name": "服装",
    "desc": "京东物流秉承客户为先，利用物流覆盖全国的仓运配网络，为客户提供优质的基础物流服务",
    "overview": "深耕服饰行业的供应链挑战和问题，制定行业化的解决方案。按行业化典型场景将京东物流设施、系统、生态、模式进行预集成、预组合，为客户输出更专业更高效的解决方案，基于标准化的场景能力解决客户的供应链问题，降低投入时间和成本，最大化保障服务高效落地。",
    "features": [
      "电商平台物流评分提升",
      "正逆一体"
    ],
    "bg": "assets/img/industry-dress.webp",
    "icon": "assets/img/ind-icon-dress.png"
  },
  {
    "key": "homeAppliances",
    "slug": "homeAppliances",
    "path": "homeAppliances/",
    "name": "家电",
    "desc": "为通过供应链自动化、数智化，提升生产效率，优化供应链布局，最终实现产销协同的一体化供应链物流目标",
    "overview": "结合仓产品服务升级及价格优化、全链路数字化监控，多批次柔性生产能力，全渠道一盘货管理、便捷性金融服务等，打造小家电一体化解决方案。",
    "features": [
      "多样化配送体系及多场景融合",
      "提供行业化标准解决方案"
    ],
    "bg": "assets/img/industry-homeAppliances.webp",
    "icon": "assets/img/ind-icon-homeAppliances.png"
  },
  {
    "key": "digital",
    "slug": "digital",
    "path": "digital/",
    "name": "3C",
    "desc": "京东物流结合自身多种产品能力，为企业提供多渠道一盘货的一站式物流解决方案",
    "overview": "运用京东物流智能供应链能力，为商家提供从工厂、总仓、分仓、门店到终端消费者的端到端全链条、B2B&B2C仓运配逆一体化服务，包括线上线下一盘货库存共享服务, 通过唯一码/串码的精细化系统管理实现库存管控，帮助商家提高供应链效率，降低资金占用与运营成本。",
    "features": [
      "正逆一体服务无忧",
      "全渠道一盘货库存共享"
    ],
    "bg": "assets/img/industry-digital.webp",
    "icon": "assets/img/ind-icon-digital.png"
  },
  {
    "key": "car",
    "slug": "carService",
    "path": "carService/",
    "name": "汽车",
    "desc": "助力汽车行业客户供应链自动化、数字化转型，共同打造柔性、高效敏捷的精益物流",
    "overview": "以客户为中心，充分发挥京东物流大数据、智能预测等数字化服务能力，为汽车行业客户提供自动化、数字化智能化的物流解决方案，助力汽车行业客户供应链自动化、数字化转型，共同打造柔性、高效敏捷的精益物流。",
    "features": [
      "降低取货物流成本",
      "自动化提升效率"
    ],
    "bg": "assets/img/industry-car.webp",
    "icon": "assets/img/ind-icon-car.png"
  },
  {
    "key": "fresh",
    "slug": "freshSolution",
    "path": "freshSolution/",
    "name": "生鲜",
    "desc": "助力生鲜行业客户供应链自动化、数字化转型，共同打造柔性、高效敏捷的精益物流",
    "overview": "京东物流致力于为客户提供从原产地、生产加工源头到末端消费者的全环节一站式供应链服务。通过物流覆盖全国的冷链仓运配网络，为客户提供优质的基础物流保障。",
    "features": [
      "冷链全覆盖",
      "协同数智化能力"
    ],
    "bg": "assets/img/industry-fresh.webp",
    "icon": "assets/img/ind-icon-fresh.png"
  }
],
  news: [
  {
    "slug": "8364",
    "path": "news/8364/",
    "title": "一图看懂！京东物流前三季度经营利润同比增长39.2%，显著提升，整体经营高质量健康发展",
    "date": "2026-11-17",
    "short": "2026.11.17",
    "cover": "assets/img/news-1.webp",
    "blocks": [
      {
        "t": "img",
        "src": "news/8364-1.webp"
      },
      {
        "t": "img",
        "src": "news/8364-2.webp"
      }
    ]
  },
  {
    "slug": "7577",
    "path": "news/7577/",
    "title": "一图读懂京东物流2025年ESG报告",
    "date": "2026-04-25",
    "short": "2026.04.25",
    "cover": "assets/img/news-2.webp",
    "blocks": [
      {
        "t": "text",
        "html": "4月24日，京东物流正式发布《2025年环境、社会及治理（ESG）报告》。过去一年，京东物流落地 &ldquo;智链协同 共享未来&rdquo; FAST可持续发展战略，将绿色低碳、社会责任与合规治理融入企业核心发展，以技术赋能供应链协同，多维度践行可持续理念，获得多项权威认证。"
      },
      {
        "t": "img",
        "src": "news/7577-1.webp"
      },
      {
        "t": "img",
        "src": "news/7577-2.webp"
      },
      {
        "t": "img",
        "src": "news/7577-3.webp"
      },
      {
        "t": "img",
        "src": "news/7577-4.webp"
      },
      {
        "t": "text",
        "html": "&nbsp;"
      }
    ]
  },
  {
    "slug": "7569",
    "path": "news/7569/",
    "title": "全球最高标准京东物流斩获国际软件研发诺贝尔奖",
    "date": "2026-04-23",
    "short": "2026.04.23",
    "cover": "assets/img/news-3.webp",
    "blocks": [
      {
        "t": "text",
        "html": "近日，京东物流正式通过 CMMI-5 级（能力成熟度模型集成）认证。作为全球软件工程领域最高等级的权威标准，该认证标志着京东物流软件研发体系跻身全球顶尖行列，也为其深耕多年的一体化供应链树立起智慧物流软硬协同的全球标杆。"
      },
      {
        "t": "text",
        "html": "CMMI-5 认证素有软件研发领域\"诺贝尔奖\"之称，核心考核企业基于数据的持续优化能力与可预测的高质量交付能力。这意味着京东物流的软件系统不再是零散的功能模块，而是能稳定、持续地输出标准化、可复制的高质量服务，将技术创新转化为了确定性的业务能力。此次评估中，国际专家团队对京东物流的过程规范性、风险管控水平及创新成果转化效率给予高度认可。"
      },
      {
        "t": "img",
        "src": "news/7569-1.webp"
      },
      {
        "t": "text",
        "html": "与传统物流企业\"先建仓、后上系统\"的发展路径不同，京东物流自成立之初便确立了数据驱动的核心基因，构建起物理世界与数字世界实时映射、双向赋能的一体化供应链体系。这套体系就像一个超级数字大脑，能对物流全链路进行精准感知、智能决策和实时调度。"
      },
      {
        "t": "text",
        "html": "在实际运营中，这个数字大脑能同时处理海量复杂任务。截至目前，京东物流已自研并打造一套完整的软件产品矩阵：移动机器人调度管理系统（RCS）、物流管理系统（LMS）、仓储管理系统（WMS）、设备控制与监控系统（WCS）。在实际应用中，它不仅可以整合电商、线下门店、海外仓等所有渠道的订单，实现\"全渠道一盘货\"智能调度；能指挥数百台机器人在仓库里有序穿梭，互不干扰地完成货物搬运；还能通过 AI 算法自动规划最优拣货路径，让医药等对精度要求极高的仓库，每小时能精准处理数万种不同商品的出入库。"
      },
      {
        "t": "text",
        "html": "除了核心的物流调度能力，京东物流还将软件能力延伸到了行业前沿领域。其自主研发的京碳惠 SCEMP 碳管理平台，以 MRV-T 数字化减碳技术为核心，自研 140 种道路运输载具碳排放因子库，采用 LightGBM 模型及 200 余类优化建模方法，实现 99.5% 碳足迹核算准确率，率先打破国际垄断，获国家八部委认证，填补全球物流领域碳足迹精细化管理空白;\"视能方\" 智能视觉分析系统则能自动识别仓库、园区内的安全隐患和不规范操作，实现全场景的智能化安全监管。"
      },
      {
        "t": "img",
        "src": "news/7569-2.webp"
      },
      {
        "t": "text",
        "html": "软件是智慧物流的\"大脑\",硬件则是执行指令的\"四肢\"。京东物流围绕自研与场景驱动的技术路线，打造了覆盖全链路的智能硬件产品体系，与软件大脑形成了完美协同。"
      },
      {
        "t": "text",
        "html": "包括\"狼族\"机器人天团在内，京东物流的智能硬件都能与数字大脑无缝对接。这些硬件就像大脑的\"手脚\",精准执行每一条指令，同时将现场数据实时回传给大脑，形成\"决策 - 执行 - 反馈 - 优化\"的闭环。"
      },
      {
        "t": "img",
        "src": "news/7569-3.webp"
      },
      {
        "t": "text",
        "html": "依托这套成熟的软硬协同体系，京东物流能为快消、3C、汽车、服饰等几乎所有行业，提供从仓库设计、系统搭建到日常运营的全链条定制化供应链解决方案。无论是快消品的高频拆零配送，还是汽车零部件的重型搬运，亦或是海外仓的本地化运营，\"狼族\"机器人硬件都能快速适配并支撑高效交付。同时，一线员工依托\"爱咚\"智能终端产品精准识别、北斗定位与工业级防护进行高效作业，并已延伸至制造、能源、轨交等多个领域。"
      },
      {
        "t": "text",
        "html": "当前全球供应链正处于深刻重构期，端到端、可进化的运营能力已成为企业核心竞争力。京东物流表示，未来将持续以全球领先标准夯实软硬协同技术底座，助力全球供应链向更具韧性、更智能、更确定的方向发展。"
      }
    ]
  },
  {
    "slug": "6402",
    "path": "news/6402/",
    "title": "服务获权威认可！京东物流旗下JD Express Investment获香港海关AEO认证",
    "date": "2025-08-14",
    "short": "2025.08.14",
    "cover": "assets/img/news-4.webp",
    "blocks": [
      {
        "t": "text",
        "html": "8月13日，香港海关正式宣布，京东物流旗下JD Express Investment I (Hongkong) Limited（简称为：JD Express Investment）成功获得香港认可经济营运商计划（HKAEO Programme）的AEO认证。JD Express Investment服务覆盖京东物流在香港的仓储管理、物流供应链解决方案等，这一认证不仅是对该企业在供应链物流安全、合规运营以及服务质量上的高度认可，也标志着其在大湾区的物流服务能力将迎来进一步提升。"
      },
      {
        "t": "img",
        "src": "news/6402-1.webp"
      },
      {
        "t": "text",
        "html": "△ 香港海关AEO快讯"
      },
      {
        "t": "text",
        "html": "AEO（全称Authorized Economic Operator，中文译名为&ldquo;经认证的经营者&rdquo;，香港称作&ldquo;认可经济营运商&rdquo;） 是世界海关组织《全球贸易安全与便利标准框架》中的核心制度，旨在通过海关与海关、海关与商界以及海关与其他政府部门的合作，促进全球供应链安全与贸易便利化，实现关企互利共赢、贸易畅通。获得该认证的企业，在进出口清关等环节将享受诸多便利，如优先清关、较低查验率等。此次京东物流旗下JD Express Investment获香港海关AEO认证，将进一步提升其在香港地区进出口物流服务的效率与可靠性。"
      },
      {
        "t": "text",
        "html": "事实上，京东物流对香港市场的布局由来已久。自2023年港澳服务升级以来，京东物流依托京东集团的供应链基础，逐步构建跨境一体化供应链物流网络。目前，京东物流已经在香港运营2大物流仓库，可为客户实现了BC同仓，还通过常温仓、恒温仓等储存区隔，满足不同客户、产品的仓储需求。京东物流还持续拓展OTC（非处方药）仓服务，为更多医药客户提供定制化的供应链物流服务。"
      },
      {
        "t": "img",
        "src": "news/6402-2.webp"
      },
      {
        "t": "text",
        "html": "△ 京东物流供应链香港产业基地"
      },
      {
        "t": "text",
        "html": "基于在粤港澳大湾区完善的物流基础设施，如今，京东物流已经在当地建立了完善的保税、报关、运输、仓储、配送等高标准供应链全链路服务。目前，京东物流已与多个电商平台及国内外品牌商家建立合作。今年第二季度，京东物流已与某国际知名消费品品牌达成进一步深度合作，创新拓展了深港一体化服务模式，通过&ldquo;深圳保税仓-报关-运输-香港中转仓-香港落地配&rdquo;的方式，帮助该品牌减轻运营压力、提升履约时效。"
      },
      {
        "t": "text",
        "html": "香港市场是京东集团持续布局发展的重要市场，去年9月，京东宣布加码香港市场布局，初期投入人民币15亿元用于商品价格补贴、物流补贴及服务优化等，并面向全港消费者、本土商家推出多项优质服务和招商政策。此次获香港海关AEO认证，将有助于京东集团为香港用户及本地商家提供更好的服务。"
      },
      {
        "t": "text",
        "html": "一直以来，京东凭借自身在供应链领域的深厚积累，通过产地直采、源头直发、高效物流等能力，持续为香港市场带来更丰富、更优质、更实惠的商品选择和物流服务。京东物流亚太区相关负责人表示：&ldquo;获得香港海关AEO认证，是京东物流在香港发展的重要里程碑。我们将以此为契机，进一步提升服务质量，优化物流网络，为香港及大湾区的客户、消费者提供更高效、更可靠的物流服务。同时，我们也将积极推动粤港澳大湾区物流一体化发展，助力区域经济繁荣。&rdquo;"
      },
      {
        "t": "img",
        "src": "news/6402-3.webp"
      }
    ]
  }
],
  stats: [
  {
    "value": 6,
    "unit": "大网络",
    "desc": "仓储网络、综合运输网络、最后一公里配送网络、大件网络、冷链物流网络和跨境物流网络",
    "comma": false
  },
  {
    "value": 3600,
    "unit": "个",
    "desc": "京东物流已拥有超3600个仓库",
    "comma": true
  },
  {
    "value": 3400,
    "unit": "万平方米",
    "desc": "仓库总管理面积超3400万平方米",
    "comma": true
  },
  {
    "value": 25,
    "unit": "个",
    "desc": "京东物流海外仓已覆盖全球25个国家和地区",
    "comma": false
  }
],
  company: {
  "name": "京东物流",
  "full": "京东物流集团",
  "since": "2007",
  "ipo": "2021年5月于香港联交所主板上市",
  "stock": "2618.HK",
  "phone": "950616",
  "hours": "7×24 小时",
  "slogan": "省心高效 · 技术驱动"
}
};

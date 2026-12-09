/* 京东物流官网首页复刻 —— 页面文案 / 服务与行业数据（课程作业，非官方） */
window.SITE_DATA = {
  nav: [
  {
    "name": "首页",
    "href": "#",
    "active": true
  },
  {
    "name": "服务与产品",
    "href": "https://www.jdl.com/",
    "menu": "services"
  },
  {
    "name": "解决方案",
    "href": "https://www.jdl.com/homeAppliances",
    "menu": "industries"
  },
  {
    "name": "服务支持",
    "href": "https://www.jdl.com/serviceDetails"
  },
  {
    "name": "可持续发展",
    "href": "https://www.jdl.com/esg"
  },
  {
    "name": "APP下载",
    "href": "#app"
  },
  {
    "name": "关于京东物流",
    "href": "https://www.jdl.com/profile"
  }
],
  services: [
  {
    "key": "express",
    "name": "快递快运服务",
    "desc": "向企业及个人客户提供安全可靠、时效领先、专业贴心的快递及快运服务，以及在此基础上的多种增值服务",
    "link": "/express",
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
    "name": "仓配一体服务",
    "desc": "以京仓/云仓+京配/云配服务不同需求的客户，为电商仓平台商家提供高品质以及性价比仓配一体物流服务",
    "link": "/supplyChain",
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
    "name": "大件服务",
    "desc": "面向家电、家居、电动车、健身器材行业，为客户提供全渠道正、逆向全链路一体化的仓&配供应链服务。",
    "link": "/bulky",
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
    "name": "送仓服务",
    "desc": "为企业客户提供从货源地到收货仓之间的收货、暂存、分仓调度、运输、送仓、退仓的一体化供应链物流服务。",
    "link": "/reachWarehouse",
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
    "name": "冷链服务",
    "desc": "专注于生鲜食品，通过构建社会化冷链协同网络，打造全流程、全场景的F2B2C一体化供应链服务平台，实现对商家与消费终端的安心交付",
    "link": "/coldChain",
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
    "name": "医药服务",
    "desc": "面向受国家药监监管的医药行业，以覆盖全国的仓&配资源，全程追溯控温的数字化能力，为客户提供合规专业、安全高效的多温层履约服务",
    "link": "/medicine",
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
    "name": "京东服务",
    "desc": "京东物流旗下行业领先的一站式服务平台",
    "link": "/servicePlus",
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
    "name": "运力服务",
    "desc": "整合公路、铁路、航空、基础设施设备等资源，提供全方位、多层次的物流运输服务",
    "link": "/capacity",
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
    "name": "国际物流",
    "desc": "助力中国制造和中国品牌一站出海，并为全球客户提供优质、高效全面的一体化供应链解决方案",
    "link": "/crossBorder",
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
    "name": "物流科技",
    "desc": "致力于创新技术服务与多元场景的有机结合，通过自动化、数字化、智能化的物流科技产品和解决方案，推动高效协同的生态赋能和多元价值的共赢共创",
    "link": "/technology",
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
    "name": "快消",
    "desc": "为消费品行业客户提供数字化、可视化、智能化的一体解决方案，向客户提供全渠道 E2E 服务，实现供应链升级",
    "features": [
      "多渠道多场景的供应链服务能力",
      "广泛的物流网络覆盖能力"
    ],
    "link": "/consumerGoods",
    "bg": "assets/img/industry-consumer.webp",
    "icon": "assets/img/ind-icon-consumer.png"
  },
  {
    "key": "dress",
    "name": "服装",
    "desc": "京东物流秉承客户为先，利用物流覆盖全国的仓运配网络，为客户提供优质的基础物流服务",
    "features": [
      "电商平台物流评分提升",
      "正逆一体"
    ],
    "link": "/dress",
    "bg": "assets/img/industry-dress.webp",
    "icon": "assets/img/ind-icon-dress.png"
  },
  {
    "key": "homeAppliances",
    "name": "家电",
    "desc": "为通过供应链自动化、数智化，提升生产效率，优化供应链布局，最终实现产销协同的一体化供应链物流目标",
    "features": [
      "多样化配送体系及多场景融合",
      "提供行业化标准解决方案"
    ],
    "link": "/homeAppliances",
    "bg": "assets/img/industry-homeAppliances.webp",
    "icon": "assets/img/ind-icon-homeAppliances.png"
  },
  {
    "key": "digital",
    "name": "3C",
    "desc": "京东物流结合自身多种产品能力，为企业提供多渠道一盘货的一站式物流解决方案",
    "features": [
      "正逆一体服务无忧",
      "全渠道一盘货库存共享"
    ],
    "link": "/digital",
    "bg": "assets/img/industry-digital.webp",
    "icon": "assets/img/ind-icon-digital.png"
  },
  {
    "key": "car",
    "name": "汽车",
    "desc": "助力汽车行业客户供应链自动化、数字化转型，共同打造柔性、高效敏捷的精益物流",
    "features": [
      "降低取货物流成本",
      "自动化提升效率"
    ],
    "link": "/carService",
    "bg": "assets/img/industry-car.webp",
    "icon": "assets/img/ind-icon-car.png"
  },
  {
    "key": "fresh",
    "name": "生鲜",
    "desc": "助力生鲜行业客户供应链自动化、数字化转型，共同打造柔性、高效敏捷的精益物流",
    "features": [
      "冷链全覆盖",
      "协同数智化能力"
    ],
    "link": "/freshSolution",
    "bg": "assets/img/industry-fresh.webp",
    "icon": "assets/img/ind-icon-fresh.png"
  }
],
  news: [
  {
    "title": "一图看懂！京东物流前三季度经营利润同比增长39.2%，显著提升，整体经营高质量健康发展",
    "date": "2026.11.17",
    "img": "assets/img/news-1.webp",
    "link": "https://www.jdl.com/news/8364-content03641"
  },
  {
    "title": "一图读懂京东物流2025年ESG报告",
    "date": "2026.04.25",
    "img": "assets/img/news-2.webp",
    "link": "https://www.jdl.com/news/7577-content03313"
  },
  {
    "title": "全球最高标准京东物流斩获国际软件研发诺贝尔奖",
    "date": "2026.04.23",
    "img": "assets/img/news-3.webp",
    "link": "https://www.jdl.com/news/7569-content03307"
  },
  {
    "title": "服务获权威认可！京东物流旗下JD Express Investment获香港海关AEO认证",
    "date": "2025.08.14",
    "img": "assets/img/news-4.webp",
    "link": "https://www.jdl.com/news/6402-content02881"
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
]
};

/**
 * 全站文案与数据集中在这里，改这个文件就能改整站内容，不用动组件。
 *
 * 素材来源：
 * 1. 姓名 / 电话 / 邮箱 / 工作经历 —— 《2026.7-马景耀-Final.pdf》
 * 2. 项目图 —— 深蓝 G318 棚拍、CODM 官方 KV、江小白车间小会、话筒联盟官方海报、大侦探 S7 key art
 * 3. 照片墙 —— 22 张长安汽车官方抖音原帖封面，链接为原帖短链，点击直接跳转
 */

import heroLoop from '../assets/hero-loop.mp4'
import poster from '../assets/poster.jpg'
import portrait from '../assets/portrait.jpg'

import logoMango from '../assets/brands/mango.png'
import logoJiangxiaobai from '../assets/brands/jiangxiaobai.png'
import logoLol from '../assets/brands/lol.png'
import logoCodm from '../assets/brands/codm.png'
import logoDeepal from '../assets/brands/deepal.png'
import logoChangan from '../assets/brands/changan.png'

import w01 from '../assets/wall/01-天枢未来座舱-全球首秀.webp'
import w02 from '../assets/wall/02-天枢未来座舱-正式登场.webp'
import w03 from '../assets/wall/03-NEVOX概念车-全球首秀.webp'
import w04 from '../assets/wall/04-启源Q05-哥伦比亚.webp'
import w05 from '../assets/wall/05-巴黎车展-法国画作.webp'
import w06 from '../assets/wall/06-邂逅长安-解谜巴黎.webp'
import w07 from '../assets/wall/07-国庆-前路交错.webp'
import w08 from '../assets/wall/08-天枢领航-实力尽显.webp'
import w09 from '../assets/wall/09-天枢领航-安全篇.webp'
import w10 from '../assets/wall/10-葡萄牙-MurekaMV.webp'
import w11 from '../assets/wall/11-端午节-青粽.webp'
import w12 from '../assets/wall/12-世界有辆长安车.webp'
import w13 from '../assets/wall/13-万家灯火-幸福年.webp'
import w14 from '../assets/wall/14-牙克石-炼车季.webp'
import w15 from '../assets/wall/15-遇别车-天枢智驾.webp'
import w16 from '../assets/wall/16-遇匝道-天枢智驾.webp'
import w17 from '../assets/wall/17-深蓝-七夕.webp'
import w18 from '../assets/wall/18-阿维塔-七夕.webp'
import w19 from '../assets/wall/19-长安启源-七夕.webp'
import w20 from '../assets/wall/20-六一儿童节.webp'
import w21 from '../assets/wall/21-欧洲发布会-剧透.webp'
import w22 from '../assets/wall/22-新年-人生无定型.webp'
import w23 from '../assets/wall/23-香港车展-街头主角.webp'
import w24 from '../assets/wall/24-深蓝S7-巴黎双城记.webp'
import w25 from '../assets/wall/25-超级增程-超感生活.webp'
import w26 from '../assets/wall/26-深蓝SL03-焕新升级.webp'
import w27 from '../assets/wall/27-深蓝-新春大片2024.webp'
import w28 from '../assets/wall/28-深蓝G318-雪域压雪.webp'
import w36 from '../assets/wall/36-江小白-十周年真的好喝.webp'
import w37 from '../assets/wall/37-CODM-城市巡回赛KV.webp'
import w38 from '../assets/wall/38-LOL-话筒联盟全员海报.webp'
import w39 from '../assets/wall/39-大侦探S7-海报.webp'
import w40 from '../assets/wall/40-江小白-真的故事集.webp'
import w41 from '../assets/wall/41-江小白-真的好喝.webp'

import xp01 from '../assets/xpc/01-深蓝品牌片.webp'
import xp03 from '../assets/xpc/03-深蓝G318棚拍.webp'
import xp04 from '../assets/xpc/04-深蓝S05亮相.webp'
import xp05 from '../assets/xpc/05-深蓝G318调性.webp'
import xp07 from '../assets/xpc/07-深蓝L07调性.webp'

export const media = { heroLoop, poster, portrait }

export const profile = {
  name: '马景耀',
  nameEn: 'JINGYAO MA',
  nameDisplay: 'TENMA',
  roles: ['视觉内容', '活动策划', '现场导演'],
  location: '重庆 · 中国',
  email: '809404741@qq.com',
  phone: '15923149062',
  phoneFmt: '159 2314 9062',
  birth: '1995.02',
}

export const hero = {
  metaLeft: 'PORTFOLIO',
  metaMid: '[ VISUAL CONTENT · AI · BRAND ]',
  metaRight: '[ 2026 ]',
  statementEn: 'THIS IS THE PRACTICE',
  statement: ['正是修行时'],
  stat: {
    value: '8',
    suffix: '+',
    label: ['年影像与视觉内容经验', 'Years in film & visual content'],
  },
  cta: '开始查看',
  ctaHref: '#about',
}

export const brands = {
  mango: { name: '芒果TV', logo: logoMango, tone: 'light' },
  jiangxiaobai: { name: '江小白', logo: logoJiangxiaobai, tone: 'light' },
  lol: { name: '英雄联盟', logo: logoLol, tone: 'light' },
  codm: { name: 'CODM', logo: logoCodm, tone: 'light' },
  deepal: { name: '深蓝汽车', logo: logoDeepal, tone: 'light' },
  changan: { name: '长安汽车', logo: logoChangan, tone: 'light' },
}

export const about = {
  sectionEn: 'PROFILE',
  sectionCn: '个人经历',
  lead: '视觉内容统筹，导演出身。\n把模糊的需求，拆成能执行、能复用、能验收的画面。',
  keywords: ['海外留学背景', '8年影像与视觉从业经验', '5年甲方经验', '2年活动策划与导演经验'],
  paragraphs: [
    '导演出身，做过现场总导演、节目视效，也做品牌视觉的规范与统筹。早年在 BBC World Service 做新闻编辑，回国后从事品牌策划、活动策划、影视内容编导与现场导演工作。',
    '参与制作《明星大侦探》第七季、江小白品牌十周年、英雄联盟话筒联盟、CODM 城市巡回赛等综艺与品牌项目；',
    '2022 年进入汽车行业，在深蓝汽车从 0 到 1 搭建品牌视觉基线，统筹 A/B 级视觉内容与大型发布会；',
    '2025 年起在长安汽车负责全品牌传播与技术的视觉内容建设，内容涵盖视觉内容产出，大型活动策划以及视觉规范体系建设和运营。',
  ],
  stats: [
    {
      type: 'logos',
      brands: ['changan', 'deepal', 'jiangxiaobai', 'lol', 'mango', 'codm'],
    },
  ],
  statsNote: '服务客户 —— 长安汽车 / 深蓝汽车 / 江小白 / 英雄联盟 / 使命召唤 / 芒果TV',
  timeline: [
    { year: '2025.01 — 至今', role: '视觉内容统筹 / 项目管理', org: '长安汽车' },
    { year: '2022.10 — 2024.12', role: '视觉内容统筹 / 项目管理', org: '深蓝汽车' },
    { year: '2021.05 — 2022.10', role: '自由导演 / 策划', org: '独立创作' },
    { year: '2019.11 — 2021.05', role: '编导 / 策划', org: '重庆市公安局' },
    { year: '2019.03 — 2019.11', role: '项目主管 / 导演', org: '西南政法大学' },
  ],
  education: [
    { year: '2013 — 2017', role: '综艺制作 · 本科', org: '四川传媒学院' },
    { year: '2017 — 2019', role: 'Filmmaking MA · 电影制作硕士', org: 'Kingston University London' },
  ],
  contactLine: 'TEL 159 2314 9062　/　MAIL 809404741@qq.com　/　CQ · CHINA',
}

export const work = {
  sectionEn: 'PROJECTS',
  sectionCn: '体系架构项目',
  rows: [
    {
      id: '01',
      title: '品牌视觉体系 · 0→1 搭建',
      highlight: '把品牌气质落成一套可执行的视觉语言',
      desc: '从 0 到 1 搭起品牌视觉基线，统一素材标准与内容分级，支撑大型发布会与日常传播；色彩、字体、版式与影像规则，不同部门和供应商拿到手，都能做出统一的品牌表达。',
      image: null,
      tags: ['品牌视觉', '规范体系', '视觉基线'],
      link: null,
      textOnly: true,
    },
    {
      id: '02',
      title: '内容标准与点检体系',
      highlight: '每一条内容都有据可依',
      desc: '建立视频制作标准、指导书与点检表；让素材来源清楚、标准明确、责任人可追溯，产出能被检核、能被复现，用绩效评价表动态评分纠偏，让内容可验收、可交接，不靠人盯。',
      image: null,
      tags: ['内容规范', '点检表', '分级管理'],
      link: null,
      textOnly: true,
    },
    {
      id: '03',
      title: '创意内容资源池',
      highlight: '构建平台化创意机制',
      desc: '以池为平台前置定价、公开比选创意，去掉低效中间环节，让各部门直接对接优质供应商；同等价格比创意，由专家评审把关，把选择拉回创意质量本身，汇聚稳定、可复用的创意资源。',
      image: null,
      tags: ['创意池', '供应商库', '比选机制'],
      link: null,
      textOnly: true,
    },
  ],
  feature: {
    titleEn: 'VISUAL\nWORK',
    titleCn: '视觉内容项目',
    note: '品牌传播、综艺节目、活动现场',
    items: [
      {
        id: '04',
        title: '长安汽车 · 新春 CNY',
        meta: '',
        role: '视觉内容统筹',
        image: w13,
        link: 'https://v.douyin.com/IKuXkmB9dhw/',
      },
      {
        id: '05',
        title: '深蓝汽车 · 品牌片',
        meta: '',
        role: '视觉内容统筹',
        image: xp01,
        link: 'https://www.xinpianchang.com/a13230802',
      },
      {
        id: '06',
        title: 'CODM · 城市巡回赛决赛',
        meta: '2021.06',
        role: '现场总导演',
        image: w37,
        link: 'https://www.bilibili.com/video/BV11X4y1A7NS',
      },
    ],
  },
}

export const wall = {
  sectionEn: 'ARCHIVE',
  sectionCn: '长安影像档案',
  note: '档案里都是我参与制作的片子，点封面跳回原帖看完整版。',
  foot: '封面为官方原帖/主视觉 · 共 39 条 · 点击跳转原帖',
  items: [
    { id: '01', title: '深蓝品牌片', cover: xp01, href: 'https://www.xinpianchang.com/a13230802', layout: 'wide' },
    { id: '02', title: '深蓝 G318 亮相棚拍', cover: xp03, href: 'https://www.xinpianchang.com/a13230797', layout: 'wide' },
    { id: '03', title: '深蓝 S05 亮相视频', cover: xp04, href: 'https://www.xinpianchang.com/a13230792', layout: 'wide' },
    { id: '04', title: '深蓝 G318 场景调性', cover: xp05, href: 'https://www.xinpianchang.com/a13230790', layout: 'wide' },
    { id: '05', title: '深蓝 L07 调性视频', cover: xp07, href: 'https://www.xinpianchang.com/a13230784', layout: 'wide' },
    { id: '06', title: '江小白 · 十周年「真的好喝」', cover: w36, href: 'https://www.bilibili.com/video/BV1CS4y197aX', layout: 'wide' },
    { id: '07', title: 'CODM · 城市巡回赛决赛', cover: w37, href: 'https://www.bilibili.com/video/BV11X4y1A7NS', layout: 'wide' },
    { id: '08', title: '江小白 · 真的故事集', cover: w40, href: 'https://www.bilibili.com/video/BV1Hf4y1K7Rj', layout: 'wide' },
    { id: '09', title: '江小白 · 真的好喝？？？', cover: w41, href: 'https://www.bilibili.com/video/BV1BF411h7Qq', layout: 'wide' },
    { id: '10', title: '天枢未来座舱 · 全球首秀', cover: w01, href: 'https://v.douyin.com/Zys4UEfGwG8/' },
    { id: '11', title: '天枢未来座舱 · 正式登场', cover: w02, href: 'https://v.douyin.com/sQP5WiNy8Ho/' },
    { id: '12', title: 'NEVO X 概念车 · 全球首秀', cover: w03, href: 'https://v.douyin.com/e_EIKrV5TYk/' },
    { id: '13', title: '长安启源 Q05 · 哥伦比亚', cover: w04, href: 'https://v.douyin.com/sXXAAzTUUz8/' },
    { id: '14', title: '巴黎车展 · 法国画作', cover: w05, href: 'https://v.douyin.com/TB1FiYwwkvM/' },
    { id: '15', title: '邂逅长安 · 解谜巴黎', cover: w06, href: 'https://v.douyin.com/iEcKP8Xr0aE/' },
    { id: '16', title: '国庆 · 前路交错', cover: w07, href: 'https://v.douyin.com/8KR5pOdj0k0/' },
    { id: '17', title: '天枢领航 · 实力尽显', cover: w08, href: 'https://v.douyin.com/9xk-j-RbMaU/' },
    { id: '18', title: '天枢领航 · 安全篇', cover: w09, href: 'https://v.douyin.com/q3u1IAEfrwI/' },
    { id: '19', title: '葡萄牙 · Mureka MV', cover: w10, href: 'https://v.douyin.com/g_B3JOuXzNQ/' },
    { id: '20', title: '端午 · 万象凝于青粽', cover: w11, href: 'https://v.douyin.com/eajm5zLI7ac/' },
    { id: '21', title: '世界有辆长安车', cover: w12, href: 'https://v.douyin.com/rqp6Q-QORnE/' },
    { id: '22', title: '万家灯火 · 幸福年', cover: w13, href: 'https://v.douyin.com/IKuXkmB9dhw/' },
    { id: '23', title: '牙克石 · 全球炼车季', cover: w14, href: 'https://v.douyin.com/4PBZAdn-GnU/' },
    { id: '24', title: '遇「别」车 · 稳', cover: w15, href: 'https://v.douyin.com/AZwEih67BMo/' },
    { id: '25', title: '遇「匝」道 · 准', cover: w16, href: 'https://v.douyin.com/xDxnE-uJBGU/' },
    { id: '26', title: '深蓝 · 七夕', cover: w17, href: 'https://v.douyin.com/N0ozGsuPqMs/' },
    { id: '27', title: '阿维塔 · 七夕', cover: w18, href: 'https://v.douyin.com/5_sTOUZhefY/' },
    { id: '28', title: '长安启源 · 七夕', cover: w19, href: 'https://v.douyin.com/GZa76l8HGJ0/' },
    { id: '29', title: '六一 · 我的三个朋友', cover: w20, href: 'https://v.douyin.com/h5Io9jKGIpM/' },
    { id: '30', title: '欧洲发布会 · 剧透', cover: w21, href: 'https://v.douyin.com/R3JLrjeNNUY/' },
    { id: '31', title: '新年 · 人生无定型', cover: w22, href: 'https://v.douyin.com/Nrl88VXV7DA/' },
    { id: '32', title: '香港车展 · 街头主角', cover: w23, href: 'https://v.douyin.com/NXN9dqlP0UM/' },
    { id: '33', title: '深蓝 S7 · 巴黎双城记', cover: w24, href: 'https://v.douyin.com/gJhbL-cGtFY/' },
    { id: '34', title: '超级增程 · 超感生活', cover: w25, href: 'https://v.douyin.com/lCEwd0_YYl0/' },
    { id: '35', title: '深蓝 SL03 · 焕新升级', cover: w26, href: 'https://v.douyin.com/e72KherI35U/' },
    { id: '36', title: '深蓝 · 新春大片 2024', cover: w27, href: 'https://v.douyin.com/PhlO2mi7ZHc/' },
    { id: '37', title: '深蓝 G318 · 雪域压雪', cover: w28, href: 'https://v.douyin.com/at74M-CqXVs/' },
    { id: '38', title: '英雄联盟 · 话筒联盟 全员海报', cover: w38, href: 'https://www.bilibili.com/video/BV1E54y177eC' },
    { id: '39', title: '大侦探 第七季 · 官方海报', cover: w39, href: 'https://www.mgtv.com/h/411016.html' },
  ],
}

export const capabilities = {
  sectionEn: 'CAPABILITIES',
  sectionCn: '个人优势',
  items: [
    {
      icon: 'film',
      title: '视觉创作与表达',
      desc: '覆盖影像、平面等视觉内容，从概念到成片把控叙事与画面表达，把品牌气质落成看得懂、记得住的作品。',
    },
    {
      icon: 'stage',
      title: '活动策划与现场执行',
      desc: '大型发布会、品牌活动与赛事直播，从流程策划到舞台呈现、现场统筹与执行，把内容稳稳落到现场。',
    },
    {
      icon: 'grid',
      title: '品牌视觉体系',
      desc: '把品牌气质翻译成色彩、字体、版式与影像规则，做成能被接手、能跨部门复用的规范。',
    },
    {
      icon: 'megaphone',
      title: '内容传播',
      desc: '围绕品牌节奏组合内容、活动与渠道打出传播组合拳，从预热到二次分发形成合力，让视觉作品被更多人看到、记住。',
    },
    {
      icon: 'spark',
      title: 'AI 赋能视觉',
      desc: '用 AI 能力赋能内容生产与视觉表达，在创意、出片与迭代环节放大产能，同时守住画面质感与跨镜一致性。',
    },
    {
      icon: 'flow',
      title: '统筹与规划',
      desc: '从品牌与项目层面统筹资源、规划内容结构与协作节奏，把经验沉淀成可复用的机制，让创意产出持续、稳定、可交接。',
    },
  ],
}

export const contact = {
  sectionEn: 'CONTACT',
  sectionCn: '联系方式',
  lead: ['内容需要被记住 品牌需要被看见', '欢迎聊聊'],
  emailLabel: '发送邮件',
  signatureLeft: '马景耀 / Visual Content · Director',
  signatureRight: 'Visual Content / Brand System / AI Production',
}

export const nav = [
  { id: 'about', label: '经历', en: 'PROFILE' },
  { id: 'work', label: '项目', en: 'WORK' },
  { id: 'archive', label: '影像', en: 'ARCHIVE' },
  { id: 'capabilities', label: '优势', en: 'CAP' },
  { id: 'contact', label: '联系', en: 'CONTACT' },
]

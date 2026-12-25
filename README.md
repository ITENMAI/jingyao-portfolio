# 马景耀 · 个人作品集网站（v2 排版版）

暗色系 / 克制 / 科技感的个人作品集，React 19 + Vite 7 实现，PC 优先，版心 1700px。

v2 按参考站（李梓轩页）的**排布方式**重做，内容全部替换为简历口径：

| 模块 | 排布 | 说明 |
| --- | --- | --- |
| Hero | 巨型窄体英文姓名压视频，左侧数据 + CTA，右侧主张 | 视频为 AI 生成占位，可换真实作品片段 |
| PROFILE | 左脚人物卡（虚线圈 + 姓名）/ 右陈述卡，下方四格数据 + 履历细表 | 人物照取自简历证件照并做暗色处理 |
| SELECTED WORK | 横向条目：左三格拼图 + 右信息栏（编号 / 时间·角色 / 描述） | 图片为氛围占位，换真实作品截图 |
| CAPABILITIES | 四列等宽卡片，线性图标 + 编号 | — |
| CONTACT | 整屏收尾，巨型标题 + 陈述 + 邮件/电话/城市芯片 + 底部署名 | — |

## 内容来源

- 姓名、电话、邮箱、学历、工作与项目经历：`2026.7-马景耀-Final.pdf`
- 「77 个项目 / 54 家供应商」来自此前的创意池口径，发布前建议再核对
- 图片素材全部为 AI 生成的概念图，人物照为简历证件照处理版

## 快速运行

```bash
npm install      # 安装依赖
npm run dev      # 开发预览 → http://localhost:5173
npm run build    # 生产构建 → dist/
npm run preview  # 预览构建产物 → http://localhost:4173
```

> 必须通过本地服务访问（Vite 用 ES Module），直接双击 `dist/index.html` 打不开。

## 目录结构

```
portfolio/
├─ index.html                 入口（字体、SEO、favicon）
├─ vite.config.js             base:'./'，构建产物可放任意静态目录
├─ public/favicon.svg
├─ src/
│  ├─ main.jsx / App.jsx      入口与页面装配
│  ├─ data/site.js            ★ 全站文案与数据都在这，改这里就能改整站
│  ├─ hooks/index.js          useInView / useCountUp / useScrollState / useActiveSection / useLocalTime
│  ├─ styles/global.css       设计变量、重置、通用动效、噪点、自定义光标
│  ├─ assets/                 视频、封面、肖像（占位素材）
│  └─ components/
│     ├─ Nav.jsx              固定导航（下滑隐藏、滚动落底色、章节高亮、本地时间）
│     ├─ Hero.jsx             全屏视频首屏（大标题 + 导航 + 联系按钮）
│     ├─ About.jsx            个人经历（肖像视差、联系方式、数字、时间线）
│     ├─ Work.jsx             精选项目（错位双列大卡片 + 通栏卡 + 跟随光标的 VIEW）
│     ├─ Capabilities.jsx     个人优势（1px 网格 bento + 工具跑马灯）
│     ├─ Contact.jsx          整屏联系收尾页
│     ├─ Reveal.jsx           滚动入场 / 遮罩文字
│     ├─ Marquee.jsx          横向跑马灯
│     ├─ Cursor.jsx           自定义光标
│     └─ Rail.jsx             右侧章节刻度 + 阅读进度
└─ preview/                   本轮交付的预览截图（不参与构建）
```

## 内容替换清单（改 `src/data/site.js` 即可）

1. `profile`：邮箱 / 电话 / 微信 —— **目前是占位**
2. `about.timeline`：时间线与职位 —— 按简历核对年份
3. `about.stats`：7 年 / 77 个项目 / 228 个方案 / 54 家供应商 —— 来自此前沟通的背景信息，需与简历口径一致
4. `projects`：5 个项目的标题、描述、标签、年份 —— 现在是示例项目
5. `contact.socials`：Behance / 小红书 / 站酷 / Vimeo 链接
6. `src/assets/`：把 `work-*.jpg`、`portrait.jpg`、`hero-loop.mp4` 换成真实素材
   - 作品图建议 1800×1125（16:10），通栏图 1800×771（21:9）
   - 首屏视频建议 1920×1080、8–12 秒、≤3MB、无音轨（<video> 已 muted）

## 设计规范

| 项 | 值 |
| --- | --- |
| 背景 | `#08090A`，卡片 `#0C0D10`，分割线 `rgba(242,239,233,.10)` |
| 主文字 / 次级 | `#F2EFE9` / `#8D9096` |
| 强调色（铜） | `#B9754A`，浅色态 `#E0A173`，只用在 2% 面积 |
| 版心 | 1700px，左右留白 `max(48px, (100vw-1700)/2)` |
| 字体 | Inter（英文标题）/ Instrument Serif（斜体点缀）/ Noto Sans SC（中文）/ JetBrains Mono（标签） |
| 动效 | 统一 `cubic-bezier(.16,1,.3,1)`，入场 1.1s，尊重 `prefers-reduced-motion` |

## 已实现的交互

- 首屏视频自动播放 + 滚动视差；标题遮罩上升；噪点颗粒
- 导航：下滑隐藏 / 上滑出现、滚动后磨砂落底、当前章节高亮、重庆本地时间
- 数字递增、肖像视差、卡片跟随光标的 VIEW 圆钮、右侧阅读进度
- 自定义光标（外圈缓动、悬停放大）、锚点平滑滚动、回到顶部

## 后续可以补

- 项目详情页（路由 + 案例长图）
- 首屏加载动画与视频降级（弱网用静态封面）
- 深浅色切换、中英切换
- 移动端细分版式（当前只做了基础适配）

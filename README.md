# AICOOKS DCKV — GitHub Pages 静态网站

完整的静态网站源码。**无需修改代码、无需安装依赖、无需构建**，把本目录所有文件上传到 GitHub 仓库即可。

---

## 一、上传到 GitHub（只需 3 步）

### 步骤 1：上传文件

在 GitHub 上打开你的仓库，点击 **Add file → Upload files**，把**本目录下的所有文件和文件夹**拖进去，包括：

```
index.html                    首页
what-is-dckv.html             DCKV 科普页
how-it-works.html             工作原理页
products.html                 产品页
solutions.html                应用场景页
projects.html                 项目案例总览
calculator.html               节能计算器页
faq.html                      常见问题页
about.html                    关于我们页
contact.html                  联系页（Web3Forms 邮件表单）
pain-points.html              7 大痛点总览
roi.html                      投资回报与回收期
maintenance.html              维护保养计划
compliance.html               法规与合规（NFPA 96 / EN 16282）
glossary.html                 34 条术语表
404.html                      404 页面
system-demo.html              交互式动态原理图（完整演示）
features/                     11 个功能优势页 + 索引
case-studies/                 6 个行业案例详情页 + 索引
blog/                         13 篇长尾文章 + 索引
truly/                        厨灵控制器 22 个专题页 + 索引（共 23 页）
assets/css/style.css          样式
assets/js/main.js             通用脚本（含表单提交）
assets/js/calculator.js       计算器逻辑
assets/js/projects.js         项目业绩分类筛选
assets/css/i18n.css           多语言页面样式
assets/images/                全部图片（含 OG 图）
zh-CN/ ar/ ru/ ...            25 个语言目录，每目录 8 个页面
guides/                       10 个长尾 SEO 技术指南
favicon.svg                   网站图标
robots.txt                    搜索引擎抓取规则
sitemap.xml                   站点地图（306 个 URL）
CNAME                         自定义域名配置
.nojekyll                     GitHub Pages 配置
README.md                     本说明
tools/                        页面生成源码（可选上传，不影响网站运行）
```

> 可以直接把整个目录内容一次性拖入，GitHub 会保留目录结构。

### 步骤 2：启用 GitHub Pages

1. 打开仓库 → **Settings**
2. 左侧菜单 **Pages**
3. **Build and deployment** 区域：
   - Source 选择 **Deploy from a branch**
   - Branch 选择 **main**，Folder 选择 **/** (root)
   - 点击 **Save**
4. 等待 1–2 分钟，页面会显示发布地址

### 步骤 3：域名设置

仓库里已经包含 `CNAME` 文件，内容为 `www.aicooks-dckv.com`。GitHub Pages 会自动识别。

**你的域名 DNS 需要确保：**

| 记录类型 | 主机 | 值 |
|---------|------|-----|
| CNAME | www | `<你的用户名>.github.io` |

> ⚠️ 重要：原站的 canonical 指向 `https://aicooks-dckv.com/`（无 www）。本站统一使用 `https://www.aicooks-dckv.com/`。请确保 DNS 的 `www` 记录指向 GitHub Pages，且浏览器访问 `www.aicooks-dckv.com` 正常。如果你实际使用的是**不带 www 的裸域**，请把所有文件里的 `www.aicooks-dckv.com` 替换为 `aicooks-dckv.com`，并把 `CNAME` 文件内容改为 `aicooks-dckv.com`。

---

## 二、原站功能已恢复

### Google Ads 跟踪

按 Google 官方安装指导，**全部 307 个页面**（含 200 个多语言页）的 `<head>` 中均安装标准 Google 代码：

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GTM-KCRLK8G4"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GTM-KCRLK8G4');
  gtag('config', 'AW-18603789026');
</script>
```

- 容器 ID：`GTM-KCRLK8G4`；Google Ads 转化 ID：`AW-18603789026`（两条 config 命令都在）
- **转化页** `/thank-you.html`：Google 代码之后紧跟联系人转化事件片段：
  `gtag('event', 'conversion', {'send_to': 'AW-18603789026/4BVGCJHM-8YdEOKV_aZF'});`
- 联系表单提交成功后跳转到转化页，由上页 head 里的事件片段上报转化，避免重复计数；提交时另发 `generate_lead` 分析事件
- `system-demo.html` 以 `?embed=1` 被 iframe 内嵌时不加载跟踪，避免同一次访问被重复计数

### Web3Forms 邮件表单

联系页表单已恢复为原站的**同一接口与同一 access key**，访客提交后邮件直接送达你的邮箱，无需任何后端：

- 提交端点：`https://api.web3forms.com/submit`
- Access key：`5befd1ff-9cb9-48b8-8c54-34ddc913381e`
- 字段：姓名、公司、邮箱、**Product interest**（DCKV / Zoning / Truly Controller / Not sure yet）、**Project stage**（Concept design / Tender / Retrofit feasibility / Procurement）、**Number of exhaust hoods**（1–3 / 4–10 / 11–30 / 30+）、**What would you like first?**（Technical proposal / Budget quotation / Savings assessment / Sample and certification documents）、排风机功率（选填）、新风功率（选填）、留言
- 若 Web3Forms 服务不可用，脚本会自动显示一个预填好的 mailto 链接作为后备，不会丢失询盘

### 多语言静态页面（26 种语言）

不再是浏览器端翻译插件，而是**真正的独立静态页面**，可被 Google 收录：

- **语言**：English、简体中文、繁體中文、العربية、Русский、Français、Español、Tiếng Việt、ไทย、Filipino、日本語、한국어、Bahasa Indonesia、Bahasa Melayu、தமிழ்、हिन्दी、Қазақша、Հայերեն、فارسی、Български、Српски、Deutsch、Svenska、Suomi、Nederlands、Türkçe
- **URL**：每种语言一个目录，如 `/zh-CN/`、`/ar/`、`/fr/`；阿拉伯语与波斯语为 RTL 从右向左布局
- **页面**：每种语言 8 个核心页（首页、About、DCKV、Zoning、Truly、Systems、Calculator、Contact），共 200 个多语言页面
- **SEO**：每页独立 title / description / canonical，26 语种 hreflang 互链 + x-default；JSON-LD `inLanguage` 与 `og:locale` 正确
- **切换器**：页头下拉框，切换时跳转到当前页面的对应语言版本
- **英文站**所有页面也带 26 语种 hreflang 互链，主语言为 x-default

---

## 三、动态原理图

网站中的静态原理图已全部替换为**交互式动态原理图**：

- **`system-demo.html`**：完整动态演示页（3 个烟罩 / 10 个风阀 / 20 个传感器 / 22 kW 排风 + 18.5 kW 补风 / UV / BMS / 消防联锁）。风扇旋转、风阀开合、烟雾上升、传感器与 UV 灯实时响应，AICOOKS 智能控制盒状态实时刷新。可暂停、自动循环、手动拖动负载滑块、触发消防联锁、切换 BMS / UV。
- **首页、What is DCKV、How it works、博客文章**中的原理图位置已改为内嵌该动态演示（iframe），点击 "Open full demo" 可打开完整视图。
- 演示页带独立 SEO 元信息并已加入 sitemap；导航与页脚均已加入 "Live demo" 入口。
- 演示页支持 `?embed=1`（内嵌模式）和 `?compact=1`（精简模式）。
- 原理图和 iframe 已按固定比例重排：首页内嵌框不再出现大块空白；移动端自动切换精简模式并收紧高度，控制区在完整演示页中依次堆叠，不再横向溢出。
- **手机浏览器错位修复**：演示页在 `?embed=1` 下会把真实内容高度回传父页面，iframe 自动伸缩以完整容纳内容，消除了微信 / UC 浏览器中说明文字压住数据卡片、内容被裁切的问题；移动端内嵌只保留原理图 + 8 张实时数据卡，隐藏长分析面板，避免嵌套滚动。

> 该页面由你提供的 `DCKV_Integrated_Kitchen_Ventilation_Demo_EN.html` 原样转换而来，动态逻辑与显示盒效果完整保留。

---

## 四、内容矩阵（311 个可抓取页面）

| 类别 | 页面 | 覆盖内容 |
|------|------|---------|
| 核心页 | 11 页 | 首页、DCKV 科普、工作原理、产品、应用、案例总览、计算器、FAQ、关于、联系、痛点 |
| 三大产品线 | 8 页 | 三条产品线对比、DCKV 全自动专区、分区半自动专区（总览/原理/收益/适配项目/FAQ） |
| 功能页 | 12 页 | 每烟罩独立计费、UV 独立控制与更换提醒、减少清洁、个性化定制、LoRa 无线、多风机联控、柜面故障诊断、备份冗余、连锁远程监测、消防互锁、BMS/BACnet、功能索引 |
| 案例页 | 8 页 | 温德姆酒店实测案例、五星酒店、国际机场、连锁餐饮、大学食堂、商场美食广场、医院厨房 + 索引 |
| 知识页 | 5 页 | 痛点总览、ROI 回收期、维护保养、法规合规、34 条术语表 |
| 博客 | 14 页 | 13 篇长尾技术文章 + 索引 |
| **Truly 厨灵控制器** | **23 页** | 独立产品全线：产品定义、对比通用变频器/星三角柜、50% 节能、无级调速、风机净化器联动、三模式、实时参数、降噪、电机保护、9 款型号表、4–37kW、厨房/新风/工厂/楼宇应用、真实项目、安装、FAQ、ROI + 索引 |
| **Truly Controller Premium** | **14 页** | 升级款 JZ 系列：设计理念、八项核心功能、触控屏 HMI、20–50% 节能、定时与一键新风、六模块架构、降噪、型号尺寸、安装接线、应用场景、安全保护、与标准款对比、FAQ + 索引 |

### Truly 厨灵控制器产品页（本次新增重点）

基于附件 `TRULY SMART FAN CONTROLLER 2026.pdf` 目录与 HEDY 厨灵宣传册，围绕这款独立产品做了 22 个专题页 + 1 个索引页。核心事实：销量 6 万台+、可完美替代通用变频器与传统星三角软启动柜、节电高达 50%、支持 4–37kW 风机（380–480V，9 款 C1 型号）、一键切换节能/强制/静音模式、风机与净化器同步、实时显示频率/电流/功率/节能比、多重电机保护、应用场景比 DCKV 系统更广且预算门槛更低。每页独立 SEO 元信息 + Product/TechArticle/FAQPage 结构化数据。产品目录图与安装实拍图已放入 `assets/images/truly-*.jpg`。

### Truly Controller Premium 升级款产品页（本次新增）

基于附件 `1_厨灵金尊.pdf`（扫描版产品册，逐页渲染读取）与 `Truly Controller Premium.jpg` 实拍图，新增 `/truly/premium/` 产品中心 + 13 个专题页。产品事实：金色拉丝防指纹 304 不锈钢箱体、彩色触控屏、紧凑机身（505 × 300 × 170 mm）、JZ 系列 6 款型号、八项内置功能（直连风机/新风/净化器/消防联动/定时/通讯/智能变频/环保材质）、按需调节输出功率节电 20–50%、软启停减少皮带轴承磨损、六模块架构（电源管理/变频控制/中央处理/时钟控制/新风功能/接口管理）、2 路数字输入与 2 路控制继电器可选、三相 380 V 与单相 220 V 接线。主图保留原实拍产品，中文标签与中文 HMI 已处理为英文版本，保证全站英文。每页独立 SEO 元信息 + Product/TechArticle/FAQPage 结构化数据。

案例页合并了附件 `七喜智能_部分项目业绩表.xlsx` 与 `5 Extract of client and project lists.pdf` 两份名录，按英文名称标准化去重后保留**不重复项目名录**（137 个），覆盖教育/政府/企业/酒店/餐饮/医院/其他等行业，顶部提供按行业筛选按钮，由 `assets/js/projects.js` 驱动。全站不再强调具体数量，改用 "selected completed projects" 表述。

### About AICOOKS 母公司信息（本次新增）

`about.html` 已重写并加入：HEDY Group（1997 年成立，广州黄埔区，云埔工业园约 133,334 m² 占地 / 200,000 m² 建筑面积）、Guangzhou HEDY Intelligent Equipment Co., Ltd.（AICOOKS 运营主体，2014-10-16 成立，注册资本 1200 万元，法定代表人 Gao Bin，经营状态存续）、三级公司结构图、PCB 贴片→组装→测试→现场应用的制造流程、客户价值、认证与三大控制方案。工商信息表格注明需以最新营业执照核对；已加入 AboutPage + parentOrganization 结构化数据。

### 长尾 SEO 技术指南（本次新增）

针对“自然搜索流量弱”的短板，新增 `guides/` 下 10 个长尾关键词落地页：排风机运行成本、DCKV 回收期、现有厨房改造、烟罩传感器、负压原理、VFD vs 定速、通风标准、酒店节能、食堂厨房、三种控制方案对比。每页含 TechArticle 结构化数据、内嵌动态演示、相关链接。

### 三大产品线（本次重构）

根据 `5 Exhaust Control Solutions.pdf`，网站已重组为三条清晰的产品线，并在首页与导航中置顶：

| 产品线 | 自动化程度 | 典型节能 | 精准匹配客户 |
|---|---|---|---|
| AICOOKS DCKV | Fully automatic / sensor-led | 50–80% | 五星酒店、开放式厨房、高端项目、需要 BMS/消防联动与全自动化 | 
| Smart Zoning | Semi-automatic / dry-contact | 40–60% | 美食广场、食堂、自助餐厅、多厨房共享排风、布线困难项目 |
| Truly Smart Controller | Manual-assist / one-button | 30–50% | 小型餐饮、连锁店、幽灵厨房、低预算改造、单风机应用 |

新增 `/systems/` 对比页、`/dckv/` 全自动专区、`/zoning/` 分区系统专区及 4 个分区专题页；导航、页脚、首页卡片和内链均指向三条产品线。

产品图片统一改用 `www.aicooks-dckv.com` 原站图片：`dckv-control-cabinet.jpg`（AICOOKS cabinet）、`dckv-motorized-damper.png`（damper）、`dckv-smart-controller.jpg`（Truly controller）。首页与 `/systems/` 三条产品线卡片、DCKV 与 Smart Zoning 专区的“Shared hardware”板块、以及 Truly 专题页均展示这些原站产品图。全站可见文本中的 `&` 已统一改为 `and`，避免字体渲染为异常字形。

### 上线版视觉风格（本次定稿）

参考 Halton 的深海军蓝科技感、Melink / Intelli-Hood 的亮绿节能语义与 Capture Jet 的冷灰留白，形成 AICOOKS 独有配色：**深海军蓝 `#0b2239` + 青蓝 `#2b9fd4` + 能量绿 `#8bc53f` + 冷灰白底 `#f2f6f8`**。橙色已全部移除， Header 下方 2px 青蓝线、mega menu 青蓝顶边、深蓝渐变 hero 与绿色 CTA 构成统一识别。文字色均按 WCAG AA 对比度校正（正文绿 `#137a59`、眉标绿 `#4d7c1f`、青蓝文字 `#166f99`）。动态原理图 `system-demo.html` 已同步新配色。

两张指定图片已更新：`zoning-control-cabinet.jpg` 用作 Smart Zoning 主图，`case-wyndham-hotel.jpg` 用作温德姆酒店实测案例主图；原节能图表仍保留在案例正文数据区。首页 hero 增加实测案例引流链接，所有主图设置 `fetchpriority="high"`，SEO 增加 `og:image:alt` / `twitter:image:alt`。

### 温德姆酒店实测案例（本次新增）

根据 `Wyndham Grand Hotel Anhua Project.pptx`，新增 `/case-studies/wyndham-grand-hotel-anhua.html`：6 个厨房系统，2023 年 Q1 加权排风节能率 69.7%，排风节电 55,123 kWh，季度总节能 109,238 kWh，年度预测约 443,828 kWh。案例页使用英文图表，不使用中文图片或文字。

### 首页关键数据（本次修正）

- 服务厨房：**30,000+**（原 15,000）
- 平均 CVC 节能率：**超过 54.13%**（原 30%）
- 回报周期：**12–24 个月**（原 1–3 年）

### 节能计算器反馈机制

计算器是**纯前端实时动态反馈**：访客修改任意输入，结果（年节电量、省钱、CO₂、占比、分项条形图）即时刷新，无需提交、无后端。新增了「把结果发到我邮箱」区块——访客填姓名邮箱后，通过 Web3Forms（与联系表单同一个 access key）把**当前输入 + 计算结果**直接发到你的邮箱，同时也发一份给访客。没有服务器、没有数据库。

### 新增功能说明（每页独立可抓取）

- **每烟罩独立计费**：按 Damper 开度 + 运行时间 + 风机曲线分摊电量，可导出 CSV，适合多租户与连锁
- **UV 独立控制**：按烹饪负载分组启停 UV，按实际运行小时提醒换灯，开门/关阀自动断电
- **减少清洁次数**：稳定捕集速度减少油烟进入管道，降低清洁频率与火灾荷载（不替代法规要求的检查）
- **个性化定制**：按菜系、烟罩、风机曲线、营业时段逐站点编写控制逻辑
- **LoRa 无线**：Sub-GHz 免布线改造，适合文保建筑、美食广场、偏远营地
- **多风机联控**：排风 + 新风 + 风阀统一调度，维持负压，双份节能，故障自动重新编组
- **柜面故障诊断**：显示故障位置、部件与原因，带时间戳事件日志
- **备份冗余**：主控/驱动故障时独立变频路径接管，厨房排烟不中断
- **连锁远程监测**：按营业小时归一化的跨门店能耗、故障与运行时长对比
- **消防互锁**：硬接线优先输入，执行经消防工程师确认的安全序列
- **BMS/BACnet**：监控风机频率、手自动模式切换、按权限下发转速设定，本地控制回路保持独立

### 目标长尾关键词

- demand controlled kitchen ventilation / DCKV
- per hood energy billing / tenant cost allocation
- UV lamp replacement reminder / UV control kitchen exhaust
- LoRa wireless ventilation retrofit
- BACnet BMS kitchen exhaust integration
- fire interlock kitchen ventilation
- multi fan supply exhaust coordination
- kitchen duct cleaning frequency / grease reduction
- DCKV backup redundancy / failover
- restaurant chain energy monitoring
- fan affinity laws / VFD energy saving
- NFPA 96 / EN 16282 compliance
- kitchen ventilation glossary / DCKV ROI

---

### 本轮重点整改（2026-12-08）

- **统一数据口径**：服务厨房 30,000+；DCKV 实际项目综合节能 50–80% 以上；CVC 实验室测试节能率 54.13%；分区系统 40–60% 以上；Truly 20–40%；投资回收期统一 12–24 个月。全站已按此口径校正。
- **移除第三方品牌背书**：Halton 相关兼容承诺全部改为中性表述 "Designed for retrofit integration with existing premium commercial kitchen ventilation systems, subject to site survey and interface verification."
- **计算器升级**：新增补风风机铭牌功率、分时段负荷比例（低/中/峰）、当前控制方式、是否已有变频器、投资估算、安装与维护费用；货币扩展至 28 种，覆盖东南亚、中东、欧美、东亚、南亚、拉美。页面明确标注"预估，非项目节能承诺"，并在结果里列出全部假设。
- **多语言内容深化**：25 种语言 × 27 个详细内容段落，页面正文从约 460 字扩展到约 1500 字，完整覆盖三条产品线、节能数据、集团背景、改造说明与验证方法；保持静态 URL + hreflang，可被 Google 收录。
- **B2B 获客页面**：新增面向一站式商用厨房承包商、项目工程师/顾问、烟罩制造商的落地页，以及采购关键词页 `kitchen-exhaust-demand-control.html`、`commercial-kitchen-ventilation-control-system.html`。
- **动态 Banner**：使用 JW Marriott 厨房实景图生成 `assets/images/banner-jw-marriott.jpg`，首页增加纯 CSS 缓慢平移 + 光带动画的 banner（尊重 prefers-reduced-motion）。

## 五、SEO 重构对比

| 项目 | 原站 | 新站 |
|------|------|------|
| 页面数量 | 1 个单页 | **94 个可抓取页面** |
| Title / Description | 全站相同 | **95 个页面各自独立**，无重复 |
| Canonical | www 与非 www 不一致 | 全站统一 `https://www.aicooks-dckv.com/...` |
| 结构化数据 | 无 | Organization / WebSite / BreadcrumbList / TechArticle / FAQPage / Product / SoftwareApplication / BlogPosting / DefinedTermSet / CollectionPage / ItemList |
| 站点地图 | 无 | **sitemap.xml**（94 个 URL）+ robots.txt |
| H 标签 | 结构混乱 | 每页**唯一 H1**，H2/H3 层级清晰 |
| 图片 alt | 部分缺失 | 全部图片带描述性 alt + 宽高属性 |
| 内链 | 几乎无 | 导航 / 面包屑 / 正文 / 相关阅读 / 页脚，全站互通 |
| Google Ads | 有 | **原 ID 完整恢复，全站覆盖** |
| 邮件表单 | Web3Forms | **原接口 + 原 access key 完整恢复** |
| 交互 | 无 | 动态原理图、节能计算器、FAQ 折叠、4 组折叠式导航 + 移动端手风琴菜单 |

### 内容策略

参考站 dckvenergy.com 的内容**没有复制**（复制会造成重复内容惩罚，反而伤害排名）。本站只借鉴了它的信息架构与 SEO 手法，所有文案基于 AICOOKS 自身事实重写，并保留原品牌、联系方式、认证和图片。

---

## 六、发布后建议（提升排名见效速度）

代码解决的是"可抓取性 + 内容深度 + 技术合规"，排名还需要 Google 重新抓取和收录：

1. **提交站点地图**：Google Search Console → 添加资源 → Sitemaps → 提交 `sitemap.xml`
2. **请求重新抓取**：GSC 首页输入 `https://www.aicooks-dckv.com/` → Request Indexing
3. **检查收录**：GSC → Pages，确认 94 个页面全部 indexed
4. **检查重复内容**：确认旧版页面已被新版替换，没有两个版本同时在线
5. **验证广告转化**：在 Google Ads 中确认 `AW-18603789026` 收到事件，并检查表单邮件是否送达
6. **外链**：在 LinkedIn、行业目录、官网 Blog 等处增加指向新页面的链接
7. **耐心**：技术性修复通常 2–6 周反映在排名中，内容型长尾词需要更长

---

## 七、联系方式（如需修改）

以下为原站已有的联系信息，已写入全部页面。如信息有变，只需全局搜索替换：

- 邮箱：`jimmy@hedy.com.cn`
- WhatsApp：`https://wa.me/message/TNOGTAXCXXLJJ1`
- 电话：`+86 135 5596 9510`

> 这些值集中在 `tools/engine.py` 顶部，改完后运行 `python tools/build.py` 可一键重新生成全部页面（仅在你有 Python 环境时需要；不重新生成网站也能正常运行）。

---

## 八、验证记录

- ✅ 312 个 HTML 页面（112 英文含转化页、B2B 与采购关键词页 + 200 多语言），312 个**唯一** canonical
- ✅ 每页独立 title / description；每页恰好 1 个 H1（演示页除外）
- ✅ 所有 JSON-LD 结构化数据通过 JSON 解析
- ✅ 所有站内链接指向存在的文件，所有本地图片资源存在
- ✅ sitemap.xml 306 个 URL 全部有效（307 页减去 404）
- ✅ 每页 26 语种 hreflang + x-default 互链完整；RTL 语言 dir=rtl 正确
- ✅ 标准 Google 代码（gtag.js + GTM config + AW config）覆盖全部 307 页；转化页事件片段位置正确
- ✅ 英文站 HTML 文字与图片 alt 均为英文；多语言页按对应语言渲染，产品照片沿用原站实拍图
- ✅ 所有图片带 alt；无 `href="#"` 占位链接；无重复 id；外链无缺失 noopener
- ✅ Web3Forms 表单与 access key 已恢复，新字段已接入，JS 语法检查通过
- ✅ 合并去重后的英文项目名录已置于 projects.html 顶部统计条之后，可按行业筛选；首页有直达链接
- ✅ 10 个长尾 SEO 技术指南已加入 guides/
- ✅ 390px 移动端抽样 21 页零横向溢出，含阿拉伯语/波斯语 RTL 页
- ✅ Live demo iframe 按内容真实高度稳定伸缩（去掉 min-height 反馈循环），无浮动、无大片空白；SVG 内标注精简、长说明移到图外，控制器框与信号线不再重叠，桌面/微信/UC 均清晰
- ✅ 本地 HTTP 预览：全部 307 页 + 资源返回 200

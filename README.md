# INVEST · 投资资料库

六个第三方网站的中文资料导航。每条收录有内容摘要、来源、主题和原站入口。目录基于 2026 年 12 月 9 日所见栏目整理。

[访问网站](https://guoxiang-wangs.github.io/INVEST/) · [阅读融合笔记](https://guoxiang-wangs.github.io/INVEST/articles/)

融合笔记按主题写成站内长文，涵盖操作步骤、案例、费用比较、常见问题及各站来源。对应的原站目录卡片可直接进入站内笔记。

| 来源 | 适合查什么 |
| --- | --- |
| [投资导航 · Nico](https://invest-nav.com/about/) | 美股、ETF、加密入门与跨境账户教程 |
| [Wise Invest](https://www.wise-invest.org/perk) | 券商、银行、交易所、U 卡、打新与通信入口 |
| [投资科学](https://touzikexue.com/ai) | 市场日报、个股及行业研究、指标和策略回测 |
| [挖掘机 · MASTERSGO](https://stocks.mastersgo.cc/) | AI 产业链图谱及美股与 A 股研究股票池 |
| [Mason](https://0xmason.com/) | 海外银行、全球账户、券商、虚拟卡与 eSIM 实测 |
| [观时 · GannScan](https://gannscan.com/) | 研究日历、宏观周期、行情和自选提醒 |

## 阅读与维护

站点可通过 GitHub Pages 从 `main` 分支的仓库根目录发布，也可直接用浏览器打开 `index.html`。搜索、主题和来源筛选可以叠加，匹配在浏览器本地完成。

更新收录时，在 `index.html` 的 `#card-list` 增删条目，填写 `data-category`、`data-source`、关键词、原站链接和摘要。同步更新首页、主题和站点索引中的显示数量及核对日期。样式在 `styles.css`，筛选逻辑在 `app.js`。融合笔记是 `articles/` 目录里的静态 HTML，目录页为 `articles/index.html`。

有些原站页面需要登录或会员访问。部分第三方文章含推广入口，资格、费用和申请规则以服务机构官网为准。

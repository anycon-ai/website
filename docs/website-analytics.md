# anycon.ai 官网访问统计

官网通过 GTM Web 容器向 GA4 上报页面浏览及三个指定动作。官网和 Hub 使用独立的页面及 CSP。仅修改官网配置。禁止在 Hub、预览站、客户端或更新检查中加入统计，禁止把两个站点的访客关联起来。

## 范围和同意

- 普通构建没有容器 ID。[CI](../.github/workflows/ci.yml) 仅对官方仓库 main 分支的 push 构建读取仓库变量 `GTM_CONTAINER_ID`。运行时另检查 `https://anycon.ai`。法律页和 404 可管理偏好，不加载 GTM。
- [官网脚本](../src/scripts/analytics.ts) 在加载 GTM 之前把同意状态和配置放入队列。[高级同意模式](https://developers.google.com/tag-platform/security/concepts/consent-mode)下，未选择或拒绝时 `analytics_storage` 为 `denied`，仍会向 Google 发送无统计 Cookie 的衡量信号。无 Cookie 仍涉及数据处理，需按适用地区评估。广告存储、广告用户数据和个性化始终拒绝。
- 同意后允许使用统计 Cookie。[`cookie_domain`](https://developers.google.com/analytics/devguides/collection/ga4/reference/config#cookie_domain) 使用字符串 `none`，只限官网主机，期限 90 天，访问不续期。偏好存于官网 localStorage。撤回时清除本站 GA Cookie，其他标签页同步更新。不要开启[跨域衡量](https://support.google.com/analytics/answer/10071811?hl=en)或 URL 参数透传。
- 页面地址按协议、主机和路径上报，排除查询串和片段，清空来源字段。取舍是无法按原始 UTM 或来源网址归因。Google 仍能收到浏览器请求本身包含的网络信息。
- GTM 容器可远程改变网页行为，应限制发布权限，审核每次变更，不加入自定义 HTML、广告、用户 ID 或额外脚本。

## 配置与发布

1. 先按[现行政策](https://anycon.ai/zh/privacy)的重大变更条款提前至少 30 天通知，未启用期间保持容器 ID 为空。分别核对中英文的 [Hub 政策](../src/legal/privacy.zh.md)和[官网说明](../src/legal/website.zh.md)。核实 Google 处理数据的适用条款、保留期和目标地区要求。
2. 使用官网专用 GA4 Web 数据流和 GTM Web 容器。关闭增强型衡量、Google Signals、广告关联、跨域跟踪和自动收集用户提供的数据。建议事件及用户级数据保留 2 个月，关闭重置期限。[保留设置](https://support.google.com/analytics/answer/7667196?hl=en)不影响标准汇总报表。
3. 在独立容器工作区[导入](https://support.google.com/tagmanager/answer/6106997?hl=en) [GTM 模板](gtm-container.json)，选合并并核对差异。将常量 `Anycon - GA4 ID` 的占位值换为真实的 `G-…`。检查两个标签和两个触发器，均仅限主机 `anycon.ai`。Google 标签保留内置同意检查，模板的 `NOT_NEEDED` 指不额外阻断内置无 Cookie 模式。避免重复添加自动 page_view 或其他分析标签。
4. 核对官网 nginx 的[脚本、图片和连接来源](https://developers.google.com/tag-platform/security/guides/csp)，不引入广告域名、调试模式、内联脚本或 eval。用测试数据流检查网络请求后再发布容器。正式启用时设置仓库变量为公开的 `GTM-…` 容器 ID，重新构建并部署官网。
5. 紧急停用可先暂停容器中的标签。彻底移除需清空仓库变量，重新构建部署并恢复官网原 CSP。仅暂停标签仍会发起 GTM 脚本请求。

## 验收

本机安装 Chrome 后运行 `bun run test:analytics`。测试使用临时构建与独立的无头浏览器，模拟 GTM 和 Hub，仅验证官网发起的请求和数据队列。容器发布前仍需用实际标签核实 Cookie 范围及 GA4 收到的参数。

使用新的浏览器配置文件，查看 Network 和 Application。区分浏览器发出的请求、GA4 实际接收的事件、报告中的模型估算。

| 检查 | 预期 |
| --- | --- |
| 初次访问、拒绝 | 默认拒绝所有四项授权。允许无统计 Cookie 的信号，无 `_ga` 系列 Cookie |
| 同意、撤回 | 仅统计存储可获准，刷新保留选择。撤回后本页及其他标签页恢复拒绝，删除统计 Cookie |
| 页面 | 中英文每次正常加载一次 `page_view`。用虚构参数检查请求中没有原始 URL 参数、片段、复制内容或账号信息 |
| 指定动作 | 点击 Anycon GitHub 链接触发 `github_click`，点击 Hub 入口触发 `hub_click`，成功复制指定安装命令触发 `install_copy`。只衡量意向，不能推断安装或注册成功 |
| Hub 隔离 | 同意后从官网跳转，Hub 首次请求无 `_gl` 等附加参数，无官网统计 Cookie。Hub 直访和站内导航均无 GTM 或 GA4 请求 |
| 禁用及故障 | 无 ID、非官网域名、法律页、404 不加载容器。屏蔽 Google 请求后演示、复制和跳转仍可用 |

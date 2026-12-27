---
title: TypeScript SDK
description: 用 @anycon/sdk 在你自己的脚本和 CI 里驱动 Anycon 会话：配对一次，连上节点，接收会话的事件流，回答权限请求。
---

`@anycon/sdk` 让你自己的代码也能做 Web UI 和 CLI 能做的事：在节点上开会话、实时看到 agent 在做什么、回答它的权限请求。适合写脚本、跑 CI、做聊天机器人，或者你自己的工具。

SDK 和浏览器一样是客户端：它作为一台设备和你的节点配对，经 hub 和节点通信，端到端加密。同一个包能在 Node.js、Bun 和浏览器里运行。

## 开始之前

- **Node.js 20 或更新版本**，或者 Bun。这个包只提供 ESM：用 `import`，不能用 `require`。
- **一台已经属于你账号的节点**。先照[开始使用](/zh/docs/)给它配对一个浏览器。hub 会把新配对的 SDK 设备归到节点所在的账号；从来没配对过的节点还没有账号，SDK 和它配对会以 `forbidden` 失败。
- **你的 hub 地址**，比如 `https://hub.anycon.ai`。

## 安装

```bash
npm install @anycon/sdk
```

这个包发布在 npm 上，版本号跟着 Anycon 的发布走。完整的 API 见它的 [README](https://github.com/anycon-ai/anycon/tree/main/packages/sdk#readme)。

## 配对一次

在跑 agent 的机器上运行 `anycon pair` 拿到短码，或者在 Web UI 里点**节点设置 → 设备 → 添加设备**。然后在要跑脚本的机器上配对，一个小脚本就够了：

```ts
import { pair } from '@anycon/sdk'

const result = await pair('https://hub.anycon.ai', {
  code: process.argv[2],
  name: 'ci-runner',
})
console.log(`paired with ${result.nodeName ?? result.nodeId}`)
```

存成 `pair.mjs`，把短码传给它：

```bash
node pair.mjs 7K3P-Q2MX-4FWD-H8RT
```

你会看到 `paired with mac-mini`。`code` 也接受配对链接。`name` 是这台设备在节点设备列表里的名字。和浏览器一样，短码从不发给 hub。SDK 只能用短码配对，不能像 CLI 那样用账号接入。

SDK 会保存这台设备的密钥和 token，以及节点的公钥：

- **Node.js 和 Bun**：存在 `~/.anycon/sdk/<hub-host>/default/`，只有你的用户能读。`ANYCON_HOME` 可以改 `~/.anycon` 的位置。`ANYCON_PROFILE` 可以换掉 `default` 这个名字，这样一台机器上可以有好几台 SDK 设备。
- **浏览器**：存在 IndexedDB 里。

能读到这些文件的人就能冒充这台设备。要移除它，在节点上运行 `anycon revoke ci-runner`，或者在**节点设置 → 设备**里吊销。

## 连接节点

```ts
import { connect } from '@anycon/sdk'

const node = await connect('https://hub.anycon.ai', { node: 'mac-mini' })
```

`node` 可以是节点名，也可以是 id 前缀；只配对了一个节点时可以不写。SDK 总是经过 hub，在节点自己的机器上也一样；连接断了会自动重连。

节点离线时 `connect()` 照样返回。这时 `node.online` 是 `false`，调用会抛 `NodeOffline`；`await node.waitOnline()` 最多等 30 秒，等节点重新上线。用完之后调用 `await node.close()`。

## 开一个会话并接收事件流

下面是一个完整的脚本：让 agent 修测试，回复一边到一边打印，同时回答权限请求。

```ts
import { connect } from '@anycon/sdk'

const node = await connect('https://hub.anycon.ai', { node: 'mac-mini' })
try {
  const session = await node.sessions.create({ project: 'my-app', agent: 'claude-code' })
  for await (const ev of session.send('run the tests and fix whatever fails')) {
    if (ev.type === 'text_delta') process.stdout.write(ev.text)
    if (ev.type === 'tool_call') console.log(`\n▸ ${ev.title}`)
    if (ev.type === 'permission') {
      const category = ev.detail.tool?.category
      if (category === 'file_read' || category === 'search') await ev.allow()
      else if (ev.kind === 'tool') await ev.deny('not from this script')
      // 计划和提问留给你在别的设备上回答
      else console.log(`\nwaiting for you: ${ev.title}`)
    }
    if (ev.type === 'turn_done') console.log(`\n${ev.reason}`, ev.usage)
  }
} finally {
  await node.close()
}
```

- `agent` 必须给。`await node.agents.list()` 返回所有 agent，以及 `settings: { model, thinking, mode }` 能用的 id。
- 不给 `project` 就是 scratch 会话。会话在项目目录本身工作。和 CLI、Web UI 不同，SDK 不套用节点的 worktree 默认设置：想要新的 worktree 和分支，就传 `workspace: { mode: 'worktree' }`。见 [Worktree 与改动](/zh/docs/worktrees/)。
- `send()` 立即发送，循环在这一轮的 `turn_done` 处结束。中途跳出循环只是不再读，agent 不会停；要停下它用 `await session.cancel()`。
- 想跟着看一个已经存在的会话，用 `node.sessions.get(id)` 拿到它，再遍历 `session.events({ fromSeq: 0 })`。

## 回答权限请求

每个 `permission` 事件都带着回答它的方法：

| 方法 | 回答 |
| --- | --- |
| `ev.allow()` | 只允许这一次。agent 没有提供「只允许这一次」时报错，而不是给出更大的授权 |
| `ev.allowSession()` | 允许到会话结束 |
| `ev.deny(message)` | 拒绝，可以附一句话给 agent |
| `ev.respond(optionId)` | 按 id 选 agent 给的 `ev.options` 中的一项 |
| `ev.answer(answers)` | 回答提问类的请求（`ev.kind === 'question'`） |

同一个请求也会出现在你其他已配对的设备上，谁先回答算谁的。晚了一步的话，调用会抛 `RpcError`，code 是 `already_resolved`。

不想在循环里逐个回答，可以给 `connect()` 传一个策略。SDK 自带 `policies.allowReadsDenyRest`、`policies.denyAll` 和 `policies.allowAll`，也可以自己写一个函数。有了策略，`session.run()` 可以一次拿到整轮的结果：

```ts
import { connect, policies } from '@anycon/sdk'

const node = await connect('https://hub.anycon.ai', { onPermission: policies.allowReadsDenyRest })
const session = await node.sessions.create({ project: 'my-app', agent: 'claude-code' })
const result = await session.run('list the TODO comments in src/')
console.log(result.text)
await node.close()
```

策略只替你的脚本正在发送或跟着看的会话回答，从不替你在别处打开的会话做决定。没有策略时，`run()` 会拒绝所有请求。在脚本跟着看的会话里，一个请求 10 分钟没人回答，SDK 就会拒绝它（`permissionTimeoutMs`），免得 agent 一直等下去。

> `policies.allowAll` 不问你就把每次工具调用都批准一次；切换模式、计划和提问它不管。Anycon 不是沙箱：agent 以你的用户身份在你的机器上运行，只在你能接受 agent 做任何事的地方用它。

## 事件类型

每个事件都带 `type`、`session_id` 和 `seq`。最常用的几种：

| `type` | 告诉你什么 |
| --- | --- |
| `user_message` | 用户发出的消息 |
| `agent_input` | Anycon 给 agent 加的文字，比如附件路径或合并发送的排队消息。文字被截断时，`truncated` 为真 |
| `text_delta` | agent 回复的一段，在 `text` 里 |
| `thinking_delta` | agent 思考过程的一段（agent 愿意给的话） |
| `tool_call` | agent 调用工具：`name`、`title`，以及 `category`，比如 `shell`、`file_edit` |
| `tool_result` | 工具的结果；失败时 `is_error` 为真 |
| `file_changed` | 有文件被创建、修改或删除 |
| `plan` | agent 的任务清单 |
| `permission` | 权限请求：`title`、`kind`、`options`，以及回答它的方法 |
| `permission_resolved` | 请求已被回答，以及是哪台设备回答的 |
| `status` | 会话状态变了，比如变成 `running` 或 `waiting_permission` |
| `notice` | agent 给的提示，比如换了模型、触到了限额 |
| `error` | 出错了：`code`、`message`，以及能否恢复（`recoverable`） |
| `turn_done` | 这一轮结束：`reason`（`completed`、`cancelled`、`error`……）和 `usage` |

## 错误

SDK 抛出的错误都是 `AnyconError`，带一个稳定的 `code`。具体的类：

| 错误 | 什么时候出现 |
| --- | --- |
| `PairingRequired` | 这台机器在这个 hub 上还没有设备：先调用 `pair()` |
| `PairingFailed` | 配对没完成。`reason` 说明原因：`not_found` 是短码不对或过期了，`forbidden` 是节点还不在你的账号下，还有 `timeout`、`quota` 等 |
| `NodeKeyChanged` | 节点出示的公钥和保存的不一样：重装过，或者有东西在冒充它。旧记录不会被覆盖。确认新公钥可信之后，调用 `forgetNode()` 再重新配对 |
| `NodeOffline` | 节点没连在 hub 上 |
| `NodeRejected` | 节点拒绝了这台设备，通常是因为它被吊销了。重新配对 |
| `AgentUnavailable` | 节点上的 agent 没安装、没登录或被停用了 |
| `SettingsInvalid` | agent 不接受某个模型、思考等级、模式或选项 |
| `NodeBusy` | 节点同时运行的会话数到了上限 |
| `ProtocolMismatch` | SDK 和 daemon 的版本相差太多：升级旧的那个 |
| `AttachmentError` | 节点拒收了一个附件 |
| `RpcError` | 节点的其他拒绝，`code` 比如 `invalid`、`not_found` |
| `ConnectionError` | 连不上 hub，或者用同一台设备的另一个进程顶掉了它的连接 |

hub 对每台设备只保留一条连接。两个同时运行的脚本共用一台设备的话，先连上的那个会以 `ConnectionError` 失败。用 `ANYCON_PROFILE` 给每个脚本一个自己的 profile，各配对一次。一个进程里要连好几个节点，就用一个 `Client.open()`，再对每个节点调用 `client.node('mac-mini')`。

## SDK 里还有什么

下面这些在 [README](https://github.com/anycon-ai/anycon/tree/main/packages/sdk#readme) 里有详细说明：

- **项目**：用 `node.projects` 列出、创建、克隆、关联项目。
- **Worktree**：`session.diff()`、`session.gitStatus()`、`session.syncBase()` 和 `node.worktrees`。
- **后台任务**可以用 `session.stopTask(taskId)` 停止，或用 `session.taskOutput(taskId)` 查看输出。参数是 `task` 事件里的 `id`，需要 agent 报告 `capabilities.task_control`。
- **附件**：用 `node.uploadFile()` 或 `node.uploadImage()` 上传，再把结果传给 `send(text, { attachments })`。图片原样上传，包括 GPS 位置等 EXIF 元数据。
- **清单、规则和 Twin**：`node.todos`、`node.rules` 和 `node.twin`。见[待处理与清单](/zh/docs/inbox-todos/)、[规则](/zh/docs/rules/)和 [Twin](/zh/docs/twin/)。
- **CI 里不落盘**：身份可以从环境变量读，而不是从 SDK 的文件夹。SDK 不会轮换不由它保存的身份的 token，所以先读 README 里讲存储和 token 轮换的部分。

## 还没有的

- Python SDK。
- 用 SDK 写你自己的 agent，让它作为一个节点出现。
- CommonJS 版本。这个包只提供 ESM。
- 上传时去掉图片的元数据。目前只有 Web UI 会重新编码图片。

计划中的内容见 [roadmap](https://github.com/anycon-ai/anycon/blob/main/docs/roadmap.md)。

## 你信任的是谁

用 SDK 时，保管你的密钥、解密会话内容的，是你自己从 npm 安装的代码，而不是 hub 下发给你的代码。hub 转发的是密文，只看到元数据，比如哪台设备和哪台设备通信、什么时候、多少字节。相比之下，Web UI 的代码由 hub 下发，用它就意味着信任这个 hub 的运营者。所以在不是你自己运行的 hub 上做敏感的工作，SDK 和 CLI 是更合适的选择。见[隐私与安全](/zh/docs/privacy/)。

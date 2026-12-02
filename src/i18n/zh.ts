import type { Dict } from './index'

// 中文文案。key 和 en.ts 一致。
export const zh: Dict = {
  lang: 'zh',
  htmlLang: 'zh-CN',
  otherLang: { label: 'English' },
  meta: {
    title: 'Anycon — coding agent 跑在你自己的机器上，从任何地方和它对话。',
    description:
      'Anycon 把跑 AI coding agent 的机器接到一个叫 hub 的小中继上，让你从浏览器、手机、终端或脚本驱动 Claude Code、Codex 和其他 coding agent。可以直接用 hub.anycon.ai 上的公共 hub，也可以自建。端到端加密、开源。',
  },
  nav: { docs: '文档', github: 'GitHub', publicHub: '公共 hub', security: '安全', install: '安装' },
  hero: {
    title: 'coding agent 跑在你自己的机器上。',
    titleAccent: '从任何地方和它对话。',
    lead:
      'Anycon 把跑 AI agent 的那台机器（家里的 Mac mini、工作站、服务器）接到一个叫 hub 的小中继上，然后你可以从浏览器、手机、终端或脚本驱动这些 agent。机器主动出站连 hub：不需要公网 IP，不需要 VPN，不需要端口转发。',
    primary: '试用公共 hub',
    secondary: '自建',
    tertiary: '在 GitHub 上查看',
    status: 'v0.4 · Apache-2.0 · 支持 Claude Code、Codex、Antigravity 和 ACP agent',
    whatsNew: '更新了什么',
  },
  diagram: {
    machine: '你的机器',
    hub: 'hub',
    clients: '客户端',
    machineLines: ['anycon daemon', '├ Claude Code', '└ Codex, …'],
    hubLines: ['anycon-hub', '只转发密文', '只看到元数据'],
    clientLines: ['Web UI / PWA', 'anycon CLI', 'TypeScript SDK'],
    pipes: {
      machine: { name: 'WebSocket', note: '你的机器主动出站' },
      client: { name: 'HTTPS / WebSocket', note: '客户端发起连接' },
    },
    e2e: '端到端加密（Noise）',
    prompt: '跑一下测试',
    reply: '42 个测试通过',
    encrypt: '加密',
    decrypt: '解密',
    devices: { machine: 'mac-mini', client: 'phone' },
    envelope: { from: '发送方', to: '接收方', size: '大小', body: '内容' },
    summary:
      '动画示意：在客户端输入的提示先在客户端加密，hub 只转发密文，到你机器上的 daemon 才解密；agent 的回复按原路返回。hub 能读到的只有信封上的元数据，比如发送方、接收方和大小。',
  },
  security: {
    eyebrow: '端到端加密',
    heading: '四步建立端到端加密会话',
    lead: '假设 agent 跑在家里的 Mac mini 上，你在公司用 MacBook。在你的第一句提示到达 agent 之前，发生了这些事。hub 负责转发：它转发的是密文，看到的是元数据。',
    steps: [
      {
        title: '两端都主动出站',
        body: 'Mac mini 上的 daemon 主动和 hub 建立 WebSocket 并一直保持，MacBook 也一样主动连 hub。不需要从外面连进来，所以两端都不需要公网 IP、VPN 或端口转发。',
        spec: ['出站 WebSocket'],
        summary: '动画示意：Mac mini 在家里的网络里，MacBook 在公司的网络里，两边各自向 hub 建立一条出站连接，连接一直保持。外面的连接进不了任何一边的网络，也不需要进来。',
      },
      {
        title: '配对码不经过 hub',
        body: '配对码由你的机器生成，16 位，你在新设备上输入。配对码从不发给 hub。两端各自用 Argon2id 从它派生出预共享密钥；hub 只拿到一个由配对码派生的撮合 ID，用来把两端对上。',
        spec: ['Argon2id · m = 64 MiB · t = 3'],
        summary:
          '动画示意：anycon pair 在 Mac mini 上打出配对码，你绕过 hub 把它带到 MacBook 上。两端各自对它做 Argon2id，得到同一把预共享密钥，密钥留在各自设备上。两端只把由配对码派生的撮合 ID 发给 hub，hub 据此把两端对上。',
      },
      {
        title: '只有两端能完成的握手',
        body: '新设备和 daemon 经 hub 交换三条 Noise 握手消息。预共享密钥在第三条混入，没有配对码就完成不了握手；默认的 16 位配对码即使面对恶意 hub 也扛得住离线穷举。之后每次重连用 Noise IK，一个往返。',
        spec: ['Noise_XXpsk3_25519_ChaChaPoly_BLAKE2s', '重连：Noise_IK'],
        summary: '动画示意：三条握手消息在 MacBook 和 Mac mini 上的 daemon 之间往返，hub 只负责转交。第三条带上预共享密钥。它到达之后，两端都拿到会话密钥，加密通道建立。',
      },
      {
        title: '路上是密文，历史留在家里',
        body: '每条消息离开设备之前就用 ChaCha20-Poly1305 加密。hub 看到的是元数据：哪台设备和哪台设备通信、什么时候、多少字节。会话历史存在你的机器上，不在 hub 上。',
        spec: ['ChaCha20-Poly1305'],
        summary: '动画示意：在公司的 MacBook 上发出的提示以密文经过 hub 到达家里的 Mac mini，写进 Mac mini 上的会话历史；回复按原路返回。hub 上只显示元数据。',
      },
    ],
    caveat: {
      title: '最大的前提',
      body: 'Web UI 的代码由 hub 下发。恶意或被入侵的 hub 可以下发改过的 JavaScript，读走浏览器里的密钥和明文。用 Web UI 就是信任那个 hub 的运营者。隐私敏感的使用请自建 hub，或者用 CLI / SDK，它们的代码由你自己安装。',
    },
    viz: {
      home: '家里',
      office: '公司',
      laptop: 'macbook',
      dialsOut: '主动出站',
      daemon: 'anycon daemon',
      hub: 'hub',
      hubName: 'anycon-hub',
      online: '在线',
      newDevice: '新设备',
      pairCommand: '$ anycon pair',
      enterCode: '配对码',
      youType: '你手动输入',
      notViaHub: '不经过 hub',
      matchId: '撮合 ID',
      matched: '已对上',
      psk: 'PSK',
      sessionKeys: '会话密钥',
      relayOnly: '只负责转交',
      history: '会话历史',
      metadataOnly: '只看到元数据',
      sessions: ['修复不稳定的测试', '升级依赖', '加一套暗色主题', '重构登录'],
    },
  },
  why: {
    heading: '为什么用 Anycon',
    lead:
      '厂商的云端 agent 跑在厂商的沙箱里：代码克隆进容器，依赖重装，内网服务够不到。Anycon 让 agent 留在你自己的机器上，本地数据库、GPU、凭据、装好的工具都在，外面只是一条线。',
    items: [
      { title: '自建优先', body: 'hub 就是一个容器加一个 SQLite 文件，没有外部依赖。' },
      {
        title: 'hub 只看到元数据',
        body: '会话历史在你的机器上。客户端和 daemon 之间是 Noise 端到端加密，hub 只转发密文、只看到元数据。',
      },
      {
        title: 'agent 无关',
        body: 'Claude Code、Codex 和 Antigravity CLI 走原生 adapter；OpenCode、Goose、Cursor、GitHub Copilot 等说 Agent Client Protocol 的 agent 走 ACP adapter。其它 agent 通过 adapter 接口接入。',
      },
      {
        title: '文件夹即项目',
        body: 'workspace 目录下每个文件夹就是一个项目。在任何客户端都能新建、克隆，或者关联机器上已有的目录。',
      },
      {
        title: '真正的编码工作流',
        body: '每个会话可以有自己的 git worktree 和分支。看 diff、同步 base、审批权限请求、让 agent 提交和开 PR。',
      },
      { title: '协议优先', body: 'Web UI、CLI、SDK 走同一套公开协议。' },
    ],
    viz: {
      container: '1 个容器',
      oneFile: '1 个文件',
      hubView: 'hub 读得到的',
      daemon: 'anycon daemon',
      daemonShort: 'daemon',
      project: '项目',
      permission: '权限请求',
      allow: '允许',
      deny: '拒绝',
      allowed: '已允许',
      prOpened: '已开 PR',
      worktree: 'worktree',
      protocol: '同一套协议',
      clients: ['Web UI', 'CLI', 'SDK'],
    },
  },
  tradeoffs: {
    heading: '代价也说清楚',
    items: [
      '没有隔离。agent 以你的用户身份跑在你的机器上，workspace 边界靠 agent 自己的权限审批，不是 OS 级沙箱。',
      '机器要常开，联网、备份都是你的事。',
      '模型 API 照样看得到上下文。你机器上的 Claude Code 依然把提示发给它的模型提供方，Anycon 不改变这一点。',
    ],
    notInScope: '不做：终端和远程 shell、编辑器、经 hub 明文反代 dev server（预览走自己的端到端加密隧道）、issue 跟踪、团队协作。',
  },
  tryPublic: {
    heading: '在公共 hub 上试用',
    lead: '不用自己搭服务器：hub.anycon.ai 上的公共 hub 已经开放注册。你只需要在跑 agent 的机器上装 daemon。',
    steps: [
      {
        title: '登录',
        body: '打开 hub.anycon.ai，用邮箱登录。我们会给你发一个一次性验证码，第一次登录就会创建账号。',
        code: null,
      },
      {
        title: '安装 daemon 并发起配对',
        body: '在跑 agent 的那台机器上执行。hub 的首次设置页面也会按你的平台给出同样的命令。',
        code: `brew install anycon-ai/tap/anycon
anycon init --hub https://hub.anycon.ai --workspace ~/anycon --name mac-mini --yes
anycon service install    # 在后台运行 daemon，登录时自动启动
anycon pair               # 打印 16 位配对码和配对链接`,
      },
      {
        title: '输入配对码',
        body: '回到浏览器，输入配对码或打开配对链接。~/anycon/ 下的每个文件夹现在都是一个可以在任何地方操作的项目。手机和其他浏览器也用同样的方式配对。',
        code: null,
      },
    ],
    plan: '免费套餐：每个账号一个节点（一台运行 daemon 的机器），最多 10 台设备（含这个节点）。',
    open: '打开 hub.anycon.ai',
    guide: '分步指南',
    agree: ['创建账号即表示你同意', '，并已阅读', '。'],
    terms: '服务条款',
    privacy: '隐私政策',
  },
  quickstart: {
    heading: '自建 hub',
    lead: 'hub 需要 Docker。anycon（daemon 和 CLI 是同一个二进制）支持 macOS、Linux 和 Windows，Windows 的安装方式见部署文档。',
    steps: [
      {
        title: '启动 hub',
        body: '可以和 agent 在同一台机器上，也可以放在两边都能访问的任何地方。TLS 和域名由你的反向代理处理。',
        code: `docker run -d --name anycon-hub -p 8900:8900 -v anycon-data:/data \\
  -e ANYCON_PUBLIC_URL=https://hub.example.com ghcr.io/anycon-ai/hub:latest
docker logs anycon-hub    # 首次启动会打印一次管理员 token`,
      },
      {
        title: '安装并配对 daemon',
        body: '在跑 agent 的那台机器上执行。',
        code: `brew install anycon-ai/tap/anycon
anycon init --hub https://hub.example.com --workspace ~/anycon --name mac-mini --yes
anycon daemon             # 或 anycon service install
anycon pair               # 打印 16 位配对码和配对链接`,
      },
      {
        title: '在浏览器里打开 hub',
        body: '用管理员 token 登录，输入配对码。~/anycon/ 下的每个文件夹现在都是一个可以在任何地方操作的项目。',
        code: null,
      },
    ],
    docsLink: '自建 hub 指南',
  },
  clients: {
    heading: '四种客户端，一套协议',
    items: [
      {
        title: 'Web UI',
        body: '由 hub 提供，可安装为 PWA。流式 Markdown、工具调用渲染、diff、权限审批、每会话 worktree、文件附件、dev server 预览、全文搜索、只读文件浏览、Web Push。英文和中文。',
      },
      { title: 'CLI', body: '在任何终端里新建会话、实时看输出，权限请求直接在终端里答复。' },
      { title: 'TypeScript SDK', body: '配对一次，之后从脚本和 CI 连接节点、驱动会话。' },
      {
        title: 'MCP server',
        body: 'anycon mcp 在 stdio 上跑一个 MCP server，让别的 agent 查看、搜索、驱动你节点上的会话。它没有批准权限请求的工具，审批仍然在你手里。',
      },
    ],
    cliCode: `anycon connect https://hub.example.com --code 7K3P-Q2MX-4FWD-H8RT
anycon new --project my-app "run the tests and fix whatever fails"`,
  },
  privacy: {
    heading: '隐私模型',
    items: [
      '会话历史存在你的机器（daemon）上，不在 hub 上。',
      'daemon 和每个客户端之间是 Noise 端到端加密。hub 看到的是元数据：哪台设备和哪台设备通信、什么时候、多少字节，以及设备名、账号标识这类账号层数据。',
      'Web UI 的代码由 hub 下发。恶意或被入侵的 hub 可以下发改过的 JavaScript，读走浏览器里的密钥和明文。用 Web UI 就是信任那个 hub 的运营者。隐私敏感的使用请自建 hub，或者用 CLI / SDK，它们的代码由你自己安装。',
      '配对码在 daemon 上生成，不经过 hub。两端用 Argon2id 从配对码派生预共享密钥。',
      'dev server 预览跑在单独的域名上，经自己的 Noise 隧道到 daemon。hub 看得到有一个预览开着、流量多大，看不到页面内容。预览的加载代码同样由 hub 下发，信任前提和 Web UI 一样。',
      'Anycon 不是沙箱。',
    ],
    link: '完整威胁模型和安全策略',
  },
  publicHub: {
    heading: '公共 hub',
    badge: '已开放',
    body:
      'hub.anycon.ai 跑的是和所有自建 hub 相同的开源 release，让你在自建之前先试用 Anycon。隐私敏感的使用仍然建议自建：Web UI 的代码由 hub 下发，在公共 hub 上用 Web UI 就是信任它的运营者。在公共 hub 上做敏感的事，请用 CLI 或 SDK。',
    link: '打开 hub.anycon.ai',
  },
  cta: {
    heading: '离开工位，agent 照样干活。',
    body: '在跑 agent 的机器上装好 daemon，配对你的手机，下一个权限请求在哪都能答复。',
  },
  agents: {
    eyebrow: '用 Anycon 驱动',
    featuresHeading: '你能得到什么',
    startHeading: '在公共 hub 上开始',
    startNote: ['还需要在那台机器上装好并登录 ', '。运行 anycon agents 可以列出 daemon 找到的 agent。'],
    selfHost: '想用自己的 hub？自建',
    securityHeading: '端到端加密，有一个前提',
    securityBody: '会话历史留在你的机器上。你的设备和 daemon 之间是 Noise 端到端加密，hub 转发密文、看到元数据：哪台设备和哪台设备通信、什么时候、多少字节。',
    securityLink: '加密是怎么做的',
    faqHeading: '常见问题',
    allAgents: '全部支持的 agent',
    claudeCode: {
      name: 'Claude Code',
      metaTitle: '在手机上驱动 Claude Code — Anycon',
      metaDescription: '让 Claude Code 在你自己的机器上一直跑，在手机浏览器里答复它的权限请求。手机上什么都不用装。开源、可自建、端到端加密。',
      title: '离开工位，Claude Code 照样干活。',
      titleAccent: '在手机上答复它。',
      lead: 'Claude Code 跑在你的 Mac mini、工作站或服务器上，用的是你真实的代码仓库。它停下来问能不能执行某条命令时，在手机上打开一个网页，看看它做了什么，点「允许」。手机上什么都不用装。',
      shotAlt: 'Anycon Web UI 里的一个 Claude Code 会话：左边是项目树，右边是对话，带内联 diff 和已批准的工具调用',
      features: [
        {
          title: '还是你在用的那个 Claude Code',
          body: 'Anycon 运行那台机器上已经安装并登录好的 Claude Code，走原生 adapter（双向 stream-json），模型列表直接来自 Claude Code。Anycon 不转卖 token。',
        },
        { title: '在任何设备上审批', body: '权限请求会出现在每一台已配对的设备上，哪台在手边就在哪台上答复：手机、笔记本上的浏览器，或者跑着 anycon new 的终端。' },
        { title: 'Claude Code 自己的选项', body: '每个会话可以选模型、思考等级和权限模式，还可以打开 Claude in Chrome、advisor 模型，或者禁止写项目以外的文件。' },
        {
          title: '子 agent 和后台任务',
          body: 'workflow、后台子 agent 和后台命令都显示成任务，带着每个 agent 的状态、token 和最近一次工具调用。Claude Code 报告了套餐的 5 小时和每周额度时，会话面板会显示用了多少。',
        },
      ],
      faq: [
        {
          q: 'Claude Code 能用那台机器上的浏览器吗？',
          a: '能，打开会话选项 Claude in Chrome。claude 进程会带 --chrome 启动，通过 Claude in Chrome 扩展使用那台机器上的 Chrome，用的是那里已经登录的账号。需要先装好并连上这个扩展。',
        },
        {
          q: '能不让它写项目以外的文件吗？',
          a: '能。打开禁止写项目以外文件的会话选项（block_outside_writes）后，Write、Edit、NotebookEdit 在任何权限模式下都拒绝写会话工作目录以外的路径；shell 命令不在此列。需要 Claude Code 2.1.314 及以上。',
        },
        {
          q: '我的代码会经过 hub 吗？',
          a: '会话历史留在你的机器上。你的设备和 daemon 之间是 Noise 端到端加密，hub 转发密文、看到元数据。唯一的前提：Web UI 的代码由 hub 下发，用它就是信任那个 hub 的运营者。敏感的工作请自建 hub，或者用 CLI / SDK。',
        },
        { q: 'Claude Code 还会把提示发给它的模型服务商吗？', a: '会。你机器上的 Claude Code 照样把提示和上下文发给它的模型服务商，和不用 Anycon 时一样。Anycon 不改变这一点。' },
        { q: '需要公网 IP、VPN 或端口转发吗？', a: '不需要。你机器上的 daemon 主动连 hub，你的浏览器在那里和它会合。' },
        {
          q: '手机上要装 App 吗？',
          a: '不用。Web UI 就是完整的客户端：任何现代浏览器里的一个网页。想要图标和推送通知，就把它添加到主屏幕。iOS 上只有加到主屏幕的网页应用才收得到推送。',
        },
        {
          q: '要花钱吗？',
          a: 'Anycon 以 Apache-2.0 开源，你可以自己跑 hub。hub.anycon.ai 上的公共 hub 有免费套餐：每个账号一个节点（一台运行 daemon 的机器），最多 10 台设备（含这个节点）。',
        },
        { q: 'Anycon 是沙箱吗？', a: '不是。Anycon 不加任何隔离：agent 以你的用户身份跑在你的机器上，它能做什么由它自己的权限设置决定。' },
      ],
    },
    codex: {
      name: 'Codex',
      metaTitle: '在手机上驱动 Codex — Anycon',
      metaDescription: '让 Codex CLI 在你自己的机器上一直跑，在手机浏览器里答复它的审批请求。手机上什么都不用装。开源、可自建、端到端加密。',
      title: '离开工位，Codex 照样干活。',
      titleAccent: '在手机上答复它。',
      lead: 'Codex CLI 跑在你的 Mac mini、工作站或服务器上，用的是你真实的代码仓库。它停下来请求批准时，在手机上打开一个网页，看看它做了什么，点「允许」。手机上什么都不用装。',
      shotAlt: 'Anycon Web UI 里一个会话的「改动」标签：agent 在自己分支上改了哪些文件，以及其中一个文件的 diff',
      features: [
        {
          title: '还是你在用的那个 Codex',
          body: 'Anycon 运行那台机器上已经安装并登录好的 Codex CLI，走基于 codex app-server 的原生 adapter（需要 codex-cli 0.157.0 及以上）。Anycon 不转卖 token。',
        },
        { title: 'Codex 自己的审批选项', body: '审批请求会出现在每一台已配对的设备上。MCP 工具调用的审批给的是 Codex 自己的选项：这一次、本会话、总是，或者拒绝。' },
        {
          title: '干活时插话',
          body: 'Codex 正在干活时发一条消息，它会并进正在进行的这一轮。如果在 Codex 读到之前取消了这一轮，Anycon 会把这条消息标成「可能没送达」，而不是再发一遍。',
        },
        {
          title: '子 agent 和套餐额度',
          body: 'Codex 的子 agent 显示在发起它的那次调用下面，带着状态、token、最近一次工具调用和结果。Codex 报告了套餐的 5 小时和每周额度时，会话面板会显示用了多少。',
        },
      ],
      faq: [
        { q: '支持哪些 Codex 版本？', a: 'codex-cli 0.157.0 及以上。Anycon 通过 codex app-server 和它通信。' },
        {
          q: '自定义的 model_provider 能用吗？',
          a: '能。~/.codex/config.toml 里设的模型即使不在 Codex 的模型列表里，也会作为选项出现。Codex 0.168 及以上，每个会话一直用它开始时的服务商，切换 model_provider 只影响新会话。',
        },
        {
          q: '我的代码会经过 hub 吗？',
          a: '会话历史留在你的机器上。你的设备和 daemon 之间是 Noise 端到端加密，hub 转发密文、看到元数据。唯一的前提：Web UI 的代码由 hub 下发，用它就是信任那个 hub 的运营者。敏感的工作请自建 hub，或者用 CLI / SDK。',
        },
        { q: 'Codex 还会把提示发给它的模型服务商吗？', a: '会。你机器上的 Codex CLI 照样把提示和上下文发给它的模型服务商，和不用 Anycon 时一样。Anycon 不改变这一点。' },
        { q: '需要公网 IP、VPN 或端口转发吗？', a: '不需要。你机器上的 daemon 主动连 hub，你的浏览器在那里和它会合。' },
        {
          q: '手机上要装 App 吗？',
          a: '不用。Web UI 就是完整的客户端：任何现代浏览器里的一个网页。想要图标和推送通知，就把它添加到主屏幕。iOS 上只有加到主屏幕的网页应用才收得到推送。',
        },
        {
          q: '要花钱吗？',
          a: 'Anycon 以 Apache-2.0 开源，你可以自己跑 hub。hub.anycon.ai 上的公共 hub 有免费套餐：每个账号一个节点（一台运行 daemon 的机器），最多 10 台设备（含这个节点）。',
        },
        { q: 'Anycon 是沙箱吗？', a: '不是。Anycon 不加任何隔离：agent 以你的用户身份跑在你的机器上，它能做什么由它自己的权限设置决定。' },
      ],
    },
    antigravity: {
      name: 'Antigravity CLI',
      metaTitle: '在手机上驱动 Antigravity CLI — Anycon',
      metaDescription: '让 Antigravity CLI 在你自己的机器上一直跑，在手机浏览器里答复它的审批请求。Anycon 0.4.6 起原生支持。手机上什么都不用装。开源、可自建、端到端加密。',
      title: '离开工位，Antigravity CLI 照样干活。',
      titleAccent: '在手机上答复它。',
      lead: 'Antigravity CLI 跑在你的 Mac mini、工作站或服务器上，用的是你真实的代码仓库；Anycon 从 0.4.6 起原生支持它。它停下来请求批准时，在手机上打开一个网页，看看它做了什么，点「允许」。手机上什么都不用装。',
      shotAlt: 'Anycon Web UI 里的一个会话，打开了预览面板，显示 agent 启动的 dev server 提供的页面',
      features: [
        {
          title: '原生支持，走 agy acp',
          body: 'Anycon 运行那台机器上已经安装并登录好的 agy，走为它的 ACP 模式（agy acp）做的原生 profile。设置写在 daemon 配置的 [agents.antigravity] 下。Anycon 不转卖 token。',
        },
        { title: '审批、模型和思考强度', body: '在任何一台已配对的设备上答复审批。每个会话单独选模型、思考强度和模式，选项都来自 Antigravity 自己。' },
        { title: '干活时插话', body: '它正在干活时发一条消息，Antigravity 会把它并进正在进行的这一轮。有审批或提问在等你时发的消息，排到下一轮。' },
        { title: 'token 用量和自行唤醒', body: '每一轮都报告 token 用量。Antigravity 为了收尾后台工作自己醒来时，它的回复也会出现在会话里。' },
      ],
      faq: [
        {
          q: '怎么安装和登录？',
          a: '在那台机器上安装 Antigravity CLI（macOS 和 Linux：curl -fsSL https://antigravity.google/cli/install.sh | bash；Windows：irm https://antigravity.google/cli/install.ps1 | iex），然后运行一次 agy 或 agy acp --login 登录。用 API key 登录时读取 GEMINI_API_KEY。运行 anycon agents 可以确认 daemon 找到了它。',
        },
        {
          q: '我之前用 Gemini CLI，要换吗？',
          a: 'Gemini CLI 仍然可以通过 Anycon 的 ACP adapter 使用，但它的个人用户已在 2026 年 6 月 18 日迁到 Antigravity CLI。Antigravity 用的是 Anycon 的原生 profile：可以在干活时插话、每轮报告 token 用量，CLI 支持时还能把你的规则写进系统提示。',
        },
        { q: '有「不 push、不开 PR」选项吗？', a: '没有。Anycon 没找到通过 agy acp 挡住 git push 的办法，所以 Antigravity 不提供这个选项。目前只有 Claude Code 有。' },
        {
          q: '我的代码会经过 hub 吗？',
          a: '会话历史留在你的机器上。你的设备和 daemon 之间是 Noise 端到端加密，hub 转发密文、看到元数据。唯一的前提：Web UI 的代码由 hub 下发，用它就是信任那个 hub 的运营者。敏感的工作请自建 hub，或者用 CLI / SDK。',
        },
        { q: 'Antigravity 还会把提示发给它的模型服务商吗？', a: '会。你机器上的 Antigravity CLI 照样把提示和上下文发给它的模型服务商，和不用 Anycon 时一样。Anycon 不改变这一点。' },
        { q: '需要公网 IP、VPN 或端口转发吗？', a: '不需要。你机器上的 daemon 主动连 hub，你的浏览器在那里和它会合。' },
        {
          q: '手机上要装 App 吗？',
          a: '不用。Web UI 就是完整的客户端：任何现代浏览器里的一个网页。想要图标和推送通知，就把它添加到主屏幕。iOS 上只有加到主屏幕的网页应用才收得到推送。',
        },
        {
          q: '要花钱吗？',
          a: 'Anycon 以 Apache-2.0 开源，你可以自己跑 hub。hub.anycon.ai 上的公共 hub 有免费套餐：每个账号一个节点（一台运行 daemon 的机器），最多 10 台设备（含这个节点）。',
        },
        { q: 'Anycon 是沙箱吗？', a: '不是。Anycon 不加任何隔离：agent 以你的用户身份跑在你的机器上，它能做什么由它自己的权限设置决定。' },
      ],
    },
  },
  agentList: {
    metaTitle: '支持的 agent — Anycon',
    metaDescription:
      'Claude Code、Codex、Antigravity CLI 走原生 adapter；OpenCode、Gemini CLI、Goose、Kimi Code、Qwen Code、Cursor、GitHub Copilot、Pi 以及其他 ACP agent 走 ACP adapter。都能在手机浏览器里驱动。',
    eyebrow: '支持的 agent',
    title: '你机器上的每个 agent，',
    titleAccent: '都在同一个页面里。',
    lead: '只要 agent 在你的机器上装好并登录了，Anycon 就能运行它。Claude Code、Codex 和 Antigravity CLI 有原生 adapter，能控制的最多；所有说 Agent Client Protocol（ACP）的 agent 共用一个 adapter。',
    shotAlt: 'Anycon 的待处理页：一条等待批准的命令，带「允许」和「拒绝」按钮，旁边是一项已完成、等待验收的待办',
    tableHeading: 'Anycon 现在能运行的 agent',
    cols: { agent: 'Agent', how: 'Adapter', command: '命令', notes: '说明' },
    native: '原生',
    acp: 'ACP',
    details: '详情',
    notes: {
      codex: 'codex-cli 0.157.0 及以上',
      gemini: '个人用户已在 2026 年 6 月 18 日迁到 Antigravity CLI',
      pi: '需要自己安装 pi-acp：npm i -g pi-acp',
      other: '任何说 ACP 的 agent',
    },
    compareHeading: '原生和 ACP 对照',
    compareLead: '原生 adapter 能用到每个 agent 更多的控制项；ACP agent 有共同的那一套：会话、审批，以及 agent 自己提供的选项。',
    otherAcp: '其他 ACP agent',
    rows: [
      { label: '在任何已配对设备上审批', cells: ['yes', 'yes', 'yes', 'yes'] },
      { label: '每个会话选模型、思考等级和模式', cells: ['yes', 'yes', 'yes', 'agent 提供时'] },
      { label: '干活时插话', cells: ['排到下一轮', 'yes', 'yes', 'no'] },
      { label: '你写的规则写进系统提示', cells: ['yes', 'yes', 'CLI 支持时', 'no'] },
      { label: '「不 push、不开 PR」选项', cells: ['yes', 'no', 'no', 'no'] },
    ],
    yes: '支持',
    no: '不支持',
    addHeading: '接入任意 ACP agent',
    addBody: '把以 ACP 模式启动这个 agent 的命令告诉 Anycon。命令必须已经在 daemon 的 PATH 里：Anycon 从不用 npx 或 uvx 下载 agent。先在那台机器上用 agent 自己的 CLI 登录好，Anycon 不替你登录。',
    addCode: `anycon config set agents.acp.<name>.command "<command>"
anycon agents    # 列出 daemon 找到的 agent`,
    offNote: '装好的 agent 会被自动发现。要关掉某一个，运行 anycon config set agents.<id>.enabled false（通用 ACP agent 用 agents.acp.<id>.enabled）。',
  },
  footer: {
    docs: '文档',
    github: 'GitHub',
    changelog: '更新日志',
    releases: '发布',
    security: '安全',
    privacy: '隐私政策',
    terms: '服务条款',
    license: 'Apache-2.0',
  },
  docs: {
    titleSuffix: 'Anycon 文档',
    home: '文档',
    menu: '目录',
    onThisPage: '本页内容',
    previous: '上一页',
    next: '下一页',
    edit: '在 GitHub 上编辑这一页',
    copy: '复制',
    copied: '已复制',
    groups: {
      start: '开始',
      devices: '设备',
      work: '和 agent 一起工作',
      automation: '终端与脚本',
      selfHost: '自建 hub',
      reference: '参考',
    },
  },
  notFound: {
    title: '页面不存在 · Anycon',
    code: '404',
    heading: '找不到这个页面。',
    body: '链接可能有误，或者页面已经搬走。回首页看看，或者去读文档。',
    home: '回到首页',
    docs: '阅读文档',
  },
  legal: {
    updated: '最后更新：',
    translationNote: '本页是英文版的中文译本，仅供参考；两者不一致时以英文版为准。',
    privacy: {
      title: '隐私政策',
      description: 'anycon.ai 公共 hub（hub.anycon.ai）和 anycon.ai 网站处理哪些个人数据、为什么、保留多久。',
    },
    terms: {
      title: '服务条款',
      description: '使用 anycon.ai 公共 hub（hub.anycon.ai）的条款。',
    },
  },
}

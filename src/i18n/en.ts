// 英文文案（默认语言）。zh.ts 的 key 必须和这里一致，由 Dict 类型保证。
export const en = {
  lang: 'en',
  htmlLang: 'en',
  otherLang: { label: '简体中文' },
  meta: {
    title: 'Anycon — Run coding agents on your own machine. Talk to them from anywhere.',
    description:
      'Anycon connects the machine that runs your AI coding agents to a small relay called the hub, so you can drive Claude Code, Codex, and other coding agents from a browser, your phone, a terminal, or a script. Try it on the public hub at hub.anycon.ai or self-host your own. End-to-end encrypted, open source.',
  },
  nav: { docs: 'Docs', github: 'GitHub', publicHub: 'Public hub', security: 'Security', install: 'Install' },
  hero: {
    title: 'Run coding agents on your own machine.',
    titleAccent: 'Talk to them from anywhere.',
    lead:
      'Anycon connects the machine that runs your AI agents (a Mac mini at home, a workstation, a server) to a small relay called the hub. Drive those agents from a browser, your phone, a terminal, or a script. The machine dials out, so you need no public IP, no VPN, and no port forwarding.',
    primary: 'Try the public hub',
    secondary: 'Self-host',
    tertiary: 'View on GitHub',
    status: 'v0.4 · Apache-2.0 · Claude Code, Codex, Antigravity, and ACP agents supported',
    whatsNew: 'What’s new',
  },
  // 首屏的产品演示。界面上的固定文字照抄 Web UI 的英文文案；agent 给的文字（工具标题、权限选项、模式名）在 Web UI 里
  // 也不翻译。反引号包住的是行内代码，**…** 是粗体。
  demo: {
    label: 'Anycon in action',
    tabs: { sessions: 'Sessions', approvals: 'Approvals', changes: 'Changes', cli: 'CLI' },
    // 给读屏软件的场景说明：动画本身对读屏隐藏
    summaries: {
      sessions:
        'In the Web UI, you ask the agent on your mac-mini to add rate limiting to an API. The session starts in its own git worktree; the agent reads the code, edits four files, runs the tests, and reports back.',
      approvals:
        'The agent asks to run a command. The request shows up in the browser and as a notification on your phone. You allow it from the phone, and the session continues on both screens.',
      changes:
        'The Changes view shows what the session changed against main, with a diff for each file. Ask agent to commit sends the agent a commit request, and the branch ends up one commit ahead.',
      cli: 'From a terminal on another computer, the anycon CLI starts a session in the data-pipeline project and streams the tool calls and the answer.',
    },
    ui: {
      inbox: 'Inbox',
      todos: 'To-dos',
      chat: 'Chat',
      changes: 'Changes',
      preview: 'Preview',
      running: 'Running',
      idle: 'Idle',
      needsApproval: 'Needs approval',
      online: 'Online',
      newSession: 'New session',
      heading: 'What should we do in api-gateway?',
      placeholder: 'Message the agent…',
      placeholderProject: 'What should the agent do in api-gateway?',
      more: 'More',
      notify: 'Notify when done',
      thought: 'Thought for 2 s',
      waiting: 'Waiting',
      cwd: 'in',
      details: 'Details',
      note: 'Optional note for the agent (used with options that accept one)',
      record: 'Record as a rule',
      approvalBanner: 'Waiting for approval: Run command',
      review: 'Review',
      notPushed: 'Not pushed yet',
      syncBase: 'Sync base',
      commit: 'Ask agent to commit',
      createPr: 'Create PR',
      againstMain: 'Against main',
      uncommittedView: 'Uncommitted',
      modified: 'Modified',
      untracked: 'Untracked',
      added: 'Added',
      uncommitted: '4 uncommitted',
      ahead: '1 ahead',
      now: 'now',
      // 左栏底部的 Twin 入口：名字和它现在的状态，照抄 Web UI
      twin: 'Twin',
      twinStatus: '0 working · 0 waiting for you · On',
    },
    // 侧栏里各项目已有的会话
    sidebar: {
      billing: 'The unit tests fail on main. Find out why and fix it.',
      pipeline: 'Which jobs run every night, and in what order?',
      storefront: 'Start the dev server in the background',
      docs: 'Tighten the wording of the getting-started guide',
    },
    sessions: {
      prompt: 'Add per-key rate limiting to POST /orders: 10 requests a minute.',
      // 分支名由 daemon 从提示词里前四个英文单词生成
      branch: 'anycon/add-per-key-rate',
      started: 'Started in worktree anycon/add-per-key-rate (based on main)',
      read: 'Read src/server.js',
      search: 'Search “rateLimit” → 0 results',
      test: 'Run the test suite',
      reply:
        'Added per-key rate limiting to `POST /orders`: 10 requests in any 60 seconds. The 11th gets `429` with a `Retry-After` header, and other keys are not affected. All 15 tests pass, 11 of them new. Nothing is committed yet; the changes are in the worktree on `anycon/add-per-key-rate`.',
      footer: 'Took 2m 21s · 4 files changed · claude-opus-5-5',
    },
    approvals: {
      branch: 'anycon/the-unit-tests-fail',
      started: 'Started in worktree anycon/the-unit-tests-fail (based on main)',
      list: 'List files and recent commit changes',
      inspect: 'Show last commit, sources, and run tests',
      cwd: '/Users/robin/anycon/billing-service/.anycon/worktrees/the-unit-tests-fail',
      // Web Push 通知：标题是「<会话标题> is waiting for your approval」，正文是节点名
      pushTitle: 'The unit tests fail on main. Find out why and fix it. is waiting for your approval',
      pushBody: 'On mac-mini',
      resolvedHere: 'Run command — Allowed by you (Allow)',
      resolvedElsewhere: 'Run command — Allowed by iPhone (Allow)',
      read: 'Read billing/invoices.py',
      rerun: 'Run the tests again',
      reply:
        'Found it: `invoice_total()` rounded every line before adding them up, so some totals were off by a cent. It now rounds once, at the end. All 24 tests pass.',
      footer: 'Took 1m 48s · 1 file changed · claude-opus-5-5',
    },
    changes: {
      // 「让 agent 提交」按钮发给 agent 的消息，和 Web UI 的 git.messages.commit 一致
      commitPrompt: 'Commit the current changes to branch anycon/add-per-key-rate. Write a commit message that summarizes what changed.',
      commitTool: 'Commit the changes',
      reply: 'Committed as `a1c9e42` on `anycon/add-per-key-rate`: “Add per-key rate limiting to POST /orders”.',
      footer: 'Took 14s · claude-opus-5-5',
    },
    cli: {
      prompt: 'Which jobs run every night, and in what order? Keep it short.',
      branch: 'anycon/which-jobs-run-every',
      // CLI 原样打印 agent 的 Markdown
      answer: [
        'Two jobs run every night, in this order:',
        '',
        '1. **`jobs/load_orders.py`** at 01:00. It loads yesterday’s orders from `exports/orders-YYYY-MM-DD.csv` into the warehouse.',
        '2. **`jobs/daily_sales.py`** at 02:30. It builds the daily sales table from the loaded orders.',
        '',
        'Nothing in the code makes the sales job wait for the load to finish; the order depends only on the 90-minute gap between their start times.',
      ],
    },
  },
  diagram: {
    machine: 'your machine',
    hub: 'hub',
    clients: 'clients',
    machineLines: ['anycon daemon', '├ Claude Code', '└ Codex, …'],
    hubLines: ['anycon-hub', 'relays ciphertext', 'sees metadata only'],
    clientLines: ['Web UI / PWA', 'anycon CLI', 'TypeScript SDK'],
    // 两段连接：用的协议，以及由哪一端发起
    pipes: {
      machine: { name: 'WebSocket', note: 'your machine dials out' },
      client: { name: 'HTTPS / WebSocket', note: 'the client connects' },
    },
    e2e: 'end-to-end encrypted (Noise)',
    // 动画里演示的一来一回
    prompt: 'run the tests',
    reply: '42 tests passed',
    encrypt: 'encrypt',
    decrypt: 'decrypt',
    devices: { machine: 'mac-mini', client: 'phone' },
    envelope: { from: 'from', to: 'to', size: 'size', body: 'body' },
    summary:
      'Animated diagram: a prompt typed on a client is encrypted on that client, relayed by the hub as ciphertext, and decrypted by the daemon on your machine. The agent’s reply travels back the same way. The hub reads only envelope metadata such as sender, recipient, and size.',
  },
  // 加密流程的四步动画。技术细节以主仓库 docs/protocol.md § 4 为准，改之前先对照
  security: {
    eyebrow: 'End-to-end encryption',
    heading: 'Four steps to an end-to-end encrypted session',
    lead: 'Say your agents run on a Mac mini at home, and you’re at the office with a MacBook. This is what happens before your first prompt reaches them. The hub relays the traffic: it routes ciphertext and sees metadata.',
    steps: [
      {
        title: 'Both ends dial out',
        body: 'The daemon on your Mac mini opens a WebSocket to the hub and keeps it open, and your MacBook connects to the hub the same way. Nothing has to reach in from outside, so neither end needs a public IP, a VPN, or port forwarding.',
        spec: ['outbound WebSocket'],
        summary:
          'Animation: the Mac mini sits in your home network and the MacBook in the office network. Each one opens an outbound connection to the hub, and both connections stay up. Connections from outside don’t get into either network, and none are needed.',
      },
      {
        title: 'Pair with a code the hub never gets',
        body: 'Your machine generates a 16-character pairing code, and you type it on the new device. The code is never sent to the hub. Both sides derive the pre-shared key from it with Argon2id; the hub only gets an ID derived from the code, so it can match the two sides.',
        spec: ['Argon2id · m = 64 MiB · t = 3'],
        summary:
          'Animation: anycon pair prints a code on the Mac mini, and you carry it to the MacBook yourself, past the hub. Both sides run Argon2id on it and get the same pre-shared key, which stays on each device. Each side sends the hub only a match ID derived from the code, and the hub pairs them up.',
      },
      {
        title: 'A handshake only the two ends can finish',
        body: 'The new device and the daemon exchange three Noise handshake messages through the hub. The pre-shared key is mixed in on the third, so without the code the handshake can’t complete; the default 16-character code holds up against offline guessing even by a malicious hub. After that, devices reconnect with Noise IK in one round trip.',
        spec: ['Noise_XXpsk3_25519_ChaChaPoly_BLAKE2s', 'reconnect: Noise_IK'],
        summary:
          'Animation: three handshake messages travel between the MacBook and the daemon on the Mac mini, and the hub only passes them on. The third one carries the pre-shared key. When it arrives, both ends hold the session keys and an encrypted channel opens.',
      },
      {
        title: 'Sealed on the wire, stored at home',
        body: 'Every message is encrypted with ChaCha20-Poly1305 before it leaves the device. The hub sees metadata: which device talks to which, when, and how many bytes. Session history is stored on your machine, never on the hub.',
        spec: ['ChaCha20-Poly1305'],
        summary:
          'Animation: a prompt sent from the MacBook at the office travels to the Mac mini at home as ciphertext through the hub, and is saved into the session history on the Mac mini. The reply travels back the same way. The hub shows only metadata.',
      },
    ],
    caveat: {
      title: 'The one big caveat',
      body: 'The Web UI’s code is served by the hub. A malicious or compromised hub could serve modified JavaScript and read keys and plaintext in your browser. Using the Web UI means trusting the operator of that hub. For sensitive use, self-host the hub, or use the CLI / SDK, whose code you install yourself.',
    },
    // 动画画面里的短标签
    viz: {
      home: 'home',
      office: 'office',
      laptop: 'macbook',
      dialsOut: 'dials out',
      daemon: 'anycon daemon',
      hub: 'hub',
      hubName: 'anycon-hub',
      online: 'online',
      newDevice: 'new device',
      pairCommand: '$ anycon pair',
      enterCode: 'pairing code',
      youType: 'you type it in',
      notViaHub: 'never via the hub',
      matchId: 'match ID',
      matched: 'matched',
      psk: 'PSK',
      sessionKeys: 'session keys',
      relayOnly: 'passes them on',
      history: 'session history',
      metadataOnly: 'metadata only',
      sessions: ['fix the flaky test', 'bump dependencies', 'add a dark theme', 'refactor sign-in'],
    },
  },
  why: {
    heading: 'Why Anycon',
    lead:
      'Vendor cloud agents run in the vendor’s sandbox: your repo is cloned into a container, dependencies are reinstalled, and your internal services are out of reach. Anycon keeps the agent on your machine, with your local databases, GPUs, credentials, and tools already in place, and gives you a remote line to it.',
    items: [
      {
        title: 'Self-host first',
        body: 'The hub is one container and one SQLite file, with no external services.',
      },
      {
        title: 'The hub only sees metadata',
        body: 'Session history lives on your machine. Clients and the daemon talk over end-to-end encrypted Noise sessions. The hub routes ciphertext and sees metadata.',
      },
      {
        title: 'Agent-agnostic',
        body: 'Claude Code, Codex, and Antigravity CLI work through native adapters. OpenCode, Goose, Cursor, GitHub Copilot, and other agents that speak the Agent Client Protocol work through the ACP adapter. More can be added through the adapter interface.',
      },
      {
        title: 'Folders are projects',
        body: 'Every folder in the workspace directory is a project. Create, clone, or link existing directories from any client.',
      },
      {
        title: 'A real coding workflow',
        body: 'Each session can get its own git worktree and branch. Review diffs, sync with the base branch, approve permission requests, let the agent commit and open PRs.',
      },
      {
        title: 'Protocol first',
        body: 'The Web UI, CLI, and SDK all use the same public protocol.',
      },
    ],
    // 六张卡片上方小动画里的短标签。哪张卡配哪段动画见 Home.astro
    viz: {
      container: '1 container',
      oneFile: '1 file',
      hubView: 'what the hub reads',
      daemon: 'anycon daemon',
      daemonShort: 'daemon',
      project: 'project',
      permission: 'permission request',
      allow: 'Allow',
      deny: 'Deny',
      allowed: 'allowed',
      prOpened: 'PR opened',
      worktree: 'worktree',
      protocol: 'one protocol',
      clients: ['Web UI', 'CLI', 'SDK'],
    },
  },
  tradeoffs: {
    heading: 'The trade-offs, stated plainly',
    items: [
      'No isolation. Agents run as your user on your machine. Workspace boundaries rely on the agent’s own permission prompts, not an OS sandbox.',
      'Your machine has to stay on, and keeping it online and backed up is up to you.',
      'The model API still sees your context. The Claude Code on your machine still sends prompts to its provider. Anycon doesn’t change that.',
    ],
    notInScope: 'Not in scope: terminals and remote shells, editors, plaintext reverse-proxying of dev servers through the hub (previews use their own end-to-end encrypted tunnel), issue tracking, team collaboration.',
  },
  tryPublic: {
    heading: 'Try it on the public hub',
    lead: 'No server to set up: the public hub at hub.anycon.ai is open for sign-ups. You only install the daemon on the machine that runs your agents.',
    steps: [
      {
        title: 'Sign in',
        body: 'Open hub.anycon.ai and sign in with your email address. We send you a one-time code, and your first sign-in creates your account.',
        code: null,
      },
      {
        title: 'Install the daemon and start pairing',
        body: 'On the machine that runs your agents. The hub’s setup page shows the same commands for your platform.',
        code: `curl -fsSL https://github.com/anycon-ai/anycon/releases/latest/download/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"    # ~/.local/bin may not be on PATH yet
anycon init --hub https://hub.anycon.ai --workspace ~/anycon --name mac-mini --yes
anycon service install    # runs the daemon in the background and at login
anycon pair               # prints a 16-character code and a pairing link`,
      },
      {
        title: 'Enter the code',
        body: 'Back in the browser, enter the pairing code or open the pairing link. Every folder under ~/anycon/ is now a project you can work in from anywhere. Pair your phone and other browsers the same way.',
        code: null,
      },
    ],
    plan: 'Free plan: one node (a machine running the daemon) per account, up to 10 devices including that node.',
    open: 'Open hub.anycon.ai',
    guide: 'Step-by-step guide',
    // 「创建账号即同意」这句拆成三段，中间两处换成链接
    agree: ['By creating an account you agree to the ', ' and have read the ', '.'],
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
  },
  quickstart: {
    heading: 'Self-host a hub',
    lead: 'You need Docker for the hub. The anycon binary (daemon and CLI in one) runs on macOS, Linux, and Windows; the deployment guide has the Windows installer.',
    steps: [
      {
        title: 'Run a hub',
        body: 'On the same machine as the agents, or anywhere both sides can reach. TLS and your domain are handled by your reverse proxy.',
        code: `docker run -d --name anycon-hub -p 8900:8900 -v anycon-data:/data \\
  -e ANYCON_PUBLIC_URL=https://hub.example.com ghcr.io/anycon-ai/hub:latest
docker logs anycon-hub    # prints a one-time admin token on first start`,
      },
      {
        title: 'Install and pair the daemon',
        body: 'On the machine that runs your agents.',
        code: `curl -fsSL https://github.com/anycon-ai/anycon/releases/latest/download/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"    # ~/.local/bin may not be on PATH yet
anycon init --hub https://hub.example.com --workspace ~/anycon --name mac-mini --yes
anycon daemon             # or: anycon service install
anycon pair               # prints a 16-character code and a pairing link`,
      },
      {
        title: 'Open the hub in a browser',
        body: 'Sign in with the admin token and enter the pairing code. Every folder under ~/anycon/ is now a project you can work in from anywhere.',
        code: null,
      },
    ],
    docsLink: 'Self-hosting guide',
  },
  clients: {
    heading: 'Four clients, one protocol',
    items: [
      {
        title: 'Web UI',
        body: 'Served by the hub and installable as a PWA. Streaming Markdown, tool-call rendering, diffs, permission approvals, per-session worktrees, file attachments, dev server previews, full-text search, a read-only file browser, Web Push. English and Chinese.',
      },
      {
        title: 'CLI',
        body: 'Create sessions and stream output from any terminal. Answer permission requests inline.',
      },
      {
        title: 'TypeScript SDK',
        body: 'Pair once, then connect to a node and drive sessions from scripts and CI.',
      },
      {
        title: 'MCP server',
        body: 'anycon mcp runs an MCP server on stdio, so another agent can list, read, search, and drive the sessions on your node. It has no tool to approve permission requests; those stay with you.',
      },
    ],
    cliCode: `anycon connect https://hub.example.com --code 7K3P-Q2MX-4FWD-H8RT
anycon new --project my-app "run the tests and fix whatever fails"`,
  },
  privacy: {
    heading: 'Privacy model',
    items: [
      'Session history is stored on your machine (the daemon), never on the hub.',
      'The daemon and every client talk over Noise end-to-end encryption. The hub sees metadata: which device talks to which, when, and how many bytes, plus account-level data like device names and account identifiers.',
      'The Web UI’s code is served by the hub. A malicious or compromised hub could serve modified JavaScript and read keys and plaintext in your browser. Using the Web UI means trusting the operator of that hub. For sensitive use, self-host the hub, or use the CLI / SDK, whose code you install yourself.',
      'Pairing codes are generated on the daemon and never sent to the hub. Both sides derive the pre-shared key from the code with Argon2id.',
      'Dev server previews run on a separate domain and travel through their own Noise tunnel to the daemon. The hub sees that a preview is open and how much traffic it carries, not the pages. The preview loader is also served by the hub, so the same trust caveat as the Web UI applies.',
      'Anycon is not a sandbox.',
    ],
    link: 'Full threat model and security policy',
  },
  publicHub: {
    heading: 'Public hub',
    badge: 'Open',
    body:
      'hub.anycon.ai runs the same open-source release as every self-hosted hub, so you can try Anycon before hosting your own. Self-hosting remains the recommended way to use Anycon for anything sensitive: the Web UI’s code is served by the hub, so using it on the public hub means trusting its operator. On the public hub, use the CLI or SDK for sensitive work.',
    link: 'Open hub.anycon.ai',
  },
  // 页尾的主按钮横幅，首页和 agent 页共用
  cta: {
    heading: 'Leave your desk. Your agents keep working.',
    body: 'Install the daemon on the machine that runs your agents, pair your phone, and answer the next permission request from wherever you are.',
  },
  // 按 agent 的落地页（/claude-code、/codex、/antigravity）。说法以主仓库 README、CHANGELOG 和 docs/spec/daemon.md 为准；
  // 每页的前几条卖点和问答写只属于这个 agent 的内容，免得几页只换了名字
  agents: {
    eyebrow: 'Anycon for',
    featuresHeading: 'What you get',
    startHeading: 'Get started on the public hub',
    // 「还需要装好并登录 <agent>」拆成两段，中间是 agent 名
    startNote: ['You also need ', ' installed and signed in on that machine. Run anycon agents to list the agents the daemon found.'],
    selfHost: 'Prefer your own hub? Self-host it',
    securityHeading: 'End-to-end encrypted, with one caveat',
    securityBody:
      'Session history stays on your machine. Your devices and the daemon talk over Noise end-to-end encryption, and the hub routes ciphertext and sees metadata: which device talks to which, when, and how many bytes.',
    securityLink: 'How the encryption works',
    faqHeading: 'Questions',
    allAgents: 'All supported agents',
    claudeCode: {
      name: 'Claude Code',
      metaTitle: 'Run Claude Code from your phone — Anycon',
      metaDescription:
        'Keep Claude Code running on your own machine and answer its permission requests from a phone browser. Nothing to install on the phone. Open source, self-hostable, end-to-end encrypted.',
      title: 'Claude Code keeps working when you leave your desk.',
      titleAccent: 'Answer it from your phone.',
      lead: 'Claude Code runs on your Mac mini, workstation, or server, in your real checkouts. When it stops to ask whether it may run a command, open a web page on your phone, read what it did, and tap Allow. There is nothing to install on the phone.',
      shotAlt: 'A Claude Code session in the Anycon Web UI: the project tree on the left, and the conversation with an inline diff and approved tool calls',
      features: [
        {
          title: 'The Claude Code you already use',
          body: 'Anycon runs the Claude Code that is installed and signed in on that machine, through a native adapter (bidirectional stream-json). The model list comes from Claude Code itself. Anycon doesn’t resell tokens.',
        },
        {
          title: 'Approve from any device',
          body: 'A permission request shows up on every paired device. Answer it on whichever one is in your hand: your phone, a laptop browser, or a terminal running anycon new.',
        },
        {
          title: 'Claude Code’s own options',
          body: 'Per session, pick the model, reasoning level, and permission mode, and turn on Claude in Chrome, an advisor model, or a block on file writes outside the project.',
        },
        {
          title: 'Subagents and background work',
          body: 'Workflows, background subagents, and background commands show up as tasks, with each agent’s state, tokens, and last tool. When Claude Code reports your plan’s 5-hour and weekly windows, the session panel shows how much is used.',
        },
      ],
      faq: [
        {
          q: 'Can Claude Code use a browser on that machine?',
          a: 'Yes, with the Claude in Chrome session option. The claude process then starts with --chrome and can use the Chrome browser on that machine through the Claude in Chrome extension, with the accounts signed in there. The extension has to be installed and connected.',
        },
        {
          q: 'Can I keep it from writing outside the project?',
          a: 'Yes. Turn on the session option that blocks file writes outside the project (block_outside_writes). Write, Edit, and NotebookEdit then refuse paths outside the session’s working directory in every permission mode. Shell commands are not covered. It needs Claude Code 2.1.314 or later.',
        },
        {
          q: 'Does my code go through the hub?',
          a: 'Session history stays on your machine. Your devices and the daemon talk over Noise end-to-end encryption; the hub routes ciphertext and sees metadata. The one caveat: the Web UI’s code is served by the hub, so using it means trusting that hub’s operator. For sensitive work, self-host the hub or use the CLI / SDK.',
        },
        {
          q: 'Does Claude Code still send my prompts to its provider?',
          a: 'Yes. The Claude Code on your machine still sends prompts and context to its model provider, as it does without Anycon. Anycon doesn’t change that.',
        },
        {
          q: 'Do I need a public IP, a VPN, or port forwarding?',
          a: 'No. The daemon on your machine dials out to the hub, and your browser meets it there.',
        },
        {
          q: 'Do I need an app on my phone?',
          a: 'No. The Web UI is the whole client: a page in any modern browser. Add it to the home screen if you want an icon and push notifications. On iOS, push notifications only reach web apps on the home screen.',
        },
        {
          q: 'What does it cost?',
          a: 'Anycon is open source under Apache-2.0, and you can run your own hub. The public hub at hub.anycon.ai has a free plan: one node (a machine running the daemon) per account, up to 10 devices including that node.',
        },
        {
          q: 'Is Anycon a sandbox?',
          a: 'No. Anycon adds no isolation: the agent runs as your user on your machine, and what it may do is governed by its own permission settings.',
        },
      ],
    },
    codex: {
      name: 'Codex',
      metaTitle: 'Run Codex from your phone — Anycon',
      metaDescription:
        'Keep the Codex CLI running on your own machine and answer its approval requests from a phone browser. Nothing to install on the phone. Open source, self-hostable, end-to-end encrypted.',
      title: 'Codex keeps working when you leave your desk.',
      titleAccent: 'Answer it from your phone.',
      lead: 'The Codex CLI runs on your Mac mini, workstation, or server, in your real checkouts. When it stops to ask for approval, open a web page on your phone, read what it did, and tap Allow. There is nothing to install on the phone.',
      shotAlt: 'The Changes tab of a session in the Anycon Web UI, showing the files the agent changed on its branch and the diff of one of them',
      features: [
        {
          title: 'The Codex you already use',
          body: 'Anycon runs the Codex CLI that is installed and signed in on that machine, through a native adapter on codex app-server (codex-cli 0.157.0 or newer). Anycon doesn’t resell tokens.',
        },
        {
          title: 'Codex’s own approval choices',
          body: 'An approval request shows up on every paired device. For MCP tool calls you get Codex’s own choices: this time, this session, always, or deny.',
        },
        {
          title: 'Steer it mid-turn',
          body: 'Send a message while Codex is working and it joins the running turn. If you cancel before Codex has read it, Anycon marks the message as possibly not delivered instead of sending it twice.',
        },
        {
          title: 'Sub-agents and plan limits',
          body: 'A Codex sub-agent shows up under the call that started it, with its state, tokens, last tool, and result. When Codex reports your plan’s 5-hour and weekly windows, the session panel shows how much is used.',
        },
      ],
      faq: [
        {
          q: 'Which Codex versions work?',
          a: 'codex-cli 0.157.0 or newer. Anycon talks to it through codex app-server.',
        },
        {
          q: 'Does it work with a custom model_provider?',
          a: 'Yes. The model set in ~/.codex/config.toml shows up as an option even when Codex’s model list leaves it out. With Codex 0.168 and later, each conversation keeps the provider it started with, so switching model_provider only affects new sessions.',
        },
        {
          q: 'Does my code go through the hub?',
          a: 'Session history stays on your machine. Your devices and the daemon talk over Noise end-to-end encryption; the hub routes ciphertext and sees metadata. The one caveat: the Web UI’s code is served by the hub, so using it means trusting that hub’s operator. For sensitive work, self-host the hub or use the CLI / SDK.',
        },
        {
          q: 'Does Codex still send my prompts to its provider?',
          a: 'Yes. The Codex CLI on your machine still sends prompts and context to its model provider, as it does without Anycon. Anycon doesn’t change that.',
        },
        {
          q: 'Do I need a public IP, a VPN, or port forwarding?',
          a: 'No. The daemon on your machine dials out to the hub, and your browser meets it there.',
        },
        {
          q: 'Do I need an app on my phone?',
          a: 'No. The Web UI is the whole client: a page in any modern browser. Add it to the home screen if you want an icon and push notifications. On iOS, push notifications only reach web apps on the home screen.',
        },
        {
          q: 'What does it cost?',
          a: 'Anycon is open source under Apache-2.0, and you can run your own hub. The public hub at hub.anycon.ai has a free plan: one node (a machine running the daemon) per account, up to 10 devices including that node.',
        },
        {
          q: 'Is Anycon a sandbox?',
          a: 'No. Anycon adds no isolation: the agent runs as your user on your machine, and what it may do is governed by its own permission settings.',
        },
      ],
    },
    antigravity: {
      name: 'Antigravity CLI',
      metaTitle: 'Run Antigravity CLI from your phone — Anycon',
      metaDescription:
        'Keep Antigravity CLI running on your own machine and answer its approval requests from a phone browser. Native support since Anycon 0.4.6. Nothing to install on the phone. Open source, self-hostable, end-to-end encrypted.',
      title: 'Antigravity CLI keeps working when you leave your desk.',
      titleAccent: 'Answer it from your phone.',
      lead: 'Antigravity CLI runs on your Mac mini, workstation, or server, in your real checkouts, and Anycon supports it natively since 0.4.6. When it stops to ask for approval, open a web page on your phone, read what it did, and tap Allow. There is nothing to install on the phone.',
      shotAlt: 'A session in the Anycon Web UI with the preview panel open, showing the page served by the dev server the agent started',
      features: [
        {
          title: 'Native, over agy acp',
          body: 'Anycon runs the agy CLI that is installed and signed in on that machine, through a native profile for its ACP mode (agy acp). Its settings go under [agents.antigravity] in the daemon’s config. Anycon doesn’t resell tokens.',
        },
        {
          title: 'Approvals, models, and effort',
          body: 'Answer approvals on any paired device. Pick the model, effort, and mode per session; the choices come from Antigravity itself.',
        },
        {
          title: 'Steer it mid-turn',
          body: 'Send a message while it is working and Antigravity takes it into the running turn. A message sent while an approval or a question is waiting goes to the next turn.',
        },
        {
          title: 'Token usage and wakeups',
          body: 'Each turn reports its token usage. When Antigravity wakes up on its own to finish background work, its replies arrive in the session too.',
        },
      ],
      faq: [
        {
          q: 'How do I install and sign in?',
          a: 'Install Antigravity CLI on that machine (macOS and Linux: curl -fsSL https://antigravity.google/cli/install.sh | bash; Windows: irm https://antigravity.google/cli/install.ps1 | iex), then sign in once by running agy or agy acp --login. API-key sign-in uses GEMINI_API_KEY. anycon agents shows whether the daemon found it.',
        },
        {
          q: 'I used Gemini CLI. Should I switch?',
          a: 'Gemini CLI still works through Anycon’s ACP adapter, but its personal users moved to Antigravity CLI on June 18, 2026. Antigravity gets Anycon’s native profile: messages mid-turn, per-turn token usage, and your rules in the system prompt when the CLI supports it.',
        },
        {
          q: 'Is there a “no push, no PR” option?',
          a: 'No. Anycon found no way to block git push through agy acp, so it doesn’t offer the option for Antigravity. Today only Claude Code has it.',
        },
        {
          q: 'Does my code go through the hub?',
          a: 'Session history stays on your machine. Your devices and the daemon talk over Noise end-to-end encryption; the hub routes ciphertext and sees metadata. The one caveat: the Web UI’s code is served by the hub, so using it means trusting that hub’s operator. For sensitive work, self-host the hub or use the CLI / SDK.',
        },
        {
          q: 'Does Antigravity still send my prompts to its provider?',
          a: 'Yes. The Antigravity CLI on your machine still sends prompts and context to its model provider, as it does without Anycon. Anycon doesn’t change that.',
        },
        {
          q: 'Do I need a public IP, a VPN, or port forwarding?',
          a: 'No. The daemon on your machine dials out to the hub, and your browser meets it there.',
        },
        {
          q: 'Do I need an app on my phone?',
          a: 'No. The Web UI is the whole client: a page in any modern browser. Add it to the home screen if you want an icon and push notifications. On iOS, push notifications only reach web apps on the home screen.',
        },
        {
          q: 'What does it cost?',
          a: 'Anycon is open source under Apache-2.0, and you can run your own hub. The public hub at hub.anycon.ai has a free plan: one node (a machine running the daemon) per account, up to 10 devices including that node.',
        },
        {
          q: 'Is Anycon a sandbox?',
          a: 'No. Anycon adds no isolation: the agent runs as your user on your machine, and what it may do is governed by its own permission settings.',
        },
      ],
    },
  },
  // 支持的 agent 总页（/agents）。表里的命令和对照表的每一格都来自主仓库 docs/spec/daemon.md § 5 和 crates/adapters/src/acp/README.md
  agentList: {
    metaTitle: 'Supported agents — Anycon',
    metaDescription:
      'Claude Code, Codex, and Antigravity CLI through native adapters; OpenCode, Gemini CLI, Goose, Kimi Code, Qwen Code, Cursor, GitHub Copilot, Pi, and any other ACP agent through the ACP adapter. Drive them all from a phone browser.',
    eyebrow: 'Supported agents',
    title: 'Every agent on your machine,',
    titleAccent: 'behind one page.',
    lead: 'If an agent is installed and signed in on your machine, Anycon can run it. Claude Code, Codex, and Antigravity CLI get native adapters with the most control. Every agent that speaks the Agent Client Protocol (ACP) works through one shared adapter.',
    shotAlt: 'The Anycon inbox: a command waiting for approval, with Allow and Deny buttons, next to a finished to-do waiting for review',
    tableHeading: 'What Anycon runs today',
    cols: { agent: 'Agent', how: 'Adapter', command: 'Command', notes: 'Notes' },
    native: 'Native',
    acp: 'ACP',
    details: 'Details',
    notes: {
      codex: 'codex-cli 0.157.0 or newer',
      gemini: 'Personal users moved to Antigravity CLI on June 18, 2026',
      pi: 'Install pi-acp yourself: npm i -g pi-acp',
      other: 'Any other agent that speaks ACP',
    },
    compareHeading: 'Native and ACP, side by side',
    compareLead: 'Native adapters reach more of each agent’s controls. ACP agents get the common set: sessions, approvals, and whatever options the agent itself offers.',
    otherAcp: 'Other ACP agents',
    // 每格是 yes / no，或者一段说明
    rows: [
      { label: 'Approvals on any paired device', cells: ['yes', 'yes', 'yes', 'yes'] },
      { label: 'Model, reasoning level, and mode per session', cells: ['yes', 'yes', 'yes', 'When the agent offers them'] },
      { label: 'Send a message mid-turn', cells: ['Queued for the next turn', 'yes', 'yes', 'no'] },
      { label: 'Rules you wrote, added to the system prompt', cells: ['yes', 'yes', 'When the CLI supports it', 'no'] },
      { label: '“No push, no PR” option', cells: ['yes', 'no', 'no', 'no'] },
    ],
    yes: 'Yes',
    no: 'No',
    addHeading: 'Add any ACP agent',
    addBody: 'Give Anycon the command that starts the agent in ACP mode. It has to be on the daemon’s PATH already: Anycon never downloads agents with npx or uvx. Sign in with the agent’s own CLI on that machine first; Anycon doesn’t sign in for you.',
    addCode: `anycon config set agents.acp.<name>.command "<command>"
anycon agents    # lists the agents the daemon found`,
    offNote: 'Installed agents are picked up automatically. Turn one off with anycon config set agents.<id>.enabled false (agents.acp.<id>.enabled for a generic ACP agent).',
  },
  footer: {
    docs: 'Documentation',
    github: 'GitHub',
    releases: 'Releases',
    changelog: 'Changelog',
    security: 'Security',
    privacy: 'Privacy',
    terms: 'Terms',
    license: 'Apache-2.0',
  },
  docs: {
    // 文档页标题的后缀
    titleSuffix: 'Anycon Docs',
    home: 'Docs',
    menu: 'Menu',
    onThisPage: 'On this page',
    previous: 'Previous',
    next: 'Next',
    edit: 'Edit this page on GitHub',
    copy: 'Copy',
    copied: 'Copied',
    groups: {
      start: 'Get started',
      devices: 'Devices',
      work: 'Working with agents',
      automation: 'Terminal and scripts',
      selfHost: 'Self-hosting',
      reference: 'Reference',
    },
  },
  notFound: {
    title: 'Page not found · Anycon',
    code: '404',
    heading: 'This page does not exist.',
    body: 'The link may be wrong, or the page may have moved. Head back to the homepage, or read the docs.',
    home: 'Back to homepage',
    docs: 'Read the docs',
  },
  legal: {
    updated: 'Last updated: ',
    // 只有译本显示这句；英文版是真源，留空
    translationNote: '',
    privacy: {
      title: 'Privacy Policy',
      description: 'What personal data the public Anycon hub at hub.anycon.ai and the anycon.ai website handle, why, and for how long.',
    },
    terms: {
      title: 'Terms of Service',
      description: 'The terms for using the public Anycon hub at hub.anycon.ai.',
    },
  },
} as const

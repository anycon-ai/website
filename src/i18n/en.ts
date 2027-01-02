import { hubRelease, release } from '../release'

const description = 'Anycon lets you remotely control multiple coding agents across machines from one browser.'

// 英文文案（默认语言）。zh.ts 的 key 必须和这里一致，由 Dict 类型保证。
export const en = {
  lang: 'en',
  htmlLang: 'en',
  otherLang: { label: '简体中文' },
  meta: {
    title: 'Anycon · Control coding agents across machines from one browser',
    description: 'Remotely control Claude Code, Codex and other coding agents on multiple machines. Start tasks, approve commands and review changes in one browser.'
  },
  share: {
    footer: 'Open source · Self-hostable',
    first: 'Control coding agents', second: 'across machines', third: 'from one browser',
    alt: 'One Anycon inbox in a phone browser shows a command from Claude Code on a Mac mini and a change from Codex on a Windows PC ready for review.'
  },
  figures: {
    "approval": "Approval",
    "reviewPage": "Review",
    "result": "Result",
    "fileChanged": "1 file changed",
    "approve": "Approve",
    "redo": "Needs more work…",
    "drop": "Drop it",
    "openChanges": "Open the changes",
    "picker": "Update the file picker prompt",
    "resultText": "Changed the prompt shown after selecting a file.",
    "before": "Read from disk",
    "after": "Save to disk",
    "atDesk": "At the keyboard",
    "twinTime": "Sessions started by Twin",
    "repro": "Reproduce the flaky date test",
    "reproResult": "Found a pair of tests. Included the order and command to reproduce it.",
    "compare": "Check the getting started examples",
    "compareResult": "Listed the outdated commands and suggested replacements.",
    "machine": "Dev machine",
    "phone": "Phone",
    "encrypted": "End-to-end encryption",
    "cipher": "Ciphertext",
    "order": "Order",
    "address": "Pickup address",
    "addressText": "58 South Road, building 3, north entrance. Follow the walkway to the lockers beside the service desk.",
    "editAddress": "Edit address",
    "location": "The agent for this session runs on Mac mini. Files and commands are handled on this node.",
    "onLinux": "On Linux",
    "failed": "Did not pass",
    "output": "Command output",
    "check": "Check",
    "loop": "Loop, up to 3 rounds",
    "items": "Up to 12 items",
    "pending": "To review (1)",
    "active": "Active (3)",
    "confirm": "Confirm",
    "editConfirm": "Edit, then confirm",
    "reject": "Reject",
    "rule": "Use the browser’s time zone at download time for dates in export filenames.",
    "task": "Inventory old branches",
    "note": "List local branches already merged into main. Skip release branches. Put the subject of the tip commit next to each name. Leave the branches alone.",
    "timeline": [
      "Monday’s copy",
      "Twin decides",
      "Session starts",
      "To review"
    ],
    "topics": [
      "Twin",
      "Permissions",
      "Flows",
      "Roles",
      "Rules",
      "Mobile review",
      "Subscriptions",
      "Local tools",
      "Machines",
      "Remote development"
    ],
    "fixtureTask": "Fix the parser tests",
    "reason": "A session is still checking the failures against the old fixtures. Wait for its report.",
    projectForm: {
      newTitle: 'New project',
      modeEmpty: 'Empty project',
      modeClone: 'Clone from Git',
      modeExisting: 'Existing folder',
      cloneUrl: 'Repository URL',
      cloneHint: 'https://, ssh:// or git@host:path',
      nameOptional: 'Name (optional)',
      clone: 'Clone',
    },
    "ui": {
      "project": "Project",
      "due": "Due",
      "none": "None",
      "edit": "Edit",
      "repeat": "Repeat",
      "weekdays": "Weekdays at {{at}}",
      "next": "next {{time}}",
      "each": "Each copy",
      "twin": "Goes to Twin",
      "toMe": "Do them myself",
      "maxSessions": "Concurrent sessions",
      "dailyDispatches": "Daily dispatches",
      "scope": "Scope and budget",
      "projects": "Allowed projects",
      "pause": "Pause",
      "lookNow": "Look now",
      "dryRun": "Try a dry run",
      "runs": "Run history",
      "tick": "Scheduled check",
      "done": "Completed",
      "processed": "{{count}} items considered",
      "runJudges": "{{count}} judgment calls",
      "wait": "Wait",
      "agentWritten": "Written by an agent",
      "idle": "On"
    }
  },
  blog: {
    guide: 'Guide',
    label: 'Blog', title: 'Anycon Blog', latest: 'Latest posts', empty: 'No posts yet.', minutes: ' min read', previous: 'Previous', next: 'Next',
    description: 'Practical ways to share work with your coding agents, from the first to-do to the final review.',
  },
  cta: {
    heading: 'Connect your first machine.',
    body: 'Start with an agent you already use. Pair a second machine with the same browser when you’re ready. The free plan includes both.',
  },
  nav: { docs: 'Docs', github: 'GitHub', publicHub: 'Public hub', security: 'Security', install: 'Install' },
  hero: {
    tags: ['Free for 2 machines', 'No VPN', 'Works on mobile'],
    title: 'Control multiple coding agents',
    titleAccent: 'across machines from one browser.',
    lead: 'Claude Code fixes a rounding bug on your Mac while Codex adds CSV export on Windows. Approve commands and review changes in one inbox on your phone or laptop.',
    primary: 'Get started',
    secondary: 'Self-host',
    tertiary: 'GitHub',
    status: `v${release} · Open source · Apache-2.0`,
    whatsNew: 'What’s new',
  },
  // 首屏的产品演示。界面上的固定文字照抄 Web UI 的英文文案；agent 给的文字（工具标题、权限选项、模式名）在 Web UI 里
  // 也不翻译。反引号包住的是行内代码，**…** 是粗体。
  demo: {
    label: 'Anycon in action',
    tabs: { inbox: 'Inbox', twin: 'Twin', flow: 'Flow', approvals: 'Approvals', changes: 'Changes', cli: 'CLI' },
    // 给读屏软件的场景说明：动画本身对读屏隐藏
    summaries: {
      inbox: 'In one Inbox, you approve a test command for Claude Code on mac-mini. While the tests run, you review the CSV export that Codex added on windows-pc.',
      twin: 'Twin dispatches a session in its own worktree, asks you a question and defers another task. The changes come back to your inbox for review.',
      flow: 'You start a flow and approve its plan. The first item takes two rounds of building and reviewing. The result waits for your review.',
      approvals:
        'The agent asks to run a command. The request shows up in the browser and as a notification on your phone. You allow it from the phone, and the session continues on both screens.',
      changes:
        'The Changes view shows what the session changed against main, with a diff for each file. Ask agent to commit sends the agent a commit request, and the branch ends up one commit ahead.',
      cli: 'From a terminal on another computer, the anycon CLI starts a session in the data-pipeline project and streams the tool calls and the answer.',
    },
    inbox: {
      allNodes: 'All nodes',
      inProgress: 'In progress',
      test: 'Fix invoice rounding',
      csv: 'Add CSV export for orders',
      report: 'Added an Export CSV button to Orders. The new tests cover commas and quotes in customer names. All 12 tests pass.',
    },
    work: {
      usage: "Today: 0 / 10 dispatches · 0 judgments",
      confirmPush: "I understand that {{agent}} can push and open pull requests as {{role}}.",
      agent: "Agent",
      model: "Model",
      modelDefault: "Agent default",

      "todos_groups_open": "Not started",
      "todos_pickOne": "Select a to-do to see its details.",
      "todos_activity_review": "Ready to review",
      "inbox_sections_now": "Now",
      "inbox_sections_review": "To review",
      "twin_runs": "Run history",
      "dayRuns": "1 run",
      "twin_action_dispatch": "Dispatch",
      "twin_action_ask_user": "Ask you",
      "twin_action_wait": "Wait",
      "twin_trigger_tick": "Scheduled check",
      "twin_result_done": "Completed",
      "twin_questionTitle": "Twin has a question",
      "twin_agentWritten": "Written by an agent",
      "twin_answer": "Answer",
      "twin_summary": "{{working}} working · {{waiting}} waiting for you",
      "twin_pauseAll": "Pause all",
      "twin_on": "On",
      "rules_always_label": "Always do this",
      "rules_title": "Rules",
      "rules_status_active": "Active",
      "todos_repeat_rule_weekdays": "Weekdays at {{at}}",
      "flows_title": "Flows",
      "todos_project": "Project",
      "dispatch_rules_title": "Rules given to the agent",
      "dispatch_rules_none": "No active rules.",
      "dispatch_title": "Let an agent handle this to-do",
      "dispatch_noPush": "No push, no pull request",
      "flows_choose": "Which flow to use",
      "flows_start": "Start flow",
      "flows_worstCase_other": "This flow can dispatch up to {{count}} sessions.",
      "flows_maxDispatches": "Dispatch limit",
      "flows_deadlineOptional": "Deadline (optional)",
      "flows_builtin_name": "Plan, build, review",
      "flows_builtin_roles": {
        "planner": "Planner",
        "coder": "Builder",
        "reviewer": "Reviewer"
      },
      "flows_builtin_steps": {
        "plan": "Plan",
        "approve": "Approve the plan",
        "each": "For each approved item",
        "work": "Build and review",
        "build": "Build",
        "review": "Review",
        "wrap": "Final review"
      },
      "flows_builtin_fields": {
        "title": "Title",
        "what": "What to do",
        "done_when": "Done when"
      },
      "flows_builtin_gateNote": "Review the proposed items before the flow continues.",
      "flows_builtin_verdict_achieved": "Goal achieved",
      "flows_approveGate": "Approve and continue",
      "flows_stopGate": "Stop flow",
      "flows_removeDraft": "Remove item",
      "flows_draftItem": "Item {{number}}",
      "flows_runs": "Flow runs",
      "flows_runStatus_done": "Finished",
      "flows_runStatus_running": "Running",
      "flows_runStatus_waiting": "Waiting for an answer",
      "flows_execStatus_ok": "Succeeded",
      "flows_loopRound": "Round {{number}}",
      "flows_mapItem": "Item {{number}}",
      "flows_report": "Report and outputs",
      "flows_dispatches": "{{used}} of {{limit}} dispatches used",
      "flows_pause": "Pause run",
      "flows_cancelRun": "Cancel run",
      "common_cancel": "Cancel",
      "tasks": [
        "Update the SDK",
        "Clean up old branches"
      ],
      "question": "Which SDK version should I target?",
      "options": [
        "v2",
        "v3"
      ],
      "reasons": [
        "The rate limit and endpoint are specified.",
        "The target version is missing.",
        "Wait for the release freeze to end."
      ],
      "goal": "Export orders as CSV",
      "plan": [
        [
          "CSV encoder",
          "Quote fields",
          "Commas round-trip"
        ],
        [
          "Export route",
          "Wire up GET",
          "Returns CSV"
        ]
      ],
      "notes": "Escape embedded quotes.",
      "fix": "Doubled embedded quotes and added a test."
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
      placeholder: 'Message the agent…',
      more: 'More',
      notify: 'Notify when done',
      thought: 'Thought for 2 s',
      allowed: 'Allowed',
      edit: 'Edit',
      read: 'Read',
      search: 'Search',
      query: '“rateLimit”',
      noResults: '0 results',
      earlierOne: '1 earlier step',
      earlier: '{{count}} earlier steps',
      summary: '8 steps · Edit 4 · Think 1 · Read 1 · Search 1 · Run 1',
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
      oneUncommitted: '1 uncommitted',
      ahead: '1 ahead',
      now: 'now',
      // 左栏底部的 Twin 入口：名字和它现在的状态，照抄 Web UI
      twin: 'Twin',
      twinStatus: '0 working · 0 waiting for you · On',
    },
    // 侧栏里各项目已有的会话
    sidebar: {
      times: { now: 'now', billing: '5m', storefront: '3h' },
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
      test: 'Run the test suite',
      reply:
        'Added per-key rate limiting to `POST /orders`: 10 requests in any 60 seconds. The 11th gets `429` with a `Retry-After` header, and other keys are not affected. All 15 tests pass, 11 of them new. Nothing is committed yet; the changes are in the worktree on `anycon/add-per-key-rate`.',
      footer: 'Took 2m 21s · 4 files changed · claude-opus-5-5',
    },
    approvals: {
      branch: 'anycon/the-unit-tests-fail',
      started: 'Started in worktree anycon/the-unit-tests-fail (based on main)',
      // Web Push 通知：标题是「<会话标题> is waiting for your approval」，正文是节点名
      pushTitle: 'The unit tests fail on main. Find out why and fix it. is waiting for your approval',
      pushBody: 'On mac-mini',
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
          'Animation: three handshake messages travel between the MacBook and the daemon on the Mac mini, and the hub only passes them on. Both devices use the pre-shared key in the third step. The key stays on each device. When it arrives, both ends hold the session keys and an encrypted channel opens.',
      },
      {
        title: 'Sealed on the wire, stored at home',
        body: 'Every message is encrypted with ChaCha20-Poly1305 before it leaves the device. The hub sees metadata: which device talks to which, when, and how many bytes. Session history is stored on your machine, never on the hub.',
        spec: ['ChaCha20-Poly1305'],
        summary:
          'Animation: a prompt sent from the MacBook at the office travels to the Mac mini at home as ciphertext through the hub, and is saved into the session history on the Mac mini. The reply travels back the same way. The hub shows only metadata.',
      },
    ],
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
    browser: 'Browser',
    network: ['VPN', 'Public IP', 'Port forwarding'],
    overview: 'How to connect a second machine',
    read: 'Read the post',
    setup: 'Set up Twin',
    startFlow: 'Start a flow from a session',
    rule: 'Write a failing test first',
    steps: [
      { title: 'Pair your machines', body: 'Run anycon init on each machine. Pair each one with the same browser to see all your projects in one sidebar.' },
      { title: 'Run tasks in parallel', body: 'Pick a project and an agent for each task. Each agent uses the files and tools on its machine and keeps working when you close the tab.' },
      { title: 'Check one inbox', body: 'See which agents are running and which need you. Answer a question, approve a command or open a diff for review.' },
    ],
    items: [
      { label: 'Remote access', title: 'Use your existing setup from anywhere.', body: 'Each machine connects out to the hub. Open your browser to work with agents on macOS, Windows and Linux, inspect diffs and preview running web apps. No port forwarding required.' },
      { label: 'Multi-agent flows', title: 'Give two agents one task.', body: 'Start a flow from a to-do or a session. Approve the plan, then let one agent build each change and another review it. If the reviewer finds a problem, the builder gets the feedback for the next round.' },
      { label: 'Roles', title: 'Claude Code builds. Codex reviews.', body: 'Choose an agent and model for each role. For a CSV export, Claude Code can write the feature and Codex can check what happens when a customer name contains a comma.' },
      { label: 'Twin', title: 'Schedule the work you repeat.', body: 'Give Twin a recurring to-do to check the nightly test run. Each morning it can start a Claude Code session, ask you a question or wait. Its run history shows you why.' },
      { label: 'Approvals', title: 'You decide what to approve.', body: 'Twin can start a session. When the agent asks for permission, only you can approve or deny the request.' },
      { label: 'Rules', title: 'Turn feedback into a rule.', body: '“Write a failing test first.” Save that as a rule when you reply and it goes into future sessions dispatched from your list.' },
      { label: 'Usage', title: 'Set a daily limit for Twin.', body: 'Check your Claude Code subscription usage on the node home page. Choose how many sessions Twin can start each day.' },
      { label: 'Local tools', title: 'Reproduce bugs where they happen.', body: 'Ask an agent to investigate a database error in the project directory, using the database and tools already on that machine.' },
      { label: 'Mobile review', title: 'See which agent needs you.', body: 'Open Inbox on your phone. Check the machine, project and exact command before you approve it. The next request opens automatically.' },
      { label: 'Remote checks', title: 'Build on a Mac. Test on Linux.', body: 'Link a Linux machine to your Mac and add a remote check to a flow. Linux runs its own test command on the changes and sends the result back.' },
    ],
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
  tryPublic: {
    tutorial: 'Read the complete guide',
    heading: 'Try it on the public hub',
    lead: 'The free plan lets you connect two machines. Install Anycon on each machine that runs your agents, then pair them with your browser.',
    steps: [
      {
        title: 'Sign in',
        body: 'Open hub.anycon.ai and sign in with your email address. We send you a one-time code, and your first sign-in creates your account.',
        code: null,
      },
      {
        title: 'Install and set up the daemon',
        body: 'First install and sign in to a supported agent. Run these commands on macOS or Linux. For Windows, see the installation guide. Press Enter to accept the default hub, workspace and machine name. Start the daemon now and at login, then request a pairing code.',
        code: `curl -fsSL https://github.com/anycon-ai/anycon/releases/latest/download/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"
anycon init`,
      },
      {
        title: 'Enter the code',
        body: 'Enter the 16-character code in your browser. Choose a project and check the permission mode before sending your first message. To add a second machine, repeat step 2 there, then choose “Pair another node” in the sidebar menu and enter its code.',
        code: null,
      },
    ],
    plan: 'Free plan: two nodes (machines running the daemon) per account, up to 10 devices including those nodes.',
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
        body: 'This example binds the HTTP port to loopback. Set up a TLS reverse proxy on the same host and replace hub.example.com with your domain. The hub prints its admin token once at first startup.',
        code: `docker run -d --name anycon-hub -p 127.0.0.1:8900:8900 -v anycon-data:/data \\
  -e ANYCON_PUBLIC_URL=https://hub.example.com ghcr.io/anycon-ai/hub:${hubRelease}
docker logs anycon-hub`,
      },
      {
        title: 'Install and pair the daemon',
        body: 'Run these commands on the Mac or Linux host with your agents. Replace the example domain with your hub address. You can also run anycon init and follow the prompts to enter the address and start the service.',
        code: `curl -fsSL https://github.com/anycon-ai/anycon/releases/latest/download/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"
anycon init --hub https://hub.example.com --workspace ~/anycon --name mac-mini --yes
anycon service install
anycon pair`,
      },
      {
        title: 'Open the hub in a browser',
        body: 'Sign in with the admin token and enter the pairing code. Every folder under ~/anycon/ is now a project you can work in from anywhere.',
        code: null,
      },
    ],
    docsLink: 'Self-hosting guide',
  },
  // 页尾的主按钮横幅，首页和 agent 页共用
  agentCta: {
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
    securityHeading: 'End-to-end encrypted',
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
          body: 'Anycon runs the Claude Code that is installed and signed in on that machine, through a native adapter (bidirectional stream-json). Choose a model and check your 5-hour and weekly usage before you start, when your subscription reports those limits.',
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
          title: 'Change course while Claude works',
          body: 'With Claude Code 2.1.332 or later, send a correction during a turn, watch a background command’s output, or stop one command, subagent or workflow while the others keep running.',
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
          a: 'Session history stays on your machine. Your devices and the daemon talk over Noise end-to-end encryption; the hub routes ciphertext and sees metadata. For sensitive work, you can self-host the hub or use the CLI / SDK.',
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
          a: 'Anycon is open source under Apache-2.0, and you can run your own hub. The public hub at hub.anycon.ai has a free plan: two nodes (machines running the daemon) per account, up to 10 devices including those nodes.',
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
          body: 'A Codex sub-agent shows up under the call that started it, with its state, tokens, last tool, and result. Check your 5-hour and weekly usage in the model picker or session panel when Codex reports it.',
        },
      ],
      faq: [
        {
          q: 'Which Codex versions work?',
          a: 'codex-cli 0.157.0 or newer. Anycon talks to it through codex app-server.',
        },
        {
          q: 'Why is Full Access already selected?',
          a: 'New sessions and manually dispatched to-dos preselect the last-used or default permission mode. This includes Full Access if the node allows it. A warning appears with no further confirmation on send. Check before sending, since Codex can edit files and run commands without asking in Full Access.',
        },
        {
          q: 'Does it work with a custom model_provider?',
          a: 'Yes. The model set in ~/.codex/config.toml shows up as an option even when Codex’s model list leaves it out. With Codex 0.168 and later, each conversation keeps the provider it started with, so switching model_provider only affects new sessions.',
        },
        {
          q: 'Does my code go through the hub?',
          a: 'Session history stays on your machine. Your devices and the daemon talk over Noise end-to-end encryption; the hub routes ciphertext and sees metadata. For sensitive work, you can self-host the hub or use the CLI / SDK.',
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
          a: 'Anycon is open source under Apache-2.0, and you can run your own hub. The public hub at hub.anycon.ai has a free plan: two nodes (machines running the daemon) per account, up to 10 devices including those nodes.',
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
          a: 'No. Anycon found no way to block git push through agy acp, so it doesn’t offer the option for Antigravity. The option is available for local Claude Code and for mirrored agents.',
        },
        {
          q: 'Does my code go through the hub?',
          a: 'Session history stays on your machine. Your devices and the daemon talk over Noise end-to-end encryption; the hub routes ciphertext and sees metadata. For sensitive work, you can self-host the hub or use the CLI / SDK.',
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
          a: 'Anycon is open source under Apache-2.0, and you can run your own hub. The public hub at hub.anycon.ai has a free plan: two nodes (machines running the daemon) per account, up to 10 devices including those nodes.',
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
    title: 'Your coding agents,',
    titleAccent: 'behind one page.',
    lead: 'Install and sign in to a supported agent on your machine. Claude Code, Codex and Antigravity CLI have native adapters. OpenCode and other compatible tools connect over ACP v1. The agent determines which models, permission modes and actions are available.',
    shotAlt: 'Agent and model picker with Claude Code selected, example usage bars and the thinking slider.',
    pickerCaption: 'Check usage before you start. For supported Claude Code and Codex subscriptions, the bar under each logo shows how much you’ve used of the limit closest to running out. API key accounts have no bar.',
    pickerComparison: 'View Claude Code and Codex side by side',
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
    compareLead: 'Local agents run on the node that holds your project. Mirrored agents run on another node and have a separate option to block pushes and pull requests.',
    otherAcp: 'Other ACP agents',
    // 每格是 yes / no，或者一段说明
    rows: [
      { label: 'Approvals on any paired device', cells: ['yes', 'yes', 'yes', 'yes'] },
      { label: 'Model, reasoning level, and mode per session', cells: ['yes', 'yes', 'yes', 'When the agent offers them'] },
      { label: 'Send a message mid-turn', cells: ['2.1.332 or later', 'yes', 'yes', 'no'] },
      { label: 'Rules you wrote, added to the system prompt', cells: ['yes', 'yes', 'When the CLI supports it', 'no'] },
      { label: '“No push, no PR” for local agents', cells: ['yes', 'no', 'no', 'no'] },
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
    privacy: 'Hub privacy',
    websitePrivacy: 'Website privacy',
    terms: 'Terms',
    press: 'Press kit',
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
  press: {
    metaTitle: 'Press kit · Anycon',
    metaDescription: 'Descriptions, facts, privacy and trade-off wording, images, video and logos for writing about Anycon. Free to use, no permission needed.',
    heading: 'Press kit',
    intro:
      'Everything on this page is free to use in articles and newsletters, and you don’t need to ask permission. If something is missing or looks wrong, open an issue on GitHub.',
    issues: 'Open an issue on GitHub',
    nav: {
      describe: 'Descriptions',
      facts: 'Fact sheet',
      privacy: 'Privacy',
      tradeoffs: 'Trade-offs',
      media: 'Images and video',
      names: 'Names',
    },
    describe: {
      heading: 'Descriptions',
      lead: 'Three lengths, ready to copy.',
      items: [
        {
          title: 'One sentence',
          paragraphs: [description],
        },
        {
          title: 'One paragraph',
          paragraphs: [
            `${description} Ask Claude Code to fix a rounding bug on your Mac while Codex adds CSV export on a Windows PC. Open one inbox on your phone or laptop to approve commands and review the results. Anycon is open source and self-hostable.`,
          ],
        },
        {
          title: 'Three paragraphs',
          paragraphs: [
            `${description} Each agent works with the projects and tools on its own machine. One inbox brings together permission requests, questions and completed to-dos from the machines you select.`,
            'For a larger change, start a flow from a to-do. One agent breaks down the work. Once you approve the plan, a builder and a reviewer take turns on each item, with feedback going into the next round.',
            'For recurring work, schedule a to-do and let Twin dispatch it to Claude Code. You still decide which permission requests to approve. Anycon is open source under Apache-2.0. You can use the public hub or host your own.',
          ],
        },
      ],
    },
    facts: {
      heading: 'Fact sheet',
      items: [
        {
          term: 'What it is',
          desc: [description],
        },
        { term: 'Release', desc: [`v${release}`] },
        {
          term: 'Recent changes',
          desc: [
            '0.6.7 fixes a Codex background task that could appear to be running after the sub-agent finished.',
            '0.6.6 shows subscription usage before you choose an agent and lets a session dispatch a to-do or start a flow during a turn you start.',
            '0.6.5 combines agent and model selection. With Claude Code 2.1.332 or later you can send a correction mid-turn and stop individual background tasks.',
            '0.6.4 lets you choose from three color palettes and gives you more room to scroll the sidebar on phones.',
          ],
        },
        { term: 'License', desc: ['Apache-2.0'] },
        {
          term: 'Current form',
          desc: ['The daemon and the CLI are one binary (`anycon`), plus a hub relay and a Web UI. There is also a TypeScript SDK.'],
        },
        {
          term: 'Daemon platforms',
          desc: [
            'macOS (Apple silicon and Intel)',
            'Linux (x86_64 and arm64, glibc 2.35 or newer)',
            'Windows (x64, Windows 10 1809 or newer)',
          ],
        },
        {
          term: 'Supported agents',
          desc: [
            'Claude Code: native adapter (bidirectional `stream-json`)',
            'Codex: native adapter (`codex app-server`, `codex-cli` 0.157.0 or newer)',
            'Antigravity CLI: native adapter (`agy acp`)',
            'Gemini CLI: ACP v1 adapter. Personal users migrated to Antigravity CLI on June 18, 2026.',
            'OpenCode, Goose, Kimi Code, Qwen Code, Cursor, GitHub Copilot, Pi: ACP v1 adapter. The command must already be on the daemon’s `PATH`. Nothing is fetched with `npx` / `uvx`.',
            'Any other ACP agent: `anycon config set agents.acp.<name>.command "<command>"`',
          ],
        },
        {
          term: 'How the phone connects',
          desc: ['It opens a web page in any modern browser. Nothing to install: no app store, no VPN app, no SSH client. On iPhone and iPad, add it to the home screen for push notifications.'],
        },
        {
          term: 'How the machine connects',
          desc: ['It dials out to the hub. You don’t need a public IP, a VPN, or port forwarding.'],
        },
        {
          term: 'Public hub',
          desc: ['hub.anycon.ai uses the same open-source code as a self-hosted hub. Its free plan covers two nodes (machines running the daemon) per account and up to 10 devices including those nodes. The hub serves the Web UI’s code, so using that Web UI means trusting its operator. For anything sensitive, run your own hub or use the CLI / SDK.'],
        },
        { term: 'Self-hosting', desc: ['The hub is one Docker image and one SQLite file.'] },
      ],
      repoTerm: 'Repository',
      installHeading: 'Install the daemon and CLI',
      installNote: 'The same binary is both. Run these on the machine that runs your agents.',
      installMac: 'macOS, Linux',
      installWin: 'Windows (PowerShell)',
    },
    privacy: {
      heading: 'Privacy in brief',
      lead: 'These are worded with care. Please keep them precise when you summarize them.',
      items: [
        'Session history is stored on your machine (the daemon), never on the hub. The daemon and every client talk over Noise end-to-end encryption. The hub sees metadata: which device talks to which, when, and how many bytes, plus account-level data like device names and account identifiers. The byte count of a compressed message also reflects how compressible its content is.',
        'The Web UI’s code is served by the hub. Using the Web UI means trusting the operator of that hub. For sensitive use, self-host the hub, or use the CLI / SDK, whose code you install yourself.',
        'A judgement backend is used only if you configure one. Twin and rule extraction can send it to-dos, rules and session excerpts. Drafting a flow or running a judge step can send it your description, to-do text or selected step outputs. With an api backend the daemon sends them over HTTPS straight to the model service you configured, not through the hub. With an agent backend your local agent CLI sends them to its own model service.',
      ],
      moreBefore: 'These are the key points. The full text is in ',
      moreAfter: ': what accounts hold, what a hub’s admins can see and do, what the browser stores, pairing codes, dev server previews, which node settings a paired device can change, who the daemon contacts to check for and install updates, and the permissions for MCP, to-dos, rules, Twin, mirroring, flows and remote checks.',
      threatBefore: 'The threat model is in ',
      threatMid: ' and ',
      threatAfter: '.',
      threatNote: 'Both of those documents are written in Chinese.',
    },
    tradeoffs: {
      heading: 'Trade-offs',
      lead: 'Writers are welcome to quote these as they are.',
      items: [
        'No isolation. Agents run as your user on your machine. Workspace boundaries rely on the agent’s own permission prompts, not an OS sandbox.',
        'Your machine has to stay on, and keeping it online and backed up is up to you.',
        'The model API still sees your context. The Claude Code on your machine still sends prompts to its provider. Anycon doesn’t change that.',
      ],
      notInScope: 'Not in scope: terminals and remote shells, editors, issue tracking, team collaboration.',
    },
    media: {
      heading: 'Images and video',
      lead: `These screenshots show Anycon v${release} with example sessions and usage data. Click an image for the full-size version. Credit is optional.`,
      videoHeading: 'Explainer video',
      videoLabel: 'Anycon explainer video, English captions',
      videoCaption: '74 seconds, vertical (1080 × 1920), captions in the picture, no sound. It covers what Anycon does, how the daemon reaches the hub, end-to-end encryption, self-hosting and the supported agents.',
      videoDownloads: 'Download the MP4',
      mediaLabels: { en: 'English', zh: 'Chinese' },
      videoPrivacyBefore: 'The video states the encryption point briefly. The full wording, including that the Web UI’s code is served by the hub, is in ',
      videoPrivacyLink: 'Privacy in brief',
      videoPrivacyAfter: ' on this page.',
      shareHeading: 'Homepage link previews',
      imagesHeading: 'Screenshots and diagrams',
      images: [
        { file: 'multi-machine.webp', caption: 'Homepage demo of two coding agents sharing one inbox.', alt: 'Claude Code on a Mac mini needs permission to run tests. A CSV export from Codex on a Windows PC is ready to review.' },
        { file: 'hero.webp', caption: 'Animation: a request arrives, is allowed from a phone, and the agent fixes a failing test.', alt: 'Animation of a phone in front of the Anycon Web UI on a desktop: the inbox is empty, a permission request arrives, the session opens, the user approves the commands and edit, and the agent fixes the failing test' },
        { file: 'mobile.webp', caption: 'Twin triages two to-dos. You answer a question and review the diff on your phone.', alt: 'Three screens showing a Twin run, a question in Inbox and the code changes' },
        { file: 'flow.webp', caption: 'Plan, build, review for a CSV export.', alt: 'You approve the plan, Claude Code builds the export, Codex requests a fix and you review the result' },
        { file: 'machines.webp', caption: 'A flow runs a check on a second machine.', alt: 'Changes on the project node and test output from a linked Linux node' },
        { file: 'picker.webp', caption: 'Choose an agent and model before sending a message.', alt: 'Agent logos with usage bars alongside the selected agent’s models and thinking level' },
        { file: 'phone.webp', caption: 'On a phone: a finished session, a request waiting for approval, and the to-do list.', alt: 'Three phone screens: a finished session, a session waiting for approval of a command, and the to-do list' },
        { file: 'session.webp', caption: 'A Claude Code session in the Web UI.', alt: 'A Claude Code session in the Web UI: the project tree on the left, and the conversation with an inline diff, tool calls, and approved requests' },
        { file: 'changes.webp', caption: 'The Changes tab: what the agent changed on its own branch.', alt: 'The Changes tab of a session, showing the files the agent changed on its branch and the diff of one of them' },
        { file: 'preview.webp', caption: 'Dev server preview opened next to a session.', alt: 'A session with the preview panel open, showing the storefront page served by the dev server the agent started' },
        { file: 'inbox.webp', caption: 'The inbox: a command waiting for approval and a finished to-do to review.', alt: 'The inbox with a command waiting for approval, opened next to the list, and a finished to-do waiting for review' },
        { file: 'cli.webp', caption: 'The CLI: `anycon new` streams a session into a terminal.', alt: 'A terminal running anycon new against a project, with the agent’s tool calls and its answer' },
        { file: 'privacy.webp', caption: 'Privacy model: an encrypted channel between your devices and your machine, through the hub.', alt: 'Diagram: a Noise end-to-end encrypted channel runs between your devices (CLI, SDK, Web UI) and your machine (the daemon), passing through the hub. The hub routes ciphertext and sees metadata. Session history is stored on your machine. An arrow points from the hub to the Web UI: the Web UI’s code is served by the hub, so using it means trusting that hub’s operator, while the CLI and SDK are code you installed yourself' },
      ],
      logosHeading: 'Logos',
      logos: [
        { file: 'logo.svg', caption: 'Logo, color (SVG)', alt: 'Anycon logo, color', dark: false },
        { file: 'logo-mono-black.svg', caption: 'Logo, black (SVG), for light backgrounds', alt: 'Anycon logo, black', dark: false },
        { file: 'logo-mono-white.svg', caption: 'Logo, white (SVG), for dark backgrounds', alt: 'Anycon logo, white', dark: true },
      ],
    },
    names: {
      heading: 'Names and spelling',
      items: [
        { term: 'Anycon', body: 'Capital A, one word. Not “AnyCon” or “anycon” in prose. Use `anycon` in code style only for the binary and its commands.' },
        { term: 'hub', body: 'Lowercase: “the hub”, “the public hub at hub.anycon.ai”. It is the small relay your machine and your browser both reach.' },
        { term: 'daemon', body: 'The part that runs on your machine and starts the agents. It is the same binary as the CLI.' },
        { term: 'CLI, Web UI, TypeScript SDK', body: 'The three ways to drive a session. The Web UI is a page in a browser, so nothing needs to be installed from an app store. On iPhone and iPad, add it to the home screen for push notifications.' },
        { term: 'node', body: 'A machine running the daemon, as in “two nodes per account”.' },
        { term: 'About privacy', body: 'Say “the hub only sees metadata” and “the Web UI’s code is served by the hub”. Please don’t write that the hub can never see content.' },
      ],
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
  analytics: {
    settings: 'Cookie settings',
    title: 'Allow analytics cookies?',
    notice: 'We send visit data to Google Analytics even without cookies. With cookies, we can also count return visits. You can change your choice in the footer.',
    allow: 'Allow cookies',
    deny: 'Continue without cookies',
  },
  legal: {
    websitePrivacy: {
      title: 'Website privacy',
      description: 'How anycon.ai measures visits and how you can manage analytics cookies.',
    },
    updated: 'Last updated: ',
    // 只有译本显示这句；英文版是真源，留空
    translationNote: '',
    privacy: {
      title: 'Privacy Policy',
      description: 'How the public Anycon hub and daemon update checks use personal data and how long we keep it.',
    },
    terms: {
      title: 'Terms of Service',
      description: 'The terms for using the public Anycon hub at hub.anycon.ai.',
    },
  },
} as const

---
title: TypeScript SDK
description: Drive Anycon sessions from your own scripts and CI jobs with @anycon/sdk. Pair once, connect to a node, stream a session, and answer permission requests.
---

`@anycon/sdk` lets your own code do what the Web UI and the CLI do: start a session on a node, stream what the agent does, and answer its permission requests. Use it for scripts, CI jobs, chat bots, or tools of your own.

The SDK is a client, like a browser. It pairs with your node as a device and talks to it through the hub, end-to-end encrypted. The same package runs on Node.js, Bun, and in browsers.

## Before you start

- **Node.js 20 or newer**, or Bun. The package is ESM only: use `import`, not `require`.
- **A node that already belongs to your account.** Pair a browser with it first, as in [Getting started](/docs/). The hub puts a new SDK device into the node's account. A node that has never been paired has no account yet, so pairing the SDK with it fails with `forbidden`.
- **Your hub's address**, for example `https://hub.anycon.ai`.

## Install

```bash
npm install @anycon/sdk
```

The package is published on npm, and its version follows Anycon's releases. Its [README](https://github.com/anycon-ai/anycon/tree/main/packages/sdk#readme) documents the full API.

## Pair once

On the machine that runs your agents, run `anycon pair` to get a pairing code, or choose **Node settings → Devices → Add device** in the Web UI. Then pair from the machine where your script will run. A small script does it:

```ts
import { pair } from '@anycon/sdk'

const result = await pair('https://hub.anycon.ai', {
  code: process.argv[2],
  name: 'ci-runner',
})
console.log(`paired with ${result.nodeName ?? result.nodeId}`)
```

Save it as `pair.mjs` and pass the code:

```bash
node pair.mjs 7K3P-Q2MX-4FWD-H8RT
```

You should see `paired with mac-mini`. `code` also accepts the pairing link. `name` is how the device appears in the node's device list. As with the browser, the pairing code is never sent to the hub. The SDK can only pair with a code; joining with your account, as the CLI can, isn't available.

The SDK saves the device's key and token, and the node's public key:

- **Node.js and Bun:** in `~/.anycon/sdk/<hub-host>/default/`, readable only by your user. `ANYCON_HOME` moves `~/.anycon`. `ANYCON_PROFILE` picks another name than `default`, so one machine can hold several SDK devices.
- **Browsers:** in IndexedDB.

Anyone who can read those files can act as this device. To remove the device, revoke it on the node with `anycon revoke ci-runner` or under **Node settings → Devices**.

## Connect to a node

```ts
import { connect } from '@anycon/sdk'

const node = await connect('https://hub.anycon.ai', { node: 'mac-mini' })
```

`node` takes the node's name or a prefix of its id. Leave it out if you paired with only one node. The SDK always goes through the hub, even on the node's own machine, and reconnects by itself when the connection drops.

If the node is offline, `connect()` still returns. Then `node.online` is `false` and calls throw `NodeOffline`; `await node.waitOnline()` waits up to 30 seconds for the node to come back. Call `await node.close()` when you are done.

## Start a session and stream it

A complete script that asks the agent to fix the tests, prints the reply as it arrives, and answers permission requests:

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
      // plans and questions wait for you on your other devices
      else console.log(`\nwaiting for you: ${ev.title}`)
    }
    if (ev.type === 'turn_done') console.log(`\n${ev.reason}`, ev.usage)
  }
} finally {
  await node.close()
}
```

- `agent` is required. `await node.agents.list()` returns the agents with the valid ids for `settings: { model, thinking, mode }`.
- Leave out `project` for a scratch session. The session works in the project directory. Unlike the CLI and the Web UI, the SDK doesn't apply the node's worktree default: pass `workspace: { mode: 'worktree' }` for a new worktree and branch. See [Worktrees and changes](/docs/worktrees/).
- `send()` sends right away and the loop ends with the turn's `turn_done`. Leaving the loop early stops reading but doesn't stop the agent; `await session.cancel()` does.
- To follow a session that already exists, get it with `node.sessions.get(id)` and loop over `session.events({ fromSeq: 0 })`.

## Answer permission requests

Each `permission` event comes with methods to answer it:

| Method | Answer |
| --- | --- |
| `ev.allow()` | Allow this once. Fails if the agent doesn't offer a one-time allow, instead of granting more |
| `ev.allowSession()` | Allow for the rest of the session |
| `ev.deny(message)` | Deny, with an optional message for the agent |
| `ev.respond(optionId)` | Pick one of the agent's `ev.options` by id |
| `ev.answer(answers)` | Answer a question request (`ev.kind === 'question'`) |

The request also appears on all your other paired devices, and the first answer wins. If you are too late, the call throws an `RpcError` with the code `already_resolved`.

Instead of answering in the loop, you can pass a policy to `connect()`. The SDK ships `policies.allowReadsDenyRest`, `policies.denyAll`, and `policies.allowAll`, or you can write your own function. With a policy, `session.run()` gives you the whole turn at once:

```ts
import { connect, policies } from '@anycon/sdk'

const node = await connect('https://hub.anycon.ai', { onPermission: policies.allowReadsDenyRest })
const session = await node.sessions.create({ project: 'my-app', agent: 'claude-code' })
const result = await session.run('list the TODO comments in src/')
console.log(result.text)
await node.close()
```

A policy only answers for sessions your script is sending to or following, never for sessions you opened elsewhere. Without a policy, `run()` denies every request. In a session your script is following, the SDK denies a request that nobody has answered after 10 minutes (`permissionTimeoutMs`), so the agent doesn't wait forever.

> `policies.allowAll` approves every tool call once, without asking. It leaves mode changes, plans, and questions alone. Anycon is not a sandbox: the agent runs as your user on your machine, so only use it where you would accept anything the agent might do.

## Event types

Every event has `type`, `session_id`, and `seq`. The ones you will use most:

| `type` | What it tells you |
| --- | --- |
| `user_message` | A message from the user |
| `agent_input` | Text Anycon added for the agent, such as attachment paths or merged queued messages. When the text is cut short, `truncated` is true |
| `text_delta` | A piece of the agent's reply, in `text` |
| `thinking_delta` | A piece of the agent's reasoning, when the agent shares it |
| `tool_call` | The agent calls a tool: `name`, `title`, and `category`, such as `shell` or `file_edit` |
| `tool_result` | A tool's result; `is_error` is set when it failed |
| `file_changed` | A file was created, modified, or deleted |
| `plan` | The agent's task list |
| `permission` | A permission request: `title`, `kind`, `options`, and the answer methods |
| `permission_resolved` | A request was answered, and by which device |
| `status` | The session's status changed, for example to `running` or `waiting_permission` |
| `notice` | A notice from the agent, such as a model fallback or a rate limit |
| `error` | Something went wrong: `code`, `message`, and whether it is `recoverable` |
| `turn_done` | The turn ended: `reason` (`completed`, `cancelled`, `error`, …) and `usage` |

## Errors

Every error the SDK throws is an `AnyconError` with a stable `code`. The specific classes:

| Error | When |
| --- | --- |
| `PairingRequired` | This machine has no device for this hub yet: run `pair()` first |
| `PairingFailed` | Pairing didn't finish. `reason` says why: `not_found` for a wrong or expired code, `forbidden` when the node isn't in your account yet, `timeout`, `quota` |
| `NodeKeyChanged` | The node shows a different key than the one stored, after a reinstall or because something is impersonating it. Nothing is overwritten. Once you trust the new key, call `forgetNode()` and pair again |
| `NodeOffline` | The node isn't connected to the hub |
| `NodeRejected` | The node refused this device, usually because it was revoked. Pair again |
| `AgentUnavailable` | The agent isn't installed, signed in, or enabled on the node |
| `SettingsInvalid` | The agent doesn't accept a model, reasoning level, mode, or option |
| `NodeBusy` | The node is running as many sessions as it allows |
| `ProtocolMismatch` | The SDK and the daemon are too many versions apart: update the older one |
| `AttachmentError` | The node refused an attachment |
| `RpcError` | Any other refusal from the node, with a `code` such as `invalid` or `not_found` |
| `ConnectionError` | The hub can't be reached, or another process using the same device took over its connection |

The hub keeps one connection per device. If two scripts that run at the same time share a device, the older one fails with `ConnectionError`. Give each its own profile with `ANYCON_PROFILE` and pair each once. For several nodes in one process, use one `Client.open()` and call `client.node('mac-mini')` for each node.

## Also in the SDK

The [README](https://github.com/anycon-ai/anycon/tree/main/packages/sdk#readme) covers these in detail:

- **Projects:** list, create, clone, and link projects with `node.projects`.
- **Worktrees:** `session.diff()`, `session.gitStatus()`, `session.syncBase()`, and `node.worktrees`.
- **Background tasks.** Use `session.stopTask(taskId)` or `session.taskOutput(taskId)` with the `id` from a `task` event. The agent must report `capabilities.task_control`.
- **Attachments:** upload with `node.uploadFile()` or `node.uploadImage()`, then pass the result to `send(text, { attachments })`. Images are uploaded as they are, including their EXIF metadata such as GPS location.
- **To-dos, rules, and Twin:** `node.todos`, `node.rules`, and `node.twin`. See [Inbox and to-dos](/docs/inbox-todos/), [Rules](/docs/rules/), and [Twin](/docs/twin/).
- **CI without files:** the identity can come from environment variables instead of the SDK's folder. The SDK doesn't rotate the token of an identity it doesn't store, so read the README's sections on storage and token rotation first.

## What isn't there yet

- A Python SDK.
- Writing your own agent with the SDK, so that it shows up as a node.
- A CommonJS build. The package is ESM only.
- Removing image metadata on upload. Only the Web UI re-encodes images today.

The [roadmap](https://github.com/anycon-ai/anycon/blob/main/docs/roadmap.md) lists what is planned.

## Who you trust

With the SDK, the code that holds your keys and decrypts your sessions is the code you installed from npm, not code the hub serves you. The hub routes ciphertext and only sees metadata, such as which device talks to which, when, and how many bytes. The Web UI's code, by contrast, is served by the hub, so using it means trusting that hub's operator. That makes the SDK and the CLI the choice for sensitive work on a hub you don't run. See [Privacy and security](/docs/privacy/).

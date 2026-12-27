import { guide } from '../../src/i18n/guide'
import type { Lang } from '../../src/i18n'

// 只画相关控件。分开的面板表示不同时间或节点的局部。
export function guideFigures(
  lang: Lang,
  icon: (
    name:
      | 'machines'
      | 'computer'
      | 'mobile'
      | 'clock'
      | 'twin'
      | 'ok'
      | 'flow'
      | 'globe'
      | 'code'
      | 'lock'
      | 'list'
      | 'role',
  ) => string,
) {
  const t = guide[lang]
  const pane = (body: string) => `<section class="panel">${body}</section>`
  const line = (...parts: string[]) =>
    `<div class="row space">${parts.map((part) => (part.startsWith('<') ? part : '<span>' + part + '</span>')).join('')}</div>`
  const field = (label: string, value: string) => `<div><small>${label}</small><div class="box">${value}</div></div>`
  const button = (label: string, primary = false) => `<button class="${primary ? 'primary' : ''}">${label}</button>`
  const check = (text: string) => `<div><a>☑</a> ${text}</div>`
  const end = (label: string) => line('', button(label, true))
  const segment = (...labels: string[]) =>
    `<div class="segments">${labels.map((l) => `<span>${l}</span>`).join('')}</div>`
  const tile = (symbol: Parameters<typeof icon>[0], label: string, sub = '') =>
    `<div class="tile">${icon(symbol)}<b>${label}</b>${sub && `<small>${sub}</small>`}</div>`
  const path = (...nodes: string[]) => `<div class="route">${nodes.join('<a>→</a>')}</div>`
  const down = '<a class="down">↓</a>'
  const push = (on: boolean) =>
    pane(
      line(
        t['notifications.push.title'],
        on ? `<a>${t['notifications.push.status.on']}</a>` : t['notifications.push.status.off'],
      ) +
        (on
          ? line(button(t['notifications.push.test']), button(t['notifications.push.disable']))
          : line(button(t['notifications.push.enable'], true))),
    )
  const cart = (label: string, full: boolean) => `<div class="tile">
    <svg viewBox="0 0 110 95" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round">
    <path d="M6 17H20L33 68H84M25 32H91L81 56H30"/><circle cx="39" cy="82" r="4"/><circle cx="76" cy="82" r="4"/>
    ${full ? '<circle cx="88" cy="22" r="20" fill="#e03b61" stroke="none"/><text x="88" y="31" text-anchor="middle" font-size="25" stroke="none" fill="white">1</text>' : ''}</svg>${label}</div>`
  const projects = `<small>${t['twin.projects']}</small>${check('shop')}`
  const save = end(t['twin.save'])
  const map: Record<number, string> = {
    2: path(
      tile('computer', t.host, t.setup + '<br>anycon init'),
      tile('globe', t.signIn, 'hub.anycon.ai'),
      tile('lock', t.pair, '•••• ••••<br>•••• ••••'),
    ),
    4: `<h2>${t['notifications.title']}</h2>` + push(false) + down + push(true),
    7: path(cart(t.add, true), cart(t.empty, false), cart(t.again, true)),
    8: pane(
      line(t['workspace.label'], segment(t['workspace.worktree'], t['workspace.local'])) +
        line(t['workspace.basedOn'], '<div class="box">cart-demo　⌄</div>') +
        line(t['workspace.branch'], `<div class="box muted">${t['workspace.branchAuto']}</div>`) +
        line(t['options.agentAndModel'], 'Claude Code · Sonnet 5.5') +
        line(t['options.mode'], 'Always Ask'),
    ),
    // 命令和选项来自 agent，和演示一样不翻译。
    9: pane(
      line('Run command', `<em>${t['permission.waiting']}</em>`) +
        `<div class="box">$ npm test -- cart</div>
      <small>› ${t['permission.details']}</small><div class="box muted">${t['permission.note']}</div>` +
        line(button('Allow', true), button('Allow Bash for this session'), button('Deny')) +
        line(button(t['rules.record.button'])),
    ),
    12:
      pane(line(t['todos.title'], '<a>＋</a>')) +
      down +
      pane(
        `<b>${t['todos.addTitle']}</b><div class="box">${t.todo}<br><small>${t.note}</small></div>` +
          line(t['todos.project'], 'shop', button(t['todos.send'], true)),
      ),
    13: pane(
      `<b>${t['dispatch.title']}</b>` +
        line(t['todos.project'], 'shop') +
        line(t['options.agentAndModel'], 'Claude Code · Sonnet 5.5') +
        line(t['options.mode'], 'Always Ask') +
        `<small>${t['dispatch.workspace']}</small>
      <div><a>◉</a> ${t['dispatch.workspaceWorktree']}</div><div>○ ${t['dispatch.workspaceLocal']}</div>` +
        check(t['dispatch.noPush']) +
        end(t['dispatch.send']),
    ),
    14: pane(
      `<b>${t['todos.reviewPage.conclusion']}</b>${t.result}
      <small>${t['todos.reviewPage.changes_one'].replace('{{count}}', '1')}　<a>+2</a>　−0</small>
      <b>${t['todos.reviewPage.files']}</b><div class="box">cart.test.ts<br><a>+ expect(afterRemove).toBe(1)<br>+ expect(afterAdd).toBe(1)</a></div>` +
        line(
          button(t['todos.reviewPage.approve'], true),
          button(t['todos.reviewPage.rework']),
          button(t['todos.reviewPage.drop']),
        ),
    ),
    15:
      path(
        tile('clock', '09:00', t.copy),
        tile(
          'twin',
          t.judge,
          [t['twin.action.dispatch'], t['twin.action.ask_user'], t['twin.action.wait']].join(' · '),
        ),
      ) +
      down +
      path(tile('code', t['twin.action.dispatch']), tile('ok', t.review)),
    16: pane(
      `<b>${t['twin.scope']}</b>` +
        projects +
        line(t['twin.agent'], 'Claude Code') +
        line(t['twin.maxSessions'], '<div class="box">1</div>') +
        line(t['twin.dailyDispatches'], '<div class="box">1</div>') +
        save,
    ),
    17: path(
      pane(
        `<em>${t['todos.repeat.template']}</em><b>${t.check}</b>${t['todos.repeat.rule.weekdays'].replace('{{at}}', '09:00')}<small>${t['twin.eachCopy.label']}</small><a>${t['twin.eachCopy.twin']}</a>`,
      ),
      pane(`<em>${t['todos.repeat.from']}</em><b>${t.check}</b>12/15　09:00<a>${t['todos.handler.twin']}</a>`),
    ),
    18: pane(
      `<b>${t['twin.today.title']}</b>` +
        line(t['twin.today.judgeCalls'], '2') +
        line(t['twin.today.dispatches'], '1') +
        `<hr><b>${t['twin.runs']}</b>⌄　2026-12-15<small>09:02 · ${t['twin.trigger.tick']} · ${t['twin.result.done']}</small>
      <small>${t['twin.runJudges'].replace('{{count}}', '2')}</small>` +
        line(t.check, `<a>${t['twin.action.dispatch']}</a>`) +
        line(t.question, `<em>${t['twin.action.ask_user']}</em>`) +
        '<hr>›　2026-12-14',
    ),
    19:
      path(tile('list', t['flows.builtin.steps.plan']), tile('lock', t['flows.builtin.steps.approve'])) +
      down +
      `<div class="loop"><em>${t['flows.builtin.steps.each']}</em>${path(tile('code', t['flows.builtin.steps.build']), tile('role', t['flows.builtin.steps.review']))}<a>↶</a></div>` +
      down +
      path(tile('ok', t['flows.builtin.steps.wrap']), tile('mobile', t.review)),
    20: pane(
      `<b>${t['flows.builtin.steps.approve']}</b><em>${t['flows.draftItem'].replace('{{number}}', '1')}</em>` +
        field(t['flows.builtin.fields.title'], t.plan) +
        field(t['flows.builtin.fields.what'], t.goal) +
        field(t['flows.builtin.fields.done_when'], t.done) +
        line(button(t['flows.removeDraft'])) +
        line(button(t['flows.approveGate'], true), button(t['flows.stopGate'])),
    ),
    21:
      line(button(t['rules.record.button']), check(t['rules.always.label'])) +
      '<div class="row"><a>↘</a><a>↙</a></div>' +
      pane(field(t['rules.editor.text'], t.rule) + line(t['rules.editor.scope'], 'shop') + end(t['rules.editor.save'])),
    22: pane(
      `<b>${t['project.newTitle']}</b>` +
        segment(t['project.modeEmpty'], t['project.modeClone'], t['project.modeExisting']) +
        field(t['project.cloneUrl'], 'https://github.com/org/shop.git') +
        `<small>${t['project.cloneHint']}</small>` +
        field(t['project.nameOptional'], 'shop') +
        end(t['project.clone']),
    ),
    24: path(
      tile('computer', 'A', 'Agent'),
      tile('code', 'B · shop', t.files),
      tile('ok', 'C · Linux', t.tests + '<br>npm test'),
    ),
    25:
      pane(line('<em>A</em>', t['twinLinks.title'], button(t['twinLinks.add']))) +
      pane(
        line('<em>B</em>', t['nodeSettings.twin.usedByTitle']) +
          line('A · Twin', button(t['twinScope.button'])) +
          '<hr>' +
          projects +
          save,
      ),
    26:
      path(tile('role', t.planner), 'MCP', tile('code', t.worker)) +
      down +
      path(tile('lock', t.request), tile('mobile', t['inbox.title'])),
    27:
      `<div class="route">${tile('mobile', t.phone)}<a>→</a>${tile('globe', t.proxy, 'HTTPS')}<a>←</a>${tile('computer', t.host)}</div>` +
      '<small>↓　HTTP · WebSocket</small>' +
      path(tile('machines', 'hub', 'Docker'), tile('list', '/data', t.volume)),
    28:
      '<div class="box">anycon doctor</div>' +
      down +
      path(tile('computer', t.service), tile('code', 'Agent'), tile('globe', 'hub'), tile('lock', t.devices)),
  }
  return map
}

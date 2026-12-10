// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Loopar CLI",
  module: "loopar-webpage",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "loopar_cli_menu_content",
      element: MENU_CONTENT,
      data: { key: "loopar_cli_menu_content", id: "loopar_cli_menu_content", name: "loopar_cli_menu_content" },
      elements: [
        {
          node: "cli-commands",
          element: MARKDOWN,
          data: {
            label: "Commands",
            key: "cli-commands",
            id: "cli-commands",
            name: "cli-commands",
            value: `# CLI & TUI

Loopar ships a CLI that drives the core through a **project-local PM2 daemon**. Run commands with \`yarn <command>\` from the project root.

> **Mode is global.** Development (Vite + HMR) or production (prebuilt bundle) applies to the whole core — toggle it with \`m\` in the TUI or \`yarn prod\`. It is not a per-tenant or per-command setting.

---

## Lifecycle

\`\`\`bash
yarn start               # open the TUI (and start the core if it is down)
yarn serve               # headless boot in the mode config/core.json says (servers, CI)
yarn prod                # switch the core to production (needs a build) and boot
yarn stop                # stop the core (or a named process: yarn stop build-watch)
yarn restart             # restart the core (re-reads config/core.json)
yarn delete [proc]       # remove the core (or a process) from the PM2 registry
yarn kill                # kill every process AND the daemon (clean slate)
\`\`\`

## Tenants

\`\`\`bash
yarn tenant list         # every tenant and its status
yarn tenant on  my-site  # turn a tenant on
yarn tenant off my-site  # turn it off (it serves a "suspended" page; data is kept)
\`\`\`

## Inspection

\`\`\`bash
yarn tui                 # same as yarn start
yarn logs                # tail every process
yarn logs loopar-core    # tail one process
\`\`\`

## Operations

\`\`\`bash
yarn startup                     # reboot-safe boot hook (run once on a server)
yarn backup ...                  # tenant backups — see the Backups page
yarn admin-reset <site> [email]  # create the Administrator or give it a temporary password
yarn mfa-reset <site> <user>     # turn 2FA off for a user who lost their phone and codes
yarn integrity <site> [--fix-empty] [--sync]  # data-integrity report — see Data Integrity
yarn migrate                     # one-shot: legacy sites/<t>/.env → config.json
\`\`\`

## Build

\`\`\`bash
yarn build               # full production build (versioned release, atomic swap)
yarn watch               # background builder → build/staging (stop: yarn stop build-watch)
yarn activate            # promote build/staging to a new live release (fast deploy)
\`\`\`

## Tests

\`\`\`bash
yarn test                # unit + integration
yarn test:unit           # pure modules only
\`\`\`

Every command also works as \`node bin/cli/index.js <command>\`; \`node bin/cli/index.js help\` lists them.
`,
          },
        },
        {
          node: "cli-tui",
          element: MARKDOWN,
          data: {
            label: "TUI",
            key: "cli-tui",
            id: "cli-tui",
            name: "cli-tui",
            value: `## The TUI

\`yarn start\` opens the terminal tenant manager: the core's state, every tenant with its backups and live logs, the test runner, and every server and tenant action — with the mouse or the keyboard.

| Key | Action |
|-----|--------|
| \`Tab\` | Next tab (Tenants · Logs · Tests) |
| \`r\` / \`m\` / \`c\` / \`n\` | Restart the server · switch Prod / Dev · start the core when it is down · new tenant |
| \`o\` / \`s\` / \`t\` | Open · start · stop the selected tenant |
| \`b\` / \`Enter\` / \`Delete\` | Back up · restore · delete a backup (tenant panel) |
| \`e\` / \`d\` | Reset / destroy a tenant (asks you to type its name) |
| \`q\` | Quit the TUI (the core keeps running) |

The full guide — screen, tabs, alerts and every key — is in [Getting Started](/getting-started) → *First Run* → **TUI**.

> Always use the \`yarn\` commands instead of a global \`pm2\` — they target the project's own daemon.
`,
          },
        },
      ],
    },
  ],
  seo: "{\"title\":\"CLI & Terminal Manager (TUI) | Loopar Docs\",\"description\":\"Every Loopar command — start, serve, prod, tenants, logs, builds, backups and resets — plus the keys of the interactive terminal manager.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

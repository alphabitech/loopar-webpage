// The entity's definition, written by the Loopar designer.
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

Loopar ships a CLI that drives the core through its **own supervisor** — one per project, state in \`.loopar/\`. Run commands with \`bun run <command>\` from the project root.

> **Mode is global.** Development (Vite + HMR) or production (prebuilt bundle) applies to the whole core — toggle it with \`m\` in the TUI or \`bun run prod\`. It is not a per-tenant or per-command setting.

---

## Lifecycle

\`\`\`bash
bun run start               # open the TUI (and start the core if it is down)
bun run serve               # headless boot in the mode config/core.json says (servers, CI)
bun run prod                # switch the core to production (needs a build) and boot
bun run stop                # stop the core (or a named process: bun run stop build-watch)
bun run restart             # restart the core (re-reads config/core.json; no downtime in production on Linux)
bun run kill                # stop every process AND the supervisor (clean slate)
bun bin/cli/index.js delete [proc]   # remove the core (or a process) from the supervisor
\`\`\`

Every start and restart first prepares the machine for the edge: low ports for Bun on Linux, no old Caddy holding :80/:443 (see [Getting Started](/getting-started) → *Domains & HTTPS*).

## Tenants

\`\`\`bash
bun run tenant list         # every tenant and its status
bun run tenant on  my-site  # turn a tenant on
bun run tenant off my-site  # turn it off (it serves a "suspended" page; data is kept)
\`\`\`

## HTTPS certificates

\`\`\`bash
bun run certs                                   # every public domain: days left, last error
bun run certs email you@example.com             # Let's Encrypt contact
bun run certs email you@example.com --staging   # Let's Encrypt's test CA (--production to go back)
bun run certs renew my-site.com                 # renew on the core's next pass (≤ 1 minute)
\`\`\`

## Inspection

\`\`\`bash
bun run tui                 # same as bun run start
bun run logs                # tail every process
bun run logs loopar-core    # tail one process
\`\`\`

## Operations

\`\`\`bash
bun run supervisor                  # is it running, and does systemd / launchd keep it alive?
bun run supervisor install          # hand it over to them (run once on a server)
bun run supervisor uninstall        # take it back
bun run backup ...                  # tenant backups — see the Backups page
bun run admin-reset <site> [email]  # create the Administrator or give it a temporary password
bun run mfa-reset <site> <user>     # turn 2FA off for a user who lost their phone and codes
bun run integrity <site> [--fix-empty] [--sync]  # data-integrity report — see Data Integrity
\`\`\`

## Build

\`\`\`bash
bun run build               # full production build (versioned release, atomic swap)
bun run watch               # background builder → build/staging (stop: bun run stop build-watch)
bun run activate            # promote build/staging to a new live release (fast deploy)
\`\`\`

## Tests

\`\`\`bash
bun run test                # unit + integration
bun run test:unit           # pure modules only
bun run check               # TypeScript check (server + client)
\`\`\`

Every command also works as \`bun bin/cli/index.js <command>\`; \`bun bin/cli/index.js help\` lists them.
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

\`bun run start\` opens the terminal tenant manager: the core's state, every tenant with its backups and live logs, the test runner, and every server and tenant action — with the mouse or the keyboard.

| Key | Action |
|-----|--------|
| \`Tab\` | Next tab (Tenants · Logs · Tests) |
| \`r\` / \`m\` / \`c\` / \`n\` | Restart the server · switch Prod / Dev · start the core when it is down · new tenant |
| \`o\` / \`s\` / \`t\` | Open · start · stop the selected tenant |
| \`b\` / \`Enter\` / \`Delete\` | Back up · restore · delete a backup (tenant panel) |
| \`e\` / \`d\` | Reset / destroy a tenant (asks you to type its name) |
| \`q\` | Quit the TUI (the core keeps running) |

The full guide — screen, tabs, alerts and every key — is in [Getting Started](/getting-started) → *First Run* → **TUI**.

> Never run Loopar commands with \`sudo\`: project files would become root-owned. The only root steps (low ports on Linux, the boot service) are printed for you to run once.
`,
          },
        },
      ],
    },
  ],
  seo: "{\"title\":\"CLI & Terminal Manager (TUI) | Loopar Docs\",\"description\":\"Every Loopar command — start, serve, prod, tenants, certificates, logs, builds, backups and resets — plus the keys of the interactive terminal manager.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

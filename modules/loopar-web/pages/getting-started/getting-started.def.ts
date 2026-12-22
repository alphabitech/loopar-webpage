// The entity's definition, written by the Loopar designer.
export default defineEntity({
  __document_status__: "Active",
  id: "41",
  name: "Getting Started",
  module: "loopar-web",
  doc_structure: [
    {
      element: MENU_CONTENT,
      data: {
        key: "getting_started_menu_content",
        id: "getting_started_menu_content",
        name: "getting_started_menu_content",
      },
      elements: [
        {
          element: MARKDOWN,
          data: {
            label: "Quick Start",
            key: "md_quick_start",
            id: "quick-start",
            name: "md_quick_start",
            value: `# Quick Start

Loopar needs only [Bun](https://bun.sh) 1.4+:

\`\`\`bash
curl -fsSL https://bun.sh/install | bash        # if you don't have Bun yet
git clone https://github.com/alphabitech/loopar-framework.git my-project
cd my-project
bun install
bun run start
\`\`\`

That:

1. Installs every dependency with Bun
2. Creates the default **dev** site
3. Opens the **TUI** (the terminal tenant manager), which starts the Loopar core

Then open the URL the TUI shows (press \`o\`), for example:

\`\`\`
http://dev.localhost
\`\`\`

The **install wizard** asks for your database, your organization and the Administrator account. When it finishes you land in the **Desk** — Loopar's visual development environment.

> **How it runs:** Loopar runs as **one Bun process, the core**. Every site (tenant) is served from that process, each with its own database, configuration and domain. Loopar's own supervisor keeps the core alive, and the core's **edge** serves every tenant domain on :80/:443 — with automatic Let's Encrypt certificates in production. No PM2, no Caddy, no nginx.
`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "Prerequisites",
            key: "md_prerequisites",
            id: "prerequisites",
            name: "md_prerequisites",
            value: `# Prerequisites

Before installing Loopar, ensure your system meets the following requirements:

---

## Required

| Requirement | Version | Notes |
|-------------|---------|-------|
| **Bun** | 1.4+ | The only requirement: it installs, runs, builds and tests Loopar, brings SQLite and PostgreSQL clients, and serves HTTP/HTTPS. Checked on install, by the CLI and when the core boots |

> Node.js, Yarn, npm and PM2 are **not** used. Run every command with \`bun\` / \`bun run\`.

Nothing else is needed to run in production: Loopar keeps its core alive with its own supervisor and serves its domains — with automatic HTTPS — through its built-in **edge**. You don't install a process manager or a reverse proxy.

---

## Database (one of the following)

| Database | Client | Recommended For |
|----------|--------|----------------|
| SQLite | Built into Bun (\`bun:sqlite\`) | Development & small deployments |
| PostgreSQL | Built into Bun (\`Bun.SQL\`) | Advanced features & scalability |
| MySQL / MariaDB | \`mysql2\` | Production environments |
| SQL Server | \`tedious\` (add it: \`bun add tedious\`) | Microsoft-based infrastructure |
| Oracle | \`oracledb\` (add it: \`bun add oracledb\`) | Enterprise Oracle environments |

---

## Verify Your Environment

\`\`\`bash
bun --version
# 1.4.x or newer
\`\`\`

### Installing Bun

\`\`\`bash
# macOS / Linux
curl -fsSL https://bun.sh/install | bash

# Upgrade later
bun upgrade
\`\`\`

Install it with the user that runs Loopar — never with \`sudo\`. See [bun.sh](https://bun.sh) for Windows and other options.`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "Installation",
            key: "md_installation",
            id: "installation",
            name: "md_installation",
            value: `# Installation

---

## Install from Git

\`\`\`bash
git clone https://github.com/alphabitech/loopar-framework.git my-project
cd my-project
bun install
\`\`\`

\`bun install\` checks your Bun version and creates the \`dev\` site if it doesn't exist yet.

> Use \`bun install\` only: npm, pnpm and Yarn are not supported — the project's lockfile is \`bun.lock\`.

---

## Start Loopar

\`\`\`bash
bun run start
\`\`\`

\`bun run start\` opens the **TUI** (interactive tenant manager) and starts the core if it is down. Press \`o\` (or click the URL) to open the site.

On a server without an interactive terminal, boot the core headless instead:

\`\`\`bash
bun run serve
\`\`\`

---

## Verify Installation

Open the URL in your browser:

\`\`\`
http://dev.localhost
\`\`\`

(or \`http://dev.localhost:3000\`, straight to the core's port). You should see the install wizard.
`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "Domains & HTTPS",
            key: "md_manual_dependencies",
            id: "manual-dependencies",
            name: "md_manual_dependencies",
            value: `# Domains & HTTPS

Loopar serves its own domains: the core's **edge** listens on **:80** and **:443** and gets a free [Let's Encrypt](https://letsencrypt.org) certificate for every public domain of your tenants and websites. There is nothing to install or configure by hand.

---

## How a domain gets HTTPS

1. Point the domain's DNS (an \`A\` record) to the server.
2. Set it as a tenant's **Domain** — or as one of its **Websites** — in the Tenant Manager.
3. Within a minute the edge checks the domain reaches this server, completes Let's Encrypt's \`http-01\` challenge on :80 and serves the certificate on :443. Plain http is redirected to https.

Certificates renew by themselves (30 days before they expire). Each domain succeeds or fails on its own, and a certificate is only replaced by a newer valid one: a failed renewal keeps serving the old certificate and retries with growing pauses, so a misconfigured domain never runs into Let's Encrypt's limits.

In development HTTPS is off: the edge serves \`*.localhost\` on :80 (no port in the URL) and the core's port keeps working.

---

## Certificates from the terminal

\`\`\`bash
bun run certs                                   # every public domain: days left, last error
bun run certs email you@example.com             # contact for Let's Encrypt's expiry notices
bun run certs email you@example.com --staging   # Let's Encrypt's test CA (untrusted certs, generous limits)
bun run certs email you@example.com --production
bun run certs renew shop.example.com            # renew on the core's next pass (≤ 1 minute)
\`\`\`

Restart the core (\`bun run restart\`) after changing the email or the CA. Certificates live in \`certs/\` at the project root — keep it out of git (private keys).

---

## What Loopar prepares on the machine

Every time the core starts or restarts, Loopar makes sure the edge can work:

- **Linux:** lets the Bun binary bind ports below 1024 without root (\`setcap cap_net_bind_service\`). A Bun upgrade drops that permission; it is granted again on the next start.
- **A Caddy left from an older setup** is stopped and kept from starting again (it would hold :80/:443).

Steps that need root go through \`sudo -n\`. If sudo asks for a password, the step is skipped and the exact command to run once is printed in the logs, for example:

\`\`\`bash
sudo setcap cap_net_bind_service=+ep "$(readlink -f "$(which bun)")"
\`\`\`

macOS lets normal users bind :80/:443 out of the box.

---

## Settings — \`config/core.json\` → \`edge\`

| Key | Default | Meaning |
|-----|---------|---------|
| \`enabled\` | \`true\` | \`false\`: no :80/:443 — tenants on the core port only (a second Loopar install on the machine, or another proxy in front) |
| \`https\` | on in production | Get certificates and serve :443 |
| \`email\` | — | Contact for Let's Encrypt |
| \`staging\` | \`false\` | Use Let's Encrypt's staging CA |
| \`httpPort\` / \`httpsPort\` | \`80\` / \`443\` | Edge ports |
| \`redirectHttp\` | \`true\` | http → https for domains with a certificate |
| \`renewBeforeDays\` | \`30\` | Renew when this many days are left |
| \`preflight\` | \`true\` | Check a domain reaches this server before asking the CA |

> Only one program can listen on :80 at a time. With two Loopar installs on one machine, set \`"edge": { "enabled": false }\` on one of them.`,
          },
          imageProps: {},
          style: {},
        },
        {
          node: "gs_first_run",
          element: TABS,
          data: { label: "First Run", key: "gs_first_run", id: "first-run", name: "gs_first_run" },
          elements: [
            {
              node: "gs_tab_tui",
              element: TAB,
              data: { label: "TUI", key: "gs_tab_tui", id: "gs_tab_tui", name: "gs_tab_tui" },
              elements: [
                {
                  element: MARKDOWN,
                  data: {
                    label: "TUI",
                    key: "md_tui",
                    id: "tui",
                    name: "md_tui",
                    value: `\`bun run start\` — or the installer, as its last step — leaves the terminal open as Loopar's **control console**: the TUI. It starts the core when it is down, shows the state of every tenant and lets you run every server and tenant operation without leaving the terminal. The mouse works everywhere — every button and tab can be clicked.

\`\`\`bash
bun run start      # open the TUI (bun run tui does the same)
\`\`\`

**Next:** open the site — click its URL or press \`o\`. A new site greets you with the **install wizard** (next tab).

> The TUI is its own workspace package (\`packages/tui\`, \`loopar-tui\`). Quitting it (\`q\`) closes the console only: **the core keeps running** under Loopar's supervisor and every tenant keeps serving.

---

## The Screen

\`\`\`
 ◆ LOOPAR  Tenant Manager  core :3000 · development   ● server up
 ┌─────────┐┌──────┐┌─────────┐               ┌─────────┐┌──────┐┌─────┐┌──────┐
 │ TENANTS ││ LOGS ││  TESTS  │               │ Restart ││ Prod ││ New ││ Quit │
 └─────────┘└──────┘└─────────┘               └─────────┘└──────┘└─────┘└──────┘
 TENANTS 12    │ ALFRED ▶ on  http://alfred.localhost/desk ↗
 ▶ DEV       ◆ │ ┌───────────┐┌────────┐        ┌──────┐┌───────────────┐┌───────┐┌─────────┐
 ▶ ALFRED      │ │ 1 Backups ││ 2 Logs │        │ Stop ││ Control plane ││ Reset ││ Destroy │
 ■ BELLA       │ └───────────┘└────────┘        └──────┘└───────────────┘└───────┘└─────────┘
 ▶ GYM         │   …the selected tab's content (backups tree or live logs)…
\`\`\`

The layout follows one rule: **tabs on the left, actions on the right**, at every level.

| Area | What it holds |
|------|---------------|
| **Header** | The core's port and mode, and its state: \`● server up\` or \`✖ server down · press c\` |
| **Top row** | The console tabs — **Tenants**, **Logs**, **Tests** — and the **server actions**: **Restart**, **Prod / Dev** (it shows the mode you would switch *to*), **New** tenant, **Quit** |
| **Sidebar** | Every tenant: \`▶\` on, \`■\` off, \`◆\` control plane |
| **Panel** | The selected tenant: its link, its tabs (**Backups**, **Logs**) and its actions (**Start/Stop** — one switch —, **Control plane**, **Reset**, **Destroy**) |

---

## Tenants Tab

Select a tenant in the sidebar; its panel opens on the right. Click the tenant's URL to open its Desk in the browser (\`o\` does the same; a tenant that is off offers to turn on first).

### Backups

The tenant's backups drawn as a **lineage tree**, like the Backups page of the Desk: **You are here** marks the backup the tenant's current state comes from.

| Action | Key | |
|--------|-----|---|
| **Back up** | \`b\` | A manual backup now (copied to the remote destination when one is configured) |
| **Restore** | \`Enter\` | Brings the tenant back to the selected backup. You type the tenant's name to confirm; its current state is saved first as a *pre-restore* backup |
| **Delete** | \`Delete\` / \`⌫\` | Deletes the selected backup (here and remote) |

When the server is up the restore runs **inside the core** — the same job as the Desk, with requests to that tenant held while it runs. When the server is down the TUI restores it by itself (native dumps only).

### Logs

The tenant's log lines **live**, newest last, with time stamps. Scroll up to pause; \`End\` (or the **Follow** button) resumes following. It is the **same source** the browser Debugger shows for that tenant.

---

## Logs Tab

The core's whole log stream — every tenant together, each line tagged with its tenant. \`a\` switches between the core and every supervised process; arrows and \`PgUp/PgDn\` scroll, \`f\` follows again, \`F5\` reloads.

## Tests Tab

Runs the framework's test suite against **throwaway tenants** that are created and removed for each test file — your sites are never touched. Pick files on the left (\`Space\`, or double-click to run one), watch the results on the right: failures first, with their diff and the line that failed, then the output tail. While a run is going, the panel shows the file and test running now.

| Key | Runs |
|-----|------|
| \`a\` | Every test |
| \`u\` / \`i\` | Unit / integration only |
| \`Enter\` | The picked files |
| \`f\` | The files that failed in the last run |
| \`x\` | Stops the run |

---

## Alerts

- **Working.** Operations that leave the console's picture untrue while they run — **Restart**, **Prod ⇄ Dev**, **New**, **Restore**, **Reset**, **Destroy** — show a modal with their steps until they finish; nothing else can be pressed meanwhile. A restart waits until the core really answers on its port. If the steps stop moving for a minute, \`Esc\` hides the modal (the operation keeps running and the header shows it).
- **Notices.** Errors and the outcome of important operations appear in a modal with an **OK** button (\`Enter\` / \`Esc\` close it), so they are not missed on a large screen. Routine messages stay in the status line at the bottom.
- **Confirmations.** Anything that disconnects users or deletes data asks first; **Reset**, **Destroy** and **Restore** ask you to type the tenant's name.

\`Ctrl + C\` always quits the TUI.

---

## Keyboard Reference

| Where | Keys |
|-------|------|
| Everywhere | \`Tab\` / \`Shift+Tab\` next / previous tab · \`q\` quit · \`Ctrl+C\` quit |
| Server | \`r\` restart · \`m\` switch Prod / Dev · \`c\` start the core when it is down · \`n\` new tenant |
| Tenants | \`↑ ↓\` (\`j k\`, \`PgUp PgDn\`, \`Home End\`) move · \`← →\` sidebar / panel · \`1\` backups · \`2\` logs · \`F5\` refresh |
| Selected tenant | \`o\` open · \`s\` start · \`t\` stop · \`p\` control plane · \`e\` reset · \`d\` destroy |
| Backups | \`b\` back up · \`Enter\` restore · \`Delete\` / \`⌫\` delete |
| Logs | \`L\` every process · \`a\` core ↔ all · \`f\` follow · \`Esc\` back |
| Tests | \`T\` open · \`Space\` pick · \`Enter\` run picked · \`a u i f\` run · \`x\` stop · \`← →\` list / results |

---

## On a Server

- **Install links.** A tenant installed through a public IP or domain needs the one-time **install link** the TUI prints for it (see the *Install Wizard* tab). Local and LAN installs open the wizard directly.
- **No terminal?** Boot the core headless with \`bun run serve\`; the TUI can be opened any time later over SSH with \`bun run start\` — it attaches to the running core.
- **Never with \`sudo\`.** Run \`bun run start\` as your normal user (see *Troubleshooting*).

Every TUI action also exists as a CLI command — see the [CLI](/cli) page.
`,
                  },
                  imageProps: {},
                  style: {},
                  node: "gs_md_tui",
                },
              ],
            },
            {
              node: "gs_tab_wizard",
              element: TAB,
              data: { label: "Install Wizard", key: "gs_tab_wizard", id: "gs_tab_wizard", name: "gs_tab_wizard" },
              elements: [
                {
                  element: MARKDOWN,
                  data: {
                    label: "Setup Wizard",
                    key: "md_setup_wizard",
                    id: "setup-wizard",
                    name: "md_setup_wizard",
                    value: `The first time you open a new site — from the link in the TUI — Loopar shows a step-by-step install wizard.

---

## Step 1: Database

Pick the database engine and the **server connection** (host, port, user, password). You don't name the database: the installer creates one for the site, with a name derived from your organization.

| Engine | Notes |
|--------|-------|
| **SQLite** | Zero configuration — a file under \`sites/<site>/database/\`. Ideal for development |
| **MySQL / MariaDB** | Production |
| **PostgreSQL** | Production, advanced features |
| **SQL Server / Oracle** | Existing Microsoft or Oracle infrastructure |

---

## Step 2: Organization

Your organization's name and basic details. They seed the **Company** record (identity, address, brand colors, currency, time zone), which letterheads and prints use later. You can complete it at any time from the Desk.

---

## Step 3: Administrator

The email and password of the **Administrator** account. The password must be strong.

---

## Completing Setup

When you click **Install**:

1. The database schema is created
2. The core app (\`loopar\`) and its data are installed
3. The Administrator user is created
4. You are taken to the Desk

If anything fails, the whole first install is **rolled back** and the wizard stays available — a site only counts as installed once its Administrator exists.

> **Installing on a remote server:** local and LAN installs open the wizard directly. When you install through the server's public IP or domain, the wizard needs the **install link** that the TUI prints for the site — it carries a one-time token, so nobody else can take over a fresh site. After the install the token stops working.

> **Lost the Administrator password?** \`bun run admin-reset <site> [email]\` creates the Administrator or gives it a new temporary password.
`,
                  },
                  imageProps: {},
                  style: {},
                  node: "gs_md_setup_wizard",
                },
              ],
            },
          ],
        },
        {
          element: MARKDOWN,
          data: {
            label: "Architecture Overview",
            key: "md_architecture",
            id: "architecture",
            name: "md_architecture",
            value: `# Architecture Overview

Loopar runs as **one Bun process — the core** — that serves every site (tenant). Each request is routed to its tenant by host name; each tenant keeps its own database, configuration, users and domain.

![Loopar single-core multi-tenant architecture](/assets/public/home-multitenant.svg)

### Key Concepts

| Concept | Description |
|---------|-------------|
| **Core** | The single process (\`loopar-core\`) that owns the HTTP server and serves every tenant |
| **Tenant** | An independent site under \`sites/<name>/\` with its own database, config, users and domain |
| **dev site** | The default tenant, where you build apps and manage the others |
| **Mode** | \`development\` (Vite + HMR) or \`production\` (prebuilt bundle) — a **global** switch of the core, not per tenant |
| **Supervisor** | Loopar's own process manager: keeps the core alive, restarts it without downtime, brings it back after a reboot |
| **Edge** | The core's front door on :80/:443 — every tenant domain, automatic HTTPS certificates |

Because every tenant runs inside the same process, a code update reaches all of them at once, and turning a tenant on or off doesn't start or stop any process.
`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "Project Structure",
            key: "md_project_structure",
            id: "project-structure",
            name: "md_project_structure",
            value: `# Project Structure

\`\`\`
my-project/
├── apps/                    # Applications, shared by every tenant
│   └── loopar/              # The core app
│       ├── installer.json   # App manifest
│       ├── jobs.ts          # Scheduled jobs (optional)
│       └── modules/
│           └── core/
│               ├── entities/<entity>/   # .def.ts + model + controller + client/
│               ├── pages/<page>/
│               └── ...
├── config/
│   └── core.json            # Core settings: port, mode, host, edge, Redis
├── sites/                   # One folder per tenant
│   └── dev/
│       ├── config.json      # Tenant config: domain, status, websites, secrets
│       ├── config/
│       │   └── db.config.json   # Database connection
│       ├── database/        # SQLite file (when using SQLite)
│       ├── public/uploads/  # Tenant uploads
│       └── sessions/
├── certs/                   # HTTPS certificates of the edge (out of git)
├── backups/<tenant>/        # Tenant backups
├── build/releases/<tag>/    # Production builds (dist → current release)
├── .loopar/                 # Supervisor state: socket, pid, logs
├── packages/                # Framework workspace packages
│   ├── loopar/              # Core framework (server, client, edge, supervisor)
│   ├── db-env/              # Knex-based data layer (Bun SQLite / PostgreSQL clients)
│   ├── tui/                 # The terminal tenant manager
│   └── ...                  # react-env, tailwind-env, markdown, shadcn…
├── bin/                     # cli/, build/, setup/
└── test/                    # unit/ and integration/ suites
\`\`\`

### Key Directories

| Directory | Purpose |
|-----------|--------|
| \`apps/\` | Applications available to every tenant (installed per tenant) |
| \`config/core.json\` | Server-wide settings — nothing per tenant |
| \`sites/<tenant>/\` | Each tenant's configuration and data |
| \`certs/\` | The edge's certificates and ACME account (private keys) |
| \`backups/\` | Backup archives, one folder per tenant |
| \`packages/\` | Internal framework packages |

### File Types

All the code is TypeScript, run directly by Bun.

| File | Purpose |
|------|--------|
| \`<entity>.def.ts\` | The entity's definition — elements, metadata and structure (written by the designer) |
| \`<entity>.ts\` | Model — server-side business logic (optional) |
| \`<entity>-controller.ts\` | Controller — HTTP actions (optional) |
| \`client/<entity>-*.tsx\` | Client-side React views (optional) |
| \`sites/<t>/config.json\` | Tenant configuration |
`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "CLI",
            key: "md_pm2_commands",
            id: "pm2-commands",
            name: "md_pm2_commands",
            value: `# CLI & Process Management

Loopar ships a CLI that drives the core through its **own supervisor** (one per project, state in \`.loopar/\`). The everyday commands:

\`\`\`bash
bun run start          # open the TUI (and start the core if it is down)
bun run logs           # tail the logs
bun run restart        # restart the core (no downtime in production on Linux)
bun run tenant list    # tenants and their status
bun run build          # production build
bun run prod           # switch the core to production and boot
bun run certs          # HTTPS certificates of every public domain
\`\`\`

> **Mode is global.** Development (Vite + HMR) or production (prebuilt bundle) applies to the whole core — toggle it with \`m\` in the TUI or \`bun run prod\`.

The full list of commands and TUI keys is on the [CLI](/cli) page.
`,
          },
          imageProps: {},
          style: {},
        },
        {
          data: {
            label: "Tenant Management",
            key: "md_tenant_management",
            id: "tenant-management",
            name: "md_tenant_management",
            value: `# Tenant Management

Tenants are managed from the **TUI** (\`bun run start\`) or from the **Tenant Manager** in the Desk of your dev site.

---

## Accessing Tenant Manager

1. Open \`http://dev.localhost/desk\`
2. Open **Tenant Manager** (or search it with \`Ctrl/⌘ + K\`)

---

## Creating a New Tenant

1. Click **New**
2. Fill in:
   - **Name** — unique identifier (e.g. \`my-client\`); it becomes \`sites/my-client/\`
   - **Domain** — optional: \`my-client.localhost\` locally, or a public domain
   - **Websites** — optional: extra domains served from this tenant (see the Website page)
3. Save, then **Open** the tenant: its install wizard creates the database, organization and Administrator

There is no port to choose: every tenant is served by the core on its single port and reached by host name (\`my-client.localhost\` works locally without DNS).

---

## Tenant Actions

| Action | Description |
|--------|-------------|
| **Open** | Open the tenant's Desk (or its install link if not installed) |
| **Start / Stop** | Turn the tenant on or off inside the core. Off tenants answer with a suspended page; nothing is deleted |
| **Restart** | Re-initialize the tenant (reloads its configuration and apps) |
| **Reset** | Wipe the tenant's database and start over from the install wizard |
| **Destroy** | Delete the tenant completely: its database and \`sites/<name>/\` (the edge stops serving its domain) |
| **Core: Dev / Prod** | Switch the **whole core** between development and production |
| **Build / Deploy** | Full rebuild, or promote \`build/staging\` to a new live release |

---

## Tenant Lifecycle

\`\`\`
Create → Install wizard → Build your apps → Assign a domain → Live (https://my-client.com)
                                                ↑
                                 one core, one mode for every tenant
\`\`\`
`,
          },
          element: MARKDOWN,
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "Production Deployment",
            key: "md_production",
            id: "production",
            name: "md_production",
            value: `# Production Deployment

---

## Prerequisites

1. A Linux server with **Bun** installed for the user that runs Loopar (never root)
2. Each tenant **domain pointing** to the server's IP
3. **Ports 80/443 open** to the internet (keep the core port, 3000 by default, closed)

---

## Step 1: Install and Build

\`\`\`bash
git clone https://github.com/alphabitech/loopar-framework.git my-project
cd my-project
bun install
bun run certs email you@example.com     # contact for Let's Encrypt
bun run build
\`\`\`

The build writes a versioned release under \`build/releases/<tag>/\` and swaps the \`dist\` symlink atomically — the previous release keeps serving until the new one is ready.

## Step 2: Switch the Core to Production

\`\`\`bash
bun run prod
\`\`\`

(or \`m\` in the TUI, or **Core: Prod** in the Tenant Manager). \`bun run prod\` refuses to switch when there is no build.

Before the core starts, Loopar prepares the machine: it lets Bun bind :80/:443 and stops any old Caddy that would hold them (see [Domains & HTTPS](#manual-dependencies)).

## Step 3: Assign Domains

In the Tenant Manager, set each tenant's **Domain** (e.g. \`myapp.com\`) and save. The edge requests its certificate within a minute. Check with:

\`\`\`bash
bun run certs
\`\`\`

## Step 4: Survive Reboots

\`\`\`bash
bun run supervisor install
\`\`\`

Run it once per server. It hands Loopar's supervisor over to systemd (launchd on macOS), which starts it with the machine and again if it dies. It uses \`sudo\` for that, and the sites are down for a few seconds. \`bun run supervisor\` shows its state.

---

## What Happens Behind the Scenes

\`\`\`
browser ──https──► Loopar core — edge (:80 / :443, automatic certificates)
                     │  Host → tenant
          ┌──────────┼──────────┐
          ▼          ▼          ▼
       client-a   client-b   dev …   (own database, config, users)
\`\`\`

One process, no proxy in between: the same Bun process terminates TLS and renders the tenant.

---

## Production vs Development

| Aspect | Development | Production |
|--------|-------------|------------|
| Mode (\`config/core.json\` → \`nodeEnv\`) | \`development\` | \`production\` |
| Client code | Vite middleware + HMR | Prebuilt, compressed bundle |
| Edge | :80 only (\`*.localhost\` without port) | :80 + :443 with automatic certificates |
| Restart | Stop + start | New core takes over before the old one drains (no downtime, Linux) |
| Debugger | On by default | Off unless \`"debug": true\` |
| Test runs from the Desk | Allowed | Disabled |

The mode applies to **every tenant** at once: one core, one mode.

---

## Updating

\`\`\`bash
git pull
bun run deps          # reproducible install, only when dependencies changed
bun run build
bun run restart
\`\`\`

Then update each app from the **App Manager** of every tenant that uses it (schema changes are applied per tenant). A safety backup is taken before an app is installed or updated.
`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "Troubleshooting",
            key: "md_troubleshooting",
            id: "troubleshooting",
            name: "md_troubleshooting",
            value: `# Troubleshooting

Common issues and their solutions.

---

## Wrong Bun Version

\`\`\`
Loopar needs Bun 1.4 or newer
\`\`\`

**Solution:**

\`\`\`bash
bun upgrade
bun --version
\`\`\`

---

## The Core Doesn't Start

\`\`\`bash
# See why
bun run logs loopar-core

# Is the port already in use?
lsof -nP -iTCP:3000 -sTCP:LISTEN

# Clean slate: stop everything (and the supervisor) and start again
bun run kill
bun run start
\`\`\`

The TUI header shows the core state (\`● server up\` / \`✖ server down\`); press \`c\` to start it.

---

## Database Connection Failed

\`\`\`
Error: Access denied for user 'root'@'localhost'
\`\`\`

**Solutions:**

1. Verify database credentials in the setup wizard
2. Ensure the database server is running
3. Check that the database user has proper permissions:

\`\`\`sql
CREATE DATABASE loopar_db;
GRANT ALL PRIVILEGES ON loopar_db.* TO 'user'@'localhost';
FLUSH PRIVILEGES;
\`\`\`

---

## A Domain Has No Certificate

\`\`\`bash
bun run certs        # shows each domain's last error and next try
\`\`\`

**Common causes:**

- **DNS** doesn't point to this server yet (\`dig myapp.com\`).
- **Port 80 closed** in the server's or the cloud provider's firewall — Let's Encrypt validates over http on :80.
- **Cloudflare proxy** (orange cloud) with *Always Use HTTPS*: the http check gets redirected. Turn that option off for the domain (or use DNS only).

After fixing the cause, ask for it right away instead of waiting for the next try:

\`\`\`bash
bun run certs renew myapp.com
\`\`\`

---

## The Edge Can't Take :80 / :443

The logs say \`No permission to listen on :80\` or \`Port 80 is in use\`.

- **No permission (Linux):** restart the core with \`bun run restart\` — Loopar grants Bun the low ports through sudo. If sudo needs a password, run once:

  \`\`\`bash
  sudo setcap cap_net_bind_service=+ep "$(readlink -f "$(which bun)")"
  \`\`\`

- **In use:** another web server holds the port. Find it with \`sudo lsof -nP -iTCP:80 -sTCP:LISTEN\` and stop it (a Caddy from an older setup is stopped automatically). If it's another Loopar install on the same machine, set \`"edge": { "enabled": false }\` in one of them.

---

## A Tenant Shows a "Suspended" Page

The tenant is turned off. Turn it on:

\`\`\`bash
bun run tenant on my-site
\`\`\`

or **Start** it from the Tenant Manager / TUI (\`s\`).

---

## Permission Errors (EACCES)

\`\`\`
Error: EACCES: permission denied, open '...'
\`\`\`

**Never fix this with \`sudo\`.** Loopar only writes inside your project folder — a normal user already has all the access it needs. An \`EACCES\` almost always means a past \`sudo\` run left root-owned files behind, which breaks every later run without it.

Reclaim ownership instead of escalating:

\`\`\`bash
# See what a past sudo run left behind
sudo find . -user root | head

# Take your files back (one time)
sudo chown -R "$(whoami)" .
\`\`\`

Then always run \`bun run start\` / \`bun run serve\` as your normal user — never with \`sudo\`.`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "Next Steps",
            key: "md_next_steps",
            id: "next-steps",
            name: "md_next_steps",
            value: `# Next Steps

Congratulations! You have Loopar running. Here's what to explore next:

---

## Learn the Fundamentals

1. **[Concepts](/concepts)** — Understand Entities, Apps, Modules, and Builders
2. **[Learn](/learn)** — Step-by-step tutorials for building applications

---

## Build Your First App

1. Open \`http://dev.localhost/desk\`
2. Go to **App Manager** → **New**
3. Create your first Entity
4. Design its form by drag and drop
5. Open the auto-generated list — switch it to **Kanban** once you add a workflow

---

## Create Your First Tenant

1. Open **Tenant Manager** (or the TUI with \`bun run start\`)
2. Create a tenant and open it — its install wizard runs
3. Install your app on the tenant from its App Manager
4. When ready, assign a domain and deploy to production

---

## Explore the Desk

The logo opens every app, and the sidebar lists the modules of the active one; each app can open on its own [dashboard](/dashboards). Press **Ctrl/⌘ + K** anywhere to jump to any list, form, page or record.

| Section | Purpose |
|---------|--------|
| **App Manager** | Create, install and update applications |
| **Entity** | Define data models and views |
| **Page Builder** | Build public web pages |
| **Dashboard** | Build app homes and dashboards by drag and drop |
| **Tenant Manager** | Create and manage tenants |
| **System Settings / Company** | System configuration and organization identity |

---

## Join the Community

- ⭐ Star us on [GitHub](https://github.com/alphabitech/loopar-framework)
- 🐛 Report issues or request features
- 🤝 Contribute to the project

---

> **Tip:** The best way to learn Loopar is by building. Start with a simple app in the dev site, then create a tenant and deploy it. The visual environment makes it easy to experiment!`,
          },
          imageProps: {},
          style: {},
        },
      ],
      imageProps: {},
      style: {},
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Getting Started: Install Loopar | Loopar Docs\",\"description\":\"Install Loopar with one command, run the install wizard, learn the single-core architecture, the CLI and tenants, and deploy to production.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

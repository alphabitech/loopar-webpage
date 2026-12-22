// The entity's definition, written by the Loopar designer.
export default defineEntity({
  __document_status__: "Active",
  name: "Loopar Deployment",
  module: "loopar-webpage",
  doc_structure: [
    {
      element: MENU_CONTENT,
      data: { key: "menu_content_deployment", id: "menu_content_deployment", name: "menu_content_deployment" },
      elements: [
        {
          node: "deploy_overview",
          element: MARKDOWN,
          data: {
            label: "Overview",
            key: "deploy_overview",
            id: "deploy_overview",
            name: "deploy_overview",
            value: `# Deployment

Loopar is multi-tenant from the ground up, and it runs as **a single process — the core**. The same layout serves a laptop and a production server: one core, many tenants, and the core's own **edge** in front.

![Loopar single-core multi-tenant architecture](/assets/public/home-multitenant.svg)

| Piece | What it does |
|-------|--------------|
| **Core** (\`loopar-core\`) | One Bun process. Resolves every request to its tenant by host name |
| **Tenants** | \`sites/<name>/\` — own database, config, users, domain. Turned on or off inside the core |
| **dev site** | The default tenant, where you build apps and manage the others |
| **Supervisor** | Loopar's own process manager (state in \`.loopar/\`): keeps the core alive, restarts it without downtime, brings it back after a reboot |
| **Edge** | The core's front door: every tenant domain on :80/:443, automatic Let's Encrypt certificates for public domains |

Bun is the only thing to install: no Node.js, PM2, Caddy or nginx.

> **Key concept:** development or production is a **global** mode of the core (\`config/core.json\` → \`nodeEnv\`). Every tenant runs in the same mode.
`,
          },
        },
        {
          node: "deploy_core",
          element: MARKDOWN,
          data: {
            label: "Core & Mode",
            key: "deploy_core",
            id: "deploy_core",
            name: "deploy_core",
            value: `## The Core and Its Mode

Server-wide settings live in \`config/core.json\` — nothing per tenant:

\`\`\`json
{
  "port": 3000,
  "nodeEnv": "production",
  "host": "127.0.0.1",
  "edge": { "email": "you@example.com" },
  "redis": { "host": null, "port": 6379 }
}
\`\`\`

| Key | Meaning |
|-----|---------|
| \`port\` | The core's own port — the CLI, the TUI and the supervisor reach it there; the public ports are the edge's |
| \`nodeEnv\` | \`development\` (Vite middleware, HMR) or \`production\` (prebuilt bundle) |
| \`host\` | Bind address of the core port (loopback by default) |
| \`edge\` | The edge: \`enabled\`, \`https\`, \`email\`, \`staging\`, ports… — see [Domains & HTTPS](#deploy_caddy) |
| \`redis\` | Optional shared cache |
| \`debug\` | Force the Debugger on (\`true\`) or off; by default it follows the mode |

Every getter falls back to an environment variable and then a default, so a missing \`core.json\` never breaks boot.

### Switching the mode

| From | How |
|------|-----|
| Terminal | \`bun run prod\` (needs a build) · \`m\` in the TUI |
| Desk | **Tenant Manager** → **Core: Dev / Prod** |

The core restarts to apply the change.
`,
          },
        },
        {
          node: "deploy_tm",
          element: MARKDOWN,
          data: {
            label: "Tenant Manager",
            key: "deploy_tm",
            id: "deploy_tm",
            name: "deploy_tm",
            value: `## Tenant Manager

Manage tenants from the **Tenant Manager** in the Desk of your dev site, or from the terminal with the **TUI** (\`bun run start\`).

### Creating a Tenant

| Field | Required | Example |
|-------|----------|--------|
| **Name** | ✅ | \`client-abc\` → \`sites/client-abc/\` |
| **Domain** | ❌ | \`client-abc.localhost\` or \`client.com\` |
| **Websites** | ❌ | One per line: \`shop.client.com = shop\` (domain = app) |

Save, then **Open** it: the tenant's install wizard asks for the database, organization and Administrator. There is no port to pick — each tenant is also reachable at \`<name>.localhost\` on the core's port.

### Actions

| Action | Description |
|--------|-------------|
| **Open** | The tenant's Desk, or its install link while it isn't installed |
| **Start / Stop** | Turn the tenant on or off. Off tenants serve a suspended page; data is kept |
| **Restart** | Re-initialize the tenant (configuration and apps) |
| **Reset** | Drop its database and return to the install wizard |
| **Destroy** | Remove the tenant: database and \`sites/<name>/\`; the edge stops serving its domain (asks for its name) |
| **Build / Deploy** | Full rebuild, or promote \`build/staging\` to a live release |
| **Core: Dev / Prod** | Switch the core's global mode |

You can't stop the tenant you are working in — use another tenant's Desk or the TUI.

### From the terminal

\`\`\`bash
bun run tenant list
bun run tenant on client-abc
bun run tenant off client-abc
\`\`\`
`,
          },
        },
        {
          node: "deploy_caddy",
          element: MARKDOWN,
          data: {
            label: "Domains & HTTPS",
            key: "deploy_caddy",
            id: "deploy_caddy",
            name: "deploy_caddy",
            value: `## Domains & HTTPS

The core serves its domains itself. Its **edge** listens on :80 and :443 and hands every request — of every tenant and website domain — to the same handler, which picks the tenant by host:

\`\`\`
client.localhost ─┐
demo.localhost   ─┼──► Loopar core — edge :80 / :443 ──► Host → tenant
client.com       ─┘    (automatic certificates)
\`\`\`

### Development domains (\`.localhost\`)

\`<tenant>.localhost\` works without DNS — browsers resolve \`.localhost\` to \`127.0.0.1\`. In development the edge serves them on :80 (no port in the URL), over plain http; the core's own port (\`<tenant>.localhost:3000\`) works too.

### Production domains

Point the domain's DNS to the server, set it as the tenant's **Domain** (or as one of its **Websites**) and save. Within a minute the edge:

1. checks the domain reaches this server (so a wrong DNS doesn't spend Let's Encrypt attempts),
2. completes Let's Encrypt's \`http-01\` challenge on :80,
3. serves the certificate on :443 and redirects http → https.

Certificates renew 30 days before they expire. Each domain succeeds or fails on its own; a certificate is only replaced by a newer valid one, and a failed attempt retries with growing pauses (5 min, 10, 20… up to 12 h).

\`\`\`bash
bun run certs                                   # every public domain: days left, last error
bun run certs email you@example.com             # contact for Let's Encrypt's notices
bun run certs email you@example.com --staging   # Let's Encrypt's test CA while you try things
bun run certs renew client.com                  # renew on the next pass (≤ 1 minute)
\`\`\`

Certificates and the ACME account live in \`certs/\` at the project root (private keys — keep it out of git and back it up with the server).

### The machine

Before each start or restart of the core, Loopar prepares the server:

- **Linux:** lets Bun bind ports below 1024 without root (\`setcap cap_net_bind_service\`, granted again after a Bun upgrade).
- Stops a **Caddy** left from an older setup, which would hold :80/:443.

Root steps go through \`sudo -n\`; when sudo asks for a password, the exact command is printed in the logs instead. Nothing is ever run with a password prompt waiting.

### Settings

| \`config/core.json\` → \`edge\` | Default | |
|-----|---------|---|
| \`enabled\` | \`true\` | \`false\`: tenants on the core port only (a second install on the machine, or another proxy in front) |
| \`https\` | on in production | Certificates and :443 |
| \`email\` | — | Let's Encrypt contact |
| \`staging\` | \`false\` | Let's Encrypt's staging CA |
| \`httpPort\` / \`httpsPort\` | \`80\` / \`443\` | |
| \`redirectHttp\` | \`true\` | http → https where there is a certificate |
| \`renewBeforeDays\` | \`30\` | |
| \`preflight\` | \`true\` | Check the domain reaches this server before asking the CA |

### Behind Cloudflare

With the proxy on (orange cloud), use SSL mode **Full (strict)** — the edge has a valid certificate — and turn off **Always Use HTTPS** for the domain: Let's Encrypt validates over plain http on :80. During a restart there is no gap: the new core takes over before the old one stops.
`,
          },
        },
        {
          node: "deploy_pm2",
          element: MARKDOWN,
          data: {
            label: "Processes",
            key: "deploy_pm2",
            id: "deploy_pm2",
            name: "deploy_pm2",
            value: `## Processes

Loopar's own **supervisor** keeps the core alive — one per project, state under \`.loopar/\` (socket, pid, logs), so two projects on a machine never mix. Drive it through the CLI:

\`\`\`bash
bun run serve               # boot the core headless, in the configured mode
bun run restart             # restart the core
bun run stop                # stop the core
bun run logs                # tail every process (bun run logs loopar-core for one)
bun run supervisor install  # systemd / launchd keep it running: after a reboot, or if it dies (run once)
bun run kill                # stop everything, supervisor included
\`\`\`

| Process | When |
|---------|------|
| \`loopar-core\` | Always — serves every tenant (and the edge on :80/:443) |
| \`build-watch\` | Only while \`bun run watch\` keeps \`build/staging\` fresh |

**Restarts without downtime.** In production on Linux, \`bun run restart\` (and every deploy) starts the new core beside the old one — both share the ports — and the old one stops once the new one is ready and has drained its requests. Elsewhere a restart is a brief stop and start.

The core runs a single instance on purpose: scheduled jobs, naming-series counters and realtime live in that process. Scale up the machine, not the instance count.
`,
          },
        },
        {
          node: "deploy_build",
          element: MARKDOWN,
          data: {
            label: "Builds & Releases",
            key: "deploy_build",
            id: "deploy_build",
            name: "deploy_build",
            value: `## Builds & Releases

In production the core serves a prebuilt bundle from \`dist\`, a symlink to the current release.

\`\`\`
dist -> build/releases/<tag>   # what the server serves
build/
  releases/<tag>/              # versioned, immutable releases
  staging/                     # output of bun run watch, source for fast deploys
\`\`\`

| Command | What it does |
|---------|--------------|
| \`bun run build\` | Full build: new release → client + server bundles (compressed) → atomic activation |
| \`bun run watch\` | Background builder (\`build-watch\`): incremental rebuilds into \`build/staging/\` |
| \`bun run activate\` | Snapshot \`build/staging/\` into a new release and activate it (fast deploy) |

Activation swaps the symlink atomically and reloads the core — the previous release keeps serving until the new one is ready. Old releases are pruned automatically.

**Rollback:**

\`\`\`bash
ln -sfn build/releases/<previous-tag> dist && bun run restart
\`\`\`

| Variable | Default | Description |
|----------|---------|-------------|
| \`BUILD_COMPRESS\` | \`brotli\` | \`brotli\` · \`gzip\` · \`both\` · \`none\` |
| \`BUILD_BROTLI_QUALITY\` | \`9\` | 0–11 |
| \`BUILD_GZIP_LEVEL\` | \`6\` | 1–9 |

In development none of this is needed: client code is served by Vite with HMR.
`,
          },
        },
        {
          node: "deploy_prod",
          element: MARKDOWN,
          data: {
            label: "Going Live",
            key: "deploy_prod",
            id: "deploy_prod",
            name: "deploy_prod",
            value: `## Going Live

### 1. DNS

Point each public domain (an \`A\` record) to the server's IP.

### 2. Install and start

With the user that will run Loopar (never root):

\`\`\`bash
curl -fsSL https://bun.sh/install | bash
git clone https://github.com/alphabitech/loopar-framework.git loopar
cd loopar
bun install
bun run certs email you@example.com   # contact for Let's Encrypt
bun run build
bun run prod          # production mode + boot (the edge takes :80/:443)
bun run supervisor install   # once: systemd keeps it running (reboots, crashes)
\`\`\`

### 3. Create the tenant

From the TUI (\`bun run start\`, \`n\`) or the Tenant Manager. Set its **Domain** and save — the edge requests its certificate.

### 4. Run the install wizard

Open the **install link** the TUI prints for the tenant (\`o\`). Installs through a public IP or domain need that link — it carries a one-time token, so nobody else can claim the fresh site. The token stops working after the install.

### 5. Verify

\`\`\`bash
bun run logs loopar-core          # the core is up
bun run certs                     # every domain has a certificate
curl -I https://client.com        # the site answers over HTTPS
\`\`\`

### 6. Back it up

Enable scheduled backups and a remote destination in **Backup Settings** — see [Backups](/backups).

### Updating later

\`\`\`bash
git pull
bun run deps          # only when dependencies changed
bun run build
bun run restart       # the new core takes over before the old one drains
\`\`\`

Then update the apps from each tenant's **App Manager** — schema changes apply per tenant, and a safety backup is taken before an app is updated.
`,
          },
        },
        {
          node: "deploy_db",
          element: MARKDOWN,
          data: {
            label: "Databases",
            key: "deploy_db",
            id: "deploy_db",
            name: "deploy_db",
            value: `## Databases

Each tenant has a **completely separate database**; tenants can even use different engines.

| Tenant | Database | Use Case |
|--------|----------|----------|
| dev | SQLite | Quick development |
| client-a | MySQL | Production |
| client-b | PostgreSQL | Production, advanced features |

The install wizard asks for the **server connection** only and creates the database itself (its name is derived from the organization). The result is written to \`sites/<tenant>/config/db.config.json\`:

\`\`\`json
{
  "dialect": "mysql",
  "connection": {
    "host": "localhost",
    "port": "3306",
    "user": "loopar",
    "password": "secure_password"
  },
  "database": "db_a1b2c3d4e5f6a7b8"
}
\`\`\`

PostgreSQL uses the same shape with \`"dialect": "postgres"\` (port 5432). Without a \`db.config.json\` the tenant runs on zero-config **SQLite** in \`sites/<tenant>/database/\`.

The database user needs permission to create databases (or create one beforehand and grant it all privileges):

\`\`\`sql
CREATE USER 'loopar'@'localhost' IDENTIFIED BY 'secure_password';
GRANT ALL PRIVILEGES ON *.* TO 'loopar'@'localhost';
FLUSH PRIVILEGES;
\`\`\`

### Isolation guarantees

- ✅ Tenants cannot read each other's data
- ✅ Credentials and secrets are per tenant
- ✅ Schema migrations run per tenant
- ✅ Backup and restore per tenant
`,
          },
        },
        {
          node: "deploy_apps",
          element: MARKDOWN,
          data: {
            label: "Apps per Tenant",
            key: "deploy_apps",
            id: "deploy_apps",
            name: "deploy_apps",
            value: `## Apps per Tenant

Apps live once in \`/apps\` and are **installed per tenant** from each tenant's **App Manager**.

| Aspect | Behavior |
|--------|----------|
| **Code** | Shared (from \`/apps\`) — one deploy updates it for everyone |
| **Schema & data** | Per tenant — applied when the tenant installs or updates the app |
| **Config** | Independent per tenant |
| **Users** | Separate per tenant |

When an app's files are newer than what a tenant has installed, the Debugger's Status panel reports a pending update for that tenant.

### Rules the installer enforces

- A safety backup of the tenant is taken before an app is installed or updated.
- An app can't take over records that belong to another installed app — except the core framework (\`loopar\`), which always installs over conflicts so nothing can block a framework update.
- Entity renames recorded in an app (\`renames.json\`) are replayed on every tenant when it updates.

### Common patterns

\`\`\`
SaaS:    CRM app ──► company-a · company-b · company-c (one tenant each)
Agency:  client-a: Shop + Blog · client-b: CRM + Dashboards
Sites:   one tenant serving several websites (see Website)
\`\`\`
`,
          },
        },
        {
          node: "deploy_server",
          element: MARKDOWN,
          data: {
            label: "Server",
            key: "deploy_server",
            id: "deploy_server",
            name: "deploy_server",
            value: `## Server Requirements

| Resource | Minimum | Recommended |
|----------|---------|-------------|
| **CPU** | 1 core | 2+ cores |
| **RAM** | 1 GB | 2+ GB |
| **Storage** | 10 GB SSD | 20+ GB SSD (uploads and backups grow) |
| **Bun** | 1.4+ | Latest release (\`bun upgrade\`) |
| **OS** | Ubuntu 22.04+ | Ubuntu 24.04 |

All tenants share the core process, so adding a tenant adds memory for its data and caches, not a whole new process. Size the machine for the busiest tenants and the build (Vite needs more memory while \`bun run build\` runs).

## Firewall

\`\`\`bash
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP (certificates + redirect)
sudo ufw allow 443/tcp   # HTTPS
sudo ufw enable
\`\`\`

Keep the core's port (3000 by default) closed to the outside: public traffic goes through the edge on :80/:443.

## The dev site

The dev site can manage every tenant (Tenant Manager, builds, core mode). Protect it accordingly: a strong Administrator password with two-factor authentication, and ideally no public domain — reach it through localhost, an SSH tunnel or a VPN. Website domains never expose a Desk (they answer 404 on \`/desk\`).
`,
          },
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Deployment & Production | Loopar Docs\",\"description\":\"Run Loopar in production: the single Bun core, its supervisor, tenant manager, domains with built-in automatic HTTPS, atomic releases and databases.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

// The entity's definition, written by the Loopar designer.
export default defineEntity({
  name: "Loopar Dashboards",
  module: "loopar-webpage",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "loopar_dashboards_menu_content",
      element: MENU_CONTENT,
      data: {
        key: "loopar_dashboards_menu_content",
        id: "loopar_dashboards_menu_content",
        name: "loopar_dashboards_menu_content",
      },
      elements: [
        {
          node: "dashboards-overview",
          element: MARKDOWN,
          data: {
            label: "Overview",
            key: "dashboards-overview",
            id: "dashboards-overview",
            name: "dashboards-overview",
            value: `# Dashboards

A dashboard is a Desk page designed by drag and drop: figures, recent records, shortcuts and charts, laid out with the same designer as the rest of Loopar. There are two places to create one, and both look and work the same:

| | **Dashboard** | **Dashboard Builder** |
|---|---|---|
| For | The people who use the system | The developer of an app |
| Stored as | A record of this site | Files of the app (\`modules/<module>/dashboards/<name>/\`) |
| Reaches | This site only | Every site that installs the app |
| In production | Can be created and edited | Read-only (source lock) |
| Can be the app's home | No | Yes |

Everything on them is filtered by the viewer's permissions: a card over an entity the user can't list disappears, and figures only count what the user may see (an \`own\` scope narrows them to the user's records). The same dashboard shows each person what they are allowed to see.
`,
          },
        },
        {
          node: "dashboards-create",
          element: MARKDOWN,
          data: {
            label: "Create One",
            key: "dashboards-create",
            id: "dashboards-create",
            name: "dashboards-create",
            value: `## Creating a Dashboard

Open a module and choose **New Dashboard**: it starts in that module.

| Field | Description |
|-------|-------------|
| **Name** | Its title |
| **Module** | The module whose page lists it, under *Dashboards* |
| **Description** | Shown on its card |
| **Show in sidebar** | Also list it in the app's sidebar |

Then drag elements into the **Dashboard Designer** and click one to set its properties. Opening the dashboard shows it; **Edit** goes back to the designer.

Creating, editing and opening these dashboards are permissions of the **Dashboard** entity: grant \`create\` / \`update\` to whoever builds them and \`view\` to whoever reads them. They belong to the site, so they never travel in an app's installer.

### Dashboards of an app

In development, **Actions → New App Dashboard** on the module page (or **Dashboard Builder → New**) creates one that ships with the app:

| Field | Description |
|-------|-------------|
| **Name** / **Module** | The module decides the app it belongs to |
| **Icon** | Its icon |
| **App home** | The app opens on it (one home per app) |

A dashboard with only content — text, tabs, images — and no dashboard element is listed under *Pages and reports*.
`,
          },
        },
        {
          node: "dashboards-elements",
          element: MARKDOWN,
          data: {
            label: "Elements",
            key: "dashboards-elements",
            id: "dashboards-elements",
            name: "dashboards-elements",
            value: `## Dashboard Elements

Besides the usual layout, content and media elements, the palette starts with the **dashboard** ones:

| Element | Shows | Properties |
|---------|-------|------------|
| \`shortcut\` | A big link to an entity, page or URL, optionally with a live counter | \`target\`, \`action\` (list / create / view), \`url\`, \`icon\`, \`description\`, \`featured\`, \`show_count\` |
| \`number_card\` | One figure of an entity | \`entity\`, \`aggregate\` (count / sum / avg / min / max), \`field\`, \`filter\`, \`format\` (number / currency), \`prefix\`, \`suffix\`, \`icon\`, \`description\`, \`url\` |
| \`quick_list\` | The latest records of an entity | \`entity\`, \`fields\`, \`limit\`, \`view_all_label\`, \`empty_message\` |
| \`chart\` | A Dashboard Chart | \`chart\`, \`chart_type\` (bar / line / area / donut — empty uses the chart's own), \`height\`, \`format\`, \`description\` |
| \`module_cards\` | A card per module of the app the user can reach | \`app\` |
| \`app_links\` | Every module of an app, with its documents | \`app\`, \`limit\` |
| \`recent_documents\` | The records the viewer worked on last | |
| \`activity_feed\` | What the rest of the team changed lately | |
| \`desk_greeting\`, \`setup_checklist\`, \`system_stats\` | Greeting, pending setup and system figures (the Desk home) | |

While designing, figures and charts show sample data. A card without an entity shows "—" until you choose one.

### Filters

A **filter** is a JSON object of \`field: value\` equalities. Two tokens are available:

\`\`\`json
{ "status": "Open", "assigned_to": "@me", "due_date": "@today" }
\`\`\`

\`@me\` is the current user, \`@today\` today's date. Unknown fields are ignored.

A typical app home: a row of \`shortcut\`s to the daily screens, a row of \`number_card\`s (open orders, today's sales), a \`quick_list\` of the latest records and a \`chart\` of the month.

### Dashboard Charts

A **Dashboard Chart** is a reusable query over an entity, placed on any dashboard with the \`chart\` element:

| Field | Description |
|-------|-------------|
| **App** | The app whose installer ships it. Empty: it belongs to this site only |
| **Entity** | The entity to read |
| **Chart type** | Bar, line, area or donut |
| **Value** | Count, sum or average (of **Value field**) |
| **Group by** | *Over time* (by a date field, per day / week / month / year, over the last 7 / 30 / 90 / 365 days or all time) or *By field* (the top N values of a field) |
| **Field** | The date field or the grouping field |
| **Filter** | JSON equalities, as above |
`,
          },
        },
        {
          node: "dashboards-navigation",
          element: MARKDOWN,
          data: {
            label: "Navigation",
            key: "dashboards-navigation",
            id: "dashboards-navigation",
            name: "dashboards-navigation",
            value: `## Finding Your Way

### Two menus: apps and this app

The Desk top bar holds the two ways to move around, and each one does a single thing on every screen size:

| Control | What it opens | Shortcut |
|---------|---------------|----------|
| **Logo** (Start) | Every app — big icons in a fixed order — plus your **Pinned** pages and **Recent** pages and records, and a search box. Each app's ⋯ menu creates its records or pins its home | **Ctrl + J** (**⌘ + J**) |
| **App chip** (the active app's icon and name, next to the logo) | The active app's modules. On wide screens it expands or collapses the sidebar; on phones and tablets, where there is no sidebar, it opens the modules as a panel below the top bar | **Ctrl + B** (**⌘ + B**) |

The chip never navigates, so clicking it can't take you out of the app: to switch apps you go through the logo. The app's home is the first entry of its modules (**Home**).

Below the modules, the sidebar and the panel list the **Recent** records you opened in that app (per browser).

### Where you are

From **1024 px** up, the breadcrumbs (module › entity) follow the app chip in the top bar. Below that width — the same point where the sidebar gives way to the panel — they move to a small label over the page title, and the page's actions share the title's row.

### Command palette

Press **Ctrl + K** (**⌘ + K** on macOS) anywhere in the Desk to jump to:

- an entity's **list** or a **new** record form
- settings (single entities), pages, modules, app homes and dashboards
- a **record**, by typing part of its name or title
- **Find "…" in a list** — opens the list already filtered

Recent destinations are remembered on your browser.

### Shareable lists

A list's filters, search and page live in its URL — \`/desk/Customer/list?status=Active&page=2\` — so you can bookmark it, reload it or send it to a colleague and they see the same list.
`,
          },
        },
      ],
    },
  ],
  seo: "{\"title\":\"Dashboards | Loopar Docs\",\"description\":\"Build dashboards by dragging number cards, lists, shortcuts and charts: ship them with an app or create them in the Desk, always filtered by permissions.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

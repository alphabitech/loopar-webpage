// The entity's definition, written by the Loopar designer.
export default defineEntity({
  name: "Loopar Concepts",
  module: "loopar-web",
  enable_history: 0,
  enable_comments: 0,
  share_accept: "",
  doc_structure: [
    {
      node: "concepts_menu_content",
      element: MENU_CONTENT,
      data: {},
      elements: [
        {
          node: "md_overview",
          element: MARKDOWN,
          data: {
            label: "Overview",
            id: "overview",
            value: `# Concepts Overview

Loopar is a **meta-framework** — a framework that can build itself. At its core lies a powerful concept: **Entity**, the master builder that creates other builders.



---

## The Philosophy

Traditional frameworks require you to write code for every model, view, and controller. Loopar inverts this: you **define** what you want, and the framework **generates** everything else.

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                    THE LOOPAR WAY                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   Traditional:  Code → Application                          │
│                                                             │
│   Loopar:       Definition → Code → Application             │
│                      ↑                                      │
│                 (drag & drop)                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
\`\`\`

---

## Core Concepts


| Concept       | Description                                                       |
| ------------- | ----------------------------------------------------------------- |
| **Entity**    | The master builder — defines data models and generates everything |
| **Builder**   | Specialized entity types (Page, View, Form, Controller)           |
| **App**       | A self-contained application package                              |
| **Module**    | Groups related entities within an app                             |
| **Document**  | A data-centric entity (stored in database)                        |
| **Page**      | A presentation-centric entity (web pages)                         |
| **Component** | UI elements used in drag-and-drop design                          |


---

## The Auto-Recursive Magic

What makes Loopar unique is that **Entity is built using Entity**. The system bootstraps itself:

1. Entity defines the structure of all models
2. Entity creates Builders (specialized entity types)
3. Builders create specific model types (Pages, Forms, Views)
4. You use Builders to create your application

This means you can extend Loopar using Loopar itself.

`,
          },
        },
        {
          node: "md_entity",
          element: MARKDOWN,
          data: {
            label: "Entity",
            id: "entity",
            value: `# Entity

**Entity** is the foundational concept in Loopar. It's the master builder that defines data models and automatically generates all the code needed to work with them.

***

## What Entity Creates

When you define an Entity, Loopar automatically generates:

| Generated          | Description                                                                                   |
| ------------------ | --------------------------------------------------------------------------------------------- |
| **Definition**     | \`<entity>.def.ts\` — the entity as code: its metadata and its elements                         |
| **Database Table** | With proper schema, kept in sync with the definition on every tenant                          |
| **Model Class**    | \`BaseDocument\` subclass, typed from the definition, with hooks & validations                  |
| **Controller**     | \`BaseController\` subclass dispatching the actions                                             |
| **HTTP Actions**   | list, view, create, update, delete... under \`/api\` and \`/desk\`                                |
| **Form & List**    | React form with every field rendered, list and grid views with search, filters and pagination |

***

## Entity Structure

An entity lives inside a module. The designer writes the definition and the first version of the model and controller; you only add the client view when the form needs custom logic:

\`\`\`
/modules/[module]/entities/[entity-name]/
├── entity-name.def.ts         # Definition — elements & metadata (written by the designer)
├── entity-name.ts             # Model — server-side business logic
├── entity-name-controller.ts  # Controller — HTTP actions (not for child entities)
├── entity-name.api.ts         # Optional — functions other apps call (loopar.api)
└── client/                    # Optional — React views
    ├── entity-name-form.tsx
    ├── entity-name-list.tsx
    └── entity-name-view.tsx
\`\`\`

All the code is TypeScript and Bun runs it directly — nothing is compiled.

### The Definition (\`.def.ts\`)

The entity's **only source**: there is no JSON and no copy that rules over it. You normally never write it by hand — the visual designer writes it every time you save the entity. It is pure data and imports nothing: \`defineEntity\` and the element constants (\`INPUT\`, \`SELECT\`, \`ROW\`…) are globals.

\`\`\`ts
// customer.def.ts — written by the Loopar designer
export default defineEntity({
  name: "Customer",
  module: "crm",
  is_single: 0,
  naming_series: "CUS-.####",
  doc_structure: [
    {
      node: "c_name",
      element: INPUT,
      data: { name: "customer_name", label: "Name", required: 1, in_list_view: 1 },
    },
    {
      node: "c_email",
      element: INPUT,
      data: { name: "email", label: "Email", format: "email", unique: 1 },
    },
    {
      node: "c_status",
      element: SELECT,
      data: { name: "status", label: "Status", options: "Lead\\nActive\\nInactive" },
    },
    {
      node: "c_credit",
      element: INPUT,
      data: { name: "credit_limit", label: "Credit Limit", format: "currency" },
    },
    { node: "c_vip", element: SWITCH, data: { name: "vip", label: "VIP" } },
  ],
});
\`\`\`

Every **form element** (\`input\`, \`select\`, \`connection\`, \`switch\`, \`date\`, \`textarea\`, \`form_table\`...) becomes a database column; **layout and design elements** (\`row\`, \`col\`, \`panel\`, \`heading\`, ...) only shape the UI. An \`input\`'s \`format\` (\`email\`, \`int\`, \`decimal\`, \`currency\`, \`percent\`…) sets its column, its validation and how it prints.

Loopar reads the file at runtime and re-reads it when it changes. In development, each tenant applies a changed definition (table, entity record, refs) the first time it uses the entity — editing the file by hand is safe. In production (source lock on) the change reaches a tenant when the app is installed or updated.

### The Model (\`.ts\`)

Server-side business logic and lifecycle hooks. Its first lines are the same in every model — the designer writes them: they give the class the entity's **fields, typed from the definition**, and register it under the entity's name.

\`\`\`ts
import { BaseDocument, loopar } from "loopar";
import type definition from "./customer.def.ts";

export default interface Customer extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], Customer> {} }

export default class Customer extends BaseDocument {
  async beforeSave() {
    if (this.__IS_NEW__) {
      this.status = this.status || "Lead";   // "Lead" | "Active" | "Inactive"
    }
  }

  async afterSave() {
    if (this.__IS_NEW__) await this.sendWelcomeEmail();
  }

  async validate() {
    await super.validate();   // keep the element-driven validation (email format, required, unique…)
    if (Number(this.credit_limit) < 0) loopar.throw("Credit limit cannot be negative");
  }

  async sendWelcomeEmail() { /* ... */ }
}
\`\`\`

Because of that registration, \`await loopar.getDocument("Customer", "CUS-0001")\` returns a \`Customer\`, with its fields and methods typed. Field validation (an email, an integer, a currency) belongs to the element formats, not to the model: write a rule in \`validate()\` only when it is specific to the entity.

A property that is not a field is declared in the class with \`declare\` (\`declare __ACTOR__?: string;\`), never as a plain class field — a plain field would reset what the base constructor set.

### The Controller (\`-controller.ts\`)

HTTP actions. Only methods named \`action*\` (or \`publicAction*\`, without login) are reachable by URL:

\`\`\`ts
import { BaseController, loopar } from "loopar";

export default class CustomerController extends BaseController {
  // GET/POST /api/Customer/stats
  async actionStats() {
    return { total: await loopar.db.count("Customer", {}) };
  }
}
\`\`\`

Child entities (rows of a \`form_table\`) have no controller: they are only reached through their parent.

### The API File (\`.api.ts\`, optional)

What the entity offers **to other apps**: plain exported functions that work without a record. Another app reaches them by entity name, without knowing which app or module holds it:

\`\`\`ts
// customer.api.ts
export async function createCustomer(data) { /* ... */ }

// in any other app
const { createCustomer } = await loopar.api("Customer");
\`\`\`

Only entities of apps installed in the workspace answer. A record's own behaviour stays on its model (\`getDocument()\`).

### The Client Views (\`client/*.tsx\`, optional)

A React function that customizes the view. Without it the entry renders its default layout. Given the definition, field names and values are type-checked:

\`\`\`tsx
import { useForm, useFormEvents, FormLayout } from "@loopar/form";
import { useFieldEvent } from "@loopar/document";
import { loopar } from "loopar";
import type definition from "../customer.def.ts";

export default function CustomerForm() {
  const { getValue, setValue } = useForm<typeof definition>();

  useFieldEvent<typeof definition>("vip", "change", () => {
    if (getValue("vip")) setValue("status", "Active");
  });
  useFormEvents({ afterSave: (r) => loopar.notify(\`Saved \${r.name}\`) });

  return <FormLayout />;
}
\`\`\`

***

## Entity Types

| Type         | \`is_single\` | Description                            |
| ------------ | ----------- | -------------------------------------- |
| **Document** | \`0\`         | Multiple records (customers, products) |
| **Single**   | \`1\`         | One record only (settings, config)     |

***

## Naming

By default a record's \`name\` is what the user types. Set **Naming series** on the entity (Model tab) to number new records automatically:

| Pattern             | Names                                              |
| ------------------- | -------------------------------------------------- |
| \`CLI-.####\`         | \`CLI-0001\`, \`CLI-0002\` …                           |
| \`INV-.YYYY.-.#####\` | \`INV-2026-00001\` — the counter restarts every year |

Parts are separated by dots: \`#…\` is the counter (its length is the zero padding, exactly one per pattern), \`YYYY\`, \`YY\`, \`MM\` and \`DD\` insert the date, anything else is literal text. Each distinct prefix keeps its own counter in the **Naming Series** entity, so date parts give periodic resets for free. A series added to an entity that already has records continues after the highest name in use. The number is taken only after validation passes, so a rejected save doesn't burn one.

***

## List Views

Every document entity gets a **List** and a **Grid** view (\`Default List View\` picks the one that opens). Entities with an active [workflow](/workflows) also get a **Kanban** board. List state — filters, search and page — lives in the URL (\`/desk/Customer/list?status=Open&page=2\`), so any list can be bookmarked or shared.

***

## Renaming an Entity

Entity names are unique per tenant and are the identity everywhere: folder, files, table and every stored reference. **Rename** (in the entity's form) moves all of them together — the folder and files, class names, references in every app's definitions, the table and every column that stores the entity name. The database part is recorded in \`apps/<app>/renames.json\` and replayed on every tenant when the app is updated. Names written in your own code (\`getDocument("Old")\`) are reported for you to review, never rewritten.

***

## Document vs Single

**Document** entities store multiple records:

* Customer, Product, Order, Invoice
* Have list views with pagination
* CRUD operations on individual records

**Single** entities store only one record:

* System Settings, Company Info, App Config
* No list view, direct access to the form
* Perfect for configuration data`,
          },
        },
        {
          node: "md_builders",
          element: MARKDOWN,
          data: {
            label: "Builders",
            id: "builders",
            value: `# Builders

**Builders** are specialized entities designed to create specific types of models. While Entity is the general-purpose builder, each Builder is optimized for a particular use case.

---

## Why Builders?

Entity is powerful but generic. Builders provide:

- **Focused metadata** — Only relevant fields for the model type
- **Optimized UI** — Tailored design experience
- **Specialized behavior** — Logic specific to the model type

---

## Builder Types

### Page Builder

Creates complete web pages: homepages, landing pages, blogs, documentation.

| Feature | Description |
|---------|-------------|
| **Purpose** | Design full web pages visually |
| **Output** | Standalone page with route |
| **Components** | Sections, rows, columns, text, images, etc. |
| **Use Cases** | Homepage, About, Contact, Blog posts |

\`\`\`
/modules/[module]/pages/homepage/
├── homepage.def.ts             # Page structure & components (written by the designer)
├── homepage.ts                 # Model (BaseDocument)
├── homepage-controller.ts      # Controller (PageController)
└── client/homepage-page.tsx    # Custom React view (optional)
\`\`\`

---

### View Builder

Creates data display components that connect to a model.

| Feature | Description |
|---------|-------------|
| **Purpose** | Visualize data from an entity |
| **Output** | Connected view component |
| **Components** | Tables, cards, charts, grids |
| **Use Cases** | Dashboards, reports, data displays |

Views connect to a source entity and render its data with custom layouts.

---

### Form Builder

Creates forms for data collection without requiring a full entity.

| Feature | Description |
|---------|-------------|
| **Purpose** | Collect and submit data |
| **Output** | Form that submits to a controller |
| **Components** | Inputs, selects, checkboxes, buttons |
| **Use Cases** | Login, registration, contact forms |

\`\`\`
/modules/[module]/forms/login-form/
├── login-form.def.ts               # Form fields & layout
├── login-form.ts                   # Model
├── login-form-controller.ts        # Submission handler (FormController)
└── client/login-form-form.tsx      # Custom React view (optional)
\`\`\`

---

### Controller Builder

Creates server-side controllers for custom actions without a model.

| Feature | Description |
|---------|-------------|
| **Purpose** | Handle specific backend actions |
| **Output** | API routes and actions |
| **Components** | N/A (server-side only) |
| **Use Cases** | Auth endpoints, webhooks, integrations |

\`\`\`ts
// controllers/login/login-controller.ts
import { BaseController } from "loopar";

export default class LoginController extends BaseController {
  async actionLogin() {
    const { email, password } = this.data;
    // Authentication logic
  }

  async actionLogout() {
    // Logout logic
  }
}
\`\`\`

---

### Dashboard Builder

The dashboards an app ships — its **home** in the Desk and any other — built by dragging shortcuts, number cards, quick lists, module cards and charts. People can also create their own from any module page, without touching the app. See [Dashboards](/dashboards).

### Print Format Builder

Printable layouts for an entity: letterhead, header, fields, child tables and page breaks. See [Printing & Signatures](/printing).

### Contact Form Builder

Public forms that store their submissions in an entity with real columns, protected by the anti-spam pipeline. See [Website](/website#website-forms).

---

## Choosing the Right Builder

| Need | Builder |
|------|--------|
| Database model with CRUD | **Entity** |
| Web page design | **Page Builder** |
| Display existing data | **View Builder** |
| Standalone form | **Form Builder** |
| Custom API endpoints | **Controller Builder** |
| App home / dashboard shipped with the app | **Dashboard Builder** |
| Printable document | **Print Format Builder** |
| Public form with its own table | **Contact Form Builder** |`,
          },
        },
        {
          node: "md_app",
          element: MARKDOWN,
          data: {
            label: "App",
            id: "app",
            value: `# App

**App** is Loopar's packaging system. An App is a self-contained application that bundles modules, entities, pages, and assets into an installable unit.

---

## What is an App?

Think of an App as an independent program within Loopar:

- Contains all its modules and entities
- Can be installed/uninstalled on any tenant
- Can be shared, distributed, or sold (via git)
- Has its own version and dependencies

---

## App Structure

\`\`\`
/apps/
└── my-crm/                          # App directory
    ├── installer.json               # App manifest: metadata + documents to install
    ├── installer.ts                 # Install/update logic (extends CoreInstaller)
    ├── migrations/                  # Optional — data migrations (NNNN-<slug>.ts)
    ├── jobs.ts                      # Optional — scheduled jobs
    ├── modules/                     # App modules
    │   ├── contacts/                # Module: Contacts
    │   │   └── entities/
    │   │       ├── customer/        # Entity: Customer
    │   │       │   ├── customer.def.ts
    │   │       │   ├── customer.ts
    │   │       │   ├── customer-controller.ts
    │   │       │   └── client/*.tsx
    │   │       └── lead/
    │   │           ├── lead.def.ts
    │   │           └── lead.ts
    │   └── sales/                   # Module: Sales
    │       ├── entities/...
    │       └── pages/...            # Page Builder pages
    ├── test/                        # The app's tests (they travel with it)
    └── public/                      # Static assets

Other files the framework looks for by convention, all optional: \`portal.ts\` ([Portal](/crm)), \`badges.ts\`, \`clear-data.ts\`, \`hr.ts\`… Every app under \`apps/\` (except \`loopar\`) is its own git repository.
\`\`\`

---

## App Manifest (installer.json)

Declares the app's identity and every document it installs. Documents are keyed \`"<Entity>:<name>"\`: an entity, page or builder points at its folder with \`__root__\` (its definition lives there); records are stored inline; \`__app__\` marks a document that belongs to another app:

\`\`\`json
{
  "App": { "name": "my-crm", "version": "1.0.0" },
  "documents": {
    "App:my-crm": {
      "name": "my-crm",
      "description": "Customer relationship management app",
      "version": "1.0.0",
      "requires": "erp",
      "has_website": 0
    },
    "Module:contacts": { "name": "contacts", "app_name": "my-crm", "icon": "Users", "in_sidebar": 1 },
    "Entity:Customer": { "__root__": "/apps/my-crm/modules/contacts/entities/customer" },
    "Entity:Module": { "__app__": "loopar" }
  }
}
\`\`\`

\`requires\` lists (comma-separated) the apps that must be installed before this one. The version bumps automatically when you save documents through the Desk. Definitions edited by hand need no bump in development — each tenant applies them the first time it uses the entity; bump the version when you ship, so production tenants pick the change up on **Update**.

### Install logic (\`installer.ts\`)

\`\`\`ts
import { CoreInstaller } from "loopar";

export default class Installer extends CoreInstaller {
  static roles = [/* extra roles and their grants — see Permissions */];

  async install(reinstall = false) {
    const result = await super.install(reinstall);
    // idempotent setup: default records, settings…
    return result;
  }
}
\`\`\`

### Data migrations

The tables follow the definitions by themselves. What a definition can't say — a renamed field whose values must move, data to reshape — goes in a migration, \`apps/<app>/migrations/NNNN-<slug>.ts\`:

\`\`\`ts
export const description = "Customer: phone → phone_number";
export async function up({ loopar, db, knex, migrate, log }) {
  await migrate.renameColumn("Customer", "phone", "phone_number");
}
\`\`\`

On an app update the migrations a tenant hasn't run yet run in order, after the tables are updated, each in its own transaction. A fresh install records them as applied without running them. There is no \`down\`: the way back is the snapshot taken before the update, and a shipped migration is never edited. The designer writes one by itself when you rename a field.

---

## Apps with a Website

Switch on **Has Website** in the App form to give the app a public site: the **Website** tab then holds its menu, header, footer and theme. One tenant can serve several apps' websites on different domains — see [Website](/website).

---

## App Lifecycle

\`\`\`
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    Create    │ →   │   Develop    │ →   │   Install    │
│   (in dev)   │     │  (add models)│     │ (on tenant)  │
└──────────────┘     └──────────────┘     └──────────────┘
                                                 ↓
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Publish    │ ←   │    Export    │ ←   │    Test      │
│    (git)     │     │   (package)  │     │  (staging)   │
└──────────────┘     └──────────────┘     └──────────────┘
\`\`\`

---

## App Manager

Open **App Manager** from the desk to:

| Action | Description |
|--------|-------------|
| **Create** | Start a new app |
| **Install** | Install app on current tenant |
| **Uninstall** | Remove app from tenant |
| **Update** | Update to newer version |
| **Import** | Install from a git repository |

---

## Default App Creation

When you create an App, Loopar automatically:

1. Creates the app directory structure
2. Generates a module with the same name
3. Sets up the installer manifest
4. Registers the app in the system

All entities you create are linked to the app through their module.`,
          },
        },
        {
          node: "md_module",
          element: MARKDOWN,
          data: {
            label: "Module",
            id: "module",
            value: `# Module

**Module** is Loopar's organizational unit. Modules group related entities within an app, providing logical separation and structure.

---

## What is a Module?

A Module is like a folder that contains related functionality:

- Groups entities by domain (sales, inventory, HR)
- Provides namespace isolation
- Enables selective installation
- Organizes the Desk sidebar

---

## Module Structure

\`\`\`
/apps/my-app/modules/
├── sales/                   # Sales module
│   ├── entities/
│   │   ├── customer/        # customer.def.ts, customer.ts, …
│   │   ├── quote/
│   │   └── invoice/
│   ├── pages/               # Page Builder pages
│   ├── forms/               # Form Builder forms
│   ├── dashboards/          # Dashboard Builder dashboards (app home…)
│   └── print-formats/       # Print formats
└── inventory/               # Inventory module
    └── entities/
        ├── product/
        ├── warehouse/
        └── stock-entry/
\`\`\`

---

## Module in the Desk

The logo in the top bar opens every app; the sidebar lists the modules of the active one, under its **Home** (a [dashboard](/dashboards) of the app, or its modules as cards when it has none).

A module opens as **one page** with everything the user can reach in it, as cards sorted by what they are for:

| Section | Holds |
|---------|-------|
| **Dashboards** | The app's own and the ones people created in the module |
| **Records** | Entities and contact forms, the most connected first |
| **Settings** | Single entities |
| **Pages and reports** | Pages, views, forms and reports |
| *Submodules* | One section per submodule |
| **Development** | Child tables, controllers, print formats… — folded, for the Administrator only, and hidden under the production lock |

There are no tabs or pages to move through, and the search box looks through all of it. A module that holds a single document opens it directly.

Modules you can't reach (no permission on any of their entities) are hidden.

---

## Creating a Module

1. Open **Module** → **New**
2. Fill in:
   - **Name**: module identifier (e.g. \`sales\`)
   - **App Name**: the app it belongs to
   - **Icon**: shown in the sidebar
   - **In Sidebar**: list it in the Desk sidebar
3. Save

---

## Module vs App

| Aspect | App | Module |
|--------|-----|--------|
| **Scope** | Complete application | Functional group |
| **Contains** | Modules, assets, config | Entities only |
| **Installable** | Yes | No (part of app) |
| **Example** | CRM App | Sales Module |`,
          },
        },
        {
          node: "md_fields",
          element: MARKDOWN,
          data: {
            label: "Fields & Components",
            id: "fields",
            value: `# Fields & Components

In Loopar, fields and UI components are the same thing: **elements**. Form elements store data; layout and design elements shape the page. The full catalogue, with every property, is on the [Components](/components) page.

---

## Form Elements (stored in the database)

Each form element has a default **format**; the format decides the column, the input, the validation and how the value prints.

| Element | Description | Default format → column |
|---------|-------------|-------------------------|
| \`input\` | One value; its \`format\` says which kind (below) | \`data\` → VARCHAR(255) |
| \`textarea\` | Multi-line text | \`longtext\` → LONGTEXT |
| \`date\` / \`date_time\` / \`time\` | Date, date and time, time | \`date\` / \`datetime\` / \`time\` |
| \`checkbox\` / \`switch\` | Yes/no | \`int\` (0/1) |
| \`select\` / \`radio_group\` | One of a fixed list of options (newline-separated) | \`text\` |
| \`connection\` | Reference to a record of another entity (\`options\` = entity name) | \`data\` |
| \`form_table\` | Child table (one-to-many) | — (child rows) |
| \`password\` | Hashed secret | \`text\` |
| \`markdown_input\` | Markdown editor | \`text\` |
| \`file_input\` / \`image_input\` | Uploads (managed by File Manager) | \`longtext\` (refs) |
| \`color_picker\` / \`icon_input\` | Color, Lucide icon | \`text\` |
| \`range\` / \`rating\` | Slider, stars | \`decimal\` / \`int\` |
| \`designer\` | Nested visual structure | \`longtext\` |
| \`metadata\` | JSON data | \`json\` |
| \`id\` | Auto-increment primary key | \`increments\` |

### Formats of an \`input\`

There is one \`input\` element; numbers, money and the like are formats of it, not elements of their own:

| \`format\` | Column | Checks |
|----------|--------|--------|
| \`data\` (default) | VARCHAR(255) | — |
| \`email\` / \`phone\` / \`url\` | VARCHAR | Email, phone, URL |
| \`text\` / \`mediumtext\` / \`longtext\` | TEXT | — |
| \`int\` / \`long_int\` | INTEGER / BIGINT | Whole number |
| \`float\` / \`double\` | FLOAT / DOUBLE | Number |
| \`decimal\` | DECIMAL(10,2) | Number (\`precision\`/\`scale\` configurable) |
| \`currency\` | DECIMAL(18,4) | Number, printed as money |
| \`percent\` | DECIMAL(7,4) | Number, printed as % |
| \`date\` / \`datetime\` / \`time\` | DATE / TIMESTAMP / TIME | Valid date/time |
| \`uuid\` | UUID / CHAR(36) | UUID |
| \`json\` / \`jsonb\` | JSON / JSONB | — |

Only \`format\` sets the column — there is no separate \`type\`. A new element is added when the **interface** changes; a new format when the **stored value** changes (\`registerColumnFormat(name, def)\`).

In TypeScript, a field's type follows the same rule: numeric formats read as \`number | string\` (a form sends strings), a \`checkbox\` as a flag, a \`select\` as the union of its options, a \`connection\` as a record name, a \`form_table\` as rows.

---

## Layout Elements

Structure the page (no database storage):

| Element | Description |
|---------|-------------|
| \`section\` | Full-width container |
| \`row\` / \`col\` | Columns in a grid (\`layout\`, responsive stacking) |
| \`div\` / \`grid\` | Generic container (any safe tag, flex/grid layout) / auto-fit grid |
| \`tabs\` / \`tab\` | Tabbed content |
| \`panel\` | Styled container with optional header |
| \`modal\` | A button that opens a dialog with the content inside |
| \`menu_content\` | Documentation-style page with a side menu |

---

## Design Elements

| Group | Elements |
|-------|----------|
| **Content** | \`heading\` (\`level\` h1–h6), \`paragraph\`, \`text_block\`, \`markdown\`, \`icon\`, \`link\`, \`button\`, \`list\`, \`separator\`, \`spacer\` |
| **Media** | \`image\`, \`gallery\`, \`carousel\`, \`video_embed\`, \`before_after\`, \`embed\`, \`map\` |
| **Components** | \`banner\`, \`feature_card\`, \`review\`, \`contact_form\`, \`particles\`, \`booking\`, \`accordion\` / \`accordion_item\`, \`steps\`, \`stats\`, \`pricing_plan\`, \`business_hours\`, \`contact_links\`, \`whatsapp_button\` |
| **Data** | \`collection\` / \`collection_view\`, \`entity\`, \`form\`, \`related_list\` |

Apps add their own elements (the control app's \`stripe_plans\`, for example). Two more groups are offered only by their own builders: **print** elements (Print Format Builder) and **dashboard** elements (dashboards). Page SEO is not an element: it is a section of the Page Builder.

---

## Element Properties

Common properties in an element's \`data\`:

| Property | Description |
|----------|-------------|
| \`name\` | Field identifier (snake_case) |
| \`label\` | Display label |
| \`format\` | Column, validation and print format (see above) |
| \`required\` | Must have a value (\`1\`) |
| \`unique\` | Must be unique in database (\`1\`) |
| \`default_value\` | Default value |
| \`hidden\` | Hide from UI (\`1\`) |
| \`in_list_view\` | Show as a column of the list (\`1\`) |
| \`write_policy\` | \`display_only\` shows it read-only; \`readonly\` / \`create_only\` / \`protected\` / \`system\` are enforced on the server |
| \`options\` | \`select\`: newline-separated values; \`connection\`: the entity name |
| \`description\` | Help text |
| \`class\` | Tailwind classes of the element |
| \`formula\` | Computed value, e.g. \`qty * rate\` or \`customer.email\` — see [Computed Fields](/computed-fields) |
| \`virtual\` | \`1\`: no column, computed every time the record is read |
| \`fetch_if_empty\` | \`1\`: the formula only fills the field while it is empty; the field stays editable |
`,
          },
        },
        {
          node: "md_lifecycle",
          element: MARKDOWN,
          data: {
            label: "Lifecycle Hooks",
            id: "lifecycle",
            value: `# Lifecycle Hooks

Loopar provides hooks at key points in a document's lifecycle. Use these to add custom business logic.

---

## Model Hooks

Defined in the entity's model file (\`invoice.ts\`). These are the hooks the document layer calls:

\`\`\`ts
import { BaseDocument, loopar } from "loopar";
import type definition from "./invoice.def.ts";

export default interface Invoice extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], Invoice> {} }

export default class Invoice extends BaseDocument {

  async onLoad() {
    // Runs after the document is loaded
  }

  async beforeSave() {
    // Before any save (insert or update)
    this.calculateTotals();

    if (this.__IS_NEW__) {
      // New record — set defaults
      this.status = this.status || "Draft";
    }
  }

  async validate() {
    // Runs during save (skipped with save({ validate: false }))
    await super.validate();   // keep the metadata-driven field validation

    if (Number(this.total) < 0) {
      loopar.throw("Total cannot be negative");
    }
  }

  async afterSave() {
    // After any save (insert or update)
    if (this.__IS_NEW__) {
      await this.notifyAccountant();
    }
  }

  async afterDelete() {
    // After deleting the record
    await this.reverseStockEntries();
  }
}
\`\`\`

---

## Hook Execution Order

### On Save (insert or update)

\`\`\`
1. formulas            — computed fields are filled
2. beforeSave()
3. formulas again      — whatever beforeSave changed is reflected
4. field write policy  — readonly / create_only… checked on the server
5. validate()          — unless save({ validate: false })
6. naming series       — the number is taken only now
7. ┌ one transaction ─────────────────────┐
   │ INSERT / UPDATE (version-checked)    │
   │ child table rows                     │
   └──────────────────────────────────────┘
8. file uploads
9. afterSave()
\`\`\`

Branch on \`this.__IS_NEW__\` inside \`beforeSave()\`/\`afterSave()\` to run insert-only or update-only logic.

An update only applies over the version of the record it was read from: if someone else saved it in between, the save is refused instead of silently overwriting their change. Code that knowingly writes over whatever is stored uses \`save({ overwrite: true })\`.

[Submittable](/submittable) entities add \`beforeSubmit\` / \`afterSubmit\` and \`beforeCancel\` / \`afterCancel\`.

### On Delete

\`\`\`
1. connected-documents guard  — blocks the delete if other records reference this one
2. → DATABASE DELETE →
3. afterDelete()
\`\`\`

---

## ORM-level Hooks (create/update/delete granularity)

For per-operation events — or to react to **another** entity's writes — subscribe with \`loopar.hook()\` from anywhere on the server:

\`\`\`ts
import { loopar } from "loopar";

loopar.hook("Invoice", "afterCreate", async (data) => {
  await notifyAccountant(data);
});

loopar.hook("Invoice", "beforeDelete", async (data) => {
  // runs before any Invoice row is deleted
});
\`\`\`

Valid events: \`beforeCreate\`, \`afterCreate\`, \`beforeUpdate\`, \`afterUpdate\`, \`beforeDelete\`, \`afterDelete\`, plus \`beforeSave\`/\`afterSave\` as create+update shorthand.

---

## Accessing Data in Hooks

\`\`\`ts
async beforeSave() {
  // Field values — typed from the definition
  const customerName = this.customer_name;

  // Current user
  this.approved_by = loopar.currentUser?.name;

  // Other documents — getDocument("Customer") returns the Customer model, typed
  const customer = await loopar.getDocument("Customer", this.customer);

  // Set field values
  this.total = this.calculateTotal();
}
\`\`\`

---

## Client-side Lifecycle (forms)

The browser has its own, smaller lifecycle around a form submission. Subscribe from a view with \`useFormEvents\` (\`@loopar/form\`):

\`\`\`
validate()      built-in field validation → \`validate\` listeners → dialog + field errors, stops
checkChanges()  unless notRequireChanges
beforeSend      (values, ctrl, { action })  return false → stops
beforeSave      same, only from save()
── request → server hooks above ──
success:  afterSend → afterSave
error:    sendError → saveError
\`\`\`

\`\`\`tsx
useFormEvents({
  validate:   ({ start, end }) => start > end && { field: "end", message: "End before start" },
  beforeSave: (values) => values.total > 0 || (loopar.notify("Empty order", "warning"), false),
  afterSave:  (r) => loopar.navigate(\`/desk/order/\${r.name}/update\`),
});
\`\`\`

Client hooks are for UX (early feedback, navigation); the server hooks remain the source of truth.`,
          },
        },
        {
          node: "md_client_server",
          element: MARKDOWN,
          data: {
            label: "Client vs Server",
            id: "client-server",
            value: `# Client vs Server

Loopar separates client-side and server-side code clearly. Understanding this separation is key to extending the framework.

---

## File Responsibilities

\`\`\`
/entities/entity-name/
├── entity-name.def.ts         → Definition (shared)
├── entity-name.ts             → Model (server, Bun)
├── entity-name-controller.ts  → Controller (server, HTTP actions)
└── client/*.tsx               → Views (browser, React)
\`\`\`

| File | Runs On | Purpose |
|------|---------|--------|
| \`.def.ts\` | Both | Element definitions, metadata |
| \`.ts\` | Server | Business logic, hooks, database |
| \`-controller.ts\` | Server | HTTP actions (\`action*\` / \`publicAction*\`) |
| \`client/*.tsx\` | Client | UI components, interactions |

---

## Server-Side (.ts / -controller.ts)

Runs in Bun. Has access to:

- Database operations
- File system
- Environment variables
- External APIs (server-to-server)
- Authentication and permissions
- Business logic hooks

\`\`\`ts
// entity-name.ts — Model (its typing lines, written by the designer, are omitted here)
import { BaseDocument, loopar } from "loopar";

export default class MyEntity extends BaseDocument {
  async beforeSave() {
    const count = await loopar.db.count("Customer");
    const apiKey = process.env.API_KEY;
  }
}
\`\`\`

\`\`\`ts
// entity-name-controller.ts — Controller (URL-reachable)
import { BaseController, loopar } from "loopar";

export default class MyEntityController extends BaseController {
  // GET/POST /api/My Entity/customEndpoint
  async actionCustomEndpoint() {
    return this.success("Done");
  }
}
\`\`\`

---

## Client-Side (client/*.tsx)

Runs in the browser (React). Has access to:

- UI rendering
- User interactions
- Browser APIs
- HTTP requests to the server (via \`loopar.call\`)
- Component state

\`\`\`tsx
// client/my-entity-form.tsx
import { useHandlers } from "@loopar/document";
import { FormLayout } from "@loopar/form";
import { loopar } from "loopar";

export default function MyEntityForm() {
  useHandlers({
    // a JSON button with data.action = "runCustomAction" calls this
    runCustomAction: async () => {
      const r = await loopar.call("My Entity", "customEndpoint");
      loopar.notify(r.message, "success");
    },
  });
  return <FormLayout />;
}
\`\`\`

The server decides which **entry** opens (\`form\`, \`list\`, \`view\`, \`report\`, \`page\`...); the view file only adds behaviour on top of that entry through hooks: \`useDocument\`, \`useForm\`, \`useFormEvents\`, \`useHandlers\`, \`useActions\`, \`useFieldEvent\`.

The \`.def.ts\` is read by both sides: the server builds the model from it, and the client types the form with it — \`useForm<typeof definition>()\` checks field names and values against the same definition.

---

## Communication Between Client & Server

\`\`\`
┌─────────────────┐         ┌─────────────────┐
│     CLIENT      │         │     SERVER      │
│    (Browser)    │         │      (Bun)      │
├─────────────────┤         ├─────────────────┤
│                 │  HTTP   │                 │
│  React View     │ ──────→ │  Controller     │
│  (client/*.tsx) │ Request │  (-controller)  │
│                 │         │       │         │
│                 │ ←────── │     Model (.ts) │
│                 │ Response│                 │
└─────────────────┘         └─────────────────┘
\`\`\`

---

## When to Use Each

| Use Model (.ts) For | Use Controller For | Use Client (.tsx) For |
|---------------------|--------------------|----------------------|
| Data validation | Custom endpoints | UI customization |
| Business rules | Access control | User interactions |
| Computed fields | Response shaping | Form behavior |
| Hooks on save/delete | Webhooks (\`publicAction*\`) | Conditional rendering |`,
          },
        },
        {
          node: "md_multitenant",
          element: MARKDOWN,
          data: {
            label: "Multi-Tenant",
            id: "multitenant",
            value: `# Multi-Tenant Architecture

Loopar runs many isolated sites — **tenants** — from a single codebase and a **single process**.

---

## What is Multi-Tenancy?

Each tenant is an independent site with:

- **Own database** — complete data isolation
- **Own domain** — and optionally several website domains
- **Own config** — settings, theme, secrets
- **Own users** — separate user base
- **Shared code** — the same apps, installed per tenant

---

## Architecture

One Bun process — the **core** — owns the HTTP server. It is tenant-less: every request is resolved to its tenant by host name and runs in that tenant's context (database, config, user), so code written with \`loopar.*\` always sees the right tenant.

![Loopar single-core multi-tenant architecture](/assets/public/home-multitenant.svg)

| Piece | Role |
|-------|------|
| **Core** | One process, one port; serves every tenant |
| **Tenant registry** | Maps each host (\`acme.com\`, \`acme.localhost\`, website domains) to its tenant |
| **Supervisor** | Loopar's own process manager — keeps the core (\`loopar-core\`) alive |
| **Edge** | The core's front door on :80/:443 — every tenant domain, automatic HTTPS certificates |

Consequences worth knowing:

- **Mode is global** — development or production applies to the whole core.
- **Turning a tenant off** doesn't stop a process: the tenant answers with a suspended page and keeps its data.
- **One deploy** reaches every tenant; schema changes are applied per tenant when each one updates its apps.

---

## Site Directory Structure

\`\`\`
/sites/
├── dev/                     # Development tenant
│   ├── config.json          # Domain, status, websites, secrets
│   ├── config/
│   │   ├── db.config.json   # Database connection
│   │   └── installed-apps.json
│   ├── database/            # SQLite file (when using SQLite)
│   ├── public/uploads/      # Tenant uploads
│   ├── sessions/            # User sessions
│   └── theme.css            # Tenant theme
│
├── client-1/                # Another tenant
│   └── ...
\`\`\`

---

## Tenant Configuration

\`sites/<tenant>/config.json\` holds what is specific to the tenant:

\`\`\`json
{
  "domain": "app1.com",
  "status": "active",
  "sites": { "shop.app1.com": "shop" }
}
\`\`\`

plus its generated secrets (session and encryption keys — never share them). Server-wide settings (port, mode, edge, Redis) live once in \`config/core.json\`.

The **database connection** lives in \`sites/<tenant>/config/db.config.json\`:

\`\`\`json
{
  "dialect": "mysql",
  "connection": {
    "host": "localhost",
    "port": "3306",
    "user": "client1",
    "password": "secret"
  },
  "database": "db_a1b2c3d4e5f6a7b8"
}
\`\`\`

With no db config, the tenant runs on zero-config SQLite (\`sites/<tenant>/database/\`).

---

## Use Cases

| Scenario | Setup |
|----------|-------|
| **SaaS Product** | One tenant per customer |
| **Agency** | One tenant per client project |
| **Informational sites** | One tenant serving several websites (see [Website](/website)) |
| **Staging** | Dev, staging and production tenants |

---

## Key Benefits

| Benefit | Description |
|---------|-------------|
| **Data Isolation** | Each tenant's data is completely separate |
| **Custom Domains** | Professional URLs for each tenant |
| **Low Footprint** | One process serves every tenant — adding a tenant doesn't add a process |
| **Easy Deployment** | Deploy updates to all tenants at once |
| **Cost Efficient** | Single server, multiple clients |
`,
          },
        },
        {
          node: "md_api",
          element: MARKDOWN,
          data: {
            label: "API & Routes",
            id: "api",
            value: `# API &amp; Routes

Every URL in Loopar follows one convention — the action comes from the **path**, not from the HTTP verb:

\`\`\`
/{workspace}/{Entity}/{action}
\`\`\`


| Workspace        | Purpose                                                                               |
| ---------------- | ------------------------------------------------------------------------------------- |
| *(none)* / \`web\` | Public website pages                                                                  |
| \`desk\`           | Admin UI (login required)                                                             |
| \`api\`            | JSON responses (login required, except public actions)                                |
| \`portal\`         | Authenticated end-user app (customers, members)                                       |
| \`kiosk\`          | The website's pages without the site navigation, for shared devices (\`/kiosk/<page>\`) |
| \`auth\`           | Login / register / recovery                                                           |


---

## Built-in Actions

For an entity named \`Customer\`, these inherited actions are available:


| URL                                     | Action                                                         |
| --------------------------------------- | -------------------------------------------------------------- |
| \`/api/Customer/list\`                    | Paginated rows (JSON)                                          |
| \`/api/Customer/view?name=X\`             | Single record                                                  |
| \`/api/Customer/create\`                  | Create (POST fields as body)                                   |
| \`/api/Customer/update?name=X\`           | Update (POST fields as body)                                   |
| \`/api/Customer/delete?name=X\`           | Delete                                                         |
| \`/api/Customer/bulkDelete\`              | Delete many (\`names\` in body)                                  |
| \`/api/Customer/transition?name=X\`       | Run a [workflow](/workflows) transition (\`{ action, values }\`) |
| \`/desk/Customer/print?name=X\`           | Printable view ([print formats](/printing))                    |
| \`/desk/Customer/history?documentName=X\` | Audit trail and comments                                       |


The same actions under \`/desk/...\` render the admin UI instead of JSON.

---

## Custom Actions

Add custom endpoints in the entity's **controller** file (\`customer-controller.ts\`):

\`\`\`ts
import { BaseController, loopar } from "loopar";

export default class CustomerController extends BaseController {

  // Creates: GET/POST /api/Customer/sendWelcomeEmail
  async actionSendWelcomeEmail() {
    const customer = await loopar.getDocument("Customer", this.data.name);
    await loopar.mail.send({
      to: customer.email,
      subject: "Welcome!",
      html: "<h1>Welcome!</h1>"
    });
    return this.success("Email sent successfully");
  }

  // Creates: GET/POST /api/Customer/stats
  async actionStats() {
    const total = await loopar.db.count("Customer");
    const active = await loopar.db.count("Customer", { status: "Active" });
    return { total, active, inactive: total - active };
  }
}
\`\`\`

> The URL segment is the **literal method name without the** \`action\` **prefix** — \`actionSendWelcomeEmail\` → \`/api/Customer/sendWelcomeEmail\`. There is no kebab-case conversion. Use \`publicAction*\` for endpoints that must work without login.

### Between apps (server side)

Code in another app doesn't go through HTTP: it calls the functions the entity exports in its \`customer.api.ts\` — \`const { createCustomer } = await loopar.api("Customer")\` — or works on the record itself with \`loopar.getDocument("Customer", name)\`.

---

## Calling Actions from the Client

Use the client \`loopar\` object instead of raw \`fetch\` — it handles the CSRF header and cookies for you:

\`\`\`ts
import { loopar } from "loopar";

// Invoke a controller action — always POST /{Document}/{action}
const stats = await loopar.call("Customer", "stats");

// With data (JSON body)
const r = await loopar.call("Customer", "sendWelcomeEmail", {
  body: { name: "CUST-001" }
});
\`\`\`

---

## Page Routes

Pages get their own routes automatically:


| Page Name  | Route       |
| ---------- | ----------- |
| \`homepage\` | \`/homepage\` |
| \`about-us\` | \`/about-us\` |
| \`contact\`  | \`/contact\`  |


---

## Desk Routes

Internal desk routes follow the same \`Entity/action\` pattern:


| Route                          | View             |
| ------------------------------ | ---------------- |
| \`/desk/Customer/list\`          | List view        |
| \`/desk/Customer/create\`        | New record form  |
| \`/desk/Customer/update?name=X\` | Edit record form |
| \`/desk/Customer/view?name=X\`   | Read-only view   |


List URLs carry their whole state — \`/desk/Customer/list?status=Open&city=Boston&page=2\` — so they can be shared and bookmarked.`,
          },
        },
        {
          node: "md_database",
          element: MARKDOWN,
          data: {
            label: "Database",
            id: "database",
            value: `# Database

Loopar uses a Knex-powered data layer to support multiple database backends. The schema is generated automatically from your entity definitions.

---

## Supported Databases

| Database | Best For |
|----------|----------|
| **MySQL** | Production, high performance |
| **PostgreSQL** | Advanced features, JSON support |
| **MariaDB** | MySQL alternative |
| **SQLite** | Development, small deployments |
| **SQL Server** | Microsoft-based infrastructure |
| **Oracle** | Enterprise Oracle environments |

---

## Automatic Schema Management

When you create or modify an entity:

1. Loopar reads the elements from the entity's definition (\`<entity>.def.ts\`)
2. Compares with the current database schema
3. Generates the DDL through Knex
4. Applies changes automatically

\`\`\`
<entity>.def.ts → Schema Diff → ALTER → Database (per tenant)
\`\`\`

Removed fields stay as orphan columns (no data is dropped). What a definition can't express — moving values to a renamed field, reshaping data — goes in an app [data migration](/concepts).

---

## Format to Column Mapping

Column types come from the field's \`format\` (an element's default format when it sets none):

| Format / Element | MySQL | PostgreSQL |
|------------------|-------|------------|
| \`data\` (input) | VARCHAR(255) | VARCHAR(255) |
| \`text\` / \`textarea\` | TEXT / LONGTEXT | TEXT |
| \`int\` | INT | INTEGER |
| \`float\` | FLOAT | REAL |
| \`decimal\` | DECIMAL(10,2) | NUMERIC(10,2) |
| \`currency\` | DECIMAL(18,4) | NUMERIC(18,4) |
| \`date\` | DATE | DATE |
| \`datetime\` / \`date_time\` | TIMESTAMP | TIMESTAMP |
| \`checkbox\` / \`switch\` | TINYINT | INTEGER |
| \`json\` / \`metadata\` | JSON | JSON |
| \`jsonb\` | JSON | JSONB |
| \`uuid\` | CHAR(36) | UUID |

Custom formats can be added at runtime with \`registerColumnFormat(name, def)\`.

---

## Database API

Access the database in server-side code:

\`\`\`ts
import { loopar } from "loopar";

// Get a document (typed: the Customer model)
const customer = await loopar.getDocument("Customer", "CUST-001");

// Create a document
const newCustomer = await loopar.newDocument("Customer");
newCustomer.name = "John Doe";
newCustomer.email = "john@example.com";
await newCustomer.save();

// Query documents
const customers = await loopar.db.getAll(
  "Customer",
  ["name", "email"],
  { status: "Active" }
);

// Count documents
const count = await loopar.db.count("Customer", { status: "Active" });

// Raw SQL (when needed)
const results = await loopar.db.raw(
  "SELECT * FROM Customer WHERE created_at > ?",
  ["2024-01-01"]
);
\`\`\`

---

## Relationships

### Connection to another Entity (Many-to-One)

A \`connection\` element references records of the entity named in \`options\` (\`multiple\` allows several):

\`\`\`ts
{ node: "inv_customer", element: CONNECTION, data: { name: "customer", label: "Customer", options: "Customer" } }
\`\`\`

### Child Tables (One-to-Many)

A \`form_table\` element creates a child entity whose rows carry a parent reference:

\`\`\`ts
{ node: "inv_items", element: FORM_TABLE, data: { name: "items", label: "Items", options: "Invoice Item" } }
\`\`\`

### Extensions (One-to-One, across apps)

An entity of one app can **extend** an entity of another app without the base knowing it — e.g. the staffing app's *Staffing Worker* extends the erp's *Employee*. In the extension entity's settings (*Model* tab): **Extends entity** (the base), **Extension link field** (its connection to the base) and **Extension label**.

- The extension keeps its own table, one row per base record at most, named as the base record. A base record may have it or not.
- The work happens in the extending app. Its **list** shows every base record, with a column telling whether it has the extension. Its **form** (\`update?name=<base record>\`) has a *General* tab with the base's form (its fields as \`<base>__<field>\`, e.g. \`employee__full_name\`) and a tab with the extension's own fields and a switch to turn it on or off. No base record, no form.
- **New** creates the base record and its extension. Turning the switch off deletes the extension row (its references are still checked).
- Base and extension save in one transaction; the form's version check protects the base record. Each is read and written with the user's own permissions on its entity.
- The base entity's own form stays as it is; deleting a base record takes its extension rows along.
- Connections keep pointing where their concept lives: erp records (shifts, timesheets) point to the base; what exists only for the extension (a station's operator) points to the extension. Both share the record's name.

---

## Database Per Tenant

Each tenant has its own database, configured in \`sites/<tenant>/config/db.config.json\`:

\`\`\`
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  Tenant A   │    │  Tenant B   │    │  Tenant C   │
│             │    │             │    │             │
│  ┌───────┐  │    │  ┌───────┐  │    │  ┌───────┐  │
│  │ MySQL │  │    │  │ MySQL │  │    │  │SQLite │  │
│  │ db_a  │  │    │  │ db_b  │  │    │  │ db_c  │  │
│  └───────┘  │    │  └───────┘  │    │  └───────┘  │
└─────────────┘    └─────────────┘    └─────────────┘
\`\`\`

Each tenant can even use a different database type. SQLite is the zero-config default (\`sites/<tenant>/database/<tenant>.sqlite\`).`,
          },
        },
        {
          node: "md_history_comments",
          element: MARKDOWN,
          data: {
            label: "History & Comments",
            id: "history-comments",
            value: `# History & Comments

Any entity can carry an **audit trail** and a **comment thread** — enable them with two switches on the entity definition:

| Entity flag | Effect |
|-------------|--------|
| \`enable_history\` | Every create/update/delete writes an immutable \`Document History\` row (who, when, per-field diff) |
| \`enable_comments\` | The document gets a comment thread (desk sidebar; also embeddable on public web pages) |
| \`require_login_to_comment\` | Guests can't comment — only authenticated users |

---

## Audit trail (automatic)

History is captured at the **ORM level**, so it works no matter how the write happens. Each row records:

| Field | Content |
|-------|---------|
| \`action\` | \`Created\`, \`Updated\`, \`Deleted\` or \`Restored\` |
| \`user\` / \`event_at\` | Who and when |
| \`diff\` | Per-field before/after (only for updates that changed something) |

Read it in the desk sidebar of the document, or via the permission-gated \`history\` action (\`/desk/Entity/history?documentName=X\`).

---

## Comments & moderation

Comments are polymorphic (\`document\` + \`document_name\`) and threaded (\`parent\`). Moderation uses the document-status codes: authenticated comments enter as **Approved**, guest comments as **Pending**.

| Action | Access | Purpose |
|--------|--------|---------|
| \`addComment\` | Logged-in or guest (unless \`require_login_to_comment\`) | Post a comment (max 2000 chars) |
| \`comments\` | **Public** | Approved-only thread for a document |
| \`moderate\` | Desk only | Approve / reject a comment |
| \`history\` | Permission-gated | Audit rows + comments interleaved |

Site-wide moderation lives in **Comment Manage** (a virtual entity over the Comment table): search, review and approve/reject everything from one list.

## Comments on public pages

The \`collection_view\` element can render a public comment block on detail pages (e.g. project pages) — guests post as *Pending* and appear once approved.

## Programmatic API

\`\`\`ts
await loopar.comments.add({
  document: "Project",
  document_name: "my-project",
  comment: "Nice work!",
  status: loopar.comments.STATUS.APPROVED
});
\`\`\``,
          },
        },
        {
          node: "md_theming",
          element: MARKDOWN,
          data: {
            label: "Theming",
            id: "theming",
            value: `# Theming

Loopar uses Tailwind CSS with CSS variables for a flexible theming system. Themes can be changed dynamically without rebuilds.

---

## Theme System

Loopar supports:

- **Light/Dark modes** — Automatic switching
- **Custom color schemes** — Define your brand colors
- **Per-tenant themes** — Each tenant can have its own theme
- **Dynamic generation** — Create themes programmatically

---

## CSS Variables

Themes are defined using CSS custom properties:

\`\`\`css
:root {
  --background: 0 0% 100%;
  --foreground: 222 84% 5%;
  --primary: 221 83% 53%;
  --primary-foreground: 210 40% 98%;
  --secondary: 210 40% 96%;
  --muted: 210 40% 96%;
  --accent: 210 40% 96%;
  --destructive: 0 84% 60%;
  --border: 214 32% 91%;
  --radius: 0.5rem;
}

.dark {
  --background: 222 84% 5%;
  --foreground: 210 40% 98%;
  /* ... dark mode colors */
}
\`\`\`

---

## Using Theme Colors

In your components, use Tailwind classes:

\`\`\`tsx
// Background colors
<div className="bg-background" />
<div className="bg-primary" />
<div className="bg-secondary" />

// Text colors
<p className="text-foreground" />
<p className="text-muted-foreground" />
<p className="text-primary" />

// Border colors
<div className="border border-border" />
\`\`\`

---

## Brand Colors from the Company

The **Company** record (identity, logo, brand and accent colors) is the organization's single source of branding. The Desk theme (System Settings) and website themes can follow its brand colors; changing them in Company rebuilds every theme that follows the brand.

---

## Built-in Themes

Loopar includes several pre-built themes:

| Theme | Description |
|-------|-------------|
| Default | Clean, professional blue |
| Slate | Neutral gray tones |
| Rose | Warm pink accent |
| Orange | Energetic orange |
| Green | Fresh green accent |
| Violet | Purple tones |

---

## Creating Custom Themes

Define a new theme in your app:

\`\`\`ts
// Custom theme definition
const myTheme = {
  name: "corporate",
  colors: {
    primary: { h: 210, s: 100, l: 40 },     // Corporate blue
    secondary: { h: 210, s: 20, l: 95 },
    accent: { h: 45, s: 100, l: 50 },        // Gold accent
    background: { h: 0, s: 0, l: 100 },
    foreground: { h: 210, s: 50, l: 10 },
  }
};
\`\`\`

---

## Dark Mode

Dark mode is automatic based on:

1. User preference in settings
2. System preference (\`prefers-color-scheme\`)
3. Manual toggle

\`\`\`tsx
// Toggle dark mode
import { useWorkspace } from "@workspace/workspace-provider";

function ThemeToggle() {
  const { theme, setTheme } = useWorkspace();
  
  return (
    <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      Toggle Theme
    </button>
  );
}
\`\`\``,
          },
        },
        {
          node: "md_glossary",
          element: MARKDOWN,
          data: {
            label: "Glossary",
            id: "glossary",
            value: `# Glossary

Quick reference for Loopar terminology.

---


| Term             | Definition                                                                     |
| ---------------- | ------------------------------------------------------------------------------ |
| **Entity**       | The core model definition that generates database tables, APIs, and UI         |
| **Definition**   | \`<entity>.def.ts\` — an entity, page or form as code; its only source           |
| **Format**       | What a field stores (\`int\`, \`currency\`, \`email\`…): its column, check and print |
| **Builder**      | Specialized entity type for creating specific model types                      |
| **App**          | Self-contained application package with modules and entities                   |
| **Module**       | Organizational unit that groups related entities                               |
| **Document**     | Instance of an entity (a record in the database)                               |
| **Single**       | Entity type that stores only one record (for settings/config)                  |
| **Tenant**       | Independent site with own database and configuration                           |
| **Desk**         | The admin interface for managing entities and data                             |
| **Component**    | UI element used in drag-and-drop design                                        |
| **Field**        | Data attribute defined in an entity                                            |
| **Hook**         | Lifecycle callback (beforeSave, afterSave, etc.)                               |
| **Model**        | Server-side class of an entity (\`<entity>.ts\`): its hooks and business logic   |
| **Controller**   | Server-side class exposing HTTP actions (\`<entity>-controller.ts\`)             |
| **Entity API**   | Functions an entity offers other apps (\`<entity>.api.ts\`, \`loopar.api()\`)      |
| **Action**       | Custom API endpoint defined in a controller                                    |
| **Connection**   | A \`connection\` field — a reference to records of another entity                |
| **Form Table**   | \`form_table\` element holding child records (one-to-many)                       |
| **Core**         | The single process that serves every tenant                                    |
| **Workflow**     | States and transitions of an entity, as data                                   |
| **Dashboard**    | A Desk page of figures, lists and charts; can be an app's home                 |
| **Print Format** | A designed printable layout for an entity                                      |
| **Supervisor**   | Loopar's own process manager — keeps the core alive, one per project           |
| **Edge**         | The core's built-in front door: domains on :80/:443 and automatic HTTPS        |


---

## Common Patterns


| Pattern     | Example                                      |
| ----------- | -------------------------------------------- |
| Entity name | \`Customer\`, \`Sales Invoice\`, \`Stock Entry\`   |
| Field name  | \`customer_name\`, \`total_amount\`, \`is_active\` |
| Module name | \`core\`, \`sales\`, \`inventory\`                 |
| App name    | \`my-crm\`, \`loopar\`, \`hr-management\`          |
| Route       | \`/desk/Customer/list\`, \`/api/Customer\`       |


---

## File Extensions

All the code is TypeScript, run directly by Bun.


| File                              | Purpose                                                                             |
| --------------------------------- | ----------------------------------------------------------------------------------- |
| \`<name>.def.ts\`                   | Definition of an entity, page, form, report or controller (written by the designer) |
| \`<name>.ts\`                       | Model — server-side logic                                                           |
| \`<name>-controller.ts\`            | Controller — HTTP actions                                                           |
| \`<name>.api.ts\`                   | Functions other apps call (\`loopar.api()\`)                                          |
| \`client/*.tsx\`                    | Client-side React views                                                             |
| \`installer.json\` / \`installer.ts\` | App manifest / install logic                                                        |
| \`config.json\`                     | Tenant configuration (\`sites/<tenant>/\`)                                            |


`,
          },
        },
      ],
    },
  ],
  seo: "{\"title\":\"Core Concepts: Entities, Apps & Builders | Loopar Docs\",\"description\":\"Entities, builders, apps and modules, fields, lifecycle hooks, multi-tenancy, routes, database, history and theming — how Loopar fits together.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
  __version__: 22,
  __ENTITY__: "Page Builder",
});

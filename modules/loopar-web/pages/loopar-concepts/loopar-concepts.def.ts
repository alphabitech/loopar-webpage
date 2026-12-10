// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  __document_status__: "Active",
  id: "19",
  name: "Loopar Concepts",
  module: "loopar-web",
  doc_structure: [
    {
      element: MENU_CONTENT,
      data: { key: "concepts_menu_content", id: "concepts_menu_content", name: "concepts_menu_content" },
      elements: [
        {
          element: MARKDOWN,
          data: {
            label: "Overview",
            key: "md_overview",
            id: "overview",
            name: "md_overview",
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

| Concept | Description |
|---------|-------------|
| **Entity** | The master builder — defines data models and generates everything |
| **Builder** | Specialized entity types (Page, View, Form, Controller) |
| **App** | A self-contained application package |
| **Module** | Groups related entities within an app |
| **Document** | A data-centric entity (stored in database) |
| **Page** | A presentation-centric entity (web pages) |
| **Component** | UI elements used in drag-and-drop design |

---

## The Auto-Recursive Magic

What makes Loopar unique is that **Entity is built using Entity**. The system bootstraps itself:

1. Entity defines the structure of all models
2. Entity creates Builders (specialized entity types)
3. Builders create specific model types (Pages, Forms, Views)
4. You use Builders to create your application

This means you can extend Loopar using Loopar itself.`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "Entity",
            key: "md_entity",
            id: "entity",
            name: "md_entity",
            value: `# Entity

**Entity** is the foundational concept in Loopar. It's the master builder that defines data models and automatically generates all the code needed to work with them.

---

## What Entity Creates

When you define an Entity, Loopar automatically generates:

| Generated | Description |
|-----------|-------------|
| **Database Table** | With proper schema and automatic migrations |
| **Model Class** | \`BaseDocument\` subclass with hooks & validations |
| **HTTP Actions** | list, view, create, update, delete... under \`/api\` and \`/desk\` |
| **React Form** | With all field types rendered |
| **List View** | With search, filters, and pagination |
| **Controller** | \`BaseController\` subclass dispatching the actions |

---

## Entity Structure

An entity lives inside a module and can carry up to four kinds of files — only the \`.json\` is required:

\`\`\`
/modules/[module]/entities/[entity-name]/
├── entity-name.json           # Metadata & visual structure (required)
├── entity-name.js             # Model — server-side business logic
├── entity-name-controller.js  # Controller — HTTP actions
└── client/                    # Client-side React views
    ├── entity-name-form.jsx
    ├── entity-name-list.jsx
    └── entity-name-view.jsx
\`\`\`

### The JSON File (Required)

You normally never write it by hand — the visual designer maintains it. Fields are **elements** inside \`doc_structure\`, mixed freely with layout elements:

\`\`\`json
{
  "name": "Customer",
  "module": "crm",
  "is_single": 0,
  "doc_structure": "[
    { \\"element\\": \\"input\\",  \\"data\\": { \\"name\\": \\"customer_name\\", \\"label\\": \\"Name\\", \\"required\\": 1 } },
    { \\"element\\": \\"input\\",  \\"data\\": { \\"name\\": \\"email\\", \\"format\\": \\"email\\", \\"unique\\": 1 } },
    { \\"element\\": \\"select\\", \\"data\\": { \\"name\\": \\"status\\", \\"options\\": \\"Lead\\nActive\\nInactive\\" } },
    { \\"element\\": \\"switch\\", \\"data\\": { \\"name\\": \\"vip\\" } }
  ]"
}
\`\`\`

Every **form element** (\`input\`, \`select\`, \`switch\`, \`currency\`, \`date\`, \`textarea\`, ...) becomes a database column; **layout and design elements** (\`row\`, \`col\`, \`panel\`, \`heading\`, ...) only shape the UI.

### The Model File (Optional)

\`entity-name.js\` — server-side business logic and lifecycle hooks:

\`\`\`javascript
import { BaseDocument, loopar } from "loopar";

export default class Customer extends BaseDocument {
  async beforeSave() {
    if (this.__IS_NEW__) {
      this.status = this.status || "Lead";
    }
  }

  async afterSave() {
    if (this.__IS_NEW__) await this.sendWelcomeEmail();
  }

  async validate() {
    await super.validate();
    if (!this.email.includes("@")) {
      loopar.throw("Invalid email format");
    }
  }
}
\`\`\`

### The Controller File (Optional)

\`entity-name-controller.js\` — HTTP actions:

\`\`\`javascript
import { BaseController, loopar } from "loopar";

export default class CustomerController extends BaseController {
  // GET/POST /api/Customer/stats
  async actionStats() {
    return { total: await loopar.db.count("Customer") };
  }
}
\`\`\`

### The Client Files (Optional)

\`client/entity-name-form.jsx\` — a React function that customizes the view. The file is optional: without it the entry renders its default layout.

\`\`\`jsx
import { useFormEvents, FormLayout } from "@loopar/form";

export default function CustomerForm() {
  useFormEvents({ afterSave: (r) => loopar.notify(\`Saved \${r.name}\`) });
  return <FormLayout />;
}
\`\`\`

---

## Entity Types

| Type | \`is_single\` | Description |
|------|-------------|-------------|
| **Document** | \`0\` | Multiple records (customers, products) |
| **Single** | \`1\` | One record only (settings, config) |

---

## Naming

By default a record's \`name\` is what the user types. Set **Naming series** on the entity (Model tab) to number new records automatically:

| Pattern | Names |
|---------|-------|
| \`CLI-.####\` | \`CLI-0001\`, \`CLI-0002\` … |
| \`INV-.YYYY.-.#####\` | \`INV-2026-00001\` — the counter restarts every year |

Parts are separated by dots: \`#…\` is the counter (its length is the zero padding, exactly one per pattern), \`YYYY\`, \`YY\`, \`MM\` and \`DD\` insert the date, anything else is literal text. Each distinct prefix keeps its own counter in the **Naming Series** entity, so date parts give periodic resets for free. A series added to an entity that already has records continues after the highest name in use.

---

## List Views

Every document entity gets a **List** and a **Grid** view (\`Default List View\` picks the one that opens). Entities with an active [workflow](/workflows) also get a **Kanban** board. List state — filters, search and page — lives in the URL (\`/desk/Customer/list?status=Open&page=2\`), so any list can be bookmarked or shared.

---

## Renaming an Entity

Entity names are unique per tenant and are the identity everywhere: folder, files, table and every stored reference. **Rename** (in the entity's form) moves all of them together — the folder and files, class names, references in every app's JSON, the table and every column that stores the entity name. The database part is recorded in \`apps/<app>/renames.json\` and replayed on every tenant when the app is updated. Names written in your own code (\`getDocument("Old")\`) are reported for you to review, never rewritten.

---

## Document vs Single

**Document** entities store multiple records:
- Customer, Product, Order, Invoice
- Have list views with pagination
- CRUD operations on individual records

**Single** entities store only one record:
- System Settings, Company Info, App Config
- No list view, direct access to the form
- Perfect for configuration data`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "Builders",
            key: "md_builders",
            id: "builders",
            name: "md_builders",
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
/pages/homepage/
├── homepage.json       # Page structure & components
├── homepage.js         # Page controller (optional)
└── homepage.jsx        # Custom React component (optional)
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
/forms/login-form/
├── login-form.json     # Form fields & layout
└── login-form.js       # Form submission handler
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

\`\`\`javascript
// login-controller.js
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

### Desk Page Builder

Desk-only pages: an app's **home** in the Desk and any other internal page, built by dragging shortcuts, number cards, quick lists, module cards and charts. See [Desk Pages & Dashboards](/desk-pages).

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
| App home / internal page in the Desk | **Desk Page Builder** |
| Printable document | **Print Format Builder** |
| Public form with its own table | **Contact Form Builder** |`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "App",
            key: "md_app",
            id: "app",
            name: "md_app",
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
    ├── installer.json               # App manifest: metadata + documents to seed
    ├── installer.js                 # Install/update logic (extends CoreInstaller)
    ├── modules/                     # App modules
    │   ├── contacts/                # Module: Contacts
    │   │   └── entities/
    │   │       ├── customer/        # Entity: Customer
    │   │       │   ├── customer.json
    │   │       │   ├── customer.js
    │   │       │   ├── customer-controller.js
    │   │       │   └── client/*.jsx
    │   │       └── lead/
    │   │           └── lead.json
    │   └── sales/                   # Module: Sales
    │       ├── entities/...
    │       └── pages/...            # Page Builder pages
    └── public/                      # Static assets
        ├── images/
        └── styles/
\`\`\`

---

## App Manifest (installer.json)

Declares the app's identity and every document it installs — entities, modules, pages — with a \`__root__\` pointing at its file:

\`\`\`json
{
  "App": {
    "name": "my-crm",
    "version": "1.0.0",
    "description": "Customer relationship management app",
    "autor": "you@example.com"
  },
  "documents": [
    { "entity": "Module", "name": "contacts", "app_name": "my-crm" },
    { "entity": "Entity", "name": "Customer", "__root__": "modules/contacts/entities/customer" }
  ]
}
\`\`\`

The version bumps automatically when you save documents through the UI. **If you edit an entity's \`.json\` by hand, bump the app version in \`installer.json\` yourself** — otherwise the schema migration is skipped on update.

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
          element: MARKDOWN,
          data: {
            label: "Module",
            key: "md_module",
            id: "module",
            name: "md_module",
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
├── core/                    # Core functionality
│   ├── user/
│   ├── role/
│   └── settings/
├── sales/                   # Sales module
│   ├── customer/
│   ├── quote/
│   └── invoice/
└── inventory/               # Inventory module
    ├── product/
    ├── warehouse/
    └── stock-entry/
\`\`\`

---

## Module in the Desk

The Desk sidebar is organized **by app**: a rail of app icons (with short labels) on the left, and the selected app's modules and their entities next to it. Each app can open on its own home page, built with the [Desk Page Builder](/desk-pages).

\`\`\`
┌────┬──────────────────────────┐
│ ◉  │  Sales            ▾      │
│CRM │  ▼ Customers             │
│    │      Customer            │
│ ◎  │      Customer Contact    │
│Sale│  ▼ Quotes                │
│    │      Quote               │
│ ◎  │      Quote Template      │
│Core│                          │
└────┴──────────────────────────┘
\`\`\`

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
          element: MARKDOWN,
          data: {
            label: "Fields & Components",
            key: "md_fields",
            id: "fields",
            name: "md_fields",
            value: `# Fields & Components

In Loopar, fields and UI components are the same thing: **elements**. Form elements store data; layout and design elements shape the page.

---

## Form Elements (stored in the database)

| Element | Description | Default Column |
|---------|-------------|----------------|
| \`input\` | Single line text (set \`format\` for email, int, decimal...) | VARCHAR(255) |
| \`textarea\` | Multi-line text | LONGTEXT |
| \`integer\` | Integer number | INTEGER |
| \`decimal\` | Decimal number | DECIMAL (default 10,2) |
| \`currency\` | Money values | DECIMAL (default 18,4; \`precision\`/\`scale\` configurable) |
| \`date\` | Date only | DATE |
| \`date_time\` | Date and time | TIMESTAMP |
| \`time\` | Time only | TIME |
| \`checkbox\` / \`switch\` | Boolean (yes/no) | INTEGER (0/1) |
| \`select\` | Dropdown — a fixed list of options | TEXT |
| \`connection\` | Reference to a record of another entity | TEXT |
| \`form_table\` | Child table (one-to-many) | — (child rows) |
| \`password\` | Hashed password | TEXT |
| \`color_picker\` | Color picker | TEXT |
| \`image_input\` / \`file_input\` | Uploads (managed by File Manager) | LONGTEXT (ref) |
| \`markdown_input\` | Markdown editor | TEXT |
| \`radio_group\` | One choice among options | TEXT |
| \`icon_input\` | Icon picker | TEXT |
| \`designer\` | Nested visual structure | LONGTEXT |
| \`metadata\` | JSON data | JSON |
| \`id\` | Auto-increment primary key | INCREMENTS |

\`input\` accepts a \`format\` in its data (\`data\`, \`email\`, \`password\`, \`text\`, \`int\`, \`float\`, \`decimal\`, \`currency\`, \`date\`, \`datetime\`, \`uuid\`...) that controls both validation and the column type.

---

## Layout Elements

Structure the page (no database storage):

| Element | Description |
|---------|-------------|
| \`section\` | Full-width container |
| \`row\` | Horizontal container with columns |
| \`col\` | Column within a row |
| \`div\` / \`grid\` | Generic container (any safe tag, flex/grid layout) / auto-fit grid |
| \`tabs\` / \`tab\` | Tabbed content |
| \`panel\` | Styled container |
| \`banner\` / \`banner_image\` | Hero banners |
| \`contact_form\` / \`form\` | Embedded forms |

---

## Design Elements

| Element | Description |
|---------|-------------|
| \`heading\` / \`paragraph\` | Text hierarchy (\`heading\` takes a \`level\` h1–h6) |
| \`text_block\` / \`feature_card\` | Text compositions |
| \`image\` / \`gallery\` / \`carousel\` / \`slider\` / \`video_embed\` | Media |
| \`icon\` | Lucide icon |
| \`button\` / \`link\` | Actions |
| \`markdown\` / \`html_block\` | Rendered content |
| \`feature_card\` | Feature highlight card |
| \`review\` | Reviews block |
| \`collection\` / \`collection_view\` | Data-driven collections |
| \`stripe\` / \`stripe_embebed\` / \`stripe_plans\` | Stripe payments |
| \`particles\` | Animated particle background |
| \`seo\` | Page SEO metadata |

Two more groups are offered only by their own builders: **print** elements (Print Format Builder) and **desk** elements (Desk Page Builder).

---

## Element Properties

Common properties in an element's \`data\`:

| Property | Description |
|----------|-------------|
| \`name\` | Field identifier (snake_case) |
| \`label\` | Display label |
| \`format\` | Column/validation format (on \`input\`) |
| \`required\` | Must have a value (\`1\`) |
| \`unique\` | Must be unique in database (\`1\`) |
| \`default_value\` | Default value |
| \`hidden\` | Hide from UI (\`1\`) |
| \`write_policy\` | \`display_only\` shows it read-only; \`readonly\` / \`create_only\` / \`protected\` / \`system\` are enforced on the server |
| \`options\` | \`select\`: newline-separated values; \`connection\`: the entity name |
| \`description\` | Help text |
| \`class\` | CSS classes |
| \`formula\` | Computed value, e.g. \`qty * rate\` or \`customer.email\` — see [Computed Fields](/computed-fields) |
| \`virtual\` | \`1\`: no column, computed every time the record is read |
| \`fetch_if_empty\` | \`1\`: the formula only fills the field while it is empty; the field stays editable |`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "Lifecycle Hooks",
            key: "md_lifecycle",
            id: "lifecycle",
            name: "md_lifecycle",
            value: `# Lifecycle Hooks

Loopar provides hooks at key points in a document's lifecycle. Use these to add custom business logic.

---

## Model Hooks

Defined in the entity's model file (\`invoice.js\`). These are the hooks the document layer calls:

\`\`\`javascript
import { BaseDocument, loopar } from "loopar";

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

    if (this.total < 0) {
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
1. beforeSave()
2. validate()          — unless save({ validate: false })
3. → DATABASE INSERT / UPDATE →
4. child tables & file uploads
5. afterSave()
\`\`\`

Branch on \`this.__IS_NEW__\` inside \`beforeSave()\`/\`afterSave()\` to run insert-only or update-only logic.

### On Delete

\`\`\`
1. connected-documents guard  — blocks the delete if other records reference this one
2. → DATABASE DELETE →
3. afterDelete()
\`\`\`

---

## ORM-level Hooks (create/update/delete granularity)

For per-operation events — or to react to **another** entity's writes — subscribe with \`loopar.hook()\` from anywhere on the server:

\`\`\`javascript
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

\`\`\`javascript
import { loopar } from "loopar";

async beforeSave() {
  // Access field values
  const customerName = this.customer_name;

  // Current user
  this.modified_by = loopar.currentUser?.name;

  // Query other documents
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

\`\`\`jsx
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
          element: MARKDOWN,
          data: {
            label: "Client vs Server",
            key: "md_client_server",
            id: "client-server",
            name: "md_client_server",
            value: `# Client vs Server

Loopar separates client-side and server-side code clearly. Understanding this separation is key to extending the framework.

---

## File Responsibilities

\`\`\`
/entities/entity-name/
├── entity-name.json           → Definition (shared)
├── entity-name.js             → Model (server, Node.js)
├── entity-name-controller.js  → Controller (server, HTTP actions)
└── client/*.jsx               → Views (browser, React)
\`\`\`

| File | Runs On | Purpose |
|------|---------|--------|
| \`.json\` | Both | Element definitions, metadata |
| \`.js\` | Server | Business logic, hooks, database |
| \`-controller.js\` | Server | HTTP actions (\`action*\` / \`publicAction*\`) |
| \`client/*.jsx\` | Client | UI components, interactions |

---

## Server-Side (.js / -controller.js)

Runs in Node.js. Has access to:

- Database operations
- File system
- Environment variables
- External APIs (server-to-server)
- Authentication and permissions
- Business logic hooks

\`\`\`javascript
// entity-name.js — Model
import { BaseDocument, loopar } from "loopar";

export default class MyEntity extends BaseDocument {
  async beforeSave() {
    const count = await loopar.db.count("Customer");
    const apiKey = process.env.API_KEY;
  }
}
\`\`\`

\`\`\`javascript
// entity-name-controller.js — Controller (URL-reachable)
import { BaseController, loopar } from "loopar";

export default class MyEntityController extends BaseController {
  // GET/POST /api/My Entity/customEndpoint
  async actionCustomEndpoint() {
    return this.success("Done");
  }
}
\`\`\`

---

## Client-Side (client/*.jsx)

Runs in the browser (React). Has access to:

- UI rendering
- User interactions
- Browser APIs
- HTTP requests to the server (via \`loopar.call\`)
- Component state

\`\`\`jsx
// client/my-entity-form.jsx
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

The server decides which **entry** opens (\`form\`, \`list\`, \`view\`, \`report\`, \`page\`...); the view file only adds behaviour on top of that entry through hooks: \`useDocument\`, \`useForm\`, \`useFormEvents\`, \`useHandlers\`, \`useActions\`.

---

## Communication Between Client & Server

\`\`\`
┌─────────────────┐         ┌─────────────────┐
│     CLIENT      │         │     SERVER      │
│    (Browser)    │         │    (Node.js)    │
├─────────────────┤         ├─────────────────┤
│                 │  HTTP   │                 │
│  React View     │ ──────→ │  Controller     │
│  (client/*.jsx) │ Request │  (-controller)  │
│                 │         │       │         │
│                 │ ←────── │     Model (.js) │
│                 │ Response│                 │
└─────────────────┘         └─────────────────┘
\`\`\`

---

## When to Use Each

| Use Model (.js) For | Use Controller For | Use Client (.jsx) For |
|---------------------|--------------------|----------------------|
| Data validation | Custom endpoints | UI customization |
| Business rules | Access control | User interactions |
| Computed fields | Response shaping | Form behavior |
| Hooks on save/delete | Webhooks (\`publicAction*\`) | Conditional rendering |`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "Multi-Tenant",
            key: "md_multitenant",
            id: "multitenant",
            name: "md_multitenant",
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

One Node process — the **core** — owns the HTTP server. It is tenant-less: every request is resolved to its tenant by host name and runs in that tenant's context (database, config, user), so code written with \`loopar.*\` always sees the right tenant.

![Loopar single-core multi-tenant architecture](/assets/public/home-multitenant.svg)

| Piece | Role |
|-------|------|
| **Core** | One process, one port; serves every tenant |
| **Tenant registry** | Maps each host (\`acme.com\`, \`acme.localhost\`, website domains) to its tenant |
| **PM2** | Keeps the core alive (\`loopar-core\`) |
| **Caddy** | Catch-all: every tenant domain → the core, automatic SSL |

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

plus its generated secrets (session and encryption keys — never share them). Server-wide settings (port, mode, Caddy, Redis) live once in \`config/core.json\`.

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

> Older installs kept tenant settings in \`sites/<tenant>/.env\`. \`yarn migrate\` converts them to \`config.json\` once.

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
          element: MARKDOWN,
          data: {
            label: "API & Routes",
            key: "md_api",
            id: "api",
            name: "md_api",
            value: `# API & Routes

Every URL in Loopar follows one convention — the action comes from the **path**, not from the HTTP verb:

\`\`\`
/{workspace}/{Entity}/{action}
\`\`\`

| Workspace | Purpose |
|-----------|---------|
| *(none)* / \`web\` | Public website pages |
| \`desk\` | Admin UI (login required) |
| \`api\` | JSON responses (login required, except public actions) |
| \`portal\` | Authenticated end-user app (customers, members) |
| \`kiosk\` | The website's pages without the site navigation, for shared devices (\`/kiosk/<page>\`) |
| \`auth\` | Login / register / recovery |

---

## Built-in Actions

For an entity named \`Customer\`, these inherited actions are available:

| URL | Action |
|-----|--------|
| \`/api/Customer/list\` | Paginated rows (JSON) |
| \`/api/Customer/view?name=X\` | Single record |
| \`/api/Customer/create\` | Create (POST fields as body) |
| \`/api/Customer/update?name=X\` | Update (POST fields as body) |
| \`/api/Customer/delete?name=X\` | Delete |
| \`/api/Customer/bulkDelete\` | Delete many (\`names\` in body) |
| \`/api/Customer/transition?name=X\` | Run a [workflow](/workflows) transition (\`{ action, values }\`) |
| \`/desk/Customer/print?name=X\` | Printable view ([print formats](/printing)) |
| \`/desk/Customer/history?documentName=X\` | Audit trail and comments |

The same actions under \`/desk/...\` render the admin UI instead of JSON.

---

## Custom Actions

Add custom endpoints in the entity's **controller** file (\`customer-controller.js\`):

\`\`\`javascript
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

> The URL segment is the **literal method name without the \`action\` prefix** — \`actionSendWelcomeEmail\` → \`/api/Customer/sendWelcomeEmail\`. There is no kebab-case conversion. Use \`publicAction*\` for endpoints that must work without login.

---

## Calling Actions from the Client

Use the client \`loopar\` object instead of raw \`fetch\` — it handles the CSRF header and cookies for you:

\`\`\`javascript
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

| Page Name | Route |
|-----------|-------|
| \`homepage\` | \`/homepage\` |
| \`about-us\` | \`/about-us\` |
| \`contact\` | \`/contact\` |

---

## Desk Routes

Internal desk routes follow the same \`Entity/action\` pattern:

| Route | View |
|-------|------|
| \`/desk/Customer/list\` | List view |
| \`/desk/Customer/create\` | New record form |
| \`/desk/Customer/update?name=X\` | Edit record form |
| \`/desk/Customer/view?name=X\` | Read-only view |

List URLs carry their whole state — \`/desk/Customer/list?status=Open&city=Boston&page=2\` — so they can be shared and bookmarked.`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "Database",
            key: "md_database",
            id: "database",
            name: "md_database",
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

1. Loopar reads the element definitions from the entity's \`doc_structure\`
2. Compares with the current database schema
3. Generates the DDL through Knex
4. Applies changes automatically

\`\`\`
Entity Definition → Schema Diff → Migration → Database
\`\`\`

---

## Format to Column Mapping

Column types come from the element (or an \`input\`'s \`format\`):

| Format / Element | MySQL | PostgreSQL |
|------------------|-------|------------|
| \`data\` (input) | VARCHAR(255) | VARCHAR(255) |
| \`text\` / \`textarea\` | TEXT / LONGTEXT | TEXT |
| \`int\` / \`integer\` | INT | INTEGER |
| \`float\` | FLOAT | REAL |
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

\`\`\`javascript
import { loopar } from "loopar";

// Get a document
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

\`\`\`json
{ "element": "connection", "data": { "name": "customer", "options": "Customer" } }
\`\`\`

### Child Tables (One-to-Many)

A \`form_table\` element creates a child entity whose rows carry a parent reference:

\`\`\`json
{ "element": "form_table", "data": { "name": "items", "options": "Invoice Item" } }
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
          element: MARKDOWN,
          data: {
            label: "History & Comments",
            key: "md_history_comments",
            id: "history-comments",
            name: "md_history_comments",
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

\`\`\`javascript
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
          element: MARKDOWN,
          data: {
            label: "Theming",
            key: "md_theming",
            id: "theming",
            name: "md_theming",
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

\`\`\`jsx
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

\`\`\`javascript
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

\`\`\`jsx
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
          element: MARKDOWN,
          data: {
            label: "Glossary",
            key: "md_glossary",
            id: "glossary",
            name: "md_glossary",
            value: `# Glossary

Quick reference for Loopar terminology.

---

| Term | Definition |
|------|------------|
| **Entity** | The core model definition that generates database tables, APIs, and UI |
| **Builder** | Specialized entity type for creating specific model types |
| **App** | Self-contained application package with modules and entities |
| **Module** | Organizational unit that groups related entities |
| **Document** | Instance of an entity (a record in the database) |
| **Single** | Entity type that stores only one record (for settings/config) |
| **Tenant** | Independent site with own database and configuration |
| **Desk** | The admin interface for managing entities and data |
| **Component** | UI element used in drag-and-drop design |
| **Field** | Data attribute defined in an entity |
| **Hook** | Lifecycle callback (beforeSave, afterSave, etc.) |
| **Controller** | Server-side class handling business logic |
| **Action** | Custom API endpoint defined in a controller |
| **Connection** | A \`connection\` field — a reference to records of another entity |
| **Form Table** | \`form_table\` element holding child records (one-to-many) |
| **Core** | The single process that serves every tenant |
| **Workflow** | States and transitions of an entity, as data |
| **Desk Page** | A Desk-only page; can be an app's home |
| **Print Format** | A designed printable layout for an entity |
| **PM2** | Keeps the core process alive (project-local daemon) |
| **Caddy** | Reverse proxy for SSL and domain routing |

---

## Common Patterns

| Pattern | Example |
|---------|---------|
| Entity name | \`Customer\`, \`Sales Invoice\`, \`Stock Entry\` |
| Field name | \`customer_name\`, \`total_amount\`, \`is_active\` |
| Module name | \`core\`, \`sales\`, \`inventory\` |
| App name | \`my-crm\`, \`loopar\`, \`hr-management\` |
| Route | \`/desk/Customer/list\`, \`/api/Customer\` |

---

## File Extensions

| Extension | Purpose |
|-----------|--------|
| \`.json\` | Entity/component definitions |
| \`.js\` | Server-side controller |
| \`.jsx\` | Client-side React component |
| \`config.json\` | Tenant configuration (\`sites/<tenant>/\`) |
| \`.mjs\` | ES Module JavaScript |`,
          },
        },
      ],
      imageProps: {},
      style: {},
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Core Concepts: Entities, Apps & Builders | Loopar Docs\",\"description\":\"Entities, builders, apps and modules, fields, lifecycle hooks, multi-tenancy, routes, database, history and theming — how Loopar fits together.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

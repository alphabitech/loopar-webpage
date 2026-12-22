// The entity's definition, written by the Loopar designer.
export default defineEntity({
  __document_status__: "Active",
  name: "Loopar Api Reference",
  module: "loopar-webpage",
  doc_structure: [
    {
      element: MENU_CONTENT,
      data: { key: "api_menu_content", id: "api_menu_content", name: "api_menu_content" },
      elements: [
        {
          element: MARKDOWN,
          data: {
            label: "Overview",
            key: "md_api_overview",
            id: "api-overview",
            name: "md_api_overview",
            value: `# API Reference

Complete reference for Loopar's server-side APIs.

---

## Core Objects

| Object | Description |
|--------|-------------|
| \`loopar\` | Global framework object |
| \`BaseDocument\` | Base class for Models |
| \`BaseController\` | Base class for Controllers |
| \`FieldsOf\` / \`LooparDocuments\` | Global types: a model's fields from its definition, and the entity → model map |

---

## Import Patterns

\`loopar\` is a **named export** on the server:

\`\`\`ts
// In a Model (<entity>.ts)
import { BaseDocument, loopar } from "loopar";

// In a Controller (<entity>-controller.ts)
import { BaseController, loopar } from "loopar";

// In any server file
import { loopar } from "loopar";

// With filter operators
import { loopar, Op } from "loopar";
\`\`\`

Import the framework without file extensions (\`loopar\`, \`loopar/core/...\`, \`loopar/testing\`); between your own server files use relative imports **with** their real extension (\`./invoices.ts\`) — Bun runs the \`.ts\` as written.

> On the **client** (\`.tsx\` files) \`loopar\` resolves to the browser runtime, which also exposes \`loopar\` as a named export: \`import { loopar } from "loopar";\`

---

## Quick Reference

### Document Operations
\`\`\`ts
const doc = await loopar.getDocument("Entity", "name");   // typed with the entity's model
const doc = await loopar.newDocument("Entity");
await doc.save();
await doc.delete();
const list = await loopar.getList("Entity", { filters: { status: "Active" } });
const api = await loopar.api("Entity");                   // functions of <entity>.api.ts
\`\`\`

### Database Queries
\`\`\`ts
const all = await loopar.db.getAll("Entity", fields, filter);
const count = await loopar.db.count("Entity", filters);
const value = await loopar.db.getValue("Entity", "name", "field");
\`\`\`

### Utilities
\`\`\`ts
const user = loopar.currentUser;           // logged-in user (or null)
const settings = await loopar.getSettings();
await loopar.mail.send({ to, subject, html });
\`\`\``,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "loopar",
            key: "md_api_loopar",
            id: "api-loopar",
            name: "md_api_loopar",
            value: `# loopar (Global Object)

The main framework object available throughout the server-side code.

\`\`\`ts
import { loopar } from "loopar";
\`\`\`

---

## Document Methods

### loopar.getDocument(entity, name, data?, options?)

Retrieve an existing document by name.

\`\`\`ts
const customer = await loopar.getDocument("Customer", "CUST-0001");

// Access fields
console.log(customer.email);
console.log(customer.status);

// Call model methods
const fullName = customer.getFullName();

// Return null instead of throwing when missing
const maybe = await loopar.getDocument("Customer", "CUST-0001", null, { ifNotFound: null });
\`\`\`

| Parameter | Type | Description |
|-----------|------|-------------|
| \`entity\` | string | Entity name |
| \`name\` | string | Document name/ID |
| \`data\` | object | Values to merge onto the loaded document (optional) |
| \`options\` | object | \`{ ifNotFound: "throw" \\| null }\` — default throws a 404 |

**Returns:** Document instance. With a literal entity name the result is typed as that entity's model (every model registers itself in \`LooparDocuments\`): \`loopar.getDocument("Customer", …)\` gives a \`Customer\`, with its fields and methods. A name known only at runtime gives a loose document.

---

### loopar.newDocument(entity, data?)

Create a new document instance.

\`\`\`ts
// Create empty
const customer = await loopar.newDocument("Customer");
customer.customer_name = "John Doe";
customer.email = "john@example.com";
await customer.save();

// Create with initial data
const task = await loopar.newDocument("Task", {
  title: "New Task",
  status: "Open",
  priority: "High"
});
await task.save();
\`\`\`

| Parameter | Type | Description |
|-----------|------|-------------|
| \`entity\` | string | Entity name |
| \`data\` | object | Initial field values (optional) |

**Returns:** New document instance (unsaved), typed like \`getDocument()\`

---

### loopar.deleteDocument(entity, name, options?)

Delete a document by name.

\`\`\`ts
await loopar.deleteDocument("Customer", "CUST-0001");

// Hard-delete even if other documents reference it
await loopar.deleteDocument("Customer", "CUST-0001", { force: true, sofDelete: false });
\`\`\`

| Option | Default | Description |
|--------|---------|-------------|
| \`sofDelete\` | \`true\` | Soft delete (mark as deleted) instead of removing the row |
| \`force\` | \`false\` | Skip the connected-documents guard |
| \`ifNotFound\` | \`null\` | What to do when the document doesn't exist |

---

### loopar.getList(entity, options?)

Paginated list of documents (what the desk list views use).

\`\`\`ts
const list = await loopar.getList("Task", {
  fields: ["name", "title", "status"],
  filters: { status: "Open" },
  q: { title: "urgent" },   // per-field search terms
  rowsOnly: false
});

// list.rows, list.pagination { page, pageSize, totalRecords, totalPages }
\`\`\`

---

### loopar.api(entity)

What an entity offers **other apps**: the exports of \`<entity>.api.ts\` in the entity's own folder.

\`\`\`ts
// apps/erp/modules/crm/entities/customer/customer.api.ts
export async function createCustomer(data) { /* ... */ }

// any other app
const { createCustomer } = await loopar.api("Customer");
\`\`\`

The entity is found by name, like \`getDocument()\` — the caller never knows which app or module holds it. Only entities of apps installed in the workspace answer (404 otherwise, or when the entity has no \`.api.ts\`). A record's own behaviour stays on its model; the api holds what works without one.

---

## User & Session

### loopar.currentUser

The authenticated user for the current request (or \`null\`).

\`\`\`ts
const user = loopar.currentUser;

if (user) {
  console.log(user.name, user.email, user.user_type);
}
\`\`\`

### loopar.auth

Auth helpers live on \`loopar.auth\`, not on \`loopar\` directly:

\`\`\`ts
const user = await loopar.auth.getUser("user@example.com");
const isDisabled = await loopar.auth.disabledUser(userId);
\`\`\`

### loopar.session

A key/value store bound to the visitor's session — **not** a user object.

\`\`\`ts
loopar.session.set("myKey", value);
loopar.session.get("myKey");
loopar.session.remove("myKey");
\`\`\`

List state does **not** live in the session: filters and page come from the request URL.

\`\`\`ts
loopar.getQ("Customer");     // { status: "Active" } from /desk/Customer/list?status=Active
loopar.getPage("Customer");  // 2 from ?page=2
\`\`\`

Both only answer for the entity the request targets — any other list read in the same request starts clean on page 1.

---

## Configuration

### loopar.getSettings()

Access system settings (cached after the first call).

\`\`\`ts
// System settings document
const settings = await loopar.getSettings();

// Database connection config (sites/<tenant>/config/db.config.json)
const dbConfig = loopar.getDbConfig();
\`\`\`

---

## Utilities

### loopar.mail.send(options)

Send an email through the built-in email service (\`loopar.mail\`).

\`\`\`ts
await loopar.mail.send({
  to: "customer@example.com",
  subject: "Welcome!",
  html: "<h1>Welcome to our platform</h1>",
  // Optional
  from: "noreply@yoursite.com",
  cc: ["manager@yoursite.com"],
  attachments: [{ filename: "doc.pdf", path: "/path/to/doc.pdf" }]
});
\`\`\`

| Option | Type | Description |
|--------|------|-------------|
| \`to\` | string/array | Recipient(s) |
| \`subject\` | string | Email subject |
| \`html\` | string | HTML body |
| \`from\` | string | Sender (optional) |
| \`cc\` | array | CC recipients |
| \`bcc\` | array | BCC recipients |
| \`attachments\` | array | File attachments |

---

### loopar.throw(error, redirect?)

Abort the current action with an error. Pass a **string** for a generic 400, or an **object** with \`code\` to control the HTTP status. The optional second argument is a **redirect URL** (used for auth/session failures), not a status code.

\`\`\`ts
if (!customer) {
  loopar.throw({ code: 404, message: "Customer not found" });
}

if (!hasPermission) {
  loopar.throw({ code: 403, message: "Access denied" });
}

// String → HTTP 400
loopar.throw("Invalid data");

// With redirect (forces the client back to login)
loopar.throw("Session expired", "/auth/login");
\`\`\`

---

### loopar.hook(entity, event, callback)

Subscribe to persistence events for an entity — fired at the ORM layer for **any** write (including \`loopar.db.setValue\`-style updates from the document layer).

\`\`\`ts
loopar.hook("Customer", "afterCreate", async (data) => {
  await loopar.mail.send({ to: data.email, subject: "Welcome!", html: "..." });
});
\`\`\`

Valid events: \`beforeSave\`, \`beforeCreate\`, \`beforeUpdate\`, \`beforeDelete\`, \`afterSave\`, \`afterCreate\`, \`afterUpdate\`, \`afterDelete\` (\`beforeSave\`/\`afterSave\` are shorthand for create + update).

---

### loopar.emit(event, payload?)

Broadcast a realtime event to connected clients (Socket.IO, tenant-scoped).

\`\`\`ts
loopar.emit("orders:created", { name: order.name });
\`\`\``,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "loopar.db",
            key: "md_api_db",
            id: "api-db",
            name: "md_api_db",
            value: `# loopar.db (Database API)

\`loopar.db\` is the framework's data layer — a Knex-powered query engine that works across MySQL/MariaDB, PostgreSQL, SQLite, SQL Server and Oracle.

\`\`\`ts
import { loopar } from "loopar";

const results = await loopar.db.getAll("Customer");
\`\`\`

---

## Query Methods

### loopar.db.getList(document, fields?, filter?, options?)

Get a paginated list of records.

\`\`\`ts
// All fields, current page
const page = await loopar.db.getList("Customer");

// Selected fields + filter
const active = await loopar.db.getList(
  "Customer",
  ["name", "email", "status"],
  { status: "Active" }
);
\`\`\`

Pagination is controlled by \`loopar.db.pagination\` and \`loopar.db.setPage(n)\`.

---

### loopar.db.getAll(document, fields?, filter?)

Same as \`getList\`, but returns **every** matching row (no pagination).

\`\`\`ts
const customers = await loopar.db.getAll(
  "Customer",
  ["name", "email"],
  { status: "Active" }
);
\`\`\`

| Parameter | Type | Description |
|-----------|------|-------------|
| \`document\` | string | Entity name |
| \`fields\` | array | Fields to return (default \`["*"]\`) |
| \`filter\` | object | WHERE conditions |

---

### loopar.db.getRow(document, filter)

Get a single raw row matching a filter, or \`null\`.

\`\`\`ts
const row = await loopar.db.getRow("Customer", { email: "john@example.com" });
\`\`\`

---

### loopar.db.getValue(document, name, field)

Get one field value from a document.

\`\`\`ts
const email = await loopar.db.getValue("Customer", "CUST-0001", "email");
\`\`\`

---

### loopar.db.count(document, filter)

Count records matching a filter.

\`\`\`ts
const active = await loopar.db.count("Customer", { status: "Active" });
\`\`\`

---

### loopar.db.hasEntity(constructor, document) / loopar.db.hasTable(name)

Check whether an entity record or a physical table exists.

\`\`\`ts
const exists = await loopar.db.hasTable("Customer");
\`\`\`

---

## Filter Conditions

Filters are plain objects. For operators, import \`Op\` from \`loopar\`:

\`\`\`ts
import { loopar, Op } from "loopar";

// Exact match (AND between keys)
{ status: "Active", priority: "High" }

// Operators
{ amount: { [Op.gt]: 1000 } }
{ created_at: { [Op.gte]: "2024-01-01" } }
{ name: { [Op.like]: "%john%" } }
{ status: { [Op.in]: ["Open", "In Progress"] } }
\`\`\`

---

## Modify Methods

### loopar.db.setValue(document, name, field, value)

Update a single field directly.

\`\`\`ts
await loopar.db.setValue("Customer", "CUST-0001", "status", "VIP");
\`\`\`

> **Note:** This bypasses model hooks. Use \`doc.save()\` for the full lifecycle.

---

### loopar.db.insertRow / updateRow / deleteRow / deleteWhere

Low-level row operations used by the document layer. In application code, prefer \`doc.save()\` and \`doc.delete()\`.

\`\`\`ts
await loopar.db.deleteWhere("Log", { created_at: { [Op.lt]: "2024-01-01" } });
\`\`\`

---

## Raw SQL

### loopar.db.raw(sql, replacements?)

Run a parameterized raw query.

\`\`\`ts
const stats = await loopar.db.raw(\`
  SELECT project, COUNT(*) AS task_count
  FROM Task
  WHERE created_at > ?
  GROUP BY project
\`, ["2024-01-01"]);
\`\`\`

> **Warning:** Always use \`?\` placeholders with the \`replacements\` array to prevent SQL injection.

---

## Transactions

\`\`\`ts
await loopar.db.beginTransaction();
try {
  const order = await loopar.newDocument("Order", { customer: "CUST-0001" });
  await order.save();
  await loopar.db.endTransaction();   // commit
} catch (e) {
  await loopar.db.safeRollback();
  throw e;
}
\`\`\`

| Method | Description |
|--------|-------------|
| \`beginTransaction()\` | Start a transaction |
| \`endTransaction()\` | Commit the transaction |
| \`safeRollback()\` | Roll back safely |`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "BaseDocument",
            key: "md_api_basedocument",
            id: "api-basedocument",
            name: "md_api_basedocument",
            value: `# BaseDocument

Base class for all Models. Extend this to add custom logic to your entities.

\`\`\`ts
// customer.ts (MODEL) — the designer writes this file when the entity is saved
import { BaseDocument } from "loopar";
import type definition from "./customer.def.ts";

export default interface Customer extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], Customer> {} }

export default class Customer extends BaseDocument {}
\`\`\`

The two declaration lines are the same in every model: \`FieldsOf\` gives the class the fields of its definition, typed by their format (numbers are \`number | string\`, a \`select\` is the union of its options, a \`checkbox\` a flag), plus a \`get<Field>\` property per field holding the field object (\`this.getCustomerName\`). The \`LooparDocuments\` line registers it under the entity's name so \`getDocument("Customer")\` is typed. A property that is not a field is declared in the class with \`declare\` (\`declare __ACTOR__?: string;\`) — never as a plain class field, which would reset what the base constructor set.

---

## Instance Properties

### Field Values

Access and set field values directly.

\`\`\`ts
// Read fields
const name = this.customer_name;
const email = this.email;
const status = this.status;

// Set fields
this.status = "Active";
this.total = Number(this.subtotal) + Number(this.tax);   // numeric fields read as number | string
\`\`\`

Their types come from the definition: a typo in a field name, or a value that isn't one of a \`select\`'s options, is a type error (\`bun run check\`).

\`\`\`ts
\`\`\`

---

### this.name

The document's unique identifier.

\`\`\`ts
console.log(this.name); // "CUST-0001"
\`\`\`

---

### this.__IS_NEW__

Whether this is a new (unsaved) document.

\`\`\`ts
async beforeSave() {
  if (this.__IS_NEW__) {
    this.status = this.status || "Draft";
  }
}
\`\`\`

---

### Current user

Models don't carry a session object — use the global:

\`\`\`ts
import { loopar } from "loopar";

async beforeSave() {
  this.approved_by = loopar.currentUser?.name;
}
\`\`\`

---

## Instance Methods

### this.save(options?)

Save the document to database (insert when new, update otherwise). Child tables, file uploads and the owning app's version bump are handled automatically.

\`\`\`ts
// Simple save
await this.save();

// Skip validation
await this.save({ validate: false });

// Force re-writing child table rows (used by installers)
await this.save({ forceChildren: true });

// Write over whatever is stored, skipping the version check
await this.save({ overwrite: true });
\`\`\`

**Execution order:** formulas → \`beforeSave()\` → formulas again → field write policy → \`validate()\` (unless \`validate: false\`) → naming series → one transaction (INSERT/UPDATE + child tables) → file uploads → \`afterSave()\`

An update applies only over the version of the record it was read from (\`__version__\`): if someone saved it in between, the save is refused instead of overwriting their change.

---

### this.delete(options?)

Delete the document. Fails with a validation error if other documents reference it, unless \`force\` is set.

\`\`\`ts
await this.delete();

await this.delete({ force: true, sofDelete: false }); // hard delete
\`\`\`

**Triggers:** connected-documents guard → DB delete → \`afterDelete()\`

---

### this.values() / this.rawValues()

Get the document's data as a plain object (\`values()\` resolves formatted/computed values; \`rawValues()\` returns stored values).

\`\`\`ts
const data = await this.values();
// { name: "CUST-0001", customer_name: "John", email: "john@...", ... }
\`\`\`

---

## Lifecycle Hooks

Override these methods to add custom logic. These are the hooks the document layer actually calls:

| Hook | When |
|------|------|
| \`onLoad()\` | After the document is loaded |
| \`beforeSave()\` | Before any save (insert OR update) |
| \`validate()\` | During save, unless \`save({ validate: false })\` |
| \`afterSave()\` | After any save (insert OR update) |
| \`afterDelete()\` | After a delete |

> There are **no** \`beforeInsert\`/\`afterInsert\`/\`beforeUpdate\`/\`afterUpdate\`/\`beforeDelete\` methods on the model. For create/update/delete granularity, subscribe with \`loopar.hook(entity, event, callback)\` (events: \`beforeCreate\`, \`afterCreate\`, \`beforeUpdate\`, \`afterUpdate\`, \`beforeDelete\`, \`afterDelete\`) or branch on \`this.__IS_NEW__\` inside \`beforeSave()\`/\`afterSave()\`.

### async beforeSave()

\`\`\`ts
async beforeSave() {
  // Calculate totals
  this.total = Number(this.subtotal) + Number(this.tax) - Number(this.discount);

  // Update full name
  this.full_name = \`\${this.first_name} \${this.last_name}\`;

  if (this.__IS_NEW__) {
    this.status = this.status || "Draft";
  }
}
\`\`\`

---

### async validate()

Validate before any save operation. The base implementation validates every field against the entity metadata (required, unique, format...) — call \`super.validate()\` to keep it.

\`\`\`ts
async validate() {
  await super.validate();

  if (Number(this.amount) < 0) {
    loopar.throw("Amount cannot be negative");
  }

  // Check for duplicates
  const existing = await loopar.db.getRow("Customer", { email: this.email });
  if (existing && existing.name !== this.name) {
    loopar.throw("Email already exists");
  }
}
\`\`\`

---

### async afterSave()

\`\`\`ts
async afterSave() {
  if (this.__IS_NEW__) {
    // Send welcome email on first save
    await loopar.mail.send({
      to: this.email,
      subject: "Welcome!",
      html: \`Hello \${this.customer_name}!\`
    });
  }
}
\`\`\`

---

### async afterDelete()

\`\`\`ts
async afterDelete() {
  console.log(\`Customer \${this.name} deleted\`);
}
\`\`\`

---

## ORM-level hooks (any entity, from anywhere)

\`\`\`ts
import { loopar } from "loopar";

loopar.hook("Order", "afterCreate", async (data) => {
  await loopar.newDocument("Notification", {
    title: \`New order \${data.name}\`
  }).then(n => n.save());
});
\`\`\``,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "BaseController",
            key: "md_api_basecontroller",
            id: "api-basecontroller",
            name: "md_api_basecontroller",
            value: `# BaseController

Base class for Controllers. Only methods prefixed with \`action\` (or \`publicAction\`) are accessible via URL.

\`\`\`ts
// customer-controller.ts (CONTROLLER) — written by the designer, you add the actions
import { BaseController, loopar } from "loopar";

export default class CustomerController extends BaseController {

  // GET/POST /api/Customer/stats
  async actionStats() {
    return { total: await loopar.db.count("Customer", {}) };
  }
}
\`\`\`

The designer picks the base class from what the definition is:

| Definition | Controller extends |
|------------|--------------------|
| Entity (document) | \`BaseController\` |
| Single | \`SingleController\` |
| Page / Form / View / Report | \`PageController\` / \`FormController\` / \`ViewController\` / \`ReportController\` |
| Dashboard (of an app) / Print Format | \`DashboardController\` / \`PrintFormatController\` |
| Contact Form | \`BaseContactFormController\` |
| Child entity | — no controller: its rows are reached through the parent |

---

## URL Routing

The URL segment is the **literal method name without its prefix** — only the first letter is case-insensitive. There is no kebab-case conversion.

| Method Name | URL | Access |
|-------------|-----|--------|
| \`actionView\` | \`/api/Entity/view?name=X\` | Logged-in + permission |
| \`actionCreate\` | \`/api/Entity/create\` | Logged-in + permission |
| \`actionStats\` | \`/api/Entity/stats\` | Logged-in + permission |
| \`actionSendEmail\` | \`/api/Entity/sendEmail\` | Logged-in + permission |
| \`publicActionTrack\` | \`/api/Entity/track\` | Public (no auth) |
| \`helperMethod\` | — | NOT accessible |

**Naming:** \`actionMyAction\` → \`/api/Entity/myAction\`. When both exist, \`publicActionX\` takes precedence over \`actionX\` for the URL segment \`x\`.

The same controller serves every workspace: \`/desk/Entity/action\` renders the desk UI, \`/api/Entity/action\` returns JSON.

---

## Instance Properties

### this.data

Request data (POST body, including multipart fields and files).

\`\`\`ts
async actionCreate() {
  const { name, email, status } = this.data;

  const customer = await loopar.newDocument("Customer", {
    customer_name: name,
    email,
    status
  });
  await customer.save();

  return this.success("Customer created", { name: customer.name });
}
\`\`\`

---

### this.query

Query-string parameters. Query params are also spread onto the controller instance (e.g. \`?name=X\` sets \`this.name\`).

\`\`\`ts
async actionView() {
  const name = this.query.name;   // same as this.name
  const document = await loopar.getDocument(this.document, name);
  return await this.render(document);
}
\`\`\`

---

### this.document / this.action

The entity name and action resolved from the URL (\`/{workspace}/{document}/{action}\`).

---

### this.req / this.res

The underlying request and response (Loopar's HTTP layer on Bun, Express-style API: \`req.query\`, \`req.body\`, \`res.json()\`…).

\`\`\`ts
async actionExport() {
  this.res.setHeader("Content-Type", "text/csv");
  this.res.setHeader("Content-Disposition", "attachment; filename=customers.csv");
  return csvString;
}
\`\`\`

---

### Current user

\`\`\`ts
import { loopar } from "loopar";

async actionProfile() {
  const user = loopar.currentUser;

  if (!user) {
    loopar.throw({ code: 401, message: "Not authenticated" });
  }

  return await loopar.getDocument("User", user.name);
}
\`\`\`

---

## Response Helpers

| Helper | Result |
|--------|--------|
| \`this.success(message, extra?)\` | \`{ status: 200, success: true, message, ...extra, notify }\` |
| \`this.error(message, extra?, status?)\` | \`{ status, code, title, message, ...extra, notify }\` |
| \`this.redirect(url)\` | Client-side redirect |
| \`this.render(meta)\` | Render a page (non-API workspaces) |
| \`this.notFound({...})\` | 404 payload/page |

Pass \`notify: false\` in \`extra\` to suppress the toast.

---

## Built-in Actions

Every entity controller inherits these from \`BaseController\`:

| Action | URL | Description |
|--------|-----|-------------|
| \`list\` | \`/api/Entity/list\` | Paginated rows (default action) |
| \`view\` | \`/api/Entity/view?name=X\` | Single document |
| \`create\` | \`/api/Entity/create\` | New document (POST data = fields) |
| \`update\` | \`/api/Entity/update?name=X\` | Save changes (POST data = fields) |
| \`delete\` | \`/api/Entity/delete?name=X\` | Delete document |
| \`bulkDelete\` | \`/api/Entity/bulkDelete\` | Delete many (\`names\` in body) |
| \`search\` | \`/api/Entity/search\` | Select/autocomplete search |

---

## Action Examples

### Query Action

\`\`\`ts
// GET /api/Customer/topCustomers?status=Active
async actionTopCustomers() {
  const { status } = this.query;

  const filters = {};
  if (status) filters.status = status;

  const customers = await loopar.db.getAll("Customer", ["name", "email"], filters);
  return { customers };
}
\`\`\`

---

### Action with Document

\`\`\`ts
// POST /api/Customer/upgradeToVip  (body: { name: "CUST-0001" })
async actionUpgradeToVip() {
  const { name } = this.data;

  if (!name) {
    loopar.throw("Customer name required");
  }

  const customer = await loopar.getDocument("Customer", name);
  customer.status = "VIP";
  await customer.save();

  return this.success(\`\${customer.customer_name} is now VIP\`);
}
\`\`\`

---

### Stats/Aggregation Action

\`\`\`ts
// GET /api/Task/dashboard
async actionDashboard() {
  const user = loopar.currentUser?.name;

  const [open, inProgress, completed] = await Promise.all([
    loopar.db.count("Task", { status: "Open", assigned_to: user }),
    loopar.db.count("Task", { status: "In Progress", assigned_to: user }),
    loopar.db.count("Task", { status: "Completed", assigned_to: user }),
  ]);

  return { open, inProgress, completed, total: open + inProgress + completed };
}
\`\`\`

---

### Public Action (no auth)

\`\`\`ts
// POST /api/Contact Message/submit — reachable without login
async publicActionSubmit() {
  const message = await loopar.newDocument("Contact Message", this.data);
  await message.save();
  return this.success("Thanks! We'll get back to you.");
}
\`\`\`

> \`publicAction*\` methods skip the login, permission and CSRF checks — validate their input carefully.

---

## Error Handling

\`\`\`ts
async actionRiskyOperation() {
  try {
    await this.performOperation();
    return this.success("Done");
  } catch (error) {
    console.error(error);
    loopar.throw({ code: 500, message: error.message });
  }
}
\`\`\`

---

## Declaring exposure

Static class fields fine-tune which actions are available:

\`\`\`ts
export default class TaskController extends BaseController {
  // Extra inherited actions to enable on this entity's views
  static enabledActions = ["archive"];
}
\`\`\``,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "REST API",
            key: "md_api_rest",
            id: "api-rest",
            name: "md_api_rest",
            value: `# HTTP API

Every entity controller is reachable over HTTP. The URL follows one convention everywhere:

\`\`\`
/{workspace}/{Entity}/{action}
\`\`\`

| Workspace | Purpose | Auth |
|-----------|---------|------|
| \`web\` (no prefix) | Public website pages | None |
| \`desk\` | Admin UI | Login + CSRF, desk users only |
| \`api\` | JSON surface | Login + CSRF (except \`publicAction*\`) |
| \`portal\` | Authenticated end-user app | Login + CSRF |
| \`auth\` | Login/register/recovery | — |

> **The action comes from the URL path, not from the HTTP verb.** \`GET\` and \`POST\` both dispatch the same action; use \`POST\` when sending data (body fields become \`this.data\`).

---

## Calling Built-in Actions

\`\`\`bash
# List (paginated)
GET /api/Customer/list

# Single document
GET /api/Customer/view?name=CUST-0001

# Create (POST fields as JSON or form-data)
POST /api/Customer/create
Content-Type: application/json

{ "customer_name": "New Customer", "email": "new@example.com", "status": "Lead" }

# Update
POST /api/Customer/update?name=CUST-0001
Content-Type: application/json

{ "status": "VIP" }

# Delete
POST /api/Customer/delete?name=CUST-0001

# Bulk delete
POST /api/Customer/bulkDelete
{ "names": ["CUST-0001", "CUST-0002"] }
\`\`\`

### List pagination & filters

List state lives in the URL: every query parameter that is a field of the entity is a filter, and \`page\` picks the page. Values are read as strings, so \`00123\` stays \`00123\`.

\`\`\`bash
GET /api/Customer/list?status=Active&city=Boston&page=2
\`\`\`

The same URL under \`/desk\` opens the list already filtered — share or bookmark it as-is. With an active workflow, \`?board=<state>&page=N\` returns one Kanban column.

**List response:**

\`\`\`json
{
  "labels": ["Name", "Email", "Status"],
  "fields": ["name", "email", "status"],
  "rows": [
    { "id": 1, "name": "CUST-0001", "email": "john@...", "status": "Active" }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "totalRecords": 150,
    "totalPages": 15,
    "sortBy": "id",
    "sortOrder": "asc"
  },
  "q": { "status": "Active" }
}
\`\`\`

> For programmatic queries with full control (fields, filters, ordering, limits), write a custom action that calls \`loopar.getList()\` or \`loopar.db.getAll()\` — that's the intended pattern.

---

## Custom Actions

A controller method becomes a URL with its prefix stripped — **no kebab-case conversion**, the segment is the literal method suffix:

\`\`\`ts
async actionStats() { ... }         // GET/POST /api/Customer/stats
async actionMarkComplete() { ... }  // GET/POST /api/Task/markComplete
async publicActionTrack() { ... }   // GET/POST /api/Page View/track — public
\`\`\`

\`\`\`bash
# GET action
GET /api/Customer/stats

# POST action with data
POST /api/Task/markComplete
Content-Type: application/json

{ "name": "TASK-0001" }
\`\`\`

---

## Success & Error Responses

Actions returning via \`this.success()\`:

\`\`\`json
{
  "status": 200,
  "success": true,
  "message": "Customer CUST-0001 saved successfully",
  "name": "CUST-0001",
  "notify": { "type": "success", "message": "..." }
}
\`\`\`

Errors (thrown with \`loopar.throw\` or returned via \`this.error()\`):

\`\`\`json
{
  "status": 404,
  "code": 404,
  "title": "Not Found",
  "message": "Customer not found"
}
\`\`\`

The HTTP status code mirrors the payload's \`status\`/\`code\` (clamped to 100–599).

| Status | Meaning |
|--------|--------|
| \`400\` | Bad request / Validation error |
| \`401\` | Authentication required |
| \`403\` | Permission denied / Invalid CSRF |
| \`404\` | Document or action not found |
| \`500\` | Server error |

---

## Authentication

The \`/api\` workspace uses **cookie-based sessions**, not bearer tokens:

1. Log in via \`POST /auth/login\` — the server sets an httpOnly JWT cookie (\`loopar_token_<tenant>\`) and a readable \`csrf-token\` cookie.
2. Send the cookies with every request.
3. For non-GET requests, echo the CSRF cookie in the \`x-csrf-token\` header (double-submit).

\`\`\`bash
# 1. Login (saves cookies)
curl -c cookies.txt -X POST http://dev.localhost/auth/login \\
  -d "email=admin@example.com&password=secret"

# 2. Authenticated call with CSRF header
CSRF=$(grep csrf-token cookies.txt | awk '{print $7}')
curl -b cookies.txt -H "x-csrf-token: $CSRF" \\
  -X POST http://dev.localhost/api/Customer/update?name=CUST-0001 \\
  -H "Content-Type: application/json" \\
  -d '{"status": "VIP"}'
\`\`\`

Actions declared as \`publicAction*\` skip login and CSRF entirely — that's the mechanism for webhooks and public endpoints.`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "Client Hooks",
            key: "md_api_client",
            id: "api-client",
            name: "md_api_client",
            value: `# Client-Side API

Utilities for client-side code (\`.tsx\` files inside an entity's \`client/\` folder).

---

## Entries and views

The server decides which **entry** opens a document (\`Document.entry\`): \`form\`, \`view\`, \`report\`, \`list\`, \`page\`, \`web\`, \`auth\`, \`installer\`. Each entry mounts its providers and a default layout, so an entity works with no client file at all.

A client file is an optional **view**: a React function with no props, named \`client/<entity>-<kind>.tsx\`, that adds behavior through hooks and paints the entry's layout.

\`\`\`tsx
// client/task-form.tsx
import { useDocument } from "@loopar/document";
import { useForm, useFormEvents, FormLayout } from "@loopar/form";
import { loopar } from "loopar";
import type definition from "../task.def.ts";

export const config = { hasHistory: false };      // static flags of the entry

export default function TaskForm() {
  const { Document } = useDocument();
  const { getValue, setValue } = useForm<typeof definition>();

  useFormEvents({ afterSave: (r) => loopar.notify(\`Saved \${r.name}\`) });

  return <FormLayout sidebar={<Notes />} />;
}
\`\`\`

Only flags? \`export const config = {...}; export { DefaultView as default } from "@loopar/document";\`

| Import | Available in | Exports |
|--------|--------------|---------|
| \`@loopar/document\` | every entry | \`useDocument\`, \`useViewOptions\`, \`useActions\`, \`useHandlers\`, \`useDocumentConfig\`, \`useFieldEvent\`, \`useFieldMeta\`, \`DefaultView\`, \`Layout\` |
| \`@loopar/form\` | form, view, report, installer, auth | \`useForm\`, \`useFormEvents\`, \`FormLayout\`, \`ReportLayout\`, \`BareLayout\` |
| \`@loopar/list\` | list | \`useList\`, \`ListLayout\` |
| \`@loopar/page\` | page, web | \`PageLayout\`, \`WebLayout\` |

---

## useDocument()

\`\`\`tsx
const { ctrl, Document, name, entity, inModal, onClose, sidebarOpen, handleSetSidebarOpen } = useDocument();
\`\`\`

| Property | Description |
|----------|-------------|
| \`Document\` | Document payload (entity, data, structure, meta) |
| \`name\` / \`entity\` | Document name and entity name |
| \`ctrl\` | The controller instance (\`docRef\` is an alias) |
| \`inModal\` / \`onClose\` | When the document opened inside a modal |
| \`sidebarOpen\` / \`handleSetSidebarOpen\` | Sidebar state |

---

## useForm()

Form entries wrap react-hook-form. \`useForm()\` returns the form API bound to the controller. Give it the entity's definition and field names and values are type-checked — the same \`.def.ts\` the server builds the model from:

\`\`\`tsx
import type definition from "../invoice.def.ts";

const { getValue, setValue } = useForm<typeof definition>();
getValue("status");               // "Draft" | "Sent" | …  — the select's options
setValue("statsu", "Sent");       // type error: no such field
\`\`\`

The definition import is type-only (\`import type\`): nothing of the server reaches the browser bundle. Without the generic the hooks stay untyped. An extension's form also takes the extended entity's fields as \`<extends_field>__<field>\`.

| Method | Description |
|--------|-------------|
| \`getValue(field)\` / \`setValue(field, value)\` | Read / write a field (marks the form dirty) |
| \`getFormValues()\` | Every writable field |
| \`setError(field, { message })\` | Show a field error |
| \`save(options?)\` | Submit through the document's action (insert/update) |
| \`send({ action, document?, query?, extra? })\` | Submit to any controller action |
| \`validate()\` · \`hasChanges()\` · \`checkChanges()\` | What \`send\` runs before the request |
| \`form\` | The react-hook-form instance |

\`\`\`tsx
const { setValue, save } = useForm<typeof definition>();
setValue("status", "Completed");
save();
\`\`\`

---

## useFormEvents({ ... })

The client lifecycle of every \`send()\` — a \`save()\` or a custom action — in order:

\`\`\`
validate()      built-in field validation → \`validate\` listeners → dialog + field errors, stops
checkChanges()  unless notRequireChanges                        → "No changes to save", stops
beforeSend      (values, ctrl, { action })  return false → stops
beforeSave      same, only from save()
── request ──
success:  form reset → afterSend → afterSave
error:    sendError → saveError → error dialog if nobody handled it
\`\`\`

| Event | Signature | Return |
|-------|-----------|--------|
| \`validate\` | \`(values, ctrl)\` | \`"msg"\` · \`{ field, message }\` · array · nothing = ok |
| \`beforeSend\` / \`beforeSave\` | \`(values, ctrl, { action })\` | \`false\` cancels |
| \`afterSend\` / \`afterSave\` | \`(response, ctrl, { action })\` | — |
| \`sendError\` / \`saveError\` | \`(error, ctrl, { action })\` | — |

\`\`\`tsx
useFormEvents({
  validate: ({ start, end }) => start > end && { field: "end", message: "End before start" },
  beforeSave: (values) => values.total > 0 || (loopar.notify("Empty order", "warning"), false),
  afterSave: (r) => loopar.navigate(\`/desk/order/\${r.name}/update\`),
});
\`\`\`

Listeners live while the view is mounted; inline objects are fine.

---

## Actions, handlers and field events

\`\`\`tsx
import { useActions, useHandlers, useFieldEvent, useDocumentConfig } from "@loopar/document";

useActions({ export: <Button onClick={exportCsv}>Export</Button> });   // AppBar buttons
useHandlers({ approve: (ctrl) => ctrl.send({ action: "approve" }) });  // JSON buttons: data.action = "approve"
useFieldEvent<typeof definition>("customer", "change", (e, ctrl) => ctrl.setValue("discount", 0));   // field name checked
useDocumentConfig({ hasSidebar: false });                              // runtime view flags
\`\`\`

Layout props do the same declaratively: \`<FormLayout actions={{...}} slots={{ totals: () => <Totals/> }} sidebar={...} />\`, \`<ListLayout columns={[...]} gridTemplate={...} />\`.

---

## config and overrides

\`export const config\` carries the entry's static options: view flags (\`canUpdate\`, \`hasSidebar\`, \`hasHeader\`, \`hasHistory\`, \`hasSearchForm\`...), controller options (\`controller\`, \`notRequireChanges\`, \`restoreScroll\`, \`mapDocument\`) and \`overrides\` — methods assigned on the controller instance, the functional way to override a class method:

\`\`\`tsx
export const config = {
  notRequireChanges: true,
  overrides: {
    getFormValues() {          // \`this\` is the controller
      return { user_name: this.getValue("user_name"), password: this.getValue("password") };
    },
  },
};
\`\`\`

Prefer events and handlers; override only when the built-in behavior must be replaced.

---

## The client \`loopar\` object

\`\`\`tsx
import { loopar } from "loopar";
\`\`\`

### loopar.call(Document, action, options?)

**The** request method — RPC in the literal sense: invoke a controller action as if it were a local function. The URL is always \`POST /{Document}/{action}\`, no matter which workspace you are browsing (the browsing context travels in the signed \`X-Workspace-Token\` header):

\`\`\`tsx
// Simple call
const stats = await loopar.call("Customer", "stats");

// With data (JSON body)
const result = await loopar.call("Task", "markComplete", {
  body: { name: "TASK-0001" }
});

// Callback style — without callbacks it returns a Promise
loopar.call("Customer", "stats", { success: (r) => console.log(r) });
\`\`\`

Options: \`{ body, query, success, error, always, freeze }\`.

Non-public actions require session + permission + CSRF; an action is public only when its controller declares \`publicAction<Name>\`.

> There is no client-side \`api\`/\`rpc\` surface anymore — Loopar calling itself is always first-party. The \`/api/{Document}/{action}\` channel still exists on the server, but only for third parties (external integrations, webhooks, server-to-server).

### loopar.navigate(path)

\`\`\`tsx
loopar.navigate("/desk/Customer/list");
loopar.navigate(\`/desk/Customer/update?name=\${name}\`);
\`\`\`

### loopar.notify(message, type?)

\`\`\`tsx
loopar.notify("Saved!", "success");
loopar.notify("Something failed", "error");
\`\`\`

---

## UI Components

Loopar ships shadcn/ui components under the \`@cn\` alias, plus its own element components:

\`\`\`tsx
import { Button } from "@cn/components/ui/button";
import { Badge } from "@cn/components/ui/badge";
import { cn } from "@cn/lib/utils";
import { Link } from "@link";
import { CheckCircle, AlertTriangle } from "lucide-react";
\`\`\`

---

## Example: Custom Form

\`\`\`tsx
// client/task-form.tsx
import { useActions } from "@loopar/document";
import { useForm, useFormEvents, FormLayout } from "@loopar/form";
import { Button } from "@cn/components/ui/button";
import { loopar } from "loopar";

export default function TaskForm() {
  const { setValue, save } = useForm();

  useActions({
    complete: (
      <Button onClick={() => {
        setValue("status", "Completed");
        setValue("completed_at", new Date().toISOString());
        save();
      }}>Mark complete</Button>
    ),
  });

  useFormEvents({ afterSave: () => loopar.notify("Task completed", "success") });

  return <FormLayout />;
}
\`\`\`
`,
          },
        },
      ],
      imageProps: {},
      style: {},
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"API Reference | Loopar Docs\",\"description\":\"Reference for the loopar object, loopar.db, BaseDocument, BaseController, the HTTP API and the client-side hooks and helpers.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

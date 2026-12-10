// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Loopar Data Integrity",
  module: "loopar-webpage",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "loopar_data_integrity_menu_content",
      element: MENU_CONTENT,
      data: {
        key: "loopar_data_integrity_menu_content",
        id: "loopar_data_integrity_menu_content",
        name: "loopar_data_integrity_menu_content",
      },
      elements: [
        {
          node: "integrity-overview",
          element: MARKDOWN,
          data: {
            label: "Overview",
            key: "integrity-overview",
            id: "integrity-overview",
            name: "integrity-overview",
            value: `# Data Integrity

Records point to each other through \`connection\` fields: an order to its customer, an invoice line to its item. Loopar keeps those references valid in three layers:

| Layer | What it does | Where |
|-------|--------------|-------|
| **Model validation** | Checks a form's links before saving and reports every problem at once (cascades, filters, virtual targets) | \`doc.save()\` |
| **ORM guard** | Refuses any write that breaks a link, whoever makes it — a form, a controller, a job, app code | \`loopar.db.insertRow / updateRow / deleteRow / deleteWhere\` |
| **Foreign keys** | The database itself refuses an orphan (PostgreSQL, MySQL/MariaDB) | the tables |

The model gives the friendly messages; the ORM is the guarantee; the foreign keys are the last net for anything that skips the ORM.

> **The database never deletes in cascade.** Every foreign key is \`RESTRICT\`. When deleting a record must also delete others, the framework does it one record at a time through each model, so their rules, hooks, history and caches run (see *Cascades*).

Lifecycle rules of submittable records (a submitted invoice can't be edited or deleted) live in the same pipeline — see [Submittable](/submittable).
`,
          },
        },
        {
          node: "integrity-links",
          element: MARKDOWN,
          data: {
            label: "Links",
            key: "integrity-links",
            id: "integrity-links",
            name: "integrity-links",
            value: `## What the ORM checks

**On create and update** — every value written to a \`connection\` field must name an existing record of the target entity:

- a record that was **soft-deleted** counts as missing;
- on an update only the connections that **changed** are checked;
- an **empty** connection is stored as \`NULL\` (not \`''\`); required connections keep \`''\` and are reported by the integrity check;
- on PostgreSQL/MySQL the target rows are read \`FOR SHARE\`: they can't be deleted until the write commits.

\`\`\`js
await loopar.db.insertRow("Order", { name: "ORD-1", customer: "Nobody" });
// ✗ The value Nobody for customer does not exist in Customer Entity
\`\`\`

**On delete** (soft or hard) — refused while any record still points to the row. The row is locked \`FOR UPDATE\` first, so a concurrent write that points to it either waits and fails, or commits first and is seen. The error lists the connected records with links:

> *Is not possible to delete Customer.ACME because it is connected to: 1: Order.ORD-1*

References are found in regular tables, in **singles** (Document Single Values), in **multiple** connections (JSON arrays) and in **child rows** (reported through their parent). A record pointing to itself doesn't hold itself back.

\`deleteWhere(entity, condition)\` checks **every** matching row, and Document History records one deletion per row.

### Names don't change

A record's \`name\` is its identity — every reference stores it. \`updateRow\` refuses a different \`name\`:

> *The name of Customer "ACME" can't be changed.*

Renaming *entities* (with their tables and references) is a separate operation: the **Rename** action of Entity and builders.

### Not covered

Raw SQL and direct query-builder writes (\`loopar.db.qx()(table).insert(...)\`) skip the ORM. The framework uses them on purpose (installer, backup restore, tenant migration, child-row cleanup). Code that must bypass the checks for a moment uses:

\`\`\`js
import { withoutReferenceChecks } from "loopar";
await withoutReferenceChecks(() => loopar.db.deleteRow("Customer", "ACME", { force: true }));
\`\`\`

\`doc.delete({ force: true })\` does the same (uninstalling an app). The checks are also off while an app installs.
`,
          },
        },
        {
          node: "integrity-cascades",
          element: MARKDOWN,
          data: {
            label: "Cascades",
            key: "integrity-cascades",
            id: "integrity-cascades",
            name: "integrity-cascades",
            value: `## Cascades through the models

When a record owns others, its model deletes them first — through their own documents — inside the same transaction:

\`\`\`js
import { BaseDocument, loopar, deleteRecords } from "loopar";

export default class Project extends BaseDocument {
  async delete(options = {}) {
    return await loopar.db.withTransaction(async () => {
      await deleteRecords("Project Note", { project: this.name }, options);  // each note's delete() runs
      return await super.delete(options);
    });
  }
}
\`\`\`

\`deleteRecords(entity, filter, options)\` loads each matching record and calls its \`delete(options)\`: its hooks, its own checks (a submitted record refuses) and Document History all run. If any of them refuses, the whole delete rolls back. Nothing happens when the entity isn't installed.

Built in:

| Deleting | Also deletes |
|----------|--------------|
| **Role** | its grants (\`Permission\` with relation Role) — a role created later with the same name doesn't inherit them. Users that still have the role hold the delete back. |
| **User** | its roles (\`User Role\`), grants, desk pins, list settings, saved views and notifications. Notifications it sent to others stay, without the sender. |
`,
          },
        },
        {
          node: "integrity-foreign-keys",
          element: MARKDOWN,
          data: {
            label: "Foreign Keys",
            key: "integrity-foreign-keys",
            id: "integrity-foreign-keys",
            name: "integrity-foreign-keys",
            value: `## Database foreign keys

On **PostgreSQL** and **MySQL/MariaDB** the framework also creates foreign keys (SQLite has none; the ORM checks still apply there):

| Key | From → to |
|-----|-----------|
| **link** | \`<entity>.<connection>\` → \`<target>.name\`, for simple (not multiple) connections between tables |
| **child** | \`<child>.parent_id\` → \`<parent>.id\`, for child entities used by a single parent entity |

Links to structure records — **Entity**, builders, **Module**, **App** — get none: the installer owns those and removes them in its own order.

All keys are \`ON DELETE RESTRICT ON UPDATE RESTRICT\` and named \`fk_<table>__<column>\`.

### Reconciled, not migrated

Nobody writes foreign keys by hand. \`syncForeignKeys\` compares the keys the entities declare with the \`fk_…\` keys the database has, drops what no longer matches and creates what is missing. It runs:

- at the end of every build — boot, saving an entity in the Designer, installing an app;
- after migrating a tenant to another engine (the keys are added once every record is in);
- on demand: \`yarn integrity <tenant> --sync\`.

Before creating a key, the column is prepared: \`''\` becomes \`NULL\`, a \`TEXT\` column becomes \`VARCHAR(255)\`, and the target gets \`UNIQUE(name)\`. A key whose data still has orphans — or whose target has two records with the same name — is **not created**: it is reported, and \`yarn integrity\` lists the rows to fix.

New \`connection\` columns are created as \`VARCHAR\` from the start (multiple connections stay \`TEXT\`: they hold JSON).

### Installs, schema changes, restores

| Operation | What happens to the keys |
|-----------|--------------------------|
| Install / update / uninstall an app | dropped first (the data comes in the installer's order), rebuilt at the end |
| A column changes type in the Designer | that table's keys are dropped and rebuilt by the next build |
| Restore a backup | MySQL loads with \`FOREIGN_KEY_CHECKS = 0\`; \`pg_restore\` creates constraints after the data |
| Migrate to another engine | created on the target after copying the records |
`,
          },
        },
        {
          node: "integrity-mode",
          element: MARKDOWN,
          data: {
            label: "Integrity Mode",
            key: "integrity-mode",
            id: "integrity-mode",
            name: "integrity-mode",
            value: `## Strict and warn

Each tenant has an integrity mode, in \`sites/<tenant>/config.json\`:

\`\`\`json
{ "domain": "acme.example.com", "status": "active", "integrity": "warn" }
\`\`\`

| Mode | Behaviour |
|------|-----------|
| \`strict\` (default) | the ORM refuses what breaks integrity; the database has the foreign keys |
| \`warn\` | the same checks only log what they would refuse (\`[integrity:warn] …\`); the framework's foreign keys are removed |

\`warn\` is for a tenant whose existing data still has to be cleaned up: it keeps working while you see, in the logs, which flows would be refused.

## Checking a tenant

\`\`\`bash
yarn integrity <tenant>              # report, changes nothing
yarn integrity <tenant> --fix-empty  # store '' connections as NULL
yarn integrity <tenant> --sync       # reconcile the foreign keys
yarn integrity <tenant> --json       # machine-readable; exit code 2 when there are issues
\`\`\`

The report lists:

| Issue | Meaning |
|-------|---------|
| **Connections to missing records** | a value that names no record of its target (or a deleted one) |
| **Child rows without parent** | rows whose parent document no longer exists |
| **Connections stored as \`''\`** | should be \`NULL\` (\`--fix-empty\`) |
| **Duplicate names** | two records with the same name: the target can't get \`UNIQUE(name)\` |

### Turning it on for an existing tenant

1. \`yarn integrity <tenant>\` — see the size of the problem.
2. Set \`"integrity": "warn"\` and run the tenant normally; watch the \`[integrity:warn]\` lines.
3. Fix the data (and the flows that produce bad data); \`--fix-empty\` for the empty connections.
4. Remove the \`integrity\` key (back to strict) and run \`yarn integrity <tenant> --sync\`.
`,
          },
        },
      ],
    },
  ],
  seo: "{\"title\": \"Data Integrity | Loopar Docs\", \"description\": \"How Loopar keeps references valid: ORM link checks, cascades through models, RESTRICT foreign keys, integrity mode and yarn integrity.\", \"image\": \"/assets/public/og-loopar.jpg\"}",
});

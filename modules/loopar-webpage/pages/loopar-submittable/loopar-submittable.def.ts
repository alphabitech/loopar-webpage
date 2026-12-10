// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Loopar Submittable",
  module: "loopar-webpage",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "loopar_submittable_menu_content",
      element: MENU_CONTENT,
      data: {
        key: "loopar_submittable_menu_content",
        id: "loopar_submittable_menu_content",
        name: "loopar_submittable_menu_content",
      },
      elements: [
        {
          node: "submittable-overview",
          element: MARKDOWN,
          data: {
            label: "Overview",
            key: "submittable-overview",
            id: "submittable-overview",
            name: "submittable-overview",
            value: `# Submittable Documents

Some records are **commitments**: once an invoice is sent or an order is placed, nobody should quietly edit or delete it. A **submittable** entity gives its records a lifecycle that the framework enforces:

| Status | Edit | Delete | Next step |
|--------|------|--------|-----------|
| **Draft** | yes | yes | **Submit** |
| **Submitted** | only fields marked *Editable after submit* | no | **Cancel** |
| **Cancelled** | no | no (kept as a record) | **Amend** → a new Draft |

Turn it on in the entity: **Entity → Submittable**. Only regular entities can be submittable — not child, single, virtual or static ones, and not entities without audit columns. Their child tables follow the parent's status.

The status lives in the framework column \`__document_status__\` (\`DOC_STATUS.DRAFT\`, \`SUBMITTED\`, \`CANCELLED\`). New records always start as **Draft**, whatever the payload says.

> **Enforced in the ORM.** The rules run in the write pipeline of \`loopar.db\` (\`insertRow\`, \`updateRow\`, \`deleteRow\`, \`deleteWhere\`), not only in the form: a job, a controller or app code writing directly through \`loopar.db\` is held to them too. Only raw SQL and direct query-builder writes (\`loopar.db.qx()(table)…\`) skip the ORM.
`,
          },
        },
        {
          node: "submittable-fields",
          element: MARKDOWN,
          data: {
            label: "Locked Fields",
            key: "submittable-fields",
            id: "submittable-fields",
            name: "submittable-fields",
            value: `## What can change after Submit

A submitted record is locked except for the fields marked **Editable after submit** (Designer → field settings). Use it for what legitimately changes later — notes, a payment status, a follow-up date:

\`\`\`json
{ "element": "textarea", "data": { "name": "internal_notes", "label": "Internal notes", "allow_on_submit": 1 } }
\`\`\`

| Record | Writable through the ORM |
|--------|--------------------------|
| Draft | every field |
| Submitted | \`allow_on_submit\` fields only |
| Cancelled | nothing |

The rule is enforced by the ORM, so it covers \`save()\`, \`updateRow\` and \`setValue\` alike (\`setValue\` checks every row it matches). Any other change is refused with a message naming the fields, e.g. *\`Order ORD-0012 is Submitted: total can't be changed. Cancel and amend it to correct it.\`* The status itself only changes through **Submit**, **Cancel** and **Amend** — an \`updateRow\` that sets \`__document_status__\` is refused.

The desk follows the same rules: a submitted record shows only its *Editable after submit* fields as editable, a cancelled one shows everything read-only and hides **Save**.

### Child tables

Rows of a form table follow their parent: while the parent is Submitted or Cancelled, its rows can't be added, changed or removed.

The exception is a form table marked **Editable after submit** itself: its rows stay open while the parent is Submitted (never once it is Cancelled). Use it for rows that are written after the commitment — the payments received against an invoice, the allocations of a payment:

\`\`\`json
{ "element": "form_table", "data": { "name": "payments", "options": "Invoice Payment", "allow_on_submit": 1, "readonly": 1 } }
\`\`\`

\`readonly\` keeps them out of the form; the model writes them.

### Links between submittable records

When both sides of a \`connection\` are submittable entities:

- a record can only be **submitted** if every record it points to is already submitted (an order can't be submitted for a draft customer contract);
- a record can't be **cancelled** while a *submitted* record still points to it — cancel that one first. The error lists them with links.
`,
          },
        },
        {
          node: "submittable-actions",
          element: MARKDOWN,
          data: {
            label: "Submit, Cancel, Amend",
            key: "submittable-actions",
            id: "submittable-actions",
            name: "submittable-actions",
            value: `## The three actions

In the desk they appear next to the status badge in the record's header: **Submit** on a Draft, **Cancel** on a Submitted record, **Amend** on a Cancelled one. Each asks for confirmation.

### Amend

Amending a cancelled record creates a **new Draft** with a copy of its values and child rows, named after it:

| Cancelled | Amended copy |
|-----------|--------------|
| \`ORD-0012\` | \`ORD-0012-1\` |
| \`ORD-0012-1\` | \`ORD-0012-2\` |

The copy stores where it came from in \`__amended_from__\`. Edit it, then submit it.

### From code

\`\`\`js
const order = await loopar.getDocument("Order", "ORD-0012");
await order.submit();                 // Draft → Submitted (saves pending changes first)
await order.cancel();                 // Submitted → Cancelled
const { name } = await order.amend(); // Cancelled → new Draft "ORD-0012-1"
\`\`\`

Each method takes an \`options\` object that reaches the hooks: \`await order.cancel({ reason: "Duplicate" })\` calls \`beforeCancel({ reason })\`.

The same functions are exported for code that holds a document: \`submitDocument(doc)\`, \`cancelDocument(doc)\`, \`amendDocument(doc)\`, plus \`isSubmittable(entity)\` and \`lifecycleStatus(value)\` (\`"Draft" | "Submitted" | "Cancelled"\`).

### Endpoint and permission

\`\`\`
POST /desk/{Entity}/lifecycle?name=ORD-0012
body: { action: "Submit" | "Cancel" | "Amend", ...options }
\`\`\`

It is authorized by the **\`lifecycle\`** permission of the entity (grant it per role in the Permission Manager; the Administrator always has it). Any other key of the body is passed to the method as its options. The response is data, without \`message\`: \`{ name, status }\`, and for Amend also \`navigate\` — the URL of the new draft.

### Models with actions of their own

An entity whose model already has its own buttons for a step (an invoice's **Issue** submits it, its **Cancel** voids it) lists the core actions it still wants in \`static lifecycleActions\`; the others are not offered in the desk and the endpoint refuses them:

\`\`\`js
export default class Invoice extends BaseDocument {
  static lifecycleActions = ["Amend"];   // Issue / Cancel are the model's own

  async issue() {
    // checks of its own, then the core step
    return await this.submit();
  }
}
\`\`\`

\`static lifecycleActions = []\` hides all three (a record moved only by its workflow).
`,
          },
        },
        {
          node: "submittable-workflow",
          element: MARKDOWN,
          data: {
            label: "With a Workflow",
            key: "submittable-workflow",
            id: "submittable-workflow",
            name: "submittable-workflow",
            value: `## Submittable + Workflow

A submittable entity can also have a workflow. The workflow then drives the record, and the lifecycle follows it through the **Document status** column of its states:

| State | Document status |
|-------|-----------------|
| \`Draft\` | |
| \`Sent\` | **Submitted** |
| \`Paid\` | |
| \`Void\` | **Cancelled** |

- A transition into a state marked **Submitted** submits the record (with every Submit rule: links must be submitted, etc.).
- A transition into a state marked **Cancelled** cancels it.
- Any other transition on a submitted record (\`Sent → Paid\`) may change only the **state field**, the transition's **required fields** and the *Editable after submit* fields.

With a workflow the desk shows the workflow's buttons instead of Submit/Cancel; **Amend** is added when the record is cancelled.

A workflow method may also make a new version without cancelling: a contract in force is **superseded** by a copy that points back to it (\`copyDocument(doc, await versionName(entity, doc.name))\`, then save the copy), while the old one moves to a final state and stays submitted.

### An entity that becomes submittable later

Records that existed before the flag are Drafts. An app update brings them in line from the status they already kept, and reshapes the workflow it shipped earlier (the installer never overwrites existing records):

\`\`\`js
import { syncLifecycleStatus, shapeWorkflow } from "loopar";

await syncLifecycleStatus("Order", { draft: ["Draft"], cancelled: ["Void"] }); // every other status → Submitted
await shapeWorkflow("Order", {
  states: { Sent: { doc_status: "Submitted" }, Void: { add: true, color: "red", is_final: 1, doc_status: "Cancelled" } },
  transitions: { Void: { add: true, from_state: "Sent", to_state: "Void" } },
  remove: { transitions: ["Reopen"] },
});
\`\`\`

Both are idempotent: call them on every install.
`,
          },
        },
        {
          node: "submittable-hooks",
          element: MARKDOWN,
          data: {
            label: "Model Hooks",
            key: "submittable-hooks",
            id: "submittable-hooks",
            name: "submittable-hooks",
            value: `## Hooks

The model can take part in each step. All of them run inside the step's transaction: throwing undoes the whole step. Each receives the \`options\` given to the step (Amend's also receive the copy first).

While a step runs, \`this.__LIFECYCLE__\` names it (\`"Submit"\`, \`"Cancel"\` or \`"Amend"\`): a \`beforeSave\` that refuses edits of a locked record can let the step's own save through.

\`\`\`js
import { BaseDocument, loopar } from "loopar";

export default class Order extends BaseDocument {
  async beforeSubmit() {
    if (!this.lines?.length) loopar.throw("An order needs at least one line to be submitted.");
  }

  async afterSubmit() {
    // e.g. reserve stock, post to the ledger
  }

  async beforeCancel({ reason } = {}) {
    // e.g. refuse when it was already delivered; undo what submitting did
  }

  async afterCancel() {
    // e.g. release the reserved stock
  }

  async beforeAmend(copy) {
    copy.notes = \`Amends \${this.name}\`;   // adjust the new draft before it is saved
  }

  async afterAmend(copy) {}
}
\`\`\`

### Order of Cancel

\`beforeCancel\` runs **before** the check for submitted records that point to this one. A record that removes its own traces there (a payment taking its rows off the invoices it paid) is not blocked by them; anything still pointing to it afterwards blocks the cancel.
`,
          },
        },
        {
          node: "submittable-reference",
          element: MARKDOWN,
          data: {
            label: "Reference",
            key: "submittable-reference",
            id: "submittable-reference",
            name: "submittable-reference",
            value: `## Reference

| Item | Value |
|------|-------|
| Entity flag | \`is_submittable\` |
| Field flag | \`allow_on_submit\` (*Editable after submit*) |
| Status column | \`__document_status__\` — \`DOC_STATUS.DRAFT\` (3), \`SUBMITTED\` (8), \`CANCELLED\` (9) |
| Amended from | \`__amended_from__\` |
| Workflow State column | \`doc_status\`: empty, \`Submitted\` or \`Cancelled\` |
| Endpoint | \`{Entity}/lifecycle?name=…\`, body \`{ action }\` |
| Permission | \`lifecycle\` |
| Document methods | \`submit()\`, \`cancel()\`, \`amend()\` |
| Model flag | \`static lifecycleActions\` — the core actions the desk offers (default all three) |
| Form table flag | \`allow_on_submit\` keeps its rows open while the parent is Submitted |
| Exports (\`loopar\`) | \`LIFECYCLE\`, \`isSubmittable\`, \`lifecycleStatus\`, \`submitDocument\`, \`cancelDocument\`, \`amendDocument\`, \`copyDocument\`, \`versionName\`, \`withLifecycle\`, \`syncLifecycleStatus\`, \`shapeWorkflow\` |
| Hooks | \`beforeSubmit(options)\`, \`afterSubmit(options)\`, \`beforeCancel(options)\`, \`afterCancel(options)\`, \`beforeAmend(copy, options)\`, \`afterAmend(copy, options)\` |
| Step in progress | \`doc.__LIFECYCLE__\` |

\`withLifecycle(fn, { fields })\` runs \`fn\` as a lifecycle step: framework code that must write a locked record (a migration, a step of its own) lists the fields it may change; without \`fields\` anything may change. In a tenant in **warn** integrity mode the refusals are only logged — see [Data Integrity](/data-integrity).
`,
          },
        },
      ],
    },
  ],
  seo: "{\"title\": \"Submittable Documents | Loopar Docs\", \"description\": \"Draft, Submitted and Cancelled records: locked fields, Submit/Cancel/Amend, workflows and model hooks in Loopar.\", \"image\": \"/assets/public/og-loopar.jpg\"}",
});

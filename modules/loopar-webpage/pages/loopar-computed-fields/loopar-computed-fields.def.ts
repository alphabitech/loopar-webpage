// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Loopar Computed Fields",
  module: "loopar-webpage",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "loopar_computed_fields_menu_content",
      element: MENU_CONTENT,
      data: {
        key: "loopar_computed_fields_menu_content",
        id: "loopar_computed_fields_menu_content",
        name: "loopar_computed_fields_menu_content",
      },
      elements: [
        {
          node: "computed-overview",
          element: MARKDOWN,
          data: {
            label: "Overview",
            key: "computed-overview",
            id: "computed-overview",
            name: "computed-overview",
            value: `# Computed Fields

A field can take its value from a **formula** instead of from the user, and a field can be **virtual**: never stored, computed every time the record is read. The two are independent and combine:

| | \`formula\` | no \`formula\` |
|---|---|---|
| **stored** (default) | Computed on every save and kept in its column. Filterable, sortable, reportable. | A plain field. |
| **virtual** | The formula is evaluated on every read, over the record's own fields and linked records. | The model computes it: \`static get<Field>(rows, self)\`. |

A third switch, **Fetch if empty**, turns a stored formula into a *starting value*: the field stays editable and the formula only fills it while it is empty.

All three live in the field's \`data\`, set from the **Designer** (field settings → Formula, Virtual, Fetch if empty):

\`\`\`json
{ "element": "input", "data": { "name": "total", "label": "Total", "format": "currency", "formula": "qty * rate" } }
{ "element": "input", "data": { "name": "customer_email", "formula": "customer.email", "virtual": 1 } }
{ "element": "input", "data": { "name": "rate", "format": "currency", "formula": "item.rate", "fetch_if_empty": 1 } }
{ "element": "input", "data": { "name": "balance", "format": "currency", "virtual": 1 } }
\`\`\`

**Which one to use**

| You want… | Use |
|-----------|-----|
| A value derived from the record that must be searchable, sortable or summed in reports | stored \`formula\` |
| A copy of another record's value *as it was* when this one was saved (a customer's name on an invoice) | stored \`formula\` with a reference |
| A value that must always be current and is only shown (a linked record's description, a balance) | \`virtual\` |
| A default the user may change (the item's price on an invoice line) | \`formula\` + **Fetch if empty** |
| A value that needs queries or business rules (totals over other entities) | \`virtual\` without formula + a static getter |

Computed fields are read-only in forms (except **Fetch if empty**), are skipped by imports and by the \`?field=\` prefill of new records, and a value sent by a client never overrides them.
`,
          },
        },
        {
          node: "computed-formulas",
          element: MARKDOWN,
          data: {
            label: "Formulas",
            key: "computed-formulas",
            id: "computed-formulas",
            name: "computed-formulas",
            value: `## Formulas

A formula is an expression over the record's fields. One small evaluator (no \`eval\`) runs in the browser — the value updates as the user types — and on the server, which has the last word on every save.

### Language

| | |
|---|---|
| Values | numbers \`12\`, \`0.75\` · strings \`'Return'\` or \`"Return"\` · \`true\` / \`false\` (1 / 0) · field names \`qty\` |
| Arithmetic | \`+ - * / %\`, unary \`-\` |
| Comparison | \`=\` (or \`==\`) \`!=\` \`>\` \`<\` \`>=\` \`<=\` |
| Logic | \`and\` / \`&&\`, \`or\` / \`||\`, \`not\` / \`!\` |
| Grouping | \`( … )\` |
| Functions | \`abs(x)\` \`round(x, decimals)\` \`floor(x)\` \`ceil(x)\` \`min(…)\` \`max(…)\` \`if(cond, a, b)\` \`coalesce(a, b, …)\` |
| Child tables | \`sum(lines.amount)\` \`avg(lines.amount)\` \`count(lines)\` |
| Linked records | \`customer.email\` — see [References](#computed-references) |

Function names are case-insensitive.

\`\`\`text
qty * rate
round(subtotal * 0.15, 2)
if(entry_type = 'Return', -abs(qty), abs(qty))
sum(lines.amount) - discount
coalesce(nickname, first_name, 'Guest')
if(due_date < posting_date, 'Late', 'On time')
\`\`\`

### Rules

- **Empty is zero.** Empty and non-numeric values count as \`0\` in arithmetic; division by zero gives \`0\`. Floating noise is removed (\`0.1 + 0.2\` is \`0.3\`).
- **Comparisons** compare numbers when both sides are numeric, text otherwise. True is \`1\`, false is \`0\`.
- **Formulas can read other formulas.** They are computed in dependency order; fields caught in a cycle are skipped.
- **An invalid formula yields an empty value** — it never breaks the save.
- **Child tables.** Inside a child entity a formula sees its own row only (\`qty * rate\` on each line). The parent reads the rows through the aggregates. Rows sent with a save are computed first, so \`sum(lines.amount)\` reads their final values.
- **On save** stored formulas are computed before \`beforeSave()\` — so your hook sees them — and again after it, so whatever the hook changed is reflected.
`,
          },
        },
        {
          node: "computed-references",
          element: MARKDOWN,
          data: {
            label: "References",
            key: "computed-references",
            id: "computed-references",
            name: "computed-references",
            value: `## References to Linked Records

\`link.field\` reads \`field\` from the record that the \`connection\` field \`link\` points to — Frappe's *fetch from*, written as a formula:

\`\`\`text
customer.email
coalesce(project.description, '—')
qty * item.rate
\`\`\`

The reference is resolved by the server and behaves according to the field:

| Field | What \`customer.email\` gives |
|-------|-----------------------------|
| stored formula | A **copy** taken on save. It stays as it was when the record was saved, even if the customer changes later — what invoices, contracts and orders need. |
| virtual formula | The **current** value, read every time the record is read. |
| stored formula + Fetch if empty | A **starting value** the user may change. |

### Rules

- \`link\` must be a single (not \`multiple\`) \`connection\` field of the same entity.
- One level only: \`customer.company.name\` is not allowed.
- \`field\` must be a stored field of the linked entity (not virtual, not a password); \`name\` is always allowed.
- A missing record reads as empty.

These rules are checked when the entity is saved in the Designer.

### Cost

References are read in bulk: **one query per connection field**, whatever the number of rows. A list of 50 records showing \`customer.email\` makes one query to \`Customer\`, not 50.

### In the form

When the user changes the connection, the form asks the server for the new values (\`{Entity}/formulaRefs\`). That action answers only the fields the entity's own formulas name — never an arbitrary field — and needs the \`list\` permission of the entity. Until the answer arrives the field keeps the value the server sent.
`,
          },
        },
        {
          node: "computed-virtual",
          element: MARKDOWN,
          data: {
            label: "Virtual Fields",
            key: "computed-virtual",
            id: "computed-virtual",
            name: "computed-virtual",
            value: `## Virtual Fields

A virtual field has **no column**. It is a field of the document — shown in forms and lists, read-only — but its value is computed every time the record is read: list, grid, tree, kanban, calendar, map, export and form.

Because it doesn't exist in the database:

- It **can't be filtered, sorted, grouped or summed in a report**. Lists ignore it in those places (no SQL error) and the UI doesn't offer it.
- It **is never saved**, even if a client sends it.
- The **Tree view** adds up numeric virtual columns along each branch, like stored ones: a group shows its own value plus everything below it. When the model already totals the branch (a group's balance computed by its getter), set **No roll-up in tree** (\`no_rollup\`) on the field and the Tree shows the value as it is — the same number the form, the list and the export show.
- Turning a stored field into a virtual one leaves its column behind as an orphan, handled like a removed field.

### With a formula

The formula is evaluated over the row: the record's own fields and [references](#computed-references). Child-table aggregates (\`sum\`, \`avg\`, \`count\`) are not allowed in a virtual formula — a list would read the children of every row; store those instead. The fields the formula reads are loaded with the rows even when they are not list columns.

\`\`\`json
{ "element": "input", "data": { "name": "margin", "format": "currency", "formula": "price - cost", "virtual": 1 } }
\`\`\`

### Without a formula: static getters

When the value needs queries or business rules, the model computes it with a **static** method named \`get\` + the field in CamelCase: \`hours_logged\` → \`getHoursLogged\`.

\`\`\`javascript
import { BaseDocument, loopar } from 'loopar';

export default class Project extends BaseDocument {
  /** Virtual \`hours_logged\`: hours of the project's timesheets. */
  static async getHoursLogged(rows, self) {
    const totals = await loopar.db.qx()('Timesheet')
      .whereIn('project', rows.map((row) => row.name))
      .groupBy('project')
      .select('project')
      .sum({ hours: 'hours' });
    return Object.fromEntries(totals.map((t) => [t.project, Number(t.hours) || 0]));
  }
}
\`\`\`

**It is called once per read, with every row.** \`rows\` is the list of "self" the read needs: the plain rows of a list, tree, kanban, calendar, map or export — or, in the record's form, \`[self]\`, the document itself. Both expose the fields the same way (\`row.name\`, \`row.project\`), so one body serves both.

**It answers \`{ [name]: value }\`.** A name missing from the answer — or no getter at all — reads as empty (\`null\`).

**\`self\`** is the document when the getter runs for its form, and \`undefined\` for lists. With \`self\` the getter may answer the record's value directly:

\`\`\`javascript
static async getHoursLogged(rows, self) {
  if (self) return await hoursOf(self.name);   // the record's value
  return await hoursByProject(rows);           // { name: value } for lists
}
\`\`\`

With \`self\`, a plain value (number, text, boolean, \`null\`) is the record's value and an object is read as the \`{ name: value }\` map. If you branch on \`self\`, both branches must compute the same thing — the form and the list show the same field.

Why static, and why every row at once:

- **Static** methods live on the class; every field also gets an instance accessor \`get<Field>\` (its field object), so an instance method of the same name would be hidden by it. The static one never is.
- **Bulk** reads keep lists fast: one query for the 50 rows of a page or the 2,000 of a tree, never one per row. Loop over \`rows\` only for values that need no queries.

More rules:

- Rows without a \`name\` (a record not saved yet) are not passed; their value is empty.
- A row always has \`name\` and \`id\`; other fields only if the read loaded them. Query what you need.
- **One virtual can use another:** a getter calls the other's static (\`await this.getHoursLogged(rows)\` — inside a static, \`this\` is the class). A virtual *formula* may read a model virtual: it is computed first, even if the list didn't ask for it.

\`applyVirtualValues(rows, fields)\` computes virtual fields (getters + formulas) on rows you read yourself.
`,
          },
        },
        {
          node: "computed-fetch-if-empty",
          element: MARKDOWN,
          data: {
            label: "Fetch if Empty",
            key: "computed-fetch-if-empty",
            id: "computed-fetch-if-empty",
            name: "computed-fetch-if-empty",
            value: `## Fetch if Empty

A stored formula with **Fetch if empty** gives the field a starting value instead of owning it:

- The field is **editable** and keeps what the user writes.
- **On save**, if the field is empty, the formula fills it; if it has a value, the value stays. Other formulas that read the field see the written value.
- **In the form**, the field is filled while it is empty and only when what the formula reads changes (e.g. a different item is picked). A user who clears the field on purpose isn't overwritten while typing; if it is still empty on save, the server fills it again.
- Files can import it (unlike other computed fields).

It needs a formula and a stored field — **Fetch if empty** on a virtual field is rejected when the entity is saved.

### When to use it

| Scenario | Field and formula |
|----------|-------------------|
| A price list gives the price, but the line can be negotiated | \`rate\` = \`item.rate\` |
| An invoice is emailed to the customer's address unless another one is set | \`email_to\` = \`customer.email\` |
| Delivery goes to the customer's default address unless changed for this order | \`shipping_address\` = \`customer.default_address\` |
| A timesheet bills at the employee's rate, adjustable per entry | \`hourly_rate\` = \`employee.hourly_rate\` |
| A task inherits the project lead as assignee | \`assigned_to\` = \`project.lead\` |
| A line starts with the item's description, edited per document | \`description\` = \`item.description\` |
| An order line starts at the item's minimum quantity | \`qty\` = \`coalesce(item.min_qty, 1)\` |

Compare with the other two:

- **Stored formula without Fetch if empty** — a snapshot nobody edits: the customer's name on an issued invoice.
- **Virtual formula** — always the current value, never stored: the customer's phone shown on the invoice form.
`,
          },
        },
        {
          node: "computed-reference",
          element: MARKDOWN,
          data: {
            label: "Reference",
            key: "computed-reference",
            id: "computed-reference",
            name: "computed-reference",
            value: `## Reference

### Field properties

| Property | Values | Meaning |
|----------|--------|---------|
| \`formula\` | expression | The value is computed (read-only unless \`fetch_if_empty\`) |
| \`virtual\` | \`1\` | No column; computed on every read |
| \`fetch_if_empty\` | \`1\` | A stored formula only fills the field while it is empty; the field stays editable |
| \`no_rollup\` | \`1\` | The value already includes the records below it: the Tree view shows it as it is instead of adding up the branch |

### Where each one is computed

| | Stored formula | Fetch if empty | Virtual formula | Virtual (model) |
|---|---|---|---|---|
| Form, while typing | ✓ | ✓ (when empty) | ✓ | — |
| On save | ✓ | ✓ (when empty) | — | — |
| On read (lists, tree, form…) | stored value | stored value | ✓ | \`static get<Field>()\` |
| Filter / sort / report | ✓ | ✓ | — | — |
| Editable | — | ✓ | — | — |
| Child-table aggregates | ✓ | ✓ | — | in your code |
| References \`link.field\` | copy on save | copy when empty | current | in your code |

### Checked when the entity is saved

- A virtual formula uses no child-table aggregate.
- Every reference names a single \`connection\` of the entity, one level deep, pointing to an existing entity and a stored, non-password field.
- **Fetch if empty** has a formula and is not virtual.

### Server API

| | |
|---|---|
| \`static get<Field>(rows, self)\` | Declare in the model: compute a virtual field without formula, in bulk → \`{ name: value }\` (or, with \`self\`, the record's value) |
| \`document.applyVirtualValues(rows, fields?)\` | Compute virtual fields (getters + formulas) on rows |
| \`document.virtualFieldMap()\` | \`{ field: formula \\| null }\` of the entity |
| \`formulaRefValues(entity, formulas, rows)\` | Resolve the references of some formulas for some rows → \`(row) => ({ "link.field": value })\` |
`,
          },
        },
      ],
    },
  ],
  seo: "{\"title\": \"Computed & Virtual Fields | Loopar Docs\", \"description\": \"Formulas, references to linked records, virtual fields computed on read, and fetch-if-empty defaults in Loopar entities.\", \"image\": \"/assets/public/og-loopar.jpg\"}",
});

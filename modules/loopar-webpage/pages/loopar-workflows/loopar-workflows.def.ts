// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Loopar Workflows",
  module: "loopar-webpage",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "loopar_workflows_menu_content",
      element: MENU_CONTENT,
      data: {
        key: "loopar_workflows_menu_content",
        id: "loopar_workflows_menu_content",
        name: "loopar_workflows_menu_content",
      },
      elements: [
        {
          node: "workflows-overview",
          element: MARKDOWN,
          data: {
            label: "Overview",
            key: "workflows-overview",
            id: "workflows-overview",
            name: "workflows-overview",
            value: `# Workflows

A **workflow** is an entity's lifecycle written as data: the states a record goes through and the transitions that move it between them — who may run each one, what it requires and what it does. It is built into the core (entities **Workflow**, **Workflow State** and **Workflow Transition**), so any entity can have one without code.

![Workflow states, transitions and the Kanban board](/assets/public/workflows.svg)

| Piece | What it is |
|-------|------------|
| **State field** | One field of the entity (usually a \`select\`) that holds the current state |
| **States** | The values that field can take, with a color, an initial state and final states |
| **Transitions** | Named actions (\`Approve\`, \`Reject\`…) from one or more states to another |

The rules are strict on purpose:

- New records **always** start in the initial state, whatever the client sends.
- A normal save **never** changes the state — it keeps the stored value.
- The state only changes through a **transition**, which checks the user, the required fields and your model code first.

Records saved before the workflow existed count as being in the initial state; saving the workflow fills their state field in.
`,
          },
        },
        {
          node: "workflows-define",
          element: MARKDOWN,
          data: {
            label: "Defining a Workflow",
            key: "workflows-define",
            id: "workflows-define",
            name: "workflows-define",
            value: `## Defining a Workflow

Open **Workflow** → **New** in the Desk.

| Field | Description |
|-------|-------------|
| **Name** | Workflow name |
| **Entity** | The entity it governs (one active workflow per entity) |
| **State field** | The field of that entity that stores the state |
| **App** | The app it belongs to |
| **Active** | Only active workflows apply |

### States

| Column | Description |
|--------|-------------|
| **State** | The value stored in the state field |
| **Color** | Badge color: gray, blue, amber, green, red, violet |
| **Initial** | Where new records start (the first state if none is marked) |
| **Final** | A closed state — no \`*\` transition leaves it |
| **On board** | Show it as a Kanban column |
| **Public label** | Text shown to the submitter in the portal; empty = hidden |
| **Document status** | Submittable entities: entering the state **submits** or **cancels** the record — see [Submittable](/submittable) |

### Transitions

| Column | Description |
|--------|-------------|
| **Action** | Button label and identifier (\`Approve\`) |
| **From** | Source states, comma-separated, or \`*\` for any non-final state |
| **To** | Target state |
| **Roles** | Roles allowed to run it (comma-separated). Empty = anyone with the \`transition\` permission |
| **Required fields** | Fields that must have a value; the user fills them in the transition dialog |
| **Method** | A model method to run (see below) |
| **Confirm message** | Ask before running |
| **Notify** | \`None\`, \`Submitter\` (the record's email field) or \`Roles\` (every user of the allowed roles) |
| **Button** | Style: default, primary, destructive |
| **Submitter can run** | Marks transitions meant for the person who submitted the record (portal side) |
| **System only** | Never offered to users — only model code (a job, a public link) runs it |

### Example: a request

| From | Action | To | Roles |
|------|--------|----|-------|
| \`Draft\` | Submit | \`Submitted\` | |
| \`Submitted\` | Approve | \`Approved\` | Request Manager |
| \`Submitted\` | Reject | \`Rejected\` | Request Manager |
| \`*\` | Cancel | \`Cancelled\` | |

\`Approved\`, \`Rejected\` and \`Cancelled\` are final; \`Draft\` is initial.
`,
          },
        },
        {
          node: "workflows-ui",
          element: MARKDOWN,
          data: {
            label: "In the Desk",
            key: "workflows-ui",
            id: "workflows-ui",
            name: "workflows-ui",
            value: `## In the Desk

### Form

A record under a workflow shows its **state badge** and one button per transition the current user may run from the current state. A button with required fields opens a small dialog with just those fields; one with a confirm message asks first. After the transition the form refreshes (or navigates, if the method asked for it).

### Kanban board

Lists of entities with an active workflow get a third view, **Kanban**, next to List and Grid: one column per state marked *On board*, one card per record.

- Drag a card to another column to run the transition that joins both states — with the same confirm and required-field dialogs as the buttons.
- Columns the user can't reach from the card's state don't accept the drop.
- Each column loads its records page by page (\`{Entity}/list?board=<state>&page=N\`) and respects the list's search and the user's owner scope.

Set the entity's **Default List View** to open on the board.
`,
          },
        },
        {
          node: "workflows-code",
          element: MARKDOWN,
          data: {
            label: "Model Code",
            key: "workflows-code",
            id: "workflows-code",
            name: "workflows-code",
            value: `## Model Code

Conditions and side effects of a transition live in the entity's model.

\`\`\`javascript
import { BaseDocument, loopar } from "loopar";

export default class Request extends BaseDocument {
  // Methods a transition may call (anything else is refused).
  static workflowMethods = ["createInvoice"];

  // Runs before every transition; throw to stop it.
  async beforeTransition(transition, from) {
    if (transition.action === "Approve" && this.amount > 10000 && !this.manager_notes) {
      loopar.throw("Add manager notes to approve requests over 10,000.");
    }
  }

  // Set as the transition's Method. May return { navigate } to send the user elsewhere.
  async createInvoice(transition) {
    const invoice = await loopar.newDocument("Invoice", { request: this.name, total: this.amount });
    await invoice.save();
    return { navigate: \`/desk/Invoice/update?name=\${invoice.name}\` };
  }
}
\`\`\`

Order of a transition: role and state check → required fields → \`beforeTransition()\` → method → state change → \`save()\` (your usual hooks run) → notification.

### Running transitions from code

\`\`\`javascript
import { loopar, applyTransition } from "loopar";

const doc = await loopar.getDocument("Request", "REQ-0007");

// As the current user (roles are checked)
await applyTransition(doc, "Approve");

// From a job or a public link: skips the role check, may run system-only transitions
await applyTransition(doc, "Expire", {}, { system: true });
\`\`\`

Never pass \`system: true\` on behalf of a user request.

### Over HTTP

\`\`\`bash
POST /api/Request/transition?name=REQ-0007
{ "action": "Approve", "values": { "manager_notes": "OK" } }
\`\`\`

\`values\` may only fill the transition's required fields. The response is \`{ name, state, navigate }\`. The call needs the \`transition\` permission on the entity; the workflow then narrows it per transition.
`,
          },
        },
      ],
    },
  ],
  seo: "{\"title\":\"Workflows & Kanban Boards | Loopar Docs\",\"description\":\"Model any entity's lifecycle as data: states, role-checked transitions, required fields and model hooks, with a Kanban board for every workflow.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Loopar CRM",
  module: "loopar-webpage",
  enable_history: 0,
  enable_comments: 0,
  __ENTITY__: "Page Builder",
  doc_structure: [
    {
      node: "loopar_crm_menu_content",
      element: MENU_CONTENT,
      data: { key: "loopar_crm_menu_content", id: "loopar_crm_menu_content", name: "loopar_crm_menu_content" },
      elements: [
        {
          node: "crm-overview",
          element: MARKDOWN,
          data: {
            label: "Overview",
            key: "crm-overview",
            id: "crm-overview",
            name: "crm-overview",
            value: `# Portal & Customers

The **portal** workspace (\`/portal/...\`) is the signed-in area for people outside the staff — customers checking their orders, members their bookings. A portal user is a **Web user**.

The framework provides the mechanism: portal users, sign-in, the \`portal\` permission scope and private files that follow it. It does **not** define customers: who a portal user is, and which records are theirs, comes from an installed app — usually a CRM — through a **portal provider**.

Keeping customers out of the framework means each tenant installs the business model it needs (a CRM, a membership app…), and apps that work with customers \`require\` that app and link its records instead of keeping their own copies.
`,
          },
        },
        {
          node: "crm-helpers",
          element: MARKDOWN,
          data: {
            label: "Portal Provider",
            key: "crm-helpers",
            id: "crm-helpers",
            name: "crm-helpers",
            value: `## Portal Provider

An app provides the portal identity with \`apps/<app>/portal.js\`:

\`\`\`javascript
export default {
  field: "customer",               // column that links a record to its account
  subjectEntity: "Customer",       // the account itself (matched by name)
  contactEntity: "Customer Contact", // the user's own record (matched by name)

  // Who is this user? Built by staff, never inferred from emails.
  async resolve(user) {
    const contact = await loopar.db.getRow("Customer Contact", { user }, ["name"]);
    if (!contact) return null;
    return { contact: contact.name, subjects: await customersOf(contact.name) };
  },
};
\`\`\`

The framework uses the first installed app (alphabetically) that ships one. With no provider installed, nobody has a portal identity and a \`portal\` grant reaches nothing.

Server code reads the identity, in any app:

\`\`\`javascript
import { portalIdentity, requirePortalIdentity } from "loopar";

const { user, contact, subjects } = await portalIdentity();   // subjects: [] when not linked
const identity = await requirePortalIdentity();               // 401 / 403 otherwise
\`\`\`
`,
          },
        },
        {
          node: "crm-portal",
          element: MARKDOWN,
          data: {
            label: "What a Portal User Sees",
            key: "crm-portal",
            id: "crm-portal",
            name: "crm-portal",
            value: `## What a Portal User Sees

Records an app exposes to the portal carry the provider's link field (e.g. \`customer\`). Give the portal role a grant with scope **\`portal\`**: lists are filtered and single records checked against the user's accounts. An installer can declare it:

\`\`\`javascript
static roles = [{
  name: "Web User",
  grants: ["Invoice", "Order"].flatMap((document) =>
    ["view", "list"].map((action) => ({ document, action, scope: "portal" }))),
}];
\`\`\`

A controller whose records link the account through another column sets \`static portalField = "account"\`, or overrides \`portalCondition()\` / \`isPortalRecord()\` for compound rules. Private files attached to such records follow the same rule. See [Permissions → Portal scope](/permissions).
`,
          },
        },
        {
          node: "crm-access",
          element: MARKDOWN,
          data: {
            value: `## Portal Home and Sign-in Links

\`/portal\` opens the **Portal Home** page: one card per document the user may \`list\` with scope \`portal\` (or \`own\`), showing only their own records. Each row opens the customer-facing print format when the role may \`print\` and the entity has one, else the read-only view. Nothing to configure: granting the portal role \`list\` on an entity puts it there.

A controller can add row buttons for portal users. The action must be granted to the role too:

\`\`\`javascript
static portalActions = [
  { action: "approvalLink", label: "Review & approve", when: { status: "Sent" }, primary: true },
];
\`\`\`

Customers don't need a password. A **sign-in link** opens the session of a Web user and lands on a page:

\`\`\`javascript
import { signInLink } from "../../loopar/modules/auth/controllers/auth/sign-in-link.js";

const url = await signInLink(user, { landing: "/portal/Invoice/print?name=INV-…", ttl: "30d" });
// → https://<host>/auth/link?token=…
\`\`\`

- **Reusable** (default): valid until it expires; a password change or disabling the user revokes it.
- **\`once: true\`**: one use; the newest one-use link (or password-reset email) is the only one that works.
- Only for Web users — desk accounts always sign in with their password. The landing must be a local path.

Portal users get the base **Web User** role when they are linked to their account, so the grants apps give that role reach them.`,
          },
        },
      ],
    },
  ],
  seo: "{\"title\": \"Portal & Customers | Loopar Docs\", \"description\": \"The portal workspace, the portal permission scope and portal providers: how an installed app defines who a portal user is and which records are theirs.\", \"image\": \"/assets/public/og-loopar.jpg\"}",
});

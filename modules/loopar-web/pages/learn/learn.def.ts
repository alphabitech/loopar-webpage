// The entity's definition, written by the Loopar designer.
export default defineEntity({
  __document_status__: "Active",
  id: "43",
  name: "Learn",
  module: "loopar-web",
  doc_structure: [
    {
      element: MENU_CONTENT,
      data: { key: "learn_menu_content", id: "learn_menu_content", name: "learn_menu_content" },
      elements: [
        {
          element: MARKDOWN,
          data: {
            label: "Introduction",
            key: "md_learn_intro",
            id: "learn-intro",
            name: "md_learn_intro",
            value: `# Learn Loopar

Welcome to the Loopar tutorials. These hands-on guides will take you from zero to building complete applications.

---

## Learning Path

| Tutorial | Time | What You'll Build |
|----------|------|------------------|
| [1. Your First App](#first-app) | 5 min | A complete app structure |
| [2. Creating Entities](#creating-entities) | 15 min | A Task Manager with CRUD |
| [3. Visual Page Design](#page-design) | 15 min | A landing page with drag & drop |
| [4. Custom Code](#custom-code) | 20 min | Business logic and custom UI |
| [5. Working with Data](#working-with-data) | 15 min | Queries, filters, and relationships |
| [6. Forms & Validation](#forms-validation) | 15 min | Custom forms with validation |
| [7. Deploy to Production](#deploy-production) | 10 min | Create tenant and go live |

---

## Prerequisites

Before starting, make sure you have:

- ✅ Loopar installed and running (\`bun install && bun run start\` — see [Getting Started](/getting-started))
- ✅ Your dev site open at \`http://dev.localhost\` (press \`o\` in the TUI)
- ✅ Completed the setup wizard
- ✅ Logged into the Desk

---

## How to Use These Tutorials

Each tutorial:

1. **States the goal** — What you'll build
2. **Lists the steps** — Follow along in your Desk
3. **Shows the result** — What you should see
4. **Explains why** — Understanding the concepts

> **Tip:** Keep your Loopar Desk open in one tab and this documentation in another. Follow along step by step.

Let's start building!`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "1. Your First App",
            key: "md_first_app",
            id: "first-app",
            name: "md_first_app",
            value: `# Tutorial 1: Your First App

**Time:** 5 minutes  
**Goal:** Create your first Loopar application

---

## What is an App?

An App in Loopar is a container for your modules and entities. Think of it as a project folder that groups related functionality.

---

## Step 1: Open the Desk

Navigate to:

\`\`\`
http://dev.localhost/desk
\`\`\`

(Plain \`localhost\` doesn't work: the core picks the tenant by host name.)

You should see the Desk interface with a sidebar menu.

---

## Step 2: Create a New App

1. In the sidebar, go to **Core** → **App**
2. Click the **+ New** button
3. Fill in the form:

| Field | Value |
|-------|-------|
| **Name** | \`task-manager\` |
| **Description** | \`A simple task management application\` |

4. Click **Save**

---

## Step 3: What Just Happened?

Loopar created:

\`\`\`
/apps/
└── task-manager/
    ├── installer.json        # App manifest (rewritten as you save its documents)
    ├── installer.ts          # Install/update logic (extends CoreInstaller)
    ├── modules/
    │   └── task-manager/     # Default module (same name as app)
    └── public/               # Static assets
\`\`\`

- ✅ A new app directory — ready to be its own git repository
- ✅ The app manifest and its installer class
- ✅ A default module with the same name

---

## Step 4: Verify Your App

1. Go to **Core** → **App** in the sidebar
2. You should see \`task-manager\` in the list
3. Click on it to view its details

---

## What You Learned

- Apps are the top-level containers in Loopar
- Creating an app automatically creates a default module
- All your entities will belong to this app through its modules

---

## Next Step

Now that you have an app, let's create your first Entity to store data.

→ Continue to [Tutorial 2: Creating Entities](#creating-entities)`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "2. Creating Entities",
            key: "md_creating_entities",
            id: "creating-entities",
            name: "md_creating_entities",
            value: `# Tutorial 2: Creating Entities

**Time:** 15 minutes  
**Goal:** Create a Task entity with full CRUD functionality

---

## What We're Building

A Task entity with:
- Title, description, status
- Due date and priority
- Auto-generated list view and form

---

## Step 1: Create the Entity

1. Go to **Core** → **Entity**
2. Click **+ New**
3. Fill in the basic info:

| Field | Value |
|-------|-------|
| **Name** | \`Task\` |
| **Module** | \`task-manager\` |
| **Is Single** | ❌ No (we want multiple tasks) |

---

## Step 2: Add Fields (Drag & Drop)

Now let's add fields to our Task. In the form designer:

### Add a Title field
1. From the components panel, drag **Input** into the form area
2. Click on it and set:
   - **Name:** \`title\`
   - **Label:** \`Title\`
   - **Required:** ✅ Yes

### Add a Description field
1. Drag **Textarea** into the form
2. Configure:
   - **Name:** \`description\`
   - **Label:** \`Description\`

### Add a Status field
1. Drag **Select** into the form
2. Configure:
   - **Name:** \`status\`
   - **Label:** \`Status\`
   - **Options:** \`Open\\nIn Progress\\nCompleted\\nCancelled\`
   - **Default:** \`Open\`

### Add a Due Date field
1. Drag **Date** into the form
2. Configure:
   - **Name:** \`due_date\`
   - **Label:** \`Due Date\`

### Add a Priority field
1. Drag **Select** into the form
2. Configure:
   - **Name:** \`priority\`
   - **Label:** \`Priority\`
   - **Options:** \`Low\\nMedium\\nHigh\\nUrgent\`
   - **Default:** \`Medium\`

### Add a Completed Date field
1. Drag **Date** into the form
2. Configure:
   - **Name:** \`completed_date\`
   - **Label:** \`Completed\`
   - **Write policy:** \`display_only\` (Tutorial 4 fills it from code)

---

## Step 3: Save the Entity

Click **Save**.

Loopar now creates:
- ✅ \`task.def.ts\` — the entity as code: every field you placed
- ✅ Database table \`Task\`
- ✅ HTTP actions (list, view, create, update, delete)
- ✅ List view with filters
- ✅ Form for create/edit
- ✅ Model class (\`task.ts\`, a \`BaseDocument\` typed from the definition) and controller (\`task-controller.ts\`)

---

## Step 4: Test Your Entity

### View the List
1. In the sidebar, find **Task Manager** → **Task**
2. You should see an empty list view

### Create a Task
1. Click **+ New**
2. Fill in the form:
   - Title: \`Learn Loopar\`
   - Description: \`Complete all tutorials\`
   - Status: \`In Progress\`
   - Due Date: (pick a date)
   - Priority: \`High\`
3. Click **Save**

### View in List
1. Go back to the list
2. Your task appears with all fields
3. Try the search and filters!

---

## Step 5: Explore the Generated Features

### Automatic Features

| Feature | How to Access |
|---------|---------------|
| **Search** | Type in the search box |
| **Filters** | Click filter icon, select status |
| **Pagination** | Bottom of the list |
| **Edit** | Click on any task |
| **Delete** | Select task → Delete |

### HTTP Actions (Automatic)

Every entity gets \`list\`, \`view\`, \`create\`, \`update\` and \`delete\` actions under \`/api/Task/...\`. They require a logged-in session (JWT cookie + CSRF header for POST) — the desk UI and the client \`loopar.call\` handle that for you:

\`\`\`bash
# While logged in (cookies + CSRF), these JSON endpoints exist:
#   GET  /api/Task/list
#   GET  /api/Task/view?name=TASK-0001
#   POST /api/Task/create        (body = field values)
#   POST /api/Task/update?name=TASK-0001
\`\`\`

Tutorial 4 shows how to call them with curl and how to add your own actions.

---

## What You Learned

- Entities define data models visually
- Drag & drop to add fields
- Loopar generates everything: database, API, UI
- Each entity gets a full CRUD interface

---

## Challenge

Try adding more fields:
- **Assigned To** (Input field)
- **Is Completed** (Switch field)
- **Estimated Hours** (Decimal field)

→ Continue to [Tutorial 3: Visual Page Design](#page-design)`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "3. Visual Page Design",
            key: "md_page_design",
            id: "page-design",
            name: "md_page_design",
            value: `# Tutorial 3: Visual Page Design

**Time:** 15 minutes  
**Goal:** Create a landing page using drag & drop

---

## What We're Building

A landing page for our Task Manager app with:
- Hero section with title and CTA
- Features section
- Call to action

---

## Step 1: Create a New Page

1. Go to **Core** → **Page**
2. Click **+ New**
3. Fill in:

| Field | Value |
|-------|-------|
| **Name** | \`task-manager-home\` |
| **Module** | \`task-manager\` |
| **Title** | \`Task Manager - Get Things Done\` |

---

## Step 2: Build the Hero Section

### Add a Section
1. From components, drag **Section** into the page
2. This is your full-width container

### Add a Row and Columns
1. Inside the section, drag a **Row**
2. Configure layout: \`[50, 50]\` (two equal columns)

### Left Column - Text Content
1. Click on the left column
2. Drag a **Title** into it:
   - Text: \`Manage Tasks Like a Pro\`
   - Class: \`display-4 mb-4\`

3. Drag a **Paragraph** below:
   - Text: \`Simple, powerful task management for teams and individuals. Stay organized, meet deadlines, achieve goals.\`
   - Class: \`text-muted text-lg mb-6\`

4. Drag a **Link** (button):
   - Label: \`Get Started Free\`
   - To: \`/desk/Task/list\`
   - Variant: \`default\`

### Right Column - Image
1. Click on the right column
2. Drag an **Image**:
   - Background Image: (paste a URL or upload)
   - Aspect Ratio: \`16:9\`
   - Background Size: \`contain\`

---

## Step 3: Build the Features Section

### Add Another Section
1. Drag a new **Section** below the hero
2. Add a **Text Block** centered:
   - Subtitle: \`Features\`
   - Title: \`Everything you need to stay productive\`

### Add Feature Cards
1. Drag a **Row** with layout \`[33, 33, 33]\`
2. In each column, drag a **Feature Card**:

**Card 1:**
- Icon: \`CheckSquare\`
- Title: \`Task Tracking\`
- Description: \`Create, organize, and track tasks with ease\`

**Card 2:**
- Icon: \`Calendar\`
- Title: \`Due Dates\`
- Description: \`Never miss a deadline with smart reminders\`

**Card 3:**
- Icon: \`Users\`
- Title: \`Team Collaboration\`
- Description: \`Work together seamlessly with your team\`

---

## Step 4: Add a CTA Section

1. Drag a new **Section**
2. Add a **Panel** with:
   - Variant: \`gradient\`
   - Class: \`text-center p-12\`

3. Inside the panel:
   - **Title:** \`Ready to get organized?\`
   - **Paragraph:** \`Start managing your tasks today. It's free.\`
   - **Link:** \`Start Now\` → \`/desk/Task/create\`

---

## Step 5: Save and Preview

1. Click **Save**
2. Open a new tab: \`http://dev.localhost/task-manager-home\`
3. See your landing page live!

---

## Step 6: Add Animations (Optional)

Make it fancy:

1. Select any element
2. In properties, set:
   - **Animation:** \`fade-up\`, \`fade-right\`, \`zoom-in\`
   - **Animation Delay:** \`100\`, \`200\`, \`300\` (stagger effect)

---

## Page Structure Recap

\`\`\`
Page: task-manager-home
├── Section (Hero)
│   └── Row [50, 50]
│       ├── Col: Title + Paragraph + Link
│       └── Col: Image
├── Section (Features)
│   ├── Text Block (centered header)
│   └── Row [33, 33, 33]
│       ├── Feature Card 1
│       ├── Feature Card 2
│       └── Feature Card 3
└── Section (CTA)
    └── Panel
        └── Title + Paragraph + Link
\`\`\`

---

## What You Learned

- Pages are built with Sections, Rows, and Columns
- Drag & drop any component
- Configure properties for styling
- Pages get automatic routes (\`/page-name\`)
- Animations add polish

---

## Challenge

Add more to your page:
- A testimonials section
- A pricing table
- A contact form

→ Continue to [Tutorial 4: Custom Code](#custom-code)`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "4. Custom Code",
            key: "md_custom_code",
            id: "custom-code",
            name: "md_custom_code",
            value: `# Tutorial 4: Custom Code

**Time:** 20 minutes
**Goal:** Add business logic and custom UI to your entity

---

## When You Need Custom Code

The visual builder handles 80% of cases. For the rest, every entity has three places for code — all TypeScript, run directly by Bun:

- **Model (\`task.ts\`):** Business logic, hooks, helper methods (NOT URL accessible)
- **Controller (\`task-controller.ts\`):** API actions (URL accessible via \`action*\` methods)
- **Client (\`client/task-form.tsx\`):** Custom UI, interactions, real-time updates

---

## Understanding Model vs Controller

| File | Purpose | URL Accessible |
|------|---------|----------------|
| \`task.ts\` | Business logic, hooks, data methods | ❌ No |
| \`task-controller.ts\` | API endpoints | ✅ Yes (only \`action*\` / \`publicAction*\` methods) |
| \`client/task-form.tsx\` | React UI component | — (client-side) |

---

## Part A: Server-Side Logic

### Step 1: Locate Your Entity Files

When you saved the Task entity, the designer wrote its definition and the first version of its model and controller:

\`\`\`
/apps/task-manager/modules/task-manager/entities/task/
├── task.def.ts            # Definition — the fields you placed (written by the designer)
├── task.ts                # Model — business logic (you fill it in)
├── task-controller.ts     # Controller — API actions (you fill it in)
└── client/
    └── task-form.tsx      # Client-side React (create this one)
\`\`\`

Don't edit \`task.def.ts\` for fields — keep using the designer, which rewrites it on every save. The model and controller are yours: the designer never overwrites them once they exist.

---

### Step 2: Fill In the Model

Open \`task.ts\`. The first lines are already there: they give the class the fields of \`task.def.ts\`, typed — \`this.status\` is \`"Open" | "In Progress" | "Completed" | "Cancelled"\`, and a typo in a field name is a type error. Add the logic below them:

\`\`\`ts
import { BaseDocument, loopar } from "loopar";
import type definition from "./task.def.ts";

export default interface Task extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], Task> {} }

const today = () => new Date().toISOString().slice(0, 10);

export default class Task extends BaseDocument {
  // ═══════════════════════════════════════
  // HELPER METHODS (not URL accessible)
  // ═══════════════════════════════════════

  getFullTitle() {
    return \`[\${this.priority}] \${this.title}\`;
  }

  isOverdue() {
    if (!this.due_date || this.status === "Completed") return false;
    return String(this.due_date).slice(0, 10) < today();
  }

  getDaysUntilDue() {
    if (!this.due_date) return null;
    const diff = new Date(this.due_date).getTime() - Date.now();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  // ═══════════════════════════════════════
  // VALIDATION
  // ═══════════════════════════════════════

  async validate() {
    await super.validate();   // keep the element-driven validation (required, formats…)

    if (this.title && this.title.length < 3) {
      loopar.throw("Title must be at least 3 characters");
    }

    if (this.__IS_NEW__ && this.due_date && String(this.due_date).slice(0, 10) < today()) {
      loopar.throw("Due date cannot be in the past");
    }

    if (this.priority === "Urgent" && !this.due_date) {
      loopar.throw("Urgent tasks must have a due date");
    }
  }

  // ═══════════════════════════════════════
  // LIFECYCLE HOOKS
  // ═══════════════════════════════════════

  async beforeSave() {
    if (this.__IS_NEW__ && !this.status) {
      this.status = "Open";
    }

    // Set completed_date when the task is completed, clear it if reopened
    if (this.status === "Completed") {
      this.completed_date = this.completed_date || today();
    } else {
      this.completed_date = null;
    }
  }

  async afterSave() {
    console.log(\`Task \${this.name} saved with status: \${this.status}\`);
  }
}
\`\`\`

> Rules that only check a value's shape (an email, a number, a date) don't go here: they come from the field's element and format.

---

### Step 3: Fill In the Controller

Open \`task-controller.ts\`. Only \`action*\` methods are URL accessible. The URL segment is the **literal method name without the prefix** (no kebab-case):

\`\`\`ts
import { BaseController, loopar } from "loopar";

export default class TaskController extends BaseController {

  // ═══════════════════════════════════════
  // URL ACCESSIBLE ACTIONS
  // Only methods starting with 'action' are accessible via URL
  // ═══════════════════════════════════════

  // POST /api/Task/markComplete
  async actionMarkComplete() {
    const task = await loopar.getDocument("Task", this.data.name);   // typed: Task
    task.status = "Completed";
    await task.save();                                               // beforeSave fills completed_date

    return this.success(\`Task "\${task.title}" marked as complete\`);
  }

  // POST /api/Task/markUrgent
  async actionMarkUrgent() {
    const task = await loopar.getDocument("Task", this.data.name);
    task.priority = "Urgent";
    await task.save();

    return this.success(\`Task "\${task.title}" marked as urgent\`);
  }

  // GET/POST /api/Task/stats
  async actionStats() {
    const open = await loopar.db.count("Task", { status: "Open" });
    const inProgress = await loopar.db.count("Task", { status: "In Progress" });
    const completed = await loopar.db.count("Task", { status: "Completed" });

    return { open, inProgress, completed, total: open + inProgress + completed };
  }

  // GET/POST /api/Task/overdue
  async actionOverdue() {
    const tasks = await loopar.db.getAll(
      "Task",
      ["name", "title", "status", "due_date"],
      { status: ["Open", "In Progress"] }   // bare array = IN
    );
    const today = new Date().toISOString().slice(0, 10);
    return { overdue: tasks.filter((t) => t.due_date && String(t.due_date).slice(0, 10) < today) };
  }

  // ═══════════════════════════════════════
  // PRIVATE HELPER METHODS (NOT URL accessible)
  // Methods without 'action' prefix are internal only
  // ═══════════════════════════════════════

  formatTaskForResponse(task) {
    return { name: task.name, title: task.title, status: task.status };
  }
}
\`\`\`

---

### Step 4: Test Your Custom Logic

1. Save the files — in development the core picks the changes up (no build step)
2. Try creating a task with a 2-character title → Error!
3. Try setting a past due date → Error!
4. Create a task, then set status to Completed → \`completed_date\` auto-fills

Optionally run \`bun run typecheck\`: it checks your model and view against the definition.

### Test Controller Actions

\`action*\` methods require an authenticated session (JWT cookie + CSRF header for POST). The easiest way to test is from the browser while logged in, or from your client code with \`loopar.call\` (below). With curl, log in first:

\`\`\`bash
# 1. Login and save the cookies
curl -c cookies.txt -X POST http://dev.localhost/auth/login \\
  -d "email=admin@example.com&password=secret"

# 2. Get stats
curl -b cookies.txt http://dev.localhost/api/Task/stats

# 3. Mark a task complete (POST needs the CSRF header)
CSRF=$(grep csrf-token cookies.txt | awk '{print $7}')
curl -b cookies.txt -H "x-csrf-token: $CSRF" \\
  -X POST http://dev.localhost/api/Task/markComplete \\
  -H "Content-Type: application/json" \\
  -d '{"name": "TASK-0001"}'
\`\`\`

> Need an endpoint that works without login (e.g. a webhook)? Name it \`publicActionSomething\` — public actions skip auth and CSRF.

---

## Part B: Client-Side UI

### Step 1: Create the React View

Create \`client/task-form.tsx\` — a function component. The server already opened the \`form\` entry; your file adds behavior through hooks and paints the layout. Passing the definition to the hooks types the field names and values:

\`\`\`tsx
import { useActions, useFieldEvent } from "@loopar/document";
import { useForm, useFormEvents, FormLayout } from "@loopar/form";
import { Button } from "@cn/components/ui/button";
import { loopar } from "loopar";
import type definition from "../task.def.ts";

export default function TaskForm() {
  const { getValue, setValue, save } = useForm<typeof definition>();

  // ═══════════════════════════════════════
  // QUICK ACTIONS (buttons in the AppBar)
  // ═══════════════════════════════════════
  useActions({
    complete: (
      <Button onClick={() => { setValue("status", "Completed"); save(); }}>
        Mark complete
      </Button>
    ),
    urgent: (
      <Button variant="secondary" onClick={() => { setValue("priority", "Urgent"); save(); }}>
        Mark urgent
      </Button>
    ),
  });

  // ═══════════════════════════════════════
  // FIELD EVENTS
  // ═══════════════════════════════════════
  useFieldEvent<typeof definition>("priority", "change", () => {
    if (getValue("priority") === "Urgent" && !getValue("due_date")) {
      loopar.notify("Urgent tasks need a due date", "warning");
    }
  });

  // ═══════════════════════════════════════
  // LIFECYCLE (client side)
  // ═══════════════════════════════════════
  useFormEvents({
    validate: ({ title }) => title?.length < 3 && { field: "title", message: "Title too short" },
    afterSave: async () => {
      const stats = await loopar.call("Task", "stats");
      loopar.notify(\`\${stats.open} open tasks\`, "info");
    },
  });

  return <FormLayout />;
}
\`\`\`

The default form fields keep rendering through \`<FormLayout />\` — your function only adds behavior on top. Need fixed flags instead of code? \`export const config = { hasSidebar: false }\` next to the component.

### Step 2: See It in Action

1. Go to **Task Manager** → **Task**
2. Click on any task or create a new one
3. Your custom logic is live!

---

## Summary: Model vs Controller

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                    SERVER-SIDE ARCHITECTURE                 │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   task.def.ts (DEFINITION) — the fields, typed for both ↓   │
│                                                             │
│   task.ts (MODEL)                                           │
│   ├── getFullTitle()      ← Helper method (internal)        │
│   ├── isOverdue()         ← Helper method (internal)        │
│   ├── validate()          ← Lifecycle hook                  │
│   ├── beforeSave()        ← Lifecycle hook                  │
│   └── afterSave()         ← Lifecycle hook                  │
│                                                             │
│   task-controller.ts (CONTROLLER)                           │
│   ├── actionMarkComplete()← POST /api/Task/markComplete     │
│   ├── actionStats()       ← GET  /api/Task/stats            │
│   └── formatTask…()       ← Private helper (no URL access)  │
│                                                             │
│   RULE: Only methods starting with 'action' are URL routes  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
\`\`\`

---

## What You Learned

- **Definition (\`.def.ts\`):** written by the designer; the model and the views take their field types from it
- **Model (\`.ts\`):** Business logic, hooks, helper methods — NOT URL accessible
- **Controller (\`-controller.ts\`):** Only \`action*\` methods are URL accessible; URL = literal method name (\`actionMarkComplete\` → \`markComplete\`)
- **Client (\`client/*.tsx\`):** Optional React function per entry (\`-form\`, \`-list\`, \`-view\`) built on hooks: \`useForm<typeof definition>\`, \`useFormEvents\`, \`useFieldEvent\`, \`useActions\`, \`useHandlers\`

---

## Code Location Summary

| Need | File | URL Accessible |
|------|------|----------------|
| Fields & layout | Definition \`.def.ts\` (designer) | — |
| Validation rules | Model \`.ts\` | ❌ No |
| Helper methods | Model \`.ts\` | ❌ No |
| Lifecycle hooks | Model \`.ts\` | ❌ No |
| API endpoints | Controller \`-controller.ts\` | ✅ Only \`action*\` |
| Functions for other apps | \`.api.ts\` (\`loopar.api()\`) | ❌ No |
| Custom UI | \`client/*.tsx\` | — |

→ Continue to [Tutorial 5: Working with Data](#working-with-data)
`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "5. Working with Data",
            key: "md_working_with_data",
            id: "working-with-data",
            name: "md_working_with_data",
            value: `# Tutorial 5: Working with Data

**Time:** 15 minutes
**Goal:** Query data, create relationships, and work with the database API

---

## What We're Building

We'll extend our Task Manager with:
- A Project entity (to group tasks)
- Relationship between Project and Task
- Queries to fetch related data

---

## Step 1: Create the Project Entity

1. Go to **Core** → **Entity** → **+ New**
2. Configure:

| Field | Value |
|-------|-------|
| **Name** | \`Project\` |
| **Module** | \`task-manager\` |

3. Add fields:
   - **name** (Input, Required)
   - **description** (Textarea)
   - **status** (Select: \`Active\`, \`On Hold\`, \`Completed\`)
   - **start_date** (Date)
   - **end_date** (Date)

4. Save the entity

---

## Step 2: Link Task to Project

1. Open the **Task** entity for editing
2. Add a **Connection** field pointing at the Project entity:
   - **Name:** \`project\`
   - **Label:** \`Project\`
   - **Options:** \`Project\` (the entity it links to)

3. Save the Task entity

Now each task can belong to a project! In \`task.def.ts\` the designer wrote it as:

\`\`\`ts
{ node: "task_project", element: CONNECTION, data: { name: "project", label: "Project", options: "Project" } }
\`\`\`

A connection is checked by the ORM: a task can't point to a project that doesn't exist, and a project with tasks can't be deleted.

---

## Step 3: Fill In the Project Model

Open \`project.ts\` (in \`modules/task-manager/entities/project/\`, written by the designer) and add the project-specific logic:

\`\`\`ts
import { BaseDocument, loopar } from "loopar";
import type definition from "./project.def.ts";

export default interface Project extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], Project> {} }

export default class Project extends BaseDocument {

  // ═══════════════════════════════════════
  // HELPER METHODS
  // ═══════════════════════════════════════

  async getTaskCount() {
    return await loopar.db.count("Task", { project: this.name });
  }

  async getCompletedTaskCount() {
    return await loopar.db.count("Task", {
      project: this.name,
      status: "Completed"
    });
  }

  async getProgress() {
    const total = await this.getTaskCount();
    if (total === 0) return 0;
    const completed = await this.getCompletedTaskCount();
    return Math.round((completed / total) * 100);
  }

  // ═══════════════════════════════════════
  // VALIDATION
  // ═══════════════════════════════════════

  async validate() {
    await super.validate();

    if (this.start_date && this.end_date) {
      if (String(this.end_date) < String(this.start_date)) {
        loopar.throw("End date must be after start date");
      }
    }
  }
}
\`\`\`

---

## Step 4: Fill In the Project Controller

Open \`project-controller.ts\`:

\`\`\`ts
import { BaseController, loopar } from "loopar";

export default class ProjectController extends BaseController {

  // GET /api/Project/tasks?name=PROJECT-001
  async actionTasks() {
    const tasks = await loopar.db.getAll(
      "Task",
      ["name", "title", "status", "priority", "due_date"],
      { project: this.query.name }
    );

    // Order in JS (or use loopar.db.raw for SQL-level ordering)
    tasks.sort((a, b) => String(a.due_date || "").localeCompare(String(b.due_date || "")));

    return {
      project: this.query.name,
      tasks
    };
  }

  // GET /api/Project/stats?name=PROJECT-001
  async actionStats() {
    const project = await loopar.getDocument("Project", this.query.name);   // typed: Project

    const tasks = await loopar.db.getAll(
      "Task",
      ["name", "status", "priority", "due_date"],
      { project: project.name }
    );

    const byStatus: Record<string, number> = {};
    const byPriority: Record<string, number> = {};

    tasks.forEach(task => {
      byStatus[task.status] = (byStatus[task.status] || 0) + 1;
      byPriority[task.priority] = (byPriority[task.priority] || 0) + 1;
    });

    // Calculate overdue tasks
    const today = new Date();
    const overdue = tasks.filter(t =>
      t.due_date &&
      new Date(t.due_date) < today &&
      t.status !== "Completed"
    ).length;

    return {
      project: project.name,
      total: tasks.length,
      progress: await project.getProgress(),
      byStatus,
      byPriority,
      overdue
    };
  }

  // POST /api/Project/checkCompletion
  async actionCheckCompletion() {
    const project = await loopar.getDocument("Project", this.data.name);

    const incompleteTasks = await loopar.db.count("Task", {
      project: project.name,
      status: ["Open", "In Progress"]   // bare array = IN
    });

    if (incompleteTasks === 0) {
      project.status = "Completed";
      await project.save();
      return this.success("Project completed!", { completed: true });
    }

    return { completed: false, remaining: incompleteTasks };
  }
}
\`\`\`

---

## Step 5: Database API Reference

Common database operations:

\`\`\`ts
import { loopar, Op } from "loopar";

// ═══════════════════════════════════════
// GET DOCUMENTS
// ═══════════════════════════════════════

// Get single document by name (full model, with hooks & methods)
const task = await loopar.getDocument("Task", "TASK-0001");

// Get all rows (raw, fast): getAll(entity, fields?, filter?)
const allTasks = await loopar.db.getAll("Task");

// Selected fields + filters
const urgentTasks = await loopar.db.getAll(
  "Task",
  ["name", "title", "due_date"],
  {
    priority: "Urgent",
    status: ["Open", "In Progress"]        // bare array = IN
  }
);

// Operators
const recent = await loopar.db.getAll("Task", ["name", "title"], {
  created_at: { [Op.gte]: "2026-01-01" },
  title: { [Op.like]: "%urgent%" }
});

// Paginated (respects loopar.db.pagination / setPage)
const page = await loopar.db.getList("Task", ["name", "title"], { status: "Open" });

// ═══════════════════════════════════════
// COUNT DOCUMENTS
// ═══════════════════════════════════════

const total = await loopar.db.count("Task", {});
const openCount = await loopar.db.count("Task", { status: "Open" });

// ═══════════════════════════════════════
// CREATE DOCUMENTS
// ═══════════════════════════════════════

const newTask = await loopar.newDocument("Task");
newTask.title = "New Task";
newTask.status = "Open";
newTask.project = "PROJECT-001";
await newTask.save();

// ═══════════════════════════════════════
// UPDATE DOCUMENTS
// ═══════════════════════════════════════

const task = await loopar.getDocument("Task", "TASK-0001");
task.status = "Completed";
await task.save();

// ═══════════════════════════════════════
// DELETE DOCUMENTS
// ═══════════════════════════════════════

const task = await loopar.getDocument("Task", "TASK-0001");
await task.delete();
\`\`\`

---

## What You Learned

- A **Connection** field creates relationships between entities (checked by the ORM)
- \`loopar.getDocument("Project", …)\` returns the \`Project\` model, typed from its definition
- **Model** has helper methods (not URL accessible)
- **Controller** has \`action*\` methods (URL accessible)
- \`loopar.getDocument()\` fetches a single document with its model
- \`loopar.db.getAll(entity, fields, filter)\` queries raw rows
- \`loopar.db.count()\` counts matching documents; bare arrays mean \`IN\`

→ Continue to [Tutorial 6: Forms & Validation](#forms-validation)`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "6. Forms & Validation",
            key: "md_forms_validation",
            id: "forms-validation",
            name: "md_forms_validation",
            value: `# Tutorial 6: Forms & Validation

**Time:** 15 minutes  
**Goal:** Create standalone forms with validation

---

## When to Use Standalone Forms

- Login/registration forms
- Contact forms
- Search forms
- Multi-step wizards
- Forms that don't map directly to an entity

---

## Step 1: Create a Contact Form

1. Go to **Core** → **Form** → **+ New**
2. Configure:

| Field | Value |
|-------|-------|
| **Name** | \`Contact Us\` |
| **Module** | \`task-manager\` |
| **Title** | \`Contact Us\` |

3. Add fields (drag & drop):
   - **name** (Input, Required, Label: "Your Name")
   - **email** (Input with format \`email\`, Required, Label: "Email Address")
   - **subject** (Input, Required, Label: "Subject")
   - **message** (Textarea, Required, Label: "Message")

4. Save the form

---

## Step 2: Create the Form Controller

Saving the form wrote \`modules/task-manager/forms/contact-us/\` with \`contact-us.def.ts\`, \`contact-us.ts\` and \`contact-us-controller.ts\`. Open the controller to handle the submission:

\`\`\`ts
import { FormController } from "loopar";

export default class ContactUsController extends FormController {

  // POST /api/Contact Us/submit
  // publicAction* = works without login (this is a public contact form)
  async publicActionSubmit() {
    const { name, email, subject, message } = this.data;

    // Rules beyond the field formats (the email format is already checked by its element)
    const errors: string[] = [];

    if (!name || name.length < 2) {
      errors.push("Name must be at least 2 characters");
    }

    if (!email) {
      errors.push("Please provide an email address");
    }

    if (!subject || subject.length < 5) {
      errors.push("Subject must be at least 5 characters");
    }

    if (!message || message.length < 20) {
      errors.push("Message must be at least 20 characters");
    }

    if (errors.length > 0) {
      return {
        success: false,
        errors
      };
    }

    // Process the form
    await this.processContactForm({ name, email, subject, message });

    return {
      success: true,
      message: "Thank you for your message! We'll get back to you soon."
    };
  }

  // Private helper (no 'action'/'publicAction' prefix = not URL accessible)
  async processContactForm(data) {
    console.log("Contact form received:", data);
    // Save to database, send email, etc.
  }
}
\`\`\`

> For a **public** form that stores its submissions, the [Contact Form Builder](/website) is usually the better tool: real columns, anti-spam pipeline and notifications without writing a controller.

---

## Step 3: Entity-Level Validation

For entity forms, add validation in the **Model** (\`task.ts\`). Required fields, uniqueness and formats (email, numbers, dates) are already checked from the definition — \`validate()\` is for the entity's own rules:

\`\`\`ts
// task.ts (MODEL) — below the typing lines written by the designer
export default class Task extends BaseDocument {

  async validate() {
    await super.validate();   // required, unique, formats… from the definition

    const errors: string[] = [];

    // Length
    if (this.title && this.title.length < 3) {
      errors.push("Title must be at least 3 characters");
    }

    // Business rules
    if (this.priority === "Urgent" && !this.due_date) {
      errors.push("Urgent tasks must have a due date");
    }

    if (errors.length > 0) {
      loopar.throw(errors.join("\\n"));
    }
  }
}
\`\`\`

---

## Validation Patterns

| Pattern | Definition (\`.def.ts\`) | Model (\`.ts\`) | Controller (\`-controller.ts\`) |
|---------|-------------|-------------|-----------------------------|
| Required / unique / format | ✅ Element properties | — | — |
| Entity validation | — | ✅ \`validate()\` hook | — |
| Form validation | — | — | ✅ In \`action*\` method |
| Business rules | — | ✅ Always | — |
| API input validation | — | — | ✅ Always |

---

## What You Learned

- Standalone forms use **Form Builder** + controller
- Shape checks (required, email, number…) come from the elements and their formats
- Entity validation goes in the Model's \`validate()\` method
- Form validation goes in the Controller's \`action*\` method
- Only \`action*\` methods in controllers are URL accessible

→ Continue to [Tutorial 7: Deploy to Production](#deploy-production)`,
          },
          imageProps: {},
          style: {},
        },
        {
          element: MARKDOWN,
          data: {
            label: "7. Deploy to Production",
            key: "md_deploy_production",
            id: "deploy-production",
            name: "md_deploy_production",
            value: `# Tutorial 7: Deploy to Production

**Time:** 10 minutes  
**Goal:** Create a tenant and deploy your app to production

---

## What We're Doing

1. Create a new tenant for a "client"
2. Install our Task Manager app
3. Configure a domain
4. Deploy to production with SSL

---

## Step 1: Create a New Tenant

1. In your **dev** site, open **Tenant Manager** (or run \`bun run start\` and press \`n\` in the TUI)
2. Click **New**
3. Configure:

| Field | Value |
|-------|-------|
| **Name** | \`acme-corp\` |
| **Domain** | \`acme-corp.localhost\` (for now) |

4. Click **Save**

Loopar creates \`sites/acme-corp/\` with its \`config.json\`. No process is started and no port is assigned: the core already serving your dev site serves this tenant too, by host name.

---

## Step 2: Run the Install Wizard

1. Click **Open** on \`acme-corp\` (or \`o\` in the TUI)
2. You land on \`http://acme-corp.localhost\` with the tenant's install wizard:
   - **Database** — SQLite for testing, or a MySQL/PostgreSQL server
   - **Organization** — \`Acme Corp\`
   - **Administrator** — email and password
3. Log in to the tenant's Desk

---

## Step 3: Install Your App

1. In the tenant's Desk, open **App Manager**
2. Find \`task-manager\` in the available apps
3. Click **Install**

The app is now installed on this tenant with all its modules, entities and pages — the tables are created in the tenant's own database.

---

## Step 4: Build for Production

Your app is its own git repository (\`apps/task-manager\` is ignored by the framework's repo). On the server, bring the framework and the app:

\`\`\`bash
git pull                                              # the framework
git clone <your-repo>/task-manager.git apps/task-manager   # the app (git pull later)
bun run build
bun run prod        # switches the whole core to production
\`\`\`

Production mode is global: every tenant on this core now serves the prebuilt bundle.

---

## Step 5: Assign the Real Domain

You need a domain pointing to the server, with ports 80 and 443 open.

1. Open **Tenant Manager** → \`acme-corp\`
2. Set **Domain** to \`tasks.acme-corp.com\`
3. Click **Save**

Within a minute the core's edge obtains the SSL certificate (Let's Encrypt) automatically and starts serving the domain over HTTPS.

---

## Step 6: Verify Deployment

\`\`\`bash
# The core is up
bun run logs loopar-core

# The domain has its certificate
bun run certs
\`\`\`

Your site is now live at \`https://tasks.acme-corp.com\`!

---

## Congratulations! 🎉

You've completed all the Loopar tutorials!

You now know how to:
- ✅ Create apps and modules
- ✅ Build entities with CRUD
- ✅ Design pages visually
- ✅ Add custom business logic (Model vs Controller)
- ✅ Query and relate data
- ✅ Create forms with validation
- ✅ Deploy to production

## Key Architecture Recap

\`\`\`
/entity-name/
├── entity-name.def.ts          # DEFINITION: fields & layout (written by the designer)
├── entity-name.ts              # MODEL: hooks, helpers (not URL accessible)
├── entity-name-controller.ts   # CONTROLLER: action* methods (URL accessible)
├── entity-name.api.ts          # API: functions for other apps (optional)
└── client/entity-name-form.tsx # CLIENT: React view (optional)
\`\`\`

## Next Steps

- Explore the [Components Reference](/components)
- Check the [API Reference](/api-reference)
- Join our [GitHub community](https://github.com/alphabitech/loopar-framework)

Happy building! 🚀`,
          },
          imageProps: {},
          style: {},
        },
      ],
      imageProps: {},
      style: {},
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Learn Loopar: Step-by-Step Tutorials | Loopar Docs\",\"description\":\"Seven hands-on tutorials: your first app, entities, visual pages, custom code, relations, forms and validation, and deploying a tenant.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

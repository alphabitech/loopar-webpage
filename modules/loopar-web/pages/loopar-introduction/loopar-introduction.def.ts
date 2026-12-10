// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Loopar Introduction",
  module: "loopar-web",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "introduction_menu_content",
      element: MENU_CONTENT,
      data: {},
      elements: [
        {
          node: "what_is_loopar",
          element: DIV,
          data: { label: "What is Loopar?", id: "what-is-loopar" },
          elements: [
            {
              node: "title_what_is_loopar",
              element: HEADING,
              data: { text: "What is Loopar?", level: "h1", size: "display" },
            },
            {
              node: "md_what_is_loopar",
              element: MARKDOWN,
              data: {
                label: "Markdown What is Loopar",
                value: `Loopar is a **full-stack meta-framework** that enables developers to build complete web applications through a visual drag-and-drop interface, while maintaining full programmatic control when needed. Built on modern technologies like Node.js, React, Vite, and Tailwind CSS, Loopar eliminates the traditional barriers between design and development.

Unlike conventional frameworks that require extensive configuration and boilerplate code, Loopar automates the creation of database models, controllers, views, and API endpoints. You design visually, and Loopar generates production-ready code.

\`\`\`bash
# Get started in seconds
npx loopar-install my-project --port 8080
\`\`\`

> The installer handles everything automatically. Once executed, you'll see the complete installation process in your console:

\`\`\`
Installing Loopar...
✓ Creating project structure
✓ Installing dependencies
✓ Configuring environment
✓ Starting application

Loopar initialized on port: 8080
Continue in your browser to complete installation.
\`\`\``,
              },
            },
          ],
        },
        {
          node: "why_loopar",
          element: DIV,
          data: { label: "Why Loopar?", id: "why-loopar" },
          elements: [
            {
              node: "title_why_loopar",
              element: HEADING,
              data: { text: "Why Loopar?", level: "h2", size: "display" },
            },
            {
              node: "md_why_loopar",
              element: MARKDOWN,
              data: {
                label: "Markdown Why Loopar",
                value: `### The Problem with Traditional Development

Building modern web applications typically requires:

* Setting up complex toolchains (bundlers, transpilers, linters)
* Writing repetitive CRUD operations
* Managing database migrations manually
* Integrating multiple frameworks and libraries
* Maintaining separate codebases for frontend and backend

### The Loopar Approach

Loopar provides a **unified development experience** where:

| Traditional Approach                | Loopar Approach                                   |
| ----------------------------------- | ------------------------------------------------- |
| Write database schemas manually     | Define entities visually, schemas auto-generated  |
| Create API endpoints one by one     | REST APIs created automatically for each entity   |
| Build UI components from scratch    | Drag-and-drop interface with 50+ ready components |
| Configure routing manually          | Routes auto-generated based on entity structure   |
| Separate frontend/backend workflows | Single unified workflow in the browser            |`,
              },
            },
          ],
        },
        {
          node: "core_philosophy",
          element: DIV,
          data: { label: "Core Philosophy", id: "core-philosophy" },
          elements: [
            {
              node: "title_core_philosophy",
              element: HEADING,
              data: { text: "Core Philosophy", level: "h2", size: "display" },
            },
            {
              node: "md_core_philosophy",
              element: MARKDOWN,
              data: {
                label: "Markdown Core Philosophy",
                value: `### Self-Recursive Architecture

Loopar is built on a unique **self-recursive architecture**. The framework uses itself to build and extend itself. Every component in the system—including the core Entity model—is an entity that can be modified, extended, or replaced through the same visual interface used for application development.

This means:

* **Entity** creates and manages other entities (including itself)
* **Builders** (FormBuilder, ControllerBuilder, ViewBuilder) are entities that generate other entities
* The framework can evolve and extend its own capabilities dynamically

> Navigate to \`desk/entity/list\` to see how even the core Entity model exists as a self-referential record.

### No-Code Meets Full-Code

Loopar doesn't force you to choose between visual development and traditional coding:

* **No-Code Mode**: Build entire applications using the visual designer—perfect for rapid prototyping, MVPs, or non-technical team members
* **Low-Code Mode**: Extend visual components with custom logic, hooks, and event handlers
* **Full-Code Mode**: Write custom React components, server-side logic, and database queries when you need complete control

All three modes work together seamlessly in the same project.`,
              },
            },
          ],
        },
        {
          node: "key_features",
          element: DIV,
          data: { label: "Key Features", id: "key-features" },
          elements: [
            {
              node: "title_key_features",
              element: HEADING,
              data: { text: "Key Features", level: "h2", size: "display" },
            },
            {
              node: "md_key_features",
              element: MARKDOWN,
              data: {
                label: "Markdown Key Features",
                value: `### Visual Development Environment

* **Drag-and-Drop Designer**: Build interfaces by dragging components onto a canvas
* **Real-Time Preview**: See changes instantly as you design
* **Component Library**: 50+ pre-built components (forms, tables, charts, layouts)
* **Responsive Design**: Built-in responsive controls for all screen sizes

### Automatic Code Generation

* **Database Models**: Define fields visually, get database models automatically
* **REST APIs**: Full CRUD endpoints generated for every entity
* **Controllers**: Server-side logic scaffolded and ready for customization
* **Views**: React components generated from your visual designs

### Multi-Tenant Architecture

* **Single Core**: One process serves every tenant — adding a site doesn't add a process
* **Isolated Databases**: Each tenant has its own database (even a different engine)
* **Shared Codebase**: One deployment updates every tenant
* **Several Websites per Tenant**: Serve many domains from one backend
* **Custom Domains**: Each tenant can use their own domain
* **Tenant-Specific Configuration**: Override settings per tenant

### App System

* **Modular Applications**: Package functionality into installable apps
* **Distribution through Git**: Share apps as repositories and install them per tenant
* **Versioned Updates**: Schema changes migrate per tenant, with a safety backup first
* **Version Control**: Track and manage app versions

### Built-in Business Features

* **Workflows & Kanban**: States and transitions as data, with role checks and a board view
* **Desk Pages & Dashboards**: App home pages and charts built by drag and drop
* **Printing & E-signatures**: Designed print formats with letterheads; documents signed through a link
* **Security**: Roles and per-record scopes, 2FA, social login, anti-spam for public forms
* **Operations**: Scheduled jobs, encrypted backups to S3/SFTP/WebDAV/Google Drive, a built-in Debugger`,
              },
            },
          ],
        },
        {
          node: "technology_stack",
          element: DIV,
          data: { label: "Technology Stack", id: "technology-stack" },
          elements: [
            {
              node: "title_technology_stack",
              element: HEADING,
              data: { text: "Technology Stack", level: "h2", size: "display" },
            },
            {
              node: "subtitle1_el24893011483",
              element: HEADING,
              data: {
                text: "Loopar leverages modern, battle-tested technologies:",
                animation_duration: 1000,
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "row1_el72983246466",
              element: ROW,
              data: { layout: "[50,50]" },
              elements: [
                {
                  node: "mybtr3nso",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "markdown2_el167773978016",
                      element: MARKDOWN,
                      data: {
                        label: "Markdown2",
                        value: `### Frontend

| Technology                               | Purpose                    |
| ---------------------------------------- | -------------------------- |
| [React](https://react.dev/)              | Component-based UI library |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling      |
| [Vite](https://vite.dev/)                | Lightning-fast build tool  |
| [Lucide Icons](https://lucide.dev/)      | Beautiful icon library     |`,
                      },
                    },
                  ],
                },
                {
                  node: "kkmyux4ml",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "markdown1_el129113592042",
                      element: MARKDOWN,
                      data: {
                        label: "Markdown1",
                        value: `### Backend

| Technology                        | Purpose                          |
| --------------------------------- | -------------------------------- |
| [Node.js](https://nodejs.org/)    | JavaScript runtime               |
| [Express](https://expressjs.com/) | Web application framework        |
| [Knex](https://knexjs.org/)       | SQL query builder & schema layer |
| [Socket.IO](https://socket.io/)   | Real-time communication          |
| [PM2](https://pm2.keymetrics.io/) | Process manager                  |`,
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          node: "markdown4_el1179426153707",
          element: MARKDOWN,
          data: {
            label: "Markdown4",
            value: `### Database Support

Loopar supports multiple database engines through its Knex-based data layer:

* **MySQL / MariaDB** — Recommended for production
* **PostgreSQL** — Full support for advanced features (JSONB, etc.)
* **SQLite** — Perfect for development and small deployments
* **SQL Server** — For Microsoft-based infrastructure
* **Oracle** — For enterprise Oracle environments`,
          },
        },
        {
          node: "how_it_works",
          element: DIV,
          data: { label: "How It Works", id: "how-it-works" },
          elements: [
            {
              node: "title_how_it_works",
              element: HEADING,
              data: { text: "How It Works", level: "h2", size: "display" },
            },
            {
              node: "md_how_it_works",
              element: MARKDOWN,
              data: {
                label: "Markdown How It Works",
                animation_duration: 1000,
                value: `### The Development Workflow

![loopar-workflow.svg](/assets/public/loopar-workflow.svg)

### Step-by-Step

1. **Define Entities**: Create data models by specifying fields and their types through the visual interface
2. **Design Views**: Use the drag-and-drop designer to create forms, lists, and pages
3. **Add Logic**: Extend with custom controllers, hooks, and client-side scripts as needed
4. **Deploy**: Your application is production-ready—deploy to any Node.js hosting environment`,
              },
            },
          ],
        },
        {
          node: "who_should_use",
          element: DIV,
          data: { label: "Who Should Use Loopar?", id: "who-should-use" },
          elements: [
            {
              node: "title_who_should_use",
              element: HEADING,
              data: { text: "Who Should Use Loopar?", level: "h2", size: "display" },
            },
            {
              node: "md_who_should_use",
              element: MARKDOWN,
              data: {
                label: "Markdown Who Should Use",
                value: `### Ideal For

* **Startups** needing to build MVPs quickly without sacrificing scalability
* **Agencies** managing multiple client projects with similar requirements
* **Enterprise Teams** building internal tools and dashboards
* **Solo Developers** who want to ship faster without a full team
* **Non-Technical Founders** who want to prototype before hiring developers

### Use Cases

* **Content Management Systems** — Blogs, portfolios, corporate websites
* **Business Applications** — CRM, inventory, project management
* **SaaS Platforms** — Multi-tenant applications with user management
* **Internal Tools** — Admin panels, dashboards, reporting systems
* **E-commerce** — Product catalogs, order management, customer portals`,
              },
            },
          ],
        },
        {
          node: "comparisons",
          element: DIV,
          data: { label: "Comparisons" },
          elements: [
            {
              node: "title_comparisons",
              element: HEADING,
              data: { text: "Comparison with Alternatives", level: "h2", size: "display" },
            },
            {
              node: "md_comparisons",
              element: MARKDOWN,
              data: {
                label: "Markdown Comparisons",
                value: `### vs. Traditional Frameworks (Express, Next.js, Django)

| Aspect          | Traditional                       | Loopar                      |
| --------------- | --------------------------------- | --------------------------- |
| Initial Setup   | Hours of configuration            | Minutes with single command |
| CRUD Operations | Manual implementation             | Auto-generated              |
| Admin Interface | Build from scratch or add library | Built-in Desk interface     |
| Learning Curve  | Framework-specific patterns       | Visual-first approach       |

### vs. No-Code Platforms (Bubble, Webflow)

| Aspect         | No-Code Platforms    | Loopar                        |
| -------------- | -------------------- | ----------------------------- |
| Code Access    | Limited or none      | Full access to generated code |
| Self-Hosting   | Usually not possible | Full control over deployment  |
| Vendor Lock-in | High                 | None—it's open source         |
| Customization  | Platform limitations | Unlimited with custom code    |

### vs. Frappe/ERPNext

| Aspect         | Frappe                      | Loopar                         |
| -------------- | --------------------------- | ------------------------------ |
| Frontend       | Custom framework            | React + modern stack           |
| Learning Curve | Steep, proprietary patterns | Familiar React/Node patterns   |
| Performance    | Python-based                | Node.js with Vite optimization |
| Design System  | Bootstrap-based             | Tailwind CSS utilities         |`,
              },
            },
          ],
        },
        {
          node: "benefits_section",
          element: DIV,
          data: { label: "Benefits", id: "benefits" },
          elements: [
            {
              node: "title_benefits",
              element: HEADING,
              data: { text: "Benefits", level: "h2", size: "display" },
            },
            {
              node: "md_benefits",
              element: MARKDOWN,
              data: {
                label: "Markdown Benefits",
                value: `### For Development Teams

* **Faster Time-to-Market**: Ship features in days instead of weeks
* **Reduced Boilerplate**: Focus on business logic, not repetitive code
* **Consistent Architecture**: Enforced patterns prevent technical debt
* **Easy Onboarding**: New team members can contribute immediately

### For Organizations

* **Lower Development Costs**: Build more with smaller teams
* **Better Collaboration**: Designers and developers work in the same environment
* **Maintainable Codebase**: Generated code follows best practices
* **Future-Proof**: Modern stack ensures long-term viability

### For Individual Developers

* **Full-Stack Capability**: Build complete applications without specialization
* **Portfolio Projects**: Create impressive projects quickly
* **Learning Tool**: Understand how full-stack applications work
* **Freelance Efficiency**: Deliver client projects faster`,
              },
            },
          ],
        },
        {
          node: "whats_next",
          element: DIV,
          data: { label: "What's Next?", id: "whats-next" },
          elements: [
            {
              node: "title_whats_next",
              element: HEADING,
              data: { text: "What's Next?", level: "h2", size: "display" },
            },
            {
              node: "md_whats_next",
              element: MARKDOWN,
              data: {
                label: "Markdown Whats Next",
                value: `Ready to start building with Loopar? Here's your path forward:

1. [Getting Started](/getting-started) — Install Loopar and create your first project
2. [Concepts](/concepts) — Understand the core concepts: Entities, Apps, Builders
3. [Learn](/learn) — Step-by-step tutorials for common use cases

***

### Community & Support

* **GitHub**: [github.com/alphabit-technology/loopar-framework](https://github.com/alphabit-technology/loopar-framework)
* **Issues & Features**: Report bugs or request features on GitHub

> *Loopar is open source and actively maintained. Contributions are welcome!*`,
              },
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Introduction to Loopar | Loopar Docs\",\"description\":\"What Loopar is, how its self-recursive Entity model generates database, API and UI, and when to choose it over traditional and no-code tools.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

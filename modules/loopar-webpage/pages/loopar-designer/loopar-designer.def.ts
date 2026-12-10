// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  __document_status__: "Active",
  name: "Loopar Designer",
  module: "loopar-webpage",
  doc_structure: [
    {
      element: MENU_CONTENT,
      data: { key: "designer_menu_content", id: "designer_menu_content", name: "designer_menu_content" },
      elements: [
        {
          element: MARKDOWN,
          data: {
            label: "Overview",
            key: "md_designer_overview",
            id: "designer-overview",
            name: "md_designer_overview",
            value: `# Visual Designer

The Designer is where you build in Loopar: a drag-and-drop canvas over the document's structure. Every Builder opens one — an **Entity** designs its fields and form, a **Page Builder** its web page, a **View/Form Builder** its views. What you design is the entity's \`structure\`: a JSON tree of elements that Loopar turns into database columns, forms, and rendered pages.

---

## The Workspace

| Zone | What it does |
|------|--------------|
| **Header** | Document name, unsaved-changes indicator, draft-conflict banner |
| **Toolbar** | Undo · Redo · Design/Preview toggle · META · Design AI |
| **Canvas** | Your structure, rendered. Click an element to select it, drag to move it |
| **Right sidebar** | The element palette — or the Element Editor when an element is selected |

The sidebar also carries quick actions: undo/redo, mode toggle, **Save** and close.

## Three tabs

| Tab | Purpose |
|-----|---------|
| **Designer** | The visual canvas |
| **META** | Read-only view of the structure's JSON |
| **Clean** | (Entities) manage orphan database columns |`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "Palette & Drag-and-Drop",
            key: "md_designer_dnd",
            id: "designer-dnd",
            name: "md_designer_dnd",
            value: `# Palette & Drag-and-Drop

The palette groups every element by family — the same taxonomy as the [Components reference](/components):

| Group | Examples |
|-------|----------|
| **Layout** | section, row, col, card, tabs, panel, banner |
| **Design** | title, paragraph, image, markdown, button, feature_card, collection |
| **Form** | input, select, switch, date, currency, form_table, image_input |

Drag an element from the palette into the canvas. Containers accept children according to each element's droppable rules — a \`col\` goes inside a \`row\`, a \`tab\` inside \`tabs\`, and so on. Drag elements within the canvas to reorder or move them between containers.

> On an **Entity**, every Form element you drop becomes a database column when you save — name it in the Element Editor and Loopar handles the schema migration automatically.

## Selecting & deleting

- **Click** an element to select it — the sidebar switches to the Element Editor.
- **Delete** asks for confirmation before removing the element (and its children).

## Keyboard

| Shortcut | Action |
|----------|--------|
| \`Ctrl/Cmd + Z\` | Undo |
| \`Ctrl/Cmd + Shift + Z\` (or \`Ctrl + Y\`) | Redo |

Undo history covers every structural change: drops, moves, deletions and property edits.`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "Element Editor",
            key: "md_designer_editor",
            id: "designer-editor",
            name: "md_designer_editor",
            value: `# Element Editor

Select any element and the sidebar becomes its property editor — the header shows the element type and its key. Properties are organized in tabs:

| Tab | Contents |
|-----|----------|
| **Content** | Label, text, name, options — what the element says |
| **Style** | Classes, spacing, colors, sizing |
| **Animation** | Entrance animation, delay, duration |
| **Advanced** | Visibility, custom attributes |
| *(element-specific)* | Some elements add their own groups — e.g. \`collection\` adds its data source props, form fields add a **Form** tab with \`required\`, \`unique\`, \`format\` and a live **Default value** control |

Edits apply **live**: the canvas updates as you type, and every change lands in the undo history. Switching between elements never leaks values from one to another.

## Naming form fields

For Form elements on an entity, \`name\` is the column name (snake_case). The **format** property on \`input\` (email, int, decimal, currency, date...) controls both validation and the column type — see [Fields & Components](/concepts).`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "Modes, Drafts & Saving",
            key: "md_designer_modes",
            id: "designer-modes",
            name: "md_designer_modes",
            value: `# Modes, Drafts & Saving

## Design ↔ Preview

The toggle switches between:

- **Design** — canvas editable, drag-and-drop active.
- **Preview** — the structure renders exactly as end users will see it, interaction included.

The mode is remembered per document, so you come back where you left off.

## Local drafts

Your work-in-progress is kept as a **local draft** — close the tab and your unsaved changes survive. The header shows an *Unsaved changes* dot until you save.

If the server content changed since your draft (someone else saved, or an app update ran), the Designer shows a **conflict banner**: *Restore anyway* applies your draft over the new server content; *Discard* drops it.

## Saving

**Save** persists the structure to the document. On an **Entity** this is also the moment Loopar migrates the schema: new form elements become columns, changed formats alter them — no migration files, no SQL.

> Saving through the UI also bumps the owning app's version automatically, so the change travels with the app installer.`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "META & Design AI",
            key: "md_designer_power",
            id: "designer-power",
            name: "md_designer_power",
            value: `# META & Design AI

## The META view and button

The **META** tab shows the live JSON of your structure — useful to understand what the canvas is producing, copy it between documents, or debug.

The **META** toolbar button goes further: paste a complete JSON structure and it **replaces** the current one (validated before applying, and undoable like any other change). That's the fastest way to move a design between entities or restore a snippet from the docs.

## Design AI

The **Design AI** button opens a prompt dialog — describe what you want:

> *"Generate a form that allows me to manage inventory data"*

and the assistant produces a structure that lands on the canvas, ready to adjust. Check **Edit current design** to have it modify what is already on the canvas instead of starting over. The structure is validated before it lands — an empty or invalid answer never wipes your design.

Two backends are available in the dialog:

| Backend | Runs | Setup |
|---------|------|-------|
| **Remote** | On the server, through any **OpenAI-compatible** provider | AI Provider + AI Model + AI settings (below) |
| **Local** | In your browser (Gemini Nano, where the browser offers it) | None — quality is limited by the on-device model |

### Configuring a remote provider

1. **AI Provider** → New: a name, the **Base URL** (empty = OpenAI) and the **API Key** (stored encrypted).
2. **AI Model** → New: pick the provider and set the **Model ID** the API expects. Add **Attributes** for request parameters (\`temperature\`, \`max_tokens\`…); numeric values are sent as numbers.
3. **AI** (settings) → choose the model to use.

| Provider | Base URL |
|----------|----------|
| OpenAI | *(empty)* |
| DeepSeek | \`https://api.deepseek.com\` |
| Anthropic | \`https://api.anthropic.com/v1/\` |
| Ollama (self-hosted) | \`http://localhost:11434/v1\` |

Loopar asks for strict JSON-schema output first and falls back to JSON mode, then to free text, so providers with partial support still work.

## Clean — orphan columns (Entities)

When you remove a form element from an entity's structure, its database column stays behind (your data is never dropped silently). The **Clean** tab lists these orphan columns and lets you decide per column:

| Action | Effect |
|--------|--------|
| **Restore** | Bring the column back into the structure |
| **Release** | Keep the column and its data, drop its constraints |
| **Drop** | Delete the column permanently — data is lost (explicit confirmation) |`,
          },
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Visual Designer | Loopar Docs\",\"description\":\"Build forms and pages by drag and drop: palette, element editor, drafts, the META view and AI-assisted design with any OpenAI-compatible provider.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

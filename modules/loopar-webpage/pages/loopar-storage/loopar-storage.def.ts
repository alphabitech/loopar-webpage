// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  __document_status__: "Active",
  name: "Loopar Storage",
  module: "loopar-webpage",
  doc_structure: [
    {
      element: MENU_CONTENT,
      data: { key: "storage_menu_content", id: "storage_menu_content", name: "storage_menu_content" },
      elements: [
        {
          element: MARKDOWN,
          data: {
            label: "Overview",
            key: "md_storage_overview",
            id: "storage-overview",
            name: "md_storage_overview",
            value: `# Storage

Loopar ships a pluggable storage layer. Every uploaded file goes through a **storage driver**; you can keep files on the server (default), push them to a cloud provider like **Cloudinary**, or reference external URLs without storing bytes at all.

---

## How It Works

| Piece | Role |
|-------|------|
| \`loopar.storage\` | Driver registry (\`StorageManager\`) |
| **Active driver** | Receives all *new* uploads |
| **Per-file driver** | Every file records the driver that stored it — reads always go through the *owning* driver |
| \`File Manager\` | The file record: name, size, visibility, \`storage_driver\`, external refs |

Because each file remembers its own driver, **switching the active driver is always safe**: existing assets keep being served by the driver that stored them, only new uploads go to the new provider.

\`\`\`
Upload → active driver (local / cloudinary / ...)
Read   → loopar.storage.for(file.storage_driver)   ← the owner, not the active one
\`\`\``,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "Drivers",
            key: "md_storage_drivers",
            id: "storage-drivers",
            name: "md_storage_drivers",
            value: `# Drivers

| Driver | What it does |
|--------|--------------|
| \`local\` | Default, always registered. Stores binaries under the app/tenant \`uploads/{visibility}/\` folder and serves them at \`/assets/{visibility}/{name}\`. Generates thumbnails when \`sharp\` is available. |
| \`cloudinary\` | Uploads to Cloudinary via its HTTP API; the CDN URL is recorded as \`external_url\`. |
| \`reference\` | Not a real driver — an *import mode*. The file is just a pointer to an external URL: no bytes are stored, \`external_id\` = the URL. |

## Driver contract

Custom providers implement the \`StorageDriver\` contract:

\`\`\`javascript
class MyDriver extends StorageDriver {
  get name() { return "my-provider"; }
  async upload({ buffer, originalName, app, visibility, contentType }) {
    // → { externalId, src, bytes, format, width, height, storedName }
  }
  async importFromUrl({ url, app, visibility }) { /* ... */ }
  async delete({ externalId, storedName, app, visibility }) { /* ... */ }
  deliveryUrl({ externalId, src, transform }) { /* ... */ }
}
\`\`\`

> **Security:** start \`upload()\` with \`assertSafeUpload(originalName, contentType)\` and \`importFromUrl()\` with \`await assertSafeRemoteUrl(url)\` (both from \`core/global/storage/upload-guard.js\`), as the built-in drivers do. They reject active content the browser would run in your origin (HTML, SVG, XML, JS) and URLs that resolve to private or cloud-metadata addresses. See [Security](/security).`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "Configuration",
            key: "md_storage_config",
            id: "storage-config",
            name: "md_storage_config",
            value: `# Configuration

## Cloudinary

Fill in the **Cloudinary** Single entity (Desk → Integrations):

| Field | Description |
|-------|-------------|
| \`cloud_name\` | Your Cloudinary cloud name (required) |
| \`api_key\` | API key (required) |
| \`api_secret\` | API secret (required, stored as password) |
| \`folder_root\` | Folder prefix in Cloudinary (default \`loopar\`) |

## Activating a driver

Set **\`active_storage\`** in **System Settings** to the name of the integration document (e.g. \`Cloudinary\`). On boot, Loopar loads that document, calls its \`buildDriver()\` and activates the driver.

- Saving the integration document re-applies storage automatically (\`loopar.applyStorage()\`) — no restart needed.
- If the active driver is misconfigured or missing, Loopar **falls back to \`local\`** and keeps working.

\`\`\`
System Settings.active_storage = "Cloudinary"
        │
        ▼
getDocument("Cloudinary").buildDriver() → storage.activateDriver(driver)
        │ (on any failure)
        ▼
   fallback: local
\`\`\``,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "File Manager & Mirrors",
            key: "md_storage_files",
            id: "storage-files",
            name: "md_storage_files",
            value: `# File Manager & Mirrors

\`File Manager\` is a **filesystem-backed entity** — file records don't live in the database. Each stored file gets a sidecar mirror, \`{name}.meta.json\`, written atomically next to the asset:

\`\`\`json
{
  "version": 1,
  "name": "team-photo.jpg",
  "type": "image/jpeg",
  "size": 84213,
  "storage_driver": "cloudinary",
  "external_id": "loopar/team-photo",
  "external_url": "https://res.cloudinary.com/...",
  "src": "https://res.cloudinary.com/...",
  "app": "my-app",
  "visibility": "public"
}
\`\`\`

| Field | Purpose |
|-------|---------|
| \`storage_driver\` | Which driver owns this file (\`local\`, \`cloudinary\`, \`reference\`) |
| \`external_id\` / \`external_url\` | Provider identifiers (null for local) |
| \`visible\` | \`public\` or \`private\` (private files are permission-checked) |
| \`app\` | App scope — assets travel with the app installer |

## Serving

Assets are served from \`/assets/{public|private}/{filename}\` (thumbnails under \`/assets/{visibility}/thumbnails/\`). The router resolves the mirror across all asset roots (tenant + apps) and redirects/streams from the owning driver.

## Deduplication

Uploading a file with the **same name into the same app reuses the existing asset** — the mirror is detected and no second upload happens.`,
          },
        },
        {
          element: MARKDOWN,
          data: {
            label: "Uploads",
            key: "md_storage_uploads",
            id: "storage-uploads",
            name: "md_storage_uploads",
            value: `# Uploads from the UI

The form elements \`image_input\` and \`file_input\` handle uploads for you:

1. The user picks a file in the form.
2. On document save, Loopar creates the \`File Manager\` record and hands the bytes to the **active driver**.
3. The field stores a \`file_ref\` and the asset becomes available at \`/assets/{visibility}/{name}\`.

Remote imports work the same way: paste a URL and choose whether to **download** it (bytes go through the driver) or keep it as a **reference** (URL pointer only).

\`\`\`json
{ "element": "image_input", "data": { "name": "cover_image", "label": "Cover" } }
\`\`\``,
          },
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"File Storage & Cloudinary | Loopar Docs\",\"description\":\"Pluggable file storage in Loopar: local and Cloudinary drivers, the File Manager, mirrors, deduplication and uploads from the UI.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  __document_status__: "Active",
  name: "Loopar Email",
  module: "loopar-webpage",
  doc_structure: [
    {
      element: MENU_CONTENT,
      data: { key: "menu_content_email", id: "menu_content_email", name: "menu_content_email" },
      elements: [
        {
          element: DIV,
          data: { label: "Overview", key: "email_overview", id: "email_overview", name: "email_overview" },
          elements: [
            {
              element: HEADING,
              data: {
                key: "title_email_overview",
                text: "Overview",
                size: "display",
                id: "title_email_overview",
                name: "title_email_overview",
                level: "h1",
              },
            },
            {
              element: MARKDOWN,
              data: {
                key: "md_email_overview",
                value: `Loopar includes a built-in email service — \`loopar.mail\` — backed by [Nodemailer](https://nodemailer.com/). It handles SMTP delivery, reusable templates, a persistent send queue with automatic retries, and a ready-to-use contact form element. No third-party email SDK required.

| Capability | Method(s) |
|------------|-----------|
| Send now | \`loopar.mail.send()\` |
| Send a template | \`loopar.mail.sendTemplate()\` |
| Queue for background delivery | \`loopar.mail.queue()\`, \`queueBulk()\` |
| Operate the queue | \`processQueue()\`, \`getQueueStats()\`, \`retryFailed()\`, \`cancelPending()\` |
| Maintenance | \`cleanOldEmails()\`, \`testConnection()\`, \`previewTemplate()\` |`,
              },
            },
          ],
        },
        {
          element: DIV,
          data: { label: "Configuration", key: "email_config", id: "email_config", name: "email_config" },
          elements: [
            {
              element: HEADING,
              data: {
                key: "title_email_config",
                text: "Configuration",
                size: "display",
                id: "title_email_config",
                name: "title_email_config",
                level: "h2",
              },
            },
            {
              element: MARKDOWN,
              data: {
                key: "md_email_config",
                value: `SMTP settings live in the **Email Settings** document (a Single entity). Configure it from the Desk:

| Field | Description |
|-------|-------------|
| \`host\` / \`port\` | SMTP server address and port |
| \`secure\` | Use TLS (1 = on) |
| \`auth_enabled\` | Whether the server requires authentication |
| \`user\` / \`password\` | SMTP credentials |
| \`timeout\` | Connection timeout in milliseconds |
| \`max_connections\` | Pooled connection limit |
| \`rate_limit\` | Max messages per second |
| \`debug\` | Verbose SMTP logging |

The transporter is pooled and created lazily on the first send, so settings changes take effect on the next process restart.`,
              },
            },
          ],
        },
        {
          element: DIV,
          data: { label: "Sending Email", key: "email_send", id: "email_send", name: "email_send" },
          elements: [
            {
              element: HEADING,
              data: {
                key: "title_email_send",
                text: "Sending Email",
                size: "display",
                id: "title_email_send",
                name: "title_email_send",
                level: "h2",
              },
            },
            {
              element: MARKDOWN,
              data: {
                key: "md_email_send",
                value: `## Send Immediately

\`\`\`javascript
import loopar from "loopar";

await loopar.mail.send({
  to: "customer@example.com",
  subject: "Welcome aboard",
  html: "<h1>Welcome!</h1><p>Thanks for joining.</p>",
  text: "Welcome! Thanks for joining.",   // optional plain-text part
  cc: ["manager@example.com"],            // optional
  bcc: ["archive@example.com"],           // optional
  replyTo: "support@example.com",         // optional
  attachments: [                          // optional
    { filename: "guide.pdf", path: "/path/to/guide.pdf" }
  ]
});
\`\`\`

\`send()\` delivers synchronously and throws on failure. For anything non-critical, prefer the queue.`,
              },
            },
          ],
        },
        {
          element: DIV,
          data: { label: "Templates", key: "email_templates", id: "email_templates", name: "email_templates" },
          elements: [
            {
              element: HEADING,
              data: {
                key: "title_email_templates",
                text: "Templates",
                size: "display",
                id: "title_email_templates",
                name: "title_email_templates",
                level: "h2",
              },
            },
            {
              element: MARKDOWN,
              data: {
                key: "md_email_templates",
                value: `Store reusable email bodies as templates and render them with variables:

\`\`\`javascript
await loopar.mail.sendTemplate({
  template: "welcome",
  to: "customer@example.com",
  variables: { name: "John", plan: "Pro" }
});
\`\`\`

Preview a rendered template without sending it:

\`\`\`javascript
const html = await loopar.mail.previewTemplate("welcome", { name: "John" });
\`\`\`

Templates are cached after first load for fast repeated sends.`,
              },
            },
          ],
        },
        {
          element: DIV,
          data: { label: "The Send Queue", key: "email_queue", id: "email_queue", name: "email_queue" },
          elements: [
            {
              element: HEADING,
              data: {
                key: "title_email_queue",
                text: "The Send Queue",
                size: "display",
                id: "title_email_queue",
                name: "title_email_queue",
                level: "h2",
              },
            },
            {
              element: MARKDOWN,
              data: {
                key: "md_email_queue",
                value: `For transactional mail that shouldn't block a request, queue it. Queued messages are persisted, prioritized, and retried automatically.

\`\`\`javascript
// Queue a single message
await loopar.mail.queue({
  to: "customer@example.com",
  subject: "Your invoice",
  html: invoiceHtml,
  priority: "High"      // Urgent | High | Normal | Low
});

// Queue many at once
await loopar.mail.queueBulk(messages, { priority: "Normal" });
\`\`\`

## Processing & Monitoring

\`\`\`javascript
await loopar.mail.processQueue(10);     // send up to 10 pending items
const stats = await loopar.mail.getQueueStats();
await loopar.mail.retryFailed();        // retry failed messages
await loopar.mail.cancelPending(ids);   // cancel queued messages
await loopar.mail.cleanOldEmails(30);   // prune entries older than 30 days
\`\`\`

Failed messages back off through escalating retry delays before being marked as failed.`,
              },
            },
          ],
        },
        {
          element: DIV,
          data: { label: "Contact Form", key: "email_contact", id: "email_contact", name: "email_contact" },
          elements: [
            {
              element: HEADING,
              data: {
                key: "title_email_contact",
                text: "Contact Form",
                size: "display",
                id: "title_email_contact",
                name: "title_email_contact",
                level: "h2",
              },
            },
            {
              element: MARKDOWN,
              data: {
                key: "md_email_contact",
                value: `For public pages, Loopar ships a drag-and-drop **contact_form** element that wires straight into the email service — no controller code needed.

\`\`\`json
{
  "element": "contact_form",
  "data": {
    "label": "Contact us",
    "to": "sales@example.com"
  }
}
\`\`\`

Drop it onto any page in the Page Builder, point it at a recipient, and submissions are delivered (or queued) through \`loopar.mail\`. Spam submissions are filtered out before they reach your inbox.`,
              },
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Email Sending & Queue | Loopar Docs\",\"description\":\"Send email from Loopar immediately or through the queue, then process and monitor every message from the Desk.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

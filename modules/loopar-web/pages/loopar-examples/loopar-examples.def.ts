// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  __document_status__: "Active",
  id: "51",
  name: "Loopar Examples",
  module: "loopar-web",
  doc_structure: [
    {
      element: MENU_CONTENT,
      data: { key: "menu_content_examples", id: "menu_content_examples", name: "menu_content_examples" },
      elements: [
        {
          element: DIV,
          data: { label: "Overview", key: "examples_overview", id: "overview", name: "examples_overview" },
          elements: [
            {
              element: HEADING,
              data: {
                key: "title_overview",
                text: "Examples",
                size: "display",
                id: "title_overview",
                name: "title_overview",
                level: "h1",
              },
              imageProps: {},
              style: {},
            },
            {
              element: MARKDOWN,
              data: {
                key: "md_overview",
                value: `Learn Loopar by exploring practical examples. Each example shows the JSON structure and its rendered preview.

| Example              | Difficulty   | Concepts                 |
| -------------------- | ------------ | ------------------------ |
| **Basic Card**       | Beginner     | Components, data props   |
| **Contact Form**     | Beginner     | Inputs, validation       |
| **Blog Post Entity** | Intermediate | Entities, relationships  |
| **Dashboard Stats**  | Intermediate | Layout, panels           |
| **CRM Contact**      | Advanced     | Complex forms, rows/cols |`,
                id: "md_overview",
                name: "md_overview",
                label: "Md overview",
              },
              imageProps: {},
              style: {},
            },
          ],
          imageProps: {},
          style: {},
        },
        {
          element: DIV,
          data: { label: "Basic Card", key: "example_card", id: "basic-card", name: "example_card" },
          elements: [
            {
              element: HEADING,
              data: {
                key: "title_card",
                text: "Basic Card",
                size: "display",
                id: "title_card",
                name: "title_card",
                level: "h2",
              },
              imageProps: {},
              style: {},
            },
            {
              data: {
                title: "Simple Card Component",
                description: "A basic card with title, content and styling.",
                value: `[
  {
    "element": "card",
    "data": {
      "title": "Welcome to Loopar",
      "description": "Build amazing applications with drag and drop."
    },
    "elements": [
      {
        "element": "paragraph",
        "data": {
          "text": "Loopar is a meta-framework that lets you create full-stack applications visually."
        }
      },
      {
        "element": "button",
        "data": {
          "label": "Get Started",
          "variant": "primary"
        }
      }
    ]
  }
]`,
                key: "adfxdw7is",
                id: "adfxdw7is",
                name: "adfxdw7is",
              },
              element: EXAMPLE_VIEWER,
              imageProps: {},
              style: {},
            },
            {
              element: MARKDOWN,
              data: {
                key: "md_card_explain",
                value: `### Key Points

* **card**: Container component with optional title and description
* **elements**: Child components rendered inside the card
* **button**: Action element with variant styling`,
                id: "md_card_explain",
                name: "md_card_explain",
                label: "Md card explain",
              },
              imageProps: {},
              style: {},
            },
          ],
          imageProps: {},
          style: {},
        },
        {
          element: DIV,
          data: { label: "Contact Form", key: "example_form", id: "contact-form", name: "example_form" },
          elements: [
            {
              element: HEADING,
              data: {
                key: "title_form",
                text: "Contact Form",
                size: "display",
                id: "title_form",
                name: "title_form",
                level: "h2",
              },
              imageProps: {},
              style: {},
            },
            {
              element: EXAMPLE_VIEWER,
              data: {
                title: "Simple Contact Form",
                description: "Form with text inputs, email validation and submit button.",
                value: `[
{
"element": "card",
"data": {
"title": "Contact Us"
},
"elements": [
{
"element": "input",
"data": {
"name": "name",
"label": "Your Name",
"required": true,
"placeholder": "John Doe"
}
},
{
"element": "input",
"data": {
"name": "email",
"label": "Email",
"format": "email",
"required": true,
"placeholder": "john@example.com"
}
},
{
"element": "textarea",
"data": {
"name": "message",
"label": "Message",
"rows": 4,
"placeholder": "How can we help?"
}
},
{
"element": "button",
"data": {
"label": "Send Message",
"variant": "primary",
"type": "submit"
}
}
]
}
]`,
                key: "mh7k0x7wd",
                id: "mh7k0x7wd",
                name: "mh7k0x7wd",
              },
              imageProps: {},
              style: {},
            },
            {
              element: MARKDOWN,
              data: {
                key: "md_form_explain",
                value: `### Input Properties

| Property      | Description                         |
| ------------- | ----------------------------------- |
| \`name\`        | Field identifier for form data      |
| \`label\`       | Display label                       |
| \`format\`      | Validation type (email, phone, url) |
| \`required\`    | Makes field mandatory               |
| \`placeholder\` | Hint text                           |`,
                id: "md_form_explain",
                name: "md_form_explain",
                label: "Md form explain",
              },
              imageProps: {},
              style: {},
            },
          ],
          imageProps: {},
          style: {},
        },
        {
          element: DIV,
          data: { label: "Blog Post", key: "example_blog", id: "blog-post", name: "example_blog" },
          elements: [
            {
              data: {
                title: "Blog Post Form",
                description: "Entity structure for a blog post with category, content editor and status.",
                value: `[
  {
    "element": "input",
    "data": {
      "name": "title",
      "label": "Post Title",
      "required": true
    }
  },
  {
    "element": "select",
    "data": {
      "name": "category",
      "label": "Category",
      "options": "Technology\\nDesign\\nBusiness\\nLifestyle"
    }
  },
  {
    "element": "text_editor",
    "data": {
      "name": "content",
      "label": "Content"
    }
  },
  {
    "element": "image_input",
    "data": {
      "name": "featured_image",
      "label": "Featured Image"
    }
  },
  {
    "element": "select",
    "data": {
      "name": "status",
      "label": "Status",
      "options": "Draft\\nPublished\\nArchived",
      "default": "Draft"
    }
  }
]`,
                key: "q3he5mmkp",
                id: "q3he5mmkp",
                name: "q3he5mmkp",
              },
              element: EXAMPLE_VIEWER,
              imageProps: {},
              style: {},
            },
            {
              element: HEADING,
              data: {
                key: "title_blog",
                text: "Blog Post Entity",
                size: "display",
                id: "title_blog",
                name: "title_blog",
                level: "h2",
              },
              imageProps: {},
              style: {},
            },
            {
              element: MARKDOWN,
              data: {
                key: "md_blog_explain",
                value: `### Entity Components

* **select with options string**: Static options separated by \`\\n\`
* **select with entity**: Use entity name to load dynamic options (e.g., \`"options": "Category"\`)
* **text\\_editor**: Rich text editor for content
* **image\\_input**: File upload for images`,
                id: "md_blog_explain",
                name: "md_blog_explain",
                label: "Md blog explain",
              },
              imageProps: {},
              style: {},
            },
          ],
          imageProps: {},
          style: {},
        },
        {
          element: DIV,
          data: {
            label: "Dashboard Stats",
            key: "example_dashboard",
            id: "dashboard-stats",
            name: "example_dashboard",
          },
          elements: [
            {
              element: HEADING,
              data: {
                key: "title_dashboard",
                text: "Dashboard Stats",
                size: "display",
                id: "title_dashboard",
                name: "title_dashboard",
                level: "h2",
              },
              imageProps: {},
              style: {},
            },
            {
              element: EXAMPLE_VIEWER,
              data: {
                title: "Stats Panel Row",
                description: "Dashboard layout with stat panels in a responsive grid.",
                value: `[
{
"element": "row",
"data": {
"class": "gap-0"
},
"elements": [
{
"element": "col",
"data": { "size": 3 },
"elements": [
{
"element": "panel",
"data": {
"class": "bg-primary/10 p-2 rounded-lg"
},
"elements": [
{
"element": "title",
"data": { "text": "1,234", "size": "lg" }
},
{
"element": "paragraph",
"data": { "text": "Total Users", "class": "text-muted-foreground" }
}
]
}
]
},
{
"element": "col",
"data": { "size": 3 },
"elements": [
{
"element": "panel",
"data": {
"class": "bg-green-500/10 p-4 rounded-lg"
},
"elements": [
{
"element": "title",
"data": { "text": "$45,678", "size": "lg" }
},
{
"element": "paragraph",
"data": { "text": "Revenue", "class": "text-muted-foreground" }
}
]
}
]
},
{
"element": "col",
"data": { "size": 3 },
"elements": [
{
"element": "panel",
"data": {
"class": "bg-orange-500/10 p-4 rounded-lg"
},
"elements": [
{
"element": "title",
"data": { "text": "89%", "size": "lg" }
},
{
"element": "paragraph",
"data": { "text": "Satisfaction", "class": "text-muted-foreground" }
}
]
}
]
},
{
"element": "col",
"data": { "size": 3 },
"elements": [
{
"element": "panel",
"data": {
"class": "bg-red-500/10 p-4 rounded-lg"
},
"elements": [
{
"element": "title",
"data": { "text": "42", "size": "lg" }
},
{
"element": "paragraph",
"data": { "text": "Open Tickets", "class": "text-muted-foreground" }
}
]
}
]
}
]
}
]`,
                key: "ky1cxroyv",
                id: "ky1cxroyv",
                name: "ky1cxroyv",
              },
              imageProps: {},
              style: {},
            },
            {
              element: MARKDOWN,
              data: {
                key: "md_dashboard_explain",
                value: `### Layout System

* **row**: Horizontal container with flexbox
* **col**: Column with \`size\` (1-12 grid system)
* **panel**: Generic container for content
* **class**: Tailwind classes for styling`,
                id: "md_dashboard_explain",
                name: "md_dashboard_explain",
                label: "Md dashboard explain",
              },
              imageProps: {},
              style: {},
            },
          ],
          imageProps: {},
          style: {},
        },
        {
          element: DIV,
          data: { label: "CRM Contact", key: "example_crm", id: "crm-contact", name: "example_crm" },
          elements: [
            {
              element: HEADING,
              data: {
                key: "title_crm",
                text: "CRM Contact Entity",
                size: "display",
                id: "title_crm",
                name: "title_crm",
                level: "h2",
              },
              imageProps: {},
              style: {},
            },
            {
              data: {
                title: "Contact Form with Layout",
                description: "Complex form using rows and columns for organized layout.",
                value: `[
{
"element": "row",
"elements": [
{
"element": "col",
"data": { "size": 6 },
"elements": [
{
"element": "input",
"data": {
"name": "first_name",
"label": "First Name",
"required": true
}
}
]
},
{
"element": "col",
"data": { "size": 6 },
"elements": [
{
"element": "input",
"data": {
"name": "last_name",
"label": "Last Name",
"required": true
}
}
]
}
]
},
{
"element": "row",
"elements": [
{
"element": "col",
"data": { "size": 6 },
"elements": [
{
"element": "input",
"data": {
"name": "email",
"label": "Email",
"format": "email",
"required": true
}
}
]
},
{
"element": "col",
"data": { "size": 6 },
"elements": [
{
"element": "input",
"data": {
"name": "phone",
"label": "Phone",
"format": "phone"
}
}
]
}
]
},
{
"element": "select",
"data": {
"name": "company",
"label": "Company",
"options": "Company"
}
},
{
"element": "input",
"data": {
"name": "job_title",
"label": "Job Title"
}
},
{
"element": "select",
"data": {
"name": "lead_source",
"label": "Lead Source",
"options": "Website\\nReferral\\nSocial Media\\nEvent\\nCold Call\\nOther"
}
},
{
"element": "textarea",
"data": {
"name": "notes",
"label": "Notes",
"rows": 3
}
}
]`,
                key: "sp0w6eh59",
                id: "sp0w6eh59",
                name: "sp0w6eh59",
              },
              element: EXAMPLE_VIEWER,
            },
            {
              element: MARKDOWN,
              data: {
                key: "md_crm_explain",
                value: `### Form Layout Tips

* Use \`row\` + \`col\` for multi-column layouts
* \`size: 6\` \\= 50% width (12-column grid)
* Related fields (first/last name) on same row
* Full-width fields for text areas and selects
* \`options: "Company"\` links to Company entity`,
                id: "md_crm_explain",
                name: "md_crm_explain",
                label: "Md crm explain",
              },
              imageProps: {},
              style: {},
            },
          ],
          imageProps: {},
          style: {},
        },
        {
          element: DIV,
          data: { label: "Feature Cards", key: "example_features", id: "feature-cards", name: "example_features" },
          elements: [
            {
              element: HEADING,
              data: {
                key: "title_features",
                text: "Feature Cards Grid",
                size: "display",
                id: "title_features",
                name: "title_features",
                level: "h2",
              },
              imageProps: {},
              style: {},
            },
            {
              element: EXAMPLE_VIEWER,
              data: {
                title: "Landing Page Features",
                description: "Grid of feature cards with icons, titles and descriptions.",
                value: `[
{
"element": "row",
"elements": [
{
"element": "col",
"elements": [
{
"element": "feature_card",
"data": {
"icon": "Zap",
"title": "Lightning Fast",
"description": "Built on Vite for instant hot reload and optimized builds."
}
}
]
},
{
"element": "col",
"elements": [
{
"element": "feature_card",
"data": {
"icon": "Database",
"title": "Multi-Database",
"description": "Support for MySQL, PostgreSQL and SQLite out of the box."
}
}
]
},
{
"element": "col",
"elements": [
{
"element": "feature_card",
"data": {
"icon": "Users",
"title": "Multi-Tenant",
"description": "Built-in multitenancy with isolated databases per tenant."
}
}
]
}
]
}
]`,
                key: "t9g6ypyit",
                id: "t9g6ypyit",
                name: "t9g6ypyit",
              },
              imageProps: {},
              style: {},
            },
            {
              element: MARKDOWN,
              data: {
                key: "md_features_explain",
                value: `### Feature Card Component

* **icon**: Lucide icon name (Zap, Database, Users, etc.)
* **title**: Feature heading
* **description**: Brief explanation
* Use 3-column grid (\`size: 4\`) for balanced layout`,
                id: "md_features_explain",
                name: "md_features_explain",
                label: "Md features explain",
              },
              imageProps: {},
              style: {},
            },
          ],
          imageProps: {},
          style: {},
        },
      ],
      imageProps: {},
      style: {},
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Examples | Loopar Docs\",\"description\":\"Live examples of Loopar elements and layouts — inputs, entity components, the layout system and feature cards — with their JSON.\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

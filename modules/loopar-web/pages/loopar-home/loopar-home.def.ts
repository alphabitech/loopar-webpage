// The entity's definition, written by the Loopar designer.
export default defineEntity({
  name: "Loopar Home",
  module: "loopar-web",
  enable_history: 0,
  enable_comments: 1,
  doc_structure: [
    {
      node: "particles15",
      element: PARTICLES,
      data: {
        animation_duration: 1000,
        particles_settings: "{\"particles.opacity.value.max\": 0.28, \"particles.opacity.value.min\": 0.08, \"particles.shape.type\": \"square\", \"particles.size.value.max\": 670, \"particles.paint.color.value\": \"#1d1b55\", \"particles.number.value\": \"6\", \"particles.density.enable\": false, \"particles.shape.close\": true, \"particles.size.value.min\": 10, \"particles.paint.fill.enable\": true, \"particles.move.random\": true, \"particles.move.speed.max\": 2, \"particles.move.gravity.enable\": false, \"particles.links.enable\": false, \"particles.move.angle\": 118.8, \"particles.move.speed.min\": 0.2}",
      },
      elements: [
        {
          node: "section14",
          element: SECTION,
          data: { label: "Hero section" },
          elements: [
            {
              node: "banner_image13",
              element: DIV,
              data: { class: "p-2 lg:p-4" },
              elements: [
                {
                  node: "row12",
                  element: ROW,
                  data: {
                    layout: "[50,50]",
                    spacing: "3",
                    horizontal_alignment: "left",
                    vertical_alignment: "center",
                    row_height: "auto",
                    col_padding: "p-0",
                    full_height: false,
                  },
                  elements: [
                    {
                      node: "col9",
                      element: COL,
                      data: { animation: "fade-right" },
                      elements: [
                        {
                          node: "div8",
                          element: DIV,
                          data: { class: "text-center sm:text-left" },
                          elements: [
                            {
                              node: "generic1",
                              element: DIV,
                              data: {
                                class: "inline-block text-xs font-semibold tracking-wider text-primary border border-primary/30 rounded-full px-4 py-1 mb-5",
                                animation_duration: 1000,
                                text: "✦  Open source · MIT licensed · free forever",
                              },
                            },
                            {
                              node: "title2",
                              element: HEADING,
                              data: { text: "The full-stack framework you build visually", class: "mb-4", level: "h1", size: "display" },
                            },
                            {
                              node: "subtitle3",
                              element: HEADING,
                              data: {
                                text: "Define an entity once — Loopar generates the database, REST API, forms and views. Drag, drop, deploy. No boilerplate, no glue code.",
                                class: "text-muted-foreground mb-6",
                                level: "h3",
                                size: "xl",
                              },
                            },
                            {
                              node: "row6",
                              element: ROW,
                              data: {
                                class: "max-w-md",
                                animation_duration: 1000,
                                layout: "[50,50]",
                                spacing: 1,
                                col_padding: "p-0",
                                horizontal_alignment: "left",
                                vertical_alignment: "top",
                                row_height: "auto",
                                full_height: false,
                              },
                              elements: [
                                {
                                  node: "link4",
                                  element: LINK,
                                  data: {
                                    label: "Get Started Free",
                                    animation: "fade-up",
                                    animation_duration: 1000,
                                    to: "/getting-started",
                                    variant: "destructive",
                                  },
                                },
                                {
                                  node: "link5",
                                  element: LINK,
                                  data: { label: "Read the Docs", to: "/Doc", variant: "outline", size: "lg", animation: "fade-up" },
                                },
                              ],
                            },
                            {
                              node: "paragraph7",
                              element: PARAGRAPH,
                              data: { text: "git clone …/loopar-framework my-project && bun install", class: "text-muted-foreground text-sm mt-6 font-mono" },
                            },
                          ],
                        },
                      ],
                    },
                    {
                      node: "col11",
                      element: COL,
                      data: { class: "p-0", animation: "fade-left", animation_duration: 1000 },
                      elements: [
                        {
                          node: "image10",
                          element: IMAGE,
                          data: {
                            class: "p-0",
                            background_size: "contain",
                            animation_duration: 1000,
                            aspect_ratio: "1:1",
                            background_image: [
                              {
                                name: "home-stack.svg",
                                created_at: "2026-05-15T03:03:04.945Z",
                                extention: "svg",
                                size: 5910,
                                app: "loopar-webpage",
                                type: "image",
                                src: "/assets/public/home-stack.svg",
                                previewSrc: "/assets/public/home-stack.svg",
                              },
                            ],
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "section28",
      element: SECTION,
      data: { label: "Value section" },
      elements: [
        {
          node: "row27",
          element: ROW,
          data: {
            layout: "[60,40]",
            spacing: "3",
            horizontal_alignment: "center",
            vertical_alignment: "center",
            col_padding: "p-0",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "col24",
              element: COL,
              data: { animation: "fade-right" },
              elements: [
                {
                  node: "text_block23",
                  element: TEXT_BLOCK,
                  data: {},
                  elements: [
                    {
                      node: "subtitle16",
                      element: HEADING,
                      data: {
                        text: "Visual Development",
                        class: "text-primary uppercase tracking-wider text-sm font-semibold",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "title17",
                      element: HEADING,
                      data: {
                        text: "Drag. Drop. Deploy",
                        class: "mb-4",
                        animation_duration: 1000,
                        level: "h2",
                        size: "display",
                      },
                    },
                    {
                      node: "paragraph18",
                      element: PARAGRAPH,
                      data: {
                        text: "Build complete applications without writing boilerplate. The visual builder lets you design models, pages and entire workflows by dragging components onto a canvas — and you keep full code access the moment you need it. What used to take days now takes minutes.",
                        class: "text-muted-foreground text-lg mb-4",
                      },
                    },
                    {
                      node: "div22",
                      element: DIV,
                      data: {},
                      elements: [
                        {
                          node: "paragraph19",
                          element: PARAGRAPH,
                          data: { text: "✓  No-code for speed — full-code for control", class: "text-muted-foreground mb-2" },
                        },
                        {
                          node: "paragraph20",
                          element: PARAGRAPH,
                          data: { text: "✓  Clean MVC separation that scales with your team", class: "text-muted-foreground mb-2" },
                        },
                        {
                          node: "paragraph21",
                          element: PARAGRAPH,
                          data: {
                            text: "✓  Self-recursive core — Loopar is built with Loopar",
                            class: "text-muted-foreground mb-2",
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              node: "col26",
              element: COL,
              data: { animation: "fade-left" },
              elements: [
                {
                  node: "image25",
                  element: IMAGE,
                  data: {
                    background_size: "contain",
                    animation_duration: 1000,
                    aspect_ratio: "1:1",
                    background_image: [
                      {
                        name: "home-hero.svg",
                        created_at: "2026-05-15T02:38:43.793Z",
                        extention: "svg",
                        size: 6181,
                        app: "loopar-webpage",
                        type: "image",
                        src: "/assets/public/home-hero.svg",
                        previewSrc: "/assets/public/home-hero.svg",
                      },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "section52",
      element: SECTION,
      data: { label: "How section", background_color: { color: "#0d0d14", alpha: 0.6 } },
      elements: [
        {
          node: "text_block32",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-12" },
          elements: [
            {
              node: "subtitle29",
              element: HEADING,
              data: {
                text: "How it works",
                class: "text-primary uppercase tracking-wider text-sm font-semibold",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "title30",
              element: HEADING,
              data: { text: "From visual design to a running application", class: "mb-4", level: "h2", size: "display" },
            },
            {
              node: "paragraph31",
              element: PARAGRAPH,
              data: {
                text: "You design. Loopar parses your definitions, scaffolds every layer and serves the result — a real, production-ready app.",
                class: "text-muted-foreground text-lg max-w-2xl mx-auto",
              },
            },
          ],
        },
        {
          node: "row35",
          element: ROW,
          data: {
            layout: "[100]",
            spacing: "2",
            horizontal_alignment: "center",
            vertical_alignment: "top",
            col_padding: "p-0",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "col34",
              element: COL,
              data: { animation: "zoom-in", animation_duration: 1000 },
              elements: [
                {
                  node: "image33",
                  element: IMAGE,
                  data: {
                    background_image: [
                      { name: "home-architecture.svg", src: "/assets/public/home-architecture.svg" },
                    ],
                    background_size: "contain",
                    aspect_ratio: "16:9",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "row51",
          element: ROW,
          data: {
            layout: "[33,33,33]",
            spacing: "2",
            horizontal_alignment: "center",
            vertical_alignment: "stretch",
            row_height: "auto",
            col_padding: "p-0",
            full_height: false,
          },
          elements: [
            {
              node: "col40",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "panel39",
                  element: PANEL,
                  data: {
                    variant: "gradient",
                    rounded: "xl",
                    bg_color: "secondary",
                    bg_opacity: "25",
                    label: "HW panel 1",
                    class: "p-6 h-full",
                  },
                  elements: [
                    {
                      node: "text_block38",
                      element: TEXT_BLOCK,
                      data: {},
                      elements: [
                        {
                          node: "subtitle36",
                          element: HEADING,
                          data: { text: "1 · Define", class: "mb-2", level: "h3", size: "xl" },
                        },
                        {
                          node: "paragraph37",
                          element: PARAGRAPH,
                          data: {
                            text: "Model entities, pages and workflows visually — or in TypeScript.",
                            class: "text-muted-foreground",
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              node: "col45",
              element: COL,
              data: { animation: "fade-up", animation_delay: "100" },
              elements: [
                {
                  node: "panel44",
                  element: PANEL,
                  data: {
                    variant: "gradient",
                    rounded: "xl",
                    bg_color: "secondary",
                    bg_opacity: "25",
                    label: "HW panel 2",
                    class: "p-6 h-full",
                  },
                  elements: [
                    {
                      node: "text_block43",
                      element: TEXT_BLOCK,
                      data: {},
                      elements: [
                        {
                          node: "subtitle41",
                          element: HEADING,
                          data: { text: "2 · Generate", class: "mb-2", level: "h3", size: "xl" },
                        },
                        {
                          node: "paragraph42",
                          element: PARAGRAPH,
                          data: {
                            text: "The engine scaffolds the schema, API, forms, views and controllers.",
                            class: "text-muted-foreground",
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              node: "col50",
              element: COL,
              data: { animation: "fade-up", animation_delay: "200" },
              elements: [
                {
                  node: "panel49",
                  element: PANEL,
                  data: {
                    variant: "gradient",
                    rounded: "xl",
                    bg_color: "secondary",
                    bg_opacity: "25",
                    label: "HW panel 3",
                    class: "p-6 h-full",
                  },
                  elements: [
                    {
                      node: "text_block48",
                      element: TEXT_BLOCK,
                      data: {},
                      elements: [
                        {
                          node: "subtitle46",
                          element: HEADING,
                          data: { text: "3 · Run", class: "mb-2", level: "h3", size: "xl" },
                        },
                        {
                          node: "paragraph47",
                          element: PARAGRAPH,
                          data: {
                            text: "Ship it — routing, SSR, auth and multi-tenancy are already wired up.",
                            class: "text-muted-foreground",
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "section64",
      element: SECTION,
      data: { label: "Anatomy section" },
      elements: [
        {
          node: "text_block56",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-12" },
          elements: [
            {
              node: "subtitle53",
              element: HEADING,
              data: {
                text: "One definition",
                class: "text-primary uppercase tracking-wider text-sm font-semibold",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "title54",
              element: HEADING,
              data: { text: "The anatomy of an Entity", class: "mb-4", level: "h2", size: "display" },
            },
            {
              node: "paragraph55",
              element: PARAGRAPH,
              data: {
                text: "An Entity is the master builder. From a single definition — one TypeScript file — Loopar produces every layer your app needs — and you can extend any of them.",
                class: "text-muted-foreground text-lg max-w-2xl mx-auto",
              },
            },
          ],
        },
        {
          node: "row63",
          element: ROW,
          data: {
            animation_duration: 1000,
            layout: "[100]",
            spacing: "3",
            col_padding: "p-0",
            horizontal_alignment: "center",
            vertical_alignment: "center",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "col62",
              element: COL,
              data: { animation: "fade-left" },
              elements: [
                {
                  node: "image61",
                  element: IMAGE,
                  data: {
                    background_image: [
                      { name: "home-entity-anatomy.svg", src: "/assets/public/home-entity-anatomy.svg" },
                    ],
                    background_size: "contain",
                    aspect_ratio: "16:9",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "section89",
      element: SECTION,
      data: { label: "Features section", background_color: { color: "#0a0a0f", alpha: 0.8 } },
      elements: [
        {
          node: "text_block67",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-12" },
          elements: [
            {
              node: "subtitle65",
              element: HEADING,
              data: {
                text: "Core Features",
                class: "text-primary uppercase tracking-wider text-sm font-semibold",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "title66",
              element: HEADING,
              data: { text: "A complete platform, not just a framework", class: "mb-4", level: "h2", size: "display" },
            },
          ],
        },
        {
          node: "row74",
          element: ROW,
          data: {
            layout: "[33,33,33]",
            spacing: "2",
            horizontal_alignment: "left",
            vertical_alignment: "stretch",
            col_padding: "p-1",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "col69",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "feature_card68",
                  element: FEATURE_CARD,
                  data: {
                    text: "Routing, SSR, ORM, workflows, backups, multi-tenant and automatic HTTPS — everything you need for production, built in. Nothing else to install.",
                    animation_duration: 1000,
                    variant: "elevated",
                    icon: "Layers",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    align: "start",
                    image_height: "h-44",
                    overlay_intensity: "medium",
                    content_position: "outside",
                    hover_effect: 1,
                    title: "Full-Stack Framework",
                  },
                },
              ],
            },
            {
              node: "col71",
              element: COL,
              data: { animation: "fade-up", animation_delay: "100" },
              elements: [
                {
                  node: "feature_card70",
                  element: FEATURE_CARD,
                  data: {
                    text: "Drag & drop to build complete apps. Define an entity and Loopar generates the schema, API, React forms, list views and controllers.",
                    icon: "MousePointerClick",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    variant: "elevated",
                    image_height: "h-44",
                    align: "start",
                    animation_duration: 1000,
                    title: "Visual Builder",
                  },
                },
              ],
            },
            {
              node: "col73",
              element: COL,
              data: { animation: "fade-up", animation_delay: "200" },
              elements: [
                {
                  node: "feature_card72",
                  element: FEATURE_CARD,
                  data: {
                    text: "Web pages, templates, menus and public workspaces. Manage content visually — perfect for sites, portals and landing pages.",
                    icon: "LayoutTemplate",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    variant: "elevated",
                    image_height: "h-44",
                    align: "start",
                    animation_duration: 1000,
                    title: "Integrated CMS",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "row81",
          element: ROW,
          data: {
            layout: "[33,33,33]",
            spacing: "2",
            horizontal_alignment: "left",
            vertical_alignment: "stretch",
            col_padding: "p-1",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "col76",
              element: COL,
              data: { animation: "fade-up", animation_delay: "100" },
              elements: [
                {
                  node: "feature_card75",
                  element: FEATURE_CARD,
                  data: {
                    text: "Complete authentication with roles and granular permissions — access control at the document, field and action level.",
                    icon: "ShieldCheck",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    variant: "elevated",
                    image_height: "h-44",
                    align: "start",
                    animation_duration: 1000,
                    title: "Auth & Permissions",
                  },
                },
              ],
            },
            {
              node: "col78",
              element: COL,
              data: { animation: "fade-up", animation_delay: "200" },
              elements: [
                {
                  node: "feature_card77",
                  element: FEATURE_CARD,
                  data: {
                    text: "Configurable SMTP, email templates, a persistent send queue and a ready-to-use contact form element.",
                    icon: "Mail",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    variant: "elevated",
                    image_height: "h-44",
                    align: "start",
                    animation_duration: 1000,
                    title: "Email Module",
                  },
                },
              ],
            },
            {
              node: "col80",
              element: COL,
              data: { animation: "fade-up", animation_delay: "300" },
              elements: [
                {
                  node: "feature_card79",
                  element: FEATURE_CARD,
                  data: {
                    text: "MySQL, PostgreSQL, SQLite, SQL Server or Oracle. The Knex-powered layer generates and migrates your schema automatically.",
                    icon: "Database",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    variant: "elevated",
                    image_height: "h-44",
                    align: "start",
                    animation_duration: 1000,
                    title: "Knex Data Layer",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "row88",
          element: ROW,
          data: {
            layout: "[33,33,33]",
            spacing: "2",
            horizontal_alignment: "left",
            vertical_alignment: "stretch",
            col_padding: "p-1",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "col83",
              element: COL,
              data: { animation: "fade-up", animation_delay: "100" },
              elements: [
                {
                  node: "feature_card82",
                  element: FEATURE_CARD,
                  data: {
                    text: "Run many isolated sites from one codebase — each with its own database, domain and configuration.",
                    icon: "Network",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    variant: "elevated",
                    image_height: "h-44",
                    align: "start",
                    animation_duration: 1000,
                    title: "Multi-Tenant",
                  },
                },
              ],
            },
            {
              node: "col85",
              element: COL,
              data: { animation: "fade-up", animation_delay: "200" },
              elements: [
                {
                  node: "feature_card84",
                  element: FEATURE_CARD,
                  data: {
                    text: "One runtime — Bun — and nothing else: no Node, PM2 or reverse proxy. Built-in HTTPS with automatic Let's Encrypt certificates, a CLI and a terminal manager, scaffolding for modules, entities and apps.",
                    icon: "Terminal",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    variant: "elevated",
                    image_height: "h-44",
                    align: "start",
                    animation_duration: 1000,
                    title: "Bun Only, Zero Setup",
                  },
                },
              ],
            },
            {
              node: "col87",
              element: COL,
              data: { animation: "fade-up", animation_delay: "300" },
              elements: [
                {
                  node: "feature_card86",
                  element: FEATURE_CARD,
                  data: {
                    text: "Native hooks for LLMs — add conversational interfaces, smart assistants or AI-powered automation to any app.",
                    icon: "Sparkles",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    variant: "elevated",
                    image_height: "h-44",
                    align: "start",
                    animation_duration: 1000,
                    title: "AI-Ready Architecture",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "row_features4",
          element: ROW,
          data: {
            layout: "[33,33,33]",
            spacing: "2",
            horizontal_alignment: "left",
            vertical_alignment: "stretch",
            col_padding: "p-1",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "col_f4_1",
              element: COL,
              data: { animation: "fade-up", animation_delay: "100" },
              elements: [
                {
                  node: "feature_card_f4_1",
                  element: FEATURE_CARD,
                  data: {
                    text: "Sign in with Google or GitHub out of the box — account linking, verified emails and optional signup, configured per provider.",
                    animation_duration: 1000,
                    variant: "elevated",
                    icon: "Fingerprint",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    align: "start",
                    image_height: "h-44",
                    overlay_intensity: "medium",
                    content_position: "outside",
                    hover_effect: true,
                    title: "OAuth Social Login",
                  },
                },
              ],
            },
            {
              node: "col_f4_2",
              element: COL,
              data: { animation: "fade-up", animation_delay: "200" },
              elements: [
                {
                  node: "feature_card_f4_2",
                  element: FEATURE_CARD,
                  data: {
                    text: "Local files by default, S3-compatible storage or Cloudinary with one setting. Every file remembers its driver, so switching providers never breaks existing assets.",
                    icon: "Cloud",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    variant: "elevated",
                    image_height: "h-44",
                    align: "start",
                    animation_duration: 1000,
                    title: "Pluggable Storage",
                  },
                },
              ],
            },
            {
              node: "col_f4_3",
              element: COL,
              data: { animation: "fade-up", animation_delay: "300" },
              elements: [
                {
                  node: "feature_card_f4_3",
                  element: FEATURE_CARD,
                  data: {
                    text: "First-party web analytics with no external scripts: engagement, scroll depth and campaigns — IPs hashed, bots filtered, opt-out honored.",
                    animation_duration: 1000,
                    variant: "elevated",
                    icon: "LineChart",
                    icon_size: "lg",
                    icon_opacity: "medium",
                    align: "start",
                    image_height: "h-44",
                    overlay_intensity: "medium",
                    content_position: "outside",
                    hover_effect: true,
                    title: "Privacy-first Analytics",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "section97",
      element: SECTION,
      data: { label: "Multitenant section" },
      elements: [
        {
          node: "text_block93",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-12" },
          elements: [
            {
              node: "subtitle90",
              element: HEADING,
              data: {
                text: "Built for scale",
                class: "text-primary uppercase tracking-wider text-sm font-semibold",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "title91",
              element: HEADING,
              data: { text: "One codebase, many tenants", class: "mb-4", level: "h2", size: "display" },
            },
            {
              node: "paragraph92",
              element: PARAGRAPH,
              data: {
                text: "Loopar is multi-tenant from the ground up. One core process serves every tenant — each with its own database, users and domain — while you build and manage them all from the dev site.",
                class: "text-muted-foreground text-lg max-w-2xl mx-auto",
              },
            },
          ],
        },
        {
          node: "row96",
          element: ROW,
          data: {
            layout: "[100]",
            spacing: "2",
            horizontal_alignment: "center",
            vertical_alignment: "top",
            col_padding: "p-0",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "col95",
              element: COL,
              data: { animation: "zoom-in", animation_duration: 1000 },
              elements: [
                {
                  node: "image94",
                  element: IMAGE,
                  data: {
                    background_image: [
                      { name: "home-multitenant.svg", src: "/assets/public/home-multitenant.svg" },
                    ],
                    background_size: "contain",
                    aspect_ratio: "16:9",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "section115",
      element: SECTION,
      data: { label: "Comparison section", background_color: { color: "#0d0d14", alpha: 0.6 } },
      elements: [
        {
          node: "text_block101",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-12" },
          elements: [
            {
              node: "subtitle98",
              element: HEADING,
              data: {
                text: "How it compares",
                class: "text-primary uppercase tracking-wider text-sm font-semibold",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "title99",
              element: HEADING,
              data: { text: "Why teams pick Loopar", class: "mb-4", level: "h2", size: "display" },
            },
            {
              node: "paragraph100",
              element: PARAGRAPH,
              data: {
                text: "The flexibility of full-code, the speed of no-code, and none of the lock-in.",
                class: "text-muted-foreground text-lg max-w-2xl mx-auto",
              },
            },
          ],
        },
        {
          node: "row114",
          element: ROW,
          data: {
            animation_duration: 1000,
            layout: "[33,33,33]",
            gap: 1,
            col_padding: "p-0",
            vertical_alignment: "stretch",
            stack_on: "md",
            reverse_on_mobile: false,
            row_height: "auto",
          },
          elements: [
            {
              node: "col105",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "panel104",
                  element: PANEL,
                  data: {
                    variant: "gradient",
                    rounded: "xl",
                    bg_color: "secondary",
                    bg_opacity: "25",
                    label: "Cmp trad",
                    class: "p-6 h-full",
                  },
                  elements: [
                    {
                      node: "subtitle102",
                      element: HEADING,
                      data: {
                        text: "vs. Traditional frameworks",
                        class: "text-primary text-sm font-semibold uppercase tracking-wider mb-3",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "markdown103",
                      element: MARKDOWN,
                      data: {
                        value: `**Setup** · one command
*vs. hours of config*

**CRUD** · auto-generated
*vs. hand-written*

**Admin UI** · built-in Desk
*vs. build it yourself*`,
                        label: "Cmp trad table",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "col109",
              element: COL,
              data: { animation: "fade-up", animation_delay: "100" },
              elements: [
                {
                  node: "panel108",
                  element: PANEL,
                  data: {
                    variant: "gradient",
                    rounded: "xl",
                    bg_color: "secondary",
                    bg_opacity: "25",
                    label: "Cmp nocode",
                    class: "p-6 h-full",
                  },
                  elements: [
                    {
                      node: "subtitle106",
                      element: HEADING,
                      data: {
                        text: "vs. No-code platforms",
                        class: "text-primary text-sm font-semibold uppercase tracking-wider mb-3",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "markdown107",
                      element: MARKDOWN,
                      data: {
                        value: `**Code access** · full source
*vs. limited or none*

**Self-hosting** · always
*vs. usually not*

**Lock-in** · none — open source
*vs. high*`,
                        label: "Cmp nocode table",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "col113",
              element: COL,
              data: { animation: "fade-up", animation_delay: "200" },
              elements: [
                {
                  node: "panel112",
                  element: PANEL,
                  data: {
                    class: "p-6 h-full",
                    animation_duration: 1000,
                    variant: "gradient",
                    rounded: "xl",
                    padding: "md",
                    bg_color: "secondary",
                    bg_opacity: "25",
                    backdrop_blur: true,
                    border_color: "primary",
                    border_opacity: "20",
                    border_width: "1",
                    glow_color: "none",
                    glow_opacity: "30",
                    hoverable: true,
                    focusable: true,
                  },
                  elements: [
                    {
                      node: "subtitle110",
                      element: HEADING,
                      data: {
                        text: "vs. Frappe / ERPNext",
                        class: "text-primary text-sm font-semibold uppercase tracking-wider mb-3",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "markdown111",
                      element: MARKDOWN,
                      data: {
                        animation_duration: 1000,
                        value: `**Frontend** · React + Vite
*vs. custom framework*

**Stack** · Bun
*vs. Python*

**Styling** · Tailwind CSS
*vs. Bootstrap*`,
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "section128",
      element: SECTION,
      data: { label: "Usecases section" },
      elements: [
        {
          node: "text_block118",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-12" },
          elements: [
            {
              node: "subtitle116",
              element: HEADING,
              data: {
                text: "Use Cases",
                class: "text-primary uppercase tracking-wider text-sm font-semibold",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "title117",
              element: HEADING,
              data: { text: "What will you build?", class: "mb-4", level: "h2", size: "display" },
            },
          ],
        },
        {
          node: "row127",
          element: ROW,
          data: {
            layout: "[25,25,25,25]",
            spacing: "2",
            horizontal_alignment: "left",
            vertical_alignment: "stretch",
            col_padding: "p-1",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "col120",
              element: COL,
              data: { animation: "zoom-in", animation_duration: 1000 },
              elements: [
                {
                  node: "feature_card119",
                  element: FEATURE_CARD,
                  data: {
                    text: "Inventory, HR, accounting — build complete enterprise systems with a modular architecture.",
                    background_image: [
                      {
                        name: "erp.svg",
                        src: "/assets/public/erp.svg",
                        type: "image",
                        extention: "svg",
                        previewSrc: "/assets/public/erp.svg",
                      },
                    ],
                    background_size: "contain",
                    image_height: "h-48",
                    variant: "elevated",
                    animation_duration: 1000,
                    title: "ERP Systems",
                  },
                },
              ],
            },
            {
              node: "col122",
              element: COL,
              data: { animation: "zoom-in", animation_delay: "100", animation_duration: 1000 },
              elements: [
                {
                  node: "feature_card121",
                  element: FEATURE_CARD,
                  data: {
                    text: "Websites, blogs and landing pages. The visual page builder makes content management effortless.",
                    background_image: [
                      {
                        name: "cms.svg",
                        src: "/assets/public/cms.svg",
                        type: "image",
                        extention: "svg",
                        previewSrc: "/assets/public/cms.svg",
                      },
                    ],
                    background_size: "contain",
                    image_height: "h-48",
                    variant: "elevated",
                    animation_duration: 1000,
                    title: "CMS & Portals",
                  },
                },
              ],
            },
            {
              node: "col124",
              element: COL,
              data: { animation: "zoom-in", animation_delay: "200", animation_duration: 1000 },
              elements: [
                {
                  node: "feature_card123",
                  element: FEATURE_CARD,
                  data: {
                    text: "Real-time analytics, KPI tracking and data visualization. Connect any data source.",
                    background_image: [
                      {
                        name: "dashboards.svg",
                        src: "/assets/public/dashboards.svg",
                        type: "image",
                        extention: "svg",
                        previewSrc: "/assets/public/dashboards.svg",
                      },
                    ],
                    background_size: "contain",
                    image_height: "h-48",
                    variant: "elevated",
                    animation_duration: 1000,
                    title: "Dashboards",
                  },
                },
              ],
            },
            {
              node: "col126",
              element: COL,
              data: { animation: "zoom-in", animation_delay: "300", animation_duration: 1000 },
              elements: [
                {
                  node: "feature_card125",
                  element: FEATURE_CARD,
                  data: {
                    text: "Product catalogs, carts, checkout flows and payment gateways. Launch in days, not months.",
                    background_image: [
                      {
                        name: "ecomerce.svg",
                        src: "/assets/public/ecomerce.svg",
                        type: "image",
                        extention: "svg",
                        previewSrc: "/assets/public/ecomerce.svg",
                      },
                    ],
                    background_size: "contain",
                    image_height: "h-48",
                    variant: "elevated",
                    animation_duration: 1000,
                    title: "E-Commerce",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "section147",
      element: SECTION,
      data: { label: "Techstack section", background_color: { color: "#0a0a0f", alpha: 0.8 } },
      elements: [
        {
          node: "text_block130",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10" },
          elements: [
            {
              node: "subtitle129",
              element: HEADING,
              data: { text: "Built on technologies you already know", class: "text-center", level: "h3", size: "xl" },
            },
          ],
        },
        {
          node: "row146",
          element: ROW,
          data: {
            animation_duration: 1000,
            layout: "[20,20,20,20,20]",
            gap: 1,
            col_padding: "p-0",
            vertical_alignment: "center",
            stack_on: "never",
            row_height: "auto",
          },
          elements: [
            {
              node: "col133",
              element: COL,
              data: { animation: "fade-up", class: "text-center" },
              elements: [
                {
                  node: "image131",
                  element: IMAGE,
                  data: {
                    background_image: [
                      {
                        name: "react-original.svg",
                        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
                      },
                    ],
                    background_size: "contain",
                    aspect_ratio: "1:1",
                  },
                },
                {
                  node: "paragraph132",
                  element: PARAGRAPH,
                  data: { text: "React", class: "text-muted-foreground mt-2 text-sm" },
                },
              ],
            },
            {
              node: "col136",
              element: COL,
              data: { animation: "fade-up", animation_delay: "100", class: "text-center" },
              elements: [
                {
                  node: "image134",
                  element: IMAGE,
                  data: {
                    background_image: [
                      {
                        name: "bun-original.svg",
                        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bun/bun-original.svg",
                      },
                    ],
                    background_size: "contain",
                    aspect_ratio: "1:1",
                  },
                },
                {
                  node: "paragraph135",
                  element: PARAGRAPH,
                  data: { text: "Bun", class: "text-muted-foreground mt-2 text-sm" },
                },
              ],
            },
            {
              node: "col139",
              element: COL,
              data: { animation: "fade-up", animation_delay: "200", class: "text-center" },
              elements: [
                {
                  node: "image137",
                  element: IMAGE,
                  data: {
                    background_image: [
                      { name: "logo.svg", src: "https://vitejs.dev/logo.svg" },
                    ],
                    background_size: "contain",
                    aspect_ratio: "1:1",
                  },
                },
                {
                  node: "paragraph138",
                  element: PARAGRAPH,
                  data: { text: "Vite", class: "text-muted-foreground mt-2 text-sm" },
                },
              ],
            },
            {
              node: "col142",
              element: COL,
              data: { animation: "fade-up", animation_delay: "300", class: "text-center" },
              elements: [
                {
                  node: "image140",
                  element: IMAGE,
                  data: {
                    background_image: [
                      {
                        name: "tailwindcss-original.svg",
                        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
                      },
                    ],
                    background_size: "contain",
                    aspect_ratio: "1:1",
                  },
                },
                {
                  node: "paragraph141",
                  element: PARAGRAPH,
                  data: { text: "Tailwind", class: "text-muted-foreground mt-2 text-sm" },
                },
              ],
            },
            {
              node: "col145",
              element: COL,
              data: { animation: "fade-up", animation_delay: "400", class: "text-center" },
              elements: [
                {
                  node: "image143",
                  element: IMAGE,
                  data: {
                    background_image: [
                      {
                        name: "knexjs-original.svg",
                        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/knexjs/knexjs-original.svg",
                      },
                    ],
                    background_size: "contain",
                    aspect_ratio: "1:1",
                  },
                },
                {
                  node: "paragraph144",
                  element: PARAGRAPH,
                  data: { text: "Knex", class: "text-muted-foreground mt-2 text-sm" },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "section167",
      element: SECTION,
      data: { label: "Quickstart section" },
      elements: [
        {
          node: "text_block150",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-12" },
          elements: [
            {
              node: "subtitle148",
              element: HEADING,
              data: {
                text: "Quick Start",
                class: "text-primary uppercase tracking-wider text-sm font-semibold",
                level: "h3",
                size: "xl",
              },
            },
            {
              node: "title149",
              element: HEADING,
              data: { text: "Up and running in under 5 minutes", class: "mb-4", level: "h2", size: "display" },
            },
          ],
        },
        {
          node: "row166",
          element: ROW,
          data: {
            layout: "[33,33,33]",
            spacing: "1",
            horizontal_alignment: "center",
            vertical_alignment: "stretch",
            col_padding: "p-0",
            row_height: "auto",
            full_height: false,
          },
          elements: [
            {
              node: "col155",
              element: COL,
              data: { animation: "fade-right" },
              elements: [
                {
                  node: "panel154",
                  element: PANEL,
                  data: {
                    variant: "gradient",
                    rounded: "xl",
                    bg_color: "secondary",
                    bg_opacity: "20",
                    label: "Step 1 panel",
                    hoverable: true,
                    focusable: true,
                    backdrop_blur: true,
                    border_color: "primary",
                    border_opacity: "20",
                    class: "p-6 relative",
                  },
                  elements: [
                    {
                      node: "generic151",
                      element: DIV,
                      data: {
                        class: "absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-xl font-bold text-secondary",
                        text: "1",
                      },
                    },
                    {
                      node: "subtitle152",
                      element: HEADING,
                      data: { text: "Install", class: "mb-4 mt-4", level: "h3", size: "xl" },
                    },
                    {
                      node: "markdown153",
                      element: MARKDOWN,
                      data: {
                        value: `\`\`\`bash
git clone https://github.com/alphabit-technology/loopar-framework.git my-project
cd my-project && bun install
\`\`\``,
                        label: "Step 1 panel code",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "col160",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "panel159",
                  element: PANEL,
                  data: {
                    variant: "gradient",
                    rounded: "xl",
                    bg_color: "secondary",
                    bg_opacity: "20",
                    label: "Step 2 panel",
                    hoverable: true,
                    focusable: true,
                    backdrop_blur: true,
                    border_color: "primary",
                    border_opacity: "20",
                    class: "p-6 relative",
                  },
                  elements: [
                    {
                      node: "generic156",
                      element: DIV,
                      data: {
                        class: "absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-xl font-bold text-secondary",
                        text: "2",
                      },
                    },
                    {
                      node: "subtitle157",
                      element: HEADING,
                      data: { text: "Set up", class: "mb-4 mt-4", level: "h3", size: "xl" },
                    },
                    {
                      node: "markdown158",
                      element: MARKDOWN,
                      data: {
                        value: `\`\`\`bash
bun run start   # opens the terminal manager, starts the core
# open http://dev.localhost → setup wizard
\`\`\``,
                        label: "Step 2 panel code",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "col165",
              element: COL,
              data: { animation: "fade-left" },
              elements: [
                {
                  node: "panel164",
                  element: PANEL,
                  data: {
                    variant: "gradient",
                    rounded: "xl",
                    bg_color: "secondary",
                    bg_opacity: "20",
                    label: "Step 3 panel",
                    hoverable: true,
                    focusable: true,
                    backdrop_blur: true,
                    border_color: "primary",
                    border_opacity: "20",
                    class: "p-6 relative",
                  },
                  elements: [
                    {
                      node: "generic161",
                      element: DIV,
                      data: {
                        class: "absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-xl font-bold text-secondary",
                        text: "3",
                      },
                    },
                    {
                      node: "subtitle162",
                      element: HEADING,
                      data: { text: "Build", class: "mb-4 mt-4", level: "h3", size: "xl" },
                    },
                    {
                      node: "markdown163",
                      element: MARKDOWN,
                      data: {
                        value: `\`\`\`bash
# design visually in the browser
bun run start   # run again anytime
\`\`\``,
                        label: "Step 3 panel code",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "section176",
      element: SECTION,
      data: { label: "CTA section", background_color: { color: "#1a1a2e", alpha: 0.9 } },
      elements: [
        {
          node: "panel175",
          element: PANEL,
          data: {
            variant: "gradient",
            rounded: "2xl",
            bg_color: "primary",
            bg_opacity: "15",
            label: "CTA panel",
            glow_color: "primary",
            glow_opacity: "30",
            class: "p-12 text-center",
          },
          elements: [
            {
              node: "title168",
              element: HEADING,
              data: { text: "Stop writing boilerplate. Start building.", class: "mb-4", level: "h2", size: "display" },
            },
            {
              node: "paragraph169",
              element: PARAGRAPH,
              data: {
                text: "Join developers shipping faster with Loopar. Open source, MIT licensed, free forever.",
                class: "text-muted-foreground text-lg mb-8 max-w-2xl mx-auto",
              },
            },
            {
              node: "row174",
              element: ROW,
              data: {
                layout: "[50,50]",
                spacing: "4",
                horizontal_alignment: "center",
                vertical_alignment: "top",
                class: "max-w-md mx-auto",
                col_padding: "p-0",
                row_height: "auto",
                full_height: false,
              },
              elements: [
                {
                  node: "col171",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "link170",
                      element: LINK,
                      data: {
                        label: "CTA github",
                        to: "https://github.com/alphabit-technology/loopar-framework",
                        variant: "default",
                        size: "lg",
                        _target: "blank",
                      },
                    },
                  ],
                },
                {
                  node: "col173",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "link172",
                      element: LINK,
                      data: { label: "CTA docs", to: "/Doc", variant: "outline", size: "lg" },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Loopar — Visual Full-Stack Framework for Bun\",\"description\":\"Design entities, pages and forms in the browser and ship the full stack: database, API, React views, multi-tenancy and SSL. Open source, MIT.\",\"og_title\":\"Loopar — design your app in the browser, ship the full stack\",\"image\":\"/assets/public/og-loopar.jpg\"}",
});

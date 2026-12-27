import { defineType, defineField } from "sanity";

export const project = defineType({
  name: "project",
  title: "Projects",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Project Name", type: "string", validation: r => r.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "summary", title: "Short Summary", type: "text", rows: 2 }),
    defineField({ name: "description", title: "Description", type: "text", rows: 5 }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: ["Full Stack", "Backend", "Enterprise Software", "Security", "Other"] },
    }),
    defineField({
      name: "status",
      title: "Project Status",
      type: "string",
      options: { list: ["Completed", "In Progress", "Planned"] },
    }),
    defineField({ name: "technologies", title: "Technologies", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "githubUrl", title: "GitHub URL", type: "url" }),
    defineField({ name: "liveUrl", title: "Live Demo URL", type: "url" }),
    defineField({ name: "featured", title: "Featured Project", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "Display Order", type: "number" }),
  ],
  orderings: [{ title: "Display Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
});
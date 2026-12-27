import { defineType, defineField } from "sanity";

export const achievement = defineType({
  name: "achievement",
  title: "Achievements",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Achievement", type: "string", validation: r => r.required() }),
    defineField({ name: "organization", title: "Organization", type: "string" }),
    defineField({ name: "date", title: "Date", type: "date" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({ name: "url", title: "Credential / Reference URL", type: "url" }),
    defineField({ name: "order", title: "Display Order", type: "number" }),
  ],
});
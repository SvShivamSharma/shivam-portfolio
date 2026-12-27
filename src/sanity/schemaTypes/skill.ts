import { defineType, defineField } from "sanity";

export const skill = defineType({
  name: "skill",
  title: "Skills",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Skill Name", type: "string", validation: r => r.required() }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: ["Programming Languages", "Frontend", "Backend", "Databases", "Tools", "Core Concepts"],
      },
    }),
    defineField({ name: "order", title: "Display Order", type: "number" }),
  ],
  orderings: [{ title: "Display Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
});
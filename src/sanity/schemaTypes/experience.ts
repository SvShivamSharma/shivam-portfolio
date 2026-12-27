
import { defineType, defineField } from "sanity";

export const experience = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    defineField({ name: "company", title: "Company", type: "string", validation: r => r.required() }),
    defineField({ name: "role", title: "Job Title", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "startDate", title: "Start Date", type: "date" }),
    defineField({ name: "endDate", title: "End Date", type: "date" }),
    defineField({ name: "current", title: "Currently Working Here", type: "boolean", initialValue: false }),
    defineField({ name: "description", title: "Role Description", type: "text", rows: 4 }),
    defineField({ name: "responsibilities", title: "Key Contributions", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "technologies", title: "Technologies", type: "array", of: [{ type: "string" }] }),
  ],
});
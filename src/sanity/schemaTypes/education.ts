import { defineType, defineField } from "sanity";

export const education = defineType({
  name: "education",
  title: "Education",
  type: "document",
  fields: [
    defineField({ name: "institution", title: "Institution", type: "string", validation: r => r.required() }),
    defineField({ name: "qualification", title: "Qualification", type: "string" }),
    defineField({ name: "specialization", title: "Specialization", type: "string" }),
    defineField({ name: "startYear", title: "Start Year", type: "number" }),
    defineField({ name: "endYear", title: "End Year", type: "number" }),
    defineField({ name: "score", title: "CGPA / Percentage", type: "string" }),
    defineField({ name: "order", title: "Display Order", type: "number" }),
  ],
});
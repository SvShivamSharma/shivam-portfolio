import { defineType, defineField } from "sanity";

export const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Full Name", type: "string", validation: r => r.required() }),
    defineField({ name: "headline", title: "Professional Headline", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({ name: "bio", title: "About Me", type: "text", rows: 5 }),
    defineField({ name: "resume", title: "Resume PDF", type: "file" }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "array",
      of: [{
        type: "object",
        fields: [
          { name: "platform", title: "Platform", type: "string" },
          { name: "url", title: "URL", type: "url" },
        ],
      }],
    }),
  ],
});
import { type SchemaTypeDefinition } from "sanity";

import { profile } from "./profile";
import { project } from "./project";
import { experience } from "./experience";
import { skill } from "./skill";
import { education } from "./education";
import { achievement } from "./achievement";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    profile,
    project,
    experience,
    skill,
    education,
    achievement,
  ],
};
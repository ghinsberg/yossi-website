// Hebrew strings for the structured data (schema.org) of the Hebrew site.
// Only facts already in data/he/ or the design doc: name, speaker, book title.
import { draft, ok, heSite } from "@/data/he/site";

export const heSeo = {
  personName: heSite.name,
  jobTitle: ok("מרצה"),
  description: heSite.meta.description,
  bookTitle: ok("בחזרה מטואיצ'י"),
};

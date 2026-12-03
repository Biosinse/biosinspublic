# General Competitive Exams — portal foundation

Scope: Biosinse/biosinspublic, /general-exams/ only. No changes to the homepage, existing Biology or Explore routes, English practice app, shared CSS, deployment workflow, or R2 configuration.

The new page module uses the existing pageIntro helper and directory cards, and has its own scoped CSS. The directory includes all 28 states and 8 union territories, ten top-level categories (eight exam categories, subject library and practice), nested family directories, a Karnataka FDA/SDA pathway and 26 planned Kannada chapters. The master catalogue covers 808 entries including subject/practice entries and cross-listed examinations. It is an editorial roadmap rather than a verified inventory of currently active recruitment. Individual entries remain planned until their official source and selection method are checked. Planned entries are deliberately not links.

## Integration handoff (not applied)
In components/pages.mjs, import makeGeneralExamPages from './general-exams.mjs' and insert pages.push(...makeGeneralExamPages()) before the final page mapping. Coordinate with the account editing the homepage to point the new General Competitive Exams tile to /general-exams/. The module is standalone until this registration is added.

## Checks
Run npm run build and npm test after integration. Verify all new routes, mobile/tablet layout, keyboard interaction, existing biology pages and English practice. Chapter content and illustrations are not yet included. Verify the official recruitment syllabus before adding exam-specific facts. Confirm R2 public asset delivery and hosting CSP before adding external image URLs. Do not publish a draft chapter as completed.

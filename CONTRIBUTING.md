# Contributing to BioSins

Thank you for helping keep **BioSins** accurate, open, and free for every learner.

## Ways to Contribute
1. **Report a correction** — typo, outdated answer key, broken figure, or unclear explanation.
2. **Improve or submit a lesson** — Biology notes, CSIR/GATE/NEET/UPESSC revisions, Kannada translations, or general exam studies.
3. **Enhance tools & accessibility** — UI polish, keyboard navigation, contrast fixes, calculators, or tests.

## Content & Accuracy Standards
- Use authoritative primary sources (peer-reviewed literature, standard textbooks, official exam syllabi and final answer keys).
- Clearly distinguish **original practice questions**, **reconstructed questions**, and **authenticated previous-year questions**.
- Keep scientific figures uncropped (`object-fit: contain`) with clear `alt` text, source URL, author credit, and license.
- Never copy copyrighted textbook prose verbatim or invent statistics, testimonials, or exam claims.
- Respect LF line endings (enforced automatically by `.gitattributes`).

## Local Setup & Validation
```bash
npm install
npm run build
npm run test:fast          # quick feedback suite (<5s)
npm test                   # full 680+ test suite
npm run check:lesson dist/academics/undergraduate/cell-biology/cell-membrane/index.html
npm run optimize:images    # production artwork derivatives
```

## Lesson Validation Checklist
Before opening a Pull Request:
- Exactly **one `<h1>`** per page and logical heading order (`h1` → `h2` → `h3`).
- Every `<img>` has meaningful `alt` text (or `alt=""` if purely decorative).
- No inline executable `<script>` tags (only `src=` modules or `type="application/ld+json"`).
- All internal links and `#anchor` fragments resolve inside `dist/`.
- High contrast in both light and dark reading themes.
- Submit changes via a feature branch PR targeting `main`.

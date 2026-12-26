---
name: case-study-text
description: How to lay out headers and body text on portfolio case study pages. Use whenever adding or editing a section, paragraph, caption or header on a case study page (app/*/page.tsx using CaseStudyLayout, or the section components it renders).
---

# Case study text

Section text looks like the Overview: a small mono header, with the text directly under it from the left edge.

## Rules

1. **Two columns when there is space.** From `md` up, text of about four lines or more in one column flows into two columns, like the Overview. Never leave the right half empty beside a long paragraph.
2. **One column when it is short.** Text under about four lines stays in the left column. Below `md` it is always one full-width column.
3. **Never header left, paragraph right.** The second column is only for the same text continuing.
4. **One flowing `<p>`.** Don't split the text by hand into two paragraphs or a grid. The columns balance themselves.
5. **Exception:** text that sits beside a visual, such as the scrolling OnePrep phone, keeps its own column.

## How

Use the shared components and don't write column or width classes by hand:

```tsx
<header className="flex flex-col gap-2xs">
  <CaseStudyHeading title="Context" />
  <CaseStudyText>
    <p>…</p>
  </CaseStudyText>
</header>
```

- `CaseStudyText` (`src/components/ui/CaseStudyText.tsx`) picks one or two columns from the text length.
- `CaseStudyHeading` (`src/components/ui/CaseStudyHeading.tsx`) is the mono header. Use `as="h3"` for a sub-section that shouldn't appear in the side nav.
- The column style itself is `CASE_STUDY_OVERVIEW_COLUMNS_CLASS` in `src/constants/caseStudy.ts`. Change it there so the Overview and every section stay in line.

Check at about 1440, 768 and 375 wide before finishing.

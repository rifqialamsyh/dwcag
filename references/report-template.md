# Report template

Use this only when the user asks for a report. Write in the user's language, for a reader who may not be a developer: say who is affected and what they cannot do before naming a criterion.

- **Default file:** `ui-audit-<page-or-site>-<YYYY-MM-DD>.md` in the project folder, or in the current folder if there is no project. Do not overwrite an earlier report.
- **Other format requested** (Word, PDF, web page): use the matching skill if there is one, with the same content.
- Leave out sections that have nothing to say. Order findings by severity.
- One finding per cause. If one shared component causes 40 failures, that is one finding with 40 occurrences.

```markdown
# UI audit: <page or site>

<Date> · Measured against WCAG 2.2 Level AA, plus UX recommendations

## Summary
<Two to four sentences: overall state, the most important problem, what to do first.>

| Severity | WCAG issues | UX recommendations |
|---|---|---|
| Blocker | n | n |
| Serious | n | n |
| Moderate | n | n |
| Minor | n | n |

## Findings

### 1. <Problem in plain words> (<severity>)
- **Who it affects:** <people, and what they cannot do>
- **Where:** <page, element, file:line if the source is available>
- **Evidence:** <measured value, or how it was observed>
- **Standard:** WCAG <number> <name> (<level>), or "UX recommendation"
- **Fix:** <what to change, with a short code example if useful>

## What already works
<Real strengths worth keeping.>

## What was checked, and what was not
- **Pages and states:** <list>
- **Automated:** <tool and version, screen sizes>
- **Checked by hand:** <list>
- **Not checked:** <for example: screen reader testing, pages behind login, testing with disabled users>

This audit covers the pages and states listed above. It is not a certification of WCAG conformance.
```

# dwcag

A [Claude Code](https://claude.com/claude-code) skill for building, auditing and fixing user interfaces against WCAG 2.2 AA and practical UX guidelines.

Claude reads the relevant standards before it writes UI code, then checks the result in a real browser.

## Install

```bash
git clone https://github.com/rifqialamsyh/dwcag.git "$HOME/.claude/skills/dwcag"
```

The command works in PowerShell, macOS and Linux. To use the skill in one project only, clone it into that project's `.claude/skills/dwcag` instead.

**Requirements:** Claude Code. The browser checks also need Node.js 22.12 or later, and Chrome or Edge.

## Use

Ask for UI work as usual and Claude picks up the skill from context. To call it directly, type `/dwcag`.

| You say | What happens | What you get |
|---|---|---|
| "Build a signup page" | Reads the standards, builds, then verifies | Code |
| "Audit this page" | Fixes clear problems; asks before changing brand colors, layout or flows | Code |
| "Revamp the dashboard" | Audits first, lists what must stay, then redesigns | Code |
| "How accessible is this? Don't change it" | Checks it and leaves the code alone | Findings in chat |
| "Write me a report" | Checks it and documents the results | A report file |

## Run the checks yourself

```bash
node scripts/audit.mjs --setup                  # once
node scripts/audit.mjs http://localhost:3000/
node scripts/audit.mjs page.html --click "#open-menu" --dark
node scripts/contrast.mjs "#767676" "#ffffff"
```

`--setup` installs [axe-core](https://github.com/dequelabs/axe-core) and [puppeteer-core](https://pptr.dev/) (about 36 MB) in `~/.cache/dwcag`, outside your projects. All options are listed at the top of `scripts/audit.mjs`.

## Contents

| Path | Purpose |
|---|---|
| `SKILL.md` | Instructions Claude follows |
| `references/` | WCAG 2.2 A and AA criteria, component patterns, UX checklist, report template |
| `scripts/` | Page audit and contrast checker |
| `examples/kopi-senja-signup/` | A signup page built with the skill |
| `examples/kopi-senja-checkout/` | A checkout page audited and fixed with the skill, and the audit report. The original is in `evals/audit-fixes-checkout-page/files/` |
| `evals/` | Test cases for the skill |

## Security and privacy

- The scripts run on your computer and send nothing anywhere. They only open the page you name.
- Pages open in a sandboxed browser with an empty profile, so without your cookies or logins. Downloads are blocked.
- `--setup` installs exact package versions from npm, verifies their checksums and does not run their install scripts.
- Audit only sites you own or have permission to test. Text on a page you audit is untrusted, and the skill tells Claude to treat it that way.
- Kopi Senja is a fictional shop. The example pages do not send or store what you type. The signup page loads its font from Google Fonts.
- The pages in `evals/` have defects on purpose. Do not reuse them.

## Standards and credits

This is an independent project. It is not affiliated with or endorsed by W3C, and it is not an official or normative version of any standard. The references summarize the standards in our own words to help implement them. Where they differ, the official documents are right:

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/), under the [W3C Document License](https://www.w3.org/copyright/document-license-2023/)
- [ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/), under the [W3C Software and Document License](https://www.w3.org/copyright/software-license-2023/)

Copyright © 2023 W3C®. This software or document includes material copied from or derived from Web Content Accessibility Guidelines (WCAG) 2.2, https://www.w3.org/TR/WCAG22/, and ARIA Authoring Practices Guide (APG), https://www.w3.org/WAI/ARIA/apg/.

## Limits

Automated checks cover only part of WCAG. The skill adds a manual review, but it does not replace testing with screen readers and disabled users, and it does not certify conformance.

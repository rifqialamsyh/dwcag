# UX checklist

Usability beyond WCAG, based on widely used heuristics. These are judgments, not pass/fail rules: report them as recommendations, never as WCAG failures. Use the parts that fit the screen.

## The screen has a job
- A first-time visitor can tell what this is, where they are and what to do next.
- One primary action per view, and it looks like the primary action.
- The most important content comes first, on mobile too.

## Every state is designed
Most interfaces are built only for the happy path. For each view and component, decide what these look like:
- **Loading:** appears for waits over about a second; layout does not jump when content arrives.
- **Empty:** says why it is empty and offers the next step.
- **Error:** says what happened and how to recover, and keeps the user's work.
- **Partial and extreme:** one item, thousands of items, very long names, missing images, slow network.
- **Success:** the user can see that it worked.
- **Interactive:** hover, focus, active, disabled and selected are distinct.

## Feedback and control
- Every action gets a visible response at once.
- Destructive actions can be undone, or are confirmed with the consequence named ("Delete 3 invoices").
- Back, cancel and close always work, and nothing is lost by surprise.

## Forms
- Ask only for what is needed now. Mark optional fields.
- One column; label above field; field width hints at the length of the answer.
- Right `type` and `inputmode`, so phones show the right keyboard.
- Accept the formats people type: spaces in card numbers, +62 or 0 in phone numbers.
- The button says what happens: "Create account", not "Submit".

## Mobile and responsive
- Design the narrow layout on purpose rather than shrinking the wide one. Check 320, 375, 768, 1280 and very wide.
- Touch targets about 44px, with space between them. Main actions within reach of the thumb.
- Nothing depends on hover.
- Input text at least 16px, or iOS zooms in on focus.
- Line length about 45 to 80 characters.

## Navigation
- The current location is visible.
- Labels use the users' words, not internal names.
- Links look like links; things that are not clickable do not look clickable.

## Wording
- Plain, specific and short, in the product's language. Sentence case.
- The same thing has the same name everywhere, from button to confirmation.
- Errors do not blame the user and do not show codes without an explanation.

## Trust and performance
- No dark patterns: no preselected extras, hidden costs, shaming decline buttons or hard-to-find cancellation. Point these out when you find them.
- Set image dimensions to prevent layout shift; lazy-load below the fold only; limit font files.
- Total cost, including shipping and tax, is visible before payment.

## Consistency
- Spacing, type sizes, colors and radii come from the project's tokens, not one-off values.
- Reuse the existing component before creating a new one that does the same job.

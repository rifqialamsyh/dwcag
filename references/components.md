# Component patterns

How common components should behave. Read the entries you need. Behavior follows the WAI-ARIA Authoring Practices: `https://www.w3.org/WAI/ARIA/apg/patterns/`. Check there for widgets not listed.

**First choice: a native element.** It brings role, focus, keyboard and state. **Second: the project's existing component library** (Radix, Headless UI, React Aria, MUI and similar handle most of this). **Last: custom ARIA**, and then all of the behavior is yours to build. A wrong ARIA role is worse than none, because it promises behavior that is not there.

Copyright © 2023 W3C®. This software or document includes material copied from or derived from ARIA Authoring Practices Guide (APG), https://www.w3.org/WAI/ARIA/apg/.

## Contents
Button or link · Icon button · Form field · Checkbox, radio, switch · Dialog · Accordion · Tabs · Menu and navigation dropdown · Combobox · Tooltip · Toast and status · Data table · Carousel · Skip link · Cards · Route changes · Loading · Framework notes

## Button or link
Goes somewhere: `<a href>`. Does something: `<button type="button">`. Never `<div onclick>`. In a form, a button without `type` submits it.

## Icon button
```html
<button type="button" aria-label="Remove House blend">
  <svg aria-hidden="true" focusable="false">...</svg>
</button>
```
In lists, name the item too; ten buttons called "Remove" are useless out of context.

## Form field
```html
<label for="email">Email</label>
<input id="email" name="email" type="email" autocomplete="email" required
       aria-describedby="email-hint email-error" aria-invalid="true">
<p id="email-hint">We send the receipt here.</p>
<p id="email-error">Enter an email address like name@example.com.</p>
```
- Set `aria-invalid` only when there is an error, and remove it once fixed.
- On a failed submit, move focus to the first invalid field, or to an error summary that links to each field on long forms.
- Validate on blur or submit, not on every key press. Keep what the user typed.
- Do not disable the submit button to signal errors: it gives no reason and cannot be focused.

## Checkbox, radio, switch
Use native inputs. To restyle, hide the input visually but keep it focusable (not `display: none`), and show focus on the visible part with `input:focus-visible + .box`. Group with `fieldset` and `legend`. A switch is `<button role="switch" aria-checked>` or a checkbox with `role="switch"`, and applies at once.

## Dialog
Use `<dialog>` with `showModal()`: it makes the background inert, handles Escape and returns focus.
- Name it with `aria-labelledby` pointing at its heading.
- Focus starts on the first useful element; for a destructive action, on the safe choice.
- Always include a visible close or cancel button.
- If built by hand: `role="dialog"`, `aria-modal="true"`, `inert` on the rest of the page, focus in on open, Tab kept inside, Escape closes, focus back to the opener.

## Accordion
`<details><summary>` when the default behavior is enough. Otherwise a `<button aria-expanded aria-controls>` inside the heading.

## Tabs
`role="tablist"`, `tab`, `tabpanel`. Only the selected tab is in the tab order (`tabindex="0"`, others `-1`); arrow keys move between tabs; Home and End jump. `aria-selected` on tabs, `aria-labelledby` on panels. If each tab is its own URL, use plain links in a `nav` instead.

## Menu and navigation dropdown
Site navigation is a **disclosure**: a `<button aria-expanded>` that shows a list of links. Do not use `role="menu"` for it. That role is for app-style action menus and requires arrow keys, Home, End, Escape and type-ahead. Must open on click, not only on hover. Escape closes and returns focus to the button. Mark the current page with `aria-current="page"`.

## Combobox
Hard to build well. Prefer `<select>`, `<datalist>` or a tested library. If custom: `role="combobox"` on the input with `aria-expanded`, `aria-controls` and `aria-activedescendant`; a `listbox` with `option`s; arrows, Enter and Escape; the number of results announced.

## Tooltip
Only for short extra text, never for something essential or interactive. Shows on hover and on focus, closes on Escape, tied with `aria-describedby`. Touch users will not see it. For richer content use a popover opened by a button.

## Toast and status
`role="status"` for confirmations; `role="alert"` for urgent problems only. Keep the empty container in the DOM and put text into it. Do not move focus. If it has an action such as Undo, give enough time or no timeout, and offer the action elsewhere too. Errors that need action belong next to their cause, not in a toast.

## Data table
Real `<table>` with `<caption>`, `<th scope="col">` and `<th scope="row">`. Sortable headers contain a `<button>` and the `th` carries `aria-sort`. On small screens put it in a scroll container with `tabindex="0"`, `role="region"` and a name, or restack rows as cards without losing the header labels.

## Carousel
Question the need first; most content works better as a list or grid. If kept: no autoplay, or a pause button; previous and next buttons with names; hidden slides `inert`.

## Skip link
First focusable element, visible on focus, targets `<main id="main" tabindex="-1">`.

## Cards
One real link in the heading. To make the whole card clickable, stretch that link with `::after`, rather than wrapping everything in one link or adding a click handler to the `div`. Other controls sit above it with `position: relative` and a higher `z-index`.

## Route changes
In single-page apps, on navigation: update `document.title`, move focus to the new `h1` (`tabindex="-1"`) or announce the change, and restore scroll.

## Loading
Set `aria-busy="true"` on the region that is updating. Announce loading once with `role="status"`, not every tick. Skeletons are `aria-hidden="true"`. Reserve space so content does not jump. A loading button keeps its name and focus: use `aria-disabled` and ignore clicks, because `disabled` drops focus.

## Framework notes
- **React and Next.js:** `htmlFor`, `className`; `useId()` for label and error ids; restore focus after conditional rendering removes the focused element; `eslint-plugin-jsx-a11y` catches many of these early.
- **Tailwind:** pair any `outline-none` or `outline-hidden` with a `focus-visible:` ring; `sr-only` for hidden text and `not-sr-only` on focus for skip links; `motion-reduce:` variants. Light grays on white often fail as text: check with `contrast.mjs`.
- **Vue and Svelte:** same rules; transitions can delay focus, so move it after the element has mounted.
- **Laravel Blade and other server templates:** output field errors with their ids and `aria-invalid` from the server, keep old input, and set `lang` from the app locale.

# WCAG 2.2 Level A and AA, by what you are working on

All 55 criteria, grouped by the part of the interface they affect. Read the groups that match the task; read all of them for a full audit.

Tags: **[auto]** the audit script or axe usually catches it. **[part]** a tool catches some cases, so check the rest yourself. **[manual]** only a person or a careful read of the code finds it.

Unofficial summary, not a replacement for the standard. Copyright © 2023 W3C®. This software or document includes material copied from or derived from Web Content Accessibility Guidelines (WCAG) 2.2, https://www.w3.org/TR/WCAG22/.

Official text and techniques: `https://www.w3.org/WAI/WCAG22/Understanding/`. Look there when a case is unclear instead of guessing.

## Contents
1. Page structure and semantics
2. Text and color
3. Images, icons and media
4. Keyboard and focus
5. Pointer and touch
6. Forms and errors
7. Dynamic content and custom widgets
8. Motion and time
9. Navigation and consistency across pages
10. Manual audit pass

## 1. Page structure and semantics
- **1.3.1 Info and Relationships (A) [part]** Structure that is visible also exists in the markup: headings, lists, tables with `th`, grouped fields in `fieldset`/`legend`, landmarks.
- **1.3.2 Meaningful Sequence (A) [manual]** DOM order makes sense when read top to bottom. Watch for `order`, `flex-direction: *-reverse` and grid placement that move things only visually.
- **1.3.4 Orientation (AA) [part]** Works in portrait and landscape; neither is blocked.
- **2.4.1 Bypass Blocks (A) [part]** A way to skip repeated blocks: a skip link, plus landmarks and headings.
- **2.4.2 Page Titled (A) [part]** Each page or route has a unique, descriptive `<title>`. Single-page apps must update it on navigation.
- **2.4.6 Headings and Labels (AA) [manual]** Headings and labels describe their topic or purpose.
- **3.1.1 Language of Page (A) [part]** `<html lang>` is set and matches the actual language of the content.
- **3.1.2 Language of Parts (AA) [manual]** Passages in another language carry their own `lang`.

## 2. Text and color
- **1.4.1 Use of Color (A) [part]** Color is never the only signal. Errors, required fields, chart series, statuses and links inside text also need an icon, text, pattern or underline.
- **1.4.3 Contrast Minimum (AA) [part]** 4.5:1 for text; 3:1 for large text (24px and up, or bold from 18.66px). Includes placeholders, hover states and text over images or gradients. Exempt: disabled controls, logos, pure decoration.
- **1.4.4 Resize Text (AA) [part]** Usable at 200% zoom with nothing cut off. Do not block zoom with `user-scalable=no` or a low `maximum-scale`.
- **1.4.5 Images of Text (AA) [manual]** Use real text, except in logos.
- **1.4.10 Reflow (AA) [part]** At 320 CSS px wide, no scrolling in two directions. Data tables, maps and diagrams may scroll inside their own container.
- **1.4.11 Non-text Contrast (AA) [manual]** 3:1 for what is needed to identify a control or its state (input border, checkbox, toggle, focus ring) and for meaningful parts of icons and charts. If an input is recognizable by its border alone, that border needs 3:1.
- **1.4.12 Text Spacing (AA) [manual]** Nothing is cut off with line height 1.5, paragraph spacing 2em, letter spacing 0.12em and word spacing 0.16em. Fixed heights on text containers are the usual cause.
- **1.4.13 Content on Hover or Focus (AA) [manual]** Tooltips and popovers can be dismissed without moving the pointer (Escape), can be hovered themselves, and stay until dismissed.

## 3. Images, icons and media
- **1.1.1 Non-text Content (A) [part]** Informative images have `alt` that serves the same purpose; decorative ones have `alt=""`; icon-only controls have a name. Tools see a missing `alt`, not a useless one such as `alt="image1"`.
- **1.2.1 Audio-only and Video-only (A) [manual]** Transcript for audio; transcript or audio track for silent video.
- **1.2.2 Captions, Prerecorded (A) [part]** Accurate captions on video with sound.
- **1.2.3 Audio Description or Media Alternative (A) [manual]** Described track or full text alternative for prerecorded video.
- **1.2.4 Captions, Live (AA) [manual]** Captions on live video with sound.
- **1.2.5 Audio Description (AA) [manual]** Audio description on prerecorded video when visuals carry information the sound does not.
- **1.4.2 Audio Control (A) [part]** Audio that plays by itself for over 3 seconds can be paused or muted. Better: do not autoplay sound.

## 4. Keyboard and focus
- **2.1.1 Keyboard (A) [part]** Everything works with a keyboard alone, including custom widgets, drag and drop, and anything that appears on hover.
- **2.1.2 No Keyboard Trap (A) [part]** Focus can always leave a component. A modal dialog may hold focus while open if Escape or a button closes it.
- **2.1.4 Character Key Shortcuts (A) [manual]** Single-letter shortcuts can be turned off, remapped, or work only while the component has focus.
- **2.4.3 Focus Order (A) [part]** Order follows meaning. Dialogs receive focus on open and return it on close. No positive `tabindex`.
- **2.4.7 Focus Visible (AA) [part]** Keyboard focus is always visible. Never remove an outline without a replacement.
- **2.4.11 Focus Not Obscured, Minimum (AA, new in 2.2) [part]** The focused element is not completely hidden by sticky headers, cookie bars or chat widgets. `scroll-padding` helps.

## 5. Pointer and touch
- **2.5.1 Pointer Gestures (A) [manual]** Swipe, pinch or path gestures also have a single-tap way.
- **2.5.2 Pointer Cancellation (A) [manual]** Actions fire on release (`click`), not on press (`mousedown`, `pointerdown`), or can be undone.
- **2.5.3 Label in Name (A) [part]** The accessible name contains the visible label, so voice control works. An `aria-label` that says something else breaks this.
- **2.5.4 Motion Actuation (A) [manual]** Shake or tilt features have a normal control and can be switched off.
- **2.5.7 Dragging Movements (AA, new in 2.2) [manual]** Anything done by dragging can also be done with single clicks or taps: sortable lists, sliders, boards.
- **2.5.8 Target Size, Minimum (AA, new in 2.2) [auto]** Targets are at least 24 by 24 CSS px, or spaced so that a 24px circle on each does not touch another target. Links inside sentences are exempt. 44px is a better goal for touch.

## 6. Forms and errors
- **1.3.5 Identify Input Purpose (AA) [part]** Fields about the user have the right `autocomplete` value: `name`, `email`, `tel`, `street-address`, `current-password`, `new-password`, `one-time-code`.
- **3.2.2 On Input (A) [manual]** Changing a field does not submit, navigate or move focus without warning.
- **3.3.1 Error Identification (A) [manual]** The field in error is identified and the problem is described in text, tied to the field with `aria-describedby` and `aria-invalid`.
- **3.3.2 Labels or Instructions (A) [part]** Every field has a visible, persistent label. A placeholder disappears on typing and is not a label. State formats and required fields up front.
- **3.3.3 Error Suggestion (AA) [manual]** If a fix is known, say it: "Enter a date after today", not "Invalid date".
- **3.3.4 Error Prevention: Legal, Financial, Data (AA) [manual]** Payments, contracts and data deletion can be reversed, checked or confirmed.
- **3.3.7 Redundant Entry (A, new in 2.2) [manual]** Do not ask for the same information twice in one process; prefill it or let the user select it.
- **3.3.8 Accessible Authentication, Minimum (AA, new in 2.2) [manual]** Login needs no memory or puzzle test without an alternative. Allow paste and password managers.

## 7. Dynamic content and custom widgets
- **4.1.2 Name, Role, Value (A) [part]** Every control exposes its name, role and state (`aria-expanded`, `aria-selected`, `aria-checked`), and the state updates. Native elements do this for free.
- **4.1.3 Status Messages (AA) [manual]** Toasts, "3 results", "Saved" and loading states are announced without moving focus, with `role="status"` or `role="alert"`. The live region must exist before its text changes.
- **3.2.1 On Focus (A) [manual]** Focus alone does not submit, open or navigate.
- **1.3.3 Sensory Characteristics (A) [manual]** Instructions do not rely only on shape, position or sound: "the Save button", not "the round button on the right".

## 8. Motion and time
- **2.2.1 Timing Adjustable (A) [manual]** Time limits can be turned off, adjusted or extended. Warn before a session expires.
- **2.2.2 Pause, Stop, Hide (A) [part]** Anything that moves by itself for over 5 seconds, or updates by itself, next to other content can be paused, stopped or hidden: carousels, tickers, animated backgrounds.
- **2.3.1 Three Flashes (A) [manual]** Nothing flashes more than three times per second.
- Good practice beyond AA: respect `prefers-reduced-motion` for movement, parallax and zoom effects.

## 9. Navigation and consistency across pages
- **2.4.4 Link Purpose, In Context (A) [part]** Link text makes sense, alone or with its sentence. Avoid repeated "Read more".
- **2.4.5 Multiple Ways (AA) [manual]** Two or more ways to find a page (menu, search, sitemap), except for steps in a process.
- **3.2.3 Consistent Navigation (AA) [manual]** Repeated navigation keeps the same relative order.
- **3.2.4 Consistent Identification (AA) [manual]** The same function has the same name and icon everywhere.
- **3.2.6 Consistent Help (A, new in 2.2) [manual]** Help or contact options appear in the same relative place on each page.

4.1.1 Parsing was removed in WCAG 2.2. Do not report it.

## 10. Manual audit pass
Run this after the script. It covers what tools miss most often.

1. **Keyboard:** read the script's tab order. Is it logical? For each widget, check in the code that Enter, Space, Escape and arrow keys do what `components.md` says.
2. **Every state:** open dialogs, menus, error states, empty and loading states. Use `--click` to audit them; the script sees only what is on screen.
3. **Names:** read every `alt`, `aria-label` and link text. Would each make sense read aloud with nothing else?
4. **Errors:** submit the form empty and wrong. Is each problem named in text, tied to its field and announced?
5. **Color:** look at the screenshots. Does anything rely on color alone? Check borders, icons and focus rings at 3:1 with `contrast.mjs`.
6. **Text over images and gradients:** axe reports these as undecided. Check the worst spot.
7. **Zoom and spacing:** look for fixed heights and `overflow: hidden` on containers that hold text.
8. **Dynamic updates:** find where content changes without a page load. Is it announced?

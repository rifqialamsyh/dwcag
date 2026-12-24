# UI audit: Kopi Senja checkout page

24 December 2026 · Measured against WCAG 2.2 Level AA, plus UX recommendations

## Summary

The original page looked fine with a mouse on a large screen, but some customers could not use it. People who rely on a keyboard could not remove an item or close the terms popup, and phone users had to scroll sideways to see their cart. The amount to pay also stayed the same when the order changed.

The audit found 18 issues. **14 are fixed and 4 are open.** The most important open one is that nothing happens after a customer completes the form: there is no payment step or confirmation.

| Severity | WCAG issues | UX recommendations | Still open |
|---|---|---|---|
| Blocker | 1 | 0 | 0 |
| Serious | 7 | 2 | 1 |
| Moderate | 4 | 3 | 2 |
| Minor | 0 | 1 | 1 |

- **Blocker:** someone cannot complete a main task.
- **Serious:** very hard to use, or important information is lost or wrong.
- **Moderate:** annoying, with a way around it.
- **Minor:** small friction.

The original page is [`checkout.html` in the test case](../../evals/audit-fixes-checkout-page/files/checkout.html); line numbers below refer to it. The fixed page is [`checkout.html` in this folder](checkout.html).

## Open issues

### 1. Nothing happens after a valid order (Serious)
- **Who it affects:** every customer. After filling in the form and pressing Pay, they see no payment step, confirmation or error, so they may press again or leave.
- **Where:** form submission, lines 61 to 64
- **Evidence:** the code checks the fields and then stops.
- **Standard:** UX recommendation
- **Fix:** connect the payment step, show progress while it runs, and confirm the order with its number and total. The server must work out the amount to charge by itself and not trust the page.

### 2. Removing an item cannot be undone (Moderate)
- **Who it affects:** anyone who taps Remove by mistake, which is easier on a phone or with a hand tremor.
- **Where:** `removeItem`, line 59
- **Evidence:** the item disappears at once and the page offers no way to add it back.
- **Standard:** UX recommendation
- **Fix:** show "House blend 250g removed" with an Undo button, and give the empty cart a link back to the shop.

### 3. Email and phone are only checked for being filled in (Moderate)
- **Who it affects:** customers who make a typing mistake and then never receive their confirmation or delivery call.
- **Where:** form check, line 63
- **Evidence:** the code tests only whether a field is empty, so "abc" is accepted as an email address.
- **Standard:** UX recommendation
- **Fix:** check for a complete email address and a plausible phone number, and accept common formats such as +62 and 0.

### 4. The minus button gives no response at one bag (Minor)
- **Who it affects:** customers who press it to remove the item and see nothing happen.
- **Where:** `step`, line 58
- **Evidence:** the quantity stops at 1 without any visible sign.
- **Standard:** UX recommendation
- **Fix:** show the button as unavailable at 1, using `aria-disabled="true"`.

## Fixed issues

### 5. Remove and Close worked only with a mouse (Blocker)
- **Who it affects:** people using a keyboard, a switch or voice control. They could not remove an item, and once the terms popup was open they could not close it.
- **Where:** lines 44, 45 and 56
- **Evidence:** all three were plain text blocks with a click action. The Tab key never reached them.
- **Standard:** WCAG 2.1.1 Keyboard (A), 4.1.2 Name, Role, Value (A)
- **Fixed:** they are real buttons now.

### 6. The amount to pay never changed (Serious)
- **Who it affects:** every customer who changed their order. The button could show a wrong amount.
- **Where:** lines 53, 58 and 59
- **Evidence:** with 3 bags instead of 2, and again with an item removed, the button still said "Pay Rp 215.000".
- **Standard:** UX recommendation
- **Fixed:** prices and the total update with every change. The unit price of Rp 85.000 is taken from "2 bags, Rp 170.000"; please confirm it. An empty cart shows a message and hides the payment form.

### 7. Keyboard focus was invisible (Serious)
- **Who it affects:** sighted people using a keyboard, who could not tell which control was active.
- **Where:** line 11, which removed the focus outline from the whole page
- **Evidence:** none of the 8 controls reached with Tab showed a focus ring. In text fields the only sign was the blinking cursor.
- **Standard:** WCAG 2.4.7 Focus Visible (AA)
- **Fixed:** every control shows a clear dark outline.

### 8. Form errors were only a red border (Serious)
- **Who it affects:** color-blind and blind customers, who might not notice an error at all, and everyone else, who had to guess what was wrong.
- **Where:** lines 26 and 63
- **Evidence:** an empty form turned four borders red and showed no text.
- **Standard:** WCAG 3.3.1 Error Identification (A), 1.4.1 Use of Color (A)
- **Fixed:** each field says what to enter, and the first problem receives focus.

### 9. Field names disappeared while typing (Serious)
- **Who it affects:** people with memory or attention difficulties, and anyone checking the form before paying. Browsers also could not autofill it reliably.
- **Where:** lines 49 to 52
- **Evidence:** the only label was the placeholder text, and no field stated its purpose to the browser.
- **Standard:** WCAG 3.3.2 Labels or Instructions (A), 1.3.5 Identify Input Purpose (AA)
- **Fixed:** visible labels above each field, and autofill for name, email, phone and address.

### 10. The Pay button was hard to read (Serious)
- **Who it affects:** people with low vision, and anyone outdoors in bright light, on the most important button of the page.
- **Where:** line 27
- **Evidence:** white on orange has a contrast of 2.60:1. The minimum is 4.5:1.
- **Standard:** WCAG 1.4.3 Contrast Minimum (AA)
- **Fixed:** the brand orange is unchanged and the text is now dark, at 6.09:1.

### 11. The page scrolled sideways on phones (Serious)
- **Who it affects:** phone users and people who zoom in. Quantity, price and Remove were off the screen.
- **Where:** line 18, a fixed width of 900 pixels
- **Evidence:** on a screen 320 pixels wide, the page was 604 pixels too wide.
- **Standard:** WCAG 1.4.10 Reflow (AA)
- **Fixed:** the cart rearranges itself on small screens, with no sideways scrolling.

### 12. The terms popup left keyboard users behind it (Serious)
- **Who it affects:** keyboard and screen reader users. The popup covered the page while they kept moving through the hidden controls behind it.
- **Where:** lines 38, 56 and 60
- **Evidence:** with the popup open, all 8 stops of the Tab key were behind it.
- **Standard:** WCAG 2.4.3 Focus Order (A), 2.4.11 Focus Not Obscured (AA)
- **Fixed:** focus moves into the popup and stays there. Escape or Close returns to the button that opened it.

### 13. The terms icon and the logo had no text (Serious)
- **Who it affects:** screen reader users, who heard only "button" with no idea what it does.
- **Where:** lines 36 and 38
- **Evidence:** the icon button had no name and the logo image had no text alternative.
- **Standard:** WCAG 4.1.2 Name, Role, Value (A), 1.1.1 Non-text Content (A)
- **Fixed:** the button is named "Terms". The logo is marked as decorative, because the shop name is written next to it.

### 14. Cart changes were silent, and focus got lost (Moderate)
- **Who it affects:** screen reader users, who were not told that a quantity changed or an item was removed.
- **Where:** lines 58 and 59
- **Evidence:** nothing was announced, and after an item was removed, focus was not moved to another control.
- **Standard:** WCAG 4.1.3 Status Messages (AA), 2.4.3 Focus Order (A)
- **Fixed:** changes are announced with the new total, and focus moves to the next item.

### 15. Pale gray text and input borders (Moderate)
- **Who it affects:** people with low vision, who could miss the shipping note or not see where the fields are.
- **Where:** lines 20 and 25
- **Evidence:** the note had a contrast of 2.32:1 (minimum 4.5:1), and the borders 1.60:1 (minimum 3:1).
- **Standard:** WCAG 1.4.3 Contrast Minimum (AA), 1.4.11 Non-text Contrast (AA)
- **Fixed:** darker grays, at 5.32:1 and 4.54:1.

### 16. The banner never stopped moving (Moderate)
- **Who it affects:** people who are easily distracted or get motion sickness.
- **Where:** line 15
- **Evidence:** the animation ran without end, also when the device was set to reduce motion.
- **Standard:** WCAG 2.2.2 Pause, Stop, Hide (A)
- **Fixed:** it stops within 5 seconds, and does not move at all with reduced motion on.

### 17. Language, headings and table structure were missing from the code (Moderate)
- **Who it affects:** screen reader users, who may hear the wrong pronunciation and cannot tell which value belongs to which column.
- **Where:** lines 2 and 42 to 46
- **Evidence:** no page language, a skipped heading level, and a cart table without headers.
- **Standard:** WCAG 3.1.1 Language of Page (A), 1.3.1 Info and Relationships (A)
- **Fixed:** all three are in place, with no visible change.

### 18. Small buttons and small input text (Moderate)
- **Who it affects:** phone users and people with limited fine motor control. iPhones also zoom in when input text is under 16 pixels.
- **Where:** lines 22 and 25
- **Evidence:** the quantity buttons were 16 by 16 pixels and the input text 13.3 pixels. The buttons met the WCAG minimum only because of the space around them.
- **Standard:** UX recommendation
- **Fixed:** the buttons are 32 by 32 pixels and the input text is 16 pixels.

## What already worked

- One clear path: order, details, pay.
- The amount is on the Pay button, so customers see it right before they commit.
- Only four fields, with nothing unnecessary.
- The page can be zoomed, and has a clear title.

## What was checked, and what was not

- **States:** the page itself, the open terms popup, form errors, changed quantities and an empty cart.
- **Automated:** axe-core 4.14.1 in Chrome at 1280, 768 and 320 pixels wide. The original had 4 failed rules; the fixed page has none in the page, popup and error states.
- **By scripted keyboard test:** every control, the popup, removing items, form errors, and the total after each change.
- **By hand:** the code, colors of borders and states, reading order, and wording.
- **Not checked:** real screen readers, real phones, browsers other than Chrome, testing with disabled customers, and the payment step, which does not exist yet.

This audit covers the page and states listed above. It is not a certification of WCAG conformance.

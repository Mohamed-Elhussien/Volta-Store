# 6. Testing

All tests here are manual. Run `npm run dev`, use a fresh browser profile (or clear localStorage), and record the result in the last column.

## Automated checks

| Command | Expected |
|---|---|
| `npm run typecheck` | No errors |
| `npm run lint` | No errors |
| `npm run build` | Succeeds; `/` is static, `/products` is dynamic |

## Manual test cases

### Authentication

| ID | Steps | Expected | Result |
|---|---|---|---|
| TC-01 | Open `/register`, submit empty | Errors under name, email, password, confirmation | |
| TC-02 | Register with password `abc` | "Use at least 8 characters with a letter and a number." | |
| TC-03 | Register with mismatched confirmation | "Passwords do not match." | |
| TC-04 | Register with valid data | Redirect to `/login` with "Account created" banner | |
| TC-05 | Register again with the same email | "An account with this email already exists." | |
| TC-06 | Log in with a wrong password | "Email or password is incorrect." | |
| TC-07 | Log in with the new account | Redirect to home; navbar shows your name | |
| TC-08 | Log in with `demo@volta.store` / `Demo1234` | Works | |
| TC-09 | Click log out | Navbar shows "Sign in"; redirected to home | |
| TC-10 | Signed out, open `/checkout` | Redirect to `/login?next=/checkout`; after login you land on checkout | |

### Browsing

| ID | Steps | Expected | Result |
|---|---|---|---|
| TC-11 | Open home | Hero, categories, staff picks, best sellers, offers all show | |
| TC-12 | Click the Monitors tile | `/products?category=Monitors` with only monitors | |
| TC-13 | Search `keyboard` | Only keyboards; count updates | |
| TC-14 | Search `zzzz` | Empty state with "Clear filters" | |
| TC-15 | Sort by price low to high, then high to low | Order reverses; URL contains `sort=` | |
| TC-16 | Sort by name A to Z | Alphabetical | |
| TC-17 | Combine category and search, then press Back | Previous filter state returns | |
| TC-18 | Check every product card | Photo matches the name and `imageAlt` (see image-checklist.md) | |

### Cart

| ID | Steps | Expected | Result |
|---|---|---|---|
| TC-19 | Click Add to cart on any card | Button shows "Added"; navbar count is 1 immediately | |
| TC-20 | Add the same product again | Quantity becomes 2, still one line | |
| TC-21 | Refresh the page | Count and cart contents remain | |
| TC-22 | Press plus until 10, then once more | Stays at 10; plus is disabled | |
| TC-23 | Press minus at 1 | Stays at 1; minus is disabled | |
| TC-24 | Type `5` in the quantity field | Quantity 5; totals update | |
| TC-25 | Click Remove | Line disappears; totals update | |
| TC-26 | Click Empty cart | Empty state with "Back to the homepage" | |
| TC-27 | Add an item in one tab, then refresh a second open tab | The item appears (there is no live sync between tabs; the last write wins) | |

### Billing

| ID | Steps | Expected | Result |
|---|---|---|---|
| TC-28 | Cart with one item at 99 | Subtotal 99.00, delivery 25.00, VAT 13.86, total 137.86 | |
| TC-29 | Cart with subtotal of 1000 or more | Delivery shows Free | |
| TC-30 | Cart with subtotal 999 | Delivery 25.00 and hint "Add $1.00 more" | |

### Checkout and receipt

| ID | Steps | Expected | Result |
|---|---|---|---|
| TC-31 | Open checkout with an empty cart | "There is nothing to check out." | |
| TC-32 | Submit checkout with empty fields | Errors on all four fields; focus moves to the first | |
| TC-33 | Enter phone `abc` | Phone error | |
| TC-34 | Submit valid details | Receipt opens; cart count is 0 | |
| TC-35 | Compare receipt with checkout summary | Items, quantities and totals are identical | |
| TC-36 | Press Print receipt | Print preview shows only the invoice (no navbar, footer, buttons) | |
| TC-37 | Open the receipt URL while signed in as another account | "We could not find that receipt." | |
| TC-38 | Refresh the receipt | Same receipt (saved locally) | |

### Responsive and accessibility

| ID | Steps | Expected | Result |
|---|---|---|---|
| TC-39 | Widths 360, 768, 1024, 1440 | No horizontal scrolling; layouts adapt | |
| TC-40 | Mobile width: open the menu, use search | Menu opens, closes on link click | |
| TC-41 | Keyboard only (Tab) | Skip link first, visible focus everywhere, all actions reachable | |
| TC-42 | Browser console on each page | No errors or hydration warnings | |
| TC-43 | Lighthouse (mobile) on `/` and `/products` | Record scores in the notes below | |

## Notes
Record Lighthouse scores, browsers tested, and any bugs found here.

| Item | Value |
|---|---|
| Browsers and versions | |
| Lighthouse performance (home / products) | |
| Lighthouse accessibility | |
| Bugs found and fixed | |

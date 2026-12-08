# 5. Features and user flows

## Navigation (every page)
- Logo, category links (Shop all, Laptops, Monitors, Keyboards, Home), search field (from `lg`), account control, cart button with item count.
- Account control: "Sign in" when signed out; the user's name and a log-out button when signed in.
- Below `md` the links and search move into a menu opened by the hamburger button.
- The cart count updates the moment an item is added, and survives a refresh.

## Home page (`/`)
1. **Hero:** large asymmetrical headline, call to action, a featured laptop (picked from the data: first product that is featured and in Laptops) with an overlapping price card, and three promises (delivery, warranty, returns).
2. **Categories:** five tiles with different sizes and styles (Laptops, Monitors, Keyboards, Accessories, Home appliances). Each links to the filtered listing and shows its product count. The tile photo is the first product of the category.
3. **Staff picks:** one large lead product with Add to cart, then three staggered featured products. All come from products where `featured` is `true`.
4. **Best sellers:** a horizontally scrolling row of products where `bestseller` is `true`.
5. **Offers banner:** "Up to N% off", where N is the largest discount in the data, plus the three biggest deals with Add to cart.

## Product listing (`/products`)
- **Search:** matches name, description or category (case-insensitive). Submit with Enter or the search button.
- **Category filter:** "All" plus one chip per category found in the data.
- **Sort:** Featured (file order), price low to high, price high to low, name A to Z, name Z to A.
- Filters live in the URL (`?category=Monitors&q=curved&sort=price-asc`), so a filtered page can be bookmarked or shared and the back button works.
- Result count is announced to screen readers. A friendly empty state offers "Clear filters".

## Product card
Photo (hover zoom), discount badge when discounted, category, name, two-line description, price with the old price struck through, and Add to cart. After clicking, the button shows "Added" for about 1.6 seconds.

## Cart (`/cart`)
- Each line: thumbnail, name, unit price, quantity control (minus, number field, plus), line total, Remove.
- Summary: subtotal, delivery, VAT, final total, and a hint such as "Add $X more and delivery is free".
- Actions: Continue shopping, Empty cart, Proceed to checkout.
- Empty cart shows a message and a button back to the homepage.

## Registration (`/register`) and login (`/login`)
- Split-screen layout: a dark brand panel with a photo (from `lg`) and the form.
- Inline errors under fields, a banner for form-level errors (for example "email already exists" or "email or password is incorrect").
- After registering you are sent to the login page with a success banner.
- The login page shows the demo account credentials.

## Checkout (`/checkout`)
- Requires sign-in; otherwise redirects to `/login?next=/checkout` and returns afterwards.
- Name and email are pre-filled from the account.
- Right side: the order (thumbnails, quantities, line totals) and the bill.
- "Confirm purchase" validates, saves the order, clears the cart and opens the receipt. No payment is taken.

## Receipt (`/receipt?id=...`)
- Order id, purchase date and time, customer details, product table (quantity, unit price, line total), bill, thank-you line.
- **Print receipt** opens the browser print dialog. Navigation, footer and buttons are hidden in print.
- Shows "We could not find that receipt" if the id is unknown or belongs to another account.

## The full purchase journey

| Step | Page | Result |
|---|---|---|
| 1 | `/` | Home opens |
| 2 | `/register` | Account created, redirected to login with a success message |
| 3 | `/login` | Signed in; navbar shows your name |
| 4 | `/` and `/products` | Browse categories, search, filter, sort |
| 5 | Any card | Add to cart; navbar count increases |
| 6 | `/cart` | Change quantities or remove items; totals update |
| 7 | `/checkout` | Enter details; review the bill |
| 8 | Confirm purchase | Order saved, cart cleared |
| 9 | `/receipt?id=...` | Receipt shown; print it |

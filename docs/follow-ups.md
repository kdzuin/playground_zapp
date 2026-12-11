# Follow-ups

Out of scope for now. Keep in mind.

## Split User into Customer and Admin

- Today: one `users` table, `role` = `customer` | `admin`.
- Target: Customer and Admin are separate entities, not Roles of one User. See `GLOSSARY.md`.
- Impact: #7 (shared types), #9 (users list), the `/users` endpoints, and the seed.
- Interim: keep the `users` table, and type Role as `customer` | `admin`.

## Group SKUs into Products with Variants

- Today: 1 Product = 1 SKU. Sizes of the same item are separate rows.
- Target: Product groups Variants. Each Variant owns its SKU, price and Stock Quantity.
- Impact: schema, seed, #6 (detail page with a size picker), #10.

## Sale Price rounding (business decision)

- Sale Price = Price × (1 − Discount/100). The rounding rule to whole cents is not decided.
- Options: half-up, half-even, floor. This needs a business owner.
- Also open: the currency is hardcoded to USD in `formatCurrency`.

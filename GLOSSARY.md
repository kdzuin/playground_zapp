# Zapp Catalog

Product catalog and user accounts for a quick-commerce platform.

## Language

### People

**Customer**:
A person who buys Products.
_Avoid_: user, buyer, client

**Admin**:
A person who manages the catalog and operates the system. Never buys, and is not a Customer.
_Avoid_: user, staff, operator

**User**:
This is not a domain entity. It is a legacy term in the current system, and its one record holds both Customer and Admin. Use it only for that record.

**Active**:
A Customer or Admin who can sign in and use the system.

**Deactivated**:
A Customer or Admin who is not Active. Reversible. The record stays.
_Avoid_: deleted, banned, disabled

### Product

**Product**:
One sellable item, identified by exactly one SKU. Sizes and other variants are separate Products.
_Avoid_: item, listing

**SKU**:
Unique identity of one sellable variant. The same item in a different size has a different SKU.
_Avoid_: product code, item number

**Price**:
Base price of a Product in minor units (cents) of a single currency.
_Avoid_: cost, amount

**Discount**:
A percentage off the Price, 0–100.
_Avoid_: markdown, promo, sale

**Sale Price**:
Price after Discount. Derived, never stored. This is what a Customer pays.
_Avoid_: final price, discounted price

**Category**:
A free-text label that groups Products. Each Product has exactly one.
_Avoid_: department, section, type

**Stock Quantity**:
Number of units of a Product on hand.
_Avoid_: inventory, stock level, count

**Available**:
A Product with Stock Quantity greater than zero. Derived, never set by hand.
_Avoid_: in stock, in-stock flag

### Finding

**Search**:
Free-text match. For Products it matches name, brand, SKU, description and tags. For Customers and Admins it matches name and email.
_Avoid_: query, lookup

**Filter**:
Match on one known value, such as Category, Role or Active. Search and Filters combine with AND.
_Avoid_: facet, search

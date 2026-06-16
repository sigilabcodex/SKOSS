# Bootstrap v2 and Operational Onboarding

SKOSS first run is split into two layers.

## Required activation

Activation is short and mandatory. It creates the minimum real instance shell:

- language
- clean real instance/data mode
- basic business identity
- owner/admin account
- business preset or operational profile
- instance creation confirmation

Demo mode and restore mode remain separate choices from the entry gateway. A clean real activation must not silently copy demo customers, products, orders, activities, recurring templates, WIP, destinations, suppliers, or demo team users.

## Resumable operational onboarding

After activation, admins continue from a section checklist. Each section can be configured now, skipped temporarily, marked ready, and returned to later.

Tracked section states are:

- `not_started`
- `in_progress`
- `ready`
- `skipped`

`skipped` means intentionally deferred. It is not the same as complete.

Current sections are:

- business profile
- team and roles
- shifts
- customers
- products
- recipes
- delivery/destination methods
- initial orders

## Future data depth

Business data can grow to include name, description, logo, contact, address, website, hours, and fulfillment methods.

Team data can grow to include name, login, phone, email, practical roles, active state, and shift assignment. Avoid unnecessary sensitive personal fields by default.

Customer data can grow to include person/business type, alias, organization, contact person, phones, email, address, notes, and fulfillment preferences.

Product data can grow to include name, category, description, unit, presentation, variant, active state, optional price, and future recipe/component relations.

Imports should use a reusable CSV mapping architecture for customers, team, products, and later initial orders. This pass only shows honest placeholders where import support belongs; it does not implement format-specific importers.

## Non-goals for this pass

This pass does not implement full HR, product, recipe, procurement, inventory, or delivery systems. It establishes the first-run information architecture and clean-instance state model.

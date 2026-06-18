# Guided operational onboarding rehearsal

Date: 2026-06-18
Scope: first-run guided operational onboarding stabilization after PR #65.

## Rehearsal sequence

1. Reset the local runtime to a clean, non-demo instance.
2. Opened `/entry` and confirmed the shell says `Local development environment · do not use production data` without a demo workspace badge.
3. Confirmed `/` redirects to `/entry` while the instance is uninitialized.
4. Shaped the local runtime to the post-clean-activation state used by `/bootstrap`: real instance, owner/admin, business basics saved, demo off, no operational records.
5. Opened `/admin/onboarding/intro` as owner/admin.
6. Visited chapter routes in order: `/admin/onboarding/business`, `/admin/onboarding/team`, `/admin/onboarding/shifts`, `/admin/onboarding/customers`, `/admin/onboarding/products`, `/admin/onboarding/recipes`, `/admin/onboarding/delivery`, `/admin/onboarding/orders`, and `/admin/onboarding/summary`.
7. Opened setup surfaces from chapters with onboarding return context: `/admin/setup/users`, `/customers`, `/admin/setup/products`, and `/orders/new`.
8. Added rehearsal records directly to the local runtime to verify derived readiness: second user, customer, product, initial order, and one skipped recipe section.
9. Rechecked `/admin/onboarding/summary` and `/admin/setup/onboarding` for consistent ready, skipped, and incomplete state groups.

Raw browser form submission through Next server action POST payloads was not practical from CLI curl, so save-path behavior was verified by inspecting and exercising the same redirect targets that forms now carry through hidden `redirectTo` fields.

## Blockers found

- Wizard chapter configure links opened existing setup pages with no visible way back to the current onboarding chapter.
- Setup forms for users, products, customers, and first order did not consistently preserve onboarding return context after saving.
- Chapter action copy was generic (`Configure this section`) even when the real task was adding customers, adding products, or creating the first order.
- A skipped section stayed skipped even after valid real data existed, leaving stale state after users completed work from another surface.
- Delivery could derive ready from order fulfillment details while still showing `0 active destinations`, which made the ready state look wrong.
- Portuguese onboarding copy contained visible Spanish fragments from the initial wizard copy insertion.

## Fixes made

- Added return-aware chapter setup links with `returnTo=/admin/onboarding/<chapter>`.
- Added visible `Opened from onboarding` return cards to setup, customer, and first-order pages when opened from the wizard.
- Preserved `redirectTo` through user, product, recipe, customer, and first-order forms where those surfaces are used by the wizard.
- Replaced generic chapter action copy with task-specific labels such as `Add customers`, `Add products`, and `Create first order`.
- Adjusted derivation so an explicitly skipped section remains skipped only while it still lacks readiness data; valid real data can now move it to ready.
- Changed the delivery chapter metric to count fulfillment signals rather than only active destinations.
- Replaced Portuguese wizard copy with consistent Portuguese strings for the rehearsal path.

## State derivation rules

- Business is ready when workspace basics exist.
- Team is ready under the existing owner/admin plus active team-user rule.
- Customers are ready when at least one active customer has a usable display name.
- Products are ready when at least one active product has a usable name.
- Recipes are ready when at least one active recipe points to a product.
- Delivery is ready when there is an active destination or real order fulfillment/destination detail.
- Shifts are ready when shift setup progress exists or shift logs exist.
- Initial orders are ready when at least one non-generated, non-cancelled order exists.
- Skipped remains explicitly deferred until the section is reopened or valid data makes the section ready.

## Known limitations

- Shift setup remains lightweight; readiness is derived from shift logs or the existing progress flag.
- Delivery setup remains lightweight; readiness can come from order fulfillment data because no dedicated delivery setup model exists yet.
- Business settings route is `/preferences`; it does not embed a business-profile form inside the wizard.
- CLI rehearsal did not submit real browser Server Action payloads; it verified rendered routes, return context, and state derivation from the runtime store.

## Deferred items

- CSV imports and templates.
- Richer employee/customer/product/recipe models.
- Dedicated delivery automation or route planning.
- Full browser-driven first-deploy rehearsal with Playwright or a human operator.

## Final manual verification checklist

1. Destroy local instance from `/entry` developer tools.
2. Confirm `/entry` shows local development, not demo, unless demo mode is explicitly launched.
3. Run `/bootstrap` activation and create owner/admin.
4. Log in and confirm `/admin/onboarding/intro` opens.
5. Start setup and visit each chapter in order.
6. From team, customers, products, and orders chapters, open the setup surface and confirm the return card is visible.
7. Add a second user, one customer, one product, and one initial order.
8. Return after each save and confirm state derives to ready without manual mark-ready controls.
9. Skip recipes or shifts and confirm skipped remains distinct from ready.
10. Add valid data for a skipped section and confirm it can derive ready.
11. Open `/admin/setup/onboarding` and confirm it matches the wizard summary.
12. Sign out, sign in again, and confirm owner/admin resumes the expected incomplete chapter without being trapped.

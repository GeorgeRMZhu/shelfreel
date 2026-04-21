-- One-time migration if an older ShelfReel script created `role` / `source`.
-- Run only if those columns exist; ignore errors if already on the new schema.

alter table public.waitlist rename column role to vertical;
alter table public.waitlist drop column if exists source;

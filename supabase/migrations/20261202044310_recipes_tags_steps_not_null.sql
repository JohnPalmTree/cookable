-- backfill any nulls, then forbid them; the app always treats these as lists
update public.recipes set tags = '{}' where tags is null;
update public.recipes set steps = '{}' where steps is null;

alter table public.recipes
  alter column tags set not null,
  alter column steps set not null;

-- user_id fills itself from the signed-in user and can't be empty (fixes #11)
alter table public.ingredients
  alter column user_id set default auth.uid(),
  alter column user_id set not null;

alter table public.recipes
  alter column user_id set default auth.uid(),
  alter column user_id set not null;

-- deleting a user deletes their data instead of being blocked by it
alter table public.ingredients
  drop constraint ingredients_user_id_fkey,
  add constraint ingredients_user_id_fkey
    foreign key (user_id) references auth.users (id) on delete cascade;

alter table public.recipes
  drop constraint recipes_user_id_fkey,
  add constraint recipes_user_id_fkey
    foreign key (user_id) references auth.users (id) on delete cascade;

-- no impossible values
alter table public.ingredients
  add constraint ingredients_quantity_nonnegative check (quantity >= 0);

alter table public.recipe_ingredients
  add constraint recipe_ingredients_quantity_nonnegative check (quantity >= 0);

alter table public.recipes
  add constraint recipes_servings_positive check (servings > 0);

-- fast lookups by owner, and for the recipe_ingredients policy
create index if not exists ingredients_user_id_idx on public.ingredients (user_id);
create index if not exists recipes_user_id_idx on public.recipes (user_id);
create index if not exists recipe_ingredients_recipe_id_idx on public.recipe_ingredients (recipe_id);

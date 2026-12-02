SET local check_function_bodies = off;

CREATE TABLE "public"."ingredients" (
  "id"       uuid    NOT NULL DEFAULT gen_random_uuid(),
  "name"     text    NOT NULL,
  "quantity" numeric NOT NULL DEFAULT 0,
  "unit"     text    NOT NULL DEFAULT ''::text,
  CONSTRAINT "ingredients_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."ingredients"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."recipe_ingredients" (
  "id"        uuid    NOT NULL DEFAULT gen_random_uuid(),
  "recipe_id" uuid    NOT NULL,
  "name"      text    NOT NULL,
  "quantity"  numeric NOT NULL,
  "unit"      text    NOT NULL DEFAULT ''::text,
  CONSTRAINT "recipe_ingredients_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."recipe_ingredients"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."recipes" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "title"          text                     NOT NULL,
  "description"    text,
  "servings"       integer                  NOT NULL DEFAULT 2,
  "prep_time_mins" integer,
  "cook_time_mins" integer,
  "tags"           text[]                   DEFAULT '{}'::text[],
  "steps"          text[]                   DEFAULT '{}'::text[],
  "image_url"      text,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"     timestamp with time zone NOT NULL DEFAULT now(),
  "user_id"        uuid,
  CONSTRAINT "recipes_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."recipes"
  ENABLE ROW LEVEL SECURITY;

CREATE TYPE "public"."ingredient_category" AS ENUM (
  'produce',
  'dairy',
  'meat',
  'seafood',
  'grains',
  'canned',
  'frozen',
  'condiments',
  'spices',
  'other'
);

ALTER TABLE "public"."ingredients"
  ADD COLUMN "category" public.ingredient_category NOT NULL DEFAULT 'other'::public.ingredient_category;

ALTER TABLE "public"."ingredients"
  ADD COLUMN "expiry_date" date;

ALTER TABLE "public"."ingredients"
  ADD COLUMN "notes" text;

ALTER TABLE "public"."ingredients"
  ADD COLUMN "created_at" timestamp WITH time zone NOT NULL DEFAULT now();

ALTER TABLE "public"."ingredients"
  ADD COLUMN "updated_at" timestamp WITH time zone NOT NULL DEFAULT now();

ALTER TABLE "public"."ingredients"
  ADD COLUMN "user_id" uuid;

CREATE OR REPLACE FUNCTION public.update_updated_at()
  RETURNS TRIGGER
  LANGUAGE plpgsql
  AS $function$
begin
  new.updated_at = now();
  return new;
end;
$function$;

ALTER TABLE "public"."ingredients"
  ADD CONSTRAINT "ingredients_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id);

ALTER TABLE "public"."recipe_ingredients"
  ADD CONSTRAINT "recipe_ingredients_recipe_id_fkey" FOREIGN KEY (recipe_id) REFERENCES public.recipes(id) ON DELETE CASCADE;

ALTER TABLE "public"."recipes"
  ADD CONSTRAINT "recipes_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id);

CREATE TRIGGER ingredients_updated_at
  BEFORE UPDATE ON public.ingredients
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER recipes_updated_at
  BEFORE UPDATE ON public.recipes
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at();

CREATE POLICY "own ingredients" ON "public"."ingredients"
  FOR ALL
  TO PUBLIC
  USING ((auth.uid() = user_id))
  WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "own recipe ingredients" ON "public"."recipe_ingredients"
  FOR ALL
  TO PUBLIC
  USING ((EXISTS ( SELECT 1
   FROM public.recipes
  WHERE ((recipes.id = recipe_ingredients.recipe_id) AND (recipes.user_id = auth.uid())))));

CREATE POLICY "own recipes" ON "public"."recipes"
  FOR ALL
  TO PUBLIC
  USING ((auth.uid() = user_id))
  WITH CHECK ((auth.uid() = user_id));

GRANT EXECUTE ON FUNCTION "public"."update_updated_at"() TO PUBLIC, "anon", "authenticated";

REVOKE ALL ON FUNCTION "public"."update_updated_at"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."update_updated_at"() TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."update_updated_at"() TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."ingredients" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."ingredients" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."ingredients" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."ingredients" TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."recipe_ingredients" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."recipe_ingredients" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."recipe_ingredients" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."recipe_ingredients" TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."recipes" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."recipes" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."recipes" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."recipes" TO "service_role";


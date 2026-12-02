CREATE OR REPLACE FUNCTION public.is_public_cv_photo(_path text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_cvs c
    WHERE c.is_public IS TRUE
      AND c.data ->> 'photo_path' = _path
  );
$function$;

REVOKE ALL ON FUNCTION public.is_public_cv_photo(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_public_cv_photo(text) TO anon, authenticated;

CREATE POLICY "Public CV photos are readable while shared"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (
  bucket_id = 'user-documents'
  AND public.is_public_cv_photo(name)
);
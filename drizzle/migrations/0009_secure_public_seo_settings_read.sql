DROP POLICY IF EXISTS "Anyone can read SEO settings" ON public.global_seo_settings;
REVOKE SELECT ON TABLE public.global_seo_settings FROM PUBLIC, anon;
GRANT SELECT, UPDATE ON TABLE public.global_seo_settings TO authenticated;

CREATE OR REPLACE FUNCTION public.get_public_seo_settings()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT CASE
    WHEN public.has_role(auth.uid(), 'admin'::public.app_role) THEN to_jsonb(s)
    ELSE jsonb_build_object(
      'id', s.id,
      'site_title', s.site_title,
      'site_description', s.site_description,
      'default_meta_title', s.default_meta_title,
      'default_meta_description', s.default_meta_description,
      'default_meta_keywords', s.default_meta_keywords,
      'default_og_image_url', s.default_og_image_url,
      'default_og_title', s.default_og_title,
      'default_og_description', s.default_og_description,
      'organization_name', s.organization_name,
      'website_name', s.website_name,
      'logo_url', s.logo_url,
      'website_url', s.website_url,
      'social_facebook', s.social_facebook,
      'social_twitter', s.social_twitter,
      'social_linkedin', s.social_linkedin,
      'social_instagram', s.social_instagram,
      'social_youtube', s.social_youtube,
      'google_search_console_verification', s.google_search_console_verification,
      'google_analytics_id', s.google_analytics_id,
      'test_prep_banner_html', s.test_prep_banner_html,
      'jobs_ad_html', s.jobs_ad_html,
      'test_prep_url', s.test_prep_url,
      'news_scroll_speed_seconds', s.news_scroll_speed_seconds,
      'created_at', s.created_at,
      'updated_at', s.updated_at
    )
  END
  FROM public.global_seo_settings AS s
  ORDER BY s.created_at ASC, s.id ASC
  LIMIT 1;
$$;

REVOKE ALL ON FUNCTION public.get_public_seo_settings() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_seo_settings() TO anon, authenticated;
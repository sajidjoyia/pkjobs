# Project rules

- Keep homepage content in the existing Index and lazily imported below-fold module, with homepage-scoped semantic editorial tokens; this preserves other screens and initial loading performance.
- Keep static site metadata in index.html and homepage runtime overrides in Layout's existing GlobalSeoHead; one runtime owner avoids competing homepage metadata effects.
- Publish only real public routes in the static sitemap and maintain a factual llms.txt resource; protected account pages and unverified job URLs must not be advertised to crawlers. Job URLs come from the dynamic job sitemap edge function `supabase/functions/sitemap` (robots.txt declares both sitemaps); it must list only active, unexpired slugged jobs with trigger-maintained `updated_at` as lastmod.
- Job URLs use the immutable slug `/jobs/<name-slug>-<first-8-of-id>` (generated once by a `jobs_set_slug` trigger; title edits never change it). New links always build from `job.slug || job.id`; UUID links must still resolve (client + edge functions fall back by id, JobDetail redirects to the slug URL).
- CV public share links use the immutable slug `/cv/<name-slug>-<first-8-of-id>` (generated once by the `cv_set_slug` trigger; name edits never change it, existing rows backfilled). A link resolves only while that CV's `is_public` is true — public reads go through the `get_public_cv` SECURITY DEFINER RPC, never a table policy; CV pages stay out of the static sitemap.
- Keep CV-specific photos in the private `user-documents` bucket; allow public reads only while the owning CV is shared, using a fixed SECURITY DEFINER predicate.
- CV analytics live in `cv_events` (view/pdf_download, client-throttled 30 min, owner's own visits skipped) and employer contact in `cv_contact_messages`; both are insertable by anyone only while the target CV `is_public` (RLS via `is_cv_public`), and owner stats read through the `get_my_cv_stats` SECURITY DEFINER RPC rather than direct table reads.
- Public SEO settings are read through a fixed SECURITY DEFINER RPC that returns only the current settings record; direct table access remains admin-scoped to avoid exposing arbitrary rows.


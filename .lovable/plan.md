# Browse Jobs performance

## What will change

- Load Browse Jobs in batches of 10 using only listing fields, plus any fields required to preserve the existing eligibility filter. Keep full job descriptions and advertisement images on the job-detail query.
- Debounce search input by 250 ms, replace the initial spinner with three layout-matched animated skeleton cards, and prefetch the next batch before it is needed.
- Add automatic scroll loading and a floating page counter with page-jump navigation, while retaining the existing filters, eligibility behavior, pull-to-refresh, and mobile layout.

## Technical approach

- Add a dedicated paginated Browse Jobs query so other job queries continue receiving full records.
- Apply search, province, education, and active/expired filters to the listing query; retain the immutable slug-or-ID detail URLs.
- Use TanStack Query for batch caching/prefetching, an intersection observer for loading, and the existing design-system controls for page selection.
- Validate the relevant tests, preview rendering, and the latest build log; record completion in the project roadmap.
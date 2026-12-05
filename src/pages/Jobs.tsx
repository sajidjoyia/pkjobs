import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatSeats } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  MapPin,
  GraduationCap,
  Calendar,
  Users,
  ArrowRight,
  ArrowDownToLine,
  Filter,
  CheckCircle,
  LogIn,
  AlertCircle,
} from "lucide-react";
import { useJobs, Job, JobCard, JOBS_PAGE_SIZE } from "@/hooks/useJobs";
import { useAuth } from "@/hooks/useAuth";
import { isEligibleForJob, useUserEducations } from "@/hooks/useProfile";
import { useEducationFields } from "@/hooks/useEducationFields";
import RefreshButton from "@/components/RefreshButton";
import { useQueries, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { usePullToRefresh } from "@/hooks/usePullToRefresh";
import PullToRefreshIndicator from "@/components/PullToRefreshIndicator";
import AdminAdSlot from "@/components/AdminAdSlot";
import TestPrepPromo from "@/components/TestPrepPromo";
import { useLocation } from "react-router-dom";

const educationLabels: Record<string, string> = {
  matric: "Matric / SSC",
  intermediate: "Intermediate",
  bachelor: "Bachelor's Degree",
  master: "Master's Degree",
  phd: "PhD / Doctorate",
};

const JobCardSkeleton = () => (
  <div className="card-elevated p-4 sm:p-6" aria-hidden="true">
    <div className="flex flex-col gap-3 sm:gap-4">
      <div className="flex flex-wrap items-start gap-2">
        <div className="flex-1 min-w-0 space-y-2">
          <Skeleton className="h-5 w-3/5" />
          <Skeleton className="h-4 w-2/5" />
        </div>
        <div className="flex gap-1.5">
          <Skeleton className="h-6 w-28" />
          <Skeleton className="h-6 w-20" />
        </div>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-28" />
      </div>
      <div className="flex items-center justify-between pt-1 border-t border-border/50">
        <div className="space-y-2">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-6 w-24" />
        </div>
        <Skeleton className="h-9 w-28" />
      </div>
    </div>
  </div>
);

const Jobs = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedProvince, setSelectedProvince] = useState<string>("");
  const [selectedEducation, setSelectedEducation] = useState<string>("");
  const [showEligibleOnly, setShowEligibleOnly] = useState(false);
  const [dateFilter, setDateFilter] = useState<string>("active");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageInput, setPageInput] = useState("1");
  const [isJumping, setIsJumping] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef(new Map<number, HTMLElement>());

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(searchQuery), 250);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  const {
    data: jobPageData,
    isLoading,
    error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useJobs({
    search: debouncedSearch,
    province: selectedProvince,
    education: selectedEducation,
    status: dateFilter,
  });

  const jobs = useMemo(() => jobPageData?.pages.flatMap((page) => page.jobs) ?? [], [jobPageData]);
  const totalCount = jobPageData?.pages[0]?.totalCount ?? 0;
  const loadedPageCount = jobPageData?.pages.length ?? 0;

  const { profile, user } = useAuth();
  const location = useLocation();
  const { data: userEducations } = useUserEducations(user?.id);
  const { data: allEducationFields } = useEducationFields();
  const qc = useQueryClient();
  const eligibilityQueries = useQueries({
    queries: (jobPageData?.pages ?? []).map((page) => {
      const ids = page.jobs.map((job) => job.id);
      return {
        queryKey: ["jobs", "eligibility", ids],
        queryFn: async () => {
          if (ids.length === 0) return [];
          const { data, error } = await supabase
            .from("jobs")
            .select("id, gender_requirement, required_education_fields, domicile")
            .in("id", ids);
          if (error) throw error;
          return data || [];
        },
        enabled: !!user && !!profile && ids.length > 0,
        staleTime: 60_000,
      };
    }),
  });
  const eligibilityById = useMemo(() => new Map(
    eligibilityQueries.flatMap((query) => query.data ?? []).map((job) => [job.id, job])
  ), [eligibilityQueries]);
  const isEligibilityLoading = showEligibleOnly && eligibilityQueries.some((query) => query.isPending);
  const eligibilityError = showEligibleOnly && eligibilityQueries.some((query) => query.isError);

  useEffect(() => {
    setPageInput(String(currentPage));
  }, [currentPage]);

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasNextPage || isFetchingNextPage || isLoading || error) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) void fetchNextPage();
    }, { rootMargin: "700px 0px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, isLoading, error, fetchNextPage]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      const page = Number(visible[0]?.target.getAttribute("data-page"));
      if (page > 0) setCurrentPage(page);
    }, { rootMargin: "-15% 0px -70% 0px", threshold: 0 });

    pageRefs.current.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [jobPageData, showEligibleOnly]);
  const ptr = usePullToRefresh({
    onRefresh: () => qc.invalidateQueries({ queryKey: ["jobs"] }),
  });

  const isJobExpired = (lastDate: string) => {
    return new Date(lastDate) < new Date(new Date().setHours(0, 0, 0, 0));
  };

  const getJobEligibility = (job: JobCard) => {
    if (!profile) return null;
    const details = eligibilityById.get(job.id);
    if (!details) return null;
    return isEligibleForJob(profile, {
      min_age: job.min_age,
      max_age: job.max_age,
      gender_requirement: details.gender_requirement,
      required_education_levels: job.required_education_levels,
      required_education_fields: details.required_education_fields,
      provinces: job.provinces,
      domicile: details.domicile,
    }, userEducations, allEducationFields);
  };

  const getEligibilityBadge = (job: JobCard) => {
    if (isJobExpired(job.last_date)) {
      return (
        <Badge variant="outline" className="text-destructive border-destructive text-xs">
          Expired
        </Badge>
      );
    }
    if (!user || !profile) return null;
    const result = getJobEligibility(job);
    if (!result) return null;
    return (
      <Badge className={`text-xs ${result.eligible ? "bg-success" : "bg-destructive"}`}>
        {result.eligible ? "Eligible" : "Not Eligible"}
      </Badge>
    );
  };

  const filteredPages = useMemo(() => (jobPageData?.pages ?? []).map((page) => ({
    ...page,
    jobs: showEligibleOnly && user && profile
      ? page.jobs.filter((job) => getJobEligibility(job)?.eligible === true)
      : page.jobs,
  })), [jobPageData, showEligibleOnly, user, profile, eligibilityById, userEducations, allEducationFields]);
  const displayedCount = filteredPages.reduce((count, page) => count + page.jobs.length, 0);
  const totalPages = Math.ceil(totalCount / JOBS_PAGE_SIZE);

  // Reset page when filters change
  const handleFilterChange = () => {
    setCurrentPage(1);
    setPageInput("1");
  };

  const handleJumpToPage = async () => {
    const requestedPage = Number(pageInput);
    if (!Number.isFinite(requestedPage) || totalPages === 0) return;
    const targetPage = Math.max(1, Math.min(totalPages, Math.trunc(requestedPage)));
    setPageInput(String(targetPage));
    setIsJumping(true);
    try {
      let loaded = jobPageData?.pages.length ?? 0;
      while (loaded < targetPage && hasNextPage) {
        const result = await fetchNextPage();
        if (result.isFetchNextPageError) break;
        const nextLoaded = result.data?.pages.length ?? loaded;
        if (nextLoaded <= loaded) break;
        loaded = nextLoaded;
      }
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
        const section = document.getElementById(`job-page-${targetPage}`);
        if (!section) return;
        setCurrentPage(targetPage);
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        section.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      }));
    } finally {
      setIsJumping(false);
    }
  };

  const formatAgeRange = (min: number, max: number) => `${min}-${max} years`;
  const formatEducationLevels = (levels: string[]) => {
    if (levels.length === 0) return "Any";
    if (levels.length === 1) return educationLabels[levels[0]] || levels[0];
    return levels.map(l => educationLabels[l] || l).join(", ");
  };
  const formatProvinces = (provinces: string[]) => {
    if (provinces.length === 0) return "All Pakistan";
    return provinces.join(", ");
  };

  return (
    <div className="py-6 sm:py-8">
      <PullToRefreshIndicator {...ptr} />
      <div className="container px-4 sm:px-6">
        {/* Admin-controlled advertisement */}
        <AdminAdSlot slot="jobs" />

        {/* Test Prep cross-promotion */}
        <TestPrepPromo className="mb-4 sm:mb-6" />

        {/* Header */}
        <div className="mb-6 sm:mb-8 flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Government Jobs</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Browse and apply for government positions across Pakistan</p>
          </div>
          <RefreshButton queryKeys={[["jobs"]]} label="Refresh" />
        </div>

        {/* Filters */}
        <div className="card-elevated p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-primary" />
            <h2 className="font-semibold text-foreground">Filter Jobs</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); handleFilterChange(); }}
                className="pl-10"
              />
            </div>
            <Select value={selectedProvince} onValueChange={(v) => { setSelectedProvince(v); handleFilterChange(); }}>
              <SelectTrigger>
                <SelectValue placeholder="All Provinces" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Provinces</SelectItem>
                <SelectItem value="Punjab">Punjab</SelectItem>
                <SelectItem value="Sindh">Sindh</SelectItem>
                <SelectItem value="Khyber Pakhtunkhwa">KPK</SelectItem>
                <SelectItem value="Balochistan">Balochistan</SelectItem>
                <SelectItem value="Islamabad">Islamabad</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedEducation} onValueChange={(v) => { setSelectedEducation(v); handleFilterChange(); }}>
              <SelectTrigger>
                <SelectValue placeholder="All Education" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Education</SelectItem>
                <SelectItem value="matric">Matric</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="bachelor">Bachelor's</SelectItem>
                <SelectItem value="master">Master's</SelectItem>
                <SelectItem value="phd">PhD</SelectItem>
              </SelectContent>
            </Select>
            <Select value={dateFilter} onValueChange={(v) => { setDateFilter(v); handleFilterChange(); }}>
              <SelectTrigger>
                <SelectValue placeholder="Job Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active Jobs</SelectItem>
                <SelectItem value="expired">Expired Jobs</SelectItem>
                <SelectItem value="all">All Jobs</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                setSearchQuery("");
                setSelectedProvince("");
                setSelectedEducation("");
                setShowEligibleOnly(false);
                setDateFilter("active");
                setCurrentPage(1);
              }}
            >
              Clear Filters
            </Button>
          </div>
          {user && profile && (
            <div className="mt-4">
              <Button
                variant={showEligibleOnly ? "default" : "outline"}
                size="sm"
                onClick={() => { setShowEligibleOnly(!showEligibleOnly); handleFilterChange(); }}
                className="gap-2"
              >
                <CheckCircle className="h-4 w-4" />
                {showEligibleOnly ? "Showing Eligible Jobs" : "Show My Eligible Jobs"}
              </Button>
            </div>
          )}
        </div>

        {/* Results count */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            {isLoading
              ? "Loading jobs..."
              : showEligibleOnly
                ? `Showing ${displayedCount} eligible jobs · ${jobs.length} checked so far`
                : `Showing ${displayedCount} of ${totalCount} jobs`}
          </p>
          {eligibilityError && (
            <p className="mt-1 text-sm text-destructive">Eligibility could not be checked. Try refreshing or turn off the eligibility filter.</p>
          )}
        </div>

        {/* Loading placeholders */}
        {(isLoading || (showEligibleOnly && isEligibilityLoading && displayedCount === 0)) && (
          <div className="grid gap-3 sm:gap-4" role="status" aria-label="Loading job listings">
            {Array.from({ length: 3 }, (_, index) => <JobCardSkeleton key={index} />)}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="card-elevated p-6 sm:p-8 text-center">
            <AlertCircle className="h-10 w-10 text-warning mx-auto mb-3" />
            {!user ? (
              <>
                <h3 className="text-lg font-semibold text-foreground mb-2">Please sign in to view jobs</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  You need an account to browse and apply for jobs. It only takes a minute.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Link to="/auth" state={{ from: location.pathname }}>
                    <Button size="sm" className="gap-1.5">
                      <LogIn className="h-4 w-4" /> Sign In
                    </Button>
                  </Link>
                  <Link to="/auth?mode=register" state={{ from: location.pathname }}>
                    <Button variant="outline" size="sm">Create Account</Button>
                  </Link>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-lg font-semibold text-foreground mb-2">Something went wrong</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  We couldn't load jobs. Your session may have expired — try signing in again.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Button size="sm" onClick={() => qc.invalidateQueries({ queryKey: ["jobs"] })}>
                    Retry
                  </Button>
                  <Link to="/auth" state={{ from: location.pathname }}>
                    <Button variant="outline" size="sm" className="gap-1.5">
                      <LogIn className="h-4 w-4" /> Sign In Again
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>
        )}

        {/* Job cards, grouped by the fetched 10-job pages */}
        {!isLoading && !error && !(showEligibleOnly && isEligibilityLoading && displayedCount === 0) && (
          <div className="grid gap-3 sm:gap-4">
            {filteredPages.map((page, pageIndex) => (
              <section
                key={pageIndex}
                id={`job-page-${pageIndex + 1}`}
                data-page={pageIndex + 1}
                ref={(element) => {
                  if (element) pageRefs.current.set(pageIndex + 1, element);
                  else pageRefs.current.delete(pageIndex + 1);
                }}
                className="scroll-mt-24"
                aria-label={`Jobs page ${pageIndex + 1}`}
              >
                <div className="grid gap-3 sm:gap-4">
                  {page.jobs.map((job) => {
                    const expired = isJobExpired(job.last_date);
                    return (
                      <div key={job.id} className={`card-elevated p-4 sm:p-6 ${expired ? "opacity-60" : ""}`}>
                        <div className="flex flex-col gap-3 sm:gap-4">
                          <div className="flex flex-wrap items-start gap-2">
                            <div className="flex-1 min-w-0">
                              <h3 className="text-base sm:text-xl font-semibold text-foreground truncate">{job.title}</h3>
                              <p className="text-sm text-muted-foreground">{job.department}</p>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              <Badge variant="secondary" className="text-xs">{formatSeats(job.total_seats)}</Badge>
                              {getEligibilityBadge(job)}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm">
                            <div className="flex items-center gap-1.5 text-muted-foreground">
                              <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                              <span className="truncate max-w-[150px] sm:max-w-none">{formatEducationLevels(job.required_education_levels)}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-muted-foreground">
                              <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                              {formatAgeRange(job.min_age, job.max_age)}
                            </div>
                            <div className="flex items-center gap-1.5 text-muted-foreground">
                              <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                              <span className="truncate max-w-[120px] sm:max-w-none">{formatProvinces(job.provinces)}</span>
                            </div>
                            <div className={`flex items-center gap-1.5 ${expired ? "text-destructive" : "text-muted-foreground"}`}>
                              <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                              {expired ? "Expired: " : "Last: "}
                              {new Date(job.last_date).toLocaleDateString()}
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-1 border-t border-border/50">
                            <div>
                              <p className="text-xs text-muted-foreground">Total Cost</p>
                              <p className="text-lg sm:text-xl font-bold text-primary">Rs. {Number(job.total_fee).toLocaleString()}</p>
                            </div>
                            <Link to={`/jobs/${job.slug || job.id}`}>
                              <Button variant={expired ? "outline" : "default"} size="sm" className="gap-1.5">
                                View Details
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !error && !isEligibilityLoading && !hasNextPage && displayedCount === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {showEligibleOnly
                ? "No eligible jobs found. Try updating your profile or clearing filters."
                : "No jobs found matching your criteria."}
            </p>
          </div>
        )}

        {isFetchingNextPage && (
          <div className="mt-4 grid gap-3 sm:gap-4" role="status" aria-label="Loading more jobs">
            {Array.from({ length: 3 }, (_, index) => <JobCardSkeleton key={index} />)}
          </div>
        )}
        {hasNextPage && !error && (
          <div className="mt-6 flex justify-center">
            <Button variant="outline" disabled={isFetchingNextPage} onClick={() => void fetchNextPage()}>
              {isFetchingNextPage ? "Loading more jobs..." : "Load more jobs"}
            </Button>
          </div>
        )}
        <div ref={loadMoreRef} aria-hidden="true" className="h-px" />
      </div>

      {totalPages > 1 && !error && (
        <div className="fixed bottom-24 right-3 z-30 flex max-w-[calc(100vw-1.5rem)] items-center gap-2 rounded-md border border-border bg-background/95 p-2 shadow-lg backdrop-blur md:bottom-5 md:right-5">
          <div className="min-w-[5.5rem] px-1">
            <p className="text-xs font-semibold text-foreground">Page {Math.min(currentPage, totalPages)} of {totalPages}</p>
            <p className="text-[11px] text-muted-foreground">{jobs.length} loaded</p>
          </div>
          <Input
            type="number"
            min={1}
            max={totalPages}
            value={pageInput}
            onChange={(event) => setPageInput(event.target.value)}
            onKeyDown={(event) => { if (event.key === "Enter") void handleJumpToPage(); }}
            aria-label="Page to jump to"
            className="h-9 w-16"
          />
          <Button size="sm" onClick={() => void handleJumpToPage()} disabled={isJumping || isFetchingNextPage} aria-label="Jump to page">
            <ArrowDownToLine className="h-4 w-4" />
            <span>Go</span>
          </Button>
        </div>
      )}
    </div>
  );
};

export default Jobs;

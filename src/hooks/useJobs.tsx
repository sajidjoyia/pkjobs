import { useEffect, useMemo } from "react";
import { useInfiniteQuery, useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export interface Job {
  id: string;
  slug: string | null;
  title: string;
  department: string;
  description: string | null;
  required_education_levels: string[];
  required_education_fields: string[] | null;
  min_age: number;
  max_age: number;
  gender_requirement: "male" | "female" | "other" | null;
  provinces: string[];
  domicile: string | null;
  total_seats: number;
  last_date: string;
  bank_challan_fee: number;
  post_office_fee: number;
  photocopy_fee: number;
  expert_fee: number;
  total_fee: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  advertisement_link: string | null;
  advertisement_image: string | null;
  test_preparation_available: boolean;
}

export interface JobCard {
  id: string;
  slug: string | null;
  title: string;
  department: string;
  total_seats: number | null;
  last_date: string;
  provinces: string[];
  min_age: number;
  max_age: number;
  required_education_levels: string[];
  total_fee: number;
}

export interface JobPage {
  jobs: JobCard[];
  totalCount: number;
  hasMore: boolean;
}

export const JOBS_PAGE_SIZE = 10;
const JOBS_PAGE_STALE_TIME = 30_000;
const JOB_CARD_COLUMNS = "id, slug, title, department, total_seats, last_date, provinces, min_age, max_age, required_education_levels, total_fee";

const jobPageQueryKey = (filters: JobFilters, page: number) => ["jobs", "page", filters, page] as const;

interface JobFilters {
  search: string;
  province: string;
  education: string;
  status: string;
}

const getLocalDateKey = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const fetchJobPage = async (filters: JobFilters, page: number): Promise<JobPage> => {
  const start = (page - 1) * JOBS_PAGE_SIZE;
  let query = supabase
    .from("jobs")
    .select(JOB_CARD_COLUMNS, { count: "exact" })
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (filters.search) {
    const safe = filters.search
      .replace(/[\\%_*]/g, "\\$&")
      .replace(/[(),]/g, " ")
      .trim();
    if (safe) query = query.or(`title.ilike.%${safe}%,department.ilike.%${safe}%`);
  }

  if (filters.province) query = query.contains("provinces", [filters.province]);
  if (filters.education) query = query.contains("required_education_levels", [filters.education]);

  const today = getLocalDateKey();
  if (filters.status === "active") query = query.gte("last_date", today);
  if (filters.status === "expired") query = query.lt("last_date", today);

  const { data, error, count } = await query.range(start, start + JOBS_PAGE_SIZE - 1);
  if (error) throw error;

  const jobs: JobCard[] = (data || []).map((job) => ({
    id: job.id,
    slug: job.slug,
    title: job.title,
    department: job.department,
    total_seats: job.total_seats,
    last_date: job.last_date,
    provinces: job.provinces || [],
    min_age: job.min_age,
    max_age: job.max_age,
    required_education_levels: job.required_education_levels || [],
    total_fee: job.total_fee,
  }));
  const totalCount = count ?? 0;

  return {
    jobs,
    totalCount,
    hasMore: start + jobs.length < totalCount,
  };
};

// Helper to normalize job data (handle null arrays from DB)
const normalizeJob = (job: any): Job => ({
  ...job,
  required_education_levels: job.required_education_levels || [],
  required_education_fields: job.required_education_fields || null,
  provinces: job.provinces || [],
});

export interface CreateJobInput {
  title: string;
  department: string;
  description?: string;
  required_education_levels: string[];
  required_education_fields?: string[];
  min_age: number;
  max_age: number;
  gender_requirement?: "male" | "female" | "other" | null;
  provinces?: string[];
  domicile?: string;
  total_seats: number;
  last_date: string;
  bank_challan_fee: number;
  post_office_fee: number;
  photocopy_fee: number;
  expert_fee: number;
  advertisement_link?: string;
  advertisement_image?: string;
  test_preparation_available?: boolean;
}

export const useJobs = (filters?: {
  search?: string;
  province?: string;
  education?: string;
  status?: string;
}) => {
  const queryClient = useQueryClient();
  const normalizedFilters = useMemo<JobFilters>(() => ({
    search: filters?.search?.trim() || "",
    province: filters?.province && filters.province !== "all" ? filters.province : "",
    education: filters?.education && filters.education !== "all" ? filters.education : "",
    status: filters?.status || "active",
  }), [filters?.search, filters?.province, filters?.education, filters?.status]);

  const query = useInfiniteQuery({
    queryKey: ["jobs", "feed", normalizedFilters],
    initialPageParam: 1,
    queryFn: ({ pageParam }) => queryClient.fetchQuery({
      queryKey: jobPageQueryKey(normalizedFilters, pageParam),
      queryFn: () => fetchJobPage(normalizedFilters, pageParam),
      staleTime: JOBS_PAGE_STALE_TIME,
    }),
    getNextPageParam: (lastPage, pages) => lastPage.hasMore ? pages.length + 1 : undefined,
  });

  const loadedPageCount = query.data?.pages.length ?? 0;
  useEffect(() => {
    if (!loadedPageCount || !query.hasNextPage) return;
    const nextPage = loadedPageCount + 1;
    void queryClient.prefetchQuery({
      queryKey: jobPageQueryKey(normalizedFilters, nextPage),
      queryFn: () => fetchJobPage(normalizedFilters, nextPage),
      staleTime: JOBS_PAGE_STALE_TIME,
    });
  }, [loadedPageCount, query.hasNextPage, normalizedFilters, queryClient]);

  return query;
};

export const useJob = (slugOrId: string | undefined) => {
  return useQuery({
    queryKey: ["job", slugOrId],
    queryFn: async () => {
      if (!slugOrId) return null;

      // URLs use the readable slug (/jobs/junior-clerk-bps-11-a1b2c3d4).
      const { data: bySlug, error: slugError } = await supabase
        .from("jobs")
        .select("*")
        .eq("slug", slugOrId)
        .maybeSingle();
      if (slugError && slugError.code !== "PGRST116") throw slugError;
      if (bySlug) return normalizeJob(bySlug);

      // Older links shared before slugs still resolve by UUID.
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("id", slugOrId)
        .maybeSingle();

      if (error) throw error;
      return data ? normalizeJob(data) : null;
    },
    enabled: !!slugOrId,
  });
};

export const useAllJobs = () => {
  return useQuery({
    queryKey: ["all-jobs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return (data || []).map(normalizeJob);
    },
  });
};

export const useCreateJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateJobInput) => {
      const { data, error } = await supabase
        .from("jobs")
        .insert([input])
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      queryClient.invalidateQueries({ queryKey: ["all-jobs"] });
      toast.success("Job created successfully!");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};

export const useDeleteJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("jobs").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      queryClient.invalidateQueries({ queryKey: ["all-jobs"] });
      toast.success("Job deleted successfully!");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};

export const useUpdateJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<CreateJobInput> }) => {
      const { data, error } = await supabase
        .from("jobs")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      queryClient.invalidateQueries({ queryKey: ["all-jobs"] });
      queryClient.invalidateQueries({ queryKey: ["job"] });
      toast.success("Job updated successfully!");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};

export const useToggleJobStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, is_active }: { id: string; is_active: boolean }) => {
      const { error } = await supabase
        .from("jobs")
        .update({ is_active })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      queryClient.invalidateQueries({ queryKey: ["all-jobs"] });
      toast.success("Job status updated!");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};
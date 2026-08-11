import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type DestinationRow = {
  id: string;
  slug: string;
  name: string;
  tag: string;
  img: string;
  days: string;
  price: string;
  description: string;
  about: string;
  best_time: string;
  highlights: string[];
  gallery: string[];
  location: string | null;
  map_url: string | null;
  sort_order: number;
};

export type PackageRow = {
  id: string;
  title: string;
  description: string;
  nights: string;
  from_price: string;
  includes: string[];
  badge: string | null;
  destinations: string[];
  sort_order: number;
};

export type VehicleRow = {
  id: string;
  slug: string;
  name: string;
  tag: string;
  img: string;
  seats: string;
  description: string;
  features: string[];
  price_per_day: string | null;
  price_per_km: string | null;
  sort_order: number;
};

export type FeedbackRow = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  tour: string | null;
  location: string | null;
  rating: number;
  message: string;
  published: boolean;
  created_at: string;
};

export type TestimonialRow = {
  id: string;
  name: string;
  trip: string;
  text: string;
  published: boolean;
  sort_order: number;
};

export type BookingRow = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  destination: string | null;
  travel_date: string | null;
  travelers: number | null;
  message: string | null;
  itinerary: string[];
  status: string;
  created_at: string;
};

export const destinationsQuery = queryOptions({
  queryKey: ["destinations"],
  queryFn: async (): Promise<DestinationRow[]> => {
    const { data, error } = await supabase
      .from("destinations" as never)
      .select("*")
      .order("sort_order");
    if (error) throw error;
    return (data ?? []) as unknown as DestinationRow[];
  },
});

export const packagesQuery = queryOptions({
  queryKey: ["packages"],
  queryFn: async (): Promise<PackageRow[]> => {
    const { data, error } = await supabase
      .from("packages" as never)
      .select("*")
      .order("sort_order");
    if (error) throw error;
    return (data ?? []) as unknown as PackageRow[];
  },
});

export const vehiclesQuery = queryOptions({
  queryKey: ["vehicles"],
  queryFn: async (): Promise<VehicleRow[]> => {
    const { data, error } = await supabase
      .from("vehicles" as never)
      .select("*")
      .order("sort_order");
    if (error) throw error;
    return (data ?? []) as unknown as VehicleRow[];
  },
});

export const testimonialsQuery = queryOptions({
  queryKey: ["testimonials"],
  queryFn: async (): Promise<TestimonialRow[]> => {
    const { data, error } = await supabase
      .from("testimonials" as never)
      .select("*")
      .eq("published", true)
      .order("sort_order");
    if (error) throw error;
    return (data ?? []) as unknown as TestimonialRow[];
  },
});

export const allTestimonialsQuery = queryOptions({
  queryKey: ["testimonials", "all"],
  queryFn: async (): Promise<TestimonialRow[]> => {
    const { data, error } = await supabase
      .from("testimonials" as never)
      .select("*")
      .order("sort_order");
    if (error) throw error;
    return (data ?? []) as unknown as TestimonialRow[];
  },
});

export const bookingsQuery = queryOptions({
  queryKey: ["bookings"],
  queryFn: async (): Promise<BookingRow[]> => {
    const { data, error } = await supabase
      .from("bookings" as never)
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as unknown as BookingRow[];
  },
});

export const publishedFeedbacksQuery = queryOptions({
  queryKey: ["feedbacks", "published"],
  queryFn: async (): Promise<FeedbackRow[]> => {
    const { data, error } = await supabase
      .from("feedbacks" as never)
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as unknown as FeedbackRow[];
  },
});

export const allFeedbacksQuery = queryOptions({
  queryKey: ["feedbacks", "all"],
  queryFn: async (): Promise<FeedbackRow[]> => {
    const { data, error } = await supabase
      .from("feedbacks" as never)
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as unknown as FeedbackRow[];
  },
});

// Generic upsert/delete helpers for admin CRUD
export function useUpsert<T extends Record<string, unknown>>(table: string, invalidateKeys: string[][]) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (row: T) => {
      const { error } = await supabase.from(table as never).upsert(row as never);
      if (error) throw error;
    },
    onSuccess: () => invalidateKeys.forEach((k) => qc.invalidateQueries({ queryKey: k })),
  });
}

export function useDelete(table: string, invalidateKeys: string[][]) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from(table as never).delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => invalidateKeys.forEach((k) => qc.invalidateQueries({ queryKey: k })),
  });
}

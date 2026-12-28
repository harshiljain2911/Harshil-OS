import { useQuery } from "@tanstack/react-query";
import { listCollection, getItem, getSite } from "./api";
import snapshot from "@/content/publicSnapshot.json";

export const fallbackSite = snapshot.site;
export const fallbackCollections = snapshot.collections;
const revision = fallbackSite.identity.brand_slug;
let pendingSite;
let lastCheck = 0;

// Only serve content from the matching revision. A previous backend deployment
// must not override the new, verified portfolio with stale profile claims.
export async function liveSite() {
  if (!pendingSite || Date.now() - lastCheck > 60_000) {
    lastCheck = Date.now();
    pendingSite = getSite({ timeout: 4500 }).then((site) =>
      site?.identity?.brand_slug === revision ? site : null
    ).catch(() => null);
  }
  return pendingSite;
}

const getPublishedSite = async () => (await liveSite()) || fallbackSite;
const getPublishedCollection = async (name) => {
  if (await liveSite()) {
    try {
      const result = await listCollection(name, { timeout: 4500 });
      if (Array.isArray(result)) return result;
    } catch { /* fall back to the committed release below */ }
  }
  return fallbackCollections[name] || [];
};
const getPublishedItem = async (name, slug) => {
  if (await liveSite()) {
    try {
      const result = await getItem(name, slug, { timeout: 4500 });
      if (result?.slug === slug) return result;
    } catch { /* fall back to the committed release below */ }
  }
  return (fallbackCollections[name] || []).find((item) => item.slug === slug) || null;
};

export const useCollection = (name) => useQuery({
  queryKey: ["collection", name],
  queryFn: () => getPublishedCollection(name),
  initialData: fallbackCollections[name] || [],
  staleTime: 0,
  retry: false,
});

export const useItem = (name, slug) => useQuery({
  queryKey: ["item", name, slug],
  queryFn: () => getPublishedItem(name, slug),
  initialData: () => (fallbackCollections[name] || []).find((item) => item.slug === slug) || null,
  enabled: !!slug,
  retry: false,
});

export const useSite = () => useQuery({
  queryKey: ["site"],
  queryFn: getPublishedSite,
  initialData: fallbackSite,
  staleTime: 0,
  retry: false,
});

export const useLiveContent = () => useQuery({
  queryKey: ["live-content"],
  queryFn: async () => Boolean(await liveSite()),
  staleTime: 60_000,
  retry: false,
});

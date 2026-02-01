import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

// Types derived directly from the API definition
type LeaderboardResponse = z.infer<typeof api.reputation.leaderboard.responses[200]>;
type ReputationResponse = z.infer<typeof api.reputation.get.responses[200]>;

export function useLeaderboard(metric: 'notoriety' | 'heat' | 'citizenRep', limit = 10, guildId?: string) {
  return useQuery<LeaderboardResponse>({
    queryKey: [api.reputation.leaderboard.path, metric, limit, guildId],
    queryFn: async () => {
      // Construct URL with query parameters manually since buildUrl only handles path params
      const url = new URL(api.reputation.leaderboard.path, window.location.origin);
      url.searchParams.append("metric", metric);
      url.searchParams.append("limit", limit.toString());
      if (guildId) {
        url.searchParams.append("guildId", guildId);
      }

      const res = await fetch(url.toString(), { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch leaderboard");
      return api.reputation.leaderboard.responses[200].parse(await res.json());
    },
  });
}

export function useUserReputation(userId: string) {
  return useQuery<ReputationResponse>({
    queryKey: [api.reputation.get.path, userId],
    queryFn: async () => {
      if (!userId) throw new Error("User ID is required");
      
      const url = buildUrl(api.reputation.get.path, { userId });
      const res = await fetch(url, { credentials: "include" });
      
      if (res.status === 404) throw new Error("User not found");
      if (!res.ok) throw new Error("Failed to fetch user reputation");
      
      return api.reputation.get.responses[200].parse(await res.json());
    },
    enabled: !!userId && userId.length > 0,
    retry: false,
  });
}

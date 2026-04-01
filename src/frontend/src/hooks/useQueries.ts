import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useGetCount() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["count"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIncrement() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.increment();
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["count"], data);
    },
  });
}

export function useDecrement() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.decrement();
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["count"], data);
    },
  });
}

export function useReset() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.reset();
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["count"], data);
    },
  });
}

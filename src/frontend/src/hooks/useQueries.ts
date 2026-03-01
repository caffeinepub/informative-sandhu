import { useQuery } from "@tanstack/react-query";
import type { Galaxy, Planet, Star } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllPlanets() {
  const { actor, isFetching } = useActor();
  return useQuery<Planet[]>({
    queryKey: ["planets"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPlanets();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllStars() {
  const { actor, isFetching } = useActor();
  return useQuery<Star[]>({
    queryKey: ["stars"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllStars();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllGalaxies() {
  const { actor, isFetching } = useActor();
  return useQuery<Galaxy[]>({
    queryKey: ["galaxies"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGalaxies();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllSpaceFacts() {
  const { actor, isFetching } = useActor();
  return useQuery<string[]>({
    queryKey: ["spaceFacts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSpaceFacts();
    },
    enabled: !!actor && !isFetching,
  });
}

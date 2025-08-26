import { PokeApiListRequestParams } from "@/types/api";
import { useQuery } from "@tanstack/react-query";
import { GameClient, NamedAPIResourceList } from "pokenode-ts";

export const gameKeys = {
  listVersions: ["versions"] as const,
};

export function useVersions(params?: PokeApiListRequestParams) {
  const gameClient = new GameClient();
  return useQuery<NamedAPIResourceList, Error>({
    queryKey: gameKeys.listVersions,
    queryFn: () => gameClient.listVersions(params?.offset, params?.limit),
  });
}

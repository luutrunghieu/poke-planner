import { PokeApiListRequestParams } from "@/types/api";
import { useQuery } from "@tanstack/react-query";
import {
  GameClient,
  NamedAPIResourceList,
  Pokedex,
  Pokemon,
  PokemonClient,
  PokemonSpecies,
  Version,
  VersionGroup,
} from "pokenode-ts";

export const gameKeys = {
  listVersions: ["versions"] as const,
  versionGroups: ["version-groups"] as const,
  species: ["species"] as const,
  pokedex: ["pokedex"] as const,
  pokemon: ["pokemon"] as const,
  versionDetail: (name: string) => [...gameKeys.listVersions, name] as const,
  versionGroupDetail: (name: string) => [...gameKeys.versionGroups, name] as const,
  specieDetail: (name: string) => [...gameKeys.species, name] as const,
  pokedexDetail: (name: string) => [...gameKeys.pokedex, name] as const,
  pokemonDetail: (name: string) => [...gameKeys.pokemon, name] as const,
};

export function useGetVersions(params?: PokeApiListRequestParams) {
  const gameClient = new GameClient();
  return useQuery<NamedAPIResourceList, Error>({
    queryKey: gameKeys.listVersions,
    queryFn: () => gameClient.listVersions(params?.offset, params?.limit),
  });
}

export function useGetVersionDetail(name: string) {
  const gameClient = new GameClient();
  return useQuery<Version>({
    queryKey: gameKeys.versionDetail(name),
    queryFn: () => gameClient.getVersionByName(name),
    enabled: !!name,
  });
}

export function useGetVersionGroup(name: string) {
  const gameClient = new GameClient();
  return useQuery<VersionGroup>({
    queryKey: gameKeys.versionGroupDetail(name),
    queryFn: () => gameClient.getVersionGroupByName(name),
    enabled: !!name,
  });
}

export function useGetPokedex(name: string) {
  const gameClient = new GameClient();
  return useQuery<Pokedex>({
    queryKey: gameKeys.pokedexDetail(name),
    queryFn: () => gameClient.getPokedexByName(name),
    enabled: !!name,
  });
}

export function useGetPokemonSpecie(name: string) {
  const pokemonClient = new PokemonClient();
  return useQuery<PokemonSpecies>({
    queryKey: gameKeys.specieDetail(name),
    queryFn: () => pokemonClient.getPokemonSpeciesByName(name),
    enabled: !!name,
  });
}

export function useGetPokemonDetail(name: string) {
  const pokemonClient = new PokemonClient();
  return useQuery<Pokemon>({
    queryKey: gameKeys.pokemonDetail(name),
    queryFn: () => pokemonClient.getPokemonByName(name),
    enabled: !!name,
  });
}

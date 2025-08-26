import { Pokedex, Pokemon, Version } from "pokenode-ts";
import { create } from "zustand";

interface Member {
  pokemon?: Pokemon;
}

interface PlannerState {
  version: Version | null;
  pokedex: Pokedex | null;
  team: Member[];
  setVersion: (version: Version) => void;
  setPokedex: (pokedex: Pokedex) => void;
  setMember: (index: number, pokemon: Pokemon) => void;
}

export const usePlannerStore = create<PlannerState>((set) => ({
  version: null,
  pokedex: null,
  team: [],
  setVersion: (version: Version) => set({ version }),
  setPokedex: (pokedex: Pokedex) => set({ pokedex }),
  setMember: (index: number, pokemon: Pokemon) =>
    set(({ team, ...rest }) => ({ team: team.toSpliced(index, 1, { pokemon }), ...rest })),
}));

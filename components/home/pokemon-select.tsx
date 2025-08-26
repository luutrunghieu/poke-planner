"use client";

import { usePlannerStore } from "@/hooks/usePlannerStore";
import { useShallow } from "zustand/react/shallow";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../ui/command";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useGetPokemonDetail, useGetPokemonSpecie } from "@/hooks/useGame";

export default function PokemonSelect({ index }: { index: number }) {
  const [open, setOpen] = useState<boolean>(false);
  const [specieName, setSpecieName] = useState<string>();
  const { pokedex, setMember } = usePlannerStore(
    useShallow((state) => ({ pokedex: state.pokedex, setMember: state.setMember }))
  );

  const { data: pokemonSpecie } = useGetPokemonSpecie(specieName || "");
  const { data: pokemon } = useGetPokemonDetail(
    pokemonSpecie?.varieties.find((variety) => variety.is_default)?.pokemon.name || ""
  );

  useEffect(() => {
    if (pokemon) {
      setMember(index, pokemon);
    }
  }, [pokemon, index]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" aria-expanded={open} className="w-[200px] justify-between">
          {specieName ? specieName : "Select pokemon..."}
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Search pokemon..." />
          <CommandList>
            <CommandEmpty>No version found.</CommandEmpty>
            <CommandGroup>
              {pokedex?.pokemon_entries.map((pokemonEntry) => (
                <CommandItem
                  key={pokemonEntry.pokemon_species.name}
                  value={pokemonEntry.pokemon_species.name}
                  onSelect={(value) => {
                    setSpecieName(value);
                    setOpen(false);
                  }}
                >
                  <CheckIcon
                    className={cn(
                      "mr-2 h-4 w-4",
                      specieName === pokemonEntry.pokemon_species.name ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {pokemonEntry.pokemon_species.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

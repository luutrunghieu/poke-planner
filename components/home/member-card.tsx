"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader } from "../ui/card";
import PokemonSelect from "./pokemon-select";
import { usePlannerStore } from "@/hooks/usePlannerStore";
import { useShallow } from "zustand/react/shallow";

export default function MemberCard({ index }: { index: number }) {
  const { member = {} } = usePlannerStore(useShallow((state) => ({ member: state.team[index] })));
  const { pokemon } = member;
  return (
    <Card className="w-[230px]">
      <CardHeader className="justify-center">
        <PokemonSelect index={index} />
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        {pokemon ? (
          <Image src={pokemon.sprites.front_default || ""} alt={pokemon.name} width={200} height={200} />
        ) : (
          <div className="w-[200px] h-[200px] flex items-center justify-center">Please select pokemon</div>
        )}
      </CardContent>
    </Card>
  );
}

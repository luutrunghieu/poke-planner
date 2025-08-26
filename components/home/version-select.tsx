"use client";

import { useEffect, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useGetPokedex, useGetVersionDetail, useGetVersionGroup, useGetVersions } from "@/hooks/useGame";
import { usePlannerStore } from "@/hooks/usePlannerStore";
import { useShallow } from "zustand/react/shallow";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../ui/command";
import { cn } from "@/lib/utils";

export default function VersionSelect() {
  const [open, setOpen] = useState(false);
  const { data: getVersionResponse } = useGetVersions({ limit: 1000 });
  const versions = getVersionResponse?.results || [];

  const [versionName, setVersionName] = useState<string | null>(null);

  const { setVersion, setPokedex } = usePlannerStore(
    useShallow((state) => ({ version: state.version, setVersion: state.setVersion, setPokedex: state.setPokedex }))
  );

  const { data: versionDetail } = useGetVersionDetail(versionName || "");

  const { data: versionGroup } = useGetVersionGroup(versionDetail?.version_group.name || "");

  const { data: pokedex } = useGetPokedex(
    versionGroup?.pokedexes.filter((pokedex) => !pokedex.name.includes("national"))[0]?.name || ""
  );

  useEffect(() => {
    if (versionDetail) {
      setVersion(versionDetail);
    }
  }, [versionDetail]);

  useEffect(() => {
    if (pokedex) {
      setPokedex(pokedex);
    }
  }, [pokedex]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" aria-expanded={open} className="w-[200px] justify-between">
          {versionName ? versionName : "Select version..."}
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Search version..." />
          <CommandList>
            <CommandEmpty>No version found.</CommandEmpty>
            <CommandGroup>
              {versions.map((version) => (
                <CommandItem
                  key={version.name}
                  value={version.name}
                  onSelect={(value) => {
                    setVersionName(value);
                    setOpen(false);
                  }}
                >
                  <CheckIcon
                    className={cn("mr-2 h-4 w-4", versionName === version.name ? "opacity-100" : "opacity-0")}
                  />
                  {version.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

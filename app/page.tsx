"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useVersions } from "@/hooks/useGame";

export default function Home() {
  const { data: getVersionResponse, isLoading } = useVersions();
  const versions = getVersionResponse?.results || [];
  return (
    <>
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">Build Your Perfect Team</h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Plan, strategize, and optimize your Pokémon team for any game. Choose your adventure and start building the
          ultimate team today.
        </p>
        <div className="flex justify-center">
          <Select>
            <SelectTrigger className="w-[180px]" disabled={isLoading}>
              <SelectValue placeholder="Select game version" />
            </SelectTrigger>
            <SelectContent>
              {versions.map((version) => (
                <SelectItem key={version.name} value={version.name}>
                  {version.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </section>
    </>
  );
}

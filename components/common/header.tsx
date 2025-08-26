import { SunIcon } from "lucide-react";
import { Button } from "../ui/button";
import { ModeToggle } from "./mode-toggle";

export default async function Header() {
  return (
    <header className="flex w-full items-center justify-center border-b px-4">
      <div className="container flex h-20 items-center justify-between">
        <span className="text-2xl font-bold">PokePlanner</span>
        <ModeToggle />
      </div>
    </header>
  );
}

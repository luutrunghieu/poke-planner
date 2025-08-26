import MemberCard from "@/components/home/member-card";
import VersionSelect from "@/components/home/version-select";

export default function Home() {
  return (
    <>
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">Build Your Perfect Team</h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Plan, strategize, and optimize your Pokémon team for any game. Choose your adventure and start building the
          ultimate team today.
        </p>
        <div className="flex justify-center mb-12">
          <VersionSelect />
        </div>
        <div
          className="grid justify-center gap-4"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, max-content))",
          }}
        >
          {Array.from(Array(6).keys()).map((index) => (
            <MemberCard key={index} index={index} />
          ))}
        </div>
      </section>
    </>
  );
}

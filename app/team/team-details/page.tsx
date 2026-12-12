import TeamDetailsHero from "@/components/team/TeamDetailsHero";
import TeamDetailsSection from "@/components/team/TeamDetailsSection";


export default function TeamDetails() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TeamDetailsHero />
      <TeamDetailsSection />
    </div>
  );
}

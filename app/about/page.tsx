import AboutHero from "@/components/about/AboutHero";
import AboutSec from "@/components/about/AboutSec";
import MissionVision from "@/components/about/MissionVision";

export default function About() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <AboutHero />
      <AboutSec />
      <MissionVision />
    </div>
  );
}

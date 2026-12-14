import MissionVisionHero from "@/components/mission-vision/MissionVisionHero";
import MissionVisionSection from "@/components/mission-vision/MissionVisionSection";


export default function About() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <MissionVisionHero />
      <MissionVisionSection />
    </div>
  );
}

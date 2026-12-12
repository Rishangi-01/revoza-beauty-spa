import DisclaimerHero from "@/components/disclaimer/DisclaimerHero";
import DisclaimerSection from "@/components/disclaimer/DisclaimerSection";


export default function Disclaimer() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <DisclaimerHero />
      <DisclaimerSection />
    </div>
  );
}

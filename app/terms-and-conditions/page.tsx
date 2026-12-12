import TermsConditionsSection from "@/components/terms-and-conditions/TermsConditionsSection";
import TermsHero from "@/components/terms-and-conditions/TermsHero";


export default function TermsConditions() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TermsHero />
      <TermsConditionsSection />
    </div>
  );
}

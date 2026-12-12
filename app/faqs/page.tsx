import FaqSec from "@/components/faqs/FaqSec";
import FaqsHero from "@/components/faqs/FaqsHero";


export default function Faqs() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <FaqsHero />
      <FaqSec />
    </div>
  );
}

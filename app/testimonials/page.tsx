import TestimonialCard from "@/components/testimonial/TestimonialCard";
import TestimonialHero from "@/components/testimonial/TestimonialHero";


export default function Testimonials() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TestimonialHero />
      <TestimonialCard />
    </div>
  );
}

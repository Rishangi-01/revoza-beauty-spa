import About from "@/components/home/About";
import BlogSection from "@/components/home/BlogSection";
import ContactSection from "@/components/home/ContactSection";
import FaqsSection from "@/components/home/FaqsSection";
import GallerySection from "@/components/home/GallerySection";
import Hero from "@/components/home/Hero";
import OurServices from "@/components/home/OurServices";
import OurTeamSection from "@/components/home/OurTeamSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero />
      <About />
      <OurServices />
      <WhyChooseUsSection />
      <OurTeamSection />
      <GallerySection />
      <BlogSection />
      <FaqsSection />
      <ContactSection />
    </div>
  );
}

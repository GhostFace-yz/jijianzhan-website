import Navigation from "@/app/components/Navigation";
import ScrollSnap from "@/app/components/ScrollSnap";
import Hero from "@/app/sections/Hero";
import Services from "@/app/sections/Services";
import Cases from "@/app/sections/Cases";
import About from "@/app/sections/About";
import Contact from "@/app/sections/Contact";

export default function Home() {
  return (
    <>
      <Navigation />
      <div className="flex flex-col flex-1 bg-background h-screen overflow-hidden">
        <ScrollSnap>
          <Hero />
          <Services />
          <Cases />
          <About />
          <Contact />
        </ScrollSnap>
      </div>
    </>
  );
}

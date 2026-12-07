import { Reveals } from "@/components/motion/Reveals";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Work } from "@/components/sections/Work";
import { Showcase } from "@/components/sections/Showcase";
import { About } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Brief } from "@/components/sections/Brief";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <Reveals>
      <Hero />
      <Intro />
      <Work />
      <Showcase />
      <About />
      <Process />
      <Services />
      <Brief />
      <Contact />
    </Reveals>
  );
}

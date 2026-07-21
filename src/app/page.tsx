import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills} from "@/components/sections/skills";
import { Services } from "@/components/sections/services";
// import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Certifications } from "@/components/sections/certifications";
// import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Services />
      {/* <Projects /> */}
      <Experience />
      <Education />
      <Certifications />
      {/* <Testimonials /> */}
      <Contact />
    </>
  );
}
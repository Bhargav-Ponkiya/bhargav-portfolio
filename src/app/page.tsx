import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Stack from "@/components/Stack";
import Values from "@/components/Values";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import WakeServers from "@/components/WakeServers";

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Values />
      <Stack />
      <Projects />
      <Contact />
      <WakeServers />
    </>
  );
}

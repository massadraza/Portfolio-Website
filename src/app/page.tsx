import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";
import PipelineStory from "@/components/PipelineStory";
import ProjectsGrid from "@/components/ProjectsGrid";
import Skills from "@/components/Skills";
import Now from "@/components/Now";
import About from "@/components/About";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";

export default function Home() {
  return (
    <>
      <CommandPalette />
      <Nav />
      <main className="page">
        <Hero />
        <Timeline />
        <PipelineStory />
        <ProjectsGrid />
        <Skills />
        <Now />
        <About />
        <Footer />
      </main>
    </>
  );
}

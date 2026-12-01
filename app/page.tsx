import { Hero } from "@/components/hero";
import { HomeFooter } from "@/components/home-footer";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Hero projects={projects} />
      <HomeFooter />
    </>
  );
}

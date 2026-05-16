import Experience3D from "@/sections/Experience3D/Experience3D";
import Features from "@/sections/Features/Features";
import Footer from "@/sections/Footer/Footer";
import Hero from "@/sections/Hero/Hero";
import Navbar from "@/sections/Navbar/Navbar";
import Stats from "@/sections/Stats/Stats";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Experience3D />
      <Stats />
      <Footer />
    </main>
  );
}

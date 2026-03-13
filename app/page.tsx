import Navbar from "@/components/framer/Navbar";
import HeroSection from "@/components/framer/HeroSection";
import DesignPublishSection from "@/components/framer/DesignPublishSection";
import ProcessSection from "@/components/framer/ProcessSection";
import FooterSection from "@/components/framer/FooterSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <section id="hero"><HeroSection /></section>
      <section id="projects"><DesignPublishSection /></section>
      <section id="process"><ProcessSection /></section>
      <section id="pricing"><FooterSection /></section>
    </main>
  );
}

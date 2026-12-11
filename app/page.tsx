import SiteNav from "@/components/SiteNav";
import HeroSection from "@/components/HeroSection";
import WorkSection from "@/components/WorkSection";
import WritingSection from "@/components/WritingSection";
import AboutSection from "@/components/AboutSection";
import CvSection from "@/components/CvSection";
import ContactSection from "@/components/ContactSection";
import SiteFooter from "@/components/SiteFooter";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <main>
      <SiteNav />
      <HeroSection />
      <FadeIn><WorkSection /></FadeIn>
      <FadeIn><WritingSection /></FadeIn>
      <FadeIn><AboutSection /></FadeIn>
      <FadeIn><CvSection /></FadeIn>
      <FadeIn><ContactSection /></FadeIn>
      <FadeIn><SiteFooter /></FadeIn>
    </main>
  );
}

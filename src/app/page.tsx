import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import FeaturesCardDeal from "@/components/home/FeaturesCardDeal";
import TextLogoScroll from "@/components/home/LogoScrollSection";
import VerticalTimeline from "@/components/home/VerticalTimelineSection";
import TimelineDemo from "@/components/home/Projects";
import { ContactSection } from "@/components/home/ContactSection";
import { Footer } from "@/components/home/Footer";
import { ScrollSplitCard } from "@/components/home/ScrollSplitCard";
import { NewsletterBookshelf } from "@/components/Newsletter/newsLetterShelf";
import SkillComparisonSlider from "@/components/home/SkillComparisonSlider";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <FeaturesCardDeal />
        <TimelineDemo />
        <SkillComparisonSlider />
        {/* <TextLogoScroll /> */}
        <VerticalTimeline />
        <ScrollSplitCard />
        <ContactSection />
        {/* <NewsletterBookshelf /> */}
      </main>
      <Footer />
    </div>
  );
}

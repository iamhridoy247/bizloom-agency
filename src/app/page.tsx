import Navbar from "../components/Navbar"; 
import InitializeConnection from "../components/sections/contact"; 
import Footer from "../components/sections/footer"; 
import Hero from "../components/sections/hero"; 
import { FAQ, Process, ProofAndPricing, Services, TrustAndProblem, Work } from "../components/sections/AgencySections";
import VisitTracker from "../components/VisitTracker";
import BizloomChat from "../components/BizloomChat";
import { generatePageMetadata } from "../lib/metadata";

export const metadata = generatePageMetadata({
  title: "Web Design, SEO & AI Search Optimization",
  description: "Launch a fast, conversion-focused business website in 7 or 14 days with Google SEO, AI search optimization (GEO), and video SEO—or hire Bizloom for a standalone visibility audit.",
});

export default function Home() {
  return (
    <div className="bg-background min-h-screen">
      <VisitTracker />
      <Navbar />
      <main>
        <section id="home"><Hero /></section>
        <TrustAndProblem />
        <Services />
        <Process />
        <Work />
        <ProofAndPricing />
        <FAQ />
        <section id="contact"><InitializeConnection /></section>
      </main>
      <Footer />
      <BizloomChat />
    </div>
  );
}
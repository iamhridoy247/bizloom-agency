import Navbar from "../components/Navbar"; 
import InitializeConnection from "../components/sections/contact"; 
import Footer from "../components/sections/footer"; 
import Hero from "../components/sections/hero"; 
import { FAQ, Process, ProofAndPricing, Services, TrustAndProblem, Work } from "../components/sections/AgencySections";
import VisitTracker from "../components/VisitTracker";
import { generatePageMetadata } from "../lib/metadata";

export const metadata = generatePageMetadata({
  title: "Websites That Turn Visitors Into Customers",
  description: "Devloom builds fast, clear websites that help small businesses turn more visitors into customers, bookings, and sales.",
});

export default function Home() {
  return (
    <div className="bg-primary min-h-screen">
      <VisitTracker />
      <a href="#contact" className="fixed bottom-4 right-4 z-40 hidden bg-secondary px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-black shadow-lg transition-transform hover:-translate-y-1 sm:block">
        Get a Free Website Audit
      </a>
      <main>
        <Navbar />
        <section id="home"><Hero /></section>
        <TrustAndProblem />
        <Services />
        <Process />
        <Work />
        <ProofAndPricing />
        <FAQ />
        <section id="contact"><InitializeConnection /></section>
        <section id="footer"><Footer /></section>
      </main>
    </div>
  );
}
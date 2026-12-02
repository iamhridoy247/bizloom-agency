import Navbar from "../components/Navbar"; 
import InitializeConnection from "../components/sections/contact"; 
import Footer from "../components/sections/footer"; 
import Hero from "../components/sections/hero"; 
import { FAQ, Process, ProofAndPricing, Services, TrustAndProblem, Work } from "../components/sections/AgencySections";
import VisitTracker from "../components/VisitTracker";
import { generatePageMetadata } from "../lib/metadata";

export const metadata = generatePageMetadata({
  title: "Websites That Turn Visitors Into Customers",
  description: "Bizloom builds fast, clear websites that help small businesses turn more visitors into customers, bookings, and sales.",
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
    </div>
  );
}
import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Dashboard from "../components/dashboard";
import Features from "../components/features";
import Chart from "../components/chart";
import Testimonials from "../components/testimonials";
import Pricing from "../components/pricing";
import Footer from "../components/footer";

export default function Home() {
  return (
    <main className="bg-[#f5f6f8]">
      <Navbar />

      <div className="pt-[92px]">
        <Hero />
        <Dashboard />
        <Features />
        <Chart />
        <Testimonials />
        <Pricing />
        <Footer />
      </div>
    </main>
  );
}
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/sections/Navbar";
import { Hero } from "@/sections/Hero";
import { CredentialsBar } from "@/sections/CredentialsBar";
import { About } from "@/sections/About";
import { Manifesto } from "@/sections/Manifesto";
import { StatementMarquee } from "@/sections/StatementMarquee";
import { Services } from "@/sections/Services";
import { Certificates } from "@/sections/Certificates";
import { Testimonials } from "@/sections/Testimonials";
import { Awareness } from "@/sections/Awareness";
import { Faq } from "@/sections/Faq";
import { Booking } from "@/sections/Booking";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

const Home = () => (
  <div className="bg-[#FDFBF7] min-h-screen">
    <Navbar />
    <main>
      <Hero />
      <CredentialsBar />
      <About />
      <Manifesto />
      <StatementMarquee />
      <Services />
      <Certificates />
      <Testimonials />
      <Awareness />
      <Faq />
      <Booking />
      <Contact />
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <div className="App">
      <SmoothScroll>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </BrowserRouter>
      </SmoothScroll>
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;

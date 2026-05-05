import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Expertise } from "./components/Expertise";
import { Services } from "./components/Services";
import { Research } from "./components/Research";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1758206523826-a65d4cf070aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGluaWNhbCUyMHBhdGhvbG9neSUyMGxhYm9yYXRvcnklMjBtaWNyb3Njb3BlfGVufDF8fHx8MTc3Mjc4NDc4MHww&ixlib=rb-4.1.0&q=80&w=1080";

const DOCTOR_IMAGE = "/img/doctor_image.jpg";

const LAB_IMAGE =
  "https://images.unsplash.com/photo-1766297247072-93fd815afef3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcmVzZWFyY2glMjBsYWJvcmF0b3J5JTIwc2NpZW5jZXxlbnwxfHx8fDE3NzI3ODM1MjR8MA&ixlib=rb-4.1.0&q=80&w=1080";

const SLIDE_IMAGE =
  "https://images.unsplash.com/photo-1631048004867-2e792ff71cf7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b2xvZ3klMjB0aXNzdWUlMjBiaW9wc3klMjBwYXRob2xvZ3klMjBzbGlkZXxlbnwxfHx8fDE3NzI3ODQ3ODN8MA&ixlib=rb-4.1.0&q=80&w=1080";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero heroImage={HERO_IMAGE} />
      <About doctorImage={DOCTOR_IMAGE} />
      <Expertise />
      <Services />
      <Research labImage={LAB_IMAGE} slideImage={SLIDE_IMAGE} />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

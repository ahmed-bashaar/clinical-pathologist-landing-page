import { ChevronDown } from "lucide-react";

interface HeroProps {
  heroImage: string;
}

export function Hero({ heroImage }: HeroProps) {
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d2f4a]/90 via-[#1a4f7a]/80 to-[#0d2f4a]/70" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-white text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2d9cdb]/30 border border-[#2d9cdb]/50 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#2d9cdb] animate-pulse" />
            <span className="text-[#7dcfff] text-sm">Board-Certified Clinical Pathologist</span>
          </div>

          <h1 className="text-white mb-6" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.15 }}>
            Dr. Eleanor Mitchell
            <br />
            <span className="text-[#2d9cdb]">MD, PhD, FCAP</span>
          </h1>

          <p className="text-blue-100 text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
            Advancing diagnostic medicine through precision pathology, cutting-edge
            research, and compassionate patient-centered care for over 20 years.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-7 py-3.5 rounded-full bg-[#2d9cdb] text-white hover:bg-[#1a84c5] transition-all hover:shadow-lg hover:shadow-[#2d9cdb]/30"
            >
              Request Consultation
            </button>
            <button
              onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
              className="px-7 py-3.5 rounded-full border border-white/40 text-white hover:bg-white/10 transition-all"
            >
              Learn More
            </button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
            {[
              { value: "20+", label: "Years Experience" },
              { value: "5,000+", label: "Cases Diagnosed" },
              { value: "40+", label: "Publications" },
            ].map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <p className="text-white text-2xl font-bold">{stat.value}</p>
                <p className="text-blue-200 text-xs mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5" />
      </button>
    </section>
  );
}

import React, { useEffect, useState } from "react";

export default function Welcome() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimate(true);
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  const scrollToAyeNyingCe = () => {
    const section = document.getElementById("aye-nying-ce");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.045] blur-[140px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute right-[-150px] top-[20%] h-[300px] w-[300px] rounded-full bg-gold-muted/[0.025] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 sm:px-8 lg:px-12">
        <div
          className={`flex items-center gap-4 transition-all duration-1000 ${
            animate ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <span className="h-px w-10 bg-gold/60 sm:w-14" />

          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold-soft sm:text-xs sm:tracking-[0.35em]">
            Parami Knowledge Offering Center
          </span>
        </div>

        <div className="mt-10 max-w-5xl sm:mt-14 lg:mt-16">
          <h1
            className={`text-5xl font-light leading-[0.98] tracking-[-0.055em] text-[#f7f4ec] transition-all duration-[1200ms] ease-out sm:text-6xl md:text-7xl lg:text-[90px] xl:text-[105px] ${
              animate ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
          >
            Nurturing minds.
            <br />
            <span className="font-serif italic text-gold-soft">
              Serving
            </span>{" "}
            the community.
          </h1>
        </div>

        <div
          className={`mt-10 max-w-2xl transition-all duration-1000 ${
            animate ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
          style={{
            transitionDelay: "250ms",
          }}
        >
          <p className="text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
            We are dedicated to offering{" "}
            <span className="font-medium text-white">free education</span>,
            compassionate learning, and spiritual guidance to everyone, creating
            opportunities for a brighter future in{" "}
            <span className="font-serif italic text-white">
              Pakokku, Myanmar
            </span>
            .
          </p>
        </div>

        <div
          className={`mt-10 transition-all duration-1000 ${
            animate ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
          style={{
            transitionDelay: "400ms",
          }}
        >
          <button
            onClick={scrollToAyeNyingCe}
            className="group inline-flex items-center gap-4 rounded-full bg-gold px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#18140d] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft sm:text-xs"
          >
            <span>Explore More</span>

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/10 transition-transform duration-500 group-hover:translate-y-0.5">
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 4V16M5 11L10 16L15 11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>

        <div
          className={`absolute bottom-8 right-6 hidden flex-col items-center gap-3 transition-all duration-1000 sm:right-8 lg:flex ${
            animate ? "opacity-100" : "opacity-0"
          }`}
          style={{
            transitionDelay: "1000ms",
          }}
        ></div>
      </div>
    </section>
  );
}

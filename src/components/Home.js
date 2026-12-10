import React from "react";

import Header from "./Header";
import Welcome from "./Welcome";
import Footer from "./Footer";
import Offer from "./Offer";
import PhotoCarousel from "./PhotoCarousel";
import OfferMore from "./OfferMore";
import AyeNyingCe from "./AyeNyingCe";

import bg_img from "../assets/images/welcome_bg1.jpg";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Home() {
  const scrollToBottom = () => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <div className="santisukha-theme min-h-screen bg-[#11100e] text-white">
      <div className="relative min-h-screen">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-screen bg-cover bg-center"
          style={{
            backgroundImage: `url(${bg_img})`,
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-screen bg-gradient-to-b from-[#090806]/80 via-[#11100e]/65 to-[#11100e]" />

        <div className="relative z-10">
          {/* =====================================================
              HEADER
          ====================================================== */}
          <Header />

          {/* =====================================================
              HERO / WELCOME
          ====================================================== */}
          <Welcome />

          {/* =====================================================
              OFFER MORE
          ====================================================== */}
          <OfferMore />

          {/* =====================================================
              AYE NYING CE
          ====================================================== */}
          <AyeNyingCe />

          <section
            id="about"
            className="relative overflow-hidden py-24 sm:py-32 lg:py-40"
          >
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.035] blur-[140px]"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
              <div className="mb-12 flex items-center justify-center gap-4 sm:mb-16">
                <span className="h-px w-10 bg-gold/50 sm:w-16" />

                <span className="text-[10px] font-medium uppercase tracking-[0.45em] text-gold/70 sm:text-xs">
                  About Us
                </span>

                <span className="h-px w-10 bg-gold/50 sm:w-16" />
              </div>

              <div className="mx-auto max-w-4xl text-center">
                <h2 className="text-4xl font-light leading-[1.05] tracking-[-0.04em] text-[#f5f1e8] sm:text-5xl md:text-6xl lg:text-7xl">
                  Empowering Students
                  <br />
                  <span className="font-serif italic text-gold-light/90">
                    Through Education
                  </span>
                </h2>

                <p className="mt-6 text-xs uppercase tracking-[0.35em] text-white/35 sm:text-sm">
                  Since 2005
                </p>
              </div>

              <div className="mx-auto my-12 flex items-center justify-center gap-4">
                <span className="h-px w-16 bg-white/10 sm:w-24" />
              </div>

              <div className="mx-auto max-w-3xl text-center">
                <p className="text-lg leading-8 text-white/65 sm:text-xl sm:leading-9">
                  <span className="font-medium text-white">
                    Sasana Byatti Santisukha Parahita Monastery
                  </span>{" "}
                  has proudly provided free education to students who
                  successfully pass our entrance examination.
                </p>

                <p className="mt-6 text-sm leading-7 text-white/40 sm:text-base sm:leading-8">
                  Our mission is to nurture young minds and create brighter
                  futures for the community in{" "}
                  <span className="font-serif italic text-white/70">
                    Pakokku, Myanmar
                  </span>
                  .
                </p>

                <p className="mt-6 text-sm leading-7 text-white/40 sm:text-base sm:leading-8">
                  Since our founding, compassionate volunteer teachers and
                  generous supporters have helped us support hundreds of
                  students. We believe education is the foundation for a better
                  tomorrow.
                </p>
              </div>

              <div className="mx-auto mt-16 max-w-3xl border-y border-white/[0.08] sm:mt-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 sm:divide-x sm:divide-white/[0.08]">
                  <div className="px-6 py-8 text-center sm:py-10">
                    <p className="text-3xl font-light tracking-tight text-white sm:text-4xl">
                      2005
                    </p>

                    <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-white/30 sm:text-[10px]">
                      Founded
                    </p>
                  </div>

                  <div className="border-t border-white/[0.08] px-6 py-8 text-center sm:border-t-0 sm:py-10">
                    <p className="text-3xl font-light tracking-tight text-white sm:text-4xl">
                      4000
                      <span className="text-gold">+</span>
                    </p>

                    <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-white/30 sm:text-[10px]">
                      Students Supported
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <PhotoCarousel />

          <Offer />

          <Footer />
        </div>
      </div>
    </div>
  );
}

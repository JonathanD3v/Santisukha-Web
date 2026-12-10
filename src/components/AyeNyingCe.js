import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

import stage1 from "../assets/images/aye_nying_ce/14.jpg";
import stage2 from "../assets/images/aye_nying_ce/4.jpg";
import stage3 from "../assets/images/aye_nying_ce/3.jpg";
import stage4 from "../assets/images/aye_nying_ce/15.jpg";
import stage5 from "../assets/images/aye_nying_ce/9.jpg";
import stage6 from "../assets/images/aye_nying_ce/1.jpg";
import stage7 from "../assets/images/aye_nying_ce/5.jpg";

const photos = [
  {
    image: stage1,
    number: "01",
    className: "lg:col-span-2",
  },
  {
    image: stage2,
    number: "02",
    className: "",
  },
  {
    image: stage3,
    number: "03",
    className: "",
  },
  {
    image: stage4,
    number: "04",
    className: "lg:col-span-2",
  },
  {
    image: stage5,
    number: "05",
    className: "",
  },
  {
    image: stage6,
    number: "06",
    className: "",
  },
  {
    image: stage7,
    number: "07",
    className: "",
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function AyeNyingCe() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  useEffect(() => {
    if (activePhotoIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActivePhotoIndex(null);
      } else if (event.key === "ArrowRight") {
        setActivePhotoIndex((index) => (index + 1) % photos.length);
      } else if (event.key === "ArrowLeft") {
        setActivePhotoIndex(
          (index) => (index - 1 + photos.length) % photos.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhotoIndex]);

  return (
    <section
      id="aye-nying-ce"
      className="relative overflow-hidden bg-[#12110f] text-white"
    >
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-300px] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gold/[0.06] blur-[140px]" />

        <div className="absolute bottom-[10%] left-[-200px] h-[400px] w-[400px] rounded-full bg-gold-muted/[0.04] blur-[120px]" />

        <div className="absolute right-[-200px] top-[40%] h-[400px] w-[400px] rounded-full bg-gold-muted/[0.035] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <section className="relative flex min-h-[75vh] flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-gold/50" />

            <span className="text-[10px] font-medium uppercase tracking-[0.45em] text-gold/80 sm:text-xs">
              A Sacred Journey
            </span>

            <span className="h-px w-10 bg-gold/50" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-5xl text-5xl font-light leading-[0.95] tracking-[-0.04em] text-[#f5f1e8] sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Aye Nying Ce
            <br />
            <span className="font-serif italic text-gold/90">Pagoda</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.35,
            }}
            className="mt-8 max-w-2xl text-sm uppercase tracking-[0.25em] text-white/45 sm:text-base"
          >
            & The Five Buddhas Magga Boat
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1,
              delay: 0.55,
            }}
            className="mt-5 text-base text-gold-soft/70 sm:text-lg"
          >
            “အေးငြိမ်းစေ” ဓမ္မကျောင်းတော် နှင့် မဂ္ဂင်ဖောင်တော်
          </motion.p>

          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 80, opacity: 1 }}
            transition={{
              duration: 1,
              delay: 0.8,
            }}
            className="mt-10 h-px bg-gold/50"
          />

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-10 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8"
          >
            This sacred construction project, inspired by the Dhamma, is
            dedicated to building the Aye Nying Ce Pagoda and the Five Buddhas
            Magga Boat — a symbol of spiritual guidance, merit, peace and unity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1,
              delay: 1.2,
            }}
            className="absolute bottom-0 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
          >
            <span className="text-[9px] uppercase tracking-[0.4em] text-white/30">
              Explore
            </span>

            <motion.div
              animate={{
                height: [20, 35, 20],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-px bg-gold/70"
            />
          </motion.div>
        </section>

        <section className="py-24 sm:py-32">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-end"
          >
            <div>
              <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-gold/70">
                The Journey
              </p>

              <h2 className="text-4xl font-light tracking-tight text-[#f5f1e8] sm:text-5xl">
                Built with
                <br />
                <span className="font-serif italic text-gold/90">faith.</span>
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-7 text-white/45 sm:text-base sm:leading-8 lg:ml-auto">
              Every stage represents more than construction. It represents
              devotion, generosity and the collective effort of people who
              believe in creating a place where peace and mindfulness can
              flourish.
            </p>
          </motion.div>
        </section>

        <section
          aria-label="Aye Nying Ce photo gallery"
          className="scroll-mt-24"
        >
          <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.3em] text-gold-light">
                Photo journal
              </p>
            </div>
            <p className="text-sm text-white/55">Aye Nying Ce · photos</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, index) => (
              <motion.article
                key={photo.number}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-80px",
                }}
                transition={{
                  duration: 0.8,
                  delay: (index % 3) * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1a1813] shadow-[0_20px_60px_rgba(0,0,0,0.28)] transition-all duration-500 hover:-translate-y-1 hover:border-gold/35 hover:shadow-[0_24px_70px_rgba(0,0,0,0.4)] ${photo.className}`}
              >
                <button
                  type="button"
                  onClick={() => setActivePhotoIndex(index)}
                  aria-label={`View photo ${photo.number}`}
                  className={`relative block w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-gold-light ${
                    index === 0 || index === 3
                      ? "aspect-[16/10]"
                      : "aspect-[4/5]"
                  }`}
                >
                  <img
                    src={photo.image}
                    alt={`Aye Nying Ce Pagoda, stage ${photo.number}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#090806]/90 via-[#090806]/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[10px] font-medium tracking-[0.18em] text-white/90 backdrop-blur-md sm:left-5 sm:top-5">
                    {photo.number} <span className="text-white/45">/ 07</span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div>
                      <p className="mb-1.5 text-[9px] font-medium uppercase tracking-[0.24em] text-gold-light">
                        Aye Nying Ce
                      </p>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="relative py-32 sm:py-44">
          <div className="absolute left-1/2 top-0 h-20 w-px -translate-x-1/2 bg-gradient-to-b from-gold/40 to-transparent" />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mx-auto max-w-3xl text-center"
          >
            <blockquote className="font-serif text-2xl font-light leading-relaxed text-[#f5f1e8] sm:text-3xl md:text-4xl">
              “May this noble endeavor bring blessings, peace, and Dhamma light
              to all beings.”
            </blockquote>

            <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-white/35">
              May all supporters of this sacred journey attain health,
              happiness, peace of mind, and progress along the Magga path.
            </p>

            <div className="mx-auto mt-12 flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-white/10" />
              <span className="text-[9px] uppercase tracking-[0.4em] text-white/25">
                Aye Nying Ce
              </span>
              <span className="h-px w-12 bg-white/10" />
            </div>
          </motion.div>
        </section>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-gold-muted/[0.025] blur-[120px]" />

      {activePhotoIndex !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#080706]/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Aye Nying Ce project photo viewer"
          onClick={() => setActivePhotoIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActivePhotoIndex(null)}
            aria-label="Close photo viewer"
            autoFocus
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-gold/60 hover:bg-white/10 focus-visible:outline-gold-light sm:right-8 sm:top-8"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <div
            className="flex w-full max-w-6xl flex-col items-center gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex w-full items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setActivePhotoIndex(
                    (index) => (index - 1 + photos.length) % photos.length,
                  )
                }
                aria-label="Previous photo"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-gold/60 hover:bg-white/10 focus-visible:outline-gold-light"
              >
                <span aria-hidden="true" className="text-2xl leading-none">
                  ‹
                </span>
              </button>
              <img
                src={photos[activePhotoIndex].image}
                alt={`Aye Nying Ce Pagoda project, stage ${photos[activePhotoIndex].number}`}
                className="max-h-[76vh] min-w-0 flex-1 object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setActivePhotoIndex((index) => (index + 1) % photos.length)
                }
                aria-label="Next photo"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-gold/60 hover:bg-white/10 focus-visible:outline-gold-light"
              >
                <span aria-hidden="true" className="text-2xl leading-none">
                  ›
                </span>
              </button>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/65">
              Aye Nying Ce · Photo {photos[activePhotoIndex].number} of 07
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

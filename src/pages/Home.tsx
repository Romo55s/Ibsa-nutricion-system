import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Hero } from "../sections/Hero";
import { Benefits } from "../sections/Benefits";
import { About } from "../sections/About";
import { Credibility } from "../sections/Credibility";
import { RoutineTool } from "../sections/RoutineTool";
import { Reviews } from "../sections/Reviews";
import { Locations } from "../sections/Locations";
import { FinalCTA } from "../sections/FinalCTA";

gsap.registerPlugin(ScrollTrigger);

export const Home = () => {
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const motionPreference = gsap.matchMedia();
    motionPreference.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = page.querySelector<HTMLElement>("[data-home-hero]");
      const heroEyebrow = page.querySelector<HTMLElement>(
        "[data-hero-eyebrow]"
      );
      const heroTitle = page.querySelector<HTMLElement>("[data-hero-title]");
      const heroCopy = page.querySelector<HTMLElement>("[data-hero-copy]");
      const heroActions = page.querySelector<HTMLElement>(
        "[data-hero-actions]"
      );
      const heroPortrait = page.querySelector<HTMLElement>(
        "[data-hero-portrait]"
      );

      if (
        hero &&
        heroEyebrow &&
        heroTitle &&
        heroCopy &&
        heroActions &&
        heroPortrait
      ) {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(heroEyebrow, { y: 14, autoAlpha: 0, duration: 0.55 })
          .from(heroTitle, { y: 36, autoAlpha: 0, duration: 0.8 }, "-=0.25")
          .from(heroCopy, { y: 18, autoAlpha: 0, duration: 0.65 }, "-=0.42")
          .from(heroActions, { y: 16, autoAlpha: 0, duration: 0.6 }, "-=0.38")
          .from(
            heroPortrait,
            { y: 28, scale: 0.985, autoAlpha: 0, duration: 1 },
            "-=0.75"
          );
      }

      page
        .querySelectorAll<HTMLElement>(
          "main > section:not([data-home-hero]) .editorial-container"
        )
        .forEach((content) => {
          gsap.from(content, {
            y: 24,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: { trigger: content, start: "top 88%", once: true },
          });
        });
    });

    return () => motionPreference.revert();
  }, []);

  return (
    <div className="page" ref={pageRef}>
      <a href="#main-content" className="skip-to-content">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Benefits />
        <About />
        <Credibility />
        <RoutineTool />
        <Reviews />
        <Locations />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

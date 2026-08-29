import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import { words } from "../constants";
import HeroExperience from "../components/models/hero_models/HeroExperience";

const Hero = () => {
  const traits = ["AI", "Tech", "Content", "Photography", "Design"];

  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" }
    );
  });

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-80">
        <img src="/images/bg.png" alt="" className="h-full w-full object-cover" />
      </div>

      <div className="hero-layout relative z-10">
        <header className="hero-copy">
          <div className="hero-badge">Engineer • Creator • Photographer</div>

          <div className="hero-text">
            <h1>
              Transforming
              <span className="slide">
                <span className="wrapper">
                  {words.map((word, index) => (
                    <span
                      key={index}
                      className="flex items-center md:gap-3 gap-1 pb-2"
                    >
                      <img
                        src={word.imgPath}
                        alt="person"
                        className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                      />
                      <span>{word.text}</span>
                    </span>
                  ))}
                </span>
              </span>
            </h1>
            <h1>into powerful</h1>
            <h1>creative tech stories</h1>
          </div>

          <p className="hero-subtitle">
            I build ideas into products, visuals, and experiences where code,
            content, and creativity move together with purpose.
          </p>

          <div className="hero-tags" aria-label="Core interests">
            {traits.map((trait) => (
              <span key={trait} className="hero-tag">
                {trait}
              </span>
            ))}
          </div>

          <Button
            text="See My Work"
            className="md:w-80 md:h-16 w-full max-w-[280px] h-12"
            id="counter"
          />
        </header>

        <figure className="hero-visual">
          <div className="hero-visual-glow" />
          <div className="hero-floating-card card-one">AI • Tech</div>
          <div className="hero-floating-card card-two">Content</div>
          <div className="hero-floating-card card-three">Photography</div>
          <div className="hero-3d-layout">
            <HeroExperience />
          </div>
        </figure>
      </div>

      <AnimatedCounter />
    </section>
  );
};

export default Hero;

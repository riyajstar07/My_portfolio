import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import TitleHeader from "../components/TitleHeader";
import { techStackImgs } from "../constants";

const TechStack = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".tech-card",
      {
        y: 50,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
        stagger: 0.1,
        scrollTrigger: {
          trigger: "#skills",
          start: "top center",
        },
      }
    );
  });

  return (
    <div id="skills" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="My Technical Skills"
          sub="🛠️ Technologies I Work With"
        />
        
        {/* Responsive grid layout */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4 md:gap-6 mt-16">
          {techStackImgs.map((tech, index) => (
            <div
              key={index}
              className="tech-card card-border rounded-xl p-4 md:p-6 flex flex-col items-center justify-center gap-3 hover:scale-105 transition-transform duration-300 group"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
                <img
                  src={tech.imgPath}
                  alt={tech.name}
                  className="w-full h-full object-contain filter group-hover:brightness-110 transition-all duration-300"
                />
              </div>
              <p className="text-xs md:text-sm font-medium text-white-50 text-center leading-tight group-hover:text-white transition-colors duration-300">
                {tech.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStack;

import { logoIconsList } from "../constants";

const LogoIcon = ({ icon }) => {
  return (
    <div className="flex-none flex flex-col items-center justify-center marquee-item gap-2">
      <div className="w-16 h-16 md:w-20 md:h-20 bg-white/5 rounded-xl p-3 flex items-center justify-center hover:bg-white/10 transition-colors duration-300">
        <img 
          src={icon.imgPath} 
          alt={icon.name} 
          className="w-full h-full object-contain"
        />
      </div>
      <span className="text-white-50 text-xs md:text-sm font-medium">{icon.name}</span>
    </div>
  );
};

const LogoShowcase = () => (
  <div className="md:my-20 my-10 relative">
    <div className="text-center mb-8">
      <p className="text-white-50 text-lg">Technologies I Work With</p>
    </div>
    
    <div className="gradient-edge" />
    <div className="gradient-edge" />

    <div className="marquee h-36 md:h-40">
      <div className="marquee-box md:gap-12 gap-6">
        {logoIconsList.map((icon, index) => (
          <LogoIcon key={`first-${index}`} icon={icon} />
        ))}

        {logoIconsList.map((icon, index) => (
          <LogoIcon key={`second-${index}`} icon={icon} />
        ))}
      </div>
    </div>
  </div>
);

export default LogoShowcase;

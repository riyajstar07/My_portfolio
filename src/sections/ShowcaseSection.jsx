import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import TitleHeader from "../components/TitleHeader";

gsap.registerPlugin(ScrollTrigger);

// Project SVG Components with theme-matching colors
const FinancialPlatformSVG = () => (
  <svg viewBox="0 0 400 300" className="w-full h-full">
    <defs>
      <linearGradient id="finGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: "#2d2d38" }} />
        <stop offset="100%" style={{ stopColor: "#1c1c21" }} />
      </linearGradient>
      <linearGradient id="finGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" style={{ stopColor: "#839cb5" }} />
        <stop offset="100%" style={{ stopColor: "#d9ecff" }} />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="#0e0e10" rx="12" />
    {/* Grid lines */}
    <g stroke="#1c1c21" strokeWidth="0.5" opacity="0.8">
      {[50, 100, 150, 200, 250].map((y) => (
        <line key={y} x1="40" y1={y} x2="360" y2={y} />
      ))}
      {[80, 140, 200, 260, 320].map((x) => (
        <line key={x} x1={x} y1="50" x2={x} y2="250" />
      ))}
    </g>
    {/* Chart bars */}
    <g>
      <rect x="60" y="180" width="30" height="70" fill="#2d2d38" rx="4" />
      <rect x="110" y="140" width="30" height="110" fill="#839cb5" rx="4" />
      <rect x="160" y="100" width="30" height="150" fill="#2d2d38" rx="4" />
      <rect x="210" y="120" width="30" height="130" fill="#839cb5" rx="4" />
      <rect x="260" y="80" width="30" height="170" fill="#2d2d38" rx="4" />
      <rect x="310" y="60" width="30" height="190" fill="#839cb5" rx="4" />
    </g>
    {/* Line chart overlay */}
    <polyline
      points="75,170 125,130 175,90 225,110 275,70 325,50"
      fill="none"
      stroke="#d9ecff"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Data points */}
    <g fill="#d9ecff">
      <circle cx="75" cy="170" r="5" />
      <circle cx="125" cy="130" r="5" />
      <circle cx="175" cy="90" r="5" />
      <circle cx="225" cy="110" r="5" />
      <circle cx="275" cy="70" r="5" />
      <circle cx="325" cy="50" r="5" />
    </g>
    {/* AI Agent indicators */}
    <g>
      <circle cx="50" cy="30" r="12" fill="#2d2d38" />
      <text x="50" y="34" textAnchor="middle" fill="#d9ecff" fontSize="10" fontWeight="bold">AI</text>
      <circle cx="90" cy="30" r="12" fill="#839cb5" />
      <text x="90" y="34" textAnchor="middle" fill="#0e0e10" fontSize="10" fontWeight="bold">ML</text>
      <circle cx="130" cy="30" r="12" fill="#d9ecff" />
      <text x="130" y="34" textAnchor="middle" fill="#0e0e10" fontSize="10" fontWeight="bold">$</text>
    </g>
  </svg>
);

const StudentPortalSVG = () => (
  <svg viewBox="0 0 400 300" className="w-full h-full">
    <defs>
      <linearGradient id="stuGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: "#839cb5" }} />
        <stop offset="100%" style={{ stopColor: "#d9ecff" }} />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="#0e0e10" rx="12" />
    {/* Dashboard panels */}
    <rect x="20" y="20" width="170" height="80" fill="#1c1c21" rx="8" />
    <rect x="210" y="20" width="170" height="80" fill="#1c1c21" rx="8" />
    <rect x="20" y="120" width="360" height="160" fill="#1c1c21" rx="8" />
    {/* Stats */}
    <text x="105" y="50" textAnchor="middle" fill="#d9ecff" fontSize="24" fontWeight="bold">95%</text>
    <text x="105" y="75" textAnchor="middle" fill="#839cb5" fontSize="12">Attendance</text>
    <text x="295" y="50" textAnchor="middle" fill="#d9ecff" fontSize="24" fontWeight="bold">8.5</text>
    <text x="295" y="75" textAnchor="middle" fill="#839cb5" fontSize="12">CGPA</text>
    {/* Progress bars */}
    <g>
      <text x="40" y="155" fill="#839cb5" fontSize="11">Mathematics</text>
      <rect x="40" y="165" width="320" height="8" fill="#2d2d38" rx="4" />
      <rect x="40" y="165" width="280" height="8" fill="url(#stuGrad)" rx="4" />
      
      <text x="40" y="195" fill="#839cb5" fontSize="11">Data Structures</text>
      <rect x="40" y="205" width="320" height="8" fill="#2d2d38" rx="4" />
      <rect x="40" y="205" width="300" height="8" fill="#839cb5" rx="4" />
      
      <text x="40" y="235" fill="#839cb5" fontSize="11">Web Development</text>
      <rect x="40" y="245" width="320" height="8" fill="#2d2d38" rx="4" />
      <rect x="40" y="245" width="260" height="8" fill="#d9ecff" rx="4" />
    </g>
    {/* Student icon */}
    <circle cx="350" cy="60" r="20" fill="#2d2d38" />
    <circle cx="350" cy="55" r="8" fill="#d9ecff" />
    <ellipse cx="350" cy="72" rx="12" ry="8" fill="#d9ecff" />
  </svg>
);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const project1Ref = useRef(null);
  const project2Ref = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    const cards = [project1Ref.current, project2Ref.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <section id="work" ref={sectionRef} className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="My Projects"
          sub="🚀 Showcasing my technical creations"
        />

        <div className="mt-16">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Featured Project - AURA */}
            <div
              ref={project1Ref}
              className="lg:col-span-2 card-border rounded-2xl overflow-hidden group cursor-pointer"
            >
              <div className="grid md:grid-cols-2 gap-0">
                <div className="bg-black-100 p-8 flex items-center justify-center min-h-[300px]">
                  <FinancialPlatformSVG />
                </div>
                <div className="p-8 flex flex-col justify-center bg-black-50">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {["React.js", "GPT-4.1", "Node.js", "Azure"].map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-blue-100 text-white-50 rounded-full text-sm border border-blue-50/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    AURA - AI Financial Intelligence Platform
                  </h2>
                  <p className="text-white-50 mb-6">
                    An AI-powered financial intelligence platform featuring a multi-agent system built with OpenAI's GPT-4.1 and Node.js. 
                    Provides proactive, personalized financial strategies with real-time market data integration.
                  </p>
                  <a
                    href="https://github.com/Aryanjstar/AURA---THE-FINANCE-AI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white-50 hover:text-white transition-colors w-fit"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    View on GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div
              ref={project2Ref}
              className="card-border rounded-2xl overflow-hidden group cursor-pointer"
            >
              <div className="bg-black-100 p-6 min-h-[200px] flex items-center justify-center">
                <StudentPortalSVG />
              </div>
              <div className="p-6 bg-black-50">
                <div className="flex flex-wrap gap-2 mb-3">
                  {["MongoDB", "Express.js", "React.js", "Node.js"].map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-blue-100 text-white-50 rounded-full text-xs border border-blue-50/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Student Monitoring Portal</h3>
                <p className="text-white-50 text-sm mb-4">
                  Real-time academic tracking system with MERN Stack for comprehensive student performance monitoring.
                </p>
                <a
                  href="https://github.com/riyajstar07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white-50 hover:text-white transition-colors text-sm"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  View on GitHub
                </a>
              </div>
            </div>

            {/* Project 3 - TrustLance */}
            <div className="card-border rounded-2xl overflow-hidden group cursor-pointer">
              <div className="bg-black-100 p-6 min-h-[200px] flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-24 h-24 mx-auto mb-4" viewBox="0 0 200 200" fill="none">
                    {/* Gradient definitions */}
                    <defs>
                      <linearGradient id="trustGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: "#60a5fa" }} />
                        <stop offset="100%" style={{ stopColor: "#3b82f6" }} />
                      </linearGradient>
                      <linearGradient id="trustGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: "#fbbf24" }} />
                        <stop offset="100%" style={{ stopColor: "#f59e0b" }} />
                      </linearGradient>
                    </defs>

                    {/* Blockchain blocks */}
                    <rect x="30" y="40" width="40" height="40" rx="8" stroke="url(#trustGrad1)" strokeWidth="2" fill="none" />
                    <rect x="85" y="40" width="40" height="40" rx="8" stroke="url(#trustGrad1)" strokeWidth="2" fill="none" />
                    <rect x="140" y="40" width="40" height="40" rx="8" stroke="url(#trustGrad1)" strokeWidth="2" fill="none" />

                    {/* Connecting lines */}
                    <line x1="70" y1="60" x2="85" y2="60" stroke="url(#trustGrad1)" strokeWidth="2" />
                    <line x1="125" y1="60" x2="140" y2="60" stroke="url(#trustGrad1)" strokeWidth="2" />

                    {/* Bottom blocks */}
                    <rect x="30" y="100" width="40" height="40" rx="8" stroke="url(#trustGrad2)" strokeWidth="2" fill="none" />
                    <rect x="85" y="100" width="40" height="40" rx="8" stroke="url(#trustGrad2)" strokeWidth="2" fill="none" />
                    <rect x="140" y="100" width="40" height="40" rx="8" stroke="url(#trustGrad2)" strokeWidth="2" fill="none" />

                    {/* Connecting vertical lines */}
                    <line x1="50" y1="80" x2="50" y2="100" stroke="url(#trustGrad1)" strokeWidth="2" />
                    <line x1="105" y1="80" x2="105" y2="100" stroke="url(#trustGrad1)" strokeWidth="2" />
                    <line x1="160" y1="80" x2="160" y2="100" stroke="url(#trustGrad1)" strokeWidth="2" />

                    {/* Center coin/payment symbol */}
                    <circle cx="105" cy="130" r="12" fill="url(#trustGrad2)" opacity="0.8" />
                    <text x="105" y="135" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">₹</text>

                    {/* Handshake connecting elements */}
                    <path d="M 55 145 Q 70 155 85 145" stroke="url(#trustGrad2)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    <path d="M 125 145 Q 140 155 155 145" stroke="url(#trustGrad2)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  </svg>
                  <p className="text-white-50 text-sm">Web3 Payment Solutions</p>
                </div>
              </div>
              <div className="p-6 bg-black-50">
                <div className="flex flex-wrap gap-2 mb-3">
                  {["Next.js", "Solidity", "Sepolia", "Wagmi", "Node.js", "Groq"].map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-blue-100 text-white-50 rounded-full text-xs border border-blue-50/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">TrustLance</h3>
                <p className="text-white-50 text-sm mb-4">
                  Decentralized freelance platform with blockchain-based payments using Solidity smart contracts on Sepolia testnet, powered by Next.js, Node.js and Groq AI.
                </p>
                <a
                  href="https://github.com/kapilyadav131415-creator/trustLancexhc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white-50 hover:text-white transition-colors text-sm"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  View on GitHub
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;

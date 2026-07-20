import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TitleHeader from "../components/TitleHeader";

gsap.registerPlugin(ScrollTrigger);

const RESUME_PATH = "/resume/Riya_Jaiswal_Resume.pdf";

const ResumeDownload = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".resume-content",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: "#resume",
          start: "top bottom-=100",
        },
      }
    );
  });

  const handleView = () => {
    window.open(RESUME_PATH, "_blank", "noopener,noreferrer");
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = RESUME_PATH;
    link.download = "Riya_Jaiswal_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleEmailClick = () => {
    // Open Gmail compose in new tab
    const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=riyajstar07@gmail.com&su=Hello%20Riya';
    window.open(gmailUrl, '_blank');
  };

  return (
    <section id="resume" className="flex-center section-padding" style={{ position: 'relative', zIndex: 10 }}>
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Resume & Profile"
          sub="📄 View or download my latest resume"
        />

        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {/* Profile Card */}
          <div className="resume-content card-border rounded-2xl p-8 flex flex-col items-center text-center">
            <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-blue-50/30 mb-6">
              <img
                src="/images/MY_Dp.jpeg"
                alt="Riya Jaiswal"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Riya Jaiswal
            </h2>
            <p className="text-white-50 text-lg mb-4">
              B.Tech CSE (Data Science) • ABES EC '27
            </p>

            {/* TUF Campus Ambassador Badge */}
            <div className="flex items-center gap-2 bg-blue-100 border border-blue-50/30 rounded-full px-4 py-2 mb-6">
              <img
                src="/images/logos/tuf_circuar_logo.png"
                alt="TUF"
                className="w-6 h-6 rounded-full"
              />
              <span className="text-white-50 text-sm font-medium">
                Campus Ambassador - TakeUForward
              </span>
            </div>

            <p className="text-white-50 max-w-md">
              A curious and driven learner building strong foundations in DSA,
              full-stack web development, and AI/ML while contributing to
              student tech communities and hackathon initiatives.
            </p>
          </div>

          {/* Actions Card */}
          <div className="resume-content card-border rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">
                Get My Resume
              </h3>
              <p className="text-white-50 mb-6">
                Review my latest resume to explore my technical skills,
                projects, leadership experience, and achievements in one place.
              </p>
            </div>

            <div className="space-y-4">
              <button
                type="button"
                onClick={handleView}
                className="w-full py-4 px-6 rounded-xl bg-blue-100 hover:bg-blue-50/30 border border-blue-50/30 text-white font-bold flex items-center justify-center gap-3 transition-all duration-300 active:scale-95 cursor-pointer"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.25 12s3.75-6.75 9.75-6.75S21.75 12 21.75 12 18 18.75 12 18.75 2.25 12 2.25 12z"
                  />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                View Resume
              </button>

              <button
                type="button"
                onClick={handleDownload}
                className="w-full py-4 px-6 rounded-xl bg-black-200 hover:bg-black-50 border border-blue-50/20 text-white font-bold flex items-center justify-center gap-3 transition-all duration-300 active:scale-95 cursor-pointer"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download Resume (PDF)
              </button>

              <button
                type="button"
                onClick={handleEmailClick}
                className="w-full py-4 px-6 rounded-xl bg-black-200 hover:bg-black-50 border border-blue-50/20 text-white font-bold flex items-center justify-center gap-3 transition-all duration-300 active:scale-95 cursor-pointer"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Email Me
              </button>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 resume-content">
          <div className="card-border rounded-xl p-6 text-center">
            <p className="text-3xl font-bold text-white">2+</p>
            <p className="text-white-50 text-sm mt-1">Years Learning</p>
          </div>
          <div className="card-border rounded-xl p-6 text-center">
            <p className="text-3xl font-bold text-white">5+</p>
            <p className="text-white-50 text-sm mt-1">Major Projects</p>
          </div>
          <div className="card-border rounded-xl p-6 text-center">
            <p className="text-3xl font-bold text-white">50+</p>
            <p className="text-white-50 text-sm mt-1">Sports Medals</p>
          </div>
          <div className="card-border rounded-xl p-6 text-center">
            <p className="text-3xl font-bold text-white">500+</p>
            <p className="text-white-50 text-sm mt-1">Connections</p>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center resume-content">
          <a
            href="https://linkedin.com/in/riyajstar07"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-blue-100 border border-blue-50/30 hover:bg-blue-50/20 text-white-50 flex items-center gap-2 transition-all duration-300"
          >
            <img src="/images/linkedin.png" alt="LinkedIn" className="w-5 h-5" />
            LinkedIn
          </a>
          <a
            href="https://github.com/riyajstar07"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-black-200 border border-blue-50/20 hover:bg-black-50 text-white-50 flex items-center gap-2 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
          <a
            href="https://instagram.com/riyajstar_7x"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-black-200 border border-blue-50/20 hover:bg-black-50 text-white-50 flex items-center gap-2 transition-all duration-300"
          >
            <img src="/images/insta.png" alt="Instagram" className="w-5 h-5" />
            Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default ResumeDownload;

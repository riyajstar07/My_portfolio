import { achievements } from "../constants";
import TitleHeader from "../components/TitleHeader";

const achievementIcons = [
  <svg viewBox="0 0 64 64" className="h-7 w-7" key="award">
    <path d="M24 10h16v8c0 4.4-3.6 8-8 8s-8-3.6-8-8v-8Z" fill="none" stroke="currentColor" strokeWidth="2.5"/>
    <path d="M20 18h-6a6 6 0 0 0 6 6v-6Zm24 0h6a6 6 0 0 1-6 6v-6Z" fill="none" stroke="currentColor" strokeWidth="2.5"/>
    <path d="M24 26h16l2 16-10 8-10-8 2-16Z" fill="currentColor" opacity="0.22"/>
    <path d="M32 26v14m-7 0h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M18 18c0-6 6-11 14-11s14 5 14 11" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>,
  <svg viewBox="0 0 64 64" className="h-7 w-7" key="rocket">
    <path d="M34 8c8.7 2.1 15.9 9.3 18 18-5-1.3-9.4-3.6-12.8-7.1L34 8Zm-5 12-8.8 8.8c-2.2 2.2-4.7 5.1-6 8.2 3.1-1.3 6-3.8 8.2-6L29 25Zm5 10 9-9 10.6 10.6-9 9L34 30Z" fill="currentColor" opacity="0.3"/>
    <path d="M22 30c-4.8 4.8-8 10.9-9 18 7.1-1 13.2-4.2 18-9l-9-9Zm18-16 7 7M22 42l-7 7m19-14 7 7m-30-2 7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
  <svg viewBox="0 0 64 64" className="h-7 w-7" key="spark">
    <path d="M32 8 38 24l16 6-16 6-6 16-6-16-16-6 16-6 6-16Z" fill="currentColor" opacity="0.25"/>
    <path d="M32 14 36.5 24 47 28.5 36.5 33 32 43l-4.5-10L17 28.5 27.5 24 32 14Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
    <circle cx="32" cy="28.5" r="2.5" fill="currentColor"/>
  </svg>,
  <svg viewBox="0 0 64 64" className="h-7 w-7" key="medal">
    <circle cx="22" cy="22" r="12" fill="currentColor" opacity="0.22"/>
    <circle cx="22" cy="22" r="8" fill="none" stroke="currentColor" strokeWidth="2.5"/>
    <path d="M31 12h11v10l-5.5 5.5L31 23V12Z" fill="currentColor" opacity="0.32"/>
    <path d="M31 12h11v10l-5.5 5.5L31 23V12Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M22 34v8l10 10 10-10v-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
];

const Achievements = () => {
  return (
    <section id="achievements" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Achievements"
          sub="🏆 Milestones & Recognition"
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/50 p-6 md:p-8 shadow-[0_0_30px_rgba(98,224,255,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#62e0ff]/40"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#62e0ff]/10 via-transparent to-[#fd5c79]/10 opacity-0 transition duration-300 group-hover:opacity-100" />

              <div className="relative flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex size-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#62e0ff] via-[#52aeff] to-[#fd5c79] text-white shadow-lg shadow-[#52aeff]/30">
                    {achievementIcons[index % achievementIcons.length]}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-[#b8d7ff]">
                    Recognition #{index + 1}
                  </div>

                  <h3 className="text-xl md:text-2xl font-semibold text-white">
                    {achievement.title}
                  </h3>
                  <p className="text-base md:text-lg text-white-50 leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;

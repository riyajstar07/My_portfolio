import { achievements } from "../constants";
import TitleHeader from "../components/TitleHeader";

const achievementIcons = ["🏆", "🚀", "🥇", "🎯"];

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
                  <div className="flex size-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#62e0ff] via-[#52aeff] to-[#fd5c79] text-2xl shadow-lg shadow-[#52aeff]/30">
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

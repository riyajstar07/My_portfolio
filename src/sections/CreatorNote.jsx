const CreatorNote = () => (
  <section className="flex-center section-padding">
    <div className="w-full md:px-10 px-5">
      <div className="card-border rounded-xl px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <p className="text-white-50 md:text-lg">
          📸 I'm also a <span className="text-white font-semibold">content creator</span>.
        </p>
        <a
          href="https://photography-resume.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-full bg-blue-100 border border-blue-50/30 hover:bg-blue-50/20 text-white font-semibold w-fit transition-all duration-300"
        >
          Check it out here →
        </a>
      </div>
    </div>
  </section>
);

export default CreatorNote;

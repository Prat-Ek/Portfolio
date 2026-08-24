
export default function HeroAbout() {
  return (
    <section id="about" className="w-full bg-[#f4f7fb] py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold text-[#1d2433] leading-tight tracking-tighter">
              Architecting Digital
              <br />
              Experiences.
            </h1>

            <p className="text-[#5d6d7d] text-base leading-relaxed">
              My journey into software engineering wasn't a straight line, but
              rather a calculated accumulation of skills. It started with an
              obsession for understanding how complex systems fit together—an
              architectural mindset that I now apply to full-stack development.
            </p>

            <p className="text-[#5d6d7d] text-base leading-relaxed">
              Today, as a Senior MERN Stack Developer, I don't just write code;
              I design scalable infrastructures. I believe that elegant user
              interfaces must be backed by robust, performant backends. My focus
              is always on creating solutions that are maintainable, efficient,
              and beautifully functional.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="relative w-full max-w-sm aspect-square rounded-4xl overflow-hidden border border-[#dfe5ee] shadow-[0_20px_35px_rgba(15,23,42,0.08)]">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80"
                alt="Profile"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

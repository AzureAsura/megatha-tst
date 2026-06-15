export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-white px-[6vw] pt-[15vw] pb-[12vw] md:pt-[8vw] md:pb-[7vw] lg:pt-[6vw] lg:pb-[5vw]"
      aria-labelledby="hero-heading"
    >
    

      <div className="relative mx-auto max-w-[90vw] md:max-w-[75vw] text-center">

        <h1
          id="hero-heading"
          className="text-[7.5vw] sm:text-[6vw] md:text-[4.5vw] lg:text-[3.6rem] xl:text-[4.2rem] font-extrabold tracking-tight text-[#111111]
                     leading-[1.15] md:leading-[1.1] mb-[4vw] md:mb-[2vw] max-w-5xl mx-auto"
          style={{ fontFamily: "var(--font-plus-jakarta), var(--font-inter), sans-serif" }}
        >
          We build software that{" "}
          <span className="gradient-text">increases your productivity</span> and reduces your workload.
        </h1>

        <p className="mx-auto max-w-[80vw] md:max-w-2xl text-[4vw] sm:text-[3vw] md:text-[1.1rem] text-slate-500 leading-relaxed mb-[8vw] md:mb-[4vw]">
          You only have 24 hours—stop wasting them replying to chats and comments, let us automate it.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-[3vw] sm:gap-[1vw] mb-[12vw] md:mb-[5vw]">
          <a
            id="hero-cta-primary"
            href="#contact"
            className="w-full sm:w-auto rounded-full bg-[#111111] px-[8vw] py-[4vw] sm:px-[2rem] sm:py-[1rem] text-[4vw] sm:text-[1rem] font-semibold text-white
                       transition-all duration-300 hover:bg-slate-800 hover:scale-[1.03] hover:shadow-xl
                       focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            Start Your Project
          </a>
          <a
            id="hero-cta-secondary"
            href="#portfolio"
            className="w-full sm:w-auto rounded-full border border-slate-200 bg-white px-[8vw] py-[4vw] sm:px-[2rem] sm:py-[1rem] text-[4vw] sm:text-[1rem] font-semibold text-[#111111]
                       transition-all duration-300 hover:border-slate-400 hover:shadow-md hover:scale-[1.02]
                       focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
          >
            View Portfolio
          </a>
        </div>

        <div className="border-t border-slate-100 pt-[8vw] md:pt-[3vw]">
          <p className="text-[3vw] sm:text-[1.5vw] md:text-[0.75rem] font-semibold uppercase tracking-widest text-slate-400 mb-[4vw] md:mb-[1.5vw]">
            Integrate with
          </p>
          <div className="flex flex-wrap items-center justify-center gap-[5vw] sm:gap-[3vw] md:gap-[2.5vw]">
            {[
              { label: "GitHub", slug: "github" },
              { label: "Vercel", slug: "vercel" },
              { label: "Claude", slug: "anthropic" },
              { label: "Gemini", slug: "googlegemini" },
              { label: "n8n", slug: "n8n" },
            ].map((logo) => (
              <div
                key={logo.label}
                className="flex items-center gap-[1.5vw] sm:gap-[0.5vw] opacity-50 hover:opacity-100 transition-all duration-300 select-none grayscale hover:grayscale-0"
              >
                <img
                  src={`https://cdn.simpleicons.org/${logo.slug}/1e293b`}
                  alt=""
                  width={18}
                  height={18}
                  className="w-[4.5vw] h-[4.5vw] sm:w-[1.1rem] sm:h-[1.1rem] object-contain"
                  aria-hidden="true"
                />
                <span className="text-[3.5vw] sm:text-[2vw] md:text-[0.875rem] font-bold text-[#1e293b] tracking-tight">
                  {logo.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-[8vw] md:mt-[3vw] flex flex-wrap items-center justify-center gap-[2.5vw] sm:gap-[1vw]">
          {[
            { stat: "20+", label: "Products Shipped" },
            { stat: "4 weeks", label: "Avg Delivery" },
            { stat: "100%", label: "NDA Protected" },
            { stat: "5+", label: "Countries Served" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-[2vw] sm:gap-[0.5vw] rounded-full border border-slate-100 bg-slate-50 px-[4vw] py-[1.5vw] sm:px-[1.2rem] sm:py-[0.5rem]"
            >
              <span className="text-[3.5vw] sm:text-[2vw] md:text-[0.875rem] font-bold text-[#111111]">{item.stat}</span>
              <span className="text-[2.8vw] sm:text-[1.5vw] md:text-[0.75rem] text-slate-500">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import GetButton from "./shared/GetButton";

export default function BizSection() {
  return (
    <section
      id="business"
      className="w-full bg-white pt-[12vw] pb-[24vw] md:pt-[6vw] md:pb-[12vw] px-[4vw] flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="w-full md:w-[50vw] flex flex-col gap-[4vw] md:gap-[1.38vw] items-center justify-center text-center">
        
        <h2 className="text-black text-[7.5vw] md:text-[2.91vw] font-extrabold tracking-[-0.25vw] md:tracking-[-0.13vw] leading-[1.2]">
          Ready to build something great?
        </h2>
        
        <p className="text-[#a3a3a3] text-[4.1vw] md:text-[1.25vw] font-medium leading-[1.5] mb-[2vw] md:mb-[0.55vw]">
          Let's turn your idea into a product users will love.
        </p>

        <div className="scale-[1.1] md:scale-100 transition-transform duration-300">
          <GetButton label="Start Your Project" />
        </div>

      </div>
    </section>
  );
}
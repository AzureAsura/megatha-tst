
import GetButton from "./shared/GetButton";

export default function Hero() {
  return (

    <section className="w-full flex flex-col items-center bg-white text-[#111111] px-[12.8vw] pt-[15.3vw] pb-[5.1vw] gap-[10.2vw] md:px-[2.7vw] md:pt-[5.5vw] md:pb-[6.9vw] md:gap-[2.7vw]">

      <div className="w-full flex flex-col max-w-none gap-[5.1vw] items-center justify-center md:max-w-[45.1vw] md:gap-[2.5vw]">
        
        <div className="w-full flex flex-col items-center justify-center gap-[6.1vw] px-[2.5vw] md:gap-[1.6vw] md:px-0">
          

          <h1 className="text-[7.1vw] font-extrabold tracking-[-0.25vw] leading-[1.25] text-center md:text-[3.3vw] md:tracking-[-0.13vw]">
            We build software that increases your productivity and reduces your workload.
          </h1>

          <div className="px-[2vw] md:px-[6.9vw]">
            <h2 className="text-[4.1vw] font-semibold text-neutral-500 text-center leading-relaxed md:text-[1.38vw]">
              You only have 24 hours stop wasting them replying to chats and comments, let us automate it.
            </h2>
          </div>

        </div>

        <GetButton label="Start Your Project" />
      </div>

    </section>
  );
}
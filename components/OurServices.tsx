
const servicesData = {
aiAutomation: {
title: "AI AUTOMATION",
description: "Automate business operations 24/7 with intelligent workflows and connected systems.",
icon: ( <svg className="w-[3.7vw] h-[3.7vw] md:w-[1.1vw] md:h-[1.1vw] text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 3a3 3 0 00-3 3v1.25A3 3 0 004.5 10.25v3.5A3 3 0 006.75 16v1.25a3 3 0 003 3h4.5a3 3 0 003-3V16a3 3 0 002.25-2.25v-3.5A3 3 0 0017.25 7.25V6a3 3 0 00-3-3h-4.5zM9 12h6M12 9v6" /> </svg>
),
},

fullStackDevelopment: {
title: "FULL STACK DEVELOPMENT",
description: "Scalable web applications and platforms built to grow with your business.",
icon: ( <svg className="w-[3.7vw] h-[3.7vw] md:w-[1.1vw] md:h-[1.1vw] text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l-4 3 4 3M16 9l4 3-4 3M14 4l-4 16" /> </svg>
),
},

web3Development: {
title: "WEB3 DEVELOPMENT",
description: "Secure blockchain infrastructure, smart contracts, and decentralized applications.",
icon: ( <svg className="w-[3.7vw] h-[3.7vw] md:w-[1.1vw] md:h-[1.1vw] text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v18m8-13.5l-8 4.5-8-4.5" /> </svg>
),
},

websiteRedesign: {
title: "WEBSITE REDESIGN",
description: "Transform outdated websites into modern experiences that convert and perform.",
icon: ( <svg className="w-[3.7vw] h-[3.7vw] md:w-[1.1vw] md:h-[1.1vw] text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5h16v14H4V5zm0 4h16M9 3v4M15 3v4" /> </svg>
),
},

maintenanceSupport: {
title: "MAINTENANCE & SUPPORT",
description: "Keep your software secure, optimized, and running smoothly long after launch.",
icon: ( <svg className="w-[3.7vw] h-[3.7vw] md:w-[1.1vw] md:h-[1.1vw] text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317a1 1 0 011.35-.936l1.65.825a1 1 0 00.894 0l1.65-.825a1 1 0 011.35.936v1.85a1 1 0 00.553.894l1.65.825a1 1 0 01.447 1.341l-.825 1.65a1 1 0 000 .894l.825 1.65a1 1 0 01-.447 1.341l-1.65.825a1 1 0 00-.553.894v1.85a1 1 0 01-1.35.936l-1.65-.825a1 1 0 00-.894 0l-1.65.825a1 1 0 01-1.35-.936v-1.85a1 1 0 00-.553-.894l-1.65-.825a1 1 0 01-.447-1.341l.825-1.65a1 1 0 000-.894l-.825-1.65a1 1 0 01.447-1.341l1.65-.825a1 1 0 00.553-.894v-1.85z" /> <circle cx="12" cy="12" r="2" strokeWidth={2} /> </svg>
),
},

images: {
centerGold: "https://images.unsplash.com/photo-1773332598414-44a45e364d85?q=80&w=987&auto=format&fit=crop",
bottomLeftBlack: "https://images.unsplash.com/photo-1773332598414-44a45e364d85?q=80&w=987&auto=format&fit=crop",
topRightPurple: "https://images.unsplash.com/photo-1773332598414-44a45e364d85?q=80&w=987&auto=format&fit=crop",
},
};

export default function OurServices() {
  return (
    <section className="w-full bg-white py-[12vw] md:py-[6vw] px-[4vw] text-black overflow-hidden">
      <div className="w-full flex flex-col items-center gap-[8vw] md:gap-[3.5vw]">

        <div className="w-full flex flex-col gap-[3vw] md:gap-[1vw] items-center justify-center text-center">
          <h2 className="text-black text-[7.1vw] md:text-[2.91vw] font-extrabold tracking-[-0.25vw] md:tracking-[-0.13vw] leading-[1.2]">
            Building software that drives business growth.
          </h2>
          <p className="text-[#a3a3a3] text-[4.1vw] md:text-[1.25vw] font-medium leading-[1.5]">
            From web applications to scalable platforms, we help turn ideas into products people love.
          </p>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-[5.1vw] md:gap-[1.38vw]">

          <div className="flex flex-col gap-[5.1vw] md:gap-[1.38vw]">

            <div className="flex-1 bg-[#f5f5f5] rounded-[5.1vw] md:rounded-[1.38vw] p-[8vw] md:p-[2.22vw] flex flex-col gap-[8vw] md:gap-[2.22vw] justify-center min-h-[66vw] md:min-h-[18vw]">

              <div className="flex flex-col gap-[3vw] md:gap-[0.83vw]">
                <div className="w-[9.2vw] h-[9.2vw] md:w-[2.5vw] md:h-[2.5vw] rounded-full bg-white shadow-sm flex items-center justify-center">
                  {servicesData.aiAutomation.icon}
                </div>
                <div>
                  <h3 className="text-[4.3vw] md:text-[1.18vw] font-extrabold tracking-wide text-neutral-900 mb-[0.5vw] md:mb-[0.13vw]">{servicesData.aiAutomation.title}</h3>
                  <p className="text-[3.5vw] md:text-[0.97vw] text-neutral-500 font-medium">{servicesData.aiAutomation.description}</p>
                </div>
              </div>

              <div className="flex flex-col gap-[3vw] md:gap-[0.83vw]">
                <div className="w-[9.2vw] h-[9.2vw] md:w-[2.5vw] md:h-[2.5vw] rounded-full bg-white shadow-sm flex items-center justify-center">
                  {servicesData.fullStackDevelopment.icon}
                </div>
                <div>
                  <h3 className="text-[4.3vw] md:text-[1.18vw] font-extrabold tracking-wide text-neutral-900 mb-[0.5vw] md:mb-[0.13vw]">{servicesData.fullStackDevelopment.title}</h3>
                  <p className="text-[3.5vw] md:text-[0.97vw] text-neutral-500 font-medium">{servicesData.fullStackDevelopment.description}</p>
                </div>
              </div>
            </div>


            <div className="aspect-square bg-[#f5f5f5] rounded-[5.1vw] md:rounded-[1.38vw] overflow-hidden relative">

              <img
                src={servicesData.images.bottomLeftBlack}
                alt="3D Sphere Element"
                className="w-full h-full object-cover"
              />
            </div>
          </div>


          <div className="bg-[#dfb175] rounded-[5.1vw] md:rounded-[1.38vw] overflow-hidden relative min-h-[128vw] md:min-h-[34.7vw] md:h-full">

            <img
              src={servicesData.images.centerGold}
              alt="3D Abstract Gold Element"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-[5.1vw] md:gap-[1.38vw]">

            <div className="aspect-square bg-[#b3a1df] rounded-[5.1vw] md:rounded-[1.38vw] overflow-hidden relative">

              <img
                src={servicesData.images.topRightPurple}
                alt="3D Purple Fluid Element"
                className="w-full h-full object-cover"
              />
            </div>


            <div className="flex-1 bg-[#f5f5f5] rounded-[5.1vw] md:rounded-[1.38vw] p-[8vw] md:p-[2.22vw] flex flex-col gap-[8vw] md:gap-[2.22vw] justify-center min-h-[66vw] md:min-h-[18vw]">


              <div className="flex flex-col gap-[3vw] md:gap-[0.83vw]">
                <div className="w-[9.2vw] h-[9.2vw] md:w-[2.5vw] md:h-[2.5vw] rounded-full bg-white shadow-sm flex items-center justify-center">
                  {servicesData.web3Development.icon}
                </div>
                <div>
                  <h3 className="text-[4.3vw] md:text-[1.18vw] font-extrabold tracking-wide text-neutral-900 mb-[0.5vw] md:mb-[0.13vw]">{servicesData.web3Development.title}</h3>
                  <p className="text-[3.5vw] md:text-[0.97vw] text-neutral-500 font-medium">{servicesData.web3Development.description}</p>
                </div>
              </div>


              <div className="flex flex-col gap-[3vw] md:gap-[0.83vw]">
                <div className="w-[9.2vw] h-[9.2vw] md:w-[2.5vw] md:h-[2.5vw] rounded-full bg-white shadow-sm flex items-center justify-center">
                  {servicesData.maintenanceSupport.icon}
                </div>
                <div>
                  <h3 className="text-[4.3vw] md:text-[1.18vw] font-extrabold tracking-wide text-neutral-900 mb-[0.5vw] md:mb-[0.13vw]">{servicesData.maintenanceSupport.title}</h3>
                  <p className="text-[3.5vw] md:text-[0.97vw] text-neutral-500 font-medium">{servicesData.maintenanceSupport.description}</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}


const techBadges = [
  { label: "Next.js",     bg: "#111111", color: "#ffffff", icon: "nextdotjs" },
  { label: "TypeScript",  bg: "#3178C6", color: "#ffffff", icon: "typescript" },
  { label: "Tailwind CSS",bg: "#0EA5E9", color: "#ffffff", icon: "tailwindcss" },
  { label: "Solana",      bg: "#9333EA", color: "#ffffff", icon: "solana" },
  { label: "Rust",        bg: "#B91C1C", color: "#ffffff", icon: "rust" },
  { label: "Node.js",     bg: "#15803D", color: "#ffffff", icon: "nodedotjs" },
  { label: "PostgreSQL",  bg: "#1D4ED8", color: "#ffffff", icon: "postgresql" },
  { label: "Go",          bg: "#0369A1", color: "#ffffff", icon: "go" },
  { label: "Docker",      bg: "#1E40AF", color: "#ffffff", icon: "docker" },
  { label: "GraphQL",     bg: "#BE185D", color: "#ffffff", icon: "graphql" },
  { label: "Prisma",      bg: "#0F172A", color: "#ffffff", icon: "prisma" },
  { label: "Redis",       bg: "#DC2626", color: "#ffffff", icon: "redis" },
];

const industryBadges = [
  { label: "Fintech",      bg: "#F8FAFC", color: "#1E293B", border: "#E2E8F0" },
  { label: "Web3",         bg: "#FAF5FF", color: "#6D28D9", border: "#DDD6FE" },
  { label: "SaaS",         bg: "#EFF6FF", color: "#1D4ED8", border: "#BFDBFE" },
  { label: "E-Commerce",   bg: "#FFF7ED", color: "#C2410C", border: "#FED7AA" },
  { label: "Enterprise AI",bg: "#F0FDF4", color: "#166534", border: "#BBF7D0" },
  { label: "DeFi",         bg: "#FAF5FF", color: "#7C3AED", border: "#DDD6FE" },
  { label: "HealthTech",   bg: "#FFF1F2", color: "#BE123C", border: "#FECDD3" },
  { label: "EdTech",       bg: "#ECFEFF", color: "#0E7490", border: "#A5F3FC" },
  { label: "PropTech",     bg: "#FFF7ED", color: "#9A3412", border: "#FED7AA" },
  { label: "InsurTech",    bg: "#F0FDF4", color: "#14532D", border: "#BBF7D0" },
];

export default function TechStack() {
  return (

    <div className="w-full bg-white py-[12vw] md:py-[6vw] px-[4vw] flex flex-col items-center justify-center gap-[8vw] md:gap-[3.5vw]">

         <div className="w-full flex flex-col gap-[3vw] md:gap-[1vw] items-center justify-center text-center">
            <h2 className="text-black text-[7.1vw] md:text-[2.91vw] font-extrabold tracking-[-0.25vw] md:tracking-[-0.13vw] leading-[1.2]">
               Modern tech stack.
            </h2>
            <p className="text-[#a3a3a3] text-[4.1vw] md:text-[1.25vw] font-medium leading-[1.5]">
              Using the best tools in modern development.
            </p>
          </div>
      

      <div className="w-full bg-[#f5f5f5] rounded-[5.1vw] md:rounded-[1.66vw] p-[8vw] md:p-[2.77vw] border border-neutral-100 flex flex-col gap-[6vw] md:gap-[2.5vw] select-none">
        
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-[3vw] md:gap-[1.38vw]">
          {techBadges.map((badge, i) => (
            <div
              key={i}
              style={{ backgroundColor: badge.bg }}
              className="aspect-square rounded-[3.5vw] md:rounded-[1.1vw] flex flex-col items-center justify-center gap-[2.5vw] md:gap-[0.83vw] p-[3vw] md:p-[1.1vw] relative overflow-hidden bg-[#141414]"
            >

              <img
                src={`https://cdn.simpleicons.org/${badge.icon}/ffffff`}
                alt={`${badge.label} icon`}
                className="w-[9vw] h-[9vw] md:w-[3vw] md:h-[3vw] object-contain"
              />
              

              <span className="text-[2.8vw] md:text-[0.76vw] font-bold text-white tracking-wide text-center">
                {badge.label}
              </span>
            </div>
          ))}
        </div>

        <div className="w-full h-[1px] bg-neutral-200" aria-hidden="true" />

        <div className="flex flex-col gap-[3vw] md:gap-[1.1vw]">
          <span className="text-[2.8vw] md:text-[0.83vw] font-extrabold uppercase tracking-[0.15em] text-neutral-400">
            Industries We Empower
          </span>
          
          <div className="flex flex-wrap gap-[2.5vw] md:gap-[0.83vw]">
            {industryBadges.map((badge, i) => (
              <div
                key={i}
                style={{ 
                  backgroundColor: badge.bg, 
                  borderColor: badge.border 
                }}
                className="px-[4vw] py-[2vw] md:px-[1.38vw] md:py-[0.69vw] rounded-full text-[3.3vw] md:text-[0.97vw] font-bold border cursor-default"
              >
                <span style={{ color: badge.color }}>
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
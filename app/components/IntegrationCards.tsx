"use client";

export default function IntegrationCards() {
  const cards = [
    { label: "Figma", desc: "Design beautiful interfaces", slug: "figma", top: "12vw", left: "4vw" },
    { label: "WhatsApp", desc: "Connect and chat with customers", slug: "whatsapp", top: "45vw", left: "2vw" },
    { label: "Airtable", desc: "Organize anything, your way", slug: "airtable", top: "72vw", left: "10vw" },
    { label: "Google Sheets", desc: "Manage data effortlessly", slug: "googlesheets", top: "15vw", right: "4vw" },
    { label: "n8n", desc: "Automate workflows like a pro", slug: "n8n", top: "60vw", right: "2vw" },
    { label: "Slack", desc: "Team communication made simple", slug: "slack", top: "75vw", right: "12vw" },
  ];

  return (
    // Hanya muncul di layar besar (Desktop) agar tidak merusak keterbacaan teks di HP
    <div className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-[1]">
      {cards.map((card) => (
        <div
          key={card.label}
          className="absolute bg-white border border-slate-100 p-[1.2vw] rounded-[1.2vw] shadow-sm flex items-start gap-[0.8vw] w-[16vw] max-w-[240px] pointer-events-auto transition-transform duration-300 hover:scale-[1.05]"
          style={{
            top: card.top,
            left: card.left,
            right: card.right,
          }}
        >
          <div className="p-[0.5vw] bg-slate-50 rounded-[0.6vw]">
            <img
              src={`https://cdn.simpleicons.org/${card.slug}`}
              alt=""
              className="w-[2vw] h-[2vw] max-w-[24px] max-h-[24px] object-contain"
            />
          </div>
          <div>
            <h4 className="text-[1.1vw] font-bold text-slate-800 leading-tight">{card.label}</h4>
            <p className="text-[0.85vw] text-slate-400 mt-[0.2vw] leading-snug">{card.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
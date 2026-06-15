
import Image from "next/image";

const galleryItems = [
  {
    id: "project-1",
    image: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1781441589/apple-developer-academy_ms2iiz.jpg",
    title: "Apple Developer Academy",
    category: "Education",
  },
  {
    id: "project-2",
    image: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1781441581/startup-village_qaxvkp.jpg",
    title: "Startup Village",
    category: "Event",
  },
  {
    id: "project-3",
    image: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1781441579/cursor-hackathon_gblcd7.jpg",
    title: "Cursor Hackathon",
    category: "Hackathon",
  },
  {
    id: "project-4",
    image: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1781441353/Superteam-Singapore_d4cadr.jpg",
    title: "Superteam Singapore",
    category: "Community",
  },
  {
    id: "project-5",
    image: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1781441351/Superteam-ID_sixibw.jpg",
    title: "Superteam ID",
    category: "Community",
  },
  {
    id: "project-6",
    image: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1781440980/lisk-winner_gtpvlt.jpg",
    title: "Lisk Winner",
    category: "Hackathon",
  },
  {
    id: "project-7",
    image: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1781440979/bali-blockchain-summit_eqgftm.jpg",
    title: "Bali Blockchain Summit",
    category: "Conference",
  },
  {
    id: "project-8",
    image: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1781440976/lisk-villa_ci2j7a.jpg",
    title: "Builders Retreat",
    category: "Event",
  },
  {
    id: "project-9",
    image: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1781440975/minutes-of-manager_v3i0vg.jpg",
    title: "Minutes of Manager",
    category: "Community",
  },
  {
    id: "project-10",
    image: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1781440974/lisk-builders-sea_jzhxjc.jpg",
    title: "Lisk Builders SEA",
    category: "Community",
  },
  {
    id: "project-11",
    image: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1781440637/Lisk_Spark_Incubator_enazn5.png",
    title: "Lisk Spark Incubator",
    category: "Incubator",
  },
  {
    id: "project-12",
    image: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1781440632/Bali_Capital_Circle_kauwtc.png",
    title: "Bali Capital Circle",
    category: "Event",
  },
];

export default function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="w-full py-[12vw] md:py-[6vw] px-[4vw] relative overflow-hidden"
      aria-labelledby="portfolio-heading"
    >
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[34.7vw] h-[34.7vw] rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
          filter: "blur(5.5vw)",
        }}
      />

      <div className="w-full relative flex flex-col gap-[8vw] md:gap-[3.5vw]">

        <div className="w-full flex flex-col gap-[3vw] md:gap-[1vw] items-center justify-center text-center select-none">
          <h2 id="portfolio-heading" className="text-black text-[7.1vw] md:text-[2.91vw] font-extrabold tracking-[-0.25vw] md:tracking-[-0.13vw] leading-[1.2]">
            Our Gallery of Activities
          </h2>
          <p className="text-black/50 text-[4.1vw] md:text-[1.25vw] font-medium leading-[1.5]">
            A visual journey through the dynamic hackathons, immersive summits, and builder communities that define our global impact.
          </p>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[5.1vw] md:gap-[2.22vw]">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="antigravity-card group relative overflow-hidden rounded-[5.1vw] md:rounded-[1.38vw] aspect-square cursor-pointer"
            >

              <div className="w-full h-full relative">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-[8vw] md:p-[2.22vw] translate-y-[3vw] md:translate-y-[1.1vw] group-hover:translate-y-0 transition-transform duration-300 ease-out">
                
                <span className="text-[3vw] md:text-[0.83vw] font-semibold text-slate-400 tracking-wider uppercase mb-[2vw] md:mb-[0.55vw] block opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75">
                  {item.category}
                </span>

                <h3 className="text-[4.6vw] md:text-[1.38vw] font-bold text-white tracking-tight">
                  {item.title}
                </h3>
                
                <div className="w-0 h-[2px] bg-white mt-[3vw] md:mt-[1.1vw] group-hover:w-full transition-all duration-500 ease-out" />
              </div>

            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
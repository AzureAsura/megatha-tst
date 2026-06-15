

interface FeatureItem {
  videoSrc: string;
  title: string;
  description: string;
  topAlign?: boolean;
}

interface FeatureGridProps {
  items: FeatureItem[];
}

export default function FeatureGrid({ items }: FeatureGridProps) {
  return (

    <div className="w-full pt-[4vw] pb-[12vw] md:pb-[6vw] px-[4vw] flex flex-col gap-[10.2vw] md:gap-[2.7vw] items-center justify-center overflow-hidden">
      
      <div className="flex flex-col md:flex-row gap-[10.2vw] md:gap-[1.38vw] items-stretch justify-center w-full">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex flex-col gap-[6.1vw] md:gap-[1.66vw] items-center justify-center flex-1"
          >
            <div className="bg-[#f5f5f5] rounded-[5.1vw] md:rounded-[1.38vw] aspect-[1.2] w-full overflow-hidden">

              <img
                src={item.videoSrc} 
                alt={item.title || "Portfolio image"} 
                loading="lazy"
                decoding="async"
                className={`w-full h-full grayscale object-cover ${item.topAlign ? "object-top" : ""}`}
              />
            </div>

            <div className="flex flex-col gap-[2.5vw] md:gap-[0.69vw] items-center justify-center text-center px-[6.1vw] md:px-[1.66vw]">
              <h3 className="text-black text-[4.6vw] font-extrabold tracking-[-0.06vw] md:text-[1.38vw] md:tracking-[-0.017vw]">
                {item.title}
              </h3>
              <p className="text-[#a3a3a3] text-[3.5vw] font-medium tracking-[0.06vw] md:text-[1.04vw] md:tracking-[0.017vw] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
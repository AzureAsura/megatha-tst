interface FeatureItem {
  videoSrc: string;
  title: string;
  description: string;
  topAlign?: boolean;
}

interface FeatureGridProps {
  items: FeatureItem[];
}

export default function PainPointSection({ items }: FeatureGridProps) {
  return (
    <div className="max-w-[1320px] mx-auto px-10 flex flex-col gap-10 items-center justify-center overflow-hidden max-[480px]:px-5">
      <div className="flex flex-row gap-5 items-stretch justify-center w-full max-[810px]:flex-col max-[810px]:gap-[60px] max-[480px]:gap-10">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex flex-col gap-6 items-center justify-center flex-1"
          >
            {/* Video card */}
            <div className="bg-[#f5f5f5] rounded-[20px] aspect-[1.2] w-full overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className={`w-full h-full object-cover${item.topAlign ? " object-top" : ""}`}
              >
                <source src={item.videoSrc} type="video/webm" />
              </video>
            </div>
            {/* Content */}
            <div className="flex flex-col gap-[10px] items-center justify-center text-center px-6 max-[810px]:px-10">
              <h3 className="text-black text-[20px] font-extrabold tracking-[-0.25px] max-[810px]:text-[24px] max-[480px]:text-[18px]">
                {item.title}
              </h3>
              <p className="text-[#a3a3a3] text-[15px] font-medium tracking-[0.25px] max-[810px]:text-[20px] max-[480px]:text-[14px]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

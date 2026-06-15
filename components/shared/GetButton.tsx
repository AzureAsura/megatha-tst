

interface GetButtonProps {
  label: string;
  className?: string;
}

export default function GetButton({ label, className = "" }: GetButtonProps) {
  return (
    <a
      href="https://wa.me/+6289688072039"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-[1.5vw] md:gap-[0.55vw] px-[6vw] py-[3vw] md:px-[1.66vw] md:py-[0.83vw] rounded-[99px] bg-white text-black text-[3.8vw] md:text-[1.11vw] font-bold border border-[#e5e5e5] cursor-pointer no-underline select-none transition-all duration-300 hover:bg-[#f5f5f5] hover:scale-[1.02] active:scale-[0.98] ${className}`}
    >
      {label}
      
      <img
        src="https://sody.app/_image?href=%2F_astro%2Fbutton-arrow.Cv4slq-X.svg&w=24&h=24&f=svg"
        alt=""
        aria-hidden="true"
        className="w-[4.5vw] h-[4.5vw] md:w-[1.25vw] md:h-[1.25vw] object-contain"
      />
    </a>
  );
}
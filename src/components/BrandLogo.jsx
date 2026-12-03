export default function BrandLogo({ className = '', showWordmark = true }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/images/personal/favicon_profile_pic.png"
        alt="Rajat Kumar Gupta"
        className="w-7 h-7 rounded-full object-cover border border-[#0EA5FF]/40 shrink-0"
      />
      {showWordmark && (
        <span className="font-display font-bold tracking-tight text-[15px] md:text-[17px] text-[#F1F5F9]">
          Rajat Kumar Gupta
        </span>
      )}
    </span>
  );
}

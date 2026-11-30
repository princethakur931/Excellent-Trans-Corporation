interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export default function NorthlineLogo({
  variant = "light",
  size = "md",
}: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <span className="inline-flex items-center gap-1.5 sm:gap-2.5 select-none">
      {/* Geometric blue and lime forward arrow symbol */}
      <svg
        width={size === "sm" ? 26 : 36}
        height={size === "sm" ? 22 : 32}
        viewBox="0 0 38 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 sm:w-[32px] sm:h-[28px]"
      >
        {/* Left/back lime forward chevron */}
        <path
          d="M2 5H11.5L21 16L11.5 27H2L11.5 16L2 5Z"
          fill="#B6D94C"
        />
        {/* Right/front cobalt or electric blue forward chevron */}
        <path
          d="M14.5 5H24.5L35 16L24.5 27H14.5L25 16L14.5 5Z"
          fill={isDark ? "#3159E8" : "#1937A5"}
        />
      </svg>

      <span className="flex flex-col leading-none whitespace-nowrap">
        <span
          className={`font-extrabold tracking-tight ${
            size === "sm"
              ? "text-[12.5px] min-[390px]:text-[14px] sm:text-[17px] lg:text-[19px]"
              : "text-[18px] md:text-[20px]"
          } ${isDark ? "text-white" : "text-[#171C2C]"}`}
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          EXCELLENT TRANS
        </span>
        <span
          className={`font-bold tracking-[0.2em] uppercase mt-0.5 ${
            size === "sm"
              ? "text-[7.5px] min-[390px]:text-[8.5px] sm:text-[9.5px]"
              : "text-[9px] md:text-[10px]"
          } ${isDark ? "text-[#B6D94C]" : "text-[#1937A5]"}`}
          style={{ fontFamily: "var(--font-inter)" }}
        >
          CORPORATION
        </span>
      </span>
    </span>
  );
}

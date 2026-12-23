const BRAND_LETTERS = ['S', 'A', 'R', 'K', 'I', 'S', 'I', 'A', 'N'];

export default function LogoLines() {
    return (
        <div
            className="sarkisian-float flex flex-col items-center justify-center select-none"
            aria-hidden="true"
        >
            <svg
                viewBox="0 0 220 210"
                fill="none"
                className="h-auto w-full max-w-[290px] xl:max-w-[340px] overflow-visible [filter:drop-shadow(0_0_18px_rgba(201,163,95,0.45))]"
            >
                <defs>
                    <linearGradient
                        id="sarkisian-hero-gold"
                        gradientUnits="userSpaceOnUse"
                        x1="30" y1="25" x2="190" y2="185"
                    >
                        <stop offset="0%" stopColor="#F5E2A0" />
                        <stop offset="45%" stopColor="#D4AD50" />
                        <stop offset="80%" stopColor="#B88928" />
                        <stop offset="100%" stopColor="#F0D483" />
                    </linearGradient>
                </defs>

                <path
                    pathLength={1}
                    d="M107 43 C77 25, 48 33, 47 68 C46 102, 65 152, 77 174 C84 186, 93 179, 99 163 C104 148, 109 142, 115 142 C121 142, 126 153, 132 173 C137 188, 148 186, 158 170 C170 150, 178 124, 172 108 C165 91, 133 87, 110 78 C90 70, 88 55, 108 42 C133 26, 171 19, 184 42 C194 59, 183 84, 166 98"
                    stroke="url(#sarkisian-hero-gold)"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="sarkisian-draw-main"
                />
                <path
                    pathLength={1}
                    d="M36 178 C54 146, 87 126, 134 116"
                    stroke="url(#sarkisian-hero-gold)"
                    strokeWidth="2.9"
                    strokeLinecap="round"
                    className="sarkisian-draw-flourish"
                />
                <path
                    pathLength={1}
                    d="M107 43 C77 25, 48 33, 47 68 C46 102, 65 152, 77 174 C84 186, 93 179, 99 163 C104 148, 109 142, 115 142 C121 142, 126 153, 132 173 C137 188, 148 186, 158 170 C170 150, 178 124, 172 108 C165 91, 133 87, 110 78 C90 70, 88 55, 108 42"
                    stroke="#FFF6D6"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    className="sarkisian-shimmer"
                />
            </svg>

            <div className="mt-1.5 flex items-center justify-center pl-[0.38em] text-[26px] xl:text-[32px] font-normal tracking-[0.38em]">
                {BRAND_LETTERS.map((letter, idx) => (
                    <span
                        key={`${letter}-${idx}`}
                        style={{ animationDelay: `calc(var(--intro) + ${(0.4 + idx * 0.055).toFixed(3)}s)` }}
                        className="sarkisian-letter bg-gradient-to-b from-[#F8E7AE] via-[#D4AD50] to-[#B58724] bg-clip-text text-transparent"
                    >
                        {letter}
                    </span>
                ))}
            </div>

            <div className="sarkisian-rule mt-2.5 h-[1.5px] w-44 bg-gradient-to-r from-transparent via-[#D4AD50] to-transparent" />
            <span className="sarkisian-sub mt-2 text-[12px] font-medium tracking-[0.24em] text-[#E4C676] uppercase">
                Dental Clinic
            </span>
        </div>
    );
}
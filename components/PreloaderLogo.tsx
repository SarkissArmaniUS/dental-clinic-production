const BRAND_LETTERS = ["S", "A", "R", "K", "I", "S", "I", "A", "N"];

export default function PreloaderLogo({ subtitle }: { subtitle: string }) {
    return (
        <div
            aria-hidden="true"
            className="sdc-preloader fixed inset-0 z-[100] flex-col items-center justify-center bg-white dark:bg-[#121214]"
        >
            <div className="flex select-none flex-col items-center justify-center px-6">
                <svg
                    viewBox="0 0 220 210"
                    fill="none"
                    className="h-[190px] w-[200px] overflow-visible sm:h-[220px] sm:w-[230px]"
                >
                    <defs>
                        <linearGradient
                            id="sarkisian-preloader-gold"
                            gradientUnits="userSpaceOnUse"
                            x1="30" y1="25" x2="190" y2="185"
                        >
                            <stop offset="0%" stopColor="#8F6314" />
                            <stop offset="35%" stopColor="#C89B38" />
                            <stop offset="68%" stopColor="#9C6E19" />
                            <stop offset="100%" stopColor="#D7B156" />
                        </linearGradient>
                    </defs>

                    <path
                        pathLength={1}
                        d="M107 43 C77 25, 48 33, 47 68 C46 102, 65 152, 77 174 C84 186, 93 179, 99 163 C104 148, 109 142, 115 142 C121 142, 126 153, 132 173 C137 188, 148 186, 158 170 C170 150, 178 124, 172 108 C165 91, 133 87, 110 78 C90 70, 88 55, 108 42 C133 26, 171 19, 184 42 C194 59, 183 84, 166 98"
                        stroke="url(#sarkisian-preloader-gold)"
                        strokeWidth="4.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="sarkisian-draw-main"
                    />
                    <path
                        pathLength={1}
                        d="M36 178 C54 146, 87 126, 134 116"
                        stroke="url(#sarkisian-preloader-gold)"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        className="sarkisian-draw-flourish"
                    />
                </svg>

                <div className="mt-2 flex items-center justify-center pl-[0.42em] text-[24px] font-normal tracking-[0.42em] sm:text-[30px]">
                    {BRAND_LETTERS.map((letter, idx) => (
                        <span
                            key={`${letter}-${idx}`}
                            style={{ animationDelay: `${0.35 + idx * 0.055}s` }}
                            className="sarkisian-letter bg-gradient-to-b from-[#B88924] via-[#9E7018] to-[#7D560E] bg-clip-text text-transparent dark:from-[#F8E7AE] dark:via-[#D4AD50] dark:to-[#B58724]"
                        >
                            {letter}
                        </span>
                    ))}
                </div>

                <div className="sarkisian-rule mt-2.5 h-[1.5px] w-40 bg-gradient-to-r from-transparent via-[#B88928] to-transparent" />
                <span className="sarkisian-sub mt-2 text-[13px] font-medium tracking-[0.14em] text-[#9C6E19] dark:text-[#E4C676]">
                    {subtitle}
                </span>
            </div>
        </div>
    );
}
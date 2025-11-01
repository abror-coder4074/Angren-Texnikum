import React from "react";

const translations = {
    uz: {
        title: "Texnikum —",
        highlight: "Kelajagingni bu yerdan boshlang",
        desc: "Biz bilan bilim ol, texnologiyalarni o‘rgan va orzularing sari birinchi qadamingni tashla!",
        startBtn: "Boshlash",
        aboutBtn: "Biz haqimizda",
    },
    ru: {
        title: "Техникум —",
        highlight: "Начни своё будущее здесь",
        desc: "Учись с нами, изучай технологии и сделай первый шаг к своей мечте!",
        startBtn: "Начать",
        aboutBtn: "О нас",
    },
    en: {
        title: "Texnikum —",
        highlight: "Start your future here",
        desc: "Learn with us, explore technology, and take your first step toward your dreams!",
        startBtn: "Get Started",
        aboutBtn: "About Us",
    },
};

const Hero = ({ lang = "uz" }) => {
    const t = translations[lang];

    return (
        <section className="relative flex items-center justify-center text-center min-h-screen overflow-hidden bg-linear-to-r from-[#081529] via-[#0d1f3a] to-[#102a4c] text-white">
            <div className="absolute inset-0 bg-linear-to-r from-blue-900 via-blue-700 to-blue-900 opacity-40 animate-[gradientMove_10s_linear_infinite]" />

            <div className="relative z-10 px-6 max-w-3xl">
                <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                    {t.title}{" "}
                    <span className="text-blue-400 hover:text-blue-300 transition-all duration-500">
                        {t.highlight}
                    </span>
                </h1>

                <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto">{t.desc}</p>

                <div className="mt-8 flex justify-center gap-4">
                    <button className="px-6 py-3 bg-blue-600 rounded-lg font-semibold text-white hover:bg-blue-500 transition-all duration-500 shadow-lg hover:shadow-blue-500/40">
                        {t.startBtn}
                    </button>

                    <button className="relative px-6 py-3 rounded-lg font-semibold text-white border border-blue-500 overflow-hidden transition-all duration-500 group">
                        <a href="#about">
                            <span className="relative z-10">{t.aboutBtn}</span>
                        </a>

                        <span className="absolute inset-0 border-2 border-blue-400 rounded-lg opacity-0 group-hover:opacity-100 group-hover:animate-borderSmooth"></span>
                    </button>
                </div>
            </div>

            <style>{`
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes borderSmooth {
          0% {
            clip-path: polygon(0 0, 0 0, 0 100%, 0 100%);
          }
          25% {
            clip-path: polygon(0 0, 100% 0, 100% 0, 0 100%);
          }
          50% {
            clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
          }
          75% {
            clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
          }
          100% {
            clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
          }
        }

        .group-hover\\:animate-borderSmooth:hover {
          animation: borderSmooth 1.2s ease-in-out forwards;
        }
      `}</style>
        </section>
    );
};

export default Hero;

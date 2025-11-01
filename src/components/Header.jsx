import React, { useEffect } from "react";
import { Link } from "react-scroll"; // <-- smooth scroll uchun

const locales = {
    uz: {
        home: "Bosh sahifa",
        about: "Texnikum haqida",
        news: "Yangiliklar",
        gallery: "Galereya",
        contact: "Kontaktlar",
    },
    ru: {
        home: "Главная",
        about: "О техникуме",
        news: "Новости",
        gallery: "Галерея",
        contact: "Контакты",
    },
    en: {
        home: "Home",
        about: "About",
        news: "News",
        gallery: "Gallery",
        contact: "Contacts",
    },
};

const Header = ({ lang, onChangeLang }) => {
    const [scrolled, setScrolled] = React.useState(false);
    const t = locales[lang];

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${scrolled
                ? "bg-[#0a192f]/90 backdrop-blur-md shadow-lg"
                : "bg-linear-to-r from-[#081529] via-[#0d1f3a] to-[#102a4c]"
                }`}
        >
            <div className="container mx-auto flex justify-between items-center py-4 px-6">
                <div className="relative text-2xl font-bold text-white tracking-wider group cursor-pointer">
                    <div className="flex items-center justify-baseline gap-2">
                        <img src="https://www.angrentexnologiyalartexnikumi.uz/assets/logo-8vKfHqzF.jpg"
                            alt=""
                            className="w-[50px] rounded-3xl" />
                        <h1 className="uppercase">Texnikum</h1>
                    </div>
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-500 "></span>
                </div>

                <nav className="hidden md:flex space-x-8">
                    {Object.keys(t).map((key) => (
                        <Link
                            key={key}
                            to={key}
                            smooth={true}
                            offset={-80}
                            duration={800}
                            className="relative text-white font-medium tracking-wide transition-all duration-300 hover:text-blue-300 cursor-pointer group"
                        >
                            {t[key]}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-500"></span>
                        </Link>
                    ))}
                </nav>

                <button
                    onClick={onChangeLang}
                    className="relative px-4 py-1.5 rounded-lg overflow-hidden text-white font-semibold bg-blue-600 hover:bg-blue-500 transition-all duration-300 shadow-md hover:shadow-blue-500/40"
                >
                    {lang.toUpperCase()}
                </button>
            </div>
        </header>
    );
};

export default Header;

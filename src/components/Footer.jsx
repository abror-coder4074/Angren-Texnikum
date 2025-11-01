import React from "react";
import { FaTelegramPlane, FaInstagram, FaFacebookF } from "react-icons/fa";

const locales = {
    uz: {
        about: "Texnikum haqida",
        news: "Yangiliklar",
        gallery: "Galereya",
        contact: "Kontaktlar",
    },
    ru: {
        about: "О техникуме",
        news: "Новости",
        gallery: "Галерея",
        contact: "Контакты",
    },
    en: {
        about: "About",
        news: "News",
        gallery: "Gallery",
        contact: "Contacts",
    },
};

const Footer = ({ lang }) => {
    const t = locales[lang];

    return (
        <footer className="bg-[#0a192f] text-white ">
            <div className="container  py-10 px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <div className="text-2xl font-bold tracking-wider mb-4">TEXNIKUM</div>
                    <p className="text-gray-300">
                        Bu yerda texnikum haqida qisqacha ma'lumot yoki kontakt malumotlari
                        yozilishi mumkin.
                    </p>
                </div>

                <div className="flex flex-col space-y-2">
                    <h3 className="text-lg font-semibold mb-2">Menu</h3>
                    {Object.keys(t).map((key) => (
                        <a
                            key={key}
                            href={`#${key}`}
                            className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                        >
                            {t[key]}
                        </a>
                    ))}
                </div>

                <div className="flex flex-col space-y-2">
                    <h3 className="text-lg font-semibold mb-2">Kontaktlar</h3>
                    <p className="text-gray-300">Tel: +998 95 012 77 98</p>
                    <p className="text-gray-300">Email: angrentexnologiyatexnikumi@mail.ru</p>
                    <div className="flex space-x-4 mt-2">
                        <a
                            href="#"
                            className="text-gray-300 hover:text-blue-400 transition-colors duration-300 text-xl"
                        >
                            <FaTelegramPlane />
                        </a>
                        <a
                            href="#"
                            className="text-gray-300 hover:text-pink-500 transition-colors duration-300 text-xl"
                        >
                            <FaInstagram />
                        </a>
                        <a
                            href="#"
                            className="text-gray-300 hover:text-blue-600 transition-colors duration-300 text-xl"
                        >
                            <FaFacebookF />
                        </a>
                    </div>
                </div>
            </div>

            <div className="bg-[#081529] text-center text-gray-400 py-4 mt-6">
                &copy; {new Date().getFullYear()} TEXNIKUM. Barcha huquqlar himoyalangan.
            </div>
        </footer>
    );
};

export default Footer;

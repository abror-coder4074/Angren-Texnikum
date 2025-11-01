import React from "react";
import img from "../../public/texnikum.png";

const translations = {
    uz: {
        title: "Biz haqimizda",
        desc1:
            "O'zbekiston Respublikasi Prezidentining 2019 yil 6 sentyabrdagi “Professional ta'lim tizimini yanada takomillashtirishga doir qo'shimcha chora-tadbirlar to'g'risida” gi PF-5812 Farmoniga asosan “Angren texnologiya texnikumi” tashkil etilib, hozirgi kunda texnikumimiz binosida 24 ta o’quv xonasining 16 tasida umumta’lim fanlari o’qitilsa, 3 ta xona maxsus mutaxassisliklarni o’rganish uchun jixozlangan, 2 ta laboratoriya xonasi ham bor. Bundan tashqari 5 ta ishlab chiqarish ustaxonamiz, shinam oshxona. 120 uringa muljallangan yotoqxona mavjud. Shuningdek 1126_dan ziyod o’quv darsliklar va badiiy kitoblar hamda o’quv qullanmalardan iborat bulgan kutubxona mavjud. Texnikumda kukalamzorlashtirish ishlari natijasida guzal bog’ barpo etilgan. Unda 1500 tup mevali daraxtlar mavjud",
        desc2:
            "Har yili yuzlab talabalar bizning texnikumda o‘qib, o‘z yo‘lini topmoqda. Siz ham ular qatorida bo‘lishni xohlaysizmi?",
        button: "Batafsil ma’lumot",
    },
    ru: {
        title: "О техникуме",
        desc1:
            "В соответствии с Указом Президента Республики Узбекистан от 6 сентября 2019 года «О дополнительных мерах по совершенствованию системы профессионального образования» PF-5812 был создан «Ангренский технологический техникум». В настоящее время в здании техникума 24 учебные комнаты, из которых 16 предназначены для преподавания общеобразовательных предметов, 3 комнаты оборудованы для изучения специальных профессий, а также есть 2 лаборатории. Кроме того, имеются 5 производственных мастерских, уютная столовая и общежитие на 120 мест. Библиотека техникума насчитывает более 1126 учебников, художественных книг и учебных пособий. В результате благоустройства территории техникума был создан красивый сад с 1500 плодовыми деревьями.",
        desc2:
            "Каждый год сотни студентов учатся в нашем техникуме и находят свой путь. Хотите быть среди них?",
        button: "Подробнее",
    },
    en: {
        title: "About Us",
        desc1:
            "According to the Decree of the President of the Republic of Uzbekistan dated September 6, 2019 “On additional measures to improve the professional education system” PF-5812, the “Angren Technology Technical School” was established. Currently, the technical school building has 24 classrooms, 16 of which are used for general education subjects, 3 rooms are equipped for studying specialized professions, and there are 2 laboratory rooms. Additionally, there are 5 production workshops, a cozy canteen, and a dormitory for 120 beds. The school library contains over 1126 textbooks, fiction books, and educational materials. As a result of landscaping, a beautiful garden with 1500 fruit trees has been created on the school grounds.",
        desc2:
            "Every year, hundreds of students study at our college and find their path. Would you like to join them?",
        button: "Learn More",
    },
};

const About = ({ lang = "uz" }) => {
    const t = translations[lang];

    return (
        <section
            id="about"
            className="relative bg-linear-to-r from-[#081529] via-[#0d1f3a] to-[#102a4c] text-white py-20 px-6 overflow-hidden"
        >
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
                <div className="relative group w-full md:w-1/2 rounded-2xl overflow-hidden shadow-lg">
                    <img
                        src={img}
                        alt="Texnikum binosi"
                        className="w-full h-[350px] object-cover rounded-2xl transform transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
                    />
                    <div className="absolute inset-0 bg-linear-to-tr from-blue-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                </div>

                <div className="md:w-1/2 text-center md:text-left">
                    <h2 className="text-4xl font-bold mb-4 relative inline-block after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[3px] after:bg-blue-500 after:transition-all after:duration-700 hover:after:w-full">
                        {t.title}
                    </h2>
                    <p className="text-gray-300 leading-relaxed mt-4">{t.desc1}</p>
                    <p className="text-gray-400 mt-4">{t.desc2}</p>
                    <button className="mt-6 px-6 py-3 rounded-lg font-semibold text-white border border-blue-500 hover:bg-blue-600 transition-all duration-500">
                        {t.button}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default About;

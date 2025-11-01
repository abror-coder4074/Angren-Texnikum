import React, { useState } from "react";

const newsData = [
    {
        id: 1,
        title: "Yangi o‘quv yiliga tayyorgarlik boshlandi",
        image: "https://images.unsplash.com/photo-1596495577886-d920f1fb7238",
        short:
            "Texnikumda yangi o‘quv yiliga tayyorgarlik ishlari davom etmoqda. O‘quv xonalari ta’mirlanmoqda va yangi texnika o‘rnatilmoqda.",
        full: "Texnikumda 2025/2026-o‘quv yiliga tayyorgarlik ishlari boshlandi. O‘quv binolari ta’mirdan chiqmoqda, zamonaviy kompyuter texnikalari olib kelinmoqda va yangi laboratoriyalar tashkil etilmoqda. Talabalar uchun yanada qulay muhit yaratiladi.",
        date: "2025-10-25",
    },
    {
        id: 2,
        title: "Frontend dasturlash bo‘yicha yangi kurs ochildi",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
        short:
            "Endi talabalarga React, Tailwind, va boshqa zamonaviy texnologiyalar asosida frontend dasturlash o‘rgatiladi.",
        full: "Texnikumda yangi 'Frontend Development' kursi ochildi. Bu kursda talabalar HTML, CSS, JavaScript, React, Tailwind va boshqa zamonaviy texnologiyalar bilan ishlashni o‘rganadilar. Kurs yakunida real loyihalar asosida portfolio yaratiladi.",
        date: "2025-11-01",
    },
    {
        id: 3,
        title: "Robototexnika laboratoriyasi faoliyati yo‘lga qo‘yildi",
        image: "https://vzlet.org/sites/vzlet.org/files/2019-07/robo_low2.jpg",
        short:
            "Texnikum talabalari uchun yangi robototexnika laboratoriyasi ochildi. Talabalar bu yerda amaliy mashg‘ulotlar o‘tkazishadi.",
        full: "Texnikumda yangi robototexnika laboratoriyasi ochildi. Bu laboratoriyada talabalarga Arduino, Raspberry Pi, sensorlar va mikroprotsessorlar bilan ishlash imkoniyati beriladi. Maqsad – yoshlarni amaliy muhandislik va texnologik fikrlashga o‘rgatish.",
        date: "2025-10-28",
    },
];

const News = () => {
    const [selected, setSelected] = useState(null);

    return (
        <section id="news" className="py-20 bg-[#0a192f] text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-b from-blue-900/20 to-transparent"></div>

            <div className="relative z-10 container mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-12 text-blue-400">Yangiliklar</h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {newsData.map((item) => (
                        <div
                            key={item.id}
                            className="bg-[#0d1f3a] rounded-2xl overflow-hidden shadow-lg hover:shadow-blue-600/30 transition-all duration-500"
                        >
                            <img src={item.image} alt={item.title} className="w-full h-52 object-cover" />
                            <div className="p-6 text-left">
                                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                                <p className="text-gray-400 mb-4">{item.short}</p>
                                <div className="flex justify-between items-center text-sm text-gray-500">
                                    <span>{item.date}</span>
                                    <button
                                        onClick={() => setSelected(item)}
                                        className="text-blue-400 hover:text-blue-300 transition-all"
                                    >
                                        Batafsil →
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selected && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
                    <div className="bg-[#0d1f3a] text-white p-6 rounded-2xl w-[90%] max-w-lg shadow-lg relative">
                        <button
                            onClick={() => setSelected(null)}
                            className="absolute top-3 right-3 text-gray-400 hover:text-white text-xl"
                        >
                            ✕
                        </button>
                        <img
                            src={selected.image}
                            alt={selected.title}
                            className="w-full h-56 object-cover rounded-lg mb-4"
                        />
                        <h2 className="text-2xl font-bold mb-3 text-blue-400">{selected.title}</h2>
                        <p className="text-gray-300 mb-3 text-sm">{selected.date}</p>
                        <p className="text-gray-200 leading-relaxed">{selected.full}</p>
                    </div>
                </div>
            )}
        </section>
    );
};

export default News;

import React, { useState } from "react";

const images = [
    "https://images.unsplash.com/photo-1556761175-4b46a572b786",
    "https://i.pinimg.com/736x/e6/2d/10/e62d100eee4dbabef3d38cef88c81d0b.jpg",
    "https://i.pinimg.com/1200x/ac/21/69/ac216957143f72169170856fbd045f5a.jpg",
    "https://i.pinimg.com/736x/30/0e/4d/300e4d68ad4ec466ea0468feea7a87a3.jpg",
    "https://i.pinimg.com/736x/aa/a2/f1/aaa2f1cef94b3d5f02a6d5d1da835387.jpg",
    "https://i.pinimg.com/1200x/23/7a/f1/237af16ec9838d62b1bcd72f939ec6d6.jpg",
];

const Gallery = () => {
    const [selected, setSelected] = useState(null);

    return (
        <section id="gallery" className="py-20 bg-[#0a192f] text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-b from-blue-900/20 to-transparent"></div>

            <div className="relative z-10 container mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-12 text-blue-400">Galereya</h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {images.map((img, index) => (
                        <div
                            key={index}
                            className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-blue-600/40 transition-all duration-500"
                            onClick={() => setSelected(img)}
                        >
                            <img
                                src={img}
                                alt={`gallery-${index}`}
                                className="w-full h-48 object-cover transform group-hover:scale-110 transition-all duration-500"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex justify-center items-center text-blue-300 font-semibold text-lg transition-all duration-500">
                                Kattalashtirish
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selected && (
                <div
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50"
                    onClick={() => setSelected(null)}
                >
                    <img
                        src={selected}
                        alt="zoomed"
                        className="max-w-3xl max-h-[80vh] rounded-2xl shadow-2xl border border-blue-500"
                    />
                    <button
                        className="absolute top-6 right-8 text-white text-3xl font-bold hover:text-blue-400"
                        onClick={() => setSelected(null)}
                    >
                        ✕
                    </button>
                </div>
            )}
        </section>
    );
};

export default Gallery;

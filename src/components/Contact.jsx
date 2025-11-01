import React from "react";
import { Phone, Mail } from "lucide-react";

const locales = {
    uz: { contact: "Kontaktlar", phone: "Telefon", email: "Email" },
    ru: { contact: "Контакты", phone: "Телефон", email: "Эл. почта" },
    en: { contact: "Contact", phone: "Phone", email: "Email" },
};

const Contact = ({ lang }) => {
    const t = locales[lang];

    return (
        <section
            id="contact"
            className="bg-[#0a192f]  text-white"
        >
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold mb-12 text-center">{t.contact}</h2>

                <div className="grid md:grid-cols-2 gap-10">
                    <div className="w-full h-96 rounded-xl overflow-hidden shadow-lg">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7408.799011444676!2d70.07993414742553!3d41.01301158097367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38afe9f64c07ace7%3A0x39d61c10f2d7e7fb!2sAngren%20shahar%204-son%20texnikumi!5e1!3m2!1sru!2s!4v1762000333234!5m2!1sru!2s"
                            width="600"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />

                    </div>

                    <div className="flex flex-col justify-center space-y-8">
                        <a
                            href="tel:+998950127798"
                            className="flex items-center space-x-4 bg-white/10 hover:bg-white/20 transition px-6 py-4 rounded-xl shadow-md"
                        >
                            <Phone className="w-6 h-6 text-white" />
                            <span className="text-lg md:text-xl font-medium">
                                {t.phone}: +998 95 012 77 98
                            </span>
                        </a>

                        <a
                            href="mailto:angrentexnologiyatexnikumi@mail.ru"
                            className="flex items-center space-x-4 bg-white/10 hover:bg-white/20 transition px-6 py-4 rounded-xl shadow-md"
                        >
                            <Mail className="w-6 h-6 text-white" />
                            <span className="text-lg md:text-xl font-medium">
                                {t.email}: angrentexnologiyatexnikumi@mail.ru
                            </span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;

import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import News from "./components/News";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  const [lang, setLang] = useState("uz");

  const handleChangeLang = () => {
    if (lang === "uz") setLang("ru");
    else if (lang === "ru") setLang("en");
    else setLang("uz");
  };

  return (
    <>
      <Header lang={lang} onChangeLang={handleChangeLang} />
      <Hero lang={lang} />
      <About lang={lang} />
      <News lang={lang} />
      <Gallery lang={lang} />
      <Contact lang={lang} />
      <Footer lang={lang} />
    </>
  );
};

export default App;

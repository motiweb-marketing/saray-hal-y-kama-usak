/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Header from "./components/Header.tsx";
import Hero from "./components/Hero.tsx";
import About from "./components/About.tsx";
import Services from "./components/Services.tsx";
import Process from "./components/Process.tsx";
import WhyUs from "./components/WhyUs.tsx";
import OrderForm from "./components/OrderForm.tsx";
import Gallery from "./components/Gallery.tsx";
import Testimonials from "./components/Testimonials.tsx";
import Contact from "./components/Contact.tsx";
import Footer from "./components/Footer.tsx";
import MobileBottomNav from "./components/MobileBottomNav.tsx";

export default function App() {
  return (
    <div className="relative min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans" id="site-app">
      {/* Sticky Top Header */}
      <Header />

      {/* Main Content Body */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Hakkımızda / Story Section */}
        <About />

        {/* Hizmetlerimiz Section */}
        <Services />

        {/* Süreç Section */}
        <Process />

        {/* Neden Biz Section */}
        <WhyUs />

        {/* Interactive Alım Sipariş Request Form */}
        <OrderForm />

        {/* Galeri & Map Section */}
        <Gallery />

        {/* Müşteri Yorumları / Testimonials */}
        <Testimonials />

        {/* İletişim / Coordinates Location Section */}
        <Contact />
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Floating Dynamic Bottom Panel for Touch Mobile Screen Devices */}
      <MobileBottomNav />
    </div>
  );
}

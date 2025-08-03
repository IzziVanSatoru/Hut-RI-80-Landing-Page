// src/components/HeroSection.jsx

import { useEffect } from 'preact/hooks'

const HeroSection = () => {
  // Smooth scroll on CTA click
  const handleScroll = () => {
    const target = document.getElementById('event-highlight')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      className="min-h-screen bg-gradient-to-b from-[#E10600] to-[#1C1C1C] text-white flex flex-col justify-center items-center text-center px-6"
    >
      <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
        Dirgahayu Republik Indonesia ke-80 🇮🇩
      </h1>
      <p className="text-lg md:text-xl max-w-2xl mb-8 opacity-90">
        Mari rayakan semangat kemerdekaan dengan gaya modern, penuh harapan, dan teknologi!
      </p>
      <button
        onClick={handleScroll}
        className="bg-white text-[#E10600] font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-105 transition transform duration-300"
      >
        Lihat Acara
      </button>
    </section>
  )
}

export default HeroSection

// src/components/EventHighlight.jsx

const events = [
  {
    title: 'Upacara Bendera Virtual',
    desc: 'Mengikuti upacara HUT RI ke-80 secara daring dengan teknologi metaverse dan livestream nasional.',
    time: '17 Agustus 2025 - 07.00 WIB',
  },
  {
    title: 'Lomba Esport Kemerdekaan',
    desc: 'Kompetisi game antar pelajar dan umum bertema perjuangan bangsa, dengan hadiah jutaan rupiah.',
    time: '18 Agustus 2025 - 10.00 WIB',
  },
  {
    title: 'Parade Budaya Digital',
    desc: 'Menampilkan keanekaragaman budaya Indonesia dalam format video kreatif dan animasi 3D.',
    time: '19 Agustus 2025 - 19.00 WIB',
  },
]

const EventHighlight = () => {
  return (
    <section
      id="event-highlight"
      className="min-h-screen bg-[#1C1C1C] text-white px-6 py-16 flex flex-col items-center"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-[#E10600]">
        Highlight Acara HUT RI ke-80
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        {events.map((event, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-[#2E2E2E] to-[#1C1C1C] rounded-2xl shadow-lg p-6 border border-[#E10600]/40 hover:scale-105 transition duration-300"
          >
            <h3 className="text-xl font-semibold text-[#F5F5F5] mb-2">
              {event.title}
            </h3>
            <p className="text-sm text-gray-300 mb-4">{event.desc}</p>
            <span className="text-xs text-gray-400 italic">{event.time}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default EventHighlight

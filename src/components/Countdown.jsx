// src/components/Countdown.jsx

import { useEffect, useState } from 'preact/hooks'

const Countdown = () => {
  const targetDate = new Date('2025-08-17T00:00:00+07:00') // 17 Agustus 2025, jam 00:00 WIB

  const getTimeLeft = () => {
    const now = new Date()
    const diff = targetDate - now
    if (diff <= 0) return null
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }
  }

  const [timeLeft, setTimeLeft] = useState(getTimeLeft())

  useEffect(() => {
    const timer = setInterval(() => {
      const newTime = getTimeLeft()
      setTimeLeft(newTime)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="bg-[#1C1C1C] py-16 text-center">
      <h2 className="text-3xl font-bold text-[#E10600] mb-6">
        Hitung Mundur Menuju HUT RI ke-80
      </h2>

      {timeLeft ? (
        <div className="flex justify-center gap-6 text-white text-xl md:text-2xl">
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold">{timeLeft.days}</span>
            <span className="text-sm text-gray-400">Hari</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold">{timeLeft.hours}</span>
            <span className="text-sm text-gray-400">Jam</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold">{timeLeft.minutes}</span>
            <span className="text-sm text-gray-400">Menit</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold">{timeLeft.seconds}</span>
            <span className="text-sm text-gray-400">Detik</span>
          </div>
        </div>
      ) : (
        <p className="text-xl text-gray-300 italic">
          Event 17 Agustus sudah habis. Tunggu lagi tahun depan 🇮🇩
        </p>
      )}
    </section>
  )
}

export default Countdown

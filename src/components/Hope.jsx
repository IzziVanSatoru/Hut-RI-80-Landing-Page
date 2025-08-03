import { useState } from 'preact/hooks'

const Hope = () => {
  const [glitched, setGlitched] = useState(false)

  const handleClick = () => {
    setGlitched(true)
    setTimeout(() => {
      setGlitched(false)
    }, 500) // Super cepat glitch hanya 0.5 detik
  }

  return (
    <section className="bg-black py-24 text-center px-4">
      <div
        onClick={handleClick}
        className="text-2xl md:text-4xl font-bold text-white cursor-pointer select-none relative inline-block"
      >
        {glitched ? (
          <span className="relative text-red-600 animate-glitch">
            Percuma Indonesia Maju kalau suara Rakyat dibungkam
            <span className="absolute top-0 left-0 w-full h-full text-red-400 blur-sm animate-glitch-fast">
              Percuma Indonesia Maju kalau suara Rakyat dibungkam
            </span>
            <span className="absolute top-0 left-0 w-full h-full text-blue-400 blur-[1.5px] animate-glitch-fast translate-x-[0.5px] -translate-y-[0.5px]">
              Percuma Indonesia Maju kalau suara Rakyat dibungkam
            </span>
            <span className="absolute top-0 left-0 w-full h-full text-white opacity-20 animate-glitch-ultra scale-105">
              Percuma Indonesia Maju kalau suara Rakyat dibungkam
            </span>
          </span>
        ) : (
          <span className="transition duration-75 hover:opacity-70">
            Semoga Indonesia lebih maju
          </span>
        )}
      </div>

      {/* CSS untuk glitch brutal dan sangat cepat */}
      <style>
        {`
          @keyframes glitch {
            0% { transform: translate(0); }
            10% { transform: translate(-1px, 1px); }
            20% { transform: translate(2px, -1px); }
            30% { transform: translate(-2px, 1px); }
            40% { transform: translate(1px, -1px); }
            50% { transform: translate(-2px, 2px); }
            60% { transform: translate(2px, -2px); }
            70% { transform: translate(1px, 1px); }
            80% { transform: translate(-1px, -1px); }
            90% { transform: translate(0.5px, 0.5px); }
            100% { transform: translate(0); }
          }

          @keyframes glitch-fast {
            0% { transform: translate(1px, -1px); opacity: 0.5; }
            25% { transform: translate(-1px, 1px); opacity: 0.3; }
            50% { transform: translate(2px, 0px); opacity: 0.7; }
            75% { transform: translate(-2px, -1px); opacity: 0.4; }
            100% { transform: translate(0, 0); opacity: 0.8; }
          }

          @keyframes glitch-ultra {
            0% { opacity: 0.2; transform: scale(1.01); }
            50% { opacity: 0.6; transform: scale(1.03) rotate(1deg); }
            100% { opacity: 0.1; transform: scale(1); }
          }

          .animate-glitch { animation: glitch 30ms infinite; }
          .animate-glitch-fast { animation: glitch-fast 25ms infinite; }
          .animate-glitch-ultra { animation: glitch-ultra 20ms infinite; }
        `}
      </style>
    </section>
  )
}

export default Hope

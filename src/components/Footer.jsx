const Footer = () => {
  return (
    <footer className="bg-[#0f0f0f] text-gray-400 text-xs md:text-sm text-center py-3 px-2 select-none tracking-wide">
      <div className="opacity-70 hover:opacity-100 transition duration-200">
        © {new Date().getFullYear()} — Just a silent echo in a noisy world.
      </div>
    </footer>
  )
}

export default Footer

// src/components/GallerySection.jsx

const galleryImages = [
  {
    src: 'https://indonesia.go.id/resources/album/indonesia-memperingati-kemerdekaan-ke-78//antarafoto-upacara-hut-ri-170823-ak-23_compressed.jpg',
    alt: 'Pasukan Pengibar Bendera',
  },
  {
    src: 'https://i.pinimg.com/1200x/78/a0/3b/78a03bb661e27d7ad261eb1c83d5f88b.jpg',
    alt: 'Anak-anak Merdeka',
  },
  {
    src: 'https://i.pinimg.com/736x/63/4b/6e/634b6eb1887d7a2eaa3125b3b0e331a0.jpg',
    alt: 'Bendera Merah Putih',
  },
]

const GallerySection = () => {
  return (
    <section className="bg-[#1C1C1C] text-white py-16 px-6">
      <h2 className="text-3xl font-bold text-center text-[#E10600] mb-12">
        Galeri Kemerdekaan
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {galleryImages.map((img, index) => (
          <div
            key={index}
            className="bg-[#2E2E2E] rounded-xl overflow-hidden shadow-lg p-4 flex justify-center items-center"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-56 object-contain transition duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default GallerySection

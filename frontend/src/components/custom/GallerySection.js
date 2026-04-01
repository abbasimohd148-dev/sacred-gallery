import { useRef, useEffect } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

// Artwork data
const artworks = [
  {
    id: 1,
    title: "Asma Ul Husna Board",
    meaning: "Allah has ninety-nine names, one hundred less one; and he who memorized them all by heart will enter paradise",
    price: "₹5,800",
    size: "28x24",
    image: [
      "/images/art1-main.jpg",
      "/images/art1-2.jpg",
      "/images/art1-3.jpg"
    ],
    hasImage: true
  },
  {
    id: 2,
    title: "Al-Masjid An-Nabawi",
    meaning: "Bring the serenity and spiritual heritage of the Prophet's Mosque into your home. A timeless piece of devotion",
    price: "₹5,800",
    size: "20x23",
    image: [
      "/images/art2-main.jpg",
      "/images/art2-1.jpg",
      "/images/art2-2.jpg"
    ],
    hasImage: true
  },
  {
    id: 3,
    title: "Alif\n(The Whirling Soul – A Journey of Divine Love)",
    meaning: `This exquisite diptych (two-panel) painting is a tribute to Sufi spirituality and Quranic wisdom. It features the iconic silhouette of a Whirling Dervish, symbolizing a soul in constant remembrance (Dhikr) of the Creator. The artwork is rendered in a vintage, earthy palette that brings a sense of timeless peace and Sukoon to any space.

Central Theme: The "Sama" or sacred dance of the Dervish, representing the bridge between the Heavens and the Earth.

Scriptural Focus:
• The Left Panel features the complete Surah Al-Fatiha (The Opening), the essence of prayer.
• The Right Panel showcases Surah Ad-Duha (The Morning Brightness), a powerful Surah of hope and divine reassurance.`,
    price: "₹10,000",
    size: "32x18",
    image: [
      "/images/art3-main.jpg",
      "/images/art3-1.jpg",
      "/images/art3-2.jpg",
      "/images/art3-3.jpg",
      "/images/art3-4.jpg",
      "/images/art3-5.jpg",
      "/images/art3-6.jpg",
      "/images/art3-7.jpg"
    ],
    hasImage: true
  },
  {
    id: 4,
    title: "Divine Guidance Artwork",
    meaning: "He is sufficient for me; there is no deity except Him. Upon Him I have relied, and He is the Lord of the Great Throne (Surah At-Tawbah 129)",
    price: "₹5,000",
    size: "22x18",
    image: [
      "/images/art4-main.jpg",
      "/images/art4-1.jpg",
      "/images/art4-2.jpg",
      "/images/art4-3.jpg"
    ],
    hasImage: true
  },
  {
    id: 5,
    title: "Calligraphy Frame",
    meaning: "Seek, and you will find. Seek with patience, find with grace.",
    price: "₹4,500",
    size: "18x16",
    image: [
      "/images/art5-main.jpg",
      "/images/art5-1.jpg"
    ],
    hasImage: true
  },
  {
    id: 6,
    title: "Golden Quranic Wall Art",
    meaning: "Intricate Quranic verses designed to elevate the beauty of any space.",
    price: "₹4,000",
    size: "26x29",
    image: [
      "/images/art6-main.jpg",
      "/images/art6-1.jpg"
    ],
    hasImage: true
  },
  {
    id: 7,
    title: "Kiswa",
    meaning: "The painting depicts the Kiswa of the Kaaba, the sacred house of Allah in Mecca. The canvas is dominated by a deep, rich black — the signature color of the Kiswa — conveying a sense of majesty and solemnity.",
    price: "₹5,000",
    size: "27.5x15",
    image: [
      "/images/art7-main.jpg",
      "/images/art7-1.jpg",
      "/images/art7-2.jpg"
    ],
    hasImage: true
  }
];

// Placeholder artwork
const ArtworkPlaceholder = ({ title }) => (
  <div className="w-full h-full bg-gradient-to-br from-[#0a0a0a] to-[#151515] flex flex-col items-center justify-center p-6">
    <div className="text-[#D4AF37]/20 font-amiri text-6xl mb-4">بِسْمِ اللَّهِ</div>
    <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent mb-4" />
    <p className="font-cinzel text-[#D4AF37]/40 text-center text-sm whitespace-pre-line">
      {title}
    </p>
  </div>
);

const ArtworkCard = ({ artwork, index, onSelect }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 }
      }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="artwork-card cursor-pointer"
      onClick={() => onSelect(artwork)}
    >
      <div className="artwork-frame group">

        {/* Image */}
        {artwork.image && (
          <img
            src={artwork.image[0]}
            alt={artwork.title}
            className="w-full h-full object-cover"
          />
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 p-6 flex flex-col justify-end">

          <h3 className="font-cinzel text-xl text-[#D4AF37] mb-2 whitespace-pre-line">
            {artwork.title}
          </h3>

          <p className="text-sm text-gray-300 line-clamp-2 mb-3">
            {artwork.meaning}
          </p>

          <div className="flex justify-between">
            <span className="text-white">{artwork.price}</span>
            <span className="text-gray-400">{artwork.size}</span>
          </div>

        </div>

      </div>
    </motion.div>
  );
};

const GallerySection = ({ onSelectArtwork }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true });

  return (
    <section id="gallery" className="py-24" ref={sectionRef}>
      <div className="section-container">

        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          <h2 className="text-gold-gradient mb-4">The Collection</h2>
          <p className="text-gray-400">
            Discover art that speaks to the soul.
          </p>
        </motion.div>

        <div className="gallery-grid">
          {artworks.map((art, index) => (
            <ArtworkCard
              key={art.id}
              artwork={art}
              index={index}
              onSelect={onSelectArtwork}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export { artworks };
export default GallerySection;
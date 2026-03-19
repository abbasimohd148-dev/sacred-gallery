import { useRef, useEffect } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

// Artwork data - using placeholder colors/patterns instead of external images
// User can replace with real artwork images later
const artworks = [
  {
    id: 1,
    title: "Ayatul Kursi - Gold Leaf",
    meaning: "The Throne Verse - One of the most powerful verses of the Quran, offering protection and blessings to the home.",
    price: "₹12,000",
    size: "24x36 inches",
    image: "https://images.unsplash.com/photo-1771909752761-d26abe4e60ba?crop=entropy&cs=srgb&fm=jpg&q=85",
    hasImage: true
  },
  {
    id: 2,
    title: "Surah Al-Ikhlas - Marble",
    meaning: "The Chapter of Sincerity - Declaring the oneness of Allah, equivalent to reading one-third of the Quran.",
    price: "₹8,500",
    size: "18x24 inches",
    image: "https://images.unsplash.com/photo-1564547889147-caa58fd02c0d?crop=entropy&cs=srgb&fm=jpg&q=85",
    hasImage: true
  },
  {
    id: 3,
    title: "Divine Light - Allah",
    meaning: "The name of Allah rendered in stunning gold calligraphy, bringing spiritual light and peace to any space.",
    price: "₹15,000",
    size: "30x40 inches",
    image: "https://images.unsplash.com/photo-1765750376422-a62c4d136c74?crop=entropy&cs=srgb&fm=jpg&q=85",
    hasImage: true
  },
  {
    id: 4,
    title: "Bismillah - Abstract",
    meaning: "In the name of Allah - The opening phrase that Muslims recite before any task, seeking divine blessings.",
    price: "₹9,500",
    size: "20x30 inches",
    image: "https://images.unsplash.com/photo-1759921077483-70c0982ae1d1?crop=entropy&cs=srgb&fm=jpg&q=85",
    hasImage: true
  },
  {
    id: 5,
    title: "SubhanAllah - Geometric",
    meaning: "Glory be to Allah - A phrase of praise and glorification, beautifully rendered with Islamic geometric patterns.",
    price: "₹11,000",
    size: "24x24 inches",
    image: "https://images.unsplash.com/photo-1741086322061-7fd636b0a0c1?crop=entropy&cs=srgb&fm=jpg&q=85",
    hasImage: true
  },
  {
    id: 6,
    title: "Muhammad (PBUH) - Script",
    meaning: "The name of Prophet Muhammad (Peace Be Upon Him) in elegant Thuluth calligraphy style.",
    price: "₹13,500",
    size: "24x36 inches",
    image: "https://images.unsplash.com/photo-1733740615104-0d3d624f7557?crop=entropy&cs=srgb&fm=jpg&q=85",
    hasImage: true
  }
];

// Placeholder artwork display when no image
const ArtworkPlaceholder = ({ title }) => (
  <div className="w-full h-full bg-gradient-to-br from-[#0a0a0a] to-[#151515] flex flex-col items-center justify-center p-6">
    <div className="text-[#D4AF37]/20 font-amiri text-6xl mb-4">بِسْمِ اللَّهِ</div>
    <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent mb-4" />
    <p className="font-cinzel text-[#D4AF37]/40 text-center text-sm">{title}</p>
  </div>
);

const ArtworkCard = ({ artwork, index, onSelect }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 }
      }}
      initial="hidden"
      animate={controls}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="artwork-card cursor-pointer"
      onClick={() => onSelect(artwork)}
      data-testid={`artwork-card-${artwork.id}`}
    >
      <div className="artwork-frame group">
        {/* Image or Placeholder */}
        {artwork.hasImage && artwork.image ? (
          <img
            src={artwork.image}
            alt={artwork.title}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        
        {/* Fallback placeholder - hidden by default if image exists */}
        <div className={`w-full h-full ${artwork.hasImage && artwork.image ? 'hidden' : 'flex'}`}>
          <ArtworkPlaceholder title={artwork.title} />
        </div>

        {/* Hover Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6"
        >
          <h3 className="font-cinzel text-xl text-[#D4AF37] mb-2">{artwork.title}</h3>
          <p className="font-manrope text-sm text-gray-300 line-clamp-2 mb-3">{artwork.meaning}</p>
          <div className="flex items-center justify-between">
            <span className="font-manrope text-lg font-semibold text-white">{artwork.price}</span>
            <span className="text-sm text-gray-400">{artwork.size}</span>
          </div>
        </motion.div>

        {/* Glow Effect on Hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/20 to-transparent" />
        </div>
      </div>
    </motion.div>
  );
};

const GallerySection = ({ onSelectArtwork }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="py-24 relative" ref={sectionRef} data-testid="gallery-section">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a] to-transparent pointer-events-none" />

      <div className="section-container">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-cinzel text-section-title text-gold-gradient mb-4">
            The Collection
          </h2>
          <div className="gold-line mx-auto mb-6" />
          <p className="font-manrope text-gray-400 max-w-2xl mx-auto">
            Each piece is a unique expression of spiritual devotion, handcrafted with precision and love.
            Discover art that speaks to the soul.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {artworks.map((artwork, index) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              index={index}
              onSelect={onSelectArtwork}
            />
          ))}
        </div>

        {/* View More Hint */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <p className="font-manrope text-sm text-gray-500">
            More pieces available on request
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export { artworks };
export default GallerySection;

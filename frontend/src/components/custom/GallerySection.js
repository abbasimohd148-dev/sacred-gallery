import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ShoppingBag, Heart } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { useWishlist } from '../../context/WishlistContext';

// Artwork data - keeping exactly as provided
const artworks = [
  {
    id: 1,
    title: "Ayatul Kursi - Gold Leaf",
    meaning: "The Throne Verse - One of the most powerful verses of the Quran, offering protection and blessings to the home.",
    price: "₹12,000",
    size: "24x36 inches",
    images: [
      "https://images.unsplash.com/photo-1771909752761-d26abe4e60ba?crop=entropy&cs=srgb&fm=jpg&q=85",
      "https://images.unsplash.com/photo-1564547889147-caa58fd02c0d?crop=entropy&cs=srgb&fm=jpg&q=85"
    ]
  },
  {
    id: 2,
    title: "Surah Al-Ikhlas - Marble",
    meaning: "The Chapter of Sincerity - Declaring the oneness of Allah, equivalent to reading one-third of the Quran.",
    price: "₹8,500",
    size: "18x24 inches",
    images: [
      "https://images.unsplash.com/photo-1564547889147-caa58fd02c0d?crop=entropy&cs=srgb&fm=jpg&q=85",
      "https://images.unsplash.com/photo-1771909752761-d26abe4e60ba?crop=entropy&cs=srgb&fm=jpg&q=85"
    ]
  },
  {
    id: 3,
    title: "Divine Light - Allah",
    meaning: "The name of Allah rendered in stunning gold calligraphy, bringing spiritual light and peace to any space.",
    price: "₹15,000",
    size: "30x40 inches",
    images: [
      "https://images.unsplash.com/photo-1765750376422-a62c4d136c74?crop=entropy&cs=srgb&fm=jpg&q=85",
      "https://images.unsplash.com/photo-1759921077483-70c0982ae1d1?crop=entropy&cs=srgb&fm=jpg&q=85"
    ]
  },
  {
    id: 4,
    title: "Bismillah - Abstract",
    meaning: "In the name of Allah - The opening phrase that Muslims recite before any task, seeking divine blessings.",
    price: "₹9,500",
    size: "20x30 inches",
    images: [
      "https://images.unsplash.com/photo-1759921077483-70c0982ae1d1?crop=entropy&cs=srgb&fm=jpg&q=85",
      "https://images.unsplash.com/photo-1765750376422-a62c4d136c74?crop=entropy&cs=srgb&fm=jpg&q=85"
    ]
  },
  {
    id: 5,
    title: "SubhanAllah - Geometric",
    meaning: "Glory be to Allah - A phrase of praise and glorification, beautifully rendered with Islamic geometric patterns.",
    price: "₹11,000",
    size: "24x24 inches",
    images: [
      "https://images.unsplash.com/photo-1741086322061-7fd636b0a0c1?crop=entropy&cs=srgb&fm=jpg&q=85",
      "https://images.unsplash.com/photo-1733740615104-0d3d624f7557?crop=entropy&cs=srgb&fm=jpg&q=85"
    ]
  },
  {
    id: 6,
    title: "Muhammad (PBUH) - Script",
    meaning: "The name of Prophet Muhammad (Peace Be Upon Him) in elegant Thuluth calligraphy style.",
    price: "₹13,500",
    size: "24x36 inches",
    images: [
      "https://images.unsplash.com/photo-1733740615104-0d3d624f7557?crop=entropy&cs=srgb&fm=jpg&q=85",
      "https://images.unsplash.com/photo-1741086322061-7fd636b0a0c1?crop=entropy&cs=srgb&fm=jpg&q=85"
    ]
  }
];

// Image Carousel Component
const ImageCarousel = ({ images, title }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, dragFree: false });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback((e) => {
    e.stopPropagation();
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback((e) => {
    e.stopPropagation();
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative group/carousel">
      {/* Carousel Container */}
      <div className="overflow-hidden rounded-t-xl" ref={emblaRef}>
        <div className="flex">
          {images.map((image, index) => (
            <div 
              key={index} 
              className="flex-[0_0_100%] min-w-0"
            >
              <div className="aspect-[4/3] relative overflow-hidden bg-[#0a0a0a]">
                <img
                  src={image}
                  alt={`${title} - Image ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={scrollPrev}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 hover:bg-black/80 hover:scale-110 z-10"
        aria-label="Previous image"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 hover:bg-black/80 hover:scale-110 z-10"
        aria-label="Next image"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              emblaApi?.scrollTo(index);
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === selectedIndex 
                ? 'bg-[#D4AF37] w-4' 
                : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>

      {/* Image Counter Badge */}
      <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-black/60 backdrop-blur-sm text-white text-xs font-manrope z-10">
        {selectedIndex + 1} / {images.length}
      </div>
    </div>
  );
};

// Wishlist Button Component
const WishlistButton = ({ artwork }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const isWishlisted = isInWishlist(artwork.id);

  const handleClick = (e) => {
    e.stopPropagation();
    const added = toggleWishlist(artwork);
    setFeedbackText(added ? 'Added to Wishlist!' : 'Removed from Wishlist');
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 2000);
  };

  return (
    <div className="relative">
      <motion.button
        onClick={handleClick}
        className={`absolute top-3 left-3 w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center z-20 transition-all duration-300 ${
          isWishlisted 
            ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/30' 
            : 'bg-black/60 text-white hover:bg-black/80'
        }`}
        whileTap={{ scale: 0.9 }}
        data-testid={`wishlist-btn-${artwork.id}`}
        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <Heart 
          size={18} 
          className={isWishlisted ? 'fill-current' : ''} 
        />
      </motion.button>

      {/* Feedback Toast */}
      <AnimatePresence>
        {showFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 10, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -10, x: '-50%' }}
            className="absolute top-14 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg bg-black/90 backdrop-blur-sm text-white text-xs font-manrope whitespace-nowrap z-30"
          >
            {feedbackText}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Artwork Card Component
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
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0 }
      }}
      initial="hidden"
      animate={controls}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
      data-testid={`artwork-card-${artwork.id}`}
    >
      <div 
        className="bg-gradient-to-b from-[#111111] to-[#0a0a0a] rounded-xl overflow-hidden border border-[#1a1a1a] hover:border-[#D4AF37]/30 transition-all duration-500 hover:shadow-[0_8px_40px_rgba(212,175,55,0.15)] cursor-pointer relative"
        onClick={() => onSelect(artwork)}
      >
        {/* Wishlist Button */}
        <WishlistButton artwork={artwork} />

        {/* Image Carousel */}
        <ImageCarousel images={artwork.images} title={artwork.title} />

        {/* Card Content */}
        <div className="p-5">
          {/* Title */}
          <h3 className="font-cinzel text-lg text-white mb-2 group-hover:text-[#D4AF37] transition-colors duration-300 line-clamp-1">
            {artwork.title}
          </h3>

          {/* Size Badge */}
          <div className="inline-block px-2.5 py-1 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] mb-3">
            <span className="font-manrope text-xs text-gray-400">{artwork.size}</span>
          </div>

          {/* Description */}
          <p className="font-manrope text-sm text-gray-400 leading-relaxed mb-4 line-clamp-2">
            {artwork.meaning}
          </p>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent mb-4" />

          {/* Price and CTA */}
          <div className="flex items-center justify-between">
            <div>
              <span className="font-manrope text-xs text-gray-500 block">Price</span>
              <span className="font-cinzel text-2xl font-bold text-[#D4AF37]">
                {artwork.price}
              </span>
            </div>
            <button 
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] font-manrope text-sm font-medium hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(artwork);
              }}
            >
              <ShoppingBag size={16} />
              <span>View</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const GallerySection = ({ onSelectArtwork }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  // Transform artworks to include images array if not present
  const processedArtworks = artworks.map(artwork => ({
    ...artwork,
    images: artwork.images || [artwork.image],
    image: artwork.images?.[0] || artwork.image
  }));

  return (
    <section id="gallery" className="py-20 md:py-28 relative" ref={sectionRef} data-testid="gallery-section">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#080808] to-[#050505] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-manrope text-sm text-[#D4AF37] uppercase tracking-[0.2em] mb-4 block">
            Our Collection
          </span>
          <h2 className="font-cinzel text-4xl md:text-5xl text-gold-gradient mb-5">
            The Collection
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-[#AA8C2C] via-[#D4AF37] to-[#AA8C2C] mx-auto mb-6" />
          <p className="font-manrope text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            Each piece is a unique expression of spiritual devotion, handcrafted with precision and love.
          </p>
        </motion.div>

        {/* Gallery Grid - Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8">
          {processedArtworks.map((artwork, index) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              index={index}
              onSelect={onSelectArtwork}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <p className="font-manrope text-gray-500 mb-4">
            Looking for something specific?
          </p>
          <a 
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] font-manrope text-sm hover:bg-[#D4AF37]/10 transition-all duration-300"
          >
            Request Custom Artwork
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export { artworks };
export default GallerySection;

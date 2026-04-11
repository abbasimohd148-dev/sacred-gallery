import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Copy, Check, MapPin, Truck, CreditCard, Smartphone, ChevronLeft, ChevronRight } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import useEmblaCarousel from 'embla-carousel-react';

const WHATSAPP_NUMBER = "+919381690689";
const UPI_ID = "8977093651-2@ybl";

// Modal Image Carousel
const ModalImageCarousel = ({ images, title }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => emblaApi.off('select', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative h-full">
      <div className="overflow-hidden h-full" ref={emblaRef}>
        <div className="flex h-full">
          {images.map((image, index) => (
            <div key={index} className="flex-[0_0_100%] min-w-0 h-full">
              <img
                src={image}
                alt={`${title} - ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      {images.length > 1 && (
        <>
          <button
            onClick={scrollPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/80 transition-all z-10"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/80 transition-all z-10"
          >
            <ChevronRight size={22} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === selectedIndex ? 'bg-[#D4AF37] w-6' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const ArtworkDetailModal = ({ artwork, isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  if (!artwork) return null;

  // Get images array
  const images = artwork.images || [artwork.image];

  const handleCopyUPI = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hi! I'm interested in purchasing "${artwork.title}" (${artwork.size}) priced at ${artwork.price}. Please share more details.`
    );
    window.open(`https://wa.me/919381690689?text=${message}`, '_blank');
  };

  const handleWhatsAppPaymentConfirm = () => {
    const message = encodeURIComponent(
      `Hi! I have completed the payment for "${artwork.title}" (${artwork.price}). Please find the payment screenshot attached.`
    );
    window.open(`https://wa.me/919381690689?text=${message}`, '_blank');
  };

  const upiPaymentString = `upi://pay?pa=${UPI_ID}&pn=Ethereal%20Calligraphy&am=${artwork.price.replace('₹', '').replace(',', '')}&cu=INR&tn=Payment%20for%20${encodeURIComponent(artwork.title)}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-testid="artwork-modal"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" />

          {/* Modal Content */}
          <motion.div
            className="relative bg-gradient-to-b from-[#111111] to-[#0a0a0a] rounded-2xl overflow-hidden max-w-5xl w-full max-h-[90vh] border border-[#1a1a1a] shadow-2xl"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm text-gray-400 hover:text-white hover:bg-black/80 transition-all flex items-center justify-center"
              onClick={onClose}
              data-testid="close-modal-btn"
            >
              <X size={20} />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 max-h-[90vh] overflow-hidden">
              {/* Image Section */}
              <div className="relative h-[300px] sm:h-[400px] lg:h-full lg:min-h-[600px]">
                <ModalImageCarousel images={images} title={artwork.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:hidden pointer-events-none" />
              </div>

              {/* Details Section */}
              <div className="p-6 md:p-8 lg:p-10 overflow-y-auto max-h-[50vh] lg:max-h-[90vh]">
                <AnimatePresence mode="wait">
                  {!showPayment ? (
                    <motion.div
                      key="details"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      {/* Title */}
                      <h2 className="font-cinzel text-2xl md:text-3xl lg:text-4xl text-gold-gradient mb-3">
                        {artwork.title}
                      </h2>

                      {/* Gold Line */}
                      <div className="w-16 h-0.5 bg-gradient-to-r from-[#AA8C2C] to-[#F4C430] mb-5" />

                      {/* Price & Size */}
                      <div className="flex flex-wrap items-center gap-4 mb-6">
                        <span className="font-cinzel text-3xl md:text-4xl font-bold text-[#D4AF37]">
                          {artwork.price}
                        </span>
                        <span className="font-manrope text-sm text-gray-400 px-3 py-1.5 border border-[#2a2a2a] rounded-full bg-[#1a1a1a]">
                          {artwork.size}
                        </span>
                      </div>

                      {/* Meaning */}
                      <div className="mb-6">
                        <h3 className="font-cinzel text-sm text-[#D4AF37] uppercase tracking-wider mb-2">
                          Meaning & Significance
                        </h3>
                        <p className="font-manrope text-gray-300 leading-relaxed">
                          {artwork.meaning}
                        </p>
                      </div>

                      {/* Location Notice */}
                      <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-4 mb-6">
                        <div className="flex items-center gap-3 mb-2">
                          <MapPin size={18} className="text-[#D4AF37]" />
                          <span className="font-manrope font-medium text-white">
                            Available in Hyderabad Only
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Truck size={18} className="text-gray-500" />
                          <span className="font-manrope text-sm text-gray-400">
                            Local delivery within Hyderabad
                          </span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="space-y-3">
                        <button
                          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-manrope font-semibold text-base hover:bg-[#22c55e] transition-all shadow-lg shadow-[#25D366]/20"
                          onClick={handleWhatsAppOrder}
                          data-testid="whatsapp-order-btn"
                        >
                          <MessageCircle size={20} />
                          Buy on WhatsApp
                        </button>

                        <button
                          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#AA8C2C] via-[#D4AF37] to-[#F4C430] text-black font-manrope font-semibold text-base hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all"
                          onClick={() => setShowPayment(true)}
                          data-testid="pay-upi-btn"
                        >
                          <CreditCard size={20} />
                          Scan & Pay (UPI)
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="payment"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      {/* Back Button */}
                      <button
                        className="flex items-center gap-2 text-gray-400 hover:text-white mb-5 transition-colors font-manrope"
                        onClick={() => setShowPayment(false)}
                        data-testid="back-to-details-btn"
                      >
                        <ChevronLeft size={18} />
                        Back to Details
                      </button>

                      <h2 className="font-cinzel text-2xl md:text-3xl text-gold-gradient mb-2">
                        Scan & Pay
                      </h2>
                      
                      <p className="font-manrope text-[#D4AF37]/80 text-sm mb-5 flex items-center gap-2">
                        <Smartphone size={16} />
                        PhonePe / Google Pay / Any UPI App
                      </p>

                      {/* Amount */}
                      <div className="text-center mb-5 p-4 bg-[#0a0a0a] rounded-xl border border-[#1a1a1a]">
                        <span className="font-manrope text-sm text-gray-500 block mb-1">Amount to Pay</span>
                        <p className="font-cinzel text-4xl text-white">{artwork.price}</p>
                      </div>

                      {/* QR Code */}
                      <div className="flex justify-center mb-5">
                        <div className="relative">
                          <div className="absolute -inset-2 bg-[#D4AF37]/20 rounded-2xl blur-xl" />
                          <div className="relative bg-white p-4 rounded-xl shadow-xl">
                            <QRCodeSVG
                              value={upiPaymentString}
                              size={180}
                              level="H"
                              includeMargin
                              data-testid="upi-qr-code"
                            />
                          </div>
                        </div>
                      </div>

                      {/* UPI ID */}
                      <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-4 mb-5">
                        <label className="font-manrope text-sm text-gray-500 mb-2 block">UPI ID</label>
                        <div className="flex items-center gap-3">
                          <span className="font-manrope text-lg text-white flex-1 font-semibold">
                            {UPI_ID}
                          </span>
                          <button
                            className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/20 text-[#D4AF37] rounded-lg hover:bg-[#D4AF37]/30 transition-colors font-manrope text-sm"
                            onClick={handleCopyUPI}
                            data-testid="copy-upi-btn"
                          >
                            {copied ? <Check size={16} /> : <Copy size={16} />}
                            {copied ? 'Copied!' : 'Copy'}
                          </button>
                        </div>
                      </div>

                      {/* Instructions */}
                      <div className="bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-xl p-4 mb-5">
                        <h4 className="font-cinzel text-sm text-[#D4AF37] mb-2">After Payment:</h4>
                        <p className="font-manrope text-sm text-gray-300">
                          Send the payment screenshot on WhatsApp to confirm your order. We will process your delivery within 2-3 business days.
                        </p>
                      </div>

                      {/* Confirm Button */}
                      <button
                        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-manrope font-semibold text-base hover:bg-[#22c55e] transition-all"
                        onClick={handleWhatsAppPaymentConfirm}
                        data-testid="confirm-payment-btn"
                      >
                        <MessageCircle size={20} />
                        Send Payment Screenshot
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ArtworkDetailModal;

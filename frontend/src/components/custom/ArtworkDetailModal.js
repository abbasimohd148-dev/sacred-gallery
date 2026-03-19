import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Copy, Check, MapPin, Truck, CreditCard, Smartphone } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const WHATSAPP_NUMBER = "+919381690689";
const UPI_ID = "8977093651@ibl";

const ArtworkDetailModal = ({ artwork, isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  if (!artwork) return null;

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

  // Generate UPI payment link for QR
  const upiPaymentString = `upi://pay?pa=${UPI_ID}&pn=Ethereal%20Calligraphy&am=${artwork.price.replace('₹', '').replace(',', '')}&cu=INR&tn=Payment%20for%20${encodeURIComponent(artwork.title)}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-testid="artwork-modal"
        >
          <motion.div
            className="modal-content"
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-gray-400 hover:text-white hover:bg-black/80 transition-all"
              onClick={onClose}
              data-testid="close-modal-btn"
            >
              <X size={24} />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Image Section */}
              <div className="relative aspect-[3/4] lg:aspect-auto lg:min-h-[600px]">
                <motion.img
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.6 }}
                />
                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden" />
              </div>

              {/* Details Section */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  {!showPayment ? (
                    <motion.div
                      key="details"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      {/* Title */}
                      <h2 className="font-cinzel text-3xl lg:text-4xl text-gold-gradient mb-4">
                        {artwork.title}
                      </h2>

                      {/* Gold Line */}
                      <div className="w-16 h-0.5 bg-gradient-to-r from-[#AA8C2C] to-[#F4C430] mb-6" />

                      {/* Price & Size */}
                      <div className="flex items-center gap-6 mb-6">
                        <span className="font-manrope text-3xl font-bold text-white">
                          {artwork.price}
                        </span>
                        <span className="font-manrope text-sm text-gray-400 px-3 py-1 border border-gray-700 rounded-full">
                          {artwork.size}
                        </span>
                      </div>

                      {/* Meaning */}
                      <div className="mb-8">
                        <h3 className="font-cinzel text-sm text-[#D4AF37] uppercase tracking-wider mb-2">
                          Meaning & Significance
                        </h3>
                        <p className="font-manrope text-gray-300 leading-relaxed">
                          {artwork.meaning}
                        </p>
                      </div>

                      {/* Location Notice */}
                      <div className="glass rounded-lg p-4 mb-6">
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
                      <div className="space-y-4">
                        <button
                          className="btn-whatsapp w-full justify-center text-lg"
                          onClick={handleWhatsAppOrder}
                          data-testid="whatsapp-order-btn"
                        >
                          <MessageCircle size={20} />
                          Buy on WhatsApp
                        </button>

                        <button
                          className="btn-gold w-full justify-center flex items-center gap-2"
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
                        className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
                        onClick={() => setShowPayment(false)}
                        data-testid="back-to-details-btn"
                      >
                        ← Back to Details
                      </button>

                      <h2 className="font-cinzel text-2xl lg:text-3xl text-gold-gradient mb-2">
                        Scan & Pay
                      </h2>
                      
                      <p className="font-manrope text-[#D4AF37]/80 text-sm mb-4 flex items-center gap-2">
                        <Smartphone size={16} />
                        PhonePe / Google Pay / Any UPI App
                      </p>

                      {/* Amount */}
                      <div className="text-center mb-6">
                        <span className="font-manrope text-sm text-gray-500">Amount to Pay</span>
                        <p className="font-cinzel text-4xl text-white">{artwork.price}</p>
                      </div>

                      {/* QR Code with Glow Effect */}
                      <div className="flex justify-center mb-6">
                        <div className="relative">
                          {/* Glow Effect */}
                          <div className="absolute inset-0 bg-[#D4AF37]/20 rounded-xl blur-xl" />
                          <div className="qr-code-container relative rounded-xl shadow-lg shadow-[#D4AF37]/20">
                            <QRCodeSVG
                              value={upiPaymentString}
                              size={200}
                              level="H"
                              includeMargin
                              bgColor="#FFFFFF"
                              fgColor="#000000"
                              data-testid="upi-qr-code"
                            />
                          </div>
                        </div>
                      </div>

                      {/* UPI ID */}
                      <div className="upi-container mb-6">
                        <label className="font-manrope text-sm text-gray-500 mb-2 block">
                          UPI ID
                        </label>
                        <div className="flex items-center gap-3">
                          <span className="font-manrope text-lg text-white flex-1 font-medium">
                            {UPI_ID}
                          </span>
                          <button
                            className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/20 text-[#D4AF37] rounded-lg hover:bg-[#D4AF37]/30 transition-colors"
                            onClick={handleCopyUPI}
                            data-testid="copy-upi-btn"
                          >
                            {copied ? <Check size={18} /> : <Copy size={18} />}
                            {copied ? 'Copied!' : 'Copy'}
                          </button>
                        </div>
                      </div>

                      {/* Instructions */}
                      <div className="glass rounded-lg p-4 mb-6 border border-[#D4AF37]/20">
                        <h4 className="font-cinzel text-sm text-[#D4AF37] mb-3">
                          After Payment:
                        </h4>
                        <p className="font-manrope text-sm text-gray-300">
                          Send the payment screenshot on WhatsApp to confirm your order. We will process your delivery within 2-3 business days.
                        </p>
                      </div>

                      {/* Confirm Button */}
                      <button
                        className="btn-whatsapp w-full justify-center"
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

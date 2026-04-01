import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const WHATSAPP_NUMBER = "919381690689";
const UPI_ID = "8977093651-2@ybl";
const NAME = "Abdul Qayyum";

const ArtworkDetailModal = ({ artwork, isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  if (!artwork) return null;

  const cleanAmount = artwork.price.replace(/[₹,]/g, "");

  const upiPaymentString = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(NAME)}&am=${cleanAmount}&cu=INR&tn=${encodeURIComponent(artwork.title)}`;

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
      `Hi! I'm interested in purchasing "${artwork.title}" (${artwork.size}) priced at ${artwork.price}.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const handleWhatsAppPaymentConfirm = () => {
    const message = encodeURIComponent(
      `Hi! I have completed payment for "${artwork.title}" (${artwork.price}). Sharing screenshot.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const handleDirectUPIPay = () => {
    window.location.href = upiPaymentString;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="modal-overlay" onClick={onClose}>
          <motion.div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE */}
            <button
              className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white"
              onClick={onClose}
            >
              <X size={20} />
            </button>

            <div className="grid lg:grid-cols-2">

              {/* ✅ IMAGES WITH CLICK ZOOM */}
              <div className="p-4 grid grid-cols-2 gap-4">
                {artwork.image.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    className="rounded-lg cursor-pointer hover:scale-105 transition"
                    onClick={() => window.open(img, "_blank")}
                  />
                ))}
              </div>

              {/* DETAILS */}
              <div className="p-8">

                {!showPayment ? (
                  <>
                    <h2 className="mb-4 leading-tight">
                      <span className="block text-5xl text-yellow-400">
                        {artwork.title.split('(')[0]}
                      </span>

                      <span className="block text-xl text-yellow-300 mt-2 italic">
                        {artwork.title.includes('(')
                          ? '(' + artwork.title.split('(')[1]
                          : ''}
                      </span>
                    </h2>

                    <p className="text-xl text-white mb-3">{artwork.price}</p>

                    <p className="whitespace-pre-line text-gray-300 mb-6 leading-relaxed">
                      {artwork.meaning}
                    </p>

                    <button
                      className="w-full bg-green-500 py-3 rounded mb-3"
                      onClick={handleWhatsAppOrder}
                    >
                      Buy on WhatsApp
                    </button>

                    <button
                      className="w-full bg-yellow-500 py-3 rounded"
                      onClick={() => setShowPayment(true)}
                    >
                      Scan & Pay
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className="text-gray-400 mb-4"
                      onClick={() => setShowPayment(false)}
                    >
                      ← Back
                    </button>

                    <p className="text-2xl text-white mb-4">
                      {artwork.price}
                    </p>

                    {/* QR */}
                    <div className="flex justify-center mb-6">
                      <div className="bg-white p-4 rounded-xl">
                        <QRCodeSVG value={upiPaymentString} size={220} />
                      </div>
                    </div>

                    <div className="flex justify-between mb-4">
                      <span className="text-white">{UPI_ID}</span>
                      <button onClick={handleCopyUPI}>
                        {copied ? "Copied!" : "Copy"}
                      </button>
                    </div>

                    <button
                      className="w-full bg-blue-500 text-white py-3 rounded mb-3"
                      onClick={handleDirectUPIPay}
                    >
                      Pay via UPI App
                    </button>

                    <button
                      className="w-full bg-green-500 py-3 rounded"
                      onClick={handleWhatsAppPaymentConfirm}
                    >
                      Send Screenshot
                    </button>
                  </>
                )}

              </div>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ArtworkDetailModal;
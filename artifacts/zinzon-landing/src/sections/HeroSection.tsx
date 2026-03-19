import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#0d4a2a] via-[#1f7a4c] to-[#0d4a2a] overflow-hidden flex items-center">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-green-300 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-green-500 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-2 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#ff6b35] animate-pulse" />
              <span className="text-sm font-medium">100% Ayurvedic Formula</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Fast Relief From{" "}
              <span className="text-[#ff6b35]">Joint & Muscle</span> Pain
            </h1>

            <p className="text-lg sm:text-xl text-green-100 mb-8 leading-relaxed">
              Ayurvedic herbal oil that targets pain at the root within minutes. Trusted by 10,000+ customers across India.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {["✓ Ayurvedic", "✓ Chemical Free", "✓ COD Available"].map((badge) => (
                <span key={badge} className="bg-white/20 border border-white/30 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                  {badge}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <motion.a
                href="https://www.sanjeevnionlineshop.com/checkout/onepage"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="pulse-glow inline-flex items-center justify-center gap-2 bg-[#ff6b35] hover:bg-[#e55a28] text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg transition-colors"
              >
                🛒 Order Now
              </motion.a>
              <motion.a
                href="https://wa.me/918853515351?text=Hi, I want to order Zinzon Pain Relief Oil"
                target="_blank"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1db954] text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg transition-colors"
              >
                <WhatsAppIcon /> WhatsApp Order
              </motion.a>
            </div>

            <div className="flex items-center gap-4 text-sm text-green-100">
              <span>⚡ Free Delivery</span>
              <span className="w-1 h-1 rounded-full bg-green-300" />
              <span>🔄 Cash On Delivery</span>
              <span className="w-1 h-1 rounded-full bg-green-300" />
              <span>📦 Ships in 24hrs</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src="/zinzon-bottle.webp"
                  alt="Zinzon Pain Relief Oil"
                  className="w-72 sm:w-80 lg:w-96 drop-shadow-2xl"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3"
              >
                <div className="flex text-yellow-400 text-lg">★★★★★</div>
                <div>
                  <div className="font-bold text-gray-900 text-sm">4.8/5</div>
                  <div className="text-xs text-gray-500">2000+ Reviews</div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="absolute -top-4 -left-4 bg-[#ff6b35] rounded-2xl shadow-xl p-3 text-white text-center"
              >
                <div className="font-bold text-lg">10K+</div>
                <div className="text-xs">Happy Customers</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.524 5.853L.057 23.99 6.3 22.554A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.857a9.836 9.836 0 01-5.032-1.38l-.36-.214-3.733.979 1-3.634-.235-.373A9.845 9.845 0 012.143 12C2.143 6.54 6.54 2.143 12 2.143c5.46 0 9.857 4.397 9.857 9.857 0 5.46-4.397 9.857-9.857 9.857z"/>
    </svg>
  );
}

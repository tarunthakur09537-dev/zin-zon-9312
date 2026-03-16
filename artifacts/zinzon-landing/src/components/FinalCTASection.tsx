import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function FinalCTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-gradient-to-br from-[#0d4a2a] via-[#1f7a4c] to-[#0d4a2a]" id="cta">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-7xl mb-8"
          >
            💪
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
            Relieve Your Pain{" "}
            <span className="text-[#ff6b35]">Today</span>
          </h2>

          <p className="text-xl text-green-100 mb-4 max-w-2xl mx-auto">
            Thousands of Indians have already said goodbye to joint and muscle pain with Zinzon Oil. Your turn.
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-green-100 text-sm mb-12">
            <span>⚡ Fast Relief in Minutes</span>
            <span className="w-1 h-1 rounded-full bg-green-400 self-center" />
            <span>🌿 100% Ayurvedic</span>
            <span className="w-1 h-1 rounded-full bg-green-400 self-center" />
            <span>💵 Cash On Delivery</span>
            <span className="w-1 h-1 rounded-full bg-green-400 self-center" />
            <span>🚚 Free Delivery</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="https://wa.me/919999999999?text=Hi, I want to order Zinzon Pain Relief Oil"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="pulse-glow inline-flex items-center justify-center gap-3 bg-[#ff6b35] hover:bg-[#e55a28] text-white font-extrabold text-xl px-12 py-5 rounded-2xl shadow-2xl transition-colors"
            >
              🛒 ORDER NOW
            </motion.a>
            <motion.a
              href="https://wa.me/919999999999?text=Hi, I have a question about Zinzon Oil"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1db954] text-white font-bold text-lg px-8 py-5 rounded-2xl shadow-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.524 5.853L.057 23.99 6.3 22.554A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.857a9.836 9.836 0 01-5.032-1.38l-.36-.214-3.733.979 1-3.634-.235-.373A9.845 9.845 0 012.143 12C2.143 6.54 6.54 2.143 12 2.143c5.46 0 9.857 4.397 9.857 9.857 0 5.46-4.397 9.857-9.857 9.857z"/>
              </svg>
              WhatsApp Us
            </motion.a>
          </div>

          <p className="mt-8 text-green-200 text-sm">
            🔒 100% Secure · 📦 Discreet Packaging · 🇮🇳 Made in India with Love
          </p>
        </motion.div>
      </div>
    </section>
  );
}

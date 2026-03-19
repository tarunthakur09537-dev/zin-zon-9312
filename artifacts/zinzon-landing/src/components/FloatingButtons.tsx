import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function FloatingButtons() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <motion.a
        href="https://wa.me/918853515351?text=Hi, I want to order Zinzon Pain Relief Oil"
        target="_blank"
        initial={{ opacity: 0, scale: 0 }}
        animate={show ? { opacity: 1, scale: 1 } : {}}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-24 right-5 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl pulse-glow"
        title="WhatsApp Order"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.524 5.853L.057 23.99 6.3 22.554A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.857a9.836 9.836 0 01-5.032-1.38l-.36-.214-3.733.979 1-3.634-.235-.373A9.845 9.845 0 012.143 12C2.143 6.54 6.54 2.143 12 2.143c5.46 0 9.857 4.397 9.857 9.857 0 5.46-4.397 9.857-9.857 9.857z"/>
        </svg>
      </motion.a>

      <motion.a
        href="https://www.sanjeevnionlineshop.com/checkout/onepage"
        initial={{ y: 100 }}
        animate={show ? { y: 0 } : {}}
        whileHover={{ scale: 1.02 }}
        className="fixed bottom-5 left-0 right-0 mx-4 z-50 sm:hidden"
      >
        <button className="w-full bg-[#ff6b35] hover:bg-[#e55a28] text-white font-extrabold text-lg py-4 rounded-2xl shadow-2xl transition-colors pulse-glow">
          🛒 Order Now — COD Available
        </button>
      </motion.a>
    </>
  );
}

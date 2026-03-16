import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

function useCountdown(targetHours: number) {
  const [timeLeft, setTimeLeft] = useState({
    hours: targetHours,
    minutes: 47,
    seconds: 22,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) return { hours, minutes, seconds: seconds - 1 };
        if (minutes > 0) return { hours, minutes: minutes - 1, seconds: 59 };
        if (hours > 0) return { hours: hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return timeLeft;
}

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <div className="bg-white text-[#1f7a4c] font-extrabold text-3xl sm:text-4xl w-16 sm:w-20 h-16 sm:h-20 rounded-2xl flex items-center justify-center shadow-lg">
        {String(value).padStart(2, "0")}
      </div>
      <div className="text-green-100 text-xs mt-2 font-medium uppercase tracking-wider">{label}</div>
    </div>
  );
}

export default function OfferSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const time = useCountdown(5);

  return (
    <section className="py-20 bg-gradient-to-br from-[#0d4a2a] via-[#1f7a4c] to-[#0d4a2a]" id="offer">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block bg-[#ff6b35] text-white font-extrabold text-sm uppercase tracking-widest px-6 py-2 rounded-full mb-6 shadow-lg"
          >
            🔥 LIMITED TIME OFFER — Ends Soon!
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4">
            Buy 2 Get 1{" "}
            <span className="text-[#ff6b35]">FREE</span>
          </h2>
          <p className="text-xl text-green-100 mb-10">+ Free Delivery Today. Cash On Delivery Available.</p>

          <div className="flex justify-center gap-4 mb-12">
            <TimeBox value={time.hours} label="Hours" />
            <div className="text-4xl text-white font-bold self-start mt-4">:</div>
            <TimeBox value={time.minutes} label="Minutes" />
            <div className="text-4xl text-white font-bold self-start mt-4">:</div>
            <TimeBox value={time.seconds} label="Seconds" />
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 mb-10">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <img
                src="/zinzon-bottle.webp"
                alt="Zinzon Pain Relief Oil"
                className="w-36 drop-shadow-2xl"
              />
              <div className="text-left">
                <div className="text-green-100 text-sm mb-1">Special Bundle Price</div>
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-5xl font-extrabold text-white">₹897</span>
                  <span className="text-2xl text-green-300 line-through">₹1,497</span>
                </div>
                <div className="text-[#ff6b35] font-bold text-lg mb-4">You Save ₹600!</div>
                <ul className="space-y-2 text-green-100 text-sm">
                  {[
                    "✓ 3 bottles (Buy 2 Get 1 Free)",
                    "✓ Free Pan-India Delivery",
                    "✓ Cash On Delivery Available",
                    "✓ 100% Ayurvedic & Safe",
                  ].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <motion.a
            href="https://wa.me/919999999999?text=Hi, I want to place an order for Zinzon Pain Relief Oil - Buy 2 Get 1 Free offer"
            target="_blank"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="pulse-glow inline-flex items-center gap-3 bg-[#ff6b35] hover:bg-[#e55a28] text-white font-extrabold text-xl px-12 py-5 rounded-2xl shadow-2xl transition-colors"
          >
            🛒 ORDER NOW — COD Available
          </motion.a>

          <p className="mt-6 text-green-200 text-sm">
            🔒 Secure Order · 📦 Ships within 24 hours · 🇮🇳 Made in India
          </p>
        </motion.div>
      </div>
    </section>
  );
}

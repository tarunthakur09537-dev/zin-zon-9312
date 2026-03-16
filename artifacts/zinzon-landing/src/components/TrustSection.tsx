import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const trustBadges = [
  { icon: "🌿", title: "Ayurvedic Formula", desc: "Certified Ayurvedic herbal blend" },
  { icon: "🚫", title: "Chemical Free", desc: "No harmful chemicals or parabens" },
  { icon: "✅", title: "Safe For Daily Use", desc: "Gentle enough for everyday application" },
  { icon: "😊", title: "10,000+ Customers", desc: "Trusted by happy users across India" },
  { icon: "💵", title: "Cash On Delivery", desc: "Pay only when you receive the product" },
  { icon: "🚚", title: "Free Delivery", desc: "Free shipping on all orders today" },
];

const useCases = [
  { icon: "🦵", label: "Knee Pain" },
  { icon: "🔙", label: "Back Pain" },
  { icon: "💪", label: "Muscle Soreness" },
  { icon: "🦴", label: "Arthritis Stiffness" },
  { icon: "⚽", label: "Sports Injuries" },
  { icon: "🤝", label: "Wrist Pain" },
  { icon: "🫀", label: "Neck Pain" },
  { icon: "💆", label: "Shoulder Pain" },
];

export default function TrustSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      <section className="py-20 bg-white" id="trust">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="text-[#1f7a4c] font-semibold text-sm uppercase tracking-widest">Why Thousands Choose Us</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
              You Can Trust Zinzon Oil
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-20">
            {trustBadges.map((badge, i) => (
              <motion.div
                key={badge.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="bg-gradient-to-br from-[#1f7a4c]/5 to-[#1f7a4c]/10 border border-[#1f7a4c]/20 rounded-2xl p-4 text-center"
              >
                <div className="text-4xl mb-2">{badge.icon}</div>
                <div className="font-bold text-gray-900 text-xs mb-1">{badge.title}</div>
                <div className="text-xs text-gray-500">{badge.desc}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="text-center"
          >
            <span className="text-[#ff6b35] font-semibold text-sm uppercase tracking-widest">Works For</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-10">
              All Types Of Pain
            </h2>

            <div className="flex flex-wrap justify-center gap-4">
              {useCases.map((uc, i) => (
                <motion.div
                  key={uc.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
                  whileHover={{ scale: 1.08 }}
                  className="flex items-center gap-2 bg-white border-2 border-[#1f7a4c]/20 hover:border-[#1f7a4c] rounded-full px-5 py-2.5 shadow-sm transition-colors"
                >
                  <span className="text-xl">{uc.icon}</span>
                  <span className="text-gray-700 font-semibold text-sm">{uc.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

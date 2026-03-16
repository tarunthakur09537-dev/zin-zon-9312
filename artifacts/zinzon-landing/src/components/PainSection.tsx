import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const painPoints = [
  { icon: "🦵", label: "Knee Pain", desc: "While walking or climbing stairs" },
  { icon: "🔙", label: "Back Pain", desc: "After long hours of work or sitting" },
  { icon: "💪", label: "Shoulder Stiffness", desc: "Morning stiffness that limits movement" },
  { icon: "🏋️", label: "Muscle Pain", desc: "After gym or physical activity" },
  { icon: "🦴", label: "Arthritis", desc: "Joint inflammation and chronic stiffness" },
  { icon: "🤝", label: "Wrist Pain", desc: "Repetitive strain or carpal tunnel" },
];

export default function PainSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-white" id="pain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#ff6b35] font-semibold text-sm uppercase tracking-widest">Do You Suffer From</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
            Daily Pain That Stops Your Life?
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Millions of Indians suffer silently from joint and muscle pain every day. You don't have to.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {painPoints.map((point, i) => (
            <motion.div
              key={point.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.06, y: -4 }}
              className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-100 rounded-2xl p-5 text-center cursor-default"
            >
              <div className="text-4xl mb-3">{point.icon}</div>
              <div className="font-bold text-gray-900 text-sm mb-1">{point.label}</div>
              <div className="text-xs text-gray-500">{point.desc}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-gradient-to-r from-[#1f7a4c] to-[#2ea86a] rounded-3xl p-8 sm:p-12 text-white text-center shadow-2xl"
        >
          <div className="flex justify-center mb-6">
            <img
              src="/zinzon-joint-pains.webp"
              alt="Joint pains Zinzon relieves"
              className="w-full max-w-sm rounded-2xl shadow-lg"
            />
          </div>
          <p className="text-xl sm:text-2xl font-bold leading-relaxed max-w-3xl mx-auto">
            "Zinzon Oil penetrates deep into muscles and joints, providing natural Ayurvedic pain relief that lasts."
          </p>
          <p className="mt-4 text-green-100 text-base">Proven formula. Natural ingredients. Fast results.</p>
        </motion.div>
      </div>
    </section>
  );
}

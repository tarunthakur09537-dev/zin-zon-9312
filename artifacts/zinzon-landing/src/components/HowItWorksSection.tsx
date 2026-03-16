import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    step: "01",
    title: "Take 8–10 ml",
    desc: "Pour Zinzon oil in your palm. Warm it slightly between your hands.",
    icon: "💧",
    color: "from-green-50 to-green-100 border-green-200",
  },
  {
    step: "02",
    title: "Apply Gently",
    desc: "Massage the oil onto the affected area using circular motion for 2–3 minutes.",
    icon: "🖐️",
    color: "from-emerald-50 to-emerald-100 border-emerald-200",
  },
  {
    step: "03",
    title: "Deep Absorption",
    desc: "Ayurvedic actives penetrate deep into muscles — improving blood circulation and reducing inflammation.",
    icon: "⚡",
    color: "from-teal-50 to-teal-100 border-teal-200",
  },
  {
    step: "04",
    title: "Instant Relief",
    desc: "Feel the warmth working within minutes. Use twice daily for lasting results.",
    icon: "✨",
    color: "from-orange-50 to-orange-100 border-orange-200",
  },
];

const benefits = [
  { icon: "🩸", text: "Improves blood circulation" },
  { icon: "🔥", text: "Reduces inflammation" },
  { icon: "💆", text: "Relaxes stiff muscles" },
  { icon: "🌿", text: "100% Natural actives" },
];

export default function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#1f7a4c] font-semibold text-sm uppercase tracking-widest">Simple & Effective</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
            How Zinzon Oil Works
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            4 simple steps to fast, lasting pain relief.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className={`relative bg-gradient-to-br ${s.color} border rounded-3xl p-6 text-center shadow-sm`}
            >
              <div className="absolute -top-3 -left-3 w-10 h-10 bg-[#1f7a4c] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                {s.step}
              </div>
              <div className="text-5xl mb-4 mt-2">{s.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-6"
        >
          {benefits.map((b) => (
            <div key={b.text} className="flex items-center gap-3 bg-white border border-green-100 rounded-full px-6 py-3 shadow-sm">
              <span className="text-2xl">{b.icon}</span>
              <span className="text-gray-700 font-semibold">{b.text}</span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-16 flex justify-center"
        >
          <img
            src="/zinzon-how-to-use.webp"
            alt="How to use Zinzon Oil"
            className="w-full max-w-md rounded-3xl shadow-xl border-4 border-green-100"
          />
        </motion.div>
      </div>
    </section>
  );
}

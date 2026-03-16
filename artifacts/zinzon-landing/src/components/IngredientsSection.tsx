import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const ingredients = [
  {
    icon: "🌿",
    name: "Mahanarayan Oil",
    benefit: "Classical Ayurvedic oil for joints and muscles. Reduces inflammation and stiffness.",
    color: "from-green-50 to-green-100 hover:from-green-100 hover:to-green-200",
    border: "border-green-200",
  },
  {
    icon: "💨",
    name: "Eucalyptus Oil",
    benefit: "Natural analgesic with cooling effect. Relieves pain and improves circulation.",
    color: "from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100",
    border: "border-blue-200",
  },
  {
    icon: "❄️",
    name: "Camphor",
    benefit: "Penetrating cooling agent that numbs pain receptors and relaxes tight muscles.",
    color: "from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100",
    border: "border-indigo-200",
  },
  {
    icon: "🌱",
    name: "Wintergreen Oil",
    benefit: "Rich in methyl salicylate — nature's aspirin. Targets deep muscle and joint pain.",
    color: "from-teal-50 to-emerald-50 hover:from-teal-100 hover:to-emerald-100",
    border: "border-teal-200",
  },
  {
    icon: "🌺",
    name: "Herbal Extracts",
    benefit: "Blend of time-tested Ayurvedic herbs that synergize to deliver lasting relief.",
    color: "from-orange-50 to-amber-50 hover:from-orange-100 hover:to-amber-100",
    border: "border-orange-200",
  },
];

export default function IngredientsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-white" id="ingredients">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#ff6b35] font-semibold text-sm uppercase tracking-widest">Transparency You Can Trust</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
            Power-Packed Natural Ingredients
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Every drop of Zinzon Oil is crafted from the finest Ayurvedic herbs and botanicals — no chemicals, no shortcuts.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ingredients.map((ing, i) => (
            <motion.div
              key={ing.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`bg-gradient-to-br ${ing.color} border ${ing.border} rounded-3xl p-6 cursor-default transition-all duration-300 shadow-sm hover:shadow-md`}
            >
              <div className="text-5xl mb-4">{ing.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{ing.name}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{ing.benefit}</p>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="sm:col-span-2 lg:col-span-2 bg-gradient-to-br from-[#1f7a4c] to-[#0d4a2a] rounded-3xl p-8 text-white flex flex-col sm:flex-row items-center gap-8"
          >
            <img
              src="/zinzon-benefits.webp"
              alt="Zinzon benefits"
              className="w-48 rounded-2xl shadow-lg flex-shrink-0"
            />
            <div>
              <h3 className="text-2xl font-bold mb-4">Why Zinzon Works Better</h3>
              <ul className="space-y-2 text-green-100 text-sm">
                {[
                  "Blend of Natural Herbs — synergistic formula",
                  "Relieves Joint & Muscular Discomfort",
                  "Long-lasting Relief — not just temporary",
                  "Easily absorbs & non-sticky",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="text-[#ff6b35] font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const faqs = [
  {
    q: "How fast does Zinzon Oil work?",
    a: "Most users feel noticeable relief within 10–20 minutes of the first application. For chronic pain conditions like arthritis or long-term joint issues, consistent use over 1–2 weeks delivers the best results.",
  },
  {
    q: "Is it safe for elderly people?",
    a: "Yes, absolutely! Zinzon Oil is 100% Ayurvedic and chemical-free, making it safe for elderly individuals. It contains no steroids or harsh chemicals. However, we recommend consulting a physician if you have specific medical conditions.",
  },
  {
    q: "Are there any side effects?",
    a: "Zinzon Oil has no known side effects when used as directed. It is made from natural herbal ingredients. However, do not apply on open wounds, cuts, or broken skin. A small patch test is recommended for first-time users with very sensitive skin.",
  },
  {
    q: "How often should it be applied?",
    a: "Apply Zinzon Oil twice daily — once in the morning and once at night before sleeping — for best results. Gently massage into the affected area for 2–3 minutes. For acute pain, you may apply up to 3 times daily.",
  },
  {
    q: "Is Cash On Delivery available?",
    a: "Yes! COD (Cash on Delivery) is available across all major cities and towns in India. You only pay when the product arrives at your doorstep. We also offer prepaid discounts if you prefer to pay online.",
  },
  {
    q: "How long does one bottle last?",
    a: "A 100ml bottle typically lasts 25–30 days with regular twice-daily use. We recommend our Buy 2 Get 1 Free bundle for uninterrupted treatment and better value.",
  },
  {
    q: "Can it be used during pregnancy?",
    a: "We recommend consulting your doctor before using any topical oil during pregnancy, even natural formulations. Safety of the mother and baby is our top priority.",
  },
];

function FAQItem({ faq, isOpen, onClick }: { faq: typeof faqs[0]; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border border-gray-100 rounded-2xl overflow-hidden bg-white shadow-sm">
      <button
        onClick={onClick}
        className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900 text-base">{faq.q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          className="text-[#1f7a4c] font-bold text-2xl flex-shrink-0"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-gray-600 leading-relaxed">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-gray-50" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#ff6b35] font-semibold text-sm uppercase tracking-widest">Got Questions?</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 text-lg">Everything you need to know about Zinzon Oil</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <FAQItem
                faq={faq}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

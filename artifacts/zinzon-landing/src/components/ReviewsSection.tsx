import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const reviews = [
  { name: "Rajesh Kumar", city: "Delhi", rating: 5, text: "Pain reduced in 10 minutes! I was skeptical at first but Zinzon Oil actually works. My knee pain is completely gone after 2 weeks of use.", avatar: "R" },
  { name: "Anita Sharma", city: "Mumbai", rating: 5, text: "Works better than many pain balms and tablets. The relief is fast and it doesn't irritate my sensitive skin. Highly recommend!", avatar: "A" },
  { name: "Suresh Patel", city: "Ahmedabad", rating: 5, text: "I've been using this for my arthritis for a month now. The difference is amazing. My morning stiffness has reduced by 80%.", avatar: "S" },
  { name: "Priya Mehta", city: "Pune", rating: 5, text: "My husband uses it after his gym sessions. He says it's the best muscle recovery oil he's tried. We've already ordered a second bottle!", avatar: "P" },
  { name: "Mohammed Iqbal", city: "Hyderabad", rating: 5, text: "My back pain after work was unbearable. Started using Zinzon 3 weeks ago and I can now sit through full work days without discomfort.", avatar: "M" },
  { name: "Kavita Reddy", city: "Bangalore", rating: 4, text: "Good product, nice herbal smell, absorbs quickly. My shoulder stiffness has improved a lot. Will continue using.", avatar: "K" },
  { name: "Ramprasad Singh", city: "Varanasi", rating: 5, text: "Ordered COD. Delivery was fast. My elderly mother has arthritis and she says she feels 10 years younger. Best gift I gave her.", avatar: "R" },
  { name: "Deepika Nair", city: "Kerala", rating: 5, text: "Being from Kerala, I appreciate Ayurvedic formulas. Zinzon Oil feels authentic and genuine. Highly effective for joint pain.", avatar: "D" },
  { name: "Arjun Thakur", city: "Jaipur", rating: 5, text: "Used it after sports injury. Healed faster than expected. The oil penetrates deep and gives instant warmth and relief.", avatar: "A" },
  { name: "Lakshmi Devi", city: "Chennai", rating: 5, text: "My neck pain after long computer hours is gone. I apply Zinzon every evening and sleep pain-free. Wonderful product!", avatar: "L" },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={`text-lg ${i < count ? "text-yellow-400" : "text-gray-200"}`}>★</span>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-[#1f7a4c] font-semibold text-sm uppercase tracking-widest">Real People, Real Results</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3 mb-6">
            What Our Customers Say
          </h2>
          <div className="inline-flex items-center gap-4 bg-[#1f7a4c] text-white px-8 py-4 rounded-2xl shadow-lg">
            <div className="text-5xl font-extrabold">4.8</div>
            <div>
              <div className="flex text-yellow-300 text-2xl">★★★★★</div>
              <div className="text-green-100 text-sm mt-1">Based on 2,000+ verified reviews</div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={`${review.name}-${i}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all"
            >
              <Stars count={review.rating} />
              <p className="text-gray-700 mt-3 mb-4 text-sm leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1f7a4c] to-[#2ea86a] flex items-center justify-center text-white font-bold">
                  {review.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{review.name}</div>
                  <div className="text-xs text-gray-400">{review.city} • Verified Buyer</div>
                </div>
                <div className="ml-auto text-green-500">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

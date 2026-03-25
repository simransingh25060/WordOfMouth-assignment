import { reviews, liveStats } from '../data/reviewsData';
import StarRating from './StarRating';
import ReviewImage from './ReviewImage';
import { motion } from 'framer-motion';
import { ThumbsUp, Star } from 'lucide-react';

export default function ReviewVariation4() {
  return (
    <section className="bg-[#1a1814] py-24 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <p className="font-body text-[11px] font-bold text-stone-500 tracking-[0.3em] uppercase mb-4">Trusted by Thousands</p>
          <h2 className="font-display text-5xl md:text-7xl text-white leading-none">Real Reviews<span className="text-amber-500">.</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <div className="bg-[#232019] rounded-xl p-8 border border-stone-800/60">
              <div className="flex items-end gap-4 mb-6">
                <span className="font-display text-6xl text-white leading-none">{liveStats.averageRating}</span>
                <div className="pb-1">
                  <StarRating rating={5} size={16} color="#d97706" />
                  <p className="text-stone-500 text-xs font-body mt-1">{liveStats.totalReviews.toLocaleString()} reviews</p>
                </div>
              </div>

              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map(star => {
                  const pct = liveStats.ratingBreakdown[star as keyof typeof liveStats.ratingBreakdown];
                  return (
                    <div key={star} className="flex items-center gap-3">
                      <span className="text-stone-500 font-body text-xs w-4">{star}</span>
                      <Star size={10} className="text-amber-500" fill="currentColor" />
                      <div className="flex-1 h-1.5 bg-stone-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-amber-500 rounded-full"
                        />
                      </div>
                      <span className="text-stone-600 text-xs font-body w-8 text-right">{pct}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#232019] rounded-xl p-6 border border-stone-800/60">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="font-display text-2xl text-white">{liveStats.recommendationRate}%</div>
                  <p className="text-[10px] text-stone-500 font-body tracking-widest uppercase mt-1">Recommend</p>
                </div>
                <div>
                  <div className="font-display text-2xl text-white">{liveStats.satisfaction}%</div>
                  <p className="text-[10px] text-stone-500 font-body tracking-widest uppercase mt-1">Satisfied</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {reviews.slice(0, 10).map((review) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                className="bg-[#232019] rounded-xl p-7 border border-stone-800/40 hover:border-stone-700/60 transition-colors group"
              >
                {review.images && review.images.length > 0 && (
                  <div className="mb-6 rounded-lg overflow-hidden -mx-1 -mt-1">
                    <ReviewImage src={review.images[0]} alt="Customer result" className="h-52 opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                )}

                <div className="flex sm:flex-row flex-col gap-6">
                  <div className="sm:w-40 shrink-0">
                    <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full object-cover mb-3 border border-stone-700" />
                    <h4 className="font-body font-bold text-white text-[13px]">{review.name}</h4>
                    <p className="text-stone-500 text-[11px] font-body">{review.location}</p>
                    {review.verified && (
                      <span className="text-[10px] font-body font-bold text-emerald-500 tracking-wide uppercase mt-1.5 inline-block">
                        Verified
                      </span>
                    )}
                  </div>

                  <div className="flex-1">
                    <StarRating rating={review.rating} size={14} color="#d97706" />
                    <p className="text-stone-400 font-body text-[14px] leading-[1.75] mt-3">{review.comment}</p>
                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-stone-800/60">
                      <span className="text-stone-600 text-[11px] font-body">{new Date(review.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      <button className="text-stone-600 hover:text-amber-500 transition-colors text-xs font-body flex items-center gap-1.5">
                        <ThumbsUp size={12} strokeWidth={1.5} /> {review.helpful}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

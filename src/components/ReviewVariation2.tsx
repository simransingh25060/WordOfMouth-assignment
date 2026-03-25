import { reviews } from '../data/reviewsData';
import StarRating from './StarRating';
import ReviewImage from './ReviewImage';
import { motion } from 'framer-motion';
import { Heart, CheckCircle, MapPin } from 'lucide-react';

export default function ReviewVariation2() {
  const featured = reviews[0];

  return (
    <section className="bg-white py-24 px-4 texture-bg">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-20">
          <p className="font-body text-[11px] font-bold text-stone-400 tracking-[0.3em] uppercase mb-3">
            — Testimonials —
          </p>
          <h2 className="font-display text-5xl md:text-7xl text-stone-900 leading-none">
            Voices of trust
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-stone-900 rounded-2xl p-10 md:p-14 mb-20 relative overflow-hidden"
        >
          <div className="absolute top-6 right-10 font-editorial text-[160px] text-white/4 leading-none select-none">"</div>

          <div className="flex flex-col md:flex-row gap-10 items-start relative z-10">
            {featured.images && featured.images.length > 0 && (
              <div className="md:w-1/3 shrink-0 rounded-xl overflow-hidden">
                <ReviewImage src={featured.images[0]} alt="Featured" className="aspect-4/5" />
              </div>
            )}
            <div className={featured.images && featured.images.length > 0 ? 'md:w-2/3' : 'w-full'}>
              <StarRating rating={featured.rating} size={18} color="#d97706" />
              <blockquote className="font-editorial text-2xl md:text-3xl text-white/90 italic leading-relaxed mt-6">
                "{featured.comment}"
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <img src={featured.avatar} alt={featured.name} className="w-12 h-12 rounded-full object-cover border border-white/20" />
                <div>
                  <h4 className="font-body font-bold text-white text-sm">{featured.name}</h4>
                  <div className="flex items-center gap-2 text-white/40 text-xs font-body mt-0.5">
                    <MapPin size={11} />{featured.location}
                    <span className="text-emerald-400 flex items-center gap-1 ml-2"><CheckCircle size={11} /> Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="space-y-0">
          {reviews.slice(1, 10).map((review) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-6 py-8 border-b border-stone-100 group"
            >
              <div className="sm:w-48 shrink-0 flex sm:flex-col items-center sm:items-start gap-3">
                <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="font-body font-bold text-stone-900 text-[13px]">{review.name}</h4>
                  <p className="text-[11px] text-stone-400 font-body">{review.location}</p>
                  {review.verified && (
                    <span className="text-[10px] font-body font-bold text-emerald-700 tracking-wide uppercase mt-1 inline-block">Verified Buyer</span>
                  )}
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <StarRating rating={review.rating} size={14} color="#d97706" />
                  <span className="text-[11px] text-stone-300 font-body">{new Date(review.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <p className="text-stone-600 font-body text-[14.5px] leading-[1.75]">{review.comment}</p>

                {review.images && review.images.length > 0 && (
                  <div className="mt-4 w-32 h-24 rounded-lg overflow-hidden border border-stone-100">
                    <ReviewImage src={review.images[0]} alt="Customer photo" className="h-full" />
                  </div>
                )}

                <button className="mt-4 flex items-center gap-1.5 text-stone-300 hover:text-stone-600 transition-colors text-xs font-body">
                  <Heart size={13} strokeWidth={1.5} /> Helpful ({review.helpful})
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

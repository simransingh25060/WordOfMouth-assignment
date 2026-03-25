import { useState } from 'react';
import { reviews, liveStats } from '../data/reviewsData';
import StarRating from './StarRating';
import ReviewImage from './ReviewImage';
import { motion } from 'framer-motion';
import { ThumbsUp, CheckCircle, ArrowUpRight } from 'lucide-react';

export default function ReviewVariation1() {
  const [filter, setFilter] = useState('All');
  const filters = ['All', '5 Stars', '4 Stars', 'With Photos'];

  const filtered = reviews.filter(r => {
    if (filter === '5 Stars') return r.rating === 5;
    if (filter === '4 Stars') return r.rating === 4;
    if (filter === 'With Photos') return r.images && r.images.length > 0;
    return true;
  });

  return (
    <section className="bg-[#f8f6f1] py-24 px-4 texture-bg">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <p className="font-body text-[11px] font-bold text-stone-400 tracking-[0.3em] uppercase mb-3">Customer Reviews</p>
            <h2 className="font-display text-5xl md:text-6xl text-stone-900 leading-[1.05]">
              What they say<span className="text-emerald-700">.</span>
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="font-display text-4xl text-stone-900">{liveStats.averageRating}</div>
              <div className="flex items-center gap-1 mt-1">
                <StarRating rating={5} size={14} color="#d97706" />
                <span className="text-xs text-stone-400 font-body ml-1">{liveStats.totalReviews} reviews</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-6 mb-12 border-b border-stone-200 pb-4 overflow-x-auto">
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`font-body text-sm font-medium pb-2 transition-all whitespace-nowrap ${filter === f ? 'text-stone-900 border-b-2 border-stone-900' : 'text-stone-400 hover:text-stone-600'}`}>
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.slice(0, 10).map((review) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-xl p-7 border border-stone-200/60 hover:border-stone-300 transition-colors group"
            >
              {review.images && review.images.length > 0 && (
                <div className="mb-6 rounded-lg overflow-hidden -mx-1 -mt-1">
                  <ReviewImage src={review.images[0]} alt="Customer result" className="h-52 group-hover:scale-[1.02] transition-transform duration-700" />
                </div>
              )}

              <div className="flex justify-between items-start mb-4">
                <StarRating rating={review.rating} size={15} color="#d97706" />
                {review.verified && (
                  <span className="flex items-center gap-1 text-[10px] font-body font-bold text-emerald-700 tracking-wide uppercase">
                    <CheckCircle size={11} strokeWidth={2.5} /> Verified
                  </span>
                )}
              </div>

              <p className="text-stone-600 font-body text-[14.5px] leading-[1.7] mb-6">{review.comment}</p>

              <div className="flex items-center justify-between pt-5 border-t border-stone-100">
                <div className="flex items-center gap-3">
                  <img src={review.avatar} alt={review.name} className="w-9 h-9 rounded-full object-cover" />
                  <div>
                    <h4 className="font-body font-bold text-stone-900 text-[13px]">{review.name}</h4>
                    <span className="text-stone-400 text-[11px] font-body">{review.location}</span>
                  </div>
                </div>
                <button className="text-stone-300 hover:text-stone-600 transition-colors">
                  <ThumbsUp size={15} strokeWidth={1.5} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-14">
          <button className="font-body font-bold text-sm text-stone-900 tracking-widest uppercase border-b-2 border-stone-900 pb-1 hover:text-stone-600 hover:border-stone-600 transition-colors inline-flex items-center gap-2">
            View all reviews <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}

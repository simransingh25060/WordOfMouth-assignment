import { useState } from 'react';
import { reviews, liveStats } from '../data/reviewsData';
import StarRating from './StarRating';
import ReviewImage from './ReviewImage';
import { motion } from 'framer-motion';
import { CheckCircle, Heart, MessageCircle } from 'lucide-react';

export default function ReviewVariation3() {
  const [filter, setFilter] = useState('All');
  const filters = ['All', '5 Stars', '4 Stars', 'Photos Only', 'Verified'];

  const filtered = reviews.filter(r => {
    if (filter === '5 Stars') return r.rating === 5;
    if (filter === '4 Stars') return r.rating === 4;
    if (filter === 'Photos Only') return r.images && r.images.length > 0;
    if (filter === 'Verified') return r.verified;
    return true;
  });

  const accents = [
    'border-t-amber-500', 'border-t-stone-800', 'border-t-emerald-600',
    'border-t-rose-400', 'border-t-sky-500', 'border-t-violet-500',
    'border-t-orange-500', 'border-t-teal-500',
  ];

  return (
    <section className="bg-[#f5f3ee] py-24 px-4 min-h-screen texture-bg">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-14">
          <div>
            <p className="font-body text-[11px] font-bold text-stone-400 tracking-[0.3em] uppercase mb-3">Social Proof</p>
            <h2 className="font-display text-5xl md:text-6xl text-stone-900 leading-[1.05]">Community Wall<span className="text-emerald-700">.</span></h2>
          </div>

          <div className="flex gap-6">
            <div className="text-center">
              <div className="font-display text-3xl text-stone-900">{liveStats.averageRating}</div>
              <div className="font-body text-[10px] text-stone-400 tracking-widest uppercase mt-1">Avg Rating</div>
            </div>
            <div className="w-px bg-stone-200"></div>
            <div className="text-center">
              <div className="font-display text-3xl text-stone-900">{liveStats.totalReviews}</div>
              <div className="font-body text-[10px] text-stone-400 tracking-widest uppercase mt-1">Reviews</div>
            </div>
            <div className="w-px bg-stone-200"></div>
            <div className="text-center">
              <div className="font-display text-3xl text-stone-900">{liveStats.recommendationRate}%</div>
              <div className="font-body text-[10px] text-stone-400 tracking-widest uppercase mt-1">Recommend</div>
            </div>
          </div>
        </div>

        <div className="flex gap-6 mb-10 border-b border-stone-200/60 pb-4 overflow-x-auto">
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`font-body text-sm font-medium pb-1 transition-all whitespace-nowrap ${filter === f ? 'text-stone-900 border-b-2 border-stone-900' : 'text-stone-400 hover:text-stone-600'}`}>
              {f}
            </button>
          ))}
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.slice(0, 15).map((review, i) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className={`break-inside-avoid bg-white rounded-xl border border-stone-200/60 ${accents[i % accents.length]} border-t-[3px] hover:shadow-lg transition-all duration-300 overflow-hidden group`}
            >
              {review.images && review.images.length > 0 && (
                <div className="overflow-hidden">
                  <ReviewImage src={review.images[0]} alt="Review" className={`${i % 3 === 0 ? 'h-56' : 'h-40'} group-hover:scale-[1.03] transition-transform duration-700`} />
                </div>
              )}

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <StarRating rating={review.rating} size={13} color="#d97706" />
                  {review.verified && (
                    <CheckCircle size={14} className="text-emerald-600" strokeWidth={2.5} />
                  )}
                </div>

                <p className="text-stone-600 font-body text-[13.5px] leading-[1.7] mb-5">{review.comment}</p>

                <div className="flex items-center gap-3 mb-4">
                  <img src={review.avatar} alt={review.name} className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <h4 className="font-body font-bold text-stone-900 text-[12px]">{review.name}</h4>
                    <span className="text-stone-400 text-[10px] font-body">{review.location} · {new Date(review.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                  </div>
                </div>

                <div className="flex items-center gap-5 pt-4 border-t border-stone-100">
                  <button className="flex items-center gap-1.5 text-stone-300 hover:text-rose-500 transition-colors text-xs font-body font-medium">
                    <Heart size={13} /> {review.helpful}
                  </button>
                  <button className="flex items-center gap-1.5 text-stone-300 hover:text-stone-600 transition-colors text-xs font-body font-medium">
                    <MessageCircle size={13} /> Reply
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

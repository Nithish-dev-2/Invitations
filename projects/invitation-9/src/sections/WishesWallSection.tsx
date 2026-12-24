import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareHeart, Heart, Send, Sparkles } from 'lucide-react';
import { WishItem, INITIAL_WISHES } from '../data/invitationData';

export const WishesWallSection: React.FC<{
  wishes: WishItem[];
  onAddWish: (name: string, msg: string) => void;
}> = ({ wishes, onAddWish }) => {
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [likesCount, setLikesCount] = useState<Record<string, number>>(() => {
    const map: Record<string, number> = {};
    wishes.forEach((w) => {
      map[w.id] = w.likes;
    });
    return map;
  });

  const [authorName, setAuthorName] = useState('');
  const [message, setMessage] = useState('');

  const handleLike = (id: string) => {
    if (likedIds[id]) return;
    setLikedIds((prev) => ({ ...prev, [id]: true }));
    setLikesCount((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const handlePostWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !message.trim()) return;
    onAddWish(authorName.trim(), message.trim());
    setAuthorName('');
    setMessage('');
  };

  return (
    <section className="relative w-full px-4 sm:px-6 py-12 bg-[#0C1913] text-[#FAF6EF]">
      <div className="max-w-xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#132C22] border border-[#D4AF37]/40 text-[#F3E5AB] text-[10px] uppercase tracking-[0.2em] font-semibold mb-2">
            <MessageSquareHeart className="w-3.5 h-3.5" />
            <span>Guestbook &amp; Well Wishes</span>
          </div>

          <h2 className="font-cinzel text-2xl sm:text-3xl text-gold-gradient font-light">
            Inaugural Blessings
          </h2>
          <p className="text-xs text-[#A8BEB2] mt-1 font-light">
            Heartfelt congratulations from our beloved patrons and friends
          </p>
        </div>

        {/* Wishes List */}
        <div className="space-y-3.5">
          <AnimatePresence initial={false}>
            {wishes.map((item) => {
              const isLiked = likedIds[item.id];
              const count = likesCount[item.id] !== undefined ? likesCount[item.id] : item.likes;

              return (
                <motion.div
                  key={item.id}
                  className="bg-[#12281F] rounded-xl p-4 border border-[#D4AF37]/25 shadow-md flex flex-col justify-between"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <div>
                        <span className="font-cinzel text-xs font-bold text-[#F3E5AB] tracking-wide">
                          {item.name}
                        </span>
                        <span className="text-[10px] text-[#7E9689] ml-2">
                          • {item.relation}
                        </span>
                      </div>
                      <span className="text-[9.5px] text-[#60776B]">{item.timeAgo}</span>
                    </div>

                    <p className="text-xs sm:text-[13px] font-cormorant italic text-[#D8E8DF] leading-relaxed">
                      &ldquo;{item.message}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center justify-end mt-3 pt-2 border-t border-[#1C3B2F]">
                    <button
                      onClick={() => handleLike(item.id)}
                      className={`inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                        isLiked
                          ? 'bg-rose-950/60 text-rose-300 border border-rose-500/40'
                          : 'bg-[#0E2018] text-[#A8BEB2] hover:text-[#FAF6EF]'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-400 text-rose-400' : ''}`}
                      />
                      <span>{count} Blessings</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Quick Leave a Blessing Form */}
        <div className="mt-8 bg-[#10241B] rounded-2xl p-5 border border-[#D4AF37]/30 shadow-lg">
          <h3 className="font-cinzel text-xs uppercase tracking-widest text-[#F3E5AB] font-bold mb-3 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Send a Blessing or Congratulatory Note</span>
          </h3>

          <form onSubmit={handlePostWish} className="space-y-3">
            <input
              type="text"
              required
              placeholder="Your Name (e.g. Datin Serena &amp; Family)"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#081510] border border-[#234537] text-xs text-[#FAF6EF] placeholder-[#60776B] focus:outline-none focus:border-[#D4AF37]"
            />

            <textarea
              rows={2}
              required
              placeholder="Write your celebratory wishes for Maison Étoile..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#081510] border border-[#234537] text-xs text-[#FAF6EF] placeholder-[#60776B] focus:outline-none focus:border-[#D4AF37]"
            />

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#B38D33] text-[#0A1E18] font-cinzel text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer"
            >
              <Send className="w-3 h-3" />
              <span>Post Congratulations</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

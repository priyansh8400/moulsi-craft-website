import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductsContext';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export const Categories: React.FC = () => {
  const { products } = useProducts();

  const categoriesList = [
    {
      name: 'Clips',
      description: 'Charming, hand-knitted and crocheted hair clips. Floral and animal motifs made with soft milk cotton yarn, gentle on hair.',
      emoji: '🌸',
      color: 'bg-[#FFF0F2] border-[#F9C7CD]/20 text-[#9A4E5A]',
      accentBg: 'bg-[#FFF0F2]/50'
    },
    {
      name: 'Clutchers',
      description: 'Sturdy, claw clutchers adorned with manually embedded faux pearls, resins, and acrylic details. Comfortable hold for all hair types.',
      emoji: '🎀',
      color: 'bg-[#FAF6EE] border-[#8E7C74]/20 text-[#5A4E48]',
      accentBg: 'bg-[#FAF6EE]/50'
    },
    {
      name: 'Flowers',
      description: 'Eternal crochet bouquets. Stems of roses, tulips, and lavenders tied with jute. The perfect handcrafted gift that never fades.',
      emoji: '💐',
      color: 'bg-[#E2ECE9] border-[#4A6B5D]/20 text-[#4A6B5D]',
      accentBg: 'bg-[#E2ECE9]/50'
    },
    {
      name: 'Lippan Art',
      description: 'Traditional Gujarati mud-mirror relief art panels. Hand-molded ceramic clay designs studded with sparkling round and diamond glass mirrors.',
      emoji: '✨',
      color: 'bg-[#FFF0F2] border-[#F9C7CD]/20 text-[#9A4E5A]',
      accentBg: 'bg-[#FFF0F2]/50'
    },
    {
      name: 'Keychains',
      description: 'Miniature crochet marvels. Stuffed cherry bundles, tiny boba tea cups, and personalized initial letter tags for keys or backpacks.',
      emoji: '🔑',
      color: 'bg-[#FAF6EE] border-[#8E7C74]/20 text-[#5A4E48]',
      accentBg: 'bg-[#FAF6EE]/50'
    },
    {
      name: 'Dancing Flower Pots',
      description: 'Spring-mounted car dashboard accessories and study buddy plants. Watch them sway and dance with vibrations and movement.',
      emoji: '🪴',
      color: 'bg-[#E2ECE9] border-[#4A6B5D]/20 text-[#4A6B5D]',
      accentBg: 'bg-[#E2ECE9]/50'
    },
    {
      name: 'Hairbands',
      description: 'Luxury velvet knot headbands and padded natural linen headbands featuring detailed wild daisy floral embroideries.',
      emoji: '👑',
      color: 'bg-[#FFF0F2] border-[#F9C7CD]/20 text-[#9A4E5A]',
      accentBg: 'bg-[#FFF0F2]/50'
    },
    {
      name: 'Lamps',
      description: 'Dreamy glowing glass domes and clay lily structures. Beautiful warm LED ambient lights that create a cozy fairy-tale bedroom atmosphere.',
      emoji: '💡',
      color: 'bg-[#FAF6EE] border-[#8E7C74]/20 text-[#5A4E48]',
      accentBg: 'bg-[#FAF6EE]/50'
    },
    {
      name: 'Other Products',
      description: 'Meticulously crafted pinewood coasters, boho macrame yarn wall hangings, and embroidered canvas bookmarks for bookworms.',
      emoji: '🧶',
      color: 'bg-[#E2ECE9] border-[#4A6B5D]/20 text-[#4A6B5D]',
      accentBg: 'bg-[#E2ECE9]/50'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header text */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8E7C74] flex items-center justify-center gap-1.5">
          <Sparkles size={11} className="text-[#9A4E5A]" /> Craft Categories
        </span>
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#3B2F2F] mt-2 animate-fade-in">
          Handmade Collections
        </h2>
        <p className="text-xs text-[#8E7C74] mt-2 max-w-sm mx-auto leading-relaxed">
          Browse through our collections of lovingly crafted items, curated into dedicated categories for easier selection.
        </p>
        <div className="w-12 h-1 bg-[#F9C7CD] mx-auto mt-4 rounded-full" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categoriesList.map((cat, idx) => {
          const count = products.filter((p) => p.category.toLowerCase() === cat.name.toLowerCase()).length;
          
          return (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className={`border p-6 rounded-[2rem] flex flex-col justify-between h-[230px] shadow-soft ${cat.color} hover:shadow-premium transition-shadow group`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-2xl shadow-sm">
                    {cat.emoji}
                  </div>
                  <span className="text-[10px] tracking-wider font-extrabold uppercase bg-white px-3 py-1 rounded-full border border-current/10">
                    {count} items
                  </span>
                </div>
                
                <div>
                  <h3 className="text-lg font-bold font-serif text-[#3B2F2F]">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#8E7C74] mt-1.5 leading-relaxed line-clamp-3">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <Link
                  to={`/shop?category=${encodeURIComponent(cat.name)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9A4E5A] group-hover:underline"
                >
                  Browse Collection
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

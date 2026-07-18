import React from 'react';
import { Heart, Sprout, Award, HelpCircle } from 'lucide-react';
import { useProducts } from '../../context/ProductsContext';

export const About: React.FC = () => {
  const { constants } = useProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* 1. Brand Hero Intro */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[10px] tracking-[0.2em] font-extrabold text-[#9A4E5A] uppercase bg-[#FFF0F2] px-3.5 py-1.5 rounded-full border border-[#F9C7CD]/45">
          Our Brand Roots
        </span>
        <h2 className="text-4xl md:text-5xl font-black font-serif text-[#3B2F2F] tracking-tight leading-tight">
          Where Yarn and Clay Weave Stories
        </h2>
        <p className="text-sm md:text-base text-[#8E7C74] leading-relaxed max-w-2xl mx-auto">
          {constants.aboutStory}
        </p>
        <div className="w-12 h-1 bg-[#F9C7CD] mx-auto mt-6 rounded-full" />
      </section>

      {/* 2. Visual Story Segment */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <h3 className="text-2xl font-serif font-black text-[#3B2F2F]">
            Handmade with Devotion, Shared with Pride
          </h3>
          <p className="text-sm text-[#5A4E48] leading-relaxed">
            In a fast-paced world dominated by synthetic mass production, we invite you to halt and appreciate the beauty of slow crafting. Each loop of yarn in our clips, each mirror embedded on our clay boards, and each petal of our dome lamps represents human focus, patience, and warmth.
          </p>
          <p className="text-sm text-[#5A4E48] leading-relaxed">
            We collaborate with local women artisans, providing them with fair wages and flexible hours, enabling them to support their families while pursuing their creative passion. When you purchase from {constants.brandName}, you bring home a piece of someone's heart.
          </p>
        </div>

        {/* Dummy Visual container */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-md h-[280px] bg-gradient-to-tr from-[#FFF0F2] via-[#FAF6EE] to-[#E2ECE9] rounded-[2.5rem] border border-[#F9C7CD]/30 p-8 flex flex-col justify-between shadow-premium relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-[#E2ECE9]/50 filter blur-xl" />
            <span className="text-3xl">🧶</span>
            <div className="space-y-2 relative z-10">
              <h4 className="font-serif font-bold text-lg text-[#3B2F2F]">Slow Crafting Movement</h4>
              <p className="text-xs text-[#8E7C74] leading-relaxed">
                "Slow fashion isn't about buying less, it is about appreciating the hands that made it."
              </p>
            </div>
            <span className="text-right text-xs font-bold text-[#9A4E5A] tracking-wider uppercase">— The {constants.brandName} Philosophy</span>
          </div>
        </div>
      </section>

      {/* 3. Mission, Vision, and Values */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-[#FAF6EE] border border-[#F9C7CD]/20 p-8 rounded-[2rem] shadow-soft space-y-4">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#9A4E5A] shadow-sm">
            <Heart size={20} className="fill-[#9A4E5A]" />
          </div>
          <h4 className="text-lg font-bold font-serif text-[#3B2F2F]">Our Mission</h4>
          <p className="text-xs text-[#8E7C74] leading-relaxed">
            {constants.aboutMission}
          </p>
        </div>

        <div className="bg-[#FAF6EE] border border-[#F9C7CD]/20 p-8 rounded-[2rem] shadow-soft space-y-4">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#4A6B5D] shadow-sm">
            <Sprout size={20} />
          </div>
          <h4 className="text-lg font-bold font-serif text-[#3B2F2F]">Our Vision</h4>
          <p className="text-xs text-[#8E7C74] leading-relaxed">
            {constants.aboutVision}
          </p>
        </div>

        <div className="bg-[#FAF6EE] border border-[#F9C7CD]/20 p-8 rounded-[2rem] shadow-soft space-y-4">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#5A4E48] shadow-sm">
            <Award size={20} />
          </div>
          <h4 className="text-lg font-bold font-serif text-[#3B2F2F]">Our Core Values</h4>
          <p className="text-xs text-[#8E7C74] leading-relaxed">
            {constants.aboutValues}
          </p>
        </div>
      </section>

      {/* 4. The Handcrafting Process */}
      <section className="bg-[#E2ECE9]/40 rounded-[2.5rem] border border-[#F9C7CD]/10 p-8 md:p-12">
        <div className="text-center max-w-md mx-auto mb-12">
          <span className="text-[10px] tracking-wider uppercase font-bold text-[#4A6B5D]">Visual Walkthrough</span>
          <h3 className="text-2xl md:text-3xl font-serif font-black text-[#3B2F2F] mt-1">Our Handmade Process</h3>
          <div className="w-10 h-0.5 bg-[#4A6B5D]/40 mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {constants.handmadeProcess.map((step, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-[#F9C7CD]/10 shadow-sm relative">
              <span className="absolute -top-4 -left-2 w-8 h-8 rounded-full bg-[#9A4E5A] text-white flex items-center justify-center text-xs font-bold font-serif">
                {idx + 1}
              </span>
              <h4 className="font-bold text-sm text-[#3B2F2F] mb-2 pt-2">{step.title}</h4>
              <p className="text-xs text-[#8E7C74] leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

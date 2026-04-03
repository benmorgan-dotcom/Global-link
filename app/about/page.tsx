'use client';

import React from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import { ShieldCheck, Zap, Users, Ship, Plane, Truck, Globe, BarChart3, Headphones, Star, Play, Quote } from 'lucide-react';

export default function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0">
      <PageHeader 
        title={t.nav.about} 
        subtitle={t.about.title}
        breadcrumb={[{ label: t.nav.about, href: '/about' }]}
      />

      <main>
        {/* Mission & Vision Section */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#f57400] leading-[1.1] mb-8 tracking-tight whitespace-pre-line uppercase">
                {t.about.title}
              </h2>
              <p className="text-gray-500 text-lg sm:text-xl leading-relaxed mb-12 max-w-xl">
                {t.about.desc}
              </p>

              <div className="grid sm:grid-cols-2 gap-12 mb-12">
                <div className="flex flex-col gap-6">
                  <div className="w-16 h-16 rounded-3xl bg-[#50b1d1]/10 flex items-center justify-center text-[#50b1d1] shrink-0">
                    <Globe className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#1A1A1A] mb-3 uppercase tracking-tight">{t.about.worldwide}</h4>
                    <p className="text-base text-gray-500 leading-relaxed">{t.about.worldwideDesc}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-6">
                  <div className="w-16 h-16 rounded-3xl bg-[#f57400]/10 flex items-center justify-center text-[#f57400] shrink-0">
                    <Headphones className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#1A1A1A] mb-3 uppercase tracking-tight">{t.about.support}</h4>
                    <p className="text-base text-gray-500 leading-relaxed">{t.about.supportDesc}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Visuals */}
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full aspect-[4/5] sm:aspect-square lg:aspect-auto lg:h-[700px]"
            >
              {/* Top Left Image (Airplane) */}
              <div className="absolute top-0 left-0 w-[70%] sm:w-[65%] h-[50%] sm:h-[55%] rounded-[32px] sm:rounded-[40px] overflow-hidden shadow-2xl z-10">
                <Image src="https://i.ibb.co/CKmvPvSs/14633736-10154053013272057-5981245331551133687-o.webp" alt="About Us Image 1" fill className="object-cover" referrerPolicy="no-referrer" />
              </div>

              {/* Top Right Card (Stats) */}
              <div className="absolute top-4 right-0 w-[45%] bg-[#f57400] rounded-[32px] p-8 text-white shadow-2xl z-20 flex flex-col justify-between min-h-[250px]">
                <div className="flex -space-x-3 mb-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="relative w-12 h-12 rounded-full border-2 border-[#f57400] overflow-hidden bg-white">
                      <Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="User" fill className="object-cover" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <div className="mb-6">
                  <div className="flex text-white mb-2">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-xs font-medium opacity-90">Clients 5.0 (3,447 Reviews)</p>
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-5xl font-black leading-none">40+</span>
                  <span className="text-sm font-medium leading-tight opacity-90 max-w-[80px]">Years Of Experience</span>
                </div>
              </div>

              {/* Bottom Image (Train/Cargo) */}
              <div className="absolute bottom-0 right-0 w-[85%] h-[60%] rounded-[40px] overflow-hidden shadow-2xl z-0">
                <Image src="https://i.ibb.co/PZfR9b15/17620298-10154476899877057-2364112376150619627-o.webp" alt="About Us Image 2" fill className="object-cover" referrerPolicy="no-referrer" />
              </div>

              {/* Overlapping Circular Badge */}
              <div className="absolute bottom-[20%] left-[5%] w-44 h-44 bg-[#f57400] rounded-full z-30 flex items-center justify-center shadow-2xl border-4 border-white">
                <div className="absolute inset-2 animate-[spin_15s_linear_infinite]">
                  <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                    <path id="curve" d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                    <text className="text-[9px] font-bold fill-white tracking-widest uppercase">
                      <textPath href="#curve" startOffset="0%">
                        Top Company Working Proudly Since 2000 • Top Company Working Proudly Since 2000 • 
                      </textPath>
                    </text>
                  </svg>
                </div>
                <div className="w-24 h-24 bg-[#1A1A1A] rounded-full flex items-center justify-center z-10">
                  <Plane className="w-10 h-10 text-white -rotate-45" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Statistics Section (Reused from Home) */}
        <section className="w-full bg-[#F57400] py-24 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { number: "500+", label: t.stats.projects },
                { number: "350+", label: t.stats.clients },
                { number: "15+", label: t.stats.experience },
                { number: "24/7", label: t.stats.support },
              ].map((stat, i) => (
                <div 
                  key={i} 
                  className="border border-white/20 rounded-[40px] p-12 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors"
                >
                  <span className="text-white text-5xl md:text-7xl font-black mb-4 tracking-tighter">{stat.number}</span>
                  <span className="text-white text-lg md:text-xl whitespace-pre-line font-bold leading-snug uppercase tracking-widest">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section Placeholder */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-[#f57400] font-bold tracking-widest uppercase text-sm mb-4 block">Our Leadership</span>
              <h2 className="text-4xl md:text-6xl font-black text-[#1A1A1A] tracking-tight mb-6 uppercase">
                The Minds Behind GBL
              </h2>
              <p className="text-gray-500 text-lg">
                Our team of industry experts is dedicated to revolutionizing the logistics landscape through innovation and unwavering commitment.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
              {[
                { name: "Abe Alsawi", role: "Co-Founder", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" },
                { name: "Sarah Johnson", role: "Operations Director", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop" },
                { name: "Michael Chen", role: "Logistics Strategist", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop" }
              ].map((member, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden mb-6 shadow-xl">
                    <Image src={member.image} alt={member.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <h4 className="text-2xl font-bold text-[#1A1A1A] mb-1">{member.name}</h4>
                  <p className="text-[#f57400] font-bold uppercase tracking-widest text-xs">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

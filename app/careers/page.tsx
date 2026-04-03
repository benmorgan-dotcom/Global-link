'use client';

import React from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import { Briefcase, MapPin, Clock, ArrowRight, ChevronRight, Globe, Users, Zap, ShieldCheck } from 'lucide-react';

export default function CareersPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0">
      <PageHeader 
        title={t.nav.careers} 
        subtitle="Join our global team and help shape the future of logistics."
        breadcrumb={[{ label: t.nav.careers, href: '/careers' }]}
      />

      <main>
        {/* Why Join Us Section */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[#f57400] font-bold tracking-widest uppercase text-sm mb-4 block">Work With Us</span>
            <h2 className="text-4xl md:text-6xl font-black text-[#1A1A1A] tracking-tight mb-6 uppercase">
              Why Join Global Business Link?
            </h2>
            <p className="text-gray-500 text-lg">
              We are more than just a logistics company. We are a team of innovators, problem-solvers, and global thinkers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Globe, title: "Global Impact", desc: "Work on projects that span continents and impact millions of lives every day." },
              { icon: Users, title: "Diverse Culture", desc: "Join a team that values diversity, inclusion, and the unique perspectives of every individual." },
              { icon: Zap, title: "Innovation First", desc: "We embrace new technologies and encourage creative thinking to solve complex challenges." }
            ].map((benefit, i) => (
              <div key={i} className="bg-gray-50 rounded-[40px] p-12 border border-gray-100 hover:shadow-2xl transition-all duration-500 text-center flex flex-col items-center">
                <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mb-8 text-[#f57400]">
                  <benefit.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-tight">{benefit.title}</h3>
                <p className="text-gray-500 leading-relaxed max-w-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Open Positions Section */}
        <section className="py-24 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-2xl">
                <span className="text-[#f57400] font-bold tracking-widest uppercase text-sm mb-4 block">Open Positions</span>
                <h2 className="text-4xl md:text-6xl font-black text-[#1A1A1A] tracking-tight uppercase">
                  Find Your Next Role
                </h2>
              </div>
              <div className="flex gap-4">
                <button className="bg-white border border-gray-200 text-[#1A1A1A] px-8 py-4 rounded-full font-bold text-sm hover:bg-gray-50 transition-all shadow-sm uppercase tracking-widest">
                  All Locations
                </button>
                <button className="bg-white border border-gray-200 text-[#1A1A1A] px-8 py-4 rounded-full font-bold text-sm hover:bg-gray-50 transition-all shadow-sm uppercase tracking-widest">
                  All Departments
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {[
                { title: "Logistics Coordinator", location: "San Francisco, CA", type: "Full-time", dept: "Operations" },
                { title: "Warehouse Manager", location: "Houston, TX", type: "Full-time", dept: "Logistics" },
                { title: "Supply Chain Analyst", location: "Remote", type: "Full-time", dept: "Strategy" },
                { title: "Customer Success Lead", location: "New York, NY", type: "Full-time", dept: "Support" },
                { title: "Software Engineer", location: "San Francisco, CA", type: "Full-time", dept: "Technology" }
              ].map((job, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-white rounded-[40px] p-8 sm:p-10 border border-gray-100 hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row justify-between items-center gap-8"
                >
                  <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                    <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-[#f57400] shrink-0">
                      <Briefcase className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-[#1A1A1A] mb-2 group-hover:text-[#f57400] transition-colors uppercase tracking-tight">{job.title}</h3>
                      <div className="flex flex-wrap justify-center md:justify-start items-center gap-6 text-sm text-gray-400 font-bold uppercase tracking-widest">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#f57400]" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#f57400]" />
                          <span>{job.type}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#f57400]" />
                          <span>{job.dept}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className="bg-gray-50 text-[#1A1A1A] px-10 py-5 rounded-full font-bold text-sm group-hover:bg-[#f57400] group-hover:text-white transition-all shadow-sm uppercase tracking-widest flex items-center gap-3">
                    Apply Now
                    <div className={`w-6 h-6 rounded-full bg-white/20 flex items-center justify-center ${t.dir === 'rtl' ? 'rotate-180' : ''}`}>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Culture Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative aspect-square rounded-[40px] overflow-hidden shadow-2xl"
              >
                <Image src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop" alt="Team Culture" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-12 left-12">
                  <p className="text-white text-3xl font-black uppercase tracking-tight leading-tight">
                    &quot;We don&apos;t just move cargo, we move the world forward.&quot;
                  </p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-[#f57400] font-bold tracking-widest uppercase text-sm mb-4 block">Our Culture</span>
                <h2 className="text-4xl md:text-6xl font-black text-[#1A1A1A] tracking-tight mb-8 uppercase">
                  A Place Where You Can Grow.
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed mb-10">
                  At Global Business Link, we believe in empowering our employees. We provide the tools, resources, and support you need to excel in your career and make a real difference in the world of logistics.
                </p>
                <ul className="space-y-6">
                  {[
                    { icon: ShieldCheck, title: "Health & Wellness", desc: "Comprehensive health insurance and wellness programs for you and your family." },
                    { icon: Zap, title: "Learning & Development", desc: "Continuous learning opportunities, workshops, and tuition reimbursement." },
                    { icon: Users, title: "Flexible Work", desc: "Hybrid and remote work options to help you maintain a healthy work-life balance." }
                  ].map((item, i) => (
                    <li key={i} className="flex gap-6">
                      <div className="w-12 h-12 bg-[#f57400]/10 rounded-2xl flex items-center justify-center text-[#f57400] shrink-0">
                        <item.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-[#1A1A1A] mb-1 uppercase tracking-tight">{item.title}</h4>
                        <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

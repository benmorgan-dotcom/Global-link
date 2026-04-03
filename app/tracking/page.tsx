'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import { Search, Package, MapPin, Clock, ArrowRight, ShieldCheck, Zap, Globe, BarChart3, Play } from 'lucide-react';

export default function TrackingPage() {
  const { lang, t } = useLanguage();
  const [trackingId, setTrackingId] = useState('');
  const [isTracking, setIsTracking] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId) return;
    setIsTracking(true);
    // Simulate tracking
    setTimeout(() => {
      // Logic for tracking result
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0">
      <PageHeader 
        title={t.nav.tracking} 
        subtitle="Track your shipments in real-time with our advanced tracking system."
        breadcrumb={[{ label: t.nav.tracking, href: '/tracking' }]}
      />

      <main>
        {/* Tracking Input Section */}
        <section className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[40px] shadow-2xl p-10 sm:p-16 border border-gray-100 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#f57400]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#50b1d1]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="relative z-10 text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A] mb-4 uppercase tracking-tight">Enter Tracking Number</h2>
              <p className="text-gray-500 text-lg">
                Enter your GBL tracking number below to see the current status of your shipment.
              </p>
            </div>

            <form onSubmit={handleTrack} className="relative z-10 max-w-2xl mx-auto">
              <div className="relative bg-gray-50 rounded-[32px] p-2 flex flex-col sm:flex-row items-center shadow-inner border border-gray-100">
                <div className="flex-1 flex items-center px-6 py-4 w-full">
                  <Package className="w-6 h-6 text-[#f57400] mr-4 shrink-0" />
                  <input 
                    type="text" 
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    placeholder="e.g. GBL-123456789" 
                    className="bg-transparent border-none w-full outline-none text-xl font-bold text-gray-900 placeholder:text-gray-300 uppercase tracking-widest"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full sm:w-auto bg-[#f57400] text-white px-10 py-5 rounded-[24px] font-black text-lg hover:bg-[#d96600] transition-all shadow-xl shadow-[#f57400]/20 flex items-center justify-center gap-3 group"
                >
                  {isTracking ? 'Tracking...' : 'Track Now'}
                  <ArrowRight className={`w-5 h-5 group-hover:translate-x-1 transition-transform ${t.dir === 'rtl' ? 'rotate-180' : ''}`} />
                </button>
              </div>
              <p className="text-center mt-6 text-xs text-gray-400 font-bold uppercase tracking-widest">
                By tracking your shipment, you agree to our Terms of Service and Privacy Policy.
              </p>
            </form>
          </div>
        </section>

        {/* Tracking Features Section */}
        <section className="py-24 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-12">
              {[
                { icon: Globe, title: "Real-Time Updates", desc: "Get instant updates on your shipment's location and estimated delivery time." },
                { icon: ShieldCheck, title: "Secure Data", desc: "Your tracking information is protected with industry-leading security protocols." },
                { icon: BarChart3, title: "Detailed History", desc: "View a complete history of your shipment's journey from origin to destination." }
              ].map((feature, i) => (
                <div key={i} className="bg-white rounded-[40px] p-12 border border-gray-100 hover:shadow-2xl transition-all duration-500 text-center flex flex-col items-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-3xl shadow-xl flex items-center justify-center mb-8 text-[#f57400]">
                    <feature.icon className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-tight">{feature.title}</h3>
                  <p className="text-gray-500 leading-relaxed max-w-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mobile App CTA Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#1A1A1A] rounded-[40px] p-10 sm:p-20 text-white flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden shadow-2xl">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#f57400]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#50b1d1]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

              <div className="flex-1 relative z-10">
                <span className="text-[#f57400] font-bold tracking-widest uppercase text-sm mb-4 block">Track on the Go</span>
                <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tight uppercase">
                  Download the GBL Mobile App.
                </h2>
                <p className="text-white/60 text-lg mb-12 max-w-xl">
                  Stay connected with your shipments anywhere, anytime. Get push notifications, manage your documents, and more.
                </p>
                <div className="flex flex-wrap gap-6">
                  <button className="bg-white text-[#1A1A1A] px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl flex items-center gap-3">
                    <Zap className="w-6 h-6 text-[#f57400]" />
                    App Store
                  </button>
                  <button className="bg-white text-[#1A1A1A] px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl flex items-center gap-3">
                    <Play className="w-6 h-6 text-[#f57400]" />
                    Google Play
                  </button>
                </div>
              </div>

              <div className="flex-1 relative z-10 w-full max-w-md aspect-[9/16] rounded-[40px] overflow-hidden shadow-2xl border-8 border-white/10">
                <Image src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop" alt="Mobile App" fill className="object-cover" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

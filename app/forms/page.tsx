'use client';

import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import { FileText, Download, ArrowRight, ShieldCheck, Zap, Globe, BarChart3, Search } from 'lucide-react';

export default function FormsPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0">
      <PageHeader 
        title={t.nav.forms} 
        subtitle="Download and submit the necessary documents for your shipments."
        breadcrumb={[{ label: t.nav.forms, href: '/forms' }]}
      />

      <main>
        {/* Search & Filter Section */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
            <div className="max-w-2xl w-full">
              <span className="text-[#f57400] font-bold tracking-widest uppercase text-sm mb-4 block">Document Center</span>
              <h2 className="text-4xl md:text-6xl font-black text-[#1A1A1A] tracking-tight uppercase">
                Find Your Forms
              </h2>
            </div>
            <div className="relative w-full max-w-md">
              <input type="text" className="w-full bg-gray-50 border-none px-8 py-5 rounded-full focus:ring-2 focus:ring-[#f57400] outline-none transition-all text-gray-900 shadow-inner" placeholder="Search forms..." />
              <Search className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Bill of Lading", category: "Shipping", size: "1.2 MB", type: "PDF" },
              { title: "Commercial Invoice", category: "Customs", size: "0.8 MB", type: "DOCX" },
              { title: "Packing List", category: "Shipping", size: "1.5 MB", type: "PDF" },
              { title: "Certificate of Origin", category: "Customs", size: "2.1 MB", type: "PDF" },
              { title: "Insurance Claim Form", category: "Support", size: "0.5 MB", type: "PDF" },
              { title: "Credit Application", category: "Finance", size: "1.1 MB", type: "PDF" }
            ].map((form, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-[40px] p-10 border border-gray-100 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="w-16 h-16 bg-gray-50 rounded-3xl shadow-xl flex items-center justify-center mb-8 text-[#f57400] group-hover:bg-[#f57400] group-hover:text-white transition-colors">
                    <FileText className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black text-[#1A1A1A] mb-2 uppercase tracking-tight">{form.title}</h3>
                  <div className="flex items-center gap-4 text-xs text-gray-400 font-bold uppercase tracking-widest mb-8">
                    <span className="text-[#f57400]">{form.category}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span>{form.size}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span>{form.type}</span>
                  </div>
                </div>
                <button className="bg-gray-50 text-[#1A1A1A] px-8 py-4 rounded-full font-bold text-sm group-hover:bg-[#1A1A1A] group-hover:text-white transition-all shadow-sm uppercase tracking-widest flex items-center justify-center gap-3">
                  Download
                  <Download className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Submission Section */}
        <section className="py-24 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#50b1d1] rounded-[40px] p-10 sm:p-20 text-white flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden shadow-2xl">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

              <div className="flex-1 relative z-10">
                <span className="text-white font-bold tracking-widest uppercase text-sm mb-4 block">Submit Documents</span>
                <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tight uppercase">
                  Ready to Send?
                </h2>
                <p className="text-white/80 text-lg mb-12 max-w-xl">
                  Upload your completed forms directly to our secure portal for faster processing.
                </p>
                <button className="bg-white text-[#50b1d1] px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-50 transition-all shadow-xl flex items-center gap-3 uppercase tracking-widest">
                  Open Portal
                  <ArrowRight className={`w-6 h-6 ${t.dir === 'rtl' ? 'rotate-180' : ''}`} />
                </button>
              </div>

              <div className="flex-1 relative z-10 grid grid-cols-2 gap-6 w-full">
                {[
                  { icon: ShieldCheck, title: "Secure Upload" },
                  { icon: Zap, title: "Fast Processing" },
                  { icon: Globe, title: "Global Access" },
                  { icon: BarChart3, title: "Status Tracking" }
                ].map((item, i) => (
                  <div key={i} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[32px] p-8 flex flex-col items-center text-center">
                    <item.icon className="w-10 h-10 mb-4" />
                    <h4 className="text-sm font-bold uppercase tracking-widest">{item.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

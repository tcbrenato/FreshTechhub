import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { CheckCircle, ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';
import { services } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Home() {
  usePageMeta(
    'FreshTech Solutions LLC | Cleaning & Restoration in Lanham, MD',
    'Professional cleaning and restoration services in Lanham, MD: carpet, house, wall, floor and car cleaning, interior design and pest control.',
    '/'
  );

  const [heroImageIndex, setHeroImageIndex] = useState(0);

  const heroImages = [
    '/hero1.png',
    '/hero2.png',
    '/hero3.png'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="overflow-x-hidden">

      {/* ─── 1. HERO ─── */}
      <section className="relative min-h-screen flex items-center bg-white pt-32 lg:pt-20">
        {/* Subtle dot pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: 'radial-gradient(#6b7280 1px, transparent 1px)', backgroundSize: '18px 18px' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-28 lg:py-20 lg:min-h-screen flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">

            {/* Left */}
            <div className="space-y-7">
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight">
                Elevate Your Space <br />
                <span className="text-[#0057B8]">To Perfection.</span>
              </h1>

              <p className="text-base md:text-lg text-gray-500 max-w-md leading-relaxed">
                The gold standard in professional cleaning. We don't just clean, we revitalize your environment.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-1">
                <Link
                  to="/contact"
                  onClick={scrollToTop}
                  className="inline-flex items-center justify-center gap-2 bg-[#0057B8] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#003d82] active:scale-95 transition-all shadow-lg shadow-blue-200 group"
                >
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/services"
                  onClick={scrollToTop}
                  className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 border-2 border-[#0057B8] px-8 py-4 rounded-xl font-bold hover:bg-[#0057B8] hover:text-white active:scale-95 transition-all"
                >
                  Our Services
                </Link>
              </div>
            </div>

            {/* Right – image */}
            <div className="relative hidden lg:flex justify-end">
              <div className="relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                {heroImages.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt="Premium cleaning service"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                      index === heroImageIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0057B8]/25 to-transparent" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 2. WHY CHOOSE US ─── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-xs font-bold text-[#0057B8] uppercase tracking-widest mb-3">Why FreshTech</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">The FreshTech Standard</h2>
            <div className="mt-5 h-1 w-16 bg-[#0057B8] mx-auto rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <ShieldCheck className="w-7 h-7" />, title: 'Professional Team', desc: 'Careful, reliable cleaners who treat your space with respect.' },
              { icon: <Clock className="w-7 h-7" />,       title: 'Always On Time',  desc: 'Precision scheduling because your time is valuable.' },
              { icon: <Award className="w-7 h-7" />,       title: 'Eco-Premium',     desc: 'High-end, sustainable products for a safer home.' },
              { icon: <CheckCircle className="w-7 h-7" />, title: 'Guaranteed',      desc: '100% satisfaction or we return at no cost.' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border-2 border-[#0057B8] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <div className="text-[#0057B8] mb-5 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                <h3 className="text-base font-bold text-[#0057B8] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. SERVICES PREVIEW ─── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-bold text-[#0057B8] uppercase tracking-widest mb-2">What we offer</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">World-Class Solutions</h2>
              <p className="mt-3 text-gray-500">Bespoke cleaning and restoration for the most demanding spaces.</p>
            </div>
            <Link
              to="/services"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#0057B8] font-bold border-b-2 border-[#0057B8] pb-0.5 hover:text-[#003d82] hover:border-[#003d82] transition-colors shrink-0"
            >
              Explore all services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service) => (
              <Link
                key={service.id}
                to="/services"
                onClick={scrollToTop}
                className="group block rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white text-xl font-bold mb-1">{service.name}</h3>
                    <p className="text-white/75 text-sm line-clamp-2 max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-300">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. FINAL CTA ─── */}
      <section className="relative py-28 bg-[#0057B8] overflow-hidden">
        {/* Decorative blobs */}
        <div aria-hidden="true" className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div aria-hidden="true" className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-900/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tighter leading-tight">
            Ready for a Fresh Start?
          </h2>
          <p className="text-lg md:text-xl text-blue-100 mb-10">
            Tell us about your space and get a free quote for a spotless, healthy environment.
          </p>
          <Link
            to="/contact"
            onClick={scrollToTop}
            className="inline-flex items-center gap-3 bg-white text-[#0057B8] px-10 py-5 rounded-full text-base font-bold hover:shadow-2xl hover:scale-105 active:scale-100 transition-all"
          >
            Start Your Transformation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

    </div>
  );
}
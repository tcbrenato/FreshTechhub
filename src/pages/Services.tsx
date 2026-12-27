import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, CheckCircle, ArrowRight } from 'lucide-react';
import { services, Service } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Services() {
  usePageMeta(
    'Our Services | FreshTech Solutions LLC',
    'Carpet cleaning and repair, house cleaning, wall and floor washing, car washing, interior design and pest control in Lanham, MD.',
    '/services'
  );

  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pt-20">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-[#0057B8] to-[#003d82] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Comprehensive cleaning and restoration solutions tailored to your needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-2 group cursor-pointer"
                onClick={() => setSelectedService(service)}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">{service.name}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  <button className="text-[#0057B8] font-semibold hover:text-[#003d82] inline-flex items-center">
                    View Details
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            We offer customized cleaning packages to meet your specific requirements
          </p>
          <Link
            to="/contact"
            onClick={scrollToTop}
            className="bg-[#FFD60A] text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-[#ffd000] transition-all hover:shadow-lg hover:scale-105 inline-flex items-center"
          >
            Request a Custom Quote
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Modal Overlay */}
      {selectedService && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image Header */}
            <div className="relative h-64 md:h-80">
              <img
                src={selectedService.image}
                alt={selectedService.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors shadow-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {selectedService.name}
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {selectedService.fullDescription}
              </p>

              <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Key Benefits
                </h3>
                <ul className="space-y-3">
                  {selectedService.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-[#0057B8] mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call to Action Button in Modal */}
              <Link
                to="/contact"
                onClick={() => {
                  setSelectedService(null);
                  scrollToTop();
                }}
                className="w-full bg-[#FFD60A] text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-[#ffd000] transition-all hover:shadow-lg inline-flex items-center justify-center"
              >
                Request this Service
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
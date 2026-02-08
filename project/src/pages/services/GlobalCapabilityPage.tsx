import React from 'react';
import { CheckCircle, Globe, Target, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const GlobalCapabilityPage: React.FC = () => {
  const benefits = [
    "Strategic innovation centers driving R&D and product development",
    "Specialized talent pools with deep domain expertise",
    "24/7 follow-the-sun operations for continuous delivery",
    "Cost optimization while maintaining enterprise quality standards",
    "Centers of excellence for emerging technologies and methodologies",
    "Scalable infrastructure that adapts to business growth"
  ];

  const services = [
    {
      title: "Innovation & R&D Centers",
      description: "Establish dedicated innovation hubs for emerging technologies, product development, and advanced research initiatives.",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Business Process Centers",
      description: "Deploy comprehensive BPO capabilities for finance, HR, procurement, and operational processes with full governance.",
      image: "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Analytics Centers of Excellence",
      description: "Build specialized centers for data science, business intelligence, and advanced analytics that serve enterprise-wide needs.",
      image: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Digital Experience Centers",
      description: "Establish customer experience hubs for omnichannel support, UX design, and customer intelligence operations.",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-32 mt-16 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-light text-slate-800 mb-6 leading-tight">
                Global Capability
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#164B7D] to-[#FFD93D]">
                  Centers (GCC)
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Build strategic global capability centers that function as innovation hubs, centers of excellence, and operational engines—delivering enterprise capabilities while optimizing costs.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <Globe className="w-5 h-5 mr-2" />
                  Build Your GCC
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="Global Capability Centers"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-slate-800 mb-6">
              Strategic Global Operations
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Establish enterprise capability centers that deliver innovation, operational excellence, and strategic value beyond traditional cost arbitrage.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Global Capability Centers represent the evolution from tactical offshoring to strategic global operations. Modern GCCs function as innovation engines, centers of excellence, and operational hubs that drive competitive advantage through specialized expertise, continuous innovation, and optimal resource deployment. Our GCC services help enterprises establish world-class centers that deliver measurable business value while maintaining enterprise standards for quality, security, and governance.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                We manage the complete GCC lifecycle: strategic planning and location analysis, legal entity setup and compliance, infrastructure deployment, talent acquisition and development, operational ramp-up, and ongoing center management. Our approach emphasizes building sustainable capabilities rather than transactional relationships—establishing centers that become integral to your enterprise architecture, participate in strategic planning, and drive continuous improvement across your organization.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Whether deploying innovation centers for R&D, analytics centers of excellence, digital experience hubs, or comprehensive business process operations, we deliver turnkey solutions that combine optimal locations, specialized talent, enterprise infrastructure, and proven operational frameworks. The result is global capabilities that accelerate innovation, optimize costs, and provide competitive differentiation in increasingly digital markets.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-8 h-8 bg-[#FFD93D] rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-[#164B7D]" />
                </div>
                <p className="font-light text-gray-700 leading-relaxed">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-slate-800 mb-6">
              Our GCC Services
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Strategic global capability centers designed to drive innovation and business transformation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-light text-slate-800 mb-4">{service.title}</h3>
                  <p className="font-light text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Partners */}
      <TrustedPartners />

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#164B7D]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-light mb-8">Establish Your Global Capability Center</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-300">
            Build strategic global operations that deliver innovation, operational excellence, and sustainable competitive advantage.
          </p>
          <Link to="/contact">
            <InteractiveButton size="large" variant="light">
              <Target className="w-5 h-5 mr-2" />
              Start Your GCC Journey
            </InteractiveButton>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default GlobalCapabilityPage;
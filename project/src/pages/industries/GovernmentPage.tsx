import React from 'react';
import { CheckCircle, Building, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const GovernmentPage: React.FC = () => {
  const benefits = [
    "FedRAMP-compliant AI infrastructure",
    "Predictive analytics for resource allocation",
    "Automated citizen service systems",
    "AI-powered infrastructure monitoring",
    "Intelligent document processing",
    "Real-time threat detection and response"
  ];

  const services = [
    {
      title: "Citizen Service AI",
      description: "Natural language processing systems that automate constituent inquiries, process applications, and deliver 24/7 government services.",
      image: "https://images.pexels.com/photos/8369688/pexels-photo-8369688.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Predictive Infrastructure",
      description: "AI-powered monitoring systems that predict maintenance needs, optimize resource allocation, and prevent infrastructure failures.",
      image: "https://images.pexels.com/photos/8850706/pexels-photo-8850706.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Policy Analytics Platform",
      description: "Machine learning models that analyze policy impact, forecast outcomes, and provide data-driven insights for decision makers.",
      image: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Security Intelligence",
      description: "AI systems that detect threats, analyze patterns, and protect government networks with real-time threat intelligence.",
      image: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-32 mt-16 bg-gradient-to-br from-slate-50 via-blue-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-light text-slate-800 mb-6 leading-tight">
                Government
                <span className="block text-[#164B7D] font-normal">
                  AI Infrastructure
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Deploy FedRAMP-compliant AI systems for citizen services, infrastructure monitoring, and data-driven policy decisions at federal, state, and local levels.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <Building className="w-5 h-5 mr-2" />
                  Deploy Government AI
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/8369688/pexels-photo-8369688.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="AI in Government"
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
              AI for Public Sector Excellence
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              FedRAMP-compliant AI systems that optimize citizen services, infrastructure, and policy decisions.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Government agencies require AI infrastructure that meets FedRAMP requirements while delivering measurable improvements in service delivery. AiNova-Edge deploys machine learning systems that automate constituent services, predict infrastructure maintenance needs, and provide data-driven policy insights.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Our AI platform processes citizen interactions, analyzes operational data, and monitors critical infrastructure in real-time. Agencies using our technology report 50% reduction in service request processing time and 35% improvement in resource allocation efficiency.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                From intelligent document processing for regulatory compliance to predictive analytics for emergency response, we deliver production-grade AI that integrates with existing systems while providing the security, transparency, and auditability required for government operations.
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
              AI Solutions for Government
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Production-ready AI systems engineered for government agencies requiring FedRAMP compliance.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Deploy Government AI Systems</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-200">
            Get FedRAMP-compliant AI that transforms citizen services and operational efficiency.
          </p>
          <Link to="/contact">
            <InteractiveButton size="large" variant="light">
              <Shield className="w-5 h-5 mr-2" />
              Schedule Consultation
            </InteractiveButton>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default GovernmentPage;
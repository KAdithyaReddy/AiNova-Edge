import React from 'react';
import { CheckCircle, Scale, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const LegalServicesPage: React.FC = () => {
  const benefits = [
    "AI-powered legal research and analysis",
    "Automated contract review and drafting",
    "Predictive case outcome modeling",
    "Secure document intelligence",
    "Intelligent discovery and e-discovery",
    "Compliance monitoring automation"
  ];

  const services = [
    {
      title: "Legal Research AI",
      description: "Natural language processing systems that analyze case law, statutes, and legal precedents to deliver comprehensive research in seconds.",
      image: "https://images.pexels.com/photos/8111975/pexels-photo-8111975.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Contract Intelligence",
      description: "Machine learning models that review contracts, identify risks, extract key clauses, and draft legal documents with attorney-level precision.",
      image: "https://images.pexels.com/photos/6077447/pexels-photo-6077447.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Predictive Litigation Analytics",
      description: "AI systems that analyze historical case data to predict outcomes, assess settlement value, and optimize litigation strategy.",
      image: "https://images.pexels.com/photos/8111769/pexels-photo-8111769.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "E-Discovery Automation",
      description: "Advanced document analysis using AI to process millions of documents, identify relevant evidence, and reduce discovery costs by 70%.",
      image: "https://images.pexels.com/photos/5668882/pexels-photo-5668882.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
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
                Legal Services
                <span className="block text-[#164B7D] font-normal">
                  AI Platform
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Deploy AI-powered legal research, contract analysis, and predictive litigation systems that deliver competitive advantage for law firms and legal departments.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <Scale className="w-5 h-5 mr-2" />
                  Deploy Legal AI
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/8111975/pexels-photo-8111975.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="AI in Legal Services"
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
              AI-Powered Legal Intelligence
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Enterprise AI that transforms legal research, contract analysis, and case strategy.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Legal practices require AI systems that maintain attorney-client privilege while delivering unprecedented efficiency in research, document review, and case analysis. AiNova-Edge deploys machine learning models that process legal documents, predict case outcomes, and automate discovery with attorney-level accuracy.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Our AI platform analyzes millions of legal documents, case precedents, and contracts to deliver actionable insights in seconds. Law firms using our technology report 80% reduction in legal research time and 60% improvement in contract review accuracy.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                From predictive litigation analytics to automated due diligence and intelligent document drafting, we deliver production-grade AI that integrates with practice management systems while maintaining the confidentiality and security required for legal operations.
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
              AI Solutions for Legal Services
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Production-ready AI systems engineered for law firms demanding attorney-level precision.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Deploy Legal AI Systems</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-200">
            Get production-grade AI that transforms legal research, contract analysis, and case strategy.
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

export default LegalServicesPage;

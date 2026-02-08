import React from 'react';
import { CheckCircle, DollarSign, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const FinancialServicesPage: React.FC = () => {
  const benefits = [
    "Real-time fraud detection with ML models",
    "Algorithmic trading and market analysis",
    "Automated compliance monitoring",
    "Predictive risk assessment systems",
    "AI-powered customer credit scoring",
    "Intelligent transaction processing"
  ];

  const services = [
    {
      title: "Fraud Detection AI",
      description: "Machine learning models that analyze transaction patterns in real-time to identify and prevent fraudulent activity with 99.7% accuracy.",
      image: "https://images.pexels.com/photos/6771985/pexels-photo-6771985.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Algorithmic Trading Systems",
      description: "AI-powered trading algorithms that process market data, execute strategies, and optimize portfolio performance in microseconds.",
      image: "https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Risk Analytics Platform",
      description: "Advanced risk modeling using machine learning to assess credit risk, market volatility, and portfolio exposure in real-time.",
      image: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Compliance Automation",
      description: "AI systems that monitor regulatory requirements, automate reporting, and ensure continuous compliance across jurisdictions.",
      image: "https://images.pexels.com/photos/8358036/pexels-photo-8358036.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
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
                Financial Services
                <span className="block text-[#164B7D] font-normal">
                  AI Platform
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Deploy AI-powered fraud detection, algorithmic trading systems, and intelligent risk management that delivers competitive advantage in financial markets.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <DollarSign className="w-5 h-5 mr-2" />
                  Deploy Financial AI
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/6771985/pexels-photo-6771985.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="AI in Financial Services"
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
              AI-Powered Financial Intelligence
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Enterprise AI that detects fraud, optimizes trading, and manages risk at scale.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Financial institutions require AI systems that process millions of transactions per second while maintaining PCI-DSS and SOX compliance. AiNova-Edge deploys machine learning models that detect fraudulent patterns, assess credit risk, and execute algorithmic trading strategies with institutional-grade reliability.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Our AI platform analyzes market data, customer behavior, and risk indicators in real-time to deliver actionable intelligence. Banks using our technology report 85% reduction in false fraud positives and 60% improvement in credit risk assessment accuracy.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                From predictive analytics for loan underwriting to automated compliance monitoring and portfolio optimization, we deliver production-grade AI that integrates with core banking systems while providing the performance and security required for financial operations.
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
              AI Solutions for Finance
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Production-ready AI systems engineered for financial institutions requiring institutional-grade performance.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Deploy Financial AI Systems</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-200">
            Get production-grade AI that detects fraud, manages risk, and optimizes trading operations.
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

export default FinancialServicesPage;
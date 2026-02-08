import React from 'react';
import { CheckCircle, Shield, Clock, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const ManagedServicesPage: React.FC = () => {
  const benefits = [
    "24/7 monitoring with proactive incident prevention and resolution",
    "Predictable OpEx model with optimized IT spending",
    "Enterprise-grade security operations with SOC capabilities",
    "SLA-driven service delivery with guaranteed uptime",
    "Access to specialized expertise across technology domains",
    "Focus on strategic initiatives while we manage operations"
  ];

  const services = [
    {
      title: "Infrastructure Management",
      description: "Comprehensive management of hybrid infrastructure including on-premise data centers, cloud platforms, and network operations with 24/7 monitoring.",
      image: "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Security Operations",
      description: "Enterprise SOC services with threat intelligence, 24/7 monitoring, incident response, vulnerability management, and compliance reporting.",
      image: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Cloud Operations Management",
      description: "Full lifecycle cloud management including architecture optimization, cost governance, performance monitoring, and multi-cloud orchestration.",
      image: "https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Enterprise Service Desk",
      description: "Multi-tier support services with ITIL processes, ticket management, knowledge base, and end-user satisfaction tracking.",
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
                Managed IT
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#164B7D] to-[#FFD93D]">
                  Services
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Enterprise IT operations managed with 24/7 monitoring, proactive support, and SLA-driven service delivery—ensuring reliability, security, and optimal performance.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <Shield className="w-5 h-5 mr-2" />
                  Secure Your IT Infrastructure
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="Managed Services"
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
              Enterprise Managed Services
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Comprehensive IT operations management that ensures reliability, security, and optimal performance with predictable costs and guaranteed SLAs.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Enterprise IT operations demand continuous monitoring, proactive management, and rapid incident response. Our managed services deliver comprehensive operational support across infrastructure, applications, security, and end-user services—ensuring maximum uptime, optimal performance, and enterprise-grade security while converting capital expenses into predictable operational costs with transparent SLA commitments.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Our 24/7 operations centers employ advanced monitoring platforms, automated remediation systems, and certified technical specialists across multiple technology domains. We manage hybrid environments spanning on-premise data centers, public cloud platforms, and edge infrastructure—providing infrastructure management, security operations, cloud optimization, application support, and service desk capabilities. Our proactive approach identifies and resolves issues before they impact business operations.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Every managed service engagement follows ITIL best practices with comprehensive SLAs, regular service reviews, and continuous improvement programs. We provide detailed operational reporting, capacity planning, security assessments, and optimization recommendations that enable data-driven decisions about technology investments. The result is IT operations that support business objectives while reducing risk, improving efficiency, and maintaining compliance with regulatory requirements.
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
              Our Managed IT Services
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Comprehensive IT management solutions that keep your business running smoothly and securely.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Deploy Enterprise Managed Services</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-300">
            Ensure operational excellence with 24/7 managed IT services that deliver reliability, security, and predictable costs.
          </p>
          <Link to="/contact">
            <InteractiveButton size="large" variant="light">
              <Clock className="w-5 h-5 mr-2" />
              Get Started Today
            </InteractiveButton>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ManagedServicesPage;
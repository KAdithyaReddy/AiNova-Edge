import React from 'react';
import { CheckCircle, Briefcase, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const ProfessionalServicesPage: React.FC = () => {
  const benefits = [
    "AI-powered client insights and analytics",
    "Intelligent project forecasting",
    "Automated knowledge management",
    "Predictive resource optimization",
    "Smart document generation",
    "Real-time performance tracking"
  ];

  const services = [
    {
      title: "Client Intelligence Platform",
      description: "Machine learning systems that analyze client data, predict needs, and provide actionable insights to strengthen relationships and identify growth opportunities.",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Project Analytics AI",
      description: "AI-driven systems that forecast project outcomes, optimize resource allocation, and predict risks before they impact delivery timelines.",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Knowledge Management AI",
      description: "Intelligent systems that capture, organize, and surface institutional knowledge to accelerate decision-making and reduce redundant work.",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Automated Workflow Intelligence",
      description: "AI platforms that automate routine tasks, optimize business processes, and free professionals to focus on high-value client work.",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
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
                Professional Services
                <span className="block text-[#164B7D] font-normal">
                  AI Platform
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Deploy AI-powered client intelligence, project forecasting, and workflow automation that maximizes utilization and delivers measurable business value.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <Briefcase className="w-5 h-5 mr-2" />
                  Deploy Professional Services AI
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="AI in Professional Services"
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
              AI-Driven Service Excellence
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Enterprise AI that optimizes utilization, predicts project outcomes, and automates workflows.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Professional services firms require AI systems that maximize billable utilization while delivering superior client outcomes. AiNova-Edge deploys machine learning models that analyze client patterns, forecast project performance, and automate routine workflows to increase profitability.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Our AI platform processes project data, client interactions, and resource metrics in real-time to deliver actionable insights. Firms using our technology report 25% improvement in resource utilization and 40% reduction in administrative overhead.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                From predictive project analytics to intelligent knowledge management and automated client reporting, we deliver production-grade AI that integrates with existing systems while providing the insights required for competitive advantage.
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
              AI Solutions for Professional Services
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Production-ready AI systems engineered for consulting and professional services firms.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Deploy Professional Services AI</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-200">
            Get production-grade AI that optimizes utilization and transforms service delivery.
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

export default ProfessionalServicesPage;

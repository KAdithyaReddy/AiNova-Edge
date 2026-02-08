import React from 'react';
import { CheckCircle, Cog, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const ManufacturingPage: React.FC = () => {
  const benefits = [
    "Predictive maintenance and downtime prevention",
    "AI-powered quality control systems",
    "Real-time production optimization",
    "Intelligent supply chain management",
    "Automated defect detection",
    "Smart factory integration and IoT"
  ];

  const services = [
    {
      title: "Predictive Maintenance AI",
      description: "Machine learning models that analyze sensor data to predict equipment failures, prevent downtime, and optimize maintenance schedules with 95% accuracy.",
      image: "https://images.pexels.com/photos/8482018/pexels-photo-8482018.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Computer Vision Quality Control",
      description: "AI-powered visual inspection systems that detect defects, anomalies, and quality issues with superhuman accuracy in real-time production.",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Production Optimization",
      description: "AI systems that analyze production data, optimize workflows, and dynamically adjust parameters to maximize throughput and minimize waste.",
      image: "https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Supply Chain Intelligence",
      description: "Machine learning platforms that forecast demand, optimize inventory, and predict supply chain disruptions before they impact production.",
      image: "https://images.pexels.com/photos/8482058/pexels-photo-8482058.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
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
                Manufacturing
                <span className="block text-[#164B7D] font-normal">
                  AI Systems
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Deploy AI-powered predictive maintenance, computer vision quality control, and intelligent production optimization for Industry 4.0 manufacturing.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <Cog className="w-5 h-5 mr-2" />
                  Deploy Manufacturing AI
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="AI in Manufacturing"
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
              AI-Driven Smart Manufacturing
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Enterprise AI that predicts failures, optimizes production, and eliminates defects at scale.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Manufacturing operations require AI systems that prevent downtime, ensure quality, and optimize production in real-time. AiNova-Edge deploys machine learning models that analyze sensor data, detect defects, and predict equipment failures before they impact operations.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Our AI platform processes IoT sensor streams, production metrics, and quality data to deliver actionable insights. Manufacturers using our technology report 45% reduction in unplanned downtime and 35% improvement in overall equipment effectiveness.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                From computer vision inspection systems to predictive maintenance and supply chain optimization, we deliver production-grade AI that integrates with existing manufacturing infrastructure while providing the reliability required for continuous operations.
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
              AI Solutions for Manufacturing
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Production-ready AI systems engineered for manufacturers requiring Industry 4.0 capabilities.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Deploy Smart Manufacturing AI</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-200">
            Get production-grade AI that prevents downtime, optimizes operations, and ensures quality.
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

export default ManufacturingPage;

import React from 'react';
import { CheckCircle, ShoppingCart, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const RetailPage: React.FC = () => {
  const benefits = [
    "AI-powered demand forecasting",
    "Personalized customer experiences",
    "Dynamic pricing optimization",
    "Intelligent inventory management",
    "Computer vision for loss prevention",
    "Predictive customer analytics"
  ];

  const services = [
    {
      title: "Demand Forecasting AI",
      description: "Machine learning models that predict product demand, optimize inventory levels, and reduce stockouts by analyzing sales patterns, seasonality, and market trends.",
      image: "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Personalization Engine",
      description: "AI-driven recommendation systems that analyze customer behavior to deliver personalized product suggestions and increase conversion rates by 35%.",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Dynamic Pricing Intelligence",
      description: "Real-time pricing optimization using AI to analyze competitor pricing, demand signals, and inventory levels to maximize revenue and margin.",
      image: "https://images.pexels.com/photos/3907507/pexels-photo-3907507.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Computer Vision Analytics",
      description: "AI-powered visual systems that monitor stores, detect theft, analyze customer traffic patterns, and optimize store layouts for maximum sales.",
      image: "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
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
                Retail
                <span className="block text-[#164B7D] font-normal">
                  AI Systems
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Deploy AI-powered demand forecasting, personalization engines, and dynamic pricing that drives revenue growth and operational efficiency.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Deploy Retail AI
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="AI in Retail"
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
              AI-Driven Retail Excellence
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Enterprise AI that personalizes experiences, optimizes pricing, and predicts demand at scale.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Retail operations require AI systems that predict demand, personalize customer experiences, and optimize pricing in real-time. AiNova-Edge deploys machine learning models that analyze shopping behavior, forecast inventory needs, and deliver individualized product recommendations.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Our AI platform processes transaction data, customer interactions, and market signals to deliver actionable insights. Retailers using our technology report 30% improvement in inventory turnover and 25% increase in average order value.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                From demand forecasting and dynamic pricing to computer vision analytics and personalization engines, we deliver production-grade AI that integrates with existing retail systems while providing the performance required for omnichannel operations.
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
              AI Solutions for Retail
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Production-ready AI systems engineered for retailers requiring omnichannel capabilities.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Deploy Retail AI Systems</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-200">
            Get production-grade AI that drives revenue growth and operational efficiency.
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

export default RetailPage;

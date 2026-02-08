import React from 'react';
import { CheckCircle, GraduationCap, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const EducationPage: React.FC = () => {
  const benefits = [
    "AI-powered personalized learning paths",
    "Intelligent student performance analytics",
    "Automated administrative workflows",
    "FERPA-compliant data security",
    "Predictive student success modeling",
    "Real-time learning insights and reporting"
  ];

  const services = [
    {
      title: "Adaptive Learning AI",
      description: "Machine learning systems that personalize curriculum delivery based on individual student performance, learning patterns, and comprehension rates.",
      image: "https://images.pexels.com/photos/8439093/pexels-photo-8439093.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Student Analytics Platform",
      description: "AI-driven analytics that identify at-risk students, predict outcomes, and provide actionable insights for intervention and support.",
      image: "https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Intelligent Process Automation",
      description: "Automated enrollment, grading, scheduling, and administrative workflows that reduce operational overhead and improve accuracy.",
      image: "https://images.pexels.com/photos/8349271/pexels-photo-8349271.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "AI-Powered Assessment",
      description: "Automated grading and assessment systems with natural language processing for comprehensive evaluation and instant feedback.",
      image: "https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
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
                Education
                <span className="block text-[#164B7D] font-normal">
                  AI Solutions
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Transform educational institutions with AI-powered learning platforms, intelligent student analytics, and FERPA-compliant technology that drives measurable learning outcomes.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <GraduationCap className="w-5 h-5 mr-2" />
                  Deploy AI in Education
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/8439093/pexels-photo-8439093.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="AI in Education"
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
              AI-Driven Educational Excellence
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Deploy enterprise AI that transforms learning outcomes, automates operations, and scales institutional capabilities.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Educational institutions require AI systems that deliver measurable improvements in student outcomes while maintaining FERPA compliance. AiNova-Edge deploys machine learning models that analyze learning patterns, predict student performance, and enable truly personalized education at scale.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Our AI platform processes multi-dimensional student data to identify intervention opportunities, optimize curriculum delivery, and automate resource allocation. Institutions using our technology report 30% improvement in student retention and 40% reduction in administrative overhead.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                From predictive analytics for enrollment management to intelligent tutoring systems and automated assessment, we deliver production-grade AI that integrates with existing infrastructure while providing the scalability required for institutional growth and digital transformation.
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
              AI Solutions for Education
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Production-ready AI systems engineered for educational institutions demanding measurable results.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Deploy AI in Your Institution</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-200">
            Get production-grade AI systems that transform learning outcomes and operational efficiency.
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

export default EducationPage;
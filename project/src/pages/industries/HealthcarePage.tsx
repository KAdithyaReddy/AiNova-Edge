import React from 'react';
import { CheckCircle, Heart, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const HealthcarePage: React.FC = () => {
  const benefits = [
    "AI-powered diagnostic assistance",
    "Predictive patient outcome modeling",
    "Automated medical record processing",
    "HIPAA-compliant data security",
    "Clinical workflow optimization",
    "Real-time patient monitoring systems"
  ];

  const services = [
    {
      title: "Clinical AI Systems",
      description: "Machine learning models that analyze medical imaging, lab results, and patient data to assist clinicians with diagnostic accuracy and treatment recommendations.",
      image: "https://images.pexels.com/photos/8442384/pexels-photo-8442384.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Predictive Healthcare Analytics",
      description: "AI-driven systems that predict patient deterioration, readmission risk, and treatment outcomes to enable proactive intervention.",
      image: "https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Intelligent EHR Automation",
      description: "Natural language processing that automates clinical documentation, coding, and medical record analysis to reduce administrative burden.",
      image: "https://images.pexels.com/photos/8442384/pexels-photo-8442384.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Remote Patient Monitoring",
      description: "AI systems that analyze continuous patient data streams to detect anomalies, predict complications, and alert care teams in real-time.",
      image: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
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
                Healthcare
                <span className="block text-[#164B7D] font-normal">
                  AI Systems
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Deploy AI-powered diagnostic tools, predictive analytics, and intelligent automation that improves patient outcomes while maintaining HIPAA compliance.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <Heart className="w-5 h-5 mr-2" />
                  Deploy Healthcare AI
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/8442384/pexels-photo-8442384.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="AI in Healthcare"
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
              AI-Driven Clinical Excellence
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Enterprise AI that enhances diagnostic accuracy, predicts patient outcomes, and optimizes care delivery.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Healthcare organizations require AI systems that improve clinical outcomes while maintaining HIPAA compliance and integrating with existing workflows. AiNova-Edge deploys machine learning models that analyze medical imaging, predict patient deterioration, and automate documentation with clinical-grade accuracy.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Our AI platform processes clinical data, lab results, and patient vitals in real-time to provide actionable insights for care teams. Healthcare systems using our technology report 40% reduction in diagnostic errors and 25% improvement in early intervention rates.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                From predictive analytics for readmission prevention to AI-assisted radiology and automated clinical coding, we deliver production-grade AI that integrates with EHR systems while providing the reliability and security required for patient care.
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
              AI Solutions for Healthcare
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Production-ready AI systems engineered for healthcare organizations requiring clinical-grade performance.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Deploy Healthcare AI Systems</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-200">
            Get production-grade AI that improves patient outcomes and clinical efficiency.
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

export default HealthcarePage;

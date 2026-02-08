import React from 'react';
import { CheckCircle, Brain, Zap, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const AISolutionsPage: React.FC = () => {
  const benefits = [
    "Enterprise-grade AI models for automated decision intelligence",
    "Predictive analytics that drive measurable business outcomes",
    "Production-ready machine learning pipelines at scale",
    "Advanced NLP for intelligent document processing",
    "Real-time anomaly detection and fraud prevention",
    "Cloud-native AI infrastructure that scales with demand"
  ];

  const services = [
    {
      title: "Machine Learning Solutions",
      description: "Deploy production-grade ML models that automate complex decisions and deliver measurable ROI through data-driven intelligence.",
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Natural Language Processing",
      description: "Enterprise NLP solutions for intelligent document processing, sentiment analysis, and conversational AI that transform unstructured data into actionable insights.",
      image: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Computer Vision",
      description: "Advanced image and video analytics for automated quality control, visual inspection, and intelligent surveillance systems.",
      image: "https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "AI Strategy & Implementation",
      description: "End-to-end AI transformation from strategy development to production deployment, ensuring sustainable competitive advantage.",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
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
                AI Solutions
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#164B7D] to-[#FFD93D]">
                  & Machine Learning
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Deploy enterprise-grade AI solutions that automate complex processes, deliver predictive intelligence, and drive measurable business outcomes at scale.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <Brain className="w-5 h-5 mr-2" />
                  Explore AI Solutions
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="AI Solutions"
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
              Enterprise AI at Scale
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Deploy production-ready AI systems that drive operational excellence, accelerate innovation, and deliver quantifiable business value.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Enterprise AI requires more than algorithms—it demands robust infrastructure, rigorous governance, and production-grade engineering. Our AI solutions combine advanced machine learning, natural language processing, and computer vision with enterprise architecture expertise to deliver systems that scale reliably while maintaining security, compliance, and performance standards.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                We architect and deploy custom AI solutions that address critical business challenges: intelligent document processing that eliminates manual workflows, predictive maintenance systems that prevent costly downtime, fraud detection engines that operate in real-time, and recommendation systems that drive revenue growth. Our engineering teams bring deep expertise in TensorFlow, PyTorch, and cloud-native AI platforms, delivering solutions that integrate seamlessly with existing enterprise systems.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Every AI implementation follows our proven methodology: comprehensive business analysis to identify high-ROI use cases, rapid prototyping to validate technical feasibility, iterative development with continuous stakeholder feedback, and production deployment with comprehensive monitoring and MLOps practices. The result is AI that delivers measurable value from day one and scales with your business.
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
              Our AI & Machine Learning Services
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Comprehensive AI solutions tailored to your specific business needs and objectives.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Deploy Enterprise AI</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-300">
            Transform your operations with production-grade AI solutions that deliver measurable ROI and sustainable competitive advantage.
          </p>
          <Link to="/contact">
            <InteractiveButton size="large" variant="light">
              <Cpu className="w-5 h-5 mr-2" />
              Start Your AI Journey
            </InteractiveButton>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AISolutionsPage;
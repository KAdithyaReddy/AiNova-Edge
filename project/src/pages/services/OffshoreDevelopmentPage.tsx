import React from 'react';
import { CheckCircle, Globe, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const OffshoreDevelopmentPage: React.FC = () => {
  const benefits = [
    "30-40% cost reduction while maintaining enterprise quality",
    "Access to specialized engineering talent across technology stacks",
    "Follow-the-sun development for continuous delivery",
    "Rapid team scaling to meet aggressive delivery timelines",
    "Accelerated time-to-market with parallel development streams",
    "Focus on product strategy while we execute development"
  ];

  const services = [
    {
      title: "Dedicated Engineering Teams",
      description: "Fully integrated engineering teams that function as seamless extensions of your organization with transparent processes and direct communication.",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Product Engineering",
      description: "End-to-end product development from requirements analysis to production deployment using agile methodologies and DevOps practices.",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Architecture & Consulting",
      description: "Technical leadership for architecture design, technology selection, and engineering best practices that ensure scalable, maintainable solutions.",
      image: "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Quality Engineering",
      description: "Comprehensive QA including automated testing, performance engineering, security testing, and continuous quality monitoring.",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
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
                Offshore Development
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#164B7D] to-[#FFD93D]">
                  Centers (ODC)
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Deploy dedicated offshore engineering teams with enterprise infrastructure, proven processes, and specialized expertise—accelerating delivery while optimizing costs.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <Globe className="w-5 h-5 mr-2" />
                  Build Your ODC
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="Offshore Development"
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
              Enterprise Offshore Development
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Access global engineering talent with dedicated teams, proven methodologies, and enterprise infrastructure that accelerates delivery at optimal cost.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Offshore Development Centers combine cost optimization with access to specialized engineering talent. Our ODC model delivers dedicated teams that function as seamless extensions of your organization—maintaining full control over development processes, intellectual property, and quality standards while achieving 30-40% cost reduction. We establish centers with enterprise infrastructure, security controls, and communication frameworks that ensure transparent collaboration across time zones.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                We manage the complete ODC lifecycle: location selection and infrastructure setup, talent acquisition and onboarding, development process establishment, security and compliance implementation, and ongoing operational management. Our centers employ agile methodologies, DevOps practices, and continuous integration/deployment pipelines that ensure rapid, high-quality delivery. We provide experienced technical leads, project managers, and quality assurance specialists who maintain alignment with your strategic objectives.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Whether scaling existing development capacity or establishing new product engineering capabilities, our ODC model delivers flexibility, quality, and cost efficiency. Teams can rapidly scale based on project requirements, provide follow-the-sun development for continuous delivery, and access specialized expertise across technology stacks—from cloud-native development to AI/ML engineering to mobile platforms. The result is accelerated time-to-market with enterprise-grade quality at optimized cost.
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
              Our ODC Services
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Comprehensive offshore development solutions tailored to your specific business requirements.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Deploy Your Offshore Development Center</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-300">
            Accelerate delivery with dedicated engineering teams that combine specialized expertise, enterprise infrastructure, and optimal cost efficiency.
          </p>
          <Link to="/contact">
            <InteractiveButton size="large" variant="light">
              <Users className="w-5 h-5 mr-2" />
              Start Your ODC Journey
            </InteractiveButton>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default OffshoreDevelopmentPage;
import React from 'react';
import { CheckCircle, ArrowRight, Zap, Target, Users, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const DigitalTransformationPage: React.FC = () => {
  const benefits = [
    "Accelerated digital product delivery with agile methodologies",
    "Omnichannel customer experiences that drive engagement",
    "Operational efficiency gains through intelligent automation",
    "Real-time business intelligence for data-driven decisions",
    "Cloud-native architectures that scale on demand",
    "Sustainable competitive differentiation through technology"
  ];

  const services = [
    {
      title: "Digital Strategy & Execution",
      description: "End-to-end transformation programs from strategic planning to production deployment, with measurable KPIs and ROI tracking.",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Legacy Modernization",
      description: "Re-architect monolithic systems into microservices architectures with cloud-native technologies and containerized deployments.",
      image: "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Intelligent Automation",
      description: "Deploy RPA, workflow automation, and AI-powered decision systems that eliminate manual processes and reduce operational costs.",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Digital Experience Platforms",
      description: "Build unified customer experiences across web, mobile, and IoT touchpoints with personalization and real-time engagement.",
      image: "https://images.pexels.com/photos/1181216/pexels-photo-1181216.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    }
  ];

  const caseStudy = {
    title: "Enterprise Manufacturing Digital Transformation",
    challenge: "Legacy ERP systems and manual processes created operational bottlenecks, limiting production capacity and market responsiveness.",
    solution: "Deployed cloud-native microservices architecture with IoT sensor integration, real-time analytics dashboards, and AI-powered predictive maintenance systems.",
    results: [
      "43% reduction in unplanned downtime through predictive maintenance",
      "67% faster order-to-delivery cycle with automated workflows",
      "31% improvement in operational efficiency metrics",
      "Full ROI achieved within 14 months of production deployment"
    ],
    image: "https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-32 mt-16 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-light text-slate-800 mb-6 leading-tight">
                Digital Transformation
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#164B7D] to-[#FFD93D]">
                  Services
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Modernize enterprise systems, automate operations, and deploy cloud-native architectures that deliver measurable business outcomes and sustainable competitive advantage.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <Zap className="w-5 h-5 mr-2" />
                  Start Your Transformation
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="Digital Transformation"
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
              Enterprise Digital Transformation
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Execute comprehensive transformation programs that modernize technology stacks, optimize operations, and accelerate digital innovation.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Enterprise digital transformation requires strategic vision, technical excellence, and disciplined execution. Our transformation services combine modern architecture patterns, agile delivery methodologies, and change management expertise to modernize legacy systems, automate operations, and build cloud-native platforms that deliver measurable business value while maintaining operational continuity.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                We deliver end-to-end transformation programs spanning strategy development, architecture design, technology implementation, and organizational change management. Our approach emphasizes incremental value delivery through phased releases, comprehensive risk mitigation, and continuous measurement of business outcomes. We leverage modern technologies including microservices architectures, containerization, cloud platforms, and intelligent automation to build systems that are scalable, resilient, and maintainable.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Every transformation program follows proven methodologies: detailed current-state assessment, target architecture design with clear migration paths, iterative implementation with continuous stakeholder engagement, and comprehensive knowledge transfer to ensure sustainable operations. Our focus on measurable KPIs ensures that transformation investments deliver quantifiable ROI while positioning your organization for continued digital innovation.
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
              Our Digital Transformation Services
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions to modernize your business operations and technology infrastructure.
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

      {/* Case Study Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-slate-800 mb-6">
              Success Story
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              See how we helped a manufacturing company achieve remarkable results through digital transformation.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-3xl font-light text-slate-800 mb-6">{caseStudy.title}</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-medium text-slate-800 mb-3">Challenge</h4>
                  <p className="font-light text-gray-600 leading-relaxed">{caseStudy.challenge}</p>
                </div>
                
                <div>
                  <h4 className="text-xl font-medium text-slate-800 mb-3">Solution</h4>
                  <p className="font-light text-gray-600 leading-relaxed">{caseStudy.solution}</p>
                </div>
                
                <div>
                  <h4 className="text-xl font-medium text-slate-800 mb-3">Results</h4>
                  <ul className="space-y-2">
                    {caseStudy.results.map((result, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        <TrendingUp className="w-5 h-5 text-green-500" />
                        <span className="font-light text-gray-700">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={caseStudy.image}
                alt="Case Study"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Partners */}
      <TrustedPartners />

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#164B7D]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-light mb-8">Execute Your Digital Transformation</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-300">
            Modernize your enterprise with transformation programs that deliver measurable ROI and sustainable competitive advantage.
          </p>
          <Link to="/contact">
            <InteractiveButton size="large" variant="light">
              <Target className="w-5 h-5 mr-2" />
              Get Started Today
            </InteractiveButton>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default DigitalTransformationPage;
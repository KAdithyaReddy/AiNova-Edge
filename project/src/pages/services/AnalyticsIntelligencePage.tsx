import React from 'react';
import { CheckCircle, BarChart3, TrendingUp, Brain } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const AnalyticsIntelligencePage: React.FC = () => {
  const benefits = [
    "Real-time analytics dashboards for executive decision-making",
    "Predictive models that forecast trends with statistical precision",
    "Advanced data visualization for complex enterprise datasets",
    "Customer intelligence that drives targeted growth strategies",
    "Risk analytics with quantitative assessment frameworks",
    "Competitive intelligence through market data analysis"
  ];

  const services = [
    {
      title: "Business Intelligence Platforms",
      description: "Enterprise BI solutions with real-time data integration, executive dashboards, and self-service analytics capabilities.",
      image: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Predictive Analytics",
      description: "Statistical modeling and machine learning systems that forecast business outcomes with quantifiable confidence intervals.",
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Data Visualization Engineering",
      description: "Custom visualization solutions that transform complex datasets into intuitive, interactive analytical tools for stakeholders.",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Advanced Analytics Services",
      description: "Deep analytical capabilities including cohort analysis, attribution modeling, and causal inference for strategic insights.",
      image: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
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
                Analytics &
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#164B7D] to-[#FFD93D]">
                  Intelligence
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Transform data into strategic intelligence with enterprise analytics platforms that deliver real-time insights, predictive capabilities, and quantifiable business impact.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Unlock Your Data Insights
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="Analytics & Intelligence"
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
              Enterprise Analytics at Scale
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Deploy analytics infrastructure that transforms raw data into strategic intelligence, enabling data-driven decisions across your organization.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Enterprise analytics demands more than visualization tools—it requires robust data infrastructure, rigorous statistical methodology, and scalable architecture. Our analytics solutions combine advanced business intelligence platforms with custom analytical frameworks to deliver systems that handle complex datasets while maintaining performance, accuracy, and governance standards.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                We deliver comprehensive analytics capabilities across the full spectrum: descriptive analytics that quantify current state, diagnostic analytics that identify root causes, predictive models that forecast future outcomes with statistical confidence, and prescriptive systems that recommend optimal actions. Our implementations leverage enterprise platforms including Tableau, Power BI, and Looker, combined with custom analytical services built on modern data stacks.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Every analytics deployment follows engineering best practices: dimensional modeling for analytical performance, semantic layers for business consistency, automated data quality monitoring, and role-based access controls for governance. Our data science teams bring expertise in statistical modeling, machine learning, and domain-specific analytics, delivering solutions that generate measurable business value while remaining accessible to stakeholders at all technical levels.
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
              Our Analytics & Intelligence Services
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Comprehensive analytics solutions that transform your data into competitive advantages.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Deploy Enterprise Analytics</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-300">
            Transform your data infrastructure into a strategic intelligence platform that drives quantifiable business outcomes.
          </p>
          <Link to="/contact">
            <InteractiveButton size="large" variant="light">
              <TrendingUp className="w-5 h-5 mr-2" />
              Start Your Analytics Journey
            </InteractiveButton>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AnalyticsIntelligencePage;
import React from 'react';
import { Building2, Heart, Factory, Scale, GraduationCap, Briefcase, ShoppingCart, Landmark, DivideIcon as LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import PremiumBackground from '../components/PremiumBackground';
import InteractiveButton from '../components/InteractiveButton';

const IndustriesPage: React.FC = () => {
  const industries = [
    {
      title: "Financial Services",
      description: "AI-powered fraud detection, algorithmic trading, risk analytics, and intelligent process automation transforming banking and fintech operations.",
      icon: Building2,
      stats: "40% Fraud Reduction Achieved",
      details: [
        "AI-Driven Fraud Detection",
        "Algorithmic Trading Systems",
        "Credit Risk Modeling",
        "Customer Analytics & Personalization",
        "Regulatory Compliance Automation",
        "Real-Time Transaction Monitoring"
      ],
      link: "/industries/financial-services"
    },
    {
      title: "Healthcare",
      description: "Clinical AI, predictive analytics, medical imaging analysis, and intelligent automation accelerating diagnostics and patient outcomes.",
      icon: Heart,
      stats: "30% Diagnostic Accuracy Improvement",
      details: [
        "Medical Imaging AI",
        "Clinical Decision Support",
        "Predictive Patient Analytics",
        "Drug Discovery Acceleration",
        "Healthcare Data Integration",
        "Population Health Management"
      ],
      link: "/industries/healthcare"
    },
    {
      title: "Manufacturing",
      description: "Smart factory solutions with predictive maintenance, computer vision quality control, supply chain optimization, and IoT analytics.",
      icon: Factory,
      stats: "25% Production Efficiency Gain",
      details: [
        "Predictive Maintenance AI",
        "Computer Vision Quality Control",
        "Supply Chain Optimization",
        "Production Forecasting",
        "Energy Consumption Analytics",
        "Digital Twin Modeling"
      ],
      link: "/industries/manufacturing"
    },
    {
      title: "Legal Services",
      description: "Legal AI for contract analysis, document discovery, case prediction, and intelligent research accelerating legal workflows.",
      icon: Scale,
      stats: "70% Faster Document Review",
      details: [
        "Contract Analysis AI",
        "Legal Research Automation",
        "Document Discovery & eDiscovery",
        "Case Outcome Prediction",
        "Legal Knowledge Management",
        "Compliance Monitoring"
      ],
      link: "/industries/legal-services"
    },
    {
      title: "Education",
      description: "Personalized learning AI, student performance analytics, intelligent tutoring systems, and administrative automation.",
      icon: GraduationCap,
      stats: "35% Learning Outcome Improvement",
      details: [
        "Adaptive Learning Systems",
        "Student Performance Analytics",
        "Automated Grading & Feedback",
        "Enrollment Prediction",
        "Learning Content Personalization",
        "Institutional Analytics"
      ],
      link: "/industries/education"
    },
    {
      title: "Professional Services",
      description: "AI-driven insights, intelligent automation, predictive analytics, and data-driven decision support for consulting and advisory firms.",
      icon: Briefcase,
      stats: "50% Faster Client Insights",
      details: [
        "Client Analytics & Insights",
        "Project Performance Prediction",
        "Resource Optimization AI",
        "Market Intelligence Automation",
        "Proposal Generation",
        "Knowledge Management"
      ],
      link: "/industries/professional-services"
    },
    {
      title: "Retail",
      description: "Demand forecasting, personalized recommendations, dynamic pricing, inventory optimization, and customer behavior analytics.",
      icon: ShoppingCart,
      stats: "20% Revenue Growth via AI",
      details: [
        "Demand Forecasting",
        "Personalization Engines",
        "Dynamic Pricing Optimization",
        "Customer Lifetime Value Prediction",
        "Inventory Optimization",
        "Visual Search & Recognition"
      ],
      link: "/industries/retail"
    },
    {
      title: "Government",
      description: "Public service AI, citizen analytics, fraud detection, process automation, and data-driven policy making for government agencies.",
      icon: Landmark,
      stats: "45% Process Efficiency Gain",
      details: [
        "Citizen Service Automation",
        "Fraud Detection & Prevention",
        "Predictive Policy Analytics",
        "Resource Allocation Optimization",
        "Public Safety AI",
        "Smart City Solutions"
      ],
      link: "/industries/government"
    }
  ];

  const capabilities: Array<{
    name: string;
    icon: LucideIcon;
    description: string;
  }> = [
    { name: "AI/ML Models", icon: Building2, description: "Industry-specific AI solutions" },
    { name: "Data Platforms", icon: Heart, description: "Enterprise data infrastructure" },
    { name: "Analytics", icon: Factory, description: "Advanced business intelligence" },
    { name: "Automation", icon: Scale, description: "Intelligent process automation" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden mt-16 bg-gradient-to-b from-slate-50 to-blue-50">
        <PremiumBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-800 mb-8 leading-tight">
              Industry-Specific
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#164B7D] to-[#FFD93D] animate-gradient">
                AI Solutions
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed">
              Domain-trained AI models and enterprise data platforms engineered for industry-specific challenges and compliance requirements.
            </p>
            <Link to="/contact">
              <InteractiveButton size="large">
                Explore Industry Solutions
              </InteractiveButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              AI Solutions Across Industries
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Domain expertise combined with cutting-edge AI technology to solve industry-specific challenges and drive measurable outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <Link to={industry.link} key={index}>
                <div
                  className="group relative bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:transform hover:-translate-y-1 border border-gray-100 hover:border-[#FFD93D] animate-fade-in-up h-full"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="relative h-32 overflow-hidden rounded-lg mb-4">
                      <img
                        src={getIndustryImage(industry.title)}
                        alt={industry.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-800/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-semibold text-slate-800 mb-3 group-hover:text-[#164B7D] transition-colors duration-300">
                      {industry.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">
                      {industry.description}
                    </p>

                    {/* Stats */}
                    <div className="text-[#FFD93D] font-medium text-xs uppercase tracking-wide">
                      {industry.stats}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-24 bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Core AI Capabilities
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Enterprise-grade AI, data engineering, and analytics capabilities tailored to industry requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {capabilities.map((item, index) => (
              <div
                key={index}
                className="text-center group animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#164B7D] to-[#FFD93D] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-[#FFD93D]/25">
                  <item.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-[#FFD93D] transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-gray-300 text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#164B7D] via-slate-800 to-[#164B7D]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Transform Your Industry with AI</h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto text-gray-300">
              Deploy industry-specific AI solutions that deliver competitive advantage and measurable business outcomes.
            </p>
            <Link to="/contact">
              <InteractiveButton size="large" variant="light">
                Discuss Your Industry Needs
              </InteractiveButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );

  // Helper function to get industry images
  function getIndustryImage(industryTitle: string) {
    const imageMap: { [key: string]: string } = {
      'Financial Services': 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'Healthcare': 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'Manufacturing': 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'Legal Services': 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'Education': 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'Professional Services': 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'Retail': 'https://images.pexels.com/photos/1005638/pexels-photo-1005638.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'Government': 'https://images.pexels.com/photos/208723/pexels-photo-208723.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'
    };
    return imageMap[industryTitle] || 'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=800&h=600';
  }
};

export default IndustriesPage;
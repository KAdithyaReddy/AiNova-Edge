import React from 'react';
import { Brain, Cloud, Database, BarChart3, Users, Settings, Globe, Building2, CheckCircle, DivideIcon as LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import PremiumBackground from '../components/PremiumBackground';
import InteractiveButton from '../components/InteractiveButton';

const ServicesPage: React.FC = () => {
  const services: Array<{
    icon: LucideIcon;
    title: string;
    description: string;
    features: string[];
    link: string;
  }> = [
    {
      icon: Brain,
      title: "Digital Transformation",
      description: "Enterprise-wide digital transformation powered by AI, cloud, and intelligent automation. Accelerate innovation and achieve measurable business outcomes.",
      features: ["AI-Driven Strategy", "Process Automation", "Legacy Modernization", "Change Management", "Innovation Workshops", "Digital Roadmapping"],
      link: "/services/digital-transformation"
    },
    {
      icon: Brain,
      title: "AI Solutions",
      description: "Production-ready AI systems that deliver measurable business value. From machine learning to generative AI, we build intelligent solutions that scale.",
      features: ["Machine Learning Models", "Natural Language Processing", "Computer Vision", "Predictive Analytics", "AI Model Deployment", "MLOps Infrastructure"],
      link: "/services/ai-solutions"
    },
    {
      icon: Database,
      title: "Data Engineering",
      description: "Modern data platforms engineered for scale, performance, and reliability. Transform raw data into strategic assets that drive decision-making.",
      features: ["Data Pipeline Architecture", "Real-Time Processing", "Data Warehouse Design", "ETL/ELT Solutions", "Data Quality Management", "Cloud Data Platforms"],
      link: "/services/data-engineering"
    },
    {
      icon: BarChart3,
      title: "Analytics & Intelligence",
      description: "Advanced analytics solutions that turn complex data into actionable insights. Empower data-driven decisions across your enterprise.",
      features: ["Business Intelligence", "Advanced Analytics", "Data Visualization", "Self-Service Analytics", "Predictive Modeling", "Real-Time Dashboards"],
      link: "/services/analytics-intelligence"
    },
    {
      icon: Users,
      title: "Staff Augmentation",
      description: "Elite AI, ML, and data engineering talent on demand. Scale your teams rapidly with pre-vetted experts who integrate seamlessly.",
      features: ["AI/ML Engineers", "Data Scientists", "Cloud Architects", "DevOps Engineers", "Full-Stack Developers", "Project Managers"],
      link: "/services/staff-augmentation"
    },
    {
      icon: Settings,
      title: "Managed Services",
      description: "End-to-end management of AI systems, data platforms, and cloud infrastructure. Focus on innovation while we handle operations.",
      features: ["AI Operations (AIOps)", "Platform Management", "24/7 Monitoring", "Performance Optimization", "Security Management", "SLA Compliance"],
      link: "/services/managed-services"
    },
    {
      icon: Globe,
      title: "Offshore Development",
      description: "World-class development centers delivering enterprise-grade AI and software solutions. Cost-effective, scalable, and quality-focused.",
      features: ["Dedicated Teams", "Agile Development", "Quality Assurance", "DevOps Integration", "Continuous Delivery", "Time Zone Coverage"],
      link: "/services/offshore-development"
    },
    {
      icon: Building2,
      title: "Global Capability Centers",
      description: "Establish strategic offshore technology hubs that function as extensions of your core business. Drive innovation at scale.",
      features: ["Center Setup & Operations", "Talent Acquisition", "Infrastructure Management", "Process Optimization", "Governance Framework", "Cost Management"],
      link: "/services/global-capability-centers"
    }
  ];

  const benefits: Array<{
    icon: LucideIcon;
    title: string;
    description: string;
  }> = [
    {
      icon: CheckCircle,
      title: "AI-First Approach",
      description: "Every solution engineered with intelligent automation and machine learning at its core"
    },
    {
      icon: Brain,
      title: "Enterprise Scale",
      description: "Production-grade architectures designed for performance, security, and reliability"
    },
    {
      icon: Users,
      title: "Expert Teams",
      description: "PhD-level data scientists, ML engineers, and cloud architects with proven enterprise experience"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden mt-16 bg-gradient-to-b from-slate-50 to-blue-50">
        <PremiumBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-slate-800 mb-8 leading-tight">
              Enterprise AI & Digital
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#164B7D] to-[#FFD93D] animate-gradient">
                Transformation Services
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed">
              End-to-end AI solutions, data engineering, and digital transformation services that deliver measurable business impact at enterprise scale.
            </p>
            <Link to="/contact">
              <InteractiveButton size="large">
                Explore Our Services
              </InteractiveButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-800 mb-6">
              Complete AI & Digital Services Portfolio
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Integrated AI, data, and cloud solutions engineered to accelerate digital transformation and deliver enterprise-grade results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Link to={service.link} key={index}>
                <div
                  className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:-translate-y-3 border border-gray-100 hover:border-[#FFD93D] animate-fade-in-up overflow-hidden h-full"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Animated background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#164B7D]/5 via-[#FFD93D]/5 to-[#164B7D]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="relative h-48 overflow-hidden rounded-xl mb-6">
                      <img
                        src={getServiceImage(service.title)}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-800/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold font-display text-slate-800 mb-4 group-hover:text-[#164B7D] transition-colors duration-300 relative">
                      {service.title}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#164B7D] to-[#FFD93D] group-hover:w-full transition-all duration-500"></span>
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Features list */}
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-center text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300"
                        >
                          <div className="w-1.5 h-1.5 bg-[#FFD93D] rounded-full mr-3 group-hover:bg-[#164B7D] transition-colors duration-300"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Why Choose AiNova-Edge?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Enterprise-grade AI solutions engineered for production, delivered by experts with proven track records.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="text-center group animate-fade-in-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#164B7D] to-[#FFD93D] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-[#FFD93D]/25">
                  <benefit.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold font-display mb-4 group-hover:text-[#FFD93D] transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {benefit.description}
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
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-8">Accelerate Your Digital Transformation</h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto text-gray-300">
              Deploy production-ready AI solutions and modern data platforms that deliver measurable ROI.
            </p>
            <Link to="/contact">
              <InteractiveButton size="large" variant="light">
                Start Your AI Journey
              </InteractiveButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );

  // Helper function to get service images
  function getServiceImage(serviceTitle: string) {
    const imageMap: { [key: string]: string } = {
      'Digital Transformation': 'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'AI Solutions': 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'Data Engineering': 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'Analytics & Intelligence': 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'Staff Augmentation': 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'Managed Services': 'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'Offshore Development': 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
      'Global Capability Centers': 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800&h=600'
    };
    return imageMap[serviceTitle] || 'https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=800&h=600';
  }
};

export default ServicesPage;
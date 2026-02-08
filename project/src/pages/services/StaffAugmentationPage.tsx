import React from 'react';
import { CheckCircle, Users, Target, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const StaffAugmentationPage: React.FC = () => {
  const benefits = [
    "Immediate access to pre-vetted senior engineering talent",
    "Accelerated delivery with specialized technical expertise",
    "Flexible engagement models without long-term commitments",
    "Eliminate recruitment cycles and training overhead",
    "Scale teams dynamically based on project requirements",
    "Knowledge transfer that builds internal capabilities"
  ];

  const services = [
    {
      title: "Engineering Talent",
      description: "Senior software engineers, architects, and technical leads across full-stack, mobile, cloud-native, and emerging technology platforms.",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Data & AI Specialists",
      description: "Data engineers, data scientists, ML engineers, and analytics specialists who deliver production-grade data solutions and AI systems.",
      image: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Cloud & Infrastructure",
      description: "Cloud architects, DevOps engineers, SREs, and security specialists who build and operate scalable, resilient cloud infrastructure.",
      image: "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Technical Leadership",
      description: "Engineering managers, technical program managers, and agile coaches who ensure successful delivery of complex initiatives.",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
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
                Staff Augmentation
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#164B7D] to-[#FFD93D]">
                  Services
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Access pre-vetted senior engineering talent on-demand. Scale your teams with specialized expertise that integrates seamlessly and delivers immediate impact.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <Users className="w-5 h-5 mr-2" />
                  Find Your Perfect Team
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="Staff Augmentation"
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
              On-Demand Engineering Talent
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Augment your teams with senior engineers who deliver specialized expertise, accelerate delivery, and integrate seamlessly with your organization.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Critical projects demand specialized expertise that's often unavailable internally. Our staff augmentation services provide immediate access to pre-vetted senior engineers who integrate seamlessly with your teams and deliver impact from day one. We maintain a curated talent network spanning full-stack development, cloud architecture, data engineering, AI/ML, DevOps, and security—all with proven track records delivering enterprise solutions.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Our engagement model delivers maximum flexibility: scale teams up or down based on project phases, access niche expertise for specific initiatives, and eliminate the overhead of traditional recruitment cycles. Whether augmenting capacity for a product launch, accessing specialized skills for a transformation initiative, or filling critical gaps during team transitions, our engineers bring both technical depth and the communication skills required for effective collaboration.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Every placement follows our rigorous vetting process: technical assessments that validate expertise, behavioral interviews that ensure cultural fit, reference checks that confirm delivery track records, and trial periods that guarantee satisfaction. Our engineers aren't just contractors—they're professionals who understand your business context, align with your engineering culture, and contribute to knowledge transfer that builds long-term internal capabilities.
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
              Our Staff Augmentation Services
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Access specialized talent across various technology domains to strengthen your team capabilities.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Augment Your Engineering Teams</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-300">
            Access pre-vetted senior talent that delivers specialized expertise, accelerates delivery, and integrates seamlessly with your teams.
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

export default StaffAugmentationPage;
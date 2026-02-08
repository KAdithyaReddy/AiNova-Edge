import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import PremiumBackground from '../components/PremiumBackground';
import InteractiveButton from '../components/InteractiveButton';
import TechBackground from '../components/TechBackground';
import DataStream from '../components/DataStream';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: "+1 (813) 351-0234",
      description: "Mon-Fri 9AM-6PM EST"
    },
    {
      icon: Mail,
      title: "Email",
      details: "hr@ainova-edge.com",
      description: "Response within few business hours"
    },
    {
      icon: MapPin,
      title: "Office",
      details: "25154 Lambrusco loop, Lutz, Florida 33559",
      description: "By appointment only"
    },
    {
      icon: Clock,
      title: "Enterprise Support",
      details: "24/7 Available",
      description: "For enterprise clients"
    }
  ];

  const services = [
    "AI Solutions & Strategy",
    "Machine Learning Implementation",
    "Cloud AI Infrastructure",
    "Intelligent Automation",
    "Data Analytics & Insights",
    "AI Security & Governance",
    "General Inquiry"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden mt-16">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/8438918/pexels-photo-8438918.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080)' }}
        />

        {/* Dark Blue Overlay */}
        <div className="absolute inset-0 bg-[#164B7D] opacity-95"></div>

        {/* Tech Background and Data Stream */}
        <div className="absolute inset-0">
          <TechBackground />
          <DataStream />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-block mb-6 px-6 py-2 bg-[#FFD93D] rounded-full">
              <span className="text-[#164B7D] font-bold text-sm uppercase tracking-wider">Get In Touch</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white mb-8 leading-tight">
              Transform Your Enterprise
              <span className="block text-[#FFD93D] mt-2">
                With Intelligent AI Solutions
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-4xl mx-auto leading-relaxed">
              Partner with AiNova-Edge to architect, deploy, and scale production-ready AI systems that drive measurable business impact.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-50/30 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="animate-fade-in-up">
              <div className="bg-white p-8 rounded-2xl shadow-2xl">
                <h2 className="text-3xl font-bold font-display text-slate-800 mb-8">Request AI Strategy Consultation</h2>
                
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold font-display text-slate-800 mb-4">Message Received!</h3>
                    <p className="text-gray-600">
                      Our AI strategy team will respond within 4 business hours to discuss your specific requirements.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-800 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent transition-all duration-300"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-800 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent transition-all duration-300"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-800 mb-2">
                          Company Name
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent transition-all duration-300"
                          placeholder="Your Company"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-800 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent transition-all duration-300"
                          placeholder="(813) 351-0234"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-800 mb-2">
                        Service Interest
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                      >
                        <option value="">Select a service...</option>
                        {services.map((service, index) => (
                          <option key={index} value={service}>{service}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-800 mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300 resize-none"
                        placeholder="Describe your AI transformation objectives and current challenges..."
                      ></textarea>
                    </div>

                    <InteractiveButton size="large" className="w-full">
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </InteractiveButton>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Information */}
            <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold font-display text-slate-800 mb-6">Connect With Us</h2>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Ready to discuss your AI transformation? Our enterprise solutions team is here to architect intelligent systems that drive measurable business outcomes.
                  </p>
                </div>

                <div className="grid gap-6">
                  {contactInfo.map((info, index) => (
                    <div 
                      key={index}
                      className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-[#164B7D] to-[#FFD93D] rounded-xl flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800 mb-1">{info.title}</h3>
                        <p className="text-[#164B7D] font-medium mb-1">{info.details}</p>
                        <p className="text-sm text-gray-600">{info.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Response Promise */}
                <div className="bg-gradient-to-r from-blue-50 to-yellow-50 p-6 rounded-2xl">
                  <h3 className="font-bold text-slate-800 mb-2">Enterprise Response SLA</h3>
                  <p className="text-gray-600">
                    All inquiries receive a response within 4 business hours. Enterprise clients have access to dedicated account managers for immediate support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-800 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Quick answers to common questions about our services and process.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "What is your typical AI implementation timeline?",
                answer: "Enterprise AI implementations typically range from 8-16 weeks for MVP deployment, followed by iterative enhancement phases. Timeline varies based on data infrastructure maturity and specific use case complexity."
              },
              {
                question: "Which industries do you serve?",
                answer: "We architect AI solutions for financial services, healthcare, manufacturing, retail, and technology sectors. Our platform-agnostic approach ensures scalability across diverse enterprise environments."
              },
              {
                question: "What are your engagement models?",
                answer: "We offer project-based implementations, ongoing AI platform management, and strategic advisory retainers. All engagements include comprehensive documentation and knowledge transfer."
              },
              {
                question: "Do you integrate with existing systems?",
                answer: "Yes. Our solutions are designed for seamless integration with existing enterprise infrastructure. We support all major cloud platforms, databases, and enterprise software ecosystems."
              },
              {
                question: "What's included in the strategy consultation?",
                answer: "Our consultation includes AI readiness assessment, use case identification, ROI modeling, technical architecture review, and a prioritized implementation roadmap aligned with business objectives."
              }
            ].map((faq, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="font-bold text-slate-800 mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#164B7D] via-slate-800 to-slate-900"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-8">Ready to Deploy AI at Scale?</h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto text-gray-300">
              Transform your enterprise with intelligent systems built for performance, security, and scale.
            </p>
            <InteractiveButton size="large" variant="light">
              <Phone className="w-5 h-5 mr-2" />
              Call +1 (813)351-0234
            </InteractiveButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
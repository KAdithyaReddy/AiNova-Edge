import React from 'react';
import { Shield, Users, Award, Target, Heart, Lightbulb, Zap, Brain, Rocket, Globe, Eye, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../components/InteractiveButton';
import AnimatedCounter from '../components/AnimatedCounter';
import TechBackground from '../components/TechBackground';
import DataStream from '../components/DataStream';

const AboutPage: React.FC = () => {
  const values = [
    {
      icon: Shield,
      title: "AI-Driven Security",
      description: "Enterprise-grade security powered by machine learning algorithms. We deploy intelligent threat detection systems that adapt and evolve to protect your digital assets.",
      color: "from-[#164B7D] to-[#FFD93D]"
    },
    {
      icon: Heart,
      title: "Client-Centric Innovation",
      description: "Every solution is engineered around your specific business objectives. We deliver measurable outcomes that directly impact your bottom line and competitive position.",
      color: "from-[#FFD93D] to-[#164B7D]"
    },
    {
      icon: Lightbulb,
      title: "Transparent Execution",
      description: "Clear communication, predictable outcomes, zero ambiguity. Our methodology ensures you understand exactly what we're building and why it matters to your business.",
      color: "from-[#164B7D] to-[#FFD93D]"
    },
    {
      icon: Rocket,
      title: "Technology Leadership",
      description: "We architect solutions using cutting-edge AI, cloud infrastructure, and advanced analytics platforms. Our technology stack positions you years ahead of competitors.",
      color: "from-[#FFD93D] to-[#164B7D]"
    },
    {
      icon: Users,
      title: "Enterprise Excellence",
      description: "Built for scale from day one. Our platforms handle millions of transactions while maintaining sub-second response times and 99.99% uptime guarantees.",
      color: "from-[#164B7D] to-[#FFD93D]"
    },
    {
      icon: Globe,
      title: "Global Innovation",
      description: "From Silicon Valley to emerging markets, we deploy solutions that work everywhere. Our infrastructure spans continents while maintaining consistent performance.",
      color: "from-[#FFD93D] to-[#164B7D]"
    }
  ];

  const missionVision = [
    {
      icon: Target,
      title: "Our Mission",
      subtitle: "Accelerating Digital Transformation Through AI",
      description: "We engineer enterprise AI solutions that transform complex business challenges into measurable competitive advantages. Our mission is to make advanced artificial intelligence accessible and actionable for organizations driving digital innovation.",
      details: [
        "Deploy production-ready AI systems that deliver immediate business value and ROI",
        "Architect scalable cloud infrastructure optimized for machine learning workloads",
        "Implement intelligent automation that reduces operational costs by 40-60%",
        "Build predictive analytics platforms that enable data-driven decision making",
        "Create adaptive security systems using next-generation threat intelligence"
      ],
      color: "from-[#164B7D] to-[#FFD93D]",
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      icon: Eye,
      title: "Our Vision",
      subtitle: "Leading the AI-Powered Enterprise Revolution",
      description: "We envision a world where every enterprise leverages artificial intelligence to unlock unprecedented growth, efficiency, and innovation. Our vision is to be the trusted partner that makes AI transformation inevitable and irreversible.",
      details: [
        "Democratize access to enterprise-grade AI capabilities across all industries",
        "Establish new benchmarks for intelligent automation and machine learning adoption",
        "Create AI ecosystems that continuously learn, adapt, and optimize business operations",
        "Build the infrastructure layer that powers the next generation of digital enterprises",
        "Pioneer ethical AI frameworks that balance innovation with responsible deployment"
      ],
      color: "from-[#FFD93D] to-[#164B7D]",
      image: "https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      icon: Compass,
      title: "Our Philosophy",
      subtitle: "Intelligence Engineered for Enterprise Impact",
      description: "We believe AI should amplify human capability, not replace it. Our philosophy centers on building intelligent systems that are powerful yet practical, sophisticated yet accessible, and innovative yet proven.",
      details: [
        "Deploy AI where it delivers quantifiable business value, not for technology's sake",
        "Engineer solutions that scale from prototype to production without architectural rewrites",
        "Prioritize interpretable AI models that business leaders can understand and trust",
        "Build security and governance into every layer of our AI infrastructure",
        "Measure success by business outcomes achieved, not models deployed"
      ],
      color: "from-[#164B7D] to-[#FFD93D]",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    }
  ];

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden mt-16">
        {/* AI Tech Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080"
            alt="AI Technology"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#164B7D]/95 via-[#164B7D]/90 to-[#164B7D]/85"></div>
          <TechBackground />
          <DataStream />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <div className="w-32 h-32 bg-gradient-to-br from-[#164B7D] to-[#FFD93D] rounded-3xl rotate-12 flex items-center justify-center shadow-2xl p-4 border-4 border-white transform hover:rotate-0 transition-transform duration-500">
                  <img
                    src="/logo.png"
                    alt="AiNova-Edge"
                    className="w-20 h-20 object-contain"
                  />
                </div>
                <div className="absolute -inset-2 bg-gradient-to-r from-[#164B7D] to-[#FFD93D] rounded-3xl opacity-20 blur-xl animate-pulse"></div>
              </div>
            </div>

            <div className="inline-block mb-6">
              <span className="px-4 py-2 bg-[#FFD93D]/20 text-[#FFD93D] rounded-full text-sm font-semibold backdrop-blur-sm border border-[#FFD93D]/30">
                Who We Are
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white mb-8 leading-tight">
              Engineering Intelligence
              <span className="block text-[#FFD93D]">
                For Enterprise Impact
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-4xl mx-auto leading-relaxed">
              We architect production-grade AI systems that deliver measurable business outcomes. From neural networks to distributed computing, we transform data into decisive competitive advantage.
            </p>
            <Link to="/contact">
              <InteractiveButton size="large">
                <Rocket className="w-5 h-5 mr-2" />
                Partner With Us Today
              </InteractiveButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Philosophy */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-50/30 to-transparent"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-light font-display text-slate-800 mb-6">
              Our Foundation & Future
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Built on unwavering principles, driven by an ambitious vision, guided by proven philosophy.
            </p>
          </div>

          <div className="space-y-24">
            {missionVision.map((item, index) => (
              <div 
                key={index}
                className={`grid lg:grid-cols-2 gap-16 items-center animate-fade-in-up ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
                style={{ animationDelay: `${index * 300}ms` }}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mr-6 shadow-lg`}>
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-light font-display text-slate-800">{item.title}</h3>
                      <p className="text-lg text-[#FFD93D] font-light">{item.subtitle}</p>
                    </div>
                  </div>
                  
                  <p className="text-xl font-light text-gray-600 leading-relaxed mb-8">
                    {item.description}
                  </p>
                  
                  <div className="space-y-4">
                    {item.details.map((detail, detailIndex) => (
                      <div 
                        key={detailIndex}
                        className="flex items-start group animate-fade-in-up"
                        style={{ animationDelay: `${index * 300 + detailIndex * 100}ms` }}
                      >
                        <div className="w-2 h-2 bg-[#FFD93D] rounded-full mr-4 mt-3 group-hover:scale-150 transition-transform duration-300"></div>
                        <p className="font-light text-gray-700 leading-relaxed group-hover:text-slate-800 transition-colors duration-300">
                          {detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="relative">
                    <div className="w-full h-80 rounded-3xl shadow-2xl overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-800/20 to-transparent"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32 bg-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#164B7D] via-slate-800 to-slate-900"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-light font-display mb-6">
              Our Core Values Drive Everything We Do
            </h2>
            <p className="text-xl font-light text-gray-300 max-w-3xl mx-auto">
              These principles guide every decision we make and every service we provide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="group relative animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-500 hover:transform hover:-translate-y-3 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                  
                  <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg relative z-10`}>
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-light font-display mb-4 group-hover:text-[#FFD93D] transition-colors duration-300 relative z-10">
                    {value.title}
                  </h3>
                  <p className="font-light text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-300 relative z-10">
                    {value.description}
                  </p>
                  
                  <div className={`absolute -inset-1 bg-gradient-to-r ${value.color} rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-500`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-blue-50 to-slate-50"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-light font-display text-slate-800 mb-6">Our Impact in Numbers</h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Measurable results that reflect our commitment to excellence and client success.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="group animate-fade-in-up" style={{ animationDelay: '0ms' }}>
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:-translate-y-2 border border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-br from-[#164B7D] to-[#FFD93D] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-light text-[#164B7D] mb-4">
                  <AnimatedCounter end={250} suffix="+" />
                </div>
                <p className="text-xl font-light text-gray-600">Enterprise Clients</p>
              </div>
            </div>

            <div className="group animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:-translate-y-2 border border-yellow-100">
                <div className="w-16 h-16 bg-gradient-to-br from-[#FFD93D] to-[#164B7D] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-light text-[#FFD93D] mb-4">
                  <AnimatedCounter end={99.99} decimals={2} suffix="%" />
                </div>
                <p className="text-xl font-light text-gray-600">Platform Uptime</p>
              </div>
            </div>

            <div className="group animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:-translate-y-2 border border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-br from-[#164B7D] to-[#FFD93D] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-light text-[#164B7D] mb-4">
                  <AnimatedCounter end={50} suffix="M+" />
                </div>
                <p className="text-xl font-light text-gray-600">AI Transactions Daily</p>
              </div>
            </div>

            <div className="group animate-fade-in-up" style={{ animationDelay: '600ms' }}>
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:-translate-y-2 border border-yellow-100">
                <div className="w-16 h-16 bg-gradient-to-br from-[#FFD93D] to-[#164B7D] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl md:text-5xl font-light text-[#FFD93D] mb-4">
                  <AnimatedCounter end={15} suffix="+ Years" />
                </div>
                <p className="text-xl font-light text-gray-600">AI Innovation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#164B7D] via-slate-800 to-slate-900"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in-up">
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-[#FFD93D] to-[#164B7D] rounded-2xl flex items-center justify-center shadow-2xl">
                  <Rocket className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -inset-2 bg-gradient-to-r from-[#FFD93D] to-[#164B7D] rounded-2xl opacity-20 blur-lg animate-pulse"></div>
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-light font-display mb-8">Ready to Accelerate Your AI Transformation?</h2>
            <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-300">
              Partner with us to deploy enterprise AI solutions that deliver measurable business impact from day one.
            </p>
            <Link to="/contact">
              <InteractiveButton size="large" variant="light">
                <Zap className="w-5 h-5 mr-2" />
                Start the Transformation
              </InteractiveButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
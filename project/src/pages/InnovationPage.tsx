import React from 'react';
import { Zap, Brain, Rocket, Target, Users, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PremiumBackground from '../components/PremiumBackground';
import InteractiveButton from '../components/InteractiveButton';

const InnovationPage: React.FC = () => {
  const innovations = [
    {
      icon: Brain,
      title: "AutoML Platform",
      description: "Enterprise AutoML platform that democratizes machine learning. Automated feature engineering, model selection, and hyperparameter optimization at scale.",
      features: [
        "Automated feature engineering and selection",
        "Multi-algorithm model training and comparison",
        "Neural architecture search (NAS)",
        "Automated hyperparameter optimization",
        "Model explainability and interpretability",
        "Production deployment automation"
      ],
      status: "Production Ready",
      users: "Enterprise Deployment"
    },
    {
      icon: Rocket,
      title: "Real-Time ML Inference Engine",
      description: "High-performance ML inference platform delivering sub-10ms latency at scale. Optimized for enterprise workloads with intelligent caching and load balancing.",
      features: [
        "Sub-10ms inference latency",
        "Auto-scaling GPU/CPU clusters",
        "Model version management and A/B testing",
        "Intelligent request batching",
        "Multi-model serving optimization",
        "Real-time monitoring and alerting"
      ],
      status: "Production Ready",
      users: "Billions of predictions/day"
    },
    {
      icon: Target,
      title: "Federated Learning Framework",
      description: "Privacy-preserving machine learning framework enabling collaborative model training across distributed data sources without centralizing sensitive data.",
      features: [
        "Secure multi-party computation",
        "Differential privacy guarantees",
        "Distributed model aggregation",
        "Edge device optimization",
        "Encrypted gradient exchange",
        "Regulatory compliance automation"
      ],
      status: "Research & Development",
      users: "Pilot Programs Active"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 to-blue-50">
        <PremiumBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-800 mb-8 leading-tight">
              AI Innovation Lab
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#164B7D] to-[#FFD93D] animate-gradient">
                Building the Future
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed">
              Research-driven AI innovation. Developing next-generation machine learning systems, platforms, and frameworks that push the boundaries of enterprise AI.
            </p>
            <Link to="/contact">
              <InteractiveButton size="large">
                <Rocket className="w-5 h-5 mr-2" />
                Explore AI Innovation
              </InteractiveButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Innovation Showcase */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              AI Research & Innovation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pioneering AI platforms and frameworks built to solve complex enterprise challenges. Research-backed solutions deployed at production scale.
            </p>
          </div>

          <div className="space-y-24">
            {innovations.map((innovation, index) => (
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
                    <div className={`w-16 h-16 bg-gradient-to-br from-[#164B7D] to-[#FFD93D] rounded-2xl flex items-center justify-center mr-6 shadow-lg animate-pulse`}>
                      <innovation.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-slate-800">{innovation.title}</h3>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="px-3 py-1 bg-[#FFD93D] bg-opacity-20 text-[#164B7D] rounded-full text-sm font-medium">
                          {innovation.status}
                        </span>
                        <span className="text-gray-500 text-sm">{innovation.users}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-xl text-gray-600 leading-relaxed mb-8">
                    {innovation.description}
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <h4 className="text-lg font-semibold text-slate-800">Key Features:</h4>
                    {innovation.features.map((feature, featureIndex) => (
                      <div 
                        key={featureIndex}
                        className="flex items-start group animate-fade-in-up"
                        style={{ animationDelay: `${index * 300 + featureIndex * 100}ms` }}
                      >
                        <div className="w-2 h-2 bg-[#FFD93D] rounded-full mr-4 mt-3 group-hover:scale-150 transition-transform duration-300"></div>
                        <p className="text-gray-700 leading-relaxed group-hover:text-slate-800 transition-colors duration-300">
                          {feature}
                        </p>
                      </div>
                    ))}
                  </div>

                  <Link to="/contact">
                    <InteractiveButton variant="outline">
                      Explore Platform
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </InteractiveButton>
                  </Link>
                </div>

                {/* Visual Element */}
                <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="relative">
                    <div className="w-full h-80 bg-gradient-to-br from-[#164B7D] to-[#FFD93D] rounded-3xl shadow-2xl overflow-hidden">
                      <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <innovation.icon className="w-32 h-32 text-white/80" />
                      </div>

                      {/* Animated Particles */}
                      {[...Array(12)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-3 h-3 bg-white/30 rounded-full animate-ping"
                          style={{
                            left: `${20 + Math.random() * 60}%`,
                            top: `${20 + Math.random() * 60}%`,
                            animationDelay: `${Math.random() * 2}s`,
                            animationDuration: `${2 + Math.random()}s`
                          }}
                        />
                      ))}
                    </div>

                    {/* Glow Effect */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-[#164B7D] to-[#FFD93D] rounded-3xl opacity-20 blur-xl animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Stats */}
      <section className="py-24 bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Research Impact</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Measurable outcomes from AI research and production deployments across enterprise environments.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="group animate-fade-in-up">
              <div className="bg-white/10 p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 hover:transform hover:-translate-y-2">
                <div className="text-4xl font-bold text-[#FFD93D] mb-4">25+</div>
                <p className="text-xl text-gray-300">AI Research Projects</p>
              </div>
            </div>

            <div className="group animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="bg-white/10 p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 hover:transform hover:-translate-y-2">
                <div className="text-4xl font-bold text-[#FFD93D] mb-4">100+</div>
                <p className="text-xl text-gray-300">ML Models Deployed</p>
              </div>
            </div>

            <div className="group animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <div className="bg-white/10 p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 hover:transform hover:-translate-y-2">
                <div className="text-4xl font-bold text-[#FFD93D] mb-4">10B+</div>
                <p className="text-xl text-gray-300">Daily Predictions</p>
              </div>
            </div>

            <div className="group animate-fade-in-up" style={{ animationDelay: '600ms' }}>
              <div className="bg-white/10 p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 hover:transform hover:-translate-y-2">
                <div className="text-4xl font-bold text-[#FFD93D] mb-4">15+</div>
                <p className="text-xl text-gray-300">Published Papers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#164B7D] via-slate-800 to-[#164B7D]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Build the Next Generation of AI</h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto text-gray-300">
              Collaborate on cutting-edge AI research. Deploy production-grade ML systems that deliver measurable business impact.
            </p>
            <Link to="/contact">
              <InteractiveButton size="large" variant="light">
                <Brain className="w-5 h-5 mr-2" />
                Partner with Our Research Team
              </InteractiveButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InnovationPage;
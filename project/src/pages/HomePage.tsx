import React, { useState, useEffect } from 'react';
import { Shield, Zap, Cloud, Users, ChevronRight, CheckCircle, TrendingUp, Lock, Server, Brain, ArrowRight, Star, Quote, ChevronLeft, Cpu, Network, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedCounter from '../components/AnimatedCounter';
import InteractiveButton from '../components/InteractiveButton';
import TrustedPartners from '../components/TrustedPartners';
import TechBackground from '../components/TechBackground';
import DataStream from '../components/DataStream';

const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080",
      title: "Next-Generation AI Solutions",
      subtitle: "Deploy production-ready machine learning systems that scale seamlessly across your enterprise infrastructure."
    },
    {
      image: "https://images.pexels.com/photos/8438918/pexels-photo-8438918.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080",
      title: "Intelligent Data Ecosystems",
      subtitle: "Build real-time data pipelines and analytics platforms engineered for petabyte-scale performance and reliability."
    },
    {
      image: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080",
      title: "Cloud-Native AI Architecture",
      subtitle: "Modernize legacy systems with microservices, containerization, and serverless computing optimized for AI workloads."
    },
    {
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080",
      title: "Enterprise MLOps Excellence",
      subtitle: "Implement continuous integration and deployment pipelines for machine learning models with automated monitoring and retraining."
    }
  ];

  const services = [
    {
      icon: Cpu,
      title: "Machine Learning Engineering",
      description: "Production-grade ML pipelines with automated feature engineering, model versioning, and A/B testing frameworks for continuous improvement."
    },
    {
      icon: Network,
      title: "Real-Time Data Platforms",
      description: "Event-driven architectures processing millions of transactions per second with Apache Kafka, Flink, and distributed streaming systems."
    },
    {
      icon: TrendingUp,
      title: "Predictive Analytics",
      description: "Statistical forecasting models and time-series analysis delivering actionable business intelligence with 95%+ accuracy confidence intervals."
    },
    {
      icon: Brain,
      title: "Deep Learning Systems",
      description: "Custom neural networks for computer vision, NLP, and recommendation engines trained on GPU clusters with TensorFlow and PyTorch."
    },
    {
      icon: Users,
      title: "AI Talent Deployment",
      description: "On-demand access to specialized ML engineers, data scientists, and AI architects with advanced degrees from top universities."
    },
    {
      icon: Shield,
      title: "MLOps Infrastructure",
      description: "Kubernetes-orchestrated model deployment, monitoring, and retraining with CI/CD pipelines ensuring 99.95% uptime SLAs."
    }
  ];

  const industries = [
    { name: "Financial Services", description: "AI-powered risk analytics" },
    { name: "Healthcare", description: "Intelligent diagnostic systems" },
    { name: "Manufacturing", description: "Predictive maintenance AI" },
    { name: "Retail", description: "Customer intelligence platforms" },
    { name: "Legal Services", description: "Document analysis automation" },
    { name: "Government", description: "Secure cloud infrastructure" },
    { name: "Education", description: "Adaptive learning systems" },
    { name: "Professional Services", description: "Workflow optimization AI" }
  ];

  const testimonials = [
    {
      quote: "AiNova-Edge deployed a real-time fraud detection system processing 2 million transactions daily with 99.7% accuracy. Their deep learning expertise exceeded our expectations.",
      author: "David Martinez",
      position: "Head of Data Science",
      company: "Nexus Financial Group",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=400"
    },
    {
      quote: "The MLOps infrastructure they built reduced our model deployment time from weeks to hours. Their Kubernetes expertise and automation frameworks are world-class.",
      author: "Lisa Chen",
      position: "VP of AI Engineering",
      company: "TechCore Industries",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=400"
    },
    {
      quote: "Their computer vision models achieved 96% accuracy in our manufacturing defect detection system. The ROI was realized within 4 months of production deployment.",
      author: "Robert Kim",
      position: "Director of Operations",
      company: "Precision Manufacturing Ltd",
      image: "https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=400&h=400"
    }
  ];

  const blogPosts = [
    {
      title: "Scaling AI Infrastructure for Enterprise Workloads",
      excerpt: "Best practices for deploying production-grade AI systems that handle enterprise-level data processing and real-time inference.",
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600",
      date: "January 28, 2025",
      category: "AI Infrastructure"
    },
    {
      title: "Machine Learning Operations: From Development to Production",
      excerpt: "Implementing MLOps frameworks that ensure reliable, scalable, and maintainable machine learning systems in production environments.",
      image: "https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=800&h=600",
      date: "January 21, 2025",
      category: "Machine Learning"
    },
    {
      title: "Data Architecture Patterns for Modern Enterprises",
      excerpt: "Designing resilient data platforms that support analytics, AI, and business intelligence across distributed enterprise systems.",
      image: "https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=800&h=600",
      date: "January 15, 2025",
      category: "Data Engineering"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Carousel */}
      <section className="relative h-screen overflow-hidden mt-16">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#164B7D]/95 via-[#164B7D]/85 to-[#164B7D]/70"></div>
            </div>

            {/* Animated Tech Effects */}
            <div className="absolute inset-0">
              <TechBackground />
              <DataStream />

              {/* Sliding Tech Grid */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'linear-gradient(rgba(255, 217, 61, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 217, 61, 0.1) 1px, transparent 1px)',
                  backgroundSize: '50px 50px',
                  animation: 'slideGrid 20s linear infinite'
                }}></div>
              </div>
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl">
                  <div className="inline-block mb-6 animate-fade-in-up">
                    <span className="px-4 py-2 bg-[#FFD93D]/20 text-[#FFD93D] rounded-full text-sm font-semibold backdrop-blur-sm border border-[#FFD93D]/30">
                      Pioneering AI Innovation
                    </span>
                  </div>
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl text-gray-100 mb-10 leading-relaxed animate-fade-in-up max-w-3xl" style={{ animationDelay: '200ms' }}>
                    {slide.subtitle}
                  </p>
                  <div className="animate-fade-in-up flex gap-4" style={{ animationDelay: '400ms' }}>
                    <Link to="/contact">
                      <button className="px-8 py-4 bg-[#FFD93D] hover:bg-white text-[#164B7D] font-bold rounded-lg shadow-2xl hover:shadow-[#FFD93D]/50 transition-all duration-300 hover:transform hover:-translate-y-1 flex items-center group">
                        Get Started
                        <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </Link>
                    <Link to="/services">
                      <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg backdrop-blur-md border-2 border-white/30 hover:border-[#FFD93D]/50 transition-all duration-300 flex items-center group">
                        Explore Solutions
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Controls */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-[#FFD93D] w-12 shadow-lg shadow-[#FFD93D]/50' : 'bg-white/30 w-2 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/10 hover:bg-[#FFD93D] text-white p-3 rounded-full transition-all duration-300 backdrop-blur-md border border-white/20 hover:border-[#FFD93D] hover:scale-110"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/10 hover:bg-[#FFD93D] text-white p-3 rounded-full transition-all duration-300 backdrop-blur-md border border-white/20 hover:border-[#FFD93D] hover:scale-110"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-slate-50"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-[#FFD93D]/10 text-[#FFD93D] rounded-full text-sm font-semibold border border-[#FFD93D]/20">
                Proven Track Record
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-[#164B7D] mb-6">
              Enterprise Technology Leadership
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Delivering measurable results through advanced AI, cloud infrastructure, and digital transformation expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-10 rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300 animate-fade-in-up border border-gray-100 hover:border-[#FFD93D]/30 group" style={{ animationDelay: '100ms' }}>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#FFD93D] to-[#FFD93D]/70 rounded-xl mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-5xl font-bold text-[#164B7D] mb-4">
                <AnimatedCounter end={500} suffix="+" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-[#164B7D]">Enterprise Clients</h3>
              <p className="text-gray-600">Global organizations trust our technology solutions</p>
            </div>

            <div className="p-10 rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300 animate-fade-in-up border border-gray-100 hover:border-[#FFD93D]/30 group" style={{ animationDelay: '200ms' }}>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#FFD93D] to-[#FFD93D]/70 rounded-xl mb-6 group-hover:scale-110 transition-transform">
                <Star className="w-8 h-8 text-white" />
              </div>
              <div className="text-5xl font-bold text-[#164B7D] mb-4">
                <AnimatedCounter end={98} suffix="%" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-[#164B7D]">Client Satisfaction</h3>
              <p className="text-gray-600">Consistently exceeding expectations</p>
            </div>

            <div className="p-10 rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300 animate-fade-in-up border border-gray-100 hover:border-[#FFD93D]/30 group" style={{ animationDelay: '300ms' }}>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#FFD93D] to-[#FFD93D]/70 rounded-xl mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div className="text-5xl font-bold text-[#164B7D] mb-4">24/7</div>
              <h3 className="text-xl font-bold mb-2 text-[#164B7D]">Global Support</h3>
              <p className="text-gray-600">Round-the-clock technical assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Partners */}
      <TrustedPartners />

      {/* Services Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Subtle Tech Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #164B7D 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-[#FFD93D]/10 text-[#FFD93D] rounded-full text-sm font-semibold border border-[#FFD93D]/20">
                Our Services
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6 text-[#164B7D]">Enterprise Technology Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive AI and digital transformation services engineered for enterprise scale and performance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="p-8 rounded-2xl bg-white hover:bg-gray-50 shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:-translate-y-2 group animate-fade-in-up border border-gray-100 hover:border-[#FFD93D]/30"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#164B7D] to-[#0A3D62] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#FFD93D]/20 transition-all duration-300">
                    <Icon className="w-8 h-8 text-[#FFD93D]" />
                  </div>
                  <h3 className="text-2xl font-bold font-display mb-4 text-[#164B7D] group-hover:text-[#FFD93D] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
            <Link to="/services">
              <button className="px-8 py-4 bg-[#FFD93D] hover:bg-[#164B7D] text-[#164B7D] hover:text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center mx-auto group">
                View All Services
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-slate-100 relative overflow-hidden">
        {/* Subtle Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #164B7D 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-[#FFD93D]/10 text-[#FFD93D] rounded-full text-sm font-semibold border border-[#FFD93D]/20">
                Industry Expertise
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6 text-[#164B7D]">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized solutions tailored to industry-specific challenges and regulatory requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-white hover:shadow-xl transition-all duration-300 group animate-fade-in-up border border-gray-200 hover:border-[#FFD93D]/50 hover:transform hover:-translate-y-1"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="w-12 h-1 bg-gradient-to-r from-[#FFD93D] to-[#164B7D] rounded-full mb-4"></div>
                <h3 className="text-lg font-bold mb-2 text-[#164B7D] group-hover:text-[#FFD93D] transition-colors duration-300">
                  {industry.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {industry.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <Link to="/industries">
              <button className="px-8 py-4 bg-[#FFD93D] hover:bg-[#164B7D] text-[#164B7D] hover:text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center mx-auto group">
                Explore Industries
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-[#164B7D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">Client Success Stories</h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Trusted by leading enterprises to deliver mission-critical technology solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="backdrop-blur-sm p-8 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/15 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <Quote className="w-10 h-10 mb-6 text-[#FFD93D]" />
                <p className="text-gray-100 leading-relaxed mb-6 text-lg">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center pt-6 border-t border-white/20">
                  <div>
                    <p className="font-bold text-white text-lg">{testimonial.author}</p>
                    <p className="text-sm text-gray-300">{testimonial.position}</p>
                    <p className="text-sm text-[#FFD93D]">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Subtle Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #164B7D 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-[#FFD93D]/10 text-[#FFD93D] rounded-full text-sm font-semibold border border-[#FFD93D]/20">
                Latest Insights
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6 text-[#164B7D]">Technology Insights</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expert perspectives on AI, machine learning, and enterprise technology trends.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:-translate-y-2 overflow-hidden group animate-fade-in-up border border-gray-100 hover:border-[#FFD93D]/30"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-[#164B7D] to-[#0A3D62]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-[#FFD93D] text-[#164B7D] px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-[#FFD93D] mb-3 font-medium">{post.date}</p>
                  <h3 className="text-xl font-bold mb-3 text-[#164B7D] group-hover:text-[#FFD93D] transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: '450ms' }}>
            <Link to="/insights">
              <button className="px-8 py-4 bg-[#FFD93D] hover:bg-[#164B7D] text-[#164B7D] hover:text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center mx-auto group">
                Read More Insights
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#164B7D] via-[#0A3D62] to-[#0A3D62]">
          <TechBackground />
          <DataStream />
        </div>
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(253, 184, 19, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(253, 184, 19, 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            animation: 'slideGrid 20s linear infinite'
          }}></div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in-up">
            <div className="inline-block mb-6">
              <span className="px-4 py-2 bg-[#FFD93D]/20 text-[#FFD93D] rounded-full text-sm font-semibold backdrop-blur-sm border border-[#FFD93D]/30">
                Start Your Digital Journey
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-8">Ready to Transform Your Enterprise?</h2>
            <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-gray-200">
              Partner with AiNova-Edge to deploy cutting-edge AI and digital solutions that deliver measurable business impact.
            </p>
            <Link to="/contact">
              <button className="px-10 py-5 bg-[#FFD93D] hover:bg-white text-[#164B7D] font-bold rounded-lg shadow-2xl hover:shadow-[#FFD93D]/50 transition-all duration-300 hover:transform hover:-translate-y-1 flex items-center mx-auto text-lg group">
                Schedule a Consultation
                <ChevronRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

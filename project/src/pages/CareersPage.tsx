import React from 'react';
import { Users, Heart, TrendingUp, Award, MapPin, Clock, DollarSign, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import PremiumBackground from '../components/PremiumBackground';
import InteractiveButton from '../components/InteractiveButton';
import TechBackground from '../components/TechBackground';
import DataStream from '../components/DataStream';

const CareersPage: React.FC = () => {
  const benefits = [
    {
      icon: Heart,
      title: "Cutting-Edge Technology",
      description: "Work with the latest AI frameworks, cloud platforms, and enterprise-scale data systems. Access to GPU clusters and research resources."
    },
    {
      icon: TrendingUp,
      title: "Rapid Career Growth",
      description: "Fast-track advancement opportunities. Lead high-impact AI projects, publish research, and present at conferences."
    },
    {
      icon: DollarSign,
      title: "Top-Tier Compensation",
      description: "Market-leading salaries with equity participation, annual bonuses tied to impact, and comprehensive benefits."
    },
    {
      icon: Clock,
      title: "Flexible Remote Work",
      description: "Remote-first culture with flexible hours. Focus on results, not location. Unlimited PTO and family-first policies."
    }
  ];

  const openPositions = [
    {
      title: "Senior Machine Learning Engineer",
      department: "AI/ML",
      location: "Remote / Frisco, TX",
      type: "Full-time",
      experience: "5+ years",
      description: "Design and deploy production ML systems at scale. Build intelligent automation solutions for enterprise clients."
    },
    {
      title: "Lead Data Engineer",
      department: "Data Engineering",
      location: "Remote / Frisco, TX",
      type: "Full-time",
      experience: "6+ years",
      description: "Architect modern data platforms using cloud-native technologies. Lead data pipeline development and optimization."
    },
    {
      title: "AI Research Scientist",
      department: "Research & Innovation",
      location: "Remote / Frisco, TX",
      type: "Full-time",
      experience: "PhD + 3 years",
      description: "Conduct cutting-edge AI research. Develop novel algorithms and publish in top-tier conferences."
    },
    {
      title: "Cloud Solutions Architect",
      department: "Cloud Engineering",
      location: "Remote / Frisco, TX",
      type: "Full-time",
      experience: "7+ years",
      description: "Design enterprise cloud architectures for AI workloads. Lead cloud transformation initiatives for Fortune 500 clients."
    },
    {
      title: "Principal Data Scientist",
      department: "Analytics",
      location: "Remote / Frisco, TX",
      type: "Full-time",
      experience: "8+ years",
      description: "Lead analytics strategy and advanced modeling initiatives. Drive data-driven decision-making across client organizations."
    },
    {
      title: "MLOps Engineer",
      department: "AI Operations",
      location: "Remote / Frisco, TX",
      type: "Full-time",
      experience: "4+ years",
      description: "Build and maintain ML infrastructure. Automate model deployment, monitoring, and lifecycle management."
    }
  ];

  const values = [
    {
      title: "AI Innovation Leadership",
      description: "Drive the future of enterprise AI. Work on groundbreaking projects that set industry standards."
    },
    {
      title: "Technical Excellence",
      description: "World-class engineering culture. Code reviews, pair programming, and continuous technical improvement."
    },
    {
      title: "Research & Learning",
      description: "Dedicated research time. Conference attendance, paper publication, and continuous skill development."
    },
    {
      title: "Impact-Driven Work",
      description: "Build AI systems that transform industries. Measurable business impact and technical innovation at scale."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden mt-16">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080)' }}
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
              <span className="text-[#164B7D] font-bold text-sm uppercase tracking-wider">Join Our Team</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display text-white mb-8 leading-tight">
              Shape the Future of
              <span className="block text-[#FFD93D] mt-2">
                Artificial Intelligence
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-4xl mx-auto leading-relaxed">
              Join world-class ML engineers, data scientists, and AI researchers building production systems that transform industries at scale.
            </p>
            <InteractiveButton size="large" variant="light">
              <Briefcase className="w-5 h-5 mr-2" />
              Explore Open Roles
            </InteractiveButton>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-800 mb-6">
              Why Join AiNova-Edge?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Work on cutting-edge AI projects with industry-leading teams. Competitive compensation, rapid growth, and meaningful technical impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:transform hover:-translate-y-2 group animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#164B7D] to-[#FFD93D] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-[#164B7D] transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-800 mb-6">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide our culture and drive our success as a team.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <h3 className="text-2xl font-bold font-display text-slate-800 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-800 mb-6">Open Positions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover exciting opportunities to grow your career with us.
            </p>
          </div>

          <div className="grid gap-6">
            {openPositions.map((position, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1 border border-gray-100 hover:border-[#FFD93D] animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <h3 className="text-2xl font-bold font-display text-slate-800">{position.title}</h3>
                      <span className="px-3 py-1 bg-[#FFD93D] bg-opacity-20 text-[#164B7D] rounded-full text-sm font-medium">
                        {position.department}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">{position.description}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {position.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {position.type}
                      </div>
                      <div className="flex items-center">
                        <Award className="w-4 h-4 mr-1" />
                        {position.experience}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 lg:mt-0 lg:ml-8">
                    <Link to="/contact">
                      <InteractiveButton>
                        Apply Now
                      </InteractiveButton>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
            <p className="text-gray-600 mb-6">Don't see a position that fits? We're always looking for talented individuals.</p>
            <Link to="/contact">
              <InteractiveButton variant="outline" size="large">
                Send Us Your Resume
              </InteractiveButton>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#164B7D] via-slate-800 to-[#164B7D]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-8">Join the AI Revolution</h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto text-gray-300">
              Build production AI systems that transform enterprises. Work with cutting-edge technology and world-class teams.
            </p>
            <Link to="/contact">
              <InteractiveButton size="large" variant="light">
                <Users className="w-5 h-5 mr-2" />
                Apply Now
              </InteractiveButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareersPage;
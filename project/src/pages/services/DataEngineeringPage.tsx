import React from 'react';
import { CheckCircle, Database, BarChart3, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import InteractiveButton from '../../components/InteractiveButton';
import TrustedPartners from '../../components/TrustedPartners';

const DataEngineeringPage: React.FC = () => {
  const benefits = [
    "Production-grade data pipelines with automated orchestration",
    "Real-time streaming infrastructure for operational analytics",
    "Enterprise data governance with lineage tracking",
    "Cost-optimized cloud data architectures",
    "Security and compliance controls at every layer",
    "Sub-second query performance on petabyte-scale datasets"
  ];

  const services = [
    {
      title: "Data Pipeline Engineering",
      description: "Build fault-tolerant, scalable data pipelines with automated orchestration, monitoring, and recovery for enterprise workloads.",
      image: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Modern Data Warehouse",
      description: "Design and implement cloud-native data warehouses optimized for analytical performance, scalability, and cost efficiency.",
      image: "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "ETL/ELT Architecture",
      description: "Enterprise data integration solutions that unify disparate sources with comprehensive transformation and quality validation.",
      image: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
    },
    {
      title: "Streaming Data Platforms",
      description: "Real-time data streaming infrastructure using Kafka, Kinesis, and Pulsar for event-driven architectures.",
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
                Data Engineering
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#164B7D] to-[#FFD93D]">
                  Solutions
                </span>
              </h1>
              <p className="text-xl font-light text-gray-600 mb-8 leading-relaxed">
                Build enterprise data infrastructure that powers analytics and AI at scale. Deploy production-grade pipelines, modern data warehouses, and real-time streaming platforms.
              </p>
              <Link to="/contact">
                <InteractiveButton size="large">
                  <Database className="w-5 h-5 mr-2" />
                  Build Your Data Infrastructure
                </InteractiveButton>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="Data Engineering"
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
              Enterprise Data Infrastructure
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Deploy data engineering solutions that deliver reliability, scalability, and performance for mission-critical analytics and AI workloads.
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto">
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Enterprise data engineering requires robust architecture, rigorous quality controls, and production-grade operations. Our data infrastructure solutions transform disparate data sources into unified, governed platforms that support advanced analytics, machine learning, and operational intelligence. We architect systems that handle petabyte-scale datasets while maintaining sub-second query performance and ensuring data quality at every layer.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Our engineering teams bring expertise in modern data technologies including Apache Spark for distributed processing, Kafka and Kinesis for real-time streaming, Airflow and Prefect for orchestration, and cloud-native platforms from AWS, Azure, and Google Cloud. We design architectures optimized for performance, reliability, and cost efficiency—implementing data lakes, lakehouses, and modern data warehouses that serve as the foundation for enterprise analytics.
              </p>
              <p className="text-lg font-light text-gray-700 leading-relaxed mb-6">
                Every implementation follows engineering best practices: automated testing and deployment, comprehensive monitoring and alerting, data lineage tracking, quality validation frameworks, and security controls that ensure compliance with regulatory requirements. The result is data infrastructure that operates reliably at scale while providing the flexibility to adapt as business requirements evolve.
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
              Our Data Engineering Services
            </h2>
            <p className="text-xl font-light text-gray-600 max-w-3xl mx-auto">
              Comprehensive data engineering solutions to build, maintain, and optimize your data infrastructure.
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
          <h2 className="text-4xl md:text-5xl font-light mb-8">Build Production-Grade Data Infrastructure</h2>
          <p className="text-xl font-light mb-10 max-w-2xl mx-auto text-gray-300">
            Deploy enterprise data platforms that power analytics and AI at scale with reliability, performance, and governance.
          </p>
          <Link to="/contact">
            <InteractiveButton size="large" variant="light">
              <BarChart3 className="w-5 h-5 mr-2" />
              Start Your Data Journey
            </InteractiveButton>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default DataEngineeringPage;
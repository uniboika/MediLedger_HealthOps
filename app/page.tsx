"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Shield,
  Activity,
  Network,
  ArrowRight,
  CheckCircle,
  Lock,
  Zap,
  Users,
  Menu,
  X,
  Star,
  TrendingUp,
  Globe,
  Award,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqData = [
    {
      question:
        "What's the difference between this project and a traditional EMR system?",
      answer:
        "Our system is decentralized and uses Hedera Hashgraph for secure, tamper-proof storage, unlike centralized EMRs that rely on single-point databases. This provides better security, interoperability, and eliminates single points of failure while ensuring data integrity through cryptographic consensus.",
    },
    {
      question: "Is my health data private and secure?",
      answer:
        "Yes, absolutely. Only authorized parties can access encrypted data through our advanced ED25519 cryptography and AES encryption standards. All data is encrypted both in transit and at rest, with granular access controls ensuring HIPAA compliance and patient privacy protection.",
    },
    {
      question: "How does blockchain technology help healthcare?",
      answer:
        "Blockchain ensures transparent, secure, and verifiable transactions for health data, drug supply chains, and medical records. It creates an immutable audit trail, prevents data tampering, enables secure data sharing between providers, and ensures the authenticity of medications throughout the supply chain.",
    },
    {
      question: "Can this integrate with my hospital's current system?",
      answer:
        "Yes, MediLedger HealthOps is built for seamless interoperability with existing healthcare systems. Our platform supports standard healthcare data formats (HL7, FHIR) and provides robust APIs for integration with current EMRs, practice management systems, and other healthcare technologies.",
    },
    {
      question:
        "What makes Hedera Hashgraph better than other blockchain platforms?",
      answer:
        "Hedera offers superior performance with 10,000+ transactions per second, low and predictable fees, and enterprise-grade security. Unlike traditional blockchains, Hedera's consensus mechanism is more energy-efficient, provides finality in seconds, and is governed by leading global organizations, making it ideal for healthcare applications.",
    },
  ];

  return (
    <div className="min-h-screen" data-aos="fade">
      {/* Navigation Header */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-between h-16">
            <div className="font-bold text-xl text-slate-900" data-aos="fade-right" data-aos-delay="100">
              MediLedger <span className="text-blue-600">HealthOps</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8" data-aos="fade-left" data-aos-delay="200">
              <button
                onClick={() => scrollToSection("home")}
                className="text-slate-700 hover:text-blue-600 transition-colors duration-200"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("features")}
                className="text-slate-700 hover:text-blue-600 transition-colors duration-200"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-slate-700 hover:text-blue-600 transition-colors duration-200"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("benefits")}
                className="text-slate-700 hover:text-blue-600 transition-colors duration-200"
              >
                Benefits
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="text-slate-700 hover:text-blue-600 transition-colors duration-200"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-slate-700 hover:text-blue-600 transition-colors duration-200"
              >
                Contact
              </button>
              <Button
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
              >
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors duration-200"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-16 left-0 right-0 bg-white shadow-lg border-t animate-in slide-in-from-top-2 duration-200">
              <div className="px-6 py-4 space-y-4">
                <button
                  onClick={() => scrollToSection("home")}
                  className="block w-full text-left text-slate-700 hover:text-blue-600 transition-colors duration-200"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("features")}
                  className="block w-full text-left text-slate-700 hover:text-blue-600 transition-colors duration-200"
                >
                  Features
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="block w-full text-left text-slate-700 hover:text-blue-600 transition-colors duration-200"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("benefits")}
                  className="block w-full text-left text-slate-700 hover:text-blue-600 transition-colors duration-200"
                >
                  Benefits
                </button>
                <button
                  onClick={() => scrollToSection("faq")}
                  className="block w-full text-left text-slate-700 hover:text-blue-600 transition-colors duration-200"
                >
                  FAQ
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="block w-full text-left text-slate-700 hover:text-blue-600 transition-colors duration-200"
                >
                  Contact
                </button>
                <Button
                  size="sm"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                >
                  Get Started
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <section id="home" className="relative px-6 pt-20 pb-20 overflow-hidden" data-aos="fade">
        {/* Full-width Background */}
        <div className="absolute inset-0 -z-20">
          <img
            src="/healthcare-tech-background.png"
            alt="Healthcare Technology Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/90 via-white/95 to-cyan-50/90"></div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-cyan-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-green-100 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-pulse delay-2000"></div>
        </div>

        <div className="mx-auto max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            {/* Hero Text Side */}
            <div data-aos="fade-right" data-aos-delay="100">
              <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl text-slate-900 mb-6 leading-tight" data-aos="fade-up" data-aos-delay="200">
                Revolutionizing Healthcare Data & Drug Traceability with{" "}
                <span className="text-blue-600">Hedera</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed" data-aos="fade-up" data-aos-delay="300">
                Secure patient data management, end-to-end drug supply chain
                tracking, and interoperable health records—all powered by the
                speed and security of Hedera Hashgraph.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8" data-aos="fade-up" data-aos-delay="400">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-4 text-lg rounded-xl bg-transparent hover:scale-105 transition-all duration-300"
                >
                  Watch Demo
                </Button>
              </div>
            </div>

            {/* Hero Image Side */}
            <div data-aos="fade-left" data-aos-delay="500">
              <div className="relative">
                <img
                  src="/hero.png"
                  alt="Healthcare Digital Technology - Secure Patient Data and Drug Traceability"
                  className="w-full h-auto rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105" data-aos="zoom-in" data-aos-delay="600"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 via-transparent to-cyan-600/10 rounded-3xl"></div>

                {/* Floating Elements */}
                {/* <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
                  <Shield className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center shadow-lg animate-pulse">
                  <Activity className="h-8 w-8 text-white" />
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-20 bg-white" data-aos="fade-up" data-aos-offset="100">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-4">
              Secure. Scalable. Seamless.
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
              Built for the future of healthcare operations with
              enterprise-grade security and reliability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl bg-gradient-to-br from-blue-50 to-white group hover:scale-105" data-aos="fade-up" data-aos-delay="300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-xl md:text-2xl text-slate-900 mb-4">
                  Secure Patient Data
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  End-to-end encryption with ED25519 cryptography ensures
                  patient privacy and HIPAA compliance across all healthcare
                  interactions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl bg-gradient-to-br from-cyan-50 to-white group hover:scale-105" data-aos="fade-up" data-aos-delay="400">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Activity className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-xl md:text-2xl text-slate-900 mb-4">
                  Drug Traceability
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Complete supply chain visibility from manufacturer to patient,
                  preventing counterfeit drugs and ensuring medication
                  authenticity.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl bg-gradient-to-br from-green-50 to-white group hover:scale-105" data-aos="fade-up" data-aos-delay="500">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Network className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-xl md:text-2xl text-slate-900 mb-4">
                  Health Record Interoperability
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Seamless data exchange between healthcare providers, enabling
                  better patient outcomes and coordinated care.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20 bg-slate-50" data-aos="fade-up" data-aos-offset="100">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-6" data-aos="fade-up" data-aos-delay="200">
                About MediLedger HealthOps
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed" data-aos="fade-up" data-aos-delay="250">
                MediLedger HealthOps is a revolutionary designed to address the
                most critical challenges in modern healthcare: data security,
                drug authenticity, and system interoperability.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed" data-aos="fade-up" data-aos-delay="300">
                platform leverages the power of distributed ledger technology to
                create an immutable, transparent, and secure ecosystem where
                healthcare providers, pharmaceutical companies, and patients can
                interact with complete trust and confidence.
              </p>
              {/* <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                  <span className="text-slate-700">Founded by healthcare and blockchain experts</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                  <span className="text-slate-700">Trusted by leading healthcare institutions</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                  <span className="text-slate-700">Compliant with global healthcare standards</span>
                </div>
              </div> */}
            </div>
            <div className="relative">
              <img
                src="/healthcare-digital-technology.png"
                alt="Healthcare Technology"
                className="rounded-2xl shadow-xl w-full" data-aos="zoom-in" data-aos-delay="500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent rounded-2xl"></div>
              {/* Gradient Overlay */}
              {/* <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 via-transparent to-cyan-600/10 rounded-3xl"></div> */}

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center shadow-lg animate-pulse">
                <Activity className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="px-6 py-20 bg-white" data-aos="fade-up" data-aos-offset="100">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
              Simple workflow designed for patients, healthcare providers, and
              drug manufacturers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                1
              </div>
              <h3 className="font-bold text-xl text-slate-900 mb-4">
                Data Registration
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Healthcare providers securely register patient data and drug
                information on the Hedera network with cryptographic
                verification.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                2
              </div>
              <h3 className="font-bold text-xl text-slate-900 mb-4">
                Consensus & Validation
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Hedera Consensus Service validates all transactions in
                real-time, ensuring data integrity and immutable audit trails.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                3
              </div>
              <h3 className="font-bold text-xl text-slate-900 mb-4">
                Secure Access
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Authorized parties access verified health records and drug
                provenance data through secure, interoperable interfaces.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section
        id="benefits"
        className="px-6 py-20 bg-gradient-to-br from-blue-50 to-cyan-50"
        data-aos="fade-up"
        data-aos-offset="100"
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-4">
              Why Choose MediLedger HealthOps?
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
              Experience the transformative benefits of blockchain-powered
              healthcare operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                Improved Efficiency
              </h3>
              <p className="text-sm text-slate-600">
                Reduce administrative overhead by up to 40% with automated
                processes
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                Enhanced Security
              </h3>
              <p className="text-sm text-slate-600">
                Military-grade encryption protects sensitive patient information
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <Globe className="h-12 w-12 text-cyan-600 mx-auto mb-4" />
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                Global Interoperability
              </h3>
              <p className="text-sm text-slate-600">
                Seamless data exchange across healthcare systems worldwide
              </p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <Award className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                Regulatory Compliance
              </h3>
              <p className="text-sm text-slate-600">
                Built-in compliance with HIPAA, GDPR, and other regulations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="px-6 py-20 bg-white" data-aos="fade-up" data-aos-offset="100">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-4">
              Enterprise-Grade Technology
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
              Built on proven cryptographic standards and Hedera's
              high-performance distributed ledger.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-all duration-300 hover:scale-105 group">
              <Lock className="h-12 w-12 text-blue-600 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                ED25519 Cryptography
              </h3>
              <p className="text-sm text-slate-600">
                Military-grade encryption for all data transactions
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-all duration-300 hover:scale-105 group">
              <Shield className="h-12 w-12 text-cyan-600 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                AES Encryption
              </h3>
              <p className="text-sm text-slate-600">
                Advanced encryption standard for data at rest
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-all duration-300 hover:scale-105 group">
              <Zap className="h-12 w-12 text-green-600 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                Hedera Consensus Service
              </h3>
              <p className="text-sm text-slate-600">
                Fast, fair, and secure consensus mechanism
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-all duration-300 hover:scale-105 group">
              <Users className="h-12 w-12 text-purple-600 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                Hedera Token Service
              </h3>
              <p className="text-sm text-slate-600">
                Native tokenization for healthcare assets
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-6 py-20 bg-slate-50" data-aos="fade-up" data-aos-offset="100">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-4">
              Trusted by Healthcare Leaders
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
              See what healthcare professionals are saying about MediLedger
              HealthOps.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl bg-white hover:scale-105">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  "MediLedger HealthOps has revolutionized how we manage patient
                  data. The security and interoperability features are exactly
                  what our hospital needed."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <span className="font-bold text-blue-600">DR</span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">
                      Dr. Sarah Rodriguez
                    </p>
                    <p className="text-sm text-slate-600">
                      Chief Medical Officer, Metro General Hospital
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl bg-white hover:scale-105">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  "The drug traceability features have helped us eliminate
                  counterfeit medications from our supply chain. Outstanding
                  platform!"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <span className="font-bold text-green-600">MJ</span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Michael Johnson</p>
                    <p className="text-sm text-slate-600">
                      Supply Chain Director, PharmaCorp
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl bg-white hover:scale-105">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  "Implementation was seamless and the support team is
                  exceptional. Our clinic operations have never been more
                  efficient."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mr-4">
                    <span className="font-bold text-cyan-600">LC</span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Lisa Chen</p>
                    <p className="text-sm text-slate-600">
                      Practice Manager, HealthFirst Clinic
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="px-6 py-20 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
            Join the Future of Healthcare
          </h2>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Ready to transform your healthcare operations? Join hospitals,
            clinics, and pharmaceutical companies already building on MediLedger
            HealthOps.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Get Early Access
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg rounded-xl bg-transparent hover:scale-105 transition-all duration-300"
            >
              Schedule Demo
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm opacity-80">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              <span>HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              <span>Enterprise Security</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-20 bg-white">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
              Ready to revolutionize your healthcare operations? Contact our
              team for a personalized demo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-bold text-2xl text-slate-900 mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold text-xl">📧</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <p className="text-slate-600">
                      nazifabdullahi003@gmail.com
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 font-bold">📞</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Phone</p>
                    <p className="text-slate-600">+234 903 133 2845</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-cyan-600 font-bold">🏢</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Office</p>
                    <p className="text-slate-600">
                      Floor 1, Sani Abacha Way, Fagge,
                      <br /> Kano 700211, Kano
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="border-0 shadow-lg rounded-2xl">
              <CardContent className="p-8">
                <h3 className="font-bold text-2xl text-slate-900 mb-6">
                  Send us a Message
                </h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Organization
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="Your Hospital/Clinic"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="Tell us about your healthcare technology needs..."
                    ></textarea>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg hover:scale-105 transition-all duration-300"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="faq" className="px-6 py-20 bg-white" data-aos="fade-up" data-aos-offset="100">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
              Get answers to common questions about MediLedger HealthOps and
              blockchain healthcare technology.
            </p>
          </div>

          <div className="space-y-4" data-aos="fade-up" data-aos-delay="200">
            {faqData.map((faq, index) => (
              <Card
                key={index}
                className="border border-slate-200 hover:border-blue-300 transition-all duration-300 rounded-xl overflow-hidden"
                data-aos="fade-up"
                data-aos-delay={`${(index % 3) * 100 + 100}`}
              >
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-slate-50 transition-colors duration-200"
                  >
                    <h3 className="font-semibold text-lg text-slate-900 pr-4">
                      {faq.question}
                    </h3>
                    {openFaq === index ? (
                      <ChevronUp className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-400 flex-shrink-0" />
                    )}
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-6 animate-in slide-in-from-top-2 duration-200">
                      <p className="text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12" data-aos="fade-up" data-aos-delay="300">
            <p className="text-slate-600 mb-4">Still have questions?</p>
            <Button
              onClick={() => scrollToSection("contact")}
              variant="outline"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-lg transition-all duration-300"
            >
              Contact Our Team
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 bg-slate-900 text-white" data-aos="fade-up" data-aos-offset="100">
        <div className="mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8" data-aos="fade-up" data-aos-delay="100">
            <div>
              <h3 className="font-bold text-2xl mb-4">
                MediLedger <span className="text-blue-400">HealthOps</span>
              </h3>
              <p className="text-slate-400 mb-4">Powered by Hedera Hashgraph</p>
              <p className="text-slate-400 text-sm">
                Revolutionizing healthcare through secure, scalable, and
                interoperable blockchain technology.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    Security
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    Integrations
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    API Documentation
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    Press
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    Contact Support
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    Status Page
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    Community
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex flex-wrap gap-6 text-sm mb-4 md:mb-0">
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  Terms of Service
                </a>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  Cookie Policy
                </a>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  HIPAA Compliance
                </a>
              </div>
              <p className="text-slate-400 text-sm">
                &copy; {new Date().getFullYear()} MediLedger HealthOps. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

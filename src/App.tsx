import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sun,
  Zap,
  ChevronRight,
  Star,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowRight,
  Menu,
  X,
  FileText,
  TrendingUp,
  Wrench,
  Battery,
  Home,
  Briefcase,
  ArrowLeftRight,
  Award,
  ShieldCheck,
  Check,
  AlertTriangle,
  Leaf,
  MessageSquare,
  Send,
  Info
} from 'lucide-react';

import heroSolarPanels from './assets/images/hero_solar_panels_1781181448662.jpg';
import powerGridBurden from './assets/images/power_grid_burden_1781181463504.jpg';
import solarTechnicianWork from './assets/images/solar_technician_work_1781181477493.jpg';

import { servicesData, valuePillarsData, projectShowcasesData, testimonialsData } from './data';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import PortfolioPage from './components/PortfolioPage';
import ProjectDetailsPage from './components/ProjectDetailsPage';
import ProductsPage from './components/ProductsPage';
import ProductDetailsPage from './components/ProductDetailsPage';
import FreeQuotePage from './components/FreeQuotePage';
import MultiPageQuoteForm from './components/MultiPageQuoteForm';

const previewProducts = [
  {
    id: 1,
    name: "550W Monocrystalline Solar Module",
    category: "Solar Panels (Mono/Bifacial)",
    classification: "Tier-1 High-Efficiency",
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "10kW Three-Phase Hybrid Inverter",
    category: "Power Inverters (Hybrid/String)",
    classification: "Smart Grid-Tied System",
    imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "48V 100Ah LiFePO4 Battery Bank",
    category: "Battery Storage Systems",
    classification: "Deep Cycle Storage Pod",
    imageUrl: "https://images.unsplash.com/photo-1548613053-22008fb56e7e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Bifacial Double-Glass Solar Panel",
    category: "Solar Panels (Mono/Bifacial)",
    classification: "Maximum Albedo Yield Class",
    imageUrl: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80"
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'services' | 'portfolio' | 'project-details' | 'products' | 'product-details' | 'free-quote'>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<number>(1);
  const [selectedProjectId, setSelectedProjectId] = useState<number>(1);
  const [selectedProductId, setSelectedProductId] = useState<number>(1);
  const [detailsSourcePage, setDetailsSourcePage] = useState<'services' | 'portfolio'>('services');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const navigateToSection = (sectionId: string) => {
    setCurrentPage('home');
    setMobileMenuOpen(false);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const navigateToService = (id: number) => {
    setSelectedServiceId(id);
    setCurrentPage('services');
    setTimeout(() => {
      const element = document.getElementById(`service-card-${id}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 150);
  };
  
  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Residential',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Hero Contact Form State
  const [heroFormData, setHeroFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Residential',
    message: ''
  });
  const [heroFormSubmitted, setHeroFormSubmitted] = useState(false);

  // Floating Chatbot Widget State
  const [chatWidgetState, setChatWidgetState] = useState<'closed' | 'menu' | 'viber' | 'messenger' | 'whatsapp' | 'chatbot'>('closed');
  const [routingFormData, setRoutingFormData] = useState({ name: '', email: '', phone: '', inquiry: '' });
  const [routingSubmitted, setRoutingSubmitted] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ id: string; text: string; sender: 'user' | 'assistant'; time: string }>>([
    {
      id: '1',
      text: "Hello! I'm your Powershift Assistant. How can I help you transition to clean, cost-efficient solar energy today?",
      sender: 'assistant',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [platformChatInput, setPlatformChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, chatWidgetState]);

  const handleSendChatMessage = (e?: React.FormEvent, overrideText?: string) => {
    if (e) e.preventDefault();
    const textToSend = overrideText || chatInput;
    if (!textToSend.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      text: textToSend.trim(),
      sender: 'user' as const,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    const term = textToSend.trim().toLowerCase();
    if (!overrideText) {
      setChatInput('');
    }

    // Pre-programmed high-contrast helpful assistant guidance lines
    setTimeout(() => {
      let responseText = "Thank you for messaging! For custom system sizing and personalized pricing assessments, please complete our Digital Assessment Form, or speak immediately with our specialists at 0935 479 6321.";
      
      if (term.includes('net metering') || term.includes('metering') || term.includes('credits') || term.includes('utility')) {
        responseText = "Net Metering lets you export excess daytime solar production to the grid in exchange for credits. This significantly reduces your evening power cost and secures maximum yields!";
      } else if (term.includes('audit') || term.includes('energy audit') || term.includes('simulation') || term.includes('sizing')) {
        responseText = "We conduct comprehensive solar audits and custom structure modeling. Please submit the request via our 'Get A Free Quote' page, or call our direct line at 0935 479 6321!";
      } else if (term.includes('spec') || term.includes('array specs') || term.includes('equipment') || term.includes('modules')) {
        responseText = "We deploy supreme Tier-1 mono-crystalline solar panels with high efficiency ratings (21%+) and next-generation battery setups to guarantee ultimate structural stability and energy harvest.";
      } else if (term.includes('price') || term.includes('cost') || term.includes('saving') || term.includes('rate') || term.includes('bill') || term.includes('how much')) {
        responseText = "Our Tier-1 designed systems routinely cut monthly utility power bills by up to 80%. Payback periods are exceptionally short, typically showing standard ROI outcomes in 3 to 5 years.";
      } else if (term.includes('solar') || term.includes('panel') || term.includes('battery') || term.includes('tesla') || term.includes('enphase')) {
        responseText = "Powershift works strictly with industry-certified Tier-1 partners like Tesla Energy, SunPower, and Enphase to build and integrate high-efficiency residential and commercial clean power systems.";
      } else if (term.includes('hello') || term.includes('hi') || term.includes('hey') || term.includes('assistant') || term.includes('help')) {
        responseText = "Hello! I am standing by to answer your technical and pricing queries. Ask me about our top-tier technology partners, average ROI timelines, or installation workflows!";
      } else if (term.includes('warranty') || term.includes('guarantee') || term.includes('quality') || term.includes('test')) {
        responseText = "We offer a 25-year structural and performance warranty, accompanied by active circuit testing and certified solar engineering protocols prior to grid synchronization.";
      }

      const assistantMsg = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'assistant' as const,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, assistantMsg]);
    }, 700);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleHeroInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setHeroFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      return;
    }
    setFormSubmitted(true);
  };

  const handleHeroFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroFormData.name || !heroFormData.email || !heroFormData.phone) {
      return;
    }
    setHeroFormSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectType: 'Residential',
      message: ''
    });
    setFormSubmitted(false);
  };

  const resetHeroForm = () => {
    setHeroFormData({
      name: '',
      email: '',
      phone: '',
      projectType: 'Residential',
      message: ''
    });
    setHeroFormSubmitted(false);
  };

  // Helper to resolve Icons beautifully based on service id
  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'residential':
        return <Home className="w-8 h-8 text-solar-yellow-500" />;
      case 'commercial':
        return <Briefcase className="w-8 h-8 text-solar-yellow-500" />;
      case 'net-metering':
        return <ArrowLeftRight className="w-8 h-8 text-solar-yellow-500" />;
      case 'off-grid':
        return <Battery className="w-8 h-8 text-solar-yellow-500" />;
      case 'maintenance':
        return <Wrench className="w-8 h-8 text-solar-yellow-500" />;
      case 'consultation':
        return <FileText className="w-8 h-8 text-solar-yellow-500" />;
      default:
        return <Zap className="w-8 h-8 text-solar-yellow-500" />;
    }
  };

  // Helper to get Value Pillar icon
  const getPillarIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Sun className="w-6 h-6 text-solar-yellow-500" />;
      case 1:
        return <ShieldCheck className="w-6 h-6 text-solar-yellow-500" />;
      case 2:
        return <Award className="w-6 h-6 text-solar-yellow-500" />;
      default:
        return <Zap className="w-6 h-6 text-solar-yellow-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-forest-50 font-sans text-stone-850 antialiased selection:bg-solar-yellow-500 selection:text-forest-950">
      
      {/* HEADER & MOBILE NAVIGATION BAR */}
      <header id="header" className="sticky top-0 z-50 bg-forest-950 border-b border-forest-800/40 shadow-xl backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo placeholder left */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                setCurrentPage('home');
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 group"
            >
              <img
                src="https://lh3.googleusercontent.com/d/1Sjk5AyJUHg4LPT6_4FeUYRVJUJnUtNRE"
                alt="Powershift Solar Logo"
                className="h-[59px] w-auto object-contain transition-transform group-hover:scale-105 duration-300"
                referrerPolicy="no-referrer"
              />
            </a>

            {/* Links center */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => {
                  setCurrentPage('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`font-semibold transition-colors duration-200 cursor-pointer ${
                  currentPage === 'home' ? 'text-solar-yellow-500 font-bold' : 'text-white hover:text-solar-yellow-500'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => {
                  setCurrentPage('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`font-semibold transition-colors duration-200 cursor-pointer ${
                  currentPage === 'about' ? 'text-solar-yellow-500 font-bold' : 'text-white hover:text-solar-yellow-500'
                }`}
              >
                About
              </button>
              <button
                onClick={() => {
                  setCurrentPage('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`font-semibold transition-colors duration-200 cursor-pointer ${
                  currentPage === 'services' ? 'text-solar-yellow-500 font-bold' : 'text-white hover:text-solar-yellow-500'
                }`}
              >
                Services
              </button>
              <button
                onClick={() => {
                  setCurrentPage('portfolio');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`font-semibold transition-colors duration-200 cursor-pointer ${
                  currentPage === 'portfolio' ? 'text-solar-yellow-500 font-bold' : 'text-white hover:text-solar-yellow-500'
                }`}
              >
                Gallery
              </button>
              <button
                onClick={() => {
                  setCurrentPage('products');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`font-semibold transition-colors duration-200 cursor-pointer ${
                  currentPage === 'products' || currentPage === 'product-details' ? 'text-solar-yellow-500 font-bold' : 'text-white hover:text-solar-yellow-500'
                }`}
              >
                Products
              </button>
            </nav>

            {/* CTA action button right */}
            <div className="hidden md:block">
              <button
                onClick={() => {
                  setCurrentPage('free-quote');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 bg-solar-yellow-500 hover:bg-solar-yellow-400 text-forest-950 px-5 py-2.5 rounded-lg font-display font-bold text-sm tracking-wide shadow-md transition-all duration-250 transform active:scale-95 cursor-pointer"
              >
                <span>Get A Free Quote</span>
                <ChevronRight className="w-4 h-4 text-forest-950 stroke-[3]" />
              </button>
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-white hover:bg-forest-900 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-forest-950 border-t border-forest-800"
            >
              <div className="px-4 pt-4 pb-6 space-y-3">
                <button
                  onClick={() => {
                    setCurrentPage('home');
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    currentPage === 'home' ? 'text-solar-yellow-500 bg-forest-900 font-bold' : 'text-white hover:bg-forest-900'
                  }`}
                >
                  Home
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('about');
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    currentPage === 'about' ? 'text-solar-yellow-500 bg-forest-900 font-bold' : 'text-white hover:bg-forest-900'
                  }`}
                >
                  About Our Engr
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('services');
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    currentPage === 'services' ? 'text-solar-yellow-500 bg-forest-900 font-bold' : 'text-white hover:bg-forest-900'
                  }`}
                >
                  Services
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('portfolio');
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    currentPage === 'portfolio' ? 'text-solar-yellow-500 bg-forest-900 font-bold' : 'text-white hover:bg-forest-900'
                  }`}
                >
                  Gallery
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('products');
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    currentPage === 'products' || currentPage === 'product-details' ? 'text-solar-yellow-500 bg-forest-900 font-bold' : 'text-white hover:bg-forest-900'
                  }`}
                >
                  Products
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('free-quote');
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    currentPage === 'free-quote' ? 'text-solar-yellow-500 bg-forest-900 font-bold' : 'text-white hover:bg-forest-900'
                  }`}
                >
                  Free Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {currentPage === 'home' ? (
        <>
          {/* 1. HERO SECTION */}
      <section id="hero" className="relative min-h-[85vh] flex items-center bg-forest-950 overflow-hidden">
        {/* Background Image with Dark Tint Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroSolarPanels}
            alt="Modern solar panels aligned beautifully under high daylight irradiance representing Powershift Solar excellence"
            className="w-full h-full object-cover object-center opacity-45 scale-105 motion-safe:animate-[pulse_12s_infinite]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-transparent opacity-80" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Bold, left-aligned typography */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <div
                className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-solar-yellow-400 mb-6"
              >
                <Zap className="w-4 h-4 fill-solar-yellow-400 text-solar-yellow-400" />
                <span>Renewable Energy System Specialist</span>
              </div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-none mb-6"
              >
                Power Smarter.<br />
                <span className="text-solar-yellow-500">Save Bigger.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg sm:text-xl text-stone-300 font-sans leading-relaxed mb-8 max-w-2xl font-light"
              >
                Driving Global Change through reliable, high-efficiency solar installation services. Unlocking <strong className="font-semibold text-white">100% of your roof's power potential</strong> to immediately drop electric liabilities.
              </motion.p>

              {/* Overlapping Client Profiles & Served Statistics */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap items-center gap-4 mb-8 w-full"
              >
                {/* Overlapping Circles with real photos */}
                <div className="flex -space-x-3">
                  <img
                    className="w-10 h-10 rounded-full object-cover border-2 border-forest-950 shadow-sm"
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80"
                    alt="Julian"
                    title="Julian De Castro"
                    referrerPolicy="no-referrer"
                  />
                  <img
                    className="w-10 h-10 rounded-full object-cover border-2 border-forest-950 shadow-sm"
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80"
                    alt="Victoria"
                    title="Victoria Morente"
                    referrerPolicy="no-referrer"
                  />
                  <img
                    className="w-10 h-10 rounded-full object-cover border-2 border-forest-950 shadow-sm"
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80"
                    alt="Marcus"
                    title="Marcus Vance"
                    referrerPolicy="no-referrer"
                  />
                  <img
                    className="w-10 h-10 rounded-full object-cover border-2 border-forest-950 shadow-sm"
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80"
                    alt="Elena"
                    title="Elena Cruz - Satisfied Customer"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Vertical Divider */}
                <div className="h-8 w-px bg-white/20 self-center mx-1" />

                {/* Quantitative Metric */}
                <div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-solar-yellow-500 fill-solar-yellow-500" />
                    ))}
                    <span className="font-mono text-xs font-bold text-solar-yellow-400 ml-1">5.0 Rating</span>
                  </div>
                  <p className="text-stone-300 text-sm mt-0.5 font-light">
                    Join <strong className="font-semibold text-white">1,450+ homes & businesses</strong>.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4"
              >
                <a
                  href="#contact"
                  className="text-center bg-solar-yellow-500 hover:bg-solar-yellow-400 text-forest-950 font-display font-extrabold px-8 py-4 rounded-xl text-base tracking-wide shadow-lg hover:shadow-solar-yellow-500/15 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  Get a Quote
                </a>
                <a
                  href="tel:09354796321"
                  className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white font-display font-bold px-8 py-4 border-2 border-white/80 hover:border-white rounded-xl text-base tracking-wide transition-all duration-200"
                >
                  <Phone className="w-4 h-4 text-solar-yellow-500 fill-solar-yellow-500" />
                  <span>Call: 0935 479 6321</span>
                </a>
              </motion.div>
            </div>

            {/* Right Column: High-conversion assessment form card */}
            <div className="lg:col-span-6 w-full">
              <div className="w-full bg-forest-900/90 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-solar-yellow-500 shadow-2xl text-white">
                <MultiPageQuoteForm theme="dark" layout="hero" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PARTNERED COMPANIES SECTION */}
      <section className="bg-stone-100 border-b border-stone-200/80 py-14 overflow-hidden select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <p className="text-center text-[10px] font-mono uppercase tracking-[0.15em] text-stone-500 font-bold">
            Authorized Tier-1 Technology Integration Partners
          </p>
        </div>
        <div className="relative flex overflow-x-hidden w-full">
          {/* Outer sliding container */}
          <div className="flex items-center shrink-0 animate-scroll-right whitespace-nowrap">
            {/* Block 1 */}
            <div className="flex items-center gap-[190px] shrink-0 pr-[190px]">
              <img 
                src="https://lh3.googleusercontent.com/d/1YaIILjBXynQDq7tZ1knXZUzy5fqrzrC-" 
                alt="Astroenergy logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1oRs0f-QkQ2ySh6XUNNeqfisw4nDen4lb" 
                alt="DAH Solar logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1LkwphFA1aB3ru7KgoJZTpucqkt66OBNL" 
                alt="Deye logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1Lv8lfrqZCuMFeJE4oZElnsXvRiTE4Ojp" 
                alt="Genix Green logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1CZGUORD-TA3rTsI5VCTGDgPeMclOySPX" 
                alt="Menred ESS logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1_lcEuf6Jf5tSS66jYAeFGhEob0UwwgsO" 
                alt="Pylon Tech logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1ZUeuezVxo8ARz916o6L3nyi4Lko2I_84" 
                alt="Solis logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1aiWmm9iInRNLxqLRq3xD_ZbtcWm1GRZU" 
                alt="SRNE logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Block 2 (Identical clone) */}
            <div className="flex items-center gap-[190px] shrink-0 pr-[190px]">
              <img 
                src="https://lh3.googleusercontent.com/d/1YaIILjBXynQDq7tZ1knXZUzy5fqrzrC-" 
                alt="Astroenergy logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1oRs0f-QkQ2ySh6XUNNeqfisw4nDen4lb" 
                alt="DAH Solar logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1LkwphFA1aB3ru7KgoJZTpucqkt66OBNL" 
                alt="Deye logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1Lv8lfrqZCuMFeJE4oZElnsXvRiTE4Ojp" 
                alt="Genix Green logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1CZGUORD-TA3rTsI5VCTGDgPeMclOySPX" 
                alt="Menred ESS logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1_lcEuf6Jf5tSS66jYAeFGhEob0UwwgsO" 
                alt="Pylon Tech logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1ZUeuezVxo8ARz916o6L3nyi4Lko2I_84" 
                alt="Solis logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://lh3.googleusercontent.com/d/1aiWmm9iInRNLxqLRq3xD_ZbtcWm1GRZU" 
                alt="SRNE logo representing premium clean energy technology" 
                className="h-[75px] w-auto object-contain max-w-[250px] opacity-100 transition-opacity duration-200" 
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROBLEM STATEMENT SECTION */}
      <section id="problem-section" className="py-24 lg:py-32 bg-white border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            
            {/* Image Left Column */}
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col">
              <div className="relative group h-full flex flex-col">
                {/* Offset shadow background block (Green) */}
                <div className="absolute inset-0 bg-forest-950 border border-forest-950 rounded-2xl -translate-x-3.5 translate-y-3.5 transition-transform group-hover:-translate-x-2.5 group-hover:translate-y-2.5 duration-300" />
                <div className="relative overflow-hidden rounded-2xl h-64 sm:h-80 lg:h-full bg-stone-100 border-2 border-forest-950 shadow-xl flex">
                  <img
                    src={powerGridBurden}
                    alt="Traditional aging electrical infrastructure against a dense smoky sky representing burden of coal dependency"
                    className="w-full h-full object-cover transform transition duration-700 hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* Text Right Column */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center lg:pl-6">
              <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-solar-yellow-600 font-bold mb-4 block">
                The Energy Vulnerability
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-5.5xl font-black text-forest-900 leading-tight mb-4">
                The Burden of Traditional Power
              </h2>
              
              <div className="text-stone-700 font-light leading-relaxed text-base sm:text-lg">
                <p>
                  Today's homeowners and businesses face skyrocketing electricity rates, chronic grid instability, and frequent blackouts from aging, fossil-fuel-reliant grids. Beyond immediate financial costs, a massive carbon footprint compromises your budget and the environment. Our advanced solar solutions eliminate these vulnerabilities, providing clean, independent power and permanent relief from volatile utility expenses.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SOLUTION STATEMENT SECTION */}
      <section id="solution-section" className="py-24 lg:py-32 bg-forest-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            
            {/* Text Left Column */}
            <div className="lg:col-span-6 flex flex-col justify-center lg:pr-6">
              <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-solar-yellow-600 font-bold mb-4 block">
                The Powershift Path
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-5.5xl font-black text-forest-900 leading-tight mb-4">
                Take Control of Your Energy Future
              </h2>
              
              <div className="text-stone-700 font-light leading-relaxed text-base sm:text-lg">
                <p>
                  Powershift Solar Services delivers custom, master-engineered designs to permanently break grid dependence, reducing monthly electricity bills by up to 80%. We manage the entire transition end-to-end—from digital modeling to seamless grid synchronization. Our comprehensive approach guarantees a stress-free, highly efficient switch optimized for maximum long-term financial savings.
                </p>
              </div>
            </div>

            {/* Image Right Column */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="relative group h-full flex flex-col">
                {/* Offset shadow background block (Yellow) */}
                <div className="absolute inset-0 bg-solar-yellow-500 border border-solar-yellow-500 rounded-2xl translate-x-3.5 translate-y-3.5 transition-transform group-hover:translate-x-2.5 group-hover:translate-y-2.5 duration-300" />
                <div className="relative overflow-hidden rounded-2xl h-64 sm:h-80 lg:h-full bg-stone-100 border-2 border-solar-yellow-500 shadow-xl flex">
                  <img
                    src={solarTechnicianWork}
                    alt="Attentive certified solar technician inspects beautiful tight solar panel frames in daytime"
                    className="w-full h-full object-cover transform transition duration-700 hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. OFFERED SERVICES SECTION (3x2 Clean Grid) */}
      <section id="services" className="py-20 lg:py-28 bg-white border-b border-stone-250">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
            <span className="text-xs font-mono uppercase tracking-widest text-solar-yellow-600 font-bold block mb-4">
              Our Capabilities Gallery
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-forest-900 tracking-tight leading-none mb-6">
              What We Offer: Engineered for Efficiency
            </h2>
            <p className="text-stone-600 font-sans text-base sm:text-lg">
              Precision-designed micro-utility networks customized to extract maximum solar yield. No shortcuts, no compromises, only Tier-1 materials.
            </p>
          </div>

          {/* 4-Column Row Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesData.slice(0, 4).map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex flex-col justify-between overflow-hidden bg-forest-50 border border-stone-200 hover:border-forest-700 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                id={`service-card-${service.id}`}
              >
                <div>
                  {/* Service Card Image Header */}
                  <div className="relative h-44 sm:h-48 w-full bg-stone-100 rounded-t-2xl">
                    {/* Image Mask Wrapper */}
                    <div className="w-full h-full overflow-hidden rounded-t-2xl relative">
                      <img
                        src={service.imagePath}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
                    </div>
                    
                    {/* Floating Icon Container */}
                    <div className="absolute -bottom-7 left-6 w-14 h-14 bg-forest-950 flex items-center justify-center rounded-xl shadow-lg border-2 border-forest-50 group-hover:bg-forest-800 transition-colors z-10">
                      {getServiceIcon(service.id)}
                    </div>
                  </div>

                  {/* Title & Description with safe padding to clear floating icon */}
                  <div className="px-6 pt-12">
                    <h3 className="font-display text-lg font-bold text-forest-950 mb-2 group-hover:text-forest-800 transition-colors line-clamp-2 min-h-[3.5rem]">
                      {service.title}
                    </h3>
                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-sans mb-4 line-clamp-4">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-stone-200/60 mt-auto">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-display font-medium text-forest-900 hover:text-solar-yellow-600 transition-colors"
                  >
                    <span>Inquire About Service</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. PROJECT SHOWCASES SECTION (2 Large top, 3 Small below Grid) */}
      <section id="portfolio" className="py-20 lg:py-28 bg-forest-950 text-white relative overflow-hidden">
        {/* Abstract background vector accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-forest-800 rounded-full blur-3xl opacity-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-solar-yellow-600 rounded-full blur-3xl opacity-5 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
            <span className="text-xs font-mono uppercase tracking-widest text-solar-yellow-400 font-bold block mb-4">
              Pristine Infrastructure Deployments
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight leading-none mb-6">
              Excellence in Action: Featured Installations
            </h2>
            <p className="text-stone-300 font-sans text-base sm:text-lg font-light">
              We let our active megawatts speak. Take a transparent look at our custom-designed solar arrays converting sunlight to real savings.
            </p>
          </div>

          {/* Masonry / Structured Grid Layout */}
          <div className="space-y-8">
            
            {/* Top 2 Large Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projectShowcasesData.slice(0, 2).map((project, idx) => (
                <div
                  key={project.id}
                  className="relative group rounded-2xl overflow-hidden h-[400px] border border-forest-800 shadow-2xl cursor-pointer"
                  onClick={() => setActiveProject(project.id)}
                  id={`project-lg-${project.id}`}
                >
                  {/* Photo bg */}
                  <img
                    src={project.imagePath}
                    alt={project.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Gradient overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent object-cover" />
                  
                  {/* Top Stats tag */}
                  <div className="absolute top-4 left-4 bg-forest-950/90 text-solar-yellow-500 font-mono text-[9px] font-black tracking-widest px-2.5 py-1 rounded shadow-sm uppercase border border-forest-800">
                    {project.segment}
                  </div>

                  {/* Bottom details */}
                  <div className="absolute bottom-0 inset-x-0 p-8 flex flex-col justify-end">
                    <span className="text-xs font-mono font-bold text-solar-yellow-400 uppercase tracking-widest mb-1">
                      Featured Case Study
                    </span>
                    <h3 className="font-display text-2xl font-black text-white mb-2 leading-tight">
                      {project.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <TrendingUp className="w-5 h-5 text-solar-yellow-500" />
                      <span className="font-mono text-sm sm:text-base font-bold text-white tracking-wide">
                        {project.metrics.value}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom 3 Smaller Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {projectShowcasesData.slice(2, 5).map((project, idx) => (
                <div
                  key={project.id}
                  className="relative group rounded-2xl overflow-hidden h-[300px] border border-forest-800/80 shadow-xl cursor-pointer"
                  onClick={() => setActiveProject(project.id)}
                  id={`project-sm-${project.id}`}
                >
                  {/* Photo bg */}
                  <img
                    src={project.imagePath}
                    alt={project.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Tint overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                  
                  {/* Top tags */}
                  <div className="absolute top-3 left-3 bg-forest-950/90 text-solar-yellow-500 font-mono text-[9px] font-black tracking-widest px-2.5 py-0.5 rounded shadow-sm uppercase border border-forest-800">
                    {project.segment}
                  </div>

                  {/* Bottom Details */}
                  <div className="absolute bottom-0 inset-x-0 p-5 flex flex-col justify-end">
                    <h4 className="font-display text-lg font-bold text-white mb-2 line-clamp-1">
                      {project.name}
                    </h4>
                    <span className="text-xs text-stone-300 font-mono flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-solar-yellow-500" />
                      {project.metrics.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Modal for detail lookup (optional interactivity without bloat) */}
        <AnimatePresence>
          {activeProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setActiveProject(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-forest-900 border border-forest-700 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-left shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setActiveProject(null)}
                  className="absolute top-4 right-4 p-2 bg-forest-950 rounded-full text-stone-300 hover:text-white hover:bg-forest-800 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
                {(() => {
                  const p = projectShowcasesData.find(proj => proj.id === activeProject);
                  if (!p) return null;
                  return (
                    <div>
                      <div className="rounded-xl overflow-hidden h-48 mb-6 bg-forest-950">
                        <img src={p.imagePath} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <span className="inline-block bg-forest-950/90 text-solar-yellow-500 font-mono text-[9px] font-black tracking-widest px-2.5 py-1 rounded shadow-sm uppercase border border-forest-800 mb-2">
                        {p.segment}
                      </span>
                      <h3 className="font-display text-2xl font-black text-white tracking-tight mb-4">
                        {p.name}
                      </h3>
                      
                      <div className="bg-forest-950 p-4 rounded-xl border border-forest-800 space-y-2">
                        <span className="text-[11px] font-mono text-stone-400 block uppercase tracking-wider">{p.metrics.label}</span>
                        <span className="text-xl font-display font-extrabold text-white block">{p.metrics.value}</span>
                      </div>
                      
                      <p className="text-stone-300 text-sm font-sans mt-5 leading-relaxed">
                        Deploying premium Tier-1 technologies and certified mounting blueprints under the oversight of Powershift Solar guarantees seamless operation and verified grid synergy.
                      </p>

                      <div className="mt-6">
                        <a
                          href="#contact"
                          onClick={() => setActiveProject(null)}
                          className="block text-center bg-solar-yellow-500 text-forest-950 font-display font-bold py-3 rounded-lg text-sm tracking-wide"
                        >
                          Request Consultation Like This
                        </a>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </section>

      {/* PRODUCTS PREVIEW SECTION */}
      <section id="products-preview" className="py-20 lg:py-28 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header (without descriptions) */}
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
            <span className="text-xs font-mono uppercase tracking-widest text-solar-yellow-600 font-bold block mb-4">
              Premium Hardware Inventory
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-forest-900 tracking-tight leading-none mb-6">
              Our Products: Engineered for Efficiency
            </h2>
          </div>

          {/* 1x4 Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {previewProducts.map((p, idx) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-3xl border border-stone-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden group select-none"
              >
                {/* Image/aspect ratio box */}
                <div 
                  onClick={() => {
                    setSelectedProductId(p.id);
                    setCurrentPage('product-details');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="relative aspect-[16/10] bg-stone-100 overflow-hidden border-b border-stone-100 cursor-pointer"
                >
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-forest-950/90 text-white/95 text-[9px] font-mono font-black tracking-widest px-2.5 py-1.5 rounded-md border border-forest-800 shadow-sm uppercase">
                    {p.category.split(' ')[0]}
                  </div>
                </div>

                {/* Content block section below layout */}
                <div className="p-6 text-left flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="inline-block bg-[#F2C100]/25 text-stone-800 text-[10px] font-mono font-black tracking-wider px-2 py-0.5 rounded uppercase">
                      {p.classification}
                    </span>
                    <h3 
                      onClick={() => {
                        setSelectedProductId(p.id);
                        setCurrentPage('product-details');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="font-display font-black text-lg text-forest-950 leading-snug hover:text-solar-yellow-600 transition-colors cursor-pointer line-clamp-2 min-h-[3.5rem]"
                    >
                      {p.name}
                    </h3>
                  </div>

                  {/* Card footer arrow and prefill event click */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between font-semibold">
                    <button
                      onClick={() => {
                        setCurrentPage('free-quote');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-xs font-mono text-stone-500 hover:text-forest-900 font-bold tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5" />
                      <span>SELECT FOR QUOTE</span>
                    </button>

                    <button
                      onClick={() => {
                        setSelectedProductId(p.id);
                        setCurrentPage('product-details');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-10 h-10 rounded-full bg-stone-100 group-hover:bg-forest-950 text-forest-950 group-hover:text-white flex items-center justify-center transition-all duration-300 transform active:scale-90 cursor-pointer shadow-sm border border-stone-200 group-hover:border-forest-950"
                      title="View specific hardware item details"
                    >
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. WHY CHOOSE US SECTION (Asymmetrical Split) */}
      <section id="why-choose-us" className="py-20 lg:py-28 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            
            {/* Left Side Column: Large high-contrast text card block aligned to stretch to equal height */}
            <div className="lg:col-span-5 flex flex-col relative group">
              {/* Offset shadow background block (Yellow) */}
              <div className="absolute inset-0 bg-solar-yellow-500 border border-solar-yellow-500 rounded-3xl -translate-x-3 translate-y-3 md:-translate-x-3.5 md:translate-y-3.5 transition-transform group-hover:-translate-x-2 group-hover:translate-y-2 duration-300" />
              
              <div className="w-full h-full relative bg-forest-900 text-white rounded-3xl p-8 sm:p-10 border-2 border-solar-yellow-500 shadow-2xl overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-solar-yellow-500 rounded-full blur-3xl opacity-10" />
                  
                  <span className="text-[11px] font-mono uppercase tracking-widest text-solar-yellow-400 font-bold block mb-4">
                    Uncompromised Integrity
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-6">
                    Built Different.<br />Engineered for Performance.
                  </h3>
                  
                  <p className="text-stone-250 leading-relaxed text-sm sm:text-base font-light mb-8">
                    We refuse to sell low-grade components or perform cookie-cutter installs. Our primary directive is to maximize actual kilowatt-hour production. That means custom roof engineering, perfect angle offsets, premium structural clamps, and standard circuit testing.
                  </p>
                </div>

                <div className="pt-6 border-t border-forest-800 flex items-center gap-4 mt-auto">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-forest-700 flex items-center justify-center font-mono text-[10px] font-bold ring-2 ring-forest-900 text-white">99%</div>
                    <div className="w-8 h-8 rounded-full bg-solar-yellow-500 flex items-center justify-center font-mono text-[10px] font-bold ring-2 ring-forest-900 text-forest-950 font-sans">ROI</div>
                  </div>
                  <div>
                    <span className="text-xs text-stone-300 font-mono block">Active Performance Rating</span>
                    <span className="text-sm font-bold text-white block">100% Roof Area Optimization</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side Column: Stacked list of 3 vertical value pillars aligned height-wise */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <ul className="space-y-6 h-full flex flex-col justify-between">
                {valuePillarsData.map((pillar, i) => (
                  <li
                    key={pillar.id}
                    className="group flex gap-6 sm:gap-8 bg-stone-50/60 hover:bg-forest-50/50 p-6 sm:p-8 rounded-2xl border border-stone-200/75 transition-all duration-300 flex-1 flex items-center hover:shadow-md"
                  >
                    {/* Big double-digit number + diagonal slash visual separation */}
                    <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                      <span className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-forest-900 tracking-tighter leading-none select-none">
                        0{pillar.id}
                      </span>
                      <span className="text-stone-300/80 font-light text-2xl sm:text-4.5xl select-none leading-none">/</span>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-lg sm:text-xl font-extrabold text-forest-950 mb-2 leading-tight group-hover:text-forest-800 transition-colors">
                        {pillar.title}
                      </h4>
                      <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                        {pillar.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 7. TESTIMONIAL SECTION (3-Column Grid) */}
      <section id="testimonials" className="py-20 lg:py-28 bg-forest-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
            <span className="text-xs font-mono uppercase tracking-widest text-solar-yellow-600 font-bold block mb-4">
              Real-World Verified Gains
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-forest-900 tracking-tight leading-none mb-6">
              Let Our Savings Do the Talking
            </h2>
            <p className="text-stone-600 font-sans text-base sm:text-lg">
              We monitor home energy accounts live. Read verified statements from industrial partners and private homeowners alike who made the Powershift switch.
            </p>
          </div>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white border border-stone-200 rounded-2xl p-8 flex flex-col justify-between shadow-md hover:shadow-lg transition-shadow duration-250 relative"
                id={`testimonial-card-${testimonial.id}`}
              >
                <div>
                  {/* Rating block */}
                  <div className="flex items-center gap-1 text-solar-yellow-500 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-solar-yellow-500 animate-pulse text-solar-yellow-600" />
                    ))}
                  </div>

                  {/* Quote block */}
                  <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans mb-8">
                    "{testimonial.quote}"
                  </p>
                </div>

                {/* Author Block */}
                <div className="pt-6 border-t border-stone-100 flex items-center gap-4">
                  <div className="w-10 h-10 bg-forest-800 rounded-full flex items-center justify-center text-white ring-2 ring-forest-100">
                    <span className="font-mono font-bold text-sm text-solar-yellow-500">
                      {testimonial.author.split(' ').pop()?.charAt(0) || 'P'}
                    </span>
                  </div>
                  <div>
                    <h5 className="font-display font-bold text-stone-900 text-sm sm:text-base leading-tight">
                      {testimonial.author}
                    </h5>
                    <span className="text-xs text-stone-500 block">
                      {testimonial.role} — <strong className="font-mono text-[9px] uppercase font-semibold text-forest-700">{testimonial.location}</strong>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. CTA SECTION (Layout: Full-Width High-Contrast Contact Banner) */}
      <section id="contact" className="relative bg-forest-950 text-white py-20 sm:py-24 border-t border-forest-800 overflow-hidden">
        {/* Full-width gradient-over-image background resembling hero section */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1600&q=80"
            alt="Ready to Work Together"
            className="w-full h-full object-cover object-center opacity-45 scale-102 select-none pointer-events-none"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-transparent opacity-80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-6">
          <span className="inline-block text-solar-yellow-500 text-xs font-mono font-black tracking-widest uppercase">
            LET'S PARTNER
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight leading-none mb-6">
            READY TO WORK TOGETHER?
          </h2>
          <p className="max-w-3xl text-stone-300 font-sans text-base sm:text-lg lg:text-xl font-light leading-relaxed">
            Whether it's a home solar installation or complex commercial systems, our team delivers absolute mathematical and electrical precision to your projects.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4">
            <button
              onClick={() => navigateToSection('contact')}
              className="group inline-flex items-center gap-3 bg-solar-yellow-500 hover:bg-solar-yellow-400 text-forest-950 px-8 py-4 rounded-xl font-display font-black text-base tracking-wider shadow-lg hover:shadow-solar-yellow-500/20 transition-all duration-300 transform active:scale-95 w-full sm:w-auto justify-center cursor-pointer"
            >
              <span>GET STARTED NOW</span>
              <ArrowRight className="w-5 h-5 text-forest-950 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="group inline-flex items-center gap-3 bg-transparent hover:bg-white/10 text-white border-2 border-white px-8 py-4 rounded-xl font-display font-black text-base tracking-wider transition-all duration-300 transform active:scale-95 w-full sm:w-auto justify-center cursor-pointer"
            >
              <span>EXPLORE OUR SERVICES</span>
            </button>
          </div>
        </div>
      </section>
        </>
      ) : currentPage === 'about' ? (
        <AboutPage 
          onStartConsultation={() => navigateToSection('contact')} 
          onExploreServices={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
        />
      ) : currentPage === 'services' ? (
        <ServicesPage
          onStartConsultation={() => navigateToSection('contact')}
          onSelectService={(id) => {
            let projectType = 'Residential';
            if (id === 2 || id === 3 || id === 7) projectType = 'Commercial';
            else if (id === 4 || id === 5) projectType = 'Off-Grid';
            
            setFormData(prev => ({
              ...prev,
              projectType: projectType,
              message: `Hi Powershift team, I am interested in inquiring about your solar services.`
            }));
            navigateToSection('contact');
          }}
          onExploreServices={() => { setCurrentPage('portfolio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        />
      ) : currentPage === 'portfolio' ? (
        <PortfolioPage
          onStartConsultation={() => navigateToSection('contact')}
          onSelectService={(id) => {
            navigateToService(id);
          }}
          onSelectProject={(id) => {
            setSelectedProjectId(id);
            setCurrentPage('project-details');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onExploreServices={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        />
      ) : currentPage === 'products' ? (
        <ProductsPage
          onStartConsultation={() => navigateToSection('contact')}
          onSelectProduct={(id) => {
            setSelectedProductId(id);
            setCurrentPage('product-details');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onExploreServices={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        />
      ) : currentPage === 'product-details' ? (
        <ProductDetailsPage
          productId={selectedProductId}
          onBack={() => {
            setCurrentPage('products');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSelectProduct={(id) => {
            setSelectedProductId(id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onStartConsultation={() => navigateToSection('contact')}
          onExploreServices={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        />
      ) : currentPage === 'project-details' ? (
        <ProjectDetailsPage
          projectId={selectedProjectId}
          onBack={() => {
            setCurrentPage('portfolio');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onStartConsultation={() => navigateToSection('contact')}
          onExploreServices={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        />
      ) : (
        <FreeQuotePage />
      )}

      {/* FOOTER */}
      <footer className="bg-forest-950 text-white border-t border-forest-900/60 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-forest-900/80">
            {/* Column 1: Info & Brand */}
            <div className="space-y-4">
              <img
                src="https://lh3.googleusercontent.com/d/1Sjk5AyJUHg4LPT6_4FeUYRVJUJnUtNRE"
                alt="Powershift Solar Logo"
                className="h-[52px] w-auto object-contain mb-2 animate-pulse-slow"
                referrerPolicy="no-referrer"
              />
              <p className="text-xs text-stone-400 font-sans leading-relaxed">
                Powershift Solar delivers premium, Tier-1 engineered solar power solutions across the Philippines, establishing the absolute gold standard of clean energy performance and structural integrity.
              </p>
              <div className="text-[10px] font-mono text-stone-500">
                Enterprise Green Power License #EPL-2026-935
              </div>
            </div>

            {/* Column 2: Engineering Solvers */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-black tracking-widest text-solar-yellow-400 uppercase">
                ENGINEERING SOLVERS
              </h4>
              <ul className="space-y-2.5 text-xs font-mono text-stone-400">
                <li>
                  <button 
                    onClick={() => navigateToService(1)} 
                    className="hover:text-solar-yellow-500 transition-colors text-left cursor-pointer"
                  >
                    Residential High-Yield Installation
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigateToService(2)} 
                    className="hover:text-solar-yellow-500 transition-colors text-left cursor-pointer"
                  >
                    Commercial Grid Simulation
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigateToService(4)} 
                    className="hover:text-solar-yellow-500 transition-colors text-left cursor-pointer"
                  >
                    Hybrid Storage & Backup Microgrids
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigateToService(8)} 
                    className="hover:text-solar-yellow-500 transition-colors text-left cursor-pointer"
                  >
                    Annual System Auditing & Remediation
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Navigation */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-black tracking-widest text-solar-yellow-400 uppercase">
                SYSTEM NAVIGATOR
              </h4>
              <ul className="space-y-2.5 text-xs font-mono text-stone-400">
                <li>
                  <button onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-solar-yellow-500 transition-colors cursor-pointer text-left">
                    Home Center
                  </button>
                </li>
                <li>
                  <button onClick={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-solar-yellow-500 transition-colors cursor-pointer text-left">
                    Services Listing
                  </button>
                </li>
                <li>
                  <button onClick={() => { setCurrentPage('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-solar-yellow-500 transition-colors cursor-pointer text-left">
                    About Our Quality Standards
                  </button>
                </li>
                <li>
                  <button onClick={() => { setCurrentPage('portfolio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-solar-yellow-500 transition-colors cursor-pointer text-left">
                    Capabilities Gallery
                  </button>
                </li>
                <li>
                  <button onClick={() => { setCurrentPage('products'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-solar-yellow-500 transition-colors cursor-pointer text-left">
                    Premium Hardware Products
                  </button>
                </li>
                <li>
                  <button onClick={() => { setCurrentPage('free-quote'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-solar-yellow-500 transition-colors cursor-pointer text-left font-bold text-solar-yellow-400">
                    Get Free Quote & ROI Calculator
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Hotline & Support */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-black tracking-widest text-solar-yellow-400 uppercase">
                SOLAR OPERATIONS DESK
              </h4>
              <ul className="space-y-2.5 text-xs font-mono text-stone-400">
                <li className="flex flex-col">
                  <span className="text-[9px] text-stone-500 uppercase tracking-widest font-bold">Philippine Headquarters</span>
                  <span className="text-stone-300 font-sans font-medium text-xs mt-0.5">Metro Manila, Philippines</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-[9px] text-stone-500 uppercase tracking-widest font-bold">System Hotline</span>
                  <a href="tel:+63288880000" className="text-stone-300 hover:text-solar-yellow-500 transition-colors font-sans font-medium text-xs mt-0.5">+63 (2) 8888-0000</a>
                </li>
                <li className="flex flex-col">
                  <span className="text-[9px] text-stone-500 uppercase tracking-widest font-bold">Engineering Desk</span>
                  <a href="mailto:engineering@powershift.energy" className="text-stone-300 hover:text-solar-yellow-500 transition-colors font-sans font-medium text-xs mt-0.5">engineering@powershift.energy</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright Block */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-stone-500">
            <div>
              &copy; {new Date().getFullYear()} Powershift Solar. All engineering assets and system layouts are proprietary.
            </div>
            <div className="flex gap-4">
              <button onClick={() => { window.location.href = '/admin.html'; }} className="hover:text-solar-yellow-500 transition-colors cursor-pointer uppercase">Admin Portal</button>
              <button onClick={() => navigateToSection('testimonials')} className="hover:text-solar-yellow-500 transition-colors cursor-pointer uppercase">Testimonials</button>
              <button onClick={() => navigateToSection('contact')} className="hover:text-solar-yellow-500 transition-colors cursor-pointer uppercase">Solar Hotline</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Chatbot Widget Overlay */}
      <div className="fixed bottom-6 right-6 z-50 font-sans flex flex-col items-end">
        <AnimatePresence>
          {chatWidgetState === 'chatbot' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 20, stiffness: 150 }}
              className="mb-4 w-[calc(100vw-2rem)] sm:w-[380px] h-[500px] max-h-[calc(100vh-140px)] bg-white rounded-2xl shadow-2xl border border-stone-200/80 flex flex-col overflow-hidden z-50 animate-in"
            >
              {/* Chat Header: Deep Forest Green (#0B4619) */}
              <div className="bg-[#0B4619] px-4 py-4 flex items-center justify-between text-white border-b border-[#093613] shrink-0">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white">
                      <Sun className="w-5 h-5 fill-[#F2C100] text-[#F2C100]" />
                    </div>
                    {/* Active Online indicator dot */}
                    <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 border-2 border-white"></span>
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-sm leading-tight text-white uppercase tracking-wider">Powershift AI</h3>
                    <p className="text-[10px] text-[#F2C100] font-mono tracking-widest flex items-center gap-1 mt-0.5">
                      ONLINE ASSISTANT
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-1">
                  {/* Return to channels menu */}
                  <button
                    onClick={() => setChatWidgetState('menu')}
                    className="p-1.5 rounded-lg hover:bg-white/10 text-white/85 hover:text-white transition-all cursor-pointer"
                    title="Back to Channels"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                  </button>
                  {/* Close completely */}
                  <button
                    onClick={() => setChatWidgetState('closed')}
                    className="p-1.5 rounded-lg hover:bg-white/10 text-white/85 hover:text-white transition-all cursor-pointer"
                    title="Minimize Chat"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Message scrollable area with subtle gray background */}
              <div className="flex-1 overflow-y-auto p-4 bg-stone-50 space-y-4 flex flex-col min-h-0">
                {chatMessages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[85%] rounded-2xl p-3.5 shadow-sm text-xs sm:text-sm leading-relaxed ${
                        isUser 
                          ? 'bg-[#0B4619] text-white rounded-br-none' 
                          : 'bg-white text-stone-800 border border-stone-200/50 rounded-bl-none'
                      }`}>
                        <p className="whitespace-pre-wrap">{msg.text}</p>
                        <span className={`block text-[9px] mt-1.5 font-mono ${
                          isUser ? 'text-white/60 text-right' : 'text-stone-400'
                        }`}>
                          {msg.time}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Pre-populated standard clickable technical inquiry selection buttons */}
                {chatMessages.length === 1 && (
                  <div className="flex flex-col gap-2 pt-2">
                    <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest font-black leading-none mb-1">
                      Frequently Asked
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <button
                        onClick={() => handleSendChatMessage(undefined, "How much can I save with solar?")}
                        className="w-full text-left bg-white hover:bg-stone-100 border border-stone-200 text-xs px-3.5 py-2.5 rounded-xl block font-medium hover:border-[#0B4619] transition-all cursor-pointer"
                      >
                        How much can I save with solar?
                      </button>
                      <button
                        onClick={() => handleSendChatMessage(undefined, "Inquire about Net Metering")}
                        className="w-full text-left bg-white hover:bg-stone-100 border border-stone-200 text-xs px-3.5 py-2.5 rounded-xl block font-medium hover:border-[#0B4619] transition-all cursor-pointer"
                      >
                        Inquire about Net Metering
                      </button>
                      <button
                        onClick={() => handleSendChatMessage(undefined, "Request an Energy Audit")}
                        className="w-full text-left bg-white hover:bg-stone-100 border border-stone-200 text-xs px-3.5 py-2.5 rounded-xl block font-medium hover:border-[#0B4619] transition-all cursor-pointer"
                      >
                        Request an Energy Audit
                      </button>
                      <button
                        onClick={() => handleSendChatMessage(undefined, "View Solar Array Specs")}
                        className="w-full text-left bg-white hover:bg-stone-100 border border-stone-200 text-xs px-3.5 py-2.5 rounded-xl block font-medium hover:border-[#0B4619] transition-all cursor-pointer"
                      >
                        View Solar Array Specs
                      </button>
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* Input Footer: Clean white with Solar Yellow send arrow */}
              <form 
                onSubmit={handleSendChatMessage}
                className="bg-white p-3 border-t border-stone-200/80 flex items-center gap-2 shrink-0"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2.5 bg-stone-50 border border-stone-150 rounded-xl text-stone-800 text-xs sm:text-sm placeholder-stone-400 focus:outline-none focus:border-[#0B4619] focus:bg-white transition-all font-medium"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim()}
                  className="w-10 h-10 rounded-xl bg-[#F2C100] hover:bg-[#d4a800] disabled:bg-stone-100 disabled:text-stone-300 text-forest-950 flex items-center justify-center shadow-md transition-all active:scale-95 disabled:pointer-events-none shrink-0 cursor-pointer"
                  aria-label="Send Message"
                >
                  <Send className="w-4 h-4 fill-current text-forest-950" />
                </button>
              </form>
            </motion.div>
          )}

          {chatWidgetState === 'menu' && (
            <div className="flex items-center gap-3 mb-4 mr-1">
              {/* Button 1: Close Button (X) */}
              <motion.button
                onClick={() => setChatWidgetState('closed')}
                initial={{ opacity: 0, scale: 0, rotate: -270, x: 20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, x: 0 }}
                exit={{ opacity: 0, scale: 0, rotate: 270, x: 20 }}
                transition={{ type: 'spring', damping: 15, stiffness: 120, delay: 0 }}
                className="w-12 h-12 rounded-full bg-stone-800 hover:bg-stone-950 text-white flex items-center justify-center transition-colors cursor-pointer shadow-md transform hover:scale-105 active:scale-95"
                title="Close Menu"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </motion.button>

              {/* Button 2: Messenger Circle Button */}
              <motion.button
                onClick={() => setChatWidgetState('messenger')}
                initial={{ opacity: 0, scale: 0, rotate: -270, x: 20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, x: 0 }}
                exit={{ opacity: 0, scale: 0, rotate: 270, x: 20 }}
                transition={{ type: 'spring', damping: 15, stiffness: 120, delay: 0.05 }}
                className="w-12 h-12 rounded-full bg-[#0084FF] hover:bg-[#0072DB] text-white flex items-center justify-center transition-colors cursor-pointer shadow-md transform hover:scale-105 active:scale-95"
                title="Message on Messenger"
              >
                <svg className="w-5.5 h-5.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.36 2 2 6.13 2 11.5c0 2.9 1.25 5.51 3.25 7.37.17.15.27.37.27.6v2.67c0 .48.51.81.95.6l3.05-1.42c.16-.07.34-.09.51-.04 1.13.31 2.33.48 3.57.48 5.64 0 10-4.13 10-9.5S17.64 2 12 2zm1.44 12.3l-2.61-2.78-5.1 2.78c-.53.29-1.12-.29-.86-.83l2.78-5.07 2.61 2.78 5.1-2.78c.53-.29 1.12.29.86.83l-2.78 5.07z" />
                </svg>
              </motion.button>

              {/* Button 3: WhatsApp Circle Button */}
              <motion.button
                onClick={() => setChatWidgetState('whatsapp')}
                initial={{ opacity: 0, scale: 0, rotate: -270, x: 20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, x: 0 }}
                exit={{ opacity: 0, scale: 0, rotate: 270, x: 20 }}
                transition={{ type: 'spring', damping: 15, stiffness: 120, delay: 0.1 }}
                className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center transition-colors cursor-pointer shadow-md transform hover:scale-105 active:scale-95"
                title="Message on WhatsApp"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 001.335 4.975L2 22l5.233-1.372a9.93 9.93 0 004.77 1.218h.004c5.505 0 9.988-4.478 9.989-9.985a9.98 9.98 0 00-2.925-7.064A9.93 9.93 0 0012.012 2zm5.83 14.168c-.24.675-1.185 1.246-1.636 1.306-.445.06-1.026.084-2.887-.648-2.38-.936-3.882-3.354-4.002-3.513-.11-.15-.964-1.282-.964-2.447a2.53 2.53 0 01.76-1.848c.245-.24.53-.301.7-.301.173 0 .346.002.497.01.162.008.38-.063.593.447.22.53.753 1.838.82 1.97.06.13.11.29.02.47-.09.18-.135.29-.27.45l-.41.492c-.134.15-.275.312-.116.582.16.27.708 1.164 1.52 1.888.65.578 1.2.756 1.37.84.17.085.27.073.37-.04.1-.11.425-.494.538-.663.11-.17.22-.14.37-.085.15.056.953.45 1.115.53.16.084.27.126.31.195.04.07.04.4-.2.1.9zm0 0" />
                </svg>
              </motion.button>

              {/* Button 4: Viber Circle Button */}
              <motion.button
                onClick={() => setChatWidgetState('viber')}
                initial={{ opacity: 0, scale: 0, rotate: -270, x: 20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, x: 0 }}
                exit={{ opacity: 0, scale: 0, rotate: 270, x: 20 }}
                transition={{ type: 'spring', damping: 15, stiffness: 120, delay: 0.15 }}
                className="w-12 h-12 rounded-full bg-[#D13EBF] hover:bg-[#b834a7] text-white flex items-center justify-center transition-colors cursor-pointer shadow-md transform hover:scale-105 active:scale-95"
                title="Message on Viber"
              >
                <svg className="w-5.5 h-5.5 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M19.336 16.924c-.506-.39-2.072-1.393-2.39-1.503-.31-.11-.53-.08-.76.15-.223.235-.86.91-.106 1.77.34.39 1.636 1.18 2.213.78.6-.42.92-1.24.92-1.24s.12-.3-.02-.5c-.15-.19-.356-.27-.857-.46zm-5.46-3.818c-.283.056-.47.195-.497.38-.035.244.13.435.344.485.457.107 1.056.242 1.455.514.316.216.593-.163.593-.163.164-.24-.047-.44-.247-.565-.4-.252-.9-.374-1.648-.65zm.81-1.85c-.324-.067-.545.1-.603.284-.073.235.08.452.285.515.93.28 1.93.812 2.623 1.547.247.262.628-.057.628-.057.25-.23-.004-.492-.2-.68-.844-.897-1.92-1.464-2.733-1.61zm1.054-1.905c-.328-.063-.56.1-.62.28-.073.23.076.456.28.52 1.343.43 2.793 1.258 3.753 2.222 1.057 1.062 1.83 2.502 2.193 3.868.06.23.284.34.516.27.234-.07.34-.294.276-.525-.42-1.58-1.296-3.236-2.52-4.463-1.112-1.116-2.767-2.05-4.437-2.45c-.32-.08-.553.08-.567.28zm-6.272.77c.48-.04 1.12.04 1.442.223.322.184.24.62.24.62s-.124.32-.424.32c-.3 0-.66-.184-1.14-.144-.48.04-1.02.26-1.46.7-.44.44-.66.98-.7 1.46-.04.48.144.84.144 1.14 0 .3-.32.424-.32.424s-.436.082-.62-.24c-.183-.322-.26-.962-.22-1.442.04-.48.24-1.08.68-1.52.44-.44 1.04-.64 1.52-.68zM2 12c0 5.523 4.477 10 10 10s10-4.477 10-10S17.523 2 12 2 2 6.477 2 12zm13.11 3.25c-.27.243-.45.485-.698.485-.24 0-2.316-1.573-3.666-2.923-1.35-1.35-2.923-3.426-2.923-3.666 0-.248.242-.428.485-.698.39-.434.99-.95.895-1.347-.095-.395-1.12-2.617-1.342-3.048-.22-.43-.48-.523-.742-.523-.263 0-.742.083-1.14.48a4.912 4.912 0 00-1.485 3.525c0 2.21 1.442 4.887 3.393 6.838s4.628 3.393 6.838 3.393c1.7 0 2.973-.83 3.525-1.485.4-.4.48-.877.48-1.14 0-.262-.093-.523-.523-.742-.43-.22-2.653-1.247-3.048-1.342-.396-.095-.913.506-1.347.895zm0 0" />
                </svg>
              </motion.button>

              {/* Button 5: AI Chatbot Button */}
              <motion.button
                onClick={() => setChatWidgetState('chatbot')}
                initial={{ opacity: 0, scale: 0, rotate: -270, x: 20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, x: 0 }}
                exit={{ opacity: 0, scale: 0, rotate: 270, x: 20 }}
                transition={{ type: 'spring', damping: 15, stiffness: 120, delay: 0.2 }}
                className="w-12 h-12 rounded-full bg-[#0B4619] hover:bg-[#063B14] text-[#F2C100] flex items-center justify-center transition-colors cursor-pointer shadow-md transform hover:scale-105 active:scale-95 relative group"
                title="Chat with Powershift AI"
              >
                <Zap className="w-5.5 h-5.5 fill-current text-[#F2C100]" />
              </motion.button>
            </div>
          )}

          {(chatWidgetState === 'viber' || chatWidgetState === 'messenger' || chatWidgetState === 'whatsapp') && (() => {
            const platform = chatWidgetState;
            
            // Define styling and properties dynamically
            let headerBg = 'bg-[#0084FF]';
            let borderBg = 'border-[#0072DB]';
            let title = 'Messenger Support';
            let subtitle = 'MESSENGER CHAT';
            let themeColor = '#0084FF';
            let channelName = 'Messenger';
            
            let icon = (
              <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
                <path d="M12 2C6.36 2 2 6.13 2 11.5c0 2.9 1.25 5.51 3.25 7.37.17.15.27.37.27.6v2.67c0 .48.51.81.95.6l3.05-1.42c.16-.07.34-.09.51-.04 1.13.31 2.33.48 3.57.48 5.64 0 10-4.13 10-9.5S17.64 2 12 2zm1.44 12.3l-2.61-2.78-5.1 2.78c-.53.29-1.12-.29-.86-.83l2.78-5.07 2.61 2.78 5.1-2.78c.53-.29 1.12.29.86.83l-2.78 5.07z" />
              </svg>
            );

            if (platform === 'whatsapp') {
              headerBg = 'bg-[#25D366]';
              borderBg = 'border-[#20ba59]';
              title = 'WhatsApp Support';
              subtitle = 'WHATSAPP CHAT';
              themeColor = '#25D366';
              channelName = 'WhatsApp';
              icon = (
                <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 001.335 4.975L2 22l5.233-1.372a9.93 9.93 0 004.77 1.218h.004c5.505 0 9.988-4.478 9.989-9.985a9.98 9.98 0 00-2.925-7.064A9.93 9.93 0 0012.012 2zm5.83 14.168c-.24.675-1.185 1.246-1.636 1.306-.445.06-1.026.084-2.887-.648-2.38-.936-3.882-3.354-4.002-3.513-.11-.15-.964-1.282-.964-2.447a2.53 2.53 0 01.76-1.848c.245-.24.53-.301.7-.301.173 0 .346.002.497.01.162.008.38-.063.593.447.22.53.753 1.838.82 1.97.06.13.11.29.02.47-.09.18-.135.29-.27.45l-.41.492c-.134.15-.275.312-.116.582.16.27.708 1.164 1.52 1.888.65.578 1.2.756 1.37.84.17.085.27.073.37-.04.1-.11.425-.494.538-.663.11-.17.22-.14.37-.085.15.056.953.45 1.115.53.16.084.27.126.31.195.04.07.04.4-.2.1.9zm0 0" />
                </svg>
              );
            } else if (platform === 'viber') {
              headerBg = 'bg-[#D13EBF]';
              borderBg = 'border-[#b834a7]';
              title = 'Viber Support';
              subtitle = 'VIBER CHAT';
              themeColor = '#D13EBF';
              channelName = 'Viber';
              icon = (
                <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M19.336 16.924c-.506-.39-2.072-1.393-2.39-1.503-.31-.11-.53-.08-.76.15-.223.235-.86.91-.106 1.77.34.39 1.636 1.18 2.213.78.6-.42.92-1.24.92-1.24s.12-.3-.02-.5c-.15-.19-.356-.27-.857-.46zm-5.46-3.818c-.283.056-.47.195-.497.38-.035.244.13.435.344.485.457.107 1.056.242 1.455.514.316.216.593-.163.593-.163.164-.24-.047-.44-.247-.565-.4-.252-.9-.374-1.648-.65zm.81-1.85c-.324-.067-.545.1-.603.284-.073.235.08.452.285.515.93.28 1.93.812 2.623 1.547.247.262.628-.057.628-.057.25-.23-.004-.492-.2-.68-.844-.897-1.92-1.464-2.733-1.61zm1.054-1.905c-.328-.063-.56.1-.62.28-.073.23.076.456.28.52 1.343.43 2.793 1.258 3.753 2.222 1.057 1.062 1.83 2.502 2.193 3.868.06.23.284.34.516.27.234-.07.34-.294.276-.525-.42-1.58-1.296-3.236-2.52-4.463-1.112-1.116-2.767-2.05-4.437-2.45c-.32-.08-.553.08-.567.28zm-6.272.77c.48-.04 1.12.04 1.442.223.322.184.24.62.24.62s-.124.32-.424.32c-.3 0-.66-.184-1.14-.144-.48.04-1.02.26-1.46.7-.44.44-.66.98-.7 1.46-.04.48.144.84.144 1.14 0 .3-.32.424-.32.424s-.436.082-.62-.24c-.183-.322-.26-.962-.22-1.442.04-.48.24-1.08.68-1.52.44-.44 1.04-.64 1.52-.68zM2 12c0 5.523 4.477 10 10 10s10-4.477 10-10S17.523 2 12 2 2 6.477 2 12zm13.11 3.25c-.27.243-.45.485-.698.485-.24 0-2.316-1.573-3.666-2.923-1.35-1.35-2.923-3.426-2.923-3.666 0-.248.242-.428.485-.698.39-.434.99-.95.895-1.347-.095-.395-1.12-2.617-1.342-3.048-.22-.43-.48-.523-.742-.523-.263 0-.742.083-1.14.48a4.912 4.912 0 00-1.485 3.525c0 2.21 1.442 4.887 3.393 6.838s4.628 3.393 6.838 3.393c1.7 0 2.973-.83 3.525-1.485.4-.4.48-.877.48-1.14 0-.262-.093-.523-.523-.742-.43-.22-2.653-1.247-3.048-1.342-.396-.095-.913.506-1.347.895zm0 0" />
                </svg>
              );
            }

            const messageText = `Hello Powershift Solar! I'd like to inquire about your services. Here are my details:
Name: ${routingFormData.name}
Email: ${routingFormData.email}
Phone: ${routingFormData.phone}
Inquiry: ${routingFormData.inquiry}`;

            let redirectUrl = '#';
            if (platform === 'whatsapp') {
              redirectUrl = `https://wa.me/639354796321?text=${encodeURIComponent(platformChatInput)}`;
            } else if (platform === 'messenger') {
              redirectUrl = `https://m.me/powershiftsolar?text=${encodeURIComponent(platformChatInput)}`;
            } else if (platform === 'viber') {
              redirectUrl = `viber://chat?number=%2B639354796321&draft=${encodeURIComponent(platformChatInput)}`;
            }

            return (
              <motion.div
                key={platform}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 20, stiffness: 150 }}
                className="mb-4 w-[calc(100vw-2rem)] sm:w-[380px] h-[500px] max-h-[calc(100vh-140px)] bg-white rounded-2xl shadow-2xl border border-stone-200/80 flex flex-col overflow-hidden z-50 animate-in"
              >
                {/* Dynamic Channel Header */}
                <div className={`${headerBg} px-4 py-4 flex items-center justify-between text-white border-b ${borderBg} shrink-0`}>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white">
                        {icon}
                      </div>
                      <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 border-2 border-white"></span>
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-sm leading-tight text-white uppercase tracking-wider">{title}</h3>
                      <p className="text-[10px] text-white/90 font-mono tracking-widest flex items-center gap-1 mt-0.5">
                        {subtitle}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setChatWidgetState('menu')}
                      className="p-1.5 rounded-lg hover:bg-white/10 text-white/85 hover:text-white transition-all cursor-pointer"
                      title="Back to Channels"
                    >
                      <ArrowLeftRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setChatWidgetState('closed')}
                      className="p-1.5 rounded-lg hover:bg-white/10 text-white/85 hover:text-white transition-all cursor-pointer"
                      title="Minimize Chat"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Main body of the Chatbox */}
                <div className="flex-1 overflow-y-auto p-4 bg-stone-50 flex flex-col justify-between min-h-0 space-y-4">
                  {/* Chat Message Box mimicking welcome message */}
                  <div className="space-y-4 flex-1 overflow-y-auto pr-1">
                    <div className="flex justify-start">
                      <div className="max-w-[90%] rounded-2xl p-3.5 shadow-sm text-xs sm:text-sm bg-white text-stone-800 border border-stone-200/50 rounded-bl-none leading-relaxed">
                        <p className="font-medium mb-1 text-stone-900">
                          Welcome to Powershift {channelName}! 👋
                        </p>
                        <p className="text-stone-600 text-xs leading-relaxed">
                          Please let us know your details (such as Name, Email, and Phone number) and your inquiry in your message. Type your message below and press Send to launch our official {channelName} channel!
                        </p>
                        <span className="block text-[9px] mt-1.5 font-mono text-stone-400">
                          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>

                    {/* Quick suggestion tags to auto fill */}
                    <div className="space-y-2 pt-2">
                      <p className="text-[10px] font-mono text-stone-400 uppercase tracking-wider font-bold">Suggested starters:</p>
                      <div className="flex flex-col gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPlatformChatInput("Hi Powershift! My name is [Name], my email is [Email], and my phone is [Phone]. I'd like to get a free solar quote for my home.")}
                          className="text-left bg-white hover:bg-stone-100 border border-stone-200 text-xs px-3 py-2 rounded-xl block font-medium transition-all text-stone-700 cursor-pointer hover:border-stone-400 active:scale-[0.98]"
                        >
                          "Hi Powershift! I'd like to get a free solar quote..."
                        </button>
                        <button
                          type="button"
                          onClick={() => setPlatformChatInput("Hello! My name is [Name] (email: [Email], phone: [Phone]). I am inquiring about solar panel pricing and net metering.")}
                          className="text-left bg-white hover:bg-stone-100 border border-stone-200 text-xs px-3 py-2 rounded-xl block font-medium transition-all text-stone-700 cursor-pointer hover:border-stone-400 active:scale-[0.98]"
                        >
                          "Hello! I am inquiring about solar pricing..."
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Submission and Redirect button block */}
                  <div className="pt-2 border-t border-stone-200/60 shrink-0">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (platformChatInput.trim()) {
                          window.open(redirectUrl, '_blank', 'noopener,noreferrer');
                          setPlatformChatInput('');
                        }
                      }}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="text"
                        value={platformChatInput}
                        onChange={(e) => setPlatformChatInput(e.target.value)}
                        placeholder="Type name, contact, inquiry..."
                        className="flex-1 px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-800 text-xs sm:text-sm placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:bg-white transition-all font-medium"
                      />
                      <button
                        type="submit"
                        disabled={!platformChatInput.trim()}
                        className="w-10 h-10 rounded-xl text-white flex items-center justify-center shadow-md transition-all active:scale-95 disabled:bg-stone-100 disabled:text-stone-300 disabled:pointer-events-none shrink-0 cursor-pointer"
                        style={{ backgroundColor: platformChatInput.trim() ? themeColor : '#f5f5f4' }}
                        aria-label="Send via Platform"
                      >
                        <Send className="w-4 h-4 fill-current" />
                      </button>
                    </form>
                    <span className="block text-center text-[10px] text-stone-400 mt-2 font-mono">
                      Pressing Send opens your local {channelName} app securely.
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>

        {/* FAB (Closed state trigger and unread notification badge) */}
        {chatWidgetState === 'closed' && (
          <button
            onClick={() => setChatWidgetState('menu')}
            className="w-14 h-14 rounded-full bg-[#063B14] hover:bg-[#0B4619] shadow-xl hover:scale-105 active:scale-95 transition-all text-white flex items-center justify-center cursor-pointer relative group"
            aria-label="Open Chat Channels"
          >
            {/* Outer slow pulse indicator that is forest green */}
            <span className="absolute -inset-1 rounded-full bg-[#063B14]/20 animate-pulse -z-10 group-hover:scale-110 transition-all duration-300" />
            
            {/* Message outline symbol */}
            <MessageSquare className="w-6 h-6 text-white stroke-[2.5]" />

            {/* The Number Notifier badge */}
            <span className="absolute -top-1 -right-1 w-5.5 h-5.5 bg-[#F2C100] text-stone-900 font-sans font-black text-[11px] rounded-full flex items-center justify-center border-2 border-white shadow-sm leading-none">
              1
            </span>
          </button>
        )}
      </div>

    </div>
  );
}

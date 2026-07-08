import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Phone, Mail, MapPin, ChevronDown, ChevronUp, CheckCircle, ArrowRight, Clock, Copy, Download, Lightbulb, Cpu, Snowflake, Database, BatteryCharging, Moon } from 'lucide-react';
import { jsPDF } from 'jspdf';

import { submitInboundLead } from '../sync';
import MultiPageQuoteForm from './MultiPageQuoteForm';

export default function FreeQuotePage() {
  // Form input state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    serviceCategory: 'Commercial Rooftop',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // FAQ accordion open/close state
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);

  // Solar Calculator state
  const [billInput, setBillInput] = useState<number>(12000);
  const [pricePerKwh, setPricePerKwh] = useState<number>(11.5);
  const [copied, setCopied] = useState(false);

  const [calcResults, setCalcResults] = useState({
    systemSize: 8.7,
    solarPanelsCost: 226200,
    inverterCost: 113100,
    lithiumStorageCost: 141375,
    balanceCost: 84825,
    totalInvestment: 565500,
    paybackYears: 4,
    paybackMonths: 7,
    estSavings: 10200,
  });

  const handleCalculate = () => {
    const size = billInput / (pricePerKwh * 120);
    const systemSizeVal = Number(size.toFixed(2));
    const total = Math.round(systemSizeVal * 65000);
    
    // Itemized breakdown:
    // Panels (40%), Inverter (20%), Lithium Battery Storage (25%), Balance (15%)
    const panels = Math.round(total * 0.40);
    const inverter = Math.round(total * 0.20);
    const batteries = Math.round(total * 0.25);
    const balance = total - panels - inverter - batteries; // guarantees perfect matching sum
    
    // Monthly Savings (using 0.85 efficiency factor)
    const monthlySavings = Math.round(billInput * 0.85);
    
    // Payback calculation:
    let paybackYears = 0;
    let paybackMonths = 0;
    if (monthlySavings > 0) {
      const paybackInYears = total / (monthlySavings * 12);
      const totalMonths = Math.round(paybackInYears * 12);
      paybackYears = Math.floor(totalMonths / 12);
      paybackMonths = totalMonths % 12;
    }

    setCalcResults({
      systemSize: systemSizeVal,
      solarPanelsCost: panels,
      inverterCost: inverter,
      lithiumStorageCost: batteries,
      balanceCost: balance,
      totalInvestment: total,
      paybackYears: paybackYears,
      paybackMonths: paybackMonths,
      estSavings: monthlySavings,
    });
  };

  // Keep it reactive to keyboard updates & mount
  useEffect(() => {
    handleCalculate();
  }, [billInput, pricePerKwh]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.firstName.trim() && formData.phone.trim()) {
      submitInboundLead({
        name: `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        service: formData.serviceCategory,
        consumption: `${billInput} PHP Bill`,
        region: 'Metro Manila'
      });
      setIsSubmitted(true);
    }
  };

  const toggleFaq = (index: number) => {
    setActiveFaqIndex(activeFaqIndex === index ? null : index);
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    
    // Set up branding colors
    const primaryColor = [11, 70, 25]; // #0B4619 (Forest Green)
    const secondaryColor = [242, 193, 0]; // #F2C100 (Solar Yellow)
    const darkTextColor = [30, 30, 30];
    const lightGrey = [245, 245, 245];
    const borderGrey = [220, 220, 220];

    // Page 1
    // Draw Header Banner
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(0, 0, 210, 40, 'F');
    
    // Header Title
    doc.setTextColor(255, 255, 255);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(22);
    doc.text("POWERSHIFT SOLAR", 15, 20);
    
    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.setFontSize(10);
    doc.setFont("Helvetica", "bold");
    doc.text("SYSTEM SIZING & INVESTMENT ESTIMATE", 15, 28);
    
    // Watermark/Metadata
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(8);
    doc.setFont("Helvetica", "normal");
    doc.text(`DATE: ${new Date().toLocaleDateString()}`, 160, 20);
    doc.text("VERSION: 2.4", 160, 25);

    let y = 55;

    // Introduction
    doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
    doc.setFontSize(10);
    doc.setFont("Helvetica", "normal");
    doc.text("Thank you for choosing Powershift Solar. Below is your custom high-fidelity energy simulation and solar investment report based on the parameters provided.", 15, y, { maxWidth: 180 });
    y += 15;

    // SECTION 1: CUSTOMER ENERGY PROFILE
    doc.setFillColor(lightGrey[0], lightGrey[1], lightGrey[2]);
    doc.rect(15, y, 180, 28, 'F');
    
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11);
    doc.text("1. CUSTOMER ENERGY PROFILE", 20, y + 8);
    
    doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Monthly Electric Bill:`, 20, y + 18);
    doc.setFont("Helvetica", "bold");
    doc.text(`PHP ${billInput.toLocaleString()}`, 65, y + 18);
    
    doc.setFont("Helvetica", "normal");
    doc.text(`Current Utility Price:`, 110, y + 18);
    doc.setFont("Helvetica", "bold");
    doc.text(`PHP ${pricePerKwh.toFixed(2)} / kWh`, 155, y + 18);
    
    y += 38;

    // SECTION 2: RECOMMENDED SYSTEM SPECIFICATIONS
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.text("2. RECOMMENDED SYSTEM SPECIFICATIONS", 15, y);
    y += 6;
    
    // Draw table grid
    doc.setDrawColor(borderGrey[0], borderGrey[1], borderGrey[2]);
    doc.line(15, y, 195, y);
    
    const rowHeight = 8;
    const specData = [
      ["Recommended System Size", `${calcResults.systemSize} kWp`],
      ["Est. Monthly Solar Generation", `${Math.round(calcResults.systemSize * 120)} kWh`],
      ["Est. Monthly Savings", `PHP ${calcResults.estSavings.toLocaleString()}`],
      ["Est. Annual Savings", `PHP ${(calcResults.estSavings * 12).toLocaleString()}`],
      ["Estimated Payback Period", `${calcResults.paybackYears} Years, ${calcResults.paybackMonths} Months`]
    ];

    specData.forEach((row, idx) => {
      y += rowHeight;
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
      doc.text(row[0], 20, y - 2);
      
      doc.setFont("Helvetica", "bold");
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.text(row[1], 120, y - 2);
      
      doc.setDrawColor(borderGrey[0], borderGrey[1], borderGrey[2]);
      doc.line(15, y, 195, y);
    });
    
    y += 15;

    // SECTION 3: TURNKEY INVESTMENT BREAKDOWN
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.text("3. TURNKEY INVESTMENT BREAKDOWN", 15, y);
    y += 6;

    doc.setDrawColor(borderGrey[0], borderGrey[1], borderGrey[2]);
    doc.line(15, y, 195, y);

    const costData = [
      ["Solar PV Modules (Premium Tier-1)", `PHP ${calcResults.solarPanelsCost.toLocaleString()}`],
      ["Hybrid Intelligent Inverter (Pure Sine)", `PHP ${calcResults.inverterCost.toLocaleString()}`],
      ["Lithium Battery Storage (LiFePO4 Pack)", `PHP ${calcResults.lithiumStorageCost.toLocaleString()}`],
      ["Balance of System (Mounting & Engineering)", `PHP ${calcResults.balanceCost.toLocaleString()}`],
    ];

    costData.forEach((row) => {
      y += rowHeight;
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
      doc.text(row[0], 20, y - 2);
      
      doc.setFont("Helvetica", "bold");
      doc.text(row[1], 150, y - 2);
      
      doc.setDrawColor(borderGrey[0], borderGrey[1], borderGrey[2]);
      doc.line(15, y, 195, y);
    });

    // Total turnkey cost
    y += rowHeight + 2;
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(15, y - rowHeight + 1, 180, 10, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFont("Helvetica", "bold");
    doc.text("TOTAL ESTIMATED INVESTMENT", 20, y - 1);
    doc.text(`PHP ${calcResults.totalInvestment.toLocaleString()}`, 150, y - 1);

    y += 18;

    // SECTION 4: ESTIMATED LOAD CAPABILITIES
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.text("4. REPRESENTATIVE LOAD CAPABILITIES", 15, y);
    y += 6;

    doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Based on your recommended system configuration, here is an indicator of what household loads can be powered:", 15, y);
    y += 8;

    doc.setFillColor(lightGrey[0], lightGrey[1], lightGrey[2]);
    doc.rect(15, y, 180, 24, 'F');
    
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(10);
    doc.text("Daytime (Direct Solar Power)", 20, y + 6);
    doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
    doc.setFont("Helvetica", "normal");
    doc.text(`• Inverter Aircon (2200W): ${calcResults.systemSize >= 3.0 ? 'Supported' : 'Backup Needed'}   • Refrigerator (150W): ${calcResults.systemSize >= 1.5 ? 'Supported' : 'Backup Needed'}`, 20, y + 13);
    doc.text(`• Laptop Workstation (80W): ${calcResults.systemSize >= 0.5 ? 'Supported' : 'Backup Needed'} • Electric Fan (55W): ${calcResults.systemSize >= 0.2 ? 'Supported' : 'Backup Needed'}`, 20, y + 19);

    y += 30;
    doc.setFillColor(lightGrey[0], lightGrey[1], lightGrey[2]);
    doc.rect(15, y, 180, 24, 'F');
    
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(10);
    doc.text("Nighttime (UPS Battery Backup)", 20, y + 6);
    doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
    doc.setFont("Helvetica", "normal");
    doc.text(`• LED Lights (30W): ${calcResults.systemSize >= 0.8 ? 'Supported' : 'Grid Backup'}   • Electric Fan (55W): ${calcResults.systemSize >= 1.2 ? 'Supported' : 'Grid Backup'}`, 20, y + 13);
    doc.text(`• Television (100W): ${calcResults.systemSize >= 2.5 ? 'Supported' : 'Grid Backup'} • Wifi Router (25W): ${calcResults.systemSize >= 0.3 ? 'Supported' : 'Grid Backup'}`, 20, y + 19);

    y += 35;

    // Contact Footer Information
    doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setLineWidth(1);
    doc.line(15, y, 195, y);
    
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(10);
    doc.text("CONTACT OUR ENGINEERING DESK TO GET A DETAILED PROPOSAL", 15, y + 6);
    
    doc.setTextColor(darkTextColor[0], darkTextColor[1], darkTextColor[2]);
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Email: proposals@powershiftsolar.com  |  Phone: 0935 479 6321  |  Web: powershiftsolar.com", 15, y + 12);
    
    // Save Document
    doc.save(`Powershift_Solar_Report_${Math.round(calcResults.systemSize)}kWp.pdf`);
  };

  const faqItems = [
    {
      q: "How long does installation take?",
      a: "Installation takes 3 to 5 days for residential homes and 2 to 4 weeks for commercial facilities. We handle all engineering designs and structural planning beforehand."
    },
    {
      q: "What happens during cloudy days or typhoons?",
      a: "Our high-efficiency solar panels continue to harvest energy under cloudy conditions. For power outages or stormy weather, our battery storage systems seamlessly supply backup power."
    },
    {
      q: "How does Net Metering save me money?",
      a: "Net Metering lets you sell excess solar power back to the local utility grid. The grid operator applies these as credits on your bill, further reducing your monthly electricity costs."
    },
    {
      q: "Will the roof installation cause leaks?",
      a: "No. We use professional zero-penetration mounting systems for flat roofs and specialized leak-proof brackets for metal sheets to ensure your roof's warranty and waterproofing remain intact."
    },
    {
      q: "What is the lifespan of the solar system?",
      a: "Our premium solar panels are built to last over 25 years with a linear performance warranty, while modern hybrid inverters have a lifetime of 5 to 10 years with extended support options."
    }
  ];

  return (
    <div className="font-sans antialiased text-stone-900 bg-white">
      {/* Hero Header Section */}
      <section className="relative min-h-[50vh] flex items-center bg-forest-950 overflow-hidden py-24 sm:py-32 print:hidden">
        {/* Full-width premium background of solar arrays */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://solenergy.com.ph/wp-content/uploads/2021/09/DJI_0751-1-1024x768.jpg"
            alt="Premium utility-scale solar array installation showcasing clean green energy systems"
            className="w-full h-full object-cover object-center opacity-45 scale-102 select-none pointer-events-none"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-transparent opacity-80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl text-left"
          >
            <span className="inline-flex items-center gap-2 text-solar-yellow-400 text-xs font-mono font-black tracking-widest uppercase mb-6">
              <Zap className="w-3.5 h-3.5 fill-solar-yellow-400 text-solar-yellow-400 shrink-0" />
              <span>BESPOKE ENGINEERING PROPOSALS</span>
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-none mb-6 uppercase">
              Get A Free Quote
            </h1>
            <p className="text-stone-300 font-sans text-base sm:text-lg lg:text-xl leading-relaxed font-light max-w-xl md:max-w-2xl">
              Request a custom solar simulation and financial payback assessment. Our engineers analyze your structure for a highly optimized design.
            </p>
          </motion.div>
        </div>
      </section>
      



      {/* SECTION 1: CONTACT GRID (Two-Column Asymmetrical Split) */}
      <section className="bg-slate-50 py-20 sm:py-28 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
            
            {/* LEFT COLUMN (Contact Details - Structure Constraint: Unboxed directly on section background) */}
            <div className="space-y-8 lg:pr-6">
              <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-solar-yellow-600 font-bold mb-4 block">
                DIRECT CHANNELS
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B4619] tracking-tight leading-none">
                Your Dream Project Starts With Us!
              </h2>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-normal">
                Our engineers analyze your site structure and energy patterns for exact savings simulations. Contact us directly below.
              </p>

              <div className="space-y-6 pt-4 border-t border-slate-200">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-forest-950 text-solar-yellow-400 rounded-lg shrink-0 shadow-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-stone-500 uppercase tracking-widest font-bold">Direct Phone line</span>
                    <a href="tel:09354796321" className="text-base sm:text-lg font-bold text-forest-950 block hover:text-solar-yellow-600 transition-colors">
                      0935 479 6321
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-forest-950 text-solar-yellow-400 rounded-lg shrink-0 shadow-sm">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-stone-500 uppercase tracking-widest font-bold">Email Routing</span>
                    <a href="mailto:proposals@powershiftsolar.com" className="text-base sm:text-lg font-bold text-forest-950 block hover:text-solar-yellow-600 transition-colors">
                      proposals@powershiftsolar.com
                    </a>
                  </div>
                </div>

                {/* Coverage Area */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-forest-950 text-solar-yellow-400 rounded-lg shrink-0 shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-stone-500 uppercase tracking-widest font-bold">Coverage Area</span>
                    <span className="text-base sm:text-lg font-bold text-forest-950 block">
                      Southern Tagalog (Cavite, Laguna, Batangas, Quezon) & Metro Manila
                    </span>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-forest-950 text-solar-yellow-400 rounded-lg shrink-0 shadow-sm">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-stone-500 uppercase tracking-widest font-bold">Operating Hours</span>
                    <span className="text-base sm:text-lg font-bold text-forest-950 block">
                      Monday – Saturday, 8:00 AM – 5:00 PM (PST)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: High-conversion assessment form card */}
            <div className="w-full">
              <div className="w-full bg-forest-900/95 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-solar-yellow-500 shadow-2xl text-white text-left">
                <MultiPageQuoteForm theme="dark" layout="hero" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION: Solar ROI & Capacity Calculator Section */}
      <section id="solar-calculator" className="relative bg-stone-50 py-20 sm:py-28 border-t border-slate-100 print:bg-white print:py-4 print:border-none print:shadow-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 print:px-0">
          
          {/* Section Header */}
          <div className="text-center space-y-4 mb-16 print:mb-8">
            <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-solar-yellow-600 font-bold mb-4 block">
              TECHNICAL SIMULATION FOR ROOF SYSTEM ASSETS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B4619] tracking-tight leading-none">
              Solar ROI & Capacity Calculator
            </h2>
            <p className="text-stone-600 font-sans text-sm sm:text-base max-w-2xl mx-auto font-normal">
              Compute your recommended setup size, customized asset budgets, and appliance capability vectors under direct solar harvesting.
            </p>
          </div>

          {/* Calculator Container Layout: 35/65 Single Container Design */}
          <div className="bg-white border border-solar-yellow-500 rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-[35%_65%] print:border-none print:shadow-none">
            
            {/* LEFT SIDE: Parameter Configuration (35% Width with Distinct Background Tint) */}
            <div className="bg-forest-900/95 backdrop-blur-md p-8 sm:p-10 border-r lg:border-r border-b lg:border-b-0 border-forest-800 flex flex-col justify-between text-white print:bg-white print:border-none">
              <div className="space-y-8">
                <div>
                  <span className="text-[10px] font-mono font-black text-solar-yellow-400 uppercase tracking-widest block mb-3">
                    SETUP CALCULATOR
                  </span>
                  <h3 className="text-lg font-display font-black text-white uppercase tracking-wide mb-2">
                    Parameter Configuration
                  </h3>
                  <p className="text-stone-300 text-xs font-sans leading-relaxed font-normal">
                    Define your parameters to generate a custom system sizing report. This interface operates solely via precise manual numeric inputs.
                  </p>
                </div>

                {/* Input Field 1: Monthly Electric Bill */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-mono font-bold uppercase text-stone-300 tracking-wider">
                    Monthly Electric Bill (PHP)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-solar-yellow-400 text-sm font-mono font-bold">₱</span>
                    <input
                      type="number"
                      min="0"
                      max="500000"
                      value={billInput || ''}
                      onChange={(e) => setBillInput(Math.max(0, parseInt(e.target.value) || 0))}
                      placeholder="e.g. 15000"
                      className="w-full text-left text-sm font-mono font-bold bg-forest-950/85 border border-forest-800 text-white focus:border-transparent focus:ring-2 focus:ring-solar-yellow-500 rounded-xl py-3 pl-8 pr-4 focus:outline-none transition-all placeholder:text-stone-500"
                    />
                  </div>
                </div>

                {/* Input Field 2: Price Per kWh */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-mono font-bold uppercase text-stone-300 tracking-wider">
                    Price Per kWh (PHP)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-solar-yellow-400 text-sm font-mono font-bold">₱</span>
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      max="50"
                      value={pricePerKwh || ''}
                      onChange={(e) => setPricePerKwh(Math.max(0, parseFloat(e.target.value) || 0))}
                      placeholder="e.g. 11.50"
                      className="w-full text-left text-sm font-mono font-bold bg-forest-950/85 border border-forest-800 text-white focus:border-transparent focus:ring-2 focus:ring-solar-yellow-500 rounded-xl py-3 pl-8 pr-4 focus:outline-none transition-all placeholder:text-stone-500"
                    />
                  </div>
                </div>

                {/* Core Action Button */}
                <button
                  type="button"
                  onClick={() => {
                    handleCalculate();
                    const el = document.getElementById('solar-calculator-output');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="w-full py-4 bg-solar-yellow-500 hover:bg-solar-yellow-400 text-forest-950 font-mono font-black tracking-widest text-xs uppercase rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer"
                >
                  CALCULATE MY SETUP
                </button>
              </div>

              {/* Watermark brand details */}
              <div className="pt-8 mt-8 border-t border-forest-800 flex flex-col gap-1 text-stone-300 text-[10px] font-mono tracking-wider font-bold uppercase leading-none">
                <span>Powershift Solar</span>
                <span>System Sizing & Investment Model v2.4</span>
              </div>
            </div>

            {/* RIGHT PANEL: Dynamic Performance Output (65% Width) */}
            <div id="solar-calculator-output" className="bg-white p-8 sm:p-10 flex flex-col justify-between space-y-8 scroll-mt-6 print:p-0">
              
              <div className="space-y-8">
                {/* PANEL A: WHAT CAN I RUN? Two-Card Horizontal Layout */}
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest font-black block leading-none mb-1">
                      PANEL A: WHAT CAN I RUN?
                    </span>
                    <h5 className="text-xs font-mono font-black text-[#0B4619] uppercase tracking-widest">
                      Dynamic Load Support Analysis & Grid Capabilities
                    </h5>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Card 1: DAYTIME */}
                    <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/10 flex flex-col justify-between space-y-6 shadow-sm">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Zap className="w-5 h-5 text-[#0B4619] shrink-0" />
                            <span className="font-display font-black text-stone-800 text-xs sm:text-sm uppercase tracking-wide">
                              DAYTIME
                            </span>
                          </div>
                          <span className="bg-[#F2C100] text-stone-900 px-2.5 py-1 rounded font-mono font-black text-[10px] sm:text-xs shrink-0">
                            ₱{Math.round(calcResults.totalInvestment * 0.6).toLocaleString()}
                          </span>
                        </div>
                        
                        {/* Appliance list container styled identical to Panel B */}
                        <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/20 font-mono text-xs text-stone-800">
                          <div className="flex justify-between items-center p-3 border-b border-slate-100 bg-white">
                            <span className="font-bold uppercase text-stone-600 text-left text-[11px] tracking-wide">Inverter Aircon</span>
                            <span className={`font-mono font-extrabold text-xs sm:text-sm shrink-0 ${calcResults.systemSize >= 3.0 ? 'text-[#0B4619]' : 'text-stone-300'}`}>2,200 W</span>
                          </div>
                          <div className="flex justify-between items-center p-3 border-b border-slate-100 bg-white">
                            <span className="font-bold uppercase text-stone-600 text-left text-[11px] tracking-wide">Refrigerator</span>
                            <span className={`font-mono font-extrabold text-xs sm:text-sm shrink-0 ${calcResults.systemSize >= 1.5 ? 'text-[#0B4619]' : 'text-stone-300'}`}>150 W</span>
                          </div>
                          <div className="flex justify-between items-center p-3 border-b border-slate-100 bg-white">
                            <span className="font-bold uppercase text-stone-600 text-left text-[11px] tracking-wide">Laptop + Monitor</span>
                            <span className={`font-mono font-extrabold text-xs sm:text-sm shrink-0 ${calcResults.systemSize >= 0.5 ? 'text-[#0B4619]' : 'text-stone-300'}`}>80 W</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-white">
                            <span className="font-bold uppercase text-stone-600 text-left text-[11px] tracking-wide">Electric Fan</span>
                            <span className={`font-mono font-extrabold text-xs sm:text-sm shrink-0 ${calcResults.systemSize >= 0.2 ? 'text-[#0B4619]' : 'text-stone-300'}`}>55 W</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card 2: NIGHTTIME */}
                    <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/10 flex flex-col justify-between space-y-6 shadow-sm">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <BatteryCharging className="w-5 h-5 text-[#0B4619] shrink-0" />
                            <span className="font-display font-black text-stone-800 text-xs sm:text-sm uppercase tracking-wide">
                              NIGHTTIME
                            </span>
                          </div>
                          <span className="bg-[#F2C100] text-stone-900 px-2.5 py-1 rounded font-mono font-black text-[10px] sm:text-xs shrink-0">
                            ₱{Math.round(calcResults.totalInvestment * 0.4).toLocaleString()}
                          </span>
                        </div>
                        
                        {/* Appliance list container styled identical to Panel B */}
                        <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/20 font-mono text-xs text-stone-800">
                          <div className="flex justify-between items-center p-3 border-b border-slate-100 bg-white">
                            <span className="font-bold uppercase text-stone-600 text-left text-[11px] tracking-wide">LED Lights</span>
                            <span className={`font-mono font-extrabold text-xs sm:text-sm shrink-0 ${calcResults.systemSize >= 0.8 ? 'text-[#0B4619]' : 'text-stone-300'}`}>30 W</span>
                          </div>
                          <div className="flex justify-between items-center p-3 border-b border-slate-100 bg-white">
                            <span className="font-bold uppercase text-stone-600 text-left text-[11px] tracking-wide">Electric Fan</span>
                            <span className={`font-mono font-extrabold text-xs sm:text-sm shrink-0 ${calcResults.systemSize >= 1.2 ? 'text-[#0B4619]' : 'text-stone-300'}`}>55 W</span>
                          </div>
                          <div className="flex justify-between items-center p-3 border-b border-slate-100 bg-white">
                            <span className="font-bold uppercase text-stone-600 text-left text-[11px] tracking-wide">Television</span>
                            <span className={`font-mono font-extrabold text-xs sm:text-sm shrink-0 ${calcResults.systemSize >= 2.5 ? 'text-[#0B4619]' : 'text-stone-300'}`}>100 W</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-white">
                            <span className="font-bold uppercase text-stone-600 text-left text-[11px] tracking-wide">Wifi Router</span>
                            <span className={`font-mono font-extrabold text-xs sm:text-sm shrink-0 ${calcResults.systemSize >= 0.3 ? 'text-[#0B4619]' : 'text-stone-300'}`}>25 W</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* PANEL B: ESTIMATED INVESTMENT BREAKDOWN */}
                <div className="space-y-4 pt-2">
                  <div>
                    <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest font-black block leading-none mb-1">
                      PANEL B: BILL OF ASSETS ESTIMATE
                    </span>
                    <h5 className="text-xs font-mono font-black text-[#0B4619] uppercase tracking-widest">
                      Estimated Turnkey Engineering Investment Breakdown
                    </h5>
                  </div>

                  <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/20 font-mono text-xs text-stone-800">
                    {/* Itemized row 1 */}
                    <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-white">
                      <span className="font-bold uppercase text-stone-600 text-left">Solar PV Modules</span>
                      <span className="font-extrabold text-[#0B4619] shrink-0">₱{calcResults.solarPanelsCost.toLocaleString()}</span>
                    </div>

                    {/* Itemized row 2 */}
                    <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-white">
                      <span className="font-bold uppercase text-stone-600 text-left">Hybrid Intelligent Inverter</span>
                      <span className="font-extrabold text-[#0B4619] shrink-0">₱{calcResults.inverterCost.toLocaleString()}</span>
                    </div>

                    {/* Itemized row 3 */}
                    <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-white">
                      <span className="font-bold uppercase text-stone-600 text-left">Lithium Battery Storage</span>
                      <span className="font-extrabold text-[#0B4619] shrink-0">₱{calcResults.lithiumStorageCost.toLocaleString()}</span>
                    </div>

                    {/* Itemized row 4 */}
                    <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-slate-50/30">
                      <span className="font-bold uppercase text-stone-600 text-left">Balance of System</span>
                      <span className="font-extrabold text-[#0B4619] shrink-0">₱{calcResults.balanceCost.toLocaleString()}</span>
                    </div>

                    {/* Final prominent bold total row */}
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center p-5 bg-[#0B4619]/5 border-t-2 border-dashed border-slate-200">
                      <span className="font-display font-black uppercase text-[#0B4619] text-sm tracking-wide">TOTAL ESTIMATED INVESTMENT</span>
                      <span className="font-display font-black text-[#0B4619] text-lg sm:text-xl tracking-tight mt-1 sm:mt-0">
                        ₱{calcResults.totalInvestment.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Summary Bar (Calculated ROI Payback & Buttons) */}
              <div className="bg-[#0B4619] text-white rounded-2xl p-6 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 shadow-lg border border-[#063B14]">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-green-300 uppercase tracking-widest font-bold block leading-none">
                    CALCULATED ROI PAYBACK TIMELINE
                  </span>
                  <div className="text-2xl sm:text-3xl font-display font-black tracking-tight text-white uppercase">
                    {billInput > 0 ? `${calcResults.paybackYears} Years, ${calcResults.paybackMonths} Months` : '0 Years, 0 Months'}
                  </div>
                  <span className="text-[10px] font-mono text-green-300/80 block uppercase leading-none">
                    Est. Bill Savings offsets: ₱{calcResults.estSavings.toLocaleString()} / Month
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full xl:w-auto print:hidden">
                  <button
                    type="button"
                    onClick={() => {
                      const systemSize = calcResults.systemSize;
                      const costVal = calcResults.totalInvestment;
                      const panels = calcResults.solarPanelsCost;
                      const inverter = calcResults.inverterCost;
                      const batteries = calcResults.lithiumStorageCost;
                      const balance = calcResults.balanceCost;
                      const monthlySavings = calcResults.estSavings;
                      const paybackStr = `${calcResults.paybackYears} Years, ${calcResults.paybackMonths} Months`;
                      const daytimeCost = Math.round(costVal * 0.6);
                      const nighttimeCost = Math.round(costVal * 0.4);

                      const formatData = `Powershift Solar - Technical Simulation Report
------------------------------------------------------
Monthly Electric Operating Bill: PHP ${billInput.toLocaleString()}
Retail Tariff Rate Assumption: PHP ${pricePerKwh.toFixed(2)} / kWh
Calculated Optimal Asset Size: ${systemSize} kWp

Bill of Assets Investment Estimator:
- Solar Modules (Tier-1 Monocrystalline, 40%): PHP ${panels.toLocaleString()}
- Intelligent Hybrid Inverter (Pure Sine Wave, 20%): PHP ${inverter.toLocaleString()}
- Lithium Battery Storage (LiFePO4 Pack, 25%): PHP ${batteries.toLocaleString()}
- Balance of System (Hardware & Engineering, 15%): PHP ${balance.toLocaleString()}
------------------------------------------------------
TOTAL Turnkey Sizing Budget: PHP ${costVal.toLocaleString()}

Load Distribution System Budgets:
- Daytime Direct Solar assets: PHP ${daytimeCost.toLocaleString()}
- Nighttime Battery Backup storage hardware: PHP ${nighttimeCost.toLocaleString()}

Asset ROI & Payload Forecast:
- Est. Bill Offset Savings: PHP ${monthlySavings.toLocaleString()} / Month
- Capital Payback Duration: ${paybackStr}

Load Harvester Capability Indicators (Representative Examples):
- DAYTIME:
  * Inverter Aircon (3.0 HP Multi-split) - 2,200 W: ${systemSize >= 3.0 ? 'Supported' : 'Secondary Grid Backup Needed'}
  * Refrigerator (Inverter cooling) - 150 W: ${systemSize >= 1.5 ? 'Supported' : 'Secondary Grid Backup Needed'}
  * Laptop + Monitor (Workstation) - 80 W: ${systemSize >= 0.5 ? 'Supported' : 'Secondary Grid Backup Needed'}
  * Electric Fan (Circulator load) - 55 W: ${systemSize >= 0.2 ? 'Supported' : 'Secondary Grid Backup Needed'}
- NIGHTTIME (BATTERY BACKUP):
  * LED Lights (Standard House Loads) - 30 W: ${systemSize >= 0.8 ? 'Supported' : 'Grid Backup'}
  * Electric Fan (Standard Cooling) - 55 W: ${systemSize >= 1.2 ? 'Supported' : 'Grid Backup'}
  * Television (Smart UI 55") - 100 W: ${systemSize >= 2.5 ? 'Supported' : 'Grid Backup'}
  * Wifi Router (Dual-band Fiber) - 25 W: ${systemSize >= 0.3 ? 'Supported' : 'Grid Backup'}

Unlock customized rooftop engineering mockups at powershiftsolar.com`;

                      navigator.clipboard.writeText(formatData);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="inline-flex items-center justify-center gap-2 bg-[#F2C100] hover:bg-[#E5B20D] text-[#0B4619] font-mono font-black uppercase tracking-widest text-[10px] px-5 py-3 rounded-xl transition-all cursor-pointer shadow-sm active:scale-95 shrink-0"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#0B4619]" />
                    <span>{copied ? 'Copied!' : 'Copy Results to Clipboard'}</span>
                  </button>
                  
                  <button
                    type="button"
                    onClick={handleDownloadPDF}
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-[#0B4619] border border-[#0B4619]/20 font-mono font-black uppercase tracking-widest text-[10px] px-5 py-3 rounded-xl transition-all cursor-pointer shadow-md active:scale-95 shrink-0"
                  >
                    <Download className="w-3.5 h-3.5 text-[#0B4619]" />
                    <span>Download PDF Report</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Frequently Asked Questions (FAQs) */}
      <section className="bg-white py-20 sm:py-28 border-t border-slate-100 print:hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-solar-yellow-600 font-bold mb-4 block">
              FREQUENT TECHNICAL INQUIRIES
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B4619] tracking-tight leading-none">
              System Integrity & Technical FAQ
            </h2>
          </div>

          {/* FAQ Accordion List Stack */}
          <div className="space-y-4">
            {faqItems.map((item, idx) => {
              const isOpen = activeFaqIndex === idx;

              return (
                <div 
                  key={idx}
                  className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50 hover:bg-slate-50 transition-colors"
                >
                  {/* Accordion Toggle Handle */}
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-forest-900 cursor-pointer"
                  >
                    <span className="font-display font-extrabold text-[#0B4619] text-base md:text-lg tracking-tight uppercase leading-snug">
                      {item.q}
                    </span>
                    <span className="shrink-0 p-1 bg-white border border-slate-200 rounded-lg text-[#0B4619] shadow-sm">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-solar-yellow-600 stroke-[3]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-stone-500 stroke-[3]" />
                      )}
                    </span>
                  </button>

                  {/* Accordion Collapse Content container */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden bg-white border-t border-slate-100"
                      >
                        <div className="px-6 py-5 text-stone-600 text-sm md:text-base leading-relaxed font-normal">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </div>
  );
}

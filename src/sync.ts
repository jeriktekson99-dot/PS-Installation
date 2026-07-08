import { useState, useEffect } from 'react';

export interface ProjectRecord {
  id: string;
  name: string;
  segment: string;
  capacity: string;
  cost: string;
  status: string;
  date: string;
  description: string;
  images: (string | { url: string; label?: string })[];
  client_name?: string;
  hide_segment?: string;
  roi_savings?: string;
  case_study_overview?: string;
  technical_framework?: string;
}

export interface ProductRecord {
  id: string;
  name: string;
  category: string;
  stock: string;
  price: string;
  status: string;
  location: string;
  description: string;
  images: (string | { url: string; label?: string })[];
  supply_assurances?: string[];
  physical_parameters?: { label: string; val: string }[];
  accredited_specs?: { standard: string; compliance: string }[];
}

export interface PackageRecord {
  id: string;
  name: string;
  tier: string;
  capacity: string;
  ribbon: string;
  onGridPrice: string;
  hybridPrice: string;
  status: string;
}

export interface LeadRecord {
  id: string;
  name: string;
  contact: string;
  service: string;
  consumption: string;
  status: string;
  region: string;
  description?: string;
  images?: (string | { url: string; label?: string })[];
}

export interface SyncDb {
  portfolio: ProjectRecord[];
  products: ProductRecord[];
  packages: PackageRecord[];
  leads: LeadRecord[];
}

export interface CategoryItem {
  name: string;
  active: boolean;
}

export interface SyncCategories {
  products: CategoryItem[];
  packages: CategoryItem[];
}

// Initial seed data matching admin.html exactly
export const DEFAULT_DB: SyncDb = {
  portfolio: [
    { 
      id: "PROJ-206-01", 
      name: "Quezon City Residential Array / HIGH-EFFICIENCY RESIDENTIAL PV SETUP", 
      segment: "Residential", 
      capacity: "5.0 kWp", 
      cost: "PHP 285,000", 
      status: "COMPLETED", 
      date: "2026-03-12",
      description: "<h2>High-efficiency residential PV setup</h2><p>This premium system delivers robust output using <strong>Tier-1 monocrystalline panels</strong> coupled with a smart hybrid inverter to power all heavy appliances.</p><ul><li>Zero export configuration</li><li>10-year warranty on PV array</li></ul>",
      images: [
        "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80"
      ]
    },
    { 
      id: "PROJ-206-02", 
      name: "Cavite Cold Storage Solar Grid / MULTI-MW READY LOGISTICS EXPANSION", 
      segment: "Industrial", 
      capacity: "120.0 kWp", 
      cost: "PHP 4,820,000", 
      status: "IN PROGRESS", 
      date: "2026-05-30",
      description: "<h2>Industrial cold storage backup</h2><p>Designed to maintain continuous cooling. The system handles <strong>high-amperage peaks</strong> during thermal regulation cycles.</p><ul><li>Automatic backup transfer</li><li>Intelligent peak shedding algorithm</li></ul>",
      images: [
        "https://solenergy.com.ph/wp-content/uploads/2021/09/DJI_0751-1-1024x768.jpg"
      ]
    },
    { 
      id: "PROJ-206-03", 
      name: "St. Jude Specialized Solar Setup / COMPREHENSIVE COMMERCIAL GRID SYSTEM", 
      segment: "Commercial", 
      capacity: "15.5 kWp", 
      cost: "PHP 720,000", 
      status: "MAINTENANCE", 
      date: "2026-07-15",
      description: "<h2>Commercial medical facility setup</h2><p>Engineered with <strong>continuous medical safety power backup</strong> specifications. Features complete clean-room isolation compliance.</p>",
      images: []
    },
    { 
      id: "PROJ-206-04", 
      name: "Mandaluyong Penthouse Eco Array / PREMIUM ROOFTOP MOUNTED CONFIGURATION", 
      segment: "Residential", 
      capacity: "3.5 kWp", 
      cost: "PHP 220,000", 
      status: "COMPLETED", 
      date: "2026-04-10",
      description: "<h2>Urban penthouse aesthetic array</h2><p>Ultra-low-profile mounting system styled beautifully in matte black structure to preserve <strong>architectural skyline views</strong>.</p><ul><li>Premium custom matte rail systems</li><li>Integrated smart app performance tracker</li></ul>",
      images: [
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80"
      ]
    }
  ],
  products: [
    { 
      id: "PROD-206-10", 
      name: "Tier-1 450W Mono PV Panel / ULTIMATE OUTPUT MONOCRYSTALLINE PANEL", 
      category: "PV Panels", 
      stock: "340 Units", 
      price: "PHP 12,500", 
      status: "IN STOCK", 
      location: "Main Depot",
      description: "<h2>Ultimate Output Monocrystalline Panel</h2><p>High-density solar cells equipped with <strong>advanced multi-busbar technology</strong>. Engineered for extreme wind loads up to 5400 Pa.</p><ul><li>20.8% peak efficiency rating</li><li>Excellent low-light performance coefficient</li></ul>",
      images: [
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80"
      ],
      supply_assurances: [
        "In Stock & Fast Global Shipping",
        "100% Original Brand Guaranteed",
        "Tier 1 Brand Solar Panel",
        "Container Orders Welcome",
        "MOQ: 1 Container",
        "Direct Export From China"
      ],
      physical_parameters: [
        { label: "Module number", val: "BiHiKu7 BIFACIAL MONO PERC 450W" },
        { label: "Weight", val: "37.8 kg" },
        { label: "Package", val: "33pcs/pallet; 594pcs/40hq" },
        { label: "Specification", val: "2384x1303x33mm" },
        { label: "Trademark", val: "Canadian Solar" },
        { label: "Origin", val: "China" },
        { label: "Category", val: "Solar Panels" },
        { label: "Brand", val: "Canadian Solar" }
      ],
      accredited_specs: [
        { standard: "Module Efficiency", compliance: "20.8% peak efficiency rating" },
        { standard: "Cell Type", compliance: "Premium Mono PERC 11-Busbar" },
        { standard: "Max Frontside Load Capacity", compliance: "5400-Pa stress certified" },
        { standard: "Power Output Tolerance", compliance: "0 ~ +5W Strict Guarantee" }
      ]
    },
    { 
      id: "PROD-206-11", 
      name: "Hybrid 10kW Smart Inverter / GRID-TIED HYBRID CONTROLLER ENGINE", 
      category: "Inverters", 
      stock: "24 Units", 
      price: "PHP 85,000", 
      status: "LOW STOCK", 
      location: "Main Depot",
      description: "<h2>Grid-Tied Hybrid Controller Engine</h2><p>Seamless power transfer switching within <strong>less than 10 milliseconds</strong>. Features dual MPPT trackers with high tracking precision.</p>",
      images: [
        "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80"
      ],
      supply_assurances: [
        "In Stock & Fast Global Shipping",
        "100% Original Brand Guaranteed",
        "Smart Grid-Tied System Control",
        "Container Orders Welcome",
        "Direct Export From China"
      ],
      physical_parameters: [
        { label: "Inverter Model", val: "Powershift Hybrid 10kW" },
        { label: "Weight", val: "28.5 kg" },
        { label: "Package", val: "1pc/carton; 24pcs/pallet" },
        { label: "Specification", val: "650x450x220mm" },
        { label: "Trademark", val: "Powershift" },
        { label: "Origin", val: "China" },
        { label: "Category", val: "Power Inverters" },
        { label: "Brand", val: "Powershift" }
      ],
      accredited_specs: [
        { standard: "Max Efficiency Ratio", compliance: "98.2% CEC Certified" },
        { standard: "Tracking Channels", compliance: "Integrated Dual MPPT" },
        { standard: "Weatherproof Shielding", compliance: "NEMA 4X / IP66" },
        { standard: "Nominal AC Output", compliance: "10,000 Watts" }
      ]
    },
    { 
      id: "PROD-206-12", 
      name: "LiFePO4 5kWh Battery Bank / MODULAR LITHIUM IRON PHOSPHATE STORAGE UNIT", 
      category: "Lithium Batteries", 
      stock: "45 Units", 
      price: "PHP 145,000", 
      status: "IN STOCK", 
      location: "Warehouse B",
      description: "<h2>Modular Lithium Iron Phosphate Storage Unit</h2><p>Outstanding safety profile backing <strong>over 6,000 full design charge/discharge cycles</strong>. Features integrated state-of-charge tracking microchip.</p>",
      images: [],
      supply_assurances: [
        "Long-Life Lithium Storage",
        "100% Original Brand Guaranteed",
        "Stable Prismatic Cells",
        "Zero-Gas Chemical Configurations",
        "Direct Export From China"
      ],
      physical_parameters: [
        { label: "Battery Model", val: "LiFePO4 48V 100Ah" },
        { label: "Weight", val: "45.2 kg" },
        { label: "Package", val: "1pc/case; 12pcs/pallet" },
        { label: "Specification", val: "482x400x177mm" },
        { label: "Trademark", val: "Powershift" },
        { label: "Origin", val: "China" },
        { label: "Category", val: "Battery Storage Systems" },
        { label: "Brand", val: "Powershift" }
      ],
      accredited_specs: [
        { standard: "Energy Capacity", compliance: "4.8kWh Unit" },
        { standard: "Lifecycle Performance", compliance: "6,000+ Cycles @ 80% DoD" },
        { standard: "Communications Protocol", compliance: "CAN/RS485 Bus Sync" },
        { standard: "Peak Discharge Rate", compliance: "100A Continual" }
      ]
    },
    { 
      id: "PROD-206-13", 
      name: "Alu-Channel Roof Rails (Set) / HIGH-TENSILE EXTRUDED ALUMINUM RAILS", 
      category: "Balance of System", 
      stock: "18 Sets", 
      price: "PHP 4,200", 
      status: "OUT OF STOCK", 
      location: "Main Depot",
      description: "<h2>High-Tensile Dynamic Extruded Aluminum Rails</h2><p>Pre-drilled heavy duty segments crafted specifically for <strong>high-seismic environments</strong>. Quick-clamp design compatible with all frame standards.</p>",
      images: [],
      supply_assurances: [
        "High-Tensile Dynamic Extrusions",
        "100% Original Brand Guaranteed",
        "Pre-drilled Heavy Duty Segments",
        "Quick-clamp Design",
        "Direct Export From China"
      ],
      physical_parameters: [
        { label: "Rail Model", val: "Alu-Channel Roof Rails" },
        { label: "Weight", val: "12.0 kg/set" },
        { label: "Package", val: "4pcs/bundle; 100sets/pallet" },
        { label: "Specification", val: "4200mm Length" },
        { label: "Trademark", val: "Powershift" },
        { label: "Origin", val: "China" },
        { label: "Category", val: "Mounting & Structural Racking" },
        { label: "Brand", val: "Powershift" }
      ],
      accredited_specs: [
        { standard: "Core Composition", compliance: "High-Strength Al6005-T5" },
        { standard: "Wind Stress Rating", compliance: "Up to 250 kph" },
        { standard: "Clamping Mechanism", compliance: "High-Tension Mid & End Clamps" },
        { standard: "Joint Connector Type", compliance: "Interlocking Extrusions" }
      ]
    }
  ],
  packages: [
    { id: "PKG-206-20", name: "6KW PACKAGE", tier: "6KW", capacity: "6 kW", ribbon: "BEST SELLER", onGridPrice: "160,000", hybridPrice: "257,000", status: "Active" },
    { id: "PKG-206-21", name: "8KW PACKAGE", tier: "8KW", capacity: "8 kW", ribbon: "RECOMMENDED", onGridPrice: "200,000", hybridPrice: "350,000", status: "Active" },
    { id: "PKG-206-22", name: "9KW PACKAGE", tier: "9KW", capacity: "9 kW", ribbon: "None", onGridPrice: "220,000", hybridPrice: "390,000", status: "Active" },
    { id: "PKG-206-23", name: "10KW PACKAGE", tier: "10KW", capacity: "10 kW", ribbon: "PREMIUM CHOICE", onGridPrice: "250,000", hybridPrice: "420,000", status: "Active" }
  ],
  leads: [
    { id: "LEAD-206-30", name: "Atty. Juan Dela Cruz", contact: "+63 917 123 4567", service: "6KW PACKAGE", consumption: "320 kWh", status: "Pending Review", region: "Metro Manila" },
    { id: "LEAD-206-31", name: "Pioneer Packaging Inc", contact: "facilities@pioneer.ph", service: "10KW PACKAGE", consumption: "45,000 kWh", status: "Proposal Generated", region: "Cavite Zone" },
    { id: "LEAD-206-32", name: "Dr. Albert Santos Jr", contact: "+63 920 888 1122", service: "8KW PACKAGE", consumption: "650 kWh", status: "Under Contract", region: "Laguna South" },
    { id: "LEAD-206-33", name: "Maria Clara Premium Boutique", contact: "accounts@claraboutique.com", service: "8KW PACKAGE", consumption: "1,200 kWh", status: "Closed", region: "Makati Core" }
  ]
};

export const DEFAULT_CATEGORIES: SyncCategories = {
  products: [
    { name: "PV Panels", active: true },
    { name: "Inverters", active: true },
    { name: "Lithium Batteries", active: true },
    { name: "Balance of System", active: true }
  ],
  packages: [
    { name: "6KW", active: true },
    { name: "8KW", active: true },
    { name: "9KW", active: true },
    { name: "10KW", active: true }
  ]
};

// Robust ID string-to-number converter
export function idToNumber(id: string | number): number {
  if (typeof id === 'number') return id;
  const cleaned = id.replace(/\D/g, '');
  if (cleaned.length > 0) {
    const parsed = parseInt(cleaned, 10);
    if (!isNaN(parsed)) return parsed;
  }
  // Hash fallback
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % 1000000;
}

// Global Storage Handlers
export function getSavedDb(): SyncDb {
  const data = localStorage.getItem("powershift_db");
  if (!data) {
    localStorage.setItem("powershift_db", JSON.stringify(DEFAULT_DB));
    return DEFAULT_DB;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error("Failed to parse powershift_db, resetting:", e);
    localStorage.setItem("powershift_db", JSON.stringify(DEFAULT_DB));
    return DEFAULT_DB;
  }
}

export function getSavedCategories(): SyncCategories {
  const data = localStorage.getItem("powershift_categories");
  if (!data) {
    localStorage.setItem("powershift_categories", JSON.stringify(DEFAULT_CATEGORIES));
    return DEFAULT_CATEGORIES;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error("Failed to parse powershift_categories, resetting:", e);
    localStorage.setItem("powershift_categories", JSON.stringify(DEFAULT_CATEGORIES));
    return DEFAULT_CATEGORIES;
  }
}

export function saveDb(db: SyncDb) {
  localStorage.setItem("powershift_db", JSON.stringify(db));
  // Dispatch custom storage event for same-window updates
  window.dispatchEvent(new Event('powershift_db_update'));
}

export function saveCategories(categories: SyncCategories) {
  localStorage.setItem("powershift_categories", JSON.stringify(categories));
  window.dispatchEvent(new Event('powershift_categories_update'));
}

// React Hooks for real-time reactive updates
export function useSyncDb() {
  const [db, setDb] = useState<SyncDb>(() => getSavedDb());

  useEffect(() => {
    const handleUpdate = () => {
      setDb(getSavedDb());
    };

    window.addEventListener('storage', handleUpdate);
    window.addEventListener('powershift_db_update', handleUpdate);

    return () => {
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('powershift_db_update', handleUpdate);
    };
  }, []);

  return { db, updateDb: (newDb: SyncDb) => { saveDb(newDb); setDb(newDb); } };
}

export function useSyncCategories() {
  const [categories, setCategories] = useState<SyncCategories>(() => getSavedCategories());

  useEffect(() => {
    const handleUpdate = () => {
      setCategories(getSavedCategories());
    };

    window.addEventListener('storage', handleUpdate);
    window.addEventListener('powershift_categories_update', handleUpdate);

    return () => {
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('powershift_categories_update', handleUpdate);
    };
  }, []);

  return { categories, updateCategories: (newCats: SyncCategories) => { saveCategories(newCats); setCategories(newCats); } };
}

// Inbound lead intake submission handler
export function submitInboundLead(payload: {
  name: string;
  email: string;
  phone: string;
  service: string;
  consumption: string;
  region: string;
  description?: string;
  images?: (string | { url: string; label?: string })[];
}) {
  const currentDb = getSavedDb();
  
  // Generate random unique numeric token for lead
  const token = Math.floor(100 + Math.random() * 900);
  const randomId = `LEAD-206-${token}`;

  const newLead: LeadRecord = {
    id: randomId,
    name: payload.name.trim() || 'Anonymous Client',
    contact: `${payload.phone.trim()} / ${payload.email.trim()}`,
    service: payload.service,
    consumption: payload.consumption,
    status: 'Pending Review',
    region: payload.region || 'Metro Manila',
    description: payload.description,
    images: payload.images
  };

  currentDb.leads.unshift(newLead);
  saveDb(currentDb);

  // Increment unread notifications count in localStorage
  const currentUnread = parseInt(localStorage.getItem("powershift_unread_leads") || "0", 10);
  localStorage.setItem("powershift_unread_leads", (currentUnread + 1).toString());
  window.dispatchEvent(new Event('powershift_unread_leads_update'));
  
  console.log(`[Powershift Data Link] Dispatched fresh inbound intake token: ${randomId}`);
}

// Helpers for extracting URL and Labels from images
export function getImageUrl(image: any): string {
  if (!image) return "";
  if (typeof image === 'string') return image;
  if (typeof image === 'object' && image.url) return image.url;
  return "";
}

export function getImageLabel(image: any): string {
  if (!image) return "";
  if (typeof image === 'object' && image.label) return image.label;
  return "";
}


export interface PortfolioItem {
  id: string;
  name: string;
  segment: string;
  capacity: string;
  cost: string;
  status: string;
  date: string;
  description: string;
  images: string[];
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  stock: string;
  price: string;
  status: string;
  location: string;
  description: string;
  images: string[];
}

export interface PackageItem {
  id: string;
  name: string;
  tier: string;
  capacity: string;
  ribbon: string;
  onGridPrice: string;
  hybridPrice: string;
  status: string;
}

export interface LeadItem {
  id: string;
  name: string;
  contact: string;
  service: string;
  consumption: string;
  status: string;
  region: string;
  timestamp?: string;
  description?: string;
  images?: (string | { url: string; label?: string })[];
}

export interface DatabaseState {
  portfolio: PortfolioItem[];
  products: ProductItem[];
  packages: PackageItem[];
  leads: LeadItem[];
}

export interface CategoryItem {
  name: string;
  active: boolean;
}

export interface CategoriesState {
  products: CategoryItem[];
  packages: CategoryItem[];
}

const DEFAULT_PORTFOLIO: PortfolioItem[] = [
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
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400&auto=format&fit=crop&q=60"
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
      "https://images.unsplash.com/photo-1548613053-220bfb8830de?w=400&auto=format&fit=crop&q=60"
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
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400&auto=format&fit=crop&q=60"
    ]
  }
];

const DEFAULT_PRODUCTS: ProductItem[] = [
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
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&auto=format&fit=crop&q=60"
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
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&auto=format&fit=crop&q=60"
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
    images: []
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
    images: []
  }
];

const DEFAULT_PACKAGES: PackageItem[] = [
  { id: "PKG-206-20", name: "6KW PACKAGE", tier: "6KW", capacity: "6 kW", ribbon: "BEST SELLER", onGridPrice: "160,000", hybridPrice: "257,000", status: "Active" },
  { id: "PKG-206-21", name: "8KW PACKAGE", tier: "8KW", capacity: "8 kW", ribbon: "RECOMMENDED", onGridPrice: "200,000", hybridPrice: "350,000", status: "Active" },
  { id: "PKG-206-22", name: "9KW PACKAGE", tier: "9KW", capacity: "9 kW", ribbon: "None", onGridPrice: "220,000", hybridPrice: "390,000", status: "Active" },
  { id: "PKG-206-23", name: "10KW PACKAGE", tier: "10KW", capacity: "10 kW", ribbon: "PREMIUM CHOICE", onGridPrice: "250,000", hybridPrice: "420,000", status: "Active" }
];

const DEFAULT_LEADS: LeadItem[] = [
  { id: "LEAD-206-30", name: "Atty. Juan Dela Cruz", contact: "+63 917 123 4567", service: "6KW PACKAGE", consumption: "320 kWh", status: "Pending Review", region: "Metro Manila" },
  { id: "LEAD-206-31", name: "Pioneer Packaging Inc", contact: "facilities@pioneer.ph", service: "10KW PACKAGE", consumption: "45,000 kWh", status: "Proposal Generated", region: "Cavite Zone" },
  { id: "LEAD-206-32", name: "Dr. Albert Santos Jr", contact: "+63 920 888 1122", service: "8KW PACKAGE", consumption: "650 kWh", status: "Under Contract", region: "Laguna South" },
  { id: "LEAD-206-33", name: "Maria Clara Premium Boutique", contact: "accounts@claraboutique.com", service: "8KW PACKAGE", consumption: "1,200 kWh", status: "Closed", region: "Makati Core" }
];

const DEFAULT_CATEGORIES: CategoriesState = {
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

export const getDb = (): DatabaseState => {
  const stored = localStorage.getItem("powershift_db");
  if (!stored) {
    const initialState: DatabaseState = {
      portfolio: DEFAULT_PORTFOLIO,
      products: DEFAULT_PRODUCTS,
      packages: DEFAULT_PACKAGES,
      leads: DEFAULT_LEADS
    };
    localStorage.setItem("powershift_db", JSON.stringify(initialState));
    return initialState;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    const initialState: DatabaseState = {
      portfolio: DEFAULT_PORTFOLIO,
      products: DEFAULT_PRODUCTS,
      packages: DEFAULT_PACKAGES,
      leads: DEFAULT_LEADS
    };
    return initialState;
  }
};

export const getCategories = (): CategoriesState => {
  const stored = localStorage.getItem("powershift_categories");
  if (!stored) {
    localStorage.setItem("powershift_categories", JSON.stringify(DEFAULT_CATEGORIES));
    return DEFAULT_CATEGORIES;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return DEFAULT_CATEGORIES;
  }
};

export const saveDb = (db: DatabaseState) => {
  localStorage.setItem("powershift_db", JSON.stringify(db));
  // Dispatch a storage event on the same window for instant local React state update
  window.dispatchEvent(new Event("storage"));
  window.dispatchEvent(new CustomEvent("powershift_db_update"));
};

export const saveCategories = (categories: CategoriesState) => {
  localStorage.setItem("powershift_categories", JSON.stringify(categories));
  window.dispatchEvent(new Event("storage"));
  window.dispatchEvent(new CustomEvent("powershift_db_update"));
};

export const addLead = (lead: Omit<LeadItem, "id" | "status">) => {
  const db = getDb();
  const token = Math.floor(100 + Math.random() * 900);
  const newLead: LeadItem = {
    ...lead,
    id: `LEAD-206-${token}`,
    status: "Pending Review"
  };
  
  db.leads.unshift(newLead);
  saveDb(db);

  // Add to unread leads list to trigger Admin banner / alerts
  const unreadStr = localStorage.getItem("powershift_unread_leads");
  const unreadList: string[] = unreadStr ? JSON.parse(unreadStr) : [];
  unreadList.push(newLead.id);
  localStorage.setItem("powershift_unread_leads", JSON.stringify(unreadList));

  // Trigger custom storage event for the same window too
  window.dispatchEvent(new CustomEvent("powershift_new_lead", { detail: newLead }));
};

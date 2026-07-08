import { ServiceItem, ProjectShowcase, ValuePillar, TestimonialItem } from './types';

export const servicesData: ServiceItem[] = [
  {
    id: 'residential',
    title: 'Residential Solar Installations',
    description: 'Custom-configured, high-density residential solar arrays. Tailor-engineered to maximize roof layout space, ensuring your home generates maximum energy with zero compromise on visual architecture.',
    badge: 'Home Systems',
    imagePath: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'commercial',
    title: 'Commercial & Industrial Solar',
    description: 'Scalable mega-watt ready configurations. Engineered to drastically lower overhead operating expenses, offset carbon footprints, and hedge your enterprise against volatile wholesale tariff hikes.',
    badge: 'Enterprise Grade',
    imagePath: 'https://solenergy.com.ph/wp-content/uploads/2021/09/DJI_0751-1-1024x768.jpg'
  },
  {
    id: 'net-metering',
    title: 'Net Metering Setup',
    description: 'Seamless alignment with standard grid nodes. Feed surplus daylight power generation back into the provincial grid network, automatically accumulating valuable billing credits.',
    badge: 'Dual-Way Yield',
    imagePath: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'off-grid',
    title: 'Off-Grid & Hybrid Battery Storage',
    description: 'Intelligent high-capacity power vault integrations. Never fear blackouts or peak demand surcharges; protect operations 24/7 with rapid switching lithium-iron backup banks.',
    badge: 'Energy Autonomy',
    imagePath: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'maintenance',
    title: 'Solar System Maintenance & Repair',
    description: 'Full-spectrum panel health optimization, routine safety diagnostics, thermal scanner inspections, block cleaning, and rapid micro-inverter component swaps to preserve maximum performance.',
    badge: 'Lifecycle Support',
    imagePath: 'https://images.unsplash.com/photo-1621905252614-b3ac2fce874f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'consultation',
    title: 'Technical Consultation & Site Assessment',
    description: 'In-depth drone aerial measurements, shading geometry calculations, load testing analysis, and a transparent multi-year financial ROI yield blueprint before you commit.',
    badge: 'Zero-Risk Analysis',
    imagePath: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
  }
];

export const valuePillarsData: ValuePillar[] = [
  {
    id: 1,
    title: 'Tier-1 Solar Technology',
    detail: 'We deploy exclusively ultra-efficiency mono-crystalline photovoltaic panels paired with industrial-grade micro-inverters. Tested for extreme tropical, maritime, and seismic resilience.'
  },
  {
    id: 2,
    title: 'Certified Master Installers',
    detail: 'Every field technician holds certified professional safety and roofing credentials. We execute clean, worry-free mounting with weather-sealed structural guarantees.'
  },
  {
    id: 3,
    title: 'Guaranteed ROI Tracking',
    detail: 'Monitor live conversion metrics, grid exports, and real-time dollar-savings on our custom mobile dashboard. Transparent diagnostics that prove your investment pays back immediately.'
  }
];

export const projectShowcasesData: ProjectShowcase[] = [
  {
    id: 'proj-1',
    name: '50kW Commercial Warehouse Array',
    location: 'Industrial District North',
    powerCapacity: '50kW Array System',
    segment: 'Commercial & Industrial',
    metrics: { label: 'Average Annual Savings', value: '₱380,000 / Year Saved' },
    imagePath: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'proj-2',
    name: '10kW Modern Eco-Home System',
    location: 'Highland Ridge Estates',
    powerCapacity: '10kW Hybrid System',
    segment: 'Residential Solar',
    metrics: { label: 'Grid Dependency Drop', value: '94% Power Independence' },
    imagePath: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'proj-3',
    name: '120kW Regional Logistics Grid',
    location: 'Global Distribution Hub',
    powerCapacity: '120kW Industrial Array',
    segment: 'Commercial & Industrial',
    metrics: { label: 'Monthly Offset', value: '14.5 Tons CO2 Offset' },
    imagePath: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'proj-4',
    name: '25kW Off-Grid Poultry Ranch Array',
    location: 'Central Plains Farmstead',
    powerCapacity: '25kW Off-Grid Storage',
    segment: 'Commercial & Industrial',
    metrics: { label: 'Uptime Integrity', value: '100% Critical Power Uptime' },
    imagePath: 'https://www.dfopoultry.com/wp-content/uploads/20230425075057.jpg'
  },
  {
    id: 'proj-5',
    name: '12kW Suburban Off-Grid Hybrid Array',
    location: 'Palm Breeze Residences',
    powerCapacity: '12kW Hybrid Storage',
    segment: 'Residential Solar',
    metrics: { label: 'Operational Cost Avoided', value: '78% Off Peak Power Saved' },
    imagePath: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80'
  }
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: 'test-1',
    quote: 'We were skeptical about solar yielding actual savings in high-temp months. Powershift proved us wrong: Our factory energy bills dropped by 64% from month one! The certified crew was exceptionally fast, neat, and highly professional.',
    rating: 5,
    author: 'Engr. Julian De Castro',
    role: 'Plant Operations Director',
    location: 'Calabarzon Industrial Park'
  },
  {
    id: 'test-2',
    quote: 'The net metering installation was completely smooth. We went from paying skyrocketed monthly bills to receiving energy credits from our provider. Deciding to go off-grid during power cuts with their battery reserve was the best decision.',
    rating: 5,
    author: 'Victoria Morente',
    role: 'Homeowner & Environmentalist',
    location: 'Lakeside Heights'
  },
  {
    id: 'test-3',
    quote: 'Powershift Solar provided absolute clarity during the technical site audit. Their detailed engineering blueprints and honest ROI projection made execution straightforward. Our warehouse array now offsets 100% of our midday operational loads.',
    rating: 5,
    author: 'Marcus Vance',
    role: 'Managing Partner',
    location: 'Vance Cold Storage Logistics'
  }
];

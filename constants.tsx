
import { Service, Stat, FacilityLocation, PageContent, NavItem } from './types';

export const NAV_STRUCTURE: NavItem[] = [
  { name: 'Home', id: 'home' },
  { 
    name: 'About', 
    id: 'about-overview',
    children: [
      { name: 'Our Story', id: 'about-overview' },
      { name: 'History', id: 'about-history' },
      { name: 'Mission & Values', id: 'about-mission' },
      { name: 'Leadership', id: 'about-leadership' },
      { name: 'ESG & Sustainability', id: 'about-esg' },
    ]
  },
  { 
    name: 'Services', 
    id: 'services-overview',
    children: [
      { name: 'Service Portfolio', id: 'services-overview' },
      { name: 'Bulk Crude Storage', id: 'services-crude' },
      { name: 'Refined Products', id: 'services-refined' },
      { name: 'Custom Blending', id: 'services-blending' },
      { name: 'Pipeline Logistics', id: 'services-pipeline' },
      { name: 'Marine Terminals', id: 'services-marine' },
      { name: 'Inventory Management', id: 'services-inventory' },
    ]
  },
  { 
    name: 'Operations', 
    id: 'ops-overview',
    children: [
      { name: 'Asset Map', id: 'ops-overview' },
      { name: 'Houston Hub', id: 'ops-houston' },
      { name: 'Corpus Christi', id: 'ops-corpus' },
      { name: 'Midland Logistics', id: 'ops-midland' },
      { name: 'Laboratory Services', id: 'ops-lab' },
    ]
  },
  { 
    name: 'Safety', 
    id: 'safety-overview',
    children: [
      { name: 'HSE Strategy', id: 'safety-overview' },
      { name: 'Safety Culture', id: 'safety-culture' },
      { name: 'Environmental Policy', id: 'safety-env' },
      { name: 'Regulatory Compliance', id: 'safety-reg' },
      { name: 'Emergency Response', id: 'safety-emergency' },
    ]
  },
  { 
    name: 'Careers', 
    id: 'careers-jobs',
    children: [
      { name: 'Job Openings', id: 'careers-jobs' },
      { name: 'Company Culture', id: 'careers-culture' },
      { name: 'Graduate Program', id: 'careers-grad' },
    ]
  },
  { name: 'Contact', id: 'contact' }
];

export const PAGE_DATA: Record<string, PageContent> = {
  // --- ABOUT SECTION ---
  'about-overview': {
    id: 'about-overview',
    title: 'The Sinotek Standard',
    subtitle: 'Texas-born. Globally connected. Reliability-driven.',
    heroImage: 'https://images.unsplash.com/photo-1541339907198-e08756edd811?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Sinotek LLC is a premier midstream logistics provider specialized in the storage and transportation of crude oil and refined petroleum products. Headquartered in Houston, we serve as a vital junction in the North American energy corridor, facilitating the flow of resources that power the modern world.',
      'Our facility network spans the most strategic regions of Texas, providing our clients with unprecedented access to major refineries, international export routes, and the dense network of regional pipelines. We are more than a storage company; we are an essential partner in energy infrastructure.',
      'Driven by a commitment to operational excellence and technological innovation, Sinotek leverages real-time data analytics and automated terminal systems to ensure our clients have the highest level of inventory visibility and transit speed.'
    ],
    features: [
      { title: 'Independent', desc: 'Objective third-party storage solutions.', icon: 'fa-user-check' },
      { title: 'Connected', desc: 'Direct links to 12 major pipelines.', icon: 'fa-network-wired' },
      { title: 'Modern', desc: 'Cloud-based inventory and real-time data.', icon: 'fa-microchip' }
    ]
  },
  'about-history': {
    id: 'about-history',
    title: 'A Legacy of Texas Energy',
    subtitle: 'Tracing our roots from a single tank to a statewide network.',
    heroImage: 'https://images.unsplash.com/photo-1579349454174-88981665a396?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Founded in 1994, Sinotek LLC emerged during a pivotal era in the Texas oil industry. Our first facility in Pasadena served as a critical buffer for local refineries during the Gulf Coast expansion of the mid-90s.',
      'By the early 2000s, we recognized the shifting landscape toward global exports and expanded our footprint to Corpus Christi. This foresight allowed us to build the infrastructure necessary to handle the massive volumes of crude flowing from the Permian Basin to the coast.',
      'Today, we manage over 5 million barrels of storage. Our history is one of resilience, strategic growth, and an unwavering belief in the potential of the Texas energy market to lead the world.'
    ],
    features: [
      { title: '1994', desc: 'Sinotek Established in Houston', icon: 'fa-flag' },
      { title: '2008', desc: 'Acquisition of Corpus Christi Marine Terminal', icon: 'fa-anchor' },
      { title: '2015', desc: 'Permian Basin Pipeline Integration', icon: 'fa-diagram-project' }
    ]
  },
  'about-mission': {
    id: 'about-mission',
    title: 'Mission & Values',
    subtitle: 'The principles that guide our industrial excellence.',
    heroImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Our mission is simple yet profound: to provide the most secure, efficient, and transparent midstream logistics infrastructure in the United States. We believe that energy reliability is the foundation of global prosperity and stability.',
      'Integrity is non-negotiable at Sinotek. Whether we are managing a 500,000-barrel shipment or conducting a routine safety audit, we operate with full transparency and accountability to our clients, our employees, and the environment.',
      'Innovation is our engine. We constantly seek new ways to reduce our carbon footprint and increase the efficiency of our terminals through cutting-edge automation and predictive maintenance.'
    ]
  },
  'about-leadership': {
    id: 'about-leadership',
    title: 'Executive Leadership',
    subtitle: 'Industry veterans with a forward-looking perspective.',
    heroImage: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Sinotek is led by a diverse team of engineers, logisticians, and financial experts. Our executive team averages 25+ years in the energy sector, bringing deep institutional knowledge to every project and partnership.',
      'Under their guidance, Sinotek has maintained a 99.9% operational uptime record while aggressively pursuing carbon-reduction technologies for our terminal operations. We believe in leading by example, fostering a culture of mentorship and meritocracy.',
      'Our board of directors provides rigorous oversight, ensuring that Sinotek remains a resilient and agile organization capable of navigating the complex global energy landscape.'
    ]
  },
  'about-esg': {
    id: 'about-esg',
    title: 'ESG & Sustainability',
    subtitle: 'Advancing energy logistics for a sustainable future.',
    heroImage: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Environmental, Social, and Governance (ESG) criteria are not just checkboxes at Sinotek—they are integrated into our core business strategy. We recognize the role of our industry in the energy transition and are committed to doing our part.',
      'We are actively investing in vapor recovery units (VRU) at all our loading racks and are transitioning our terminal lighting and non-critical systems to renewable energy offsets.',
      'We believe in being good neighbors. Sinotek supports local STEM education initiatives in Houston and Corpus Christi, fostering the next generation of energy engineers and environmental scientists who will lead the future.'
    ],
    technicalSpecs: [
      { label: 'Emissions Reduced', value: '35% since 2018' },
      { label: 'Solar Power Mix', value: '20% of Ops' },
      { label: 'Community Grants', value: '$2M Annually' }
    ]
  },

  // --- SERVICES SECTION ---
  'services-overview': {
    id: 'services-overview',
    title: 'Service Portfolio',
    subtitle: 'The comprehensive Sinotek capabilities catalog.',
    heroImage: 'https://images.unsplash.com/photo-1494412574743-01927ca76aef?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Sinotek offers a vertically integrated suite of midstream services designed to minimize bottlenecks and maximize throughput for our clients. From the moment crude leaves the wellhead to its arrival at the refinery, we manage every detail.',
      'Our primary services include bulk storage, precision blending, pipeline injection, and marine terminaling. Each service is backed by our internal quality control laboratories and 24/7 logistics support teams.',
      'We serve a diverse client base, including major international oil companies, independent producers, and global commodity traders, providing them with the scale and flexibility required in today’s volatile market.'
    ],
    features: [
      { title: 'Custody Transfer', desc: 'NIST-traceable metering systems.', icon: 'fa-gauge' },
      { title: '24/7 Ops', desc: 'Always on, always monitoring.', icon: 'fa-clock' },
      { title: 'Custom API', desc: 'Integrate Sinotek data into your ERP.', icon: 'fa-code' }
    ]
  },
  'services-crude': {
    id: 'services-crude',
    title: 'Bulk Crude Storage',
    subtitle: 'Strategic inventory management for the world\'s energy.',
    heroImage: 'https://images.unsplash.com/photo-1541339907198-e08756edd811?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Our tank farms are engineered for maximum flexibility and minimal evaporation loss. We utilize internal floating roofs and nitrogen blanketing to preserve the chemical integrity of every barrel stored within our system.',
      'We offer both short-term commercial storage for arbitrage opportunities and multi-year strategic reserves for long-term supply security. Our tanks are equipped with high-precision radar gauging systems for real-time volume tracking.',
      'Every tank is connected to our high-volume transfer manifold, allowing for rapid relocation of product between tanks or immediate injection into our various pipeline interconnects.'
    ],
    technicalSpecs: [
      { label: 'Total BBL Capacity', value: '5,200,000' },
      { label: 'Avg Tank Size', value: '250,000 BBL' },
      { label: 'Flow Rate', value: '25,000 BPH' }
    ]
  },
  'services-refined': {
    id: 'services-refined',
    title: 'Refined Products',
    subtitle: 'Logistics for Diesel, Gasoline, and Jet Fuel.',
    heroImage: 'https://images.unsplash.com/photo-1565374395421-482487435522?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Sinotek provides specialized storage and handling for refined petroleum products, maintaining strict segregation protocols to prevent cross-contamination. Our Houston hub is a major node for Gulf Coast fuel distribution.',
      'We offer temperature-controlled storage for sensitive products and automated additive injection systems for gasoline blending and winter-grade diesel preparation.',
      'Our truck loading racks are among the fastest in the region, featuring 12 automated bays that utilize RFID tag technology for rapid driver check-in and automated BOL generation.'
    ]
  },
  'services-blending': {
    id: 'services-blending',
    title: 'Custom Blending',
    subtitle: 'Precision engineering for specialized refinery feedstocks.',
    heroImage: 'https://images.unsplash.com/photo-1532187875605-1ef6c237bdc1?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Our in-line blending systems allow for the precise combination of crude grades or additives to meet exact client specifications. This capability reduces transit time and improves refinery yield efficiency.',
      'Whether you need to adjust API gravity, sulfur content, or viscosity, our blending engineers can design a custom injection profile to achieve your target outcome with minimal waste.',
      'All blending operations are monitored in real-time by our ASTM-certified laboratory, with automated shut-offs in place to ensure that off-spec product never enters a client’s storage or pipeline.'
    ]
  },
  'services-pipeline': {
    id: 'services-pipeline',
    title: 'Pipeline Logistics',
    subtitle: 'Interconnecting the Texas energy infrastructure.',
    heroImage: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=2000',
    content: [
      'With over 150 miles of proprietary pipelines and direct interconnects with 12 interstate lines, Sinotek offers unparalleled transit flexibility between fields and terminals.',
      'Our dispatch center utilizes advanced SCADA systems for real-time monitoring of flow rates, pressure, and batch locations across our entire network. We specialize in batch management, ensuring that every drop arrives at its destination without mixing.',
      'We also offer "last-mile" pipeline construction services for producers looking to connect remote fields directly to the Sinotek network, providing a more reliable alternative to truck gathering.'
    ]
  },
  'services-marine': {
    id: 'services-marine',
    title: 'Marine Terminals',
    subtitle: 'Your gateway to international energy markets.',
    heroImage: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Our Corpus Christi terminal features deep-water berths capable of handling Aframax and Panamax class vessels. We provide rapid loading and unloading services supported by high-volume transfer pumps.',
      'Vessel operations are coordinated around the clock with port authorities and customs to ensure seamless international trade transactions. Our dockside facilities include vapor control systems to ensure zero-emission loading.',
      'Safety is paramount in marine operations. Our crews are trained in US Coast Guard ISPS protocols and maintain a 24/7 watch during all vessel transfers.'
    ],
    technicalSpecs: [
      { label: 'Berth Depth', value: '45 Feet' },
      { label: 'Loading Speed', value: '45,000 BPH' },
      { label: 'Vessel Classes', value: 'Aframax / Panamax' }
    ]
  },
  'services-inventory': {
    id: 'services-inventory',
    title: 'Inventory Management',
    subtitle: 'Real-time visibility for the digital energy era.',
    heroImage: 'https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Sinotek’s proprietary digital portal provides clients with 24/7 access to their inventory levels, transaction history, and quality reports across all our facilities.',
      'We utilize high-precision radar tank gauging and automated meter reading (AMR) to provide custody-transfer grade accuracy on every transaction. This level of data allows our clients to optimize their supply chain and reduce capital lock-up.',
      'Our platform also integrates with major third-party logistics software, allowing for automated nominations and reconciliation.'
    ]
  },

  // --- OPERATIONS SECTION ---
  'ops-overview': {
    id: 'ops-overview',
    title: 'Strategic Texas Assets',
    subtitle: 'A footprint built for performance and reliability.',
    heroImage: 'https://images.unsplash.com/photo-1628191139360-408306cd943a?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Sinotek operates a diverse portfolio of assets located at the most critical nodes of the Texas energy grid. Our operational philosophy is centered on high-availability infrastructure and predictive maintenance.',
      'From our massive tank farms in Houston to our high-speed export docks in Corpus Christi, every asset is designed for scalability. We are constantly reinvesting in our facilities to ensure they exceed current industry standards.',
      'Our operations teams are local experts who understand the unique regulatory and environmental challenges of each region we serve.'
    ],
    features: [
      { title: 'Houston', desc: 'Main crude & refined hub.', icon: 'fa-city' },
      { title: 'Corpus', desc: 'Primary marine export node.', icon: 'fa-ship' },
      { title: 'Midland', desc: 'Permian gathering & logistics.', icon: 'fa-oil-well' }
    ]
  },
  'ops-houston': {
    id: 'ops-houston',
    title: 'Houston Hub',
    subtitle: 'The flagship of our logistics network.',
    heroImage: 'https://images.unsplash.com/photo-1579349454174-88981665a396?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Our Houston hub is one of the most technologically advanced storage facilities in the United States. Featuring 45 tanks and a state-of-the-art automated rack system for truck and rail distribution.',
      'This facility serves as the primary injection point for the Colonial and Magellan pipeline systems, facilitating fuel distribution to the entire Eastern Seaboard. It is the core of Sinotek’s regional operations.',
      'The Houston hub also houses our main control center, where we monitor flow and pressure for our entire Texas pipeline network in real-time.'
    ],
    technicalSpecs: [
      { label: 'Total Capacity', value: '3.2M BBL' },
      { label: 'Truck Bays', value: '12 Automated' },
      { label: 'Pipeline Intersects', value: '8 Major Lines' }
    ]
  },
  'ops-corpus': {
    id: 'ops-corpus',
    title: 'Corpus Christi Terminal',
    subtitle: 'Strategic marine export and import infrastructure.',
    heroImage: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Located on the Port of Corpus Christi, this terminal is Sinotek’s window to the world. We specialize in the export of Permian Basin crude to European and Asian markets, handling multiple vessels per week.',
      'The facility is currently undergoing a Phase II expansion to add an additional 1 million barrels of low-sulfur fuel oil (LSFO) storage to meet the growing demands of the maritime industry.',
      'Our docks are equipped with automated loading arms that can reach speeds of 45,000 barrels per hour, significantly reducing vessel turnaround time and port fees for our clients.'
    ]
  },
  'ops-midland': {
    id: 'ops-midland',
    title: 'Midland Logistics',
    subtitle: 'In the heart of the Permian Basin.',
    heroImage: 'https://images.unsplash.com/photo-1541339907198-e08756edd811?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Our Midland operations provide the critical link between upstream producers and long-haul pipelines. We offer field gathering services, short-term operational storage, and pipeline injection.',
      'We help producers manage flow volatility and ensure that production never halts due to pipeline constraints. Our Midland facility features 6 dedicated truck unloading lanes and direct injection into the bridge pipelines.',
      'As the Permian Basin continues to lead US production, our Midland hub serves as a vital strategic asset for our clients looking to move product to the coast efficiently.'
    ]
  },
  'ops-lab': {
    id: 'ops-lab',
    title: 'Laboratory Services',
    subtitle: 'Excellence in petrochemical analysis.',
    heroImage: 'https://images.unsplash.com/photo-1532187875605-1ef6c237bdc1?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Sinotek maintains an on-site, ASTM-certified laboratory at our Houston hub. Our scientists perform comprehensive analysis on sulfur content, API gravity, viscosity, and flash point for every shipment.',
      'This ensures that every shipment meets the stringent quality requirements of our refinery and export clients. We also offer third-party testing services for producers looking for independent verification of their product quality.',
      'Our lab is equipped with the latest spectroscopy and chromatography equipment, allowing for rapid turnaround times on even the most complex chemical analyses.'
    ]
  },

  // --- SAFETY SECTION ---
  'safety-overview': {
    id: 'safety-overview',
    title: 'HSE Strategy',
    subtitle: 'Our multi-layered approach to industrial protection.',
    heroImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Health, Safety, and Environment (HSE) are the pillars upon which Sinotek is built. Our strategy is centered on proactive hazard identification and a culture of continuous safety education.',
      'We utilize a "Layered Defense" model that combines advanced engineering (leak detection, VRUs), rigorous procedural training, and a deep-seated culture of mutual accountability.',
      'At Sinotek, we don’t just meet safety regulations; we aim to set the benchmark for the entire midstream industry.'
    ],
    features: [
      { title: 'Training', desc: 'Monthly simulation drills.', icon: 'fa-person-chalkboard' },
      { title: 'Monitoring', desc: '24/7 AI-driven leak detection.', icon: 'fa-eye' },
      { title: 'Response', desc: 'On-site ERT at every hub.', icon: 'fa-truck-medical' }
    ]
  },
  'safety-culture': {
    id: 'safety-culture',
    title: 'Safety is Our Baseline',
    subtitle: 'Lives first. Always.',
    heroImage: 'https://images.unsplash.com/photo-1621905252507-b354bc2d1d6e?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Our "Stop Work Authority" isn\'t just a policy—it\'s a cultural pillar. Any employee or contractor can halt operations immediately if they identify a potential hazard, without fear of reprisal.',
      'We invest heavily in ongoing training, simulation-based emergency response, and state-of-the-art leak detection systems across our entire network. Every shift begins with a safety briefing and hazard assessment.',
      'We celebrate safety milestones as our most important achievements. Our goal of "Target Zero" is shared by every member of the Sinotek family, from the CEO to the newest operator.'
    ]
  },
  'safety-env': {
    id: 'safety-env',
    title: 'Environmental Policy',
    subtitle: 'Protecting the Texas ecosystem for future generations.',
    heroImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Sinotek is committed to zero-spill operations. Our secondary containment systems are engineered to exceed EPA standards, and our facilities are monitored 24/7 by infrared leak-detection drones and ground sensors.',
      'We work closely with the Texas Commission on Environmental Quality (TCEQ) to ensure our air and water emissions are minimal and transparently reported to the public.',
      'We also maintain extensive wildlife protection protocols at our coastal facilities, ensuring that our presence in Corpus Christi does not disrupt local marine habitats.'
    ]
  },
  'safety-reg': {
    id: 'safety-reg',
    title: 'Regulatory Compliance',
    subtitle: 'Meeting and exceeding industry regulations.',
    heroImage: 'https://images.unsplash.com/photo-1507537362145-5fbb8183046f?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Operating in the energy sector requires a rigorous commitment to legal and safety standards. Sinotek maintains full compliance with PHMSA, OSHA, and US Coast Guard regulations across all assets.',
      'Our dedicated compliance team conducts monthly internal audits and manages all state and federal permitting processes with professional diligence. We maintain a "Permanent Audit-Ready" status.',
      'We believe that strong regulatory relationships are built on honesty and data. We proactively share our safety data with regulators to help shape safer industry standards.'
    ]
  },
  'safety-emergency': {
    id: 'safety-emergency',
    title: 'Emergency Response',
    subtitle: 'Prepared for the unexpected.',
    heroImage: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Sinotek maintains a dedicated Emergency Response Team (ERT) at each terminal. Our teams are trained in high-intensity fire suppression, oil spill containment, and industrial first aid.',
      'We hold quarterly joint-drills with local fire departments and port authorities to ensure a coordinated and rapid response to any industrial incident. Our command structure follows the FEMA Incident Command System (ICS).',
      'Our emergency resources include specialized foam trailers, high-volume fire pumps, and extensive spill containment boom networks at our marine terminals.'
    ]
  },

  // --- CAREERS SECTION ---
  'careers-jobs': {
    id: 'careers-jobs',
    title: 'Join the Energy Future',
    subtitle: 'Build your career at the heart of the supply chain.',
    heroImage: 'https://images.unsplash.com/photo-1590644365607-1c5a519a9a37?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Sinotek is always looking for talented engineers, operators, and support staff who are ready to build the next generation of Texas energy infrastructure. We offer more than just a job; we offer a career path.',
      'We provide competitive salaries, comprehensive benefits packages, and a workplace built on mutual respect and safety. Our employees are our most valuable asset, and we invest in their growth accordingly.',
      'Check back regularly for openings in operations, maintenance, health and safety, project management, and corporate administration.'
    ],
    features: [
      { title: 'Benefits', desc: 'Premium 401k & Health', icon: 'fa-heart-pulse' },
      { title: 'Growth', desc: 'Tuition Reimbursement', icon: 'fa-arrow-up-right-dots' },
      { title: 'Diversity', desc: 'Inclusive Work Culture', icon: 'fa-users' }
    ]
  },
  'careers-culture': {
    id: 'careers-culture',
    title: 'Our Culture',
    subtitle: 'Innovation, Grit, and Texas Pride.',
    heroImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Life at Sinotek is fast-paced, challenging, and rewarding. We value individual initiative and team problem-solving. We celebrate our successes together—from major safety milestones to the completion of new pipelines.',
      'We are a diverse team united by a common goal: ensuring energy flows safely to where it is needed most. We foster an environment where every voice is heard and every idea is valued.',
      'Our culture is built on the "Texas Spirit"—a combination of hard work, innovation, and a commitment to helping our communities thrive.'
    ]
  },
  'careers-grad': {
    id: 'careers-grad',
    title: 'Graduate Program',
    subtitle: 'Fueling the careers of next-gen engineers.',
    heroImage: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=2000',
    content: [
      'Our 24-month rotational program for recent graduates offers hands-on experience in terminal operations, pipeline engineering, and logistics planning across our Texas facilities.',
      'Mentees work directly with senior leadership and contribute to real-world infrastructure projects that define the future of the company. It is a fast-track to leadership within the Sinotek organization.',
      'We look for graduates from engineering, environmental science, and business backgrounds who are passionate about energy logistics and technical innovation.'
    ]
  }
};

export const SERVICES: Service[] = [
  { id: 'storage', title: 'Bulk Crude Storage', description: 'State-of-the-art tank farms with over 5 million barrels of total capacity.', icon: 'fa-database' },
  { id: 'blending', title: 'Custom Blending', description: 'Precision in-line blending services tailored to specific refinery requirements.', icon: 'fa-flask' },
  { id: 'logistics', title: 'Pipeline & Marine Logistics', description: 'Direct connectivity to major Texas hubs and deep-water berths.', icon: 'fa-ship' },
  { id: 'safety', title: 'HSE Excellence', description: 'Industry-leading safety protocols and 24/7 environmental monitoring.', icon: 'fa-shield-halved' }
];

export const STATS: Stat[] = [
  { label: 'Total Capacity', value: '5.2', suffix: 'M Barrels' },
  { label: 'Operational Uptime', value: '99.9', suffix: '%' },
  { label: 'Safety Record', value: '1,250+', suffix: 'Days' },
  { label: 'Staff Count', value: '150+', suffix: 'Experts' }
];

export const LOCATIONS: FacilityLocation[] = [
  { name: 'Sinotek Houston Hub', city: 'Houston, TX', capacity: '3.2M Barrels', coordinates: { lat: 29.7604, lng: -95.3698 } },
  { name: 'Sinotek Coastal Terminal', city: 'Corpus Christi, TX', capacity: '1.2M Barrels', coordinates: { lat: 27.8006, lng: -97.3964 } },
  { name: 'Sinotek Permian Feed', city: 'Midland, TX', capacity: '800K Barrels', coordinates: { lat: 31.9973, lng: -102.0779 } }
];

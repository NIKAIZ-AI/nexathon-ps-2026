export type DifficultyLevel = 'Hard' | 'Medium';
export type ChallengeMode = 'Software' | 'Hardware + Software';
export type IllustrationKey =
  | 'satellite'
  | 'thermalFins'
  | 'solarPanel'
  | 'chip'
  | 'cloud'
  | 'leaf'
  | 'medicalWaveform'
  | 'map'
  | 'roadGrid'
  | 'shield';

export interface ProblemStatement {
  id: string;
  title: string;
  domain: string;
  difficulty: DifficultyLevel;
  mode: ChallengeMode;
  problem: string;
  whatToBuild: string;
  expectedDemo: string;
}

export const PROBLEM_STATEMENTS: readonly ProblemStatement[] = [
  {
    id: 'PS-01',
    title: 'AquaZero',
    domain: 'Sustainable Computing & Thermal Engineering',
    difficulty: 'Hard',
    mode: 'Hardware + Software',
    problem:
      'Data centres must remove large amounts of heat. Water-based cooling can put pressure on local water supplies, while alternatives may increase energy use.',
    whatToBuild:
      'Design a water-efficient cooling system for a model computing heat load. Compare closed-loop liquid, safe dielectric coolant, air cooling, phase-change materials or pressure-assisted airflow. Use temperature sensing and control; explain how the system rejects heat.',
    expectedDemo:
      'Compare heat removal, peak temperature, water consumed and electrical energy against a defined baseline. Use safe low-temperature equipment or a validated thermal simulation.',
  },
  {
    id: 'PS-02',
    title: 'Orbital Sentinel',
    domain: 'Space Technology & Aerospace',
    difficulty: 'Hard',
    mode: 'Software',
    problem:
      'Space debris can threaten active satellites, but observations may be sparse, noisy or incomplete.',
    whatToBuild:
      'Build a simulated satellite observation and ground-station system. Detect or track debris from synthetic or public data; estimate relative speed, size range and trajectory with uncertainty. Transmit observations to a ground station and estimate potential conjunction risk.',
    expectedDemo:
      'Simulate several objects, noisy observations and an interrupted link. Report tracking error, estimated size uncertainty and communication delay. No real satellite launch is required.',
  },
  {
    id: 'PS-03',
    title: 'SolarLink',
    domain: 'Renewable Energy & Wireless Power',
    difficulty: 'Hard',
    mode: 'Hardware + Software',
    problem:
      'Solar generation is useful at one location, but transferring power to another location without a conductive connection introduces efficiency and range challenges.',
    whatToBuild:
      'Build a low-power system that harvests sunlight and transfers electrical energy wirelessly to a receiving station. Explore safe induction or resonant coupling with monitoring of input and output power.',
    expectedDemo:
      'Power a small load and measure conversion efficiency, transfer efficiency and distance. Use protected low-voltage modules; no high-power beams or exposed high voltage.',
  },
  {
    id: 'PS-04',
    title: 'ThermoShield',
    domain: 'Material Science & Sustainable Construction',
    difficulty: 'Hard',
    mode: 'Hardware + Software',
    problem:
      'Buildings lose heat in cold weather and gain heat in hot weather. Conventional materials may not provide enough thermal resistance.',
    whatToBuild:
      'Design an insulation block using safe composite, recycled or phase-change materials. Build a small instrumented enclosure to test heat transfer in both warm and cool conditions.',
    expectedDemo:
      'Compare indoor temperature drift, thermal response and estimated heat transfer with a conventional block. Insulation reduces heat exchange; it does not independently heat or cool a building.',
  },
  {
    id: 'PS-05',
    title: 'KernelForge',
    domain: 'Operating Systems & Systems Programming',
    difficulty: 'Hard',
    mode: 'Software',
    problem:
      'General-purpose operating systems are not always optimised for a particular workload, device or resource constraint.',
    whatToBuild:
      'Create a customised operating system based on an open-source kernel. Implement a meaningful system-level change in scheduling, resource management, security or boot performance; document the modification and licensing.',
    expectedDemo:
      'Boot in a virtual machine or suitable device and demonstrate the change. Compare relevant performance or security behaviour against the base system. A desktop theme alone is insufficient.',
  },
  {
    id: 'PS-06',
    title: 'ComputeMesh',
    domain: 'High-Performance Computing & Architecture',
    difficulty: 'Hard',
    mode: 'Software',
    problem:
      'CPU, GPU and NPU workloads can suffer from poor scheduling, memory transfers and incompatible device capabilities.',
    whatToBuild:
      'Build a heterogeneous compute runtime or simulator that selects processing units according to workload, memory and transfer costs. Explore shared buffers where supported, task dependencies and fallback scheduling.',
    expectedDemo:
      'Compare latency, throughput and transfer overhead against fixed allocation on available hardware or a clearly labelled simulation. Do not assume all devices share physical memory.',
  },
  {
    id: 'PS-07',
    title: 'HydroGenesis',
    domain: 'Chemical Engineering & Clean Energy',
    difficulty: 'Hard',
    mode: 'Hardware + Software',
    problem:
      'Atmospheric moisture is a potential water source, but water harvesting and hydrogen production require energy and suitable water quality.',
    whatToBuild:
      'Design a system that captures water from air and estimates its purification and renewable-powered electrolysis into hydrogen and oxygen. Monitor humidity, water yield and energy input.',
    expectedDemo:
      'Demonstrate safe water harvesting and model electrolysis and energy balance. Any physical electrolysis requires qualified supervision and approved equipment; do not collect or store gases at the event.',
  },
  {
    id: 'PS-08',
    title: 'CarbonInk',
    domain: 'Chemical Engineering & Circular Economy',
    difficulty: 'Hard',
    mode: 'Hardware + Software',
    problem:
      'Airborne carbon-rich particulate pollution is harmful, and recovered material may contain hazardous contaminants.',
    whatToBuild:
      'Design a particulate capture and separation system and investigate converting suitable carbon-rich material into pigment or ink. Use safe surrogate particles and commercially pretreated pigment for the demonstration.',
    expectedDemo:
      'Compare collection efficiency and pigment consistency; explain purification needs and waste handling. Do not process exhaust, hazardous dust or unknown pollutants onsite. CO2 is not directly equivalent to soot pigment.',
  },
  {
    id: 'PS-09',
    title: 'AutoPilot X',
    domain: 'Autonomous Vehicles, Robotics & IoT',
    difficulty: 'Hard',
    mode: 'Hardware + Software',
    problem:
      'Full driving automation requires perception, planning, control and safe handling of uncertain situations without a human driver.',
    whatToBuild:
      'Develop a Level 5-inspired architecture with sensor fusion, obstacle detection, path planning, control and fault handling. Use a miniature vehicle or a simulation with virtual IoT sensors.',
    expectedDemo:
      'Test controlled scenarios including obstacles, changing road conditions and sensor failure. Report collisions, route completion and safe fallback behaviour. This is not a claim of certified Level 5 capability; no public-road testing.',
  },
  {
    id: 'PS-10',
    title: 'MemCloud',
    domain: 'Cloud Computing & Distributed Databases',
    difficulty: 'Hard',
    mode: 'Software',
    problem:
      'Frequently queried static or read-heavy datasets may incur storage latency and inefficient memory usage.',
    whatToBuild:
      'Build a cloud-native in-memory data engine for static or read-heavy datasets. Implement indexing, query execution, memory limits and a way to reload or version data; support distributed reads if feasible.',
    expectedDemo:
      'Benchmark latency, throughput and memory use against a disk-backed or simple baseline. Demonstrate consistent reads after a data refresh or simulated node restart.',
  },
  {
    id: 'PS-11',
    title: 'RescueSync',
    domain: 'Disaster Management',
    difficulty: 'Medium',
    mode: 'Software',
    problem: 'Emergency teams face competing rescue requests and changing road access.',
    whatToBuild:
      'Assign available units to incidents based on urgency, distance and accessibility. Replan when a road closes or a new report arrives.',
    expectedDemo:
      'Simulate ten incidents and three teams; compare response time and unserved incidents with a fixed plan.',
  },
  {
    id: 'PS-12',
    title: 'CrisisSignal',
    domain: 'Disaster Management',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Emergency reports may contain duplicate incidents, missing facts and conflicting information.',
    whatToBuild:
      'Group sample reports by incident, extract key facts, flag conflicting details and prioritise human review.',
    expectedDemo:
      'Use fictional reports with duplicates and contradictory locations; measure grouping and conflict-detection accuracy.',
  },
  {
    id: 'PS-13',
    title: 'EvacuFlow',
    domain: 'Disaster Management',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Crowded exits and unexpected closures can make fixed evacuation plans ineffective.',
    whatToBuild:
      'Create a crowd evacuation simulation with exit capacity, blocked paths and accessible routes. Update route choices as congestion changes.',
    expectedDemo:
      'Close an exit during a model evacuation; compare clearance time and crowd density with fixed routing.',
  },
  {
    id: 'PS-14',
    title: 'AgriBalance',
    domain: 'Agriculture & Food Security',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Farmers must allocate limited water, money and other resources across crops with different needs.',
    whatToBuild:
      'Build a decision-support optimiser using crop requirements, weather scenarios, available water and budget. Explain trade-offs and show feasible allocations.',
    expectedDemo:
      'Compare two weather and budget scenarios with a fixed allocation; measure resource use and unmet needs.',
  },
  {
    id: 'PS-15',
    title: 'FreshRoute',
    domain: 'Agriculture & Food Security',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Fresh produce may spoil when storage temperatures change or transport is delayed.',
    whatToBuild:
      'Plan deliveries and storage using estimated remaining shelf life, vehicle capacity and delays. Prioritise batches at greater risk of spoilage.',
    expectedDemo:
      'Simulate several farms and a delayed vehicle; compare predicted spoilage and delivery time with first-in-first-out.',
  },
  {
    id: 'PS-16',
    title: 'CropSense',
    domain: 'Agriculture & Food Security',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Plant disease, nutrient deficiency and weather stress can produce similar visible symptoms.',
    whatToBuild:
      'Combine sample crop images with weather and soil information to rank possible causes, flag uncertain cases and request missing information.',
    expectedDemo:
      'Test labelled examples and missing inputs; report classification accuracy and appropriate uncertainty flags.',
  },
  {
    id: 'PS-17',
    title: 'GeoResolve',
    domain: 'Land Management & Geospatial Intelligence',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Survey maps and land records may have inconsistent or overlapping plot boundaries.',
    whatToBuild:
      'Compare digital plot boundaries, detect overlaps and missing plots, and calculate discrepancy area for human review.',
    expectedDemo:
      'Test synthetic plots with deliberate shifts and overlaps; measure discrepancy detection. Do not decide legal ownership.',
  },
  {
    id: 'PS-18',
    title: 'TerraWatch',
    domain: 'Land Management & Geospatial Intelligence',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Seasonal or lighting changes can be mistaken for real changes in land use.',
    whatToBuild:
      'Compare images of the same region across dates and flag likely construction, vegetation or land-use changes while handling unreliable areas.',
    expectedDemo:
      'Use labelled public or synthetic imagery; compare detected change areas and false positives.',
  },
  {
    id: 'PS-19',
    title: 'MediBalance',
    domain: 'Healthcare & Assistive Technology',
    difficulty: 'Medium',
    mode: 'Software',
    problem: 'Hospital beds, staff and equipment may be limited during demand surges.',
    whatToBuild:
      'Create a resource allocation simulator based on predefined fictional patient priorities and resource compatibility. Keep results advisory.',
    expectedDemo:
      'Introduce a surge in synthetic cases; compare waiting time, resource use and unmet demand with fixed allocation.',
  },
  {
    id: 'PS-20',
    title: 'MediTrace',
    domain: 'Healthcare & Assistive Technology',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Medical records may have conflicting dates, duplicate entries and missing information.',
    whatToBuild:
      'Reconstruct a timeline from fictional reports and lab records, preserving source evidence and flagging uncertainty.',
    expectedDemo:
      'Test duplicate records and conflicting dates; compare timeline accuracy against a labelled answer. No real patient data.',
  },
  {
    id: 'PS-21',
    title: 'AccessVoice',
    domain: 'Healthcare & Assistive Technology',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Standard digital interfaces can be difficult for people with limited speech or movement.',
    whatToBuild:
      'Build a communication interface with adjustable input methods, easy correction and user-controlled phrase suggestions.',
    expectedDemo:
      'Compare task completion time, actions and errors with a conventional interface in a safe simulated input restriction.',
  },
  {
    id: 'PS-22',
    title: 'UrbanFlow',
    domain: 'Smart Cities & Urban Resilience',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Traffic changes at one intersection can shift congestion to nearby roads.',
    whatToBuild:
      'Simulate a network of intersections and coordinate signals or routes in response to congestion, closures and emergency vehicles.',
    expectedDemo:
      'Compare journey time, queue size and emergency vehicle travel time against fixed signals.',
  },
  {
    id: 'PS-23',
    title: 'WasteGrid',
    domain: 'Smart Cities & Urban Resilience',
    difficulty: 'Medium',
    mode: 'Software',
    problem: 'Fixed waste collection routes may waste fuel and miss urgent pickups.',
    whatToBuild:
      'Generate vehicle routes based on bin fill levels, vehicle capacity, operating hours and road conditions. Replan after disruptions.',
    expectedDemo:
      'Simulate twenty collection points and a vehicle breakdown; compare distance and missed collections with fixed routes.',
  },
  {
    id: 'PS-24',
    title: 'HeatMap X',
    domain: 'Smart Cities & Urban Resilience',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Urban heat varies with vegetation, buildings and surfaces, exposing some neighbourhoods more than others.',
    whatToBuild:
      'Map heat exposure using sample environmental and infrastructure data. Compare cooling interventions within a budget and label assumptions.',
    expectedDemo:
      'Compare estimated exposure reduction for shade and tree-planting scenarios using a model city.',
  },
  {
    id: 'PS-25',
    title: 'AccessGuard',
    domain: 'Cybersecurity & Blockchain',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Inherited or overlapping permissions may give users more access than intended.',
    whatToBuild:
      'Build a defensive permission auditor for fictional users, groups and resources. Trace unexpected permissions and suggest minimal policy corrections.',
    expectedDemo:
      'Use synthetic access policies; measure violations detected and legitimate permissions retained. No external system testing.',
  },
  {
    id: 'PS-26',
    title: 'PrivacyMesh',
    domain: 'Cybersecurity & Blockchain',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Organisations may need shared statistics without exposing individual records to one another.',
    whatToBuild:
      'Implement privacy-aware aggregation over separate synthetic datasets using a justified method. Explain what each party can see and remaining limitations.',
    expectedDemo:
      'Compare aggregate accuracy, processing overhead and data exposure with a centralised baseline.',
  },
  {
    id: 'PS-27',
    title: 'TrustLedger',
    domain: 'Cybersecurity & Blockchain',
    difficulty: 'Medium',
    mode: 'Software',
    problem: 'Digital logs can be modified, deleted or received in the wrong order.',
    whatToBuild:
      'Create a tamper-evident audit log with integrity checks, event ordering and synchronisation. Blockchain is optional.',
    expectedDemo:
      'Introduce modified and missing events and delayed synchronisation; measure detection and explain trust assumptions.',
  },
  {
    id: 'PS-28',
    title: 'EnergySync',
    domain: 'Energy Conservation',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Solar-powered buildings face changing supply, battery limits and electricity costs.',
    whatToBuild:
      'Schedule flexible electrical loads using solar forecasts, battery capacity, energy prices and essential demand.',
    expectedDemo:
      'Simulate a day with changing supply and demand; compare energy cost and unmet essential demand with fixed scheduling.',
  },
  {
    id: 'PS-29',
    title: 'OfflineMesh',
    domain: 'Student Innovation & Emerging Technologies',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Collaborators editing offline may overwrite or lose each other’s changes after reconnecting.',
    whatToBuild:
      'Build an offline-first collaborative editor with local changes, reconnection synchronisation and a clear conflict-resolution method.',
    expectedDemo:
      'Have multiple users edit offline and reconnect in different orders; demonstrate convergence or explicit conflict recovery.',
  },
  {
    id: 'PS-30',
    title: 'PolicyEngine',
    domain: 'Government Technology & Public Systems',
    difficulty: 'Medium',
    mode: 'Software',
    problem:
      'Public welfare eligibility rules may overlap, contain exceptions or depend on missing information.',
    whatToBuild:
      'Build an advisory rule engine that evaluates fictional applicant profiles, explains applicable rules and flags missing or conflicting conditions.',
    expectedDemo:
      'Test eligibility, exceptions and incomplete profiles against expected results. Do not make real eligibility decisions.',
  },
];

const DOMAIN_ILLUSTRATION_MAP: Record<string, IllustrationKey> = {
  'Sustainable Computing & Thermal Engineering': 'thermalFins',
  'Space Technology & Aerospace': 'satellite',
  'Renewable Energy & Wireless Power': 'solarPanel',
  'Material Science & Sustainable Construction': 'thermalFins',
  'Operating Systems & Systems Programming': 'chip',
  'High-Performance Computing & Architecture': 'chip',
  'Chemical Engineering & Clean Energy': 'solarPanel',
  'Chemical Engineering & Circular Economy': 'leaf',
  'Autonomous Vehicles, Robotics & IoT': 'roadGrid',
  'Cloud Computing & Distributed Databases': 'cloud',
  'Disaster Management': 'roadGrid',
  'Agriculture & Food Security': 'leaf',
  'Land Management & Geospatial Intelligence': 'map',
  'Healthcare & Assistive Technology': 'medicalWaveform',
  'Smart Cities & Urban Resilience': 'roadGrid',
  'Cybersecurity & Blockchain': 'shield',
  'Energy Conservation': 'solarPanel',
  'Student Innovation & Emerging Technologies': 'cloud',
  'Government Technology & Public Systems': 'shield',
};

export function getIllustrationForDomain(domain: string): IllustrationKey {
  return DOMAIN_ILLUSTRATION_MAP[domain] ?? 'chip';
}

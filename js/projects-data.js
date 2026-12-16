/* ==========================================================================
   Global Tech Security Solutions - Project Portfolio Data
   To permanently add photos from your computer:
   1. Place your image file inside assets/images/projects/
   2. Add a new object entry to GTSS_DEFAULT_PROJECTS below, OR
   3. Upload directly on the Projects page using "+ Add Project Photo"!
   ========================================================================== */

window.GTSS_DEFAULT_PROJECTS = [
  {
    id: 'proj-cctv-01',
    title: 'Multi-Channel Commercial CCTV & NVR Setup',
    category: 'cctv',
    categoryLabel: 'CCTV Camera Systems',
    location: 'Commercial Warehouse, Colombo',
    date: '2026-11',
    description:
      'Installed weatherproof outdoor IP cameras with neat mounting, PoE NVR recording, and 24/7 smartphone remote viewing.',
    image: 'assets/images/photos/cctv-cameras.jpg',
    isCustom: false
  },
  {
    id: 'proj-solar-01',
    title: '5.5 kW Rooftop Off-Grid Solar Array',
    category: 'solar',
    categoryLabel: 'Off-Grid Solar Systems',
    location: 'Residential Villa, Kurunegala',
    date: '2026-10',
    description:
      'Complete off-grid solar power installation featuring high-efficiency monocrystalline panels, hybrid inverter, and deep-cycle battery backup.',
    image: 'assets/images/photos/solar-roof.jpg',
    isCustom: false
  },
  {
    id: 'proj-desktop-01',
    title: 'Desktop Hardware Repair & Thermal Servicing',
    category: 'desktop',
    categoryLabel: 'Desktop Repair',
    location: 'Design Studio, Kandy',
    date: '2026-09',
    description:
      'Component-level diagnostics, cooling heatsink cleaning, thermal paste replacement, power supply repair, and NVMe SSD upgrade.',
    image: 'assets/images/photos/desktop-repair.jpg',
    isCustom: false
  },
  {
    id: 'proj-software-01',
    title: 'Workstation OS & Productivity Software Suite',
    category: 'software',
    categoryLabel: 'Software Installing',
    location: 'Accounting Firm, Gampaha',
    date: '2026-08',
    description:
      'Clean Windows 11 Pro installation across office desktops with licensed software suites, endpoint antivirus, and automated backup.',
    image: 'assets/images/photos/software-setup.jpg',
    isCustom: false
  },
  {
    id: 'proj-cctv-02',
    title: 'Vandal-Resistant Dome Camera & Conduit Setup',
    category: 'cctv',
    categoryLabel: 'CCTV Camera Systems',
    location: 'Parking & Retail Complex, Negombo',
    date: '2026-07',
    description:
      'Installed vandal-proof indoor/outdoor dome surveillance cameras with steel conduit wiring and continuous NVR monitoring.',
    image: 'assets/images/photos/cctv-dome.jpg',
    isCustom: false
  },
  {
    id: 'proj-solar-02',
    title: 'Solar Battery Switchboard & Surge Protection',
    category: 'solar',
    categoryLabel: 'Off-Grid Solar Systems',
    location: 'Medical Clinic, Galle',
    date: '2026-06',
    description:
      'Dedicated off-grid solar battery distribution panel with AC/DC isolators and surge protection keeping critical equipment online 24/7.',
    image: 'assets/images/photos/solar-battery.jpg',
    isCustom: false
  },
  {
    id: 'proj-desktop-02',
    title: 'Custom Workstation & Liquid-Cooled PC Build',
    category: 'desktop',
    categoryLabel: 'Desktop Repair',
    location: 'Architecture Studio, Colombo',
    date: '2026-05',
    description:
      'Custom high-airflow desktop workstation assembly with liquid CPU cooling, dedicated GPU installation, and full stress testing.',
    image: 'assets/images/photos/pc-tower.jpg',
    isCustom: false
  },
  {
    id: 'proj-cctv-03',
    title: 'Centralized Security Control & Monitor Wall',
    category: 'cctv',
    categoryLabel: 'CCTV Camera Systems',
    location: 'Logistics Hub, Peliyagoda',
    date: '2026-04',
    description:
      'Configured multi-screen live surveillance monitoring wall uniting perimeter, gate, and warehouse IP camera feeds.',
    image: 'assets/images/photos/hero-cctv-control.jpg',
    isCustom: false
  }
];

window.GTSS_STORAGE_KEY = 'gtss_custom_projects_v1';

window.getAllProjects = function getAllProjects() {
  let customProjects = [];
  try {
    const raw = localStorage.getItem(window.GTSS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) customProjects = parsed;
    }
  } catch (err) {
    console.warn('Could not read saved projects:', err);
  }
  return [...customProjects, ...window.GTSS_DEFAULT_PROJECTS];
};

const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

const users = [
  {
    id: 'user-1',
    email: 'demo@bharatledger.test',
    password: 'password',
    role: 'Manufacturer',
    name: 'Demo Manufacturer',
    company: { _id: 'company-1', name: 'Bharat Ledger Industries' },
  },
  {
    id: 'user-2',
    email: 'customer@bharatledger.test',
    password: 'password',
    role: 'Customer',
    name: 'Customer Node',
    company: { _id: 'company-2', name: 'Bharat Retail Node' },
  },
  {
    id: 'user-3',
    email: 'repair@bharatledger.test',
    password: 'password',
    role: 'Repair Center',
    name: 'Repair Center Node',
    company: { _id: 'company-3', name: 'Bharat Repair Network' },
  },
];

const products = [
  {
    _id: 'prod-1',
    name: 'EcoCharge Hybrid Inverter',
    modelNumber: 'EC-HY-10K',
    category: 'Energy Systems',
    description: 'A sustainable hybrid inverter optimized for smart microgrid charging and distributed energy nodes.',
    materials: [
      { materialName: 'Recycled Copper', percentage: 35, isRecycled: true },
      { materialName: 'Solar Glass', percentage: 20, isRecycled: false },
      { materialName: 'Aluminium Alloy', percentage: 25, isRecycled: true },
      { materialName: 'Polymer Resin', percentage: 20, isRecycled: false },
    ],
    carbonFootprint: { co2eKg: 124.5, waterLiters: 420, energyKwh: 85.3 },
    specifications: [
      { key: 'Output Power', value: '10 kW' },
      { key: 'Battery Compatible', value: 'LiFePO₄ / Lead Acid' },
      { key: 'Warranty', value: '5 Years' },
      { key: 'Ingress Rating', value: 'IP65' },
    ],
    manufacturer: { _id: 'company-1', name: 'Bharat Ledger Industries' },
  },
  {
    _id: 'prod-2',
    name: 'SmartTrace Supply Tag',
    modelNumber: 'ST-ST-02',
    category: 'Logistics',
    description: 'A tamper-proof tracking tag for supply chain nodes with secure MRN ledger anchoring.',
    materials: [
      { materialName: 'Recycled Plastic', percentage: 50, isRecycled: true },
      { materialName: 'Shielded PCB', percentage: 30, isRecycled: false },
      { materialName: 'Embedded Sensor', percentage: 20, isRecycled: false },
    ],
    carbonFootprint: { co2eKg: 54.2, waterLiters: 120, energyKwh: 32.8 },
    specifications: [
      { key: 'Battery Life', value: '2 years' },
      { key: 'Connectivity', value: 'LoRa / NFC' },
      { key: 'Tamper Alert', value: 'Enabled' },
      { key: 'Certifications', value: 'ISO 28000' },
    ],
    manufacturer: { _id: 'company-1', name: 'Bharat Ledger Industries' },
  },
];

const passports = [
  {
    _id: 'passport-1',
    serialNumber: 'BL-EC-001',
    batchNumber: 'BATCH-2026-01',
    manufacturingFacility: 'Pune Smart Fabrication Yard',
    manufacturingDate: '2026-05-14T08:00:00.000Z',
    status: 'Active',
    product: products[0],
    currentCompanyOwner: users[0].company,
    currentOwner: { _id: 'owner-1', name: 'SolarGrid Pvt Ltd' },
    warranty: {
      status: 'Active',
      endDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString(),
    },
    timeline: [
      { eventType: 'Produced', location: 'Pune Smart Fabrication Yard', description: 'Manufactured and serialized.', timestamp: '2026-05-14T08:00:00.000Z' },
      { eventType: 'Dispatched', location: 'Mumbai Logistics Hub', description: 'Shipped to distribution node.', timestamp: '2026-05-15T10:30:00.000Z' },
    ],
  },
  {
    _id: 'passport-2',
    serialNumber: 'BL-ST-045',
    batchNumber: 'BATCH-2026-02',
    manufacturingFacility: 'Bangalore IoT Assembly Node',
    manufacturingDate: '2026-05-20T10:00:00.000Z',
    status: 'Under Repair',
    product: products[1],
    currentCompanyOwner: users[2].company,
    currentOwner: { _id: 'owner-2', name: 'RetailTech Store' },
    warranty: {
      status: 'Active',
      endDate: new Date(Date.now() + 75 * 24 * 60 * 60 * 1000).toISOString(),
    },
    timeline: [
      { eventType: 'Produced', location: 'Bangalore IoT Assembly Node', description: 'Serialized product launched into node network.', timestamp: '2026-05-20T10:00:00.000Z' },
      { eventType: 'Delivered', location: 'RetailTech Store', description: 'Arrived at retail distribution center.', timestamp: '2026-05-22T15:15:00.000Z' },
      { eventType: 'Service Requested', location: 'RetailTech Store', description: 'Product sent for repair analysis.', timestamp: '2026-05-28T08:45:00.000Z' },
    ],
  },
];

const repairs = [
  {
    _id: 'repair-1',
    passport: passports[1],
    status: 'In Progress',
    description: 'Power output instability and sensor drift detected.',
    technicianReport: '',
    cost: 1500,
    partsReplaced: [],
    feedback: null,
  },
];

const dashboard = {
  kpis: {
    totalProducts: passports.length,
    activeWarranties: passports.filter((p) => p.warranty?.status === 'Active').length,
    productsUnderRepair: repairs.filter((r) => r.status !== 'Completed').length,
    totalCarbonReducedKg: 1374,
  },
  distribution: {
    Active: 1,
    'Under Repair': 1,
    Delivered: 3,
    Returned: 0,
  },
  recentActivity: [
    { title: 'New passport issued', message: 'EcoCharge inverter batch BATCH-2026-01 added to ledger.', timestamp: '2026-05-14T08:00:00.000Z' },
    { title: 'Repair ticket opened', message: 'SmartTrace tag added to repair queue for fault analysis.', timestamp: '2026-05-28T08:45:00.000Z' },
    { title: 'Ownership transfer completed', message: 'RetailTech Store received product verification credentials.', timestamp: '2026-05-22T15:15:00.000Z' },
  ],
};

const getUserFromToken = () => {
  if (typeof window === 'undefined') return null;
  const token = localStorage.getItem('token');
  if (!token) return null;
  const match = token.match(/^mock-token-(.+)$/);
  if (!match) return null;
  return users.find((u) => u.id === match[1]) || null;
};

const createTokenForUser = (user) => `mock-token-${user.id}`;

const notFound = (message = 'Resource not found.') => Promise.reject({ response: { data: { message } } });
const unauthorized = (message = 'Unauthorized.') => Promise.reject({ response: { data: { message } } });

const handleSearch = (items, query) => {
  if (!query) return items;
  const q = query.toLowerCase();
  return items.filter((item) =>
    Object.values(item).some((value) =>
      typeof value === 'string' && value.toLowerCase().includes(q)
    )
  );
};

export const get = async (url) => {
  await delay();
  const parsed = new URL(url, 'http://localhost');
  const path = parsed.pathname;
  const params = Object.fromEntries(parsed.searchParams.entries());
  const user = getUserFromToken();

  if (path === '/auth/profile') {
    if (!user) return unauthorized();
    return { data: { success: true, data: user } };
  }

  if (path === '/analytics/dashboard') {
    return { data: { success: true, data: dashboard } };
  }

  if (path === '/products') {
    const results = params.search ? handleSearch(products, params.search) : products;
    return { data: { success: true, data: results } };
  }

  if (path === '/passports') {
    const results = passports.filter((passport) => {
      if (!user) return true;
      if (user.role === 'Manufacturer') return true;
      if (user.role === 'Repair Center') return true;
      return passport.currentOwner?._id === user.id || passport.currentCompanyOwner?._id === user.company?._id;
    });
    return { data: { success: true, data: results } };
  }

  const verifyMatch = path.match(/^\/passports\/verify\/(.+)$/);
  if (verifyMatch) {
    const serial = verifyMatch[1];
    const passport = passports.find((p) => p.serialNumber === serial);
    if (!passport) return notFound('Passport serial not found.');
    return { data: { success: true, data: { passport, timeline: passport.timeline } } };
  }

  const passportMatch = path.match(/^\/passports\/(.+)$/);
  if (passportMatch) {
    const passportId = passportMatch[1];
    const passport = passports.find((p) => p._id === passportId);
    if (!passport) return notFound('Passport not found.');
    return { data: { success: true, data: { passport, timeline: passport.timeline, repairs: repairs.filter((r) => r.passport?._id === passportId), certificates: [] } } };
  }

  if (path === '/repairs') {
    return { data: { success: true, data: repairs } };
  }

  return notFound();
};

export const post = async (url, payload) => {
  await delay();
  const parsed = new URL(url, 'http://localhost');
  const path = parsed.pathname;
  const user = getUserFromToken();

  if (path === '/auth/login') {
    const found = users.find((u) => u.email === payload.email && u.password === payload.password);
    if (!found) return unauthorized('Invalid email or password.');
    const token = createTokenForUser(found);
    return { data: { success: true, data: { token, user: found } } };
  }

  if (path === '/auth/register') {
    const existing = users.find((u) => u.email === payload.email);
    if (existing) return Promise.reject({ response: { data: { message: 'Email already registered.' } } });
    const newUser = {
      id: `user-${users.length + 1}`,
      email: payload.email,
      password: payload.password || 'password',
      role: payload.role || 'Manufacturer',
      name: payload.name || payload.email.split('@')[0],
      company: { _id: `company-${users.length + 1}`, name: `${payload.name || 'New'} Node` },
    };
    users.push(newUser);
    const token = createTokenForUser(newUser);
    return { data: { success: true, data: { token, user: newUser } } };
  }

  if (path === '/auth/refresh') {
    if (!user) return unauthorized('Invalid refresh token.');
    return { data: { success: true, data: { token: createTokenForUser(user) } } };
  }

  if (path === '/products') {
    if (!user) return unauthorized();
    const newProduct = { _id: `prod-${products.length + 1}`, ...payload, manufacturer: user.company };
    products.push(newProduct);
    return { data: { success: true, data: newProduct, message: 'Product model created.' } };
  }

  if (path === '/passports') {
    if (!user) return unauthorized();
    const serials = payload.serialNumbers || [];
    const created = serials.map((serial, index) => {
      const item = {
        _id: `passport-${passports.length + index + 1}`,
        serialNumber: serial,
        batchNumber: payload.batchNumber,
        manufacturingFacility: payload.manufacturingFacility,
        manufacturingDate: new Date().toISOString(),
        status: 'Active',
        product: products.find((p) => p._id === payload.productId) || products[0],
        currentCompanyOwner: user.company,
        currentOwner: { _id: `owner-${passports.length + index + 1}`, name: 'New Customer Node' },
        warranty: { status: 'Active', endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString() },
        timeline: [
          { eventType: 'Produced', location: payload.manufacturingFacility, description: `Batch ${payload.batchNumber} serialized.`, timestamp: new Date().toISOString() },
        ],
      };
      passports.push(item);
      return item;
    });
    return { data: { success: true, data: created, message: 'Passports minted successfully.' } };
  }

  if (path === '/passports/transfer-ownership') {
    if (!user) return unauthorized();
    const passport = passports.find((p) => p._id === payload.passportId);
    if (!passport) return notFound('Passport not found.');
    passport.currentOwner = { _id: `owner-${Math.floor(Math.random() * 1000)}`, name: payload.receiverEmail };
    passport.timeline.push({ eventType: 'Ownership Transferred', location: passport.manufacturingFacility, description: `Transferred to ${payload.receiverEmail}.`, timestamp: new Date().toISOString() });
    return { data: { success: true, message: 'Ownership transfer initiated successfully.' } };
  }

  const timelineMatch = path.match(/^\/passports\/(.+)\/timeline$/);
  if (timelineMatch) {
    if (!user) return unauthorized();
    const passportId = timelineMatch[1];
    const passport = passports.find((p) => p._id === passportId);
    if (!passport) return notFound('Passport not found.');
    passport.timeline.push({ eventType: payload.eventType, location: payload.location, description: payload.description, timestamp: new Date().toISOString() });
    return { data: { success: true, message: 'Timeline event recorded.' } };
  }

  if (path === '/repairs') {
    if (!user) return unauthorized();
    const newRepair = {
      _id: `repair-${repairs.length + 1}`,
      passport: passports.find((p) => p._id === payload.passportId) || passports[0],
      status: 'In Progress',
      description: payload.description,
      technicianReport: '',
      cost: 0,
      partsReplaced: [],
      feedback: null,
    };
    repairs.push(newRepair);
    return { data: { success: true, data: newRepair, message: 'Repair request logged.' } };
  }

  return notFound();
};

export const put = async (url, payload) => {
  await delay();
  const parsed = new URL(url, 'http://localhost');
  const path = parsed.pathname;
  const user = getUserFromToken();

  if (path === '/auth/profile') {
    if (!user) return unauthorized();
    user.name = payload.name || user.name;
    return { data: { success: true, data: user } };
  }

  const statusMatch = path.match(/^\/repairs\/(.+)\/status$/);
  if (statusMatch) {
    if (!user) return unauthorized();
    const repairId = statusMatch[1];
    const repair = repairs.find((r) => r._id === repairId);
    if (!repair) return notFound('Repair ticket not found.');
    repair.status = payload.status || repair.status;
    repair.technicianReport = payload.technicianReport || repair.technicianReport;
    repair.cost = payload.cost || repair.cost;
    repair.partsReplaced = payload.partsReplaced || repair.partsReplaced;
    return { data: { success: true, data: repair, message: 'Repair ticket updated.' } };
  }

  const feedbackMatch = path.match(/^\/repairs\/(.+)\/feedback$/);
  if (feedbackMatch) {
    if (!user) return unauthorized();
    const repairId = feedbackMatch[1];
    const repair = repairs.find((r) => r._id === repairId);
    if (!repair) return notFound('Repair ticket not found.');
    repair.feedback = { rating: payload.rating, comment: payload.comment };
    return { data: { success: true, data: repair, message: 'Feedback submitted.' } };
  }

  return notFound();
};

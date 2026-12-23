export type Role = 'manager' | 'storekeeper' | 'engineer'

export interface User {
  id: string
  full_name: string
  email: string
  password: string
  role: Role
  site_id: string
  site_name: string
  initials: string
}

export interface Material {
  id: string
  name: string
  category?: string
  unit: string
  min_stock: number
}

export type MaterialCategory =
  | 'Cement'
  | 'Steel & Rebar'
  | 'Aggregates'
  | 'Bricks & Blocks'
  | 'Finishing Materials'

export interface StockRow {
  name: string
  quantity: number
  unit: string
  min_stock: number
  is_low: boolean
}

export interface MaterialExtra {
  name: string
  sku: string
  category: MaterialCategory
  location: string
  value: string
}

export type MovementType = 'received' | 'issued' | 'returned' | 'damaged'

export interface Movement {
  id: string
  created_at: string
  material: string
  type: MovementType
  quantity: number
  unit: string
  reference: string
  note: string
  recorded_by: string
}

export type RequestStatus = 'pending' | 'approved' | 'rejected'

export interface RequestItem {
  material_id: string
  material_name: string
  unit: string
  quantity: number
}

export interface MaterialRequest {
  id: string
  created_at: string
  requested_by_id: string
  requested_by: string
  note: string
  items: RequestItem[]
  status: RequestStatus
  decided_at: string | null
}

export const users: User[] = [
  {
    id: 'u-mgr-1',
    full_name: 'Dawit Mekonnen',
    email: 'manager@erpdemo.local',
    password: 'password123',
    role: 'manager',
    site_id: 'site-addis-01',
    site_name: 'Bole Commercial Tower',
    initials: 'DM',
  },
  {
    id: 'u-str-1',
    full_name: 'Sara Tadesse',
    email: 'storekeeper@erpdemo.local',
    password: 'password123',
    role: 'storekeeper',
    site_id: 'site-addis-01',
    site_name: 'Bole Commercial Tower',
    initials: 'ST',
  },
  {
    id: 'u-eng-1',
    full_name: 'Yonas Bekele',
    email: 'engineer@erpdemo.local',
    password: 'password123',
    role: 'engineer',
    site_id: 'site-addis-01',
    site_name: 'Bole Commercial Tower',
    initials: 'YB',
  },
  {
    id: 'u-eng-2',
    full_name: 'Meron Alemu',
    email: 'meron@erpdemo.local',
    password: 'password123',
    role: 'engineer',
    site_id: 'site-addis-01',
    site_name: 'Bole Commercial Tower',
    initials: 'MA',
  },
]

// Changing the role (or picking another user) in this one place changes what every screen shows.
export const currentUser: {
  id: string
  full_name: string
  role: Role
  site_id: string
} = {
  id: users[0].id,
  full_name: users[0].full_name,
  role: users[0].role,
  site_id: users[0].site_id,
}

export const materials: Material[] = [
  { id: 'mat-cement', name: 'Cement (OPC 42.5)', unit: 'bags', min_stock: 150 },
  { id: 'mat-rebar-12', name: 'Rebar 12mm', unit: 'pcs', min_stock: 200 },
  { id: 'mat-rebar-16', name: 'Rebar 16mm', unit: 'pcs', min_stock: 150 },
  { id: 'mat-sand', name: 'River Sand', unit: 'm3', min_stock: 40 },
  { id: 'mat-gravel', name: 'Crushed Gravel 20mm', unit: 'm3', min_stock: 50 },
  { id: 'mat-bricks', name: 'Hollow Concrete Bricks', unit: 'pcs', min_stock: 1200 },
  { id: 'mat-paint', name: 'Exterior Emulsion Paint', unit: 'liters', min_stock: 120 },
  { id: 'mat-conduit', name: 'PVC Conduit Pipe 25mm', unit: 'pcs', min_stock: 180 },
  { id: 'mat-plywood', name: 'Formwork Plywood 18mm', unit: 'sheets', min_stock: 80 },
  { id: 'mat-wire', name: 'Binding Tie Wire', unit: 'rolls', min_stock: 40 },
]

export const stockRows: StockRow[] = [
  { name: 'OPC 53 Grade Cement', quantity: 420, unit: 'bags', min_stock: 150, is_low: false },
  { name: 'PPC Cement', quantity: 115, unit: 'bags', min_stock: 160, is_low: true },
  { name: 'White Cement (Birla)', quantity: 0, unit: 'bags', min_stock: 40, is_low: true },
  { name: 'TMT Steel Bar 12mm Fe 500D', quantity: 310, unit: 'pcs', min_stock: 200, is_low: false },
  { name: '20mm Crushed Aggregate', quantity: 88, unit: 'm3', min_stock: 50, is_low: false },
  { name: 'River Sand', quantity: 32, unit: 'm3', min_stock: 45, is_low: true },
  { name: 'AAC Blocks', quantity: 1850, unit: 'pcs', min_stock: 900, is_low: false },
  { name: 'Fly Ash Bricks', quantity: 4200, unit: 'pcs', min_stock: 1500, is_low: false },
  { name: 'Vitrified Tiles 600x600', quantity: 95, unit: 'boxes', min_stock: 120, is_low: true },
  { name: 'Wall Putty', quantity: 180, unit: 'bags', min_stock: 80, is_low: false },
]

// Sample SKU, location, and value extras for display only (not stored in the database).
export const materialExtras: MaterialExtra[] = [
  { name: 'Cement', sku: 'CEM-OPC53-01', category: 'Cement', location: 'Bay A-01 / Lot 14 / B-402', value: '184,800' },
  { name: 'Sand', sku: 'AGG-SAND-06', category: 'Aggregates', location: 'Bunker S-03 / Lot 11 / R-075', value: '44,800' },
  { name: 'Gravel', sku: 'AGG-20MM-05', category: 'Aggregates', location: 'Bunker G-02 / Lot 18 / Q-204', value: '105,600' },
  { name: 'Rebar 12mm', sku: 'STL-TMT12-04', category: 'Steel & Rebar', location: 'Yard S-01 / Lot 22 / H-910', value: '279,000' },
  { name: 'Hollow blocks', sku: 'BRK-AAC-07', category: 'Bricks & Blocks', location: 'Zone M-01 / Lot 07 / A-615', value: '148,000' },
  { name: 'Paint 20L', sku: 'FIN-PNT20-09', category: 'Finishing Materials', location: 'Rack F-02 / Lot 05 / T-841', value: '133,000' },
]

export const movements: Movement[] = [
  {
    id: 'mov-1010',
    created_at: '2026-12-20T10:45:00Z',
    material: 'Cement (OPC 42.5)',
    type: 'issued',
    quantity: 65,
    unit: 'bags',
    reference: 'BLK-B / Level 4 Slab Pour',
    note: 'Morning concrete batching shift',
    recorded_by: 'Sara Tadesse',
  },
  {
    id: 'mov-1009',
    created_at: '2026-12-20T08:30:00Z',
    material: 'Rebar 16mm',
    type: 'issued',
    quantity: 40,
    unit: 'pcs',
    reference: 'Grid C4-C9 Columns',
    note: 'Structural cage fabrication',
    recorded_by: 'Sara Tadesse',
  },
  {
    id: 'mov-1008',
    created_at: '2026-12-19T16:15:00Z',
    material: 'Crushed Gravel 20mm',
    type: 'received',
    quantity: 45,
    unit: 'm3',
    reference: 'DN-88412',
    note: 'Quarry truck #3 delivery verified',
    recorded_by: 'Sara Tadesse',
  },
  {
    id: 'mov-1007',
    created_at: '2026-12-19T14:20:00Z',
    material: 'Formwork Plywood 18mm',
    type: 'damaged',
    quantity: 12,
    unit: 'sheets',
    reference: 'Store Yard Rain Exposure',
    note: 'Delaminated edges, removed from usable stack',
    recorded_by: 'Dawit Mekonnen',
  },
  {
    id: 'mov-1006',
    created_at: '2026-12-19T11:05:00Z',
    material: 'PVC Conduit Pipe 25mm',
    type: 'returned',
    quantity: 35,
    unit: 'pcs',
    reference: 'MEP Level 2 Rough-in',
    note: 'Unused lengths returned to rack B2',
    recorded_by: 'Sara Tadesse',
  },
  {
    id: 'mov-1005',
    created_at: '2026-12-18T15:50:00Z',
    material: 'Hollow Concrete Bricks',
    type: 'received',
    quantity: 1500,
    unit: 'pcs',
    reference: 'DN-88390',
    note: 'Masonry block supplier batch 14',
    recorded_by: 'Sara Tadesse',
  },
  {
    id: 'mov-1004',
    created_at: '2026-12-18T09:10:00Z',
    material: 'Exterior Emulsion Paint',
    type: 'issued',
    quantity: 45,
    unit: 'liters',
    reference: 'North Facade Primer Coat',
    note: 'Issued to finishing subcontractor',
    recorded_by: 'Sara Tadesse',
  },
  {
    id: 'mov-1003',
    created_at: '2026-12-17T13:40:00Z',
    material: 'River Sand',
    type: 'received',
    quantity: 30,
    unit: 'm3',
    reference: 'DN-88355',
    note: 'Washed plastering grade sand',
    recorded_by: 'Dawit Mekonnen',
  },
  {
    id: 'mov-1002',
    created_at: '2026-12-17T08:15:00Z',
    material: 'Rebar 12mm',
    type: 'issued',
    quantity: 90,
    unit: 'pcs',
    reference: 'Staircase Core B2',
    note: 'Issued per approved rebar schedule',
    recorded_by: 'Sara Tadesse',
  },
  {
    id: 'mov-1001',
    created_at: '2026-12-16T16:00:00Z',
    material: 'Binding Tie Wire',
    type: 'returned',
    quantity: 8,
    unit: 'rolls',
    reference: 'Podium Deck Mesh',
    note: 'Surplus coils returned after inspection',
    recorded_by: 'Sara Tadesse',
  },
]

export const requests: MaterialRequest[] = [
  {
    id: 'req-201',
    created_at: '2026-12-20T09:15:00Z',
    requested_by_id: 'u-eng-1',
    requested_by: 'Yonas Bekele',
    note: 'Level 5 shear wall rebar & tie wire',
    items: [
      { material_id: 'mat-rebar-16', material_name: 'Rebar 16mm', unit: 'pcs', quantity: 60 },
      { material_id: 'mat-wire', material_name: 'Binding Tie Wire', unit: 'rolls', quantity: 10 },
    ],
    status: 'pending',
    decided_at: null,
  },
  {
    id: 'req-202',
    created_at: '2026-12-19T15:30:00Z',
    requested_by_id: 'u-eng-2',
    requested_by: 'Meron Alemu',
    note: 'East wing masonry partition start',
    items: [
      { material_id: 'mat-bricks', material_name: 'Hollow Concrete Bricks', unit: 'pcs', quantity: 800 },
      { material_id: 'mat-cement', material_name: 'Cement (OPC 42.5)', unit: 'bags', quantity: 40 },
      { material_id: 'mat-sand', material_name: 'River Sand', unit: 'm3', quantity: 12 },
    ],
    status: 'pending',
    decided_at: null,
  },
  {
    id: 'req-203',
    created_at: '2026-12-18T11:20:00Z',
    requested_by_id: 'u-eng-1',
    requested_by: 'Yonas Bekele',
    note: 'Basement sump pit concrete pour',
    items: [
      { material_id: 'mat-cement', material_name: 'Cement (OPC 42.5)', unit: 'bags', quantity: 80 },
      { material_id: 'mat-gravel', material_name: 'Crushed Gravel 20mm', unit: 'm3', quantity: 18 },
    ],
    status: 'approved',
    decided_at: '2026-12-18T14:05:00Z',
  },
  {
    id: 'req-204',
    created_at: '2026-12-17T10:00:00Z',
    requested_by_id: 'u-eng-1',
    requested_by: 'Yonas Bekele',
    note: 'South boundary fence extra paint coat',
    items: [
      { material_id: 'mat-paint', material_name: 'Exterior Emulsion Paint', unit: 'liters', quantity: 90 },
    ],
    status: 'rejected',
    decided_at: '2026-12-17T16:40:00Z',
  },
  {
    id: 'req-205',
    created_at: '2026-12-16T08:45:00Z',
    requested_by_id: 'u-eng-2',
    requested_by: 'Meron Alemu',
    note: 'Corridor electrical chasing & conduits',
    items: [
      { material_id: 'mat-conduit', material_name: 'PVC Conduit Pipe 25mm', unit: 'pcs', quantity: 120 },
    ],
    status: 'approved',
    decided_at: '2026-12-16T11:10:00Z',
  },
]

// ---------------------------------------------------------------------------
// Decorative Screens Data (plain numbers with units, zero currency symbols)
// ---------------------------------------------------------------------------

export const dashboardData = {
  lastUpdated: 'Today, 14:05',
  kpis: [
    { label: 'Active Projects', value: '8', change: '+2 vs last quarter', trend: 'up', tone: 'accent', unit: 'sites' },
    { label: 'Contract Value', value: '48,250,000', change: '+6.4% portfolio growth', trend: 'up', tone: 'blue', unit: 'points' },
    { label: 'Billed This Month', value: '3,840,000', change: '+11.2% vs target', trend: 'up', tone: 'green', unit: 'points' },
    { label: 'Avg. Progress', value: '54%', change: '+4.8% this month', trend: 'up', tone: 'purple', unit: 'complete' },
    { label: 'Safety Score', value: '94', change: '+2 pts vs prior audit', trend: 'up', tone: 'green', unit: '/ 100' },
    { label: 'Quality Index', value: '4.2/5', change: '96% inspection pass rate', trend: 'up', tone: 'amber', unit: 'rating' },
  ],
  costBreakdown: [
    { label: 'Materials', pct: 42, color: 'var(--chart-amber)' },
    { label: 'Labor', pct: 26, color: 'var(--chart-blue)' },
    { label: 'Subcontract', pct: 16, color: 'var(--chart-purple)' },
    { label: 'Equipment', pct: 10, color: 'var(--chart-green)' },
    { label: 'Overheads', pct: 6, color: 'var(--chart-grey)' },
  ],
  portfolioProgress: [
    { month: 'Jul', planned: 24, actual: 22 },
    { month: 'Aug', planned: 31, actual: 29 },
    { month: 'Sep', planned: 38, actual: 37 },
    { month: 'Oct', planned: 45, actual: 43 },
    { month: 'Nov', planned: 50, actual: 49 },
    { month: 'Dec', planned: 56, actual: 54 },
  ],
  activeProjects: [
    { code: 'PRJ-101', project: 'Bole Commercial Tower', status: 'On Track', contract: '14,500,000', billed: '8,410,000', progress: 58, location: 'Addis Ababa', pm: 'Dawit Mekonnen' },
    { code: 'PRJ-104', project: 'Kazanchis Civic Annex', status: 'On Track', contract: '9,200,000', billed: '6,624,000', progress: 72, location: 'Central District', pm: 'Hanna Girma' },
    { code: 'PRJ-107', project: 'Adama Logistics Hub', status: 'Delayed', contract: '11,800,000', billed: '4,484,000', progress: 38, location: 'Adama Zone', pm: 'Samuel Tesfaye' },
    { code: 'PRJ-112', project: 'Akaki Water Reservoir', status: 'On Track', contract: '7,450,000', billed: '4,768,000', progress: 64, location: 'South Corridor', pm: 'Meron Alemu' },
    { code: 'PRJ-115', project: 'Airport Cargo Apron', status: 'At Risk', contract: '5,300,000', billed: '2,014,000', progress: 38, location: 'Bole East', pm: 'Yonas Bekele' },
  ],
  monthlyCashFlow: [
    { month: 'Jul', inflow: 2950, outflow: 2410 },
    { month: 'Aug', inflow: 3280, outflow: 2780 },
    { month: 'Sep', inflow: 3120, outflow: 2890 },
    { month: 'Oct', inflow: 3650, outflow: 3040 },
    { month: 'Nov', inflow: 3490, outflow: 2920 },
    { month: 'Dec', inflow: 3840, outflow: 3150 },
  ],
  recentActivity: [
    { id: 'act-1', tone: 'green', title: 'Material Batch Received', desc: '45 m3 Crushed Gravel 20mm logged into Bole store', time: '1h ago' },
    { id: 'act-2', tone: 'amber', title: 'RA Bill #14 Submitted', desc: 'Kazanchis Civic Annex interim valuation submitted', time: '2h ago' },
    { id: 'act-3', tone: 'blue', title: 'Site Inspection Passed', desc: 'Level 4 slab reinforcement checklist signed off', time: '4h ago' },
    { id: 'act-4', tone: 'purple', title: 'Low Stock Alert Triggered', desc: 'Rebar 16mm fell below 150 pcs threshold', time: '5h ago' },
    { id: 'act-5', tone: 'green', title: 'Equipment Serviced', desc: 'Tower Crane TC-02 preventive maintenance completed', time: '1d ago' },
  ],
  topSubcontractors: [
    { name: 'Sharma Constructions', trade: 'Civil & Structure', value: '1.9 Cr', rating: '4.5', status: 'active' },
    { name: 'Excel Electricals', trade: 'MEP - Electrical', value: '85.0 L', rating: '4.2', status: 'active' },
    { name: 'Aqua Plumbing Works', trade: 'MEP - Plumbing', value: '52.0 L', rating: '4.0', status: 'active' },
    { name: 'Metro Steel Fabricators', trade: 'Structural Steel', value: '1.2 Cr', rating: '4.7', status: 'active' },
  ],
}

export const projectsData = {
  kpis: [
    { label: 'Active Projects', value: '24', change: '+3 started this quarter', tone: 'blue' },
    { label: 'On Track', value: '18', change: '75% of active portfolio', tone: 'green' },
    { label: 'Delayed', value: '4', change: '-1 vs last month', tone: 'amber' },
    { label: 'Total Value', value: '142,600,000', change: 'Across 6 regional sites', tone: 'purple' },
  ],
  rows: [
    { code: 'PRJ-101', name: 'Bole Commercial Tower', client: 'Horizon Properties', location: 'Addis Ababa', status: 'On Track', progress: 58, value: '14,500,000', targetDate: '2027-06-30', manager: 'Dawit Mekonnen' },
    { code: 'PRJ-104', name: 'Kazanchis Civic Annex', client: 'Metro Authority', location: 'Central District', status: 'On Track', progress: 72, value: '9,200,000', targetDate: '2027-03-15', manager: 'Hanna Girma' },
    { code: 'PRJ-107', name: 'Adama Logistics Hub', client: 'Rift Freight Corp', location: 'Adama Zone', status: 'Delayed', progress: 38, value: '11,800,000', targetDate: '2027-09-20', manager: 'Samuel Tesfaye' },
    { code: 'PRJ-112', name: 'Akaki Water Reservoir', client: 'Municipal Water', location: 'South Corridor', status: 'On Track', progress: 64, value: '7,450,000', targetDate: '2027-04-10', manager: 'Meron Alemu' },
    { code: 'PRJ-115', name: 'Airport Cargo Apron', client: 'Aviation Infra', location: 'Bole East', status: 'Delayed', progress: 38, value: '5,300,000', targetDate: '2027-08-05', manager: 'Yonas Bekele' },
    { code: 'PRJ-118', name: 'Summit Medical Center', client: 'MedCare Group', location: 'Yeka North', status: 'On Track', progress: 84, value: '19,400,000', targetDate: '2027-01-28', manager: 'Dawit Mekonnen' },
    { code: 'PRJ-121', name: 'Hawassa Tech Park Ph.2', client: 'InnoPark Ltd', location: 'Hawassa', status: 'On Track', progress: 46, value: '22,100,000', targetDate: '2027-11-12', manager: 'Hanna Girma' },
    { code: 'PRJ-124', name: 'Megenagna Ring Overpass', client: 'Roads Bureau', location: 'East Junction', status: 'Completed', progress: 100, value: '16,750,000', targetDate: '2026-11-30', manager: 'Samuel Tesfaye' },
  ],
}

export const jobCostingData = {
  kpis: [
    { label: 'Total Budget', value: '4.82 Cr', change: 'Approved baseline', tone: 'blue' },
    { label: 'Spent to Date', value: '2.78 Cr', change: '57.7% of budget utilized', tone: 'amber' },
    { label: 'Budget Variance', value: '-2.4%', change: '+6.8 L under budget', tone: 'green' },
    { label: 'Projected Margin', value: '12.8%', change: '+0.6% vs tender baseline', tone: 'purple' },
  ],
  categoryDonut: [
    { label: 'Materials', value: 116.8, pct: 42, color: 'var(--chart-amber)' },
    { label: 'Labor', value: 77.9, pct: 28, color: 'var(--chart-blue)' },
    { label: 'Subcontract', value: 50.1, pct: 18, color: 'var(--chart-purple)' },
    { label: 'Equipment', value: 22.3, pct: 8, color: 'var(--chart-green)' },
    { label: 'Overheads', value: 11.1, pct: 4, color: 'var(--chart-grey)' },
  ],
  materialCostDistribution: [
    { label: 'Cement', pct: 32, amount: '37.4 L', color: 'var(--chart-amber)' },
    { label: 'Steel & Rebar', pct: 28, amount: '32.7 L', color: 'var(--chart-blue)' },
    { label: 'Aggregates', pct: 16, amount: '18.7 L', color: 'var(--chart-green)' },
    { label: 'Bricks & Blocks', pct: 14, amount: '16.4 L', color: 'var(--chart-purple)' },
    { label: 'Finishing Materials', pct: 10, amount: '11.6 L', color: 'var(--chart-grey)' },
  ],
  laborCost: [
    { trade: 'Masons', headcount: 48, budgeted: '24.5 L', actual: '25.8 L', variance: '+1.3 L', isOver: true },
    { trade: 'Carpenters', headcount: 32, budgeted: '18.0 L', actual: '17.1 L', variance: '-0.9 L', isOver: false },
    { trade: 'Steel Fixers', headcount: 26, budgeted: '15.6 L', actual: '16.4 L', variance: '+0.8 L', isOver: true },
    { trade: 'Electricians', headcount: 18, budgeted: '11.2 L', actual: '10.4 L', variance: '-0.8 L', isOver: false },
    { trade: 'Helpers', headcount: 54, budgeted: '10.5 L', actual: '8.2 L', variance: '-2.3 L', isOver: false },
  ],
  laborCostTotal: {
    headcount: 178,
    budgeted: '79.8 L',
    actual: '77.9 L',
    variance: '-1.9 L',
    isOver: false,
  },
  quarterlyCards: [
    { quarter: 'Q1 Spend', value: '62.4 L', note: '+3.2% vs forecast' },
    { quarter: 'Q2 Spend', value: '71.8 L', note: '-1.4% vs forecast' },
    { quarter: 'Q3 Spend', value: '68.5 L', note: '+0.8% vs forecast' },
    { quarter: 'Q4 Spend', value: '75.7 L', note: '+4.1% vs forecast' },
  ],
  budgetVsActual: [
    { category: 'Concrete & Cement', budget: 92, actual: 88.5 },
    { category: 'Steel & Rebar', budget: 81, actual: 84.2 },
    { category: 'Masonry & Finishes', budget: 64, actual: 59.8 },
    { category: 'MEP Systems', budget: 58, actual: 55.1 },
    { category: 'Site Equipment', budget: 41, actual: 39.2 },
  ],
  costByProject: [
    { project: 'Bole Tower', cost: '84.1 L', pct: 84 },
    { project: 'Kazanchis Annex', cost: '66.2 L', pct: 72 },
    { project: 'Adama Hub', cost: '48.9 L', pct: 56 },
    { project: 'Akaki Reservoir', cost: '47.7 L', pct: 64 },
    { project: 'Cargo Apron', cost: '31.5 L', pct: 45 },
  ],
  monthlyExpenditure: [
    { month: 'Jul', amount: 39.2 },
    { month: 'Aug', amount: 42.5 },
    { month: 'Sep', amount: 46.1 },
    { month: 'Oct', amount: 49.8 },
    { month: 'Nov', amount: 47.9 },
    { month: 'Dec', amount: 52.9 },
  ],
}

export const subcontractorsData = {
  kpis: [
    { label: 'Total Subcontractors', value: '8', change: '+2 onboarded this quarter' },
    { label: 'Active', value: '6', change: 'Deployed across 5 sites' },
    { label: 'Contracted Value', value: '7.45 Cr', change: '+12.4% vs prior period' },
    { label: 'Average Rating', value: '4.3 / 5', change: '+0.2 vs last audit' },
  ],
  rows: [
    {
      contractor: 'Sharma Constructions',
      trade: 'Civil & Structure',
      project: 'Skyline Towers Phase 1',
      contractValue: '1.9 Cr',
      billingStatus: 'Approved',
      rating: '4.5',
      status: 'Active',
    },
    {
      contractor: 'Excel Electricals',
      trade: 'MEP - Electrical',
      project: 'Metro City Mall',
      contractValue: '85.0 L',
      billingStatus: 'Under Review',
      rating: '4.2',
      status: 'Active',
    },
    {
      contractor: 'Aqua Plumbing Works',
      trade: 'MEP - Plumbing',
      project: 'Green Meadows Villas',
      contractValue: '52.0 L',
      billingStatus: 'Approved',
      rating: '4.0',
      status: 'Active',
    },
    {
      contractor: 'Metro Steel Fabricators',
      trade: 'Structural Steel',
      project: 'Tech Park Tower B',
      contractValue: '1.2 Cr',
      billingStatus: 'Approved',
      rating: '4.7',
      status: 'Active',
    },
    {
      contractor: 'Apex Facade Glazing',
      trade: 'Curtain Wall & Glass',
      project: 'Metro City Mall',
      contractValue: '98.0 L',
      billingStatus: 'Under Review',
      rating: '4.4',
      status: 'Active',
    },
    {
      contractor: 'Vanguard HVAC Systems',
      trade: 'MEP - HVAC',
      project: 'Tech Park Tower B',
      contractValue: '74.0 L',
      billingStatus: 'Draft',
      rating: '4.1',
      status: 'Active',
    },
    {
      contractor: 'Deccan Earthmovers',
      trade: 'Excavation & Grading',
      project: 'Highway Extension',
      contractValue: '88.0 L',
      billingStatus: 'Approved',
      rating: '4.6',
      status: 'Completed',
    },
    {
      contractor: 'Prism Finishers Pvt Ltd',
      trade: 'Flooring & Painting',
      project: 'Green Meadows Villas',
      contractValue: '48.0 L',
      billingStatus: 'Approved',
      rating: '3.9',
      status: 'Completed',
    },
  ],
}

export const boqBillingData = {
  kpis: [
    { label: 'Pending Bills', value: '18', change: '4 awaiting director sign-off', tone: 'amber' },
    { label: 'Submitted Value', value: '12,640,000', change: 'Across 8 active certificates', tone: 'blue' },
    { label: 'Approved Value', value: '11,120,000', change: '94.2% approval ratio', tone: 'green' },
    { label: 'Collection Rate', value: '88%', change: '+3.1% vs previous quarter', tone: 'purple' },
  ],
  bills: [
    { billNo: 'BILL-2048', project: 'Bole Commercial Tower', description: 'Level 4 Concrete & Rebar Works', raNo: 'RA-14', billed: '1,840,000', status: 'Under Review', approved: '—', variance: '0', submitted: '2026-12-18' },
    { billNo: 'BILL-2047', project: 'Kazanchis Civic Annex', description: 'Facade Glazing & Curtain Wall', raNo: 'RA-11', billed: '1,420,000', status: 'Approved', approved: '1,395,000', variance: '-25,000', submitted: '2026-12-15' },
    { billNo: 'BILL-2046', project: 'Adama Logistics Hub', description: 'Warehouse Slab & Epoxy Topping', raNo: 'RA-08', billed: '2,150,000', status: 'Paid', approved: '2,150,000', variance: '0', submitted: '2026-12-11' },
    { billNo: 'BILL-2045', project: 'Akaki Water Reservoir', description: 'Waterproofing Membrane Phase 2', raNo: 'RA-09', billed: '980,000', status: 'Approved', approved: '960,000', variance: '-20,000', submitted: '2026-12-09' },
    { billNo: 'BILL-2044', project: 'Airport Cargo Apron', description: 'Sub-base Compaction Lot 3', raNo: 'RA-05', billed: '1,120,000', status: 'Draft', approved: '—', variance: '—', submitted: '2026-12-20' },
    { billNo: 'BILL-2043', project: 'Summit Medical Center', description: 'HVAC Ducting & Chiller Hookup', raNo: 'RA-19', billed: '2,480,000', status: 'Paid', approved: '2,480,000', variance: '0', submitted: '2026-12-04' },
    { billNo: 'BILL-2042', project: 'Hawassa Tech Park Ph.2', description: 'Foundation Pile Cap Casting', raNo: 'RA-06', billed: '1,690,000', status: 'Under Review', approved: '—', variance: '0', submitted: '2026-12-16' },
    { billNo: 'BILL-2041', project: 'Bole Commercial Tower', description: 'Basement MEP Piping Rough-in', raNo: 'RA-13', billed: '960,000', status: 'Paid', approved: '945,000', variance: '-15,000', submitted: '2026-11-29' },
  ],
}

export const equipmentData = {
  kpis: [
    { label: 'Total Equipment', value: '86', change: 'Owned + leased fleet', tone: 'blue' },
    { label: 'In Operation', value: '62', change: '72% fleet active today', tone: 'green' },
    { label: 'Under Maintenance', value: '8', change: '3 scheduled preventive', tone: 'amber' },
    { label: 'Avg. Utilization', value: '78%', change: '+5% vs 30-day avg', tone: 'purple' },
  ],
  assets: [
    { code: 'EQ-TC02', name: 'Potain Tower Crane 12T', type: 'Lifting', project: 'Bole Commercial Tower', status: 'Operating', operator: 'Abebe Kassa', hoursToday: '7.5 hrs', nextService: '2027-01-08', condition: 'Good' },
    { code: 'EQ-EX14', name: 'CAT 320D Excavator', type: 'Earthmoving', project: 'Adama Logistics Hub', status: 'Operating', operator: 'Getachew Hailu', hoursToday: '8.0 hrs', nextService: '2026-12-28', condition: 'Good' },
    { code: 'EQ-MX07', name: 'Schwing Transit Mixer 8m3', type: 'Concrete', project: 'Bole Commercial Tower', status: 'Operating', operator: 'Bereket Tesfa', hoursToday: '6.5 hrs', nextService: '2027-01-03', condition: 'Fair' },
    { code: 'EQ-CP04', name: 'Putzmeister Concrete Pump', type: 'Concrete', project: 'Kazanchis Civic Annex', status: 'Maintenance', operator: 'Unassigned', hoursToday: '0.0 hrs', nextService: '2026-12-21', condition: 'Fair' },
    { code: 'EQ-LD09', name: 'Volvo L90H Wheel Loader', type: 'Earthmoving', project: 'Akaki Water Reservoir', status: 'Operating', operator: 'Tadesse Worku', hoursToday: '7.0 hrs', nextService: '2027-01-14', condition: 'Good' },
    { code: 'EQ-GN11', name: 'Cummins 250kVA Generator', type: 'Power', project: 'Airport Cargo Apron', status: 'Operating', operator: 'Mulugeta Assefa', hoursToday: '9.5 hrs', nextService: '2026-12-30', condition: 'Good' },
    { code: 'EQ-RL03', name: 'Bomag Vibratory Roller', type: 'Compaction', project: 'Airport Cargo Apron', status: 'Maintenance', operator: 'Unassigned', hoursToday: '0.0 hrs', nextService: '2026-12-22', condition: 'Poor' },
    { code: 'EQ-FL06', name: 'JCB 3CX Telehandler', type: 'Material Handling', project: 'Summit Medical Center', status: 'Operating', operator: 'Kifle Lemma', hoursToday: '6.0 hrs', nextService: '2027-01-19', condition: 'Good' },
  ],
}

export const safetyHseData = {
  kpis: [
    { label: 'Safety Score', value: '94%', change: '+2% vs last month', tone: 'green' },
    { label: 'LTI-Free Days', value: '127', change: 'Target milestone: 150 days', tone: 'blue' },
    { label: 'Open Incidents', value: '2', change: 'Under active review', tone: 'amber' },
    { label: 'Permit Alerts', value: '1', change: 'Hot-work permit expiring', tone: 'red' },
    { label: 'PPE Compliance', value: '91%', change: '842 workers audited', tone: 'purple' },
  ],
  ppeBySite: [
    { site: 'Skyline Towers Phase 1', compliance: 96 },
    { site: 'Metro City Mall', compliance: 92 },
    { site: 'Highway Extension', compliance: 88 },
    { site: 'Green Meadows Villas', compliance: 85 },
    { site: 'Tech Park Tower B', compliance: 84 },
  ],
  toolboxTalks: [
    { topic: 'Working at Heights Safety', date: '2026-12-20', attendees: 42 },
    { topic: 'Fire Prevention', date: '2026-12-19', attendees: 36 },
    { topic: 'Electrical Safety', date: '2026-12-18', attendees: 28 },
    { topic: 'PPE Usage', date: '2026-12-17', attendees: 51 },
  ],
  logs: {
    Incidents: [
      { id: 'INC-314', date: '2026-12-20', type: 'Near Miss', project: 'Skyline Towers Phase 1', description: 'Unsecured scaffold toe-board spotted at Level 8 perimeter', severity: 'High', status: 'investigating' },
      { id: 'INC-313', date: '2026-12-19', type: 'First Aid', project: 'Metro City Mall', description: 'Minor hand laceration while handling rebar stirrups', severity: 'Medium', status: 'open' },
      { id: 'INC-312', date: '2026-12-17', type: 'Observation', project: 'Highway Extension', description: 'Missing high-visibility vests near asphalt paver zone', severity: 'Low', status: 'resolved' },
      { id: 'INC-311', date: '2026-12-15', type: 'Property Damage', project: 'Tech Park Tower B', description: 'Temporary site fence panel clipped by reversing tipper', severity: 'Medium', status: 'investigating' },
      { id: 'INC-310', date: '2026-12-12', type: 'Near Miss', project: 'Green Meadows Villas', description: 'Loose crane rigging hook latch identified pre-lift', severity: 'High', status: 'resolved' },
      { id: 'INC-309', date: '2026-12-08', type: 'Observation', project: 'Skyline Towers Phase 1', description: 'Portable grinder guard misalignment corrected on spot', severity: 'Low', status: 'closed' },
    ],
    Permits: [
      { id: 'PTW-804', date: '2026-12-20', workType: 'Hot Work', project: 'Skyline Towers Phase 1', zone: 'Level 9 Column Splice', validUntil: '2026-12-20 18:00', status: 'active' },
      { id: 'PTW-803', date: '2026-12-20', workType: 'Working at Height', project: 'Metro City Mall', zone: 'Atrium Roof Truss', validUntil: '2026-12-21 17:00', status: 'active' },
      { id: 'PTW-802', date: '2026-12-19', workType: 'Confined Space', project: 'Highway Extension', zone: 'Stormwater Culvert B', validUntil: '2026-12-19 16:30', status: 'expired' },
      { id: 'PTW-801', date: '2026-12-18', workType: 'Excavation', project: 'Green Meadows Villas', zone: 'Utility Trench Sector 3', validUntil: '2026-12-18 18:00', status: 'closed' },
    ],
    Training: [
      { id: 'TRN-146', date: '2026-12-19', topic: 'Working at Heights Rescue Drill', project: 'Skyline Towers Phase 1', trainer: 'R. Deshmukh', attendees: 24, status: 'completed' },
      { id: 'TRN-145', date: '2026-12-17', topic: 'Fire Extinguisher & Evacuation', project: 'Metro City Mall', trainer: 'A. Kulkarni', attendees: 38, status: 'completed' },
      { id: 'TRN-144', date: '2026-12-14', topic: 'Lockout / Tagout Electrical Safety', project: 'Tech Park Tower B', trainer: 'S. Nair', attendees: 19, status: 'completed' },
      { id: 'TRN-143', date: '2026-12-22', topic: 'Heavy Equipment Spotter Refresher', project: 'Highway Extension', trainer: 'M. Verma', attendees: 16, status: 'in progress' },
    ],
  },
}

export const documentsData = {
  categories: [
    { name: 'Structural Drawings', count: 48 },
    { name: 'Method Statements', count: 23 },
    { name: 'Material Test Certs', count: 31 },
    { name: 'HSE & Permits', count: 19 },
    { name: 'Contracts & BOQ', count: 14 },
  ],
  recentActivity: [
    { action: 'Updated v3.2', doc: 'Bole Tower Level 5 Rebar Schedule.pdf', time: '35m ago' },
    { action: 'Approved', doc: 'OPC 42.5 Cement Cube Test 28-Day.pdf', time: '3h ago' },
    { action: 'Uploaded', doc: 'Crane Lifting Plan TC-02 RevB.pdf', time: '1d ago' },
  ],
  documents: [
    { id: 'doc-1', name: 'Bole Tower Level 5 Rebar Schedule.pdf', project: 'Bole Commercial Tower', version: 'v3.2', status: 'Approved', modified: '2026-12-20', category: 'Structural Drawings' },
    { id: 'doc-2', name: 'OPC 42.5 Cement Cube Test 28-Day.pdf', project: 'Bole Commercial Tower', version: 'v1.0', status: 'Approved', modified: '2026-12-19', category: 'Material Test Certs' },
    { id: 'doc-3', name: 'Crane Lifting Plan TC-02 RevB.pdf', project: 'Bole Commercial Tower', version: 'v2.1', status: 'Approved', modified: '2026-12-18', category: 'HSE & Permits' },
    { id: 'doc-4', name: 'Kazanchis Facade Curtain Wall Spec.pdf', project: 'Kazanchis Civic Annex', version: 'v4.0', status: 'Approved', modified: '2026-12-17', category: 'Structural Drawings' },
    { id: 'doc-5', name: 'Adama Warehouse Slab Pour Method.pdf', project: 'Adama Logistics Hub', version: 'v1.3', status: 'Pending', modified: '2026-12-16', category: 'Method Statements' },
    { id: 'doc-6', name: 'Akaki Reservoir Waterproofing Cert.pdf', project: 'Akaki Water Reservoir', version: 'v2.0', status: 'Approved', modified: '2026-12-15', category: 'Material Test Certs' },
    { id: 'doc-7', name: 'Apron Sub-base Compaction Lab Report.pdf', project: 'Airport Cargo Apron', version: 'v1.1', status: 'Approved', modified: '2026-12-14', category: 'Material Test Certs' },
    { id: 'doc-8', name: 'Summit Medical HVAC As-Built R1.pdf', project: 'Summit Medical Center', version: 'v1.4', status: 'Approved', modified: '2026-12-12', category: 'Structural Drawings' },
    { id: 'doc-9', name: 'Hot Work Safety Procedure 2026.pdf', project: 'All Sites', version: 'v3.0', status: 'Expired', modified: '2026-12-09', category: 'HSE & Permits' },
    { id: 'doc-10', name: 'Rebar 16mm Mill Test Certificate.pdf', project: 'Bole Commercial Tower', version: 'v1.0', status: 'Approved', modified: '2026-12-08', category: 'Material Test Certs' },
    { id: 'doc-11', name: 'BOQ Variation Order #07 Signed.xlsx', project: 'Kazanchis Civic Annex', version: 'v2.0', status: 'Approved', modified: '2026-12-06', category: 'Contracts & BOQ' },
    { id: 'doc-12', name: 'Site Environmental Compliance Audit.pdf', project: 'Adama Logistics Hub', version: 'v1.2', status: 'Expired', modified: '2026-12-02', category: 'HSE & Permits' },
  ],
}

export const reportsData = {
  kpis: [
    { label: 'Scheduled Reports', value: '14', change: 'Weekly & monthly packs', tone: 'blue' },
    { label: 'Generated This Month', value: '38', change: '+9 vs last month', tone: 'green' },
    { label: 'Export Downloads', value: '112', change: 'CSV & PDF summaries', tone: 'purple' },
  ],
  reports: [
    { id: 'RPT-401', name: 'Monthly Material Consumption & Variance', module: 'Materials', period: 'Dec 2026', owner: 'Sara Tadesse', generated: '2026-12-20', status: 'Ready' },
    { id: 'RPT-402', name: 'Executive Portfolio Cost & Margin Summary', module: 'Job Costing', period: 'Q4 2026', owner: 'Dawit Mekonnen', generated: '2026-12-19', status: 'Ready' },
    { id: 'RPT-403', name: 'Pending & Approved RA Billing Ledger', module: 'BOQ & Billing', period: 'Dec 2026', owner: 'Hanna Girma', generated: '2026-12-18', status: 'Ready' },
    { id: 'RPT-404', name: 'Site Equipment Utilization & Downtime Log', module: 'Equipment', period: 'Dec 2026', owner: 'Samuel Tesfaye', generated: '2026-12-17', status: 'Ready' },
    { id: 'RPT-405', name: 'HSE Incident & PPE Compliance Digest', module: 'Safety & HSE', period: 'W51 2026', owner: 'Meron Alemu', generated: '2026-12-16', status: 'Generating' },
    { id: 'RPT-406', name: 'Low Stock Replenishment Forecast', module: 'Materials', period: 'Jan 2027', owner: 'Sara Tadesse', generated: '2026-12-15', status: 'Ready' },
  ],
}

export interface Medicine {
  id: string;
  name: string;
  generic: string;
  form: string;
  tempMin: number;
  tempMax: number;
  humidityMax: number;
  expiryDate: string;
  expiryDaysLeft: number;
  batch: string;
  manufacturer: string;
  storageNote: string;
  icon: 'vial' | 'syringe' | 'capsule' | 'ampoule';
}

export const MEDICINES: Medicine[] = [
  {
    id: 'insulin',
    name: 'Insulin Glargine',
    generic: 'Long-acting human insulin analogue',
    form: 'Injection · 100 IU/mL',
    tempMin: 2,
    tempMax: 8,
    humidityMax: 65,
    expiryDate: '2027-08-14',
    expiryDaysLeft: 600,
    batch: 'INS-24-0881',
    manufacturer: 'Sanofi BioSupply',
    storageNote: 'Do not freeze. Keep in original carton to protect from light.',
    icon: 'vial',
  },
  {
    id: 'mrna-vaccine',
    name: 'mRNA Vaccine BNT-CoV',
    generic: 'SARS-CoV-2 mRNA vaccine, frozen suspension',
    form: 'Multi-dose vial · frozen',
    tempMin: -90,
    tempMax: -60,
    humidityMax: 40,
    expiryDate: '2026-04-30',
    expiryDaysLeft: 129,
    batch: 'VAX-25-0117',
    manufacturer: 'ColdBio Pharma',
    storageNote: 'Ultra-cold chain. Unopened vials must stay frozen.',
    icon: 'syringe',
  },
  {
    id: 'amoxicillin',
    name: 'Amoxicillin Trihydrate',
    generic: 'Broad-spectrum penicillin antibiotic',
    form: 'Capsules · 500 mg',
    tempMin: 15,
    tempMax: 25,
    humidityMax: 60,
    expiryDate: '2026-02-11',
    expiryDaysLeft: 51,
    batch: 'AMX-25-0339',
    manufacturer: 'Cipla MedStore',
    storageNote: 'Store in a dry place. Discard if damp or discoloured.',
    icon: 'capsule',
  },
  {
    id: 'rabies',
    name: 'Rabies Vaccine (HDCV)',
    generic: 'Human diploid cell vaccine, inactivated',
    form: 'Lyophilised vial + diluent',
    tempMin: 2,
    tempMax: 8,
    humidityMax: 50,
    expiryDate: '2026-01-19',
    expiryDaysLeft: 28,
    batch: 'RAB-24-0745',
    manufacturer: 'Serum Institute',
    storageNote: 'Near expiry — FEFO dispatch recommended within 28 days.',
    icon: 'ampoule',
  },
];

export const COMPETITORS = [
  { name: 'Tempmate', cost: '₹3,900+ / logger', cloud: 'Cloud dependent', tamper: 'No tamper alert', audit: 'USB / app download' },
  { name: 'LogTag', cost: '₹4,500+ / logger', cloud: 'Cloud dependent', tamper: 'No tamper alert', audit: 'USB dock required' },
  { name: 'Zebra Technologies', cost: '₹12,000+ / unit', cloud: 'Cloud dependent', tamper: 'Partial', audit: 'Enterprise suite' },
  { name: 'Sensitech', cost: '₹9,000+ / logger', cloud: 'Cloud dependent', tamper: 'No tamper alert', audit: 'Cloud portal' },
  { name: 'Elitech', cost: '₹2,800+ / logger', cloud: 'Local display only', tamper: 'No tamper alert', audit: 'USB download' },
  { name: 'ColdChain Guard (ours)', cost: '₹2,400–3,100 / unit', cloud: 'Zero cloud needed', tamper: 'Real-time tamper alert', audit: 'NFC / BLE tap-to-audit', ours: true },
];

export const BUDGET = [
  { item: 'ESP32-S3 Development Board', cost: 450, note: 'Dual-core SoC with BLE 5 + onboard crypto' },
  { item: 'SHT31 Temperature & Humidity Sensor', cost: 350, note: '±0.3 °C accuracy, I²C interface' },
  { item: 'PN532 NFC / BLE Module', cost: 350, note: 'Tap-to-audit tag reading up to 5 cm' },
  { item: 'Li-Po Battery + TP4056 Charger', cost: 350, note: '~10 days portable runtime per charge' },
  { item: '3D-Printed Acrylic Enclosure', cost: 400, note: 'Rugged, tamper-sealed housing' },
  { item: 'Wires, LEDs, Buzzer & Misc.', cost: 200, note: 'High-visibility LED + piezo buzzer' },
];

export const PIPELINE_STEPS = [
  {
    n: '01',
    title: 'Sense',
    body: 'The SHT31 sensor samples temperature and humidity every second with ±0.3 °C accuracy — no cloud, no subscription.',
  },
  {
    n: '02',
    title: 'Decide',
    body: 'Onboard dual-threshold logic compares every reading against the medicine’s allowed range, computed locally on the ESP32-S3.',
  },
  {
    n: '03',
    title: 'Alert',
    body: 'Cross the limit and the unit reacts instantly on-site: a piercing buzzer, a high-visibility flashing LED — no network required.',
  },
  {
    n: '04',
    title: 'Log',
    body: 'Every exposure event is timestamped and written to the onboard microSD card, building an audit trail that survives power loss.',
  },
  {
    n: '05',
    title: 'Audit',
    body: 'Anyone with a phone or NFC reader can tap the box and pull the full thermal history and medicine identity — offline, in seconds.',
  },
];

export const JOURNEY = [
  {
    phase: 'Storage',
    place: 'Rural pharmacy cold room',
    detail: 'Unit sits inside the medicine crate, logging ambient conditions around the clock. Green LED means the chain is intact.',
  },
  {
    phase: 'Transit',
    place: 'Non-AC delivery vehicle, 6 hr route',
    detail: 'Ice packs degrade mid-route; the temperature climbs. The buzzer sounds at 8.1 °C, the driver is alerted and re-packs before spoilage.',
  },
  {
    phase: 'Delivery',
    place: 'Clinic handover',
    detail: 'The nurse taps the NFC tag: medicine name, safe temperature range and expiry date appear instantly — along with the full trip log.',
  },
];

export const TEAM = [
  { name: 'Kanish Madhava A.Y', role: 'Team Leader · Cyber', id: 'SEC25SC179' },
  { name: 'Shemanth Raj K', role: 'Member · Cyber', id: 'SEC25SC185' },
  { name: 'Dhanya R', role: 'Member · ECE', id: 'SEC25EC040' },
];

export const SDGS = [
  { n: 3, title: 'Good Health & Well-being', color: '#4c9f38' },
  { n: 9, title: 'Industry, Innovation & Infrastructure', color: '#fd6925' },
  { n: 12, title: 'Responsible Consumption & Production', color: '#c5192d' },
];

export const TICKER_ITEMS = [
  'TEMP 8.1 °C — LIMIT CROSSED · BUZZER ACTIVE',
  'TAMPER EVENT — SEAL 2 OPENED 14:32',
  'NFC AUDIT · INSULIN GLARGINE · BATCH INS-24-0881',
  'HUMIDITY 71% — ABOVE 65% THRESHOLD',
  'THERMAL LOG WRITTEN → microSD /exposure.csv',
  'EXPIRY WATCH · RABIES VACCINE EXPIRES IN 28 DAYS',
  'BLE HEARTBEAT 0x2A6E · EVERY 30 s',
  'BATTERY 84% · EST. 8 DAYS REMAINING',
];

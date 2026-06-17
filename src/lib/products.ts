export type Product = {
  id: string
  name: string
  category: 'ev-scooty' | 'e-rickshaw' | 'inverter' | 'solar' | 'custom'
  voltage: string
  capacity: string
  range?: string
  warranty: string
  features: string[]
  badge?: string
}

export const products: Product[] = [
  {
    id: 'ev-60v-15ah',
    name: 'EV Scooty Battery 60V 15Ah',
    category: 'ev-scooty',
    voltage: '60V',
    capacity: '15Ah',
    range: '60 km',
    warranty: '3 Years',
    features: ['A+ Grade LiFePO4 Cells', 'Inbuilt Smart BMS', 'Long Life & Rapid Charging', 'Lightweight Design'],
    badge: 'Popular'
  },
  {
    id: 'ev-48v-30ah',
    name: 'EV Scooty Battery 48V 30Ah',
    category: 'ev-scooty',
    voltage: '48V',
    capacity: '30Ah',
    range: '80 km',
    warranty: '3 Years',
    features: ['A+ Grade LiFePO4 Cells', 'Inbuilt Smart BMS', 'Fast Charging', 'Tested & Trusted Quality'],
  },
  {
    id: 'ev-60v-30ah',
    name: 'EV Scooty Battery 60V 30Ah',
    category: 'ev-scooty',
    voltage: '60V',
    capacity: '30Ah',
    range: '100 km',
    warranty: '3 Years',
    features: ['A+ Grade LiFePO4 Cells', 'Inbuilt Smart BMS', 'Long Life & Rapid Charging', 'Premium A+ Grade Cells'],
    badge: 'Best Seller'
  },
  {
    id: 'ev-72v-30ah',
    name: 'EV Scooty Battery 72V 30Ah',
    category: 'ev-scooty',
    voltage: '72V',
    capacity: '30Ah',
    range: '120 km',
    warranty: '3 Years',
    features: ['A+ Grade LiFePO4 Cells', 'Inbuilt Smart BMS', 'Maximum Range', 'High Performance Output'],
    badge: 'Max Power'
  },
  {
    id: 'rickshaw-51v-100ah',
    name: 'E-Rickshaw Battery 51V 100Ah',
    category: 'e-rickshaw',
    voltage: '51V',
    capacity: '100Ah',
    warranty: '3 Years',
    features: ['Heavy Duty Performance', 'Smart BMS Protection', 'High Power Output', 'Shock-Proof Body', 'Mold Resistant Housing', 'Extra Long Life Cycle'],
    badge: 'Heavy Duty'
  },
  {
    id: 'inverter-12v',
    name: 'Home Inverter Battery 12V',
    category: 'inverter',
    voltage: '12V',
    capacity: '100Ah',
    warranty: '5 Years',
    features: ['Long Backup Performance', 'Fast Charging', 'A+ Grade Cells', 'Maintenance Free'],
  },
  {
    id: 'inverter-24v',
    name: 'Home Inverter Battery 24V',
    category: 'inverter',
    voltage: '24V',
    capacity: '100Ah',
    warranty: '5 Years',
    features: ['Long Backup Performance', 'Fast Charging', 'A+ Grade Cells', 'Maintenance Free'],
  },
  {
    id: 'inverter-48v',
    name: 'Home Inverter Battery 48V',
    category: 'inverter',
    voltage: '48V',
    capacity: '100Ah',
    warranty: '5 Years',
    features: ['Long Backup Performance', 'Fast Charging', 'A+ Grade Cells', 'Maintenance Free'],
    badge: 'Most Powerful'
  },
  {
    id: 'solar-lifepo4',
    name: 'Solar Storage Battery',
    category: 'solar',
    voltage: '12V–48V',
    capacity: 'Custom',
    warranty: '3 Years',
    features: ['LiFePO4 Chemistry', 'Deep Cycle Performance', 'Solar Compatible', 'Long Life Cycles'],
  },
  {
    id: 'custom-pack',
    name: 'Custom Battery Pack',
    category: 'custom',
    voltage: 'Custom',
    capacity: 'Custom',
    warranty: '3 Years',
    features: ['Assembled on Order', 'Any Voltage/Capacity', 'BMS Included', 'Bulk Orders Welcome'],
    badge: 'Made to Order'
  },
]

export type Service = {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string; // Feather icon name
};

export type Product = {
  id: string;
  title: string;
  category: string;
  image: string;
  tagline: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  category: 'Windows' | 'Doors' | 'Glass Work' | 'Aluminium' | 'Interior';
  image: string;
};

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Aluminium Windows',
    description: 'Durable, sleek aluminium windows built for lasting performance.',
    image:
      'https://images.pexels.com/photos/9729590/pexels-photo-9729590.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    icon: 'square',
  },
  {
    id: 's2',
    title: 'Aluminium Doors',
    description: 'Modern aluminium doors with premium finishes and secure locking.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    icon: 'log-in',
  },
  {
    id: 's3',
    title: 'UPVC Windows & Doors',
    description: 'Weather-resistant UPVC systems with superior insulation.',
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    icon: 'grid',
  },
  {
    id: 's4',
    title: 'Sliding Windows',
    description: 'Smooth-glide sliding windows tailored to your space.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    icon: 'move',
  },
  {
    id: 's5',
    title: 'Sliding Doors',
    description: 'Wide-panel sliding doors for seamless indoor–outdoor flow.',
    image:
      'https://images.unsplash.com/photo-1724582586529-62622e50c0b3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwxfHxzbGlkaW5nJTIwZ2xhc3MlMjBkb29yJTIwbGl2aW5nJTIwcm9vbXxlbnwwfHx8fDE3ODY5OTYzNTl8MA&ixlib=rb-4.1.0&q=85',
    icon: 'arrow-right',
  },
  {
    id: 's6',
    title: 'Glass Doors',
    description: 'Elegant frameless and framed glass door installations.',
    image:
      'https://images.pexels.com/photos/8089164/pexels-photo-8089164.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    icon: 'maximize',
  },
  {
    id: 's7',
    title: 'Glass Windows',
    description: 'Toughened glass windows engineered for safety and clarity.',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    icon: 'square',
  },
  {
    id: 's8',
    title: 'Aluminium Partition',
    description: 'Clean-line aluminium partitions to divide any space.',
    image:
      'https://images.pexels.com/photos/5483051/pexels-photo-5483051.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    icon: 'columns',
  },
  {
    id: 's9',
    title: 'Office Partitions',
    description: 'Modern office partitions that balance privacy and light.',
    image:
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
    icon: 'briefcase',
  },
  {
    id: 's10',
    title: 'Interior Work',
    description: 'Full-scope interior work with a signature premium finish.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    icon: 'home',
  },
  {
    id: 's11',
    title: 'Modular Interior Solutions',
    description: 'Bespoke modular solutions crafted to your lifestyle.',
    image:
      'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1200&q=80',
    icon: 'layers',
  },
  {
    id: 's12',
    title: 'Balcony Enclosures',
    description: 'Weather-tight balcony enclosures with panoramic views.',
    image:
      'https://images.pexels.com/photos/25287759/pexels-photo-25287759.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    icon: 'sun',
  },
  {
    id: 's13',
    title: 'Shower Glass Doors',
    description: 'Frameless shower enclosures with premium glass.',
    image:
      'https://images.pexels.com/photos/8089164/pexels-photo-8089164.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    icon: 'droplet',
  },
  {
    id: 's14',
    title: 'Custom Designs',
    description: 'Custom window & door designs, engineered to your brief.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    icon: 'edit-3',
  },
  {
    id: 's15',
    title: 'Repair & Installation',
    description: 'Reliable repair and installation with quick turnaround.',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    icon: 'tool',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Aluminium Windows',
    category: 'Windows',
    tagline: 'Slim profiles · Premium finish',
    image:
      'https://images.pexels.com/photos/9729590/pexels-photo-9729590.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    id: 'p2',
    title: 'Aluminium Doors',
    category: 'Doors',
    tagline: 'Secure · Modern',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p3',
    title: 'Sliding Windows',
    category: 'Windows',
    tagline: 'Smooth glide · Space saving',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p4',
    title: 'Sliding Doors',
    category: 'Doors',
    tagline: 'Wide panels · Indoor–outdoor',
    image:
      'https://images.unsplash.com/photo-1724582586529-62622e50c0b3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwxfHxzbGlkaW5nJTIwZ2xhc3MlMjBkb29yJTIwbGl2aW5nJTIwcm9vbXxlbnwwfHx8fDE3ODY5OTYzNTl8MA&ixlib=rb-4.1.0&q=85',
  },
  {
    id: 'p5',
    title: 'UPVC Windows',
    category: 'Windows',
    tagline: 'Weather-tight · Insulated',
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p6',
    title: 'UPVC Doors',
    category: 'Doors',
    tagline: 'Durable · Low maintenance',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p7',
    title: 'Glass Doors',
    category: 'Glass',
    tagline: 'Frameless · Elegant',
    image:
      'https://images.pexels.com/photos/8089164/pexels-photo-8089164.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    id: 'p8',
    title: 'Glass Windows',
    category: 'Glass',
    tagline: 'Toughened · Crystal clear',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p9',
    title: 'Aluminium Partitions',
    category: 'Partitions',
    tagline: 'Modern · Modular',
    image:
      'https://images.pexels.com/photos/5483051/pexels-photo-5483051.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
];

export const GALLERY: GalleryItem[] = [
  { id: 'g1', title: 'Sliding Glass Living', category: 'Glass Work', image: 'https://images.unsplash.com/photo-1724582586529-62622e50c0b3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwxfHxzbGlkaW5nJTIwZ2xhc3MlMjBkb29yJTIwbGl2aW5nJTIwcm9vbXxlbnwwfHx8fDE3ODY5OTYzNTl8MA&ixlib=rb-4.1.0&q=85' },
  { id: 'g2', title: 'Aluminium Facade', category: 'Aluminium', image: 'https://images.pexels.com/photos/9729590/pexels-photo-9729590.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  { id: 'g3', title: 'Office Glass Partitions', category: 'Glass Work', image: 'https://images.pexels.com/photos/5483051/pexels-photo-5483051.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  { id: 'g4', title: 'Shower Enclosure', category: 'Glass Work', image: 'https://images.pexels.com/photos/8089164/pexels-photo-8089164.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  { id: 'g5', title: 'Balcony Enclosure', category: 'Aluminium', image: 'https://images.pexels.com/photos/25287759/pexels-photo-25287759.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  { id: 'g6', title: 'Modern Sliding Window', category: 'Windows', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80' },
  { id: 'g7', title: 'UPVC Casement', category: 'Windows', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80' },
  { id: 'g8', title: 'Entry Door Install', category: 'Doors', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80' },
  { id: 'g9', title: 'Living Room Interior', category: 'Interior', image: 'https://images.unsplash.com/photo-1724582586458-a51791349977?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwyfHxzbGlkaW5nJTIwZ2xhc3MlMjBkb29yJTIwbGl2aW5nJTIwcm9vbXxlbnwwfHx8fDE3ODY5OTYzNTl8MA&ixlib=rb-4.1.0&q=85' },
  { id: 'g10', title: 'Modular Interior', category: 'Interior', image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1200&q=80' },
  { id: 'g11', title: 'Office Interior', category: 'Interior', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80' },
  { id: 'g12', title: 'Aluminium Sliding Door', category: 'Doors', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80' },
];

export const GALLERY_CATEGORIES = ['All', 'Windows', 'Doors', 'Glass Work', 'Aluminium', 'Interior'] as const;

export const TRUST_BADGES = [
  { icon: 'award', label: 'Quality Products' },
  { icon: 'tool', label: 'Professional Installation' },
  { icon: 'edit-3', label: 'Custom Designs' },
  { icon: 'tag', label: 'Affordable Pricing' },
  { icon: 'clock', label: 'On-Time Service' },
];

export const WHY_CHOOSE_US = [
  { icon: 'star', title: 'Premium Quality Materials', desc: 'Only certified aluminium, UPVC and toughened glass sourced from top brands.' },
  { icon: 'users', title: 'Experienced Team', desc: 'A skilled crew that measures, fabricates and installs with precision.' },
  { icon: 'edit-3', title: 'Customised Solutions', desc: 'Every design is tailored to your space, style and budget.' },
  { icon: 'tag', title: 'Competitive Prices', desc: 'Transparent quotes with no hidden charges.' },
  { icon: 'tool', title: 'Professional Installation', desc: 'Clean, damage-free installation with tested quality checks.' },
  { icon: 'heart', title: 'Customer Satisfaction', desc: 'Trusted by hundreds of homes and businesses.' },
];

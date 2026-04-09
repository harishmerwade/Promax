export interface Product {
  id: string;
  name: string;
  code: string;
  image: string;
  features: string[];
  description: string;
  color: string;
  category: string;
  isNew?: boolean;
  specs?: {
    [key: string]: string;
  };
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 'executive',
    name: 'Executive Chairs',
    description: 'Premium seating for leadership, combining authority with ultimate comfort.',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'workstation',
    name: 'Workstation Chairs',
    description: 'Ergonomic excellence for high-productivity environments.',
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'lounge',
    name: 'Lounge & Soft Seating',
    description: 'Elegant comfort for reception and collaborative spaces.',
    image: 'https://images.unsplash.com/photo-1505797149-43b0076649d6?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'cafeteria',
    name: 'Cafeteria & Dining',
    description: 'Modern, durable, and stylish seating for social hubs.',
    image: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'training',
    name: 'Training & Education',
    description: 'Functional seating with writing flaps for learning environments.',
    image: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=1000&auto=format&fit=crop',
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'aero-luxe',
    name: 'AERO-LUXE',
    code: 'PX-900',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1000&auto=format&fit=crop',
    features: ['Dynamic Lumbar Support', 'Breathable Mesh', '4D Armrests'],
    description: 'The pinnacle of ergonomic engineering, designed for the modern executive.',
    color: 'Deep Forest',
    category: 'executive',
    isNew: true,
    specs: {
      'Base': 'Aluminum Die-Cast',
      'Mechanism': 'Synchro-Tilt',
      'Upholstery': 'Premium Mesh',
      'Warranty': '12 Years'
    }
  },
  {
    id: 'velvet-touch',
    name: 'VELVET-TOUCH',
    code: 'PX-750',
    image: 'https://images.unsplash.com/photo-1505797149-43b0076649d6?q=80&w=1000&auto=format&fit=crop',
    features: ['Soft-Touch Silicon Finish', 'Memory Foam Cushion', 'Silent Glide Casters'],
    description: 'Unparalleled comfort with a matte velvet finish that feels as good as it looks.',
    color: 'Muted Slate',
    category: 'lounge',
    specs: {
      'Base': 'Nylon Reinforced',
      'Mechanism': 'Weight-Sensitive',
      'Upholstery': 'Silicon Velvet',
      'Warranty': '8 Years'
    }
  },
  {
    id: 'zenith-pro',
    name: 'ZENITH-PRO',
    code: 'PX-1200',
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=1000&auto=format&fit=crop',
    features: ['Adaptive Headrest', 'Synchronized Tilt Mechanism', 'Premium Aluminum Base'],
    description: 'A masterpiece of professional design, blending reliability with timeless elegance.',
    color: 'Obsidian Matte',
    category: 'workstation',
    isNew: true,
    specs: {
      'Base': 'Polished Aluminum',
      'Mechanism': 'Multi-Lock Synchro',
      'Upholstery': 'High-Density Foam',
      'Warranty': '10 Years'
    }
  },
  {
    id: 'nova-task',
    name: 'NOVA-TASK',
    code: 'PX-500',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?q=80&w=1000&auto=format&fit=crop',
    features: ['Auto-Weight Tension', 'Breathable Back', 'Adjustable Height'],
    description: 'Sleek and functional, the Nova-Task is perfect for dynamic office environments.',
    color: 'Cloud Grey',
    category: 'workstation',
    isNew: true,
    specs: {
      'Base': 'Nylon',
      'Mechanism': 'Auto-Tension',
      'Upholstery': 'Fabric',
      'Warranty': '5 Years'
    }
  },
  {
    id: 'orbit-lounge',
    name: 'ORBIT-LOUNGE',
    code: 'PX-300',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=1000&auto=format&fit=crop',
    features: ['360 Swivel', 'Sculpted Form', 'Premium Fabric'],
    description: 'A statement piece for any reception or breakout area.',
    color: 'Terracotta',
    category: 'lounge',
    isNew: true,
    specs: {
      'Base': 'Steel Disc',
      'Mechanism': 'Swivel',
      'Upholstery': 'Wool Blend',
      'Warranty': '5 Years'
    }
  }
];

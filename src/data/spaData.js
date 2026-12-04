import guestWoman1 from '../assets/avatars/guest-woman-1.jpg';
import guestMan1 from '../assets/avatars/guest-man-1.jpg';
import guestMan2 from '../assets/avatars/guest-man-2.jpg';

export const treatments = [
  {
    id: 'deep-tissue',
    category: 'Massages',
    name: 'Balinese Deep Tissue',
    description: 'Acupressure and warm botanical oils to release tension.',
    duration: '75 min',
    price: '₹4,500',
    popular: true,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
    benefits: ['Muscle relief', 'Lymphatic flow']
  },
  {
    id: 'hot-stone',
    category: 'Massages',
    name: 'Himalayan Hot Stone',
    description: 'Warm volcanic stones infused with lavender oil.',
    duration: '90 min',
    price: '₹5,500',
    popular: true,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=80',
    benefits: ['Deep relaxation', 'Better sleep']
  },
  {
    id: 'radiance-facial',
    category: 'Facial & Glow',
    name: 'Rose Quartz Facial',
    description: 'Hyaluronic serums and cooling crystal gua sha sculpting.',
    duration: '60 min',
    price: '₹3,800',
    popular: false,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
    benefits: ['Lifts contours', 'Luminous glow']
  },
  {
    id: 'hydro-vitality',
    category: 'Hydrotherapy',
    name: 'Mineral Thermal Soak',
    description: 'Magnesium mineral bath with eucalyptus and sea salts.',
    duration: '45 min',
    price: '₹2,800',
    popular: false,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    benefits: ['Skin detox', 'Joint soothing']
  },
  {
    id: 'ayurvedic-abhyanga',
    category: 'Holistic Rituals',
    name: 'Ayurvedic Shirodhara',
    description: 'Warm herbal oil therapy for deep mental stillness.',
    duration: '105 min',
    price: '₹6,500',
    popular: true,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80',
    benefits: ['Mental calm', 'Stress relief']
  },
  {
    id: 'aromatherapy-cocoon',
    category: 'Holistic Rituals',
    name: 'Botanical Clay Cocoon',
    description: 'Green tea clay wrap with soothing scalp massage.',
    duration: '60 min',
    price: '₹4,200',
    popular: false,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80',
    benefits: ['Purifies skin', 'Silky finish']
  }
];

export const packages = [
  {
    id: 'solitude-escape',
    name: 'The Solitude Escape',
    tagline: 'Half-day retreat to stillness',
    duration: '3.5 Hours',
    price: '₹9,500',
    features: [
      'Organic herbal tea welcome',
      '75-min Balinese Deep Tissue',
      'Rose Quartz Facial',
      'Private Mineral Thermal Bath'
    ],
    highlight: false
  },
  {
    id: 'couples-sanctuary',
    name: 'Couples Sacred Harmony',
    tagline: 'Private dual luxury suite',
    duration: '4 Hours',
    price: '₹16,500',
    features: [
      'Private cedarwood aroma sauna',
      '90-min Hot Stone Massage for two',
      'Scalp & foot reflexology',
      'Sparkling botanicals & essential oils'
    ],
    highlight: true
  },
  {
    id: 'holistic-renewal',
    name: 'Full Body Awakening',
    tagline: 'Complete mind & body detox',
    duration: '5 Hours',
    price: '₹19,500',
    features: [
      'Ayurvedic Shirodhara ritual',
      'Botanical Clay Body Cocoon',
      'Steam room & cold plunge',
      'Personal wellness consultation'
    ],
    highlight: false
  }
];

export const testimonials = [
  {
    id: "1",
    quote: "Warm sandalwood scents and deeply attentive therapists. Truly the finest spa in Mumbai.",
    author: "Vikramaditya Malhotra",
    role: "Guest",
    company: "Deep Tissue",
    rating: 5,
    avatar: guestMan2
  },
  {
    id: "2",
    quote: "Time completely slows down here. The Shirodhara ritual melted months of stress in one afternoon.",
    author: "Aarohi Deshmukh",
    role: "Guest",
    company: "Shirodhara",
    rating: 5,
    avatar: guestWoman1
  },
  {
    id: "3",
    quote: "The mineral thermal soak and herbal tea lounge left me feeling lighter and deeply rested.",
    author: "Arjun Sengupta",
    role: "Guest",
    company: "Hydrotherapy",
    rating: 5,
    avatar: guestMan1
  }
];

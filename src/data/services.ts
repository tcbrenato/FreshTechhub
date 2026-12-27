export interface Service {
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  benefits: string[];
  image: string;
}

export const services: Service[] = [
  {
    id: 'carpet-cleaning',
    name: 'Carpet Cleaning & Repair',
    description: 'Professional deep cleaning and repair services for all carpet types.',
    fullDescription: 'Our expert carpet cleaning and repair service restores your carpets to their original beauty. We use advanced cleaning technology and eco-friendly solutions to remove deep-seated dirt, stains, and allergens.',
    benefits: [
      'Deep steam cleaning that lifts dirt, stains and odors',
      'Eco-friendly cleaning solutions safe for pets and children',
      'Professional repair for tears, burns, and damage',
      'Fast drying time with industrial equipment',
      'Extends carpet life and maintains warranty'
    ],
    image: '/tapisservice.png'
  },
  {
    id: 'house-cleaning',
    name: 'House Cleaning',
    description: 'Complete residential cleaning services for a spotless home.',
    fullDescription: 'Our comprehensive house cleaning service covers every corner of your home. From kitchens and bathrooms to bedrooms and living areas, we ensure your space is spotless and fresh.',
    benefits: [
      'Thorough cleaning of all rooms and surfaces',
      'Kitchen and bathroom deep cleaning',
      'Dusting, vacuuming, and mopping',
      'Flexible scheduling to fit your lifestyle',
      'Customizable cleaning plans'
    ],
    image: '/maison.png'
  },
  {
    id: 'interior-design',
    name: 'Interior Design',
    description: 'Transform your space with professional interior design consultation.',
    fullDescription: 'Our interior design services help you create beautiful, functional spaces that reflect your style. From concept to completion, we guide you through every step of the design process.',
    benefits: [
      'Personalized design consultation',
      'Space planning and layout optimization',
      'Color scheme and material selection',
      'Furniture and decor recommendations',
      '3D visualization of your new space'
    ],
    image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'wall-washing',
    name: 'Wall Washing',
    description: 'Professional wall cleaning to restore brightness and remove marks.',
    fullDescription: 'Our wall washing service removes dirt, scuffs, and stains from your walls without damaging paint or wallpaper. Perfect for maintaining a fresh, clean appearance in your home or office.',
    benefits: [
      'Removes fingerprints, scuffs, and stains',
      'Safe for painted walls and wallpaper',
      'Brightens and refreshes room appearance',
      'Prepares walls for painting or events',
      'No streaks or residue left behind'
    ],
    image: '/mur.png'
  },
  {
    id: 'car-washing',
    name: 'Car Washing',
    description: 'Premium auto detailing and washing services for your vehicle.',
    fullDescription: 'Our professional car washing service includes exterior washing, interior detailing, and protective treatments. We treat your vehicle with care, using premium products to achieve showroom quality results.',
    benefits: [
      'Exterior hand wash and wax',
      'Interior vacuuming and detailing',
      'Wheel and tire cleaning',
      'Window and mirror polishing',
      'Protective coating options available'
    ],
    image: '/voiture.png'
  },
  {
    id: 'floor-washing',
    name: 'Floor Washing',
    description: 'Expert floor cleaning for all surface types and materials.',
    fullDescription: 'Our floor washing service is tailored to your specific flooring type, whether hardwood, tile, laminate, or vinyl. We use appropriate cleaning methods and products to clean, polish, and protect your floors.',
    benefits: [
      'Specialized cleaning for each floor type',
      'Removes dirt, grime, and buildup',
      'Polishing and sealing services',
      'Stain and scratch treatment',
      'Regular maintenance programs available'
    ],
    image: '/sol.png'
  },
  {
    id: 'pest-control',
    name: 'Pest Control',
    description: 'Professional maintenance for mice and cockroach treatment.',
    fullDescription: 'Our specialized pest control service provides a dual-action approach: immediate elimination of active infestations and long-term preventative maintenance. We focus on common urban pests like mice and cockroaches using safe and effective methods.',
    benefits: [
      'Comprehensive inspection of entry points',
      'Strategic baiting and exclusion techniques for mice',
      'Advanced gel and pheromone treatments for cockroaches',
      'Regular maintenance visits to prevent recurrence',
      'Safe application for residential and commercial spaces',
      'Expert advice on sanitation and structural prevention'
    ],
    image: '/pest1.png'
  }
];
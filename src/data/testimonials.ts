export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Homeowner',
    content: 'FreshTech Solutions transformed my home! Their attention to detail is incredible. Every corner was spotless, and the team was professional and respectful. Highly recommend!',
    rating: 5,
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Business Owner',
    content: 'We use FreshTech for our office cleaning and they never disappoint. Reliable, efficient, and always go above and beyond. Our workspace has never looked better!',
    rating: 5,
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    role: 'Property Manager',
    content: 'The carpet cleaning service was outstanding. They removed stains I thought were permanent. Fast, professional, and the results speak for themselves. Will definitely use again!',
    rating: 5,
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    id: '4',
    name: 'David Thompson',
    role: 'Homeowner',
    content: 'Exceptional service from start to finish. The team arrived on time, worked efficiently, and left my house sparkling clean. Best cleaning service in the area!',
    rating: 5,
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200'
  }
];

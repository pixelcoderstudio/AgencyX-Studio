export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  projectTag: string;
  avatar: string;
}

export const testimonials: TestimonialItem[] = [
  {
    id: 'tm-01',
    quote:
      'AgencyX transformed our fragmented startup identity into a category-defining luxury brand. Conversion climbed 42% within six weeks of launch.',
    author: 'Claire Moreau',
    role: 'Founder',
    company: 'Solis Botanicals (Demo Client)',
    projectTag: 'Brand Strategy & E-Commerce',
    avatar: 'https://images.pexels.com/photos/36439572/pexels-photo-36439572.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  },
  {
    id: 'tm-02',
    quote:
      'Rarely do you encounter a studio where editorial taste and production React engineering live at the exact same altitude. Truly effortless partnership.',
    author: 'Arjun Patel',
    role: 'Co-Founder & CEO',
    company: 'Nebula Financial (Demo Client)',
    projectTag: 'Product Design & Web',
    avatar: 'https://images.pexels.com/photos/4797690/pexels-photo-4797690.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  },
  {
    id: 'tm-03',
    quote:
      'Our hardware launch sold out its initial production run in 72 hours. The interactive spec storytelling made acoustic engineering irresistible.',
    author: 'Devon Mercer',
    role: 'VP of Product',
    company: 'Kinetix Audio (Demo Client)',
    projectTag: 'UI/UX & 3D Direction',
    avatar: 'https://images.pexels.com/photos/9322970/pexels-photo-9322970.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  },
  {
    id: 'tm-04',
    quote:
      'They understood our Parisian aesthetic immediately—no clichés, razor-sharp typography, and a lookbook experience that felt cinematic on mobile.',
    author: 'Camille Laurent',
    role: 'Creative Lead',
    company: 'Maison Noir (Demo Client)',
    projectTag: 'Creative Direction & Motion',
    avatar: 'https://images.pexels.com/photos/13079557/pexels-photo-13079557.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  },
];

export type Service = {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
  features: string[];
};

export const SERVICES: Service[] = [
  {
    id: 'basic-bath',
    name: 'Basic Bath',
    description: 'Gentle wash, blow dry, and brush-out for a clean, shiny coat.',
    duration: '45 min',
    price: 35,
    features: ['Shampoo & conditioner', 'Blow dry & brush', 'Light fragrance'],
  },
  {
    id: 'full-groom',
    name: 'Full Groom',
    description: 'Breed-standard or custom cut with bath, nails, and ear care.',
    duration: '2 hrs',
    price: 75,
    features: ['Bath & full haircut', 'Nail trim & ear cleaning', 'Paw pad tidy'],
  },
  {
    id: 'nail-trim',
    name: 'Nail Trim',
    description: 'Quick and safe trim to keep paws healthy and comfy.',
    duration: '15 min',
    price: 15,
    features: ['Clip or grind', 'Paw check', 'Treat & praise'],
  },
  {
    id: 'teeth-clean',
    name: 'Teeth Cleaning',
    description: 'Fresh breath and brighter smiles with gentle brushing.',
    duration: '20 min',
    price: 20,
    features: ['Gentle brushing', 'Enzymatic gel', 'Fresh breath finish'],
  },
];

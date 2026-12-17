export interface MerchItem {
  id: string;
  name: string;
  story: string;
  price: string;
  image: string;
  badge?: string;
  bulkPricing?: boolean;
  description?: string;
}

export const merchItems: MerchItem[] = [
  {
    id: 'rosie-book',
    name: 'Rosie the African Elephant',
    story: 'The inspiring children\'s book by Janet Kaschula',
    price: '$15',
    image: '/rosie-cover.jpg',
    badge: 'School bulk orders',
    bulkPricing: true,
    description: 'Follow Rosie on her journey through the African savanna, learning about conservation and friendship. Perfect for ages 6-12. School bulk pricing available for orders of 20+ books.',
  },
  {
    id: 'rosie-plush',
    name: 'Rosie Elephant Plush',
    story: 'Soft, cuddly companion for young conservationists',
    price: '$25',
    image: '/rosie-plush.jpg',
    description: 'Hand-crafted plush elephant made with eco-friendly materials. Each purchase supports tree planting in rural Zimbabwe.',
  },
  {
    id: 'painted-dog-plush',
    name: 'Painted Dog Plush',
    story: 'Celebrate Zimbabwe\'s endangered wildlife',
    price: '$25',
    image: '/painted-dog.jpg',
    description: 'Beautiful plush representation of the African painted dog. Supports wildlife education programs.',
  },
  {
    id: 'chipo-doll',
    name: 'Chipo Doll',
    story: 'A beautiful handcrafted doll celebrating African heritage',
    price: '$25',
    image: '/chipo-doll.jpg',
    description: 'Chipo is a handcrafted doll celebrating African heritage and culture. Each purchase supports conservation education programs in rural Zimbabwe.',
  },
];

import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Product } from './models/Product';

dotenv.config();

const sampleProducts = [
  {
    title: 'Baby Stroller',
    description: 'Lightweight and portable stroller for your little one.',
    images: ['https://via.placeholder.com/400x400/ff69b4/ffffff?text=Baby+Stroller'],
    price: 4999,
    stock: 20,
    category: 'Gear'
  },
  {
    title: 'Organic Cotton Onesie',
    description: 'Soft and comfortable onesie made from 100% organic cotton.',
    images: ['https://i.imgur.com/onesie.jpg'],
    price: 299,
    stock: 100,
    category: 'Clothing'
  },
  {
    title: 'Baby Shampoo',
    description: 'Gentle tear-free baby shampoo with natural ingredients.',
    images: ['https://i.imgur.com/shampoo.jpg'],
    price: 199,
    stock: 50,
    category: 'Bath & Skin'
  },
  {
    title: 'Baby Car Seat',
    description: 'Safe and secure car seat with 5-point harness system.',
    images: ['https://unsplash.com/photos/young-mother-putting-her-little-baby-boy-in-the-car-seat-fastening-seat-belts-46bvk6F2y8g'],
    price: 6999,
    stock: 15,
    category: 'Gear'
  },
  {
    title: 'Baby Bottle',
    description: 'BPA-free glass bottles with anti-colic design.',
    images: ['https://unsplash.com/photos/a-baby-bottle-sitting-next-to-a-cup-8yDbxoPySYM'],
    price: 899,
    stock: 75,
    category: 'Feeding'
  },
  {
    title: 'Cotton Baby Blanket',
    description: 'Ultra-soft and warm blanket perfect for naptime.',
    images: ['https://i.imgur.com/blanket.jpg'],
    price: 599,
    stock: 60,
    category: 'Clothing'
  },
  {
    title: 'Baby Diaper Bag',
    description: 'Spacious and stylish diaper bag with multiple compartments.',
    images: ['https://i.imgur.com/diaperbag.jpg'],
    price: 1299,
    stock: 40,
    category: 'Gear'
  },
  {
    title: 'Baby Pacifier Set',
    description: 'Orthodontic pacifiers in assorted colors.',
    images: ['https://i.imgur.com/pacifier.jpg'],
    price: 249,
    stock: 120,
    category: 'Feeding'
  },
  {
    title: 'Baby Body Lotion',
    description: 'Hypoallergenic moisturizing lotion for sensitive skin.',
    images: ['https://i.imgur.com/lotion.jpg'],
    price: 349,
    stock: 80,
    category: 'Bath & Skin'
  },
  {
    title: 'Baby High Chair',
    description: 'Adjustable height high chair with safety straps.',
    images: ['https://i.imgur.com/highchair.jpg'],
    price: 3999,
    stock: 25,
    category: 'Gear'
  },
  {
    title: 'Baby Rattle Toys',
    description: 'Colorful and safe rattle toys for sensory development.',
    images: ['https://i.imgur.com/rattle.jpg'],
    price: 199,
    stock: 90,
    category: 'Toys'
  },
  {
    title: 'Baby Bib Set',
    description: 'Waterproof bibs with snap closures, set of 5.',
    images: ['https://i.imgur.com/bib.jpg'],
    price: 449,
    stock: 65,
    category: 'Feeding'
  },
  {
    title: 'Baby Crib Mobile',
    description: 'Musical mobile with soft plush animals.',
    images: ['https://i.imgur.com/mobile.jpg'],
    price: 1299,
    stock: 30,
    category: 'Toys'
  },
  {
    title: 'Baby Sunscreen',
    description: 'SPF 50+ mineral sunscreen safe for babies.',
    images: ['https://i.imgur.com/sunscreen.jpg'],
    price: 399,
    stock: 55,
    category: 'Bath & Skin'
  },
  {
    title: 'Baby Walker',
    description: 'Interactive walker with music and lights.',
    images: ['https://i.imgur.com/walker.jpg'],
    price: 2499,
    stock: 18,
    category: 'Toys'
  },
  {
    title: 'Baby Socks Pack',
    description: 'Soft cotton socks, pack of 6 pairs.',
    images: ['https://i.imgur.com/socks.jpg'],
    price: 299,
    stock: 110,
    category: 'Clothing'
  },
  {
    title: 'Baby Teether',
    description: 'Silicone teether with textured surface for teething relief.',
    images: ['https://i.imgur.com/teether.jpg'],
    price: 179,
    stock: 95,
    category: 'Feeding'
  },
  {
    title: 'Baby Play Mat',
    description: 'Soft and colorful play mat with interactive features.',
    images: ['https://i.imgur.com/playmat.jpg'],
    price: 1499,
    stock: 35,
    category: 'Toys'
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || '');
    await Product.deleteMany({});
    const created = await Product.insertMany(sampleProducts);
    console.log('Sample products inserted:', created.length);
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seedProducts();

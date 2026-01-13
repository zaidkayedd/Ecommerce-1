import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      password: await bcrypt.hash('admin123', 10),
      role: 'admin',
    },
  });

  // Create client user
  const client = await prisma.user.upsert({
    where: { email: 'client@example.com' },
    update: {},
    create: {
      email: 'client@example.com',
      name: 'Client User',
      password: await bcrypt.hash('password123', 10),
      role: 'client',
    },
  });

  // Create products
  const products = [
    {
      name: 'Premium Watch',
      description: 'Elegant timepiece with precision engineering and Swiss movement. Features water resistance, sapphire crystal, and genuine leather strap.',
      price: 299.99,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&bg=white',
      stock: 15,
    },
    {
      name: 'Designer Sunglasses',
      description: 'UV protection meets modern style with polarized lenses. Lightweight titanium frame with adjustable nose pads for maximum comfort.',
      price: 189.99,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop&bg=white',
      stock: 25,
    },
    {
      name: 'Leather Bag',
      description: 'Handcrafted luxury for everyday use with premium leather. Multiple compartments and reinforced handles for durability.',
      price: 349.99,
      category: 'Bags',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop&bg=white',
      stock: 10,
    },
    {
      name: 'Wireless Headphones',
      description: 'High-quality audio with active noise cancellation. 30-hour battery life and comfortable over-ear design.',
      price: 249.99,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&bg=white',
      stock: 20,
    },
    {
      name: 'Silk Scarf',
      description: 'Luxurious 100% silk scarf with elegant patterns. Versatile accessory that adds sophistication to any outfit.',
      price: 89.99,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400&h=400&fit=crop&bg=white',
      stock: 22,
    },
    {
      name: 'Premium Wallet',
      description: 'Hand-stitched leather wallet with RFID protection. Slim profile with multiple card slots and bill compartment.',
      price: 129.99,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop&bg=white',
      stock: 35,
    },
    {
      name: 'Perfume Collection',
      description: 'Signature scents crafted by renowned perfumers. Long-lasting fragrance with notes of jasmine, vanilla, and sandalwood.',
      price: 159.99,
      category: 'Beauty',
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop&bg=white',
      stock: 30,
    },
    {
      name: 'Smart Fitness Tracker',
      description: 'Track your health and fitness with this advanced wearable. Heart rate monitoring, sleep tracking, and GPS.',
      price: 199.99,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop&bg=white',
      stock: 18,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.name.toLowerCase().replace(/\s+/g, '-') },
      update: {},
      create: {
        id: product.name.toLowerCase().replace(/\s+/g, '-'),
        ...product,
      },
    });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

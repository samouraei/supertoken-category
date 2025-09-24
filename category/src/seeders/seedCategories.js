const db = require('../../src/models');
const slugify = require('../utils/slugify');

async function seed() {
  // If categories already exist, skip seeding to make this idempotent
  try {
    const existing = await db.Category.count();
    if (existing > 0) {
      console.log('Seed skipped: categories already exist');
      process.exit(0);
    }
  } catch (err) {
    // If the Category model/table isn't ready, throw and let the caller handle it
    console.error('Error checking existing categories:', err.message || err);
    throw err;
  }

  const categories = [
    { name: 'Bedding', slug: slugify('Bedding'), icon: 'bedding.png' },
    { name: 'Carpet Wash', slug: slugify('Carpet Wash'), icon: 'carpet.png' },
    { name: 'Shoe Cleaning', slug: slugify('Shoe Cleaning'), icon: 'shoes.png' },
    { name: 'Dry Cleaning', slug: slugify('Dry Cleaning'), icon: 'dry-cleaning.png' },
    { name: 'Accessories', slug: slugify('Accessories'), icon: 'accessories.png' },
    { name: 'Repair Services', slug: slugify('Repair Services'), icon: 'repair.png' }
  ];

  const createdCats = await db.Category.bulkCreate(categories, { returning: true });

  const getCat = (name) => createdCats.find(c => c.name === name);

  const bedItems = [
    { name: 'Bed Sheet', slug: slugify('Bed Sheet'), categoryId: getCat('Bedding').id, basePrice: 5.00 },
    { name: 'Comforter', slug: slugify('Comforter'), categoryId: getCat('Bedding').id, basePrice: 12.00 },
    { name: 'Pillowcase', slug: slugify('Pillowcase'), categoryId: getCat('Bedding').id, basePrice: 3.00 }
  ];

  const shoeItems = [
    { name: 'Sneakers', slug: slugify('Sneakers'), categoryId: getCat('Shoe Cleaning').id, basePrice: 8.00 },
    { name: 'Leather Shoes', slug: slugify('Leather Shoes'), categoryId: getCat('Shoe Cleaning').id, basePrice: 15.00 }
  ];

  const carpetItems = [
    { name: 'Small Rug', slug: slugify('Small Rug'), categoryId: getCat('Carpet Wash').id, basePrice: 20.00 },
    { name: 'Large Carpet', slug: slugify('Large Carpet'), categoryId: getCat('Carpet Wash').id, basePrice: 60.00 }
  ];

  const createdItems = await db.Item.bulkCreate([...bedItems, ...shoeItems, ...carpetItems], { returning: true });

  const services = [
    { itemId: createdItems[0].id, name: 'Wash & Iron', price: 5.00, deliveryTimeHours: 48 },
    { itemId: createdItems[0].id, name: 'Dry Clean', price: 8.00, deliveryTimeHours: 72 },
    { itemId: createdItems.find(i => i.name === 'Sneakers').id, name: 'Sneaker Cleaning', price: 10.00, deliveryTimeHours: 48 }
  ];

  await db.Service.bulkCreate(services);

  console.log('Seed complete');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });



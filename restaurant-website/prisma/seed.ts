import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create categories
  const appetizers = await prisma.menuCategory.create({
    data: { name: 'Appetizers', description: 'Start your culinary journey', order: 1 },
  });

  const mains = await prisma.menuCategory.create({
    data: { name: 'Main Courses', description: 'Signature entrées crafted with passion', order: 2 },
  });

  const desserts = await prisma.menuCategory.create({
    data: { name: 'Desserts', description: 'A sweet finale to your meal', order: 3 },
  });

  const drinks = await prisma.menuCategory.create({
    data: { name: 'Cocktails & Drinks', description: 'Handcrafted beverages and fine wines', order: 4 },
  });

  const sides = await prisma.menuCategory.create({
    data: { name: 'Sides', description: 'Perfect companions to your meal', order: 5 },
  });

  // Create menu items
  await prisma.menuItem.createMany({
    data: [
      // Appetizers
      {
        categoryId: appetizers.id,
        name: 'Truffle Burrata',
        description: 'Creamy burrata cheese with black truffle shavings, heirloom tomatoes, and aged balsamic reduction on a bed of arugula.',
        price: 18.00,
        dietaryTags: 'vegetarian, gluten-free',
        imageUrl: '/images/food-bruschetta.png',
        featured: true,
        order: 1,
      },
      {
        categoryId: appetizers.id,
        name: 'Seared Foie Gras',
        description: 'Pan-seared duck foie gras with caramelized figs, brioche toast, and a port wine reduction.',
        price: 24.00,
        dietaryTags: 'gluten-free',
        imageUrl: null,
        featured: false,
        order: 2,
      },
      {
        categoryId: appetizers.id,
        name: 'Lobster Bisque',
        description: 'Velvety smooth lobster bisque finished with crème fraîche and micro herbs, served with a lobster claw.',
        price: 16.00,
        dietaryTags: 'gluten-free',
        imageUrl: null,
        featured: false,
        order: 3,
      },
      {
        categoryId: appetizers.id,
        name: 'Tuna Tartare',
        description: 'Fresh yellowfin tuna with avocado mousse, sesame crisps, and a yuzu-soy dressing.',
        price: 20.00,
        dietaryTags: 'gluten-free, dairy-free',
        imageUrl: null,
        featured: true,
        order: 4,
      },

      // Main Courses
      {
        categoryId: mains.id,
        name: 'Wagyu Beef Tenderloin',
        description: 'A5 grade Wagyu beef with truffle pomme purée, roasted bone marrow, and red wine jus.',
        price: 68.00,
        dietaryTags: 'gluten-free',
        imageUrl: '/images/food-steak.png',
        featured: true,
        order: 1,
      },
      {
        categoryId: mains.id,
        name: 'Pan-Seared Chilean Sea Bass',
        description: 'Chilean sea bass on saffron risotto with beurre blanc sauce, asparagus, and micro greens.',
        price: 48.00,
        dietaryTags: 'gluten-free',
        imageUrl: '/images/food-salmon.png',
        featured: true,
        order: 2,
      },
      {
        categoryId: mains.id,
        name: 'Lobster Thermidor',
        description: 'Whole Maine lobster with a rich brandy cream sauce, gruyère gratin, and roasted vegetables.',
        price: 56.00,
        dietaryTags: 'gluten-free',
        imageUrl: null,
        featured: false,
        order: 3,
      },
      {
        categoryId: mains.id,
        name: 'Rack of Lamb',
        description: 'Herb-crusted New Zealand rack of lamb with rosemary jus, dauphinoise potatoes, and seasonal vegetables.',
        price: 52.00,
        dietaryTags: 'gluten-free',
        imageUrl: null,
        featured: false,
        order: 4,
      },
      {
        categoryId: mains.id,
        name: 'Wild Mushroom Risotto',
        description: 'Creamy arborio rice with porcini, chanterelle, and shiitake mushrooms, truffle oil, and parmesan.',
        price: 32.00,
        dietaryTags: 'vegetarian, gluten-free',
        imageUrl: '/images/food-pasta.png',
        featured: true,
        order: 5,
      },
      {
        categoryId: mains.id,
        name: 'Duck Confit',
        description: 'Slow-cooked duck leg with crispy skin, cherry compote, roasted root vegetables, and a balsamic glaze.',
        price: 42.00,
        dietaryTags: 'gluten-free, dairy-free',
        imageUrl: null,
        featured: false,
        order: 6,
      },

      // Desserts
      {
        categoryId: desserts.id,
        name: 'Chocolate Fondant',
        description: 'Dark chocolate molten cake with a liquid gold center, served with vanilla bean ice cream and gold leaf.',
        price: 16.00,
        dietaryTags: 'vegetarian',
        imageUrl: '/images/food-dessert.png',
        featured: true,
        order: 1,
      },
      {
        categoryId: desserts.id,
        name: 'Crème Brûlée',
        description: 'Classic vanilla bean crème brûlée with a caramelized sugar crust and fresh berries.',
        price: 14.00,
        dietaryTags: 'vegetarian, gluten-free, nut-free',
        imageUrl: null,
        featured: false,
        order: 2,
      },
      {
        categoryId: desserts.id,
        name: 'Tarte Tatin',
        description: 'Upside-down caramelized apple tart with calvados cream and cinnamon ice cream.',
        price: 15.00,
        dietaryTags: 'vegetarian, nut-free',
        imageUrl: null,
        featured: false,
        order: 3,
      },

      // Drinks
      {
        categoryId: drinks.id,
        name: 'Golden Sunset',
        description: 'A signature cocktail with premium bourbon, apricot liqueur, honey, and fresh lemon juice, garnished with a dehydrated orange wheel.',
        price: 18.00,
        dietaryTags: 'vegan, gluten-free',
        imageUrl: '/images/food-cocktail.png',
        featured: true,
        order: 1,
      },
      {
        categoryId: drinks.id,
        name: 'Lavender Collins',
        description: 'Gin infused with lavender, elderflower tonic, fresh cucumber, and a sprig of lavender.',
        price: 16.00,
        dietaryTags: 'vegan, gluten-free',
        imageUrl: null,
        featured: false,
        order: 2,
      },
      {
        categoryId: drinks.id,
        name: 'French 75',
        description: 'Cognac, fresh lemon juice, simple syrup, and champagne. A timeless classic.',
        price: 20.00,
        dietaryTags: 'vegan, gluten-free',
        imageUrl: null,
        featured: false,
        order: 3,
      },

      // Sides
      {
        categoryId: sides.id,
        name: 'Truffle Fries',
        description: 'Crispy hand-cut fries with truffle oil, parmesan, and fresh parsley.',
        price: 12.00,
        dietaryTags: 'vegan',
        imageUrl: null,
        featured: false,
        order: 1,
      },
      {
        categoryId: sides.id,
        name: 'Grilled Asparagus',
        description: 'Charred asparagus with hollandaise sauce and shaved parmesan.',
        price: 14.00,
        dietaryTags: 'vegetarian, gluten-free',
        imageUrl: null,
        featured: false,
        order: 2,
      },
    ],
  });

  // Create sample reviews
  await prisma.review.createMany({
    data: [
      {
        name: 'Sarah Mitchell',
        rating: 5,
        comment: 'An absolutely extraordinary dining experience! The filet mignon was cooked to perfection, and the wine pairing was impeccable. The ambiance is romantic and sophisticated. We will definitely be returning for our anniversary.',
        approved: true,
      },
      {
        name: 'James Rodriguez',
        rating: 5,
        comment: 'La Maison Dorée has become our go-to restaurant for special occasions. The tasting menu is a culinary journey that never disappoints. Chef Moreau and his team are true artists. The service is attentive without being intrusive.',
        approved: true,
      },
      {
        name: 'Emily Chen',
        rating: 4,
        comment: 'The seafood risotto was divine — perfectly balanced flavors with the freshest ingredients. The dessert selection is heavenly. Only suggestion would be slightly larger portions, but the quality more than makes up for it.',
        approved: true,
      },
      {
        name: 'Michael Thompson',
        rating: 5,
        comment: 'We hosted our corporate dinner here and the private dining room was exceptional. The staff accommodated all our dietary requirements seamlessly. The attention to detail from start to finish was remarkable.',
        approved: true,
      },
      {
        name: 'Isabella Fontaine',
        rating: 5,
        comment: 'Having dined at Michelin-starred restaurants across Europe, I can confidently say La Maison Dorée stands among the finest. The chocolate fondant is a must-try — simply perfection on a plate.',
        approved: true,
      },
    ],
  });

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

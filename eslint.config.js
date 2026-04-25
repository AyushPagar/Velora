const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');

const seedData = [
  {
    name: "Classic Cheeseburger",
    price: 12.99,
    category: "Non-Veg",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    description: "Juicy beef patty with melted cheese, lettuce, and tomato."
  },
  {
    name: "Margherita Pizza",
    price: 14.99,
    category: "Veg",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a30536?auto=format&fit=crop&w=600&q=80",
    description: "Classic pizza with fresh mozzarella, tomatoes, and basil."
  },
  {
    name: "Grilled Salmon",
    price: 24.99,
    category: "Non-Veg",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80",
    description: "Fresh Atlantic salmon grilled to perfection with asparagus."
  },
  {
    name: "Vegan Buddha Bowl",
    price: 13.99,
    category: "Veg",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
    description: "Quinoa, roasted chickpeas, avocado, and tahini dressing."
  },
  {
    name: "Chocolate Lava Cake",
    price: 8.99,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=600&q=80",
    description: "Warm chocolate cake with a gooey center and vanilla ice cream."
  },
  {
    name: "Fresh Lemonade",
    price: 4.99,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
    description: "Refreshing house-made lemonade with mint."
  }
];

mongoose.connect('mongodb://127.0.0.1:27017/restaurant-app')
.then(async () => {
  console.log('MongoDB connected for seeding...');
  
  // Clear existing data
  await MenuItem.deleteMany({});
  console.log('Cleared existing menu items.');
  
  // Insert seed data
  await MenuItem.insertMany(seedData);
  console.log('Inserted seed data.');
  
  mongoose.connection.close();
  console.log('Seeding complete, connection closed.');
})
.catch(err => {
  console.error('Seeding error:', err);
  mongoose.connection.close();
});

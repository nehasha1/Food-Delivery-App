// Import images
import pizzaImage from '../assets/pizzaP.png'
import burgerImage from '../assets/BurgerHouse.png'
import sushiImage from '../assets/sushiex.png'
import tacoImage from '../assets/TacoF.png'
import curryImage from '../assets/currycorner.png'
import dragonImage from '../assets/dragon.png'
import itemImage from '../assets/item.png'

// Mock data for restaurants and food items
export const restaurants = [
  {
    id: 1,
    name: "Pizza Palace",
    image: pizzaImage,
    rating: 4.5,
    deliveryTime: "25-30 min",
    cuisine: "Italian",
    description: "Authentic Italian pizza with fresh ingredients"
  },
  {
    id: 2,
    name: "Burger House",
    image: burgerImage,
    rating: 4.3,
    deliveryTime: "20-25 min",
    cuisine: "American",
    description: "Juicy burgers and crispy fries"
  },
  {
    id: 3,
    name: "Sushi Express",
    image: sushiImage,
    rating: 4.7,
    deliveryTime: "30-35 min",
    cuisine: "Japanese",
    description: "Fresh sushi and traditional Japanese cuisine"
  },
  {
    id: 4,
    name: "Taco Fiesta",
    image: tacoImage,
    rating: 4.4,
    deliveryTime: "15-20 min",
    cuisine: "Mexican",
    description: "Authentic Mexican tacos and burritos"
  },
  {
    id: 5,
    name: "Curry Corner",
    image: curryImage,
    rating: 4.6,
    deliveryTime: "25-30 min",
    cuisine: "Indian",
    description: "Spicy Indian curries and naan bread"
  },
  {
    id: 6,
    name: "Dragon Garden",
    image: dragonImage,
    rating: 4.2,
    deliveryTime: "20-25 min",
    cuisine: "Chinese",
    description: "Traditional Chinese dishes and dim sum"
  }
]

export const menuItems = {
  1: [ // Pizza Palace
    { id: 1, name: "Margherita Pizza", price: 12.99, image: itemImage, description: "Fresh tomato, mozzarella, and basil" },
    { id: 2, name: "Pepperoni Pizza", price: 15.99, image: itemImage, description: "Classic pepperoni with mozzarella" },
    { id: 3, name: "BBQ Chicken Pizza", price: 17.99, image: itemImage, description: "BBQ sauce, chicken, and onions" },
    { id: 4, name: "Veggie Supreme", price: 16.99, image: itemImage, description: "Mixed vegetables with mozzarella" }
  ],
  2: [ // Burger House
    { id: 5, name: "Classic Burger", price: 9.99, image: itemImage, description: "Beef patty with lettuce, tomato, and cheese" },
    { id: 6, name: "Bacon Cheeseburger", price: 12.99, image: itemImage, description: "Beef patty with bacon and cheddar" },
    { id: 7, name: "Chicken Burger", price: 10.99, image: itemImage, description: "Grilled chicken with fresh vegetables" },
    { id: 8, name: "Veggie Burger", price: 8.99, image: itemImage, description: "Plant-based patty with vegan cheese" }
  ],
  3: [ // Sushi Express
    { id: 9, name: "California Roll", price: 8.99, image: itemImage, description: "Crab, avocado, and cucumber roll" },
    { id: 10, name: "Salmon Roll", price: 10.99, image: itemImage, description: "Fresh salmon with sushi rice" },
    { id: 11, name: "Tuna Roll", price: 9.99, image: itemImage, description: "Fresh tuna with wasabi" },
    { id: 12, name: "Dragon Roll", price: 13.99, image: itemImage, description: "Eel, avocado, and eel sauce" }
  ],
  4: [ // Taco Fiesta
    { id: 13, name: "Beef Tacos", price: 7.99, image: itemImage, description: "Seasoned beef with fresh toppings" },
    { id: 14, name: "Chicken Tacos", price: 6.99, image: itemImage, description: "Grilled chicken with salsa verde" },
    { id: 15, name: "Fish Tacos", price: 8.99, image: itemImage, description: "Beer-battered fish with slaw" },
    { id: 16, name: "Veggie Burrito", price: 6.99, image: itemImage, description: "Black beans, rice, and vegetables" }
  ],
  5: [ // Curry Corner
    { id: 17, name: "Butter Chicken", price: 13.99, image: itemImage, description: "Creamy tomato curry with chicken" },
    { id: 18, name: "Chicken Tikka Masala", price: 14.99, image: itemImage, description: "Spiced chicken in tomato sauce" },
    { id: 19, name: "Vegetable Korma", price: 11.99, image: itemImage, description: "Mixed vegetables in coconut curry" },
    { id: 20, name: "Dal Makhani", price: 9.99, image: itemImage, description: "Creamy black lentil curry" }
  ],
  6: [ // Dragon Garden
    { id: 21, name: "Kung Pao Chicken", price: 12.99, image: itemImage, description: "Spicy chicken with peanuts and vegetables" },
    { id: 22, name: "Sweet and Sour Pork", price: 11.99, image: itemImage, description: "Crispy pork with tangy sauce" },
    { id: 23, name: "Vegetable Lo Mein", price: 8.99, image: itemImage, description: "Stir-fried noodles with vegetables" },
    { id: 24, name: "Beef and Broccoli", price: 13.99, image: itemImage, description: "Tender beef with fresh broccoli" }
  ]
}

export const categories = [
  { id: 1, name: "Pizza", icon: "🍕", count: 25 },
  { id: 2, name: "Burgers", icon: "🍔", count: 18 },
  { id: 3, name: "Sushi", icon: "🍣", count: 15 },
  { id: 4, name: "Mexican", icon: "🌮", count: 22 },
  { id: 5, name: "Indian", icon: "🍛", count: 20 },
  { id: 6, name: "Chinese", icon: "🥢", count: 16 }
]

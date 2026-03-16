export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isAvailable: boolean;
}

export const categories = ["All", "Burgers", "Pizza", "Pasta", "Salads", "Drinks", "Desserts"];

export const menuItems: FoodItem[] = [
  {
    id: "1",
    name: "Classic Smash Burger",
    description: "Double smashed beef patties with melted cheddar, pickles, onions & signature sauce",
    price: 12.99,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
    isAvailable: true,
  },
  {
    id: "2",
    name: "Truffle Mushroom Burger",
    description: "Angus beef patty with sautéed mushrooms, truffle aioli & gruyère cheese",
    price: 15.99,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee15d?w=500&h=400&fit=crop",
    isAvailable: true,
  },
  {
    id: "3",
    name: "Margherita Pizza",
    description: "San Marzano tomatoes, fresh mozzarella, basil & extra virgin olive oil",
    price: 14.99,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500&h=400&fit=crop",
    isAvailable: true,
  },
  {
    id: "4",
    name: "Pepperoni Supreme",
    description: "Loaded with pepperoni, mozzarella, roasted peppers & oregano",
    price: 16.99,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&h=400&fit=crop",
    isAvailable: true,
  },
  {
    id: "5",
    name: "Creamy Carbonara",
    description: "Spaghetti with pancetta, egg yolk, pecorino romano & black pepper",
    price: 13.99,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&h=400&fit=crop",
    isAvailable: true,
  },
  {
    id: "6",
    name: "Penne Arrabbiata",
    description: "Penne in spicy tomato sauce with garlic, chili flakes & fresh parsley",
    price: 11.99,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&h=400&fit=crop",
    isAvailable: true,
  },
  {
    id: "7",
    name: "Caesar Salad",
    description: "Crisp romaine, parmesan, croutons & house-made Caesar dressing",
    price: 9.99,
    category: "Salads",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&h=400&fit=crop",
    isAvailable: true,
  },
  {
    id: "8",
    name: "Fresh Lemonade",
    description: "Hand-squeezed lemonade with mint & a touch of honey",
    price: 4.99,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=500&h=400&fit=crop",
    isAvailable: true,
  },
  {
    id: "9",
    name: "Iced Coffee",
    description: "Cold brew coffee served over ice with your choice of milk",
    price: 5.49,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&h=400&fit=crop",
    isAvailable: true,
  },
  {
    id: "10",
    name: "Tiramisu",
    description: "Classic Italian dessert with mascarpone, espresso-soaked ladyfingers & cocoa",
    price: 8.99,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=400&fit=crop",
    isAvailable: true,
  },
  {
    id: "11",
    name: "Chocolate Lava Cake",
    description: "Warm dark chocolate cake with a molten center, served with vanilla ice cream",
    price: 9.99,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&h=400&fit=crop",
    isAvailable: true,
  },
  {
    id: "12",
    name: "Mediterranean Salad",
    description: "Mixed greens, feta, olives, cucumber, cherry tomatoes & lemon vinaigrette",
    price: 10.99,
    category: "Salads",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&h=400&fit=crop",
    isAvailable: true,
  },
];

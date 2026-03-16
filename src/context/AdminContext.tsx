import React, { createContext, useContext, useState, type ReactNode } from "react";
import { type FoodItem } from "@/data/menu";
import { menuItems as defaultMenu } from "@/data/menu";

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: "Pending" | "Preparing" | "Ready" | "Delivered";
  createdAt: Date;
  notes?: string;
}

interface AdminContextType {
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  foods: FoodItem[];
  addFood: (food: Omit<FoodItem, "id">) => void;
  updateFood: (id: string, food: Partial<FoodItem>) => void;
  deleteFood: (id: string) => void;
  orders: Order[];
  addOrder: (order: Omit<Order, "id" | "createdAt">) => void;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

// Demo credentials – in production, use server-side auth
const DEMO_EMAIL = "admin@flavorhub.com";
const DEMO_PASSWORD = "admin123";

const demoOrders: Order[] = [
  { id: "o1", customerName: "Alice Johnson", customerPhone: "+1 555-0101", customerAddress: "456 Oak Ave", items: [{ name: "Classic Smash Burger", quantity: 2, price: 12.99 }], total: 25.98, status: "Pending", createdAt: new Date() },
  { id: "o2", customerName: "Bob Smith", customerPhone: "+1 555-0202", customerAddress: "789 Pine Rd", items: [{ name: "Margherita Pizza", quantity: 1, price: 14.99 }, { name: "Fresh Lemonade", quantity: 2, price: 4.99 }], total: 24.97, status: "Preparing", createdAt: new Date(Date.now() - 3600000) },
];

export const AdminProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [foods, setFoods] = useState<FoodItem[]>(defaultMenu);
  const [orders, setOrders] = useState<Order[]>(demoOrders);

  const login = (email: string, password: string) => {
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      setIsLoggedIn(true);
      return true;
    }
    return false;
  };

  const logout = () => setIsLoggedIn(false);

  const addFood = (food: Omit<FoodItem, "id">) => {
    setFoods((prev) => [...prev, { ...food, id: crypto.randomUUID() }]);
  };

  const updateFood = (id: string, data: Partial<FoodItem>) => {
    setFoods((prev) => prev.map((f) => (f.id === id ? { ...f, ...data } : f)));
  };

  const deleteFood = (id: string) => {
    setFoods((prev) => prev.filter((f) => f.id !== id));
  };

  const addOrder = (order: Omit<Order, "id" | "createdAt">) => {
    setOrders((prev) => [{ ...order, id: crypto.randomUUID(), createdAt: new Date() }, ...prev]);
  };

  const updateOrderStatus = (id: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return (
    <AdminContext.Provider value={{ isLoggedIn, login, logout, foods, addFood, updateFood, deleteFood, orders, addOrder, updateOrderStatus }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
};

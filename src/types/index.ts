export interface Product {
  id: string;
  productName: string;
  category: string;
  description: string;
  price: number;
  offerPrice?: number;
  stock: number;
  sku: string;
  material?: string;
  colour?: string;
  size?: string;
  handmade: boolean;
  customizable: boolean;
  careInstructions?: string;
  deliveryTime?: string;
  imagePath: string;
  rating?: number;
  reviewCount?: number;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  imagePath: string;
  link: string;
  tag?: string;
  badge?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface OrderItem {
  id: string;
  productName: string;
  price: number;
  quantity: number;
  imagePath: string;
  category: string;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  discount: number;
  total: number;
  shippingAddress: Address;
  paymentMethod: string;
  status: 'Processing' | 'Handcrafting' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  trackingTimeline: {
    status: string;
    timestamp: string;
    description: string;
    completed: boolean;
  }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  phone?: string;
  addresses: Address[];
  orders: Order[];
  role: 'user' | 'admin';
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minSubtotal: number;
  description: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Constants {
  brandName: string;
  brandSubtitle: string;
  studioLocation: string;
  studioAddress: string;
  supportEmail: string;
  supportPhone: string;
  whatsappText: string;
  instagramLink: string;
  aboutStory: string;
  aboutMission: string;
  aboutVision: string;
  aboutValues: string;
  handmadeProcess: ProcessStep[];
}

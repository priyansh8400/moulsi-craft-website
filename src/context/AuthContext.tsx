import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Address, Order, OrderItem } from '../types';

interface AuthContextType {
  currentUser: User | null;
  allUsers: User[];
  allOrders: Order[];
  login: (email: string, password: string) => { success: boolean; message: string };
  signup: (name: string, email: string, password: string) => { success: boolean; message: string };
  logout: () => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  removeAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string) => void;
  updateProfile: (name: string, phone: string) => { success: boolean; message: string };
  placeOrder: (
    items: OrderItem[],
    address: Address,
    paymentMethod: string,
    subtotal: number,
    discount: number,
    deliveryCharge: number,
    total: number
  ) => { success: boolean; orderId: string };
  updateOrderStatus: (
    orderId: string,
    status: Order['status']
  ) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_ADMIN: User = {
  id: 'admin-id',
  name: 'Moulshi Admin',
  email: 'admin@moulshi.com',
  phone: '9876543210',
  addresses: [],
  orders: [],
  role: 'admin'
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const local = localStorage.getItem('moulshi_users');
    if (local) return JSON.parse(local);
    // Seed admin by default
    const initial = [DEFAULT_ADMIN];
    localStorage.setItem('moulshi_users', JSON.stringify(initial));
    return initial;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const session = localStorage.getItem('moulshi_session');
    return session ? JSON.parse(session) : null;
  });

  const [allOrders, setAllOrders] = useState<Order[]>(() => {
    const local = localStorage.getItem('moulshi_all_orders');
    return local ? JSON.parse(local) : [];
  });

  // Sync users to localStorage
  useEffect(() => {
    localStorage.setItem('moulshi_users', JSON.stringify(allUsers));
  }, [allUsers]);

  // Sync session to localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('moulshi_session', JSON.stringify(currentUser));
      // Keep user record in allUsers list synced
      setAllUsers((prev) =>
        prev.map((u) => (u.id === currentUser.id ? currentUser : u))
      );
    } else {
      localStorage.removeItem('moulshi_session');
    }
  }, [currentUser]);

  // Sync orders to localStorage
  useEffect(() => {
    localStorage.setItem('moulshi_all_orders', JSON.stringify(allOrders));
  }, [allOrders]);

  const login = (email: string, password: string) => {
    const trimmedEmail = email.trim().toLowerCase();
    
    // Check admin credentials
    if (trimmedEmail === 'admin@moulshi.com' && password === 'admin') {
      setCurrentUser(DEFAULT_ADMIN);
      return { success: true, message: 'Logged in as Admin!' };
    }

    const foundUser = allUsers.find((u) => u.email === trimmedEmail);
    if (!foundUser) {
      return { success: false, message: 'No account found with this email.' };
    }

    if (foundUser.password !== password) {
      return { success: false, message: 'Incorrect password.' };
    }

    setCurrentUser(foundUser);
    return { success: true, message: 'Logged in successfully!' };
  };

  const signup = (name: string, email: string, password: string) => {
    const trimmedEmail = email.trim().toLowerCase();
    
    if (allUsers.some((u) => u.email === trimmedEmail)) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: trimmedEmail,
      password: password,
      phone: '',
      addresses: [],
      orders: [],
      role: 'user'
    };

    setAllUsers((prev) => [...prev, newUser]);
    // Automatically log in newly signed up user
    setCurrentUser(newUser);
    return { success: true, message: 'Registration successful!' };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const addAddress = (addressInput: Omit<Address, 'id'>) => {
    if (!currentUser) return;

    const newAddress: Address = {
      ...addressInput,
      id: `addr-${Date.now()}`,
      isDefault: currentUser.addresses.length === 0 ? true : addressInput.isDefault
    };

    let updatedAddresses = [...currentUser.addresses];
    if (newAddress.isDefault) {
      // Set all other addresses to false
      updatedAddresses = updatedAddresses.map((a) => ({ ...a, isDefault: false }));
    }
    updatedAddresses.push(newAddress);

    setCurrentUser({
      ...currentUser,
      addresses: updatedAddresses
    });
  };

  const removeAddress = (addressId: string) => {
    if (!currentUser) return;

    const updatedAddresses = currentUser.addresses.filter((a) => a.id !== addressId);
    // If we deleted default, set first one as default if list is not empty
    if (currentUser.addresses.find((a) => a.id === addressId)?.isDefault && updatedAddresses.length > 0) {
      updatedAddresses[0].isDefault = true;
    }

    setCurrentUser({
      ...currentUser,
      addresses: updatedAddresses
    });
  };

  const setDefaultAddress = (addressId: string) => {
    if (!currentUser) return;

    const updatedAddresses = currentUser.addresses.map((a) => ({
      ...a,
      isDefault: a.id === addressId
    }));

    setCurrentUser({
      ...currentUser,
      addresses: updatedAddresses
    });
  };

  const updateProfile = (name: string, phone: string) => {
    if (!currentUser) return { success: false, message: 'No user active.' };

    setCurrentUser({
      ...currentUser,
      name: name.trim(),
      phone: phone.trim()
    });
    return { success: true, message: 'Profile updated!' };
  };

  const placeOrder = (
    items: OrderItem[],
    address: Address,
    paymentMethod: string,
    subtotal: number,
    discount: number,
    deliveryCharge: number,
    total: number
  ) => {
    const orderId = `MC-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const newOrder: Order = {
      id: orderId,
      date: dateStr,
      items,
      subtotal,
      deliveryCharge,
      discount,
      total,
      shippingAddress: address,
      paymentMethod,
      status: 'Processing',
      trackingTimeline: [
        { status: 'Order Placed', timestamp: dateStr, description: 'Your order has been received.', completed: true },
        { status: 'Handcrafting', timestamp: 'Pending', description: 'Our artisans are preparing your handmade products.', completed: false },
        { status: 'Shipped', timestamp: 'Pending', description: 'Item has been packed and handed over to courier.', completed: false },
        { status: 'Out for Delivery', timestamp: 'Pending', description: 'Your package is out for delivery.', completed: false },
        { status: 'Delivered', timestamp: 'Pending', description: 'Package has been delivered to customer.', completed: false }
      ]
    };

    // Save order globally for Admin view
    setAllOrders((prev) => [newOrder, ...prev]);

    // Save to current user's profile if logged in
    if (currentUser && currentUser.role !== 'admin') {
      setCurrentUser({
        ...currentUser,
        orders: [newOrder, ...currentUser.orders]
      });
    }

    return { success: true, orderId };
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    setAllOrders((prevOrders) =>
      prevOrders.map((order) => {
        if (order.id !== orderId) return order;

        const timelineMap = {
          Processing: 0,
          Handcrafting: 1,
          Shipped: 2,
          'Out for Delivery': 3,
          Delivered: 4
        };

        const targetIdx = timelineMap[status];

        const updatedTimeline = order.trackingTimeline.map((step, idx) => {
          if (idx <= targetIdx) {
            return {
              ...step,
              completed: true,
              timestamp: step.timestamp === 'Pending' ? dateStr : step.timestamp
            };
          }
          return step;
        });

        const updatedOrder = {
          ...order,
          status,
          trackingTimeline: updatedTimeline
        };

        // If this order belongs to a user, sync user's order list in localStorage
        setAllUsers((prevUsers) =>
          prevUsers.map((user) => {
            const hasOrder = user.orders.some((o) => o.id === orderId);
            if (!hasOrder) return user;
            return {
              ...user,
              orders: user.orders.map((o) => (o.id === orderId ? updatedOrder : o))
            };
          })
        );

        // Sync currently logged-in user if their order changed
        if (currentUser && currentUser.orders.some((o) => o.id === orderId)) {
          setCurrentUser((prevCurr) => {
            if (!prevCurr) return null;
            return {
              ...prevCurr,
              orders: prevCurr.orders.map((o) => (o.id === orderId ? updatedOrder : o))
            };
          });
        }

        return updatedOrder;
      })
    );
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        allUsers,
        allOrders,
        login,
        signup,
        logout,
        addAddress,
        removeAddress,
        setDefaultAddress,
        updateProfile,
        placeOrder,
        updateOrderStatus
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

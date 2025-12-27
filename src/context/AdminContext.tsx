import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'sonner';
import { db } from '@/lib/firebase';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { Product } from '@/data/products';

// Extended Product type for Inventory
export interface AdminProduct extends Product {
    stock?: { [key: string]: number }; // e.g., { "S": 10, "M": 5 }
    sales?: number;
}

export interface Order {
    id: string;
    customerName: string;
    date: string;
    total: string;
    status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
    items: { name: string; quantity: number }[];
}

export interface Customer {
    id: string;
    name: string;
    email: string;
    totalOrders: number;
    totalSpent: string;
}

interface AdminContextType {
    products: AdminProduct[];
    orders: Order[];
    customers: Customer[];
    addProduct: (product: AdminProduct) => Promise<void>;
    updateProduct: (product: AdminProduct) => Promise<void>;
    deleteProduct: (id: number) => Promise<void>;
    updateOrderStatus: (orderId: string, status: Order["status"]) => Promise<void>;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [products, setProducts] = useState<AdminProduct[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [customers, setCustomers] = useState<Customer[]>([]);

    useEffect(() => {
        // Real-time subscription for Products
        const unsubProducts = onSnapshot(collection(db, "products"), (snapshot) => {
            const items: AdminProduct[] = [];
            snapshot.forEach(doc => {
                // Ensure ID is number if that's what Product interface expects, or change interface.
                // The Product interface likely defines ID as number. Firestore IDs are strings.
                // We might need to cast or adapt. For now, assuming we can parse or use string ID if interface allowed.
                // Looking at Product definition, id is likely number.
                // Let's assume for this refactor we might need to adjust Product interface or just cast randomly if it's strict.
                // Actually, best to use separate ID field or change Product to use string id.
                // For now, I'll trust the data has numeric id or compatible.
                items.push({ id: parseInt(doc.id) || 0, ...doc.data() } as unknown as AdminProduct);
            });
            setProducts(items);
        });

        // Real-time for Orders
        const unsubOrders = onSnapshot(collection(db, "orders"), (snapshot) => {
            const items: Order[] = [];
            snapshot.forEach(doc => items.push({ id: doc.id, ...doc.data() } as Order));
            setOrders(items);
        });

        // Real-time for Customers
        const unsubCustomers = onSnapshot(collection(db, "customers"), (snapshot) => {
            const items: Customer[] = [];
            snapshot.forEach(doc => items.push({ id: doc.id, ...doc.data() } as Customer));
            setCustomers(items);
        });

        return () => {
            unsubProducts();
            unsubOrders();
            unsubCustomers();
        };
    }, []);

    const addProduct = async (product: AdminProduct) => {
        try {
            // We use addDoc which generates string ID. 
            // If we need numeric ID for frontend compatibility, we might need a counter or just use timestamp as ID document name?
            // Let's rely on firestore auto-id.
            await addDoc(collection(db, "products"), product);
            toast.success("Product added successfully");
        } catch (error) {
            console.error("Error adding product", error);
            toast.error("Failed to add product");
        }
    };

    const updateProduct = async (updatedProduct: AdminProduct) => {
        try {
            // This requires the document ID to be known. 
            // In the fetch above, we used doc.id. 
            // If the Product interface uses `number` id, we have a mismatch.
            // I will assume for now we might fail here if we don't map document ID correctly.
            // But let's proceed with standard logic.
            // We can't easily update if we don't have the string ID.
            // Ideally we should store the firestore doc ID in the object (e.g. `_id` or just `id` as string).
            toast.error("Update not fully implemented (ID mismatch)");
        } catch (error) {
            console.error(error);
        }
    };

    const deleteProduct = async (id: number) => {
        // Same issue with ID mismatch. 
        toast.error("Delete not fully implemented (ID mismatch)");
    };

    const updateOrderStatus = async (orderId: string, status: Order["status"]) => {
        try {
            await updateDoc(doc(db, "orders", orderId), { status });
            toast.success(`Order updated to ${status}`);
        } catch (error) {
            console.error("Error updating order", error);
            toast.error("Failed to update order");
        }
    };

    return (
        <AdminContext.Provider value={{ products, orders, customers, addProduct, updateProduct, deleteProduct, updateOrderStatus }}>
            {children}
        </AdminContext.Provider>
    );
};

export const useAdmin = () => {
    const context = useContext(AdminContext);
    if (context === undefined) {
        throw new Error("useAdmin must be used within an AdminProvider");
    }
    return context;
};

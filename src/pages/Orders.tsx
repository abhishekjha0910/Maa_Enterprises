import { useEffect, useState } from "react";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import { Navigate } from "react-router-dom";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface OrderItem {
    name: string;
    quantity: number;
    size?: string;
}

interface Order {
    id: string;
    date: string;
    status: string;
    total: number;
    items: OrderItem[];
    paymentMethod?: string;
}

const Orders = () => {
    const { user, isAuthenticated } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            if (!user) return;
            try {
                const q = query(
                    collection(db, "orders"),
                    where("userId", "==", user.id)
                );
                const querySnapshot = await getDocs(q);
                const fetchedOrders: Order[] = [];
                querySnapshot.forEach((doc) => {
                    const data = doc.data();
                    fetchedOrders.push({
                        id: doc.id,
                        date: new Date(data.date).toLocaleDateString(),
                        status: data.status,
                        total: data.total,
                        items: data.items,
                        paymentMethod: data.paymentMethod
                    });
                });
                fetchedOrders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
                setOrders(fetchedOrders);
            } catch (error) {
                console.error("Error fetching orders:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchOrders();
        }
    }, [user]);

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-20 pb-20 px-6 max-w-4xl mx-auto">
                <h1 className="text-3xl font-light text-foreground mb-2">My Orders</h1>
                <p className="text-muted-foreground mb-8">Welcome back, {user?.name}</p>

                {loading ? (
                    <div className="text-center py-10">Loading your orders...</div>
                ) : orders.length === 0 ? (
                    <div className="text-center py-10 border border-dashed">
                        <p className="text-muted-foreground">You haven't placed any orders yet.</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order.id} className="border border-border p-6 rounded-none bg-card hover:shadow-sm transition-shadow">
                                <div className="flex flex-col md:flex-row justify-between mb-4 md:items-center">
                                    <div>
                                        <h3 className="font-medium text-lg text-foreground">Order #{order.id.slice(0, 8)}</h3>
                                        <p className="text-sm text-muted-foreground">{order.date} • {order.paymentMethod || "Online"}</p>
                                    </div>
                                    <div className="mt-2 md:mt-0 flex flex-col md:items-end">
                                        <span className="font-medium text-foreground">₹{order.total.toLocaleString()}</span>
                                        <Badge variant="secondary" className="mt-1 w-fit rounded-none font-normal text-xs uppercase tracking-wide">
                                            {order.status}
                                        </Badge>
                                    </div>
                                </div>
                                <div className="border-t border-border pt-4">
                                    <p className="text-sm text-foreground mb-1 font-medium">Items:</p>
                                    <ul className="list-disc list-inside text-sm text-muted-foreground">
                                        {order.items.map((item, idx) => (
                                            <li key={idx}>
                                                {item.name} {item.size && `(${item.size})`} x{item.quantity}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default Orders;

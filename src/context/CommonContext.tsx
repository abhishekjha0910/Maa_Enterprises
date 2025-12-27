

import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";
import { db, auth } from "@/lib/firebase";
import { collection, query, where, getDocs, addDoc, deleteDoc, doc, onSnapshot } from "firebase/firestore";

interface Coupon {
    code: string;
    discount: number; // percentage (e.g., 20 for 20%)
    description: string;
}

interface Address {
    id: string;
    type: "Billing" | "Shipping";
    line1: string;
    city: string;
    state: string;
    zip: string;
}

interface CommonContextType {
    // Coupons
    applyCoupon: (code: string) => Promise<number | null>; // returns discount amount or null
    activeCoupon: Coupon | null;
    removeCoupon: () => void;

    // Addresses
    savedAddresses: Address[];
    addAddress: (address: Omit<Address, "id">) => Promise<void>;
    deleteAddress: (id: string) => Promise<void>;
}

const CommonContext = createContext<CommonContextType | undefined>(undefined);

export const CommonProvider = ({ children }: { children: React.ReactNode }) => {
    // Coupon Logic
    const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);

    const applyCoupon = async (code: string): Promise<number | null> => {
        try {
            const couponsRef = collection(db, "coupons");
            const q = query(couponsRef, where("code", "==", code.toUpperCase()));
            const querySnapshot = await getDocs(q);

            if (!querySnapshot.empty) {
                const docSnap = querySnapshot.docs[0];
                const data = docSnap.data();
                const coupon = {
                    code: data.code,
                    discount: data.discount,
                    description: data.description
                };
                setActiveCoupon(coupon);
                toast.success(`${coupon.description} Applied!`);
                return coupon.discount;
            }
            toast.error("Invalid coupon code");
            return null;
        } catch (error) {
            console.error("Coupon Error", error);
            toast.error("Failed to check coupon");
            return null;
        }
    };

    const removeCoupon = () => {
        setActiveCoupon(null);
        toast.info("Coupon removed");
    };

    // Address Logic
    const [savedAddresses, setSavedAddresses] = useState<Address[]>([]);

    useEffect(() => {
        // Subscribe to user addresses if logged in
        // A bit tricky since we don't depend on AuthContext here to avoid circular dependencies
        // But we can use auth.currentUser if we wait? 
        // Better to use onAuthStateChanged here too or just fetch when needed.
        // Let's use a simple onAuthStateChanged listener to set up the subscription.

        let unsubscribe = () => { };

        const authUnsub = auth.onAuthStateChanged(user => {
            if (user) {
                const addressesRef = collection(db, `users/${user.uid}/addresses`);
                unsubscribe = onSnapshot(addressesRef, (snapshot) => {
                    const addrs: Address[] = [];
                    snapshot.forEach(doc => {
                        addrs.push({ id: doc.id, ...doc.data() } as Address);
                    });
                    setSavedAddresses(addrs);
                });
            } else {
                setSavedAddresses([]);
                unsubscribe();
            }
        });

        return () => {
            authUnsub();
            unsubscribe();
        };
    }, []);

    const addAddress = async (addr: Omit<Address, "id">) => {
        const user = auth.currentUser;
        if (!user) {
            toast.error("You must be logged in to save addresses");
            return;
        }
        try {
            await addDoc(collection(db, `users/${user.uid}/addresses`), addr);
            toast.success("Address saved!");
        } catch (error) {
            console.error("Add Address Error", error);
            toast.error("Failed to save address");
        }
    };

    const deleteAddress = async (id: string) => {
        const user = auth.currentUser;
        if (!user) return;
        try {
            await deleteDoc(doc(db, `users/${user.uid}/addresses`, id));
            toast.success("Address deleted");
        } catch (error) {
            console.error("Delete Address Error", error);
            toast.error("Failed to delete address");
        }
    };

    return (
        <CommonContext.Provider value={{
            applyCoupon,
            activeCoupon,
            removeCoupon,
            savedAddresses,
            addAddress,
            deleteAddress
        }}>
            {children}
        </CommonContext.Provider>
    );
};

export const useCommon = () => {
    const context = useContext(CommonContext);
    if (context === undefined) {
        throw new Error("useCommon must be used within a CommonProvider");
    }
    return context;
};

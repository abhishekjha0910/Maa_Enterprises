import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    User as FirebaseUser
} from "firebase/auth";
import { auth } from "@/lib/firebase";

interface User {
    id: string;
    name: string;
    email: string;
    role: "user" | "admin";
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password?: string) => Promise<boolean>;
    register: (name: string, email: string, password: string) => Promise<boolean>;
    logout: () => void;
    isAuthenticated: boolean;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            if (firebaseUser) {
                // In a real app, you'd fetch the role from Firestore here
                // For now, we'll assign 'admin' if the email contains 'admin'
                const role = firebaseUser.email?.includes("admin") ? "admin" : "user";
                setUser({
                    id: firebaseUser.uid,
                    name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || "User",
                    email: firebaseUser.email || "",
                    role
                });
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const register = async (name: string, email: string, password: string) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            // Update Display Name
            await updateProfile(userCredential.user, {
                displayName: name
            });

            // Force update local state immediately or wait for onAuthStateChanged
            // onAuthStateChanged will trigger, but we might want to manually update if we need immediate feedback?
            // No, relying on listener is safer.

            toast.success("Account created successfully!");
            return true;
        } catch (error: any) {
            console.error("Registration Error", error);
            toast.error(error.message || "Registration failed");
            return false;
        }
    };

    const login = async (email: string, password = "password") => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
            toast.success(`Welcome back!`);
            return true;
        } catch (error: any) {
            console.error("Firebase Login Error", error);
            toast.error(error.message || "Login failed");
            return false;
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
            toast.info("Logged out successfully");
        } catch (error) {
            console.error("Logout Error", error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import Category from "./pages/Category";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";
import OurStory from "./pages/about/OurStory";
import Sustainability from "./pages/about/Sustainability";
import SizeGuide from "./pages/about/SizeGuide";
import CustomerCare from "./pages/about/CustomerCare";
import StoreLocator from "./pages/about/StoreLocator";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Orders from "./pages/Orders";
import Search from "./pages/Search";
import Admin from "./pages/Admin";

import { ThemeProvider } from "./context/ThemeContext";

import { AdminProvider } from "./context/AdminContext";

import { HelmetProvider } from "react-helmet-async";
import { CommonProvider } from "./context/CommonContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <AuthProvider>
        <AdminProvider>
          <CommonProvider>
            <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
              <CartProvider>
                <WishlistProvider>
                  <TooltipProvider>
                    <Toaster />
                    <Sonner />
                    <BrowserRouter>
                      <ScrollToTop />
                      <Routes>
                        <Route path="/" element={<Index />} />
                        <Route path="/category/:category" element={<Category />} />
                        <Route path="/product/:productId" element={<ProductDetail />} />
                        <Route path="/checkout" element={<Checkout />} />
                        <Route path="/about/our-story" element={<OurStory />} />
                        <Route path="/about/sustainability" element={<Sustainability />} />
                        <Route path="/about/size-guide" element={<SizeGuide />} />
                        <Route path="/about/customer-care" element={<CustomerCare />} />
                        <Route path="/about/store-locator" element={<StoreLocator />} />
                        <Route path="/search" element={<Search />} />
                        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                        <Route path="/terms-of-service" element={<TermsOfService />} />

                        {/* Auth Routes */}
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/orders" element={<Orders />} />
                        <Route path="/admin" element={<Admin />} />

                        <Route path="*" element={<NotFound />} />
                      </Routes>
                    </BrowserRouter>
                  </TooltipProvider>
                </WishlistProvider>
              </CartProvider>
            </ThemeProvider>
          </CommonProvider>
        </AdminProvider>
      </AuthProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;

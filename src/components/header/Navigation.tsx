import { ArrowRight, X, Minus, Plus, Moon, Sun, User, LogOut, ShoppingBag as ShoppingBagIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ShoppingBag from "./ShoppingBag";
import silkShirtImage from "@/assets/silk_shirt.png";
import linenDressImage from "@/assets/linen_dress.png";
import tailoredJacketImage from "@/assets/tailored_jacket.png";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { products } from "@/data/products";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navigation = () => {
  const navigate = useNavigate();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [offCanvasType, setOffCanvasType] = useState<'favorites' | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isShoppingBagOpen, setIsShoppingBagOpen] = useState(false);

  const { cartItems, updateQuantity, totalItems, addToCart } = useCart();
  const { wishlistItems, removeFromWishlist } = useWishlist();
  /* Removed duplicate declarations */
  const { theme, setTheme } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<typeof products>([]);

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  // Preload dropdown images for faster display
  useEffect(() => {
    const imagesToPreload = [
      silkShirtImage,
      linenDressImage,
      tailoredJacketImage
    ];

    imagesToPreload.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const popularSearches = [
    "Silk Shirts",
    "Summer Dresses",
    "Linen Pants",
    "Winter Jackets",
    "Casual Wear",
    "New Arrivals"
  ];

  const navItems = [
    {
      name: "Men",
      href: "/category/men",
      submenuItems: [
        "Shirts",
        "T-Shirts",
        "Pants",
        "Jackets",
        "Ethnic Wear"
      ],
      images: [
        { src: silkShirtImage, alt: "Men's Collection", label: "Men's Collection" },
        { src: tailoredJacketImage, alt: "Men's Jackets", label: "Premium Jackets" }
      ]
    },
    {
      name: "Women",
      href: "/category/women",
      submenuItems: [
        "Dresses",
        "Tops",
        "Pants",
        "Jackets",
        "Ethnic Wear"
      ],
      images: [
        { src: linenDressImage, alt: "Women's Collection", label: "Women's Collection" },
        { src: silkShirtImage, alt: "Women's Tops", label: "Silk Tops" }
      ]
    },
    {
      name: "Accessories",
      href: "/category/accessories",
      submenuItems: [
        "Belts",
        "Wallets",
        "Scarves",
        "Bags",
        "Perfumes"
      ],
      images: [
        { src: tailoredJacketImage, alt: "Accessories", label: "Accessories" }
      ]
    },
    {
      name: "About",
      href: "/about/our-story",
      submenuItems: [
        "Our Story",
        "Sustainability",
        "Size Guide",
        "Contact Us",
        "Store Locator"
      ],
      images: [
        { src: linenDressImage, alt: "Our Story", label: "Our Story" }
      ]
    }
  ];

  return (
    <nav
      className="relative"
      style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e5e5e5'
      }}
    >
      <div className="flex flex-col w-full">
        {/* Top Row: Mobile Menu | Logo | Icons */}
        <div className="flex items-center justify-between px-6 py-4 md:px-12 border-b border-border/50">
          {/* Mobile hamburger button */}
          <button
            className="lg:hidden p-2 text-nav-foreground hover:text-nav-hover transition-colors duration-200"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-5 h-5 relative">
              <span className={`absolute block w-5 h-px bg-current transform transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 top-2.5' : 'top-1.5'
                }`}></span>
              <span className={`absolute block w-5 h-px bg-current transform transition-all duration-300 top-2.5 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}></span>
              <span className={`absolute block w-5 h-px bg-current transform transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 top-2.5' : 'top-3.5'
                }`}></span>
            </div>
          </button>

          {/* Logo - Centered and Large */}
          <div className="flex-1 flex justify-center lg:justify-center">
            <Link to="/" className="block">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-light tracking-widest uppercase text-foreground">Maa Enterprises</span>
                <span className="text-xs tracking-wider text-muted-foreground mt-1">The House of Men & Women Premium Wears</span>
              </div>
            </Link>
          </div>

          {/* Right icons */}
          <div className="flex items-center space-x-2 lg:space-x-4">
            <button
              className="p-2 text-nav-foreground hover:text-nav-hover transition-colors duration-200"
              aria-label="Search"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </button>
            <button
              className="hidden lg:block p-2 text-nav-foreground hover:text-nav-hover transition-colors duration-200"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="p-2 text-nav-foreground hover:text-nav-hover transition-colors duration-200">
                    <User className="w-5 h-5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-white border-border rounded-none">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user?.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/orders" className="cursor-pointer">My Orders</Link>
                  </DropdownMenuItem>
                  {user?.role === 'admin' && (
                    <DropdownMenuItem asChild>
                      <Link to="/admin" className="cursor-pointer">Admin Dashboard</Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="cursor-pointer text-red-600 focus:text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/login" className="p-2 text-nav-foreground hover:text-nav-hover transition-colors duration-200">
                <User className="w-5 h-5" />
              </Link>
            )}
            <button
              className="hidden lg:block p-2 text-nav-foreground hover:text-nav-hover transition-colors duration-200"
              aria-label="Favorites"
              onClick={() => setOffCanvasType('favorites')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
              </svg>
            </button>
            <button
              className="p-2 text-nav-foreground hover:text-nav-hover transition-colors duration-200 relative"
              aria-label="Shopping bag"
              onClick={() => setIsShoppingBagOpen(true)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[30%] text-[0.5rem] font-semibold text-black pointer-events-none">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Row: Navigation Links (Desktop) */}
        <div className="hidden lg:flex justify-center items-center py-4 space-x-12">
          {navItems.map((item) => (
            <div
              key={item.name}
              className="relative"
              onMouseEnter={() => setActiveDropdown(item.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to={item.href}
                className="text-nav-foreground hover:text-nav-hover transition-colors duration-200 text-sm tracking-wide font-normal uppercase py-2"
              >
                {item.name}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Full width dropdown */}
      {activeDropdown && (
        <div
          className="absolute top-full left-0 right-0 bg-nav border-b border-border z-50"
          onMouseEnter={() => setActiveDropdown(activeDropdown)}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <div className="px-6 py-8">
            <div className="flex justify-between w-full">
              {/* Left side - Menu items */}
              <div className="flex-1">
                <ul className="space-y-2">
                  {navItems
                    .find(item => item.name === activeDropdown)
                    ?.submenuItems.map((subItem, index) => (
                      <li key={index}>
                        <Link
                          to={activeDropdown === "About" ? `/about/${subItem.toLowerCase().replace(/\s+/g, '-')}` : `/category/${subItem.toLowerCase()}`}
                          className="text-nav-foreground hover:text-nav-hover transition-colors duration-200 text-sm font-light block py-2"
                        >
                          {subItem}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>

              {/* Right side - Images */}
              <div className="flex space-x-6">
                {navItems
                  .find(item => item.name === activeDropdown)
                  ?.images.map((image, index) => {
                    // Determine the link destination based on dropdown and image
                    let linkTo = "/";
                    if (activeDropdown === "Men") {
                      linkTo = "/category/men";
                    } else if (activeDropdown === "Women") {
                      linkTo = "/category/women";
                    } else if (activeDropdown === "Accessories") {
                      linkTo = "/category/accessories";
                    } else if (activeDropdown === "About") {
                      linkTo = "/about/our-story";
                    }

                    return (
                      <Link key={index} to={linkTo} className="w-[400px] h-[280px] cursor-pointer group relative overflow-hidden block">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-90"
                        />
                        {(activeDropdown === "Men" || activeDropdown === "Women" || activeDropdown === "Accessories" || activeDropdown === "About") && (
                          <div className="absolute bottom-2 left-2 text-white text-xs font-light flex items-center gap-1">
                            <span>{image.label}</span>
                            <ArrowRight size={12} />
                          </div>
                        )}
                      </Link>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search overlay */}
      {isSearchOpen && (
        <div
          className="absolute top-full left-0 right-0 bg-nav border-b border-border z-50"
        >
          <div className="px-6 py-8">
            <div className="max-w-2xl mx-auto">
              {/* Search input */}
              <div className="relative mb-8">
                <div className="flex items-center border-b border-border pb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-nav-foreground mr-3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                  </svg>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        setIsSearchOpen(false);
                        navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
                      }
                    }}
                    placeholder="Search for clothes..."
                    className="flex-1 bg-transparent text-nav-foreground placeholder:text-nav-foreground/60 outline-none text-lg"
                    autoFocus
                  />
                </div>
              </div>

              {/* Search Results */}
              {searchQuery.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-nav-foreground text-sm font-light mb-4">
                    {searchResults.length === 0 ? "No results found" : "Search Results"}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {searchResults.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center gap-4 bg-muted/20 p-3 rounded-lg hover:bg-muted/40 transition-colors"
                      >
                        <div className="w-16 h-16 bg-muted overflow-hidden flex-shrink-0">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">{product.name}</p>
                          <p className="text-muted-foreground text-xs">{product.price}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Popular searches */}
              <div>
                <h3 className="text-nav-foreground text-sm font-light mb-4">Popular Searches</h3>
                <div className="flex flex-wrap gap-3">
                  {popularSearches.map((search, index) => (
                    <button
                      key={index}
                      className="text-nav-foreground hover:text-nav-hover text-sm font-light py-2 px-4 border border-border rounded-full transition-colors duration-200 hover:border-nav-hover"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile navigation menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-nav border-b border-border z-50">
          <div className="px-6 py-8">
            <div className="space-y-6">
              {navItems.map((item, index) => (
                <div key={item.name}>
                  <Link
                    to={item.href}
                    className="text-nav-foreground hover:text-nav-hover transition-colors duration-200 text-lg font-light block py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  <div className="mt-3 pl-4 space-y-2">
                    {item.submenuItems.map((subItem, subIndex) => (
                      <Link
                        key={subIndex}
                        to={item.name === "About" ? `/about/${subItem.toLowerCase().replace(/\s+/g, '-')}` : `/category/${subItem.toLowerCase()}`}
                        className="text-nav-foreground/70 hover:text-nav-hover text-sm font-light block py-1"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {subItem}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Shopping Bag Component */}
      <ShoppingBag
        isOpen={isShoppingBagOpen}
        onClose={() => setIsShoppingBagOpen(false)}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        onViewFavorites={() => {
          setIsShoppingBagOpen(false);
          setOffCanvasType('favorites');
        }}
      />

      {/* Favorites Off-canvas overlay */}
      {offCanvasType === 'favorites' && (
        <div className="fixed inset-0 z-50 h-screen">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 h-screen"
            onClick={() => setOffCanvasType(null)}
          />

          {/* Off-canvas panel */}
          <div className="absolute right-0 top-0 h-screen w-96 bg-background border-l border-border animate-slide-in-right flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-lg font-light text-foreground">Your Favorites ({wishlistItems.length})</h2>
              <button
                onClick={() => setOffCanvasType(null)}
                className="p-2 text-foreground hover:text-muted-foreground transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 overflow-y-auto">
              {wishlistItems.length === 0 ? (
                <p className="text-muted-foreground text-sm mb-6">
                  You haven't added any favorites yet. Browse our collection and click the heart icon to save items you love.
                </p>
              ) : (
                <div className="space-y-6">
                  {wishlistItems.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-24 bg-muted overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <Link
                          to={`/product/${item.id}`}
                          className="font-light text-foreground hover:underline block mb-1"
                          onClick={() => setOffCanvasType(null)}
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm text-foreground mb-3">{item.price}</p>
                        <div className="flex gap-4">
                          <button
                            onClick={() => {
                              addToCart({ ...item, quantity: 1, size: "M" }); // Defaulting size for quick add
                              removeFromWishlist(item.id);
                              // Toast is handled in addToCart usually, but we can add extra info
                            }}
                            className="text-xs font-medium text-foreground hover:text-nav-hover transition-colors underline"
                          >
                            Add to Bag
                          </button>
                          <button
                            onClick={() => removeFromWishlist(item.id)}
                            className="text-xs text-muted-foreground hover:text-destructive transition-colors underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
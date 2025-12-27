import { useState, useEffect } from "react";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import { products } from "@/data/products";
import { Link, useSearchParams } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const Search = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q") || "";

    const [filteredProducts, setFilteredProducts] = useState(products);

    // Filters
    const [priceRange, setPriceRange] = useState([0, 10000]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

    useEffect(() => {
        let results = products;

        // 1. Search Query
        if (query) {
            results = results.filter(p =>
                p.name.toLowerCase().includes(query.toLowerCase()) ||
                p.category.toLowerCase().includes(query.toLowerCase())
            );
        }

        // 2. Price Filter
        // Helper to parse price string "₹2,400" -> 2400
        const parsePrice = (priceStr: string) => parseInt(priceStr.replace(/[^0-9]/g, ''));
        results = results.filter(p => {
            const price = parsePrice(p.price);
            return price >= priceRange[0] && price <= priceRange[1];
        });

        // 3. Category Filter
        if (selectedCategories.length > 0) {
            results = results.filter(p => selectedCategories.includes(p.category));
        }

        setFilteredProducts(results);
    }, [query, priceRange, selectedCategories]);

    const categories = Array.from(new Set(products.map(p => p.category)));

    const handleCategoryChange = (category: string) => {
        setSelectedCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
                <h1 className="text-3xl font-light mb-8">Search Results for "{query}"</h1>

                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <aside className="w-full md:w-64 space-y-8">
                        <div>
                            <h3 className="font-medium mb-4">Price Range</h3>
                            <Slider
                                defaultValue={[0, 10000]}
                                max={20000}
                                step={100}
                                value={priceRange}
                                onValueChange={setPriceRange}
                                className="my-4"
                            />
                            <div className="flex justify-between text-sm text-muted-foreground">
                                <span>₹{priceRange[0]}</span>
                                <span>₹{priceRange[1]}</span>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-medium mb-4">Category</h3>
                            <div className="space-y-2">
                                {categories.map(category => (
                                    <div key={category} className="flex items-center space-x-2">
                                        <Checkbox
                                            id={category}
                                            checked={selectedCategories.includes(category)}
                                            onCheckedChange={() => handleCategoryChange(category)}
                                        />
                                        <Label htmlFor={category}>{category}</Label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Results Grid */}
                    <div className="flex-1">
                        <p className="text-sm text-muted-foreground mb-4">{filteredProducts.length} products found</p>

                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredProducts.map((product) => (
                                    <Link key={product.id} to={`/product/${product.id}`} className="group block">
                                        <div className="aspect-[3/4] overflow-hidden bg-muted mb-3">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        </div>
                                        <h3 className="font-light text-foreground">{product.name}</h3>
                                        <p className="text-sm text-muted-foreground mt-1">{product.price}</p>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="py-20 text-center border border-dashed text-muted-foreground">
                                No products match your search.
                            </div>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Search;

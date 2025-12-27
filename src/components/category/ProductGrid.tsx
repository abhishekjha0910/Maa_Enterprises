import { Card, CardContent } from "@/components/ui/card";
import { Link, useParams } from "react-router-dom";
import Pagination from "./Pagination";
import { products } from "@/data/products";
import { FilterState } from "@/types/filters";

interface ProductGridProps {
  filters: FilterState;
}

const ProductGrid = ({ filters }: ProductGridProps) => {
  const { category: routeCategory } = useParams();

  const parsePrice = (priceStr: string) => {
    return parseInt(priceStr.replace(/[^0-9]/g, ''), 10);
  };

  const filterProducts = () => {
    let filtered = [...products];

    // 1. Route Category Filter (from URL)
    if (routeCategory && routeCategory !== 'shop' && routeCategory !== 'new-in') {
      filtered = filtered.filter(p => p.category.toLowerCase() === routeCategory.toLowerCase());
    }

    // 2. Explicit Category Filter (from Sidebar)
    if (filters.categories.length > 0) {
      filtered = filtered.filter(p => {
        // Check if product category matches OR product name contains sub-category keywords (e.g. "Shirt")
        const mainCategoryMatch = filters.categories.includes(p.category);
        const subCategoryMatch = filters.categories.some(cat => p.name.includes(cat));
        return mainCategoryMatch || subCategoryMatch;
      });
    }

    // 3. Material Filter
    if (filters.materials.length > 0) {
      filtered = filtered.filter(p => {
        const text = (p.name + p.description).toLowerCase();
        return filters.materials.some(m => text.includes(m.toLowerCase()));
      });
    }

    // 4. Price Filter
    if (filters.priceRange.length > 0) {
      filtered = filtered.filter(p => {
        const price = parsePrice(p.price);
        return filters.priceRange.some(range => {
          if (range === "Under ₹2,000") return price < 2000;
          if (range === "₹2,000 - ₹5,000") return price >= 2000 && price <= 5000;
          if (range === "₹5,000 - ₹10,000") return price > 5000 && price <= 10000;
          if (range === "Over ₹10,000") return price > 10000;
          return false;
        });
      });
    }

    // 5. Sorting
    switch (filters.sortBy) {
      case "price-low":
        filtered.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
        break;
      case "price-high":
        filtered.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
        break;
      case "newest":
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default: // "featured" usually means default order
        break;
    }

    return filtered;
  };

  const displayProducts = filterProducts();

  return (
    <section className="w-full px-6 mb-16">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {displayProducts.map((product) => (
          <Link key={product.id} to={`/product/${product.id}`}>
            <Card
              className="border-none shadow-none bg-transparent group cursor-pointer"
            >
              <CardContent className="p-0">
                <div className="aspect-square mb-3 overflow-hidden bg-muted/10 relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-all duration-300 group-hover:opacity-0"
                  />
                  <img
                    src={product.image}
                    alt={`${product.name} lifestyle`}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-300 opacity-0 group-hover:opacity-100 scale-105"
                  />
                  <div className="absolute inset-0 bg-black/[0.03]"></div>
                  {product.isNew && (
                    <div className="absolute top-2 left-2 px-2 py-1 text-xs font-medium text-black bg-white/80 backdrop-blur-sm">
                      NEW
                    </div>
                  )}
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-light text-foreground">
                    {product.category}
                  </p>
                  <div className="flex justify-between items-center">
                    <h3 className="text-sm font-medium text-foreground">
                      {product.name}
                    </h3>
                    <p className="text-sm font-light text-foreground">
                      {product.price}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {displayProducts.length === 0 && (
        <div className="text-center py-20 flex flex-col items-center">
          <p className="text-xl font-light text-muted-foreground mb-4">No products match your filters.</p>
          <p className="text-sm text-muted-foreground">Try adjusting your search criteria.</p>
        </div>
      )}

      {displayProducts.length > 0 && <Pagination />}
    </section>
  );
};

export default ProductGrid;
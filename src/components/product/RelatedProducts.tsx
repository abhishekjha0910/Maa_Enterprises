import { Link } from "react-router-dom";
import { products, Product } from "@/data/products";

interface RelatedProductsProps {
    currentProductId: number;
    category: string;
}

const RelatedProducts = ({ currentProductId, category }: RelatedProductsProps) => {
    // Filter products by same category, excluding current product
    // Limit to 4 products
    const relatedProducts = products
        .filter(p => p.category === category && p.id !== currentProductId)
        .slice(0, 4);

    if (relatedProducts.length === 0) return null;

    return (
        <section className="w-full mt-16 lg:mt-24 px-6 mb-16">
            <div className="mb-6">
                <h2 className="text-xl font-normal text-foreground">You Might Also Like</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((product) => (
                    <Link key={product.id} to={`/product/${product.id}`} className="group block">
                        <div className="aspect-[3/4] overflow-hidden bg-muted mb-4 relative">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            {product.isNew && (
                                <span className="absolute top-2 left-2 bg-white px-2 py-1 text-xs uppercase tracking-wider">
                                    New
                                </span>
                            )}
                        </div>
                        <h3 className="text-sm font-medium text-foreground mb-1 group-hover:underline decoration-1 underline-offset-4">
                            {product.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{product.price}</p>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default RelatedProducts;

import silkShirtImage from "@/assets/silk_shirt.png";
import linenDressImage from "@/assets/linen_dress.png";
import tailoredJacketImage from "@/assets/tailored_jacket.png";
import cottonPantsImage from "@/assets/cotton_pants.png";

export interface Product {
    id: number;
    name: string;
    category: string;
    price: string;
    image: string;
    description: string;
    isNew?: boolean;
}

export const products: Product[] = [
    // Men's Collection
    {
        id: 1,
        name: "Classic Silk Shirt",
        category: "Men",
        price: "₹4,500",
        image: silkShirtImage,
        description: "A timeless wardrobe staple for men, this classic shirt is crafted from 100% mulberry silk for a luxuriously soft feel and elegant drape. Perfect for formal occasions.",
        isNew: true,
    },
    {
        id: 3,
        name: "Tailored Blazer",
        category: "Men",
        price: "₹12,500",
        image: tailoredJacketImage,
        description: "Impeccably tailored from fine wool blend, this structured blazer adds a touch of sophistication to any ensemble. A must-have for the modern gentleman.",
        isNew: true,
    },
    {
        id: 4,
        name: "Cotton Chinos",
        category: "Men",
        price: "₹3,800",
        image: cottonPantsImage,
        description: "Versatile and comfortable, our cotton chinos are cut for a modern fit with a hint of stretch for movement. Ideal for office or casual wear.",
    },
    {
        id: 5,
        name: "Evening Silk Shirt",
        category: "Men",
        price: "₹5,200",
        image: silkShirtImage,
        description: "Elevate your evening look with this deep indigo silk shirt, featuring mother-of-pearl buttons and a refined collar.",
    },
    {
        id: 7,
        name: "Wool Blend Jacket",
        category: "Men",
        price: "₹15,000",
        image: tailoredJacketImage,
        description: "This contemporary jacket combines warmth and style with its premium wool blend fabric and minimalist design.",
    },
    {
        id: 8,
        name: "Pleated Trousers",
        category: "Men",
        price: "₹4,200",
        image: cottonPantsImage,
        description: "High-waisted pleated trousers tailored from a structured cotton blend, offering a sharp silhouette for work or weekend.",
    },

    // Women's Collection
    {
        id: 2,
        name: "Linen Summer Dress",
        category: "Women",
        price: "₹6,200",
        image: linenDressImage,
        description: "Made from premium European linen, this breathable summer dress features a relaxed silhouette perfect for warm days.",
        isNew: true,
    },
    {
        id: 6,
        name: "Maxi Linen Dress",
        category: "Women",
        price: "₹7,500",
        image: linenDressImage,
        description: "An effortless maxi dress cut from lightweight linen. Features side pockets and a belted waist for a flattering fit.",
    },
    {
        id: 9,
        name: "Embroidered Silk Kurti",
        category: "Women",
        price: "₹8,500",
        image: silkShirtImage, // Using placeholder
        description: "Intricate embroidery on pure silk, this kurti blends traditional craftsmanship with modern style.",
        isNew: true,
    },
    {
        id: 10,
        name: "Designer Lehenga",
        category: "Women",
        price: "₹45,000",
        image: linenDressImage, // Using placeholder
        description: "A stunning designer lehenga perfect for weddings and special occasions. Features hand-embroidered details.",
    },
    {
        id: 11,
        name: "Casual Cotton Top",
        category: "Women",
        price: "₹2,500",
        image: silkShirtImage, // Placeholder
        description: "Light and airy cotton top for everyday comfort.",
    },

    // Accessories
    {
        id: 12,
        name: "Leather Belt",
        category: "Accessories",
        price: "₹1,500",
        image: cottonPantsImage, // Placeholder
        description: "Premium genuine leather belt with a classic buckle.",
    }
];

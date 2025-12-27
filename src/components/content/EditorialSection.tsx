import editorialImage from "@/assets/silk_shirt.png";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
const EditorialSection = () => {
  return <section className="w-full mb-16 px-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div className="space-y-4 max-w-[630px]">
        <h2 className="text-2xl font-normal text-foreground leading-tight md:text-xl">
          Crafting Excellence Since Inception
        </h2>
        <p className="text-sm font-light text-foreground leading-relaxed">Maa Enterprises was established with a vision to redefine premium wear. Blending traditional craftsmanship with modern aesthetics, we bring you a curated collection of men's and women's fashion that speaks of quality, comfort, and timeless style.
        </p>
        <Link to="/about/our-story" className="inline-flex items-center gap-1 text-sm font-light text-foreground hover:text-foreground/80 transition-colors duration-200">
          <span>Our Journey</span>
          <ArrowRight size={12} />
        </Link>
      </div>

      <div className="order-first md:order-last">
        <div className="w-full aspect-square overflow-hidden">
          <img src={editorialImage} alt="Maa Enterprises editorial - premium fashion" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  </section>;
};
export default EditorialSection;
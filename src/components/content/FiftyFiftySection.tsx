import linenDressImage from "@/assets/linen_dress.png";
import silkShirtImage from "@/assets/silk_shirt.png";
import { Link } from "react-router-dom";

const FiftyFiftySection = () => {
  return (
    <section className="w-full mb-16 px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Link to="/category/women" className="block">
            <div className="w-full aspect-square mb-3 overflow-hidden">
              <img
                src={linenDressImage}
                alt="Women's Collection"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </Link>
          <div className="">
            <h3 className="text-sm font-normal text-foreground mb-1">
              Women's Collection
            </h3>
            <p className="text-sm font-light text-foreground">
              Elegant styles for the modern woman
            </p>
          </div>
        </div>

        <div>
          <Link to="/category/men" className="block">
            <div className="w-full aspect-square mb-3 overflow-hidden">
              <img
                src={silkShirtImage}
                alt="Men's Collection"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </Link>
          <div className="">
            <h3 className="text-sm font-normal text-foreground mb-1">
              Men's Preview
            </h3>
            <p className="text-sm font-light text-foreground">
              Sophisticated essentials for him
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FiftyFiftySection;
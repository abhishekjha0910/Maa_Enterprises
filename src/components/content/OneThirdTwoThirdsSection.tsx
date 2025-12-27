import cottonPantsImage from "@/assets/cotton_pants.png";
import linenDressImage from "@/assets/linen_dress.png";
import { Link } from "react-router-dom";

const OneThirdTwoThirdsSection = () => {
  return (
    <section className="w-full mb-16 px-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Link to="/category/pants" className="block">
            <div className="w-full h-[500px] lg:h-[800px] mb-3 overflow-hidden">
              <img
                src={cottonPantsImage}
                alt="Comfortable cotton pants"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </Link>
          <div className="">
            <h3 className="text-sm font-normal text-foreground mb-1">
              Essential Comfort
            </h3>
            <p className="text-sm font-light text-foreground">
              Styles designed for everyday ease
            </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <Link to="/category/dresses" className="block">
            <div className="w-full h-[500px] lg:h-[800px] mb-3 overflow-hidden">
              <img
                src={linenDressImage}
                alt="Summer dress collection"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </Link>
          <div className="">
            <h3 className="text-sm font-normal text-foreground mb-1">
              Effortless Style
            </h3>
            <p className="text-sm font-light text-foreground">
              Lightweight fabrics for warmer days
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OneThirdTwoThirdsSection;
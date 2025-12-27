import tailoredJacketImage from "@/assets/tailored_jacket.png";

const LargeHero = () => {
  return (
    <section className="w-full mb-16 px-6">
      <div className="w-full aspect-[16/9] mb-3 overflow-hidden">
        <img
          src={tailoredJacketImage}
          alt="Modern clothing collection"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="">
        <h2 className="text-sm font-normal text-foreground mb-1">
          Maa Enterprises
        </h2>
        <p className="text-sm font-light text-foreground">
          The House of Men & Women Premium Wears
        </p>
      </div>
    </section>
  );
};

export default LargeHero;
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PageHeader from "../../components/about/PageHeader";
import ContentSection from "../../components/about/ContentSection";
import { Button } from "../../components/ui/button";
import AboutSidebar from "../../components/about/AboutSidebar";

const SizeGuide = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="flex">
        <div className="hidden lg:block">
          <AboutSidebar />
        </div>

        <main className="w-full lg:w-[70vw] lg:ml-auto px-6">
          <PageHeader
            title="Size Guide"
            subtitle="Find your perfect fit with our comprehensive sizing guide"
          />

          <ContentSection title="Clothing Sizing">
            <div className="space-y-8">
              <div className="bg-muted/10 rounded-lg p-8">
                <h3 className="text-xl font-light text-foreground mb-6">How to Measure</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground">Bust / Chest</h4>
                    <p className="text-muted-foreground">
                      Measure around the fullest part of your chest, keeping the tape parallel to the floor.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground">Waist</h4>
                    <p className="text-muted-foreground">
                      Measure around the narrowest part of your waist (natural waistline).
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground">Hips</h4>
                    <p className="text-muted-foreground">
                      Measure around the fullest part of your hips/seat.
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-border">
                  <thead>
                    <tr className="bg-muted/20">
                      <th className="border border-border p-3 text-left font-light">Size</th>
                      <th className="border border-border p-3 text-left font-light">US</th>
                      <th className="border border-border p-3 text-left font-light">UK</th>
                      <th className="border border-border p-3 text-left font-light">EU</th>
                      <th className="border border-border p-3 text-left font-light">Bust (cm)</th>
                      <th className="border border-border p-3 text-left font-light">Waist (cm)</th>
                      <th className="border border-border p-3 text-left font-light">Hips (cm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { size: "XS", us: "0-2", uk: "4-6", eu: "32-34", bust: "78-82", waist: "60-64", hips: "86-90" },
                      { size: "S", us: "4-6", uk: "8-10", eu: "36-38", bust: "83-88", waist: "65-70", hips: "91-96" },
                      { size: "M", us: "8-10", uk: "12-14", eu: "40-42", bust: "89-94", waist: "71-76", hips: "97-102" },
                      { size: "L", us: "12-14", uk: "16-18", eu: "44-46", bust: "95-101", waist: "77-83", hips: "103-109" },
                      { size: "XL", us: "16-18", uk: "20-22", eu: "48-50", bust: "102-109", waist: "84-91", hips: "110-117" }
                    ].map((row, index) => (
                      <tr key={index} className="hover:bg-muted/10">
                        <td className="border border-border p-3 font-medium">{row.size}</td>
                        <td className="border border-border p-3">{row.us}</td>
                        <td className="border border-border p-3">{row.uk}</td>
                        <td className="border border-border p-3">{row.eu}</td>
                        <td className="border border-border p-3">{row.bust}</td>
                        <td className="border border-border p-3">{row.waist}</td>
                        <td className="border border-border p-3">{row.hips}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ContentSection>

          <ContentSection title="Need Help?">
            <div className="space-y-6">
              <p className="text-muted-foreground">
                Still unsure about sizing? Our style consultants are here to help you find the perfect fit.
                Download our printable size guide or schedule a virtual consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="outline" className="rounded-none">
                  Download PDF Guide
                </Button>
                <Button className="rounded-none">
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </ContentSection>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default SizeGuide;
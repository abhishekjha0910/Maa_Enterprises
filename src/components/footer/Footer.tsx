import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }
    toast.success("Thank you for subscribing to our newsletter!");
    setEmail("");
  };
  return (
    <footer className="w-full bg-white text-black pt-8 pb-2 px-6 border-t border-[#e5e5e5] mt-48">
      <div className="">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-8">
          {/* Brand - Left side */}
          <div>
            <div className="flex flex-col items-start mb-4">
              <img
                src="/src/assets/logo.png"
                alt="Maa Enterprises"
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-sm font-light text-black/70 leading-relaxed max-w-md mb-6">
              The House of Men & Women Premium Wears
            </p>

            {/* Contact Information */}
            <div className="space-y-2 text-sm font-light text-black/70">
              <div>
                <p className="font-normal text-black mb-1">Visit Us</p>
                <p>123 Fashion Street</p>
                <p>New Delhi, India 110001</p>
              </div>
              <div>
                <p className="font-normal text-black mb-1 mt-3">Contact</p>
                <p>+91 98765 43210</p>
                <p>care@maaenterprises.com</p>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="mt-8">
              <h4 className="text-sm font-normal text-black mb-3">Subscribe to our newsletter</h4>
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent border-b border-black/20 py-2 text-sm text-black placeholder:text-black/50 focus:outline-none focus:border-black transition-colors"
                />
                <button
                  type="submit"
                  className="text-black hover:text-black/70 transition-colors"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>

          {/* Link lists - Right side */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Shop */}
            <div>
              <h4 className="text-sm font-normal mb-4">Collection</h4>
              <ul className="space-y-2">
                <li><a href="/category/men" className="text-sm font-light text-black/70 hover:text-black transition-colors">Men</a></li>
                <li><a href="/category/women" className="text-sm font-light text-black/70 hover:text-black transition-colors">Women</a></li>
                <li><a href="/category/accessories" className="text-sm font-light text-black/70 hover:text-black transition-colors">Accessories</a></li>
                <li><a href="/category/new-in" className="text-sm font-light text-black/70 hover:text-black transition-colors">New Arrivals</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-sm font-normal mb-4">Support</h4>
              <ul className="space-y-2">
                <li><a href="/about/size-guide" className="text-sm font-light text-black/70 hover:text-black transition-colors">Size Guide</a></li>
                <li><a href="/about/care-instructions" className="text-sm font-light text-black/70 hover:text-black transition-colors">Care Instructions</a></li>
                <li><a href="/about/customer-care" className="text-sm font-light text-black/70 hover:text-black transition-colors">Customer Care</a></li>
                <li><a href="/about/store-locator" className="text-sm font-light text-black/70 hover:text-black transition-colors">Store Locator</a></li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-sm font-normal mb-4">Connect</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm font-light text-black/70 hover:text-black transition-colors">Instagram</a></li>
                <li><a href="#" className="text-sm font-light text-black/70 hover:text-black transition-colors">Facebook</a></li>
                <li><a href="#" className="text-sm font-light text-black/70 hover:text-black transition-colors">Twitter</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom section - edge to edge separator */}
      <div className="border-t border-[#e5e5e5] -mx-6 px-6 pt-2">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm font-light text-black mb-1 md:mb-0">
            © 2024 Maa Enterprises. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="/privacy-policy" className="text-sm font-light text-black hover:text-black/70 transition-colors">
              Privacy Policy
            </a>
            <a href="/terms-of-service" className="text-sm font-light text-black hover:text-black/70 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
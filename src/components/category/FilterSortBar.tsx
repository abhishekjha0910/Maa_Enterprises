import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { FilterState, initialFilterState } from "@/types/filters";

interface FilterSortBarProps {
  filtersOpen: boolean;
  setFiltersOpen: (open: boolean) => void;
  itemCount: number;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

const FilterSortBar = ({ filtersOpen, setFiltersOpen, itemCount, filters, setFilters }: FilterSortBarProps) => {

  const categories = ["Men", "Women", "Shirts", "Dresses", "Pants", "Jackets", "Accessories"];
  const priceRanges = ["Under ₹2,000", "₹2,000 - ₹5,000", "₹5,000 - ₹10,000", "Over ₹10,000"];
  const materials = ["Cotton", "Linen", "Silk", "Wool", "Blend"];

  const handleCheckboxChange = (type: keyof FilterState, value: string) => {
    setFilters((prev) => {
      const current = prev[type] as string[];
      const updated = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [type]: updated };
    });
  };

  const handleSortChange = (value: string) => {
    setFilters((prev) => ({ ...prev, sortBy: value }));
  };

  const clearFilters = () => {
    setFilters(prev => ({
      ...initialFilterState,
      sortBy: prev.sortBy // Keep sort order
    }));
  };

  return (
    <>
      <section className="w-full px-6 mb-8 border-b border-border pb-4">
        <div className="flex justify-between items-center">
          <p className="text-sm font-light text-muted-foreground">
            {itemCount} items
          </p>

          <div className="flex items-center gap-4">
            <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="font-light hover:bg-transparent"
                >
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-background border-none shadow-none">
                <SheetHeader className="mb-6 border-b border-border pb-4">
                  <SheetTitle className="text-lg font-light">Filters</SheetTitle>
                </SheetHeader>

                <div className="space-y-8 h-[calc(100vh-120px)] overflow-y-auto pb-8">
                  {/* Category Filter */}
                  <div>
                    <h3 className="text-sm font-light mb-4 text-foreground">Category</h3>
                    <div className="space-y-3">
                      {categories.map((category) => (
                        <div key={category} className="flex items-center space-x-3">
                          <Checkbox
                            id={`cat-${category}`}
                            className="border-border data-[state=checked]:bg-foreground data-[state=checked]:border-foreground"
                            checked={filters.categories.includes(category)}
                            onCheckedChange={() => handleCheckboxChange('categories', category)}
                          />
                          <Label htmlFor={`cat-${category}`} className="text-sm font-light text-foreground cursor-pointer">
                            {category}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator className="border-border" />

                  {/* Price Filter */}
                  <div>
                    <h3 className="text-sm font-light mb-4 text-foreground">Price</h3>
                    <div className="space-y-3">
                      {priceRanges.map((range) => (
                        <div key={range} className="flex items-center space-x-3">
                          <Checkbox
                            id={`price-${range}`}
                            className="border-border data-[state=checked]:bg-foreground data-[state=checked]:border-foreground"
                            checked={filters.priceRange.includes(range)}
                            onCheckedChange={() => handleCheckboxChange('priceRange', range)}
                          />
                          <Label htmlFor={`price-${range}`} className="text-sm font-light text-foreground cursor-pointer">
                            {range}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator className="border-border" />

                  {/* Material Filter */}
                  <div>
                    <h3 className="text-sm font-light mb-4 text-foreground">Material</h3>
                    <div className="space-y-3">
                      {materials.map((material) => (
                        <div key={material} className="flex items-center space-x-3">
                          <Checkbox
                            id={`mat-${material}`}
                            className="border-border data-[state=checked]:bg-foreground data-[state=checked]:border-foreground"
                            checked={filters.materials.includes(material)}
                            onCheckedChange={() => handleCheckboxChange('materials', material)}
                          />
                          <Label htmlFor={`mat-${material}`} className="text-sm font-light text-foreground cursor-pointer">
                            {material}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator className="border-border" />

                  <div className="flex flex-col gap-2 pt-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full border-none hover:bg-transparent hover:underline font-normal text-left justify-start"
                      onClick={() => setFiltersOpen(false)}
                    >
                      Apply Filters
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={clearFilters}
                      size="sm"
                      className="w-full border-none hover:bg-transparent hover:underline font-light text-left justify-start"
                    >
                      Clear All
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            <Select value={filters.sortBy} onValueChange={handleSortChange}>
              <SelectTrigger className="w-auto border-none bg-transparent text-sm font-light shadow-none rounded-none pr-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="shadow-none border-none rounded-none bg-background">
                <SelectItem value="featured" className="hover:bg-transparent hover:underline data-[state=checked]:bg-transparent data-[state=checked]:underline pl-2 [&>span:first-child]:hidden">Featured</SelectItem>
                <SelectItem value="price-low" className="hover:bg-transparent hover:underline data-[state=checked]:bg-transparent data-[state=checked]:underline pl-2 [&>span:first-child]:hidden">Price: Low to High</SelectItem>
                <SelectItem value="price-high" className="hover:bg-transparent hover:underline data-[state=checked]:bg-transparent data-[state=checked]:underline pl-2 [&>span:first-child]:hidden">Price: High to Low</SelectItem>
                <SelectItem value="newest" className="hover:bg-transparent hover:underline data-[state=checked]:bg-transparent data-[state=checked]:underline pl-2 [&>span:first-child]:hidden">Newest</SelectItem>
                <SelectItem value="name" className="hover:bg-transparent hover:underline data-[state=checked]:bg-transparent data-[state=checked]:underline pl-2 [&>span:first-child]:hidden">Name A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>
    </>
  );
};

export default FilterSortBar;
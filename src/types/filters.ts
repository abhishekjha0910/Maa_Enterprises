export interface FilterState {
    sortBy: string;
    categories: string[];
    priceRange: string[];
    materials: string[];
}

export const initialFilterState: FilterState = {
    sortBy: "featured",
    categories: [],
    priceRange: [],
    materials: [],
};
